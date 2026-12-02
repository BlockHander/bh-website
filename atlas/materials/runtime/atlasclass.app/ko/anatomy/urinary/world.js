// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The kidneys, a nephron and the buffer as paper solids (../body.js). Colour code: red is what the page is about (the
// organ or part lit, blood, the step lit, H⁺); blue the second thing (filtrate and urine, water, bicarbonate). Every
// moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, swarm, along, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { organs: 0, nephron: 36, filter: 74, reabs: 110, adh: 148, raas: 186, ph: 228 };

const T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const still = m => { m.userData.home = null; return m; };
// a nephron's path, from the capsule to the bottom of the collecting duct, at (X, 0)
const wig = (a, b, n = 3, amp = 0.35) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return V(lerp(a.x, b.x, t), lerp(a.y, b.y, t) + amp * Math.sin(t * n * Math.PI), 0); });
const nephron = X => ({
  pct: wig(V(X - 4.3, 7.2, 0), V(X - 1.8, 6.6, 0)),
  loop: [V(X - 1.8, 6.6, 0), V(X - 1.7, 3.5, 0), V(X - 1.5, 1.0, 0), V(X - 1.0, 0.5, 0), V(X - 0.5, 1.0, 0), V(X - 0.4, 3.5, 0), V(X - 0.4, 6.4, 0)],
  dct: wig(V(X - 0.4, 6.4, 0), V(X + 1.8, 7.4, 0), 3, 0.3),
  duct: [V(X + 1.8, 7.4, 0), V(X + 2.4, 8.4, 0), V(X + 2.4, 3, 0), V(X + 2.4, -0.6, 0)],
});

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: the urinary organs ----------
  {
    const X = ST.organs, by = {}, z = -0.1;
    const bd = asm('bodyU', root, { title: "몸", sub: "투명하게 그림" });
    person(bd, { pos: [X, 0, 0], mat: fader('paper', 0.25) });
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.ORGANS.find(o => o.key === k).name, sub: M.ORGANS.find(o => o.key === k).does }));
    for (const s of [-1, 1]) { ball(g('kidneys'), 0.32, [X + 0.55 * s, 5.45 + (s < 0 ? -0.1 : 0), z], { name: s < 0 ? "오른쪽 신장" : "왼쪽 신장", s: [0.7, 1.15, 0.6] });
      tube(g('ureters'), [V(X + 0.45 * s, 5.1, z), V(X + 0.42 * s, 4.6, z), V(X + 0.2 * s, 4.15, z + 0.2)], 0.035, { name: "요관" }); }
    ball(g('bladder'), 0.28, [X, 4.05, 0.3], { name: "방광", s: [1.1, 0.9, 0.9] });
    stick(g('urethra'), V(X, 3.8, 0.3), V(X, 3.55, 0.35), 0.04, { name: "요도" });
    const light = lighter(M.ORGANS.map(o => meshes(by[o.key])), RED);
    const AT = { kidneys: [1.2, 5.6], ureters: [1.1, 4.7], bladder: [0.8, 4.0], urethra: [0.6, 3.4] };
    let k = 0;
    labels.push(live(() => { const a = AT[M.ORGANS[k].key]; return V(X + a[0], a[1], 0.6); }, () => M.ORGANS[k].name.toLowerCase(), "vec red"),
      live(() => V(X - 2.6, 9.6, 0), () => M.ORGANS[k].does, 'board'));
    ups.push(s => { k = M.cycle(s, 'organs', M.ORGANS.length).k; light(k); });
  }

  // ---------- 9.1 a nephron, part by part ----------
  {
    const X = ST.nephron, P = nephron(X), by = {};
    const bg = asm('regions', root, { title: "겉질과 속질", sub: "네프론 고리와 집합관이 속질로 파고듭니다" });
    slab(bg, 9.5, 3.6, 0.2, [X - 0.6, 7.2, -0.8], { pal: 'board', name: "겉질" }); slab(bg, 9.5, 5.6, 0.2, [X - 0.6, 2.4, -0.8], { pal: 'base', name: "연수", mat: fader('base', 0.5) });
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.PARTS.find(p => p.key === k).name, sub: M.PARTS.find(p => p.key === k).does }));
    for (let i = 0; i < 7; i++) { const a = i * 0.9; ball(g('glom'), 0.32, [X - 5.2 + 0.35 * Math.cos(a), 7.3 + 0.35 * Math.sin(a), 0.2 * Math.sin(2 * a)], { name: "사구체 모세혈관" }); }
    ball(g('capsule'), 0.95, [X - 5.1, 7.3, 0], { name: "사구체 주머니", mat: fader('paper', 0.35) });
    tube(g('pct'), P.pct, 0.2, { name: "근위 세뇨관(곡세뇨관)" }); tube(g('loop'), P.loop, 0.16, { name: "네프론 고리" });
    tube(g('dct'), P.dct, 0.18, { name: "원위 세뇨관(곡세뇨관)" }); tube(g('duct'), P.duct, 0.26, { name: "집합관" });
    const light = lighter(M.PARTS.map(p => meshes(by[p.key])), RED);
    const fl = asm('filtrateN', root, { title: "여과액", sub: "주머니에서 집합관으로 흐릅니다" });
    const PATH = [V(X - 4.3, 7.2, 0), ...P.pct.slice(1), ...P.loop.slice(1), ...P.dct.slice(1), ...P.duct.slice(1)];
    const tk = swarm(fl, TOKEN, 10, { pal: 'blue', tone: 'hi', name: "여과액", o: [X, 4, 0], r: 9 });
    const AT = { glom: [-6.8, 8.4], capsule: [-6.8, 6.0], pct: [-3.6, 8.2], loop: [-3.6, 2.0], dct: [0.4, 8.2], duct: [3.2, 4.0] };
    let k = 0;
    labels.push(live(() => { const a = AT[M.PARTS[k].key]; return V(X + a[0], a[1], 0.4); }, () => M.PARTS[k].name.toLowerCase(), "vec red"),
      mark('cortex', () => V(X + 4.4, 8.6, 0), 'tick'), mark('medulla', () => V(X + 4.4, 4.0, 0), 'tick'),
      live(() => V(X - 5.4, 10.4, 0), () => M.PARTS[k].does, 'board'));
    ups.push(s => { k = M.cycle(s, 'nephron', M.PARTS.length).k; light(k); const t = M.clk(s, 'nephron'); tk.begin();
      for (let j = 0; j < 10; j++) { const f = frac(t / 9 + j / 10); along(PATH, f, T1); tk.put(T1.x, T1.y, T1.z + 0.25, 1.2 * ends(f, 0.05)); } tk.end(); });
  }

  // ---------- 9.2 filtration at the glomerulus ----------
  {
    const X = ST.filter, C = V(X, 5, 0);
    const cp = asm('capsuleF', root, { title: "사구체 주머니", sub: "안쪽 벽이 모세혈관을 감싸며, 여과액이 그 틈에 모입니다" });
    ball(cp, 3.2, C.toArray(), { name: "사구체 주머니", mat: fader('paper', 0.25) });
    stick(cp, V(C.x + 2.9, C.y - 1.0, 0), V(C.x + 6, C.y - 1.6, 0), 0.5, { name: "근위 세뇨관(시작 부분)", mat: fader('paper', 0.4) });
    const gl = asm('glomF', root, { title: "사구체", sub: "높은 압력의 혈액: 들세동맥이 날세동맥보다 넓습니다" });
    const CAP = Array.from({ length: 25 }, (_, i) => { const a = i * 0.75; return V(C.x - 0.2 + 1.5 * Math.cos(a) * (0.6 + 0.4 * Math.sin(i * 0.5)), C.y + 1.4 * Math.sin(a) * (0.6 + 0.4 * Math.cos(i * 0.3)), 0.6 * Math.sin(2 * a)); });
    tube(gl, [V(X - 6, C.y + 1.6, 0), V(X - 3, C.y + 0.8, 0), ...CAP, V(X - 3, C.y - 0.8, 0), V(X - 6, C.y - 1.4, 0)], 0.22, { pal: 'red', name: "사구체 모세혈관", seg: 220 });
    const pr = asm('passes', root, { title: "통과하는 것", sub: "물과 작은 용질(파랑)은 주머니로, 단백질과 세포(어두운 색)는 혈액에 남습니다" });
    const sm = swarm(pr, TOKEN, 8, { pal: 'blue', tone: 'hi', name: "물과 작은 용질", o: C.toArray(), r: 8 }), big = swarm(pr, TOKEN, 5, { pal: 'dark', tone: 'hi', name: "단백질 또는 혈액 세포", o: C.toArray(), r: 8 });
    labels.push(mark("들세동맥(들어옴)", () => V(X - 7.4, C.y + 2.4, 0), "vec red"), mark("날세동맥(나감)", () => V(X - 7.4, C.y - 2.2, 0), 'tick'), mark('capsule', () => V(C.x + 1.0, C.y + 3.6, 0), 'tick'),
      mark("세뇨관으로", () => V(C.x + 4.2, C.y - 2.4, 0), "vec blue"),
      live(() => V(X - 5.5, 10.6, 0), () => `GFR 약 ${M.GFR.men} mL/min: ${M.GFR.men} × ${M.MIN_DAY} min ≈ 하루 여과액 ${M.FILT_L} L`, 'board'));
    ups.push(s => { const t = M.clk(s, 'filter'); sm.begin(); big.begin();
      for (let j = 0; j < 8; j++) { const f = frac(t / 3 + j / 8), a = j * 0.8; const r = lerp(0.9, 2.6, smooth(0, 0.6, f)), out = smooth(0.6, 1, f);
        sm.put(C.x + r * Math.cos(a) * (1 - out) + lerp(0, 4.2, out), C.y + r * Math.sin(a) * (1 - out) + lerp(0, -1.4, out), 0.5, 1.2 * ends(f, 0.1)); }
      for (let j = 0; j < 5; j++) { const f = frac(t / 3 + j / 5); along(CAP, f, T1); big.put(T1.x, T1.y, T1.z + 0.15, 1.6); }
      sm.end(); big.end(); });
  }

  // ---------- 9.3 reabsorption: the volume left along the tubule ----------
  {
    const X = ST.reabs, P = nephron(X);
    const nf = asm('tubuleR', root, { title: "세뇨관", sub: "근위 세뇨관, 고리, 원위 세뇨관, 집합관" });
    tube(nf, P.pct, 0.2, { name: "근위 세뇨관(곡세뇨관)" }); tube(nf, P.loop, 0.16, { name: "네프론 고리" }); tube(nf, P.dct, 0.18, { name: "원위 세뇨관(곡세뇨관)" }); tube(nf, P.duct, 0.26, { name: "집합관" });
    ball(nf, 0.95, [X - 5.1, 7.3, 0], { name: "사구체 주머니", mat: fader('paper', 0.35) });
    const pc = asm('peritub', root, { title: "세뇨관 주위 모세혈관", sub: "세뇨관이 재흡수하는 것을 되가져갑니다" });
    tube(pc, [V(X - 4.6, 8.4, -0.4), V(X - 2, 8.0, -0.4), V(X, 8.2, -0.4), V(X + 2, 8.6, -0.4)], 0.12, { pal: 'red', name: "세뇨관 주위 모세혈관" });
    const rb = asm('reabsorbed', root, { title: "재흡수됨", sub: `여과액의 약 ${M.REABS}%가 혈액으로 돌아갑니다` });
    const back = swarm(rb, TOKEN, 8, { pal: 'blue', tone: 'hi', name: "돌아가는 물과 용질", o: [X, 7, 0], r: 8 });
    const vb = asm('volumeR', root, { title: "남은 양", sub: "세뇨관에 아직 남아 있는 여과액의 비율(예시)" });
    const bars = M.SEGS.map((sg, i) => { slab(vb, 1.0, 0.05, 0.4, [X + 5 + i * 1.3, -0.6, 0], { pal: 'board', name: "염기" }); return still(slab(vb, 0.8, 1, 0.4, [X + 5 + i * 1.3, 0, 0], { pal: 'blue', name: sg[0] })); });
    let u = 0;
    labels.push(mark("세뇨관 주위 모세혈관", () => V(X - 4.6, 9.2, 0), "vec red"), mark("포도당: 거의 전부 여기서 되돌아갑니다", () => V(X - 3.4, 5.6, 0.3), 'tick'), mark('urine', () => V(X + 2.8, -1.0, 0), "vec blue"),
      ...M.SEGS.map((sg, i) => mark(`${Math.round(sg[1] * 100)}%`, () => V(X + 4.8 + i * 1.3, -0.6 + 6 * sg[1] + 0.4, 0), 'tick')), mark("남은 양", () => V(X + 5.4, 6.8, 0), 'axis'),
      live(() => V(X - 5.4, 11, 0), () => `하루 여과액 약 ${M.FILT_L} L 중 약 ${M.URINE[0]}–${M.URINE[1]} L가 소변으로 나갑니다`, 'board'));
    ups.push(s => { u = M.U(s, 'reabs'); const t = M.clk(s, 'reabs'); back.begin();
      for (let j = 0; j < 8; j++) { const f = frac(t / 2 + j / 8), x = lerp(X - 4, X + 1.6, j / 7); back.put(x, lerp(7.0, 8.3, f), lerp(0, -0.4, f), 1.2 * ends(f, 0.15)); } back.end();
      bars.forEach((b, i) => { const g = smooth(i / 6, (i + 1) / 6, u), h = Math.max(6 * M.SEGS[i][1], 0.03) * g + 0.001; b.scale.y = h; b.position.y = -0.6 + h / 2; }); });
  }

  // ---------- 9.4 ADH and the collecting duct ----------
  {
    const X = ST.adh, Y0 = 0, Y1 = 9;
    const md = asm('medullaU', root, { title: "짠 속질", sub: "깊이 내려갈수록 더 짜며, 네프론 고리가 그 상태를 유지합니다" });
    for (let i = 0; i < 5; i++) slab(md, 9, 1.8, 0.2, [X, Y0 + 0.9 + 1.8 * i, -1], { pal: 'base', name: "연수", mat: fader('base', 0.15 + 0.12 * (4 - i)) });
    const cd = asm('ductA', root, { title: "집합관", sub: "ADH가 있으면 세포가 아쿠아포린(물 통로)을 끼워 넣습니다" });
    stick(cd, V(X, Y1, 0), V(X, Y0, 0), 0.9, { name: "집합관", mat: fader('paper', 0.4) });
    const aq = asm('aquaporins', root, { title: "아쿠아포린", sub: "ADH가 있을 때 끼워 넣어지는 물 통로" });
    const ch = [-1, 1].flatMap(s => [2, 4, 6, 8].map(y => still(slab(aq, 0.25, 0.5, 0.5, [X + 0.95 * s, y, 0], { pal: 'blue', name: "아쿠아포린" }))));
    const wt = asm('waterA', root, { title: "물", sub: "삼투로 관에서 짠 속질로 빠져나갑니다" });
    const w = swarm(wt, TOKEN, 12, { pal: 'blue', tone: 'hi', name: "물", o: [X, 4, 0], r: 8 });
    const ur = asm('urineA', root, { title: "소변", sub: "ADH가 있으면 진하고, 없으면 묽습니다" });
    const drop = swarm(ur, TOKEN, 6, { pal: 'dark', tone: 'hi', name: "소변", o: [X, 4, 0], r: 8 });
    let a = 0;
    labels.push(mark("집합관", () => V(X - 3.6, Y1 + 0.4, 0), 'tick'), mark('saltier', () => V(X + 4.6, 0.8, 0), 'tick'), mark('aquaporins', () => V(X + 1.6, 8.4, 0.4), "vec blue"),
      live(() => V(X - 4.4, Y1 + 2.2, 0), () => a > 0.5 ? "ADH 많음(탈수): 물 통로가 들어가고 물이 빠져나감: 적고 진한 소변" : "ADH 적음(수분 충분): 물 통로가 적음: 많고 묽은 소변", 'board'));
    ups.push(s => { const u = M.U(s, 'adh'), t = M.clk(s, 'adh'); a = M.adhAt(u);
      ch.forEach(m => { m.visible = a > 0.05; m.scale.set(1, a + 1e-3, 1); });
      w.begin(); for (let j = 0; j < 12; j++) { const f = frac(t / 2 + j / 12), sd = j % 2 ? 1 : -1, y = 2 + 2 * (j % 4); w.put(X + sd * lerp(0.5, 3.4, f), y, 0.2, 1.3 * ends(f, 0.15) * smooth(0.2, 0.6, a)); } w.end();
      drop.begin(); for (let j = 0; j < 6; j++) { const f = frac(t / 3 + j / 6); drop.put(X + 0.2 * Math.sin(j * 2), lerp(Y1 - 0.5, Y0 + 0.3, f), 0.3, lerp(1.6, 0.9, a) * ends(f, 0.08)); } drop.end(); });
  }

  // ---------- 9.5 the renin–angiotensin–aldosterone system ----------
  {
    const X = ST.raas, by = {};
    const POS = [[-5, 8.6], [-5, 5.6], [-5, 2.6], [0, 2.6], [5, 2.6], [5, 7.4]];
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.RAAS.find(r => r.key === k).name, sub: M.RAAS.find(r => r.key === k).say }));
    const SHAPE = { lowbp: 'slab', renin: 'kidney', ace: 'lung', ang2: 'slab', aldo: 'gland', upbp: 'slab' };
    M.RAAS.forEach((r, i) => { const p = [X + POS[i][0], POS[i][1], 0], sh = SHAPE[r.key];
      if (sh === 'kidney') ball(g(r.key), 0.8, p, { name: "콩팥", s: [0.75, 1.2, 0.6] });
      else if (sh === 'lung') ball(g(r.key), 0.9, p, { name: "폐", s: [1.2, 1.1, 0.6] });
      else if (sh === 'gland') { ball(g(r.key), 0.8, [p[0], p[1] - 0.4, 0], { name: "콩팥", s: [0.75, 1.2, 0.6] }); ball(g(r.key), 0.4, [p[0], p[1] + 0.8, 0], { name: "부신", s: [1.2, 0.7, 0.8] }); }
      else slab(g(r.key), 2.4, 1.0, 0.5, p, { name: r.name }); });
    const light = lighter(M.RAAS.map(r => meshes(by[r.key])), RED);
    const ar = asm('raasArrows', root, { title: "연쇄", sub: "각 단계가 다음 단계를 일으키고, 마지막 단계가 첫 단계를 끕니다" });
    const arrows = POS.map((p, i) => { const q = POS[(i + 1) % POS.length], a = arrow(ar, i === POS.length - 1 ? 'blue' : 'dark', { name: "단계", r: 0.05, head: 0.35, headR: 0.18 });
      const A = V(X + p[0], p[1], 0.5), B = V(X + q[0], q[1], 0.5), d = B.clone().sub(A), L = d.length(); setArrow(a, A.clone().addScaledVector(d, 1.2 / L), d.multiplyScalar((L - 2.4) / L)); return a; });
    let k = 0;
    labels.push(...M.RAAS.map((r, i) => mark(r.key === 'lowbp' ? "낮은 혈압" : r.key === 'upbp' ? "혈압 상승" : r.key === 'renin' ? "신장: 레닌" : r.key === 'ace' ? "폐: ACE" : r.key === 'ang2' ? "안지오텐신 II" : "부신: 알도스테론", () => V(X + POS[i][0] - 1.0, POS[i][1] - 1.5, 0), 'tick')),
      mark('feedback', () => V(X - 0.6, 9.4, 0), "vec blue"),
      live(() => V(X - 6, 11.4, 0), () => `${M.RAAS[k].name}: ${M.RAAS[k].say}`, 'board'));
    ups.push(s => { k = M.cycle(s, 'raas', M.RAAS.length).k; light(k); });
  }

  // ---------- 9.6 the bicarbonate buffer and blood pH ----------
  {
    const X = ST.ph, Y = 3;
    const bc = asm('bicarb', root, { title: "중탄산 이온(HCO₃⁻)", sub: "염기: H⁺을 흡수합니다" });
    const ca = asm('carbonic', root, { title: "탄산(H₂CO₃)", sub: "산: CO₂와 물로 만들어집니다" });
    const hb = Array.from({ length: 20 }, (_, i) => still(ball(bc, 0.28, [X - 5 + 0.7 * (i % 5), Y + 0.7 * Math.floor(i / 5), 0], { pal: 'blue', name: "중탄산 이온" })));
    const ha = Array.from({ length: 20 }, (_, i) => still(ball(ca, 0.28, [X + 1.6 + 0.7 * (i % 5), Y + 0.7 * Math.floor(i / 5), 0], { pal: 'red', name: "탄산" })));
    const sc = asm('phScale', root, { title: "혈액 pH", sub: `${M.PH_RANGE[0]}과 ${M.PH_RANGE[1]} 사이로 유지됩니다` });
    const x0 = X - 5, ux = 14, P = ph => x0 + (ph - 6.9) * ux;
    slab(sc, (7.6 - 6.9) * ux, 0.25, 0.4, [P(7.25), Y - 2, 0], { pal: 'board', name: "pH 눈금" });
    slab(sc, (M.PH_RANGE[1] - M.PH_RANGE[0]) * ux, 0.35, 0.45, [P((M.PH_RANGE[0] + M.PH_RANGE[1]) / 2), Y - 2, 0.02], { pal: 'blue', name: "정상 범위" });
    const needle = still(stick(sc, V(0, -0.6, 0), V(0, 0.6, 0), 0.08, { pal: 'red', name: "현재 pH" }));
    let r = M.RATIO, u = 0;
    labels.push(mark('HCO₃⁻', () => V(X - 5.4, Y + 3.6, 0), "vec blue"), mark('H₂CO₃', () => V(X + 1.4, Y + 3.6, 0), "vec red"),
      ...[7.0, 7.2, 7.4, 7.6].map(p => mark(p.toFixed(1), () => V(P(p) - 0.2, Y - 2.8, 0), 'tick')), mark('pH', () => V(P(7.6) + 0.6, Y - 2.8, 0), 'axis'),
      live(() => V(X - 5, Y + 4.8, 0), () => `비율 ${r.toFixed(0)} : 1, pH = ${M.PKA} + log(${r.toFixed(0)}) = ${M.phOf(r).toFixed(2)}`, 'board'),
      live(() => V(X - 2, Y + 6.0, 0), () => M.phSay(u), 'tick'));
    ups.push(s => { u = M.U(s, 'ph'); r = M.ratioAt(u);
      hb.forEach((m, i) => { m.visible = i < Math.round(r); });
      ha.forEach((m, i) => { m.visible = i < 1; });
      needle.position.set(P(Math.max(6.9, Math.min(7.6, M.phOf(r)))), Y - 2, 0.3); });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
