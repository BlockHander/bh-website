// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Each scene stands on
// an upright board: Euler's polynomial as a row of bars, two odd numbers as pairs of tiles, Euclid's primes, the
// staircase 1 + 2 + … + n doubled into a rectangle, rows of postage stamps, and a row of horses split two ways.
// Color code: blue is what the claim covers (a prime value, a case already proved, a set of horses); red is where
// the idea turns (the failing value, the two leftover units, the new prime factor, the added stamp, the empty overlap).
import * as THREE from 'three';
import { part, box } from '../engine/parts.js';
import { V, mark, live, sheet, tile, paint } from '../dm.js';
import * as M from './model.js';

export const ST = { open: 0, direct: 40, contra: 80, induct: 120, strong: 160, horses: 200 };
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block that update() moves and resizes
const block = (parent, name, pal = 'paper') => { const m = part(parent, unitBox, { pal, tone: 'mid', name }); m.userData.home = null; return m; };
const place = (m, x, y, w, h, z = 0.12, d = 0.2) => { m.position.set(x, y, z + d / 2); m.scale.set(w, h, d); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: n² + n + 41 for n = 0 … 40 ----------
  {
    const ox = ST.open, n = M.EN.length, dx = 0.44, x0 = ox - (n - 1) * dx / 2, base = 0.8, H = 8 / M.FAIL_VAL;
    sheet(root, [ox, 5, -0.2], 21, 11, "Tablero");
    const bg = asm('bars', root, { title: "n² + n + 41", sub: "primo para n = 0 a 39" });
    const bars = M.EN.map(k => block(bg, `n = ${k}: ${M.euler(k)}`));
    M.EN.forEach((k, i) => place(bars[i], x0 + i * dx, base + M.euler(k) * H / 2, dx * 0.8, M.euler(k) * H));
    let st = M.openAt(0);
    labels.push(mark("<i>n</i> = 0", V(x0, base - 0.5, 0.3), 'tick'), mark("<i>n</i> = 40", V(x0 + (n - 1) * dx + 0.4, base - 0.5, 0.3), 'tick'),
      live(() => V(x0 + st.k * dx, base + M.euler(st.k) * H + 0.6, 0.3), () => `${M.euler(st.k)}`, st.k === M.FIRST_FAIL ? "val en rojo" : 'val'),
      live(() => (st.fail ? V(ox - 3, 9.6, 0.3) : null), () => `n = ${M.FIRST_FAIL}: ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}, no es primo`, "vec red"));
    ups.push(s => {
      st = M.openAt(M.T(s, 'open'));
      bars.forEach((m, i) => { m.visible = i <= st.k; paint(m, i === M.FIRST_FAIL ? 'red' : 'blue'); });
    });
  }

  // ---------- 2.1 direct proof: 7 + 5, two odd numbers as pairs plus one ----------
  {
    const ox = ST.direct, u = 1.0;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const og = asm('odds', root, { title: "Dos números impares", sub: "2a + 1 y 2b + 1: pares y una unidad sobrante" });
    const [m7, m5] = M.ODD, a = M.halves(m7), b = M.halves(m5);
    // 7: columns 0 … a, both rows except the extra in the bottom row of column a; 5: its extra in the top row of column 0
    const tiles7 = [], tiles5 = [];
    for (let c = 0; c <= a; c++) for (let r = 0; r < 2; r++) if (!(c === a && r === 1)) tiles7.push([c, r, block(og, `Unidad de ${m7}`, c === a ? 'red' : 'blue')]);
    for (let c = 0; c <= b; c++) for (let r = 0; r < 2; r++) if (!(c === 0 && r === 0)) tiles5.push([c, r, block(og, `Unidad de ${m5}`, c === 0 ? 'red' : 'blue')]);
    let st = M.directAt(0);
    const X7 = ox - 7, Y = 4.2;
    labels.push(mark(`${m7} = 2·${a} + 1`, V(X7, Y + 3.0, 0.3), 'vec'), live(() => (st.join < 0.05 ? V(ox + 2.5, Y + 3.0, 0.3) : null), () => `${m5} = 2·${b} + 1`, 'vec'),
      live(() => (st.join > 0.5 ? V(ox - 3, Y - 1.6, 0.3) : null), () => `${m7} + ${m5} = 2(${a} + ${b} + 1) = ${M.SUM}: par`, "vec red"));
    ups.push(s => {
      st = M.directAt(M.T(s, 'direct'));
      const X5 = ox + 2.5 + (X7 + a * u - (ox + 2.5)) * st.join;
      tiles7.forEach(([c, r, m]) => place(m, X7 + c * u, Y + r * u, u * 0.9, u * 0.9));
      tiles5.forEach(([c, r, m]) => place(m, X5 + c * u, Y + r * u, u * 0.9, u * 0.9, 0.12 + 0.25 * (1 - st.join)));
    });
  }

  // ---------- 2.2 contradiction: Euclid, the first k primes multiplied, plus 1 ----------
  {
    const ox = ST.contra, P = M.PRIMES;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const pg = asm('primes', root, { title: "Una lista finita de primos", sub: "supón que estos fueran todos" });
    const pt = P.map((p, i) => tile(pg, [ox - 7.2 + i * 1.7, 7.8, 0], 1.4, 1.1, { name: `Primo ${p}` }));
    const ng = asm('euclidN', root, { title: "N = su producto + 1", sub: "deja residuo 1 al dividir entre cada uno" });
    const nt = tile(ng, [ox - 3, 4.6, 0], 7.6, 1.3, { pal: 'base', name: 'N' });
    void nt;
    const fg = asm('newPrime', root, { title: "Un factor primo de N", sub: "no está en la lista: la contradicción" });
    const ft = [0, 1].map(i => { const m = tile(fg, [ox + 4.6 + i * 2.6, 4.6, 0], 2.2, 1.3, { pal: 'red', name: "Factor primo de N" }); m.userData.home = null; return m; });
    let st = M.contraAt(0);
    const row = () => M.EUCLID[st.k - 1];
    labels.push(...P.map((p, i) => live(() => pt[i].position.clone().setZ(0.5), () => String(p), i < st.k ? 'val' : 'val grey')),
      live(() => V(ox - 3, 4.6, 0.5), () => `N = ${P.slice(0, st.k).join(' · ')} + 1 = ${row()[1]}`, 'val'),
      ...[0, 1].map(i => live(() => (row()[2][i] && st.w > 0.4 ? ft[i].position.clone().setZ(0.5) : null), () => String(row()[2][i]), 'val')),
      live(() => (st.w > 0.4 ? V(ox + 3.4, 2.9, 0.3) : null), () => (row()[2].length > 1 ? `${row()[1]} = ${row()[2].join(' × ')}: no es primo, pero tiene factores nuevos` : `${row()[1]} es primo: un primo nuevo`), 'mark'),
      live(() => V(ox - 4, 2.9, 0.3), () => `residuo 1 al dividir entre ${P.slice(0, st.k).join(', ')}`, 'mark'));
    ups.push(s => {
      st = M.contraAt(M.T(s, 'contra'));
      pt.forEach((m, i) => paint(m, i < st.k ? 'blue' : 'paper'));
      ft.forEach((m, i) => { m.visible = st.w > 0.4 && i < row()[2].length; });
    });
  }

  // ---------- 2.3 induction: the staircase 1 + 2 + … + n and its copy ----------
  {
    const ox = ST.induct, u = 0.95, N = M.NMAX, X0 = ox - 6.5, Y0 = 1.2;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const sg = asm('stairs', root, { title: "1 + 2 + … + n", sub: "una escalera de n columnas" });
    const cg = asm('copy', root, { title: "Una segunda escalera, volteada", sub: "juntas: un rectángulo de n por (n + 1)" });
    const stairs = [], copy = [];
    for (let c = 0; c < N; c++) for (let r = 0; r <= N; r++) { stairs.push([c, r, block(sg, "Cuadro de la escalera", 'blue')]); copy.push([c, r, block(cg, "Cuadro de la copia", 'red')]); }
    let st = M.inductAt(0);
    labels.push(live(() => V(X0 - 0.5, Y0 + (N + 1) * u + 1.0, 0.3), () => `1 + … + ${st.n} = ${M.triSum(st.n)}`, "vec blue"),
      live(() => (st.copy > 0.5 ? V(X0 + N * u + 1.2, Y0 + (N + 1) * u / 2, 0.3) : null), () => `2 × (1 + … + ${st.n}) = ${st.n} × ${st.n + 1}, so 1 + … + ${st.n} = ${st.n}·${st.n + 1}/2 = ${M.tri(st.n)}`, "vec red"));
    ups.push(s => {
      st = M.inductAt(M.T(s, 'induct'));
      const n = st.n, slide = (1 - st.copy) * 5;
      stairs.forEach(([c, r, m]) => { m.visible = c < n && r <= c; place(m, X0 + c * u, Y0 + r * u, u * 0.9, u * 0.9); });
      // the copy: column c holds n − c squares, stacked from the top of the n + 1 tall rectangle down
      copy.forEach(([c, r, m]) => { m.visible = st.copy > 0.02 && c < n && r < n - c; place(m, X0 + c * u + slide, Y0 + (n - r) * u, u * 0.9, u * 0.9); });
    });
  }

  // ---------- 2.4 strong induction: postage from 4-cent and 5-cent stamps ----------
  {
    const ox = ST.strong, u = 0.42, X0 = ox - 6.5;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const rg = asm('stampRows', root, { title: "Franqueo de n centavos", sub: "estampillas de 4 y de 5 centavos, n = 12 a 19" });
    const rows = M.SROWS.map((n, i) => {
      const y = 9.3 - i * 1.12, ss = M.strongRow(n);
      let x = X0;
      const ms = ss.map((v, j) => { const w = v * u, m = tile(rg, [x + w / 2, y, 0], w - 0.08, 0.8, { pal: n < M.FROM + 4 ? 'blue' : j === ss.length - 1 ? 'red' : 'paper', name: `Estampilla de ${v} centavos` }); m.userData.home = null; x += w; return m; });
      labels.push(mark(`${n}¢`, V(X0 - 0.9, y, 0.3), 'val'), mark(ss.join(' + '), V(X0 + 10, y, 0.3), n < M.FROM + 4 ? 'val' : 'val grey'));
      return ms;
    });
    let st = M.strongAt(0);
    labels.push(mark("casos base", V(ox + 7.6, 9.3 - 1.5 * 1.12, 0.3), "vec blue"), mark("fila n − 4, más una estampilla de 4¢", V(ox + 7.0, 9.3 - 5.5 * 1.12, 0.3), "vec red"));
    ups.push(s => { st = M.strongAt(M.T(s, 'strong')); rows.forEach((ms, i) => ms.forEach(m => { m.visible = i < st.rows && st.fade > 0.02; })); });
  }

  // ---------- 2.5 the flawed induction: horses ----------
  {
    const ox = ST.horses, u = 1.6, X0 = ox - 6;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const hg = asm('horses', root, { title: "n + 1 caballos", sub: "dividida en los primeros n y los últimos n" });
    const hs = Array.from({ length: M.HMAX }, (_, i) => { const m = tile(hg, [X0 + i * u, 5, 0], 1.3, 1.3, { name: `Caballo ${i + 1}`, d: 0.3 }); m.userData.home = null; return m; });
    const sg = asm('overlap', root, { title: "Los dos grupos", sub: "deben compartir un caballo para que el paso funcione" });
    const A = block(sg, "Últimos n caballos", 'blue'), B = block(sg, "Primeros n caballos", 'red');
    let st = M.horsesAt(0);
    labels.push(live(() => V(X0 - 0.7, 6.9, 0.3), () => `first ${st.n1 - 1}`, "vec red"), live(() => V(X0 - 0.7, 3.1, 0.3), () => `last ${st.n1 - 1}`, "vec blue"),
      live(() => V(ox - 1.5, 1.6, 0.3), () => (st.n1 === 2 ? "n + 1 = 2: los grupos no comparten ningún caballo. El paso falla." : (M.overlap(st.n1) > 1 ? `n + 1 = ${st.n1}: comparten ${M.overlap(st.n1)} caballos` : `n + 1 = ${st.n1}: comparten 1 caballo`)), st.n1 === 2 ? "vec red" : 'vec'),
      ...hs.map((m, i) => live(() => (i < st.n1 ? m.position.clone().setZ(0.6) : null), () => String(i + 1), 'val')));
    ups.push(s => {
      st = M.horsesAt(M.T(s, 'horses'));
      const n = st.n1 - 1;
      hs.forEach((m, i) => { m.visible = i < st.n1; m.position.set(X0 + i * u, 5, 0.15); paint(m, st.n1 === 2 && st.fail ? 'base' : 'paper'); });
      // first n: a band above the row; last n: a band below
      place(B, X0 + (n - 1) * u / 2, 6.25, n * u - 0.1, 0.35, 0.05, 0.1);
      place(A, X0 + u + (n - 1) * u / 2, 3.75, n * u - 0.1, 0.35, 0.05, 0.1);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
