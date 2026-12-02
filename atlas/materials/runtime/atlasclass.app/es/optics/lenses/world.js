// The figure for Refraction and lenses: one scene per idea, spread along +x. Lenses and glass are pale paper solids on
// graph paper ruled in cm. Colour code: red is the object and the light arriving, blue the image and the light
// leaving; a virtual image is a pale blue, and a ray traced back to it is dashed.
import * as THREE from 'three';
import { graphBoard, dot, V } from '../kit.js';
import { part, lines } from '../engine/parts.js';
import { ray, dashed, standing, clip, glassMat, lens, mark, live, fmt } from '../light.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { surface: 0, lensmaker: 32, conv: 64, div: 96, pair: 128 };
export const UNIT = 0.25;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = (s, k) => M.T(s, k);
  const rayBoard = (X, [x0, x1], y = M.BOARD_Y, unit = UNIT, step = 10) => {
    const B = graphBoard(root, { at: [X, 0, 0], x: [x0, x1], y: [-y, y], unit, grid: [step / 2, step / 2], axes: false });
    lines(root, [...B.P(x0, 0, 0.01).toArray(), ...B.P(x1, 0, 0.01).toArray()], COLOR.axis);
    for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) if (x) labels.push({ cls: 'tick', html: fmt(x, 0), at: () => B.P(x, -y).add(V(0.15, -0.3, 0)) });
    labels.push(mark('cm', () => B.P(x1, -y).add(V(0.5, -0.3, 0))));
    return B;
  };
  const focal = (g, B, x, name = "Foco") => { const m = dot(g, { r: 0.08, pal: 'ink', name }); m.position.copy(B.P(x, 0, 0.3)); return m; };

  // ---------- 3.1 one curved surface: a glass rod's rounded end brings a point's rays to a point ----------
  {
    const X = ST.surface, S = M.SURF, U = 0.14, yb = 9, B = rayBoard(X, S.x, yb, U, 10), R = S.R, ap = 8;
    const xs = y => R - Math.sqrt(R * R - y * y);                     // the surface, vertex at 0, center at +R
    const gg = asm('rod', root, { title: "Una varilla de vidrio con un extremo redondeado", sub: `n = ${S.n2.toFixed(2)}, R = +${R} cm` });
    const sh = new THREE.Shape(), n = 32;
    for (let i = 0; i <= n; i++) { const y = -ap + 2 * ap * i / n; sh[i ? 'lineTo' : 'moveTo'](xs(y) * U, y * U); }
    sh.lineTo(S.x[1] * U, ap * U); sh.lineTo(S.x[1] * U, -ap * U);
    part(gg, new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false, curveSegments: 1 }).translate(X, 0, -0.25), { tone: 'mid', name: "Varilla de vidrio", mat: glassMat(0.3) });
    const og = asm('surfObject', root, { title: "Una fuente puntual sobre el eje", sub: "en el aire, a s_o frente a la superficie" });
    const od = dot(og, { name: "Fuente puntual", pal: 'red', r: 0.11 }); od.userData.home = null;
    const ig = asm('surfImage', root, { title: "El punto de la imagen", sub: "en el vidrio, donde se juntan los rayos refractados" });
    const id = dot(ig, { name: "Punto de la imagen", pal: 'blue', r: 0.11 }); id.userData.home = null;
    const rg = asm('surfRays', root, { title: "Rayos de la fuente", sub: "cada uno desviado según la ley de Snell donde cruza" });
    const NR = 6, rays = Array.from({ length: NR }, () => ray(rg, "Rayo"));
    const fp = focal(gg, B, M.SURF_F2, "Segundo foco");
    let so = 0;
    labels.push(mark(`aire &nbsp;<i>n</i> = ${S.n1.toFixed(2)}`, () => B.P(-58, 7.4), 'board'), mark(`vidrio &nbsp;<i>n</i> = ${S.n2.toFixed(2)}`, () => B.P(40, 7.4), 'board'),
      live(() => B.P(-so - 3, 2.2), () => `<i>s</i><sub>o</sub> = ${so.toFixed(0)}`, "vec red"), live(() => B.P(M.surfImage(so) - 3, 2.2), () => `<i>s</i><sub>i</sub> = ${M.surfImage(so).toFixed(0)}`, "vec blue"),
      mark("<i>F</i>′", () => B.P(M.SURF_F2 - 0.6, -2.4)));
    ups.push(s => {
      so = M.surfSo(t(s, 'surface'));
      od.position.copy(B.P(-so, 0, 0.35)); id.position.copy(B.P(M.surfImage(so), 0, 0.35));
      rays.forEach((set, i) => {
        const y = ((i < 3 ? 1 : -1) * (i % 3 + 1)) * 1.6;            // where it meets the surface (cm)
        const P = { x: xs(y), y }, dx = P.x + so, dy = P.y, L = Math.hypot(dx, dy), d = { x: dx / L, y: dy / L };
        const nx = (P.x - R) / R, ny = P.y / R, eta = S.n1 / S.n2, ci = -(nx * d.x + ny * d.y), k = 1 - eta * eta * (1 - ci * ci);
        const tx = eta * d.x + (eta * ci - Math.sqrt(k)) * nx, ty = eta * d.y + (eta * ci - Math.sqrt(k)) * ny;
        const e = clip({ x0: S.x[0], x1: S.x[1], y0: -yb, y1: yb }, P, { x: tx, y: ty });
        set([B.P(-so, 0, 0.35), B.P(P.x, P.y, 0.35), B.P(e.x, e.y, 0.35)]);
      });
    });
  }

  // ---------- 3.2 the lensmaker's equation: a fatter lens focuses closer ----------
  {
    const X = ST.lensmaker, U = 0.3, B = rayBoard(X, [-20, 40], 9, U, 10), ap = 6;
    const lg = asm('lmLens', root, { title: "Una lente biconvexa", sub: `n = ${M.LM.n.toFixed(2)}, R₁ = −R₂ = R` });
    const L0 = lens(lg, B, 0, ap, { name: "Lente biconvexa", thick: 1.3 }); L0.userData.home = null;
    const fg = asm('lmFocus', root, { title: "El punto focal", sub: "f = R/(2(n − 1)) para esta lente" });
    const fd = focal(fg, B, 10); fd.userData.home = null;
    const rg = asm('lmRays', root, { title: "Rayos paralelos al eje", sub: "desviados en la lente para cruzarse en F" });
    const ys = [-5, -3, -1, 1, 3, 5], rays = ys.map(() => ray(rg, "Rayo paralelo"));
    let R = 0, f = 0;
    labels.push(live(() => B.P(f - 1.2, -2.0), () => `<i>F</i> &nbsp;${f.toFixed(1)} cm`, "vec blue"), live(() => B.P(-1.5, 7.4), () => `<i>R</i> = ${R.toFixed(1)} cm`, 'vec'));
    ups.push(s => {
      R = M.lmR(t(s, 'lensmaker')); f = M.lensmaker(M.LM.n, R, -R);
      L0.scale.x = M.LM.lo / R; L0.position.x = B.P(0, 0).x * (1 - L0.scale.x);    // thicker for a tighter curve, about its own center
      fd.position.copy(B.P(f, 0, 0.35));
      rays.forEach((set, i) => { const y = ys[i], e = clip(B, { x: 0, y }, { x: f, y: -y }); set([B.P(-20, y, 0.35), B.P(0, y, 0.35), B.P(e.x, e.y, 0.35)]); });
    });
  }

  // ---------- 3.3 and 3.4: a converging or diverging lens, the object sliding through every case ----------
  const PRE = { conv: 'cl', div: 'dl' };
  const OPTIC = { conv: ["Lente convergente", "más gruesa en el centro: f = +10 cm"], div: ["Lente divergente", "más delgada en el centro: f = −10 cm"] };
  const RAYS = [["Rayo paralelo", "entra paralelo al eje, sale por el F lejano (o como si viniera del F cercano)"], ["Rayo focal", "entra por el F cercano (o hacia el F lejano), sale paralelo"], ["Rayo central", "por el centro de la lente, sin desviarse"]];
  for (const kind of ['conv', 'div']) {
    const X = ST[kind], O = M.optic[kind], B = rayBoard(X, O.x), p = PRE[kind];
    const og = asm(`${p}Optic`, root, { title: OPTIC[kind][0], sub: OPTIC[kind][1] });
    lens(og, B, 0, O.ap, { convex: kind === 'conv', name: OPTIC[kind][0] });
    for (const x of [-Math.abs(O.f), Math.abs(O.f)]) if (x >= O.x[0] && x <= O.x[1]) { focal(og, B, x); labels.push(mark("<i>F</i>", () => B.P(x, 1.6))); }
    const obg = asm(`${p}Object`, root, { title: "El objeto", sub: `una flecha roja de ${O.h} cm de alto, que se desliza por el eje` });
    const ob = standing(obg, 'red', "Object");
    const ig = asm(`${p}Image`, root, { title: "La imagen", sub: "donde se encuentran los rayos de la punta, o parecen encontrarse" });
    const im = standing(ig, 'blue', "Imagen");
    const rays = RAYS.map(([title, sub], i) => { const g = asm(`${p}Ray${i + 1}`, root, { title, sub }); return { set: ray(g, title), back: dashed(g, `${title}, trazado hacia atrás`, 22) }; });
    let so = 0, si = 0;
    const hi = () => -O.h * si / so, onBoard = () => Number.isFinite(si) && si > O.x[0] && si < O.x[1] && Math.abs(hi()) < M.BOARD_Y;
    labels.push(live(() => B.P(-so, O.h + 1.8), () => 'object'),
      live(() => onBoard() ? B.P(si, hi() + Math.sign(hi()) * 1.9) : null, () => si > 0 ? "imagen real" : "imagen virtual"));
    ups.push(s => {
      so = M.soOf(kind, t(s, kind)); si = M.imageAt(O.f, so);
      const sic = Number.isFinite(si) ? Math.max(Math.min(si, 1e5), -1e5) : 1e5, I = { x: sic, y: -O.h * sic / so }, real = sic > 0;
      ob.set(B.P(-so, 0, 0.05), O.h * UNIT);
      im.visible = onBoard(); if (im.visible) { im.set(B.P(si, 0, 0.05), hi() * UNIT); im.fade(real ? 1 : 0.5); }
      // where each ray crosses the lens plane: at the object's height; on the line through the near (or far) F; at the center
      const fx = -O.f, hits = [{ x: 0, y: O.h }, Math.abs(fx + so) > 0.3 ? { x: 0, y: O.h * (0 - fx) / (-so - fx) } : null, { x: 0, y: 0 }];
      rays.forEach(({ set, back }, i) => {
        const h = hits[i];
        if (!h || Math.abs(h.y) > O.ap) { set([]); back(null); return; }
        const d = real ? { x: I.x - h.x, y: I.y - h.y } : { x: h.x - I.x, y: h.y - I.y }, L = Math.hypot(d.x, d.y);
        const e = clip(B, h, { x: d.x / L, y: d.y / L });
        set([B.P(-so, O.h, 0.35), B.P(h.x, h.y, 0.35), B.P(e.x, e.y, 0.35)]);
        if (!real && onBoard()) back(B.P(h.x, h.y, 0.3), B.P(I.x, I.y, 0.3)); else back(null);
      });
    });
  }

  // ---------- 3.5 two lenses: the first lens's image is the second's object ----------
  {
    const X = ST.pair, P = M.PAIR, U = 0.2, B = rayBoard(X, P.x, 10, U, 10), ap = 9;
    const l1 = asm('lens1', root, { title: "Lente 1", sub: `convergente, f₁ = +${P.f1} cm` });
    lens(l1, B, 0, ap, { name: "Lente 1", thick: 1.6 }); focal(l1, B, -P.f1); focal(l1, B, P.f1);
    const l2 = asm('lens2', root, { title: "Lente 2", sub: `convergente, f₂ = +${P.f2} cm, en movimiento` });
    const L2 = lens(l2, B, 0, ap, { name: "Lente 2", thick: 1.6 }); L2.userData.home = null;
    const obg = asm('pairObject', root, { title: "El objeto", sub: `a ${P.so1} cm frente a la lente 1` });
    standing(obg, 'red', "Object").set(B.P(-P.so1, 0, 0.05), P.h * U);
    const i1g = asm('image1', root, { title: "La primera imagen", sub: "real e invertida: el objeto de la lente 2" });
    const i1 = standing(i1g, 'blue', "Primera imagen", 0.45);
    const ig = asm('image2', root, { title: "La imagen final", sub: "derecha, del doble de altura que el objeto" });
    const i2 = standing(ig, 'blue', "Imagen final");
    const rg = asm('pairRays', root, { title: "Rayos desde la punta", sub: "desviados en cada lente por turno" });
    const slopes = [0, -P.h / P.so1, -P.h / (P.so1 - P.f1)], rays = slopes.map(() => ray(rg, "Rayo", { legs: 3 }));
    let d = 0;
    labels.push(mark('1', () => B.P(-0.6, 9.6), 'board'), live(() => B.P(d - 0.6, 9.6), () => '2', 'board'),
      mark("primera imagen", () => B.P(M.pairImage(P.ex).si1 - 3, 1.2)), live(() => B.P(M.pairImage(d).x2 - 3, M.pairImage(d).m * P.h + 1.4), () => "imagen final"));
    ups.push(s => {
      d = M.pairD(t(s, 'pair'));
      const r = M.pairImage(d);
      L2.position.x = B.P(d, 0).x - B.P(0, 0).x;
      i1.set(B.P(r.si1, 0, 0.05), r.m1 * P.h * U);
      i2.visible = r.x2 < P.x[1]; if (i2.visible) i2.set(B.P(r.x2, 0, 0.05), r.m * P.h * U);
      const lenses = [{ x: 0, f: P.f1 }, { x: d, f: P.f2 }];
      rays.forEach((set, i) => set(M.traceThin(lenses, -P.so1, P.h, slopes[i], P.x[1]).map(([x, y]) => B.P(x, Math.max(Math.min(y, 10), -10), 0.35))));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
