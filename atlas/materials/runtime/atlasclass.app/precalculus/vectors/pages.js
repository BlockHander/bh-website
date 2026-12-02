// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Parameters, vectors and matrices', sub: 'motion, direction and transformation',
    body: `
      <p class="lede">So far every function took one input and gave one output. This chapter describes things that move and things that are moved: a point traveling a path, an arrow with a length and a direction, a grid of numbers that turns or stretches the whole plane.</p>
      <p>Unit 4 is part of the AP Precalculus course, but it is not assessed on the AP Exam.</p>
      <p>The point in the figure travels a figure-eight. Its position is a pair of functions of time, ${tex.inline(String.raw`x = 3\sin t`)} and ${tex.inline(String.raw`y = 2\sin 2t`)}, and the blue arrow shows which way it is heading at each moment. A graph of <i>y</i> against <i>x</i> could never draw this curve: it crosses itself at the origin.</p>
      <p>Three tools carry the chapter: <b>parametric functions</b> (a point's coordinates, each a function of a parameter <i>t</i>), <b>vectors</b> (quantities with size and direction) and <b>matrices</b> (arrays of numbers that act on vectors). Along the way come the curves that equations in <i>x</i> and <i>y</i> draw without solving for either one: circles, ellipses, parabolas and hyperbolas.</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: 'A path, and the way it heads',
  },
  {
    kicker: '4.1', title: 'Parametric functions', sub: 'a point for every value of t',
    body: `
      <p class="lede">A <b>parametric function</b> gives both coordinates of a point in terms of a third variable, the parameter <i>t</i>: ${tex.inline(String.raw`f(t) = (x(t), y(t))`)}. As <i>t</i> runs through an interval, the point traces a curve, in a direction.</p>
      <p>Take ${tex.inline(String.raw`x(t) = t^2 - 1`)} and ${tex.inline(String.raw`y(t) = 2t`)} for ${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)}. A table of values gives the points; joined in order of <i>t</i>, they give the curve:</p>
      ${rows(['<i>t</i>', ...M.P_T.map(t => g(t))], [['<i>x</i>(<i>t</i>)', ...M.P_T.map(t => g(M.px(t)))], ['<i>y</i>(<i>t</i>)', ...M.P_T.map(t => g(M.py(t)))]])}
      <p>The point starts at (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}), moves left and up to (${g(M.px(0))}, 0) at <i>t</i> = 0, then right and up to (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))}). The cones on the curve record that direction, which the curve alone does not.</p>
      <p>This curve is not the graph of a function of <i>x</i>: at <i>x</i> = ${g(M.px(2))} there are two points, ${g(M.py(-2))} and ${g(M.py(2))}. A parametric curve is free to do that. <b>Eliminating the parameter</b> recovers an equation in <i>x</i> and <i>y</i>: from ${tex.inline(String.raw`t = y/2`)},</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>That equation keeps the points but loses the timing: it no longer says where the point is at <i>t</i> = 1, or which way it goes.</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: 'x = t² − 1, y = 2t',
  },
  {
    kicker: '4.2', title: 'Parametric functions modeling planar motion', sub: 'left and right from x(t), up and down from y(t)',
    body: `
      <p class="lede">When <i>t</i> is time, a parametric function is the motion of a particle in the plane. Each coordinate can be read on its own: <i>x</i>(<i>t</i>) is the left–right position, <i>y</i>(<i>t</i>) the up–down position.</p>
      <p>The particle here has ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} and ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)} for ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)}:</p>
      ${rows(['<i>t</i>', ...M.M_T.map(String)], [['<i>x</i>(<i>t</i>)', ...M.M_T.map(t => g(M.mx(t)))], ['<i>y</i>(<i>t</i>)', ...M.M_T.map(t => g(M.my(t)))]])}
      <p>The two graphs beneath the path tell the motion apart:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) decreases for ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} and increases for ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1}: the particle moves <b>left</b>, then <b>right</b>. Its leftmost point is (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}), at the minimum of <i>x</i>(<i>t</i>).</li>
        <li><i>y</i>(<i>t</i>) increases for ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]}, decreases for ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} and increases again for ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}: <b>up</b>, <b>down</b>, <b>up</b>. Its greatest height, ${g(M.my(1))}, is reached twice, at <i>t</i> = 1 and <i>t</i> = 4.</li>
      </ul>
      <p>Together: for ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1}, both coordinates increase, so the particle moves right and up. For 1 &lt; <i>t</i> &lt; 2 it moves left and down. A turn in one coordinate is not a stop: at <i>t</i> = ${M.TURN_X} the particle reverses its left–right direction while still moving down.</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: 'A particle, and its two coordinates',
  },
  {
    kicker: '4.3', title: 'Parametric functions and rates of change', sub: 'Δx/Δt, Δy/Δt, and their ratio',
    body: `
      <p class="lede">Over an interval of time, each coordinate has its own <b>average rate of change</b>. Their ratio is the average rate of change of <i>y</i> with respect to <i>x</i>: the slope of the chord between the two positions.</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>For the particle of 4.2 over ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)}: it goes from (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) to (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}), so</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>On average the particle moved ${g(DXR)} units right and ${g(DYR)} unit up per second, and ${g(DYR / DXR)} unit up for each unit right. Over ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)} the rates are ${g(DXR2)} and ${g(DYR2)}: left and up, and the chord's slope is ${tex.inline(String.raw`-\tfrac{4}{3}`)}.</p>
      <p>The signs give the direction: a positive Δ<i>x</i>/Δ<i>t</i> is rightward, a positive Δ<i>y</i>/Δ<i>t</i> upward. When Δ<i>x</i> = 0 the ratio is undefined and the chord stands vertical, as over [1, 3], where <i>x</i> starts and ends at ${g(M.mx(1))}.</p>
      <p>The figure slides the one-second interval [<i>t</i>, <i>t</i> + 1] along the path. The shorter the interval, the closer its chord comes to the direction the particle is heading at that instant.</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: 'Chords over one-second intervals',
  },
  {
    kicker: '4.4', title: 'Parametrically defined circles and lines', sub: 'going around, and going straight',
    body: `
      <p class="lede">A point at angle <i>t</i> on a circle of radius <i>r</i> about (<i>h</i>, <i>k</i>) is ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)}. As <i>t</i> runs from 0 to 2π, it goes once around, <b>counterclockwise</b>, starting at the rightmost point.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>This is the circle ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)}, since ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}. Changing the sign of the sine term, ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)}, traces the same circle <b>clockwise</b>; running <i>t</i> over [0, π] draws only half of it.</p>
      <p>A <b>segment</b> from (<i>x</i>₁, <i>y</i>₁) to (<i>x</i>₂, <i>y</i>₂) is traced at a steady pace as <i>t</i> runs from 0 to 1:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p>From <i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) to <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}): ${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}, ${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}. At <i>t</i> = ½ the point is the midpoint (${g(M.sx(0.5))}, ${g(M.sy(0.5))}). Over a time interval [<i>t</i>₁, <i>t</i>₂] instead, replace <i>t</i> by ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)}.</p>
      <p>Letting <i>t</i> take every real value extends the segment to the whole <b>line</b>. Its slope is the ratio of the rates, ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])}, the same at every <i>t</i>: that is what makes it a line.</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: 'A circle and a segment, parametrized',
  },
  {
    kicker: '4.5', title: 'Implicitly defined functions', sub: 'an equation in x and y, not solved for either',
    body: `
      <p class="lede">An equation in <i>x</i> and <i>y</i> defines a curve <b>implicitly</b>: the curve is every point whose coordinates make the equation true. Neither variable has to be written as a function of the other.</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>To test a point, substitute it: (1, 2) gives 1 − 2 + 4 = 3, so it is on the curve; (1, 1) gives 1, so it is not. The curve passes through six points with integer coordinates, marked on the figure.</p>
      <p>To find the points above a given <i>x</i>, solve for <i>y</i>. As a quadratic in <i>y</i>, ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)}, so</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p>At <i>x</i> = 1 that is ${tex.inline(String.raw`(1 \pm 3)/2`)}: <i>y</i> = ${g(M.yUp(1))} or ${g(M.yDn(1))}. The vertical line <i>x</i> = <i>a</i> in the figure meets the curve twice for −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X}, so <i>y</i> is not a function of <i>x</i>; the upper and lower halves each are. They join where the square root is 0, at <i>x</i> = ±${M.IMP_X}: the rightmost point is (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}) and the leftmost (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))}). Beyond them ${tex.inline(String.raw`12 - 3x^2 < 0`)} and there are no points at all.</p>
      <p>Swapping <i>x</i> and <i>y</i> leaves the equation unchanged, so the curve is symmetric across the line <i>y</i> = <i>x</i>: its top point is (1, 2), the mirror of (2, 1). The curve is an ellipse, tilted 45°.</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: 'x² − xy + y² = 3, cut by x = a',
  },
  {
    kicker: '4.6', title: 'Conic sections', sub: 'parabola, ellipse, hyperbola',
    body: `
      <p class="lede">Slice a double cone with a plane and the edge of the cut is a <b>conic section</b>: an ellipse (a circle if the plane is level), a parabola if the plane runs parallel to the cone's side, a hyperbola if it cuts both halves. Each has an equation of the second degree in <i>x</i> and <i>y</i>.</p>
      <p>In standard form, with the vertex or center at (<i>h</i>, <i>k</i>), the parabola, the ellipse and the hyperbola are</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `vertex (0, 0), focus (0, ${M.PARA.p}), directrix <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `center (0, 0), axes ${2 * M.ELL.a} and ${2 * M.ELL.b}, foci (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `vertices (±${M.HYP.a}, 0), asymptotes <i>y</i> = ±½<i>x</i>`]])}
      <p>Each conic is also a set of points with a distance property, which the figure measures as <i>P</i> moves. On the parabola, <i>P</i> is as far from the focus as from the directrix. On the ellipse, the distances to the two foci add to ${2 * M.ELL.a}, the long axis. On the hyperbola, they differ by ${2 * M.HYP.a}. For both, the foci sit at distance <i>c</i> from the center, with ${tex.inline(String.raw`c^2 = a^2 - b^2`)} for the ellipse and ${tex.inline(String.raw`c^2 = a^2 + b^2`)} for the hyperbola.</p>
      <p>The hyperbola's branches approach the lines ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)} far from the center. An equation not in standard form is put there by <b>completing the square</b>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>an ellipse centered at (1, 1). Squared terms in both variables with the same sign give an ellipse, with opposite signs a hyperbola; a square in only one variable gives a parabola.</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: 'Three conics, and the distances that define them',
  },
  {
    kicker: '4.7', title: 'Parametrization of implicitly defined functions', sub: 'a parameter for a curve that has none',
    body: `
      <p class="lede">A curve given by an equation can often be traced by a parametric function as well, which adds a direction and a starting point. The trick is an identity the equation already contains.</p>
      <p>For the ellipse ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)}, set ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} and ${tex.inline(String.raw`\frac{y}{2} = \sin t`)}; then the equation reads ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}, true for every <i>t</i>:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>The figure builds each point from two circles: the ray at angle <i>t</i> meets the circle of radius ${M.ELL.a}, which gives <i>x</i>, and the circle of radius ${M.ELL.b}, which gives <i>y</i>. The point starts at (${M.ELL.a}, 0) and goes counterclockwise.</p>
      ${rows(['curve', 'parametrization'], [
        ['<i>y</i> = <i>f</i>(<i>x</i>)', tex.inline(String.raw`x = t,\ y = f(t)`)],
        ['<i>x</i> = <i>g</i>(<i>y</i>)', tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>The hyperbola uses ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)}. A parametrization is never unique: ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} for ${tex.inline(String.raw`-4 \le t \le 4`)} traces the same curve as 4.1’s ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)}, rising half as fast. Even the tilted ellipse of 4.5 has one, ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}: substituting gives ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)}.</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: 'The ellipse, from two circles',
  },
  {
    kicker: '4.8', title: 'Vectors', sub: 'a length and a direction',
    body: `
      <p class="lede">A <b>vector</b> has a magnitude and a direction, and nothing else: where it is drawn does not matter. In the plane it is written by its components, ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}, the change across and the change up.</p>
      <p>The vector from <i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) to <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) is ${vec(PQ)}, end minus start. Its <b>magnitude</b> is ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)}, and dividing by it gives the <b>unit vector</b> in its direction, ${vec(M.scale(1 / M.len(PQ), PQ))}. A vector of magnitude <i>r</i> at direction angle θ is ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)}.</p>
      <p>With <b>u</b> = ${vec(M.VU)} and <b>v</b> = ${vec(M.VV)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>Adding is laying them <b>tip to tail</b>: slide <b>v</b> to start where <b>u</b> ends, and the sum runs from the start of one to the end of the other. Scaling by <i>k</i> multiplies the length by |<i>k</i>| and reverses the direction if <i>k</i> &lt; 0.</p>
      <p>The <b>dot product</b> multiplies matching components and adds: ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}. It gives the angle between two vectors:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>A dot product of 0 means the vectors are perpendicular: ⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0.</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: 'u + v, tip to tail',
  },
  {
    kicker: '4.9', title: 'Vector-valued functions', sub: 'a position vector that moves',
    body: `
      <p class="lede">A <b>vector-valued function</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} is a parametric function written as a vector: the arrow from the origin to the particle at time <i>t</i>.</p>
      <p>Here ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)} for ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)}. Its <i>x</i>-component always increases, so the particle always moves right; its <i>y</i>-component rises to ${g(M.vy(2))} at <i>t</i> = 2, then falls. At <i>t</i> = 2 the particle is ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)} from the origin.</p>
      <p>The change in position between two times is a vector too, the <b>displacement</b>: ${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}. From <i>t</i> = ${M.V_A} to <i>t</i> = ${M.V_B}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>Divided by the ${M.V_B - M.V_A} seconds it took, that is the <b>average rate of change</b> of <b>p</b>, ${vec(AVV)} per second: on average ${g(AVV[0])} units right and no net change in height, though the particle rose and fell in between.</p>
      <p>The red arrow in the figure is the displacement over the next second, ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}. Its <i>x</i>-component is always 2; its <i>y</i>-component, ${tex.inline(String.raw`3 - 2t`)}, shrinks and turns negative as the path tops out.</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: 'p(t), and its change over a second',
  },
  {
    kicker: '4.10', title: 'Matrices', sub: 'rows times columns',
    body: `
      <p class="lede">A <b>matrix</b> is a rectangular array of numbers; an <i>m</i> × <i>n</i> matrix has <i>m</i> rows and <i>n</i> columns. Two matrices can be multiplied when the first has as many columns as the second has rows: (<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) is <i>m</i> × <i>p</i>.</p>
      <p>Each entry of the product is a dot product: row <i>i</i> of the first with column <i>j</i> of the second. With</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p>the top-left entry of <i>AB</i> is ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)}. Order matters: <i>AB</i> ≠ <i>BA</i>.</p>
      <p>The <b>determinant</b> of a 2 × 2 matrix is one number:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>Its absolute value is the <b>area of the parallelogram</b> its two columns span, here ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ and ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩: ${DA} square units, which the grid squares under the figure confirm. Sliding the second column along the first changes the shape but not the base or the height, so the area stays ${DA}, and so does ad − bc. Determinants multiply: ${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}.</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: 'The determinant as an area',
  },
  {
    kicker: '4.11', title: 'The inverse and determinant of a matrix', sub: 'undoing a matrix, when it can be undone',
    body: `
      <p class="lede">The <b>identity</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} changes nothing it multiplies. The <b>inverse</b> of <i>A</i> is the matrix ${tex.inline(String.raw`A^{-1}`)} with ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)}. For a 2 × 2 matrix, swap the diagonal, negate the other two entries and divide by the determinant:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>The inverse exists exactly when <b>det <i>A</i> ≠ 0</b>. In the figure <i>A</i> carries the unit square to a parallelogram of area ${DA}, and ${tex.inline(String.raw`A^{-1}`)} carries it home, shrinking areas by the same factor: ${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}. The matrix ${tex.inline(mt(M.MS))} has determinant ${M.det(M.MS)}: its columns point the same way, it flattens the square onto a line, and no matrix can unflatten it.</p>
      <p>An inverse solves a system. ${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} and ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)} is <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩, so</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>Check: 3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]} and ${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}. When det = 0 the system has no solution or infinitely many, never exactly one.</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: 'A, then A⁻¹; and a matrix with no inverse',
  },
  {
    kicker: '4.12', title: 'Linear transformations and matrices', sub: 'the columns are where i and j go',
    body: `
      <p class="lede">A <b>linear transformation</b> of the plane sends each vector ⟨<i>x</i>, <i>y</i>⟩ to ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩. That is multiplication by the matrix ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, and it is fixed by what it does to two vectors: its first column is where ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)} goes, its second where ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)} goes.</p>
      <p>A linear transformation keeps the origin fixed, lines straight and parallel lines parallel, and respects sums and multiples: ${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}, ${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}.</p>
      <p>Turning the plane counterclockwise by θ sends <b>i</b> to ⟨cos θ, sin θ⟩ and <b>j</b> to ⟨−sin θ, cos θ⟩, so</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`rotation by ${M.ROT}°`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ['reflection across the <i>x</i>-axis', tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`dilation by ${M.DIL}`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ['horizontal stretch by 2', tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>The determinant is the factor by which the transformation scales every area. Rotations and reflections keep areas (|det| = 1); a dilation by ${M.DIL} multiplies them by ${M.DIL ** 2}. A negative determinant means the plane has been flipped over: <b>i</b> and <b>j</b> swap their order around the origin.</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: 'A rotation, by its columns',
  },
  {
    kicker: '4.13', title: 'Matrices as functions', sub: 'composition is multiplication',
    body: `
      <p class="lede">A matrix is a function: vectors in, vectors out. Doing one transformation after another is a <b>composition</b>, and its matrix is the product, with the first one applied written on the <b>right</b>.</p>
      <p>Let <i>A</i> turn the plane 90° and <i>B</i> stretch it horizontally by 2. Applying <i>A</i> first, then <i>B</i>, is ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>Follow ⟨${M.CP[0]}, ${M.CP[1]}⟩: <i>A</i> turns it to ${vec(M.app(M.CA, M.CP))}, then <i>B</i> stretches that to ${vec(M.app(M.CBA, M.CP))}, the same as ${tex.inline(String.raw`BA${cv(M.CP)}`)}. In the other order, <i>AB</i> sends it to ${vec(M.app(M.CAB, M.CP))}: stretching first and turning second is a different function.</p>
      <p>The <b>inverse</b> matrix is the inverse function: it undoes the transformation, and exists only when det ≠ 0. A composition is undone in reverse order, ${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}: unstretch, then unturn. Applying the same transformation <i>n</i> times is the power ${tex.inline(String.raw`A^n`)}; four quarter turns make a full one, so ${tex.inline(String.raw`A^4 = I`)}.</p>
      <p>Matrices also act on things that are not positions. A vector can hold the amounts in each of several states, and a matrix can move them between the states, step after step. That is the next page.</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: 'Rotate, then stretch: BA',
  },
  {
    kicker: '4.14', title: 'Matrices modeling contexts', sub: 'a transition matrix, step by step',
    body: `
      <p class="lede">A <b>transition matrix</b> moves amounts between states. Each column says where the contents of one state go in one step, so each column adds to 1. Multiplying the <b>state vector</b> by the matrix gives the next state.</p>
      <p>A bike-share has two stations (hypothetical numbers). Each night ${g(M.TM[0][0] * 100)}% of the bikes at <i>A</i> stay and ${g(M.TM[1][0] * 100)}% are ridden to <i>B</i>; ${g(M.TM[1][1] * 100)}% at <i>B</i> stay and ${g(M.TM[0][1] * 100)}% go to <i>A</i>. With ${M.S0[0]} bikes at each:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>The third night gives ${vec(S3)}. After <i>n</i> nights the state is ${tex.inline(String.raw`T^n\mathbf{s}_0`)}. The total stays ${M.TOTAL}, since every column adds to 1. To go back a night, multiply by the inverse: ${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}, and ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}.</p>
      <p>The bars in the figure settle toward a <b>steady state</b>, a state that <i>T</i> leaves unchanged: ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}. For it, the bikes leaving <i>A</i> each night must equal those arriving: ${tex.inline(String.raw`0.2a = 0.3b`)}, with ${tex.inline(String.raw`a + b = ${M.TOTAL}`)}, so ${vec(M.STEADY)}. Here the gap to it halves each night: ${M.STEADY[0]} − <i>a</i> runs ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}.</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: 'Bikes at two stations, night by night',
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: 'Every point (3 sin t, 2 sin 2t) for 0 ≤ t ≤ 2π. It passes the origin twice, at t = 0 and t = π, heading a different way each time; the cones show the direction of travel.', facts: () => [['x range', `−${M.OPEN.a} to ${M.OPEN.a}`], ['y range', `−${M.OPEN.b} to ${M.OPEN.b}`]] },
  oPoint: { text: 'The point at time t. Its x goes back and forth once per lap while its y goes back and forth twice, which is what folds the path into an eight.', facts: s => [['t', g(tOpen(s), 2)], ['(x, y)', at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `The way the point is heading: its change in position over the next ${M.OPEN.dt} s, divided by ${M.OPEN.dt}. Shorter intervals give nearly the same arrow.`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: 'The curve x = t² − 1, y = 2t for −2 ≤ t ≤ 2. Eliminating t gives x = y²/4 − 1, a parabola opening to the right.', facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: 'The five rows of the table, t = −2 to 2. Joined in order of t, they sketch the curve and its direction.', facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: 'The point (x(t), y(t)) as t increases. It moves up the whole time, since y = 2t increases; it moves left until t = 0 and right after.', facts: s => [['t', g(tParam(s), 2)], ['(x, y)', at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: 'The particle’s path over 0 ≤ t ≤ 4, with its position at each whole second.', facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: 'The particle. Read its left–right motion from x(t) and its up–down motion from y(t), separately.', facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ['(x, y)', at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: 'x(t) = t² − 4t + 5 against t. Decreasing until t = 2, increasing after: the particle moves left, then right. The minimum, x = 1, is the leftmost point.', facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: 'y(t) = t³ − 6t² + 9t against t. Increasing to t = 1, decreasing to t = 3, increasing again: up, down, up.', facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: 'The particle of 4.2, x = t² − 4t + 5, y = t³ − 6t² + 9t.', facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `The chord from t = ${M.R_A} to t = ${M.R_B}. Δx/Δt = ${g(DXR)}, Δy/Δt = ${g(DYR)}, so its slope is ${g(DYR / DXR)}.`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: 'The chord from p(t) to p(t + 1). Its slope is the average rate of change of y with respect to x over that second: (Δy/Δt)/(Δx/Δt).', facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? 'undefined (vertical)' : g(dy / dx, 2)]]; } },
  rLegs: { text: 'The change across, Δx, and the change up, Δy, over the second. Over one second they are also the average rates Δx/Δt and Δy/Δt.', facts: s => { const a = tRates(s); return [['Δx', g(M.mx(a + 1) - M.mx(a), 2)], ['Δy', g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `The circle of radius ${M.CIRC.r} about (${M.CIRC.h}, ${M.CIRC.k}): (x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}. The cones show the counterclockwise direction.`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: 'The point (h + r cos t, k + r sin t) and its radius. The angle t is measured counterclockwise from the rightward direction.', facts: s => [['t', g(tCirc(s), 2)], ['(x, y)', at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `The segment from A to B: x = −3 + 8t, y = −2 + 4t for 0 ≤ t ≤ 1. Its slope is ${SEGD[1]}/${SEGD[0]}.`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: 'The point A + t(B − A), moving at a steady pace from A (t = 0) to B (t = 1).', facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ['(x, y)', at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: 'All points with x² − xy + y² = 3: an ellipse, tilted 45°, symmetric across y = x.', facts: () => [['x from', `−${M.IMP_X} to ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: 'The six points with integer coordinates. Each satisfies the equation exactly.', facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: 'The line x = a crosses the curve at y = (a ± √(12 − 3a²))/2: two values of y for one x, the upper (red) and the lower (blue).', facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ['upper y', g(M.yUp(a), 2)], ['lower y', g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: 'y = x²/4, or x² = 4y. Every point P is equally far from the focus (0, 1) and from the directrix y = −1.', facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [['to focus', g(M.dist([x, y], [0, M.PARA.p]), 2)], ['to directrix', g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1. From any point P the distances to the foci (±√5, 0) add to ${2 * M.ELL.a}, the length of the long axis.`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ['d₁ + d₂', g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1, two branches between the asymptotes y = ±x/2. From any point P the distances to the foci (±√5, 0) differ by ${2 * M.HYP.a}.`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ['d₁ − d₂', g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: 'The ellipse x²/9 + y²/4 = 1, traced counterclockwise from (3, 0) by x = 3 cos t, y = 2 sin t.', facts: () => M.E_T.map((t, i) => [['t = 0', 't = π/2', 't = π', 't = 3π/2'][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: 'Circles of radius 3 and 2 and the ray at angle t. The big circle gives the x of the point, the small one its y.', facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: 'The point (3 cos t, 2 sin t): straight below or above where the ray meets the big circle, and level with where it meets the small one.', facts: s => [['t', g(tEll(s), 2)], ['(x, y)', at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: 'u = ⟨3, 1⟩: 3 across, 1 up. Its direction angle is about 18.4°.', facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: 'v = ⟨1, 2⟩. Moving it does not change it: the same length and direction wherever it is drawn.', facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: 'u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩, from the start of u to the tip of v once v starts where u ends.', facts: () => [['u + v', vec(UV)], ['|u + v|', `${M.len(UV)}`]] },
  aAngle: { text: 'The angle between u and v, from the dot product: cos θ = 5/(√10 · √5) = 1/√2.', facts: () => [['u · v', `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: 'The particle’s path, p(t) = ⟨2t, 4t − t²⟩, with its position at each whole second.', facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: 'The position vector p(t): its components are the particle’s coordinates.', facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: 'The displacement over the next second, p(t + 1) − p(t) = ⟨2, 3 − 2t⟩: always 2 to the right; up while 3 − 2t > 0, down after.', facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `The parallelogram on the columns of the matrix. Its area is |ad − bc|: ${DA} at every moment, since sliding one side along the other keeps the base and the height.`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ['ad − bc', g(M.det(A), 2)]]; } },
  dCols: { text: 'The two columns of the matrix, drawn as vectors from the origin. The red one stays ⟨3, 1⟩; the blue one slides along it.', facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['column 1', vec([A[0][0], A[1][0]])], ['column 2', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `The unit square and the paper inside it, carried from I to A and back. A multiplies every area by ${DA}; A⁻¹ divides it by ${DA}.`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: 'Where i and j land: the columns of the matrix doing the carrying.', facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['i →', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['j →', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: 'The matrix [[2, 1], [4, 2]]: its columns ⟨2, 4⟩ and ⟨1, 2⟩ lie on one line, so the square is flattened to a segment of area 0. Many points land on the same point, so nothing can send them back.', facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: 'The unit square and the grid around it, turned with the plane. Lengths, angles and areas are kept.', facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: 'The images of i and j. They are the columns of the matrix: ⟨cos θ, sin θ⟩ and ⟨−sin θ, cos θ⟩.', facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j, so its image is 3L(i) + L(j). At ${M.ROT}° that is 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩.`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: 'The unit square through A (a quarter turn), then B (double every x). The result is the square under the single matrix BA.', facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: 'The images of i and j: the columns of the matrix so far. Under BA they are ⟨0, 1⟩ and ⟨−2, 0⟩.', facts: s => { const A = M.compM(P('comp', s)); return [['i →', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['j →', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: '⟨1, 2⟩ turned by A to ⟨−2, 1⟩, then stretched by B to ⟨−4, 1⟩. In the other order, AB, it would land at ⟨−2, 2⟩.', facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `Bikes at A each morning. Of A’s bikes, ${g(M.TM[0][0] * 100)}% stay; ${g(M.TM[0][1] * 100)}% of B’s arrive.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ['at A', g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `Bikes at B each morning. Of B’s bikes, ${g(M.TM[1][1] * 100)}% stay; ${g(M.TM[1][0] * 100)}% of A’s arrive.`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ['at B', g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `The steady state ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: ${g(M.TM[1][0] * 100)}% of ${M.STEADY[0]} leave A, and ${g(M.TM[0][1] * 100)}% of ${M.STEADY[1]} arrive, ${g(M.TM[1][0] * M.STEADY[0])} each way.`, facts: () => [['T s', vec(M.app(M.TM, M.STEADY))]] },
};
