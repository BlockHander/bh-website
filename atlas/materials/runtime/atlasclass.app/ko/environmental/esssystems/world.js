// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A spectrum of
// environmental value systems with four people on it; three boxes, open, closed and isolated; a lake's water budget;
// a ball in a bowl beside a ball on a hill; a landscape with two valleys that tips a lake from clear to turbid; a model
// curve against counts; two forests harvested at and above their income; three pillars and the seventeen goals; a
// footprint stacked against biocapacity; the planetary boundaries; the doughnut.
// Colour code: red for what the page is about (the worldview pointed at, energy, evaporation, positive feedback, the
// state of the lake, the model, trees cut beyond income, the weak pillar, the carbon footprint, boundaries crossed,
// overshoot); blue for a second actor (matter, water moving without changing, negative feedback, counts, biocapacity,
// shortfall). Every moving thing runs on a loop whose period divides its scene's run.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { evs: 0, kinds: 40, flows: 80, feedback: 120, tip: 160, models: 200, capital: 240, pillars: 280, footprint: 320, bounds: 360, doughnut: 400 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const ghost = (pal, opacity) => { const m = shadeMat(pal, { opacity }); m.depthWrite = false; return m; };
const ends = u => Math.min(1, u * 8, (1 - u) * 8);
const SPH = new THREE.SphereGeometry(1, 16, 12);
// n tokens riding a curve once per `per` of the run, evenly spaced
function riders(g, cv, n, { pal = 'blue', r = 0.12, name = "표식", closed = false } = {}) {
  const list = Array.from({ length: n }, () => mover(g, SPH, { pal, tone: 'hi', name }));
  list.forEach(m => m.scale.setScalar(r));
  return (u, on = 1) => list.forEach((m, j) => { const v = frac1(u + j / n); m.position.copy(cv.getPointAt(v)); m.scale.setScalar(r * (closed ? 1 : ends(v)) * on); m.visible = on > 0.01; });
}
const frac1 = x => x - Math.floor(x);
const path = (pts, closed = false) => new THREE.CatmullRomCurve3(pts, closed, 'centripetal');
function tube(g, cv, name, { r = 0.03, pal = 'dark', tone = 'lo', closed = false } = {}) { return part(g, new THREE.TubeGeometry(cv, 64, r, 6, closed), { pal, tone, name }); }
// an outline box: faint walls and inked edges
function walls(g, w, h, d, at, name, opacity = 0.1) {
  part(g, new THREE.BoxGeometry(w, h, d), { pal: 'paper', tone: 'faint', pos: at.toArray(), name, mat: ghost('paper', opacity) });
  const e = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)).attributes.position.array, s = [];
  for (let i = 0; i < e.length; i += 3) s.push(e[i] + at.x, e[i + 1] + at.y, e[i + 2] + at.z);
  lines(g, s, COLOR.axis);
}
// a flat side profile (x, y) extruded d deep, centered on z
function profile(pts, d) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2);
}
// an annular sector in the xy plane, d thick
function sector(r0, r1, a0, a1, d) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 32 }).translate(0, 0, -d / 2);
}
function ring(r0, r1, d) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, TAU, false);
  const h = new THREE.Path(); h.absarc(0, 0, r0, 0, TAU, true); s.holes.push(h);
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 64 }).translate(0, 0, -d / 2);
}
// a person: a body and a head
function person(g, at, name, pal = 'paper', s = 1) {
  part(g, cyl(0.32 * s, 1.1 * s, 18, 0.22 * s), { pal, tone: 'mid', pos: [at.x, at.y + 0.55 * s, at.z], name });
  const h = part(g, SPH, { pal, tone: 'mid', pos: [at.x, at.y + 1.42 * s, at.z], name }); h.scale.setScalar(0.27 * s);
}
function tree(g, at, name, s = 1, pal = 'paper') {
  const a = part(g, cyl(0.07 * s, 0.4 * s, 8), { pal: 'dark', tone: 'mid', pos: [at.x, at.y + 0.2 * s, at.z], name });
  const b = part(g, new THREE.ConeGeometry(0.34 * s, 0.95 * s, 9), { pal, tone: 'mid', pos: [at.x, at.y + 0.85 * s, at.z], name });
  return [a, b];
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };

  // ---------- 1.1 perspectives: a spectrum of environmental value systems ----------
  {
    const x0 = ST.evs, W = 16, X = p => x0 - W / 2 + p * W;
    const sp = asm('spectrum', root, { title: "세계관의 스펙트럼", sub: "자연이 먼저인 생태 중심에서 기술이 먼저인 기술 중심까지" });
    M.BANDS.forEach(([n, a, b], i) => part(sp, box((b - a) * W - 0.06, 0.3, 2, 0.04), { pal: ['paper', 'base', 'dark'][i], tone: 'mid', pos: [X((a + b) / 2), 0.15, 0], name: n[0].toUpperCase() + n.slice(1) }));
    // a tree at the ecocentric end, a factory at the technocentric end
    tree(sp, V(X(0) - 0.9, 0, -0.4), "자연 그 자체를 위하여", 2.2);
    part(sp, box(1.4, 1.3, 1.2, 0.04), { pal: 'dark', tone: 'mid', pos: [X(1) + 1.1, 0.65, -0.4], name: "산업과 기술" });
    part(sp, cyl(0.16, 1.4, 12), { pal: 'dark', tone: 'lo', pos: [X(1) + 1.5, 2, -0.4], name: "산업과 기술" });
    labels.push(...M.BANDS.map(([n, a, b]) => mark(n, () => V(X((a + b) / 2), -0.5, 1.1), 'tick')));
    for (const e of M.EVS) {
      const g = asm(e.key, root, { title: e.name, sub: e.view });
      person(g, V(X(e.pos), 0.3, 0), e.name, 'paper', 1.25);
      labels.push(mark(e.name, () => V(X(e.pos), 2.75, 0), 'mark'));
    }
    const pg = asm('pointer', root, { title: "한 사람의 가치 체계", sub: "문화, 종교, 교육, 경제, 경험으로 형성되며 움직일 수 있음" });
    const tipC = mover(pg, new THREE.ConeGeometry(0.28, 0.6, 18).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "가치 체계" });
    const halo = mover(pg, new THREE.TorusGeometry(0.75, 0.06, 8, 40).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "가장 가까운 세계관" });
    labels.push(live(() => V(X(M.evsAt(M.U(now, 'evs'))), 4.4, 0), () => M.bandAt(M.evsAt(M.U(now, 'evs'))), "vec red"));
    ups.push(s => {
      const p = M.evsAt(M.U(s, 'evs')), n = M.nearestEvs(p);
      tipC.position.set(X(p), 3.6, 0);
      halo.position.set(X(n.pos), 0.34, 0);
    });
  }

  // ---------- 1.2 open, closed and isolated systems ----------
  {
    const x0 = ST.kinds;
    M.KINDS.forEach((kd, i) => {
      const cx = x0 + (i - 1) * 7.2, g = asm(kd.key, root, { title: kd.name, sub: `${kd.energy ? 'energy' : "에너지 없음"}과(와) ${kd.matter ? 'matter' : "물질 없음"}이(가) 경계를 넘음: ${kd.eg}` });
      walls(g, 4.4, 3.2, 3, V(cx, 2, 0), `${kd.name} boundary`);
      part(g, box(5.4, 0.16, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [cx, 0.3, 0], name: "땅" });
      const ride = [];
      const across = y => path([V(cx - 3.8, y, 0), V(cx, y + 0.25, 0), V(cx + 3.8, y, 0)]);
      const inside = y => path([V(cx - 1.4, y, 0.6), V(cx, y + 0.5, -0.6), V(cx + 1.4, y, 0.6), V(cx, y - 0.5, 0.9)], true);
      if (kd.energy) { const cv = across(2.8); tube(g, cv, "들어가고 나가는 에너지"); ride.push(riders(g, cv, 5, { pal: 'red', r: 0.13, name: "에너지" })); }
      else { const cv = inside(2.6); ride.push(riders(g, cv, 3, { pal: 'red', r: 0.13, name: "안에 머무는 에너지", closed: true })); }
      if (kd.matter) { const cv = across(1.2); tube(g, cv, "출입하는 물질"); ride.push(riders(g, cv, 5, { pal: 'blue', r: 0.15, name: "물질" })); }
      else { const cv = inside(1.3); tube(g, cv, "안에서 순환하는 물질", { closed: true }); ride.push(riders(g, cv, 4, { pal: 'blue', r: 0.15, name: "안에서 순환하는 물질", closed: true })); }
      labels.push(mark(kd.name.replace(' system', ''), () => V(cx, 4.1, 0), 'mark'));
      ups.push(s => { const u = M.U(s, 'kinds'); ride.forEach(f => f(frac1(u * 3))); });
    });
  }

  // ---------- 1.2 storages and flows: a lake's water budget ----------
  {
    const x0 = ST.flows, L = M.LAKE, base = 0.6, Hmax = 3.2;
    const lk = asm('lake', root, { title: "호수: 저장고", sub: `물 약 ${M.k(L.V)}천 m³` });
    walls(lk, 6, Hmax, 3, V(x0, base + Hmax / 2, 0), "호수 분지", 0.06);
    part(lk, box(7, 0.3, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [x0, base - 0.15, 0], name: "호수 바닥" });
    const water = mover(lk, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', tone: 'mid', name: "저장된 물", mat: ghost('blue', 0.55) });
    const level = s => 1.9 + 0.9 * (M.storeAt(M.U(s, 'flows')) - L.V) / L.swing;
    const rv = asm('river', root, { title: "들어오는 강: 이동", sub: `하루 ${L.river}천 m³: 물은 움직이지만 액체 상태를 유지함` });
    const cIn = path([V(x0 - 7, 3.4, 0), V(x0 - 4.8, 3.2, 0), V(x0 - 3.2, 2.4, 0), V(x0 - 2.2, 1.8, 0)]);
    tube(rv, cIn, "하천 유로", { r: 0.18, pal: 'base', tone: 'mid' });
    const inR = riders(rv, cIn, 6, { pal: 'blue', name: "강물" });
    const ou = asm('outflow', root, { title: "유출: 이동", sub: `하루 ${L.outflow}천 m³가 배수 하천으로 빠져나감` });
    const cOut = path([V(x0 + 2.2, 1.2, 0), V(x0 + 3.4, 1.0, 0), V(x0 + 5, 0.7, 0), V(x0 + 7, 0.6, 0)]);
    tube(ou, cOut, "유출 하천", { r: 0.18, pal: 'base', tone: 'mid' });
    const outR = riders(ou, cOut, 5, { pal: 'blue', name: "흘러나가는 물" });
    const rn = asm('rain', root, { title: "비: 투입", sub: `하루 평균 ${L.rain}천 m³, 우기에는 더 많음` });
    const cloud = [[-1.2, 0], [0, 0.3], [1.1, 0.05], [0.4, -0.1]].map(([dx, dy]) => { const m = part(rn, SPH, { pal: 'paper', tone: 'mid', pos: [x0 - 1 + dx, 6.6 + dy, 0], name: "구름" }); m.scale.set(0.9, 0.55, 0.7); return m; });
    const drops = Array.from({ length: 10 }, (_, i) => mover(rn, new THREE.SphereGeometry(0.07, 8, 6), { pal: 'blue', tone: 'hi', name: "비" }));
    const ev = asm('evap', root, { title: "증발: 변환", sub: `하루 ${L.evap}천 m³가 액체에서 수증기가 되어 기체로 떠남` });
    const vap = Array.from({ length: 8 }, () => mover(ev, SPH, { pal: 'red', tone: 'hi', name: "수증기" }));
    labels.push(mark(`강 유입 ${L.river}`, () => V(x0 - 6, 4.1, 0), "vec blue"), mark(`outflow ${L.outflow}`, () => V(x0 + 5.6, 1.5, 0), "vec blue"),
      mark(`evaporation ${L.evap}`, () => V(x0 + 2.4, 6.4, 0), "vec red"), live(() => V(x0 - 1, 7.5, 0), () => `rain ${M.f(M.rainAt(M.U(now, 'flows')), 1)}`, "vec blue"),
      live(() => V(x0 - 3.9, 0.2, 1.6), () => `${M.k(M.storeAt(M.U(now, 'flows')))}천 m³`, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'flows'), h = level(s);
      water.scale.set(5.9, h, 2.9); water.position.set(x0, base + h / 2, 0);
      inR(frac1(u * 4)); outR(frac1(u * 4));
      const r = M.rainAt(u) / (L.rain + L.amp);
      drops.forEach((m, i) => { const v = frac1(u * 6 + i * 0.37), y = 6.2 - v * (6.2 - base - h); m.position.set(x0 - 2.6 + (i * 0.63) % 3.2, y, ((i * 0.41) % 1.6) - 0.8); m.visible = i < Math.round(10 * r); });
      vap.forEach((m, i) => { const v = frac1(u * 4 + i / 8); m.position.set(x0 + 0.6 + (i % 4) * 0.5 + 0.3 * Math.sin(TAU * v), base + h + v * 3.6, (i % 3 - 1) * 0.6); m.scale.setScalar(0.11 * ends(v)); });
    });
  }

  // ---------- 1.2 feedback: a ball in a bowl (negative) and a ball on a hill (positive) ----------
  {
    const x0 = ST.feedback, a = 0.32, xb = x0 - 3.6, xh = x0 + 3.6, R = 0.34;
    const bowlPts = [], hillPts = [];
    for (let i = 0; i <= 40; i++) { const x = -2.6 + 5.2 * i / 40; bowlPts.push([x, 0.6 + a * x * x]); hillPts.push([x, 2.8 - a * x * x]); }
    const bw = asm('bowl', root, { title: "음성 피드백", sub: "변화가 그것을 되돌리는 반응을 일으킴: 시스템이 설정점으로 돌아옴(안정)" });
    part(bw, profile([[-2.6, 0], ...bowlPts, [2.6, 0]], 1.4), { pal: 'paper', tone: 'mid', pos: [xb, 0, 0], name: "골짜기" });
    const bball = mover(bw, SPH, { pal: 'blue', tone: 'hi', name: "계" }); bball.scale.setScalar(R);
    const hl = asm('hill', root, { title: "양성 피드백", sub: "변화가 그것을 더하는 반응을 일으킴: 시스템이 있던 곳에서 달아남(불안정)" });
    part(hl, profile([[-2.6, 0], ...hillPts, [2.6, 0]], 1.4), { pal: 'paper', tone: 'mid', pos: [xh, 0, 0], name: "언덕 꼭대기" });
    const hball = mover(hl, SPH, { pal: 'red', tone: 'hi', name: "계" }); hball.scale.setScalar(R);
    const series = (g, n) => M.loopSeries(g).slice(0, n + 1).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(' → ');
    labels.push(live(() => V(xb, 4.4, 0), () => series(M.LOOP.neg, M.loopAt(M.U(now, 'feedback'))), "vec blue"),
      live(() => V(xh, 4.4, 0), () => series(M.LOOP.pos, M.loopAt(M.U(now, 'feedback'))), "vec red"),
      mark("음성: 기준점으로 돌아갑니다", () => V(xb, -0.5, 1), 'tick'), mark("양성: 점점 더 빠르게 멀어집니다", () => V(xh, -0.5, 1), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'feedback'), x1 = M.bowlX(u), x2 = Math.min(M.hillX(u), 2.5);
      const n1 = V(-2 * a * x1, 1, 0).normalize(), n2 = V(2 * a * x2, 1, 0).normalize();
      bball.position.set(xb + x1, 0.6 + a * x1 * x1, 0).addScaledVector(n1, R);
      hball.position.set(xh + x2, 2.8 - a * x2 * x2, 0).addScaledVector(n2, R);
      hball.scale.setScalar(R * Math.min(1, (1 - u) * 12));
    });
  }

  // ---------- 1.2 tipping points: a lake with two stable states ----------
  {
    const x0 = ST.tip, B = graphBoard(root, { at: [x0 - 1.8, 1.8, 0], x: [-1.8, 1.8], y: [-1, 2.2], unit: [2, 1.4], grid: [0, 0], ticks: [10, 10], axes: false });
    const lg = asm('landscape', root, { title: "안정성 지형", sub: "각 계곡이 안정한 상태이며 바닥의 공은 그곳에 머무릅니다. 부하가 땅을 기울입니다." });
    const lc = liveCurve(B, lg, { r: 0.05, pal: 'ink', name: "경관" });
    const bl = asm('ball', root, { title: "호수의 상태", sub: "왼쪽 계곡에서는 맑고, 오른쪽 계곡에서는 탁함" });
    const ball = mover(bl, SPH, { pal: 'red', tone: 'hi', name: "호수의 상태" }); ball.scale.setScalar(0.24);
    const pd = asm('pond', root, { title: "호수", sub: "뿌리내린 식물로 맑은 물, 또는 조류로 푸르고 흐림" });
    const xp = x0 + 4.4;
    const clear = mover(pd, cyl(1.6, 0.2, 40), { pal: 'blue', tone: 'mid', name: "맑은 물" }), murky = mover(pd, cyl(1.6, 0.2, 40), { pal: 'dark', tone: 'mid', name: "조류가 가득한 탁한 물" });
    clear.position.set(xp, 1.2, 0); murky.position.set(xp, 1.2, 0);
    part(pd, cyl(1.8, 0.16, 40), { pal: 'base', tone: 'lo', pos: [xp, 1.02, 0], name: "해안" });
    const plants = [0, 1, 2, 3].map(i => part(pd, cyl(0.04, 0.8, 6), { pal: 'dark', tone: 'mid', pos: [xp - 0.7 + i * 0.45, 1.6, 0.6 - (i % 2) * 0.8], name: "뿌리내린 식물" }));
    const ld = asm('load', root, { title: "영양염 유입량", sub: `호수는 ${M.r0(M.TIP.up)}에서 탁한 상태로 뒤집히지만, ${M.r0(M.TIP.down)} 아래로 내려가야만 다시 되돌아옴` });
    const X = L => x0 - 5.4 + 7.2 * L / 100, yL = -0.5;
    part(ld, box(7.4, 0.12, 0.5, 0.03), { pal: 'base', tone: 'mid', pos: [x0 - 1.8, yL, 0], name: "유입량 눈금, 0에서 100까지" });
    for (const L of [M.TIP.down, M.TIP.up]) part(ld, box(0.06, 0.5, 0.55), { pal: 'ink', tone: 'mid', pos: [X(L), yL + 0.2, 0], name: "임계점" });
    const slider = mover(ld, box(0.3, 0.42, 0.6, 0.05), { pal: 'red', tone: 'hi', name: "현재 유입량" });
    labels.push(mark('clear', () => B.P(-1, -0.95, 0.2), 'tick'), mark('turbid', () => B.P(1, -0.95, 0.2), 'tick'),
      mark("임계점", () => V(x0 - 1.8, yL - 0.55, 0.3), 'tick'),
      live(() => V(X(M.loadOf(M.pAt(M.U(now, 'tip')))), yL + 0.65, 0.3), () => `load ${M.r0(M.loadOf(M.pAt(M.U(now, 'tip'))))}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'tip'), b = M.ballAt(u);
      lc.set(x => M.land(x, b.p), -1.8, 1.8);
      ball.position.copy(B.P(b.x, M.land(b.x, b.p), 0.1)).add(V(0, 0.3, 0));
      clear.visible = !b.turbid; murky.visible = b.turbid;
      plants.forEach(m => { m.visible = !b.turbid; });
      slider.position.set(X(M.loadOf(b.p)), yL + 0.12, 0);
    });
  }

  // ---------- 1.2 models: a logistic model against counts ----------
  {
    const x0 = ST.models, D = M.DEER, B = graphBoard(root, { at: [x0 - 2.4, 0.4, 0], x: [0, 16], y: [0, 600], unit: [0.5, 0.009], grid: [2, 100], ticks: [4, 100] });
    const mg = asm('deermodel', root, { title: "모델", sub: `로지스틱 성장: 연 r = ${D.r}, K = 사슴 ${D.K}마리를 향해` });
    curve(B, mg, M.logistic, 0, 16, { pal: 'red', tone: 'mid', r: 0.04, name: "모형 예측" });
    const cur = mover(mg, SPH, { pal: 'red', tone: 'hi', name: "현재의 모형" }); cur.scale.setScalar(0.14);
    const cg = asm('counts', root, { title: "도수", sub: "실제 개체 수는 모형 주위에 흩어져 있음: 어떤 모형도 시스템 그 자체는 아님" });
    const dots = M.COUNTS.map(([t, n]) => { const m = mover(cg, SPH, { pal: 'blue', tone: 'hi', name: `${t}년의 개체 수` }); m.scale.setScalar(0.11); m.position.copy(B.P(t, n, 0.08)); return m; });
    // the model as a box diagram: births in, deaths out, one storage
    const bx = asm('boxmodel', root, { title: "도표로 나타낸 시스템", sub: "입력(출생)과 출력(사망)이 있는 사슴의 저장고: 같은 시스템을 상자와 화살표로" });
    const xs = x0 - 6.2;
    part(bx, box(2, 1.4, 1, 0.06), { pal: 'paper', tone: 'mid', pos: [xs, 3.2, 0], name: "사슴(저장고)" });
    const aIn = arrow(bx, 'dark', { name: "출생(투입)" }), aOut = arrow(bx, 'dark', { name: "사망(산출)" });
    setArrow(aIn, V(xs, 5.6, 0), V(0, -1.5, 0)); setArrow(aOut, V(xs, 2.4, 0), V(0, -1.5, 0));
    labels.push(...B.tickLabels({ xName: 'year', yName: 'deer' }), mark('deer', () => V(xs, 3.2, 0.7), 'tick'), mark('births', () => V(xs + 0.9, 5.2, 0), 'tick'), mark('deaths', () => V(xs + 0.9, 1.4, 0), 'tick'),
      live(() => B.P(M.yearAt(M.U(now, 'models')), M.logistic(M.yearAt(M.U(now, 'models'))), 0.1).add(V(0.2, 0.5, 0)), () => `model ${M.r0(M.logistic(M.yearAt(M.U(now, 'models'))))}`, "vec red"));
    ups.push(s => {
      const t = M.yearAt(M.U(s, 'models'));
      cur.position.copy(B.P(t, M.logistic(t), 0.1));
      dots.forEach((m, i) => { m.visible = i <= t + 1e-6; });
    });
  }

  // ---------- 1.3 natural capital and income: a forest harvested at, and above, its growth ----------
  {
    const x0 = ST.capital, F = M.FOREST, n = Math.round(F.S0 / F.per), cols = 8;
    const plot = (cx, key, title, sub, h) => {
      const g = asm(key, root, { title, sub });
      part(g, box(5.4, 0.2, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [cx, 0.1, 0], name: "숲 바닥" });
      const trees = [], stumps = [];
      for (let i = 0; i < n; i++) {
        const at = V(cx - 2.3 + (i % cols) * 0.66, 0.2, -1.3 + Math.floor(i / cols) * 0.65);
        trees.push(tree(g, at, "서 있는 목재(자연 자본)", 0.78));
        const st = mover(g, cyl(0.1, 0.16, 10), { pal: 'red', tone: 'hi', name: "소득을 넘어서 벌목" }); st.position.set(at.x, 0.28, at.z); st.visible = false; stumps.push(st);
      }
      ups.push(s => {
        const t = M.forestYear(M.U(s, 'capital')), left = Math.round(Math.min(M.stockAt(h, t), F.S0) / F.per);
        trees.forEach((tr, i) => { const on = i < left; tr.forEach(m => { m.visible = on; }); stumps[i].visible = !on; });
      });
      labels.push(live(() => V(cx, 2.4, 0), () => `${M.k(M.stockAt(h, M.forestYear(M.U(now, 'capital'))))} m³`, h > F.income ? "vec red" : "vec blue"),
        mark(`연 ${h} m³ 벌채`, () => V(cx, -0.5, 1.9), 'tick'));
    };
    plot(x0 - 3.2, 'kept', `연 ${F.low} m³ 벌채`, `자연 소득(${M.k(F.S0)} m³의 ${F.g * 100}% 성장)과 같음: 자본이 유지됨`, F.low);
    plot(x0 + 3.2, 'over', `연 ${F.high} m³ 벌채`, `소득보다 많음: 자본 자체를 쓰며, ${F.years}년 뒤 ${M.k(F.end)} m³가 남음`, F.high);
  }

  // ---------- 1.3 three pillars, and the seventeen goals ----------
  {
    const x0 = ST.pillars, H = 3, xs = [-2.4, 0, 2.4];
    const keys = ['penv', 'psoc', 'pecon'], cols = M.PILLARS.map(([n, d], i) => {
      const g = asm(keys[i], root, { title: `${n} 기둥`, sub: d });
      part(g, box(1.4, 0.3, 1.4, 0.04), { pal: 'base', tone: 'mid', pos: [x0 + xs[i], 0.15, 0], name: "염기" });
      const c = mover(g, cyl(0.42, 1, 24), { pal: i === 0 ? 'red' : 'paper', tone: 'mid', name: `${n[0].toUpperCase() + n.slice(1)} 기둥` });
      labels.push(mark(n, () => V(x0 + xs[i], -0.4, 1), 'tick'));
      return c;
    });
    const rf = asm('roof', root, { title: "지속 가능성", sub: "셋이 모두 떠받치고 있음: 하나를 약하게 하면 기움" });
    const roof = mover(rf, box(6.6, 0.32, 1.8, 0.05), { pal: 'dark', tone: 'mid', name: "지속 가능한 발전" });
    const sg = asm('sdgs', root, { title: "지속가능발전목표", sub: "2015년에 유엔이 2030년을 위해 합의한 17개 목표와 169개 세부 목표" });
    const tiles = M.SDGS.map((n, i) => mover(sg, box(0.36, 0.36, 0.1, 0.03), { pal: 'paper', tone: 'mid', name: `목표 ${i + 1}: ${n}` }));
    const lit = mover(sg, box(0.4, 0.4, 0.12, 0.03), { pal: 'red', tone: 'hi', name: "목표" });
    labels.push(live(() => V(x0, -1.9, 0.5), () => { const i = M.sdgAt(M.U(now, 'pillars')); return `목표 ${i + 1}: ${M.SDGS[i]}`; }, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'pillars'), he = H * M.pillarAt(u), hs = [he, H, H];
      cols.forEach((c, i) => { c.scale.set(1, hs[i], 1); c.position.set(x0 + xs[i], 0.3 + hs[i] / 2, 0); });
      const ang = Math.atan2(H - he, 4.8);
      roof.rotation.z = ang; roof.position.set(x0, 0.3 + H + 0.16 - Math.tan(ang) * 2.4, 0);
      tiles.forEach((t, i) => t.position.set(x0 - 4.0 + i * 0.5, -1.2, 0.4));
      const k = M.sdgAt(u); lit.position.set(x0 - 4.0 + k * 0.5, -1.0, 0.5);
    });
  }

  // ---------- 1.3 ecological footprint against biocapacity ----------
  {
    const x0 = ST.footprint, S = 0.75, L = M.LAND, w = 1.6;
    const fg = asm('foot', root, { title: "생태 발자국", sub: `1인당 ${M.f(L.per, 1)} gha: 각 사람이 쓰는 것을 공급하고 폐기물을 흡수하는 데 필요한 면적` });
    let y = 0.2;
    const blocks = L.parts.map(([n, v], i) => { const m = mover(fg, box(w, 1, w, 0.03), { pal: i === 0 ? 'red' : ['paper', 'base'][i % 2], tone: 'mid', name: `${n[0].toUpperCase() + n.slice(1)}: ${M.f(v, 1)} gha` }); const y0 = y; y += v * S; return [m, y0, v]; });
    const bg = asm('biocap', root, { title: "생물 수용력", sub: `1인당 ${M.f(L.bio, 1)} gha: 그 나라의 땅과 물이 재생할 수 있는 것` });
    const bio = part(bg, box(w, L.bio * S, w, 0.03), { pal: 'blue', tone: 'mid', pos: [x0 + 0.2, 0.2 + L.bio * S / 2, 0], name: "생물 수용력" });
    part(fg, box(6.4, 0.2, 2.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 0.8, 0.1, 0], name: "땅" });
    const eg = asm('earths', root, { title: "필요한 지구 수", sub: `모두가 이렇게 산다면 지구 ${M.f(L.earths, 2)}개. 세계 전체는 ${M.f(M.WORLD.earths, 1)}을(를) 씀` });
    const ne = Math.floor(L.earths);
    for (let i = 0; i <= ne; i++) {
      const share = i < ne ? 1 : L.earths - ne;
      part(eg, new THREE.SphereGeometry(0.62 * Math.cbrt(share), 24, 16), { pal: 'paper', tone: 'mid', pos: [x0 + 3.2 + (i % 2) * 1.4, 1 + Math.floor(i / 2) * 1.4, 0], name: i < ne ? "지구 한 개" : `지구의 삼분의 일` });
    }
    labels.push(...L.parts.filter(([, v]) => v >= 1).map(([n, v], i) => mark(`${n} ${M.f(v, 1)}`, () => V(x0 - 3.7, blocks[i][1] + v * S / 2, 0), i === 0 ? "vec red" : 'tick')),
      mark(`나머지 ${M.f(L.parts.filter(([, v]) => v < 1).reduce((a, [, v]) => a + v, 0), 1)}`, () => V(x0 - 3.7, 0.2 + (L.per + 4.2) / 2 * S, 0), 'tick'),
      mark(`지구 ${M.f(L.earths, 2)}개`, () => V(x0 + 3.9, 3.3, 0), 'mark'), mark(`biocapacity ${M.f(L.bio, 1)}`, () => V(x0 + 0.2, 0.2 + L.bio * S + 0.4, 0), "vec blue"),
      mark(`1인당 부족 ${M.f(L.deficit, 1)} gha`, () => V(x0 - 0.8, 0.2 + L.per * S + 0.55, 0), 'mark'));
    ups.push(s => {
      const k = M.stackAt(M.U(s, 'footprint'));
      blocks.forEach(([m, y0, v], i) => { const t = Math.min(Math.max(k - i, 0), 1); m.visible = t > 0.01; m.scale.set(1, Math.max(v * S * t, 0.001), 1); m.position.set(x0 - 1.8, y0 + v * S * t / 2, 0); });
    });
    void bio;
  }

  // ---------- 1.3 planetary boundaries ----------
  {
    const x0 = ST.bounds, R = 1.5, n = M.BOUNDS.length, gap = 0.05, c = V(x0, 4.2, 0);
    const bg = asm('bounds', root, { title: "아홉 가지 지구 한계", sub: `2023년 평가에서 아홉 개 중 ${M.CROSSED}개가 넘음(도식적으로 그림)` });
    const sg = asm('safe', root, { title: "안전한 활동 공간", sub: "경계 안쪽: 사회가 자라난 지난 10,000년의 조건" });
    const disc = part(sg, cyl(R, 0.06, 64), { pal: 'base', tone: 'mid', pos: c.toArray(), rot: [Math.PI / 2, 0, 0], name: "안전한 활동 공간" });
    part(sg, new THREE.TorusGeometry(R, 0.045, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "경계" });
    const wedges = M.BOUNDS.map(([name, v], i) => {
      const a0 = Math.PI / 2 - (i + 1) * TAU / n + gap, len = TAU / n - 2 * gap;
      const m = mover(bg, new THREE.CylinderGeometry(1, 1, 0.12, 16, 1, false, a0 + Math.PI / 2, len).rotateX(Math.PI / 2), { pal: v > 1 ? 'red' : 'paper', tone: 'mid', name });
      return [m, v, (a0 + len / 2)];
    });
    // CylinderGeometry measures its angle from +z toward +x; turned into the xy plane, angle θ there points along (sin θ, cos θ)
    labels.push(...wedges.map(([, v, a], i) => { const th = a + Math.PI / 2; return mark(M.BOUNDS[i][0], () => c.clone().add(V(Math.sin(th), -Math.cos(th), 0).multiplyScalar(R * Math.max(v, 1) + 0.9)), v > 1 ? "vec red" : 'tick'); }));
    void disc;
    ups.push(s => {
      const u = M.U(s, 'bounds'), g = 1, lit = M.boundAt(u);
      wedges.forEach(([m, v], i) => { const r = R * v * g; m.scale.set(r, r, 1); m.position.set(c.x, c.y, i === lit ? 0.35 : 0.12); });
    });
  }

  // ---------- 1.3 doughnut economics ----------
  {
    const x0 = ST.doughnut, c = V(x0, 4.4, 0), Ri = 2.0, Ro = 3.3, ns = M.SOCIAL.length, ne = M.ECOLOGICAL.length;
    const sp = asm('space', root, { title: "안전하고 정의로운 공간", sub: "두 고리 사이: 모든 필요가 충족되고 어떤 한계도 넘지 않음" });
    part(sp, ring(Ri, Ro, 0.14), { pal: 'base', tone: 'mid', pos: c.toArray(), name: "인류를 위한 안전하고 정의로운 공간" });
    const fd = asm('foundation', root, { title: "사회적 기초", sub: "아무도 모자라서는 안 되는 필요 12가지: 식량, 건강, 교육, 물, 에너지, 발언권 …" });
    part(fd, new THREE.TorusGeometry(Ri, 0.06, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "사회적 기초" });
    const cl = asm('ceiling', root, { title: "생태적 한계", sub: "바깥쪽 한계로서의 아홉 개 지구 경계" });
    part(cl, new THREE.TorusGeometry(Ro, 0.06, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "생태적 한계" });
    const sh = asm('short', root, { title: "부족액", sub: "아직 모두에게 충족되지 않은 필요: 기초 안쪽" });
    const ov = asm('overshoot', root, { title: "과잉", sub: "이미 넘어선 한계: 천장 너머" });
    const wedge = [];
    M.SOCIAL.forEach((n, i) => { const a0 = Math.PI / 2 - (i + 1) * TAU / ns + 0.03, a1 = a0 + TAU / ns - 0.06; const m = mover(sh, sector(Ri * (1 - M.SHORT[i]), Ri - 0.02, a0, a1, 0.18), { pal: 'blue', tone: 'mid', name: `부족: ${n}` }); wedge.push([m, n, (a0 + a1) / 2, Ri * (1 - M.SHORT[i]) - 0.45]); });
    M.ECOLOGICAL.forEach((n, i) => { const a0 = Math.PI / 2 - (i + 1) * TAU / ne + 0.03, a1 = a0 + TAU / ne - 0.06, o = M.OVER[i]; const m = mover(ov, sector(Ro + 0.02, Ro + 0.02 + Math.max(o, 0.02) * 1.3, a0, a1, 0.18), { pal: o > 0 ? 'red' : 'paper', tone: 'mid', name: `초과: ${n}` }); wedge.push([m, n, (a0 + a1) / 2, Ro + 0.02 + o * 1.3 + 0.55]); });
    labels.push(mark("사회적 기초", () => c.clone().add(V(0, 0.25, 0.3)), 'tick'), mark("안전하고 정의로운 공간", () => c.clone().add(V(0, -(Ri + Ro) / 2, 0.3)), 'tick'),
      live(() => { const [, , a, r] = wedge[M.ringAt(M.U(now, 'doughnut'))]; return c.clone().add(V(Math.cos(a) * r, Math.sin(a) * r, 0.4)); }, () => wedge[M.ringAt(M.U(now, 'doughnut'))][1], "vec red"));
    ups.push(s => {
      const u = M.U(s, 'doughnut'), lit = M.ringAt(u), g = 0.4 + 0.6 * M.growAt(u);
      wedge.forEach(([m], i) => { m.position.set(c.x, c.y, i === lit ? 0.3 : 0.02); m.scale.set(1, 1, i === lit ? 1.6 : g); });
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
