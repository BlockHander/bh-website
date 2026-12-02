// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The formalism', sub: 'states as vectors, observables as operators',
    body: `
      <p class="lede">Wave functions add, scale and have overlaps, just like arrows. Quantum mechanics takes that literally: a state is a vector of length 1 in a space of possible states, a measurable quantity is an operator that acts on those vectors, and every probability is the square of a projection.</p>
      <p>The figure shows a state in a space with three basis states. Its components along the three axes are the amplitudes; their squares, the bars, are the odds of finding the system in each, and they always add to 1.</p>
      <p>This is the language of every quantum system, from an electron’s spin (two dimensions) to a particle on a line (infinitely many). This chapter sets out its rules: Dirac notation, Hermitian operators, the measurement postulate, commutators and the general uncertainty principle, and time evolution.</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: 'A state is a unit vector',
  },
  {
    kicker: '5.1', title: 'States as vectors', sub: 'kets, bras and inner products',
    body: `
      <p class="lede">Paul Dirac’s notation writes a state as a <b>ket</b> |ψ⟩. Kets live in a complex vector space with an inner product, a <b>Hilbert space</b>. For wave functions the inner product is an integral:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| is a <b>bra</b>: the left half of the bracket. A state is normalized when ⟨ψ|ψ⟩ = 1. Given an orthonormal basis |<i>n</i>⟩ (⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>), any state is a sum of basis kets, with components found by projection:</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>The well’s φ<sub><i>n</i></sub> of chapter 3 are one such basis, and the <i>c</i><sub><i>n</i></sub> there are exactly these components.</p>
      <p><b>Example.</b> In three dimensions, |ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14. Its probabilities are</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>With |φ⟩ = (|1⟩ + |2⟩)/√2, the overlap is ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}, and |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)} is the probability that a system in |ψ⟩ is found in |φ⟩.</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: 'Components are projections',
  },
  {
    kicker: '5.2', title: 'Observables', sub: 'Hermitian operators, real eigenvalues',
    body: `
      <p class="lede">Every measurable quantity, an <b>observable</b>, is a linear operator <i>Â</i>. Its expectation value in |ψ⟩ is ⟨ψ|<i>Â</i>|ψ⟩, and since a measured average must be real for every state, <i>Â</i> must be <b>Hermitian</b>, equal to its own conjugate transpose:</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>The special states of an operator are its <b>eigenvectors</b>: <i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩. For a Hermitian operator the eigenvalues <i>a</i> are real, eigenvectors with different eigenvalues are orthogonal, and they form a complete basis. The figure applies</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>to every unit vector. Most come out turned as well as stretched. Two directions come out only stretched: (1, 1)/√2 by ${M.EIG[0].val}, and (1, −1)/√2 by ${M.EIG[1].val}. Those are the eigenvectors, and they are perpendicular.</p>
      <p>Familiar operators: <i>x̂</i> multiplies by <i>x</i>, <i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>, and the Hamiltonian <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>), whose eigenvectors are the stationary states of chapter 3. Position and momentum have continuous spectra: their “eigenfunctions” δ(<i>x</i> − <i>x</i><sub>0</sub>) and <i>e</i><sup><i>ipx</i>/ħ</sup> are not normalizable, and are used through integrals rather than sums.</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: 'Eigenvectors keep their direction',
  },
  {
    kicker: '5.3', title: 'Measurement', sub: 'one eigenvalue, then a new state',
    body: `
      <p class="lede">The measurement postulate, in three parts:</p>
      <p>1. A measurement of <i>A</i> gives one of the eigenvalues <i>a</i><sub><i>n</i></sub> of <i>Â</i>, and nothing else.<br>2. It gives <i>a</i><sub><i>n</i></sub> with probability |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup> (Born’s rule).<br>3. Immediately afterward the state is |<i>a</i><sub><i>n</i></sub>⟩: measuring again at once gives the same result.</p>
      <p>Step 3, the <b>collapse</b>, is not produced by the Schrödinger equation, and what it means physically is still argued over (Copenhagen, many-worlds, decoherence). The rules for computing what will be seen are not in doubt.</p>
      <p><b>Example.</b> Take the operator <i>A</i> of the last page, with eigenvalues 3 and 1, and the state</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>(the figure draws it ${M.MS.th}° from |<i>a</i><sub>1</sub>⟩). Each measurement gives 3 with probability ${M.P1.toFixed(2)} or 1 with probability ${M.P2.toFixed(2)}, and the arrow snaps onto that axis. Over many copies:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>No single measurement ever gives 2.5. If |ψ⟩ were an eigenvector, σ<sub><i>A</i></sub> would be zero: the result would be certain.</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: 'Measured: the state snaps to an axis',
  },
  {
    kicker: '5.4', title: 'Commutators and uncertainty', sub: '[x̂, p̂] = iħ',
    body: `
      <p class="lede">Operators need not commute: <i>ÂB̂</i> may differ from <i>B̂Â</i>. Rotations show it (the figure turns a book 90° about <i>x</i> then <i>z</i>, and <i>z</i> then <i>x</i>; it ends up differently). The <b>commutator</b> measures the difference:</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>The second follows by acting on any <i>f</i>: <i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>. For any two observables, Robertson’s inequality (1929) holds:</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p>With <i>x</i> and <i>p</i> it is Heisenberg’s σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2. Observables that commute are <b>compatible</b>: they share a basis of eigenvectors and can both be known exactly, like <i>Ĥ</i>, <i>L̂</i><sup>2</sup> and <i>L̂<sub>z</sub></i> for hydrogen (chapter 6). Incompatible ones cannot: the three components of angular momentum satisfy [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, the same rule as the rotations they generate.</p>
      <p>Time is not an operator, but an <b>energy–time</b> relation holds in the sense that a state lasting τ has an energy spread of about ħ/τ. Hydrogen’s 2p state lives τ = ${M.TAU2P * 1e9} ns, so its line has a natural width ħ/τ = ${sci(M.WIDTH_EV)} eV, or 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz.</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: 'Two turns, two orders, two results',
  },
  {
    kicker: '5.5', title: 'Time evolution', sub: 'Ehrenfest: averages move classically',
    body: `
      <p class="lede">The Schrödinger equation <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ is solved, for a time-independent <i>Ĥ</i>, by the <b>time-evolution operator</b>:</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>It is unitary: it rotates the state vector without changing its length, so probability is conserved. Any expectation value changes as</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>so an observable that commutes with <i>Ĥ</i> is <b>conserved</b>. For <i>x</i> and <i>p</i> it gives <b>Ehrenfest’s theorem</b> (1927):</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>Averages obey Newton’s laws, with the force averaged over the packet. Where the force barely changes across the packet, as for anything large, the center moves exactly like a classical particle. For a harmonic oscillator the force is linear in <i>x</i>, so it holds exactly at any size: a displaced ground-state Gaussian (a <b>coherent state</b>, the figure) swings back and forth with ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i>, keeping its shape. Laser light is in coherent states of this kind.</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: 'The packet swings with the ball',
  },
];

export const PLATES = {
  basis: { text: 'Three orthonormal basis states: each of length 1, each perpendicular to the others.', facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: 'The state |ψ⟩: a vector of length 1. Its direction is the physics; its overall phase is not.', facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: 'The components cₙ = ⟨n|ψ⟩: how far |ψ⟩ reaches along each basis state.', facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: 'The probabilities |cₙ|² of finding each basis state. They add to 1 because |ψ⟩ has length 1.', facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: 'Every unit vector in the plane.', facts: () => [] },
  ellipse: { text: 'What the operator A does to each of them: the circle becomes an ellipse whose axes are the eigenvectors.', facts: () => [['semi-axes', '3 and 1']] },
  eigen: { text: 'The eigenvectors of A, perpendicular to each other. Along them A only stretches, by the eigenvalue.', facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: 'A test vector v (blue) and Av (red), turning together. They point the same way only on an eigenvector.', facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ['Av', `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: 'The eigenvectors of A: the only states a measurement of A can leave behind.', facts: () => [['|a₁⟩', 'value 3'], ['|a₂⟩', 'value 1']] },
  mstate: { text: 'Each trial: a fresh copy prepared 30° from |a₁⟩, then measured. It snaps to |a₁⟩ three times in four.', facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ['this trial', t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: 'The share of each outcome so far, against the predicted 3/4 and 1/4 (black lines).', facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ['gave 3', `${t.n1}`]]; } },
  xthenz: { text: 'A book turned 90° about x, then 90° about z.', facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: 'The same two turns in the other order: 90° about z, then 90° about x. The book ends up differently, because rotations do not commute.', facts: () => [['order', 'Rx·Rz'], ['[Lx, Ly]', 'iħLz']] },
  raxes: { text: 'The axes the turns are about: x to the right, z toward you.', facts: () => [] },
  well5: { text: 'A harmonic potential, V = ½mω²x².', facts: () => [] },
  cohere: { text: 'A coherent state: the ground state’s Gaussian, displaced, swinging back and forth without spreading. Its center is ⟨x⟩.', facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: 'A classical ball released from the same place. Ehrenfest’s theorem keeps ⟨x⟩ with it exactly, since the force is linear in x.', facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
