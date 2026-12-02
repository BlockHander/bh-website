// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Most scenes run a
// program as Python ran it (../py.js): its lines at the left, the line that ran lit red, the frame of names in the
// middle, the objects they refer to at the right and the console below. The others draw one idea: floor division as
// hops along a number line, the floats near 0.3 under a magnifier, a string's characters and their two indices.
// Color code: red is what the line just changed, the remainder, the place a sum lands, the index being read;
// blue what was just printed, the hops of floor division and the operands of a sum.
import * as THREE from 'three';
import { part, box, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { memory, pyLabels, mover, grow } from '../py.js';
import * as M from './model.js';

export const ST = { names: 0, crash: 30, types: 60, floor: 90, floats: 120, tiles: 150, input: 180, format: 210 };

const mark = (cls, html, at) => ({ cls, html, at });
const live = (cls, at, text) => ({ cls, html: '', at, text });
const minus = s => String(s).replace(/^-/, '−');
const tv = V(), ta = V(), tb = V();
// a tube along a hop from a to b, lifted h at its middle (built once; shown when the hop is done)
const arcGeo = (a, b, h, r = 0.03) => new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, V((a.x + b.x) / 2, a.y + h * 2, a.z), b), 24, r, 6);
const arcPt = (out, a, b, t, h) => out.lerpVectors(a, b, t).add(tv.set(0, Math.sin(Math.PI * t) * h, 0));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), blue = shadeMat('blue'), paper = shadeMat('paper');
  // a program's memory, played from its trace: lines at the left, frames, objects at the right, the console below
  const mem = (key, o = {}) => memory(E, root, labels, ups, { key, X: ST[key], trace: M.T[key], U: s => M.U(s, key), shown: M.shown,
    code: [-5, 3.6], frames: [-0.6, 3.7], heap: [2.7, 3.7], console: [-5, -0.4, 5.6, 2.5], ...o });

  // ---------- opener: names refer to objects; = binds a name and never changes an object ----------
  mem('names', { heap: [2.4, 3.9], console: null, frames: [-1.2, 3.7] });

  // ---------- 1.1 the lines run in order, until one raises an exception ----------
  mem('crash');
  // ---------- 1.2 types ----------
  mem('types', { console: [-5, -0.6, 5.9, 2.2] });

  // ---------- 1.3 floor division: whole hops of 5 along the number line, then what is left ----------
  {
    const X = ST.floor, F = M.FLOOR, S = 0.2, Y = -1.2, x = v => X + v * S;
    let at = M.floorAt(0);
    labels.push(...pyLabels(M.T.arith.code, [X - 5, 3.6], { now: () => at.show > 0.5 ? (at.half ? 2 : 1) : -1 }));
    const g = asm('line', root, { title: "Garis nombor", sub: "integer, dalam langkah 1" });
    part(g, box(43 * S, 0.08, 0.08, 0.02), { pal: 'ink', tone: 'mid', name: "Garis nombor", pos: [X, Y, 0] });
    for (let v = -21; v <= 21; v++) part(g, box(0.03, v % 5 ? 0.18 : 0.36, 0.03, 0.01), { pal: 'ink', tone: v % 5 ? 'lo' : 'mid', name: `${v}`, pos: [x(v), Y, 0] });
    labels.push(...[-20, -15, -10, -5, 0, 5, 10, 15, 20].map(v => mark('val grey', minus(v), () => V(x(v), Y - 0.45, 0))));
    const hg = asm('hops', root, { title: `Lompatan sebanyak ${F.b}`, sub: "a // b: berapa banyak lompatan bulat" });
    // every hop, built once: four to the left (to −20) and three to the right (to 15)
    const hops = F.rows.map(R => Array.from({ length: Math.abs(R.q) }, (_, i) => { const s = Math.sign(R.q), a = V(x(i * s * F.b), Y + 0.06, 0), b = V(x((i + 1) * s * F.b), Y + 0.06, 0);
      return part(hg, arcGeo(a, b, 0.55), { pal: 'blue', tone: 'hi', name: `lompatan ${i + 1} daripada ${F.b}` }); }));
    hops.flat().forEach(h => { h.userData.home = null; });
    const tk = mover(asm('hopper', root, { title: "Mengira lompatan", sub: "ia berhenti pada lompatan bulat terakhir yang tidak melepasi a" }), new THREE.SphereGeometry(0.13, 18, 12), { pal: 'blue', tone: 'hi', name: "Lompatan yang sedang dikira" });
    const rg = asm('rem', root, { title: "Bakinya", sub: "a % b: dari lompatan terakhir ke a" });
    const rem = rod(rg, { r: 0.07, pal: 'red', name: "Bakinya" });
    const target = mover(asm('target', root, { title: 'a', sub: "nombor yang dibahagi" }), new THREE.SphereGeometry(0.15, 18, 12), { pal: 'red', tone: 'hi', name: "a, nombor yang dibahagi" });
    labels.push(live("val merah", () => at.show > 0.5 ? V(x(at.R.a), Y + 0.75, 0) : null, () => `a = ${minus(at.R.a)}`),
      live('val blue', () => at.show > 0.5 && at.hops > 0.5 ? V(x(at.R.q * F.b / 2), Y + 1.6, 0) : null, () => `${minus(at.R.a)} // ${F.b} = ${minus(at.R.q)}`),
      live("val merah", () => at.show > 0.5 && at.rem > 0.5 ? V(x(at.R.q * F.b + at.R.r / 2), Y - 1.05, 0) : null, () => `${minus(at.R.a)} % ${F.b} = ${at.R.r}`),
      live('mark', () => at.show > 0.5 && at.half && at.rem > 0.5 ? V(X, Y - 2.1, 0) : null, () => `dibundarkan ke bawah kepada ${minus(at.R.q)}, bukan ke arah sifar (${minus(F.trunc)})`));
    const A = V(), B = V();
    ups.push(s => {
      at = M.floorAt(M.U(s, 'floor'));
      const { half, R, hops: t, show } = at, s1 = Math.sign(R.q);
      hops.forEach((hs, j) => hs.forEach((h, i) => { h.visible = j === half && show > 0.5 && t >= i + 1; }));
      const i = Math.min(Math.floor(t), at.n - 1), f = t >= at.n ? 1 : M.frac(t);
      tk.visible = show > 0.5 && t > 0.01 && t < at.n;
      A.set(x(i * s1 * F.b), Y + 0.2, 0); B.set(x((i + 1) * s1 * F.b), Y + 0.2, 0); arcPt(tk.position, A, B, f, 1.1);
      target.position.set(x(R.a), Y + 0.25, 0); target.visible = show > 0.5;
      setRod(rem, A.set(x(R.q * F.b), Y + 0.25, 0.05), B.set(x(R.q * F.b + R.r * at.rem), Y + 0.25, 0.05)); rem.visible = rem.visible && show > 0.5 && at.rem > 0.02;
    });
  }

  // ---------- 1.4 0.1 + 0.2: added on the number line, then magnified where it lands ----------
  {
    const X = ST.floats, L = M.FL, S = 16, Y = -0.2, x = v => X - 4 + v * S;
    let at = M.floatsAt(0);
    labels.push(...pyLabels(M.T.floats.code, [X - 5, 3.6], { now: () => at.show > 0.5 ? (at.zoom > 0.5 ? 2 : at.add > 0.5 ? 1 : 0) : -1 }));
    const g = asm('ruler', root, { title: "0 hingga 0.5", sub: "nombor nyata" });
    part(g, box(0.5 * S + 0.3, 0.07, 0.07, 0.02), { pal: 'ink', tone: 'mid', name: "Garis nombor", pos: [x(0.25), Y, 0] });
    for (let i = 0; i <= 5; i++) part(g, box(0.03, 0.3, 0.03, 0.01), { pal: 'ink', tone: 'mid', name: `${i / 10}`, pos: [x(i / 10), Y, 0] });
    labels.push(...[0, 1, 2, 3, 4, 5].map(i => mark('val grey', i ? `0.${i}` : '0', () => V(x(i / 10), Y - 0.42, 0))));
    const og = asm('operands', root, { title: "0.1 dan 0.2", sub: "masing-masing disimpan sebagai double yang paling hampir" });
    const aA = arrow(og, 'blue', { r: 0.04, head: 0.22, headR: 0.11, name: '0.1' }), aB = arrow(og, 'blue', { r: 0.04, head: 0.22, headR: 0.11, name: "0.2, ditambah" });
    // the magnifier: four neighboring doubles, 2⁻⁵⁴ apart, with the true 0.3 between two of them
    const ZY = -2.6, ZS = 2.1, zx = i => X - 3.15 + i * ZS;
    const zg = asm('grid', root, { title: "Nombor double berhampiran 0.3", sub: `setiap satu 2^${L.gapExp} ≈ ${L.gap.toPrecision(3)} daripada yang seterusnya` });
    const zl = part(zg, box(3.3 * ZS, 0.06, 0.06, 0.02), { pal: 'ink', tone: 'mid', name: "Garis nombor, dibesarkan", pos: [zx(1.5), ZY, 0] });
    const lens = [rod(zg, { r: 0.012, pal: 'ink', tone: 'lo', name: "kanta pembesar" }), rod(zg, { r: 0.012, pal: 'ink', tone: 'lo', name: "kanta pembesar" })];
    const dots = L.grid.map((v, i) => mover(zg, new THREE.SphereGeometry(0.11, 16, 10), { pal: i === 2 ? 'red' : 'paper', tone: 'hi', name: `double ${M.exact(v, 20)}…`, pos: [zx(i), ZY, 0] }));
    const truth = mover(asm('truth', root, { title: "0.3 yang sebenar", sub: "tiada double yang tepat 0.3" }), box(0.03, 0.6, 0.03, 0.01), { pal: 'ink', tone: 'hi', name: "nombor nyata 0.3" });
    const pos3 = L.truthAt;
    labels.push(...L.grid.map((v, i) => live(i === 2 ? "val merah" : 'val grey', () => at.zoom > 0.6 && at.show > 0.5 ? V(zx(i), ZY - (i % 2 ? 0.95 : 0.5), 0) : null, () => M.exact(v, 19) + '…')),
      live('mark', () => at.zoom > 0.6 && at.show > 0.5 ? V(zx(1 + pos3), ZY + 0.62, 0) : null, () => "0.3 itu sendiri"),
      live("val merah", () => at.mark > 0.5 && at.show > 0.5 ? V(zx(2) + 0.35, ZY + 0.5, 0) : null, () => `0.1 + 0.2`),
      live('val blue', () => at.add > 0.5 && at.show > 0.5 ? V(x(0.3), Y + 1.25, 0) : null, () => '0.1 + 0.2'),
      live('mark', () => at.zoom > 0.6 && at.show > 0.5 ? V(zx(1.5), ZY - 1.55, 0) : null, () => `dibesarkan kira-kira 10^16 kali`));
    ups.push(s => {
      at = M.floatsAt(M.U(s, 'floats'));
      const sh = at.show > 0.5;
      setArrow(aA, ta.set(x(0), Y + 0.3, 0.1), tb.set(L.a * S * at.a, 0, 0), sh && at.a > 0.02 ? 1 : 0);
      setArrow(aB, ta.set(x(L.a), Y + 0.62, 0.1), tb.set(L.b * S * at.b, 0, 0), sh && at.b > 0.02 ? 1 : 0);
      const z = sh ? at.zoom : 0;
      zl.visible = z > 0.02; zl.scale.set(Math.max(z, 0.01), 1, 1);
      setRod(lens[0], ta.set(x(0.3) - 0.05, Y - 0.15, 0), tb.set(zx(-0.2), ZY + 0.3, 0)); setRod(lens[1], ta.set(x(0.3) + 0.05, Y - 0.15, 0), tb.set(zx(3.2), ZY + 0.3, 0));
      lens.forEach(r => { r.visible = r.visible && z > 0.5; });
      dots.forEach((d, i) => { grow(d, z); d.material = i === 2 ? (at.mark > 0.5 ? red : paper) : paper; });
      truth.position.set(zx(1 + pos3), ZY, 0); truth.visible = z > 0.5;
    });
  }

  // ---------- 1.5 a string's characters, with an index from each end ----------
  {
    const X = ST.tiles, W = M.WORD, TW = 0.95, Y = -0.9, tx = i => X - (W.length - 1) * TW / 2 + 0.6 + i * TW;
    let at = M.tilesAt(0);
    const LINE = [2, 2, 3, 3, 1, 5];      // the program line each lookup comes from
    labels.push(...pyLabels(M.T.strings.code, [X - 5, 3.6], { now: () => LINE[at.i] }));
    const g = asm('chars', root, { title: `"${W}"`, sub: `${W.length} aksara, mengikut tertib` });
    const tiles = [...W].map((c, i) => part(g, box(0.82, 0.9, 0.3, 0.05), { pal: 'paper', name: `indeks ${i} (dan ${i - W.length}): ${c}`, pos: [tx(i), Y, 0] }));
    const mats = tiles.map(() => paper);
    labels.push(...[...W].map((c, i) => mark('val', c, () => V(tx(i), Y, 0.2))),
      ...[...W].map((c, i) => mark('val blue', String(i), () => V(tx(i), Y + 0.75, 0))),
      ...[...W].map((c, i) => mark('val grey', minus(i - W.length), () => V(tx(i), Y - 0.75, 0))),
      mark('mark', "dari hadapan", () => V(tx(0) - 1.55, Y + 0.75, 0)), mark('mark', "dari belakang", () => V(tx(0) - 1.5, Y - 0.75, 0)));
    const pg = asm('pointer', root, { title: "Membaca satu aksara", sub: "word[i] memberi rentetan baharu berpanjang 1" });
    const ptr = arrow(pg, 'red', { r: 0.045, head: 0.26, headR: 0.13, name: "Indeks yang sedang dibaca" });
    const span = rod(pg, { r: 0.04, pal: 'blue', name: "len(word): kesemua enam" });
    const J = mover(asm('assign', root, { title: "word[0] = \"J\"", sub: "rentetan tidak boleh diubah" }), box(0.82, 0.9, 0.3, 0.05), { pal: 'red', tone: 'hi', name: "\"J\" yang tidak akan diletakkan oleh Python" });
    labels.push(live("val merah", () => at.on > 0.5 ? V(X + 3.3, 1.2, 0) : null, () => `${at.L.code} → ${at.L.res}`),
      live('val', () => J.visible ? V(J.position.x, J.position.y, 0.2) : null, () => 'J'),
      live("val merah", () => at.L.set && at.v > 0.5 && at.on > 0.5 ? V(X + 0.6, Y - 1.8, 0) : null, () => `TypeError: ${M.T.strings.err.msg}`));
    ups.push(s => {
      at = M.tilesAt(M.U(s, 'tiles'));
      const { L, on, v } = at;
      tiles.forEach((t, i) => { const m = on > 0.5 && !L.len && !L.set && L.at === i ? red : L.len && on > 0.5 ? blue : paper; if (m !== mats[i]) t.material = mats[i] = m; });
      setArrow(ptr, ta.set(tx(L.at ?? 0), Y + 2.2, 0.2), tb.set(0, -0.95 * Math.max(on, 0.001), 0), !L.len && !L.set && on > 0.05 ? 1 : 0);
      setRod(span, ta.set(tx(0) - 0.41, Y + 1.25, 0), tb.set(tx(0) - 0.41 + (W.length * TW - 0.13) * Math.max(on, 0.001), Y + 1.25, 0)); span.visible = span.visible && !!L.len && on > 0.05;
      // the J falls onto the P, and bounces off
      J.visible = !!L.set && on > 0.05;
      if (J.visible) J.position.set(tx(0), Y + 2.6 - 1.6 * M.ss(0.05, 0.4, v) + 1.4 * M.ss(0.4, 0.7, v), 0.4);
    });
  }

  // ---------- 1.6 input returns a str; 1.7 print's sep and end, and f-strings ----------
  mem('input');
  mem('format', { console: [-5, -0.6, 5.9, 2.4] });

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
