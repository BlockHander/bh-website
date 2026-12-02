// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Trigonometric and polar functions', sub: 'going around, and around again',
    body: `
      <p class="lede">A point goes around a circle. Its height rises, falls, and rises again, forever repeating. The functions that describe that height and width are <b>sine</b> and <b>cosine</b>, and everything in this chapter grows from them.</p>
      <p>The figure turns a point around the <b>unit circle</b> (radius 1). Its height, carried across to the right, draws the graph of ${tex.inline(String.raw`y = \sin\theta`)} against the angle θ: up to 1 at a quarter turn, back to 0 at a half turn, down to −1, and back to the start after one whole turn, θ = 2π.</p>
      <p>The chapter builds the trigonometric functions from the circle (3.1–3.4), shapes them into <b>sinusoids</b> that model tides, wheels and seasons (3.5–3.7), adds tangent, the inverses and the reciprocals (3.8–3.11), and the identities that link them (3.12). It ends with <b>polar coordinates</b>, where a point is named by its distance and angle, and the curves they draw (3.13–3.15).</p>
      <p>This is Unit 3 of AP Precalculus, about 30–35% of the exam.</p>`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: 'The unit circle and the sine curve',
  },
  {
    kicker: '3.1', title: 'Periodic phenomena', sub: 'the same pattern, over and over',
    body: `
      <p class="lede">A function is <b>periodic</b> if its outputs repeat at regular intervals: there is a positive number <i>k</i> with <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>) for every <i>x</i>. The smallest such <i>k</i> is the <b>period</b>.</p>
      <p>Tides, the hours of daylight, a heartbeat and a turning wheel are all periodic. One period of the graph, a <b>cycle</b>, determines the whole function: every other cycle is a copy shifted by a multiple of the period.</p>
      <p>The figure graphs ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)}, with period ${M.PER.P}. The red stretch is one cycle; the two red points, ${M.PER.P} apart, always sit at the same height:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>Whatever happens over one cycle happens in every cycle. <i>g</i> reaches its maximum ${g(M.G1MAX)} at <i>x</i> = 2/3, so also at 2/3 + 4<i>k</i> for every integer <i>k</i>. The intervals where it increases or decreases, and where it is concave up or down, repeat the same way. So does the average rate of change: over any interval of one full period it is 0, since the function ends where it began.</p>`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: 'One cycle, repeated',
  },
  {
    kicker: '3.2', title: 'Sine, cosine, and tangent', sub: 'an angle, measured in radii',
    body: `
      <p class="lede">An angle in <b>standard position</b> starts on the positive <i>x</i>-axis and turns counterclockwise (clockwise for a negative angle) to its <b>terminal ray</b>. Its size in <b>radians</b> is the arc it cuts off, measured in radii.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>On the unit circle the blue arc's length is θ itself; on the circle of radius ${R2} the red arc is ${R2} times as long. For <b>θ = ${X2}</b> radians the red arc is ${g(M.arc(R2, X2))}, and ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°.</p>
      <p>Where the terminal ray meets a circle of radius <i>r</i>, at the point (<i>x</i>, <i>y</i>), the three ratios do not depend on <i>r</i>, since the triangles are similar:</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>At θ = ${X2} on radius ${R2}, the point is (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}), so sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)} and cos ${X2} = ${f(Math.cos(X2), 3)}. On the unit circle, <i>r</i> = 1 and the point is just (cos θ, sin θ). The tangent is the slope of the terminal ray.</p>
      <p>Angles that differ by a whole number of turns, θ and θ + 2π<i>k</i>, share a terminal ray, so they have the same sine, cosine and tangent.</p>`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: 'An angle as an arc, in radii',
  },
  {
    kicker: '3.3', title: 'Sine and cosine function values', sub: 'the special angles, and their signs',
    body: `
      <p class="lede">For a few angles the exact values come from two triangles: the 45°–45°–90° triangle (sides 1, 1, √2) and the 30°–60°–90° triangle (sides 1, √3, 2), drawn with hypotenuse 1 inside the unit circle.</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [['sin θ', '0', '1/2', '√2/2', '√3/2', '1'], ['cos θ', '1', '√3/2', '√2/2', '1/2', '0'], ['tan θ', '0', '√3/3', '1', '√3', 'undefined']])}
      <p>Every other special angle reuses these numbers. Its <b>reference angle</b> is the acute angle between its terminal ray and the <i>x</i>-axis; the values have that angle's size, and the signs of the point's coordinates in its quadrant.</p>
      <p><b>Example.</b> θ = ${p(M.VAL_EX)} ends in quadrant II, with reference angle ${p(M.refAngle(M.VAL_EX))}. There <i>x</i> &lt; 0 and <i>y</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>Signs by quadrant: in I all three are positive; in II only sine; in III only tangent; in IV only cosine. And because the point is on the unit circle, every angle has ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)}, so both values lie in [−1, 1].</p>`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: 'The unit circle’s special points',
  },
  {
    kicker: '3.4', title: 'Sine and cosine function graphs', sub: 'the circle, unrolled',
    body: `
      <p class="lede">As θ increases, the point on the unit circle goes round and round. Its <i>y</i>-coordinate, graphed against θ, is the sine curve; its <i>x</i>-coordinate is the cosine curve.</p>
      <p>Both functions take every real input and give outputs in [−1, 1]. Both have period 2π. They differ in where a cycle starts:</p>
      ${rows(['<i>x</i>', '0', 'π/2', 'π', '3π/2', '2π'], [['sin <i>x</i>', '0', '1', '0', '−1', '0'], ['cos <i>x</i>', '1', '0', '−1', '0', '1']])}
      <p>Read the figure's slice at any <i>x</i>: the red dot is sin <i>x</i>, the blue one cos <i>x</i>. Where one is at a maximum or minimum the other is 0.</p>
      <ul class="rules">
        <li><b>Sine is odd</b>: sin(−<i>x</i>) = −sin <i>x</i>, a graph symmetric about the origin.</li>
        <li><b>Cosine is even</b>: cos(−<i>x</i>) = cos <i>x</i>, a graph symmetric about the <i>y</i>-axis.</li>
        <li>Sine increases on (−π/2, π/2), as the point climbs the right side of the circle, and decreases on (π/2, 3π/2); cosine decreases on (0, π) and increases on (π, 2π).</li>
      </ul>
      <p>Each is periodic: the zeros of sine are at <i>k</i>π, its maxima at π/2 + 2<i>k</i>π; the zeros of cosine at π/2 + <i>k</i>π, its maxima at 2<i>k</i>π.</p>`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: 'sin x and cos x, side by side',
  },
  {
    kicker: '3.5', title: 'Sinusoidal functions', sub: 'amplitude, midline, period',
    body: `
      <p class="lede">A <b>sinusoidal function</b> is any transformation of sine. Cosine is one: it is sine shifted π/2 to the left, ${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}.</p>
      <p>Every sinusoid oscillates between a maximum and a minimum. Its features:</p>
      <ul class="rules">
        <li><b>Midline</b>: the horizontal line halfway between, ${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}.</li>
        <li><b>Amplitude</b>: the distance from the midline to a maximum, ${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}.</li>
        <li><b>Period</b>: the length of one cycle; the <b>frequency</b> is 1/period, the cycles per unit of input.</li>
      </ul>
      <p><b>Example.</b> The figure's sinusoid has maximum ${M.SIN5.max} and minimum ${M.SIN5.min}, and repeats every ${M.SIN5.P}. So the midline is <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D}, the amplitude (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A}, the frequency 1/${M.SIN5.P}, and</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>Follow the red tangent line. Above the midline the graph is concave down; below, concave up. It changes concavity, at an <b>inflection point</b>, each time it crosses the midline, which is also where it is steepest.</p>`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: 'A sinusoid’s midline, amplitude and period',
  },
  {
    kicker: '3.6', title: 'Sinusoidal function transformations', sub: 'four numbers shape every wave',
    body: `
      <p class="lede">Every sinusoid can be written ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)} (or the same with cosine). Each number does one job:</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> is the amplitude, a vertical stretch; <i>a</i> &lt; 0 also reflects the graph over its midline.</li>
        <li><b><i>b</i></b> is a horizontal squeeze: the period becomes ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}.</li>
        <li><b><i>h</i></b> is the phase shift: a cycle that started at 0 starts at <i>x</i> = <i>h</i>.</li>
        <li><b><i>d</i></b> is the vertical shift: the midline is <i>y</i> = <i>d</i>.</li>
      </ul>
      <p>The CED writes the same thing as ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)}, with <i>c</i> = −<i>h</i>. The figure turns the gray ${tex.inline(String.raw`\sin x`)} into the red curve one number at a time:</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>Amplitude ${M.EX6.a}, period 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)}, phase shift ${p(M.EX6.c)} to the right, midline <i>y</i> = ${M.EX6.d}. So the range is [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}], a cycle starts at (${p(M.EX6.c)}, ${M.EX6.d}), and the first maximum is a quarter period later, at <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)}: <i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}.</p>
      <p>Mind the order inside: ${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} shifts by π/4, not π/2. Factor out <i>b</i> first.</p>`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: 'sin x, stretched, squeezed, slid and lifted',
  },
  {
    kicker: '3.7', title: 'Sinusoidal context and data modeling', sub: 'a wheel, written as a function',
    body: `
      <p class="lede">Anything that repeats smoothly can be modeled by a sinusoid. Read off the maximum, the minimum, the period and where a cycle starts, and the four numbers follow.</p>
      <p><b>Example.</b> A Ferris wheel of radius ${W.R} m has its center ${W.C} m above the ground and turns once every ${W.P} minutes. A rider boards at the bottom at <i>t</i> = 0.</p>
      <ul class="rules">
        <li>Lowest ${W.C - W.R} m, highest ${W.C + W.R} m: midline ${W.C}, amplitude ${W.R}.</li>
        <li>Period ${W.P} min, so <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}.</li>
        <li>The ride starts at a minimum, the shape of −cos, so no phase shift is needed.</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>After ${W.EX} minutes, <i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m. The rider is above ${W.LEVEL} m while ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)}, from <i>t</i> = ${g(M.ABOVE7[0])} to ${g(M.ABOVE7[1])} min: ${g(M.ABOVE7[1] - M.ABOVE7[0])} minutes of every turn.</p>
      <p>From <b>data</b>, read the same numbers off a table: half the gap between the highest and lowest values is the amplitude, their average the midline, the time between two peaks the period. A calculator’s sinusoidal regression fits them by least squares.</p>`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: 'A rider’s height, against time',
  },
  {
    kicker: '3.8', title: 'The tangent function', sub: 'a slope that runs off to infinity',
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} is the slope of the terminal ray. Extend the ray until it meets the vertical line <i>x</i> = 1: it meets it at height tan θ.</p>
      <p>As θ approaches π/2 the ray stands up, the meeting point climbs without bound, and the graph has a <b>vertical asymptote</b>. Wherever cos θ = 0, at θ = π/2 + <i>k</i>π, tangent is undefined.</p>
      <ul class="rules">
        <li>Period π, not 2π: θ and θ + π lie on one line through the origin, so they have the same slope.</li>
        <li>Zeros at <i>k</i>π, where sin θ = 0; range all real numbers.</li>
        <li>Increasing on every interval between asymptotes; odd, like sine.</li>
      </ul>
      <p><b>Example.</b> ${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}.</p>
      <p>Tangent transforms like sine: ${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} has period ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}. So ${tex.inline(String.raw`y = 2\tan(3x)`)} has period π/3 and asymptotes at <i>x</i> = π/6 + <i>k</i>π/3.</p>`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: 'The ray meets x = 1 at tan θ',
  },
  {
    kicker: '3.9', title: 'Inverse trigonometric functions', sub: 'from a value back to an angle',
    body: `
      <p class="lede">Sine takes every value in [−1, 1] infinitely often, so it has no inverse as it stands. Keep one piece that takes each value once, and that piece can be reversed.</p>
      ${rows(['', 'restricted domain', 'inverse', 'its domain', 'its range'], [['sin', '[−π/2, π/2]', 'arcsin', '[−1, 1]', '[−π/2, π/2]'], ['cos', '[0, π]', 'arccos', '[−1, 1]', '[0, π]'], ['tan', '(−π/2, π/2)', 'arctan', 'all reals', '(−π/2, π/2)']])}
      <p>${tex.inline(String.raw`\arcsin x`)} (also ${tex.inline(String.raw`\sin^{-1}x`)}) is the angle in [−π/2, π/2] whose sine is <i>x</i>. Its graph is the kept piece of sine reflected across <i>y</i> = <i>x</i>: in the figure each black point (θ, sin θ) has a red twin (sin θ, θ).</p>
      <p><b>Examples.</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>An inverse undoes only its own range: ${tex.inline(String.raw`\sin(\arcsin x) = x`)} for every <i>x</i> in [−1, 1], but ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)}, not 5π/6.</p>`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: 'arcsin as a reflected piece of sine',
  },
  {
    kicker: '3.10', title: 'Trigonometric equations and inequalities', sub: 'every angle that works',
    body: `
      <p class="lede">An equation like sin <i>x</i> = <i>k</i> asks where the curve crosses the level <i>y</i> = <i>k</i>. Over one period there are usually two answers; over all reals, infinitely many.</p>
      <p><b>Example.</b> Solve ${tex.inline(String.raw`2\sin x - 1 = 0`)} on [0, 2π). Then sin <i>x</i> = ${M.EQ.EX}. The inverse gives one answer, arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))}; the symmetry of the circle gives the other, π − π/6:</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>Over all reals, adding whole turns: ${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} or ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)} for every integer <i>k</i>.</p>
      <p>An <b>inequality</b> asks where the curve is above or below the level. Between the two crossings sine is above ${M.EQ.EX}, so on [0, 2π)</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>In the figure the level moves; the red dots are the solutions of sin <i>x</i> = <i>k</i>, the blue bars the solution of sin <i>x</i> ≥ <i>k</i>.</p>
      <p>Equations quadratic in sine factor like any quadratic: ${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)}, so sin <i>x</i> = 1 (<i>x</i> = π/2) or sin <i>x</i> = −1/2 (<i>x</i> = 7π/6, 11π/6): three solutions in [0, 2π).</p>`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: 'sin x = k, and sin x ≥ k',
  },
  {
    kicker: '3.11', title: 'The secant, cosecant, and cotangent functions', sub: 'one over each',
    body: `
      <p class="lede">The reciprocals of the three functions complete the set:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>A reciprocal is undefined where the original is 0, and large where the original is small. So secant has vertical asymptotes wherever cos θ = 0, and where cos θ = ±1 the two graphs touch. Because |cos θ| ≤ 1, |sec θ| ≥ 1: secant never takes a value strictly between −1 and 1.</p>
      ${rows(['', 'undefined at', 'range', 'period'], [['sec', 'π/2 + <i>k</i>π', '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', '<i>k</i>π', '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', '<i>k</i>π', 'all reals', 'π']])}
      <p><b>Examples.</b> ${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}, ${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}, ${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}. And ${tex.inline(String.raw`\sec\theta = 2`)} has the same solutions as cos θ = 1/2: θ = π/3 + 2π<i>k</i> or 5π/3 + 2π<i>k</i>.</p>
      <p>Cosecant is secant shifted π/2, as sine is cosine shifted. Cotangent decreases on every interval between its asymptotes, the reverse of tangent.</p>`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: 'sec x = 1/cos x',
  },
  {
    kicker: '3.12', title: 'Equivalent representations of trigonometric functions', sub: 'identities: the same function, rewritten',
    body: `
      <p class="lede">An <b>identity</b> is an equation true for every input where both sides are defined. The first comes straight from the unit circle: the point (cos θ, sin θ) is at distance 1 from the origin.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(Divide the first by cos² θ, or by sin² θ, for the other two.) In the figure the red sin² <i>x</i> and blue cos² <i>x</i> trade places, but the stacked bar always reaches 1.</p>
      <p>The <b>sum identities</b> and the <b>double-angle</b> identities that follow from them:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>Example.</b> sin θ = 3/5 with θ in quadrant II. Then cos² θ = 1 − 9/25 = 16/25, and cosine is negative there, so cos θ = ${g(M.ID.c)} = −4/5. Then sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)}, and cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}.</p>
      <p>And sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}. Identities also rewrite equations into solvable ones: ${tex.inline(String.raw`\cos 2x = \sin x`)} becomes ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)}, a quadratic in sin <i>x</i>.</p>`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: 'sin² x + cos² x = 1',
  },
  {
    kicker: '3.13', title: 'Trigonometry and polar coordinates', sub: 'a distance and an angle',
    body: `
      <p class="lede">A point can be named by its distance from the origin (the <b>pole</b>) and the angle of its ray: the <b>polar coordinates</b> (<i>r</i>, θ). The trigonometry of 3.2 converts between the two systems.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>Polar to rectangular.</b> (3, ${p(M.POL.EX)}) is (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)}).</p>
      <p><b>Rectangular to polar.</b> (${M.RECT13[0]}, ${M.RECT13[1]}): <i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)}; tan θ = −1, and the point is in quadrant II, so θ = ${p(M.toPolar(...M.RECT13)[1])}, not −π/4. Always check the quadrant.</p>
      <p>A point has many names: (<i>r</i>, θ + 2π<i>k</i>) is the same point, and so is (−<i>r</i>, θ + π). A <b>negative <i>r</i></b> means stepping backward, onto the ray opposite θ: in the figure the blue point (${M.POL.NEG}, θ) is always across the pole from the red one.</p>
      <p><b>Complex numbers.</b> <i>a</i> + <i>bi</i> is the point (<i>a</i>, <i>b</i>) in the complex plane, so it has a polar form too, ${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}. For example ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}: <i>r</i> = √(1 + 3) = 2 and θ = arctan √3 = π/3.</p>`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: 'The points (3, θ) and (−2, θ)',
  },
  {
    kicker: '3.14', title: 'Polar function graphs', sub: 'r as a function of θ',
    body: `
      <p class="lede">A polar function <i>r</i> = <i>f</i>(θ) gives a distance for each angle. Graph it by sweeping θ and stepping out <i>r</i> along each ray, or read it from the ordinary graph of <i>r</i> against θ beside it.</p>
      <p><b>Example.</b> ${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [['<i>r</i>', ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>From θ = 0 to π/2, <i>r</i> grows from 0 to 3 (at θ = π/4) and shrinks back: one petal, in quadrant I. From π/2 to π, <i>r</i> is negative, so each point lands on the opposite ray: the second petal is in quadrant IV, not II. Four petals in all, from 0 to 2π.</p>
      <p>The families to know:</p>
      <ul class="rules">
        <li><b>Circles</b>: <i>r</i> = <i>a</i> (centered at the pole), <i>r</i> = <i>a</i> cos θ or <i>a</i> sin θ (through it).</li>
        <li><b>Roses</b>: <i>r</i> = <i>a</i> sin <i>n</i>θ or <i>a</i> cos <i>n</i>θ, petals of length |<i>a</i>|: <i>n</i> petals for odd <i>n</i>, 2<i>n</i> for even <i>n</i>.</li>
        <li><b>Limaçons</b>: <i>r</i> = <i>a</i> + <i>b</i> cos θ: a dimple or an oval when |<i>a</i>| &gt; |<i>b</i>|, a cardioid when |<i>a</i>| = |<i>b</i>|, an inner loop when |<i>a</i>| &lt; |<i>b</i>| (3.15).</li>
      </ul>`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: 'The rose r = 3 sin 2θ',
  },
  {
    kicker: '3.15', title: 'Rates of change in polar functions', sub: 'toward the pole, or away',
    body: `
      <p class="lede">For <i>r</i> = <i>f</i>(θ), the sign of <i>r</i> and the direction it changes tell whether the point is moving toward the pole or away from it.</p>
      <ul class="rules">
        <li><i>r</i> positive and increasing, or negative and decreasing: the distance |<i>r</i>| from the pole is <b>increasing</b>.</li>
        <li><i>r</i> positive and decreasing, or negative and increasing: the distance is <b>decreasing</b>.</li>
      </ul>
      <p>The red arrow in the figure shows it: pointing out when the distance grows, in when it shrinks. Where <i>r</i> has a relative maximum (positive) or minimum (negative), the point is at a relative greatest distance.</p>
      <p>The <b>average rate of change</b> of <i>r</i> over [<i>a</i>, <i>b</i>] is the slope of the secant on the <i>r</i>–θ graph, in units of <i>r</i> per radian. On ${tex.inline(String.raw`r = 1 + 2\cos\theta`)}:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>That is about ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)} per radian. On [0, π/2], <i>r</i> is positive and decreasing: the point moves toward the pole. On [2π/3, π], <i>r</i> falls from 0 to −1, an average rate of −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}: negative and decreasing, so the point moves <i>away</i> from the pole, tracing the inner loop.</p>
      <p>An average rate also estimates values: near θ = 0, <i>r</i> changes by about −4/π per radian over that interval, so <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2. (The true value is 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)}; the rate is not constant.)</p>`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: 'r = 1 + 2 cos θ: toward the pole, or away',
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: 'The unit circle: every point on it is distance 1 from the origin, so x² + y² = 1. Its circumference is 2π, so an angle in radians is the arc it cuts off.', facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: 'The point at angle θ on the unit circle is (cos θ, sin θ). The red leg is its height, sin θ.', facts: s => [['θ', ang(s.open)], ['cos θ', f(Math.cos(s.open), 3)], ['sin θ', f(Math.sin(s.open), 3)]] },
  oSine: { text: 'The sine function: angle in, height out. One whole turn of the point, 2π, is one cycle of the graph.', facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: 'The gray line carries the point’s height across: the red dot on the graph is at (θ, sin θ).', facts: s => [['θ', ang(s.open)], ['sin θ', f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: 'g(x) = 2 sin(πx/2) + sin(πx): not a simple sine wave, but periodic. Every 4 units it repeats exactly.', facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: 'One cycle: the graph over any interval of length 4. The two red points are 4 apart, so they are always at the same height.', facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: 'The period is the smallest k with g(x + k) = g(x) for all x. Here k = 4: shift the graph 4 and it lands on itself.', facts: () => [['period', `${M.PER.P}`], ['average rate over a period', '0']] },
  // 3.2
  radCircles: { text: 'Circles of radius 1 and 2.5 around the same center. One angle cuts arcs of different lengths on them, in proportion to the radius.', facts: () => [['radii', `1 and ${R2}`]] },
  radRay: { text: 'The terminal ray of the angle. Where it meets the circle of radius r, the point (x, y) gives sin θ = y/r, cos θ = x/r and tan θ = y/x.', facts: s => [['θ', ang(s.rad)], ['(x, y)', `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: 'The arcs the angle cuts off. On the unit circle (blue) the arc’s length is θ; on radius 2.5 (red) it is 2.5θ. Radians measure an angle in radii: θ = s/r.', facts: s => [['θ', ang(s.rad)], ['in degrees', `${f(M.deg(s.rad), 1)}°`], ['red arc', f(M.arc(R2, s.rad))]] },
  radTri: { text: 'The right triangle under the point: legs |x| and |y|, hypotenuse r. Similar for every radius, so the ratios depend only on θ.', facts: s => [['y/r = sin θ', f(Math.sin(s.rad), 3)], ['x/r = cos θ', f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: 'The unit circle. A point on it at angle θ is (cos θ, sin θ), which is why both values lie in [−1, 1].', facts: () => [['equation', 'x² + y² = 1']] },
  valSpecial: { text: 'The sixteen special angles: multiples of π/6 and π/4. Their coordinates are built from 1/2, √2/2 and √3/2, with signs set by the quadrant.', facts: () => [['count', `${M.SPECIAL.length}`], ['in quadrant I', 'π/6, π/4, π/3']] },
  valPt: { text: 'The point at angle θ. Its reference angle, the acute angle its ray makes with the x-axis, fixes the size of its coordinates.', facts: s => [['θ', ang(s.val)], ['reference angle', ang(M.refAngle(s.val))]] },
  valLegs: { text: 'cos θ is the point’s x (blue), sin θ its y (red). Each is negative when the leg points left or down.', facts: s => [['cos θ', f(Math.cos(s.val), 3)], ['sin θ', f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: 'y = sin x: zeros at kπ, maximum 1 at π/2 + 2kπ, minimum −1 at 3π/2 + 2kπ. Odd: symmetric about the origin.', facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: 'y = cos x: the sine curve shifted π/2 left. Maximum 1 at 2kπ, zeros at π/2 + kπ. Even: symmetric about the y-axis.', facts: () => [['period', '2π'], ['cos 0', '1']] },
  gSlice: { text: 'A vertical slice at one input: the red dot is sin x, the blue dot cos x. Their squares always add to 1.', facts: s => [['x', f(s.graph)], ['sin x', f(Math.sin(s.graph), 3)], ['cos x', f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: 'y = 3 sin(πx/3) + 4, a sinusoid with maximum 7, minimum 1 and period 6.', facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: 'The midline y = 4, halfway between 7 and 1. The graph crosses it every half period, at its inflection points, where it is steepest.', facts: () => [['midline', `y = ${M.SIN5.D}`], ['inflection points', 'x = 0, 3, 6, 9, 12']] },
  sSpans: { text: 'The amplitude is the distance from the midline to a maximum, 3; the period is the length of one cycle, 6.', facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: 'The tangent line rides the curve. Above the midline it lies above the curve (concave down); below, under it (concave up).', facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: 'y = sin x, the parent: amplitude 1, period 2π, midline y = 0, a cycle starting at 0.', facts: () => [['a, b, h, d', '1, 1, 0, 0']] },
  tCurve: { text: 'The transformed sinusoid. a sets the amplitude, b the period 2π/b, h where a cycle starts, d the midline.', facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: 'The midline y = d, and the point (h, d) where a cycle begins: on the midline, heading up (for a > 0).', facts: s => { const q = M.trans6(s.trans); return [['(h, d)', `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: 'A wheel of radius 20 m, center 22 m above the ground, one turn every 8 minutes. The rider’s height is a sinusoid in time.', facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: 'The rider, boarding at the bottom. The red bar is the height h(t), carried across to the graph.', facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: 'h(t) = 22 − 20 cos(2πt/8): midline 22, amplitude 20, period 8. Minus cosine because the ride starts at a minimum.', facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: 'The points that fix the model: a minimum and a maximum give the midline and the amplitude, two minima the period.', facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: 'The unit circle and the vertical line x = 1, tangent to it at (1, 0): the line that gives tangent its name.', facts: () => [['line', 'x = 1']] },
  tanRay: { text: 'The terminal ray, extended to meet x = 1. Its slope, and the height where it meets the line, is tan θ = sin θ / cos θ.', facts: s => [['θ', ang(s.tan)], ['tan θ', f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: 'y = tan x: period π, zeros at kπ, increasing on each branch, taking every real value once per branch.', facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: 'Vertical asymptotes where cos x = 0: x = ±π/2, ±3π/2, …. There the ray is vertical and never meets x = 1.', facts: () => [['asymptotes', 'x = π/2 + kπ']] },
  // 3.9
  iSin: { text: 'Sine restricted to [−π/2, π/2] (black) takes each value in [−1, 1] exactly once, so it has an inverse. The rest (gray) is left out.', facts: () => [['domain', '[−π/2, π/2]'], ['range', '[−1, 1]']] },
  iArc: { text: 'y = arcsin x: the angle in [−π/2, π/2] whose sine is x. The kept piece of sine, reflected across y = x.', facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: 'The line y = x. Swapping each point’s coordinates reflects it across this line: that is what inverting a function does to its graph.', facts: () => [['line', 'y = x']] },
  iPair: { text: 'A point (θ, sin θ) of sine and its twin (sin θ, θ) on arcsin, mirror images across y = x.', facts: s => [['θ', f(s.inv, 3)], ['sin θ', f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: 'One period of sine, [0, 2π]. A level between −1 and 1 crosses it twice in that period.', facts: () => [['period', '2π']] },
  eLevel: { text: 'The level y = k, and the solutions of sin x = k: arcsin k and π − arcsin k, brought into [0, 2π).', facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: 'The solution of sin x ≥ k: the inputs where the curve is on or above the level, shown as blue intervals on the x-axis.', facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: 'y = cos x, between −1 and 1. Its zeros become the secant’s asymptotes; its peaks and troughs, where the two touch.', facts: () => [['range', '[−1, 1]']] },
  rSec: { text: 'y = sec x = 1/cos x. Where cos x is small, sec x is large; it is never strictly between −1 and 1.', facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', '|y| ≥ 1']] },
  rAsym: { text: 'Vertical asymptotes at x = π/2 + kπ, where cos x = 0 and 1/cos x is undefined.', facts: () => [['asymptotes', 'x = π/2 + kπ']] },
  rPair: { text: 'At one input, cos x (blue) and its reciprocal sec x (red). Their product is always 1.', facts: s => [['x', f(s.recip)], ['cos x', f(Math.cos(s.recip), 3)], ['sec x', f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: 'y = sin² x: always between 0 and 1, with period π. Its peaks are at π/2 + kπ.', facts: s => [['sin² x', f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: 'y = cos² x: sin² x shifted π/2. Where one is 1 the other is 0.', facts: s => [['cos² x', f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: 'y = 1: the sum sin² x + cos² x, at every x. That is the unit circle, x² + y² = 1, in disguise.', facts: () => [['sum', '1']] },
  idSlice: { text: 'cos² x (blue) with sin² x (red) stacked on it: the bar always reaches exactly 1.', facts: s => [['x', f(s.ident)], ['cos² x', f(Math.cos(s.ident) ** 2, 3)], ['sin² x', f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: 'The point (3, θ): 3 out along the ray at angle θ. In rectangular coordinates, (3 cos θ, 3 sin θ).', facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ['(x, y)', `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: 'The point (−2, θ): negative r steps backward, onto the ray opposite θ. It is the same point as (2, θ + π).', facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ['(x, y)', `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: 'The angle θ, measured counterclockwise from the polar axis (the positive x-axis). Adding 2π names the same ray.', facts: s => [['θ', ang(s.coord)], ['in degrees', `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: 'r = 3 sin 2θ: a rose of four petals of length 3, traced once as θ goes from 0 to 2π.', facts: () => [['petals', '4'], ['longest r', `${M.ROSE.A} at θ = π/4`]] },
  roseTrace: { text: 'The point at angle θ, with the stretch it has just traced. When r is negative it sits on the ray opposite θ (gray).', facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: 'r against θ on ordinary axes: a sine wave of period π. Each arch above the axis is a petal on its own ray; each dip below is a petal on the opposite side.', facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: 'r = 1 + 2 cos θ, a limaçon. r = 3 at θ = 0; r = 0 at θ = 2π/3 and 4π/3; between them r is negative and traces the inner loop.', facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: 'The point and its distance |r| from the pole. The red arrow points out when |r| is growing, in when it is shrinking.', facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: 'r = 1 + 2 cos θ against θ. Where it is above the axis and rising, or below and falling, the point moves away from the pole.', facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: 'The secant from θ = 0 to π/2: r goes from 3 to 1, so the average rate of change is −2/(π/2) = −4/π per radian.', facts: () => [['average rate', f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
