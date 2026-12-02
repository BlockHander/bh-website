// The figure for Optical instruments: one scene per idea, spread along +x, each on graph paper ruled in cm (the
// magnifier and telescope stretch height for clarity: rays stay straight, angles do not). Colour code: red is the
// object and the light arriving, blue the image and the light leaving; in 4.5 red and blue are red and blue light.
// Beads of light run along the rays through the microscope and the telescope.
import * as THREE from 'three';
import { graphBoard, dot, V } from '../kit.js';
import { part, box, lines } from '../engine/parts.js';
import { ray, dashed, standing, clip, glassMat, lens, beads, mark, live, fmt } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { eye: 0, magnifier: 32, microscope: 64, telescope: 96, aperture: 128 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);
  const board = (X, x, y, unit, step, tickStep = step * 2) => {
    const B = graphBoard(root, { at: [X, 0, 0], x, y, unit, grid: [step, step], axes: false });
    lines(root, [...B.P(x[0], 0, 0.01).toArray(), ...B.P(x[1], 0, 0.01).toArray()], COLOR.axis);
    for (let v = Math.ceil(x[0] / tickStep) * tickStep; v <= x[1] + 1e-9; v += tickStep) if (Math.abs(v) > 1e-9) labels.push({ cls: 'tick', html: fmt(v, tickStep < 1 ? 1 : 0), at: () => B.P(v, y[0]).add(V(0.15, -0.3, 0)) });
    labels.push(mark('cm', () => B.P(x[1], y[0]).add(V(0.5, -0.3, 0))));
    return B;
  };
  const focal = (g, B, x, name = "Foco", pal = 'ink') => { const m = dot(g, { r: 0.08, pal, name }); m.position.copy(B.P(x, 0, 0.3)); return m; };

  // ---------- 4.1 the eye accommodates: the lens grows stronger as the object comes nearer ----------
  {
    const X = ST.eye, B = board(X, [-4, 2.6], [-1.6, 1.6], 2.4, 0.2, 1), C = 0.55, Rg = 1.15;
    const eg = asm('globe', root, { title: "El ojo", sub: `la retina ${M.RETINA} cm detrás de la lente (un ojo reducido)` });
    part(eg, new THREE.SphereGeometry(Rg * 2.4, 48, 32), { tone: 'lo', name: "Globo ocular", mat: glassMat(0.12), pos: [B.P(C, 0).x, 0, -0.4] });
    const rg = asm('retina', root, { title: "La retina", sub: "donde debe caer la imagen para verse nítida" });
    const ret = new THREE.TorusGeometry(Rg * 2.4, 0.06, 8, 40, Math.PI * 0.55).rotateZ(-Math.PI * 0.275);
    part(rg, ret, { pal: 'blue', tone: 'mid', name: "Retina", pos: [B.P(C, 0).x, 0, 0.3] });
    const lg = asm('eyeLens', root, { title: "La lente (córnea y cristalino juntos)", sub: `${M.P_RELAXED.toFixed(1)} D relajado, hasta ${M.P_NEAR.toFixed(1)} D` });
    const L = lens(lg, B, 0, 0.5, { name: "Cristalino del ojo", thick: 0.12 }); L.userData.home = null;
    const ag = asm('eyeRays', root, { title: "Luz del objeto", sub: "que se abre desde un punto justo enfrente" });
    const ys = [-0.4, 0, 0.4], rays = ys.map(() => ray(ag, "Rayo"));
    const im = dot(rg, { name: "Imagen en la retina", pal: 'blue', r: 0.09 }); im.position.copy(B.P(M.RETINA, 0, 0.35));
    let V0 = 0;
    labels.push(live(() => B.P(-3.9, 1.3), () => `objeto a ${Number.isFinite(M.eyeS(V0)) ? `${M.eyeS(V0).toFixed(0)} cm` : '∞'}`, "vec red"),
      live(() => B.P(-0.5, -1.4), () => `${(M.P_RELAXED + V0).toFixed(1)} D`), mark('retina', () => B.P(1.9, 1.2), 'board'));
    ups.push(s => {
      V0 = M.eyeV(t(s, 'eye'));
      const P = M.P_RELAXED + V0, u = V0 / 100;                         // slope per cm of height: rays spread from 100/V cm away
      L.scale.x = 1 + (P - M.P_RELAXED) / M.ACCOMMODATION * 0.9; L.position.x = B.P(0, 0).x * (1 - L.scale.x);
      rays.forEach((set, i) => { const y = ys[i]; set([B.P(-4, y - u * y * 4, 0.35), B.P(0, y, 0.35), B.P(M.RETINA, 0, 0.35)]); });
    });
  }

  // ---------- 4.2 the magnifier: the object at or just inside F, a large virtual image ----------
  {
    const X = ST.magnifier, O = M.MAG, B = board(X, [-50, 10], [-12, 12], [0.3, 0.4], 2.5, 10);
    const og = asm('magLens', root, { title: "Una lupa", sub: `f = +${O.f} cm: de ${M.MAG_INF}× a ${M.MAG_NEAR}×` });
    lens(og, B, 0, 3, { name: "Lupa", thick: 1.0 }); focal(og, B, -O.f); focal(og, B, O.f);
    const obg = asm('magObject', root, { title: "El objeto", sub: `${O.h} cm de alto, en F o justo dentro de F` });
    const ob = standing(obg, 'red', "Object");
    const ig = asm('magImage', root, { title: "La imagen virtual", sub: "derecha y ampliada, muy detrás del objeto" });
    const im = standing(ig, 'blue', "Imagen", 0.5);
    const rg = asm('magRays', root, { title: "Rayos hacia el ojo", sub: "casi paralelos: el ojo los enfoca relajado" });
    const r1 = ray(rg, "Rayo paralelo"), r2 = ray(rg, "Rayo central"), b1 = dashed(rg, "Prolongados hacia atrás", 24), b2 = dashed(rg, "Prolongados hacia atrás", 24);
    const eye = dot(rg, { name: "Ojo", r: 0.14 }); eye.position.copy(B.P(3, 0, 0.35));
    let so = 0, si = 0;
    labels.push(mark("<i>F</i>", () => B.P(-O.f - 0.5, 1.2)), mark('eye', () => B.P(2.4, -1.4)), live(() => B.P(-so - 1.5, O.h + 1.3), () => 'object'),
      live(() => Math.abs(si) < 48 ? B.P(si - 2, -O.h * si / so + 1.0) : null, () => "imagen virtual"));
    ups.push(s => {
      so = M.magSo(t(s, 'magnifier')); si = M.imageAt(O.f, so);
      ob.set(B.P(-so, 0, 0.1), O.h * 0.4);
      const hI = -O.h * si / so, show = Number.isFinite(si) && si > -48 && Math.abs(hI) < 12;
      im.visible = show; if (show) im.set(B.P(si, 0, 0.1), hI * 0.4);
      // the parallel ray leaves through the far F; the central ray goes straight on
      const e1 = clip(B, { x: 0, y: O.h }, { x: O.f, y: -O.h }), e2 = clip(B, { x: 0, y: 0 }, { x: so, y: -O.h });
      r1([B.P(-so, O.h, 0.35), B.P(0, O.h, 0.35), B.P(e1.x, e1.y, 0.35)]); r2([B.P(-so, O.h, 0.35), B.P(0, 0, 0.35), B.P(e2.x, e2.y, 0.35)]);
      if (show) { b1(B.P(0, O.h, 0.3), B.P(si, hI, 0.3)); b2(B.P(0, 0, 0.3), B.P(si, hI, 0.3)); } else { b1(null); b2(null); }
    });
  }

  // ---------- 4.3 the compound microscope: a real image by the objective, magnified again by the eyepiece ----------
  {
    const X = ST.microscope, O = M.MIC, B = board(X, [-2, 18], [-4, 4], 0.9, 0.5, 2);
    const og = asm('objective', root, { title: "El objetivo", sub: `f = ${O.fo} cm, cerca de la muestra` });
    lens(og, B, 0, 1.0, { name: "Objetivo", thick: 0.5 }); focal(og, B, -O.fo); focal(og, B, O.fo);
    const eg = asm('eyepiece', root, { title: "El ocular", sub: `f = ${O.fe} cm, una lupa para la primera imagen` });
    lens(eg, B, M.MIC_X, 3.6, { name: "Ocular", thick: 0.9 }); focal(eg, B, M.MIC_X - O.fe);
    const sg = asm('specimen', root, { title: "La muestra", sub: `${O.h * 10} mm de alto, justo fuera de F` });
    standing(sg, 'red', "Probeta").set(B.P(-O.so, 0, 0.1), O.h * 0.9);
    const ig = asm('micImage', root, { title: "La primera imagen", sub: `real, invertida, ${Math.abs(M.MIC_MO)}× la muestra` });
    standing(ig, 'blue', "Primera imagen", 0.5).set(B.P(M.MIC_SI, 0, 0.1), M.MIC_MO * O.h * 0.9);
    const rg = asm('micRays', root, { title: "Rayos a través del microscopio", sub: "se cruzan en la primera imagen y salen paralelos del ocular" });
    const slopes = [0, -O.h / O.so, -0.6], lensesM = [{ x: 0, f: O.fo }, { x: M.MIC_X, f: O.fe }];
    const paths = slopes.map(u => M.traceThin(lensesM, -O.so, O.h, u, 18).map(([x, y]) => B.P(x, Math.max(Math.min(y, 4), -4), 0.35)));
    paths.forEach(p => ray(rg, "Rayo", { legs: 3 })(p));
    const bs = paths.map(() => beads(rg, 6, { r: 0.07 }));
    labels.push(mark('objective', () => B.P(-1.4, 2.0), 'board'), mark('eyepiece', () => B.P(M.MIC_X - 1.4, 4.4), 'board'), mark("primera imagen", () => B.P(M.MIC_SI - 1.5, 0.8)));
    ups.push(s => { const u = t(s, 'microscope') / M.RUN.microscope; bs.forEach((b, i) => b(paths[i], u)); });
  }

  // ---------- 4.4 the refracting telescope: a star's angle multiplied by f_obj/f_eye ----------
  {
    const X = ST.telescope, O = M.TEL, x1 = O.fo + O.fe + 10, B = board(X, [-10, x1], [-6, 6], [0.3, 0.6], 2.5, 10);
    const og = asm('telObjective', root, { title: "El objetivo", sub: `f = ${O.fo} cm: forma la imagen de la estrella en su plano focal` });
    lens(og, B, 0, O.ap + 0.5, { name: "Objetivo", thick: 1.2 }); focal(og, B, O.fo);
    const eg = asm('telEyepiece', root, { title: "El ocular", sub: `f = ${O.fe} cm, con su foco en el mismo punto` });
    lens(eg, B, O.fo + O.fe, 3, { name: "Ocular", thick: 1.2 });
    const ig = asm('telImage', root, { title: "La imagen de la estrella", sub: "un punto en el plano focal compartido" });
    const pt = dot(ig, { name: "Imagen de la estrella", pal: 'blue', r: 0.1 }); pt.userData.home = null;
    const rg = asm('telIn', root, { title: "Luz de la estrella", sub: "rayos paralelos, inclinados por el ángulo de la estrella" });
    const og2 = asm('telOut', root, { title: "Luz hacia el ojo", sub: `otra vez paralela, inclinada ${Math.abs(M.TEL_M)}× más hacia el otro lado` });
    const ys = [-3, 0, 3], rin = ys.map(() => ray(rg, "Rayo de entrada", { legs: 1, pal: 'red' })), rmid = ys.map(() => ray(rg, "Rayo interior", { legs: 1 })), rout = ys.map(() => ray(og2, "Rayo de salida", { legs: 1, pal: 'blue' }));
    const bs = ys.map(() => beads(rg, 8, { r: 0.07 }));
    let a = 0;
    labels.push(live(() => B.P(-3, 5.3), () => `estrella a ${fmt(a, 2)}°`, "vec red"), live(() => B.P(O.fo + O.fe + 1, 5.3), () => `salida a ${fmt(-M.telOut(a), 1)}°`, "vec blue"));
    ups.push(s => {
      const c = t(s, 'telescope'); a = M.telA(c);
      const u = Math.tan(a * Math.PI / 180), lensesT = [{ x: 0, f: O.fo }, { x: O.fo + O.fe, f: O.fe }];
      pt.position.copy(B.P(O.fo, O.fo * u, 0.4));
      ys.forEach((y, i) => {
        const p = M.traceThin(lensesT, -10, y - 10 * u, u, x1).map(([x, yy]) => B.P(x, Math.max(Math.min(yy, 6), -6), 0.35));
        rin[i]([p[0], p[1]]); rmid[i]([p[1], p[2]]); rout[i]([p[2], p[3]]);
        bs[i](p, frac2(c / 2));
      });
    });
  }

  // ---------- 4.5 the stop and the f-number; a single lens focuses red and blue apart ----------
  {
    const X = ST.aperture, B = board(X, [-4, 14], [-3.2, 3.2], 1.0, 0.5, 2);
    const lg = asm('apLens', root, { title: "Una sola lente", sub: `flint denso, f = ${M.AP.f} cm en luz amarilla` });
    lens(lg, B, 0, 2.8, { name: "Lente", thick: 0.35 });
    const sg = asm('stop', root, { title: "El diafragma de apertura", sub: "un iris: su abertura D fija el número f N = f/D" });
    const blade = [1, -1].map(sgn => { const m = part(sg, box(0.12, 1, 1.2, 0.02), { pal: 'dark', tone: 'mid', name: "Lámina del iris" }); m.userData.home = null; return m; });
    const rg = asm('apRed', root, { title: "Luz roja", sub: `656 nm: enfoca a ${M.F_RED.toFixed(2)} cm` }), bg = asm('apBlue', root, { title: "Luz azul", sub: `486 nm: enfoca a ${M.F_BLUE.toFixed(2)} cm` });
    const red = [1, -1].map(() => ray(rg, "Rayo rojo", { pal: 'red', r: 0.028 })), blue = [1, -1].map(() => ray(bg, "Rayo azul", { pal: 'blue', r: 0.028 }));
    focal(rg, B, M.F_RED, "Foco rojo", 'red'); focal(bg, B, M.F_BLUE, "Foco azul", 'blue');
    let D = 0;
    labels.push(mark("foco azul", () => B.P(M.F_BLUE - 1.6, -0.5), "vec blue"), mark("foco rojo", () => B.P(M.F_RED + 0.2, -0.5), "vec red"), live(() => B.P(-3.6, 2.8), () => `<i>D</i> = ${D.toFixed(1)} cm &nbsp; <i>f</i>/${M.fNumber(D).toFixed(1)}`, 'vec'));
    ups.push(s => {
      D = M.apD(t(s, 'aperture'));
      blade.forEach((m, i) => { const sgn = i ? -1 : 1, top = 3.1, edge = D / 2; m.scale.y = (top - edge) * 1.0; m.position.copy(B.P(-0.3, sgn * (edge + top) / 2, 0.2)); });
      [[red, M.F_RED], [blue, M.F_BLUE]].forEach(([pair, fx]) => pair.forEach((set, i) => {
        const y = (i ? -1 : 1) * D / 2 * 0.98, e = clip(B, { x: 0, y }, { x: fx, y: -y });
        set([B.P(-4, y, 0.35), B.P(0, y, 0.35), B.P(e.x, e.y, 0.35)]);
      }));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
const frac2 = x => x - Math.floor(x);
