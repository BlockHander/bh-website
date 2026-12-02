// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Airways, alveoli and the chest as paper solids (../body.js); the spirogram and the oxygen–hemoglobin curve on graph
// paper (the calculus kit). Colour code: red is what the page is about (the part lit, oxygen, blood rich in O₂, the
// trace); blue the second thing (carbon dioxide, blood low in O₂, the shifted curve). Every moving thing runs on loops
// whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, swarm, along, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { airway: 0, alveolus: 36, boyle: 70, spiro: 106, gas: 146, curve: 184, control: 222 };

const T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const still = m => { m.userData.home = null; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: the airway from the nose to the alveoli, lit in turn ----------
  {
    const X = ST.airway, by = {};
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.AIRWAY.find(a => a.key === k).name, sub: M.AIRWAY.find(a => a.key === k).does }));
    const hd = asm('headB', root, { title: "머리와 가슴", sub: "투명하게 그림" });
    ball(hd, 1.3, [X, 9.4, -0.3], { name: "머리", s: [0.9, 1.1, 0.9], mat: fader('paper', 0.2) });
    for (const s of [-1, 1]) ball(hd, 2.0, [X + 1.9 * s, 3.9, -0.3], { name: s < 0 ? "오른쪽 폐" : "왼쪽 폐", s: [0.75, 1.3, 0.6], mat: fader('paper', 0.22) });
    stick(g('nose'), V(X, 9.5, 0.9), V(X, 9.4, -0.1), 0.32, { name: "비강(코안)" });
    stick(g('pharynx'), V(X, 9.3, -0.3), V(X, 7.9, -0.3), 0.26, { name: "인두" });
    ball(g('larynx'), 0.36, [X, 7.55, -0.2], { name: "후두", s: [1, 1.1, 1] });
    stick(g('trachea'), V(X, 7.2, -0.2), V(X, 5.6, -0.2), 0.24, { name: "기관" });
    for (const s of [-1, 1]) stick(g('bronchi'), V(X, 5.6, -0.2), V(X + 1.3 * s, 4.7, -0.2), 0.17, { name: s < 0 ? "오른쪽 주기관지" : "왼쪽 주기관지" });
    const ends_ = [];
    const branch = (A, dir, len, r, d) => { const B = A.clone().addScaledVector(dir, len); stick(g('bronchioles'), A, B, r, { r2: r * 0.8, name: "세기관지" });
      if (d === 0) { ends_.push(B); return; } for (const a of [-0.5, 0.5]) branch(B, dir.clone().applyAxisAngle(V(0, 0, 1), a).normalize(), len * 0.75, r * 0.7, d - 1); };
    for (const s of [-1, 1]) { branch(V(X + 1.3 * s, 4.7, -0.2), V(0.5 * s, -1, 0).normalize(), 1.0, 0.11, 2); branch(V(X + 1.3 * s, 4.7, -0.2), V(1 * s, 0.1, 0).normalize(), 0.8, 0.1, 1); }
    for (const e of ends_) for (let j = 0; j < 4; j++) ball(g('alveoli'), 0.13, [e.x + 0.16 * Math.cos(j * 1.6), e.y + 0.16 * Math.sin(j * 1.6), e.z + 0.08 * (j % 2)], { name: "폐포" });
    const light = lighter(M.AIRWAY.map(a => meshes(by[a.key])), RED);
    const air = swarm(g('trachea'), TOKEN, 6, { pal: 'blue', tone: 'hi', name: "공기", o: [X, 6, 0], r: 6 });
    const AIR = [V(X, 9.5, 1.1), V(X, 9.4, 0.2), V(X, 8.4, 0.1), V(X, 7.0, 0.1), V(X, 5.7, 0.1), V(X + 1.3, 4.7, 0.1), V(X + 1.9, 3.6, 0.1)];
    let k = 0;
    labels.push(live(() => [V(X + 1.0, 9.7, 0.9), V(X + 1.0, 8.6, 0), V(X + 1.0, 7.6, 0), V(X + 0.9, 6.5, 0), V(X + 1.9, 5.4, 0), V(X + 3.4, 4.3, 0), V(X + 3.4, 2.4, 0)][k], () => M.AIRWAY[k].name.toLowerCase(), "vec red"),
      live(() => V(X - 3.8, 11.2, 0), () => `${M.AIRWAY[k].zone} zone: ${M.AIRWAY[k].does}`, 'board'));
    ups.push(s => { k = M.cycle(s, 'airway', M.AIRWAY.length).k; light(k); const t = M.clk(s, 'airway'); air.begin();
      for (let j = 0; j < 6; j++) { const f = frac(t / 3 + j / 6); along(AIR, f, T1); air.put(T1.x, T1.y, T1.z + 0.3, 1.2 * ends(f, 0.1)); } air.end(); });
  }

  // ---------- 7.1 one alveolus and its capillary ----------
  {
    const X = ST.alveolus, C = V(X, 5, 0), R = 3;
    const al = asm('alveolusA', root, { title: "폐포 하나", sub: "아주 작은 공기주머니. 폐포벽과 모세혈관벽을 합친 것이 호흡막입니다" });
    ball(al, R, C.toArray(), { name: "폐포", mat: fader('paper', 0.25) });
    const ce = asm('alvCells', root, { title: "폐포벽의 세포들", sub: "1형(얇은 벽), 2형(계면활성제), 대식세포" });
    ball(ce, 0.4, [C.x - 2.2, C.y + 1.9, 0.6], { pal: 'dark', name: "2형 폐포 세포" });
    ball(ce, 0.5, [C.x + 0.4, C.y - 1.2, 0.3], { pal: 'base', name: "폐포 대식세포", s: [1.3, 0.8, 0.8] });
    const cp = asm('capA', root, { title: "폐 모세혈관", sub: "폐포를 감싸고 있음: 혈액은 O₂가 적은 채(파랑) 도착해서 O₂가 풍부해져(빨강) 떠납니다" });
    const CAP = Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (1.15 - 1.3 * i / 16); return V(C.x + (R + 0.25) * Math.cos(a), C.y + (R + 0.25) * Math.sin(a), 0.3 * Math.sin(i)); });
    tube(cp, CAP.slice(0, 9), 0.3, { pal: 'blue', name: "모세혈관(들어오는 쪽)" }); tube(cp, CAP.slice(8), 0.3, { pal: 'red', name: "모세혈관(나가는 쪽)" });
    const gs = asm('gasesA', root, { title: "막을 통과하는 기체", sub: "O₂(빨강)는 혈액으로, CO₂(파랑)는 공기 쪽으로" });
    const o2 = swarm(gs, TOKEN, 6, { pal: 'red', tone: 'hi', name: "O₂", o: C.toArray(), r: 5 }), co2 = swarm(gs, TOKEN, 6, { pal: 'blue', tone: 'hi', name: "CO₂", o: C.toArray(), r: 5 });
    labels.push(mark('alveolus', () => V(C.x - 1, C.y + 0.4, 0), 'tick'), mark('capillary', () => V(C.x + R + 0.8, C.y + 1.4, 0), "vec red"), mark("2형 세포", () => V(C.x - 4.6, C.y + 2.6, 0), 'tick'),
      mark('macrophage', () => V(C.x + 1.2, C.y - 1.6, 0.4), 'tick'), mark("O₂ 유입", () => V(C.x - 0.4, C.y + R + 1.2, 0), "vec red"), mark("CO₂ 배출", () => V(C.x + 1.6, C.y + R + 1.2, 0), "vec blue"));
    ups.push(s => { const t = M.clk(s, 'alveolus'); o2.begin(); co2.begin();
      for (let j = 0; j < 6; j++) { const a = Math.PI * (0.95 - 0.9 * j / 5), f = frac(t / 2 + j / 6);
        o2.put(C.x + lerp(R - 1.6, R + 0.2, f) * Math.cos(a), C.y + lerp(R - 1.6, R + 0.2, f) * Math.sin(a), 0.5, 1.2 * ends(f, 0.15));
        co2.put(C.x + lerp(R + 0.2, R - 1.6, f) * Math.cos(a + 0.12), C.y + lerp(R + 0.2, R - 1.6, f) * Math.sin(a + 0.12), 0.6, 1.2 * ends(f, 0.15)); }
      o2.end(); co2.end(); });
  }

  // ---------- 7.2 Boyle's law: the diaphragm, the lungs and the air ----------
  {
    const X = ST.boyle, Y = 4.4;
    const ch = asm('chest', root, { title: "가슴안", sub: "둘레의 갈비뼈와 근육, 아래의 가로막" });
    stick(ch, V(X, Y - 3, 0), V(X, Y + 3.2, 0), 3.4, { name: "가슴벽", mat: fader('paper', 0.16) });
    stick(ch, V(X, Y + 3.2, 0), V(X, Y + 5.2, 0), 0.25, { name: "기관" });
    const lu = asm('lungsB', root, { title: "폐", sub: "가슴막 액체로 가슴벽에 붙어 가슴벽을 따라 움직입니다" });
    const L = [-1, 1].map(s => still(ball(lu, 1.5, [X + 1.6 * s, Y + 0.6, 0], { name: s < 0 ? "오른쪽 폐" : "왼쪽 폐", s: [0.9, 1.6, 0.8] })));
    const di = asm('diaphragm', root, { title: "가로막", sub: "수축하여 평평해지면 숨을 들이쉬고, 이완하여 둥글게 올라가면 숨을 내쉽니다" });
    const dm = still(ball(di, 3.3, [X, Y - 3, 0], { pal: 'red', name: "가로막", s: [1, 0.35, 0.95] }));
    const fl = asm('airB', root, { title: "공기", sub: "압력이 높은 곳에서 낮은 곳으로 흐릅니다" });
    const ar = arrow(fl, 'blue', { name: "공기 흐름", r: 0.08, head: 0.5, headR: 0.25 });
    let u = 0;
    labels.push(mark('diaphragm', () => V(X + 3.9, Y - 2.6, 0), "vec red"), mark('lungs', () => V(X + 3.6, Y + 1.8, 0), 'tick'),
      live(() => V(X - 3.4, Y + 7.2, 0), () => { const v = M.BOY.v0 + M.BOY.dv * M.breathAt(u), p = M.pressNow(u); return `폐 부피 ${v.toFixed(2)} L · 안쪽 압력 ${p.toFixed(1)} mm Hg`; }, 'board'));
    ups.push(s => {
      u = M.U(s, 'boyle'); const b = M.breathAt(u), fl_ = Math.sin(2 * Math.PI * u);
      L.forEach((m, i) => m.scale.set(1.5 * 0.9 * (1 + 0.12 * b), 1.5 * 1.6 * (1 + 0.1 * b), 1.5 * 0.8 * (1 + 0.1 * b)));
      dm.position.y = Y - 3 - 0.7 * b; dm.scale.y = 3.3 * lerp(0.35, 0.18, b);
      const vin = fl_ > 0; setArrow(ar, V(X + 0.8, vin ? Y + 7.0 : Y + 4.2, 0), V(0, vin ? -2.4 * fl_ : 2.4 * -fl_, 0), Math.abs(fl_) > 0.1 ? 1 : 0);
    });
    labels.push(live(() => V(X + 1.2, Y + 6.2, 0), () => Math.sin(2 * Math.PI * u) > 0 ? "들어오는 공기" : "나가는 공기", "vec blue"));
  }

  // ---------- 7.3 the spirogram and the lung volumes ----------
  {
    const X = ST.spiro, uy = 0.0013, B = graphBoard(root, { at: [X - 7, 0, 0], x: [0, M.SP.span], y: [0, 6500], unit: [0.45, uy], grid: [4, 1000], ticks: [4, 2000], axes: false });
    const sp = asm('spiro', root, { title: "폐활량 기록", sub: "24초 동안 폐 속 공기의 부피(예시 시간)" });
    const cv = liveCurve(B, sp, { pal: 'red', r: 0.05, name: "폐 부피" });
    const hd = still(dot(sp, { r: 0.14, pal: 'red', name: "현재" }));
    const vb = asm('volBars', root, { title: "폐 용적", sub: "아래부터 쌓음: 잔기량, 날숨 예비량, 1회 호흡량, 들숨 예비량" });
    let y = 0; const BX = X + 4.8, parts = [['rv', 'dark'], ['erv', 'blue'], ['tv', 'red'], ['irv', 'paper']], mid = {};
    for (const [k, pal] of parts) { const h = M.VOL[k] * uy; slab(vb, 1.2, h - 0.04, 0.4, [BX, y + h / 2, 0], { pal, name: k }); mid[k] = y + h / 2; y += h; }
    labels.push(...[0, 8, 16, 24].map(x => mark(`${x}`, () => B.P(x, 0).add(V(0, -0.3, 0)), 'tick')), mark('s', () => B.P(M.SP.span, 0).add(V(0.4, -0.3, 0)), 'axis'),
      ...[0, 2000, 4000, 6000].map(v => mark(`${v}`, () => B.P(0, v).add(V(-0.7, 0, 0)), 'tick')), mark('mL', () => B.P(0, 6500).add(V(-0.3, 0.4, 0)), 'axis'),
      mark(`residual ${M.VOL.rv}`, () => V(BX + 2.6, mid.rv, 0), 'tick'), mark(`날숨 예비량 ${M.VOL.erv}`, () => V(BX + 3.8, mid.erv, 0), "vec blue"),
      mark(`tidal ${M.VOL.tv}`, () => V(BX + 2.4, mid.tv + 0.1, 0), "vec red"), mark(`들숨 예비량 ${M.VOL.irv}`, () => V(BX + 3.8, mid.irv, 0), 'tick'),
      mark(`total ${M.TLC}`, () => V(BX - 0.6, M.TLC * uy + 0.5, 0), 'axis'));
    let t = 0;
    labels.push(live(() => V(X - 7, 10.0, 0), () => M.spSay(t), 'board'));
    ups.push(s => { t = M.U(s, 'spiro') * M.SP.span; cv.visible = t > 0.1; if (cv.visible) cv.set(M.spAt, 0, t); putAt(B, hd, t, M.spAt(t), 0.08); });
  }

  // ---------- 7.4 gas exchange in the lungs: partial pressures along a capillary ----------
  {
    const X = ST.gas, Y = 3.2, x0 = X - 6, x1 = X + 6;
    const av = asm('alvAir', root, { title: "폐포 공기", sub: `PO₂ ${M.PP.alv.o2}, PCO₂ ${M.PP.alv.co2} mm Hg` });
    slab(av, 12, 2.4, 2, [X, Y + 2.4, 0], { name: "폐포 공기", mat: fader('paper', 0.35) });
    const cp = asm('capG', root, { title: "폐 모세혈관", sub: "혈액은 왼쪽에서 오른쪽으로 흐르며 O₂를 얻고 CO₂를 내놓습니다" });
    stick(cp, V(x0, Y, 0), V(x1, Y, 0), 0.5, { name: "모세혈관", mat: fader('paper', 0.35) });
    const bl = swarm(cp, TOKEN, 10, { pal: 'blue', tone: 'hi', name: "O₂가 적은 혈액", o: [X, Y, 0], r: 8 }), rd = swarm(cp, TOKEN, 10, { pal: 'red', tone: 'hi', name: "O₂가 풍부한 혈액", o: [X, Y, 0], r: 8 });
    const gs = asm('gasesG', root, { title: "확산", sub: "각 기체는 자기 분압 기울기를 따라 움직입니다" });
    const o2 = swarm(gs, TOKEN, 5, { pal: 'red', tone: 'hi', name: "O₂", o: [X, Y, 0], r: 8 }), co2 = swarm(gs, TOKEN, 5, { pal: 'blue', tone: 'hi', name: "CO₂", o: [X, Y, 0], r: 8 });
    const pb = asm('ppBars', root, { title: "분압", sub: "mm Hg: O₂(빨강), CO₂(파랑)" });
    const bar = (x, v, pal) => slab(pb, 0.5, v * 0.03, 0.3, [x, -2.6 + v * 0.015, 0], { pal, name: `${v} mm Hg` });
    const COLS = [[x0 + 1.2, M.PP.venous, "들어오는 혈액"], [X, M.PP.alv, "폐포 공기"], [x1 - 1.2, M.PP.arterial, "나가는 혈액"]];
    for (const [x, p] of COLS) { bar(x - 0.35, p.o2, 'red'); bar(x + 0.35, p.co2, 'blue'); }
    let k = 0;
    labels.push(mark("폐포 공기", () => V(x0, Y + 4.0, 0), 'tick'), mark('capillary', () => V(x0 - 1.6, Y, 0), 'tick'),
      ...COLS.flatMap(([x, p, n]) => [mark(n, () => V(x - 0.8, -3.2, 0), 'tick'), mark(`${p.o2}`, () => V(x - 0.55, -2.4 + p.o2 * 0.03, 0), "vec red"), mark(`${p.co2}`, () => V(x + 0.2, -2.4 + p.co2 * 0.03, 0), "vec blue")]),
      live(() => V(x0, 8.2, 0), () => M.GAS_STEPS[k], 'board'));
    ups.push(s => { const u = M.U(s, 'gas'), t = M.clk(s, 'gas'); k = M.gasAt(u); bl.begin(); rd.begin(); o2.begin(); co2.begin();
      for (let j = 0; j < 10; j++) { const f = frac(t / 6 + j / 10), x = lerp(x0, x1, f); (f < 0.45 ? bl : rd).put(x, Y, 0.1, 1.4 * ends(f, 0.05)); }
      for (let j = 0; j < 5; j++) { const f = frac(t / 2 + j / 5), x = lerp(x0 + 1, X + 1, j / 4); o2.put(x, lerp(Y + 1.6, Y + 0.2, f), 0.6, 1.2 * ends(f, 0.15)); co2.put(x + 0.5, lerp(Y + 0.2, Y + 1.6, f), 0.7, 1.2 * ends(f, 0.15)); }
      bl.end(); rd.end(); o2.end(); co2.end(); });
  }

  // ---------- 7.5 the oxygen–hemoglobin dissociation curve ----------
  {
    const X = ST.curve, B = graphBoard(root, { at: [X - 5.5, 0, 0], x: [0, 100], y: [0, 100], unit: [0.11, 0.08], grid: [10, 10], ticks: [20, 20], axes: false });
    const cv = asm('ohCurve', root, { title: "산소 해리 곡선", sub: "PO₂별로 O₂를 나르는 헤모글로빈의 비율" });
    curve(B, cv, p => M.satAt(p), 0.5, 100, { pal: 'red', r: 0.05, name: "포화" });
    const sh = asm('shifted', root, { title: "오른쪽 이동(예시)", sub: "일하는 근육처럼 CO₂ 증가, 산 증가, 온도 상승: 헤모글로빈이 O₂를 더 많이 내놓습니다" });
    const sc = liveCurve(B, sh, { pal: 'blue', r: 0.04, name: "이동한 곡선" });
    const pts = asm('ohPoints', root, { title: "폐와 쉬고 있는 조직", sub: `PO₂ ${M.PP.arterial.o2}: 약 ${Math.round(M.satAt(M.PP.arterial.o2))}% 포화, PO₂ ${M.PP.venous.o2}: 약 ${Math.round(M.satAt(M.PP.venous.o2))}%` });
    for (const p of [M.PP.arterial.o2, M.PP.venous.o2]) { const d = dot(pts, { r: 0.16, pal: 'dark', name: `PO₂ ${p}` }); putAt(B, d, p, M.satAt(p), 0.08); setRod(rod(pts, { pal: 'dark', r: 0.015, name: "안내선" }), B.P(p, 0, 0.02), B.P(p, M.satAt(p), 0.02)); }
    let f = 0;
    labels.push(...[0, 20, 40, 60, 80, 100].map(x => mark(`${x}`, () => B.P(x, 0).add(V(0, -0.3, 0)), 'tick')), mark("PO₂ (mm Hg)", () => B.P(100, 0).add(V(1.4, -0.3, 0)), 'axis'),
      ...[0, 50, 100].map(y => mark(`${y}`, () => B.P(0, y).add(V(-0.5, 0, 0)), 'tick')), mark("% 포화", () => B.P(0, 100).add(V(0.4, 0.6, 0)), 'axis'),
      mark(`폐 ${Math.round(M.satAt(100))}%`, () => B.P(88, 104), 'tick'), mark(`조직 ${Math.round(M.satAt(40))}%`, () => B.P(43, 64), 'tick'),
      live(() => V(X - 5.5, 10.4, 0), () => f > 0.5 ? "오른쪽 이동: 같은 PO₂에서 헤모글로빈이 O₂를 덜 붙잡으므로 더 많이 전달됩니다" : "정상 곡선: 조직의 범위에서는 가파르고 폐 근처에서는 평평합니다", 'board'));
    ups.push(s => { f = M.shiftAt(M.U(s, 'curve')); const p50 = lerp(M.HILL.p50, M.SHIFT, f); sc.visible = f > 0.02; if (sc.visible) sc.set(p => M.satAt(p, p50), 0.5, 100); });
  }

  // ---------- 7.6 control: the brainstem, CO₂ and the breathing rate ----------
  {
    const X = ST.control, Y = 4;
    const bs = asm('medullaB', root, { title: "호흡 중추", sub: "연수와 뇌교: 호흡의 리듬과 깊이를 정합니다" });
    ball(bs, 1.2, [X - 4, Y + 4.5, 0], { name: "뇌줄기", s: [0.7, 1.4, 0.7] });
    const ck = asm('chemo', root, { title: "화학 수용기", sub: "연수, 대동맥, 목동맥에 있음: CO₂(산으로)와 O₂를 감지합니다" });
    ball(ck, 0.3, [X - 3.3, Y + 3.6, 0.6], { pal: 'blue', name: "중추 화학 수용기" }); ball(ck, 0.25, [X - 1.4, Y + 1.6, 0.4], { pal: 'blue', name: "목동맥체" });
    const lu = asm('lungsC', root, { title: "폐", sub: "더 빠르고 깊게 숨 쉬면 CO₂가 빠져나갑니다" });
    const L = [-1, 1].map(s => still(ball(lu, 1.3, [X + 2.4 + 1.5 * s, Y, 0], { name: "폐", s: [0.9, 1.5, 0.8] })));
    stick(lu, V(X - 4, Y + 3.1, 0), V(X + 1, Y + 1.4, 0), 0.08, { pal: 'dark', name: "가로막 신경(가로막으로 가는 신경)" });
    const mt = asm('co2Meter', root, { title: "혈액 CO₂", sub: "동맥혈 PCO₂, mm Hg (정상 약 40)" });
    slab(mt, 0.9, 5, 0.3, [X + 6.4, Y + 2, -0.1], { pal: 'board', name: "저울" });
    const bar = still(slab(mt, 0.7, 1, 0.4, [X + 6.4, Y, 0], { pal: 'blue', name: "PCO₂" }));
    let c = M.ctlAt(0);
    labels.push(mark("연수와 뇌교", () => V(X - 6.6, Y + 6.4, 0), 'tick'), mark('chemoreceptors', () => V(X - 1.2, Y + 2.0, 0.4), "vec blue"), mark('lungs', () => V(X + 4.0, Y + 2.6, 0), 'tick'),
      mark("혈액 CO₂", () => V(X + 5.8, Y + 5.0, 0), 'tick'),
      live(() => V(X + 5.8, Y - 1.2, 0), () => `${c.co2.toFixed(0)} mm Hg`, "vec blue"), live(() => V(X + 1.0, Y - 2.6, 0), () => c.rate ? `${Math.round(c.rate)} breaths/min` : "호흡 없음", 'tick'),
      live(() => V(X - 6.6, Y + 8.4, 0), () => c.say, 'board'));
    ups.push(s => { c = M.ctlAt(M.U(s, 'control')); const t = M.clk(s, 'control'), amp = c.rate / 28, b = amp * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / 2));
      L.forEach(m => m.scale.set(1.3 * 0.9 * (1 + 0.15 * b), 1.3 * 1.5 * (1 + 0.12 * b), 1.3 * 0.8 * (1 + 0.12 * b)));
      const h = (c.co2 - 30) * 0.25; bar.scale.y = h; bar.position.y = Y - 0.5 + h / 2; });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
