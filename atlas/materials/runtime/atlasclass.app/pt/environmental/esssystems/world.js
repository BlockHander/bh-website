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
function riders(g, cv, n, { pal = 'blue', r = 0.12, name = "Marcador", closed = false } = {}) {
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
    const sp = asm('spectrum', root, { title: "O espectro das visões de mundo", sub: "do ecocêntrico, a natureza em primeiro lugar, ao tecnocêntrico, a tecnologia em primeiro lugar" });
    M.BANDS.forEach(([n, a, b], i) => part(sp, box((b - a) * W - 0.06, 0.3, 2, 0.04), { pal: ['paper', 'base', 'dark'][i], tone: 'mid', pos: [X((a + b) / 2), 0.15, 0], name: n[0].toUpperCase() + n.slice(1) }));
    // a tree at the ecocentric end, a factory at the technocentric end
    tree(sp, V(X(0) - 0.9, 0, -0.4), "A natureza por si mesma", 2.2);
    part(sp, box(1.4, 1.3, 1.2, 0.04), { pal: 'dark', tone: 'mid', pos: [X(1) + 1.1, 0.65, -0.4], name: "Indústria e tecnologia" });
    part(sp, cyl(0.16, 1.4, 12), { pal: 'dark', tone: 'lo', pos: [X(1) + 1.5, 2, -0.4], name: "Indústria e tecnologia" });
    labels.push(...M.BANDS.map(([n, a, b]) => mark(n, () => V(X((a + b) / 2), -0.5, 1.1), 'tick')));
    for (const e of M.EVS) {
      const g = asm(e.key, root, { title: e.name, sub: e.view });
      person(g, V(X(e.pos), 0.3, 0), e.name, 'paper', 1.25);
      labels.push(mark(e.name, () => V(X(e.pos), 2.75, 0), 'mark'));
    }
    const pg = asm('pointer', root, { title: "O sistema de valores de uma pessoa", sub: "moldado pela cultura, pela religião, pela educação, pela economia e pela experiência; ele pode mudar" });
    const tipC = mover(pg, new THREE.ConeGeometry(0.28, 0.6, 18).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "Um sistema de valores" });
    const halo = mover(pg, new THREE.TorusGeometry(0.75, 0.06, 8, 40).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "Visão de mundo mais próxima" });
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
      const cx = x0 + (i - 1) * 7.2, g = asm(kd.key, root, { title: kd.name, sub: `${kd.energy ? 'energy' : "sem energia"} e ${kd.matter ? 'matter' : "sem matéria"} ultrapassam o limite: ${kd.eg}` });
      walls(g, 4.4, 3.2, 3, V(cx, 2, 0), `${kd.name} boundary`);
      part(g, box(5.4, 0.16, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [cx, 0.3, 0], name: "Solo" });
      const ride = [];
      const across = y => path([V(cx - 3.8, y, 0), V(cx, y + 0.25, 0), V(cx + 3.8, y, 0)]);
      const inside = y => path([V(cx - 1.4, y, 0.6), V(cx, y + 0.5, -0.6), V(cx + 1.4, y, 0.6), V(cx, y - 0.5, 0.9)], true);
      if (kd.energy) { const cv = across(2.8); tube(g, cv, "Energia que entra e que sai"); ride.push(riders(g, cv, 5, { pal: 'red', r: 0.13, name: "Energia" })); }
      else { const cv = inside(2.6); ride.push(riders(g, cv, 3, { pal: 'red', r: 0.13, name: "Energia, mantida dentro", closed: true })); }
      if (kd.matter) { const cv = across(1.2); tube(g, cv, "Matéria entrando e saindo"); ride.push(riders(g, cv, 5, { pal: 'blue', r: 0.15, name: "Matéria" })); }
      else { const cv = inside(1.3); tube(g, cv, "Matéria circulando por dentro", { closed: true }); ride.push(riders(g, cv, 4, { pal: 'blue', r: 0.15, name: "Matéria, circulando por dentro", closed: true })); }
      labels.push(mark(kd.name.replace(' system', ''), () => V(cx, 4.1, 0), 'mark'));
      ups.push(s => { const u = M.U(s, 'kinds'); ride.forEach(f => f(frac1(u * 3))); });
    });
  }

  // ---------- 1.2 storages and flows: a lake's water budget ----------
  {
    const x0 = ST.flows, L = M.LAKE, base = 0.6, Hmax = 3.2;
    const lk = asm('lake', root, { title: "O lago: um reservatório", sub: `cerca de ${M.k(L.V)} mil m³ de água` });
    walls(lk, 6, Hmax, 3, V(x0, base + Hmax / 2, 0), "A bacia do lago", 0.06);
    part(lk, box(7, 0.3, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [x0, base - 0.15, 0], name: "Fundo do lago" });
    const water = mover(lk, new THREE.BoxGeometry(1, 1, 1), { pal: 'blue', tone: 'mid', name: "Água armazenada", mat: ghost('blue', 0.55) });
    const level = s => 1.9 + 0.9 * (M.storeAt(M.U(s, 'flows')) - L.V) / L.swing;
    const rv = asm('river', root, { title: "Rio de entrada: uma transferência", sub: `${L.river} mil m³ por dia; a água se move, mas continua líquida` });
    const cIn = path([V(x0 - 7, 3.4, 0), V(x0 - 4.8, 3.2, 0), V(x0 - 3.2, 2.4, 0), V(x0 - 2.2, 1.8, 0)]);
    tube(rv, cIn, "Leito do rio", { r: 0.18, pal: 'base', tone: 'mid' });
    const inR = riders(rv, cIn, 6, { pal: 'blue', name: "Água do rio" });
    const ou = asm('outflow', root, { title: "Saída: uma transferência", sub: `${L.outflow} mil m³ por dia saem pelo riacho de saída` });
    const cOut = path([V(x0 + 2.2, 1.2, 0), V(x0 + 3.4, 1.0, 0), V(x0 + 5, 0.7, 0), V(x0 + 7, 0.6, 0)]);
    tube(ou, cOut, "Riacho de saída", { r: 0.18, pal: 'base', tone: 'mid' });
    const outR = riders(ou, cOut, 5, { pal: 'blue', name: "Água que sai" });
    const rn = asm('rain', root, { title: "Chuva: uma entrada", sub: `${L.rain} mil m³ por dia em média, mais na estação chuvosa` });
    const cloud = [[-1.2, 0], [0, 0.3], [1.1, 0.05], [0.4, -0.1]].map(([dx, dy]) => { const m = part(rn, SPH, { pal: 'paper', tone: 'mid', pos: [x0 - 1 + dx, 6.6 + dy, 0], name: "Nuvem" }); m.scale.set(0.9, 0.55, 0.7); return m; });
    const drops = Array.from({ length: 10 }, (_, i) => mover(rn, new THREE.SphereGeometry(0.07, 8, 6), { pal: 'blue', tone: 'hi', name: "Chuva" }));
    const ev = asm('evap', root, { title: "Evaporação: uma transformação", sub: `${L.evap} mil m³ por dia passam de líquido a vapor e saem como gás` });
    const vap = Array.from({ length: 8 }, () => mover(ev, SPH, { pal: 'red', tone: 'hi', name: "Vapor de água" }));
    labels.push(mark(`rio entrando ${L.river}`, () => V(x0 - 6, 4.1, 0), "vec blue"), mark(`outflow ${L.outflow}`, () => V(x0 + 5.6, 1.5, 0), "vec blue"),
      mark(`evaporation ${L.evap}`, () => V(x0 + 2.4, 6.4, 0), "vec red"), live(() => V(x0 - 1, 7.5, 0), () => `rain ${M.f(M.rainAt(M.U(now, 'flows')), 1)}`, "vec blue"),
      live(() => V(x0 - 3.9, 0.2, 1.6), () => `${M.k(M.storeAt(M.U(now, 'flows')))} mil m³`, 'tick'));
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
    const bw = asm('bowl', root, { title: "Retroalimentação negativa", sub: "uma mudança desencadeia uma resposta que a desfaz: o sistema volta ao seu ponto de referência (estável)" });
    part(bw, profile([[-2.6, 0], ...bowlPts, [2.6, 0]], 1.4), { pal: 'paper', tone: 'mid', pos: [xb, 0, 0], name: "Um vale" });
    const bball = mover(bw, SPH, { pal: 'blue', tone: 'hi', name: "O sistema" }); bball.scale.setScalar(R);
    const hl = asm('hill', root, { title: "Retroalimentação positiva", sub: "uma mudança desencadeia uma resposta que se soma a ela: o sistema se afasta de onde estava (instável)" });
    part(hl, profile([[-2.6, 0], ...hillPts, [2.6, 0]], 1.4), { pal: 'paper', tone: 'mid', pos: [xh, 0, 0], name: "Um topo de morro" });
    const hball = mover(hl, SPH, { pal: 'red', tone: 'hi', name: "O sistema" }); hball.scale.setScalar(R);
    const series = (g, n) => M.loopSeries(g).slice(0, n + 1).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(' → ');
    labels.push(live(() => V(xb, 4.4, 0), () => series(M.LOOP.neg, M.loopAt(M.U(now, 'feedback'))), "vec blue"),
      live(() => V(xh, 4.4, 0), () => series(M.LOOP.pos, M.loopAt(M.U(now, 'feedback'))), "vec red"),
      mark("negativa: volta ao ponto de referência", () => V(xb, -0.5, 1), 'tick'), mark("positiva: afasta-se, cada vez mais rápido", () => V(xh, -0.5, 1), 'tick'));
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
    const lg = asm('landscape', root, { title: "A paisagem de estabilidade", sub: "cada vale é um estado estável; uma bola no fundo fica ali. A carga inclina o terreno." });
    const lc = liveCurve(B, lg, { r: 0.05, pal: 'ink', name: "A paisagem" });
    const bl = asm('ball', root, { title: "O estado do lago", sub: "límpido no vale da esquerda, turvo no da direita" });
    const ball = mover(bl, SPH, { pal: 'red', tone: 'hi', name: "O estado do lago" }); ball.scale.setScalar(0.24);
    const pd = asm('pond', root, { title: "O lago", sub: "água límpida com plantas enraizadas, ou verde e turva com algas" });
    const xp = x0 + 4.4;
    const clear = mover(pd, cyl(1.6, 0.2, 40), { pal: 'blue', tone: 'mid', name: "Água clara" }), murky = mover(pd, cyl(1.6, 0.2, 40), { pal: 'dark', tone: 'mid', name: "Água turva, cheia de algas" });
    clear.position.set(xp, 1.2, 0); murky.position.set(xp, 1.2, 0);
    part(pd, cyl(1.8, 0.16, 40), { pal: 'base', tone: 'lo', pos: [xp, 1.02, 0], name: "Margem" });
    const plants = [0, 1, 2, 3].map(i => part(pd, cyl(0.04, 0.8, 6), { pal: 'dark', tone: 'mid', pos: [xp - 0.7 + i * 0.45, 1.6, 0.6 - (i % 2) * 0.8], name: "Plantas com raízes" }));
    const ld = asm('load', root, { title: "A carga de nutrientes", sub: `o lago vira turvo em ${M.r0(M.TIP.up)}, mas só volta a ficar límpido abaixo de ${M.r0(M.TIP.down)}` });
    const X = L => x0 - 5.4 + 7.2 * L / 100, yL = -0.5;
    part(ld, box(7.4, 0.12, 0.5, 0.03), { pal: 'base', tone: 'mid', pos: [x0 - 1.8, yL, 0], name: "Escala de carga, de 0 a 100" });
    for (const L of [M.TIP.down, M.TIP.up]) part(ld, box(0.06, 0.5, 0.55), { pal: 'ink', tone: 'mid', pos: [X(L), yL + 0.2, 0], name: "Ponto de inflexão" });
    const slider = mover(ld, box(0.3, 0.42, 0.6, 0.05), { pal: 'red', tone: 'hi', name: "Carga agora" });
    labels.push(mark('clear', () => B.P(-1, -0.95, 0.2), 'tick'), mark('turbid', () => B.P(1, -0.95, 0.2), 'tick'),
      mark("pontos de inflexão", () => V(x0 - 1.8, yL - 0.55, 0.3), 'tick'),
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
    const mg = asm('deermodel', root, { title: "O modelo", sub: `crescimento logístico: r = ${D.r} por ano em direção a K = ${D.K} cervos` });
    curve(B, mg, M.logistic, 0, 16, { pal: 'red', tone: 'mid', r: 0.04, name: "Previsão do modelo" });
    const cur = mover(mg, SPH, { pal: 'red', tone: 'hi', name: "Modelo agora" }); cur.scale.setScalar(0.14);
    const cg = asm('counts', root, { title: "As contagens", sub: "as contagens reais se espalham em torno do modelo: nenhum modelo é o próprio sistema" });
    const dots = M.COUNTS.map(([t, n]) => { const m = mover(cg, SPH, { pal: 'blue', tone: 'hi', name: `Contagem no ano ${t}` }); m.scale.setScalar(0.11); m.position.copy(B.P(t, n, 0.08)); return m; });
    // the model as a box diagram: births in, deaths out, one storage
    const bx = asm('boxmodel', root, { title: "O sistema como diagrama", sub: "um reservatório de cervos com uma entrada (nascimentos) e uma saída (mortes): o mesmo sistema, como caixas e setas" });
    const xs = x0 - 6.2;
    part(bx, box(2, 1.4, 1, 0.06), { pal: 'paper', tone: 'mid', pos: [xs, 3.2, 0], name: "Veados (reservatório)" });
    const aIn = arrow(bx, 'dark', { name: "Nascimentos (entrada)" }), aOut = arrow(bx, 'dark', { name: "Mortes (saída)" });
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
      part(g, box(5.4, 0.2, 3.6, 0.04), { pal: 'base', tone: 'lo', pos: [cx, 0.1, 0], name: "Chão da floresta" });
      const trees = [], stumps = [];
      for (let i = 0; i < n; i++) {
        const at = V(cx - 2.3 + (i % cols) * 0.66, 0.2, -1.3 + Math.floor(i / cols) * 0.65);
        trees.push(tree(g, at, "Madeira em pé (capital natural)", 0.78));
        const st = mover(g, cyl(0.1, 0.16, 10), { pal: 'red', tone: 'hi', name: "Cortada além da renda" }); st.position.set(at.x, 0.28, at.z); st.visible = false; stumps.push(st);
      }
      ups.push(s => {
        const t = M.forestYear(M.U(s, 'capital')), left = Math.round(Math.min(M.stockAt(h, t), F.S0) / F.per);
        trees.forEach((tr, i) => { const on = i < left; tr.forEach(m => { m.visible = on; }); stumps[i].visible = !on; });
      });
      labels.push(live(() => V(cx, 2.4, 0), () => `${M.k(M.stockAt(h, M.forestYear(M.U(now, 'capital'))))} m³`, h > F.income ? "vec red" : "vec blue"),
        mark(`colheita de ${h} m³ por ano`, () => V(cx, -0.5, 1.9), 'tick'));
    };
    plot(x0 - 3.2, 'kept', `Colheita de ${F.low} m³ por ano`, `igual à renda natural (${F.g * 100}% de crescimento de ${M.k(F.S0)} m³): o capital permanece`, F.low);
    plot(x0 + 3.2, 'over', `Colheita de ${F.high} m³ por ano`, `mais que a renda: o próprio capital é gasto, restam ${M.k(F.end)} m³ depois de ${F.years} anos`, F.high);
  }

  // ---------- 1.3 three pillars, and the seventeen goals ----------
  {
    const x0 = ST.pillars, H = 3, xs = [-2.4, 0, 2.4];
    const keys = ['penv', 'psoc', 'pecon'], cols = M.PILLARS.map(([n, d], i) => {
      const g = asm(keys[i], root, { title: `O pilar ${n}`, sub: d });
      part(g, box(1.4, 0.3, 1.4, 0.04), { pal: 'base', tone: 'mid', pos: [x0 + xs[i], 0.15, 0], name: "Base" });
      const c = mover(g, cyl(0.42, 1, 24), { pal: i === 0 ? 'red' : 'paper', tone: 'mid', name: `pilar ${n[0].toUpperCase() + n.slice(1)}` });
      labels.push(mark(n, () => V(x0 + xs[i], -0.4, 1), 'tick'));
      return c;
    });
    const rf = asm('roof', root, { title: "Sustentabilidade", sub: "sustentado pelos três; enfraqueça um e ele tomba" });
    const roof = mover(rf, box(6.6, 0.32, 1.8, 0.05), { pal: 'dark', tone: 'mid', name: "Desenvolvimento sustentável" });
    const sg = asm('sdgs', root, { title: "Os Objetivos de Desenvolvimento Sustentável", sub: "17 objetivos e 169 metas acordados pela ONU em 2015, para 2030" });
    const tiles = M.SDGS.map((n, i) => mover(sg, box(0.36, 0.36, 0.1, 0.03), { pal: 'paper', tone: 'mid', name: `Objetivo ${i + 1}: ${n}` }));
    const lit = mover(sg, box(0.4, 0.4, 0.12, 0.03), { pal: 'red', tone: 'hi', name: "Meta" });
    labels.push(live(() => V(x0, -1.9, 0.5), () => { const i = M.sdgAt(M.U(now, 'pillars')); return `Objetivo ${i + 1}: ${M.SDGS[i]}`; }, "vec red"));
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
    const fg = asm('foot', root, { title: "Pegada ecológica", sub: `${M.f(L.per, 1)} gha por pessoa: a área necessária para fornecer o que cada pessoa usa e absorver os seus resíduos` });
    let y = 0.2;
    const blocks = L.parts.map(([n, v], i) => { const m = mover(fg, box(w, 1, w, 0.03), { pal: i === 0 ? 'red' : ['paper', 'base'][i % 2], tone: 'mid', name: `${n[0].toUpperCase() + n.slice(1)}: ${M.f(v, 1)} gha` }); const y0 = y; y += v * S; return [m, y0, v]; });
    const bg = asm('biocap', root, { title: "Biocapacidade", sub: `${M.f(L.bio, 1)} gha por pessoa: o que a terra e a água do país conseguem renovar` });
    const bio = part(bg, box(w, L.bio * S, w, 0.03), { pal: 'blue', tone: 'mid', pos: [x0 + 0.2, 0.2 + L.bio * S / 2, 0], name: "Biocapacidade" });
    part(fg, box(6.4, 0.2, 2.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 0.8, 0.1, 0], name: "Solo" });
    const eg = asm('earths', root, { title: "Terras necessárias", sub: `se todos vivessem assim, ${M.f(L.earths, 2)} Terras; o mundo como um todo usa ${M.f(M.WORLD.earths, 1)}` });
    const ne = Math.floor(L.earths);
    for (let i = 0; i <= ne; i++) {
      const share = i < ne ? 1 : L.earths - ne;
      part(eg, new THREE.SphereGeometry(0.62 * Math.cbrt(share), 24, 16), { pal: 'paper', tone: 'mid', pos: [x0 + 3.2 + (i % 2) * 1.4, 1 + Math.floor(i / 2) * 1.4, 0], name: i < ne ? "Uma Terra" : `Um terço de uma Terra` });
    }
    labels.push(...L.parts.filter(([, v]) => v >= 1).map(([n, v], i) => mark(`${n} ${M.f(v, 1)}`, () => V(x0 - 3.7, blocks[i][1] + v * S / 2, 0), i === 0 ? "vec red" : 'tick')),
      mark(`o resto ${M.f(L.parts.filter(([, v]) => v < 1).reduce((a, [, v]) => a + v, 0), 1)}`, () => V(x0 - 3.7, 0.2 + (L.per + 4.2) / 2 * S, 0), 'tick'),
      mark(`${M.f(L.earths, 2)} Terras`, () => V(x0 + 3.9, 3.3, 0), 'mark'), mark(`biocapacity ${M.f(L.bio, 1)}`, () => V(x0 + 0.2, 0.2 + L.bio * S + 0.4, 0), "vec blue"),
      mark(`déficit de ${M.f(L.deficit, 1)} gha por pessoa`, () => V(x0 - 0.8, 0.2 + L.per * S + 0.55, 0), 'mark'));
    ups.push(s => {
      const k = M.stackAt(M.U(s, 'footprint'));
      blocks.forEach(([m, y0, v], i) => { const t = Math.min(Math.max(k - i, 0), 1); m.visible = t > 0.01; m.scale.set(1, Math.max(v * S * t, 0.001), 1); m.position.set(x0 - 1.8, y0 + v * S * t / 2, 0); });
    });
    void bio;
  }

  // ---------- 1.3 planetary boundaries ----------
  {
    const x0 = ST.bounds, R = 1.5, n = M.BOUNDS.length, gap = 0.05, c = V(x0, 4.2, 0);
    const bg = asm('bounds', root, { title: "Nove limites planetários", sub: `${M.CROSSED} de nove ultrapassados na avaliação de 2023 (desenhado de forma esquemática)` });
    const sg = asm('safe', root, { title: "O espaço operacional seguro", sub: "dentro do limite: as condições dos últimos 10,000 anos, em que as sociedades se desenvolveram" });
    const disc = part(sg, cyl(R, 0.06, 64), { pal: 'base', tone: 'mid', pos: c.toArray(), rot: [Math.PI / 2, 0, 0], name: "Espaço operacional seguro" });
    part(sg, new THREE.TorusGeometry(R, 0.045, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "A fronteira" });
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
    const sp = asm('space', root, { title: "O espaço seguro e justo", sub: "entre os dois anéis: todas as necessidades atendidas, nenhum limite ultrapassado" });
    part(sp, ring(Ri, Ro, 0.14), { pal: 'base', tone: 'mid', pos: c.toArray(), name: "Espaço seguro e justo para a humanidade" });
    const fd = asm('foundation', root, { title: "A base social", sub: "12 itens que ninguém deveria deixar de ter: alimento, saúde, educação, água, energia, voz …" });
    part(fd, new THREE.TorusGeometry(Ri, 0.06, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "Base social" });
    const cl = asm('ceiling', root, { title: "O teto ecológico", sub: "os nove limites planetários, como um limite externo" });
    part(cl, new THREE.TorusGeometry(Ro, 0.06, 8, 96), { pal: 'ink', tone: 'mid', pos: [c.x, c.y, 0.1], name: "Teto ecológico" });
    const sh = asm('short', root, { title: "Prejuízo", sub: "necessidades ainda não atendidas para todos: dentro da base" });
    const ov = asm('overshoot', root, { title: "Ultrapassagem", sub: "limites já ultrapassados: além do teto" });
    const wedge = [];
    M.SOCIAL.forEach((n, i) => { const a0 = Math.PI / 2 - (i + 1) * TAU / ns + 0.03, a1 = a0 + TAU / ns - 0.06; const m = mover(sh, sector(Ri * (1 - M.SHORT[i]), Ri - 0.02, a0, a1, 0.18), { pal: 'blue', tone: 'mid', name: `Carência: ${n}` }); wedge.push([m, n, (a0 + a1) / 2, Ri * (1 - M.SHORT[i]) - 0.45]); });
    M.ECOLOGICAL.forEach((n, i) => { const a0 = Math.PI / 2 - (i + 1) * TAU / ne + 0.03, a1 = a0 + TAU / ne - 0.06, o = M.OVER[i]; const m = mover(ov, sector(Ro + 0.02, Ro + 0.02 + Math.max(o, 0.02) * 1.3, a0, a1, 0.18), { pal: o > 0 ? 'red' : 'paper', tone: 'mid', name: `Excesso: ${n}` }); wedge.push([m, n, (a0 + a1) / 2, Ro + 0.02 + o * 1.3 + 0.55]); });
    labels.push(mark("base social", () => c.clone().add(V(0, 0.25, 0.3)), 'tick'), mark("espaço seguro e justo", () => c.clone().add(V(0, -(Ri + Ro) / 2, 0.3)), 'tick'),
      live(() => { const [, , a, r] = wedge[M.ringAt(M.U(now, 'doughnut'))]; return c.clone().add(V(Math.cos(a) * r, Math.sin(a) * r, 0.4)); }, () => wedge[M.ringAt(M.U(now, 'doughnut'))][1], "vec red"));
    ups.push(s => {
      const u = M.U(s, 'doughnut'), lit = M.ringAt(u), g = 0.4 + 0.6 * M.growAt(u);
      wedge.forEach(([m], i) => { m.position.set(c.x, c.y, i === lit ? 0.3 : 0.02); m.scale.set(1, 1, i === lit ? 1.6 : g); });
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
