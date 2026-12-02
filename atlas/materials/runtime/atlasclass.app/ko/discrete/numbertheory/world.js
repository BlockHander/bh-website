// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Each scene stands on
// an upright board: a clock face for arithmetic mod 12, the sieve of Eratosthenes on 1 to 50, a 48 by 18 rectangle
// cut into squares by the Euclidean algorithm, the multiplication table mod 7, the powers of 3 stepping around a
// circle of the residues mod 7, and a message passing through RSA's two keys.
// Color code: blue is what is settled (the primes found, a full square cut, a residue reached, the plain message);
// red is the step being taken (the clock hand, the sieving prime, the gcd-sized square, the row of the table, the
// current power, the ciphertext).
import * as THREE from 'three';
import { part, cyl } from '../engine/parts.js';
import { V, mark, live, sheet, tile, vertex, rod, setRod, paint, token, grid } from '../dm.js';
import * as M from './model.js';

export const ST = { open: 0, sieve: 40, gcd: 80, table: 120, powers: 160, rsa: 200 };
const ring = (c, R, n, k) => { const a = k / n * Math.PI * 2; return V(c.x + R * Math.sin(a), c.y + R * Math.cos(a), c.z); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the clock ----------
  {
    const ox = ST.open, c = V(ox - 2, 5, 0), R = 3.8;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "게시판");
    const cg = asm('clock', root, { title: "시계: mod 12 정수", sub: "11 다음은 0(12로 씀)" });
    part(cg, cyl(4.6, 0.12, 72), { pal: 'paper', name: "시계 문자판", pos: [c.x, c.y, 0.06], rot: [Math.PI / 2, 0, 0] });
    for (let k = 0; k < M.CLOCK; k++) { const p = ring(c, R, M.CLOCK, k); vertex(cg, p, { r: 0.18, pal: 'dark', name: `${k || 12}시` }); }
    const hg = asm('hand', root, { title: "바늘", sub: `${M.START} + ${M.ADD} = ${M.START + M.ADD} ≡ ${M.END} (mod 12)` });
    const hand = rod(hg, { r: 0.1, pal: 'red', tone: 'hi', name: "시침" });
    vertex(hg, c, { r: 0.3, pal: 'ink', name: "중심" });
    let st = M.openAt(0);
    labels.push(...Array.from({ length: M.CLOCK }, (_, k) => mark(String(k || 12), ring(c, R - 0.85, M.CLOCK, k).setZ(0.4), 'val')),
      live(() => V(ox + 5.6, 6.2, 0.3), () => (st.done ? `${M.START} + ${M.ADD} = ${M.START + M.ADD} ≡ ${M.END} (mod ${M.CLOCK})` : `${M.START} + ${Math.round(st.h - M.START)}시간`), "vec red"));
    ups.push(s => { st = M.openAt(M.T(s, 'open')); setRod(hand, c.clone().setZ(0.4), ring(c, R - 1.5, M.CLOCK, st.h).setZ(0.4)); });
  }

  // ---------- 5.1 the sieve ----------
  {
    const ox = ST.sieve, cw = 1.5;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "게시판");
    const sg = asm('sieve', root, { title: "1부터 50까지의 수", sub: "각 소수의 배수를 차례로 지움" });
    const G = grid(sg, [ox - 4.5 * (cw + 0.12), 8.4, 0], 5, 10, { cw, ch: 1.2, names: (i, j) => String(i * 10 + j + 1) });
    let st = M.sieveAt(0);
    labels.push(...Array.from({ length: M.SIEVE_N }, (_, i) => mark(String(i + 1), G.cell(Math.floor(i / 10), i % 10, 0.35), 'val')),
      live(() => V(ox, 1.4, 0.3), () => (st.done ? `${M.SIEVE_N} 이하의 소수 ${M.PRIMES.length}개` : st.k < M.SIEVERS.length ? `${M.SIEVERS[st.k]}의 배수를 지우는 중` : ''), st.done ? "vec blue" : "vec red"));
    ups.push(s => {
      st = M.sieveAt(M.T(s, 'sieve'));
      for (let n = 1; n <= M.SIEVE_N; n++) {
        const by = M.crossedBy(n), bi = by ? M.SIEVERS.indexOf(by) : -1, i = Math.floor((n - 1) / 10), j = (n - 1) % 10;
        const crossed = n === 1 || (bi >= 0 && (bi < st.k || (bi === st.k && n <= by + st.w * M.SIEVE_N)));
        const sieving = st.k < M.SIEVERS.length && n === M.SIEVERS[st.k];
        const known = M.isPrime(n) && (st.done || M.SIEVERS.indexOf(n) >= 0 && M.SIEVERS.indexOf(n) < st.k);
        if (sieving) G.paint(i, j, 'red'); else if (crossed && st.fade > 0.05) G.paint(i, j, 'dark', 0.35); else G.paint(i, j, known ? 'blue' : 'paper');
        G.tiles[i][j].position.z = (crossed && st.fade > 0.05 ? 0.02 : 0.07);
      }
    });
  }

  // ---------- 5.2 the Euclidean algorithm as squares ----------
  {
    const ox = ST.gcd, u = 1 / 3, X0 = ox - M.GA * u / 2, Y0 = 2.6;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "게시판");
    const rg = asm('rect', root, { title: `${M.GA} × ${M.GB} 직사각형`, sub: "들어가는 가장 큰 정사각형을 계속 잘라 냄" });
    tile(rg, [ox, Y0 + M.GB * u / 2, 0], M.GA * u, M.GB * u, { pal: 'base', name: "직사각형", d: 0.06 });
    const qg = asm('squares', root, { title: "정사각형들", sub: "마지막의 가장 작은 변이 최대공약수" });
    const sq = M.SQUARES.map(([x, y, a]) => { const m = tile(qg, [X0 + (x + a / 2) * u, Y0 + (y + a / 2) * u, 0], a * u - 0.08, a * u - 0.08, { pal: a === M.GCD ? 'red' : a === M.GB ? 'blue' : 'paper', name: `${a} × ${a} 정사각형`, d: 0.2 }); m.userData.home = null; return m; });
    let st = M.gcdAt(0);
    labels.push(...M.SQUARES.map(([x, y, a], i) => live(() => (i < st.k ? V(X0 + (x + a / 2) * u, Y0 + (y + a / 2) * u, 0.4) : null), () => String(a), 'val')),
      mark(String(M.GA), V(ox, Y0 - 0.6, 0.3), 'tick'), mark(String(M.GB), V(X0 - 0.5, Y0 + M.GB * u / 2, 0.3), 'tick'),
      ...M.STEPS.map(([a, b, q, r], i) => live(() => (st.k >= [2, 3, 5][i] ? V(ox, 9.9 - i * 0.8, 0.3) : null), () => `${a} = ${q} · ${b} + ${r}`, 'val')),
      live(() => (st.k >= M.SQUARES.length ? V(ox + 5, Y0 + M.GB * u + 0.8, 0.3) : null), () => `gcd(${M.GA}, ${M.GB}) = ${M.GCD}`, "vec red"));
    ups.push(s => { st = M.gcdAt(M.T(s, 'gcd')); sq.forEach((m, i) => { m.visible = i < st.k; }); });
  }

  // ---------- 5.3 multiplication mod 7 ----------
  {
    const ox = ST.table, n = M.P7 - 1, cw = 1.5, x0 = ox - (n - 1) * (cw + 0.12) / 2 + 0.6;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "게시판");
    const tg = asm('modTable', root, { title: "mod 7 곱셈", sub: "각 행에 0이 아닌 나머지가 한 번씩 있음" });
    const G = grid(tg, [x0, 8.2, 0], n, n, { cw, ch: 1.05, names: (i, j) => `${i + 1} · ${j + 1} mod 7` });
    let st = M.tableAt(0);
    labels.push(...M.ROWS7.flatMap((row, i) => row.map((v, j) => mark(String(v), G.cell(i, j, 0.35), 'val'))),
      ...Array.from({ length: n }, (_, k) => mark(String(k + 1), G.cell(-1, k).add(V(0, 0.1, 0)), 'val grey')),
      ...Array.from({ length: n }, (_, k) => mark(String(k + 1), G.cell(k, -1).add(V(0.3, 0, 0)), 'val grey')),
      mark('×', G.cell(-1, -1).add(V(0.3, 0.1, 0)), 'val'),
      live(() => V(ox, 1.4, 0.3), () => `${st.r + 1} · ${M.inverse(st.r + 1, M.P7)} ≡ 1: ${st.r + 1}의 역원은 ${M.inverse(st.r + 1, M.P7)}`, "vec red"));
    ups.push(s => { st = M.tableAt(M.T(s, 'table')); M.ROWS7.forEach((row, i) => row.forEach((v, j) => G.paint(i, j, i === st.r ? (v === 1 ? 'blue' : 'red') : 'paper'))); });
  }

  // ---------- 5.4 powers of 3 mod 7 ----------
  {
    const ox = ST.powers, c = V(ox - 2.5, 5, 0), R = 3.8;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "게시판");
    const rg = asm('residues', root, { title: "mod 7의 나머지", sub: "0, 1, …, 6을 원 위에" });
    const vs = Array.from({ length: M.P7 }, (_, k) => vertex(rg, ring(c, R, M.P7, k), { r: 0.5, name: `${k}` }));
    const pg = asm('powers', root, { title: "3의 거듭제곱", sub: "한 단계마다 3을 곱함: 3, 2, 6, 4, 5, 1" });
    const steps = M.POWERS.map(() => rod(pg, { r: 0.07, pal: 'blue', tone: 'hi', name: "3을 곱함" }));
    const tk = token(pg, { pal: 'red', r: 0.32, name: "현재의 거듭제곱" });
    let st = M.powersAt(0);
    const from = i => (i ? M.POWERS[i - 1] : 1);
    labels.push(...Array.from({ length: M.P7 }, (_, k) => mark(String(k), ring(c, R, M.P7, k).setZ(0.5), 'val')),
      ...M.POWERS.map((v, i) => live(() => (i < st.k ? V(ox + 6.0, 9.0 - i * 0.95, 0.3) : null), () => `3${['¹', '²', '³', '⁴', '⁵', '⁶'][i]} ≡ ${v}`, i === M.P7 - 2 ? "vec red" : 'vec')));
    const tmp = V();
    ups.push(s => {
      st = M.powersAt(M.T(s, 'powers'));
      steps.forEach((r, i) => { r.visible = i < st.k; const A = ring(c, R, M.P7, from(i)).setZ(0.35), B = ring(c, R, M.P7, M.POWERS[i]).setZ(0.35), d = B.clone().sub(A).normalize().multiplyScalar(0.6); setRod(r, A.add(d), B.sub(d)); });
      vs.forEach((m, k) => paint(m, M.POWERS.slice(0, st.k).includes(k) ? 'blue' : 'paper'));
      const i = Math.min(st.k, M.POWERS.length - 1), a = ring(c, R, M.P7, from(i)).setZ(0.5), b = ring(c, R, M.P7, M.POWERS[i]).setZ(0.5);
      tk.position.copy(st.k >= M.POWERS.length ? b : tmp.lerpVectors(a, b, st.w));
    });
  }

  // ---------- 5.5 RSA ----------
  {
    const ox = ST.rsa, R = M.RSA, Y = 5.6, xs = [ox - 7.5, ox - 3.75, ox, ox + 3.75, ox + 7.5];
    sheet(root, [ox, 5, -0.2], 20, 10.5, "게시판");
    const mg = asm('message', root, { title: "메시지", sub: `m < n인 수: 여기서는 ${R.m}` });
    tile(mg, [xs[0], Y, 0], 2.6, 1.6, { pal: 'blue', name: "메시지" }); tile(mg, [xs[4], Y, 0], 2.6, 1.6, { pal: 'blue', name: "복원된 메시지" });
    const kg = asm('keys', root, { title: "두 개의 키", sub: `공개 (n, e) = (${R.n}, ${R.e}); 개인 d = ${R.d}` });
    tile(kg, [xs[1], Y, 0], 2.4, 2.4, { pal: 'base', name: "공개 키", d: 0.4 }); tile(kg, [xs[3], Y, 0], 2.4, 2.4, { pal: 'ink', name: "개인 키", d: 0.4 });
    const cg = asm('cipher', root, { title: "암호문", sub: `c = m^e mod n = ${R.c}` });
    tile(cg, [xs[2], Y, 0], 2.6, 1.6, { pal: 'red', name: "암호문" });
    const tk = token(cg, { pal: 'red', r: 0.32, name: "전송 중" });
    let st = M.rsaAt(0);
    labels.push(mark(String(R.m), V(xs[0], Y, 0.6), 'vec'), live(() => (st.go1 > 0.95 ? V(xs[2], Y, 0.6) : null), () => String(R.c), 'vec'), live(() => (st.go2 > 0.95 ? V(xs[4], Y, 0.6) : null), () => String(R.back), 'vec'),
      mark(`(n, e) = (${R.n}, ${R.e})`, V(xs[1], Y + 2.0, 0.3), 'val'), mark(`d = ${R.d}`, V(xs[3], Y + 2.0, 0.3), 'val'),
      mark(`${R.m}<sup>${R.e}</sup> mod ${R.n} = ${R.c}`, V((xs[0] + xs[2]) / 2, Y - 2.2, 0.3), 'val'), mark(`${R.c}<sup>${R.d}</sup> mod ${R.n} = ${R.back}`, V((xs[2] + xs[4]) / 2, Y - 3.0, 0.3), 'val'),
      mark("누구나 암호화할 수 있음", V(xs[1], 2.2, 0.3), 'mark'), mark("주인만 복호화할 수 있음", V(xs[3], 1.6, 0.3), 'mark'),
      mark(`n = ${R.p} × ${R.q}`, V(ox, 9.8, 0.3), "vec red"));
    ups.push(s => {
      st = M.rsaAt(M.T(s, 'rsa'));
      const g = st.go2 > 0 ? 2 + 2 * st.go2 : 2 * st.go1, i = Math.min(3, Math.floor(g)), w = g - i;
      tk.position.set(xs[i] + (xs[Math.min(4, i + 1)] - xs[i]) * w, Y + 1.4 + 0.5 * Math.sin(Math.PI * w), 0.6); tk.visible = st.fade > 0.05;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
