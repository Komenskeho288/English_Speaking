// Draws the picture scenes for the Describe part as SVG files (original drawings).
// Usage: node pictures.js ../pictures
const fs = require('fs'), out = process.argv[2] || '../pictures';
const SK = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac'];
function person(x, y, o = {}) {
  const s = o.s || 1, sk = o.skin || SK[0], sh = o.shirt || '#1f6bff', pa = o.pants || '#2b2d42', ha = o.hair || '#4a2c17';
  const g = [];
  const L = (x1, y1, x2, y2, c, w) => g.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`);
  // legs
  if (o.legs === 'sit') { L(-6, -40, 14, -40, pa, 9); L(6, -40, 26, -40, pa, 9); L(14, -40, 14, -18, pa, 8); L(26, -40, 26, -18, pa, 8); }
  else if (o.legs === 'walk' || o.legs === 'run') { const d = o.legs === 'run' ? 16 : 9; L(0, -42, -d, 0, pa, 9); L(0, -42, d, 0, pa, 9); }
  else if (o.legs === 'jump') { L(-4, -48, -12, -18, pa, 9); L(4, -48, 14, -20, pa, 9); }
  else { L(-5, -42, -6, 0, pa, 9); L(5, -42, 6, 0, pa, 9); }
  // body
  g.push(`<rect x="-13" y="-84" width="26" height="46" rx="10" fill="${sh}"/>`);
  if (o.skirt) g.push(`<path d="M-15 -46 L15 -46 L20 -28 L-20 -28 Z" fill="${pa}"/>`);
  // arms
  const A = o.arms || 'down';
  if (A === 'up') { L(-11, -78, -24, -108, sh, 8); L(11, -78, 24, -108, sh, 8); }
  else if (A === 'front') { L(-11, -78, 22, -66, sh, 8); L(11, -78, 26, -62, sh, 8); }
  else if (A === 'wave') { L(-11, -78, -18, -48, sh, 8); L(11, -78, 26, -104, sh, 8); }
  else if (A === 'run') { L(-11, -78, -26, -60, sh, 8); L(11, -78, 24, -92, sh, 8); }
  else { L(-11, -78, -16, -48, sh, 8); L(11, -78, 16, -48, sh, 8); }
  // head
  g.push(`<circle cx="0" cy="-100" r="15" fill="${sk}"/>`);
  if (o.long) g.push(`<path d="M-16 -100 Q-17 -122 0 -118 Q17 -122 16 -100 L18 -74 L10 -80 L10 -104 L-10 -104 L-10 -80 L-18 -74 Z" fill="${ha}"/>`);
  else if (!o.bald) g.push(`<path d="M-15 -102 Q-14 -120 0 -117 Q14 -120 15 -102 Q8 -110 -15 -102 Z" fill="${ha}"/>`);
  if (o.hat) g.push(`<path d="M-15 -108 Q0 -132 15 -108 Z" fill="${o.hat}"/><circle cx="0" cy="-128" r="5" fill="#fff"/>`);
  g.push(`<circle cx="-5" cy="-100" r="1.8" fill="#222"/><circle cx="5" cy="-100" r="1.8" fill="#222"/><path d="M-5 -93 Q0 ${o.sad ? -96 : -89} 5 -93" stroke="#7a3b2e" stroke-width="1.6" fill="none"/>`);
  if (o.extra) g.push(o.extra);
  return `<g transform="translate(${x} ${y}) scale(${s})${o.flip ? ' scale(-1 1)' : ''}">${g.join('')}</g>`;
}
const tree = (x, y, s = 1, c = '#2e9e4f') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-60" width="16" height="60" fill="#7a4a24"/><circle cx="0" cy="-90" r="44" fill="${c}"/><circle cx="-26" cy="-70" r="28" fill="${c}"/><circle cx="26" cy="-70" r="28" fill="${c}"/></g>`;
const cloud = (x, y, s = 1, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="0" r="22"/><circle cx="26" cy="-8" r="28"/><circle cx="54" cy="0" r="20"/><rect x="0" y="0" width="54" height="20"/></g>`;
const sun = (x, y) => `<g transform="translate(${x} ${y})"><circle r="36" fill="#ffd23f"/>${[...Array(12)].map((_, i) => `<line x1="0" y1="-46" x2="0" y2="-62" stroke="#ffd23f" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('')}</g>`;
const dog = (x, y, c = '#a0522d') => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-22" rx="24" ry="12" fill="${c}"/><circle cx="24" cy="-34" r="11" fill="${c}"/><ellipse cx="30" cy="-40" rx="4" ry="8" fill="#5a2d0c"/><circle cx="28" cy="-36" r="1.6" fill="#000"/><line x1="-16" y1="-14" x2="-18" y2="0" stroke="${c}" stroke-width="5"/><line x1="14" y1="-14" x2="16" y2="0" stroke="${c}" stroke-width="5"/><path d="M-24 -26 Q-36 -40 -30 -46" stroke="${c}" stroke-width="5" fill="none"/></g>`;
const cat = (x, y, c = '#ff9f1c') => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-14" rx="18" ry="11" fill="${c}"/><circle cx="16" cy="-26" r="9" fill="${c}"/><path d="M10 -32 L12 -42 L17 -34 Z M18 -34 L23 -42 L24 -31 Z" fill="${c}"/><path d="M-18 -16 Q-30 -30 -22 -36" stroke="${c}" stroke-width="5" fill="none"/></g>`;
const umbrella = (c) => `<path d="M-48 -124 Q0 -200 48 -124 Z" fill="${c}"/><line x1="0" y1="-162" x2="0" y2="-80" stroke="#333" stroke-width="3"/>`;
const ball = (x, y) => `<g transform="translate(${x} ${y})"><circle r="10" fill="#fff" stroke="#222" stroke-width="2"/><path d="M-4 -3 L0 -6 L4 -3 L3 2 L-3 2 Z" fill="#222"/></g>`;
const W = (body, sky = '#8fd3ff') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img"><rect width="800" height="500" fill="${sky}"/>${body}</svg>`;
const rain = () => [...Array(90)].map((_, i) => { const x = (i * 97) % 800, y = (i * 53) % 420; return `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 18}" stroke="#dbe9ff" stroke-width="2" opacity=".8"/>`; }).join('');
const snow = () => [...Array(80)].map((_, i) => `<circle cx="${(i * 89) % 800}" cy="${(i * 61) % 440}" r="${2 + i % 3}" fill="#fff"/>`).join('');
const P = {};
P.park = W(`${sun(90, 80)}${cloud(520, 70)}${cloud(300, 120, .7)}
<rect y="300" width="800" height="200" fill="#6cc551"/><path d="M0 300 Q200 270 400 300 T800 300 L800 320 L0 320Z" fill="#59b043"/>
${tree(80, 330, 1.1)}${tree(720, 320, 1.2, '#3bb273')}${tree(640, 300, .8)}
<rect x="440" y="350" width="140" height="10" rx="4" fill="#8b5a2b"/><rect x="450" y="360" width="8" height="30" fill="#5a3a1a"/><rect x="562" y="360" width="8" height="30" fill="#5a3a1a"/><rect x="440" y="320" width="140" height="8" rx="4" fill="#8b5a2b"/>
${person(510, 392, { legs: 'sit', arms: 'front', shirt: '#ff4f6d', pants: '#3d5a80', long: true, hair: '#d9a441', skin: SK[4], extra: '<rect x="14" y="-76" width="18" height="22" fill="#fff" stroke="#999"/>' })}
${person(230, 440, { legs: 'run', arms: 'run', shirt: '#ffd23f', pants: '#1f6bff', skin: SK[2] })}${ball(275, 432)}
${person(330, 445, { legs: 'walk', arms: 'wave', shirt: '#00b8a9', pants: '#2b2d42', hair: '#111', skin: SK[3] })}
${person(650, 455, { legs: 'walk', shirt: '#9b5de5', skirt: true, pants: '#f15bb5', long: true, skin: SK[1], extra: '<path d="M16 -50 L10 -70 L22 -70 Z" fill="#f4a261"/><circle cx="16" cy="-74" r="7" fill="#ff8fab"/>' })}
${dog(720, 470)}<line x1="664" y1="-0" x2="0" y2="0"/>
<path d="M600 440 Q640 400 690 452" stroke="#c00" stroke-width="2" fill="none"/>
<g transform="translate(120 470)"><rect x="-30" y="-20" width="60" height="20" rx="6" fill="#ff4f6d"/><circle cx="-18" cy="0" r="9" fill="#333"/><circle cx="18" cy="0" r="9" fill="#333"/></g>`);
P.rain = W(`<rect y="0" width="800" height="500" fill="#7d8ba3"/>
<rect x="30" y="80" width="220" height="260" fill="#c97b63"/><rect x="60" y="250" width="160" height="90" fill="#ffe7a8"/><text x="140" y="235" font-family="sans-serif" font-size="26" text-anchor="middle" fill="#fff">BAKERY</text>
<rect x="60" y="110" width="50" height="60" fill="#bfe3ff"/><rect x="170" y="110" width="50" height="60" fill="#bfe3ff"/>
<rect x="560" y="60" width="220" height="280" fill="#6d9dc5"/><rect x="590" y="250" width="160" height="90" fill="#e5f1ff"/><text x="670" y="235" font-family="sans-serif" font-size="24" text-anchor="middle" fill="#fff">BOOKS</text>
<rect x="0" y="340" width="800" height="160" fill="#555b66"/><rect x="0" y="340" width="800" height="18" fill="#9aa1ac"/>
<g transform="translate(330 330)"><rect x="0" y="-110" width="220" height="110" rx="14" fill="#e63946"/><rect x="14" y="-96" width="190" height="40" fill="#bfe3ff"/><circle cx="40" cy="0" r="18" fill="#222"/><circle cx="180" cy="0" r="18" fill="#222"/><text x="110" y="-20" font-family="sans-serif" font-size="20" text-anchor="middle" fill="#fff">23</text></g>
<ellipse cx="260" cy="455" rx="70" ry="12" fill="#3f4b5c"/>
${person(260, 455, { legs: 'jump', arms: 'up', shirt: '#ffd23f', pants: '#1f6bff', long: true, hair: '#7b3f00', skin: SK[0], extra: '<path d="M-10 -10 L-14 2 L-2 2 Z M10 -10 L14 2 L2 2 Z" fill="#e63946"/>' })}
${person(120, 470, { legs: 'walk', shirt: '#264653', pants: '#222', skin: SK[1], extra: umbrella('#ff4f6d') })}
${person(640, 470, { legs: 'walk', shirt: '#9b5de5', pants: '#333', long: true, skin: SK[3], hair: '#111', flip: true, extra: umbrella('#00b8a9') })}
${person(720, 470, { s: .75, legs: 'walk', shirt: '#f4a261', pants: '#333', skin: SK[3], hair: '#111', sad: true })}
${rain()}`);
P.beach = W(`${sun(680, 80)}${cloud(120, 80)}
<rect y="220" width="800" height="120" fill="#1fa2ff"/><path d="M0 230 Q50 220 100 230 T200 230 T300 230 T400 230 T500 230 T600 230 T700 230 T800 230" stroke="#bfe9ff" stroke-width="4" fill="none"/>
<g transform="translate(560 220)"><path d="M-50 0 L50 0 L35 22 L-35 22 Z" fill="#fff"/><line x1="0" y1="0" x2="0" y2="-70" stroke="#555" stroke-width="4"/><path d="M2 -66 L44 -8 L2 -8 Z" fill="#ff4f6d"/></g>
<rect y="330" width="800" height="170" fill="#ffe29a"/>
<g transform="translate(140 360)">${person(0, 0, { s: .8, legs: 'sit', arms: 'front', shirt: '#00b8a9', pants: '#00b8a9', skin: SK[1], hair: '#111' })}</g>
<path d="M220 470 L240 420 L260 470 Z M250 470 L275 400 L300 470 Z" fill="#e9c46a" stroke="#c9a227"/><rect x="268" y="388" width="3" height="16" fill="#555"/><path d="M271 388 L286 394 L271 400Z" fill="#e63946"/>
${person(330, 480, { legs: 'stand', arms: 'front', shirt: '#ff4f6d', pants: '#ff4f6d', skin: SK[2], long: true, hair: '#3b1f0e', extra: '<rect x="18" y="-70" width="16" height="16" fill="#1f6bff"/>' })}
<g transform="translate(520 450)"><rect x="-90" y="-6" width="150" height="22" rx="6" fill="#f15bb5"/>${person(0, 0, { s: .9, legs: 'stand', shirt: '#ffd23f', pants: '#1f6bff', skin: SK[4], hair: '#d9a441' }).replace('translate(0 0) scale(0.9)', 'translate(-70 0) rotate(-90) scale(0.9)')}</g>
<g transform="translate(700 400)"><line x1="0" y1="0" x2="0" y2="-120" stroke="#666" stroke-width="5"/><path d="M-70 -110 Q0 -170 70 -110 Z" fill="#ffd23f"/><path d="M-70 -110 Q-35 -150 0 -158 L0 -110Z" fill="#ff4f6d"/></g>
<g transform="translate(400 280)"><circle r="12" fill="#f1c27d"/><path d="M-12 -2 Q0 -18 12 -2" fill="#4a2c17"/><path d="M-30 6 Q-20 -6 -12 4 M12 4 Q22 -8 30 6" stroke="#f1c27d" stroke-width="6" fill="none"/></g>
<g transform="translate(300 140)" stroke="#333" stroke-width="3" fill="none"><path d="M0 0 Q10 -10 20 0 Q30 -10 40 0"/></g><g transform="translate(380 110) scale(.7)" stroke="#333" stroke-width="3" fill="none"><path d="M0 0 Q10 -10 20 0 Q30 -10 40 0"/></g>`, '#9be7ff');
P.kitchen = W(`<rect width="800" height="500" fill="#fff3d6"/><rect y="360" width="800" height="140" fill="#d4a373"/>
<rect x="520" y="60" width="200" height="150" fill="#9be7ff" stroke="#fff" stroke-width="10"/><line x1="620" y1="60" x2="620" y2="210" stroke="#fff" stroke-width="8"/>${cloud(560, 120, .5)}
<rect x="40" y="250" width="720" height="40" fill="#2a9d8f"/><rect x="40" y="290" width="720" height="70" fill="#264653"/>
<rect x="60" y="60" width="160" height="70" fill="#e76f51"/><rect x="60" y="140" width="160" height="10" fill="#8b5a2b"/>
<circle cx="380" cy="100" r="34" fill="#fff" stroke="#333" stroke-width="4"/><line x1="380" y1="100" x2="380" y2="76" stroke="#333" stroke-width="4"/><line x1="380" y1="100" x2="398" y2="100" stroke="#333" stroke-width="4"/>
${person(180, 360, { s: 1.3, arms: 'front', shirt: '#1f6bff', pants: '#2b2d42', skin: SK[1], hair: '#222', extra: '<rect x="-14" y="-84" width="28" height="48" fill="#fff" opacity=".85"/>' })}
<rect x="200" y="238" width="60" height="12" fill="#c9a227"/><circle cx="215" cy="236" r="7" fill="#ff4f6d"/><circle cx="240" cy="236" r="7" fill="#e9c46a"/>
${person(430, 360, { s: 1.1, arms: 'front', shirt: '#ff4f6d', pants: '#3d5a80', long: true, hair: '#d9a441', skin: SK[4] })}
<ellipse cx="465" cy="242" rx="30" ry="12" fill="#fff" stroke="#999" stroke-width="2"/><line x1="465" y1="240" x2="480" y2="200" stroke="#8b5a2b" stroke-width="4"/>
<rect x="580" y="220" width="70" height="30" rx="6" fill="#555"/><path d="M590 214 Q600 190 595 170 M615 214 Q625 190 620 170" stroke="#bbb" stroke-width="3" fill="none"/>
<g transform="translate(700 360)"><rect x="-30" y="-60" width="60" height="10" fill="#8b5a2b"/><rect x="-26" y="-50" width="6" height="50" fill="#8b5a2b"/><rect x="20" y="-50" width="6" height="50" fill="#8b5a2b"/>${cat(0, -60)}</g>`, '#fff3d6');
P.snow = W(`<path d="M0 260 L160 110 L300 240 L450 80 L620 250 L720 150 L800 220 L800 500 L0 500Z" fill="#d9e8f5"/><path d="M160 110 L190 140 L130 140Z M450 80 L490 120 L410 120Z" fill="#fff"/>
<rect y="300" width="800" height="200" fill="#fff"/>
<g transform="translate(110 300)"><rect x="-60" y="-80" width="120" height="80" fill="#8b5a2b"/><path d="M-75 -80 L0 -130 L75 -80Z" fill="#e63946"/><path d="M-75 -80 L0 -130 L75 -80 L60 -84 L0 -122 L-60 -84Z" fill="#fff"/><rect x="-15" y="-40" width="30" height="40" fill="#5a3a1a"/><rect x="25" y="-65" width="24" height="20" fill="#ffd23f"/></g>
<g transform="translate(330 440)"><circle cy="-20" r="30" fill="#fff" stroke="#cde"/><circle cy="-70" r="22" fill="#fff" stroke="#cde"/><path d="M-2 -70 L22 -66 L-2 -62Z" fill="#f77f00"/><circle cx="-7" cy="-76" r="2.5"/><circle cx="7" cy="-76" r="2.5"/><rect x="-20" y="-100" width="40" height="8" fill="#222"/><rect x="-14" y="-122" width="28" height="22" fill="#222"/><line x1="-28" y1="-30" x2="-60" y2="-50" stroke="#7a4a24" stroke-width="4"/><path d="M-20 -52 L20 -52 L20 -44 L-20 -44Z" fill="#e63946"/></g>
${person(260, 460, { s: .8, arms: 'front', shirt: '#9b5de5', pants: '#222', hat: '#ffd23f', skin: SK[2] })}
<g transform="translate(560 380) rotate(14)"><rect x="-50" y="0" width="100" height="10" rx="5" fill="#e63946"/>${person(0, 0, { legs: 'sit', arms: 'up', shirt: '#00b8a9', pants: '#1f6bff', hat: '#ff4f6d', skin: SK[0] })}</g>
<g transform="translate(700 470)">${person(0, 0, { legs: 'walk', arms: 'run', shirt: '#ff4f6d', pants: '#222', hat: '#1f6bff', skin: SK[1], flip: true })}<line x1="-40" y1="4" x2="40" y2="-4" stroke="#1f6bff" stroke-width="5"/></g>
${tree(760, 300, .6, '#2a6f4b')}${tree(30, 340, .5, '#2a6f4b')}${snow()}`, '#b8d8f2');
P.classroom = W(`<rect width="800" height="500" fill="#ffeacc"/><rect y="400" width="800" height="100" fill="#b5835a"/>
<rect x="200" y="50" width="400" height="190" fill="#2d6a4f" stroke="#8b5a2b" stroke-width="10"/><text x="400" y="110" font-family="Comic Sans MS, sans-serif" font-size="30" text-anchor="middle" fill="#fff">Monday</text><text x="400" y="160" font-family="Comic Sans MS, sans-serif" font-size="26" text-anchor="middle" fill="#fff">2 + 2 = 4</text>
<circle cx="680" cy="80" r="30" fill="#fff" stroke="#333" stroke-width="4"/><line x1="680" y1="80" x2="680" y2="60" stroke="#333" stroke-width="4"/><line x1="680" y1="80" x2="694" y2="88" stroke="#333" stroke-width="4"/>
<rect x="30" y="60" width="120" height="140" fill="#9be7ff" stroke="#fff" stroke-width="8"/>${tree(90, 200, .4)}
${person(640, 400, { s: 1.2, arms: 'wave', shirt: '#9b5de5', pants: '#2b2d42', skin: SK[2], hair: '#555', long: true })}
${[[120, '#ffd23f', 'front', SK[0], false, false], [280, '#ff4f6d', 'up', SK[3], true, false], [440, '#00b8a9', 'front', SK[1], false, true]].map(([x, c, a, sk, l, sl]) => `${person(x, 440, { legs: 'sit', arms: a, shirt: c, pants: '#2b2d42', skin: sk, long: l, hair: l ? '#7b3f00' : '#222' }).replace('<circle cx="-5" cy="-100" r="1.8" fill="#222"/><circle cx="5" cy="-100" r="1.8" fill="#222"/>', sl ? '<path d="M-8 -100 L-2 -100 M2 -100 L8 -100" stroke="#222" stroke-width="2"/>' : '<circle cx="-5" cy="-100" r="1.8" fill="#222"/><circle cx="5" cy="-100" r="1.8" fill="#222"/>')}<rect x="${x - 10}" y="370" width="100" height="12" fill="#8b5a2b"/><rect x="${x + 70}" y="382" width="8" height="58" fill="#8b5a2b"/>${sl ? `<text x="${x + 20}" y="320" font-family="sans-serif" font-size="22" fill="#555">z z z</text>` : ''}<rect x="${x + 20}" y="360" width="30" height="10" fill="#fff" stroke="#999"/>`).join('')}`, '#ffeacc');
P.market = W(`${sun(720, 70)}<rect y="330" width="800" height="170" fill="#c8b6a6"/>
<rect x="320" y="40" width="160" height="290" fill="#e9c46a"/><path d="M310 40 L400 -10 L490 40Z" fill="#e76f51"/><circle cx="400" cy="100" r="34" fill="#fff" stroke="#333" stroke-width="4"/><line x1="400" y1="100" x2="400" y2="78" stroke="#333" stroke-width="4"/><line x1="400" y1="100" x2="416" y2="104" stroke="#333" stroke-width="4"/><rect x="375" y="250" width="50" height="80" fill="#8b5a2b"/>
<rect x="0" y="120" width="300" height="210" fill="#f4a261"/><rect x="500" y="130" width="300" height="200" fill="#90be6d"/>
${[[60, '#e63946', '#ff4f6d', 'apples'], [210, '#1f6bff', '#ffd23f', 'flowers'], [560, '#00b8a9', '#ff9f1c', 'cheese']].map(([x, c1, f, n]) => `<g transform="translate(${x} 300)"><rect x="-10" y="0" width="140" height="70" fill="#8b5a2b"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-14 + i * 25} -60 L${11 + i * 25} -60 L${11 + i * 25} -40 Q${-1 + i * 25} -30 ${-14 + i * 25} -40Z" fill="${i % 2 ? '#fff' : c1}"/>`).join('')}<line x1="-8" y1="-40" x2="-8" y2="0" stroke="#555" stroke-width="4"/><line x1="128" y1="-40" x2="128" y2="0" stroke="#555" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${8 + i * 17}" cy="-6" r="8" fill="${f}"/>`).join('')}</g>`).join('')}
${person(120, 420, { s: .9, arms: 'front', shirt: '#2a9d8f', pants: '#222', skin: SK[3], hair: '#111', bald: true })}
${person(250, 470, { legs: 'walk', arms: 'front', shirt: '#ff4f6d', pants: '#3d5a80', long: true, skin: SK[0], hair: '#d9a441', flip: true, extra: '<path d="M10 -64 L34 -64 L30 -40 L14 -40Z" fill="#c9a227"/>' })}
${person(470, 480, { legs: 'walk', shirt: '#ffd23f', pants: '#264653', skin: SK[1], hair: '#4a2c17' })}${person(500, 480, { s: .65, legs: 'walk', arms: 'up', shirt: '#9b5de5', pants: '#264653', skin: SK[1], hair: '#4a2c17', long: true })}
<g transform="translate(700 470)"><circle cx="-34" cy="0" r="22" fill="none" stroke="#222" stroke-width="5"/><circle cx="34" cy="0" r="22" fill="none" stroke="#222" stroke-width="5"/><path d="M-34 0 L-6 -30 L20 -30 L34 0 M-6 -30 L0 0" stroke="#e63946" stroke-width="5" fill="none"/>${person(0, -20, { s: .9, legs: 'sit', arms: 'front', shirt: '#1f6bff', pants: '#222', skin: SK[2], hat: '#e63946' })}</g>
${dog(620, 480, '#d9a441')}`, '#8fd3ff');
P.station = W(`<rect width="800" height="500" fill="#dfe7ef"/><rect y="0" width="800" height="40" fill="#5a6b7c"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 170 + 30}" y="40" width="12" height="320" fill="#5a6b7c"/>`).join('')}
<rect x="300" y="70" width="200" height="60" fill="#14213d"/><text x="400" y="98" font-family="monospace" font-size="18" text-anchor="middle" fill="#ffd23f">10:15 OXFORD</text><text x="400" y="120" font-family="monospace" font-size="16" text-anchor="middle" fill="#ff4f6d">DELAYED</text>
<circle cx="640" cy="100" r="30" fill="#fff" stroke="#333" stroke-width="4"/><line x1="640" y1="100" x2="640" y2="78" stroke="#333" stroke-width="4"/><line x1="640" y1="100" x2="654" y2="108" stroke="#333" stroke-width="4"/>
<g transform="translate(0 340)"><rect x="0" y="-150" width="560" height="140" rx="20" fill="#1f6bff"/><rect x="560" y="-150" width="120" height="140" rx="40" fill="#1f6bff"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${30 + i * 110}" y="-130" width="80" height="50" rx="6" fill="#bfe3ff"/>`).join('')}<rect x="0" y="-60" width="680" height="12" fill="#ffd23f"/>${[60, 200, 360, 520].map(x => `<circle cx="${x}" cy="-8" r="14" fill="#222"/>`).join('')}</g>
<rect y="345" width="800" height="155" fill="#a3b1bf"/><rect y="345" width="800" height="10" fill="#ffd23f"/>
${person(120, 470, { legs: 'stand', arms: 'front', shirt: '#264653', pants: '#222', skin: SK[1], hair: '#555', extra: '<rect x="18" y="-50" width="40" height="50" rx="6" fill="#e63946"/><rect x="26" y="-56" width="24" height="6" fill="#333"/>' })}
${person(300, 470, { legs: 'stand', arms: 'front', shirt: '#9b5de5', pants: '#333', long: true, skin: SK[3], hair: '#111', extra: '<rect x="14" y="-78" width="12" height="20" rx="3" fill="#222"/>' })}
${person(520, 480, { legs: 'run', arms: 'run', shirt: '#ff4f6d', pants: '#1f6bff', skin: SK[0], hair: '#d9a441', long: true, extra: '<rect x="-40" y="-64" width="26" height="34" rx="5" fill="#2a9d8f"/>' })}
${person(700, 470, { legs: 'sit', arms: 'front', shirt: '#ffd23f', pants: '#333', skin: SK[2], hair: '#111', extra: '<rect x="14" y="-74" width="22" height="16" fill="#fff" stroke="#999"/>' })}<rect x="660" y="420" width="90" height="10" fill="#5a3a1a"/>`, '#dfe7ef');
fs.mkdirSync(out, { recursive: true });
for (const k in P) fs.writeFileSync(`${out}/${k}.svg`, P[k]);
console.log(Object.keys(P).join(' '));
