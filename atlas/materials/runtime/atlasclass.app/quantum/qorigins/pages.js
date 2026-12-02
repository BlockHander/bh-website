// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'The quantum idea', sub: 'energy in lumps, particles as waves',
    body: `
      <p class="lede">Fire electrons at two slits one at a time. Each one lands at a single point, as a particle should. But after thousands, the points have piled up in stripes: the interference pattern of a wave that went through both slits at once.</p>
      <p>No picture from everyday life fits that. Classical physics sorted the world into particles, which have positions, and waves, which spread and interfere. Between 1900 and 1927 a run of experiments showed that light and matter are both, and neither: they travel like waves and are detected like particles.</p>
      <p>This chapter follows that run: Planck’s lumps of energy, Einstein’s photons, de Broglie’s matter waves, the two slits that force us to add <i>amplitudes</i> rather than probabilities, and the uncertainty principle that comes with describing a particle by a wave.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: 'Electrons, one at a time, build stripes',
  },
  {
    kicker: '1.1', title: 'Planck’s quantum', sub: 'the blackbody spectrum and E = nhf',
    body: `
      <p class="lede">A hot object glows with a spectrum that depends only on its temperature. Around 1900 classical physics could not produce that curve.</p>
      <p>Treat the radiation in a hot cavity as standing waves, or modes. The number of modes per unit wavelength grows as 1/λ<sup>4</sup>, and classical statistics gives each mode an average energy <i>kT</i>. Together they give the <b>Rayleigh–Jeans law</b>, which fits at long wavelengths and runs off to infinity at short ones, the “ultraviolet catastrophe” (blue in the figure).</p>
      <p>In 1900 Max Planck found the curve that fits (red) by assuming that a mode of frequency <i>f</i> can hold energy only in whole lumps:</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>Weighting each <i>n</i> by the Boltzmann factor <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup>, the mode’s average energy becomes</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p>For low <i>f</i> the lumps are small next to <i>kT</i> and ⟨<i>E</i>⟩ → <i>kT</i>, the classical answer. For high <i>f</i> one lump costs more than the heat can usually supply, so the mode stays nearly empty and the curve turns down.</p>
      <p><b>Example.</b> The Sun’s surface is at about ${M.SUN.T} K. Take the mode at ${M.SUN.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>Classical physics would give that mode ${M.SUN_KT.toFixed(2)} eV, about ${f(M.SUN_RATIO, 0)} times too much. The peak sits at λ<sub>max</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm (Wien’s law, <i>b</i> = ${sci(M.WIEN, 3)} m·K), in the middle of the visible band.</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s is <b>Planck’s constant</b>. Since 2019 it is exact by definition: the kilogram is now defined from it.</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: 'Planck’s curve, and the classical one',
  },
  {
    kicker: '1.2', title: 'Photons', sub: 'light absorbed one quantum at a time',
    body: `
      <p class="lede">In 1905 Einstein went further than Planck: light itself comes in quanta, later called <b>photons</b>, each with</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>The <b>photoelectric effect</b> shows it. Light frees electrons from a metal only above a threshold frequency, however bright it is; above it, the fastest electrons’ energy rises with frequency and not with brightness. One photon gives all its energy to one electron, which needs the <b>work function</b> φ to escape:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Example.</b> A metal with φ = ${eV(M.PE.phi)} in ${M.PE.lam} nm light: <i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)}, so <i>K</i><sub>max</sub> = ${eV(M.PE_K)} and the fastest electrons leave at ${sci(M.PE_V)} m/s. The threshold is <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz, or λ = ${f(M.PE_LAM0, 0)} nm. Millikan’s measurements (1916) confirmed the line’s slope is <i>h</i>, for every metal.</p>
      <p>Photons also carry momentum. Compton (1923) scattered X-rays off electrons and found the scattered wavelength longer by</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>which is exactly what a billiard-ball collision gives when the photon carries <i>p</i> = <i>h</i>/λ. At θ = ${M.CO.th}° the shift is ${M.CO_SHIFT.toFixed(2)} pm: large for a 0.07 nm X-ray, invisible for 500 nm light.</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: 'No electrons below the threshold',
  },
  {
    kicker: '1.3', title: 'Matter waves', sub: 'λ = h/p for electrons too',
    body: `
      <p class="lede">In 1924 Louis de Broglie proposed the reverse: if light waves carry momentum <i>p</i> = <i>h</i>/λ, then a particle with momentum <i>p</i> has a wavelength</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>An electron accelerated from rest through a voltage <i>V</i> has <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>), so λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm (<i>V</i> in volts).</p>
      <p>In 1927 Clinton Davisson and Lester Germer, at Bell Labs, aimed ${M.DG.V} eV electrons at a nickel crystal and counted them at each angle. The counts peaked at ${M.DG.th}°. The surface rows of nickel atoms are ${M.DG.d} nm apart, and a grating of spacing <i>d</i> sends its first peak where <i>d</i> sin θ = λ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>They agree to ${f(100 * M.DG_ERR, 1)}%. The same year G. P. Thomson sent electrons through thin metal films and saw diffraction rings. Davisson and Thomson shared the 1937 Nobel Prize.</p>
      <p>Why don’t we see it in daily life? A ${M.BALL.m} kg baseball at ${M.BALL.v} m/s has λ = ${sci(M.BALL_LAM)} m, some 10<sup>19</sup> times smaller than a proton. Wave effects matter only when λ is comparable to the sizes around it: for electrons in atoms, they are everything.</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: 'Electrons diffract off a crystal',
  },
  {
    kicker: '1.4', title: 'Two slits, one electron', sub: 'add amplitudes, then square',
    body: `
      <p class="lede">Send electrons at two slits so slowly that only one is ever in the apparatus. Each lands at one point. Yet the points build bright and dark fringes. Claus Jönsson first did it with electrons through real slits in 1961; in 1989 a Hitachi team led by Akira Tonomura recorded the fringes building up one electron at a time.</p>
      <p>If each electron went through one slit or the other, the pattern would be the sum of the two one-slit patterns, |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>, with no dark fringes (blue). Instead, quantum mechanics gives each path an <b>amplitude</b>, a complex number, adds the amplitudes, and only then squares:</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>The last term is the interference: where the two amplitudes arrive out of step it cancels the others, and no electron ever lands.</p>
      <p><b>Example.</b> Electrons at ${M.SL.V} eV have λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm. With slits ${f(M.SL.d * 1e6, 1)} μm apart and a screen ${f(M.SL.D, 1)} m away, bright fringes are spaced</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>Put a detector at the slits to learn which way each electron went, and the fringes vanish: the pattern becomes |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup>. Knowing the path removes one of the amplitudes from the sum.</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: 'Amplitudes add; probabilities don’t',
  },
  {
    kicker: '1.5', title: 'The uncertainty principle', sub: 'a narrow packet needs many wavelengths',
    body: `
      <p class="lede">A single wave of wavenumber <i>k</i> has an exact momentum <i>p</i> = ħ<i>k</i> (ħ = <i>h</i>/2π) and is spread over all space. To make a particle that is somewhere, add waves of different <i>k</i>: they reinforce in one region and cancel elsewhere, giving a <b>wave packet</b>.</p>
      <p>The narrower the packet, the wider the range of <i>k</i> it needs (the figure squeezes and relaxes one). For a Gaussian packet the two spreads (standard deviations) multiply to exactly ½: σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½. Any other shape does worse. Since <i>p</i> = ħ<i>k</i>, this is Heisenberg’s <b>uncertainty principle</b> (1927; Kennard proved this exact form the same year):</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>It is not a limit on our instruments. A particle with a definite position and a definite momentum does not exist, any more than a wave can have a single wavelength and be in one place.</p>
      <p><b>Example.</b> An electron held within σ<sub><i>x</i></sub> = ${M.UN.dx} nm, about an atom’s size:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Confinement alone costs about an electron-volt of kinetic energy: the scale of chemistry. This is why an electron cannot fall into the nucleus. Squeezing it closer raises its kinetic energy faster than it lowers its potential energy.</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: 'Narrow in x, wide in k',
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `An electron gun: electrons accelerated through ${M.SL.V} V, sent so slowly that only one is ever on its way.`, facts: () => [['λ = h/p', `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: 'Two slits. Each gives the electron one path to the screen, and each path its own amplitude.', facts: () => [['spacing d', `${f(M.SL.d * 1e6, 1)} μm`], ['fringe spacing', `${M.SL_DY.toFixed(1)} μm at ${M.SL.D.toFixed(1)} m`]] },
  screen: { text: 'The screen, face on. Each electron lands at one point; where it lands is random, with the probability |ψ₁ + ψ₂|².', facts: s => [['electrons so far', `${M.dualN(s.c)}`]] },
  pattern: { text: 'Red: |ψ₁ + ψ₂|², the pattern the electrons build, with dark fringes where the amplitudes cancel. Blue: |ψ₁|² + |ψ₂|², what particles going through one slit or the other would give.', facts: () => [['interference term', '2 Re(ψ₁*ψ₂)']] },
  band: { text: 'The visible band, 400 to 700 nm. Below about 4000 K most of a blackbody’s light is infrared.', facts: () => [] },
  planck: { text: 'Planck’s law: each mode holds whole quanta hf. High-frequency modes cost more than the heat can supply, so the curve turns down. Grey: the same at 4000 K.', facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ['λmax = b/T', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: 'The Rayleigh–Jeans law: every mode gets kT and the number of modes grows as 1/λ⁴, so it predicts unlimited power at short wavelengths.', facts: () => [['average per mode', 'kT'], ['at 500 nm, 5800 K', `${M.SUN_RATIO.toFixed(0)} × Planck’s`]] },
  peak: { text: 'The peak, at λmax = b/T: it moves to shorter wavelengths as the temperature rises.', facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `A clean metal with work function φ = ${M.PE.phi.toFixed(2)} eV, the least energy that frees one of its electrons.`, facts: () => [['threshold f₀', `${sci(M.PE_F0)} Hz`], ['longest λ', nm(M.PE_LAM0)]] },
  light: { text: 'Light arriving as photons, each with energy hf. A brighter beam brings more photons, not bigger ones.', facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: 'Electrons freed one per photon, with up to hf − φ of kinetic energy. Below the threshold, none.', facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : 'none freed']]; } },
  kgraph: { text: 'K_max against frequency: a straight line of slope h, the same for every metal. It crosses the axis at f₀ and, extended, meets the K-axis at −φ.', facts: () => [['slope h', `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `A nickel crystal. Its surface rows of atoms, ${M.DG.d} nm apart, act as a grating for waves of about that wavelength.`, facts: () => [['row spacing d', `${M.DG.d} nm`]] },
  beam: { text: `Electrons accelerated through ${M.DG.V} V, striking the crystal head on.`, facts: () => [['λ = h/√(2meV)', `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: 'How many electrons come off at each angle (schematic; the distance from the impact point is the count). A peak at 50°, where waves from neighboring rows arrive in step.', facts: () => [['peak at', `${M.DG.th}°`], ['d sin θ', `${M.DG_BRAGG.toFixed(3)} nm`], ['de Broglie λ', `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: 'The detector, swung from angle to angle to count the scattered electrons.', facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: 'The packet: the real part of ψ (red) inside its envelope |ψ| (grey). It is the sum of the waves below.', facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: 'The waves the packet is built from, one bar per wave: its amplitude against its wavenumber k = p/ħ.', facts: s => [['center k₀', `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: 'The packet’s spread in position and its spread in wavenumber. Squeeze one and the other widens: their product stays ½.', facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};
