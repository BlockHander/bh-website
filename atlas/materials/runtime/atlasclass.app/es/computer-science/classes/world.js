// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Memory made physical: a variable or a field is a paper cell with its value in it; an object is a paper slab carrying
// its fields; a method call is a translucent frame holding its parameters and locals, there only while the call runs; a
// reference is a solid arrow from a variable to the object. Code sits beside it, the line running lit red (../cs.js).
// Colour code: red is what the page is about (the value that changes, the line running, the arrow that moves, a refusal);
// blue the second thing (a public method's door, the class's shared cell, a check that passes).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { part, box, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { codeLabels } from '../cs.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { stamp: 0, abstr: 30, design: 60, impact: 90, anatomy: 120, ctor: 150, defaults: 180, ret: 210, accmut: 240, prim: 270, ref: 300, retref: 330, statv: 360, statm: 390, scope: 420, shadow: 450 };

const { ss, smooth } = M;
const CW = 1.0, CH = 0.5, CD = 0.24, ROW = 0.68, LH = 0.31;
const CELL = box(CW, CH, CD, 0.05), TOK = box(0.74, 0.4, 0.16, 0.05);
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const red = h => `<span class="code"><span class="r">${h}</span></span>`, blue = h => `<span class="code"><span class="b">${h}</span></span>`;
const T = V();
// shown, and not shrunk away: labels follow their solid in and out
const vis = m => { let s = 1; for (let p = m; p; p = p.parent) { if (!p.visible) return false; s *= p.scale.x; } return s > 0.6; };
const wpos = (m, dx = 0, dy = 0, dz = 0) => m.getWorldPosition(V()).add(V(dx, dy, dz));
const pop = (g, s) => { g.visible = s > 0.02; g.scale.setScalar(Math.max(s, 0.02)); };

// a memory cell: its value in it (val() html, '' for none), its name above it or to its left
function cell(parent, L, { name, label = name, x, y, val = () => '', left = false, pal = 'base' }) {
  const m = part(parent, CELL, { pal, tone: 'mid', name, pos: [x, y, 0] }); m.userData.home = null;
  L.push(live(() => vis(m) ? wpos(m, 0, 0, CD / 2 + 0.02) : null, val, 'val'));
  if (label) L.push(live(() => vis(m) ? wpos(m, left ? -1.02 : 0, left ? 0 : 0.47, 0.1) : null, () => label, 'val grey'));
  return m;
}
// an object (or, frame: true, a method call's frame): a slab with a title and one cell per field, names on the left
function slab(parent, L, { title, fields, vals = () => '', name, w = 2.5, frame = false, extra = 0 }) {
  const g = new THREE.Group(); parent.add(g);
  const h = 0.82 + (fields.length + extra) * ROW;
  const s = part(g, box(w, h, frame ? 0.06 : 0.14, 0.06), { pal: frame ? 'base' : 'paper', tone: frame ? 'lo' : 'mid', name, pos: [0, 0, -0.16], mat: frame ? shadeMat('base', { opacity: 0.55 }) : undefined });
  s.userData.home = null;
  L.push(frame ? live(() => vis(s) ? wpos(s, -w / 2 + 0.14, h / 2 - 0.3, 0.2) : null, () => title, 'code') : live(() => vis(s) ? wpos(s, 0, h / 2 - 0.3, 0.2) : null, () => title));
  const cells = fields.map((f, i) => cell(g, L, { name: `${name}: ${f}`, label: f, x: w / 2 - 0.75, y: h / 2 - 0.86 - i * ROW, val: () => vals(i), left: true }));
  return { g, s, w, h, cells, left: (dy = h / 2 - 0.3) => wpos(s, -w / 2 - 0.03, dy, 0.16), row: i => h / 2 - 0.86 - i * ROW };
}
const ref = (parent, pal = 'ink', name = "Referencia") => arrow(parent, pal, { r: 0.03, head: 0.24, headR: 0.1, name });
const aim = (a, from, to, op = 1) => setArrow(a, from, T.subVectors(to, from), op);
// a value travelling between two world points, on an arc
function token(parent, L, pal, text, name = "Valor") {
  const m = part(parent, TOK, { pal: 'paper', tone: 'hi', name }); m.userData.home = null;
  L.push(live(() => vis(m) ? wpos(m, 0, 0, 0.1) : null, () => pal === 'red' ? red(text()) : pal === 'blue' ? blue(text()) : text(), 'val'));
  return m;
}
const fly = (m, a, b, p, arc = 0.8) => { m.visible = p > 0.002 && p < 0.998; m.position.lerpVectors(a, b, smooth(p)); m.position.y += Math.sin(Math.PI * p) * arc; m.position.z += 0.5; };
const code = (lines, x, y, opt) => codeLabels(lines, [x, y, 0.05], { lh: LH, ...opt });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], L = labels;

  // ---------- opener: one class, three objects ----------
  {
    const X = ST.stamp, bx = X - 2.55, by = 1.45, ys = [2.45, 0, -2.45];
    const bp = asm('blueprint', root, { title: "La clase", sub: "un solo plano: campos, un constructor, métodos" });
    part(bp, box(4.9, 4.9, 0.12, 0.05), { pal: 'board', tone: 'lo', name: "clase Player", pos: [bx, by, -0.12] });
    let st = M.stampAt(0);
    L.push(...code(M.BLUEPRINT, X - 4.75, 3.55), ...code(M.STAMP_CALLS, X - 4.75, -1.75, { now: () => st.k }));
    const og = asm('objects', root, { title: "Tres objetos", sub: "cada uno con su propio score y lives" });
    const rg = asm('refs', root, { title: "Variables de referencia", sub: "cada una guarda una flecha a su objeto" });
    const objs = M.STAMP.map((o, k) => slab(og, L, { title: "Player", fields: ['score', 'lives'], name: `Objeto ${o.v}`, vals: i => {
      const p = k < st.k ? 1 : k === st.k ? st.p : 0, f = ss(0.4 + 0.1 * i, 0.55 + 0.1 * i, p);
      return f < 0.5 ? '' : (k === st.k && st.p < 1 ? red : String)(String(i ? o.l : o.s)); } }));
    const vars = M.STAMP.map((o, k) => cell(rg, L, { name: `Variable ${o.v}`, label: o.v, x: X + 0.75, y: ys[k] + 0.4 }));
    const arrs = M.STAMP.map(() => ref(rg));
    const home = V(bx, by, 0.2);
    ups.push(s => {
      st = M.stampAt(M.U(s, 'stamp'));
      objs.forEach((O, k) => {
        const p = k < st.k ? 1 : k === st.k ? st.p : 0, slide = ss(0, 0.4, p), there = V(X + 3.6, ys[k], 0);
        O.g.position.lerpVectors(home, there, slide); pop(O.g, (0.25 + 0.75 * slide) * (p > 0 ? 1 : 0) * st.out);
        const r = ss(0.7, 0.95, p) * st.out; vars[k].visible = r > 0.02;
        aim(arrs[k], V(X + 0.75, ys[k] + 0.4, 0.2), V(X + 0.75, ys[k] + 0.4, 0.2).lerp(O.left(), r), r);
      });
    });
  }

  // ---------- 3.1 procedural abstraction: the caller sees the signature; the body can change ----------
  {
    const X = ST.abstr, cx = X + 0.4, cy = 0.9, W = 4.4, H = 2.4;
    const bb = asm('blackbox', root, { title: "El método", sub: "se conoce por su firma; su cuerpo está oculto" });
    const solid = shadeMat('paper'), open = shadeMat('paper', { opacity: 0.22 });
    const body = part(bb, box(W, H, 1.4, 0.08), { pal: 'paper', tone: 'mid', name: "sumTo: el cuerpo", pos: [cx, cy, -0.72] }); body.userData.home = null;
    const lid = part(bb, box(W + 0.12, 0.16, 1.52, 0.04), { pal: 'base', tone: 'mid', name: "La tapa", pos: [cx, cy + H / 2 + 0.08, -0.72] }); lid.userData.home = null;
    let a = M.abstrAt(0);
    const inside = k => () => a.lid < 0.5 || a.body !== k;
    L.push(...code([M.SUM_SIG, { html: "<span class=\"c\">// devuelve 1 + 2 + … + n</span>" }], cx - W / 2, cy - H / 2 - 0.42),
      ...code(M.SUM_LOOP, cx - W / 2 + 0.3, cy + H / 2 - 0.4, { hide: inside(0), lh: 0.29 }), ...code(M.SUM_FORMULA, cx - W / 2 + 0.3, cy + 0.1, { hide: inside(1) }),
      ...code([M.SUM_CALL], X - 4.7, -2.6, { now: () => a.res > 0 || a.arg > 0 ? 0 : -1 }),
      live(() => V(cx, cy + H / 2 + 0.55 + a.lid * 1.1, 0), () => a.lid > 0.5 ? (a.body ? "versión 2: una fórmula" : "versión 1: un ciclo") : '', 'mark'));
    const cs = asm('callsite', root, { title: "La llamada", sub: "entra un argumento, regresa un valor" });
    const tc = cell(cs, L, { name: "Variable t", label: 't', x: X + 3.6, y: -2.6, val: () => a.res > 0.98 ? red(String(M.SUM_T)) : '' });
    const arg = token(cs, L, 'ink', () => String(M.SUM.n), "Argumento n"), res = token(cs, L, 'red', () => String(a.body ? M.sumFormula(M.SUM.n) : M.sumLoop(M.SUM.n)), "Valor de retorno");
    ups.push(s => {
      a = M.abstrAt(M.U(s, 'abstr'));
      lid.position.y = cy + H / 2 + 0.08 + a.lid * 1.1;
      body.material = a.lid > 0.5 ? open : solid;
      fly(arg, V(X - 2.6, -2.2, 0), V(cx - W / 2 + 0.3, cy, 0), a.arg < 0.999 ? a.arg : 1);
      fly(res, V(cx + W / 2 - 0.3, cy, 0), V(X + 3.6, -2.6, 0), a.res > 0 && a.res < 1 ? a.res : 1);
    });
  }

  // ---------- 3.1 designing a class: its attributes and behaviors, and one behavior decomposed ----------
  {
    const X = ST.design, dx = X - 2.45;
    const dg = asm('diagram', root, { title: "El diseño de la clase", sub: "atributos (datos) y comportamientos (métodos)" });
    part(dg, box(4.3, 6.4, 0.12, 0.05), { pal: 'board', tone: 'lo', name: "Diagrama de clase", pos: [dx, 0.45, -0.12] });
    for (const y of [2.95, 0.95]) setRod(rod(dg, { r: 0.015, pal: 'ink', tone: 'lo', name: "Divisor" }), V(dx - 2.1, y, 0.02), V(dx + 2.1, y, 0.02));
    let d = M.designAt(0);
    const D = M.DIAGRAM;
    const cm = t => ({ html: `<span class="c">// ${t}</span>` });
    L.push(mark(D.name, () => V(dx - 1.95, 3.25, 0.1), 'board'), ...code([cm('attributes'), ...D.attrs], dx - 1.95, 2.6), ...code([cm('behaviors'), ...D.behaviors], dx - 1.95, 0.6, { now: () => d.split > 0.5 ? 4 : -1 }));
    const dc = asm('decomp', root, { title: "Descomposición en métodos", sub: "un comportamiento mayor, tres métodos más pequeños" });
    const bx = X + 2.9, by = 2.4, ys = [1.0, -0.3, -1.6];
    part(dc, box(2.9, 0.7, 0.24, 0.06), { pal: 'paper', tone: 'mid', name: 'playRound()', pos: [bx, by, 0] });
    L.push(...code(['playRound()'], bx - 1.25, by));
    const cards = M.PARTS.map((p, i) => { const m = part(dc, box(2.5, 0.6, 0.2, 0.06), { pal: 'paper', tone: 'mid', name: p, pos: [bx + 0.2, by, -0.1] }); m.userData.home = null; return m; });
    const links = M.PARTS.map(p => rod(dc, { r: 0.018, pal: 'ink', tone: 'mid', name: `playRound llama a ${p}` })), spine = rod(dc, { r: 0.018, pal: 'ink', tone: 'mid', name: "playRound llama a" });
    L.push(...M.PARTS.flatMap((p, i) => code([p], bx - 0.9, 0, { now: () => d.k === i ? 0 : -1 }).map(lb => ({ ...lb, at: () => d.split > 0.6 ? wpos(cards[i], -0.9, 0, 0.12) : null }))),
      live(() => d.split > 0.6 ? V(bx, -2.55, 0) : null, () => "cada uno pequeño, con nombre, reutilizable", 'mark'));
    ups.push(s => {
      d = M.designAt(M.U(s, 'design'));
      cards.forEach((c, i) => { c.position.set(bx + 0.65, by + (ys[i] - by) * d.split, -0.1 + 0.1 * d.split); c.visible = d.split > 0.02; c.material = shadeMat(d.k === i ? 'base' : 'paper'); });
      setRod(spine, V(bx - 1.15, by - 0.36, 0), V(bx - 1.15, by - 0.36 + (ys[2] - by + 0.36) * d.split, 0)); spine.visible = d.split > 0.05;
      links.forEach((l, i) => { setRod(l, V(bx - 1.15, ys[i], 0), V(bx - 0.6, ys[i], 0)); l.visible = d.split > 0.95; });
    });
  }

  // ---------- 3.2 reliability: the same method tried under a variety of conditions ----------
  {
    const X = ST.impact, my = 2.05;
    const mg = asm('pct', root, { title: "El método bajo prueba", sub: "la división entera esconde un error" });
    part(mg, box(5.6, 1.9, 0.3, 0.06), { pal: 'paper', tone: 'mid', name: "percent", pos: [X, my, -0.15] });
    let t = M.impactAt(0);
    L.push(...code([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'], X - 2.6, my + 0.55, { lh: 0.29, now: () => t.k >= 0 && t.p > 0.3 && t.p < 0.6 ? 2 : -1 }));
    const tg = asm('tests', root, { title: "Las pruebas", sub: "los casos típicos pasan; otros fallan" });
    const xs = M.TESTS.map((_, i) => X - 3.6 + i * 1.8);
    const cards = M.TEST_RES.map((r, i) => { const m = part(tg, box(1.5, 0.8, 0.2, 0.06), { pal: 'paper', tone: 'mid', name: `Prueba percent(${r.a}, ${r.b})`, pos: [xs[i], -1.0, 0] }); m.userData.home = null; return m; });
    const tabs = M.TEST_RES.map((r, i) => { const m = part(tg, box(1.5, 0.14, 0.22, 0.03), { pal: r.pass ? 'blue' : 'red', tone: 'mid', name: r.pass ? "Pasó" : "Falló", pos: [xs[i], -1.5, 0] }); m.userData.home = null; return m; });
    const done = i => i < t.k || (i === t.k && t.p > 0.5);
    M.TEST_RES.forEach((r, i) => L.push(live(() => wpos(cards[i], 0, 0, 0.12), () => `${r.a}, ${r.b}`, 'val'),
      mark(`want ${r.e}`, () => V(xs[i], -1.75, 0.1), 'val grey'),
      live(() => done(i) ? V(xs[i], -2.25, 0.1) : null, () => r.pass ? blue(`obtuvo ${r.got} ✓`) : red(`obtuvo ${r.got} ✗`), 'val')));
    L.push(live(() => V(X, -3.2, 0), () => t.k < 0 ? '' : `fallaron ${M.TEST_RES.slice(0, t.k + (t.p > 0.5)).filter(r => !r.pass).length} de ${M.TESTS.length} pruebas`, 'mark'));
    ups.push(s => {
      t = M.impactAt(M.U(s, 'impact'));
      cards.forEach((c, i) => {
        const lift = i === t.k ? M.gb(t.p, 0.02, 0.3, 0.6, 0.9) : 0;
        c.position.y = -1.0 + lift * 1.45; tabs[i].visible = done(i);
      });
    });
  }

  // ---------- 3.3 encapsulation: private fields behind a wall, public methods as doors ----------
  {
    const X = ST.anatomy, sx = X + 2.45, sy = 0.2, W = 3.5, H = 3.0, wx = sx - W / 2;
    const sh = asm('shell', root, { title: "El objeto", sub: "campos private: accesibles solo desde dentro" });
    const wall = part(sh, box(W, H, 1.4, 0.08), { pal: 'paper', tone: 'mid', name: "El límite de la clase", pos: [sx, sy, -0.55], mat: shadeMat('paper', { opacity: 0.3 }) });
    let a = M.anatAt(0);
    const sc = cell(sh, L, { name: "private int score", label: "score", x: sx + 0.85, y: sy + 0.55, left: true, val: () => a.done > 0.5 ? red(String(M.P.s + M.ANAT.add)) : String(M.P.s) });
    cell(sh, L, { name: "private int lives", label: "lives", x: sx + 0.85, y: sy - 0.35, left: true, val: () => String(M.P.l) });
    L.push(mark('private', () => V(sx + 0.3, sy - H / 2 + 0.3, 0.2), 'val grey'), mark("Player", () => V(sx, sy + H / 2 + 0.3, 0)));
    const dr = asm('doors', root, { title: "Métodos public", sub: "la entrada desde otra clase" });
    const doors = [['getScore()', sy + 0.95], ['addPoints(int pts)', sy - 0.85]].map(([n, y]) => {
      part(dr, box(0.16, 0.62, 0.9, 0.04), { pal: 'blue', tone: 'mid', name: `public ${n}`, pos: [wx, y, -0.4] });
      L.push(...code([n], wx - 2.6, y + 0.45)); return y;
    });
    L.push(...code(M.ANAT_CALLS, X - 4.7, 3.3, { now: () => a.k }),
      live(() => a.hit > 0.3 || (a.k === 1 && a.bad > 0.95) ? V(X - 4.7, 2.3, 0.05) : null, () => red(`✗ ${M.ANAT_ERR}`), 'code'));
    const cg = asm('caller', root, { title: "Otra clase", sub: "el código que usa el objeto" });
    const tk = token(cg, L, 'red', () => `+${M.ANAT.add}`, "Quien llama");
    const S = V(X - 1.5, sy + 0.1, 0), Wl = V(wx - 0.3, sy + 0.25, 0), Dl = V(wx, doors[1], 0), C = V(sx + 0.85, sy + 0.55, 0);
    ups.push(s => {
      a = M.anatAt(M.U(s, 'anatomy'));
      if (a.k === 1) { fly(tk, S, Wl, a.bad, 0.3); tk.visible = a.bad > 0.01; }
      else if (a.k === 2 && a.good > 0) { const p = a.good; if (p < 0.6) fly(tk, S, Dl, p / 0.6, 0.2); else fly(tk, Dl, C, (p - 0.6) / 0.4, 0.4); tk.visible = p < 0.999; }
      else tk.visible = false;
    });
  }

  // ---------- 3.4 a constructor call: new makes the object, the parameters fill its fields ----------
  {
    const X = ST.ctor, ox = X + 3.0, oy = 2.0, fx = X + 3.0, fy = -1.45, vx = X - 3.9, vy = -1.7;
    let c = M.ctorAt(0);
    L.push(...code([M.CTOR_CALL], X - 4.7, 3.4, { now: () => c.line === 0 ? 0 : -1 }), ...code(M.CTOR, X - 4.7, 2.5, { now: () => c.line > 0 ? c.line : -1 }));
    const og = asm('cobj', root, { title: "El nuevo objeto", sub: "memoria reservada por new" });
    const O = slab(og, L, { title: "Player", fields: ['score', 'lives'], name: "El nuevo Player", vals: i => i ? (c.l > 0.98 ? red(String(M.P.l)) : '0') : (c.s > 0.98 ? red(String(M.P.s)) : '0') });
    O.g.position.set(ox, oy, 0);
    const fg = asm('cframe', root, { title: "La llamada al constructor", sub: "sus parámetros, mientras se ejecuta" });
    const F = slab(fg, L, { title: 'Player(int s, int l)', fields: ['s', 'l'], name: "Parámetros del constructor", vals: i => String(i ? M.P.l : M.P.s), frame: true, w: 2.9 });
    F.g.position.set(fx, fy, 0);
    const vg = asm('cvar', root, { title: "La variable p", sub: "recibe la referencia que devuelve new" });
    cell(vg, L, { name: "Variable p", label: 'p', x: vx, y: vy });
    const ar = ref(vg, 'red');
    const ts = token(fg, L, 'red', () => String(M.P.s)), tl = token(fg, L, 'red', () => String(M.P.l));
    ups.push(s => {
      c = M.ctorAt(M.U(s, 'ctor'));
      pop(O.g, c.obj * c.out); pop(F.g, c.frame);
      const rs = (i) => wpos(F.cells[i]), rf = i => wpos(O.cells[i]);
      if (c.frame > 0.5) { fly(ts, rs(0), rf(0), c.s < 1 ? c.s : 1, 0.6); fly(tl, rs(1), rf(1), c.l < 1 ? c.l : 1, 0.6); } else ts.visible = tl.visible = false;
      aim(ar, V(vx, vy, 0.2), V(vx, vy, 0.2).lerp(O.left(), c.ref * c.out), c.ref * c.out);
    });
  }

  // ---------- 3.4 no constructor written: the default constructor, and the default values ----------
  {
    const X = ST.defaults, ox = X + 2.9, oy = 0.6, vx = X - 3.9, vy = -2.5;
    let d = M.defaultsAt(0);
    L.push(...code(M.LAMP_CLASS, X - 4.7, 3.3), ...code([M.LAMP_CALL], X - 4.7, -0.3, { now: () => d.obj > 0 && d.out > 0.5 ? 0 : -1 }));
    const og = asm('lamp', root, { title: "El objeto Lamp", sub: "cada campo con el valor predeterminado de su tipo" });
    const O = slab(og, L, { title: "Lámpara", fields: M.LAMP.map(f => f.n), name: "El nuevo Lamp", vals: i => (d.k.k === i ? red : String)(M.LAMP[i].d), w: 2.7 });
    O.g.position.set(ox, oy, 0);
    L.push(live(() => d.k.k >= 0 && d.out > 0.5 ? V(ox, oy - O.h / 2 - 0.45, 0) : null, () => { const f = M.LAMP[d.k.k]; return `${f.t} → ${f.d}`; }, 'board'));
    const vg = asm('lvar', root, { title: "La variable m", sub: "hace referencia al nuevo Lamp" });
    cell(vg, L, { name: "Variable m", label: 'm', x: vx, y: vy });
    const ar = ref(vg, 'ink');
    ups.push(s => {
      d = M.defaultsAt(M.U(s, 'defaults'));
      pop(O.g, d.obj * d.out);
      aim(ar, V(vx, vy, 0.2), V(vx, vy, 0.2).lerp(O.left(), d.ref * d.out), d.ref * d.out);
    });
  }

  // ---------- 3.5 return: the value goes back, and the loop it was in stops ----------
  {
    const X = ST.ret, fx = X + 3.0, fy = 1.6, lx = X + 3.0, ly = -2.5;
    let r = M.retAt(0);
    const step = () => r.k >= 0 ? M.LV_TRACE[r.k] : null;
    L.push(...code(M.LEVEL, X - 4.7, 3.75, { lh: 0.3, now: () => step() && r.back < 0.5 ? step().line : -1 }),
      ...code([M.LEVEL_CALL], X - 4.7, -2.1, { now: () => r.k < 0 || r.back >= 0.5 ? 0 : -1 }));
    const fg = asm('lframe', root, { title: "La llamada levelFor(250)", sub: "su parámetro y su variable local" });
    const F = slab(fg, L, { title: 'levelFor(int points)', fields: ['points', 'level'], name: "Las variables de la llamada", frame: true, w: 3.0,
      vals: i => i ? (step() ? (step().line === 9 || step().line === 2 ? red : String)(String(step().level)) : '') : String(M.LV.points) });
    F.g.position.set(fx, fy, 0);
    L.push(live(() => step() && step().line === 5 && r.back < 0.5 ? V(fx, fy - F.h / 2 - 0.45, 0) : null, () => { const t = step(); return `${M.LV.points} < ${t.level * M.LV.step}: ${t.test ? red('true') : 'false'}`; }, 'val'));
    const rg = asm('lret', root, { title: "El valor devuelto", sub: "regresa a la llamada, y el ciclo se detiene" });
    cell(rg, L, { name: "Variable lv", label: "lv", x: lx, y: ly, val: () => r.back > 0.98 ? red(String(M.LV_RET)) : '' });
    const tk = token(rg, L, 'red', () => String(M.LV_RET), "Valor de retorno");
    ups.push(s => {
      r = M.retAt(M.U(s, 'ret'));
      pop(F.g, (r.k >= 0 ? 1 : 0) * (1 - ss(0.82, 0.9, M.U(s, 'ret'))));
      if (r.back > 0 && r.back < 1) fly(tk, V(fx + 0.5, fy + F.row(1), 0), V(lx, ly, 0), r.back, 0.4); else tk.visible = false;
    });
  }

  // ---------- 3.5 accessor and mutator: one changes a field, the other hands back a copy ----------
  {
    const X = ST.accmut, ox = X + 2.9, oy = 1.4, px = X - 3.9, py = -0.9, sx = X - 3.9, sy = -2.6;
    let a = M.accmutAt(0);
    const now = () => M.amNow(a);
    L.push(...code(M.AM_CALLS, X - 4.7, 3.2, { now: () => a.k }));
    const og = asm('amobj', root, { title: "El objeto Player", sub: "score y lives, que solo cambian mediante sus métodos" });
    const O = slab(og, L, { title: "Player", fields: ['score', 'lives'], name: "Objeto Player", vals: i => { const v = i ? now().lives : now().score, ch = a.k === (i ? 3 : 1) && a.p > 0.45; return ch ? red(String(v)) : String(v); } });
    O.g.position.set(ox, oy, 0);
    const vg = asm('amvars', root, { title: "Las variables de quien llama", sub: "p, una referencia; s, un int" });
    cell(vg, L, { name: "Variable p", label: 'p', x: px, y: py });
    cell(vg, L, { name: "Variable s", label: 's', x: sx, y: sy, val: () => a.k >= 2 && (a.k > 2 || a.p > 0.75) ? red(String(M.AM_TRACE[2].s)) : '' });
    const ar = ref(vg, 'ink');
    const tAdd = token(og, L, 'red', () => `+${M.AM.add}`, "Argumento"), tCopy = token(vg, L, 'red', () => String(M.AM_TRACE[2].s), "Copia de score");
    L.push(live(() => a.k >= 1 && a.out > 0.5 ? V(X - 0.4, -3.55, 0) : null, () => ['', "modificador: addPoints cambia score", "método de acceso: getScore devuelve una copia de score", "modificador: loseLife cambia lives"][a.k], 'board'));
    ups.push(s => {
      a = M.accmutAt(M.U(s, 'accmut'));
      pop(O.g, (a.k >= 0 ? ss(0, 0.3, a.k === 0 ? a.p : 1) : 0) * a.out);
      aim(ar, V(px, py, 0.2), V(px, py, 0.2).lerp(O.left(), (a.k === 0 ? ss(0.3, 0.6, a.p) : a.k > 0 ? 1 : 0) * a.out), a.out * (a.k >= 0 ? 1 : 0));
      if (a.k === 1 && a.p < 0.5) fly(tAdd, V(X - 1.2, 2.8, 0), wpos(O.cells[0]), a.p / 0.5, 0.6); else tAdd.visible = false;
      if (a.k === 2 && a.p < 0.75) fly(tCopy, wpos(O.cells[0]), V(sx, sy, 0), a.p / 0.75, 0.6); else tCopy.visible = false;
    });
  }

  // ---------- 3.5 a primitive argument: the parameter gets a copy of the value ----------
  {
    const X = ST.prim, ox = X + 3.0, oy = 2.5, fx = X + 3.0, fy = -1.5, px = X - 3.9, py = -1.4, bx = X - 3.9, by = -3.0;
    let r = M.primAt(0);
    const st = () => r.k < 0 ? { c: -1, m: -1 } : M.PR_STEPS[r.k];
    L.push(...code(M.PR_METHOD, X - 4.7, 3.7, { lh: 0.3, now: () => st().m }), ...code(M.PR_CALLS, X - 4.7, 1.45, { lh: 0.3, now: () => st().m < 0 || st().m === 0 ? st().c : -1 }));
    const og = asm('pobj', root, { title: "El objeto Player", sub: "su score recibe el bonus" });
    const O = slab(og, L, { title: "Player", fields: ['score', 'lives'], name: "Objeto Player", vals: i => i ? String(M.P.l) : (r.k > 3 || (r.k === 3 && r.p > 0.6) ? (r.k === 3 ? red : String)(String(M.PR_SCORE)) : String(M.P.s)) });
    O.g.position.set(ox, oy, 0);
    const cg = asm('pcaller', root, { title: "Las variables de quien llama", sub: "bonus conserva su valor" });
    cell(cg, L, { name: "Variable p", label: 'p', x: px, y: py });
    cell(cg, L, { name: "Variable bonus", label: 'bonus', x: bx, y: by, val: () => r.k >= 1 ? (r.k === 6 ? red : String)(String(M.PR.bonus)) : '' });
    const ar = ref(cg, 'ink');
    const fg = asm('pframe', root, { title: "La llamada addPoints(bonus)", sub: "pts: una copia de bonus" });
    const F = slab(fg, L, { title: 'addPoints(int pts)', fields: ['pts'], name: "Parámetro pts", frame: true, w: 2.9,
      vals: () => r.k === 4 && r.p > 0.4 || r.k === 5 ? red('0') : r.k >= 2 && (r.k > 2 || r.p > 0.7) ? String(M.PR.bonus) : '' });
    F.g.position.set(fx, fy, 0);
    const tCopy = token(cg, L, 'red', () => String(M.PR.bonus), "Copia de bonus"), tAdd = token(fg, L, 'red', () => `+${M.PR.bonus}`, "pts se suma a score");
    L.push(live(() => r.k === 6 && r.p > 0.3 && r.out > 0.5 ? V(bx + 2.2, by, 0) : null, () => `prints ${M.PR_PRINT}`, 'board'));
    ups.push(s => {
      r = M.primAt(M.U(s, 'prim'));
      pop(O.g, (r.k >= 0 ? 1 : 0) * r.out);
      aim(ar, V(px, py, 0.2), V(px, py, 0.2).lerp(O.left(), (r.k >= 0 ? ss(0.3, 0.7, r.k === 0 ? r.p : 1) : 0) * r.out), r.out * (r.k >= 0 ? 1 : 0));
      pop(F.g, r.k >= 2 && r.k <= 5 ? (r.k === 5 ? 1 - ss(0.3, 0.8, r.p) : r.k === 2 ? ss(0, 0.25, r.p) : 1) : 0);
      if (r.k === 2 && r.p > 0.25 && r.p < 0.7) fly(tCopy, V(bx, by, 0), wpos(F.cells[0]), (r.p - 0.25) / 0.45, 0.8); else tCopy.visible = false;
      if (r.k === 3 && r.p < 0.6) fly(tAdd, wpos(F.cells[0]), wpos(O.cells[0]), r.p / 0.6, 0.5); else tAdd.visible = false;
    });
  }

  // ---------- 3.6 a reference argument: a second arrow to the same object ----------
  {
    const X = ST.ref, ax = X + 3.1, ay = 1.35, bx = X + 3.1, by = -1.95, px = X - 3.9, py = -1.4, fx = X + 0.0, fy = -2.75;
    let r = M.refAt(0);
    const st = () => r.k < 0 ? { c: -1, m: -1 } : M.REF_STEPS[r.k];
    L.push(...code(M.REF_METHOD, X - 4.7, 3.75, { lh: 0.3, now: () => st().m }), ...code(M.REF_CALLS, X - 4.7, 1.2, { lh: 0.3, now: () => st().m <= 0 ? st().c : -1 }));
    const og = asm('rA', root, { title: "El Player de quien llama", sub: "el objeto de p: cambiado mediante q" });
    const A = slab(og, L, { title: "Player", fields: ['score', 'lives'], name: "el Player de p", vals: i => i ? String(M.P.l) : (r.k > 2 || (r.k === 2 && r.p > 0.5) ? (r.k === 2 || r.k === 6 ? red : String)(String(M.REF_PRINT)) : String(M.P.s)) });
    A.g.position.set(ax, ay, 0);
    const bg = asm('rB', root, { title: "Un segundo Player", sub: "creado dentro de train; se pierde cuando regresa" });
    const B = slab(bg, L, { title: "Player", fields: ['score', 'lives'], name: "El nuevo Player", vals: i => i ? String(M.REF.l2) : (r.k > 4 || (r.k === 4 && r.p > 0.5) ? red(String(M.REF_B)) : String(M.REF.s2)) });
    B.g.position.set(bx, by, 0);
    const pg = asm('rp', root, { title: "La variable p", sub: "sigue haciendo referencia a su Player" });
    cell(pg, L, { name: "Variable p", label: 'p', x: px, y: py });
    const pa = ref(pg, 'ink', "la referencia de p");
    const fg = asm('rframe', root, { title: "La llamada train(p)", sub: "q: una copia de la referencia" });
    const F = slab(fg, L, { title: 'train(Player q)', fields: ['q'], name: "Parámetro q", frame: true, w: 2.7 });
    F.g.position.set(fx, fy, 0);
    const qa = ref(fg, 'red', "la referencia de q");
    L.push(live(() => r.k === 6 && r.p > 0.3 && r.out > 0.5 ? V(X - 4.7, -0.1, 0.05) : null, () => `prints ${M.REF_PRINT}`, 'board'));
    ups.push(s => {
      r = M.refAt(M.U(s, 'ref'));
      pop(A.g, (r.k >= 0 ? 1 : 0) * r.out);
      const pf = V(px, py, 0.2);
      aim(pa, pf, pf.clone().lerp(A.left(), (r.k >= 0 ? ss(0.3, 0.7, r.k === 0 ? r.p : 1) : 0) * r.out), r.out * (r.k >= 0 ? 1 : 0));
      const fr = r.k >= 1 && r.k <= 5 ? (r.k === 5 ? 1 - ss(0.2, 0.7, r.p) : r.k === 1 ? ss(0, 0.3, r.p) : 1) : 0;
      pop(F.g, fr);
      pop(B.g, r.k >= 3 && r.k <= 5 ? (r.k === 3 ? ss(0, 0.35, r.p) : r.k === 5 ? 1 - ss(0.2, 0.7, r.p) : 1) : 0);
      const qf = wpos(F.cells[0], 0, 0, 0.2), toA = r.k === 1 ? ss(0.35, 0.8, r.p) : 1, swing = r.k === 3 ? ss(0.4, 0.85, r.p) : r.k > 3 ? 1 : 0;
      const tgt = A.left().lerp(B.left(), swing);
      aim(qa, qf, qf.clone().lerp(tgt, toA), fr > 0.6 ? 1 : 0);
    });
  }

  // ---------- 3.6 returning a reference: the caller gets an arrow to the same object, not a copy ----------
  {
    const X = ST.retref, tx = X - 3.9, ty = -0.9, cx = X - 3.9, cy = -2.7, Tx = X + 0.2, Ty = -0.55, Px = X + 3.4, Py = -1.6;
    let r = M.retrefAt(0);
    L.push(...code(["public Player getCaptain()", '{', "  return captain;", '}'], X - 4.7, 3.75, { lh: 0.3, now: () => r.k === 1 && r.p < 0.5 ? 2 : -1 }),
      ...code(M.RR_CALLS, X - 4.7, 1.9, { lh: 0.3, now: () => r.k }));
    const tg = asm('team', root, { title: "El objeto Team", sub: "su campo captain guarda una referencia" });
    const Tm = slab(tg, L, { title: "Team", fields: ['captain'], name: "Objeto Team", w: 2.6 });
    Tm.g.position.set(Tx, Ty, 0);
    const pg = asm('captain', root, { title: "El capitán", sub: "un Player, con dos flechas hacia él" });
    const P = slab(pg, L, { title: "Player", fields: ['score', 'lives'], name: "El Player capitán", vals: i => i ? String(M.RR.l) : (r.k > 2 || (r.k === 2 && r.p > 0.5) ? (r.k === 2 ? red : String)(String(M.RR_PRINT)) : String(M.RR.s)) });
    P.g.position.set(Px, Py, 0);
    const vg = asm('rvars', root, { title: "Las variables de quien llama", sub: "t y c, ambas referencias" });
    cell(vg, L, { name: "Variable t", label: 't', x: tx, y: ty }); const cc = cell(vg, L, { name: "Variable c", label: 'c', x: cx, y: cy });
    const ta = ref(vg, 'ink', "la referencia de t"), ka = ref(tg, 'ink', "la referencia de captain"), ca = ref(vg, 'red', "la referencia de c");
    L.push(live(() => r.k === 3 && r.p > 0.3 && r.out > 0.5 ? V(X - 0.2, -3.4, 0) : null, () => `imprime ${M.RR_PRINT}: el capitán del equipo también cambió`, 'board'));
    ups.push(s => {
      r = M.retrefAt(M.U(s, 'retref'));
      const m = (r.k >= 0 ? ss(0, 0.35, r.k === 0 ? r.p : 1) : 0) * r.out;
      pop(Tm.g, m); pop(P.g, m);
      const tf = V(tx, ty, 0.2); aim(ta, tf, tf.clone().lerp(Tm.left(), ss(0.4, 0.8, r.k === 0 ? r.p : r.k > 0 ? 1 : 0) * r.out), m);
      const kf = wpos(Tm.cells[0], 0, 0, 0.2); aim(ka, kf, kf.clone().lerp(P.left(), m), m > 0.6 ? 1 : 0);
      const cf = V(cx, cy, 0.2), g = r.k === 1 ? ss(0.4, 0.9, r.p) : r.k > 1 ? 1 : 0; aim(ca, cf, cf.clone().lerp(P.left(P.h / 2 - 0.55), g * r.out), g * r.out);
      cc.visible = r.k >= 1;
    });
  }

  // ---------- 3.7 a class variable: one cell on the class, shared by every object ----------
  {
    const X = ST.statv, bx = X - 2.55, by = 1.3, ys = [2.45, 0, -2.45], kx = X - 0.9, ky = -0.6;
    const cp = asm('classplate', root, { title: "La clase", sub: "count vive aquí, una sola vez" });
    part(cp, box(4.9, 5.2, 0.12, 0.05), { pal: 'board', tone: 'lo', name: "clase Player", pos: [bx, by, -0.12] });
    let st = M.statvAt(0);
    const made = () => st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0);
    L.push(...code(M.COUNT_CLASS, X - 4.75, 3.65, { lh: 0.3, now: () => st.k >= 0 && st.p > 0.4 && st.p < 0.6 ? 10 : -1 }), ...code(M.STAMP_CALLS, X - 4.75, -1.95, { now: () => st.k }));
    const kg = asm('countcell', root, { title: "La variable de clase count", sub: "static: una copia para toda la clase" });
    cell(kg, L, { name: "static int count", label: "count", x: kx, y: ky, pal: 'blue', val: () => (st.k >= 0 && st.p > 0.5 && st.p < 0.95 ? red : String)(String(M.countAfter(made()) * (st.out > 0.5 ? 1 : 0))) });
    const og = asm('sobjs', root, { title: "Los objetos", sub: "cada uno tiene su propio score y lives; ninguno tiene un count" });
    const objs = M.STAMP.map((o, k) => slab(og, L, { title: "Player", fields: ['score', 'lives'], name: `Objeto ${o.v}`, vals: i => String(i ? o.l : o.s) }));
    const home = V(bx, by, 0.2);
    ups.push(s => {
      st = M.statvAt(M.U(s, 'statv'));
      objs.forEach((O, k) => {
        const p = k < st.k ? 1 : k === st.k ? st.p : 0, slide = ss(0, 0.45, p);
        O.g.position.lerpVectors(home, V(X + 3.6, ys[k], 0), slide); pop(O.g, (0.25 + 0.75 * slide) * (p > 0 ? 1 : 0) * st.out);
      });
    });
  }

  // ---------- 3.7 class methods: count is in reach; an object's fields only through a parameter ----------
  {
    const X = ST.statm, bx = X - 2.55, by = 1.25, ys = [2.45, 0, -2.45], kx = X - 0.9, ky = -0.75, qx = X + 0.75, qy = -2.6;
    const cp = asm('smclass', root, { title: "La clase", sub: "sus métodos static y su count" });
    part(cp, box(4.9, 5.3, 0.12, 0.05), { pal: 'board', tone: 'lo', name: "clase Player", pos: [bx, by, -0.12] });
    let st = M.statmAt(0);
    L.push(...code(M.STATM, X - 4.75, 3.55, { lh: 0.29, now: () => st.k >= 0 ? M.STATM_LINES[st.k] : -1 }));
    const kc = cell(cp, L, { name: "static int count", label: "count", x: kx, y: ky, pal: 'blue', val: () => String(M.countAfter(M.STAMP.length)) });
    const og = asm('smobjs', root, { title: "Los objetos", sub: "¿el score de cuál? un método de clase no tiene un objeto propio" });
    const objs = M.STAMP.map((o, k) => { const O = slab(og, L, { title: "Player", fields: ['score', 'lives'], name: `Objeto ${o.v}`, vals: i => i ? String(o.l) : (st.k === 2 && k === 1 && st.reach > 0.9 ? red(String(o.s)) : String(o.s)) }); O.g.position.set(X + 3.6, ys[k], 0); return O; });
    L.push(...M.STAMP.map((o, k) => mark(o.v, () => V(X + 3.6 - 1.6, ys[k] + 0.75, 0), 'val grey')));
    const mg = asm('smreach', root, { title: "A qué puede acceder un método de clase", sub: "variables de clase; campos de instancia solo mediante un parámetro" });
    const reach = ref(mg, 'blue', "Acceso"), bad = ref(mg, 'red', "Acceso rechazado");
    const qc = cell(mg, L, { name: "Parámetro q", label: 'q', x: qx, y: qy }), qa = ref(mg, 'ink', "la referencia de q");
    L.push(...M.STAMP.map((o, k) => live(() => st.k === 1 && st.reach > 0.8 ? wpos(objs[k].cells[0], 0.75, 0, 0.2) : null, () => red('?'), 'vec')),
      live(() => st.k < 0 ? null : V(X - 2.55, -1.85, 0), () => st.reach < 0.8 ? '' : [blue(`✓ count es de la clase: ${M.countAfter(M.STAMP.length)}`), red("✗ ¿el score de qué objeto?"), blue(`✓ 2 * ${M.STAMP[1].s} = ${M.STATM_DOUBLED}`)][st.k], 'val'));
    ups.push(s => {
      st = M.statmAt(M.U(s, 'statm'));
      const ly = k => 3.55 - M.STATM_LINES[k] * 0.29, from = k => V(X - 1.3, ly(k), 0.3);
      if (st.k === 0) aim(reach, from(0), from(0).lerp(wpos(kc, 0.55, 0, 0.2), st.reach), st.reach);
      else if (st.k === 2) aim(reach, from(2), from(2).lerp(V(qx - 0.55, qy, 0.2), st.reach), st.reach);
      else reach.visible = false;
      if (st.k === 1) aim(bad, from(1), from(1).lerp(V(X + 1.2, 0.3, 0.3), st.reach), st.reach); else bad.visible = false;
      qc.visible = st.k === 2; aim(qa, V(qx, qy, 0.2), V(qx, qy, 0.2).lerp(objs[1].left(), st.k === 2 ? 1 : 0), st.k === 2 ? 1 : 0);
    });
  }

  // ---------- 3.8 scope: parameters and locals appear with their block and vanish after it ----------
  {
    const X = ST.scope, ox = X + 3.0, oy = 2.55, fx = X + 2.55, fy = -1.45, FW = 3.9, FH = 2.9;
    let r = M.scopeAt(0);
    const t = () => r.k < 0 ? null : M.SC_TRACE[r.k];
    L.push(...code(M.BONUS, X - 4.7, 3.7, { now: () => t() ? t().line : -1 }), ...code([M.SC_CALL], X - 4.7, -0.3, { now: () => r.k < 0 || r.k === M.SC_TRACE.length - 1 ? 0 : -1 }));
    const og = asm('sobj', root, { title: "El objeto Player", sub: "su campo score dura más que la llamada" });
    const O = slab(og, L, { title: "Player", fields: ['score', 'lives'], name: "Objeto Player", vals: i => i ? String(M.P.l) : (t() && t().line >= 7 ? (t().line === 7 ? red : String)(String(M.SC_SCORE)) : String(M.P.s)) });
    O.g.position.set(ox, oy, 0);
    const fg = asm('sframe', root, { title: "La llamada addBonus(3)", sub: "level y bonus: existen hasta que regresa" });
    const fr = new THREE.Group(); fg.add(fr); fr.position.set(fx, fy, 0);
    const fb = part(fr, box(FW, FH, 0.06, 0.06), { pal: 'base', tone: 'lo', name: "Las variables de addBonus", pos: [0, 0, -0.16], mat: shadeMat('base', { opacity: 0.55 }) }); fb.userData.home = null;
    const has = n => t() && t()[n] !== undefined && t().line !== 8;
    const v = (n, line) => () => has(n) ? (t().line === line ? red : String)(String(t()[n])) : '';
    const lc = cell(fr, L, { name: "Parámetro level", label: "level", x: -1.15, y: 0.3, val: v('level', 0) });
    const bc = cell(fr, L, { name: "Variable local bonus", label: 'bonus', x: 0.2, y: 0.3, val: v('bonus', 5) });
    const blk = new THREE.Group(); fr.add(blk); blk.position.set(0.85, -0.6, 0);
    part(blk, box(1.8, 1.25, 0.05, 0.05), { pal: 'base', tone: 'lo', name: "El bloque for", pos: [0, 0, -0.1], mat: shadeMat('base', { opacity: 0.6 }) }).userData.home = null;
    const kc = cell(blk, L, { name: "Variable de ciclo k", label: 'k', x: 0, y: -0.2, val: v('k', 3) });
    L.push(live(() => vis(fb) ? wpos(fb, -FW / 2 + 0.14, FH / 2 - 0.28, 0.2) : null, () => 'addBonus(int level)', 'code'),
      live(() => vis(kc) ? wpos(kc, -0.82, 0.45, 0.2) : null, () => 'for', 'code'));
    ups.push(s => {
      r = M.scopeAt(M.U(s, 'scope'));
      pop(O.g, r.out);
      const n = t();
      pop(fr, n ? (n.line === 8 ? 1 - ss(0.2, 0.8, r.p) : n.line === 0 ? ss(0, 0.4, r.p) : 1) : 0);
      lc.visible = !!n; bc.visible = has('bonus') || (n && n.line === 8 && r.p < 0.2);
      pop(blk, has('k') ? (n.test === false ? 1 - ss(0.5, 0.9, r.p) : 1) : 0);
    });
  }

  // ---------- 3.8–3.9 a parameter shadowing a field; this.score names the field ----------
  {
    const X = ST.shadow, ox = X + 3.0, oy = 2.0, fx = X + 2.7, fy = -1.75, vx = X - 3.9, vy = -2.2;
    let c = M.shadowAt(0), fix = 0;
    const on = () => fix > 0.5;
    L.push(...code(M.SHADOW, X - 4.7, 3.3, { hide: () => on(), now: () => c.line > 0 ? c.line : -1 }), ...code(M.THIS, X - 4.7, 3.3, { hide: () => !on(), now: () => c.line > 0 ? c.line : -1 }),
      ...code(M.SH_CALLS, X - 4.7, 0.9, { now: () => c.line === 0 ? 0 : c.ref > 0.5 && c.out > 0.5 ? 1 : -1 }),
      live(() => c.ref > 0.5 && c.out > 0.5 ? V(X - 4.7, -0.1, 0.05) : null, () => `prints ${on() ? M.SH_PRINT[1] : M.SH_PRINT[0]}`, 'board'));
    const og = asm('shobj', root, { title: "El nuevo Player", sub: "sus campos: asignados, o dejados en 0" });
    const O = slab(og, L, { title: "Player", fields: ['score', 'lives'], name: "El nuevo Player", vals: i => { const set = i ? c.l > 0.98 : c.s > 0.98; return on() && set ? red(String(i ? M.P.l : M.P.s)) : '0'; } });
    O.g.position.set(ox, oy, 0);
    const fg = asm('shframe', root, { title: "Los parámetros del constructor", sub: "llamados score y lives, como los campos" });
    const F = slab(fg, L, { title: 'Player(int score, int lives)', fields: ['this', 'score', 'lives'], name: "Parámetros del constructor", frame: true, w: 3.9,
      vals: i => i === 0 ? '' : String(i === 2 ? M.P.l : M.P.s) });
    F.g.position.set(fx, fy, 0);
    const ta = ref(fg, 'blue', "this: el objeto actual");
    const vg = asm('shvar', root, { title: "La variable p", sub: "recibe la referencia" });
    cell(vg, L, { name: "Variable p", label: 'p', x: vx, y: vy });
    const pa = ref(vg, 'ink');
    const ts = token(fg, L, 'red', () => String(M.P.s)), tl = token(fg, L, 'red', () => String(M.P.l));
    ups.push((s, look) => {
      fix = look.fix || 0;
      c = M.shadowAt(M.U(s, 'shadow'));
      pop(O.g, c.obj * c.out); pop(F.g, c.frame);
      F.cells[0].visible = on() && c.frame > 0.6;
      const tf = wpos(F.cells[0], 0, 0, 0.2);
      aim(ta, tf, wpos(O.s, 0.6, -O.h / 2 - 0.03, 0.2), on() && c.frame > 0.6 ? 1 : 0);
      const go = (tk, i, p) => { if (c.frame > 0.6 && p > 0 && p < 1) fly(tk, wpos(F.cells[i + 1]), on() ? wpos(O.cells[i]) : wpos(F.cells[i + 1]), p, on() ? 0.6 : 1.1); else tk.visible = false; };
      go(ts, 0, c.s); go(tl, 1, c.l);
      const pf = V(vx, vy, 0.2); aim(pa, pf, pf.clone().lerp(O.left(), c.ref * c.out), c.ref * c.out);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
