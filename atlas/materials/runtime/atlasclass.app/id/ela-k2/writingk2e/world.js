// The figure: one scene per idea along +x, the camera flying between them page by page. A piece of writing is built
// from paper strips (one sentence each) and word blocks, laid on a ruled page or stacked in order. Colour code: red is
// what is being written now or what holds the piece together (the opinion, the linking word, the topic, the step,
// the added details); blue is the ending that closes it. Every sentence and count comes from model.js.
import * as THREE from 'three';
import { block, card, link, pop, paint, face, wordW, V } from '../k2e.js';
import { part, box, cyl, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, opinion: 40, linking: 80, inform: 120, narrate: 160, revise: 200 };

const out = c => 1 - M.smooth(0.94, 0.995, M.U(c));    // what was added shrinks away at the end of a run
const stripW = s => 0.12 * s.length + 0.7;              // a sentence strip as wide as its sentence

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
  // a sentence strip: a paper card with the sentence on it; update moves it
  const strip = (g, s, pal = 'paper', w = stripW(s)) => { const m = card(g, w, 0.72, [0, 0, 0], { pal, tone: 'mid', name: `“${s}”`, d: 0.12 }); m.userData.home = null; labels.push({ cls: 'word', html: s, at: face(m, 0.08) }); return m; };

  // ---------- opener: three sentences written onto a ruled page ----------
  {
    const ox = ST.open, g = asm('page0', root, { title: "Satu halaman tulisan", sub: "satu kalimat demi satu kalimat" });
    card(g, 7.4, 5, [ox, 0, -0.12], { pal: 'paper', tone: 'mid', name: "Halamannya" });
    const ys = M.PAGE0.map((_, i) => 1.3 - i * 1.3);
    lines(g, ys.flatMap(y => [ox - 3.3, y - 0.42, -0.05, ox + 3.3, y - 0.42, -0.05]), COLOR.lo);
    const wg = asm('write0', root, { title: "Kalimat yang sedang ditulis", sub: "dimulai dengan huruf kapital dan diakhiri dengan tanda baca" });
    const ss = M.PAGE0.map((s, i) => strip(i ? g : wg, s));
    ups.push(c => {
      const n = M.s0(c), k = M.drop0(c), o = out(c);
      ss.forEach((m, i) => { const on = i < n - 1 ? 1 : i === n - 1 ? k : 0; m.position.set(ox - 3.1 + stripW(M.PAGE0[i]) / 2, ys[i] + 1.4 * (1 - on), 0); pop(m, on > 0.01 ? o : 0); paint(m, i === n - 1 && o > 0.5 ? 'red' : 'paper'); });
    });
  }

  // ---------- an opinion: say what you think, give reasons, end it ----------
  {
    const ox = ST.opinion, keys = ['opinion1', 'reason1a', 'reason1b', 'ending1'];
    const subs = ["apa yang kamu pikirkan", "mengapa kamu memikirkannya", "alasan lain mengapa", "katakan lagi pendapatmu"];
    const ss = M.OPIN1.map(([role, s], i) => { const g = asm(keys[i], root, { title: `${role}`, sub: subs[i] }); mark(role, V(ox - 4.1, 1.8 - i * 1.2, 0), 'cap'); return strip(g, s, i === 0 ? 'red' : i === 3 ? 'blue' : 'paper', 5.4); });
    ups.push(c => { const n = M.o1(c), k = M.drop1(c), o = out(c); ss.forEach((m, i) => { const on = i < n - 1 ? 1 : i === n - 1 ? k : 0; m.position.set(ox + 0.4, 1.8 - i * 1.2 + 1.2 * (1 - on), 0); pop(m, on > 0.01 ? o : 0); }); });
  }

  // ---------- linking words: because, also ----------
  {
    const ox = ST.linking;
    M.LINK2.forEach(([a, w, b], r) => {
      const y = 1.2 - r * 2.4, g = asm(`chunks2${r}`, root, { title: `${a} … ${b}`, sub: "dua bagian dari satu gagasan" });
      const lw = wordW(w) + 0.2, wa = stripW(a), wb = stripW(b);
      const A = strip(g, a, 'paper', wa), B = strip(g, b, 'paper', wb);
      const lg = asm(`link2${r}`, root, { title: `Kata penghubung “${w}”`, sub: w === 'because' ? "menyambung sebuah pendapat dengan alasannya" : "menambah alasan lain" });
      const L = block(lg, w, { pal: 'red', name: `Kata penghubung “${w}”` }); L.userData.home = null; labels.push({ cls: 'word', html: w, at: face(L) });
      ups.push(c => {
        const n = M.l2(c), k = r < n - 1 ? 1 : r === n - 1 ? M.drop2(c) : 0, o = out(c), gap = 0.2 + (lw + 0.2) * k;
        const total = wa + wb + gap, s = ox - total / 2;
        A.position.set(s + wa / 2, y, 0); B.position.set(s + wa + gap + wb / 2, y, 0);
        L.position.set(s + wa + gap / 2, y + 1.3 * (1 - k), 0); pop(L, k > 0.01 ? o : 0);
      });
    });
  }

  // ---------- writing to teach: a topic, three facts, an ending ----------
  {
    const ox = ST.inform;
    const tg = asm('topic3', root, { title: `Topiknya: ${M.TOPIC3.toLowerCase()}`, sub: "apa yang diajarkan tulisan itu" });
    const T = card(tg, 2, 1.3, [ox - 3.9, 0, 0], { pal: 'red', tone: 'mid', name: "Topiknya" });
    labels.push({ cls: 'word big', html: M.TOPIC3, at: face(T, 0.06) });
    const fg = asm('facts3', root, { title: "Tulisannya", sub: "sebuah kalimat topik, fakta-fakta, dan penutup" });
    const eg = asm('ending3', root, { title: "Penutup", sub: "mengakhiri tulisan" });
    const ss = M.INFO3.map(([role, s], i) => { mark(role, V(ox - 2.3, 2.2 - i * 1.1, 0), 'cap'); return strip(i === M.INFO3.length - 1 ? eg : fg, s, i === M.INFO3.length - 1 ? 'blue' : 'paper', 5.2); });
    ups.push(c => { const n = M.i3(c), o = out(c); ss.forEach((m, i) => { m.position.set(ox + 0.9, 2.2 - i * 1.1, 0); pop(m, i < n ? o : 0); }); });
  }

  // ---------- telling a story: four steps, in order ----------
  {
    const ox = ST.narrate, xs = [0, 1, 2, 3].map(i => ox + (i - 1.5) * 3);
    M.STORY4.forEach(([w, s], i) => {
      const x = xs[i], g = asm(`panel4${i}`, root, { title: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, sub: `langkah ${i + 1} dari ${M.STORY4.length}` });
      card(g, 2.7, 2.4, [x, 0, -0.1], { pal: 'paper', tone: 'mid', name: `Langkah ${i + 1}` });
      if (i === 0 || i === 2) { [-0.5, 0.5].forEach(d => part(g, new THREE.TorusGeometry(0.35, 0.05, 8, 32), { pal: 'ink', tone: 'mid', name: "Roda", pos: [x + d, -0.5, 0.1] })); part(g, box(1.1, 0.08, 0.08, 0.02), { pal: 'red', tone: 'mid', name: "Rangka sepeda", pos: [x, -0.15, 0.1] }); part(g, box(0.08, 0.5, 0.08, 0.02), { pal: 'red', tone: 'mid', name: "Rangka sepeda", pos: [x - 0.1, -0.35, 0.1] }); }
      if (i === 1) part(g, new THREE.SphereGeometry(0.55, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'red', tone: 'mid', name: "Helm", pos: [x, -0.5, 0.1] });
      if (i === 2) { part(g, cyl(0.08, 0.9, 10), { pal: 'dark', tone: 'mid', name: "Pohon", pos: [x + 0.85, -0.3, 0] }); part(g, new THREE.SphereGeometry(0.42, 18, 12), { pal: 'base', tone: 'mid', name: "Pohon", pos: [x + 0.85, 0.4, 0] }); }
      if (i === 3) { part(g, box(1.1, 0.8, 0.5, 0.02), { pal: 'base', tone: 'mid', name: "Rumah", pos: [x, -0.45, 0.1] }); part(g, new THREE.ConeGeometry(0.85, 0.6, 4).rotateY(Math.PI / 4), { pal: 'dark', tone: 'mid', name: "Atap", pos: [x, 0.25, 0.1] }); }
      mark(w, V(x, 1.5, 0), 'cap'); mark(s, V(x, -1.6, 0), 'word');
    });
    const lg = asm('order4', root, { title: "Berurutan", sub: "first, next, then, last (pertama, lalu, kemudian, terakhir)" });
    [0, 1, 2].forEach(i => link(lg, V(xs[i] + 1.4, 0, 0.1), V(xs[i + 1] - 1.4, 0, 0.1), { name: "Lalu" }));
    const rg = asm('now4', root, { title: "Langkah yang sedang kita ceritakan", sub: "setiap langkah dimulai dengan sebuah kata waktu" });
    const frame = card(rg, 2.95, 2.65, [0, 0, -0.16], { pal: 'red', tone: 'hi', name: "Langkah sekarang", d: 0.04 }); frame.userData.home = null;
    ups.push(c => { const n = M.s4(c); frame.visible = n > 0 && out(c) > 0.5; if (frame.visible) frame.position.set(xs[n - 1], 0, -0.16); });
  }

  // ---------- making it better: details slide into the sentence ----------
  {
    const ox = ST.revise;
    const g = asm('draft5', root, { title: "Percobaan pertama", sub: M.BEFORE5.join(' ') });
    const ag = asm('added5', root, { title: "Rincian yang ditambahkan", sub: M.ADDED5.map(i => M.AFTER5[i]).join(', ') });
    const bs = M.AFTER5.map((w, i) => { const added = M.ADDED5.includes(i), m = block(added ? ag : g, w, { pal: added ? 'red' : 'paper', name: `Kata “${w}”` }); m.userData.home = null; return m; });
    bs.forEach((m, i) => labels.push({ cls: 'word', html: '', at: face(m), text: () => (i === 5 && M.grow5(now) < 0.5 ? 'dog.' : M.AFTER5[i]) }));
    const layout = ws => { const W = ws.reduce((s, w) => s + wordW(w) + 0.12, -0.12); let x = -W / 2; return ws.map(w => { const c = x + wordW(w) / 2; x += wordW(w) + 0.12; return c; }); };
    const before = layout(M.BEFORE5), after = layout(M.AFTER5);
    mark("percobaan pertama", () => M.grow5(now) < 0.5 ? V(ox, 1.85, 0) : null, 'cap'); mark("dengan rincian", () => M.grow5(now) >= 0.5 ? V(ox, -1.45, 0) : null, 'cap');
    ups.push(c => {
      const k = M.grow5(c);
      bs.forEach((m, i) => {
        const kept = M.KEPT5.indexOf(i), bx = kept >= 0 ? before[kept] : after[i];
        m.position.set(ox + (bx * (1 - k) + after[i] * k), 1.0 - 1.6 * k, 0);
        pop(m, kept >= 0 ? 1 : M.smooth(0.5, 1, k));
      });
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
