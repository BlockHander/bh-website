// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// An array is a row of paper slots with its indices beneath; each value is a paper tile sitting in a slot, and the
// program moves the tiles: model.js runs each program in JS and records a frame after every step, and this file eases
// every tile from where it was to where it is. The line running is lit red in the listing beside it (cs.js).
// Color code: red is the thing the step is about (the element being placed, compared, assigned or removed, the line
// running, the pointer i); blue the second quantity (the sorted or checked part, a variable such as max or temp, the
// other pointer). Grey (dark) is a value no longer referenced, or the part a search has ruled out.
// Every scene loops on its film (model.js RUN), and the last frame eases back into the first, so nothing jumps.
import * as THREE from 'three';
import { part, box, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { codeLabels } from '../cs.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { cover: 0, data: 40, create: 80, trav: 120, algo: 160, file: 200, wrap: 240, alist: 280, skip: 320, insert: 360, grid: 400, order: 440, gsum: 480, linear: 520, sorts: 560, stack: 600, bsearch: 640, merge: 680 };
// the scenes in page order: a scene draws and labels only while its page is near (look.p)
export const ORDER = Object.keys(ST);

const unit = new THREE.BoxGeometry(1, 1, 1);
const TILE = 0.8, DEPTH = 0.34;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], near = {}, groups = {};   // groups: each scene's assemblies, hidden while its page is far
  const vis = key => near[key];

  // ---------- the film player: slots, tiles, pointers, references, notes and code, for one scene ----------
  // spec: o (world point of slot c 0, row r 0), ASM (the scene's assemblies), main (the default one), rows [{ k?, n, c0,
  // r, name, idx, asm }] (k: the frame's slot count), cells [{ c, r, name, asm }], code [{ k, lines, c, r }], group(id)
  function player(key, spec) {
    const { o, rows = [], cells = [], code = [], group } = spec, F = M.FILMS[key], P = 1;
    const X = c => o[0] + c * P, Y = r => o[1] - r * P;
    const W = (c, r, z = 0) => V(X(c), Y(r), z);
    let st = M.at({ c: 0 }, key);
    const show = (L) => labels.push(...L.map(l => ({ ...l, at: () => vis(key) ? l.at() : null })));
    // slot rows, their indices and names
    const trays = [];
    for (const R of rows) {
      const g = spec.ASM[R.asm];
      for (let j = 0; j < R.n; j++) {
        const m = part(g, box(0.96, 0.96, 0.14, 0.03), { pal: 'base', tone: 'lo', name: `${R.name || 'slot'} [${j}]`, pos: [X(R.c0 + j), Y(R.r), -0.24], ex: [0, 0, -0.5] });
        trays.push({ m, R, j });
        if (R.idx !== false) show([{ cls: 'val grey', html: String(j), at: () => (R.k && !(slotsNow(R.k) > j + 0.5)) ? null : W(R.c0 + j, R.r + 0.66, 0.1) }]);
      }
      if (R.name) show([{ cls: 'code', html: R.name, at: () => W(R.c0 - 0.6 - 0.14 * R.name.length / P, R.r, 0.1) }]);
    }
    // a variable: one slot with its name to the left
    for (const C of cells) {
      part(spec.ASM[C.asm], box(0.96 * (C.w || 1), 0.96, 0.14, 0.03), { pal: 'base', tone: 'lo', name: `Variable ${C.name}`, pos: [X(C.c), Y(C.r), -0.24], ex: [0, 0, -0.5] });
      if (C.name) show([{ cls: 'code', html: C.name, at: () => C.above ? W(C.c - 0.06 * C.name.length, C.r - 0.8, 0.1) : W(C.c - 0.66 * (C.w || 1) - 0.125 * C.name.length / P, C.r, 0.1) }]);
    }
    const slotsNow = k => { const a = st.prev.n[k] ?? null, b = st.cur.n[k] ?? null; return b === null && a === null ? Infinity : (a ?? b) + ((b ?? a) - (a ?? b)) * st.e; };
    // tiles: every id that appears in any frame
    const ids = [...new Set(F.flatMap(f => Object.keys(f.tiles)))];
    const tiles = ids.map(id => {
      const g = spec.ASM[group ? group(id) : spec.main];
      const m = part(g, unit, { pal: 'paper', tone: 'mid', name: spec.tileName ? spec.tileName(id) : "Elemento" }); m.userData.home = null;
      const T = { id, m, op: 0, v: '', ghost: {} };
      show([{ cls: 'val', html: '', at: () => T.op > 0.4 ? m.position.clone().setZ(m.position.z + DEPTH / 2 + 0.02) : null, text: () => String(T.v) }]);
      return T;
    });
    // pointers: an arrow up to a slot (or right, to a row), its name beneath
    const pkeys = [...new Set(F.flatMap(f => f.ptr.map(p => p.k)))];
    const ptrs = pkeys.map(k => {
      const pal = F.flatMap(f => f.ptr).find(p => p.k === k).hue;
      const a = arrow(spec.ASM[spec.ptrAsm || spec.main], pal, { r: 0.04, head: 0.22, headR: 0.11, name: "Puntero" });
      const Pt = { k, a, on: false, name: '', hue: pal, base: V() };
      show([{ cls: 'val ' + pal, html: '', at: () => Pt.on ? Pt.base.clone() : null, text: () => Pt.name }]);
      return Pt;
    });
    // references: solid arrows from a variable to what it refers to
    const rkeys = [...new Set(F.flatMap(f => (f.refs || []).map(r => r.k)))];
    const refs = rkeys.map(k => ({ k, a: arrow(spec.ASM[spec.refAsm || spec.main], 'ink', { r: 0.035, head: 0.2, headR: 0.1, name: "Referencia" }) }));
    // notes: a short label at a place in a frame
    const nkeys = [...new Set(F.flatMap(f => f.notes.map(n => n.k)))];
    const notes = nkeys.map(k => { const N = { k, n: null }; show([{ cls: F.flatMap(f => f.notes).find(n => n.k === k).cls || 'mark', html: '', at: () => N.n ? W(N.n.c, N.n.r, 0.3) : null, text: () => N.n ? N.n.html : '' }]); return N; });
    // the code beside it, the running line lit
    for (const L of code) show(codeLabels(L.lines, [X(L.c), Y(L.r), 0.05], { lh: L.lh || 0.4, now: () => st.cur.line[L.k] ?? -1 }));

    const lerp = (a, b, u) => a + (b - a) * u, tmp = V(), tmp2 = V();
    ups.push(s => {
      if (!vis(key)) return;
      st = M.at(s, key);
      const { prev: A, cur: B, e } = st;
      for (const T of tiles) {
        const a = A.tiles[T.id], b = B.tiles[T.id], m = T.m;
        let c, r, op, w, hue;
        if (a && b) {
          c = lerp(a.c, b.c, e); r = lerp(a.r, b.r, e); op = lerp(a.op ?? 1, b.op ?? 1, e); w = lerp(a.w || 1, b.w || 1, e); hue = b.hue;
          const dx = b.c - a.c, arc = Math.sin(Math.PI * e) * Math.min(1, 0.35 + 0.22 * Math.abs(dx));
          m.position.set(X(c), Y(r), 0.02);
          if (Math.abs(dx) > 1e-3 && Math.abs(b.r - a.r) < 0.5) { if (dx > 0) m.position.y += arc * 0.9; else { m.position.z += arc * 0.9; m.position.y += arc * 0.2; } }
        } else if (b) {
          const f = b.from || [b.c, b.r];
          c = lerp(f[0], b.c, e); r = lerp(f[1], b.r, e); op = (b.from ? Math.min(1, e * 4) : e) * (b.op ?? 1); w = b.w || 1; hue = b.hue;
          m.position.set(X(c), Y(r), 0.02 + (b.from ? Math.sin(Math.PI * e) * 0.6 : 0));
        } else if (a) {
          c = a.c; r = a.r - 0.4 * e; op = (1 - e) * (a.op ?? 1); w = a.w || 1; hue = a.hue;
          m.position.set(X(c), Y(r), 0.02);
        } else { m.visible = false; T.op = 0; continue; }
        T.op = op; T.v = (e < 0.5 && a ? a.v : (b || a).v);
        m.visible = op > 0.02;
        m.scale.set(TILE * w, TILE, DEPTH);
        if (op > 0.99) m.material = shadeMat(hue);
        else { const g = T.ghost[hue] || (T.ghost[hue] = shadeMat(hue, { opacity: 0.5 })); g.uniforms.uOpacity.value = op; m.material = g; }
      }
      for (const R of trays) if (R.R.k) { const n = slotsNow(R.R.k), u = Math.min(1, Math.max(0, n - R.j)); R.m.visible = u > 0.02; R.m.scale.setScalar(Math.max(u, 0.02)); }
      for (const Pt of ptrs) {
        const a = A.ptr.find(p => p.k === Pt.k), b = B.ptr.find(p => p.k === Pt.k);
        const p = b || a; Pt.on = !!b;
        if (!b) { setArrow(Pt.a, tmp.set(0, 0, 0), tmp2.set(0, 0, 0)); continue; }
        const c = a ? lerp(a.c, b.c, e) : b.c, r = a ? lerp(a.r, b.r, e) : b.r, lane = b.lane || 0;
        Pt.name = p.name;
        if (b.dir === 'right') {
          const tip = W(c - 0.4, r, 0.2), from = tip.clone().add(V(-0.75, 0, 0));
          setArrow(Pt.a, from, tip.clone().sub(from)); Pt.base.copy(from).add(V(-0.3 - 0.07 * p.name.length, 0, 0));
        } else {
          const tip = W(c, r + 0.92 + lane * 1.0, 0.2), from = tip.clone().add(V(0, -0.55, 0));
          setArrow(Pt.a, from, tip.clone().sub(from)); Pt.base.copy(from).add(V(0, -0.24, 0));
        }
      }
      for (const R of refs) {
        const a = (A.refs || []).find(x => x.k === R.k), b = (B.refs || []).find(x => x.k === R.k);
        if (!b) { setArrow(R.a, tmp.set(0, 0, 0), tmp2.set(0, 0, 0)); continue; }
        const t = a ? [lerp(a.to[0], b.to[0], e), lerp(a.to[1], b.to[1], e)] : b.to, op = a ? 1 : e;
        const from = W(b.from[0], b.from[1], 0.3), to = W(t[0], t[1], 0.3), d = to.clone().sub(from);
        // stop short of the object's edge
        d.setLength(Math.max(0.01, d.length() - 0.55) * (a ? 1 : e));
        setArrow(R.a, from, d, op);
      }
      for (const N of notes) N.n = B.notes.find(n => n.k === N.k) || null;
    });
    return { X, Y, W, show, now: () => st };
  }
  // a scene: its assemblies (titles { key: { title, sub } }) and its film player
  function stage(key, o, titles, spec) {
    const ASM = Object.fromEntries(Object.entries(titles).map(([k, t]) => [k, asm(k, root, t)]));
    groups[key] = Object.values(ASM);
    return player(key, { ...spec, o, ASM });
  }

  // ---------- opener: insertion sort on a row of slots ----------
  stage('cover', [ST.cover - 3.5, 0.4], {
    cArr: { title: "El arreglo a", sub: `int[${M.COVER.length}], ordenado por inserción` },
  }, { main: 'cArr', rows: [{ n: M.COVER.length, c0: 0, r: 0, name: 'a', asm: 'cArr' }] });

  // ---------- 4.1–4.2 a data set, read one record at a time ----------
  {
    const D = M.DATA, x0 = ST.data - 4.6, y0 = 2.0, dy = 0.95, maxS = 12000, barX = x0 + 5.0, barW = 4.4;
    const tb = asm('dTable', root, { title: "El conjunto de datos", sub: "una app hipotética que cuenta pasos, un día" });
    const br = asm('dBars', root, { title: "Los mismos datos en una gráfica", sub: "pasos, una barra por registro" });
    const gp = asm('dGap', root, { title: "Quién falta", sub: "sin registros de un grupo de edad" });
    const rd = asm('dRead', root, { title: "El algoritmo", sub: "un valor a la vez" });
    groups.data = [tb, br, gp, rd];
    const yOf = i => y0 - i * dy;
    D.forEach((d, i) => part(tb, box(9.6, 0.8, 0.16, 0.03), { pal: i % 2 ? 'paper' : 'base', tone: 'lo', name: `Registro ${i + 1}`, pos: [x0 + 4.6, yOf(i), -0.2], ex: [0, 0, -0.4] }));
    const bars = D.map((d, i) => d.steps === null ? null : part(br, unit, { pal: 'blue', tone: 'mid', name: `Pasos, registro ${i + 1}`, pos: [barX + d.steps / maxS * barW / 2, yOf(i), 0.05] }));
    bars.forEach((b, i) => b && b.scale.set(D[i].steps / maxS * barW, 0.42, 0.24));
    part(gp, box(9.6, 0.8, 0.16, 0.03), { pal: 'base', tone: 'faint', name: `Sin registros: ${M.DATA_MISSING_AGE}`, pos: [x0 + 4.6, yOf(D.length) - 0.15, -0.2], mat: shadeMat('base', { opacity: 0.35 }) });
    const cur = part(rd, box(0.5, 0.5, 0.3, 0.05), { pal: 'red', tone: 'hi', name: "El valor que se lee" }); cur.userData.home = null;
    let k = -1;
    const run = M.DATA_RUN;
    const lab = (cls, html, at, text) => labels.push({ cls, html, at: () => vis('data') ? at() : null, text });
    lab('val grey', 'user', () => V(x0 + 0.2, y0 + 0.85, 0.1)); lab('val grey', 'age', () => V(x0 + 1.9, y0 + 0.85, 0.1)); lab('val grey', 'steps', () => V(x0 + 3.6, y0 + 0.85, 0.1));
    D.forEach((d, i) => {
      lab('val grey', '■■■■', () => V(x0 + 0.2, yOf(i), 0.1));
      lab('val', d.age, () => V(x0 + 1.9, yOf(i), 0.1));
      lab(d.steps === null ? "val en rojo" : 'val', d.steps === null ? 'null' : String(d.steps), () => V(x0 + 3.6, yOf(i), 0.1));
    });
    lab('mark', "valor faltante: se omite", () => V(barX + 1.6, yOf(D.findIndex(d => d.steps === null)), 0.1));
    lab('mark', `${M.DATA_MISSING_AGE}: ningún registro`, () => V(x0 + 4.6, yOf(D.length) - 0.15, 0.1));
    lab('code', '', () => V(x0 - 0.3, y0 - (D.length + 1.4) * dy, 0.1), () => { const st = k >= 0 && k < D.length ? run.steps[k] : k >= D.length ? run.steps[D.length - 1] : { total: 0, count: 0 }; return `total ${st.total}   conteo ${st.count}` + (k >= D.length ? `   average ${run.avg}` : ''); });
    ups.push(s => {
      if (!vis('data')) return;
      k = M.dataAt(s);
      cur.visible = k >= 0 && k < D.length;
      if (cur.visible) cur.position.set(x0 - 0.75, yOf(k), 0.1);
      bars.forEach((b, i) => { if (b) b.material = shadeMat(i === k ? 'red' : 'blue'); });
    });
  }

  // ---------- 4.3 creating an array; an index past the end ----------
  {
    const S = stage('create', [ST.create - 2.6, 0.6], {
      crArr: { title: "El arreglo scores", sub: "new int[5]: cinco 0" },
      crN: { title: "La variable n", sub: "scores.length" },
      crDef: { title: "Valores predeterminados", sub: "con qué llena new un arreglo" },
    }, { main: 'crArr', group: id => id === 'n' ? 'crN' : 'crArr', rows: [{ k: 's', n: 5, c0: 0, r: 0, name: "scores", asm: 'crArr' }], cells: [{ c: 7.0, r: 0, name: 'n', asm: 'crN' }],
      code: [{ k: 'm', lines: M.CREATE, c: -1.2, r: -4.4 }] });
    // the defaults, one small array per type
    const g = E.ASM.crDef;
    M.DEFAULTS.forEach(([t, v], i) => {
      const r = 2.5 + i * 0.85;
      for (let j = 0; j < 3; j++) part(g, box(0.78, 0.78, 0.26, 0.03), { pal: 'paper', tone: 'mid', name: `new ${t}[3]: ${v}`, pos: [S.X(3.4 + j * 1.25), S.Y(r), 0], ex: [0, 0, 0.4] });
      S.show([{ cls: 'code', html: `new ${t}[3]`, at: () => S.W(-1.2, r, 0.1) }, ...[0, 1, 2].map(j => ({ cls: 'val grey', html: v, at: () => S.W(3.4 + j * 1.25, r, 0.2) }))]);
    });
  }

  // ---------- 4.4 indexed for vs enhanced for ----------
  stage('trav', [ST.trav - 1.6, 1.8], {
    tvA: { title: "Arreglo a, ciclo for con índice", sub: "a[i] es el elemento mismo" },
    tvB: { title: "Arreglo b, ciclo for mejorado", sub: "sin cambios" },
    tvV: { title: "La variable v", sub: "una copia de cada elemento en turno" },
  }, { main: 'tvA', group: id => id[0] === 'b' ? 'tvB' : id[0] === 'v' ? 'tvV' : 'tvA',
    rows: [{ n: 4, c0: 0, r: 0, name: 'a', asm: 'tvA' }, { n: 4, c0: 0, r: M.TRAV_ROW2, name: 'b', asm: 'tvB' }], cells: [{ c: 5.6, r: M.TRAV_ROW2, name: 'v', asm: 'tvV' }],
    code: [{ k: 'a', lines: M.TRAV_INDEXED, c: -1.0, r: -1.9 }, { k: 'b', lines: M.TRAV_ENHANCED, c: -1.0, r: M.TRAV_ROW2 - 1.9 }] });

  // ---------- 4.5 maximum, then reverse ----------
  stage('algo', [ST.algo - 2.6, 1.6], {
    agArr: { title: "El arreglo a", sub: "recorrido por índice" },
    agMax: { title: "La variable max", sub: "el mayor hasta ahora" },
    agTemp: { title: "La variable temp", sub: "guarda un valor durante un intercambio" },
  }, { main: 'agArr', group: id => id[0] === 'm' ? 'agMax' : id[0] === 't' ? 'agTemp' : 'agArr',
    rows: [{ n: 5, c0: 0, r: 0, name: 'a', asm: 'agArr' }], cells: [{ c: 7.0, r: 0, name: "max", asm: 'agMax' }, { c: 7.0, r: 1.5, name: "temp", asm: 'agTemp' }],
    code: [{ k: 'm', lines: M.MAX_CODE, c: -1.0, r: -6.4 }, { k: 'r', lines: M.REVERSE_CODE, c: -1.0, r: -4.4 }] });

  // ---------- 4.6 a text file, read token by token into an array ----------
  {
    const S = stage('file', [ST.file - 2.4, 2.6], {
      flArr: { title: "El arreglo scores", sub: "llenado desde el archivo" },
      flSheet: { title: M.FILE_NAME, sub: "un archivo de texto: datos que persisten" },
    }, { main: 'flArr', group: id => id[0] === 't' ? 'flSheet' : 'flArr', rows: [{ k: 's', n: 5, c0: 0, r: 0, name: "scores", asm: 'flArr' }],
      code: [{ k: 'm', lines: M.FILE_CODE, c: -1.0, r: -6.6 }] });
    part(E.ASM.flSheet, box(5.0, 2.3, 0.1, 0.03), { pal: 'board', tone: 'lo', name: "El archivo", pos: [S.X(1.75), S.Y(M.FILE_ROW + 0.5), -0.25], ex: [0, 0, -0.5] });
    S.show([{ cls: 'code', html: M.FILE_NAME, at: () => S.W(-0.8, M.FILE_ROW - 0.95, 0.1) }]);
  }

  // ---------- 4.7 wrapper classes ----------
  {
    stage('wrap', [ST.wrap - 1.6, 0.4], {
      wpX: { title: "Integer x", sub: "una referencia a un objeto Integer" },
      wpY: { title: "int y", sub: "un tipo primitivo: el valor mismo" },
      wpObj: { title: "Objetos Integer", sub: "inmutables: nunca cambian, solo se reemplazan" },
    }, { main: 'wpObj', group: id => id === 'y' ? 'wpY' : 'wpObj', refAsm: 'wpX', cells: [{ c: 0, r: 0, name: "Integer x", asm: 'wpX' }, { c: 0, r: 2.4, name: "int y", asm: 'wpY' }],
      code: [{ k: 'm', lines: M.WRAP_CODE, c: -2.4, r: -3.4 }] });
  }

  // ---------- 4.8 ArrayList methods ----------
  stage('alist', [ST.alist - 3.2, 1.4], {
    alList: { title: "ArrayList<String> names", sub: "crece y se encoge; índices de 0 a size() − 1" },
    alVars: { title: "Valores devueltos", sub: "set y remove devuelven el elemento que reemplazaron o quitaron" },
  }, { main: 'alList', rows: [{ k: 's', n: 4, c0: 0, r: 0, name: "names", asm: 'alList' }], cells: [{ c: 6.4, r: 0, name: '', asm: 'alVars' }, { c: 8.0, r: 0, name: '', asm: 'alVars' }],
    code: [{ k: 'm', lines: M.ALIST_CODE, c: -1.6, r: -5.2 }] });

  // ---------- 4.9 removing while traversing ----------
  stage('skip', [ST.skip - 2.0, 2.6], {
    skF: { title: "Recorrido hacia adelante", sub: "al quitar, el siguiente elemento pasa a i, e i++ lo salta" },
    skB: { title: "Recorrido hacia atrás", sub: "el desplazamiento solo mueve elementos ya revisados" },
  }, { main: 'skF', group: id => id[0] === 'b' ? 'skB' : 'skF',
    rows: [{ k: 'f', n: 5, c0: 0, r: 0, name: "nums", asm: 'skF' }, { k: 'b', n: 5, c0: 0, r: M.SKIP_ROW2, name: "nums", asm: 'skB' }],
    code: [{ k: 'f', lines: M.SKIP_FWD, c: -1.4, r: -2.6 }, { k: 'b', lines: M.SKIP_BACK, c: -1.4, r: M.SKIP_ROW2 - 2.6 }] });

  // ---------- 4.10 insert in order ----------
  stage('insert', [ST.insert - 3.6, 1.2], {
    inList: { title: "ArrayList<Integer> list", sub: "se mantiene en orden creciente" },
    inVal: { title: "El parámetro val", sub: "el valor que se inserta" },
  }, { main: 'inList', rows: [{ k: 's', n: 6, c0: 0, r: 0, name: 'list', asm: 'inList' }], cells: [{ c: M.INSERT_VAL, r: 0, name: 'val', asm: 'inVal' }],
    code: [{ k: 'm', lines: M.INSERT_CODE, c: -1.6, r: -5.0 }] });

  // ---------- 4.11 a 2D array is an array of arrays ----------
  stage('grid', [ST.grid - 3.6, 1.2], {
    grOuter: { title: "grid: el arreglo exterior", sub: "tres referencias, una por fila" },
    grRows: { title: "Las filas", sub: "cada una un int[4]" },
    grRow: { title: "int[] row", sub: "grid[1]: la misma fila, no una copia" },
  }, { main: 'grRows', group: id => id[0] === 'o' ? 'grOuter' : id === 'row' ? 'grRow' : 'grRows', refAsm: 'grOuter',
    rows: [0, 1, 2].map(r => ({ n: 4, c0: M.GX, r: r * 1.25, asm: 'grRows', idx: r === 2 })), cells: [{ c: M.GRID_ROWVAR, r: 1.25, name: 'row', asm: 'grRow', above: true }],
    code: [{ k: 'm', lines: M.GRID_CODE, c: -1.2, r: -4.6 }] }).show([{ cls: 'code', html: 'grid', at: () => V(ST.grid - 3.6 - 0.3, 1.2 + 0.85, 0.1) }]);

  // ---------- 4.12 row-major and column-major ----------
  stage('order', [ST.order - 5.4, 1.4], {
    orRow: { title: "Orden por filas", sub: "a lo largo de cada fila, de arriba abajo" },
    orCol: { title: "Orden por columnas", sub: "hacia abajo por cada columna, de izquierda a derecha" },
  }, { main: 'orRow', group: id => id[0] === 'b' ? 'orCol' : 'orRow', ptrAsm: 'orRow',
    rows: [0, 1, 2].flatMap(r => [{ n: 4, c0: 0, r, asm: 'orRow', idx: false }, { n: 4, c0: M.ORDER_GAP, r, asm: 'orCol', idx: false }]),
    code: [{ k: 'a', lines: M.ROW_MAJOR, c: -0.6, r: -2.4 }, { k: 'b', lines: M.COL_MAJOR, c: M.ORDER_GAP - 0.6, r: -2.4 }] });

  // ---------- 4.13 the sum of each column ----------
  stage('gsum', [ST.gsum - 1.8, 1.8], {
    gsGrid: { title: "int[][] grid", sub: "3 filas, 4 columnas" },
    gsSums: { title: "int[] sums", sub: "un total por columna" },
  }, { main: 'gsGrid', group: id => id[0] === 'g' ? 'gsGrid' : 'gsSums',
    rows: [0, 1, 2].map(r => ({ n: 4, c0: 0, r, asm: 'gsGrid', idx: false, name: r === 1 ? "grid" : '' })).concat([{ k: 's', n: 4, c0: 0, r: M.GSUM_ROW, name: "sums", asm: 'gsSums' }]),
    code: [{ k: 'm', lines: M.GSUM_CODE, c: -1.6, r: -4.4 }] });

  // ---------- 4.14 linear search ----------
  stage('linear', [ST.linear - 4.6, 1.2], {
    lnArr: { title: "El arreglo arr", sub: "se revisan en orden, desde el índice 0" },
    lnT: { title: "El parámetro target", sub: "el valor que se busca" },
  }, { main: 'lnArr', group: id => id === 't' ? 'lnT' : 'lnArr', rows: [{ n: M.LIN_A.length, c0: 0, r: 0, name: "arr", asm: 'lnArr' }], cells: [{ c: M.LIN_TC, r: 0, name: "target", asm: 'lnT' }],
    code: [{ k: 'm', lines: M.LINEAR_CODE, c: -1.2, r: -4.8 }] });

  // ---------- 4.15 selection sort and insertion sort ----------
  stage('sorts', [ST.sorts - 4.6, 1.6], {
    soSel: { title: "Ordenamiento por selección", sub: "busca el menor que queda e intercámbialo a su lugar" },
    soIns: { title: "Ordenamiento por inserción", sub: "toma el siguiente elemento y desplaza la parte ordenada para hacerle lugar" },
  }, { main: 'soSel', group: id => id[0] === 'n' ? 'soIns' : 'soSel',
    rows: [{ n: M.SORT_A.length, c0: 0, r: 0, name: 'a', asm: 'soSel' }, { n: M.SORT_A.length, c0: 0, r: M.SORT_ROW2, name: 'a', asm: 'soIns' }] });

  // ---------- 4.16 the call stack ----------
  stage('stack', [ST.stack - 2.6, -1.8], {
    stStack: { title: "La pila de llamadas", sub: "un marco por llamada, cada uno con su propia n" },
    stRet: { title: "Un valor devuelto", sub: "se entrega a la llamada que lo espera" },
  }, { main: 'stStack', group: id => id.startsWith('ret') ? 'stRet' : 'stStack', tileName: id => id.startsWith('ret') ? "Valor devuelto" : `Marco: sumTo(${id.slice(1)})`,
    code: [{ k: 'm', lines: M.SUMTO, c: 2.8, r: -4.4 }] });

  // ---------- 4.17 binary search ----------
  stage('bsearch', [ST.bsearch - 6.0, 2.4], {
    bsArr: { title: "El arreglo ordenado a", sub: "se descarta la mitad en cada llamada" },
    bsT: { title: "El parámetro target", sub: "el valor que se busca" },
  }, { main: 'bsArr', group: id => id === 't' ? 'bsT' : 'bsArr', rows: [{ n: M.BIN_A.length, c0: 0, r: 0, name: 'a', asm: 'bsArr' }], cells: [{ c: M.BIN_TC[0], r: M.BIN_TC[1], name: "target", asm: 'bsT' }],
    code: [{ k: 'm', lines: M.BINARY, c: -0.6, r: -8.2 }] });

  // ---------- 4.17 merge sort ----------
  {
    const S = stage('merge', [ST.merge - 3.5, 2.4], {
      mgTree: { title: "Ordenamiento por mezcla", sub: "se divide hasta elementos individuales y se mezcla de vuelta en orden" },
    }, { main: 'mgTree', rows: [] });
    const g = E.ASM.mgTree;
    for (let L = 0; L < 4; L++) for (let k = 0; k < M.MERGE_A.length; k++)
      part(g, box(0.96, 0.96, 0.14, 0.03), { pal: 'base', tone: L ? 'faint' : 'lo', name: `Espacio del nivel ${L}`, pos: [S.X(M.mergeX(L, k)), S.Y(L * M.MERGE_DY), -0.24], ex: [0, -L * 0.3, -0.4] });
  }

  return {
    labels,
    update(s, look) {
      const p = look.p ?? 0;
      ORDER.forEach((k, i) => { near[k] = Math.abs(i - p) < 1.01; for (const g of groups[k] || []) g.visible = near[k]; });
      for (const f of ups) f(s, look);
    },
  };
}
