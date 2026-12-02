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
    const lg = asm('light', root, { title: "光線", sub: "x = ±ct:在每個參考系中都是同樣的 45°" });
    curve(B, lg, x => x, -0.6, 2.2, { r: 0.022, pal: 'red', tone: 'mid', name: "光,向右運動" });
    curve(B, lg, x => -x, -0.6, 0.6, { r: 0.022, pal: 'red', tone: 'mid', name: "光,向左運動" });
    const pg = asm('primed', root, { title: "運動參考系的座標軸", sub: "ct′ 沿著它的世界線,x′ 沿著它的「現在」線:兩者傾斜相同的角度" });
    const ctA = rod(pg, { r: 0.03, pal: 'blue', name: "ct′ 軸" }), xA = rod(pg, { r: 0.03, pal: 'blue', name: "x′ 軸" });
    const tk = [1, 2, 3, 4].map(() => bead(pg, 0.07, 'blue', "加撇座標軸上的單位", 'hi'));
    const eg = asm('event', root, { title: "事件", sub: `在 S 中 x = ${M.EV.x} m,t = ${(M.EV.t * 1e6).toFixed(2)} μs` });
    const ev = dot(eg, { r: 0.13, pal: 'red', name: "事件" }); putAt(B, ev, M.EV.x / 1000, M.EV_CT / 1000, 0.1);
    const pr = [rod(eg, { r: 0.016, pal: 'ink', tone: 'lo', name: "它在 S 中的 x" }), rod(eg, { r: 0.016, pal: 'ink', tone: 'lo', name: "它在 S 中的 ct" })];
    setRod(pr[0], B.P(M.EV.x / 1000, 0, 0.03), B.P(M.EV.x / 1000, M.EV_CT / 1000, 0.03)); setRod(pr[1], B.P(0, M.EV_CT / 1000, 0.03), B.P(M.EV.x / 1000, M.EV_CT / 1000, 0.03));
    const pp = [rod(eg, { r: 0.016, pal: 'blue', tone: 'mid', name: "它在 S′ 中的 x′" }), rod(eg, { r: 0.016, pal: 'blue', tone: 'mid', name: "它在 S′ 中的 ct′" })];
    labels.push(...B.tickLabels({ xName: "<i>x</i> (km)", yName: "<i>ct</i> (km)" }),
      mark('light', () => B.P(1.95, 2.1), 'tick'), mark('E', () => B.P(M.EV.x / 1000 + 0.1, M.EV_CT / 1000 + 0.12), "vec red"),
      live(() => { const b = M.diaBeta(cur); return B.P(2.1 * b + 0.12, 2.1, 0.05); }, () => M.diaBeta(cur) > 0.03 ? "<i>ct</i>′" : '', "vec blue"),
      live(() => { const b = M.diaBeta(cur); return B.P(2.15, 2.15 * b + 0.12, 0.05); }, () => M.diaBeta(cur) > 0.03 ? "<i>x</i>′" : '', "vec blue"),
      live(() => B.P(1.1, -0.45), () => `S′ 以 ${M.diaBeta(cur).toFixed(2)}<i>c</i> 運動`));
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
    const cg = asm('cone', root, { title: "光錐", sub: "內部:類時,可到達;外部:類空,到不了" });
    region(B, cg, { pal: 'red', opacity: 0.08, name: "類時:在光錐之內" }).set(x => Math.abs(x), () => 2.6, -1.6, 2.0);
    curve(B, cg, x => Math.abs(x), -1.6, 2.0, { r: 0.022, pal: 'red', tone: 'mid', name: "光錐" });
    const hg = asm('hyper', root, { title: "同一間隔的雙曲線", sub: "每個參考系的座標都滿足 (ct)² − x² = s²" });
    for (const s of [0.5, 1.5]) curve(B, hg, x => Math.sqrt(s * s + x * x), -1.6, 2.0, { r: 0.012, pal: 'dark', tone: 'faint', name: `s = ${s} km` });
    curve(B, hg, x => Math.sqrt(M.S2 / 1e6 + x * x), -1.6, 2.0, { r: 0.03, pal: 'ink', name: `s = ${(M.S).toFixed(0)} m` });
    const eg = asm('evframe', root, { title: "事件,在以 β 運動的參考系中", sub: "它的 x 與 ct 會改變;(ct)² − x² 不會" });
    const ev = dot(eg, { r: 0.13, pal: 'blue', name: "事件,在這個參考系中" });
    const og = dot(root, { r: 0.1, pal: 'ink', name: "原點事件" }); putAt(B, og, 0, 0, 0.08);
    const sg = asm('spacelike', root, { title: "一對類空事件", sub: "Δx = 1500 m,cΔt = 600 m:沒有任何訊號能把它們連起來" });
    const sp = dot(sg, { r: 0.11, pal: 'dark', name: "類空事件" }); putAt(B, sp, M.SP.x / 1000, M.C * M.SP.t / 1000, 0.08);
    const rest = dashes(root, B.P(0, 0, 0.02), B.P(M.REST_B * 2.0, 2.0, 0.02), 20, COLOR.blue);
    labels.push(...B.tickLabels({ xName: "<i>x</i> (km)", yName: "<i>ct</i> (km)" }),
      mark('timelike', () => B.P(-0.35, 2.3), 'tick'), mark('spacelike', () => B.P(-1.3, 0.35), 'tick'),
      mark(`<i>s</i> = ${M.S.toFixed(0)} m`, () => B.P(-1.25, 1.75), 'tick'),
      live(() => B.P(1.35, -0.5), () => { const b = M.intBeta(cur), [x, ct] = M.intAt(b); return `β = ${fx(b)}:<i>x</i>′ = ${fx(x * 1000, 0)} m,<i>ct</i>′ = ${fx(ct * 1000, 0)} m`; }));
    ups.push(s => { const [x, ct] = M.intAt(M.intBeta(s.c)); putAt(B, ev, x, ct, 0.1); });
  }

  // ---------- 2.4 a rocket at 0.6c fires a probe at 0.6c: it goes 0.88c, not 1.2c ----------
  {
    const X = ST.addition, A = M.ADD, Y = 2.4, x0 = X - 6.2, fc = A.fc;
    part(root, box(14, 0.12, 0.8, 0.02), { pal: 'base', tone: 'lo', name: "地面", pos: [X + 0.6, Y - 0.6, 0] });
    const rg = asm('rocket', root, { title: "火箭", sub: "相對於地面 0.6c" });
    const rk = new THREE.Group(); rg.add(rk);
    part(rk, box(1.3, 0.42, 0.42, 0.12), { pal: 'blue', tone: 'mid', name: "火箭" });
    part(rk, cyl(0.001, 0.4, 20, 0.21), { pal: 'blue', tone: 'mid', name: "火箭頭部", pos: [0.85, 0, 0], rot: [0, 0, -Math.PI / 2] });
    const pg = asm('probe', root, { title: "探測器", sub: "相對於火箭 0.6c:相對於地面 0.882c" });
    const pb = bead(pg, 0.14, 'red', "探針", 'hi');
    const gg = asm('galileo', root, { title: "伽利略的探測器", sub: "速率直接相加:1.2c,在光的前方。這從不會發生" });
    const gb = bead(gg, 0.12, 'dark', "探測器,如果速率直接相加", 'lo');
    const lg = asm('lightp', root, { title: "光脈衝", sub: "與探測器同時發射:對每位觀察者都是 c" });
    const lp = packet(lg, 'red', "光脈衝", { amp: 0.12 });
    const B = graphBoard(root, { at: [X - 3.0, -4.2, 0], x: [0, 1], y: [0, 1.6], unit: 3.2, grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const cg = asm('addcurve', root, { title: "速度相加", sub: "u = (u′ + v)/(1 + u′v/c²),其中 v = 0.6c" });
    curve(B, cg, u => M.add(u, A.v), 0, 1, { r: 0.03, pal: 'ink', name: "相對論的和" });
    curve(B, cg, u => u + A.v, 0, 1, { r: 0.014, pal: 'dark', tone: 'lo', name: "伽利略的和" });
    dashes(root, B.P(0, 1, 0.02), B.P(1, 1, 0.02), 20, COLOR.red);
    const cd = dot(cg, { r: 0.11, pal: 'red', name: "u′ = 0.6c" }); putAt(B, cd, A.u, M.ADD_U, 0.08);
    labels.push(...B.tickLabels({ xName: "<i>u</i>′/<i>c</i>", yName: "<i>u</i>/<i>c</i>" }), mark("<i>c</i>", () => B.P(1.06, 1.0), "vec red"), mark("伽利略", () => B.P(0.55, 1.42), 'tick'),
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
    const sg = asm('source', root, { title: "波源", sub: "以 0.5c 向右運動,每個週期發出一個波峰" });
    const src = bead(sg, 0.2, 'blue', "運動的波源", 'hi');
    const cg = asm('crests', root, { title: "波峰", sub: "每個都是以發出處為圓心的圓,以 c 增大" });
    const rings = Array.from({ length: D.n }, () => ring(cg, 'red', "波峰", 0.025));
    const og = asm('observers', root, { title: "兩位觀察者", sub: "前方:頻率較高(藍移);後方:頻率較低(紅移)" });
    for (const [x, n] of [[X + 6.6, "前方的觀察者"], [X - 6.6, "後方的觀察者"]]) { part(og, cyl(0.14, 0.8, 14), { pal: 'dark', tone: 'mid', name: n, pos: [x, Y - 0.3, 0] }); part(og, new THREE.SphereGeometry(0.18, 14, 10), { pal: 'dark', tone: 'mid', name: n, pos: [x, Y + 0.3, 0] }); }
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
    const eg = asm('earthtwin', root, { title: "留下的雙胞胎", sub: "10.0 年:直的世界線的固有時間最長" });
    setRod(rod(eg, { r: 0.04, pal: 'ink', name: "地球雙胞胎的世界線" }), B.P(0, 0, 0.03), B.P(0, M.TW_EARTH, 0.03));
    const tg = asm('traveler', root, { title: "旅行的雙胞胎", sub: `以 ${T.beta}c 飛到 ${T.d} ly 外的一顆星再回來:6.0 年` });
    setRod(rod(tg, { r: 0.04, pal: 'blue', name: "旅行者的世界線,去程" }), B.P(0, 0, 0.03), B.P(T.d, M.TW_EARTH / 2, 0.03));
    setRod(rod(tg, { r: 0.04, pal: 'blue', name: "旅行者的世界線,回程" }), B.P(T.d, M.TW_EARTH / 2, 0.03), B.P(0, M.TW_EARTH, 0.03));
    const ye = Array.from({ length: 10 }, (_, k) => { const m = bead(eg, 0.08, 'dark', "地球時鐘上的一年"); putAt(B, m, 0, k + 1, 0.06); return m; });
    const yt = Array.from({ length: 6 }, (_, k) => { const t = (k + 1) * M.TW_G, m = bead(tg, 0.09, 'blue', "旅行者時鐘上的一年", 'hi'); putAt(B, m, M.twX(t), t, 0.06); return m; });
    const ng = asm('nows', root, { title: "旅行者的「現在」線", sub: "掉頭使它們甩動:地球的時鐘從 1.8 年跳到 8.2 年" });
    setRod(rod(ng, { r: 0.016, pal: 'blue', tone: 'lo', name: "對旅行者同時,去程" }), B.P(0, M.TW_OUT, 0.02), B.P(T.d, M.TW_EARTH / 2, 0.02));
    setRod(rod(ng, { r: 0.016, pal: 'blue', tone: 'lo', name: "對旅行者同時,回程" }), B.P(0, M.TW_IN, 0.02), B.P(T.d, M.TW_EARTH / 2, 0.02));
    const pe = dot(root, { r: 0.13, pal: 'ink', name: "此刻的地球雙胞胎" }), pt = dot(root, { r: 0.14, pal: 'blue', name: "此刻的旅行者" });
    labels.push(...B.tickLabels({ xName: "<i>x</i> (ly)", yName: "<i>t</i> (yr)" }), mark('star', () => B.P(T.d + 0.3, M.TW_EARTH / 2), 'tick'),
      mark(`${M.TW_OUT.toFixed(1)}`, () => B.P(-0.45, M.TW_OUT), 'tick'), mark(`${M.TW_IN.toFixed(1)}`, () => B.P(-0.45, M.TW_IN), 'tick'),
      live(() => B.P(2.5, 10.2), () => { const t = M.twT(cur); return `地球 ${t.toFixed(1)} yr · 旅行者 ${M.twTau(t).toFixed(1)} yr`; }));
    ups.push(s => {
      const t = M.twT(s.c);
      putAt(B, pe, 0, t, 0.1); putAt(B, pt, M.twX(t), t, 0.1);
      ye.forEach((m, k) => { m.scale.setScalar(k + 1 <= t + 1e-6 ? 0.08 : 0.04); });
      yt.forEach((m, k) => { m.scale.setScalar((k + 1) * M.TW_G <= t + 1e-6 ? 0.09 : 0.045); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
