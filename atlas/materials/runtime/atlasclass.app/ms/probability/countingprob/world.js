// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: red is the event or the thing being counted (A, the path, the match, the shared birthday); blue a
// second event or the total it is counted against. Graph paper from the kit; coins, a tree of rods, Pascal's tiles,
// a year as a ring of days, letters and envelopes, balls in boxes built here from parts. Every random outcome comes
// from model.js (seeded).
import * as THREE from 'three';
import { graphBoard, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import { mark, live, small, grey, ball, block, dashed, named, pmfBoard } from '../prob.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { coins: 0, tree: 30, pascal: 60, birthday: 92, match: 124, stars: 154 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- 1.1 three tosses: the 8 outcomes, and the events A (at least two heads) and B (first is heads) ----------
  {
    const x0 = ST.coins, rowY = i => 6.4 - i * 0.82, coinX = j => x0 - 6.4 + j * 0.62;
    const coinGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.07, 28).rotateX(Math.PI / 2);
    const og = asm('outcomes', root, { title: "Ruang sampel", sub: "kesemua 8 kesudahan bagi tiga lambungan, sama kemungkinan" });
    const ag = asm('eventA', root, { title: "Peristiwa A", sub: `sekurang-kurangnya dua kepala: ${M.NA} daripada 8 kesudahan` });
    const bgp = asm('eventB', root, { title: "Peristiwa B", sub: `lambungan pertama kepala: ${M.NB} daripada 8` });
    M.OUT.forEach((o, i) => {
      part(M.inA(o) ? ag : og, box(2.2, 0.66, 0.04, 0.02), { pal: M.inA(o) ? 'red' : 'board', tone: 'lo', name: M.word(o), pos: [coinX(1), rowY(i), -0.2] });
      o.forEach((h, j) => part(og, coinGeo, { pal: h ? 'ink' : 'paper', tone: 'mid', name: h ? "Kepala" : "Ekor", pos: [coinX(j), rowY(i), 0.06] }));
      labels.push(small(M.word(o), () => V(coinX(2) + 0.85, rowY(i), 0)));
    });
    labels.push(mark("tiga lambungan", () => V(coinX(0) - 0.3, rowY(0) + 0.8, 0), 'board'), small("● kepala&ensp;○ ekor", () => V(coinX(1), rowY(7) - 0.7, 0)));
    // the same outcomes as points of S, sorted into the regions of A and B
    const c = V(x0 + 3.0, 3.5, 0), W = 7.0, H = 5.4;
    part(og, box(W, H, 0.05, 0.02), { pal: 'board', tone: 'lo', pos: [c.x, c.y, -0.03], name: "Ruang sampel S" });
    const flat = new THREE.CircleGeometry(1, 72), C = { A: [c.x - 0.9, c.y, 1.9], B: [c.x + 1.0, c.y, 1.9] };
    for (const [k, g, pal] of [['A', ag, 'red'], ['B', bgp, 'blue']]) {
      const [cx, cy, r] = C[k];
      const m = part(g, flat, { pal, tone: 'mid', name: `Peristiwa ${k}`, mat: shadeMat(pal, { opacity: 0.3 }) });
      m.scale.setScalar(r); m.position.set(cx, cy, 0.02); m.userData.noEdge = true; m.material.depthWrite = false;
      part(g, new THREE.TorusGeometry(r, 0.03, 8, 96), { pal, tone: 'hi', name: `Peristiwa ${k}`, pos: [cx, cy, 0.03] });
    }
    const spots = { HHH: [0.05, 0.75], HHT: [0.05, 0], HTH: [0.05, -0.75], THH: [-1.75, 0], HTT: [1.95, 0], TTH: [-2.9, -2.2], THT: [0, -2.25], TTT: [2.9, -2.2] };
    labels.push(...Object.entries(spots).map(([w, [x, y]]) => mark(w, () => c.clone().add(V(x, y, 0.2)))),
      mark('A', () => c.clone().add(V(-2.6, 1.75, 0.2)), "vec red"), mark('B', () => c.clone().add(V(2.75, 1.75, 0.2)), "vec blue"),
      mark('S', () => c.clone().add(V(-W / 2 + 0.3, H / 2 - 0.3, 0.2))));
    // tosses, one after another: a ring round the outcome that came up, and a tally of A
    const tg = asm('toss', root, { title: "Satu lambungan tiga syiling", sub: "ia mendarat pada satu daripada 8 kesudahan, secara rawak" });
    const ring = part(tg, box(2.5, 0.8, 0.04, 0.03), { pal: 'ink', tone: 'hi', name: "Kesudahan ini", mat: shadeMat('ink', { opacity: 0.18 }) }); ring.userData.home = null;
    let k = 0;
    labels.push(live(() => V(coinX(1), rowY(7) - 1.3, 0), () => `lambungan ${k + 1}: ${M.word(M.OUT[M.TOSSES[k]])}&ensp;·&ensp;A setakat ini ${M.hitsA(k)} daripada ${k + 1}`, 'board'));
    ups.push(s => {
      const cl = M.clk(s, 'coins'); k = M.tossIdx(cl);
      const u = (cl % M.COINS.each) / M.COINS.each;
      ring.position.set(coinX(1), rowY(M.TOSSES[k]), -0.1);
      ring.scale.set(1 + 0.08 * (1 - M.smooth(u / 0.3)), 1, 1);
    });
  }

  // ---------- 1.2 the multiplication rule: a tree of 3 shirts × 4 pants × 2 shoes = 24 outfits ----------
  {
    const x0 = ST.tree, ys = (n, gap) => Array.from({ length: n }, (_, i) => 3.4 + (i - (n - 1) / 2) * gap);
    const L0 = [V(x0 - 6.5, 3.4, 0)], L1 = ys(3, 2.56).map(y => V(x0 - 3.2, y, 0)), L2 = ys(12, 0.64).map(y => V(x0 + 0.1, y, 0)), L3 = ys(24, 0.32).map(y => V(x0 + 3.4, y, 0));
    const bg = asm('branches', root, { title: "Pokok pilihan", sub: "3 baju, kemudian 4 seluar bagi setiap satu, kemudian 2 pasang kasut bagi setiap satu" });
    L1.forEach(p => setRod(rod(bg, { r: 0.04, pal: 'ink', name: "Sehelai baju" }), L0[0], p));
    L2.forEach((p, j) => setRod(rod(bg, { r: 0.03, pal: 'ink', name: "Seluar" }), L1[j >> 2], p));
    L3.forEach((p, j) => setRod(rod(bg, { r: 0.02, pal: 'dark', name: "Kasut" }), L2[j >> 1], p));
    for (const [Ls, r] of [[L0, 0.13], [L1, 0.12], [L2, 0.09], [L3, 0.07]]) Ls.forEach(p => { const m = ball(bg, r, 'ink', "Pilihan"); m.position.copy(p); });
    const pg = asm('path', root, { title: "Satu pasang pakaian", sub: "satu laluan dari akar ke daun: baju, kemudian seluar, kemudian kasut" });
    const pr = [0, 1, 2].map(() => rod(pg, { r: 0.07, pal: 'red', name: "Pakaian ini" })), tip = ball(pg, 0.13, 'red', "Pakaian ini");
    const SH = ['white', 'blue', 'striped'], PA = ['jeans', 'khakis', 'black', 'gray'], SO = ['sneakers', 'boots'];
    let j = 0;
    labels.push(mark("3 baju", () => V(L1[0].x, 8.1, 0)), mark("× 4 seluar setiap satu", () => V(L2[0].x, 8.1, 0)), mark("× 2 kasut setiap satu", () => V(L3[0].x, 8.1, 0)),
      mark(`= ${M.LEAVES} pasang pakaian`, () => V(L3[0].x, -1.2, 0), "vec red"),
      live(() => V(x0 + 4.4, 3.4, 0), () => { const [a, b, c] = M.pathOf(j); return `pakaian ${j + 1} daripada ${M.LEAVES}<br>baju ${SH[a]}<br>${PA[b]}<br>${SO[c]}`; }, 'board'));
    ups.push(s => {
      j = M.leafIdx(M.clk(s, 'tree'));
      const [a, b] = M.pathOf(j), pts = [L0[0], L1[a], L2[a * 4 + b], L3[j]];
      pr.forEach((m, i) => setRod(m, pts[i].clone().setZ(0.08), pts[i + 1].clone().setZ(0.08)));
      tip.position.copy(L3[j]).setZ(0.1);
    });
  }

  // ---------- 1.3 Pascal's triangle: C(n, k) = C(n − 1, k − 1) + C(n − 1, k) ----------
  {
    const x0 = ST.pascal, N = M.ROWN, at = (n, k) => V(x0 + (k - n / 2) * 1.02, 7.0 - n * 0.86, 0);
    const tg = asm('triangle', root, { title: "Segi tiga Pascal", sub: "baris n mengandungi C(n, 0), C(n, 1), …, C(n, n)" });
    const rg = asm('row8', root, { title: `Baris ${N}`, sub: `C(${N}, k): cara memilih k daripada ${N}; ia berjumlah 2⁸ = ${2 ** N}` });
    const tile = box(0.94, 0.7, 0.12, 0.04);
    for (let n = 0; n <= N; n++) for (let k = 0; k <= n; k++) {
      const p = at(n, k);
      part(n === N ? rg : tg, tile, { pal: n === N ? 'blue' : 'paper', tone: 'mid', name: `C(${n}, ${k}) = ${M.choose(n, k)}`, pos: [p.x, p.y, 0.06] });
      labels.push(mark(n === N ? `<span style="color:${COLOR.paper}">${M.choose(n, k)}</span>` : `${M.choose(n, k)}`, () => at(n, k).add(V(0, 0, 0.2))));
    }
    labels.push(...[0, 2, 4, 6, 8].map(n => small(`n = ${n}`, () => at(n, 0).add(V(-1.2, 0, 0)))));
    // the rule, lit one tile of row 8 at a time: its two parents add to it
    const hg = asm('pascalRule', root, { title: "Setiap nombor ialah hasil tambah dua nombor di atasnya", sub: "pilih k daripada 8: sama ada orang 8 dipilih (pilih k − 1 lagi daripada 7) atau tidak (pilih k daripada 7)" });
    const hi = [0, 1, 2].map(i => { const m = part(hg, box(0.98, 0.74, 0.14, 0.04), { pal: 'red', tone: 'hi', name: i ? "Satu induk" : 'C(8, k)' }); m.userData.home = null; return m; });
    let k = 0;
    labels.push(live(() => V(x0 + 3.3, 7.1, 0), () => `C(8, ${k}) = ${k ? `C(7, ${k - 1}) + ` : ''}${k < N ? `C(7, ${k})` : ''}<br>${M.choose(N, k)} = ${k ? `${M.choose(N - 1, k - 1)}${k < N ? ' + ' : ''}` : ''}${k < N ? M.choose(N - 1, k) : ''}`, 'board'));
    ups.push(s => {
      k = M.pascalK(M.clk(s, 'pascal'));
      hi[0].position.copy(at(N, k)).setZ(0.06);
      [[1, k - 1], [2, k]].forEach(([i, kk]) => { hi[i].visible = kk >= 0 && kk <= N - 1; if (hi[i].visible) hi[i].position.copy(at(N - 1, kk)).setZ(0.06); });
    });
  }

  // ---------- 1.4 the birthday problem: P(some two share a birthday) against n, and a room of 23 on the year ----------
  {
    const x0 = ST.birthday;
    const B = graphBoard(root, { at: [x0 - 9.2, 0, 0], x: [0, 60], y: [0, 1], unit: [0.17, 6.4], grid: [5, 0.1], ticks: [10, 0.2] });
    named(labels, B, { xName: "<i>n</i>, orang dalam bilik", yName: 'P(at least two share a birthday)' });
    const cg = asm('curve', root, { title: 'P(a shared birthday)', sub: "1 − (365 · 364 ⋯ (365 − n + 1)) / 365ⁿ" });
    const cv = liveCurve(B, cg, { n: 240, r: 0.045, pal: 'ink', name: 'P(match)' }), now = dot(cg, { pal: 'ink', r: 0.11, name: "n orang" });
    const hg = asm('half', root, { title: `n = ${M.HALF}`, sub: `bilik terkecil dengan peluang melebihi separuh: ${M.pMatch(M.HALF).toFixed(4)}` });
    setRod(rod(hg, { r: 0.03, pal: 'red', name: `n = ${M.HALF}` }), B.P(M.HALF, 0, 0.02), B.P(M.HALF, M.pMatch(M.HALF), 0.02));
    setRod(rod(hg, { r: 0.03, pal: 'red', name: '1/2' }), B.P(0, 0.5, 0.02), B.P(M.HALF, 0.5, 0.02));
    putAt(B, dot(hg, { pal: 'red', r: 0.13, name: `n = ${M.HALF}` }), M.HALF, M.pMatch(M.HALF), 0.08);
    let n = 1;
    labels.push(mark(`${M.HALF}`, () => B.P(M.HALF, 0).add(V(0, -0.3, 0)), "vec red"), mark(M.pMatch(M.HALF).toFixed(3), () => B.P(M.HALF, M.pMatch(M.HALF)).add(V(-0.75, 0.3, 0)), "vec red"),
      live(() => B.P(Math.max(n, 6), M.pMatch(n)).add(V(0.35, -0.4, 0)), () => `n = ${n}: ${M.pMatch(n).toFixed(3)}`));
    // the year as a ring of 365 days, a month a tick; the room's 23 people as balls on their birthdays
    const c = V(x0 + 5.2, 3.3, 0), R = 3.0, ang = d => Math.PI / 2 - 2 * Math.PI * (d + 0.5) / M.DAYS;
    const yg = asm('year', root, { title: "Tahun", sub: "365 hari, setiap hari lahir sama kemungkinan (29 Februari ditinggalkan)" });
    part(yg, new THREE.TorusGeometry(R, 0.05, 8, 180), { pal: 'dark', tone: 'mid', name: "Tahun", pos: [c.x, c.y, c.z] });
    const MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], NAMES = 'JFMAMJJASOND';
    let d0 = 0;
    MONTH.forEach((len, m) => {
      const a = ang(d0 - 0.5);
      setRod(rod(yg, { r: 0.02, pal: 'dark', name: "Satu bulan" }), c.clone().add(V(Math.cos(a) * (R - 0.22), Math.sin(a) * (R - 0.22), 0)), c.clone().add(V(Math.cos(a) * (R + 0.22), Math.sin(a) * (R + 0.22), 0)));
      const mid = ang(d0 + len / 2); labels.push(small(NAMES[m], () => c.clone().add(V(Math.cos(mid) * (R - 0.55), Math.sin(mid) * (R - 0.55), 0))));
      d0 += len;
    });
    const rg = asm('room', root, { title: `Sebuah bilik berisi ${M.HALF} orang`, sub: "setiap orang ialah sebiji bola pada hari lahirnya" });
    const sg = asm('shared', root, { title: "Hari lahir yang sama", sub: "dua orang pada hari yang sama: di sini ia berlaku dua kali" });
    const seen = new Map();
    const people = M.ROOM.map((d, i) => {
      const twin = M.SHARED.includes(d), stack = seen.get(d) ?? 0; seen.set(d, stack + 1);
      const m = ball(twin ? sg : rg, 0.16, twin ? 'red' : 'ink', twin ? "Berkongsi hari lahir" : "Seseorang");
      m.position.copy(c).add(V(Math.cos(ang(d)) * (R + 0.4 + stack * 0.34), Math.sin(ang(d)) * (R + 0.4 + stack * 0.34), 0.1));
      return m;
    });
    let shown = 1;
    labels.push(live(() => c.clone().add(V(0, 0.25, 0)), () => `${shown} orang<br>${M.PAIRS(shown)} pasangan`, 'board'));
    ups.push(s => {
      const cl = M.clk(s, 'birthday'); n = M.bdayN(cl); shown = M.roomN(cl);
      cv.set(x => { const a = Math.floor(x), u = x - a; return M.pMatch(a) * (1 - u) + M.pMatch(a + 1) * u; }, 0, Math.max(n, 0.5)); putAt(B, now, n, M.pMatch(n), 0.08);
      people.forEach((m, i) => { m.visible = i < shown; });
    });
  }

  // ---------- 1.5 the matching problem: P(at least one letter in its own envelope) → 1 − 1/e ----------
  {
    const x0 = ST.match, ns = Array.from({ length: 10 }, (_, i) => i + 1);
    const B = pmfBoard(root, labels, { at: [x0 - 8.2, 0, 0], xs: ns, ymax: 1, unit: [0.62, 6.0], grid: 0.1, tick: 0.2, xName: "<i>n</i>, surat dan sampul", yName: 'P(at least one match)' });
    const pg = asm('pn', root, { title: 'P(at least one match)', sub: "melalui rangkuman–kecualian: 1 − 1/2! + 1/3! − ⋯ ± 1/n!" });
    bars(B, pg, 10, { pal: 'blue', opacity: 1, name: 'P(at least one match)' }).set(ns.map(n => [B.vx(n) - 0.34, B.vx(n) + 0.34, M.pAnyMatch(n)]));
    const lg = asm('limit', root, { title: "1 − 1/e", sub: `had, ${M.LIMIT.toFixed(4)}: dicapai hingga 4 tempat pada n = 7` });
    setRod(rod(lg, { r: 0.03, pal: 'red', name: "1 − 1/e" }), B.P(0, M.LIMIT, 0.2), B.P(10, M.LIMIT, 0.2));
    labels.push(mark(`1 − 1/<i>e</i> = ${M.LIMIT.toFixed(3)}`, () => B.P(10, M.LIMIT).add(V(1.3, 0, 0)), "vec red"),
      ...[1, 2, 3, 4].map(n => small(M.pAnyMatch(n).toFixed(3), () => B.P(B.vx(n), M.pAnyMatch(n)).add(V(0, 0.22, 0)))));
    // six letters shuffled into six envelopes, shuffle after shuffle
    const N = M.MATCH.n, ex = i => x0 + 1.4 + i * 1.05, eg = asm('envelopes', root, { title: "Enam sampul", sub: "setiap satu beralamat: 1 hingga 6" });
    const lt = asm('letters', root, { title: "Enam surat", sub: "dimasukkan ke dalam sampul secara rawak: setiap satu daripada 720 susunan sama kemungkinan" });
    for (let i = 0; i < N; i++) { part(eg, box(0.9, 0.62, 0.12, 0.03), { pal: 'paper', tone: 'mid', name: `Sampul ${i + 1}`, pos: [ex(i), 2.2, 0] }); labels.push(small(`${i + 1}`, () => V(ex(i), 1.65, 0))); }
    const lets = Array.from({ length: N }, (_, i) => block(lt, 'ink', `Surat ${i + 1}`)), red = Array.from({ length: N }, (_, i) => block(lt, 'red', `Surat ${i + 1}, padanan`));
    let k = 0, last = M.PERMS[0], cur = M.PERMS[0], u = 1;
    labels.push(...Array.from({ length: N }, (_, i) => live(() => V(ex(cur.indexOf(i)), 3.5 + 0.5, 0.1), () => `${i + 1}`)),
      live(() => V(ex(2.5), 0.9, 0), () => `kocokan ${k + 1}, padanan: ${M.matchesOf(cur)}<br>sekurang-kurangnya satu setakat ini: ${M.anySoFar(k)} daripada ${k + 1}`, 'board'),
      mark('letter', () => V(ex(0) - 1.1, 3.5, 0)), mark('envelope', () => V(ex(0) - 1.25, 2.2, 0)));
    ups.push(s => {
      const cl = M.clk(s, 'match'); k = M.permIdx(cl); cur = M.PERMS[k]; last = M.PERMS[(k + M.MATCH.perms - 1) % M.MATCH.perms];
      u = M.smooth(((cl % M.MATCH.each) / M.MATCH.each) / 0.45);
      for (let i = 0; i < N; i++) {
        // letter i sits over envelope position cur.indexOf(i); it slides there from where it was
        const from = ex(last.indexOf(i)), to = ex(cur.indexOf(i)), x = from + (to - from) * u, y = 3.5 + 0.35 * Math.sin(Math.PI * u);
        const hit = cur[i] === i && u > 0.98;
        for (const [m, on] of [[lets[i], !hit], [red[i], hit]]) { m.visible = on; m.scale.set(0.62, 0.82, 0.08); m.position.set(x, y, 0.1); }
      }
    });
  }

  // ---------- 1.6 stars and bars: 7 identical balls into 4 boxes, and the code that counts them ----------
  {
    const x0 = ST.stars, N = M.STARS.n, K = M.STARS.k, bx = i => x0 - 4.5 + i * 3.0;
    const bg = asm('boxes', root, { title: "Empat kotak", sub: "boleh dibezakan: kotak 1, 2, 3, 4" });
    for (let i = 0; i < N; i++) {
      part(bg, box(2.4, 0.08, 0.9, 0.02), { pal: 'dark', tone: 'mid', name: `Kotak ${i + 1}`, pos: [bx(i), 1.0, 0] });
      for (const dx of [-1.2, 1.2]) part(bg, box(0.08, 2.6, 0.9, 0.02), { pal: 'dark', tone: 'lo', name: `Kotak ${i + 1}`, pos: [bx(i) + dx, 2.3, 0] });
      labels.push(small(`box ${i + 1}`, () => V(bx(i), 0.6, 0)));
    }
    const ballg = asm('balls', root, { title: "Tujuh bola yang serupa", sub: "hanya bilangan yang mendarat dalam setiap kotak yang penting" });
    const balls = Array.from({ length: K }, () => ball(ballg, 0.3, 'ink', "Bola", 'hi'));
    // the code: one symbol per ball (★) and per wall between boxes (|): 7 + 3 = 10 places, choose where the 3 walls go
    const cg = asm('code', root, { title: "Kod", sub: `bintang dan palang: 10 tempat, 3 daripadanya palang: C(10, 3) = ${M.WAYS}` });
    const cx = j => x0 - 4.95 + j * 1.1;
    for (let j = 0; j < N + K - 1; j++) part(cg, box(0.9, 0.06, 0.4, 0.02), { pal: 'board', tone: 'faint', name: "Satu tempat dalam kod", pos: [cx(j), -1.7, 0] });
    const stars = Array.from({ length: K }, () => ball(cg, 0.22, 'ink', "Satu bintang (sebiji bola)", 'hi')), walls = Array.from({ length: N - 1 }, () => rod(cg, { r: 0.07, pal: 'red', name: "Satu palang (satu dinding)" }));
    let k = 0;
    labels.push(live(() => V(x0, -2.75, 0), () => `${M.code(M.PLAYED[k])}&ensp;=&ensp;(${M.PLAYED[k].join(', ')})`, 'board'),
      mark(`${M.WAYS} ways`, () => V(x0, -3.5, 0), "vec red"));
    const posOf = w => { const out = []; w.forEach((c, i) => { for (let j = 0; j < c; j++) out.push(V(bx(i) + ((j % 3) - 1) * 0.68, 1.4 + Math.floor(j / 3) * 0.64, 0)); }); return out; };
    ups.push(s => {
      const cl = M.clk(s, 'stars'); k = M.starIdx(cl);
      const a = posOf(M.PLAYED[(k + M.STARS.shown - 1) % M.STARS.shown]), b = posOf(M.PLAYED[k]), u = M.smooth(((cl % M.STARS.each) / M.STARS.each) / 0.5);
      balls.forEach((m, i) => { m.position.lerpVectors(a[i], b[i], u); m.position.y += 0.6 * Math.sin(Math.PI * u); });
      // the code of this way: walls after each box but the last
      let j = 0, st = 0, wl = 0;
      M.PLAYED[k].forEach((c, i) => { for (let q = 0; q < c; q++) stars[st++].position.set(cx(j++), -1.25, 0); if (i < N - 1) { setRod(walls[wl++], V(cx(j), -1.65, 0), V(cx(j), -0.85, 0)); j++; } });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
