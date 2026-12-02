// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 4) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Partial derivatives', sub: 'slopes in more than one direction',
    body: `
      <p class="lede">The temperature in a room depends on where you stand. The height of a hill depends on both how far east and how far north you are. Most quantities depend on more than one thing.</p>
      <p>A function of two variables, <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>), has a graph that is a <b>surface</b>. In the figure, a point roams the floor and its height above the floor is <i>f</i>(<i>x</i>, <i>y</i>).</p>
      <p>The ideas of single-variable calculus carry over one at a time. Limits come first, then the slope in each direction (the <b>partial derivatives</b>), the <b>tangent plane</b> that replaces the tangent line, and the <b>chain rule</b> for a path across the surface.</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: 'A hill: height as a function of place',
  },
  {
    kicker: '3.1', title: 'Functions of two variables', sub: 'a height for every point of the floor',
    body: `
      <p class="lede">A function of two variables gives one number for each point (<i>x</i>, <i>y</i>) of its <b>domain</b>. The hill in the figure is</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>At the point (1, 1) it is 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}. The top of the hill is at the origin, where <i>f</i> = 3, and away from the origin the negative squared terms win, so the hill falls in every direction.</p>
      <p>Some functions limit the domain themselves. <i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) needs <i>x</i>² + <i>y</i>² ≤ 9, a disk of radius 3, and its graph is the upper half of a sphere.</p>
      <p>A function of three variables, such as the temperature <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) at each point of a room, would need four dimensions to graph. It is pictured instead by its <b>level surfaces</b>, the surfaces where <i>T</i> takes one fixed value.</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: 'z = 3 − x²/4 − y²/2 + xy/4',
  },
  {
    kicker: '3.2', title: 'Level curves', sub: 'a map of the hill',
    body: `
      <p class="lede">A horizontal plane <i>z</i> = <i>c</i> cuts the surface along a curve. Dropped to the floor, that curve is the <b>level curve</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>. Drawn together for evenly spaced values of <i>c</i>, the level curves make a <b>contour map</b>, like the lines on a hiking map.</p>
      <p>For the hill, each level curve is an ellipse, tilted by the <i>xy</i> term:</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>The figure sweeps the plane <i>z</i> = <i>c</i> up the hill. The ellipses shrink as <i>c</i> rises and close down on the top at <i>c</i> = 3. Above that height there is no level curve at all.</p>
      <p>The map shows steepness too. Where level curves at equal steps crowd together, the surface is steep. Where they spread apart, it is nearly flat. Here they crowd along the <i>y</i>-direction, because the <i>y</i>²/2 term grows faster than the <i>x</i>²/4 term.</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: 'Level curves, on the hill and on the floor',
  },
  {
    kicker: '3.3', title: 'Limits and continuity', sub: 'approaching from every direction',
    body: `
      <p class="lede">In one variable, <i>x</i> can approach <i>a</i> from only two sides. In the plane, (<i>x</i>, <i>y</i>) can approach (<i>a</i>, <i>b</i>) along infinitely many paths, and a limit must give the same value along all of them.</p>
      <p>Take <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²) near the origin. On the <i>x</i>-axis (<i>y</i> = 0) it is 0. On the line <i>y</i> = <i>x</i> it is 2<i>x</i>²/2<i>x</i>² = 1. Two paths give two answers, so</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>In polar form <i>g</i> = sin 2θ. It depends only on the angle, so along every ray it keeps the same height all the way in. The red points run in along six rays and never come together.</p>
      <p>To show a limit <i>does</i> exist, squeeze it. For <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²), the fraction <i>x</i>²/(<i>x</i>² + <i>y</i>²) is between 0 and 1, so |<i>h</i>| ≤ |<i>y</i>| → 0, and the limit is 0.</p>
      <p><i>f</i> is <b>continuous</b> at (<i>a</i>, <i>b</i>) when its limit there equals <i>f</i>(<i>a</i>, <i>b</i>). Polynomials are continuous everywhere, and rational functions wherever the denominator is not 0.</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: 'z = sin 2θ: a different height on every ray',
  },
  {
    kicker: '3.4', title: 'Partial derivatives', sub: 'hold one variable still',
    body: `
      <p class="lede">Freeze <i>y</i> and <i>f</i> becomes a function of <i>x</i> alone. Its slope is the <b>partial derivative</b> ∂<i>f</i>/∂<i>x</i>, the slope of the surface in the <i>x</i>-direction. Freezing <i>x</i> gives ∂<i>f</i>/∂<i>y</i> the same way.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>In the figure, the plane <i>y</i> = 1 slices the hill along the red curve <i>z</i> = <i>f</i>(<i>x</i>, 1). At (1, 1) its slope is <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}. The ink curve is the slice <i>x</i> = 1, with slope <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}. The hill falls three times as fast heading north (+<i>y</i>) as heading east (+<i>x</i>).</p>
      <p>Differentiating again gives the <b>second partials</b>: <i>f<sub>xx</sub></i> = −1/2, <i>f<sub>yy</sub></i> = −1, and the mixed ones <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4. By <b>Clairaut’s theorem</b>, the order of differentiation never matters when the mixed partials are continuous.</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: 'The slice y = 1 and its slope',
  },
  {
    kicker: '3.5', title: 'Tangent planes and linear approximation', sub: 'the surface, seen up close',
    body: `
      <p class="lede">Zoom in on a smooth surface and it looks flat. The flat thing it looks like is the <b>tangent plane</b>, which contains both slice tangents from 3.4:</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>At (1, 1, 2.5): <i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1). As a function, it is the <b>linearization</b> <i>L</i>(<i>x</i>, <i>y</i>), the best linear estimate of <i>f</i> near the point:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>The blue segment in the figure is the gap between the plane and the hill. It shrinks like the <i>square</i> of the distance from the point, so it vanishes much faster than the distance does. That is what <b>differentiable</b> means.</p>
      <p>The same idea in differentials: <i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)} estimates the true change Δ<i>z</i> = ${g(M.FA - M.Z0)}.</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: 'The tangent plane at (1, 1)',
  },
  {
    kicker: '3.6', title: 'The chain rule', sub: 'a rate along a path',
    body: `
      <p class="lede">Walk along a path (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) across the floor and your height on the hill is <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)). Each direction contributes its slope times how fast you move that way:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>The walker circles <i>x</i> = 1.5 cos <i>t</i>, <i>y</i> = 1.5 sin <i>t</i>. At <i>t</i> = π/2 the walker is at (0, 1.5), where <i>f<sub>x</sub></i> = 0.375 and <i>f<sub>y</sub></i> = −1.5, moving with <i>dx</i>/<i>dt</i> = −1.5 and <i>dy</i>/<i>dt</i> = 0:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>The walker is descending there. With more variables there are more terms, one for each path from <i>z</i> down to <i>t</i>.</p>
      <p>The chain rule also gives <b>implicit differentiation</b>. If <i>F</i>(<i>x</i>, <i>y</i>) = 0 defines <i>y</i> as a function of <i>x</i>, then <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0, so <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>.</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: 'A walk around the hill',
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: 'The graph of f: every point (x, y, f(x, y)) for −2 ≤ x, y ≤ 2. The grid lines on it are slices x = constant and y = constant.', facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: 'An input (x, y) on the floor and the output f(x, y) as a height. As the input wanders, the red point rides the surface.', facts: s => { const [x, y] = gx(s); return [['(x, y)', `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: 'The hill, drawn faint so the level curves show through.', facts: () => [['top', 'z = 3 at (0, 0)']] },
  lCurves: { text: 'The curves along which the hill is at heights 0.5, 1, 1.5, 2 and 2.5. Each is a tilted ellipse.', facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: 'The same curves on the floor: the contour map. Equal steps in height, so where the curves crowd, the hill is steep.', facts: () => [['spacing in height', '0.5']] },
  lPlane: { text: 'The plane z = c sweeping up and down. It meets the hill along the level curve f(x, y) = c, and misses the hill entirely once c > 3.', facts: s => [['c', f(s.level)], ['meets the hill', s.level < 3 ? 'along an ellipse' : 'only at the top']] },
  mSurf: { text: 'g(x, y) = 2xy/(x² + y²) = sin 2θ. Along each ray from the origin it is constant, so the surface is a twisted ramp, and every height from −1 to 1 crowds in at the origin.', facts: () => [['on y = x', '1'], ['on y = −x', '−1'], ['on the axes', '0']] },
  mRays: { text: 'Six points running in toward the origin along rays at θ = 0, π/8, π/4, 3π/8, π/2 and 3π/4. Each keeps its own height, sin 2θ, all the way in.', facts: s => [['distance from origin', f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: 'Every height between −1 and 1 is a limit along some path, so no single value at the origin could make g continuous there.', facts: () => [['limit', 'does not exist']] },
  pSurf: { text: 'The hill. Its slope depends on the direction you face, so it has no single “derivative”: it has one partial derivative for each variable.', facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: 'The plane y = 1 cuts the hill along z = f(x, 1) = 2.5 − x²/4 + x/4. The tangent to this curve has slope ∂f/∂x at each point.', facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: 'The plane x = 1 cuts the hill along z = f(1, y). At y = 1 its tangent has slope ∂f/∂y = −3/4.', facts: () => [['f_y(1, 1)', '−0.75'], ['f_x(1, 1)', '−0.25']] },
  tSurf: { text: 'The hill, curving away from the tangent plane on every side: it is concave down.', facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: 'The tangent plane at (1, 1, 2.5). It contains the tangent lines of both slices, so its slopes are f_x and f_y.', facts: () => [['slope in x', '−1/4'], ['slope in y', '−3/4']] },
  tGap: { text: 'The vertical gap between the plane and the hill above a point circling (1, 1). Halve the distance and the gap shrinks to about a quarter.', facts: s => { const [x, y] = s.tplane; return [['distance from (1, 1)', f(Math.hypot(x - 1, y - 1))], ['L − f', f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: 'The hill, faint, with the walker’s path on it.', facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: 'The path on the floor: a circle of radius 1.5, once around as t goes from 0 to 2π.', facts: s => [['(x, y)', `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: 'The same path lifted onto the hill. It rises and falls because the hill is not round: it is lowest where the path crosses the steep y-direction.', facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: 'The walker’s velocity, drawn at 0.7 of its length. Its rise dz/dt comes from the chain rule: f_x dx/dt + f_y dy/dt.', facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};
