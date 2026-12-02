// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Second-order circuits', sub: 'RLC circuits, damping and ringing',
    body: `
      <p class="lede">Put a capacitor and an inductor in one circuit and something new happens. Energy can pass back and forth between them, from the capacitor’s electric field to the inductor’s magnetic field and back, so the circuit can <b>oscillate</b>.</p>
      <p>In the figure a ${Cu} µF capacitor charged to ${M.V0} V is switched onto a ${M.R_UNDER} Ω resistor and a ${Lm} mH inductor in series. The voltage doesn’t just decay as it would in an RC circuit: it overshoots past zero, swings back, and rings down, about ${g(M.F_D, 2)} cycles every millisecond.</p>
      <p>Two energy-storing elements give a second-order differential equation: a <b>second-order circuit</b>. The chapter covers:</p>
      <ul class="rules">
        <li>the <b>characteristic equation</b> of the series RLC circuit, and its two roots;</li>
        <li>the three kinds of response: <b>overdamped</b>, <b>critically damped</b> and <b>underdamped</b>;</li>
        <li>the <b>step response</b> and overshoot;</li>
        <li>energy passing between the capacitor and the inductor.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: 'A series RLC circuit ringing',
  },
  {
    kicker: '7.1', title: 'The characteristic equation', sub: 's² + 2αs + ω₀² = 0',
    body: `
      <p class="lede">In a series RLC circuit one current <i>i</i> flows through everything. KVL round the loop, with <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> for the capacitor’s voltage <i>v</i>:</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>Try <i>v</i> = <i>Ae<sup>st</sup></i>, as for any linear equation with constant coefficients. Each derivative brings down an <i>s</i>, and dividing through leaves the <b>characteristic equation</b>:</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b> is the <b>damping coefficient</b> and <b>ω₀</b> the <b>resonant frequency</b>, both in s⁻¹ (rad/s). With ${Lm} mH and ${Cu} µF, ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s, whatever <i>R</i> is.</p>
      <p>The figure plots the two roots on the <b>s-plane</b> as <i>R</i> sweeps from 0 to ${M.R_MAX} Ω. While α &lt; ω₀ the square root is imaginary and the roots are a complex pair on a circle of radius ω₀. At α = ω₀ they meet on the real axis; beyond, they split along it. Where they sit decides everything:</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', 'α &gt; ω₀', 'two real', `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ['critically damped', 'α = ω₀', 'one real, repeated', `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', 'α &lt; ω₀', 'complex pair', `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>The dividing resistance is <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω.</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: 'The roots on the s-plane as R sweeps',
  },
  {
    kicker: '7.2', title: 'Overdamped', sub: 'two real roots',
    body: `
      <p class="lede">With <i>R</i> = ${M.R_OVER} Ω, α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹, more than ω₀. The roots are real:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>so <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹ and <i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹. The response is two decaying exponentials:</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>Two unknowns need two starting conditions. The capacitor’s voltage can’t jump, so <i>v</i>(0) = ${M.V0} V. The inductor’s current can’t jump either, and it was zero, so <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0:</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>giving <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V and <i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V. The fast term dies within a fraction of a millisecond; the slow one, with time constant 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms, sets how long it takes. The voltage sinks to zero without crossing it. More resistance moves <i>s</i><sub>1</sub> toward zero and makes it slower still.</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: 'An overdamped response',
  },
  {
    kicker: '7.3', title: 'Critically damped', sub: 'one repeated root',
    body: `
      <p class="lede">With <i>R</i> = ${g(M.R_CRIT)} Ω exactly, α = ω₀ = ${g(M.W0 * 1000)} s⁻¹ and the square root vanishes: both roots are −α. Two copies of one exponential aren’t two independent solutions, and the second becomes <i>te</i><sup>−α<i>t</i></sup>:</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p>From <i>v</i>(0) = ${M.V0} V, <i>B</i><sub>1</sub> = ${M.V0} V. From d<i>v</i>/d<i>t</i>(0) = 0, <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0, so <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s.</p>
      <p>This is the fastest the voltage can return to zero without overshooting: less resistance and it would cross zero, more and it would be overdamped and slower. The current peaks at ${g(ipk(M.R_CRIT), 1)} mA, at <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms.</p>
      <p>Designers aim near critical damping wherever overshoot does harm but speed matters: a meter needle that should settle without wobbling, a car’s suspension (a mechanical second-order system), a hard-drive head moving between tracks.</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: 'A critically damped response',
  },
  {
    kicker: '7.4', title: 'Underdamped', sub: 'ringing',
    body: `
      <p class="lede">With <i>R</i> = ${M.R_UNDER} Ω, α = ${g(UN.a * 1000)} s⁻¹ is less than ω₀, and the roots are complex:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>By Euler’s formula, <i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> combine into cosines and sines. The response is a sinusoid at the <b>damped frequency</b> ω<sub><i>d</i></sub>, inside a decaying envelope:</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>From the starting conditions, <i>B</i><sub>1</sub> = ${M.V0} V and <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V. The voltage rings with period 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms (${g(M.F_D * 1000, 0)} Hz) while the envelope (blue) shrinks as <i>e</i><sup>−α<i>t</i></sup>, by a factor <i>e</i> every ${g(1 / UN.a, 3)} ms.</p>
      <p>As <i>R</i> → 0, α → 0: the ringing never dies and ω<sub><i>d</i></sub> → ω₀. An ideal LC circuit oscillates forever at ω₀, the principle of every radio tuner.</p>
      ${rows(['<i>R</i>', 'type', 'roots (s⁻¹)', 'peak |<i>i</i>|'], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: 'An underdamped response',
  },
  {
    kicker: '7.5', title: 'The step response', sub: 'final value plus natural response',
    body: `
      <p class="lede">At <i>t</i> = 0 a ${M.VS} V source is switched onto the series RLC circuit (<i>R</i> = ${M.R_UNDER} Ω) with the capacitor empty and no current flowing.</p>
      <p>The answer is the <b>final value</b> plus a natural response of the same three kinds:</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>In steady DC the capacitor is an open circuit and the inductor a short, so no current flows and <i>v</i>(∞) = ${M.VS} V. The starting conditions are <i>v</i>(0) = 0 and d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0, giving <i>B</i><sub>1</sub> = −${M.VS} V and <i>B</i><sub>2</sub> = −${g(UN.B2)} V.</p>
      <p>The voltage <b>overshoots</b>. Its first peak comes half a ring after the switch, at π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms, at</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>a ${g(M.OVERSHOOT * 100, 1)}% overshoot. The capacitor briefly holds more than the source’s voltage: the inductor, carrying current, keeps pushing charge onto it after it reaches ${M.VS} V.</p>
      <p>Overshoot and ringing on a step are what you see on an oscilloscope when a fast digital edge drives a long trace: the trace’s inductance and capacitance form an underdamped RLC circuit.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: 'The step response with overshoot',
  },
  {
    kicker: '7.6', title: 'Energy back and forth', sub: '½Cv² ⇄ ½Li²',
    body: `
      <p class="lede">The ringing is energy moving. Return to the underdamped circuit of 7.4: the capacitor starts with ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ and the inductor with none.</p>
      <p>As the capacitor discharges, current builds in the inductor and the energy moves into its magnetic field (red). When the capacitor’s voltage passes zero, all the energy that remains is in the inductor; its current then keeps flowing and charges the capacitor the other way (blue). Twice per ring, the energy makes the round trip.</p>
      <p>On every trip the resistor takes its share, ${tex.inline(String.raw`\int i^2R\,dt`)}, so the total (black) only falls. It falls fastest when the current is largest and pauses where the current is zero.</p>
      <p>The quality of a resonator is often stated as how many rings it makes before the energy is gone. That ratio, the <b>quality factor <i>Q</i></b>, returns in Chapter 9, where it sets how sharply a tuned circuit picks one frequency out of many.</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', 'mass <i>m</i>', 'inductance <i>L</i>'], ['spring', 'stiffness <i>k</i>', '1/<i>C</i>'], ['friction', 'damping <i>b</i>', 'resistance <i>R</i>'], ['natural frequency', '√(<i>k</i>/<i>m</i>)', '1/√(<i>LC</i>)']])}
      <p>The table is the same equation twice: a mass on a spring with friction is a series RLC circuit.</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: 'Energy in the capacitor and the inductor',
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `A charged ${Cu} µF capacitor, ${R} Ω and ${Lm} mH in series.`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: 'The other two resistances, for comparison.', facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, 'The capacitor’s voltage, ringing down.')),
  rtCircuit: { text: 'The series RLC circuit, with its resistance swept.', facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: 'The roots’ path: round a circle of radius ω₀ while underdamped, then along the real axis.', facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ['critical R', `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: 'The two roots for the present R.', facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, 'Overdamped: a slow return to zero, without crossing it.')),
  ...pre('cr', nat(M.R_CRIT, 'Critically damped: the quickest return without overshoot.')),
  ...pre('un', nat(M.R_UNDER, 'Underdamped: a damped sinusoid.')),
  unEnvelope: { text: 'The envelope e^(−αt) that the ringing fits inside.', facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: 'A source switched onto the series RLC circuit.', facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: 'Where the voltage ends: the source’s voltage.', facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: 'The step response: an overshoot, then ringing down to the final value.', facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: 'Energy in the capacitor’s electric field.', facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: 'Energy in the inductor’s magnetic field.', facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: 'The total: it only falls, as the resistor turns energy into heat.', facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ['heat so far', `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
