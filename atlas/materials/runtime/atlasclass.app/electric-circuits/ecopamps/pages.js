// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Operational amplifiers', sub: 'the ideal op amp and the circuits built on it',
    body: `
      <p class="lede">An operational amplifier is a chip with two inputs and one output that amplifies the <i>difference</i> between its inputs by an enormous factor. On its own that is almost useless. Wrapped in a few resistors that feed some of the output back to the input, it becomes an amplifier whose gain is set by the resistors alone.</p>
      <p>The figure is the most common example, an <b>inverting amplifier</b>: with a ${INV.Rs} kΩ and a ${INV.Rf} kΩ resistor, the output is the input multiplied by ${g(M.G_INV)}, exactly, whatever the chip’s own gain.</p>
      <p>The name comes from the analog computers of the 1940s, where these amplifiers performed mathematical <i>operations</i>: adding, subtracting, scaling, integrating. The chapter covers:</p>
      <ul class="rules">
        <li>the op amp itself and its transfer curve;</li>
        <li>the <b>ideal op amp</b> and the two rules that make analysis easy;</li>
        <li>the <b>inverting</b>, <b>summing</b>, <b>non-inverting</b> and <b>difference</b> amplifiers;</li>
        <li>where the ideal model breaks: <b>saturation</b> and finite gain.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: 'An inverting amplifier',
  },
  {
    kicker: '5.1', title: 'The op amp', sub: 'a huge gain between two rails',
    body: `
      <p class="lede">An op amp has an <b>inverting input</b> (−), a <b>non-inverting input</b> (+) and an output, plus two power-supply terminals, here ±${M.VCC} V. Within its limits, the output is</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>where <i>A</i>, the <b>open-loop gain</b>, is very large: around ${tex.inline(String.raw`2\times10^{5}`)} for a general-purpose op amp. Its input resistance is very large too (megohms to teraohms) and its output resistance small (tens of ohms).</p>
      <p>The output can’t go beyond the supplies. The graph plots <i>v<sub>o</sub></i> against the input difference <i>v<sub>d</sub></i>, in <b>microvolts</b>. The op amp is linear only while |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV. Outside that window it <b>saturates</b> at a rail (real op amps stop a little short of the rails).</p>
      <p>Sixty microvolts is less than the noise in most circuits. Used on its own (<b>open loop</b>), an op amp just slams from one rail to the other: a comparator. Every linear op-amp circuit therefore uses <b>negative feedback</b>, a path from the output back to the − input, which holds <i>v<sub>d</sub></i> in that tiny window automatically.</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: 'The symbol and the transfer curve',
  },
  {
    kicker: '5.2', title: 'The ideal op amp', sub: 'two rules',
    body: `
      <p class="lede">The <b>ideal op amp</b> takes the limits: infinite gain, infinite input resistance, zero output resistance. Two rules follow, and they are nearly all of op-amp analysis.</p>
      <ol class="rules">
        <li><b>No current flows into either input:</b> <i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0.</li>
        <li><b>With negative feedback, the inputs are at the same voltage:</b> <i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>. The output does whatever it must to make this so. (A finite output with infinite gain needs <i>v<sub>d</sub></i> = 0.) This is the <b>virtual short</b>: the inputs are at one voltage, though no current passes between them.</li>
      </ol>
      <p>The figure is the simplest feedback circuit, a <b>voltage follower</b>. The output is wired to the − input, so <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>; the source drives the + input, so <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. Rule 2 gives <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>: a gain of 1.</p>
      <p>A gain of 1 sounds pointless, but by rule 1 the follower draws <b>no current</b> from the source, while its output can supply whatever the load needs. It is a <b>buffer</b>: it copies a voltage from a source that can’t supply current (a sensor, a divider) to a load that needs it, without loading the source.</p>
      <p>The method for every circuit on the following pages: apply rule 2 to find the input voltages, apply rule 1 with KCL at the − input, and solve for <i>v<sub>o</sub></i>.</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: 'A voltage follower and the two rules',
  },
  {
    kicker: '5.3', title: 'The inverting amplifier', sub: 'v_o = −(R_f/R_s)v_s',
    body: `
      <p class="lede">The input goes through <i>R<sub>s</sub></i> to the − input; <i>R<sub>f</sub></i> feeds the output back to it; the + input is grounded.</p>
      <p>By rule 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0: the − input is a <b>virtual ground</b> (red), at 0 V without being connected to ground. By rule 1, all the current through <i>R<sub>s</sub></i> continues through <i>R<sub>f</sub></i>. KCL at the − input:</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p>With <i>R<sub>s</sub></i> = ${INV.Rs} kΩ and <i>R<sub>f</sub></i> = ${INV.Rf} kΩ the gain is <b>${g(M.G_INV)}</b>: a ${M.IN_AMP} V sine in becomes a ${g(Math.abs(M.G_INV) * M.IN_AMP)} V sine out, flipped. Any gain is available by choosing two resistors, and it doesn’t depend on the op amp’s own gain (as long as that is large).</p>
      <p>The source sees an <b>input resistance</b> of <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ, since one end of <i>R<sub>s</sub></i> is at virtual ground. That is the inverting amplifier’s weakness: it loads its source. The output, though, can drive any load (within the op amp’s current limit) without the gain changing.</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: 'Gain −5, set by two resistors',
  },
  {
    kicker: '5.4', title: 'The summing amplifier', sub: 'adding voltages with weights',
    body: `
      <p class="lede">Give the virtual ground several input resistors. Each input’s current, <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i>, flows into the node independently (the node is held at 0 V, so the inputs don’t interact), and all of it leaves through <i>R<sub>f</sub></i>:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>The figure uses it as a <b>3-bit digital-to-analog converter</b>. Each input is a bit, 0 V or 1 V, through ${SUM.R[0]}, ${SUM.R[1]} and ${SUM.R[2]} kΩ, with <i>R<sub>f</sub></i> = ${SUM.Rf} kΩ, so the weights are ${M.W.map(w => g(w)).join(', ')}: each bit counts twice the one before, as in binary.</p>
      <p>For the code ${bits(M.EX4)} (5):</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [['<i>v<sub>o</sub></i> (V)', ...M.CODES.map(v => g(v))]])}
      <p>Eight codes, eight evenly spaced outputs, ${g(-M.CODES[1])} V apart. Real converters use more bits (and usually a ladder of equal resistors, which is easier to make accurately), but the idea is this one. With all the weights equal, the same circuit is an <b>audio mixer</b>.</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: 'A 3-bit converter',
  },
  {
    kicker: '5.5', title: 'The non-inverting amplifier', sub: 'v_o = (1 + R_f/R_s)v_s',
    body: `
      <p class="lede">Swap the roles: the input drives the + terminal directly, and the feedback divider <i>R<sub>f</sub></i>, <i>R<sub>s</sub></i> goes from the output to ground, with the − input at its middle.</p>
      <p>By rule 2, <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>. By rule 1, the divider carries no other current, so <i>v</i><sub>−</sub> is the divider’s output:</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p>With <i>R<sub>s</sub></i> = ${NON.Rs} kΩ and <i>R<sub>f</sub></i> = ${NON.Rf} kΩ the gain is <b>${g(M.G_NON)}</b>, and the output is <b>in phase</b> with the input. The gain is at least 1; with <i>R<sub>f</sub></i> = 0 (or <i>R<sub>s</sub></i> removed) it is exactly 1, the voltage follower of 5.2.</p>
      <p>The big advantage over the inverting amplifier: the source connects only to the + input, which draws no current, so the <b>input resistance is infinite</b> (in practice, enormous). The non-inverting amplifier amplifies a weak source without loading it.</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', '−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>', '1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>'], ['phase', 'inverted', 'in phase'], ['input resistance', '<i>R<sub>s</sub></i>', '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: 'Gain 4, in phase',
  },
  {
    kicker: '5.6', title: 'The difference amplifier', sub: 'amplify v₂ − v₁, ignore what they share',
    body: `
      <p class="lede">Feed one input to each terminal through matched dividers and the op amp amplifies their difference. With <i>R</i><sub>1</sub> on the − side, <i>R</i><sub>2</sub> its feedback, and <i>R</i><sub>3</sub>, <i>R</i><sub>4</sub> the divider on the + side, superposition gives</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p>With <i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ and <i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ, the gain is ${DIF.R2 / DIF.R1}. Inputs of ${DIF.v1} V and ${DIF.v2} V give ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>.</p>
      <p>What the inputs have in common, their <b>common-mode</b> voltage, is rejected: ${g(5)} V on both inputs gives ${g(M.DIF_CM)} V out. In the figure the two blue inputs drift up and down together while their small difference oscillates; the red output follows only the difference.</p>
      <p>That is how a sensor’s small signal is pulled out of the noise it picks up on both of its wires, as in an electrocardiogram or a strain-gauge bridge. The rejection depends on the resistor ratios matching; integrated <b>instrumentation amplifiers</b> package matched resistors with buffers on each input.</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: 'A difference amplifier',
  },
  {
    kicker: '5.7', title: 'Saturation and finite gain', sub: 'where the ideal model ends',
    body: `
      <p class="lede">The ideal rules hold only while the output stays between the rails. Ask the gain-${g(M.G_INV)} amplifier for more than ±${M.VCC} V and it can’t deliver: the output <b>clips</b>, flattening at the rails.</p>
      <p>Clipping starts when the input amplitude reaches ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b>. In the figure the input grows past that and back; the grey curve is what the gain asks for, the red one what the op amp gives. A clipped sine is rich in harmonics, which is the harsh sound of an overdriven guitar amplifier.</p>
      <p>The ideal model also assumes infinite gain. With a finite open-loop gain <i>A</i>, KCL at the − input (now not quite 0 V) gives</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(['<i>A</i>', ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>With a typical <i>A</i> the error is a few parts per hundred thousand, smaller than the resistors’ tolerance. That is the bargain of negative feedback: trade the op amp’s huge, imprecise gain for a smaller one set by precise passive parts. Other limits (output current, slew rate, gain falling at high frequency) appear in electronics courses.</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: 'An output clipped at the rails',
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: 'An op amp with two resistors: R_s from the input, R_f from the output back to the − input.', facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: 'Blue: the input. Red: the output, five times larger and inverted.', facts: () => [['in', `${M.IN_AMP} V peak`], ['out', `${g(Math.abs(M.G_INV) * M.IN_AMP)} V peak`]] },
  oaSymbol: { text: 'The op amp symbol. Supplies are often left off drawings, but they set the output’s limits.', facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: 'v_o against v_d. Linear only in a window of microvolts; flat at the rails beyond.', facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: 'The output wired back to the − input: negative feedback, gain 1.', facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: 'Rule 1: the inputs draw no current.', facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: 'Rule 2: with negative feedback the two inputs sit at the same voltage.', facts: () => [['v₊ − v₋', '0']] },
  ivCircuit: { text: 'The inverting amplifier.', facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: 'The − input: held at 0 V by the feedback, though not connected to ground.', facts: () => [['v₋', '0 V'], ['input resistance', `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: 'Input and output against time.', facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: 'Three weighted inputs into one virtual ground.', facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: 'The bits, counting 000 to 111. A filled dot is 1 V.', facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: 'The output for every code: equal steps.', facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: 'The non-inverting amplifier.', facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: 'In phase, four times larger.', facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: 'The difference amplifier, with matched ratios.', facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ['common mode out', `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: 'Two inputs drifting together (blue) and the output (red), which follows only their difference.', facts: s => { const d = M.dd6(s.c); return [['v₂ − v₁', `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: 'The output can’t pass the supply voltages.', facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: 'Gain times input: what the ideal model predicts.', facts: s => [['input peak', `${r(M.amp7(s.c))} V`], ['asked for', `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: 'The real output: clipped once the input passes 2.4 V.', facts: s => { const a = M.amp7(s.c); return [['input peak', `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};
