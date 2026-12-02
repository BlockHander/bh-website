// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Each scene stands on
// an upright board: a universe of twelve numbered tiles sorted into two overlapping sets (translucent discs), the
// arrows of four functions between two columns of dots, Cantor's list of binary sequences with its diagonal, twelve
// numbers dropped into their classes mod 3, and the Hasse diagram of the divisors of 12.
// Color code: blue is a set or a structure (set A, an arrow, a class, an edge of the order); red is what the page
// asks about (set B and the members of the operation shown, a codomain element missed or hit twice, the diagonal,
// the chain being climbed).
import * as THREE from 'three';
import { V, mark, live, sheet, tile, disc, vertex, edge, rod, setRod, paint, token } from '../dm.js';
import * as M from './model.js';

export const ST = { open: 0, ops: 40, funcs: 80, diag: 120, equiv: 160, poset: 200 };

// where each element of U sits in the Venn diagram of A (left) and B (right), centred at (cx, cy)
const vennSpot = (cx, cy) => {
  const slots = { A: [[-3.6, 1.3], [-4.1, -0.4], [-3.4, -1.9], [-2.4, 2.4]], both: [[0, 0.9], [0, -0.9]], B: [[3.6, 0.9], [3.6, -0.9]], none: [[-7.6, 3.6], [7.6, 3.6], [-7.6, -3.6], [7.6, -3.6]] };
  const used = { A: 0, both: 0, B: 0, none: 0 };
  return Object.fromEntries(M.U.map(x => { const r = M.region(x), [dx, dy] = slots[r][used[r]++]; return [x, V(cx + dx, cy + dy, 0)]; }));
};
const venn = (asm, root, ox, key, title) => {
  sheet(root, [ox, 5, -0.2], 20, 10.5, "Universo U");
  const ag = asm(key + 'A', root, { title: "Conjunto A", sub: "múltiplos de 2 en U" }), bg = asm(key + 'B', root, { title: "Conjunto B", sub: "múltiplos de 3 en U" });
  disc(ag, [ox - 2.3, 5, 0], 3.6, { pal: 'blue', opacity: 0.22, name: "Conjunto A" });
  disc(bg, [ox + 2.3, 5, 0.06], 3.6, { pal: 'red', opacity: 0.18, name: "Conjunto B" });
  return { spot: vennSpot(ox, 5), title };
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the elements of U sorted into A and B ----------
  {
    const ox = ST.open, { spot } = venn(asm, root, ox, 'open');
    const eg = asm('elements', root, { title: "Los elementos de U", sub: "del 1 al 12, cada uno colocado según de qué es múltiplo" });
    const ts = M.U.map(x => { const m = tile(eg, [0, 0, 0], 0.9, 0.9, { name: `Elemento ${x}`, d: 0.2 }); m.userData.home = null; return m; });
    const start = x => V(ox - 8.5 + (x - 1) * 1.55, 11.6, 0);
    let st = M.openAt(0);
    labels.push(mark('A', V(ox - 5.4, 8.6, 0.3), "vec blue"), mark('B', V(ox + 5.4, 8.6, 0.3), "vec red"), mark('U', V(ox - 9.3, 9.8, 0.3), 'vec'),
      ...M.U.map((x, i) => live(() => (i < st.k + 1 && st.fade > 0.05 ? ts[i].position.clone().setZ(0.5) : null), () => String(x), 'val')));
    ups.push(s => {
      st = M.openAt(M.T(s, 'open'));
      ts.forEach((m, i) => { const x = M.U[i], g = i < st.k ? 1 : i === st.k ? st.w : 0; m.position.lerpVectors(start(x), spot[x], g).setZ(0.25); m.visible = i <= st.k && st.fade > 0.05; });
    });
  }

  // ---------- 3.1 set operations: union, intersection, difference, complement ----------
  {
    const ox = ST.ops, { spot } = venn(asm, root, ox, 'ops');
    const eg = asm('result', root, { title: "El resultado de la operación", sub: "sus miembros elevados e iluminados" });
    const ts = M.U.map(x => tile(eg, [spot[x].x, spot[x].y, 0.2], 0.9, 0.9, { name: `Elemento ${x}`, d: 0.2 }));
    ts.forEach(m => (m.userData.home = null));
    let k = 0;
    labels.push(mark('A', V(ox - 5.4, 8.6, 0.3), "vec blue"), mark('B', V(ox + 5.4, 8.6, 0.3), "vec red"),
      ...M.U.map((x, i) => mark(String(x), () => ts[i].position.clone().setZ(0.6), 'val')),
      live(() => V(ox, 0.6, 0.3), () => `${M.OPS[k][0]} = {${M.members(M.OPS[k][2]).join(', ')}}`, "vec red"));
    ups.push(s => {
      k = M.opsAt(M.T(s, 'ops')).k;
      M.U.forEach((x, i) => { const on = M.OPS[k][2](x); paint(ts[i], on ? 'red' : 'base'); ts[i].position.set(spot[x].x, spot[x].y, on ? 0.45 : 0.2); });
    });
  }

  // ---------- 3.2 functions: arrows from a domain to a codomain ----------
  {
    const ox = ST.funcs, XL = ox - 4.5, XR = ox + 4.5, y = i => 8.2 - i * 2;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const dg = asm('domain', root, { title: "El dominio", sub: "cada elemento tiene exactamente una flecha de salida" });
    const cg = asm('codomain', root, { title: "El contradominio", sub: "recibe una flecha, más de una, o ninguna" });
    const L = [0, 1, 2, 3].map(i => { const m = vertex(dg, V(XL, y(i), 0), { name: "Elemento del dominio" }); m.userData.home = null; return m; });
    const R = [0, 1, 2, 3].map(i => { const m = vertex(cg, V(XR, y(i), 0), { name: "Elemento del contradominio" }); m.userData.home = null; return m; });
    const ag = asm('arrows', root, { title: "La función", sub: "una flecha desde cada elemento del dominio" });
    const arr = [0, 1, 2, 3].map(() => rod(ag, { r: 0.07, pal: 'blue', tone: 'hi', name: 'Arrow' }));
    const heads = [0, 1, 2, 3].map(() => { const m = token(ag, { pal: 'blue', r: 0.2, name: "Punta de flecha" }); return m; });
    let st = M.funcsAt(0);
    const F = () => M.FUNCS[st.k];
    labels.push(...[0, 1, 2, 3].map(i => live(() => (i < F()[1].length ? V(XL - 1.0, y(i), 0.3) : null), () => String(F()[1][i]), 'val')),
      ...[0, 1, 2, 3].map(i => live(() => (i < F()[2].length ? V(XR + 1.0, y(i), 0.3) : null), () => F()[2][i], 'val')),
      live(() => V(ox, 10.0, 0.3), () => F()[0], 'vec'),
      live(() => V(ox, 0.4, 0.3), () => `inyectiva: ${M.injective(F()) ? 'yes' : 'no'}   suprayectiva: ${M.surjective(F()) ? 'yes' : 'no'}`, 'val'));
    const tmp = V();
    ups.push(s => {
      st = M.funcsAt(M.T(s, 'funcs'));
      const [, X, Y, f] = F(), hits = Y.map(b => X.filter(x => f[x] === b).length);
      L.forEach((m, i) => { m.visible = i < X.length; });
      R.forEach((m, i) => { m.visible = i < Y.length; paint(m, i >= Y.length ? 'paper' : hits[i] === 1 ? 'paper' : 'red'); });
      arr.forEach((r, i) => {
        const on = i < X.length; r.visible = heads[i].visible = on; if (!on) return;
        const a = V(XL + 0.5, y(i), 0.25), b = V(XR - 0.5, y(Y.indexOf(f[X[i]])), 0.25), e = tmp.lerpVectors(a, b, st.grow).clone();
        setRod(r, a, e); heads[i].position.copy(e);
      });
    });
  }

  // ---------- 3.3 Cantor's diagonal ----------
  {
    const ox = ST.diag, n = M.LIST.length, c = 1.1, X0 = ox - (n - 1) * c / 2, Y0 = 9.2;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const lg = asm('list', root, { title: "Una lista de sucesiones binarias infinitas", sub: "supuestamente contiene todas" });
    const cells = M.LIST.map((r, i) => [...r].map((d, j) => { const m = tile(lg, [X0 + j * c, Y0 - i * c, 0], c * 0.86, c * 0.86, { name: `Sucesión ${i + 1}, dígito ${j + 1}`, d: 0.12 }); m.userData.home = null; return m; }));
    const fg = asm('flipped', root, { title: "La diagonal, con cada dígito invertido", sub: "difiere de la sucesión i en el dígito i" });
    const fl = [...M.FLIP].map((d, j) => tile(fg, [X0 + j * c, Y0 - n * c - 0.8, 0], c * 0.86, c * 0.86, { pal: 'blue', name: `Dígito invertido ${j + 1}`, d: 0.2 }));
    fl.forEach(m => (m.userData.home = null));
    let st = M.diagAt(0);
    labels.push(...M.LIST.flatMap((r, i) => [mark(`s${i + 1}`, V(X0 - 1.2, Y0 - i * c, 0.3), 'val grey'), ...[...r].map((d, j) => mark(d, cells[i][j].position.clone().setZ(0.4), 'val'))]),
      ...M.LIST.map((_, i) => mark('…', V(X0 + n * c - 0.2, Y0 - i * c, 0.3), 'val grey')),
      ...[...M.FLIP].map((d, j) => live(() => (st.flip ? fl[j].position.clone().setZ(0.5) : null), () => d, 'val')),
      live(() => (st.flip ? V(ox + 6.2, Y0 - n * c - 0.8, 0.3) : null), () => "en ninguna fila de la lista", "vec blue"));
    ups.push(s => {
      st = M.diagAt(M.T(s, 'diag'));
      cells.forEach((row, i) => row.forEach((m, j) => paint(m, i === j && i < st.k ? 'red' : 'paper')));
      fl.forEach(m => { m.visible = st.flip; });
    });
  }

  // ---------- 3.4 equivalence classes mod 3 ----------
  {
    const ox = ST.equiv, bx = r => ox - 6 + r * 6;
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const cg = asm('classes', root, { title: "Las clases de equivalencia", sub: "a ~ b cuando a − b es múltiplo de 3" });
    M.CLASSES.forEach((_, r) => tile(cg, [bx(r), 3.6, 0], 5.2, 5.4, { pal: 'base', name: `Clase [${r}]`, d: 0.08 }));
    const ng = asm('numbers', root, { title: "Los números del 0 al 11", sub: "cada uno cae en exactamente una clase" });
    const ts = M.EQ_SET.map(x => { const m = tile(ng, [0, 0, 0], 1.0, 0.9, { pal: 'blue', name: `${x}`, d: 0.2 }); m.userData.home = null; return m; });
    const home = x => { const r = x % M.MOD, i = Math.floor(x / M.MOD); return V(bx(r) - 1.25 + (i % 2) * 2.5, 5.0 - Math.floor(i / 2) * 1.6 - 0.6, 0.25); };
    const start = x => V(ox - 8.4 + x * 1.53, 10.0, 0.25);
    let st = M.equivAt(0);
    labels.push(...M.CLASSES.map((cl, r) => mark(`[${r}] = {${cl.join(', ')}, …}`, V(bx(r), 0.3, 0.3), 'val')),
      ...M.EQ_SET.map((x, i) => live(() => (ts[i].visible ? ts[i].position.clone().setZ(0.6) : null), () => String(x), 'val')));
    ups.push(s => {
      st = M.equivAt(M.T(s, 'equiv'));
      ts.forEach((m, i) => { const x = M.EQ_SET[i], g = i < st.k ? 1 : i === st.k ? st.w : 0; m.position.lerpVectors(start(x), home(x), g); m.visible = st.fade > 0.05; paint(m, i === st.k ? 'red' : 'blue'); });
    });
  }

  // ---------- 3.5 the Hasse diagram of the divisors of 12 ----------
  {
    const ox = ST.poset, P = { 1: V(ox, 1.4, 0), 2: V(ox - 3, 4.2, 0), 3: V(ox + 3, 4.2, 0), 4: V(ox - 3, 7.0, 0), 6: V(ox + 3, 7.0, 0), 12: V(ox, 9.8, 0) };
    // 4 and 6 sit above 2 and 3; 4 lies over 2 only, 6 over both
    sheet(root, [ox, 5, -0.2], 20, 10.5, "Tablero");
    const hg = asm('hasse', root, { title: "Divisores de 12 con «divide a»", sub: "una arista sube de a a b cuando a divide a b, sin nada en medio" });
    const es = M.COVERS.map(([a, b]) => [a, b, edge(hg, P[a], P[b], { pal: 'blue', name: `${a} divide a ${b}` })]);
    const vs = Object.fromEntries(M.DIVS.map(d => [d, vertex(hg, P[d], { r: 0.55, name: String(d) })]));
    const cg = asm('chain', root, { title: "Una cadena", sub: "cada dos elementos son comparables" });
    const ptr = token(cg, { pal: 'red', r: 0.3, name: "Recorrer una cadena" });
    let st = M.posetAt(0);
    labels.push(...M.DIVS.map(d => mark(String(d), P[d].clone().setZ(0.5), 'val')),
      live(() => V(ox + 6.4, 1.4, 0.3), () => `chain ${M.CHAINS[st.c].slice(0, st.k + 1).join(' | ')}`, "vec red"),
      mark("2 y 3: no comparables", V(ox - 6.6, 4.2, 0.3), 'mark'));
    ups.push(s => {
      st = M.posetAt(M.T(s, 'poset'));
      const ch = M.CHAINS[st.c];
      M.DIVS.forEach(d => paint(vs[d], ch.slice(0, st.k + 1).includes(d) ? 'red' : 'paper'));
      es.forEach(([a, b, m]) => { const on = ch.indexOf(b) === ch.indexOf(a) + 1 && ch.indexOf(a) >= 0 && ch.indexOf(b) <= st.k; paint(m, on ? 'red' : 'blue'); });
      ptr.position.copy(P[ch[st.k]]).add(V(0.85, 0.5, 0.4)); ptr.visible = st.fade > 0.05;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
