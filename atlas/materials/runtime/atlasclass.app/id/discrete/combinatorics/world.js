// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Each scene stands on
// an upright board: the four wheels of a combination lock, a tree of outfit choices, runners stepping onto a podium,
// handshakes as the edges among six people, Pascal's triangle in tiles, thirteen birthdays dropped into twelve
// months, the numbers 1 to 100 marked by 2 and by 3, and the Tower of Hanoi.
// Color code: blue is what has been counted so far (outfits, handshakes, multiples of 2, filled months); red is the
// choice being made now (the latest branch, the runner stepping up, the row of the triangle, the pigeon that must
// share, the multiples of 3, the disc moving).
import * as THREE from 'three';
import { part, cyl, box } from '../engine/parts.js';
import { V, mark, live, sheet, tile, vertex, edge, rod, setRod, paint, token, grid } from '../dm.js';
import * as M from './model.js';

export const ST = { open: 0, tree: 40, perm: 80, comb: 120, pascal: 160, pigeon: 200, incl: 240, hanoi: 280 };
const MON = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a four-wheel lock ----------
  {
    const ox = ST.open;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Papan");
    const lg = asm('lock', root, { title: "Gembok empat digit", sub: "10 pilihan pada setiap roda" });
    part(lg, box(12, 3.4, 1.2, 0.2), { pal: 'base', name: "Badan gembok", pos: [ox, 5, 0.3] });
    const wheels = Array.from({ length: M.WHEELS }, (_, i) => { const m = part(lg, cyl(1.2, 1.9, 40), { name: `Roda ${i + 1}`, pos: [ox - 4.2 + i * 2.8, 5, 1.2], rot: [0, 0, Math.PI / 2] }); m.userData.home = null; return m; });
    let st = M.openAt(0);
    labels.push(...wheels.map((m, i) => live(() => V(ox - 4.2 + i * 2.8, 5, 2.6), () => st.code[i], 'vec')),
      ...wheels.map((_, i) => mark("10 pilihan", V(ox - 4.2 + i * 2.8, 2.4, 0.4), 'mark')),
      mark(`10 × 10 × 10 × 10 = ${M.CODES.toLocaleString('en-US')} kode`, V(ox, 8.8, 0.3), "vec red"));
    ups.push(s => { const t = M.T(s, 'open'); st = M.openAt(t); wheels.forEach((m, i) => { m.rotation.x = -(Number(st.code[i]) + (i === 3 ? st.spin : 0)) * Math.PI / 5; }); });
  }

  // ---------- 4.1 the product rule: a tree of outfits ----------
  {
    const ox = ST.tree, X = [ox - 8.5, ox - 4.5, ox - 0.5, ox + 3.5];
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Papan");
    const tg = asm('outfitTree', root, { title: "Pohon pilihan", sub: "kemeja, lalu celana, lalu sepatu" });
    // level ℓ has the product of the first ℓ choice counts as nodes, spread evenly from top to bottom
    const counts = [1, ...M.OUTFIT.map((_, l) => M.OUTFIT.slice(0, l + 1).reduce((a, [, xs]) => a * xs.length, 1))];
    const pos = counts.map((n, l) => Array.from({ length: n }, (_, i) => V(X[l], n === 1 ? 5 : 9.6 - i * 9.2 / (n - 1), 0)));
    const nodes = pos.map((ps, l) => ps.map((p, i) => vertex(tg, p, { r: l === 3 ? 0.28 : 0.38, name: l ? `${M.OUTFIT[l - 1][0]}: ${M.OUTFIT[l - 1][1][i % M.OUTFIT[l - 1][1].length]}` : "Mulai" })));
    const edges = pos.slice(1).map((ps, l) => ps.map((p, i) => edge(tg, pos[l][Math.floor(i / M.OUTFIT[l][1].length)], p, { r: 0.04, name: "Pilihan" })));
    const leafName = i => { const a = M.OUTFIT.map(([, xs]) => xs.length); return [Math.floor(i / (a[1] * a[2])), Math.floor(i / a[2]) % a[1], i % a[2]].map((k, l) => M.OUTFIT[l][1][k]).join(' · '); };
    let st = M.treeAt(0);
    labels.push(...M.OUTFIT.map(([nm, xs], l) => mark(`${nm} (${xs.length})`, V(X[l + 1], 10.6, 0.3), 'val')),
      ...pos[3].map((p, i) => live(() => (i < st.leaves ? p.clone().add(V(2.6, 0, 0.3)) : null), () => leafName(i), i === st.leaves - 1 ? "val merah" : 'val grey')),
      live(() => V(ox - 6.5, 0.4, 0.3), () => `pakaian ${st.leaves} dari ${M.OUTFITS}`, "vec blue"));
    ups.push(s => {
      st = M.treeAt(M.T(s, 'tree'));
      const cur = st.leaves - 1, a = M.OUTFIT.map(([, xs]) => xs.length), path = cur < 0 ? [] : [0, Math.floor(cur / (a[1] * a[2])), Math.floor(cur / a[2]), cur];
      nodes.forEach((ns, l) => ns.forEach((m, i) => paint(m, path[l] === i ? 'red' : l === 3 && i < st.leaves ? 'blue' : 'paper')));
      edges.forEach((es, l) => es.forEach((m, i) => paint(m, path[l + 1] === i ? 'red' : 'ink')));
    });
  }

  // ---------- 4.2 permutations: a podium ----------
  {
    const ox = ST.perm, rx = i => ox - 7 + i * 2;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Papan");
    const rg = asm('runners', root, { title: `${M.RUNNERS} pelari`, sub: "siapa pun bisa finis pertama" });
    const rs = Array.from({ length: M.RUNNERS }, (_, i) => { const m = vertex(rg, V(rx(i), 8.6, 0), { r: 0.55, name: `Pelari ${i + 1}` }); m.userData.home = null; return m; });
    const pg = asm('podium', root, { title: "Podium", sub: "emas, perak, perunggu: urutan penting" });
    const steps = [[ox, 2.6, 'gold'], [ox - 3.2, 1.8, 'silver'], [ox + 3.2, 1.2, 'bronze']];
    steps.forEach(([x, h, n]) => tile(pg, [x, 0.5 + h / 2, 0], 3, h, { pal: 'base', name: n, d: 0.6 }));
    let st = M.permAt(0);
    const spot = i => V(steps[i][0], 0.5 + steps[i][1] + 0.7, 0.3);
    labels.push(...rs.map((m, i) => mark(String(i + 1), () => m.position.clone().setZ(0.5), 'val')),
      ...steps.map(([x, h, n], i) => mark(`${n}: ${M.RUNNERS - i} pilihan`, V(x, 0.5 + h / 2, 0.8), 'mark')),
      live(() => V(ox, 10.4, 0.3), () => `${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS} urutan`, "vec red"));
    ups.push(s => {
      st = M.permAt(M.T(s, 'perm'));
      rs.forEach((m, i) => { const k = M.PODIUM_PICK.map(p => p - 1).indexOf(i), home = V(rx(i), 8.6, 0.11); const g = k < 0 ? 0 : k < st.k ? 1 : k === st.k ? st.w : 0; m.position.lerpVectors(home, spot(Math.max(k, 0)), g).setZ(0.11 + 0.3 * Math.sin(Math.PI * g)); paint(m, k >= 0 && k === st.k ? 'red' : k >= 0 && k < st.k ? 'blue' : 'paper'); m.visible = st.fade > 0.05; });
    });
  }

  // ---------- 4.3 combinations: handshakes ----------
  {
    const ox = ST.comb, n = M.PEOPLE, R = 3.9;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Papan");
    const pts = Array.from({ length: n }, (_, i) => V(ox + R * Math.sin(i * 2 * Math.PI / n), 5 + R * Math.cos(i * 2 * Math.PI / n), 0));
    const hg = asm('shakes', root, { title: "Jabat tangan", sub: "satu untuk setiap pasangan: urutan tidak penting" });
    const es = M.PAIRS.map(([a, b]) => { const m = edge(hg, pts[a], pts[b], { r: 0.06, name: `Jabat tangan ${a + 1}–${b + 1}` }); return m; });
    const pg = asm('people', root, { title: `${n} orang`, sub: "setiap orang berjabat tangan dengan setiap orang lainnya" });
    pts.forEach((p, i) => vertex(pg, p, { r: 0.55, name: `Orang ${i + 1}` }));
    let st = M.combAt(0);
    labels.push(...pts.map((p, i) => mark(String(i + 1), p.clone().setZ(0.5), 'val')),
      live(() => V(ox + 6.8, 8.6, 0.3), () => `${st.k} dari C(${n}, 2) = ${M.SHAKES}`, "vec blue"),
      live(() => V(ox + 6.8, 1.6, 0.3), () => (st.k ? `${M.PAIRS[st.k - 1][0] + 1} and ${M.PAIRS[st.k - 1][1] + 1}` : ''), "vec red"));
    ups.push(s => { st = M.combAt(M.T(s, 'comb')); es.forEach((m, i) => { m.visible = i < st.k; paint(m, i === st.k - 1 ? 'red' : 'blue'); }); });
  }

  // ---------- 4.4 Pascal's triangle ----------
  {
    const ox = ST.pascal, w = 1.4, h = 1.05;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Papan");
    const pg = asm('triangle', root, { title: "Segitiga Pascal", sub: "setiap entri adalah jumlah dua entri di atasnya" });
    const cells = Array.from({ length: M.ROWS }, (_, n) => Array.from({ length: n + 1 }, (_, k) => { const m = tile(pg, [ox + (k - n / 2) * w, 9.6 - n * h, 0], w * 0.9, h * 0.86, { name: `C(${n}, ${k})`, d: 0.16 }); m.userData.home = null; return m; }));
    let st = M.pascalAt(0);
    labels.push(...cells.flatMap((row, n) => row.map((m, k) => mark(String(M.C(n, k)), m.position.clone().setZ(0.4), 'val'))),
      ...cells.map((_, n) => mark(`n = ${n}`, V(ox - 8.2, 9.6 - n * h, 0.3), 'val grey')),
      live(() => V(ox, 1.3, 0.3), () => `(x + y)${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'][st.n]} = ${M.binom(st.n)}`, "vec red"));
    ups.push(s => { st = M.pascalAt(M.T(s, 'pascal')); cells.forEach((row, n) => row.forEach(m => { paint(m, n === st.n ? 'red' : 'paper'); m.position.z = n === st.n ? 0.25 : 0.08; })); });
  }

  // ---------- 4.5 the pigeonhole principle ----------
  {
    const ox = ST.pigeon, bx = i => ox - 7.5 + (i % 6) * 3, by = i => (i < 6 ? 7.4 : 2.8);
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Papan");
    const hg = asm('months', root, { title: "12 bulan", sub: "sarang merpati" });
    const boxes = MON.map((m, i) => tile(hg, [bx(i), by(i), 0], 2.6, 3.4, { pal: 'base', name: m, d: 0.1 }));
    void boxes;
    const pg = asm('people13', root, { title: "13 orang", sub: "merpati: dua orang pasti sebulan" });
    const ps = M.MONTHS.map((_, i) => token(pg, { pal: 'blue', r: 0.42, name: `Orang ${i + 1}` }));
    const count = Array(12).fill(0), slot = M.MONTHS.map(m => count[m]++);
    let st = M.pigeonAt(0);
    labels.push(...MON.map((m, i) => mark(m, V(bx(i), by(i) - 1.95, 0.3), 'val grey')),
      live(() => (st.k >= M.PIGEONS ? V(bx(M.MONTHS[12]), by(M.MONTHS[12]) - 2.6, 0.3) : null), () => "dua orang dalam satu bulan", "vec red"));
    ups.push(s => {
      st = M.pigeonAt(M.T(s, 'pigeon'));
      ps.forEach((m, i) => { const mo = M.MONTHS[i], to = V(bx(mo), by(mo) + 0.7 - slot[i] * 1.1, 0.6), from = V(ox, 11.5, 0.6), g = i < st.k ? 1 : i === st.k ? st.w : 0; m.position.lerpVectors(from, to, g); m.visible = i <= st.k && st.fade > 0.05; paint(m, i === M.PIGEONS - 1 ? 'red' : 'blue'); });
    });
  }

  // ---------- 4.6 inclusion–exclusion on 1 … 100 ----------
  {
    const ox = ST.incl, c = 0.9;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Papan");
    const gg = asm('hundred', root, { title: "Bilangan 1 sampai 100", sub: "ditandai oleh 2 (biru), oleh 3 (merah), oleh keduanya (gelap)" });
    const G = grid(gg, [ox - 4.05, 9.1, 0], 10, 10, { cw: c * 0.85, ch: c * 0.85, gap: c * 0.15, names: (i, j) => String(i * 10 + j + 1) });
    let st = M.inclAt(0);
    labels.push(live(() => V(ox + 7, 8.4, 0.3), () => (st.two > 0.5 ? `oleh 2: ${M.BY2}` : ''), "vec blue"), live(() => V(ox + 7, 6.9, 0.3), () => (st.three > 0.5 ? `oleh 3: ${M.BY3}` : ''), "vec red"),
      live(() => V(ox + 7, 5.4, 0.3), () => (st.both > 0.5 ? `oleh keduanya (6): ${M.BY6}` : ''), 'vec'),
      live(() => V(ox + 7, 3.4, 0.3), () => (st.both > 0.5 ? `${M.BY2} + ${M.BY3} − ${M.BY6} = ${M.BY2OR3}` : ''), 'vec'),
      ...[0, 9].map(i => mark(String(i * 10 + 1), G.cell(i, 0).add(V(-0.9, 0, 0)), 'tick')));
    ups.push(s => {
      st = M.inclAt(M.T(s, 'incl'));
      for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const n = i * 10 + j + 1, a = n % 2 === 0 && st.two > 0.5 && st.fade > 0.05, b = n % 3 === 0 && st.three > 0.5 && st.fade > 0.05; G.paint(i, j, a && b && st.both > 0.5 ? 'dark' : b ? 'red' : a ? 'blue' : 'paper'); }
    });
  }

  // ---------- 4.7 the Tower of Hanoi ----------
  {
    const ox = ST.hanoi, px = p => ox - 6 + p * 6, H = 0.6, base = 1.4;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Papan");
    const pg = asm('pegs', root, { title: "Tiga tiang", sub: "pindahkan tumpukan, satu cakram setiap kali, tidak pernah yang besar di atas yang kecil" });
    part(pg, box(18, 0.4, 2.4, 0.05), { pal: 'base', name: "Basa", pos: [ox, base - 0.2, 0.6] });
    [0, 1, 2].forEach(p => part(pg, cyl(0.12, 5, 16), { pal: 'dark', name: `Tiang ${'ABC'[p]}`, pos: [px(p), base + 2.5, 0.6] }));
    const dg = asm('discs', root, { title: `${M.DISCS} cakram`, sub: `${M.hanoiMoves(M.DISCS)} langkah: 2ⁿ − 1` });
    const discs = Array.from({ length: M.DISCS }, (_, i) => { const m = part(dg, cyl(0.9 + 0.6 * i, H, 48), { name: `Cakram ${i + 1}` }); m.userData.home = null; return m; });
    let st = M.hanoiAt(0);
    labels.push(...[0, 1, 2].map(p => mark('ABC'[p], V(px(p), base - 0.9, 1.0), 'val')),
      live(() => V(ox, 9.6, 0.3), () => `langkah ${st.k} dari ${M.MOVES.length}`, "vec red"));
    const tmp = V();
    ups.push(s => {
      st = M.hanoiAt(M.T(s, 'hanoi'));
      const S = M.stacks(st.k), mv = M.MOVES[st.k];
      S.forEach((stack, p) => stack.forEach((d, h) => { discs[d - 1].position.set(px(p), base + H / 2 + h * H, 0.6); paint(discs[d - 1], 'blue'); }));
      if (mv && st.k < M.MOVES.length) {
        const [d, a, c] = mv, from = V(px(a), base + H / 2 + (S[a].length - 1) * H, 0.6), to = V(px(c), base + H / 2 + S[c].length * H, 0.6), top = 6.8, w = st.w;
        // up, across, down: three legs of one move
        if (w < 1 / 3) tmp.copy(from).setY(from.y + (top - from.y) * w * 3); else if (w < 2 / 3) tmp.set(from.x + (to.x - from.x) * (w * 3 - 1), top, 0.6); else tmp.copy(to).setY(top + (to.y - top) * (w * 3 - 2));
        discs[d - 1].position.copy(tmp); paint(discs[d - 1], 'red');
      }
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
