// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Words are paper tiles
// as wide as the words; clauses are blocks; a link joins a subject to its verb or a modifier to its word. Colour code:
// red is what the page is about (the independent clause, the sentence type shown, the verbal, the doer of the action,
// the modifier); blue the second thing (the dependent clause, the receiver of the action). Every moving thing runs
// on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { arrow, setArrow, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { tile, mover, mark, live, link, arcAt, smooth, lerp, red, blue, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { clause: 0, types: 30, verbals: 60, voice: 90, modifier: 120 };
const T1 = V(), T2 = V();
const wid = w => 0.32 * w.length + 0.7;
// x of each tile's centre, laid end to end from x0 with a gap
const row = (words, x0, gap = 0.25) => { let x = x0; return words.map(w => { const c = x + wid(w) / 2; x += wid(w) + gap; return c; }); };
const rowWidth = (words, gap = 0.25) => words.reduce((a, w) => a + wid(w) + gap, -gap);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 8.1: one sentence, split into its clauses; each subject joined to its verb ----------
  {
    const X = ST.clause, words = M.WORDS.map(x => x.w), x0 = X - rowWidth(words) / 2, xs = row(words, x0);
    const dg = asm('dependent', root, { title: "La cláusula dependiente", sub: M.CLAUSES[0].why });
    const ig = asm('independent', root, { title: "La cláusula independiente", sub: M.CLAUSES[1].why });
    const tiles = M.WORDS.map(x => mover(x.c ? ig : dg, wid(x.w), { pal: x.c ? 'red' : 'blue', name: `${x.w}${x.role ? ` (${x.role})` : ''}`, h: 1, d: 0.5 }));
    const lg = asm('pairs', root, { title: "Sujeto y verbo", sub: "toda cláusula tiene los dos" });
    const links = [0, 1].map(c => link(lg, `Sujeto y verbo: ${M.CLAUSES[c].name}`, { pal: 'ink', r: 0.05 }));
    let k = M.clauseU(0);
    const at = i => tiles[i].position;
    labels.push(...M.WORDS.map((x, i) => live(() => at(i).clone().add(V(0, 0, 0.4)), () => ink(x.w), 'mark')),
      ...M.WORDS.map((x, i) => live(() => x.role && k.join > 0.5 ? at(i).clone().add(V(0, -0.95, 0.3)) : null, () => x.role, 'mark')),
      live(() => k.split > 0.5 ? V(X - 4.4, 2.2, 0) : null, () => blue(M.CLAUSES[0].name), 'mark'), live(() => k.split > 0.5 ? V(X + 3, 2.2, 0) : null, () => red(M.CLAUSES[1].name), 'mark'),
      mark(`frases (sin par sujeto–verbo): ${M.PHRASES.map(p => `“${p}”`).join(', ')}`, () => V(X, -3.4, 0), 'mark'));
    ups.push(s => {
      k = M.clauseU(M.U(s, 'clause'));
      M.WORDS.forEach((x, i) => tiles[i].position.set(xs[i] + (x.c ? 0.8 : -0.8) * k.split, 0, 0));
      [0, 1].forEach(c => { const sI = M.WORDS.findIndex(x => x.c === c && x.role === 'subject'), vI = M.WORDS.findIndex(x => x.c === c && x.role === 'verb');
        links[c].set(at(sI).clone().add(V(0, 0.55, 0.2)), at(vI).clone().add(V(0, 0.55, 0.2)), 1.2, 0.4, k.join); });
    });
  }

  // ---------- 8.2 the four sentence types, built from clause blocks ----------
  {
    const X = ST.types, ys = i => 3.3 - 2.2 * i;
    const cg = asm('clauses', root, { title: "Bloques de cláusulas", sub: "alto: independiente; bajo: dependiente" });
    M.TYPES.forEach((t, i) => { let x = X - 3; t.parts.forEach(p => { const w = p === 'I' ? 2.8 : 2.2; tile(cg, w, [x + w / 2, ys(i) + (p === 'I' ? 0 : -0.25), 0], { pal: p === 'I' ? 'paper' : 'blue', name: p === 'I' ? "Cláusula independiente" : "Cláusula dependiente", h: p === 'I' ? 1.3 : 0.8, d: 0.8 }); x += w + 0.3; }); });
    const pg = asm('typeshown', root, { title: "El tipo que se muestra", sub: "se nombra por sus cláusulas" });
    const ptr = arrow(pg, 'red', { r: 0.08, head: 0.55, headR: 0.22, name: "Este tipo de oración" });
    let k = 0;
    labels.push(...M.TYPES.map((t, i) => live(() => V(X - 6.4, ys(i), 0.4), () => i === k ? red(t.name) : t.name, 'mark')),
      ...M.TYPES.map((t, i) => live(() => i === k ? V(X + 1, ys(i) - 1.0, 0.6) : null, () => `“${t.ex}”`, 'mark')));
    ups.push(s => {
      const u = M.U(s, 'types'); k = M.typeAt(u); const f = u * 4 - k, g = smooth(0.05, 0.25, f) * (1 - smooth(0.9, 0.99, f));
      setArrow(ptr, T1.set(X - 9.6, ys(k), 0.4), T2.set(1.4, 0, 0), g);
    });
  }

  // ---------- 8.3 verbals: a verb takes on three other jobs ----------
  {
    const X = ST.verbals, slots = [V(X - 6, -2.4, 0), V(X, -2.4, 0), V(X + 6, -2.4, 0)];
    const vg = asm('verb', root, { title: `El verbo “${M.VERB}”`, sub: "una palabra de acción" });
    tile(vg, wid(M.VERB) + 0.6, [X, 3, 0], { pal: 'paper', name: M.VERB, h: 1.2, d: 0.6 });
    const sg = asm('jobs', root, { title: "Tres trabajos", sub: M.VERBALS.map(v => `${v.name}: ${v.job}`).join('; ') });
    slots.forEach((p, i) => tile(sg, 5.2, [p.x, p.y - 0.9, 0], { pal: 'base', name: M.VERBALS[i].name, h: 0.3, d: 1.6 }));
    const bg = asm('verbal', root, { title: "El verbal", sub: "una forma del verbo que hace el trabajo de otra palabra" });
    const v = mover(bg, 3.2, { pal: 'red', name: "El verbal", h: 1.1, d: 0.6 });
    let k = 0, f = 0;
    labels.push(mark(ink(M.VERB), () => V(X, 3, 0.5), 'mark'), live(() => v.position.clone().add(V(0, 0, 0.5)), () => ink(f > 0.5 ? M.VERBALS[k].form : M.VERB), 'mark'),
      ...M.VERBALS.map((vb, i) => live(() => slots[i].clone().add(V(0, -1.7, 0.9)), () => `${i === k ? red(vb.name) : vb.name}: ${vb.job}`, 'mark')),
      ...M.VERBALS.map((vb, i) => live(() => i === k && f > 0.5 ? slots[i].clone().add(V(0, -2.4, 0.9)) : null, () => `“${vb.ex}”`, 'mark')));
    ups.push(s => {
      const u = M.U(s, 'verbals'); k = M.verbalAt(u); const p = u * 3 - k; f = smooth(0.1, 0.45, p) * (1 - smooth(0.82, 0.97, p));
      arcAt(V(X, 3, 0.4), slots[k].clone().add(V(0, 0, 0.4)), 0.8, 0.6, f, v.position);
    });
  }

  // ---------- 8.4 active and passive voice: the doer moves from the front to a "by" phrase ----------
  {
    const X = ST.voice, xa = row(M.ACTIVE, X - rowWidth(M.ACTIVE) / 2, 0.4), xp = row(M.PASSIVE, X - rowWidth(M.PASSIVE) / 2, 0.4);
    const dg = asm('doer', root, { title: "Quien hace la acción", sub: "quien realiza la acción" });
    const doer = mover(dg, wid(M.PASSIVE[2]), { pal: 'red', name: "Quien hace la acción: el perro", h: 1.1, d: 0.6 });
    const rg = asm('receiver', root, { title: "El receptor", sub: "aquello a lo que se le hace la acción" });
    const recv = mover(rg, wid(M.ACTIVE[2]), { pal: 'blue', name: "Quien recibe la acción: la pelota", h: 1.1, d: 0.6 });
    const vg = asm('verbpart', root, { title: "El verbo", sub: "la voz pasiva añade una forma de “be”" });
    const verb = mover(vg, wid(M.PASSIVE[1]), { pal: 'paper', name: "El verbo", h: 1.1, d: 0.6 });
    let p = 0;
    labels.push(live(() => doer.position.clone().add(V(0, 0, 0.5)), () => ink(p > 0.5 ? M.PASSIVE[2] : M.ACTIVE[0]), 'mark'),
      live(() => recv.position.clone().add(V(0, 0, 0.5)), () => ink(p > 0.5 ? M.PASSIVE[0] : M.ACTIVE[2]), 'mark'),
      live(() => verb.position.clone().add(V(0, 0, 0.5)), () => ink(p > 0.5 ? M.PASSIVE[1] : M.ACTIVE[1]), 'mark'),
      live(() => V(X, 2.4, 0), () => p > 0.5 ? "voz pasiva: va primero quien recibe la acción" : "voz activa: va primero quien hace la acción", 'mark'));
    ups.push(s => {
      p = M.voiceU(M.U(s, 'voice'));
      arcAt(V(xa[0], 0, 0), V(xp[2], 0, 0), 0, 2.2, p, doer.position);
      arcAt(V(xa[2], 0, 0), V(xp[0], 0, 0), 0, -1.6, p, recv.position);
      verb.position.set(lerp(xa[1], xp[1], p), 0, 0); verb.scale.x = lerp(wid(M.ACTIVE[1]), wid(M.PASSIVE[1]), p) / wid(M.PASSIVE[1]);
    });
  }

  // ---------- 8.5 a misplaced modifier, moved next to the word it describes ----------
  {
    const X = ST.modifier, xw = row(M.WRONG, X - rowWidth(M.WRONG) / 2, 0.4), xr = row(M.RIGHT, X - rowWidth(M.RIGHT) / 2, 0.4);
    const sg = asm('words', root, { title: "La oración", sub: "I saw a deer." });
    const words = ['I', 'saw', "a deer"].map(w => mover(sg, wid(w), { pal: 'paper', name: w, h: 1.1, d: 0.6 }));
    const mg = asm('modifier', root, { title: "El modificador", sub: "“driving to school”: debe ir junto a quien iba manejando" });
    const mod = mover(mg, wid(M.RIGHT[0]), { pal: 'red', name: "driving to school", h: 1.1, d: 0.6 });
    const lg = asm('target', root, { title: "Lo que describe", sub: "la palabra a la que está unido el modificador" });
    const tie = rod(lg, { pal: 'ink', r: 0.06, name: "Lo que describe el modificador" });
    let p = 0;
    labels.push(...words.map((m, i) => live(() => m.position.clone().add(V(0, 0, 0.5)), () => ink(i === 2 && p > 0.5 ? "a deer." : ['I', 'saw', "a deer"][i]), 'mark')),
      live(() => mod.position.clone().add(V(0, 0, 0.5)), () => ink(p > 0.5 ? M.RIGHT[0] : M.WRONG[3]), 'mark'),
      live(() => V(X, 2.6, 0), () => p > 0.5 ? "corregida: I was driving" : red("mal colocado: suena como si el venado fuera manejando"), 'mark'));
    ups.push(s => {
      p = M.fixU(M.U(s, 'modifier'));
      [0, 1, 2].forEach(i => words[i].position.set(lerp(xw[i], xr[i + 1], p), 0, 0));
      arcAt(V(xw[3], 0, 0), V(xr[0], 0, 0), 2, 1.2, p, mod.position);
      const target = p > 0.5 ? words[0] : words[2];
      setRod(tie, mod.position.clone().add(V(0, -0.7, 0)), target.position.clone().add(V(0, -0.7, 0)));
      tie.visible = Math.abs(p - 0.5) > 0.15;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
