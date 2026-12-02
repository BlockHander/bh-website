// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// The gut, its glands, villi and molecules as paper solids (../body.js). Colour code: red is what the page is about
// (the organ lit, the squeeze, the enzyme's cut, blood capillaries, ATP); blue the second thing (the enzyme, lacteals and
// fat, bile, the meal's fat share). Every moving thing runs on loops whose periods divide the scene's run, so the
// motion never jumps.
import * as THREE from 'three';
import { part, shadeMat } from '../engine/parts.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, swarm, along, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { tract: 0, esoph: 36, enzymes: 72, villi: 108, ducts: 146, atp: 182, kcal: 218 };

const T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const still = m => { m.userData.home = null; return m; };
const RING = new THREE.TorusGeometry(1, 0.12, 10, 36);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: the tract and its helpers on a see-through body ----------
  {
    const X = ST.tract, by = {}, z = 0.25;
    const bd = asm('bodyD', root, { title: "몸", sub: "투명하게 그림" });
    person(bd, { pos: [X, 0, 0], mat: fader('paper', 0.25) });
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.ORGANS.find(o => o.key === k).name, sub: M.ORGANS.find(o => o.key === k).does }));
    ball(g('mouth'), 0.2, [X, 7.95, 0.5], { name: "입", s: [1.2, 0.5, 0.6] });
    stick(g('esophagus'), V(X, 7.8, 0.1), V(X + 0.15, 6.45, z), 0.09, { name: "식도" });
    ball(g('stomach'), 0.5, [X + 0.55, 6.15, z], { name: "위", s: [1.3, 0.85, 0.6] });
    ball(g('liver'), 0.6, [X - 0.55, 6.35, z + 0.1], { name: "간", s: [1.5, 0.7, 0.6] }); ball(g('liver'), 0.12, [X - 0.35, 5.95, z + 0.4], { name: "쓸개" });
    ball(g('pancreas'), 0.22, [X + 0.25, 5.65, z - 0.1], { name: "이자", s: [2.6, 0.55, 0.6] });
    const SI = []; for (let i = 0; i <= 40; i++) { const a = i * 0.9; SI.push(V(X + 0.45 * Math.sin(a) * (1 - i / 80), 5.35 - 0.95 * i / 40 + 0.1 * Math.cos(a), z + 0.15 + 0.1 * Math.cos(a))); }
    tube(g('small'), [V(X + 0.6, 5.85, z), ...SI], 0.07, { name: "작은창자", seg: 200 });
    const LI = [V(X - 0.75, 4.45, z), V(X - 0.8, 5.0, z), V(X - 0.75, 5.5, z), V(X, 5.62, z + 0.1), V(X + 0.75, 5.5, z), V(X + 0.8, 5.0, z), V(X + 0.7, 4.4, z), V(X + 0.2, 4.1, z)];
    tube(g('large'), LI, 0.13, { name: "큰창자" });
    stick(g('rectum'), V(X + 0.2, 4.1, z), V(X, 3.75, 0), 0.1, { name: "곧창자와 항문" });
    const light = lighter(M.ORGANS.map(o => meshes(by[o.key])), RED);
    const AT = { mouth: [0.9, 8.0], esophagus: [0.9, 7.2], stomach: [1.6, 6.3], liver: [-2.4, 6.6], pancreas: [1.6, 5.6], small: [1.4, 4.8], large: [-2.6, 5.1], rectum: [1.0, 3.6] };
    let k = 0;
    labels.push(live(() => { const a = AT[M.ORGANS[k].key]; return V(X + a[0], a[1], 0.6); }, () => M.ORGANS[k].name.toLowerCase(), "vec red"),
      live(() => V(X - 3.6, 10.4, 0), () => M.ORGANS[k].does, 'board'));
    ups.push(s => { k = M.cycle(s, 'tract', M.ORGANS.length).k; light(k); });
  }

  // ---------- 8.1 peristalsis down the esophagus ----------
  {
    const X = ST.esoph, top = 9.5, bot = 1.5;
    const es = asm('esoTube', root, { title: "식도", sub: "민무늬근(맨 위쪽은 골격근) 층" });
    stick(es, V(X, bot, 0), V(X, top, 0), 0.75, { name: "식도", mat: fader('paper', 0.3) });
    for (let i = 0; i < 9; i++) { const r = part(es, RING, { name: "돌림근", pos: [X, bot + 0.5 + i * (top - bot - 1) / 8, 0], mat: fader('paper', 0.5) }); r.rotation.x = Math.PI / 2; r.scale.setScalar(0.78); }
    const st = asm('stomachE', root, { title: "위", sub: `pH ${M.PH[0]}–${M.PH[1]}의 유미즙` });
    ball(st, 2.1, [X + 1.6, bot - 1.6, 0], { name: "위", s: [1.3, 0.9, 0.7], mat: fader('paper', 0.35) });
    const sq = asm('squeeze', root, { title: "짜내기", sub: "돌림근이 음식 덩어리 뒤에서 수축하고 앞에서 이완합니다" });
    const ring = still(part(sq, RING, { pal: 'red', name: "수축하는 근육" })); ring.rotation.x = Math.PI / 2;
    const bo = asm('bolus', root, { title: "음식 덩어리", sub: "씹어서 적신 음식 덩어리" });
    const bolus = still(ball(bo, 0.6, [X, top, 0], { pal: 'dark', name: "음식 덩어리", s: [1, 1.3, 1] }));
    let u = 0;
    labels.push(mark('esophagus', () => V(X - 2.6, 8.4, 0), 'tick'), mark('stomach', () => V(X + 3.6, bot - 0.6, 0), 'tick'), mark('bolus', () => V(X + 1.0, bolus.position.y + 0.3, 0), 'tick'),
      mark('squeeze', () => V(X - 2.2, ring.position.y, 0), "vec red"), live(() => V(X - 3, 11.2, 0), () => u < 0.85 ? "연동 운동: 수축의 물결이 음식 덩어리를 아래로 밉니다" : "아래 식도 조임근이 열립니다: 위로 들어갑니다", 'board'));
    ups.push(s => { u = M.U(s, 'esoph'); const y = lerp(top, bot - 0.6, smooth(0, 0.95, u)); bolus.position.y = y; bolus.visible = u < 0.97;
      ring.position.set(X, Math.min(top, y + 1.2), 0); ring.scale.setScalar(lerp(0.55, 0.7, 0.5 + 0.5 * Math.sin(u * 40))); });
  }

  // ---------- 8.2 chemical digestion: polymers cut into monomers ----------
  {
    const X = ST.enzymes, Y = 5, by = {};
    const g = k => by[k] || (by[k] = asm(k, root, { title: `${M.SPLIT.find(p => p.key === k).name} → ${M.SPLIT.find(p => p.key === k).into}`, sub: M.SPLIT.find(p => p.key === k).enzyme }));
    const unitsC = Array.from({ length: 6 }, (_, i) => still(ball(g('carb'), 0.45, [X - 3 + 1.2 * i, Y, 0], { name: "포도당 단위" })));
    const unitsP = Array.from({ length: 6 }, (_, i) => still(ball(g('prot'), 0.32 + 0.1 * (i % 3), [X - 3 + 1.2 * i, Y, 0], { pal: i % 2 ? 'paper' : 'base', name: "아미노산" })));
    const gly = still(slab(g('fat'), 0.5, 2.2, 0.5, [X - 2, Y, 0], { pal: 'base', name: "글리세롤" }));
    const fas = [-0.8, 0, 0.8].map(dy => still(stick(g('fat'), V(0, 0, 0), V(4, 0, 0), 0.12, { name: "지방산" })));
    const bonds = asm('enzymeD', root, { title: "효소", sub: "각 소화 효소는 한 종류의 결합을 끊으며 물을 더합니다(가수분해)" });
    const enz = still(ball(bonds, 0.6, [X, Y + 1.6, 0], { pal: 'blue', name: "효소", s: [1.4, 1, 1] }));
    let k = 0;
    labels.push(live(() => V(X - 3.6, Y + 3.6, 0), () => `${M.SPLIT[k].name} → ${M.SPLIT[k].into}`, "vec red"), live(() => V(X, Y - 2.6, 0), () => M.SPLIT[k].enzyme, 'tick'),
      mark('enzyme', () => enz.position.clone().add(V(1.2, 0.5, 0)), "vec blue"));
    ups.push(s => { const c = M.cycle(s, 'enzymes', M.SPLIT.length); k = c.k; const f = M.cutAt(c.u);
      by.carb.visible = k === 0; by.prot.visible = k === 1; by.fat.visible = k === 2;
      unitsC.forEach((m, i) => m.position.set(X - 3 + 1.2 * i + (i - 2.5) * 0.5 * f, Y - 0.25 * f * (i % 2), 0));
      unitsP.forEach((m, i) => m.position.set(X - 3 + 1.2 * i + (i - 2.5) * 0.5 * f, Y + 0.25 * f * (i % 2), 0));
      fas.forEach((m, i) => m.position.set(X + 0.3 + 1.4 * f, Y + (i - 1) * (0.8 + 0.5 * f), 0));
      gly.position.set(X - 2 - 0.4 * f, Y, 0);
      enz.position.set(lerp(X - 3.6, X + 3.6, c.u), Y + 1.4, 0.3); });
  }

  // ---------- 8.3 villi: absorption into capillaries and lacteals ----------
  {
    const X = ST.villi, Y = 1.5, H = 4.4;
    const wl = asm('wall', root, { title: "창자벽", sub: "주름이 있고 융털로 덮였으며, 각 세포는 미세융털로 덮여 있습니다" });
    slab(wl, 13, 0.8, 2.4, [X, Y - 0.4, 0], { name: "벽" });
    const vl = asm('villus', root, { title: "융털", sub: "손가락 모양 돌기, 각각 모세혈관 그물과 암죽관이 있습니다" });
    const cp = asm('capV', root, { title: "모세혈관", sub: "당, 아미노산, 물을 흡수합니다: 먼저 간으로(간문맥)" });
    const lc = asm('lacteal', root, { title: "암죽관", sub: "림프 모세관: 지방(킬로미크론 상태)을 흡수합니다" });
    const XS = [-5, -2.5, 0, 2.5, 5];
    for (const dx of XS) { stick(vl, V(X + dx, Y, 0), V(X + dx, Y + H, 0), 0.85, { name: "융털", mat: fader('paper', 0.35) }); ball(vl, 0.85, [X + dx, Y + H, 0], { name: "융털 끝", mat: fader('paper', 0.35) });
      tube(cp, [V(X + dx - 0.5, Y, 0.2), V(X + dx - 0.5, Y + H, 0.2), V(X + dx, Y + H + 0.5, 0.2), V(X + dx + 0.5, Y + H, 0.2), V(X + dx + 0.5, Y, 0.2)], 0.08, { pal: 'red', name: "모세혈관" });
      stick(lc, V(X + dx, Y - 0.2, 0), V(X + dx, Y + H, 0), 0.14, { pal: 'blue', name: "암죽관" }); }
    const nu = asm('nutrients', root, { title: "영양분", sub: "작은 분자(어두운색)는 혈액으로, 지방(파랑)은 암죽관으로" });
    const sm = swarm(nu, TOKEN, 10, { pal: 'dark', tone: 'hi', name: "포도당 또는 아미노산", o: [X, 5, 0], r: 9 }), ft = swarm(nu, TOKEN, 5, { pal: 'blue', tone: 'hi', name: "지방", o: [X, 5, 0], r: 9 });
    labels.push(mark('villus', () => V(X - 6.6, Y + H + 1.0, 0), 'tick'), mark('capillary', () => V(X + 5.8, Y + 2.4, 0.4), "vec red"), mark('lacteal', () => V(X + 3.2, Y + 1.2, 0.4), "vec blue"),
      mark("내강(음식이 있는 쪽)", () => V(X - 2, Y + H + 3.0, 0), 'tick'),
      live(() => V(X - 6, Y + H + 4.4, 0), () => `표면적 약 ${M.SI.area} m²: 주름, 융털, 미세융털이 ${M.SI.fold}배 넘게 늘립니다`, 'board'));
    ups.push(s => { const t = M.clk(s, 'villi'); sm.begin(); ft.begin();
      for (let j = 0; j < 10; j++) { const f = frac(t / 3 + j / 10), dx = XS[j % 5] + (j < 5 ? -0.5 : 0.5); sm.put(X + dx, lerp(Y + H + 2.6, Y + 0.6, f), 0.4, 1.2 * ends(f, 0.1)); }
      for (let j = 0; j < 5; j++) { const f = frac(t / 6 + j / 5); ft.put(X + XS[j], lerp(Y + H + 2.6, Y + 0.2, f), 0.15, 1.4 * ends(f, 0.1)); }
      sm.end(); ft.end(); });
  }

  // ---------- 8.4 bile and pancreatic juice into the duodenum ----------
  {
    const X = ST.ducts, by = {};
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.DUCTS.find(d => d.key === k).name, sub: M.DUCTS.find(d => d.key === k).does }));
    ball(g('bile'), 2.2, [X - 3.4, 7.4, -0.5], { name: "간", s: [1.4, 0.75, 0.7] });
    ball(g('bile'), 0.55, [X - 2.2, 5.6, 0.3], { name: "쓸개", s: [0.8, 1.4, 0.8] });
    const BD = [V(X - 2.8, 6.4, 0.3), V(X - 1.6, 5.4, 0.3), V(X - 0.6, 3.6, 0.3), V(X + 0.1, 2.4, 0.3)];
    tube(g('bile'), BD, 0.13, { name: "총담관" });
    ball(g('juice'), 0.75, [X + 3.2, 2.6, -0.2], { name: "이자", s: [3.2, 0.6, 0.6] });
    const PD = [V(X + 4.8, 2.6, 0.3), V(X + 2.4, 2.5, 0.3), V(X + 0.9, 2.4, 0.3), V(X + 0.1, 2.4, 0.3)];
    tube(g('juice'), PD, 0.11, { name: "이자관" });
    ball(g('cck'), 1.4, [X + 1.6, 6.3, 0], { name: "위", s: [1.3, 1, 0.7] });
    const DU = [V(X + 0.6, 5.3, 0), V(X - 0.5, 4.2, 0), V(X - 0.7, 2.5, 0), V(X, 1.2, 0), V(X + 1.6, 0.6, 0), V(X + 3.2, 1.0, 0)];
    tube(g('cck'), DU, 0.45, { name: "십이지장", mat: fader('paper', 0.6) });
    const light = lighter(M.DUCTS.map(d => meshes(by[d.key])), RED);
    const fl = asm('flowsD', root, { title: "오가는 것", sub: "담즙(파랑), 이자액(빨강), 유미즙(어두운색)" });
    const bb = swarm(fl, TOKEN, 4, { pal: 'blue', tone: 'hi', name: "담즙", o: [X, 4, 0], r: 8 }), pj = swarm(fl, TOKEN, 4, { pal: 'red', tone: 'hi', name: "이자액", o: [X, 4, 0], r: 8 }), ch = swarm(fl, TOKEN, 5, { pal: 'dark', tone: 'hi', name: "유미즙", o: [X, 4, 0], r: 8 });
    let k = 0;
    labels.push(mark('liver', () => V(X - 5.6, 8.8, 0), 'tick'), mark('gallbladder', () => V(X - 4.8, 5.0, 0), 'tick'), mark('pancreas', () => V(X + 3.8, 3.6, 0), 'tick'),
      mark('stomach', () => V(X + 3.2, 7.4, 0), 'tick'), mark('duodenum', () => V(X - 2.8, 1.6, 0), 'tick'),
      live(() => V(X - 5, 11.0, 0), () => `${M.DUCTS[k].name}: ${M.DUCTS[k].does}`, 'board'));
    ups.push(s => { k = M.cycle(s, 'ducts', M.DUCTS.length).k; light(k); const t = M.clk(s, 'ducts'); bb.begin(); pj.begin(); ch.begin();
      for (let j = 0; j < 4; j++) { const f = frac(t / 2 + j / 4); along(BD, f, T1); bb.put(T1.x, T1.y, T1.z + 0.2, 1.2 * ends(f, 0.1)); along(PD, f, T1); pj.put(T1.x, T1.y, T1.z + 0.2, 1.2 * ends(f, 0.1)); }
      for (let j = 0; j < 5; j++) { const f = frac(t / 3 + j / 5); along(DU, f, T1); ch.put(T1.x, T1.y, T1.z + 0.5, 1.6 * ends(f, 0.08)); }
      bb.end(); pj.end(); ch.end(); });
  }

  // ---------- 8.5 cellular respiration: ATP from one glucose ----------
  {
    const X = ST.atp, Y = 5;
    const gl = asm('glucoseA', root, { title: "포도당", sub: "탄소 6개: 세포질에서 해당 과정으로 둘로 쪼개집니다" });
    ball(gl, 0.6, [X - 6, Y + 3, 0], { name: "포도당" });
    ball(gl, 0.42, [X - 4.4, Y + 3.6, 0], { name: "피루브산" }); ball(gl, 0.42, [X - 4.4, Y + 2.4, 0], { name: "피루브산" });
    const mi = asm('mito', root, { title: "미토콘드리아", sub: "기질에서 크렙스 회로, 접힌 안쪽 막에서 전자 전달계" });
    ball(mi, 1.6, [X - 0.6, Y + 3, 0], { name: "미토콘드리아", s: [1.8, 1, 0.8], mat: fader('paper', 0.4) });
    for (let i = 0; i < 5; i++) stick(mi, V(X - 2.6 + i, Y + 1.8 + (i % 2) * 0.3, 0), V(X - 2.6 + i, Y + 3.6 + (i % 2) * 0.3, 0), 0.12, { name: "크리스타(안쪽 막의 주름)" });
    const by = {}; const g = k => by[k] || (by[k] = asm(k, root, { title: M.ATP.find(a => a.key === k).name, sub: `ATP ${M.ATP.find(a => a.key === k).n}; ${M.ATP.find(a => a.key === k).where}` }));
    const BX = [X - 3.5, X - 1, X + 1.5], bars = M.ATP.map((a, i) => { slab(g(a.key), 1.4, 0.06, 0.6, [BX[i], -0.6, 0], { pal: 'board', name: "염기" }); return still(slab(g(a.key), 1.2, 1, 0.5, [BX[i], 0, 0], { pal: 'red', name: `ATP ${a.name}` })); });
    const scale = 0.12;
    let n = 0;
    labels.push(mark('glucose', () => V(X - 7.2, Y + 4.0, 0), 'tick'), mark("피루브산 2", () => V(X - 4.0, Y + 4.6, 0), 'tick'), mark('mitochondrion', () => V(X + 1.8, Y + 4.8, 0), 'tick'),
      ...M.ATP.map((a, i) => mark(`${a.n}`, () => V(BX[i] - 0.1, -0.6 + a.n * scale + 0.4, 0), "vec red")), ...M.ATP.map((a, i) => mark(a.key === 'glyc' ? 'glycolysis' : a.key === 'krebs' ? "크렙스 회로" : "전자 전달", () => V(BX[i] - 0.6, -1.2, 0), 'tick')),
      live(() => V(X - 7, Y + 6.6, 0), () => `포도당 하나에서 약 ${M.ATP_TOTAL} ATP 중 ${Math.floor(n)}`, 'board'));
    ups.push(s => { n = M.atpAt(M.U(s, 'atp')); let left = n;
      M.ATP.forEach((a, i) => { const h = Math.max(Math.min(left, a.n), 0.001) * scale; left -= a.n; bars[i].scale.y = h; bars[i].position.y = -0.6 + h / 2; }); });
  }

  // ---------- 8.6 energy in food ----------
  {
    const X = ST.kcal, s0 = 0.6;
    const pg = asm('perGram', root, { title: "1 g당 에너지", sub: `탄수화물 ${M.KCAL.carb}, 단백질 ${M.KCAL.prot}, 지방 ${M.KCAL.fat} kcal` });
    const keys = ['carb', 'prot', 'fat'], BX = [X - 5.5, X - 3.8, X - 2.1];
    keys.forEach((k, i) => slab(pg, 1.2, M.KCAL[k] * s0, 0.6, [BX[i], M.KCAL[k] * s0 / 2, 0], { pal: k === 'fat' ? 'blue' : 'paper', name: `${k} kcal/g` }));
    const ml = asm('meal', root, { title: "예시 식사(가상)", sub: `탄수화물 ${M.MEAL.carb} g, 단백질 ${M.MEAL.prot} g, 지방 ${M.MEAL.fat} g: ${M.mealKcal(M.MEAL)} kcal` });
    const sc = 0.018, mx = X + 3.2, parts = keys.map(k => still(slab(ml, 1.8, 1, 0.7, [mx, 0, 0], { pal: k === 'fat' ? 'blue' : k === 'prot' ? 'base' : 'paper', name: `${k} kcal` })));
    let f = 0;
    labels.push(mark('carbohydrate', () => V(BX[0] - 0.4, -0.5, 0), 'tick'), mark('protein', () => V(BX[1], -0.5, 0), 'tick'), mark('fat', () => V(BX[2], -0.5, 0), 'tick'),
      ...keys.map((k, i) => mark(`${M.KCAL[k]}`, () => V(BX[i] - 0.1, M.KCAL[k] * s0 + 0.4, 0), k === 'fat' ? "vec blue" : 'tick')), mark("1 g당 kcal", () => V(X - 6, 6.6, 0), 'axis'),
      ...keys.map((k, i) => live(() => V(mx + 2.8, (keys.slice(0, i).reduce((a, q) => a + M.MEAL[q] * M.KCAL[q], 0) + M.MEAL[k] * M.KCAL[k] / 2) * sc, 0), () => f > (i + 1) / 4 ? `${M.MEAL[k]} g × ${M.KCAL[k]} = ${M.MEAL[k] * M.KCAL[k]}` : '', k === 'fat' ? "vec blue" : 'tick')),
      live(() => V(mx - 0.8, M.mealKcal(M.MEAL) * sc + 0.7, 0), () => f > 0.8 ? `${M.mealKcal(M.MEAL)} kcal` : '', "vec red"));
    ups.push(s => { f = M.U(s, 'kcal'); let y = 0;
      keys.forEach((k, i) => { const h = Math.max(M.MEAL[k] * M.KCAL[k] * sc * smooth(i / 4, (i + 1) / 4, f), 0.001); parts[i].scale.y = h; parts[i].position.y = y + h / 2; y += h; }); });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
