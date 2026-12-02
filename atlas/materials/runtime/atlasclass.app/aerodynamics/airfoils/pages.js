// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Airfoils and lift', sub: 'the shape of a wing section',
    body: `
      <p class="lede">Slice a wing front to back and the cut is an <b>airfoil</b>: a rounded <b>leading edge</b>, a sharp <b>trailing edge</b>, and a shape between that is a little thicker and a little curved.</p>
      <p>The <b>chord line</b> joins the leading and trailing edges; its length is the chord <i>c</i>. Halfway between the upper and lower surfaces runs the <b>mean camber line</b>; how far it bows above the chord is the <b>camber</b>. The <b>angle of attack</b> α is measured from the relative wind to the chord.</p>
      <p>The NACA (the forerunner of NASA) catalogued airfoils by digits. In the four-digit series, NACA ${M.NACA.name} means:</p>
      <table class="data">
        <tr><td>2</td><td>maximum camber ${f(M.NACA.m * 100, 0)}% of the chord</td></tr>
        <tr><td>4</td><td>at ${f(M.NACA.p * 100, 0)}% of the chord from the leading edge</td></tr>
        <tr><td>12</td><td>maximum thickness ${f(M.NACA.t * 100, 0)}% of the chord (here at ${f(M.TMAX.x * 100, 0)}%)</td></tr>
      </table>
      <p>A symmetric section (NACA 0012) has no camber and makes no lift at α = 0. Camber lets a section lift at zero angle: thin-airfoil theory puts the 2412’s <b>zero-lift angle</b> at α<sub>L0</sub> = ${f(d(M.AL0), 2)}°.</p>
      <p class="hintline">The section is at ${6}°. Click it for its numbers.</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: 'The NACA 2412',
  },
  {
    kicker: '2.1', title: 'Pressure on the surface', sub: 'where the lift comes from',
    body: `
      <p class="lede">Air can only push on a wing two ways: with pressure, square onto the surface, and with friction, along it. For lift, pressure is nearly everything.</p>
      <p>The pressure is written as a <b>pressure coefficient</b>, the change from the freestream’s in units of its dynamic pressure:</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(the second form is Bernoulli’s, for low-speed flow). <i>C<sub>p</sub></i> = 1 where the air stops; it is negative wherever the air runs faster than the freestream. Over this section at ${d(M.JOUK.alpha).toFixed(0)}° the air races round the nose and the upper surface: <i>C<sub>p</sub></i> falls to ${f(M.CP_MIN, 2)}. Underneath, the air is slowed and pushes up a little.</p>
      <p>Most of the lift is the <b>suction</b> on top. Add up <i>C<sub>p</sub></i> round the surface and the net is a lift coefficient of ${f(M.liftFromPressure().cl, 3)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: '−Cp (suction up)', label: 'Pressure coefficient along the chord: a large suction peak near the nose on the upper surface, a small positive pressure underneath', h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">Red arrows pull outward (suction); ink arrows push in. Arrow length is |<i>C<sub>p</sub></i>|.</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: 'Suction above, pressure below',
  },
  {
    kicker: '2.2', title: 'Turning the air', sub: 'downwash, and the top that runs ahead',
    body: `
      <p class="lede">Watch the red timelines: rows of parcels set off together far ahead of the wing. At the wing the row splits. The parcels over the top don’t just keep up with the ones underneath; they get to the trailing edge <b>first</b>, and never meet their old neighbors again.</p>
      <p>So the popular story, that the top air must rejoin the bottom air at the trailing edge and so has to go faster, is wrong: nothing makes them meet. The air goes faster over the top because the section bends the flow, and the pressure field that bends it is the same one that lifts.</p>
      <p>Behind the wing the streamlines tilt down: the wing has given the air a downward momentum, the <b>downwash</b>. By Newton’s third law the air pushes the wing up. The pressure picture and the momentum picture are the same lift, counted two ways.</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: 'Timelines split at the wing',
  },
  {
    kicker: '2.3', title: 'Circulation', sub: 'the Kutta–Joukowski theorem',
    body: `
      <p class="lede">Spin a cylinder in a stream and it drags air round with it: the flow on one side is sped up, on the other slowed. The pressure difference pushes it sideways, the <b>Magnus effect</b> that curves a spinning ball.</p>
      <p>The amount of swirl is the <b>circulation</b> Γ, the line integral of velocity round any loop enclosing the body. The <b>Kutta–Joukowski theorem</b> says the lift per unit span on <i>any</i> two-dimensional body in an ideal stream depends on Γ alone:</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>A wing section lifts because the flow round it carries circulation. A real one: chord ${M.KJ.c} m at ${M.KJ.V} m/s at sea level with <i>c<sub>l</sub></i> = ${M.KJ.cl} makes <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = ${f(M.KJ.L, 0)} N per meter of span, so Γ = ${f(M.KJ.gamma, 0)} m²/s.</p>
      <p>The same ideal theory predicts <b>no drag</b> at all (d’Alembert’s paradox): drag needs viscosity, Chapter 3.</p>
      <p class="hintline">The two red dots are where the air stops on the cylinder; spin pulls them both down.</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: 'A spinning cylinder in a stream',
  },
  {
    kicker: '2.4', title: 'The Kutta condition', sub: 'how a wing picks its circulation',
    body: `
      <p class="lede">Ideal flow allows a section any circulation. With none (left), the air coming along the underside whips round the sharp trailing edge to a stagnation point on the top. That turn would need an infinite speed, and real air, which is slightly viscous, can’t make it.</p>
      <p>Instead the flow settles so it leaves the sharp trailing edge smoothly from both surfaces. That is the <b>Kutta condition</b>, and it fixes Γ:</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>For this section at ${d(M.JOUK.alpha).toFixed(0)}° it gives <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}. When a wing starts moving, the flow briefly does round the edge, sheds a <b>starting vortex</b> that is carried away downstream, and leaves the equal and opposite circulation bound to the wing.</p>
      <p class="hintline">Left: Γ = 0, no lift. Right: the Kutta circulation. Red dots: stagnation points.</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: 'Without and with the Kutta condition',
  },
  {
    kicker: '2.5', title: 'The lift curve', sub: 'lift coefficient against angle of attack',
    body: `
      <p class="lede">Lift per unit span is written as a coefficient times the dynamic pressure and the chord:</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p><b>Thin-airfoil theory</b> gives that straight line: a slope of 2π per radian, ${f(2 * Math.PI * M.DEG, 3)} per degree, for every thin section, and an offset set by its camber. For the 2412, <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)} at α = 0 and ${f(M.clThin(5 * M.DEG), 3)} at 5°.</p>
      <p>Real sections follow the line until, at high angle, the air can no longer follow the upper surface and breaks away from it: <b>stall</b>. Lift stops rising and falls, and drag jumps. Common airfoils stall somewhere around 12° to 18°, at <i>c<sub>l</sub></i> near 1.2 to 1.8, depending on shape and Reynolds number.</p>
      <p class="hintline">The heavy curve is illustrative: the theory line to ${d(M.LIFT.a1).toFixed(0)}°, rounding to <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)} at ${d(M.LIFT.aS).toFixed(0)}°, then stalled.</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: 'Lift against angle of attack',
  },
  {
    kicker: '2.6', title: 'Moment and center of pressure', sub: 'where the lift acts',
    body: `
      <p class="lede">The pressure also twists the section. Where should the lift arrow be drawn? Anywhere, if a moment goes with it; the choice that makes life simple is the point about which the moment doesn’t change with α, the <b>aerodynamic center</b>. Thin-airfoil theory puts it at the <b>quarter chord</b>:</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>For the 2412 the theory gives ${f(M.CM4, 3)}: a small nose-down twist, at every angle. (A symmetric section has none.)</p>
      <p>The point where the lift alone would give the right moment, the <b>center of pressure</b>, does move:</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>At 2° it sits at ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>; at 8°, ${f(M.xcp(8 * M.DEG), 3)}<i>c</i>. It runs forward as lift grows and far aft as lift falls to zero. That is why designers use the aerodynamic center.</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: 'Lift at c/4, and the moving center of pressure',
  },
];

export const PLATES = {
  naca: { text: `The NACA 2412’s outline is built from its camber line and a standard thickness shape laid on it at right angles. Thin-airfoil theory needs only the camber line to give the zero-lift angle and the moment.`,
    facts: () => [['maximum camber', `${f(M.NACA.m * 100, 0)}% c at ${f(M.NACA.p * 100, 0)}% c`], ['maximum thickness', `${f(M.TMAX.t * 100, 1)}% c at ${f(M.TMAX.x * 100, 0)}% c`], ['zero-lift angle α_L0', `${f(d(M.AL0), 2)}°`], ['c_m about c/4', f(M.CM4, 3)]] },
  pressure: { text: `Each arrow is the pressure coefficient at one point, square to the surface. Summing them, resolved across the wind, gives the lift; along the wind they cancel exactly in ideal flow, so there is no drag.`,
    facts: () => { const r = M.liftFromPressure(); return [['angle of attack', `${d(M.JOUK.alpha).toFixed(0)}°`], ['suction peak C_p', f(M.CP_MIN, 2)], ['c_l from the pressure', f(r.cl, 4)], ['c_l from 2Γ/(V∞c)', f(M.J.cl, 4)], ['c_d from the pressure', f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `The red parcels were released in vertical rows. Over the top they run ahead, under the bottom they lag, and behind the section the streamlines lean downward: the downwash that carries the momentum the wing gave the air.`,
    facts: () => [['angle of attack', `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ['do the top and bottom parcels meet again?', 'no']] },
  cylinder: { text: `The spin carries air round: faster above, slower below, so the pressure above is lower. The stagnation points slide down the cylinder. The lift is ρVΓ and points 90° from the wind, toward the side where the spin goes with the flow.`,
    facts: () => [['Γ / (V R)', f(M.CYL.gamma / M.CYL.R, 2)], ['stagnation points', `${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}° below the axis`], ['lift coefficient on the diameter', f(M.CYL_CL, 2)]] },
  kutta: { text: `Left, with Γ = 0, a stagnation point sits on the upper surface near the trailing edge, and the flow from below turns the sharp edge to reach it. Right, the circulation has moved that point to the trailing edge itself.`,
    facts: () => [['left: Γ', '0, so c_l = 0'], ['right: Γ / (V∞ R)', f(M.J.gamma / M.J.R, 3)], ['right: c_l', f(M.J.cl, 3)]] },
  liftcurve: { text: `The dashed theory line rises 2π per radian for ever; the real section’s curve rounds over and drops at stall, when the flow separates from the upper surface.`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ['thin-airfoil c_l', f(M.clThin(a), 3)], ['illustrative c_l', f(M.clModel(a), 3)], ['c_l,max', `${f(M.CL_MAX, 2)} at ${d(M.LIFT.aS).toFixed(0)}°`]]; } },
  moment: { text: `The ink arrow is the lift placed at the quarter chord, with its fixed nose-down moment; the red one is the same lift placed alone at the center of pressure, which gives the same moment by itself.`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ['x_cp / c', f(M.xcp(a), 3)]]; } },
};
