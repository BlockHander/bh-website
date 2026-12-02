// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'The wave function', sub: 'Born’s rule and Schrödinger’s equation',
    body: `
      <p class="lede">In quantum mechanics everything that can be known about a particle is held in one complex-valued function, its <b>wave function</b> Ψ(<i>x</i>, <i>t</i>). It is not a wave in any medium, and it cannot be measured directly. It gives probabilities.</p>
      <p>The figure draws a complex wave as a helix: its real part up the page, its imaginary part toward you. Each point has a size and a phase, and as time runs, the phase turns.</p>
      <p>This chapter sets out the rules: what Ψ means (Born’s rule), how to get averages from it (expectation values), how momentum enters (as an operator), how Ψ changes in time (Schrödinger’s equation), and the special states whose probabilities never change (stationary states).</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: 'A complex wave, drawn as a helix',
  },
  {
    kicker: '2.1', title: 'Born’s rule', sub: '|Ψ|² is a probability density',
    body: `
      <p class="lede">Max Born’s interpretation (1926): the probability of finding the particle between <i>a</i> and <i>b</i> at time <i>t</i> is the area under |Ψ|<sup>2</sup> there,</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>So |Ψ|<sup>2</sup> is a probability <i>per unit length</i>, and Ψ has units of 1/√length. Since the particle is somewhere, the total must be 1. A wave function that satisfies this is <b>normalized</b>:</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>Normalizing.</b> Take Ψ = <i>A x</i>(<i>L</i> − <i>x</i>) inside a box from 0 to <i>L</i>, zero outside. Then ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}, so <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>).</p>
      <p><b>Example.</b> The figure’s state is a particle in the lowest level of a box of width <i>L</i>, ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>). The chance of finding it in the first quarter:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>Less than a quarter, because |ψ|<sup>2</sup> is small near the wall. A measurement gives one definite place; Born’s rule says how often each place turns up over many identically prepared particles.</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: 'The area under |ψ|² is a probability',
  },
  {
    kicker: '2.2', title: 'Expectation values', sub: 'the average of many measurements',
    body: `
      <p class="lede">Measure <i>x</i> on many particles, all prepared in the same state Ψ. The results scatter, and their histogram fills in |Ψ|<sup>2</sup>. Their average is the <b>expectation value</b>:</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>and their spread is the standard deviation</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ is not what any one measurement is expected to give; it may even be a place the particle is never found (a node).</p>
      <p><b>Example.</b> The ground state of the box, |ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>For an electron in a box of width ${M.L} nm, σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm. The figure draws ${M.EXP.n} measurements: their mean and spread settle onto these values as the count grows.</p>
      <p>The same recipe works for any function of <i>x</i>: ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>, for example.</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: 'Measurements fill in |ψ|²',
  },
  {
    kicker: '2.3', title: 'Momentum as an operator', sub: 'p̂ = −iħ ∂/∂x',
    body: `
      <p class="lede">A wave of definite wavenumber, Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, has the de Broglie momentum <i>p</i> = ħ<i>k</i>. Differentiating it brings that <i>k</i> down:</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>So in quantum mechanics momentum becomes an <b>operator</b>, an instruction acting on Ψ:</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>The plane wave is an <b>eigenfunction</b> of <i>p̂</i>: acting on it gives back the same function times a number, its momentum. Note |Ψ|<sup>2</sup> = 1 everywhere: a definite momentum means a completely unknown position, as the uncertainty principle demands.</p>
      <p><b>Example.</b> An electron with λ = ${M.PW.lam} nm has <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup>, so</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>A real wave function, such as a standing wave in a box, has ⟨<i>p</i>⟩ = 0: the integral above is then purely imaginary, and an expectation value must be real, so it vanishes. It is equal parts <i>e</i><sup><i>ikx</i></sup> and <i>e</i><sup>−<i>ikx</i></sup>, moving left and right.</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: 'A definite momentum: e^(ikx)',
  },
  {
    kicker: '2.4', title: 'The Schrödinger equation', sub: 'how Ψ changes in time',
    body: `
      <p class="lede">Erwin Schrödinger’s equation (1926) is to quantum mechanics what <i>F</i> = <i>ma</i> is to mechanics: given Ψ now and the potential energy <i>V</i>(<i>x</i>), it fixes Ψ at every later time.</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>The right side is the <b>Hamiltonian</b>, the total-energy operator <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>, acting on Ψ.</p>
      <p>For a free particle (<i>V</i> = 0) a plane wave solves it if ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>, that is <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>. Since ω grows as <i>k</i><sup>2</sup>, doubling the wavenumber makes the phase turn four times as fast (the two helices in the figure). The crests move at the <b>phase velocity</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i>, half the particle’s speed. For the ${M.PW.lam} nm electron: <i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s, crests at ${sci(M.PW_VPH)} m/s. (Chapter 4 shows that a packet, the particle itself, moves at the full speed.)</p>
      <p>The equation is linear: if Ψ<sub>1</sub> and Ψ<sub>2</sub> are solutions, so is any <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub>. That is the <b>superposition principle</b> behind the two slits. And it keeps the total probability at 1 for all time, so a wave function normalized once stays normalized.</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: 'Twice the k, four times the ω',
  },
  {
    kicker: '2.5', title: 'Stationary states', sub: 'separation of variables',
    body: `
      <p class="lede">When <i>V</i> does not depend on time, try Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>). The equation splits in two: φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>, and ψ must satisfy the <b>time-independent Schrödinger equation</b></p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>Its solutions are the states of definite energy. In each, only the phase turns, so |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> never changes: a <b>stationary state</b> (top of the figure). Every expectation value in it is constant.</p>
      <p>Anything that moves is a superposition of stationary states of different energies. For two of them,</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>which sloshes back and forth with period <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) (bottom).</p>
      <p><b>Example.</b> An electron in a ${M.L} nm box has <i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV and <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV (chapter 3). In (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ swings ${M.XAMP.toFixed(3)}<i>L</i> either side of the middle. A measurement of energy gives ${M.E1.toFixed(3)} eV or ${M.E2.toFixed(3)} eV, each half the time, never the average ${M.E_MEAN.toFixed(3)} eV.</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: 'A stationary state, and two that slosh',
  },
];

export const PLATES = {
  wave1: { text: 'A plane wave e^(i(kx − ωt)), drawn as a helix: real part up, imaginary part toward you. The arrow at the left end is ψ at x = 0 as a point in the complex plane, turning at ω.', facts: () => [['momentum', 'p = ħk'], ['|ψ|²', '1 everywhere']] },
  wave2: { text: 'A wave of twice the wavenumber: twice the momentum, four times the energy, so its phase turns four times as fast.', facts: () => [['k', '2k'], ['ω = ħk²/2m', '4ω']] },
  modsq: { text: 'The probability density of a plane wave: the same at every x. A definite momentum leaves the position completely unknown.', facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: 'The walls of an infinite square well: the particle cannot be beyond them, so ψ is zero there.', facts: () => [['width', 'L']] },
  psi: { text: 'The wave function itself. Its value is not a probability; it can be negative, or complex.', facts: () => [['ψ(x)', '√(2/L) sin(πx/L)'], ['units', '1/√length']] },
  rho: { text: 'The probability density |ψ|²: probability per unit length. Its total area is 1.', facts: () => [['peak', '2/L at x = L/2'], ['area', '1']] },
  area: { text: 'The probability of finding the particle between 0 and b: the area under |ψ|² up to b.', facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: 'A histogram of measured positions, each from a fresh particle in the same state, scaled so its area is 1.', facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: '|ψ|², the curve the histogram approaches as the measurements pile up.', facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: 'The running mean of the measurements, closing in on ⟨x⟩ = ∫x|ψ|² dx = L/2.', facts: s => { const n = M.expN(s.c); return [['mean so far', n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: 'One standard deviation either side of the mean, closing in on σx.', facts: s => { const n = M.expN(s.c); return [['spread so far', n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: 'The ground state Ψ₁ = φ₁(x)e^(−iE₁t/ħ). Its shape never changes; only its phase turns.', facts: () => [['E₁ (1 nm, electron)', `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: '|Ψ₁|² = |φ₁|²: the phase cancels, so the probability density is the same at every moment.', facts: () => [['changes in time', 'no']] },
  super: { text: '|Ψ|² for (φ₁ + φ₂)/√2. The cross term turns at (E₂ − E₁)/ħ, so the probability sloshes from one side to the other.', facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ['⟨x⟩ now', `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: '⟨x⟩ = L/2 − (16L/9π²) cos ωt, swinging about the middle of the well.', facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
