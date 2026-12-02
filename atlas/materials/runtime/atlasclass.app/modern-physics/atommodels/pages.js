// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The atom', sub: 'from a nucleus to quantized orbits to matter waves',
    body: `
      <p class="lede">In 1900 nobody knew what an atom looked like inside. In thirty years, five experiments built the picture: a tiny, heavy nucleus; light given off only at sharp wavelengths; energy levels; electrons that lose energy only in fixed lumps; and electrons that diffract like waves.</p>
      <p>The figure shows Bohr’s 1913 model, the bridge between them. The electron circles the proton only in certain orbits, with energies <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup>. Jumping down from <i>n</i> = 3 to <i>n</i> = 2, it gives off one photon of ${f(M.EX3_E, 2)} eV: the red line of hydrogen at ${f(M.EX3_L, 0)} nm.</p>
      <p>Bohr’s model is not the final word, and quantum mechanics replaces its orbits with wavefunctions. But it gets hydrogen’s energies exactly right, and it is how the ideas fit together.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: 'An electron drops from n = 3 to n = 2',
  },
  {
    kicker: '5.1', title: 'The nucleus', sub: 'Rutherford scattering',
    body: `
      <p class="lede">J. J. Thomson pictured the atom as a ball of positive charge with electrons scattered through it. Then in 1909 Geiger and Marsden fired alpha particles at gold foil a few hundred atoms thick. Nearly all went straight through, but about 1 in 8000 bounced back by more than 90°.</p>
      <p>Spread-out charge can’t do that. Rutherford showed in 1911 that the results fit only if all the positive charge, and nearly all the mass, sits in a tiny <b>nucleus</b>. An alpha passing at impact parameter <i>b</i> is repelled along a hyperbola and turned through θ, with</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>where <i>d</i> is the head-on distance of closest approach, where all the kinetic energy has become electric potential energy.</p>
      <p><b>Example.</b> A ${M.RU.K} MeV alpha (charge 2<i>e</i>) heading straight at gold (<i>Z</i> = ${M.RU.Z}). With <i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm:</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>So the nucleus is smaller than 30 fm across (gold’s is about ${f(M.RU.R, 0)} fm in radius), against an atom about 0.14 nm across: some 20,000 times smaller. An alpha aimed within <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm of center is turned by more than 90°.</p>`,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: 'Most alphas pass; a few bounce back',
  },
  {
    kicker: '5.2', title: 'Line spectra', sub: 'the Rydberg formula',
    body: `
      <p class="lede">A hot gas of one element does not glow with Planck’s smooth curve. It gives off light at a few sharp wavelengths, its fingerprint, and absorbs exactly the same ones from light passing through it. Hydrogen’s visible lines are at ${BAL.map(l => f(l, 1)).join(', ')} nm.</p>
      <p>In 1885 Balmer found the pattern; Rydberg generalized it. Every line of hydrogen fits</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>with whole numbers <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i>. Each <i>n<sub>f</sub></i> gives a series: <i>n<sub>f</sub></i> = 1 the Lyman series in the ultraviolet, 2 the Balmer series in the visible, 3 the Paschen series in the infrared. As <i>n<sub>i</sub></i> grows, the lines crowd toward a limit.</p>
      <p><b>Example.</b> The first Balmer line, <i>n<sub>i</sub></i> = 3:</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>The Balmer series ends at <i>n<sub>i</sub></i> → ∞: λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm. Whole numbers in a formula for light were a clue that something in the atom is counted.</p>`,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: 'Three series, each crowding to a limit',
  },
  {
    kicker: '5.3', title: 'The Bohr model', sub: 'Eₙ = −13.6 eV / n²',
    body: `
      <p class="lede">An orbiting electron accelerates, and classically it should radiate, spiral in, and collapse into the proton in about 10<sup>−11</sup> s. Bohr simply forbade it. His postulates: the electron moves only in orbits where its angular momentum is a whole number of ħ = <i>h</i>/2π; there it does not radiate; and it emits or absorbs a photon only when it jumps between them, with <i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i>.</p>
      <p>Combining <i>mvr</i> = <i>n</i>ħ with the Coulomb force <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>The ground state has <i>n</i> = 1, 13.6 eV below a free electron at rest: that is hydrogen’s ionization energy. In it the electron moves at 2.19 × 10<sup>6</sup> m/s, about <i>c</i>/137.</p>
      <p><b>Example.</b> A jump from <i>n</i> = 3 to <i>n</i> = 2:</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>Bohr’s formula is Rydberg’s, with <i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup> derived instead of fitted. It fails for atoms with more than one electron, and the orbits themselves turned out to be wrong; the energies survive in quantum mechanics.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: 'Orbits at n²a₀, levels at −13.6/n²',
  },
  {
    kicker: '5.4', title: 'The Franck–Hertz experiment', sub: 'energy levels, by collision',
    body: `
      <p class="lede">Spectra show levels through light. In 1914 James Franck and Gustav Hertz found them by banging electrons into atoms.</p>
      <p>Electrons from a hot cathode are accelerated through mercury vapor toward a grid at voltage <i>V</i>. Past the grid, a small reverse voltage turns back any electron left with too little energy, so the plate current counts the electrons that arrive with energy to spare.</p>
      <p>As <i>V</i> rises the current rises, until <i>V</i> reaches ${M.FH.ex} V. Then it drops sharply: electrons with ${M.FH.ex} eV can now give exactly that energy to a mercury atom, lifting it to its first excited state, and are left with nothing. At ${(2 * M.FH.ex).toFixed(1)} V they can do it twice, at ${(3 * M.FH.ex).toFixed(1)} V three times. Collisions with less energy are elastic: a mercury atom will take ${M.FH.ex} eV or nothing.</p>
      <p>The excited atoms then drop back and give off ultraviolet light at</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>which is mercury’s strong 253.7 nm line. The same gap, seen by collision and by light.</p>`,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: 'Dips every 4.9 volts',
  },
  {
    kicker: '5.5', title: 'Matter waves', sub: 'λ = h/p',
    body: `
      <p class="lede">If light, a wave, comes in particles, perhaps particles are also waves. In 1924 Louis de Broglie proposed that every particle has a wavelength</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>It explains Bohr’s rule: an orbit is allowed when a whole number of wavelengths fits around it, 2π<i>r</i> = <i>n</i>λ, which with λ = <i>h</i>/<i>mv</i> is exactly <i>mvr</i> = <i>n</i>ħ. On any other orbit the wave would interfere with itself and cancel.</p>
      <p>For an electron accelerated through <i>V</i> volts, <i>p</i> = √(2<i>meV</i>) and λ = 1.226 nm/√<i>V</i>.</p>
      <p><b>Example.</b> In 1927 Davisson and Germer aimed ${M.DG.V} eV electrons at a nickel crystal and found a strong reflection at ${M.DG.th}°. The predicted wavelength is</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>Treating the surface rows (<i>d</i> = ${M.DG.d} nm) as a grating, the peak needs <i>d</i> sin θ = λ: (${M.DG.d})(sin ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm. Electrons diffract.</p>
      <p>A thrown baseball (0.145 kg at 40 m/s) has λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m: far too small for any wave effect to show. Matter waves matter only at the scale of atoms, where they are the subject of quantum mechanics.</p>`,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: 'Electrons as waves',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: 'A gold nucleus, drawn hugely enlarged: its radius is about 7 fm, and it holds 79 protons and 118 neutrons.', facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: 'The circle of head-on closest approach: where a 7.7 MeV alpha stops and turns back.', facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ['K → U', `${M.RU.K} MeV`]] },
  alphas: { text: 'Alpha particles fired at different impact parameters. The closer the aim, the sharper the turn.', facts: () => [['b for 90°', `${f(M.EX1_B90, 1)} fm`], ['b for 162°', `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: 'Thomson’s atom spreads the charge out, so no alpha would be turned by more than a fraction of a degree.', facts: () => [] },
  lyman: { text: 'The Lyman series: jumps down to n = 1, all in the ultraviolet.', facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: 'The Balmer series: jumps down to n = 2. Its first four lines are visible.', facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: 'The Paschen series: jumps down to n = 3, in the infrared.', facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: 'Bohr’s orbits n = 1, 2, 3, at radii a₀, 4a₀, 9a₀.', facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: 'The proton, hydrogen’s nucleus.', facts: () => [] },
  electron: { text: 'The electron, in a stationary state: angular momentum nħ, no radiation.', facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: 'The photon from the jump 3 → 2: the Hα line.', facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: 'Hydrogen’s energy levels, Eₙ = −13.6 eV / n². Zero is a free electron at rest.', facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: 'Cathode, mercury vapor, grid at +V, and a plate held slightly below the grid.', facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: 'An electron crossing the tube. Its energy rises with distance until it can excite an atom.', facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: 'Mercury atoms, struck where the electron has just 4.9 eV.', facts: () => [['first excited state', `${M.FH.ex} eV`]] },
  uv: { text: 'The ultraviolet photons the excited atoms give off.', facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: 'Plate current against grid voltage: peaks 4.9 V apart, each followed by a sharp drop.', facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: 'A de Broglie wave around an orbit, with n whole wavelengths. Only these fit without cancelling.', facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: 'The surface of a nickel crystal.', facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: 'Electrons accelerated through 54 V.', facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: 'The scattered intensity against angle (drawn as a polar plot): a peak at 50°, as diffraction of a 0.167 nm wave predicts.', facts: () => [['θ', `${M.DG.th}°`], ['d sin θ', `${M.DG_LX.toFixed(3)} nm`]] },
};
