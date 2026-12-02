// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Light pulses and flashes are red; anything moving relative to the reader's frame (the moving clock, the ship, the
// train and its passenger, the muons) is blue; at-rest things are paper and grey. Graphs are graph paper from the kit.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat, lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { V, ball, bead, dashes, packet, trail, lightClock, mark, live, ends, fx, sci } from '../rel.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { clock: 0, mm: 28, muon: 56, rod: 84, train: 112 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 1.2 two light clocks: one at rest, one moving at 0.6c ----------
  {
    const X = ST.clock, h = M.LC.h, Y = 0.6, R0 = V(X - 5.4, Y, 0), M0 = V(X - 2.6, Y, 0), R = M.LC.run;
    const rg = asm('restclock', root, { title: "Một đồng hồ ánh sáng đứng yên", sub: "một nhịp: một xung đi lên và quay về, 2L/c" });
    const rest = lightClock(rg, h, { name: "Đồng hồ đứng yên" }); rest.g.position.copy(R0);
    const mg = asm('moveclock', root, { title: "Một đồng hồ ánh sáng chuyển động", sub: "cùng đồng hồ đó ở 0.6c: mỗi nhịp mất thời gian dài hơn γ lần" });
    const mov = lightClock(mg, h, { name: "Đồng hồ chuyển động", pal: 'blue' });
    const pg = asm('path', root, { title: "Đường đi của xung, nhìn từ mặt đất", sub: "một đường chéo dài hơn với cùng tốc độ c" });
    const tr = trail(pg, 'red', "Đường đi của xung chuyển động", { n: 40, r: 0.025 });
    // the right triangle of one half-tick: vertical L, horizontal vΔt/2, hypotenuse cΔt/2
    const tri = [rod(pg, { r: 0.016, pal: 'ink', tone: 'lo', name: "L (khoảng cách giữa hai gương)" }), rod(pg, { r: 0.016, pal: 'blue', tone: 'lo', name: "vΔt/2" })];
    lines(root, [X - 7, Y - h / 2 - 0.5, 0, X + 9, Y - h / 2 - 0.5, 0], COLOR.axis);
    const rv = arrow(mg, 'blue', { r: 0.04, head: 0.22, headR: 0.11, name: "Vận tốc, 0.6c" });
    labels.push(mark("đứng yên", () => V(R0.x, Y - h / 2 - 0.95, 0), 'ctick'),
      live(() => V(R0.x, Y + h / 2 + 0.55, 0), () => `Nhịp ${M.restTicks(M.phase(cur, R))}`),
      live(() => mov.g.position.clone().add(V(0, h / 2 + 0.55, 0)), () => `Nhịp ${M.moveTicks(M.phase(cur, R))}`),
      live(() => mov.g.position.clone().add(V(1.1, -h / 2 - 0.95, 0)), () => "<i>v</i> = 0.6<i>c</i>", "vec blue"),
      { cls: 'mark', html: "<i>L</i>", at: () => { const t = M.phase(cur, R); return t < M.LC_PM / 2 + 1.6 && t > M.LC_PM / 2 ? V(M0.x - 0.25, Y, 0) : null; } },
      { cls: 'mark', html: "<i>c</i>Δ<i>t</i>/2", at: () => { const t = M.phase(cur, R); return t < M.LC_PM / 2 + 1.6 && t > M.LC_PM / 2 ? V(M0.x + M.LC_V * M.LC_PM / 4 + 0.45, Y + 0.1, 0) : null; } });
    ups.push(s => {
      const t = M.phase(s.c, R), u = t / R, f = ends(u, 0.05);
      rest.photon.position.set(0, -h / 2 + M.restY(t), 0.05);
      const x = M.LC_V * t;
      mov.g.position.set(M0.x + x, Y, 0); mov.g.scale.setScalar(Math.max(f, 1e-3));
      mov.photon.position.set(0, -h / 2 + M.moveY(t), 0.05);
      setArrow(rv, tmp.set(M0.x + x + 0.6, Y - h / 2 - 0.25, 0.1), tmp2.set(1.1, 0, 0), f);
      // the zigzag so far: corners every half round trip, then the pulse now
      const pts = [], half = M.LC_PM / 2;
      for (let k = 0; k * half <= t; k++) pts.push(V(M0.x + M.LC_V * k * half, Y + (k % 2 ? h / 2 : -h / 2), 0.02));
      pts.push(V(M0.x + x, Y - h / 2 + M.moveY(t), 0.02));
      tr.set(f > 0.5 ? pts : []);
      const show = t > half && t < half + 1.6 ? 1 : 0;
      setRod(tri[0], V(M0.x, Y - h / 2, 0.03), V(M0.x, Y + h / 2, 0.03)); tri[0].visible = !!show;
      setRod(tri[1], V(M0.x, Y - h / 2, 0.03), V(M0.x + M.LC_V * half, Y - h / 2, 0.03)); tri[1].visible = !!show;
    });
  }

  // ---------- 1.1 the Michelson–Morley interferometer, turning on its stone slab ----------
  {
    const X = ST.mm, C0 = V(X - 2.6, -1.2, 0);
    const tg = asm('interferometer', root, { title: "Giao thoa kế", sub: "ánh sáng tách dọc theo hai nhánh vuông góc, rồi nhập lại" });
    const table = new THREE.Group(); table.position.copy(C0); tg.add(table);
    part(table, box(6.2, 0.35, 6.2, 0.05), { pal: 'base', tone: 'lo', name: "Phiến đá (nổi trên thủy ngân)", pos: [0, -0.2, 0] });
    const at = (x, z) => [x, 0.35, z];
    part(table, box(0.6, 0.5, 0.5, 0.04), { pal: 'dark', tone: 'mid', name: "Đèn", pos: at(-2.5, 0) });
    part(table, box(0.08, 0.6, 0.7, 0.02), { pal: 'paper', tone: 'hi', name: "Gương bán mạ", pos: at(0, 0), rot: [0, Math.PI / 4, 0] });
    part(table, box(0.12, 0.6, 0.7, 0.02), { pal: 'base', tone: 'mid', name: "Gương, nhánh 1", pos: at(2.5, 0) });
    part(table, box(0.7, 0.6, 0.12, 0.02), { pal: 'base', tone: 'mid', name: "Gương, nhánh 2", pos: at(0, -2.5) });
    part(table, box(0.5, 0.5, 0.5, 0.04), { pal: 'dark', tone: 'mid', name: "Kính thiên văn (nơi quan sát các vân)", pos: at(0, 2.6) });
    const beam = (a, b, name) => setRod(rod(table, { r: 0.02, pal: 'red', tone: 'lo', name }), V(...a), V(...b));
    beam(at(-2.2, 0), at(2.44, 0), "Chùm sáng dọc nhánh 1"); beam(at(0, -2.44), at(0, 2.35), "Chùm sáng dọc nhánh 2");
    const pulses = [0, 1].map(k => bead(table, 0.1, 'red', k ? "Ánh sáng, nhánh 2" : "Ánh sáng, nhánh 1", 'hi'));
    const wg = asm('wind', root, { title: "Chuyển động của Trái Đất", sub: "khoảng 30 km/s quanh Mặt Trời: “gió ête” được kì vọng" });
    const wa = arrow(wg, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "Vận tốc của Trái Đất" });
    setArrow(wa, V(X - 6.2, 2.2, 0), V(3.0, 0, 0));
    // what the fringes would do as the table turns if light moved through an ether, and what was seen
    const B = graphBoard(root, { at: [X + 2.2, 2.4, -2.0], x: [0, 360], y: [-0.25, 0.25], unit: [0.014, 4.0], grid: [45, 0.05], ticks: [90, 0.2] });
    const eg = asm('fringes', root, { title: "Độ dịch vân", sub: `kì vọng ${M.MM_SHIFT.toFixed(2)} vân; thấy: ít hơn một phần hai mươi giá trị đó` });
    curve(B, eg, M.mmExpected, 0, 360, { r: 0.016, pal: 'dark', tone: 'lo', name: "Kì vọng nếu có ête" });
    curve(B, eg, () => 0, 0, 360, { r: 0.03, pal: 'red', name: "Quan sát: không có độ dịch" });
    const pd = dot(eg, { r: 0.1, pal: 'red', name: "Hiện tại" });
    labels.push(...B.tickLabels({ xName: "đã quay (°)", yName: "độ dịch vân", skipY: [] }),
      mark('expected', () => B.P(90, -0.33), 'tick'), mark('observed', () => B.P(330, 0.07), 'tick'),
      mark("Trái Đất, 30 km/s", () => V(X - 4.7, 2.75, 0), "vec blue"),
      mark('lamp', () => C0.clone().add(V(-3.3, 1.0, 0)), 'tick'), mark('telescope', () => C0.clone().add(V(0.2, 0.5, 3.4)), 'tick'),
      live(() => B.P(60, 0.36), () => `đã quay ${M.mmAngle(cur).toFixed(0)}°`));
    ups.push(s => {
      const a = M.mmAngle(s.c);
      table.rotation.y = -a * Math.PI / 180;
      // a pulse runs each arm and back in step: no difference in travel time, whatever the angle
      const u = M.frac(4 * M.phase(s.c, M.MM.run) / M.MM.run), d = 2.44 * (1 - Math.abs(1 - 2 * u));
      pulses[0].position.set(d, 0.45, 0); pulses[1].position.set(0, 0.45, -d);
      putAt(B, pd, a, 0, 0.08);
    });
  }

  // ---------- 1.3 muons falling through 10 km of air: without and with time dilation ----------
  {
    const X = ST.muon, mk = (x0, title, key, sub, dilate) => {
      const g = asm(key, root, { title, sub });
      const B = graphBoard(g, { at: [x0, -4.0, 0], x: [0, 1], y: [0, 10], unit: [3.0, 0.8], grid: [0, 2], ticks: [1, 2] });
      const mu = Array.from({ length: M.MU.n }, () => bead(g, 0.075, 'blue', "Muon", 'hi'));
      const dead = Array.from({ length: M.MU.n }, () => bead(g, 0.045, 'dark', "Nơi một muon phân rã", 'lo'));
      const xs = M.MU_LIFE.map((_, i) => 0.06 + 0.88 * ((i * 0.618034) % 1));
      labels.push(...B.tickLabels({ xName: '', yName: "độ cao (km)", xTicks: false }), mark(title, () => B.P(0.5, 11.2), 'board'));
      ups.push(s => {
        const t = M.muT(s.c), f = ends(M.phase(s.c, M.MU.run) / M.MU.run, 0.06), fall = M.MU_V * t / M.MU.H;
        mu.forEach((m, i) => {
          const d = M.muDecay(i, dilate), y = 10 * (1 - Math.min(fall, d, 1));
          m.visible = fall < d && f > 0.02; putAt(B, m, xs[i], Math.max(y, 0.12), 0.1); m.scale.setScalar(0.075 * Math.max(f, 1e-3));
          dead[i].visible = fall >= d && d < 1 && f > 0.02; putAt(B, dead[i], xs[i], 10 * (1 - d), 0.06); dead[i].scale.setScalar(0.045 * Math.max(f, 1e-3));
        });
        // muons that make it rest on the ground
        if (fall >= 1) mu.forEach((m, i) => { if (M.muDecay(i, dilate) >= 1) { m.visible = f > 0.02; putAt(B, m, xs[i], 0.12, 0.1); } });
      });
      return B;
    };
    const B0 = mk(X - 4.6, "nếu thời gian không giãn", 'classic', "mỗi muon sống khoảng 2.2 μs theo đồng hồ mặt đất: biến mất trong vài km", false);
    const B1 = mk(X + 1.0, "điều được đo", 'dilated', "đồng hồ của mỗi muon chạy chậm 10 lần: khoảng một phần năm chạm đất", true);
    labels.push(live(() => B0.P(0.5, -1.2), () => `còn ${M.muLeft(M.muT(cur), false)} trên ${M.MU.n}`),
      live(() => B1.P(0.5, -1.2), () => `còn ${M.muLeft(M.muT(cur), true)} trên ${M.MU.n}`),
      live(() => V(X - 0.5, 5.6, 0), () => `đồng hồ mặt đất ${(M.muT(cur) * 1e6).toFixed(1)} μs`));
  }

  // ---------- 1.4 a ship of rest length 100 m, contracting along its motion as its speed sweeps up ----------
  {
    const X = ST.rod, U = 0.08, x0 = X - 6.0, Y = 0.8;
    const B = graphBoard(root, { at: [x0, Y - 0.9, 0], x: [0, 110], y: [0, 1], unit: [U, 0.6], grid: [10, 0], ticks: [20, 1] });
    const sg = asm('ship', root, { title: "Con tàu, nhìn từ mặt đất", sub: "co lại 1/γ dọc theo hướng chuyển động" });
    const hull = new THREE.Group(); sg.add(hull); hull.position.set(x0, Y, 0);
    part(hull, box(M.LEN.L0 * U * 0.82, 0.7, 0.7, 0.12), { pal: 'blue', tone: 'mid', name: "Thân tàu", pos: [M.LEN.L0 * U * 0.41, 0, 0] });
    const nose = part(hull, cyl(0.001, M.LEN.L0 * U * 0.18, 28, 0.38), { pal: 'blue', tone: 'mid', name: "Mũi", pos: [M.LEN.L0 * U * 0.91, 0, 0] });
    nose.rotation.z = -Math.PI / 2;
    for (const k of [0.15, 0.35, 0.55]) part(hull, box(0.3, 0.2, 0.05, 0.02), { pal: 'paper', tone: 'lo', name: "Cửa sổ", pos: [M.LEN.L0 * U * k + 0.4, 0.1, 0.36] });
    const rg = asm('restlen', root, { title: "Chiều dài riêng của nó", sub: "100 m, đo trên tàu: dài nhất mà bất kì người quan sát nào thấy" });
    dashes(rg, V(x0, Y + 0.55, 0), V(x0 + M.LEN.L0 * U, Y + 0.55, 0), 30, COLOR.lo);
    const G = graphBoard(root, { at: [X + 3.0, -3.8, 0], x: [0, 1], y: [0, 6], unit: [3.2, 0.55], grid: [0.1, 1], ticks: [0.5, 2] });
    const gg = asm('gamma', root, { title: "Hệ số Lorentz", sub: "γ = 1/√(1 − v²/c²): gần 1, rồi tăng không giới hạn" });
    curve(G, gg, b => M.gamma(b), 0, 0.985, { r: 0.03, pal: 'ink', name: "γ theo v/c" });
    const gd = dot(gg, { r: 0.1, pal: 'blue', name: "Hiện tại" });
    labels.push(...B.tickLabels({ xName: "thước đo mặt đất (m)", yName: '', skipY: [1] }), ...G.tickLabels({ xName: "<i>v</i>/<i>c</i>", yName: 'γ' }),
      mark("chiều dài riêng, 100 m", () => V(x0 + 4.0, Y + 0.85, 0), 'tick'),
      live(() => V(x0 + 4.0, Y - 2.0, 0), () => { const b = M.lenBeta(cur); return `<i>v</i> = ${b.toFixed(2)}<i>c</i>: <i>L</i> = ${M.lenL(b).toFixed(1)} m`; }));
    ups.push(s => {
      const b = M.lenBeta(s.c);
      hull.scale.x = 1 / M.gamma(b);
      putAt(G, gd, b, M.gamma(b), 0.08);
    });
  }

  // ---------- 1.5 lightning strikes both ends of a moving train at once (for the ground) ----------
  {
    const X = ST.train, T = M.TR, Y = -0.6, R = T.run;
    part(root, box(18, 0.2, 1.2, 0.02), { pal: 'base', tone: 'lo', name: "Mặt đất", pos: [X, Y - 0.75, 0] });
    const gg = asm('ground', root, { title: "Người quan sát trên mặt đất", sub: "ở giữa hai cú sét: cả hai tia chớp đến cùng lúc" });
    part(gg, cyl(0.16, 0.9, 16), { pal: 'dark', tone: 'mid', name: "Người quan sát trên mặt đất", pos: [X, Y - 0.2, 0.7] });
    part(gg, ball, { pal: 'dark', tone: 'mid', name: "Người quan sát trên mặt đất", pos: [X, Y + 0.45, 0.7] }).scale.setScalar(0.2);
    for (const s of [-1, 1]) part(gg, box(0.12, 1.4, 0.12, 0.02), { pal: 'dark', tone: 'lo', name: "Đánh dấu nơi sét đánh", pos: [X + s * T.half, Y - 0.1, 0.7] });
    const tg = asm('train', root, { title: "Đoàn tàu", sub: "chuyển động sang phải với 0.6c; hành khách ngồi ở giữa tàu" });
    const train = new THREE.Group(); tg.add(train);
    for (const k of [-1, 0, 1]) part(train, box(2.55, 1.1, 1.0, 0.1), { pal: 'blue', tone: 'mid', name: "Ô tô", pos: [k * 2.68, 0.2, -0.3] });
    part(train, cyl(0.15, 0.8, 16), { pal: 'blue', tone: 'hi', name: "Hành khách", pos: [0, 0.4, 0.35] });
    part(train, ball, { pal: 'blue', tone: 'hi', name: "Hành khách", pos: [0, 0.98, 0.35] }).scale.setScalar(0.19);
    const fg = asm('flashes', root, { title: "Hai tia chớp", sub: "ánh sáng từ mỗi cú sét, với c đối với mọi người quan sát" });
    const fl = [packet(fg, 'red', "Tia chớp từ cú sét phía sau"), packet(fg, 'red', "Tia chớp từ cú sét phía trước")];
    const bolt = [-1, 1].map(s => { const g = new THREE.Group(); fg.add(g); const pts = [V(0, 3.4, 0), V(0.35, 2.3, 0), V(-0.15, 2.1, 0), V(0.2, 0.9, 0)];
      for (let i = 0; i < 3; i++) setRod(rod(g, { r: 0.05, pal: 'red', name: "Sét" }), pts[i], pts[i + 1]); g.position.set(X + s * T.half, Y, 0.6); return g; });
    const hits = [0, 1].map(() => bead(tg, 0.32, 'red', "Tia chớp đến hành khách", 'lo'));
    hits.forEach(m => { m.material = shadeMat('red', { opacity: 0.35 }); m.userData.noEdge = true; });
    const dx = [V(1, 0, 0), V(-1, 0, 0)];
    labels.push(mark("người quan sát trên mặt đất", () => V(X, Y - 1.35, 0.7), 'tick'),
      live(() => train.position.clone().add(V(0, 1.75, 0)), () => "<i>v</i> = 0.6<i>c</i>", "vec blue"),
      { cls: 'mark', html: "tia chớp phía trước gặp hành khách", at: () => { const w = M.phase(cur, R) - T.strike; return w > M.TR_FRONT && w < M.TR_FRONT + 1.6 ? train.position.clone().add(V(0.3, 2.4, 0)) : null; } },
      { cls: 'mark', html: "cả hai đến người quan sát trên mặt đất", at: () => { const w = M.phase(cur, R) - T.strike; return w > M.TR_MID && w < M.TR_MID + 1.4 ? V(X, Y - 2.0, 0.7) : null; } },
      { cls: 'mark', html: "tia chớp phía sau, 3.75 s sau", at: () => { const w = M.phase(cur, R) - T.strike; return w > M.TR_BACK && w < M.TR_BACK + 1.6 ? train.position.clone().add(V(0.3, 2.4, 0)) : null; } });
    ups.push(s => {
      const t = M.phase(s.c, R), w = t - T.strike, f = ends(t / R, 0.06);
      train.position.set(X + M.TR_V * w, Y, 0); train.scale.setScalar(Math.max(f, 1e-3));
      bolt.forEach(b => { b.visible = w > 0 && w < 0.5; });
      fl.forEach((p, k) => {
        const head = (k ? T.half : -T.half) + (k ? -1 : 1) * T.c * w;
        p.visible = w > 0 && w < 6.0; if (p.visible) p.set(tmp.set(X + head, Y + 0.3, 0.75), dx[k], Math.min(1.6, T.c * w + 0.01), 0.35, 0);
      });
      [M.TR_BACK, M.TR_FRONT].forEach((th, k) => { const q = (w - th) / 0.8; hits[k].visible = q > 0 && q < 1; hits[k].position.set(X + M.TR_V * w, Y + 0.7, 0.4); hits[k].scale.setScalar(0.2 + 0.5 * q); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
