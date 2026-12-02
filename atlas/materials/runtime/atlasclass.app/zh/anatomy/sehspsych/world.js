// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Psychology drawn as moving graphs and paper diagrams: a trait map with behavior shifting by situation, a shot being
// imitated, performance curves that a performer slides along (pressure, task difficulty, arousal, cognitive anxiety,
// goal difficulty), a seesaw of demands and resources, zones of optimal functioning, a season of races (../kit.js,
// ../body.js). Color code: red is what the page is about (the behavior, the observer, the tough performer, the
// performer's position on a curve, the cause named, the goal pace); blue the second thing (the trait, the model, the
// less tough athlete, the somatic curve, the zones, the commitment). Every moving thing loops on its scene's run.
import * as THREE from 'three';
import { part, cyl, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, person } from '../body.js';
import * as M from './model.js';

export const ST = { traits: 0, social: 40, tough: 80, prophecy: 120, attrib: 160, achieve: 200, orient: 240, sdt: 284, mini: 324, climate: 364, anxiety: 404, arousal: 448, catastrophe: 496, izof: 536, coping: 576, match: 616, goals: 656, paradox: 700, imagery: 740 };

const TAU = 2 * Math.PI, f = M.f;
const free = m => { m.userData.home = null; return m; };
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const FLAT = { P: (x, y, l = 0) => V(x, y, l), y0: -1e9, y1: 1e9 };   // a "board" in world units, for free-standing live curves

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- C.1.1 personality: the trait stays put; behavior moves with the situation ----------
  {
    const X = ST.traits, C = [X - 3, 5.2, 0], R = 4.2;
    const B = graphBoard(root, { at: C, x: [-1, 1], y: [-1, 1], unit: R, grid: [0.5, 0.5], ticks: [1, 1] });
    const ez = asm('eysenck', root, { title: "艾森克的两个维度", sub: "横向：内向—外向；纵向：稳定—神经质" });
    tube(ez, Array.from({ length: 64 }, (_, i) => B.P(0.92 * Math.cos(TAU * i / 64), 0.92 * Math.sin(TAU * i / 64), 0.02)), 0.04, { closed: true, pal: 'ink', tone: 'lo', name: "人格图" });
    const tz = asm('trait', root, { title: "特质", sub: "球员稳定的、典型的位置" });
    const td = dot(tz, { r: 0.32, pal: 'blue', name: "特质" }); putAt(B, td, ...M.TRAIT, 0.1);
    const bz = asm('behavior', root, { title: "行为", sub: "B = f(P, E)：特质被情境改变" });
    const bd = free(dot(bz, { r: 0.36, pal: 'red', name: "行为", mat: RED })), link = free(rod(bz, { r: 0.05, pal: 'red', name: "情境的影响" }));
    const lists = M.SITUATIONS.map((st, i) => { const g = asm(`sit${i}`, root, { title: st.name, sub: "球员所处的环境(E)" }); slab(g, 4.4, 1.6, 0.5, [X + 7.2, 8 - 2.6 * i, 0], { name: st.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let k = 0, pos = M.behaviorAt(0);
    labels.push(...M.QUADS.map(q => mark(q.name, () => B.P(0.55 * q.at[0], 0.55 * q.at[1]), 'tick')),
      mark('introvert', () => B.P(-1, 0).add(V(-1.3, 0, 0)), 'axis'), mark('extrovert', () => B.P(1, 0).add(V(1.3, 0, 0)), 'axis'),
      mark("神经质(不稳定)", () => B.P(0, 1).add(V(0, 0.6, 0)), 'axis'), mark('stable', () => B.P(0, -1).add(V(0, -0.6, 0)), 'axis'),
      mark('trait', () => B.P(...M.TRAIT).add(V(-0.3, -0.9, 0)), "vec blue"), live(() => B.P(...pos).add(V(0, 0.8, 0)), () => 'behavior', "vec red"),
      ...M.SITUATIONS.map((st, i) => mark(st.name, () => V(X + 7.2, 8 - 2.6 * i + 1.2, 0.3), 'tick')));
    ups.push(s => {
      const c = M.cycle(s, 'traits', 3); k = c.k; light(k);
      const a = M.behaviorAt((k + 2) % 3), b = M.behaviorAt(k), q = smooth(0, 0.3, c.u);
      pos = [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];
      putAt(B, bd, ...pos, 0.14); setRod(link, B.P(...M.TRAIT, 0.1), B.P(...pos, 0.1));
      link.visible = Math.hypot(pos[0] - M.TRAIT[0], pos[1] - M.TRAIT[1]) > 0.05;
    });
  }

  // ---------- C.1.1 HL social learning: the model's shot, the observer's attempts closing in ----------
  {
    const X = ST.social, L = V(X - 8, 3.2, 0), H = V(X + 6, 8.4, 0), arc = (T, t) => V(lerp(L.x, T.x, t), lerp(L.y, T.y, t) + 16 * t * (1 - t), 0);
    const hz = asm('hoop', root, { title: "篮筐", sub: "两者瞄准的目标" });
    tube(hz, Array.from({ length: 40 }, (_, i) => V(H.x + 0.7 * Math.cos(TAU * i / 40), H.y, 0.7 * Math.sin(TAU * i / 40))), 0.07, { closed: true, pal: 'ink', name: "轮辋" });
    slab(hz, 0.2, 2.6, 2.4, [H.x + 0.9, H.y + 1, 0], { name: "篮板" });
    stick(hz, V(H.x + 1.1, -0.2, 0), V(H.x + 1.1, H.y + 0.2, 0), 0.12, { pal: 'dark', name: "支柱" });
    const mz = asm('model', root, { title: "模型", sub: "一位技术熟练、地位高的运动员：要模仿的投篮" });
    tube(mz, Array.from({ length: 41 }, (_, i) => arc(H, i / 40)), 0.06, { pal: 'blue', name: "示范者的投篮" });
    const mb = free(ball(mz, 0.4, [0, 0, 0], { pal: 'blue', name: "示范者的球" }));
    const oz = asm('observer', root, { title: "观察者", sub: "每次尝试都更接近示范者的投篮" });
    const oc = free(liveCurve(FLAT, oz, { r: 0.07, pal: 'red', name: "观察者的尝试" }));
    const ob = free(ball(oz, 0.4, [0, 0, 0], { pal: 'red', name: "观察者的球", mat: RED }));
    const bx = i => X - 7.5 + 5 * i, lists = M.BANDURA.map((b, i) => { const g = asm(b.key, root, { title: b.name, sub: b.is }); slab(g, 4.4, 1.5, 0.5, [bx(i), -2.4, 0], { name: b.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.BANDURA.map((b, i) => mark(b.name, () => V(bx(i), -1.2, 0.3), 'tick')), mark('model', () => arc(H, 0.5).add(V(0, 0.9, 0)), "vec blue"),
      live(() => V(X - 3, 12.5, 0), () => `第 ${k + 1} 次尝试：误差为第一次的 ${f(100 * M.miss(k) / M.MISS0)}%`, "vec red"));
    ups.push(s => {
      const c = M.cycle(s, 'social', 4); k = c.k; light(k);
      const T = H.clone().add(V(-M.miss(k), 0, 0));
      const q = smooth(0.05, 0.85, c.u), p = smooth(0.05, 0.6, c.u);
      oc.set(x => { const t = (x - L.x) / (T.x - L.x); return lerp(L.y, T.y, t) + 16 * t * (1 - t); }, L.x, L.x + (T.x - L.x) * Math.max(q, 0.002));
      ob.position.copy(arc(T, q)).add(V(0, q >= 1 ? -2.5 * smooth(0.85, 1, c.u) : 0, 0.1));
      mb.position.copy(arc(H, p)).add(V(0, 0, -0.1)); mb.visible = c.u < 0.62;
    });
  }

  // ---------- C.1.2 mental toughness: performance as pressure rises ----------
  {
    const X = ST.tough;
    const B = graphBoard(root, { at: [X - 8, -0.6, 0], x: [0, 1], y: [0, 1], unit: [16, 8.4], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const tz = asm('toughcurve', root, { title: "心理坚韧的运动员", sub: "压力上升时表现保持稳定（示意）" });
    curve(B, tz, x => M.toughPerf(M.TOUGH.hi, x), 0, 1, { pal: 'red', r: 0.06, name: "坚韧" });
    const td = free(dot(tz, { r: 0.22, pal: 'red', name: "当前坚韧的运动员" }));
    const lz = asm('lesscurve', root, { title: "不那么坚韧的运动员", sub: "压力下表现逐渐下滑（示意）" });
    curve(B, lz, x => M.toughPerf(M.TOUGH.lo, x), 0, 1, { pal: 'blue', r: 0.06, name: "不那么坚韧" });
    const ld = free(dot(lz, { r: 0.22, pal: 'blue', name: "当前不那么坚韧的运动员" }));
    const lists = M.FOURC.map((c, i) => { const g = asm(`c${i}`, root, { title: c.name, sub: c.is }); slab(g, 3.6, 1.3, 0.5, [X - 6 + 4 * i, 10.4, 0], { name: c.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let x = 0;
    labels.push(...B.tickLabels({ xName: 'pressure', yName: 'performance' }), ...M.FOURC.map((c, i) => mark(c.name, () => V(X - 6 + 4 * i, 10.4, 0.4), 'tick')),
      live(() => B.P(x, M.toughPerf(M.TOUGH.hi, x)).add(V(0, 0.8, 0)), () => 'tough', "vec red"), live(() => B.P(x, M.toughPerf(M.TOUGH.lo, x)).add(V(0, -0.8, 0)), () => "不那么坚韧", "vec blue"));
    ups.push(s => { const u = M.U(s, 'tough'); x = 0.03 + 0.94 * M.pingpong(u); light(M.cycle(s, 'tough', 4).k); putAt(B, td, x, M.toughPerf(M.TOUGH.hi, x), 0.1); putAt(B, ld, x, M.toughPerf(M.TOUGH.lo, x), 0.1); });
  }

  // ---------- C.1.2 HL self-fulfilling prophecy: round the loop, two athletes drift apart ----------
  {
    const X = ST.prophecy, C = V(X - 4.5, 5, 0), R = 3.8, at = i => C.clone().add(V(R * Math.sin(TAU * i / 4), R * Math.cos(TAU * i / 4), 0));
    const lists = M.PROPHECY.map((p, i) => { const g = asm(p.key, root, { title: p.name, sub: p.is }); slab(g, 3.8, 1.4, 0.5, at(i).toArray(), { name: p.name }); return meshes(g); });
    const light = lighter(lists, RED);
    const lz = asm('loop', root, { title: "循环往复", sub: "每一圈都强化期望" });
    tube(lz, Array.from({ length: 64 }, (_, i) => C.clone().add(V(R * Math.sin(TAU * i / 64), R * Math.cos(TAU * i / 64), -0.3))), 0.06, { closed: true, pal: 'dark', tone: 'lo', name: "线圈" });
    const tk = free(ball(lz, 0.36, [0, 0, 0], { pal: 'red', name: "期望", mat: RED }));
    const sz = asm('scores', root, { title: "两名运动员", sub: "起点相同；一位被期望表现出色，一位被认为会吃力（示意）" });
    const hb = free(slab(sz, 1.6, 1, 0.6, [0, 0, 0], { pal: 'red', name: "高期望", mat: RED })), lb = free(slab(sz, 1.6, 1, 0.6, [0, 0, 0], { pal: 'blue', name: "低期望" }));
    stick(sz, V(X + 2.6, 0, 0), V(X + 9, 0, 0), 0.05, { pal: 'ink', name: "基线" });
    const H = v => 8 * v / 100;
    let n = 0;
    labels.push(...M.PROPHECY.map((p, i) => mark(p.name, () => at(i).add(V(0, 0, 0.4)), 'tick')),
      live(() => V(X + 4.4, H(M.prophHi(n)) + 0.7, 0), () => `${f(M.prophHi(n))}`, "vec red"), live(() => V(X + 7.2, H(M.prophLo(n)) + 0.7, 0), () => `${f(M.prophLo(n))}`, "vec blue"),
      mark("高期望", () => V(X + 4.4, -0.7, 0), 'tick'), mark("低期望", () => V(X + 7.2, -0.7, 0), 'tick'),
      live(() => V(C.x, 11.2, 0), () => `循环的第 ${Math.min(Math.floor(n) + 1, M.PROPH.laps)} 圈`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'prophecy'), w = u * M.PROPH.laps, a = frac(w);
      n = Math.floor(w) + smooth(0.6, 0.85, a); if (u > 0.97) n = M.PROPH.laps * (1 - smooth(0.97, 1, u)) + 0;
      const ang = TAU * a; tk.position.copy(C).add(V(R * Math.sin(ang), R * Math.cos(ang), 0.2));
      light(Math.floor(a * 4 + 0.5) % 4);
      const hh = H(M.prophHi(n)), lh = H(M.prophLo(n));
      hb.scale.y = hh; hb.position.set(X + 4.4, hh / 2, 0); lb.scale.y = lh; lb.position.set(X + 7.2, lh / 2, 0);
    });
  }

  // ---------- C.1.2 HL attribution: each explanation lands in Weiner's grid ----------
  {
    const X = ST.attrib, cx = l => X + (l === 'internal' ? -3.4 : 3.4), cy = st => st === 'stable' ? 7 : 2.6;
    const lists = M.CAUSES.map(c => { const g = asm(c.key, root, { title: c.name, sub: `${c.locus}, ${c.stab}, ${c.ctrl}` }); slab(g, 6.4, 4, 0.4, [cx(c.locus), cy(c.stab), -0.3], { pal: 'base', name: c.name }); return meshes(g); });
    const light = lighter(lists, shadeMat('paper'));
    const ez = asm('event', root, { title: "一种解释", sub: "运动员对胜利或失败给出的理由" });
    const tk = free(ball(ez, 0.45, [0, 0, 0], { pal: 'red', name: "解释", mat: RED }));
    let k = 0;
    labels.push(...M.CAUSES.map(c => mark(c.name, () => V(cx(c.locus), cy(c.stab) + 1.3, 0.3), 'mark')),
      mark('internal', () => V(X - 3.4, 9.6, 0), 'axis'), mark('external', () => V(X + 3.4, 9.6, 0), 'axis'), mark('stable', () => V(X - 8.2, 7, 0), 'axis'), mark('unstable', () => V(X - 8.2, 2.6, 0), 'axis'),
      live(() => V(X, 12, 0), () => `${M.EVENTS[k].win ? "获胜" : "减少"}: ${M.EVENTS[k].said}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'attrib', M.EVENTS.length); k = c.k; const cs = M.CAUSES[M.EVENTS[k].cause];
      light(c.u > 0.45 ? M.EVENTS[k].cause : -1);
      const q = smooth(0.1, 0.45, c.u); tk.position.set(lerp(X, cx(cs.locus), q), lerp(11, cy(cs.stab), q), 0.4); tk.scale.setScalar(0.45 * Math.max(ends(c.u, 0.08), 0.001));
    });
  }

  // ---------- C.3.1 achievement motivation: tendency against the chance of success ----------
  {
    const X = ST.achieve;
    const B = graphBoard(root, { at: [X - 8, 5, 0], x: [0, 1], y: [-0.25, 0.25], unit: [16, 22], grid: [0.1, 0.05], ticks: [0.5, 0.25] });
    const hz = asm('nach', root, { title: "成就需求高", sub: `Ms ${M.NACH.ms}，Maf ${M.NACH.maf}：被 50:50 的任务吸引` });
    curve(B, hz, P => M.tend(M.NACH, P), 0, 1, { pal: 'red', r: 0.06, name: "高 NAch" });
    const hd = free(dot(hz, { r: 0.22, pal: 'red', name: "此刻" }));
    const az = asm('naf', root, { title: "避免失败的需求高", sub: `Ms ${M.NAF.ms}，Maf ${M.NAF.maf}：回避 50:50，选择非常容易或非常难的任务` });
    curve(B, az, P => M.tend(M.NAF, P), 0, 1, { pal: 'blue', r: 0.06, name: "高 NAF" });
    const ad = free(dot(az, { r: 0.22, pal: 'blue', name: "此刻" }));
    let P = 0.5;
    labels.push(...B.tickLabels({ xName: "成功的概率 Ps", yName: "趋近的倾向" }),
      live(() => B.P(P, M.tend(M.NACH, P)).add(V(0, 0.8, 0)), () => `高 NAch ${f(M.tend(M.NACH, P), 3)}`, "vec red"),
      live(() => B.P(P, M.tend(M.NAF, P)).add(V(0, -0.8, 0)), () => `高 NAF ${f(M.tend(M.NAF, P), 3)}`, "vec blue"),
      mark("困难的任务", () => B.P(0.06, 0.25).add(V(0, 0.6, 0)), 'tick'), mark("容易任务", () => B.P(0.94, 0.25).add(V(0, 0.6, 0)), 'tick'));
    ups.push(s => { P = M.psAt(M.pingpong(M.U(s, 'achieve'))); putAt(B, hd, P, M.tend(M.NACH, P), 0.1); putAt(B, ad, P, M.tend(M.NAF, P), 0.1); });
  }

  // ---------- C.3.1 HL task and ego orientation: the same season read two ways ----------
  {
    const X = ST.orient, n = M.RACES.length, uy = 0.2;
    const A = graphBoard(root, { at: [X - 12, 1 - 920 * uy, 0], x: [0, 9], y: [920, 965], unit: [1.1, uy], grid: [1, 5], ticks: [1, 10] });
    const Bb = graphBoard(root, { at: [X + 1.6, 1, 0], x: [0, 9], y: [0, 9], unit: [1.1, 1], grid: [1, 1], ticks: [1, 1] });
    const tz = asm('times', root, { title: "任务取向", sub: "拿自己做标准来评判成功：她的用时" });
    const td = M.RACES.map((r, i) => free(dot(tz, { r: 0.24, pal: 'red', name: `第 ${i + 1} 场比赛：${M.mmss(r.t)}` })));
    M.RACES.forEach((r, i) => putAt(A, td[i], i + 1, r.t, 0.1));
    const pz = asm('places', root, { title: "自我取向", sub: "拿别人做标准来评判成功：她的名次" });
    const pd = M.RACES.map((r, i) => free(dot(pz, { r: 0.24, pal: 'blue', name: `第 ${i + 1} 场比赛：名次 ${r.place}` })));
    M.RACES.forEach((r, i) => putAt(Bb, pd[i], i + 1, 9 - r.place, 0.1));
    let m = 1;
    labels.push(...A.tickLabels({ xName: 'race', yName: "用时(s),越低越好" }), ...Bb.tickLabels({ xName: 'race', yName: "9 − 名次，越高越好" }),
      live(() => A.P(m, M.RACES[m - 1].t).add(V(0.4, 0.8, 0)), () => M.mmss(M.RACES[m - 1].t), "vec red"),
      live(() => Bb.P(m, 9 - M.RACES[m - 1].place).add(V(0.4, 0.8, 0)), () => `place ${M.RACES[m - 1].place}`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'orient'); m = Math.min(1 + Math.floor(u * 1.12 * n), n);
      td.forEach((d, i) => { d.visible = i < m; }); pd.forEach((d, i) => { d.visible = i < m; });
    });
  }

  // ---------- C.3.2 self-determination: the needs fill, motivation slides toward intrinsic ----------
  {
    const X = ST.sdt, sx = i => X - 10 + 4 * i;
    const lists = M.SDT.map((r, i) => { const g = asm(`reg${i}`, root, { title: r.name, sub: r.is }); slab(g, 3.6, 1.4, 0.5, [sx(i), 9, 0], { name: r.name, pal: i === 5 ? 'paper' : 'base' }); return meshes(g); });
    const light = lighter(lists, RED);
    const mz = asm('regmark', root, { title: "运动员的动机", sub: "随着三种需要得到满足，向内在一端移动" });
    stick(mz, V(sx(0) - 1.8, 7.4, 0), V(sx(5) + 1.8, 7.4, 0), 0.06, { pal: 'ink', name: "连续体" });
    const mk = free(ball(mz, 0.45, [0, 0, 0], { pal: 'red', name: "动机", mat: RED }));
    const nz = asm('needs', root, { title: "三种基本需要", sub: "自主、胜任、归属" });
    const bars = M.NEEDS.map((nm, i) => free(slab(nz, 3, 1, 0.6, [0, 0, 0], { pal: 'blue', name: nm })));
    M.NEEDS.forEach((_, i) => slab(nz, 3.2, 0.12, 0.7, [X - 5 + 5 * i, 5.6, -0.2], { pal: 'dark', tone: 'lo', name: "完全满足" }));
    let u = 0;
    labels.push(...M.SDT.map((r, i) => mark(r.name, () => V(sx(i), 10.2, 0.3), 'tick')), ...M.NEEDS.map((nm, i) => mark(nm, () => V(X - 5 + 5 * i, -0.8, 0), 'tick')),
      mark("外在动机", () => V((sx(1) + sx(4)) / 2, 11.2, 0), 'axis'),
      live(() => V(sx(0) - 1.8 + (sx(5) - sx(0) + 3.6) * M.regAt(u), 6.5, 0), () => M.SDT[M.regIdx(M.regAt(u))].name.toLowerCase(), "vec red"));
    ups.push(s => {
      u = M.U(s, 'sdt'); const n = M.needs(u), r = M.regAt(u);
      bars.forEach((b, i) => { const h = 5.6 * n[i]; b.scale.y = h; b.position.set(X - 5 + 5 * i, h / 2, 0); });
      mk.position.set(sx(0) - 1.8 + (sx(5) - sx(0) + 3.6) * r, 7.4, 0.2); light(M.regIdx(r));
    });
  }

  // ---------- C.3.2 HL cognitive evaluation theory: one reward, two meanings ----------
  {
    const X = ST.mini;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 12], y: [0, 100], unit: [1.35, 0.09], grid: [1, 10], ticks: [2, 20] });
    const iz = asm('info', root, { title: "信息性奖励", sub: "被感受为对胜任的反馈：兴趣上升" });
    const ic = free(liveCurve(B, iz, { pal: 'red', r: 0.06, name: "信息性" })), idt = free(dot(iz, { r: 0.22, pal: 'red', name: "此刻" }));
    const cz = asm('ctrl', root, { title: "控制性奖励", sub: "被感受为压力：兴趣下降" });
    const cc = free(liveCurve(B, cz, { pal: 'blue', r: 0.06, name: "控制性" })), cdt = free(dot(cz, { r: 0.22, pal: 'blue', name: "此刻" }));
    const rz = asm('reward', root, { title: "奖励开始", sub: `第 ${M.CET.reward} 周` });
    stick(rz, B.P(M.CET.reward, 0, 0.05), B.P(M.CET.reward, 100, 0.05), 0.05, { pal: 'ink', name: "奖励被引入" });
    let w = 0;
    labels.push(...B.tickLabels({ xName: 'week', yName: "内在兴趣" }), mark("奖励开始", () => B.P(M.CET.reward, 100).add(V(0, 0.5, 0)), 'tick'),
      live(() => B.P(w, M.cet(M.CET.info, w)).add(V(0.3, 0.8, 0)), () => `informational ${f(M.cet(M.CET.info, w))}`, "vec red"),
      live(() => B.P(w, M.cet(M.CET.ctrl, w)).add(V(0.3, -0.8, 0)), () => `controlling ${f(M.cet(M.CET.ctrl, w))}`, "vec blue"));
    ups.push(s => {
      w = M.CET.weeks * smooth(0.02, 0.9, M.U(s, 'mini')); const ww = Math.max(w, 0.01);
      ic.set(t => M.cet(M.CET.info, t), 0, ww); cc.set(t => M.cet(M.CET.ctrl, t), 0, ww);
      putAt(B, idt, w, M.cet(M.CET.info, w), 0.1); putAt(B, cdt, w, M.cet(M.CET.ctrl, w), 0.1);
    });
  }

  // ---------- C.3.3 motivational climate: the coach's slider and what follows ----------
  {
    const X = ST.climate, bx = i => X - 7.5 + 5 * i;
    const sz = asm('slider', root, { title: "教练营造的氛围", sub: "从表现（左）到掌握（右）" });
    stick(sz, V(X - 9, 10.6, 0), V(X + 9, 10.6, 0), 0.08, { pal: 'ink', name: "氛围" });
    const mk = free(ball(sz, 0.5, [0, 0, 0], { pal: 'red', name: "当前氛围", mat: RED }));
    const oz = asm('outcomes', root, { title: "运动员的结果", sub: "示意分数，满分 100" });
    const bars = M.OUTCOMES.map((o, i) => free(slab(oz, 3, 1, 0.6, [0, 0, 0], { pal: i < 2 ? 'paper' : 'blue', name: o.name })));
    stick(oz, V(X - 10, 0, 0), V(X + 10, 0, 0), 0.05, { pal: 'ink', name: "基线" });
    let m = 0;
    labels.push(mark("表现氛围", () => V(X - 9, 11.6, 0), 'axis'), mark("掌握氛围", () => V(X + 9, 11.6, 0), 'axis'),
      ...M.OUTCOMES.map((o, i) => mark(o.name, () => V(bx(i), -0.8, 0), 'tick')),
      ...M.OUTCOMES.map((o, i) => live(() => V(bx(i), 8 * M.outcome(o, m) / 100 + 0.6, 0), () => f(M.outcome(o, m)), 'tick')));
    ups.push(s => {
      m = M.climateAt(M.U(s, 'climate')); mk.position.set(X - 9 + 18 * m, 10.6, 0.2);
      bars.forEach((b, i) => { const h = 8 * M.outcome(M.OUTCOMES[i], m) / 100; b.scale.y = h; b.position.set(bx(i), h / 2, 0); });
    });
  }

  // ---------- C.4.1 cognitive and somatic anxiety through the week before a match ----------
  {
    const X = ST.anxiety;
    const B = graphBoard(root, { at: [X + 6, 0, 0], x: [-7, 1], y: [0, 1], unit: [2, 9], grid: [1, 0.1], ticks: [1, 0.5] });
    const cz = asm('cog', root, { title: "认知焦虑", sub: "担忧和消极想法：提前几天就很高，并不断上升" });
    curve(B, cz, M.cogA, -7, 1, { pal: 'red', r: 0.06, name: "认知焦虑" });
    const cd = free(dot(cz, { r: 0.22, pal: 'red', name: "此刻" }));
    const sz = asm('som', root, { title: "躯体焦虑", sub: "身体的反应：直到临近前都很低，比赛一开始就回落" });
    curve(B, sz, M.somA, -7, 1, { pal: 'blue', r: 0.06, name: "躯体焦虑" });
    const sd = free(dot(sz, { r: 0.22, pal: 'blue', name: "此刻" }));
    const fz = asm('conf', root, { title: "自信心", sub: "这一周里保持稳定" });
    curve(B, fz, M.confA, -7, 1, { pal: 'ink', r: 0.04, tone: 'lo', name: "自信心" });
    const tz = asm('today', root, { title: "今天", sub: "距比赛的天数" });
    const tl = free(rod(tz, { r: 0.04, pal: 'ink', name: "今天" }));
    let t = -7;
    labels.push(...B.tickLabels({ xName: 'days', yName: 'intensity' }), mark("比赛开始", () => B.P(0, 1).add(V(0, 0.5, 0)), 'tick'),
      live(() => B.P(t, M.cogA(t)).add(V(0.3, 0.7, 0)), () => 'cognitive', "vec red"), live(() => B.P(t, M.somA(t)).add(V(0.3, -0.7, 0)), () => 'somatic', "vec blue"),
      mark('self-confidence', () => B.P(-5.2, M.confA(0)).add(V(0, 0.5, 0)), 'tick'));
    ups.push(s => { t = M.dayAt(M.U(s, 'anxiety')); putAt(B, cd, t, M.cogA(t), 0.1); putAt(B, sd, t, M.somA(t), 0.1); setRod(tl, B.P(t, 0, 0.05), B.P(t, 1, 0.05)); });
  }

  // ---------- C.4.1 drive theory and the inverted-U: the performer slides along arousal ----------
  {
    const X = ST.arousal;
    const A = graphBoard(root, { at: [X - 13, 0.5, 0], x: [0, 1], y: [0, 1], unit: [9, 8], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const Bb = graphBoard(root, { at: [X + 1, 0.5, 0], x: [0, 1], y: [0, 1], unit: [11, 8], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const dz = asm('drive', root, { title: "驱力理论", sub: "P = H × D：唤醒使优势反应显现出来" });
    curve(A, dz, d => M.drive(M.DRIVE.expert, d), 0, 1, { pal: 'red', r: 0.06, name: "专家(优势反应正确)" });
    curve(A, dz, d => M.drive(M.DRIVE.novice, d), 0, 1, { pal: 'blue', r: 0.06, name: "新手(优势反应错误)" });
    const de = free(dot(dz, { r: 0.22, pal: 'red', name: "当前专家" })), dn = free(dot(dz, { r: 0.22, pal: 'blue', name: "当前新手" }));
    const uz = asm('invu', root, { title: "倒 U 形", sub: "表现在中等唤醒时最佳，这个水平取决于任务" });
    const uc = free(liveCurve(Bb, uz, { pal: 'red', r: 0.06, name: "倒 U 形" }));
    const zr = free(region(Bb, uz, { pal: 'red', opacity: 0.16, name: "最佳区间" }));
    const pz = asm('performer', root, { title: "表演者", sub: "唤醒上升与下降" });
    const pd = free(dot(pz, { r: 0.26, pal: 'red', name: "表现者", mat: RED })), pl = free(rod(pz, { r: 0.035, pal: 'ink', name: "当前唤醒" }));
    let a = 0.5, k = 0;
    labels.push(...A.tickLabels({ xName: "唤醒(驱力)", yName: 'performance' }), ...Bb.tickLabels({ xName: 'arousal', yName: 'performance' }),
      mark('expert', () => A.P(0.8, M.drive(M.DRIVE.expert, 0.8)).add(V(0, 0.7, 0)), "vec red"), mark('novice', () => A.P(0.8, M.drive(M.DRIVE.novice, 0.8)).add(V(0, -0.7, 0)), "vec blue"),
      live(() => Bb.P(0.5, 1).add(V(-3.5, 1.4, 0)), () => `${M.TASKS[k].name}: ${M.TASKS[k].is}`, 'board'),
      live(() => Bb.P(a, M.invU(M.TASKS[k], a)).add(V(0, 0.8, 0)), () => { const t = M.TASKS[k]; return a < t.opt - t.w / 2 ? 'under-aroused' : a > t.opt + t.w / 2 ? 'over-aroused' : 'optimal'; }, "vec red"));
    ups.push(s => {
      const c = M.cycle(s, 'arousal', M.TASKS.length); k = c.k; const t = M.TASKS[k];
      a = 0.04 + 0.92 * M.pingpong(c.u);
      uc.set(x => M.invU(t, x), 0, 1); zr.set(() => 0, x => M.invU(t, x), Math.max(t.opt - t.w / 2, 0), Math.min(t.opt + t.w / 2, 1));
      putAt(Bb, pd, a, M.invU(t, a), 0.12); setRod(pl, Bb.P(a, 0, 0.05), Bb.P(a, M.invU(t, a), 0.05));
      putAt(A, de, a, M.drive(M.DRIVE.expert, a), 0.1); putAt(A, dn, a, M.drive(M.DRIVE.novice, a), 0.1);
    });
  }

  // ---------- C.4.1 catastrophe theory: the climb, the drop, the slow way back ----------
  {
    const X = ST.catastrophe;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 1], y: [0, 1], unit: [16, 9], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const lz = asm('calm', root, { title: "认知焦虑低", sub: "平缓的倒 U 形" });
    curve(B, lz, M.calm, 0, 1, { pal: 'ink', r: 0.045, tone: 'lo', name: "认知焦虑低" });
    const hz = asm('upper', root, { title: "认知焦虑高", sub: "表现随唤醒上升，然后崩溃" });
    curve(B, hz, M.upper, 0.05, M.CAT.peak, { pal: 'red', r: 0.06, name: "突变之前" });
    curve(B, hz, M.lower, 0.05, 1, { pal: 'red', r: 0.06, name: "突变之后" });
    const fz = asm('fall', root, { title: "突变", sub: "突然的大幅下降，而不是逐渐下降" });
    stick(fz, B.P(M.CAT.peak, M.upper(M.CAT.peak), 0.04), B.P(M.CAT.peak, M.lower(M.CAT.peak), 0.04), 0.04, { pal: 'blue', name: "滴" });
    stick(fz, B.P(M.CAT.back, M.lower(M.CAT.back), 0.04), B.P(M.CAT.back, M.upper(M.CAT.back), 0.04), 0.04, { pal: 'blue', name: "复苏" });
    const pz = asm('catperf', root, { title: "表演者", sub: "认知焦虑高，生理唤醒先升后降" });
    const pd = free(dot(pz, { r: 0.28, pal: 'red', name: "表现者", mat: RED }));
    let p = M.catPath(0);
    labels.push(...B.tickLabels({ xName: "生理唤醒", yName: 'performance' }),
      mark('catastrophe', () => B.P(M.CAT.peak, 0.55).add(V(1.6, 0, 0)), "vec blue"), mark('recovery', () => B.P(M.CAT.back, 0.3).add(V(-1.3, 0, 0)), "vec blue"),
      mark("认知焦虑低", () => B.P(0.86, M.calm(0.86)).add(V(0, 0.6, 0)), 'tick'), mark("认知焦虑高", () => B.P(0.4, M.upper(0.4)).add(V(-2, 0.4, 0)), "vec red"),
      live(() => B.P(0.5, 1).add(V(0, 1.3, 0)), () => ({ up: "唤醒上升：表现提高", fall: "突变：表现崩溃", past: "唤醒仍在上升：无法回到高处", down: "唤醒下降：仍然较低", recover: "唤醒远低于峰值：恢复", reset: "回到上方的曲线" })[p.leg], 'board'));
    ups.push(s => { p = M.catPath(M.U(s, 'catastrophe')); putAt(B, pd, p.a, p.p, 0.12); });
  }

  // ---------- C.4.1 IZOF: one anxiety reading, three athletes' own zones ----------
  {
    const X = ST.izof, sx = v => X - 7 + 16 * (v - M.IZ.lo) / (M.IZ.hi - M.IZ.lo), ry = i => 8 - 3 * i;
    const lists = M.ATHLETES.map((a, i) => {
      const g = asm(`ath${i}`, root, { title: `${a.name}的区间`, sub: `最佳表现出现在 ${a.zone[0]} 和 ${a.zone[1]} 之间（假设）` });
      stick(g, V(sx(M.IZ.lo), ry(i), 0), V(sx(M.IZ.hi), ry(i), 0), 0.05, { pal: 'ink', tone: 'lo', name: "焦虑量表" });
      slab(g, sx(a.zone[1]) - sx(a.zone[0]), 1.2, 0.3, [(sx(a.zone[0]) + sx(a.zone[1])) / 2, ry(i), -0.1], { pal: 'blue', name: "最佳功能区" });
      return g;
    });
    const dz = asm('reading', root, { title: "赛前焦虑", sub: "三者读数相同" });
    const dots = M.ATHLETES.map(a => free(ball(dz, 0.42, [0, 0, 0], { pal: 'paper', name: a.name })));
    const PAPER = dots[0].material, ln = free(rod(dz, { r: 0.035, pal: 'ink', name: "读数" }));
    let x = 40;
    labels.push(...M.ATHLETES.map((a, i) => mark(a.name, () => V(sx(M.IZ.lo) - 1.4, ry(i) + 0.7, 0), 'tick')), ...[20, 30, 40, 50, 60, 70, 80].map(v => mark(String(v), () => V(sx(v), -0.6, 0), 'tick')),
      mark("焦虑得分", () => V(sx(M.IZ.hi) + 1.6, -0.6, 0), 'axis'),
      live(() => V(sx(x), 10.6, 0), () => `${f(x)}：${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "无人"} 在区间内`, "vec red"));
    ups.push(s => {
      x = M.anxAt(M.U(s, 'izof'));
      dots.forEach((d, i) => { d.position.set(sx(x), ry(i), 0.3); d.material = M.inZone(M.ATHLETES[i], x) ? RED : PAPER; });
      setRod(ln, V(sx(x), 0, 0.2), V(sx(x), 10, 0.2));
    });
    void lists;
  }

  // ---------- C.4.2 coping: demands tip the beam; resources and coping level it ----------
  {
    const X = ST.coping, Y = 3, Lb = 9;
    const pv = asm('pivot', root, { title: "运动员", sub: "当感知到的要求超过感知到的资源时，就产生压力" });
    part(pv, cyl(1.4, 2.6, 3), { pal: 'dark', name: "支点", pos: [X, Y - 1.4, 0], rot: [0, 0, 0] });
    const bz = asm('beam', root, { title: "天平", sub: "向较重的一边倾斜" });
    const beam = free(slab(bz, 2 * Lb, 0.35, 2.2, [X, Y, 0], { name: "横梁" }));
    const dz = asm('demands', root, { title: "感知到的要求", sub: M.DEMANDS.join('; ') });
    const dtk = M.DEMANDS.map(d => free(slab(dz, 1.6, 1.2, 1.2, [0, 0, 0], { pal: 'red', name: d, mat: RED })));
    const rz = asm('resources', root, { title: "感知到的资源与应对", sub: M.RESOURCES.join('; ') });
    const rtk = M.RESOURCES.map(d => free(slab(rz, 1.6, 1.2, 1.2, [0, 0, 0], { pal: 'blue', name: d })));
    const dx = [-7.4, -5.4, -3.4], rx = [3.4, 5.4, 7.4];
    let st = M.balance(0), ang = 0;
    const onBeam = (x, h) => V(X + x * Math.cos(ang), Y + x * Math.sin(ang) + 0.8 + h, 0);
    labels.push(mark("感知到的要求", () => V(X - 6, 11.6, 0), "vec red"), mark("感知到的资源", () => V(X + 6, 11.6, 0), "vec blue"),
      ...M.DEMANDS.map((d, i) => live(() => onBeam(dx[i], 9 * (1 - st.d[i])).add(V(0, 1.2 + 0.9 * (i % 2), 0)), () => st.d[i] > 0.02 ? d : '', 'tick')),
      ...M.RESOURCES.map((d, i) => live(() => onBeam(rx[i], 9 * (1 - st.r[i])).add(V(0, 1.2 + 0.9 * (i % 2), 0)), () => st.r[i] > 0.02 ? d : '', 'tick')),
      live(() => V(X, -1.6, 0), () => st.tilt > 0.5 ? "压力：要求超过资源" : "平衡：运动员能够应对", 'board'));
    ups.push(s => {
      st = M.balance(M.U(s, 'coping')); ang = M.SEESAW.k * st.tilt;
      beam.position.set(X, Y, 0); beam.rotation.z = ang;
      dtk.forEach((m, i) => { m.visible = st.d[i] > 0.01; m.position.copy(onBeam(dx[i], 9 * (1 - st.d[i]))); m.rotation.z = ang; });
      rtk.forEach((m, i) => { m.visible = st.r[i] > 0.01; m.position.copy(onBeam(rx[i], 9 * (1 - st.r[i]))); m.rotation.z = ang; });
    });
  }

  // ---------- C.4.2 HL matching coping to how controllable the stressor is ----------
  {
    const X = ST.match, cx = pr => X + (pr ? -3.6 : 3.6), cy = ct => ct ? 7 : 2.4;
    const cells = [[true, true], [true, false], [false, true], [false, false]];
    const lists = cells.map(([ct, pr]) => { const g = asm(`cell${ct ? 'c' : 'u'}${pr ? 'p' : 'e'}`, root, { title: `${ct ? "可控" : "不可控"}压力源，${pr ? 'problem' : 'emotion'}聚焦的应对`, sub: ct === pr ? "匹配良好：应对往往有效" : "匹配不佳：应对往往失败" }); slab(g, 6.8, 4, 0.4, [cx(pr), cy(ct), -0.3], { pal: ct === pr ? 'paper' : 'base', name: ct === pr ? "匹配良好" : "匹配不佳" }); return meshes(g); });
    const light = lighter(lists, RED);
    const tz = asm('stressor', root, { title: "一个压力源", sub: "按运动员能否改变它来分类" });
    const tk = free(ball(tz, 0.45, [0, 0, 0], { pal: 'blue', name: "压力源" }));
    let k = 0;
    labels.push(mark('problem-focused', () => V(X - 3.6, 9.7, 0), 'axis'), mark('emotion-focused', () => V(X + 3.6, 9.7, 0), 'axis'), mark('controllable', () => V(X - 8.8, 7, 0), 'axis'), mark('uncontrollable', () => V(X - 8.8, 2.4, 0), 'axis'),
      ...cells.map(([ct, pr]) => mark(ct === pr ? "匹配良好" : "匹配不佳", () => V(cx(pr), cy(ct) - 1.4, 0.3), 'tick')),
      live(() => V(X - 2.5, 12, 0), () => `${M.STRESSORS[k].name}: ${M.STRESSORS[k].ctrl ? "可控，所以去解决它" : "不可控，所以调节情绪"}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'match', M.STRESSORS.length); k = c.k; const z = M.STRESSORS[k], pr = z.ctrl;
      const q = smooth(0.1, 0.45, c.u); tk.position.set(lerp(X, cx(pr), q), lerp(11.2, cy(z.ctrl) + 0.4, q), 0.4); tk.scale.setScalar(0.45 * Math.max(ends(c.u, 0.08), 0.001));
      light(c.u > 0.45 ? cells.findIndex(([ct, p]) => ct === z.ctrl && p === pr) : -1);
    });
  }

  // ---------- C.5.1 goal setting: lap splits against the goal pace, and the three levels of goal ----------
  {
    const X = ST.goals, n = M.SPLITS.length, uy = 4;
    const B = graphBoard(root, { at: [X - 12, 1 - 73.5 * uy, 0], x: [0, 13], y: [73.5, 75.5], unit: [1.1, uy], grid: [1, 0.25], ticks: [2, 0.5] });
    const gz = asm('pace', root, { title: "目标配速", sub: `${M.mmss(M.RUN5K.goal)}，每圈 ${f(M.LAP_T, 1)} s` });
    stick(gz, B.P(0, M.LAP_T, 0.05), B.P(13, M.LAP_T, 0.05), 0.06, { pal: 'red', name: "目标配速", mat: RED });
    const sz = asm('splits', root, { title: "分圈用时", sub: "逐圈检查过程目标（假设）" });
    const sd = M.SPLITS.map((t, i) => free(dot(sz, { r: 0.22, pal: 'blue', name: `第 ${i + 1} 圈：${t} s` })));
    M.SPLITS.forEach((t, i) => putAt(B, sd[i], i + 1, t, 0.1));
    const lists = M.LEVELS.map((l, i) => { const g = asm(`lvl${i}`, root, { title: l.name, sub: `${l.is}: ${l.ex}` }); slab(g, 5.4, 2, 0.5, [X + 8.4, 8.2 - 3 * i, 0], { name: l.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let m = 0;
    labels.push(...B.tickLabels({ xName: 'lap', yName: "单圈用时(s)" }), mark(`目标配速 ${f(M.LAP_T, 1)} s`, () => B.P(11, 75.35), "vec red"),
      ...M.LEVELS.map((l, i) => mark(l.name, () => V(X + 8.4, 8.2 - 3 * i + 0.4, 0.3), 'tick')), ...M.LEVELS.map((l, i) => mark(l.ex, () => V(X + 8.4, 8.2 - 3 * i - 0.4, 0.3), 'tick')),
      live(() => B.P(Math.max(m, 1), M.SPLITS[Math.max(m, 1) - 1]).add(V(0.3, 0.6, 0)), () => m ? `${M.SPLITS[m - 1]} s` : '', "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'goals'); m = Math.min(Math.floor(u * 1.15 * (n + 1)), n);
      sd.forEach((d, i) => { d.visible = i < m; }); light(m < 4 ? 2 : m < 9 ? 1 : 0);
    });
  }

  // ---------- C.5.1 HL the goal-setting paradox: harder helps, until it doesn't ----------
  {
    const X = ST.paradox;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 1], y: [0, 1], unit: [16, 9], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const uz = asm('unreal', root, { title: "不现实的目标", sub: "超过这里，运动员就不再相信这个目标了" });
    region(B, uz, { pal: 'blue', opacity: 0.12, name: "不现实" }).set(() => 0, () => 1, M.GOAL.knee, 1);
    const pz = asm('perf', root, { title: "性能", sub: "随目标难度上升，只要运动员保持投入（示意）" });
    curve(B, pz, M.goalPerf, 0, 1, { pal: 'red', r: 0.06, name: "性能" });
    const pd = free(dot(pz, { r: 0.24, pal: 'red', name: "此刻", mat: RED }));
    const cz = asm('commit', root, { title: "投入", sub: "一旦目标看起来够不着就会下降" });
    curve(B, cz, M.commit, 0, 1, { pal: 'blue', r: 0.05, name: "投入" });
    const cd = free(dot(cz, { r: 0.2, pal: 'blue', name: "此刻" }));
    let d = 0;
    labels.push(...B.tickLabels({ xName: "目标难度", yName: ' ' }), mark('commitment', () => B.P(0.25, 1).add(V(0, 0.5, 0)), "vec blue"), mark('performance', () => B.P(0.45, M.goalPerf(0.45)).add(V(-1, 0.6, 0)), "vec red"),
      mark('unrealistic', () => B.P(0.85, 0.92), 'axis'),
      live(() => B.P(0.5, 1).add(V(0, 1.4, 0)), () => d > M.GOAL.knee ? "太难：投入和表现下降，所以把目标调低" : d < 0.3 ? "太容易：几乎不用努力，所以把目标调高" : "困难但现实：表现最佳", 'board'));
    ups.push(s => { d = M.diffAt(M.U(s, 'paradox')); putAt(B, pd, d, M.goalPerf(d), 0.12); putAt(B, cd, d, M.commit(d), 0.1); });
  }

  // ---------- C.5.2 HL imagery: the view moves from inside the head to outside; PETTLEP lit in turn ----------
  {
    const X = ST.imagery, H = V(X + 6.5, 9.2, 0);
    const az = asm('athlete', root, { title: "运动员", sub: "想象一次罚球" });
    const P = person(az, { pos: [X - 4, 0, 0], pal: 'paper' });
    const hz = asm('hoop2', root, { title: "篮筐", sub: "想象环境的一部分" });
    tube(hz, Array.from({ length: 40 }, (_, i) => V(H.x + 0.7 * Math.cos(TAU * i / 40), H.y, 0.7 * Math.sin(TAU * i / 40))), 0.07, { closed: true, pal: 'ink', name: "轮辋" });
    slab(hz, 0.2, 2.6, 2.4, [H.x + 0.9, H.y + 1, 0], { name: "篮板" });
    const L = P.at.hand.clone().add(V(0, 4.6, 0)), arc = t => V(lerp(L.x, H.x, t), lerp(L.y, H.y, t) + 6 * t * (1 - t), 0);
    const bz = asm('ball', root, { title: "想象中的投篮", sub: `与真实动作速度相同：套路用时 ${M.SHOT.real} s` });
    const bl = free(ball(bz, 0.42, [0, 0, 0], { pal: 'red', name: "小球", mat: RED }));
    const ez = asm('eye', root, { title: "视角", sub: "内部：来自眼睛；外部：作为观看者" });
    const eye = free(part(ez, cyl(0.6, 1.6, 24, 0.02), { pal: 'blue', name: "视点" }));
    const lists = M.PETTLEP.map(([nm, is], i) => { const g = asm(`pl${i}`, root, { title: nm, sub: is }); slab(g, 2.4, 1.2, 0.4, [X - 9 + 3 * i, -2.2, 0], { name: nm }); return meshes(g); });
    const light = lighter(lists, RED);
    let k = 0, v = 0;
    labels.push(...M.PETTLEP.map(([nm], i) => mark(nm, () => V(X - 9 + 3 * i, -2.2, 0.4), 'tick')),
      live(() => V(X - 2.5, 13.4, 0), () => `${M.VIEWS[v].name} imagery: ${M.VIEWS[v].is}`, 'board'));
    const tgt = V();
    ups.push(s => {
      const u = M.U(s, 'imagery'); k = M.cycle(s, 'imagery', M.PETTLEP.length).k; light(k);
      const half = frac(u * 2), q = smooth(0.1, 0.75, half); bl.position.copy(arc(q)); bl.scale.setScalar(0.42 * Math.max(ends(half, 0.06), 0.001));
      v = u < 0.5 ? 0 : 1;
      const inner = P.at.head.clone().add(V(0.4, 0.1, 0.6)), outer = V(X - 9, 6, 4), w = smooth(0.42, 0.55, u) * (1 - smooth(0.92, 1, u));
      eye.position.lerpVectors(inner, outer, w);
      tgt.copy(bl.position).sub(eye.position).normalize(); eye.quaternion.setFromUnitVectors(V(0, -1, 0), tgt);
    });
  }

  return { labels, update: (s, look = {}) => { for (const fn of ups) fn(s, look); } };
}
