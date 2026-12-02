// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Every picture plane is a sheet of paper standing upright; the shapes composed on it are thin paper cut-outs (ink and grey
// for value), its grid and construction lines are thin rods, and drawings made in perspective are flat paper faces with
// ink edges. Colour code: red is what the page is about (the focal point, the subject, the crop frame, the square being cut
// off, the vanishing point, the eye's path, the shape that negative space makes, the foreshortened drawing, the eye and its
// lines of sight, the thumbnail chosen); blue the second thing (the horizon and eye level, the grid's columns, the golden
// rectangle left over). Every moving thing runs on its scene's loop (model.js RUN), so nothing ever jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, lines, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { thirds: 0, format: 40, crop: 80, golden: 120, grid: 160, weight: 200, path: 240, negative: 280, depth: 320, onept: 360, twopt: 400, fore: 440, view: 480, thumbs: 520 };

const { smooth, lerp } = M, D2R = Math.PI / 180;
const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const T1 = V(), T2 = V(), T3 = V();
const UNIT = box(1, 1, 1, 0.012), DISC = cyl(1, 1, 48);
// a sheet of paper standing in the scene, facing the reader
const sheet = (parent, w, h, x, y, { pal = 'board', tone = 'lo', name = "Plano pictórico", z = 0, d = 0.12 } = {}) => part(parent, box(w, h, d, 0.03), { pal, tone, name, pos: [x, y, z] });
// a thin cut-out laid on a sheet
const tile = (parent, w, h, x, y, { pal = 'dark', tone = 'mid', name, z = 0.14, d = 0.08, ex = [0, 0, 0.6] } = {}) => part(parent, box(w, h, d, 0.02), { pal, tone, name, pos: [x, y, z], ex });
// a block that update() moves and resizes: a unit box scaled, the explode springs leaving it alone
const block = (parent, { pal = 'dark', tone = 'mid', name, mat } = {}) => { const m = part(parent, UNIT, { pal, tone, name, mat }); m.userData.home = null; return m; };
const setBlock = (m, x, y, z, w, h, d = 0.08) => { m.visible = w > 0.01 && h > 0.01; m.position.set(x, y, z); m.scale.set(Math.max(w, 1e-3), Math.max(h, 1e-3), d); };
// a disc facing the reader (a flat cylinder turned onto z); sy squashes it into an ellipse
const disc = (parent, r, x, y, { pal = 'red', tone = 'hi', name, z = 0.16, d = 0.08, move = false, ex = [0, 0, 0.6] } = {}) => {
  const m = part(parent, DISC, { pal, tone, name, pos: [x, y, z], rot: [Math.PI / 2, 0, 0], ex }); m.scale.set(r, d, r); if (move) m.userData.home = null; return m;
};
// a material that fades: its own clone, so fading one thing fades nothing else
const fader = (pal, o = 1) => { const m = shadeMat(pal, { opacity: 0.999 }).clone(); m.transparent = true; m.depthWrite = false; m.uniforms.uOpacity.value = o; return m; };
// a flat four-cornered face whose corners update() rewrites (the faces of a box drawn in perspective)
function face(parent, pal, name, tone = 'lo') {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const mat = shadeMat(pal).clone(); mat.side = THREE.DoubleSide;
  const m = part(parent, g, { pal, tone, name, mat }); m.userData.home = null; m.frustumCulled = false;
  m.set = (a, b, c, d) => { const p = g.attributes.position.array; [a, b, c, d].forEach((q, i) => { p[3 * i] = q.x; p[3 * i + 1] = q.y; p[3 * i + 2] = q.z; }); g.attributes.position.needsUpdate = true; };
  return m;
}
// a rectangle of rods (a frame, an outline), moved with setFrame
const frame = (parent, o) => [0, 1, 2, 3].map(() => rod(parent, o));
const setFrame = (R, x0, y0, x1, y1, z) => { const c = [V(x0, y0, z), V(x1, y0, z), V(x1, y1, z), V(x0, y1, z)]; R.forEach((m, i) => setRod(m, c[i], c[(i + 1) % 4])); };
// a flat outline (a ghost), never part of the edge pass
const outline = (parent, x0, y0, x1, y1, z, color = COLOR.faint) => lines(parent, [x0, y0, z, x1, y0, z, x1, y0, z, x1, y1, z, x1, y1, z, x0, y1, z, x0, y1, z, x0, y0, z], color);
// where two lines meet: the line through a and b, and the one through c and d (2-D, z kept from a)
const meet = (a, b, c, d, out) => {
  const r = [b.x - a.x, b.y - a.y], s = [d.x - c.x, d.y - c.y], den = r[0] * s[1] - r[1] * s[0], t = ((c.x - a.x) * s[1] - (c.y - a.y) * s[0]) / den;
  return out.set(a.x + t * r[0], a.y + t * r[1], a.z);
};
const lerpV = (a, b, t, out) => out.set(lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red'), PAPER = shadeMat('paper'), BASE = shadeMat('base'), DARK = shadeMat('dark');

  // ---------- opener and 4.3: the picture plane, its grid of thirds, and a focal point moving between places ----------
  {
    const X = ST.thirds, W = M.PLANE.w, H = M.PLANE.h, x0 = X - W / 2, P = (fx, fy, z) => V(x0 + fx * W, fy * H, z);
    const pl = asm('plane', root, { title: "El plano del cuadro", sub: "la superficie plana sobre la que se hace la composición: aquí 3:2" });
    sheet(pl, W, H, X, H / 2);
    const hz = asm('horizon', root, { title: "La línea del horizonte", sub: "donde el suelo se encuentra con el cielo; sube o baja a un tercio junto con el punto focal" });
    const ground = block(hz, { pal: 'base', tone: 'faint', name: "Suelo" });
    const hl = rod(hz, { pal: 'ink', tone: 'mid', r: 0.035, name: "Línea del horizonte" });
    const gr = asm('thirdsGrid', root, { title: "La retícula de tercios", sub: "dos líneas en cada sentido: nueve partes iguales y cuatro cruces" });
    [1 / 3, 2 / 3].forEach(t => { setRod(rod(gr, { pal: 'dark', tone: 'lo', r: 0.022, name: "Línea de tercio" }), P(t, 0.01, 0.2), P(t, 0.99, 0.2)); setRod(rod(gr, { pal: 'dark', tone: 'lo', r: 0.022, name: "Línea de tercio" }), P(0.005, t, 0.2), P(0.995, t, 0.2)); });
    M.FOCAL.slice(1).forEach(p => disc(gr, 0.14, ...P(p.at[0], p.at[1], 0.2).toArray().slice(0, 2), { pal: 'dark', tone: 'mid', name: "Punto de poder", z: 0.22 }));
    const fo = asm('focal', root, { title: "El punto focal", sub: "la forma a la que va primero la mirada" });
    const dot = disc(fo, 0.75, X, H / 2, { name: "Foco", z: 0.3, move: true });
    let fx = 0.5, fy = 0.5, hy = 0.5, k = 0;
    labels.push(mark("plano del cuadro", P(0.12, 1.06, 0), 'tick'), mark('1/3', P(1 / 3, -0.06, 0.2), 'tick'), mark('2/3', P(2 / 3, -0.06, 0.2), 'tick'),
      mark('1/3', P(-0.04, 1 / 3, 0.2), 'tick'), mark('2/3', P(-0.04, 2 / 3, 0.2), 'tick'),
      live(() => P(1.07, hy, 0.2), () => 'horizon', "vec blue"), live(() => P(fx, fy + 0.15, 0.4), () => "punto focal", "vec red"),
      live(() => P(0.5, 1.13, 0), () => `on ${M.FOCAL[k].name}`, 'board'));
    ups.push(s => {
      const q = M.cycle(s, 'thirds', M.FOCAL.length), a = M.FOCAL[q.k], b = M.FOCAL[q.next]; k = q.go > 0.5 ? q.next : q.k;
      fx = lerp(a.at[0], b.at[0], q.go); fy = lerp(a.at[1], b.at[1], q.go); hy = lerp(M.horizonOf(a), M.horizonOf(b), q.go);
      setBlock(ground, X, hy * H / 2, 0.1, W - 0.12, hy * H - 0.06, 0.04);
      setRod(hl, P(0.004, hy, 0.15), P(0.996, hy, 0.15));
      dot.position.copy(P(fx, fy, 0.3));
    });
  }

  // ---------- 4.1 the format: one picture plane taking five standard shapes, its area kept the same ----------
  {
    const X = ST.format, CY = 5;
    const fm = asm('format', root, { title: "El formato", sub: "la forma y el tamaño del plano pictórico, fijados antes de dibujar nada" });
    const pl = block(fm, { pal: 'board', tone: 'mid', name: "Plano pictórico" });
    const hl = rod(fm, { pal: 'ink', tone: 'mid', r: 0.03, name: "Línea del horizonte" });
    const gh = asm('ghosts', root, { title: "Los cinco formatos", sub: "cada contorno tiene la misma área" });
    M.FORMATS.forEach(F => { const { w, h } = M.sizeOf(F); outline(gh, X - w / 2, CY - h / 2, X + w / 2, CY + h / 2, -0.08, COLOR.lo); });
    const sj = asm('subject', root, { title: "El sujeto", sub: "un disco en el centro, igual en todos los formatos" });
    const dot = disc(sj, 0.85, X, CY, { name: "Sujeto", z: 0.2 });
    let w = 1, h = 1, k = 0;
    labels.push(live(() => V(X, CY + h / 2 + 0.75, 0), () => `${M.FORMATS[k].name} · ${M.f(M.ratioOf(M.FORMATS[k]), 3)}`, 'board'),
      live(() => V(X, CY - h / 2 - 0.55, 0), () => M.FORMATS[k].where, 'tick'),
      live(() => V(X - w / 2 - 0.55, CY, 0), () => 'h', 'axis'), live(() => V(X, CY - h / 2 - 1.15, 0), () => 'w', 'axis'));
    ups.push(s => {
      const q = M.cycle(s, 'format', M.FORMATS.length, 0.7), a = M.sizeOf(M.FORMATS[q.k]), b = M.sizeOf(M.FORMATS[q.next]); k = q.go > 0.5 ? q.next : q.k;
      w = lerp(a.w, b.w, q.go); h = lerp(a.h, b.h, q.go);
      setBlock(pl, X, CY, 0, w, h, 0.12);
      setRod(hl, V(X - w / 2 + 0.02, CY - h / 6, 0.1), V(X + w / 2 - 0.02, CY - h / 6, 0.1));
    });
  }

  // ---------- 4.2 cropping: one field, a frame choosing four different pictures out of it ----------
  {
    const X = ST.crop, CY = 5, FW = M.FIELD.w, FH = M.FIELD.h, P = (x, y, z = 0) => V(X + x, CY + y, z);
    const fd = asm('field', root, { title: "El terreno", sub: "todo lo que el artista podría incluir" });
    sheet(fd, FW, FH, X, CY, { name: "Campo" });
    setRod(rod(fd, { pal: 'ink', tone: 'mid', r: 0.03, name: "Línea del horizonte" }), P(-FW / 2 + 0.02, -1.2, 0.1), P(FW / 2 - 0.02, -1.2, 0.1));
    tile(fd, 1, 6, ...P(-4.5, 0).toArray().slice(0, 2), { pal: 'ink', name: "Barra oscura" });
    tile(fd, 2, 2, ...P(-6, 3).toArray().slice(0, 2), { name: "Cuadrado gris" });
    tile(fd, 3, 1.6, ...P(-1.2, -3).toArray().slice(0, 2), { pal: 'base', name: "Bloque pálido" });
    tile(fd, 1.6, 1.6, ...P(6, -2.6).toArray().slice(0, 2), { pal: 'base', name: "Cuadrado pálido" });
    disc(fd, 0.6, ...P(5.8, 3.4).toArray().slice(0, 2), { pal: 'dark', tone: 'mid', name: "Disco gris" });
    const sj = asm('subjectC', root, { title: "El sujeto", sub: "la forma de la que trata la imagen" });
    disc(sj, M.SUBJ.r, ...P(M.SUBJ.x, M.SUBJ.y).toArray().slice(0, 2), { name: "Sujeto" });
    const cr = asm('cropFrame', root, { title: "El cultivo", sub: "el marco decide qué entra en la imagen y qué se corta" });
    const R = frame(cr, { pal: 'red', tone: 'lo', r: 0.09, name: "Marco de recorte" });
    const mat = fader('paper', 0.82), masks = [0, 1, 2, 3].map(() => block(cr, { name: "Recortado", mat }));
    let C = M.CROPS[0], k = 0;
    labels.push(live(() => P(C.x, C.y + C.h / 2 + 0.7), () => M.CROPS[k].name, 'board'), live(() => P(C.x, C.y - C.h / 2 - 0.6), () => `${M.f(C.w, 1)} × ${M.f(C.h, 1)}`, 'tick'));
    ups.push(s => {
      const q = M.cycle(s, 'crop', M.CROPS.length), a = M.CROPS[q.k], b = M.CROPS[q.next]; k = q.go > 0.5 ? q.next : q.k;
      C = { x: lerp(a.x, b.x, q.go), y: lerp(a.y, b.y, q.go), w: lerp(a.w, b.w, q.go), h: lerp(a.h, b.h, q.go) };
      const l = Math.max(C.x - C.w / 2, -FW / 2), r = Math.min(C.x + C.w / 2, FW / 2), bo = Math.max(C.y - C.h / 2, -FH / 2), t = Math.min(C.y + C.h / 2, FH / 2);
      setFrame(R, X + l, CY + bo, X + r, CY + t, 0.42);
      const z = 0.36, X0 = -FW / 2, X1 = FW / 2, Y0 = -FH / 2, Y1 = FH / 2;
      setBlock(masks[0], X, CY + (t + Y1) / 2, z, FW, Y1 - t, 0.03);
      setBlock(masks[1], X, CY + (Y0 + bo) / 2, z, FW, bo - Y0, 0.03);
      setBlock(masks[2], X + (X0 + l) / 2, CY + (bo + t) / 2, z, l - X0, t - bo, 0.03);
      setBlock(masks[3], X + (r + X1) / 2, CY + (bo + t) / 2, z, X1 - r, t - bo, 0.03);
    });
  }

  // ---------- 4.4 the golden ratio: squares cut off a golden rectangle, each leaving a smaller golden rectangle ----------
  {
    const X = ST.golden, H = M.GOLD.h, W = M.PHI * H, x0 = X - W / 2, y0 = 1.2, P = (x, y, z = 0) => V(x0 + x, y0 + y, z);
    const gd = asm('gold', root, { title: "El rectángulo áureo", sub: "lado largo ÷ lado corto = φ ≈ 1.618" });
    sheet(gd, W + 0.3, H + 0.3, X, y0 + H / 2, { name: "Rectángulo áureo" });
    const sq = asm('squares', root, { title: "Los cuadrados", sub: "cada uno se corta del rectángulo que dejó el anterior" });
    const tiles = M.SQUARES.map((q, i) => { const m = tile(sq, q.s - 0.08, q.s - 0.08, x0 + q.x + q.s / 2, y0 + q.y + q.s / 2, { pal: i % 2 ? 'base' : 'paper', name: `Cuadrado ${i + 1}`, ex: [0, 0, 0.3 + 0.1 * i] }); m.userData.mat0 = m.material; return m; });
    const rs = asm('rest', root, { title: "El rectángulo restante", sub: "otra vez áureo: sus lados tienen la misma razón, φ" });
    const R = frame(rs, { pal: 'blue', tone: 'lo', r: 0.07, name: "Rectángulo restante" });
    const th = asm('thirdsLine', root, { title: "Sección áurea y tercios", sub: "0.618 del camino a lo ancho frente a 0.667" });
    setRod(rod(th, { pal: 'dark', tone: 'lo', r: 0.025, name: "Línea de dos tercios" }), P(2 * W / 3, -0.35, 0.3), P(2 * W / 3, H + 0.35, 0.3));
    setRod(rod(th, { pal: 'red', tone: 'lo', r: 0.045, name: "Sección áurea" }), P(H, -0.35, 0.3), P(H, H + 0.35, 0.3));
    let k = 0;
    labels.push(mark('0.618', P(H - 0.6, -0.75, 0.3), "vec red"), mark('0.667', P(2 * W / 3 + 0.6, -0.75, 0.3), 'tick'),
      mark(`${M.f(W, 2)}`, P(W / 2, H + 0.75, 0), 'tick'), mark(`${M.f(H, 0)}`, P(-0.6, H / 2, 0), 'tick'),
      ...M.SQUARES.slice(0, 4).map((q, i) => live(() => i <= k ? P(q.x + q.s / 2, q.y + q.s / 2, 0.4) : null, () => M.f(q.s, 2), i === k ? "vec red" : 'tick')),
      live(() => P(W / 2, H + 1.45, 0), () => { const r = M.SQUARES[k].rest; return `restante: ${M.f(Math.max(r.w, r.h), 3)} ÷ ${M.f(Math.min(r.w, r.h), 3)} = ${M.f(Math.max(r.w, r.h) / Math.min(r.w, r.h), 3)}`; }, 'board'));
    ups.push(s => {
      k = M.cycle(s, 'golden', M.GOLD.n).k;
      tiles.forEach((m, i) => { m.visible = i <= k; m.material = i === k ? RED : m.userData.mat0; });
      const r = M.SQUARES[k].rest; setFrame(R, x0 + r.x + 0.03, y0 + r.y + 0.03, x0 + r.x + r.w - 0.03, y0 + r.y + r.h - 0.03, 0.26);
    });
  }

  // ---------- 4.5 a layout grid: a letter page of four columns and five rows; the blocks snap to it in three layouts ----------
  {
    const X = ST.grid, S = 0.8, PW = M.PAGE.w * S, PH = M.PAGE.h * S, px0 = X - PW / 2, py0 = 0.6 + PH, at = (x, y, z = 0) => V(px0 + x * S, py0 - y * S, z);
    const pg = asm('page', root, { title: "La página", sub: `${M.PAGE.w} × ${M.PAGE.h} in, márgenes de ${M.PAGE.m} in` });
    sheet(pg, PW, PH, X, py0 - PH / 2, { name: "Página" });
    const gd = asm('columns', root, { title: "La cuadrícula", sub: `${M.PAGE.cols} columnas y ${M.PAGE.rows} filas, medianiles de ${M.PAGE.gut} in` });
    const cm = fader('blue', 0.16);
    for (let c = 0; c < M.PAGE.cols; c++) { const x = M.PAGE.m + c * (M.COL + M.PAGE.gut); part(gd, box(M.COL * S, M.LIVE.h * S, 0.02, 0.005), { pal: 'blue', tone: 'faint', name: "Columna", mat: cm, pos: [at(x + M.COL / 2, 0).x, at(0, M.PAGE.m + M.LIVE.h / 2).y, 0.08] }); }
    const rl = [];
    for (let r = 0; r <= M.PAGE.rows; r++) for (const y of r === 0 ? [M.PAGE.m] : r === M.PAGE.rows ? [M.PAGE.m + M.LIVE.h] : [M.PAGE.m + r * (M.ROW + M.PAGE.gut) - M.PAGE.gut, M.PAGE.m + r * (M.ROW + M.PAGE.gut)]) rl.push(...at(M.PAGE.m, y, 0.1).toArray(), ...at(M.PAGE.m + M.LIVE.w, y, 0.1).toArray());
    lines(gd, rl, COLOR.blueLo);
    const im = asm('img', root, { title: "La imagen", sub: "el bloque más grande: abarca columnas y filas completas" });
    const imgB = block(im, { pal: 'dark', tone: 'mid', name: "Imagen" });
    const bl = asm('blocks', root, { title: "Título y texto", sub: "cada bloque empieza y termina en el borde de una columna" });
    const B = { img: imgB, head: block(bl, { pal: 'ink', tone: 'mid', name: "Título" }) };
    ['t1', 't2', 't3', 't4'].forEach(k => { B[k] = block(bl, { pal: 'base', tone: 'mid', name: "Columna de texto" }); });
    let k = 0, cs = 4;
    labels.push(mark('margin', at(M.PAGE.m / 2, -0.35), 'tick'), mark('column', at(M.PAGE.m + M.COL / 2, M.PAGE.h + 0.3), 'tick'),
      mark('gutter', at(M.PAGE.m + M.COL + M.PAGE.gut / 2, M.PAGE.h + 0.75), 'tick'),
      live(() => at(M.PAGE.w / 2, -0.95), () => M.LAYOUTS[k].name, 'board'),
      live(() => at(M.PAGE.w + 1.9, M.PAGE.h / 2), () => `imagen: ${cs} columnas<br>${M.f(M.spanW(cs), 3)} in`, 'tick'));
    ups.push(s => {
      const q = M.cycle(s, 'grid', M.LAYOUTS.length, 0.7), La = M.LAYOUTS[q.k], Lb = M.LAYOUTS[q.next]; k = q.go > 0.5 ? q.next : q.k; cs = M.LAYOUTS[k].img[1];
      for (const b of M.BLOCKS) {
        const ra = M.rectOf(La[b]), rb = M.rectOf(Lb[b]), x = lerp(ra.x, rb.x, q.go), y = lerp(ra.y, rb.y, q.go), w = lerp(ra.w, rb.w, q.go), h = lerp(ra.h, rb.h, q.go);
        const c = at(x + w / 2, y + h / 2); setBlock(B[b], c.x, c.y, b === 'img' ? 0.2 : 0.17, w * S - 0.04, h * S - 0.04, b === 'head' ? 0.1 : 0.06);
      }
    });
  }

  // ---------- 4.6 visual weight: the picture plane on a fulcrum; a small dark square slides out to balance a big light one ----------
  {
    const X = ST.weight, W = 12, H = 7;
    const fl = asm('fulcrum', root, { title: "El centro", sub: "el peso visual gira en torno al medio del plano pictórico" });
    part(fl, new THREE.ConeGeometry(0.8, 1.4, 4), { pal: 'dark', tone: 'mid', name: "Punto de apoyo", pos: [X, 0.7, 0], rot: [0, Math.PI / 4, 0] });
    part(fl, box(16, 0.2, 3, 0.03), { pal: 'base', tone: 'faint', name: "Suelo", pos: [X, -0.1, 0] });
    const g = new THREE.Group(); g.position.set(X, 1.45, 0); root.add(g);
    const pl = asm('wplane', g, { title: "El plano del cuadro", sub: "se inclina hacia el lado más pesado y se nivela cuando los dos se equilibran" });
    sheet(pl, W, H, 0, H / 2 + 0.1);
    part(pl, box(W + 0.4, 0.14, 0.6, 0.03), { pal: 'dark', tone: 'mid', name: "Viga", pos: [0, 0, 0] });
    const lt = asm('heavy', g, { title: "Grande y claro", sub: `lado ${M.LEFT.side}, factor de valor ${M.LEFT.value}: peso ${M.weightOf(M.LEFT)}` });
    tile(lt, M.LEFT.side, M.LEFT.side, -M.LEFT.d, 3.6, { pal: 'base', name: "Cuadrado grande y claro" });
    const dk = asm('dense', g, { title: "Pequeño y oscuro", sub: `lado ${M.RIGHT.side}, factor de valor ${M.RIGHT.value}: peso ${M.weightOf(M.RIGHT)}` });
    const sq = tile(dk, M.RIGHT.side, M.RIGHT.side, 2, 3.6, { pal: 'ink', name: "Cuadrado pequeño y oscuro" }); sq.userData.home = null;
    setRod(rod(pl, { pal: 'dark', tone: 'faint', r: 0.02, name: "Línea central" }), V(0, 0.2, 0.2), V(0, H, 0.2));
    let d = 2;
    const w = (x, y) => () => g.localToWorld(V(x, y, 0.3));
    labels.push(mark("grande, claro", w(-M.LEFT.d, 1.65), 'tick'), live(() => g.localToWorld(V(d, 2.45, 0.3)), () => "pequeño, oscuro", 'tick'),
      mark('center', V(X, -0.75, 1.6), 'tick'),
      live(() => V(X, H + 2.6, 0), () => { const m = M.weightOf(M.RIGHT) * d; return `izquierda ${M.f(M.MOM_L, 1)} · derecha ${M.f(m, 1)}: ${Math.abs(m - M.MOM_L) < 0.6 ? 'balanced' : m > M.MOM_L ? "se inclina a la derecha" : "se inclina a la izquierda"}`; }, 'board'));
    ups.push(s => {
      d = M.dAt(M.clk(s, 'weight'));
      sq.position.set(d, 3.6, 0.14);
      g.rotation.z = -M.tiltAt(d) * D2R;
    });
  }

  // ---------- 4.7 the eye path: a bead travels the route a viewer's eye is likely to take ----------
  {
    const X = ST.path, W = 12, H = 8, x0 = X - W / 2, P = (fx, fy, z = 0) => V(x0 + fx * W, fy * H, z);
    const pl = asm('pplane', root, { title: "El plano del cuadro", sub: "una composición hecha para mover la mirada" });
    sheet(pl, W, H, X, H / 2);
    tile(pl, 1.8, 1.2, ...P(0.86, 0.2).toArray().slice(0, 2), { pal: 'base', tone: 'lo', name: "Bloque tranquilo" });
    const fo = asm('focal2', root, { title: "El punto focal", sub: "rojo sobre pálido: el contraste más fuerte de la imagen" });
    disc(fo, 0.8, ...P(...M.STOPS[0].at).toArray().slice(0, 2), { name: "Foco" });
    const dg = asm('diag', root, { title: "Una línea diagonal", sub: "direccional: lleva la mirada a lo largo de ella" });
    setRod(rod(dg, { pal: 'ink', tone: 'mid', r: 0.08, name: "Línea diagonal" }), P(0.6, 0.52, 0.2), P(0.36, 0.24, 0.2));
    const br = asm('bar', root, { title: "Una barra oscura", sub: "una vertical fuerte cerca del borde impide que la mirada se salga" });
    tile(br, 0.7, 4.6, ...P(0.1, 0.48).toArray().slice(0, 2), { pal: 'ink', name: "Barra oscura" });
    const rw = asm('row', root, { title: "Formas repetidas", sub: "la repetición crea un ritmo que la mirada sigue" });
    [0.34, 0.44, 0.54].forEach(fx => disc(rw, 0.42, ...P(fx, 0.83).toArray().slice(0, 2), { pal: 'dark', tone: 'mid', name: "Disco repetido" }));
    const ep = asm('eyepath', root, { title: "El recorrido de la mirada", sub: "la ruta que probablemente seguirá la mirada, parada por parada" });
    const curve = new THREE.CatmullRomCurve3(M.STOPS.map(q => P(q.at[0], q.at[1], 0.5)), true, 'centripetal');
    part(ep, new THREE.TubeGeometry(curve, 160, 0.035, 8, true), { pal: 'dark', tone: 'lo', name: "Recorrido de la mirada" });
    const bead = part(ep, new THREE.SphereGeometry(0.26, 24, 16), { pal: 'red', tone: 'hi', name: "La mirada ahora" }); bead.userData.home = null;
    let k = 0;
    labels.push(...M.STOPS.map((q, i) => mark(`${i + 1}`, P(q.at[0] + 0.035, q.at[1] + 0.075, 0.5), "vec red")),
      live(() => P(0.5, 1.1), () => `${k + 1}. ${M.STOPS[k].name}`, 'board'));
    ups.push(s => {
      const p = M.pathAt(M.clk(s, 'path')); k = p.move > 0.5 ? p.next : p.k;
      curve.getPoint((p.k + p.move) / M.STOPS.length, T1); bead.position.copy(T1).setZ(0.6);
    });
  }

  // ---------- 4.8 negative space: four dark squares, and the cross the space between them makes ----------
  {
    const X = ST.negative, S = M.NEG.side, CY = 5.6, x0 = X - S / 2, y0 = CY - S / 2;
    const pl = asm('negplane', root, { title: "El plano del cuadro", sub: `${S} × ${S}: cada parte es forma o espacio` });
    sheet(pl, S, S, X, CY, { pal: 'paper' });
    const sh = asm('shapes', root, { title: "Formas positivas", sub: "los cuatro cuadrados oscuros: la figura" });
    const sq = [0, 1, 2, 3].map(() => block(sh, { pal: 'ink', tone: 'mid', name: "Forma positiva" }));
    const cr = asm('cross', root, { title: "Espacio negativo", sub: "el hueco entre los cuadrados, leído como una forma propia" });
    const mat = fader('red', 0), arms = [0, 1, 2].map(() => block(cr, { pal: 'red', tone: 'hi', name: "Forma negativa", mat }));
    let g = 2, on = 0;
    labels.push(live(() => V(X, CY + S / 2 + 0.7, 0), () => on > 0.5 ? "el hueco se vuelve una forma: una cruz" : "cuatro cuadrados sobre un fondo", 'board'),
      live(() => V(X - S / 2 - 1.6, CY + S / 4, 0), () => `formas ${Math.round(100 * M.posShare(g))}%`, 'tick'),
      live(() => V(X - S / 2 - 1.6, CY - S / 4, 0), () => `espacio ${Math.round(100 * (1 - M.posShare(g)))}%`, on > 0.5 ? "vec red" : 'tick'));
    ups.push(s => {
      const c = M.clk(s, 'negative'); g = M.gapAt(c); on = M.crossAt(M.U(s, 'negative'));
      const a = M.squareOf(g);
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j], n) => setBlock(sq[n], x0 + a / 2 + i * (a + g), y0 + a / 2 + j * (a + g), 0.14, a - 0.02, a - 0.02, 0.1));
      setBlock(arms[0], X, CY, 0.12, g, S - 0.04, 0.05);
      setBlock(arms[1], x0 + a / 2, CY, 0.12, a, g, 0.05); setBlock(arms[2], X + S / 2 - a / 2, CY, 0.12, a, g, 0.05);
      mat.uniforms.uOpacity.value = 0.55 * on; arms.forEach(m => { m.visible = on > 0.01; });
    });
  }

  // ---------- 4.9–4.10 the depth cues: five identical shapes, given one cue after another ----------
  {
    const X = ST.depth, W = 14, H = 8, HZ = 5.2, x0 = X - W / 2, N = M.DEPTH.n, SW = 1.6, SH = 3.2, B0 = 0.7;
    const sc = asm('depthPlane', root, { title: "El plano del cuadro", sub: "plano: toda la profundidad que hay aquí es una ilusión" });
    sheet(sc, W, H, X, H / 2);
    const ground = tile(sc, W - 0.12, HZ - 0.06, X, HZ / 2, { pal: 'base', tone: 'faint', name: "Suelo", z: 0.08, d: 0.03, ex: [0, 0, 0] });
    const hz = asm('horizon2', root, { title: "El horizonte", sub: "las cosas lejanas suben hacia él" });
    setRod(rod(hz, { pal: 'blue', tone: 'lo', r: 0.06, name: "Línea del horizonte" }), V(x0 + 0.02, HZ, 0.12), V(x0 + W - 0.02, HZ, 0.12));
    const near = asm('shapes5', root, { title: "Cuatro formas más cercanas", sub: "recortes idénticos: solo las señales hacen que algunos parezcan más lejanos" });
    const far = asm('far', root, { title: "La forma más lejana", sub: "la más pequeña, la más alta, detrás, la más pálida" });
    const mats = Array.from({ length: N }, () => fader('ink', 1));
    const sh = mats.map((mat, i) => block(i === N - 1 ? far : near, { pal: 'ink', tone: 'mid', name: i === N - 1 ? "Forma más lejana" : "Forma", mat }));
    let on = {}, xs = [];
    labels.push(mark('horizon', V(x0 + W + 0.9, HZ, 0.2), "vec blue"),
      live(() => V(X, H + 0.7, 0), () => { const l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return l.length ? l.join(' + ') : "sin señales de profundidad: cinco formas lado a lado"; }, 'board'),
      live(() => xs.length ? V(xs[0], 0.25, 0.3) : null, () => 'near', 'tick'), live(() => xs.length ? V(xs[N - 1], 0.25, 0.3) : null, () => 'far', 'tick'));
    ups.push(s => {
      on = M.cuesAt(M.U(s, 'depth'));
      const sz = i => lerp(1, M.scaleOf(i), on.size), gap = lerp(2.6, 1.2, on.overlap);
      xs = []; let x = X - 5.2;
      for (let i = 0; i < N; i++) {
        if (i) x += gap * (sz(i - 1) + sz(i)) / 2;
        xs.push(x);
        const s_ = sz(i), base = B0 + on.place * (HZ - B0) * 0.88 * (1 - M.scaleOf(i));
        setBlock(sh[i], x, base + SH * s_ / 2, 0.2 + 0.06 * (N - i), SW * s_, SH * s_, 0.06);
        mats[i].uniforms.uOpacity.value = 1 - on.air * M.hazeOf(i);
      }
    });
  }

  // ---------- 4.11 one-point perspective: a box drawn to one vanishing point, moving round it ----------
  {
    const X = ST.onept, { w: W, h: H, hz: HZ, k: K } = M.ONE, [BW, BH] = M.ONE.box, x0 = X - W / 2;
    const pl = asm('onePlane', root, { title: "El plano del cuadro", sub: "una hoja plana; la caja está dibujada en ella" });
    sheet(pl, W, H, X, H / 2);
    const hz = asm('horizon1', root, { title: "La línea del horizonte", sub: "nivel de los ojos: donde está el ojo del espectador" });
    setRod(rod(hz, { pal: 'blue', tone: 'lo', r: 0.06, name: "Línea del horizonte" }), V(x0 + 0.02, HZ, 0.1), V(x0 + W - 0.02, HZ, 0.1));
    const vp = asm('vp1', root, { title: "El punto de fuga", sub: "toda línea que se aleja en línea recta del espectador se encuentra aquí" });
    disc(vp, 0.2, X, HZ, { name: "Punto de fuga", z: 0.14 });
    const or = asm('orth1', root, { title: "Ortogonales", sub: "líneas que se alejan en línea recta, trazadas hacia el punto de fuga" });
    const orth = [0, 1, 2, 3].map(() => rod(or, { pal: 'red', tone: 'faint', r: 0.035, name: "Ortogonal" }));
    const bx = asm('box1', root, { title: "La caja", sub: "su cara frontal de frente a nosotros; sus lados se alejan hacia el punto de fuga" });
    const front = face(bx, 'paper', "Cara frontal", 'mid'), flat = face(bx, 'base', "Cara superior o inferior"), side = face(bx, 'dark', "Cara lateral");
    const ed = Array.from({ length: 12 }, () => rod(bx, { pal: 'ink', tone: 'mid', r: 0.03, name: "Borde" }));
    const F = [V(), V(), V(), V()], Bk = [V(), V(), V(), V()], VP = V(X, HZ, 0.2);
    let sh = {};
    labels.push(mark("línea del horizonte · nivel de los ojos", V(x0 + W - 2.6, HZ + 0.45, 0.2), "vec blue"), mark("punto de fuga", V(X, HZ - 0.55, 0.2), "vec red"),
      live(() => V(X, H + 0.7, 0), () => sh.top ? "por debajo del nivel de los ojos: vemos su parte superior" : sh.bottom ? "por encima del nivel de los ojos: vemos su parte inferior" : "en el nivel de los ojos: ni parte superior ni inferior", 'board'));
    ups.push(s => {
      const c = M.oneAt(M.clk(s, 'onept')), cx = X + c.x;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j], n) => { F[n].set(cx + i * BW / 2, c.y + j * BH / 2, 0.3); lerpV(VP, F[n], K, Bk[n]).setZ(0.3); });
      sh = M.showsOf(c.x, c.y, BW, BH, HZ);
      F.forEach((p, n) => setRod(orth[n], T1.copy(p).setZ(0.16), T2.copy(VP).setZ(0.16)));
      // faces: bottom 0-1, right 1-2, top 2-3, left 3-0, each with its back edge
      const vis = [sh.bottom, sh.right, sh.top, sh.left];
      front.set(...F.map(p => T3.copy(p).setZ(0.34).clone()));
      flat.visible = sh.top || sh.bottom; side.visible = sh.left || sh.right;
      const fq = (m, a, b) => m.set(F[a].clone().setZ(0.3), F[b].clone().setZ(0.3), Bk[b].clone().setZ(0.3), Bk[a].clone().setZ(0.3));
      if (sh.top) fq(flat, 2, 3); else if (sh.bottom) fq(flat, 0, 1);
      if (sh.right) fq(side, 1, 2); else if (sh.left) fq(side, 3, 0);
      for (let n = 0; n < 4; n++) {
        const m = (n + 1) % 4, prev = (n + 3) % 4;
        setRod(ed[n], T1.copy(F[n]).setZ(0.38), T2.copy(F[m]).setZ(0.38));                                  // front edges: always seen
        setRod(ed[4 + n], T1.copy(F[n]).setZ(0.36), T2.copy(Bk[n]).setZ(0.36)); ed[4 + n].visible = vis[n] || vis[prev];   // receding edges
        setRod(ed[8 + n], T1.copy(Bk[n]).setZ(0.36), T2.copy(Bk[m]).setZ(0.36)); ed[8 + n].visible = vis[n];               // back edges
      }
    });
  }

  // ---------- 4.11 two-point perspective: a box turned corner-on, its sides running to two vanishing points ----------
  {
    const X = ST.twopt, { w: W, h: H, hz: HZ, vp: VX, edge: EH, t: TT } = M.TWO, x0 = X - W / 2;
    const pl = asm('twoPlane', root, { title: "El plano del cuadro", sub: "la caja está dibujada en una hoja plana" });
    sheet(pl, W, H, X, H / 2);
    const hz = asm('horizon3', root, { title: "La línea del horizonte", sub: "nivel de los ojos; los dos puntos de fuga están sobre él" });
    setRod(rod(hz, { pal: 'blue', tone: 'lo', r: 0.06, name: "Línea del horizonte" }), V(x0 + 0.02, HZ, 0.1), V(x0 + W - 0.02, HZ, 0.1));
    const vp = asm('vp2', root, { title: "Dos puntos de fuga", sub: "uno para cada grupo de bordes horizontales" });
    const V1 = V(X - VX, HZ, 0.2), V2 = V(X + VX, HZ, 0.2);
    disc(vp, 0.2, V1.x, HZ, { name: "Punto de fuga izquierdo", z: 0.14 }); disc(vp, 0.2, V2.x, HZ, { name: "Punto de fuga derecho", z: 0.14 });
    const cn = asm('lines2', root, { title: "Líneas de construcción", sub: "cada borde horizontal prolongado hasta su punto de fuga" });
    const con = Array.from({ length: 6 }, () => rod(cn, { pal: 'red', tone: 'faint', r: 0.035, name: "Línea de construcción" }));
    const bx = asm('box2', root, { title: "La caja", sub: "de esquina: sus bordes verticales siguen verticales, los demás se alejan" });
    const lf = face(bx, 'paper', "Cara izquierda", 'mid'), rf = face(bx, 'dark', "Cara derecha", 'mid'), tb = face(bx, 'base', "Cara superior o inferior");
    const ed = Array.from({ length: 9 }, () => rod(bx, { pal: 'ink', tone: 'mid', r: 0.03, name: "Borde" }));
    const A0 = V(), A1 = V(), L0 = V(), L1 = V(), R0 = V(), R1 = V(), F0 = V(), F1 = V();
    let top = true, bot = false;
    labels.push(mark("PF 1", V(V1.x, HZ - 0.55, 0.2), "vec red"), mark("PF 2", V(V2.x, HZ - 0.55, 0.2), "vec red"), mark("línea del horizonte", V(X, HZ + 0.45, 0.2), "vec blue"),
      live(() => V(X, H + 0.7, 0), () => top ? "por debajo del nivel de los ojos: se ve su parte superior" : bot ? "por encima del nivel de los ojos: se ve su parte inferior" : "el horizonte la cruza: ni parte superior ni inferior", 'board'));
    ups.push(s => {
      const c = M.twoAt(M.clk(s, 'twopt')), z = 0.3;
      A0.set(X + c.x, c.y, z); A1.set(X + c.x, c.y + EH, z);
      lerpV(A0, V1, TT, L0).setZ(z); lerpV(A1, V1, TT, L1).setZ(z); lerpV(A0, V2, TT, R0).setZ(z); lerpV(A1, V2, TT, R1).setZ(z);
      top = A1.y < HZ; bot = A0.y > HZ;
      meet(L1, V2, R1, V1, F1); meet(L0, V2, R0, V1, F0);
      lf.set(A0, A1, L1, L0); rf.set(A0, A1, R1, R0);
      tb.visible = top || bot; if (top) tb.set(A1, L1, F1, R1); else if (bot) tb.set(A0, L0, F0, R0);
      [[A0, V1], [A1, V1], [A0, V2], [A1, V2], [top ? L1 : L0, V2], [top ? R1 : R0, V1]].forEach(([p, q], i) => { setRod(con[i], T1.copy(p).setZ(0.16), T2.copy(q).setZ(0.16)); con[i].visible = i < 4 || top || bot; });
      const E = [[A0, A1], [L0, L1], [R0, R1], [A0, L0], [A1, L1], [A0, R0], [A1, R1], top ? [L1, F1] : [L0, F0], top ? [R1, F1] : [R0, F0]];
      E.forEach(([p, q], i) => { setRod(ed[i], T1.copy(p).setZ(0.36), T2.copy(q).setZ(0.36)); if (i > 6) ed[i].visible = top || bot; });
    });
  }

  // ---------- 4.12 foreshortening: a card tipping back, and the drawing of it on the picture plane ----------
  {
    const X = ST.fore, CX = X - 4.2, PX = X + 4, { h: CH, w: CW, r: CR } = M.CARD;
    const gd = asm('table', root, { title: "La cubierta de la mesa", sub: "la tarjeta está articulada en su borde inferior" });
    part(gd, box(6, 0.2, 7, 0.03), { pal: 'base', tone: 'faint', name: "Cubierta de la mesa", pos: [CX, 0.4, -1.5] });
    const hinge = new THREE.Group(); hinge.position.set(CX, 0.5, 0.6); root.add(hinge);
    const cd = asm('card', hinge, { title: "La tarjeta", sub: `${CH} unidades de alto, con un círculo` });
    part(cd, box(CW, CH, 0.1, 0.03), { pal: 'paper', tone: 'mid', name: "Tarjeta", pos: [0, CH / 2, 0] });
    disc(cd, CR, 0, CH / 2, { pal: 'red', tone: 'mid', name: "Círculo", z: 0.08, d: 0.04, ex: [0, 0, 0] });
    const dr = asm('drawn', root, { title: "El dibujo", sub: "la tarjeta tal como se dibuja: más corta al inclinarse hacia atrás; el círculo, una elipse" });
    sheet(dr, 6, 8.4, PX, 4.6, { name: "Plano pictórico" });
    const card2 = block(dr, { pal: 'base', tone: 'mid', name: "Tarjeta dibujada" });
    const ell = disc(dr, CR, PX, 3, { name: "Elipse", z: 0.22, d: 0.05, move: true });
    const ru = asm('ruler', root, { title: "Longitud real y dibujada", sub: "dibujada ÷ real = cos θ" });
    setRod(rod(ru, { pal: 'dark', tone: 'lo', r: 0.03, name: "Longitud real" }), V(PX - 2.4, 1, 0.2), V(PX - 2.4, 1 + CH, 0.2));
    const dl = rod(ru, { pal: 'red', tone: 'lo', r: 0.07, name: "Longitud dibujada" });
    let th = 0;
    labels.push(live(() => V(CX, 0.5 + CH * Math.cos(th * D2R) + 0.7, 0.6 - CH * Math.sin(th * D2R)), () => `inclinada ${Math.round(th)}°`, "vec red"),
      live(() => V(PX, 9.5, 0), () => `dibujada ${M.f(CH * M.shortOf(th), 2)} de ${CH}: × ${M.f(M.shortOf(th), 2)}`, 'board'),
      mark('true', V(PX - 2.4, 1 + CH + 0.35, 0.2), 'tick'), mark("la tarjeta", V(CX, -0.35, 2.2), 'tick'));
    ups.push(s => {
      th = M.tiltOf(M.clk(s, 'fore')); const k = M.shortOf(th), h = CH * k;
      hinge.rotation.x = -th * D2R;
      setBlock(card2, PX + 0.5, 1 + h / 2, 0.14, CW, Math.max(h, 0.02), 0.06);
      ell.position.set(PX + 0.5, 1 + h / 2, 0.22); ell.scale.set(CR, 0.05, Math.max(CR * k, 0.01));
      setRod(dl, V(PX - 1.7, 1, 0.2), V(PX - 1.7, 1 + Math.max(h, 0.01), 0.2));
    });
  }

  // ---------- 4.13 viewpoint: an eye at three heights, and the block as that eye would draw it ----------
  {
    const X = ST.view, TX = X - 5, PX = X + 4.6, PY = 4.7, PW = 6.4, PH = 9.4, { w: BW, h: BH, d: BD, turn, R } = M.BLOCK;
    const gd = asm('ground5', root, { title: "El fondo", sub: "el ojo y el bloque se apoyan en él" });
    part(gd, box(15, 0.2, 5, 0.03), { pal: 'base', tone: 'faint', name: "Suelo", pos: [TX - 3, -0.1, 0] });
    const bk = asm('block', root, { title: "El bloque", sub: `${BW} × ${BH} × ${BD} m, girado ${turn}°` });
    part(bk, box(BW, BH, BD, 0.03), { pal: 'paper', tone: 'mid', name: "Bloque", pos: [TX, BH / 2, 0], rot: [0, turn * D2R, 0] });
    const ey = asm('eye', root, { title: "El ojo", sub: "el lugar donde se para el espectador decide el punto de vista" });
    const eye = part(ey, new THREE.SphereGeometry(0.28, 24, 16), { pal: 'red', tone: 'hi', name: "Ojo" }); eye.userData.home = null;
    const s1 = rod(ey, { pal: 'red', tone: 'lo', r: 0.05, name: "Línea de visión" }), s2 = rod(ey, { pal: 'red', tone: 'lo', r: 0.05, name: "Línea de visión" });
    const lv = asm('level', root, { title: "Nivel de los ojos", sub: "una línea horizontal desde el ojo: el horizonte en el dibujo" });
    const el = rod(lv, { pal: 'blue', tone: 'lo', r: 0.06, name: "Nivel de los ojos" });
    const dw = asm('drawing', root, { title: "Lo que ve el ojo", sub: "el bloque proyectado sobre el plano pictórico desde este ojo" });
    sheet(dw, PW, PH, PX, PY, { name: "Plano pictórico" });
    const hl = rod(dw, { pal: 'blue', tone: 'lo', r: 0.06, name: "Línea del horizonte" });
    const fs = ['paper', 'paper', 'base', 'base', 'dark', 'dark'].map((p, i) => face(dw, p, ["Arriba", "Abajo", "Lado", "Lado", "Lado", "Lado"][i], 'mid'));
    const ed = Array.from({ length: 12 }, () => rod(dw, { pal: 'ink', tone: 'mid', r: 0.03, name: "Borde" }));
    // the block's eight corners (index bits: x, y, z) and its six faces as corner lists with their outward normals
    const c = Math.cos(turn * D2R), sn = Math.sin(turn * D2R), rot = (x, y, z) => V(TX + x * c + z * sn, y, -x * sn + z * c);
    const CN = Array.from({ length: 8 }, (_, i) => rot((i & 1 ? 1 : -1) * BW / 2, i & 2 ? BH : 0, (i & 4 ? 1 : -1) * BD / 2));
    const FACES = [[[2, 3, 7, 6], V(0, 1, 0)], [[0, 1, 5, 4], V(0, -1, 0)], [[1, 3, 7, 5], rot(1, 0, 0).sub(V(TX, 0, 0))], [[0, 2, 6, 4], rot(-1, 0, 0).sub(V(TX, 0, 0))], [[4, 5, 7, 6], rot(0, 0, 1).sub(V(TX, 0, 0))], [[0, 1, 3, 2], rot(0, 0, -1).sub(V(TX, 0, 0))]];
    const EDGES = []; for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) EDGES.push([i, i | b]);
    const Tg = V(TX, BH / 2, 0), Ev = V(), f = V(), r = V(), u = V(), d = V(), Pj = CN.map(() => V()), UPV = V(0, 1, 0), fh = V();
    let vw = { k: 0, eye: 1.6 };
    const proj = (p, out) => { d.subVectors(p, Ev); const z = d.dot(f); return out.set(PX + M.IMG_F * d.dot(r) / z, PY + M.IMG_F * d.dot(u) / z, 0.3); };
    labels.push(live(() => V(PX, PY + PH / 2 + 0.7, 0), () => M.VIEWS[vw.go > 0.5 ? vw.next : vw.k].name, 'board'), live(() => Ev.clone().add(V(-0.2, 0.7, 0)), () => `ojo a ${M.f(vw.eye, 1)} m`, "vec red"),
      mark("el bloque", V(TX, -0.6, 2.4), 'tick'), live(() => hl.visible ? V(PX + PW / 2 + 0.9, hl.position.y, 0.3) : null, () => 'horizon', "vec blue"));
    ups.push(s => {
      vw = M.viewAt(s); const dy = vw.eye - BH / 2;
      Ev.set(TX - Math.sqrt(R * R - dy * dy), vw.eye, 0); eye.position.copy(Ev);
      setRod(s1, Ev, T1.set(TX - 0.9, BH, 0.2)); setRod(s2, Ev, T2.set(TX - 0.9, 0, 0.2));
      setRod(el, Ev, T1.set(TX + 2.4, vw.eye, 0));
      f.subVectors(Tg, Ev).normalize(); r.crossVectors(f, UPV).normalize(); u.crossVectors(r, f);
      CN.forEach((p, i) => proj(p, Pj[i]));
      const seen = FACES.map(([ix, n]) => { T1.set(0, 0, 0); ix.forEach(i => T1.add(CN[i])); T1.multiplyScalar(0.25); return n.dot(T2.subVectors(Ev, T1)) > 0; });
      FACES.forEach(([ix], i) => { fs[i].visible = seen[i]; if (seen[i]) fs[i].set(...ix.map(j => Pj[j])); });
      EDGES.forEach(([a, b], i) => { const on = FACES.some(([ix], j) => seen[j] && ix.includes(a) && ix.includes(b)); ed[i].visible = on; if (on) setRod(ed[i], T1.copy(Pj[a]).setZ(0.34), T2.copy(Pj[b]).setZ(0.34)); });
      fh.set(f.x, 0, f.z).normalize(); const hy = PY + M.IMG_F * fh.dot(u) / fh.dot(f);
      hl.visible = Math.abs(hy - PY) < PH / 2 - 0.1; if (hl.visible) setRod(hl, V(PX - PW / 2 + 0.03, hy, 0.12), V(PX + PW / 2 - 0.03, hy, 0.12));
    });
  }

  // ---------- 4.14 thumbnails: six small plans for one picture, and the study growing from the one being weighed ----------
  {
    const X = ST.thumbs, TW = 3, TH = 2, SW = 9, SH = 6, SX = X + 5.4, SY = 4.6;
    const at = j => V(X - 9.6 + 3.5 * (j % 3), 6.4 - 2.7 * Math.floor(j / 3), 0);
    const disR = (T, h) => (T.big ? 0.3 : T.small ? 0.06 : 0.13) * h;
    const th = asm('thumbsA', root, { title: "Bocetos pequeños", sub: "planes pequeños y rápidos: seis maneras de acomodar las mismas tres cosas" });
    M.THUMBS.forEach((T, j) => {
      const c = at(j), l = c.x - TW / 2, b = c.y - TH / 2;
      sheet(th, TW, TH, c.x, c.y, { name: "Boceto", d: 0.08 });
      setRod(rod(th, { pal: 'ink', tone: 'lo', r: 0.018, name: "Horizonte" }), V(l + 0.02, b + T.hz * TH, 0.08), V(l + TW - 0.02, b + T.hz * TH, 0.08));
      tile(th, 0.07 * TW, 0.62 * TH, l + T.bar * TW, b + 0.31 * TH, { pal: 'ink', name: "Barra", z: 0.08, d: 0.04 });
      disc(th, disR(T, TH), l + T.disc[0] * TW, b + T.disc[1] * TH, { pal: 'dark', tone: 'mid', name: "Sujeto", z: 0.1, d: 0.04 });
    });
    const pk = asm('pick', root, { title: "El que se evalúa", sub: "cada boceto se prueba por turno a tamaño completo" });
    const R = frame(pk, { pal: 'red', tone: 'lo', r: 0.07, name: "Boceto elegido" });
    const st = asm('study', root, { title: "El estudio de composición", sub: "el plan desarrollado en grande, antes de la pieza final" });
    sheet(st, SW, SH, SX, SY, { name: "Estudio" });
    const sl = SX - SW / 2, sb = SY - SH / 2;
    const ground = block(st, { pal: 'base', tone: 'faint', name: "Suelo" }), hl = rod(st, { pal: 'ink', tone: 'mid', r: 0.03, name: "Horizonte" });
    const bar = block(st, { pal: 'ink', tone: 'mid', name: "Barra" }), sd = disc(st, 1, SX, SY, { name: "Sujeto", z: 0.22, move: true });
    let k = 0;
    labels.push(live(() => V(SX, SY + SH / 2 + 0.7, 0), () => `${k + 1} de ${M.THUMBS.length}<br>${M.THUMBS[k].name}`, 'board'), mark('thumbnails', V(X - 6.1, 8.3, 0), 'tick'));
    ups.push(s => {
      const q = M.thumbAt(s), A = M.THUMBS[q.k], B = M.THUMBS[q.next], g = q.go; k = g > 0.5 ? q.next : q.k;
      const ca = at(q.k), cb = at(q.next), cx = lerp(ca.x, cb.x, g), cy = lerp(ca.y, cb.y, g);
      setFrame(R, cx - TW / 2 - 0.12, cy - TH / 2 - 0.12, cx + TW / 2 + 0.12, cy + TH / 2 + 0.12, 0.1);
      const hz = lerp(A.hz, B.hz, g) * SH, bx = lerp(A.bar, B.bar, g) * SW, dx = lerp(A.disc[0], B.disc[0], g) * SW, dy = lerp(A.disc[1], B.disc[1], g) * SH, rr = lerp(disR(A, SH), disR(B, SH), g);
      setBlock(ground, SX, sb + hz / 2, 0.08, SW - 0.1, hz - 0.05, 0.03);
      setRod(hl, V(sl + 0.02, sb + hz, 0.12), V(sl + SW - 0.02, sb + hz, 0.12));
      setBlock(bar, sl + bx, sb + 0.31 * SH, 0.16, 0.07 * SW, 0.62 * SH, 0.06);
      sd.position.set(sl + dx, sb + dy, 0.24); sd.scale.set(rr, 0.08, rr);
    });
  }

  return { labels, update: (s, look = {}) => { for (const fn of ups) fn(s, look); } };
}
