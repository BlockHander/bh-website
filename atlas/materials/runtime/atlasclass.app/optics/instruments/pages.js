// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Optical instruments', sub: 'the eye, magnifiers, microscopes and telescopes',
    body: `
      <p class="lede">An optical instrument is a few lenses arranged so that the last image lands where an eye can use it, larger, or brighter, or both.</p>
      <p>In the figure a telescope takes the parallel light of a star through a long-focus objective lens, brings it to a point, and sends it out through a short-focus eyepiece, parallel again but tilted ${Math.abs(M.TEL_M)} times as much. As the star drifts across the sky, its image swings eight times as far.</p>
      <p>This chapter starts with the instrument everything else serves, the eye, then builds the magnifier, the compound microscope and the telescope from the lenses of Chapter 3, and ends with what limits them all: how much light gets in, and how sharply a real lens can focus it.</p>`,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: 'A refracting telescope',
  },
  {
    kicker: '4.1', title: 'The eye', sub: 'a lens that changes its power',
    body: `
      <p class="lede">The eye focuses with two elements: the curved cornea, which does about two-thirds of the bending, and the lens behind it. Treated as one thin lens with the retina ${M.RETINA} cm behind (the <b>reduced eye</b>), a relaxed eye focused at infinity has power</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>The image distance is fixed, so to focus on nearer objects the eye must make its lens stronger. Muscles let the lens round out: this is <b>accommodation</b>. To focus at the standard <b>near point</b> of ${M.NEAR} cm the power must rise by 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D, to ${M.P_NEAR.toFixed(1)} D. In the figure the object comes in from far away to ${M.NEAR} cm and the lens fattens to keep the image on the retina.</p>
      <p>The range shrinks with age, to around 1 D by 60, which is why reading glasses arrive in middle age (<b>presbyopia</b>).</p>
      <p>A <b>nearsighted</b> eye is too strong for its length: it cannot focus beyond its <b>far point</b>. With the far point at ${M.MYOPE.far} cm, a diverging lens must make distant objects appear to be ${M.MYOPE.far} cm away, so <i>f</i> = ${f(M.MYOPE_F, 0)} cm and <i>P</i> = ${f(M.MYOPE_P, 1)} D. A <b>farsighted</b> eye with its near point at ${M.HYPER.near} cm needs a converging lens that puts the image of a page ${M.NEAR} cm away at ${M.HYPER.near} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>`,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: 'The eye accommodates',
  },
  {
    kicker: '4.2', title: 'The magnifier', sub: 'more angle, not more size',
    body: `
      <p class="lede">What sets how big something looks is the angle it fills at the eye. Bringing it closer makes the angle larger, but the eye cannot focus nearer than ${M.NEAR} cm. A converging lens lets it come closer anyway.</p>
      <p>Place the object at the lens’s focal point and the rays leave parallel: a relaxed eye sees a virtual image at infinity, filling the angle <i>h</i>/<i>f</i> instead of <i>h</i>/${M.NEAR} cm. The <b>angular magnification</b> is</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>Move the object a little inside <i>F</i>, to ${M.MAG_SO_NEAR.toFixed(2)} cm, and the virtual image comes in to ${M.NEAR} cm, the nearest the eye can focus; the magnification rises to 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}. In the figure the object slides between ${M.MAG_SO_NEAR.toFixed(2)} and ${M.MAG.far} cm, and the dashed rays trace back to a large upright image between ${M.NEAR} and ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm from the lens, on the object’s side. Push the object out to <i>F</i> and that image recedes to infinity.</p>
      <p>A shorter focal length magnifies more, but strong single lenses distort badly; practical magnifiers stop at about 10×. Beyond that, two lenses do better.</p>`,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: 'A magnifying glass',
  },
  {
    kicker: '4.3', title: 'The compound microscope', sub: 'two stages of magnification',
    body: `
      <p class="lede">A microscope’s <b>objective</b>, a short-focus lens, makes a real, inverted, enlarged image of a specimen placed just outside its focal point. The <b>eyepiece</b>, a magnifier, then enlarges that image again.</p>
      <p>In the figure the objective has <i>f</i> = ${O.fo} cm and the specimen sits at ${O.so} cm, so the first image forms at</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>The eyepiece (<i>f</i> = ${O.fe} cm) is placed with that image at its focal point, ${M.MIC_X.toFixed(1)} cm from the objective, so the light leaves parallel and the eyepiece adds ${M.NEAR}/${O.fe} = ${M.MIC_ME}×. The total is the product, ${f(M.MIC_M, 0)}.</p>
      <p>For a real instrument the first image sits a standard <b>tube length</b> <i>L</i> beyond the objective’s focal point, giving</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>for a ${M.LAB.L * 10} mm tube, a ${M.LAB.fo * 10} mm objective (stamped 40×) and a ${M.LAB.fe * 10} mm eyepiece (10×). More magnification than about 1000× reveals no more detail: diffraction (Chapter 6) blurs anything finer than about half the wavelength of light.</p>`,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: 'A compound microscope',
  },
  {
    kicker: '4.4', title: 'The telescope', sub: 'magnifying angles',
    body: `
      <p class="lede">A star is effectively at infinity: its light arrives as parallel rays, tilted by the star’s angle θ. A telescope’s objective brings them to a point in its focal plane, a distance <i>f</i><sub>o</sub> tan θ off the axis.</p>
      <p>The eyepiece shares that focal plane (the tube is <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub> long), so the light leaves it parallel again at a new angle θ′ with tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ. The angular magnification is</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>The minus sign: a <b>Keplerian</b> telescope, two converging lenses, shows the sky upside down. In the figure the star drifts between ${f(T.lo)}° and ${f(T.hi)}°, and the light leaving swings between ${f(M.telOut(T.hi))}° and ${f(M.telOut(T.lo))}°. A <b>Galilean</b> telescope uses a diverging eyepiece placed before the focus, giving an upright view, as in opera glasses.</p>
      <p>A small refractor with a ${M.SCOPE.fo} mm objective and a ${M.SCOPE.fe} mm eyepiece magnifies ${M.SCOPE_M}×: the full Moon, about ${M.MOON}° across, fills ${(M.MOON * M.SCOPE_M).toFixed(0)}° of view. Magnification is not the main thing, though. A telescope’s larger job is to collect light, which grows with the area of its objective, and to resolve detail, which grows with its diameter (Chapter 6).</p>`,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: 'A refracting telescope',
  },
  {
    kicker: '4.5', title: 'Apertures and aberrations', sub: 'f-numbers, and why one lens is not enough',
    body: `
      <p class="lede">An <b>aperture stop</b>, the iris of a camera lens or the pupil of the eye, limits the bundle of rays a lens accepts. Its diameter <i>D</i> sets the <b>f-number</b>:</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>The light reaching each point of the image goes as the stop’s area over the image’s area, so as <i>D</i>²/<i>f</i>², that is, as 1/<i>N</i>². Camera stops step by √2: ${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}. Each step halves the light; from <i>f</i>/2.8 to <i>f</i>/4 cuts it by (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)}. A smaller aperture also gives a greater depth of field, since the cones of light are narrower.</p>
      <p>A real lens has <b>aberrations</b>. Its edge rays focus short of its center rays (spherical aberration, as with the mirror in Chapter 2), and it disperses. A single lens of the flint glass from Chapter 1, with <i>f</i> = ${M.AP.f} cm in yellow light, focuses blue light at</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>and red at ${M.F_RED.toFixed(2)} cm, ${(M.LCA * 10).toFixed(1)} mm apart: <b>chromatic aberration</b>, colored fringes around every edge. In the figure the stop opens and closes; the colored foci stay put but the blur between them grows with <i>D</i>. The cure is the <b>achromatic doublet</b>, a converging crown-glass lens cemented to a weaker diverging flint one, whose dispersions cancel at two wavelengths. Chester Moor Hall made the first in the 1730s; John Dollond patented it in 1758.</p>`,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: 'An aperture stop and chromatic aberration',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `The eye, drawn as a reduced eye: one lens with the retina ${M.RETINA} cm behind it.`, facts: () => [['lens to retina', cm(M.RETINA)]] },
  retina: { text: 'The retina, the light-sensitive layer at the back of the eye. The image must land on it to be sharp.', facts: () => [['image distance', cm(M.RETINA)]] },
  eyeLens: { text: 'The eye’s focusing power, cornea and lens together. Its muscles round the lens to add power for near objects.', facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : 'far away'], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: 'Rays from a point straight ahead. The nearer the point, the more they spread on arrival, and the more the lens must bend them.', facts: s => fx(s, 'eye', c => [['spread (vergence)', `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `A magnifying glass, f = +${M.MAG.f} cm.`, facts: () => [['f', cm(M.MAG.f)], ['image at ∞', `${M.MAG_INF}×`], ['image at 25 cm', `${M.MAG_NEAR}×`]] },
  magObject: { text: `The object, ${M.MAG.h} cm tall, sliding between F and ${M.MAG_SO_NEAR.toFixed(2)} cm.`, facts: s => fx(s, 'magnifier', c => [['<i>s</i><sub>o</sub>', cm(M.magSo(c))]]) },
  magImage: { text: 'The virtual image: upright, enlarged, and far enough away for the eye to focus on.', facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [['<i>s</i><sub>i</sub>', Math.abs(si) > 1e4 ? '∞' : cm(si)], ['angular magnification', `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: 'Two rays from the tip: one parallel to the axis, out through the far F; one through the center, straight on. Traced back, they meet at the virtual image.', facts: () => [] },
  objective: { text: `The objective, f = ${O.fo} cm. It forms a real, inverted, enlarged image of the specimen.`, facts: () => [['<i>f</i><sub>o</sub>', cm(O.fo)], ['<i>m</i><sub>o</sub>', f(M.MIC_MO, 0)]] },
  eyepiece: { text: `The eyepiece, f = ${O.fe} cm, ${M.MIC_X.toFixed(1)} cm from the objective: a magnifier for the first image.`, facts: () => [['<i>f</i><sub>e</sub>', cm(O.fe)], ['<i>m</i><sub>e</sub>', `${M.MIC_ME}×`]] },
  specimen: { text: `The specimen, ${O.so} cm in front of the objective, just outside its focal point.`, facts: () => [['<i>s</i><sub>o</sub>', cm(O.so)]] },
  micImage: { text: 'The first, real image, at the eyepiece’s focal point.', facts: () => [['at', cm(M.MIC_SI)], ['size', `${Math.abs(M.MIC_MO)}× the specimen, inverted`]] },
  micRays: { text: 'Three rays from the top of the specimen. They cross at the first image and leave the eyepiece parallel, for a relaxed eye.', facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `The objective, f = ${T.fo} cm.`, facts: () => [['<i>f</i><sub>o</sub>', cm(T.fo)]] },
  telEyepiece: { text: `The eyepiece, f = ${T.fe} cm, ${T.fo + T.fe} cm behind the objective.`, facts: () => [['<i>f</i><sub>e</sub>', cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: 'The star’s image, a point in the focal plane the two lenses share.', facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: 'Parallel light from a distant star, arriving at a small angle.', facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: 'The light leaving the eyepiece, parallel again at a larger angle on the other side of the axis: the view is inverted.', facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ['tan θ′ / tan θ', f(M.TEL_M, 0)]]) },
  apLens: { text: `A single lens of dense flint glass, f = ${M.AP.f} cm in yellow light.`, facts: () => [['f (blue)', cm(M.F_BLUE)], ['f (red)', cm(M.F_RED)]] },
  stop: { text: 'The aperture stop. Opening it to diameter D lets in light in proportion to D², so to 1/N².', facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: 'Red light. The glass bends it least, so it focuses farthest away.', facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: 'Blue light. The glass bends it most, so it focuses nearest.', facts: () => [['focus', cm(M.F_BLUE)], ['red − blue', cm(M.LCA)]] },
};
