// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A poem is a leaf whose
// bars are its real lines; a comparison is two solids with traits travelling between them. Colour code: red is what the
// page is about (the main subject and the traits that reach it, the lines that carry the metaphor, rhyming line ends,
// the word on the dial, the falling ball); blue is the second thing (the comparison subject, alliteration, the steps).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, arrow, setArrow, V } from '../engine/parts.js';
import { leaf, slab, swarm, mover, mark, live, link, arcAt, smooth, TOKEN, TAU, red, blue, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { compare: 0, hope: 30, sound: 60, tone: 90, form: 120 };
const T1 = V();
const leafOf = (parent, lines, o) => leaf(parent, lines.map(l => l.length), { lineName: i => lines[i] ? `“${lines[i]}”` : "Cambio de estrofa", ...o });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 3.1: a simile and a metaphor, traits crossing from the comparison to the subject ----------
  {
    const X = ST.compare, rows = [3, -3], CX = X - 5, MX = X + 5;
    const cg = asm('comp', root, { title: "Los sujetos de la comparación", sub: "una rosa; un pájaro" });
    const mg = asm('main', root, { title: "Los sujetos principales", sub: "la persona amada; la esperanza" });
    rows.forEach((y, r) => { slab(cg, 3.6, 1.8, 1.8, [CX, y, 0], { pal: 'blue', name: M.COMPARE[r].comp }); slab(mg, 3.6, 1.8, 1.8, [MX, y, 0], { pal: 'red', name: M.COMPARE[r].main }); });
    const tg = asm('traits', root, { title: "Rasgos", sub: "lo que pasa de la comparación" });
    const n = Math.max(...M.COMPARE.map(c => c.traits.length));
    const tok = swarm(tg, TOKEN, 2 * n, { pal: 'red', tone: 'hi', name: "Un rasgo que pasa", o: [X, 0, 0], r: 8 });
    const P = M.COMPARE.map(c => c.traits.map(() => V()));
    let u = 0;
    labels.push(...M.COMPARE.flatMap((c, r) => [mark(c.comp, () => V(CX, rows[r] - 1.4, 1), "vec blue"), mark(c.main, () => V(MX, rows[r] - 1.4, 1), "vec red"),
      mark(`“${c.word}”: ${c.kind}`, () => V(X, rows[r] + 1.9, 0), 'mark'),
      ...c.traits.map((t, k) => live(() => M.traitU(u, k) > 0.05 ? P[r][k].clone().add(V(0.3, 0, 0)) : null, () => M.traitU(u, k) > 0.97 ? red(t) : t, 'mark'))]));
    ups.push(s => {
      u = M.U(s, 'compare'); tok.begin();
      M.COMPARE.forEach((c, r) => c.traits.forEach((_, k) => {
        const t = M.traitU(u, k), y = rows[r] + 0.5 - 0.5 * k;
        arcAt(V(CX + 1.9, y, 1), V(MX - 1.9 - 0.2 * k, y, 1), 1.0, 0.8, t, P[r][k]);
        if (t > 0.01) tok.put(P[r][k].x, P[r][k].y, P[r][k].z, 1.4);
      }));
      tok.end();
    });
  }

  // ---------- 3.2 the extended metaphor: the bird runs through the whole poem ----------
  {
    const X = ST.hope;
    const tx = asm('hopeText', root, { title: "“Hope is the thing with feathers”", sub: "Dickinson, 1891: las dos primeras estrofas" });
    const lf = leafOf(tx, M.HOPE, { pos: [X - 3, -3, 0], width: 7, gap: 0.62 });
    const bg = asm('birdLines', root, { title: "La metáfora extendida", sub: "los versos que mantienen a la esperanza como un pájaro" });
    const tally = Array.from({ length: M.BIRD_LINES.length }, (_, i) => { const m = mover(bg, 0.55, { pal: 'red', name: "Un verso que mantiene al pájaro cantando", h: 0.55, d: 0.55 }); m.position.set(X + 5.4, -2.6 + 0.7 * i, 0); return m; });
    let k = 0;
    labels.push(...M.BIRD_LINES.map((li, i) => live(() => i < k ? lf.at(li).add(V(0.4, 0, 0)) : null, () => red(M.BIRD_WORDS[i]), 'board')),
      live(() => V(X + 5.4, -3.4, 0.6), () => `${k} de ${M.HOPE.filter(l => l).length} versos`, 'mark'));
    ups.push(s => {
      k = M.birdAt(M.U(s, 'hope'));
      M.HOPE.forEach((_, i) => lf.mark(i, M.BIRD_LINES.indexOf(i) > -1 && M.BIRD_LINES.indexOf(i) < k ? 'red' : 'paper'));
      tally.forEach((m, i) => { m.visible = i < k; });
    });
  }

  // ---------- 3.3 sound: rhyming line ends linked in couplets; alliteration marked ----------
  {
    const X = ST.sound;
    const tx = asm('frost', root, { title: "“Nothing Gold Can Stay”", sub: "Frost, 1923: ocho versos en cuatro pareados" });
    const lf = leafOf(tx, M.FROST, { pos: [X - 2, -3, 0], width: 6, gap: 0.8 });
    const rg = asm('rhymes', root, { title: "Rimas finales", sub: `esquema de rima ${M.SCHEME}` });
    const links = [0, 1, 2, 3].map(() => link(rg, "Una rima entre los finales de dos versos", { pal: 'red', r: 0.05 }));
    const ag = asm('allit', root, { title: "Aliteración", sub: "el mismo primer sonido, repetido en palabras cercanas" });
    M.ALLIT.forEach(a => slab(ag, 0.18, 0.5, 0.3, lf.at(a.line).add(V(2.4, 0, 0)).toArray(), { pal: 'blue', name: `sonidos ${a.sound}: ${a.words.join(', ')}` }));
    let p = 0;
    labels.push(...M.END.map((w, i) => live(() => lf.at(i).add(V(1.2, 0, 0)), () => i <= 2 * p + 1 ? red(M.SCHEME[i]) : M.SCHEME[i], 'board')),
      ...M.ALLIT.map(a => mark(blue(a.words.join(' · ')), () => lf.at(a.line).add(V(2.8, 0, 0)), 'board')));
    ups.push(s => {
      const u = M.U(s, 'sound'); p = M.pairAt(u);
      links.forEach((ln, k) => { const g = k < p ? 1 : k === p ? smooth(0, 0.8, (smooth(0.04, 0.86, u) * 3.999) - p) : 0; ln.set(lf.at(2 * k).add(V(0.7, 0, 0)), lf.at(2 * k + 1).add(V(0.7, 0, 0)), 0, 0.9, g * (1 - smooth(0.92, 0.99, u))); });
      M.END.forEach((_, i) => lf.mark(i, Math.floor(i / 2) === p ? 'red' : 'paper'));
    });
  }

  // ---------- 3.4 connotation: one sentence, the verb swapped, a dial reading the tone ----------
  {
    const X = ST.tone;
    const sg = asm('sentence', root, { title: "La oración", sub: `“${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}”` });
    slab(sg, 3, 1, 0.4, [X - 5.6, 2.6, 0], { pal: 'paper', name: M.TONE.frame[0] });
    slab(sg, 5.4, 1, 0.4, [X + 4.6, 2.6, 0], { pal: 'paper', name: M.TONE.frame[1] });
    const wg = asm('word', root, { title: "El verbo", sub: "mismo significado, distinto sentimiento" });
    const word = mover(wg, 3.6, { pal: 'red', name: "El verbo", h: 1.1, d: 0.5 }); word.position.set(X - 0.9, 2.6, 0);
    const dg = asm('dial', root, { title: "El dial del tono", sub: "tranquilo ← neutral → amenazante" });
    const R = 3.6, C = V(X, -3.2, 0);
    const arc = new THREE.TorusGeometry(R, 0.08, 8, 80, Math.PI); part(dg, arc, { pal: 'base', tone: 'mid', name: "La escala", pos: C.toArray() });
    for (let k = -2; k <= 2; k++) { const a = Math.PI / 2 - k * Math.PI / 5; slab(dg, 0.12, 0.5, 0.12, [C.x + (R + 0.2) * Math.cos(a), C.y + (R + 0.2) * Math.sin(a), 0], { pal: 'dark', tone: 'lo', name: "Una marca en la escala" }); }
    const needle = arrow(dg, 'ink', { r: 0.07, head: 0.5, headR: 0.2, name: "La aguja" });
    let i = 0, d = 0;
    labels.push(live(() => V(X - 0.9, 2.6, 0.4), () => ink(M.TONE.words[i].w), 'mark'), mark(M.TONE.frame[0], () => V(X - 5.6, 2.6, 0.4), 'mark'), mark(M.TONE.frame[1], () => V(X + 4.6, 2.6, 0.4), 'mark'),
      mark('calm', () => C.clone().add(V(-R - 1.0, 0, 0)), 'mark'), mark('threatening', () => C.clone().add(V(R + 1.4, 0, 0)), 'mark'), mark('neutral', () => C.clone().add(V(0, R + 0.9, 0)), 'mark'),
      live(() => C.clone().add(V(0, -0.8, 0.4)), () => M.TONE.words[i].feel, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'tone'); i = M.toneAt(u); d = M.dialAt(u);
      const a = Math.PI / 2 - d * Math.PI / 2;
      setArrow(needle, C, T1.set(Math.cos(a), Math.sin(a), 0).multiplyScalar(R - 0.4));
      word.scale.set(0.8 + 0.25 * M.TONE.words[i].w.length / 9, 1, 1);
    });
  }

  // ---------- 3.5 form: four couplets as four steps down; something golden falls a step with each ----------
  {
    const X = ST.form, w = 3.4, h = 1.6, top = 3.4, sx = i => X - 5.4 + w * i, sy = i => top - h * i;
    const sg = asm('steps', root, { title: "Cuatro pareados", sub: "cada uno, un escalón hacia abajo desde algo dorado" });
    M.STEPS.forEach((st, i) => slab(sg, w - 0.1, 0.5, 2.4, [sx(i), sy(i), 0], { pal: 'blue', name: `Versos ${st.lines[0] + 1}–${st.lines[1] + 1}: ${st.fall}` }));
    const bg = asm('gold', root, { title: "Lo dorado", sub: "verde, hoja, Edén, amanecer: cada uno pierde su dorado" });
    const ball = part(bg, new THREE.SphereGeometry(0.45, 28, 18), { pal: 'red', tone: 'hi', name: "Algo dorado" }); ball.userData.home = null;
    let p = 0;
    labels.push(...M.STEPS.map((st, i) => mark(`${M.FROST[st.lines[0]]}<br>${M.FROST[st.lines[1]]}`, () => V(sx(i), sy(i) - 0.9, 1.4), 'mark')));
    ups.push(s => {
      p = M.stepAt(M.U(s, 'form'));
      const i = Math.min(3, Math.floor(p)), f = p - i, roll = smooth(0, 0.6, f), drop = smooth(0.6, 1, f);
      // the ball rolls across a step, then drops onto the next (off the last step, it rests at the foot)
      const x = sx(i) - w / 2 + 0.5 + (w - 0.5) * roll, y = sy(i) + 0.7 - (i < 3 ? h : 1.6) * drop * drop;
      const u = M.U(s, 'form'), g = smooth(0, 0.04, u) * (1 - smooth(0.9, 0.98, u));   // in at the top, out at the foot
      ball.position.set(x + 0.4 * drop, y, 0); ball.rotation.z = -TAU * (x - X) / (2 * Math.PI * 0.45); ball.scale.setScalar(Math.max(g, 0.01));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
