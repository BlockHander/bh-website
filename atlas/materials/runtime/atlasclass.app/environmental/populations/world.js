// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for the diet curves, survivorship, overshoot, growth, doubling and the
// demographic transition; paper solids for the breeding season, the age pyramids, the generations and the
// population tank.
// Colour code: red for what the page is about (the specialist, the r-strategist's young, Type III, the overshooting
// population, the newest births, the growth between the two rates), blue for a second quantity (food, the
// K-strategist's young, Type I, women of childbearing age, replacement level, the population's size).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region, V } from '../kit.js';
import { part, box, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { niche: 0, rk: 26, surv: 52, over: 78, grow: 104, ages: 130, tfr: 156, rni: 182, dtm: 208 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// a dashed horizontal line on board B at height y, from x a to b
const dashH = (B, y, a, b, step) => { const s = []; for (let x = a; x < b - 1e-9; x += step) s.push(...B.P(x, y, 0.01).toArray(), ...B.P(Math.min(x + step / 2, b), y, 0.01).toArray()); return s; };
const dashV = (B, x, a, b, step) => { const s = []; for (let y = a; y < b - 1e-9; y += step) s.push(...B.P(x, y, 0.01).toArray(), ...B.P(x, Math.min(y + step / 2, b), 0.01).toArray()); return s; };
// up to n small spheres in rows of `cols` from the lower-left corner o, spacing d; returns shown => void
function crowd(parent, n, cols, o, d, { pal = 'ink', r = 0.08, name = 'Individual' } = {}) {
  const geo = new THREE.SphereGeometry(r, 12, 8);
  const list = Array.from({ length: n }, (_, k) => {
    const m = mover(parent, geo, { pal, tone: 'mid', name });
    m.position.set(o.x + (k % cols) * d, o.y + Math.floor(k / cols) * d, o.z); m.visible = false; return m;
  });
  const show = shown => list.forEach((m, k) => { m.visible = k < shown; });
  show.list = list;
  return show;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- 3.1 a specialist's narrow diet and a generalist's broad one; a die-off strikes one food ----------
  {
    const x0 = ST.niche, N = M.NICHE;
    const B = graphBoard(root, { at: [x0 - 6.4, -1.6, 0], x: [0, 10], y: [0, 70], unit: [0.72, 0.068], grid: [1, 10], ticks: [1, 10] });
    const sg = asm('spec', root, { title: 'The specialist', sub: `a narrow niche: ${Math.round(100 * Math.max(...M.DIET.spec))}% of its diet is one food` });
    curve(B, sg, x => M.dietCurve('spec', x), 0, 10, { pal: 'red', r: 0.045, name: 'Specialist’s diet' });
    const gg = asm('gen', root, { title: 'The generalist', sub: 'a broad niche: many foods, none essential' });
    curve(B, gg, x => M.dietCurve('gen', x), 0, 10, { pal: 'ink', r: 0.045, name: 'Generalist’s diet' });
    // the food itself: one block per food type under the graph, its height the share still standing
    const fg = asm('food', root, { title: 'The food supply', sub: 'ten food types; block height is how much is left' });
    const bh = 1.3, by = B.P(0, 0).y - 0.75 - bh;
    const blocks = Array.from({ length: N.types }, (_, i) => mover(fg, box(0.54, 1, 0.5, 0.03), { pal: 'blue', tone: 'mid', name: `Food type ${i + 1}` }));
    part(fg, box(N.types * B.ux + 0.2, 0.06, 0.7, 0.02), { pal: 'base', tone: 'lo', pos: [B.P(5, 0).x, by - 0.03, 0], name: 'Ground' });
    const sp = asm('specpop', root, { title: 'Specialists', sub: `each dot is one animal; ${N.full} when food is plentiful` });
    const gp = asm('genpop', root, { title: 'Generalists', sub: `each dot is one animal; ${N.full} when food is plentiful` });
    const showS = crowd(sp, N.full, 5, V(x0 + 2.3, -0.6, 0), 0.3, { pal: 'red', name: 'Specialist' });
    const showG = crowd(gp, N.full, 5, V(x0 + 4.4, -0.6, 0), 0.3, { pal: 'ink', name: 'Generalist' });
    labels.push(...B.tickLabels({ xName: 'food type', yName: '% of diet', xTicks: false }),
      ...Array.from({ length: N.types }, (_, i) => mark(`${i + 1}`, () => B.P(i + 0.5, 0).add(V(0, -0.3, 0)), 'tick')),
      mark('specialist', () => B.P(N.spec.mu, M.dietCurve('spec', N.spec.mu)).add(V(1.2, 0.1, 0))),
      mark('generalist', () => B.P(7.6, M.dietCurve('gen', 7.6)).add(V(0.3, 0.5, 0))),
      mark('food left', () => V(B.P(0, 0).x - 0.9, by + bh / 2, 0), 'tick'),
      mark('specialists', () => V(x0 + 2.9, -1.0, 0), 'tick'), mark('generalists', () => V(x0 + 5.0, -1.0, 0), 'tick'));
    ups.push(s => {
      const d = M.dieOff(s.c);
      blocks.forEach((m, i) => { const h = bh * Math.max(M.avail(i, d), 0.02); m.scale.set(1, h, 1); m.position.set(B.P(i + 0.5, 0).x, by + h / 2, 0); });
      showS(Math.round(N.full * M.food('spec', d))); showG(Math.round(N.full * M.food('gen', d)));
    });
  }

  // ---------- 3.2 one breeding season: many small young left to chance, or a few large young raised with care ----------
  {
    const x0 = ST.rk, R = M.RK, ball = new THREE.SphereGeometry(1, 20, 14);
    const nest = (dx, key, title, sub, size) => {
      const g = asm(key, root, { title, sub });
      part(g, cyl0(3.0, 0.12), { pal: 'base', tone: 'lo', pos: [x0 + dx, -0.06, 0], name: 'Habitat' });
      const p = part(g, ball, { pal: 'dark', tone: 'mid', pos: [x0 + dx, size * 0.6, 0], name: 'Parent' }); p.scale.set(size * 1.3, size * 0.6, size * 0.8);
      return g;
    };
    function cyl0(r, h) { return new THREE.CylinderGeometry(r, r, h, 48); }
    nest(-3.6, 'rpar', 'An r-selected parent', `${R.r.young} young in a season, no care`, 0.35);
    nest(3.6, 'kpar', 'A K-selected parent', `${R.K.young} young, raised for a long time`, 0.75);
    const rg = asm('ryoung', root, { title: 'r-selected young', sub: `many, small, on their own: ${R.r.live} of ${R.r.young} survive` });
    const kg = asm('kyoung', root, { title: 'K-selected young', sub: `few, large, cared for: ${R.K.live} of ${R.K.young} survive` });
    const ry = Array.from({ length: R.r.young }, (_, j) => ({ j, m: mover(rg, ball, { pal: 'red', tone: 'hi', name: 'Young' }), a: j * 2.39996, d: 1.0 + 1.6 * M.frac(j * 0.377) }));
    const ky = Array.from({ length: R.K.young }, (_, j) => ({ j, m: mover(kg, ball, { pal: 'blue', tone: 'hi', name: 'Young' }) }));
    labels.push(mark('r-selected', () => V(x0 - 3.6, 2.2, -1), 'board'), mark('K-selected', () => V(x0 + 3.6, 2.2, -1), 'board'));
    ups.push(s => {
      const u = M.season(s.c), out = M.smooth(0.12, 0.26, u), fade = 1 - M.smooth(0.92, 1, u);
      ry.forEach(Y => {
        const dies = M.rDies(Y.j), alive = M.smooth(0.08, 0.12, u) * (1 - M.smooth(dies, dies + 0.05, u));
        const grow = Y.j < R.r.live ? 0.07 + 0.11 * M.smooth(0.3, 0.9, u) : 0.07;
        const r = Y.d * out + (Y.j < R.r.live ? 0.4 * M.smooth(0.3, 0.9, u) : 0);
        Y.m.position.set(x0 - 3.6 + r * Math.cos(Y.a), grow, r * Math.sin(Y.a) * 0.8);
        Y.m.scale.setScalar(Math.max(grow * alive * fade, 1e-3));
      });
      ky.forEach(Y => {
        const a = Y.j * Math.PI + 2 * Math.PI * u, rr = 1.1 + 0.25 * M.smooth(0.2, 0.9, u), z = 0.12 + 0.2 * M.smooth(0.15, 0.9, u);
        Y.m.position.set(x0 + 3.6 + rr * Math.cos(a), z, rr * Math.sin(a) * 0.7);
        Y.m.scale.setScalar(Math.max(z * M.smooth(0.08, 0.12, u) * fade, 1e-3));
      });
    });
  }

  // ---------- 3.3 survivorship curves of 1000 born, on a log scale, drawn as the cohort ages ----------
  {
    const B = graphBoard(root, { at: [ST.surv - 4.6, -2.8, 0], x: [0, 100], y: [0, 3], unit: [0.09, 1.6], grid: [10, 1], ticks: [20, 1] });
    const pals = { one: 'blue', two: 'ink', three: 'red' }, live = [];
    for (const T of M.SURV.types) {
      const g = asm(T.key, root, { title: `${T.name} survivorship`, sub: T.eg });
      const lc = liveCurve(B, g, { pal: pals[T.key], r: 0.045, name: T.name });
      const hd = mover(g, new THREE.SphereGeometry(0.11, 20, 14), { pal: pals[T.key], tone: 'hi', name: `${T.name}: survivors now` });
      live.push({ T, lc, hd });
    }
    labels.push(...B.tickLabels({ xName: 'age (% of lifespan)', yName: 'survivors (log scale)', skipY: [1, 2, 3] }),
      ...[1, 2, 3].map(y => mark(`${10 ** y}`, () => B.P(0, y).add(V(-0.3, 0, 0)), 'tick')), mark('1', () => B.P(0, 0).add(V(-0.25, 0, 0)), 'tick'),
      mark('Type I', () => B.P(78, Math.log10(M.survivors(6, 78))).add(V(0.5, 0.25, 0))),
      mark('Type II', () => B.P(45, Math.log10(M.survivors(1, 45))).add(V(0.4, 0.3, 0))),
      mark('Type III', () => B.P(18, Math.log10(M.survivors(0.25, 18))).add(V(-0.2, -0.35, 0))));
    ups.push(s => {
      const a = Math.max(M.survAge(s.c), 0.3);
      for (const L of live) { const f = x => Math.log10(M.survivors(L.T.k, x)); L.lc.set(f, 0, a); putAt(B, L.hd, a, f(a), 0.08); }
    });
  }

  // ---------- 3.4 overshoot and dieback: a population passes K, depletes its food, and crashes ----------
  {
    const O = M.OVER, top = 1800;
    const B = graphBoard(root, { at: [ST.over - 4.4, -2.8, 0], x: [0, O.years], y: [0, top], unit: [0.22, 0.0028], grid: [5, 200], ticks: [10, 400] });
    const kg = asm('overK', root, { title: 'Carrying capacity K', sub: `${O.K.toLocaleString('en-US')}: the most the habitat can sustain` });
    lines(kg, dashH(B, O.K, 0, O.years, 0.8), COLOR.axis);
    part(kg, new THREE.CylinderGeometry(0.012, 0.012, O.years * B.ux, 6).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'faint', pos: B.P(O.years / 2, O.K, 0.02).toArray(), name: 'K' });
    const ng = asm('overN', root, { title: 'The population', sub: 'grows past K, then dies back' });
    const nc = liveCurve(B, ng, { pal: 'red', r: 0.045, name: 'Population N' });
    const nh = mover(ng, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'red', tone: 'hi', name: 'Population now' });
    const fg = asm('overF', root, { title: 'The food stock', sub: 'grazed down while the population is large' });
    const fc = liveCurve(B, fg, { pal: 'blue', r: 0.035, name: 'Food stock' });
    const fh = mover(fg, new THREE.SphereGeometry(0.09, 20, 14), { pal: 'blue', tone: 'hi', name: 'Food stock now' });
    labels.push(...B.tickLabels({ xName: 'years', yName: 'N' }), mark('<i>K</i>', () => B.P(O.years, O.K).add(V(0.3, 0, 0))),
      mark('overshoot', () => B.P(M.PEAK.t, M.PEAK.N).add(V(0, 0.4, 0))), mark('dieback', () => B.P(M.TROUGH.t, M.TROUGH.N).add(V(0.5, -0.35, 0))),
      mark('food stock', () => B.P(2, top * M.overF(2)).add(V(1.3, 0.25, 0)), 'tick'));
    ups.push(s => {
      const t = Math.max(M.overT(s.c), 0.05);
      nc.set(M.overN, 0, t); putAt(B, nh, t, M.overN(t), 0.08);
      fc.set(x => top * M.overF(x), 0, t); putAt(B, fh, t, top * M.overF(t), 0.08);
    });
  }

  // ---------- 3.5 resources and growth: J-curve and S-curve, and the per capita growth rate falling with crowding ----------
  {
    const G = M.GROW;
    const B = graphBoard(root, { at: [ST.grow - 7.4, -2.8, 0], x: [0, G.years], y: [0, 600], unit: [0.3, 0.008], grid: [2, 50], ticks: [4, 100] });
    const jg = asm('jcurve', root, { title: 'Exponential growth: a J-curve', sub: 'resources unlimited' });
    curve(B, jg, M.jN, 0, G.years, { pal: 'dark', tone: 'lo', r: 0.025, name: 'J-curve' });
    const kg = asm('growK', root, { title: 'Carrying capacity K', sub: `${G.K}: set by the resources` });
    lines(kg, dashH(B, G.K, 0, G.years, 0.6), COLOR.axis);
    part(kg, new THREE.CylinderGeometry(0.012, 0.012, G.years * B.ux, 6).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'faint', pos: B.P(G.years / 2, G.K, 0.02).toArray(), name: 'K' });
    const sg = asm('scurve', root, { title: 'Logistic growth: an S-curve', sub: 'resources run short as N nears K' });
    const sc = liveCurve(B, sg, { pal: 'ink', r: 0.045, name: 'S-curve' });
    const sh = mover(sg, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'ink', tone: 'hi', name: 'Population now' });
    // per capita growth rate against N: a straight line down to zero at K
    const C = graphBoard(root, { at: [ST.grow + 1.6, -2.8, 0], x: [0, 600], y: [0, 0.5], unit: [0.0085, 9.6], grid: [50, 0.05], ticks: [100, 0.1] });
    const rg = asm('srate', root, { title: 'Per capita growth rate', sub: `r(1 − N/K): ${G.r} per year when N is small, 0 at K` });
    curve(C, rg, M.perCap, 0, G.K, { pal: 'blue', r: 0.04, name: 'Per capita growth rate' });
    const rh = mover(rg, new THREE.SphereGeometry(0.12, 20, 14), { pal: 'red', tone: 'hi', name: 'This population now' });
    const gl = rod(rg, { r: 0.015, pal: 'dark', tone: 'lo', name: 'N now' });
    labels.push(...B.tickLabels({ xName: 'years', yName: 'N' }), ...C.tickLabels({ xName: 'N', yName: 'per capita rate' }),
      mark('<i>K</i>', () => B.P(G.years, G.K).add(V(0.3, 0, 0))), mark('J', () => B.P(Math.log(560 / G.N0) / G.r, 560).add(V(-0.3, 0, 0))),
      mark('S', () => B.P(17, M.sN(17)).add(V(0, 0.35, 0))), mark('<i>K</i>', () => C.P(G.K, 0).add(V(0, 0.35, 0)), 'tick'));
    ups.push(s => {
      const t = Math.max(M.growT(s.c), 0.05), N = M.sN(t);
      sc.set(M.sN, 0, t); putAt(B, sh, t, N, 0.08);
      putAt(C, rh, N, M.perCap(N), 0.08); setRod(gl, C.P(N, 0, 0.03), C.P(N, M.perCap(N), 0.03));
    });
  }

  // ---------- 3.6 age structure diagrams: three pyramids, each cohort riding up one 5-year band per loop ----------
  {
    const A = M.AGES, h = 0.27, L = 2.1, y0 = -2.6, ageY = y => y0 + y * h;
    const geo = box(1, 1, 0.3, 0.02), red = shadeMat('red'), blue = shadeMat('blue');
    const pyr = A.pops.map((p, i) => {
      const cx = ST.ages + (i - 1) * 5.4, g = asm(p.key, root, { title: `${p.name}`, sub: `e.g. ${p.eg}` });
      let mx = 0; for (let y = 0; y <= A.bands; y += 0.05) mx = Math.max(mx, M.width(p, y));
      part(g, box(0.05, A.bands * h + 0.2, 0.32, 0.01), { pal: 'dark', tone: 'lo', pos: [cx, y0 + A.bands * h / 2, 0], name: 'Age axis' });
      const bars = Array.from({ length: A.bands + 1 }, () => [-1, 1].map(side => ({ side, m: mover(g, geo, { pal: 'paper', tone: 'mid', name: side < 0 ? 'Males in one 5-year band' : 'Females in one 5-year band' }) })));
      labels.push(mark(p.name, () => V(cx, ageY(A.bands) + 0.55, 0), 'board'));
      return { p, cx, mx, bars, paper: bars[0][0].m.material };
    });
    labels.push(...[0, 15, 45, 65, 90].map(a => mark(`${a}`, () => V(ST.ages - 5.4 - L - 0.5, ageY(a / 5), 0), 'tick')), mark('age', () => V(ST.ages - 5.4 - L - 0.5, ageY(A.bands) + 0.35, 0), 'axis'),
      mark('male', () => V(ST.ages - 5.4 - 1.2, y0 - 0.35, 0), 'tick'), mark('female', () => V(ST.ages - 5.4 + 1.2, y0 - 0.35, 0), 'tick'));
    ups.push(s => {
      const u = M.shift(s.c);
      for (const P of pyr) P.bars.forEach((pair, k) => {
        const p = k - 1 + u, lo = Math.max(p, 0), hi = Math.min(p + 1, A.bands), w = L * M.width(P.p, Math.max(p, 0)) / P.mx;
        for (const { side, m } of pair) {
          m.visible = hi - lo > 1e-3 && w > 1e-3;
          if (!m.visible) continue;
          m.scale.set(w, (hi - lo) * h - 0.02, 1); m.position.set(P.cx + side * (w / 2 + 0.04), ageY((lo + hi) / 2), 0);
          m.material = p < 1 ? red : p >= 3 && p < 9 ? blue : P.paper;
        }
      });
    });
  }

  // ---------- 3.7 total fertility rate: three generations of women at TFR 1.2, 2.1 and 3.5 ----------
  {
    const T = M.TFR, d = 0.3, cols = 10, gy = n => -2.8 + n * 1.75;
    const cases = T.cases.map((cs, i) => {
      const cx = ST.tfr + (i - 1) * 4.6, key = `tfr_${cs.key}`;
      const g = asm(key, root, { title: `TFR ${cs.tfr}`, sub: cs.key === 'rep' ? 'replacement level: each generation the same size' : cs.tfr < M.REPLACE ? 'below replacement: each generation smaller' : 'above replacement: each generation larger' });
      const gens = Array.from({ length: T.gens }, (_, n) => {
        const count = Math.round(M.women(cs.tfr, n));
        const show = crowd(g, count, cols, V(cx - (cols - 1) * d / 2, gy(n), 0), d, { pal: n === 0 ? 'ink' : cs.key === 'rep' ? 'blue' : 'red', r: 0.1, name: `Woman, generation ${n + 1}` });
        return { count, show };
      });
      labels.push(mark(`TFR ${cs.tfr}`, () => V(cx, gy(T.gens) + 0.2, 0), 'board'));
      return { gens };
    });
    labels.push(...Array.from({ length: T.gens }, (_, n) => mark(`generation ${n + 1}`, () => V(ST.tfr - 4.6 - 2.6, gy(n) + 0.15, 0), 'tick')));
    ups.push(s => {
      const k = M.genShown(s.c);
      for (const C of cases) C.gens.forEach((G, n) => G.show(n === 0 ? G.count : Math.round(G.count * Math.min(1, Math.max(0, k - (n - 1))))));
    });
  }

  // ---------- 3.8 a population as a stock: births in, deaths out; at RNI 3.3% it doubles in about 21 years ----------
  {
    const x0 = ST.rni, D = M.DBL, tx = x0 - 5.4, tb = -2.7, TH = 4.2, TW = 2.4, TD = 1.6;
    const tk = asm('tank', root, { title: 'The population', sub: 'a stock that births fill and deaths drain' });
    part(tk, box(TW + 0.2, 0.12, TD + 0.2, 0.03), { pal: 'base', tone: 'lo', pos: [tx, tb - 0.06, 0], name: 'Base' });
    part(tk, box(TW, TH, TD, 0.04), { pal: 'paper', tone: 'lo', pos: [tx, tb + TH / 2, 0], name: 'Tank', mat: shadeMat('paper', { opacity: 0.25 }) });
    const fill = mover(tk, box(TW - 0.08, 1, TD - 0.08, 0.02), { pal: 'blue', tone: 'mid', name: 'People' });
    const tok = new THREE.SphereGeometry(0.09, 12, 8);
    const bg = asm('births', root, { title: 'Births', sub: `${M.NIGER.cbr} per 1,000 people per year (Niger, 2023)` });
    const dg = asm('deaths', root, { title: 'Deaths', sub: `${M.NIGER.cdr} per 1,000 people per year (Niger, 2023)` });
    const ins = Array.from({ length: D.inflow }, (_, j) => mover(bg, tok, { pal: 'red', tone: 'hi', name: 'Birth' }));
    const outs = Array.from({ length: M.OUTFLOW }, (_, j) => mover(dg, tok, { pal: 'ink', tone: 'hi', name: 'Death' }));
    part(dg, new THREE.CylinderGeometry(0.14, 0.14, 0.5, 16).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', pos: [tx + TW / 2 + 0.2, tb + 0.2, 0], name: 'Outlet' });
    const B = graphBoard(root, { at: [x0 - 2.2, -2.7, 0], x: [0, D.years], y: [0, 8], unit: [0.12, 0.6], grid: [4, 1], ticks: [16, 2] });
    const cg = asm('dcurve', root, { title: 'Growth at 3.3% a year', sub: `doubles every 70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} years` });
    const cc = liveCurve(B, cg, { pal: 'red', r: 0.045, name: 'Population (× start)' });
    const ch = mover(cg, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'red', tone: 'hi', name: 'Population now' });
    // a dashed mark at each rule-of-70 doubling time
    for (let n = 1; n <= 3; n++) { const t = n * M.NIGER_DBL; if (t <= D.years) { lines(root, dashV(B, t, 0, 2 ** n, 0.3), COLOR.axis); lines(root, dashH(B, 2 ** n, 0, t, 1.6), COLOR.lo); labels.push(mark(`×${2 ** n}`, () => B.P(t, 2 ** n).add(V(-0.35, 0.3, 0)), 'tick')); } }
    labels.push(...B.tickLabels({ xName: 'years', yName: 'population (× start)' }), mark('births', () => V(tx - 0.5, tb + TH + 1.9, 0), 'tick'), mark('deaths', () => V(tx + TW / 2 + 0.9, tb - 0.3, 0), 'tick'));
    ups.push(s => {
      const t = Math.max(M.dblT(s.c), 0.05), n = M.dblN(t), lv = TH * 0.92 * Math.min(n, 8) / 8;
      fill.scale.set(1, Math.max(lv, 0.02), 1); fill.position.set(tx, tb + lv / 2 + 0.02, 0);
      ins.forEach((m, j) => { const u = M.frac(s.c / 2 + j / D.inflow); m.position.set(tx - 0.8 + 0.18 * (j % 9), tb + TH + 1.6 - u * (TH + 1.6 - lv), 0.2 * Math.sin(j * 2.1)); m.scale.setScalar(Math.min(1, (1 - u) * 8)); });
      outs.forEach((m, j) => { const u = M.frac(s.c / 2 + j / M.OUTFLOW + 0.3); m.position.set(tx + TW / 2 + 0.45 + 0.9 * u, tb + 0.2 - 0.9 * u * u, 0); m.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)); });
      cc.set(M.dblN, 0, t); putAt(B, ch, t, n, 0.08);
    });
  }

  // ---------- 3.9 the demographic transition: the death rate falls first, the birth rate a stage later ----------
  {
    const B = graphBoard(root, { at: [ST.dtm - 4.4, -2.8, 0], x: [0, 4], y: [0, 50], unit: [2.2, 0.1], grid: [1, 10], ticks: [1, 10] });
    const popMax = M.dtmPop(4), py = x => 48 * M.dtmPop(x) / popMax;
    const bg = asm('cbr', root, { title: 'Crude birth rate', sub: 'births per 1,000 people per year' });
    curve(B, bg, M.cbr, 0, 4, { pal: 'ink', r: 0.045, name: 'Birth rate' });
    const dg = asm('cdr', root, { title: 'Crude death rate', sub: 'deaths per 1,000 people per year' });
    curve(B, dg, M.cdr, 0, 4, { pal: 'dark', r: 0.045, name: 'Death rate' });
    const gg = asm('gap', root, { title: 'Natural increase', sub: 'birth rate minus death rate: the population grows' });
    const rg = region(B, gg, { pal: 'red', opacity: 0.3, name: 'Natural increase' });
    const pg = asm('dpop', root, { title: 'Population size', sub: 'drawn to its own scale' });
    const pc = liveCurve(B, pg, { pal: 'blue', r: 0.04, name: 'Population' });
    const ph = mover(pg, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'blue', tone: 'hi', name: 'Population now' });
    const now = rod(root, { r: 0.012, pal: 'dark', tone: 'lo', name: 'Now' });
    for (let x = 1; x < 4; x++) lines(root, dashV(B, x, 0, 50, 2), COLOR.lo);
    labels.push(...B.tickLabels({ xName: 'time', yName: 'per 1,000 per yr', xTicks: false }),
      ...M.DTM.stages.map((nm, i) => mark(`Stage ${i + 1}<br>${nm}`, () => B.P(i + 0.5, 50).add(V(0, 0.55, 0)), 'board')),
      mark('birth rate', () => B.P(3.5, M.cbr(3.5)).add(V(0, 0.35, 0))), mark('death rate', () => B.P(0.5, M.cdr(0.5)).add(V(0, -0.45, 0))),
      mark('population', () => B.P(3.3, py(3.3)).add(V(-0.6, 0.3, 0)), 'tick'));
    ups.push(s => {
      const x = Math.max(M.dtmX(s.c), 0.01);
      rg.set(M.cdr, M.cbr, 0, x); pc.set(py, 0, x); putAt(B, ph, x, py(x), 0.08);
      setRod(now, B.P(x, 0, 0.05), B.P(x, 50, 0.05));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
