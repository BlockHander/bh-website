// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Gates are the
// standard schematic outlines cut from card, inputs on the left, outputs on the right; a wire turns red while it carries
// a 1 and stays grey while it carries a 0. Inputs step through every row of their truth table on the scene's loop.
// Color code: red is what the page is about (a 1 on a wire, the conducting path, the carry, the critical path); blue
// the second quantity (the path to ground, a sum bit, a 1 off the critical path, the result that matches).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { circuit, gate, wire, unit, aluShape, mover, elbow } from '../arch.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { fa0: 0, cmos: 40, gates: 80, demorgan: 120, sop: 160, mux: 200, half: 240, ripple: 280, alu: 320, delay: 360 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a pad's name to its left and its value on its face
const padLabels = (C, ids, get, { side = -1 } = {}) => ids.flatMap(id => [mark(id, () => C.pads[id].position.clone().add(V(side < 0 ? -0.75 - 0.12 * id.length : 0.45, 0, 0)), 'mark'),
  live(() => C.pads[id].position.clone().add(V(0, 0, 0.26)), () => String(get()[id] ?? ''), 'val')]);

// the full adder: two XORs, two ANDs, an OR (the layout the opener, 2.6 and 2.9 share)
function fullAdder(g, c) {
  const P = (x, y) => V(c.x + x, c.y + y, 0);
  return circuit(g, { A: P(-7, 2.55), B: P(-7, 1.65), Cin: P(-7, -2.6) }, [
    { id: 'x1', kind: 'xor', at: P(-4, 2.1), ins: ['A', 'B'], name: "XOR: A ⊕ B" },
    { id: 'a1', kind: 'and', at: P(-4, -0.6), ins: [['A', c.x - 6.0], ['B', c.x - 5.6]], name: "AND: A·B (생성)" },
    { id: 'x2', kind: 'xor', at: P(0, 1.6), ins: [['x1', c.x - 2.0], ["Cin", c.x - 1.4]], name: "XOR: 합" },
    { id: 'a2', kind: 'and', at: P(0, -1.9), ins: [['x1', c.x - 2.4], ["Cin", c.x - 1.8]], name: "AND: (A ⊕ B)·Cin (전파)" },
    { id: 'o1', kind: 'or', at: P(3.4, -1.2), ins: [['a1', c.x + 1.6], ['a2', c.x + 2.0]], name: "OR: 올림수 출력" },
  ], { S: ['x2', P(6.2, 1.6)], Cout: ['o1', P(6.2, -1.2)] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a full adder, through all eight rows ----------
  {
    const X = ST.fa0;
    const g = asm('fa', root, { title: "전가산기", sub: "이진 덧셈의 한 열" });
    const C = fullAdder(g, V(X, 0.5, 0));
    let v = {};
    labels.push(...padLabels(C, ['A', 'B', "Cin"], () => v), ...padLabels(C, ['S', "Cout"], () => v, { side: 1 }),
      live(() => V(X - 3.6, 5.0, 0), () => `${v.A} + ${v.B} + ${v.Cin} = ${v.A + v.B + v.Cin} = 이진수 ${v.Cout}${v.S}`, 'board'));
    ups.push(s => { const r = M.FA_ROWS[M.rowAt(M.T(s, 'fa0'), M.RUN.fa0, 3)]; v = C.set({ A: r.a, B: r.b, Cin: r.c }); });
  }

  // ---------- 2.1 the CMOS inverter: two switches ----------
  {
    const X = ST.cmos;
    const rg = asm('rails', root, { title: "전원과 접지", sub: "공급(1)과 접지(0)" });
    part(rg, box(5, 0.3, 0.5, 0.05), { pal: 'red', tone: 'mid', name: "공급 전원 VDD: 논리 1", pos: [X + 1, 4.6, 0] });
    part(rg, box(5, 0.3, 0.5, 0.05), { pal: 'dark', tone: 'mid', name: "접지: 논리 0", pos: [X + 1, -4.6, 0] });
    const tg = asm('fets', root, { title: "트랜지스터 두 개", sub: "위쪽이 pMOS, 아래쪽이 nMOS" });
    const fet = (y, nm) => { part(tg, box(1.3, 1.6, 0.5, 0.1), { pal: 'base', tone: 'mid', name: nm, pos: [X - 0.9, y, 0] }); const b = rod(tg, { r: 0.09, pal: 'ink', name: `${nm}: 채널` }); return b; };
    const pBlade = fet(2.3, "pMOS 트랜지스터"), nBlade = fet(-2.3, "nMOS 트랜지스터");
    const up = wire(tg, [V(X + 1, 4.45, 0), V(X + 1, 3.3, 0)], { name: "전원에서 pMOS로" }), mid1 = wire(tg, [V(X + 1, 1.3, 0), V(X + 1, -1.3, 0)], { name: "출력 노드" });
    const dn = wire(tg, [V(X + 1, -3.3, 0), V(X + 1, -4.45, 0)], { name: "nMOS에서 접지로" });
    const og = asm('outnode', root, { title: "출력", sub: "1로 끌어올려지거나 0으로 끌어내려진다" });
    const outW = wire(og, [V(X + 1, 0, 0), V(X + 4.5, 0, 0)], { name: "출력 Y" });
    const outPad = mover(og, box(0.6, 0.6, 0.4, 0.06), { pal: 'paper', name: "출력 Y", pos: [X + 4.9, 0, 0] });
    const ig = asm('input', root, { title: "입력", sub: "두 트랜지스터의 게이트를 구동한다" });
    const inPad = mover(ig, box(0.6, 0.6, 0.4, 0.06), { pal: 'paper', name: "투입물 A", pos: [X - 5.2, 0, 0] });
    const inW = wire(ig, [V(X - 4.9, 0, 0), V(X - 3.0, 0, 0), V(X - 3.0, 2.3, 0), V(X - 1.55, 2.3, 0)], { name: "pMOS 게이트로 가는 입력" });
    const inW2 = wire(ig, [V(X - 3.0, 0, 0), V(X - 3.0, -2.3, 0), V(X - 1.55, -2.3, 0)], { name: "nMOS 게이트로 가는 입력" });
    const bub = part(ig, new THREE.TorusGeometry(0.14, 0.05, 8, 20), { pal: 'ink', tone: 'mid', name: "pMOS: 게이트가 0일 때 켜짐", pos: [X - 1.65, 2.3, 0.3] });
    let st = M.cmosAt(0);
    labels.push(mark("VDD (1)", V(X + 3.8, 4.6, 0)), mark("접지 (0)", V(X + 3.8, -4.6, 0)), mark('pMOS', V(X - 2.6, 3.4, 0), 'tick'), mark('nMOS', V(X - 2.6, -1.2, 0), 'tick'),
      mark('A', V(X - 6.0, 0, 0)), mark('Y', V(X + 5.5, 0, 0)),
      live(() => V(X - 5.2, 0, 0.3), () => String(st.a), 'val'), live(() => V(X + 4.9, 0, 0.3), () => String(1 - st.a), 'val'),
      live(() => st.a ? V(X + 1.6, -2.3, 0) : null, () => "켜짐: Y가 0으로 끌려 내려감", "vec blue"), live(() => st.a ? null : V(X + 1.6, 2.3, 0), () => "켜짐: Y가 1로 끌려 올라감", "vec red"));
    const blade = (b, y, on) => setRod(b, V(X + 1, y + 1.0, 0.1), on ? V(X + 1, y - 1.0, 0.1) : V(X + 1.9, y - 0.7, 0.1));
    ups.push(s => {
      st = M.cmosAt(M.T(s, 'cmos'));
      const pOn = st.a === 0, nOn = st.a === 1;
      blade(pBlade, 2.3, pOn); blade(nBlade, -2.3, nOn);
      up.set(pOn ? 'red' : 'dark'); dn.set(nOn ? 'blue' : 'dark'); mid1.set(pOn ? 'red' : 'blue'); outW.set(st.a ? 'dark' : 'red');
      outPad.material = shadeMat(st.a ? 'paper' : 'red'); inPad.material = shadeMat(st.a ? 'red' : 'paper'); inW.set(st.a); inW2.set(st.a);
    });
  }

  // ---------- 2.2 six gates, four rows ----------
  {
    const X = ST.gates;
    const gg = asm('six', root, { title: "기본 게이트", sub: "AND, OR, XOR, NAND, NOR, NOT" });
    const at = k => V(X - 5.5 + (k % 3) * 5.5, k < 3 ? 2.6 : -1.9, 0);
    const kinds = ['and', 'or', 'xor', 'nand', 'nor', 'not'];
    const Cs = kinds.map((kind, k) => { const c = at(k); return circuit(gg, kind === 'not' ? { A: V(c.x - 2.4, c.y, 0) } : { A: V(c.x - 2.4, c.y + 0.45, 0), B: V(c.x - 2.4, c.y - 0.45, 0) }, [{ id: 'y', kind, at: c, ins: kind === 'not' ? ['A'] : ['A', 'B'] }], { Y: ['y', V(c.x + 2.2, c.y, 0)] }); });
    let ab = [0, 0];
    labels.push(...kinds.map((kd, k) => mark(M.GATES[k][0], at(k).clone().add(V(-0.6, 1.5, 0)), 'board')),
      ...kinds.map((kd, k) => live(() => at(k).clone().add(V(2.2, 0, 0.3)), () => String(M.GATES[k][1](...(kd === 'not' ? [ab[0]] : ab))), 'val')),
      live(() => V(X - 3.6, 5.6, 0), () => `A = ${ab[0]}, B = ${ab[1]}`, "val 빨간색"));
    ups.push(s => { ab = M.rows(2)[M.rowAt(M.T(s, 'gates'), M.RUN.gates, 2)]; Cs.forEach(C => C.set({ A: ab[0], B: ab[1] })); });
  }

  // ---------- 2.3 De Morgan: a NAND is an OR of inverted inputs ----------
  {
    const X = ST.demorgan;
    const lg = asm('nand1', root, { title: "NAND", sub: "(A and B)가 아님" });
    const L = circuit(lg, { A: V(X - 8, 1.45, 0), B: V(X - 8, 0.55, 0) }, [{ id: 'y', kind: 'nand', at: V(X - 4.8, 1, 0), ins: ['A', 'B'] }], { Y: ['y', V(X - 2.0, 1, 0)] });
    const rg = asm('orinv', root, { title: "반전한 것들의 OR", sub: "(not A) 또는 (not B)" });
    const R = circuit(rg, { A: V(X + 1.6, 2.0, 0), B: V(X + 1.6, 0, 0) }, [
      { id: 'na', kind: 'not', at: V(X + 3.6, 2.0, 0), ins: ['A'], s: 0.8 }, { id: 'nb', kind: 'not', at: V(X + 3.6, 0, 0), ins: ['B'], s: 0.8 },
      { id: 'y', kind: 'or', at: V(X + 6.6, 1, 0), ins: [['na', X + 5.0], ['nb', X + 5.2]] }], { Y: ['y', V(X + 9.0, 1, 0)] });
    let r = M.DM_ROWS[0];
    labels.push(mark('NAND', V(X - 5.4, 2.6, 0), 'board'), mark("NOT, NOT, OR", V(X + 3.6, 3.4, 0), 'board'),
      mark('A', V(X - 8.9, 1.45, 0)), mark('B', V(X - 8.9, 0.55, 0)), mark('A', V(X + 0.7, 2.0, 0)), mark('B', V(X + 0.7, 0, 0)),
      live(() => V(X - 2.0, 1, 0.3), () => String(r.nand), 'val'), live(() => V(X + 9.0, 1, 0.3), () => String(r.orInv), 'val'),
      live(() => V(X - 3.0, -2.6, 0), () => `A = ${r.a}, B = ${r.b}: 둘 다 ${r.nand}`, "vec blue"));
    ups.push(s => { r = M.DM_ROWS[M.rowAt(M.T(s, 'demorgan'), M.RUN.demorgan, 2)]; L.set({ A: r.a, B: r.b }); R.set({ A: r.a, B: r.b }); });
  }

  // ---------- 2.4 sum of products: majority of three ----------
  {
    const X = ST.sop + 1.6, x0 = X - 1;
    const tg = asm('ttable', root, { title: "진리표", sub: "입력 둘 이상이 1이면 출력 1" });
    part(tg, box(5.4, 7.2, 0.2, 0.08), { pal: 'board', tone: 'lo', name: "진리표", pos: [X - 9.4, 0.8, -0.2] });
    const hi = mover(tg, box(5.0, 0.62, 0.1, 0.04), { pal: 'red', tone: 'lo', name: "지금의 행", mat: shadeMat('red', { opacity: 0.25 }) });
    const cg = asm('sopc', root, { title: "곱의 합", sub: "AB + AC + BC" });
    const C = circuit(cg, { A: V(x0 - 3, 3.0, 0), B: V(x0 - 3, 0.8, 0), C: V(x0 - 3, -1.4, 0) }, [
      { id: 'ab', kind: 'and', at: V(x0 + 1, 3.0, 0), ins: [['A', x0 - 1.8], ['B', x0 - 1.4]], name: "AND: A·B" },
      { id: 'ac', kind: 'and', at: V(x0 + 1, 0.4, 0), ins: [['A', x0 - 2.2], ['C', x0 - 1.0]], name: "AND: A·C" },
      { id: 'bc', kind: 'and', at: V(x0 + 1, -2.2, 0), ins: [['B', x0 - 0.6], ['C', x0 - 0.2]], name: "AND: B·C" },
      { id: 'o1', kind: 'or', at: V(x0 + 4.4, 1.7, 0), ins: [['ab', x0 + 2.6], ['ac', x0 + 3.0]] },
      { id: 'y', kind: 'or', at: V(x0 + 7.6, 0.2, 0), ins: [['o1', x0 + 5.8], ['bc', x0 + 6.2]] }], { Y: ['y', V(x0 + 10, 0.2, 0)] });
    let k = 0, v = {};
    const ry = i => 3.6 - i * 0.68;
    labels.push(mark("A B C   Y", V(X - 11.4, 4.3, 0), 'val'), ...M.MAJ_ROWS.map((r, i) => live(() => V(X - 11.4, ry(i), 0.1), () => `${r.a} ${r.b} ${r.c}   ${r.y ? `<span class="r">${r.y}</span>` : r.y}`, 'val')),
      ...padLabels(C, ['A', 'B', 'C'], () => v), ...padLabels(C, ['Y'], () => v, { side: 1 }));
    ups.push(s => { k = M.rowAt(M.T(s, 'sop'), M.RUN.sop, 3); const r = M.MAJ_ROWS[k]; v = C.set({ A: r.a, B: r.b, C: r.c }); hi.position.set(X - 9.4, ry(k), 0.0); });
  }

  // ---------- 2.5 the multiplexer ----------
  {
    const X = ST.mux;
    const mg = asm('muxg', root, { title: "2-to-1 멀티플렉서", sub: "S가 D0 또는 D1을 고른다" });
    const C = circuit(mg, { D0: V(X - 6, 2.4, 0), S: V(X - 6, 0, 0), D1: V(X - 6, -2.4, 0) }, [
      { id: 'ns', kind: 'not', at: V(X - 3.4, 1.0, 0), ins: [['S', X - 5.0]], s: 0.8, name: "NOT S" },
      { id: 'a0', kind: 'and', at: V(X, 2.0, 0), ins: [['D0', X - 1.6], ['ns', X - 1.6]], name: "AND: S = 0일 때 D0" },
      { id: 'a1', kind: 'and', at: V(X, -2.0, 0), ins: [['S', X - 4.4], ['D1', X - 1.6]], name: "AND: S = 1일 때 D1" },
      { id: 'y', kind: 'or', at: V(X + 3.4, 0, 0), ins: [['a0', X + 1.6], ['a1', X + 2.0]] }], { Y: ['y', V(X + 6, 0, 0)] });
    const bg = asm('muxsym', root, { title: "기호", sub: "선택선이 있는 사다리꼴" });
    const sh = new THREE.Shape(); sh.moveTo(-0.7, -1.6); sh.lineTo(0.7, -0.9); sh.lineTo(0.7, 0.9); sh.lineTo(-0.7, 1.6); sh.lineTo(-0.7, -1.6);
    part(bg, new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: false }), { pal: 'paper', tone: 'mid', name: "멀티플렉서 기호", pos: [X + 9.6, 0, -0.2] });
    let v = {};
    labels.push(...padLabels(C, ['D0', 'S', 'D1'], () => v), ...padLabels(C, ['Y'], () => v, { side: 1 }), mark('0', V(X + 9.1, 0.9, 0.3), 'tick'), mark('1', V(X + 9.1, -0.9, 0.3), 'tick'),
      live(() => V(X - 2, -4.4, 0), () => `S = ${v.S}: Y는 D${v.S}을 따라간다`, "vec red"));
    ups.push(s => { const r = M.MUX_ROWS[M.rowAt(M.T(s, 'mux'), M.RUN.mux, 3)]; v = C.set({ S: r.s, D0: r.d0, D1: r.d1 }); });
  }

  // ---------- 2.6 the half adder ----------
  {
    const X = ST.half;
    const hg = asm('ha', root, { title: "반가산기", sub: "비트 둘을 더한다: S = A ⊕ B, C = A·B" });
    const C = circuit(hg, { A: V(X - 5, 1.6, 0), B: V(X - 5, 0.4, 0) }, [
      { id: 's', kind: 'xor', at: V(X, 1.6, 0), ins: [['A', X - 3.2], ['B', X - 2.8]], name: "XOR: 합 비트" },
      { id: 'c', kind: 'and', at: V(X, -1.6, 0), ins: [['A', X - 2.4], ['B', X - 2.0]], name: "AND: 올림 비트" }], { S: ['s', V(X + 3.6, 1.6, 0)], C: ['c', V(X + 3.6, -1.6, 0)] });
    let v = {};
    labels.push(...padLabels(C, ['A', 'B'], () => v), ...padLabels(C, ['S', 'C'], () => v, { side: 1 }),
      live(() => V(X - 2.4, 4.0, 0), () => `${v.A} + ${v.B} = 이진수 ${v.C}${v.S}`, 'board'));
    ups.push(s => { const r = M.HA_ROWS[M.rowAt(M.T(s, 'half'), M.RUN.half, 2)]; v = C.set({ A: r.a, B: r.b }); });
  }

  // ---------- 2.7 ripple-carry: four full adders in a chain ----------
  {
    const X = ST.ripple, fx = i => X + 5.4 - i * 3.6;   // bit 0 on the right
    const fg = asm('chain', root, { title: "전가산기 네 개", sub: "각 올림수가 다음 단계로 간다" });
    for (let i = 0; i < M.RW; i++) unit(fg, V(fx(i), 0, 0), [2.4, 2.2], `전가산기, 비트 ${i}`);
    const cg = asm('carrychain', root, { title: "올림수 사슬", sub: "느린 경로: 한 번에 한 단계씩" });
    const cEnds = i => i === 0 ? [fx(0) + 2.4, fx(0) + 1.2] : i === M.RW ? [fx(i - 1) - 1.2, fx(i - 1) - 2.4] : [fx(i - 1) - 1.2, fx(i) + 1.2];
    const cw = Array.from({ length: M.RW + 1 }, (_, i) => wire(cg, cEnds(i).map(x => V(x, -0.5, 0)), { name: i === M.RW ? "올림수 출력" : `비트 ${i}으로 들어가는 올림수`, r: 0.06 }));
    const sg = asm('sums', root, { title: "합 비트", sub: "각각 자기 올림수를 기다린다" });
    const sp = Array.from({ length: M.RW }, (_, i) => mover(sg, box(0.6, 0.6, 0.4, 0.06), { pal: 'paper', name: `합 비트 ${i}`, pos: [fx(i), -2.4, 0] }));
    let st = M.rippleAt(0);
    labels.push(...Array.from({ length: M.RW }, (_, i) => [mark(`a${i} = ${(M.RA >> i) & 1}`, V(fx(i) - 1.1, 2.0, 0), 'val'), mark(`b${i} = ${(M.RB >> i) & 1}`, V(fx(i) - 1.1, 1.45, 0), 'val'),
      live(() => st.k > i ? V(fx(i), -2.4, 0.3) : null, () => String(M.RIP.s[i]), 'val blue'),
      live(() => st.k >= i ? V((cEnds(i)[0] + cEnds(i)[1]) / 2 - 0.3, -0.05, 0.3) : null, () => `c${i}=${M.RIP.c[i]}`, 'tick')]).flat(),
      live(() => st.k >= M.RW ? V(fx(M.RW - 1) - 2.6, -0.1, 0.3) : null, () => `올림수 출력 ${M.RIP.c[M.RW]}`, "vec red"),
      mark(`${M.RA} + ${M.RB}`, V(X - 2, 3.6, 0), 'board'), live(() => st.k >= M.RW ? V(X - 2, -3.8, 0) : null, () => `= ${M.RIP.c[M.RW]} ${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`, 'val blue'));
    ups.push(s => {
      st = M.rippleAt(M.T(s, 'ripple'));
      cw.forEach((w, i) => w.set(st.k >= i && st.fade > 0.5 ? (M.RIP.c[i] ? 'red' : 'blue') : 'dark'));
      sp.forEach((m, i) => { m.material = shadeMat(st.k > i && st.fade > 0.5 ? (M.RIP.s[i] ? 'blue' : 'base') : 'paper'); });
    });
  }

  // ---------- 2.8 the ALU ----------
  {
    const X = ST.alu;
    const ag = asm('alu', root, { title: "ALU", sub: "덧셈, 뺄셈, and, or, set-less-than" });
    const A = aluShape(ag, V(X, 0.5, 0), { s: 1.8, name: "산술 논리 장치" });
    const ig = asm('operands', root, { title: "피연산자", sub: `A = ${M.AA}, B = ${M.AB}` });
    const wa = wire(ig, elbow(V(X - 7, A.a.y, 0), A.a), { name: "피연산자 A" }), wb = wire(ig, elbow(V(X - 7, A.b.y, 0), A.b), { name: "피연산자 B" });
    const og = asm('aluout', root, { title: "결과와 zero 플래그", sub: "결과 비트가 모두 0이면 zero는 1" });
    const wy = wire(og, [A.out, V(X + 7, A.out.y, 0)], { name: "결과" });
    const zp = mover(og, box(0.6, 0.6, 0.4, 0.06), { pal: 'paper', name: "zero 플래그", pos: [X + 3.2, -2.8, 0] });
    const wz = wire(og, [V(X + 1.0, -0.6, 0), V(X + 1.8, -0.6, 0), V(X + 1.8, -2.8, 0), V(X + 2.9, -2.8, 0)], { name: "zero 플래그" });
    const cg = asm('aluctl', root, { title: "ALU 제어", sub: "비트 세 개가 연산을 고른다" });
    const wc = wire(cg, [V(X, 5.2, 0), V(X, 2.6, 0)], { name: "ALU 제어" });
    let k = 0;
    const res = () => M.OPS[k][1](M.AA, M.AB);
    const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
    labels.push(mark(`A = ${b8(M.AA)} (${M.AA})`, V(X - 9.6, A.a.y + 0.5, 0), 'val'), mark(`B = ${b8(M.AB)} (${M.AB})`, V(X - 9.6, A.b.y - 0.5, 0), 'val'),
      live(() => V(X - 1.4, 5.7, 0), () => `${M.OPS[k][2]}: ${M.OPS[k][0]}`, "val 빨간색"),
      live(() => V(X + 3.0, A.out.y + 0.6, 0), () => `${b8(res())} (${res()})`, 'val blue'),
      mark('zero', V(X + 3.7, -2.8, 0), 'tick'), live(() => V(X + 3.2, -2.8, 0.3), () => String(+(res() === 0)), 'val'));
    ups.push(s => { k = M.aluAt(M.T(s, 'alu')).k; wa.set('blue'); wb.set('blue'); wy.set('red'); wc.set('red'); wz.set(res() === 0 ? 'red' : 'dark'); zp.material = shadeMat(res() === 0 ? 'red' : 'paper'); });
  }

  // ---------- 2.9 the critical path ----------
  {
    const X = ST.delay;
    const g = asm('fadelay', root, { title: "전가산기를 지나는 경로", sub: "가장 느린 경로가 속도를 정한다" });
    const C = fullAdder(g, V(X, 0.5, 0));
    let k = 0;
    const lit = p => new Set([p[0].split(' ')[0], ...p[1]]);
    labels.push(...Object.entries(M.KIND).map(([id, kd]) => mark(`${M.D[kd]} ps`, () => C.G[id].out().clone().add(V(-1.2, 1.0, 0.2)), 'tick')),
      live(() => V(X - 5, 5.0, 0), () => `${M.PATHS[k][0]}: ${M.pathDelay(M.PATHS[k])} ps${M.PATHS[k] === M.CRIT ? " <span class=\"r\">(임계)</span>" : ''}`, 'val'),
      mark(`임계 경로: ${M.pathDelay(M.CRIT)} ps`, V(X - 3, -4.4, 0), "val 빨간색"));
    ups.push(s => { k = M.delayAt(M.T(s, 'delay')).k; C.set({ A: 1, B: 1, Cin: 1 }, { lit: lit(M.PATHS[k]) }); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
