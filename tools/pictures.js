// Draws the picture scenes for the Describe part as SVG files (original drawings).
// Usage: node pictures.js ../pictures
// Every person has two arms with hands, and holds real objects, so pupils can see what they are doing.
const fs = require('fs'), out = process.argv[2] || '../pictures';
const SK = ['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#ffdbac'];
const R = d => d * Math.PI / 180;
// angle: 0 = down, 90 = to the right, -90 = to the left, 180 = up
const seg = (x, y, a, L) => [x + Math.sin(R(a)) * L, y + Math.cos(R(a)) * L];
const line = (a, b, c, w) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const ARMS = { down: [[-12, -6], [12, 6]], hips: [[-40, 40], [40, -40]], front: [[-20, 80], [20, -80]], wave: [[-12, -6], [150, 175]], up: [[-160, -175], [160, 175]], hand: [[-12, -6], [168, 178]],
  point: [[-12, -6], [100, 95]], pointL: [[-100, -95], [12, 6]], holdR: [[-12, -6], [30, 100]], holdL: [[-30, -100], [12, 6]], run: [[-50, -100], [40, 120]], umbrella: [[-12, -6], [140, 175]], swing: [[-30, -90], [60, 20]],
  bothFront: [[-25, 60], [25, -60]], cross: [[-30, 90], [30, -90]] };
const LEGS = { stand: [[-4, -2], [4, 2]], walk: [[-22, -12], [22, 12]], run: [[-40, 10], [45, -20]], kick: [[-6, -4], [70, 40]], jump: [[-30, 20], [30, -20]], wide: [[-14, -8], [14, 8]] };
function person(x, y, o = {}) {
  const s = o.s || 1, sk = o.skin || SK[0], sh = o.shirt || '#1f6bff', pa = o.pants || '#2b2d42', ha = o.hair || '#4a2c17', shoe = o.shoes || '#333';
  const g = [], P = (px, py) => [x + px * s, y + py * s];
  let hip = -44, sitting = o.legs === 'sit';
  if (sitting) {
    // seen from the front, sitting: thighs towards us (short), shins down
    g.push(line(P(-6, -40), P(-7, -4), pa, 10 * s), line(P(6, -40), P(7, -4), pa, 10 * s));
    g.push(`<ellipse cx="${P(-8, -2)[0]}" cy="${P(-8, -2)[1]}" rx="${7 * s}" ry="${4 * s}" fill="${shoe}"/><ellipse cx="${P(8, -2)[0]}" cy="${P(8, -2)[1]}" rx="${7 * s}" ry="${4 * s}" fill="${shoe}"/>`);
    hip = -40;
  } else {
    const L = LEGS[o.legs || 'stand'] || LEGS.stand;
    [[-5, L[0]], [5, L[1]]].forEach(([hx, [a, b]]) => {
      const h = P(hx, hip), k = seg(h[0], h[1], a, 22 * s), f = seg(k[0], k[1], b, 21 * s);
      g.push(line(h, k, pa, 10 * s), line(k, f, pa, 9 * s), `<ellipse cx="${f[0] + (b >= 0 ? 3 : -3) * s}" cy="${f[1]}" rx="${7 * s}" ry="${4 * s}" fill="${shoe}"/>`);
    });
  }
  const top = hip - 40;
  if (o.skirt) { const a = P(-15, hip - 4), b = P(15, hip - 4), c = P(22, hip + 16), d = P(-22, hip + 16); g.push(`<path d="M${a} L${b} L${c} L${d} Z" fill="${o.skirtC || pa}"/>`); }
  g.push(`<rect x="${P(-14, top)[0]}" y="${P(-14, top)[1]}" width="${28 * s}" height="${44 * s}" rx="${11 * s}" fill="${sh}"/>`);
  if (o.apron) g.push(`<rect x="${P(-10, top + 10)[0]}" y="${P(-10, top + 10)[1]}" width="${20 * s}" height="${34 * s}" rx="${3 * s}" fill="#fff" opacity=".9"/>`);
  if (o.backpack) g.push(`<rect x="${P(-20, top + 4)[0]}" y="${P(-20, top + 4)[1]}" width="${8 * s}" height="${26 * s}" rx="${3 * s}" fill="${o.backpack}"/>`);
  // head
  const hc = P(0, top - 16), r = 15 * s;
  if (o.long) g.push(`<path d="M${hc[0] - r * 1.08} ${hc[1]} Q${hc[0] - r * 1.15} ${hc[1] - r * 1.45} ${hc[0]} ${hc[1] - r * 1.2} Q${hc[0] + r * 1.15} ${hc[1] - r * 1.45} ${hc[0] + r * 1.08} ${hc[1]} L${hc[0] + r * 1.2} ${hc[1] + r * 1.7} L${hc[0] - r * 1.2} ${hc[1] + r * 1.7} Z" fill="${ha}"/>`);
  g.push(`<circle cx="${hc[0]}" cy="${hc[1]}" r="${r}" fill="${sk}"/>`);
  if (!o.bald) g.push(`<path d="M${hc[0] - r} ${hc[1] - 2 * s} Q${hc[0] - r * .95} ${hc[1] - r * 1.25} ${hc[0]} ${hc[1] - r * 1.1} Q${hc[0] + r * .95} ${hc[1] - r * 1.25} ${hc[0] + r} ${hc[1] - 2 * s} Q${hc[0] + r * .3} ${hc[1] - r * .75} ${hc[0] - r} ${hc[1] - 2 * s} Z" fill="${ha}"/>`);
  if (o.hat) g.push(`<path d="M${hc[0] - r} ${hc[1] - r * .4} Q${hc[0]} ${hc[1] - r * 2} ${hc[0] + r} ${hc[1] - r * .4} Z" fill="${o.hat}"/><circle cx="${hc[0]}" cy="${hc[1] - r * 1.45}" r="${4 * s}" fill="#fff"/>`);
  if (o.cap) g.push(`<path d="M${hc[0] - r} ${hc[1] - r * .3} Q${hc[0]} ${hc[1] - r * 1.6} ${hc[0] + r} ${hc[1] - r * .3} Z" fill="${o.cap}"/><rect x="${hc[0]}" y="${hc[1] - r * .45}" width="${r * 1.3}" height="${4 * s}" rx="${2 * s}" fill="${o.cap}"/>`);
  if (o.sleep) g.push(`<path d="M${hc[0] - 8 * s} ${hc[1]} q${3 * s} ${2 * s} ${6 * s} 0 M${hc[0] + 2 * s} ${hc[1]} q${3 * s} ${2 * s} ${6 * s} 0" stroke="#222" stroke-width="${1.6 * s}" fill="none"/>`);
  else if (o.glasses) g.push(`<rect x="${hc[0] - 11 * s}" y="${hc[1] - 4 * s}" width="${9 * s}" height="${6 * s}" rx="${2 * s}" fill="#111"/><rect x="${hc[0] + 2 * s}" y="${hc[1] - 4 * s}" width="${9 * s}" height="${6 * s}" rx="${2 * s}" fill="#111"/>`);
  else g.push(`<circle cx="${hc[0] - 5 * s}" cy="${hc[1] - 1 * s}" r="${1.9 * s}" fill="#222"/><circle cx="${hc[0] + 5 * s}" cy="${hc[1] - 1 * s}" r="${1.9 * s}" fill="#222"/>`);
  // arms: upper arm in shirt colour, forearm skin, hand
  const A = typeof o.arms === 'object' ? o.arms : (ARMS[o.arms || 'down'] || ARMS.down), hands = [];
  [[-12, A[0]], [12, A[1]]].forEach(([sx, [a, b]]) => {
    const sh0 = P(sx, top + 6), el = seg(sh0[0], sh0[1], a, 18 * s * (o.reach || 1)), ha2 = seg(el[0], el[1], b, 16 * s * (o.reach || 1));
    g.push(line(sh0, el, sh, 9 * s), line(el, ha2, o.sleeves ? sh : sk, 7 * s), `<circle cx="${ha2[0]}" cy="${ha2[1]}" r="${4.5 * s}" fill="${sk}"/>`);
    hands.push(ha2);
  });
  const m = o.mouth || 'smile';
  if (m === 'smile') g.push(`<path d="M${hc[0] - 5 * s} ${hc[1] + 6 * s} Q${hc[0]} ${hc[1] + 10 * s} ${hc[0] + 5 * s} ${hc[1] + 6 * s}" stroke="#7a3b2e" stroke-width="${1.7 * s}" fill="none"/>`);
  else if (m === 'sad') g.push(`<path d="M${hc[0] - 5 * s} ${hc[1] + 9 * s} Q${hc[0]} ${hc[1] + 5 * s} ${hc[0] + 5 * s} ${hc[1] + 9 * s}" stroke="#7a3b2e" stroke-width="${1.7 * s}" fill="none"/>`);
  else if (m === 'open') g.push(`<ellipse cx="${hc[0]}" cy="${hc[1] + 8 * s}" rx="${4 * s}" ry="${3 * s}" fill="#7a3b2e"/>`);
  return { svg: g.join(''), lh: hands[0], rh: hands[1], head: hc };
}
const tree = (x, y, s = 1, c = '#2e9e4f') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-70" width="18" height="70" fill="#7a4a24"/><circle cx="0" cy="-100" r="46" fill="${c}"/><circle cx="-30" cy="-78" r="30" fill="${c}"/><circle cx="30" cy="-78" r="30" fill="${c}"/></g>`;
const cloud = (x, y, s = 1, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="0" r="22"/><circle cx="26" cy="-8" r="28"/><circle cx="54" cy="0" r="20"/><rect x="0" y="0" width="54" height="20"/></g>`;
const sun = (x, y) => `<g transform="translate(${x} ${y})"><circle r="36" fill="#ffd23f"/>${[...Array(12)].map((_, i) => `<line x1="0" y1="-46" x2="0" y2="-62" stroke="#ffd23f" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('')}</g>`;
const dog = (x, y, c = '#a0522d', o = {}) => `<g transform="translate(${x} ${y})${o.flip ? ' scale(-1 1)' : ''}"><ellipse cx="0" cy="-24" rx="26" ry="13" fill="${c}"/><circle cx="27" cy="-38" r="12" fill="${c}"/><ellipse cx="36" cy="-35" rx="7" ry="5" fill="${c}"/><circle cx="42" cy="-36" r="2.5" fill="#222"/><ellipse cx="22" cy="-44" rx="5" ry="9" fill="#5a2d0c"/><circle cx="30" cy="-41" r="1.8" fill="#000"/>
${o.pee ? `<line x1="-16" y1="-16" x2="-36" y2="-34" stroke="${c}" stroke-width="6" stroke-linecap="round"/><line x1="16" y1="-14" x2="18" y2="0" stroke="${c}" stroke-width="6"/><line x1="-12" y1="-14" x2="-12" y2="0" stroke="${c}" stroke-width="6"/><ellipse cx="-42" cy="0" rx="14" ry="3" fill="#ffe14d" opacity=".9"/><path d="M-30 -24 Q-40 -18 -42 -2" stroke="#ffe14d" stroke-width="2.5" fill="none"/>` :
  `<line x1="-16" y1="-14" x2="-18" y2="0" stroke="${c}" stroke-width="6"/><line x1="-6" y1="-14" x2="-6" y2="0" stroke="${c}" stroke-width="6"/><line x1="10" y1="-14" x2="10" y2="0" stroke="${c}" stroke-width="6"/><line x1="18" y1="-14" x2="20" y2="0" stroke="${c}" stroke-width="6"/>`}
<path d="M-25 -28 Q-38 -42 -32 -50" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const cat = (x, y, c = '#ff9f1c', asleep) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-14" rx="20" ry="12" fill="${c}"/><circle cx="18" cy="-24" r="10" fill="${c}"/><path d="M11 -30 L13 -42 L19 -32 Z M19 -33 L25 -42 L27 -29 Z" fill="${c}"/>${asleep ? '<path d="M13 -24 q2 2 4 0 M20 -24 q2 2 4 0" stroke="#222" stroke-width="1.4" fill="none"/>' : '<circle cx="15" cy="-25" r="1.6"/><circle cx="22" cy="-25" r="1.6"/>'}<path d="M-20 -14 Q-34 -8 -30 4" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const zzz = (x, y) => `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-weight="700" font-size="20" fill="#5b6b8c">z</text><text x="${x + 12}" y="${y - 12}" font-family="Arial,sans-serif" font-weight="700" font-size="24" fill="#5b6b8c">Z</text>`;
// objects drawn at a hand position
const book = ([x, y], c = '#e63946') => `<g transform="translate(${x} ${y - 4})"><path d="M-22 -12 L0 -8 L22 -12 L22 8 L0 12 L-22 8 Z" fill="${c}"/><path d="M-19 -10 L-1 -6 L-1 9 L-19 6 Z M19 -10 L1 -6 L1 9 L19 6 Z" fill="#fff"/><line x1="-15" y1="-3" x2="-5" y2="-1" stroke="#aaa"/><line x1="-15" y1="2" x2="-5" y2="4" stroke="#aaa"/><line x1="5" y1="-1" x2="15" y2="-3" stroke="#aaa"/><line x1="5" y1="4" x2="15" y2="2" stroke="#aaa"/></g>`;
const ice = ([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-6 -2 L6 -2 L0 18 Z" fill="#e9b872"/><circle cx="0" cy="-8" r="8" fill="#ff8fab"/><circle cx="-3" cy="-14" r="5" fill="#fff3b0"/></g>`;
const phone = ([x, y]) => `<rect x="${x - 5}" y="${y - 14}" width="11" height="18" rx="2" fill="#222"/><rect x="${x - 3}" y="${y - 12}" width="7" height="12" fill="#8fd3ff"/>`;
const umbrellaAt = ([x, y], c) => `<line x1="${x}" y1="${y + 6}" x2="${x}" y2="${y - 52}" stroke="#333" stroke-width="3"/><path d="M${x - 50} ${y - 44} Q${x} ${y - 112} ${x + 50} ${y - 44} Q${x + 33} ${y - 52} ${x + 17} ${y - 44} Q${x} ${y - 52} ${x - 17} ${y - 44} Q${x - 33} ${y - 52} ${x - 50} ${y - 44} Z" fill="${c}"/>`;
const suitcase = ([x, y], c = '#e63946') => `<rect x="${x - 4}" y="${y - 2}" width="8" height="6" fill="#333"/><rect x="${x - 16}" y="${y + 4}" width="32" height="40" rx="5" fill="${c}"/><line x1="${x - 8}" y1="${y + 8}" x2="${x - 8}" y2="${y + 40}" stroke="rgba(0,0,0,.2)" stroke-width="3"/>`;
const ball = (x, y, r = 10) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="#222" stroke-width="2"/><path d="M-4 -3 L0 -6 L4 -3 L3 2 L-3 2 Z" fill="#222"/></g>`;
const W = (body, sky = '#8fd3ff') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img"><rect width="800" height="500" fill="${sky}"/>${body}</svg>`;
const rain = () => [...Array(90)].map((_, i) => { const x = (i * 97) % 800, y = (i * 53) % 420; return `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 18}" stroke="#dbe9ff" stroke-width="2" opacity=".8"/>`; }).join('');
const snow = () => [...Array(80)].map((_, i) => `<circle cx="${(i * 89) % 800}" cy="${(i * 61) % 440}" r="${2 + i % 3}" fill="#fff"/>`).join('');
const clock = (x, y, h, m, r = 30) => { const ha = (h % 12 + m / 60) * 30, ma = m * 6; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#333" stroke-width="4"/>${line([x, y], [x + Math.sin(R(ha)) * r * .5, y - Math.cos(R(ha)) * r * .5], '#333', 4)}${line([x, y], [x + Math.sin(R(ma)) * r * .78, y - Math.cos(R(ma)) * r * .78], '#333', 3)}`; };
const note = (x, y, c = '#9b5de5', d = 0) => `<g transform="translate(${x} ${y}) rotate(${d})" fill="${c}"><ellipse cx="0" cy="0" rx="7" ry="5" transform="rotate(-20)"/><rect x="5" y="-26" width="3" height="26"/><path d="M5 -26 q12 4 10 16 q-2 -8 -10 -9 z"/></g>`;
const P = {};

/* PARK: boy kicks a ball, girl reads a book on the bench, boy eats an ice cream, girl walks her dog, her dog pees, kite */
{
  const kick = person(210, 440, { legs: 'kick', arms: [[-60, -90], [50, 80]], shirt: '#ffd23f', pants: '#1f6bff', skin: SK[2] });
  const reader = person(500, 400, { legs: 'sit', arms: 'front', shirt: '#ff4f6d', pants: '#3d5a80', long: true, hair: '#d9a441', skin: SK[4] });
  const iceBoy = person(350, 450, { legs: 'stand', arms: 'holdR', shirt: '#00b8a9', pants: '#2b2d42', hair: '#111', skin: SK[3], mouth: 'open' });
  const walker = person(640, 455, { legs: 'walk', arms: 'holdR', shirt: '#9b5de5', skirt: true, skirtC: '#f15bb5', pants: '#f1c27d', long: true, skin: SK[1] });
  const kiteKid = person(105, 455, { s: .85, legs: 'stand', arms: 'wave', shirt: '#e63946', pants: '#264653', skin: SK[0], hair: '#7b3f00', long: true });
  P.park = W(`${sun(90, 70)}${cloud(520, 60)}${cloud(300, 110, .7)}<g transform="translate(430 100)"><path d="M-34 0 A34 36 0 1 1 34 0 Q26 22 10 36 L-10 36 Q-26 22 -34 0 Z" fill="#ff4f6d"/><path d="M-12 -34 Q-24 0 -10 36 L-2 36 Q-12 0 -4 -36 Z M12 -34 Q24 0 10 36 L2 36 Q12 0 4 -36 Z" fill="#ffd23f"/><path d="M-34 0 Q0 8 34 0" stroke="#1f6bff" stroke-width="4" fill="none"/><line x1="-10" y1="36" x2="-8" y2="50" stroke="#5a3a1a" stroke-width="1.5"/><line x1="10" y1="36" x2="8" y2="50" stroke="#5a3a1a" stroke-width="1.5"/><rect x="-10" y="50" width="20" height="14" rx="2" fill="#8b5a2b"/><circle cx="-3" cy="46" r="4" fill="#f1c27d"/><circle cx="5" cy="46" r="4" fill="#7b3f00"/></g>
<g transform="translate(452 192) rotate(15)"><path d="M-7 -6 Q0 -10 7 -6 L9 8 Q0 12 -9 8 Z" fill="#c9a26b" stroke="#6b4a24" stroke-width="1.5"/><path d="M-3 -9 l3 -4 l3 4" stroke="#6b4a24" stroke-width="1.5" fill="none"/></g><path d="M444 164 v10 M452 160 v12 M460 166 v8" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
<rect y="300" width="800" height="200" fill="#6cc551"/><path d="M0 300 Q200 270 400 300 T800 300 L800 320 L0 320Z" fill="#59b043"/>
${tree(60, 330, 1.05)}${tree(735, 320, 1.15, '#3bb273')}
<path d="M200 90 L230 60 L260 90 L230 125 Z" fill="#ffd23f" stroke="#e76f51" stroke-width="3"/><path d="M230 125 Q215 150 232 170 Q215 190 228 210" stroke="#e63946" stroke-width="3" fill="none"/>${line(kiteKid.rh, [230, 125], '#777', 1.5)}
<rect x="430" y="352" width="150" height="10" rx="4" fill="#8b5a2b"/><rect x="440" y="362" width="8" height="38" fill="#5a3a1a"/><rect x="562" y="362" width="8" height="38" fill="#5a3a1a"/><rect x="430" y="318" width="150" height="10" rx="4" fill="#8b5a2b"/><rect x="440" y="318" width="6" height="36" fill="#8b5a2b"/><rect x="564" y="318" width="6" height="36" fill="#8b5a2b"/>
${reader.svg}${book([(reader.lh[0] + reader.rh[0]) / 2, reader.lh[1]], '#1f6bff')}
${kick.svg}${ball(kick.svg ? 290 : 0, 426)}<path d="M265 420 q8 -4 12 0 M262 430 q8 -2 12 2" stroke="#fff" stroke-width="2" fill="none"/>
${iceBoy.svg}${ice(iceBoy.rh)}${kiteKid.svg}
${walker.svg}${dog(730, 470, '#a0522d', { pee: true })}${line(walker.rh, [705, 444], '#c00', 2)}
${tree(610, 300, .55)}`);
}
/* RAIN: girl jumps in a puddle, man and woman with umbrellas, boy holds a newspaper over his head, bus */
{
  const jumper = person(260, 440, { legs: 'jump', arms: 'up', shirt: '#ffd23f', pants: '#1f6bff', long: true, hair: '#7b3f00', skin: SK[0], shoes: '#e63946', mouth: 'open' });
  const man = person(110, 470, { legs: 'walk', arms: 'umbrella', shirt: '#264653', pants: '#222', skin: SK[1] });
  const woman = person(640, 470, { legs: 'walk', arms: 'umbrella', shirt: '#9b5de5', pants: '#333', long: true, skin: SK[3], hair: '#111' });
  const boy = person(735, 470, { s: 1, legs: 'run', arms: 'up', shirt: '#f4a261', pants: '#333', skin: SK[3], hair: '#111', mouth: 'sad' });
  P.rain = W(`<rect y="0" width="800" height="500" fill="#7d8ba3"/>
<rect x="30" y="80" width="220" height="260" fill="#c97b63"/><rect x="60" y="250" width="160" height="90" fill="#ffe7a8"/><text x="140" y="235" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" fill="#fff">BAKERY</text>${[0, 1, 2].map(i => `<circle cx="${95 + i * 45}" cy="300" r="14" fill="#d9a441"/>`).join('')}
<rect x="60" y="110" width="50" height="60" fill="#bfe3ff"/><rect x="170" y="110" width="50" height="60" fill="#bfe3ff"/>
<rect x="560" y="60" width="220" height="280" fill="#6d9dc5"/><rect x="590" y="250" width="160" height="90" fill="#e5f1ff"/><text x="670" y="235" font-family="Arial,sans-serif" font-size="24" text-anchor="middle" fill="#fff">BOOKS</text>
<rect x="0" y="340" width="800" height="160" fill="#555b66"/><rect x="0" y="340" width="800" height="18" fill="#9aa1ac"/>
<g transform="translate(330 330)"><rect x="0" y="-110" width="220" height="110" rx="14" fill="#e63946"/><rect x="14" y="-96" width="190" height="40" fill="#bfe3ff"/><circle cx="40" cy="0" r="18" fill="#222"/><circle cx="180" cy="0" r="18" fill="#222"/><text x="110" y="-20" font-family="Arial,sans-serif" font-size="20" text-anchor="middle" fill="#fff">23</text></g><g><ellipse cx="430" cy="192" rx="40" ry="30" fill="#ff8fc0" stroke="#7a1f4f" stroke-width="2.5"/><ellipse cx="402" cy="212" rx="16" ry="9" fill="#f06aa8" stroke="#7a1f4f" stroke-width="2.5"/><rect x="438" y="200" width="14" height="20" rx="5" fill="#f06aa8" stroke="#7a1f4f" stroke-width="2.5"/><rect x="456" y="198" width="14" height="22" rx="5" fill="#ff8fc0" stroke="#7a1f4f" stroke-width="2.5"/><path d="M392 186 q-12 4 -10 14" stroke="#7a1f4f" stroke-width="3" fill="none"/><circle cx="474" cy="160" r="24" fill="#ffb3d6" stroke="#7a1f4f" stroke-width="2.5"/><ellipse cx="458" cy="164" rx="15" ry="20" fill="#ff8fc0" stroke="#7a1f4f" stroke-width="2.5"/><circle cx="482" cy="152" r="3" fill="#111"/><circle cx="483" cy="151" r="1" fill="#fff"/><path d="M478 170 q6 6 12 2" stroke="#556" stroke-width="1.5" fill="none"/><path d="M494 162 Q512 150 506 126 Q502 110 512 100" stroke="#7a1f4f" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M494 162 Q512 150 506 126 Q502 110 512 100" stroke="#ffb3d6" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M490 172 l10 -3" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
<g stroke="#00e5ff" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M512 96 q-6 -24 -26 -30"/><path d="M514 94 q4 -28 22 -34"/><path d="M513 95 q0 -30 2 -42"/></g><g fill="#4cc9f0">${[[480, 74], [492, 62], [540, 66], [528, 54], [512, 46], [474, 90], [546, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
<ellipse cx="262" cy="447" rx="80" ry="12" fill="#3f4b5c"/>${[-70, -50, 50, 70].map((d, i) => `<path d="M${262 + d} 440 l${d / 6} -${12 + i * 4}" stroke="#bfe3ff" stroke-width="4" stroke-linecap="round"/>`).join('')}
${jumper.svg}${man.svg}${umbrellaAt(man.rh, '#ff4f6d')}${woman.svg}${umbrellaAt(woman.rh, '#00b8a9')}
${boy.svg}<g transform="translate(${(boy.lh[0] + boy.rh[0]) / 2} ${boy.lh[1] + 4})"><path d="M-46 4 Q0 -8 46 4 L46 -34 Q0 -46 -46 -34 Z" fill="#fafafa" stroke="#444" stroke-width="2"/><line x1="0" y1="-41" x2="0" y2="-2" stroke="#bbb" stroke-width="1.5"/><text x="-22" y="-22" font-size="13" font-weight="700" text-anchor="middle" font-family="Arial" fill="#222">NEWS</text><path d="M-40 -14 h34 M-40 -8 h30 M6 -32 h34 M6 -24 h34 M6 -16 h30 M6 -8 h34" stroke="#aaa" stroke-width="2"/></g>
${rain()}`);
}
/* BEACH: girl builds a sandcastle with a spade, man sleeps on a towel, boy swims, girl eats ice cream under the umbrella, boat, seagulls */
{
  const builder = person(250, 470, { legs: 'sit', arms: 'holdR', shirt: '#00b8a9', pants: '#00b8a9', skin: SK[1], hair: '#111', long: true });
  const iceGirl = person(660, 470, { legs: 'stand', arms: 'holdL', shirt: '#ff4f6d', pants: '#ff4f6d', skin: SK[2], long: true, hair: '#3b1f0e' });
  const sleeper = person(0, 0, { arms: 'down', shirt: '#ffd23f', pants: '#1f6bff', skin: SK[4], hair: '#d9a441', sleep: true, mouth: 'none' });
  P.beach = W(`${sun(70, 70)}${cloud(150, 80, .8)}
<rect y="220" width="800" height="120" fill="#1fa2ff"/><path d="M0 230 Q50 220 100 230 T200 230 T300 230 T400 230 T500 230 T600 230 T700 230 T800 230" stroke="#bfe9ff" stroke-width="4" fill="none"/>
<g transform="translate(560 220)"><path d="M-50 0 L50 0 L35 22 L-35 22 Z" fill="#fff"/><line x1="0" y1="0" x2="0" y2="-70" stroke="#555" stroke-width="4"/><path d="M2 -66 L44 -8 L2 -8 Z" fill="#ff4f6d"/></g>
<g transform="translate(400 280)"><circle r="12" fill="#c68642"/><path d="M-12 -2 Q0 -18 12 -2" fill="#111"/><line x1="-12" y1="4" x2="-34" y2="-12" stroke="#c68642" stroke-width="7" stroke-linecap="round"/><line x1="12" y1="4" x2="34" y2="10" stroke="#c68642" stroke-width="7" stroke-linecap="round"/><path d="M-40 14 q10 -6 20 0 t20 0 t20 0 t20 0" stroke="#fff" stroke-width="3" fill="none"/></g>
<g transform="translate(200 300)"><path d="M-62 -6 L-44 -46 L-34 -6 Z" fill="#7d8fa3"/><path d="M-40 6 Q-40 -40 0 -46 Q40 -46 44 6 Z" fill="#8fa3b8"/><path d="M-26 -4 Q4 18 34 -6 Q4 4 -26 -4 Z" fill="#fff" stroke="#556" stroke-width="2"/><path d="M-18 -2 l3 5 l3 -4 l3 5 l3 -4 l3 5 l3 -4 l3 5 l3 -4 l3 5 l3 -5" stroke="#556" stroke-width="1.2" fill="none"/><circle cx="10" cy="-26" r="6" fill="#fff"/><circle cx="12" cy="-26" r="3" fill="#222"/><circle cx="-12" cy="-26" r="6" fill="#fff"/><circle cx="-10" cy="-26" r="3" fill="#222"/><path d="M-70 8 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#fff" stroke-width="3" fill="none"/></g>
<rect y="330" width="800" height="170" fill="#ffe29a"/>
<path d="M150 470 L160 420 L200 420 L210 470 Z M168 420 L168 400 L176 400 L176 410 L184 410 L184 400 L192 400 L192 420 Z" fill="#e9c46a" stroke="#c9a227" stroke-width="2"/><line x1="180" y1="400" x2="180" y2="380" stroke="#555" stroke-width="2"/><path d="M180 380 L196 386 L180 392Z" fill="#e63946"/>
${builder.svg}${line(builder.rh, [builder.rh[0] - 10, builder.rh[1] + 30], '#8b5a2b', 4)}<path d="M${builder.rh[0] - 18} ${builder.rh[1] + 28} h16 l-4 12 h-8 z" fill="#1f6bff"/><path d="M290 470 L296 448 L320 448 L326 470 Z" fill="#ffd23f"/><path d="M296 448 Q308 432 320 448" stroke="#333" stroke-width="2" fill="none"/>
<g transform="translate(0 -38) rotate(26 480 447)"><rect x="380" y="430" width="200" height="34" rx="8" fill="#f15bb5"/><rect x="380" y="442" width="200" height="8" fill="#fff" opacity=".6"/>
<g transform="translate(540 438) rotate(-90)">${sleeper.svg}</g></g>${zzz(418, 362)}
<g transform="translate(720 470)"><line x1="0" y1="0" x2="-30" y2="-160" stroke="#666" stroke-width="5"/><path d="M-110 -140 Q-30 -220 50 -140 Z" fill="#ffd23f"/><path d="M-110 -140 Q-70 -190 -30 -195 L-30 -140Z" fill="#ff4f6d"/></g>
${iceGirl.svg}${ice(iceGirl.lh)}
<g stroke="#333" stroke-width="3" fill="none"><path d="M300 140 q10 -10 20 0 q10 -10 20 0"/><path d="M380 110 q7 -7 14 0 q7 -7 14 0"/></g>
<g transform="translate(515 120)"><path d="M-2 -2 Q-22 -40 -50 -30 Q-26 -20 -8 6 Z" fill="#b8c2cc" stroke="#555" stroke-width="1.5"/><path d="M-22 0 L-34 -6 L-32 6 Z" fill="#fff" stroke="#555" stroke-width="1.5"/><ellipse cx="0" cy="0" rx="22" ry="9" fill="#fff" stroke="#555" stroke-width="1.5"/><circle cx="20" cy="-6" r="8" fill="#fff" stroke="#555" stroke-width="1.5"/><path d="M27 -7 L38 -4 L27 -2 Z" fill="#ff9f1c"/><circle cx="22" cy="-8" r="1.6" fill="#222"/><path d="M4 -2 Q14 -42 40 -40 Q22 -22 10 6 Z" fill="#d5dde4" stroke="#555" stroke-width="1.5"/></g>
<g fill="#fff" stroke="#777" stroke-width="1.5"><path d="M494 148 q-8 10 0 15 q8 -5 0 -15 Z"/><path d="M492 188 q-10 13 0 20 q10 -7 0 -20 Z"/></g><circle cx="492" cy="202" r="2.5" fill="#8a7a5a"/><path d="M486 168 v10 M500 168 v10 M484 208 v12 M502 208 v12" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`, '#9be7ff');
}
/* KITCHEN: dad cuts carrots, girl mixes a cake, cat sleeps on a chair, soup on the cooker, clock at six */
{
  const dad = person(190, 492, { s: 1.8, legs: 'stand', arms: 'front', shirt: '#1f6bff', pants: '#2b2d42', skin: SK[1], hair: '#222', apron: true });
  const girl = person(440, 492, { s: 1.55, legs: 'stand', arms: 'bothFront', shirt: '#ff4f6d', pants: '#3d5a80', long: true, hair: '#d9a441', skin: SK[4], mouth: 'open' });
  const bx = (girl.lh[0] + girl.rh[0]) / 2, by = girl.lh[1] + 6;
  P.kitchen = W(`<rect width="800" height="500" fill="#fff3d6"/><rect y="440" width="800" height="60" fill="#d4a373"/>
<rect x="540" y="50" width="200" height="140" fill="#9be7ff" stroke="#fff" stroke-width="10"/><line x1="640" y1="50" x2="640" y2="190" stroke="#fff" stroke-width="8"/><circle cx="700" cy="100" r="20" fill="#ffd23f"/>
<rect x="40" y="40" width="160" height="70" fill="#e76f51"/><rect x="40" y="118" width="160" height="10" fill="#8b5a2b"/>
${clock(370, 80, 6, 0)}
<rect x="0" y="330" width="800" height="22" fill="#2a9d8f"/><rect x="0" y="352" width="800" height="88" fill="#264653"/>${[100, 300, 500, 700].map(x => `<rect x="${x - 60}" y="366" width="120" height="60" rx="4" fill="#2f5d6e"/><rect x="${x - 10}" y="380" width="20" height="5" rx="2" fill="#ccc"/>`).join('')}
<rect x="560" y="306" width="120" height="26" rx="4" fill="#555"/><rect x="584" y="270" width="72" height="38" rx="6" fill="#c0c0c0"/><path d="M600 262 Q610 244 603 226 M626 262 Q636 244 629 226" stroke="#bbb" stroke-width="3" fill="none"/>
<g transform="translate(322 286) rotate(-12) scale(1.25)" stroke-linecap="round"><path d="M-30 0 Q-52 -6 -58 -26" stroke="#7d7d7d" stroke-width="6" fill="none"/><line x1="-20" y1="4" x2="-46" y2="14" stroke="#7d7d7d" stroke-width="5"/><line x1="-24" y1="2" x2="-50" y2="6" stroke="#6a6a6a" stroke-width="5"/><line x1="20" y1="2" x2="46" y2="-4" stroke="#7d7d7d" stroke-width="5"/><line x1="18" y1="5" x2="44" y2="6" stroke="#6a6a6a" stroke-width="5"/><ellipse cx="0" cy="0" rx="30" ry="10" fill="#7d7d7d"/><circle cx="32" cy="-8" r="11" fill="#7d7d7d"/><path d="M26 -15 L26 -28 L33 -18 Z M36 -18 L42 -28 L42 -13 Z" fill="#7d7d7d"/><ellipse cx="31" cy="-10" rx="2" ry="2.6" fill="#ffd23f"/><ellipse cx="38" cy="-10" rx="2" ry="2.6" fill="#ffd23f"/><circle cx="31.5" cy="-10" r="1" fill="#111"/><circle cx="38.5" cy="-10" r="1" fill="#111"/><path d="M36 -2 q10 3 9 -9" stroke="#ff6f91" stroke-width="3.5" fill="none"/><path d="M40 -5 L54 -8 M40 -3 L54 -1 M28 -4 L18 -7 M28 -2 L18 0" stroke="#333" stroke-width=".9"/></g><path d="M262 312 h-18 M266 300 h-24" stroke="#bbb" stroke-width="2.5" stroke-linecap="round"/>
${dad.svg}<rect x="${dad.lh[0] - 30}" y="${dad.lh[1] + 2}" width="90" height="10" rx="3" fill="#c9a227"/>${[0, 1, 2].map(i => `<rect x="${dad.lh[0] - 24 + i * 16}" y="${dad.lh[1] - 6}" width="12" height="8" rx="3" fill="#f77f00"/>`).join('')}<path d="M${dad.rh[0] - 4} ${dad.rh[1]} l30 -4 l0 6 z" fill="#ccc" stroke="#888"/>
${girl.svg}<path d="M${bx - 36} ${by - 6} Q${bx} ${by + 34} ${bx + 36} ${by - 6} Z" fill="#fff" stroke="#999" stroke-width="2"/><ellipse cx="${bx}" cy="${by - 6}" rx="36" ry="9" fill="#f4d58d" stroke="#999" stroke-width="2"/>${line(girl.rh, [bx + 4, by - 40], '#8b5a2b', 4)}${note(girl.head[0] + 40, girl.head[1] - 10, '#9b5de5', 10)}${note(girl.head[0] + 66, girl.head[1] - 40, '#ff4f6d', -8)}${note(girl.head[0] + 92, girl.head[1] - 18, '#1f6bff', 12)}
<g transform="translate(720 470)"><rect x="-34" y="-62" width="68" height="10" fill="#8b5a2b"/><rect x="-30" y="-120" width="8" height="68" fill="#8b5a2b"/><rect x="-30" y="-52" width="6" height="52" fill="#8b5a2b"/><rect x="24" y="-52" width="6" height="52" fill="#8b5a2b"/>${cat(4, -62, '#ff9f1c', true)}</g>${zzz(735, 380)}`, '#fff3d6');
}
/* SNOW: children build a snowman, a boy throws a snowball, a girl sledges, a man skis */
{
  const builder = person(250, 470, { s: .9, legs: 'stand', arms: 'holdR', shirt: '#9b5de5', pants: '#222', hat: '#ffd23f', skin: SK[2], sleeves: true });
  const thrower = person(640, 470, { legs: 'walk', arms: [[-40, -60], [160, 120]], shirt: '#ff4f6d', pants: '#222', hat: '#1f6bff', skin: SK[1], sleeves: true, mouth: 'open' });
  const sledger = person(0, 0, { legs: 'sit', arms: 'up', shirt: '#00b8a9', pants: '#1f6bff', hat: '#ff4f6d', skin: SK[0], long: true, hair: '#7b3f00', sleeves: true, mouth: 'open' });
  const skier = person(0, 0, { s: .7, legs: 'wide', arms: [[-40, -30], [40, 30]], shirt: '#e63946', pants: '#222', cap: '#222', skin: SK[1], glasses: true, sleeves: true });
  P.snow = W(`<path d="M0 260 L160 110 L300 240 L450 80 L620 250 L720 150 L800 220 L800 500 L0 500Z" fill="#d9e8f5"/><path d="M160 110 L190 140 L130 140Z M450 80 L490 120 L410 120Z" fill="#fff"/>
<g transform="translate(238 174) rotate(-12) scale(1.4)" stroke="#5f7894" stroke-width="2"><line x1="-6" y1="-14" x2="-14" y2="0" stroke="#f4f7fb" stroke-width="10" stroke-linecap="round"/><line x1="6" y1="-14" x2="10" y2="0" stroke="#f4f7fb" stroke-width="10" stroke-linecap="round"/><path d="M-16 -28 L-20 -40 L-12 -52 L0 -56 L12 -52 L19 -40 L16 -26 L14 -12 L6 -16 L0 -10 L-6 -16 L-14 -12 Z" fill="#fff"/><line x1="-12" y1="-44" x2="-26" y2="-30" stroke="#f4f7fb" stroke-width="9" stroke-linecap="round"/><line x1="12" y1="-44" x2="20" y2="-26" stroke="#f4f7fb" stroke-width="9" stroke-linecap="round"/><path d="M-12 -62 L-8 -76 L0 -72 L8 -78 L12 -62 L8 -52 L-10 -52 Z" fill="#fff"/><ellipse cx="-4" cy="-62" rx="7" ry="8" fill="#9fb4c9" stroke="none"/><circle cx="-7" cy="-64" r="1.6" fill="#222" stroke="none"/><circle cx="-1" cy="-64" r="1.6" fill="#222" stroke="none"/><path d="M-8 -58 q4 3 8 0" stroke="#334" stroke-width="1.4" fill="none"/></g>
<g fill="#b8cbe0">${[0, 1, 2].map(i => `<ellipse cx="${262 + i * 18}" cy="${205 + i * 17}" rx="5" ry="3"/>`).join('')}</g>
<g transform="translate(610 100) rotate(-6)"><rect x="20" y="-8" width="62" height="9" rx="4" fill="#d62839"/><path d="M80 -10 l10 -12 l4 2 l-6 16 Z" fill="#d62839"/><ellipse cx="88" cy="-10" rx="3" ry="14" fill="#555" opacity=".6"/><ellipse cx="0" cy="0" rx="36" ry="22" fill="#e63946"/><path d="M-34 -4 Q-30 -20 -8 -20 L-8 2 L-34 4 Z" fill="#bfe3ff" stroke="#fff" stroke-width="2"/><rect x="-2" y="-30" width="5" height="10" fill="#333"/><rect x="-62" y="-34" width="124" height="4" rx="2" fill="#333"/><line x1="-14" y1="20" x2="-18" y2="30" stroke="#333" stroke-width="3"/><line x1="14" y1="20" x2="18" y2="30" stroke="#333" stroke-width="3"/><rect x="-34" y="29" width="64" height="4" rx="2" fill="#333"/><circle cx="14" cy="-4" r="4" fill="#fff" opacity=".6"/></g>
<path d="M0 300 L800 300 L800 500 L0 500 Z" fill="#fff"/><path d="M380 300 Q520 280 640 330 L640 360 Q520 300 380 320 Z" fill="#eef5fc"/>
<g transform="translate(90 300)"><rect x="-60" y="-80" width="120" height="80" fill="#8b5a2b"/><path d="M-75 -80 L0 -130 L75 -80Z" fill="#fff"/><rect x="-15" y="-40" width="30" height="40" fill="#5a3a1a"/><rect x="25" y="-65" width="24" height="20" fill="#ffd23f"/><rect x="30" y="-120" width="14" height="30" fill="#5a3a1a"/><path d="M37 -128 q-8 -14 4 -26" stroke="#ccc" stroke-width="4" fill="none"/></g>
<g transform="translate(340 470)"><circle cy="-30" r="34" fill="#fff" stroke="#cde" stroke-width="2"/><circle cy="-86" r="24" fill="#fff" stroke="#cde" stroke-width="2"/><path d="M-2 -86 L22 -82 L-2 -78Z" fill="#f77f00"/><circle cx="-7" cy="-92" r="2.5"/><circle cx="7" cy="-92" r="2.5"/><rect x="-22" y="-116" width="44" height="8" fill="#222"/><rect x="-15" y="-140" width="30" height="24" fill="#222"/><line x1="30" y1="-60" x2="58" y2="-84" stroke="#7a4a24" stroke-width="4"/><path d="M-22 -66 L22 -66 L22 -58 L-22 -58Z" fill="#e63946"/><circle cy="-40" r="3"/><circle cy="-26" r="3"/></g>
${builder.svg}<circle cx="${builder.rh[0] + 6}" cy="${builder.rh[1]}" r="8" fill="#fff" stroke="#cde"/>
<g transform="translate(500 330) rotate(12)"><path d="M-60 6 L50 6 Q66 6 62 -8" stroke="#e63946" stroke-width="6" fill="none"/><rect x="-52" y="-2" width="96" height="8" fill="#8b5a2b"/><g transform="translate(-10 -2)">${sledger.svg}</g></g>
${thrower.svg}<circle cx="${thrower.rh[0]}" cy="${thrower.rh[1] - 6}" r="8" fill="#fff" stroke="#cde"/><circle cx="520" cy="420" r="7" fill="#fff" stroke="#cde"/><path d="M528 418 l10 0 M530 424 l10 2" stroke="#cde" stroke-width="2"/>
<g transform="translate(720 270) rotate(-8)">${skier.svg}<line x1="-34" y1="2" x2="30" y2="2" stroke="#1f6bff" stroke-width="4"/><line x1="-20" y1="6" x2="40" y2="6" stroke="#1f6bff" stroke-width="4"/></g>
${tree(770, 320, .5, '#2a6f4b')}${tree(25, 360, .45, '#2a6f4b')}${snow()}`, '#b8d8f2');
}
/* CLASSROOM: teacher points at the board, girl puts her hand up, boy writes in his exercise book, boy sleeps on his desk */
{
  const teacher = person(670, 345, { s: 1.2, legs: 'stand', arms: 'pointL', shirt: '#9b5de5', pants: '#2b2d42', skin: SK[2], hair: '#555', long: true });
  const kids = [
    person(140, 470, { s: 1.3, legs: 'sit', arms: 'front', shirt: '#ffd23f', pants: '#2b2d42', skin: SK[0], hair: '#222' }),
    person(320, 470, { s: 1.3, reach: 1.45, legs: 'sit', arms: 'hand', shirt: '#ff4f6d', pants: '#2b2d42', skin: SK[3], long: true, hair: '#7b3f00', mouth: 'open' }),
    person(500, 470, { s: 1.3, legs: 'sit', arms: 'cross', shirt: '#00b8a9', pants: '#2b2d42', skin: SK[1], hair: '#222', sleep: true, mouth: 'none' })];
  const desk = x => `<rect x="${x - 62}" y="384" width="124" height="14" fill="#8b5a2b"/><rect x="${x - 56}" y="398" width="9" height="72" fill="#8b5a2b"/><rect x="${x + 47}" y="398" width="9" height="72" fill="#8b5a2b"/>`;
  P.classroom = W(`<rect width="800" height="500" fill="#ffeacc"/><rect y="420" width="800" height="80" fill="#b5835a"/>
<rect x="200" y="50" width="400" height="190" fill="#2d6a4f" stroke="#8b5a2b" stroke-width="10"/><text x="400" y="110" font-family="Comic Sans MS, Arial, sans-serif" font-size="30" text-anchor="middle" fill="#fff">Monday</text><text x="400" y="165" font-family="Comic Sans MS, Arial, sans-serif" font-size="30" text-anchor="middle" fill="#fff">I like English!</text><line x1="228" y1="245" x2="228" y2="292" stroke="#666" stroke-width="1.2"/><g transform="translate(228 304)" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round">${[-1, 1].map(d => `<path d="M${4 * d} -4 q${12 * d} -12 ${18 * d} -2"/><path d="M${5 * d} -1 q${14 * d} -6 ${20 * d} 4"/><path d="M${5 * d} 2 q${14 * d} 0 ${18 * d} 12"/><path d="M${4 * d} 5 q${10 * d} 6 ${12 * d} 16"/>`).join('')}<ellipse cx="0" cy="0" rx="9" ry="11" fill="#333" stroke="none"/><circle cx="-3.5" cy="-3" r="3" fill="#fff" stroke="none"/><circle cx="3.5" cy="-3" r="3" fill="#fff" stroke="none"/><circle cx="-3" cy="-2.5" r="1.4" fill="#111" stroke="none"/><circle cx="4" cy="-2.5" r="1.4" fill="#111" stroke="none"/><path d="M-4 4 q4 4 8 0" stroke="#fff" stroke-width="1.4"/></g>
${clock(700, 80, 9, 0)}
<rect x="30" y="60" width="120" height="140" fill="#9be7ff"/><clipPath id="win"><rect x="30" y="60" width="120" height="140"/></clipPath><g clip-path="url(#win)"><ellipse cx="90" cy="215" rx="52" ry="40" fill="#b07a45"/><circle cx="60" cy="112" r="15" fill="#b07a45"/><circle cx="120" cy="112" r="15" fill="#b07a45"/><circle cx="60" cy="112" r="8" fill="#e3b98a"/><circle cx="120" cy="112" r="8" fill="#e3b98a"/><circle cx="90" cy="145" r="36" fill="#b07a45"/><ellipse cx="90" cy="158" rx="16" ry="12" fill="#e3b98a"/><ellipse cx="90" cy="152" rx="6" ry="4" fill="#3a2414"/><path d="M84 163 q6 5 12 0" stroke="#3a2414" stroke-width="2" fill="none"/><circle cx="76" cy="138" r="4" fill="#111"/><circle cx="104" cy="138" r="4" fill="#111"/><circle cx="77" cy="136.5" r="1.3" fill="#fff"/><circle cx="105" cy="136.5" r="1.3" fill="#fff"/><ellipse cx="54" cy="192" rx="13" ry="10" fill="#b07a45"/><ellipse cx="126" cy="192" rx="13" ry="10" fill="#b07a45"/></g><rect x="30" y="60" width="120" height="140" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-width="8"/>
<ellipse cx="672" cy="452" rx="34" ry="7" fill="#000" opacity=".15"/><g transform="rotate(-16 670 345)">${teacher.svg}${line(teacher.lh, [575, 205], '#8b5a2b', 4)}</g><g stroke="#c9a2f5" stroke-width="3" stroke-linecap="round"><path d="M652 362 q-4 12 0 22"/><path d="M672 366 q4 12 0 24"/><path d="M692 360 q-4 12 0 22"/></g><g fill="#ffd23f">${[[636, 350], [712, 344], [656, 398], [700, 396]].map(([x, y]) => `<path d="M${x} ${y - 6} l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2 z"/>`).join('')}</g>
${kids[0].svg}${desk(140)}<path d="M108 376 L140 381 L172 376 L172 388 L108 388 Z" fill="#fff" stroke="#888"/><line x1="140" y1="379" x2="140" y2="388" stroke="#888"/><line x1="146" y1="381" x2="166" y2="378" stroke="#bbb"/><line x1="146" y1="385" x2="166" y2="382" stroke="#bbb"/>${line([kids[0].rh[0] + 2, kids[0].rh[1]], [kids[0].rh[0] + 12, kids[0].rh[1] - 22], '#f4a261', 4)}
${kids[1].svg}${desk(320)}<rect x="290" y="376" width="44" height="9" fill="#1f6bff"/>
${desk(500)}${kids[2].svg.replace(/<circle cx="([\d.]+)" cy="([\d.]+)" r="15"/, (m0, a, b) => m0)}${zzz(530, 330)}
<rect x="440" y="358" width="70" height="12" fill="#00b8a9" opacity="0"/>`, '#ffeacc');
}
/* MARKET: woman buys apples and pays, seller gives a bag, boy rides a bike, small girl with a balloon, dog */
{
  const seller = person(225, 470, { legs: 'stand', arms: 'holdR', shirt: '#2a9d8f', pants: '#222', skin: SK[3], bald: true, apron: true });
  const buyer = person(330, 470, { legs: 'stand', arms: 'holdL', shirt: '#ff4f6d', pants: '#3d5a80', long: true, skin: SK[0], hair: '#d9a441' });
  const dad = person(470, 480, { legs: 'walk', arms: 'holdR', shirt: '#ffd23f', pants: '#264653', skin: SK[1], hair: '#4a2c17' });
  const kid = person(520, 480, { s: .65, legs: 'walk', arms: [[-160, -175], [12, 6]], shirt: '#9b5de5', pants: '#264653', skin: SK[1], hair: '#4a2c17', long: true });
  const cyclist = person(0, 0, { s: .9, legs: 'sit', arms: [[60, 80], [60, 80]], shirt: '#1f6bff', pants: '#222', skin: SK[2], cap: '#e63946' });
  P.market = W(`${sun(720, 70)}<rect y="330" width="800" height="170" fill="#c8b6a6"/>
<rect x="330" y="40" width="140" height="290" fill="#e9c46a"/><path d="M320 40 L400 -10 L480 40Z" fill="#e76f51"/>${clock(400, 100, 10, 0)}<rect x="375" y="250" width="50" height="80" fill="#8b5a2b"/>
<rect x="0" y="120" width="320" height="210" fill="#f4a261"/>${[30, 130].map(x => `<rect x="${x}" y="150" width="60" height="56" fill="#bfe3ff" stroke="#fff" stroke-width="5"/><line x1="${x + 30}" y1="150" x2="${x + 30}" y2="206" stroke="#fff" stroke-width="4"/>`).join('')}
<rect x="230" y="150" width="60" height="56" fill="#3d2a1e" stroke="#fff" stroke-width="5"/><path d="M228 148 L210 156 L210 212 L228 208 Z" fill="#bfe3ff" stroke="#fff" stroke-width="3"/><path d="M292 148 L310 156 L310 212 L292 208 Z" fill="#bfe3ff" stroke="#fff" stroke-width="3"/>
<g><path d="M246 210 Q244 186 256 176 Q262 168 276 168 L300 170 Q312 174 310 186 Q304 194 286 192 L272 192 Q268 204 270 210 Z" fill="#5cb85c"/><path d="M252 176 l4 -8 l4 6 l4 -9 l4 8 l4 -8 l3 9" fill="#3a8f3a"/><circle cx="276" cy="176" r="4.5" fill="#fff"/><circle cx="277" cy="176" r="2.2" fill="#111"/><circle cx="304" cy="176" r="1.5" fill="#1e5e1e"/><path d="M282 186 L306 186" stroke="#1e5e1e" stroke-width="1.5"/><path d="M286 186 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4" fill="#fff" stroke="#fff" stroke-width=".5"/><path d="M262 200 q8 2 10 8" stroke="#5cb85c" stroke-width="5" stroke-linecap="round" fill="none"/></g>
<rect x="226" y="204" width="68" height="6" fill="#fff"/>${[...Array(11)].map((_, i) => { const x = 28 + i * 26, y = 120, up = i % 2 ? -1 : 0; return `<g transform="translate(${x} ${y + up})" stroke="#222" stroke-width="1.4" fill="#222"><line x1="-6" y1="-4" x2="-10" y2="0"/><line x1="-1" y1="-4" x2="-2" y2="0"/><line x1="2" y1="-4" x2="5" y2="0"/><line x1="-4" y1="-4" x2="-7" y2="1" /><line x1="0" y1="-4" x2="1" y2="1"/><line x1="3" y1="-4" x2="8" y2="1"/><ellipse cx="-8" cy="-6" rx="4.5" ry="3.2" stroke="none"/><ellipse cx="-1" cy="-6" rx="2.6" ry="2" stroke="none"/><circle cx="4" cy="-7" r="2.6" stroke="none"/><path d="M5 -9 q2 -5 6 -5 M6 -8 q4 -3 7 -1" fill="none" stroke-width="1"/>${i === 4 ? '<path d="M-4 -12 q6 -8 12 0 z" fill="#3bb273" stroke="#2e7d4f"/>' : i === 8 ? '<rect x="-5" y="-15" width="9" height="7" rx="2" fill="#e63946" stroke="none"/>' : ''}</g>`; }).join('')}<rect x="480" y="130" width="320" height="200" fill="#90be6d"/>${[630, 720].map(x => `<rect x="${x}" y="150" width="56" height="56" fill="#bfe3ff" stroke="#fff" stroke-width="5"/><line x1="${x + 28}" y1="150" x2="${x + 28}" y2="206" stroke="#fff" stroke-width="4"/>`).join('')}
<rect x="520" y="150" width="60" height="56" fill="#3d2a1e" stroke="#fff" stroke-width="5"/><path d="M518 148 L502 156 L502 212 L518 208 Z" fill="#bfe3ff" stroke="#fff" stroke-width="3"/><path d="M582 148 L598 156 L598 212 L582 208 Z" fill="#bfe3ff" stroke="#fff" stroke-width="3"/>
<g stroke="#d62839" stroke-linecap="round" fill="none"><path d="M542 172 Q528 160 520 142" stroke-width="4"/><path d="M520 142 l-6 -6 M520 142 l-2 -8 M520 142 l3 -7" stroke-width="2.5"/><path d="M544 186 Q536 196 528 204" stroke-width="4"/><path d="M546 162 Q538 140 528 136 M556 160 Q560 140 572 134" stroke-width="2"/></g><circle cx="528" cy="136" r="2.5" fill="#d62839"/><circle cx="572" cy="134" r="2.5" fill="#d62839"/><ellipse cx="552" cy="196" rx="14" ry="12" fill="#d62839"/><ellipse cx="550" cy="174" rx="15" ry="14" fill="#ff4f6d"/><circle cx="544" cy="171" r="5" fill="#fff"/><circle cx="556" cy="171" r="5" fill="#fff"/><circle cx="543" cy="171" r="2.4" fill="#111"/><circle cx="555" cy="171" r="2.4" fill="#111"/><path d="M543 180 q6 6 12 0" stroke="#fff" stroke-width="2" fill="none"/><path d="M506 128 q-6 -4 -10 0 M504 120 q-8 -6 -14 -2" stroke="#556" stroke-width="2" fill="none"/>
<rect x="514" y="204" width="72" height="6" fill="#fff"/>

${[[60, '#e63946', '#e63946'], [600, '#00b8a9', '#ffd23f']].map(([x, c1, f]) => `<g transform="translate(${x} 330)"><rect x="-10" y="0" width="150" height="70" fill="#8b5a2b"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-14 + i * 26} -80 L${12 + i * 26} -80 L${12 + i * 26} -60 Q${-1 + i * 26} -50 ${-14 + i * 26} -60Z" fill="${i % 2 ? '#fff' : c1}"/>`).join('')}<line x1="-8" y1="-60" x2="-8" y2="0" stroke="#555" stroke-width="4"/><line x1="138" y1="-60" x2="138" y2="0" stroke="#555" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${8 + i * 18}" cy="-6" r="9" fill="${f}"/>`).join('')}<text x="65" y="40" font-family="Arial" font-size="18" fill="#fff" text-anchor="middle">${x < 300 ? 'APPLES' : 'CHEESE'}</text></g>`).join('')}
${seller.svg}<path d="M${seller.rh[0] - 8} ${seller.rh[1] - 4} h24 l-3 24 h-18 z" fill="#c9a227"/><circle cx="${seller.rh[0] + 2}" cy="${seller.rh[1] - 6}" r="6" fill="#e63946"/><circle cx="${seller.rh[0] + 10}" cy="${seller.rh[1] - 6}" r="6" fill="#e63946"/>
${buyer.svg}<rect x="${buyer.lh[0] - 14}" y="${buyer.lh[1] - 6}" width="14" height="9" fill="#90be6d" stroke="#2a6f4b"/>
${dad.svg}${kid.svg}${line(dad.rh, kid.lh, SK[1], 4)}<line x1="${kid.lh[0]}" y1="${kid.lh[1] - 2}" x2="${kid.lh[0] + 6}" y2="${kid.lh[1] - 80}" stroke="#555"/><ellipse cx="${kid.lh[0] + 6}" cy="${kid.lh[1] - 100}" rx="16" ry="20" fill="#e63946"/>
<g transform="translate(700 470)"><circle cx="-36" cy="0" r="24" fill="none" stroke="#222" stroke-width="5"/><circle cx="36" cy="0" r="24" fill="none" stroke="#222" stroke-width="5"/><path d="M-36 0 L-8 -32 L22 -32 L36 0 M-8 -32 L0 0 M22 -32 L26 -44" stroke="#e63946" stroke-width="5" fill="none"/><g transform="translate(-8 4)">${cyclist.svg}</g></g>
${dog(600, 490, '#d9a441')}`, '#8fd3ff');
}
/* STATION: man with a suitcase looks at the board, woman uses her phone, girl runs with a backpack (late), boy on a bench eats a sandwich */
{
  const man = person(120, 470, { legs: 'stand', arms: 'holdR', shirt: '#264653', pants: '#222', skin: SK[1], hair: '#555' });
  const phoneW = person(300, 470, { legs: 'stand', arms: [[-12, -6], [20, -120]], shirt: '#9b5de5', pants: '#333', long: true, skin: SK[3], hair: '#111' });
  const runner = person(520, 480, { legs: 'run', arms: 'run', shirt: '#ff4f6d', pants: '#1f6bff', skin: SK[0], hair: '#d9a441', long: true, backpack: '#2a9d8f', mouth: 'open' });
  const eater = person(700, 480, { legs: 'sit', arms: [[-12, -6], [20, -150]], shirt: '#ffd23f', pants: '#333', skin: SK[2], hair: '#111' });
  P.station = W(`<rect width="800" height="500" fill="#dfe7ef"/><rect y="0" width="800" height="40" fill="#5a6b7c"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 170 + 30}" y="40" width="12" height="320" fill="#5a6b7c"/>`).join('')}
<rect x="290" y="60" width="220" height="70" fill="#14213d"/><text x="400" y="90" font-family="monospace" font-size="18" text-anchor="middle" fill="#ffd23f">10:15 OXFORD</text><text x="400" y="116" font-family="monospace" font-size="16" text-anchor="middle" fill="#ff4f6d">DELAYED 20 MIN</text>
${clock(640, 100, 10, 15)}
<g transform="translate(0 340)"><rect x="0" y="-150" width="560" height="140" rx="20" fill="#1f6bff"/><path d="M540 -150 L610 -150 Q690 -140 700 -60 L700 -10 L540 -10 Z" fill="#1f6bff"/><path d="M600 -136 L618 -136 Q668 -128 680 -86 L600 -86 Z" fill="#bfe3ff"/><circle cx="625" cy="-104" r="9" fill="#f1c27d"/><path d="M615 -108 q10 -12 20 0" fill="#111"/><rect x="616" y="-96" width="18" height="10" fill="#264653"/><circle cx="688" cy="-30" r="7" fill="#fff3b0" stroke="#333" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${30 + i * 110}" y="-130" width="80" height="50" rx="6" fill="#bfe3ff"/>`).join('')}<rect x="0" y="-60" width="700" height="12" fill="#ffd23f"/></g>
<clipPath id="w3"><rect x="250" y="210" width="80" height="50" rx="6"/></clipPath><g clip-path="url(#w3)"><ellipse cx="290" cy="268" rx="34" ry="18" fill="#3a3a3a"/><circle cx="290" cy="234" r="18" fill="#3a3a3a"/><ellipse cx="290" cy="240" rx="12" ry="10" fill="#7a6a5a"/><ellipse cx="290" cy="228" rx="13" ry="5" fill="#7a6a5a"/><circle cx="285" cy="228" r="2" fill="#111"/><circle cx="295" cy="228" r="2" fill="#111"/><circle cx="287" cy="238" r="1.3" fill="#111"/><circle cx="293" cy="238" r="1.3" fill="#111"/><path d="M284 244 q6 4 12 0" stroke="#111" stroke-width="1.6" fill="none"/></g>
<clipPath id="w4"><rect x="360" y="210" width="80" height="50" rx="6"/></clipPath><g clip-path="url(#w4)"><ellipse cx="400" cy="262" rx="34" ry="16" fill="#f4c542"/><circle cx="388" cy="256" r="4" fill="#b5651d"/><circle cx="410" cy="252" r="4" fill="#b5651d"/></g>
<ellipse cx="406" cy="192" rx="15" ry="4" fill="#14213d"/><g><path d="M394 256 L404 150 L418 150 L410 256 Z" fill="#f4c542"/><circle cx="403" cy="232" r="3.5" fill="#b5651d"/><circle cx="408" cy="200" r="3.5" fill="#b5651d"/><circle cx="412" cy="172" r="3" fill="#b5651d"/><ellipse cx="420" cy="146" rx="20" ry="11" fill="#f4c542" transform="rotate(-10 420 146)"/><line x1="408" y1="138" x2="406" y2="126" stroke="#b5651d" stroke-width="3"/><line x1="416" y1="136" x2="416" y2="124" stroke="#b5651d" stroke-width="3"/><circle cx="406" cy="125" r="3" fill="#b5651d"/><circle cx="416" cy="123" r="3" fill="#b5651d"/><ellipse cx="400" cy="142" rx="7" ry="3" fill="#f4c542" transform="rotate(-30 400 142)"/><circle cx="420" cy="142" r="2" fill="#222"/><circle cx="436" cy="148" r="1.5" fill="#222"/><path d="M426 152 q5 3 10 -1" stroke="#7a4a24" stroke-width="1.5" fill="none"/></g>
<g transform="translate(0 340)">${[60, 200, 360, 520].map(x => `<circle cx="${x}" cy="-8" r="14" fill="#222"/>`).join('')}</g>
<rect y="345" width="800" height="155" fill="#a3b1bf"/><rect y="345" width="800" height="10" fill="#ffd23f"/>
${man.svg}${suitcase(man.rh)}
${phoneW.svg}${phone(phoneW.rh)}
${runner.svg}<path d="M450 400 h-24 M454 420 h-30 M450 440 h-20" stroke="#778" stroke-width="3" stroke-linecap="round"/>
<rect x="650" y="438" width="110" height="10" fill="#5a3a1a"/><rect x="658" y="448" width="6" height="32" fill="#5a3a1a"/><rect x="746" y="448" width="6" height="32" fill="#5a3a1a"/>
${eater.svg}<path d="M${eater.rh[0] - 10} ${eater.rh[1] - 4} h20 l-2 10 h-16 z" fill="#f4d58d"/><rect x="${eater.rh[0] - 10}" y="${eater.rh[1] - 1}" width="20" height="3" fill="#6cc551"/>`, '#dfe7ef');
}
fs.mkdirSync(out, { recursive: true });
for (const k in P) fs.writeFileSync(`${out}/${k}.svg`, P[k]);
console.log(Object.keys(P).join(' '));
