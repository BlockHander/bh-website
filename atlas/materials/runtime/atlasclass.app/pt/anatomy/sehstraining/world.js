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
const SHORT = { cardio: "Cardio", strength: "Força", mendure: "Resist. musc.", flex: "Flexibilidade", bodycomp: "Comp. corp.", agility: "Agilidade", balance: "Balança", coord: "Coordenação", power: "Potência", reaction: "Tempo de reação", speed: "Velocidade" };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red'), BLUE = shadeMat('blue');

  // ---------- opener: the eleven components of fitness as a profile of columns ----------
  {
    const X = ST.components, SP = 1.6, K = 0.7, at = i => X - SP * 5 + SP * i + (i >= 5 ? 0.8 : 0) - 0.4, lists = [], cols = [];
    M.COMPONENTS.forEach((c, i) => {
      const g = asm(c.key, root, { title: c.name, sub: `relacionado à ${c.kind}: ${c.is}` });
      const h = c.score * K, m = free(slab(g, 1.1, 1, 1.1, [at(i), h / 2, 0], { pal: c.kind === 'health' ? 'blue' : 'paper', name: c.name }));
      m.scale.y = h; cols.push({ m, h }); lists.push(meshes(g));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(...M.COMPONENTS.map((c, i) => mark(SHORT[c.key], () => V(at(i), i % 2 ? -1.7 : -0.8, 0.8), 'tick')),
      mark('health-related', () => V(at(2), 8.2, 0), "vec blue"), mark('skill-related', () => V(at(8), 8.2, 0), 'mark'),
      live(() => V(at(k), cols[k].h + 1.0, 0), () => `${M.COMPONENTS[k].name.toLowerCase()} ${M.COMPONENTS[k].score}/10`, "vec red"),
      mark("o perfil de um meio-campista hipotético", () => V(X, 9.4, 0), 'board'));
    ups.push(s => {
      const cy = M.cycle(s, 'components', M.COMPONENTS.length); k = cy.k; light(k);
      cols.forEach(({ m, h }, i) => { const g = i === k ? 1 + 0.05 * Math.sin(Math.PI * cy.u) : 1; m.scale.y = h * g; m.position.y = h * g / 2; });
    });
  }

  // ---------- overload, progression, recovery and reversibility: performance over 26 days (illustrative) ----------
  {
    const X = ST.overload;
    const B = graphBoard(root, { at: [X - 8, -0.8 * 12, 0], x: [0, M.DAYS], y: [0.8, 1.4], unit: [0.6, 12], grid: [2, 0.1], ticks: [4, 0.2] });
    const sg = asm('sessions', root, { title: "Sessões de treino", sub: "a cada dois dias, cada uma um pouco mais difícil (sobrecarga progressiva)" });
    M.SESSIONS.forEach(({ d, w }) => setRod(rod(sg, { pal: 'blue', r: 0.09, name: "Sessão de treino" }), B.P(d, 0.8, 0.05), B.P(d, 0.8 + 0.06 * w, 0.05)));
    region(B, sg, { pal: 'blue', opacity: 0.1 }).set(() => 0.8, () => 1.4, 0, M.STOP);
    const bl = asm('baseline', root, { title: "Condicionamento inicial", sub: "o nível antes de o treinamento começar" });
    curve(B, bl, () => 1, 0, M.DAYS, { pal: 'dark', r: 0.03, tone: 'mid', name: "Nível inicial" });
    const pf = asm('perf', root, { title: "Desempenho", sub: "aptidão ganha menos fadiga: cai depois de cada sessão e volta acima de onde estava" });
    const cv = liveCurve(B, pf, { pal: 'red', r: 0.06, name: "Desempenho", n: 260 }), hd = free(dot(pf, { r: 0.17, pal: 'red', name: "Agora" }));
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'days', yName: "desempenho (× inicial)" }), mark('illustrative', () => B.P(M.DAYS, 1.4).add(V(-1, 0.4, 0)), 'tick'),
      mark("treinamento: sobrecarga e progressão", () => B.P(7, 1.36, 0.1), "vec blue"), mark("o treinamento para: reversibilidade", () => B.P(20.5, 1.36, 0.1), 'tick'),
      live(() => B.P(t, M.perfAt(t), 0.1).add(V(0.4, 0.8, 0)), () => `dia ${M.f(t, 1)}: ${M.f(M.perfAt(t), 2)}`, "vec red"));
    ups.push(s => {
      t = M.DAYS * 0.999 * smooth(0.02, 0.88, M.U(s, 'overload'));
      cv.visible = t > 0.05; if (cv.visible) cv.set(M.perfAt, 0, t); putAt(B, hd, t, M.perfAt(t), 0.1);
    });
  }

  // ---------- FITT: one week's plan, then the plan eight weeks later ----------
  {
    const X = ST.fitt, SP = 2.3, K = 0.12;
    const wk = asm('week', root, { title: "A semana de treino", sub: "cada coluna uma sessão: sua altura é o tempo em minutos" });
    slab(wk, SP * 7 + 0.6, 0.2, 2.4, [X, -0.1, 0], { pal: 'base', name: "A semana", tone: 'lo' });
    const pl = asm('plan', root, { title: "As sessões", sub: "azul: 60–70% da FCmáx; vermelho: 70–80% da FCmáx" });
    const cols = M.WEEK.map((_, i) => free(slab(pl, 1.5, 1, 1.5, [X - SP * 3 + SP * i, 0, 0], { pal: 'blue', name: "Sessão" })));
    const mats = cols.map(m => m.material);
    let m = 0;
    const plan = () => m < 0.5 ? M.PLAN_A : M.PLAN_B;
    labels.push(...M.WEEK.map((d, i) => mark(d, () => V(X - SP * 3 + SP * i, -0.9, 1.4), 'tick')),
      live(() => V(X, 7.6, 0), () => `${plan().name}: F ${M.sessions(plan())}/semana · I ${plan().hr[0]}–${plan().hr[1]}% da FCmáx · T ${plan().min} min`, 'board'),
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
    const zg = asm('zonesband', root, { title: "Zonas de frequência cardíaca", sub: `pelo método de Karvonen: FC de repouso + % × frequência cardíaca de reserva (${M.HRR} bpm)` });
    M.ZONES.forEach((z, i) => region(B, zg, { pal: 'blue', opacity: 0.06 + 0.06 * i }).set(() => M.karvonen(z.p[0]), () => M.karvonen(z.p[1]), 0, M.ZRUN));
    const tz = asm('target', root, { title: "Zona alvo", sub: `${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% da frequência cardíaca de reserva: ${Math.round(M.karvonen(M.TARGET[0]))}–${Math.round(M.karvonen(M.TARGET[1]))} bpm` });
    for (const p of M.TARGET) setRod(rod(tz, { pal: 'red', r: 0.06, name: `${100 * p}% da FCR` }), B.P(0, M.karvonen(p), 0.05), B.P(M.ZRUN, M.karvonen(p), 0.05));
    const hg = asm('hr', root, { title: "Frequência cardíaca em uma corrida", sub: "subindo no início e depois mantida na zona-alvo (ilustrativo)" });
    const cv = liveCurve(B, hg, { pal: 'ink', r: 0.06, name: "Frequência cardíaca" }), hd = free(dot(hg, { r: 0.17, pal: 'ink', name: "Agora" }));
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'minutes', yName: "frequência cardíaca (bpm)" }),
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
      const g = asm(mt.key, root, { title: `treino ${mt.name}`, sub: mt.is });
      curve(B, g, mt.f, 0, M.MRUN, { pal: 'ink', r: 0.05, name: `treino ${mt.name}`, n: 600 });
      dots.push(free(dot(g, { r: 0.15, pal: 'blue', name: "Agora" }))); Bs.push(B); lists.push(meshes(g));
      labels.push(mark(mt.name, () => B.P(0, 50).add(V(-2.2, 0, 0)), 'mark'));
    });
    const light = lighter(lists, RED);
    let k = 0;
    labels.push(mark('minutes', () => Bs[2].P(M.MRUN, 0).add(V(0.3, -0.45, 0)), 'axis'), mark("intensidade (% do máximo)", () => Bs[0].P(0, 100).add(V(1.6, 0.45, 0)), 'axis'),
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
    const fl = asm('floor', root, { title: "O circuito", sub: `${N} estações, ${M.WORK_S} s de trabalho e ${M.REST_S} s para trocar, ${M.LAPS} voltas` });
    part(fl, cyl(R + 1.6, 0.16, 64), { pal: 'base', tone: 'lo', name: "Piso da academia", pos: [X, -0.1, 0] });
    M.STATIONS.forEach((n, i) => { const g = asm(`st${i}`, root, { title: n, sub: `estação ${i + 1}: ${M.WORK_S} s de trabalho` }); slab(g, 1.8, 0.7, 1.4, P(i).add(V(0, 0.35, 0)).toArray(), { name: n }); lists.push(meshes(g)); });
    const light = lighter(lists, RED);
    const ag = asm('athlete', root, { title: "O atleta", sub: "trabalha em cada estação e depois passa direto para a seguinte" });
    const tok = free(ball(ag, 0.55, [X, 1.3, 0], { pal: 'blue', tone: 'hi', name: "Atleta" }));
    let k = 0, work = true;
    labels.push(...M.STATIONS.map((n, i) => mark(n, () => P(i).multiplyScalar(1).add(V((P(i).x - X) * 0.32, 1.4, (P(i).z) * 0.32)), 'tick')),
      live(() => V(X, 3.6, 0), () => work ? `${M.STATIONS[k].toLowerCase()}: ${M.WORK_S} s de trabalho` : `${M.REST_S} s: trocar`, 'board'));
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
    const ph = asm('phases', root, { title: "Fases do macrociclo", sub: "preparação, competição, transição; cada uma formada por mesociclos de algumas semanas" });
    M.PHASES.forEach((p, i) => region(B, ph, { pal: 'blue', opacity: i % 2 ? 0.14 : 0.06 }).set(() => 0, () => 1, p.from, p.to));
    const vg = asm('volume', root, { title: "Volume", sub: "quanto treino: horas, quilômetros, séries" });
    curve(B, vg, M.volAt, 0, M.WEEKS, { pal: 'blue', r: 0.07, name: "Volume", n: 400 });
    const ig = asm('intensity', root, { title: "Intensidade", sub: "quão intenso é o treino" });
    curve(B, ig, M.intAt, 0, M.WEEKS, { pal: 'red', r: 0.07, name: "Intensidade", n: 400 });
    const cg = asm('thisweek', root, { title: "Esta semana", sub: "um microciclo" });
    const cur = rod(cg, { pal: 'dark', r: 0.04, name: "Esta semana" });
    let w = 0;
    labels.push(...B.tickLabels({ xName: "semana da temporada", yName: "carga relativa" }),
      ...M.PHASES.map((p, i) => mark(p.name.replace(' preparation', ' prep.'), () => B.P((p.from + p.to) / 2, 1).add(V(0, i % 2 ? 0.85 : 0.4, 0)), 'tick')),
      mark('volume', () => B.P(4, M.volAt(4), 0.1).add(V(0, 0.5, 0)), "vec blue"), mark('intensity', () => B.P(4, M.intAt(4), 0.1).add(V(0, -0.5, 0)), "vec red"),
      mark('taper', () => B.P(M.PEAK_WEEK, M.volAt(M.PEAK_WEEK), 0.1).add(V(0, -0.6, 0)), 'tick'),
      live(() => B.P(w, 0.08, 0.1).add(V(0.2, 0, 0)), () => `semana ${Math.floor(w) + 1}: ${M.phaseAt(w).name.toLowerCase()}`, 'board'));
    ups.push(s => { w = M.WEEKS * 0.999 * M.U(s, 'period'); setRod(cur, B.P(w, 0, 0.06), B.P(w, 1, 0.06)); });
  }

  // ---------- a session's warm-up, main set and cool-down: heart rate (illustrative) ----------
  {
    const X = ST.warm;
    const B = graphBoard(root, { at: [X - 8, -60 * 0.05, 0], x: [0, 60], y: [60, 200], unit: [0.26, 0.05], grid: [5, 10], ticks: [10, 40] });
    const reg = {};
    M.SESSION.forEach((p, i) => { const g = asm(p.key, root, { title: p.name, sub: `${p.from}–${p.to} min` }); region(B, g, { pal: i === 1 ? 'red' : 'blue', opacity: i === 1 ? 0.08 : 0.16 }).set(() => 60, () => 200, p.from, p.to);
      setRod(rod(g, { pal: 'dark', r: 0.03, tone: 'lo', name: p.name }), B.P(p.to, 60, 0.04), B.P(p.to, 200, 0.04)); reg[p.key] = g; });
    const hg = asm('sesshr', root, { title: "Frequência cardíaca", sub: "elevado aos poucos, mantido, reduzido aos poucos" });
    const cv = liveCurve(B, hg, { pal: 'ink', r: 0.06, name: "Frequência cardíaca" }), hd = free(dot(hg, { r: 0.17, pal: 'ink', name: "Agora" }));
    let t = 0;
    labels.push(...B.tickLabels({ xName: 'minutes', yName: "frequência cardíaca (bpm)" }), mark('illustrative', () => B.P(60, 200).add(V(-1, 0.4, 0)), 'tick'),
      ...M.SESSION.map(p => mark(p.name.toLowerCase(), () => B.P((p.from + p.to) / 2, 192, 0.1), 'mark')),
      live(() => B.P(t, M.sessHr(t), 0.1).add(V(0, 0.8, 0)), () => `${Math.round(M.sessHr(t))} bpm`, 'board'));
    ups.push(s => { t = 60 * 0.999 * smooth(0.02, 0.88, M.U(s, 'warm')); cv.visible = t > 0.05; if (cv.visible) cv.set(M.sessHr, 0, t); putAt(B, hd, t, M.sessHr(t), 0.1); });
  }

  // ---------- a week of moderate activity adding up toward the WHO guideline ----------
  {
    const X = ST.benefits;
    const B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 7], y: [0, 320], unit: [2.2, 0.022], grid: [1, 50], ticks: [1, 100] });
    const dg = asm('daily', root, { title: "Minutos por dia", sub: "atividade moderada: caminhada rápida, ir de bicicleta para a escola" });
    const br = bars(B, dg, 7, { pal: 'blue', depth: 0.3 });
    const cg = asm('total', root, { title: "Total acumulado", sub: "minutos até agora nesta semana" });
    const cv = liveCurve(B, cg, { pal: 'red', r: 0.07, name: "Total acumulado" }), hd = free(dot(cg, { r: 0.18, pal: 'red', name: "Agora" }));
    const gg = asm('guide', root, { title: "Diretriz da OMS para adultos", sub: `${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} min de atividade moderada por semana` });
    for (const v of M.WHO.adults.moderate) setRod(rod(gg, { pal: 'dark', r: 0.05, name: `${v} min por semana` }), B.P(0, v, 0.05), B.P(7, v, 0.05));
    let d = 0;
    labels.push(...B.tickLabels({ xName: "dia da semana", yName: 'minutes', xTicks: false }), ...M.WEEK.map((w, i) => mark(w, () => B.P(i + 0.5, 0).add(V(0, -0.4, 0)), 'tick')),
      ...M.WHO.adults.moderate.map(v => mark(`${v} min`, () => B.P(7, v).add(V(1.0, 0, 0)), 'tick')),
      live(() => B.P(d, M.cumAt(d), 0.1).add(V(0, 0.7, 0)), () => `${Math.round(M.cumAt(d))} min até agora`, "vec red"));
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
      const g = asm(h.key, root, { title: `coração ${h.name}`, sub: `${h.hr} batimentos por minuto, ${h.sv} mL por batimento` });
      const m = free(ball(g, r, [cx, Y, 0], { pal: i ? 'red' : 'paper', name: `coração ${h.name}`, s: [1, 1.15, 0.9] }));
      stick(g, V(cx + 0.2, Y + r * 0.9, 0), V(cx + 0.4, Y + r + 4.5, 0), 0.4, { pal: 'base', name: "Aorta", r2: 0.32 });
      const bl = swarm(g, TOKEN, 1, { pal: 'blue', tone: 'hi', name: "Sangue ejetado", o: [cx, Y + 4, 0], r: 6 });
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
      live(() => V(X - 6.5 + 6.5 * k, 9.4 * M.GROUPS[k].scale + 0.6, 0), () => M.GROUPS[k].key === 'youth' ? `${M.WHO.youth.daily} min por dia` : M.GROUPS[k].key === 'older' ? `equilíbrio e força, ${M.WHO.older.balanceDays}+ dias por semana` : "triagem; comece devagar, avance com calma", "vec red"));
    ups.push(s => { const c = M.cycle(s, 'groups', 3); k = c.k; light(k); G.forEach((g, i) => { g.rotation.y = i === k ? 0.5 * Math.sin(TAU * c.u) : 0; }); });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
