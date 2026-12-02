// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Light as particles', sub: 'blackbodies, photoelectrons, X-rays and Compton',
    body: `
      <p class="lede">By 1900 light was a wave: it diffracts, interferes, and obeys Maxwell’s equations. Then a handful of experiments refused to fit. Each was explained by one strange idea: light’s energy comes in lumps, <b>photons</b>, each carrying</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>with Planck’s constant <i>h</i> = 6.626 × 10<sup>−34</sup> J·s. In atomic units, <i>hc</i> = ${M.HC.toFixed(0)} eV·nm: a ${M.EX2.lam} nm violet photon carries ${f(M.EX2_E, 2)} eV.</p>
      <p>The figure follows the evidence in order: the glow of hot objects, electrons knocked out of metal, X-rays and their sharp cutoff, X-rays bouncing off electrons like billiard balls, and photons turning into matter.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: 'Light knocks electrons out of a metal',
  },
  {
    kicker: '4.1', title: 'Blackbody radiation', sub: 'Planck’s quanta',
    body: `
      <p class="lede">Every object glows with a spectrum set by its temperature. A perfect absorber, a <b>blackbody</b>, glows with a universal curve. Hotter bodies are brighter at every wavelength, and their peak moves to shorter wavelength: <b>Wien’s law</b>,</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>The total power per area grows as <i>σT</i><sup>4</sup> (Stefan–Boltzmann, σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>).</p>
      <p><b>Example.</b> The Sun’s surface is at ${M.SUN_T} K, so it peaks at ${f(M.SUN_PEAK, 0)} nm, in the blue-green, and gives off ${sci(M.SUN_FLUX)} W from each square meter. Your skin, at ${M.BODY_T} K, peaks at ${f(M.BODY_PEAK, 2)} μm, in the infrared, which is what thermal cameras see.</p>
      <p>Classical physics shares energy equally among all the modes of the light in a hot cavity. Short wavelengths have endlessly many modes, so it predicts a brightness rising without limit toward the ultraviolet (the grey curve): the <b>ultraviolet catastrophe</b>. In 1900 Planck found the right curve by assuming energy is exchanged only in quanta <i>hf</i>. A short-wavelength quantum costs more than the thermal energy <i>kT</i> available, so those modes are hardly excited, and the curve turns over.</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: 'Planck’s curve and the ultraviolet catastrophe',
  },
  {
    kicker: '4.2', title: 'The photoelectric effect', sub: 'Kmax = hf − φ',
    body: `
      <p class="lede">Light shining on a clean metal knocks out electrons. Three facts defeat the wave picture: below a <b>threshold frequency</b> no electrons come out, however bright the light; the electrons’ top energy depends on the frequency, not the brightness; and they come out at once, even in dim light.</p>
      <p>Einstein’s 1905 explanation: each photon gives all its energy <i>hf</i> to one electron, which must spend at least the <b>work function</b> φ to escape:</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>Brighter light means more photons, so more electrons, but not faster ones. The stopping voltage <i>V</i><sub>stop</sub> that halts the fastest electrons measures <i>K</i><sub>max</sub>. Plotted against <i>f</i>, it is a straight line of slope <i>h</i> for every metal: Millikan’s measurement of <i>h</i> in 1916.</p>
      <p><b>Example.</b> Sodium has φ = ${M.NA.phi} eV. Its threshold is <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz, or λ = ${f(M.L0, 0)} nm. Violet light at ${M.EX2.lam} nm:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>The stopping voltage is ${f(M.EX2_K, 2)} V, and the fastest electrons leave at ${sci(M.EX2_V, 1)} m/s. Red light at 650 nm (1.91 eV) frees none.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: 'Kmax rises with frequency, not brightness',
  },
  {
    kicker: '4.3', title: 'X-rays', sub: 'the photoelectric effect in reverse',
    body: `
      <p class="lede">In an X-ray tube, electrons accelerated through a voltage <i>V</i> slam into a metal target. As they brake, they give off X-rays, a smooth spectrum called <i>bremsstrahlung</i>, “braking radiation”, with sharp lines from the target’s atoms on top.</p>
      <p>The spectrum stops dead at a shortest wavelength. That is where one electron gives its whole kinetic energy <i>eV</i> to one photon:</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>Example.</b> At ${M.EX3.kv} kV, λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm, or ${f(M.EX3_L * 1000, 1)} pm. Raise the voltage and the cutoff moves to shorter wavelength; the copper lines (K<sub>α</sub> at ${M.CU.ka} nm) stay put, since they belong to the atom.</p>
      <p>X-ray wavelengths match the spacing of atoms, so a crystal acts as a diffraction grating. Rays reflecting from successive planes, <i>d</i> apart, travel an extra 2<i>d</i> sin θ, and reinforce when that is a whole number of wavelengths: <b>Bragg’s law</b>,</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>Copper K<sub>α</sub> on rock salt (<i>d</i> = ${M.NACL.d} nm) reflects at θ = ${f(M.BRAGG, 1)}° in first order and ${f(M.BRAGG2, 1)}° in second.</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: 'A sharp cutoff at hc/eV',
  },
  {
    kicker: '4.4', title: 'The Compton effect', sub: 'photons carry momentum',
    body: `
      <p class="lede">In 1923 Arthur Compton scattered X-rays off the loosely bound electrons in graphite and found the scattered X-rays had a longer wavelength, by an amount that depends only on the angle. Waves do not do that. Billiard balls do.</p>
      <p>Treat the X-ray as a photon of momentum <i>h</i>/λ colliding with an electron at rest, and conserve relativistic energy and momentum (chapter 3). The result:</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>Example.</b> Molybdenum X-rays at λ = ${M.EX4.lam} pm scattered through ${M.EX4.th}° leave at ${f(M.EX4_L2, 1)} pm. Their energy falls from ${f(M.EX4_E, 2)} keV to ${f(M.EX4_E2, 2)} keV; the electron recoils with the other ${f(M.EX4_K, 2)} keV.</p>
      <p>The shift is never more than 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm, which is why it is invisible for light: against a 500 nm wavelength it is one part in 100,000. (The figure draws the wavelength change much larger than life.)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: 'A photon bounces off an electron',
  },
  {
    kicker: '4.5', title: 'Pair production and annihilation', sub: 'light into matter, and back',
    body: `
      <p class="lede">A gamma ray with enough energy, passing near a nucleus, can vanish and leave an electron and its antiparticle, the <b>positron</b>, in its place. The positron has the electron’s mass and the opposite charge, so in a magnetic field the two curl opposite ways (Anderson discovered it this way in 1932).</p>
      <p>The photon must supply both rest energies, so the threshold is</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>Example.</b> A ${f(M.EX5.E, 2)} MeV gamma ray makes a pair with ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV of kinetic energy between them.</p>
      <p>The nucleus is needed. A photon has <i>E</i> = <i>pc</i>, but any pair of massive particles has <i>E</i> &gt; <i>pc</i>: in empty space energy and momentum cannot both be conserved. The nucleus takes up the extra momentum, and so little energy that it can be ignored.</p>
      <p>The reverse happens too. A slow positron meets an electron and both vanish into two gamma rays of ${f(M.ANN_E, 0)} keV each, flying apart back to back so the total momentum stays zero. PET scanners locate a tracer by detecting these photon pairs.</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: 'A gamma ray becomes an electron and a positron',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: 'The visible band, 0.38 to 0.75 μm. A star near 6000 K peaks inside it.', facts: () => [['violet', '0.38 μm'], ['red', '0.75 μm']] },
  fixed: { text: 'Planck’s curve at 4000, 5000 and 6000 K. Each is above the cooler ones at every wavelength.', facts: () => [['peak, 4000 K', `${M.peakUm(4000).toFixed(3)} μm`], ['peak, 6000 K', `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: 'Planck’s law at the current temperature, scaled so the 6000 K peak is 1.', facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: 'The Rayleigh–Jeans law, classical physics’ answer. Right at long wavelength, absurd at short: it rises without limit.', facts: () => [['grows as', '1/λ⁴']] },
  wien: { text: 'The path the peak traces as the temperature changes: λmax T = 2.898 × 10⁻³ m·K.', facts: () => [['Sun', `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: 'A clean sodium surface. An electron needs the work function to escape.', facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: 'Photons of the current frequency. Their energy is hf, whatever the brightness.', facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: 'Photoelectrons, one for each photon absorbed. The fastest have Kmax = hf − φ.', facts: s => { const k = M.kmax(M.peF(s.c)); return [['Kmax', k > 0 ? `${k.toFixed(2)} eV` : 'none emitted']]; } },
  kline: { text: 'Kmax against frequency: a straight line of slope h, crossing zero at the threshold f₀ and extended back to −φ.', facts: () => [['slope', '4.14 × 10⁻¹⁵ eV/Hz'], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: 'The spectrum of a copper-target tube: bremsstrahlung, plus the Kα and Kβ lines of copper.', facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ['Kα', `${M.CU.ka} nm`], ['Kβ', `${M.CU.kb} nm`]] },
  cutoff: { text: 'The shortest wavelength the tube can make: one electron’s full kinetic energy eV in one photon.', facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: 'Rock salt: sodium and chloride ions in planes 0.282 nm apart.', facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: 'Two rays reflecting from neighboring planes. The lower one travels 2d sin θ further (blue), and they reinforce when that is a whole number of wavelengths.', facts: () => [['λ', `${M.CU.ka} nm`], ['θ, first order', `${f(M.BRAGG, 1)}°`], ['θ, second order', `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: 'An incoming X-ray photon.', facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: 'The scattered photon, its wavelength longer (the change is drawn much larger than life).', facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: 'The electron, knocked away with the momentum and energy the photon lost.', facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: 'The Compton shift against angle: zero straight ahead, 2.43 pm at 90°, 4.85 pm straight back.', facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ['Δλ', `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: 'A heavy nucleus. It absorbs the momentum a lone photon cannot give to a pair, and almost no energy.', facts: () => [] },
  gamma: { text: 'A gamma-ray photon, above the pair threshold.', facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: 'The electron (blue) and positron (red), curling opposite ways in a magnetic field into the page, and spiralling in as they lose energy.', facts: () => [['rest energy, each', `${M.ME} MeV`], ['K shared', `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: 'A slow positron meets an electron. Both vanish into two photons, back to back.', facts: () => [['each photon', `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};
