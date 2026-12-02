// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Interference', sub: 'two waves, fringes and films',
    body: `
      <p class="lede">Shine one laser through two narrow slits and the light on a screen beyond is not two bright lines but a row of bright and dark stripes. Where the waves from the two slits arrive in step they reinforce; where they arrive half a wavelength apart they cancel.</p>
      <p>In the figure the crests spread from each slit as half-circles, red from one and blue from the other. A point slides along the screen while its two path lengths are compared: bright where they differ by a whole number of wavelengths, dark halfway between.</p>
      <p>Rays cannot explain this; it needs light as a wave. This chapter sets out when waves add and cancel, then follows that one rule through Young’s slits, thin films and coatings, the Michelson interferometer, and Newton’s rings.</p>`,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: 'Two slits',
  },
  {
    kicker: '5.1', title: 'Superposition and coherence', sub: 'waves add; intensities need not',
    body: `
      <p class="lede">Where two light waves overlap, their electric fields add. That is the <b>principle of superposition</b>, and it holds because Maxwell’s equations are linear.</p>
      <p>Two waves of equal amplitude <i>A</i> and the same frequency, out of step by a phase δ, add to a wave of amplitude 2<i>A</i>|cos(δ/2)|. Intensity goes as amplitude squared, so</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>where <i>I</i><sub>0</sub> is one wave alone. In step (δ = 0, 2π, …) the intensity is 4<i>I</i><sub>0</sub>, not 2<i>I</i><sub>0</sub>: <b>constructive</b> interference. Half a cycle out (δ = π, 3π, …) it is zero: <b>destructive</b>. The energy is not lost but moved: averaged over δ the intensity is 2<i>I</i><sub>0</sub>. In the figure δ turns once round and the sum swells and vanishes.</p>
      <p>A difference in path Δ between the two waves gives a phase difference</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>so bright needs Δ = <i>m</i>λ and dark Δ = (<i>m</i> + ½)λ. This only shows if the phase between the waves holds steady: the waves must be <b>coherent</b>. Two separate lamps are not; their phases wander many times a nanosecond and the fringes wash out. Interference experiments split one beam in two. Even then the path difference must stay within the light’s <b>coherence length</b>: about a micrometer for white light, which is why soap films show color only when thin, and up to hundreds of meters for a stabilized laser.</p>`,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: 'Two waves and their sum',
  },
  {
    kicker: '5.2', title: 'Young’s double slit', sub: 'bright where the paths differ by whole wavelengths',
    body: `
      <p class="lede">Thomas Young’s experiment, from the first years of the 1800s, was the first convincing evidence that light is a wave. Light from one source passes two slits a distance <i>d</i> apart; the two slits act as two coherent sources.</p>
      <p>To a point on a distant screen at angle θ, the path from one slit is longer by <i>d</i> sin θ. Bright and dark fringes fall at</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>On a screen a distance <i>L</i> away, at small angles (sin θ ≈ tan θ = <i>y</i>/<i>L</i>), the bright fringes are evenly spaced:</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>A helium-neon laser (λ = ${Y.lam} nm) through slits ${Y.d} mm apart onto a screen ${Y.L.toFixed(2)} m away gives fringes ${M.Y_DY.toFixed(2)} mm apart; the first bright fringe sits only ${M.Y_TH1.toFixed(3)}° off center. Measuring Δ<i>y</i>, <i>L</i> and <i>d</i> measures λ, which is how Young first found the wavelengths of light.</p>
      <p>In the figure, drawn in wavelengths, the slits are ${M.YF.d}λ apart and the screen ${M.YF.L}λ away, so the fringes are about ${M.YF_DY}λ apart. The curve beside the screen is the intensity, cos²(πΔ/λ). (Real slits also have width; Chapter 6 shows how that dims the outer fringes.)</p>`,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: 'Young’s double slit',
  },
  {
    kicker: '5.3', title: 'Thin films', sub: 'soap bubbles and coated lenses',
    body: `
      <p class="lede">A thin film reflects light from both its surfaces. The two reflections overlap, and the film’s thickness sets the path between them.</p>
      <p>The second reflection travels 2<i>t</i> farther, through a film of index <i>n</i>, so the extra optical path is 2<i>nt</i> (near normal incidence). One more rule: a reflection off a medium of <b>higher</b> index flips the wave’s phase by π (half a wavelength); a reflection off a lower index does not.</p>
      <p>An <b>anti-reflection coating</b> of MgF<sub>2</sub> (<i>n</i> = ${M.N_MGF2}) on glass (<i>n</i> = ${M.N_GLASS}): both reflections are off a higher index, so both flip, and only 2<i>nt</i> matters. They cancel when 2<i>nt</i> = λ/2, a quarter-wave layer:</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>Bare glass reflects ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} of the light at each surface; this coating brings that down to about ${pct(M.R_COATED)} at ${M.AR.lam} nm. The cancellation is incomplete because the two reflections are unequal, and it fades toward the ends of the spectrum, which is why coated lenses look faintly purple. In the figure the coating thickens from ${M.FILM.lo} to ${M.FILM.hi} nm and the dip in reflectance slides across the spectrum, sitting at λ = 4<i>nt</i>.</p>
      <p>A <b>soap film</b> in air has only one flip (at its front face), so it reflects a wavelength most strongly when 2<i>nt</i> = (<i>m</i> + ½)λ. The thinnest film that reflects ${M.AR.lam} nm strongly is ${M.SOAP_T.toFixed(0)} nm thick. As a film drains thinner than about a quarter of the shortest visible wavelength, every color cancels and the film turns black just before it pops.</p>`,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: 'An anti-reflection coating',
  },
  {
    kicker: '5.4', title: 'The Michelson interferometer', sub: 'measuring with wavelengths',
    body: `
      <p class="lede">Albert Michelson’s interferometer (1881) splits one beam in two with a half-silvered mirror, sends the halves down two arms to mirrors, and brings them back together on a detector.</p>
      <p>Moving one mirror a distance <i>d</i> lengthens that beam’s round trip by 2<i>d</i>. Each time 2<i>d</i> grows by one wavelength, the detector goes through one bright-dark cycle, a fringe:</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>Counting ${M.MICH.N} fringes of helium-neon light (${M.MICH.lam} nm) means the mirror moved</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>In the figure the mirror travels ${M.MF.hi} wavelengths (drawn much enlarged) and back, and the detector’s brightness rises and falls ${2 * M.MF.hi} times each way.</p>
      <p>Michelson and Morley used it in 1887 to look for Earth’s motion through a light-carrying ether, and found none. The same layout, with arms ${M.LIGO.arm} km long, is LIGO, which first detected gravitational waves in 2015: a passing wave of strain about 10<sup>−21</sup> changes an arm’s length by about ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m, about 1/400 of the width of a proton.</p>`,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: 'A Michelson interferometer',
  },
  {
    kicker: '5.5', title: 'Newton’s rings', sub: 'testing a lens with its own reflections',
    body: `
      <p class="lede">Rest a gently curved lens on a flat plate of glass. Between them is a wedge of air, zero thick at the center and thickening outward as <i>t</i> = <i>r</i>²/2<i>R</i> for a lens surface of radius <i>R</i>.</p>
      <p>Light reflects from the bottom of the lens and the top of the plate. The second reflection (off glass, from air) flips; the first does not. So the two cancel where the extra path 2<i>t</i> is a whole number of wavelengths, including at the center, which is dark. Dark rings fall at</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>For sodium light (${M.NR.lam} nm) and <i>R</i> = ${M.NR.R.toFixed(2)} m, the first three dark rings have radii ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm. They crowd together outward, since <i>r</i> grows only as √<i>m</i>, and they grow with √λ: in the figure the wavelength sweeps from ${M.NR.lo} to ${M.NR.hi} nm and the rings breathe.</p>
      <p>Newton described these rings in his <i>Opticks</i> (1704) without accepting that light was a wave. Opticians still use the effect: a lens laid on a master surface of the right shape shows a few even rings, or none, when it is good, and lopsided ones where it is not.</p>`,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: 'Newton’s rings',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: 'One wave, amplitude 1.', facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: 'A second wave of the same frequency and amplitude, shifted by the phase δ.', facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: 'The two added point by point. Its amplitude is 2|cos(δ/2)|, its intensity 4 cos²(δ/2) times one wave’s.', facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: 'A barrier with two narrow slits. Light from one source passes both, so the two act as coherent sources.', facts: () => [['d (drawn)', `${M.YF.d} λ`]] },
  screen: { text: 'The screen, with the intensity drawn beside it: bright where the two paths differ by a whole number of wavelengths.', facts: () => [['L (drawn)', `${M.YF.L} λ`], ['spacing ≈ λL/d', `${M.YF_DY} λ`]] },
  waves: { text: 'Crests, one wavelength apart: plane waves arriving from the left, half-circles spreading from each slit. Where crest meets crest the light is bright.', facts: () => [] },
  paths: { text: 'The two paths to one point on the screen. Their difference Δ, in wavelengths, decides how bright the point is.', facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `Glass, index ${M.N_GLASS}. Bare, it reflects ${pct(M.R_BARE)} of the light at normal incidence.`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `A coating of magnesium fluoride, index ${M.N_MGF2}, between the air and the glass.`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ['quarter-wave at 550 nm', `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: 'Light arriving almost straight down (drawn tilted so the reflected rays can be told apart).', facts: () => [] },
  coatRefl: { text: 'The reflection off the coating’s top (red) and the one off the glass beneath it (blue). Both flip phase; the blue one travels 2nt farther.', facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ['cancels best at', `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: 'The coated surface’s reflectance across the visible spectrum, against bare glass (gray line).', facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [['least at', `${lm.toFixed(0)} nm`], ['R at 550 nm', pct(M.filmR(th, 550))]]; }) },
  splitter: { text: 'A half-silvered mirror at 45°: it passes half the light and reflects half.', facts: () => [] },
  mirror1: { text: 'The fixed mirror, at the end of one arm.', facts: () => [] },
  mirror2: { text: 'The moving mirror. Each λ/2 it moves adds λ to the round trip and passes one fringe across the detector.', facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ['fringes passed', (2 * d).toFixed(2)]]; }) },
  laser: { text: `A helium-neon laser, ${M.MICH.lam} nm: coherent over far more than the arms’ difference.`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: 'The detector, where the two beams recombine. Its brightness is cos²(2πd/λ).', facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: 'The laser beam, split into two arms and recombined.', facts: () => [] },
  ringsTop: { text: 'The rings seen from above, in reflected light. Dark at the center, where the lens touches the plate.', facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: 'The reflected brightness across a diameter: sin²(2πt/λ), zero wherever the gap is a multiple of λ/2.', facts: () => [] },
  gapPlot: { text: `The thickness of the air gap under a lens surface of radius ${M.NR.R.toFixed(2)} m: t = r²/2R, a few hundred nanometers at the rings.`, facts: () => [['t at r = 1 mm', `${M.gap(1).toFixed(0)} nm`]] },
};
