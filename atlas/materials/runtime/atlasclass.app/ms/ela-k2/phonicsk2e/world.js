// The figure: one scene per idea along +x, the camera flying between them page by page. Letters are paper tiles
// standing on the page; sound boxes are cards with one square per sound. Colour code: red is the sound being said
// or the letters doing the work (the vowel that changes, the two letters that make one sound, the vowel that says
// its name); blue what is done or steady (sounds already said, letters that make one sound together). Every letter
// and count comes from model.js.
import * as THREE from 'three';
import { tile, tiles, block, soundBoxes, chip, stroke, setStroke, pop, paint, face, T, V } from '../k2e.js';
import { part } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, vowels: 40, digraphs: 80, silente: 120, teams: 160, parts: 200 };

const out = c => 1 - M.smooth(0.94, 0.995, M.U(c));    // what was added shrinks away at the end of a run
const G = 0.08;                                          // the gap between tiles in a word

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  // loose letter tiles that update moves: one per letter, each labelled
  const loose = (g, letters, nm = l => `Huruf ${l}`) => letters.map(l => { const m = tile(g, { name: nm(l) }); m.userData.home = null; labels.push({ cls: 'let', html: l, at: face(m) }); return m; });

  // ---------- opener: c, a, t said one at a time, then pushed together into cat ----------
  {
    const ox = ST.open, g = asm('sounds0', root, { title: "Tiga bunyi", sub: '/k/ /a/ /t/, said one at a time' });
    const ts = loose(g, M.BLEND0);
    const wg = asm('word0', root, { title: "Perkataan cat", sub: "tiga bunyi digabungkan" });
    const w = block(wg, 'cat', { pal: 'red', name: "Perkataan cat", h: 0.8 }); w.userData.home = null;
    labels.push({ cls: 'word big', html: 'cat', at: face(w) });
    ups.push(c => {
      const n = M.said0(c), k = M.join0(c), o = out(c);
      ts.forEach((m, i) => {
        m.position.set(ox + (i - 1) * (T + G) * (1 + 2.2 * (1 - k)), 0.9, 0);
        paint(m, k > 0.5 ? 'blue' : n === i + 1 ? 'red' : n > i ? 'blue' : 'paper');
      });
      pop(w, k > 0.95 ? o : 0); w.position.set(ox, -0.8, 0);
    });
    mark('blend', () => M.join0(now) > 0.2 && M.join0(now) < 0.95 ? V(ox, 1.8, 0) : null, 'cap');
  }

  // ---------- short vowels: b _ g with each vowel in the middle ----------
  {
    const ox = ST.vowels;
    const fg = asm('frame1', root, { title: "b _ g", sub: "huruf pertama dan huruf terakhir yang sama" });
    const sg = asm('slot1', root, { title: "Vokal di tengah", sub: "tukar vokal, dan perkataan pun berubah" });
    const xs = [-1, 0, 1].map(i => ox - 1.6 + i * (T + G));
    [0, 2].forEach((j, i) => { const m = tile(fg, { name: `Huruf ${M.FRAME1[i]}`, pos: [xs[j], 1.5, 0] }); labels.push({ cls: 'let', html: M.FRAME1[i], at: face(m) }); });
    const slot = tile(sg, { pal: 'red', name: "Vokal", pos: [xs[1], 1.5, 0] });
    labels.push({ cls: 'let', html: '', at: face(slot), text: () => M.VOWELS[Math.max(M.v1(now), 1) - 1] });
    const vg = asm('vowels1', root, { title: "Lima vokal", sub: "a, e, i, o, u: setiap satu ada bunyi pendek" });
    const vs = M.VOWELS.map((v, i) => { const m = tile(vg, { name: `Vokal ${v}`, pos: [ox - 1.6 + (i - 2) * (T + G), -0.3, 0] }); labels.push({ cls: 'let', html: v, at: face(m) }); return m; });
    mark('vowels', V(ox - 1.6, -1.15, 0), 'cap');
    const lg = asm('words1', root, { title: "Lima perkataan", sub: M.WORDS1.join(', ') });
    const ws = M.WORDS1.map((w, i) => { const m = block(lg, w, { name: `Perkataan ${w}`, pos: [ox + 2.6, 2.0 - i * 0.85, 0] }); m.userData.home = null; labels.push({ cls: 'word', html: w, at: face(m) }); return m; });
    ups.push(c => {
      const n = M.v1(c), o = out(c);
      vs.forEach((m, i) => paint(m, n === i + 1 && o > 0.5 ? 'red' : 'paper'));
      ws.forEach((m, i) => pop(m, n > i ? o : 0));
    });
  }

  // ---------- digraphs: sh, ch, ck are two letters and one sound ----------
  {
    const ox = ST.digraphs;
    const rows = M.DIG2.map(({ w, pieces }, r) => {
      const y = 2.4 - r * 2.4, d = pieces.findIndex(p => p.length > 1);
      const g = asm(`dig2${r}`, root, { title: `Perkataan ${w}`, sub: `${w.length} huruf, ${pieces.length} bunyi: ${pieces[d]} ialah satu bunyi` });
      const L = tiles(g, pieces, V(ox, y + 0.5, 0), { pal: i => i === d ? 'blue' : 'paper' }); labels.push(...L.labels);
      const B = soundBoxes(g, V(ox, y - 0.5, 0), pieces.length, { cell: 0.9, name: `Kotak bunyi untuk ${w}` });
      const cg = asm(`chips2${r}`, root, { title: `Bunyi dalam ${w}`, sub: `${pieces.length} cip` });
      const cs = pieces.map(p => chip(cg, { r: 0.24, name: `Bunyi ${p}` }));
      mark(`${w.length} letters`, V(ox + 2.6, y + 0.5, 0), 'cap');
      mark(`${pieces.length} sounds`, () => M.push2(now) >= M.DIG2.slice(0, r + 1).reduce((s, x) => s + x.pieces.length, 0) && out(now) > 0.5 ? V(ox + 2.6, y - 0.5, 0) : null, 'cap');
      return { L, B, cs, y, d };
    });
    ups.push(c => {
      const n = M.push2(c), [wr, k] = M.which2(Math.max(n, 1)), o = out(c);
      rows.forEach(({ L, B, cs, y, d }, r) => cs.forEach((m, i) => {
        const done = n > 0 && (r < wr || (r === wr && i <= k)), cur = n > 0 && r === wr && i === k;
        m.position.copy(B.cell(i)); pop(m, done ? o : 0); paint(m, cur ? 'red' : 'blue');
        paint(L.tiles[i], cur && o > 0.5 ? 'red' : i === d ? 'blue' : 'paper');
      }));
    });
  }

  // ---------- silent e: cap becomes cape, and the a says its name ----------
  {
    const ox = ST.silente;
    const rows = M.PAIRS3.map(([short, long], r) => {
      const y = 2.2 - r * 1.45, x0 = ox - 2.4;
      const g = asm(`word3${r}`, root, { title: `${short} → ${long}`, sub: `dengan e di hujung, ${short[1]} menyebut namanya` });
      const ts = short.split('').map((l, i) => { const m = tile(g, { name: `Huruf ${l}`, pos: [x0 + i * (T + G), y, 0] }); m.userData.home = null; labels.push({ cls: 'let', html: l, at: face(m) }); return m; });
      const eg = asm(`e3${r}`, root, { title: "e yang senyap", sub: "anda tidak mendengarnya, tetapi ia mengubah vokal" });
      const e = tile(eg, { pal: 'red', name: "e yang senyap" }); e.userData.home = null;
      labels.push({ cls: 'let', html: 'e', at: face(e) });
      const A = V(x0 + 3 * (T + G), y + 0.45, 0.12), B = V(x0 + (T + G), y + 0.45, 0.12);
      const arc = part(eg, new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A, V((A.x + B.x) / 2, y + 1.0, 0.12), B), 24, 0.035, 8), { pal: 'red', tone: 'hi', name: "Huruf e mencapai ke belakang kepada vokal" });
      arc.userData.home = null;
      mark(long, () => M.e3(now) > r && M.drop3(now) > 0.4 || M.e3(now) > r + 1 ? (out(now) > 0.5 ? V(ox + 2.4, y, 0) : null) : null, 'word big');
      return { ts, e, arc, y, x0 };
    });
    ups.push(c => {
      const n = M.e3(c), k = M.smooth(0, 0.4, M.drop3(c)), o = out(c);
      rows.forEach(({ ts, e, arc, y, x0 }, r) => {
        const on = r < n - 1 ? 1 : r === n - 1 ? k : 0;
        e.visible = on > 0.01 && o > 0.5; e.position.set(x0 + 3 * (T + G), y + (1 - on) * 1.6, 0);
        arc.visible = on > 0.95 && o > 0.5;
        paint(ts[1], on > 0.95 && o > 0.5 ? 'red' : 'paper');
      });
    });
  }

  // ---------- vowel teams: ai, ee, oa come together and make one long sound ----------
  {
    const ox = ST.teams;
    const rows = M.TEAMS4.map((T4, r) => {
      const y = 1.9 - r * 1.9, letters = T4.w.split(''), at = T4.w.indexOf(T4.team);
      const g = asm(`team4${r}`, root, { title: `Perkataan ${T4.w}`, sub: `${T4.team} ialah pasukan vokal: ia menyebut ${T4.says} panjang` });
      const ts = letters.map((l, i) => { const m = tile(g, { name: i === at || i === at + 1 ? `${l}, sebahagian daripada pasukan ${T4.team}` : `Huruf ${l}` }); m.userData.home = null; labels.push({ cls: 'let', html: l, at: face(m) }); return m; });
      const u = stroke(g, { r: 0.05, pal: 'red', name: `Pasukan ${T4.team}` });
      mark(`long ${T4.says}`, () => M.t4(now) > r + 1 || (M.t4(now) === r + 1 && M.join4(now) > 0.9) ? (out(now) > 0.5 ? V(ox + 2.7, y, 0) : null) : null, "word big red");
      return { ts, u, y, at };
    });
    ups.push(c => {
      const n = M.t4(c), k = M.join4(c), o = out(c);
      rows.forEach(({ ts, u, y, at }, r) => {
        // the two vowels stand apart, then close up into one team; the other letters keep their step
        const j = (r < n - 1 ? 1 : r === n - 1 ? k : 0) * (o > 0.5 ? 1 : 0), x0 = ox - 0.4 - 1.5 * (T + G);
        ts.forEach((m, i) => { m.position.set(x0 + i * (T + G) + (i > at ? 0.6 * (1 - j) : 0), y, 0); paint(m, (i === at || i === at + 1) && j > 0.95 ? 'red' : 'paper'); });
        u.visible = j > 0.95; if (u.visible) setStroke(u, V(ts[at].position.x - T * 0.45, y - 0.55, 0.1), V(ts[at + 1].position.x + T * 0.45, y - 0.55, 0.1));
      });
    });
  }

  // ---------- long words in parts: split between the two middle consonants; one vowel in each part ----------
  {
    const ox = ST.parts;
    const rows = M.WORDS5.map((parts, r) => {
      const y = 1.9 - r * 1.9, w = parts.join(''), letters = w.split(''), cut = parts[0].length;
      const g = asm(`long5${r}`, root, { title: `Perkataan ${w}`, sub: `${parts.join(' · ')}: ${parts.length} bahagian, satu vokal dalam setiap bahagian` });
      const ts = letters.map(l => { const m = tile(g, { name: M.isVowel(l) ? `Vokal ${l}` : `Huruf ${l}` }); m.userData.home = null; labels.push({ cls: 'let', html: l, at: face(m) }); return m; });
      mark(`${parts.length} parts`, () => (M.s5(now) > r + 1 || (M.s5(now) === r + 1 && M.split5(now) > 0.9)) && out(now) > 0.5 ? V(ox + 3.6, y, 0) : null, 'cap');
      return { ts, y, cut, letters };
    });
    ups.push(c => {
      const n = M.s5(c), k = M.split5(c), o = out(c);
      rows.forEach(({ ts, y, cut, letters }, r) => {
        const j = (r < n - 1 ? 1 : r === n - 1 ? k : 0) * (o > 0.5 ? 1 : 0), gap = 0.7 * j, x0 = ox - 0.5 - (letters.length - 1) / 2 * (T + G) - gap / 2;
        ts.forEach((m, i) => { m.position.set(x0 + i * (T + G) + (i >= cut ? gap : 0), y, 0); paint(m, M.isVowel(letters[i]) && j > 0.9 ? 'red' : 'paper'); });
      });
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
