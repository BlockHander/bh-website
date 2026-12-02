// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The article is a leaf
// whose bars are its sentences; ideas are tiles and slabs; the bee is a small paper body on an upright comb. Colour
// code: red is what the page is about (the waggle run and the flight it points to, the central idea, the strongest
// evidence, the structure being shown, the topic sentence); blue is the second thing (the sun's direction, weaker
// evidence, the other sentences). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { leaf, slab, mover, mark, live, link, block, place, arcAt, smooth, red, ink } from '../ela.js';
import * as M from './model.js';

export const ST = { dance: 0, central: 30, cite: 60, structures: 90, para: 120 };
const T1 = V(), T2 = V();
const deg = d => d * Math.PI / 180;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 4.5: the dance on the comb, and the flight it describes ----------
  {
    const X = ST.dance, CX = X - 4.5, GX = X + 5;
    const cg = asm('comb', root, { title: "El panal", sub: "una pared vertical en la colmena oscura" });
    slab(cg, 6.4, 7.4, 0.3, [CX, 0, -0.3], { pal: 'board', tone: 'faint', name: "El panal" });
    const hex = cyl(0.42, 0.12, 6);
    for (let i = -3; i <= 3; i++) for (let j = -4; j <= 4; j++) { const m = part(cg, hex, { pal: 'base', tone: 'faint', name: "Una celda del panal", pos: [CX + 0.8 * i + (j % 2 ? 0.4 : 0), 0.72 * j, -0.1] }); m.rotation.x = Math.PI / 2; }
    const up = arrow(cg, 'blue', { r: 0.06, head: 0.45, headR: 0.18, name: "Hacia arriba: la dirección del Sol" });
    setArrow(up, V(CX - 2.6, -2.8, 0.2), V(0, 2.6, 0));
    // the dance, tilted ANGLE to the right of straight up
    const dg = asm('waggle', root, { title: "El recorrido con meneo", sub: `${M.ANGLE}° a la derecha de la vertical` });
    const tilt = new THREE.Group(); tilt.position.set(CX, 0, 0.1); tilt.rotation.z = -deg(M.ANGLE); dg.add(tilt);
    const runRod = part(tilt, cyl(0.08, 3.2, 12), { pal: 'red', tone: 'hi', name: "El recorrido con meneo" }); runRod.position.set(0, 0, 0.05);
    const loop = new THREE.TorusGeometry(1.6, 0.04, 8, 64, Math.PI);
    for (const sx of [-1, 1]) { const m = part(tilt, loop, { pal: 'dark', tone: 'lo', name: "El giro de regreso" }); m.scale.set(0.75, 1, 1); m.rotation.z = sx < 0 ? Math.PI / 2 : -Math.PI / 2; }
    const bg = asm('bee', root, { title: "La abeja que baila", sub: "menea el cuerpo en el recorrido recto" });
    const tiltB = new THREE.Group(); tiltB.position.copy(tilt.position); tiltB.rotation.z = tilt.rotation.z; bg.add(tiltB);
    const beeG = new THREE.Group(); tiltB.add(beeG);
    const body = part(beeG, new THREE.SphereGeometry(0.32, 20, 14), { pal: 'paper', tone: 'mid', name: "La abeja" }); body.scale.set(0.7, 1.3, 0.7);
    for (const y of [-0.15, 0.1]) part(beeG, cyl(0.235, 0.09, 16), { pal: 'ink', tone: 'mid', name: "Una franja", pos: [0, y, 0] });
    for (const sx of [-1, 1]) { const w = part(beeG, new THREE.SphereGeometry(0.25, 14, 10), { pal: 'board', tone: 'lo', name: "Un ala", pos: [sx * 0.3, 0.15, 0.1] }); w.scale.set(1, 0.5, 0.25); }
    // the field: hive, sun's direction and the flowers ANGLE to its right, seen from above
    const fg = asm('field', root, { title: "Afuera: el vuelo", sub: `las flores están ${M.ANGLE}° a la derecha del Sol` });
    slab(fg, 7.4, 0.12, 6.4, [GX, -3.2, 0], { pal: 'board', tone: 'faint', name: "El fondo" });
    slab(fg, 0.9, 0.9, 0.9, [GX - 2.4, -2.7, 2], { pal: 'base', name: "La colmena" });
    const H = V(GX - 2.4, -2.5, 2);
    const sun = arrow(fg, 'blue', { r: 0.06, head: 0.45, headR: 0.18, name: "Hacia el Sol" });
    setArrow(sun, H, V(0, 0, -4.6));
    const dir = V(Math.sin(deg(M.ANGLE)), 0, -Math.cos(deg(M.ANGLE)));
    for (let k = 0; k < 5; k++) part(fg, new THREE.SphereGeometry(0.28, 14, 10), { pal: 'paper', tone: 'mid', name: "Las flores", pos: H.clone().addScaledVector(dir, 5.2).add(V(0.4 * Math.cos(k * 1.3), 0, 0.4 * Math.sin(k * 1.3))).toArray() });
    const fl = asm('flight', root, { title: "El vuelo", sub: "lo que el baile les dice a las otras abejas" });
    const flight = arrow(fl, 'red', { r: 0.07, head: 0.5, headR: 0.2, name: "El vuelo hacia las flores" });
    let b = M.bee(0);
    labels.push(mark("arriba = el Sol", () => V(CX - 2.6, 0.2, 0.3), 'mark'), mark(`${M.ANGLE}°`, () => V(CX + 0.7, 2.4, 0.4), "vec red"), mark("el panal", () => V(CX, -4.2, 0), 'mark'),
      mark('hive', () => H.clone().add(V(0, -0.8, 0.6)), 'mark'), mark('sun', () => H.clone().add(V(0, 0.3, -4.9)), "vec blue"), mark('flowers', () => H.clone().addScaledVector(dir, 5.6).add(V(0, 0.6, 0)), 'mark'),
      live(() => V(CX, 4.3, 0), () => b.run ? red("recorrido con meneo") : `giro de regreso, ${b.side < 0 ? 'left' : 'right'}`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'dance'); b = M.bee(u);
      beeG.position.set(b.x + 0.12 * b.waggle, b.y, 0.35); beeG.rotation.z = b.run ? 0.25 * b.waggle : b.side * Math.PI / 2;
      const f = smooth(0, 0.5, u) * (1 - smooth(0.9, 0.99, u));
      setArrow(flight, H.clone().add(V(0, 0.6, 0)), T1.copy(dir).multiplyScalar(5 * f + 0.01), f);
    });
  }

  // ---------- 4.1 the central idea, held up by the details ----------
  {
    const X = ST.central, xs = i => X - 4.8 + 3.2 * i;
    const dg = asm('pillars', root, { title: "Detalles de apoyo", sub: "los datos que sostienen la idea" });
    const pillars = M.DETAILS.map(d => block(dg, 'paper', d.text));
    const cg = asm('idea', root, { title: "La idea central", sub: "de qué trata principalmente todo el artículo" });
    const top = mover(cg, 13.4, { pal: 'red', name: "La idea central", h: 0.8, d: 2.4 });
    let u = 0;
    labels.push(...M.DETAILS.map((d, i) => live(() => M.riseU(u, i) > 0.3 ? V(xs(i), -2.2, 1.4) : null, () => d.text, 'mark')),
      live(() => M.topU(u) > 0.3 ? V(X, 3.0, 1.4) : null, () => ink(M.CENTRAL), 'mark'));
    ups.push(s => {
      u = M.U(s, 'central');
      M.DETAILS.forEach((d, i) => { const r = M.riseU(u, i); pillars[i].visible = r > 0.01; place(pillars[i], xs(i) - 0.6, xs(i) + 0.6, -3, -3 + 5 * r, -0.6, 0.6); });
      const t = M.topU(u); top.visible = t > 0.01; top.position.set(X, 2.4 + 4 * (1 - t), 0);
    });
  }

  // ---------- 4.2 citing evidence: which sentence best supports the claim ----------
  {
    const X = ST.cite;
    const tx = asm('article', root, { title: `“${M.TITLE}”`, sub: "el artículo, oración por oración" });
    const lf = leaf(tx, M.SENTENCES.map(t => t.length), { pos: [X - 4, -4.4, 0], width: 7, gap: 0.62, lineName: i => M.SENTENCES[i] });
    const cg = asm('claim', root, { title: "La afirmación", sub: M.CLAIM });
    slab(cg, 7.6, 1.4, 0.8, [X + 6.4, 2.6, 0], { pal: 'paper', name: M.CLAIM });
    const eg = asm('evidence', root, { title: "La evidencia", sub: "las oraciones que apoyan la afirmación" });
    const links = M.EVIDENCE.map((e, i) => link(eg, `Evidence: ${e.strength}`, { pal: i === 0 ? 'red' : 'blue', r: 0.06 }));
    let k = 0, g = 0;
    labels.push(mark(M.CLAIM, () => V(X + 6.4, 2.6, 0.6), 'mark'),
      live(() => g > 0.4 ? V(X + 6.4, 1.2, 0.4) : null, () => { const e = M.EVIDENCE[k]; return `${k === 0 ? red(e.strength) : e.strength}: ${e.why}`; }, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'cite'); k = M.citeAt(u); const f = u * 3 - k; g = smooth(0.05, 0.5, f) * (1 - smooth(0.88, 0.99, f));
      M.SENTENCES.forEach((_, i) => lf.mark(i, i === M.EVIDENCE[k].s && g > 0.05 ? (k === 0 ? 'red' : 'blue') : 'paper'));
      links.forEach((ln, i) => { const e = M.EVIDENCE[i], reach = i === 2 ? 0.55 : 1; ln.set(lf.at(e.s).add(V(0.3, 0, 0)), V(X + 2.5, 2.6, 0.4), 1.4, 1, i === k ? g * reach : 0); });
    });
  }

  // ---------- 4.3 five text structures, each a shape of blocks ----------
  {
    const X = ST.structures, sx = i => X - 9.2 + 4.6 * i, sg = asm('shapes', root, { title: "Estructuras del texto", sub: M.STRUCTURES.map(s => s.name).join(', ') });
    const t = (x, y, w = 1, h = 0.7) => slab(sg, w, h, 0.5, [x, y, 0], { pal: 'paper', name: "Una parte del texto" });
    const r = (A, B) => { const m = rod(sg, { pal: 'dark', r: 0.05, name: "Un enlace" }); setRod(m, A, B); };
    // sequence: four in a row, linked
    for (let k = 0; k < 4; k++) { t(sx(0) - 1.65 + 1.1 * k, 0, 0.8); if (k) r(V(sx(0) - 2.15 + 1.1 * k, 0, 0.3), V(sx(0) - 2.05 + 1.1 * k, 0, 0.3)); }
    // cause and effect: one block, an arrow, one block
    t(sx(1) - 1.3, 0, 1.4, 1.2); t(sx(1) + 1.3, 0, 1.4, 1.2); r(V(sx(1) - 0.6, 0, 0.3), V(sx(1) + 0.6, 0, 0.3));
    // compare and contrast: two columns of three
    for (const c of [-1, 1]) for (let k = 0; k < 3; k++) t(sx(2) + 0.8 * c, 0.9 - 0.9 * k, 1.3);
    // problem and solution: a block with a gap, and the piece that fills it
    t(sx(3) - 0.9, 0, 1.6, 1.4); t(sx(3) + 1.25, -0.45, 0.7, 0.5); t(sx(3) + 1.25, 0.45, 0.7, 0.5);
    // description: one subject, details around it
    t(sx(4), 0, 1.4, 1.2); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; t(sx(4) + 1.6 * Math.cos(a), 1.3 * Math.sin(a), 0.6, 0.45); }
    const pg = asm('pointer', root, { title: "La estructura que se muestra", sub: "y sus palabras clave" });
    const ptr = arrow(pg, 'red', { r: 0.08, head: 0.6, headR: 0.24, name: "Esta estructura" });
    const fill = part(pg, box(0.66, 0.46, 0.5, 0.04), { pal: 'red', tone: 'hi', name: "La solución" }); fill.userData.home = null;
    let k = 0;
    labels.push(...M.STRUCTURES.map((st, i) => live(() => V(sx(i), -2.2, 0.4), () => i === k ? red(st.name) : st.name, 'mark')),
      live(() => V(X, -3.4, 0.4), () => `palabras clave: ${M.STRUCTURES[k].signal}`, 'mark'));
    ups.push(s => {
      const u = M.U(s, 'structures'); k = M.structAt(u); const f = u * 5 - k, g = smooth(0.05, 0.3, f) * (1 - smooth(0.9, 0.99, f));
      setArrow(ptr, T1.set(sx(k), 4.2, 0.3), T2.set(0, -1.9, 0), g);
      // problem and solution: the missing piece slides into the gap while that structure is shown
      fill.position.set(sx(3) + 1.25 + 0.9 * (1 - smooth(0.2, 0.6, f)), 0, 0.05); fill.visible = k === 3 && g > 0.05;
    });
  }

  // ---------- 4.4 a paragraph builds one idea: its sentences stack in order ----------
  {
    const X = ST.para, para = M.ARTICLE[M.PARA];
    const pg = asm('paragraph', root, { title: "El tercer párrafo", sub: "tres oraciones, una idea" });
    slab(pg, 16, 0.25, 2.4, [X, -3.3, 0], { pal: 'base', tone: 'lo', name: "El párrafo" });
    const tg = asm('topic', root, { title: "La oración temática", sub: "nombra la idea que desarrolla el resto" });
    const tiles = para.map((t, i) => mover(i === 0 ? tg : pg, 15, { pal: i === 0 ? 'red' : 'paper', name: t, h: 1, d: 1.6 }));
    let p = 0;
    labels.push(...para.map((t, i) => live(() => tiles[i].visible ? tiles[i].position.clone().add(V(0, 0, 0.9)) : null, () => ink(t), 'mark')),
      ...M.ROLES.map((r, i) => live(() => tiles[i].visible ? tiles[i].position.clone().add(V(0, 0.75, 0.9)) : null, () => i === 0 ? red(`${r.role}: ${r.does}`) : `${r.role}: ${r.does}`, 'mark')));
    ups.push(s => {
      p = M.stackAt(M.U(s, 'para'));
      tiles.forEach((m, i) => { const g = smooth(i, i + 0.8, p); m.visible = g > 0.01; arcAt(V(X, 6, 0), V(X, -2.6 + 1.6 * i, 0), 0, 0, g, m.position); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
