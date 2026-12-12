"""Make British and American recordings for prompts.js with Kokoro (ONNX) + misaki.
Usage: python gen_audio.py ../prompts.js ../audio   (only new or changed texts are made)"""
import sys, json, os, re, subprocess, warnings
warnings.filterwarnings("ignore")
import numpy as np, soundfile as sf
from misaki import en
from kokoro_onnx import Kokoro
src, out = sys.argv[1], sys.argv[2]
js = subprocess.run(["node", "-e", f"global.window={{}};require('{os.path.abspath(src)}');console.log(JSON.stringify(window.SPEAKING))"], capture_output=True, text=True).stdout
S = json.loads(js)
MODEL = os.environ.get("KMODEL", "/tmp/kk/kmodel")
k = Kokoro(MODEL + "/kokoro-v1.0.onnx", MODEL + "/voices-v1.0.bin")
g2p = {"uk": en.G2P(trf=False, british=True, fallback=None), "us": en.G2P(trf=False, british=False, fallback=None)}
PROMPT = {"uk": "bf_isabella", "us": "af_heart"}; MODELV = {"uk": "bm_fable", "us": "am_puck"}
SPEED = {"A1": 0.82, "A2": 0.88, "B1": 0.92, "B2": 0.95}
LEX = {"banned": ("bˈand", "bˈænd"), "café": ("kˈafA", "kæfˈA"), "Brno": ("bˈɜːnQ", "bˈɜɹnO"), "Marie": ("məɹˈiː", "məɹˈi"), "Edie": ("ˈiːdi", "ˈidi"), "Archie": ("ˈɑːʧi", "ˈɑɹʧi")}
SAY = {"...": ".", "…": "."}
man_path = os.path.join(out, "manifest.json")
man = json.load(open(man_path)) if os.path.exists(man_path) else {}
def clean(t):
    t = re.sub(r"\.\.\.\s*", "... ", t).replace("(first name only)", "")
    t = t.replace("...", ",").strip(" ,")
    return t
def phon(text, acc):
    ps, toks = g2p[acc](text)
    bad = [x.text for x in toks if not x.phonemes and re.search(r"[A-Za-z]", x.text)]
    for w in bad:
        if w in LEX: ps = None
    if bad and any(w not in LEX for w in bad): print("  MISSING:", bad, "in", text)
    if ps is None or any(w in LEX for w in bad):
        parts = []
        for x in toks:
            p = LEX[x.text][0 if acc == "uk" else 1] if x.text in LEX else x.phonemes
            parts.append((p or "") + (" " if x.whitespace else ""))
        ps = "".join(parts)
    return ps
def make(key, text, voice, speed, acc):
    path = os.path.join(out, acc, key + ".mp3")
    if man.get(key) == text and os.path.exists(path): return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    a, sr = k.create(phon(clean(text), acc), voice=voice, speed=speed, lang="en-us" if acc == "us" else "en-gb", is_phonemes=True)
    a = np.concatenate([np.zeros(int(sr * .15)), a, np.zeros(int(sr * .25))]); a = a / max(1e-4, np.abs(a).max()) * .9
    sf.write("/tmp/_c.wav", a, sr)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "/tmp/_c.wav", "-ac", "1", "-b:a", "48k", path], check=True)
n = 0
for lv, sets in S["react"].items():
    for s in sets:
        for i, p in enumerate(s["prompts"], 1):
            key = f"{s['id']}-{i}"
            items = [(key, p["say"], PROMPT)] + [(f"{key}-m{j}", m, MODELV) for j, m in enumerate(p["models"], 1)]
            for kk, text, V in items:
                for acc in ("uk", "us"): make(kk, text, V[acc], SPEED[lv], acc)
                man[kk] = text; n += 1
    print(lv, "done", n, flush=True)
json.dump(man, open(man_path, "w"), ensure_ascii=False, indent=0)
