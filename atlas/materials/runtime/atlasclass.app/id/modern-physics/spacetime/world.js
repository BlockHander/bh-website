// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Spacetime diagrams are graph paper (x across, ct up, light at 45°). Light is red; the moving frame (its tilted
// axes, the rocket, the traveling twin, the moving source) is blue; the rest frame and its worldlines are grey and ink.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, region } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { V, bead, dashes, packet, ring, mark, live, ends, fx } from '../rel.js';
import * as M from './model.js';

export const ST = { diagram: 0, interval: 28, addition: 56, doppler: 84, twins: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 2.1, 2.2 a spacetime diagram: the event in S and in S′, whose axes tilt toward the light line ----------
  {
    const X = ST.diagram, B = graphBoard(root, { at: [X - 3.6, -3.6, 0], x: [-0.6, 2.2], y: [-0.6, 2.2], unit: 3.0, grid: [0.25, 0.25], ticks: [0.5, 0.5] });
    const lg = asm('light', root, { title: "Garis cahaya", sub: "x = ±ct: 45° yang sama di setiap kerangka acuan" });
    curve(B, lg, x => x, -0.6, 2.2, { r: 0.022, pal: 'red', tone: 'mid', name: "Cahaya, bergerak ke kanan" });
    curve(B, lg, x => -x, -0.6, 0.6, { r: 0.022, pal: 'red', tone: 'mid', name: "Cahaya, bergerak ke kiri" });
    const pg = asm('primed', root, { title: "Sumbu-sumbu kerangka acuan yang bergerak", sub: "ct′ sepanjang garis dunianya, x′ sepanjang \"sekarang\"-nya: keduanya miring dengan sudut yang sama" });
    const ctA = rod(pg, { r: 0.03, pal: 'blue', name: "Sumbu ct′" }), xA = rod(pg, { r: 0.03, pal: 'blue', name: "Sumbu x′" });
    const tk = [1, 2, 3, 4].map(() => bead(pg, 0.07, 'blue', "Satuan pada sumbu beraksen", 'hi'));
    const eg = asm('event', root, { title: "Peristiwa", sub: `x = ${M.EV.x} m, t = ${(M.EV.t * 1e6).toFixed(2)} μs dalam S` });
    const ev = dot(eg, { r: 0.13, pal: 'red', name: "Peristiwa" }); putAt(B, ev, M.EV.x / 1000, M.EV_CT / 1000, 0.1);
    const pr = [rod(eg, { r: 0.016, pal: 'ink', tone: 'lo', name: "x-nya dalam S" }), rod(eg, { r: 0.016, pal: 'ink', tone: 'lo', name: "ct-nya dalam S" })];
    setRod(pr[0], B.P(M.EV.x / 1000, 0, 0.03), B.P(M.EV.x / 1000, M.EV_CT / 1000, 0.03)); setRod(pr[1], B.P(0, M.EV_CT / 1000, 0.03), B.P(M.EV.x / 1000, M.EV_CT / 1000, 0.03));
    const pp = [rod(eg, { r: 0.016, pal: 'blue', tone: 'mid', name: "x′-nya dalam S′" }), rod(eg, { r: 0.016, pal: 'blue', tone: 'mid', name: "ct′-nya dalam S′" })];
    labels.push(...B.tickLabels({ xName: "<i>x</i> (km)", yName: "<i>ct</i> (km)" }),
      mark('light', () => B.P(1.95, 2.1), 'tick'), mark('E', () => B.P(M.EV.x / 1000 + 0.1, M.EV_CT / 1000 + 0.12), "vec red"),
      live(() => { const b = M.diaBeta(cur); return B.P(2.1 * b + 0.12, 2.1, 0.05); }, () => M.diaBeta(cur) > 0.03 ? "<i>ct</i>′" : '', "vec blue"),
      live(() => { const b = M.diaBeta(cur); return B.P(2.15, 2.15 * b + 0.12, 0.05); }, () => M.diaBeta(cur) > 0.03 ? "<i>x</i>′" : '', "vec blue"),
      live(() => B.P(1.1, -0.45), () => `S′ bergerak dengan laju ${M.diaBeta(cur).toFixed(2)}<i>c</i>`));
    ups.push(s => {
      const b = M.diaBeta(s.c), g = M.gamma(b);
      setRod(ctA, B.P(-0.6 * b, -0.6, 0.04), B.P(2.2 * b, 2.2, 0.04)); setRod(xA, B.P(-0.6, -0.6 * b, 0.04), B.P(2.2, 2.2 * b, 0.04));
      ctA.visible = xA.visible = b > 0.03;
      // units on the primed axes: (x, ct) = (γβk, γk) and (γk, γβk)
      [[0, 1], [0, 2], [1, 0], [2, 0]].forEach(([xp, cp], i) => { const x = g * (xp + b * cp) * 0.5, ct = g * (cp + b * xp) * 0.5; putAt(B, tk[i], x, ct, 0.06); tk[i].visible = b > 0.03 && B.inside(x, ct); });
      // the event's primed coordinates: lines parallel to each primed axis, back to the other
      const [xp, ctp] = M.boost(b, M.EV.x / 1000, M.EV_CT / 1000), e = B.P(M.EV.x / 1000, M.EV_CT / 1000, 0.035), show = b > 0.03;
      setRod(pp[0], B.P(g * xp, g * b * xp, 0.035), e); setRod(pp[1], B.P(g * b * ctp, g * ctp, 0.035), e);
      pp.forEach(m => { m.visible = m.visible && show; });
    });
  }

  // ---------- 2.3 the interval: the event slides along its hyperbola as the frame changes ----------
  {
    const X = ST.interval, B = graphBoard(root, { at: [X - 3.8, -3.2, 0], x: [-1.6, 2.0], y: [0, 2.6], unit: 2.6, grid: [0.25, 0.25], ticks: [0.5, 0.5] });
    const cg = asm('cone', root, { title: "Kerucut cahaya", sub: "di dalam: mirip-waktu, dapat dicapai; di luar: mirip-ruang, tidak" });
    region(B, cg, { pal: 'red', opacity: 0.08, name: "Mirip-waktu: di dalam kerucut cahaya" }).set(x => Math.abs(x), () => 2.6, -1.6, 2.0);
    curve(B, cg, x => Math.abs(x), -1.6, 2.0, { r: 0.022, pal: 'red', tone: 'mid', name: "Kerucut cahaya" });
    const hg = asm('hyper', root, { title: "Hiperbola dari satu selang", sub: "(ct)² − x² = s² untuk koordinat setiap kerangka acuan" });
    for (const s of [0.5, 1.5]) curve(B, hg, x => Math.sqrt(s * s + x * x), -1.6, 2.0, { r: 0.012, pal: 'dark', tone: 'faint', name: `s = ${s} km` });
    curve(B, hg, x => Math.sqrt(M.S2 / 1e6 + x * x), -1.6, 2.0, { r: 0.03, pal: 'ink', name: `s = ${(M.S).toFixed(0)} m` });
    const eg = asm('evframe', root, { title: "Peristiwa, dalam kerangka acuan yang bergerak dengan β", sub: "x dan ct-nya berubah; (ct)² − x² tidak" });
    const ev = dot(eg, { r: 0.13, pal: 'blue', name: "Peristiwa, dalam kerangka acuan ini" });
    const og = dot(root, { r: 0.1, pal: 'ink', name: "Peristiwa titik asal" }); putAt(B, og, 0, 0, 0.08);
    const sg = asm('spacelike', root, { title: "Sepasang mirip-ruang", sub: "Δx = 1500 m, cΔt = 600 m: tidak ada sinyal yang dapat menghubungkan keduanya" });
    const sp = dot(sg, { r: 0.11, pal: 'dark', name: "Peristiwa mirip-ruang" }); putAt(B, sp, M.SP.x / 1000, M.C * M.SP.t / 1000, 0.08);
    const rest = dashes(root, B.P(0, 0, 0.02), B.P(M.REST_B * 2.0, 2.0, 0.02), 20, COLOR.blue);
    labels.push(...B.tickLabels({ xName: "<i>x</i> (km)", yName: "<i>ct</i> (km)" }),
      mark('timelike', () => B.P(-0.35, 2.3), 'tick'), mark('spacelike', () => B.P(-1.3, 0.35), 'tick'),
      mark(`<i>s</i> = ${M.S.toFixed(0)} m`, () => B.P(-1.25, 1.75), 'tick'),
      live(() => B.P(1.35, -0.5), () => { const b = M.intBeta(cur), [x, ct] = M.intAt(b); return `β = ${fx(b)}: <i>x</i>′ = ${fx(x * 1000, 0)} m, <i>ct</i>′ = ${fx(ct * 1000, 0)} m`; }));
    ups.push(s => { const [x, ct] = M.intAt(M.intBeta(s.c)); putAt(B, ev, x, ct, 0.1); });
  }

  // ---------- 2.4 a rocket at 0.6c fires a probe at 0.6c: it goes 0.88c, not 1.2c ----------
  {
    const X = ST.addition, A = M.ADD, Y = 2.4, x0 = X - 6.2, fc = A.fc;
    part(root, box(14, 0.12, 0.8, 0.02), { pal: 'base', tone: 'lo', name: "Tanah", pos: [X + 0.6, Y - 0.6, 0] });
    const rg = asm('rocket', root, { title: "Roket", sub: "0.6c relatif terhadap tanah" });
    const rk = new THREE.Group(); rg.add(rk);
    part(rk, box(1.3, 0.42, 0.42, 0.12), { pal: 'blue', tone: 'mid', name: "Roket" });
    part(rk, cyl(0.001, 0.4, 20, 0.21), { pal: 'blue', tone: 'mid', name: "Hidung roket", pos: [0.85, 0, 0], rot: [0, 0, -Math.PI / 2] });
    const pg = asm('probe', root, { title: "Probe", sub: "0.6c relatif terhadap roket: 0.882c relatif terhadap tanah" });
    const pb = bead(pg, 0.14, 'red', "Probe", 'hi');
    const gg = asm('galileo', root, { title: "Probe menurut Galileo", sub: "laju-laju begitu saja dijumlahkan: 1.2c, mendahului cahaya. Hal itu tidak pernah terjadi" });
    const gb = bead(gg, 0.12, 'dark', "Probe, jika laju-laju begitu saja dijumlahkan", 'lo');
    const lg = asm('lightp', root, { title: "Sebuah pulsa cahaya", sub: "ditembakkan bersama probe: c bagi setiap pengamat" });
    const lp = packet(lg, 'red', "Pulsa cahaya", { amp: 0.12 });
    const B = graphBoard(root, { at: [X - 3.0, -4.2, 0], x: [0, 1], y: [0, 1.6], unit: 3.2, grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const cg = asm('addcurve', root, { title: "Penjumlahan kecepatan", sub: "u = (u′ + v)/(1 + u′v/c²), dengan v = 0.6c" });
    curve(B, cg, u => M.add(u, A.v), 0, 1, { r: 0.03, pal: 'ink', name: "Penjumlahan relativistik" });
    curve(B, cg, u => u + A.v, 0, 1, { r: 0.014, pal: 'dark', tone: 'lo', name: "Penjumlahan Galileo" });
    dashes(root, B.P(0, 1, 0.02), B.P(1, 1, 0.02), 20, COLOR.red);
    const cd = dot(cg, { r: 0.11, pal: 'red', name: "u′ = 0.6c" }); putAt(B, cd, A.u, M.ADD_U, 0.08);
    labels.push(...B.tickLabels({ xName: "<i>u</i>′/<i>c</i>", yName: "<i>u</i>/<i>c</i>" }), mark("<i>c</i>", () => B.P(1.06, 1.0), "vec red"), mark("Galileo", () => B.P(0.55, 1.42), 'tick'),
      mark(`${M.ADD_U.toFixed(3)}<i>c</i>`, () => B.P(A.u - 0.08, M.ADD_U + 0.14), 'tick'),
      live(() => rk.position.clone().add(V(0, 0.6, 0)), () => "0.6<i>c</i>", "vec blue"));
    ups.push(s => {
      const t = M.addT(s.c), f = ends(t / A.run, 0.06), w = Math.max(t - A.go, 0);
      rk.position.set(x0 + A.v * fc * t, Y, 0); rk.scale.setScalar(Math.max(f, 1e-3));
      const xl = x0 + A.v * fc * A.go + 0.95;
      pb.visible = gb.visible = lp.visible = t > A.go && f > 0.05;
      pb.position.set(xl + M.ADD_U * fc * w, Y + 0.05, 0.25); gb.position.set(xl + Math.min(M.ADD_GAL * fc * w, 13), Y - 0.25, 0.25);
      lp.set(tmp.set(xl + fc * w, Y + 0.5, 0.25), tmp2.set(1, 0, 0), Math.min(1.2, fc * w + 0.01), 0.3, 0);
    });
  }

  // ---------- 2.5 a source at 0.5c: its wave crests bunch ahead and spread behind ----------
  {
    const X = ST.doppler, D = M.DOP, Y = 0.2, x0 = X - 4.0;
    const sg = asm('source', root, { title: "Sumbernya", sub: "bergerak ke kanan dengan laju 0.5c, memancarkan satu puncak setiap periode" });
    const src = bead(sg, 0.2, 'blue', "Sumber yang bergerak", 'hi');
    const cg = asm('crests', root, { title: "Puncak gelombang", sub: "masing-masing berupa lingkaran berpusat di tempat ia dipancarkan, membesar dengan laju c" });
    const rings = Array.from({ length: D.n }, () => ring(cg, 'red', "Puncak gelombang", 0.025));
    const og = asm('observers', root, { title: "Dua pengamat", sub: "di depan: frekuensi lebih tinggi (pergeseran biru); di belakang: lebih rendah (pergeseran merah)" });
    for (const [x, n] of [[X + 6.6, "Pengamat di depan"], [X - 6.6, "Pengamat di belakang"]]) { part(og, cyl(0.14, 0.8, 14), { pal: 'dark', tone: 'mid', name: n, pos: [x, Y - 0.3, 0] }); part(og, new THREE.SphereGeometry(0.18, 14, 10), { pal: 'dark', tone: 'mid', name: n, pos: [x, Y + 0.3, 0] }); }
    labels.push(mark(`× ${M.DOP_UP.toFixed(2)}`, () => V(X + 6.6, Y + 1.0, 0), 'tick'), mark(`× ${M.DOP_DN.toFixed(3)}`, () => V(X - 6.6, Y + 1.0, 0), 'tick'),
      mark('blueshift', () => V(X + 6.6, Y - 1.2, 0), 'tick'), mark('redshift', () => V(X - 6.6, Y - 1.2, 0), 'tick'),
      live(() => src.position.clone().add(V(0, 0.6, 0)), () => "0.5<i>c</i>", "vec blue"));
    // crest k is emitted at time k·T (in the source's frame, γT in this one) from where the source was then
    const Tg = D.T * M.gamma(D.beta), xs = t => x0 + D.beta * D.fc * t;
    ups.push(s => {
      const t = M.dopT(s.c), f = ends(t / D.run, 0.05);
      src.position.set(xs(t), Y, 0.05); src.scale.setScalar(0.2 * Math.max(f, 1e-3));
      rings.forEach((r, k) => { const te = k * Tg, R = D.fc * (t - te); r.visible = t > te && R < 7.2 && f > 0.05; if (r.visible) { r.set(tmp.set(xs(te), Y, 0), R); } });
    });
  }

  // ---------- 2.6 the twins: Earth's straight worldline, the traveler's bent one, a year mark on each ----------
  {
    const X = ST.twins, T = M.TW, B = graphBoard(root, { at: [X - 2.8, -4.4, 0], x: [0, 4.5], y: [0, 10.5], unit: [1.25, 0.8], grid: [0.5, 1], ticks: [1, 2] });
    const eg = asm('earthtwin', root, { title: "Kembar yang tinggal", sub: "10.0 tahun: garis dunia yang lurus adalah yang terpanjang dalam waktu wajar" });
    setRod(rod(eg, { r: 0.04, pal: 'ink', name: "Garis dunia kembar di Bumi" }), B.P(0, 0, 0.03), B.P(0, M.TW_EARTH, 0.03));
    const tg = asm('traveler', root, { title: "Kembar yang bepergian", sub: `ke sebuah bintang sejauh ${T.d} ly dengan laju ${T.beta}c dan kembali: 6.0 tahun` });
    setRod(rod(tg, { r: 0.04, pal: 'blue', name: "Garis dunia sang pengembara, pergi" }), B.P(0, 0, 0.03), B.P(T.d, M.TW_EARTH / 2, 0.03));
    setRod(rod(tg, { r: 0.04, pal: 'blue', name: "Garis dunia sang pengembara, pulang" }), B.P(T.d, M.TW_EARTH / 2, 0.03), B.P(0, M.TW_EARTH, 0.03));
    const ye = Array.from({ length: 10 }, (_, k) => { const m = bead(eg, 0.08, 'dark', "Satu tahun pada jam Bumi"); putAt(B, m, 0, k + 1, 0.06); return m; });
    const yt = Array.from({ length: 6 }, (_, k) => { const t = (k + 1) * M.TW_G, m = bead(tg, 0.09, 'blue', "Satu tahun pada jam sang pengembara", 'hi'); putAt(B, m, M.twX(t), t, 0.06); return m; });
    const ng = asm('nows', root, { title: "Garis \"sekarang\" sang pengembara", sub: "berbalik arah mengayunkannya: jam Bumi melompat dari 1.8 ke 8.2 tahun" });
    setRod(rod(ng, { r: 0.016, pal: 'blue', tone: 'lo', name: "Simultan bagi sang pengembara, saat pergi" }), B.P(0, M.TW_OUT, 0.02), B.P(T.d, M.TW_EARTH / 2, 0.02));
    setRod(rod(ng, { r: 0.016, pal: 'blue', tone: 'lo', name: "Simultan bagi sang pengembara, saat pulang" }), B.P(0, M.TW_IN, 0.02), B.P(T.d, M.TW_EARTH / 2, 0.02));
    const pe = dot(root, { r: 0.13, pal: 'ink', name: "Kembar di Bumi sekarang" }), pt = dot(root, { r: 0.14, pal: 'blue', name: "Sang pengembara sekarang" });
    labels.push(...B.tickLabels({ xName: "<i>x</i> (ly)", yName: "<i>t</i> (tahun)" }), mark('star', () => B.P(T.d + 0.3, M.TW_EARTH / 2), 'tick'),
      mark(`${M.TW_OUT.toFixed(1)}`, () => B.P(-0.45, M.TW_OUT), 'tick'), mark(`${M.TW_IN.toFixed(1)}`, () => B.P(-0.45, M.TW_IN), 'tick'),
      live(() => B.P(2.5, 10.2), () => { const t = M.twT(cur); return `Bumi ${t.toFixed(1)} tahun · pengembara ${M.twTau(t).toFixed(1)} tahun`; }));
    ups.push(s => {
      const t = M.twT(s.c);
      putAt(B, pe, 0, t, 0.1); putAt(B, pt, M.twX(t), t, 0.1);
      ye.forEach((m, k) => { m.scale.setScalar(k + 1 <= t + 1e-6 ? 0.08 : 0.04); });
      yt.forEach((m, k) => { m.scale.setScalar((k + 1) * M.TW_G <= t + 1e-6 ? 0.09 : 0.045); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
