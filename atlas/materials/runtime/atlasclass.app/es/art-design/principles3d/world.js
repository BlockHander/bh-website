// The figure: one scene per principle, spread along +x, the camera flying between them page by page. Every scene is
// an invented, generic sculpture of paper solids on a plinth or floor slab: forms gathered into a composition, units
// varied, fins in rhythm, a vane and a spiral, a block in proportion, a maquette enlarged, forms balanced, a mobile,
// a cantilever, a focal point, joints, pairs, a hierarchy and the thirteen principles in a row.
// Colour code: red is the principle the page is about (the accent unit, the beat, the actual motion, the block being
// proportioned, the enlarged maquette, the moving weight, the arm, the focal point, the connection, the geometric
// form, the dominant form); blue the second thing (what the units share, the intervals, the implied path, the 1 : 1
// reference, the original maquette, the balance axis, the fixed weight, the center of mass, the other part, the
// organic form, the subdominant forms).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { compose: 0, unity: 30, rhythm: 60, movement: 92, proportion: 122, scale: 152, balance: 186, mobile: 218, tip: 248, emphasis: 278, connect: 308, juxta: 338, hierarchy: 368, summary: 400 };

const TAU = 2 * Math.PI, { smooth, lerp } = M;
let seed = 2026;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

// a block moved and sized every frame: place(m, x0, x1, y0, y1, z0, z1), or set position/scale directly
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { tone = 'mid', ex, mat } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, ex, mat });
  m.userData.home = null; return m;
}
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex } = {}) => part(parent, box(w, h, d, 0.04), { pal, tone, name, pos, ex });
const plinth = (parent, X, w, d, name = "El pedestal") => slab(parent, w, 0.4, d, [X, -0.2, 0], { pal: 'base', tone: 'lo', name });
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.uniforms.uOpacity.value = o; return m; };
const setFade = (m, o) => { m.material.uniforms.uOpacity.value = o; m.visible = o > 0.01; };
const SPHERE = new THREE.SphereGeometry(1, 32, 20);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: six scattered forms gathered into one composition ----------
  {
    const X = ST.compose;
    const pl = asm('plinth0', root, { title: "El pedestal", sub: "el suelo sobre el que se alza la composición" });
    plinth(pl, X, 13, 6);
    const cl = asm('col', root, { title: "La columna", sub: "énfasis: la forma roja y alta" });
    const col = block(cl, 'red', "La columna");
    const cb = asm('cubes', root, { title: "Tres cubos", sub: "repetición: una unidad, tres veces" });
    const cubes = [0, 1, 2].map(i => block(cb, 'paper', `Cubo ${i + 1}`));
    const pn = asm('plane', root, { title: "El plano", sub: "equilibrio: una losa apoyada sobre los cubos" });
    const plane = block(pn, 'blue', "El plano");
    const bl = asm('ball', root, { title: "La esfera", sub: "un contrapeso en el extremo lejano del plano" });
    const ball = part(bl, SPHERE, { name: "La esfera" }); ball.userData.home = null;
    // [x, y, z, rotation z] scattered, then composed; sizes [w, h, d]
    const P = [
      { m: col, s: [1, 4, 1], a: [X - 4.6, 0.5, 1.4, Math.PI / 2], b: [X - 2.6, 2, 0, 0] },
      { m: cubes[0], s: [1, 1, 1], a: [X + 0.4, 0.5, 1.8, 0.4], b: [X - 0.6, 0.5, 0, 0] },
      { m: cubes[1], s: [1, 1, 1], a: [X + 3.6, 0.5, -1.6, -0.3], b: [X + 0.9, 0.5, 0, 0] },
      { m: cubes[2], s: [1, 1, 1], a: [X - 1.2, 0.5, -1.9, 0.7], b: [X + 2.4, 0.5, 0, 0] },
      { m: plane, s: [4.6, 0.14, 1.5], a: [X + 4.4, 0.07, 1.2, 0], b: [X + 0.9, 1.07, 0, 0] },
      { m: ball, s: [0.5, 0.5, 0.5], a: [X - 0.4, 0.5, -0.2, 0], b: [X + 2.8, 1.64, 0, 0] },
    ];
    P.forEach(p => p.m.scale.set(...p.s));
    let w = 0;
    labels.push(live(() => w > 0.9 ? V(X - 4.4, 3.6, 0) : null, () => 'emphasis', "vec red"),
      live(() => w > 0.9 ? V(X + 0.9, -0.2, 2.2) : null, () => 'repetition', 'tick'),
      live(() => w > 0.9 ? V(X + 3.6, 3.0, 0) : null, () => 'balance', "vec blue"),
      live(() => V(X, 6.0, 0), () => w > 0.5 ? "ordenadas: una composición" : "las mismas formas, dispersas", 'board'));
    ups.push(s => {
      w = M.composeU(M.U(s, 'compose'));
      P.forEach((p, i) => {
        const t = smooth(i * 0.08, 0.6 + i * 0.08, w);
        p.m.position.set(lerp(p.a[0], p.b[0], t), lerp(p.a[1], p.b[1], t) + 1.2 * Math.sin(Math.PI * t), lerp(p.a[2], p.b[2], t));
        p.m.rotation.z = lerp(p.a[3], p.b[3], t);
      });
    });
  }

  // ---------- unity and variety: nine units on a grid, all alike, then varied, then scattered ----------
  {
    const X = ST.unity, U = M.UNITY, sp = 2.2;
    const un = asm('units', root, { title: "Las unidades", sub: "nueve formas en una cuadrícula" });
    plinth(un, X, 8.4, 8.4);
    const ac = asm('accent', root, { title: "La unidad más variada", sub: "la más alta, la más girada" });
    const cp = asm('caps', root, { title: "La tapa compartida", sub: "lo que tienen en común todas las unidades" });
    const odd = 4;
    const bodies = U.h.map((_, i) => block(i === odd ? ac : un, i === odd ? 'red' : 'paper', i === odd ? "La unidad más variada" : `Unidad ${i + 1}`));
    const caps = U.h.map((_, i) => block(cp, 'blue', "La tapa compartida"));
    const scat = U.h.map(() => [(rand() - 0.5) * 2.6, (rand() - 0.5) * 2.6, (rand() - 0.5) * 1.0, (rand() - 0.5) * 2.4]);
    let u = 0;
    labels.push(live(() => V(X, 5.6, 0), () => M.unityStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'unity');
      const p = M.unityU(u);
      U.h.forEach((h0, i) => {
        const gx = X + ((i % 3) - 1) * sp, gz = (Math.floor(i / 3) - 1) * sp, h = lerp(U.base, h0, p.vary), c = scat[i];
        const b = bodies[i], tilt = c[2] * p.chaos;
        b.scale.set(0.9, h, 0.9); b.rotation.set(0, U.twist[i] * p.vary + c[3] * p.chaos, tilt);
        b.position.set(gx + c[0] * p.chaos, h / 2 * Math.cos(tilt), gz + c[1] * p.chaos);
        // in chaos the caps slide off, so nothing is shared any more
        const k = caps[i];
        k.scale.set(1.15, 0.22, 1.15); k.rotation.set(0, b.rotation.y, tilt * 2.4);
        k.position.set(b.position.x + (c[0] > 0 ? 1 : -1) * 1.1 * p.chaos, lerp(h * Math.cos(tilt) + 0.11, 0.11, p.chaos), b.position.z + 0.6 * c[1] * p.chaos);
      });
    });
  }

  // ---------- rhythm and repetition: twelve fins regular, alternating, progressive; a red beat runs along ----------
  {
    const X = ST.rhythm, n = M.FINS;
    const fn = asm('fins', root, { title: "Las aletas", sub: "una unidad repetida doce veces" });
    plinth(fn, X, 14, 3.6);
    const fins = Array.from({ length: n }, (_, i) => block(fn, 'paper', `Aleta ${i + 1}`));
    const bt = asm('beat', root, { title: "El compás", sub: "donde está el ojo, una aleta a la vez" });
    const beat = block(bt, 'red', "El compás");
    const iv = asm('intervals', root, { title: "Los intervalos", sub: "los espacios entre las unidades" });
    const gaps = Array.from({ length: n - 1 }, (_, i) => block(iv, 'blue', "Un intervalo", { tone: 'lo' }));
    let at = { k: 0, u: 0 };
    const pose = i => { const A = M.LAYOUTS[at.k][i], B = M.LAYOUTS[(at.k + 1) % M.RHYTHMS.length][i], t = smooth(0.82, 1, at.u); return { x: X + lerp(A.x, B.x, t), h: lerp(A.h, B.h, t) }; };
    labels.push(live(() => V(X, 4.6, 0), () => M.RHYTHMS[at.k].name, 'board'), live(() => V(X, 4.0, 0), () => M.RHYTHMS[at.k].text, 'mark'));
    ups.push(s => {
      at = M.rhythmAt(s);
      const P = Array.from({ length: n }, (_, i) => pose(i));
      P.forEach((p, i) => { fins[i].scale.set(0.24, p.h, 1.6); fins[i].position.set(p.x, p.h / 2, 0); });
      for (let i = 0; i < n - 1; i++) { const a = P[i].x + 0.14, b = P[i + 1].x - 0.14; gaps[i].scale.set(Math.max(b - a, 0.01), 0.08, 0.16); gaps[i].position.set((a + b) / 2, 0.04, 1.05); }
      const j = Math.min(n - 1, Math.floor(smooth(0.02, 0.8, at.u) * n)), p = P[j];
      beat.scale.set(0.32, p.h + 0.08, 1.7); beat.position.set(p.x, (p.h + 0.08) / 2, 0); beat.visible = at.u < 0.82;
    });
  }

  // ---------- movement: a vane that really turns, a spiral that only leads the eye ----------
  {
    const X = ST.movement;
    const vn = asm('vane', root, { title: "El aspa", sub: "movimiento real: gira en el aire" });
    plinth(vn, X, 11, 5);
    part(vn, cyl(0.08, 4.4, 16), { pal: 'ink', name: "El eje", pos: [X - 3, 2.2, 0] });
    const piv = new THREE.Group(); piv.position.set(X - 3, 4.4, 0); vn.add(piv);
    part(piv, box(1.9, 1.3, 0.06, 0.02), { pal: 'red', name: "El aspa", pos: [1.0, -0.5, 0] });
    part(piv, box(1.1, 0.8, 0.06, 0.02), { pal: 'red', name: "El aspa", pos: [-0.6, -0.9, 0], rot: [0, 0.6, 0] });
    const sp = asm('spiral', root, { title: "La espiral", sub: "movimiento implícito: un camino que sigue el ojo" });
    const S = M.SPIRAL, CX = X + 3;
    part(sp, cyl(0.5, S.h, 32), { name: "La columna", pos: [CX, S.h / 2, 0] });
    const helix = t => V(CX + S.r * Math.cos(TAU * S.turns * t), 0.3 + (S.h - 0.4) * t, S.r * Math.sin(TAU * S.turns * t));
    part(sp, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 121 }, (_, i) => helix(i / 120))), 240, 0.16, 10), { pal: 'blue', name: "La rampa espiral" });
    const eye = part(sp, SPHERE, { pal: 'blue', tone: 'hi', name: "El recorrido de la mirada" }); eye.userData.home = null;
    labels.push(mark('actual', () => V(X - 3, 5.4, 0), "vec red"), mark('implied', () => V(CX, S.h + 0.8, 0), "vec blue"));
    ups.push(s => {
      const c = M.clk(s, 'movement');
      piv.rotation.y = TAU * c / M.VANE_T;
      const t = M.frac(c / M.RUN.movement);
      eye.position.copy(helix(smooth(0.05, 0.9, t))).add(V(0, 0.22, 0)); eye.scale.setScalar(0.2 * ends(t, 0.08));
    });
  }

  // ---------- proportion: one block whose height runs through four ratios to its width ----------
  {
    const X = ST.proportion, W = M.PROP_W;
    const bk = asm('block', root, { title: "El bloque", sub: "su altura como razón de su ancho" });
    plinth(bk, X, 7, 5);
    const b = block(bk, 'red', "El bloque");
    const rf = asm('ref', root, { title: "La referencia 1 : 1", sub: "un cubo del mismo ancho" });
    const ref = part(rf, unitBox, { name: "Un cubo del mismo ancho", mat: fader('blue', 0.35), pos: [X + 1.6, W / 2, 0] }); ref.scale.setScalar(W);
    let at = { k: 0, r: 1 };
    const BX = X - 0.9;
    labels.push(mark("<i>w</i> = 1", () => V(BX, -0.5, W / 2 + 0.4), 'tick'), mark('1 : 1', () => V(X + 1.6, W + 0.5, 0), "vec blue"),
      live(() => V(BX - W / 2 - 0.6, at.r * W / 2, 0), () => `<i>h</i> = ${f2(at.r)}`, "vec red"),
      live(() => V(X, 6.2, 0), () => M.RATIOS[at.k].name, 'board'));
    ups.push(s => {
      at = M.propAt(s);
      b.scale.set(W, at.r * W, W); b.position.set(BX, at.r * W / 2, 0);
    });
  }

  // ---------- scale: a maquette enlarged ×10 beside a person ----------
  {
    const X = ST.scale, Q = M.MAQ, wu = M.WU;
    const mq = asm('maq', root, { title: "La ampliación", sub: "la maqueta, de ×1 a ×10" });
    slab(mq, 11.5, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    const big = block(mq, 'red', "La ampliación");
    const og = asm('orig', root, { title: "La maqueta", sub: "el pequeño estudio del que partió" });
    slab(og, 0.9, 0.9, 0.9, [X - 4, 0.45, 0], { pal: 'paper', name: "Un soporte" });
    part(og, box(Q.w * wu, Q.h * wu, Q.d * wu, 0.01), { pal: 'blue', name: "La maqueta", pos: [X - 4, 0.9 + Q.h * wu / 2, 0] });
    const vw = asm('viewer', root, { title: "Un espectador", sub: `una persona de ${M.HUMAN} m de alto: escala humana` });
    const hb = M.HUMAN * wu;
    part(vw, cyl(0.3, hb * 0.78, 24, 0.5), { name: "Un espectador", pos: [X + 3.6, hb * 0.39, 0] });
    part(vw, new THREE.SphereGeometry(hb * 0.11, 24, 16), { name: "Un espectador", pos: [X + 3.6, hb * 0.89, 0] });
    let k = 1;
    labels.push(live(() => V(X, Q.h * wu * k + 0.6, 0), () => `×${f1(k)} · ${f2(Q.h * k)} m`, "vec red"), mark('maquette', () => V(X - 4, 2.2, 0), "vec blue"), mark(`${M.HUMAN} m`, () => V(X + 3.6, hb + 0.4, 0), 'tick'));
    ups.push(s => {
      k = M.scaleK(M.U(s, 'scale'));
      big.scale.set(Q.w * wu * k, Q.h * wu * k, Q.d * wu * k); big.position.set(X, Q.h * wu * k / 2, 0);
    });
  }

  // ---------- visual balance: seven forms move between symmetrical, asymmetrical and radial ----------
  {
    const X = ST.balance;
    const fm = asm('forms', root, { title: "Las formas", sub: "siete, reacomodadas" });
    part(fm, cyl(5.4, 0.4, 64), { pal: 'base', tone: 'lo', name: "El pedestal", pos: [X, -0.2, 0] });
    const lead = asm('lead', root, { title: "La forma más grande", sub: "la parte de aspecto más pesado" });
    const forms = M.BAL[0].at.map((_, i) => block(i ? fm : lead, i ? 'paper' : 'red', i ? `Forma ${i}` : "La forma más grande"));
    const ax = asm('axis', root, { title: "El eje de equilibrio", sub: "la línea respecto a la cual se equilibran los pesos" });
    part(ax, cyl(0.04, 4.0, 12), { pal: 'blue', tone: 'hi', name: "El eje de equilibrio", pos: [X, 2.0, 0] });
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, 6.0, 0), () => M.BAL[at.k].name, 'board'), live(() => V(X, 5.4, 0), () => M.BAL[at.k].text, 'mark'));
    ups.push(s => {
      at = M.balAt(s);
      const A = M.BAL[at.k].at, B = M.BAL[(at.k + 1) % M.BAL.length].at, t = smooth(0.8, 1, at.u);
      forms.forEach((m, i) => {
        const p = A[i].map((v, j) => lerp(v, B[i][j], t));
        m.scale.set(p[2], p[3], p[4]); m.position.set(X + p[0], p[3] / 2, p[1]);
      });
    });
  }

  // ---------- physical balance: a mobile; the red weight slides out until torques match ----------
  {
    const X = ST.mobile, S = 0.15, top = 7.2, PV = V(X - 1, 5.2, 0), drop = 1.6;
    const bm = asm('beam', root, { title: "El móvil", sub: "una barra colgada de un punto" });
    slab(bm, 1.6, 0.2, 1.6, [X - 1, top + 0.1, 0], { pal: 'base', tone: 'lo', name: "El gancho del techo" });
    const str = rod(bm, { pal: 'ink', r: 0.02, name: "El hilo del que cuelga" }); setRod(str, V(X - 1, top, 0), PV);
    const beam = rod(bm, { pal: 'ink', r: 0.05, name: "El balancín" });
    const piv = part(bm, new THREE.SphereGeometry(0.1, 16, 12), { pal: 'ink', name: "El pivote", pos: PV.toArray() });
    const w1 = asm('m1', root, { title: "El peso fijo", sub: `${M.MOB.m1} g a ${M.MOB.d1} cm` });
    const t1 = rod(w1, { pal: 'ink', r: 0.015, name: "Hilo" });
    const b1 = part(w1, SPHERE, { pal: 'blue', name: `Peso de ${M.MOB.m1} g` }); b1.userData.home = null; b1.scale.setScalar(0.5);
    const w2 = asm('m2', root, { title: "El peso deslizante", sub: `${M.MOB.m2} g, desplazado a lo largo de la barra` });
    const t2 = rod(w2, { pal: 'ink', r: 0.015, name: "Hilo" });
    const b2 = part(w2, SPHERE, { pal: 'red', name: `Peso de ${M.MOB.m2} g` }); b2.userData.home = null; b2.scale.setScalar(0.5 / Math.cbrt(M.MOB.m1 / M.MOB.m2));
    const along = (x, a) => V(PV.x + x * Math.cos(a), PV.y + x * Math.sin(a), 0);
    let d = M.MOB.from;
    labels.push(live(() => b1.position.clone().add(V(0, -0.85, 0)), () => `${M.MOB.m1} g × ${M.MOB.d1} cm`, "vec blue"),
      live(() => b2.position.clone().add(V(0, -0.75, 0)), () => `${M.MOB.m2} g × ${f1(d)} cm`, "vec red"));
    ups.push(s => {
      d = M.mobD(M.U(s, 'mobile'));
      const a = M.mobTilt(d), L = along(-M.MOB.d1 * S, a), R = along(d * S, a);
      setRod(beam, along(-M.MOB.d1 * S - 0.4, a), along(M.MOB_BAL * S + 0.8, a));
      setRod(t1, L, V(L.x, L.y - drop, 0)); b1.position.set(L.x, L.y - drop - 0.5, 0);
      const r2 = b2.scale.x;
      setRod(t2, R, V(R.x, R.y - drop, 0)); b2.position.set(R.x, R.y - drop - r2, 0);
      piv.position.copy(PV);
    });
  }

  // ---------- center of mass over the base: an arm grows from a post until the form tips ----------
  {
    const X = ST.tip, S = 0.1, T = M.TIP;   // 0.1 world units per cm
    const ps = asm('post', root, { title: "El poste y la base", sub: `${T.post} kg, sobre una base de ${2 * T.edge} cm de ancho` });
    slab(ps, 9, 0.3, 4, [X + 1.2, -0.15, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    const base = block(ps, 'paper', "La base"), post = block(ps, 'paper', "El poste");
    const ar = asm('arm', root, { title: "El brazo", sub: `${T.perCm} kg por cm, creciendo hacia afuera` });
    const arm = block(ar, 'red', "El brazo");
    const cm = asm('com', root, { title: "El centro de masa", sub: "donde actúa todo el peso" });
    const dot = part(cm, SPHERE, { pal: 'blue', tone: 'hi', name: "El centro de masa" }); dot.userData.home = null; dot.scale.setScalar(0.16);
    const plumb = rod(cm, { pal: 'blue', r: 0.02, name: "La plomada" });
    const PV = V(X + T.edge * S, 0, 0), BH = 0.4, PH = 3.0, AH = 0.3;
    // a point fixed to the form, tipped by a about the base's right edge
    const rot = (x, y, a) => V(PV.x + (x - PV.x) * Math.cos(a) + y * Math.sin(a), -(x - PV.x) * Math.sin(a) + y * Math.cos(a), 0);
    const put = (m, x, y, w, h, a) => { m.scale.set(w, h, 1.2); m.position.copy(rot(x, y, a)); m.rotation.z = -a; };
    let L = T.from;
    labels.push(mark("borde de la base", () => V(PV.x, -0.5, 1.4), 'tick'),
      live(() => dot.position.clone().add(V(0.5, 0.3, 0)), () => `${f1(M.comX(L))} cm`, "vec blue"),
      live(() => V(X + 1.5, 5.4, 0), () => M.comX(L) > T.edge ? "más allá del borde: se vuelca" : "sobre la base: se sostiene", 'board'));
    ups.push(s => {
      L = M.armL(M.U(s, 'tip'));
      const a = M.tipAngle(L), ma = T.perCm * L;
      put(base, X, BH / 2, 2 * T.edge * S, BH, a);
      put(post, X, BH + PH / 2, 0.6, PH, a);
      put(arm, X + L * S / 2, BH + PH + AH / 2, L * S, AH, a);
      const cy = (T.post * (BH + PH / 2) + ma * (BH + PH + AH / 2)) / (T.post + ma), C = rot(X + M.comX(L) * S, cy, a);
      dot.position.set(C.x, C.y, 0.75); setRod(plumb, V(C.x, C.y, 0.75), V(C.x, 0.02, 0.75));
    });
  }

  // ---------- emphasis and contrast: one cube in twenty-five gains color, size, then form ----------
  {
    const X = ST.emphasis, F = M.FIELD, sp = 1.3, c0 = (F.n - 1) / 2;
    const fl = asm('field', root, { title: "El terreno", sub: `${F.n * F.n - 1} cubos iguales` });
    plinth(fl, X, 7.6, 7.6);
    const at = (i, j) => [X + (i - c0) * sp, (j - c0) * sp];
    let plain = null;
    for (let i = 0; i < F.n; i++) for (let j = 0; j < F.n; j++) {
      const [x, z] = at(i, j), m = part(fl, unitBox, { name: "Un cubo", pos: [x, 0.4, z] }); m.scale.setScalar(0.8);
      if (i === F.odd[0] && j === F.odd[1]) plain = m;
    }
    const fc = asm('focal', root, { title: "El punto focal", sub: "el que difiere" });
    const [ox, oz] = at(...F.odd);
    const rc = part(fc, unitBox, { name: "El punto focal", mat: fader('red', 0) }); rc.userData.home = null;
    const rs = part(fc, SPHERE, { name: "El punto focal", mat: fader('red', 0) }); rs.userData.home = null;
    let u = 0;
    labels.push(live(() => V(X, 3.6, 0), () => M.emphStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'emphasis');
      const p = M.emphU(u), k = 1 - p.out, z = 0.8 * lerp(1, M.SIZE_K, p.size * k);
      plain.visible = p.color * k < 0.98;
      setFade(rc, p.color * k * (1 - p.form)); rc.scale.setScalar(z * 1.01); rc.position.set(ox, z / 2, oz);
      setFade(rs, p.form * k); rs.scale.setScalar(z * 0.6); rs.position.set(ox, z * 0.6, oz);
    });
  }

  // ---------- connection: a bar and a block, aligned, touching, interpenetrating, bridged ----------
  {
    const X = ST.connect, BW = 2.2, BX = X + 1.6, AW = 3.4;
    const pb = asm('partB', root, { title: "El bloque", sub: "la segunda parte" });
    plinth(pb, X - 0.5, 12, 4.4);
    part(pb, box(BW, BW, BW, 0.04), { pal: 'blue', name: "El bloque", pos: [BX, BW / 2, 0] });
    const pa = asm('partA', root, { title: "La barra", sub: "la parte que se mueve" });
    const bar = block(pa, 'paper', "La barra");
    const pa2 = slab(pa, 0.6, 0.6, 1.0, [X - 3.4, 0.3, 0], { name: "El soporte de la barra" }); pa2.userData.home = null;
    const jn = asm('joint', root, { title: "La conexión", sub: "dónde y cómo se encuentran las partes" });
    const plate = part(jn, unitBox, { name: "La unión", mat: fader('red', 0) }); plate.userData.home = null;
    const bridge = part(jn, unitBox, { name: "El puente", mat: fader('red', 0) }); bridge.userData.home = null;
    let at = { k: 0 };
    labels.push(live(() => V(X, 4.4, 0), () => M.JOINS[at.k].name, 'board'), live(() => V(X, 3.8, 0), () => M.JOINS[at.k].text, 'mark'));
    ups.push(s => {
      at = M.joinAt(s);
      const face = BX - BW / 2, right = face - at.gap, cx = right - AW / 2, y = 1.3;
      bar.scale.set(AW, 0.5, 1.0); bar.position.set(cx, y, 0);
      pa2.position.set(cx - 0.8, 0.3, 0); pa2.scale.set(1, (y - 0.25) / 0.6, 1); pa2.position.y = (y - 0.25) / 2;
      // contact shows as a red seam at the block's face; a bridge as a red span across the gap
      setFade(plate, smooth(0.3, 0.05, at.gap)); plate.scale.set(0.08, 0.7, 1.2); plate.position.set(face - 0.02, y, 0);
      const bw = Math.max(at.gap, 0.01), on = M.JOINS[at.k].key === 'bridge' ? smooth(0.0, 0.15, at.u) * (1 - smooth(0.78, 0.9, at.u)) : 0;
      setFade(bridge, on); bridge.scale.set(bw + 0.4, 0.22, 0.4); bridge.position.set(face - bw / 2, y + 0.36, 0);
    });
  }

  // ---------- juxtaposition: a cube beside a cube, beside an organic mass, then small beside large ----------
  {
    const X = ST.juxta;
    const gm = asm('geo', root, { title: "El cubo", sub: "geométrico: caras planas, aristas rectas" });
    slab(gm, 12, 0.3, 5, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    slab(gm, 2.6, 1, 2.6, [X - 2.2, 0.5, 0], { name: "Un soporte" });
    const cube = block(gm, 'red', "El cubo");
    const og = asm('organic', root, { title: "La masa orgánica", sub: "irregular, redondeada, sin aristas" });
    slab(og, 2.6, 1, 2.6, [X + 2.2, 0.5, 0], { name: "Un soporte" });
    const geo = new THREE.SphereGeometry(1.1, 48, 32), pa = geo.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), k = 1 + 0.16 * Math.sin(2.6 * x + 1) * Math.sin(2.1 * y + 0.4) + 0.12 * Math.sin(3.1 * z + 2.2) + 0.1 * y;
      pa.setXYZ(i, x * k, y * k * 0.9, z * k);
    }
    geo.computeVertexNormals();
    const blob = part(og, geo, { name: "La masa orgánica", mat: fader('blue', 0) }); blob.userData.home = null;
    const twin = part(og, unitBox, { name: "Un segundo cubo", mat: fader('paper', 1) }); twin.userData.home = null;
    let at = { k: 0 };
    labels.push(live(() => V(X, 4.4, 0), () => M.PAIRS[at.k].name, 'board'), live(() => V(X, 3.8, 0), () => M.PAIRS[at.k].text, 'mark'));
    ups.push(s => {
      at = M.juxAt(s);
      const { k, u } = at, e = smooth(0.8, 1, u);
      const o = k === 0 ? e : k === 1 ? 1 : 1 - e, sz = 1.6 * (k === 1 ? lerp(1, 0.4, e) : k === 2 ? lerp(0.4, 1, e) : 1);
      cube.scale.setScalar(sz); cube.position.set(X - 2.2, 1 + sz / 2, 0);
      setFade(blob, o); blob.position.set(X + 2.2, 2.1, 0);
      setFade(twin, 1 - o); twin.scale.setScalar(1.6); twin.position.set(X + 2.2, 1.8, 0);
    });
  }

  // ---------- hierarchy: dominant, subdominant, subordinate rise in the order the eye reads them ----------
  {
    const X = ST.hierarchy, L = M.LEVELS;
    const dm = asm('dominant', root, { title: "La forma dominante", sub: L[0].text });
    slab(dm, 12, 0.3, 7, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    slab(dm, 2.4, 0.5, 2.4, [X, 0.25, -1.2], { name: "Un escalón elevado" });
    const sd = asm('subdominant', root, { title: "Las formas subdominantes", sub: L[1].text });
    const mn = asm('subordinate', root, { title: "Las formas subordinadas", sub: L[2].text });
    // [parent, palette, x, z, w, h, y0]
    const F = [[dm, 'red', 0, -1.2, 1.2, 3.8, 0.5], [sd, 'blue', -2.4, -0.6, 0.9, 2.0, 0], [sd, 'blue', 2.4, -0.6, 0.9, 2.0, 0],
      ...[-4.4, -3.2, 0.6, 3.4, 4.6].map((x, i) => [mn, 'paper', x, 1.8 - (i % 2) * 0.6, 0.55, 0.55, 0])];
    const lev = F.map(f => f[1] === 'red' ? 0 : f[1] === 'blue' ? 1 : 2);
    const ms = F.map(f => block(f[0], f[1], f[1] === 'red' ? "La forma dominante" : f[1] === 'blue' ? "Una forma subdominante" : "Una forma subordinada"));
    let u = 0;
    labels.push(live(() => V(X, 5.4, 0), () => M.hierStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'hierarchy');
      const r = M.hierU(u);
      ms.forEach((m, i) => { const f = F[i], h = Math.max(f[5] * r[lev[i]], 0.001); m.scale.set(f[4], h, f[4]); m.position.set(X + f[2], f[6] + h / 2, f[3]); m.visible = r[lev[i]] > 0.01; });
    });
  }

  // ---------- summary: thirteen pedestals, one principle lit at a time ----------
  {
    const X = ST.summary, n = M.PRINCIPLES.length, sp = 1.7;
    const pd = asm('pedestals', root, { title: "Los trece principios", sub: "de la unidad a la jerarquía, en el orden del CED" });
    // two rows, seven behind and six in front, read left to right, back then front
    const pos = i => i < 7 ? [X + (i - 3) * sp, -1.1] : [X + (i - 7 - 2.5) * sp, 1.1];
    slab(pd, 7 * sp + 0.8, 0.3, 4.4, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "El piso" });
    for (let i = 0; i < n; i++) { const [x, z] = pos(i); slab(pd, 1.0, 1.0, 1.0, [x, 0.5, z], { name: `Pedestal: ${M.PRINCIPLES[i].name}` }); }
    const cu = asm('current', root, { title: "El principio mostrado", sub: "uno a la vez" });
    const tok = block(cu, 'red', "El principio mostrado");
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, 3.6, 0), () => `${at.k + 1} · ${M.PRINCIPLES[at.k].name}`, 'board'));
    ups.push(s => {
      at = M.sumAt(s);
      const [x, z] = pos(at.k), h = 0.3 + 1.2 * Math.sin(Math.PI * smooth(0, 1, at.u));
      tok.scale.set(0.6, h, 0.6); tok.position.set(x, 1.0 + h / 2, z);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
