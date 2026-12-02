// Chapter 1, page by page: open-channel flow (rivers, canals, spillways). Text and charts on the left page; on the
// right, the camera, the lit thing and the scene. It builds on Fluids (Bernoulli, the momentum equation) and does not
// repeat them. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [SL, FA] = M.STREAMS, G = M.GATE, J = M.JUMP, C = M.CH, Wr = M.WEIR;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Open channels', sub: 'water with a free surface',
    body: `
      <p class="lede">In a pipe the water fills the cross-section and pressure drives it. In a river, a canal or a spillway the top is open to the air: <b>gravity</b> drives the flow, and the depth is free to change.</p>
      <p>That freedom is what makes channels interesting. The same discharge can run fast and shallow or slow and deep, and switching from one to the other can be violent. In the figure, water comes in ${f(J.y1, 1)} m deep at ${f(J.V1, 0)} m/s, and suddenly stands up into a turbulent roller ${f(J.y2)} m deep: a <b>hydraulic jump</b>.</p>
      <p>This chapter uses two tools from Fluids, energy along the flow (Bernoulli) and the momentum balance on a control volume, plus one new number: the <b>Froude number</b>, which compares the flow’s speed with the speed of a surface wave.</p>
      <p class="hintline">Shown at a quarter of real speed, depths three times taller than they are. Click the water to see its numbers.</p>`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: 'Fast and shallow, then slow and deep',
  },
  {
    kicker: '1.1', title: 'The Froude number', sub: 'can a ripple travel upstream?',
    body: `
      <p class="lede">Drop a pebble in still water <i>y</i> deep and the ripple spreads at the shallow-water wave speed ${tex.inline(String.raw`c = \sqrt{gy}`)}. In a stream it is also carried along at the flow speed <i>V</i>. Their ratio is the <b>Froude number</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>On the slow stream (Fr &lt; 1, <b>subcritical</b>) the upstream edge of each ring still creeps upstream at ${f(-SL.up)} m/s: what happens downstream can be felt upstream. On the fast one (Fr &gt; 1, <b>supercritical</b>) every ring is swept away; the rings fill a wedge of half-angle ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}°, like a sonic boom’s cone.</p>
      <p>So a subcritical flow is controlled from downstream (a dam, a gate), a supercritical one from upstream.</p>`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: 'Ripples on a slow stream and a fast one',
  },
  {
    kicker: '1.2', title: 'Specific energy', sub: 'one discharge, two depths',
    body: `
      <p class="lede">Measured from the channel bed, the energy per unit weight of the flow is its depth plus its velocity head. With discharge <i>q</i> per metre of width, <i>V</i> = <i>q</i>/<i>y</i>:</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p>For <i>q</i> = ${f(M.Q1, 1)} m²/s the curve has a least value. Setting <i>dE</i>/<i>dy</i> = 0 gives the <b>critical depth</b>, where Fr = 1:</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>Any larger <i>E</i> can be carried at two <b>alternate depths</b>, one subcritical and one supercritical. A sluice gate trades one for the other with almost no loss: ${f(G.y1, 3)} m at ${f(G.V1)} m/s upstream (Fr ${f(G.Fr1)}), ${f(G.y2, 3)} m at ${f(G.V2)} m/s below the gate (Fr ${f(G.Fr2)}), both with <i>E</i> = ${f(G.E, 1)} m.</p>
      <p>The jet leaving the gate contracts to about ${G.Cc} of the opening, so the gate stands ${f(G.a, 2)} m above the bed.</p>`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: 'The specific-energy curve, and a sluice gate',
  },
  {
    kicker: '1.3', title: 'The hydraulic jump', sub: 'momentum decides, energy is lost',
    body: `
      <p class="lede">When fast, shallow flow meets slower water downstream it cannot ease into it. It jumps. Energy is not conserved through the roller, but the momentum balance from Fluids still holds: per metre of width, the hydrostatic pushes on the two ends change the momentum flux. That gives the <b>conjugate depth</b>:</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>Here <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m at ${f(J.V1, 0)} m/s, so Fr<sub>1</sub> = ${f(J.Fr1)} and <i>y</i><sub>2</sub> = ${f(J.y2, 3)} m, flowing at ${f(J.V2)} m/s (Fr<sub>2</sub> = ${f(J.Fr2)}).</p>
      <p>The energy line drops from ${f(J.E1, 3)} m to ${f(J.E2, 3)} m. The head lost is</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>${f(J.frac * 100, 0)}% of the incoming energy, about ${f(J.power / 1000, 1)} kW for every metre of width, turned into turbulence and heat. That is why spillways end in stilling basins: a jump is the safest place to throw energy away.</p>`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: 'The energy line drops across the jump',
  },
  {
    kicker: '1.4', title: 'Uniform flow', sub: 'Manning’s equation',
    body: `
      <p class="lede">Far from gates and jumps a long channel settles to a steady depth, the <b>normal depth</b>, where the pull of gravity down the slope <i>S</i> just balances friction on the wetted walls. Engineers size channels with Manning’s empirical formula (SI units):</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p>The <b>hydraulic radius</b> <i>R</i><sub>h</sub> is the flow area over the <b>wetted perimeter</b>. For this concrete channel (<i>n</i> = ${C.n}), ${f(C.b, 1)} m wide, ${f(C.y, 1)} m deep, falling ${f(C.S * 1000, 0)} m per km: <i>A</i> = ${f(C.A, 1)} m², <i>P</i> = ${f(C.P, 1)} m, <i>R</i><sub>h</sub> = ${f(C.R, 3)} m, so <i>V</i> = ${f(C.V)} m/s and <i>Q</i> = ${f(C.Q)} m³/s, subcritical (Fr = ${f(C.Fr)}).</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: 'depth y (m)', ylabel: 'discharge Q (m³/s)', cursors: ['manning'], label: 'Discharge against depth in the channel: Q rises faster than y', h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">The depth rises and falls; the readout follows.</p>`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: 'Flow area and wetted perimeter',
  },
  {
    kicker: '1.5', title: 'Measuring the flow', sub: 'a sharp-crested weir',
    body: `
      <p class="lede">To measure a channel’s discharge, make it pour over a thin plate. The water upstream is nearly still; over the crest it accelerates, as Bernoulli says, and integrating the speed √(2<i>gh</i>) over the depth of the overflow gives the <b>weir equation</b>:</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i> is the head above the crest, read at least 4<i>H</i> upstream, before the surface draws down. <i>C</i><sub>d</sub> ≈ ${Wr.Cd} accounts for the contraction of the falling sheet (the <b>nappe</b>). For a crest ${f(Wr.b, 1)} m wide and <i>H</i> = ${f(Wr.H, 1)} m, <i>Q</i> = ${f(Wr.Q, 3)} m³/s.</p>
      <p>Because <i>Q</i> grows as <i>H</i><sup>3/2</sup>, a gauge reading a centimeter wrong at small heads matters: doubling the head multiplies the discharge by 2<sup>3/2</sup> = ${f(2 ** 1.5)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: 'head H (m)', ylabel: 'discharge Q (m³/s)', cursors: ['weir'], label: 'Weir discharge against head: Q grows as H to the three halves', h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: 'Water over a sharp-crested weir',
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `A hydraulic jump turns fast, shallow flow into slow, deep flow over a few depths of channel. The discharge is the same on both sides; the momentum balance sets the depths, and the roller dissipates the difference in energy.`,
    facts: () => [['q = y₁V₁ = y₂V₂', `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ['head lost', `${f(J.loss, 3)} m`]] },
  eline: { text: `The energy line sits a velocity head V²/2g above the water surface. Across the jump it drops: the energy goes into the turbulent roller.`,
    facts: () => [['E₁ = y₁ + V₁²/2g', `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ['E₂ = y₂ + V₂²/2g', `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ['E₁ − E₂', `${f(J.E1 - J.E2, 3)} m`], ['(y₂ − y₁)³ / 4y₁y₂', `${f(J.loss, 3)} m`]] },
  slow: { text: `Subcritical: the waves outrun the stream, so a disturbance reaches upstream. Its rings are lopsided but still enclose the pebble.`,
    facts: () => [['c = √(gy)', `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ['upstream edge moves', `${f(-SL.up)} m/s upstream`], ['Fr', f(SL.Fr)]] },
  fast: { text: `Supercritical: the stream outruns the waves, so every ring is carried downstream and nothing reaches upstream. The rings stay inside a wedge.`,
    facts: () => [['c = √(gy)', `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ['Fr', f(FA.Fr)], ['wedge half-angle sin⁻¹(1/Fr)', `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `The curve E(y) for one discharge. The upper branch is subcritical (mostly depth), the lower supercritical (mostly velocity head). They meet at the critical depth, the least energy that can carry q.`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ['y_c = (q²/g)^(1/3)', `${f(M.YC, 3)} m`], ['E_min = 1.5 y_c', `${f(M.EMIN, 3)} m`], ['V at y_c = √(g y_c)', `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `A vertical line at one energy crosses the curve twice: the two alternate depths. With no loss, a gate or a smooth drop can switch the flow from one to the other.`,
    facts: () => [['E', `${f(G.E, 1)} m`], ['deep: y, V, Fr', `${f(G.y1, 3)} m, ${f(G.V1)} m/s, ${f(G.Fr1)}`], ['shallow: y, V, Fr', `${f(G.y2, 3)} m, ${f(G.V2)} m/s, ${f(G.Fr2)}`]] },
  gate: { text: `Water piles up behind the gate (subcritical) and shoots out under it (supercritical). The energy line stays level: a well-made gate loses very little.`,
    facts: () => [['upstream', `${f(G.y1, 3)} m at ${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m at ${f(G.V2)} m/s`], ['contraction C_c', G.Cc], ['opening y₂ / C_c', `${f(G.a, 3)} m`]] },
  section: { text: `The flow area is the water’s cross-section. For a rectangular channel it is b·y.`,
    facts: () => [['b', `${f(C.b, 1)} m`], ['y (normal depth)', `${f(C.y, 1)} m`], ['A = by', `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ['Q = VA', `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `Friction acts where water touches the channel: the bed and both walls, b + 2y. The free surface rubs only on air and does not count.`,
    facts: () => [['P = b + 2y', `${f(C.P, 1)} m`], ['R_h = A/P', `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ['V = R^(2/3)S^(1/2)/n', `${f(C.V, 3)} m/s`]] },
  weir: { text: `The weir makes the flow pass through critical depth at a known place, so the discharge depends only on the head above the crest.`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `The head is measured from the crest level up to the undisturbed water surface, far enough upstream that the surface hasn’t started to drop toward the crest.`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ['gauge at least', `${f(Wr.gauge, 1)} m upstream`]] },
};
