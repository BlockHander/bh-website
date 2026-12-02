// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Multiple integrals', sub: 'volume, one column at a time',
    body: `
      <p class="lede">A single integral adds up thin strips to get an area. A <b>double integral</b> adds up thin columns to get a volume, and a <b>triple integral</b> adds up tiny boxes filling a solid.</p>
      <p>The figure stands columns on a square grid under a curved roof, each as tall as the roof at its center. As the grid gets finer, their total volume closes in on the volume under the surface.</p>
      <p>The chapter shows how to compute these sums exactly. Iterate one single integral inside another. Change to polar, cylindrical or spherical coordinates when the region is round. Change variables in general with the Jacobian. Along the way the same integrals give mass and centers of mass.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: 'Columns under a surface',
  },
  {
    kicker: '5.1', title: 'Double integrals over rectangles', sub: 'Riemann sums and Fubini’s theorem',
    body: `
      <p class="lede">Cut the rectangle <i>R</i> into small squares of area Δ<i>A</i>, stand a column of height <i>f</i>(<i>x</i>, <i>y</i>) on each, and add. The limit is the <b>double integral</b>, the volume under the surface:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>For <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4 on [0, 2] × [0, 2], with each column measured at its center:</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p><b>Fubini’s theorem</b> gives the exact value. Integrate in <i>y</i> with <i>x</i> held fixed, then integrate the result in <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>On a rectangle, either order gives the same answer.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: 'n × n columns, closing in on 12',
  },
  {
    kicker: '5.2', title: 'Double integrals over general regions', sub: 'the limits follow the boundary',
    body: `
      <p class="lede">When the region <i>D</i> is not a rectangle, the inner limits become functions. Here <i>D</i> lies between the parabola <i>y</i> = <i>x</i>²/2 and the line <i>y</i> = <i>x</i>, which meet at <i>x</i> = 0 and <i>x</i> = 2.</p>
      <p>Fix <i>x</i>. The slice across <i>D</i> runs from <i>y</i> = <i>x</i>²/2 up to <i>y</i> = <i>x</i>, and its area under the roof <i>z</i> = 1 + <i>y</i> is</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>Sweeping the red slice across <i>D</i> adds up the volume:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>The same region read the other way is 0 ≤ <i>y</i> ≤ 2 with <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>). Reversing the order of integration means redrawing the limits from the picture. Copying them won’t work. With <i>f</i> = 1 the integral is just the area of <i>D</i>, here 2/3.</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: 'A slice sweeping across D',
  },
  {
    kicker: '5.3', title: 'Double integrals in polar coordinates', sub: 'dA = r dr dθ',
    body: `
      <p class="lede">A round region is easier to cut along circles and rays. A polar box from <i>r</i> to <i>r</i> + Δ<i>r</i> and θ to θ + Δθ has area close to <i>r</i> Δ<i>r</i> Δθ. It is wider farther out, which is where the extra <i>r</i> comes from:</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>The volume under <i>z</i> = 2 − <i>r</i>²/2 over the disk <i>r</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(['polar boxes', ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>The exact value is 4π ≈ ${f(M.V3, 3)}. Polar coordinates also settle a famous integral. ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> over the whole plane is π, so ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> over the whole line is √π.</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: 'Polar boxes under a paraboloid',
  },
  {
    kicker: '5.4', title: 'Mass and center of mass', sub: 'integrals with a density',
    body: `
      <p class="lede">A thin plate with density ρ(<i>x</i>, <i>y</i>) (mass per unit area) has mass ∬ ρ <i>dA</i>. Its <b>center of mass</b>, the point it balances on, averages <i>x</i> and <i>y</i> weighted by density:</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>The triangle 0 ≤ <i>y</i> ≤ 2 − <i>x</i>, with ρ = 1 + <i>x</i>, gets denser toward the right. In the figure that shows as thickness:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>So (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR}). With even density it would balance at the centroid (2/3, 2/3). The extra mass on the right pulls the balance point right and, since the right side is narrow, a little down.</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: 'A plate on a pin',
  },
  {
    kicker: '5.5', title: 'Triple integrals', sub: 'adding up a solid',
    body: `
      <p class="lede">A <b>triple integral</b> adds <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> over tiny boxes filling a solid <i>E</i>. With <i>f</i> = 1 it is the volume of <i>E</i>, and with a density it is the mass. It is computed as three nested single integrals, with limits read off the solid.</p>
      <p>The tetrahedron cut from the first octant by <i>x</i> + <i>y</i> + <i>z</i> = 2:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>The figure takes the order <i>dz</i> last instead. At height <i>z</i>, the cross-section is the triangle <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>, with area (2 − <i>z</i>)²/2. Stacking the slices gives</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>There are six orders for a triple integral, and they all give the same answer. Pick the one whose limits are simplest.</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: 'A slice through the tetrahedron',
  },
  {
    kicker: '5.6', title: 'Cylindrical and spherical coordinates', sub: 'round solids, round boxes',
    body: `
      <p class="lede"><b>Cylindrical</b> coordinates are polar coordinates plus a height: (<i>r</i>, θ, <i>z</i>), with <i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ. <b>Spherical</b> coordinates use the distance ρ from the origin, the angle φ down from the positive <i>z</i>-axis, and the same θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>The red spherical box shows where ρ² sin φ comes from. Its sides are about Δρ, ρ Δφ and ρ sin φ Δθ long.</p>
      <p>The ice-cream cone inside the sphere ρ = 2 and above the cone φ = π/4 is a box in spherical coordinates:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>That is about ${f(M.V6, 3)}. With φ running to π instead, the same integral gives the whole ball, 32π/3 ≈ ${f(M.BALL, 2)}.</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: 'An ice-cream cone, and a spherical box',
  },
  {
    kicker: '5.7', title: 'Change of variables', sub: 'the Jacobian',
    body: `
      <p class="lede">A substitution <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>), <i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) stretches small areas by the absolute value of the <b>Jacobian</b>:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p>For <i>x</i> = 2<i>u</i> + <i>v</i>, <i>y</i> = <i>u</i> − <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p>The unit square in the <i>u</i>, <i>v</i> plane maps onto the parallelogram with corners (0, 0), (2, 1), (3, 0) and (1, −1). Its area is 3, and each blue cell of area 1/16 lands on a red cell of area 3/16. So</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>Polar coordinates are a change of variables too. For <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ, the Jacobian is <i>r</i>, which is the <i>r</i> in <i>r</i> <i>dr</i> <i>d</i>θ.</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: 'The unit square, stretched three times',
  },
];

export const PLATES = {
  bSurf: { text: 'The roof z = 4 − x²/2 − y²/4 over the square [0, 2] × [0, 2]. The volume under it is 12.', facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: 'One column per square, as tall as the roof at the square’s center. Their total is a Riemann sum.', facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: 'D: between the parabola y = x²/2 below and the line y = x above, for 0 ≤ x ≤ 2.', facts: () => [['area', '2/3']] },
  iSurf: { text: 'The roof z = 1 + y, standing over D only.', facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: 'The slice at a fixed x: y runs from x²/2 to x. Its area A(x) is the inner integral, and the volume is ∫ A(x) dx.', facts: s => [['x', f(s.iter)], ['y from', `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: 'z = 2 − r²/2, a paraboloid cap meeting the floor at r = 2.', facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: 'Polar boxes: rings cut into wedges. Each has area r Δr Δθ at its middle radius, so the outer ones are larger.', facts: s => { const w = M.WEDGES[s.polar]; return [['wedges × rings', `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: 'The triangular plate, drawn 0.25 thick per unit of density: density 1 at the left edge, 3 at the right tip.', facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: 'The center of mass, where a pin holds the plate level. It rocks a little and stays up.', facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: 'The centroid, the balance point with even density: the average of the corners, (2/3, 2/3).', facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: 'The tetrahedron with corners (0, 0, 0), (2, 0, 0), (0, 2, 0) and (0, 0, 2).', facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: 'The slice at height z: the triangle x + y ≤ 2 − z in the first quadrant.', facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: 'The ice-cream cone: the cone φ = π/4 below, capped by the sphere ρ = 2.', facts: () => [['volume', f(M.V6, 4)], ['fraction of the ball', f(M.V6 / M.BALL, 4)]] },
  sBox: { text: 'A box bounded by two spheres, two cones and two half-planes. Its volume is about ρ² sin φ Δρ Δφ Δθ.', facts: () => [['ρ from', '1.3 to 1.7'], ['φ from', '0.42 to 0.67']] },
  sRho: { text: 'The line from the origin to the box’s far corner: its length is ρ, its angle down from +z is φ, and its shadow’s angle on the floor is θ.', facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: 'The unit square of the u, v plane, drawn above the x, y plane so the two can be told apart.', facts: () => [['area', '1']] },
  jImage: { text: 'The image of the square under x = 2u + v, y = u − v: a parallelogram with area 3 = |J| times the square’s.', facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: 'A small cell and its image. A linear map stretches every cell by the same factor, |J| = 3.', facts: s => [['cell', `${s.jac + 1} of 16`], ['area', '1/16 → 3/16']] },
};
