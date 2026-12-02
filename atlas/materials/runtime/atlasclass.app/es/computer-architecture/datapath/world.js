// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Each scene but the
// last two draws the same single-cycle datapath (after Harris and Harris): PC, instruction memory, register file,
// immediate extender, ALU, data memory, the two PC adders and three multiplexers, the control unit above. An
// instruction lights the wires it uses, in the order its signal reaches them; the rest stay grey.
// Color code: red is what the page is about (the path of the instruction, the slowest path, the part improved);
// blue the second quantity (the next-PC path, the control unit and its signals, the part not improved).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { wire, unit, aluShape, mover } from '../arch.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { dp0: 0, parts: 40, lw: 80, sw: 120, rtype: 160, beq: 200, control: 240, perf: 280, amdahl: 320 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const NEXT = new Set(['pc_add4', 'add4_mux', 'mux_pc']);

// a 2-input multiplexer: a narrow trapezoid standing at c, inputs on its left at c.y ± 0.5
function mux2(g, c, name) {
  const sh = new THREE.Shape(); sh.moveTo(-0.3, -0.95); sh.lineTo(0.3, -0.6); sh.lineTo(0.3, 0.6); sh.lineTo(-0.3, 0.95); sh.lineTo(-0.3, -0.95);
  part(g, new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: false }).translate(0, 0, -0.2), { pal: 'paper', tone: 'mid', name, pos: [c.x, c.y, c.z] });
}
// the datapath at X; grp(key, title, sub) gives the group each element goes in. Returns { set(lit, next), labels }
function datapath(X, grp) {
  const P = (x, y) => V(X + x, y, 0), labels = [];
  const g = k => grp(k);
  unit(g('pc'), P(-10, 0), [1.2, 2.0], "Contador de programa", { pal: 'base' });
  unit(g('imem'), P(-6.5, 0), [2.6, 3.4], "Memoria de instrucciones");
  unit(g('rf'), P(-1.0, 0.5), [2.8, 4.0], "Banco de registros");
  unit(g('imm'), P(-1.0, -3.8), [2.2, 1.1], "Extensor de inmediato");
  mux2(g('alu'), P(2.8, -1.0), "Multiplexor ALUSrc");
  aluShape(g('alu'), P(5.0, 0.3), { s: 1.2, name: "ALU" });
  unit(g('dmem'), P(9.0, -0.5), [2.8, 3.4], "Memoria de datos");
  mux2(g('dmem'), P(12.6, -0.2), "Multiplexor de resultado");
  unit(g('add4'), P(-6.5, 4.6), [1.4, 1.2], "Sumador: PC + 4");
  unit(g('addbr'), P(3.0, 4.6), [1.4, 1.2], "Sumador: PC + desplazamiento");
  mux2(g('pc'), P(-12.4, 0), "Multiplexor del PC");
  unit(g('ctl'), P(-1.0, 6.6), [3.4, 1.1], "Unidad de control", { pal: 'base' });
  const W = (k, pts) => [k, wire(g(k.startsWith('i_') ? 'imem' : 'wires'), pts.map(([x, y]) => P(x, y)), { name: k, r: 0.045 })];
  const wires = Object.fromEntries([
    W('pc_imem', [[-9.4, 0], [-7.8, 0]]), W('pc_add4', [[-9.0, 0], [-9.0, 4.9], [-7.2, 4.9]]),
    W('add4_mux', [[-5.8, 4.6], [-5.0, 4.6], [-5.0, 7.8], [-13.4, 7.8], [-13.4, 0.5], [-12.7, 0.5]]),
    W('br_mux', [[3.7, 4.6], [4.4, 4.6], [4.4, 8.4], [-13.9, 8.4], [-13.9, -0.5], [-12.7, -0.5]]), W('mux_pc', [[-12.1, 0], [-10.6, 0]]),
    W('pc_br', [[-8.6, 0], [-8.6, 3.4], [2.0, 3.4], [2.0, 4.9], [2.3, 4.9]]), W('imm_br', [[0.1, -3.8], [1.6, -3.8], [1.6, 4.3], [2.3, 4.3]]),
    W('i_a1', [[-5.2, 0], [-3.6, 0], [-3.6, 2.0], [-2.4, 2.0]]), W('i_a2', [[-5.2, 0], [-3.6, 0], [-3.6, 1.0], [-2.4, 1.0]]), W('i_a3', [[-5.2, 0], [-2.4, 0]]),
    W('i_imm', [[-3.6, 0], [-3.6, -3.8], [-2.1, -3.8]]), W('i_ctl', [[-3.6, 2.0], [-3.6, 6.6], [-2.7, 6.6]]),
    W('rd1_alu', [[0.4, 1.38], [4.16, 1.38]]), W('rd2_mux', [[0.4, -0.5], [2.5, -0.5]]), W('imm_mux', [[0.1, -3.8], [1.9, -3.8], [1.9, -1.5], [2.5, -1.5]]),
    W('mux_alu', [[3.1, -1.0], [3.6, -1.0], [3.6, -0.78], [4.16, -0.78]]), W('rd2_dmem', [[1.2, -0.5], [1.2, -2.8], [7.0, -2.8], [7.0, -1.5], [7.6, -1.5]]),
    W('alu_dmem', [[5.84, 0.3], [7.6, 0.3]]), W('alu_res', [[6.6, 0.3], [6.6, 2.6], [11.9, 2.6], [11.9, 0.3], [12.3, 0.3]]),
    W('dmem_res', [[10.4, -0.7], [12.3, -0.7]]), W('res_rf', [[12.9, -0.2], [13.6, -0.2], [13.6, -5.6], [-3.0, -5.6], [-3.0, -1.0], [-2.4, -1.0]]),
    W('zero', [[5.84, -0.2], [6.3, -0.2], [6.3, -4.9], [-12.4, -4.9], [-12.4, -0.9]]),
  ]);
  labels.push(mark('PC', P(-10.3, 0), 'val'), mark("memoria de<br>instrucciones", P(-5.3, 1.2), 'tick'), mark("banco de<br>registros", P(0.0, 1.3), 'tick'), mark('extend', P(0.0, -3.8), 'tick'),
    mark('ALU', P(5.0, 0.3).add(V(-0.2, 0, 0.4)), 'val'), mark("memoria de<br>datos", P(10.3, 0.8), 'tick'), mark('+4', P(-6.8, 4.6), 'val'), mark('+', P(2.9, 4.6), 'val'), mark('control', P(0.5, 6.6), 'tick'),
    mark('zero', P(6.4, -2.2), 'tick'), mark('RD1', P(0.5, 1.7), 'tick'), mark('RD2', P(0.5, -0.2), 'tick'), mark('WD3', P(-3.0, -0.7), 'tick'));
  return {
    labels, wires,
    set(lit, pal = 'red') { for (const [k, w] of Object.entries(wires)) w.set(lit.has(k) ? (NEXT.has(k) || k === 'i_ctl' ? 'blue' : pal) : 'dark'); },
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const one = (key, title, sub) => { const gg = asm(key, root, { title, sub }); return () => gg; };

  // ---------- opener: the four instructions in turn ----------
  {
    const X = ST.dp0, G = one('dpall', "La ruta de datos de ciclo único", "cada instrucción en un ciclo de reloj");
    const D = datapath(X, G); labels.push(...D.labels);
    let st = M.dp0At(0);
    labels.push(live(() => V(X - 4, -7.0, 0), () => `${M.EX[M.KINDS[st.k]].asm}`, "val en rojo"));
    ups.push(s => { st = M.dp0At(M.T(s, 'dp0')); D.set(M.litSet(M.KINDS[st.k], st.n)); });
  }

  // ---------- 5.1 the elements, one at a time ----------
  {
    const X = ST.parts, A = {};
    const T = { pc: ["El contador de programa", "y el multiplexor del PC"], imem: ["Memoria de instrucciones", "y los campos de la instrucción"], rf: ["El banco de registros", "2 puertos de lectura, 1 de escritura"], imm: ["El extensor de inmediato", "extiende con signo la constante"],
      alu: ["La ALU", "y su multiplexor de fuente"], dmem: ["Memoria de datos", "y el multiplexor de resultado"], add4: ["El sumador PC + 4", "la siguiente dirección"], addbr: ["El sumador de saltos", "PC + desplazamiento"], ctl: ["La unidad de control", "opcode → señales de control"], wires: ["Los cables", "buses de 32 bits de ancho"] };
    const D = datapath(X, k => (A[k] ??= asm(`p_${k}`, root, { title: T[k][0], sub: T[k][1] })));
    labels.push(...D.labels);
    D.set(new Set());
    let k = 0;
    labels.push(live(() => V(X - 5, -7.0, 0), () => `${M.PARTS[k][1]}: ${M.PARTS[k][2]}`, 'board'));
    ups.push(s => { k = M.partsAt(M.T(s, 'parts')).k; });
  }

  // ---------- 5.2–5.5 one instruction each ----------
  const DETAIL = {
    lw: () => [`x9 = ${M.hex(M.EX.lw.regs.x9)}`, `address ${M.hex(M.EX.lw.addr)}`, `x6 ← ${M.EX.lw.val}`],
    sw: () => [`x9 = ${M.hex(M.EX.sw.regs.x9)}, x7 = ${M.EX.sw.regs.x7}`, `address ${M.hex(M.EX.sw.addr)}`, `memoria ← ${M.EX.sw.regs.x7}`],
    rtype: () => [`x6 = ${M.EX.rtype.regs.x6}, x7 = ${M.EX.rtype.regs.x7}`, `ALU: suma`, `x5 ← ${M.EX.rtype.val}`],
    beq: () => [`x5 = ${M.EX.beq.regs.x5}, x6 = ${M.EX.beq.regs.x6}: zero = ${+M.EX.beq.taken}`, `destino ${M.hex(M.EX.beq.pc)} + 16 = ${M.hex(M.EX.beq.target)}`, `PC ← ${M.hex(M.EX.beq.next)}`],
  };
  for (const key of M.KINDS) {
    const X = ST[key], G = one(`dp_${key}`, `${M.KNAME[key]}: ${M.EX[key].asm}`, "los cables que usa, iluminados en orden");
    const D = datapath(X, G); labels.push(...D.labels);
    let n = 0;
    labels.push(mark(M.EX[key].asm, V(X - 8, 10.0, 0), "val en rojo"), ...DETAIL[key]().map((t, i) => live(() => n > [1, 4, 6][i] - (key === 'beq' ? 1 : 0) ? V(X - 8.5 + i * 8.5, -7.0, 0) : null, () => t, 'val')));
    ups.push(s => { n = M.pathAt(M.T(s, key), key).n; D.set(M.litSet(key, n)); });
  }

  // ---------- 5.6 the control unit ----------
  {
    const X = ST.control, G = one('dpctl', "La unidad de control", "decodifica el opcode");
    const D = datapath(X, G); labels.push(...D.labels);
    const tg = asm('ctltable', root, { title: "Las señales de control", sub: "una fila por tipo de instrucción" });
    part(tg, box(15, 3.6, 0.2, 0.08), { pal: 'board', tone: 'lo', name: "Tabla de control", pos: [X - 1, 11.6, -0.2] });
    let k = 0;
    const col = j => X - 7.6 + j * 1.95;
    labels.push(mark('instr', V(col(0) - 0.4, 12.9, 0), 'tick'), ...M.SIGNALS.map((sg, j) => mark(sg, V(col(j + 1) - 0.6, 12.9, 0), 'tick')),
      ...M.KINDS.map((kd, r) => live(() => V(col(0) - 0.4, 12.2 - r * 0.62, 0.1), () => r === k ? `<span class="r">${M.KNAME[kd]}</span>` : M.KNAME[kd], 'val')),
      ...M.KINDS.flatMap((kd, r) => M.SIGNALS.map((sg, j) => live(() => V(col(j + 1) - 0.2, 12.2 - r * 0.62, 0.1), () => r === k ? `<span class="r">${M.CONTROL[kd][sg]}</span>` : String(M.CONTROL[kd][sg]), 'val'))));
    ups.push(s => { k = M.controlAt(M.T(s, 'control')).k; D.set(new Set([...M.litSet(M.KINDS[k], 99)].filter(w => w === 'i_ctl' || w === 'pc_imem'))); });
  }

  // ---------- 5.7 performance: each instruction's path ----------
  {
    const X = ST.perf, sc = 14 / M.TC, x0 = X - 7, ry = r => 3.0 - r * 1.8;
    const g = asm('paths', root, { title: "Retardos de las rutas", sub: "la ruta crítica de cada instrucción" });
    const segs = M.KINDS.map((kd, r) => { let acc = 0; return M.DELAYS[kd].map(([d, nm], i) => { const w = M.DL[d] * sc, m = mover(g, box(w - 0.05, 1.0, 0.4, 0.04), { pal: 'paper', tone: 'mid', name: `${M.KNAME[kd]}: ${nm}, ${M.DL[d]} ps`, pos: [x0 + acc + w / 2, ry(r), 0] }); acc += w; return m; }); });
    const cg = asm('clockline', root, { title: "El periodo del reloj", sub: "lo fija la instrucción más lenta" });
    part(cg, box(0.08, 8.0, 0.1, 0.01), { pal: 'red', tone: 'mid', name: `Tc = ${M.TC} ps`, pos: [x0 + 14, 0.4, 0.2] });
    let k = 0;
    labels.push(...M.KINDS.map((kd, r) => mark(`${M.KNAME[kd]}  ${M.pathPs(kd)} ps`, V(x0, ry(r) + 0.8, 0), 'tick')),
      mark(`T<sub>c</sub> = ${M.TC} ps`, V(x0 + 13.4, 4.8, 0), "val en rojo"));
    ups.push(s => { k = M.perfAt(M.T(s, 'perf')).k; segs.forEach((ms, r) => ms.forEach(m => { m.material = shadeMat(r === k ? (M.KINDS[r] === M.SLOWEST ? 'red' : 'blue') : 'paper'); })); });
  }

  // ---------- 5.8 Amdahl's law ----------
  {
    const X = ST.amdahl, L = 12, x0 = X - 6;
    const bg = asm('before', root, { title: "Antes", sub: `${M.AM.f * 100}% del tiempo en la parte por mejorar` });
    part(bg, box(L * M.AM.f, 1.2, 0.5, 0.05), { pal: 'red', tone: 'mid', name: "La parte mejorada", pos: [x0 + L * M.AM.f / 2, 2.4, 0] });
    part(bg, box(L * (1 - M.AM.f), 1.2, 0.5, 0.05), { pal: 'blue', tone: 'mid', name: "El resto", pos: [x0 + L * M.AM.f + L * (1 - M.AM.f) / 2, 2.4, 0] });
    const ag = asm('after', root, { title: "Después", sub: "solo la parte roja se encoge" });
    const red = mover(ag, box(1, 1.2, 0.5, 0.05), { pal: 'red', name: "La parte mejorada, acelerada" });
    const blue = mover(ag, box(L * (1 - M.AM.f) - 0.05, 1.2, 0.5, 0.05), { pal: 'blue', name: "El resto, sin cambio" });
    let sp = 1;
    labels.push(mark('before', V(x0, 3.4, 0), 'tick'), mark('after', V(x0, 0.4, 0), 'tick'),
      live(() => V(x0 + 6, -2.4, 0), () => `parte acelerada ${sp.toFixed(1)}× → total ${M.amdahl(M.AM.f, sp).toFixed(2)}×`, "val en rojo"),
      mark(`límite, sin importar qué tan rápida sea la parte: ${M.AM_LIMIT}×`, V(x0 + 6, -3.4, 0), 'val blue'));
    ups.push(s => {
      sp = M.amdahlAt(M.T(s, 'amdahl')).s;
      const w = L * M.AM.f / sp; red.scale.set(Math.max(w - 0.05, 0.01), 1, 1); red.position.set(x0 + w / 2, -0.6, 0);
      blue.position.set(x0 + w + L * (1 - M.AM.f) / 2, -0.6, 0);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
