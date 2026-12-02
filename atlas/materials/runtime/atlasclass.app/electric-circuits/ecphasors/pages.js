// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Sinusoids and phasors', sub: 'ac circuits with complex numbers',
    body: `
      <p class="lede">The power grid delivers a sinusoid: in the United States, ${MAINS.Vrms} V at ${MAINS.f} Hz. Radios, audio and most of signal processing are built from sinusoids too. And a linear circuit driven by a sinusoid responds, once its transients die, with sinusoids of the same frequency everywhere.</p>
      <p>Solving such a circuit with derivatives is laborious. The trick of this chapter is to treat each sinusoid as the shadow of an arrow turning in the complex plane: a <b>phasor</b>. The figure shows the outlet’s voltage that way: an arrow ${g(M.VM, 1)} V long turning ${MAINS.f} times a second, whose real part (blue) is the voltage at each instant.</p>
      <p>With phasors, capacitors and inductors become complex resistances, derivatives become multiplication, and every dc technique of the first five chapters works unchanged. The chapter covers:</p>
      <ul class="rules">
        <li><b>sinusoids</b>, <b>rms</b> values and <b>phasors</b>;</li>
        <li><b>impedance</b> and phasor circuit analysis;</li>
        <li>ac <b>power</b>: average, reactive and apparent, and the <b>power factor</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: 'A turning phasor and the wave it draws',
  },
  {
    kicker: '8.1', title: 'The sinusoid', sub: 'v = V_m cos(ωt + φ)',
    body: `
      <p class="lede">A sinusoidal voltage is written</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>with three numbers: the <b>amplitude</b> <i>V<sub>m</sub></i> (the peak), the <b>angular frequency</b> ω in rad/s, and the <b>phase</b> φ, which slides the wave along in time.</p>
      <p>The wave repeats every <b>period</b> <i>T</i> = 2π/ω; the <b>frequency</b> <i>f</i> = 1/<i>T</i> is in hertz (cycles per second), so ω = 2π<i>f</i>. For US mains:</p>
      ${rows(['', 'value'], [['frequency <i>f</i>', `${MAINS.f} Hz`], ['angular frequency ω = 2π<i>f</i>', `${g(M.OMEGA, 1)} rad/s`], ['period <i>T</i> = 1/<i>f</i>', `${g(M.T_MS, 2)} ms`], ['amplitude <i>V<sub>m</sub></i>', `${g(M.VM, 1)} V`]])}
      <p>The amplitude is not ${MAINS.Vrms} V. The ${MAINS.Vrms} V on the label is the <b>rms</b> value (8.2); the peak is √2 times larger, ${g(M.VM, 1)} V. Europe’s 230 V mains peaks at about 325 V.</p>
      <p>When two sinusoids share a frequency, the difference of their phases says which comes first. If <i>v</i> = cos(ω<i>t</i> + 30°) and <i>i</i> = cos(ω<i>t</i> − 20°), <i>v</i> <b>leads</b> <i>i</i> by 50°: it reaches each peak 50° of a cycle earlier. A sine is a cosine lagging by 90°: sin ω<i>t</i> = cos(ω<i>t</i> − 90°).</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: 'The wall outlet’s voltage',
  },
  {
    kicker: '8.2', title: 'RMS values', sub: 'the dc equivalent',
    body: `
      <p class="lede">A sinusoid averages to zero, so its average says nothing about how much it can do. What matters for heating is the average <i>power</i>, which goes as the <i>square</i> of the voltage.</p>
      <p>Connect the outlet to a lamp of ${M.LAMP} Ω. The power <i>v</i>²/<i>R</i> (red) swings between 0 and ${g(M.P_PEAK, 1)} W twice every cycle (the light flickers at ${2 * MAINS.f} Hz, too fast to see). Since cos² averages to ½, the average is exactly half the peak: ${g(M.P_LAMP, 1)} W (blue).</p>
      <p>The <b>root-mean-square</b> value is the dc voltage that would deliver that same average power: the square root of the mean of the square.</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>The √2 holds for sinusoids only; a square wave’s rms equals its peak. With rms values the dc power formulas carry over unchanged:</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>Meters, nameplates and wall outlets give rms values unless they say otherwise. The lamp draws ${g(MAINS.Vrms / M.LAMP, 3)} A rms, ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A peak.</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: 'Power into a lamp',
  },
  {
    kicker: '8.3', title: 'Phasors', sub: 'a sinusoid as a complex number',
    body: `
      <p class="lede">Euler’s formula, <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sin θ, makes a cosine the real part of a turning complex number (engineers write <i>j</i> for √−1, since <i>i</i> is current):</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>Every voltage and current in the circuit shares the factor <i>e<sup>jωt</sup></i>, so drop it. What is left, one complex number holding amplitude and phase, is the <b>phasor</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>Adding sinusoids of one frequency becomes adding complex numbers. Take 3 cos ω<i>t</i> + 4 sin ω<i>t</i>. As phasors, 3∠0° + 4∠−90° = 3 − <i>j</i>4, whose length is √(3² + 4²) = ${g(M.abs(M.SUM))} and angle ${g(M.deg(M.arg(M.SUM)), 2)}°:</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>In the figure the two blue arrows add tip to tail and turn together; the red sum’s shadow is the red wave. (Here ω = 1000 rad/s, so one turn takes 2π ms.)</p>
      <p>Differentiating multiplies by <i>j</i>ω, because d/d<i>t</i> of <i>e<sup>jωt</sup></i> is <i>j</i>ω<i>e<sup>jωt</sup></i>: a turn of 90° and a stretch by ω. Integrating divides by <i>j</i>ω. That is what turns a circuit’s differential equations into algebra.</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: 'Two phasors and their sum',
  },
  {
    kicker: '8.4', title: 'Impedance', sub: 'Z = V/I',
    body: `
      <p class="lede">Write each element’s law with phasors. A resistor: <b>V</b> = <i>R</i><b>I</b>. An inductor: <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> becomes <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>. A capacitor: <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> becomes <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>. Each is Ohm’s law with a complex <b>impedance</b> <b>Z</b> = <b>V</b>/<b>I</b>, in ohms:</p>
      ${rows(['element', '<b>Z</b>', `at ${M.W} rad/s`, '<i>i</i> relative to <i>v</i>'], [[`<i>R</i> = ${PART.R} Ω`, '<i>R</i>', `${g(M.Z_R[0])} Ω`, 'in phase'], [`<i>L</i> = ${PART.L * 1e3} mH`, '<i>j</i>ω<i>L</i>', `<i>j</i>${g(XL)} Ω`, 'lags by 90°'], [`<i>C</i> = ${PART.C * 1e6} µF`, '1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>', `−<i>j</i>${g(XC)} Ω`, 'leads by 90°']])}
      <p>The imaginary part of an impedance is its <b>reactance</b> <i>X</i>. An inductor’s reactance ω<i>L</i> grows with frequency: at dc it is a short circuit, at very high frequency an open one. A capacitor’s, 1/ω<i>C</i>, shrinks with frequency: open at dc, a short at high frequency. Both match the dc rules of Chapter 6.</p>
      <p>The graph shows the inductor: its current (red) peaks a quarter cycle after its voltage (blue). A mnemonic: <b>ELI the ICE man</b>. In an inductor (L), voltage (E) comes before current (I); in a capacitor (C), current comes before voltage.</p>
      <p>Impedances combine exactly like resistances: in series they add, in parallel their reciprocals (the <b>admittances</b> <b>Y</b> = 1/<b>Z</b>) add.</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: 'Impedances on the complex plane',
  },
  {
    kicker: '8.5', title: 'Phasor circuit analysis', sub: 'dc methods, complex numbers',
    body: `
      <p class="lede">To solve an ac circuit in steady state: turn each source into a phasor and each element into an impedance, solve with any dc method (KVL, KCL, dividers, nodal, mesh, Thévenin), then turn the phasors back into sinusoids.</p>
      <p>The figure drives ${PART.R} Ω and ${PART.L * 1e3} mH in series with <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V. The inductor’s impedance is <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω, so</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>Dividing complex numbers in polar form divides the lengths and subtracts the angles. Back in time: <i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A. The current lags the source by ${g(M.deg(M.THETA), 2)}°.</p>
      <p>The element voltages: <b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V and <b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V. Their peaks add to ${g(M.abs(M.VR5) + M.abs(M.VL5))} V, more than the source’s ${M.VS} V, yet KVL holds: the peaks come at different times. As arrows, tip to tail, they add exactly to ${M.VS}∠0° (red).</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: 'The voltages of a series RL circuit as phasors',
  },
  {
    kicker: '8.6', title: 'AC power', sub: 'P, Q, S and the power factor',
    body: `
      <p class="lede">The instantaneous power into the same RL load is <i>p</i> = <i>vi</i>. With the current lagging, it swings between ${g(M.P_AVG - M.S_APP)} W and ${g(M.P_AVG + M.S_APP)} W at twice the source’s frequency. It goes <i>negative</i> for part of each cycle: the inductor hands stored energy back to the source.</p>
      <p>Its average is the <b>average</b> (real) <b>power</b>, the part that does work and makes heat:</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>where θ, the angle between voltage and current, is the load impedance’s angle. Check: all of it goes into the resistor, <i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W.</p>
      <p>Two more quantities complete the <b>power triangle</b>:</p>
      ${rows(['', 'formula', 'here', 'unit'], [['apparent power <i>S</i>', '<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>', g(M.S_APP), 'VA'], ['real power <i>P</i>', '<i>S</i> cos θ', g(M.P_AVG), 'W'], ['reactive power <i>Q</i>', '<i>S</i> sin θ', g(M.Q), 'var'], ['power factor', 'cos θ', g(M.PF), 'lagging']])}
      <p><i>Q</i> measures energy that sloshes back and forth each cycle without being used. The <b>power factor</b> <i>P</i>/<i>S</i> = cos θ says how much of the current does useful work: here ${g(M.PF * 100, 0)}%. A pure resistor has a power factor of 1; a pure inductor or capacitor, 0.</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: 'Instantaneous power and the power triangle',
  },
  {
    kicker: '8.7', title: 'Power-factor correction', sub: 'cancel the reactive current',
    body: `
      <p class="lede">The source must supply the full current, ${g(M.abs(M.I5))} A peak, but only part of it does work. The rest still heats the wires and loads the generators, so utilities charge large customers (factories full of motors, which are inductive) for a poor power factor.</p>
      <p>The cure is a capacitor across the load. A capacitor’s current leads by 90°, opposite to the inductor’s lagging part, so the two cancel. To cancel <i>Q</i> = ${g(M.Q)} var:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>The figure fits it gradually. The load’s current is unchanged, ${pol(M.I5)} A (blue); the capacitor adds ${pol(M.IC7)} A, straight up; the source’s current (red) is the sum, KCL with phasors. With the capacitor fully fitted it is ${pol(M.I7)} A: in phase with the voltage, a power factor of 1.</p>
      ${rows(['', 'before', 'after'], [['source current (peak)', `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ['power factor', g(M.PF), '1'], ['real power', `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ['apparent power', `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>The load gets the same ${g(M.P_AVG)} W, and the source supplies ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}% less current. The wiring losses, which go as current squared, fall by ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}%.</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: 'A capacitor cancelling the reactive current',
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: 'A phasor: an arrow turning at ω. Its real part (blue) is the voltage now.', facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: 'The outlet’s voltage against time.', facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: 'A sinusoid: amplitude, frequency and phase.', facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: 'The amplitude, axis to peak, and the period, peak to peak.', facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: 'The power into a 144 Ω lamp: always positive, peaking twice a cycle.', facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: 'The average power: half the peak, for a sinusoid.', facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: 'Two phasors, added tip to tail, and the waves they stand for.', facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: 'The sum: one phasor, one sinusoid.', facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: 'A resistor’s impedance: real.', facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: 'A capacitor’s impedance: negative imaginary.', facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: 'An inductor’s impedance: positive imaginary.', facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: 'An inductor’s voltage and current: the current a quarter cycle behind.', facts: () => [['phase', 'i lags v by 90°']] },
  anCircuit: { text: 'A series RL circuit driven at 1000 rad/s.', facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: 'The resistor’s and inductor’s voltages, at right angles.', facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: 'Their phasor sum: the source’s voltage.', facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: 'The instantaneous power, negative for part of each cycle.', facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: 'Its average: the real power.', facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: 'The power triangle: real power along, reactive power up, apparent power the hypotenuse.', facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: 'The RL load with a capacitor across it.', facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: 'The capacitor’s current: 90° ahead of the voltage.', facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: 'The load’s current, the same with or without the capacitor.', facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: 'The current the source supplies: load plus capacitor.', facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};
