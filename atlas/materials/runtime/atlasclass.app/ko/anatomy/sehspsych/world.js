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
    const ez = asm('eysenck', root, { title: "아이젱크의 두 차원", sub: "가로로 내향-외향, 세로로 안정-신경증" });
    tube(ez, Array.from({ length: 64 }, (_, i) => B.P(0.92 * Math.cos(TAU * i / 64), 0.92 * Math.sin(TAU * i / 64), 0.02)), 0.04, { closed: true, pal: 'ink', tone: 'lo', name: "성격 지도" });
    const tz = asm('trait', root, { title: "특성", sub: "선수의 안정적이고 전형적인 위치" });
    const td = dot(tz, { r: 0.32, pal: 'blue', name: "특성" }); putAt(B, td, ...M.TRAIT, 0.1);
    const bz = asm('behavior', root, { title: "행동", sub: "B = f(P, E): 상황에 따라 달라진 특성" });
    const bd = free(dot(bz, { r: 0.36, pal: 'red', name: "행동", mat: RED })), link = free(rod(bz, { r: 0.05, pal: 'red', name: "상황의 영향" }));
    const lists = M.SITUATIONS.map((st, i) => { const g = asm(`sit${i}`, root, { title: st.name, sub: "선수가 놓인 환경(E)" }); slab(g, 4.4, 1.6, 0.5, [X + 7.2, 8 - 2.6 * i, 0], { name: st.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let k = 0, pos = M.behaviorAt(0);
    labels.push(...M.QUADS.map(q => mark(q.name, () => B.P(0.55 * q.at[0], 0.55 * q.at[1]), 'tick')),
      mark('introvert', () => B.P(-1, 0).add(V(-1.3, 0, 0)), 'axis'), mark('extrovert', () => B.P(1, 0).add(V(1.3, 0, 0)), 'axis'),
      mark("신경증적(불안정)", () => B.P(0, 1).add(V(0, 0.6, 0)), 'axis'), mark('stable', () => B.P(0, -1).add(V(0, -0.6, 0)), 'axis'),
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
    const hz = asm('hoop', root, { title: "링", sub: "둘이 함께 겨냥하는 목표" });
    tube(hz, Array.from({ length: 40 }, (_, i) => V(H.x + 0.7 * Math.cos(TAU * i / 40), H.y, 0.7 * Math.sin(TAU * i / 40))), 0.07, { closed: true, pal: 'ink', name: "테두리" });
    slab(hz, 0.2, 2.6, 2.4, [H.x + 0.9, H.y + 1, 0], { name: "백보드" });
    stick(hz, V(H.x + 1.1, -0.2, 0), V(H.x + 1.1, H.y + 0.2, 0), 0.12, { pal: 'dark', name: "기둥" });
    const mz = asm('model', root, { title: "모델", sub: "숙련되고 지위가 높은 수행자: 따라 할 샷" });
    tube(mz, Array.from({ length: 41 }, (_, i) => arc(H, i / 40)), 0.06, { pal: 'blue', name: "모델의 슛" });
    const mb = free(ball(mz, 0.4, [0, 0, 0], { pal: 'blue', name: "모델의 공" }));
    const oz = asm('observer', root, { title: "관찰자", sub: "시도할 때마다 모델의 슛에 가까워집니다" });
    const oc = free(liveCurve(FLAT, oz, { r: 0.07, pal: 'red', name: "관찰자의 시도" }));
    const ob = free(ball(oz, 0.4, [0, 0, 0], { pal: 'red', name: "관찰자의 공", mat: RED }));
    const bx = i => X - 7.5 + 5 * i, lists = M.BANDURA.map((b, i) => { const g = asm(b.key, root, { title: b.name, sub: b.is }); slab(g, 4.4, 1.5, 0.5, [bx(i), -2.4, 0], { name: b.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.BANDURA.map((b, i) => mark(b.name, () => V(bx(i), -1.2, 0.3), 'tick')), mark('model', () => arc(H, 0.5).add(V(0, 0.9, 0)), "vec blue"),
      live(() => V(X - 3, 12.5, 0), () => `${k + 1}번째 시도: 오차는 첫 시도의 ${f(100 * M.miss(k) / M.MISS0)}%`, "vec red"));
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
    const tz = asm('toughcurve', root, { title: "정신적으로 강인한 선수", sub: "압박이 커져도 수행이 유지됨(예시)" });
    curve(B, tz, x => M.toughPerf(M.TOUGH.hi, x), 0, 1, { pal: 'red', r: 0.06, name: "강인함" });
    const td = free(dot(tz, { r: 0.22, pal: 'red', name: "지금의 강인한 선수" }));
    const lz = asm('lesscurve', root, { title: "덜 강인한 선수", sub: "압박 속에서 수행이 떨어짐(예시)" });
    curve(B, lz, x => M.toughPerf(M.TOUGH.lo, x), 0, 1, { pal: 'blue', r: 0.06, name: "덜 강인함" });
    const ld = free(dot(lz, { r: 0.22, pal: 'blue', name: "지금의 덜 강인한 선수" }));
    const lists = M.FOURC.map((c, i) => { const g = asm(`c${i}`, root, { title: c.name, sub: c.is }); slab(g, 3.6, 1.3, 0.5, [X - 6 + 4 * i, 10.4, 0], { name: c.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let x = 0;
    labels.push(...B.tickLabels({ xName: 'pressure', yName: 'performance' }), ...M.FOURC.map((c, i) => mark(c.name, () => V(X - 6 + 4 * i, 10.4, 0.4), 'tick')),
      live(() => B.P(x, M.toughPerf(M.TOUGH.hi, x)).add(V(0, 0.8, 0)), () => 'tough', "vec red"), live(() => B.P(x, M.toughPerf(M.TOUGH.lo, x)).add(V(0, -0.8, 0)), () => "덜 강인함", "vec blue"));
    ups.push(s => { const u = M.U(s, 'tough'); x = 0.03 + 0.94 * M.pingpong(u); light(M.cycle(s, 'tough', 4).k); putAt(B, td, x, M.toughPerf(M.TOUGH.hi, x), 0.1); putAt(B, ld, x, M.toughPerf(M.TOUGH.lo, x), 0.1); });
  }

  // ---------- C.1.2 HL self-fulfilling prophecy: round the loop, two athletes drift apart ----------
  {
    const X = ST.prophecy, C = V(X - 4.5, 5, 0), R = 3.8, at = i => C.clone().add(V(R * Math.sin(TAU * i / 4), R * Math.cos(TAU * i / 4), 0));
    const lists = M.PROPHECY.map((p, i) => { const g = asm(p.key, root, { title: p.name, sub: p.is }); slab(g, 3.8, 1.4, 0.5, at(i).toArray(), { name: p.name }); return meshes(g); });
    const light = lighter(lists, RED);
    const lz = asm('loop', root, { title: "순환 고리", sub: "랩마다 기대가 강해집니다" });
    tube(lz, Array.from({ length: 64 }, (_, i) => C.clone().add(V(R * Math.sin(TAU * i / 64), R * Math.cos(TAU * i / 64), -0.3))), 0.06, { closed: true, pal: 'dark', tone: 'lo', name: "고리" });
    const tk = free(ball(lz, 0.36, [0, 0, 0], { pal: 'red', name: "기대", mat: RED }));
    const sz = asm('scores', root, { title: "두 선수", sub: "같은 출발: 한 명은 잘할 것으로 기대받고, 한 명은 어려워할 것으로 기대받음(예시)" });
    const hb = free(slab(sz, 1.6, 1, 0.6, [0, 0, 0], { pal: 'red', name: "높은 기대", mat: RED })), lb = free(slab(sz, 1.6, 1, 0.6, [0, 0, 0], { pal: 'blue', name: "낮은 기대" }));
    stick(sz, V(X + 2.6, 0, 0), V(X + 9, 0, 0), 0.05, { pal: 'ink', name: "기준선" });
    const H = v => 8 * v / 100;
    let n = 0;
    labels.push(...M.PROPHECY.map((p, i) => mark(p.name, () => at(i).add(V(0, 0, 0.4)), 'tick')),
      live(() => V(X + 4.4, H(M.prophHi(n)) + 0.7, 0), () => `${f(M.prophHi(n))}`, "vec red"), live(() => V(X + 7.2, H(M.prophLo(n)) + 0.7, 0), () => `${f(M.prophLo(n))}`, "vec blue"),
      mark("높은 기대", () => V(X + 4.4, -0.7, 0), 'tick'), mark("낮은 기대", () => V(X + 7.2, -0.7, 0), 'tick'),
      live(() => V(C.x, 11.2, 0), () => `순환의 ${Math.min(Math.floor(n) + 1, M.PROPH.laps)}번째 바퀴`, 'board'));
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
    const ez = asm('event', root, { title: "설명", sub: "승리나 패배에 대한 선수의 이유" });
    const tk = free(ball(ez, 0.45, [0, 0, 0], { pal: 'red', name: "설명", mat: RED }));
    let k = 0;
    labels.push(...M.CAUSES.map(c => mark(c.name, () => V(cx(c.locus), cy(c.stab) + 1.3, 0.3), 'mark')),
      mark('internal', () => V(X - 3.4, 9.6, 0), 'axis'), mark('external', () => V(X + 3.4, 9.6, 0), 'axis'), mark('stable', () => V(X - 8.2, 7, 0), 'axis'), mark('unstable', () => V(X - 8.2, 2.6, 0), 'axis'),
      live(() => V(X, 12, 0), () => `${M.EVENTS[k].win ? "승리" : "감소"}: ${M.EVENTS[k].said}`, 'board'));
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
    const hz = asm('nach', root, { title: "높은 성취 욕구", sub: `Ms ${M.NACH.ms}, Maf ${M.NACH.maf}: 50:50에 가까운 과제에 끌림` });
    curve(B, hz, P => M.tend(M.NACH, P), 0, 1, { pal: 'red', r: 0.06, name: "높은 NAch" });
    const hd = free(dot(hz, { r: 0.22, pal: 'red', name: "현재" }));
    const az = asm('naf', root, { title: "높은 실패 회피 욕구", sub: `Ms ${M.NAF.ms}, Maf ${M.NAF.maf}: 50:50을 피하고 아주 쉽거나 아주 어려운 과제를 고름` });
    curve(B, az, P => M.tend(M.NAF, P), 0, 1, { pal: 'blue', r: 0.06, name: "높은 NAF" });
    const ad = free(dot(az, { r: 0.22, pal: 'blue', name: "현재" }));
    let P = 0.5;
    labels.push(...B.tickLabels({ xName: "성공 가능성 Ps", yName: "접근 경향" }),
      live(() => B.P(P, M.tend(M.NACH, P)).add(V(0, 0.8, 0)), () => `높은 NAch ${f(M.tend(M.NACH, P), 3)}`, "vec red"),
      live(() => B.P(P, M.tend(M.NAF, P)).add(V(0, -0.8, 0)), () => `높은 NAF ${f(M.tend(M.NAF, P), 3)}`, "vec blue"),
      mark("어려운 과제", () => B.P(0.06, 0.25).add(V(0, 0.6, 0)), 'tick'), mark("쉬운 과제", () => B.P(0.94, 0.25).add(V(0, 0.6, 0)), 'tick'));
    ups.push(s => { P = M.psAt(M.pingpong(M.U(s, 'achieve'))); putAt(B, hd, P, M.tend(M.NACH, P), 0.1); putAt(B, ad, P, M.tend(M.NAF, P), 0.1); });
  }

  // ---------- C.3.1 HL task and ego orientation: the same season read two ways ----------
  {
    const X = ST.orient, n = M.RACES.length, uy = 0.2;
    const A = graphBoard(root, { at: [X - 12, 1 - 920 * uy, 0], x: [0, 9], y: [920, 965], unit: [1.1, uy], grid: [1, 5], ticks: [1, 10] });
    const Bb = graphBoard(root, { at: [X + 1.6, 1, 0], x: [0, 9], y: [0, 9], unit: [1.1, 1], grid: [1, 1], ticks: [1, 1] });
    const tz = asm('times', root, { title: "과제 지향", sub: "자신과 비교한 성공: 선수의 기록" });
    const td = M.RACES.map((r, i) => free(dot(tz, { r: 0.24, pal: 'red', name: `${i + 1}번째 경기: ${M.mmss(r.t)}` })));
    M.RACES.forEach((r, i) => putAt(A, td[i], i + 1, r.t, 0.1));
    const pz = asm('places', root, { title: "자아 지향", sub: "남과 비교한 성공: 선수의 순위" });
    const pd = M.RACES.map((r, i) => free(dot(pz, { r: 0.24, pal: 'blue', name: `${i + 1}번째 경기: 순위 ${r.place}` })));
    M.RACES.forEach((r, i) => putAt(Bb, pd[i], i + 1, 9 - r.place, 0.1));
    let m = 1;
    labels.push(...A.tickLabels({ xName: 'race', yName: "시간(s), 낮을수록 좋음" }), ...Bb.tickLabels({ xName: 'race', yName: "9 − 순위, 높을수록 좋음" }),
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
    const mz = asm('regmark', root, { title: "선수의 동기", sub: "세 욕구가 충족될수록 내재적인 쪽으로 이동함" });
    stick(mz, V(sx(0) - 1.8, 7.4, 0), V(sx(5) + 1.8, 7.4, 0), 0.06, { pal: 'ink', name: "연속체" });
    const mk = free(ball(mz, 0.45, [0, 0, 0], { pal: 'red', name: "동기", mat: RED }));
    const nz = asm('needs', root, { title: "세 가지 기본 욕구", sub: "자율성, 유능성, 관계성" });
    const bars = M.NEEDS.map((nm, i) => free(slab(nz, 3, 1, 0.6, [0, 0, 0], { pal: 'blue', name: nm })));
    M.NEEDS.forEach((_, i) => slab(nz, 3.2, 0.12, 0.7, [X - 5 + 5 * i, 5.6, -0.2], { pal: 'dark', tone: 'lo', name: "충분히 충족됨" }));
    let u = 0;
    labels.push(...M.SDT.map((r, i) => mark(r.name, () => V(sx(i), 10.2, 0.3), 'tick')), ...M.NEEDS.map((nm, i) => mark(nm, () => V(X - 5 + 5 * i, -0.8, 0), 'tick')),
      mark("외재적 동기", () => V((sx(1) + sx(4)) / 2, 11.2, 0), 'axis'),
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
    const iz = asm('info', root, { title: "정보적 보상", sub: "유능감에 대한 피드백으로 느껴짐: 흥미가 오름" });
    const ic = free(liveCurve(B, iz, { pal: 'red', r: 0.06, name: "정보적" })), idt = free(dot(iz, { r: 0.22, pal: 'red', name: "현재" }));
    const cz = asm('ctrl', root, { title: "통제적 보상", sub: "압박으로 느껴져 흥미가 줄어듭니다" });
    const cc = free(liveCurve(B, cz, { pal: 'blue', r: 0.06, name: "통제적" })), cdt = free(dot(cz, { r: 0.22, pal: 'blue', name: "현재" }));
    const rz = asm('reward', root, { title: "보상이 시작됩니다", sub: `${M.CET.reward}주차` });
    stick(rz, B.P(M.CET.reward, 0, 0.05), B.P(M.CET.reward, 100, 0.05), 0.05, { pal: 'ink', name: "보상 도입" });
    let w = 0;
    labels.push(...B.tickLabels({ xName: 'week', yName: "내재적 흥미" }), mark("보상 시작", () => B.P(M.CET.reward, 100).add(V(0, 0.5, 0)), 'tick'),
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
    const sz = asm('slider', root, { title: "코치가 만드는 분위기", sub: "수행(왼쪽)에서 숙달(오른쪽)로" });
    stick(sz, V(X - 9, 10.6, 0), V(X + 9, 10.6, 0), 0.08, { pal: 'ink', name: "분위기" });
    const mk = free(ball(sz, 0.5, [0, 0, 0], { pal: 'red', name: "현재 분위기", mat: RED }));
    const oz = asm('outcomes', root, { title: "선수들에게 나타나는 결과", sub: "100점 만점의 예시 점수" });
    const bars = M.OUTCOMES.map((o, i) => free(slab(oz, 3, 1, 0.6, [0, 0, 0], { pal: i < 2 ? 'paper' : 'blue', name: o.name })));
    stick(oz, V(X - 10, 0, 0), V(X + 10, 0, 0), 0.05, { pal: 'ink', name: "기준선" });
    let m = 0;
    labels.push(mark("수행 분위기", () => V(X - 9, 11.6, 0), 'axis'), mark("숙달 분위기", () => V(X + 9, 11.6, 0), 'axis'),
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
    const cz = asm('cog', root, { title: "인지적 불안", sub: "걱정과 부정적인 생각: 며칠 전부터 높고 오름" });
    curve(B, cz, M.cogA, -7, 1, { pal: 'red', r: 0.06, name: "인지적 불안" });
    const cd = free(dot(cz, { r: 0.22, pal: 'red', name: "현재" }));
    const sz = asm('som', root, { title: "신체적 불안", sub: "몸의 반응: 직전까지 낮다가 경기가 시작되면 내려감" });
    curve(B, sz, M.somA, -7, 1, { pal: 'blue', r: 0.06, name: "신체적 불안" });
    const sd = free(dot(sz, { r: 0.22, pal: 'blue', name: "현재" }));
    const fz = asm('conf', root, { title: "자신감", sub: "여기서는 한 주 내내 일정합니다" });
    curve(B, fz, M.confA, -7, 1, { pal: 'ink', r: 0.04, tone: 'lo', name: "자신감" });
    const tz = asm('today', root, { title: "오늘", sub: "경기 전 일수" });
    const tl = free(rod(tz, { r: 0.04, pal: 'ink', name: "오늘" }));
    let t = -7;
    labels.push(...B.tickLabels({ xName: 'days', yName: 'intensity' }), mark("경기 시작", () => B.P(0, 1).add(V(0, 0.5, 0)), 'tick'),
      live(() => B.P(t, M.cogA(t)).add(V(0.3, 0.7, 0)), () => 'cognitive', "vec red"), live(() => B.P(t, M.somA(t)).add(V(0.3, -0.7, 0)), () => 'somatic', "vec blue"),
      mark('self-confidence', () => B.P(-5.2, M.confA(0)).add(V(0, 0.5, 0)), 'tick'));
    ups.push(s => { t = M.dayAt(M.U(s, 'anxiety')); putAt(B, cd, t, M.cogA(t), 0.1); putAt(B, sd, t, M.somA(t), 0.1); setRod(tl, B.P(t, 0, 0.05), B.P(t, 1, 0.05)); });
  }

  // ---------- C.4.1 drive theory and the inverted-U: the performer slides along arousal ----------
  {
    const X = ST.arousal;
    const A = graphBoard(root, { at: [X - 13, 0.5, 0], x: [0, 1], y: [0, 1], unit: [9, 8], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const Bb = graphBoard(root, { at: [X + 1, 0.5, 0], x: [0, 1], y: [0, 1], unit: [11, 8], grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const dz = asm('drive', root, { title: "추동 이론", sub: "P = H × D: 각성이 우세 반응을 끌어냄" });
    curve(A, dz, d => M.drive(M.DRIVE.expert, d), 0, 1, { pal: 'red', r: 0.06, name: "전문가(우세 반응이 맞음)" });
    curve(A, dz, d => M.drive(M.DRIVE.novice, d), 0, 1, { pal: 'blue', r: 0.06, name: "초보자(우세 반응이 틀림)" });
    const de = free(dot(dz, { r: 0.22, pal: 'red', name: "지금의 전문가" })), dn = free(dot(dz, { r: 0.22, pal: 'blue', name: "지금의 초보자" }));
    const uz = asm('invu', root, { title: "역U자", sub: "수행은 과제에 따라 달라지는 중간 정도의 각성에서 가장 좋음" });
    const uc = free(liveCurve(Bb, uz, { pal: 'red', r: 0.06, name: "역U자" }));
    const zr = free(region(Bb, uz, { pal: 'red', opacity: 0.16, name: "최적 영역" }));
    const pz = asm('performer', root, { title: "연기자", sub: "오르내리는 각성" });
    const pd = free(dot(pz, { r: 0.26, pal: 'red', name: "수행자", mat: RED })), pl = free(rod(pz, { r: 0.035, pal: 'ink', name: "현재 각성" }));
    let a = 0.5, k = 0;
    labels.push(...A.tickLabels({ xName: "각성(추동)", yName: 'performance' }), ...Bb.tickLabels({ xName: 'arousal', yName: 'performance' }),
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
    const lz = asm('calm', root, { title: "낮은 인지적 불안", sub: "완만한 역U자" });
    curve(B, lz, M.calm, 0, 1, { pal: 'ink', r: 0.045, tone: 'lo', name: "낮은 인지적 불안" });
    const hz = asm('upper', root, { title: "높은 인지적 불안", sub: "수행이 각성과 함께 오르다가 무너짐" });
    curve(B, hz, M.upper, 0.05, M.CAT.peak, { pal: 'red', r: 0.06, name: "카타스트로피 전" });
    curve(B, hz, M.lower, 0.05, 1, { pal: 'red', r: 0.06, name: "카타스트로피 후" });
    const fz = asm('fall', root, { title: "카타스트로피", sub: "서서히 떨어지는 것이 아니라 갑자기 크게 떨어짐" });
    stick(fz, B.P(M.CAT.peak, M.upper(M.CAT.peak), 0.04), B.P(M.CAT.peak, M.lower(M.CAT.peak), 0.04), 0.04, { pal: 'blue', name: "방울" });
    stick(fz, B.P(M.CAT.back, M.lower(M.CAT.back), 0.04), B.P(M.CAT.back, M.upper(M.CAT.back), 0.04), 0.04, { pal: 'blue', name: "회복" });
    const pz = asm('catperf', root, { title: "연기자", sub: "높은 인지 불안: 생리적 각성이 오른 뒤 내려감" });
    const pd = free(dot(pz, { r: 0.28, pal: 'red', name: "수행자", mat: RED }));
    let p = M.catPath(0);
    labels.push(...B.tickLabels({ xName: "생리적 각성", yName: 'performance' }),
      mark('catastrophe', () => B.P(M.CAT.peak, 0.55).add(V(1.6, 0, 0)), "vec blue"), mark('recovery', () => B.P(M.CAT.back, 0.3).add(V(-1.3, 0, 0)), "vec blue"),
      mark("낮은 인지적 불안", () => B.P(0.86, M.calm(0.86)).add(V(0, 0.6, 0)), 'tick'), mark("높은 인지적 불안", () => B.P(0.4, M.upper(0.4)).add(V(-2, 0.4, 0)), "vec red"),
      live(() => B.P(0.5, 1).add(V(0, 1.3, 0)), () => ({ up: "각성이 오르면 수행이 향상됩니다", fall: "카타스트로피: 수행이 무너집니다", past: "각성이 계속 오르면 다시 올라갈 길이 없습니다", down: "각성이 내려가도 여전히 낮습니다", recover: "각성이 최고점보다 한참 낮아지면 회복됩니다", reset: "위쪽 곡선으로 되돌아옴" })[p.leg], 'board'));
    ups.push(s => { p = M.catPath(M.U(s, 'catastrophe')); putAt(B, pd, p.a, p.p, 0.12); });
  }

  // ---------- C.4.1 IZOF: one anxiety reading, three athletes' own zones ----------
  {
    const X = ST.izof, sx = v => X - 7 + 16 * (v - M.IZ.lo) / (M.IZ.hi - M.IZ.lo), ry = i => 8 - 3 * i;
    const lists = M.ATHLETES.map((a, i) => {
      const g = asm(`ath${i}`, root, { title: `${a.name}의 영역`, sub: `최고 수행은 ${a.zone[0]}에서 ${a.zone[1]} 사이(가상)` });
      stick(g, V(sx(M.IZ.lo), ry(i), 0), V(sx(M.IZ.hi), ry(i), 0), 0.05, { pal: 'ink', tone: 'lo', name: "불안 척도" });
      slab(g, sx(a.zone[1]) - sx(a.zone[0]), 1.2, 0.3, [(sx(a.zone[0]) + sx(a.zone[1])) / 2, ry(i), -0.1], { pal: 'blue', name: "최적 기능 영역" });
      return g;
    });
    const dz = asm('reading', root, { title: "경기 전 불안", sub: "세 선수 모두 같은 측정값" });
    const dots = M.ATHLETES.map(a => free(ball(dz, 0.42, [0, 0, 0], { pal: 'paper', name: a.name })));
    const PAPER = dots[0].material, ln = free(rod(dz, { r: 0.035, pal: 'ink', name: "측정값" }));
    let x = 40;
    labels.push(...M.ATHLETES.map((a, i) => mark(a.name, () => V(sx(M.IZ.lo) - 1.4, ry(i) + 0.7, 0), 'tick')), ...[20, 30, 40, 50, 60, 70, 80].map(v => mark(String(v), () => V(sx(v), -0.6, 0), 'tick')),
      mark("불안 점수", () => V(sx(M.IZ.hi) + 1.6, -0.6, 0), 'axis'),
      live(() => V(sx(x), 10.6, 0), () => `${f(x)}: 영역 안에 ${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "아무도 없음"}`, "vec red"));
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
    const pv = asm('pivot', root, { title: "선수", sub: "지각된 요구가 지각된 자원보다 클 때 생기는 스트레스" });
    part(pv, cyl(1.4, 2.6, 3), { pal: 'dark', name: "회전축", pos: [X, Y - 1.4, 0], rot: [0, 0, 0] });
    const bz = asm('beam', root, { title: "저울", sub: "더 무거운 쪽으로 기웁니다" });
    const beam = free(slab(bz, 2 * Lb, 0.35, 2.2, [X, Y, 0], { name: "보" }));
    const dz = asm('demands', root, { title: "지각된 요구", sub: M.DEMANDS.join('; ') });
    const dtk = M.DEMANDS.map(d => free(slab(dz, 1.6, 1.2, 1.2, [0, 0, 0], { pal: 'red', name: d, mat: RED })));
    const rz = asm('resources', root, { title: "지각된 자원과 대처", sub: M.RESOURCES.join('; ') });
    const rtk = M.RESOURCES.map(d => free(slab(rz, 1.6, 1.2, 1.2, [0, 0, 0], { pal: 'blue', name: d })));
    const dx = [-7.4, -5.4, -3.4], rx = [3.4, 5.4, 7.4];
    let st = M.balance(0), ang = 0;
    const onBeam = (x, h) => V(X + x * Math.cos(ang), Y + x * Math.sin(ang) + 0.8 + h, 0);
    labels.push(mark("지각된 요구", () => V(X - 6, 11.6, 0), "vec red"), mark("지각된 자원", () => V(X + 6, 11.6, 0), "vec blue"),
      ...M.DEMANDS.map((d, i) => live(() => onBeam(dx[i], 9 * (1 - st.d[i])).add(V(0, 1.2 + 0.9 * (i % 2), 0)), () => st.d[i] > 0.02 ? d : '', 'tick')),
      ...M.RESOURCES.map((d, i) => live(() => onBeam(rx[i], 9 * (1 - st.r[i])).add(V(0, 1.2 + 0.9 * (i % 2), 0)), () => st.r[i] > 0.02 ? d : '', 'tick')),
      live(() => V(X, -1.6, 0), () => st.tilt > 0.5 ? "스트레스: 요구가 자원보다 큼" : "균형: 선수가 대처할 수 있음", 'board'));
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
    const lists = cells.map(([ct, pr]) => { const g = asm(`cell${ct ? 'c' : 'u'}${pr ? 'p' : 'e'}`, root, { title: `${ct ? "통제 가능" : "통제 불가능"} 스트레스 요인, ${pr ? 'problem' : 'emotion'} 중심 대처`, sub: ct === pr ? "잘 맞음: 대처가 효과를 내기 쉽습니다" : "맞지 않음: 대처가 실패하기 쉽습니다" }); slab(g, 6.8, 4, 0.4, [cx(pr), cy(ct), -0.3], { pal: ct === pr ? 'paper' : 'base', name: ct === pr ? "잘 맞음" : "맞지 않음" }); return meshes(g); });
    const light = lighter(lists, RED);
    const tz = asm('stressor', root, { title: "스트레스 요인", sub: "선수가 바꿀 수 있는지에 따라 분류함" });
    const tk = free(ball(tz, 0.45, [0, 0, 0], { pal: 'blue', name: "스트레스 요인" }));
    let k = 0;
    labels.push(mark('problem-focused', () => V(X - 3.6, 9.7, 0), 'axis'), mark('emotion-focused', () => V(X + 3.6, 9.7, 0), 'axis'), mark('controllable', () => V(X - 8.8, 7, 0), 'axis'), mark('uncontrollable', () => V(X - 8.8, 2.4, 0), 'axis'),
      ...cells.map(([ct, pr]) => mark(ct === pr ? "잘 맞음" : "맞지 않음", () => V(cx(pr), cy(ct) - 1.4, 0.3), 'tick')),
      live(() => V(X - 2.5, 12, 0), () => `${M.STRESSORS[k].name}: ${M.STRESSORS[k].ctrl ? "통제 가능하므로 맞서 해결하기" : "통제 불가능하므로 감정을 다스리기"}`, 'board'));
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
    const gz = asm('pace', root, { title: "목표 페이스", sub: `${M.mmss(M.RUN5K.goal)}을 위한 랩당 ${f(M.LAP_T, 1)} s` });
    stick(gz, B.P(0, M.LAP_T, 0.05), B.P(13, M.LAP_T, 0.05), 0.06, { pal: 'red', name: "목표 페이스", mat: RED });
    const sz = asm('splits', root, { title: "랩 기록", sub: "랩마다 점검하는 과정 목표(가상)" });
    const sd = M.SPLITS.map((t, i) => free(dot(sz, { r: 0.22, pal: 'blue', name: `${i + 1}번째 랩: ${t} s` })));
    M.SPLITS.forEach((t, i) => putAt(B, sd[i], i + 1, t, 0.1));
    const lists = M.LEVELS.map((l, i) => { const g = asm(`lvl${i}`, root, { title: l.name, sub: `${l.is}: ${l.ex}` }); slab(g, 5.4, 2, 0.5, [X + 8.4, 8.2 - 3 * i, 0], { name: l.name }); return meshes(g); });
    const light = lighter(lists, RED);
    let m = 0;
    labels.push(...B.tickLabels({ xName: 'lap', yName: "랩 시간(s)" }), mark(`목표 페이스 ${f(M.LAP_T, 1)} s`, () => B.P(11, 75.35), "vec red"),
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
    const uz = asm('unreal', root, { title: "비현실적인 목표", sub: "이 너머에서는 선수가 목표를 믿지 않게 됨" });
    region(B, uz, { pal: 'blue', opacity: 0.12, name: "비현실적" }).set(() => 0, () => 1, M.GOAL.knee, 1);
    const pz = asm('perf', root, { title: "성능", sub: "선수가 헌신하는 동안은 목표 난이도와 함께 오름(예시)" });
    curve(B, pz, M.goalPerf, 0, 1, { pal: 'red', r: 0.06, name: "성능" });
    const pd = free(dot(pz, { r: 0.24, pal: 'red', name: "현재", mat: RED }));
    const cz = asm('commit', root, { title: "헌신", sub: "목표가 손에 닿지 않는 것처럼 보이면 떨어집니다" });
    curve(B, cz, M.commit, 0, 1, { pal: 'blue', r: 0.05, name: "헌신" });
    const cd = free(dot(cz, { r: 0.2, pal: 'blue', name: "현재" }));
    let d = 0;
    labels.push(...B.tickLabels({ xName: "목표 난이도", yName: ' ' }), mark('commitment', () => B.P(0.25, 1).add(V(0, 0.5, 0)), "vec blue"), mark('performance', () => B.P(0.45, M.goalPerf(0.45)).add(V(-1, 0.6, 0)), "vec red"),
      mark('unrealistic', () => B.P(0.85, 0.92), 'axis'),
      live(() => B.P(0.5, 1).add(V(0, 1.4, 0)), () => d > M.GOAL.knee ? "너무 어려움: 헌신과 수행이 떨어지므로 목표를 낮춰 조정함" : d < 0.3 ? "너무 쉬움: 노력이 거의 없으므로 목표를 높여 조정함" : "어렵지만 현실적: 최고의 수행", 'board'));
    ups.push(s => { d = M.diffAt(M.U(s, 'paradox')); putAt(B, pd, d, M.goalPerf(d), 0.12); putAt(B, cd, d, M.commit(d), 0.1); });
  }

  // ---------- C.5.2 HL imagery: the view moves from inside the head to outside; PETTLEP lit in turn ----------
  {
    const X = ST.imagery, H = V(X + 6.5, 9.2, 0);
    const az = asm('athlete', root, { title: "선수", sub: "자유투를 떠올리기" });
    const P = person(az, { pos: [X - 4, 0, 0], pal: 'paper' });
    const hz = asm('hoop2', root, { title: "링", sub: "떠올린 환경의 일부" });
    tube(hz, Array.from({ length: 40 }, (_, i) => V(H.x + 0.7 * Math.cos(TAU * i / 40), H.y, 0.7 * Math.sin(TAU * i / 40))), 0.07, { closed: true, pal: 'ink', name: "테두리" });
    slab(hz, 0.2, 2.6, 2.4, [H.x + 0.9, H.y + 1, 0], { name: "백보드" });
    const L = P.at.hand.clone().add(V(0, 4.6, 0)), arc = t => V(lerp(L.x, H.x, t), lerp(L.y, H.y, t) + 6 * t * (1 - t), 0);
    const bz = asm('ball', root, { title: "떠올린 슛", sub: `실제와 같은 속도로: 루틴에 ${M.SHOT.real} s` });
    const bl = free(ball(bz, 0.42, [0, 0, 0], { pal: 'red', name: "공", mat: RED }));
    const ez = asm('eye', root, { title: "관점", sub: "내적: 눈으로, 외적: 관찰자로" });
    const eye = free(part(ez, cyl(0.6, 1.6, 24, 0.02), { pal: 'blue', name: "시점" }));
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
