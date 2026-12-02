// The figure: one scene per idea, spread along +x, the camera flying between them page by page. People are paper
// figures seen from the side (../dt.js), posed by their joints and scaled to a percentile; graphs stand on graph paper.
// Colour code: red is what the page is about (the 5th–95th range, the reach, the seat that adjusts, the line of sight,
// the knob being turned, the answers, the persona, the token going round, the ramp, pleasure); blue the second thing
// (a dimension being read, a link from knob to burner, the running mean, a reference line).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, putAt, region, bars } from '../kit.js';
import { V, smooth, ends, mark, live, slab, stick, setStick, fader, fade, cut, person, dim, HIP_STAND } from '../dt.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { crowd: 0, measure: 40, curve: 80, seat: 120, posture: 160, mapping: 200, survey: 240, empathy: 280, ucd: 320, ramp: 360, pleasure: 400 };
const MM = 0.0035;                    // world units per mm for standing people
const SEATED = { trunk: -0.06, hip: Math.PI / 2, knee: Math.PI / 2, sh: 0.35, el: 0.75 };
const TAU = 2 * Math.PI, deg = Math.PI / 180;

// a kettle: body, lid, spout and a handle as thick as t (one per thickness, built once)
function kettle(parent, at, { s = 1, pal = 'paper', handles = [0.11], name = "水壺" } = {}) {
  const g = new THREE.Group(); g.position.set(...at); g.scale.setScalar(s); parent.add(g);
  part(g, cyl(1.15, 2.2, 40, 0.95), { pal, tone: 'mid', pos: [0, 1.1, 0], name: `${name}:身體` });
  part(g, cyl(1.25, 0.25, 40), { pal: 'base', tone: 'mid', pos: [0, 0.12, 0], name: `${name}：底座` });
  part(g, cyl(0.55, 0.18, 32, 0.35), { pal, tone: 'mid', pos: [0, 2.3, 0], name: `${name}：蓋子` });
  stick(g, V(0.9, 1.1, 0), V(1.75, 2.15, 0), 0.22, { r2: 0.12, pal, name: `${name}：壺嘴` });
  const hs = handles.map(t => { const m = part(g, new THREE.TorusGeometry(0.85, t, 14, 32, Math.PI), { pal, tone: 'mid', name: `${name}：握柄` }); m.rotation.z = Math.PI / 2; m.position.set(-1.0, 1.2, 0); m.userData.home = null; return m; });
  return { g, hs };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };   // the state of the last frame, for the live labels

  // ---------- opener: a row of people from the 1st to the 99th percentile; the 5th–95th band in red ----------
  {
    const x0 = ST.crowd - 7.2, gap = 2.4;
    const rg = asm('row', root, { title: "七名男性", sub: "第 1、5、25、50、75、95 與 99 百分位的身高" });
    const bg = asm('range', root, { title: "第 5–95 百分位範圍", sub: "大多數設計都要適合的區間" });
    slab(rg, 18, 0.12, 3, [ST.crowd, -0.06, 0], { pal: 'base', tone: 'lo', name: "地板" });
    const folk = M.ROW.map((p, i) => {
      const H = M.pct(p, M.STAT) * MM, edge = p < 5 || p > 95;
      const who = person(rg, { pal: 'paper', tone: edge ? 'faint' : 'mid', name: `第 ${p} 百分位`, mat: edge ? shadeMat('paper', { opacity: 0.45 }) : undefined });
      who.set({ sh: 0.06 }, V(x0 + i * gap, HIP_STAND * H, 0), H);
      labels.push(mark(`${p}<sup>${p === 1 ? 'st' : 'th'}</sup>`, () => V(x0 + i * gap, -0.6, 0), 'tick'));
      return { H, x: x0 + i * gap, p };
    });
    for (const p of [5, 95]) {
      const y = M.pct(p, M.STAT) * MM, r = rod(bg, { r: 0.03, pal: 'red', name: `第 ${p} 百分位的身高` });
      setRod(r, V(x0 - 1.3, y, -0.4), V(x0 + 6 * gap + 1.3, y, -0.4));
      labels.push(mark(`${p}<sup>分位</sup>：${M.r0(M.pct(p, M.STAT))} mm`, () => V(x0 + 0.5 * gap, y + 0.4, -0.4)));
    }
    const dg = asm('stature', root, { title: "身高", sub: "從地面到頭頂，站立，赤腳測量" });
    const d = dim(dg, { pal: 'blue', name: "身高" });
    labels.push(live(() => d.mid.clone().add(V(-0.25, 0, 0)), () => `${M.r0(M.pct(folk[M.cycle(now, 'crowd', 7).k].p, M.STAT))}`, "vec blue"));
    ups.push(s => {
      const { k, u } = M.cycle(s, 'crowd', folk.length), w = folk[k], h = w.H * smooth(0.05, 0.4, u) * (1 - smooth(0.9, 1, u)) + 1e-3;
      d.set(V(w.x - 0.35, 0, 0.5), V(w.x - 0.35, h, 0.5), V(-0.55, 0, 0));
    });
  }

  // ---------- A1.1 static and dynamic data: dimensions of a still body; the reach of a moving arm ----------
  {
    const H = M.P50 * MM, x0 = ST.measure + 1;
    const pg = asm('body', root, { title: "一名第 50 百分位男性", sub: `身高 ${M.r0(M.P50)} mm` });
    slab(pg, 12, 0.12, 3, [ST.measure, -0.06, 0], { pal: 'base', tone: 'lo', name: "地板" });
    const who = person(pg, { name: "站立的男性" });
    const sg = asm('static', root, { title: "靜態（結構）資料", sub: "在身體靜止、保持標準姿勢時測量" });
    const rows = [['stature', M.BODYMM.stature], ["眼睛高度", M.BODYMM.eye], ["肩高", M.BODYMM.shoulder], ["肘高", M.BODYMM.elbow]];
    rows.forEach(([n, mm], i) => {
      const d = dim(sg, { pal: 'blue', name: n[0].toUpperCase() + n.slice(1) }), x = x0 - 0.9 - 0.75 * i;
      d.set(V(x0 - 0.3, 0, 0), V(x0 - 0.3, mm * MM, 0), V(x - x0 + 0.3, 0, 0));
      labels.push(mark(`${n} ${M.r0(mm)}`, () => V(x - 0.2, mm * MM + 0.28, 0), 'tick'));
    });
    const dg = asm('reach', root, { title: "動態（功能）資料", sub: "在身體運動時測量：這裡是伸直手臂的夠取範圍" });
    const S = V(x0, M.BODYMM.shoulder * MM, 0.4), R = M.BODYMM.arm * MM;
    const arc = Array.from({ length: 61 }, (_, i) => { const a = Math.PI * (0.05 + 0.95 * i / 60); return S.clone().add(V(Math.sin(a) * R, -Math.cos(a) * R, 0)); });
    part(dg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc), 120, 0.03, 8), { pal: 'red', tone: 'mid', name: "夠取範圍", mat: shadeMat('red', { opacity: 0.5 }) });
    const g = dot(dg, { r: 0.13, pal: 'red', name: "夾具" }); g.userData.home = null;
    const gd = dim(dg, { pal: 'red', name: "握持高度" });
    labels.push(live(() => gd.mid.clone().add(V(0.35, 0, 0)), () => `${M.r0(M.gripAt(M.armAngle(M.U(now, 'measure'))))} mm`, "vec red"));
    ups.push(s => {
      const a = M.armAngle(M.U(s, 'measure'));
      who.set({ sh: a }, V(x0, HIP_STAND * H, 0), H);
      const p = S.clone().add(V(Math.sin(a) * R, -Math.cos(a) * R, 0)); g.position.copy(p);
      gd.set(V(p.x, 0, 0.4), V(p.x, p.y, 0.4), V(2.6 - (p.x - x0), 0, 0));
    });
  }

  // ---------- A1.1 percentiles: the normal curve of stature, the 5th–95th shaded; a man as tall as the marker ----------
  {
    const B = graphBoard(root, { at: [ST.curve - 10 - 1500 * 0.028, -3, 0], x: [1500, 2010], y: [0, 6], unit: [0.028, 1.15], grid: [50, 1], ticks: [100, 2] });
    const cg = asm('normal', root, { title: "成年男性身高（假設）", sub: `常態，平均 ${M.STAT.mu} mm，標準差 ${M.STAT.sd} mm` });
    const fn = x => M.pdf(x, M.STAT.mu, M.STAT.sd) * 1000;
    curve(B, cg, fn, 1500, 2010, { r: 0.04, pal: 'ink', name: "常態曲線" });
    const bg = asm('band', root, { title: "第 5 到第 95 百分位", sub: `μ ± ${M.f(M.Z95, 3)}σ：中間的 90%` });
    region(B, bg, { pal: 'red', opacity: 0.3, name: "第 5–95 百分位" }).set(() => 0, fn, M.P5, M.P95);
    for (const x of [M.P5, M.P95]) setRod(rod(bg, { r: 0.022, pal: 'red', name: "百分位線" }), B.P(x, 0, 0.03), B.P(x, fn(x), 0.03));
    const mg = asm('marker', root, { title: "一個百分位數", sub: "這個百分比的男性比這個身高矮" });
    const ln = rod(mg, { r: 0.03, pal: 'blue', name: "這個百分位數" }), pt = dot(mg, { r: 0.13, pal: 'blue', name: "這個百分位數" }); pt.userData.home = null;
    labels.push(...B.tickLabels({ xName: "身高（mm）", yName: "每 10 mm 的百分比" }),
      mark("5<sup>分位</sup>", () => B.P(M.P5, 0.7).add(V(-0.5, 0, 0)), "vec red"), mark("95<sup>分位</sup>", () => B.P(M.P95, 0.7).add(V(0.55, 0, 0)), "vec red"),
      mark('90%', () => B.P(M.STAT.mu, 2.2), "vec red"));
    // the man beside, drawn at the marker's stature, between the 5th and 95th lines
    const xm = ST.curve + 6.6, hg = asm('man', root, { title: "這個身高的男性", sub: "與曲線上他的鄰居依同一比例繪製" });
    const who = person(hg, { name: "處於這個百分位的男性" });
    slab(hg, 4, 0.12, 2, [xm, -0.06, 0], { pal: 'base', tone: 'lo', name: "地板" });
    for (const p of [5, 95]) setRod(rod(bg, { r: 0.025, pal: 'red', name: `第 ${p} 百分位的身高` }), V(xm - 1.6, M.pct(p, M.STAT) * MM, -0.3), V(xm + 1.6, M.pct(p, M.STAT) * MM, -0.3));
    const p0 = s => M.sweep(M.U(s, 'curve'), 1.5, 98.5);
    labels.push(live(() => pt.position.clone().add(V(0, 0.5, 0)), () => { const p = p0(now); return `${M.r0(p)}<sup>分位</sup>`; }, "vec blue"));
    ups.push(s => {
      const x = M.pct(p0(s), M.STAT); setRod(ln, B.P(x, 0, 0.05), B.P(x, fn(x), 0.05)); putAt(B, pt, x, fn(x), 0.08);
      const H = x * MM; who.set({ sh: 0.06 }, V(xm, HIP_STAND * H, 0), H);
    });
  }

  // ---------- A1.1 designing for a range: an office chair whose seat rises to fit the 5th to the 95th percentile ----------
  {
    const k = 0.006, x0 = ST.seat;
    const cg = asm('chair', root, { title: "椅子的底座", sub: "帶腳輪的五隻腳，一根氣柱" });
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + 0.3, m = part(cg, box(1.9, 0.14, 0.22, 0.05), { pal: 'dark', tone: 'mid', name: "底座腿", pos: [x0 + Math.cos(a) * 0.95, 0.35, Math.sin(a) * 0.95] }); m.rotation.y = -a; part(cg, new THREE.SphereGeometry(0.2, 16, 10), { pal: 'ink', tone: 'mid', name: "腳輪", pos: [x0 + Math.cos(a) * 1.8, 0.2, Math.sin(a) * 1.8] }); }
    part(cg, cyl(0.2, 1.3, 24), { pal: 'dark', tone: 'mid', pos: [x0, 0.95, 0], name: "氣柱（外層）" });
    const sg = asm('seatpan', root, { title: "可調座椅", sub: `${M.r0(M.SEAT_LO)} 到 ${M.r0(M.SEAT_HI)} mm，膕窩高加 ${M.SHOE} mm 的鞋子餘量` });
    const inner = part(sg, cyl(0.13, 1, 20), { pal: 'red', tone: 'mid', name: "氣柱（內層）" }); inner.userData.home = null;
    const pan = part(sg, box(2.7, 0.3, 2.6, 0.12), { pal: 'red', tone: 'mid', name: "座板" }); pan.userData.home = null;
    const back = part(sg, box(0.25, 3.0, 2.4, 0.1), { pal: 'red', tone: 'mid', name: "靠背" }); back.userData.home = null;
    const ug = asm('user', root, { title: "使用者", sub: "從第 5 百分位到第 95 百分位的成年人" });
    const who = person(ug, { name: "坐著的使用者" });
    slab(cg, 9, 0.12, 4, [x0 + 1, -0.06, 0], { pal: 'base', tone: 'lo', name: "地板" });
    const rg = asm('limits', root, { title: "範圍的兩端", sub: "第 5 與第 95 百分位的膕窩高" });
    for (const [p, mm] of [[5, M.POP5], [95, M.POP95]]) { setRod(rod(rg, { r: 0.02, pal: 'blue', name: `第 ${p} 百分位的膕窩高` }), V(x0 - 3.6, mm * k, -1.4), V(x0 + 3.2, mm * k, -1.4)); labels.push(mark(`${p}<sup>分位</sup> ${M.r0(mm)} mm`, () => V(x0 - 5, mm * k, -1.4), 'tick')); }
    const d = dim(rg, { pal: 'blue', name: "膕窩高度" });
    labels.push(live(() => d.mid.clone().add(V(0.3, 0, 0)), () => `${M.r0(M.pct(M.seatP(M.U(now, 'seat')), M.POP))} mm`, "vec blue"));
    ups.push(s => {
      const p = M.seatP(M.U(s, 'seat')), mm = M.pct(p, M.POP), y = mm * k, H = mm / M.POPL_H * k;
      setStick(inner, V(x0, 1.2, 0), V(x0, y - 0.15, 0)); pan.position.set(x0 - 0.1, y - 0.15, 0); back.position.set(x0 - 1.35, y + 1.3, 0);
      const hip = V(x0 - 1.0, y + 0.03 * H, 0); who.set(SEATED, hip, H);
      const kn = who.at('knee'); d.set(V(kn.x, 0, 0.6), V(kn.x, y, 0.6), V(0.5 + (x0 + 2.2 - kn.x), 0, 0));
    });
  }

  // ---------- A1.1 physiological factors: the head bows to a low screen; raise the screen and it need not ----------
  {
    const k = 0.006, x0 = ST.posture, H = M.P50 * k;
    const fg = asm('workstation', root, { title: "工作檯", sub: `座面 ${M.DESK.seat} mm，桌面 ${M.DESK.desk} mm` });
    slab(fg, 14, 0.12, 5, [x0 + 2, -0.06, 0], { pal: 'base', tone: 'lo', name: "地板" });
    part(fg, box(2.6, 0.25, 2.6, 0.1), { pal: 'paper', tone: 'mid', pos: [x0 - 1.2, M.DESK.seat * k - 0.13, 0], name: "座椅" });
    part(fg, cyl(0.15, M.DESK.seat * k - 0.25, 20), { pal: 'dark', tone: 'mid', pos: [x0 - 1.2, (M.DESK.seat * k - 0.25) / 2, 0], name: "椅子氣柱" });
    const dx = x0 + 0.6;   // the desk's front edge just past the user's knees; one panel leg at the back keeps them clear
    part(fg, box(5.4, 0.22, 4.2, 0.06), { pal: 'paper', tone: 'mid', pos: [dx + 1.2, M.DESK.desk * k - 0.11, 0], name: "桌面" });
    part(fg, box(0.2, M.DESK.desk * k - 0.22, 3.6, 0.05), { pal: 'base', tone: 'lo', pos: [dx + 3.7, (M.DESK.desk * k - 0.22) / 2, 0], name: "桌腿" });
    const who = person(asm('sitter', root, { title: "使用者", sub: "一名第 50 百分位的男性，坐姿" }), { name: "坐著的使用者" });
    const scg = asm('screen', root, { title: "屏幕", sub: "桌上的筆記型電腦，然後用支臂抬高" });
    const scr = part(scg, box(0.12, 1.4, 2.2, 0.04), { pal: 'ink', tone: 'mid', name: "螢幕" }); scr.userData.home = null;
    const base = part(scg, box(1.6, 0.08, 2.2, 0.03), { pal: 'dark', tone: 'mid', name: "筆記型電腦鍵盤", mat: fader('dark') }); base.userData.home = null;
    const arm = part(scg, cyl(0.07, 1, 12), { pal: 'dark', tone: 'mid', name: "顯示器支架臂", mat: fader('dark') }); arm.userData.home = null;
    const lg = asm('sight', root, { title: "視線", sub: `最好約低於水平 ${M.EYE_ROLL}°：眼睛做這麼多，頸部做其餘的` });
    const sight = rod(lg, { r: 0.035, pal: 'red', name: "視線" }), hor = rod(lg, { r: 0.018, pal: 'blue', name: "水平線" });
    const at = u => { const w = M.sweep(u, 0, 1), [a, b] = M.SCREENS; return { c: a.c + (b.c - a.c) * w, d: a.d + (b.d - a.d) * w, w }; };
    labels.push(live(() => who.at('head').add(V(0.9, 0.85, 0)), () => `低於水平 ${M.f(M.gaze(at(M.U(now, 'posture'))), 0)}°`, "vec red"));
    ups.push(s => {
      const sc = at(M.U(s, 'posture')), g = M.gaze(sc), n = M.bow(g) * deg;
      who.set({ ...SEATED, sh: 0.55, el: 1.25, neck: n }, V(x0 - 1.6, M.DESK.seat * k + 0.03 * H, 0), H);
      const eye = who.at('head'), cx = eye.x + sc.d * k, cy = sc.c * k;
      scr.position.set(cx, cy, 0); scr.rotation.z = 0.25 * (1 - sc.w);
      base.position.set(cx - 0.75, M.DESK.desk * k + 0.04, 0); fade(base, 1 - smooth(0.15, 0.5, sc.w));
      setStick(arm, V(dx + 3.4, M.DESK.desk * k, 0), V(cx + 0.15, cy, 0)); fade(arm, smooth(0.5, 0.85, sc.w));
      setRod(sight, eye, V(cx - 0.06, cy, 0)); setRod(hor, eye, V(cx + 0.3, eye.y, 0));
    });
  }

  // ---------- A1.1 psychological factors and human factors: a hob's knobs, first in a row, then mapped to the burners ----------
  {
    const x0 = ST.mapping;
    const hg = asm('hob', root, { title: "爐台", sub: "四個爐眼：左後、右後、左前、右前" });
    slab(hg, 8, 0.4, 6.6, [x0, -0.2, 0], { pal: 'paper', tone: 'mid', name: "爐台" });
    const BURN = [[-2, -1.6], [2, -1.6], [-2, 1.2], [2, 1.2]];
    const glow = BURN.map(([bx, bz], i) => {
      const r = part(hg, new THREE.TorusGeometry(1.0, 0.12, 10, 40), { pal: 'dark', tone: 'mid', name: "爐火", pos: [x0 + bx, 0.05, bz] }); r.rotation.x = Math.PI / 2;
      const gm = part(hg, new THREE.TorusGeometry(1.0, 0.16, 10, 40), { pal: 'red', tone: 'hi', name: "爐眼，已開", mat: fader('red', 0), pos: [x0 + bx, 0.08, bz] }); gm.rotation.x = Math.PI / 2; gm.userData.home = null;
      return gm;
    });
    // the row (arbitrary: left to right → back left, back right, front left, front right) and the mapped square
    const ROWX = [-2.7, -0.9, 0.9, 2.7], ROWZ = 2.75, MAP = [[-0.45, 2.3], [0.45, 2.3], [-0.45, 3.0], [0.45, 3.0]];
    const kg = asm('knobs', root, { title: "控制措施", sub: "哪個旋鈕點燃哪個爐眼？" });
    const knobs = BURN.map((_, i) => {
      const g = new THREE.Group(); kg.add(g);
      part(g, cyl(0.28, 0.25, 28), { pal: 'paper', tone: 'hi', name: "旋鈕", pos: [0, 0.12, 0] });
      part(g, box(0.07, 0.08, 0.3, 0.02), { pal: 'red', tone: 'hi', name: "旋鈕指針", pos: [0, 0.27, -0.12] });
      return g;
    });
    const link = rod(asm('link', root, { title: "控制裝置對應爐眼", sub: "使用者必須學會、或者一眼就能看出的映射" }), { r: 0.04, pal: 'blue', name: "哪個爐眼" });
    const ROW_ORDER = [0, 2, 1, 3];   // in the row, knob i (left to right) works burner ROW_ORDER[i]: not what the layout suggests
    const turnK = u => Math.min(3, Math.floor(u / 0.1));
    labels.push(live(() => V(x0, 1.2, -3.8), () => { const u = M.U(now, 'mapping'); return u < 0.46 || u > 0.96 ? "旋鈕排成一排" : "旋鈕依爐眼的布局排列"; }, 'board'));
    ups.push(s => {
      const u = M.U(s, 'mapping'), m = smooth(0.42, 0.5, u) * (1 - smooth(0.92, 1, u)), ph = u < 0.46 ? u - 0.02 : u - 0.52, on = ph >= 0 && ph < 0.4;
      const kk = on ? turnK(ph) : -1, kp = on ? (ph % 0.1) / 0.1 : 0;
      knobs.forEach((g, i) => {
        // knob i in the row works ROW_ORDER[i]; in the square, knob j sits where burner j is
        const b = ROW_ORDER[i], x = ROWX[i] + (MAP[b][0] - ROWX[i]) * m, z = ROWZ + (MAP[b][1] - ROWZ) * m;
        g.position.set(x0 + x, 0, z);
        g.rotation.y = b === kk ? -Math.PI * 0.75 * Math.sin(Math.PI * kp) : 0;
      });
      glow.forEach((gm, j) => fade(gm, j === kk ? Math.sin(Math.PI * kp) : 0));
      if (kk >= 0) { const i = ROW_ORDER.indexOf(kk), p = knobs[i].position; setRod(link, V(p.x, 0.3, p.z), V(x0 + BURN[kk][0], 0.3, BURN[kk][1])); link.visible = kp > 0.08 && kp < 0.92; }
      else link.visible = false;
    });
  }

  // ---------- A2.1 a survey: forty answers on a five-point scale arrive; the bars grow, the mean settles ----------
  {
    const B = graphBoard(root, { at: [ST.survey - 6 - 0.5 * 2.4, -3, 0], x: [0.5, 5.5], y: [0, 16], unit: [2.4, 0.42], grid: [0, 2], ticks: [1, 4], axes: true });
    const ag = asm('answers', root, { title: "答案", sub: `${M.N} 位使用者對“這把水壺倒水很容易”打分，1 到 5` });
    const bs = bars(B, ag, 5, { pal: 'red', name: "回答", depth: 0.3, opacity: 0.9 });
    const mg = asm('mean', root, { title: "平均評分", sub: `全部 ${M.N} 個都到齊後是 ${M.f(M.MEAN, 2)}` });
    const mean = rod(mg, { r: 0.04, pal: 'blue', name: "當前平均值" });
    labels.push(...B.tickLabels({ xName: 'rating', yName: 'answers', xTicks: false }), ...M.LIKERT.map((n, i) => mark(`${i + 1}<br>${n}`, () => B.P(i + 1, 0).add(V(0, -0.55, 0)), 'tick')),
      mark("“這個水壺很容易倒水。”", () => B.P(3, 16).add(V(0, 0.8, 0)), 'board'),
      live(() => { const n = M.arrived(M.U(now, 'survey')); return n ? B.P(meanAt(n), 15).add(V(0, 0.4, 0)) : null; }, () => `mean ${M.f(meanAt(M.arrived(M.U(now, 'survey'))), 2)}`, "vec blue"));
    function meanAt(n) { const c = M.countsAt(n); return n ? c.reduce((a, x, i) => a + x * (i + 1), 0) / n : 0; }
    ups.push(s => {
      const u = M.U(s, 'survey'), n = M.arrived(u), c = M.countsAt(n), o = 1 - smooth(0.93, 1, u);
      bs.set(c.map((h, i) => [i + 0.62, i + 1.38, h * o]));
      mean.visible = n > 0 && o > 0.5; if (mean.visible) setRod(mean, B.P(meanAt(n), 0, 0.2), B.P(meanAt(n), 15, 0.2));
    });
  }

  // ---------- A2.1 a persona and an empathy map: notes from the research fly into says, thinks, does and feels ----------
  {
    const x0 = ST.empathy, W = 13, Hh = 8.4;
    const bg = asm('map', root, { title: "共情圖", sub: "圍繞使用者的四個象限" });
    slab(bg, W, Hh, 0.2, [x0, 0, -0.1], { pal: 'board', tone: 'lo', name: "共情圖板" });
    setRod(rod(bg, { r: 0.035, pal: 'ink', name: "分隔線" }), V(x0 - W / 2 + 0.3, 0, 0.05), V(x0 + W / 2 - 0.3, 0, 0.05));
    setRod(rod(bg, { r: 0.035, pal: 'ink', name: "分隔線" }), V(x0, -Hh / 2 + 0.3, 0.05), V(x0, Hh / 2 - 0.3, 0.05));
    const Q = { says: [-1, 1], thinks: [1, 1], does: [-1, -1], feels: [1, -1] };
    for (const [q, [sx, sy]] of Object.entries(Q)) labels.push(mark(q.toUpperCase(), () => V(x0 + sx * (W / 2 - 1.1), sy * (Hh / 2 - 0.55), 0.1), 'board'));
    const pg = asm('persona', root, { title: `使用者角色：${M.PERSONA.name},${M.PERSONA.age}`, sub: M.PERSONA.about });
    part(pg, cyl(1.35, 0.15, 48), { pal: 'paper', tone: 'mid', pos: [x0, 0, 0.1], name: "人物角色圓盤", rot: [Math.PI / 2, 0, 0] });
    part(pg, new THREE.SphereGeometry(0.42, 24, 16), { pal: 'red', tone: 'mid', pos: [x0, 0.3, 0.45], name: `${M.PERSONA.name}：頭部` });
    part(pg, box(1.1, 0.55, 0.4, 0.2), { pal: 'red', tone: 'mid', pos: [x0, -0.45, 0.4], name: `${M.PERSONA.name}：肩` });
    labels.push(mark(`<b>${M.PERSONA.name}, ${M.PERSONA.age}</b>`, () => V(x0, -1.65, 0.3)));
    const ng = asm('notes', root, { title: "研究記錄", sub: "來自訪談與觀察的引語、觀察與感受" });
    const slots = { says: 0, thinks: 0, does: 0, feels: 0 };
    const notes = M.NOTES.map(([q, text], i) => {
      const [sx, sy] = Q[q], k = slots[q]++, to = V(x0 + sx * (k ? 3.9 : 3.3), sy * (k ? 1.25 : 2.75), 0.15);
      const m = part(ng, box(3.2, 0.95, 0.08, 0.03), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', name: `筆記:${q}`, mat: fader(i % 2 ? 'base' : 'paper', 0) }); m.userData.home = null;
      labels.push(live(() => (m.visible && m.material.uniforms.uOpacity.value > 0.6 ? m.position.clone().add(V(0, 0, 0.1)) : null), () => text));
      return { m, to, from: V(x0 - W / 2 - 3, 4 - i, 1.5) };
    });
    ups.push(s => {
      const u = M.U(s, 'empathy'), e = 1 - smooth(0.94, 1, u);
      notes.forEach(({ m, to, from }, i) => { const a = smooth(0.03 + 0.1 * i, 0.11 + 0.1 * i, u); m.position.lerpVectors(from, to, a); m.position.z += Math.sin(Math.PI * a) * 1.2; fade(m, Math.min(smooth(0.03 + 0.1 * i, 0.06 + 0.1 * i, u), e)); });
    });
  }

  // ---------- B1.1 user-centred design: the four activities as a loop, three laps, the kettle's handle refined each time ----------
  {
    const x0 = ST.ucd, R = 6;
    const lg = asm('loop', root, { title: "以使用者為中心的設計循環", sub: "四項活動，不斷重複，直到設計滿足使用者的要求" });
    part(lg, new THREE.TorusGeometry(R, 0.06, 10, 120), { pal: 'dark', tone: 'lo', name: "循環", pos: [x0, 0, -0.3] });
    const at = a => V(x0 + R * Math.sin(a), R * Math.cos(a), 0);
    M.UCD.forEach(([t], i) => {
      const p = at(i / 4 * TAU); part(lg, box(4.4, 1.3, 0.25, 0.08), { pal: 'paper', tone: 'mid', name: t, pos: [p.x, p.y, 0] });
      labels.push(mark(t, () => p.clone().add(V(0, 0, 0.2))));
      const h = at((i + 0.5) / 4 * TAU), cone = part(lg, new THREE.ConeGeometry(0.22, 0.5, 20), { pal: 'dark', tone: 'mid', name: "方向", pos: [h.x, h.y, -0.3] });
      cone.rotation.z = -((i + 0.5) / 4 * TAU) - Math.PI / 2;
    });
    const tg = asm('token', root, { title: "團隊所處的位置", sub: "繞著循環走，每一步都有使用者參與" });
    const tok = dot(tg, { r: 0.32, pal: 'red', name: "團隊，現在" }); tok.userData.home = null;
    const kg = asm('product', root, { title: "正在設計的水壺", sub: "它的手柄每轉一圈就加粗，正如握力弱的使用者所要求的" });
    const K = kettle(kg, [x0 - 0.3, -1.4, 0], { s: 1.1, handles: M.HANDLE });
    const laps = s => M.cycle(s, 'ucd', M.LAPS);
    labels.push(live(() => V(x0, 2.5, 0), () => `iteration ${laps(now).k + 1}`, 'board'));
    ups.push(s => {
      const { k, u } = laps(s), a = u * TAU; tok.position.copy(at(a)).add(V(0, 0, 0.35));
      // the handle changes as the token passes "produce design solutions", halfway round
      const shown = u < 0.5 ? (k + M.LAPS - 1) % M.LAPS : k;
      K.hs.forEach((m, i) => { m.visible = i === shown; });
    });
  }

  // ---------- C1.2 inclusive design: a 1 : 12 ramp beside three steps; a wheelchair user goes up and back ----------
  {
    const k = 0.002, x0 = ST.ramp - 8, run = M.RAMP.run * k, rise = M.RAMP.rise * k;
    const gg = asm('ground', root, { title: "地面與平臺", sub: `高 ${M.RAMP.rise} mm 的平臺` });
    slab(gg, run + 9, 0.12, 9, [x0 + run / 2 + 1.5, -0.06, 0], { pal: 'base', tone: 'lo', name: "地面" });
    slab(gg, 4, rise, 9, [x0 + run + 2, rise / 2, 0], { pal: 'paper', tone: 'mid', name: "落腳處" });
    const rg = asm('ramp', root, { title: "斜面", sub: `1 : ${M.RAMP.slope},${M.f(M.RAMP.angle, 2)}°：升高 ${M.RAMP.rise} mm，需要 ${M.RAMP.run} mm 長` });
    part(rg, cut([[0, 0], [run, 0], [run, rise], [0, 0.0001]], 2.6, 0), { pal: 'red', tone: 'mid', name: "斜面", pos: [x0, 0, 1.2] });
    const sg = asm('steps', root, { title: "各階段", sub: `${M.RAMP.steps} 級臺階，每級 ${M.RAMP.step} mm` });
    for (let i = 0; i < M.RAMP.steps; i++) slab(sg, 0.56 * (M.RAMP.steps - i), M.RAMP.step * k, 3, [x0 + run - 0.28 * (M.RAMP.steps - i), M.RAMP.step * k * (i + 0.5), -2.6], { pal: 'paper', tone: 'mid', name: "步驟" });
    const ug = asm('wheelchair', root, { title: "一位輪椅使用者", sub: "臺階沒用；坡道對每個人都有用，嬰兒車與手推車也一樣" });
    const ch = new THREE.Group(); ug.add(ch);
    for (const z of [-0.45, 0.45]) { part(ch, new THREE.TorusGeometry(0.6, 0.045, 10, 40), { pal: 'ink', tone: 'mid', name: "車輪", pos: [0, 0.6, z] }); part(ch, new THREE.TorusGeometry(0.16, 0.04, 8, 20), { pal: 'ink', tone: 'mid', name: "腳輪", pos: [0.75, 0.16, z] }); }
    part(ch, box(0.9, 0.1, 0.95, 0.03), { pal: 'dark', tone: 'mid', name: "座椅", pos: [0.1, 0.96, 0] });
    part(ch, box(0.08, 0.9, 0.95, 0.03), { pal: 'dark', tone: 'mid', name: "椅背", pos: [-0.35, 1.4, 0] });
    const who = person(ch, { name: "輪椅使用者" }), H = M.P50 * k;
    who.set({ trunk: -0.05, hip: Math.PI / 2, knee: Math.PI / 2 + 0.25, sh: 0.25, el: 0.4 }, V(-0.15, 1.04 + 0.03 * H, 0), H);
    const dr = dim(gg, { pal: 'blue', name: "垂直差" }), dl = dim(gg, { pal: 'blue', name: "水平增量" });
    dr.set(V(x0 + run + 0.1, 0, 2.6), V(x0 + run + 0.1, rise, 2.6), V(0.6, 0, 0)); dl.set(V(x0, 0, 2.6), V(x0 + run, 0, 2.6), V(0, -0.5, 0));
    labels.push(mark(`升高 ${M.RAMP.rise} mm`, () => dr.mid.clone().add(V(1.7, 0, 0)), "vec blue"), mark(`水平 ${M.RAMP.run} mm`, () => dl.mid.clone().add(V(0, -0.45, 0)), "vec blue"),
      mark(`1 : ${M.RAMP.slope}`, () => V(x0 + run * 0.55, rise * 0.55 + 0.5, 2.6), "vec red"));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'ramp'), 0.06, 0.88), a = Math.atan2(rise, run);
      ch.position.set(x0 + run * w, rise * w, 1.2); ch.rotation.z = a;
    });
  }

  // ---------- C1.3 beyond usability: Jordan's hierarchy of needs, and the four pleasures in turn ----------
  {
    const x0 = ST.pleasure;
    const tiers = [[4.6, 3.4, "功能性", 'paper'], [3.4, 2.2, "可用性", 'paper'], [2.2, 1.0, "愉悅感", 'red']];
    let y = 0, pg;
    tiers.forEach(([r1, r2, t, pal], i) => {
      const g = pg = asm(i < 2 ? `need${i}` : 'pleasure', root, { title: t, sub: ["它能用：產品完成了它的任務", "它容易使用：有效、高效、令人滿意", "它是一種愉悅：情感的、享樂的與實用的益處"][i] });
      const m = part(g, new THREE.CylinderGeometry(r2, r1, 1.7, 4), { pal, tone: 'mid', name: t, pos: [x0, y + 0.85, 0] }); m.rotation.y = Math.PI / 4;
      const yy = y + 0.85; labels.push(mark(t.toLowerCase(), () => V(x0, yy, (r1 + r2) / 2 * 0.72 + 0.3), 'board'));
      y += 1.7;
    });
    const top = y;
    kettle(pg, [x0, top, 0], { s: 0.55, pal: 'paper' });
    const fg = asm('four', root, { title: "喬丹的四種愉悅", sub: "生理、社會、心理、觀念" });
    const tiles = M.PLEASURES.map(([n], i) => {
      const a = i / 4 * TAU + Math.PI / 4, m = part(fg, box(2.2, 0.9, 0.18, 0.06), { pal: 'paper', tone: 'mid', name: `${n}愉悅` }); m.userData.home = null;
      m.position.set(x0 + 5.6 * Math.cos(a), top - 0.6, 5.6 * Math.sin(a)); m.lookAt(V(x0, top - 0.6, 0)); m.rotateY(Math.PI);
      labels.push(mark(n.toLowerCase(), () => m.position.clone()));
      return { m, a };
    });
    const lit = rod(fg, { r: 0.04, pal: 'red', name: "這種愉悅" });
    ups.push(s => {
      const { k, u } = M.cycle(s, 'pleasure', 4), up = Math.sin(Math.PI * smooth(0.0, 1, u));
      tiles.forEach(({ m, a }, i) => { m.position.y = top - 0.6 + (i === k ? 1.0 * up : 0); });
      const p = tiles[k].m.position; setRod(lit, V(x0, top + 0.6, 0), p.clone()); lit.visible = up > 0.15;
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
