// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Forced oscillations', sub: 'pushing a spring, and resonance',
    body: `
      <p class="lede">Push a swing in time with its swinging and it goes higher every time. A forced equation adds a driving term to the right side:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>The red mass has <i>m</i> = 1 and <i>k</i> = 1, so it swings naturally at ω₀ = 1 rad/s, and it is pushed by cos <i>t</i>, at exactly that frequency, with no damping at all. Its swing grows by a constant amount each cycle, without limit.</p>
      <p>The chapter finds particular solutions two ways (4.1, 4.2), then studies what driving does to a spring: beats (4.3), resonance (4.4) and the steady response of a damped system (4.5).</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: 'y″ + y = cos t',
  },
  {
    kicker: '4.1', title: 'Undetermined coefficients', sub: 'guess the shape of the answer',
    body: `
      <p class="lede">Every solution of a forced linear equation is one particular solution <i>Y</i> plus the general solution of the unforced one:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>When the forcing is a polynomial, an exponential, a sine or cosine, or products of these, <i>Y</i> has the same shape with unknown coefficients:</p>
      <table class="data">
        <tr><th>forcing</th><th>try</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td>polynomial of degree <i>n</i></td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} or ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>If a term of the guess already solves the unforced equation, multiply the guess by <i>t</i> (or ${t('t^2')}).</p>
      <p>For ${t(String.raw`y'' + 3y' + 2y = 2t + 3`)}, try <i>Y</i> = <i>At</i> + <i>B</i>: ${t(String.raw`3A + 2At + 2B = 2t + 3`)}, so <i>A</i> = ${M.UA}, <i>B</i> = ${M.UB}, and <i>Y</i> = <i>t</i>. With roots −1 and −2,</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>The exponentials die out, so every solution ends up along the blue line <i>Y</i> = <i>t</i>. From <i>y</i>(0) = 1, <i>y</i>′(0) = 0: ${t(String.raw`y = t + e^{-t}`)}.</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: 'y″ + 3y′ + 2y = 2t + 3',
  },
  {
    kicker: '4.2', title: 'Variation of parameters', sub: 'a particular solution for any forcing',
    body: `
      <p class="lede">When the forcing isn’t one of those shapes, as with sec <i>t</i>, let the constants vary: look for ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}.</p>
      <p>Requiring ${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} keeps <i>Y</i>′ simple, and the equation ${t(String.raw`y'' + p y' + q y = g`)} then gives</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>For ${t(String.raw`y'' + y = \sec t`)} take ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)}, with <i>W</i> = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>The figure stacks the two pieces at a moving <i>t</i>: gray ${t(String.raw`u_1\cos t`)}, then blue ${t(String.raw`u_2\sin t`)}, ending on the red <i>Y</i>. The method works for any continuous <i>g</i>; the price is two integrals that may be hard.</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: 'y″ + y = sec t',
  },
  {
    kicker: '4.3', title: 'Beats', sub: 'driving near the natural frequency',
    body: `
      <p class="lede">An undamped spring, ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)}, starts at rest. Its natural frequency is 1; the push is at ${M.BW}.</p>
      <p>Undetermined coefficients give ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)}, and the initial conditions add the natural motion:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>The second form comes from ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}. It is a fast wave, at the average frequency 0.9, inside a slow envelope ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)}.</p>
      <p>The swing builds up while push and motion are in step, then dies to nothing as they drift out of step, every ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} time units. Two guitar strings slightly out of tune make the same pattern in sound: a tone that swells and fades.</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: 'Beats: ω = 0.8, ω₀ = 1',
  },
  {
    kicker: '4.4', title: 'Resonance', sub: 'driving at exactly the natural frequency',
    body: `
      <p class="lede">For ${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)} the guess ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} fails: it solves the unforced equation. Multiply by <i>t</i>.</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>From rest, with <i>F</i> = ω₀ = 1, that is the whole solution: ${t(String.raw`y = \tfrac{t}{2}\sin t`)}. The envelope ±<i>t</i>/2 (blue) grows without bound. It is the limit of beats as ω → ω₀: the beat period ${t(String.raw`2\pi/|\omega_0 - \omega|`)} becomes infinite, and the swing never gets the chance to fade.</p>
      <p>Each cycle the push is in step with the velocity, so it always does positive work, and the energy keeps rising. In a real structure something gives: damping caps the amplitude (4.5), or the spring stops obeying Hooke’s law, or it breaks.</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: 'y = (t/2) sin t',
  },
  {
    kicker: '4.5', title: 'Damped forced motion', sub: 'transient, steady state and the response curve',
    body: `
      <p class="lede">Add damping: ${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}. The homogeneous part now dies out, the <b>transient</b>, and what remains is the <b>steady state</b>, a wave at the driving frequency:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>with lag ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}. The upper sheet plots <i>A</i> against ω; the lower one shows the forcing (blue) and the response (red) for the moving ω.</p>
      <ul>
        <li>Slow driving: <i>A</i> → <i>F</i>/<i>k</i> = 1, in step (φ → 0).</li>
        <li>Near ω₀: <i>A</i> peaks at ω ≈ ${f(M.W_PEAK, 3)} with <i>A</i> ≈ ${f(M.A_PEAK)}; at ω = 1 exactly, <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)} and φ = π/2.</li>
        <li>Fast driving: <i>A</i> → 0, and the mass moves opposite the push (φ → π).</li>
      </ul>
      <p>Less damping makes the peak taller and narrower. The same equation runs an RLC circuit, ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)}, with inductance for mass, resistance for damping and 1/<i>C</i> for stiffness: a radio tunes to one station by putting its peak on that station’s frequency.</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: 'A(ω) and the steady state',
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: 'An undamped mass on a spring, m = 1 and k = 1: natural frequency 1 rad/s, period 2π.', facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: 'The driving force cos t, at exactly the natural frequency.', facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: 'The lines ±t/2. The response touches them once a swing.', facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: 'y = (t/2) sin t: each swing a little larger than the last.', facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: 'Y = t: try At + B, and matching the t terms and the constants gives A = 1, B = 0.', facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: 'Solutions for other initial conditions. The exponentials fade, so they all meet the line.', facts: () => [['(c₁, c₂)', M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: 'The solution with y(0) = 1, y′(0) = 0: c₁ = 1, c₂ = 0.', facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: 'One more solution as c₁ and c₂ go round a circle.', facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: 'The solutions of y″ + y = 0. Their Wronskian is cos²t + sin²t = 1.', facts: () => [['W', '1']] },
  vpEdges: { text: 'sec t is undefined at ±π/2, so the solution lives between them.', facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: 'The particular solution from variation of parameters.', facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: 'u₁ cos t = cos t ln(cos t) (gray) and u₂ sin t = t sin t (blue), stacked to make Y.',
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['u₁ cos t', ff(M.u1(t) * Math.cos(t), 3)], ['u₂ sin t', ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t). The blue dot is where it returns to zero, at t = 10π.`, facts: () => [['amplitude', ff(M.BAMP)], ['silent every', ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: 'The full solution: a wave at 0.9 inside the envelope.', facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: 'The response as time runs.', facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: 'The steady-state amplitude against the driving frequency, for c = 0.25.', facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `The largest response, at ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}.`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: 'The current driving frequency and its amplitude.', facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: 'The push, cos ωt.', facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: 'What is left after the transient: the same frequency, scaled by A(ω) and delayed by φ.', facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
