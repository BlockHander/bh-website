// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const g = x => +x.toFixed(2) + '';                                                  // 22.5, 10, 6.67
const CV = M.CONCAVE, CX = M.CONVEX, CL = M.CONV, DL = M.DIV, S = M.SNELL;
const si = (O, so) => M.imageAt(O.f, so), mg = (O, so) => Math.abs(si(O, so) / so);
// where a board's middle sits, for the camera
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
// the cases as the object slides: s_o, s_i, |M| and what kind of image
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>image</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: 'Chapter 17', title: 'Geometric optics', sub: 'mirrors, refraction and lenses',
    body: `
      <p class="lede">Light from every point of an object spreads out in straight lines. A mirror or a lens bends those lines so that the light from each point comes together again, or seems to: that meeting place is an image.</p>
      <p>In the figure a red arrow slides along the axis of a converging lens. Three rays from its tip cross the lens and meet on the far side, where the blue image stands upside down. Move the object in past the focal point and the rays no longer meet; traced back, they seem to come from an upright image on the object’s own side.</p>
      <p>This chapter treats light as rays: how it reflects, how it bends crossing from one material into another, and how mirrors and lenses use both to form images, found with ray diagrams and with one equation.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: 'A lens forms an image',
  },
  {
    kicker: '17.1', title: 'Reflection', sub: 'the angle in equals the angle out',
    body: `
      <p class="lede">Light travels outward from a source as a wave. A <b>ray</b> is a line drawn in the direction the wave travels, perpendicular to its wavefronts. A laser beam is close to a single ray.</p>
      <p>Rays describe light well whenever the openings and objects it meets are much larger than its wavelength. They fail where light bends around edges or overlaps with itself (diffraction and interference); those need the wave picture.</p>
      <p>When light reflects from a surface, the angles are measured from the <b>normal</b>, the line perpendicular to the surface where the ray strikes. The <b>law of reflection</b>:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>The incident ray, the normal and the reflected ray all lie in one plane. A ray that strikes ${f(M.REFL_EX, 0)}° from the normal leaves ${f(M.REFL_EX, 0)}° from it on the other side, so the ray turns through ${f(180 - 2 * M.REFL_EX, 0)}° between going in and coming out.</p>
      <p>A smooth surface, such as a mirror or still water, has the same normal everywhere, so a parallel beam leaves still parallel: <b>specular reflection</b>, which forms images. A rough surface, such as paper, has a different normal under each ray. Every ray still obeys θ<sub>i</sub> = θ<sub>r</sub>, but they leave in all directions: <b>diffuse reflection</b>, which lets the surface be seen from anywhere but forms no image.</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: 'Specular and diffuse reflection',
  },
  {
    kicker: '17.2', title: 'Images in a plane mirror', sub: 'as far behind as in front',
    body: `
      <p class="lede">Rays leave the tip of the object in every direction. Each one that strikes a flat mirror reflects with θ<sub>i</sub> = θ<sub>r</sub>, and the reflected rays spread apart.</p>
      <p>An eye that catches them traces them back in straight lines, and they all seem to come from one point behind the mirror. That point is the tip of the <b>image</b>. No light actually reaches it, so it is a <b>virtual</b> image: it could not be caught on a screen placed there.</p>
      <p>The geometry of equal angles puts the image exactly as far behind the mirror as the object is in front, and makes it the same size and upright:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>The minus sign is the sign convention for an image behind a mirror: a <b>virtual</b> image has a negative image distance. An object ${f(M.PLANE.ex, 0)} cm in front of a plane mirror has its image at <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm, ${f(M.PLANE.ex, 0)} cm behind the glass. A plane mirror is a spherical mirror with an infinite radius, so its focal length is infinite too and 1/<i>f</i> = 0.</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: 'A plane mirror',
  },
  {
    kicker: '17.3', title: 'Concave mirrors', sub: 'a converging mirror, and where its image goes',
    body: `
      <p class="lede">A <b>concave</b> mirror is curved like the inside of a spoon, part of a sphere of radius <i>R</i> with its centre <i>C</i> in front of the mirror. Rays arriving parallel to the axis reflect through one point, the <b>focal point</b> <i>F</i>, halfway to <i>C</i>:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>Three <b>principal rays</b> from the object’s tip locate the image: one parallel to the axis reflects through <i>F</i>; one through <i>F</i> reflects parallel; one to the mirror’s centre reflects at the same angle on the other side of the axis. Where they cross is the image. Two are enough; the third checks.</p>
      <p>The <b>mirror equation</b> gives the same answer by arithmetic:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>A concave mirror has <i>f</i> > 0. A positive <i>s</i><sub>i</sub> is a <b>real</b> image in front of the mirror, where light really meets, and it is inverted; a negative <i>s</i><sub>i</sub> is a virtual image behind it, upright. <b>Example:</b> an object ${g(CV.ex)} cm away:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Far away, the image is small and near <i>F</i>. At <i>C</i> it is the same size. Between <i>C</i> and <i>F</i> it is enlarged and far off; at <i>F</i> the rays leave parallel and there is no image. Inside <i>F</i> the image is virtual, upright and enlarged: a shaving mirror.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: 'A concave mirror',
  },
  {
    kicker: '17.4', title: 'Convex mirrors', sub: 'a diverging mirror: always small and upright',
    body: `
      <p class="lede">A <b>convex</b> mirror bulges toward the object, like the back of a spoon. Its centre and focal point are behind it, so its focal length is negative: here <i>f</i> = ${f(CX.f, 0)} cm.</p>
      <p>Parallel rays reflect spreading apart, as if from <i>F</i> behind the mirror. The principal rays work the same way with that change: a ray parallel to the axis leaves as if from <i>F</i>; a ray headed toward <i>F</i> leaves parallel; a ray to the centre leaves at the same angle. The reflected rays never meet. Traced back (dashed), they meet behind the mirror.</p>
      <p><b>Example:</b> an object ${g(CX.ex)} cm in front of the mirror:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Wherever the object is, the image is <b>virtual, upright and reduced</b>, between the mirror and <i>F</i>. That is why convex mirrors are used on cars and in shops: they show a wide field of view in a small picture.</p>
      <p>A plane mirror sits between the two kinds: as <i>R</i> grows without limit, <i>f</i> does too, and the mirror equation gives <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>.</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: 'A convex mirror',
  },
  {
    kicker: '17.5', title: 'Refraction', sub: 'n = c/v and Snell’s law',
    body: `
      <p class="lede">Light is slower in a material than in a vacuum. The <b>index of refraction</b> compares the two speeds:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>with <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. Air has <i>n</i> ≈ ${M.N_AIR.toFixed(2)}, water ${M.N_WATER.toFixed(2)}, glass about ${M.N_GLASS.toFixed(2)}. In this glass light travels at ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. In the figure the beads of light arrive at a steady rate but crowd together in the glass, where they are slower.</p>
      <p>A ray crossing into a new material at an angle changes direction: <b>refraction</b>. The angles, measured from the normal, obey <b>Snell’s law</b>:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Going into a material of higher <i>n</i> (slower), the ray bends <b>toward</b> the normal; into lower <i>n</i>, <b>away</b> from it. A ray along the normal goes straight through. Some light also reflects at every boundary.</p>
      <p><b>Example:</b> light in air strikes glass at ${f(S.ex, 0)}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: 'Air into glass',
  },
  {
    kicker: '17.6', title: 'Total internal reflection', sub: 'past the critical angle, no light gets out',
    body: `
      <p class="lede">Now send the light the other way, from glass (<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)}) toward air (<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)}). It bends away from the normal, so the refracted ray is always farther from the normal than the ray inside.</p>
      <p>As θ<sub>1</sub> grows, θ<sub>2</sub> reaches 90°: the refracted ray skims along the surface. That θ<sub>1</sub> is the <b>critical angle</b>. Setting θ<sub>2</sub> = 90° in Snell’s law:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Past the critical angle Snell’s law has no solution (sin θ<sub>2</sub> would exceed 1). No light leaves: all of it reflects back into the glass. That is <b>total internal reflection</b>. In the figure the reflected ray is faint below ${M.CRIT.toFixed(1)}° and takes all the light beyond it.</p>
      <p>It can happen only when light heads toward a material of <b>lower</b> index: from air into glass, sin θ<sub>2</sub> is always less than 1. For water into air, θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°. Optical fibres trap light by total internal reflection, bouncing it along the glass for kilometres.</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: 'Glass to air, past the critical angle',
  },
  {
    kicker: '17.7', title: 'Converging lenses', sub: 'thin lenses: real images and magnifiers',
    body: `
      <p class="lede">A lens refracts light twice, entering and leaving. A <b>converging</b> lens is thicker in the middle: rays arriving parallel to the axis are bent to meet at the focal point <i>F</i> on the far side. A lens has a focal point on each side, the same distance <i>f</i> from its centre. For a <b>thin</b> lens, both bends are drawn at the lens’s centre line.</p>
      <p>The three principal rays: parallel to the axis, out through the far <i>F</i>; through the near <i>F</i>, out parallel; through the centre, straight on. The <b>thin-lens equation</b> is the mirror equation again:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>A converging lens has <i>f</i> > 0. A positive <i>s</i><sub>i</sub> is a real, inverted image on the far side; a negative one is virtual and upright, on the object’s side. <b>Example:</b> <i>f</i> = ${g(CL.f)} cm, object at ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Projectors and cameras use the real image. With the object inside <i>F</i> (${g(CL.ex2)} cm), <i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm: the lens is a magnifying glass, showing an upright image ${mg(CL, CL.ex2).toFixed(0)} times as tall.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: 'A converging lens',
  },
  {
    kicker: '17.8', title: 'Diverging lenses', sub: 'thinner in the middle: always virtual',
    body: `
      <p class="lede">A <b>diverging</b> lens is thinner in the middle. Rays arriving parallel to the axis spread apart as if from the focal point on the near side, so its focal length is negative: here <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>The principal rays: parallel to the axis, out as if from the near <i>F</i>; aimed at the far <i>F</i>, out parallel; through the centre, straight on. The rays that leave never meet, but traced back (dashed) they meet on the object’s side.</p>
      <p><b>Example:</b> an object ${g(DL.ex)} cm from the lens:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Like a convex mirror, a diverging lens alone always forms a <b>virtual, upright, reduced</b> image, between the lens and <i>F</i>. Lenses for short sight are diverging.</p>
      <p>The same equation and the same sign rules serve all four: a concave mirror and a converging lens have <i>f</i> > 0; a convex mirror and a diverging lens have <i>f</i> < 0; and a virtual image always has <i>s</i><sub>i</sub> < 0.</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: 'A diverging lens',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `The object: a red arrow ${O.h} cm tall standing on the axis. It slides in and out, stopping at ${O.stops.map(g).join(', ')} cm.`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: 'The image of the arrow’s tip is where the rays from the tip meet (real, solid) or seem to come from when traced back (virtual, pale).', facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: 'A smooth, polished surface: its normal points the same way everywhere, so a parallel beam reflects as a parallel beam. This is specular reflection, and it forms images.', facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: 'A rough surface, drawn as tilted facets. Each ray obeys θ_i = θ_r at its own facet’s normal, so a parallel beam scatters. This is diffuse reflection.', facts: () => [] },
  specRays: { text: 'Four parallel rays on the mirror. All meet the surface at the same angle and leave at the same angle, still parallel.', facts: s => [['θ_i = θ_r', deg(M.reflTheta(s.c))]] },
  diffRays: { text: 'The same four parallel rays on the rough surface. The law of reflection holds for every ray; only the normals differ.', facts: () => [] },
  reflNormal: { text: 'The normal: perpendicular to the surface at the point the ray strikes. The angle of incidence (red) and the angle of reflection (blue) are both measured from it, not from the surface.', facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: 'A plane mirror. Its focal length is infinite (1/f = 0), so the mirror equation gives s_i = −s_o.', facts: () => [['f', '∞']] },
  plObject: { text: `The object: a red arrow ${M.PLANE.h} cm tall, sliding between ${M.PLANE.lo} and ${M.PLANE.hi} cm from the mirror.`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: 'The image: virtual (no light reaches it), upright, the same size, as far behind the mirror as the object is in front.', facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: 'Three rays from the arrow’s tip. Each reflects with θ_r = θ_i, and they spread apart. Traced back (dashed), all three meet at the tip of the image.', facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `A concave mirror, part of a sphere of radius ${g(M.R_MIRROR)} cm. Rays parallel to the axis reflect through F, ${g(CV.f)} cm in front.`,
    ['Arrives parallel to the axis and reflects through F (or, with the object inside F, away as if from a point behind).', 'Passes through F (or, with the object inside F, comes from the direction of F) and reflects parallel to the axis.', 'Strikes the vertex, the mirror’s centre, where the normal is the axis, so it reflects at the same angle on the other side.']),
  ...imagePlates('cx', 'convex', CX, `A convex mirror, radius ${g(M.R_MIRROR)} cm, its focal point ${g(-CX.f)} cm behind it: f = ${f(CX.f, 0)} cm.`,
    ['Arrives parallel to the axis and reflects as if it came from F behind the mirror.', 'Heads toward F behind the mirror and reflects parallel to the axis.', 'Strikes the vertex and reflects at the same angle on the other side of the axis.']),
  ...imagePlates('cl', 'conv', CL, `A thin converging lens, f = +${g(CL.f)} cm: a focal point ${g(CL.f)} cm on each side.`,
    ['Arrives parallel to the axis and leaves through the far focal point (or as if from it, for an object inside F).', 'Passes through the near focal point (or comes from its direction) and leaves parallel to the axis.', 'Passes through the centre of the lens, where its faces are parallel, and goes straight on.']),
  ...imagePlates('dl', 'div', DL, `A thin diverging lens, f = ${f(DL.f, 0)} cm.`,
    ['Arrives parallel to the axis and leaves as if it came from the near focal point.', 'Heads toward the far focal point and leaves parallel to the axis.', 'Passes through the centre of the lens and goes straight on.']),
  glass: { text: `Glass, n = ${M.N_GLASS.toFixed(2)}: light moves through it at c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s. The beads of light keep arriving at the same rate, so they crowd closer where they are slower.`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: 'The normal at the point where the ray crosses. Both angles are measured from it.', facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: 'The ray in air, striking the glass at θ₁ from the normal.', facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['n₁ sin θ₁', (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: 'The refracted ray, in the glass. It bends toward the normal, because glass has the higher index, and n₂ sin θ₂ equals n₁ sin θ₁.', facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ['n₂ sin θ₂', (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: 'Part of the light reflects from the surface, at the same angle as it came in.', facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: 'A half-cylinder of glass. Light aimed at the centre of the flat face enters the curved side along a radius, along the normal there, so it is not bent going in.', facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: 'The normal to the flat face, at the point the ray reaches it.', facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: 'The critical angle: the angle of incidence at which the refracted ray would leave at 90°, along the surface.', facts: () => [['sin θc = n₂/n₁', (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: 'The ray inside the glass, heading for the flat face.', facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: 'The ray that escapes into air, bent away from the normal. It grows fainter as θ₁ nears the critical angle and is gone beyond it.', facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: 'The reflected ray. Below the critical angle it carries only part of the light; beyond it, all of it: total internal reflection.', facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? 'totally reflected' : 'partly reflected']] },
};
