# English Speaking

Speaking practice for students aged 12 to 15, levels A1 to B2: https://komenskeho288.github.io/English_Speaking/

- **React**: hear a short prompt, think for 10 seconds, then record an answer (finish the sentence, say the question, react, choose and explain, role-play). Model answers to compare.
- **Describe**: talk about a picture (B2: compare two pictures).
- **Talk**: speak about a topic for 20 s (A1), 30 s (A2), 45 s (B1) or 60 s (B2) after preparing. A1 students can pause and continue.
- **Send to my teacher**: recordings go to the teacher's school Google Drive (see SEND-TO-TEACHER.md). Nothing is stored on this website.

No speech recognition or other AI is used. Recordings stay in the student's browser until they press Send.

## Files

| File | What it is |
| --- | --- |
| `prompts.js` | All prompts, model answers, picture tasks, talk topics and times. **The file to edit.** |
| `teachers.js` | Teacher codes and where each teacher's recordings go (same as the Reading site). |
| `index.html` | The page itself. No need to edit it. |
| `audio/uk`, `audio/us` | British and American recordings of the prompts and model answers (Kokoro voices). |
| `pictures/` | The pictures for Describe (drawn for this site, SVG). |
| `send-to-teacher/Speaking.gs` | The Google Apps Script part that saves recordings. |
| `tools/` | Scripts that make the recordings (`gen_audio.py`) and the pictures (`pictures.js`). |

## Editing prompts

Open `prompts.js` on GitHub, click the pencil, change the text, keep the quotes and commas, and click **Commit changes**. The site updates in about a minute.
If you change the words of a prompt or a model answer, that prompt is read by the device voice until new recordings are made (the page notices by itself).
