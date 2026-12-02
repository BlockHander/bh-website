// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Vector fields and line integrals', sub: 'an arrow at every point, and the work of moving through them',
    body: `
      <p class="lede">Wind, a river's current, gravity, an electric field: each puts an <b>arrow at every point</b> of space. A function that does that is a <b>vector field</b>.</p>
      <p>The figure shows one of the simplest, <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Each red particle moves with the arrow where it is, so the field carries them around in circles.</p>
      <p>This chapter adds up a field along a path. A <b>line integral</b> measures the work a force does on something moving along a curve. Some fields, the <b>conservative</b> ones, care only about where the path starts and ends. <b>Green's theorem</b> trades a line integral around a loop for a double integral over the region inside it.</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: 'Particles carried by F = ⟨−y, x⟩',
  },
  {
    kicker: '6.1', title: 'Vector fields', sub: 'an arrow at each point',
    body: `
      <p class="lede">A <b>vector field</b> in the plane assigns a vector to each point:</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>To draw one, pick a grid of points and draw <b>F</b> at each, scaled down so the arrows don't collide. Here <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. At (1, 0) it is ⟨0, 1⟩, straight up. At (0, 2) it is ⟨−2, 0⟩, to the left.</p>
      <p>Two facts are visible. ⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0, so every arrow is <b>perpendicular to the line from the origin</b>. And |<b>F</b>| = √(<i>x</i>² + <i>y</i>²), so arrows grow with distance.</p>
      <p>A <b>flow line</b> is a path whose velocity is always the field: <b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>)). For this field the flow lines are circles, each taking 2π seconds per lap.</p>
      <p>A <b>gradient field</b> is ∇<i>f</i> for some function <i>f</i>, like the gradient arrows of Chapter 4. Newton's gravity, <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³, is one, pointing at the mass and falling off as 1/<i>r</i>².</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: 'F = ⟨−y, x⟩ on a grid',
  },
  {
    kicker: '6.2', title: 'Line integrals of functions', sub: 'adding up f along a curve',
    body: `
      <p class="lede">To add up a function <i>f</i> along a curve <i>C</i>, cut the curve into short pieces of length Δ<i>s</i>, multiply each by <i>f</i> there, and sum. In the limit, with <i>C</i> traced by <b>r</b>(<i>t</i>) for <i>a</i> ≤ <i>t</i> ≤ <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p>If <i>f</i> is a height, this is the <b>area of a fence</b> standing on <i>C</i>. Take <i>C</i> the quarter circle <b>r</b> = ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩, 0 ≤ <i>t</i> ≤ π/2, and <i>f</i> = 1 + <i>xy</i>/2. Then |<b>r</b>′| = 2 and <i>f</i> = 1 + sin 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p>With <i>f</i> = 1 the answer is the curve's length, π. The answer doesn't depend on how <i>C</i> is traced, or in which direction, since <i>ds</i> is always positive.</p>
      <p>Integrating against <i>dx</i> instead of <i>ds</i> is different: <i>dx</i> = −2 sin <i>t dt</i> here, so ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3. That one changes sign when the direction flips.</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: '∫ f ds is the area of the fence',
  },
  {
    kicker: '6.3', title: 'Work and line integrals of fields', sub: 'the part of F along the path',
    body: `
      <p class="lede">A force <b>F</b> moving an object along <i>C</i> does work. Only the part of <b>F</b> along the path counts, <b>F</b> · <b>T</b>, where <b>T</b> is the unit tangent:</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>It is also written ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>. Take <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ from (2, 0) to (0, 2) two ways.</p>
      <p><b>The arc</b> ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩: <b>F</b> · <b>r</b>′ = 4 sin² <i>t</i> + 4 cos² <i>t</i> = 4, so <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}.</p>
      <p><b>The line</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩, 0 ≤ <i>t</i> ≤ 1: <b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4, so <i>W</i> = ${f(M.WORK_SEG, 0)}.</p>
      <p>Same ends, different work. On the arc <b>F</b> points straight along the path. On the line only part of it does. Reversing a path reverses the sign of the work.</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: '2π on the arc, 4 on the line',
  },
  {
    kicker: '6.4', title: 'Conservative fields', sub: 'only the ends matter',
    body: `
      <p class="lede">If <b>F</b> = ∇φ for some function φ, the <b>potential</b>, then <b>F</b> is <b>conservative</b>. The <b>fundamental theorem for line integrals</b> says</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>so the work is the same on <i>every</i> path between the same ends, and zero around any closed loop.</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ is ∇(<i>xy</i>). From (0, 0) to (2, 1), every path gives φ(2, 1) − φ(0, 0) = 2:</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>The test.</b> If ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ, then <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>. On an open region with no holes, ∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> is also enough. For ⟨<i>y</i>, <i>x</i>⟩ both are 1. For the whirl ⟨−<i>y</i>, <i>x</i>⟩ they are −1 and 1, which is why 6.3 found two answers.</p>
      <p>To find φ, integrate <i>P</i> in <i>x</i>: ∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>). Then φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) must equal <i>Q</i> = <i>x</i>, so <i>g</i> is a constant.</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: 'Three paths, one climb',
  },
  {
    kicker: '6.5', title: 'Green\'s theorem', sub: 'the edge, from the spin inside',
    body: `
      <p class="lede">Let <i>C</i> be a simple closed curve traced <b>counterclockwise</b>, around a region <i>D</i>. Then</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>The integrand is the <b>curl</b>: how fast a tiny paddle wheel at each point would spin. The spins of neighboring cells cancel along their shared edges, and only the outer edge is left.</p>
      <p>For the whirl ⟨−<i>y</i>, <i>x</i>⟩, <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2 everywhere, and every wheel turns at 1 radian per second. On the disk of radius 2:</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>Directly: on the circle <b>F</b> · <b>r</b>′ = 4, times 2π, gives 8π too.</p>
      <p><b>Area from the edge.</b> A field with curl 1, such as ½⟨−<i>y</i>, <i>x</i>⟩, gives area = ½∮ <i>x dy</i> − <i>y dx</i>. For the ellipse ⟨<i>a</i> cos <i>t</i>, <i>b</i> sin <i>t</i>⟩ the integrand is <i>ab dt</i>, so the area is π<i>ab</i>.</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: 'Spin inside, circulation around',
  },
];

export const PLATES = {
  fArrows: { text: 'F = ⟨−y, x⟩ at points 0.6 apart, drawn at a quarter of its length. Each arrow is at right angles to the line from the origin.', facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', '√(x² + y²)']] },
  fFlow: { text: 'Particles moving with velocity F. They go around circles at 1 radian per second, so every lap takes 2π seconds, near or far.', facts: s => [['time', `${f(s.field, 1)} s of ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: 'C: the quarter circle ⟨2 cos t, 2 sin t⟩ from (2, 0) to (0, 2). Its speed is |r′| = 2.', facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: 'A fence of height f = 1 + xy/2 standing on C, built as the readout runs. Its area is ∫ f ds.', facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [['f here', f(M.FENCE(x, y))], ['full area', `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: 'The whirl F = ⟨−y, x⟩, for reference.', facts: () => [['curl', '2']] },
  wArc: { text: 'Along the arc, F (blue) points exactly along the path, with |F| = 2 the whole way. The red arrow, F · T, is all of F.', facts: s => [['work so far', f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: 'Along the line, F (blue) is tilted from the path. Only the ink part, F · T = √2, does work.', facts: s => [['work so far', f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: 'The potential φ = xy drawn as a surface. Its gradient is ⟨y, x⟩ = F.', facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: 'Three paths to (2, 1), each lifted onto φ. The work along a path is how far its lifted copy climbs.', facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: 'Start and end. Work = φ(end) − φ(start), whatever the route.', facts: () => [['φ(0, 0)', '0'], ['φ(2, 1)', f(M.DPHI, 0)]] },
  gDisk: { text: 'The disk D of radius 2.', facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: 'Paddle wheels in the whirl. Each spins at half the curl, 1 radian per second, the same everywhere.', facts: () => [['Q_x − P_y', '2'], ['∬ curl dA', '8π']] },
  gEdge: { text: 'The edge, counterclockwise. F · r′ = 4 all the way round, so the circulation is 4 · 2π.', facts: () => [['∮ F · dr', `8π ≈ ${f(M.CIRC, 3)}`]] },
};
