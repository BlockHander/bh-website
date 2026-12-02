// The figure: an argument as a paper building, one scene per idea, spread along +x. Evidence is blocks on the ground,
// each kind its own shape; claims are pillars standing on them; the thesis is the slab the pillars hold up.
// Colour code: red is what the page tests (the thesis, the irrelevant block, the overreach a qualifier trims, the
// counterargument's push, commentary, a citation thread, the contradicting evidence); blue is evidence.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { arch: 0, pillar: 40, kinds: 80, sag: 120, preview: 160, defend: 200, para: 240, sources: 280, choose: 320, qualify: 360, counter: 400, revise: 440 };

const TAU = 2 * Math.PI, { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const T1 = V(), T2 = V();
// heights: blocks stand 0–1, a footing 1–1.25, the pillar to 5.05, its cap to 5.25, the thesis slab 5.25–5.85
const FOOT = 1, PIL = 1.25, CAP = 5.05, TOP = 5.25, SLAB = 0.6;

const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex });
const group = (parent, pos = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...pos); parent.add(g); return g; };
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };

// one piece of evidence, its kind told by its shape; base at y = 0, top near y = 1, about 1 unit across
function evidence(parent, kind, pos, { pal = 'blue', name, ex } = {}) {
  const g = group(parent, pos), nm = name || M.EV[kind].name, o = { pal, name: nm, tone: 'mid' };
  const P = (geo, p, rot) => part(g, geo, { ...o, pos: p, rot, ex });
  const pawn = (x, z, s = 1) => { P(cyl(0.13 * s, 0.6 * s, 18, 0.2 * s), [x, 0.3 * s, z]); P(new THREE.SphereGeometry(0.17 * s, 18, 12), [x, 0.78 * s, z]); };
  switch (M.EV[kind].shape) {
    case 'cube': P(box(0.95, 1, 0.95, 0.05), [0, 0.5, 0]); break;
    case 'bars': [0.55, 0.8, 1].forEach((h, i) => P(box(0.28, h, 0.8, 0.03), [-0.33 + 0.33 * i, h / 2, 0])); break;
    case 'scroll': P(cyl(0.34, 1.0, 24), [0, 0.34, 0], [0, 0, Math.PI / 2]); P(box(1.0, 0.3, 0.7, 0.03), [0, 0.85, 0]); break;
    case 'pair': P(box(0.38, 0.85, 0.8, 0.04), [-0.3, 0.425, 0]); P(box(0.38, 0.85, 0.8, 0.04), [0.3, 0.425, 0]); P(box(1.0, 0.15, 0.5, 0.03), [0, 0.925, 0]); break;
    case 'step': P(box(1.0, 0.6, 0.9, 0.04), [0, 0.3, 0]); P(box(0.5, 0.4, 0.9, 0.04), [0.25, 0.8, 0]); break;
    case 'cubes': for (let i = 0; i < 8; i++) P(box(0.42, 0.42, 0.42, 0.03), [(i & 1 ? 0.24 : -0.24), (i & 4 ? 0.74 : 0.22), (i & 2 ? 0.24 : -0.24)]); break;
    case 'panel': P(box(1.05, 0.12, 0.6, 0.03), [0, 0.06, 0]); P(box(1.0, 0.88, 0.12, 0.03), [0, 0.56, 0]); break;
    case 'plinth': P(box(0.9, 0.3, 0.9, 0.04), [0, 0.15, 0]); P(cyl(0.12, 0.42, 18, 0.18), [0, 0.51, 0]); P(new THREE.SphereGeometry(0.15, 18, 12), [0, 0.86, 0]); break;
    case 'eye': P(box(0.9, 0.3, 0.9, 0.04), [0, 0.15, 0]); P(new THREE.SphereGeometry(0.35, 24, 16), [0, 0.65, 0]); break;
    case 'pawn': pawn(0, 0, 1.03); break;
    case 'witness': pawn(-0.24, 0, 0.95); P(box(0.42, 0.62, 0.5, 0.04), [0.24, 0.31, 0]); P(box(0.5, 0.06, 0.56, 0.02), [0.24, 0.65, 0]); break;
    case 'beaker': P(cyl(0.4, 0.92, 28, 0.36), [0, 0.46, 0]); P(cyl(0.44, 0.08, 28), [0, 0.96, 0]); break;
  }
  return g;
}
// a claim: footing, pillar and cap, built in a group whose origin is the footing's centre on the blocks
function claim(parent, pos, { w = 2.9, name = "Una afirmación", pal = 'paper', ex } = {}) {
  const g = group(parent, pos);
  slab(g, w, PIL - FOOT, 1.4, [0, (PIL - FOOT) / 2, 0], { pal: 'base', name, ex });
  part(g, cyl(0.5, CAP - PIL, 32), { pal, name, pos: [0, (CAP + PIL) / 2 - FOOT, 0], ex });
  slab(g, 1.5, TOP - CAP, 1.5, [0, (TOP + CAP) / 2 - FOOT, 0], { pal: 'base', name, ex });
  return g;
}
const ground = (parent, X, w, d = 5, name = "El fondo") => slab(parent, w, 0.3, d, [X, -0.15, 0], { pal: 'base', tone: 'lo', name });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener and 3.B: three claims on two kinds of evidence each, under one thesis ----------
  {
    const X = ST.arch, xs = [-5, 0, 5];
    const ev = asm('evidence', root, { title: "Evidencia", sub: "hechos, estadísticas, anécdotas, testimonios …" });
    ground(ev, X, 17);
    const blocks = M.ARCH.flatMap((ks, j) => ks.map((k, i) => ({ g: evidence(ev, k, [X + xs[j] + (i ? 0.7 : -0.7), 0, 0], { ex: [0, 0, 0.8] }), x: X + xs[j] + (i ? 0.7 : -0.7), n: 2 * j + i })));
    const cl = asm('claims', root, { title: "Afirmaciones", sub: "cada una una razón por la que la tesis es verdadera" });
    const pillars = xs.map((x, j) => claim(cl, [X + x, FOOT, 0], { name: `Afirmación ${j + 1}`, ex: [0, 0, 0] }));
    const th = asm('thesis', root, { title: "La tesis", sub: "la afirmación principal y global" });
    const tg = group(th, [X, TOP, 0]);
    slab(tg, 14.4, SLAB, 2.2, [0, SLAB / 2, 0], { pal: 'red', name: "La tesis", ex: [0, 1.2, 0] });
    let p = M.archU(0), u = 0;
    labels.push(live(() => p.top > 0.5 && p.back < 0.5 ? V(X, TOP + 1.25, 0) : null, () => 'thesis', "vec red"),
      ...xs.map((x, j) => live(() => p.rise > 0.5 && p.back < 0.5 ? V(X + x + 0.9, 3.2, 0.9) : null, () => `claim ${j + 1}`, 'mark')),
      ...M.ARCH.flatMap((ks, j) => ks.map((k, i) => live(() => p.drop > 0.9 && p.back < 0.5 ? V(X + xs[j] + (i ? 0.7 : -0.7), -0.55, 1.8) : null, () => M.EV[k].name.toLowerCase(), 'tick'))));
    ups.push(s => {
      u = M.U(s, 'arch'); p = M.archU(u);
      const out = p.back;
      blocks.forEach(b => {
        const d = smooth(b.n / 6 * 0.7, b.n / 6 * 0.7 + 0.3, p.drop) * (1 - out);
        b.g.position.y = lerp(4.5, 0, d); b.g.scale.setScalar(Math.max(smooth(0, 0.25, d), 1e-3));
      });
      pillars.forEach((g, j) => { const r = smooth(j * 0.2, j * 0.2 + 0.6, p.rise) * (1 - out); g.scale.set(1, Math.max(r, 1e-3), 1); g.visible = r > 0.01; });
      const t = p.top * (1 - out);
      tg.position.y = TOP + 3 * (1 - t); tg.visible = t > 0.01; tg.scale.setScalar(Math.max(smooth(0, 0.3, t), 1e-3));
    });
  }

  // ---------- 3.A a claim alone floats and wobbles; evidence slides under it and it stands ----------
  {
    const X = ST.pillar;
    const sp = asm('support', root, { title: "Evidencia", sub: "aquello en lo que se apoya la afirmación" });
    ground(sp, X, 9);
    const left = evidence(sp, 'statistic', [X - 0.7, 0, 0]), right = evidence(sp, 'expert', [X + 0.7, 0, 0]);
    const cl = asm('claim1', root, { title: "Una afirmación", sub: "una postura que requiere defensa" });
    const c = claim(cl, [X, FOOT, 0], { name: "Una afirmación", pal: 'red' });
    let p = M.pillarU(0), u = 0;
    labels.push(live(() => c.position.clone().add(V(1.2, 2.6, 0.6)), () => 'claim', "vec red"),
      live(() => p.in > 0.6 && p.out < 0.4 ? V(X, -0.55, 1.6) : null, () => 'evidence', 'tick'));
    ups.push(s => {
      u = M.U(s, 'pillar'); p = M.pillarU(u);
      const c0 = M.clk(s, 'pillar'), hold = Math.min(p.down, 1 - p.out), slide = Math.min(p.in, 1 - p.out);
      left.position.x = X - 0.7 - 4 * (1 - slide); right.position.x = X + 0.7 + 4 * (1 - slide);
      [left, right].forEach(b => b.scale.setScalar(Math.max(smooth(0, 0.3, slide), 1e-3)));
      // floating, the claim sways (two sways per run, so it closes); held, it stands still
      c.position.y = FOOT + 1.4 * (1 - hold);
      c.rotation.z = 0.12 * Math.sin(TAU * 2 * c0 / M.RUN.pillar) * (1 - hold);
    });
  }

  // ---------- 3.A the twelve kinds of evidence; each in turn rises and turns ----------
  {
    const X = ST.kinds, n = M.EVIDENCE.length;
    const base = asm('kinds', root, { title: "Tipos de evidencia", sub: "la lista de doce del CED" });
    ground(base, X, 15, 12.4);
    const items = M.EVIDENCE.map((e, i) => {
      const x = X - 5.1 + (i % 4) * 3.4, z = -3.8 + Math.floor(i / 4) * 3.8, a = asm(`ev_${e.key}`, root, { title: e.name, sub: e.def });
      slab(a, 2.0, 0.12, 2.0, [x, 0.06, z], { pal: 'base', tone: 'lo', name: e.name });
      return { g: evidence(a, e.key, [x, 0.12, z], { name: e.name, ex: [0, 0.6, 0] }), x, z };
    });
    let at = { k: 0, u: 0 };
    labels.push(...M.EVIDENCE.map((e, i) => mark(e.name.toLowerCase(), () => V(items[i].x, -0.1, items[i].z + 1.35), 'tick')),
      live(() => V(X, 0.2, 6.8), () => `<b>${M.EVIDENCE[at.k].name}</b>: ${M.EVIDENCE[at.k].def}`, 'board'));
    ups.push(s => {
      at = M.turn(s, 'kinds', n);
      items.forEach((it, i) => {
        const up = i === at.k ? smooth(0, 0.18, at.u) * (1 - smooth(0.82, 1, at.u)) : 0;
        it.g.position.y = 0.12 + 0.5 * up; it.g.rotation.y = i === at.k ? TAU * smooth(0.1, 0.9, at.u) : 0;
      });
    });
  }

  // ---------- 4.A sufficient and relevant: pull the irrelevant block, the claim sags; put a relevant one in, it stands ----------
  {
    const X = ST.sag, L = X - 3, R = X + 3;
    const hd = asm('held', root, { title: "Evidencia pertinente", sub: "tiene que ver con esta afirmación" });
    ground(hd, X, 12);
    evidence(hd, 'fact', [L - 0.7, 0, 0]); evidence(hd, 'statistic', [L + 0.7, 0, 0]);
    evidence(hd, 'testimony', [R - 1.25, 0, 0]); evidence(hd, 'example', [R, 0, 0]);
    const wk = asm('weak', root, { title: "Evidencia irrelevante", sub: "cierta, pero sobre otra cosa" });
    const weak = evidence(wk, 'fact', [R + 1.25, 0, 0], { pal: 'red', name: "Evidencia irrelevante" });
    const sg = asm('strong', root, { title: "Evidencia pertinente y específica", sub: "lo que la afirmación realmente necesita" });
    const strong = evidence(sg, 'statistic', [R + 1.25, 0, -4], { name: "Evidencia pertinente" });
    const cl = asm('sagclaim', root, { title: "Una afirmación y la tesis que sostiene", sub: "tan nivelada como su apoyo más débil" });
    claim(cl, [L, FOOT, 0], { name: "Afirmación 1" });
    const right = claim(cl, [R, FOOT, 0], { name: "Afirmación 2", w: 4.1 });
    const piv = group(cl, [L, TOP, 0]);
    slab(piv, 9.6, SLAB, 2.2, [3, SLAB / 2, 0], { name: "La tesis" });
    let u = 0, p = M.sagU(0);
    labels.push(live(() => V(R + 2.6, 2.6, 0.9), () => "afirmación 2", 'mark'), mark("afirmación 1", () => V(L - 1.4, 2.6, 0.9)),
      live(() => weak.visible ? weak.position.clone().add(V(0, 1.5, 0.8)) : null, () => 'irrelevant', "vec red"),
      live(() => p.in > 0.6 && p.swap < 0.5 ? strong.position.clone().add(V(0, 1.5, 0.8)) : null, () => 'relevant', "vec blue"));
    ups.push(s => {
      u = M.U(s, 'sag'); p = M.sagU(u);
      // the weak block slides out to the front; the claim drops onto what is left and leans; the strong one slides in behind
      const gone = p.out * (1 - p.swap), sag = p.sag * (1 - p.in);
      weak.position.z = 3.2 * gone; weak.visible = p.swap < 0.999;
      weak.scale.setScalar(Math.max(1 - p.swap, 1e-3));
      strong.position.z = -4 * (1 - p.in); strong.visible = p.in > 0.01;
      strong.scale.setScalar(Math.max(smooth(0, 0.3, p.in) * (1 - p.swap), 1e-3));
      right.position.y = FOOT - M.SAG.drop * sag; right.rotation.z = -0.07 * sag;
      piv.rotation.z = -Math.atan2(M.SAG.drop * sag + 0.15 * sag, 6);
    });
  }

  // ---------- 3.B the thesis previews its claims: three sockets under it, filled in the order it names ----------
  {
    const X = ST.preview, xs = [-4.5, 0, 4.5];
    const th = asm('pthesis', root, { title: "Una tesis que anticipa", sub: "nombra sus afirmaciones, en orden" });
    ground(th, X, 15);
    slab(th, 13, SLAB, 2.2, [X, TOP + SLAB / 2, 0], { pal: 'red', name: "La tesis" });
    // the claims it promises, as ghosts the real ones rise into
    xs.forEach(x => part(th, cyl(0.5, CAP - PIL, 32), { name: "Una afirmación prometida", pos: [X + x, (CAP + PIL) / 2, 0], mat: fader('paper', 0.4), tone: 'lo' }));
    const pp = asm('ppillars', root, { title: "Las afirmaciones, en orden", sub: "cada una donde la tesis dijo que estaría" });
    const cols = xs.map((x, j) => { const g = claim(pp, [X + x, FOOT, 0], { name: `Afirmación ${j + 1}` }); evidence(pp, M.ARCH[j][0], [X + x - 0.7, 0, 0]); evidence(pp, M.ARCH[j][1], [X + x + 0.7, 0, 0]); return g; });
    let r = [0, 0, 0];
    labels.push(...xs.map((x, j) => live(() => V(X + x, TOP - 1.1, 1.4), () => r[j] > 0.9 ? `${j + 1} · ${M.PREVIEW[j]}` : `${j + 1}`, 'tick')),
      mark('thesis', () => V(X - 7.2, TOP + 0.3, 0), "vec red"));
    ups.push(s => {
      r = M.previewU(M.U(s, 'preview'));
      cols.forEach((g, j) => { g.scale.set(1, Math.max(r[j], 1e-3), 1); g.visible = r[j] > 0.01; });
    });
  }

  // ---------- 4.B four would-be theses: a fact on the ground, a restated prompt, a split, and one held up ----------
  {
    const X = ST.defend, xs = [-3.5, 0, 3.5];
    const pr = asm('prompt', root, { title: "El prompt", sub: M.PROMPT });
    ground(pr, X, 14, 7);
    slab(pr, 7, 0.16, 2.4, [X, 0.08, 2], { pal: 'board', name: "El prompt" });
    const dp = asm('dpillars', root, { title: "Afirmaciones", sub: "solo una postura las necesita" });
    const cols = xs.map((x, j) => claim(dp, [X + x, FOOT, -0.4], { name: `Afirmación ${j + 1}` }));
    const blocks = xs.flatMap((x, j) => [evidence(dp, M.ARCH[j][0], [X + x - 0.7, 0, -0.4]), evidence(dp, M.ARCH[j][1], [X + x + 0.7, 0, -0.4])]);
    const cd = asm('candidate', root, { title: "Una posible tesis", sub: "¿toma una postura que necesita prueba?" });
    const halves = [-1, 1].map(sd => { const g = group(cd); slab(g, 5.6, SLAB, 2.2, [sd * 2.8, SLAB / 2, 0], { pal: 'red', name: "La posible tesis" }); return g; });
    let at = { k: 0, u: 0 };
    labels.push(mark("el prompt", () => V(X - 4.4, 0.2, 2.8), 'tick'),
      live(() => V(X, 9.4, -0.4), () => `‘${M.THESES[at.k].text}’`, 'board'),
      live(() => V(X, 8.5, -0.4), () => M.THESES[at.k].kind, 'mark'));
    ups.push(s => {
      at = M.turn(s, 'defend', M.THESES.length);
      const t = M.THESES[at.k], u = at.u, inn = smooth(0.04, 0.2, u), out = smooth(0.86, 1, u), o = inn * (1 - out);
      const up = t.pose === 'up' ? smooth(0.2, 0.45, u) * (1 - out) : 0;
      // where the slab comes to rest: on the ground, on the prompt card, split apart in the air, or on the claims
      const y = { ground: 0.0, prompt: 0.16, split: 3.6, up: TOP }[t.pose], z = { ground: -0.4, prompt: 2, split: -0.4, up: -0.4 }[t.pose];
      const gap = t.pose === 'split' ? 1.6 * smooth(0.25, 0.5, u) : 0;
      halves.forEach((g, i) => {
        g.position.set(X + (i ? 1 : -1) * gap, lerp(y + 4, y, inn) + 3 * out, z);
        g.scale.set(t.pose === 'prompt' ? 0.62 : 1, 1, t.pose === 'prompt' ? 1.05 : 1); g.visible = o > 0.01;
      });
      cols.forEach(g => { g.scale.set(1, Math.max(up, 1e-3), 1); g.visible = up > 0.01; });
      blocks.forEach(b => { b.scale.setScalar(Math.max(up, 1e-3)); b.visible = up > 0.01; });
    });
  }

  // ---------- 4.A a body paragraph: claim over evidence, joined only by commentary ----------
  {
    const X = ST.para;
    const pe = asm('pevidence', root, { title: "Evidencia", sub: "el respaldo específico" });
    ground(pe, X, 10);
    slab(pe, 6, 1, 2.2, [X, 0.5, 0], { pal: 'blue', name: "Evidencia" });
    const pc = asm('pclaim', root, { title: "La afirmación", sub: "la oración temática del párrafo" });
    const cg = group(pc, [X, 3.6, 0]);
    slab(cg, 6, 1, 2.2, [0, 0.5, 0], { name: "La afirmación" });
    const cm = asm('commentary', root, { title: "Comentario", sub: "cómo y por qué la evidencia prueba la afirmación" });
    const ties = [-2, 0, 2].map(dx => { const m = part(cm, cyl(0.2, 1, 20), { pal: 'red', name: "Comentario" }); m.userData.home = null; return { m, dx }; });
    let u = 0;
    labels.push(mark('claim', () => cg.position.clone().add(V(3.9, 0.5, 0)), 'mark'), mark('evidence', () => V(X + 3.9, 0.5, 0)),
      live(() => M.paraU(u).ties * (1 - M.paraU(u).back) > 0.5 ? V(X - 4.4, 2.3, 0) : null, () => 'commentary', "vec red"));
    ups.push(s => {
      u = M.U(s, 'para');
      const p = M.paraU(u), c0 = M.clk(s, 'para'), tie = p.ties * (1 - p.back), set = p.set * (1 - p.back);
      // without commentary the claim drifts above the evidence, tipped; with it, it settles onto the ties
      cg.position.y = lerp(4.4, 3.6, set) + 0.15 * Math.sin(TAU * c0 / M.RUN.para) * (1 - set);
      cg.rotation.z = 0.08 * (1 - set);
      ties.forEach(({ m, dx }, i) => {
        const h = Math.max(2.6 * smooth(i * 0.15, i * 0.15 + 0.7, tie), 1e-3);
        m.scale.set(1, h, 1); m.position.set(X + dx, 1 + h / 2, 0); m.visible = h > 0.01;
      });
    });
  }

  // ---------- 4.A sources: each one threaded into the essay and tagged, in turn ----------
  {
    const X = ST.sources, xs = [-5, 0, 5], land = [-3, 0, 3];
    const es = asm('essay', root, { title: "Tu argumento", sub: "donde las fuentes se ponen a trabajar" });
    ground(es, X, 15, 9);
    slab(es, 9.6, 0.5, 2.6, [X, 0.25, 2.2], { name: "Tu argumento" });
    const cards = M.SOURCES.map((sr, j) => {
      const a = asm(`src${sr.key}`, root, { title: sr.name, sub: sr.what });
      slab(a, 1.4, 0.2, 1.0, [X + xs[j], 0.1, -2.6], { pal: 'base', name: sr.name });
      slab(a, 2.6, 3.2, 0.18, [X + xs[j], 1.8, -2.6], { name: sr.name, ex: [0, 0, -0.8] });
      [0, 1, 2].forEach(r => slab(a, 1.9, 0.12, 0.05, [X + xs[j], 2.6 - 0.5 * r, -2.48], { pal: 'base', tone: 'lo', name: sr.name }));
      return a;
    });
    const ci = asm('cite', root, { title: "Cita", sub: "cada idea prestada, atribuida" });
    const N = 32, threads = xs.map(() => { const geo = liveTube(N, 0.07, 8), m = part(ci, geo, { pal: 'red', tone: 'hi', name: "Cita" }); m.userData.home = null; return { geo, m, pts: Array.from({ length: N + 1 }, () => V()) }; });
    const tags = land.map(x => { const m = slab(ci, 1.3, 0.14, 0.5, [X + x, 0.57, 3.1], { pal: 'red', name: "Cita" }); m.userData.home = null; return m; });
    let p = M.srcU(0);
    labels.push(...M.SOURCES.map((sr, j) => mark(sr.name, () => V(X + xs[j], 3.9, -2.6), 'board')),
      ...M.SOURCES.map((sr, j) => live(() => p.n - j > 0.9 && p.back < 0.5 ? V(X + land[j], 0.85, 3.6) : null, () => `(${sr.name})`, 'tick')));
    ups.push(s => {
      p = M.srcU(M.U(s, 'sources'));
      threads.forEach((t, j) => {
        const f = Math.min(Math.max(p.n - j, 0), 1) * (1 - p.back);
        t.m.visible = f > 0.01; tags[j].visible = f > 0.95;
        if (!t.m.visible) return;
        T1.set(X + xs[j], 2.6, -2.4); T2.set(X + land[j], 0.55, 2.2);
        for (let i = 0; i <= N; i++) { const a = f * i / N; t.pts[i].set(lerp(T1.x, T2.x, a), lerp(T1.y, T2.y, a) + 2.2 * 4 * a * (1 - a), lerp(T1.z, T2.z, a)); }
        t.geo.update(t.pts);
      });
    });
  }

  // ---------- writing questions: three candidate blocks offered to the gap under a claim; one fits ----------
  {
    const X = ST.choose, gx = X + 0.7;
    const sp = asm('gap', root, { title: "La afirmación, a la que le falta un apoyo", sub: M.SAG.claim });
    ground(sp, X + 2, 14);
    evidence(sp, 'fact', [X - 0.7, 0, 0]);
    const c = claim(sp, [X, FOOT, 0], { name: "La afirmación", pal: 'red' });
    const cands = M.CHOICES.map((ch, j) => {
      const a = asm(ch.key, root, { title: ch.name, sub: ch.text });
      // too general: a block too short to reach; off the claim: one that lands beside it; the fit: the right size, under it
      const g = ch.key === 'general' ? group(a) : evidence(a, ch.key === 'fit' ? 'statistic' : 'fact', [0, 0, 0], { name: ch.name });
      if (ch.key === 'general') slab(g, 0.95, 0.5, 0.95, [0, 0.25, 0], { pal: 'blue', name: ch.name });
      const home = V(X + 3.8 + 2.5 * j, 0, 0.6);
      g.position.copy(home);
      return { g, home, ch };
    });
    let at = { k: 0, u: 0 };
    labels.push(...cands.map(({ home, ch }) => mark(ch.name.toLowerCase(), () => home.clone().add(V(0, -0.5, 1.4)), 'tick')),
      live(() => V(X + 3, 7.2, 0), () => `‘${M.CHOICES[at.k].text}’`, 'board'),
      live(() => at.u > 0.4 && at.u < 0.85 ? V(X + 3, 6.4, 0) : null, () => M.CHOICES[at.k].name.toLowerCase(), 'mark'));
    ups.push(s => {
      at = M.turn(s, 'choose', M.CHOICES.length);
      const p = M.chooseU(at.u), ch = M.CHOICES[at.k];
      cands.forEach(({ g, home }, j) => {
        const go = j === at.k ? p.go * (1 - p.ret) : 0, tx = gx + (1 - ch.reach) * 3.2;
        g.position.set(lerp(home.x, tx, go), 0.9 * Math.sin(Math.PI * go), lerp(home.z, 0, go));
      });
      // the claim leans toward the gap; a block that fits lifts it level, until the block goes back
      const lift = ch.rise * p.lift * (1 - p.ret);
      c.rotation.z = -0.1 * (1 - lift); c.position.y = FOOT - 0.32 * (1 - lift);
    });
  }

  // ---------- 3.C qualifying: an absolute claim overhangs its claims and droops; modifiers trim it to fit ----------
  {
    const X = ST.qualify, xs = [-3, 3];
    const qp = asm('qpillars', root, { title: "El respaldo", sub: "lo que la evidencia puede sostener" });
    ground(qp, X, 18);
    xs.forEach((x, j) => { claim(qp, [X + x, FOOT, 0], { name: `Afirmación ${j + 1}` }); evidence(qp, M.ARCH[j][0], [X + x - 0.7, 0, 0]); evidence(qp, M.ARCH[j][1], [X + x + 0.7, 0, 0]); });
    const qs = asm('qslab', root, { title: "La afirmación matizada", sub: "no mayor que su respaldo" });
    slab(qs, 8.4, SLAB, 2.2, [X, TOP + SLAB / 2, 0], { name: "La afirmación matizada" });
    const ov = asm('overreach', root, { title: "El exceso", sub: "“all”, “always”, “never”: más de lo que la evidencia sostiene" });
    const ends = [-1, 1].map(sd => { const g = group(ov, [X + sd * 4.2, TOP + SLAB, 0]); slab(g, 3.6, SLAB, 2.2, [sd * 1.8, -SLAB / 2, 0], { pal: 'red', name: "El exceso" }); return { g, sd }; });
    let p = M.qualU(0);
    labels.push(live(() => V(X, TOP + 2.0, 0), () => p.trim < 0.5 || p.back > 0.5 ? `‘${M.QUALIFY.absolute}’` : `‘${M.QUALIFY.qualified}’`, 'board'),
      live(() => p.trim < 0.5 && p.back < 0.5 ? V(X + 6, TOP + 1.2, 0) : null, () => 'overreach', "vec red"));
    ups.push(s => {
      p = M.qualU(M.U(s, 'qualify'));
      const gone = p.trim * (1 - p.back), droop = p.droop * (1 - p.back);
      ends.forEach(({ g, sd }) => { g.rotation.z = -sd * 0.22 * droop * (1 - gone); g.scale.set(Math.max(1 - gone, 1e-3), 1, 1); g.visible = gone < 0.99; });
    });
  }

  // ---------- 3.C counterargument, concession, rebuttal: a push, a piece given up, a brace ----------
  {
    const X = ST.counter, xs = [-3, 3];
    const cs = asm('cstruct', root, { title: "Tu argumento", sub: "dos afirmaciones bajo una tesis" });
    ground(cs, X - 2, 22);
    const tilt = group(cs, [X + 4.5, 0, 0]);   // it leans about the far corner of its footing
    xs.forEach((x, j) => { claim(tilt, [x - 4.5, FOOT, 0], { name: `Afirmación ${j + 1}` }); evidence(tilt, M.ARCH[j][0], [x - 4.5 - 0.7, 0, 0], { name: "Evidencia" }); evidence(tilt, M.ARCH[j][1], [x - 4.5 + 0.7, 0, 0], { name: "Evidencia" }); });
    slab(tilt, 8.4, SLAB, 2.2, [-4.5, TOP + SLAB / 2, 0], { name: "La tesis" });
    const cn = asm('concede', root, { title: "Una concesión", sub: "admitir lo que es verdad en el otro lado" });
    const piece = group(tilt, [-4.5 - 5.2, TOP, 0]);
    slab(piece, 1.9, SLAB, 2.2, [0, SLAB / 2, 0], { pal: 'board', name: "Una concesión" });
    cn.add(piece); piece.position.set(X - 5.2, TOP, 0);
    const pu = asm('push', root, { title: "Un contraargumento", sub: "la postura opuesta, presionando" });
    const push = arrow(pu, 'red', { r: 0.14, head: 0.8, headR: 0.36, name: "Un contraargumento" });
    const br = asm('brace', root, { title: "Una rebatida", sub: "evidencia y razonamiento que resisten frente a ella" });
    const brace = part(br, cyl(0.16, 1, 16), { pal: 'blue', name: "Una rebatida" }); brace.userData.home = null;
    let u = 0, p = M.counterU(0);
    labels.push(live(() => p.push > 0.3 && p.off < 0.7 ? V(X - 9.6, TOP + 1.6, 0) : null, () => 'counterargument', "vec red"),
      live(() => p.concede > 0.6 && p.back < 0.5 ? piece.position.clone().add(V(0, 1.0, 1.3)) : null, () => 'concession', 'mark'),
      live(() => p.brace > 0.6 && p.back < 0.5 ? V(X - 6.4, 2.2, 0.6) : null, () => 'rebuttal', "vec blue"));
    ups.push(s => {
      u = M.U(s, 'counter'); p = M.counterU(u);
      const lean = p.tilt * (1 - p.right), con = p.concede * (1 - p.back), bra = p.brace * (1 - p.back), on = p.push * (1 - p.off);
      tilt.rotation.z = -0.05 * lean;
      // the conceded piece leaves the thesis's end and is set down on the ground beside it
      T1.set(-4.5 - 5.2, TOP, 0).applyAxisAngle(V(0, 0, 1), tilt.rotation.z).add(tilt.position);
      piece.position.set(lerp(T1.x, X - 10.4, con), lerp(T1.y, 0, con) + 2.2 * Math.sin(Math.PI * con), lerp(0, 1.6, con));
      piece.rotation.z = tilt.rotation.z * (1 - con);
      setArrow(push, V(X - 9.8 + 0.3 * lean, TOP + 0.3, 0), V(3.4, 0, 0), on);
      const A = V(X - 8.6, 0, 0), B = V(X - 4.4, TOP - 0.02, 0), h = Math.max(bra, 1e-3);
      brace.visible = bra > 0.01; brace.position.copy(A).lerp(B, h / 2); brace.scale.set(1, A.distanceTo(B) * h, 1);
      brace.quaternion.setFromUnitVectors(V(0, 1, 0), T2.subVectors(B, A).normalize());
    });
  }

  // ---------- 3.C new evidence arrives: it supports, complements or contradicts, and the thesis is revised ----------
  {
    const X = ST.revise, xs = [-3, 3];
    const rt = asm('rthesis', root, { title: "La tesis", sub: "revisada cuando la evidencia lo exige" });
    ground(rt, X + 1, 18, 8);
    xs.forEach((x, j) => { claim(rt, [X + x, FOOT, 0], { name: `Afirmación ${j + 1}` }); evidence(rt, M.ARCH[j][0], [X + x - 0.7, 0, 0]); evidence(rt, M.ARCH[j][1], [X + x + 0.7, 0, 0]); });
    slab(rt, 8.4, SLAB, 2.2, [X, TOP + SLAB / 2, 0], { name: "La tesis" });
    // the part of the claim the new evidence undercuts: the thesis reaches past its support, over the red block
    const ov = asm('rcut', root, { title: "Lo que la tesis pretendía demasiado", sub: "“every high school”" });
    const end = group(ov, [X + 4.2, TOP + SLAB, 0]);
    slab(end, 2.8, SLAB, 2.2, [1.4, -SLAB / 2, 0], { pal: 'red', name: "Lo que la tesis pretendía demasiado" });
    const nb = M.NEWEV.map((e, j) => {
      const a = asm(`r${e.key}`, root, { title: `Evidencia que ${e.name.toLowerCase()}`, sub: e.text });
      return evidence(a, j === 2 ? 'testimony' : j ? 'detail' : 'statistic', [0, 0, 0], { pal: j === 2 ? 'red' : 'blue', name: `Evidencia que ${e.name.toLowerCase()}` });
    });
    const dest = [V(X - 3, 0, 1.4), V(X + 3, 0, 1.4), V(X + 5.6, 0, 0)], from = [V(X - 3, 0, -5), V(X + 3, 0, -5), V(X + 5.6, 0, -5)];
    let p = M.reviseU(0);
    labels.push(...M.NEWEV.map((e, j) => live(() => [p.a, p.b, p.c][j] > 0.8 && p.back < 0.5 ? nb[j].position.clone().add(V(0, -0.55, 1.2)) : null, () => e.name.toLowerCase(), j === 2 ? "vec red" : 'tick')),
      live(() => V(X + 1, TOP + 2.2, 0), () => p.fix > 0.5 && p.back < 0.5 ? `‘${M.REVISED.after}’` : `‘${M.REVISED.before}’`, 'board'));
    ups.push(s => {
      p = M.reviseU(M.U(s, 'revise'));
      const f = [p.a, p.b, p.c].map(v => v * (1 - p.back));
      nb.forEach((g, j) => { g.position.lerpVectors(from[j], dest[j], f[j]); g.scale.setScalar(Math.max(smooth(0, 0.3, f[j]), 1e-3)); g.visible = f[j] > 0.01; });
      // the contradicting evidence comes in under the overreach and does not hold it: it droops; revising trims it off
      const fix = p.fix * (1 - p.back);
      end.rotation.z = -0.25 * p.tilt * (1 - p.back); end.scale.set(Math.max(1 - fix, 1e-3), 1, 1); end.visible = fix < 0.99;
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
