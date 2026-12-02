// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Memory is a column
// of word-sized paper blocks with their addresses; registers are smaller blocks with their numbers and ABI names;
// code is a listing (../cs.js) with the line running lit; an instruction's 32 bits are cells grouped into fields.
// Color code: red is what the page is about (the instruction running, the value being written, the address formed,
// the field in question); blue the second quantity (values read, the stack pointer, the data being stored).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { codeLabels } from '../cs.js';
import { unit, mover, wire, aluShape, elbow, along } from '../arch.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { compile: 0, fetch: 40, regs: 80, arith: 120, memory: 160, loop: 200, encode: 240, call: 280, cisc: 320 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const tv = V();
const R = (x, y, z = 0.32) => V(x, y, z);
// the 32 bits of a word as cells, field by field: [name, width, value] → cells, with a gap between fields
function wordCells(g, fields, x0, y, cw = 0.32) {
  let x = x0; const out = [];
  fields.forEach(([nm, w, v], f) => {
    const bs = M.bits(v, w).split('');
    const cells = bs.map((b, i) => { const m = mover(g, box(cw - 0.04, 0.6, 0.3, 0.03), { pal: b === '1' ? 'dark' : 'paper', tone: 'mid', name: `${nm}, bit ${w - 1 - i}`, pos: [x + i * cw, y, b === '1' ? 0.1 : 0] }); return m; });
    out.push({ nm, w, v, cells, x0: x, x1: x + (w - 1) * cw, bs }); x += w * cw + 0.25;
  });
  return out;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a line of C, its assembly, its machine code ----------
  {
    const X = ST.compile;
    const cg = asm('csrc', root, { title: "La fuente", sub: "una sentencia en C" });
    part(cg, box(6, 1.3, 0.3, 0.1), { pal: 'board', tone: 'lo', name: "Sentencia en C", pos: [X, 4.2, 0] });
    const ag = asm('asmline', root, { title: "El ensamblador (código)", sub: "una instrucción de RISC-V" });
    const ab = mover(ag, box(6, 1.3, 0.3, 0.1), { pal: 'board', tone: 'lo', name: "Instrucción en ensamblador", pos: [X, 1.6, 0] });
    const mg = asm('mcode', root, { title: "El código máquina", sub: "32 bits en seis campos" });
    const F = wordCells(mg, M.fieldsR(M.ADD_W), X - 5.6, -1.2);
    const arr = [rod(root, { r: 0.05, pal: 'red', name: "Compilador" }), rod(root, { r: 0.05, pal: 'red', name: "Ensamblador" })];
    setRod(arr[0], V(X, 3.45, 0), V(X, 2.35, 0)); setRod(arr[1], V(X, 0.85, 0), V(X, -0.6, 0));
    let st = M.compileAt(0);
    labels.push(live(() => st.c > 0.5 ? V(X - 1.3, 4.2, 0.25) : null, () => M.C_LINE, 'val'), live(() => st.asm > 0.5 ? V(X - 1.8, 1.6, 0.25) : null, () => M.ASM_LINE, "val en rojo"),
      mark('compiler', V(X + 0.4, 2.9, 0), 'tick'), mark('assembler', V(X + 0.4, 0.2, 0), 'tick'),
      ...F.map(f => live(() => st.mc > 0.5 ? V(f.x0, -2.0, 0) : null, () => f.nm, 'tick')),
      live(() => st.hx > 0.5 ? V(X - 1.6, -3.2, 0) : null, () => M.hex(M.ADD_W), "val en rojo"),
      mark("b → x6, c → x7, a → x5", V(X + 3.2, 3.0, 0), 'tick'));
    ups.push(s => {
      st = M.compileAt(M.T(s, 'compile'));
      ab.visible = st.asm > 0.02; F.forEach(f => f.cells.forEach(m => { m.visible = st.mc > 0.02; }));
      arr[0].visible = st.asm > 0.3; arr[1].visible = st.mc > 0.3;
    });
  }

  // ---------- 4.1 the stored program ----------
  {
    const X = ST.fetch, my = k => 3.0 - k * 1.5;
    const mg = asm('imem', root, { title: "Memoria", sub: "las instrucciones son palabras en direcciones" });
    const words = M.FETCH.map((f, k) => mover(mg, box(4.6, 1.1, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `Instrucción en ${f[0]}`, pos: [X - 3.6, my(k), 0] }));
    const pg = asm('pc', root, { title: "El contador de programa", sub: "la dirección de la siguiente instrucción" });
    unit(pg, V(X - 3.6, 5.6, 0), [3.0, 0.9], "Contador de programa (PC)", { pal: 'base' });
    const ptr = rod(pg, { r: 0.05, pal: 'red', name: "El PC apunta aquí" });
    const cg = asm('cpu', root, { title: "El procesador", sub: "buscar, decodificar, ejecutar, repetir" });
    unit(cg, V(X + 4.6, 0.8, 0), [4.0, 3.6], "Procesador");
    const tok = mover(cg, box(1.6, 0.5, 0.3, 0.05), { pal: 'red', name: "La instrucción buscada" });
    let st = M.fetchAt(0);
    labels.push(...M.FETCH.map((f, k) => mark(f[0], V(X - 8.3, my(k), 0), 'tick')), ...M.FETCH.map((f, k) => mark(f[1], V(X - 5.6, my(k), 0.25), 'val')),
      live(() => V(X - 4.8, 5.6, 0.5), () => `PC = ${M.FETCH[st.k][0]}`, "val en rojo"),
      live(() => V(X + 3.0, 1.8, 0.4), () => ['fetch', 'decode', 'execute', "PC + 4"][Math.min(3, Math.floor(st.w * 4))], 'val'),
      live(() => V(X + 2.9, 0.6, 0.4), () => M.hex(M.FETCH_W[st.k]), 'val blue'));
    ups.push(s => {
      st = M.fetchAt(M.T(s, 'fetch'));
      words.forEach((m, k) => { m.material = shadeMat(k === st.k ? 'base' : 'paper'); m.position.z = k === st.k ? 0.2 : 0; });
      setRod(ptr, V(X - 3.6, 5.1, 0.3), V(X - 1.2, my(st.k) + 0.3, 0.4));
      const u = M.ss(0.02, 0.22, st.w); tok.position.lerpVectors(V(X - 1.0, my(st.k), 0.4), V(X + 4.6, -0.4, 0.4), u); tok.visible = st.w < 0.95;
    });
  }

  // ---------- 4.2 the 32 registers ----------
  {
    const X = ST.regs, rx = i => X - 7.2 + Math.floor(i / 8) * 4.8, ry = i => 3.6 - (i % 8) * 1.0;
    const g = asm('rf32', root, { title: "Treinta y dos registros", sub: "x0 a x31, de 32 bits cada uno" });
    const regs = M.ABI.map((n, i) => mover(g, box(3.6, 0.78, 0.36, 0.06), { pal: 'paper', tone: 'mid', name: `x${i} (${n})`, pos: [rx(i), ry(i), 0] }));
    let k = 0;
    labels.push(...M.ABI.map((n, i) => mark(`x${i}  ${n}`, V(rx(i) - 1.4, ry(i), 0.22), 'val')), live(() => V(X - 6, 5.0, 0), () => `${M.ROLE[k][0]}: ${M.ROLE[k][1]}`, 'board'));
    ups.push(s => { k = M.regsAt(M.T(s, 'regs')).k; regs.forEach((m, i) => { const on = M.ROLE[k][2].includes(i); m.material = shadeMat(on ? (k === 0 ? 'red' : 'base') : 'paper'); m.position.z = on ? 0.25 : 0; }); });
  }

  // ---------- 4.3 arithmetic ----------
  {
    const X = ST.arith, show = ['t0', 't1', 't2', 't3'], ry = k => 3.0 - k * 1.4;
    const rg = asm('arregs', root, { title: "Registros", sub: "los operandos salen de aquí y regresan aquí" });
    const regs = show.map((n, k) => mover(rg, box(2.6, 0.9, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `x${M.REG[n]} (${n})`, pos: [X - 5.2, ry(k), 0] }));
    const ag = asm('aralu', root, { title: "La ALU", sub: "sumar, restar" });
    const A = aluShape(ag, V(X + 2.4, 1.0, 0), { s: 1.4, name: "ALU" });
    const tk = [0, 1, 2].map(i => mover(ag, box(0.7, 0.5, 0.3, 0.05), { pal: i < 2 ? 'blue' : 'red', name: i < 2 ? "Un operando" : "El resultado" }));
    let st = M.arithAt(0);
    const before = () => st.k ? M.ARITH_RUN.trace[st.k - 1].R : (() => { const r = Array(32).fill(0); r[6] = M.ARITH0.t1; r[7] = M.ARITH0.t2; return r; })();
    const after = () => M.ARITH_RUN.trace[st.k].R;
    const src = () => { const i = M.ARITH[st.k]; return [i.a[1], typeof i.a[2] === 'string' ? i.a[2] : null, i.a[0]]; };
    labels.push(...show.map((n, k) => mark(`x${M.REG[n]}`, V(X - 7.2, ry(k), 0), 'tick')),
      ...show.map((n, k) => live(() => V(X - 5.2, ry(k), 0.3), () => String((st.w > 0.8 ? after() : before())[M.REG[n]]), 'val')),
      live(() => V(X - 3.2, 5.4, 0), () => M.ARITH[st.k].line, "val en rojo"),
      live(() => M.ARITH[st.k].op === 'addi' ? V(A.b.x - 2.2, A.b.y - 0.6, 0.3) : null, () => `immediate ${M.ARITH[st.k].a[2]}`.replace('-', '−'), 'val blue'));
    ups.push(s => {
      st = M.arithAt(M.T(s, 'arith'));
      const [a, b, d] = src(), ka = show.indexOf(a), kb = b ? show.indexOf(b) : -1, kd = show.indexOf(d);
      regs.forEach((m, k) => { m.material = shadeMat(k === kd && st.w > 0.8 ? 'red' : k === ka || k === kb ? 'base' : 'paper'); });
      const u1 = M.ss(0.1, 0.45, st.w), u2 = M.ss(0.5, 0.8, st.w);
      tk[0].position.lerpVectors(V(X - 3.8, ry(ka), 0.4), A.a.clone().setZ(0.4), u1); tk[0].visible = st.w > 0.08 && st.w < 0.5;
      tk[1].position.lerpVectors(kb >= 0 ? V(X - 3.8, ry(kb), 0.4) : V(A.b.x - 2, A.b.y, 0.4), A.b.clone().setZ(0.4), u1); tk[1].visible = st.w > 0.08 && st.w < 0.5;
      along(tk[2].position, [A.out.clone().setZ(0.4), V(A.out.x + 1.2, A.out.y, 0.4), V(A.out.x + 1.2, -3.6, 0.4), V(X - 3.4, -3.6, 0.4), V(X - 3.4, ry(kd), 0.4)], u2); tk[2].visible = st.w > 0.5 && st.w < 0.82;
    });
  }

  // ---------- 4.4 memory: lw and sw ----------
  {
    const X = ST.memory, my = i => 2.8 - i * 1.2;
    const mg = asm('dmem', root, { title: "Memoria", sub: `el arreglo A en ${M.hex(M.BASE, 4)}` });
    const ws = M.ARR.map((v, i) => mover(mg, box(3.4, 1.0, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `A[${i}] en ${M.hex(M.BASE + 4 * i, 4)}`, pos: [X + 4.6, my(i), 0] }));
    const rg = asm('base', root, { title: "Base y desplazamiento", sub: "dirección = x10 + desplazamiento" });
    unit(rg, V(X - 6.0, 2.8, 0), [2.8, 0.9], "x10: la dirección base");
    unit(rg, V(X - 6.0, -1.2, 0), [2.8, 0.9], "x9: el valor cargado", { pal: 'base' });
    const add = unit(rg, V(X - 1.2, 1.6, 0), [1.6, 1.6], "Sumador: base + desplazamiento");
    const lt = mover(rg, box(0.8, 0.55, 0.3, 0.05), { pal: 'blue', name: "El valor cargado" }), stt = mover(rg, box(0.8, 0.55, 0.3, 0.05), { pal: 'red', name: "El valor guardado" });
    const ag = asm('addr', root, { title: "La dirección formada", sub: `${M.hex(M.BASE, 4)} + ${M.LW.imm} = ${M.hex(M.LW_ADDR, 4)}` });
    const ar = rod(ag, { r: 0.05, pal: 'red', name: "Dirección" });
    const eg = asm('endian', root, { title: "Bytes en little-endian", sub: "el byte menos significativo en la dirección más baja" });
    const bytes = M.BYTES_LE.map((b, i) => part(eg, box(1.3, 0.8, 0.3, 0.05), { pal: 'paper', tone: 'mid', name: `Byte en ${M.hex(M.ENDIAN.at + i, 4)}`, pos: [X - 6.8 + i * 1.45, -4.2, 0] }));
    let st = M.memAt(0);
    const val = i => i === 3 && st.store > 0.98 ? M.STORE_VAL : M.ARR[i];
    labels.push(...M.ARR.map((v, i) => mark(`${M.hex(M.BASE + 4 * i, 4)}  A[${i}]`, V(X + 6.5, my(i), 0), 'tick')),
      ...M.ARR.map((v, i) => live(() => V(X + 4.4, my(i), 0.3), () => i === 3 && st.store > 0.98 ? `<span class="r">${val(i)}</span>` : String(val(i)), 'val')),
      mark(`x10 = ${M.hex(M.BASE, 4)}`, V(X - 7.2, 2.8, 0.5), 'val'), live(() => V(X - 6.9, -1.2, 0.5), () => `x9 = ${st.load > 0.98 ? (st.add1 > 0.5 || st.store > 0.02 ? M.STORE_VAL : M.LW_VAL) : 0}`, 'val blue'),
      mark(`lw x9, ${M.LW.imm}(x10)`, V(X - 3.4, 4.6, 0), "val en rojo"), live(() => st.store > 0.02 ? V(X - 3.4, 4.0, 0) : null, () => `addi x9, x9, 1 · sw x9, ${M.SW.imm}(x10)`, 'val'),
      live(() => st.calc > 0.5 ? V(X - 0.6, 2.8, 0.4) : null, () => M.hex(st.store > 0.02 ? M.BASE + M.SW.imm : M.LW_ADDR, 4), "val en rojo"),
      ...M.BYTES_LE.map((b, i) => mark(b.toString(16).toUpperCase().padStart(2, '0'), V(X - 6.95 + i * 1.45, -4.2, 0.25), 'val')),
      ...M.BYTES_LE.map((b, i) => mark(`+${i}`, V(X - 7.0 + i * 1.45, -5.0, 0), 'tick')), mark(`${M.hex(M.ENDIAN.word)} at ${M.hex(M.ENDIAN.at, 4)}`, V(X - 7.4, -3.2, 0), 'tick'));
    ups.push(s => {
      st = M.memAt(M.T(s, 'memory'));
      const tgt = st.store > 0.02 ? 3 : 2;
      ws.forEach((m, i) => { m.material = shadeMat(i === tgt && st.calc > 0.5 ? (tgt === 3 ? 'red' : 'base') : 'paper'); });
      ar.visible = st.calc > 0.5; setRod(ar, V(X - 0.4, 1.6, 0.3), V(X + 2.9, my(tgt), 0.3));
      lt.visible = st.load > 0.02 && st.load < 0.98 && st.store < 0.02; lt.position.lerpVectors(V(X + 2.9, my(2), 0.5), V(X - 4.6, -1.2, 0.5), st.load);
      stt.visible = st.store > 0.02 && st.store < 0.98; stt.position.lerpVectors(V(X - 4.6, -1.2, 0.5), V(X + 2.9, my(3), 0.5), st.store);
      bytes.forEach((m, i) => { m.material = shadeMat(i === 0 ? 'red' : 'paper'); });
    });
  }

  // ---------- 4.5 a loop over an array ----------
  {
    const X = ST.loop, lines = M.LOOP.map(l => l.line);
    let st = M.loopAt(0);
    labels.push(...codeLabels(lines, [X - 9.6, 4.6], { lh: 0.62, now: () => M.LOOP.indexOf(M.LOOP[st.step.pc]) }));
    const rg = asm('loopregs', root, { title: "Los registros", sub: "i, sum, n, la dirección, A[i]" });
    const names = ['t0', 't1', 't2', 't3', 't4'], meaning = ['i', 'sum', 'n', 'address', 'A[i]'];
    const regs = names.map((n, k) => mover(rg, box(2.4, 0.8, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `${n}: ${meaning[k]}`, pos: [X + 3.4, 4.2 - k * 1.1, 0] }));
    const ag = asm('array4', root, { title: "El arreglo", sub: `A[0..${M.N_ARR - 1}] en ${M.hex(M.BASE, 4)}` });
    const cells = M.ARR.map((v, i) => mover(ag, box(1.3, 1.0, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `A[${i}]`, pos: [X + 1.6 + i * 1.5, -2.6, 0] }));
    labels.push(...names.map((n, k) => mark(`${n} ${meaning[k]}`, V(X + 5.0, 4.2 - k * 1.1, 0), 'tick')),
      ...names.map((n, k) => live(() => V(X + 3.0, 4.2 - k * 1.1, 0.3), () => { const v = st.step.R[M.REG[n]]; return n === 't3' ? M.hex(v, 4) : String(v); }, 'val')),
      ...M.ARR.map((v, i) => mark(String(v), V(X + 1.5 + i * 1.5, -2.6, 0.3), 'val')), ...M.ARR.map((v, i) => mark(`A[${i}]`, V(X + 1.2 + i * 1.5, -3.5, 0), 'tick')));
    ups.push(s => {
      st = M.loopAt(M.T(s, 'loop'));
      const i = st.step.R[M.REG.t0], ln = M.LOOP[st.step.pc];
      cells.forEach((m, j) => { m.material = shadeMat(j === i && i < M.N_ARR ? (ln.op === 'lw' ? 'red' : 'base') : j < i ? 'blue' : 'paper'); });
      regs.forEach((m, k) => { m.material = shadeMat(ln.a[0] === names[k] ? 'red' : 'paper'); });
    });
  }

  // ---------- 4.6 encoding ----------
  {
    const X = ST.encode;
    const rows = [['R-type', `add x5, x6, x7`, M.fieldsR(M.ADD_W), M.ADD_W], ['I-type', `addi x5, x6, ${M.ADDI.imm}`.replace('-', '−'), M.fieldsI(M.ADDI.w), M.ADDI.w], ['S-type', `sw x9, ${M.SW.imm}(x10)`, M.fieldsS(M.SW.w), M.SW.w]];
    const ys = [3.2, 0, -3.2];
    const gs = rows.map(([k], j) => asm(['rtype', 'itype', 'stype'][j], root, { title: `Formato ${k}`, sub: ["tres registros", "dos registros y una constante de 12 bits", "un almacenamiento: la constante dividida en dos"][j] }));
    const F = rows.map((r, j) => wordCells(gs[j], r[2], X - 5.8, ys[j]));
    let k = 0;
    labels.push(...rows.flatMap((r, j) => [mark(`${r[0]}: ${r[1]}`, V(X - 6.2, ys[j] + 1.0, 0), 'val'), mark(M.hex(r[3]), V(X + 6.6, ys[j], 0), "val en rojo"),
      ...F[j].map(f => mark(f.nm, V(f.x0 - 0.1, ys[j] - 0.75, 0), 'tick'))]));
    ups.push(s => {
      k = M.encodeAt(M.T(s, 'encode')).k;
      const span = fs => { let hi = 32; return fs.map(f => { const r = [hi - f.w, hi - 1]; hi -= f.w; return r; }); }, R0 = span(F[0])[k];
      F.forEach(fs => { const sp = span(fs); fs.forEach((f, i) => { const same = sp[i][0] <= R0[1] && sp[i][1] >= R0[0]; f.cells.forEach((m, b) => { m.material = shadeMat(f.bs[b] === '1' ? (same ? 'red' : 'dark') : same ? 'base' : 'paper'); }); }); });
    });
  }

  // ---------- 4.7 a call and the stack ----------
  {
    const X = ST.call, sy = k => 1.6 - k * 1.1;
    let st = M.callAt(0);
    labels.push(...codeLabels(M.CALL.map(c => c[0]), [X - 9.8, 4.4], { lh: 0.62, now: () => st.k }));
    const sg = asm('stack', root, { title: "La chimenea", sub: "crece hacia abajo desde las direcciones altas" });
    const slots = [0, 1, 2, 3, 4].map(k => mover(sg, box(3.6, 1.0, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `Palabra de la pila en ${M.hex(M.SP0 - 4 * k)}`, pos: [X + 5.6, sy(k), 0] }));
    const spg = asm('sp', root, { title: "sp, el apuntador de pila", sub: "bajó para crear un marco" });
    const spp = rod(spg, { r: 0.06, pal: 'blue', name: "sp" });
    const rg = asm('callregs', root, { title: "ra y a0", sub: "la dirección de retorno y el argumento" });
    unit(rg, V(X + 0.2, -2.2, 0), [2.6, 0.8], 'ra'); unit(rg, V(X + 0.2, -3.2, 0), [2.6, 0.8], 'a0');
    labels.push(...[0, 1, 2, 3, 4].map(k => mark(M.hex(M.SP0 - 4 * k), V(X + 7.6, sy(k), 0), 'tick')),
      live(() => st.saved ? V(X + 4.8, sy(1), 0.3) : null, () => `ra = ${M.hex(M.RA)}`, "val en rojo"),
      live(() => V(X - 1.2, -2.2, 0.5), () => `ra = ${st.k >= 1 ? M.hex(M.RA) : '—'}`, 'val'), live(() => V(X - 1.2, -3.2, 0.5), () => `a0 = ${st.a0}`, 'val blue'),
      live(() => V(X + 2.0, (st.sp === M.SP0 ? sy(0) : sy(4)) + 0.5, 0.4), () => `sp = ${M.hex(st.sp)}`, 'val blue'));
    ups.push(s => {
      st = M.callAt(M.T(s, 'call'));
      slots.forEach((m, k) => { m.material = shadeMat(k === 1 && st.saved ? 'red' : k >= 1 && st.sp !== M.SP0 ? 'base' : 'paper'); });
      const y = st.sp === M.SP0 ? sy(0) + 0.5 : sy(4) - 0.5; setRod(spp, V(X + 2.8, y, 0.3), V(X + 3.8, y, 0.3));
    });
  }

  // ---------- 4.8 RISC and CISC ----------
  {
    const X = ST.cisc, bw = 0.9;
    const rg = asm('rvbytes', root, { title: "RISC-V", sub: "cada instrucción mide 4 bytes" });
    const rv = Array.from({ length: 16 }, (_, b) => mover(rg, box(bw - 0.08, 0.8, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: `Instrucción RISC-V ${Math.floor(b / 4) + 1}, byte ${b % 4}`, pos: [X - 7.2 + b * bw + Math.floor(b / 4) * 0.3, 2.4, 0] }));
    const xg = asm('x86bytes', root, { title: "x86", sub: `de 1 a ${M.X86_MAX} bytes` });
    let xb = 0; const xs = M.X86.map(([, hx], k) => hx.split(' ').map((h, j) => { const m = mover(xg, box(bw - 0.08, 0.8, 0.3, 0.04), { pal: 'paper', tone: 'mid', name: `Instrucción x86 ${k + 1}, byte ${j}`, pos: [X - 7.2 + (xb++) * bw + k * 0.3, -1.4, 0] }); return m; }));
    let k = 0;
    labels.push(mark("RISC-V: longitud fija", V(X - 7.6, 3.6, 0), 'board'), mark("x86: longitud variable", V(X - 7.6, -0.2, 0), 'board'),
      ...M.X86.flatMap(([asmT, hx], i) => { const first = M.X86.slice(0, i).reduce((n, x) => n + x[1].split(' ').length, 0); return [mark(asmT, V(X - 7.4 + first * bw + i * 0.3, -2.4 - (i % 2) * 0.6, 0), 'tick'), ...hx.split(' ').map((h, j) => mark(h, V(X - 7.4 + (first + j) * bw + i * 0.3, -1.4, 0.2), 'val'))]; }));
    ups.push(s => {
      k = M.ciscAt(M.T(s, 'cisc')).k;
      rv.forEach((m, b) => { m.material = shadeMat(Math.floor(b / 4) === k ? 'blue' : 'paper'); });
      xs.forEach((ms, i) => ms.forEach(m => { m.material = shadeMat(i === k ? 'red' : 'paper'); }));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
