// The figure for Embellishments and motives: one scene per idea along +x, the camera flying between them page by page.
// Each example is a paper grand staff (treble over bass) with ink notes, extruded Bravura clefs, Roman numerals under the
// bass, and a playhead sweeping through it. Colour code: red is the nonchord tone (or the transformed motive, the
// statement of a sequence, the chord sounding); blue the second thing (how the nonchord tone is approached and left, the
// original motive, the root motion). Every loop divides its scene's run; opening a breakdown sounds it (staff.js sounds()).
import * as THREE from 'three';
import { part, cyl, box, liveTube, shadeMat, V } from '../engine/parts.js';
import { staff, note, ledgers, barline, sounds } from '../staff.js';
import * as M from './model.js';

const { T, smooth } = M;
export const ST = { open: 0, nct: 44, bass: 96, sus: 134, chain: 168, motive: 204, mseq: 240, hseq: 276 };
// the gallery's grid: cell size, and each cell's centre
export const CELL = { w: 11, h: 9 };
export const cellAt = ([c, r]) => [ST.nct + (c - 1) * CELL.w, -(r - 1) * CELL.h];

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
// an arc from A to B (an approach or a resolution), a tube rewritten in place
function arc(parent, pal, name) {
  const n = 24, geo = liveTube(n, 0.045, 6), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V());
  return { m, set(A, B, h, u = 1) { m.visible = u > 0.01; if (!m.visible) return; for (let i = 0; i <= n; i++) { const t = u * i / n; pts[i].set(lerp(A.x, B.x, t), lerp(A.y, B.y, t) + h * 4 * t * (1 - t), lerp(A.z, B.z, t) + 0.2); } geo.update(pts); } };
}
// a rod across the staves: the playhead
const rod = (parent, h, pal = 'red', name = "Ahora") => { const r = part(parent, box(0.06, h, 0.06), { pal, tone: 'hi', name }); r.userData.home = null; return r; };
// a note on a staff at x (staff spaces): stem by its place on the staff, ledger lines if it needs them
function put(parent, st, x, n, { value = 'q', dot = false, pal = 'ink', up, name } = {}) {
  const step = st.stepOf(n), g = note(parent, { value, dot, pal, s: st.s, up: up ?? step < 4, name: name ?? T.show(n) });
  g.position.copy(st.NP(x, n, 0.08)); ledgers(st, parent, x, step);
  return g;
}
const tie = (parent, A, B, below = true) => { const a = arc(parent, 'ink', "Ligadura"); a.set(A.clone().add(V(0.35, below ? -0.3 : 0.3, 0)), B.clone().add(V(-0.35, below ? -0.3 : 0.3, 0)), below ? -0.35 : 0.35); return a; };

// ---------- an example on a grand staff: upper voice, bass, numerals, nonchord tones and their arcs, a playhead ----------
// spec: { up, lo, rn, beats } (model.js); at: [x left, y of the bass staff]; o.tag(nct) → the label over a red note
function example(asmG, labels, spec, { at, s = 0.42, bw = 3, gap = 6.4, tags = n => M.TAG[n.name], bars = [] } = {}) {
  const [X, Y] = at, len = 4 + spec.beats * bw + 1.6;
  const tr = staff(asmG, { at: [X, Y + gap * s, 0], s, length: len, clef: 'treble' }), bs = staff(asmG, { at: [X, Y, 0], s, length: len, clef: 'bass' });
  part(asmG, cyl(0.03, gap * s + 4 * s, 8), { pal: 'ink', tone: 'lo', name: "Sistema de piano", pos: [X, Y + (gap * s + 4 * s) / 2, 0.02] });
  for (const b of bars) barline(tr, asmG, 4 + b * bw - 1, { span: gap + 4 });
  const xOf = t => 4 + t * bw, evs = [];
  for (const [src, st] of [[spec.up, tr], [spec.lo, bs]]) {
    const v = M.voice(src);
    v.forEach((e, i) => {
      const gs = e.notes.map(n => put(asmG, st, xOf(e.t), n, { value: e.d, dot: e.dot, pal: e.hl === 'r' ? 'red' : 'ink', up: e.notes.length > 1 ? true : undefined }));
      evs.push({ t: e.t, t1: e.t + e.dur, gs });
      if (e.tie && v[i + 1]) tie(asmG, gs[0].position, st.NP(xOf(v[i + 1].t), v[i + 1].notes[0], 0.08), st.stepOf(e.notes[0]) >= 4);
    });
  }
  // the red notes: approach and resolution arcs (blue), and their names
  const v = M.voice(spec.up), ncts = (spec.ncts ?? []).map((x, k) => {
    const P = k => tr.NP(xOf(v[k].t), v[k].notes[0], 0.1), a = arc(asmG, 'blue', "Aproximación"), r = arc(asmG, 'blue', "Resolución");
    const top = Math.max(P(x.i).y, tr.P(0, 8).y) + 0.75 + (k % 2) * 0.7;   // neighbouring tags staggered
    labels.push(mark(tags(x), () => V(P(x.i).x, top, 0.3), "vec red"));
    return { x, a, r, P, t0: v[x.i - 1].t, t1: v[x.i].t, t2: v[x.i + 1].t };
  });
  spec.rn.forEach(([t, r]) => labels.push(mark(r.replace(/o/, '°').replace(/(\d+)$/, '<sup>$1</sup>'), () => V(X + xOf(t) * s + 0.25, Y - 1.25, 0.2), 'tick')));
  const head = rod(asmG, (gap + 4) * s + 1.2);
  return {
    tr, bs, xOf,
    // t: the playhead in beats (beyond the end: hidden)
    set(t) {
      head.visible = t <= spec.beats; head.position.set(X + xOf(t) * s - 0.3, Y + (gap + 4) * s / 2, 0.35);
      for (const e of evs) { const on = t >= e.t && t < e.t1; for (const g of e.gs) g.scale.setScalar(on ? 1.18 : 1); }
      for (const n of ncts) {
        const ua = smooth(n.t0, n.t1, t), ur = smooth(n.t1, n.t2, t), show = t <= spec.beats + 0.6 ? 1 : 0;
        n.a.set(n.P(n.x.i - 1), n.P(n.x.i), 0.9, ua * show); n.r.set(n.P(n.x.i), n.P(n.x.i + 1), 0.9, ur * show);
      }
    },
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let look = {};

  // ---------- opener: one measure, three embellishments ----------
  {
    const A = asm('open', root, { title: "Una melodía adornada", sub: "una anticipación, una nota de paso y un retardo 9–8 sobre I–IV–V–I", sound: { play: M.playOf(M.OPEN.up, M.OPEN.lo), bpm: 60 } });
    const ex = example(A, labels, M.OPEN, { at: [ST.open - 6.6, -2.2], s: 0.75, bw: 3.2, gap: 6.2, tags: n => n.fig ? `SUS ${n.fig}` : M.TAG[n.name] });
    labels.push(mark("notas del acorde en tinta; notas extrañas al acorde en rojo", () => V(ST.open + 0.4, 7.6, 0), 'board'));
    ups.push(s => ex.set(M.U(s, 'open') * (M.OPEN.beats + 1)));
  }

  // ---------- 6.1, 6.3, 6.4: the gallery, one nonchord tone to a cell ----------
  for (const g of M.GALLERY) {
    const sp = M.G[g.key], [cx, cy] = cellAt(g.at);
    const A = asm(g.key, root, { title: g.title, sub: g.pedal ? "una nota grave sostenida bajo acordes cambiantes" : (() => { const n = sp.ncts[0]; return `entrada ${M.moveWord(n.in)}, salida ${M.moveWord(n.out)}; ${n.accented ? 'accented' : 'unaccented'}`; })(),
      sound: { play: M.playOf(g.up, g.lo), bpm: 66 } });
    const s = 0.42, len = (4 + sp.beats * 3 + 1.6) * s;
    const ex = example(A, labels, sp, { at: [cx - len / 2, cy - 1.9], s, tags: n => n.fig ? `${M.TAG[n.name]} ${n.fig}` : M.TAG[n.name] });
    if (g.pedal) labels.push(mark('PED', () => ex.bs.NP(ex.xOf(0), M.PEDAL.n, 0.3).add(V(-0.2, -0.85, 0)), "vec red"));
    labels.push(mark(g.title.toLowerCase(), () => V(cx, cy + 4.5, 0), 'board'));
    ups.push(s2 => ex.set(M.U(s2, 'nct') * (sp.beats + 1)));
  }

  // ---------- 6.2 a bass line with passing tones ----------
  {
    const A = asm('bassline', root, { title: "Un bajo con notas de paso", sub: "bajo una soprano sostenida y luego en intercambio de voces con ella", sound: { play: M.playOf(M.BASSLINE.up, M.BASSLINE.lo), bpm: 72 } });
    const spec = { ...M.BASSLINE, up: M.BASSLINE.up, ncts: M.BASSLINE.upN };
    const s = 0.5, len = (4 + M.BASSLINE.beats * 3 + 1.6) * s;
    const ex = example(A, labels, spec, { at: [ST.bass - len / 2, -2], s, bars: [4] });
    // the bass's passing tones: arcs below, from the note before to the note after
    const v = M.voice(M.BASSLINE.lo.replace(/\|/g, '')), arcs = M.BASSLINE.loN.map(x => ({ x, a: arc(A, 'blue', "Movimiento de paso del bajo"), P: k => ex.bs.NP(ex.xOf(v[k].t), v[k].notes[0], 0.1) }));
    arcs.forEach(({ x, P }) => labels.push(mark('P', () => V(P(x.i).x, -2 - 1.95, 0.3), "vec red")));   // under the numerals, clear of the board
    labels.push(mark("soprano sostenida", () => V(ST.bass - len / 2 + ex.xOf(1) * s, 3.6, 0), 'tick'), mark("intercambio de voces", () => V(ST.bass - len / 2 + ex.xOf(4.5) * s, 3.6, 0), 'tick'));
    ups.push(s2 => {
      const t = M.U(s2, 'bass') * (M.BASSLINE.beats + 1); ex.set(t);
      arcs.forEach(({ x, a, P }) => a.set(P(x.i - 1), P(x.i + 1), -0.9, smooth(v[x.i - 1].t, v[x.i + 1].t, t) * (t <= M.BASSLINE.beats + 0.6 ? 1 : 0)));
    });
  }

  // ---------- 6.4 suspensions: preparation, suspension, resolution, four kinds in turn ----------
  {
    const X = ST.sus - 6, Y = -1.6, s = 0.6, gap = 6;
    const frame = asm('susstaff', root, { title: "El sistema de piano", sub: "voz superior arriba, bajo abajo" });
    const tr = staff(frame, { at: [X, Y + gap * s, 0], s, length: 20, clef: 'treble' }), bs = staff(frame, { at: [X, Y, 0], s, length: 20, clef: 'bass' });
    part(frame, cyl(0.03, (gap + 4) * s, 8), { pal: 'ink', tone: 'lo', name: "Sistema de piano", pos: [X, Y + (gap + 4) * s / 2, 0.02] });
    const xs = [5, 11, 15.5];
    const A = asm('suspension', root, { title: "Un retardo", sub: "mantenido desde el acorde anterior, disonante contra el bajo nuevo, resuelto por grado", sound: { play: M.playOf(M.SUS_SATB.S, M.SUS_SATB.B), bpm: 66 } });
    const kinds = M.SUS_TYPES.map(k => {
      const g = new THREE.Group(); A.add(g);
      const heldSt = k.held === 'up' ? tr : bs, moveSt = k.held === 'up' ? bs : tr, H = k[k.held], Mv = k[k.held === 'up' ? 'lo' : 'up'];
      const prep = put(g, heldSt, xs[0], H[0], { value: 'h' }), sus = put(g, heldSt, xs[1], H[1], { pal: 'red', name: "El retardo" }), res = put(g, heldSt, xs[2], H[2], { pal: 'blue', name: "La resolución" });
      const m0 = put(g, moveSt, xs[0], Mv[0], { value: 'h' }), m1 = put(g, moveSt, xs[1], Mv[1], { value: 'h', name: "La voz que se mueve" });
      [sus, res, m1].forEach(n => { n.userData.home = null; });
      const ti = tie(g, prep.position, sus.position, heldSt.stepOf(H[0]) >= 4);
      return { k, g, prep, sus, res, m1, ti, home: { sus: sus.position.clone(), res: res.position.clone(), m1: m1.position.clone(), m0: m0.position.clone() } };
    });
    const head = rod(A, (gap + 4) * s + 1.2);
    let at = M.susAt({ c: 0 });
    const colX = i => X + xs[i] * s + 0.2;
    labels.push(...[0, 1, 2].map(i => live(() => at.ph >= i ? V(colX(i), Y + (gap + 4) * s + 1.3, 0.3) : null, () => M.PHASE[i], 'tick')),
      ...[0, 1, 2].map(i => live(() => at.ph >= i ? V(colX(i), Y + (gap * s + 4 * s) / 2 + 0.05, 0.3) : null, () => `${at.T.figs[i]}`, i === 1 ? "vec red" : 'mark')),
      ...[0, 1].map(i => live(() => V(colX(i), Y - 1.4, 0.2), () => (at.T.rn[i]).replace(/o/, '°').replace(/(\d+)$/, '<sup>$1</sup>'), 'tick')),
      live(() => V(X + 10 * s, Y + (gap + 4) * s + 2.6, 0.3), () => `${at.T.fig} suspension${at.T.held === 'lo' ? " (en el bajo)" : ''}`, "vec red"));
    ups.push(st => {
      at = M.susAt(st); const { u } = at;
      kinds.forEach((K, i) => {
        K.g.visible = i === at.k; if (i !== at.k) return;
        const a = smooth(0.3, 0.38, u), b = smooth(0.6, 0.68, u);
        K.m1.visible = a > 0.01; K.m1.position.lerpVectors(K.home.m0, K.home.m1, a);
        K.sus.visible = K.ti.m.visible = a > 0.5;
        K.res.visible = b > 0.01; K.res.position.lerpVectors(K.home.sus, K.home.res, b);
      });
      head.position.set(X + lerp(xs[0], xs[2] + 2.5, smooth(0.04, 0.92, u)) * s, Y + (gap + 4) * s / 2, 0.35);
    });
  }

  // ---------- 6.4 a chain of 7–6 suspensions ----------
  {
    const A = asm('chain', root, { title: "Una cadena de retardos", sub: "cada resolución prepara el siguiente retardo: 7–6, 7–6, 7–6", sound: { play: M.playOf(M.CHAIN.up, M.CHAIN.lo), bpm: 72 } });
    const s = 0.5, len = (4 + M.CHAIN.beats * 3 + 1.6) * s;
    const ex = example(A, labels, M.CHAIN, { at: [ST.chain - len / 2, -2], s, bars: [4], tags: n => n.fig });
    ups.push(st => ex.set(M.U(st, 'chain') * (M.CHAIN.beats + 1)));
  }

  // ---------- 6.5 a motive and one transformation of it, morphing from the original ----------
  {
    const X = ST.motive - 7, s = 0.55, bw = 2.6, len = 4 + 6 * bw + 2;
    const mA = asm('motive', root, { title: "El motivo", sub: "cuatro notas: dos grados hacia arriba y luego un salto hacia abajo", sound: { play: M.MOTIVE, bpm: 80 } });
    const top = staff(mA, { at: [X, 2.6, 0], s, length: len, clef: 'treble' });
    const mv = M.voice(M.MOTIVE), xOf = t => 4 + t * bw;
    const orig = mv.map(e => put(mA, top, xOf(e.t), e.notes[0], { value: e.d, pal: 'blue' }));
    const tA = asm('transformed', root, { title: "La transformación", sub: "el motivo cambiado por un procedimiento", sound: { play: M.XFORMS.map(x => `${M.MOTIVE} rq ${x.tokens} rh`).join(' '), bpm: 96 } });
    const bot = staff(tA, { at: [X, -2.6, 0], s, length: len, clef: 'treble' });
    const xf = M.XFORMS.map(x => {
      const g = new THREE.Group(); tA.add(g);
      const v = M.voice(x.tokens), ns = v.map((e, i) => {
        const n = put(g, bot, xOf(e.t), e.notes[0], { value: e.d, pal: 'red' }); n.userData.home = null;
        const src = x.src[i], from = src === null ? null : bot.NP(xOf(mv[src].t), mv[src].notes[0], 0.08);
        return { n, to: n.position.clone(), from };
      });
      return { x, g, ns };
    });
    let at = M.motiveAt({ c: 0 }, false);
    labels.push(mark('motive', () => V(X + 1.2, 5.7, 0.2), "vec blue"), live(() => V(X + 1.6, 1.1, 0.2), () => at.x.name.toLowerCase(), "vec red"),
      live(() => V(X + len * s / 2, -4.6, 0), () => at.x.what, 'tick'));
    ups.push((st, lk) => {
      at = M.motiveAt(st, (lk.rhythm ?? 0) > 0.5);
      const m = smooth(0.08, 0.4, at.u), e = ends(at.u, 0.06);
      xf.forEach(F => {
        F.g.visible = F.x === at.x; if (!F.g.visible) return;
        F.ns.forEach(({ n, to, from }) => { if (from) n.position.lerpVectors(from, to, m); n.scale.setScalar((from ? 1 : smooth(0.35, 0.5, at.u)) * e + 1e-3); });
        F.g.children.filter(c => c.isMesh).forEach(c => { c.visible = m > 0.95; });   // ledger lines once the notes land
      });
    });
  }

  // ---------- 6.6 melodic sequence ----------
  {
    const X = ST.mseq - 9.5, s = 0.55, bw = 2.4;
    const A = asm('mseq', root, { title: "Una secuencia melódica", sub: "un segmento y luego lo mismo un grado más grave, dos veces", sound: { play: M.SEQ_ALL.replace(/\|/g, ''), bpm: 96 } });
    const total = (M.SEQ.length + 1) * M.SEQ_BEATS, len = 4 + total * bw + 1.8;
    const st = staff(A, { at: [X, 0, 0], s, length: len, clef: 'treble' });
    const xOf = t => 4 + t * bw, v = M.voice(M.SEQ_ALL.replace(/\|/g, ''));
    for (let b = 1; b <= M.SEQ.length; b++) barline(st, A, xOf(b * M.SEQ_BEATS) - 1);
    const ns = v.map(e => ({ e, g: put(A, st, xOf(e.t), e.notes[0], { value: e.d }) }));
    const brA = asm('statements', root, { title: "Los enunciados", sub: "cada uno es el segmento desplazado un grado hacia abajo" });
    const br = M.SEQ.map((_, k) => { const w = M.SEQ_BEATS * bw * s - 0.5; const p = part(brA, box(w, 0.35, 0.35, 0.05), { pal: 'paper', tone: 'mid', name: `Enunciado ${k + 1}`, pos: [X + (xOf(k * M.SEQ_BEATS) - 0.6) * s + w / 2, 4.6 * s + 1.4, 0] }); p.userData.home = null; return p; });
    labels.push(...M.SEQ.map((_, k) => mark(k ? `${k + 1}: un grado más grave` : "1: el segmento", () => br[k].position.clone().add(V(0, 0.7, 0)), 'tick')));
    const head = rod(A, 4 * s + 1.4);
    let at = { b: 0, k: 0 };
    ups.push(st2 => {
      at = M.seqAt(st2);
      head.position.set(X + xOf(at.b) * s - 0.3, 2 * s, 0.35);
      ns.forEach(({ e, g }) => { const k = Math.floor(e.t / M.SEQ_BEATS); g.traverse(o => { if (o.isMesh) o.material = shadeMat(k === at.k && k < M.SEQ.length ? 'red' : 'ink'); }); g.scale.setScalar(at.b >= e.t && at.b < e.t + e.dur ? 1.18 : 1); });
      br.forEach((p, k) => { p.material = shadeMat(k === at.k ? 'red' : 'paper'); });
    });
  }

  // ---------- 6.7 harmonic sequence: descending fifths ----------
  {
    const X = ST.hseq - 9, Y = -2, s = 0.5, gap = 6.4, bw = 4.2, len = 4 + M.HSEQ.length * bw + 1;
    const A = asm('hseq', root, { title: "Quintas descendentes", sub: "I–IV, y luego el par un grado más grave, tres veces", sound: { play: M.HSEQ_PLAY, bpm: 88 } });
    const tr = staff(A, { at: [X, Y + gap * s, 0], s, length: len, clef: 'treble' }), bs = staff(A, { at: [X, Y, 0], s, length: len, clef: 'bass' });
    part(A, cyl(0.03, (gap + 4) * s, 8), { pal: 'ink', tone: 'lo', name: "Sistema de piano", pos: [X, Y + (gap + 4) * s / 2, 0.02] });
    const xOf = i => 4 + i * bw;
    const chords = M.HSEQ.map((ch, i) => ch.map((n, v) => put(A, v < 2 ? tr : bs, xOf(i), n, { value: 'h', up: v % 2 === 1 ? false : true, name: `${["Soprano", "Contralto", "Tenor", "Bajo"][v]} ${T.show(n)}` })));
    const rA = asm('roots', root, { title: "El movimiento de las fundamentales", sub: "quinta abajo, cuarta arriba, quinta abajo …" });
    const arcs = M.HSEQ.slice(1).map(() => arc(rA, 'blue', "Movimiento de las fundamentales"));
    labels.push(...M.HSEQ_RN.map((r, i) => mark(r.replace(/o/, '°'), () => V(X + xOf(i) * s + 0.3, Y - 1.3, 0.2), 'tick')),
      ...[0, 1, 2, 3].map(k => mark(k ? "un grado más grave" : "el patrón", () => V(X + (xOf(2 * k) + bw / 2) * s + 0.3, Y + (gap + 4) * s + 1.6, 0.2), 'tick')));
    const B = i => chords[i][3].position.clone().add(V(0, -0.2, 0.1));
    let at = { k: 0, u: 0 };
    ups.push(st => {
      at = M.hseqAt(st);
      chords.forEach((ch, i) => ch.forEach(g => { g.traverse(o => { if (o.isMesh) o.material = shadeMat(i === at.k ? 'red' : 'ink'); }); }));
      arcs.forEach((a, i) => a.set(B(i), B(i + 1), M.HSEQ[i + 1][3] && T.parse(M.HSEQ[i + 1][3]).dia < T.parse(M.HSEQ[i][3]).dia ? -1.0 : -0.6, at.k > i + 1 ? 1 : at.k === i + 1 ? smooth(0, 0.5, at.u) : 0));
    });
  }

  return {
    labels,
    update(s, lk) { look = lk ?? {}; for (const f of ups) f(s, look); sounds(E); },
  };
}
