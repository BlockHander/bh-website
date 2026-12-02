// The figure: one scene per idea, spread along +x, the camera flying between them page by page. An essay's facts and
// a story's events are paper tiles and blocks; a narrator is a pawn; time runs along rails. Colour code: red is what
// the page is about (the topic, the support being added, the narrator, the moment slowed down, the flashback's
// bridge); blue the second thing (facts in their sections, the past). Every moving thing runs on loops whose periods
// divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { slab, pawn, block, place, mover, mark, live, arcAt, smooth, red, blue, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { organize: 0, support: 30, sequence: 60, pacing: 90, shift: 120 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 7.1: facts sorted into the essay's sections ----------
  {
    const X = ST.organize, xs = i => X - 5.6 + 5.6 * i, base = -3.4;
    const tg = asm('topic', root, { title: "Topik", sub: M.TOPIC });
    slab(tg, 16, 1, 1.6, [X, 4.4, 0], { pal: 'red', name: M.TOPIC });
    const sg = asm('sections', root, { title: "Bahagian", sub: "satu untuk setiap bahagian topik" });
    M.SECTIONS.forEach((sct, i) => slab(sg, 5, 0.3, 2, [xs(i), base, 0], { pal: 'base', name: sct }));
    const fg = asm('facts', root, { title: "Fakta", sub: "masing-masing diletakkan di tempat yang sepatutnya" });
    const tiles = M.FACTS.map(f => mover(fg, 4.6, { pal: 'blue', name: f.text, h: 0.6, d: 0.3 }));
    const dest = i => { const f = M.FACTS[i], k = M.FACTS.slice(0, i).filter(x => x.sec === f.sec).length; return V(xs(f.sec), base + 0.5 + 0.7 * k, 0); };
    let u = 0;
    labels.push(mark(ink(M.TOPIC), () => V(X, 4.4, 0.9), 'mark'), ...M.SECTIONS.map((sct, i) => mark(sct, () => V(xs(i), base - 0.6, 1.2), 'mark')),
      ...M.FACTS.map((f, i) => live(() => tiles[i].visible ? tiles[i].position.clone().add(V(0, 0, 0.3)) : null, () => ink(f.text), 'mark')));
    ups.push(s => { u = M.U(s, 'organize'); M.FACTS.forEach((f, i) => { const r = M.sortU(u, i); tiles[i].visible = r > 0.01; arcAt(V(X, 3.2, 0.4), dest(i), 1, 1, r, tiles[i].position); }); });
  }

  // ---------- 7.2 developing the topic: five kinds of support, added one by one ----------
  {
    const X = ST.support, C = V(X, 0, 0), R = 5;
    const tg = asm('subject', root, { title: "Topik", sub: M.TOPIC });
    slab(tg, 4, 1.4, 1.4, C.toArray(), { pal: 'paper', name: M.TOPIC });
    const kg = asm('kinds', root, { title: "Jenis sokongan", sub: M.SUPPORT.map(k => k.kind).join(', ') });
    const at = i => { const a = Math.PI / 2 - i * 2 * Math.PI / 5; return V(X + R * Math.cos(a), 0.9 * R * Math.sin(a), 0); };
    const geos = [new THREE.BoxGeometry(1, 1, 1), new THREE.CylinderGeometry(0.55, 0.55, 1, 24), new THREE.SphereGeometry(0.6, 24, 16), new THREE.ConeGeometry(0.6, 1.1, 24), new THREE.TorusGeometry(0.45, 0.18, 12, 32)];
    M.SUPPORT.forEach((k, i) => part(kg, geos[i], { pal: 'blue', tone: 'mid', name: k.kind, pos: at(i).toArray() }));
    const ag = asm('adding', root, { title: "Sokongan yang sedang ditambah", sub: "setiap jenis mengembangkan topik dengan cara yang berbeza" });
    const hot = M.SUPPORT.map((k, i) => { const m = part(ag, geos[i], { pal: 'red', tone: 'hi', name: k.kind }); m.userData.home = null; return m; });
    const links = M.SUPPORT.map(() => rod(kg, { pal: 'dark', r: 0.04, name: "Satu pautan kepada topik" }));
    let k = 0;
    labels.push(mark(M.TOPIC, () => V(X, 0, 0.9), 'mark'), ...M.SUPPORT.map((s, i) => live(() => at(i).add(V(0, -1.1, 0.6)), () => i === k ? red(s.kind) : s.kind, 'mark')),
      live(() => V(X, -5.8, 0.4), () => `${M.SUPPORT[k].kind}: ${M.SUPPORT[k].ex}`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'support'); k = M.supportAt(u); const f = smooth(0.03, 0.9, u) * 5 - k;
      hot.forEach((m, i) => { m.visible = i === k; if (i === k) { const p = at(i).lerp(C, 0.55 * Math.sin(Math.PI * smooth(0, 0.9, f))); m.position.copy(p); m.position.z = 0.6; } });
      links.forEach((m, i) => { const g = i < k || (i === k && f > 0.5) ? 1 : 0; setRod(m, at(i), at(i).lerp(C, 0.62 * g + 0.001)); });
    });
  }

  // ---------- 7.3 a narrative: a narrator, and events in order along a line ----------
  {
    const X = ST.sequence, xs = i => X - 6 + 3 * i, base = -2;
    const tg = asm('line', root, { title: "Susunan cerita", sub: "peristiwa mengikut turutan ia berlaku" });
    slab(tg, 16, 0.2, 1.2, [X, base - 0.1, 0], { pal: 'base', tone: 'lo', name: "Urutan peristiwa" });
    const eg = asm('events', root, { title: "Peristiwa", sub: "masing-masing membawa kepada yang seterusnya" });
    const blocks = M.STORY.map(t => block(eg, 'paper', t));
    const ng = asm('narrator', root, { title: "Pencerita", sub: M.NARRATOR });
    pawn(ng, { pal: 'red', name: "Maya, pencerita", pos: [X - 8.6, base, 0], s: 2.2, tone: 'hi' });
    let f = 0;
    labels.push(mark("Maya (“I”)", () => V(X - 8.6, base - 0.6, 0.6), 'mark'),
      ...M.STORY.map((t, i) => live(() => f > i + 0.4 ? V(xs(i), base + 1.2 + 0.8 * (i % 2 ? 2.4 : 0) + 1.6, 0.3) : null, () => `${i + 1}. ${t}`, 'mark')));
    ups.push(s => {
      f = M.seqAt(M.U(s, 'sequence'));
      blocks.forEach((m, i) => { const g = smooth(i, i + 0.6, f); m.visible = g > 0.01; place(m, xs(i) - 1.2, xs(i) + 1.2, base, base + 1.4 * g + 0.01, -0.5, 0.5); });
    });
  }

  // ---------- 7.4 pacing: the door scene stretched wide, the rest squeezed ----------
  {
    const X = ST.pacing, W = 16, base = -1.4;
    const eg = asm('summarized', root, { title: "Peristiwa yang diringkaskan", sub: "diceritakan dengan cepat, dalam satu atau dua ayat" });
    const bl = M.STORY.slice(0, 4).map(t => block(eg, 'paper', t));
    const kg = asm('moment', root, { title: "Saat penting", sub: "diperlahankan dengan butiran, dialog dan perasaan" });
    const key = block(kg, 'red', M.STORY[4]);
    let p = 0;
    const widths = () => { const w = M.EVEN.map((e, i) => e + (M.PACED[i] - e) * p), tot = w.reduce((a, b) => a + b); return w.map(x => x * W / tot); };
    const edges = () => { const w = widths(); let x = X - W / 2; return w.map(d => { const a = x; x += d; return [a, x]; }); };
    labels.push(...M.SLOW.map((t, i) => live(() => p > 0.6 ? V(edges()[4][0] + 0.6 + (edges()[4][1] - edges()[4][0] - 1.2) * (i + 0.5) / M.SLOW.length, base + 3.4 + 0.7 * (i % 2), 0.5) : null, () => red(t), 'mark')),
      live(() => V(X, base - 1.3, 0.5), () => p > 0.6 ? "saat penting mendapat ruang paling banyak" : "setiap peristiwa sama panjang", 'mark'));
    ups.push(s => {
      p = M.paceU(M.U(s, 'pacing'));
      const e = edges();
      [...bl, key].forEach((m, i) => { const h = i === 4 ? 1.4 + 1.6 * p : 1.4; place(m, e[i][0] + 0.06, e[i][1] - 0.06, base, base + h, -0.6, 0.6); });
    });
  }

  // ---------- 7.5 shifts in time: the story drops into the past and comes back ----------
  {
    const X = ST.shift, yNow = 2.4, yPast = -2.4, xs = [-6, 0, 6].map(d => X + d);
    const ng = asm('now', root, { title: "Sekarang", sub: "masa kini cerita: anjing yang hilang" });
    slab(ng, 16, 0.25, 2, [X, yNow - 0.15, 0], { pal: 'paper', name: "Masa kini" });
    const pg = asm('past', root, { title: "Masa lalu", sub: "imbas kembali: Maya pada usia tujuh tahun" });
    slab(pg, 7, 0.25, 2, [X, yPast - 0.15, 0], { pal: 'blue', name: "Masa lalu" });
    const bg = asm('bridges', root, { title: "Peralihan", sub: "perkataan yang menandakan lompatan dalam masa" });
    const down = rod(bg, { pal: 'red', r: 0.1, name: "Four years earlier" }), up = rod(bg, { pal: 'red', r: 0.1, name: "Now," });
    setRod(down, V(xs[0] + 2.2, yNow, 0), V(xs[1] - 2.2, yPast, 0)); setRod(up, V(xs[1] + 2.2, yPast, 0), V(xs[2] - 2.2, yNow, 0));
    const rg = asm('reader', root, { title: "Pembaca", sub: "mengikuti cerita melalui masa" });
    const me = part(rg, new THREE.SphereGeometry(0.4, 24, 16), { pal: 'red', tone: 'hi', name: "Di mana cerita itu berada" }); me.userData.home = null;
    let f = 0;
    labels.push(...M.SHIFTS.map((sh, i) => mark(`“${sh.words}”`, () => V(xs[i], (sh.when === 'now' ? yNow : yPast) + 1.2, 0.4), 'mark')),
      mark('now', () => V(X - 9, yNow, 0), 'mark'), mark(blue("masa lalu"), () => V(X - 4.6, yPast, 0), 'mark'),
      mark(red("“Four years earlier,”"), () => V((xs[0] + xs[1]) / 2 - 1.2, 0, 0.4), 'mark'), mark(red('“Now,”'), () => V((xs[1] + xs[2]) / 2 + 1, 0, 0.4), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'shift'); f = M.shiftU(u);
      me.scale.setScalar(Math.max(smooth(0, 0.04, u) * (1 - smooth(0.88, 0.97, u)), 0.01));   // in at the start, out at the end
      const i = Math.min(2, Math.floor(f)), t = f - i, y = sh => sh.when === 'now' ? yNow : yPast;
      const A = V(xs[i] - 2, y(M.SHIFTS[i]) + 0.5, 0), B = i < 2 ? V(xs[i + 1] - 2, y(M.SHIFTS[i + 1]) + 0.5, 0) : V(xs[2] + 2, yNow + 0.5, 0);
      me.position.lerpVectors(A, B, smooth(0.1, 0.9, t));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
