// Draws the brand illustrations that stand in for photos the restaurant has not supplied yet.
// Output: public/illustrations/*.svg. Run with: npm run illustrations
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const out = resolve(import.meta.dirname, '../public/illustrations');
mkdirSync(out, { recursive: true });

// Small seeded generator, so the drawings are identical on every run.
let seed = 1;
const rnd = (a = 0, b = 1) => {
  seed = (seed * 16807) % 2147483647;
  return a + ((seed - 1) / 2147483646) * (b - a);
};
const n = (v) => Math.round(v);

/** Smooth path through points (Catmull-Rom to Bezier). */
function smooth(pts, closed = true, move = true) {
  const at = (i) => (closed ? pts[(i + pts.length) % pts.length] : pts[Math.max(0, Math.min(pts.length - 1, i))]);
  let d = move ? `M${n(pts[0][0])},${n(pts[0][1])}` : '';
  for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)},${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)},${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])},${n(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
/** Rough rounded slab: a superellipse with noise. */
function slab(a, b, noise, steps = 56, power = 5) {
  return Array.from({ length: steps }, (_, i) => {
    const t = (i / steps) * Math.PI * 2;
    const [c, s] = [Math.cos(t), Math.sin(t)];
    const k = 1 + rnd(-noise, noise) / b;
    return [Math.sign(c) * Math.abs(c) ** (2 / power) * a * (1 + (k - 1) * 0.06), Math.sign(s) * Math.abs(s) ** (2 / power) * b * k];
  });
}

const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') =>
  `<linearGradient id="${id}" ${dir}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
const rad = (id, stops, pos) =>
  `<radialGradient id="${id}" ${pos}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`;

// Light comes from the upper right in every drawing.
const defs = `<defs>
${rad('dome', [[0, '#FFD892'], [0.28, '#F2AC50'], [0.62, '#D27A26'], [0.88, '#A95216'], [1, '#8A3E0F']], 'cx=".62" cy=".22" r=".85"')}
${lin('bunSide', [[0, '#F3BC6B'], [0.45, '#DB8E37'], [1, '#A35318']])}
${lin('crumb', [[0, '#FFEFCB'], [1, '#F3CD8C']])}
${lin('patty', [[0, '#9A5733'], [0.4, '#74391F'], [1, '#45200F']])}
${lin('cheese', [[0, '#FFDD66'], [0.4, '#FFC42E'], [1, '#F5A00F']])}
${lin('leafA', [[0, '#5E9E2A'], [1, '#2F6B16']])}
${lin('leafB', [[0, '#8CC63F'], [1, '#B9E36B']])}
${lin('tomato', [[0, '#F4694A'], [0.3, '#E23F22'], [1, '#B9240E']])}
${lin('onion', [[0, '#FFFFFF'], [1, '#EBD3E6']])}
${lin('sauce', [[0, '#FFD9A8'], [0.5, '#F9B56C'], [1, '#EE9440']])}
${lin('kraft', [[0, '#C99A66'], [0.5, '#DDB382'], [1, '#EBC898']], 'x1="0" y1="0" x2="1" y2="0"')}
${lin('kraftDark', [[0, '#9A6D3E'], [1, '#B98753']])}
${lin('carton', [[0, '#C92309'], [1, '#8E1404']])}
${lin('fry', [[0, '#FFDF80'], [1, '#F0A92C']])}
${lin('nug', [[0, '#F6B954'], [1, '#C46F1B']])}
${lin('sideShade', [[0, '#2A0F03', 0.42], [0.3, '#2A0F03', 0], [0.8, '#fff', 0], [1, '#fff', 0.12]], 'x1="0" y1="0" x2="1" y2="0"')}
${rad('gloss', [[0, '#FFF6DF', 0.85], [0.5, '#FFF0CC', 0.3], [1, '#FFF0CC', 0]], 'cx=".5" cy=".5" r=".5"')}
${rad('ground', [[0, '#1A0703', 0.5], [1, '#1A0703', 0]], 'cx=".5" cy=".5" r=".5"')}
</defs>`;

/* ---------- burger layers, each centred on 0,0 and about 1200 to 1400 wide ---------- */

function bunBottom() {
  const body = 'M-590,-66C-560,-96 -300,-102 0,-102C300,-102 560,-96 590,-66C616,0 596,74 520,94C400,114 -400,114 -520,94C-596,74 -616,0 -590,-66Z';
  let s = `<path d="${body}" fill="url(#bunSide)"/><path d="${body}" fill="url(#sideShade)"/>`;
  s += '<path d="M-592,-62C-560,-96 -300,-102 0,-102C300,-102 560,-96 592,-62C560,-40 300,-30 0,-30C-300,-30 -560,-40 -592,-62Z" fill="url(#crumb)"/>';
  s += '<path d="M-592,-62C-560,-40 -300,-30 0,-30C300,-30 560,-40 592,-62" fill="none" stroke="#B9661F" stroke-width="7" opacity=".7"/>';
  for (let i = 0; i < 46; i++) {
    const x = rnd(-520, 520);
    s += `<ellipse cx="${n(x)}" cy="${n(rnd(-84, -48))}" rx="${n(rnd(5, 16))}" ry="${n(rnd(2, 5))}" fill="${rnd() > 0.45 ? '#D99A4B' : '#FFF9E6'}" opacity=".55"/>`;
  }
  return s + '<ellipse cx="300" cy="10" rx="230" ry="26" fill="url(#gloss)" opacity=".6"/>';
}

function patty(sd = 11) {
  seed = sd;
  const d = smooth(slab(628, 92, 13, 70, 5.5));
  let s = `<path d="${d}" fill="url(#patty)"/>`;
  for (let i = 0; i < 190; i++) {
    const x = rnd(-590, 590);
    const y = rnd(-76, 74);
    const r = rnd(5, 21);
    const pts = Array.from({ length: 6 }, (_, k) => {
      const t = (k / 6) * Math.PI * 2;
      return [x + Math.cos(t) * r * rnd(0.8, 1.7), y + Math.sin(t) * r * rnd(0.4, 0.8)];
    });
    const lit = y < -20 && x > -300;
    const fill = rnd() < 0.5 ? '#371809' : lit ? '#C98254' : '#94532F';
    s += `<path d="${smooth(pts)}" fill="${fill}" opacity="${rnd(0.3, 0.75).toFixed(2)}"/>`;
  }
  for (let i = 0; i < 16; i++) s += `<ellipse cx="${n(rnd(-100, 570))}" cy="${n(rnd(-70, -10))}" rx="${n(rnd(8, 24))}" ry="${n(rnd(2, 5))}" fill="#FFE3C0" opacity=".45"/>`;
  return s + `<path d="${d}" fill="url(#sideShade)"/>`;
}

function drape(top, drips, fill, edge, shine) {
  const d = `M${top[0][0]},${top[0][1]}C${top[1]} ${top[2]} ${top[3]}` + smooth([top[3], ...drips, top[0]], false, false) + 'Z';
  return `<path d="${d}" transform="translate(-6 12)" fill="#2A0F03" opacity=".28"/><path d="${d}" fill="${fill}"/>` +
    `<path d="${smooth([top[3], ...drips, top[0]], false)}" fill="none" stroke="${edge}" stroke-width="7" opacity=".6"/>${shine}`;
}

const cheese = () =>
  drape(
    [[-632, -30], [-300, -66], [300, -66], [632, -30]],
    [[640, 0], [604, 62], [566, 48], [506, 14], [440, 40], [396, 116], [356, 122], [318, 56], [240, 16], [140, 22], [76, 74], [22, 152], [-22, 146], [-70, 64], [-150, 18], [-262, 20], [-330, 74], [-372, 92], [-414, 40], [-492, 16], [-552, 72], [-594, 104], [-634, 40]],
    'url(#cheese)', '#DA7F06',
    '<path d="M-560,-28C-300,-52 300,-52 570,-28" fill="none" stroke="#FFF3BF" stroke-width="13" stroke-linecap="round" opacity=".8"/><path d="M34,20C40,60 34,90 24,116M390,30C394,60 388,76 380,94" fill="none" stroke="#FFF0B0" stroke-width="11" stroke-linecap="round" opacity=".75"/>',
  );

function lettuce(sd, w, amp, base, fill, vein) {
  seed = sd;
  const pts = [];
  const steps = 34;
  for (let i = 0; i <= steps; i++) {
    const x = w - (2 * w * i) / steps;
    pts.push([x + rnd(-8, 8), base + (i % 2 ? amp : -amp * 0.3) * rnd(0.6, 1.15) - Math.abs(x / w) ** 6 * 30]);
  }
  let s = `<path d="M${-w + 20},${base - 70}C-300,${base - 110} 300,${base - 110} ${w - 20},${base - 70}${smooth([[w - 20, base - 70], ...pts, [-w + 20, base - 70]], false, false)}Z" fill="${fill}"/>`;
  pts.forEach(([x, y], i) => {
    if (i % 2) s += `<path d="M${n(x)},${n(y - 12)}Q${n(x + 10)},${n(y - 40)} ${n(x * 0.96)},${n(base - 56)}" fill="none" stroke="${vein}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  });
  return s;
}

function fresh() {
  let s = '';
  for (const [x, w] of [[-330, 250], [330, 250], [0, 260]]) {
    s += `<rect x="${x - w}" y="-92" width="${w * 2}" height="32" rx="16" fill="url(#onion)" stroke="#A95A9B" stroke-width="6"/><path d="M${x - w + 40},-76H${x + w - 40}" stroke="#D3A3CB" stroke-width="4"/>`;
  }
  for (const [x, w] of [[-370, 232], [372, 232], [0, 246]]) {
    s += `<rect x="${x - w}" y="-64" width="${w * 2}" height="66" rx="30" fill="url(#tomato)"/><rect x="${x - w + 14}" y="-60" width="${w * 2 - 28}" height="16" rx="8" fill="#FFB49C" opacity=".85"/>`;
    for (let i = -2; i <= 2; i++) s += `<ellipse cx="${x + i * 78}" cy="-28" rx="11" ry="6" fill="#FFD27A" opacity=".75"/>`;
  }
  return s + lettuce(23, 690, 46, 34, 'url(#leafA)', '#7DB93A') + lettuce(57, 664, 34, 14, 'url(#leafB)', '#5E9E2A');
}

const sauce = () =>
  drape(
    [[-540, -22], [-260, -50], [260, -50], [540, -22]],
    [[552, 6], [520, 48], [478, 30], [410, 12], [352, 60], [318, 118], [280, 106], [250, 34], [150, 12], [60, 20], [-10, 72], [-46, 88], [-84, 40], [-170, 10], [-254, 34], [-292, 128], [-330, 132], [-362, 48], [-440, 14], [-500, 50], [-544, 34]],
    'url(#sauce)', '#D9772A',
    '<path d="M-460,-18C-240,-38 240,-38 470,-18" fill="none" stroke="#FFF4E2" stroke-width="13" stroke-linecap="round" opacity=".85"/><path d="M312,36C318,60 314,80 306,96M-300,40C-296,70 -302,90 -308,106" fill="none" stroke="#FFF4E2" stroke-width="10" stroke-linecap="round" opacity=".7"/>',
  );

function bunTop() {
  seed = 5;
  const d = 'M-600,150C-640,20 -520,-236 0,-244C520,-236 640,20 600,150C592,208 520,232 0,232C-520,232 -592,208 -600,150Z';
  let s = `<path d="${d}" fill="url(#dome)"/><path d="M-598,158C-560,196 -300,206 0,206C300,206 560,196 598,158C590,208 520,232 0,232C-520,232 -590,208 -598,158Z" fill="url(#crumb)" opacity=".9"/>`;
  s += '<ellipse cx="190" cy="-128" rx="270" ry="82" fill="url(#gloss)" transform="rotate(12 190 -128)"/>';
  const seeds = [];
  for (let tries = 0; seeds.length < 58 && tries < 4000; tries++) {
    const x = rnd(-500, 500);
    const ceiling = -232 * Math.sqrt(Math.max(0, 1 - (x / 590) ** 2));
    const y = rnd(ceiling + 22, 40 - Math.abs(x) * 0.05);
    if (seeds.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.5) > 74)) seeds.push([x, y]);
  }
  for (const [x, y] of seeds) {
    const tilt = n((x / 600) * 58 + rnd(-24, 24));
    s += `<g transform="translate(${n(x)} ${n(y)}) rotate(${tilt})"><path d="M0,-17C9,-8 10,12 0,15C-10,12 -9,-8 0,-17Z" transform="translate(-3 5)" fill="#7A370D" opacity=".5"/><path d="M0,-17C9,-8 10,12 0,15C-10,12 -9,-8 0,-17Z" fill="#FFF0CF"/></g>`;
  }
  return s;
}

const g = (x, y, scale, body) => `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
/** Same offsets as src/components/LayersScene.tsx, measured from the centre of the bottom bun. */
const single = () => g(0, 0, 1, bunBottom()) + g(0, -172, 1, patty()) + g(0, -228, 1, cheese()) + g(0, -326, 1, fresh()) + g(0, -396, 1, sauce()) + g(0, -642, 1, bunTop());
const double = () =>
  g(0, 0, 1, bunBottom()) + g(0, -60, 1, lettuce(23, 690, 46, 0, 'url(#leafA)', '#7DB93A') + lettuce(57, 664, 34, -20, 'url(#leafB)', '#5E9E2A')) +
  g(0, -196, 1, patty()) + g(0, -252, 1, cheese()) + g(0, -372, 1, patty(77)) + g(0, -428, 1, cheese()) + g(0, -668, 1, bunTop());

const file = (name, w, h, body) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${defs}${body}</svg>`;
  // Keep only the gradients this drawing uses.
  const used = svg.replace(/<(linear|radial)Gradient id="(\w+)".*?<\/\1Gradient>\n?/gs, (m, _k, id) => (svg.includes(`url(#${id})`) ? m : ''));
  writeFileSync(resolve(out, `${name}.svg`), used);
  console.log(name, `${(used.length / 1024).toFixed(1)} KB`);
};

for (const [name, draw] of Object.entries({ 'bun-bottom': bunBottom, patty, cheese, fresh, sauce, 'bun-top': bunTop })) {
  file(`layer-${name}`, 1600, 1000, g(800, 500, 1, draw(name === 'patty' ? 11 : undefined)));
}
file('hero-burger', 1600, 1200, `<ellipse cx="800" cy="1130" rx="660" ry="52" fill="url(#ground)"/>${g(800, 1030, 1, double())}`);

/* ---------- box and bag ---------- */

function fries(count = 13) {
  let s = '';
  for (let i = 0; i < count; i++) {
    const x = -110 + (220 * i) / (count - 1);
    const h = rnd(150, 235);
    s += `<rect x="-13" y="${n(-h)}" width="26" height="${n(h + 40)}" rx="4" fill="url(#fry)" stroke="#D98A1C" stroke-width="3" transform="translate(${n(x)} 0) rotate(${n(x * 0.1 + rnd(-6, 6))})"/>`;
  }
  return s + '<path d="M-140,-30Q0,34 140,-30L108,200H-108Z" fill="url(#carton)"/><path d="M-129,40Q0,96 129,40L125,72Q0,128 -125,72Z" fill="#FB8604"/><path d="M-122,88Q0,144 122,88L119,108Q0,164 -119,108Z" fill="#FDD5AA"/>';
}
function nugget(sd) {
  seed = sd;
  let s = `<path d="${smooth(slab(82, 54, 9, 14, 2.6))}" fill="url(#nug)" stroke="#A85A14" stroke-width="3"/>`;
  for (let i = 0; i < 12; i++) s += `<circle cx="${n(rnd(-52, 52))}" cy="${n(rnd(-30, 30))}" r="${n(rnd(3, 8))}" fill="${rnd() > 0.5 ? '#FFDD94' : '#A85A14'}" opacity=".6"/>`;
  return s;
}
const stripes = (y, w, h) => ['#B71903', '#FB8604', '#98421A'].map((c, i) => `<path d="M${-w},${y + i * h}H${w}V${y + i * h + h * 0.72}H${-w}Z" fill="${c}"/>`).join('');

file('box', 1600, 1200,
  `<ellipse cx="800" cy="1110" rx="760" ry="60" fill="url(#ground)"/>
  <path d="M210,560L300,110Q306,84 334,84H1266Q1294,84 1300,110L1390,560Z" fill="url(#kraftDark)"/>
  <path d="M250,540L334,130Q338,116 352,116H1248Q1262,116 1266,130L1350,540Z" fill="#FDD5AA"/>
  <g transform="translate(800 200)">${stripes(0, 420, 26)}</g>
  ${g(420, 560, 1.05, fries())}${g(1180, 560, 1.05, fries())}
  ${g(690, 470, 1, nugget(3))}${g(850, 440, 1, nugget(9))}${g(780, 530, 1, nugget(21))}${g(930, 530, 1, nugget(34))}
  <g id="b" transform="translate(560 830) scale(.35)">${single()}</g>
  <use href="#b" x="480"/><use href="#b" x="-150" y="110"/><use href="#b" x="630" y="110"/><use href="#b" x="240" y="125"/>` +
  `<path d="M90,860Q800,960 1510,860L1430,1096Q1424,1118 1400,1118H200Q176,1118 170,1096Z" fill="url(#kraft)"/>
  <path d="M90,860Q800,960 1510,860L1504,884Q800,984 96,884Z" fill="#F7DDB8"/>
  <g transform="translate(800 1006)">${stripes(0, 330, 20)}</g>`);

file('bag', 1600, 1100,
  `<ellipse cx="800" cy="1010" rx="740" ry="56" fill="url(#ground)"/>
  <path d="M190,190L250,1000Q252,1014 268,1014H760Q776,1014 778,1000L820,190Z" fill="url(#kraft)"/>
  <path d="M190,190L250,1000Q252,1014 268,1014H350L320,190Z" fill="#8A5A2B" opacity=".28"/>
  <path d="M176,96H834L820,250H190Z" fill="#E3BC8B"/><path d="M190,250H820L818,276H192Z" fill="#7A4A1E" opacity=".3"/>
  <path d="M176,96H834L832,122H178Z" fill="#F4D6AC"/>
  <rect x="452" y="180" width="110" height="130" rx="10" fill="#B71903"/>
  <g transform="translate(520 640)">${stripes(0, 210, 34)}</g>
  ${g(920, 810, 1.02, fries(14))}${g(1210, 960, 0.46, double())}`);

/* ---------- loose pieces that float beside the burger ---------- */

const piece = (name, body) => file(`float-${name}`, 300, 300, g(150, 150, 1, body));
seed = 91;
piece('crumbs', '<g transform="scale(3.4)"><path d="M0,-17C9,-8 10,12 0,15C-10,12 -9,-8 0,-17Z" fill="#FFF6DF" stroke="#C98A3C" stroke-width="1.6" transform="translate(-14 6) rotate(-28)"/><path d="M0,-17C9,-8 10,12 0,15C-10,12 -9,-8 0,-17Z" fill="#FFF0CF" stroke="#C98A3C" stroke-width="1.6" transform="translate(16 -8) rotate(34)"/></g>');
piece('bun', `<g transform="scale(.2)">${bunTop()}</g>`);
piece('beef', `<g transform="scale(.2 .34)">${patty(41)}</g>`);
piece('cheese', '<path d="M-120,10L10,-70L124,-6L-6,82Z" fill="#D98306"/><path d="M-120,-4L10,-84L124,-20L-6,68Z" fill="url(#cheese)"/><path d="M-84,-6L10,-62" stroke="#FFF3BF" stroke-width="9" stroke-linecap="round"/>');
piece('tomato', `<circle r="116" fill="#B9240E"/><circle r="110" fill="#F0573A"/><circle r="92" fill="#E23F22"/>${[0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a})"><path d="M0,-22C30,-34 34,-78 0,-80C-34,-78 -30,-34 0,-22Z" fill="#FF8D6B"/><ellipse cx="-9" cy="-56" rx="5" ry="8" fill="#FFD98A"/><ellipse cx="9" cy="-50" rx="5" ry="8" fill="#FFD98A"/></g>`).join('')}`);
piece('onion', '<ellipse rx="112" ry="88" fill="none" stroke="#A95A9B" stroke-width="22"/><ellipse rx="110" ry="86" fill="none" stroke="#FBEFF8" stroke-width="13"/><ellipse rx="72" ry="54" fill="none" stroke="#C485B8" stroke-width="16"/><ellipse rx="71" ry="53" fill="none" stroke="#FFF" stroke-width="9"/>');
seed = 63;
piece('leaf', `<path d="${smooth(Array.from({ length: 26 }, (_, i) => { const t = (i / 26) * Math.PI * 2; const r = i % 2 ? 128 : 100; return [Math.cos(t) * r * 0.78 + rnd(-6, 6), Math.sin(t) * r + rnd(-6, 6)]; }))}" fill="url(#leafB)" stroke="#5E9E2A" stroke-width="5"/><path d="M0,112C-6,40 6,-30 0,-92M0,50L-48,14M0,50L46,10M0,0L-46,-38M0,0L44,-42" fill="none" stroke="#5E9E2A" stroke-width="7" stroke-linecap="round"/>`);
piece('drop', '<path d="M0,-110C36,-40 78,0 78,46A78,78 0 0 1 -78,46C-78,0 -36,-40 0,-110Z" fill="url(#sauce)"/><path d="M42,30C50,52 40,78 20,88" fill="none" stroke="#FFF4E2" stroke-width="12" stroke-linecap="round"/>');
