// The figure: one scene per idea along +x, the camera flying between them page by page. Words are paper blocks
// standing on the page; sentences are built by sliding them together. Colour code: red is the action word, the part
// being added (the -s, the capital, the end mark, the telling part, the prefix); blue the naming word or part (nouns,
// the naming part, the first word of a compound). Every word and count comes from model.js.
import * as THREE from 'three';
import { block, card, sentence, chip, pop, paint, face, wordW, V } from '../k2e.js';
import { part, box } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, sort: 40, plural: 80, caps: 120, sentences: 160, wordparts: 200 };

const out = c => 1 - M.smooth(0.94, 0.995, M.U(c));    // what was added shrinks away at the end of a run
const stripW = s => 0.15 * s.length + 0.6;              // a phrase block as wide as its words

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  const phrase = (g, s, pal, name = `“${s}”`) => { const m = card(g, stripW(s), 0.7, [0, 0, 0], { pal, tone: 'mid', name, d: 0.2 }); m.userData.home = null; labels.push({ cls: 'word', html: s, at: face(m, 0.12) }); return m; };

  // ---------- opener: The frog jumps. built block by block ----------
  {
    const ox = ST.open, keys = ['the0', 'noun0', 'verb0', 'end0'];
    const subs = ["perkataan kecil yang datang sebelum kata nama", "kata nama: siapa atau apa yang diceritakan oleh ayat itu", "kata kerja: apa yang dilakukan oleh katak itu", "tanda akhir"];
    const pals = ['paper', 'blue', 'red', 'paper'];
    const S = { x: [] }; let x = ox - M.SENT0.reduce((s, [w]) => s + wordW(w) + 0.14, -0.14) / 2;
    const bs = M.SENT0.map(([w], i) => { const g = asm(keys[i], root, { title: `“${w}”`, sub: subs[i] }); const m = block(g, w, { pal: pals[i], h: 0.9 }); m.userData.home = null; labels.push({ cls: 'word big', html: w, at: face(m) }); S.x.push(x + wordW(w) / 2); x += wordW(w) + 0.14; return m; });
    M.SENT0.forEach(([, k], i) => k && mark(k, V(S.x[i], -1.0, 0), 'cap'));
    ups.push(c => { const n = M.b0(c), o = out(c); bs.forEach((m, i) => { const on = i < n ? 1 : 0; m.position.set(S.x[i], 0.2 + 1.2 * (1 - on), 0); pop(m, on ? o : 0); }); });
  }

  // ---------- nouns and verbs: sort the words into two trays ----------
  {
    const ox = ST.sort;
    const ng = asm('nouns1', root, { title: "Kata nama", sub: "seseorang, sesuatu tempat atau sesuatu benda" });
    const vg = asm('verbs1', root, { title: "Kata kerja", sub: "perbuatan: sesuatu yang anda lakukan" });
    part(ng, box(3.6, 3.4, 0.08, 0.04), { pal: 'board', tone: 'lo', name: "Dulang kata nama", pos: [ox - 2.2, -1.1, -0.1] });
    part(vg, box(3.6, 3.4, 0.08, 0.04), { pal: 'board', tone: 'lo', name: "Dulang kata kerja", pos: [ox + 2.2, -1.1, -0.1] });
    mark('nouns', V(ox - 2.2, 0.9, 0), "word blue"); mark('verbs', V(ox + 2.2, 0.9, 0), "word red");
    const wg = asm('words1', root, { title: "Perkataan untuk disusun", sub: M.WORDS1.map(w => w[0]).join(', ') });
    const bs = M.WORDS1.map(([w]) => { const m = block(wg, w); m.userData.home = null; labels.push({ cls: 'word', html: w, at: face(m) }); return m; });
    const start = i => V(ox + (i - 2.5) * 1.35, 2.3, 0);
    const slot = i => { const [, k] = M.WORDS1[i], j = M.WORDS1.slice(0, i).filter(([, q]) => q === k).length; return V(ox + (k === 'noun' ? -2.2 : 2.2), -0.1 - j * 0.95, 0.05); };
    ups.push(c => {
      const n = M.sort1(c), k = M.move1(c), o = out(c);
      bs.forEach((m, i) => { const t = (i < n - 1 ? 1 : i === n - 1 ? k : 0) * (o > 0.5 ? 1 : 0); m.position.lerpVectors(start(i), slot(i), t).y += Math.sin(Math.PI * t) * 0.5; paint(m, t > 0.95 ? (M.WORDS1[i][1] === 'noun' ? 'blue' : 'red') : 'paper'); });
    });
  }

  // ---------- more than one: add -s or -es ----------
  {
    const ox = ST.plural;
    M.PL2.forEach(([w, e], r) => {
      const y = 2.1 - r * 1.4, g = asm(`word2${r}`, root, { title: `${w} → ${w}${e}`, sub: e === 'es' ? `${w} berakhir dengan ${w.slice(-1)}, jadi tambah -es` : "tambah -s" });
      const B = block(g, w, { pos: [ox - 2.6, y, 0] }); labels.push({ cls: 'word big', html: w, at: face(B) });
      const sg = asm(`end2${r}`, root, { title: `Akhiran -${e}`, sub: "ia bermaksud lebih daripada satu" });
      const E2 = block(sg, e, { pal: 'red', name: `Akhiran -${e}` }); E2.userData.home = null; labels.push({ cls: 'word big', html: e, at: face(E2) });
      const one = chip(g, { pal: 'paper', r: 0.2, name: `Satu ${w}` }); one.position.set(ox + 1.0, y, 0);
      const more = [0, 1, 2].map(k => { const m = chip(sg, { pal: 'blue', r: 0.2, name: `${w}${e}` }); m.position.set(ox + 2.2 + k * 0.5, y, 0); return m; });
      mark('one', V(ox + 1.0, 2.85, 0), 'cap'); mark("lebih daripada satu", V(ox + 2.7, 2.85, 0), 'cap');
      const xe = ox - 2.6 + wordW(w) / 2 + 0.06 + wordW(e) / 2;
      ups.push(c => { const n = M.p2(c), on = (r < n - 1 ? 1 : r === n - 1 ? M.drop2(c) : 0) * (out(c) > 0.5 ? 1 : 0); E2.position.set(xe, y + 1.1 * (1 - on), 0); pop(E2, on > 0.01 ? 1 : 0); more.forEach(m => pop(m, on > 0.95 ? 1 : 0)); });
    });
  }

  // ---------- capitals and end marks ----------
  {
    const ox = ST.caps, rows = [M.RAW3.slice(0, 5), M.RAW3.slice(5)];
    const g = asm('sent3', root, { title: "Satu ayat untuk dibetulkan", sub: `${M.FIXED3.join(' ')}${M.END3}` });
    let k = 0; const blocks = [];
    rows.forEach((ws, r) => { const S = sentence(g, M.FIXED3.slice(k, k + ws.length), V(ox - 3.6, 0.8 - r * 1.3, 0), { left: true }); S.blocks.forEach((m, i) => { const j = k + i; blocks.push(m); labels.push({ cls: 'word big', html: '', at: face(m), text: () => (fixedAt(j) ? M.FIXED3[j] : M.RAW3[j]) }); }); k += ws.length; });
    const eg = asm('end3', root, { title: "Tanda akhir", sub: "noktah: ayat ini memberitahu sesuatu" });
    const last = blocks.at(-1), endB = block(eg, M.END3, { pal: 'red', name: "Period" }); endB.userData.home = null; endB.position.set(last.position.x + wordW('zoo') / 2 + 0.12 + wordW('.') / 2, last.position.y, 0);
    labels.push({ cls: 'word big', html: M.END3, at: face(endB) });
    const fixedAt = j => { const n = M.f3(now), i = M.CAPS3.indexOf(j); return out(now) > 0.5 && i >= 0 && i < n; };
    ups.push(c => {
      const n = M.f3(c), o = out(c) > 0.5;
      blocks.forEach((m, j) => { const i = M.CAPS3.indexOf(j); paint(m, o && i >= 0 && i === n - 1 ? 'red' : o && i >= 0 && i < n - 1 ? 'blue' : 'paper'); });
      pop(endB, o && n > M.CAPS3.length ? 1 : 0);
    });
  }

  // ---------- complete sentences: a naming part and a telling part ----------
  {
    const ox = ST.sentences;
    M.SENT4.forEach(([a, b], r) => {
      const y = 1.8 - r * 1.8;
      const ng = asm(`naming4${r}`, root, { title: `Bahagian yang menamakan: ${a}`, sub: "siapa atau apa yang diceritakan oleh ayat itu" });
      const tg = asm(`telling4${r}`, root, { title: `Bahagian yang memberitahu: ${b}`, sub: "apa yang mereka lakukan" });
      const A = phrase(ng, a, 'blue'), B = phrase(tg, b, 'red');
      const wa = stripW(a), wb = stripW(b);
      mark("satu ayat", () => (M.s4(now) > r + 1 || (M.s4(now) === r + 1 && M.join4(now) > 0.95)) && out(now) > 0.5 ? V(ox + 3.6, y, 0) : null, 'cap');
      ups.push(c => {
        const n = M.s4(c), j = (r < n - 1 ? 1 : r === n - 1 ? M.join4(c) : 0) * (out(c) > 0.5 ? 1 : 0), gap = 0.12 + 1.6 * (1 - j), W = wa + wb + gap, x0 = ox - 0.6 - W / 2;
        A.position.set(x0 + wa / 2, y, 0); B.position.set(x0 + wa + gap + wb / 2, y, 0);
      });
    });
    mark("bahagian yang menamakan", V(ox - 3.3, 2.75, 0), 'cap'); mark("bahagian yang memberitahu", V(ox + 1.2, 2.75, 0), 'cap');
  }

  // ---------- word parts: a prefix, or two words, make a new word ----------
  {
    const ox = ST.wordparts;
    M.PARTS5.forEach(([p, w, mean], r) => {
      const y = 2.1 - r * 1.4, pre = M.PREFIX5.includes(p);
      const bg = asm(`base5${r}`, root, { title: `Perkataan ${w}`, sub: pre ? "perkataan yang kita tahu" : "perkataan kedua" });
      const B = block(bg, w, { pos: [ox - 1.6 + wordW(w) / 2, y, 0] }); labels.push({ cls: 'word big', html: w, at: face(B) });
      const pg = asm(`part5${r}`, root, { title: pre ? `Awalan ${p}-` : `Perkataan ${p}`, sub: pre ? `${p}- mengubah makna: ${p}${w} bermaksud ${mean}` : `${p} + ${w} = ${p}${w}, ${mean}` });
      const P = block(pg, p, { pal: pre ? 'red' : 'blue', name: pre ? `Awalan ${p}-` : `Perkataan ${p}` }); P.userData.home = null; labels.push({ cls: 'word big', html: p, at: face(P) });
      mark(mean, () => (M.w5(now) > r + 1 || (M.w5(now) === r + 1 && M.join5(now) > 0.95)) && out(now) > 0.5 ? V(ox + 3.4, y, 0) : null, 'word');
      const xp = ox - 1.6 - 0.06 - wordW(p) / 2;
      ups.push(c => { const n = M.w5(c), j = (r < n - 1 ? 1 : r === n - 1 ? M.join5(c) : 0) * (out(c) > 0.5 ? 1 : 0); P.position.set(xp - 1.8 * (1 - j), y, 0); pop(P, out(c) > 0.5 && n > r ? 1 : 0); });
    });
    mark('means', V(ox + 3.4, 2.85, 0), 'cap');
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
