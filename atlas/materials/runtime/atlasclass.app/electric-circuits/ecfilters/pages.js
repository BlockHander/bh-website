// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Frequency response', sub: 'filters, Bode plots and resonance',
    body: `
      <p class="lede">An inductor’s impedance grows with frequency and a capacitor’s shrinks, so a circuit containing them treats different frequencies differently. That is a <b>filter</b>: it passes some frequencies and blocks others.</p>
      <p>The figure feeds a 1 V sine into a resistor and capacitor and sweeps its frequency over two decades, from a tenth of ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s to ten times it. At low frequencies the output (red) matches the input; at high ones it shrinks and falls behind. The right-hand graph is the filter’s whole story: its gain at every frequency.</p>
      <p>Filters are everywhere: the tone controls on a speaker, the crossover that sends bass to the woofer, the tuner that picks one station, the anti-aliasing filter in front of every analog-to-digital converter. The chapter covers:</p>
      <ul class="rules">
        <li>the <b>transfer function</b> and the <b>cutoff frequency</b>;</li>
        <li><b>decibels</b> and the <b>Bode plot</b>;</li>
        <li>RC <b>low-pass</b> and <b>high-pass</b> filters;</li>
        <li>series <b>resonance</b>, <b>bandwidth</b> and <b>quality factor</b>, and <b>band-pass</b> and <b>band-stop</b> filters.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: 'A low-pass filter swept in frequency',
  },
  {
    kicker: '9.1', title: 'The transfer function', sub: 'H(jω) = V_out/V_in',
    body: `
      <p class="lede">A filter’s <b>transfer function</b> is the ratio of output phasor to input phasor, as a function of frequency. Its magnitude is the gain; its angle is the phase shift.</p>
      <p>For the RC circuit, with the output across the capacitor, the voltage-divider rule with impedances gives</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>with the <b>cutoff frequency</b></p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>The magnitude, |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²), is 1 at dc, where the capacitor is open, and falls toward 0 as the capacitor shorts the output. Low frequencies pass: a <b>low-pass filter</b>.</p>
      <p>At ω = ω<sub><i>c</i></sub>, |<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}. Since power goes as voltage squared, half the power gets through: ω<sub><i>c</i></sub> is also called the <b>half-power frequency</b>, the conventional edge of the passband.</p>
      ${rows(['ω/ω<sub><i>c</i></sub>', '0.1', '0.5', '1', '2', '10'], [['|<i>H</i>|', ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: 'An RC low-pass filter and its gain',
  },
  {
    kicker: '9.2', title: 'Decibels and Bode plots', sub: '−20 dB per decade',
    body: `
      <p class="lede">Gains span many powers of ten, so engineers plot them on logarithmic scales. The gain in <b>decibels</b> is</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(['|<i>H</i>|', '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p>A <b>Bode plot</b> draws the gain in dB, and the phase, against frequency on a log scale, each step of the axis a <b>decade</b> (a factor of 10). Gains that multiply in a chain of stages simply add in dB.</p>
      <p>On a Bode plot the low-pass filter is nearly two straight lines (blue). Far below ω<sub><i>c</i></sub>, |<i>H</i>| ≈ 1: 0 dB. Far above, |<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω: each decade of frequency divides the gain by 10, a fall of <b>20 dB per decade</b>. The lines meet at ω<sub><i>c</i></sub>, where the true curve is ${g(-M.dB(M.lpMag(1)), 2)} dB below them: the <b>−3 dB point</b>.</p>
      <p>The phase falls from 0° to −90°, passing −45° at ω<sub><i>c</i></sub>. Sketching from asymptotes is how engineers read a circuit’s response at a glance; a filter with <i>n</i> capacitors and inductors can fall as fast as 20<i>n</i> dB per decade.</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: 'The Bode plot of the low-pass filter',
  },
  {
    kicker: '9.3', title: 'The high-pass filter', sub: 'swap R and C',
    body: `
      <p class="lede">Swap the resistor and capacitor so the output is taken across the resistor. Now the capacitor blocks low frequencies and passes high ones:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>The cutoff is the same, ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s. Below it the gain rises at <b>+20 dB per decade</b>; above it, the gain is 0 dB. The Bode plot is the low-pass’s mirror image about ω<sub><i>c</i></sub>, and the phase runs from +90° down to 0°, passing +45° at ω<sub><i>c</i></sub>.</p>
      <p>At every frequency the two outputs are the two parts of one voltage divider, so their phasors add to the input. Their magnitudes don’t simply add, but their powers do: |<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1.</p>
      ${rows(['ω/ω<sub><i>c</i></sub>', '0.01', '0.1', '1', '10', '100'], [['low-pass (dB)', ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ['high-pass (dB)', ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>A high-pass filter at a few hertz is the <b>coupling capacitor</b> between amplifier stages: it blocks the dc level of one stage from upsetting the next while passing the signal.</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: 'An RC high-pass filter',
  },
  {
    kicker: '9.4', title: 'Series resonance', sub: 'ω₀ = 1/√(LC)',
    body: `
      <p class="lede">In a series RLC circuit the impedance is</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>The inductor’s reactance grows with ω and the capacitor’s shrinks. At one frequency they are equal and cancel, leaving <i>Z</i> = <i>R</i>, its smallest. That is <b>resonance</b>:</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz.) The same ω₀ set the ringing of Chapter 7: a circuit responds most strongly at the frequency at which it naturally oscillates.</p>
      <p>Driven at ${RLC.V} V peak, the current peaks at resonance at <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A and is in phase with the source. Off resonance the reactance returns and the current falls: at 0.5ω₀ it is ${g(M.iPk(RLC.R, 0.5), 3)} A.</p>
      <p>At resonance the capacitor’s voltage is <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V peak, ${g(M.Q)} times the source’s ${RLC.V} V. The inductor’s is equal and opposite, so they cancel in the loop. Resonant circuits magnify voltage, which is useful in a radio and dangerous in a power system.</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: 'The current peaking at resonance',
  },
  {
    kicker: '9.5', title: 'Bandwidth and Q', sub: 'B = R/L, Q = ω₀/B',
    body: `
      <p class="lede">Take the output across the resistor: <i>H</i> = <i>R</i>/<i>Z</i>, which is 1 at ω₀ and falls on either side. That is a <b>band-pass filter</b>. How narrow its band is depends on <i>R</i>.</p>
      <p>The <b>half-power frequencies</b> ω<sub>1</sub> and ω<sub>2</sub>, where |<i>H</i>| = 1/√2, mark the edges. Their difference is the <b>bandwidth</b>, and the ratio of ω₀ to it is the <b>quality factor</b>:</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(['<i>R</i>', '<i>B</i> (rad/s)', '<i>Q</i>', 'ω<sub>1</sub> (rad/s)', 'ω<sub>2</sub> (rad/s)'], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>Less resistance, higher <i>Q</i>, sharper peak. For a high <i>Q</i> the band is nearly centred on ω₀: ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2. Exactly, ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>), the geometric mean.</p>
      <p><i>Q</i> is the same number seen three ways: the sharpness of the peak; the voltage magnification at resonance (the capacitor’s ${g(M.VC_RES)} V is <i>Q</i> = ${g(M.Q)} times the source’s); and, from Chapter 7, how slowly the free ringing dies. An AM radio needs a <i>Q</i> high enough to pass one station’s 10 kHz channel and reject its neighbors; quartz crystals reach <i>Q</i>s in the tens of thousands.</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: 'Two band-pass responses, Q = 5 and Q = 1',
  },
  {
    kicker: '9.6', title: 'Band-stop filters', sub: 'a notch at ω₀',
    body: `
      <p class="lede">Take the output across the inductor and capacitor together instead. At resonance their impedances cancel, they act as a short, and the output is zero. Away from ω₀ their combined reactance is large and most of the input appears across them. That is a <b>band-stop</b> or <b>notch filter</b>:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>The band-pass and band-stop outputs are the two parts of one divider, so their phasors add to the input: <i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1. The notch has the same ω₀, bandwidth and <i>Q</i> as the band-pass: here ω₀ = ${g(M.W0)} rad/s, <i>B</i> = ${g(M.bw(RLC.R))} rad/s, <i>Q</i> = ${g(M.Q)}.</p>
      <p>Notch filters remove one unwanted frequency while leaving the rest: the 60 Hz hum that power lines induce in ECG and audio equipment, or one strong interfering station.</p>
      ${rows(['filter', 'passes', 'output across', 'at ω₀'], [['low-pass (RC)', 'below ω<sub><i>c</i></sub>', '<i>C</i>', '—'], ['high-pass (RC)', 'above ω<sub><i>c</i></sub>', '<i>R</i>', '—'], ['band-pass (RLC)', 'near ω₀', '<i>R</i>', '|<i>H</i>| = 1'], ['band-stop (RLC)', 'away from ω₀', '<i>L</i> and <i>C</i>', '|<i>H</i>| = 0']])}
      <p>These passive filters can only lose signal. Add an op amp (Chapter 5) and the same ideas make <b>active filters</b> with gain and steeper slopes, the subject of a course on electronics or signals and systems.</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: 'A notch filter',
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: 'Input (blue) and output (red) of the low-pass filter at the present frequency.', facts: lpFacts },
  opBode: { text: 'The filter’s gain at every frequency, in decibels.', facts: lpFacts },
  tfCircuit: { text: 'An RC low-pass filter: R in series, C across the output.', facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: 'The cutoff: the gain is 1/√2, half power.', facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: 'The gain against frequency, on ordinary axes.', facts: lpFacts },
  bdAsymptotes: { text: 'The straight-line approximation: flat, then −20 dB per decade.', facts: () => [['slope', '−20 dB/decade']] },
  bdMag: { text: 'The magnitude in decibels on a log frequency axis.', facts: lpFacts },
  bdPhase: { text: 'The phase: 0° to −90°.', facts: lpFacts },
  hpCircuit: { text: 'An RC high-pass filter: C in series, R across the output.', facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: 'The low-pass response of the same parts.', facts: () => [] },
  hpCurve: { text: 'The high-pass response.', facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: 'A series RLC circuit, output across R.', facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: 'The current against frequency: a peak at resonance.', facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: 'R = 100 Ω: Q = 1, a broad response.', facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: 'The half-power level, 1/√2.', facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: 'R = 20 Ω: Q = 5, a sharp response. Its cutoffs are marked.', facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ['ω₁, ω₂', `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: 'A notch filter: the output across L and C.', facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: 'The band-pass response of the same circuit.', facts: () => [] },
  bsCurve: { text: 'The notch: the output vanishes at ω₀.', facts: rsFacts(M.bsMag) },
};
