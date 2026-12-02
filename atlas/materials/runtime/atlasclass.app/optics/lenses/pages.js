// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>image</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Refraction and lenses', sub: 'curved surfaces, thin lenses and lens pairs',
    body: `
      <p class="lede">A lens is two curved surfaces of glass. Each one bends light by Snell’s law, and their curvature is chosen so that all the rays from one point of an object bend toward one point of an image.</p>
      <p>In the figure a red arrow slides along the axis of a converging lens. Three rays from its tip cross the lens and meet at the blue image, real and upside down while the arrow is outside the focal point, virtual and upright once it moves inside.</p>
      <p>This chapter builds the lens from one curved surface, finds its focal length from its shape (the lensmaker’s equation), works through the thin-lens equation for converging and diverging lenses, and then puts two lenses together, the start of every optical instrument.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: 'A lens forms an image',
  },
  {
    kicker: '3.1', title: 'Refraction at a curved surface', sub: 'one surface already forms an image',
    body: `
      <p class="lede">Light from a point in air strikes the rounded end of a glass rod. Each ray meets the surface at its own angle to the normal, which points toward the center of curvature, and bends by Snell’s law. Near the axis they all bend toward one point inside the glass.</p>
      <p>For paraxial rays, sin θ ≈ θ, and the geometry gives one equation for a single spherical surface between indices <i>n</i><sub>1</sub> and <i>n</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p><i>R</i> is positive here because the center of curvature lies in the glass, behind the surface. With <i>R</i> = +${S.R} cm, <i>n</i><sub>2</sub> = ${S.n2.toFixed(2)} and a source ${S.ex} cm away:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Light from very far away (<i>s</i><sub>o</sub> → ∞) focuses at <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm inside. The cornea of the eye works this way: most of the eye’s focusing is done by this one curved surface.</p>
      <p>A flat surface is the case <i>R</i> → ∞, giving <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>: <b>apparent depth</b>. Looking down into water, a fish ${M.FISH.depth} cm deep appears only ${M.FISH_SEEN.toFixed(0)} cm deep (${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}), which is why pools look shallower than they are.</p>`,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: 'A curved glass surface',
  },
  {
    kicker: '3.2', title: 'The lensmaker’s equation', sub: 'focal length from shape',
    body: `
      <p class="lede">A thin lens is two surfaces close together. The first forms an image inside the glass; that image is the object for the second. Applying the single-surface equation twice, with the thickness neglected, gives the <b>lensmaker’s equation</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>Each <i>R</i> is positive when its center of curvature lies beyond the lens (on the side the light leaves toward). A symmetric biconvex lens has <i>R</i><sub>1</sub> = +<i>R</i>, <i>R</i><sub>2</sub> = −<i>R</i>. With <i>n</i> = ${M.LM.n.toFixed(2)} and <i>R</i> = ${M.LM.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Flatten one side (<i>R</i><sub>2</sub> → ∞) and <i>f</i> doubles to ${M.PCX.toFixed(0)} cm. In the figure <i>R</i> sweeps from ${M.LM.hi} cm down to ${M.LM.lo} cm and back; the more sharply curved the lens, the closer its focus.</p>
      <p>The factor <i>n</i> − 1 is really <i>n</i><sub>lens</sub>/<i>n</i><sub>around</sub> − 1. Put the same lens under water and that factor drops from ${(M.LM.n - 1).toFixed(2)} to ${(M.LM.n / M.N_WATER - 1).toFixed(3)}: its focal length grows to ${M.LM_WATER.toFixed(0)} cm. That is why your eyes, which rely on the cornea’s air-to-tissue step, see a blur under water without goggles.</p>
      <p>Opticians quote <b>power</b> instead of focal length: <i>P</i> = 1/<i>f</i> in diopters (D) when <i>f</i> is in meters. The ${M.LM_EX.toFixed(0)} cm lens is +${M.power(M.LM_EX).toFixed(0)} D.</p>`,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: 'A lens’s focal length from its curvature',
  },
  {
    kicker: '3.3', title: 'Converging lenses', sub: 'the thin-lens equation',
    body: `
      <p class="lede">A thin lens obeys the same equation as a mirror, with the image now on the far side when it is real:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>Three principal rays locate the image: parallel to the axis, out through the far focal point; through the near focal point, out parallel; through the center, straight on (the faces are parallel there, and the lens is thin). For <i>f</i> = +${CL.f} cm and an object ${g(CL.ex)} cm away:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Outside 2<i>f</i>: real, inverted, reduced, as in a camera or the eye. Between <i>f</i> and 2<i>f</i>: real, inverted, enlarged, as in a projector. Inside <i>f</i>: virtual, upright, enlarged, a magnifying glass.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: 'A converging lens',
  },
  {
    kicker: '3.4', title: 'Diverging lenses', sub: 'thinner in the middle, always virtual',
    body: `
      <p class="lede">A <b>diverging</b> lens is thinner in the middle. By the lensmaker’s equation its focal length is negative: parallel rays spread out as if from the focal point on the near side. Here <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>The principal rays: parallel in, out as if from the near <i>F</i>; aimed at the far <i>F</i>, out parallel; through the center, straight on. The rays that leave never meet; traced back (dashed) they meet on the object’s side. For an object ${g(DL.ex)} cm away:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>For any real object the image is <b>virtual, upright and reduced</b>, between the lens and <i>F</i>. Eyeglasses for nearsightedness are diverging: this lens is ${f(M.power(DL.f), 0)} D (Chapter 4).</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: 'A diverging lens',
  },
  {
    kicker: '3.5', title: 'Two-lens systems', sub: 'one lens’s image is the next one’s object',
    body: `
      <p class="lede">With two lenses, find the image of the first and treat it as the object of the second. The magnifications multiply.</p>
      <p>In the figure lens 1 (<i>f</i><sub>1</sub> = +${P.f1} cm) has an object ${P.so1} cm in front of it, so its image is at ${f(PX.si1, 0)} cm, inverted, <i>M</i><sub>1</sub> = ${f(PX.m1, 0)}. Lens 2 (<i>f</i><sub>2</sub> = +${P.f2} cm) sits ${P.ex} cm behind lens 1, so that image is ${f(PX.so2, 0)} cm in front of it:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>The final image is real, upright and twice the object’s height, ${f(PX.x2, 0)} cm from lens 1. As lens 2 moves between ${P.lo} and ${P.hi} cm, the first image stays put and the final one slides and changes size.</p>
      <p>Thin lenses in contact simply add their powers, <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>: a +${M.power(M.TOUCH.f1).toFixed(0)} D lens against a ${f(M.power(M.TOUCH.f2), 0)} D lens acts as one of +${M.power(M.TOUCH_F).toFixed(0)} D, <i>f</i> = ${M.TOUCH_F.toFixed(1)} cm. Separated by <i>d</i>, the pair’s focal length is</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>`,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: 'Two lenses in a row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['<i>s</i><sub>o</sub>', cm(so)], ['<i>s</i><sub>i</sub>', cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['<i>s</i><sub>o</sub>', cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `The object: a red arrow ${O.h} cm tall on the axis. It slides in and out, stopping at ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [['<i>s</i><sub>o</sub>', cm(M.soOf(scene, c))], ['<i>h</i><sub>o</sub>', cm(O.h)]]) },
    [`${p}Image`]: { text: 'The image of the arrow’s tip is where the rays from the tip meet (real, solid) or seem to come from when traced back (virtual, pale).', facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `A glass rod, index ${S.n2.toFixed(2)}, with a rounded end of radius ${S.R} cm whose center lies inside the glass.`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: 'A point source on the axis, in air. Its rays spread out toward the glass.', facts: s => fx(s, 'surface', c => [['<i>s</i><sub>o</sub>', cm(M.surfSo(c))]]) },
  surfImage: { text: 'The image: the point in the glass where the refracted rays meet.', facts: s => fx(s, 'surface', c => [['<i>s</i><sub>i</sub>', cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: 'Rays from the source. Each bends by Snell’s law at its own normal, which points to the center of curvature; near the axis they all meet at the image.', facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [['<i>s</i><sub>o</sub>', cm(so)], ['<i>s</i><sub>i</sub>', cm(M.surfImage(so))]]; }) },
  lmLens: { text: `A symmetric biconvex lens, index ${M.LM.n.toFixed(2)}. Its faces curve more tightly, and it grows fatter, as R shrinks.`, facts: s => fx(s, 'lensmaker', c => [['R₁ = −R₂', cm(M.lmR(c))]]) },
  lmFocus: { text: 'The focal point: where rays parallel to the axis cross after the lens.', facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: 'Rays parallel to the axis, each bent at the lens toward the focal point.', facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `A thin converging lens, f = +${g(CL.f)} cm: a focal point ${g(CL.f)} cm on each side.`,
    ['Arrives parallel to the axis and leaves through the far focal point (or as if from the near one, for an object inside F).', 'Passes through the near focal point (or comes from its direction) and leaves parallel to the axis.', 'Passes through the center of the lens, where its faces are parallel, and goes straight on.']),
  ...imagePlates('dl', 'div', DL, `A thin diverging lens, f = ${f(DL.f, 0)} cm.`,
    ['Arrives parallel to the axis and leaves as if it came from the near focal point.', 'Heads toward the far focal point and leaves parallel to the axis.', 'Passes through the center of the lens and goes straight on.']),
  lens1: { text: `Lens 1, converging, f₁ = +${P.f1} cm.`, facts: () => [['f₁', cm(P.f1)], ['<i>s</i><sub>o1</sub>', cm(P.so1)], ['<i>s</i><sub>i1</sub>', cm(PX.si1)]] },
  lens2: { text: `Lens 2, converging, f₂ = +${P.f2} cm. It slides between ${P.lo} and ${P.hi} cm from lens 1.`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ['<i>s</i><sub>o2</sub>', cm(r.so2)], ['<i>s</i><sub>i2</sub>', cm(r.si2)]]; }) },
  pairObject: { text: `The object, ${P.h} cm tall, ${P.so1} cm in front of lens 1.`, facts: () => [['h', cm(P.h)]] },
  image1: { text: 'The image lens 1 forms: real, inverted, the same size. Lens 2 sees it as its object.', facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: 'The final image, formed by lens 2 from the first image. Inverted twice, it is upright.', facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [['from lens 1', cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: 'Three rays from the object’s tip, traced through both lenses. They cross at the first image, then again at the final one.', facts: () => [] },
};
