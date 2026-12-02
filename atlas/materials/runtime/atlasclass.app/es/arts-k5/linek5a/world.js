// The figure: one scene per idea along +x, the camera flying between them page by page. Lines are ink tubes drawn by
// a moving pen on sheets of paper; shapes are cut from card. Colour code: red is the line being drawn right now (the
// dot on its walk, the pen's newest line, the shape closing, the edge being traced); blue the second kind of thing
// (the organic shapes beside the geometric ones). Every list and moment comes from model.js.
import * as THREE from 'three';
import { sheet, slab, ngon, disc, rect, blob, pen, path, stroke, setStroke, block, place, V } from '../k5a.js';
import { part, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, kinds: 40, feel: 80, geo: 120, organic: 160, contour: 200 };

const out = c => 1 - M.smooth(0.93, 0.995, M.U(c));    // what was drawn is taken away at the end of a run
const closed = pts => [...pts, pts[0]];
const toV = (pts, x, y, z = 0.08) => pts.map(([a, b]) => V(x + a, y + b, z));
// the outlines the shapes chapter draws and fills, as lists of [x, y]
const LEAF = [...Array.from({ length: 49 }, (_, i) => { const t = -1 + 2 * i / 48; return [1.3 * t, 0.62 * (1 - t * t) * (1 - 0.2 * t)]; }),
  ...Array.from({ length: 47 }, (_, i) => { const t = 1 - 2 * (i + 1) / 48; return [1.3 * t, -0.5 * (1 - t * t) * (1 + 0.2 * t)]; })];
const CLOUD = Array.from({ length: 120 }, (_, i) => { const a = 2 * Math.PI * i / 120, r = 0.72 + 0.2 * Math.abs(Math.cos(3 * a)); return [1.35 * r * Math.cos(a), 0.85 * r * Math.sin(a)]; });
const PUDDLE = blob(0.95, { k: 4, w: 0.3, seed: 19 }).map(([x, y]) => [1.3 * x, 0.75 * y]);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });

  // ---------- opener: a dot goes for a walk, and its path is a line ----------
  {
    const ox = ST.open;
    const pg = asm('page0', root, { title: "Una hoja de papel", sub: "donde empieza todo dibujo" });
    sheet(pg, 11, 6.4, [ox, 0, -0.1], { name: "Papel" });
    const g = asm('walk', root, { title: "Una línea", sub: "el camino que deja un punto al moverse" });
    const P = path(t => V(ox - 4.2 + 8.4 * t - 0.75 * Math.sin(6 * Math.PI * t), 1.5 * Math.sin(4 * Math.PI * t) * Math.cos(Math.PI * t * 0.9), 0.06), 400);
    const line = pen(g, { pal: 'ink', r: 0.06, n: 400, name: "El verso" });
    const dg = asm('dot', root, { title: "El punto", sub: "un punto que se mueve: por donde pasó queda la línea" });
    const dot = part(dg, new THREE.SphereGeometry(0.2, 24, 16), { pal: 'red', tone: 'hi', name: "El punto" }); dot.userData.home = null;
    ups.push(c => {
      const w = Math.max(M.walk(c) * (1 - M.smooth(0.86, 0.99, M.U(c))), 0.003);
      line.set(P, w); dot.position.copy(line.tip()).setZ(0.12);
    });
  }

  // ---------- VA:Cr2 six kinds of lines, drawn one after another ----------
  {
    const ox = ST.kinds, x0 = ox - 3, x1 = ox + 4.4, row = k => 2.9 - k * 1.16;
    sheet(asm('page1', root, { title: "Una hoja de papel", sub: "seis líneas, una debajo de otra" }), 11.4, 7.8, [ox, 0, -0.1]);
    const shapes = {
      straight: t => [0, 0],
      curved: t => [0, 0.5 * Math.sin(Math.PI * t) - 0.2],
      zigzag: t => [0, 0.36 * (2 * Math.abs(2 * (t * 6 - Math.floor(t * 6 + 0.5))) - 1)],
      wavy: t => [0, 0.32 * Math.sin(2 * Math.PI * 3 * t)],
    };
    M.KINDS.forEach((k, i) => {
      const y = row(i), g = asm(k, root, { title: `Una línea ${k}`, sub: { straight: "va en una dirección y nunca se dobla", curved: "se dobla suavemente, sin esquinas", zigzag: "esquinas puntiagudas, de un lado a otro", wavy: "sube y baja en curvas, una y otra vez", spiral: "da vueltas y vueltas alrededor de un centro", broken: "se detiene y vuelve a empezar: rayitas con huecos" }[k] });
      mark(k, V(x0 - 0.5, y, 0.1), 'mark');
      if (k === 'broken') {
        const dashes = Array.from({ length: 10 }, (_, j) => { const m = block(g, { pal: 'ink', tone: 'hi', name: "Guion" }); place(m, x0 + j * 0.76, x0 + j * 0.76 + 0.44, y - 0.05, y + 0.05, 0, 0.1); return m; });
        ups.push(c => { const u = M.kindU(c, i), o = out(c); dashes.forEach((m, j) => { m.visible = u * 10 > j + 0.2 && o > 0.5; m.material = shadeMat(u < 1 ? 'red' : 'ink'); }); });
        return;
      }
      const P = k === 'spiral'
        ? path(t => { const a = t * 3 * 2 * Math.PI, r = 0.06 + 0.46 * t; return V(ox + 0.6 + r * Math.cos(a), y + r * Math.sin(a), 0.06); }, 300)
        : path(t => { const [, dy] = shapes[k](t); return V(x0 + (x1 - x0) * t, y + dy, 0.06); }, 300);
      const m = pen(g, { pal: 'ink', r: 0.05, n: 300, name: `Línea ${k[0].toUpperCase() + k.slice(1)}` });
      ups.push(c => { const u = M.kindU(c, i); m.set(P, out(c) > 0.5 ? Math.max(u, 0.003) : 0); m.visible = u > 0 && out(c) > 0.5; m.material = shadeMat(u < 1 ? 'red' : 'ink'); });
    });
  }

  // ---------- VA:Re7 the way a line goes changes how it feels ----------
  {
    const ox = ST.feel, xs = [-3.9, 0, 3.9];
    M.FEEL.forEach(([k, feel], j) => {
      const x = ox + xs[j], g = asm(k, root, { title: `Líneas ${k[0].toUpperCase() + k.slice(1)}`, sub: `se sienten ${feel}` });
      sheet(g, 3.4, 4.6, [x, 0, -0.1], { name: "Tarjeta" });
      const rods = Array.from({ length: 4 }, () => stroke(g, { r: 0.06, pal: j === 2 ? 'red' : 'ink', tone: j === 2 ? 'hi' : 'mid', name: `Línea ${k[0].toUpperCase() + k.slice(1)}` }));
      mark(k, V(x, -2.75, 0.1), 'mark'); mark(feel, V(x, -3.25, 0.1), 'mark');
      ups.push(c => rods.forEach((m, i) => {
        if (j === 0) setStroke(m, V(x - 1.3, -1.5 + i, 0.06), V(x + 1.3, -1.5 + i, 0.06));
        else if (j === 1) setStroke(m, V(x - 1.2 + i * 0.8, -1.8, 0.06), V(x - 1.2 + i * 0.8, 1.8, 0.06));
        else { const a = Math.PI / 4 + M.TILT * M.sweep(c + i * 0.25, M.ROCK), cx = x - 0.9 + i * 0.6, h = 1.5; setStroke(m, V(cx - h * Math.cos(a) * 0.55, -h * Math.sin(a), 0.06), V(cx + h * Math.cos(a) * 0.55, h * Math.sin(a), 0.06)); }
      }));
    });
  }

  // ---------- VA:Cr2 a line that closes makes a shape ----------
  {
    const ox = ST.geo, xs = [-4.8, -1.6, 1.6, 4.8];
    sheet(asm('page3', root, { title: "Una hoja de papel", sub: "cuatro líneas que se cierran" }), 13, 5, [ox, 0, -0.1]);
    const outline = { circle: disc(1.1, 96), square: rect(2, 2), triangle: ngon(3, 1.25, 0).map(([x, y]) => [x, y - 0.25]), rectangle: rect(2.6, 1.5) };
    M.SHAPES.forEach(([k, sides], i) => {
      const x = ox + xs[i], g = asm(k, root, { title: `A ${k}`, sub: sides ? `una línea cerrada con ${sides} lados rectos` : "una línea cerrada que se curva todo el camino" });
      const P = toV(closed(outline[k]), x, 0, 0.1).flatMap((p, j, a) => j ? [a[j - 1].clone().lerp(p, 0.5), p] : [p]);   // extra points so corners stay sharp
      const m = pen(g, { pal: 'ink', r: 0.05, n: 300, name: `Contorno de ${k}` });
      const fill = slab(g, outline[k], { pal: 'paper', depth: 0.06, name: `El ${k}`, pos: [x, 0, 0] }); fill.userData.home = null;
      mark(k, V(x, -1.75, 0.1), 'mark');
      ups.push(c => {
        const u = M.shapeU(c, i), o = out(c) > 0.5, d = M.smooth(0, 0.75, u), f = M.smooth(0.75, 0.95, u);
        m.set(P, o ? Math.max(d, 0.003) : 0); m.visible = u > 0 && o; m.material = shadeMat(u < 1 ? 'red' : 'ink');
        fill.visible = f > 0.01 && o; fill.scale.set(1, 1, Math.max(f, 0.01)); fill.material = shadeMat(u < 1 ? 'red' : 'paper');
      });
    });
  }

  // ---------- VA:Re7 geometric shapes and organic shapes ----------
  {
    const ox = ST.organic;
    const gg = asm('geometric', root, { title: "Formas geométricas", sub: "exactas: hechas con reglas, compases y medidas" });
    sheet(gg, 5.4, 6.6, [ox - 3.2, 0, -0.1], { name: "Tarjeta" });
    [[disc(0.85), 2], [rect(1.6, 1.6), 0], [ngon(3, 1).map(([x, y]) => [x, y - 0.2]), -2.1]].forEach(([s, y], i) => {
      slab(gg, s, { pal: 'paper', depth: 0.1, name: M.GEOMETRIC[i][0].toUpperCase() + M.GEOMETRIC[i].slice(1), pos: [ox - 3.6, y, 0] });
      mark(M.GEOMETRIC[i], V(ox - 1.75, y, 0.1), 'mark');
    });
    const og = asm('organic', root, { title: "Formas orgánicas", sub: "libres y desiguales, como las figuras que hay en la naturaleza" });
    sheet(og, 5.4, 6.6, [ox + 3.2, 0, -0.1], { name: "Tarjeta" });
    const tg = asm('traced', root, { title: "Trazar una figura orgánica", sub: "su borde se curva y se dobla, sin lados rectos" });
    [[LEAF, 2], [CLOUD, 0], [PUDDLE, -2.1]].forEach(([s, y], i) => {
      slab(i === 1 ? tg : og, s, { pal: 'blue', depth: 0.1, name: M.ORGANIC[i][0].toUpperCase() + M.ORGANIC[i].slice(1), pos: [ox + 2.7, y, 0] });
      mark(M.ORGANIC[i], V(ox + 4.65, y, 0.1), 'mark');
    });
    pen(og, { pal: 'ink', r: 0.03, n: 40, name: "La nervadura de la hoja", pts: [V(ox + 2.7 - 1.45, 2, 0.13), V(ox + 2.7 + 1.1, 2.05, 0.13)] });
    const tr = pen(tg, { pal: 'red', r: 0.06, n: 240, name: "Trazar el borde" });
    const TP = toV(closed(CLOUD), ox + 2.7, 0, 0.16);
    ups.push(c => tr.set(TP, Math.max(M.trace(c) * out(c), 0.003)));
  }

  // ---------- VA:Cr2 contour: the eye follows the edge, the pen follows the eye ----------
  {
    const ox = ST.contour, vx = ox - 2.6, px = ox + 2.8, y0 = -2;
    const vg = asm('vase', root, { title: "Un jarrón", sub: "la cosa que se dibuja: un sólido al que podrías darle la vuelta" });
    const prof = path(t => new THREE.Vector2(Math.max(M.vaseR(t * M.H), 0.01), t * M.H), 80);
    part(vg, new THREE.LatheGeometry([new THREE.Vector2(0.001, 0), ...prof], 64), { pal: 'paper', tone: 'mid', name: "Jarrón", pos: [vx, y0, 0] });
    // the outline: up the right edge, across the lip, down the left edge, across the foot
    const edge = sx => path(t => V(sx * M.vaseR(t * M.H), y0 + t * M.H, 0), 120);
    const loop = [...edge(1), ...edge(-1).reverse()]; loop.push(loop[0].clone());
    const eg = asm('eye', root, { title: "Hacia dónde mira el ojo", sub: "despacio a lo largo del borde del florero" });
    const eye = part(eg, new THREE.SphereGeometry(0.16, 20, 14), { pal: 'red', tone: 'hi', name: "El lugar del ojo en el borde" }); eye.userData.home = null;
    const pg = asm('drawing', root, { title: "Un dibujo de contorno", sub: "una línea que sigue el borde de la cosa" });
    sheet(pg, 4.6, 5.6, [px, 0, -0.1], { name: "Papel" });
    const line = pen(pg, { pal: 'red', r: 0.05, n: 300, name: "Línea de contorno" });
    const drawn = loop.map(p => V(px + p.x * 0.95, p.y * 0.95, 0.06));
    const lead = pen(eg, { pal: 'dark', tone: 'lo', r: 0.015, n: 60, name: "Del borde al papel" });
    ups.push(c => {
      const u = Math.max(M.contour(c) * out(c), 0.003);
      line.set(drawn, u); eye.position.copy(line.tip()).setX(line.tip().x / 0.95 - px / 0.95 + vx).setY(line.tip().y / 0.95).setZ(0);
      lead.set([eye.position, line.tip()], 1);
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
