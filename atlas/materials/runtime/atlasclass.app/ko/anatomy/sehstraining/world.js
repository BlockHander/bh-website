// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Bodies and hearts as paper solids (../body.js); plans, zones and seasons on graph paper (../kit.js).
// Colour code: red is what the page is about (the component or method named, performance, the target zone, the
// harder plan, intensity, the running total, the trained heart's beat); blue the second thing (health-related
// components, training sessions, volume, daily minutes, blood ejected). Every loop divides its scene's run.
import * as THREE from 'three';
import { part, cyl, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region, bars } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, swarm, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { components: 0, overload: 40, fitt: 80, zones: 120, methods: 160, circuit: 200, period: 240, warm: 280, benefits: 320, heart: 360, groups: 400 };

const TAU = 2 * Math.PI;
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const free = m => { m.userData.home = null; return m; };
const SHORT = { cardio: "심폐", strength: "근력", mendure: "근지구력", flex: "유연성", bodycomp: "신체 조성", agility: "민첩성", balance: "저울", coord: "대등 관계", power: "전력", reaction: "반응 시간", speed: "속력" };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red'), BLUE = shadeMat('blue');

  // ---------- opener: the eleven components of fitness as a profile of columns ----------
  {
    const X = ST.components, SP = 1.6, K = 0.7, at = i => X - SP * 5 + SP * i + (i >= 5 ? 0.8 : 0) - 0.4, lists = [], cols = [];
    M.COMPONENTS.forEach((c, i) => {
      const g = asm(c.key, root, { title: c.name, sub: `${c.kind} 관련: ${c.is}` });
      const h = c.score * K, m = free(slab(g, 1.1, 1, 1.1, [at(i), h / 2, 0], { pal: c.kind === 'health' ? 'blue' : 'paper', name: c.name }));
      m.scale.y = h; cols.push({ m, h }); lists.push(meshes(g));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.COMPONENTS.map((c, i) => mark(SHORT[c.key], () => V(at(i), i % 2 ? -1.7 : -0.8, 0.8), 'tick')),
      mark('health-related', () => V(at(2), 8.2, 0), "vec blue"), mark('skill-related', () => V(at(8), 8.2, 0), 'mark'),
      live(() => V(at(k), cols[k].h + 1.0, 0), () => `${M.COMPONENTS[k].name.toLowerCase()} ${M.COMPONENTS[k].score}/10`, "vec red"),
      mark("가상의 미드필더의 프로필", () => V(X, 9.4, 0), 'board'));
    ups.push(s => {
      const cy = M.cycle(s, 'components', M.COMPONENTS.length); k = cy.k; light(k);
      cols.forEach(({ m, h }, i) => { const g = i === k ? 1 + 0.05 * Math.sin(Math.PI * cy.u) : 1; m.scale.y = h * g; m.position.y = h * g / 2; });
    });
  }

  // ---------- overload, progression, recovery and reversibility: performance over 26 days (illustrative) ----------
  {
    const X = ST.overload;
    const B = graphBoard(root, { at: [X - 8, -0.8 * 12, 0], x: [0, M.DAYS], y: [0.8, 1.4], unit: [0.6, 12], grid: [2, 0.1], ticks: [4, 0.2] });
    const sg = asm('sessions', root, { title: "훈련 세션", sub: "이틀마다, 매번 조금씩 더 힘들게(점진적 과부하)" });
    M.SESSIONS.forEach(({ d, w }) => setRod(rod(sg, { pal: 'blue', r: 0.09, name: "훈련 세션" }), B.P(d, 0.8, 0.05), B.P(d, 0.8 + 0.06 * w, 0.05)));
    region(B, sg, { pal: 'blue', opacity: 0.1 }).set(() => 0.8, () => 1.4, 0, M.STOP);
    const bl = asm('baseline', root, { title: "처음의 체력", sub: "훈련을 시작하기 전의 수준" });
    curve(B, bl, () => 1, 0, M.DAYS, { pal: 'dark', r: 0.03, tone: 'mid', name: "처음 수준" });
    const pf = asm('perf', root, { title: "성능", sub: "얻은 체력에서 피로를 뺀 값: 세션마다 떨어졌다가 이전 수준보다 높게 반등함" });
    const cv = liveCurve(B, pf, { pal: 'red', r: 0.06, name: "성능", n: 260 }), hd = free(dot(pf, { r: 0.17, pal: 'red', name: "현재" }));
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'days', yName: "경기력(시작 때의 배수)" }), mark('illustrative', () => B.P(M.DAYS, 1.4).add(V(-1, 0.4, 0)), 'tick'),
      mark("훈련: 과부하와 점진", () => B.P(7, 1.36, 0.1), "vec blue"), mark("훈련 중단: 가역성", () => B.P(20.5, 1.36, 0.1), 'tick'),
      live(() => B.P(t, M.perfAt(t), 0.1).add(V(0.4, 0.8, 0)), () => `${M.f(t, 1)}일째: ${M.f(M.perfAt(t), 2)}`, "vec red"));
    ups.push(s => {
      t = M.DAYS * 0.999 * smooth(0.02, 0.88, M.U(s, 'overload'));
      cv.visible = t > 0.05; if (cv.visible) cv.set(M.perfAt, 0, t); putAt(B, hd, t, M.perfAt(t), 0.1);
    });
  }

  // ---------- FITT: one week's plan, then the plan eight weeks later ----------
  {
    const X = ST.fitt, SP = 2.3, K = 0.12;
    const wk = asm('week', root, { title: "훈련 주간", sub: "기둥 하나가 세션 하나: 높이는 분 단위의 시간" });
    slab(wk, SP * 7 + 0.6, 0.2, 2.4, [X, -0.1, 0], { pal: 'base', name: "한 주", tone: 'lo' });
    const pl = asm('plan', root, { title: "세션", sub: "파란색: 60–70% HRmax, 빨간색: 70–80% HRmax" });
    const cols = M.WEEK.map((_, i) => free(slab(pl, 1.5, 1, 1.5, [X - SP * 3 + SP * i, 0, 0], { pal: 'blue', name: "세션" })));
    const mats = cols.map(m => m.material);
    let m = 0;
    const plan = () => m < 0.5 ? M.PLAN_A : M.PLAN_B;
    labels.push(...M.WEEK.map((d, i) => mark(d, () => V(X - SP * 3 + SP * i, -0.9, 1.4), 'tick')),
      live(() => V(X, 7.6, 0), () => `${plan().name}: F 주 ${M.sessions(plan())}회 · I 최대 심박수의 ${plan().hr[0]}–${plan().hr[1]}% · T ${plan().min}분`, 'board'),
      live(() => V(X, 6.7, 0), () => `type: ${plan().type}`, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'fitt'); m = smooth(0.42, 0.56, u) * (1 - smooth(0.9, 0.99, u));
      cols.forEach((c, i) => {
        const h = lerp(M.PLAN_A.days[i] * M.PLAN_A.min, M.PLAN_B.days[i] * M.PLAN_B.min, m) * K;
        c.visible = h > 0.05; c.scale.y = Math.max(h, 0.01); c.position.y = h / 2; c.material = m > 0.5 ? RED : mats[i];
      });
    });
  }

  // ---------- heart-rate zones by the Karvonen method, with a run's heart rate ----------
  {
    const X = ST.zones;
    const B = graphBoard(root, { at: [X - 8, -40 * 0.045, 0], x: [0, M.ZRUN], y: [40, 210], unit: [0.38, 0.045], grid: [5, 10], ticks: [10, 40] });
    const zg = asm('zonesband', root, { title: "심박수 구간", sub: `카보넨 방법: 안정 시 심박수 + % × 심박수 예비량(${M.HRR} bpm)` });
    M.ZONES.forEach((z, i) => region(B, zg, { pal: 'blue', opacity: 0.06 + 0.06 * i }).set(() => M.karvonen(z.p[0]), () => M.karvonen(z.p[1]), 0, M.ZRUN));
    const tz = asm('target', root, { title: "목표 구간", sub: `심박수 예비량의 ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}%: ${Math.round(M.karvonen(M.TARGET[0]))}–${Math.round(M.karvonen(M.TARGET[1]))} bpm` });
    for (const p of M.TARGET) setRod(rod(tz, { pal: 'red', r: 0.06, name: `HRR의 ${100 * p}%` }), B.P(0, M.karvonen(p), 0.05), B.P(M.ZRUN, M.karvonen(p), 0.05));
    const hg = asm('hr', root, { title: "달리기 중의 심박수", sub: "처음에 오르다가 목표 구간 안에서 유지됨(예시)" });
    const cv = liveCurve(B, hg, { pal: 'ink', r: 0.06, name: "심박수" }), hd = free(dot(hg, { r: 0.17, pal: 'ink', name: "현재" }));
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'minutes', yName: "심박수(bpm)" }),
      ...M.ZONES.map(z => mark(`${100 * z.p[0]}–${100 * z.p[1]}%: ${Math.round(M.karvonen(z.p[0]))}–${Math.round(M.karvonen(z.p[1]))}`, () => B.P(M.ZRUN, (M.karvonen(z.p[0]) + M.karvonen(z.p[1])) / 2).add(V(2.0, 0, 0)), 'tick')),
      mark(`HRmax ${M.HR_MAX}`, () => B.P(2, M.HR_MAX, 0.1).add(V(0, 0.3, 0)), 'tick'), mark(`rest ${M.HR_REST}`, () => B.P(2, M.HR_REST, 0.1).add(V(0, -0.3, 0)), 'tick'),
      live(() => B.P(t, M.hrAt(t), 0.1).add(V(0, 0.8, 0)), () => `${Math.round(M.hrAt(t))} bpm`, 'board'));
    ups.push(s => { t = M.ZRUN * 0.999 * smooth(0.02, 0.88, M.U(s, 'zones')); cv.visible = t > 0.05; if (cv.visible) cv.set(M.hrAt, 0, t); putAt(B, hd, t, M.hrAt(t), 0.1); });
  }

  // ---------- training methods: intensity over a session, continuous, interval and fartlek ----------
  {
    const X = ST.methods, lists = [], dots = [], Bs = [];
    M.METHODS.forEach((mt, i) => {
      const B = graphBoard(root, { at: [X - 7.5, 6.4 - 3.2 * i, 0], x: [0, M.MRUN], y: [0, 100], unit: [0.5, 0.022], grid: [5, 25], ticks: [10, 50] });
      const g = asm(mt.key, root, { title: `${mt.name} 훈련`, sub: mt.is });
      curve(B, g, mt.f, 0, M.MRUN, { pal: 'ink', r: 0.05, name: `${mt.name} 훈련`, n: 600 });
      dots.push(free(dot(g, { r: 0.15, pal: 'blue', name: "현재" }))); Bs.push(B); lists.push(meshes(g));
      labels.push(mark(mt.name, () => B.P(0, 50).add(V(-2.2, 0, 0)), 'mark'));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(mark('minutes', () => Bs[2].P(M.MRUN, 0).add(V(0.3, -0.45, 0)), 'axis'), mark("강도(최대치의 %)", () => Bs[0].P(0, 100).add(V(1.6, 0.45, 0)), 'axis'),
      live(() => Bs[k].P(M.MRUN, 100).add(V(0, 0.35, 0)), () => M.METHODS[k].is, "vec red"));
    ups.push(s => {
      k = M.cycle(s, 'methods', 3).k; light(k);
      const t = M.MRUN * frac(M.clk(s, 'methods') / M.RUN.methods);
      M.METHODS.forEach((mt, i) => putAt(Bs[i], dots[i], t, mt.f(t), 0.1));
    });
  }

  // ---------- circuit training: eight stations, an athlete moving round them ----------
  {
    const X = ST.circuit, R = 5.6, N = M.STATIONS.length, lists = [];
    const ang = i => Math.PI / 2 + TAU * i / N, P = i => V(X + R * Math.cos(ang(i)), 0, R * Math.sin(ang(i)));
    const fl = asm('floor', root, { title: "순회로", sub: `스테이션 ${N}개, 운동 ${M.WORK_S} s, 이동 ${M.REST_S} s, ${M.LAPS}바퀴` });
    part(fl, cyl(R + 1.6, 0.16, 64), { pal: 'base', tone: 'lo', name: "체육관 바닥", pos: [X, -0.1, 0] });
    M.STATIONS.forEach((n, i) => { const g = asm(`st${i}`, root, { title: n, sub: `${i + 1}번 스테이션: ${M.WORK_S} s 운동` }); slab(g, 1.8, 0.7, 1.4, P(i).add(V(0, 0.35, 0)).toArray(), { name: n }); lists.push(meshes(g)); });
    const light = lighter(lists, RED);
    const ag = asm('athlete', root, { title: "선수", sub: "스테이션마다 운동하고 곧바로 다음으로 이동함" });
    const tok = free(ball(ag, 0.55, [X, 1.3, 0], { pal: 'blue', tone: 'hi', name: "선수" }));
    let k = 0, work = true;
    labels.push(...M.STATIONS.map((n, i) => mark(n, () => P(i).multiplyScalar(1).add(V((P(i).x - X) * 0.32, 1.4, (P(i).z) * 0.32)), 'tick')),
      live(() => V(X, 3.6, 0), () => work ? `${M.STATIONS[k].toLowerCase()}: ${M.WORK_S} s 운동` : `${M.REST_S} s: 이동`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'circuit', N); k = c.k; light(k);
      const w = M.WORK_S / (M.WORK_S + M.REST_S); work = c.u < w;
      const a = ang(k) + (work ? 0 : smooth(w, 1, c.u) * TAU / N), r = R - 1.4;
      tok.position.set(X + r * Math.cos(a), 1.0 + (work ? 0.35 * Math.abs(Math.sin(4 * Math.PI * c.u / w)) : 0), r * Math.sin(a));
    });
  }

  // ---------- periodization: volume and intensity over a season (illustrative) ----------
  {
    const X = ST.period;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.WEEKS], y: [0, 1], unit: [0.3, 7], grid: [4, 0.25], ticks: [8, 0.5] });
    const ph = asm('phases', root, { title: "대주기의 단계", sub: "준비, 경쟁, 전환: 각각 몇 주 단위의 메조사이클로 이루어짐" });
    M.PHASES.forEach((p, i) => region(B, ph, { pal: 'blue', opacity: i % 2 ? 0.14 : 0.06 }).set(() => 0, () => 1, p.from, p.to));
    const vg = asm('volume', root, { title: "부피", sub: "훈련의 양: 시간, 킬로미터, 세트" });
    curve(B, vg, M.volAt, 0, M.WEEKS, { pal: 'blue', r: 0.07, name: "부피", n: 400 });
    const ig = asm('intensity', root, { title: "세기", sub: "훈련이 얼마나 힘든가" });
    curve(B, ig, M.intAt, 0, M.WEEKS, { pal: 'red', r: 0.07, name: "세기", n: 400 });
    const cg = asm('thisweek', root, { title: "이번 주", sub: "소주기 하나" });
    const cur = rod(cg, { pal: 'dark', r: 0.04, name: "이번 주" });
    let w = 0;
    labels.push(...B.tickLabels({ xName: "시즌의 주", yName: "상대 부하" }),
      ...M.PHASES.map((p, i) => mark(p.name.replace(' preparation', ' prep.'), () => B.P((p.from + p.to) / 2, 1).add(V(0, i % 2 ? 0.85 : 0.4, 0)), 'tick')),
      mark('volume', () => B.P(4, M.volAt(4), 0.1).add(V(0, 0.5, 0)), "vec blue"), mark('intensity', () => B.P(4, M.intAt(4), 0.1).add(V(0, -0.5, 0)), "vec red"),
      mark('taper', () => B.P(M.PEAK_WEEK, M.volAt(M.PEAK_WEEK), 0.1).add(V(0, -0.6, 0)), 'tick'),
      live(() => B.P(w, 0.08, 0.1).add(V(0.2, 0, 0)), () => `${Math.floor(w) + 1}주째: ${M.phaseAt(w).name.toLowerCase()}`, 'board'));
    ups.push(s => { w = M.WEEKS * 0.999 * M.U(s, 'period'); setRod(cur, B.P(w, 0, 0.06), B.P(w, 1, 0.06)); });
  }

  // ---------- a session's warm-up, main set and cool-down: heart rate (illustrative) ----------
  {
    const X = ST.warm;
    const B = graphBoard(root, { at: [X - 8, -60 * 0.05, 0], x: [0, 60], y: [60, 200], unit: [0.26, 0.05], grid: [5, 10], ticks: [10, 40] });
    const reg = {};
    M.SESSION.forEach((p, i) => { const g = asm(p.key, root, { title: p.name, sub: `${p.from}–${p.to}분` }); region(B, g, { pal: i === 1 ? 'red' : 'blue', opacity: i === 1 ? 0.08 : 0.16 }).set(() => 60, () => 200, p.from, p.to);
      setRod(rod(g, { pal: 'dark', r: 0.03, tone: 'lo', name: p.name }), B.P(p.to, 60, 0.04), B.P(p.to, 200, 0.04)); reg[p.key] = g; });
    const hg = asm('sesshr', root, { title: "심박수", sub: "서서히 올리고, 유지하고, 서서히 내림" });
    const cv = liveCurve(B, hg, { pal: 'ink', r: 0.06, name: "심박수" }), hd = free(dot(hg, { r: 0.17, pal: 'ink', name: "현재" }));
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'minutes', yName: "심박수(bpm)" }), mark('illustrative', () => B.P(60, 200).add(V(-1, 0.4, 0)), 'tick'),
      ...M.SESSION.map(p => mark(p.name.toLowerCase(), () => B.P((p.from + p.to) / 2, 192, 0.1), 'mark')),
      live(() => B.P(t, M.sessHr(t), 0.1).add(V(0, 0.8, 0)), () => `${Math.round(M.sessHr(t))} bpm`, 'board'));
    ups.push(s => { t = 60 * 0.999 * smooth(0.02, 0.88, M.U(s, 'warm')); cv.visible = t > 0.05; if (cv.visible) cv.set(M.sessHr, 0, t); putAt(B, hd, t, M.sessHr(t), 0.1); });
  }

  // ---------- a week of moderate activity adding up toward the WHO guideline ----------
  {
    const X = ST.benefits;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 7], y: [0, 320], unit: [2.2, 0.022], grid: [1, 50], ticks: [1, 100] });
    const dg = asm('daily', root, { title: "하루별 시간(분)", sub: "중간 강도 활동: 빠르게 걷기, 자전거로 등교하기" });
    const br = bars(B, dg, 7, { pal: 'blue', depth: 0.3 });
    const cg = asm('total', root, { title: "누적 합계", sub: "이번 주 지금까지의 분" });
    const cv = liveCurve(B, cg, { pal: 'red', r: 0.07, name: "누적 합계" }), hd = free(dot(cg, { r: 0.18, pal: 'red', name: "현재" }));
    const gg = asm('guide', root, { title: "성인을 위한 WHO 권고 지침", sub: `주당 중간 강도 활동 ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]}분` });
    for (const v of M.WHO.adults.moderate) setRod(rod(gg, { pal: 'dark', r: 0.05, name: `주당 ${v}분` }), B.P(0, v, 0.05), B.P(7, v, 0.05));
    let d = 0;
    labels.push(...B.tickLabels({ xName: "요일", yName: 'minutes', xTicks: false }), ...M.WEEK.map((w, i) => mark(w, () => B.P(i + 0.5, 0).add(V(0, -0.4, 0)), 'tick')),
      ...M.WHO.adults.moderate.map(v => mark(`${v} min`, () => B.P(7, v).add(V(1.0, 0, 0)), 'tick')),
      live(() => B.P(d, M.cumAt(d), 0.1).add(V(0, 0.7, 0)), () => `지금까지 ${Math.round(M.cumAt(d))}분`, "vec red"));
    ups.push(s => {
      d = 7 * 0.999 * smooth(0.03, 0.85, M.U(s, 'benefits'));
      br.set(M.ACTIVE.map((m, i) => [i + 0.15, i + 0.85, m * Math.min(Math.max(d - i, 0), 1)]));
      cv.visible = d > 0.05; if (cv.visible) cv.set(M.cumAt, 0, d); putAt(B, hd, d, M.cumAt(d), 0.1);
    });
  }

  // ---------- the trained heart: fewer, bigger beats for the same cardiac output ----------
  {
    const X = ST.heart, Y = 3.5, H = [], tmp = V();
    M.HEARTS.forEach((h, i) => {
      const cx = X - 5 + 10 * i, r = 1.6 * Math.cbrt(h.sv / M.HEARTS[0].sv);
      const g = asm(h.key, root, { title: `${h.name} 심장`, sub: `분당 ${h.hr}회, 한 번에 ${h.sv} mL` });
      const m = free(ball(g, r, [cx, Y, 0], { pal: i ? 'red' : 'paper', name: `${h.name} 심장`, s: [1, 1.15, 0.9] }));
      stick(g, V(cx + 0.2, Y + r * 0.9, 0), V(cx + 0.4, Y + r + 4.5, 0), 0.4, { pal: 'base', name: "대동맥", r2: 0.32 });
      const bl = swarm(g, TOKEN, 1, { pal: 'blue', tone: 'hi', name: "뿜어낸 혈액", o: [cx, Y + 4, 0], r: 6 });
      H.push({ h, cx, r, m, bl, n: M.beatsIn(h, M.RUN.heart) });
    });
    labels.push(...H.map(o => mark(o.h.name, () => V(o.cx, Y - 3.0, 0), 'mark')),
      ...H.map(o => mark(`${o.h.hr} bpm × ${o.h.sv} mL = ${M.f(M.Q(o.h), 2)} L/min`, () => V(o.cx, Y - 3.8, 0), o.h.key === 'trained' ? "vec red" : 'tick')));
    ups.push(s => {
      const c = M.clk(s, 'heart') / M.RUN.heart;
      for (const o of H) {
        const ph = frac(o.n * c), q = Math.sin(Math.PI * Math.min(ph / 0.35, 1)), sc = o.r * (1 - 0.1 * q);
        o.m.scale.set(sc, sc * 1.15, sc * 0.9);
        o.bl.begin(); o.bl.put(o.cx + 0.3, Y + o.r + 4.4 * ph, 0.6, 1.4 * Math.cbrt(o.h.sv / M.HEARTS[0].sv) * ends(ph, 0.1)); o.bl.end();   // one bolus of blood per beat, its size by stroke volume
      }
    });
  }

  // ---------- HL: prescribing for specific groups ----------
  {
    const X = ST.groups, lists = [], G = [];
    M.GROUPS.forEach((gp, i) => {
      const g = asm(gp.key, root, { title: gp.name, sub: gp.rx });
      const p = person(g, { pos: [0, 0, 0], tone: 'mid' }); p.group.scale.setScalar(gp.scale); p.group.position.set(X - 6.5 + 6.5 * i, 0, 0);
      G.push(p.group); lists.push(meshes(g));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.GROUPS.map((gp, i) => mark(gp.name, () => V(X - 6.5 + 6.5 * i, -0.9, 1), 'mark')),
      live(() => V(X - 6.5 + 6.5 * k, 9.4 * M.GROUPS[k].scale + 0.6, 0), () => M.GROUPS[k].key === 'youth' ? `하루 ${M.WHO.youth.daily}분` : M.GROUPS[k].key === 'older' ? `균형과 근력, 주 ${M.WHO.older.balanceDays}일 이상` : "사전 검사, 낮게 시작해서 천천히 늘리기", "vec red"));
    ups.push(s => { const c = M.cycle(s, 'groups', 3); k = c.k; light(k); G.forEach((g, i) => { g.rotation.y = i === k ? 0.5 * Math.sin(TAU * c.u) : 0; }); });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
