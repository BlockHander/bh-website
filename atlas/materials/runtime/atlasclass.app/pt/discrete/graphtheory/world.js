// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Each scene stands on
// an upright board, and every graph is drawn the same way: paper discs for vertices, ink rods (or curved tubes, for
// parallel bridges) for edges. Königsberg's bridges, a graph whose degrees add up, the "house" traced in one stroke,
// a tree and the cycle one more edge makes, one weighted graph for Kruskal's tree and Dijkstra's distances, and a
// wheel colored with four colors.
// Color code: blue is what has been built or counted (edges crossed, edges of a tree, settled distances); red is
// the trouble or the step being taken (odd vertices, the edge just added, a rejected edge that would close a cycle,
// the vertex being settled). In 6.6 the four colors of the coloring are red, blue, gray and black.
import * as THREE from 'three';
import { part } from '../engine/parts.js';
import { V, mark, live, sheet, vertex, edge, paint, token } from '../dm.js';
import * as M from './model.js';

export const ST = { open: 0, degree: 40, euler: 80, trees: 120, mst: 160, dijkstra: 200, color: 240 };
// a curved edge from a to b bowed by `bow` sideways (for parallel edges between the same two vertices)
function arc(parent, a, b, bow, name) {
  const mid = a.clone().lerp(b, 0.5), n = V(-(b.y - a.y), b.x - a.x, 0).normalize().multiplyScalar(bow);
  const curve = new THREE.QuadraticBezierCurve3(a.clone().setZ(0.1), mid.add(n).setZ(0.1), b.clone().setZ(0.1));
  const m = part(parent, new THREE.TubeGeometry(curve, 32, 0.07, 8), { pal: 'ink', tone: 'mid', name }); m.userData.home = null;
  m.userData.mid = curve.getPoint(0.5); return m;
}
// a whole weighted or plain graph's labels: vertex names inside, optional weights at edge midpoints
// a weight label beside its edge's midpoint, off the rod on the upper side
const side = (a, b) => { const d = b.clone().sub(a).normalize(), n = V(-d.y, d.x, 0); if (n.y < 0 || (n.y === 0 && n.x < 0)) n.negate(); return n.multiplyScalar(0.5).setZ(0.4); };
const nameLabels = (P, names) => P.map((p, i) => mark(names ? names[i] : String(i), p.clone().setZ(0.5), 'val'));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: Königsberg ----------
  {
    const ox = ST.open, P = [V(ox - 2, 9, 0), V(ox - 2, 1, 0), V(ox - 4.5, 5, 0), V(ox + 5, 5, 0)];
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Quadro");
    const bg = asm('bridges', root, { title: "As sete pontes", sub: "uma aresta para cada ponte" });
    const seen = {}, es = M.BRIDGES.map(([a, b], k) => { const key = `${a}-${b}`, i = (seen[key] = (seen[key] ?? -1) + 1), tw = M.BRIDGES.filter(([x, y]) => `${x}-${y}` === key).length; return arc(bg, P[a], P[b], tw > 1 ? (i ? 1.2 : -1.2) : 0.001, `Ponte ${k + 1}`); });
    const lg = asm('land', root, { title: "As quatro porções de terra", sub: "um vértice para cada: as margens norte e sul, a ilha e o leste" });
    const vs = P.map((p, i) => vertex(lg, p, { r: 0.75, name: M.LAND[i] }));
    let st = M.reveal(0, 'open', M.BRIDGES.length);
    const deg = () => M.degrees(4, M.BRIDGES.slice(0, st.k));
    labels.push(...P.map((p, i) => mark(M.LAND[i], p.clone().add(V(0, i === 1 ? -1.25 : 1.25, 0.3)), 'mark')),
      ...P.map((p, i) => live(() => p.clone().setZ(0.6), () => String(deg()[i]), 'val')),
      live(() => (st.k === M.BRIDGES.length ? V(ox + 4, 1.0, 0.3) : null), () => `${M.KODD} vértices ímpares: nenhum percurso atravessa cada ponte uma vez`, "vec red"));
    ups.push(s => {
      st = M.reveal(M.T(s, 'open'), 'open', M.BRIDGES.length, 0.04, 0.7);
      es.forEach((m, k) => paint(m, k < st.k ? 'blue' : 'ink'));
      vs.forEach((m, i) => paint(m, st.k === M.BRIDGES.length && M.KDEG[i] % 2 ? 'red' : 'paper'));
    });
  }

  // ---------- 6.1 degrees and the handshake lemma ----------
  {
    const ox = ST.degree, R = 3.8, c = V(ox - 2.5, 5, 0), P = Array.from({ length: M.HN }, (_, i) => V(c.x + R * Math.sin(i * Math.PI / 3), c.y + R * Math.cos(i * Math.PI / 3), 0));
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Quadro");
    const eg = asm('hEdges', root, { title: "As arestas", sub: "cada uma soma 1 ao grau de suas duas pontas" });
    const es = M.HE.map(([a, b]) => edge(eg, P[a], P[b], { name: `Aresta ${a}–${b}` }));
    const vg = asm('hVerts', root, { title: "Os vértices", sub: "marcados com seus graus" });
    const vs = P.map((p, i) => vertex(vg, p, { r: 0.6, name: `Vértice ${i}` }));
    let st = M.reveal(0, 'degree', M.HE.length);
    labels.push(...P.map((p, i) => live(() => p.clone().setZ(0.6), () => String(M.degAfter(st.k)[i]), 'val')),
      live(() => V(ox + 5.8, 7.0, 0.3), () => `os graus somam ${M.degAfter(st.k).reduce((a, b) => a + b, 0)}`, 'vec'),
      live(() => V(ox + 5.8, 5.6, 0.3), () => `2 × ${st.k} arestas = ${2 * st.k}`, "vec blue"),
      live(() => (st.k === M.HE.length ? V(ox + 5.8, 3.4, 0.3) : null), () => `${M.HDEG.filter(d => d % 2).length} vértices ímpares: uma quantidade par`, "vec red"));
    ups.push(s => {
      st = M.reveal(M.T(s, 'degree'), 'degree', M.HE.length);
      es.forEach((m, k) => { m.visible = k < st.k; paint(m, k === st.k - 1 ? 'red' : 'blue'); });
      vs.forEach((m, i) => paint(m, st.k === M.HE.length && M.HDEG[i] % 2 ? 'red' : 'paper'));
    });
  }

  // ---------- 6.2 an Euler path through the house ----------
  {
    const ox = ST.euler, P = [V(ox - 3.5, 1.4, 0), V(ox + 3.5, 1.4, 0), V(ox + 3.5, 6.6, 0), V(ox - 3.5, 6.6, 0), V(ox, 10, 0)];
    sheet(root, [ox, 5.5, -0.2], 20, 11, "Quadro");
    const eg = asm('house', root, { title: "A casa", sub: "desenhe sem tirar a caneta do papel" });
    const es = M.EE.map(([a, b]) => edge(eg, P[a], P[b], { name: `Aresta ${a}–${b}` }));
    const vg = asm('houseVerts', root, { title: "Seus vértices", sub: "dois de grau ímpar: comece em um, termine no outro" });
    const vs = P.map((p, i) => vertex(vg, p, { r: 0.55, name: `Vértice ${i}` }));
    const pen = token(eg, { pal: 'red', r: 0.3, name: "A caneta" });
    let st = M.eulerAt(0);
    labels.push(...P.map((p, i) => mark(`deg ${M.EDEG[i]}`, p.clone().add(V(i % 3 === 0 ? -1.3 : 1.3, 0, 0.3)), M.EDEG[i] % 2 ? "val em vermelho" : 'val grey')),
      live(() => V(ox + 7.2, 9.4, 0.3), () => `${st.k} de ${M.EE.length} arestas`, "vec blue"));
    const tmp = V();
    ups.push(s => {
      st = M.eulerAt(M.T(s, 'euler'));
      const done = new Set(M.WALK.slice(1, st.k + 1).map(([, k]) => k));
      es.forEach((m, k) => paint(m, done.has(k) ? 'blue' : 'ink'));
      vs.forEach((m, i) => paint(m, M.EODD.includes(i) ? 'red' : 'paper'));
      const i = Math.min(st.k, M.WALK.length - 2), a = P[M.WALK[i][0]], b = P[M.WALK[i + 1][0]];
      pen.position.copy(st.k >= M.EE.length ? P[M.WALK.at(-1)[0]] : tmp.lerpVectors(a, b, st.w)).setZ(0.6);
    });
  }

  // ---------- 6.3 trees ----------
  {
    const ox = ST.trees, P = [V(ox - 1, 9.4, 0), V(ox - 4.5, 6.4, 0), V(ox + 2.5, 6.4, 0), V(ox - 6.5, 3.2, 0), V(ox - 2.5, 3.2, 0), V(ox + 0.8, 3.2, 0), V(ox + 4.2, 3.2, 0), V(ox - 2.5, 0.4, 0)];
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Quadro");
    const tg = asm('tree', root, { title: "Uma árvore", sub: `${M.TN} vértices, ${M.TE.length} arestas, sem ciclos` });
    const es = M.TE.map(([a, b]) => edge(tg, P[a], P[b], { pal: 'blue', name: `Aresta ${a}–${b}` }));
    P.forEach((p, i) => vertex(tg, p, { r: 0.5, name: `Vértice ${i}` }));
    const xg = asm('extra', root, { title: "Uma aresta a mais", sub: "fecha um ciclo: deixa de ser uma árvore" });
    const ex = edge(xg, P[M.EXTRA[0]], P[M.EXTRA[1]], { pal: 'red', r: 0.07, name: "Aresta extra" }); ex.userData.home = null;
    let st = M.treesAt(0);
    labels.push(live(() => V(ox + 6.5, 9.0, 0.3), () => `${M.TN} vértices, ${st.k} arestas`, "vec blue"),
      live(() => (st.extra > 0.5 ? V(ox - 4.5, 1.6, 0.3) : null), () => "ciclo 3 – 1 – 4 – 3", "vec red"),
      mark('root', P[0].clone().add(V(1.2, 0.3, 0.3)), 'mark'), mark('leaves', P[6].clone().add(V(1.5, -0.1, 0.3)), 'mark'));
    ups.push(s => { st = M.treesAt(M.T(s, 'trees')); es.forEach((m, k) => { m.visible = k < st.k; }); ex.visible = st.extra > 0.02; });
  }

  // one weighted graph, drawn twice: Kruskal's tree (6.4) and Dijkstra's distances (6.5)
  const weighted = (key, ox, title, sub) => {
    const P = [V(ox - 7, 5, 0), V(ox - 3, 9, 0), V(ox - 3, 1.4, 0), V(ox + 3, 9, 0), V(ox + 2, 2.6, 0), V(ox + 7, 5.6, 0)];
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Quadro");
    const g = asm(key, root, { title, sub });
    const es = M.WE.map(([a, b]) => edge(g, P[a], P[b], { r: 0.07, name: `${M.WN[a]}–${M.WN[b]}` }));
    const vs = P.map((p, i) => vertex(g, p, { r: 0.6, name: M.WN[i] }));
    labels.push(...nameLabels(P, M.WN), ...M.WE.map(([a, b, w]) => mark(String(w), P[a].clone().lerp(P[b], 0.5).add(side(P[a], P[b])), 'val grey')));
    return { P, es, vs };
  };

  // ---------- 6.4 Kruskal ----------
  {
    const ox = ST.mst, { es } = weighted('mstGraph', ox, "Um grafo ponderado", "Kruskal: as arestas mais baratas primeiro, descartando as que fecham um ciclo");
    let st = M.mstAt(0);
    labels.push(live(() => V(ox, 10.4, 0.3), () => { const cur = M.KRUSKAL[Math.min(st.k, M.KRUSKAL.length) - 1]; if (!cur) return "ordene as arestas por peso"; const [a, b, w] = M.WE[cur[0]]; return `${M.WN[a]}–${M.WN[b]} (${w}): ${cur[1] ? "pegar" : "descartar: fecha um ciclo"}`; }, "vec red"),
      live(() => V(ox + 6, 0.4, 0.3), () => `peso da árvore ${M.KRUSKAL.slice(0, st.k).filter(([, ok]) => ok).reduce((s, [k]) => s + M.WE[k][2], 0)}`, "vec blue"));
    ups.push(s => {
      st = M.mstAt(M.T(s, 'mst'));
      const state = new Map(M.KRUSKAL.slice(0, st.k).map(([k, ok], i) => [k, ok ? (i === st.k - 1 ? 'new' : 'tree') : (i === st.k - 1 ? 'reject' : 'skip')]));
      es.forEach((m, k) => { const v = state.get(k); paint(m, v === 'tree' || v === 'new' ? 'blue' : v === 'reject' ? 'red' : 'base'); m.scale.x = m.scale.z = v === 'tree' || v === 'new' ? 1.5 : 1; });
    });
  }

  // ---------- 6.5 Dijkstra ----------
  {
    const ox = ST.dijkstra, { P, es, vs } = weighted('dijGraph', ox, "O mesmo grafo", "Dijkstra a partir de A: fixe o vértice não fixado mais próximo e repita");
    const DOFF = [V(-1.0, 0, 0.3), V(-1.0, 0.3, 0.3), V(0, -1.1, 0.3), V(0, 1.15, 0.3), V(0.3, -1.1, 0.3), V(1.0, 0, 0.3)];   // A to F: each distance where no edge leaves its vertex
    let st = M.dijkAt(0);
    labels.push(...P.map((p, i) => live(() => (M.DIJK.order.indexOf(i) < st.k ? p.clone().add(DOFF[i]) : null), () => `${M.DIJK.dist[i]}`, 'val blue')),
      live(() => V(ox, 11.4, 0.3), () => { const v = M.DIJK.order[Math.min(st.k, M.WN.length) - 1]; return v === undefined ? "comece em A, distância 0" : `fixado ${M.WN[v]} à distância ${M.DIJK.dist[v]}: ${M.pathTo(v).map(j => M.WN[j]).join(' → ')}`; }, "vec red"));
    ups.push(s => {
      st = M.dijkAt(M.T(s, 'dijkstra'));
      const settled = M.DIJK.order.slice(0, st.k), last = settled.at(-1);
      vs.forEach((m, i) => paint(m, i === last ? 'red' : settled.includes(i) ? 'blue' : 'paper'));
      es.forEach((m, k) => { const on = settled.some(v => M.DIJK.via[v] === k); paint(m, on ? 'blue' : 'base'); m.scale.x = m.scale.z = on ? 1.5 : 1; });
    });
  }

  // ---------- 6.6 coloring the wheel ----------
  {
    const ox = ST.color, c = V(ox - 2.5, 5, 0), R = 4, P = [...Array.from({ length: 5 }, (_, i) => V(c.x + R * Math.sin(i * 2 * Math.PI / 5), c.y + R * Math.cos(i * 2 * Math.PI / 5), 0)), c.clone()];
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Quadro");
    const wg = asm('wheel', root, { title: "Uma roda", sub: "uma borda em ciclo de 5 vértices e um centro ligado a todos os vértices da borda" });
    M.CE.forEach(([a, b]) => edge(wg, P[a], P[b], { name: `Aresta ${a}–${b}` }));
    const cg = asm('colors', root, { title: "Uma coloração própria", sub: "vizinhos nunca compartilham uma cor" });
    const vs = P.map((p, i) => { const m = vertex(cg, p, { r: 0.65, name: i === 5 ? "Cubo" : `Vértice da borda ${i}` }); m.userData.home = null; return m; });
    let st = M.colorAt(0);
    labels.push(live(() => V(ox + 6, 8.6, 0.3), () => `${Math.max(0, ...M.GREEDY.slice(0, st.k)) + (st.k ? 1 : 0)} cores até agora`, 'vec'),
      live(() => (st.k === M.CN ? V(ox + 6, 6.8, 0.3) : null), () => "a borda ímpar precisa de 3; o centro, de uma 4ª", "vec red"),
      mark(`V − E + F = ${M.CV} − ${M.CEN} + ${M.CF} = ${M.CV - M.CEN + M.CF}`, V(ox + 6, 2.0, 0.3), "vec blue"));
    ups.push(s => { st = M.colorAt(M.T(s, 'color')); vs.forEach((m, i) => paint(m, i < st.k ? M.COLOR_PALS[M.GREEDY[i]] : 'paper')); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
