// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Stores are paper solids: documents are cards, buckets and servers are boxes, records are rows of cells (cs.js),
// a graph is spheres and rods, a cube of sales is a stack of small blocks.
// Color code: red is what the page is about (the record or cell being read, the hop-1 friends, the rule, the write);
// blue the second quantity (the hop-2 friends, replicas, the served load, the old value). Every loop closes on its
// scene's run (model.js RUN).
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, putAt, V } from '../kit.js';
import { part, box, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { tableRow, rowLabels } from '../cs.js';
import * as M from './model.js';

export const ST = { title: 0, scale: 30, doc: 60, kv: 90, graph: 120, column: 150, spatial: 180, warehouse: 210, etl: 240, olap: 270, mining: 300, shard: 330, cap: 360 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const n0 = M.N0;
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x, y, z, w, h, d = 0.2) => { m.position.set(x, y, z); m.scale.set(w, h, d); };
const card = (g, name, x, y, w, h, pal = 'paper', d = 0.16) => { const m = part(g, box(w, h, d, 0.05), { pal, tone: 'mid', name, pos: [x, y, 0] }); m.userData.home = null; return m; };
const arr = (g, from, to, pal = 'ink', name = "Flujo") => { const a = arrow(g, pal, { name, r: 0.03, tone: 'mid' }); setArrow(a, from, to.clone().sub(from)); return a; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: one customer in four NoSQL shapes; a frame moves from one to the next ----------
  {
    const X = ST.title, xs = [-4.8, -1.6, 1.6, 4.8].map(d => X + d), y = 0.3;
    const g = M.SHAPES.map((t, k) => asm(`t${k}`, root, { title: `Un almacén ${t}`, sub: ["una clave y un valor opaco", "un registro anidado que se describe a sí mismo", "columnas agrupadas en familias", "cosas y los vínculos entre ellas"][k] }));
    card(g[0], "Clave", xs[0], y + 1.0, 2.4, 0.6, 'base'); card(g[0], "Valor", xs[0], y - 0.6, 2.8, 1.6);
    card(g[1], "Documento", xs[1], y, 2.8, 3.0); card(g[1], "Pedidos anidados", xs[1] + 0.2, y - 0.75, 2.2, 1.0, 'base');
    [0, 1, 2].forEach(c => [0, 1, 2].forEach(r => card(g[2], `Columna ${c + 1}, fila ${r + 1}`, xs[2] - 0.9 + c * 0.9, y + 0.9 - r * 0.9, 0.8, 0.8, c === 1 ? 'base' : 'paper')));
    const gp = [[0, 0.9], [-0.9, -0.6], [0.9, -0.7], [0.1, -1.6]];
    gp.forEach(([dx, dy], i) => part(g[3], new THREE.SphereGeometry(i ? 0.3 : 0.38, 24, 16), { pal: i ? 'paper' : 'ink', name: i ? "Un amigo" : "El cliente", pos: [xs[3] + dx, y + dy, 0] }));
    [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(([a, b]) => setRod(rod(g[3], { r: 0.03, pal: 'ink', name: "Vínculo" }), V(xs[3] + gp[a][0], y + gp[a][1], 0), V(xs[3] + gp[b][0], y + gp[b][1], 0)));
    const fr = block(root, 'red', "Se muestra ahora", { opacity: 0.14 });
    let a = M.titleAt(0);
    labels.push(...M.SHAPES.map((t, k) => live(() => V(xs[k], y - 2.4, 0.1), () => t, a.k === k && a.on > 0.5 ? "vec red" : 'mark')),
      mark('customer:17', () => V(xs[0], y + 1.0, 0.2), 'val'), mark("{ name: \"Ana\", … }", () => V(xs[0], y - 0.6, 0.2), 'val'),
      mark("name: \"Ana\"", () => V(xs[1], y + 1.0, 0.2), 'val'), mark("orders: [ … ]", () => V(xs[1] + 0.2, y - 0.75, 0.2), 'val'));
    ups.push(s => { a = M.titleAt(M.U(s, 'title')); fr.visible = a.on > 0.05; place(fr, xs[a.k], y - 0.1, -0.2, 3.1 * Math.max(a.on, 0.01), 4.4 * Math.max(a.on, 0.01), 0.05); });
  }

  // ---------- scaling up against scaling out ----------
  {
    const X = ST.scale, S = M.SCALE, k1 = 0.00028, base = -2.4;
    const ug = asm('scaleup', root, { title: "Escalar hacia arriba", sub: `un servidor más grande, como máximo ${n0(S.big)} solicitudes/s` });
    const big = block(ug, 'paper', "Un servidor grande"), over = block(ug, 'red', "Solicitudes que no puede atender", { opacity: 0.5 });
    const og = asm('scaleout', root, { title: "Escalar hacia afuera", sub: `más servidores de ${n0(S.node)} solicitudes/s cada uno` });
    const nodes = Array.from({ length: 8 }, (_, i) => { const m = card(og, `Servidor ${i + 1}`, X + 1.4 + (i % 4) * 1.15, base + 0.55 + Math.floor(i / 4) * 1.2, 0.95, 1.0); return m; });
    let a = M.scaleAt(0);
    labels.push(mark("escalar hacia arriba", () => V(X - 4.0, 2.6, 0), 'board'), mark("escalar hacia afuera", () => V(X + 1.0, 2.6, 0), 'board'),
      live(() => V(X, 3.4, 0), () => `demanda ${n0(S.demand[a.k])} solicitudes/s`, 'vec'),
      live(() => V(X - 3.0, base - 0.6, 0.2), () => `served ${n0(S.up[a.k])}${S.dropped[a.k] ? `, ${n0(S.dropped[a.k])} rechazadas` : ''}`, S.dropped[a.k] ? "vec red" : 'mark'),
      live(() => V(X + 3.1, base - 0.6, 0.2), () => `${S.out[a.k]} máquina${S.out[a.k] > 1 ? 's' : ''}, todo atendido`, "vec blue"));
    ups.push(s => {
      a = M.scaleAt(M.U(s, 'scale'));
      const prev = a.k ? S.up[a.k - 1] : S.up[S.up.length - 1], cap = lerp(prev, S.up[a.k], a.grow), h = 0.6 + cap * k1 * 0.9, w = 1.0 + cap * k1 * 0.5;
      place(big, X - 3.0, base + h / 2, 0, w, h, w);
      const d = S.dropped[a.k] * a.grow; over.visible = d > 1; place(over, X - 3.0, base + h + d * k1 * 0.3 / 2 + 0.05, 0, w * 0.9, Math.max(d * k1 * 0.3, 1e-3), w * 0.9);
      const n = a.k ? S.out[a.k - 1] + (S.out[a.k] - S.out[a.k - 1]) * a.grow : S.out[0];
      nodes.forEach((m, i) => { const f = Math.min(1, Math.max(0, n - i)); m.visible = f > 0.02; m.scale.setScalar(Math.max(f, 1e-3)); });
    });
  }

  // ---------- document store: three customers, different fields; one opens to show its nested orders ----------
  {
    const X = ST.doc, D = M.DOCS, cx = [X - 4.2, X - 0.6, X + 3.0], y = 0.4;
    const dg = asm('docs', root, { title: "La colección customers", sub: `${D.length} documentos; sin esquema fijo` });
    const cards = D.map((d, i) => card(dg, `Documento ${d._id}`, cx[i], y, 3.2, 3.6));
    const og = asm('nested', root, { title: "Pedidos incrustados", sub: "guardados dentro del documento del cliente" });
    const ords = D[0].orders.map((o, j) => card(og, `Pedido ${o.id}`, cx[0], y, 2.6, 0.9, 'base'));
    const hl = D.map((_, i) => block(dg, 'red', "Coincide con la consulta", { opacity: 0.16 }));
    let a = M.docAt(0);
    const lines = d => [`_id: "${d._id}"`, `name: "${d.name}"`, ...(d.email ? [`email: "${d.email.replace('@example.com', '@…')}"`] : []), ...(d.phone ? [`phone: "${d.phone}"`] : []), ...(d.vip ? ["vip: true"] : []), `orders: [${d.orders.length}]`];
    labels.push(...D.flatMap((d, i) => lines(d).map((t, j) => mark(t, () => V(cx[i] - 1.4, y + 1.4 - j * 0.42, 0.2), 'code'))),
      ...D[0].orders.map((o, j) => live(() => a.open > 0.3 ? ords[j].position.clone().add(V(0, 0, 0.2)) : null, () => `${o.id}: $${o.total.toFixed(2)}, [${o.items.join(', ')}]`, 'val')),
      mark("db.customers.find({ \"orders.items\": \"ink\" })", () => V(X - 5.8, 3.1, 0), 'code'),
      live(() => a.hit > 0.5 ? V(X - 0.6, y - 2.4, 0.2) : null, () => `${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} documentos coinciden`, "vec red"));
    ups.push(s => {
      a = M.docAt(M.U(s, 'doc'));
      ords.forEach((m, j) => m.position.set(cx[0] + a.open * 0.2, y - 0.9 - a.open * (2.2 + j * 1.05), 0.12 + a.open * 0.1));
      hl.forEach((h, i) => { h.visible = a.hit > 0.5 && D[i].orders.some(o => o.items.includes('ink')); place(h, cx[i], y, -0.1, 3.4, 3.8, 0.1); });
    });
  }

  // ---------- key–value store: keys hashed into buckets ----------
  {
    const X = ST.kv, K = M.KV, bx = i => X - 3.9 + i * 2.6, by = -2.0, hx = X, hy = 1.4;
    const bg = asm('buckets', root, { title: "Las cubetas", sub: `${K.buckets} de ellas; cubeta = hash(clave) mod ${K.buckets}` });
    for (let i = 0; i < K.buckets; i++) card(bg, `Cubeta ${i}`, bx(i), by, 2.3, 1.9, 'base', 0.3);
    const hg = asm('hashfn', root, { title: "La función hash", sub: "aquí, la suma de los códigos de los caracteres" });
    card(hg, "Función hash", hx, hy, 2.6, 0.9, 'dark', 0.3);
    const tg = asm('kvpairs', root, { title: "Pares clave–valor", sub: "el almacén solo ve claves; los valores son opacos" });
    const slot = K.keys.map((_, i) => K.b.slice(0, i).filter(b => b === K.b[i]).length);
    const toks = K.keys.map((k, i) => block(tg, 'red', `Llave ${k}`));
    const gl = block(tg, 'blue', 'GET', { opacity: 0.25 });
    let a = M.kvAt(0);
    const posOf = (i, t) => { const q = V(X - 6.2, hy + 1.6 - i * 0.0, 0.2), h = V(hx, hy, 0.4), b = V(bx(K.b[i]), by + 0.55 - slot[i] * 0.5, 0.25);
      return t < 0.5 ? q.lerp(h, M.smooth(t * 2)) : h.lerp(b, M.smooth(t * 2 - 1)); };
    const getK = 3;
    labels.push(mark('hash(key)', () => V(hx + 2.0, hy, 0.2), 'mark'), ...Array.from({ length: K.buckets }, (_, i) => mark(`bucket ${i}`, () => V(bx(i), by - 1.25, 0.2), 'tick')),
      ...K.keys.map((k, i) => live(() => a.show > 0.5 && a.k > i ? posOf(i, Math.min(1, a.k - i)).add(V(0, 0, 0.3)) : null, () => k, 'val')),
      live(() => a.k > 0.02 && a.k < K.keys.length ? V(hx, hy + 1.0, 0.3) : null, () => { const i = Math.min(K.keys.length - 1, Math.floor(a.k)); return `“${K.keys[i]}” → ${K.h[i]}, ${K.h[i]} mod ${K.buckets} = ${K.b[i]}`; }, 'mark'),
      live(() => a.get > 0.5 ? V(bx(K.b[getK]), by + 1.5, 0.3) : null, () => `GET ${K.keys[getK]} → ${K.vals[getK]}`, "vec blue"));
    ups.push(s => {
      a = M.kvAt(M.U(s, 'kv'));
      toks.forEach((m, i) => { const t = Math.min(1, a.k - i); m.visible = t > 0 && a.show > 0.5; if (m.visible) place(m, ...posOf(i, t).toArray(), 1.9, 0.42, 0.2); });
      gl.visible = a.get > 0.05; place(gl, bx(K.b[getK]), by + 0.55 - slot[getK] * 0.5, 0.3, 2.1 * a.get, 0.5, 0.3);
    });
  }

  // ---------- graph: friends of friends by following edges ----------
  {
    const X = ST.graph, Gr = M.G, P = [[0, 0], [-2.2, 1.6], [2.0, 1.2], [-0.4, 2.9], [3.6, -0.6], [-2.6, 3.4], [5.0, 0.9]].map(([x, y]) => [X - 1.0 + x, -1.4 + y]);
    const ng = asm('gnodes', root, { title: "Nodos", sub: `${Gr.names.length} personas` });
    const nodes = Gr.names.map((n, i) => part(ng, new THREE.SphereGeometry(0.36, 28, 18), { pal: i ? 'paper' : 'ink', name: n, pos: [...P[i], 0] }));
    const hot = Gr.names.map((n, i) => { const m = part(ng, new THREE.SphereGeometry(0.38, 28, 18), { pal: Gr.hop[i] === 1 ? 'red' : 'blue', name: `${n}, a ${Gr.hop[i]} salto${Gr.hop[i] > 1 ? 's' : ''} de Ana`, pos: [...P[i], 0] }); m.userData.home = null; return m; });
    const eg = asm('gedges', root, { title: "Aristas", sub: "relaciones FRIENDS_WITH, guardadas con los nodos" });
    Gr.edges.forEach(([u, v]) => setRod(rod(eg, { r: 0.035, pal: 'ink', tone: 'mid', name: `${Gr.names[u]} – ${Gr.names[v]}` }), V(...P[u], 0), V(...P[v], 0)));
    let a = M.graphAt(0);
    labels.push(...Gr.names.map((n, i) => mark(n, () => V(P[i][0], P[i][1] - 0.7, 0.3), 'mark')),
      live(() => V(X, 3.5, 0), () => a.h < 0.5 ? "empezar en Ana" : a.h < 1.5 ? `1 salto: ${Gr.h1.join(', ')}` : `2 saltos: ${Gr.h2.join(', ')}`, 'vec'));
    ups.push(s => { a = M.graphAt(M.U(s, 'graph')); hot.forEach((m, i) => { const on = i > 0 && Gr.hop[i] <= 2 && a.h >= Gr.hop[i] - 0.5 && a.fade < 0.5; m.visible = on; nodes[i].visible = !on; }); });
  }

  // ---------- row storage against column storage, reading one column ----------
  {
    const X = ST.column, C = M.COL, [R, Cn] = C.show, t = 0.62, x = c => X - 2.2 + c * t, y = r => 1.6 - r * t;
    const tg = asm('cgrid', root, { title: "Una tabla en disco", sub: `${n0(C.rows)} filas × ${C.cols} columnas (${R} mostradas)` });
    const cells = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < Cn; c++) { card(tg, `Fila ${r + 1}, columna ${c + 1}`, x(c), y(r), t - 0.06, t - 0.06, c === 5 ? 'base' : 'paper', 0.12); cells.push([r, c]); }
    const rg = asm('cread', root, { title: "Lo que lee la consulta", sub: "AVG(price) necesita una sola columna" });
    const red = cells.map(([r, c]) => { const m = block(rg, 'red', `Lectura: fila ${r + 1}, columna ${c + 1}`); place(m, x(c), y(r), 0.12, t - 0.14, t - 0.14, 0.12); return m; });
    let a = M.colAt(0);
    const order = h => h ? cells.filter(([, c]) => c === 5) : cells;
    labels.push(...['id', 'date', 'store', 'item', 'qty', 'price', 'tax', 'clerk'].map((n, c) => mark(n, () => V(x(c), y(-1) + 0.05, 0), 'tick')),
      live(() => V(X, 3.3, 0), () => a.h ? "almacén por columnas: solo la columna price" : "almacén por filas: filas completas, para llegar al precio", a.h ? "vec blue" : "vec red"),
      live(() => V(X, y(R) - 0.2, 0.2), () => `lee ${a.h ? C.mb(C.one) : C.mb(C.table)} MB para ${n0(C.rows)} filas`, 'mark'));
    ups.push(s => {
      a = M.colAt(M.U(s, 'column'));
      const list = order(a.h), n = a.scan * list.length * (1 - a.fade);
      red.forEach((m, j) => { const [r, c] = cells[j], idx = list.findIndex(q => q[0] === r && q[1] === c); m.visible = idx >= 0 && idx < n; });
    });
  }

  // ---------- spatial: a radius search, narrowed by a grid index ----------
  {
    const X = ST.spatial, P = M.SP, B = graphBoard(root, { at: [X - 3.2, -3.2, 0], x: [0, P.size], y: [0, P.size], unit: 0.64, grid: [P.cell, P.cell], ticks: [P.cell, P.cell] });
    const pg = asm('sppoints', root, { title: "Posiciones", sub: `${P.n} puntos con coordenadas` });
    const ds = P.pts.map((p, i) => { const m = dot(pg, { r: 0.09, pal: 'dark', name: `Lugar ${i + 1}` }); putAt(B, m, ...p, 0.1); return m; });
    const hot = P.pts.map((p, i) => { const m = dot(pg, { r: 0.11, pal: P.inside[i] ? 'red' : 'blue', name: `Lugar ${i + 1}, ${P.inside[i] ? 'inside' : "revisado, fuera"}` }); m.userData.home = null; putAt(B, m, ...p, 0.12); return m; });
    const ig = asm('spindex', root, { title: "El índice de cuadrícula", sub: `solo ${P.cells.length} de ${P.grid * P.grid} celdas pueden contener una respuesta` });
    const cs = P.cells.map(([i, j]) => { const m = block(ig, 'blue', `Celda de la cuadrícula (${i}, ${j})`, { opacity: 0.15 }); const c = B.P((i + 0.5) * P.cell, (j + 0.5) * P.cell, 0.03); place(m, c.x, c.y, 0.03, P.cell * B.ux - 0.04, P.cell * B.uy - 0.04, 0.04); return m; });
    const rg = asm('spring', root, { title: "La consulta", sub: `todo lo que está a menos de ${P.r} km del usuario` });
    const ring = part(rg, new THREE.TorusGeometry(P.r * B.ux, 0.03, 8, 96), { pal: 'red', tone: 'hi', name: "Radio de búsqueda" }); ring.userData.home = null; ring.position.copy(B.P(...P.c, 0.08));
    const me = dot(rg, { r: 0.15, pal: 'ink', name: "El usuario" }); putAt(B, me, ...P.c, 0.15);
    let a = M.spAt(0);
    labels.push(...B.tickLabels({ xName: "km al este", yName: "km al norte" }), live(() => a.hits > 0.5 ? B.P(P.size + 0.3, P.size + 0.9, 0.2) : null, () => `${P.hits} encontrados, ${P.checked} revisados de ${P.n}`, "vec red"));
    ups.push(s => {
      a = M.spAt(M.U(s, 'spatial'));
      cs.forEach(m => { m.visible = a.cells > 0.5; }); ring.visible = a.ring > 0.05; ring.scale.setScalar(Math.max(a.ring, 0.01));
      hot.forEach((m, i) => { m.visible = a.hits > 0.5 && P.cand[i]; ds[i].visible = !m.visible; });
    });
  }

  // ---------- warehouse: nightly loads from operational systems, stacked by date ----------
  {
    const X = ST.warehouse, W = M.WH, sy = [1.8, 0, -1.8];
    const og = asm('whsrc', root, { title: "Bases de datos operativas", sub: "datos actuales, actualizados constantemente" });
    W.src.forEach(([n], i) => card(og, n, X - 4.6, sy[i], 2.8, 1.2, 'paper', 0.4));
    const wg = asm('whstore', root, { title: "El almacén de datos", sub: "historia integrada, agregada al final, nunca editada" });
    card(wg, "Almacén", X + 3.2, -0.6, 3.6, 4.8, 'base', 0.6);
    const slabs = Array.from({ length: 5 }, (_, n) => block(wg, n % 2 ? 'blue' : 'red', `Carga de la noche ${n + 1}`));
    const toks = W.src.map((_, i) => block(og, 'red', "Filas que se cargan"));
    W.src.forEach((_, i) => arr(og, V(X - 3.1, sy[i], 0.2), V(X + 1.3, -0.6 + (1 - i) * 0.6, 0.2)));
    let a = M.whAt(0);
    labels.push(...W.src.map(([n, r], i) => mark(`${n}<br><span class="tick">${n0(r)} filas/día</span>`, () => V(X - 4.6, sy[i], 0.3), 'mark')),
      mark('warehouse', () => V(X + 3.2, 2.2, 0.3), 'vec'),
      live(() => V(X + 3.2, -3.4, 0.2), () => `${Math.min(5, a.night + (a.w > 0.6 ? 1 : 0))} noches, ${n0(Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)) * W.night)} filas`, 'mark'));
    ups.push(s => {
      a = M.whAt(M.U(s, 'warehouse'));
      const done = a.night + (a.w > 0.6 ? 1 : 0);
      slabs.forEach((m, n) => { m.visible = n < done && a.fade < 0.5; place(m, X + 3.2, -2.7 + n * 0.55, 0.35, 3.0, 0.45, 0.2); });
      toks.forEach((m, i) => { const f = M.smooth(a.w / 0.6); m.visible = a.night < 5 && a.w < 0.6 && a.fade < 0.5; place(m, lerp(X - 3.1, X + 1.3, f), lerp(sy[i], -0.6 + (1 - i) * 0.6, f), 0.3, 0.5, 0.3, 0.2); });
    });
  }

  // ---------- ETL: extract, transform, load ----------
  {
    const X = ST.etl, T = M.ETL, w = [1.3, 1.6, 1.3, 2.3], rh = 0.56, sx = [X - 4.2, X + 0.3, X + 4.6];
    const sg = asm('etlstage', root, { title: "Las tres etapas", sub: "extraer, transformar, cargar" });
    ["Extraer", "Transformar", "Carga"].forEach((n, i) => card(sg, n, [X - 4.6, X, X + 4.6][i], 2.7, 2.4, 0.7, 'base', 0.3));
    const rg = asm('etlrows', root, { title: "Los registros", sub: `${T.src.length} de tres orígenes` });
    const rows = T.src.map((r, i) => tableRow(rg, w.slice(1), { name: `Registro ${i + 1}`, names: ['date', 'amount', 'customer'], rh }));
    let a = M.etlAt(0);
    const posOf = (i, t) => { const y = 1.4 - i * (rh + 0.12), st = Math.min(2, t), k = Math.floor(st), f = M.smooth(st - k), x0 = [X - 4.6, X, X + 4.6];
      return V(lerp(x0[k], x0[Math.min(2, k + 1)], k < 2 ? f : 0), y, 0); };
    const after = () => a.t >= 1.5, val = (i, j) => { const r = T.src[i], o = T.out[i]; return after() && o ? [o.date, `$${o.usd.toFixed(2)}`, o.customer.replace('@example.com', '@…')][j] : [r.date, r.amount || '—', r.email.replace('@example.com', '@…').replace('@EXAMPLE.COM', '@…')][j]; };
    labels.push(...["Extraer", "Transformar", "Carga"].map((n, i) => mark(n, () => V([X - 4.6, X, X + 4.6][i], 2.7, 0.3), 'vec')),
      ...rows.flatMap((r, i) => rowLabels(r, [0, 1, 2].map(j => () => val(i, j)), j => after() && T.out[i] ? 'r' : '')),
      live(() => a.t > 2.2 && a.fade < 0.5 ? V(X + 4.6, -1.9, 0.2) : null, () => `${T.loaded.length} cargados, $${T.total.toFixed(2)}`, "vec red"),
      live(() => a.t > 1.5 && a.fade < 0.5 ? V(X, -1.9, 0.2) : null, () => `${T.rejected} rechazado: sin monto`, 'mark'));
    ups.push(s => {
      a = M.etlAt(M.U(s, 'etl'));
      rows.forEach((r, i) => { const rej = !T.out[i], t = rej ? Math.min(a.t, 1.2) : a.t, p = posOf(i, t); r.position.copy(p);
        const drop = rej ? M.smooth((a.t - 1.4) / 0.4) : 0; r.position.y -= drop * 1.2; r.position.z -= drop; r.scale.set(1, Math.max(1 - drop, 1e-3), 1); r.visible = a.fade < 0.5 && drop < 0.98; });
    });
  }

  // ---------- OLAP: a cube of sales; a slice; a roll-up ----------
  {
    const X = ST.olap, Cu = M.CUBE, s = 0.92, P = (p, r, q) => V(X - 1.5 + q * s, 1.0 - p * s, -r * s);
    const cg = asm('cube', root, { title: "El cubo de ventas", sub: `${Cu.prod.length} productos × ${Cu.reg.length} regiones × ${Cu.qtr.length} trimestres` });
    const cells = [];
    Cu.prod.forEach((_, p) => Cu.reg.forEach((_, r) => Cu.qtr.forEach((_, q) => { const m = card(cg, `${Cu.prod[p]}, ${Cu.reg[r]}, ${Cu.qtr[q]}: ${Cu.v[p][r][q]}`, 0, 0, s - 0.06, s - 0.06, 'paper', s - 0.06); m.position.copy(P(p, r, q)); cells.push({ m, p, r, q }); })));
    const hg = asm('cubeop', root, { title: "La operación", sub: "cortar y luego consolidar" });
    const hl = cells.map(c => { const m = block(hg, 'red', "Celda seleccionada", { opacity: 0.45 }); place(m, ...P(c.p, c.r, c.q).toArray(), s - 0.02, s - 0.02, s - 0.02); return m; });
    const sumBars = Cu.prod.map((_, p) => block(hg, 'blue', `${Cu.prod[p]}, el año`));
    let a = M.olapAt(0);
    labels.push(...Cu.qtr.map((n, q) => mark(n, () => P(0, 0, q).add(V(0, s * 0.75, 0.3)), 'tick')), ...Cu.prod.map((n, p) => mark(n, () => P(p, 0, 0).add(V(-s * 0.7, 0, 0.3)), 'axis')),
      ...Cu.reg.map((n, r) => mark(n, () => P(Cu.prod.length - 1, r, Cu.qtr.length - 1).add(V(s * 0.9, -s * 0.6, 0)), 'tick')),
      ...Cu.prod.flatMap((_, p) => Cu.reg.map((_, r) => live(() => a.k === 1 && a.on > 0.5 && r === 0 ? P(p, 0, Cu.slice).add(V(0, 0, s * 0.6)) : null, () => `${Cu.sliceT[p][0]}`, "val en rojo"))),
      ...Cu.prod.map((_, p) => live(() => a.k === 2 && a.on > 0.5 ? V(X + 2.3 + Cu.byProdYear[p] / 200 + 1.0, 1.0 - p * s, 0.3) : null, () => `${Cu.byProdYear[p]}`, "vec blue")),
      live(() => V(X, 2.9, 0), () => [`${Cu.cells} celdas, total ${Cu.total}`, `rebanada ${Cu.qtr[Cu.slice]}: total ${Cu.sliceTotal}`, `resumen por productos: total ${Cu.total}`][a.k], 'vec'));
    ups.push(s2 => {
      a = M.olapAt(M.U(s2, 'olap'));
      cells.forEach((c, j) => { hl[j].visible = a.k === 1 && c.q === Cu.slice && a.on > 0.3; });
      // the roll-up: each product's twelve cells summed into one bar, its length the year's sales
      sumBars.forEach((m, p) => { const on = a.k === 2 ? a.on : 0, len = Math.max(Cu.byProdYear[p] / 200 * on, 1e-3); m.visible = on > 0.02; place(m, X + 2.3 + len / 2, 1.0 - p * s, 0, len, s - 0.2, 0.3); });
    });
  }

  // ---------- data mining: an association rule in baskets ----------
  {
    const X = ST.mining, Mi = M.MINE, items = ['bread', 'butter', 'milk', 'eggs', 'jam'], cw = 1.2, ix = j => X - 3.2 + j * cw, y = b => 2.3 - b * 0.62;
    const bg = asm('baskets', root, { title: "Transacciones", sub: `${Mi.n} canastas` });
    const chips = Mi.baskets.map((t, b) => items.map((it, j) => t.includes(it) ? card(bg, `Canasta ${b + 1}: ${it}`, ix(j), y(b), cw - 0.12, 0.48, 'paper', 0.14) : null));
    const rg = asm('rule', root, { title: `La regla ${Mi.a} → ${Mi.b}`, sub: `soporte ${Mi.support}, confianza ${Mi.conf}` });
    const hl = Mi.baskets.map((t, b) => { const m = block(rg, t.includes(Mi.b) ? 'red' : 'blue', `Canasta ${b + 1}`, { opacity: 0.16 }); place(m, X - 0.8, y(b), -0.1, items.length * cw + 0.2, 0.56, 0.1); return m; });
    let a = M.mineAt(0);
    labels.push(...items.map((it, j) => mark(it, () => V(ix(j), y(-1) + 0.1, 0), 'tick')), ...Mi.baskets.map((_, b) => mark(`${b + 1}`, () => V(X - 4.0, y(b), 0), 'tick')),
      ...Mi.baskets.flatMap((t, b) => t.map(it => live(() => a.k > b ? V(ix(items.indexOf(it)), y(b), 0.2) : null, () => it, 'val'))),
      live(() => a.rule > 0.5 ? V(X + 3.9, 1.6, 0.2) : null, () => `${Mi.a} en ${Mi.nA} canastas`, "vec blue"),
      live(() => a.rule > 0.5 ? V(X + 3.9, 0.9, 0.2) : null, () => `${Mi.a} y ${Mi.b} en ${Mi.both}`, "vec red"),
      live(() => a.rule > 0.5 ? V(X + 3.9, 0.1, 0.2) : null, () => `confianza ${Mi.both}/${Mi.nA} = ${Mi.conf}`, 'mark'));
    ups.push(s => {
      a = M.mineAt(M.U(s, 'mining'));
      chips.forEach((row, b) => row.forEach(m => { if (m) m.visible = a.k > b; }));
      hl.forEach((m, b) => { m.visible = a.rule > 0.5 && Mi.baskets[b].includes(Mi.a); });
    });
  }

  // ---------- distributed: rows sharded across three nodes, each shard copied to the next node ----------
  {
    const X = ST.shard, Sh = M.SHARD, nx = n => X - 4.2 + n * 4.2, ny = -0.6;
    const ng = asm('nodes', root, { title: "Tres servidores", sub: "una base de datos, repartida entre ellos" });
    const boxes = [0, 1, 2].map(n => card(ng, `Servidor ${n + 1}`, nx(n), ny, 3.4, 4.4, 'base', 0.3));
    const rg = asm('rows', root, { title: "Las filas", sub: `la clave mod ${Sh.nodes} elige el servidor` });
    const rk = (i, n) => Sh.home.slice(0, i).filter(h => h === n).length;
    const prim = Array.from({ length: Sh.rows }, (_, i) => block(rg, 'red', `Fila ${i + 1}`));
    const cg = asm('replicas', root, { title: "Réplicas", sub: `cada fila en ${Sh.rf} servidores` });
    const reps = Array.from({ length: Sh.rows }, (_, i) => block(cg, 'blue', `Copia de la fila ${i + 1}`));
    const down = block(ng, 'dark', "Un servidor caído", { opacity: 0.7 });
    let a = M.shardAt(0);
    const at = (i, copy) => { const n = copy ? (Sh.home[i] + 1) % Sh.nodes : Sh.home[i], k = rk(i, Sh.home[i]); return V(nx(n) + (copy ? 0.8 : -0.8), ny + 1.5 - k * 0.8, 0.3); };
    labels.push(...[0, 1, 2].map(n => mark(`server ${n + 1}`, () => V(nx(n), ny + 2.6, 0.2), 'vec')),
      ...Array.from({ length: Sh.rows }, (_, i) => live(() => prim[i].visible ? prim[i].position.clone().add(V(0, 0, 0.2)) : null, () => `${i + 1}`, 'val')),
      ...Array.from({ length: Sh.rows }, (_, i) => live(() => reps[i].visible ? reps[i].position.clone().add(V(0, 0, 0.2)) : null, () => `${i + 1}`, 'val')),
      live(() => a.fail > 0.5 ? V(nx(1), ny - 2.7, 0.2) : null, () => "servidor 2 caído: cada fila sigue en un servidor activo", "vec red"));
    ups.push(s => {
      a = M.shardAt(M.U(s, 'shard'));
      prim.forEach((m, i) => { const f = M.smooth(Math.min(1, a.k - i)), p = V(X, 3.2, 0.3).lerp(at(i, false), f); m.visible = a.k > i; place(m, p.x, p.y, p.z + Math.sin(Math.PI * f) * 0.6, 1.2, 0.6, 0.2); });
      reps.forEach((m, i) => { const p = at(i, false).lerp(at(i, true), M.smooth(a.copy)); m.visible = a.copy > 0.02; place(m, p.x, p.y, p.z - 0.05, 1.2, 0.6, 0.2); });
      down.visible = a.fail > 0.05; place(down, nx(1), ny, 0.5, 3.5 * a.fail, 4.5 * a.fail, 0.1);
    });
  }

  // ---------- CAP: a partition; consistency first, then availability first ----------
  {
    const X = ST.cap, Cp = M.CAP, ax = X - 3.2, bx = X + 3.2, y = 0;
    const rg = asm('replicaA', root, { title: "Réplica A", sub: "recibe la escritura" }), rb = asm('replicaB', root, { title: "Réplica B", sub: "atiende una lectura" });
    card(rg, "Réplica A", ax, y, 2.4, 2.0, 'paper', 0.5); card(rb, "Réplica B", bx, y, 2.4, 2.0, 'paper', 0.5);
    const lg = asm('link', root, { title: "El enlace de red", sub: "las réplicas se copian las escrituras por aquí" });
    const l1 = rod(lg, { r: 0.05, pal: 'ink', name: "Vínculo" }), l2 = rod(lg, { r: 0.05, pal: 'ink', name: "Vínculo" });
    const wg = asm('write', root, { title: "La escritura del cliente", sub: `x = ${Cp.x1}` });
    const wa = arrow(wg, 'red', { name: "Escribir x = 7", r: 0.045 }), ra = arrow(wg, 'blue', { name: "Leer x", r: 0.045 });
    let a = M.capAt(0);
    labels.push(mark('A', () => V(ax, y + 1.4, 0.3), 'vec'), mark('B', () => V(bx, y + 1.4, 0.3), 'vec'),
      live(() => V(ax, y, 0.4), () => `x = ${a.a}`, a.a !== Cp.x0 ? "vec red" : 'vec'), live(() => V(bx, y, 0.4), () => `x = ${a.b}`, a.stale ? "vec blue" : a.b !== Cp.x0 ? "vec red" : 'vec'),
      live(() => V(X, 3.3, 0), () => a.h ? "elegir disponibilidad (AP)" : "elegir consistencia (CP)", 'vec'),
      live(() => a.cut > 0.5 ? V(X, y + 0.7, 0.2) : null, () => 'partition', 'mark'),
      live(() => a.write > 0.5 ? V(ax - 0.4, y + 2.9, 0.2) : null, () => `escribir x = ${Cp.x1}`, "vec red"),
      live(() => a.refused ? V(ax, y - 1.7, 0.2) : null, () => "rechazada: no puede llegar a B", "vec red"),
      live(() => a.stale ? V(bx, y - 1.7, 0.2) : null, () => `la lectura da ${Cp.x0}: desactualizada`, "vec blue"),
      live(() => a.sync ? V(X, y - 1.7, 0.2) : null, () => "el enlace vuelve: B se pone al día", 'mark'));
    ups.push(s => {
      a = M.capAt(M.U(s, 'cap'));
      const g = 0.9 * a.cut; setRod(l1, V(ax + 1.2, y, 0), V(X - g, y, 0)); setRod(l2, V(X + g, y, 0), V(bx - 1.2, y, 0));
      setArrow(wa, V(ax - 0.4, y + 2.6, 0.2), V(0.2, -1.4, 0), a.write);
      setArrow(ra, V(bx + 0.6, y - 1.1, 0.4), V(1.0, -0.8, 0), a.stale ? 1 : 0);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
