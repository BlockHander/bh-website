// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// People are paper pawns; stages, settings and stimuli are paper solids; anything measured over time (age, weeks,
// trials, days) is drawn on graph paper. Colour code: red is what the page is about (the stage reached, the
// sensitive period, the conditioned stimulus, the behavior, the group whose learning shows); blue the second
// thing (the continuous path, the other cohort design, the unconditioned stimulus, a stimulus added or removed).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, region, rod, setRod, dot, putAt } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { stairs: 0, methods: 34, prenatal: 68, motor: 102, brain: 136, gender: 170, piaget: 204, conserve: 238, zpd: 272, fluid: 306, language: 340, eco: 374, attach: 408, erikson: 442, pavlov: 476, acq: 510, quad: 544, sched: 578, bandura: 612, latent: 646 };

const TAU = 2 * Math.PI, { smooth } = M;
const T1 = V(), T2 = V(), T3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (a, b, u) => smooth(a, (a + b) / 2, u) * (1 - smooth((a + b) / 2, b, u));

// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid', ex } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, ex, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a person: a body and a head in a group, moved and scaled as one
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function pawn(parent, { pal = 'paper', name = "Uma pessoa", s = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, BODY, { pal, tone, name, pos: [0, 0.22, 0] }); part(g, HEAD, { pal, tone, name, pos: [0, 0.56, 0] });
  g.scale.setScalar(s); return g;
}
const TOKEN = new THREE.SphereGeometry(0.16, 16, 12);
// a point along the arc from A to B, lifted by h at its middle
const arcAt = (A, B, h, t, out) => out.set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t));
// a disc whose radius changes: a unit cylinder scaled in x and z
const disc = (parent, pal, name, h = 0.2, opacity) => { const m = part(parent, cyl(1, h, 72), { pal, tone: 'lo', name, mat: opacity ? shadeMat(pal, { opacity }) : undefined }); m.userData.home = null; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 3.1: continuity or stages? the same sixteen years as a ramp and as a staircase ----------
  {
    const X = ST.stairs, Y = M.STAIR.years;
    const B = graphBoard(root, { at: [X - 4.8, -2.2, 0], x: [0, Y], y: [0, 4.6], unit: [0.6, 1.1], grid: [1, 0.5], ticks: [2, 10] });
    const sg = asm('stages', root, { title: "Estágios", sub: "descontinuidade: trechos planos e depois um salto" });
    M.PIAGET.forEach((p, i) => {
      const end = i < 3 ? M.PIAGET[i + 1].from : Y;
      setRod(rod(sg, { r: 0.05, pal: 'red', name: `estágio ${p.name}` }), B.P(p.from, i + 1, 0.05), B.P(end, i + 1, 0.05));
      if (i < 3) setRod(rod(sg, { r: 0.05, pal: 'red', name: "Uma mudança qualitativa" }), B.P(end, i + 1, 0.05), B.P(end, i + 2, 0.05));
    });
    const rg = asm('ramp', root, { title: "Continuidade", sub: "um pouco mais a cada dia, sem saltos" });
    curve(B, rg, M.ramp, 0, Y, { pal: 'blue', r: 0.05, name: "Crescimento contínuo" });
    const ch = asm('child', root, { title: "Uma criança crescendo", sub: "a mesma criança nos dois caminhos" });
    const pr = pawn(ch, { pal: 'red', name: "A criança, no caminho dos estágios", s: 1.1 }), pb = pawn(ch, { pal: 'blue', name: "A criança, no caminho contínuo", s: 1.1 });
    let a = 0;
    labels.push(...B.tickLabels({ xName: "idade (anos)", yName: 'development' }),
      ...M.PIAGET.map((p, i) => mark(p.name.toLowerCase(), () => B.P(i < 3 ? (M.PIAGET[i + 1].from + p.from) / 2 : 13.6, 0.4), 'mark')),   // along the age axis, clear of both paths
      mark('stages', () => B.P(14, 4).add(V(0, 0.5, 0)), "vec red"), mark('continuous', () => B.P(14.6, M.ramp(14.6)).add(V(0.2, -0.55, 0)), "vec blue"),
      live(() => B.P(a, M.steps(a)).add(V(0, 1.05, 0)), () => `age ${Math.floor(a)}`, 'mark'));
    ups.push(s => {
      a = M.stairAge(M.U(s, 'stairs'));
      const o = M.fadeOut(M.U(s, 'stairs'));
      pr.position.copy(B.P(a, M.steps(a), 0.25)); pr.scale.setScalar(1.1 * Math.max(o, 0.01));
      pb.position.copy(B.P(a, M.ramp(a), 0.45)); pb.scale.setScalar(1.1 * Math.max(o, 0.01));
    });
  }

  // ---------- 3.1 cross-sectional and longitudinal: one year across four cohorts, or one cohort across four years ----------
  {
    const X = ST.methods, ux = 0.085, uy = 0.06, x0 = 1935, x1 = 2045;
    const B = graphBoard(root, { at: [X - 4.7 - x0 * ux, -2.6, 0], x: [x0, x1], y: [0, 90], unit: [ux, uy], grid: [10, 10], ticks: [20, 20] });
    const co = asm('cohorts', root, { title: "Coortes de nascimento", sub: "cada linha é uma geração, envelhecendo um ano por ano" });
    M.METH.cohorts.forEach(b => setRod(rod(co, { r: 0.018, pal: 'dark', name: `Nascidos em ${b}` }), B.P(Math.max(b, x0), Math.max(b, x0) - b, 0.02), B.P(Math.min(b + 90, x1), Math.min(b + 90, x1) - b, 0.02)));
    const cs = asm('cross', root, { title: "Um estudo transversal", sub: `pessoas de quatro idades, todas testadas em ${M.METH.year}` });
    const col = rod(cs, { r: 0.03, pal: 'red', name: `Testados uma vez, em ${M.METH.year}` });
    const cd = M.METH.ages.map(a => { const d = dot(cs, { r: 0.17, pal: 'red', name: `Idade ${a}, nascidos em ${M.METH.year - a}` }); putAt(B, d, M.METH.year, a, 0.12); d.userData.home = null; return d; });
    const lg = asm('long', root, { title: "Um estudo longitudinal", sub: `uma coorte, nascida em ${M.METH.born}, testada a cada 20 anos` });
    const path = rod(lg, { r: 0.04, pal: 'blue', name: `A coorte nascida em ${M.METH.born}` });
    const ld = M.METH.tests.map(t => { const d = dot(lg, { r: 0.17, pal: 'blue', name: `Testados em ${t}, com idade ${t - M.METH.born}` }); putAt(B, d, t, t - M.METH.born, 0.16); d.userData.home = null; return d; });
    let p = M.methU(0);
    labels.push(...B.tickLabels({ xName: "ano do teste", yName: 'age' }),
      ...M.METH.cohorts.map(b => { const x = Math.min(b + 82, x1 - 2); return mark(`born ${b}`, () => B.P(x, x - b).add(V(-0.25, 0.3, 0)), 'tick'); }),
      live(() => p.cross > 0.05 && p.out < 0.5 ? B.P(M.METH.year, 90).add(V(0, 0.45, 0)) : null, () => "transversal: um ano, quatro idades", "vec red"),
      live(() => p.long > 0.05 && p.out < 0.5 ? B.P(1975, 62) : null, () => "longitudinal: uma coorte, quatro vezes", "vec blue"));
    ups.push(s => {
      p = M.methU(M.U(s, 'methods'));
      const o = 1 - p.out;
      setRod(col, B.P(M.METH.year, 0, 0.06), B.P(M.METH.year, 90 * p.cross, 0.06)); col.visible = p.cross > 0.02 && o > 0.05;
      cd.forEach((d, i) => { d.visible = p.cross > (i + 0.5) / 4.5 && o > 0.05; });
      const k = p.long * (M.METH.tests.length - 1), t = M.METH.tests[0] + 20 * k;
      setRod(path, B.P(M.METH.tests[0], M.METH.tests[0] - M.METH.born, 0.1), B.P(t, t - M.METH.born, 0.1)); path.visible = p.long > 0.02 && o > 0.05;
      ld.forEach((d, i) => { d.visible = p.long > 0.01 && k >= i - 0.02 && o > 0.05; });
    });
  }

  // ---------- 3.2 prenatal development: zygote, embryo, fetus, on a timeline of weeks ----------
  {
    const X = ST.prenatal, ux = 0.24;
    const B = graphBoard(root, { at: [X - 4.8, -2.4, 0], x: [0, 40], y: [0, 4], unit: [ux, 1.2], grid: [2, 1], ticks: [4, 10] });
    const pd = asm('periods', root, { title: "Os períodos pré-natais", sub: "zigoto, embrião, feto" });
    M.PRENATAL.forEach((p, i) => place(block(pd, i === 1 ? 'red' : 'base', `${p.name}: semanas ${p.from}–${p.to}`, { tone: 'lo' }), B.P(p.from, 0).x + 0.02, B.P(p.to, 0).x - 0.02, B.P(0, 0.08).y, B.P(0, 0.5).y, 0.02, 0.3));
    const og = asm('organism', root, { title: "O organismo em desenvolvimento", sub: "de uma célula a um bebê" });
    const body = part(og, new THREE.SphereGeometry(1, 32, 20), { pal: 'paper', name: "O organismo em desenvolvimento" }); body.userData.home = null;
    const cur = rod(og, { r: 0.02, pal: 'dark', name: "Esta semana" });
    const tg = asm('teratogen', root, { title: "Um teratógeno", sub: "álcool, nicotina, algumas drogas e vírus" });
    const ta = arrow(tg, 'red', { r: 0.06, head: 0.4, headR: 0.17, name: "Um teratógeno" });
    let w = 0;
    labels.push(...B.tickLabels({ xName: "semanas após a concepção", yName: '' }),
      ...M.PRENATAL.map((p, i) => mark(p.name.toLowerCase(), () => B.P((p.from + p.to) / 2, i === 0 ? 1.0 : 0.82), i === 1 ? "vec red" : 'mark')),
      mark('birth', () => B.P(M.TERM, 0.95), 'tick'),
      live(() => M.preStage(w) === 1 ? B.P(w, 4.0).add(V(0.35, 0.3, 0)) : null, () => 'teratogen', "vec red"));
    ups.push(s => {
      const u = M.U(s, 'prenatal'), o = M.fadeOut(u); w = M.preWeek(u);
      const r = (0.12 + 1.2 * Math.pow(w / M.TERM, 0.8)) * Math.max(o, 0.01);
      body.scale.set(r * (1 + 0.25 * smooth(2, 9, w)), r, r); body.position.copy(B.P(w, 0.6, 0.3)).add(V(0, r + 0.05, 0.4));
      setRod(cur, B.P(w, 0, 0.05), B.P(w, 4, 0.05));
      // a teratogen arrives while the organs are forming
      const e = bump(M.PRENATAL[1].from, M.PRENATAL[1].to + 0.5, w);
      setArrow(ta, B.P(w, 4.0, 0.7), T1.set(0, -1.4 * e, 0), e > 0.05 ? 1 : 0);
    });
  }

  // ---------- 3.2 motor milestones: six windows, the same order, different timing ----------
  {
    const X = ST.motor, n = M.MOTOR.length;
    const B = graphBoard(root, { at: [X - 3.2, -2.4, 0], x: [0, M.MOTOR_SPAN], y: [0, n + 0.4], unit: [0.48, 0.78], grid: [1, 0], ticks: [2, 100] });
    const wn = asm('windows', root, { title: "Janelas de conquista", sub: "OMS: do percentil 1 ao 99 das crianças saudáveis" });
    const ps = asm('passed', root, { title: "Esta idade", sub: "quanto já avançou em cada janela" });
    const rowY = i => n - i - 0.4;
    M.MOTOR.forEach((m, i) => place(block(wn, 'blue', `${m.name}: ${m.from}–${m.to} meses`, { opacity: 0.55, tone: 'lo' }), B.P(m.from, 0).x, B.P(m.to, 0).x, B.P(0, rowY(i) - 0.26).y, B.P(0, rowY(i) + 0.26).y, 0.02, 0.2));
    const fills = M.MOTOR.map(m => block(ps, 'red', `${m.name}: passou`));
    const cur = rod(ps, { r: 0.03, pal: 'red', name: "Esta idade" });
    let mo = 0;
    labels.push(...B.tickLabels({ xName: "idade (meses)", yName: '' }),
      ...M.MOTOR.map((m, i) => mark(m.name.toLowerCase(), () => B.P(0, rowY(i)).add(V(-0.25, 0, 0)), 'tick')),
      live(() => B.P(mo, n + 0.4).add(V(0, 0.35, 0)), () => `${mo.toFixed(0)} months`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'motor'), o = M.fadeOut(u); mo = M.motorMonth(u);
      M.MOTOR.forEach((m, i) => { const t = Math.min(mo, m.to); fills[i].visible = t > m.from + 0.02 && o > 0.05; place(fills[i], B.P(m.from, 0).x, B.P(t, 0).x, B.P(0, rowY(i) - 0.18).y, B.P(0, rowY(i) + 0.18).y, 0.2, 0.32); });
      setRod(cur, B.P(mo, 0, 0.36), B.P(mo, n + 0.4, 0.36)); cur.visible = o > 0.05;
    });
  }

  // ---------- 3.2 the teenage brain: the limbic system matures early, the prefrontal cortex late (schematic) ----------
  {
    const X = ST.brain;
    const B = graphBoard(root, { at: [X - 4.6, -2.4, 0], x: [0, M.BRAIN.span], y: [0, 1.1], unit: [0.31, 4.6], grid: [1, 0.1], ticks: [5, 10] });
    const lb = asm('limbic', root, { title: "O sistema límbico", sub: "emoção e recompensa: perto dos níveis adultos no início da adolescência" });
    curve(B, lb, M.limbic, 0, M.BRAIN.span, { pal: 'blue', r: 0.045, name: "Maturidade do sistema límbico" });
    const ld = dot(lb, { r: 0.15, pal: 'blue', name: "Sistema límbico, agora" }); ld.userData.home = null;
    const pf = asm('pfc', root, { title: "O córtex pré-frontal", sub: "julgamento, planejamento, controle dos impulsos: amadurece até meados dos 20 anos" });
    curve(B, pf, M.pfc, 0, M.BRAIN.span, { pal: 'red', r: 0.045, name: "Maturidade do córtex pré-frontal" });
    const pd = dot(pf, { r: 0.15, pal: 'red', name: "Córtex pré-frontal, agora" }); pd.userData.home = null;
    const gp = asm('gap', root, { title: "A diferença", sub: "o acelerador à frente dos freios" });
    const rg = region(B, gp, { pal: 'red', opacity: 0.18, name: "A diferença" });
    let a = 0;
    labels.push(...B.tickLabels({ xName: "idade (anos)", yName: 'maturity' }),
      mark("sistema límbico", () => B.P(3.2, M.limbic(10)).add(V(0, 0.7, 0)), "vec blue"), mark("córtex pré-frontal", () => B.P(24, M.pfc(24)).add(V(0.6, -0.55, 0)), "vec red"),
      mark('schematic', () => B.P(M.BRAIN.span, 0.12).add(V(-0.7, 0, 0))),
      live(() => B.P(a, 1.1).add(V(0, 0.35, 0)), () => `age ${Math.floor(a)}`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'brain'), o = M.fadeOut(u); a = M.brainAge(u);
      putAt(B, ld, a, M.limbic(a), 0.1); putAt(B, pd, a, M.pfc(a), 0.1); ld.visible = pd.visible = o > 0.05;
      rg.visible = a > 0.3 && o > 0.05; if (rg.visible) rg.set(M.pfc, M.limbic, 0, a);
    });
  }

  // ---------- 3.3 gender: biology, social learning and the child's own schemas feed one identity ----------
  {
    const X = ST.gender;
    const id = asm('identity', root, { title: "Identidade de gênero", sub: "o próprio senso de ser homem, mulher, nenhum dos dois ou uma combinação" });
    slab(id, 4.2, 0.6, 2.6, [X, 0.3, 1.2], { pal: 'red', name: "Identidade de gênero" });
    pawn(id, { pal: 'paper', name: "A criança", s: 1.8 }).position.set(X, 0.6, 1.2);
    const src = M.GENDER.map((g, i) => {
      const x = X - 5.6 + i * 5.6, gg = asm(g.key, root, { title: g.name, sub: g.text });
      slab(gg, 3.2, 1.2, 1.8, [x, 4.6, -1.2], { pal: 'base', name: g.name, ex: [0, 0.8, 0] });
      const toks = [0, 1, 2].map(() => { const t = part(gg, TOKEN, { pal: 'blue', tone: 'hi', name: `Influência: ${g.name.toLowerCase()}` }); t.userData.home = null; return t; });
      labels.push(mark(g.name, () => V(x, 5.9, -1.2), 'board'));
      return { from: V(x, 4.0, -0.6), toks };
    });
    const to = V(X, 1.9, 1.2);
    labels.push(mark("identidade de gênero", () => V(X + 4.2, 0.3, 2.5), "vec red"));
    ups.push(s => {
      const c = M.clk(s, 'gender');
      src.forEach((g, j) => g.toks.forEach((t, k) => {
        const ph = M.frac(c / M.GEN_P + k / 3 + j * 0.11);
        arcAt(g.from, to, 1.2, ph, t.position); t.scale.setScalar(Math.max(0.001, smooth(0, 0.1, ph) * (1 - smooth(0.85, 1, ph))));
      }));
    });
  }

  // ---------- 3.4 Piaget's staircase: four stages, a child climbing them ----------
  {
    const X = ST.piaget, W = 3.2, H = i => 0.8 + i * 1.1, sx = i => X - 4.8 + i * W;
    M.PIAGET.forEach((p, i) => {
      const g = asm(p.key, root, { title: `estágio ${p.name}`, sub: p.to ? `idades ${p.from}–${p.to}: ${p.text}` : `a partir de cerca de ${p.from}: ${p.text}` });
      slab(g, W - 0.1, H(i), 3, [sx(i), H(i) / 2, 0], { pal: 'base', name: `estágio ${p.name}` });
      const top = H(i), x = sx(i);
      // an emblem for each stage's hallmark
      if (i === 0) { part(g, new THREE.SphereGeometry(0.32, 24, 16), { pal: 'red', name: "Um brinquedo (ainda lá quando escondido)", pos: [x - 0.5, top + 0.32, 0.6], ex: [0, 0.6, 0] }); part(g, new THREE.SphereGeometry(0.55, 24, 12, 0, TAU, 0, Math.PI / 2), { pal: 'paper', name: "Um cobertor sobre um brinquedo", pos: [x + 0.6, top, 0.6], ex: [0, 0.6, 0] }); }
      if (i === 1) [0, 1, 2].forEach(k => slab(g, 0.55, 0.55, 0.55, [x - 0.2 + k * 0.12, top + 0.28 + k * 0.56, 0.6], { pal: k === 2 ? 'red' : 'paper', name: "Um bloco que representa outra coisa (faz de conta)", ex: [0, 0.5, 0] }));
      if (i === 2) [-0.6, 0.6].forEach(dx => { part(g, cyl(0.35, 1.0, 24), { pal: 'paper', name: "Um copo", pos: [x + dx, top + 0.5, 0.6], ex: [0, 0.5, 0] }); part(g, cyl(0.3, 0.6, 24), { pal: 'red', name: "A mesma quantidade de água", pos: [x + dx, top + 0.31, 0.6], ex: [0, 0.5, 0] }); });
      if (i === 3) { setRod(rod(g, { r: 0.05, pal: 'red', name: "Se… então: uma hipótese" }), V(x, top + 0.1, 0.6), V(x, top + 1.0, 0.6)); [-1, 1].forEach(sd => setRod(rod(g, { r: 0.05, pal: 'red', name: "Uma possibilidade" }), V(x, top + 1.0, 0.6), V(x + 0.7 * sd, top + 1.7, 0.6))); }
      labels.push(mark(p.name, () => V(sx(i), H(i) + 2.4, 0), 'board'), mark(p.to ? `${p.from}–${p.to} anos` : `${p.from}+ anos`, () => V(sx(i), -0.45, 1.6), 'tick'));
    });
    const cg = asm('climber', root, { title: "Uma criança", sub: "subindo os estágios em ordem" });
    const kid = pawn(cg, { pal: 'red', name: "A criança", s: 1.4 });
    const lit = block(cg, 'red', "O estágio em que a criança está", { tone: 'lo' });
    ups.push(s => {
      const u = M.U(s, 'piaget'), o = M.fadeOut(u), q = 4 * smooth(0.04, 0.86, u), k = Math.min(3, Math.floor(q)), f = q - k;
      // walk across each step, and climb at its end
      const x = sx(k) - W / 2 + 0.4 + (W - 0.8) * Math.min(f / 0.8, 1), climb = k < 3 ? smooth(0.8, 1, f) : 0;
      kid.position.set(lerp(x, sx(k + 1) - W / 2 + 0.4, climb), lerp(H(k), H(Math.min(k + 1, 3)), climb) + 0.5 * Math.sin(Math.PI * climb), -0.6);
      kid.scale.setScalar(1.4 * (0.75 + 0.1 * q) * Math.max(o, 0.01));
      place(lit, sx(k) - W / 2 + 0.05, sx(k) + W / 2 - 0.15, H(k), H(k) + 0.06, -1.5, 1.5); lit.visible = o > 0.05;
    });
  }

  // ---------- 3.4 conservation of liquid: the same water, poured into a taller glass ----------
  {
    const X = ST.conserve, C = M.CONS, hW = M.consH(C.rWide), hT = M.consH(C.rTall);
    const xs = [X - 4.2, X - 1.0, X + 3.4];
    const gl = asm('glasses', root, { title: "Três copos", sub: "dois baixos e largos, um alto e estreito" });
    slab(gl, 12, 0.3, 3.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "A tabela" });
    [C.rWide, C.rWide, C.rTall].forEach((r, i) => part(gl, cyl(r + 0.07, i < 2 ? hW + 0.8 : hT + 0.6, 40), { pal: 'paper', tone: 'lo', name: i < 2 ? "Um copo baixo e largo" : "Um copo alto e estreito", pos: [xs[i], (i < 2 ? hW + 0.8 : hT + 0.6) / 2, 0], mat: shadeMat('paper', { opacity: 0.22 }) }));
    const wt = asm('water', root, { title: "A água", sub: "a mesma quantidade o tempo todo: só foi despejada" });
    const UC = cyl(1, 1, 40), liq = [C.rWide, C.rWide, C.rTall].map((r, i) => { const m = part(wt, UC, { pal: 'blue', name: i === 2 ? "A água despejada" : "Água" }); m.userData.home = null; m.userData.r = r - 0.02; return m; });
    const geo = liveTube(32, 0.09, 8), stream = part(wt, geo, { pal: 'blue', name: "Despejando" }); stream.userData.home = null;
    const pts = Array.from({ length: 33 }, () => V());
    const lv = asm('level', root, { title: "O nível da água", sub: "aquilo pelo que a criança pré-operatória julga" });
    const lvl = rod(lv, { r: 0.04, pal: 'red', name: "O nível da água, mais alto" });
    let p = M.consU(0);
    labels.push(live(() => p.ask > 0.5 ? V(X, hT + 2.0, 0) : null, () => "Qual copo tem mais?", 'board'),
      live(() => p.ask > 0.5 ? V(xs[2] + 0.4, hT + 1.2, 0) : null, () => "“o alto”: pré-operatório", "vec red"),
      live(() => p.ask > 0.5 ? V(xs[0] - 1.6, hW + 1.6, 0) : null, () => "“o mesmo: você só despejou”: operatório concreto", "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'conserve'); p = M.consU(u);
      const o = p.show * (1 - p.out), hs = [hW * o, hW * (1 - p.pour) * o, hT * p.pour * o];
      liq.forEach((m, i) => { const r = m.userData.r; m.visible = hs[i] > 0.01; m.scale.set(r, Math.max(hs[i], 0.001), r); m.position.set(xs[i], hs[i] / 2 + 0.02, 0); });
      stream.visible = p.pour > 0.02 && p.pour < 0.98;
      if (stream.visible) { const A = V(xs[1] + C.rWide * 0.8, hW + 0.9, 0), Bp = V(xs[2], hT * p.pour + 0.1, 0); for (let i = 0; i <= 32; i++) arcAt(A, Bp, 1.6, i / 32, pts[i]); geo.update(pts); }
      setRod(lvl, V(xs[2] - 0.9, hs[2], 0.75), V(xs[2] + 0.9, hs[2], 0.75)); lvl.visible = p.ask > 0.05 && o > 0.05;
    });
  }

  // ---------- 3.4 Vygotsky: what the child can do alone, can do with help, and cannot do yet ----------
  {
    const X = ST.zpd, Z = M.ZPD;
    const by = asm('beyond', root, { title: "Ainda não", sub: "difícil demais, mesmo com ajuda" });
    const d0 = disc(by, 'base', "Ainda não consegue fazer", 0.2); d0.scale.set(Z.outer, 1, Z.outer); d0.position.set(X, 0.1, 0);
    const zn = asm('zone', root, { title: "A zona de desenvolvimento proximal", sub: "o que a criança consegue fazer com orientação" });
    const d1 = disc(zn, 'red', "Consegue fazer com ajuda: a ZDP", 0.3);
    const sc = asm('scaffold', root, { title: "Andaimagem", sub: "apoio dado e depois retirado conforme a habilidade cresce" });
    const posts = Array.from({ length: 10 }, () => { const m = part(sc, cyl(0.07, 1, 10), { pal: 'dark', name: "Andaimagem" }); m.userData.home = null; return m; });
    const al = asm('alone', root, { title: "Consegue fazer sozinha", sub: "o nível independente da criança" });
    const d2 = disc(al, 'blue', "Consegue fazer sozinha", 0.4);
    pawn(al, { pal: 'paper', name: "A criança", s: 1.8 }).position.set(X, 0.6, 0);
    let w = 0;
    labels.push(live(() => V(X + Z.alone0 + w * (Z.alone1 - Z.alone0) - 0.4, 0.8, 0.6), () => 'alone', "vec blue"),
      live(() => V(X + Z.alone0 + w * (Z.alone1 - Z.alone0) + Z.zone / 2 + 0.2, 0.75, 0.9), () => "com ajuda", "vec red"),
      mark("ainda não", () => V(X + Z.outer - 0.6, 0.4, 1.6)));
    ups.push(s => {
      w = M.zpdW(M.U(s, 'zpd'));
      const r = Z.alone0 + w * (Z.alone1 - Z.alone0), R = r + Z.zone;
      d2.scale.set(r, 1, r); d2.position.set(X, 0.4, 0); d1.scale.set(R, 1, R); d1.position.set(X, 0.25, 0);
      // the posts stand in the zone; the inner ones come down as the child grows into them
      posts.forEach((m, i) => { const a = TAU * i / posts.length, h = 1.6 * (0.6 + 0.4 * Math.cos(a * 2 + 0.6)); m.scale.set(1, h, 1); m.position.set(X + (r + Z.zone * 0.5) * Math.cos(a), 0.4 + h / 2, (r + Z.zone * 0.5) * Math.sin(a)); });
    });
  }

  // ---------- 3.4 fluid and crystallized intelligence across adulthood (schematic) ----------
  {
    const X = ST.fluid, F = M.FLUID, ux = 0.16;
    const B = graphBoard(root, { at: [X - 4.8 - F.from * ux, -2.4, 0], x: [F.from, F.to], y: [0, 1], unit: [ux, 5.0], grid: [5, 0.1], ticks: [10, 10] });
    const fl = asm('fluidline', root, { title: "Inteligência fluida", sub: "raciocinar com rapidez e de forma abstrata sobre problemas novos" });
    const fc = liveCurve(B, fl, { pal: 'red', r: 0.045, name: "Inteligência fluida" });
    const fd = dot(fl, { r: 0.15, pal: 'red', name: "Fluida, agora" }); fd.userData.home = null;
    const cr = asm('crystline', root, { title: "Inteligência cristalizada", sub: "conhecimento acumulado e habilidade verbal" });
    const cc = liveCurve(B, cr, { pal: 'blue', r: 0.045, name: "Inteligência cristalizada" });
    const cdd = dot(cr, { r: 0.15, pal: 'blue', name: "Cristalizada, agora" }); cdd.userData.home = null;
    let a = F.from;
    labels.push(...B.tickLabels({ xName: "idade (anos)", yName: 'ability' }),
      mark('fluid', () => B.P(F.to, M.fluid(F.to)).add(V(0.6, 0, 0)), "vec red"), mark('crystallized', () => B.P(F.to, M.cryst(F.to)).add(V(0.95, 0.1, 0)), "vec blue"),
      mark('schematic', () => B.P(F.to, 0.08).add(V(-0.7, 0, 0))),
      live(() => B.P(a, 1).add(V(0, 0.35, 0)), () => `age ${Math.floor(a)}`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'fluid'), o = M.fadeOut(u); a = M.fluidAge(u);
      fc.visible = cc.visible = fd.visible = cdd.visible = a > F.from + 0.3 && o > 0.05;
      if (fc.visible) { fc.set(M.fluid, F.from, a); cc.set(M.cryst, F.from, a); putAt(B, fd, a, M.fluid(a), 0.1); putAt(B, cdd, a, M.cryst(a), 0.1); }
    });
  }

  // ---------- 3.5 language milestones: babbling, one word, two words, sentences ----------
  {
    const X = ST.language;
    const B = graphBoard(root, { at: [X - 4.8, -2.2, 0], x: [0, M.LANG_SPAN], y: [0, 4], unit: [0.27, 1.1], grid: [1, 0], ticks: [6, 10] });
    const sb = asm('sounds', root, { title: "Balbucio", sub: "a partir de cerca de 6 meses: sons, ainda não palavras" });
    const babble = [0, 1, 2].map(k => { const m = part(sb, TOKEN, { pal: 'blue', tone: 'hi', name: "Um som balbuciado" }); m.userData.home = null; return m; });
    const wd = asm('words', root, { title: "Palavras", sub: "uma de cada vez, depois duas, depois frases" });
    const piles = M.LANG.slice(1).map((l, j) => Array.from({ length: [1, 2, 4][j] }, () => block(wd, 'red', l.name)));
    const cur = rod(wd, { r: 0.02, pal: 'dark', name: "Esta idade" });
    let mo = 0;
    labels.push(...B.tickLabels({ xName: "idade (meses)", yName: '' }),
      ...M.LANG.map((l, i) => mark(l.name.toLowerCase(), () => B.P(l.at, 0).add(V(0, 0.32, 0.4)), 'tick')),
      ...M.LANG.map((l, i) => live(() => mo >= l.at ? B.P(l.at, i === 0 ? 2.6 : 0).add(V(0, i === 0 ? 0.2 : 0.75 + 0.62 * [1, 1, 2, 4][i], 0.4)) : null, () => `“${l.ex}”`, i === 0 ? "vec blue" : "vec red")));
    ups.push(s => {
      const u = M.U(s, 'language'), o = M.fadeOut(u); mo = M.langMonth(u);
      const c = M.clk(s, 'language');
      babble.forEach((m, k) => { const ph = M.frac(c / 3 + k / 3), on = mo >= M.LANG[0].at && o > 0.05; m.visible = on; arcAt(B.P(M.LANG[0].at, 0.6, 0.4), B.P(M.LANG[0].at + 2.4 * (k - 1), 2.4, 0.4), 0.3, ph, m.position); m.scale.setScalar(Math.max(0.001, smooth(0, 0.15, ph) * (1 - smooth(0.8, 1, ph)))); });
      piles.forEach((pl, j) => { const l = M.LANG[j + 1], g = smooth(l.at, l.at + 1.2, mo) * o, b = B.P(l.at, 0, 0.4);
        pl.forEach((m, k) => { m.visible = g > 0.01; const x = b.x + (k - (pl.length - 1) / 2) * 0.62; place(m, x - 0.28, x + 0.28, b.y + 0.62, b.y + 0.62 + 0.55 * g, 0.15, 0.65); }); });
      setRod(cur, B.P(mo, 0, 0.05), B.P(mo, 4, 0.05)); cur.visible = o > 0.05;
    });
  }

  // ---------- 3.6 Bronfenbrenner: the child inside nested systems; a parent's lost job reaches the child ----------
  {
    const X = ST.eco, E4 = M.ECO;
    const sys = {};
    E4.slice().reverse().forEach((e, j) => {
      const i = E4.length - 1 - j, g = sys[e.key] = asm(e.key, root, { title: e.name, sub: e.ex });
      part(g, cyl(e.r, 0.3, 80), { pal: i % 2 ? 'base' : 'paper', tone: 'lo', name: e.name, pos: [X, 0.15 + 0.3 * (3 - i), 0] });
    });
    const top = i => 0.3 + 0.3 * (3 - i);
    const settings = [["Família", -2.4], ["Escola", -0.6], ["Colegas", 1.2]].map(([n, a]) => { const r = 1.5, x = X + r * Math.cos(a), z = r * Math.sin(a); slab(sys.micro, 0.7, 0.6, 0.7, [x, top(0) + 0.3, z], { name: n, ex: [0, 0.6, 0] }); return { n, p: V(x, top(0) + 0.65, z) }; });
    // the mesosystem: links between the settings
    const ms = asm('links', root, { title: "As ligações do mesossistema", sub: "família e escola, escola e colegas" });
    settings.forEach((a, i) => { const b = settings[(i + 1) % 3]; setRod(rod(ms, { r: 0.03, pal: 'dark', name: `${a.n} e ${b.n}` }), a.p, b.p); });
    const work = V(X + 3.9 * Math.cos(-1.9), top(2) + 0.35, 3.9 * Math.sin(-1.9));
    slab(sys.exo, 1.0, 0.7, 0.7, [work.x, work.y, work.z], { pal: 'paper', name: "O local de trabalho de um dos pais", ex: [0, 0.6, 0] });
    const kg = asm('ecochild', root, { title: "A criança", sub: "no centro de todos os sistemas" });
    const kid = pawn(kg, { pal: 'paper', name: "A criança", s: 1.5 }); kid.position.set(X, top(0), 0);
    const ev = asm('event', root, { title: "Um evento no exossistema", sub: "um dos pais perde o emprego; a criança sente isso pela família" });
    const tok = part(ev, TOKEN, { pal: 'red', tone: 'hi', name: "O emprego perdido de um dos pais" }); tok.userData.home = null;
    const chrono = arrow(root, 'dark', { r: 0.04, head: 0.4, headR: 0.15, name: "O cronossistema: o tempo" }); setArrow(chrono, V(X - 5.6, 0, 6.6), V(11.2, 0, 0));
    labels.push(...E4.map((e, i) => mark(e.name.toLowerCase(), () => V(X + (e.r - 0.55) * Math.cos(0.5), top(i) + 0.1, (e.r - 0.55) * Math.sin(0.5)), 'tick')),
      ...settings.map(t => mark(t.n.toLowerCase(), () => t.p.clone().add(V(0, 0.4, 0)))), mark("o trabalho de um dos pais", () => work.clone().add(V(0, 0.65, 0))),
      mark("cronossistema: mudança ao longo do tempo", () => V(X, -0.1, 7.2)));
    const fam = settings[0].p, kidAt = V(X, top(0) + 1.0, 0);
    ups.push(s => {
      const p = M.ecoU(M.U(s, 'eco'));
      tok.visible = p.hit > 0.02 && p.out < 0.98; tok.scale.setScalar(Math.max(0.001, smooth(0, 0.3, p.hit) * (1 - p.out)));
      if (p.down < 0.5) arcAt(work.clone().add(V(0, 0.5, 0)), fam, 1.2, Math.min(p.down * 2, 1), tok.position); else arcAt(fam, kidAt, 0.6, (p.down - 0.5) * 2, tok.position);
    });
  }

  // ---------- 3.6 Harlow: milk from the wire mother, comfort from the cloth one ----------
  {
    const X = ST.attach;
    const wm = asm('wire', root, { title: "A mãe de arame", sub: "dá leite; nada para abraçar" });
    for (let i = 0; i < 10; i++) { const a = TAU * i / 10; setRod(rod(wm, { r: 0.03, pal: 'dark', name: "A mãe de arame" }), V(X - 3.4 + 0.75 * Math.cos(a), 0.2, 0.75 * Math.sin(a)), V(X - 3.4 + 0.6 * Math.cos(a), 3.8, 0.6 * Math.sin(a))); }
    part(wm, new THREE.SphereGeometry(0.6, 24, 16), { pal: 'dark', name: "A cabeça da mãe de arame", pos: [X - 3.4, 4.4, 0] });
    part(wm, cyl(0.22, 0.7, 20), { pal: 'blue', name: "Uma mamadeira de leite", pos: [X - 3.4, 2.6, 0.85], rot: [Math.PI / 2, 0, 0], ex: [0, 0, 0.8] });
    const cm = asm('cloth', root, { title: "A mãe de pano", sub: "pano felpudo macio; sem leite" });
    part(cm, box(1.6, 3.6, 1.6, 0.6), { pal: 'paper', name: "A mãe de pano", pos: [X + 3.4, 2.0, 0] });
    part(cm, new THREE.SphereGeometry(0.62, 24, 16), { pal: 'paper', name: "A cabeça da mãe de pano", pos: [X + 3.4, 4.4, 0] });
    slab(root, 12, 0.3, 4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "O chão da gaiola" });
    const inf = asm('infant', root, { title: "Um filhote de macaco", sub: "vai à mãe de arame só para mamar" });
    const baby = pawn(inf, { pal: 'red', name: "O filhote de macaco", s: 1.6 });
    const fr = asm('fright', root, { title: "Um brinquedo assustador", sub: "o filhote corre para a mãe de pano, não para a de arame" });
    const toy = part(fr, box(0.9, 0.9, 0.9, 0.1), { pal: 'ink', name: "Um brinquedo mecânico assustador" }); toy.userData.home = null;
    const cloth = V(X + 2.25, 1.3, 0.6), wire = V(X - 2.4, 1.9, 0.75);
    let p = M.harlowU(0);
    labels.push(mark("mãe de arame: leite", () => V(X - 3.4, 5.4, 0), 'board'), mark("mãe de pano: conforto", () => V(X + 3.4, 5.4, 0), 'board'),
      live(() => p.fright > 0.3 ? V(X, 1.6, 1.4) : null, () => "um susto", 'vec'));
    ups.push(s => {
      p = M.harlowU(M.U(s, 'attach'));
      const t = p.go * (1 - p.back);
      baby.position.set(lerp(cloth.x, wire.x, t), lerp(cloth.y, wire.y, t) + 0.8 * Math.sin(Math.PI * t) + 0.25 * p.fright, lerp(cloth.z, wire.z, t) - 0.3 * p.fright);
      baby.rotation.y = t > 0.5 ? 0.6 : -0.6;
      toy.visible = p.fright > 0.02; toy.scale.setScalar(Math.max(p.fright, 0.001)); toy.position.set(X + 0.2, 0.45, 1.2); toy.rotation.y = 4 * TAU * M.U(s, 'attach');
    });
  }

  // ---------- 3.6 Erikson's eight stages: a person walks the life span, one crisis at a time ----------
  {
    const X = ST.erikson, n = M.ERIKSON.length, w = 1.5, sx = i => X - (n - 1) * w / 2 + i * w;
    const eg = asm('eight', root, { title: "Oito estágios psicossociais", sub: "cada um com sua própria crise a resolver" });
    M.ERIKSON.forEach((e, i) => slab(eg, w - 0.12, 0.5, 2.4, [sx(i), 0.25, 0], { pal: i % 2 ? 'base' : 'paper', tone: 'lo', name: e.name }));
    const cg = asm('crisis', root, { title: "A crise deste estágio", sub: "resolvida bem ou mal, ela molda o próximo" });
    const lit = block(cg, 'red', "Este estágio");
    const pg = asm('walker', root, { title: "Uma pessoa", sub: "da primeira infância à velhice" });
    const who = pawn(pg, { pal: 'paper', name: "Uma pessoa", s: 1 });
    let at = { k: 0, u: 0 };
    labels.push(...M.ERIKSON.map((e, i) => mark(e.to < 80 ? `${e.from}–${e.to}` : `${e.from}+`, () => V(sx(i), -0.35, 1.5), 'tick')),
      live(() => V(X, 3.4, 0), () => M.ERIKSON[at.k].name, "vec red"), live(() => V(X, 2.7, 0), () => M.ERIKSON[at.k].q, 'mark'));
    ups.push(s => {
      at = M.eriksonAt(s);
      const k = at.k, f = at.u, x = lerp(sx(k) - w / 2 + 0.25, sx(k) + w / 2 - 0.25, smooth(0.1, 0.9, f));
      who.position.set(x, 0.5, 0.4); who.scale.setScalar([0.8, 1.0, 1.2, 1.5, 1.9, 2.1, 2.1, 2.0][k]);
      place(lit, sx(k) - w / 2 + 0.08, sx(k) + w / 2 - 0.08, 0.5, 0.6, -1.15, 1.15);
    });
  }

  // ---------- 3.7 Pavlov, trial by trial: tone, food, salivation ----------
  {
    const X = ST.pavlov, T = M.TRIALS, n = T.length;
    const B = graphBoard(root, { at: [X - 4.6, -2.0, 0], x: [0, n], y: [0, 3.6], unit: [1.02, 1.1], grid: [1, 0], ticks: [100, 100], axes: false });
    const rows = { tone: 2.9, food: 1.9, drool: 0.25 };
    const tn = asm('tone', root, { title: "O som", sub: "um estímulo neutro (EN) que se torna o estímulo condicionado (EC)" });
    const fd = asm('food', root, { title: "A comida", sub: "o estímulo incondicionado (EI)" });
    const dr = asm('drool', root, { title: "Salivação", sub: "a resposta incondicionada (RI); ao som sozinho, a resposta condicionada (RC)" });
    const tb = T.map((t, k) => block(tn, 'red', `Tentativa ${k + 1}: som`)), fb = T.map((t, k) => block(fd, 'blue', `Tentativa ${k + 1}: comida`)), db = T.map((t, k) => block(dr, 'ink', `Tentativa ${k + 1}: salivação`));
    const cur = rod(root, { r: 0.02, pal: 'dark', name: "Esta tentativa" });
    let at = { k: 0, u: 0 };
    labels.push(mark('tone', () => B.P(0, rows.tone).add(V(-0.3, 0, 0)), 'tick'), mark('food', () => B.P(0, rows.food).add(V(-0.3, 0, 0)), 'tick'), mark('salivation', () => B.P(0, rows.drool + 0.4).add(V(-0.3, 0, 0)), 'tick'),
      mark('before', () => B.P(1, 3.6).add(V(0, 0.4, 0)), 'board'), mark("durante: pareados", () => B.P(3.2, 3.6).add(V(0, 0.4, 0)), 'board'), mark('after', () => B.P(7.6, 3.6).add(V(0, 0.4, 0)), 'board'),
      ...T.map((t, k) => mark(`${k + 1}`, () => B.P(k + 0.5, 0).add(V(0.1, -0.3, 0)), 'tick')));
    const phase = [2, 7].map(x => { const r = rod(root, { r: 0.015, pal: 'dark', name: "Uma nova fase" }); setRod(r, B.P(x, 0, 0.02), B.P(x, 3.6, 0.02)); return r; });
    ups.push(s => {
      at = M.pavAt(s);
      const now = at.k + at.u;
      T.forEach((t, k) => {
        const u = k < at.k ? 1 : k === at.k ? at.u : 0, x = B.P(k + 0.5, 0).x, on = at.k < n;
        const a = on && t.tone > 0 && u > 0.1, b = on && t.food > 0 && u > 0.28, d = on ? smooth(0.42, 0.7, u) * t.drool : 0;
        tb[k].visible = a; place(tb[k], x - 0.3, x + 0.3, B.P(0, rows.tone - 0.25).y, B.P(0, rows.tone + 0.25).y, 0.05, 0.4);
        fb[k].visible = b; place(fb[k], x - 0.3, x + 0.3, B.P(0, rows.food - 0.25).y, B.P(0, rows.food + 0.25).y, 0.05, 0.4);
        db[k].visible = d > 0.01; place(db[k], x - 0.22, x + 0.22, B.P(0, rows.drool).y, B.P(0, rows.drool + 1.1 * d).y, 0.05, 0.4);
      });
      setRod(cur, B.P(Math.min(now, n), 0, 0.5), B.P(Math.min(now, n), 3.6, 0.5)); cur.visible = at.k < n;
    });
  }

  // ---------- 3.7 acquisition, extinction, spontaneous recovery (illustrative) ----------
  {
    const X = ST.acq, A = M.ACQ;
    const B = graphBoard(root, { at: [X - 4.8, -2.4, 0], x: [0, A.end], y: [0, 1.1], unit: [0.32, 4.6], grid: [1, 0.1], ticks: [5, 10] });
    const cr = asm('crline', root, { title: "Força da resposta condicionada", sub: "quanto o cão saliva ao som sozinho" });
    const c1 = liveCurve(B, cr, { pal: 'red', r: 0.045, name: "Força da RC" }), c2 = liveCurve(B, cr, { pal: 'red', r: 0.045, name: "Força da RC, após o descanso" });
    const hd = dot(cr, { r: 0.15, pal: 'red', name: "Agora" }); hd.userData.home = null;
    const ph = asm('phases', root, { title: "As fases", sub: "pareamento, só o EC, uma pausa, só o EC de novo" });
    [A.acq, A.ext, A.rest].forEach(x => setRod(rod(ph, { r: 0.015, pal: 'dark', name: "Uma mudança de procedimento" }), B.P(x, 0, 0.02), B.P(x, 1.1, 0.02)));
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'trials', yName: "força da RC" }),
      mark('acquisition', () => B.P(A.acq / 2, 1.1).add(V(0, 0.35, 0)), 'tick'), mark('extinction', () => B.P((A.acq + A.ext) / 2 + 1, 1.1).add(V(0, 0.35, 0)), 'tick'), mark('rest', () => B.P((A.ext + A.rest) / 2 + 0.6, 1.1).add(V(0, 0.35, 0)), 'tick'),
      mark("recuperação espontânea", () => B.P(A.rest + 3.4, 1.1).add(V(0, 0.35, 0)), 'tick'),
      mark('illustrative', () => B.P(A.end, 0.92).add(V(-0.8, 0, 0))));
    ups.push(s => {
      const u = M.U(s, 'acq'), o = M.fadeOut(u); t = M.acqT(u);
      c1.visible = t > 0.2 && o > 0.05; if (c1.visible) c1.set(M.crAt, 0, Math.min(t, A.ext));
      c2.visible = t > A.rest + 0.1 && o > 0.05; if (c2.visible) c2.set(M.crAt, A.rest, t);
      const y = M.crAt(t); hd.visible = Number.isFinite(y) && o > 0.05; if (hd.visible) putAt(B, hd, t, y, 0.1);
    });
  }

  // ---------- 3.8 reinforcement and punishment: add or remove a stimulus; the behavior rises or falls ----------
  {
    const X = ST.quad, cx = [X - 3.4, X + 3.4], cy = [3.4, 0];
    const cells = M.QUAD.map((q, i) => {
      const x = cx[q.add ? 0 : 1], y = cy[q.up ? 0 : 1], g = asm(q.key, root, { title: q.name, sub: q.ex });
      slab(g, 5.6, 0.3, 2.4, [x, y - 0.15, 0], { pal: 'base', tone: 'lo', name: q.name });
      const beh = block(g, 'red', "O comportamento: com que frequência ocorre"), stim = part(g, box(0.8, 0.8, 0.8, 0.12), { pal: 'blue', name: q.add ? "Um estímulo, adicionado" : "Um estímulo, retirado" }); stim.userData.home = null;
      labels.push(mark(q.ex, () => V(x + 2.6, y - 1.1, 1.4), 'tick'));
      return { q, x, y, beh, stim };
    });
    labels.push(mark("adicionar um estímulo: positivo", () => V(cx[0] - 2.6, 7.6, 0), 'board'), mark("retirar um estímulo: negativo", () => V(cx[1] - 2.6, 7.6, 0), 'board'),
      mark("reforço: o comportamento aumenta", () => V(X - 6.6, cy[0] + 2.9, 0), 'board'), mark("punição: o comportamento diminui", () => V(X - 6.6, cy[1] + 2.5, 0), 'board'));
    ups.push(s => {
      const p = M.quadU(M.U(s, 'quad')), o = 1 - p.out;
      cells.forEach(({ q, x, y, beh, stim }) => {
        const h = lerp(1.2, q.up ? 2.2 : 0.4, p.beh * o) + 0.25 * bump(0, 1, p.act);
        place(beh, x - 1.9, x - 1.1, y, y + h, -0.4, 0.4);
        // added: it drops in after the act; removed: it was there, and lifts away
        const there = q.add ? p.stim * o : 1 - p.stim * o;
        stim.visible = there > 0.02; stim.position.set(x + 1.2, y + 0.4 + 2.2 * (1 - there), 0); stim.scale.setScalar(Math.max(there, 0.001));
      });
    });
  }

  // ---------- 3.8 the four partial schedules as cumulative records ----------
  {
    const X = ST.sched, S = M.SCHED;
    const B = graphBoard(root, { at: [X - 4.8, -2.6, 0], x: [0, S.span], y: [0, 70], unit: [0.16, 0.08], grid: [5, 10], ticks: [10, 10] });
    const recs = Object.entries(M.SCH).map(([k, c]) => {
      const g = asm(k, root, { title: c.name, sub: { FR: `reforçado a cada ${S.FR.n}ª resposta: rápido, com uma pausa após cada uma`, VR: `reforçado após um número imprevisível (cerca de ${Math.round(M.VR_MEAN)} em média): o mais rápido e constante`, FI: `reforçado na primeira resposta após ${S.FI.every} s: uma vieira`, VI: "reforçado após intervalos imprevisíveis: lento e constante" }[k] });
      const lc = liveCurve(B, g, { pal: c.pal, r: 0.04, name: `registro ${c.name}`, n: 240 });
      const ticks = M.SCH_R[k].map(t => { const d = dot(g, { r: 0.12, pal: c.pal, name: "Um reforçador" }); putAt(B, d, t, c.y(t), 0.12); d.userData.home = null; return { d, t }; });
      return { k, c, lc, ticks };
    });
    let t = 0;
    labels.push(...B.tickLabels({ xName: "tempo (s)", yName: 'responses' }),
      ...recs.map(r => live(() => t > 2 ? B.P(t, r.c.y(t)).add(V(0.45, r.k === 'VR' ? 0.25 : r.k === 'FR' ? -0.25 : r.k === 'FI' ? 0.25 : -0.25, 0)) : null, () => r.c.short, r.k === 'FR' ? "vec red" : r.k === 'FI' ? "vec blue" : 'vec')),
      mark("pontos: reforçadores · ilustrativo", () => B.P(S.span, 3).add(V(-1.6, 0, 0))));
    ups.push(s => {
      const u = M.U(s, 'sched'), o = M.fadeOut(u); t = M.schedT(u);
      recs.forEach(r => { r.lc.visible = t > 0.3 && o > 0.05; if (r.lc.visible) r.lc.set(r.c.y, 0, t); r.ticks.forEach(k => { k.d.visible = k.t <= t && o > 0.05; }); });
    });
  }

  // ---------- 3.9 Bandura: the model hits the doll, the child watches, then the child hits it the same way ----------
  {
    const X = ST.bandura;
    slab(root, 12, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "A sala de brinquedos" });
    const bd = asm('bobo', root, { title: "O boneco Bobo", sub: "um palhaço inflável, com peso para voltar a se levantar" });
    const doll = new THREE.Group(); bd.add(doll); doll.position.set(X, 0, 0);
    part(doll, new THREE.SphereGeometry(0.75, 28, 16, 0, TAU, Math.PI / 2, Math.PI / 2), { pal: 'paper', name: "O boneco Bobo", pos: [0, 0.75, 0] });
    part(doll, cyl(0.62, 1.7, 28, 0.75), { pal: 'paper', name: "O boneco Bobo", pos: [0, 1.6, 0] });
    part(doll, new THREE.SphereGeometry(0.55, 24, 16), { pal: 'paper', name: "O boneco Bobo", pos: [0, 2.9, 0] });
    const md = asm('model', root, { title: "O modelo", sub: "um adulto que age de forma agressiva com o boneco" });
    const adult = pawn(md, { pal: 'paper', name: "O adulto modelo", s: 4.6 });
    const ob = asm('observer', root, { title: "O observador", sub: "uma criança que observa e depois brinca" });
    const kid = pawn(ob, { pal: 'blue', name: "A criança", s: 2.6 });
    const hx = asm('hit', root, { title: "O ato agressivo", sub: "o comportamento que é modelado e depois imitado" });
    const ha = arrow(hx, 'red', { r: 0.08, head: 0.45, headR: 0.22, name: "Um golpe no boneco" });
    let p = M.banU(0);
    labels.push(mark('model', () => V(X - 2.4, 3.4, 0), 'board'), live(() => V(lerp(X + 4.6, X + 2.0, p.walk), 2.3, 0), () => p.walk > 0.5 ? "a criança, imitando" : "a criança, observando", "vec blue"),
      mark("boneco Bobo", () => V(X, 3.9, 0), 'board'));
    ups.push(s => {
      p = M.banU(M.U(s, 'bandura'));
      const o = 1 - p.out, hm = bump(0, 0.5, p.hit), hc = bump(0, 0.5, p.copy);
      adult.position.set(X - 2.4, 0, 0); adult.visible = p.model > 0.5 && o > 0.05;
      kid.position.set(lerp(X + 4.6, X + 2.0, p.walk), 0, lerp(1.2, 0, p.walk)); kid.scale.setScalar(2.6 * Math.max(o, 0.001));
      doll.rotation.z = -0.45 * hm + 0.4 * hc;
      if (hm > 0.02) setArrow(ha, V(X - 1.8, 1.9, 0.5), V(1.0 * hm + 0.01, 0, 0)); else if (hc > 0.02) setArrow(ha, V(X + 1.6, 1.4, 0.5), V(-0.9 * hc - 0.01, 0, 0)); else setArrow(ha, V(X, 0, 0), V(0, 1, 0), 0);
    });
  }

  // ---------- 3.9 latent learning: three groups of rats in a maze; the reward arrives on day 11 ----------
  {
    const X = ST.latent, L = M.LAT, ux = 0.6;
    const B = graphBoard(root, { at: [X - 4.8 - ux, -2.6, 0], x: [1, L.days], y: [0, 10], unit: [ux, 0.52], grid: [1, 1], ticks: [2, 2] });
    const G = [['rewarded', M.latRewarded, 'blue', "Recompensados todos os dias"], ['never', M.latNever, 'dark', "Nunca recompensados"], ['delayed', M.latDelayed, 'red', `Recompensados a partir do dia ${L.rewardDay}`]];
    const lines = G.map(([k, fn, pal, name]) => {
      const g = asm(k, root, { title: name, sub: k === 'delayed' ? "aprenderam o labirinto sem recompensa; mostraram isso quando recompensados" : k === 'rewarded' ? "comida na caixa de chegada todos os dias" : "sem comida na caixa de chegada" });
      const lc = liveCurve(B, g, { pal, r: 0.045, name }), d = dot(g, { r: 0.14, pal, name: `${name}, hoje` }); d.userData.home = null;
      return { k, fn, lc, d, name };
    });
    const rw = asm('reward', root, { title: `Dia ${L.rewardDay}: a comida aparece`, sub: "só para o terceiro grupo" });
    setRod(rod(rw, { r: 0.02, pal: 'red', name: `Dia ${L.rewardDay}` }), B.P(L.rewardDay, 0, 0.02), B.P(L.rewardDay, 10, 0.02));
    let d = 1;
    labels.push(...B.tickLabels({ xName: 'day', yName: 'errors', skipY: [10] }),
      mark(`comida a partir do dia ${L.rewardDay}`, () => B.P(L.rewardDay, 10).add(V(0, 0.35, 0)), "vec red"),
      live(() => d > 3 ? B.P(d, M.latNever(d)).add(V(0.4, 0.35, 0)) : null, () => 'never', "vec grey"),
      live(() => d > 3 ? B.P(d, M.latRewarded(d)).add(V(0.4, 0.35, 0)) : null, () => "todos os dias", "vec blue"),
      live(() => d > L.rewardDay + 0.5 ? B.P(d, M.latDelayed(d)).add(V(0.4, -0.35, 0)) : null, () => `a partir do dia ${L.rewardDay}`, "vec red"),
      mark("segundo Tolman e Honzik (1930) · ilustrativo", () => B.P(L.days, 9.2).add(V(-2.4, 0, 0))));
    ups.push(s => {
      const u = M.U(s, 'latent'), o = M.fadeOut(u); d = M.latDay(u);
      lines.forEach(l => { l.lc.visible = l.d.visible = d > 1.2 && o > 0.05; if (l.lc.visible) { l.lc.set(l.fn, 1, d); putAt(B, l.d, d, l.fn(d), 0.1); } });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
