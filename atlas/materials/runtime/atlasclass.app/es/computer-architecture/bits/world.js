// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A byte is a row of
// eight paper cells, most significant on the left: a 1 stands raised and coloured, a 0 lies flat and white. Fixed-width
// arithmetic goes round a number wheel of all 256 patterns, read as unsigned (0 at the top, clockwise to 255) or as
// two's complement (the bottom half negative). A float is 32 cells in three fields.
// Color code: red is what the page is about (the bit being read, the carry, the overflow, the sign, the value
// asked for); blue the second quantity (running totals, a correct result, the exponent, a value the format can hold).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { bitRow, mover } from '../arch.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { byte: 0, place: 40, hex: 80, add: 120, wrap: 160, twos: 200, sovf: 240, shift: 280, float: 320, gaps: 360 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const minus = x => String(x).replace('-', '−');
const tmp = V();
// a value label on each cell of a row: get(i) → text, or null to hide it
const cellVals = (row, get, cls = 'val') => row.cells.map((m, i) => live(() => get(i) === null ? null : V(m.position.x, m.position.y, m.position.z + row.d / 2 + 0.04), () => get(i), typeof cls === 'function' ? cls(i) : cls));
const grow = (m, k) => { m.visible = k > 0.01; m.scale.setScalar(Math.max(k, 0.001)); };

// the number wheel: 256 ticks round a ring of radius R, value v at angle π/2 − 2πv/256 (0 at the top, clockwise)
function wheel(g, c, R, name, signedLabels) {
  const ang = v => Math.PI / 2 - 2 * Math.PI * v / M.SPAN, P = (v, r = R) => V(c.x + r * Math.cos(ang(v)), c.y + r * Math.sin(ang(v)), c.z);
  part(g, new THREE.TorusGeometry(R, 0.05, 6, 160), { pal: 'dark', tone: 'lo', name, pos: [c.x, c.y, c.z] });
  const ticks = Array.from({ length: M.SPAN }, (_, v) => {
    const m = mover(g, box(0.07, v % 32 === 0 ? 0.6 : v % 8 === 0 ? 0.4 : 0.22, 0.12, 0.01), { pal: 'dark', tone: 'lo', name });
    m.position.copy(P(v, R + 0.25)); m.rotation.z = ang(v) - Math.PI / 2; return m;
  });
  const labels = Array.from({ length: 8 }, (_, k) => k * 32).map(v => mark(signedLabels ? minus(M.signed(v)) : String(v), P(v, R + 1.15).add(V(-0.25, 0, 0)), 'tick'));
  return { P, ang, ticks, labels, paint(lo, hi, pal) { ticks.forEach((m, v) => { const inArc = hi >= lo ? v >= lo && v <= hi : v >= lo || v <= hi; m.material = shadeMat(inArc && pal ? pal : 'dark'); }); } };
}
// a pointer from the wheel's centre to value v
const pointer = (g, pal, name) => { const r = rod(g, { r: 0.07, pal, tone: 'hi', name }); return r; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: one byte, three readings ----------
  {
    const X = ST.byte;
    const bg = asm('byte0', root, { title: "Un byte", sub: "ocho bits, 256 patrones" });
    const row = bitRow(bg, M.N, V(X, 3.2, 0), { w: 1.1, h: 1.1, group: 4 });
    row.set(M.bitsOf(M.BYTE), 'dark');
    const cg = asm('readings', root, { title: "Tres lecturas", sub: "los bits no dicen cuál" });
    const cx = k => X - 6.4 + 6.4 * k;
    const cards = M.READINGS.map((_, k) => part(cg, box(5.2, 2.4, 0.3, 0.1), { pal: 'board', tone: 'lo', name: M.READINGS[k][0], pos: [cx(k), -1.6, 0] }));
    const lead = rod(cg, { r: 0.04, pal: 'red', name: "La lectura en uso" });
    let st = M.byteAt(0);
    labels.push(...cellVals(row, i => String(M.bitsOf(M.BYTE)[i])),
      ...M.WEIGHTS.map((w, i) => mark(String(w), () => V(row.x(i) - 0.2, 4.3, 0), 'tick')),
      ...M.READINGS.map(([nm, v], k) => mark(nm, V(cx(k) - 2.2, -0.75, 0.2), 'tick')),
      ...M.READINGS.map(([, v], k) => live(() => V(cx(k) - 0.5, -1.8, 0.25), () => st.k === k ? `<span class="r">${v}</span>` : v, 'val')),
      mark("los mismos ocho bits", V(X - 2.6, 5.2, 0), 'board'));
    ups.push(s => {
      st = M.byteAt(M.T(s, 'byte'));
      cards.forEach((m, k) => { m.material = shadeMat(k === st.k ? 'paper' : 'board'); m.position.z = k === st.k ? 0.25 : 0; });
      setRod(lead, V(X, 2.5, 0), V(cx(st.k), -0.35, 0.2));
    });
  }

  // ---------- 1.1 place value: each 1 adds its weight ----------
  {
    const X = ST.place, SC = 15 / M.SPAN, x0 = X - 7.5;
    const bg = asm('placebits', root, { title: "Los bits", sub: "pesos de 128 a 1" });
    const row = bitRow(bg, M.N, V(X, 3.6, 0), { w: 1.2, h: 1.2 });
    const sg = asm('sum', root, { title: "El total acumulado", sub: "cada 1 suma su peso" });
    part(sg, box(M.SPAN * SC, 0.9, 0.2, 0.03), { pal: 'base', tone: 'faint', name: "Escala: de 0 a 256", pos: [x0 + M.SPAN * SC / 2, -1.2, -0.2] });
    let acc = 0;
    const segs = M.WEIGHTS.map((w, i) => { const m = mover(sg, box(Math.max(w * SC - 0.04, 0.03), 0.9, 0.5, 0.02), { pal: 'blue', name: `${w}` }); const a = acc; if (M.PLACE_BITS[i]) acc += w; m.userData.x = x0 + a * SC + w * SC / 2; return m; });
    const lead = rod(sg, { r: 0.035, pal: 'red', name: "Peso de este bit" });
    let st = M.placeAt(0);
    labels.push(...cellVals(row, i => String(M.PLACE_BITS[i]), i => 'val'),
      ...M.WEIGHTS.map((w, i) => mark(`${w}`, () => V(row.x(i) - 0.22, 4.8, 0), 'tick')),
      mark('0', V(x0 - 0.1, -2.1, 0), 'tick'), mark('256', V(x0 + 15 - 0.3, -2.1, 0), 'tick'),
      live(() => V(x0 + st.sum * SC + 0.3, -0.3, 0.3), () => `${st.sum}`, 'val blue'),
      live(() => st.k > 0 && st.k <= M.N ? V(row.x(st.k - 1) - 0.4, 2.4, 0.4) : null, () => M.PLACE_BITS[st.k - 1] ? `+${M.WEIGHTS[st.k - 1]}` : '+0', "vec red"));
    ups.push(s => {
      st = M.placeAt(M.T(s, 'place'));
      row.set(M.PLACE_BITS, i => i === st.k - 1 ? 'red' : 'dark');
      segs.forEach((m, i) => { const on = M.PLACE_BITS[i] && i < st.k && st.fade > 0.02; m.visible = !!on; m.position.set(m.userData.x, -1.2, 0.1); m.material = shadeMat(i === st.k - 1 ? 'red' : 'blue'); m.scale.y = Math.max(st.fade, 0.01); });
      const i = st.k - 1;
      lead.visible = i >= 0 && M.PLACE_BITS[i] === 1 && st.fade > 0.5;
      if (lead.visible) setRod(lead, V(row.x(i), 2.9, 0.2), V(segs[i].userData.x, -0.7, 0.3));
    });
  }

  // ---------- 1.2 hexadecimal: four bits to a digit ----------
  {
    const X = ST.hex;
    const ng = asm('nibbles', root, { title: "Dos nibbles", sub: "cuatro bits cada uno" });
    const rows = [0, 1].map(h => bitRow(ng, 4, V(X + (h ? 2.9 : -2.9), 3.4, 0), { w: 1.1, h: 1.1, name: h ? "Bit del nibble bajo" : "Bit del nibble alto" }));
    const hg = asm('hexdigits', root, { title: "Dígitos hexadecimales", sub: "0–9, luego A–F para 10–15" });
    const cards = [0, 1].map(h => mover(hg, box(2.4, 2.2, 0.4, 0.12), { pal: 'paper', tone: 'mid', name: `Dígito hexadecimal ${M.HEX_DIGIT(M.NIBBLES[h])}` }));
    let st = M.hexAt(0);
    const nb = h => M.bitsOf(M.NIBBLES[h], 4);
    labels.push(...rows.flatMap((r, h) => cellVals(r, i => String(nb(h)[i])).concat([8, 4, 2, 1].map((w, i) => mark(String(w), () => V(r.cells[i].position.x - 0.15, 4.55, 0), 'tick')))),
      ...[0, 1].map(h => live(() => st.dig > 0.5 ? V(rows[h].c.x + (h ? 1 : -1) * st.split * 0.9 - 0.15, -0.7, 0.5) : null, () => M.HEX_DIGIT(M.NIBBLES[h]), "vec red")),
      ...[0, 1].map(h => live(() => st.dig > 0.5 ? V(rows[h].c.x + (h ? 1 : -1) * st.split * 0.9 - 1.0, -2.3, 0) : null, () => `${nb(h).join('')} = ${M.NIBBLES[h]}`, 'tick')),
      live(() => st.dig > 0.8 ? V(X - 2.3, -3.6, 0) : null, () => `${M.hex(M.PLACE)} = ${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`, 'val blue'));
    ups.push(s => {
      st = M.hexAt(M.T(s, 'hex'));
      rows.forEach((r, h) => { r.set(nb(h), 'dark'); r.cells.forEach((m, i) => { m.position.x = r.x(i) + (h ? 1 : -1) * st.split * 0.9; }); });
      cards.forEach((m, h) => { m.position.set(rows[h].c.x + (h ? 1 : -1) * st.split * 0.9, -0.7, 0); grow(m, st.dig); });
    });
  }

  // ---------- 1.3 binary addition: the carries ripple ----------
  {
    const X = ST.add, y = { c: 4.6, a: 3.1, b: 1.8, s: -0.6 };
    const ag = asm('addends', root, { title: "Los dos números", sub: `${M.ADD.a} + ${M.ADD.b}` });
    const A = bitRow(ag, M.N, V(X, y.a, 0), { name: "Bit de A" }), B = bitRow(ag, M.N, V(X, y.b, 0), { name: "Bit de B" });
    A.set(M.bitsOf(M.ADD.a), 'dark'); B.set(M.bitsOf(M.ADD.b), 'dark');
    const cg = asm('carries', root, { title: "Los acarreos", sub: "1 + 1 = 10: escribe 0, lleva 1" });
    const C = bitRow(cg, M.N, V(X, y.c, 0), { w: 0.6, h: 0.6, d: 0.3, gap: 0.42, name: "Acarreo a la columna" });
    const sg = asm('sumrow', root, { title: "La suma", sub: `${M.ADD.sum}` });
    part(sg, box(10.2, 0.06, 0.3), { pal: 'ink', tone: 'mid', name: "Regla", pos: [X, 0.75, 0] });
    const S = bitRow(sg, M.N, V(X, y.s, 0), { name: "Bit de la suma" });
    const col = mover(cg, box(1.05, 6.4, 0.1, 0.04), { pal: 'red', tone: 'lo', name: "La columna que se suma", mat: shadeMat('red', { opacity: 0.18 }) });
    let st = M.addAt(0);
    const colI = j => M.N - 1 - j;   // column j (from the right) is cell index N−1−j
    const sum = M.bitsOf(M.ADD.sum), cin = j => M.ADD_C[j];
    labels.push(...cellVals(A, i => String(M.bitsOf(M.ADD.a)[i])), ...cellVals(B, i => String(M.bitsOf(M.ADD.b)[i])),
      ...cellVals(S, i => (M.N - 1 - i) < st.k ? String(sum[i]) : null, 'val blue'),
      ...cellVals(C, i => { const j = M.N - 1 - i; return j > 0 && j <= st.k && cin(j) ? '1' : null; }, "val en rojo"),
      mark(`${M.ADD.a}`, V(X + 5.3, y.a, 0), 'tick'), mark(`+ ${M.ADD.b}`, V(X + 5.3, y.b, 0), 'tick'),
      live(() => st.k >= M.N ? V(X + 5.3, y.s, 0) : null, () => `${M.ADD.sum}`, 'val blue'), mark('carries', V(X - 6.6, y.c, 0), 'tick'));
    ups.push(s => {
      st = M.addAt(M.T(s, 'add'));
      S.set(sum.map((b, i) => (M.N - 1 - i) < st.k ? b : 0), 'blue');
      C.set(C.cells.map((_, i) => { const j = M.N - 1 - i; return j > 0 && j <= st.k ? cin(j) : 0; }), 'red', 0.1);
      const j = Math.min(st.k, M.N - 1);
      col.visible = st.k < M.N && st.fade > 0.5; col.position.set(A.x(colI(j)), 2.0, -0.4);
      S.cells.forEach(m => { m.scale.y = Math.max(st.fade, 0.01); });
    });
  }

  // ---------- 1.4 unsigned overflow: round the wheel ----------
  {
    const X = ST.wrap, c = V(X - 3.5, 1.2, 0);
    const wg = asm('wheel', root, { title: "La rueda sin signo", sub: "de 0 a 255, y luego otra vez 0" });
    const W = wheel(wg, c, 4.4, "Todos los patrones de 8 bits", false);
    labels.push(...W.labels);
    const pg = asm('pointer', root, { title: "La suma", sub: `${M.WRAP.a} + ${M.WRAP.b}` });
    const ptr = pointer(pg, 'red', "Dónde cae la suma"), start = pointer(pg, 'dark', `Start: ${M.WRAP.a}`);
    const rg = asm('word8', root, { title: "El resultado de 8 bits", sub: "el noveno bit no tiene adónde ir" });
    const row = bitRow(rg, M.N, V(X + 6.2, 2.2, 0), { w: 0.8, h: 0.8, group: 4 });
    const carry = mover(rg, box(0.8, 0.8, 0.5, 0.06), { pal: 'paper', tone: 'mid', name: "Acarreo de salida (bit 8)" });
    carry.position.set(X + 6.2 - 4.6, 2.2, 0);
    let st = M.wrapAt(0);
    labels.push(...cellVals(row, i => String(M.bitsOf(st.v)[i])),
      live(() => W.P(st.v, 5.9), () => `${st.v}`, "val en rojo"),
      live(() => V(X + 6.2 - 4.85, 3.3, 0), () => "acarreo de salida", 'tick'),
      live(() => st.passed ? V(X + 6.2 - 4.7, 2.2, 0.5) : null, () => '1', "val en rojo"),
      live(() => V(X + 4.4, 0.4, 0), () => st.passed ? `se conserva: ${st.v}, no ${M.WRAP.a + Math.round(M.WRAP.b * st.go)}` : `${M.WRAP.a} + ${Math.round(M.WRAP.b * st.go)}`, 'board'));
    ups.push(s => {
      st = M.wrapAt(M.T(s, 'wrap'));
      W.paint(M.WRAP.a, st.v, st.go > 0.005 ? 'red' : null);
      setRod(ptr, c, W.P(st.v, 4.0)); setRod(start, c, W.P(M.WRAP.a, 3.0));
      row.set(M.bitsOf(st.v), 'dark');
      carry.material = shadeMat(st.passed ? 'red' : 'paper'); carry.position.z = st.passed ? 0.18 : 0;
    });
  }

  // ---------- 1.5 two's complement: invert, add one ----------
  {
    const X = ST.twos, c = V(X - 4.0, 1.2, 0);
    const wg = asm('swheel', root, { title: "La rueda del complemento a dos", sub: "de −128 a 127" });
    const W = wheel(wg, c, 4.4, "Todos los patrones de 8 bits, con signo", true);
    labels.push(...W.labels);
    const half = mover(wg, new THREE.TorusGeometry(4.4, 0.16, 6, 80, Math.PI), { pal: 'red', tone: 'lo', name: "La mitad negativa: bit más alto 1", mat: shadeMat('red', { opacity: 0.35 }) });
    half.position.copy(c); half.rotation.z = Math.PI / 2;
    const pg = asm('negate', root, { title: "Negar el 42", sub: "invierte todos los bits y suma 1" });
    const pos = pointer(pg, 'blue', `+${M.NEG}`), neg = pointer(pg, 'red', `−${M.NEG}`);
    const row = bitRow(pg, M.N, V(X + 6.0, 2.2, 0), { w: 0.85, h: 0.85, group: 4 });
    let st = M.twosAt(0);
    const shown = () => st.stage === 0 ? M.NEG : st.stage === 1 ? M.NEG_INV : M.NEG_OUT;
    const STEP = ["el número", "todos los bits invertidos", "más uno"];
    labels.push(...cellVals(row, i => st.stage === 2 ? `<span class="r">${M.bitsOf(shown())[i]}</span>` : String(M.bitsOf(shown())[i])),
      live(() => V(X + 3.3, 3.6, 0), () => STEP[st.stage], 'board'),
      live(() => V(X + 3.4, 0.6, 0), () => `${M.bin(shown())}  reads ${minus(M.signed(shown()))}`, 'val'),
      mark(`+${M.NEG}`, W.P(M.NEG, 3.4).add(V(0.2, 0.2, 0.2)), "vec blue"),
      live(() => st.stage === 2 ? W.P(M.NEG_OUT, 3.4).add(V(-1.1, 0, 0.2)) : null, () => `−${M.NEG}`, "vec red"));
    ups.push(s => {
      st = M.twosAt(M.T(s, 'twos'));
      setRod(pos, c, W.P(M.NEG, 4.0)); setRod(neg, c, W.P(M.NEG_OUT, 4.0)); neg.visible = st.stage === 2;
      row.set(M.bitsOf(shown()), st.stage === 2 ? 'red' : 'dark');
    });
  }

  // ---------- 1.6 signed overflow: across the bottom ----------
  {
    const X = ST.sovf, c = V(X - 3.5, 1.2, 0);
    const wg = asm('owheel', root, { title: "Desbordamiento con signo", sub: "127 + 1 cae en −128" });
    const W = wheel(wg, c, 4.4, "Todos los patrones de 8 bits, con signo", true);
    labels.push(...W.labels);
    const edge = rod(wg, { r: 0.09, pal: 'red', name: "La línea de desbordamiento: entre 127 y −128" }); setRod(edge, W.P(127.5, 3.6), W.P(127.5, 5.0));
    const fine = rod(wg, { r: 0.07, pal: 'blue', name: "Aquí no hay desbordamiento: de −1 a 0" }); setRod(fine, W.P(-0.5 + M.SPAN, 3.6), W.P(-0.5 + M.SPAN, 5.0));
    const pg = asm('opointer', root, { title: "La suma", sub: `${M.SOVF.a} + ${M.SOVF.b}` });
    const ptr = pointer(pg, 'red', "Dónde cae la suma");
    let st = M.sovfAt(0);
    labels.push(live(() => W.P(st.v, 5.9), () => minus(M.signed(st.v)), "val en rojo"),
      live(() => V(X + 3.6, 2.6, 0), () => `${M.SOVF.a} + ${M.SOVF.b}`, 'board'),
      live(() => V(X + 3.6, 1.6, 0), () => `${M.bin(st.v)}`, 'val'),
      live(() => st.v >= 128 ? V(X + 3.6, 0.6, 0) : null, () => `se lee ${minus(M.signed(st.v))}: desbordamiento`, "vec red"), live(() => st.v < 128 ? V(X + 3.6, 0.6, 0) : null, () => `reads ${st.v}`, "vec blue"));
    ups.push(s => {
      st = M.sovfAt(M.T(s, 'sovf'));
      W.paint(M.SOVF.a, st.v, st.go > 0.005 ? 'red' : null);
      setRod(ptr, c, W.P(st.v, 4.0));
    });
  }

  // ---------- 1.7 shifts ----------
  {
    const X = ST.shift, dy = 2.0;
    const ex = [[M.SHL, 'left', 4.4], [M.SRA, 'right', -1.6]];
    const lg = asm('shl', root, { title: `${M.SHL.x} << ${M.SHL.k}`, sub: "desplazar a la izquierda: × 2 por lugar" });
    const rg = asm('sra', root, { title: `−${M.NEG} >> ${M.SRA.k}`, sub: "desplazamiento aritmético a la derecha: ÷ 2, se conserva el signo" });
    const rows = ex.map(([e, , y], k) => [bitRow(k ? rg : lg, M.N, V(X, y, 0), { w: 0.95, h: 0.95, name: "Antes" }), bitRow(k ? rg : lg, M.N, V(X, y - dy, 0), { w: 0.95, h: 0.95, name: "Después" })]);
    // a token per bit: from before[i] to after[i ∓ k]; the bits brought in come from the side (0, or the sign)
    const toks = ex.map(([e, dir], k) => Array.from({ length: M.N }, (_, i) => mover(k ? rg : lg, box(0.5, 0.5, 0.4, 0.05), { pal: 'red', name: "Un bit en movimiento" })));
    let st = M.shiftAt(0);
    const before = k => M.bitsOf(ex[k][0].x), after = k => M.bitsOf(ex[k][0].out);
    const ph = k => k ? st.b : st.a;
    labels.push(...rows.flatMap(([b, a], k) => [...cellVals(b, i => String(before(k)[i])), ...cellVals(a, i => ph(k) > 0.95 ? String(after(k)[i]) : null, i => (k ? i < 1 : i >= M.N - M.SHL.k) ? "val en rojo" : 'val')]),
      mark(`${M.SHL.x}`, V(X + 5.0, 4.4, 0), 'tick'), live(() => st.a > 0.95 ? V(X + 5.0, 2.4, 0) : null, () => `${M.SHL.out} = ${M.SHL.x} × ${2 ** M.SHL.k}`, 'val blue'),
      mark(`−${M.NEG}`, V(X + 5.0, -1.6, 0), 'tick'), live(() => st.b > 0.95 ? V(X + 5.0, -3.6, 0) : null, () => `${minus(M.signed(M.SRA.out))} = −${M.NEG} ÷ 2`, 'val blue'),
      mark("entran ceros", V(X + 4.2, 3.3, 0), 'tick'), mark("se copia el bit de signo", V(X - 4.6, -4.6, 0), 'tick'));
    ups.push(s => {
      st = M.shiftAt(M.T(s, 'shift'));
      rows.forEach(([b, a], k) => {
        const u = ph(k), e = ex[k][0], sh = k ? -e.k : e.k, aft = after(k);
        b.set(before(k), 'dark'); a.set(u > 0.95 ? aft : aft.map(() => 0), (i) => (k ? i < 1 : i >= M.N - e.k) ? 'red' : 'dark');
        toks[k].forEach((m, i) => {
          const j = i - sh, src = b.at(i, 0.3), dst = j >= 0 && j < M.N ? a.at(j, 0.3) : V(b.x(i) - sh * 1.07, b.c.y - dy * 0.5, 0.3);
          m.visible = u > 0.02 && u < 0.95 && before(k)[i] === 1;
          m.position.lerpVectors(src, dst, smoothU(u)); if (j < 0 || j >= M.N) m.scale.setScalar(Math.max(1 - u, 0.01)); else m.scale.setScalar(1);
        });
      });
    });
  }

  // ---------- 1.8 IEEE 754: sign, exponent, fraction ----------
  {
    const X = ST.float, w = 0.4, gap = 0.06, step = w + gap;
    const fx = i => X - 8.4 + i * step + (i >= 1 ? 0.35 : 0) + (i >= 9 ? 0.35 : 0);
    const fg = asm('fields', root, { title: "Un flotante de 32 bits", sub: "1 bit de signo, 8 de exponente, 23 de fracción" });
    const bits = M.bitsOf(M.FLT_BITS, 32);
    const cells = bits.map((b, i) => mover(fg, box(w, 0.9, 0.4, 0.05), { pal: 'paper', tone: 'mid', name: i === 0 ? "Bit de signo" : i < 9 ? `Bit ${8 - i} del exponente` : `Bit ${31 - i} de la fracción`, pos: [fx(i), 3.4, 0] }));
    const kg = asm('decode', root, { title: "Decodificación", sub: "(−1)^s × 1.f × 2^(e−127)" });
    const cards = [[fx(0) + 0.6, 'sign'], [(fx(1) + fx(8)) / 2, 'exponent'], [(fx(9) + fx(31)) / 2, 'fraction']].map(([x, nm]) => mover(kg, box(nm === 'fraction' ? 6.2 : 3.6, 1.7, 0.3, 0.1), { pal: 'board', tone: 'lo', name: `El ${nm}` }));
    const cxs = [fx(0) + 0.6, (fx(1) + fx(8)) / 2, (fx(9) + fx(31)) / 2];
    let st = M.floatAt(0);
    const field = i => i === 0 ? 's' : i < 9 ? 'e' : 'm';
    const PAL = { s: 'red', e: 'blue', m: 'dark' };
    labels.push(...cells.map((m, i) => live(() => V(fx(i), 3.4, 0.45 + (bits[i] ? 0.15 : 0)), () => String(bits[i]), 'val')),
      mark('sign', V(fx(0) - 0.3, 4.4, 0), 'tick'), mark("exponente (8)", V(fx(1), 4.4, 0), 'tick'), mark("fracción (23)", V(fx(9), 4.4, 0), 'tick'),
      live(() => st.s > 0.5 ? V(cxs[0] - 1.4, 0.9, 0.3) : null, () => `${M.FLT_S} → −`, "val en rojo"),
      live(() => st.e > 0.5 ? V(cxs[1] - 1.6, 0.9, 0.3) : null, () => `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`, 'val blue'),
      live(() => st.m > 0.5 ? V(cxs[2] - 2.7, 0.9, 0.3) : null, () => `1.${M.bitsOf(M.FLT_M >>> 19, 4).join('')}₂ = ${M.FLT_SIG}`, 'val'),
      live(() => st.all > 0.5 ? V(X - 4.4, -1.6, 0) : null, () => `−${M.FLT_SIG} × 2${'⁰¹²³⁴⁵⁶⁷⁸⁹'[M.FLT_POW]} = ${minus(M.FLT)}`, "vec red"),
      mark(`${M.hex(M.FLT_BITS, 8)}`, V(X + 4.6, 5.3, 0), 'val'));
    ups.push(s => {
      st = M.floatAt(M.T(s, 'float'));
      cells.forEach((m, i) => { const k = field(i), on = st[k] > 0.5; m.material = shadeMat(bits[i] ? (on ? PAL[k] : 'dark') : 'paper'); m.position.z = bits[i] ? 0.15 : 0; });
      cards.forEach((m, k) => { m.position.set(cxs[k], 0.9, 0); grow(m, [st.s, st.e, st.m][k]); });
    });
  }

  // ---------- 1.9 the gaps grow ----------
  {
    const X = ST.gaps, x0 = X - 8, sc = 16 / 16, P = v => V(x0 + (v - 0.5) * sc, 0, 0);
    const lg = asm('line', root, { title: "Todos los valores que puede guardar un flotante de juguete", sub: "3 bits de fracción, exponentes de 0 a 3" });
    part(lg, box(16.4, 0.08, 0.08, 0.01), { pal: 'ink', tone: 'mid', name: "La recta numérica", pos: [X - 0.3, 0, 0] });
    M.TOY_VALS.forEach(v => part(lg, box(0.06, 0.8, 0.2, 0.01), { pal: 'blue', tone: 'mid', name: `${v}`, pos: [P(v).x, 0.4, 0] }));
    const ag = asm('asked', root, { title: "Un valor pedido", sub: "se redondea al más cercano que se guarda" });
    const want = mover(ag, new THREE.ConeGeometry(0.25, 0.6, 16), { pal: 'red', name: "El valor pedido", rot: [Math.PI, 0, 0] });
    const got = mover(ag, new THREE.SphereGeometry(0.22, 16, 12), { pal: 'blue', name: "El valor guardado" });
    let x = 1, r = 1;
    const near = v => M.TOY_VALS.reduce((b, c) => Math.abs(c - v) < Math.abs(b - v) ? c : b);
    labels.push(...[1, 2, 4, 8, 16].map(v => mark(String(v), P(v).add(V(-0.12, -0.75, 0)), 'tick')),
      ...M.TOY.e.map(e => mark(`gap ${M.GAP(e)}`, P(2 ** e * 1.25).add(V(-0.3, 2.6, 0)), 'tick')),
      live(() => P(x).add(V(-0.4, 2.0, 0)), () => x.toFixed(2), "val en rojo"),
      live(() => P(r).add(V(-0.3, -1.6, 0)), () => `${r}`, 'val blue'));
    ups.push(s => {
      x = M.gapsAt(M.T(s, 'gaps')).x; r = near(x);
      want.position.copy(P(x)).add(V(0, 1.4, 0)); got.position.copy(P(r)).add(V(0, 0.9, 0.2));
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
const smoothU = u => M.smooth(Math.min(Math.max(u / 0.95, 0), 1));
