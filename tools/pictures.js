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
    const L = Array.isArray(o.legs) ? o.legs : (LEGS[o.legs || 'stand'] || LEGS.stand);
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
const waves = (x, y, d = 0, c = '#222', n = 3) => `<g transform="translate(${x} ${y}) rotate(${d})" stroke="${c}" stroke-width="2.5" fill="none" stroke-linecap="round">${[...Array(n)].map((_, i) => `<path d="M${8 + i * 8} ${-8 - i * 5} q${6 + i * 2} ${8 + i * 5} 0 ${16 + i * 10}"/>`).join('')}</g>`;
const pops = (x, y, c = '#e63946') => `<g stroke="${c}" stroke-width="3" stroke-linecap="round">${[[-14, -10], [0, -16], [14, -10]].map(([a, b]) => `<line x1="${x + a * .5}" y1="${y + b * .5}" x2="${x + a}" y2="${y + b}"/>`).join('')}</g>`;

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
<g transform="translate(330 330)"><rect x="0" y="-110" width="220" height="110" rx="14" fill="#e63946"/><rect x="14" y="-96" width="190" height="40" fill="#bfe3ff"/><circle cx="40" cy="0" r="18" fill="#222"/><circle cx="180" cy="0" r="18" fill="#222"/><text x="110" y="-20" font-family="Arial,sans-serif" font-size="20" text-anchor="middle" fill="#fff">23</text></g><!--fx--><g><ellipse cx="430" cy="192" rx="40" ry="30" fill="#ff8fc0" stroke="#7a1f4f" stroke-width="2.5"/><ellipse cx="402" cy="212" rx="16" ry="9" fill="#f06aa8" stroke="#7a1f4f" stroke-width="2.5"/><rect x="438" y="200" width="14" height="20" rx="5" fill="#f06aa8" stroke="#7a1f4f" stroke-width="2.5"/><rect x="456" y="198" width="14" height="22" rx="5" fill="#ff8fc0" stroke="#7a1f4f" stroke-width="2.5"/><path d="M392 186 q-12 4 -10 14" stroke="#7a1f4f" stroke-width="3" fill="none"/><circle cx="474" cy="160" r="24" fill="#ffb3d6" stroke="#7a1f4f" stroke-width="2.5"/><ellipse cx="458" cy="164" rx="15" ry="20" fill="#ff8fc0" stroke="#7a1f4f" stroke-width="2.5"/><circle cx="482" cy="152" r="3" fill="#111"/><circle cx="483" cy="151" r="1" fill="#fff"/><path d="M478 170 q6 6 12 2" stroke="#556" stroke-width="1.5" fill="none"/><path d="M494 162 Q512 150 506 126 Q502 110 512 100" stroke="#7a1f4f" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M494 162 Q512 150 506 126 Q502 110 512 100" stroke="#ffb3d6" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M490 172 l10 -3" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g><!--/fx-->
<!--fx--><g stroke="#00e5ff" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M512 96 q-6 -24 -26 -30"/><path d="M514 94 q4 -28 22 -34"/><path d="M513 95 q0 -30 2 -42"/></g><g fill="#4cc9f0">${[[480, 74], [492, 62], [540, 66], [528, 54], [512, 46], [474, 90], [546, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g><!--/fx-->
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
<!--fx--><g transform="translate(200 300)"><path d="M-62 -6 L-44 -46 L-34 -6 Z" fill="#7d8fa3"/><path d="M-40 6 Q-40 -40 0 -46 Q40 -46 44 6 Z" fill="#8fa3b8"/><path d="M-26 -4 Q4 18 34 -6 Q4 4 -26 -4 Z" fill="#fff" stroke="#556" stroke-width="2"/><path d="M-18 -2 l3 5 l3 -4 l3 5 l3 -4 l3 5 l3 -4 l3 5 l3 -4 l3 5 l3 -5" stroke="#556" stroke-width="1.2" fill="none"/><circle cx="10" cy="-26" r="6" fill="#fff"/><circle cx="12" cy="-26" r="3" fill="#222"/><circle cx="-12" cy="-26" r="6" fill="#fff"/><circle cx="-10" cy="-26" r="3" fill="#222"/><path d="M-70 8 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#fff" stroke-width="3" fill="none"/></g><!--/fx-->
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
<rect x="560" y="306" width="120" height="26" rx="4" fill="#555"/><rect x="584" y="270" width="72" height="38" rx="6" fill="#c0c0c0"/><g fill="#fff" opacity=".85" stroke="#d0d0d0" stroke-width="1.5"><circle cx="612" cy="254" r="9"/><circle cx="624" cy="242" r="11"/><circle cx="614" cy="226" r="9"/><circle cx="630" cy="214" r="7"/></g>
<g transform="translate(322 286) rotate(-12) scale(1.25)" stroke-linecap="round"><path d="M-30 0 Q-52 -6 -58 -26" stroke="#7d7d7d" stroke-width="6" fill="none"/><line x1="-20" y1="4" x2="-46" y2="14" stroke="#7d7d7d" stroke-width="5"/><line x1="-24" y1="2" x2="-50" y2="6" stroke="#6a6a6a" stroke-width="5"/><line x1="20" y1="2" x2="46" y2="-4" stroke="#7d7d7d" stroke-width="5"/><line x1="18" y1="5" x2="44" y2="6" stroke="#6a6a6a" stroke-width="5"/><ellipse cx="0" cy="0" rx="30" ry="10" fill="#7d7d7d"/><circle cx="32" cy="-8" r="11" fill="#7d7d7d"/><path d="M26 -15 L26 -28 L33 -18 Z M36 -18 L42 -28 L42 -13 Z" fill="#7d7d7d"/><ellipse cx="31" cy="-10" rx="2" ry="2.6" fill="#ffd23f"/><ellipse cx="38" cy="-10" rx="2" ry="2.6" fill="#ffd23f"/><circle cx="31.5" cy="-10" r="1" fill="#111"/><circle cx="38.5" cy="-10" r="1" fill="#111"/><path d="M36 -2 q10 3 9 -9" stroke="#ff6f91" stroke-width="3.5" fill="none"/><path d="M40 -5 L54 -8 M40 -3 L54 -1 M28 -4 L18 -7 M28 -2 L18 0" stroke="#333" stroke-width=".9"/></g><path d="M262 312 h-18 M266 300 h-24" stroke="#bbb" stroke-width="2.5" stroke-linecap="round"/>
<g transform="translate(80 282) rotate(-14) scale(1.3)" stroke-linecap="round"><path d="M-14 2 Q-34 0 -40 14 Q-44 24 -54 22" stroke="#e7a3b3" stroke-width="2.5" fill="none"/><line x1="-8" y1="6" x2="-20" y2="14" stroke="#9aa3ad" stroke-width="3"/><line x1="8" y1="5" x2="20" y2="0" stroke="#9aa3ad" stroke-width="3"/><ellipse cx="0" cy="0" rx="16" ry="9" fill="#b8c0c8"/><circle cx="16" cy="-6" r="8" fill="#b8c0c8"/><circle cx="12" cy="-15" r="6" fill="#b8c0c8"/><circle cx="12" cy="-15" r="3.5" fill="#f4b6c2"/><circle cx="25" cy="-5" r="2.2" fill="#ff6f91"/><circle cx="18" cy="-8" r="1.6" fill="#111"/><path d="M24 -3 L32 -6 M24 -2 L32 0" stroke="#555" stroke-width=".8"/><path d="M14 -1 q3 2 6 0" stroke="#555" stroke-width="1" fill="none"/></g><path d="M44 290 h-14 M48 300 h-18" stroke="#bbb" stroke-width="2.5" stroke-linecap="round"/>
${dad.svg}<rect x="${dad.lh[0] - 30}" y="${dad.lh[1] + 2}" width="90" height="10" rx="3" fill="#c9a227"/>${[0, 1, 2].map(i => `<rect x="${dad.lh[0] - 24 + i * 16}" y="${dad.lh[1] - 6}" width="12" height="8" rx="3" fill="#f77f00"/>`).join('')}<path d="M${dad.rh[0] - 4} ${dad.rh[1]} l30 -4 l0 6 z" fill="#ccc" stroke="#888"/>
${girl.svg}<path d="M${bx - 36} ${by - 6} Q${bx} ${by + 34} ${bx + 36} ${by - 6} Z" fill="#fff" stroke="#999" stroke-width="2"/><ellipse cx="${bx}" cy="${by - 6}" rx="36" ry="9" fill="#f4d58d" stroke="#999" stroke-width="2"/>${line(girl.rh, [bx + 4, by - 40], '#8b5a2b', 4)}${note(girl.head[0] + 40, girl.head[1] - 10, '#9b5de5', 10)}${note(girl.head[0] + 66, girl.head[1] - 40, '#ff4f6d', -8)}${note(girl.head[0] + 92, girl.head[1] - 18, '#1f6bff', 12)}
<g transform="translate(720 470)"><rect x="-34" y="-62" width="68" height="10" fill="#8b5a2b"/><rect x="-30" y="-120" width="8" height="68" fill="#8b5a2b"/><rect x="-30" y="-52" width="6" height="52" fill="#8b5a2b"/><rect x="24" y="-52" width="6" height="52" fill="#8b5a2b"/>${cat(4, -62, '#ff9f1c', true)}</g>${zzz(735, 380)}`, '#fff3d6');
}
/* SNOW: children build a snowman, a boy throws a snowball, a girl sledges, a man skis */
{
  const builder = person(250, 470, { s: .9, legs: 'stand', arms: 'holdR', shirt: '#9b5de5', pants: '#222', hat: '#ffd23f', skin: SK[2], sleeves: true });
  const thrower = person(640, 470, { legs: 'walk', arms: [[-40, -60], [160, 120]], shirt: '#ff4f6d', pants: '#222', hat: '#1f6bff', skin: SK[1], sleeves: true, mouth: 'open' });
  const sledger = person(0, 0, { legs: [[90, 10], [84, 10]], arms: 'up', shirt: '#00b8a9', pants: '#1f6bff', hat: '#ff4f6d', skin: SK[0], long: true, hair: '#7b3f00', sleeves: true, mouth: 'open' });
  const skier = person(0, 0, { s: .7, legs: 'wide', arms: [[-40, -30], [40, 30]], shirt: '#e63946', pants: '#222', cap: '#222', skin: SK[1], glasses: true, sleeves: true });
  P.snow = W(`<path d="M0 260 L160 110 L300 240 L450 80 L620 250 L720 150 L800 220 L800 500 L0 500Z" fill="#d9e8f5"/><path d="M160 110 L190 140 L130 140Z M450 80 L490 120 L410 120Z" fill="#fff"/>
<!--fx--><g transform="translate(238 174) rotate(-12) scale(1.4)" stroke="#5f7894" stroke-width="2"><line x1="-6" y1="-14" x2="-14" y2="0" stroke="#f4f7fb" stroke-width="10" stroke-linecap="round"/><line x1="6" y1="-14" x2="10" y2="0" stroke="#f4f7fb" stroke-width="10" stroke-linecap="round"/><path d="M-16 -28 L-20 -40 L-12 -52 L0 -56 L12 -52 L19 -40 L16 -26 L14 -12 L6 -16 L0 -10 L-6 -16 L-14 -12 Z" fill="#fff"/><line x1="-12" y1="-44" x2="-26" y2="-30" stroke="#f4f7fb" stroke-width="9" stroke-linecap="round"/><line x1="12" y1="-44" x2="20" y2="-26" stroke="#f4f7fb" stroke-width="9" stroke-linecap="round"/><path d="M-12 -62 L-8 -76 L0 -72 L8 -78 L12 -62 L8 -52 L-10 -52 Z" fill="#fff"/><ellipse cx="-4" cy="-62" rx="7" ry="8" fill="#9fb4c9" stroke="none"/><circle cx="-7" cy="-64" r="1.6" fill="#222" stroke="none"/><circle cx="-1" cy="-64" r="1.6" fill="#222" stroke="none"/><path d="M-8 -58 q4 3 8 0" stroke="#334" stroke-width="1.4" fill="none"/></g><!--/fx-->
<!--fx--><g fill="#b8cbe0">${[0, 1, 2].map(i => `<ellipse cx="${262 + i * 18}" cy="${205 + i * 17}" rx="5" ry="3"/>`).join('')}</g><!--/fx-->
<g transform="translate(610 100) rotate(-6)"><rect x="20" y="-8" width="62" height="9" rx="4" fill="#d62839"/><path d="M80 -10 l10 -12 l4 2 l-6 16 Z" fill="#d62839"/><ellipse cx="88" cy="-10" rx="3" ry="14" fill="#555" opacity=".6"/><ellipse cx="0" cy="0" rx="36" ry="22" fill="#e63946"/><path d="M-34 -4 Q-30 -20 -8 -20 L-8 2 L-34 4 Z" fill="#bfe3ff" stroke="#fff" stroke-width="2"/><rect x="-2" y="-30" width="5" height="10" fill="#333"/><rect x="-62" y="-34" width="124" height="4" rx="2" fill="#333"/><line x1="-14" y1="20" x2="-18" y2="30" stroke="#333" stroke-width="3"/><line x1="14" y1="20" x2="18" y2="30" stroke="#333" stroke-width="3"/><rect x="-34" y="29" width="64" height="4" rx="2" fill="#333"/><circle cx="14" cy="-4" r="4" fill="#fff" opacity=".6"/></g>
<path d="M0 300 L800 300 L800 500 L0 500 Z" fill="#fff"/><path d="M380 300 Q520 280 640 330 L640 360 Q520 300 380 320 Z" fill="#eef5fc"/>
<g transform="translate(90 300)"><rect x="-60" y="-80" width="120" height="80" fill="#8b5a2b"/><path d="M-75 -80 L0 -130 L75 -80Z" fill="#fff"/><rect x="-15" y="-40" width="30" height="40" fill="#5a3a1a"/><rect x="25" y="-65" width="24" height="20" fill="#ffd23f"/><rect x="30" y="-120" width="14" height="30" fill="#5a3a1a"/><path d="M37 -128 q-8 -14 4 -26" stroke="#ccc" stroke-width="4" fill="none"/></g>
<g transform="translate(340 470)"><circle cy="-30" r="34" fill="#fff" stroke="#cde" stroke-width="2"/><circle cy="-86" r="24" fill="#fff" stroke="#cde" stroke-width="2"/><path d="M-2 -86 L22 -82 L-2 -78Z" fill="#f77f00"/><circle cx="-7" cy="-92" r="2.5"/><circle cx="7" cy="-92" r="2.5"/><rect x="-22" y="-116" width="44" height="8" fill="#222"/><rect x="-15" y="-140" width="30" height="24" fill="#222"/><line x1="30" y1="-60" x2="58" y2="-84" stroke="#7a4a24" stroke-width="4"/><path d="M-22 -66 L22 -66 L22 -58 L-22 -58Z" fill="#e63946"/><circle cy="-40" r="3"/><circle cy="-26" r="3"/></g>
${builder.svg}<circle cx="${builder.rh[0] + 6}" cy="${builder.rh[1]}" r="8" fill="#fff" stroke="#cde"/>
<g transform="translate(500 330) rotate(12)"><path d="M-62 14 L48 14 Q70 14 68 -4 Q66 -14 57 -10" stroke="#c1121f" stroke-width="5" fill="none" stroke-linecap="round"/><line x1="-48" y1="14" x2="-48" y2="2" stroke="#c1121f" stroke-width="4"/><line x1="-14" y1="14" x2="-14" y2="2" stroke="#c1121f" stroke-width="4"/><line x1="22" y1="14" x2="22" y2="2" stroke="#c1121f" stroke-width="4"/><line x1="44" y1="14" x2="44" y2="2" stroke="#c1121f" stroke-width="4"/><rect x="-56" y="-6" width="106" height="10" rx="3" fill="#b5651d" stroke="#6b3a12" stroke-width="2"/><line x1="-30" y1="-6" x2="-30" y2="4" stroke="#6b3a12" stroke-width="1.5"/><line x1="-4" y1="-6" x2="-4" y2="4" stroke="#6b3a12" stroke-width="1.5"/><line x1="22" y1="-6" x2="22" y2="4" stroke="#6b3a12" stroke-width="1.5"/><path d="M50 -2 q30 20 10 40" stroke="#8b5a2b" stroke-width="2" fill="none"/><g transform="translate(-28 36)">${sledger.svg}</g></g>
${thrower.svg}<circle cx="${thrower.rh[0]}" cy="${thrower.rh[1] - 6}" r="8" fill="#fff" stroke="#cde"/><circle cx="520" cy="420" r="7" fill="#fff" stroke="#cde"/><path d="M528 418 l10 0 M530 424 l10 2" stroke="#cde" stroke-width="2"/>
<g transform="translate(720 270) rotate(-8)">${skier.svg}<line x1="-34" y1="2" x2="30" y2="2" stroke="#1f6bff" stroke-width="4"/><line x1="-20" y1="6" x2="40" y2="6" stroke="#1f6bff" stroke-width="4"/></g>
${tree(770, 320, .5, '#2a6f4b')}${tree(25, 360, .45, '#2a6f4b')}${snow()}`, '#b8d8f2');
}
/* CLASSROOM: teacher points at the board, girl puts her hand up, boy writes in his exercise book, boy sleeps on his desk */
{
  const teacher = person(660, 330, { s: 1.2, legs: [[38, 44], [62, 68]], arms: 'pointL', shirt: '#9b5de5', pants: '#2b2d42', skin: SK[2], hair: '#555', long: true });
  const teacherReal = person(660, 440, { s: 1.2, legs: 'stand', arms: [[-120, -100], [12, 6]], shirt: '#9b5de5', pants: '#2b2d42', skin: SK[2], hair: '#555', long: true });
  const kids = [
    person(140, 470, { s: 1.3, legs: 'sit', arms: 'front', shirt: '#ffd23f', pants: '#2b2d42', skin: SK[0], hair: '#222' }),
    person(320, 470, { s: 1.3, reach: 1.45, legs: 'sit', arms: 'hand', shirt: '#ff4f6d', pants: '#2b2d42', skin: SK[3], long: true, hair: '#7b3f00', mouth: 'open' }),
    person(500, 470, { s: 1.3, legs: 'sit', arms: 'cross', shirt: '#00b8a9', pants: '#2b2d42', skin: SK[1], hair: '#222', sleep: true, mouth: 'none' })];
  const desk = x => `<rect x="${x - 62}" y="384" width="124" height="14" fill="#8b5a2b"/><rect x="${x - 56}" y="398" width="9" height="72" fill="#8b5a2b"/><rect x="${x + 47}" y="398" width="9" height="72" fill="#8b5a2b"/>`;
  P.classroom = W(`<rect width="800" height="500" fill="#ffeacc"/><rect y="420" width="800" height="80" fill="#b5835a"/>
<rect x="200" y="50" width="400" height="190" fill="#2d6a4f" stroke="#8b5a2b" stroke-width="10"/><text x="400" y="110" font-family="Comic Sans MS, Arial, sans-serif" font-size="30" text-anchor="middle" fill="#fff">Monday</text><text x="400" y="165" font-family="Comic Sans MS, Arial, sans-serif" font-size="30" text-anchor="middle" fill="#fff">I like English!</text><line x1="228" y1="245" x2="228" y2="292" stroke="#666" stroke-width="1.2"/><g transform="translate(228 304)" stroke="#222" stroke-width="2.2" fill="none" stroke-linecap="round">${[-1, 1].map(d => `<path d="M${4 * d} -4 q${12 * d} -12 ${18 * d} -2"/><path d="M${5 * d} -1 q${14 * d} -6 ${20 * d} 4"/><path d="M${5 * d} 2 q${14 * d} 0 ${18 * d} 12"/><path d="M${4 * d} 5 q${10 * d} 6 ${12 * d} 16"/>`).join('')}<ellipse cx="0" cy="0" rx="9" ry="11" fill="#333" stroke="none"/><circle cx="-3.5" cy="-3" r="3" fill="#fff" stroke="none"/><circle cx="3.5" cy="-3" r="3" fill="#fff" stroke="none"/><circle cx="-3" cy="-2.5" r="1.4" fill="#111" stroke="none"/><circle cx="4" cy="-2.5" r="1.4" fill="#111" stroke="none"/><path d="M-4 4 q4 4 8 0" stroke="#fff" stroke-width="1.4"/></g>
${clock(700, 80, 9, 0)}
<rect x="30" y="60" width="120" height="140" fill="#9be7ff"/><clipPath id="win"><rect x="30" y="60" width="120" height="140"/></clipPath><!--fx--><g clip-path="url(#win)"><ellipse cx="90" cy="215" rx="52" ry="40" fill="#b07a45"/><circle cx="60" cy="112" r="15" fill="#b07a45"/><circle cx="120" cy="112" r="15" fill="#b07a45"/><circle cx="60" cy="112" r="8" fill="#e3b98a"/><circle cx="120" cy="112" r="8" fill="#e3b98a"/><circle cx="90" cy="145" r="36" fill="#b07a45"/><ellipse cx="90" cy="158" rx="16" ry="12" fill="#e3b98a"/><ellipse cx="90" cy="152" rx="6" ry="4" fill="#3a2414"/><path d="M84 163 q6 5 12 0" stroke="#3a2414" stroke-width="2" fill="none"/><circle cx="76" cy="138" r="4" fill="#111"/><circle cx="104" cy="138" r="4" fill="#111"/><circle cx="77" cy="136.5" r="1.3" fill="#fff"/><circle cx="105" cy="136.5" r="1.3" fill="#fff"/><ellipse cx="54" cy="192" rx="13" ry="10" fill="#b07a45"/><ellipse cx="126" cy="192" rx="13" ry="10" fill="#b07a45"/></g><!--/fx--><!--rx<g clip-path="url(#win)">${tree(95, 260, .9)}${cloud(50, 90, .5)}</g>rx--><rect x="30" y="60" width="120" height="140" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-width="8"/>
<!--fx--><ellipse cx="684" cy="452" rx="40" ry="7" fill="#000" opacity=".15"/><g transform="rotate(-16 660 330)">${teacher.svg}</g>${(() => { const r = R(-16), dx = teacher.lh[0] - 660, dy = teacher.lh[1] - 330, hx = 660 + dx * Math.cos(r) - dy * Math.sin(r), hy = 330 + dx * Math.sin(r) + dy * Math.cos(r); return `<line x1="${hx}" y1="${hy}" x2="492" y2="172" stroke="#222" stroke-width="8" stroke-linecap="round"/><line x1="${hx}" y1="${hy}" x2="492" y2="172" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/><circle cx="492" cy="172" r="5" fill="#e63946" stroke="#222" stroke-width="1.5"/><circle cx="${hx}" cy="${hy}" r="${4.5 * 1.2}" fill="#c68642"/>`; })()}<g stroke="#c9a2f5" stroke-width="3" stroke-linecap="round"><path d="M664 322 q-4 12 0 22"/><path d="M684 326 q4 12 0 24"/><path d="M704 320 q-4 12 0 22"/></g><g fill="#ffd23f">${[[648, 312], [722, 306], [666, 360], [712, 356]].map(([x, y]) => `<path d="M${x} ${y - 6} l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2 z"/>`).join('')}</g><!--/fx--><!--rx${teacherReal.svg}<line x1="${teacherReal.lh[0]}" y1="${teacherReal.lh[1]}" x2="520" y2="180" stroke="#222" stroke-width="8" stroke-linecap="round"/><line x1="${teacherReal.lh[0]}" y1="${teacherReal.lh[1]}" x2="520" y2="180" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/><circle cx="520" cy="180" r="5" fill="#e63946" stroke="#222" stroke-width="1.5"/>rx-->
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
<!--fx--><rect x="230" y="150" width="60" height="56" fill="#3d2a1e" stroke="#fff" stroke-width="5"/><path d="M228 148 L210 156 L210 212 L228 208 Z" fill="#bfe3ff" stroke="#fff" stroke-width="3"/><path d="M292 148 L310 156 L310 212 L292 208 Z" fill="#bfe3ff" stroke="#fff" stroke-width="3"/><!--/fx--><!--rx<rect x="230" y="150" width="60" height="56" fill="#bfe3ff" stroke="#fff" stroke-width="5"/><line x1="260" y1="150" x2="260" y2="206" stroke="#fff" stroke-width="4"/>rx-->
<!--fx--><g><path d="M246 210 Q244 186 256 176 Q262 168 276 168 L300 170 Q312 174 310 186 Q304 194 286 192 L272 192 Q268 204 270 210 Z" fill="#5cb85c"/><path d="M252 176 l4 -8 l4 6 l4 -9 l4 8 l4 -8 l3 9" fill="#3a8f3a"/><circle cx="276" cy="176" r="4.5" fill="#fff"/><circle cx="277" cy="176" r="2.2" fill="#111"/><circle cx="304" cy="176" r="1.5" fill="#1e5e1e"/><path d="M282 186 L306 186" stroke="#1e5e1e" stroke-width="1.5"/><path d="M286 186 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4" fill="#fff" stroke="#fff" stroke-width=".5"/><path d="M262 200 q8 2 10 8" stroke="#5cb85c" stroke-width="5" stroke-linecap="round" fill="none"/></g><!--/fx-->
<!--fx--><rect x="226" y="204" width="68" height="6" fill="#fff"/>${[...Array(11)].map((_, i) => { const x = 28 + i * 26, y = 120, up = i % 2 ? -1 : 0; return `<g transform="translate(${x} ${y + up})" stroke="#222" stroke-width="1.4" fill="#222"><line x1="-6" y1="-4" x2="-10" y2="0"/><line x1="-1" y1="-4" x2="-2" y2="0"/><line x1="2" y1="-4" x2="5" y2="0"/><line x1="-4" y1="-4" x2="-7" y2="1" /><line x1="0" y1="-4" x2="1" y2="1"/><line x1="3" y1="-4" x2="8" y2="1"/><ellipse cx="-8" cy="-6" rx="4.5" ry="3.2" stroke="none"/><ellipse cx="-1" cy="-6" rx="2.6" ry="2" stroke="none"/><circle cx="4" cy="-7" r="2.6" stroke="none"/><path d="M5 -9 q2 -5 6 -5 M6 -8 q4 -3 7 -1" fill="none" stroke-width="1"/>${i === 4 ? '<path d="M-4 -12 q6 -8 12 0 z" fill="#3bb273" stroke="#2e7d4f"/>' : i === 8 ? '<rect x="-5" y="-15" width="9" height="7" rx="2" fill="#e63946" stroke="none"/>' : ''}</g>`; }).join('')}<!--/fx--><rect x="480" y="130" width="320" height="200" fill="#90be6d"/>${[630, 720].map(x => `<rect x="${x}" y="150" width="56" height="56" fill="#bfe3ff" stroke="#fff" stroke-width="5"/><line x1="${x + 28}" y1="150" x2="${x + 28}" y2="206" stroke="#fff" stroke-width="4"/>`).join('')}
<!--fx--><rect x="520" y="150" width="60" height="56" fill="#3d2a1e" stroke="#fff" stroke-width="5"/><path d="M518 148 L502 156 L502 212 L518 208 Z" fill="#bfe3ff" stroke="#fff" stroke-width="3"/><path d="M582 148 L598 156 L598 212 L582 208 Z" fill="#bfe3ff" stroke="#fff" stroke-width="3"/><!--/fx--><!--rx<rect x="520" y="150" width="60" height="56" fill="#bfe3ff" stroke="#fff" stroke-width="5"/><line x1="550" y1="150" x2="550" y2="206" stroke="#fff" stroke-width="4"/>rx-->
<!--fx--><g stroke="#d62839" stroke-linecap="round" fill="none"><path d="M542 172 Q528 160 520 142" stroke-width="4"/><path d="M520 142 l-6 -6 M520 142 l-2 -8 M520 142 l3 -7" stroke-width="2.5"/><path d="M544 186 Q536 196 528 204" stroke-width="4"/><path d="M546 162 Q538 140 528 136 M556 160 Q560 140 572 134" stroke-width="2"/></g><circle cx="528" cy="136" r="2.5" fill="#d62839"/><circle cx="572" cy="134" r="2.5" fill="#d62839"/><ellipse cx="552" cy="196" rx="14" ry="12" fill="#d62839"/><ellipse cx="550" cy="174" rx="15" ry="14" fill="#ff4f6d"/><circle cx="544" cy="171" r="5" fill="#fff"/><circle cx="556" cy="171" r="5" fill="#fff"/><circle cx="543" cy="171" r="2.4" fill="#111"/><circle cx="555" cy="171" r="2.4" fill="#111"/><path d="M543 180 q6 6 12 0" stroke="#fff" stroke-width="2" fill="none"/><path d="M506 128 q-6 -4 -10 0 M504 120 q-8 -6 -14 -2" stroke="#556" stroke-width="2" fill="none"/><!--/fx-->
<rect x="514" y="204" width="72" height="6" fill="#fff"/>

${[[60, '#e63946', '#e63946'], [600, '#00b8a9', '#ffd23f']].map(([x, c1, f]) => `<g transform="translate(${x} 330)"><rect x="-10" y="0" width="150" height="70" fill="#8b5a2b"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-14 + i * 26} -80 L${12 + i * 26} -80 L${12 + i * 26} -60 Q${-1 + i * 26} -50 ${-14 + i * 26} -60Z" fill="${i % 2 ? '#fff' : c1}"/>`).join('')}<line x1="-8" y1="-60" x2="-8" y2="0" stroke="#555" stroke-width="4"/><line x1="138" y1="-60" x2="138" y2="0" stroke="#555" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${8 + i * 18}" cy="-6" r="9" fill="${f}"/>`).join('')}<text x="65" y="40" font-family="Arial" font-size="18" fill="#fff" text-anchor="middle">${x < 300 ? 'APPLES' : 'CHEESE'}</text></g>`).join('')}${[[70, 418], [92, 424], [58, 436], [130, 450], [178, 470], [110, 412], [40, 462]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8" fill="${i % 3 === 2 ? '#7cc142' : '#e63946'}"/><line x1="${x}" y1="${y - 8}" x2="${x + 2}" y2="${y - 12}" stroke="#5a3a1a" stroke-width="2"/><ellipse cx="${x + 4}" cy="${y - 11}" rx="3" ry="1.6" fill="#3bb273"/><circle cx="${x - 3}" cy="${y - 3}" r="2" fill="#fff" opacity=".5"/>`).join('')}<path d="M160 472 h-12 M164 464 h-10" stroke="#888" stroke-width="2" stroke-linecap="round"/>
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
<!--fx--><clipPath id="w3"><rect x="250" y="210" width="80" height="50" rx="6"/></clipPath><g clip-path="url(#w3)"><ellipse cx="290" cy="268" rx="34" ry="18" fill="#3a3a3a"/><circle cx="290" cy="234" r="18" fill="#3a3a3a"/><ellipse cx="290" cy="240" rx="12" ry="10" fill="#7a6a5a"/><ellipse cx="290" cy="228" rx="13" ry="5" fill="#7a6a5a"/><circle cx="285" cy="228" r="2" fill="#111"/><circle cx="295" cy="228" r="2" fill="#111"/><circle cx="287" cy="238" r="1.3" fill="#111"/><circle cx="293" cy="238" r="1.3" fill="#111"/><path d="M284 244 q6 4 12 0" stroke="#111" stroke-width="1.6" fill="none"/></g><!--/fx-->
<!--fx--><clipPath id="w4"><rect x="360" y="210" width="80" height="50" rx="6"/></clipPath><g clip-path="url(#w4)"><ellipse cx="400" cy="262" rx="34" ry="16" fill="#f4c542"/><circle cx="388" cy="256" r="4" fill="#b5651d"/><circle cx="410" cy="252" r="4" fill="#b5651d"/></g><!--/fx-->
<!--fx--><ellipse cx="406" cy="192" rx="15" ry="4" fill="#14213d"/><g><path d="M394 256 L404 150 L418 150 L410 256 Z" fill="#f4c542"/><circle cx="403" cy="232" r="3.5" fill="#b5651d"/><circle cx="408" cy="200" r="3.5" fill="#b5651d"/><circle cx="412" cy="172" r="3" fill="#b5651d"/><ellipse cx="420" cy="146" rx="20" ry="11" fill="#f4c542" transform="rotate(-10 420 146)"/><line x1="408" y1="138" x2="406" y2="126" stroke="#b5651d" stroke-width="3"/><line x1="416" y1="136" x2="416" y2="124" stroke="#b5651d" stroke-width="3"/><circle cx="406" cy="125" r="3" fill="#b5651d"/><circle cx="416" cy="123" r="3" fill="#b5651d"/><ellipse cx="400" cy="142" rx="7" ry="3" fill="#f4c542" transform="rotate(-30 400 142)"/><circle cx="420" cy="142" r="2" fill="#222"/><circle cx="436" cy="148" r="1.5" fill="#222"/><path d="M426 152 q5 3 10 -1" stroke="#7a4a24" stroke-width="1.5" fill="none"/></g><!--/fx-->
<g transform="translate(0 340)">${[60, 200, 360, 520].map(x => `<circle cx="${x}" cy="-8" r="14" fill="#222"/>`).join('')}</g>
<rect y="345" width="800" height="155" fill="#a3b1bf"/><rect y="345" width="800" height="10" fill="#ffd23f"/>
${man.svg}${suitcase(man.rh)}
${phoneW.svg}${phone(phoneW.rh)}
${runner.svg}<path d="M450 400 h-24 M454 420 h-30 M450 440 h-20" stroke="#778" stroke-width="3" stroke-linecap="round"/>
<rect x="650" y="438" width="110" height="10" fill="#5a3a1a"/><rect x="658" y="448" width="6" height="32" fill="#5a3a1a"/><rect x="746" y="448" width="6" height="32" fill="#5a3a1a"/>
${eater.svg}<path d="M${eater.rh[0] - 10} ${eater.rh[1] - 4} h20 l-2 10 h-16 z" fill="#f4d58d"/><rect x="${eater.rh[0] - 10}" y="${eater.rh[1] - 1}" width="20" height="3" fill="#6cc551"/>`, '#dfe7ef');
}
/* ===== BUSIER SCENES for B1/B2: each has several small stories (feelings, before/after) ===== */
const txt = (x, y, t, size = 16, c = '#fff', w = 700, anchor = 'middle', fam = 'Arial,sans-serif') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="${w}" fill="${c}" text-anchor="${anchor}">${t}</text>`;
const chair = (x, y, c = '#5a6b7c') => `<rect x="${x - 16}" y="${y - 30}" width="32" height="6" fill="${c}"/><rect x="${x - 16}" y="${y - 58}" width="5" height="34" fill="${c}"/><rect x="${x - 14}" y="${y - 24}" width="4" height="24" fill="${c}"/><rect x="${x + 10}" y="${y - 24}" width="4" height="24" fill="${c}"/>`;
const balloon = (x, y, c, l = 50) => `<path d="M${x} ${y + 22} q-6 ${l / 2} 2 ${l}" stroke="#777" stroke-width="1.2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="15" ry="19" fill="${c}"/><path d="M${x - 3} ${y + 18} h6 l-3 5 z" fill="${c}"/><ellipse cx="${x - 5}" cy="${y - 7}" rx="3" ry="5" fill="#fff" opacity=".5"/>`;
const box = (x, y, w = 50, h = 40, c = '#c9975b') => `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${c}" stroke="#8b5a2b" stroke-width="2"/><line x1="${x - w / 2}" y1="${y - h + 8}" x2="${x + w / 2}" y2="${y - h + 8}" stroke="#e8c48a" stroke-width="5"/>`;
const guitar = ([x, y], d = -30, c = '#e76f51') => `<g transform="translate(${x} ${y}) rotate(${d})"><rect x="-3" y="-60" width="6" height="44" fill="#5a3a1a"/><ellipse cx="0" cy="0" rx="17" ry="20" fill="${c}"/><ellipse cx="0" cy="-14" rx="12" ry="12" fill="${c}"/><circle cx="0" cy="-4" r="5" fill="#3a2414"/></g>`;
const tray = ([x, y]) => `<rect x="${x - 26}" y="${y - 4}" width="52" height="5" rx="2" fill="#aaa"/>`;
const cup = (x, y, d = 0) => `<g transform="translate(${x} ${y}) rotate(${d})"><path d="M-7 -8 h14 l-2 12 h-10 z" fill="#fff" stroke="#888"/><path d="M7 -5 q6 1 0 7" stroke="#888" fill="none"/></g>`;
const pigeon = (x, y, f = 1) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse cx="0" cy="-8" rx="13" ry="8" fill="#8d99ae"/><circle cx="11" cy="-16" r="6" fill="#6c7a91"/><path d="M16 -16 l6 2 l-6 2 z" fill="#f4a261"/><circle cx="12" cy="-17" r="1.3" fill="#f00"/><path d="M-12 -8 l-8 -4 l2 8 z" fill="#6c7a91"/><line x1="-2" y1="0" x2="-3" y2="4" stroke="#f4a261" stroke-width="2"/><line x1="4" y1="0" x2="5" y2="4" stroke="#f4a261" stroke-width="2"/></g>`;
const tears = ([x, y]) => `<path d="M${x - 6} ${y + 2} q-2 5 0 7 q2 -2 0 -7 Z M${x + 6} ${y + 2} q-2 5 0 7 q2 -2 0 -7 Z" fill="#4cc9f0"/>`;
const bubble = (x, y, t, w = 90) => `<path d="M${x - w / 2} ${y - 18} h${w} v28 h-${w / 2 - 10} l-10 10 v-10 h-${w / 2} z" fill="#fff" stroke="#444" stroke-width="1.5"/>${txt(x, y + 1, t, 13, '#222', 700)}`;

/* AIRPORT: a flight is cancelled; queue at check-in; man asleep on chairs; boy cries over his dropped ice cream;
   girl with a welcome sign; woman runs late with her phone; pilot; plane taking off through the window */
{
  const q1 = person(70, 440, { legs: 'stand', arms: [[-12, -6], [-170, -160]], shirt: '#264653', pants: '#222', skin: SK[1], hair: '#555', mouth: 'sad' });
  const q2 = person(125, 440, { legs: 'stand', arms: 'hips', shirt: '#e76f51', pants: '#333', skin: SK[3], hair: '#111', long: true, mouth: 'sad' });
  const q3 = person(180, 440, { legs: 'stand', arms: 'holdR', shirt: '#2a9d8f', pants: '#264653', skin: SK[4], hair: '#d9a441', cap: '#e63946' });
  const sleeper = person(0, 0, { arms: 'down', shirt: '#9b5de5', pants: '#1f6bff', skin: SK[2], hair: '#4a2c17', sleep: true, mouth: 'none' });
  const mum = person(400, 470, { legs: 'stand', arms: [[-30, -60], [12, 6]], shirt: '#ffd23f', pants: '#3d5a80', skin: SK[0], hair: '#7b3f00', long: true });
  const kid = person(360, 470, { s: .7, legs: 'stand', arms: 'down', shirt: '#ff4f6d', pants: '#264653', skin: SK[0], hair: '#7b3f00', mouth: 'open' });
  const sign = person(560, 470, { legs: 'stand', arms: 'up', shirt: '#00b8a9', pants: '#2b2d42', skin: SK[3], hair: '#111', long: true, mouth: 'open' });
  const runner = person(700, 475, { legs: 'run', arms: [[-60, -110], [150, 175]], shirt: '#f15bb5', pants: '#222', skin: SK[4], hair: '#d9a441', long: true, mouth: 'open' });
  const pilot = person(470, 400, { s: .8, legs: 'walk', arms: 'holdR', shirt: '#fff', pants: '#14213d', skin: SK[1], cap: '#14213d' });
  P.airport = W(`<rect width="800" height="500" fill="#e8eef5"/>
<rect x="240" y="30" width="330" height="170" fill="#8fd3ff" stroke="#5a6b7c" stroke-width="8"/>${[350, 460].map(x => `<rect x="${x}" y="30" width="6" height="170" fill="#5a6b7c"/>`).join('')}
${cloud(260, 80, .6)}<g transform="translate(470 110) rotate(-14)"><ellipse cx="0" cy="0" rx="60" ry="11" fill="#fff" stroke="#9aa"/><path d="M-10 0 L-34 30 L-20 30 L12 2 Z M-10 -2 L-30 -26 L-18 -26 L10 -2 Z" fill="#dfe7ef" stroke="#9aa"/><path d="M-52 -4 L-64 -24 L-56 -24 L-42 -6 Z" fill="#e63946"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${-30 + i * 14}" cy="-3" r="2.5" fill="#1f6bff"/>`).join('')}</g>
<rect x="590" y="30" width="200" height="120" fill="#14213d"/>${txt(690, 52, 'DEPARTURES', 14, '#ffd23f', 700, 'middle', 'monospace')}
${[['LONDON', '10:40', 'BOARDING', '#7cfc00'], ['PARIS', '11:05', 'CANCELLED', '#ff4f6d'], ['ROME', '11:20', 'DELAYED', '#ffd23f'], ['OSLO', '11:45', 'ON TIME', '#fff']].map(([c, t, s2, col], i) => txt(600, 76 + i * 20, c, 12, '#fff', 400, 'start', 'monospace') + txt(668, 76 + i * 20, t, 12, '#fff', 400, 'start', 'monospace') + txt(712, 76 + i * 20, s2, 12, col, 700, 'start', 'monospace')).join('')}
<rect x="0" y="330" width="800" height="170" fill="#cfc6b8"/>
<rect x="0" y="270" width="230" height="70" fill="#5a6b7c"/>${txt(115, 296, 'CHECK-IN', 18)}${txt(115, 320, 'PARIS', 14, '#ffd23f')}
${q1.svg}${q2.svg}${q3.svg}${suitcase(q3.rh, '#1f6bff')}<rect x="88" y="410" width="22" height="30" rx="4" fill="#264653"/>
${pops(70, 330)}
${[0, 1, 2].map(i => chair(250 + i * 36, 470, '#2a9d8f')).join('')}<g transform="translate(350 430) rotate(-90)">${sleeper.svg}</g>${zzz(232, 400)}<rect x="232" y="448" width="40" height="22" rx="4" fill="#9b5de5"/>
${mum.svg}${kid.svg}${tears(kid.head)}<g transform="translate(${kid.rh[0] + 30} 468)"><circle r="8" fill="#ff8fab"/><path d="M8 -4 L22 -10 L18 2 Z" fill="#e9b872"/><ellipse cx="0" cy="4" rx="16" ry="3" fill="#ff8fab" opacity=".6"/></g>
${pilot.svg}${suitcase(pilot.rh, '#14213d')}
${sign.svg}<rect x="${(sign.lh[0] + sign.rh[0]) / 2 - 62}" y="${sign.lh[1] - 46}" width="124" height="46" fill="#fff" stroke="#e63946" stroke-width="3"/><path transform="translate(${(sign.lh[0] + sign.rh[0]) / 2} ${sign.lh[1] - 23})" d="M0 14 C-30 -6 -14 -24 0 -10 C14 -24 30 -6 0 14Z" fill="#e63946"/>
${runner.svg}${phone(runner.rh)}<path d="M620 400 h-24 M624 420 h-30 M620 440 h-20" stroke="#889" stroke-width="3" stroke-linecap="round"/>${suitcase([runner.lh[0] - 4, runner.lh[1]], '#ffd23f')}`);
}

/* GARDEN PARTY: grandpa burns the sausages at the barbecue; the dog steals one; a girl opens a present;
   grandma dances; mum carries a cake; a dark rain cloud is coming */
{
  const grandpa = person(130, 450, { legs: 'stand', arms: [[-12, -6], [60, 100]], shirt: '#fff', pants: '#555', skin: SK[4], hair: '#ddd', apron: true, mouth: 'open' });
  const girl = person(420, 450, { s: .8, legs: 'sit', arms: 'bothFront', shirt: '#f15bb5', pants: '#3d5a80', skin: SK[2], hair: '#3b1f0e', long: true, mouth: 'open' });
  const gran = person(560, 450, { legs: 'jump', arms: 'up', shirt: '#9b5de5', skirt: true, skirtC: '#ffd23f', pants: '#f1c27d', skin: SK[0], hair: '#ccc', long: true, mouth: 'open' });
  const mum = person(690, 455, { legs: 'walk', arms: 'bothFront', shirt: '#00b8a9', pants: '#264653', skin: SK[3], hair: '#111', long: true });
  const boy = person(300, 450, { s: .8, legs: 'stand', arms: 'point', shirt: '#ffd23f', pants: '#1f6bff', skin: SK[1], hair: '#7b3f00', mouth: 'open' });
  P.party = W(`<rect width="800" height="500" fill="#9be7ff"/>
<g transform="translate(40 40)" fill="#5b6b7c"><circle cx="0" cy="20" r="34"/><circle cx="40" cy="0" r="40"/><circle cx="84" cy="18" r="32"/><rect x="0" y="18" width="84" height="36"/></g>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${36 + i * 16}" y1="${100 + (i % 2) * 6}" x2="${30 + i * 16}" y2="${118 + (i % 2) * 6}" stroke="#4cc9f0" stroke-width="2"/>`).join('')}
<rect x="430" y="40" width="370" height="230" fill="#f4a261"/><rect x="520" y="90" width="70" height="70" fill="#bfe3ff" stroke="#fff" stroke-width="5"/><rect x="660" y="90" width="70" height="70" fill="#bfe3ff" stroke="#fff" stroke-width="5"/>
<path d="M0 150 ${[...Array(17)].map((_, i) => `Q${i * 50 + 25} 172 ${(i + 1) * 50} 150`).join(' ')}" stroke="#555" stroke-width="2" fill="none"/>${[...Array(16)].map((_, i) => `<path d="M${i * 50 + 12} 157 l12 22 l12 -22 z" fill="${['#e63946', '#ffd23f', '#1f6bff', '#16b85a'][i % 4]}"/>`).join('')}
<rect y="270" width="800" height="230" fill="#6cc551"/>
${balloon(330, 210, '#e63946')}${balloon(352, 200, '#ffd23f')}${balloon(374, 214, '#1f6bff')}
<rect x="60" y="370" width="110" height="10" fill="#333"/><rect x="70" y="380" width="6" height="70" fill="#333"/><rect x="154" y="380" width="6" height="70" fill="#333"/><path d="M60 370 q55 -30 110 0" fill="#222"/>${[0, 1, 2].map(i => `<rect x="${80 + i * 25}" y="362" width="20" height="7" rx="3" fill="#3a1a0a"/>`).join('')}
<g fill="#444" opacity=".75"><circle cx="110" cy="330" r="16"/><circle cx="96" cy="300" r="20"/><circle cx="116" cy="268" r="24"/><circle cx="92" cy="236" r="18"/></g>
${grandpa.svg}<line x1="${grandpa.rh[0]}" y1="${grandpa.rh[1]}" x2="${grandpa.rh[0] - 30}" y2="${grandpa.rh[1] - 30}" stroke="#777" stroke-width="3"/>
${dog(240, 470, '#d9a441')}<rect x="270" y="428" width="22" height="7" rx="3" fill="#3a1a0a"/><path d="M200 440 h-16 M204 452 h-20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
${boy.svg}
<rect x="380" y="400" width="150" height="10" fill="#fff" stroke="#ccc"/><rect x="390" y="410" width="6" height="45" fill="#8b5a2b"/><rect x="514" y="410" width="6" height="45" fill="#8b5a2b"/>
${girl.svg}${box((girl.lh[0] + girl.rh[0]) / 2, girl.lh[1] + 8, 40, 28, '#9b5de5')}<path d="M${(girl.lh[0] + girl.rh[0]) / 2 - 20} ${girl.lh[1] - 16} l10 -14 l10 10 l10 -10 l10 14" stroke="#ffd23f" stroke-width="3" fill="none"/>
${gran.svg}${note(gran.head[0] + 34, gran.head[1] - 6, '#e63946', 10)}${note(gran.head[0] - 40, gran.head[1] - 20, '#1f6bff', -8)}
${mum.svg}<g transform="translate(${(mum.lh[0] + mum.rh[0]) / 2} ${mum.lh[1] - 4})"><rect x="-30" y="-2" width="60" height="5" fill="#ccc"/><rect x="-24" y="-30" width="48" height="28" rx="4" fill="#fff3b0" stroke="#e9b872" stroke-width="2"/><rect x="-24" y="-20" width="48" height="6" fill="#ff8fab"/>${[-12, 0, 12].map(x => `<rect x="${x - 1.5}" y="-42" width="3" height="12" fill="#1f6bff"/><ellipse cx="${x}" cy="-45" rx="2.5" ry="4" fill="#ff9f1c"/>`).join('')}</g>`, '#9be7ff');
}

/* MUSEUM TRIP: a guide talks about a dinosaur; one pupil is bored on his phone; one touches the bones
   although the sign says don't; one takes a selfie; the teacher counts the pupils; the guard is asleep */
{
  const guide = person(560, 460, { legs: 'stand', arms: 'pointL', shirt: '#14213d', pants: '#14213d', skin: SK[1], hair: '#555', glasses: true, mouth: 'open' });
  const p1 = person(120, 470, { s: .85, legs: 'stand', arms: [[-12, -6], [20, -150]], shirt: '#ff4f6d', pants: '#2b2d42', skin: SK[3], hair: '#111', mouth: 'sad' });
  const p2 = person(330, 460, { s: .85, legs: 'walk', arms: [[-12, -6], [120, 110]], shirt: '#ffd23f', pants: '#1f6bff', skin: SK[0], hair: '#7b3f00', mouth: 'smile' });
  const p3 = person(200, 470, { s: .85, legs: 'stand', arms: [[-150, -170], [12, 6]], shirt: '#00b8a9', pants: '#3d5a80', skin: SK[4], hair: '#d9a441', long: true, mouth: 'open' });
  const teacher = person(40, 470, { legs: 'stand', arms: [[-12, -6], [150, 160]], shirt: '#9b5de5', pants: '#222', skin: SK[2], hair: '#3b1f0e', long: true });
  const guard = person(730, 470, { legs: 'sit', arms: 'cross', shirt: '#264653', pants: '#264653', skin: SK[1], cap: '#14213d', sleep: true, mouth: 'none' });
  const bone = (x1, y1, x2, y2, w = 8) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8b7355" stroke-width="${w + 4}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fffaf0" stroke-width="${w}" stroke-linecap="round"/>`;
  P.museum = W(`<rect width="800" height="500" fill="#efe6d8"/><rect y="0" width="800" height="24" fill="#c9b79c"/>
<rect x="40" y="60" width="110" height="80" fill="#fff" stroke="#c9a227" stroke-width="8"/><path d="M50 130 L80 90 L100 115 L115 100 L140 130 Z" fill="#3bb273"/><circle cx="125" cy="80" r="9" fill="#ffd23f"/>
<rect x="640" y="70" width="110" height="70" fill="#fff" stroke="#c9a227" stroke-width="8"/>${txt(695, 112, 'T. REX', 18, '#8b5a2b')}
<rect y="390" width="800" height="110" fill="#b5835a"/>
<rect x="250" y="370" width="300" height="20" fill="#7a6a5a"/>
<g>${bone(300, 300, 480, 290, 14)}${[0, 1, 2, 3, 4, 5, 6].map(i => bone(320 + i * 22, 300, 316 + i * 22, 340, 5)).join('')}${bone(480, 290, 520, 230, 10)}<path d="M500 205 q40 -20 70 4 q4 14 -10 20 l-24 6 q-30 0 -36 -30 z" fill="#fffaf0" stroke="#8b7355" stroke-width="3"/><circle cx="540" cy="208" r="5" fill="#7a6a5a"/>${[0, 1, 2, 3].map(i => `<path d="M${534 + i * 8} 228 l3 7 l3 -7" fill="#fff"/>`).join('')}${bone(300, 300, 240, 260, 8)}${bone(240, 260, 200, 250, 5)}${bone(340, 305, 330, 370, 9)}${bone(450, 300, 460, 370, 9)}${bone(490, 270, 510, 300, 4)}</g>
<line x1="230" y1="420" x2="570" y2="420" stroke="#c00" stroke-width="3"/>${[230, 400, 570].map(x => `<rect x="${x - 3}" y="410" width="6" height="40" fill="#c9a227"/>`).join('')}
<rect x="360" y="440" width="80" height="26" fill="#fff" stroke="#c00" stroke-width="2"/>${txt(400, 452, 'PLEASE DO', 9, '#c00')}${txt(400, 462, 'NOT TOUCH', 9, '#c00')}
${guide.svg}${waves(guide.head[0] - 22, guide.head[1] + 4, 180)}
${teacher.svg}
${p1.svg}${phone(p1.rh)}
${p3.svg}${phone(p3.lh)}
${p2.svg}
${guard.svg}${chair(730, 475, '#444')}${zzz(752, 380)}`, '#efe6d8');
}

/* STREET CAFE: a waiter trips and his cups fly; a man works on his laptop; two tourists are lost with a map;
   a street musician plays for coins; a pigeon steals a croissant; a girl laughs */
{
  const waiter = person(400, 470, { legs: 'run', arms: [[-120, -150], [140, 170]], shirt: '#fff', pants: '#222', skin: SK[1], hair: '#111', mouth: 'open' });
  const laptopMan = person(150, 470, { legs: 'sit', arms: 'front', shirt: '#264653', pants: '#333', skin: SK[3], hair: '#111', glasses: true });
  const t1 = person(610, 470, { legs: 'stand', arms: 'bothFront', shirt: '#ffd23f', pants: '#1f6bff', skin: SK[4], hair: '#d9a441', cap: '#e63946', mouth: 'sad' });
  const t2 = person(670, 470, { legs: 'stand', arms: [[-60, -100], [12, 6]], shirt: '#ff4f6d', pants: '#2b2d42', skin: SK[4], hair: '#7b3f00', long: true, mouth: 'open' });
  const musician = person(760, 470, { s: .9, legs: 'stand', arms: [[-40, 60], [30, -60]], shirt: '#9b5de5', pants: '#222', skin: SK[2], hair: '#3b1f0e', hat: '#264653' });
  const girl = person(280, 470, { s: .9, legs: 'sit', arms: [[-160, -170], [12, 6]], shirt: '#00b8a9', pants: '#3d5a80', skin: SK[0], hair: '#7b3f00', long: true, mouth: 'open' });
  const table = (x) => `<rect x="${x - 40}" y="400" width="80" height="8" fill="#fff" stroke="#999"/><rect x="${x - 3}" y="408" width="6" height="56" fill="#555"/><rect x="${x - 20}" y="462" width="40" height="5" fill="#555"/>`;
  P.cafe = W(`<rect width="800" height="500" fill="#8fd3ff"/><rect x="0" y="60" width="520" height="290" fill="#e9c46a"/><rect x="520" y="100" width="280" height="250" fill="#c97b63"/>
<path d="M20 120 h460 l20 40 h-500 z" fill="#e63946"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${30 + i * 48} 120 h24 l6 40 h-24 z" fill="#fff"/>`).join('')}${txt(260, 104, 'CAFÉ', 30, '#7a1f2b')}
<rect x="60" y="180" width="140" height="130" fill="#bfe3ff" stroke="#fff" stroke-width="6"/><rect x="320" y="180" width="140" height="130" fill="#bfe3ff" stroke="#fff" stroke-width="6"/><rect x="225" y="190" width="70" height="160" fill="#7a4a24"/>
${[0, 1].map(i => `<rect x="${570 + i * 110}" y="140" width="70" height="80" fill="#bfe3ff" stroke="#fff" stroke-width="5"/>`).join('')}
<rect y="350" width="800" height="150" fill="#b8b0a4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${i * 110}" y1="350" x2="${i * 110 - 40}" y2="500" stroke="#a39b8f" stroke-width="2"/>`).join('')}
${table(150)}${laptopMan.svg}<path d="M156 398 h30 l4 -22 h-30 z" fill="#555"/><rect x="154" y="396" width="40" height="4" fill="#333"/>${cup(185, 398)}
${table(280)}${girl.svg}${cup(300, 398)}<path d="M250 398 q10 -12 22 0 z" fill="#e9b872"/>${pigeon(262, 400)}${pops(girl.head[0], girl.head[1] - 22, '#222')}
${waiter.svg}${tray(waiter.rh)}${cup(waiter.rh[0] + 10, waiter.rh[1] - 30, 40)}${cup(waiter.rh[0] - 18, waiter.rh[1] - 44, -60)}${cup(waiter.lh[0] - 10, waiter.lh[1] - 26, 120)}<path d="M${waiter.rh[0] + 20} ${waiter.rh[1] - 40} q10 -10 4 -22 M${waiter.rh[0] - 30} ${waiter.rh[1] - 50} q-6 -12 0 -20" stroke="#7a4a24" stroke-width="3" fill="none"/><rect x="360" y="462" width="30" height="8" fill="#555" transform="rotate(20 375 466)"/>
${t1.svg}<rect x="${t1.lh[0] - 6}" y="${t1.lh[1] - 30}" width="${t2.lh[0] - t1.lh[0] + 30}" height="36" fill="#fff8dc" stroke="#888" stroke-width="2"/><path d="M${t1.lh[0]} ${t1.lh[1] - 20} q20 10 40 -4 t40 6" stroke="#1f6bff" stroke-width="2" fill="none"/>${t2.svg}${txt(640, 340, '?', 30, '#e63946')}${txt(668, 326, '?', 22, '#e63946')}
${musician.svg}${guitar([musician.lh[0] + 14, musician.lh[1] + 6], -50)}<path d="M720 470 q20 -12 40 0 z" fill="#264653"/>${[0, 1, 2].map(i => `<circle cx="${732 + i * 8}" cy="466" r="3" fill="#ffd23f"/>`).join('')}${note(720, 330, '#9b5de5', -10)}`);
}

/* MUSIC FESTIVAL at sunset: a band on stage; the crowd waves; a girl sits on her friend's shoulders;
   a boy has lost his shoe in the mud; tents behind */
{
  const singer = person(400, 270, { legs: 'wide', arms: [[-12, -6], [160, 175]], shirt: '#ff4f6d', pants: '#222', skin: SK[2], hair: '#111', long: true, mouth: 'open' });
  const gtr = person(300, 270, { legs: 'wide', arms: [[-40, 60], [30, -60]], shirt: '#1f6bff', pants: '#222', skin: SK[4], hair: '#d9a441' });
  const drums = person(510, 260, { s: .9, legs: 'sit', arms: 'up', shirt: '#ffd23f', pants: '#222', skin: SK[1], hair: '#7b3f00', cap: '#222' });
  const crowd = [[60, '#9b5de5', SK[0]], [470, '#264653', SK[2]], [550, '#f15bb5', SK[4]], [750, '#16b85a', SK[0]]].map(([x, c, k], i) => person(x, 470, { legs: 'stand', arms: i % 2 ? 'up' : [[-12, -6], [160, 175]], shirt: c, pants: '#333', skin: k, hair: ['#111', '#7b3f00', '#d9a441'][i % 3], long: i % 2 === 0, mouth: 'open' }).svg).join('');
  const earsP = person(140, 470, { legs: 'stand', arms: [[-140, 134], [140, -134]], shirt: '#ffd23f', pants: '#333', skin: SK[3], hair: '#888', mouth: 'sad', sleep: true });
  const base = person(340, 470, { legs: 'stand', arms: [[-150, -160], [150, 160]], shirt: '#ff9f1c', pants: '#333', skin: SK[3], hair: '#111' });
  const top = person(340, 365, { s: .9, legs: 'wide', arms: 'up', shirt: '#9be7ff', pants: '#1f6bff', skin: SK[0], hair: '#d9a441', long: true, mouth: 'open' });
  const muddy = person(630, 470, { legs: 'stand', arms: [[-12, -6], [90, 95]], shoes: '#e63946', shirt: '#9b5de5', pants: '#3d5a80', skin: SK[1], hair: '#4a2c17', mouth: 'sad' });
  const angry = person(235, 405, { s: .85, legs: [[40, -10], [-40, 10]], arms: [[-60, -100], [170, 175]], shirt: '#e63946', pants: '#222', skin: SK[4], hair: '#ccc', mouth: 'sad' });
  P.festival = W(`<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d2c6e"/><stop offset=".6" stop-color="#f15bb5"/><stop offset="1" stop-color="#ff9f1c"/></linearGradient></defs><rect width="800" height="500" fill="url(#dusk)"/>
${[[40, 260], [110, 250], [690, 255], [760, 265]].map(([x, y], i) => `<path d="M${x - 34} ${y + 20} L${x} ${y - 20} L${x + 34} ${y + 20} Z" fill="${['#16b85a', '#e63946', '#1f6bff', '#ffd23f'][i]}"/><path d="M${x} ${y - 20} L${x - 6} ${y + 20} h12 Z" fill="#222" opacity=".5"/>`).join('')}
<circle cx="95" cy="80" r="30" fill="#fff6c2"/><circle cx="110" cy="70" r="28" fill="#3d2c6e"/><rect x="190" y="60" width="420" height="20" fill="#222"/><rect x="190" y="60" width="14" height="220" fill="#222"/><rect x="596" y="60" width="14" height="220" fill="#222"/>
${[230, 330, 470, 570].map((x, i) => `<path d="M${x} 80 L${x - 50 + i * 20} 270 L${x + 30 + i * 20} 270 Z" fill="#fff3b0" opacity=".25"/><circle cx="${x}" cy="84" r="8" fill="#fff3b0"/>`).join('')}
${txt(400, 52, 'SUMMER SOUNDS', 26, '#ffd23f')}
<rect x="190" y="270" width="420" height="30" fill="#333"/>
${gtr.svg}${guitar([gtr.lh[0] + 14, gtr.lh[1] + 6], -50, '#e63946')}${singer.svg}<line x1="${singer.rh[0]}" y1="${singer.rh[1]}" x2="${singer.rh[0]}" y2="${singer.rh[1] + 12}" stroke="#222" stroke-width="5"/><circle cx="${singer.rh[0]}" cy="${singer.rh[1] - 2}" r="5" fill="#555"/>
${drums.svg}<ellipse cx="510" cy="250" rx="24" ry="14" fill="#e63946"/><ellipse cx="480" cy="226" rx="14" ry="4" fill="#ffd23f"/>
${note(200, 150, '#fff', -10)}${note(610, 140, '#fff', 12)}${note(150, 110, '#ffd23f', 0)}
<rect y="280" width="800" height="130" fill="#2f6b3a"/><rect y="400" width="800" height="100" fill="#4caf50"/><ellipse cx="625" cy="472" rx="60" ry="12" fill="#6b4a2b"/>
${angry.svg}<line x1="${angry.rh[0]}" y1="${angry.rh[1]}" x2="${angry.rh[0] - 10}" y2="${angry.rh[1] - 50}" stroke="#7a4a24" stroke-width="4" stroke-linecap="round"/><path d="M${angry.head[0] - 6} ${angry.head[1] - 5} l5 2 M${angry.head[0] + 6} ${angry.head[1] - 5} l-5 2" stroke="#222" stroke-width="1.5"/><path d="M${angry.head[0] - 40} ${angry.head[1] + 30} h18 M${angry.head[0] - 44} ${angry.head[1] + 44} h20 M${angry.head[0] - 40} ${angry.head[1] + 58} h16" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
${crowd}${earsP.svg}<path d="M${earsP.head[0] - 6} ${earsP.head[1] - 7} l5 3 M${earsP.head[0] + 6} ${earsP.head[1] - 7} l-5 3" stroke="#222" stroke-width="2"/>${base.svg}${top.svg}
${muddy.svg}<g transform="translate(${muddy.head[0] + 12} 468)"><ellipse cx="2" cy="0" rx="15" ry="8" fill="#fff" stroke="#777" stroke-width="2"/><path d="M-6 -6 v12 M-1 -7 v14" stroke="#1f6bff" stroke-width="2.5"/></g>${tears(muddy.head)}
<g transform="translate(705 478) scale(1.3)">${dog(0, 0, '#f4f1de')}<g transform="translate(48 -34) rotate(10)"><path d="M-14 4 q0 -12 10 -12 l6 0 q12 4 14 12 z" fill="#e63946"/><rect x="-14" y="4" width="30" height="5" rx="2" fill="#fff"/><path d="M-6 -6 l4 4 M-1 -7 l4 4" stroke="#fff" stroke-width="1.5"/></g></g><path d="M650 450 h20 M646 462 h22 M652 474 h16" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`, '#3d2c6e');
}

/* MOVING DAY: two men carry a sofa that is stuck in the door; boxes fall out of the van; a boy plays in an
   empty box; a cat sleeps in another; the new neighbour brings a cake and waves */
{
  const m1 = person(230, 470, { legs: 'wide', arms: [[-150, -170], [150, 170]], shirt: '#1f6bff', pants: '#264653', skin: SK[1], hair: '#111', mouth: 'open' });
  const m2 = person(420, 470, { legs: 'wide', arms: [[-150, -170], [150, 170]], shirt: '#e63946', pants: '#264653', skin: SK[3], hair: '#4a2c17', cap: '#ffd23f', mouth: 'sad' });
  const neighbour = person(720, 470, { legs: 'stand', arms: [[-12, -6], [150, 175]], shirt: '#f15bb5', pants: '#3d5a80', skin: SK[4], hair: '#ccc', long: true, glasses: true });
  const boy = person(560, 470, { s: .7, legs: 'sit', arms: 'up', shirt: '#ffd23f', pants: '#1f6bff', skin: SK[0], hair: '#7b3f00', mouth: 'open' });
  P.moving = W(`<rect width="800" height="500" fill="#9be7ff"/>${sun(720, 70)}${cloud(380, 60, .8)}
<rect x="200" y="100" width="300" height="250" fill="#e9c46a"/><path d="M180 110 L350 20 L520 110 Z" fill="#c1121f"/><rect x="270" y="230" width="70" height="120" fill="#7a4a24"/><rect x="220" y="140" width="60" height="60" fill="#bfe3ff" stroke="#fff" stroke-width="5"/><rect x="420" y="140" width="60" height="60" fill="#bfe3ff" stroke="#fff" stroke-width="5"/>${txt(305, 222, '12', 16, '#fff')}
<rect y="350" width="800" height="150" fill="#a3b1bf"/><rect y="350" width="800" height="8" fill="#ccc"/>
<g><rect x="0" y="200" width="170" height="150" rx="6" fill="#fff" stroke="#999" stroke-width="2"/>${txt(85, 250, 'MOVING', 22, '#1f6bff')}${txt(85, 274, 'FAST!', 18, '#e63946')}<circle cx="40" cy="352" r="20" fill="#222"/><circle cx="130" cy="352" r="20" fill="#222"/></g>
${box(150, 400, 46, 36)}<g transform="rotate(25 185 430)">${box(185, 440, 40, 32)}</g>${book([200, 460], '#e63946')}${book([222, 466], '#1f6bff')}
<g transform="translate(325 372) rotate(-4)"><rect x="-110" y="-30" width="220" height="44" rx="10" fill="#2a9d8f"/><rect x="-118" y="-48" width="30" height="62" rx="10" fill="#21867a"/><rect x="88" y="-48" width="30" height="62" rx="10" fill="#21867a"/></g>
${m1.svg}${m2.svg}<path d="M268 360 q-3 6 0 8 q3 -2 0 -8z M452 356 q-3 6 0 8 q3 -2 0 -8z M460 366 q-3 6 0 8 q3 -2 0 -8z" fill="#4cc9f0"/>
${box(560, 470, 70, 50)}${boy.svg}
${box(640, 470, 50, 40)}${cat(640, 440, '#ff9f1c', true)}${zzz(660, 410)}
${neighbour.svg}<g transform="translate(${neighbour.lh[0]} ${neighbour.lh[1] - 4})"><rect x="-22" y="-2" width="44" height="5" fill="#ccc"/><path d="M-18 -2 v-18 q18 -10 36 0 v18 z" fill="#7a3b2e"/><path d="M-18 -18 q18 -10 36 0" stroke="#fff" stroke-width="3" fill="none"/></g>`);
}
/* BUSIER B1/B2 VERSIONS of the A1/A2 scenes: same scene, more people and small stories */
{
  const add = (k, extra) => { P[k + '_busy'] = P[k].replace(/<\/svg>$/, extra + '</svg>'); };
  const duck = (x, y, s = 1, c = '#ffd23f') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-10" rx="14" ry="9" fill="${c}"/><circle cx="12" cy="-22" r="7" fill="${c}"/><path d="M18 -23 l8 2 l-8 3 z" fill="#f77f00"/><circle cx="13" cy="-24" r="1.3" fill="#222"/><line x1="-2" y1="-2" x2="-3" y2="2" stroke="#f77f00" stroke-width="2"/><line x1="4" y1="-2" x2="5" y2="2" stroke="#f77f00" stroke-width="2"/></g>`;
  const blanket = (x, y, w, c = '#e63946') => `<path d="M${x} ${y} l${w} 0 l20 18 l-${w + 40} 0 z" fill="${c}"/><path d="M${x + w / 3} ${y} l-7 18 M${x + 2 * w / 3} ${y} l7 18" stroke="#fff" stroke-width="3"/>`;

  /* PARK */
  const climber = person(78, 262, { s: .55, arms: 'up', legs: 'jump', shirt: '#ff7f11', pants: '#2b2d42', skin: SK[2], hair: '#222', mouth: 'open' });
  const tod = person(412, 478, { s: .5, arms: 'up', shirt: '#9b5de5', pants: '#ff8fab', skin: SK[0], hair: '#e9c46a', mouth: 'sad' });
  const jog = person(330, 330, { s: .42, arms: 'run', legs: 'run', shirt: '#00b8a9', pants: '#222', skin: SK[3], hair: '#222', cap: '#e63946' });
  add('park', `${climber.svg}<ellipse cx="96" cy="182" rx="14" ry="5" fill="#ff4f6d" transform="rotate(-15 96 182)"/>
<g><line x1="668" y1="118" x2="712" y2="118" stroke="#666" stroke-width="1.5"/><path d="M478 102 h190 v32 h-190 l10 -16 z" fill="#fff" stroke="#e63946" stroke-width="2"/>${txt(578, 124, 'HAPPY BIRTHDAY, MUM!', 15, '#e63946', 800)}
<g transform="translate(740 118)"><path d="M-28 0 q4 -8 30 -6 l14 -2 q8 2 0 6 l-14 2 q-26 4 -30 0z" fill="#fff" stroke="#555"/><path d="M-4 -6 l-8 -14 h6 l12 14 z M-4 6 l-8 12 h6 l12 -12z" fill="#e63946"/><path d="M-28 -2 l-6 -10 h6 l6 8z" fill="#e63946"/></g></g>
${jog.svg}${tod.svg}${tears(tod.head)}<path d="M${tod.rh[0]} ${tod.rh[1]} q30 -120 -10 -250" stroke="#777" stroke-width="1.2" fill="none"/><ellipse cx="402" cy="210" rx="15" ry="19" fill="#06d6a0"/>
<g transform="translate(560 330)"><ellipse cx="0" cy="0" rx="10" ry="7" fill="#b5651d"/><circle cx="9" cy="-6" r="5" fill="#b5651d"/><path d="M-8 -2 q-16 -10 -8 -24 q6 8 4 18" fill="#b5651d"/><circle cx="11" cy="-7" r="1.2" fill="#000"/><path d="M14 -4 l10 -2 l0 8 l-10 0z" fill="#f4e285" stroke="#9a7b2e"/></g>
<g transform="translate(520 486)">${blanket(-50, -6, 80, '#4361ee')}<rect x="-30" y="-14" width="70" height="10" rx="5" fill="#06d6a0"/><circle cx="-38" cy="-10" r="9" fill="${SK[1]}"/><rect x="-48" y="-22" width="26" height="14" fill="#fff" stroke="#999" transform="rotate(-8 -38 -15)"/>${txt(-36, -12, 'NEWS', 7, '#222')}<line x1="40" y1="-9" x2="70" y2="-6" stroke="#2b2d42" stroke-width="8" stroke-linecap="round"/></g>${zzz(470, 455)}`);

  /* RAIN */
  const run = person(520, 472, { arms: [[-150, -170], [160, 170]], legs: 'run', shirt: '#ffd23f', pants: '#264653', skin: SK[1], hair: '#222', mouth: 'open' });
  const windy = person(405, 472, { arms: [[150, 170], [140, 150]], legs: 'walk', shirt: '#2a9d8f', pants: '#333', skin: SK[0], hair: '#b5651d', mouth: 'open' });
  add('rain', `<path d="M300 10 l-30 50 h22 l-26 50 l50 -64 h-22 l24 -36z" fill="#ffd23f"/>
<circle cx="180" cy="135" r="13" fill="${SK[4]}"/><path d="M167 133 q13 -16 26 0" fill="#fff"/><rect x="168" y="122" width="24" height="9" fill="#fff"/><circle cx="175" cy="135" r="1.5"/><circle cx="185" cy="135" r="1.5"/><path d="M176 141 q4 3 8 0" stroke="#7a3b2e" fill="none"/>
${windy.svg}<g transform="translate(${windy.rh[0]} ${windy.rh[1]})"><line x1="0" y1="0" x2="0" y2="-40" stroke="#333" stroke-width="3"/><path d="M-36 -76 Q0 -20 36 -76 Q18 -50 0 -40 Q-18 -50 -36 -76Z" fill="#9b5de5"/></g>
<g transform="translate(330 285) rotate(-20)"><circle r="14" fill="#2b2d42"/><rect x="-20" y="2" width="40" height="5" rx="2" fill="#2b2d42"/></g>
${run.svg}<rect x="${run.head[0] - 22}" y="${run.head[1] - 30}" width="44" height="22" fill="#ff8fab" stroke="#c9184a"/>
${duck(300, 492, 1)}${duck(340, 494, .6)}${duck(365, 494, .6)}${duck(390, 494, .6)}`);

  /* BEACH */
  const guard = person(70, 382, { s: .8, legs: 'sit', arms: 'down', shirt: '#e63946', pants: '#e63946', skin: SK[2], hair: '#e9c46a', sleep: true, cap: '#fff' });
  const surf = person(660, 292, { s: .6, arms: 'up', legs: 'jump', shirt: '#ffd23f', pants: '#1f6bff', skin: SK[0], hair: '#222', mouth: 'open' });
  add('beach', `<g stroke="#fff" stroke-width="5"><line x1="40" y1="470" x2="54" y2="390"/><line x1="100" y1="470" x2="86" y2="390"/><line x1="46" y1="440" x2="94" y2="440"/></g><rect x="44" y="380" width="52" height="10" fill="#fff"/>${guard.svg}${zzz(92, 300)}<rect x="40" y="250" width="60" height="18" fill="#e63946"/>${txt(70, 264, 'LIFEGUARD', 9, '#fff')}
<path d="M600 310 q30 -30 120 -14 q-40 0 -70 20 z" fill="#fff" opacity=".85"/>${surf.svg}<rect x="625" y="292" width="70" height="10" rx="5" fill="#ff7f11" transform="rotate(-8 660 297)"/>
<g transform="translate(588 474)"><ellipse cx="0" cy="0" rx="14" ry="9" fill="#e63946"/><path d="M-12 -4 q-10 -12 -4 -16 q2 6 6 8 M12 -4 q10 -12 4 -16 q-2 6 -6 8" fill="#e63946"/><circle cx="-4" cy="-8" r="2" fill="#222"/><circle cx="4" cy="-8" r="2" fill="#222"/></g>${pops(580, 455)}
<g transform="translate(300 302) rotate(-30)"><rect x="-6" y="-14" width="12" height="24" rx="4" fill="#6abf69" opacity=".85"/><rect x="-3" y="-20" width="6" height="7" fill="#6abf69"/><rect x="-3" y="-8" width="6" height="12" fill="#fff"/></g>
<g transform="translate(330 400)"><circle r="16" fill="#fff"/><path d="M0 -16 A16 16 0 0 1 16 0 L0 0Z" fill="#e63946"/><path d="M0 16 A16 16 0 0 1 -16 0 L0 0Z" fill="#1f6bff"/></g>`);

  /* KITCHEN */
  add('kitchen', `<rect x="250" y="300" width="56" height="34" rx="6" fill="#c0c0c0"/><rect x="262" y="296" width="12" height="4" fill="#333"/><rect x="282" y="296" width="12" height="4" fill="#333"/>
<g transform="translate(270 240) rotate(-20)"><rect x="-10" y="-12" width="20" height="22" rx="5" fill="#8d5524"/><rect x="-8" y="-10" width="16" height="18" rx="4" fill="#d4a373"/></g><g transform="translate(305 200) rotate(25)"><rect x="-10" y="-12" width="20" height="22" rx="5" fill="#3d2a1e"/></g><path d="M300 190 q-8 -12 2 -24 q-10 -10 0 -22" stroke="#666" stroke-width="4" fill="none" opacity=".6"/>
<g transform="translate(110 330)"><rect x="-26" y="-22" width="48" height="22" fill="#fff" stroke="#888" stroke-width="1.5"/><path d="M-26 -22 l-12 11 l12 11z" fill="#4361ee" stroke="#888" stroke-width="1.5"/><rect x="-18" y="-17" width="30" height="12" fill="#4361ee"/>${txt(-3, -8, "MILK", 9, "#fff")}<ellipse cx="-30" cy="0" rx="22" ry="3" fill="#fff"/></g><path d="M80 331 q-4 30 -2 60 q2 40 -6 80" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="62" cy="480" rx="44" ry="8" fill="#fff"/>
<g transform="translate(320 485)"><ellipse cx="0" cy="0" rx="20" ry="6" fill="#fff"/><circle cx="0" cy="-1" r="6" fill="#ffb703"/><path d="M-14 -4 l4 -10 l4 6 l4 -8" stroke="#eee" stroke-width="4" fill="#fff"/></g><g transform="translate(250 482)"><ellipse cx="0" cy="0" rx="16" ry="5" fill="#fff"/><circle cx="2" cy="-1" r="5" fill="#ffb703"/></g>
<path d="M584 274 q-6 -10 6 -10 q10 -8 20 -2 q12 -8 24 0 q12 -4 20 4 q8 4 2 10 v18 q-4 6 -6 0 v-12 h-60 v20 q-4 6 -7 0 z" fill="#f4a261" stroke="#c46a2a" stroke-width="1.5"/><ellipse cx="596" cy="268" rx="5" ry="3" fill="#ffd8a8"/><ellipse cx="630" cy="266" rx="6" ry="3" fill="#ffd8a8"/><g transform="translate(624 252) rotate(-18)"><rect x="-38" y="-6" width="76" height="8" rx="4" fill="#9a9a9a"/><rect x="-6" y="-14" width="12" height="8" rx="3" fill="#555"/></g><path d="M650 324 q4 6 0 10 q-4 -4 0 -10z M590 326 q4 6 0 10 q-4 -4 0 -10z" fill="#f4a261"/>
<g transform="translate(470 30)"><rect x="-18" y="0" width="36" height="10" rx="5" fill="#fff" stroke="#999"/><circle cx="0" cy="12" r="4" fill="#e63946"/></g>${waves(492, 36, -30, '#e63946')}<g transform="scale(-1 1) translate(-940 0)">${waves(492, 36, -30, '#e63946')}</g>`);

  /* SNOW */
  const shov = person(190, 330, { s: .55, arms: 'swing', legs: 'wide', shirt: '#2a9d8f', pants: '#2b2d42', skin: SK[0], hair: '#888', hat: '#e63946' });
  const seller = person(520, 430, { s: .7, arms: 'front', shirt: '#9b5de5', pants: '#333', skin: SK[1], hair: '#222', hat: '#ffd23f' });
  add('snow', `${shov.svg}<line x1="${shov.rh[0]}" y1="${shov.rh[1]}" x2="${shov.rh[0] + 14}" y2="${shov.rh[1] + 20}" stroke="#7a4a24" stroke-width="3"/><path d="M${shov.rh[0] + 8} ${shov.rh[1] + 20} h14 v8 h-14z" fill="#555"/>
<g transform="translate(110 468)"><line x1="-30" y1="-4" x2="20" y2="-50" stroke="#e63946" stroke-width="5"/><line x1="-14" y1="-2" x2="34" y2="-44" stroke="#e63946" stroke-width="5"/><line x1="-6" y1="-10" x2="-4" y2="-40" stroke="#2b2d42" stroke-width="9" stroke-linecap="round"/><line x1="6" y1="-10" x2="10" y2="-38" stroke="#2b2d42" stroke-width="9" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="34" ry="12" fill="#fff" stroke="#bcd" stroke-width="2"/></g>${waves(140, 410, -40, '#2b2d42')}
<g transform="translate(735 492) scale(.8) translate(-525 -480)">${seller.svg}<rect x="470" y="420" width="110" height="60" fill="#8b5a2b"/><rect x="465" y="316" width="120" height="16" fill="#e63946"/>${txt(525, 328, 'HOT CHOCOLATE', 11, '#fff', 800)}<line x1="472" y1="332" x2="472" y2="420" stroke="#555" stroke-width="3"/><line x1="578" y1="332" x2="578" y2="420" stroke="#555" stroke-width="3"/>${cup(500, 416)}${cup(550, 416)}<path d="M500 404 q-4 -8 2 -14 M550 404 q-4 -8 2 -14" stroke="#aaa" stroke-width="2" fill="none"/></g>
<circle cx="300" cy="380" r="7" fill="#fff" stroke="#bcd"/><path d="M284 384 h-14 M286 378 h-10" stroke="#bcd" stroke-width="2"/>
`);

  /* CLASSROOM */
  add('classroom', `${txt(375, 210, 'TEST TOMORROW!', 22, '#ffd23f', 800)}
<g transform="translate(370 300) rotate(-10)"><path d="M-22 0 L22 -4 L-22 -12 L-12 -4 Z" fill="#fff" stroke="#999"/></g><path d="M200 330 q80 -40 150 -30" stroke="#999" stroke-dasharray="4 5" fill="none"/>
<g transform="translate(730 480)"><rect x="-50" y="-20" width="100" height="20" fill="#8b5a2b"/><rect x="-46" y="-80" width="92" height="60" fill="#8fd3ff" opacity=".8" stroke="#555" stroke-width="3"/>${[[-20, -50, '#ff7f11'], [15, -38, '#ffd23f']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><ellipse rx="10" ry="6" fill="${c}"/><path d="M8 0 l8 -6 v12z" fill="${c}"/><circle cx="-5" cy="-1" r="1.4"/></g>`).join('')}<g transform="translate(10 -110) rotate(-30)"><ellipse rx="10" ry="6" fill="#ff4f6d"/><path d="M8 0 l8 -6 v12z" fill="#ff4f6d"/><circle cx="-5" cy="-1" r="1.4"/></g><path d="M0 -84 q4 -12 8 -16" stroke="#8fd3ff" stroke-width="3" fill="none"/></g>
<g transform="translate(60 490)"><path d="M-20 -40 h40 l-5 40 h-30z" fill="#6c757d"/>${[[-10, -44], [6, -46], [-2, -54], [28, -6], [40, -2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#bbb"/>`).join('')}</g>
<g transform="translate(160 190)"><rect x="-14" y="0" width="28" height="22" fill="#c1121f"/><path d="M0 0 q-14 -20 -4 -36 M0 0 q10 -20 18 -28 M0 0 q0 -24 2 -40" stroke="#2e9e4f" stroke-width="5" fill="none"/></g>`);

  /* MARKET */
  const busker = person(405, 470, { s: .85, arms: [[-20, 80], [40, -80]], legs: 'wide', shirt: '#264653', pants: '#6c757d', skin: SK[3], hair: '#222', cap: '#e63946' });
  add('market', `<path d="M10 222 Q110 246 200 226" stroke="#555" stroke-width="2" fill="none"/>${[[40, '#e63946'], [80, '#4361ee'], [125, '#ffd23f'], [165, '#06d6a0']].map(([x, c], i) => `<rect x="${x - 9}" y="${228 + (i % 3) * 2}" width="18" height="24" fill="${c}"/>`).join('')}
${busker.svg}${guitar([busker.lh[0] + 4, busker.lh[1] + 4], -50)}<path d="M425 492 h30 l-4 -10 h-22z" fill="#555"/><circle cx="435" cy="484" r="3" fill="#ffd23f"/><circle cx="445" cy="484" r="3" fill="#ffd23f"/>${note(380, 350)}${note(445, 330, '#e63946', 10)}
${pigeon(700, 255, -1)}<path d="M672 252 l18 -6 l2 10 z" fill="#ffd23f"/>
<g transform="translate(440 494)"><path d="M0 0 h28 v-8 q-6 -6 -14 -4 l-14 -10z" fill="#e63946"/></g>`);

  /* STATION */
  const mum = person(375, 470, { arms: 'front', legs: 'walk', shirt: '#06d6a0', pants: '#3d5a80', skin: SK[2], hair: '#222', long: true });
  add('station', `<g transform="translate(90 60)"><path d="M0 0 l20 -10 v40 l-20 -10z" fill="#555"/><rect x="-10" y="0" width="10" height="20" fill="#555"/></g>${waves(112, 70, 0, '#333')}
${mum.svg}<g transform="translate(440 465)"><path d="M-30 -40 h50 q6 30 -10 34 h-36 q-10 -10 -4 -34z" fill="#9b5de5"/><path d="M-30 -40 q10 -26 40 -16 l-4 16z" fill="#7b2cbf"/><circle cx="-22" cy="0" r="7" fill="#222"/><circle cx="14" cy="0" r="7" fill="#222"/><line x1="20" y1="-40" x2="${mum.rh[0] - 440}" y2="${mum.rh[1] - 465}" stroke="#333" stroke-width="3"/></g>${waves(452, 408, -60, '#e63946')}
${pigeon(620, 490)}${pigeon(655, 492, -1)}${[0, 1, 2, 3].map(i => `<circle cx="${630 + i * 9}" cy="${494 - i % 2 * 3}" r="2" fill="#e9c46a"/>`).join('')}
<g transform="translate(250 488)">${cup(0, 0, 80)}<ellipse cx="22" cy="6" rx="24" ry="5" fill="#7a4a24"/></g>
<path d="M760 420 l8 -40" stroke="#1f6bff" stroke-width="4"/><path d="M745 385 q22 -26 46 0z" fill="#1f6bff"/>`);
}

/* REALISTIC versions for B2: fantasy (elephant, shark, yeti, teddy, floating teacher, dinosaur, ants, gorilla, giraffe) removed */
for (const k of Object.keys(P)) if (P[k].includes('<!--fx-->')) P[k + '_real'] = P[k].replace(/<!--fx-->[\s\S]*?<!--\/fx-->/g, '').replace(/<!--rx([\s\S]*?)rx-->/g, '$1');

fs.mkdirSync(out, { recursive: true });
for (const k in P) fs.writeFileSync(`${out}/${k}.svg`, P[k]);
console.log(Object.keys(P).join(' '));
