// The figure: words as tiles on the paper, one scene per page, spread along +x. Colour code: red is the part the page
// is about (the prefix, the suffix, the root, the unknown word, the word being chosen); blue is the help beside it
// (the base word a part joins, the clue words, the other half of a word). Plain paper tiles are just words.
import * as THREE from 'three';
import { tile, tileW, slab, swarm, courier, paint, TOKEN, mark, live, lerp, V } from '../ela.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

export const SPOT = { build: [0, 0], prefix: [30, 0], suffix: [60, 0], roots: [90, 0], syll: [120, 0], context: [150, 0], shades: [180, 0] };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener: un + kind + ness slide together into one word ----------
  {
    const [cx, cy] = SPOT.build, B = M.BUILD;
    const g = asm('bdWord', root, { title: `“${B.word}”`, sub: "un prefijo, una palabra base y un sufijo" });
    const p = tile(g, labels, B.pre, { pal: 'red', moves: true, name: "El prefijo “un”" });
    const r = tile(g, labels, B.root, { pal: 'blue', name: "La palabra base “kind”", pos: [cx, cy, 0] });
    const s = tile(g, labels, B.suf, { pal: 'red', moves: true, name: "El sufijo “ness”" });
    const j = c => M.hold(M.U(c), 0.1, 0.35, 0.8, 0.95);
    ups.push(c => { const k = j(c), gap = lerp(1.6, 0.05, k); p.position.set(cx - r.w / 2 - gap - p.w / 2, cy + 0.9 * (1 - k), 0); s.position.set(cx + r.w / 2 + gap + s.w / 2, cy + 0.9 * (1 - k), 0); });
    labels.push(mark('prefix', () => V(p.position.x, cy - 0.85, 0.3)), mark("palabra base", () => V(cx, cy - 0.85, 0.3)), mark('suffix', () => V(s.position.x, cy - 0.85, 0.3)),
      live(() => V(cx, cy + 2.1, 0.3), () => j(now) > 0.9 ? `${B.word}: ${B.means}` : '', "vec red"));
  }

  // rows of two parts that join in turn: the part (red) slides to its base word (blue); side −1 puts the part before
  function joinRows(key, X, rows, side, title, sub) {
    const g = asm(key, root, { title, sub });
    const parts = rows.map((r, i) => {
      const y = 2.2 - 1.15 * i, base = r.base, pt = side < 0 ? r.pre : r.suf;
      const b = tile(g, labels, base, { pal: 'blue', pos: [X, y, 0], name: `La palabra base “${base}”` });
      const p = tile(g, labels, pt, { pal: 'red', moves: true, name: side < 0 ? `El prefijo “${pt}”` : `El sufijo “${pt}”` });
      labels.push(live(() => V(X + 3.4, y, 0.3), () => M.joinK(M.U(now), i, rows.length) > 0.9 ? `${r.word}: ${r.means}` : '', 'board'));
      return { b, p, y };
    });
    ups.push(c => parts.forEach(({ b, p, y }, i) => {
      const k = M.joinK(M.U(c), i, rows.length), gap = lerp(1.3, 0.05, k);
      p.position.set(X + side * (b.w / 2 + gap + p.w / 2), y, 0.4 * (1 - k));
    }));
  }
  // ---------- 1.1 prefixes ----------
  joinRows('pfRows', SPOT.prefix[0] - 1.2, M.PREFIX, -1, "Prefijos", "una parte que se agrega antes de una palabra base");
  // ---------- 1.2 suffixes ----------
  joinRows('sfRows', SPOT.suffix[0] - 1.6, M.SUFFIX, 1, "Sufijos", "una parte que se agrega después de una palabra base");

  // ---------- 1.3 one root, four words: the root at the hub, each word on a spoke ----------
  {
    const [cx, cy] = SPOT.roots, R = M.ROOT;
    const hub = asm('rtRoot', root, { title: `la raíz “${R.root}”`, sub: `${R.from}: ${R.means}` });
    tile(hub, labels, R.root, { pal: 'red', pos: [cx, cy, 0], name: `La raíz “${R.root}”` });
    const sp = asm('rtWords', root, { title: "Palabras construidas con ella", sub: M.GRAPH.map(w => w.word).join(', ') });
    const at = i => { const a = Math.PI / 4 + i * Math.PI / 2; return V(cx + 4.1 * Math.cos(a), cy + 2.3 * Math.sin(a), 0); };
    const words = M.GRAPH.map((w, i) => { const p = at(i); const t = tile(sp, labels, w.word, { pos: [p.x, p.y, 0], name: `“${w.word}”` });
      setRod(rod(sp, { r: 0.04, pal: 'dark', tone: 'lo', name: "Comparte la raíz" }), V(cx, cy, -0.1), V(p.x, p.y, -0.1)); return t; });
    ups.push(c => words.forEach((t, i) => paint(t, M.spoke(c) === i ? 'blue' : 'paper')));
    labels.push(live(() => V(cx, cy - 3.6, 0.3), () => { const w = M.GRAPH[M.spoke(now)]; return `${w.part} (${w.partMeans}) + graph (${R.means})`; }, 'vec'));
  }

  // ---------- 1.4 syllables: each word splits into syllables, one vowel sound (a red token) over each ----------
  {
    const [cx, cy] = SPOT.syll;
    const g = asm('syWords', root, { title: "Sílabas", sub: "un sonido vocálico en cada una" });
    const vow = swarm(g, TOKEN, 12, { pal: 'red', tone: 'hi', name: "Un sonido vocálico", o: [cx, cy, 0], r: 8 });
    const rows = M.SYLL.map((parts, i) => {
      const y = cy + 2.6 - 1.75 * i, W = parts.reduce((s, p) => s + tileW(p), 0);
      let x = cx - W / 2 - 1.2;
      return parts.map((p, k) => { const t = tile(g, labels, p, { pos: [x + tileW(p) / 2, y, 0], moves: true, pal: k % 2 ? 'blue' : 'paper', name: `La sílaba “${p}”` }); t.x0 = x + tileW(p) / 2; t.k = k - (parts.length - 1) / 2; x += tileW(p); return t; });
    });
    ups.push(c => { const s = M.split4(c); vow.begin(); rows.forEach(r => r.forEach(t => { t.position.x = t.x0 + 0.5 * s * t.k; vow.put(t.position.x, t.position.y + 0.62, 0, s); })); vow.end(); });
    labels.push(...M.SYLL.map((p, i) => live(() => V(cx + 3.4, cy + 2.6 - 1.75 * i, 0.3), () => M.split4(now) > 0.8 ? `${p.length} syllable${p.length > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}` : '', 'board')));
  }

  // ---------- 1.5 context clues: the clue words reach the unknown word one by one ----------
  {
    const [cx, cy] = SPOT.context, C = M.CTX, W = C.words.reduce((s, w) => s + tileW(w) + 0.15, -0.15);
    const g = asm('cxSentence', root, { title: "La oración", sub: "las palabras alrededor de una palabra nueva" });
    let x = cx - W / 2;
    const ts = C.words.map((w, i) => { const t = tile(g, labels, w, { pos: [x + tileW(w) / 2, cy, 0], pal: i === C.unknown ? 'red' : C.clues.includes(i) ? 'blue' : 'paper', name: i === C.unknown ? "La palabra desconocida" : C.clues.includes(i) ? "Una palabra pista" : `“${w}”` }); x += tileW(w) + 0.15; return t; });
    const cl = asm('cxClues', root, { title: "Pistas", sub: "loose rocks and slippery ice" });
    const links = C.clues.map((k, i) => courier(cl, `Pista: “${C.words[k]}”`, { pal: 'blue' }));
    ups.push(c => C.clues.forEach((k, i) => links[i].set(ts[k].position.clone().add(V(0, 0.45, 0.2)), ts[C.unknown].position.clone().add(V(0.3 * (i - 1.5), 0.45, 0.2)), 0.9 + 0.25 * i, 0.4, M.clue5(c, i))));
    labels.push(live(() => V(ts[C.unknown].position.x, cy + 2.5, 0.3), () => M.clue5(now, C.clues.length - 1) > 0.9 ? `treacherous = ${C.means}` : '?', "vec red"));
  }

  // ---------- 1.6 shades of meaning: four steps, from least sure to most sure; a token climbs them ----------
  {
    const [cx, cy] = SPOT.shades, n = M.SURE.length;
    const g = asm('shSteps', root, { title: "¿Qué tan seguro?", sub: M.SURE.join(' → ') });
    const steps = M.SURE.map((w, i) => {
      const x = cx - 4.2 + 2.8 * i, h = 0.8 + 0.8 * i;
      slab(g, 2.6, h, 1.4, [x, cy - 1.8 + h / 2, -0.6], { pal: 'base', tone: 'lo', name: `Paso ${i + 1}` });
      return tile(g, labels, w, { pos: [x, cy - 1.8 + h + 0.45, 0], name: `“${w}”` });
    });
    const tk = asm('shToken', root, { title: "La palabra elegida", sub: "cada escalón es más seguro que el anterior" });
    const ball = swarm(tk, TOKEN, 1, { pal: 'red', tone: 'hi', name: "Qué tan seguro está quien habla", o: [cx, cy, 0] });
    ups.push(c => { const k = M.step6(c); steps.forEach((t, i) => paint(t, i === k ? 'red' : 'paper')); ball.begin(); ball.put(steps[k].position.x, steps[k].position.y + 0.8, 0.2, 1.4); ball.end(); });
    labels.push(mark("menos seguro", () => V(cx - 4.2, cy - 2.3, 0.8)), mark("más seguro", () => V(cx + 4.2, cy - 2.3, 0.8)),
      live(() => V(cx - 1, cy + 2.8, 0.3), () => `Sam ${M.SURE[M.step6(now)]} the dog took the sock.`, 'board'));
  }

  return { labels, update(s) { now = s.c; for (const u of ups) u(s.c); } };
}
