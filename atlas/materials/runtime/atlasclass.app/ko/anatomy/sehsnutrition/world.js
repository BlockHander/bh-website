// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Bodies, cells and molecules as paper solids (../body.js); graphs on graph paper (../kit.js).
// Colour code: red is what the page is about (water lost, sodium, energy released, the phosphate passed on, lactate
// and the anaerobic share, the oxygen debt repaid); blue the second thing (water taken in, grams of food, fiber, ATP
// made, oxygen and the aerobic share). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, swarm, person, along, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { body: 0, balance: 40, sweat: 80, cell: 120, macros: 160, gut: 200, glycogen: 240, atp: 280, glyco: 320, aerobic: 360, share: 400, lactate: 440, epoc: 480 };

const TAU = 2 * Math.PI, RX = [0, 0, Math.PI / 2];
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const free = m => { m.userData.home = null; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red'), BLUE = shadeMat('blue');
  let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  // ---------- opener: a 70 kg body and where its water is ----------
  {
    const X = ST.body, PX = X - 5, CX = X + 3.2, K = 0.125, W = 3.4, D = 2.4;
    const pg = asm('person', root, { title: "몸", sub: `${M.BM} kg, 그중 약 ${100 * M.TBW_FRAC}%가 물` });
    person(pg, { pos: [PX, 0, 0], tone: 'lo', mat: fader('paper', 0.6) });
    const drops = swarm(pg, TOKEN, 16, { pal: 'blue', tone: 'mid', name: "물", o: [PX, 6, 0], r: 8 });
    const lists = [], mids = [];
    let y = 0;
    M.COMPART.forEach(c => {
      const g = asm(c.key, root, { title: c.name, sub: c.is }), h = c.L * K;
      const pal = { icf: 'paper', isf: 'base', plasma: 'blue', solids: 'dark' }[c.key];
      slab(g, W, h - 0.08, D, [CX, y + h / 2, 0], { pal, name: c.name, mat: c.key === 'solids' ? fader('dark', 0.35) : undefined });
      mids.push(y + h / 2); y += h; lists.push(meshes(g));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.COMPART.map((c, i) => mark(`${c.name} · ${M.f(c.L, 1)} ${c.key === 'solids' ? 'kg' : 'L'}`, () => V(CX + W / 2 + 6.4, mids[i], 0), 'tick')),
      mark(`${M.BM} kg`, () => V(PX, 9.6, 0), 'board'), mark(`물 ${M.f(M.TBW, 0)} L`, () => V(CX, y + 0.8, 0), 'board'),
      live(() => V(CX - W / 2 - 2.6, mids[k], 1.4), () => M.COMPART[k].name.toLowerCase(), "vec red"));
    ups.push(s => {
      k = M.cycle(s, 'body', 4).k; light(k);
      const c = M.clk(s, 'body') / M.RUN.body;
      drops.begin();
      for (let i = 0; i < 8; i++) { const t = frac(4 * c + i / 8); drops.put(PX + 0.2, lerp(11.2, 8.0, t), 0.7, 0.9 * ends(t, 0.15)); }
      for (let i = 0; i < 8; i++) { const t = frac(2 * c + i / 8), sd = i % 2 ? 1 : -1; drops.put(PX + sd * lerp(2.1, 3.6, t), 4.6 + 0.3 * (i % 4), 0.3, 0.7 * ends(t, 0.15)); }
      drops.end();
    });
  }

  // ---------- daily water balance: a beam with water in on one pan, water out on the other ----------
  {
    const X = ST.balance, Y = 10, ARM = 5.6, K = 0.0021, HANG = 4.6;
    const bm = asm('beam', root, { title: "저울", sub: "안정 시 하루 동안 들어오는 물과 나가는 물" });
    stick(bm, V(X, 0.3, 0), V(X, Y, 0), 0.22, { name: "기둥" }); slab(bm, 3.4, 0.3, 2.2, [X, 0.15, 0], { pal: 'base', name: "염기" });
    const beam = free(part(bm, cyl(0.16, 2 * ARM, 16), { name: "보", rot: RX })); beam.position.set(X, Y, 0);
    const side = (key, list, s, pal, title, sub) => {
      const g = asm(key, root, { title, sub });
      const pan = free(slab(g, 3.6, 0.24, 2.6, [0, 0, 0], { pal: 'base', name: "접시" }));
      const ropes = [free(part(g, cyl(0.03, 1, 8), { pal: 'dark', name: "끈" })), free(part(g, cyl(0.03, 1, 8), { pal: 'dark', name: "끈" }))];
      const blocks = list.map(x => ({ x, m: free(slab(g, 2.8, 1, 2.0, [0, 0, 0], { pal, name: `${x.name}: ${x.mL} mL` })) }));
      return { s, pan, ropes, blocks, top: V(), mid: list.map(() => V()), shown: 0 };
    };
    const L = side('intake', M.IN, -1, 'blue', "들어오는 물", `하루 ${M.IN_TOT} mL`), R = side('output', M.OUT, 1, 'red', "나가는 물", `하루 ${M.OUT_TOT} mL`);
    const showAt = (u, i, a) => smooth(a + 0.1 * i, a + 0.1 * i + 0.08, u) * (1 - smooth(0.9, 0.98, u));
    labels.push(mark('in', () => V(X - ARM, Y + 1.2, 0), "vec blue"), mark('out', () => V(X + ARM, Y + 1.2, 0), "vec red"),
      ...[L, R].flatMap(S => S.blocks.map((b, i) => live(() => b.m.visible ? S.mid[i].clone().add(V(S.s * 1.9, 0, 0)) : null, () => `${b.x.name} ${b.x.mL}`, 'tick'))),
      live(() => V(X, Y + 2.6, 0), () => `들어옴 ${Math.round(L.shown)} mL · 나감 ${Math.round(R.shown)} mL`, 'board'));
    const tmp = V();
    ups.push(s => {
      const u = M.U(s, 'balance');
      for (const [S, a] of [[L, 0.05], [R, 0.38]]) S.shown = S.blocks.reduce((t, b, i) => t + b.x.mL * showAt(u, i, a), 0);
      const ang = THREE.MathUtils.degToRad(8) * (L.shown - R.shown) / M.IN_TOT;
      beam.rotation.z = Math.PI / 2 + ang;
      for (const S of [L, R]) {
        const end = V(X + S.s * ARM * Math.cos(ang), Y + S.s * ARM * Math.sin(ang), 0), py = end.y - HANG;
        S.pan.position.set(end.x, py, 0);
        setRod(S.ropes[0], end, tmp.set(end.x - 1.6, py, 0)); setRod(S.ropes[1], end, tmp.set(end.x + 1.6, py, 0));
        let yy = py + 0.12;
        S.blocks.forEach((b, i) => {
          const g = showAt(u, i, S === L ? 0.05 : 0.38), h = b.x.mL * K * g;
          b.m.visible = g > 0.01; b.m.scale.set(1, Math.max(h - 0.05, 0.01), 1); b.m.position.set(end.x, yy + h / 2, 0);
          S.mid[i].set(end.x, yy + h / 2, 0); yy += h;
        });
      }
    });
  }

  // ---------- sweat rate: an athlete on the scales, sweating, drinking from a bottle ----------
  {
    const X = ST.sweat, PX = X - 2.5, BX = X + 3.4, N = 28;
    const sc = asm('scale', root, { title: "저울", sub: "수건으로 물기를 닦고 같은 가벼운 옷차림으로 운동 전후에 체중을 잼" });
    slab(sc, 3.6, 0.4, 2.8, [PX, 0.2, 0], { pal: 'base', name: "저울" });
    const at = asm('athlete', root, { title: "선수", sub: `${M.RUNW.hours} h 달리기 전 ${M.f(M.RUNW.pre, 1)} kg (가상)` });
    person(at, { pos: [PX, 0.4, 0], tone: 'mid' });
    const sw = asm('sweatdrops', root, { title: "땀", sub: `달리는 동안 ${M.f(M.SWEAT_L, 2)} L 손실` });
    const drops = swarm(sw, TOKEN, N, { pal: 'red', tone: 'mid', name: "땀", o: [PX, 5, 0], r: 8 });
    const src = Array.from({ length: N }, (_, i) => i % 3 ? [PX + (rand() - 0.5) * 2.0, 4.8 + rand() * 2.8, 0.75] : [PX + (i % 2 ? 1 : -1) * (1.7 + 0.2 * rand()), 4.2 + 2.6 * rand(), 0.35]);
    const bt = asm('bottle', root, { title: "음료", sub: `달리는 동안 ${M.RUNW.drink} L 마심` });
    part(bt, cyl(0.95, 4.2, 28), { name: "병", pos: [BX, 2.1, 0], mat: fader('paper', 0.3) });
    part(bt, cyl(0.4, 0.5, 20), { pal: 'dark', name: "뚜껑", pos: [BX, 4.45, 0] });
    const fill = free(part(bt, cyl(0.86, 1, 28), { pal: 'blue', name: "물" }));
    let p = 0;
    labels.push(live(() => V(PX, 10.6, 0), () => `${M.f(M.RUNW.pre - M.MASS_LOSS * p, 1)} kg`, 'board'), mark('scales', () => V(PX + 2.6, 0.3, 1.2), 'tick'),
      live(() => V(BX, 5.6, 0), () => `마신 물 ${M.f(M.RUNW.drink * p, 2)} L`, "vec blue"), mark('sweat', () => V(PX + 1.6, 3.2, 1.2), "vec red"));
    ups.push(s => {
      const u = M.U(s, 'sweat'), c = M.clk(s, 'sweat') / M.RUN.sweat, act = smooth(0.04, 0.12, u) * (1 - smooth(0.66, 0.76, u));
      p = M.sweatAt(u);
      const h = 3.9 * (1 - p) + 0.02; fill.scale.y = h; fill.position.set(BX, 0.1 + h / 2, 0);
      drops.begin(); src.forEach(([x, y, z], i) => { const t = frac(3 * c + i / N); drops.put(x, lerp(y, 0.5, t * t), z + 0.4 * t, act * ends(t, 0.1)); }); drops.end();
    });
  }

  // ---------- dehydration and hyponatremia: a cell in plasma, its volume set by the plasma's sodium ----------
  {
    const X = ST.cell, Y = 4.5, R0 = 2.2, N = 44;
    const bg = asm('bath', root, { title: "혈장과 간질액", sub: "세포외액: 나트륨이 주된 용질" });
    slab(bg, 16, 9, 3.4, [X, Y, 0], { name: "세포외액", mat: fader('blue', 0.1), tone: 'lo' });
    const cg = asm('cell', root, { title: "체세포", sub: "물은 삼투로 막을 통과합니다" });
    const cell = free(ball(cg, 1, [X, Y, 0], { name: "세포", mat: fader('paper', 0.75) }));
    ball(cg, 0.7, [X, Y, 0], { pal: 'base', name: "원자핵" });
    const na = asm('sodium', root, { title: "나트륨 이온", sub: "Na⁺: 물을 세포 밖에 붙잡아 둡니다" });
    const ions = swarm(na, TOKEN, N, { pal: 'red', tone: 'hi', name: "나트륨 이온", o: [X, Y, 0], r: 9 });
    const pos = Array.from({ length: N }, () => { let x, y; do { x = (rand() - 0.5) * 14.4; y = (rand() - 0.5) * 7.6; } while (x * x + y * y < 3.4 * 3.4); return [X + x, Y + y, (rand() - 0.5) * 2.4, rand()]; });
    const wf = asm('waterflow', root, { title: "삼투로 이동하는 물", sub: "녹아 있는 입자가 더 많은 쪽으로" });
    const arrows = Array.from({ length: 6 }, () => arrow(wf, 'blue', { r: 0.08, head: 0.45, headR: 0.22, name: "물" }));
    let n = M.NA.normal, r = R0;
    const say = () => n > M.NA.hi ? "탈수: 혈장이 진해지고 물이 세포에서 빠져나감" : n < M.NA.lo ? "저나트륨혈증: 혈장이 묽어지고 물이 세포 안으로 밀려듦" : "정상: 들어오고 나가는 물이 균형을 이룹니다";
    labels.push(live(() => V(X, Y + 5.6, 0), () => `혈장 Na⁺ ${Math.round(n)} mmol/L`, 'board'), live(() => V(X, Y - 5.4, 0), say, 'mark'),
      live(() => V(X + r + 0.4, Y + r * 0.7, 1.5), () => `세포는 부피의 ${Math.round(100 * M.cellVol(n))}%`, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'cell'), c = M.clk(s, 'cell') / M.RUN.cell;
      n = M.naAt(u); r = R0 * (1 + 4 * (Math.cbrt(M.cellVol(n)) - 1));   // drawn 4× the real change, so it shows
      cell.scale.setScalar(r);
      const shown = Math.round(N * n / M.NA.dehyd);
      ions.begin(); pos.forEach(([x, y, z, ph], i) => { if (i < shown) ions.put(x + 0.3 * Math.sin(TAU * (2 * c + ph)), y + 0.3 * Math.cos(TAU * (c + ph)), z, 1.5); }); ions.end();
      const d = n - M.NA.normal, op = Math.min(Math.abs(d) / 4, 1);
      arrows.forEach((a, i) => {
        const th = TAU * i / 6 + 0.3, dir = V(Math.cos(th), Math.sin(th), 0);
        if (d > 0) setArrow(a, V(X, Y, 0.6).addScaledVector(dir, r + 0.2), dir.clone().multiplyScalar(1.6), op);
        else setArrow(a, V(X, Y, 0.6).addScaledVector(dir, r + 1.9), dir.clone().multiplyScalar(-1.6), op);
        a.visible = op > 0.03;
      });
    });
  }

  // ---------- a meal: grams of each macronutrient, and the energy each gives ----------
  {
    const X = ST.macros, C = 0.82, KC = 0.018, sets = [];
    M.MACROS.forEach((m, i) => {
      const g = asm(m.key, root, { title: m.name, sub: `그램당 ${m.kcal} kcal (${m.kJ} kJ)` });
      const cx = X - 6.5 + 6.5 * i, n = M.MEAL[m.key] / M.GRAM_CUBE;
      const cubes = Array.from({ length: n }, (_, j) => free(slab(g, C, C, C, [cx - 1.5 + 0.9 * (j % 2), 0.45 + 0.9 * Math.floor(j / 2), 0], { pal: 'blue', name: `${m.name.toLowerCase()} ${M.GRAM_CUBE} g`, r: 0.08 })));
      const bar = free(slab(g, 1.5, 1, 1.5, [cx + 1.3, 0, 0], { pal: 'red', name: `${m.name.toLowerCase()}에서 나오는 에너지` }));
      sets.push({ m, cx, cubes, bar, H: M.mealKcal(m.key) * KC, e: 0 });
    });
    const win = (u, i) => [0.05 + 0.26 * i, 0.27 + 0.26 * i];
    labels.push(...sets.map(S => mark(S.m.name, () => V(S.cx, -0.8, 1.4))), ...sets.map(S => mark(`${M.MEAL[S.m.key]} g × ${S.m.kcal} kcal/g`, () => V(S.cx, -1.6, 1.4), 'tick')),
      ...sets.map(S => live(() => S.e > 0.02 ? V(S.cx + 1.3, S.H * S.e + 0.7, 0) : null, () => `${Math.round(M.mealKcal(S.m.key) * S.e)} kcal`, "vec red")),
      live(() => V(X, 8.4, 0), () => `식사: ${Math.round(sets.reduce((a, S) => a + M.mealKcal(S.m.key) * S.e, 0))} kcal`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'macros'), out = 1 - smooth(0.92, 0.99, u);
      sets.forEach((S, i) => {
        const [a, b] = win(u, i), mid = a + 0.6 * (b - a);
        S.cubes.forEach((m, j) => { const q = smooth(a + (mid - a) * j / S.cubes.length, a + (mid - a) * (j + 1) / S.cubes.length, u) * out; m.visible = q > 0.01; m.scale.setScalar(Math.max(q, 0.01)); });
        S.e = smooth(mid, b, u) * out; S.bar.visible = S.e > 0.01; S.bar.scale.y = Math.max(S.H * S.e, 0.01); S.bar.position.y = S.H * S.e / 2;
      });
    });
  }

  // ---------- HL: the gut microbiome feeding on fiber, handing short-chain fatty acids to the gut wall ----------
  {
    const X = ST.gut, Y = 1, NM = 36, NS = 14;
    const wl = asm('wall', root, { title: "장벽", sub: "대장의 안쪽 벽(단순화)" });
    slab(wl, 18, 1.2, 4, [X, Y, 0], { name: "장벽" });
    for (let i = 0; i < 12; i++) for (const z of [-1, 1]) ball(wl, 0.6, [X - 8.2 + 1.5 * i + (z > 0 ? 0.75 : 0), Y + 0.7, z], { name: "내벽의 주름", s: [1, 0.8, 1] });
    const mc = asm('microbes', root, { title: "장내 미생물군", sub: "결장에 사는 수조 개의 세균과 그 밖의 미생물" });
    const bugs = swarm(mc, TOKEN, NM, { pal: 'paper', tone: 'mid', name: "장내 세균", o: [X, Y + 4, 0], r: 10 });
    const bp = Array.from({ length: NM }, () => [X + (rand() - 0.5) * 16, Y + 2.4 + rand() * 4, (rand() - 0.5) * 3, rand(), 1 + Math.floor(rand() * 2)]);
    const fb = asm('fiber', root, { title: "식이 섬유", sub: "우리 몸의 효소로 소화할 수 없는 식물성 탄수화물" });
    const strands = Array.from({ length: 4 }, (_, i) => free(tube(fb, Array.from({ length: 7 }, (_, j) => V(j * 0.5 - 1.5, 0.35 * Math.sin(j + i), 0.2 * Math.cos(j))), 0.12, { pal: 'blue', name: "식이 섬유", seg: 32 })));
    const sf = asm('scfa', root, { title: "짧은사슬 지방산", sub: "미생물이 식이섬유로 만듦: 장 안쪽 벽의 연료" });
    const scfa = swarm(sf, TOKEN, NS, { pal: 'red', tone: 'hi', name: "짧은사슬 지방산", o: [X, Y + 3, 0], r: 10 });
    labels.push(mark('microbes', () => V(X - 6, Y + 7.4, 0), 'mark'), mark('fiber', () => V(X + 7, Y + 7.4, 0), "vec blue"), mark("짧은사슬 지방산", () => V(X + 3, Y + 1.6, 2.2), "vec red"), mark("장벽", () => V(X - 7, Y - 1.2, 2.2), 'tick'));
    ups.push(s => {
      const c = M.clk(s, 'gut') / M.RUN.gut;
      bugs.begin(); bp.forEach(([x, y, z, ph, m]) => bugs.put(x + 0.5 * Math.sin(TAU * (m * c + ph)), y + 0.3 * Math.cos(TAU * (m * c + ph)), z, 1.6, 0.8, 0.8)); bugs.end();
      strands.forEach((m, i) => { const t = frac(c + i / 4); m.position.set(X - 9 + 18 * t, Y + 4.6 + 0.9 * Math.sin(1.7 * i), 0.4 * (i % 2 ? 1 : -1)); m.scale.setScalar(Math.max(ends(t, 0.08), 0.01)); });
      scfa.begin(); for (let i = 0; i < NS; i++) { const t = frac(2 * c + i / NS), x = X - 7 + 14 * ((i * 0.618) % 1); scfa.put(x, lerp(Y + 4.4, Y + 0.9, t), 0.2 * (i % 3 - 1), 1.3 * ends(t, 0.15)); } scfa.end();
    });
  }

  // ---------- carbohydrate loading: muscle glycogen over the race week (illustrative) ----------
  {
    const X = ST.glycogen;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.DAYS], y: [0, 2], unit: [2.2, 3.8], grid: [1, 0.25], ticks: [1, 0.5] });
    const wn = asm('window', root, { title: "로딩 기간", sub: `하루 ${M.LOADING.g[0]}–${M.LOADING.g[1]} g/kg을 ${M.LOADING.hours[0]}–${M.LOADING.hours[1]} h 동안` });
    region(B, wn, { pal: 'blue', opacity: 0.16 }).set(() => 0, () => 2, M.LOAD_FROM, M.DAYS);
    setRod(rod(wn, { pal: 'blue', r: 0.03, name: "로딩 시작", tone: 'mid' }), B.P(M.LOAD_FROM, 0, 0.04), B.P(M.LOAD_FROM, 2, 0.04));
    const nm = asm('normal', root, { title: "로딩하지 않을 때", sub: "일반 식단에서의 근육 글리코젠" });
    curve(B, nm, () => 1, 0, M.DAYS, { pal: 'dark', r: 0.04, tone: 'mid', name: "일반 식단" });
    const ld = asm('loaded', root, { title: "탄수화물 로딩을 하면", sub: "훈련을 줄이고, 탄수화물을 훨씬 많이 먹음" });
    const cv = liveCurve(B, ld, { pal: 'red', r: 0.06, name: "근육 글리코젠" });
    const hd = free(dot(ld, { r: 0.17, pal: 'red', name: "현재" }));
    let d = 0;
    labels.push(...B.tickLabels({ xName: "일(경기는 7일째)", yName: "근육 글리코젠(정상의 배수)" }), mark('illustrative', () => B.P(M.DAYS, 2).add(V(-1, 0.4, 0))),
      mark("훈련량을 줄이고 일반 식단 유지", () => B.P(2.6, 0.45, 0.1), 'tick'), mark('load', () => B.P((M.LOAD_FROM + M.DAYS) / 2, 0.45, 0.1), "vec blue"),
      live(() => B.P(d, M.glyAt(d), 0.1).add(V(0, 0.8, 0)), () => `정상의 ${M.f(M.glyAt(d), 2)}배`, "vec red"));
    ups.push(s => {
      d = M.DAYS * 0.999 * smooth(0.03, 0.85, M.U(s, 'glycogen'));
      cv.visible = d > 0.02; if (cv.visible) cv.set(M.glyAt, 0, d);
      putAt(B, hd, d, M.glyAt(d), 0.1);
    });
  }

  // ---------- ATP split, and rebuilt from phosphocreatine ----------
  {
    const X = ST.atp, Y = 5;
    const SLOT = V(X + 1.1, Y, 0), PI_AT = V(X + 3.2, Y + 3.4, 0), CR0 = V(X + 6.6, Y - 3.4, 0), PB0 = V(X + 5.3, Y - 3.4, 0), CRN = V(X + 3.6, Y - 1.1, 0), PBN = V(X + 2.4, Y - 0.6, 0), CRX = V(X + 7, Y - 6.2, 0);
    const ag = asm('atp', root, { title: "ATP(아데노신 삼인산)", sub: "근육이 직접 쓸 수 있는 유일한 에너지" });
    slab(ag, 1.8, 1.4, 1.2, [X - 5.2, Y, 0], { pal: 'base', name: "아데닌", r: 0.3 });
    ball(ag, 0.75, [X - 3.4, Y, 0], { name: "리보스", s: [1, 1, 0.8] });
    ball(ag, 0.5, [X - 1.6, Y, 0], { pal: 'dark', name: "인산" }); ball(ag, 0.5, [X - 0.25, Y, 0], { pal: 'dark', name: "인산" });
    const p3 = free(ball(ag, 0.5, SLOT.toArray(), { pal: 'red', name: "끝 인산(떨어져 나오면 Pi)" }));
    const pg = asm('pcr', root, { title: "포스포크레아틴(PCr)", sub: `근육에 저장됨: 전력 운동 약 ${M.PCR_S[0]}–${M.PCR_S[1]} s 동안 ATP를 다시 만듦` });
    const cr = free(slab(pg, 1.6, 1.0, 1.0, CR0.toArray(), { name: "크레아틴", r: 0.3 }));
    const pb = free(ball(pg, 0.5, PB0.toArray(), { pal: 'red', name: "크레아틴에 붙은 인산" }));
    const eg = asm('energy', root, { title: "방출된 에너지", sub: "ATP가 분해되면 미오신 머리, 펌프, 그 밖의 모든 작업이 움직임" });
    const en = arrow(eg, 'red', { r: 0.12, head: 0.6, headR: 0.3, name: "에너지" });
    let u = 0, k = 0;
    const P = V();
    labels.push(mark('adenine', () => V(X - 5.2, Y - 1.4, 0.8), 'tick'), mark('ribose', () => V(X - 3.4, Y - 1.4, 0.8), 'tick'),
      live(() => V(X - 1.6, Y + 1.6, 0), () => (u > 0.12 && u < 0.72) ? 'ADP' : 'ATP', 'board'),
      live(() => u > 0.14 && u < 0.4 ? p3.position.clone().add(V(0.9, 0.3, 0)) : null, () => "Pi", "vec red"),
      live(() => u > 0.16 && u < 0.4 ? V(X - 0.2, Y + 4.8, 0) : null, () => "수축을 위한 에너지", "vec red"),
      live(() => (u < 0.62 || u > 0.92) ? cr.position.clone().add(V(0, -1.1, 0.6)) : null, () => 'PCr', "vec red"),
      live(() => u > 0.72 && u < 0.86 ? cr.position.clone().add(V(0, -1.1, 0.6)) : null, () => "Cr", 'tick'),
      live(() => V(X, Y + 6.4, 0), () => M.ATP_STEPS[k].say, 'board'));
    ups.push(s => {
      u = M.U(s, 'atp'); k = M.atpStep(u);
      // the end phosphate leaves as Pi and fades; it reappears in the slot at the instant the PCr phosphate sits there
      if (u < 0.45) { P.lerpVectors(SLOT, PI_AT, smooth(0.1, 0.35, u)); p3.position.copy(P); p3.scale.setScalar(0.5 * (1 - smooth(0.35, 0.45, u)) + 1e-3); p3.visible = true; }
      else { p3.position.copy(SLOT); p3.visible = u >= 0.84; p3.scale.setScalar(0.5); }
      const app = smooth(0.4, 0.62, u), give = smooth(0.62, 0.78, u), away = smooth(0.78, 0.88, u), back = smooth(0.88, 1, u);
      if (u < 0.88) { cr.position.lerpVectors(CR0, CRN, app).lerp(CRX, away); cr.scale.setScalar(1 - away + 1e-3); }
      else { cr.position.copy(CR0); cr.scale.setScalar(back + 1e-3); }
      if (u < 0.84) { P.lerpVectors(PB0, PBN, app).lerp(SLOT, give); pb.position.copy(P); pb.visible = true; pb.scale.setScalar(0.5); }
      else { pb.position.copy(PB0); pb.visible = u >= 0.88; pb.scale.setScalar(0.5 * back + 1e-3); }
      const e = smooth(0.12, 0.2, u) * (1 - smooth(0.34, 0.42, u));
      en.visible = e > 0.02; setArrow(en, V(X + 0.2, Y + 0.8, 0.6), V(-0.4, 3.2 * e + 0.01, 0), e);
    });
  }

  // ---------- anaerobic glycolysis: glucose split to two pyruvate, then lactate ----------
  {
    const X = ST.glyco, Y = 5, G0 = V(X - 5, Y, 0);
    const gg = asm('glucose', root, { title: "포도당에서 피루브산, 젖산으로", sub: "근형질에서의 효소 열 단계, 산소 필요 없음" });
    const ring = Array.from({ length: 6 }, (_, i) => G0.clone().add(V(1.3 * Math.cos(TAU * i / 6 + Math.PI / 6), 1.3 * Math.sin(TAU * i / 6 + Math.PI / 6), 0)));
    const chainAt = (i, cx) => V(cx + 1.0 * ((i % 3) - 1), Y + (i < 3 ? 2 : -2), 0);
    const C = ring.map(p => free(ball(gg, 0.42, p.toArray(), { pal: 'ink', name: "탄소" })));
    const ta = asm('gatp', root, { title: "ATP", sub: `${M.GLY.used}개 소비, ${M.GLY.made}개 생성: 포도당 하나당 순 ${M.GLY.net}개` });
    const spent = [0, 1].map(() => free(ball(ta, 0.38, [0, 0, 0], { pal: 'blue', name: "소비된 ATP" })));
    const made = [0, 1, 2, 3].map(() => free(ball(ta, 0.38, [0, 0, 0], { pal: 'blue', name: "생성된 ATP" })));
    const lg = asm('lactate', root, { title: "젖산과 H⁺", sub: "피루브산이 NADH에서 수소를 받음: 남은 H⁺가 pH를 낮춤" });
    const hs = [0, 1].map(() => free(ball(lg, 0.26, [0, 0, 0], { pal: 'red', name: "H⁺ 이온" })));
    let u = 0, k = 0;
    const P = V(), mats = C.map(m => m.material);
    labels.push(live(() => V(X, Y + 5, 0), () => M.GLY_STEPS[k].short, 'board'),
      live(() => u < 0.45 ? G0.clone().add(V(0, -2.2, 0.6)) : null, () => 'glucose', 'mark'),
      live(() => u > 0.5 && u < 0.8 ? V(X + 1, Y + 3.2, 0) : null, () => "피루브산 ×2", 'mark'),
      live(() => u > 0.84 ? V(X + 6, Y + 3.2, 0) : null, () => "젖산 ×2", "vec red"),
      live(() => u > 0.6 ? V(X + 1.5, Y - 5.6, 0) : null, () => `${M.GLY.made} 생성 − ${M.GLY.used} 소비 = ATP ${M.GLY.net}`, "vec blue"));
    ups.push(s => {
      u = M.U(s, 'glyco'); k = M.glyStep(u);
      const fin = smooth(0, 0.05, u) * (1 - smooth(0.94, 1, u)), split = smooth(0.38, 0.5, u), go = smooth(0.76, 0.86, u);
      C.forEach((m, i) => { P.lerpVectors(ring[i], chainAt(i, X + 1), split).lerp(chainAt(i, X + 6), go); m.position.copy(P); m.scale.setScalar(0.42 * fin + 1e-3); m.material = u > 0.8 ? RED : mats[i]; });
      spent.forEach((m, i) => { const t = smooth(0.25, 0.38, u); m.position.copy(V(X - 9.5, Y + (i ? -3 : 3), 0)).lerp(G0, t); m.visible = t < 0.99 && u > 0.22; m.scale.setScalar(0.38 * (1 - smooth(0.32, 0.38, u)) + 1e-3); });
      made.forEach((m, i) => { const t = smooth(0.52 + 0.04 * i, 0.64 + 0.04 * i, u); m.position.copy(chainAt(i < 2 ? 1 : 4, X + 1)).lerp(V(X - 0.75 + 1.0 * i, Y - 4.4, 0), t); m.visible = t > 0.01 && u < 0.99; m.scale.setScalar(0.38 * fin + 1e-3); });
      hs.forEach((m, i) => { const t = smooth(0.82, 0.92, u); m.position.copy(chainAt(i ? 4 : 1, X + 6)).add(V(1.6 * t, (i ? -1 : 1) * 1.2 * t, 0.4)); m.visible = t > 0.01; m.scale.setScalar(0.26 * fin * t + 1e-3); });
    });
  }

  // ---------- the aerobic system: a mitochondrion taking in fuel and oxygen, giving out ATP ----------
  {
    const X = ST.aerobic, Y = 4.5, tmp = V();
    const mg = asm('mito', root, { title: "미토콘드리아", sub: "기질에서 연결 반응과 크레브스 회로, 크리스타에서 전자 전달" });
    ball(mg, 1, [X, Y, 0], { name: "외막", s: [6.6, 3.1, 3.1], mat: fader('paper', 0.3) });
    for (let j = 0; j < 6; j++) slab(mg, 0.24, 3.4, 3.2, [X - 4.5 + 1.8 * j, Y + (j % 2 ? 0.9 : -0.9), 0], { pal: 'base', name: "크리스타(안쪽 막의 주름)", tone: 'lo' });
    const stream = (key, title, sub, pal, pts, n, m) => { const g = asm(key, root, { title, sub }); return { sw: swarm(g, TOKEN, n, { pal, tone: 'hi', name: title, o: [X, Y, 0], r: 14 }), pts, n, m }; };
    const S = [
      stream('fuel', "들어오는 연료", "해당 과정에서 나온 피루브산과 지방산", 'ink', [V(X - 12, Y + 0.6, 0), V(X - 6.4, Y + 0.3, 0), V(X - 2.5, Y, 0)], 8, 2),
      stream('oxygen', "들어오는 산소, 나가는 이산화 탄소", "O₂가 전자 전달계 끝에서 전자를 받음, CO₂는 크레브스 회로에서 나감", 'blue', [V(X - 3, Y + 8, 0), V(X - 1.5, Y + 3.3, 0), V(X, Y + 0.6, 0)], 6, 2),
      stream('atpout', "나오는 ATP", `포도당 하나당 약 ${M.AERO.glucose} ATP`, 'red', [V(X + 1.5, Y - 0.4, 0.5), V(X + 6.8, Y - 0.4, 0.5), V(X + 12, Y - 1, 0)], 12, 3),
    ];
    const co2 = swarm(S[1].sw.parent, TOKEN, 6, { pal: 'dark', tone: 'hi', name: "이산화탄소", o: [X, Y, 0], r: 14 }), CO = [V(X + 1, Y + 0.4, 0), V(X + 2.4, Y + 3.3, 0), V(X + 4.5, Y + 8, 0)];
    labels.push(mark("피루브산, 지방산", () => V(X - 10, Y + 1.6, 0), 'mark'), mark('O₂', () => V(X - 3.8, Y + 7.4, 0), "vec blue"), mark("CO₂ + H₂O", () => V(X + 5.6, Y + 7.4, 0), 'tick'),
      mark(`≈ 포도당 하나당 ${M.AERO.glucose} ATP`, () => V(X + 7.5, Y - 2.4, 0), "vec red"), mark('mitochondrion', () => V(X, Y - 3.9, 1.6), 'mark'));
    ups.push(s => {
      const c = M.clk(s, 'aerobic') / M.RUN.aerobic;
      for (const { sw, pts, n, m } of S) { sw.begin(); for (let i = 0; i < n; i++) { const t = frac(m * c + i / n); along(pts, t, tmp); sw.put(tmp.x, tmp.y, tmp.z, 1.5 * ends(t, 0.12)); } sw.end(); }
      co2.begin(); for (let i = 0; i < 6; i++) { const t = frac(2 * c + i / 6); along(CO, t, tmp); co2.put(tmp.x, tmp.y, tmp.z, 1.5 * ends(t, 0.12)); } co2.end();
    });
  }

  // ---------- the aerobic and anaerobic shares of all-out efforts of different lengths ----------
  {
    const X = ST.share;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.SPAN], y: [0, 100], unit: [0.065, 0.085], grid: [30, 10], ticks: [60, 25] });
    const ag = asm('aerob', root, { title: "유산소 비율", sub: "유산소 시스템이 내는 에너지가 전체에서 차지하는 비율(%)" });
    region(B, ag, { pal: 'blue', opacity: 0.32 }).set(() => 0, M.aerobicPct, 0, M.SPAN);
    curve(B, ag, M.aerobicPct, 0, M.SPAN, { pal: 'blue', r: 0.06, name: "유산소 비율" });
    const ng = asm('anaer', root, { title: "무산소 비율", sub: "ATP–CP와 무산소 해당 과정을 합친 것" });
    region(B, ng, { pal: 'red', opacity: 0.26 }).set(M.aerobicPct, () => 100, 0, M.SPAN);
    curve(B, ng, () => 99.5, 0, M.SPAN, { pal: 'red', r: 0.04, tone: 'mid', name: "무산소 비율" });
    const cg = asm('cursor', root, { title: "노력의 지속 시간", sub: "이 시간만큼 이어진 전력 질주" });
    const cur = rod(cg, { pal: 'dark', r: 0.04, name: "지속 시간" }), hd = free(dot(cg, { r: 0.17, pal: 'ink', name: "현재 유산소 비율" }));
    setRod(rod(cg, { pal: 'dark', r: 0.025, tone: 'lo', name: "교차" }), B.P(M.CROSS, 0, 0.05), B.P(M.CROSS, 100, 0.05));
    let t = 10;
    labels.push(...B.tickLabels({ xName: "전력 질주 시간(s)", yName: "에너지의 %" }), mark('aerobic', () => B.P(185, 30, 0.1), "vec blue"), mark('anaerobic', () => B.P(28, 75, 0.1), "vec red"),
      mark(`≈ ${Math.round(M.CROSS)} s: 반반`, () => B.P(M.CROSS, 100).add(V(0, 0.5, 0)), 'tick'), mark("근삿값(Gastin, 2001)", () => B.P(M.SPAN, 100).add(V(-2, 1.1, 0)), 'tick'),
      live(() => B.P(t, M.aerobicPct(t), 0.1).add(V(1.6, -0.6, 0)), () => `${Math.round(t)} s: 유산소 ${Math.round(M.aerobicPct(t))}%`, 'board'));
    ups.push(s => {
      t = 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2;
      setRod(cur, B.P(t, 0, 0.06), B.P(t, 100, 0.06)); putAt(B, hd, t, M.aerobicPct(t), 0.1);
    });
  }

  // ---------- HL: blood lactate in a step test, the lactate inflection point and OBLA ----------
  {
    const X = ST.lactate;
    const B = graphBoard(root, { at: [X - 8 - 7 * 1.5, 0, 0], x: [7, 17], y: [0, 8], unit: [1.5, 1.0], grid: [1, 1], ticks: [1, 2] });
    const sg = asm('stages', root, { title: "단계별 혈중 젖산", sub: "각 단계 끝의 시료(가상의 러너)" });
    const dots = M.STAGES.map(() => free(dot(sg, { r: 0.2, pal: 'ink', name: "젖산 시료" })));
    const cv = liveCurve(B, sg, { pal: 'ink', r: 0.05, name: "젖산 곡선" });
    const lp = asm('lip', root, { title: "젖산 변곡점", sub: "젖산이 가파르게 오르기 시작하는 곳: 생산이 제거를 앞지름" });
    const lip = rod(lp, { pal: 'red', r: 0.06, name: "젖산 변곡점" });
    const ob = asm('obla', root, { title: "OBLA", sub: `혈중 젖산 축적 시작점: ${M.OBLA} mmol/L` });
    setRod(rod(ob, { pal: 'blue', r: 0.04, name: "OBLA, 4 mmol/L" }), B.P(7, M.OBLA, 0.04), B.P(17, M.OBLA, 0.04));
    let v = 8, li = 0;
    labels.push(...B.tickLabels({ xName: "속도(km/h)", yName: "혈중 젖산(mmol/L)" }), mark(`OBLA ${M.OBLA} mmol/L`, () => B.P(8.4, M.OBLA + 0.5, 0.1), "vec blue"),
      live(() => li > 0.05 ? B.P(M.LIP_V, 7.4, 0.1).add(V(-1.6, 0, 0)) : null, () => `LIP ≈ ${M.LIP_V} km/h`, "vec red"), mark('hypothetical', () => B.P(17, 8).add(V(-1, 0.4, 0)), 'tick'),
      live(() => B.P(v, M.lacAt(v), 0.1).add(V(0.4, 1.0, 0)), () => `${M.f(v, 0)} km/h: ${M.f(M.lacAt(Math.floor(v)), 1)} mmol/L`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'lactate'), out = 1 - smooth(0.93, 0.99, u);
      v = 8 + (M.STAGES[M.STAGES.length - 1] - 8) * smooth(0.04, 0.8, u);
      dots.forEach((m, i) => { const q = smooth(M.STAGES[i] - 0.15, M.STAGES[i], v + 1e-6) * out; putAt(B, m, M.STAGES[i], M.LAC[i], 0.12); m.visible = q > 0.01; m.scale.setScalar(Math.max(q, 0.01)); });
      cv.visible = v > 8.05 && out > 0.5; if (cv.visible) cv.set(M.lacAt, 8, v);
      li = smooth(M.LIP_V - 0.2, M.LIP_V + 0.3, v) * out; setRod(lip, B.P(M.LIP_V, 0, 0.06), B.P(M.LIP_V, 7.2 * li + 0.01, 0.06));
    });
  }

  // ---------- HL: oxygen deficit at the start, EPOC after: oxygen uptake over 24 minutes ----------
  {
    const X = ST.epoc;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, M.OX.end], y: [0, 3], unit: [0.65, 2.6], grid: [2, 0.5], ticks: [4, 1] });
    const nd = asm('need', root, { title: "산소 요구량", sub: "유산소 대사가 곧바로 켜진다면 일이 필요로 할 양" });
    curve(B, nd, M.needAt, 0, M.OX.end, { pal: 'dark', r: 0.04, tone: 'mid', name: "산소 요구량", n: 960 });
    const vg = asm('vo2', root, { title: "산소 섭취량", sub: `안정 시 ${M.OX.rest} L/min, 꾸준히 달릴 때 ${M.OX.steady} L/min (가상)` });
    const cv = liveCurve(B, vg, { pal: 'ink', r: 0.06, name: "산소 섭취량", n: 240 });
    const hd = free(dot(vg, { r: 0.17, pal: 'ink', name: "현재" }));
    const dg = asm('deficit', root, { title: "산소 결핍", sub: "시작할 때의 차이: ATP–CP와 무산소 해당 과정이 채움" });
    const r1 = region(B, dg, { pal: 'blue', opacity: 0.35 });
    const eg = asm('epoc', root, { title: "EPOC", sub: "운동 후 초과 산소 소비: 일을 마친 뒤 안정 시보다 많은 섭취량" });
    const r2 = region(B, eg, { pal: 'red', opacity: 0.32 });
    let t = 0;
    labels.push(...B.tickLabels({ xName: "시간(분)", yName: "O₂ 섭취량(L/min)" }), mark("O₂ 요구량", () => B.P(4, M.OX.steady, 0.1).add(V(0, 0.5, 0)), 'tick'),
      mark('deficit', () => B.P(M.OX.t0 + 1.4, 1.5, 0.1), "vec blue"), mark('EPOC', () => B.P(M.OX.t1 + 2.2, 0.9, 0.1), "vec red"), mark('hypothetical', () => B.P(M.OX.end, 3).add(V(-1, 0.4, 0)), 'tick'),
      live(() => B.P(16, 2.4, 0.1), () => `${M.f(t, 1)}분 · ${M.f(M.vo2At(t), 2)} L/min`, 'board'), live(() => B.P(16, 1.9, 0.1), () => M.epocPhase(t), 'tick'));
    ups.push(s => {
      t = M.OX.end * 0.999 * smooth(0.02, 0.86, M.U(s, 'epoc'));
      cv.visible = t > 0.05; if (cv.visible) cv.set(M.vo2At, 0, t);
      putAt(B, hd, t, M.vo2At(t), 0.1);
      r1.visible = t > M.OX.t0 + 0.02; if (r1.visible) r1.set(M.vo2At, M.needAt, M.OX.t0, Math.min(t, M.OX.t1 - 1e-3));
      r2.visible = t > M.OX.t1 + 0.02; if (r2.visible) r2.set(() => M.OX.rest, M.vo2At, M.OX.t1, t);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
