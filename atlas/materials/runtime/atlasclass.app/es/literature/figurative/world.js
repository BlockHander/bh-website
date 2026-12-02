// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A passage is a leaf
// whose bars are its real lines; a comparison is two solids with traits travelling between them. Colour code: red is
// what the page is about (the main subject and the traits that carry to it, the figurative reading, the marked words,
// the symbol and its meanings, the motif); blue the second thing (the comparison subject and the traits that stay with
// it, context lines, a second reading or sound, the sources an allusion opens onto). Grey is the plain, literal fact.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, V } from '../engine/parts.js';
import { leaf, pawn, swarm, slab, block, place, fader, setFade, arcAt, lerp, mark, live, TOKEN } from '../text.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { meta: 0, lit: 30, conn: 60, fork: 90, echo: 120, senses: 150, pattern: 180, ctx: 210, scale: 240, pers: 270, chain: 300, allu: 330, sym: 360, motif: 390, s73: 420 };

const TAU = 2 * Math.PI, { smooth } = M;
const T1 = V(), T2 = V(), T3 = V();
const red = t => `<span style="color: var(--red)">${t}</span>`;
// a passage as a leaf: bars as long as its lines, '' a stanza break; each bar is named by its own words
const leafOf = (parent, lines, o = {}) => leaf(parent, lines.map(l => l.length), { lineName: i => `“${lines[i]}”`, ...o });
// a travelling link: a tube along an arc with an arrowhead at its tip
function courier(parent, name, { r = 0.05, n = 40, pal = 'red' } = {}) {
  const geo = liveTube(n, r, 8), trail = part(parent, geo, { pal, tone: 'hi', name }); trail.userData.home = null;
  const head = arrow(parent, pal, { r: r * 0.9, head: 0.42, headR: 0.18, name });
  const pts = Array.from({ length: n + 1 }, () => V());
  return {
    set(A, B, h, fz, u, show = 1) {
      trail.visible = show > 0.01 && u > 0.01;
      if (!trail.visible) { head.visible = false; return; }
      for (let i = 0; i <= n; i++) arcAt(A, B, h, fz, u * i / n, pts[i]);
      geo.update(pts);
      arcAt(A, B, h, fz, Math.max(u - 0.03, 0), T1); arcAt(A, B, h, fz, u, T2);
      setArrow(head, T2, T3.subVectors(T2, T1).normalize().multiplyScalar(0.42));
    },
  };
}
// a fading pawn (body and head), for a figure that takes on a human shape or a hard shell
const BODY = new THREE.CylinderGeometry(0.1, 0.17, 0.44, 14), HEAD = new THREE.SphereGeometry(0.13, 16, 12);
function ghost(parent, pal, name, pos, s) {
  const b = part(parent, BODY, { pal, tone: 'lo', name, pos: [pos[0], pos[1] + 0.22 * s, pos[2]], mat: fader(pal, 0) });
  const h = part(parent, HEAD, { pal, tone: 'lo', name, pos: [pos[0], pos[1] + 0.56 * s, pos[2]], mat: fader(pal, 0) });
  b.scale.setScalar(s); h.scale.setScalar(s);
  return o => { setFade(b, o); setFade(h, o); };
}
const TORUS = R => new THREE.TorusGeometry(R, 0.06, 8, 120);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener, 6.A, 6.B: a comparison; each trait leaves the comparison subject, and carries over or stays ----------
  {
    const X = ST.meta, n = M.TRAIT_MAX, CX = X - 5.5, MX = X + 5.5;
    const cs = asm('comp', root, { title: "El tema de comparación", sub: "aquello con lo que se compara el tema principal" });
    slab(cs, 4.2, 2.2, 2.6, [CX, 1.1, 0], { pal: 'blue', name: "El tema de comparación" });
    const ms = asm('main', root, { title: "El tema principal", sub: "aquello de lo que trata la comparación" });
    slab(ms, 4.2, 2.2, 2.6, [MX, 1.1, 0], { pal: 'red', name: "El tema principal" });
    slab(ms, 15.8, 0.16, 4.2, [X, -0.08, 0], { pal: 'base', tone: 'faint', name: "La comparación" });
    const tr = asm('traits', root, { title: "Rasgos", sub: "lo que la comparación podría transferir" });
    const goT = swarm(tr, TOKEN, n, { pal: 'red', tone: 'hi', name: "Un rasgo que se transfiere", o: [X, 4, 0], r: 10 });
    const stT = swarm(tr, TOKEN, n, { pal: 'blue', tone: 'hi', name: "Un rasgo que se queda", o: [X, 4, 0], r: 10 });
    const yAt = k => 6.4 - 0.62 * k, home = i => V(CX - 1.6, yAt(i), 0.9), dest = k => V(MX - 1.6, yAt(k), 0.9), mid = i => V(X - 0.4, yAt(i) + 0.3, 1.2);
    const P = Array.from({ length: n }, () => V()), T = new Array(n).fill(0);
    let set = M.META.s18, out = 1, sim = 0;
    for (let i = 0; i < n; i++) labels.push(live(() => i < set.traits.length && out > 0.05 ? P[i].clone().add(V(0.32, 0, 0)) : null,
      () => { const [w, go] = set.traits[i] || ['', 0]; return go && T[i] > 0.97 ? red(w) : w; }, 'board'));
    labels.push(live(() => V(CX, 1.1, 1.5), () => set.comp, "vec blue"), live(() => V(MX, 1.1, 1.5), () => set.main, "vec red"),
      mark("tema de comparación", () => V(CX, -0.55, 2.4)), mark("tema principal", () => V(MX, -0.55, 2.4)),
      live(() => V(X, 1.1, 0.6), () => sim > 0.5 ? "“like”: un símil" : "“compared to”: una metáfora", "vec grey"));
    ups.push((s, look) => {
      const u = M.U(s, 'meta'); sim = look.sim || 0; set = sim > 0.5 ? M.META.burns : M.META.s18; out = 1 - M.traitOut(u);
      let k = 0; goT.begin(); stT.begin();
      set.traits.forEach(([, go], i) => {
        const t = M.traitU(u, i); T[i] = t;
        if (go) { arcAt(home(i), dest(k++), 1.4, 1.2, t, P[i]); (t > 0.02 ? goT : stT).put(P[i].x, P[i].y, P[i].z, out); }
        else { arcAt(home(i), mid(i), 0.9, 0.8, Math.sin(Math.PI * t), P[i]); stT.put(P[i].x, P[i].y, P[i].z, out); }
      });
      goT.end(); stT.end();
    });
  }

  // ---------- 5.A literal or figurative: each line of context swings the reading ----------
  {
    const X = ST.lit;
    const tx = asm('hopeText', root, { title: "“Hope is the thing with feathers”", sub: "Dickinson, 1891: las dos primeras estrofas" });
    const lf = leafOf(tx, M.HOPE, { pos: [X - 6.5, 0, 0], width: 5.6, gap: 0.46 });
    const lt = asm('literal', root, { title: "La lectura literal", sub: "las palabras tomadas a primera vista" });
    slab(lt, 3.6, 1.2, 1.4, [X + 5, 4.4, 0], { pal: 'base', name: "Literal: un pájaro" });
    const fg = asm('figurative', root, { title: "La lectura figurada", sub: "las palabras que representan otra cosa" });
    slab(fg, 3.6, 1.2, 1.4, [X + 5, 1.4, 0], { pal: 'red', name: "Figurado: la esperanza" });
    const ptr = arrow(fg, 'ink', { r: 0.05, head: 0.4, headR: 0.17, name: "La lectura" });
    let p = M.litU(0);
    labels.push(mark(`literal: ${M.LIT.literal}`, () => V(X + 5, 5.4, 0.8)), mark(`figurative: ${M.LIT.figurative}`, () => V(X + 5, 0.4, 0.8)),
      ...M.LIT.cues.map((li, i) => live(() => p.cue[i] > 0.4 ? V(X - 9.4, lf.at(li).y, 0.2) : null, () => `“${M.HOPE[li].replace(/^(That|And) /, '').replace(/,$/, '')}”`, 'tick')));
    ups.push(s => {
      const u = M.U(s, 'lit'); p = M.litU(u);
      lf.mark(M.LIT.line, p.mark > 0.5 ? 'red' : 'paper');
      M.LIT.cues.forEach((li, i) => lf.mark(li, p.cue[i] > 0.4 ? 'blue' : 'paper'));
      const A = lf.at(M.LIT.line), B = T1.set(X + 3.1, lerp(4.4, 1.4, p.swing), 0.2);
      setArrow(ptr, A, T2.subVectors(B, A), p.mark);
    });
  }

  // ---------- 5.A one word, many meanings: the denotation at the core, connotations in rings ----------
  {
    const X = ST.conn, C = V(X + 2.5, 0, 0), R = [2.6, 3.5, 4.4, 5.3];
    const tx = asm('londonText', root, { title: "“London”", sub: "Blake, 1794: la primera estrofa" });
    const lf = leafOf(tx, M.LONDON.slice(0, 4), { pos: [X - 8.5, 0, 0], width: 5.4, gap: 0.5 });
    M.CONN.lines.forEach(i => lf.mark(i, 'red'));
    const wd = asm('word', root, { title: "“chartered”", sub: "su denotación: se le concedió una carta, derechos otorgados por ley" });
    slab(wd, 3.2, 0.8, 1.2, [C.x, 0.6, 0], { pal: 'red', name: "“chartered”" });
    part(wd, cyl(1.9, 0.12, 64), { pal: 'blue', tone: 'lo', name: "La denotación", pos: [C.x, 0.06, 0] });
    const rg = asm('rings', root, { title: "Connotaciones", sub: "las asociaciones que la palabra lleva en este poema" });
    const rings = R.map(r => { const m = part(rg, TORUS(r), { pal: 'red', tone: 'mid', name: "Una connotación", pos: [C.x, 0.12, 0], rot: [Math.PI / 2, 0, 0], mat: fader('red', 0) }); m.userData.home = null; return m; });
    let w = M.connU(0);
    labels.push(mark('“chartered”', () => V(C.x, 1.45, 0.6), "vec red"), mark(M.CONN.core, () => V(C.x, -0.4, 6.3)),
      ...M.CONN.rings.map((t, i) => live(() => w[i] > 0.4 ? V(C.x - 2.2, 2.6 + 0.7 * (3 - i), 0) : null, () => red(t), 'board')));
    ups.push(s => {
      w = M.connU(M.U(s, 'conn'));
      rings.forEach((m, i) => { setFade(m, 0.85 * w[i]); m.scale.setScalar(lerp(0.7, 1, w[i])); });
    });
  }

  // ---------- 5.B a referent: “it” has one antecedent; “My Faith” has two, and the story keeps both ----------
  {
    const X = ST.fork, WA = V(X + 5.5, 0.9, 1.6), WB = V(X + 5.5, 4.4, -0.6);
    const tx = asm('ygbText', root, { title: "“Young Goodman Brown”", sub: "Hawthorne, 1835: en el bosque" });
    const lf = leafOf(tx, M.YGB, { pos: [X - 7.5, 0, 0], width: 6.4, gap: 0.42 });
    const wf = asm('wife', root, { title: "Faith, su esposa", sub: "la mujer que dejó en casa" });
    pawn(wf, { pal: 'blue', name: "Faith, su esposa", pos: [WA.x, 0, WA.z], s: 2.4 });
    const bl = asm('belief', root, { title: "Su fe", sub: "su creencia en la bondad, en Dios" });
    slab(bl, 3.2, 1.1, 1.2, [WB.x, WB.y, WB.z], { pal: 'blue', name: "Faith: su creencia en el bien" });
    const rf = asm('refer', root, { title: "Referencia", sub: "una palabra que remite a lo que nombra" });
    const cI = courier(rf, "“it” → “something”"), cA = courier(rf, "“My Faith” → su esposa"), cB = courier(rf, "“My Faith” → su fe");
    let u = 0;
    labels.push(mark(M.FORK.a, () => V(WA.x, -0.5, WA.z + 0.6)), mark(M.FORK.b, () => V(WB.x, WB.y + 0.95, WB.z)),
      live(() => V(X - 7.5, 6.6, 0), () => M.forkStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'fork'); const p = M.forkU(u);
      lf.mark(M.FORK.it, p.it > 0.3 ? 'blue' : 'paper'); lf.mark(M.FORK.it - 1, p.it > 0.3 ? 'blue' : 'paper');
      lf.mark(M.FORK.line, u > 0.22 && u < 0.97 ? 'red' : 'paper');
      const A = lf.at(M.FORK.line);
      cI.set(lf.at(M.FORK.it), lf.at(M.FORK.it - 1), 0.5, 0.9, p.it, p.it);
      cA.set(A, T1.copy(WA).add(V(-0.7, 1.4, 0)), 1.2, 1.4, p.a, p.a);
      cB.set(A, T2.copy(WB).add(V(-1.7, 0, 0)), 1.6, 1.0, p.b, p.b);
    });
  }

  // ---------- 5.B repetition and alliteration: every “every”, every m-, counted off the lines ----------
  {
    const X = ST.echo, RX = X + 3.2, BX = X + 5.4;
    const tx = asm('londonLeaf', root, { title: "“London”", sub: "Blake, 1794: las dos primeras estrofas" });
    const lf = leafOf(tx, M.LONDON, { pos: [X - 6, 0, 0], width: 5.6, gap: 0.46 });
    const ev = asm('every', root, { title: "Repetición", sub: "“every”, una y otra vez" });
    slab(ev, 1.2, 0.2, 1.2, [RX, 0.1, 0], { pal: 'base', name: "Repetición: “every”" });
    const rT = swarm(ev, TOKEN, M.N_EVERY, { pal: 'red', tone: 'hi', name: "“every”", o: [X, 2, 0] });
    const mm = asm('mwords', root, { title: "Aliteración", sub: "el mismo sonido inicial en palabras cercanas: m-" });
    slab(mm, 1.2, 0.2, 1.2, [BX, 0.1, 0], { pal: 'base', name: "Aliteración: m-" });
    const bT = swarm(mm, TOKEN, M.N_M, { pal: 'blue', tone: 'hi', name: "Una palabra con m-", o: [X, 2, 0] });
    let p = M.echoU(0);
    const slot = (x, k) => V(x, 0.42 + 0.34 * k, 0);
    labels.push(live(() => slot(RX, M.N_EVERY).add(V(0, 0.4, 0)), () => red(`“every” × ${Math.min(p.every, M.N_EVERY)}`), 'mark'),
      live(() => slot(BX, M.N_M).add(V(0, 0.4, 0)), () => `m- × ${Math.min(p.m, M.N_M)}`, 'mark'));
    const fly = (sw, lines, k, f, x) => {
      sw.begin();
      for (let j = 0; j < Math.min(k, lines.length); j++) { const q = slot(x, j); sw.put(q.x, q.y, q.z, 1.4 * (1 - p.out)); }
      if (k < lines.length && f > 0) { arcAt(lf.at(lines[k]), slot(x, k), 1.2, 1.0, f, T1); sw.put(T1.x, T1.y, T1.z, 1.4 * smooth(0, 0.15, f)); }
      sw.end();
    };
    ups.push(s => {
      const u = M.U(s, 'echo'); p = M.echoU(u);
      const fe = smooth(0.04, 0.44, u) * (M.N_EVERY + 0.999), fm = smooth(0.5, 0.86, u) * (M.N_M + 0.999);
      M.LONDON.forEach((_, i) => lf.mark(i, p.out > 0.5 ? 'paper' : M.EVERY.slice(0, p.every).includes(i) && !(u > 0.5 && M.MWORDS.slice(0, p.m).includes(i)) ? 'red' : M.MWORDS.slice(0, p.m).includes(i) ? 'blue' : 'paper'));
      fly(rT, M.EVERY, p.every, fe - p.every, RX); fly(bT, M.MWORDS, p.m, u > 0.5 ? fm - p.m : 0, BX);
    });
  }

  // ---------- 5.D sensory imagery: each line of Owen’s sends its sense to a bin ----------
  {
    const X = ST.senses, PAL = { sight: 'dark', sound: 'blue', body: 'red' }, BXs = { sight: X + 1.6, sound: X + 3.9, body: X + 6.2 };
    const tx = asm('owenText', root, { title: "“Dulce et Decorum Est”", sub: "Owen, 1920: las dos primeras estrofas" });
    const lf = leafOf(tx, M.OWEN, { pos: [X - 7, 0, 0], width: 6.2, gap: 0.36 });
    const bn = asm('bins', root, { title: "Los sentidos", sub: "a qué sentido llega la imagen de cada verso" });
    const sw = {};
    M.SENSES.forEach(k => { slab(bn, 1.6, 0.2, 1.6, [BXs[k], 0.1, 0], { pal: 'base', name: `Imágenes de ${k === 'body' ? "tacto y cuerpo" : k}` }); sw[k] = swarm(bn, TOKEN, M.senseN(k), { pal: PAL[k], tone: 'hi', name: `Una imagen de ${k}`, o: [X, 2, 0] }); });
    const slot = (k, j) => V(BXs[k], 0.45 + 0.36 * j, 0);
    let f = 0;
    labels.push(...M.SENSES.map(k => mark(k === 'body' ? red("tacto, cuerpo") : k, () => V(BXs[k], -0.5, 1.2))),
      ...M.SENSES.map(k => live(() => slot(k, M.senseN(k)).add(V(0, 0.3, 0)), () => `${M.SENSE_LINES.slice(0, Math.floor(f)).filter(i => M.OWEN_SENSE[i] === k).length}`, 'tick')));
    ups.push(s => {
      const u = M.U(s, 'senses'), o = 1 - smooth(0.92, 1, u); f = M.sensesU(u);
      const k = Math.floor(f), t = f - k, n = { sight: 0, sound: 0, body: 0 };
      M.SENSES.forEach(c => sw[c].begin());
      M.SENSE_LINES.forEach((li, j) => {
        const c = M.OWEN_SENSE[li], q = slot(c, n[c]++);
        lf.mark(li, j < k && o > 0.5 ? PAL[c] : 'paper');
        if (j < k) sw[c].put(q.x, q.y, q.z, 1.5 * o);
        else if (j === k && t > 0) { arcAt(lf.at(li), q, 1.4, 1.0, t, T1); sw[c].put(T1.x, T1.y, T1.z, 1.5 * smooth(0, 0.15, t)); }
      });
      M.SENSES.forEach(c => sw[c].end());
    });
  }

  // ---------- 5.D imagery as a pattern: Keats’s images of plenty fill one vessel, and overflow it ----------
  {
    const X = ST.pattern, VX = X + 2.4, RIM = 1.15;
    const tx = asm('autumnText', root, { title: "“To Autumn”", sub: "Keats, 1820: la primera estrofa" });
    const lf = leafOf(tx, M.AUTUMN, { pos: [X - 7, 0, 0], width: 6.4, gap: 0.44 });
    const fl = asm('fullness', root, { title: "El patrón: la plenitud", sub: "nueve imágenes de madurez que llenan la estrofa hasta desbordar" });
    const ves = part(fl, cyl(1.25, RIM, 48), { pal: 'paper', tone: 'lo', name: "Una estrofa", pos: [VX, RIM / 2, 0], mat: fader('paper', 0.28) });
    ves.renderOrder = 2;
    const tk = swarm(fl, TOKEN, M.FULL.length, { pal: 'red', tone: 'hi', name: "Una imagen de abundancia", o: [X, 2, 0] });
    const slot = j => { const L = Math.floor(j / 3), a = TAU * (j % 3) / 3 + L * 0.9; return V(VX + 0.62 * Math.cos(a), 0.3 + 0.5 * L, 0.62 * Math.sin(a)); };
    let f = 0;
    labels.push(live(() => V(VX, 2.6, 0), () => red(`plenitud × ${Math.min(Math.floor(f), M.FULL.length)}`), 'mark'), mark("el borde", () => V(VX - 1.5, RIM, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'pattern'), o = 1 - smooth(0.92, 1, u); f = M.patternU(u);
      const k = Math.floor(f), t = f - k;
      tk.begin();
      M.FULL.forEach((li, j) => {
        lf.mark(li, j < k && o > 0.5 ? 'red' : 'paper');
        if (j < k) { const q = slot(j); tk.put(q.x, q.y, q.z, 2.1 * o); }
        else if (j === k && t > 0) { arcAt(lf.at(li), slot(j), 1.6, 1.0, t, T1); tk.put(T1.x, T1.y, T1.z, 2.1 * smooth(0, 0.15, t)); }
      });
      tk.end();
    });
  }

  // ---------- 6.B context decides: the lines around “crystal stair” let only some of its traits through ----------
  {
    const X = ST.ctx, SX = X - 0.6, GX = X + 3.2, LX = X + 6.8, n = M.CTX.traits.length;
    const tx = asm('hughesText', root, { title: "“Mother to Son”", sub: "Hughes, 1922: los primeros trece versos" });
    const lf = leafOf(tx, M.HUGHES, { pos: [X - 9.5, 0, 0], width: 5.6, gap: 0.42 });
    const st = asm('stair', root, { title: "Una escalera de cristal", sub: "el tema de comparación: una escalinata de vidrio" });
    for (let i = 0; i < 4; i++) slab(st, 0.7, 0.45 * (i + 1), 1.8, [SX - 1.05 + 0.7 * i, 0.225 * (i + 1), 0], { pal: 'blue', name: "Una escalera de cristal" });
    const gt = asm('gate', root, { title: "El contexto", sub: "tacks, splinters, boards torn up, no carpet" });
    slab(gt, 0.16, 4.2, 2.4, [GX, 2.1, 0], { pal: 'paper', tone: 'lo', name: "El contexto", opacity: 0.4 });
    const lv = asm('life', root, { title: "La vida para mí", sub: "el tema principal: lo que la escalera no es" });
    slab(lv, 2.2, 1.8, 1.8, [LX, 0.9, 0], { pal: 'red', name: "La vida para mí" });
    const ct = asm('ctraits', root, { title: "Los rasgos de la escalera", sub: "cuáles deja pasar el contexto" });
    const goT = swarm(ct, TOKEN, n, { pal: 'red', tone: 'hi', name: "Un rasgo que el contexto selecciona", o: [X, 3, 0] });
    const stT = swarm(ct, TOKEN, n, { pal: 'blue', tone: 'hi', name: "Un rasgo que el contexto deja fuera", o: [X, 3, 0] });
    const home = i => V(SX - 0.6, 5.6 - 0.62 * i, 0.9), dest = k => V(LX - 0.5, 3.0 + 0.62 * (1 - k), 0.9), gate = i => V(GX - 0.4, 5.6 - 0.62 * i, 0.9);
    const P = Array.from({ length: n }, () => V()), T = new Array(n).fill(0);
    let p = M.ctxU(0);
    labels.push(mark(red("la vida para mí"), () => V(LX, -0.5, 1.2)), mark("“ain’t been”", () => V(LX, 2.25, 1.2), "vec grey"), mark("a crystal stair", () => V(SX, -0.5, 1.2)),
      mark('context', () => V(GX, 4.6, 0)),
      ...M.CTX.traits.map(([w, go], i) => live(() => p.out < 0.95 ? P[i].clone().add(V(0.3, 0, 0)) : null, () => go && T[i] > 0.97 ? red(w) : w, 'board')));
    ups.push(s => {
      const u = M.U(s, 'ctx'); p = M.ctxU(u);
      M.CTX.lines.forEach((li, i) => lf.mark(li, p.lines[i] > 0.4 ? 'blue' : 'paper'));
      lf.mark(1, u > 0.02 && u < 0.95 ? 'red' : 'paper');
      let k = 0; goT.begin(); stT.begin();
      M.CTX.traits.forEach(([, go], i) => {
        const t = p.t[i]; T[i] = t;
        if (go) { arcAt(home(i), dest(k++), 1.2, 1.0, t, P[i]); (t > 0.02 ? goT : stT).put(P[i].x, P[i].y, P[i].z, 1 - p.out); }
        else { arcAt(home(i), gate(i), 0.8, 0.6, Math.sin(Math.PI * t), P[i]); stT.put(P[i].x, P[i].y, P[i].z, 1 - p.out); }
      });
      goT.end(); stT.end();
    });
  }

  // ---------- 5.B hyperbole and understatement: one trait made larger, or smaller, than the plain fact ----------
  {
    const X = ST.scale, H0 = 1.6;
    const pl = asm('plain', root, { title: "El hecho llano", sub: "el rasgo a su tamaño real" });
    slab(pl, 1.4, H0, 1.4, [X, H0 / 2, 0], { pal: 'dark', name: "El hecho llano" });
    slab(pl, 12, 0.14, 3, [X, -0.07, 0], { pal: 'base', tone: 'faint', name: "El hecho llano" });
    const hy = asm('hyper', root, { title: "Hipérbole", sub: "exageración: el rasgo vuelto más grande que la vida" });
    const up = block(hy, 'red', "Hipérbole"), g1 = part(hy, box(1.44, H0, 1.44, 0.03), { pal: 'paper', tone: 'faint', name: "Tamaño real", pos: [X - 3.6, H0 / 2, 0], mat: fader('paper', 0.3) });
    const un = asm('under', root, { title: "Atenuación", sub: "el rasgo vuelto más pequeño de lo que es" });
    const dn = block(un, 'blue', "Atenuación"), g2 = part(un, box(1.44, H0, 1.44, 0.03), { pal: 'paper', tone: 'faint', name: "Tamaño real", pos: [X + 3.6, H0 / 2, 0], mat: fader('paper', 0.3) });
    g1.renderOrder = g2.renderOrder = 2;
    let w = 0;
    labels.push(mark("el hecho llano", () => V(X, -0.5, 1.6)), mark(red('hyperbole'), () => V(X - 3.6, -0.5, 1.6)), mark('understatement', () => V(X + 3.6, -0.5, 1.6)),
      live(() => V(X - 3.6, lerp(H0, H0 * M.SCALE.up, w) + 0.5, 0), () => w > 0.3 ? "“Till a’ the seas gang dry”" : '', 'mark'),
      live(() => V(X + 3.6, H0 + 0.5, 0), () => w > 0.3 ? "“treads on the ground”" : '', 'mark'));
    ups.push(s => {
      w = M.scaleW(M.U(s, 'scale'));
      const hu = lerp(H0, H0 * M.SCALE.up, w), hd = lerp(H0, H0 * M.SCALE.down, w);
      place(up, X - 4.3, X - 2.9, 0, hu, -0.7, 0.7); place(dn, X + 2.9, X + 4.3, 0, hd, -0.7, 0.7);
    });
  }

  // ---------- 6.C personification: human traits land on Death; and its reverse, a stone shell on Scrooge ----------
  {
    const X = ST.pers, DX = X - 4.2, SX = X + 4.4;
    const dt = asm('death', root, { title: "Muerte", sub: "Dickinson, 1890: una idea no humana, con modos de persona" });
    slab(dt, 1.6, 2.0, 1.4, [DX, 1.0, 0], { pal: 'dark', name: "Muerte" });
    const man = ghost(dt, 'red', "La Muerte como caballero visitante", [DX, 0, 0], 6.2);
    const hm = asm('human', root, { title: "Cualidades humanas", sub: "amabilidad, paciencia, cortesía" });
    const dT = swarm(hm, TOKEN, M.DEATH.length, { pal: 'red', tone: 'hi', name: "Una cualidad humana", o: [X, 3, 0] });
    const sc = asm('scrooge', root, { title: "Scrooge", sub: "Dickens, 1843: una persona con cualidades de una piedra y de un molusco" });
    pawn(sc, { pal: 'blue', name: "Scrooge", pos: [SX, 0, 0], s: 5.4 });
    const shell = ghost(sc, 'dark', "Hard and sharp as flint", [SX, 0, 0], 5.8);
    const sT = swarm(sc, TOKEN, M.SCROOGE.length, { pal: 'dark', tone: 'hi', name: "Una cualidad no humana", o: [X, 3, 0] });
    const dFrom = i => V(DX - 2.2, 6.2 - 0.7 * i, 0.6), dTo = i => V(DX - 0.45 + 0.3 * i, 2.15, 0.4), sFrom = i => V(SX + 2.6, 6.0 - 0.8 * i, 0.6), sTo = i => V(SX - 0.25 + 0.5 * i, 3.6, 0.6);
    let p = M.persU(0);
    labels.push(...M.DEATH.map((w, i) => live(() => p.out < 0.9 && p.d[i] > 0.05 ? dFrom(i).add(V(-0.3, 0, 0)) : null, () => red(`“${w}”`), 'tick')),
      ...M.SCROOGE.map((w, i) => live(() => p.out < 0.9 && p.s[i] > 0.05 ? sFrom(i).add(V(0.3, 0, 0)) : null, () => `“${w}”`, 'board')),
      mark("Muerte", () => V(DX, -0.5, 1.2), "vec grey"), mark("Scrooge", () => V(SX, -0.5, 1.2), "vec blue"));
    ups.push(s => {
      p = M.persU(M.U(s, 'pers')); const o = 1 - p.out;
      dT.begin(); p.d.forEach((t, i) => { if (t > 0.01) { arcAt(dFrom(i), dTo(i), 0.8, 0.5, t, T1); dT.put(T1.x, T1.y, T1.z, 1.4 * o); } }); dT.end();
      sT.begin(); p.s.forEach((t, i) => { if (t > 0.01) { arcAt(sFrom(i), sTo(i), 0.8, 0.5, t, T1); sT.put(T1.x, T1.y, T1.z, 1.6 * o); } }); sT.end();
      man(0.32 * p.d.reduce((a, b) => a + b, 0) / M.DEATH.length * o);
      shell(0.42 * p.s.reduce((a, b) => a + b, 0) / M.SCROOGE.length * o);
    });
  }

  // ---------- 6.B the conceit: two souls as one compass; the fixed foot leans, the other draws the circle home ----------
  {
    const X = ST.chain, C = V(X + 4.2, 0.14, 0), LEG = 5.4, R = 3.5, N = 120;
    const tx = asm('donneText', root, { title: "“A Valediction: forbidding mourning”", sub: "Donne, 1633: el poema completo, nueve estrofas" });
    const lf = leafOf(tx, M.DONNE, { pos: [X - 8.6, 0, 0], width: 4.6, gap: 0.2 });
    const cp = asm('compass', root, { title: "El compás", sub: "dos patas unidas por arriba: dos almas que son una" });
    part(cp, cyl(R + 0.5, 0.12, 72), { pal: 'base', tone: 'lo', name: "La página en que se dibuja el círculo", pos: [C.x, 0.06, 0] });
    const fix = rod(cp, { r: 0.07, pal: 'red', name: "El pie fijo: su alma" }), mov = rod(cp, { r: 0.07, pal: 'blue', name: "El pie errante: el alma de él" });
    const hinge = part(cp, new THREE.SphereGeometry(0.16, 16, 12), { pal: 'ink', name: "La articulación: un solo amor" }); hinge.userData.home = null;
    const cr = asm('circle', root, { title: "La circunferencia", sub: "su viaje, hecho “just” por la firmeza de ella" });
    const geo = liveTube(N, 0.05, 6), ring = part(cr, geo, { pal: 'blue', tone: 'hi', name: "La circunferencia" }); ring.userData.home = null;
    const pts = Array.from({ length: N + 1 }, () => V()), P = V(), H = V();
    let u = 0;
    labels.push(live(() => V(X - 8.6, 10.6, 0), () => M.chainStep(u), 'board'),
      live(() => C.clone().add(V(-R - 0.7, 0.2, 0)), () => red("su alma: el pie fijo"), 'tick'),
      live(() => M.chainU(u).open > 0.3 ? C.clone().add(V(0, -0.5, R + 1.2)) : null, () => "azul: el alma de él, el pie errante", 'mark'));
    ups.push(s => {
      u = M.U(s, 'chain'); const p = M.chainU(u), r = R * p.open, th = TAU * p.turn;
      M.COMPASS.forEach((c, i) => c.lines.forEach(li => lf.mark(li, i <= p.stage && u < 0.97 ? 'red' : 'paper')));
      P.set(C.x + r * Math.cos(th), C.y, C.z + r * Math.sin(th));
      H.addVectors(C, P).multiplyScalar(0.5); H.y += Math.sqrt(LEG * LEG - r * r / 4);
      setRod(fix, C, H); setRod(mov, H, P); hinge.position.copy(H);
      ring.visible = th > 0.02 && u < 0.97;
      if (ring.visible) { for (let i = 0; i <= N; i++) { const a = th * i / N; pts[i].set(C.x + R * Math.cos(a), C.y + 0.02, C.z + R * Math.sin(a)); } geo.update(pts); }
    });
  }

  // ---------- 6.D allusion: a phrase opens a thread to a source outside the poem, and associations come back ----------
  {
    const X = ST.allu, lines = [...M.NIGHT1, '', ...M.NIGHT7];
    const tx = asm('keatsText', root, { title: "“Ode to a Nightingale”", sub: "Keats, 1820: versos 1–4 y 61–67" });
    const lf = leafOf(tx, lines, { pos: [X - 7.5, 0, 0], width: 5.8, gap: 0.42 });
    const sr = asm('sources', root, { title: "Fuera del texto", sub: "mito, textos sagrados, arte y música, historia" });
    const SP = M.SOURCES.map((_, k) => V(X + 0.2 + 2.7 * k, 3.6, -3.4));
    SP.forEach((q, k) => slab(sr, 2.3, 1.2, 0.9, [q.x, q.y, q.z], { pal: k < 2 ? 'blue' : 'base', name: M.SOURCES[k] }));
    const th = asm('thread', root, { title: "La alusión", sub: "una referencia que se confía en que el lector reconozca" });
    const cs = M.ALLU.map(a => courier(th, a.words, { r: 0.045 }));
    const tk = swarm(th, TOKEN, 6, { pal: 'red', tone: 'hi', name: "Una asociación", o: [X, 3, 0] });
    let p = M.alluU(0);
    labels.push(...M.SOURCES.map((t, k) => mark(t, () => SP[k].clone().add(V(0, 1.0, 0)))),
      ...M.ALLU.map((a, i) => live(() => p[i].back > 0.6 ? lf.at(a.leaf).add(V(0.4, 0.42, 0.2)) : null, () => red(a.brings.join(' · ')), 'board')));
    ups.push(s => {
      p = M.alluU(M.U(s, 'allu'));
      tk.begin();
      M.ALLU.forEach((a, i) => {
        const A = lf.at(a.leaf), B = T3.copy(SP[a.src]).add(V(0, -0.4, 0.5));
        lf.mark(a.leaf, p[i].thread > 0.3 || p[i].back > 0.3 ? 'red' : 'paper');
        cs[i].set(A, B, 1.6, 0.6, p[i].thread, p[i].thread);
        a.brings.forEach((_, j) => { const t = smooth(j * 0.2, 0.6 + j * 0.2, p[i].back); if (t > 0.01) { arcAt(B, T2.copy(A).add(V(0.4 + 0.36 * j, 0, 0.3)), 1.4, 0.8, t, T1); tk.put(T1.x, T1.y, T1.z, 1.3 * (p[i].back > 0 ? 1 : 0)); } });
      });
      tk.end();
    });
  }

  // ---------- 5.C the symbol: the scarlet A gathers a stack of meanings as the novel goes on ----------
  {
    const X = ST.sym, n = M.LETTER.length, TL = [X - 6, X + 6];
    const lt = asm('letter', root, { title: "La letra escarlata", sub: "Hawthorne, 1850: un objeto que llega a representar ideas" });
    const leg = (dx, a) => { const m = part(lt, box(0.5, 3.4, 0.5, 0.04), { pal: 'red', name: "La letra A", pos: [X + dx, 1.6, 0] }); m.rotation.z = a; };
    leg(-0.55, -0.33); leg(0.55, 0.33); part(lt, box(1.5, 0.4, 0.5, 0.04), { pal: 'red', name: "La letra A", pos: [X, 1.25, 0] });
    const sk = asm('meanings', root, { title: "Lo que llega a significar", sub: "vergüenza, Angel, Able, reverencia" });
    const plates = M.LETTER.map(() => block(sk, 'paper', "Un significado"));
    const nv = asm('novel', root, { title: "La novela", sub: `${M.CHAPTERS} capítulos, leídos en orden` });
    const bar = rod(nv, { r: 0.05, pal: 'dark', name: "La novela" }); setRod(bar, V(TL[0], 0.08, 2.6), V(TL[1], 0.08, 2.6));
    const cx = c => lerp(TL[0], TL[1], (c - 1) / (M.CHAPTERS - 1));
    for (let c = 1; c <= M.CHAPTERS; c++) { const k = M.LETTER.some(l => l.ch === c); slab(nv, 0.08, k ? 0.5 : 0.25, 0.08, [cx(c), 0.08, 2.6], { pal: k ? 'red' : 'dark', name: `Capítulo ${c}` }); }
    const cur = block(nv, 'red', "Lectura hasta ahora");
    let u = 0;
    const py = k => 3.8 + 0.5 * k;
    labels.push(mark("cap. 1", () => V(cx(1), -0.35, 2.9), 'tick'), mark(`ch. ${M.CHAPTERS}`, () => V(cx(M.CHAPTERS) + 0.5, -0.35, 2.9), 'tick'),
      ...M.LETTER.map((l, k) => live(() => M.symN(u) > k && u < 0.97 ? V(X, py(k), 0.75) : null, () => k === n - 1 || k === 1 || k === 3 ? red(`${l.means} · cap. ${l.ch}`) : `${l.means} · cap. ${l.ch}`)));
    ups.push(s => {
      u = M.U(s, 'sym'); const k = M.symN(u), o = 1 - smooth(0.92, 1, u);
      plates.forEach((m, j) => { m.visible = j < k && o > 0.02; place(m, X - 1.9, X + 1.9, py(j) - 0.2 * o, py(j) + 0.2 * o, -0.6, 0.6); });
      const x = cx(M.symCh(u)); place(cur, x - 0.12, x + 0.12, 0, 0.7, 2.45, 2.75);
    });
  }

  // ---------- 5.C the motif: the pink ribbons recurring through the story, each time meaning more ----------
  {
    const X = ST.motif, LX = X - 5.5, n = M.RIBBONS.length;
    const st = asm('story', root, { title: "“Young Goodman Brown”", sub: `Hawthorne, 1835: el cuento completo, ${M.YGB_PARAS.length} párrafos` });
    const lf = leaf(st, M.YGB_PARAS, { pos: [LX, 0, 0], width: 5, gap: 0.15, name: "El cuento", lineName: i => `Párrafo ${i + 1}` });
    const rb = asm('ribbons', root, { title: "Las cintas rosas", sub: "un objeto, cinco veces: un motivo" });
    const cur = block(st, 'red', "Lectura hasta ahora");
    const tk = swarm(rb, new THREE.BoxGeometry(0.5, 0.16, 0.16), n, { pal: 'red', tone: 'hi', name: "Una cinta rosa", o: [X, 5, 0] });
    const RY = k => 10.4 - 2.0 * k, RXX = X + 1.6;
    const links = M.RIBBONS.map(() => rod(rb, { r: 0.025, pal: 'red', name: "Una cinta rosa" }));
    const fa = asm('faith', root, { title: "Faith", sub: "una esposa, y un personaje simbólico: su nombre es lo que él pierde" });
    pawn(fa, { pal: 'blue', name: "Faith", pos: [X + 4.6, 0, 0.6], s: 3 });
    let u = 0;
    labels.push(...M.RIBBONS.map((r, k) => live(() => M.motifN(u) > k && u < 0.97 ? V(RXX + 0.5, RY(k), 0) : null, () => `${red(`“${r.words}”`)}<br><span style="font-size: 13px">${r.means}</span>`, 'board')),
      mark("Faith", () => V(X + 4.6, -0.5, 1.6), "vec blue"));
    ups.push(s => {
      u = M.U(s, 'motif'); const k = M.motifN(u), on = u < 0.97, pp = M.motifP(u);
      M.RIBBONS.forEach((r, j) => { lf.mark(r.p, j < k && on ? 'red' : 'paper'); links[j].visible = j < k && on; if (links[j].visible) setRod(links[j], lf.at(r.p), V(RXX, RY(j), 0)); });
      tk.begin(); M.RIBBONS.forEach((r, j) => { if (j < k && on) tk.put(RXX, RY(j), 0); }); tk.end();
      const y = lf.at(Math.round(pp)).y; place(cur, LX - 3.2, LX - 2.85, y - 0.06, y + 0.06, 0.02, 0.2);
    });
  }

  // ---------- 6.B three comparisons combined: a year’s end, a day’s, a fire’s, each shorter, all landing on “me” ----------
  {
    const X = ST.s73, CX = X - 0.6, MX = X + 7.2, n = M.S73_IMG.length;
    const tx = asm('s73Text', root, { title: "Sonnet 73", sub: "Shakespeare, 1609: tres cuartetos y un pareado" });
    const lf = leafOf(tx, M.S73, { pos: [X - 9, 0, 0], width: 5.8, gap: 0.4 });
    const im = asm('images', root, { title: "Tres temas de comparación", sub: "otoño, crepúsculo, un fuego que se apaga" });
    const IY = i => 5.2 - 1.9 * i, BL = 4.4;
    M.S73_IMG.forEach((c, i) => {
      slab(im, 2.2, 1.0, 1.0, [CX, IY(i), 0], { pal: 'blue', name: c.comp });
      slab(im, BL * c.span, 0.3, 0.3, [CX + 1.4 + BL * c.span / 2, IY(i), 0], { pal: 'paper', tone: 'lo', name: `${c.comp}: su duración` });
      slab(im, 0.3, 0.34, 0.34, [CX + 1.4 + BL * c.span - 0.15, IY(i), 0], { pal: 'red', name: `${c.comp}: su última parte` });
    });
    const sp = asm('speaker', root, { title: "El hablante", sub: "el tema principal: “in me thou see’st”" });
    pawn(sp, { pal: 'red', name: "El hablante", pos: [MX, 0, 0], s: 3.4 });
    const tk = swarm(sp, TOKEN, n, { pal: 'red', tone: 'hi', name: "Cerca del final", o: [X, 3, 0] });
    let p = M.s73U(0);
    labels.push(...M.S73_IMG.map((c, i) => mark(c.comp, () => V(CX, IY(i) + 0.78, 0))), mark(red('me'), () => V(MX, -0.5, 1), "vec red"),
      live(() => p.couplet > 0.5 && p.out < 0.5 ? V(CX - 1.4, 6.5, 0) : null, () => "“To love that well, which thou must leave ere long”", 'board'));
    ups.push(s => {
      p = M.s73U(M.U(s, 's73')); const o = 1 - p.out;
      M.S73_IMG.forEach((c, i) => c.lines.forEach(li => lf.mark(li, p.img[i] > 0.05 && o > 0.5 ? 'blue' : 'paper')));
      [12, 13].forEach(li => lf.mark(li, p.couplet > 0.5 && o > 0.5 ? 'red' : 'paper'));
      tk.begin();
      M.S73_IMG.forEach((c, i) => { if (p.img[i] > 0.01) { arcAt(V(CX + 1.4 + BL * c.span, IY(i), 0.3), V(MX + 0.6 * (i - 1), 3.6 + 0.0 * i, 0.4), 1.0, 0.6, p.img[i], T1); tk.put(T1.x, T1.y, T1.z, 1.6 * o); } });
      tk.end();
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
