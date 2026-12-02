// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Spin and entanglement', sub: 'angular momentum with no rotation, and correlations with no signal',
    body: `
      <p class="lede">In 1922 Otto Stern and Walther Gerlach sent silver atoms through a magnet whose field grows from bottom to top. Tiny compass needles at every tilt should have smeared out into a line. The atoms landed in two spots, and nowhere in between.</p>
      <p>The two spots are the electron’s <b>spin</b>: an angular momentum that is not anything turning, which along any axis is only ever +ħ/2 or −ħ/2. It is described by just two numbers, which makes it the simplest quantum system there is, and a <b>qubit</b>.</p>
      <p>This chapter follows spin from the Stern–Gerlach experiment to its mathematics (spinors, Pauli matrices, the Bloch sphere), to what it does in a magnetic field, to what happens when particles are identical (the exclusion principle), and finally to two spins that share one state: <b>entanglement</b>, and Bell’s proof that no local theory can copy it.</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: 'Two spots, not a smear',
  },
  {
    kicker: '7.1', title: 'The Stern–Gerlach experiment', sub: 'a magnetic moment that is only up or down',
    body: `
      <p class="lede">A magnetic moment μ in a field that changes with height feels a force along the gradient:</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>A silver atom has 47 electrons; 46 pair off, and the last sits in an s state (ℓ = 0), so the atom’s moment is that electron’s spin moment, μ<sub><i>z</i></sub> = ±μ<sub>B</sub>, where μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T is the <b>Bohr magneton</b>.</p>
      <p><b>Example.</b> Take a gradient of 10 T/cm (${M.AG.G} T/m), atoms at ${M.AG.v} m/s and ${M.AG.L * 100} cm of magnet. The force is μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N. A silver atom (108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg) accelerates at ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> for <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs:</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>each way: two spots about a quarter of a millimeter apart, which is why the experiment was so hard to do. (The figure exaggerates the split.)</p>
      <p>Stern and Gerlach took the result as proof of Bohr’s “space quantization” of orbits. The right reading came in 1925, when Samuel Goudsmit and George Uhlenbeck proposed that the electron itself carries angular momentum ħ/2: <b>spin</b>, with quantum number <i>s</i> = ½, so <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ with <i>m<sub>s</sub></i> = ±½ and |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ.</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: 'Up or down, never in between',
  },
  {
    kicker: '7.2', title: 'Spinors and Pauli matrices', sub: 'two numbers for a spin',
    body: `
      <p class="lede">A spin-½ state is a <b>spinor</b>: two complex amplitudes, for up and down along <i>z</i>.</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>The spin components are <b>S</b> = (ħ/2)<b>σ</b>, with Wolfgang Pauli’s matrices (1927):</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>Each has eigenvalues ±1, so each component measures ±ħ/2. They do not commute ([<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>), so no spin has definite <i>S<sub>x</sub></i> and <i>S<sub>z</sub></i> at once. The eigenstates of <i>S<sub>x</sub></i> are</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>The figure chains three magnets. The first keeps only spin up along <i>z</i> (half the atoms). The second, along <i>x</i>, splits those 50/50 and keeps +<i>x</i> (a quarter). If the atoms still “remembered” being up along <i>z</i>, the third magnet would send them all up. It splits them evenly again, an eighth each: measuring <i>S<sub>x</sub></i> erased the value of <i>S<sub>z</sub></i>, exactly as the commutator says.</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: 'Measuring x erases z',
  },
  {
    kicker: '7.3', title: 'Spin in a magnetic field', sub: 'the Bloch sphere and Larmor precession',
    body: `
      <p class="lede">Up to an overall phase, every spinor can be written with two angles:</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>so every state is a point on a sphere, the <b>Bloch sphere</b>, and is spin up along the direction (θ, φ). Up and down along <i>z</i> are opposite poles; ±<i>x</i> sit on the equator. The figure’s spin is tilted θ = ${M.BLOCH.th}°, so a measurement along <i>z</i> gives up with probability cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)}.</p>
      <p>In a field <b>B</b> along <i>z</i> the energy is <i>H</i> = −γ<b>B</b>·<b>S</b>, and the spin <b>precesses</b>: φ turns steadily while θ stays fixed, at the Larmor frequency</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>for an electron and for a proton (in size; the electron turns the other way). The odds of up and down never change; only the phase between them does. This is magnetic resonance: a hospital MRI scanner at 1.5 T drives the protons in water at ${(M.MRI[0] / 1e6).toFixed(1)} MHz, and at 3 T at ${(M.MRI[1] / 1e6).toFixed(1)} MHz.</p>
      <p>A full 360° turn takes χ to −χ: a spinor needs 720° to return to itself. The sign is invisible on one spin, but it shows up in interference, and was measured with neutrons in 1975.</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: 'A spin precessing about B',
  },
  {
    kicker: '7.4', title: 'Two spins and identical particles', sub: 'singlet, triplet and the exclusion principle',
    body: `
      <p class="lede">Two spin-½ particles have four states. Combined, they form a total spin <i>S</i> = 1 <b>triplet</b>, symmetric under swapping the two, and an <i>S</i> = 0 <b>singlet</b>, antisymmetric:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>Identical particles cannot be told apart even in principle, so swapping them can change the state only by a sign. Particles with whole-number spin (photons, helium-4 atoms) are <b>bosons</b>: symmetric. Half-integer spin (electrons, protons, neutrons) are <b>fermions</b>: antisymmetric. For two particles in a box, one in state 1 and one in state 2:</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>The antisymmetric one vanishes wherever <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> (the figure’s diagonal): fermions are never found at the same place in the same spin state, and if both were in the same state ψ would vanish entirely. That is <b>Pauli’s exclusion principle</b> (1925), which builds the periodic table and keeps matter from collapsing. Bosons do the opposite, and pile up.</p>
      <p><b>Example.</b> The chance both are in the left half of the box is ¼ for distinguishable particles. With the overlap ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)}, it is ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)} for bosons and ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)} for fermions with the same spin: an effective attraction and repulsion, with no force at all.</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: 'Fermions avoid the diagonal',
  },
  {
    kicker: '7.5', title: 'Entanglement and Bell’s theorem', sub: 'correlations no local theory can match',
    body: `
      <p class="lede">Send the two spins of a singlet in opposite directions. Neither has a spin direction of its own; only the pair has a state. Measured along the same axis, the two always disagree. Measured at angle θ apart:</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>Each person alone sees a random 50/50 sequence whatever the other does, so no message can be sent. But the records, compared later, are correlated. Einstein, Podolsky and Rosen (1935) argued that the results must therefore be fixed in advance by “hidden variables” the theory leaves out.</p>
      <p>John Bell (1964) showed that this can be tested. Any local hidden-variable theory obeys the <b>CHSH inequality</b> (1969), for two settings each side:</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>Quantum mechanics, with <i>a</i> = 0°, <i>a</i>′ = 90°, <i>b</i> = 45°, <i>b</i>′ = 135°, gives four correlations of size 1/√2 and</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>In the figure the red curve bows away from the best a simple local model can do (blue, a straight line) everywhere except 0°, 90° and 180°. Experiments side with quantum mechanics: Freedman and Clauser (1972), Alain Aspect’s group (1982), switching the settings while the photons were in flight, and in 2015 three loophole-free tests (Delft, Vienna, NIST). Aspect, John Clauser and Anton Zeilinger shared the 2022 Nobel Prize. (With photons the angles are halved: polarizers 22.5° apart play the role of 45°.)</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: 'Quantum beats any local model',
  },
];

export const PLATES = {
  oven: { text: 'A hot oven of silver, and a slit that shapes the atoms into a thin beam.', facts: () => [['atom', 'silver, 108 u']] },
  magnet: { text: 'A sharp pole over a grooved one: the field is much stronger near the sharp edge, so it changes with height.', facts: () => [['gradient (example)', '10 T/cm']] },
  screen: { text: 'The glass plate where the atoms land.', facts: () => [] },
  classical: { text: 'What classical physics predicts: moments at every tilt, deflected by every amount from top to bottom.', facts: () => [] },
  atoms: { text: 'Silver atoms in flight. Each one is pushed up or down by the same amount, at random.', facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: 'Where they land: two spots, spin up and spin down, each half the atoms.', facts: () => [['Sz', '±ħ/2'], ['split (example)', `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: 'Three Stern–Gerlach magnets: along z, along x, and along z again.', facts: () => [] },
  blocks: { text: 'Beam stops: the first magnet’s down beam and the second’s −x beam are thrown away.', facts: () => [] },
  detectors: { text: 'The counters after the last magnet: up and down along z, equal.', facts: () => [['each', '⅛ of the atoms']] },
  beams: { text: 'The beams, thinner as atoms are thrown away: 1, ½, ¼, then ⅛ and ⅛.', facts: () => [['after z', '½'], ['after x', '¼'], ['after z', '⅛ + ⅛']] },
  seqatoms: { text: 'The atoms. Those that were up along z and then +x come out of the last magnet up or down along z at random.', facts: () => [['P(up) at the end', '0.5']] },
  sphere: { text: 'The Bloch sphere: each point is the state “spin up along that direction”. Opposite points are opposite spins.', facts: () => [] },
  bfield: { text: 'A magnetic field along z.', facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: 'The spin’s path: a circle at fixed tilt. The chances of up and down stay fixed as it turns.', facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: 'The spin’s direction on the sphere, precessing about B at the Larmor frequency.', facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: 'The chance of finding the two at x₁ and x₂, for the symmetric state: highest along the diagonal, where they are together.', facts: () => [['both in left half', M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: 'The same for the antisymmetric state: zero all along the diagonal. Identical fermions with the same spin are never at the same place.', facts: () => [['both in left half', M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: 'The line x₁ = x₂, and a point sliding along it on each surface.', facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: 'A source of spin pairs in the singlet state: total spin zero, so along any common axis they are opposite.', facts: () => [] },
  alice: { text: 'Alice’s analyzer, fixed along z. Her results alone are a random 50/50 sequence.', facts: () => [['a', '0°']] },
  bob: { text: 'Bob’s analyzer, swinging from 0° to 180° and back. His results alone are 50/50 too.', facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: 'One pair at a time. Each result (red +, blue −) is random; compared, they agree with probability sin²(θ/2).', facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: 'The quantum correlation E(θ) = −cos θ, with the present angle marked.', facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ['CHSH S', M.S_Q.toFixed(3)]]; } },
  elocal: { text: 'A simple local model, where each particle carries instructions: a straight line. Bell’s theorem says no local model can reach 2√2.', facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ['CHSH limit', '2']] } },
};
