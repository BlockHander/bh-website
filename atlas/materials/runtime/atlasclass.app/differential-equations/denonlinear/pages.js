// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Nonlinear systems', sub: 'equilibria, linearization and cycles',
    body: `
      <p class="lede">A pendulum obeys ${t(String.raw`\theta'' = -\sin\theta`)} (with length equal to <i>g</i>, in any units). As a system, with ω = θ′:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>The sine makes it <b>nonlinear</b>: there is no formula for θ(<i>t</i>) in elementary functions. But the phase plane still shows everything. Multiply ${t(String.raw`\omega' = -\sin\theta`)} by ω and integrate: the energy</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>is constant along every trajectory, so the trajectories are its level curves. Small swings (<i>E</i> &lt; 1) are closed loops around the hanging rest. Large ones (<i>E</i> &gt; 1) go over the top and run off to the side: the pendulum spins. Between them, in blue, is the <b>separatrix</b> <i>E</i> = 1, the swing that just reaches the top.</p>
      <p>Released from 2 rad, the pendulum takes ${f(M.PEND_PER)} to swing back, not the ${f(M.SMALL_PER)} of a small swing: big swings are slower. This chapter reads such pictures without solving: equilibria (7.1), predators (7.2), competitors (7.3) and limit cycles (7.4).</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: 'The pendulum in its phase plane',
  },
  {
    kicker: '7.1', title: 'Equilibria and linearization', sub: 'zooming in on a fixed point',
    body: `
      <p class="lede">Add friction: ${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}. The system ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} has <b>equilibria</b>, points where both rates vanish, at ω = 0 and ${t(String.raw`\sin\theta = 0`)}: hanging down (θ = 0, 2π) and balanced on top (θ = π).</p>
      <p>Near an equilibrium a nonlinear system behaves like a linear one. Replace each rate by its tangent plane, its first-order Taylor terms. The matrix of partial derivatives is the <b>Jacobian</b>:</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>At (0, 0): ${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)}, ${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}. A <b>spiral sink</b>: the swing dies away.</li>
        <li>At (π, 0): ${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)}, ${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}. A <b>saddle</b>: balanced on top, it falls.</li>
      </ul>
      <p>The linear type carries over when the eigenvalues have nonzero real parts (Hartman–Grobman); a center does not, since a small nonlinear term can turn it into a slow spiral. The red pendulum is spun once over the top and settles at 2π, one turn later.</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: 'The damped pendulum',
  },
  {
    kicker: '7.2', title: 'Predator and prey', sub: 'the Lotka–Volterra equations',
    body: `
      <p class="lede">Prey <i>x</i> grow when alone; predators <i>y</i> die out when alone; meetings, at a rate proportional to <i>xy</i>, feed predators and cost prey:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>The equilibria are (0, 0), a saddle, and (${M.LV_EQ.join(', ')}), where each population holds the other steady. There the Jacobian is ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)}, ${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}: a center, which linearization alone cannot trust.</p>
      <p>Dividing the equations and separating variables settles it. The quantity</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>is constant on every solution, so the orbits are its closed level curves. The populations cycle forever: prey boom, predators follow, prey crash, predators starve. On the right, prey (blue) peak first and predators (red) peak after them.</p>
      <p>The red orbit from (3, 4.5) takes ${f(M.LV_PER)} to go round; small orbits take ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}. Averaged over any cycle, the populations equal the equilibrium (3, 2).</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: 'Predator and prey',
  },
  {
    kicker: '7.3', title: 'Competing species', sub: 'coexistence or exclusion',
    body: `
      <p class="lede">Two species that eat the same food each grow logistically and crowd each other:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>Setting both rates to zero gives four equilibria. Their Jacobians:</p>
      <ul>
        <li>(0, 0): λ = 1, 0.75, a source. Small populations grow.</li>
        <li>(1, 0) and (0, 0.75): saddles (λ = −1, 0.25 and 0.25, −0.75). Either species alone can be invaded by the other.</li>
        <li>(0.5, 0.5): λ = ${f(nodeEv[0], 3)}, ${f(nodeEv[1], 3)}, a <b>stable node</b>.</li>
      </ul>
      <p>Every trajectory with both species present ends at (0.5, 0.5): they <b>coexist</b>. The red one starts with <i>x</i> near its carrying capacity and a few of <i>y</i>; <i>y</i> invades and the two settle together.</p>
      <p>The outcome turns on how hard each species presses on the other. Here either species, at its own carrying capacity, still leaves room for the other to invade (both one-species points are saddles), so they coexist. With stronger rivalry those points turn stable, the middle point becomes a saddle, and one species wins, which one depending on the start: <b>competitive exclusion</b>.</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: 'Two species settle together',
  },
  {
    kicker: '7.4', title: 'Limit cycles', sub: 'an isolated closed orbit',
    body: `
      <p class="lede">The van der Pol oscillator, first a model of a vacuum-tube circuit, has damping that changes sign:</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>For |<i>x</i>| &lt; 1 the damping is negative and pumps energy in; for |<i>x</i>| &gt; 1 it is positive and drains it. The only equilibrium, the origin, has ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} and ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}: a spiral source.</p>
      <p>Small oscillations grow and large ones shrink, so both approach one closed orbit between them, the blue <b>limit cycle</b>. Unlike a center’s orbits it is isolated: nearby trajectories spiral onto it, from inside and from outside. It swings <i>x</i> between ±${f(M.VDP_AMP)} with period ${f(M.VDP_PER)}, whatever the start.</p>
      <p>The <b>Poincaré–Bendixson theorem</b> says this is the only new thing in the plane: a bounded trajectory that stays away from equilibria must approach a closed orbit. In three dimensions there is room for more, including chaos.</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: 'The van der Pol limit cycle',
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: 'At each state (θ, ω) the direction it moves: (ω, −sin θ).', facts: () => [['equilibria', 'θ = 0, ±π, ±2π']] },
  pendFamily: { text: 'Trajectories are level curves of the energy ω²/2 − cos θ: closed loops below energy 1, running curves above.', facts: () => [['energies drawn', M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: 'Energy exactly 1: ω = ±2cos(θ/2). It takes forever to reach the top.', facts: () => [['top at', 'θ = ±π']] },
  pendEq: { text: 'Hanging down, θ = 0 and ±2π: centers. Balanced on top, θ = ±π: saddles.', facts: () => [['stable', 'hanging'], ['unstable', 'on top']] },
  pendRun: { text: 'Released from 2 rad at rest: energy −cos 2, one closed loop.', facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: 'The pendulum itself, swinging with the red point.', facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: 'The damped field: friction tilts every arrow toward ω = 0.', facts: () => [['damping', '0.5']] },
  dFamily: { text: 'Every trajectory spirals into a hanging rest, some after spinning over the top.', facts: () => [['sinks', 'θ = 0, 2π']] },
  dEq: { text: 'Spiral sinks at (0, 0) and (2π, 0); a saddle at (π, 0).', facts: () => [['λ at 0', `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ['λ at π', `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: 'From (0.8, 2.8): over the top once, then it settles at 2π.', facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: 'Prey grow when predators are below 2; predators grow when prey are above 3.', facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: 'Closed orbits around (3, 2), level curves of V = 0.25x − 0.75 ln x + 0.5y − ln y.', facts: () => [['small-orbit period', f(M.LV_SMALL_PER)]] },
  lvEq: { text: '(3, 2): a center, both populations steady. (0, 0): a saddle.', facts: () => [['λ at (3, 2)', `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: 'One cycle from (3, 4.5); V stays the same all the way round.', facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: 'The same cycle against time: prey (blue) rise and fall first, predators (red) follow.', facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: 'The field of two competing species.', facts: () => [['equilibria', '4']] },
  cFamily: { text: 'With both species present, every trajectory ends at (0.5, 0.5).', facts: () => [['outcome', 'coexistence']] },
  cEq: { text: '(0, 0) a source; (1, 0) and (0, 0.75) saddles (open); (0.5, 0.5) a stable node (filled).', facts: () => [['λ at (0.5, 0.5)', nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: 'From (1.3, 0.05): y invades and both settle at (0.5, 0.5).', facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: 'The van der Pol field: x′ = y, y′ = (1 − x²)y − x.', facts: () => [['λ at 0', `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: 'The limit cycle: the one closed orbit, approached from both sides.', facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: 'From (0.1, 0), near the unstable origin: it spirals out onto the cycle.', facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: 'From (−0.5, 3.4), outside: it winds in onto the cycle.', facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
