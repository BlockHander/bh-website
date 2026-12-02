// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Circuit variables and elements', sub: 'charge, current, voltage, power and the parts that use them',
    body: `
      <p class="lede">A circuit is a closed path for charge. A source pushes charge around it; the other elements use the energy the charge carries. Circuit analysis asks for two numbers at every element: the <b>voltage</b> across it and the <b>current</b> through it.</p>
      <p>The figure is the smallest circuit there is: a ${M.OPEN.V} V source and a ${M.OPEN.R} Ω resistor. The source holds its top terminal ${M.OPEN.V} V above its bottom one. The resistor lets through ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b>, and it turns ${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> into heat.</p>
      <p>This chapter sets up the language of the rest of the course:</p>
      <ul class="rules">
        <li><b>charge and current</b>, and which way current is counted;</li>
        <li><b>voltage and power</b>, and the sign convention that says whether an element absorbs or delivers power;</li>
        <li><b>energy</b>, the integral of power;</li>
        <li><b>ideal sources</b>, independent and dependent;</li>
        <li><b>resistors</b> and Ohm’s law;</li>
        <li><b>power balance</b>: in any circuit the powers add up to zero.</li>
      </ul>
      <p>The course is the first circuits class of an electrical or computer engineering degree (often called Circuit Analysis or Electric Circuits I), usually taken alongside calculus and differential equations.</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: 'A source, a resistor and a current',
  },
  {
    kicker: '1.1', title: 'Charge and current', sub: 'current is the rate charge flows',
    body: `
      <p class="lede">Electric <b>charge</b> <i>q</i> is measured in coulombs (C). An electron carries −<i>e</i>, where <i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C exactly.</p>
      <p><b>Current</b> is the rate at which charge passes a point, in amperes (A): 1 A = 1 C/s.</p>
      <div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
      <p>One ampere is 1/<i>e</i> ≈ ${sci(M.PER_AMP)} electrons a second. The wire on the left carries ${M.WIRE_I} A, so about ${sci(M.WIRE_N)} electrons cross the red slice each second.</p>
      <p>In a metal the moving charges are electrons, which drift from − to +. By convention, though, current is counted as the flow of <b>positive</b> charge, the opposite way. Every arrow labeled <i>i</i> in this course is a <b>reference direction</b>: if the current really flows the other way, <i>i</i> comes out negative.</p>
      <p>On the graph, ${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC. Its slope is the current, ${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA. At <i>t</i> = ${M.T1} s, <i>q</i> = ${f(M.q1(M.T1))} mC and <i>i</i> = ${f(M.i1(M.T1))} mA: the charge keeps rising, but more and more slowly.</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: 'Charge through a wire, and its rate',
  },
  {
    kicker: '1.2', title: 'Voltage and power', sub: 'the passive sign convention',
    body: `
      <p class="lede"><b>Voltage</b> is the energy per unit charge gained or lost between two points, in volts (V): 1 V = 1 J/C. It is always measured <i>across</i> an element, from its + terminal to its − terminal.</p>
      <div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
      <p><b>Power</b> is the rate energy is used, in watts (W): 1 W = 1 J/s = 1 V·A. Whether <i>vi</i> is power absorbed or delivered depends on how the reference arrow and the + sign are placed, so the course fixes a rule.</p>
      <p><b>The passive sign convention.</b> When the reference current enters the element’s + terminal, <i>p</i> = <i>vi</i> is the power the element <b>absorbs</b>. When it enters the − terminal, use <i>p</i> = −<i>vi</i>.</p>
      <ul class="rules">
        <li>Element A: current enters +, so <i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>. Positive: it absorbs power, like a resistor or a charging battery.</li>
        <li>Element B: current leaves +, so <i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>. Negative absorbed power is power <b>delivered</b>: B is acting as a source.</li>
      </ul>
      <p>The same element can do either. A phone battery absorbs power while it charges and delivers it while the phone runs: only the current’s direction changes.</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: 'Absorbing and delivering',
  },
  {
    kicker: '1.3', title: 'Energy', sub: 'the area under the power curve',
    body: `
      <p class="lede">Power is the rate of energy; energy is power accumulated over time.</p>
      <div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
      <p>On the left is the power drawn by a heater (hypothetical): ${M.HI3} kW for the first hour, ${M.LO3} kW for the second. The red area under <i>p</i> is the energy used; on the right, <i>w</i>(<i>t</i>) climbs with slope <i>p</i>:</p>
      <div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
      <p>Utilities bill in <b>kilowatt-hours</b>: 1 kWh = (1000 J/s)(3600 s) = 3.6 MJ, so the heater used ${g(M.MJ3, 1)} MJ. At a price of $${M.PRICE3.toFixed(2)}/kWh (hypothetical), that is $${(M.W3 * M.PRICE3).toFixed(2)}.</p>
      <p>When the power varies smoothly, integrate. An element with <i>v</i> = ${M.V3B} V and <i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A absorbs ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W, and over all time</p>
      <div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: 'Power, and the energy it adds up to',
  },
  {
    kicker: '1.4', title: 'Ideal sources', sub: 'independent and dependent',
    body: `
      <p class="lede">An <b>ideal voltage source</b> holds a set voltage across its terminals whatever current flows through it. An <b>ideal current source</b> pushes a set current whatever voltage that takes.</p>
      <p>On the graph each is a line in the <i>i</i>–<i>v</i> plane. The ${M.VS4} V source (red) is horizontal: <i>v</i> = ${M.VS4} V for any <i>i</i>. The ${M.IS4} A source (blue) is vertical. Connect a load resistor <i>R</i> and the circuit sits where the source’s line meets the load line <i>v</i> = <i>Ri</i>. As <i>R</i> changes, the voltage source’s point slides along its line (the load chooses the current) and the current source’s point slides up and down its line (the load chooses the voltage).</p>
      <p>A <b>dependent</b> (controlled) source, drawn as a diamond, is set by a voltage <i>v<sub>x</sub></i> or current <i>i<sub>x</sub></i> somewhere else in the circuit. There are four kinds:</p>
      <ul class="rules">
        <li>voltage-controlled voltage source: <i>v</i> = <i>μv<sub>x</sub></i> (<i>μ</i> in V/V);</li>
        <li>current-controlled voltage source: <i>v</i> = <i>ri<sub>x</sub></i> (<i>r</i> in Ω);</li>
        <li>voltage-controlled current source: <i>i</i> = <i>gv<sub>x</sub></i> (<i>g</i> in siemens, S = A/V);</li>
        <li>current-controlled current source: <i>i</i> = <i>βi<sub>x</sub></i> (<i>β</i> in A/A).</li>
      </ul>
      <p>Dependent sources model transistors and amplifiers. A bipolar transistor, for example, behaves much like a current-controlled current source with <i>β</i> around ${M.DEP4.beta} to a few hundred.</p>
      <p>Two connections are never allowed: ideal voltage sources of different values in parallel, and ideal current sources of different values in series. Each would contradict itself.</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: 'Source symbols and their lines',
  },
  {
    kicker: '1.5', title: 'Resistance and Ohm’s law', sub: 'v = iR',
    body: `
      <p class="lede">A <b>resistor</b> opposes current. In an ideal (linear) resistor the voltage is proportional to the current, by <b>Ohm’s law</b>:</p>
      <div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
      <p><i>R</i> is in ohms (Ω = V/A); the <b>conductance</b> <i>G</i> is in siemens (S). On the graph, each resistor is a straight line through the origin with slope <i>G</i>: the ${M.RS5[0]} Ω line is steepest, the ${M.RS5[2]} Ω line flattest. The current reverses when the voltage does.</p>
      <p>Two limits come up all the time: a <b>short circuit</b> (<i>R</i> = 0, so <i>v</i> = 0 for any current) and an <b>open circuit</b> (<i>R</i> = ∞, so <i>i</i> = 0 for any voltage).</p>
      <p>A wire’s resistance grows with its length <i>L</i> and shrinks with its cross-section <i>A</i>: <i>R</i> = <i>ρL</i>/<i>A</i>. Copper’s resistivity at 20 °C is ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m, so ${M.WIRE5.L} m of ${M.WIRE5.d * 1e3}.0 mm-diameter wire has</p>
      <div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
      <p>The power a resistor absorbs follows from <i>p</i> = <i>vi</i>:</p>
      <div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
      <p>It is never negative: a resistor can only absorb power, turning it into heat.</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: 'Three resistors’ i–v lines',
  },
  {
    kicker: '1.6', title: 'Power balance', sub: 'the powers in a circuit add to zero',
    body: `
      <p class="lede">Energy is conserved, so at every instant the power delivered in a circuit equals the power absorbed. With the passive sign convention that becomes one equation:</p>
      <div class="eq">${tex(String.raw`\sum p = 0`)}</div>
      <p>The figure has a ${M.BAL.V} V source with ${M.BAL.R1} Ω and ${M.BAL.R2} Ω resistors. Both resistors connect between the same two <b>nodes</b>, the top wire and the bottom wire, so each has the full ${M.BAL.V} V across it:</p>
      <ul class="rules">
        <li>${M.BAL.R1} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A, <i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W;</li>
        <li>${M.BAL.R2} Ω: <i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A, <i>p</i> = ${M.P62} W;</li>
        <li>the source supplies both: ${M.IS6} A out of its + terminal. Its reference current entering + is −${M.IS6} A, so <i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W.</li>
      </ul>
      <div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
      <p>Checking that the powers sum to zero is the standard test of a finished analysis: a sign error or a wrong current almost always breaks the balance.</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: 'Power delivered and absorbed',
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: 'An ideal voltage source: the long side of the circle is +. It keeps 12 V between its terminals.', facts: () => [['v', `${M.OPEN.V} V`], ['i out of +', `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: 'Ohm’s law sets the current: i = v/R.', facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: 'Red dots are positive charge going the way the current is counted: out of the source’s + terminal, through the resistor, back to −.', facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: 'Current is how much charge crosses the red slice each second.', facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: 'Each electron carries −1.602 × 10⁻¹⁹ C and drifts toward the + end, against the conventional current.', facts: () => [['charge', '−e']] },
  cuArrow: { text: 'Conventional current: the direction positive charge would move. An arrow is a reference; a negative value means the other way.', facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC: the total charge that has passed.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA.`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: 'The tangent to q at the moving time. Its slope, in mC/s, equals the current in mA.', facts: s => { const t = M.t1(s.c); return [['slope of q', `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: 'The reference current enters the + terminal: the passive convention, so p = vi.', facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W (absorbs)`]] },
  pwB: { text: 'The reference current leaves the + terminal, so p = −vi: negative absorbed power, which means B delivers.', facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W (delivers)`]] },
  enP: { text: 'The heater’s power: a step down after the first hour.', facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: 'The area under p from 0 to t: the energy used so far.', facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: 'w(t) = ∫p dt. Its slope is the power, steeper while the heater is on high.', facts: () => [['total', `${M.W3} kWh`], ['in joules', `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: 'The current moment on both graphs.', facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: 'Independent sources: the value is fixed by the source itself.', facts: () => [['voltage source', `${M.VS4} V`], ['current source', `${M.IS4} A`]] },
  srcDep: { text: 'Dependent sources: their value is a multiple of a voltage or current elsewhere.', facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: 'v = 6 V for every current: the voltage source’s characteristic.', facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: 'i = 2 A for every voltage: the current source’s characteristic.', facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: 'A resistor’s line, v = Ri. The circuit sits where it crosses the source’s line.', facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ['with 6 V', `${r(M.VS4 / R)} A`], ['with 2 A', `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: 'The steepest line: the most current for a given voltage.', facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: 'i = v/4: a quarter of an ampere for every volt.', facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: 'The flattest line: the most resistance.', facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: 'The source delivers the power both resistors use.', facts: () => [['i out of +', `${M.IS6} A`], ['p (absorbed)', `${f(M.PS6, 0)} W`]] },
  balR1: { text: '12 V across 4 Ω.', facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: '12 V across 6 Ω.', facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: 'Each wire is one node: everything joined by ideal wire is at one voltage.', facts: () => [['node voltage', `${M.BAL.V} V`]] },
  balBars: { text: 'Power absorbed by each element. The source’s bar is negative: it delivers.', facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', '0 W']] },
};
