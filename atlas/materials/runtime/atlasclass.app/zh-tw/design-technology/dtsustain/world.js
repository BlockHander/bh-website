// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A drinks bottle
// travels its life cycle; phones are replaced and repaired; three pillars overlap; kettles boil; material flows in a
// line and in loops; a product comes apart; two bottles are scored, and their life-cycle energy and eco-points are
// added up. Colour code: red is what the page is about (the bottle, the short-lived phone, glue, the overlap, the full
// kettle's energy, the circular loop, the innermost loop, the battery, product X, PET's stage energy, the steel
// bottle); blue the second thing (the long-lived phone, screws, the cup's worth, biological loops, product Y, PET's
// running total).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, bars } from '../kit.js';
import { V, lerp, smooth, mark, live, slab, stick, fader, person, HIP_STAND } from '../dt.js';
import * as M from './model.js';

export const ST = { life: 0, obsolete: 40, repair: 80, pillars: 120, energy: 160, flow: 200, butterfly: 240, disasm: 280, analysis: 320, stages: 360, compare: 400, eco: 440 };
const TAU = 2 * Math.PI;
// a 500 mL bottle (about 2.6 tall) standing on y = 0: PET with a waisted neck, or a straight steel flask
const bottleGeo = steel => new THREE.LatheGeometry((steel ? [[0, 0], [0.5, 0], [0.55, 0.08], [0.55, 2.0], [0.42, 2.25], [0.42, 2.6], [0, 2.6]] : [[0, 0], [0.45, 0], [0.52, 0.12], [0.52, 1.55], [0.22, 2.05], [0.18, 2.3], [0.2, 2.35], [0.2, 2.55], [0, 2.55]]).map(([x, y]) => new THREE.Vector2(x, y)), 32);
const disc = r => cyl(r, 0.05, 64).rotateX(Math.PI / 2);
const arc = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, r, 10);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const home = m => { m.userData.home = null; return m; };
  const bottle = (parent, steel, name, pal) => part(parent, bottleGeo(steel), { pal: pal || (steel ? 'dark' : 'paper'), tone: 'mid', name });

  // ---------- opener: a bottle travels the five stages of its life around a ring ----------
  {
    const x0 = ST.life, R = 7, ang = i => -Math.PI / 2 - i * TAU / 5, at = i => V(x0 + R * Math.cos(ang(i)), 0, -R * Math.sin(ang(i)));
    const rg = asm('ring', root, { title: "生命週期", sub: "搖籃到墳墓；如果被回收，又回到搖籃" });
    part(rg, new THREE.TorusGeometry(R, 0.05, 8, 120), { pal: 'ink', tone: 'lo', name: "路徑", pos: [x0, 0.02, 0], rot: [Math.PI / 2, 0, 0] });
    slab(rg, 20, 0.1, 20, [x0, -0.08, 0], { pal: 'base', tone: 'lo', name: "地面" });
    const gs = M.STAGES.map((n, i) => asm(`st_${i}`, root, { title: n[0].toUpperCase() + n.slice(1), sub: ["石油與天然氣變成 PET 樹脂；礦石變成鋼", "模塑、成形、裝配", "卡車與輪船運往商店", "灌裝、攜帶、倒空、清洗", "填埋、焚燒或回收"][i] }));
    gs.forEach((g, i) => slab(g, 2.4, 0.3, 2.4, [at(i).x, 0.15, at(i).z], { pal: 'paper', tone: 'mid', name: "車站" }));
    const p0 = at(0), p1 = at(1), p2 = at(2), p3 = at(3), p4 = at(4);
    [[-0.4, 0], [0.4, 0.1], [0, -0.4]].forEach(([dx, dz], j) => part(gs[0], new THREE.SphereGeometry(0.42, 20, 14), { pal: 'dark', tone: j ? 'mid' : 'lo', name: "原物料", pos: [p0.x + dx, 0.62, p0.z + dz] }));
    slab(gs[1], 1.6, 1.1, 1.2, [p1.x, 0.85, p1.z], { pal: 'base', tone: 'mid', name: "工廠" });
    part(gs[1], cyl(0.18, 1.2, 16), { pal: 'dark', tone: 'mid', name: "煙囪", pos: [p1.x + 0.5, 1.9, p1.z] });
    slab(gs[2], 1.4, 0.9, 0.9, [p2.x - 0.2, 1.0, p2.z], { pal: 'base', tone: 'mid', name: "卡車車身" });
    slab(gs[2], 0.5, 0.65, 0.9, [p2.x + 0.75, 0.88, p2.z], { pal: 'dark', tone: 'mid', name: "駕駛室" });
    for (const [dx, dz] of [[-0.55, 0.45], [0.55, 0.45], [-0.55, -0.45], [0.55, -0.45]]) part(gs[2], cyl(0.2, 0.12, 20).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "車輪", pos: [p2.x + dx, 0.5, p2.z + dz] });
    const who = person(gs[3], { pal: 'paper', name: "使用者" }); who.set({ sh: 1.2, el: 0.9 }, V(p3.x - 0.5, 0.3 + HIP_STAND * 2.4, p3.z), 2.4);
    part(gs[4], cyl(0.6, 1.2, 28, 0.7), { pal: 'dark', tone: 'mid', name: "組", pos: [p4.x, 0.9, p4.z] });
    const bg = asm('bottle', root, { title: "一隻飲料瓶", sub: "被追蹤生命週期的產品" });
    const b = home(bottle(bg, false, "PET 瓶", 'red')); b.scale.setScalar(0.7);
    labels.push(...M.STAGES.map((n, i) => mark(n, () => at(i).add(V(0, 3.0, 0)))));
    ups.push(s => {
      const { k, u } = M.cycle(s, 'life', 5), m = smooth(0.55, 0.95, u), a = lerp(ang(k), ang(k + 1), m);
      b.position.set(x0 + R * Math.cos(a), 0.3 + 0.8 * Math.sin(Math.PI * m), -R * Math.sin(a));
      if (k === 3) b.position.add(V(0.5, 0, 0));
    });
  }

  // ---------- C1.1 planned obsolescence: two phones' service lives laid along ten years ----------
  {
    const x0 = ST.obsolete, O = M.OBS;
    const B = graphBoard(root, { at: [x0 - 7, -1.2, 0], x: [0, 10], y: [0, 3.2], unit: [1.4, 1.4], grid: [1, 0], ticks: [1, 1] });
    const rows = [['short', `設計壽命為 ${O.short} 年的手機`, O.short, O.nShort, 'red', 2.2], ['long', `設計壽命為 ${O.long} 年的手機`, O.long, O.nLong, 'blue', 0.8]].map(([k, title, life, n, pal, y]) => {
      const g = asm(k, root, { title, sub: `${O.years} 年裡的 ${n} 部手機，製造它們產生 ${n * O.co2} kg CO₂e` });
      const items = Array.from({ length: n }, (_, i) => ({ t: i * life, bar: home(part(g, box(1, 0.36, 0.2, 0.03), { pal, tone: 'mid', name: `手機 ${i + 1}：使用中` })), ph: home(part(g, box(0.42, 0.8, 0.08, 0.05), { pal: 'ink', tone: 'mid', name: `手機 ${i + 1}` })) }));
      return { k, life, n, y, items, pal };
    });
    const cg = asm('cursor', root, { title: "時間", sub: `${O.years} 年` });
    const cur = rod(cg, { r: 0.04, pal: 'ink', name: "現在" });
    const yr = s => O.years * smooth(0.03, 0.85, M.U(s, 'obsolete'));
    const bought = (r, Y) => r.items.filter(it => Y >= it.t - 1e-9).length;
    labels.push(...B.tickLabels({ xName: 'years', yName: '', skipY: [1, 2, 3] }),
      ...rows.map(r => live(() => B.P(10, r.y).add(V(2.2, 0, 0)), () => `${bought(r, yr(now))} × ${O.co2} = ${bought(r, yr(now)) * O.co2} kg CO₂e`, `vec ${r.pal}`)),
      mark(`${O.short} 年的設計`, () => B.P(0, 2.2 + 0.6).add(V(1.3, 0.1, 0)), "vec red"), mark(`${O.long} 年的設計`, () => B.P(0, 0.8 + 0.6).add(V(1.3, 0.1, 0)), "vec blue"));
    ups.push(s => {
      const Y = yr(s), o = 1 - smooth(0.93, 0.99, M.U(s, 'obsolete'));
      for (const r of rows) for (const it of r.items) {
        const L = Math.min(Math.max(Y - it.t, 0), r.life); it.bar.visible = it.ph.visible = Y >= it.t - 1e-9 && o > 0.5;
        it.bar.scale.x = Math.max(L * B.ux - 0.08, 0.01); it.bar.position.copy(B.P(it.t + L / 2, r.y, 0.15));
        it.ph.position.copy(B.P(it.t, r.y, 0.3)).add(V(0.2, 0, 0));
      }
      setRod(cur, B.P(Y, 0, 0.35), B.P(Y, 3.2, 0.35));
    });
  }

  // ---------- C1.1 right to repair: a phone held with screws opens; a glued one does not ----------
  {
    const x0 = ST.repair, L = [["後蓋", 'dark'], ["電池", 'base'], ["電路板", 'base'], ["螢幕", 'ink']];
    const mk = (x, key, title, sub) => { const g = asm(key, root, { title, sub }); return { x, g, ls: L.map(([n, pal], i) => home(part(g, box(2.4, i === 1 || i === 2 ? 0.16 : 0.12, i === 1 ? 2.8 : 4.6, 0.04), { pal, tone: 'mid', name: n }))) }; };
    const A = mk(x0 - 3.2, 'phoneA', "為維修而設計", `螺釘與標準零件：可維修性指數 ${M.f(M.RIX.A, 1)}/10`);
    const Bp = mk(x0 + 3.2, 'phoneB', "被膠封死", `電池與螢幕被膠黏死：可維修性指數 ${M.f(M.RIX.B, 1)}/10`);
    const sg = asm('screws', root, { title: "螺絲", sub: "標準的螺釘頭：用普通螺絲刀就能擰開" });
    const screws = [[-1, -2.1], [1, -2.1], [-1, 2.1], [1, 2.1]].map(([dx, dz]) => ({ dx, dz, m: home(part(sg, cyl(0.12, 0.3, 16), { pal: 'blue', tone: 'hi', name: "螺桿" })) }));
    const gg = asm('glue', root, { title: "黏著劑", sub: "必須加熱軟化後撐開，常常會弄壞螢幕" });
    const glue = [[0, -2.25, 2.3, 0.1], [0, 2.25, 2.3, 0.1], [-1.15, 0, 0.1, 4.5], [1.15, 0, 0.1, 4.5]].map(([dx, dz, w, d]) => ({ dx, dz, m: home(part(gg, box(w, 0.08, d, 0.02), { pal: 'red', tone: 'hi', name: "膠線" })) }));
    slab(sg, 16, 0.1, 8, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "實驗桌" });
    const ly = i => 0.06 + i * 0.15;
    labels.push(mark(`可維修：${M.f(M.RIX.A, 1)}/10`, () => V(A.x, 0.3, 3.3), "vec blue"), mark(`膠黏：${M.f(M.RIX.B, 1)}/10`, () => V(Bp.x, 0.3, 3.3), "vec red"));
    ups.push(s => {
      const u = M.U(s, 'repair'), sc = smooth(0.06, 0.22, u) * (1 - smooth(0.82, 0.95, u)), op = smooth(0.25, 0.5, u) * (1 - smooth(0.7, 0.85, u)), pry = Math.max(0, Math.sin(Math.PI * smooth(0.3, 0.6, u))) * (1 - smooth(0.7, 0.85, u));
      A.ls.forEach((m, i) => m.position.set(A.x, ly(i) + op * i * 0.9, 0));
      Bp.ls.forEach((m, i) => { m.position.set(Bp.x, ly(i) + (i === 3 ? 0.12 * pry : 0), 0); m.rotation.x = i === 3 ? -0.05 * pry : 0; });
      for (const { dx, dz, m } of screws) { m.position.set(A.x + dx, ly(3) + 0.12 + op * 2.7 + 0.6 * sc, dz); m.rotation.y = sc * 12; m.visible = true; }
      for (const { dx, dz, m } of glue) m.position.set(Bp.x + dx, ly(3) - 0.08, dz);
    });
  }

  // ---------- C2.1 the three pillars: environmental, social and economic, sliding together ----------
  {
    const x0 = ST.pillars, R = 2.8, y0 = 2.2;
    const P = [['env', "環境", "資源、能量、排放、廢物、生物多樣性", Math.PI / 2], ['soc', "社會", "健康、安全、公平的勞動、社區、可及性", Math.PI * 7 / 6], ['econ', "經濟", "成本、利潤、就業、可行的企業", -Math.PI / 6]];
    slab(asm('pboard', root, { title: "三重底線", sub: "人、地球、利潤" }), 16, 13, 0.12, [x0, y0, -0.3], { pal: 'board', tone: 'lo', name: "看板" });
    const ds = P.map(([k, t, sub, a]) => { const g = asm(k, root, { title: t, sub }); const d = home(part(g, disc(R), { pal: 'dark', tone: 'mid', name: t, mat: fader('dark', 0.22) })); const rim = home(part(g, new THREE.TorusGeometry(R, 0.05, 8, 96), { pal: 'ink', tone: 'mid', name: `${t}：邊` })); return { a, d, rim, t }; });
    const cg = asm('core', root, { title: "可持續設計", sub: "三者同時滿足的地方" });
    const core = home(part(cg, new THREE.SphereGeometry(0.5, 24, 16), { pal: 'red', tone: 'hi', name: "可持續" }));
    const off = s => lerp(4.2, 1.7, smooth(0.08, 0.5, M.U(s, 'pillars')) * (1 - smooth(0.88, 0.98, M.U(s, 'pillars'))));
    labels.push(...ds.map(({ a, t }) => live(() => { const d = off(now) + R * 0.55; return V(x0 + d * Math.cos(a), y0 + d * Math.sin(a), 0.3); }, () => t.toLowerCase(), 'mark')),
      live(() => (off(now) < 2.2 ? V(x0, y0 - 1.3, 0.4) : null), () => 'sustainable', "vec red"));
    ups.push(s => {
      const d = off(s);
      for (const { a, d: m, rim } of ds) { const p = V(x0 + d * Math.cos(a), y0 + d * Math.sin(a), 0); m.position.copy(p); rim.position.copy(p).add(V(0, 0, 0.03)); }
      core.position.set(x0, y0, 0.3); core.visible = d < 2.2; core.scale.setScalar(smooth(2.6, 1.8, d) || 0.01);
    });
  }

  // ---------- C2.1 energy in use: a full kettle and a kettle with one mug's water, on the same power ----------
  {
    const x0 = ST.energy, K = M.KET, hL = 1.3, xs = [x0 - 6.5, x0 - 2.5];
    const ks = [['kfull', `一壺滿水，${K.full} L`, K.full, 'red'], ['kcup', `一杯水的量，${K.cup} L`, K.cup, 'blue']].map(([key, title, m, pal], i) => {
      const g = asm(key, root, { title, sub: `${K.P / 1000} kW;${M.r0(m * K.c * K.dT / K.P)} s 燒開` });
      slab(g, 2.6, 0.3, 2.6, [xs[i], 0.15, 0], { pal: 'ink', tone: 'mid', name: "鹼基" });
      part(g, cyl(1.1, 2.8, 40, 0.95), { pal: 'paper', tone: 'mid', name: "水壺本體", pos: [xs[i], 1.7, 0], mat: fader('paper', 0.35) });
      part(g, cyl(0.96, m * hL, 40), { pal, tone: 'mid', name: "水", pos: [xs[i], 0.32 + m * hL / 2, 0], mat: fader(pal, 0.55) });
      part(g, box(0.25, 1.6, 0.4, 0.08), { pal: 'dark', tone: 'mid', name: "門把", pos: [xs[i] - 1.25, 1.9, 0] });
      return { m, i };
    });
    const B = graphBoard(root, { at: [x0 + 1, 0, 0], x: [0.5, 2.5], y: [0, 600], unit: [2.2, 0.01], grid: [0, 100], ticks: [1, 100] });
    const eg = asm('ebars', root, { title: "加熱水所需的能量", sub: "Q = mcΔT" });
    const bs = [bars(B, eg, 1, { pal: 'red', opacity: 0.9, depth: 0.04, name: "滿壺水：能量" }), bars(B, eg, 1, { pal: 'blue', opacity: 0.9, depth: 0.04, name: "一杯水：能量" })];
    slab(eg, 17, 0.1, 6, [x0 - 1.5, -0.05, 0], { pal: 'base', tone: 'lo', name: "檯面" });
    const tt = s => K.tFull * 1.05 * smooth(0.04, 0.8, M.U(s, 'energy')) * (1 - smooth(0.92, 0.99, M.U(s, 'energy')));
    const Tof = (m, t) => Math.min(K.t1, K.t0 + K.P * t / (m * K.c));
    labels.push(...B.tickLabels({ xName: '', yName: "能量（kJ）", xTicks: false }), mark(`${K.full} L`, () => B.P(1, 0).add(V(0, -0.4, 0))), mark(`${K.cup} L`, () => B.P(2, 0).add(V(0, -0.4, 0))),
      ...ks.map(k => live(() => V(xs[k.i], 3.8, 0), () => `${M.r0(Tof(k.m, tt(now)))} °C`, k.i ? "vec blue" : "vec red")),
      ...ks.map(k => live(() => B.P(k.i + 1, k.m * K.c * (Tof(k.m, tt(now)) - K.t0) / 1000).add(V(0, 0.35, 0.2)), () => `${M.r0(k.m * K.c * (Tof(k.m, tt(now)) - K.t0) / 1000)} kJ`, 'mark')),
      live(() => V(x0 - 4.5, 5, 0), () => `t = ${M.r0(tt(now))} s`, 'mark'));
    ups.push(s => { const t = tt(s); ks.forEach((k, i) => bs[i].set([[i + 0.65, i + 1.35, k.m * K.c * (Tof(k.m, t) - K.t0) / 1000]])); });
  }

  // ---------- C2.2 linear and circular: material that flows once to landfill, and material that loops ----------
  {
    const x0 = ST.flow, F = M.FLOW, yl = 4.2, yc = -1.4, Rc = 2.6, N = 10;
    const lg = asm('linear', root, { title: "線性經濟", sub: "獲取、製造、使用、丟棄" });
    stick(lg, V(x0 - 8, yl, 0), V(x0 + 6.5, yl, 0), 0.05, { pal: 'ink', tone: 'lo', name: "路徑" });
    ['take', 'make', 'use', 'dispose'].forEach((t, i) => { slab(lg, 1.2, 0.8, 1.2, [x0 - 7 + i * 4.4, yl - 0.45, 0], { pal: 'paper', tone: 'mid', name: t }); labels.push(mark(t, () => V(x0 - 7 + i * 4.4, yl + 0.9, 0))); });
    const fg = asm('landfill', root, { title: "垃圾填埋場", sub: "線性經濟中幾乎每件產品的歸宿" });
    const pile = home(part(fg, cyl(1.6, 1, 32, 0.4), { pal: 'dark', tone: 'mid', name: "垃圾填埋場" }));
    const cg = asm('circular', root, { title: "循環經濟", sub: `材料持續使用：這裡每件產品回收 ${M.r0(F.r * 100)}%，做成下一件` });
    part(cg, new THREE.TorusGeometry(Rc, 0.05, 8, 96), { pal: 'red', tone: 'mid', name: "迴路", pos: [x0, yc, 0] });
    ['make', 'use', 'recover', 'remake'].forEach((t, i) => { const a = Math.PI / 2 - i * TAU / 4; slab(cg, 1.0, 1.0, 1.0, [x0 + Rc * Math.cos(a), yc + Rc * Math.sin(a), 0], { pal: 'paper', tone: 'mid', name: t }); labels.push(mark(t, () => V(x0 + (Rc + 1.3) * Math.cos(a), yc + (Rc + 1.3) * Math.sin(a), 0.2))); });
    const pl = Array.from({ length: 8 }, () => home(dot(lg, { r: 0.18, pal: 'dark', name: "材料" })));
    const pc = Array.from({ length: 8 }, () => home(dot(cg, { r: 0.18, pal: 'red', name: "材料" })));
    const made = s => Math.min(N, 1 + Math.floor(N * smooth(0.03, 0.9, M.U(s, 'flow'))));
    labels.push(live(() => V(x0 + 6.8, yl + 2.0, 0), () => `${made(now)} 件產品：${made(now)} 份新材料`, 'vec'),
      live(() => V(x0 + 6.8, yc + 2.6, 0), () => { const k = made(now); return `${k} 件產品：${M.f(1 + (k - 1) * (1 - F.r), 2)} 份新材料`; }, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'flow'), w = u * 4;
      pl.forEach((m, i) => { const p = M.frac(w + i / pl.length); m.position.set(x0 - 8 + 14.5 * p, yl + 0.25, 0); m.visible = p < 0.97; });
      pc.forEach((m, i) => { const a = Math.PI / 2 - TAU * M.frac(w + i / pc.length); m.position.set(x0 + Rc * Math.cos(a), yc + Rc * Math.sin(a), 0.1); });
      const h = 0.2 + 1.8 * (made(s) / N); pile.scale.set(1, h, 1); pile.position.set(x0 + 8.5, yl - 0.85 + h / 2, 0);
    });
  }

  // ---------- C2.2 the butterfly diagram: technical loops on one side, biological on the other ----------
  {
    const x0 = ST.butterfly, yb = -2.4, ytop = 5;
    const sg = asm('spine', root, { title: "價值鏈", sub: "材料、零件、產品、服務、使用者" });
    stick(sg, V(x0, ytop, 0), V(x0, yb, 0), 0.12, { pal: 'ink', tone: 'mid', name: "價值鏈" });
    ['materials', 'parts', 'product', 'service', 'user'].forEach((t, i) => { const y = ytop - i * (ytop - yb) / 4; slab(sg, 2.0, 0.55, 0.6, [x0, y, 0], { pal: 'paper', tone: 'mid', name: t }); labels.push(mark(t, () => V(x0, y, 0.4))); });
    const loop = (side, i, n) => { const yt = yb + (i + 1) * (ytop - yb) / (n + 0.6), a = 1.9 + i * 1.1, yc = (yb + yt) / 2, b = (yt - yb) / 2; return Array.from({ length: 41 }, (_, j) => { const t = Math.PI * j / 40; return V(x0 + side * a * Math.sin(t), yc - b * Math.cos(t), 0); }); };
    const ig = asm('inner', root, { title: "最內層的循環", sub: "維護與修理：最緊的循環保留的價值最多" });
    const tg = asm('tech', root, { title: "技術循環", sub: "不被消耗的產品與材料：保留、再使用、再製造、回收" });
    const bg = asm('bio', root, { title: "生物循環", sub: "可再生的材料，安全地回到土壤" });
    const paths = [];
    M.TECH.forEach((t, i) => { const p = loop(1, i, 4); part(i ? tg : ig, arc(p, 0.07), { pal: i ? 'ink' : 'red', tone: i ? 'mid' : 'hi', name: t }); paths.push({ p, m: home(dot(i ? tg : ig, { r: 0.2, pal: i ? 'dark' : 'red', name: t })) }); labels.push(mark(t, () => V(x0 + 7.9, p[20].y + 0.15, 0), i ? 'mark' : "vec red")); });
    M.BIO.forEach((t, i) => { const p = loop(-1, i, 3); part(bg, arc(p, 0.07), { pal: 'blue', tone: 'mid', name: t }); paths.push({ p, m: home(dot(bg, { r: 0.2, pal: 'blue', name: t })) }); labels.push(mark(t, () => V(x0 - 6.4, p[20].y + 0.15, 0), "vec blue")); });
    labels.push(mark('technical', () => V(x0 + 4.5, ytop + 1.1, 0), 'board'), mark('biological', () => V(x0 - 4.5, ytop + 1.1, 0), 'board'));
    ups.push(s => {
      const u = M.U(s, 'butterfly');
      paths.forEach(({ p, m }, i) => { const k = M.frac(u * [4, 4, 3, 2][i % 4]) * 40, j = Math.floor(k); m.position.copy(p[j]).lerp(p[Math.min(j + 1, 40)], k - j).add(V(0, 0, 0.12)); });
    });
  }

  // ---------- C2.2 design for disassembly: a product unscrewed, unclipped and unplugged against a clock ----------
  {
    const x0 = ST.disasm - 3, D = M.DIS, Fz = M.FAST;
    const hg = asm('housing', root, { title: "外殼", sub: "兩半：一個托盤與一個蓋子" });
    slab(hg, 4.4, 0.7, 2.8, [x0, 0.35, 0], { pal: 'paper', tone: 'mid', name: "托盤" });
    const lid = home(part(hg, box(4.4, 0.4, 2.8, 0.06), { pal: 'paper', tone: 'mid', name: "杯蓋" }));
    const fg = asm('fixings', root, { title: "緊韌體", sub: `${D.A.screw} 顆螺釘（每顆 ${Fz.screw} s）、${D.A.snap} 個卡扣（${Fz.snap} s）、${D.A.plug} 個插接連接器（${Fz.plug} s）` });
    const SP = [[-1.8, -1], [0, -1], [1.8, -1], [-1.8, 1], [0, 1], [1.8, 1]];
    const parts = M.SEQ.map((k, i) => {
      if (k === 'screw') { const [dx, dz] = SP[i]; return { k, i, dx, dz, m: home(part(fg, cyl(0.13, 0.5, 16), { pal: 'blue', tone: 'hi', name: "螺桿" })) }; }
      if (k === 'snap') { const sd = i % 2 ? 1 : -1; return { k, i, sd, m: home(part(fg, box(0.18, 0.7, 0.8, 0.03), { pal: 'blue', tone: 'mid', name: "卡扣式連接" })) }; }
      return { k, i, m: home(part(fg, box(0.5, 0.25, 0.35, 0.03), { pal: 'ink', tone: 'mid', name: "連接件" })) };
    });
    const bg = asm('battery', root, { title: "電池", sub: `${D.tA} s 取出：被更換，產品繼續使用` });
    const bat = home(part(bg, box(2.4, 0.4, 1.6, 0.06), { pal: 'red', tone: 'mid', name: "電池" }));
    const B = graphBoard(root, { at: [x0 + 4.5, 0, 0], x: [0.5, 2.5], y: [0, 140], unit: [1.8, 0.035], grid: [0, 20], ticks: [1, 40] });
    const tb = asm('dbars', root, { title: "取出電池的時間", sub: `設計 A ${D.tA} s；設計 B，膠黏，${D.tB} s` });
    const bs = [bars(B, tb, 1, { pal: 'blue', opacity: 0.9, depth: 0.04, name: "設計 A" }), bars(B, tb, 1, { pal: 'dark', opacity: 0.9, depth: 0.04, name: "設計 B（膠黏）" })];
    slab(hg, 16, 0.1, 6, [x0 + 4, -0.05, 0], { pal: 'base', tone: 'lo', name: "實驗桌" });
    const T = M.SEQT[M.SEQT.length - 1];
    const el = s => T * smooth(0.04, 0.8, M.U(s, 'disasm')) * (1 - smooth(0.93, 0.99, M.U(s, 'disasm')));
    labels.push(...B.tickLabels({ xName: '', yName: "時間 (s)", xTicks: false }), mark('A', () => B.P(1, 0).add(V(0, -0.4, 0))), mark("B，膠黏", () => B.P(2, 0).add(V(0, -0.4, 0))),
      live(() => V(x0, 4.4, 0), () => { const e = el(now), j = M.SEQT.findIndex(t => t > e + 1e-9); return `${M.r0(e)} s${j > 0 && j <= M.SEQ.length ? `: ${M.SEQ[j - 1] === 'plug' ? 'connector' : M.SEQ[j - 1]}` : ''}`; }, 'mark'),
      mark(`${D.tA} s`, () => B.P(1, D.tA).add(V(0, 0.35, 0.2)), "vec blue"), mark(`${D.tB} s`, () => B.P(2, D.tB).add(V(0, 0.35, 0.2)), 'mark'));
    ups.push(s => {
      const e = el(s), done = i => smooth(M.SEQT[i], M.SEQT[i + 1], e);
      const lidUp = done(M.SEQ.lastIndexOf('snap')) * 1.6, out = e >= T - 1e-6 ? smooth(0.8, 0.88, M.U(s, 'disasm')) * (1 - smooth(0.93, 0.99, M.U(s, 'disasm'))) : 0;
      lid.position.set(x0, 1.32 + lidUp, 0);
      for (const p of parts) {
        const d = done(p.i);
        if (p.k === 'screw') { p.m.position.set(x0 + p.dx, 1.62 + 0.8 * d, p.dz); p.m.rotation.y = d * 14; p.m.visible = d < 0.999; }
        else if (p.k === 'snap') { p.m.position.set(x0 + p.sd * 2.3, 1.0, 0); p.m.rotation.z = -p.sd * 0.6 * d; }
        else { p.m.position.set(x0 + 1.2, 0.95 + 0.6 * d, 0.6); p.m.visible = d < 0.999; }
      }
      bat.position.set(x0 - 0.4, 0.91 + 2.8 * out, 0);
      bs[0].set([[0.65, 1.35, D.tA]]); bs[1].set([[1.65, 2.35, D.tB]]);
    });
  }

  // ---------- C3.1 product analysis: a radar chart of two bottles' mean panel scores ----------
  {
    const x0 = ST.analysis, c = V(x0, 1.8, 0), R = 4, n = M.ACRIT.length, dir = i => V(Math.sin(i * TAU / n), Math.cos(i * TAU / n), 0);
    const rg = asm('radar', root, { title: "評分標準", sub: "由五位使用者組成的小組各依 1–5 打分；畫出平均分" });
    slab(rg, 12, 11.5, 0.12, [x0, 1.8, -0.2], { pal: 'board', tone: 'lo', name: "看板" });
    const seg = [];
    for (let k = 1; k <= 5; k++) for (let i = 0; i < n; i++) { const a = c.clone().addScaledVector(dir(i), R * k / 5), b = c.clone().addScaledVector(dir(i + 1), R * k / 5); seg.push(a.x, a.y, 0.01, b.x, b.y, 0.01); }
    for (let i = 0; i < n; i++) { const a = c.clone().addScaledVector(dir(i), R); seg.push(c.x, c.y, 0.01, a.x, a.y, 0.01); }
    lines(rg, seg);
    const poly = (key, title, sc, pal) => { const g = asm(key, root, { title, sub: `六項標準的平均分 ${M.f(M.mean(sc), 2)}` }); return { sc, rods: sc.map(() => rod(g, { r: 0.06, pal, name: title })), dots: sc.map(() => home(dot(g, { r: 0.14, pal, name: title }))) }; };
    const P = [poly('prodX', "瓶子 X", M.MEANS.X, 'red'), poly('prodY', "瓶子 Y", M.MEANS.Y, 'blue')];
    labels.push(...M.ACRIT.map((t, i) => mark(t, () => c.clone().addScaledVector(dir(i), R + 0.9))), ...[1, 2, 3, 4, 5].map(k => mark(`${k}`, () => c.clone().addScaledVector(dir(0), R * k / 5).add(V(0.25, 0.15, 0.05)), 'tick')),
      mark('X', () => V(x0 + 5.0, -3.0, 0), "vec red"), mark('Y', () => V(x0 + 5.0, -3.6, 0), "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'analysis'), o = 1 - smooth(0.92, 0.99, u);
      P.forEach(({ sc, rods, dots }, j) => {
        const g = smooth(0.05 + 0.3 * j, 0.3 + 0.3 * j, u) * o, pt = i => c.clone().addScaledVector(dir(i % n), R * sc[i % n] / 5 * g).add(V(0, 0, 0.1 + 0.02 * j));
        rods.forEach((m, i) => { setRod(m, pt(i), pt(i + 1)); m.visible = g > 0.02; });
        dots.forEach((m, i) => { m.position.copy(pt(i)); m.visible = g > 0.02; });
      });
    });
  }

  // ---------- C3.2 LCA (HL): a PET bottle passes the five stages; each stage's energy is added ----------
  {
    const x0 = ST.stages, xs = M.STAGES.map((_, i) => x0 - 6.4 + i * 3.2), L = M.LCA;
    const sg = asm('stations', root, { title: "五個階段", sub: "LCA 要統計每個階段的輸入與輸出" });
    xs.forEach(x => slab(sg, 2.0, 0.3, 2.0, [x, 0.15, 2.5], { pal: 'paper', tone: 'mid', name: "舞台" }));
    const bg = asm('petbottle', root, { title: "一隻一次性 PET 瓶", sub: `${M.PET.m * 1000} g PET` });
    const b = home(bottle(bg, false, "PET 瓶")); b.scale.setScalar(0.75);
    const B = graphBoard(root, { at: [x0 - 9.6, 1.0, 0], x: [0.5, 5.5], y: [0, 1], unit: [3.2, 5], grid: [0, 0.1], ticks: [1, 0.2] });
    const eg = asm('stagebars', root, { title: "每個階段的能量", sub: `每隻瓶子的 MJ；總計 ${M.f(L.petEach, 2)} MJ（粗略的典型值）` });
    const bs = bars(B, eg, 5, { pal: 'red', opacity: 0.9, depth: 0.04, name: "階段能量" });
    const pos = s => 5 * smooth(0.03, 0.85, M.U(s, 'stages'));
    labels.push(...B.tickLabels({ xName: '', yName: "能量（MJ）", xTicks: false }), ...M.STAGES.map((t, i) => mark(t, () => V(xs[i], -0.6, 2.5))),
      ...L.pet.map((e, i) => live(() => (pos(now) > i + 0.5 ? B.P(i + 1, e).add(V(0, 0.35, 0.2)) : null), () => M.f(e, 2), "vec red")),
      live(() => V(x0 + 6.4, 6.6, 0), () => `總計 ${M.f(L.pet.reduce((a, e, i) => a + (pos(now) > i + 0.5 ? e : 0), 0), 2)} MJ`, "vec red"));
    ups.push(s => {
      const p = pos(s), o = 1 - smooth(0.93, 0.99, M.U(s, 'stages')), k = Math.min(4, Math.floor(p)), m = smooth(0.6, 1, p - k);
      b.position.set(lerp(xs[k], xs[Math.min(k + 1, 4)], k < 4 ? m : 0), 0.3 + 0.6 * Math.sin(Math.PI * (k < 4 ? m : 0)), 2.5);
      bs.set(L.pet.map((e, i) => (p > i + 0.5 && o > 0.5 ? [i + 0.6, i + 1.4, Math.max(e, 0.004)] : null)));
    });
  }

  // ---------- C3.2 LCA comparison (HL): cumulative energy against number of uses; the break-even point ----------
  {
    const x0 = ST.compare, L = M.LCA;
    const B = graphBoard(root, { at: [x0 - 7, -1.5, 0], x: [0, L.N], y: [0, 50], unit: [0.3, 0.14], grid: [5, 5], ticks: [10, 10] });
    const pg = asm('petline', root, { title: "一次性 PET", sub: `每次使用都換一隻新瓶：每隻 ${M.f(L.petEach, 2)} MJ` });
    const sg = asm('steelline', root, { title: "可重複使用的鋼", sub: `製造並交付 ${M.f(L.steelFixed, 1)} MJ，之後每次使用清洗 ${L.steelUse} MJ` });
    curve(B, pg, M.petE, 0, L.N, { pal: 'blue', r: 0.05, name: "PET：累計能量" }); curve(B, sg, M.steelE, 0, L.N, { pal: 'red', r: 0.05, name: "鋼：累計能量" });
    const dp = home(dot(pg, { r: 0.16, pal: 'blue', name: "當前 PET" })), ds = home(dot(sg, { r: 0.16, pal: 'red', name: "當前鋼" }));
    const eg = asm('even', root, { title: "損益兩平", sub: `使用 ${M.f(L.even, 1)} 次後，鋼瓶用掉的能量就更少` });
    const ev = rod(eg, { r: 0.035, pal: 'ink', name: "損益兩平" }); setRod(ev, B.P(L.even, 0, 0.05), B.P(L.even, M.petE(L.even), 0.05));
    part(eg, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'ink', tone: 'hi', name: "損益兩平", pos: B.P(L.even, M.petE(L.even), 0.1).toArray() });
    const bp = bottle(pg, false, "PET 瓶"), bst = bottle(sg, true, "鋼瓶");
    bp.position.set(x0 + 7, -1.5, 0); bst.position.set(x0 + 8.6, -1.5, 0);
    const nn = s => L.N * smooth(0.03, 0.85, M.U(s, 'compare'));
    labels.push(...B.tickLabels({ xName: 'uses', yName: "能量（MJ）" }), mark(`${M.f(L.even, 1)} uses`, () => B.P(L.even, 0).add(V(0.2, 0.5, 0.1)), 'mark'),
      live(() => B.P(nn(now), M.petE(nn(now))).add(V(-0.3, 0.55, 0.2)), () => `${M.f(M.petE(nn(now)), 1)} MJ`, "vec blue"),
      live(() => B.P(nn(now), M.steelE(nn(now))).add(V(0.4, -0.5, 0.2)), () => `${M.f(M.steelE(nn(now)), 1)} MJ`, "vec red"),
      live(() => V(x0 - 1, 6.6, 0), () => `${M.r0(nn(now))} uses`, 'mark'), mark('PET', () => V(x0 + 7, 1.6, 0), "vec blue"), mark('steel', () => V(x0 + 8.6, 1.6, 0), "vec red"));
    ups.push(s => { const n = nn(s); dp.position.copy(B.P(n, M.petE(n), 0.12)); ds.position.copy(B.P(n, M.steelE(n), 0.12)); });
  }

  // ---------- C3.2 eco-indicators (HL): single-score points for each bottle as the uses mount ----------
  {
    const x0 = ST.eco, E = M.ECO;
    const B = graphBoard(root, { at: [x0 - 3.5, -1.5, 0], x: [0.5, 2.5], y: [0, 600], unit: [3, 0.0115], grid: [0, 50], ticks: [1, 100] });
    const g = asm('ecobars', root, { title: "生態指標得分", sub: "毫點：把所有損害合成一個加權數，示意值" });
    const bs = [bars(B, g, 1, { pal: 'blue', opacity: 0.9, depth: 0.04, name: "PET：點數" }), bars(B, g, 1, { pal: 'red', opacity: 0.9, depth: 0.04, name: "鋼：點數" })];
    const nn = s => E.N * smooth(0.03, 0.85, M.U(s, 'eco'));
    const bp = bottle(g, false, "PET 瓶"), bst = bottle(g, true, "鋼瓶");
    bp.position.set(x0 + 4.5, -1.5, 0); bst.position.set(x0 + 6.3, -1.5, 0);
    labels.push(...B.tickLabels({ xName: '', yName: 'millipoints', xTicks: false }), mark('PET', () => B.P(1, 0).add(V(0, -0.4, 0))), mark('steel', () => B.P(2, 0).add(V(0, -0.4, 0))),
      live(() => B.P(1, M.petP(nn(now))).add(V(0, 0.35, 0.2)), () => `${M.r0(M.petP(nn(now)))} mPt`, "vec blue"), live(() => B.P(2, M.steelP(nn(now))).add(V(0, 0.35, 0.2)), () => `${M.r0(M.steelP(nn(now)))} mPt`, "vec red"),
      live(() => V(x0, 6.2, 0), () => `${M.r0(nn(now))} uses`, 'mark'));
    ups.push(s => { const n = nn(s); bs[0].set([[0.6, 1.4, Math.min(M.petP(n), 600)]]); bs[1].set([[1.6, 2.4, M.steelP(n)]]); });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
