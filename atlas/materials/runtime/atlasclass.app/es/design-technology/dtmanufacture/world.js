// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A bar turned on a
// lathe; a part printed layer by layer; an injection-molding cycle; vacuum forming beside an extrusion; a rivet, a bolt
// and a glued lap joint; a CNC router cutting a rectangle in passes; four lines of production at four scales; cost per
// unit against volume; a robot arm picking from a conveyor; an assembly redesigned from eight parts to two. Colour code:
// red is what the page is about (the cutting tool, new material, the molten plastic, the joint, the cut, the product,
// 3D printing's cost, the robot, the redesign); blue the second thing (material removed, injection molding's cost,
// the conveyor's parts, the original design).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, liveTube } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod } from '../kit.js';
import { V, smooth, ends, mark, live, slab, stick, setStick, fader, fade, cut } from '../dt.js';
import * as M from './model.js';

export const ST = { wasting: 0, additive: 40, molding: 80, vacuum: 120, joining: 160, cnc: 200, scales: 240, breakeven: 280, lean: 320, dfm: 360 };
const TAU = 2 * Math.PI;
const xcyl = (r, len, seg = 40) => cyl(r, len, seg).rotateZ(Math.PI / 2);   // a cylinder along x

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const home = m => { m.userData.home = null; return m; };
  const homeAll = g => { g.traverse(o => { if (o.isMesh) o.userData.home = null; }); return g; };

  // ---------- A4.1 wasting: a bar turned down on a lathe ----------
  {
    const x0 = ST.wasting, Tn = M.TURN, kk = 0.08, Lw = Tn.L * kk, r0 = Tn.D0 / 2 * kk, r1 = Tn.D1 / 2 * kk, xa = x0 - 2, y = 3;
    const lg = asm('lathe', root, { title: "Un torno", sub: `el plato hace girar la barra a ${Tn.n} rpm` });
    part(lg, xcyl(2.2, 1.6), { pal: 'dark', tone: 'mid', name: "Mandril", pos: [xa - 0.8, y, 0] });
    slab(lg, 4, 3.4, 3, [xa - 3.6, y - 0.5, 0], { pal: 'ink', tone: 'mid', name: "Cabezal fijo" });
    slab(lg, 16, 0.6, 3, [x0 + 1.5, 0.3, 0], { pal: 'dark', tone: 'lo', name: "Plancha" });
    const wg = asm('bar', root, { title: "La pieza de trabajo", sub: `una barra de aluminio de ${Tn.D0} mm, reducida a ${Tn.D1} mm a lo largo de ${Tn.L} mm` });
    const spin = new THREE.Group(); spin.position.set(xa, y, 0); wg.add(spin);
    const cutM = fader('paper', 1), rawM = fader('paper', 1);
    const turned = home(part(spin, xcyl(r1, 1), { pal: 'paper', tone: 'mid', name: "Pieza torneada", mat: cutM })), raw = home(part(spin, xcyl(r0, 1), { pal: 'paper', tone: 'mid', name: "Barra", mat: rawM }));
    const marks = [0, 1, 2].map(i => home(part(spin, box(0.06, 0.06, 0.06), { pal: 'ink', tone: 'mid', name: "Marca" })));
    const tg = asm('tool', root, { title: "La herramienta de corte", sub: "una punta dura y afilada que avanza a lo largo de la barra que gira: corta una viruta en espiral" });
    const tool = home(part(tg, box(0.8, 0.5, 1.6, 0.04), { pal: 'red', tone: 'hi', name: "Herramienta de corte" }));
    const post = home(part(tg, box(1.4, 1.2, 1.4, 0.06), { pal: 'dark', tone: 'mid', name: "Portaherramientas" }));
    const sg = asm('swarf', root, { title: "Viruta", sub: `el desperdicio: ${M.r0(Tn.frac * 100)}% del volumen de esta barra` });
    const chips = Array.from({ length: 10 }, () => home(part(sg, new THREE.TorusGeometry(0.18, 0.04, 6, 16, 4.5), { pal: 'blue', tone: 'mid', name: "Viruta", mat: fader('blue', 1) })));
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, cs = chips.map(() => [rnd(), rnd() * TAU, rnd()]);
    labels.push(mark(`⌀${Tn.D0} mm`, () => V(xa + Lw - 0.6, y + r0 + 0.6, 0), 'mark'), live(() => (M.cutAt(M.U(now, 'wasting')) > 0.2 ? V(xa + 1.1, y - r1 - 0.7, 1) : null), () => `⌀${Tn.D1} mm`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'wasting'), c = M.cutAt(u), xt = Lw * (1 - c), o = ends(u, 0.05);
      spin.rotation.x = TAU * 6 * u;
      turned.visible = c > 0.005; turned.scale.x = Math.max(Lw - xt, 0.001); turned.position.x = Lw - (Lw - xt) / 2;
      raw.scale.x = Math.max(xt, 0.001); raw.position.x = xt / 2; raw.visible = xt > 0.005;
      cutM.uniforms.uOpacity.value = rawM.uniforms.uOpacity.value = o;
      marks.forEach((m, i) => { const xx = (i + 0.5) / 3 * Lw, rr = xx > xt ? r1 : r0; m.position.set(xx, 0, rr); m.visible = o > 0.5; });
      // the tool cuts, backs out, and runs back to the start while the finished bar fades and a new one appears
      const tx = xa + Lw * (1 - c * (1 - smooth(0.92, 0.99, u))), out = smooth(0.02, 0.1, u) * (1 - smooth(0.82, 0.9, u));
      tool.position.set(tx + 0.3, y, r1 + 0.8 + 1.2 * (1 - out)); post.position.set(tx + 0.3, y, r1 + 2.2 + 1.2 * (1 - out));
      chips.forEach((m, i) => { const [a, b, d] = cs[i], p = (u * 8 + a) % 1, on = c > 0.01 && c < 0.99; m.position.set(tx + 0.3 + 0.8 * d * p, y - 0.3 - 2.4 * p * p, r1 + 0.6 + 1.2 * p); m.rotation.set(b + 6 * p, b, 0); fade(m, on ? (1 - p) * o : 0); });
    });
  }

  // ---------- A4.1 addition: a part printed layer by layer ----------
  {
    const x0 = ST.additive, P = M.PRINT, H = 4, R = 1.8, yb = 0.6, n = 20;
    const pg = asm('printer', root, { title: "Una impresora FDM", sub: "una boquilla caliente deposita un hilo de plástico fundido, capa por capa" });
    slab(pg, 7, 0.3, 7, [x0, yb - 0.15, 0], { pal: 'dark', tone: 'mid', name: "Placa de construcción" });
    for (const sx of [-3.6, 3.6]) slab(pg, 0.4, 7.5, 0.4, [x0 + sx, 3.6, -3], { pal: 'ink', tone: 'lo', name: "Marco" });
    slab(pg, 7.6, 0.4, 0.4, [x0, 7.3, -3], { pal: 'ink', tone: 'lo', name: "Marco" });
    const hg = asm('nozzle', root, { title: "El cabezal de impresión", sub: `traza cada capa y luego sube ${P.layer} mm` });
    const head = new THREE.Group(); hg.add(head);
    part(head, box(1, 1, 1, 0.1), { pal: 'dark', tone: 'mid', name: "Extremo caliente", pos: [0, 0.9, 0] });
    part(head, cyl(0.06, 0.4, 16, 0.25), { pal: 'red', tone: 'hi', name: "Tobera", pos: [0, 0.2, 0] });
    homeAll(head);
    const og = asm('printed', root, { title: "La pieza", sub: `${P.h} mm de alto: ${P.layers} capas de ${P.layer} mm` });
    const shell = new THREE.Shape(); shell.absarc(0, 0, R, 0, TAU); const hole = new THREE.Path(); hole.absarc(0, 0, R - 0.25, 0, TAU, true); shell.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(shell, { depth: 1, bevelEnabled: false, curveSegments: 48 }).rotateX(-Math.PI / 2);
    const body = home(part(og, geo, { pal: 'red', tone: 'mid', name: "Pieza impresa", mat: fader('red', 1), pos: [x0, yb, 0] }));
    const rings = Array.from({ length: n }, (_, i) => home(part(og, new THREE.TorusGeometry(R + 0.02, 0.025, 6, 48).rotateX(Math.PI / 2), { pal: 'ink', tone: 'lo', name: "Línea de capa", pos: [x0, yb + (i + 1) * H / n, 0] })));
    labels.push(live(() => V(x0 + 4.6, yb + H * M.printAt(M.U(now, 'additive')), 0), () => `capa ${M.r0(P.layers * M.printAt(M.U(now, 'additive')))} de ${P.layers}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'additive'), h = Math.max(H * M.printAt(u), 0.01), o = 1 - smooth(0.92, 0.99, u), th = TAU * 24 * u;
      body.scale.y = h; fade(body, 0.9 * o);
      rings.forEach((m, i) => { m.visible = (i + 1) * H / n <= h + 1e-6 && o > 0.5; });
      head.position.set(x0 + (R - 0.12) * Math.cos(th), yb + h + 0.05, (R - 0.12) * Math.sin(th));
    });
  }

  // ---------- A4.1 forming: an injection-molding cycle ----------
  {
    const x0 = ST.molding, y = 3.2;
    const bg = asm('barrel', root, { title: "El barril y el tornillo", sub: "calienta gránulos de plástico hasta fundirlos y luego empuja el material fundido al molde" });
    part(bg, xcyl(0.9, 8), { pal: 'dark', tone: 'mid', name: "Barril", pos: [x0 - 6, y, 0] });
    part(bg, cyl(1.3, 1.8, 24, 0.3), { pal: 'paper', tone: 'mid', name: "Tolva", pos: [x0 - 8.5, y + 1.7, 0] });
    for (let i = 0; i < 4; i++) part(bg, xcyl(1.0, 0.5), { pal: 'ink', tone: 'mid', name: "Banda calefactora", pos: [x0 - 8.5 + i * 1.6, y, 0] });
    const ram = home(part(bg, xcyl(0.5, 2.4), { pal: 'paper', tone: 'mid', name: "Émbolo" }));
    const mg = asm('mold', root, { title: "El molde", sub: "dos mitades de acero cerradas a presión; una fija, una móvil" });
    slab(mg, 1.8, 5, 4, [x0 - 0.9, y, 0], { pal: 'base', tone: 'mid', name: "Mitad fija" });
    const mv = home(part(mg, box(2.6, 5, 4, 0.06), { pal: 'base', tone: 'mid', name: "Mitad móvil" }));
    const pg = asm('melt', root, { title: "La pieza moldeada", sub: `el plástico fundido llena la cavidad, se enfría y se endurece; cada disparo de ${M.INJ.cycle} s produce ${M.INJ.cavities} piezas` });
    const partM = fader('red', 1), pt = home(part(pg, box(1.6, 2.6, 2.4, 0.1), { pal: 'red', tone: 'mid', name: "Pieza moldeada", mat: partM }));
    const ag = asm('ejector', root, { title: "Pernos expulsores", sub: "empujan la pieza ya solidificada fuera del molde abierto" });
    const pins = [-0.6, 0.6].map(dz => home(stick(ag, V(), V(0, 1, 0), 0.08, { pal: 'ink', tone: 'mid', name: "Perno expulsor" })));
    slab(mg, 22, 0.1, 6, [x0 - 2, -0.05, 0], { pal: 'base', tone: 'lo', name: "Piso" });
    labels.push(live(() => V(x0 + 1.2, y + 3.4, 0), () => M.stageAt(M.U(now, 'molding')), "vec red"), mark('pellets', () => V(x0 - 8.5, y + 3.2, 0), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'molding'), fill = smooth(0.1, 0.35, u), open = smooth(0.6, 0.72, u) * (1 - smooth(0.9, 0.98, u)), ej = smooth(0.75, 0.88, u);
      ram.position.set(x0 - 9.5 + 3.5 * smooth(0.1, 0.35, u) * (1 - smooth(0.6, 0.9, u)), y, 0);
      const xm = x0 + 1.3 + 3 * open; mv.position.set(xm, y, 0);
      // the part fills the cavity (half in each mold half), travels with the moving half, then is pushed out and falls away
      pt.scale.set(1, Math.max(fill, 0.01), 1); pt.position.set(x0 + 3 * open - 0.9 * ej, y - 1.3 * (1 - fill) - 3 * smooth(0.82, 0.9, u), 0);
      partM.uniforms.uOpacity.value = fill * (1 - smooth(0.86, 0.9, u)); pt.visible = fill > 0.01 && u < 0.9;
      pins.forEach((p, i) => { p.visible = ej > 0.01 && u < 0.9; setStick(p, V(xm + 1.4, y + (i ? 0.6 : -0.6), 0), V(xm - 0.2 - 0.9 * ej, y + (i ? 0.6 : -0.6), 0)); });
    });
  }

  // ---------- A4.1 vacuum forming and extrusion ----------
  {
    const x0 = ST.vacuum, xv = x0 - 5, ys = 3.4;
    const vg = asm('former', root, { title: "El molde de formado", sub: "sube hacia la lámina ablandada; lados con ángulo de salida para que la pieza se desprenda" });
    const former = home(part(vg, box(2.6, 1.6, 2.6, 0.35), { pal: 'dark', tone: 'mid', name: "Molde de formado" }));
    slab(vg, 5, 1, 5, [xv, 0.5, 0], { pal: 'ink', tone: 'mid', name: "Caja de vacío" });
    const sg = asm('sheet', root, { title: "La lámina de termoplástico", sub: "sujeta, calentada hasta ablandarse y luego succionada contra el molde macho" });
    const sheetM = fader('paper', 1), sheet = home(part(sg, box(4.6, 0.08, 4.6, 0.01), { pal: 'paper', tone: 'mid', name: "Lámina", mat: sheetM, pos: [xv, ys, 0] }));
    const hotM = fader('red', 0), hot = home(part(sg, box(4.62, 0.1, 4.62, 0.01), { pal: 'red', tone: 'mid', name: "Lámina (blanda)", mat: hotM, pos: [xv, ys, 0] }));
    const formM = fader('red', 0), formed = home(part(sg, box(2.8, 1.7, 2.8, 0.4), { pal: 'red', tone: 'mid', name: "Forma obtenida", mat: formM }));
    const hg = asm('heater', root, { title: "El calentador", sub: "se desliza sobre la lámina y luego se retira" });
    const heater = home(part(hg, box(4.8, 0.5, 4.8, 0.06), { pal: 'ink', tone: 'mid', name: "Calentador" }));
    const xe = x0 + 3.5, ye = 2.2, prof = [[-0.6, -0.6], [0.6, -0.6], [0.6, 0.6], [0.4, 0.6], [0.4, -0.4], [-0.4, -0.4], [-0.4, 0.6], [-0.6, 0.6]];
    const eg = asm('extrusion', root, { title: "Extrusión", sub: `material forzado a pasar por una matriz con forma: un perfil constante, ${M.EXT.speed} m por minuto` });
    slab(eg, 1.2, 3, 3, [xe, ye, 0], { pal: 'dark', tone: 'mid', name: "Die" });
    const pM = fader('blue', 1), ext = home(part(eg, cut(prof, 1, 0.01).rotateY(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "Canal en U extruido", mat: pM }));
    part(eg, xcyl(1.2, 3), { pal: 'ink', tone: 'mid', name: "Barril del extrusor", pos: [xe - 2.1, ye, 0] });
    slab(eg, 22, 0.1, 6, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "Piso" });
    labels.push(mark("termoformado al vacío", () => V(xv, -0.8, 2.5), 'mark'), mark('extrusion', () => V(xe + 3, -0.8, 2), 'mark'),
      live(() => V(xv, 6.4, 0), () => { const u = M.U(now, 'vacuum'); return u < 0.15 ? 'clamp' : u < 0.38 ? 'heat' : u < 0.55 ? "subir el molde de formado" : u < 0.7 ? 'vacuum' : "enfriar y liberar"; }, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'vacuum'), heat = smooth(0.15, 0.3, u) * (1 - smooth(0.55, 0.65, u)), up = smooth(0.38, 0.52, u) * (1 - smooth(0.75, 0.85, u)), vac = smooth(0.55, 0.62, u), gone = smooth(0.88, 0.96, u);
      heater.position.set(xv + 6 * (1 - smooth(0.12, 0.22, u) * (1 - smooth(0.38, 0.46, u))), ys + 1.6, 0);
      former.position.set(xv, 1.8 + 1.5 * up, 0);
      fade(hot, 0.7 * heat); fade(sheet, 1 - gone);
      formed.position.set(xv, ys - 0.85, 0); fade(formed, 0.85 * vac * (1 - gone));
      const L = 0.2 + 8 * ((u * 2) % 1); ext.scale.x = L; ext.position.set(xe + 0.6 + L / 2, ye, 0); fade(ext, Math.min(1, (1 - (u * 2) % 1) * 12));
    });
  }

  // ---------- A4.1 joining: a rivet set, a nut run down a bolt, a glued lap joint pulled in shear ----------
  {
    const x0 = ST.joining, G = M.GLUE, xs = [x0 - 7, x0, x0 + 7];
    const plates = (g, xc, nm) => { slab(g, 4, 0.3, 2.4, [xc - 1, 2.15, 0], { pal: 'paper', tone: 'mid', name: `${nm}: placa` }); slab(g, 4, 0.3, 2.4, [xc + 1, 2.45, 0], { pal: 'base', tone: 'mid', name: `${nm}: placa` }); };
    const rg = asm('rivet', root, { title: "Un remache", sub: "permanente: su cola se martilla para trabar las placas" });
    plates(rg, xs[0], "Unión remachada");
    const rv = new THREE.Group(); rg.add(rv); part(rv, cyl(0.22, 1.6, 20), { pal: 'red', tone: 'hi', name: "Vástago del remache" }); part(rv, new THREE.SphereGeometry(0.45, 20, 10, 0, TAU, 0, Math.PI / 2), { pal: 'red', tone: 'hi', name: "Cabeza del remache", pos: [0, 0.8, 0] }); homeAll(rv);
    const tail = home(part(rg, cyl(0.45, 0.25, 20, 0.3), { pal: 'red', tone: 'hi', name: "Cola del remache" }));
    const bg = asm('bolt', root, { title: "Una tuerca y un perno", sub: "temporal: se deshace para reparar, reemplazar o reciclar" });
    plates(bg, xs[1], "Unión atornillada");
    part(bg, cyl(0.25, 2.6, 20), { pal: 'dark', tone: 'mid', name: "Perno", pos: [xs[1], 2.3, 0] }); part(bg, cyl(0.55, 0.35, 6), { pal: 'dark', tone: 'mid', name: "Cabeza del tornillo", pos: [xs[1], 2.8, 0] });
    const nut = home(part(bg, cyl(0.55, 0.4, 6), { pal: 'red', tone: 'hi', name: "Tuerca" }));
    const gg = asm('glue', root, { title: "Una unión traslapada pegada", sub: `${G.w} × ${G.l} mm de traslape; el epoxi aguanta unos ${G.tau} MPa de cortante: ${M.k(G.F)} N` });
    slab(gg, 4, 0.3, G.w * 0.08, [xs[2] - 1.5, 2.15, 0], { pal: 'paper', tone: 'mid', name: "Franja" }); slab(gg, 4, 0.3, G.w * 0.08, [xs[2] + 1.5, 2.55, 0], { pal: 'base', tone: 'mid', name: "Franja" });
    slab(gg, G.l * 0.08, 0.1, G.w * 0.08, [xs[2], 2.35, 0], { pal: 'red', tone: 'hi', name: "Capa de adhesivo" });
    const ga = [arrow(gg, 'blue', { r: 0.06, head: 0.3, headR: 0.14, name: "Atracción" }), arrow(gg, 'blue', { r: 0.06, head: 0.3, headR: 0.14, name: "Atracción" })];
    slab(rg, 22, 0.1, 5, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "Mesa" });
    for (const xx of xs) slab(rg, 1, 1.9, 1, [xx, 0.95, 0], { pal: 'dark', tone: 'lo', name: "Soporte" });
    labels.push(mark('rivet', () => V(xs[0], -0.7, 1.4), 'mark'), mark("tuerca y perno", () => V(xs[1], -0.7, 1.4), 'mark'), mark('adhesive', () => V(xs[2], -0.7, 1.4), 'mark'),
      live(() => V(xs[2], 4.1, 0), () => `${M.k(G.F * M.sweep(M.U(now, 'joining'), 0, 1))} N`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'joining'), drop = smooth(0.05, 0.3, u) * (1 - smooth(0.9, 0.98, u)), set = smooth(0.35, 0.5, u) * (1 - smooth(0.85, 0.9, u));
      rv.position.set(xs[0], 2.3 + 3 * (1 - drop), 0); rv.visible = drop > 0.01;
      tail.position.set(xs[0], 1.35 + 0.05 * set, 0); tail.scale.set(0.5 + 0.5 * set, Math.max(1.2 - 0.6 * set, 0.1), 0.5 + 0.5 * set); tail.visible = drop > 0.99 || set > 0;
      const run = smooth(0.1, 0.6, u) * (1 - smooth(0.75, 0.95, u)); nut.position.set(xs[1], 0.6 + 1.25 * run, 0); nut.rotation.y = TAU * 4 * run;
      const w = M.sweep(u, 0, 1); setArrow(ga[0], V(xs[2] - 3.6, 2.15, 0), V(-0.3 - 1.2 * w, 0, 0)); setArrow(ga[1], V(xs[2] + 3.6, 2.55, 0), V(0.3 + 1.2 * w, 0, 0));
    });
  }

  // ---------- A4.1 CNC: a router cutting a rectangle in three passes ----------
  {
    const x0 = ST.cnc, C = M.CNC, kk = 0.05, W = C.w * kk, Hh = C.h * kk, yb = 0.8;
    const bg = asm('stock', root, { title: "La población", sub: "una lámina de MDF sujeta a la cama" });
    slab(bg, W + 3, 0.6, Hh + 3, [x0, yb - 0.3, 0], { pal: 'base', tone: 'mid', name: "Lámina de MDF" });
    slab(bg, W + 6, 0.3, Hh + 6, [x0, yb - 0.75, 0], { pal: 'dark', tone: 'lo', name: "Plancha" });
    const path = s => { s = ((s % C.per) + C.per) % C.per; const p = s < C.w ? [s, 0] : s < C.w + C.h ? [C.w, s - C.w] : s < 2 * C.w + C.h ? [C.w - (s - C.w - C.h), C.h] : [0, C.h - (s - 2 * C.w - C.h)]; return V(x0 - W / 2 + p[0] * kk, yb + 0.02, Hh / 2 - p[1] * kk); };
    const cg = asm('groove', root, { title: "El corte", sub: `${C.per} mm de redondez, ${C.depth} mm de profundidad en ${C.passes} pasadas de ${C.step} mm` });
    const N = 160, geo = liveTube(N, 0.12, 8), gm = part(cg, geo, { pal: 'red', tone: 'hi', name: "Cortar" }); gm.userData.home = null;
    const pts = Array.from({ length: N + 1 }, () => V());
    const sg = asm('spindle', root, { title: "El husillo", sub: `se mueve adonde lo manda el código G del programa CAM, a ${C.feed} mm/min` });
    const sp = new THREE.Group(); sg.add(sp);
    part(sp, cyl(0.6, 2.2, 24), { pal: 'dark', tone: 'mid', name: "Motor del husillo", pos: [0, 1.9, 0] }); part(sp, cyl(0.1, 0.8, 12), { pal: 'red', tone: 'hi', name: "Fresa", pos: [0, 0.4, 0] });
    homeAll(sp);
    const pass = u => Math.min(Math.floor(u / 0.9 * C.passes), C.passes - 1), sAt = u => (u >= 0.9 ? 1 : frac3(u)) * C.per;
    function frac3(u) { const x = u / 0.9 * C.passes; return x - Math.floor(x); }
    labels.push(live(() => V(x0, yb + 4.4, 0), () => { const u = M.U(now, 'cnc'), s = sAt(u), p = path(s); return `G01 X${M.r0((p.x - x0 + W / 2) / kk)} Y${M.r0((Hh / 2 - p.z) / kk)} Z−${(pass(u) + 1) * C.step} F${C.feed}`; }, 'mark'),
      live(() => V(x0 + W / 2 + 2, yb, Hh / 2 + 1), () => `pasada ${pass(M.U(now, 'cnc')) + 1} de ${C.passes}`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'cnc'), sNow = sAt(u), full = pass(u) > 0 || u >= 0.9, len = full ? C.per : Math.max(sNow, 1), o = 1 - smooth(0.93, 0.99, u);
      for (let i = 0; i <= N; i++) pts[i].copy(path(i / N * len));
      geo.update(pts); gm.visible = o > 0.02;
      const p = path(sNow); sp.position.set(p.x, p.y + (u >= 0.9 ? 2 * smooth(0.9, 0.94, u) * (1 - smooth(0.96, 1, u)) : 0), p.z);
    });
  }

  // ---------- B4.1 scales of production: one-off, batch, mass, continuous ----------
  {
    const x0 = ST.scales, ys = [7.2, 4.8, 2.4, 0], Lc = 14, xa = x0 - Lc / 2 + 1;
    const gs = M.SCALES.map(([n, d, e]) => asm(`s_${n}`, root, { title: `Producción ${n[0].toUpperCase() + n.slice(1)}`, sub: `${d}: ${e}` }));
    gs.forEach((g, i) => slab(g, Lc, 0.3, 1.8, [xa + Lc / 2 - 1, ys[i] - 0.15, 0], { pal: i ? 'dark' : 'base', tone: 'lo', name: i ? "Banda transportadora" : "Mesa de trabajo" }));
    const one = home(part(gs[0], box(1.6, 1.2, 1.2, 0.2), { pal: 'red', tone: 'mid', name: "Un producto de pieza única", pos: [x0, ys[0] + 0.6, 0] }));
    const item = (g, pal, nm) => home(part(g, box(0.8, 0.8, 0.8, 0.12), { pal, tone: 'mid', name: nm, mat: fader(pal, 1) }));
    const batch = Array.from({ length: 12 }, (_, i) => item(gs[1], Math.floor(i / 4) % 2 ? 'blue' : 'paper', "Producto por lotes"));
    const mass = Array.from({ length: 12 }, () => item(gs[2], 'red', "Producto de producción en masa"));
    const strip = home(part(gs[3], box(Lc, 0.4, 1.2, 0.05), { pal: 'blue', tone: 'mid', name: "Producto continuo (una lámina)", pos: [xa + Lc / 2 - 1, 0.2, 0] }));
    const ticks = Array.from({ length: 10 }, () => home(part(gs[3], box(0.08, 0.42, 1.22, 0.01), { pal: 'ink', tone: 'mid', name: "Marca", mat: fader('ink', 1) })));
    labels.push(...M.SCALES.map(([n], i) => mark(n, () => V(xa - 2.6, ys[i] + 0.3, 0), 'mark')));
    const edge = x => Math.min(1, (x - (xa - 1)) / 1.2, (xa + Lc - 1 - x) / 1.2);
    ups.push(s => {
      const u = M.U(s, 'scales'); one.rotation.y = TAU * u;
      // batches: three groups of four ride along, a gap between each group as the line is reset
      batch.forEach((m, i) => { const g = Math.floor(i / 4), j = i % 4, x = xa - 1 + ((u * 2 * Lc + g * Lc / 3 + j * 1.0) % Lc); m.position.set(x, ys[1] + 0.4, 0); fade(m, Math.max(edge(x), 0)); });
      mass.forEach((m, i) => { const x = xa - 1 + ((u * 3 * Lc + i * Lc / 12) % Lc); m.position.set(x, ys[2] + 0.4, 0); fade(m, Math.max(edge(x), 0)); });
      ticks.forEach((m, i) => { const x = xa - 1 + ((u * 2 * Lc + i * Lc / 10) % Lc); m.position.set(x, 0.2, 0); fade(m, Math.max(edge(x), 0)); });
    });
  }

  // ---------- B4.1 cost per unit against volume: 3D printing against injection molding ----------
  {
    const x0 = ST.breakeven, Co = M.COST;
    const B = graphBoard(root, { at: [x0 - 8, 0, 0], x: [0, 5000], y: [0, 20], unit: [0.0034, 0.45], grid: [500, 2], ticks: [1000, 4] });
    const fg = asm('c_fdm', root, { title: "Impresión 3D", sub: `unos $${Co.fdm[0]} de preparación, $${Co.fdm[1]} por pieza (hipotético)` });
    curve(B, fg, n => M.perUnit(Co.fdm, n), 30, 5000, { pal: 'red', r: 0.06, name: "Impresión 3D: costo por pieza" });
    const ig = asm('c_inj', root, { title: "Moldeo por inyección", sub: `$${M.k(Co.inj[0])} por el molde, $${M.f(Co.inj[1], 2)} por pieza (hipotético)` });
    curve(B, ig, n => M.perUnit(Co.inj, n), 30, 5000, { pal: 'blue', r: 0.06, name: "Moldeo por inyección: costo por pieza" });
    const bg = asm('beven', root, { title: "El volumen de equilibrio", sub: `por encima de unas ${M.k(Co.n)} piezas, el moldeo por inyección es más barato por pieza` });
    const be = dot(bg, { r: 0.2, pal: 'ink', name: "Punto de equilibrio" }); be.position.copy(B.P(Co.n, Co.c, 0.1));
    const vg = asm('volume', root, { title: "Un volumen de producción", sub: "recorre desde unos cientos hasta cinco mil" });
    const vl = rod(vg, { r: 0.03, pal: 'ink', name: "Volumen" }), d1 = home(dot(vg, { r: 0.15, pal: 'red', name: "Impresión 3D" })), d2 = home(dot(vg, { r: 0.15, pal: 'blue', name: "Moldeo por inyección" }));
    labels.push(...B.tickLabels({ xName: "piezas fabricadas", yName: "costo por pieza ($)" }), mark("Impresión 3D", () => B.P(4300, 7.6), "vec red"), mark("moldeo por inyección", () => B.P(4300, 4.1), "vec blue"),
      mark(`break-even ${M.k(Co.n)}`, () => B.P(Co.n, Co.c).add(V(0.2, 0.9, 0)), 'mark'),
      live(() => B.P(M.nAt(M.U(now, 'breakeven')), 19.5).add(V(0, 0.4, 0)), () => `${M.k(M.nAt(M.U(now, 'breakeven')))} parts`, 'mark'));
    ups.push(s => { const n = M.nAt(M.U(s, 'breakeven')); setRod(vl, B.P(n, 0, 0.06), B.P(n, 20, 0.06)); d1.position.copy(B.P(n, M.perUnit(Co.fdm, n), 0.12)); d2.position.copy(B.P(n, Math.min(M.perUnit(Co.inj, n), 20), 0.12)); d2.visible = M.perUnit(Co.inj, n) < 20; });
  }

  // ---------- B4.1 automation: a robot arm picking parts off a conveyor and stacking them ----------
  {
    const x0 = ST.lean, base = V(x0, 0, 0), l1 = 3.6, l2 = 3.4, hs = 1.6;
    const rg = asm('robot', root, { title: "Un robot industrial", sub: "repite exactamente un ciclo de tomar y colocar, día y noche" });
    part(rg, cyl(1.2, 0.6, 32), { pal: 'dark', tone: 'mid', name: "Base", pos: [x0, 0.3, 0] });
    const yaw = new THREE.Group(); yaw.position.set(x0, 0.6, 0); rg.add(yaw);
    part(yaw, cyl(0.7, 1.0, 24), { pal: 'red', tone: 'mid', name: "Cintura", pos: [0, 0.5, 0] });
    const a1 = stick(yaw, V(), V(0, 1, 0), 0.32, { pal: 'red', tone: 'mid', name: "Parte superior del brazo" }), a2 = stick(yaw, V(), V(0, 1, 0), 0.26, { pal: 'red', tone: 'mid', name: "Antebrazo" });
    const grip = part(yaw, box(0.7, 0.4, 0.7, 0.06), { pal: 'ink', tone: 'mid', name: "Pinza" });
    const held = part(yaw, box(0.9, 0.9, 0.9, 0.1), { pal: 'blue', tone: 'mid', name: "Pieza (sostenida)" });
    homeAll(rg);
    const cg = asm('conveyor', root, { title: "La banda transportadora", sub: `entrega una pieza cada ${M.r0(M.RUN.lean / 2)} s: justo a tiempo, sin montón de espera` });
    slab(cg, 10, 0.4, 1.8, [x0 + 5.4, 1.6, 0], { pal: 'dark', tone: 'mid', name: "Banda transportadora" });
    const inc = home(part(cg, box(0.9, 0.9, 0.9, 0.1), { pal: 'blue', tone: 'mid', name: "Pieza en la banda transportadora", mat: fader('blue', 1) }));
    const pg = asm('pallet', root, { title: "La tarima", sub: "donde el robot coloca cada pieza" });
    slab(pg, 2.6, 0.3, 2.6, [x0, 0.15, -5], { pal: 'base', tone: 'mid', name: "Tarima" });
    const placed = home(part(pg, box(0.9, 0.9, 0.9, 0.1), { pal: 'blue', tone: 'mid', name: "Pieza colocada", mat: fader('blue', 0), pos: [x0, 0.75, -5] }));
    slab(pg, 18, 0.1, 14, [x0 + 2, -0.05, -1], { pal: 'base', tone: 'lo', name: "Piso" });
    // two-link reach in the arm's vertical plane: shoulder at height hs, a target r out and h up
    const ik = (r, h) => { const dx = r, dy = h - hs, d = Math.min(Math.hypot(dx, dy), l1 + l2 - 1e-3), c2 = (d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2), q2 = Math.acos(Math.max(-1, Math.min(1, c2))), q1 = Math.atan2(dy, dx) + Math.atan2(l2 * Math.sin(q2), l1 + l2 * Math.cos(q2)); return [V(l1 * Math.cos(q1), hs + l1 * Math.sin(q1), 0), V(dx, h, 0)]; };
    labels.push(mark(`takt ${M.r0(M.TAKT.t)} s`, () => V(x0 + 6, 4, 0), 'tick'));
    ups.push(s => {
      const p = (M.U(s, 'lean') * 2) % 1, ph = [[0, 0.15], [0.15, 0.3], [0.3, 0.55], [0.55, 0.7], [0.7, 1]];
      // poses: above the pick point, down to it, carried over to the pallet, down, back
      const pick = [4.5, 2.0], up = [4.5, 3.8], place = [5, 0.6], o = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      let rp = up, yw = 0, carry = false;
      if (p < 0.15) rp = o(up, pick, smooth(0, 0.15, p));
      else if (p < 0.3) { rp = o(pick, up, smooth(0.15, 0.3, p)); carry = true; }
      else if (p < 0.55) { rp = up; yw = smooth(0.3, 0.55, p) * Math.PI / 2; carry = true; }
      else if (p < 0.7) { rp = o(up, place, smooth(0.55, 0.62, p) * (1 - smooth(0.64, 0.7, p))); yw = Math.PI / 2; carry = p < 0.62; }
      else { rp = up; yw = Math.PI / 2 * (1 - smooth(0.7, 1, p)); }
      yaw.rotation.y = yw;
      const [el, wr] = ik(rp[0], rp[1]);
      setStick(a1, V(0, hs, 0), el); setStick(a2, el, wr); grip.position.copy(wr).add(V(0, 0.2, 0)); held.position.copy(wr).add(V(0, -0.45, 0)); held.visible = carry;
      inc.position.set(p >= 0.7 ? x0 + 9.8 - 5.3 * smooth(0.7, 0.95, p) : x0 + 4.5, 2.25, 0); fade(inc, p >= 0.7 ? smooth(0.7, 0.74, p) : p < 0.15 ? 1 : 0);
      fade(placed, smooth(0.6, 0.62, p) * (1 - smooth(0.95, 1, p)));
    });
  }

  // ---------- C4.1 design for assembly: eight parts against two ----------
  {
    const x0 = ST.dfm, xb = x0 - 5, xn = x0 + 5, D = M.DFA;
    const og = asm('before', root, { title: `Antes: ${D.nBefore} piezas`, sub: `una base, una tapa, dos soportes y cuatro tornillos: ${D.tBefore} s para ensamblar` });
    const bp = [["Base", box(4, 1, 3, 0.1), [0, 0.5, 0], [0, -1.2, 0], 'paper'], ["Tapa", box(4, 0.3, 3, 0.06), [0, 1.85, 0], [0, 2.2, 0], 'paper'],
      ...[-1, 1].map(sx => ["Soporte", box(0.4, 0.8, 2.4, 0.04), [sx * 1.6, 1.4, 0], [sx * 1.6, 0.6, 0], 'dark']),
      ...[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sz]) => ["Tornillo", cyl(0.1, 0.9, 12), [sx * 1.6, 2.1, sz * 1.1], [sx * 0.6, 3.8, sz * 0.5], 'ink'])];
    const before = bp.map(([nm, g, p, ex, pal]) => ({ m: home(part(og, g, { pal, tone: 'mid', name: nm })), p: V(...p).add(V(xb, 0, 0)), ex: V(...ex) }));
    const ng = asm('after', root, { title: `Después: ${D.nAfter} piezas`, sub: `la base moldeada con ganchos de presión; la tapa encaja con un clic: ${D.tAfter} s` });
    const ap = [["Base con ganchos de presión", box(4, 1.4, 3, 0.2), [0, 0.7, 0], [0, -1.2, 0], 'red'], ["Tapa", box(4, 0.3, 3, 0.06), [0, 1.55, 0], [0, 2.2, 0], 'red']];
    const after = ap.map(([nm, g, p, ex, pal]) => ({ m: home(part(ng, g, { pal, tone: 'mid', name: nm })), p: V(...p).add(V(xn, 0, 0)), ex: V(...ex) }));
    for (const sx of [-1, 1]) after.push({ m: home(part(ng, box(0.25, 0.5, 0.8, 0.04), { pal: 'red', tone: 'hi', name: "Gancho de presión" })), p: V(xn + sx * 1.9, 1.7, 0), ex: V(0, -1.2, 0) });
    slab(og, 20, 0.1, 6, [x0, -1.6, 0], { pal: 'base', tone: 'lo', name: "Mesa" });
    labels.push(mark(`${D.nBefore} piezas · ${D.tBefore} s`, () => V(xb, -2.4, 1.6), "vec blue"), mark(`${D.nAfter} piezas · ${D.tAfter} s`, () => V(xn, -2.4, 1.6), "vec red"));
    ups.push(s => { const e = M.explodeAt(M.U(s, 'dfm')); for (const q of [...before, ...after]) q.m.position.copy(q.p).addScaledVector(q.ex, e); });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
