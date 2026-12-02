// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// A sentence is a row of paper word blocks on a strip of base, each as wide as its word; clauses are groups of blocks,
// punctuation is the joint between them, and the reader's sense of tone is a line drawn over the text. Colour code:
// red is the choice the page is about (the word that carries the tone, the positive weight, the main clause, the
// joint, the modifier, the version that fits); blue the second thing (the shared denotation, the negative weight, the
// other half of a comparison, the aside an interrupter carries).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { row: 0, scale: 36, precise: 72, tone: 108, shift: 144, compare: 180, parallel: 216, clauses: 252, balance: 288, order: 324, joints: 360, paren: 396, modifier: 432, slot: 468 };

const { smooth } = M;
const T1 = V(), T2 = V(), T3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;

// word blocks: as wide as the word, one height and depth, labelled on their front face
const WH = 0.8, WD = 0.7, GAP = 0.16;
const ww = t => 0.19 * t.length + 0.55;
// centres of blocks of widths w laid left to right, the row centred on cx
const lay = (w, cx, gap = GAP) => { let x = cx - (w.reduce((a, b) => a + b, 0) + gap * (w.length - 1)) / 2; return w.map(v => { const c = x + v / 2; x += v + gap; return c; }); };
const front = (x, y, z = 0, d = WD) => V(x, y, z + d / 2 + 0.03);
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized by update
function block(parent, pal, name, { tone = 'mid', mat } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat }); m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const putW = (m, cx, w, y, z = 0, h = WH, d = WD) => place(m, cx - w / 2, cx + w / 2, y, y + h, z - d / 2, z + d / 2);
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity } = {}) =>
  part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// a static row of word blocks standing on y: returns their centres
function wordRow(parent, ws, cx, y, { z = 0, pal = 'paper', name = "Una palabra", labels } = {}) {
  const w = ws.map(ww), c = lay(w, cx);
  ws.forEach((t, i) => { slab(parent, w[i], WH, WD, [c[i], y + WH / 2, z], { pal: typeof pal === 'function' ? pal(i) : pal, name: `${name}: ${t}` }); labels?.push(mark(ik(t), () => front(c[i], y + WH / 2, z))); });
  return c;
}
const strip = (parent, w, x, y = 0, d = 2.2, z = 0) => slab(parent, w, 0.3, d, [x, y - 0.15, z], { pal: 'base', tone: 'lo', name: "La línea de texto" });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
const cap = t => t[0].toUpperCase() + t.slice(1);
// a word printed on its block: dark on paper, white on a coloured block
const ik = t => `<span style="color:${COLOR.ink}">${t}</span>`, wt = t => `<span style="color:${COLOR.paper}">${t}</span>`;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: one sentence changed by word choice, by syntax, by a convention ----------
  {
    const X = ST.row, R = M.ROW, Y = 0.05;
    const sn = asm('sentence', root, { title: "Una oración", sub: "palabras, en un orden, con puntuación" });
    strip(sn, 15, X);
    const dc = asm('depclause', root, { title: "La cláusula dependiente", sub: "“after the debate ended”: puede moverse" });
    const wd = asm('word', root, { title: "Una elección de palabra", sub: `“${R.main[R.at]}” o “${R.swap}”` });
    const cm = asm('rowcomma', root, { title: "La coma", sub: "marca dónde termina la cláusula inicial" });
    const dep = R.dep.map(w => ({ w, m: block(dc, 'paper', `Cláusula dependiente: ${w}`) }));
    const main = R.main.map((w, i) => ({ w, m: i === R.at ? block(wd, 'red', "La elección de palabras") : block(sn, 'paper', `Cláusula independiente: ${w}`) }));
    const comma = part(cm, unitBox, { name: "La coma", mat: fader('ink') }); comma.userData.home = null;
    const pos = new Map();
    let u = 0, p = M.rowU(0);
    const text = (it, i, first, last) => { let t = it === main[R.at] && p.flip > 0.5 ? R.swap : it.w; if (first) t = cap(t); return last ? `${t}.` : t; };
    const items = [...dep, ...main];
    items.forEach(it => labels.push(live(() => pos.get(it), () => { const order = p.move < 0.5 ? items : [...main, ...dep]; const t = text(it, 0, order[0] === it, order[order.length - 1] === it); return it === main[R.at] ? wt(t) : ik(t); })));
    labels.push(live(() => V(X - 7, 2.6, 0), () => M.rowStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'row'); p = M.rowU(u);
      const w = it => it === main[R.at] ? lerp(ww(R.main[R.at]), ww(R.swap), p.flip) : ww(it.w);
      // order A: dependent clause, comma, main clause; order B: main clause, then the dependent clause
      const cw = 0.24 * p.comma, A = lay([...dep.map(w), cw, ...main.map(w)], X), B = lay([...main.map(w), ...dep.map(w)], X);
      dep.forEach((it, i) => { const x = lerp(A[i], B[main.length + i], p.move), y = Y + 1.6 * Math.sin(Math.PI * p.move); putW(it.m, x, w(it), y); pos.set(it, front(x, y + WH / 2)); });
      main.forEach((it, i) => { const x = lerp(A[dep.length + 1 + i], B[i], p.move); putW(it.m, x, w(it), Y); pos.set(it, front(x, Y + WH / 2)); });
      main[R.at].m.rotation.x = Math.PI * p.flip;
      place(comma, A[dep.length] - 0.1, A[dep.length] + 0.1, Y, Y + 0.32, 0.05, 0.3); setFade(comma, p.comma);
    });
  }

  // ---------- 7.A connotation: one denotation, a scale of feelings ----------
  {
    const X = ST.scale, S = M.SCALE, L = 7;
    const sc = asm('scale', root, { title: "La escala de connotación", sub: "negativa · neutral · positiva" });
    strip(sc, 2 * L + 2, X, 0, 2.4);
    const rail = rod(sc, { r: 0.07, pal: 'ink', tone: 'mid', name: "La escala" }); setRod(rail, V(X - L, 0.4, 0.7), V(X + L, 0.4, 0.7));
    [-L, 0, L].forEach(d => part(sc, cyl(0.16, 0.5, 20), { pal: 'dark', name: "La escala", pos: [X + d, 0.25, 0.7] }));
    const dn = asm('denotation', root, { title: "La denotación", sub: `el significado de diccionario que comparten las cinco: ${M.DENOTE}` });
    slab(dn, 2 * L + 0.6, 0.18, 0.5, [X, 0.09, -0.6], { pal: 'blue', name: "La denotación" });
    const ws = asm('cards', root, { title: "Cinco palabras", sub: "una denotación, cinco connotaciones" });
    const cx = S.map(s => X + L * s.c), cy = S.map((_, i) => i % 2 ? 2.7 : 1.3);
    const cards = S.map((s, i) => { const m = part(ws, box(ww(s.w), WH, 0.4, 0.04), { name: `${s.w}: ${M.feel(s.c)}` }); m.userData.home = null; return m; });
    const pt = asm('pointer', root, { title: "La palabra que se pesa", sub: "dónde cae su connotación" });
    const ptr = part(pt, new THREE.ConeGeometry(0.32, 0.6, 24), { pal: 'red', name: "La palabra que se pesa" }); ptr.userData.home = null;
    const stem = rod(pt, { r: 0.04, pal: 'red', name: "La palabra que se pesa" });
    let at = { k: 0, u: 0 }, x = cx[0];
    const lift = (i) => i === at.k ? 0.35 * smooth(0.2, 0.4, at.u) * (1 - smooth(0.85, 1, at.u)) : 0;
    labels.push(...S.map((s, i) => live(() => front(cx[i], cy[i] + lift(i) + WH / 2, 0, 0.4), () => ik(s.w))),
      mark('negative', () => V(X - L, -0.55, 1.6)), mark('neutral', () => V(X, -0.55, 1.6)), mark('positive', () => V(X + L, -0.55, 1.6)),
      mark(`denotation: ${M.DENOTE}`, () => V(X, -1.35, 1.6), "vec blue"),
      live(() => V(x, 4.6, 0.7), () => `${S[at.k].w}: ${M.feel(S[at.k].c)}`, "vec red"));
    ups.push(s => {
      at = M.cycle(s, 'scale', S.length);
      const prev = (at.k + S.length - 1) % S.length;
      x = lerp(cx[prev], cx[at.k], smooth(0, 0.3, at.u));
      cards.forEach((m, i) => m.position.set(cx[i], cy[i] + WH / 2 + lift(i), 0));
      ptr.position.set(x, 0.75, 0.7); ptr.rotation.z = Math.PI;
      setRod(stem, V(x, 1.05, 0.7), V(x, cy[at.k] - 0.05, 0.4)); stem.visible = at.u > 0.3;
    });
  }

  // ---------- 7.A precise words: a vague verb fans out to many readings; a precise one to one ----------
  {
    const X = ST.precise, P = M.PRECISE, Y = 0.05;
    const sn = asm('psentence', root, { title: "La oración", sub: `“${P.before} ___ ${P.after}”` });
    strip(sn, 11, X - 4.4);
    const bw = ww(P.before), aw = ww(P.after);
    const vb = asm('verb', root, { title: "El verbo", sub: "la palabra que decide cuántas lecturas hay" });
    const verb = block(vb, 'red', "El verbo");
    const rds = asm('readings', root, { title: "Lecturas posibles", sub: "lo que un lector podría entender que significa la oración" });
    const cw = 5.2, rx = X + 5.8, ry = i => 0.5 + i * 1.15;
    const cards = P.readings.map((r, i) => { const m = part(rds, box(cw, WH, 0.4, 0.04), { name: `Una lectura: ${r}`, mat: fader('paper') }); m.position.set(rx, ry(i) + WH / 2, -0.4); m.userData.home = null; return m; });
    const fan = P.readings.map(() => rod(vb, { r: 0.035, pal: 'red', name: "Una lectura que permite el verbo" }));
    const blk = [slab(sn, bw, WH, WD, [0, 0, 0], { name: P.before }), slab(sn, aw, WH, WD, [0, 0, 0], { name: P.after })];
    blk.forEach(m => { m.userData.home = null; });
    let at = { k: 0, u: 0 }, xs = [0, 0, 0];
    labels.push(live(() => front(xs[0], Y + WH / 2), () => ik(P.before)), live(() => front(xs[1], Y + WH / 2), () => wt(P.verbs[at.k].w)), live(() => front(xs[2], Y + WH / 2), () => ik(P.after)),
      ...P.readings.map((r, i) => live(() => V(cards[i].position.x, ry(i) + WH / 2, cards[i].position.z + 0.23), () => ik(r))),
      live(() => V(X - 9, 3.2, 0), () => (P.verbs[at.k].n.length > 1 ? `“${P.verbs[at.k].w}”: ${P.verbs[at.k].n.length} lecturas` : `“${P.verbs[at.k].w}”: 1 lectura`), 'board'));
    ups.push(s => {
      at = M.cycle(s, 'precise', P.verbs.length);
      const v = P.verbs[at.k], g = smooth(0.08, 0.35, at.u) * (1 - smooth(0.9, 1, at.u)), vw = ww(v.w);
      xs = lay([bw, vw, aw], X - 4.4);
      blk[0].position.set(xs[0], Y + WH / 2, 0); blk[1].position.set(xs[2], Y + WH / 2, 0);
      putW(verb, xs[1], vw, Y);
      P.readings.forEach((_, i) => {
        const on = v.n.includes(i);
        const out = on ? g : 0;
        cards[i].position.set(rx - 1.2 * out, ry(i) + WH / 2, -0.4 + 0.6 * out); setFade(cards[i], lerp(0.45, 1, out));
        T1.set(xs[1], Y + WH, 0.1); T2.set(cards[i].position.x - cw / 2, ry(i) + WH / 2, cards[i].position.z); T3.lerpVectors(T1, T2, Math.max(g, 0.001));
        setRod(fan[i], T1, T3); fan[i].visible = on && g > 0.02;
      });
    });
  }

  // ---------- 7.A tone: words weighed on a balance; the tilt is the attitude ----------
  {
    const X = ST.tone, W = M.TONE_W, H = 7.6, A = 5.4, drop = 4.2, bh = 0.62;
    const bl = asm('balance', root, { title: "La balanza", sub: "la actitud del escritor, leída en las palabras" });
    slab(bl, 4, 0.3, 2.2, [X, 0.15, 0], { pal: 'base', tone: 'lo', name: "La base" });
    part(bl, cyl(0.2, H, 24), { pal: 'dark', name: "El pivote", pos: [X, H / 2 + 0.3, 0] });
    const beam = part(bl, box(2 * A + 0.6, 0.24, 0.5, 0.04), { pal: 'ink', name: "El balancín" }); beam.userData.home = null;
    const hang = [0, 1].map(() => [rod(bl, { r: 0.025, pal: 'dark', name: "El balancín" }), rod(bl, { r: 0.025, pal: 'dark', name: "El balancín" })]);
    const pp = asm('positive', root, { title: "Palabras positivas", sub: "confianza, determinación, franqueza" });
    const np = asm('negative', root, { title: "Palabras negativas", sub: "miedo, retroceso, parálisis" });
    const pans = [part(np, box(4.4, 0.2, 2, 0.04), { pal: 'paper', name: "El platillo negativo" }), part(pp, box(4.4, 0.2, 2, 0.04), { pal: 'paper', name: "El platillo positivo" })];
    pans.forEach(m => { m.userData.home = null; });
    const blocks = W.map(t => block(t.v > 0 ? pp : np, t.v > 0 ? 'red' : 'blue', `${t.v > 0 ? "Positivo" : "Negativo"}: ${t.w}`));
    // each word's place in its pan's stack
    const slot = W.map((t, i) => W.slice(0, i).filter(o => Math.sign(o.v) === Math.sign(t.v)).length);
    let u = 0, net = 0, ang = 0;
    const end = (side, out) => out.set(X + side * A * Math.cos(ang), H + 0.4 - side * A * Math.sin(ang), 0);
    const where = [];
    labels.push(...W.map((t, i) => live(() => where[i], () => wt(t.w))),
      mark('negative', () => V(X - A, 0.6, 1.4), "vec blue"), mark('positive', () => V(X + A, 0.6, 1.4), "vec red"),
      live(() => V(X, H + 2.6, 0), () => { const n = M.toneN(u); return n ? `“${W[n - 1].w}”` : ''; }, 'vec'));
    ups.push(s => {
      u = M.U(s, 'tone');
      const n = M.toneN(u), out = 1 - smooth(0.9, 1, u), land = i => smooth(i / W.length * 0.74 + 0.04, i / W.length * 0.74 + 0.1, u) * out;
      net = W.reduce((a, t, i) => a + t.v * land(i), 0);
      ang = 0.07 * net;
      beam.position.set(X, H + 0.4, 0); beam.rotation.z = -ang;
      [-1, 1].forEach((side, j) => {
        end(side, T1); const py = T1.y - drop;
        pans[j].position.set(T1.x, py, 0);
        setRod(hang[j][0], V(T1.x - 0.1, T1.y, 0), V(T1.x - 2, py + 0.1, 0)); setRod(hang[j][1], V(T1.x + 0.1, T1.y, 0), V(T1.x + 2, py + 0.1, 0));
      });
      W.forEach((t, i) => {
        const g = land(i), pan = pans[t.v > 0 ? 1 : 0].position, w = ww(t.w);
        const y = lerp(pan.y + 4.5 + slot[i] * bh, pan.y + 0.1 + slot[i] * bh, g);
        const vis = i < n || g > 0.01;
        blocks[i].visible = vis && out > 0.02;
        putW(blocks[i], pan.x, Math.min(w, 4.2), y, 0, bh - 0.04, 1.2);
        where[i] = blocks[i].visible ? V(pan.x, y + bh / 2, 0.65) : null;
      });
    });
  }

  // ---------- 7.A a shift in tone: a line of tone drawn over the passage as it is read ----------
  {
    const X = ST.shift, S = M.SHIFT, per = 0.12, gap = 0.3, Y0 = 3.2, AMP = 2.2, NT = 120;
    const ps = asm('passage', root, { title: "El pasaje", sub: "Douglass, Narrative, capítulo VI: siete oraciones" });
    const w = S.map(s => M.words(s.t) * per), c = lay(w, X, gap), x0 = c[0] - w[0] / 2, x1 = c[c.length - 1] + w[w.length - 1] / 2;
    strip(ps, x1 - x0 + 1, X, 0, 2);
    const hg = asm('hinge', root, { title: "La bisagra", sub: "“But, alas!”: donde el tono gira" });
    S.forEach((s, i) => slab(s.hinge ? hg : ps, w[i], 0.5, 1.2, [c[i], 0.25, 0], { pal: s.hinge ? 'red' : 'paper', name: `Oración ${i + 1}: ${s.t}` }));
    const tl = asm('toneline', root, { title: "El tono", sub: "cálido arriba de la línea, oscuro abajo" });
    const zero = rod(tl, { r: 0.02, pal: 'dark', tone: 'lo', name: "Neutral" }); setRod(zero, V(x0, Y0, 0), V(x1, Y0, 0));
    const geo = liveTube(NT, 0.07, 8), tube = part(tl, geo, { pal: 'ink', tone: 'hi', name: "El tono" }); tube.userData.home = null;
    const tip = dot(tl, { r: 0.2, pal: 'red', name: "El lector, aquí" }); tip.userData.home = null;
    // tone at x: eased between sentence centres
    const toneAt = x => { if (x <= c[0]) return S[0].tone; for (let i = 1; i < c.length; i++) if (x <= c[i]) { const t = (x - c[i - 1]) / (c[i] - c[i - 1]); return lerp(S[i - 1].tone, S[i].tone, t * t * (3 - 2 * t)); } return S[S.length - 1].tone; };
    const pts = Array.from({ length: NT + 1 }, () => V());
    let r = 0;
    const at = () => { const xr = lerp(x0, x1, r); let k = 0; while (k < c.length - 1 && xr > c[k] + w[k] / 2 + gap / 2) k++; return k; };
    labels.push(mark('warm', () => V(x0 - 0.5, Y0 + AMP, 0), 'tick'), mark('neutral', () => V(x0 - 0.5, Y0, 0), 'tick'), mark('dark', () => V(x0 - 0.5, Y0 - AMP, 0), 'tick'),
      mark("But, alas!", () => V(c[M.HINGE], -0.55, 1.2), "vec red"),
      ...c.map((x, i) => mark(`${i + 1}`, () => V(x, 0.25, 0.65), 'mark')),
      live(() => r > 0.02 ? tip.position.clone().add(V(0, 0.65, 0)) : null, () => S[at()].tone > 0.3 ? "cálido, admirativo" : S[at()].tone < -0.3 ? "oscuro, amargo" : "el giro", "vec red"));
    ups.push(s => {
      r = M.shiftU(M.U(s, 'shift'));
      const xr = lerp(x0, x1, Math.max(r, 0.002));
      for (let i = 0; i <= NT; i++) { const x = lerp(x0, xr, i / NT); pts[i].set(x, Y0 + AMP * toneAt(x), 0); }
      geo.update(pts); tube.visible = r > 0.004;
      tip.position.copy(pts[NT]); tip.visible = tube.visible;
    });
  }

  // ---------- 7.A comparisons: simile, metaphor, analogy, one at a time ----------
  {
    const X = ST.compare, C = M.COMPARE, ax = X - 4.5, bx = X + 4.5, S = 2.4, Y = 0.6;
    const base = asm('cmpbase', root, { title: "Dos cosas comparadas", sub: "el tema y lo familiar" });
    slab(base, 18, 0.3, 3.6, [X, 0.15, 0], { pal: 'base', tone: 'lo', name: "El fondo" });
    slab(base, 3.2, 0.3, 3.2, [ax, 0.45, 0], { pal: 'paper', tone: 'lo', name: "El lugar del tema" });
    slab(base, 3.2, 0.3, 3.2, [bx, 0.45, 0], { pal: 'paper', tone: 'lo', name: "El lugar de lo familiar" });
    const sa = asm('subject', root, { title: "El sujeto", sub: "lo que el escritor quiere que el público vea" });
    const sb = asm('image', root, { title: "Lo familiar", sub: "lo que el público ya conoce" });
    const bridge = asm('bridge', root, { title: "La comparación", sub: "lo que lleva las cualidades de lo familiar al tema" });
    const A = part(sa, unitBox, { name: "El sujeto", mat: fader('red') }); A.userData.home = null;
    const B = part(sb, unitBox, { name: "Lo familiar", mat: fader('blue') }); B.userData.home = null;
    const plank = part(bridge, unitBox, { name: "La comparación: “like”", mat: fader('paper') }); plank.userData.home = null;
    const joint = part(bridge, unitBox, { name: "“like”", mat: fader('ink') }); joint.userData.home = null;
    const toks = [0, 1, 2].map(() => { const m = dot(bridge, { r: 0.2, pal: 'blue', name: "Una cualidad que cruza" }); m.userData.home = null; return m; });
    // analogy: both break into the same pattern of small parts; rods join part to matching part
    const grid = [0, 1, 2, 3, 4, 5].map(i => [((i % 3) - 1) * 0.9, Math.floor(i / 3) * 0.9 + 0.45]);
    const pa = grid.map(() => part(sa, unitBox, { name: "Una parte del tema", mat: fader('red') })), pb = grid.map(() => part(sb, unitBox, { name: "Una parte de lo familiar", mat: fader('blue') }));
    [...pa, ...pb].forEach(m => { m.userData.home = null; });
    const links = grid.map(() => rod(bridge, { r: 0.025, pal: 'dark', name: "La relación que se corresponde" }));
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(ax, -0.5, 2.2), () => C[at.k].a, "vec red"), live(() => V(bx, -0.5, 2.2), () => C[at.k].b, "vec blue"),
      live(() => V(X - 9, 5.6, 0), () => `<b>${C[at.k].name}</b>: ${C[at.k].how}`, 'board'),
      live(() => V(X - 9, 4.9, 0), () => `“${C[at.k].text} …”`, 'board'));
    ups.push(s => {
      at = M.cycle(s, 'compare', C.length);
      const u = at.u, inn = smooth(0, 0.08, u) * (1 - smooth(0.92, 1, u)), key = C[at.k].key;
      const g = smooth(0.12, 0.45, u), pieces = key === 'analogy' ? smooth(0.1, 0.35, u) : 0;
      // the two solids (whole, unless the analogy breaks them into parts)
      const yA = Y + 0.3 + S / 2;
      place(A, ax - S / 2, ax + S / 2, Y + 0.3, Y + 0.3 + S, -S / 2, S / 2); setFade(A, inn * (1 - pieces));
      let bxNow = bx;
      if (key === 'metaphor') bxNow = lerp(bx, ax, smooth(0.15, 0.5, u));   // one thing is the other: they meet
      const sB = key === 'metaphor' ? lerp(S, S * 1.08, smooth(0.15, 0.5, u)) : S;
      place(B, bxNow - sB / 2, bxNow + sB / 2, yA - sB / 2, yA + sB / 2, -sB / 2, sB / 2); setFade(B, inn * (1 - pieces) * (key === 'metaphor' ? lerp(1, 0.45, smooth(0.15, 0.5, u)) : 1));
      // simile: a plank laid from the familiar thing to the subject, with ‘like’ at its middle; qualities travel across
      const sim = key === 'simile' ? inn : 0, x1 = lerp(bx - S / 2, ax + S / 2, g);
      place(plank, Math.min(x1, bx - S / 2), bx - S / 2, yA + 0.5, yA + 0.7, -0.5, 0.5); setFade(plank, sim * (g > 0.01 ? 1 : 0));
      place(joint, X - 0.25, X + 0.25, yA + 0.7, yA + 1.05, -0.3, 0.3); setFade(joint, sim * smooth(0.3, 0.4, u));
      toks.forEach((m, i) => { const t = smooth(0.45 + i * 0.1, 0.7 + i * 0.1, u); m.position.set(lerp(bx - S / 2 - 0.2, ax + 0.4 - i * 0.6, t), yA + 0.95 + 0.6 * Math.sin(Math.PI * t) - (t > 0.98 ? 0.15 : 0), 0); m.visible = sim > 0.05 && u > 0.45 + i * 0.1; });
      // analogy: the same arrangement of parts in both, drifting together (its boundary forever fluctuating)
      grid.forEach(([gx, gy], i) => {
        const wob = pieces * 0.18 * Math.sin(2 * Math.PI * (2 * u + i / 6)), q = 0.7;
        [[pa[i], ax], [pb[i], bx]].forEach(([m, cx]) => { place(m, cx + gx * (1 + 0.3 * pieces) + wob - q / 2, cx + gx * (1 + 0.3 * pieces) + wob + q / 2, Y + 0.3 + gy * (1 + 0.3 * pieces) - q / 2 + 0.35, Y + 0.3 + gy * (1 + 0.3 * pieces) + q / 2 + 0.35, -q / 2, q / 2); setFade(m, pieces * inn); });
        setRod(links[i], pb[i].position, T1.copy(pa[i].position).lerp(pb[i].position, 1 - smooth(0.4, 0.7, u))); links[i].visible = pieces * inn > 0.3 && u > 0.4;
      });
    });
  }

  // ---------- 7.A syntax: five parallel phrases in one shape; a chiasmus crossing over ----------
  {
    const X = ST.parallel, P = M.PAR, C = M.CHI, Y = 0.05, rowH = 1.05;
    const pr = asm('parallel', root, { title: "Estructura paralela", sub: "cinco frases construidas igual: verbo, “any”, sustantivo" });
    strip(pr, 8.4, X - 6, 0, 2.2);
    const cw = [Math.max(...P.map(g => ww(g[0]))), ww('any'), Math.max(...P.map(g => ww(g[2])))], cx = lay(cw, X - 6);
    const rp = asm('repeat', root, { title: "La palabra repetida", sub: "“any”, cinco veces" });
    const cells = P.map(g => g.map((t, j) => block(j === 1 ? rp : pr, j === 1 ? 'red' : 'paper', `${j === 1 ? "Repetida" : j ? "Sustantivo" : "Verbo"}: ${t}`)));
    const ch = asm('chiasmus', root, { title: "Antítesis, cruzada", sub: "las mismas palabras, invertidas: un quiasmo" });
    strip(ch, 11.4, X + 4.6, 0, 2.2);
    const wa = C.a.map(ww), wb = C.b.map(ww), xa = lay(wa, X + 4.6), xb = lay(wb, X + 4.6), ya = Y + 2.6, yb = Y;
    const pal = t => t === 'you' ? 'red' : t === 'your country' ? 'blue' : 'paper';
    const ra = C.a.map(t => block(ch, pal(t), `Primera mitad: ${t}`)), rb = C.b.map(t => block(ch, pal(t), `Segunda mitad: ${t}`));
    const cross = [0, 1].map(i => rod(ch, { r: 0.05, pal: i ? 'blue' : 'red', name: i ? "“your country” a “your country”" : "“you” a “you”" }));
    let p = M.parU(0);
    const yRow = k => Y + (P.length - 1 - k) * rowH;
    const dropY = k => { const g = smooth(k / P.length, (k + 0.8) / P.length, p.drop); return yRow(k) + 6 * (1 - g); };
    const vis = k => p.drop > k / P.length + 0.01 && p.out < 0.99;
    P.forEach((g, k) => g.forEach((t, j) => labels.push(live(() => vis(k) ? front(cx[j], dropY(k) + WH / 2, 0.6) : null, () => j === 1 ? wt(t) : ik(t)))));
    C.a.forEach((t, i) => labels.push(live(() => p.chi > 0.5 && p.out < 0.5 ? front(xa[i], ya + WH / 2, 0) : null, () => pal(t) === 'paper' ? ik(t) : wt(t))));
    C.b.forEach((t, i) => labels.push(live(() => p.chi > 0.5 && p.out < 0.5 ? front(xb[i], yb + WH / 2, 0) : null, () => pal(t) === 'paper' ? ik(t) : wt(t))));
    labels.push(mark('parallel', () => V(X - 9.2, 5.8, 0), 'board'), mark('chiasmus', () => V(X + 0.2, 4.6, 0), 'board'));
    ups.push(s => {
      p = M.parU(M.U(s, 'parallel'));
      cells.forEach((g, k) => g.forEach((m, j) => { m.visible = vis(k); putW(m, cx[j], cw[j], dropY(k), 0.6, WH, WD); }));
      const sa = (1 - p.chi) * 6, o = p.out;
      ra.forEach((m, i) => { m.visible = p.chi > 0.01 && o < 0.99; putW(m, xa[i] - sa, wa[i], ya + 3 * o); });
      rb.forEach((m, i) => { m.visible = p.chi > 0.01 && o < 0.99; putW(m, xb[i] + sa, wb[i], yb + 3 * o); });
      // ‘you’ (first half, last) down to ‘you’ (second half, third); ‘your country’ (third) down to ‘your country’ (last)
      [[4, 2], [2, 4]].forEach(([i, j], n) => {
        T1.set(xa[i], ya + 3 * o, WD / 2 + 0.1 + 0.12 * n); T2.set(xb[j], yb + WH + 3 * o, WD / 2 + 0.1 + 0.12 * n); T3.lerpVectors(T1, T2, Math.max(p.cross, 0.001));
        setRod(cross[n], T1, T3); cross[n].visible = p.cross > 0.02 && o < 0.99;
      });
    });
  }

  // ---------- 7.B an independent clause stands; a dependent one hangs from it and falls when cut loose ----------
  {
    const X = ST.clauses, C = M.CLAUSE, Y = 1.3;
    const gd = asm('ground', root, { title: "El fondo", sub: "se sostiene sola" });
    strip(gd, 13, X, 0, 3);
    const ic = asm('independent', root, { title: "La cláusula independiente", sub: "“I was gladdened”: un sujeto y un verbo, que se sostiene sola" });
    const mw = C.main.map(ww), mx = lay(mw, X + 3.2);
    C.main.forEach((t, i) => { slab(ic, mw[i], WH, WD, [mx[i], Y + WH / 2, 0], { name: `Cláusula independiente: ${t}` }); part(ic, cyl(0.12, Y, 16), { pal: 'dark', name: i ? "El verbo: su propio pie" : "El sujeto: su propio pie", pos: [mx[i], Y / 2, 0] }); });
    const dc = asm('dependent', root, { title: "La cláusula dependiente", sub: "“whilst I was saddened”: un sujeto y un verbo, pero cuelga de la cláusula principal" });
    const dw = C.dep.map(ww), dx = lay(dw, X - 2.4);
    const dep = C.dep.map((t, i) => block(dc, i ? 'paper' : 'red', i ? `Cláusula dependiente: ${t}` : "El subordinante “whilst”"));
    const hook = rod(dc, { r: 0.05, pal: 'red', name: "El subordinante la sujeta a la cláusula principal" });
    let p = M.clauseU(0), y = Y, rot = 0;
    // each block turns about its bottom back edge; the label rides on its front face
    const dpos = () => V(0, y + WH / 2 * Math.cos(rot) + WD / 2 * Math.sin(rot), -WH / 2 * Math.sin(rot) + WD / 2 * Math.cos(rot) - WD / 2);
    const dlab = i => { const c = dpos(), f = WD / 2 + 0.03; return V(dx[i], c.y + f * Math.sin(rot), c.z + f * Math.cos(rot)); };
    C.main.forEach((t, i) => labels.push(mark(ik(t), () => front(mx[i], Y + WH / 2))));
    C.dep.forEach((t, i) => labels.push(live(() => dlab(i), () => i ? ik(t) : wt(cap(t)))));
    labels.push(live(() => V(X - 6.4, 4.4, 0), () => p.drop < 0.5 || p.back > 0.5 ? "unida: una oración, “Whilst I was saddened …, I was gladdened …”" : "suelta: “whilst I was saddened” no puede sostenerse sola, es un fragmento", 'board'),
      mark('subject', () => V(mx[0], 0.25, 0.9), 'tick'), mark('verb', () => V(mx[1] + 0.6, 0.25, 0.9), 'tick'));
    ups.push(s => {
      p = M.clauseU(M.U(s, 'clauses'));
      const fall = p.drop * (1 - p.back);
      y = lerp(Y + 0.4, 0.02, fall); rot = Math.PI / 2 * p.tip * (1 - p.back);
      const c = dpos();
      dep.forEach((m, i) => { place(m, dx[i] - dw[i] / 2, dx[i] + dw[i] / 2, c.y - WH / 2, c.y + WH / 2, c.z - WD / 2, c.z + WD / 2); m.rotation.x = -rot; });
      const hx = dx[dx.length - 1] + dw[dw.length - 1] / 2;
      setRod(hook, V(hx, y + WH / 2 + 0.1, 0), V(mx[0] - mw[0] / 2, Y + WH / 2 + 0.1, 0)); hook.visible = fall < 0.05;
    });
  }

  // ---------- 7.B coordination and subordination: which clause stands higher ----------
  {
    const X = ST.balance, B = M.BAL, S = M.BAL_STATES, ax = X - 3.6, bx = X + 3.6, Y = 0.3;
    const bs = asm('pedestals', root, { title: "Dos cláusulas", sub: "“the bridge is old”, “it is safe”" });
    slab(bs, 16, 0.3, 3, [X, 0.15, 0], { pal: 'base', tone: 'lo', name: "La oración" });
    const pa = block(bs, 'paper', "El peso de la primera cláusula"), pb = block(bs, 'paper', "El peso de la segunda cláusula");
    const cl = asm('clausepair', root, { title: "Las cláusulas", sub: "cada una con un sujeto y un verbo" });
    const wa = ww(B.a), wb = ww(B.b), ca = block(cl, 'paper', `Clause: ${B.a}`), cb = block(cl, 'paper', `Clause: ${B.b}`);
    const mn = asm('main', root, { title: "La idea principal", sub: "lo que la oración afirma con más fuerza" });
    const crown = [0, 1].map(i => part(mn, unitBox, { name: "La idea principal", mat: fader('red') }));
    crown.forEach(m => { m.userData.home = null; });
    const cj = asm('conj', root, { title: "La palabra de unión", sub: "“but” coordina; “although” subordina" });
    const link = rod(cj, { r: 0.05, pal: 'ink', name: "La palabra de unión" });
    let at = { k: 0, u: 0 }, hA = 1, hB = 1;
    const k0 = () => S[at.k];
    labels.push(live(() => front(ax, Y + 2 * hA + WH / 2), () => ik(B.a)), live(() => front(bx, Y + 2 * hB + WH / 2), () => ik(B.b)),
      live(() => V(X, Y + Math.max(hA, hB) * 2 + 1.7, 0), () => k0().k === 'coord' ? `“${B.and}”` : `“${B.sub}”`, 'vec'),
      live(() => V(X - 6.4, 6.6, 0), () => k0().text, 'board'),
      live(() => V(X - 6.4, 5.9, 0), () => `idea principal: ${k0().main}`, 'board'));
    ups.push(s => {
      at = M.cycle(s, 'balance', S.length);
      const prev = S[(at.k + S.length - 1) % S.length], cur = S[at.k], g = smooth(0, 0.22, at.u);
      hA = lerp(prev.hA, cur.hA, g); hB = lerp(prev.hB, cur.hB, g);
      place(pa, ax - 1, ax + 1, Y, Y + 2 * hA, -0.8, 0.8); place(pb, bx - 1, bx + 1, Y, Y + 2 * hB, -0.8, 0.8);
      putW(ca, ax, wa, Y + 2 * hA); putW(cb, bx, wb, Y + 2 * hB);
      const on = h => smooth(0.95, 1.05, h);
      [[ax, wa, hA], [bx, wb, hB]].forEach(([x, w, h], i) => { place(crown[i], x - w / 2, x + w / 2, Y + 2 * h + WH, Y + 2 * h + WH + 0.18, -WD / 2, WD / 2); setFade(crown[i], on(h)); });
      setRod(link, V(ax + wa / 2, Y + 2 * hA + WH / 2, 0), V(bx - wb / 2, Y + 2 * hB + WH / 2, 0));
    });
  }

  // ---------- 7.B periodic and cumulative: the same pieces; the main clause moves from the end to the front ----------
  {
    const X = ST.order, O = M.ORDER, Y = 0.05;
    const ln = asm('orderline', root, { title: "La oración", sub: "el final es la posición de énfasis" });
    strip(ln, 21, X, 0, 2.4);
    part(ln, cyl(0.12, 2.2, 16), { pal: 'dark', name: "El final de la oración", pos: [X + 10.2, 1.1, 0] });
    const mc = asm('mainclause', root, { title: "La cláusula principal", sub: `“${O.main}”` });
    const md = asm('modifiers', root, { title: "Los modificadores", sub: "frases y una cláusula que añaden detalle" });
    const parts = [{ t: O.main, m: block(mc, 'red', `Cláusula principal: ${O.main}`) }, ...O.mods.map(t => ({ t, m: block(md, 'paper', `Modifier: ${t}`) }))];
    const w = parts.map(q => ww(q.t));
    // periodic: the modifiers, then the main clause; cumulative: the main clause, then the modifiers
    const per = lay([...w.slice(1), w[0]], X), cum = lay(w, X);
    const P = i => i === 0 ? per[per.length - 1] : per[i - 1], Cx = i => cum[i];
    let k = 0;
    const xy = i => { const x = lerp(P(i), Cx(i), k), y = Y + (i === 0 ? 1.4 : 0) * Math.sin(Math.PI * k); return [x, y]; };
    parts.forEach((q, i) => labels.push(live(() => { const [x, y] = xy(i); return front(x, y + WH / 2); }, () => { const first = k < 0.5 ? i === 1 : i === 0, last = k < 0.5 ? i === 0 : i === parts.length - 1; const t = (first ? cap(q.t) : q.t) + (last ? '.' : ','); return i === 0 ? wt(t) : ik(t); })));
    labels.push(live(() => V(X - 9.6, 3.0, 0), () => k < 0.5 ? "periódica: la cláusula principal espera hasta el final" : "acumulativa: primero la cláusula principal, el detalle se amontona después", 'board'),
      mark('end', () => V(X + 10.2, 2.6, 0), 'tick'));
    ups.push(s => {
      k = M.orderW(M.U(s, 'order'));
      parts.forEach((q, i) => { const [x, y] = xy(i); putW(q.m, x, w[i], y); });
    });
  }

  // ---------- 7.C four joints between two clauses ----------
  {
    const X = ST.joints, J = M.JOINTS, bw = 4.2, gapW = 1.4, rowH = 1.8, Y0 = 0.2;
    const base = asm('jbase', root, { title: "Cuatro oraciones", sub: "de dos partes cada una, unidas de cuatro maneras" });
    slab(base, 14, 0.3, 2.2, [X, 0.05, -0.2], { pal: 'base', tone: 'lo', name: "La página" });
    const rows = J.map((j, r) => {
      const g = asm(j.key, root, { title: `El ${j.mark}`, sub: j.job }), y = Y0 + (J.length - 1 - r) * rowH;
      const la = X - gapW / 2 - bw / 2, lb = X + gapW / 2 + bw / 2;
      const a = slab(g, bw, WH, WD, [la, y + WH / 2, 0], { name: `Antes de ${j.mark}: ${j.a}`, ex: [-0.6, 0, 0] });
      const b = part(g, box(bw, WH, WD, 0.04), { name: `Después de ${j.mark}: ${j.b}` }); b.userData.home = null;
      const pieces = [];
      if (j.key === 'semi') pieces.push({ m: block(g, 'red', "El punto y coma: una unión pareja"), at: [X - 1.1, X + 1.1, y + WH - 0.05, y + WH + 0.12, -0.25, 0.25] });
      if (j.key === 'colon') { const ar = arrow(g, 'red', { r: 0.07, head: 0.4, headR: 0.2, name: "Los dos puntos: lo que sigue cumple lo prometido" }); pieces.push({ arrow: ar, y: y + WH / 2 }); }
      if (j.key === 'dash') pieces.push({ m: block(g, 'red', "La raya: una ruptura brusca"), at: [X - 0.6, X + 0.6, y + WH / 2 - 0.07, y + WH / 2 + 0.07, -0.1, 0.1] });
      if (j.key === 'comma') { pieces.push({ m: block(g, 'red', "La conjunción “but”"), at: [X - 0.45, X + 0.45, y, y + 0.6, -0.3, 0.3] }); pieces.push({ m: block(g, 'ink', "La coma"), at: [X - 0.68, X - 0.56, y, y + 0.28, 0.05, 0.25] }); }
      labels.push(mark(j.mark, () => V(la - bw / 2 - 0.3, y + WH / 2, 0), 'tick'), mark(j.sign.trim(), () => V(X, y + WH + 0.55, 0.3), "vec red"));
      return { j, a, b, y, lb, pieces };
    });
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X - 6.6, Y0 + J.length * rowH + 1.1, 0), () => { const j = J[at.k]; return `“${j.a}${j.sign === '—' ? '—' : j.sign}<br>${j.b} …”`; }, 'board'),
      live(() => V(X - 6.6, Y0 + J.length * rowH, 0), () => `— ${J[at.k].who}`, 'board'));
    ups.push(s => {
      at = M.cycle(s, 'joints', J.length);
      rows.forEach(({ j, b, y, lb, pieces }, r) => {
        // the current row's joint drops into place; the others rest in it
        const g = r === at.k ? smooth(0.05, 0.3, at.u) : 1, dy = 1.6 * (1 - g);
        const lift = j.key === 'dash' ? 0.35 * g : j.key === 'colon' ? -0.15 * g : 0;   // after a dash, the stress; after a colon, what was promised
        b.position.set(lb, y + WH / 2 + lift, 0);
        pieces.forEach(pc => {
          if (pc.arrow) { setArrow(pc.arrow, V(X - gapW / 2 - 0.1, pc.y + dy, 0.2), V(gapW + 0.2, -0.15, 0)); return; }
          const [x0, x1, y0, y1, z0, z1] = pc.at; place(pc.m, x0, x1, y0 + dy, y1 + dy, z0, z1);
        });
      });
    });
  }

  // ---------- 7.C an interrupter: lifted out the sentence still stands; set back with commas, parentheses, dashes ----------
  {
    const X = ST.paren, P = M.PAREN, Y = 0.05;
    const sn = asm('host', root, { title: "La oración", sub: `“${[...P.before, ...P.after].join(' ')}”: completa sin el inciso` });
    strip(sn, 17, X);
    const as = asm('aside', root, { title: "El elemento parentético", sub: `“${P.aside.join(' ')}”: información extra` });
    const pm = asm('pmarks', root, { title: "Los signos que lo apartan", sub: "comas, paréntesis o rayas" });
    const bf = P.before.map(t => ({ t, m: block(sn, 'paper', `Sentence: ${t}`) })), af = P.after.map(t => ({ t, m: block(sn, 'paper', `Sentence: ${t}`) }));
    const ad = P.aside.map(t => ({ t, m: block(as, 'blue', `Aside: ${t}`) }));
    const mk = [0, 1].map(() => part(pm, unitBox, { name: "Un signo", mat: fader('red') }));
    mk.forEach(m => { m.userData.home = null; });
    const where = new Map();
    let p = M.parenU(0);
    const all = [...bf, ...ad, ...af];
    all.forEach(q => labels.push(live(() => where.get(q), () => { const t = q === bf[0] ? cap(q.t) : q === af[af.length - 1] ? `${q.t}.` : q.t; return ad.includes(q) ? wt(t) : ik(t); })));
    labels.push(live(() => V(X - 7, 4.4, 0), () => `${P.marks[p.k].name}: ${P.marks[p.k].loud}`, 'board'));
    const MK = { commas: [0.16, 0.34, 0], parens: [0.14, 1.0, 0], dashes: [0.6, 0.12, 0.35] };   // width, height, raise
    ups.push(s => {
      p = M.parenU(M.U(s, 'paren'));
      const m = P.marks[p.k], [mw, mh, mr] = MK[m.key], room = (1 - p.lift);
      const wb = bf.map(q => ww(q.t)), wa = ad.map(q => ww(q.t)), wf = af.map(q => ww(q.t)), sp = (mw + GAP) * p.marks;
      // the row closes up while the aside is lifted out, and opens again for it
      const wAside = (wa.reduce((a, b) => a + b, 0) + GAP * (wa.length - 1) + 2 * sp + 2 * GAP) * room;
      const xs = lay([...wb, wAside, ...wf], X);
      bf.forEach((q, i) => { putW(q.m, xs[i], wb[i], Y); where.set(q, front(xs[i], Y + WH / 2)); });
      af.forEach((q, i) => { const x = xs[wb.length + 1 + i]; putW(q.m, x, wf[i], Y); where.set(q, front(x, Y + WH / 2)); });
      const cx = xs[wb.length], ax = lay(wa, cx);
      ad.forEach((q, i) => { const y = Y + 2.4 * p.lift; putW(q.m, ax[i], wa[i], y, 0.2 * p.lift); where.set(q, front(ax[i], y + WH / 2, 0.2 * p.lift)); });
      const L = ax[0] - wa[0] / 2 - GAP - mw / 2, R = ax[ax.length - 1] + wa[wa.length - 1] / 2 + GAP + mw / 2;
      [L, R].forEach((x, i) => { place(mk[i], x - mw / 2, x + mw / 2, Y + mr, Y + mr + mh, -0.15, 0.15); setFade(mk[i], p.marks); });
    });
  }

  // ---------- 8.C a dangling modifier: it attaches to the nearest noun; the fix gives it the right one ----------
  {
    const X = ST.modifier, D = M.MOD, Y1 = 3.0, Y0 = 0.05, z = 0;
    const md = asm('modifier', root, { title: "El modificador", sub: `“${D.mod}”: describe a quien venga justo después` });
    const mod = block(md, 'red', `Modifier: ${D.mod}`), mw = ww(D.mod);
    const thread = rod(md, { r: 0.045, pal: 'red', name: "A qué se une el modificador" });
    const bad = asm('dangling', root, { title: "La versión con modificador colgante", sub: "“Rushing to class, my phone fell out of my bag.”" });
    const good = asm('fixed', root, { title: "La versión corregida", sub: "“Rushing to class, I dropped my phone.”" });
    strip(bad, 15, X, Y1 - 0.05, 1.6); strip(good, 15, X, Y0, 1.6);
    const wb = [mw, ...D.bad.map(ww)], wg = [mw, ...D.good.map(ww)], xb = lay(wb, X), xg = lay(wg, X);
    const mb = D.bad.map((t, i) => { const m = part(bad, box(wb[i + 1], WH, WD, 0.04), { name: `Versión con modificador colgante: ${t}`, mat: fader(i === 0 ? 'blue' : 'paper') }); m.position.set(xb[i + 1], Y1 + WH / 2, z); m.userData.home = null; return m; });
    const mg = D.good.map((t, i) => { const m = part(good, box(wg[i + 1], WH, WD, 0.04), { name: `Versión corregida: ${t}`, mat: fader('paper') }); m.position.set(xg[i + 1], Y0 + WH / 2, z); m.userData.home = null; return m; });
    let f = 0;
    const mpos = () => V(lerp(xb[0], xg[0], f), lerp(Y1, Y0, f) + 1.2 * Math.sin(Math.PI * f), z);
    labels.push(live(() => front(mpos().x, mpos().y + WH / 2), () => wt(`${cap(D.mod)},`)),
      ...D.bad.map((t, i) => live(() => f < 0.5 ? front(xb[i + 1], Y1 + WH / 2) : null, () => { const s = i === D.bad.length - 1 ? `${t}.` : t; return i ? ik(s) : wt(s); })),
      ...D.good.map((t, i) => live(() => f > 0.5 ? front(xg[i + 1], Y0 + WH / 2) : null, () => ik(i === D.good.length - 1 ? `${t}.` : t))),
      live(() => f < 0.5 ? V(xb[1], Y1 + WH + 0.9, 0) : null, () => "¿el teléfono era el que corría?", "vec blue"),
      live(() => V(X - 7, 5.4, 0), () => f < 0.5 ? "colgante: el modificador cae sobre “my phone”" : "corregida: la persona que corre va justo después", 'board'));
    ups.push(s => {
      f = M.modU(M.U(s, 'modifier')).fix;
      const q = mpos(); putW(mod, q.x, mw, q.y);
      mb.forEach(m => setFade(m, 1 - 0.75 * f)); mg.forEach(m => setFade(m, 0.25 + 0.75 * f));
      const tx = f < 0.5 ? xb[1] - wb[1] / 2 : xg[1] - wg[1] / 2, ty = (f < 0.5 ? Y1 : Y0) + WH + 0.05;
      setRod(thread, V(q.x + mw / 2 - 0.3, q.y + WH + 0.05, 0), V(tx + 0.3, ty, 0)); thread.visible = Math.abs(f - 0.5) > 0.4;
    });
  }

  // ---------- 8.A–8.C the writing question: four versions tried in the slot; one fits ----------
  {
    const X = ST.slot, S = M.SLOT, Y = 0.05, sw = S.widths[S.key], lw = 4.4, rw = 3.4, ord = [0, 1, 3, 2];
    const sn = asm('slotsentence', root, { title: "La oración del borrador", sub: "la parte subrayada está abierta" });
    strip(sn, 16, X, 0, 2.2);
    const L = X - (lw + sw + rw + 2 * GAP) / 2;
    slab(sn, lw, WH, WD, [L + lw / 2, Y + WH / 2, 0], { name: "La oración anterior a la parte abierta" });
    slab(sn, rw, WH, WD, [L + lw + 2 * GAP + sw + rw / 2, Y + WH / 2, 0], { name: "La oración posterior a la parte abierta" });
    const sx = L + lw + GAP + sw / 2;
    part(sn, box(sw, 0.06, 0.1, 0.02), { pal: 'ink', name: "La parte subrayada", pos: [sx, Y - 0.1, WD / 2 + 0.05] });
    const tr = asm('versions', root, { title: "Las versiones", sub: "de la (A) a la (D): cada una probada por turno" });
    slab(tr, 13, 0.25, 1.6, [X, -0.1, 3.4], { pal: 'base', tone: 'lo', name: "Las opciones de respuesta" });
    const kx = lay(S.widths, X, 0.7);
    const cs = S.widths.map((w, i) => block(tr, i === S.key ? 'red' : 'paper', `Versión (${'ABCD'[i]})${i === S.key ? ": encaja" : ''}`));
    const pos = S.widths.map((_, i) => V(kx[i], Y, 3.4));
    let at = { k: 0, u: 0 };
    labels.push(...S.widths.map((_, i) => live(() => front(pos[i].x, pos[i].y + WH / 2, pos[i].z), () => (i === S.key ? wt : ik)(`(${'ABCD'[i]})`))),
      live(() => V(X - 7, 3.6, 0), () => { const i = ord[at.k]; return i === S.key && at.u > 0.5 ? `(${'ABCD'[i]}) encaja: hace lo que pide la pregunta` : `(${'ABCD'[i]}) ${S.widths[i] > sw ? "dice demasiado" : "dice muy poco"}`; }, 'board'));
    ups.push(s => {
      at = M.slotAt(s);
      const last = M.U(s, 'slot') > 0.94;
      S.widths.forEach((w, i) => {
        const turn = ord.indexOf(i), u = turn === at.k ? at.u : turn < at.k ? 1 : 0, fits = i === S.key;
        const go = smooth(0.05, 0.35, u), down = smooth(0.35, 0.5, u), back = fits ? 0 : smooth(0.62, 0.9, u);
        const done = turn < at.k ? (fits ? 1 : 0) : 0, g = Math.max(go * (1 - back), done) * (last ? 1 - smooth(0.94, 1, M.U(s, 'slot')) : 1);
        // a wrong one rests on top of the gap, or drops into it with room to spare; the key drops in flush
        const restY = fits ? Y : w > sw ? Y + WH + 0.02 : Y + 0.15;
        const y = lerp(Y, restY + (1 - down) * 1.8 * g, g) + 1.6 * Math.sin(Math.PI * Math.min(go, 1 - back)) * (fits ? 1 - down : 1);
        pos[i].set(lerp(kx[i], sx, g), y, lerp(3.4, 0, g));
        putW(cs[i], pos[i].x, w, pos[i].y, pos[i].z);
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
