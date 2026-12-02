// The figure: one scene per idea, spread along +x, the camera flying between them page by page. An array is a row of
// paper slots holding value tiles; a linked list is a row of node tiles, each with an ink arrow (its next pointer) to
// the one after, ending at a pale None. Stacks grow upward; a ring buffer is a row of slots its head and tail wrap around.
// Color code: red is the step's subject (the node being placed or removed, the element shifted, the pointer changed,
// the bracket read); blue the second quantity (head, prev, the stack's contents, the element just enqueued).
// Dark is what a walk has passed or what is being discarded. Every film loops on its run (model.js).
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, array: 40, walk: 80, del: 120, stack: 160, ring: 200, choose: 240 };
export const ORDER = Object.keys(ST);
const nodeName = (id, t) => t.v === 'None' ? "None: el final de la lista" : `Nodo que contiene ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);

  W.stage('cover', [ST.cover - 5, 0.6], {
    cvList: { title: "Una lista simplemente ligada", sub: "cada nodo contiene un valor y un apuntador al siguiente" },
    cvNew: { title: "El nodo nuevo", sub: `${M.COVER_NEW}, insertado después de ${M.COVER_VALS[M.COVER_AFTER]}` },
  }, { main: 'cvList', group: id => id === 'new' ? 'cvNew' : 'cvList', tileName: nodeName, edgeName: () => "Un apuntador next",
    code: [{ k: 'm', lines: M.SPLICE, c: 0, r: 3.6 }] });

  {
    const S = W.stage('array', [ST.array - 4, 1.0], {
      arBlock: { title: "Un arreglo", sub: `un bloque: capacidad ${M.ARR_CAP}, tamaño ${M.ARR.length}` },
      arNew: { title: "El valor insertado", sub: `${M.ARR_V}, en el índice ${M.ARR_AT}` },
    }, { main: 'arBlock', group: id => id === 'x' ? 'arNew' : 'arBlock', rows: [{ n: M.ARR_CAP, c0: 0, r: 0, name: 'a', asm: 'arBlock' }],
      code: [{ k: 'm', lines: M.INSERT, c: -0.6, r: 3.0 }] });
    S.show(Array.from({ length: M.ARR_CAP }, (_, i) => ({ cls: 'tick', html: String(M.addr(i)), at: () => S.W(i + 0.3, -0.95, 0.1) })));
  }

  W.stage('walk', [ST.walk - 6, 0.6], {
    wkList: { title: "Una lista simplemente ligada", sub: "se llega solo a través de head, un next a la vez" },
    wkNew: { title: "Un nodo puesto al frente", sub: "O(1): head se mueve, nada más" },
  }, { main: 'wkList', group: id => id === 'p' ? 'wkNew' : 'wkList', tileName: nodeName, edgeName: () => "Un apuntador next",
    code: [{ k: 'm', lines: M.FIND, c: 0, r: 2.6 }, { k: 'p', lines: M.PUSH_FRONT, c: 7.5, r: 2.6 }] });

  W.stage('del', [ST.del - 4, 0.6], {
    dlList: { title: "Eliminar de una lista ligada", sub: `el nodo que contiene ${M.DEL_V} se salta` },
  }, { main: 'dlList', tileName: nodeName, edgeName: () => "Un apuntador next",
    code: [{ k: 'm', lines: M.REMOVE, c: 0, r: 2.8 }] });

  W.stage('stack', [ST.stack - 6, 1.6], {
    skStr: { title: "La cuerda", sub: `"${M.BRACKETS}", leída de izquierda a derecha` },
    skStack: { title: "La chimenea", sub: "el último en entrar es el primero en salir: las aperturas esperan aquí a su cierre" },
  }, { main: 'skStr', group: id => id[0] === 'k' ? 'skStack' : 'skStr', ptrAsm: 'skStack', tileName: (id, t) => id[0] === 'k' ? `Se metió ${t.v}` : `Carácter ${t.v}`,
    rows: [{ n: M.BRACKETS.length, c0: 0, r: 0, name: 's', asm: 'skStr' }],
    code: [{ k: 'm', lines: M.MATCH, c: -0.6, r: 4.0 }] });

  W.stage('ring', [ST.ring - 3, 0.4], {
    rgBuf: { title: "Un búfer circular", sub: `capacidad ${M.RING_CAP}: las casillas dan la vuelta` },
  }, { main: 'rgBuf', rows: [{ n: M.RING_CAP, c0: 0, r: 0, name: "data", asm: 'rgBuf' }],
    code: [{ k: 'm', lines: M.RING, c: -1.2, r: 3.2 }] });

  W.stage('choose', [ST.choose - 4.4, 1.6], {
    chArr: { title: "Anteponer a un arreglo", sub: "cada elemento se desplaza a la derecha" },
    chList: { title: "Anteponer a una lista ligada", sub: "un nodo nuevo, un apuntador" },
  }, { main: 'chArr', group: id => id[0] === 'l' || id[0] === 'e' ? 'chList' : 'chArr', edgeAsm: () => 'chList', tileName: (id, t) => id[0] === 'l' ? `Nodo que contiene ${t.v}` : `Elemento ${t.v}`,
    rows: [{ n: M.PRE.length, c0: 0, r: 0, asm: 'chArr' }] });

  return W.done();
}
