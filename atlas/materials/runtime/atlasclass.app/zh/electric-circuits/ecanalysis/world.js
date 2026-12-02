// The figure: one schematic per page, each a small circuit solved by one method. Node voltages are written in blue
// beside their nodes; mesh currents are blue loop arrows; red is the page's subject (the unknown node, the supernode or
// supermesh boundary, the dependent source and its controlling current) and the charge dots. Every number comes from
// model.js.
import * as THREE from 'three';
import { sheet, schem } from '../schem.js';
import * as M from './model.js';

const fmt = (v, n = 2) => (v < 0 && +Math.abs(v).toFixed(n) ? '−' : '') + +Math.abs(v).toFixed(n);
export const SPOT = { open: [0, 0], nodal: [30, 0], supernode: [60, 0], dependent: [90, 0], mesh: [120, 0], supermesh: [150, 0], choose: [180, 0] };
const YT = 1.6, YB = -1.6;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark') => labels.push({ cls, html, at });
  const pad = (c, unit = 0.78) => { const S = sheet(root, { c, x: [-4.3, 4.3], y: [-2.6, 2.7], unit }); return { S, K: schem(S) }; };
  const flow = (K, g, path, k, n = 12) => { const f = K.flow(g, path, { n }); updates.push(c => f.set(M.flowPhase(c, k))); };

  // the mesh circuit (3.4), drawn on the opener, the mesh page and the comparison
  function meshCircuit(c, key, title, sub, { loops = true, node = true, unit = 0.78, lit = null } = {}) {
    const { S, K } = pad(c, unit), g = asm(key, root, { title, sub });
    K.ladder(g, [{ x: -3, kind: 'V' }, { x: 0, kind: 'R' }, { x: 3, kind: 'V', down: true }], [{ x0: -3, x1: 0, kind: 'R' }, { x0: 0, x1: 3, kind: 'R' }], { nodes: [[0, YT], [0, YB]] });
    mark(`${M.ME.V1} V`, () => S.P(-3.75, 0)); mark(`${M.ME.R1} Ω`, () => S.P(-1.5, YT + 0.5)); mark(`${M.ME.R2} Ω`, () => S.P(0.65, 0));
    mark(`${M.ME.R3} Ω`, () => S.P(1.5, YT + 0.5)); mark(`${M.ME.V2} V`, () => S.P(3.75, 0));
    if (loops) {
      const lp = lit === 'nodes' ? g : asm(`${key}回路`, root, { title: "网孔电流", sub: `i₁ = ${fmt(M.MEI[0])} A,i₂ = ${fmt(M.MEI[1])} A,均为顺时针` });
      K.loop(lp, [-1.5, 0], 0.7); K.loop(lp, [1.5, 0], 0.7);
      mark(`<i>i</i><sub>1</sub> = ${fmt(M.MEI[0])} A`, () => S.P(-1.5, -1.05), "vec blue"); mark(`<i>i</i><sub>2</sub> = ${fmt(M.MEI[1])} A`, () => S.P(1.5, -1.05), "vec blue");
    }
    if (node) {
      const nd = asm(`${key}节点`, root, { title: `节点电压 ${fmt(M.MEV)} V`, sub: "上方中间的节点,位于地线之上" });
      K.node(nd, [0, YT], { pal: 'red', rad: 0.15 });
      mark(`${fmt(M.MEV)} V`, () => S.P(0.35, YT + 0.95), "vec red");
    }
    return { S, K, g };
  }

  // ---------- opener ----------
  {
    const { K, g } = meshCircuit(SPOT.open, 'opCircuit', "两个窗格,两种方法", "一个未知节点,或两个网孔电流");
    flow(K, g, [[-3, YB], [-3, YT], [0, YT], [0, YB]], 2); flow(K, g, [[-3, YB], [-3, YT], [3, YT], [3, YB]], 1);
  }

  // ---------- 3.1 nodal analysis ----------
  {
    const { S, K } = pad(SPOT.nodal), g = asm('ndCircuit', root, { title: "两个电流源,三个电阻", sub: "两个未知的节点电压,v₁ 和 v₂" });
    K.ladder(g, [{ x: -3.2, kind: 'I', pal: 'blue' }, { x: -1.2, kind: 'R' }, { x: 1.2, kind: 'R' }, { x: 3.2, kind: 'I', pal: 'blue' }], [{ x0: -3.2, x1: -1.2, kind: 'W' }, { x0: -1.2, x1: 1.2, kind: 'R' }, { x0: 1.2, x1: 3.2, kind: 'W' }], { nodes: [[-1.2, YB], [1.2, YB]] });
    const nd = asm('ndNodes', root, { title: "未知量", sub: `v₁ = ${fmt(M.N1V[0])} V,v₂ = ${fmt(M.N1V[1])} V,从地量起` });
    K.node(nd, [-1.2, YT], { pal: 'red', rad: 0.15 }); K.node(nd, [1.2, YT], { pal: 'red', rad: 0.15 });
    const gr = asm('ndGround', root, { title: "参考节点", sub: "地:按定义为 0 V;底部的导线" }); K.gnd(gr, [0, YB]);
    mark(`${M.N1.Ia} A`, () => S.P(-3.85, 0), "vec blue"); mark(`${M.N1.R1} Ω`, () => S.P(-0.6, 0)); mark(`${M.N1.R2} Ω`, () => S.P(0, YT + 0.5)); mark(`${M.N1.R3} Ω`, () => S.P(1.8, 0)); mark(`${M.N1.Ib} A`, () => S.P(3.85, 0), "vec blue");
    mark(`<i>v</i><sub>1</sub> = ${fmt(M.N1V[0])} V`, () => S.P(-1.9, YT + 0.6), "vec red"); mark(`<i>v</i><sub>2</sub> = ${fmt(M.N1V[1])} V`, () => S.P(1.9, YT + 0.6), "vec red");
  }

  // ---------- 3.2 the supernode ----------
  {
    const { S, K } = pad(SPOT.supernode), g = asm('snCircuit', root, { title: "夹在两个节点之间的电压源", sub: "它的电流未知,所以对两个节点合在一起写 KCL" });
    K.ladder(g, [{ x: -3.2, kind: 'I', pal: 'blue' }, { x: -1.4, kind: 'R' }, { x: 2.2, kind: 'R' }], [{ x0: -3.2, x1: -1.4, kind: 'W' }, { x0: -1.4, x1: 2.2, kind: 'V' }], { nodes: [[-1.4, YB]] });
    const sn = asm('snBoundary', root, { title: "超节点", sub: `节点 1、节点 2 和 ${M.N2.Vs} V 电源都在同一条边界内` });
    K.outline(sn, [[-1.8, 2.2], [2.6, 2.2], [2.6, 0.9], [-1.8, 0.9]]);
    mark(`${M.N2.I} A`, () => S.P(-3.85, 0), "vec blue"); mark(`${M.N2.R1} Ω`, () => S.P(-0.8, 0)); mark(`${M.N2.Vs} V`, () => S.P(0.4, YT + 0.95)); mark(`${M.N2.R2} Ω`, () => S.P(2.8, 0));
    mark(`<i>v</i><sub>1</sub> = ${fmt(M.N2V[0])} V`, () => S.P(-2.2, YT + 0.75), "vec blue"); mark(`<i>v</i><sub>2</sub> = ${fmt(M.N2V[1])} V`, () => S.P(3.2, YT + 0.75), "vec blue");
    mark('−', () => S.P(-0.15, YT + 0.45), 'vec'); mark('+', () => S.P(0.95, YT + 0.45), 'vec');
  }

  // ---------- 3.3 a dependent source ----------
  {
    const { S, K } = pad(SPOT.dependent), g = asm('dpCircuit', root, { title: "带 CCCS 的电路", sub: `菱形元件向节点 2 注入 ${M.N3.beta}i_x` });
    K.ladder(g, [{ x: -3.4, kind: 'V' }, { x: 1.4, kind: 'R' }], [{ x0: -3.4, x1: -1.0, kind: 'R' }, { x0: -1.0, x1: 1.4, kind: 'R' }, { x0: 1.4, x1: 3.4, kind: 'W' }], { nodes: [[1.4, YB], [1.4, YT]] });
    const dp = asm('dpSource', root, { title: `受控源 ${M.N3.beta}i_x`, sub: "它的值由 i_x 决定:先把它写成已知电流,再用节点电压表示 i_x" });
    K.dep(dp, [3.4, YB], [3.4, YT], { kind: 'i', pal: 'red' }); K.wire(dp, [[1.4, YB], [3.4, YB]]);
    const ix = asm('dpIx', root, { title: "控制电流 i_x", sub: `流过第一个 ${M.N3.R1} Ω:i_x = (${M.N3.Vs} − v₁)/${M.N3.R1} = ${fmt(M.N3IX)} A` });
    K.headed(ix, [-2.7, YT - 0.45], [-1.7, YT - 0.45], { pal: 'red' });
    K.node(g, [-1.0, YT]);
    mark(`${M.N3.Vs} V`, () => S.P(-4.05, 0)); mark(`${M.N3.R1} Ω`, () => S.P(-2.2, YT + 0.5)); mark(`${M.N3.R2} Ω`, () => S.P(0.2, YT + 0.5)); mark(`${M.N3.R3} Ω`, () => S.P(2.0, 0));
    mark(`${M.N3.beta}<i>i<sub>x</sub></i>`, () => S.P(4.0, 0), "vec red"); mark("<i>i<sub>x</sub></i>", () => S.P(-2.2, YT - 0.9), "vec red");
    mark(`<i>v</i><sub>1</sub> = ${fmt(M.N3V[0])} V`, () => S.P(-1.0, YT + 1.0), "vec blue"); mark(`<i>v</i><sub>2</sub> = ${fmt(M.N3V[1])} V`, () => S.P(1.6, YT + 1.0), "vec blue");
  }

  // ---------- 3.4 mesh analysis ----------
  {
    const { K, g } = meshCircuit(SPOT.mesh, 'meCircuit', "两个网孔", `${M.ME.V1} V 和 ${M.ME.V2} V 电源,三个电阻`, { node: false });
    flow(K, g, [[-3, YB], [-3, YT], [0, YT], [0, YB]], 2); flow(K, g, [[-3, YB], [-3, YT], [3, YT], [3, YB]], 1);
  }

  // ---------- 3.5 the supermesh ----------
  {
    const { S, K } = pad(SPOT.supermesh), g = asm('smCircuit', root, { title: "夹在两个网孔之间的电流源", sub: "它的电压未知,所以对两个网孔合在一起写 KVL,绕开它" });
    K.ladder(g, [{ x: -3, kind: 'V' }, { x: 0, kind: 'I', pal: 'red' }, { x: 3, kind: 'R' }], [{ x0: -3, x1: 0, kind: 'R' }, { x0: 0, x1: 3, kind: 'R' }], { nodes: [[0, YT], [0, YB]] });
    const lp = asm('smLoops', root, { title: "网孔电流", sub: `i₁ = ${fmt(M.SMI[0])} A,i₂ = ${fmt(M.SMI[1])} A;i₂ − i₁ = ${M.SM.Is} A,即电流源的电流` });
    K.loop(lp, [-1.5, 0], 0.7); K.loop(lp, [1.5, 0], 0.7);
    const sm = asm('smBoundary', root, { title: "超网孔", sub: "外圈回路:两个网孔合在一起,不包括电流源" });
    K.outline(sm, [[-2.6, 1.2], [2.6, 1.2], [2.6, -1.2], [-2.6, -1.2]]);
    mark(`${M.SM.V} V`, () => S.P(-3.75, 0)); mark(`${M.SM.R1} Ω`, () => S.P(-1.5, YT + 0.5)); mark(`${M.SM.Is} A`, () => S.P(0.62, 0.4), "vec red"); mark(`${M.SM.R2} Ω`, () => S.P(1.5, YT + 0.5)); mark(`${M.SM.R3} Ω`, () => S.P(3.65, 0));
    mark(`<i>i</i><sub>1</sub>`, () => S.P(-1.5, 0), "vec blue"); mark(`<i>i</i><sub>2</sub>`, () => S.P(1.5, 0), "vec blue");
  }

  // ---------- 3.6 choosing a method: the mesh circuit seen both ways ----------
  {
    const [cx, cy] = SPOT.choose;
    meshCircuit([cx - 3.6, cy], 'chNodal', "节点法:一个方程", `一个未知节点(${fmt(M.MEV)} V);右侧节点由 ${M.ME.V2} V 电源确定`, { loops: false, unit: 0.62 });
    meshCircuit([cx + 3.6, cy], 'chMesh', "网孔法:两个方程", "两个网孔电流", { node: false, unit: 0.62 });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}
