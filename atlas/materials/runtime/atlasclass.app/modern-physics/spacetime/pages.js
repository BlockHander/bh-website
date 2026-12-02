// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const us = x => (x * 1e6).toFixed(2);
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Spacetime', sub: 'events, worldlines and the Lorentz transformation',
    body: `
      <p class="lede">Every happening has a place and a time: an <b>event</b>. Chapter 1 found that observers in relative motion disagree about both. This chapter finds the exact rule that takes one observer’s coordinates to another’s, and the one thing they all agree on.</p>
      <p>The figure is a <b>spacetime diagram</b>: position <i>x</i> across, time up, measured as <i>ct</i> so that both are in kilometers and light runs at 45°. The red dot is one event. As a second frame speeds up to ${M.EV.beta}<i>c</i>, its axes (blue) tilt toward the light line like closing scissors, and the event gets new coordinates in it.</p>
      <p>From this one picture come the Lorentz transformation, the invariant interval, the way velocities add without ever passing <i>c</i>, the Doppler shift of light, and the resolution of the twin paradox.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: 'An event in two frames',
  },
  {
    kicker: '2.1', title: 'The Lorentz transformation', sub: 'from one frame’s coordinates to another’s',
    body: `
      <p class="lede">Frame S′ moves at velocity <i>v</i> along the <i>x</i>-axis of frame S, and their origins coincide at <i>t</i> = <i>t</i>′ = 0. An event at (<i>x</i>, <i>t</i>) in S is at</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>and <i>y</i>′ = <i>y</i>, <i>z</i>′ = <i>z</i>. To go back, swap the primes and change the sign of <i>v</i>. At low speeds γ ≈ 1 and <i>vx</i>/<i>c</i><sup>2</sup> is tiny, leaving Galileo’s <i>x</i>′ = <i>x</i> − <i>vt</i>, <i>t</i>′ = <i>t</i>.</p>
      <p>Time dilation, length contraction and the relativity of simultaneity all come out of these two lines. The term <i>vx</i>/<i>c</i><sup>2</sup> is simultaneity: events at the same <i>t</i> but different <i>x</i> get different <i>t</i>′.</p>
      <p><b>Example.</b> In S an event happens at <i>x</i> = ${M.EV.x} m, <i>t</i> = ${f(M.EV.t * 1e6, 2)} μs. S′ moves at ${M.EV.beta}<i>c</i>, so γ = ${f(M.EV_G, 2)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>In the figure, the event’s S coordinates are read off parallel to the grid (grey); its S′ coordinates, parallel to the tilted axes (blue).</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: 'The event’s coordinates in S and S′',
  },
  {
    kicker: '2.2', title: 'Spacetime diagrams', sub: 'worldlines, light lines and tilted axes',
    body: `
      <p class="lede">On a spacetime diagram a body traces a <b>worldline</b>. A body at rest is a vertical line; one moving at constant speed, a straight line tilted from the vertical; light, a line at 45°. Since nothing moves faster than light, every worldline is steeper than 45°.</p>
      <p>The moving frame’s time axis (<i>ct</i>′, where <i>x</i>′ = 0) is the worldline of its origin: the line <i>x</i> = <i>vt</i>, tilted from the vertical by an angle whose tangent is β = <i>v</i>/<i>c</i>. Its space axis (<i>x</i>′, where <i>t</i>′ = 0) is the line <i>ct</i> = β<i>x</i>, tilted from the horizontal by the same angle. Both close in on the light line, which stays at 45° in every frame: the second postulate, drawn.</p>
      <p>Lines parallel to the <i>x</i>′ axis are S′’s lines of “now”. They are not horizontal, which is the relativity of simultaneity in a picture: events on one horizontal line (simultaneous in S) lie on different lines of “now” in S′.</p>
      <p>The primed axes’ units are stretched: the beads mark <i>ct</i>′ and <i>x</i>′ of 0.5 and 1 km, at (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km and so on. Lengths on the page can’t be compared directly between the two frames, only events can.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: 'The moving frame’s axes close toward the light line',
  },
  {
    kicker: '2.3', title: 'The spacetime interval', sub: 'the one separation every frame agrees on',
    body: `
      <p class="lede">Observers disagree about Δ<i>x</i> and Δ<i>t</i> between two events, but they all agree on the <b>spacetime interval</b>:</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(adding −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup> in three dimensions). Substitute the Lorentz transformation and it comes out unchanged.</p>
      <p><b>Example.</b> For the origin and the event of section 2.1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>The interval sorts pairs of events into three kinds:</p>
      <ul>
        <li><b>Timelike</b> (<i>s</i><sup>2</sup> &gt; 0): one event is inside the other’s light cone. A body can be at both, so all frames agree on their order, and a clock carried between them reads the proper time <i>s</i>/<i>c</i>: here ${us(M.TAU_EV)} μs, in the frame moving at ${(M.REST_B).toFixed(3)}<i>c</i> where they happen at one place.</li>
        <li><b>Lightlike</b> (<i>s</i><sup>2</sup> = 0): only light can link them.</li>
        <li><b>Spacelike</b> (<i>s</i><sup>2</sup> &lt; 0): too far apart for any signal. Events ${M.SP.x} m and ${f(M.SP.t * 1e6, 2)} μs apart are spacelike, since light covers only ${(M.C * M.SP.t).toFixed(0)} m in that time. Different frames can see them in either order, so neither can cause the other.</li>
      </ul>
      <p>In the figure, as the frame’s speed sweeps from ${f(M.INT.lo)}<i>c</i> to ${M.INT.hi}<i>c</i>, the event slides along its hyperbola (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup>, never leaving it.</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: 'Every frame puts the event on the same hyperbola',
  },
  {
    kicker: '2.4', title: 'Adding velocities', sub: 'nothing passes the speed of light',
    body: `
      <p class="lede">A rocket moves at <i>v</i> relative to the ground and fires a probe forward at <i>u</i>′ relative to the rocket. Galileo would add: <i>u</i> = <i>u</i>′ + <i>v</i>. The Lorentz transformation gives instead</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>Example.</b> <i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>not 1.2<i>c</i>. Even at ${M.EX4.u}<i>c</i> plus ${M.EX4.v}<i>c</i> the sum is ${M.EX4_U.toFixed(4)}<i>c</i>. If the probe is a light pulse, <i>u</i>′ = <i>c</i>, and</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>for any <i>v</i>: the second postulate again. At everyday speeds the denominator is so close to 1 that Galileo’s sum is right to many decimal places.</p>
      <p>In the figure, the probe (red) leaves the rocket at ${M.ADD_U.toFixed(3)}<i>c</i> relative to the ground, a little behind a light pulse fired with it. A probe at Galileo’s 1.2<i>c</i> (grey) would outrun the light. The graph shows the sum for every <i>u</i>′: it bends over and never crosses <i>c</i>.</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: '0.6c plus 0.6c is 0.882c',
  },
  {
    kicker: '2.5', title: 'The relativistic Doppler effect', sub: 'a moving source’s light shifts in frequency',
    body: `
      <p class="lede">A source moves toward an observer at speed <i>v</i>, emitting light of frequency <i>f</i><sub>s</sub> in its own frame. Two effects combine: each crest is emitted closer to the observer than the last, which bunches the crests, and the source’s clock runs slow by γ. Together:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>For a receding source, change the sign of β. Unlike sound, the result depends only on the relative velocity: there is no medium to be at rest in.</p>
      <p>In the figure the source moves at ${M.DOP.beta}<i>c</i>. Ahead the frequency is multiplied by √(1.5/0.5) = ${M.DOP_UP.toFixed(2)} (a <b>blueshift</b>); behind, by ${M.DOP_DN.toFixed(3)} (a <b>redshift</b>).</p>
      <p><b>Example.</b> Hydrogen’s red line is ${M.HA.lam} nm. A galaxy receding at ${M.HA.beta.toFixed(3)}<i>c</i> shows it at</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(wavelength goes as 1/<i>f</i>, so the factor flips). At low speeds the shift is close to β: λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm. Measured redshifts of galaxies are how the expansion of the universe was found.</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: 'Crests bunch ahead of a moving source',
  },
  {
    kicker: '2.6', title: 'The twin paradox', sub: 'the traveler comes home younger',
    body: `
      <p class="lede">One twin stays on Earth. The other flies to a star ${M.TW.d} light-years away at ${M.TW.beta}<i>c</i> (γ = ${f(M.TW_G, 3)}) and straight back.</p>
      <p>By Earth’s clocks the trip takes 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} years. The traveler’s clock runs slow by γ, so she ages ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} years. In her frame the distance is contracted to ${f(M.TW_LC)} ly each way, which at ${M.TW.beta}<i>c</i> takes ${f(M.TW_TRIP / 2)} years: the same answer.</p>
      <p>The paradox: during the flight each twin sees the other’s clock run slow. Why isn’t the situation symmetric? Because the traveler turns around. The Earth twin stays in one inertial frame; the traveler uses two, and switches between them. The diagram shows the effect. Her lines of “now” on the way out meet Earth’s worldline at ${f(M.TW_OUT)} years at the turnaround; on the way back, at ${f(M.TW_IN)} years. The ${f(M.TW_IN - M.TW_OUT)} years between are the Earth years she skips by changing frames.</p>
      <p>On a spacetime diagram, the proper time along a worldline is longest for the straight one: unaccelerated motion between two events maximizes aging. Clocks flown around the world on airliners (Hafele and Keating, 1971) and the clocks of GPS satellites confirm the effect.</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: 'Ten years for one twin, six for the other',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: 'Worldlines of light: x = ±ct. They are at 45° on every frame’s diagram, because light’s speed is the same in all of them.', facts: () => [['slope', '1 (45°)']] },
  primed: { text: 'The axes of frame S′, moving at βc. Its time axis is the worldline of its origin; its space axis, its line of “now” at t′ = 0. Both tilt toward the light line by an angle whose tangent is β.', facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: 'One event, with its coordinates in each frame.', facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [['x, t in S', `${M.EV.x} m, ${us(M.EV.t)} μs`], ['β of S′', b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: 'The light cone of the origin event. Events inside it (red tint) can be reached from the origin by something slower than light; outside, by nothing.', facts: () => [] },
  hyper: { text: 'All points with (ct)² − x² equal to this event’s s². Whatever frame is used, the event’s coordinates lie on it.', facts: () => [['s', `${M.S.toFixed(0)} m`], ['proper time s/c', `${us(M.TAU_EV)} μs`]] },
  evframe: { text: 'The event plotted with its coordinates in a frame moving at β. Its x and ct change with the frame; its interval from the origin doesn’t.', facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ['(ct′)² − x′²', `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: 'An event outside the origin’s light cone: Δx larger than cΔt. Frames disagree about the order of such events, so neither can cause the other.', facts: () => [['Δx', `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km² (negative)`]] },
  rocket: { text: 'A rocket moving at 0.6c relative to the ground.', facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: 'The probe fired forward at 0.6c relative to the rocket. Relative to the ground it moves at (0.6 + 0.6)/(1 + 0.36) of c.', facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: 'Where the probe would be if speeds simply added: 1.2c, ahead of the light. Nothing does this.', facts: () => [['u′ + v', `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: 'A light pulse fired forward from the rocket. It moves at c relative to the rocket and to the ground.', facts: () => [['u', 'c']] },
  addcurve: { text: 'The ground speed u for each launch speed u′ from a rocket at 0.6c: the relativistic sum (ink) bends over to meet c at u′ = c; Galileo’s straight line (grey) passes it.', facts: () => [['at u′ = 0.6c', `${M.ADD_U.toFixed(3)}c`], ['at u′ = c', 'c']] },
  source: { text: 'A light source moving at 0.5c, emitting crests at equal intervals of its own (dilated) time.', facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: 'Each crest spreads at c from where the source was when it left. Ahead they crowd together; behind, they spread apart.', facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: 'An observer ahead sees a higher frequency (blueshift), one behind a lower frequency (redshift).', facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: 'The twin on Earth: one inertial frame throughout, a straight worldline. Each grey bead is a year on her clock.', facts: s => [['Earth years', M.twT(s.c).toFixed(1)]] },
  traveler: { text: `The traveling twin: out at ${M.TW.beta}c, turn, back at ${M.TW.beta}c. Each blue bead is a year on her clock, spaced γ = ${M.TW_G.toFixed(3)} Earth years apart.`, facts: s => [['her years', M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: 'The traveler’s lines of simultaneity, just before and just after she turns. Changing frames swings them, skipping the Earth years between.', facts: () => [['outbound “now” at Earth', `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};
