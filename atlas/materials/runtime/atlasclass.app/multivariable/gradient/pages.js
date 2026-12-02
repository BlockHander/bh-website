// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pt = (x, y) => `(${[x, y].map(v => (v < 0 ? '−' : '') + Math.abs(v)).join(', ')})`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Gradients and optimization', sub: 'which way is up, and where is the top',
    body: `
      <p class="lede">Standing on a hillside, you can step in any direction, and each direction has its own slope. One vector, the <b>gradient</b>, holds all of those slopes at once.</p>
      <p>The figure stands at (1, 1) on the hill from Chapter 3. As the blue direction turns on the floor, the red tangent shows how steeply the hill rises or falls that way. It is steepest uphill when the blue arrow lines up with the gradient.</p>
      <p>The second half of the chapter uses the gradient to find the highest and lowest points of a surface. Inside a region, look where the gradient is zero. On a boundary or under a constraint, use <b>Lagrange multipliers</b>.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 140, 26, 18), lit: 'dSlope', look: {}, scene: 'dir',
    fig: 'The slope in every direction',
  },
  {
    kicker: '4.1', title: 'Directional derivatives', sub: 'the slope in any direction',
    body: `
      <p class="lede">The partial derivatives give the slope heading east and heading north. For a unit vector <b>u</b> = ⟨<i>a</i>, <i>b</i>⟩ pointing any other way, the slope is the <b>directional derivative</b>:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = f_x a + f_y b = \nabla f \cdot \mathbf u`)}</div>
      <p>At (1, 1), ∇<i>f</i> = ⟨−1/4, −3/4⟩. Facing northeast, <b>u</b> = ⟨1, 1⟩/√2:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = \frac{-\tfrac14 - \tfrac34}{\sqrt2} = -\frac1{\sqrt2} \approx ${f(M.U45, 3)}`)}</div>
      <p>Facing ⟨3, 4⟩/5 gives −3/20 − 3/5 = ${f(M.U34)}. The direction must be a <i>unit</i> vector. Otherwise the answer is scaled by its length.</p>
      <p>Since ∇<i>f</i> · <b>u</b> = |∇<i>f</i>| cos θ, the slope is largest, |∇<i>f</i>| = √10/4 ≈ ${f(M.GN, 3)}, when <b>u</b> points along ∇<i>f</i>. It is most negative facing the opposite way, and zero at right angles to ∇<i>f</i>, along the level curve. The readout follows the slope as the direction turns once around.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 155, 20, 16), lit: 'dU', look: {}, scene: 'dir',
    fig: 'D_u f = ∇f · u',
  },
  {
    kicker: '4.2', title: 'The gradient', sub: 'steepest ascent, across the level curves',
    body: `
      <p class="lede">The <b>gradient</b> collects the partial derivatives into one vector on the floor:</p>
      <div class="eq">${tex(String.raw`\nabla f = \langle f_x,\ f_y\rangle = \left\langle -\frac x2 + \frac y4,\ -y + \frac x4 \right\rangle`)}</div>
      <p>Two facts follow from 4.1. ∇<i>f</i> points the way <i>f</i> increases fastest, and its length is that fastest rate. And ∇<i>f</i> is <b>perpendicular to the level curve</b> through the point, because along a level curve the rate of change is zero.</p>
      <p>On the map the red gradient arrows cross every blue contour at right angles. They are longest where the contours crowd together. The ink ball follows them uphill from (1.8, −1.6) and curves toward the top. That is the path water would take in reverse.</p>
      <p>In three variables, ∇<i>F</i> is perpendicular to the <b>level surface</b> <i>F</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>k</i>, which makes it a normal vector for the tangent plane. For the sphere <i>x</i>² + <i>y</i>² + <i>z</i>² = 9 at (2, 2, 1), ∇<i>F</i> = ⟨4, 4, 2⟩, and the tangent plane is 2<i>x</i> + 2<i>y</i> + <i>z</i> = 9.</p>`,
    cam: cam('grad', [0, 0, 0], 150, 58, 16), lit: 'gField', look: {}, scene: 'grad',
    fig: 'The gradient field over the contour map',
  },
  {
    kicker: '4.3', title: 'Local extrema and saddle points', sub: 'the second derivative test',
    body: `
      <p class="lede">At a smooth local maximum or minimum the surface is level, so both partial derivatives are 0. Those points, where ∇<i>f</i> = <b>0</b>, are the <b>critical points</b>. For</p>
      <div class="eq">${tex(String.raw`g(x, y) = \frac{x^3 - 3x - y^3 + 3y}{4}`)}</div>
      <p><i>g<sub>x</sub></i> = (3<i>x</i>² − 3)/4 and <i>g<sub>y</sub></i> = (3 − 3<i>y</i>²)/4 vanish at <i>x</i> = ±1, <i>y</i> = ±1: four critical points. The <b>second derivative test</b> sorts them using <i>D</i> = <i>f<sub>xx</sub></i><i>f<sub>yy</sub></i> − <i>f<sub>xy</sub></i>²:</p>
      ${rows(['point', '<i>D</i>', '<i>f<sub>xx</sub></i>', 'type'], M.CRIT.map(c => [pt(c.x, c.y), f(c.D), f(c.fxx, 1), c.kind]))}
      <p>If <i>D</i> &gt; 0 the point is a maximum (<i>f<sub>xx</sub></i> &lt; 0) or a minimum (<i>f<sub>xx</sub></i> &gt; 0). If <i>D</i> &lt; 0 it is a <b>saddle point</b>, up one way and down another. If <i>D</i> = 0 the test says nothing.</p>
      <p>The small rings show it. The ring around the maximum stays below its center and the ring around the minimum stays above. The rings around the saddles climb and dip twice each time around.</p>`,
    cam: cam('crit', [0, 0, 0], 135, 30, 17), lit: 'cSad1', look: {}, scene: 'crit',
    fig: 'A peak, a pit and two saddles',
  },
  {
    kicker: '4.4', title: 'Absolute extrema', sub: 'on a closed, bounded region',
    body: `
      <p class="lede">On a region that is <b>closed</b> (it includes its edge) and <b>bounded</b>, a continuous function always reaches an absolute maximum and an absolute minimum. That is the <b>extreme value theorem</b>. The candidates are the critical points inside and the best points on the edge.</p>
      <p>Take <i>h</i> = <i>x</i>² + 2<i>y</i>² − 2<i>x</i> on the disk <i>x</i>² + <i>y</i>² ≤ 4.</p>
      <p><b>Inside</b>: <i>h<sub>x</sub></i> = 2<i>x</i> − 2 = 0 and <i>h<sub>y</sub></i> = 4<i>y</i> = 0 give (1, 0), where <i>h</i> = −1.</p>
      <p><b>On the edge</b>: <i>y</i>² = 4 − <i>x</i>², so <i>h</i> = 8 − <i>x</i>² − 2<i>x</i> for −2 ≤ <i>x</i> ≤ 2. Its derivative −2<i>x</i> − 2 is 0 at <i>x</i> = −1, where <i>h</i> = 9. The ends of the interval give <i>h</i>(2, 0) = 0 and <i>h</i>(−2, 0) = 8.</p>
      ${rows(['candidate', '(1, 0)', '(−1, ±√3)', '(2, 0)', '(−2, 0)'], [['<i>h</i>', '−1', '9', '0', '8']])}
      <p>The largest value is 9 at (−1, ±√3), on the edge. The smallest is −1 at (1, 0), inside. The point running around the rim of the figure rises and falls through all the edge values.</p>`,
    cam: cam('abs', [0, 0, 1.2], 125, 22, 19), lit: 'aEdge', look: {}, scene: 'abs',
    fig: 'Lowest inside, highest on the rim',
  },
  {
    kicker: '4.5', title: 'Lagrange multipliers', sub: 'the best point on a constraint',
    body: `
      <p class="lede">To make <i>f</i>(<i>x</i>, <i>y</i>) as large as possible while staying on the curve <i>g</i>(<i>x</i>, <i>y</i>) = <i>k</i>, walk along the curve and watch the level curves of <i>f</i> you cross. At the best point you stop crossing them: the level curve just <b>touches</b> the constraint. Touching curves have parallel normals, so</p>
      <div class="eq">${tex(String.raw`\nabla f = \lambda\,\nabla g, \qquad g(x, y) = k`)}</div>
      <p>Maximize <i>f</i> = <i>xy</i> on the circle <i>x</i>² + <i>y</i>² = 2. Then ⟨<i>y</i>, <i>x</i>⟩ = λ⟨2<i>x</i>, 2<i>y</i>⟩, so <i>y</i> = 2λ<i>x</i> and <i>x</i> = 2λ<i>y</i>. Together these force <i>x</i>² = <i>y</i>². With the constraint, <i>x</i>² = <i>y</i>² = 1:</p>
      ${rows(['point', '(1, 1), (−1, −1)', '(1, −1), (−1, 1)'], [['<i>xy</i>', 'maximum 1', 'minimum −1'], ['λ', '1/2', '−1/2']])}
      <p>In the figure the red ∇<i>f</i> and the blue ∇<i>g</i> ride around the circle. They line up exactly where the circle touches the red hyperbolas <i>xy</i> = ±1, which are the level curves of <i>f</i> it reaches at its extremes.</p>
      <p>λ has a meaning: it is the rate at which the best value changes as the constraint value <i>k</i> changes.</p>`,
    cam: cam('lagr', [0, 0, 0], 150, 48, 16), lit: 'lGrads', look: {}, scene: 'lagr',
    fig: '∇f parallel to ∇g',
  },
];

export const PLATES = {
  dSurf: { text: 'The hill of Chapter 3, and the point (1, 1, 2.5) where we stand.', facts: () => [['f(1, 1)', '2.5'], ['∇f(1, 1)', '⟨−0.25, −0.75⟩']] },
  dU: { text: 'A unit vector u on the floor, turning once around. Each direction has its own slope.', facts: s => [['u', `⟨${f(Math.cos(s.dir))}, ${f(Math.sin(s.dir))}⟩`]] },
  dSlope: { text: 'The tangent to the hill in the direction u. Its slope is D_u f = ∇f · u, between −|∇f| and |∇f|.', facts: s => [['D_u f', f(M.DU(s.dir), 3)], ['largest possible', f(M.GN, 3)]] },
  dGrad: { text: '∇f(1, 1) = ⟨−1/4, −3/4⟩, drawn at twice its length. Facing this way the slope is steepest, √10/4.', facts: () => [['|∇f|', f(M.GN, 4)], ['direction', `${f(M.UPHILL * 180 / Math.PI, 1)}° from +x`]] },
  gMap: { text: 'Level curves of the hill at heights 0.5 to 2.5, seen from above.', facts: () => [['top', '(0, 0)']] },
  gField: { text: 'The gradient at each grid point, drawn at 0.6 of its length. It points straight uphill, across each level curve at a right angle, and is zero only at the top.', facts: () => [['∇f(1, 1)', '⟨−0.25, −0.75⟩'], ['∇f(0, 0)', '⟨0, 0⟩']] },
  gClimb: { text: 'A path that always heads along ∇f. It meets every level curve at a right angle and ends at the top, where ∇f = 0.', facts: s => [['progress', `${f(100 * s.grad, 0)}%`]] },
  cSurf: { text: 'g(x, y) = (x³ − 3x − y³ + 3y)/4, clipped to −1.6 ≤ z ≤ 1.6. Its gradient is zero at four points.', facts: () => [['g_x', '(3x² − 3)/4'], ['g_y', '(3 − 3y²)/4']] },
  cMax: { text: 'A local maximum: D > 0 and g_xx < 0. Every nearby point is lower; the ring around it stays below.', facts: () => [['g(−1, 1)', '1'], ['D', '2.25']] },
  cMin: { text: 'A local minimum: D > 0 and g_xx > 0. The ring around it stays above.', facts: () => [['g(1, −1)', '−1'], ['D', '2.25']] },
  cSad1: { text: 'A saddle: D < 0. Along x the surface curves up (g_xx > 0), along y it curves down (g_yy < 0). The ring climbs and dips twice per lap.', facts: () => [['g(1, 1)', '0'], ['D', '−2.25']] },
  cSad2: { text: 'The other saddle, at (−1, −1): here the surface curves down along x and up along y.', facts: () => [['g(−1, −1)', '0'], ['D', '−2.25']] },
  aSurf: { text: 'h(x, y) = x² + 2y² − 2x over the disk of radius 2, drawn at a third of its height.', facts: () => [['h_x', '2x − 2'], ['h_y', '4y']] },
  aEdge: { text: 'The edge of the disk, lifted onto the surface. On it h = 8 − x² − 2x, a function of one variable.', facts: s => { const x = M.HR * Math.cos(s.abs), y = M.HR * Math.sin(s.abs); return [['point', `(${f(x)}, ${f(y)})`], ['h', f(M.Hf(x, y))]]; } },
  aMin: { text: 'The only critical point inside the disk, and the lowest point of all.', facts: () => [['(1, 0)', 'h = −1']] },
  aMax: { text: 'The highest points, on the edge where 8 − x² − 2x peaks at x = −1. No critical point inside could find them.', facts: () => [['(−1, ±√3)', 'h = 9']] },
  lSurf: { text: 'z = xy, a saddle. Unconstrained it has no maximum at all.', facts: () => [['∇(xy)', '⟨y, x⟩']] },
  lCon: { text: 'The constraint x² + y² = 2 on the floor, and lifted onto the surface. The lifted curve rises twice and falls twice.', facts: s => [['xy here', f(Math.cos(s.lagr) * Math.sin(s.lagr) * 2)]] },
  lLevel: { text: 'The hyperbolas xy = 1 and xy = −1. Each touches the circle at two points, the constrained extremes.', facts: () => [['max', '1 at (1, 1), (−1, −1)'], ['min', '−1 at (1, −1), (−1, 1)']] },
  lGrads: { text: '∇f (red, 0.75 scale) and ∇g (blue, 0.3 scale) at a point riding the circle. Where they are parallel, ∇f = λ∇g.', facts: s => { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t); return [['∇f', `⟨${f(y)}, ${f(x)}⟩`], ['∇g', `⟨${f(2 * x)}, ${f(2 * y)}⟩`]]; } },
};
