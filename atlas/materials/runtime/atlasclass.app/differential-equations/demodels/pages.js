// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Autonomous equations and models', sub: 'where a quantity settles',
    body: `
      <p class="lede">When the rate depends on the quantity alone, ${t(String.raw`y' = f(y)`)}, the equation is <b>autonomous</b>. Its long-run behavior can be read off without solving it.</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>Where <i>f</i>(<i>y</i>) = 0 (at <i>y</i> = 0, 2 and 6) the rate is zero, and a solution that starts there stays there. Between them the sign of <i>f</i> says whether <i>y</i> rises or falls. The column of arrows at the left, the <b>phase line</b>, carries all of it: start below 2 and you end at 0; start above 2 and you end at 6.</p>
      <p>The chapter builds models from rates (2.1), reads phase lines (2.2) and stability (2.3), watches an equilibrium vanish as a parameter changes (2.4), and solves one nonlinear model exactly (2.5).</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: 'Solutions and their phase line',
  },
  {
    kicker: '2.1', title: 'Building a model', sub: 'rate in minus rate out',
    body: `
      <p class="lede">Many models come from one balance: the rate a quantity changes equals the rate it comes in minus the rate it goes out.</p>
      <p>A tank holds ${M.VOL} L of water. Brine with ${M.CIN} kg of salt per liter flows in at ${M.FLOW} L/min, and the stirred mixture drains at ${M.FLOW} L/min. With <i>Q</i>(<i>t</i>) kg of salt in the tank:</p>
      <ul>
        <li>in: ${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min;</li>
        <li>out: ${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min.</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>The equation is linear and separable, and its solution is ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}. After ${M.T_CHECK} min the tank holds ${f(M.Q_CHECK)} kg; it reaches half of its ${M.QMAX} kg limit at ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min.</p>
      <p>The limit needs no solving: salt stops building up when in equals out, ${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}. That is the concentration flowing in, ${M.CIN} kg/L, times ${M.VOL} L.</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: 'Q′ = 1 − Q/20',
  },
  {
    kicker: '2.2', title: 'Equilibria and the phase line', sub: 'the sign of f says which way',
    body: `
      <p class="lede">For ${t(String.raw`y' = f(y)`)}, graph <i>f</i> against <i>y</i>. Its zeros are the <b>equilibrium solutions</b>, the constants <i>y</i>* with <i>f</i>(<i>y</i>*) = 0.</p>
      <p>Above the axis <i>f</i> &gt; 0, so <i>y</i> increases: the arrow on the axis points right. Below it <i>y</i> decreases: the arrow points left. The axis, with its arrows and equilibria, is the phase line.</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 to 2</td><td>2 to 6</td><td>&gt; 6</td></tr>
        <tr><th>sign of <i>f</i></th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> moves</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>A solution moves along the line until it nears an equilibrium, and never reaches or crosses one: uniqueness forbids it, since the equilibrium is itself a solution. The red dot is the solution that starts at 2.05, climbing toward 6. It moves fastest where |<i>f</i>| is largest.</p>
      <p>Because <i>f</i> doesn’t involve <i>t</i>, shifting a solution in time gives another solution. That is why every column of the slope field is the same.</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: 'f(y) and the phase line',
  },
  {
    kicker: '2.3', title: 'Stability', sub: 'the slope of f at an equilibrium',
    body: `
      <p class="lede">An equilibrium is <b>stable</b> if solutions that start near it stay near it and approach it, and <b>unstable</b> if they move away.</p>
      <p>Near <i>y</i>*, replace <i>f</i> by its tangent line: ${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}. Then the distance from equilibrium obeys</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>It shrinks if ${t(String.raw`f'(y^*) < 0`)} and grows if ${t(String.raw`f'(y^*) > 0`)}. Here ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>Near 6, a gap closes like ${t('e^{-1.2t}')}: it halves every ${f(Math.LN2 / 1.2)} time units. Near 2, a gap doubles every ${f(Math.LN2 / 0.4)}.</p>
      <p>If ${t(String.raw`f'(y^*) = 0`)} the test says nothing. For ${t(String.raw`y' = (y - 1)^2`)}, <i>y</i> rises on both sides of 1: <b>semistable</b>, attracting from below and repelling above.</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: 'The slopes f′(y*)',
  },
  {
    kicker: '2.4', title: 'Bifurcations', sub: 'harvesting a population',
    body: `
      <p class="lede">A fish population grows logistically, and a fishery takes <i>H</i> fish per year:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>The equilibria solve ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)}. By the quadratic formula,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p>With <i>H</i> = ${M.H_ROUND} they are ${f(M.EQ_ROUND[0], 0)} and ${f(M.EQ_ROUND[1], 0)}. The upper one is stable, the fishery’s steady state. The lower one is unstable: a population pushed below it collapses.</p>
      <p>As <i>H</i> rises the two move together, and at ${t(String.raw`H = rK/4 = ${M.HMAX}`)}, the peak of the growth rate, they meet and vanish. For any larger harvest <i>P</i>′ &lt; 0 at every <i>P</i>, and the population dies out, however large it starts.</p>
      <p>A sudden change in the equilibria as a parameter passes a value is a <b>bifurcation</b>; this kind, two equilibria merging and disappearing, is a saddle-node bifurcation. The figure plots the equilibria against <i>H</i>: the stable branch solid, the unstable one dashed.</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: 'Equilibria against the harvest H',
  },
  {
    kicker: '2.5', title: 'A nonlinear model', sub: 'falling against quadratic drag',
    body: `
      <p class="lede">At a skydiver’s speeds, air resistance grows with the square of the speed. For mass <i>m</i> = ${M.MASS} kg and drag coefficient <i>c</i> = ${M.CD} kg/m:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>It is autonomous, and its phase line has one equilibrium for <i>v</i> &gt; 0: ${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s, stable.</p>
      <p>It is also separable. With partial fractions, ${t(String.raw`\int \frac{dv}{g - kv^2}`)} gives</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>For small <i>t</i>, tanh <i>x</i> ≈ <i>x</i>, so <i>v</i> ≈ <i>gt</i>: at first the fall is free (dashed line). The skydiver reaches 90% of terminal speed when ${t(String.raw`\tanh x = 0.9`)}, at <i>t</i> ≈ ${f(M.T90)} s.</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: 'v′ = g − (c/m)v²',
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: 'The slope depends on y only, so every column of segments is the same.', facts: () => [['f(y)', '−0.05y(y − 2)(y − 6)']] },
  coverEq: { text: 'The constant solutions y = 0, 2, 6, where the slope is zero.', facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: 'Six solutions. Those starting below 2 sink to 0, those above rise or fall to 6. None crosses an equilibrium.',
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: 'The phase line: the y-axis with arrows for the sign of f, filled dots for stable equilibria, open ones for unstable.',
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `A well-stirred tank of ${M.VOL} L. Inflow and outflow are equal, so the volume never changes.`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `Brine at ${M.CIN} kg/L comes in at ${M.FLOW} L/min; the mixture leaves at ${M.FLOW} L/min, at the tank’s concentration Q/${M.VOL}.`,
    facts: () => [['salt in', `${M.RATE_IN} kg/min`], ['salt out', `Q/${M.TAU} kg/min`]] },
  salt: { text: 'Salt dissolved in the tank, building up toward the inflow’s concentration.',
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `The solution Q = ${M.QMAX}(1 − e^(−t/${M.TAU})).`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ['half the limit at', `${ff(M.T_HALF)} min`]] },
  now: { text: 'The tangent’s slope is the rate the equation gives: 1 − Q/20 kg/min, smaller as the tank fills.',
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `In equals out when Q/${M.TAU} = ${M.RATE_IN}, at ${M.QMAX} kg.`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: 'The right side of the equation, f(y) = −0.05y(y − 2)(y − 6), as a function of y. Its zeros are the equilibria.',
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: 'Arrows on the y-axis: right (y increasing) where the graph is above the axis, left where it is below.', facts: () => [['up on', '(−∞, 0), (2, 6)'], ['down on', '(0, 2), (6, ∞)']] },
  phaseEq: { text: 'Filled: stable (arrows point in on both sides). Open: unstable (arrows point away).', facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: 'The solution starting at y = 2.05: its value on the axis, and its rate f(y) above it.',
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: 'The tangent lines to f at its zeros. Downhill means stable, uphill means unstable.', facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: 'The upper equilibrium 500(1 + √(1 − H/125)): stable, where the population settles.', facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: 'The lower equilibrium 500(1 − √(1 − H/125)): unstable, a threshold.', facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `At H = ${M.HMAX} the two equilibria meet at P = ${M.K_H / 2}, and past it there are none.`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: 'The phase line for the current harvest, drawn vertically: up between the equilibria, down outside them.',
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : 'none: collapse']]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}), from rest.`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: 'Without air, v = gt. For the first second or two the skydiver follows it closely.', facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `Weight and drag balance at v = √(mg/c). The dot is 90% of it, ${ff(0.9 * M.VT, 1)} m/s.`, facts: () => [['terminal', `${M.VT} m/s`], ['90% at', `${ff(M.T90)} s`]] },
  dragNow: { text: 'The acceleration 9.8 − v²/320, the slope of the curve.', facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};
