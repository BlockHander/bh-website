// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Bound states', sub: 'wells, levels and the harmonic oscillator',
    body: `
      <p class="lede">Hold a particle in a region, by walls, a spring or an attraction, and its energy can no longer take any value. Only certain standing waves fit, and each has its own energy. This is where the “quantum” of quantum mechanics comes from.</p>
      <p>The figure shows the simplest case: a particle trapped between two impenetrable walls. Its allowed energies grow as 1, 4, 9, 16…, and each allowed state is a standing wave with one more hump than the last.</p>
      <p>This chapter solves the time-independent Schrödinger equation <i>Ĥ</i>ψ = <i>E</i>ψ for three potentials: the infinite square well, the finite well, and the harmonic oscillator, and shows how any state is built from these energy states.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: 'A particle in a box: levels at n²',
  },
  {
    kicker: '3.1', title: 'The infinite square well', sub: 'Eₙ = n²π²ħ²/2mL²',
    body: `
      <p class="lede">Let <i>V</i> = 0 for 0 &lt; <i>x</i> &lt; <i>L</i> and <i>V</i> = ∞ outside. The particle cannot be in the walls, so ψ = 0 there, and since ψ is continuous, ψ(0) = ψ(<i>L</i>) = 0. Inside, the equation is −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ, solved by sin <i>kx</i> with <i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>.</p>
      <p>Vanishing at <i>x</i> = <i>L</i> needs <i>kL</i> = <i>n</i>π: a whole number of half-wavelengths across the box. So</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p>There is no <i>n</i> = 0: ψ would vanish everywhere. The lowest energy is not zero, as the uncertainty principle requires of a confined particle.</p>
      <p><b>Example.</b> An electron in a box ${M.L} nm wide:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>so <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV and <i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV. Dropping from 2 to 1 gives off ${(M.E[1] - M.E[0]).toFixed(3)} eV, a ${f(M.LAM21, 0)} nm infrared photon. Halve the box and every level rises fourfold: the reason smaller quantum dots glow bluer.</p>
      <p>A proton held in a nucleus-sized box, ${M.NUC.L} fm, has <i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV: the heavier mass and far smaller box move the scale from eV to MeV, the energies of nuclear physics.</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: 'Levels at 1, 4, 9, 16 times E₁',
  },
  {
    kicker: '3.2', title: 'Superposition and completeness', sub: 'any state is a sum of the φₙ',
    body: `
      <p class="lede">The well’s states are <b>orthonormal</b>, ∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub> (1 if <i>m</i> = <i>n</i>, else 0), and <b>complete</b>: any allowed function in the box is a sum of them (a Fourier sine series),</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>Each term evolves with its own phase <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup>, which is how the equation is solved for any starting state. And the coefficients mean something: a measurement of energy gives <i>E</i><sub><i>n</i></sub> with probability |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>, so</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>The figure builds a particle spread evenly over the left half of the box, term by term. The coefficients |<i>c</i><sub><i>n</i></sub>|<sup>2</sup> (blue) are the odds of each energy, and they add up toward 1.</p>
      <p><b>Example.</b> Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) has <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup> for odd <i>n</i> and 0 for even <i>n</i> (the state is symmetric about the middle, so the antisymmetric states are absent). Then</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>The parabola is almost exactly the ground state, and its average energy is just above <i>E</i><sub>1</sub>. It can never be below: no state has ⟨<i>H</i>⟩ under the lowest level, the idea behind the variational method.</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: 'Building a state from the φₙ',
  },
  {
    kicker: '3.3', title: 'The finite square well', sub: 'tails in the forbidden region',
    body: `
      <p class="lede">Make the walls finite: <i>V</i> = 0 inside a well of width <i>L</i>, <i>V</i> = <i>V</i><sub>0</sub> outside. For a bound state (<i>E</i> &lt; <i>V</i><sub>0</sub>), inside ψ oscillates as before. Outside, where a classical particle could never be, the equation becomes ψ″ = κ<sup>2</sup>ψ with</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>The wave leaks into the wall and dies away over a <b>penetration depth</b> 1/κ. Matching ψ and ψ′ at the walls gives a condition that only certain energies meet. With <i>z</i> = <i>kL</i>/2 and <i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ, the even states satisfy <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), the odd ones −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>), solved numerically.</p>
      <p><b>Example.</b> An electron in a well ${M.FW.V0.toFixed(2)} eV deep and ${M.FW.L.toFixed(2)} nm wide: <i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)}, which allows ${M.FIN_N} bound states (one for each π/2 that <i>z</i><sub>0</sub> exceeds, rounded up):</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>infinite well</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>Every level sits below the infinite well’s: leaking out makes the wave effectively wider, so its wavelength is longer. The top state, closest to the rim, leaks furthest. A one-dimensional well, however shallow, always holds at least one bound state.</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: 'Three bound states, leaking into the walls',
  },
  {
    kicker: '3.4', title: 'The harmonic oscillator', sub: 'Eₙ = (n + ½)ħω',
    body: `
      <p class="lede">Near the bottom of any smooth valley, the potential is a parabola, <i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup>. So the quantum harmonic oscillator describes molecular vibrations, atoms in solids and, as Planck guessed, each mode of light.</p>
      <p>Its levels are evenly spaced:</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>The ground state is a Gaussian with <b>zero-point energy</b> ½ħω: the oscillator can never be completely still. Each φ<sub><i>n</i></sub> is a Hermite polynomial of degree <i>n</i> times that Gaussian, with <i>n</i> nodes.</p>
      <p>A classical oscillator with energy <i>E</i> turns back where <i>V</i> = <i>E</i>. The quantum one is found beyond those <b>turning points</b>: in the ground state, ${(100 * M.HO_OUTSIDE).toFixed(1)}% of the time (1 − erf 1, the red tails).</p>
      <p><b>Example.</b> Carbon monoxide absorbs infrared light at ${M.CO.nu} cm<sup>−1</sup>, the jump from <i>n</i> = 0 to 1. Treating the bond as a spring:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>with μ = ${(M.CO_MU / M.U).toFixed(3)} u the reduced mass of C and O. Even at absolute zero the two atoms jitter by about ${M.CO_X0.toFixed(0)} pm, against a bond 113 pm long.</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: 'Evenly spaced levels in a parabola',
  },
  {
    kicker: '3.5', title: 'Ladder operators', sub: 'a⁺ and a⁻ climb the levels',
    body: `
      <p class="lede">Dirac found the oscillator’s levels without solving a differential equation. Define</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>From [<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ (chapter 5) follow</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>and so <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ): <i>â</i><sub>+</sub> turns a state of energy <i>E</i> into one of energy <i>E</i> + ħω, and <i>â</i><sub>−</sub> into one of <i>E</i> − ħω. They are the <b>raising and lowering operators</b>. With normalized states |<i>n</i>⟩,</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>The ladder must have a bottom rung, since energy cannot go below the bottom of the potential: <i>â</i><sub>−</sub>|0⟩ = 0. That first-order equation gives the Gaussian ground state at once, and <i>Ĥ</i>|0⟩ = ½ħω|0⟩. Every other state is |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>!.</p>
      <p>The same algebra runs all through physics. In the quantum theory of light, <i>â</i><sub>+</sub> creates a photon in a mode and <i>â</i><sub>−</sub> destroys one: Planck’s lumps <i>nhf</i> are the rungs of this ladder.</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: 'Up with a⁺, down with a⁻',
  },
];

export const PLATES = {
  walls: { text: 'Infinitely high walls: the particle can never be in them, so its wave function is zero at both ends.', facts: () => [['width L', `${M.L} nm (electron)`]] },
  wlevels: { text: 'The allowed energies, Eₙ = n²E₁, drawn to scale: 1, 4, 9, 16 times the lowest.', facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: 'The stationary states, each drawn on its own level: a whole number of half-wavelengths across the box. Each breathes at its own frequency Eₙ/ħ.', facts: () => [['φₙ', '√(2/L) sin(nπx/L)'], ['nodes inside', 'n − 1']] },
  target: { text: 'The state to be built: the particle spread evenly over the left half of the box, ψ = √(2/L) there and 0 elsewhere.', facts: () => [['cₙ', '2(1 − cos(nπ/2))/(nπ)']] },
  sum: { text: 'The sum of the first N terms cₙφₙ. Each new term sharpens the step; the overshoot at the jump never quite goes away (the Gibbs phenomenon).', facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: 'Each |cₙ|²: the probability that a measurement of energy finds Eₙ. Every fourth term is zero.', facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`Σ to n = ${N}`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `A finite well: V = 0 inside, ${M.FW.V0.toFixed(2)} eV outside.`, facts: () => [['depth V₀', `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: 'Where E < V, a classical particle could never be. The quantum one is found there, its wave decaying as e^(−κ|x|).', facts: () => S.map((s, j) => [`1/κ, level ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: 'The bound levels, three of them: the energies at which a decaying tail on each side can be matched to the wave inside.', facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: 'The oscillator’s levels, (n + ½)ħω: evenly spaced, starting half a step above the bottom.', facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: 'The stationary states φₙ, each on its level: n nodes, spreading wider as n grows, each breathing at (n + ½)ω.', facts: () => [['φ₀', 'a Gaussian'], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: 'The first two levels of an infinitely deep well of the same width, for comparison: the finite well’s lie lower.', facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: 'The bound states, each drawn on its level: cosine or sine inside, decaying exponentials outside.', facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: 'A parabolic potential, V = ½mω²x²: a mass on a spring, or the bottom of any smooth valley.', facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: 'The ground state’s probability beyond the classical turning points (ξ = ±1), where V > E.', facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: 'The raising operator a⁺ moves a state up one rung, ħω higher; the lowering operator a⁻ moves it down. Below |0⟩ there is nothing: a⁻|0⟩ = 0.', facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};
