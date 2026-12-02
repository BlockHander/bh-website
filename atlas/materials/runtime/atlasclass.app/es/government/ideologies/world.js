// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Voters, respondents and buyers are paper balls; values are pillars; graphs are the calculus kit's graph paper.
// Red marks what the page is about (voters who approve, the drifting line, the bakery that must cut its price, the
// conservative side and the Republican platform, the policy that follows the voters); blue the second thing (the
// band and the estimates, the messages a person takes in, the liberal side and the Democratic platform, borrowing).
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, putAt, liveCurve, curve, region, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, TONE } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { sample: 0, values: 32, market: 60, social: 88, cohort: 118, trust: 146, moe: 174, bias: 204, wording: 236, ideo: 264, turnout: 294, fiscal: 324, fed: 354, levels: 384 };
const FY = -2.4;                                     // the floor most scenes stand on
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const f1 = v => v.toFixed(1), pc = v => `${v.toFixed(1)}%`;
const lerpV = (out, a, b, u) => out.copy(a).lerp(b, u);
const geos = new Map();
const sphere = r => geos.get(r) ?? geos.set(r, new THREE.SphereGeometry(r, 16, 12)).get(r);
const ball = (parent, pal, name, r = 0.15) => { const m = part(parent, sphere(r), { pal, tone: 'mid', name }); m.userData.home = null; return m; };
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block sized and placed every frame (or once): place(m, x0, x1, y0, y1, z0, z1)
const block = (parent, pal, name, { opacity = 1, tone = 'mid' } = {}) => { const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined }); m.userData.home = null; return m; };
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a floor slab whose top is at y
const floor = (parent, cx, cz, w, d, y = FY, name = "Piso") => part(parent, box(w, 0.1, d, 0.02), { pal: 'board', tone: 'faint', pos: [cx, y - 0.05, cz], name });
// a ring lying flat on the floor
const ring = (parent, cx, cz, r, y = FY + 0.01, tone = 'lo') => part(parent, new THREE.TorusGeometry(r, 0.03, 6, 120), { pal: 'dark', tone, pos: [cx, y, cz], rot: [Math.PI / 2, 0, 0], name: "Anillo" });

// many small copies drawn as one InstancedMesh (biology/cells/world.js): begin(), put(x, y, z, s), end()
const Q0 = new THREE.Quaternion(), P3 = V(), S3 = V(), M4 = new THREE.Matrix4();
function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, r = 12, o = [0, 0, 0] }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.frustumCulled = false; m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => { if (k >= n || s < 1e-3) return; P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tA = V(), tB = V(), tC = V();

  // ---------- opener, 4.5 and 4.6: a poll of the electorate, drawn 20 times; the same, as an opt-in poll ----------
  function poll(key, biased) {
    const X0 = ST[key], S = M.SAMPLES[key], PH = M.PHAT[key], cols = M.POP.cols, sp = 0.16, fx0 = X0 - 8.6, fz0 = -2.3;
    const popPos = (i, out = V()) => out.set(fx0 + (i % cols) * sp, FY + 0.07, fz0 + Math.floor(i / cols) * sp);
    const K = biased ? ['optin_pop', 'optin_draw', 'optin_est'] : ['electorate', 'draw', 'estimates'];
    const pg = asm(K[0], root, { title: "El electorado", sub: `${M.N_POP.toLocaleString('en-US')} votantes (hipotético); en rojo, los que aprueban, ${pc(M.TRUE_P)} en total` });
    floor(pg, fx0 + 3.92, 0.02, 8.4, 5.2);
    const pop = [swarm(pg, sphere(0.065), M.N_POP, { pal: 'red', name: "Votante que aprueba", o: [X0, 0, 0] }), swarm(pg, sphere(0.065), M.N_POP, { pal: 'paper', name: "Votante que no aprueba", o: [X0, 0, 0] })];
    pop.forEach(s => s.begin()); M.RED.forEach((r, i) => { popPos(i, tA); pop[r ? 0 : 1].put(tA.x, tA.y, tA.z); }); pop.forEach(s => s.end());
    if (biased) {
      const rg = asm('reach', root, { title: "A quién escucha una encuesta de participación voluntaria", sub: `las ${M.POP.reach} columnas de la derecha: ${pc(M.OPTIN_P)} aprueban` });
      place(block(rg, 'blue', "Alcanzado por la encuesta", { opacity: 0.2 }), fx0 + (cols - M.POP.reach) * sp - 0.1, fx0 + (cols - 1) * sp + 0.1, FY, FY + 0.24, fz0 - 0.1, fz0 + 29 * sp + 0.1);
      labels.push(mark("quién responde una encuesta de participación voluntaria", () => V(fx0 + (cols - M.POP.reach / 2) * sp, FY - 0.05, fz0 + 29 * sp + 0.75)));
    }
    // the tray: 400 slots, column by column, approvers first so the red part's width reads as p̂
    const TX = X0 + 2.3, TY = -0.5, TZ = -0.6;
    const dg = asm(K[1], root, { title: biased ? "Una muestra de participación voluntaria" : "Una muestra aleatoria", sub: biased ? `${M.POLL.n} votantes, todos de las columnas alcanzadas` : `${M.POLL.n} votantes, cada uno con la misma probabilidad de ser elegido` });
    part(dg, box(4.3, 4.3, 0.05, 0.01), { pal: 'board', tone: 'faint', pos: [TX, TY, TZ - 0.12], name: "Bandeja" });
    const slot = (j, out) => out.set(TX + (Math.floor(j / 20) - 9.5) * 0.2, TY + (j % 20 - 9.5) * 0.2, TZ);
    const tray = [swarm(dg, sphere(0.085), M.POLL.n, { pal: 'red', name: "Votante de la muestra que aprueba", o: [TX, TY, TZ] }), swarm(dg, sphere(0.085), M.POLL.n, { pal: 'paper', name: "Votante de la muestra que no aprueba", o: [TX, TY, TZ] })];
    const TRAY = S.map(s => [...s].sort((a, b) => M.RED[b] - M.RED[a]));
    // the estimates: a dot plot of p̂, the band of ±MOE about the truth
    const B = graphBoard(root, { at: [fx0 + 3.92 - 50 * 0.17, -1.75, fz0 - 0.7], x: [30, 70], y: [0, 7], unit: [0.17, 0.3], grid: [5, 0], ticks: [10, 0] });
    const eg = asm(K[2], root, { title: "Las estimaciones", sub: `un punto por muestra; azul: a menos de ±${f1(M.MOE)} puntos del valor verdadero` });
    region(B, eg, { pal: 'blue', opacity: 0.16, name: "Banda del margen de error" }).set(() => 0, () => 7, M.TRUE_P - M.MOE, M.TRUE_P + M.MOE);
    setRod(rod(eg, { pal: 'ink', r: 0.025, name: "La proporción verdadera" }), B.P(M.TRUE_P, 0, 0.04), B.P(M.TRUE_P, 7, 0.04));
    const seen = new Map(), stackH = PH.map(p => { const b = Math.round(p), h = seen.get(b) || 0; seen.set(b, h + 1); return h; });
    const dots = PH.map(p => dot(eg, { r: 0.13, pal: Math.abs(p - M.TRUE_P) <= M.MOE ? 'blue' : 'red', name: "Estimación de una muestra" }));
    let at = { k: 0, u: 0 }, hits = 0;
    labels.push(...B.tickLabels({ xName: "estimación (%)", yName: '' }),
      mark(`truth ${pc(M.TRUE_P)}`, () => B.P(M.TRUE_P, 7).add(V(0, 0.35, 0))),
      mark("el electorado: en rojo, quienes aprueban", () => V(fx0 + 1.6, FY - 0.05, fz0 + 29 * sp + 0.75)),
      live(() => V(TX - 2.1, TY + 2.45, TZ), () => `muestra ${at.k + 1} de ${M.POLL.k}: <i>p̂</i> = ${pc(PH[at.k])}`, 'board'),
      live(() => B.P(30, 7).add(V(-0.2, 0.4, 0)), () => `${hits} de ${Math.min(at.k + (at.u > 0.5 ? 1 : 0), M.POLL.k)} dentro de ±${f1(M.MOE)}`, 'board'));
    ups.push(s => {
      at = M.pollAt(M.clk(s, key));
      const { k, u } = at, list = TRAY[k], gone = 1 - M.ss(0.88, 0.98, u);
      tray.forEach(t => t.begin());
      list.forEach((i, j) => {
        const d = 0.12 * j / M.POLL.n, a = M.ss(0.02 + d, 0.22 + d, u);
        if (a <= 0) return;
        lerpV(tA, popPos(i, tB), slot(j, tC), a); tA.y += 2.4 * Math.sin(Math.PI * a);
        tray[M.RED[i] ? 0 : 1].put(tA.x, tA.y, tA.z, gone);
      });
      tray.forEach(t => t.end());
      const fade = k === M.POLL.k - 1 ? 1 - M.ss(0.9, 1, u) : 1, drop = M.ss(0.36, 0.5, u);
      hits = 0;
      dots.forEach((d, i) => {
        d.visible = i < k || (i === k && u > 0.36);
        d.scale.setScalar(fade);
        if (i < k || (i === k && u > 0.5)) hits += Math.abs(PH[i] - M.TRUE_P) <= M.MOE ? 1 : 0;
        const end = B.P(PH[i], 0.5 + stackH[i], 0.08);
        if (i === k) { tA.set(TX, TY + 2.1, TZ + 0.08); d.position.lerpVectors(tA, end, drop); } else d.position.copy(end);
      });
    });
  }
  poll('sample', false);
  poll('bias', true);

  // ---------- 4.1 the core values: four pillars rise, the role of government rests on them ----------
  {
    const X0 = ST.values, xs = [-4.2, -1.4, 1.4, 4.2], H = 3.6, Y0 = FY + 0.6;
    const bg = asm('roof', root, { title: "Cultura política estadounidense", sub: "opiniones sobre el papel del gobierno, basadas en valores centrales compartidos" });
    part(bg, box(12.4, 0.3, 3.2), { pal: 'base', tone: 'lo', pos: [X0, FY + 0.15, 0], name: "Escalón inferior" });
    part(bg, box(11.6, 0.3, 2.6), { pal: 'base', tone: 'lo', pos: [X0, FY + 0.45, 0], name: "Escalón superior" });
    const roof = new THREE.Group(); bg.add(roof); roof.userData.home = null;
    part(roof, box(11.2, 0.5, 2.4), { pal: 'paper', tone: 'mid', pos: [0, 0.25, 0], name: "El papel del gobierno" });
    part(roof, box(10.4, 0.35, 2.0), { pal: 'paper', tone: 'mid', pos: [0, 0.68, 0], name: "El papel del gobierno" });
    const cols = M.VALUES.map((v, i) => {
      const g = asm(v.key, root, { title: v.name, sub: v.def });
      const p = new THREE.Group(); p.position.set(X0 + xs[i], Y0, 0); g.add(p); p.userData.home = null;
      part(p, box(1.1, 0.22, 1.1), { pal: 'paper', pos: [0, 0.11, 0], name: v.name });
      part(p, cyl(0.42, H - 0.44, 40), { pal: i === 2 ? 'red' : 'paper', pos: [0, H / 2, 0], name: v.name });
      part(p, box(1.1, 0.22, 1.1), { pal: 'paper', pos: [0, H - 0.11, 0], name: v.name });
      return p;
    });
    let at = M.valAt(0);
    labels.push(...M.VALUES.map((v, i) => mark(v.name, () => V(X0 + xs[i], FY - 0.2, 1.7))),
      live(() => V(X0 - 5.4, Y0 + H + 1.6 + (1 - at.roof) * 2.2, 0), () => "el papel del gobierno", 'board'),
      live(() => V(X0 - 5.4, FY - 1.0, 1.7), () => `${M.VALUES[at.lit].name}: ${M.VALUES[at.lit].def}`, 'board'));
    ups.push(s => {
      at = M.valAt(M.clk(s, 'values'));
      cols.forEach((p, i) => p.scale.set(1, 0.04 + 0.96 * at.rise[i], 1));
      roof.position.set(X0, Y0 + H + (1 - at.roof) * 2.2, 0);
    });
  }

  // ---------- 4.1 Adam Smith: two bakeries compete for 24 buyers; the dearer one cuts its price ----------
  {
    const X0 = ST.market, SX = [X0 - 3.2, X0 + 3.2], SZ = -1.5;
    floor(root, X0, 0, 12, 6);
    const stalls = ['A', 'B'].map((n, i) => {
      const g = asm(`bakery${n}`, root, { title: `Panadería ${n}`, sub: i ? "vende su pan al precio vigente" : "prueba un precio más alto, pierde a sus compradores y baja el precio para recuperarlos" });
      part(g, box(2.4, 1.4, 1.3), { pal: 'paper', pos: [SX[i], FY + 0.7, SZ], name: `Panadería ${n}` });
      part(g, box(2.8, 0.12, 1.8), { pal: i ? 'blue' : 'red', pos: [SX[i], FY + 1.95, SZ + 0.15], rot: [0.18, 0, 0], name: `Toldo de la panadería ${n}` });
      for (const dx of [-1.25, 1.25]) part(g, cyl(0.04, 0.6), { pal: 'dark', pos: [SX[i] + dx, FY + 1.65, SZ + 0.55], name: "Poste" });
      const col = block(g, i ? 'blue' : 'red', `Precio de la panadería ${n}`);
      return col;
    });
    const bg = asm('buyers', root, { title: "Los compradores", sub: `${M.MKT.buyers} personas, cada una compra donde el pan es más barato` });
    const buyers = Array.from({ length: M.MKT.buyers }, () => ball(bg, 'ink', "Comprador", 0.17));
    const slotAt = (si, q, out) => out.set(SX[si] + (q % 4 - 1.5) * 0.48, FY + 0.17, SZ + 1.15 + Math.floor(q / 4) * 0.48);
    let at = M.mktAt(0);
    const price = (si, p) => { const x = SX[si] + (si ? 1.75 : -1.75); place(stalls[si], x - 0.25, x + 0.25, FY, FY + p, SZ - 0.25, SZ + 0.25); };
    labels.push(mark("Panadería A", () => V(SX[0], FY + 2.85, SZ + 0.3)), mark("Panadería B", () => V(SX[1], FY + 2.85, SZ + 0.3)),
      live(() => V(SX[0] - 1.75, FY + at.pA + 0.35, SZ), () => `$${at.pA.toFixed(2)}`, "vec red"),
      live(() => V(SX[1] + 1.75, FY + at.pB + 0.35, SZ), () => `$${at.pB.toFixed(2)}`, "vec blue"),
      live(() => V(X0, FY + 3.4, SZ), () => `compradores: ${Math.round(at.nA)} en A, ${M.MKT.buyers - Math.round(at.nA)} en B`, 'mark'));
    ups.push(s => {
      at = M.mktAt(M.clk(s, 'market'));
      price(0, at.pA); price(1, at.pB);
      buyers.forEach((b, i) => {
        const w = M.smooth(Math.min(Math.max(at.nA - i, 0), 1));
        lerpV(b.position, slotAt(1, M.MKT.buyers - 1 - i, tA), slotAt(0, i, tB), w); b.position.y += 0.9 * Math.sin(Math.PI * w);
      });
    });
  }

  // ---------- 4.2 political socialization: a person growing up at the centre of rings of influence ----------
  {
    const X0 = ST.social;
    part(root, cyl(6.3, 0.1, 96), { pal: 'board', tone: 'faint', pos: [X0, FY - 0.05, 0], name: "Piso" });
    for (const r of [1.7, 2.7, 3.7, 4.7, 5.7]) ring(root, X0, 0, r);
    const pg = asm('person', root, { title: "Una persona", sub: "creciendo de 5 a 30 años, recibiendo mensajes de todas partes" });
    const person = new THREE.Group(); pg.add(person); person.position.set(X0, FY, 0); person.userData.home = null;
    part(person, cyl(0.34, 1.2, 32, 0.22), { pal: 'red', pos: [0, 0.6, 0], name: "Una persona" });
    part(person, sphere(0.3), { pal: 'red', pos: [0, 1.52, 0], name: "Una persona" });
    const pos = a => V(X0 + a.r * Math.cos(a.a * Math.PI / 180), FY, -a.r * Math.sin(a.a * Math.PI / 180));
    const toks = M.AGENTS.map((a, ai) => {
      const g = asm(a.key, root, { title: a.name, sub: "un agente de socialización política" });
      const p = pos(a);
      part(g, a.key === 'events' ? new THREE.IcosahedronGeometry(0.38, 0) : box(0.8, 0.6, 0.6), { pal: 'paper', pos: [p.x, FY + 0.38, p.z], name: a.name });
      labels.push(mark(a.name, () => p.clone().add(V(0, 1.05, 0))));
      return [0, 1, 2].map(() => ball(g, 'blue', `Mensaje de ${a.name.toLowerCase()}`, 0.12));
    });
    let age = M.SOC.a0;
    labels.push(live(() => V(X0, FY + 3.2, 0), () => `age ${Math.round(age)}`, "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'social'); age = M.socAge(c);
      const sc = 0.55 + 0.45 * (age - M.SOC.a0) / (M.SOC.a1 - M.SOC.a0);
      person.scale.setScalar(sc);
      const head = tB.set(X0, FY + 1.5 * sc, 0);
      M.AGENTS.forEach((a, ai) => {
        const w = M.weight(a.key, age), from = pos(a).add(V(0, 0.5, 0));
        toks[ai].forEach((t, j) => {
          const ph = M.frac(c * M.SOC.flow / M.SOC.run + j / 3 + ai * 0.13);
          lerpV(t.position, from, head, ph); t.position.y += 0.8 * Math.sin(Math.PI * ph);
          t.scale.setScalar(Math.max(0.001, w * Math.sqrt(M.bump(0, 1, ph)) * 1.3));
        });
      });
    });
  }

  // ---------- 4.3 generational and life-cycle effects: two cohorts age along their curves ----------
  {
    const X0 = ST.cohort, ux = 0.11, uy = 0.115;
    const B = graphBoard(root, { at: [X0 - 3.4 - 18 * ux, -2.4 - 20 * uy, 0], x: [18, 80], y: [20, 60], unit: [ux, uy], grid: [2, 5], ticks: [10, 10] });
    const C = [['cohortA', M.cohA, M.COH.A, 'ink'], ['cohortB', M.cohB, M.COH.B, 'red']].map(([key, fn, born, pal]) => {
      const g = asm(key, root, { title: `Nacidos en ${born}`, sub: key === 'cohortA' ? "el evento ocurre en 50: una caída y luego se recupera" : "el suceso llega a los 20: un cambio que perdura" });
      const cv = liveCurve(B, g, { pal, r: 0.035, name: `Nacidos en ${born}` });
      const d = dot(g, { r: 0.15, pal, name: `Nacidos en ${born}, ahora` }); d.userData.home = null;
      const halo = part(g, new THREE.TorusGeometry(0.32, 0.04, 8, 40), { pal: 'blue', tone: 'hi', name: "El evento" }); halo.userData.home = null;
      return { cv, d, halo, fn, born };
    });
    let year = M.COH.y0;
    labels.push(...B.tickLabels({ xName: 'age', yName: "conservadores (%)" }),
      mark('hypothetical', () => B.P(80, 20).add(V(-0.6, 0.35, 0))),
      live(() => B.P(60, 60).add(V(0, 0.4, 0)), () => `year ${Math.round(year)}${Math.abs(year - M.COH.event) < 2 ? ": un evento importante" : ''}`, 'board'),
      ...C.map(c => live(() => { const a = Math.min(year - c.born, 80); return a < 18 ? null : B.P(a, c.fn(a)).add(V(0.25, c.born === M.COH.A ? 0.45 : -0.45, 0)); }, () => `born ${c.born}`, c.born === M.COH.A ? 'vec' : "vec red")));
    ups.push(s => {
      year = M.cohYear(M.clk(s, 'cohort'));
      C.forEach(c => {
        const a = Math.min(year - c.born, 80), on = a > 18.05;
        c.cv.visible = c.d.visible = on;
        if (on) { c.cv.set(c.fn, 18, a); putAt(B, c.d, a, c.fn(a), 0.1); }
        const e = M.bump(M.COH.event - 1.5, M.COH.event + 2.5, year);
        c.halo.visible = on && e > 0.02; c.halo.position.copy(c.d.position); c.halo.scale.setScalar(0.6 + 1.2 * e);
      });
    });
  }

  // ---------- 4.4 trust in the federal government, 1958–2025, with the events along the way ----------
  {
    const X0 = ST.trust, ux = 0.1, uy = 0.05;
    const B = graphBoard(root, { at: [X0 - 3.6 - 1955 * ux, -2.5, 0], x: [1955, 2027], y: [0, 100], unit: [ux, uy], grid: [5, 10], ticks: [10, 20] });
    const tg = asm('trustline', root, { title: "Confianza en el gobierno federal", sub: "% que confía en que hace lo correcto casi siempre o la mayor parte del tiempo" });
    const cv = liveCurve(B, tg, { pal: 'red', r: 0.035, name: "Confianza en el gobierno", n: 220 });
    const head = dot(tg, { r: 0.14, pal: 'red', name: "La lectura más reciente" }); head.userData.home = null;
    const pts = M.TRUST.map(([x, v]) => { const d = dot(tg, { r: 0.06, pal: 'ink', name: "Una lectura de encuesta" }); putAt(B, d, x, v, 0.06); d.userData.home = null; return d; });
    const fg = asm('flags', root, { title: "Eventos", sub: "guerra, escándalo, atentado y crisis" });
    const flags = M.EVENTS.map(e => { const r = rod(fg, { pal: 'dark', r: 0.012, name: e.name }); setRod(r, B.P(e.x, 0, -0.02), B.P(e.x, 96, -0.02)); return r; });
    const gg = asm('gallup', root, { title: "Después del 11 de septiembre", sub: `Gallup, ${M.GALLUP_2001.when}: ${M.GALLUP_2001.v}%` });
    const gd = dot(gg, { r: 0.12, pal: 'blue', name: "Gallup, octubre de 2001" }); putAt(B, gd, M.GALLUP_2001.x, M.GALLUP_2001.v, 0.08); gd.userData.home = null;
    let x = M.TRUST[0][0];
    labels.push(...B.tickLabels({ xName: 'year', yName: "confianza (%)", skipY: [100] }),
      ...M.EVENTS.map((e, i) => live(() => x >= e.x ? B.P(e.x, [108, 115, 108, 115][i]) : null, () => e.name)),
      live(() => x >= M.GALLUP_2001.x ? B.P(M.GALLUP_2001.x, M.GALLUP_2001.v).add(V(-0.55, 0.3, 0)) : null, () => `${M.GALLUP_2001.v}%`, "vec blue"),
      live(() => B.P(x, M.trustAt(x)).add(V(0.15, 0.35, 0)), () => `${Math.round(M.trustAt(x))}%`, "vec red"),
      mark("NES 1958–2012 · Pew 2013–2025", () => B.P(1991, 0).add(V(0, -0.75, 0))));
    ups.push(s => {
      x = M.trustX(M.clk(s, 'trust'));
      cv.visible = x > M.TRUST[0][0] + 0.2; if (cv.visible) cv.set(M.trustAt, M.TRUST[0][0], x);
      putAt(B, head, x, M.trustAt(x), 0.1);
      pts.forEach((d, i) => { d.visible = M.TRUST[i][0] <= x + 0.01; });
      flags.forEach((f, i) => { f.visible = x >= M.EVENTS[i].x; });
      gd.visible = x >= M.GALLUP_2001.x;
    });
  }

  // ---------- 4.5 margin of error: bigger samples, narrower intervals ----------
  {
    const X0 = ST.moe, ux = 0.0026, uy = 0.4;
    const B = graphBoard(root, { at: [X0 - 7.4, -2.4, 0], x: [0, 2500], y: [0, 12], unit: [ux, uy], grid: [250, 1], ticks: [500, 2] });
    const cg = asm('moecurve', root, { title: "Margen de error según el tamaño de la muestra", sub: `±1.96·√(0.25/n): con una muestra cuatro veces mayor, el margen se reduce a la mitad` });
    curve(B, cg, M.moe, 70, 2500, { pal: 'ink', r: 0.03, name: "Margen de error" });
    const d = dot(cg, { r: 0.15, pal: 'red', name: "Este tamaño de muestra" }); d.userData.home = null;
    const down = rod(cg, { pal: 'dark', r: 0.012, name: "Guía" }), across = rod(cg, { pal: 'dark', r: 0.012, name: "Guía" });
    M.MOEN.marks.forEach(n => putAt(B, dot(cg, { r: 0.07, pal: 'ink', name: `n = ${n}` }), n, M.moe(n), 0.05));
    const tg = asm('tower', root, { title: "La muestra", sub: "cada bloque son 100 encuestados" });
    const slabs = Array.from({ length: 25 }, () => block(tg, 'paper', "100 encuestados"));
    const ig = asm('interval', root, { title: "El intervalo de la encuesta", sub: `un resultado hipotético de ${M.MOEN.phat}%, más o menos el margen` });
    const I = graphBoard(root, { at: [X0 + 3.5, -2.4 - 40 * 0.2, 0], x: [0, 1], y: [40, 64], unit: [0.8, 0.2], grid: [0, 2], ticks: [0, 4] });
    const bar = block(ig, 'red', "Intervalo", { opacity: 0.85 });
    putAt(I, dot(ig, { r: 0.12, pal: 'ink', name: "La estimación" }), 0.5, M.MOEN.phat, 0.3);
    let n = 100;
    labels.push(...B.tickLabels({ xName: "tamaño de la muestra <i>n</i>", yName: "margen (puntos)", skipY: [12] }), ...I.tickLabels({ xTicks: false, xName: '', yName: '%' }),
      ...M.MOEN.marks.map(m => mark(`±${f1(M.moe(m))}`, () => B.P(m, M.moe(m)).add(V(0.35, 0.3, 0)))),
      live(() => V(X0 + 1.6, -2.4 + Math.ceil(n / 100) * 0.19 + 0.4, 0), () => `<i>n</i> = ${n.toLocaleString('en-US')}`, 'vec'),
      live(() => I.P(1, M.MOEN.phat + M.moe(n)).add(V(0.3, 0, 0)), () => `${M.MOEN.phat}% ± ${f1(M.moe(n))}`, 'board'));
    ups.push(s => {
      n = M.moeN(M.clk(s, 'moe'));
      const e = M.moe(n);
      putAt(B, d, n, e, 0.1);
      setRod(down, B.P(n, 0, 0.05), B.P(n, e, 0.05)); setRod(across, B.P(0, e, 0.05), B.P(n, e, 0.05));
      slabs.forEach((m, i) => { const f = Math.min(Math.max(n / 100 - i, 0), 1); m.visible = f > 0.01; place(m, X0 + 1.0, X0 + 2.2, -2.4 + i * 0.19, -2.4 + i * 0.19 + 0.16 * f, -0.6, 0.6); });
      const a = I.P(0.5, M.MOEN.phat - e), b = I.P(0.5, M.MOEN.phat + e);
      place(bar, a.x - 0.18, a.x + 0.18, a.y, b.y, 0.05, 0.25);
    });
  }

  // ---------- 4.6 question wording: the same 100 people, two wordings ----------
  {
    const X0 = ST.wording, TX = [X0 - 1.7, X0 + 1.7], W = M.WORD;
    floor(root, X0, 0, 8, 4.4);
    const cg = asm('card', root, { title: "La pregunta", sub: "dos formulaciones de la misma pregunta sobre gasto" });
    part(cg, box(8.4, 1.5, 0.06, 0.01), { pal: 'board', tone: 'lo', pos: [X0, 2.6, -1.4], name: "Tarjeta de pregunta" });
    const yg = asm('toolittle', root, { title: "“Muy poco”", sub: "encuestados que dicen que el gasto es muy bajo" });
    const ng = asm('other', root, { title: "Lo adecuado o demasiado", sub: "todos los demás" });
    const red = swarm(yg, sphere(0.14), W.n, { pal: 'red', name: "Dice muy poco", o: [X0, 0, 0] }), pap = swarm(ng, sphere(0.14), W.n, { pal: 'paper', name: "Dice lo adecuado o demasiado", o: [X0, 0, 0] });
    const slot = (t, q, out) => out.set(TX[t] + (q % 5 - 2) * 0.32, FY + 0.14 + Math.floor(q / 10) * 0.3, (Math.floor(q / 5) % 2 - 0.5) * 0.32);
    // ids 0…yesB−1 say too little to both; yesB…yesA−1 only to A; the rest to neither
    const where = (i, b) => {
      if (i < W.yesB) return [0, i];
      if (i < W.yesA) return b ? [1, W.n - W.yesA + (i - W.yesB)] : [0, i];
      return [1, i - W.yesA];
    };
    let w = 0;
    labels.push(live(() => V(X0 - 3.95, 2.6, -1.35), () => (w < 0.5 ? W.A : W.B).replace(', or', ',<br>or'), 'board'),
      live(() => V(TX[0], FY + 2.75, 0), () => `muy poco: ${w < 0.5 ? W.yesA : W.yesB}`, "vec red"),
      live(() => V(TX[1], FY + 2.75, 0), () => `other: ${W.n - (w < 0.5 ? W.yesA : W.yesB)}`, "vec grey"),
      mark("hipotético: 100 encuestados", () => V(X0, FY - 0.3, 2.6)));
    ups.push(s => {
      w = M.wordAt(M.clk(s, 'wording'));
      red.begin(); pap.begin();
      for (let i = 0; i < W.n; i++) {
        const [ta, qa] = where(i, 0), [tb, qb] = where(i, 1);
        slot(ta, qa, tA); slot(tb, qb, tB); lerpV(tC, tA, tB, w);
        if (ta !== tb) tC.y += 1.6 * Math.sin(Math.PI * w);
        (((w < 0.5 ? ta : tb) === 0) ? red : pap).put(tC.x, tC.y, tC.z);
      }
      red.end(); pap.end();
    });
  }

  // ---------- 4.7 the ideology map: voters stand where they think government belongs; yes-voters rise ----------
  {
    const X0 = ST.ideo, sx = 4.3, sz = 3.3, MP = (x, y, h = 0) => V(X0 + sx * x, FY + h, -sz * y);
    floor(root, X0, 0, 9.6, 7.6);
    lines(root, [X0 - sx, FY + 0.005, 0, X0 + sx, FY + 0.005, 0, X0, FY + 0.005, sz, X0, FY + 0.005, -sz], COLOR.mid);
    const SW = {};
    for (const [key, keys, pal, title, sub] of [['liberal', ['lib'], 'blue', "Liberales", "más gobierno en la economía, menos en la vida personal"], ['conservative', ['con'], 'red', "Conservadores", "menos gobierno en la economía, más para defender el orden tradicional"],
      ['libertarian', ['lbt'], 'dark', "Libertarios", "poco gobierno en ambos"], ['moderate', ['mod', 'com'], 'paper', "Moderados y otros", "en un punto intermedio, o más gobierno en ambos"]]) {
      const g = asm(key, root, { title, sub });
      const sw = swarm(g, sphere(0.13), 60, { pal, name: title, o: [X0, 0, 0] });
      for (const k of keys) SW[k] = sw;
    }
    const flag = (key, p, pal, title) => {
      const g = asm(key, root, { title, sub: "la plataforma del partido, aproximadamente donde se ubican sus votantes" });
      const at = MP(...p);
      part(g, cyl(0.04, 3.2), { pal: 'dark', pos: [at.x, FY + 1.6, at.z], name: "Asta de bandera" });
      part(g, box(1.0, 0.6, 0.05), { pal, pos: [at.x + 0.52, FY + 2.85, at.z], name: title });
      labels.push(mark(title.replace(' platform', '<br>platform'), () => V(at.x + 0.52, FY + 3.55, at.z)));
    };
    flag('dem', M.PARTY.D, 'blue', "Plataforma demócrata"); flag('rep', M.PARTY.R, 'red', "Plataforma republicana");
    let at = M.ideoAt(0);
    labels.push(mark('liberal', () => MP(-0.75, -0.95), "vec blue"), mark('conservative', () => MP(1, 0.6).add(V(1.3, 0, 0)), "vec red"), mark('libertarian', () => MP(0.75, -0.95), "vec grey"), mark("más de ambos", () => MP(-0.75, 0.95)),
      mark("← más gobierno en la economía", () => MP(-0.55, -1).add(V(0, 0, 0.75))), mark("menos →", () => MP(0.6, -1).add(V(0, 0, 0.75))),
      mark("más gobierno<br>en la vida personal ↑", () => MP(-1, 0.3).add(V(-1.1, 0, 0))), mark("menos ↓", () => MP(-1, -0.4).add(V(-0.6, 0, 0))),
      live(() => V(X0 - 4.8, FY + 4.4, -sz), () => `${M.ISSUES[at.k].q} &nbsp;sí: ${Math.round(100 * M.yesShare(at.k))}%`, 'board'));
    ups.push(s => {
      at = M.ideoAt(M.clk(s, 'ideo'));
      for (const sw of new Set(Object.values(SW))) sw.begin();
      M.VOTERS.forEach((v, i) => { const h = 0.13 + (M.yes(v, at.k) ? 1.3 * at.up : 0) + 0.04 * Math.sin(i); const p = MP(v.x, v.y, h); SW[v.g].put(p.x, p.y, p.z); });
      for (const sw of new Set(Object.values(SW))) sw.end();
    });
  }

  // ---------- 4.8 policy follows those who take part: turnout lifts citizens into the electorate ----------
  {
    const X0 = ST.turnout, sx = 5, UP = 2.6;
    floor(root, X0, 0, 11.4, 2.6, FY, "Ciudadanos");
    const sh = asm('policy', root, { title: "Política pública", sub: "sigue la posición promedio de quienes votan" });
    floor(sh, X0, 0, 11.4, 2.6, FY + UP, "El electorado");
    const PY = FY + UP + 1.9;
    setRod(rod(sh, { pal: 'dark', r: 0.02, name: "De liberal a conservador" }), V(X0 - sx, PY, 0), V(X0 + sx, PY, 0));
    const ptr = part(sh, new THREE.ConeGeometry(0.22, 0.6, 24), { pal: 'red', tone: 'hi', name: "Política pública", rot: [Math.PI, 0, 0] }); ptr.userData.home = null;
    const mid = part(sh, cyl(0.03, 0.4), { pal: 'ink', name: "Promedio de todos los ciudadanos", pos: [X0 + sx * M.ALL_MEAN, PY, 0] });
    const G = { young: asm('young', root, { title: "Ciudadanos menores de 30", sub: "hipotético: tendencia liberal" }), old: asm('old', root, { title: "Ciudadanos de 65 años o más", sub: "hipotético: tendencia conservadora" }) };
    const ms = M.TURN.map(p => ball(G[p.grp], p.grp === 'young' ? 'blue' : 'paper', p.grp === 'young' ? "Ciudadano menor de 30" : "Ciudadano de 65 años o más", 0.14));
    let ty = M.TO.youngLo;
    labels.push(mark('liberal', () => V(X0 - sx, PY + 0.4, 0)), mark('conservative', () => V(X0 + sx, PY + 0.4, 0)),
      mark("quienes votan", () => V(X0 - sx - 1.9, FY + UP + 0.15, 0)), mark("quienes no votan", () => V(X0 - sx - 1.9, FY + 0.15, 0)),
      mark("todos los ciudadanos", () => mid.position.clone().add(V(0, -0.45, 0))),
      live(() => V(X0 - 1.2, PY + 1.2, 0), () => `participación de menores de 30: ${Math.round(100 * ty)}% · de 65 o más: ${Math.round(100 * M.TO.old)}%`, 'board'));
    ups.push(s => {
      ty = M.youngTurnout(M.clk(s, 'turnout'));
      M.TURN.forEach((p, i) => { const v = M.votes(p, ty); ms[i].position.set(X0 + sx * p.x, FY + 0.14 + UP * v, (p.grp === 'young' ? 0.55 : -0.55) + (p.r - 0.5) * 0.5); });
      ptr.position.set(X0 + sx * M.policyAt(ty), PY + 0.32, 0);
    });
  }

  // ---------- 4.9 fiscal policy: Keynesian rounds of spending; supply-side rounds of investment ----------
  {
    const X0 = ST.fiscal, R = 2.1, C = [X0 - 3.5, X0 + 3.5];
    floor(root, X0, 0, 18, 5.6);
    const NAMES = [["el gobierno gasta", "las empresas venden más", "las empresas contratan", "los hogares gastan"], ["recorte de impuestos", "ahorro e inversión", "más capital", "más producción y empleos"]];
    const ang = q => Math.PI / 2 - q * Math.PI / 2;                          // stations at back, right, front, left
    const P = (i, th, h = 0) => V(C[i] + R * Math.cos(th), FY + h, -R * Math.sin(th));
    const sides = [['keynes', "Keynesiano (lado de la demanda)", "el gasto del gobierno inicia rondas de gasto; cada ronda es menor", 'blue'], ['supply', "Lado de la oferta", "los recortes de impuestos dejan más para ahorrar e invertir; el capital crece", 'red']].map(([key, title, sub, pal], i) => {
      const g = asm(key, root, { title, sub });
      ring(g, C[i], 0, R);
      NAMES[i].forEach((n, q) => { const p = P(i, ang(q)); part(g, box(0.7, 0.45, 0.5), { pal: q ? 'paper' : pal, pos: [p.x, FY + 0.23, p.z], name: n }); labels.push(mark(n, () => P(i, ang(q), 0.85))); });
      const toks = Array.from({ length: 10 }, () => ball(g, pal, i ? "Inversión" : "Gasto", 0.12));
      const stack = Array.from({ length: M.FIS.laps }, () => block(g, pal, i ? "Capital nuevo" : "Una ronda de gasto"));
      return { toks, stack };
    });
    let at = M.fisAt(0);
    labels.push(mark("keynesiano", () => V(C[0], FY + 0.1, R + 0.9), "vec blue"), mark("economía de la oferta", () => V(C[1], FY + 0.1, R + 0.9), "vec red"),
      live(() => V(C[0] - R - 1.6, FY + 0.07 * M.spentBy(at.t) * (1 - at.reset) + 0.5, 0), () => `spent ${f1(M.spentBy(at.t))}`, "vec blue"),
      live(() => V(C[1] + R + 1.6, FY + 0.47 * Math.min(at.t, M.FIS.laps) * (1 - at.reset) + 0.5, 0), () => `capital +${Math.min(Math.floor(at.t + 0.001), M.FIS.laps)}`, "vec red"));
    ups.push(s => {
      at = M.fisAt(M.clk(s, 'fiscal'));
      const th0 = ang(0) - 2 * Math.PI * at.f, keep = 1 - at.reset;
      sides.forEach((sd, i) => {
        const n = i ? 6 : Math.round(M.ROUNDS[at.lap]);
        sd.toks.forEach((t, j) => { t.visible = j < n && at.t < M.FIS.laps; t.position.copy(P(i, th0 + j * 0.11, 0.14)); t.scale.setScalar(Math.max(keep, 0.001)); });
        let y = FY;
        sd.stack.forEach((m, j) => {
          const g = Math.min(Math.max(at.t - j, 0), 1) * keep, h = i ? 0.42 * g : 0.07 * M.ROUNDS[j] * g;
          const cx = C[i] + (i ? 1 : -1) * (R + 1.6); m.visible = h > 0.002; place(m, cx - 0.45, cx + 0.45, y, y + h, -0.45, 0.45); y += h + (h > 0.002 ? 0.05 : 0);
        });
      });
    });
  }

  // ---------- 4.9 monetary policy: the Fed moves its target rate; borrowing flows faster or slower ----------
  {
    const X0 = ST.fed;
    floor(root, X0, 0, 14, 4.4);
    const fg = asm('fomc', root, { title: "La Reserva Federal", sub: "su Comité Federal de Mercado Abierto fija una meta para las tasas de interés a corto plazo" });
    part(fg, box(1.8, 1.4, 1.4), { pal: 'paper', pos: [X0 - 5.4, FY + 0.7, 0], name: "La Fed" });
    for (const dx of [-0.6, -0.2, 0.2, 0.6]) part(fg, cyl(0.1, 1.1), { pal: 'base', pos: [X0 - 5.4 + dx, FY + 0.7, 0.75], name: "Columna" });
    part(fg, box(2.1, 0.2, 1.6), { pal: 'paper', pos: [X0 - 5.4, FY + 1.5, 0], name: "La Fed" });
    const B = graphBoard(root, { at: [X0 - 3.6, FY, 0], x: [0, 1], y: [0, 6], unit: [0.9, 0.7], grid: [0, 1], ticks: [0, 1] });
    const rg = asm('rate', root, { title: "La tasa objetivo", sub: "la tasa de fondos federales que busca la Fed (valores hipotéticos)" });
    const col = block(rg, 'red', "Tasa objetivo");
    const bg = asm('bank', root, { title: "Bancos", sub: "prestan a tasas que siguen a las de la Fed" });
    part(bg, box(1.8, 1.2, 1.4), { pal: 'paper', pos: [X0 - 0.2, FY + 0.6, 0], name: "Orilla" });
    part(bg, new THREE.CylinderGeometry(0.05, 1.15, 0.6, 4, 1).rotateY(Math.PI / 4), { pal: 'paper', pos: [X0 - 0.2, FY + 1.5, 0], name: "Techo del banco" });
    const eg = asm('economy', root, { title: "Hogares y empresas", sub: "piden más prestado para comprar casas, autos y máquinas cuando el crédito es barato" });
    for (const [dx, h] of [[-0.8, 0.9], [0, 1.3], [0.8, 0.7]]) part(eg, box(0.6, h, 0.9), { pal: 'paper', pos: [X0 + 4.9 + dx, FY + h / 2, 0], name: "Hogar o empresa" });
    const lg = asm('loans', root, { title: "Endeudamiento", sub: "préstamos que salen para gastarse: más cuando las tasas son bajas" });
    setRod(rod(lg, { pal: 'dark', r: 0.02, name: "Préstamos" }), V(X0 + 0.7, FY + 0.6, 0), V(X0 + 4.0, FY + 0.6, 0));
    const toks = Array.from({ length: M.FED.tokens }, () => ball(lg, 'blue', "Un préstamo", 0.13));
    let r = M.FED.hi;
    labels.push(...B.tickLabels({ xTicks: false, xName: '', yName: "tasa objetivo (%)" }),
      mark("la Fed", () => V(X0 - 5.4, FY + 2.0, 0)), mark('banks', () => V(X0 - 0.2, FY + 2.15, 0)), mark("hogares y empresas", () => V(X0 + 4.9, FY + 1.75, 0)),
      live(() => B.P(0.5, r).add(V(0, 0.35, 0)), () => `${r.toFixed(2)}%`, "vec red"),
      live(() => V(X0 + 2.35, FY + 1.35, 0), () => r < 3 ? "crédito barato: más endeudamiento" : "crédito caro: menos endeudamiento", 'mark'));
    ups.push(s => {
      const c = M.clk(s, 'fed'); r = M.fedRate(c);
      const a = B.P(0.5, 0), b = B.P(0.5, r); place(col, a.x - 0.25, a.x + 0.25, a.y, b.y, -0.25, 0.25);
      const fl = M.flow(r);
      toks.forEach((t, i) => {
        const ph = M.frac(c * M.FED.trips / M.FED.run + i / M.FED.tokens), rank = (i * 5 % M.FED.tokens) / M.FED.tokens;
        t.position.set(X0 + 0.7 + 3.3 * ph, FY + 0.6, 0);
        t.scale.setScalar(Math.max(0.001, M.smooth((fl - rank) * 8 + 0.5) * Math.sqrt(M.bump(0, 1, ph))));
      });
    });
  }

  // ---------- 4.10 education and public health: national, state, or neither? ----------
  {
    const X0 = ST.levels, PX = [X0 - 4.6, X0 + 0.6, X0 + 5.2], TZ = 1.5;
    floor(root, X0, 0.3, 14, 5.2);
    const ng = asm('national', root, { title: "El gobierno nacional", sub: "el Congreso, el presidente y las agencias federales" });
    part(ng, box(2.4, 1.6, 1.4), { pal: 'paper', pos: [PX[0], FY + 0.8, -0.9], name: "Gobierno nacional" });
    part(ng, new THREE.SphereGeometry(0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'paper', pos: [PX[0], FY + 1.6, -0.9], name: "Cúpula" });
    const sg = asm('states', root, { title: "Los 50 estados", sub: "cada uno con sus propias escuelas y departamentos de salud" });
    const sgeo = box(0.32, 0.36, 0.32, 0.03);
    for (let i = 0; i < 50; i++) part(sg, sgeo, { pal: 'paper', tone: 'lo', pos: [PX[1] + (i % 10 - 4.5) * 0.42, FY + 0.18, -0.4 - Math.floor(i / 10) * 0.42], name: "Un estado" });
    const pg = asm('private', root, { title: "Individuos, familias y mercados", sub: "se deja a la decisión privada" });
    for (const [dx, dz] of [[-0.6, -0.9], [0.1, -1.2], [0.7, -0.7]]) {
      part(pg, box(0.5, 0.45, 0.5), { pal: 'paper', pos: [PX[2] + dx, FY + 0.23, dz], name: "Un hogar" });
      part(pg, new THREE.ConeGeometry(0.42, 0.35, 4).rotateY(Math.PI / 4), { pal: 'paper', pos: [PX[2] + dx, FY + 0.62, dz], name: "Un hogar" });
    }
    const tg = asm('tokens', root, { title: "Responsabilidad", sub: `${M.LV.tokens} proporciones de responsabilidad en educación y salud pública` });
    const toks = Array.from({ length: M.LV.tokens }, () => ball(tg, 'red', "Una parte de la responsabilidad", 0.2));
    const slot = (k, q, out) => out.set(PX[k] + (q % 3 - 1) * 0.42, FY + 0.2 + Math.floor(q / 6) * 0.4, TZ + (Math.floor(q / 3) % 2 - 0.5) * 0.42);
    let at = M.lvAt(0);
    labels.push(...M.LEVELS.map((n, k) => mark(n, () => V(PX[k], FY - 0.1, TZ + 0.9))),
      live(() => V(X0 - 2.4, FY + 3.4, 0), () => `la postura ${M.SPLIT[at.k].name} (estilizada): ${M.SPLIT[at.k].n.join(' · ')}`, 'board'));
    ups.push(s => {
      at = M.lvAt(M.clk(s, 'levels'));
      toks.forEach((t, i) => {
        const [ka, qa] = M.pileOf(at.prev, i), [kb, qb] = M.pileOf(at.k, i);
        slot(ka, qa, tA); slot(kb, qb, tB); lerpV(t.position, tA, tB, at.u);
        if (ka !== kb || qa !== qb) t.position.y += 1.4 * Math.sin(Math.PI * at.u);
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
