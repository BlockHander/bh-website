// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 20, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Curves in space', sub: 'a point moving through three dimensions',
    body: `
      <p class="lede">A curve in the plane needed two functions of <i>t</i>. A curve in space needs three, one for each coordinate, and calculus works on each one separately.</p>
      <p>The figure traces a <b>helix</b>, the shape of a spring or a spiral staircase. It goes around a circle while climbing at a steady rate, so its shadow on the floor is a circle and its height is a clock.</p>
      <p>This chapter asks of a space curve the questions that matter for motion. Which way is it heading? How long is it? How sharply does it bend? And for a moving object: what are its velocity and acceleration?</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: 'A helix and its shadow',
  },
  {
    kicker: '2.1', title: 'Vector-valued functions', sub: 'three coordinates, one parameter',
    body: `
      <p class="lede">A <b>vector-valued function</b> gives a vector for each value of <i>t</i>. Drawn from the origin, the tips of the vectors trace a <b>space curve</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>The first two components alone satisfy <i>x</i>² + <i>y</i>² = 4. Every point therefore lies on the cylinder of radius 2 around the <i>z</i>-axis, and the shadow on the floor is that circle. The third component climbs steadily, rising π/2 ≈ ${f(M.PITCH, 3)} per turn.</p>
      <p>Limits, continuity, derivatives and integrals of <b>r</b>(<i>t</i>) are all taken <b>component by component</b>:</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>So <b>r</b> is continuous wherever all three components are. The helix is continuous for every <i>t</i>.</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: 'r(t) = ⟨2 cos t, 2 sin t, t/4⟩',
  },
  {
    kicker: '2.2', title: 'Derivatives and tangent lines', sub: 'the limit of secant vectors',
    body: `
      <p class="lede">The derivative is the limit of a secant vector, the chord from <b>r</b>(<i>t</i>) to <b>r</b>(<i>t</i> + <i>h</i>) divided by <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>For the helix, <b>r</b>′(<i>t</i>) = ⟨−2 sin <i>t</i>, 2 cos <i>t</i>, 1/4⟩. At <i>t</i> = π/3 the point is (1, √3, π/12) and <b>r</b>′ = ⟨−√3, 1, 1/4⟩. The blue secant, drawn as <i>h</i> shrinks, swings onto the red tangent vector:</p>
      ${rows(['<i>h</i>', ...M.HS.map(String)], [['<i>x</i>-part', ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>The limit is −√3 ≈ −1.732. The <b>tangent line</b> at the point runs along <b>r</b>′: (1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩. Divide by the length to get the <b>unit tangent</b>, <b>T</b> = <b>r</b>′/|<b>r</b>′|.</p>
      <p>The usual rules still hold, with two products to watch: (<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′, and the same pattern for ×, keeping the order.</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: 'Secants closing in on r′',
  },
  {
    kicker: '2.3', title: 'Arc length', sub: 'adding up the speed',
    body: `
      <p class="lede">In a short time <i>dt</i> the point moves a distance |<b>r</b>′(<i>t</i>)| <i>dt</i>. Adding these gives the <b>length</b> of the curve:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>For the helix the speed never changes: |<b>r</b>′| = √(4 sin² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}. One turn is therefore</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>That is a little more than the shadow’s circumference, 4π ≈ ${f(4 * Math.PI, 3)}, because the curve also climbs. The red chords approach the length from below:</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>Measuring along the curve gives the <b>arc length parameter</b> <i>s</i> = (√65/4)<i>t</i>. A curve written in terms of <i>s</i> moves at speed 1.</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: 'Chords, closing in on one turn',
  },
  {
    kicker: '2.4', title: 'Curvature', sub: 'how sharply a curve bends',
    body: `
      <p class="lede"><b>Curvature</b> κ is how fast the unit tangent turns per unit of distance along the curve. A straight line has κ = 0, and a circle of radius <i>ρ</i> has κ = 1/<i>ρ</i>:</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>For the helix, <b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sin <i>t</i>, 0⟩, and the formula gives a constant:</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>That is a little less than the 1/2 of its radius-2 shadow. Climbing straightens the curve out.</p>
      <p>The blue <b>osculating circle</b> (the “kissing” circle) has radius 1/κ = 65/32 ≈ ${f(M.RHO, 3)} and is the circle that fits the curve best at the point. For a graph <i>y</i> = <i>f</i>(<i>x</i>), κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>. The parabola <i>y</i> = <i>x</i>² has κ = 2 at its vertex, and the curvature falls off toward 0 as the parabola straightens.</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: 'The circle that fits best',
  },
  {
    kicker: '2.5', title: 'The moving frame', sub: 'T, N and B',
    body: `
      <p class="lede">At each point, three perpendicular unit vectors travel with the curve:</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> points where the curve is going. <b>N</b> points the way it is turning, toward the center of the osculating circle. <b>B</b>, the <b>binormal</b>, is perpendicular to the plane in which the curve is bending.</p>
      <p>For the helix, <b>N</b> = ⟨−cos <i>t</i>, −sin <i>t</i>, 0⟩ always points straight in at the axis, level with the floor. The binormal is ⟨sin <i>t</i>, −cos <i>t</i>, 8⟩/√65, which stays tilted ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° from vertical and turns with the helix.</p>
      <p>How fast <b>B</b> turns measures <b>torsion</b>, the twisting out of the plane. A flat curve has zero torsion. The helix has constant torsion 4/65.</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: 'T, N and B riding the helix',
  },
  {
    kicker: '2.6', title: 'Motion in space', sub: 'velocity and acceleration',
    body: `
      <p class="lede">For a moving object, <b>r</b>′ is the <b>velocity</b> <b>v</b>, |<b>v</b>| is the <b>speed</b>, and <b>v</b>′ is the <b>acceleration</b> <b>a</b>. Going the other way, integrate the acceleration and use the starting values.</p>
      <p>A ball leaves the ground at <b>v</b>(0) = ⟨3, 2, 8⟩ m/s, and gravity gives <b>a</b> = ⟨0, 0, −9.8⟩ m/s². Integrating twice from <b>r</b>(0) = <b>0</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p>It peaks when <i>z</i>′ = 0, at <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s and a height of ${f(M.ZTOP, 3)} m. It lands at <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s, ${f(M.RANGE, 2)} m from the launch point along the ground.</p>
      <p>The acceleration splits into a part along the path and a part across it, <b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>:</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>At launch <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s², so the ball is slowing. At the top <i>a</i><sub>T</sub> = 0 and all 9.8 m/s² turns the path.</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: 'A projectile in space',
  },
];

export const PLATES = {
  hCurve: { text: 'The helix r(t) = ⟨2 cos t, 2 sin t, t/4⟩ for 0 ≤ t ≤ 4π: two turns around the z-axis, climbing π/2 per turn.', facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: 'Drop each point to the floor and the helix becomes the circle x² + y² = 4. The height it forgets is t/4.', facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ['height lost', f(M.R(s.helix)[2])]] },
  hPoint: { text: 'The point at the tip of the position vector r(t), drawn from the origin.', facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: 'The helix, and the point where t = π/3: (2 cos π/3, 2 sin π/3, π/12) = (1, √3, π/12).', facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: 'The chord to r(t + h), divided by h. As h shrinks, it swings onto the tangent and its length approaches the speed.', facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: 'The derivative r′(π/3) = ⟨−√3, 1, 1/4⟩, drawn from the point, and the tangent line through it.', facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: 'One turn of the helix, 0 ≤ t ≤ 2π. Its speed is constant, so its length is speed × time.', facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ['shadow circle', `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: 'Straight chords between points equally spaced in t. Each is shorter than the arc it cuts across, so the total climbs to the length from below.', facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ['short by', f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: 'Every point of a helix is like every other, so its curvature is the same everywhere.', facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ['shadow circle’s κ', '1/2']] },
  kCircle: { text: 'The osculating circle lies in the plane of T and N, has radius 1/κ, and is centered a distance 1/κ along N. It matches the curve’s position, direction and bending at the point.', facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: 'The point where the circle touches. Its center sits just past the z-axis, 65/32 − 2 = 1/32 beyond it.', facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: 'The helix, with the frame drawn where the point is now.', facts: s => [['t', f(s.frame)]] },
  fT: { text: 'The unit tangent T = r′/|r′|. It climbs at the same angle everywhere: its z-part is always 1/√65 ≈ 0.124.', facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: 'The principal normal N = T′/|T′|, toward the center of curvature. For the helix it points level and straight in at the axis.', facts: s => [['N', v3(M.Nv(s.frame), 3)], ['T · N', '0']] },
  fB: { text: 'The binormal B = T × N, perpendicular to the bending plane. For the helix it leans the same amount at every point and turns with it.', facts: s => [['B', v3(M.Bv(s.frame), 3)], ['angle from vertical', `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: 'The ball’s path, a parabola in the vertical plane through the launch point along ⟨3, 2⟩. The faint line under it is its shadow.', facts: () => [['top', `${f(M.ZTOP, 3)} m at ${f(M.TTOP, 3)} s`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: 'The ball at time t, and its shadow on the ground moving at a steady √13 ≈ 3.606 m/s.', facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: 'The velocity, tangent to the path, drawn at 0.25 m per m/s. Only its z-part changes.', facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: 'Gravity’s acceleration, 9.8 m/s² straight down at every instant, drawn at 0.1 m per m/s². Its part along v slows the ball on the way up and speeds it on the way down.', facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};
