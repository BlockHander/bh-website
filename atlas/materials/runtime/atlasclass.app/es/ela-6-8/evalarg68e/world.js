// The figure: one scene per idea, spread along +x, the camera flying between them page by page. An argument is a
// building: the claim a slab, the reasons pillars, the evidence blocks under them. Colour code: red is what the page
// is about (the claim, a fact that can be checked, the side the biased writer keeps, the fallacy being tested); blue
// the second thing (the evidence, opinions, the side left out). Every moving thing runs on loops whose periods divide
// the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, V } from '../engine/parts.js';
import { slab, mover, mark, live, arcAt, smooth, red, blue, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { build: 0, relevant: 30, factop: 60, bias: 90, fallacy: 120 };
const short = t => t.length > 34 ? `${t.slice(0, 32).replace(/\s\S*$/, '')}…` : t;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 5.1: claim, reasons and evidence, built up; the reason with no evidence leans ----------
  {
    const X = ST.build, xs = i => X - 5 + 5 * i, base = -3.6, ph = 4.4;
    const eg = asm('evidence', root, { title: "Evidencia", sub: "hechos, datos y declaraciones de expertos" });
    M.REASONS.forEach((r, i) => { if (r.evidence) slab(eg, 3.4, 1.2, 1.6, [xs(i), base + 0.6, 0], { pal: 'blue', name: r.evidence }); });
    const rg = asm('reasons', root, { title: "Razones", sub: "por qué es verdadera la afirmación" });
    const pillars = M.REASONS.map((r, i) => { const m = part(rg, box(1.2, ph, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: r.reason }); m.userData.home = null; m.userData.i = i; return m; });
    const cg = asm('claim', root, { title: "La afirmación", sub: M.CLAIM });
    const top = mover(cg, 14, { pal: 'red', name: "La afirmación", h: 0.9, d: 2.4 });
    let b = M.buildU(0);
    labels.push(mark(ink(M.CLAIM), () => top.position.clone().add(V(0, 0, 1.4)), 'mark'),
      ...M.REASONS.map((r, i) => mark(r.reason, () => V(xs(i), base + 1.2 + ph / 2, 0.9), 'mark')),
      ...M.REASONS.map((r, i) => mark(r.evidence ? short(r.evidence) : red("sin evidencias"), () => V(xs(i), base - 0.4, 1.0), 'mark')));
    ups.push(s => {
      b = M.buildU(M.U(s, 'build'));
      pillars.forEach((m, i) => {
        const y0 = base + (M.REASONS[i].evidence ? 1.2 : 0), lean = M.REASONS[i].evidence ? 0 : 0.35 * b.lean * b.out;
        m.position.set(xs(i) + Math.sin(lean) * ph / 2, y0 + Math.cos(lean) * ph / 2, 0); m.rotation.z = -lean;
      });
      top.position.set(X, base + 1.2 + ph + 0.45, 0);
    });
  }

  // ---------- 5.2 relevant and sufficient: offered evidence either fits under the reason or falls away ----------
  {
    const X = ST.relevant, base = -3.6, gap = 4.8;
    const cg = asm('reason', root, { title: "La razón", sub: M.REASONS[0].reason });
    slab(cg, 8, 0.8, 2, [X, base + gap + 0.4, 0], { pal: 'red', name: M.REASONS[0].reason });
    slab(cg, 8, 0.2, 2, [X, base - 0.1, 0], { pal: 'base', tone: 'lo', name: "El fondo" });
    const og = asm('offered', root, { title: "Evidencia ofrecida", sub: "las pruebas relevantes se apilan; la irrelevante se cae" });
    const blocks = M.OFFERED.map(o => mover(og, 3, { pal: o.relevant ? 'blue' : 'paper', name: o.text, h: gap / 2 - 0.05, d: 1.6 }));
    let u = 0;
    labels.push(mark(ink(M.REASONS[0].reason), () => V(X, base + gap + 0.4, 1.2), 'mark'),
      ...M.OFFERED.map((o, i) => live(() => blocks[i].visible ? blocks[i].position.clone().add(V(0, 0, 1)) : null, () => ink(short(o.text)), 'mark')),
      live(() => V(X + 6.4, base + 2, 0), () => { const o = M.OFFERED[M.offerAt(u)]; return o.relevant ? "relevante: apoya la razón" : red("irrelevante: trata de otra cosa"); }, 'mark'),
      live(() => V(X + 6.4, base + 1.2, 0), () => M.filled(u) >= 1 ? "suficiente: el vacío está cubierto" : "todavía no es suficiente", 'mark'));
    ups.push(s => {
      u = M.U(s, 'relevant'); const out = 1 - smooth(0.92, 0.99, u);
      let k = 0;
      M.OFFERED.forEach((o, i) => {
        const t = M.offerU(u, i), m = blocks[i];
        m.visible = t > 0.01 && out > 0.02;
        if (o.relevant) { arcAt(V(X - 7, 4, 0), V(X, base + gap / 4 + k * gap / 2, 0), 1, 0, t, m.position); k++; }
        else { const fall = smooth(0.6, 1, t); arcAt(V(X - 7, 4, 0), V(X + 0.2, base + gap / 4 + gap / 2 + 0.3, 0), 1, 0, Math.min(t / 0.6, 1), m.position); m.position.x += 3.4 * fall; m.position.y -= 3 * fall * fall; m.rotation.z = -0.8 * fall; }
        m.scale.setScalar(Math.max(out, 0.01));
      });
    });
  }

  // ---------- 5.3 fact or opinion: each statement goes to the side it belongs on ----------
  {
    const X = ST.factop;
    const fg = asm('facts', root, { title: "Hechos", sub: "se puede comprobar y probar como verdadero o falso" });
    slab(fg, 6.6, 0.3, 2.2, [X - 4, -3.6, 0], { pal: 'red', name: "Hechos" });
    const og = asm('opinions', root, { title: "Opiniones", sub: "creencias y juicios: la gente puede no estar de acuerdo" });
    slab(og, 6.6, 0.3, 2.2, [X + 4, -3.6, 0], { pal: 'blue', name: "Opiniones" });
    const ig = asm('statements', root, { title: "Afirmaciones", sub: "de cartas sobre la hora de entrada" });
    const tiles = M.STATEMENTS.map(d => mover(ig, 6.2, { pal: 'paper', name: d.text, h: 0.55, d: 0.2 }));
    let u = 0;
    const dest = i => { const d = M.STATEMENTS[i], k = M.STATEMENTS.slice(0, i).filter(x => x.fact === d.fact).length; return V(X + (d.fact ? -4 : 4), -3.15 + 0.62 * k, 0); };
    labels.push(...M.STATEMENTS.map((d, i) => live(() => tiles[i].visible ? tiles[i].position.clone().add(V(0, 0, 0.3)) : null, () => ink(d.text), 'mark')),
      mark('fact', () => V(X - 4, -4.3, 1.2), 'mark'), mark('opinion', () => V(X + 4, -4.3, 1.2), 'mark'),
      live(() => V(X, 4.2, 0), () => M.STATEMENTS[M.sortAt(u)].fact ? red("un hecho: se puede comprobar") : blue("una opinión: un juicio"), 'mark'));
    ups.push(s => { u = M.U(s, 'factop'); M.STATEMENTS.forEach((d, i) => { const r = M.sortU(u, i); tiles[i].visible = r > 0.01; arcAt(V(X, 3.2, 0.4), dest(i), 1.2, 1, r, tiles[i].position); }); });
  }

  // ---------- 5.4 bias: a balance with both sides on it; the biased writer takes one side off ----------
  {
    const X = ST.bias, C = V(X, 0.6, 0), L = 5;
    const sg = asm('stand', root, { title: "La balanza", sub: "un argumento justo pesa ambos lados" });
    part(sg, new THREE.ConeGeometry(0.8, 2.4, 4), { pal: 'base', tone: 'mid', name: "El pivote", pos: [X, -0.7, 0] });
    const bg = asm('beam', root, { title: "El balancín", sub: "se inclina cuando se deja fuera un lado" });
    const beam = new THREE.Group(); beam.position.copy(C); bg.add(beam);
    part(beam, box(2 * L, 0.2, 0.6, 0.04), { pal: 'paper', tone: 'mid', name: "El balancín" });
    const kg = asm('kept', root, { title: "El lado que el escritor conserva", sub: M.FOR.join('; ') });
    const og = asm('omitted', root, { title: "El lado que se dejó fuera", sub: M.AGAINST.join('; ') });
    const kept = M.FOR.map((t, i) => { const m = mover(kg, 2.2, { pal: 'red', name: t, h: 0.9, d: 1.2 }); m.userData.k = i; return m; });
    const omit = M.AGAINST.map((t, i) => { const m = mover(og, 2.2, { pal: 'blue', name: t, h: 0.9, d: 1.2 }); m.userData.k = i; return m; });
    let o = 0;
    const T = V();
    labels.push(...M.FOR.map((t, i) => live(() => kept[i].position.clone().add(V(0, 0, 0.8)), () => ink(t), 'mark')),
      ...M.AGAINST.map((t, i) => live(() => o < 0.6 ? omit[i].position.clone().add(V(0, 0, 0.8)) : null, () => ink(t), 'mark')),
      live(() => V(X, 4.6, 0), () => o > 0.6 ? red("un lado quedó fuera: el argumento tiene sesgo") : "se pesaron los dos lados", 'mark'),
      ...M.LOADED.map((w, i) => live(() => o > 0.6 ? V(X, -2.6 - 0.7 * i, 0.6) : null, () => `“${w.plain}” → “${red(w.loaded)}”`, 'mark')));
    ups.push(s => {
      o = M.omitU(M.U(s, 'bias'));
      beam.rotation.z = M.TIP * o;   // the kept side (left) drops
      const pan = (sx, i) => { T.set(sx * (L - 1.4 - 2.3 * i), 0.55, 0).applyAxisAngle(V(0, 0, 1), beam.rotation.z).add(C); return T; };
      kept.forEach((m, i) => m.position.copy(pan(-1, i)));
      omit.forEach((m, i) => { m.position.copy(pan(1, i)); m.position.y += 3.5 * o; m.scale.setScalar(Math.max(1 - o, 0.01)); m.visible = o < 0.98; });
    });
  }

  // ---------- 5.5 fallacies: five pillars that look like support; each, tested, gives way ----------
  {
    const X = ST.fallacy, xs = i => X - 7.2 + 3.6 * i, base = -3.6, ph = 4.6;
    const cg = asm('fclaim', root, { title: "La afirmación", sub: M.CLAIM });
    slab(cg, 17, 0.9, 2.2, [X, base + ph + 0.45, 0], { pal: 'paper', name: "La afirmación" });
    slab(cg, 17, 0.2, 2.2, [X, base - 0.1, 0], { pal: 'base', tone: 'lo', name: "El fondo" });
    const fg = asm('fallacies', root, { title: "Falacias", sub: "razonamiento defectuoso que solo parece apoyar" });
    const pillars = M.FALLACIES.map(f => { const m = part(fg, box(1.4, 1, 1.4, 0.05), { pal: 'paper', tone: 'mid', name: f.name }); m.userData.home = null; return m; });
    const tg = asm('tested', root, { title: "La falacia que se está probando", sub: "no puede sostener la afirmación" });
    const hot = part(tg, box(1.5, 1, 1.5, 0.05), { pal: 'red', tone: 'hi', name: "La falacia que se está probando" }); hot.userData.home = null;
    let k = 0, c = 0;
    labels.push(...M.FALLACIES.map((f, i) => live(() => V(xs(i), base - 0.7, 1), () => i === k ? red(f.name) : f.name, 'mark')),
      live(() => V(X, base + ph + 1.6, 0), () => `“${M.FALLACIES[k].example}”`, 'mark'),
      live(() => c > 0.3 ? V(X, -4.9, 1) : null, () => `el defecto: ${M.FALLACIES[k].flaw}`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'fallacy'); k = M.fallAt(u); c = M.crumble(u);
      pillars.forEach((m, i) => { const h = ph; m.scale.set(1, h, 1); m.position.set(xs(i), base + h / 2, 0); m.visible = i !== k; });
      const h = ph * (1 - 0.55 * c); hot.scale.set(1, h, 1); hot.position.set(xs(k), base + h / 2, 0);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
