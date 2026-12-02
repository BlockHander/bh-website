// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Words and word parts
// are paper tiles as wide as their letters; links are arcs or rods. Colour code: red is what the page is about (the
// unknown word, the root, the strongest shade, the relationship being tested); blue the second thing (the clues, the
// prefixes and suffixes, the second pair of an analogy). Every moving thing runs on loops whose periods divide the
// scene's run, so the motion never jumps.
import * as THREE from 'three';
import { V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { tile, mover, mark, live, link, smooth, lerp, red, blue, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { context: 0, build: 30, tree: 60, scale: 90, analogy: 120 };
const wid = w => 0.34 * w.length + 0.8;
const row = (words, x0, gap = 0.25) => { let x = x0; return words.map(w => { const c = x + wid(w) / 2; x += wid(w) + gap; return c; }); };
const rowWidth = (words, gap = 0.25) => words.reduce((a, w) => a + wid(w) + gap, -gap);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 9.1: an unknown word, and the clues around it ----------
  {
    const X = ST.context, C = M.CONTEXT, xs = row(C.words, X - rowWidth(C.words) / 2);
    const sg = asm('sentence', root, { title: "Ayat", sub: C.words.join(' ') });
    const cg = asm('clues', root, { title: "Petunjuk konteks", sub: "perkataan berdekatan yang menerangkan perkataan yang tidak diketahui" });
    const ug = asm('unknown', root, { title: "Perkataan yang tidak diketahui", sub: `“${C.words[C.target]}”` });
    C.words.forEach((w, i) => tile(i === C.target ? ug : C.clues.includes(i) ? cg : sg, wid(w), [xs[i], 0, 0], { pal: i === C.target ? 'red' : C.clues.includes(i) ? 'blue' : 'paper', name: w, h: 1, d: 0.5 }));
    const links = C.clues.map(() => link(cg, "Satu petunjuk kepada makna", { pal: 'blue', r: 0.05 }));
    let u = 0;
    labels.push(...C.words.map((w, i) => mark(ink(w), () => V(xs[i], 0, 0.4), 'mark')),
      live(() => M.meaningU(u) > 0.3 ? V(xs[C.target], 2.6, 0) : null, () => red(`arid = ${C.meaning}`), 'mark'));
    ups.push(s => { u = M.U(s, 'context'); C.clues.forEach((ci, k) => links[k].set(V(xs[ci], 0.6, 0.2), V(xs[C.target] + 0.3 * (k - 1), 0.6, 0.2), 1.6 + 0.3 * k, 0.6, M.clueU(u, k))); });
  }

  // ---------- 9.2 a word built from its parts ----------
  {
    const X = ST.build, maxParts = 3;
    const pg = asm('parts', root, { title: "Bahagian perkataan", sub: "awalan, akar, akhiran: masing-masing membawa satu makna" });
    const parts = Array.from({ length: maxParts }, () => mover(pg, 2.2, { pal: 'blue', name: "Satu bahagian perkataan", h: 1.2, d: 0.6 }));
    const rg = asm('wordroot', root, { title: "Akar", sub: "teras makna perkataan itu" });
    const rt = mover(rg, 2.2, { pal: 'red', name: "Akar", h: 1.25, d: 0.65 });
    let k = 0, p = 0;
    const B = () => M.BUILDS[k], isRoot = i => /^root/.test(B().parts[i]?.[2] ?? '');
    // spread apart, then snapped into one word
    const at = i => { const n = B().parts.length, w = 2.4, gap = lerp(1.6, 0, p); return V(X + (i - (n - 1) / 2) * (w + gap), 0.6, 0); };
    labels.push(...[0, 1, 2].map(i => live(() => i < B().parts.length ? at(i).add(V(0, 0, 0.5)) : null, () => ink(`${B().parts[i][0]}`), 'mark')),
      ...[0, 1, 2].map(i => live(() => i < B().parts.length ? at(i).add(V(0, -1.3, 0.5)) : null, () => `${B().parts[i][2]}: “${B().parts[i][1]}”`, 'mark')),
      live(() => p > 0.6 ? V(X, 2.6, 0) : null, () => `${red(B().word)} = ${B().meaning}`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'build'); k = M.buildAt(u); p = M.snap(u);
      const n = B().parts.length, firstRoot = B().parts.findIndex((_, i) => isRoot(i));
      parts.forEach((m, i) => { m.visible = i < n && i !== firstRoot; if (m.visible) m.position.copy(at(i)); });
      rt.position.copy(at(firstRoot)); rt.position.z = 0.02;
    });
  }

  // ---------- 9.3 one root, a family of words ----------
  {
    const X = ST.tree, C = V(X, -2.6, 0), R = 6;
    const rg = asm('portroot', root, { title: `Akar “${M.ROOT.root}”`, sub: `Latin: ${M.ROOT.means}` });
    tile(rg, 3, C.toArray(), { pal: 'red', name: M.ROOT.root, h: 1.4, d: 0.8 });
    const fg = asm('family', root, { title: "Keluarga perkataan", sub: M.FAMILY.map(f => f.word).join(', ') });
    const at = i => { const a = Math.PI * (0.12 + 0.76 * i / (M.FAMILY.length - 1)); return V(X - R * Math.cos(a), -2.6 + 0.9 * R * Math.sin(a), 0); };
    M.FAMILY.forEach((f, i) => { tile(fg, wid(f.word), at(i).toArray(), { pal: 'paper', name: `${f.word}: ${f.gloss}`, h: 0.9, d: 0.5 }); const b = rod(fg, { pal: 'dark', r: 0.05, name: "Satu dahan" }); setRod(b, C.clone().add(V(0, 0.7, 0)), at(i).add(V(0, -0.45, 0))); });
    const lg = asm('litword', root, { title: "Perkataan yang sedang dibaca", sub: "akarnya kelihatan dalam maknanya" });
    const hot = mover(lg, 3, { pal: 'blue', name: "Perkataan yang sedang dibaca", h: 0.95, d: 0.55 });
    let k = 0;
    labels.push(mark(ink(`${M.ROOT.root}: “${M.ROOT.means}”`), () => C.clone().add(V(0, 0, 0.6)), 'mark'),
      ...M.FAMILY.map((f, i) => mark(ink(f.word), () => at(i).add(V(0, 0, 0.4)), 'mark')),
      live(() => at(k).add(V(0, 0.95, 0.4)), () => blue(M.FAMILY[k].gloss), 'mark'));
    ups.push(s => { k = M.famAt(M.U(s, 'tree')); hot.position.copy(at(k)).add(V(0, 0, -0.05)); hot.scale.x = wid(M.FAMILY[k].word) / 3 + 0.05; });
  }

  // ---------- 9.4 shades of meaning: the same feeling, from mild to strong ----------
  {
    const X = ST.scale, xs = i => X - 6 + 4 * i, h = i => 0.8 + 1.1 * i;
    const sg = asm('shades', root, { title: "Nuansa makna", sub: "perkataan yang hampir sama, kekuatan yang berbeza" });
    M.SHADES.forEach((w, i) => tile(sg, 3.2, [xs(i), -3 + h(i) / 2, 0], { pal: 'paper', name: w, h: h(i), d: 1.2 }));
    const mg = asm('marker', root, { title: "Perkataan yang dipilih", sub: "pilih kekuatan yang diperlukan oleh ayat itu" });
    const ball = mover(mg, 1, { pal: 'red', name: "Perkataan yang dipilih", h: 1, d: 1 });
    let f = 0;
    labels.push(...M.SHADES.map((w, i) => live(() => V(xs(i), -3.6, 0.8), () => Math.round(f) === i ? red(w) : w, 'mark')),
      mark('weaker', () => V(X - 8.4, -3, 0), 'mark'), mark('stronger', () => V(X + 8.6, -3, 0), 'mark'));
    ups.push(s => {
      f = M.shadeAt(M.U(s, 'scale'));
      const i = Math.min(2, Math.floor(f)), t = f - i, x = lerp(xs(i), xs(i + 1), smooth(0.2, 1, t)), y = lerp(-3 + h(i), -3 + h(i + 1), smooth(0.2, 1, t)) + 0.5 + 0.9 * Math.sin(Math.PI * smooth(0.2, 1, t));
      ball.position.set(x, y, 0);
    });
  }

  // ---------- 9.5 analogies: the second pair must share the first pair's relationship ----------
  {
    const X = ST.analogy, A0 = V(X - 6, 1.8, 0), A1 = V(X - 1, 1.8, 0), B0 = V(X - 6, -2.2, 0), B1 = V(X - 1, -2.2, 0);
    const pg = asm('pairone', root, { title: "Pasangan pertama", sub: "ia menetapkan hubungan" });
    const a0 = mover(pg, 3, { pal: 'paper', name: "Perkataan pertama", h: 1.1, d: 0.6 }), a1 = mover(pg, 3, { pal: 'paper', name: "Perkataan kedua", h: 1.1, d: 0.6 });
    const qg = asm('pairtwo', root, { title: "Pasangan kedua", sub: "ia mesti mempunyai hubungan yang sama" });
    const b0 = mover(qg, 3, { pal: 'blue', name: "Perkataan ketiga", h: 1.1, d: 0.6 }), b1 = mover(qg, 3, { pal: 'blue', name: "Perkataan keempat", h: 1.1, d: 0.6 });
    const rg = asm('relation', root, { title: "Hubungan", sub: "anak panah yang sama sesuai untuk kedua-dua pasangan" });
    const la = link(rg, "Hubungan", { pal: 'red', r: 0.06 }), lb = link(rg, "Hubungan yang sama", { pal: 'red', r: 0.06 });
    [[a0, A0], [a1, A1], [b0, B0], [b1, B1]].forEach(([m, p]) => m.position.copy(p));
    let k = 0, g = M.anaU(0);
    const An = () => M.ANALOGIES[k];
    labels.push(live(() => A0.clone().add(V(0, 0, 0.5)), () => ink(An().a[0]), 'mark'), live(() => A1.clone().add(V(0, 0, 0.5)), () => ink(An().a[1]), 'mark'),
      live(() => B0.clone().add(V(0, 0, 0.5)), () => ink(An().b[0]), 'mark'), live(() => B1.clone().add(V(0, 0, 0.5)), () => ink(An().b[1]), 'mark'),
      live(() => g.first > 0.5 ? V(X - 3.5, 3.6, 0) : null, () => red(An().rel), 'mark'),
      live(() => V(X + 4.6, -0.2, 0), () => `${An().a[0]} : ${An().a[1]} :: ${An().b[0]} : ${An().b[1]}`, 'mark'),
      mark("“is to … as … is to”", () => V(X + 4.6, -1, 0), 'mark'));
    ups.push(s => {
      const u = M.U(s, 'analogy'); k = M.anaAt(u); g = M.anaU(u);
      la.set(A0.clone().add(V(1.5, 0.3, 0.2)), A1.clone().add(V(-1.5, 0.3, 0.2)), 1.2, 0.6, g.first);
      lb.set(B0.clone().add(V(1.5, 0.3, 0.2)), B1.clone().add(V(-1.5, 0.3, 0.2)), 1.2, 0.6, g.second);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
