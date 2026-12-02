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
      const lp = lit === 'nodes' ? g : asm(`${key}लूप`, root, { title: "मेश धाराएँ", sub: `i₁ = ${fmt(M.MEI[0])} A, i₂ = ${fmt(M.MEI[1])} A, दोनों दक्षिणावर्त` });
      K.loop(lp, [-1.5, 0], 0.7); K.loop(lp, [1.5, 0], 0.7);
      mark(`<i>i</i><sub>1</sub> = ${fmt(M.MEI[0])} A`, () => S.P(-1.5, -1.05), "vec blue"); mark(`<i>i</i><sub>2</sub> = ${fmt(M.MEI[1])} A`, () => S.P(1.5, -1.05), "vec blue");
    }
    if (node) {
      const nd = asm(`${key}नोड`, root, { title: `नोड वोल्टता ${fmt(M.MEV)} V`, sub: "ऊपर-बीच का नोड, भू-तार के ऊपर" });
      K.node(nd, [0, YT], { pal: 'red', rad: 0.15 });
      mark(`${fmt(M.MEV)} V`, () => S.P(0.35, YT + 0.95), "vec red");
    }
    return { S, K, g };
  }

  // ---------- opener ----------
  {
    const { K, g } = meshCircuit(SPOT.open, 'opCircuit', "दो खिड़कियाँ, दो विधियाँ", "एक अज्ञात नोड, या दो मेश धाराएँ");
    flow(K, g, [[-3, YB], [-3, YT], [0, YT], [0, YB]], 2); flow(K, g, [[-3, YB], [-3, YT], [3, YT], [3, YB]], 1);
  }

  // ---------- 3.1 nodal analysis ----------
  {
    const { S, K } = pad(SPOT.nodal), g = asm('ndCircuit', root, { title: "दो धारा स्रोत, तीन प्रतिरोधक", sub: "दो अज्ञात नोड वोल्टताएँ, v₁ और v₂" });
    K.ladder(g, [{ x: -3.2, kind: 'I', pal: 'blue' }, { x: -1.2, kind: 'R' }, { x: 1.2, kind: 'R' }, { x: 3.2, kind: 'I', pal: 'blue' }], [{ x0: -3.2, x1: -1.2, kind: 'W' }, { x0: -1.2, x1: 1.2, kind: 'R' }, { x0: 1.2, x1: 3.2, kind: 'W' }], { nodes: [[-1.2, YB], [1.2, YB]] });
    const nd = asm('ndNodes', root, { title: "अज्ञात राशियाँ", sub: `v₁ = ${fmt(M.N1V[0])} V और v₂ = ${fmt(M.N1V[1])} V, भू-संपर्क से मापे गए` });
    K.node(nd, [-1.2, YT], { pal: 'red', rad: 0.15 }); K.node(nd, [1.2, YT], { pal: 'red', rad: 0.15 });
    const gr = asm('ndGround', root, { title: "संदर्भ नोड", sub: "भू-संपर्क: परिभाषा से 0 V; नीचे का तार" }); K.gnd(gr, [0, YB]);
    mark(`${M.N1.Ia} A`, () => S.P(-3.85, 0), "vec blue"); mark(`${M.N1.R1} Ω`, () => S.P(-0.6, 0)); mark(`${M.N1.R2} Ω`, () => S.P(0, YT + 0.5)); mark(`${M.N1.R3} Ω`, () => S.P(1.8, 0)); mark(`${M.N1.Ib} A`, () => S.P(3.85, 0), "vec blue");
    mark(`<i>v</i><sub>1</sub> = ${fmt(M.N1V[0])} V`, () => S.P(-1.9, YT + 0.6), "vec red"); mark(`<i>v</i><sub>2</sub> = ${fmt(M.N1V[1])} V`, () => S.P(1.9, YT + 0.6), "vec red");
  }

  // ---------- 3.2 the supernode ----------
  {
    const { S, K } = pad(SPOT.supernode), g = asm('snCircuit', root, { title: "दो नोडों के बीच एक वोल्टता स्रोत", sub: "उसकी धारा अज्ञात है, इसलिए KCL दोनों नोडों के चारों ओर एक साथ लिखा जाता है" });
    K.ladder(g, [{ x: -3.2, kind: 'I', pal: 'blue' }, { x: -1.4, kind: 'R' }, { x: 2.2, kind: 'R' }], [{ x0: -3.2, x1: -1.4, kind: 'W' }, { x0: -1.4, x1: 2.2, kind: 'V' }], { nodes: [[-1.4, YB]] });
    const sn = asm('snBoundary', root, { title: "सुपरनोड", sub: `नोड 1 और 2 और ${M.N2.Vs} V स्रोत एक ही सीमा के भीतर` });
    K.outline(sn, [[-1.8, 2.2], [2.6, 2.2], [2.6, 0.9], [-1.8, 0.9]]);
    mark(`${M.N2.I} A`, () => S.P(-3.85, 0), "vec blue"); mark(`${M.N2.R1} Ω`, () => S.P(-0.8, 0)); mark(`${M.N2.Vs} V`, () => S.P(0.4, YT + 0.95)); mark(`${M.N2.R2} Ω`, () => S.P(2.8, 0));
    mark(`<i>v</i><sub>1</sub> = ${fmt(M.N2V[0])} V`, () => S.P(-2.2, YT + 0.75), "vec blue"); mark(`<i>v</i><sub>2</sub> = ${fmt(M.N2V[1])} V`, () => S.P(3.2, YT + 0.75), "vec blue");
    mark('−', () => S.P(-0.15, YT + 0.45), 'vec'); mark('+', () => S.P(0.95, YT + 0.45), 'vec');
  }

  // ---------- 3.3 a dependent source ----------
  {
    const { S, K } = pad(SPOT.dependent), g = asm('dpCircuit', root, { title: "CCCS वाला एक परिपथ", sub: `हीरा नोड 2 में ${M.N3.beta}i_x धकेलता है` });
    K.ladder(g, [{ x: -3.4, kind: 'V' }, { x: 1.4, kind: 'R' }], [{ x0: -3.4, x1: -1.0, kind: 'R' }, { x0: -1.0, x1: 1.4, kind: 'R' }, { x0: 1.4, x1: 3.4, kind: 'W' }], { nodes: [[1.4, YB], [1.4, YT]] });
    const dp = asm('dpSource', root, { title: `आश्रित स्रोत ${M.N3.beta}i_x`, sub: "इसका मान i_x तय करता है: इसे ज्ञात धारा की तरह लिखिए, फिर i_x को नोड वोल्टताओं में व्यक्त कीजिए" });
    K.dep(dp, [3.4, YB], [3.4, YT], { kind: 'i', pal: 'red' }); K.wire(dp, [[1.4, YB], [3.4, YB]]);
    const ix = asm('dpIx', root, { title: "नियंत्रक धारा i_x", sub: `पहले ${M.N3.R1} Ω से होकर: i_x = (${M.N3.Vs} − v₁)/${M.N3.R1} = ${fmt(M.N3IX)} A` });
    K.headed(ix, [-2.7, YT - 0.45], [-1.7, YT - 0.45], { pal: 'red' });
    K.node(g, [-1.0, YT]);
    mark(`${M.N3.Vs} V`, () => S.P(-4.05, 0)); mark(`${M.N3.R1} Ω`, () => S.P(-2.2, YT + 0.5)); mark(`${M.N3.R2} Ω`, () => S.P(0.2, YT + 0.5)); mark(`${M.N3.R3} Ω`, () => S.P(2.0, 0));
    mark(`${M.N3.beta}<i>i<sub>x</sub></i>`, () => S.P(4.0, 0), "vec red"); mark("<i>i<sub>x</sub></i>", () => S.P(-2.2, YT - 0.9), "vec red");
    mark(`<i>v</i><sub>1</sub> = ${fmt(M.N3V[0])} V`, () => S.P(-1.0, YT + 1.0), "vec blue"); mark(`<i>v</i><sub>2</sub> = ${fmt(M.N3V[1])} V`, () => S.P(1.6, YT + 1.0), "vec blue");
  }

  // ---------- 3.4 mesh analysis ----------
  {
    const { K, g } = meshCircuit(SPOT.mesh, 'meCircuit', "दो मेश", `${M.ME.V1} V और ${M.ME.V2} V स्रोत, तीन प्रतिरोधक`, { node: false });
    flow(K, g, [[-3, YB], [-3, YT], [0, YT], [0, YB]], 2); flow(K, g, [[-3, YB], [-3, YT], [3, YT], [3, YB]], 1);
  }

  // ---------- 3.5 the supermesh ----------
  {
    const { S, K } = pad(SPOT.supermesh), g = asm('smCircuit', root, { title: "दो मेशों के बीच एक धारा स्रोत", sub: "उसकी वोल्टता अज्ञात है, इसलिए KVL उसे बचाते हुए दोनों मेशों के चारों ओर एक साथ लगता है" });
    K.ladder(g, [{ x: -3, kind: 'V' }, { x: 0, kind: 'I', pal: 'red' }, { x: 3, kind: 'R' }], [{ x0: -3, x1: 0, kind: 'R' }, { x0: 0, x1: 3, kind: 'R' }], { nodes: [[0, YT], [0, YB]] });
    const lp = asm('smLoops', root, { title: "मेश धाराएँ", sub: `i₁ = ${fmt(M.SMI[0])} A, i₂ = ${fmt(M.SMI[1])} A; i₂ − i₁ = ${M.SM.Is} A, यानी स्रोत` });
    K.loop(lp, [-1.5, 0], 0.7); K.loop(lp, [1.5, 0], 0.7);
    const sm = asm('smBoundary', root, { title: "सुपरमेश", sub: "बाहरी लूप: दोनों मेश, धारा स्रोत को छोड़कर" });
    K.outline(sm, [[-2.6, 1.2], [2.6, 1.2], [2.6, -1.2], [-2.6, -1.2]]);
    mark(`${M.SM.V} V`, () => S.P(-3.75, 0)); mark(`${M.SM.R1} Ω`, () => S.P(-1.5, YT + 0.5)); mark(`${M.SM.Is} A`, () => S.P(0.62, 0.4), "vec red"); mark(`${M.SM.R2} Ω`, () => S.P(1.5, YT + 0.5)); mark(`${M.SM.R3} Ω`, () => S.P(3.65, 0));
    mark(`<i>i</i><sub>1</sub>`, () => S.P(-1.5, 0), "vec blue"); mark(`<i>i</i><sub>2</sub>`, () => S.P(1.5, 0), "vec blue");
  }

  // ---------- 3.6 choosing a method: the mesh circuit seen both ways ----------
  {
    const [cx, cy] = SPOT.choose;
    meshCircuit([cx - 3.6, cy], 'chNodal', "नोडीय: एक समीकरण", `एक अज्ञात नोड (${fmt(M.MEV)} V); दायाँ नोड ${M.ME.V2} V स्रोत से तय है`, { loops: false, unit: 0.62 });
    meshCircuit([cx + 3.6, cy], 'chMesh', "मेश: दो समीकरण", "दो मेश धाराएँ", { node: false, unit: 0.62 });
  }

  return { labels, update(s) { for (const u of updates) u(s.c); } };
}
