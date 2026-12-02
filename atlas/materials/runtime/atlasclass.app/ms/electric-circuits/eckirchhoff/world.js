// The figure: the chapter's ladder circuit (36 V, 2 Ω, 6 Ω, 1 Ω, 2 Ω) drawn again on most pages, each time with a
// different thing lit: its nodes, the currents meeting at one node, a walk round a loop, its step-by-step reduction.
// Colour code: red is current (charge dots, current arrows) and the page's subject; blue is the second quantity
// (loops and the potential walked round them, the second branch). Every number comes from model.js.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod } from '../kit.js';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], nodes: [30, 0], kcl: [60, 0], kvl: [90, 0], divider: [120, 0], cdivider: [150, 0], reduce: [180, 0], deltay: [210, 0] };

function board(root, { c, x, y, unit = 1, k = 1, grid = [1, 1], ticks = grid, names = {} }) {
  const at = [c[0] - (x[0] + x[1]) / 2 * unit, c[1] - (y[0] + y[1]) / 2 * k * unit, 0];
  const S = graphBoard(root, { at, x, y, unit: [unit, unit * k], grid, ticks });
  return Object.assign(S, { labels: S.tickLabels(names) });
}

// the ladder's corners, in a sheet's math units
const XS = -3.2, X2 = 0, X3 = 3, YT = 1.6, YB = -1.6;
const P1 = [XS, YT], P2 = [X2, YT], P3 = [X3, YT];
// the two current paths: through R2 (inner) and through R3 and R4 (outer), each round from the source's − terminal
const INNER = [[XS, YB], [XS, YT], [X2, YT], [X2, YB]], OUTER = [[XS, YB], [XS, YT], [X3, YT], [X3, YB]];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });

  // the ladder on its own sheet at world c, as one assembly (key, title, sub)
  function ladder(c, key, title, sub, { flows = true, values = true, unit = 0.75 } = {}) {
    const S = sheet(root, { c, x: [-4.3, 4.1], y: [-2.5, 2.6], unit }), K = schem(S);
    const g = asm(key, root, { title, sub }), at = () => g;
    K.vs(at('src'), [XS, YB], [XS, YT]);
    K.R(at('r1'), P1, P2); K.R(at('r2'), P2, [X2, YB]); K.R(at('r3'), P2, P3); K.R(at('r4'), P3, [X3, YB]);
    K.wire(at('wires'), [[XS, YB], [X3, YB]]); K.node(at('wires'), P2); K.node(at('wires'), [X2, YB]);
    if (flows) {
      const fi = K.flow(at('wires'), INNER, { n: 12 }), fo = K.flow(at('wires'), OUTER, { n: 16 });
      updates.push(c => { fi.set(M.flowPhase(c, 3)); fo.set(M.flowPhase(c, 6)); });
    }
    if (values) {
      mark(`${M.LAD.V} V`, () => S.P(XS - 0.75, 0)); mark(`${M.LAD.R1} Ω`, () => S.P(-1.6, YT + 0.5)); mark(`${M.LAD.R2} Ω`, () => S.P(X2 + 0.6, 0));
      mark(`${M.LAD.R3} Ω`, () => S.P(1.5, YT + 0.5)); mark(`${M.LAD.R4} Ω`, () => S.P(X3 + 0.6, 0));
    }
    return { S, K };
  }

  // ---------- opener: the ladder, its node voltages and its currents ----------
  {
    const { S } = ladder(SPOT.open, 'opLadder', "Litar tangga", "satu sumber, empat perintang, tiga nod di atas bumi");
    [[P1, M.V1], [P2, M.V2], [P3, M.V3]].forEach(([p, v]) => mark(`${fmt(v)} V`, () => S.P(p[0] + 0.15, p[1] + 0.45), "vec blue"));
    mark("0 V", () => S.P(0, YB - 0.45), "vec blue");
  }

  // ---------- 2.1 nodes, branches and loops ----------
  {
    const { S, K } = ladder(SPOT.nodes, 'ndBranches', `${M.COUNT.b} branches`, "setiap unsur (sumber dan empat perintang) ialah satu cabang", { flows: false });
    const nd = asm('ndNodes', root, { title: `${M.COUNT.n} nod`, sub: "setiap titik yang disambung oleh dawai unggul ialah satu nod: 1, 2, 3 dan bumi" });
    for (const p of [P1, P2, P3, [XS, YB], [X3, YB]]) K.node(nd, p, { pal: 'red', rad: 0.11 });
    const lp = asm('ndLoops', root, { title: `${M.LOOPS} gelung tak bersandar`, sub: "b − n + 1: di sini dua tingkap (mesh)" });
    K.loop(lp, [-1.6, 0], 0.75); K.loop(lp, [1.5, 0], 0.75);
    [['1', P1], ['2', P2], ['3', P3]].forEach(([t, p]) => mark(t, () => S.P(p[0] - 0.3, p[1] + 0.4), "vec red"));
    mark("bumi (0)", () => S.P(0.6, YB - 0.45), "vec red");
  }

  // ---------- 2.2 KCL at node 2 ----------
  {
    const { S, K } = ladder(SPOT.kcl, 'kclLadder', "Tangga", `${M.LAD.V} V, ${M.LAD.R1}, ${M.LAD.R2}, ${M.LAD.R3} dan ${M.LAD.R4} Ω`);
    const n2 = asm('kclNode', root, { title: "Nod 2", sub: `${fmt(M.I1)} A masuk, ${fmt(M.I2)} + ${fmt(M.I3)} A keluar: jumlah yang meninggalkan ialah 0` });
    K.node(n2, P2, { pal: 'red', rad: 0.16 });
    const ar = asm('kclArrows', root, { title: "Tiga arus", sub: "anak panah ialah arah rujukan; nilainya ialah arus yang telah diselesaikan" });
    K.headed(ar, [-1.0, YT - 0.4], [-0.35, YT - 0.4], { pal: 'red' }); K.headed(ar, [0.4, YT - 0.45], [0.4, YT - 1.1], { pal: 'red' }); K.headed(ar, [0.45, YT - 0.4], [1.1, YT - 0.4], { pal: 'red' });
    mark(`${fmt(M.I1)} A`, () => S.P(-0.7, YT - 0.8), "vec red"); mark(`${fmt(M.I2)} A`, () => S.P(0.95, YT - 0.95), "vec red"); mark(`${fmt(M.I3)} A`, () => S.P(1.4, YT - 0.85), "vec red");
  }

  // ---------- 2.3 KVL: walk round the outer loop; the potential against the distance walked ----------
  {
    const [cx, cy] = SPOT.kvl;
    const { S } = ladder([cx - 3.4, cy], 'kvlLadder', "Gelung luar", "sumber, R₁, R₃, R₄ dan kembali di sepanjang wayar bumi", { flows: false, unit: 0.62 });
    const SEG = [[[XS, YB], [XS, -0.36]], [[XS, -0.36], [XS, 0.36]], [[XS, 0.36], [XS, YT], [-2.1, YT]], [[-2.1, YT], [-1.1, YT]], [[-1.1, YT], [X2, YT], [1, YT]], [[1, YT], [2, YT]], [[2, YT], [X3, YT], [X3, 0.5]], [[X3, 0.5], [X3, -0.5]], [[X3, -0.5], [X3, YB], [XS, YB]]];
    const along = (pts, t) => { const L = []; let tot = 0; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(l); tot += l; } let s = t * tot, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; } const u = s / L[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };
    const posAt = s => { let x = 0; for (let k = 0; k < M.WALK.length; k++) { const len = M.WALK[k][1]; if (s <= x + len || k === M.WALK.length - 1) return along(SEG[k], Math.min((s - x) / len, 1)); x += len; } };
    const wk = asm('kvlWalker', root, { title: "Pejalan kaki", sub: "mengelilingi gelung luar ikut arah jam, menambah setiap kenaikan dan susutan" });
    const D = dot(wk, { pal: 'blue', r: 0.12, name: "Pejalan kaki" });
    const G = board(root, { c: [cx + 3.2, cy], x: [0, M.WALK_L], y: [-2, 40], unit: 0.52, k: 0.13, grid: [1, 4], ticks: [2, 8], names: { xName: 'distance', yName: "<span>keupayaan (V)</span>" } });
    labels.push(...G.labels);
    const pv = asm('kvlCurve', root, { title: "Keupayaan mengelilingi gelung", sub: `naik ${M.LAD.V} V melalui sumber, turun ${fmt(M.V1 - M.V2)}, ${fmt(M.V2 - M.V3)} dan ${fmt(M.V3)} V: kembali ke 0` });
    curve(G, pv, M.walkV, 0, M.WALK_L, { n: 400, pal: 'blue', name: "Keupayaan" });
    const now = asm('kvlNow', root, { title: "Kedudukan pejalan", sub: "titik yang sama pada litar dan pada graf" });
    const Q = dot(now, { pal: 'blue', r: 0.09, name: "Keupayaan di sini" }), drop = rod(now, { r: 0.012, pal: 'dark', tone: 'mid', name: "Ketinggian" });
    updates.push(c => { const s = M.walkS(c); D.position.copy(S.P(...posAt(s), 0.12)); const v = M.walkV(s); putAt(G, Q, s, v); setRod(drop, G.P(s, 0, 0.03), G.P(s, v, 0.03)); });
  }

  // ---------- 2.4 the voltage divider, R2 swept; vout against R2 ----------
  {
    const [cx, cy] = SPOT.divider;
    const S = sheet(root, { c: [cx - 3.0, cy], x: [-2.6, 2.6], y: [-2.5, 2.5], unit: 0.8 }), K = schem(S);
    const src = asm('dvSrc', root, { title: `Sumber ${M.DIV.V} V`, sub: "memacu pasangan siri" }); K.vs(src, [-1.8, -1.6], [-1.8, 1.6]);
    const r1 = asm('dvR1', root, { title: `R₁ = ${M.DIV.R1} kΩ`, sub: "tetap" }); K.R(r1, [-1.8, 1.6], [1, 1.6]); K.wire(r1, [[1, 1.6], [1, 1.2]]);
    const r2 = asm('dvR2', root, { title: "R₂ (boleh ubah)", sub: "bahagian voltannya bertambah bersamanya" }); K.R(r2, [1, 1.2], [1, -1.6], { pal: 'red' }); K.wire(r2, [[1, -1.6], [-1.8, -1.6]]);
    const vo = asm('dvOut', root, { title: "v_out", sub: "voltan merentasi R₂" }); K.wire(vo, [[1, 1.2], [2, 1.2]]); K.wire(vo, [[1, -1.6], [2, -1.6]]); K.term(vo, [2, 1.2]); K.term(vo, [2, -1.6]);
    const f = K.flow(src, [[-1.8, -1.6], [-1.8, 1.6], [1, 1.6], [1, -1.6]], { n: 14 }); updates.push(c => f.set(M.flowPhase(c, 4)));
    mark(`${M.DIV.V} V`, () => S.P(-2.45, 0)); mark('R₁', () => S.P(-0.4, 2.05)); mark('R₂', () => S.P(0.35, -0.2), "vec red"); mark("<i>v</i><sub>out</sub>", () => S.P(2.2, -0.2));
    const G = board(root, { c: [cx + 3.0, cy], x: [0, 10], y: [0, 24], unit: 0.48, k: 0.2, grid: [1, 2], ticks: [2, 4], names: { xName: "<span><i>R</i>₂ (kΩ)</span>", yName: "<span><i>v</i><sub>out</sub> (V)</span>" } });
    labels.push(...G.labels);
    const cv = asm('dvCurve', root, { title: "v_out = 24 R₂/(R₁ + R₂)", sub: "naik menuju 24 V apabila R₂ mengambil kebanyakan jumlah" });
    curve(G, cv, M.vout, 0, 10, { pal: 'red', name: "v_out" });
    const P = dot(cv, { pal: 'red', r: 0.09, name: "Sekarang" }); updates.push(c => { const r = M.r2(c); putAt(G, P, r, M.vout(r)); });
  }

  // ---------- 2.5 the current divider: 6 A shared by 3 Ω and 6 Ω ----------
  {
    const S = sheet(root, { c: SPOT.cdivider, x: [-3.2, 3.2], y: [-2.5, 2.5], unit: 0.8 }), K = schem(S);
    const src = asm('cdSrc', root, { title: `Sumber ${M.CDIV.I} A`, sub: "menolak 6 A ke dalam nod atas, walau apa pun voltannya" }); K.is(src, [-2.2, -1.6], [-2.2, 1.6]);
    const ra = asm('cdA', root, { title: `${M.CDIV.Ra} Ω`, sub: `mengambil ${fmt(M.IA)} A: perintang yang lebih kecil mengambil lebih banyak` }); K.R(ra, [0, 1.6], [0, -1.6], { pal: 'red' });
    const rb = asm('cdB', root, { title: `${M.CDIV.Rb} Ω`, sub: `mengambil ${fmt(M.IB)} A` }); K.R(rb, [2.2, 1.6], [2.2, -1.6], { pal: 'blue' });
    const w = asm('cdWires', root, { title: "Dua nod", sub: `${fmt(M.CDIV_V)} V merentasi kedua-dua perintang` });
    K.wire(w, [[-2.2, 1.6], [2.2, 1.6]]); K.wire(w, [[-2.2, -1.6], [2.2, -1.6]]); K.node(w, [0, 1.6]); K.node(w, [0, -1.6]);
    const fa = K.flow(w, [[-2.2, -1.6], [-2.2, 1.6], [0, 1.6], [0, -1.6]], { n: 12 }), fb = K.flow(w, [[-2.2, -1.6], [-2.2, 1.6], [2.2, 1.6], [2.2, -1.6]], { n: 12 });
    updates.push(c => { fa.set(M.flowPhase(c, 4)); fb.set(M.flowPhase(c, 2)); });
    mark(`${M.CDIV.I} A`, () => S.P(-2.9, 0)); mark(`${M.CDIV.Ra} Ω · ${fmt(M.IA)} A`, () => S.P(0.95, 0), "vec red"); mark(`${M.CDIV.Rb} Ω · ${fmt(M.IB)} A`, () => S.P(3.0, 0.6), "vec blue");
  }

  // ---------- 2.6 reducing the ladder: four stages ----------
  {
    const [cx, cy] = SPOT.reduce, st = [[-3.1, 2.4], [3.1, 2.4], [-3.1, -2.4], [3.1, -2.4]];
    const meta = [['rdFull', "Tangga", "empat perintang"], ['rdSeries', `R₃ + R₄ = ${M.R34} Ω`, "secara siri: arus yang sama"], ['rdPar', `${M.LAD.R2} ∥ ${M.R34} = ${fmt(M.R234)} Ω`, "secara selari: voltan yang sama"], ['rdEq', `R_eq = ${fmt(M.REQ)} Ω`, `sumber melihat ${fmt(M.REQ)} Ω dan memberikan ${fmt(M.LAD.V / M.REQ)} A`]];
    st.forEach(([dx, dy], k) => {
      const S = sheet(root, { c: [cx + dx, cy + dy], x: [-3.6, 3.6], y: [-2.2, 2.3], unit: 0.72 }), K = schem(S);
      const g = asm(meta[k][0], root, { title: meta[k][1], sub: meta[k][2] });
      K.vs(g, [XS * 0.9, YB], [XS * 0.9, YT]);
      const x0 = XS * 0.9;
      const parts = [
        [['R', [x0, YT], [0, YT], `${M.LAD.R1}`], ['R', [0, YT], [0, YB], `${M.LAD.R2}`], ['R', [0, YT], [2.7, YT], `${M.LAD.R3}`], ['R', [2.7, YT], [2.7, YB], `${M.LAD.R4}`]],
        [['R', [x0, YT], [0, YT], `${M.LAD.R1}`], ['R', [0, YT], [0, YB], `${M.LAD.R2}`], ['W', [0, YT], [2.7, YT]], ['R', [2.7, YT], [2.7, YB], `${M.R34}`, 'red']],
        [['R', [x0, YT], [0, YT], `${M.LAD.R1}`], ['W', [0, YT], [1.4, YT]], ['R', [1.4, YT], [1.4, YB], fmt(M.R234), 'red']],
        [['W', [x0, YT], [1.4, YT]], ['R', [1.4, YT], [1.4, YB], fmt(M.REQ), 'red']],
      ][k];
      const right = Math.max(...parts.map(p => p[2][0]));
      K.wire(g, [[x0, YB], [right, YB]]);
      for (const [kind, a, b, val, pal] of parts) {
        if (kind === 'W') { K.wire(g, [a, b]); continue; }
        K.R(g, a, b, { pal: pal ?? 'ink' });
        const vert = a[0] === b[0]; mark(`${val} Ω`, () => S.P(vert ? a[0] + 0.65 : (a[0] + b[0]) / 2, vert ? 0 : a[1] + 0.45), pal ? "vec red" : 'mark');
      }
      mark(`${k + 1}`, () => S.P(-3.3, 2.0), 'board');
    });
  }

  // ---------- 2.7 Δ and Y ----------
  {
    const [cx, cy] = SPOT.deltay;
    const D = sheet(root, { c: [cx - 3.0, cy], x: [-2.6, 2.6], y: [-2.4, 2.6], unit: 0.8 }), KD = schem(D);
    const Yb = sheet(root, { c: [cx + 3.0, cy], x: [-2.6, 2.6], y: [-2.4, 2.6], unit: 0.8 }), KY = schem(Yb);
    const A = [-2, 1.6], B = [2, 1.6], C = [0, -1.9];
    const dg = asm('dyDelta', root, { title: "Δ", sub: `R_a ${M.DELTA.Ra}, R_b ${M.DELTA.Rb}, R_c ${M.DELTA.Rc} Ω: masing-masing bertentangan dengan nod yang dinamakannya` });
    KD.R(dg, A, B, { len: 1.2 }); KD.R(dg, B, C, { len: 1.2 }); KD.R(dg, C, A, { len: 1.2 });
    const yg = asm('dyY', root, { title: "Y setara", sub: "setiap lengan: dua perintang Δ di sebelah nodnya, didarab, dibahagi hasil tambah ketiga-tiganya" });
    const O = [0, 0.4];
    KY.R(yg, A, O, { len: 1.0 }); KY.R(yg, B, O, { len: 1.0 }); KY.R(yg, C, O, { len: 1.0, pal: 'red' }); KY.node(yg, O);
    const nd = asm('dyNodes', root, { title: "Nod a, b, c", sub: `dilihat dari mana-mana dua nod, kedua-duanya mempunyai rintangan yang sama: R_ab = ${fmt(M.RAB_DELTA)} Ω` });
    for (const [K, p] of [[KD, A], [KD, B], [KD, C], [KY, A], [KY, B], [KY, C]]) K.term(nd, p);
    for (const [S, t] of [[D, 'Δ'], [Yb, 'Y']]) { mark('a', () => S.P(A[0] - 0.35, A[1] + 0.3), 'vec'); mark('b', () => S.P(B[0] + 0.35, B[1] + 0.3), 'vec'); mark('c', () => S.P(C[0] + 0.4, C[1] - 0.1), 'vec'); mark(t, () => S.P(0, 2.35), 'board'); }
    mark(`R<sub>c</sub> = ${M.DELTA.Rc}`, () => D.P(0, 2.05)); mark(`R<sub>a</sub> = ${M.DELTA.Ra}`, () => D.P(1.75, -0.4)); mark(`R<sub>b</sub> = ${M.DELTA.Rb}`, () => D.P(-1.75, -0.4));
    mark(`R<sub>1</sub> = ${fmt(M.Y.R1)}`, () => Yb.P(-1.55, 0.35)); mark(`R<sub>2</sub> = ${fmt(M.Y.R2)}`, () => Yb.P(1.55, 0.35)); mark(`R<sub>3</sub> = ${fmt(M.Y.R3)}`, () => Yb.P(0.75, -0.8), "vec red");
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}
