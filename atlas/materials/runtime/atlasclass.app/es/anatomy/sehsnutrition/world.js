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
    const pg = asm('person', root, { title: "El cuerpo", sub: `${M.BM} kg, cerca del ${100 * M.TBW_FRAC}% es agua` });
    person(pg, { pos: [PX, 0, 0], tone: 'lo', mat: fader('paper', 0.6) });
    const drops = swarm(pg, TOKEN, 16, { pal: 'blue', tone: 'mid', name: "Agua", o: [PX, 6, 0], r: 8 });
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
      mark(`${M.BM} kg`, () => V(PX, 9.6, 0), 'board'), mark(`${M.f(M.TBW, 0)} L de agua`, () => V(CX, y + 0.8, 0), 'board'),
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
    const bm = asm('beam', root, { title: "La balanza", sub: "agua que entra frente a agua que sale, en un día de reposo" });
    stick(bm, V(X, 0.3, 0), V(X, Y, 0), 0.22, { name: "Poste" }); slab(bm, 3.4, 0.3, 2.2, [X, 0.15, 0], { pal: 'base', name: "Base" });
    const beam = free(part(bm, cyl(0.16, 2 * ARM, 16), { name: "Viga", rot: RX })); beam.position.set(X, Y, 0);
    const side = (key, list, s, pal, title, sub) => {
      const g = asm(key, root, { title, sub });
      const pan = free(slab(g, 3.6, 0.24, 2.6, [0, 0, 0], { pal: 'base', name: "Platillo" }));
      const ropes = [free(part(g, cyl(0.03, 1, 8), { pal: 'dark', name: "Cuerda" })), free(part(g, cyl(0.03, 1, 8), { pal: 'dark', name: "Cuerda" }))];
      const blocks = list.map(x => ({ x, m: free(slab(g, 2.8, 1, 2.0, [0, 0, 0], { pal, name: `${x.name}: ${x.mL} mL` })) }));
      return { s, pan, ropes, blocks, top: V(), mid: list.map(() => V()), shown: 0 };
    };
    const L = side('intake', M.IN, -1, 'blue', "Entrada de agua", `${M.IN_TOT} mL al día`), R = side('output', M.OUT, 1, 'red', "Salida de agua", `${M.OUT_TOT} mL al día`);
    const showAt = (u, i, a) => smooth(a + 0.1 * i, a + 0.1 * i + 0.08, u) * (1 - smooth(0.9, 0.98, u));
    labels.push(mark('in', () => V(X - ARM, Y + 1.2, 0), "vec blue"), mark('out', () => V(X + ARM, Y + 1.2, 0), "vec red"),
      ...[L, R].flatMap(S => S.blocks.map((b, i) => live(() => b.m.visible ? S.mid[i].clone().add(V(S.s * 1.9, 0, 0)) : null, () => `${b.x.name} ${b.x.mL}`, 'tick'))),
      live(() => V(X, Y + 2.6, 0), () => `entran ${Math.round(L.shown)} mL · salen ${Math.round(R.shown)} mL`, 'board'));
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
    const sc = asm('scale', root, { title: "Báscula", sub: "pesado antes y después, secado con una toalla, con la misma ropa ligera" });
    slab(sc, 3.6, 0.4, 2.8, [PX, 0.2, 0], { pal: 'base', name: "Báscula" });
    const at = asm('athlete', root, { title: "El atleta", sub: `${M.f(M.RUNW.pre, 1)} kg antes de una carrera de ${M.RUNW.hours} h (hipotético)` });
    person(at, { pos: [PX, 0.4, 0], tone: 'mid' });
    const sw = asm('sweatdrops', root, { title: "Sudor", sub: `${M.f(M.SWEAT_L, 2)} L perdidos durante la carrera` });
    const drops = swarm(sw, TOKEN, N, { pal: 'red', tone: 'mid', name: "Sudor", o: [PX, 5, 0], r: 8 });
    const src = Array.from({ length: N }, (_, i) => i % 3 ? [PX + (rand() - 0.5) * 2.0, 4.8 + rand() * 2.8, 0.75] : [PX + (i % 2 ? 1 : -1) * (1.7 + 0.2 * rand()), 4.2 + 2.6 * rand(), 0.35]);
    const bt = asm('bottle', root, { title: "Bebida", sub: `${M.RUNW.drink} L bebidos durante la carrera` });
    part(bt, cyl(0.95, 4.2, 28), { name: "Botella", pos: [BX, 2.1, 0], mat: fader('paper', 0.3) });
    part(bt, cyl(0.4, 0.5, 20), { pal: 'dark', name: "Tapa", pos: [BX, 4.45, 0] });
    const fill = free(part(bt, cyl(0.86, 1, 28), { pal: 'blue', name: "Agua" }));
    let p = 0;
    labels.push(live(() => V(PX, 10.6, 0), () => `${M.f(M.RUNW.pre - M.MASS_LOSS * p, 1)} kg`, 'board'), mark('scales', () => V(PX + 2.6, 0.3, 1.2), 'tick'),
      live(() => V(BX, 5.6, 0), () => `bebió ${M.f(M.RUNW.drink * p, 2)} L`, "vec blue"), mark('sweat', () => V(PX + 1.6, 3.2, 1.2), "vec red"));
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
    const bg = asm('bath', root, { title: "Plasma y líquido intersticial", sub: "el líquido extracelular, donde el sodio es el principal soluto" });
    slab(bg, 16, 9, 3.4, [X, Y, 0], { name: "Líquido extracelular", mat: fader('blue', 0.1), tone: 'lo' });
    const cg = asm('cell', root, { title: "Una célula del cuerpo", sub: "el agua cruza su membrana por ósmosis" });
    const cell = free(ball(cg, 1, [X, Y, 0], { name: "Célula", mat: fader('paper', 0.75) }));
    ball(cg, 0.7, [X, Y, 0], { pal: 'base', name: "Núcleo" });
    const na = asm('sodium', root, { title: "Iones de sodio", sub: "Na⁺: retienen agua fuera de las células" });
    const ions = swarm(na, TOKEN, N, { pal: 'red', tone: 'hi', name: "Ion de sodio", o: [X, Y, 0], r: 9 });
    const pos = Array.from({ length: N }, () => { let x, y; do { x = (rand() - 0.5) * 14.4; y = (rand() - 0.5) * 7.6; } while (x * x + y * y < 3.4 * 3.4); return [X + x, Y + y, (rand() - 0.5) * 2.4, rand()]; });
    const wf = asm('waterflow', root, { title: "Agua que se mueve por ósmosis", sub: "hacia el lado con más partículas disueltas" });
    const arrows = Array.from({ length: 6 }, () => arrow(wf, 'blue', { r: 0.08, head: 0.45, headR: 0.22, name: "Agua" }));
    let n = M.NA.normal, r = R0;
    const say = () => n > M.NA.hi ? "deshidratación: plasma concentrado, el agua sale de las células" : n < M.NA.lo ? "hiponatremia: plasma diluido, el agua inunda las células" : "normal: el agua que entra y la que sale se equilibran";
    labels.push(live(() => V(X, Y + 5.6, 0), () => `Na⁺ en plasma ${Math.round(n)} mmol/L`, 'board'), live(() => V(X, Y - 5.4, 0), say, 'mark'),
      live(() => V(X + r + 0.4, Y + r * 0.7, 1.5), () => `célula al ${Math.round(100 * M.cellVol(n))}% de su volumen`, 'tick'));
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
      const g = asm(m.key, root, { title: m.name, sub: `${m.kcal} kcal (${m.kJ} kJ) por gramo` });
      const cx = X - 6.5 + 6.5 * i, n = M.MEAL[m.key] / M.GRAM_CUBE;
      const cubes = Array.from({ length: n }, (_, j) => free(slab(g, C, C, C, [cx - 1.5 + 0.9 * (j % 2), 0.45 + 0.9 * Math.floor(j / 2), 0], { pal: 'blue', name: `${M.GRAM_CUBE} g de ${m.name.toLowerCase()}`, r: 0.08 })));
      const bar = free(slab(g, 1.5, 1, 1.5, [cx + 1.3, 0, 0], { pal: 'red', name: `Energía de ${m.name.toLowerCase()}` }));
      sets.push({ m, cx, cubes, bar, H: M.mealKcal(m.key) * KC, e: 0 });
    });
    const win = (u, i) => [0.05 + 0.26 * i, 0.27 + 0.26 * i];
    labels.push(...sets.map(S => mark(S.m.name, () => V(S.cx, -0.8, 1.4))), ...sets.map(S => mark(`${M.MEAL[S.m.key]} g × ${S.m.kcal} kcal/g`, () => V(S.cx, -1.6, 1.4), 'tick')),
      ...sets.map(S => live(() => S.e > 0.02 ? V(S.cx + 1.3, S.H * S.e + 0.7, 0) : null, () => `${Math.round(M.mealKcal(S.m.key) * S.e)} kcal`, "vec red")),
      live(() => V(X, 8.4, 0), () => `comida: ${Math.round(sets.reduce((a, S) => a + M.mealKcal(S.m.key) * S.e, 0))} kcal`, 'board'));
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
    const wl = asm('wall', root, { title: "La pared intestinal", sub: "el revestimiento del intestino grueso (simplificado)" });
    slab(wl, 18, 1.2, 4, [X, Y, 0], { name: "Pared intestinal" });
    for (let i = 0; i < 12; i++) for (const z of [-1, 1]) ball(wl, 0.6, [X - 8.2 + 1.5 * i + (z > 0 ? 0.75 : 0), Y + 0.7, z], { name: "Pliegue del revestimiento", s: [1, 0.8, 1] });
    const mc = asm('microbes', root, { title: "El microbioma intestinal", sub: "billones de bacterias y otros microbios que viven en el colon" });
    const bugs = swarm(mc, TOKEN, NM, { pal: 'paper', tone: 'mid', name: "Bacteria intestinal", o: [X, Y + 4, 0], r: 10 });
    const bp = Array.from({ length: NM }, () => [X + (rand() - 0.5) * 16, Y + 2.4 + rand() * 4, (rand() - 0.5) * 3, rand(), 1 + Math.floor(rand() * 2)]);
    const fb = asm('fiber', root, { title: "Fibra alimentaria", sub: "carbohidrato vegetal que nuestras propias enzimas no pueden digerir" });
    const strands = Array.from({ length: 4 }, (_, i) => free(tube(fb, Array.from({ length: 7 }, (_, j) => V(j * 0.5 - 1.5, 0.35 * Math.sin(j + i), 0.2 * Math.cos(j))), 0.12, { pal: 'blue', name: "Fibra alimentaria", seg: 32 })));
    const sf = asm('scfa', root, { title: "Ácidos grasos de cadena corta", sub: "producidos por los microbios a partir de la fibra; combustible del revestimiento intestinal" });
    const scfa = swarm(sf, TOKEN, NS, { pal: 'red', tone: 'hi', name: "Ácido graso de cadena corta", o: [X, Y + 3, 0], r: 10 });
    labels.push(mark('microbes', () => V(X - 6, Y + 7.4, 0), 'mark'), mark('fiber', () => V(X + 7, Y + 7.4, 0), "vec blue"), mark("ácidos grasos de cadena corta", () => V(X + 3, Y + 1.6, 2.2), "vec red"), mark("pared intestinal", () => V(X - 7, Y - 1.2, 2.2), 'tick'));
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
    const wn = asm('window', root, { title: "La ventana de carga", sub: `${M.LOADING.g[0]}–${M.LOADING.g[1]} g/kg al día durante ${M.LOADING.hours[0]}–${M.LOADING.hours[1]} h` });
    region(B, wn, { pal: 'blue', opacity: 0.16 }).set(() => 0, () => 2, M.LOAD_FROM, M.DAYS);
    setRod(rod(wn, { pal: 'blue', r: 0.03, name: "Inicio de la carga", tone: 'mid' }), B.P(M.LOAD_FROM, 0, 0.04), B.P(M.LOAD_FROM, 2, 0.04));
    const nm = asm('normal', root, { title: "Sin carga", sub: "glucógeno muscular con una dieta normal" });
    curve(B, nm, () => 1, 0, M.DAYS, { pal: 'dark', r: 0.04, tone: 'mid', name: "Dieta normal" });
    const ld = asm('loaded', root, { title: "Con carga de carbohidratos", sub: "reducir el entrenamiento y luego comer mucho más carbohidrato" });
    const cv = liveCurve(B, ld, { pal: 'red', r: 0.06, name: "Glucógeno muscular" });
    const hd = free(dot(ld, { r: 0.17, pal: 'red', name: "Ahora" }));
    let d = 0;
    labels.push(...B.tickLabels({ xName: "días (carrera el día 7)", yName: "glucógeno muscular (× lo normal)" }), mark('illustrative', () => B.P(M.DAYS, 2).add(V(-1, 0.4, 0))),
      mark("entrenamiento de descarga, dieta normal", () => B.P(2.6, 0.45, 0.1), 'tick'), mark('load', () => B.P((M.LOAD_FROM + M.DAYS) / 2, 0.45, 0.1), "vec blue"),
      live(() => B.P(d, M.glyAt(d), 0.1).add(V(0, 0.8, 0)), () => `${M.f(M.glyAt(d), 2)} × normal`, "vec red"));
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
    const ag = asm('atp', root, { title: "ATP (trifosfato de adenosina)", sub: "la única energía que un músculo puede usar directamente" });
    slab(ag, 1.8, 1.4, 1.2, [X - 5.2, Y, 0], { pal: 'base', name: "Adenina", r: 0.3 });
    ball(ag, 0.75, [X - 3.4, Y, 0], { name: "Ribosa", s: [1, 1, 0.8] });
    ball(ag, 0.5, [X - 1.6, Y, 0], { pal: 'dark', name: "Fosfato" }); ball(ag, 0.5, [X - 0.25, Y, 0], { pal: 'dark', name: "Fosfato" });
    const p3 = free(ball(ag, 0.5, SLOT.toArray(), { pal: 'red', name: "Fosfato terminal (Pi al separarse)" }));
    const pg = asm('pcr', root, { title: "Fosfocreatina (PCr)", sub: `almacenada en el músculo; reconstruye ATP para unos ${M.PCR_S[0]}–${M.PCR_S[1]} s de trabajo máximo` });
    const cr = free(slab(pg, 1.6, 1.0, 1.0, CR0.toArray(), { name: "Creatina", r: 0.3 }));
    const pb = free(ball(pg, 0.5, PB0.toArray(), { pal: 'red', name: "Fosfato sobre la creatina" }));
    const eg = asm('energy', root, { title: "Energía liberada", sub: "dividir el ATP impulsa las cabezas de miosina, las bombas y todas las demás tareas" });
    const en = arrow(eg, 'red', { r: 0.12, head: 0.6, headR: 0.3, name: "Energía" });
    let u = 0, k = 0;
    const P = V();
    labels.push(mark('adenine', () => V(X - 5.2, Y - 1.4, 0.8), 'tick'), mark('ribose', () => V(X - 3.4, Y - 1.4, 0.8), 'tick'),
      live(() => V(X - 1.6, Y + 1.6, 0), () => (u > 0.12 && u < 0.72) ? 'ADP' : 'ATP', 'board'),
      live(() => u > 0.14 && u < 0.4 ? p3.position.clone().add(V(0.9, 0.3, 0)) : null, () => "Pi", "vec red"),
      live(() => u > 0.16 && u < 0.4 ? V(X - 0.2, Y + 4.8, 0) : null, () => "energía para la contracción", "vec red"),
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
    const gg = asm('glucose', root, { title: "De glucosa a piruvato y a lactato", sub: "diez pasos enzimáticos en el sarcoplasma, sin necesidad de oxígeno" });
    const ring = Array.from({ length: 6 }, (_, i) => G0.clone().add(V(1.3 * Math.cos(TAU * i / 6 + Math.PI / 6), 1.3 * Math.sin(TAU * i / 6 + Math.PI / 6), 0)));
    const chainAt = (i, cx) => V(cx + 1.0 * ((i % 3) - 1), Y + (i < 3 ? 2 : -2), 0);
    const C = ring.map(p => free(ball(gg, 0.42, p.toArray(), { pal: 'ink', name: "Carbono" })));
    const ta = asm('gatp', root, { title: "ATP", sub: `${M.GLY.used} gastados, ${M.GLY.made} producidos: un neto de ${M.GLY.net} por glucosa` });
    const spent = [0, 1].map(() => free(ball(ta, 0.38, [0, 0, 0], { pal: 'blue', name: "ATP gastado" })));
    const made = [0, 1, 2, 3].map(() => free(ball(ta, 0.38, [0, 0, 0], { pal: 'blue', name: "ATP producido" })));
    const lg = asm('lactate', root, { title: "Lactato y H⁺", sub: "el piruvato toma hidrógeno del NADH; el H⁺ que queda baja el pH" });
    const hs = [0, 1].map(() => free(ball(lg, 0.26, [0, 0, 0], { pal: 'red', name: "Ion H⁺" })));
    let u = 0, k = 0;
    const P = V(), mats = C.map(m => m.material);
    labels.push(live(() => V(X, Y + 5, 0), () => M.GLY_STEPS[k].short, 'board'),
      live(() => u < 0.45 ? G0.clone().add(V(0, -2.2, 0.6)) : null, () => 'glucose', 'mark'),
      live(() => u > 0.5 && u < 0.8 ? V(X + 1, Y + 3.2, 0) : null, () => "piruvato ×2", 'mark'),
      live(() => u > 0.84 ? V(X + 6, Y + 3.2, 0) : null, () => "lactato ×2", "vec red"),
      live(() => u > 0.6 ? V(X + 1.5, Y - 5.6, 0) : null, () => `${M.GLY.made} producidos − ${M.GLY.used} gastados = ${M.GLY.net} ATP`, "vec blue"));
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
    const mg = asm('mito', root, { title: "Mitocondria", sub: "reacción de enlace y ciclo de Krebs en la matriz; transporte de electrones en las crestas" });
    ball(mg, 1, [X, Y, 0], { name: "Membrana externa", s: [6.6, 3.1, 3.1], mat: fader('paper', 0.3) });
    for (let j = 0; j < 6; j++) slab(mg, 0.24, 3.4, 3.2, [X - 4.5 + 1.8 * j, Y + (j % 2 ? 0.9 : -0.9), 0], { pal: 'base', name: "Cresta (pliegue de la membrana interna)", tone: 'lo' });
    const stream = (key, title, sub, pal, pts, n, m) => { const g = asm(key, root, { title, sub }); return { sw: swarm(g, TOKEN, n, { pal, tone: 'hi', name: title, o: [X, Y, 0], r: 14 }), pts, n, m }; };
    const S = [
      stream('fuel', "Entra el combustible", "piruvato de la glucólisis y ácidos grasos", 'ink', [V(X - 12, Y + 0.6, 0), V(X - 6.4, Y + 0.3, 0), V(X - 2.5, Y, 0)], 8, 2),
      stream('oxygen', "Entra oxígeno, sale dióxido de carbono", "el O₂ recibe los electrones al final de la cadena; el CO₂ sale del ciclo de Krebs", 'blue', [V(X - 3, Y + 8, 0), V(X - 1.5, Y + 3.3, 0), V(X, Y + 0.6, 0)], 6, 2),
      stream('atpout', "Sale ATP", `unos ${M.AERO.glucose} ATP por glucosa`, 'red', [V(X + 1.5, Y - 0.4, 0.5), V(X + 6.8, Y - 0.4, 0.5), V(X + 12, Y - 1, 0)], 12, 3),
    ];
    const co2 = swarm(S[1].sw.parent, TOKEN, 6, { pal: 'dark', tone: 'hi', name: "Dióxido de carbono", o: [X, Y, 0], r: 14 }), CO = [V(X + 1, Y + 0.4, 0), V(X + 2.4, Y + 3.3, 0), V(X + 4.5, Y + 8, 0)];
    labels.push(mark("piruvato, ácidos grasos", () => V(X - 10, Y + 1.6, 0), 'mark'), mark('O₂', () => V(X - 3.8, Y + 7.4, 0), "vec blue"), mark("CO₂ + H₂O", () => V(X + 5.6, Y + 7.4, 0), 'tick'),
      mark(`≈ ${M.AERO.glucose} ATP por glucosa`, () => V(X + 7.5, Y - 2.4, 0), "vec red"), mark('mitochondrion', () => V(X, Y - 3.9, 1.6), 'mark'));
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
    const ag = asm('aerob', root, { title: "Porción aeróbica", sub: "energía del sistema aeróbico, como % del total" });
    region(B, ag, { pal: 'blue', opacity: 0.32 }).set(() => 0, M.aerobicPct, 0, M.SPAN);
    curve(B, ag, M.aerobicPct, 0, M.SPAN, { pal: 'blue', r: 0.06, name: "Porción aeróbica" });
    const ng = asm('anaer', root, { title: "Porción anaeróbica", sub: "ATP–PC y glucólisis anaeróbica juntos" });
    region(B, ng, { pal: 'red', opacity: 0.26 }).set(M.aerobicPct, () => 100, 0, M.SPAN);
    curve(B, ng, () => 99.5, 0, M.SPAN, { pal: 'red', r: 0.04, tone: 'mid', name: "Porción anaeróbica" });
    const cg = asm('cursor', root, { title: "Duración del esfuerzo", sub: "un esfuerzo máximo de esta duración" });
    const cur = rod(cg, { pal: 'dark', r: 0.04, name: "Duración" }), hd = free(dot(cg, { r: 0.17, pal: 'ink', name: "Porción aeróbica ahora" }));
    setRod(rod(cg, { pal: 'dark', r: 0.025, tone: 'lo', name: "Entrecruzamiento" }), B.P(M.CROSS, 0, 0.05), B.P(M.CROSS, 100, 0.05));
    let t = 10;
    labels.push(...B.tickLabels({ xName: "duración del esfuerzo máximo (s)", yName: "% de la energía" }), mark('aerobic', () => B.P(185, 30, 0.1), "vec blue"), mark('anaerobic', () => B.P(28, 75, 0.1), "vec red"),
      mark(`≈ ${Math.round(M.CROSS)} s: mitad y mitad`, () => B.P(M.CROSS, 100).add(V(0, 0.5, 0)), 'tick'), mark("aproximado (Gastin, 2001)", () => B.P(M.SPAN, 100).add(V(-2, 1.1, 0)), 'tick'),
      live(() => B.P(t, M.aerobicPct(t), 0.1).add(V(1.6, -0.6, 0)), () => `${Math.round(t)} s: ${Math.round(M.aerobicPct(t))}% aeróbico`, 'board'));
    ups.push(s => {
      t = 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2;
      setRod(cur, B.P(t, 0, 0.06), B.P(t, 100, 0.06)); putAt(B, hd, t, M.aerobicPct(t), 0.1);
    });
  }

  // ---------- HL: blood lactate in a step test, the lactate inflection point and OBLA ----------
  {
    const X = ST.lactate;
    const B = graphBoard(root, { at: [X - 8 - 7 * 1.5, 0, 0], x: [7, 17], y: [0, 8], unit: [1.5, 1.0], grid: [1, 1], ticks: [1, 2] });
    const sg = asm('stages', root, { title: "Lactato en sangre, etapa por etapa", sub: "una muestra al final de cada etapa (corredor hipotético)" });
    const dots = M.STAGES.map(() => free(dot(sg, { r: 0.2, pal: 'ink', name: "Muestra de lactato" })));
    const cv = liveCurve(B, sg, { pal: 'ink', r: 0.05, name: "Curva de lactato" });
    const lp = asm('lip', root, { title: "Punto de inflexión del lactato", sub: "donde el lactato empieza a subir bruscamente: la producción supera a la eliminación" });
    const lip = rod(lp, { pal: 'red', r: 0.06, name: "Punto de inflexión del lactato" });
    const ob = asm('obla', root, { title: "OBLA", sub: `inicio de la acumulación de lactato en sangre: ${M.OBLA} mmol/L` });
    setRod(rod(ob, { pal: 'blue', r: 0.04, name: "OBLA, 4 mmol/L" }), B.P(7, M.OBLA, 0.04), B.P(17, M.OBLA, 0.04));
    let v = 8, li = 0;
    labels.push(...B.tickLabels({ xName: "velocidad (km/h)", yName: "lactato en sangre (mmol/L)" }), mark(`OBLA ${M.OBLA} mmol/L`, () => B.P(8.4, M.OBLA + 0.5, 0.1), "vec blue"),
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
    const nd = asm('need', root, { title: "Requerimiento de oxígeno", sub: "lo que necesitaría el trabajo si el metabolismo aeróbico se activara de inmediato" });
    curve(B, nd, M.needAt, 0, M.OX.end, { pal: 'dark', r: 0.04, tone: 'mid', name: "Requerimiento de oxígeno", n: 960 });
    const vg = asm('vo2', root, { title: "Consumo de oxígeno", sub: `${M.OX.rest} L/min en reposo, ${M.OX.steady} L/min al correr de forma constante (hipotético)` });
    const cv = liveCurve(B, vg, { pal: 'ink', r: 0.06, name: "Consumo de oxígeno", n: 240 });
    const hd = free(dot(vg, { r: 0.17, pal: 'ink', name: "Ahora" }));
    const dg = asm('deficit', root, { title: "Déficit de oxígeno", sub: "la brecha del inicio, cubierta por el ATP–PC y la glucólisis anaeróbica" });
    const r1 = region(B, dg, { pal: 'blue', opacity: 0.35 });
    const eg = asm('epoc', root, { title: "EPOC", sub: "exceso de consumo de oxígeno después del ejercicio: consumo por encima del de reposo tras el trabajo" });
    const r2 = region(B, eg, { pal: 'red', opacity: 0.32 });
    let t = 0;
    labels.push(...B.tickLabels({ xName: "tiempo (min)", yName: "consumo de O₂ (L/min)" }), mark("Requerimiento de O₂", () => B.P(4, M.OX.steady, 0.1).add(V(0, 0.5, 0)), 'tick'),
      mark('deficit', () => B.P(M.OX.t0 + 1.4, 1.5, 0.1), "vec blue"), mark('EPOC', () => B.P(M.OX.t1 + 2.2, 0.9, 0.1), "vec red"), mark('hypothetical', () => B.P(M.OX.end, 3).add(V(-1, 0.4, 0)), 'tick'),
      live(() => B.P(16, 2.4, 0.1), () => `${M.f(t, 1)} min · ${M.f(M.vo2At(t), 2)} L/min`, 'board'), live(() => B.P(16, 1.9, 0.1), () => M.epocPhase(t), 'tick'));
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
