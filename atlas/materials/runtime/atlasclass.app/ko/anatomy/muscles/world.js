// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Muscle tissue, filaments and the forearm as paper solids (../body.js); traces on graph paper (the calculus kit).
// Colour code: red is what the page is about (the tissue or level named, actin and the thin filaments, tension, the
// energy source named, the muscle's effort); blue the second thing (myosin and the thick filaments, the stimuli,
// the load). Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, setStick, tube, fader, swarm, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { types: 0, hierarchy: 40, sarcomere: 80, crossbridge: 112, twitch: 146, energy: 186, lever: 226 };

const TAU = 2 * Math.PI, RX = [0, 0, Math.PI / 2];
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: skeletal, cardiac and smooth muscle, each contracting ----------
  {
    const X = ST.types, at = i => X - 9 + 9 * i, grp = [], lists = [];
    M.TYPES.forEach((t, i) => {
      const g = asm(t.key, root, { title: `${t.name} 근육`, sub: `${t.cells}; ${t.control}` });
      const G = new THREE.Group(); G.position.set(at(i), 2, 0); g.add(G); grp.push(G);
      if (t.key === 'skeletal') for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) {
        const y = -0.45 + 0.9 * r, z = -0.45 + 0.9 * q;
        part(G, cyl(0.42, 6, 24), { name: "골격근 섬유", pos: [0, y, z], rot: RX });
        for (let j = 0; j < 13; j++) part(G, cyl(0.43, 0.06, 24), { pal: 'dark', name: "가로무늬", pos: [-2.7 + 0.45 * j, y, z], rot: RX });
        for (let j = 0; j < 3; j++) ball(G, 0.12, [-2 + 2 * j, y + 0.36, z + 0.15], { pal: 'base', name: "원자핵", s: [1.6, 0.6, 0.8] });
      }
      if (t.key === 'cardiac') {
        const cells = [[-2, 0.5, 0], [0, 0.5, 0], [2, 0.5, 0], [-1, -0.6, 0], [1, -0.6, 0]];
        cells.forEach(([x, y]) => { part(G, box(1.8, 0.8, 0.8, 0.25), { name: "심장 근육 세포", pos: [x, y, 0] }); ball(G, 0.14, [x, y, 0.42], { pal: 'base', name: "원자핵" }); });
        [[-1, 0.5], [1, 0.5]].forEach(([x, y]) => part(G, box(0.08, 0.84, 0.84, 0.02), { pal: 'dark', name: "개재 원반", pos: [x, y, 0] }));
        [[-1.5, 0, 0.6], [1.5, 0, -0.6]].forEach(([x, y, r]) => stick(G, V(x - 0.5 * Math.sign(r), 0.3, 0), V(x + 0.3 * Math.sign(r), -0.4, 0), 0.25, { name: "나뭇가지" }));
      }
      if (t.key === 'smooth') for (let j = 0; j < 7; j++) { const x = -2 + 1.4 * (j % 4) - (j >= 4 ? 0.7 : 0), y = j >= 4 ? -0.45 : 0.4;
        ball(G, 1, [x, y, 0], { name: "민무늬근 세포", s: [1.15, 0.28, 0.32] }); ball(G, 0.1, [x, y, 0.3], { pal: 'base', name: "원자핵", s: [1.8, 0.7, 0.7] }); }
      lists.push(meshes(G));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.TYPES.map((t, i) => mark(t.name, () => V(at(i), -0.6, 1.4))), ...M.TYPES.map((t, i) => mark(t.control, () => V(at(i), -1.3, 1.4), 'tick')),
      live(() => V(at(k), 4.0, 0), () => M.TYPES[k].where, "vec red"));
    ups.push(s => {
      k = M.cycle(s, 'types', 3).k; light(k);
      M.TYPES.forEach((t, i) => { const q = Math.sin(Math.PI * frac(M.clk(s, 'types') / t.p)) ** 2; grp[i].scale.set(1 - 0.14 * q, 1 + 0.08 * q, 1 + 0.08 * q); });
    });
  }

  // ---------- from the muscle to the sarcomere, each level lit in turn ----------
  {
    const X = ST.hierarchy, at = i => X - 14 + 7 * i, lists = [];
    M.LEVELS.forEach((l, i) => {
      const g = asm(l.key, root, { title: l.name, sub: l.is }); const G = new THREE.Group(); G.position.set(at(i), 2, 0); g.add(G);
      if (l.key === 'muscle') { ball(G, 1, [0, 0, 0], { name: "근복", s: [2.4, 1.2, 1.2] }); stick(G, V(-2.3, 0, 0), V(-3.3, 0, 0), 0.3, { r2: 0.15, pal: 'base', name: "힘줄" }); stick(G, V(2.3, 0, 0), V(3.0, 0, 0), 0.3, { r2: 0.15, pal: 'base', name: "힘줄" }); }
      if (l.key === 'fascicle') for (let j = 0; j < 7; j++) { const a = TAU * j / 6, r = j ? 0.6 : 0; part(G, cyl(0.32, 4.4, 20), { name: "근섬유", pos: [0, r * Math.cos(a), r * Math.sin(a)], rot: RX }); }
      if (l.key === 'fiber') { part(G, cyl(0.7, 4.6, 32), { name: "근섬유", rot: RX, mat: fader('paper', 0.45) }); for (let j = 0; j < 4; j++) ball(G, 0.16, [-1.6 + j, 0.62, 0.2], { pal: 'base', name: "원자핵", s: [1.6, 0.6, 0.8] });
        for (let j = 0; j < 5; j++) { const a = TAU * j / 5; part(G, cyl(0.16, 4.4, 14), { name: "근원섬유", pos: [0, 0.32 * Math.cos(a), 0.32 * Math.sin(a)], rot: RX }); } }
      if (l.key === 'myofibril') { part(G, cyl(0.38, 4.6, 24), { name: "근원섬유", rot: RX }); for (let j = 0; j < 10; j++) part(G, cyl(0.39, 0.22, 24), { pal: j % 2 ? 'paper' : 'dark', name: j % 2 ? "I대" : "A대", pos: [-2.1 + 0.47 * j, 0, 0], rot: RX }); }
      if (l.key === 'sarcomere') { for (const s of [-1, 1]) slab(G, 0.1, 1.6, 1.0, [1.3 * s, 0, 0], { pal: 'dark', name: "Z선" });
        for (const y of [-0.45, 0, 0.45]) { stick(G, V(-0.75, y, 0), V(0.75, y, 0), 0.07, { pal: 'blue', name: "굵은 필라멘트(미오신)" }); for (const s of [-1, 1]) stick(G, V(1.3 * s, y + 0.22, 0), V(0.35 * s, y + 0.22, 0), 0.03, { name: "가는 필라멘트(액틴)" }); } }
      lists.push(meshes(G));
      if (i) stick(root, V(at(i - 1) + 2.6, 2, 0), V(at(i) - 2.4, 2, 0), 0.03, { pal: 'dark', tone: 'lo', name: "포함 내용" });
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.LEVELS.map((l, i) => mark(l.name, () => V(at(i), -0.3, 1.6))), live(() => V(at(k), 4.2, 0), () => M.LEVELS[k].is, "vec red"));
    ups.push(s => { k = M.cycle(s, 'hierarchy', M.LEVELS.length).k; light(k); });
  }

  // ---------- the sliding filament: a sarcomere shortening ----------
  {
    const X = ST.sarcomere, Y = 3, K = 4, rows = [-1.2, -0.4, 0.4, 1.2];
    const z = asm('zdisc', root, { title: "Z선", sub: "근원섬유마디의 양 끝이며, 가는 필라멘트가 여기에 고정되어 있습니다" });
    const Z = [-1, 1].map(s => { const m = slab(z, 0.22, 3.4, 2, [X, Y, 0], { pal: 'dark', name: "Z선" }); m.userData.home = null; return m; });
    const th = asm('thick', root, { title: "굵은 필라멘트(미오신)", sub: "가운데에서 M선에 고정되어 있으며, 머리가 액틴을 당깁니다" });
    for (const y of rows) { stick(th, V(X - M.SARC.thick * K / 2, Y + y, 0), V(X + M.SARC.thick * K / 2, Y + y, 0), 0.16, { pal: 'blue', name: "굵은 필라멘트" });
      for (let j = 0; j < 12; j++) { const x = X + (j < 6 ? -1 : 1) * (0.7 + 0.45 * (j % 6)); ball(th, 0.11, [x, Y + y + 0.2, 0], { pal: 'blue', name: "미오신 머리" }); } }
    slab(th, 0.08, 3.2, 1.6, [X, Y, 0], { pal: 'dark', name: "M선" });
    const tn = asm('thin', root, { title: "가는 필라멘트(액틴)", sub: "Z선에 고정되어 있으며 M선 쪽으로 미끄러집니다" });
    const thin = [];
    for (const y of [...rows.map(r => r + 0.4), rows[0] - 0.4]) for (const s of [-1, 1]) { const m = part(tn, cyl(0.07, M.SARC.thin * K, 12), { pal: 'red', name: "가는 필라멘트", rot: RX, mat: RED }); m.userData.home = null; thin.push([m, y, s]); }
    let L = M.SARC.rest;
    const half = () => L * K / 2, b = () => M.bands(L);
    labels.push(mark("Z선", () => V(X - half(), Y + 2.2, 0), 'tick'), live(() => V(X + half(), Y + 2.2, 0), () => "Z선", 'tick'), mark("M선", () => V(X, Y - 2.2, 0), 'tick'),
      live(() => V(X, Y + 3.0, 0), () => `A대(미오신의 길이): 변하지 않음`, "vec blue"),
      live(() => V(X + half() - b().I * K / 4, Y - 2.9, 0), () => `I대 ${b().I.toFixed(1)}`, "vec red"),
      live(() => b().H > 0.05 ? V(X, Y - 2.9, 0) : null, () => `H대 ${b().H.toFixed(1)}`, 'tick'),
      live(() => V(X, Y + 3.9, 0), () => `근원섬유마디 ${L.toFixed(2)} (그림 단위, 예시)`, 'board'));
    ups.push(s => {
      L = M.lenAt(M.U(s, 'sarcomere'));
      Z[0].position.set(X - half(), Y, 0); Z[1].position.set(X + half(), Y, 0);
      for (const [m, y, sg] of thin) m.position.set(X + sg * (half() - M.SARC.thin * K / 2), Y + y, 0);
    });
  }

  // ---------- the cross-bridge cycle ----------
  {
    const X = ST.crossbridge, gap = 1.2, AY = 4.2, MY = 1.2;
    const ac = asm('actin', root, { title: "가는 필라멘트", sub: "액틴 구슬과 그 결합 부위를 덮은 트로포미오신" });
    const beads = [], N = 15;
    for (let j = 0; j < N; j++) { const m = ball(ac, 0.5, [0, AY, 0], { pal: 'red', name: "액틴", mat: RED }); m.userData.home = null; beads.push(m); }
    const tp = asm('tropomyosin', root, { title: "트로포미오신과 트로포닌", sub: "칼슘이 트로포닌에 결합할 때까지 결합 부위를 막습니다" });
    const trop = part(tp, cyl(0.1, N * gap, 12), { pal: 'dark', name: "트로포미오신", rot: RX }); trop.userData.home = null;
    const my = asm('myosin', root, { title: "미오신", sub: "굵은 필라멘트와 경첩에 달린 머리 하나" });
    stick(my, V(X - 6, MY, 0), V(X + 6, MY, 0), 0.32, { pal: 'blue', name: "굵은 필라멘트" });
    const neck = part(my, cyl(0.12, 1, 12), { pal: 'blue', name: "미오신 목" }); neck.userData.home = null;
    const head = ball(my, 0.5, [X, 3, 0], { pal: 'blue', tone: 'hi', name: "미오신 머리", s: [1, 0.7, 0.8] }); head.userData.home = null;
    const io = asm('ions', root, { title: "칼슘과 ATP", sub: "근소포체에서 나온 Ca²⁺, 그리고 떨어지고 다시 젖혀지는 데 쓰이는 ATP" });
    const ca = swarm(io, TOKEN, 4, { pal: 'red', tone: 'hi', name: "칼슘 이온", o: [X, 5, 0], r: 6 });
    const atp = ball(io, 0.22, [X, 2, 0], { pal: 'blue', name: "ATP" }); atp.userData.home = null;
    const P = V(X - 0.6, MY + 0.3, 0.4), T1 = V();
    let u = 0, k = 0;
    labels.push(mark('actin', () => V(X - 6.8, AY, 0), "vec red"), mark('myosin', () => V(X - 6.8, MY, 0), "vec blue"), live(() => V(X, AY + 2.2, 0), () => M.STEPS[k].say, 'board'));
    ups.push(s => {
      u = M.U(s, 'crossbridge'); k = M.stepAt(u);
      const st = M.STEP, attach = smooth(st, 2 * st, u), stroke = smooth(2 * st, 3 * st, u), det = smooth(3 * st, 3.6 * st, u), cock = smooth(4 * st, 5 * st, u);
      const shift = gap * stroke;   // the filament moves one bead per stroke, so the pattern repeats exactly; the end beads fade
      beads.forEach((m, j) => { m.position.set(X - (N - 1) * gap / 2 + j * gap - shift, AY, 0); m.scale.setScalar(0.5 * (j === 0 ? 1 - stroke : j === N - 1 ? stroke : 1) + 1e-3); });
      trop.position.set(X, AY + 0.15, 0.45 - 0.35 * smooth(0, st, u) * (1 - smooth(0.92, 1, u)));
      const a = u < 2 * st ? 0.7 : u < 3 * st ? lerp(0.7, -0.7, stroke) : u < 4 * st ? -0.7 : lerp(-0.7, 0.7, cock);
      const reach = (u < st ? 1.6 : u < 3 * st ? lerp(1.6, 2.35, attach) : lerp(2.35, 1.6, det));
      const H = V(P.x + reach * Math.sin(a), P.y + reach * Math.cos(a), 0.4);
      head.position.copy(H); setStick(neck, P, H.clone().addScaledVector(V().subVectors(H, P).normalize(), -0.4));
      ca.begin(); for (let j = 0; j < 4; j++) { const f = smooth(0, st, u) * (1 - smooth(0.9, 1, u)); ca.put(X - 3 + 2 * j, lerp(AY + 2.5, AY + 0.55, f), 0.5, f > 0.02 ? 1 : 0); } ca.end();
      const af = smooth(3 * st - 0.04, 3 * st, u) * (1 - smooth(4.6 * st, 5 * st, u)); atp.visible = af > 0.02; atp.position.copy(H).add(V(0.5, -0.4, 0.3)); atp.scale.setScalar(0.22 * Math.max(af, 0.01));
    });
  }

  // ---------- twitch, summation and tetanus ----------
  {
    const X = ST.twitch;
    const B = graphBoard(root, { at: [X - 9, -0.5, 0], x: [0, 1], y: [0, 1.8], unit: [18, 3.4], grid: [0.1, 0.2], ticks: [0.2, 0.4] });
    const tg = asm('tension', root, { title: "근육 장력", sub: "1초 동안 근육에 걸리는 힘(예시)" });
    const cv = liveCurve(B, tg, { pal: 'red', r: 0.05, name: "장력" });
    const hd = dot(tg, { r: 0.14, pal: 'red', name: "현재" }); hd.userData.home = null;
    const sg = asm('stimuli', root, { title: "자극", sub: "각각 운동 뉴런에서 온 활동 전위입니다" });
    const ticks = M.STIM.map(t => { const r = rod(sg, { pal: 'blue', r: 0.04, name: "자극" }); setRod(r, B.P(t, -0.18, 0.05), B.P(t, 0, 0.05)); return r; });
    let t = 0;
    labels.push(...B.tickLabels({ xName: "시간 (s)", yName: 'tension' }), mark('illustrative', () => B.P(1, 1.8).add(V(-1, 0.4, 0))),
      live(() => B.P(0.5, 1.8).add(V(0, 1.0, 0)), () => M.phaseAt(t), 'board'), mark('stimuli', () => B.P(0, -0.1).add(V(-1.4, 0, 0)), "vec blue"));
    ups.push(s => {
      t = 0.999 * M.U(s, 'twitch'); cv.visible = t > 0.01; if (cv.visible) cv.set(M.tensionAt, 0, t);
      putAt(B, hd, t, M.tensionAt(t), 0.1); ticks.forEach((r, i) => { r.visible = M.STIM[i] <= t; });
    });
  }

  // ---------- energy sources over two minutes of hard work ----------
  {
    const X = ST.energy;
    const B = graphBoard(root, { at: [X - 9, -0.5, 0], x: [0, M.SPAN], y: [0, 1.1], unit: [0.15, 5], grid: [10, 0.1], ticks: [20, 0.5] });
    const lists = [];
    M.SOURCES.forEach(src => { const g = asm(src.key, root, { title: src.name, sub: `${src.lasts} 지속` }); const c = curve(B, g, src.f, 0, M.SPAN, { pal: 'ink', r: 0.05, name: src.name }); lists.push(meshes(c)); });
    const light = lighter(lists, RED);
    const nw = asm('now', root, { title: "운동을 시작한 뒤의 시간", sub: "일을 시작한 뒤 흐른 시간(초)" });
    const cur = rod(nw, { pal: 'dark', r: 0.03, name: "현재" });
    const PEAK = [0.5, 4, 30, 110];
    let k = 0, t = 0;
    labels.push(...B.tickLabels({ xName: "힘든 일을 한 시간(초)", yName: "공급된 ATP의 비율" }), mark('illustrative', () => B.P(M.SPAN, 1.1).add(V(-1, 0.4, 0))),
      ...M.SOURCES.map((src, i) => live(() => B.P(PEAK[i], src.f(PEAK[i])).add(V(i === 0 ? 1.4 : 0.6, 0.45, 0)), () => src.name.toLowerCase(), i === k ? "vec red" : 'tick')));
    ups.push(s => {
      t = M.SPAN * M.U(s, 'energy'); setRod(cur, B.P(t, 0, 0.05), B.P(t, 1.1, 0.05));
      let best = 0; M.SOURCES.forEach((src, i) => { if (src.f(t) > M.SOURCES[best].f(t)) best = i; }); k = best; light(k);
    });
  }

  // ---------- the forearm as a third-class lever ----------
  {
    const X = ST.lever, S = 0.22, E0 = V(X - 2, 3, 0), SH = V(X - 2, 9, 0);
    const hu = asm('humerus', root, { title: "윗팔", sub: "위팔뼈: 위팔두갈래근이 여기서 당깁니다" });
    stick(hu, SH, E0, 0.35, { name: "상완골" });
    const fu = asm('fulcrum', root, { title: "받침점", sub: "팔꿈치 관절" });
    ball(fu, 0.5, E0.toArray(), { pal: 'dark', name: "팔꿈치(받침점)" });
    const fa = asm('forearm', root, { title: "아래팔", sub: "지레: 노뼈와 자뼈" });
    const F = new THREE.Group(); F.position.copy(E0); fa.add(F);
    stick(F, V(0, 0, 0), V(M.ARM.load * S, 0, 0), 0.28, { r2: 0.2, name: "아래팔" });
    const ld = asm('load', root, { title: "짐", sub: `손에 든 ${M.ARM.kg} kg의 무게(가상)` });
    const wt = ball(ld, 0.6, [0, 0, 0], { pal: 'blue', name: "무게" }); wt.userData.home = null;
    const bi = asm('biceps', root, { title: "위팔두갈래근", sub: "힘: 팔꿈치 가까이에 붙습니다" });
    const mus = part(bi, cyl(0.38, 1, 20, 0.2), { pal: 'red', name: "위팔두갈래근", mat: RED }); mus.userData.home = null;
    const aE = arrow(bi, 'red', { r: 0.09, head: 0.5, headR: 0.24, name: "힘" }), aL = arrow(ld, 'blue', { r: 0.09, head: 0.5, headR: 0.24, name: "하중(무게)" });
    let ang = 0;
    const ins = V(), hand = V();
    labels.push(mark('fulcrum', () => E0.clone().add(V(-1.2, -0.6, 0)), 'tick'), live(() => ins.clone().add(V(-0.6, 0.9, 0)), () => `힘 ${Math.round(M.EFFORT_N)} N`, "vec red"),
      live(() => hand.clone().add(V(0.8, -1.6, 0)), () => `하중 ${Math.round(M.LOAD_N)} N`, "vec blue"), live(() => V(X + 3, 10.4, 0), () => `팔꿈치 굽힘 ${Math.round(ang)}°`, 'board'));
    ups.push(s => {
      ang = M.angleAt(M.U(s, 'lever')); const a = ang * Math.PI / 180;
      F.rotation.z = a; const dir = V(Math.cos(a), Math.sin(a), 0);
      ins.copy(E0).addScaledVector(dir, M.ARM.effort * S); hand.copy(E0).addScaledVector(dir, M.ARM.load * S);
      wt.position.copy(hand).add(V(0, -0.7, 0));
      setStick(mus, SH.clone().add(V(0.4, -0.6, 0.3)), ins.clone().add(V(0, 0, 0.3)));
      setArrow(aE, ins.clone().add(V(0, 0, 0.8)), V().subVectors(SH, ins).normalize().multiplyScalar(2.6));
      setArrow(aL, hand.clone().add(V(0, -1.4, 0)), V(0, -1.6, 0));
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
