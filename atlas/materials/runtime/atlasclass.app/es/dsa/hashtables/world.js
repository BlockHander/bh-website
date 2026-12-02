// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A hash table is a row
// of paper buckets with their indices; under chaining each bucket's chain hangs below it, node by node, joined by next
// arrows; under open addressing keys sit in the slots themselves. Costs and the birthday problem are on graph paper.
// Color code: red is the key being hashed, placed or probed (and the curve for linear probing); blue the second quantity
// (the key searched for, a key just placed, chaining's curves). Dark is a slot passed over or a tombstone.
import { stager } from '../algo.js';
import { graphBoard, curve, dot, rod, setRod, putAt, V } from '../kit.js';
import * as M from './model.js';

export const ST = { cover: 0, string: 40, chain: 80, probe: 120, tomb: 160, resize: 200, cost: 240, bday: 280 };
export const ORDER = Object.keys(ST);
const keyName = (id, t) => `Llave ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);

  W.stage('cover', [ST.cover - 3, 2.4], {
    hvTable: { title: "Una tabla hash con encadenamiento", sub: `${M.CH_M} cubetas, h(k) = k mod ${M.CH_M}` },
  }, { main: 'hvTable', tileName: keyName, edgeName: () => "Un eslabón de la cadena", rows: [{ n: M.CH_M, c0: 0, r: 0, name: "tabla", asm: 'hvTable' }] });

  W.stage('string', [ST.string - 4.6, 2.0], {
    shChars: { title: `La cadena de texto "${M.STR}"`, sub: "cada carácter un número: su código" },
    shH: { title: "El hash acumulado h", sub: "h = 31·h + ord(ch), luego mod m" },
    shTable: { title: "Las cubetas", sub: `m = ${M.STR_M}` },
  }, { main: 'shChars', group: id => id === 'h' ? 'shH' : 'shChars', tileName: (id, t) => id === 'h' ? "El hash h" : `Carácter ${t.v}`,
    rows: [{ n: M.STR_M, c0: 0, r: M.SH_ROW, name: "tabla", asm: 'shTable' }],
    code: [{ k: 'm', lines: M.HASH, c: 0, r: M.SH_ROW + 1.6 }] });

  W.stage('chain', [ST.chain - 4.4, 2.4], {
    chTable: { title: "Búsqueda en una cadena", sub: "aplicar hash a la cubeta y luego recorrer su cadena" },
    chQ: { title: "La llave buscada", sub: M.CH_FIND.join(', then ') },
  }, { main: 'chTable', group: id => id === 'q' ? 'chQ' : 'chTable', tileName: keyName, edgeName: () => "Un eslabón de la cadena", rows: [{ n: M.CH_M, c0: 0, r: 0, name: "tabla", asm: 'chTable' }],
    code: [{ k: 'm', lines: M.SEARCH, c: -0.4, r: 5.6 }] });

  W.stage('probe', [ST.probe - 5, 1.0], {
    lpTable: { title: "Direccionamiento abierto, sondeo lineal", sub: `m = ${M.LP_M}: una llave que colisiona toma la siguiente casilla libre` },
  }, { main: 'lpTable', tileName: keyName, rows: [{ n: M.LP_M, c0: 0, r: 0, name: "tabla", asm: 'lpTable' }],
    code: [{ k: 'm', lines: M.PROBE, c: 0, r: 2.6 }] });

  W.stage('tomb', [ST.tomb - 5.4, 0.6], {
    tbTable: { title: "Eliminación con direccionamiento abierto", sub: `${M.DEL_KEY} deja una lápida` },
    tbQ: { title: "La llave buscada", sub: `${M.DEL_FIND}, cuyo camino de sondeo pasaba por la casilla de ${M.DEL_KEY}` },
  }, { main: 'tbTable', group: id => id === 'q' ? 'tbQ' : 'tbTable', tileName: keyName, rows: [{ n: M.LP_M, c0: 0, r: 0, name: "tabla", asm: 'tbTable' }] });

  W.stage('resize', [ST.resize - 3.6, 3.2], {
    rsOld: { title: `La tabla con m = ${M.RS_M}`, sub: `llena al pasar α = ${M.RS_MAX}` },
    rsNew: { title: `La tabla con m = ${M.RS.m}`, sub: "cada llave con nuevo hash: k mod 8, no k mod 4" },
  }, { main: 'rsOld', tileName: keyName, rows: [{ n: M.RS_M, c0: 0, r: 0, name: "m = 4", asm: 'rsOld' }, { k: 'b', n: M.RS.m, c0: 0, r: M.RS_ROW2, name: "m = 8", asm: 'rsNew' }] });

  // ---------- 3.6 probes against α ----------
  {
    const S = W.scene('cost', {
      cbBoard: { title: "Sondeos esperados contra el factor de carga α", sub: "encadenamiento (azul) y sondeo lineal (rojo)" },
      cbA: { title: "El factor de carga α", sub: "n llaves / m casillas" },
    });
    const B = graphBoard(S.ASM.cbBoard, { at: [ST.cost - 4.5, -4, 0], x: [0, 1], y: [0, 10], unit: [9, 0.8], grid: [0.1, 1], ticks: [0.25, 2] });
    const hue = { cu: 'blue', cs: 'blue', lu: 'red', ls: 'red' };
    M.COST.forEach(C => curve(B, S.ASM.cbBoard, C.f, 0, 0.98, { pal: hue[C.k], name: C.name, r: C.k[1] === 'u' ? 0.045 : 0.03 }));
    const dots = M.COST.map(C => { const d = dot(S.ASM.cbA, { r: 0.11, pal: hue[C.k], name: C.name }); d.userData.home = null; return d; });
    const line = rod(S.ASM.cbA, { r: 0.02, pal: 'dark', tone: 'lo', name: "El α actual" });
    const tag = (C, a) => () => B.P(a, Math.min(C.f(a), 10)).add(V(0.25, 0.2, 0.1));
    S.show([...B.tickLabels({ xName: 'α', yName: 'probes' }), { cls: 'mark', html: "sondeo lineal, fallo", at: () => B.P(0.82, 9.6).add(V(-3.4, 0, 0.1)) }, { cls: 'mark', html: "sondeo lineal, acierto", at: tag(M.COST[3], 0.9) },
      { cls: 'mark', html: "encadenamiento, fallo", at: tag(M.COST[0], 0.98) }, { cls: 'mark', html: "encadenamiento, acierto", at: () => B.P(0.98, M.COST[1].f(0.98)).add(V(0.25, -0.3, 0.1)) }]);
    S.up(s => { const a = M.costAlpha(s); M.COST.forEach((C, i) => { const y = C.f(a); dots[i].visible = y <= 10; putAt(B, dots[i], a, Math.min(y, 10)); }); setRod(line, B.P(a, 0, 0.02), B.P(a, 10, 0.02)); });
  }

  // ---------- 3.7 the birthday problem ----------
  {
    const S = W.scene('bday', {
      bdBoard: { title: "La probabilidad de al menos una colisión", sub: `n llaves con hash en ${M.BDAY_M} cubetas` },
      bdN: { title: "n llaves", sub: "de 1 a 60" },
    });
    const B = graphBoard(S.ASM.bdBoard, { at: [ST.bday - 4.5, -3.5, 0], x: [0, 60], y: [0, 1], unit: [0.15, 7], grid: [5, 0.1], ticks: [10, 0.25] });
    curve(B, S.ASM.bdBoard, n => 1 - M.pNoCollision(Math.round(n)), 0, 60, { pal: 'red', name: 'P(collision)', n: 60, r: 0.045 });   // sampled at whole n
    const half = rod(S.ASM.bdBoard, { r: 0.02, pal: 'blue', tone: 'mid', name: "un medio" }); setRod(half, B.P(0, 0.5, 0.02), B.P(60, 0.5, 0.02));
    const at23 = rod(S.ASM.bdBoard, { r: 0.02, pal: 'blue', tone: 'mid', name: `n = ${M.BDAY_HALF}` }); setRod(at23, B.P(M.BDAY_HALF, 0, 0.02), B.P(M.BDAY_HALF, 1, 0.02));
    const d = dot(S.ASM.bdN, { r: 0.13, pal: 'red', name: "P(colisión) con este n" }); d.userData.home = null;
    S.show([...B.tickLabels({ xName: 'n', yName: 'P' }), { cls: 'mark', html: `n = ${M.BDAY_HALF}`, at: () => B.P(M.BDAY_HALF, 1).add(V(0, 0.3, 0.1)) }]);
    S.up(s => { const n = Math.round(M.bdayN(s)); putAt(B, d, n, 1 - M.pNoCollision(n)); });
  }

  return W.done();
}
