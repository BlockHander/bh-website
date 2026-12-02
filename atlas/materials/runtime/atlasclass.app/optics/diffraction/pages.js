// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Diffraction', sub: 'slits, apertures and gratings',
    body: `
      <p class="lede">Light passing an edge or through an opening spreads into the shadow. It is the same interference as Chapter 5, now between the waves from every point of one opening, and it sets a hard limit on how sharp any image can be.</p>
      <p>In the figure a grating of hundreds of slits per millimeter splits white light: straight through, all colors stay together; at each side, each color leaves at its own angle, blue bent least and red most, repeated order after order. As the slits crowd closer, the fans swing wider.</p>
      <p>This chapter starts from Huygens’ picture of wave spreading, works out the pattern of one slit and of a round lens, and ends with gratings and the X-ray diffraction that reveals the spacing of atoms.</p>`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: 'A grating spreads light into orders',
  },
  {
    kicker: '6.1', title: 'Huygens’ principle', sub: 'every point a new source',
    body: `
      <p class="lede">Christiaan Huygens (1678): every point on a wavefront acts as a source of small spherical wavelets, and the wavefront a moment later is the surface that touches them all.</p>
      <p>For an open wave that only rebuilds the same plane crest. At a gap in a barrier the wavelets from the edges have nothing beside them to straighten them, so the crests past the gap curve round into the shadow: <b>diffraction</b>. Fresnel later added that the wavelets interfere, which gives the bright and dark directions on the next page.</p>
      <p>How far the wave spreads depends on the gap <i>a</i> compared with the wavelength. The first direction of darkness is at</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>In the figure the gap narrows from ${M.HUY.hi}λ to ${M.HUY.lo}λ and the dashed lines swing from ±${M.spreadOf(M.HUY.hi).toFixed(0)}° to ±${M.spreadOf(M.HUY.lo).toFixed(0)}°. A doorway (about a meter) is 2 million wavelengths of light wide, so light passes it almost unspread and casts a sharp shadow; sound, with wavelengths near a meter, spreads round the door. That difference is why geometric optics works for light in everyday sizes.</p>`,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: 'A wave spreading through a gap',
  },
  {
    kicker: '6.2', title: 'The single slit', sub: 'dark where the slit’s two halves cancel',
    body: `
      <p class="lede">Split a slit of width <i>a</i> into two halves. At the angle where a ray from the top edge travels λ farther than one from the bottom edge, each wavelet in the top half has a partner in the bottom half half a wavelength behind it, and they cancel in pairs: darkness.</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>Adding all the wavelets gives the intensity:</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>The central bright band reaches out to the first dark fringe on either side, so on a screen <i>L</i> away it is <b>2λ<i>L</i>/<i>a</i></b> wide, twice as wide as the side bands; the first side band is only ${(M.SIDE1 * 100).toFixed(1)}% as bright as the center. With helium-neon light (${S.lam} nm), a ${S.ex.toFixed(2)} mm slit and a screen ${S.L.toFixed(2)} m away, the center is ${M.SS_W.toFixed(1)} mm wide.</p>
      <p>In the figure the slit narrows from ${S.hi} mm to ${S.lo} mm and the pattern spreads: the narrower the opening, the wider the light. That inverse relation, between the size of an opening and the angle its light spreads into, is the heart of diffraction. A double slit’s fringes (Chapter 5) are this pattern’s fine ruling: the slit width sets the envelope, the spacing sets the fringes inside it.</p>`,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: 'The single-slit pattern',
  },
  {
    kicker: '6.3', title: 'Circular apertures and resolution', sub: 'the Rayleigh criterion',
    body: `
      <p class="lede">A lens or mirror is a round opening. A distant point source seen through it does not image to a point but to an <b>Airy pattern</b>, a bright disk with faint rings, whose first dark ring is at</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>The 1.22 comes from the round shape: it is the first zero of the Bessel function <i>J</i><sub>1</sub>, ${M.FIRST_ZERO}, divided by π.</p>
      <p>Two point sources, such as two stars or two dots on a page, can be told apart only if their Airy disks do not merge. Lord Rayleigh’s criterion: they are <b>just resolved</b> when the center of one falls on the first dark ring of the other. The sum then dips to about ${(73.5).toFixed(1)}% between the peaks. In the figure the separation sweeps from ${M.AI.lo} to ${M.AI.hi} times that limit.</p>
      <p>The eye’s pupil, ${M.EYE.D * 1000} mm across, in green light (${M.EYE.lam * 1e9} nm):</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>about ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} arcminutes, close to the eye’s actual acuity. The Hubble Space Telescope’s ${M.HUBBLE.D} m mirror reaches ${sci(M.HUBBLE_TH)} rad, ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} arcseconds: bigger telescopes see finer detail as well as fainter light. The same limit bounds microscopes at roughly half a wavelength, and sets the size of the laser spot that reads a Blu-ray disc.</p>`,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: 'The Rayleigh criterion',
  },
  {
    kicker: '6.4', title: 'Diffraction gratings', sub: 'many slits, sharp directions',
    body: `
      <p class="lede">A <b>grating</b> is a great many equally spaced slits (or grooves), a distance <i>d</i> apart. The waves from all of them are in step only where neighbors differ by a whole number of wavelengths:</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>the same condition as two slits, but with thousands of sources the bright lines become very narrow and the light between them almost entirely cancels. A grating of ${M.GR.lpmm} lines per mm has <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm. Green laser light (532 nm) leaves it at ${g532[0].toFixed(1)}° in first order, ${g532[1].toFixed(1)}° in second and ${g532[2].toFixed(1)}° in third; a fourth would need sin θ > 1, so there is none.</p>
      <p>Each wavelength has its own angle, so a grating is a spectrometer, more linear and more dispersive than a prism. In the figure the ruling tightens from ${M.GR.lo} to ${M.GR.hi} lines per mm and the colored orders swing outward.</p>
      <p>How close two wavelengths can be and still be separated is the <b>resolving power</b>, the number of lines lit, <i>N</i>, times the order:</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>Splitting the two yellow sodium lines, ${M.NA_D[0]} and ${M.NA_D[1]} nm, needs <i>R</i> ≈ ${M.NA_R.toFixed(0)}: at least ${M.linesNeeded(1)} lines in first order. The rainbow sheen of a CD or DVD is its track spacing acting as a reflection grating.</p>`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: 'A diffraction grating',
  },
  {
    kicker: '6.5', title: 'X-ray diffraction', sub: 'a crystal as a grating',
    body: `
      <p class="lede">X-rays have wavelengths near 0.1 nm, the spacing of atoms in a solid. A crystal’s planes of atoms each reflect a little of an X-ray beam, and the reflections add up only at angles where they are in step.</p>
      <p>The ray reflecting from the next plane down travels an extra 2<i>d</i> sin θ, where θ is the glancing angle measured from the planes. Strong reflection needs that to be a whole number of wavelengths, the <b>Bragg condition</b> (W. H. and W. L. Bragg, 1913):</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>Rock salt has a cubic cell ${M.NACL.a.toFixed(3)} nm on a side, with one family of planes ${M.NACL.d.toFixed(3)} nm apart. Copper Kα X-rays (λ = ${M.CU_KA} nm) reflect from them at</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>In the figure the beam’s angle sweeps from ${M.BR.lo}° to ${M.BR.hi}°, and the detour (red) grows through one whole wavelength at ${M.braggAngle(1).toFixed(1)}°. Turned around, measured angles give the spacings, and the spacings give the structure: this is how the arrangement of atoms in salt, metals, and in 1953 the double helix of DNA, were worked out.</p>`,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: 'Bragg reflection',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: 'A gap in a barrier, a few wavelengths wide. It narrows and widens over the loop.', facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: 'A plane wave arriving: straight crests, one wavelength apart.', facts: () => [] },
  spread: { text: 'The crests past the gap: straight across the middle, curving round each edge into the shadow.', facts: s => fx(s, 'huygens', c => [['first dark at', `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: 'Huygens wavelets from points across the gap. Each spreads as a half-circle; the new crest touches them all.', facts: () => [] },
  slitPattern: { text: 'The intensity on a screen 1 m away, for helium-neon light through one slit.', facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: 'The first dark fringes, where a sin θ = ±λ: the slit’s two halves cancel.', facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: 'The central bright band, 2λL/a wide: twice as wide as each side band.', facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: 'The image of the first point source: an Airy disk and its faint rings.', facts: () => [['first dark ring', 'sin θ = 1.22 λ/D']] },
  starB: { text: 'The image of the second source, the same shape, shifted by their angular separation.', facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: 'The two intensities added: what a detector or retina receives. Below the Rayleigh limit the dip between the peaks vanishes.', facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [['dip between the peaks', `${(mid / peak * 100).toFixed(0)}% of peak`]]; }) },
  grating: { text: 'A diffraction grating: many parallel slits, evenly spaced.', facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [['lines per mm', lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: 'White light, here three colors: blue 450 nm, green 532 nm, red 650 nm.', facts: () => [] },
  orders: { text: 'The orders. All colors go straight through in order 0; in each higher order every color leaves at its own angle.', facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm, m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: 'The first-order angle for green light, where sin θ = λ/d.', facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `Rock salt, planes of atoms ${M.NACL.d.toFixed(3)} nm apart (sodium and chlorine alternate).`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `Copper Kα X-rays, λ = ${M.CU_KA} nm.`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: 'The reflections off successive planes. They add strongly only when in step.', facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [['2d sin θ', `${p.toFixed(2)} λ`], ['in step', Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: 'The extra path of the lower ray: d sin θ in and d sin θ out.', facts: s => fx(s, 'bragg', c => [['2d sin θ', `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: 'The glancing angle θ, measured from the planes (not from the normal, as in optics elsewhere).', facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ['m = 1 at', deg(M.braggAngle(1))]]) },
};
