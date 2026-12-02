// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CV = M.CONCAVE, CX = M.CONVEX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>image</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Mirrors and reflection', sub: 'plane, spherical and corner mirrors',
    body: `
      <p class="lede">A mirror sends each ray back by the law of reflection, θ<sub>i</sub> = θ<sub>r</sub>. Curve the mirror, and the rays from one point of an object can be made to meet again at one point: an image.</p>
      <p>In the figure a red arrow slides along the axis of a concave mirror. Three rays from its tip reflect and cross at the tip of the blue image, which grows, shrinks, flips upright and moves behind the mirror as the object passes the focal point.</p>
      <p>This chapter starts with the flat mirror, then finds where curved mirrors focus and where that rule breaks down, derives the mirror equation for every case, and ends with mirrors that send light straight back where it came from.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: 'A concave mirror forms an image',
  },
  {
    kicker: '2.1', title: 'Plane mirrors', sub: 'how tall a mirror must be',
    body: `
      <p class="lede">Rays from each point of an object reflect from a flat mirror and spread apart. Traced back, they meet at one point behind the mirror, as far behind as the object is in front: a <b>virtual image</b>, upright and the same size.</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>The image is reversed front to back, not left to right: a hand pointing at the mirror has an image pointing back out of it. That is why writing reads backward in a mirror.</p>
      <p><b>How tall a mirror do you need to see all of yourself?</b> In the figure a person ${M.PERSON.h} cm tall, eyes at ${M.PERSON.eye} cm, stands in front of a wall mirror. The ray from the top of the head reaches the eye by reflecting halfway between the two heights, at ${M.TOP_HIT} cm; the ray from the feet reflects halfway between the floor and the eye, at ${M.FOOT_HIT} cm. The mirror needs only the strip between:</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>Half your height, and the distance does not matter: as the person walks from ${M.PL.lo} to ${M.PL.hi} cm away, both reflection points stay put.</p>
      <p>Two more facts follow from θ<sub>i</sub> = θ<sub>r</sub>. Turning a mirror through an angle φ turns the reflected ray through 2φ, which is how laser scanners and old galvanometers magnify a small rotation. And two mirrors at an angle α form 360°/α − 1 images when that is a whole number: ${M.imagesOf(90)} at 90°, ${M.imagesOf(60)} at 60°.</p>`,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: 'A mirror half your height',
  },
  {
    kicker: '2.2', title: 'Spherical mirrors and the paraxial approximation', sub: 'where parallel rays meet, nearly',
    body: `
      <p class="lede">A concave spherical mirror of radius <i>R</i> has its center of curvature <i>C</i> a distance <i>R</i> in front of it. Every normal to the mirror passes through <i>C</i>, so the law of reflection can be applied anywhere on it.</p>
      <p>A ray parallel to the axis at height <i>h</i> meets the mirror where its normal makes an angle θ with the axis, sin θ = <i>h</i>/<i>R</i>. It reflects at θ on the other side of the normal and crosses the axis a distance <i>R</i>/(2 cos θ) from <i>C</i>, so, measured from the mirror,</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>For rays close to the axis (the <b>paraxial</b> rays), cos θ ≈ 1 and they all cross at the <b>focal point</b> <i>F</i>:</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>Farther out they cross short of <i>F</i>. A ray at <i>h</i> = ${M.CA.ex} cm on this ${M.R} cm mirror crosses at ${M.crossAt(M.CA.ex).toFixed(2)} cm, ${M.LSA(M.CA.ex).toFixed(2)} cm closer to the mirror. This blur is <b>spherical aberration</b>; the bright envelope the crossing rays trace is a <b>caustic</b>, the curve of light at the bottom of a coffee cup. In the figure the opening widens from ${M.CA.lo} to ${M.CA.hi} cm and the edge rays (red) slide away from <i>F</i>.</p>
      <p>A <b>parabolic</b> mirror, depth <i>h</i>²/(4<i>f</i>) at height <i>h</i>, sends every ray parallel to its axis through one point. Near the axis a parabola and a sphere of radius 2<i>f</i> agree, which is why the paraxial rules below hold for both. Large telescope mirrors are parabolic (or more complex shapes); car headlights use the same shape in reverse, with the bulb at <i>F</i>.</p>`,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: 'Spherical aberration',
  },
  {
    kicker: '2.3', title: 'Concave mirrors and the mirror equation', sub: 'one equation for every case',
    body: `
      <p class="lede">Three <b>principal rays</b> from the tip of an object locate its image: one parallel to the axis reflects through <i>F</i>; one through <i>F</i> reflects parallel; one to the vertex reflects symmetrically about the axis.</p>
      <p>Similar triangles in that diagram give, for paraxial rays, the <b>mirror equation</b> and the <b>magnification</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>Signs: <i>s</i><sub>i</sub> > 0 is a real image in front of the mirror, <i>s</i><sub>i</sub> < 0 a virtual one behind it; <i>M</i> < 0 means inverted. With <i>f</i> = +${M.F} cm and the object at ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Beyond <i>C</i> the image is real, inverted and reduced; at <i>C</i> it is the same size; between <i>C</i> and <i>F</i> it is enlarged; at <i>F</i> the rays leave parallel and there is no image; inside <i>F</i> the image is virtual, upright and enlarged. That last case is a shaving or makeup mirror.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: 'A concave mirror',
  },
  {
    kicker: '2.4', title: 'Convex mirrors', sub: 'a wider view, a smaller image',
    body: `
      <p class="lede">A <b>convex</b> mirror bulges toward the object. Parallel rays reflect as if they came from a focal point behind it, so its focal length is negative: <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm here.</p>
      <p>The same mirror equation holds. For an object ${g(CX.ex)} cm away:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>For any real object 1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> is negative, so a convex mirror always forms a <b>virtual, upright, reduced</b> image between the mirror and <i>F</i>. In exchange it shows a wide field of view: store security mirrors and the passenger-side mirrors of cars.</p>
      <p>A typical passenger mirror has <i>R</i> ≈ ${g(M.CAR.R / 100)} m, so <i>f</i> = ${f(M.CAR_F / 100, 1)} m. A car ${g(M.CAR.so / 100)} m behind appears at <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m with <i>M</i> = ${M.CAR_M.toFixed(4)}: an image 1/${(1 / M.CAR_M).toFixed(0)} of the car’s size, smaller than a flat mirror would show. The brain judges distance by size, so it places the car farther back than it is; hence the warning etched on the glass, objects in mirror are closer than they appear.</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: 'A convex mirror',
  },
  {
    kicker: '2.5', title: 'Corner mirrors and retroreflectors', sub: 'sending light straight back',
    body: `
      <p class="lede">Each reflection reverses a ray’s component along the mirror’s normal. Two reflections in a row, from mirrors meeting at an angle α, turn the ray through a fixed angle whatever direction it came from:</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>In the figure the angle between the mirrors sweeps from ${M.CO.lo}° to ${M.CO.hi}°, and the outgoing blue ray swings through twice as much. At α = 90° the deviation is ${M.deviationOf(90)}°: the ray leaves exactly antiparallel to the way it came, whatever its angle, as long as it strikes both mirrors.</p>
      <p>Three mirrors meeting at right angles, a <b>corner cube</b>, do the same in three dimensions: each reflection reverses one component of the direction, so (<i>x</i>, <i>y</i>, <i>z</i>) becomes (−<i>x</i>, −<i>y</i>, −<i>z</i>). Bicycle reflectors and road signs use arrays of small corner cubes, and the arrays of corner cubes left on the Moon by Apollo 11, 14 and 15 still return laser pulses fired from Earth. Timing the round trip measures the Earth–Moon distance to within millimeters, and shows the Moon receding by about 3.8 cm a year.</p>`,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: 'Two mirrors at an angle',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['<i>s</i><sub>o</sub>', cm(so)], ['<i>s</i><sub>i</sub>', cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['<i>s</i><sub>o</sub>', cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `The object: a red arrow ${O.h} cm tall on the axis. It slides in and out, stopping at ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [['<i>s</i><sub>o</sub>', cm(M.soOf(scene, c))], ['<i>h</i><sub>o</sub>', cm(O.h)]]) },
    [`${p}Image`]: { text: 'The image of the arrow’s tip is where the rays from the tip meet (real, solid) or seem to come from when traced back (virtual, pale).', facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: 'The wall the mirror hangs on. Only the part of it between the two reflection points needs to be mirror.', facts: () => [] },
  need: { text: `The mirror you need: from ${M.FOOT_HIT} cm (halfway up to your eyes) to ${M.TOP_HIT} cm (halfway between your eyes and the top of your head). It is half your height and does not depend on how far away you stand.`, facts: () => [['bottom edge', `${M.FOOT_HIT} cm`], ['top edge', `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `A person ${M.PERSON.h} cm tall with eyes at ${M.PERSON.eye} cm, walking toward and away from the mirror.`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: 'The image: virtual, upright, the same size, as far behind the mirror as the person is in front.', facts: s => fx(s, 'plane', c => [['<i>s</i><sub>i</sub>', cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: 'The rays from the top of the head and from the feet that reach the eye. Each reflects where the line from the eye to that point of the image crosses the mirror.', facts: () => [['top ray reflects at', `${M.TOP_HIT} cm`], ['foot ray reflects at', `${M.FOOT_HIT} cm`]] },
  sphere: { text: `A concave spherical mirror, radius ${M.R} cm. Its normals all pass through its center of curvature C.`, facts: () => [['R', cm(M.R)], ['f = R/2', cm(M.F)]] },
  focus: { text: 'The paraxial focal point F, halfway from the mirror to C, and C itself. Rays close to the axis cross the axis at F.', facts: () => [['F', `${M.F} cm from the mirror`], ['C', `${M.R} cm`]] },
  parallel: { text: 'Rays arriving parallel to the axis at heights spread over the mirror’s opening. Each obeys θ_i = θ_r about its own normal.', facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: 'The edge rays, the farthest from the axis. They cross it short of F: spherical aberration.', facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ['crosses at', `${M.crossAt(h).toFixed(2)} cm`], ['short of F by', `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `A concave mirror, radius ${M.R} cm. Paraxial rays parallel to the axis reflect through F, ${M.F} cm in front.`,
    ['Arrives parallel to the axis and reflects through F (or, with the object inside F, away as if from a point behind).', 'Passes through F (or, with the object inside F, comes from the direction of F) and reflects parallel to the axis.', 'Strikes the vertex, where the normal is the axis, so it reflects at the same angle on the other side.']),
  ...imagePlates('cx', 'convex', CX, `A convex mirror, radius ${M.R} cm, its focal point ${M.F} cm behind it: f = ${f(CX.f, 0)} cm.`,
    ['Arrives parallel to the axis and reflects as if it came from F behind the mirror.', 'Heads toward F behind the mirror and reflects parallel to the axis.', 'Strikes the vertex and reflects at the same angle on the other side of the axis.']),
  mirrorA: { text: 'Mirror A, along the bottom of the board. The ray meets it first.', facts: () => [] },
  mirrorB: { text: 'Mirror B, hinged to A at the vertex. The angle between them sweeps back and forth.', facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: 'The ray: in (red), off A, off B, and out (blue). Two reflections turn it through 360° − 2α, whatever its starting direction.', facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ['turned through', deg(M.turned(a))]]; }) },
  cornerAngle: { text: 'The angle α between the mirrors. At 90° the ray comes straight back.', facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ['360° − 2α', deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
