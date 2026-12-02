// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'First-order circuits', sub: 'capacitors, inductors and the exponential',
    body: `
      <p class="lede">Resistors respond instantly: change the voltage and the current changes at once. Capacitors and inductors don’t. A capacitor stores energy in an electric field and an inductor in a magnetic field, and stored energy can’t change in zero time. So when a switch is thrown, a circuit containing one of them takes time to settle, and the way it settles is always the same curve: an exponential.</p>
      <p>The figure closes a switch that connects ${ST.Vs} V, through ${ST.R / 1e3} kΩ, to a ${ST.C * 1e6} µF capacitor holding ${ST.V0} V. The capacitor’s voltage climbs toward ${ST.Vs} V, fast at first and then ever more slowly, and is within 5% of the end after ${g(3 * M.TAU_ST)} ms.</p>
      <p>A circuit with one capacitor or one inductor (after combining any that can be combined) is described by a first-order differential equation: a <b>first-order circuit</b>. The chapter covers:</p>
      <ul class="rules">
        <li>the <b>capacitor</b> and the <b>inductor</b>, and series and parallel combinations;</li>
        <li>the <b>natural response</b> of RC and RL circuits, and the <b>time constant</b>;</li>
        <li>the <b>step response</b>, and a shortcut that solves any first-order circuit;</li>
        <li>a capacitor fed a <b>square wave</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: 'A capacitor charging through a resistor',
  },
  {
    kicker: '6.1', title: 'The capacitor', sub: 'i = C dv/dt',
    body: `
      <p class="lede">A capacitor is two conductors separated by an insulator. A voltage <i>v</i> across it puts charge +<i>q</i> on one plate and −<i>q</i> on the other, in proportion: <i>q</i> = <i>Cv</i>. The constant <i>C</i> is the <b>capacitance</b>, in farads (F); practical values run from picofarads to millifarads.</p>
      <p>Current is the rate charge arrives, so differentiating <i>q</i> = <i>Cv</i>:</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>In the figure a source drives ${CAP.C * 1e6} µF with a voltage that ramps from 0 to ${CAP.Vp} V in ${CAP.T / 2} ms and back. On the way up, <i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s, so <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA; on the way down it is −${g(M.CAP_I)} mA. The current depends on how fast the voltage <i>changes</i>, not on the voltage itself.</p>
      <p>Three consequences:</p>
      <ul class="rules">
        <li>A constant voltage means no current: <b>in steady DC, a capacitor is an open circuit</b>.</li>
        <li>A sudden jump in voltage would need infinite current, so <b>a capacitor’s voltage can’t change instantaneously</b>.</li>
        <li>The energy stored is ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}: ${g(M.CAP_W)} µJ at ${CAP.Vp} V. An ideal capacitor stores energy and gives it back; it never dissipates any.</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: 'A capacitor driven by a ramp',
  },
  {
    kicker: '6.2', title: 'The inductor', sub: 'v = L di/dt',
    body: `
      <p class="lede">An inductor is a coil of wire. Current through it makes a magnetic field, and a changing field induces a voltage across the coil (Faraday’s law) that opposes the change:</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>The constant <i>L</i> is the <b>inductance</b>, in henrys (H); practical values run from nanohenrys to henrys. Everything about the inductor mirrors the capacitor, with voltage and current swapped.</p>
      <p>In the figure a source drives a current through ${IND.L * 1e3} mH that ramps from 0 to ${IND.Ip} A in ${IND.T / 2} ms and back. On the way up, <i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V; on the way down, −${g(M.IND_V)} V.</p>
      <ul class="rules">
        <li>A constant current means no voltage: <b>in steady DC, an inductor is a short circuit</b>.</li>
        <li><b>An inductor’s current can’t change instantaneously</b>; that would need infinite voltage. Break an inductor’s circuit suddenly and the voltage spikes until something arcs: the spark in a car’s ignition coil and the reason relays carry a diode across their coils.</li>
        <li>The energy stored is ${tex.inline(String.raw`w = \tfrac12 Li^2`)}: ${g(M.IND_W)} mJ at ${IND.Ip} A.</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', '<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>', '<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>'], ['energy', '½<i>Cv</i>²', '½<i>Li</i>²'], ['in steady DC', 'open circuit', 'short circuit'], ['can’t jump', 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: 'An inductor driven by a ramp',
  },
  {
    kicker: '6.3', title: 'Series and parallel', sub: 'the rules flip for capacitors',
    body: `
      <p class="lede">Capacitors in <b>parallel</b> share one voltage, so their charges add: <i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>. Parallel capacitances add like series resistances:</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p>Capacitors in <b>series</b> carry the same current, so they hold the same charge, and their voltages add: <i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>. Reciprocals add, like parallel resistances:</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>Two capacitors in series always make less than the smaller one. Inductors combine like resistors, because <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> is proportional to <i>L</i> just as <i>v</i> = <i>Ri</i> is proportional to <i>R</i>:</p>
      ${rows(['', 'series', 'parallel'], [['resistors, inductors', 'add', 'reciprocals add'], ['capacitors', 'reciprocals add', 'add'], [`${PA} and ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} and ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>With every capacitor (or inductor) combined into one, a circuit with resistors and sources and that one element is first order.</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: 'Capacitors in parallel and in series',
  },
  {
    kicker: '6.4', title: 'The RC natural response', sub: 'v = V₀e^(−t/τ)',
    body: `
      <p class="lede">A capacitor charged to ${RC.V0} V is switched at <i>t</i> = 0 onto a resistor. With no source, the circuit runs on its stored energy; how it does so is its <b>natural response</b>.</p>
      <p>KCL at the top node: the capacitor’s current plus the resistor’s current is zero.</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p>The <b>time constant</b> here is τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms. It has a clean meaning: after each τ the voltage is multiplied by 1/<i>e</i> ≈ 0.368. The starting slope, if it continued, would reach zero after exactly one τ (blue).</p>
      ${rows(['<i>t</i>', 'τ', '2τ', '3τ', '4τ', '5τ'], [['<i>v</i>/<i>V</i><sub>0</sub>', ...M.FRACS.map(x => g(x, 4))], ['<i>v</i> (V)', ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>The exponential never reaches zero, but after 5τ (${g(M.T4)} ms) it is under 1% of the start, and engineers call the transient over.</p>
      <p>The current is <i>v</i>/<i>R</i>: ${g(M.iRC(0))} mA at the start, decaying with the same τ. All ${g(M.W_RC)} mJ that the capacitor held (½<i>CV</i><sub>0</sub>²) ends up as heat in the resistor. A bigger <i>R</i> or <i>C</i> means a slower decay.</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: 'A capacitor discharging through a resistor',
  },
  {
    kicker: '6.5', title: 'The RL natural response', sub: 'i = I₀e^(−t/τ), τ = L/R',
    body: `
      <p class="lede">An inductor carrying ${RL.I0} A is left at <i>t</i> = 0 to drive its current through a ${RL.R} Ω resistor. Its current can’t jump, so it starts at ${RL.I0} A and dies away.</p>
      <p>KVL round the loop: the inductor’s voltage plus the resistor’s is zero.</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>Here τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms. Notice the difference from RC: a <b>larger</b> resistance makes the RL decay <b>faster</b>, because it drains the inductor’s energy more quickly for the same current.</p>
      <p>The resistor’s voltage, <i>Ri</i>, starts at ${g(RL.R * RL.I0)} V. The inductor’s voltage is its negative: the inductor acts as a source, pushing its current on while its field collapses. The ${g(M.W_RL)} mJ stored (½<i>LI</i><sub>0</sub>²) is all dissipated in the resistor.</p>
      <p>Every natural response of a first-order circuit has the same form, ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)}, with τ = <i>RC</i> or <i>L</i>/<i>R</i>, where <i>R</i> is the Thévenin resistance the capacitor or inductor sees.</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: 'An inductor’s current decaying through a resistor',
  },
  {
    kicker: '6.6', title: 'The step response', sub: 'start, end and τ',
    body: `
      <p class="lede">At <i>t</i> = 0 a switch connects a ${ST.Vs} V source, through ${ST.R / 1e3} kΩ, to a ${ST.C * 1e6} µF capacitor already holding ${ST.V0} V. Sudden application of a DC source is a <b>step</b>, and the result is the <b>step response</b>.</p>
      <p>Every first-order circuit with DC sources has the same solution. Find three numbers:</p>
      <ol class="rules">
        <li><b>The start</b>, <i>v</i>(0). The capacitor’s voltage can’t jump: <i>v</i>(0) = ${ST.V0} V.</li>
        <li><b>The end</b>, <i>v</i>(∞). Long after, the capacitor is an open circuit, no current flows and <i>v</i>(∞) = ${ST.Vs} V.</li>
        <li><b>The time constant</b>, with the sources turned off: τ = <i>RC</i> = ${g(M.TAU_ST)} ms.</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>The response moves from the start to the end, covering 63.2% of the gap in each τ. The current is (${ST.Vs} − <i>v</i>)/<i>R</i>: ${g(M.iST(0))} mA at the start, decaying to zero.</p>
      <p>When does <i>v</i> reach 6 V? Solve ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6: e<sup>−<i>t</i>/τ</sup> = ½, so <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms.</p>
      <p>The same recipe works for an inductor’s current (its start can’t jump; at the end it is a short circuit) and for any voltage or current in the circuit, since they all share the one τ.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: 'The step response of an RC circuit',
  },
  {
    kicker: '6.7', title: 'A square wave into RC', sub: 'step after step',
    body: `
      <p class="lede">A square wave is a string of steps: ${SQ.V} V for a while, then 0 V, then ${SQ.V} V again. Feed it to an RC circuit and each half is a step response, starting where the last one left off.</p>
      <p>Here each half lasts ${SQ.half}τ. That isn’t long enough to finish (after 2τ only ${g((1 - Math.exp(-2)) * 100, 1)}% of the gap is covered), so the capacitor never reaches 0 V or ${SQ.V} V. After the first few cycles it settles into a steady swing between a low <i>V<sub>L</sub></i> and a high <i>V<sub>H</sub></i>. Each half must carry one into the other:</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>Compare the half-period with τ to read the shape:</p>
      <ul class="rules">
        <li><b>Halves much longer than τ:</b> the capacitor reaches each level; the output is a square wave with rounded corners.</li>
        <li><b>Halves much shorter than τ:</b> the capacitor barely moves before the input reverses; the output is a small triangle around the input’s average, ${SQ.V / 2} V. The circuit has smoothed the input: a <b>low-pass filter</b>, the subject of Chapter 9.</li>
      </ul>
      <p>The same idea, a time constant against the timing of the input, governs a debounced switch, a camera flash charging and the edges of every digital signal on a circuit board.</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: 'An RC circuit fed a square wave',
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: 'A source, a switch, a resistor and a capacitor in one loop.', facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: 'The capacitor’s voltage after the switch closes: an exponential approach to the source’s voltage.', facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: 'A voltage source driving a capacitor. Red dots: the charge moving on and off the plates.', facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: 'Blue: the voltage, a triangle. Red: the current, a square wave. i follows the slope of v.', facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: 'A current source driving an inductor.', facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: 'Blue: the current, a triangle. Red: the voltage, a square wave. v follows the slope of i.', facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: 'Capacitors in parallel: the capacitances add.', facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: 'Capacitors in series: the reciprocals add.', facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: 'A charged capacitor switched onto a resistor. The dots slow as the current dies.', facts: () => [['V₀', `${RC.V0} V`], ['τ = RC', `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: 'The capacitor’s voltage decaying.', facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: 'One time constant: the voltage falls to 1/e of its start, where the starting slope would have hit zero.', facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: 'An inductor’s current forced through a resistor.', facts: () => [['I₀', `${RL.I0} A`], ['τ = L/R', `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: 'The inductor’s current decaying.', facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: 'A DC source switched onto an RC circuit.', facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: 'The start (the capacitor’s voltage just before) and the end (the capacitor an open circuit).', facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: 'The step response: from start to end, 63% of the remaining gap each τ.', facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: 'An RC circuit driven by a square wave.', facts: () => [['half period', `${SQ.half}τ`]] },
  sqIn: { text: 'The input: 10 V and 0 V in turn.', facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: 'The capacitor’s voltage: exponential arcs between two levels it settles into.', facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};
