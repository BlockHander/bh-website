// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const us = x => (x * 1e6).toFixed(2);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Time and length', sub: 'what moving clocks and rulers do',
    body: `
      <p class="lede">Two clocks are built the same way: a pulse of light bouncing between two mirrors, one tick per round trip. One stands still. The other rides past at ${M.LC.beta}<i>c</i>. Watched from the ground, the moving clock’s pulse has farther to go on each tick, at the same speed, so the moving clock runs slow.</p>
      <p>In the figure, by the time the clock at rest has ticked ${M.LC.run / M.LC.P} times, the moving one has ticked ${M.LC.run / M.LC_PM}. Nothing is wrong with it: any clock moving with it, including the heartbeat of a passenger, slows by the same factor, ${f(M.LC_G, 2)}.</p>
      <p>This chapter starts from two postulates, and follows them to three results that once seemed impossible: moving clocks run slow, moving objects are shorter, and two events at the same time for one observer can happen at different times for another.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: 'A light clock at rest and one moving at 0.6c',
  },
  {
    kicker: '1.1', title: 'The two postulates', sub: 'the laws of physics, and the speed of light, are the same for everyone',
    body: `
      <p class="lede">Before 1905, light was thought to be a wave in an invisible medium, the <b>ether</b>, the way sound is a wave in air. Earth moves through space at about 30 km/s, so light should move faster or slower across the lab depending on its direction, as sound does in a wind.</p>
      <p>In 1887 Michelson and Morley tested this. Their interferometer split a beam of light into two arms at right angles and brought it back together into a pattern of bright and dark fringes. Turning the apparatus would change which arm faced the ether wind, and shift the fringes. With about ${M.MM.L} m of light path in each arm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>They saw less than a twentieth of that: no ether wind at all. Einstein took the result as a law and built a theory on two <b>postulates</b>:</p>
      <ol>
        <li>The laws of physics are the same in every <b>inertial frame</b>, that is, for every observer moving at constant velocity. No experiment can tell which one is “really” at rest.</li>
        <li>The speed of light in a vacuum is the same, <i>c</i> = ${sci(M.C, 3)} m/s, in every inertial frame, whatever the motion of its source or of the observer.</li>
      </ol>
      <p>The second sounds harmless, but it means that two observers moving relative to each other measure the same speed for the same flash of light. Since speed is distance over time, they must disagree about distances and times. The rest of the chapter works out by how much.</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: 'The interferometer turns; the fringes do not shift',
  },
  {
    kicker: '1.2', title: 'Time dilation', sub: 'a moving clock runs slow by γ',
    body: `
      <p class="lede">In the light clock, the mirrors are a distance <i>L</i> apart. In the clock’s own frame, a tick takes Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>. This is the <b>proper time</b>: the time between two events measured by a clock present at both.</p>
      <p>Seen from the ground, the clock moves at <i>v</i>, and in half a tick the pulse goes up while the clock moves <i>v</i>Δ<i>t</i>/2. The pulse runs the diagonal of a right triangle, at <i>c</i> by the second postulate:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ, the <b>Lorentz factor</b>, is 1 at rest and grows without limit as <i>v</i> approaches <i>c</i>:</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>Example.</b> A ship travels at ${M.EX1.beta}<i>c</i>, so γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}. While ${f(M.EX1.ship, 2)} years pass on the ship’s clock, ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} years pass on Earth.</p>
      <p>The effect is symmetric: each observer finds the other’s clock slow. That isn’t a contradiction, because comparing two separated clocks needs a rule for what happens “at the same time” there, and section 1.5 shows that observers disagree about exactly that.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: 'The moving pulse runs a longer diagonal',
  },
  {
    kicker: '1.3', title: 'Muons: time dilation measured', sub: 'particles that live too long',
    body: `
      <p class="lede">Cosmic rays striking the top of the atmosphere make <b>muons</b>, heavy cousins of the electron. A muon at rest decays with a mean lifetime of τ = ${f(M.MU.tau * 1e6, 3)} μs.</p>
      <p>Muons made ${f(M.MU.H / 1000, 0)} km up at ${M.MU.beta}<i>c</i> take, by the ground’s clocks,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>to reach the ground: ${f(M.MU_LIVES, 1)} lifetimes. Without time dilation the fraction surviving would be <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)}, essentially none. In fact many arrive. The muon’s own clock runs slow by γ = ${f(M.MU_G, 1)}, so it experiences only</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>About a fifth survive. In the figure, ${M.MU.n} muons start down. On the left, each lives its own lifetime by the ground’s clock; on the right, γ times longer. ${M.MU_REACH} of the ${M.MU.n} reach the ground.</p>
      <p>Frisch and Smith did this experiment in 1963, counting muons on top of Mount Washington and at sea level. Far more survived the descent than the muon’s lifetime allows, by the factor time dilation predicts. Particle accelerators see the same thing every day: fast unstable particles live γ times longer.</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: 'Muons through 10 km of air, with and without time dilation',
  },
  {
    kicker: '1.4', title: 'Length contraction', sub: 'a moving object is shorter along its motion',
    body: `
      <p class="lede">From the muon’s point of view, it is at rest and the ground rushes up at ${M.MU.beta}<i>c</i>. It lives its ordinary ${f(M.MU.tau * 1e6, 2)} μs. For it to reach the ground anyway, the atmosphere must be thinner in its frame: ${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m, which it covers in ${us(M.MU_TP)} μs.</p>
      <p>In general, an object of <b>proper length</b> <i>L</i><sub>0</sub>, its length in the frame where it is at rest, has a shorter length in a frame where it moves at <i>v</i>:</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>Only the length along the motion contracts. Lengths across it are the same for both observers; otherwise the two could tell who was moving, against the first postulate.</p>
      <p><b>Example.</b> A ship ${M.LEN.L0} m long at rest passes at ${M.EX4.beta}<i>c</i> (γ = ${f(M.gamma(M.EX4.beta), 3)}). Measured from the ground, it is ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m long.</p>
      <p>Measuring a moving object’s length means marking both ends at the same time. In the figure the ship’s speed sweeps up to ${M.LEN.bmax}<i>c</i> and back, and its length on the ground ruler shrinks and recovers with γ.</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: 'A 100 m ship, contracted along its motion',
  },
  {
    kicker: '1.5', title: 'The relativity of simultaneity', sub: '“at the same time” depends on the frame',
    body: `
      <p class="lede">Lightning strikes both ends of a moving train. A ground observer standing midway sees the two flashes arrive together, and since light from each covered the same distance at the same speed, concludes the strikes were <b>simultaneous</b>.</p>
      <p>A passenger at the middle of the train is moving toward the front flash and away from the back one. She meets the front flash first. In her frame she too is midway between the strikes, and light from each moves at <i>c</i>, so she concludes, just as correctly, that the front was struck first.</p>
      <p>Both are right. Two events at different places that are simultaneous in one frame are not simultaneous in a frame moving along the line joining them. The event at the front (toward which that frame moves) comes first, earlier by</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>where Δ<i>x</i> is the distance between the events in the frame where they are simultaneous.</p>
      <p><b>Example.</b> The strikes are ${M.EX5.L} m apart on the ground and the train moves at ${M.EX5.beta}<i>c</i> (γ = ${f(M.EX5_G, 2)}). In the train’s frame, the front strike comes first by</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>This is what dissolves the puzzle of section 1.2. Each observer’s claim that the other’s clocks run slow relies on reading two clocks “at the same time”, and they disagree about which moments those are.</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: 'Simultaneous for the ground, not for the train',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: 'A light clock at rest: a pulse of light bouncing between two mirrors. Each round trip is one tick, of proper time 2L/c.', facts: s => [['ticks this loop', `${M.restTicks(M.phase(s.c, M.LC.run))}`], ['tick, in the figure', `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: 'The same clock moving at 0.6c. Seen from the ground its pulse travels a longer diagonal at the same speed, so each tick takes γ times longer.', facts: s => [['γ', f(M.LC_G, 2)], ['tick, in the figure', `${f(M.LC_PM, 1)} s`], ['ticks this loop', `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: 'The moving pulse’s path, as the ground sees it. Half a tick is a right triangle: L up, vΔt/2 along, cΔt/2 on the diagonal.', facts: () => [['v', `${M.LC.beta}c`], ['Δt/Δt₀ = γ', f(M.LC_G, 2)]] },
  interferometer: { text: 'Michelson and Morley’s interferometer (1887) on a stone slab floating in mercury, so it could be turned smoothly while watching the fringes.', facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ['light path per arm', `about ${M.MM.L} m`]] },
  wind: { text: 'Earth’s orbital velocity. If light traveled through an ether, this would be an ether wind across the apparatus.', facts: () => [['v', '30 km/s'], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: 'The fringe shift an ether wind would give as the apparatus turns (grey), and what was seen (red): none.', facts: s => [['expected, peak to peak', `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', 'under 0.02'], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: 'If time didn’t dilate, each muon would live about 2.2 μs by the ground’s clock and travel only about 660 m: almost none would reach the ground.', facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ['one lifetime’s travel', `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: 'What is measured: each muon’s clock runs slow by γ ≈ 10, so in the ground’s frame it lives ten times longer and about a fifth reach the ground.', facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ['expected to arrive', `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: 'A ship of rest length 100 m, as the ground measures it: shorter along its motion by 1/γ, unchanged across it.', facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: 'The ship’s proper length: its length in the frame where it is at rest. Every other observer measures it shorter.', facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: 'The Lorentz factor γ = 1/√(1 − v²/c²). Below about 0.1c it is within half a percent of 1, which is why everyday life never shows these effects.', facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: 'An observer standing on the ground midway between where the lightning struck. Both flashes reach her together, so for her the strikes were simultaneous.', facts: () => [['flashes arrive', `both ${f(M.TR_MID, 2)} s after (figure)`]] },
  train: { text: 'The train and a passenger at its middle, moving right at 0.6c. She runs into the front flash before the back one catches up.', facts: () => [['front flash after', `${f(M.TR_FRONT, 2)} s (figure)`], ['back flash after', `${f(M.TR_BACK, 2)} s (figure)`]] },
  flashes: { text: 'Light from each strike, traveling at c in every frame. For the train, the front strike happened first.', facts: () => [['Δt′ in the example', `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
