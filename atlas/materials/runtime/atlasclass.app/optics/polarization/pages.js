// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Polarization', sub: 'the direction light shakes',
    body: `
      <p class="lede">Light is a transverse wave: its electric field swings at right angles to the way it travels. Which way it swings is its polarization, invisible to the eye and everywhere in technology, from sunglasses to every LCD screen.</p>
      <p>In the figure unpolarized light, swinging every which way, meets two polarizers. The first passes half of it, now swinging one way only. The second, turned through θ, passes a share cos² θ of that; at 90° nothing gets through.</p>
      <p>This chapter names the states of polarization, then follows how light becomes polarized: through a polarizer, by reflection at Brewster’s angle, in a crystal that slows one direction, and by scattering in the sky.</p>`,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: 'Light through two polarizers',
  },
  {
    kicker: '7.1', title: 'States of polarization', sub: 'linear, circular, elliptical',
    body: `
      <p class="lede">Any field across the beam is a <i>y</i> part plus a <i>z</i> part. Each swings at the light’s frequency; what matters is how far one is behind the other, the phase φ.</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 or π:</b> the parts rise and fall together, and the field swings back and forth along one line: <b>linear</b> polarization, here at ±45°.</li>
        <li><b>φ = ±π/2</b> with equal parts: one is at its peak when the other is zero, and the field turns at a steady length: <b>circular</b> polarization, the tip tracing a helix along the beam.</li>
        <li>Anything else: <b>elliptical</b>, the general case.</li>
      </ul>
      <p>In the figure φ turns once round and the end-on view at the right steps through all three. Light from the sun or a bulb is <b>unpolarized</b>: its direction changes at random far too fast to follow, so on average it has no preferred direction.</p>`,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: 'The field along the beam',
  },
  {
    kicker: '7.2', title: 'Polarizers and Malus’s law', sub: 'I = I₀ cos² θ',
    body: `
      <p class="lede">A polarizer passes the part of the field along its transmission axis and absorbs the rest. Edwin Land’s plastic sheet polarizers (from 1929) do it with long molecules lined up in one direction.</p>
      <p>Linearly polarized light at angle θ to the axis keeps the part <i>E</i> cos θ, and intensity goes as the square of the field, so</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>This is Malus’s law (Étienne-Louis Malus, 1809). Unpolarized light, averaged over every direction, loses exactly half at the first polarizer, since the average of cos² θ is ½.</p>
      <p>Two polarizers at 90° pass nothing. Slip a third between them at 45° and light comes through again: ½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)}, one eighth of the original. Each polarizer doesn’t only block; it sets a new direction. An LCD screen works this way: a liquid crystal between crossed polarizers turns the light’s direction, or doesn’t, pixel by pixel.</p>`,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: 'Malus’s law',
  },
  {
    kicker: '7.3', title: 'Polarization by reflection', sub: 'Brewster’s angle',
    body: `
      <p class="lede">Light reflecting from glass or water reflects differently for its two parts: <b>s</b>, the field across the plane of incidence, and <b>p</b>, the field in it.</p>
      <p>At one angle the p part does not reflect at all, and the reflected light is purely s-polarized. David Brewster found it in 1815:</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>For glass (<i>n</i> = ${M.BR.n2.toFixed(2)}) θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°, for water ${M.TH_B_WATER.toFixed(1)}°. At that angle the reflected and refracted rays are exactly 90° apart: the p field in the glass would have to radiate straight along the reflected direction, which an oscillating charge cannot do.</p>
      <p>In the figure the angle sweeps from ${M.BR.lo}° to ${M.BR.hi}°. Head-on both parts reflect ${(M.R0 * 100).toFixed(0)}%; at θ<sub>B</sub> p falls to 0 while s is ${(f.Rs * 100).toFixed(1)}%. Glare off a road or a lake is mostly horizontally polarized for this reason, so polarized sunglasses have a vertical transmission axis.</p>`,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: 'Brewster’s angle',
  },
  {
    kicker: '7.4', title: 'Birefringence and wave plates', sub: 'one direction slower than the other',
    body: `
      <p class="lede">In some crystals light polarized along one axis travels slower than along the other: the crystal has two refractive indices. Calcite’s are ${M.CC.no.toFixed(3)} and ${M.CC.ne.toFixed(3)}, so different that a calcite block shows two images of anything seen through it.</p>
      <p>A thin plate cut with both axes across the beam makes the slow part fall behind by a phase</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>Send in light polarized at 45° to the axes, so the two parts are equal. A <b>quarter-wave plate</b> (Γ = π/2) turns it circular; a <b>half-wave plate</b> (Γ = π) turns it linear again, flipped to the other diagonal. The figure sweeps Γ from 0 to π and back.</p>
      <p>Quartz differs by only Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)}, so a quarter-wave plate for sodium light (${M.QZ.lam} nm) is ${M.QUARTER.toFixed(1)} µm thick; in calcite it would be ${M.QUARTER_CALCITE.toFixed(2)} µm, too thin to make. Circular polarization is how many 3D cinema glasses send a different picture to each eye.</p>`,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: 'A wave plate',
  },
  {
    kicker: '7.5', title: 'Polarization by scattering', sub: 'blue skies, red sunsets',
    body: `
      <p class="lede">Sunlight drives the electrons in each air molecule to shake along its field. A shaking charge radiates in every direction except along its own line of motion.</p>
      <p>Molecules are far smaller than a wavelength, so they scatter in proportion to 1/λ⁴ (Lord Rayleigh, 1871). Blue light at 450 nm scatters ${M.BLUE_RED.toFixed(2)} times as strongly as red at 700 nm, and the sky glows blue. (Sunlight has less violet, and our eyes are less sensitive to it, so the sky is not violet.) At sunset the light crosses so much air that most of the blue is scattered out on the way, leaving red.</p>
      <p>Look at the sky 90° from the sun: the light reaching you could only come from the shaking across your line of sight, so it is strongly polarized. In the figure the light scattered straight up swings only along <i>z</i>. Turn polarized sunglasses while looking there and the sky darkens; honeybees read this pattern to navigate.</p>`,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: 'Rayleigh scattering',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: 'The y part of the electric field, a cosine wave along the beam.', facts: () => [] },
  eZ: { text: 'The z part, the same wave shifted back by the phase φ.', facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: 'The total field at each point along the beam: the y and z parts added as arrows.', facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: 'The beam seen end on: the path the tip of the field traces in one cycle. A line, a circle or an ellipse.', facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: 'Unpolarized light, its field swinging in directions that change at random.', facts: () => [['intensity', 'I₀']] },
  pol1: { text: 'The first polarizer, its transmission axis vertical. It passes half of unpolarized light.', facts: () => [['passes', '½ I₀']] },
  between: { text: 'Light between the polarizers: linearly polarized along the first axis.', facts: () => [['intensity', '½ I₀']] },
  pol2: { text: 'The second polarizer (the analyzer), turned θ from the first.', facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: 'The light through both: polarized along the second axis, with intensity ½ I₀ cos² θ.', facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: 'Malus’s law: the intensity through both polarizers against the angle between them.', facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ['cos² θ', M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `Glass, n = ${M.BR.n2.toFixed(2)}.`, facts: () => [['Brewster’s angle', deg(M.TH_B)]] },
  incident: { text: 'Unpolarized light arriving: equal s (out of the page) and p (in the page) parts.', facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: 'The reflected light. Its p part vanishes at Brewster’s angle, leaving it purely s-polarized.', facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [['s reflected', pct(r.Rs)], ['p reflected', pct(r.Rp)]]; }) },
  refracted: { text: 'The light entering the glass, bent toward the normal by Snell’s law.', facts: s => fx(s, 'brewster', c => [['refraction angle', deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: 'The share of s and p light reflected from air to glass at each angle (the Fresnel equations). The p curve touches zero at Brewster’s angle.', facts: () => [['head-on', pct(M.R0)], ['p is zero at', deg(M.TH_B)]] },
  plate: { text: 'A wave plate: a slice of birefringent crystal with its two axes across the beam.', facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ['quartz thickness', `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: 'The fast axis (red) and slow axis (blue). Light polarized along the slow axis falls behind.', facts: () => [['quartz, fast', `n = ${M.QZ.no}`], ['quartz, slow', `n = ${M.QZ.ne}`]] },
  inLight: { text: 'Light arriving, linearly polarized at 45° to the axes.', facts: () => [] },
  outLight: { text: 'Light leaving: its slow part delayed by Γ.', facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: 'The light leaving, seen end on: a line at Γ = 0, a circle at a quarter wave, the other diagonal at a half wave.', facts: () => [['quarter-wave quartz', `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: 'Sunlight, unpolarized: its field along y and along z in equal parts.', facts: () => [] },
  molecule: { text: 'An air molecule, about a thousand times smaller than the wavelength. Its electrons shake with the field and radiate.', facts: () => [] },
  scatterUp: { text: 'The light scattered straight up. The y shaking cannot radiate along its own line, so only the z part comes this way: polarized.', facts: () => [] },
  forward: { text: 'The beam that goes on, with a little of its blue scattered out.', facts: () => [] },
  scatterPlot: { text: 'Rayleigh scattering against wavelength, compared with red light at 700 nm.', facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
