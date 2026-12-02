// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Energy and the first law', sub: 'heat, work and closed systems',
    body: `
      <p class="lede">Energy can’t be created or destroyed, only moved and changed in form. For a system, that means one piece of bookkeeping: whatever energy goes in, minus whatever comes out, is what the system gains. That is the <b>first law of thermodynamics</b>.</p>
      <p>In the cylinder, ${f(P.m, 3)} kg of air is heated from ${P.T1} K to ${P.T2} K under a weighted piston that holds it at ${P.P} kPa. ${f(M.Q12, 1)} kJ of heat goes in. ${f(M.DU12, 1)} kJ of it stays, as faster molecules: the air’s internal energy rises. The other ${f(M.W12, 1)} kJ leaves again as work, lifting the piston. On the <i>P</i>–<i>V</i> diagram, that work is the area under the path.</p>
      <p>This chapter builds the bookkeeping for a <b>closed system</b> (a fixed mass): the forms energy takes, the two ways it crosses a boundary, how to compute boundary work, and the specific heats that turn temperature changes into energy changes.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: 'Heat in, work out, energy stored',
  },
  {
    kicker: '3.1', title: 'Forms of energy', sub: 'kinetic, potential and internal',
    body: `
      <p class="lede">A system’s total energy <i>E</i> has a part we can see, the motion and height of the system as a whole, and a part we can’t, the energy of its molecules:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p>The <b>internal energy</b> <i>U</i> is the sum of every microscopic form: the molecules’ translation, rotation and vibration (sensible energy), the forces between molecules that a phase change overcomes (latent energy), and chemical and nuclear bonds. Per unit mass, <i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>. (In this book <i>V</i> is velocity in the kinetic-energy term and volume elsewhere; context tells which.)</p>
      <p><b>Example.</b> Compare three changes to ${f(M.FORM.m, 1)} kg of water:</p>
      <ul><li>speeding it up to ${M.FORM.V} m/s: KE = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ;</li>
      <li>lifting it ${M.FORM.z} m: PE = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ;</li>
      <li>warming it ${M.FORM.dT} K: Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ.</li></ul>
      <p>Moving at ${M.FORM.V} m/s, as fast as a race car, the water carries only as much energy as warming it ${f(M.KE_dT, 1)} K would add. That is why kinetic and potential energy changes are usually dropped in engineering analysis, except where speeds are high, as in nozzles and jet engines (Chapter 4).</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: 'Three amounts of energy',
  },
  {
    kicker: '3.2', title: 'Heat and work', sub: 'the only ways energy crosses a closed boundary',
    body: `
      <p class="lede">For a closed system, energy can cross the boundary in exactly two ways. <b>Heat</b> <i>Q</i> is energy transferred because of a temperature difference. <b>Work</b> <i>W</i> is every other transfer: a force through a distance, a turning shaft, an electric current.</p>
      <p>Both are <b>boundary phenomena</b>: they exist only while crossing. A system contains energy, never “heat” or “work”. Both are also <b>path functions</b>: how much crosses depends on the process, not just its end states, so their small amounts are written δ<i>Q</i>, δ<i>W</i>, not d<i>Q</i>, d<i>W</i>.</p>
      <p>Sign convention used here, as in most engineering texts: <i>Q</i> is positive <i>into</i> the system and <i>W</i> is positive when done <i>by</i> the system. (Physics courses often take <i>W</i> as work done <i>on</i> the system; the physics is the same.) In practice, it is simplest to write each transfer with its direction, <i>Q</i><sub>in</sub>, <i>W</i><sub>out</sub>, and keep them positive.</p>
      <p>Common forms of work: boundary work (next page), shaft work <i>W</i><sub>sh</sub> = 2π<i>nT</i> for torque <i>T</i> at <i>n</i> revolutions, and electrical work <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>. A heater inside a tank does electrical work on the system; it only counts as heat if the heater is outside the boundary.</p>
      <p><b>Example.</b> A rigid tank of air holds a ${M.TANK.heater} kW electric heater and a paddle wheel driven at ${M.TANK.paddle * 1000} W. Over ${M.TANK.t} minutes:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>Meanwhile ${M.TANK.Qout} kJ of heat leaks out through the walls, because the air inside becomes warmer than the room. The walls don’t move, so there is no boundary work.</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: 'Heat and work crossing a boundary',
  },
  {
    kicker: '3.3', title: 'Boundary work', sub: 'the area under the process curve',
    body: `
      <p class="lede">When a gas pushes a piston out by d<i>V</i> against pressure <i>P</i>, it does work δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>. Over a quasi-equilibrium process,</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>which is the area under the process curve on a <i>P</i>–<i>V</i> diagram. Positive for expansion (work done by the gas), negative for compression. Different paths between the same two states enclose different areas, which is why work is a path function.</p>
      <p>Many real expansions and compressions follow a <b>polytropic</b> process, <i>PV</i><sup><i>n</i></sup> = constant, with the integral worked out once:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 is an ideal gas at constant temperature (<i>PV</i> = <i>mRT</i>).</p>
      <p><b>Example.</b> Gas at ${M.BW.P1} kPa and ${f(M.BW.V1, 2)} m³ expands to ${f(M.BW.V2, 2)} m³:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Same start, same final volume: the flatter the path, the more work. (kPa·m³ = kJ.)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: 'Three paths, three areas',
  },
  {
    kicker: '3.4', title: 'The first law for a closed system', sub: 'Q − W = ΔE',
    body: `
      <p class="lede">The net energy that crosses the boundary equals the change in the system’s energy:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>Here <i>Q</i> is the net heat in and <i>W</i> the net work out. For a stationary system, ΔKE = ΔPE = 0 and the law is <i>Q</i> − <i>W</i> = Δ<i>U</i>. For a cycle the system ends where it began, so Δ<i>E</i> = 0 and <i>Q</i><sub>net</sub> = <i>W</i><sub>net</sub>.</p>
      <p><b>Example 1.</b> The tank of the last page: ${M.W_ELEC} + ${M.W_SHAFT} kJ of work in, ${M.TANK.Qout} kJ of heat out, so Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ.</p>
      <p><b>Example 2.</b> The cylinder: ${f(P.m, 3)} kg of air at a constant ${P.P} kPa, ${P.T1} K → ${P.T2} K, <i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K), <i>R</i> = ${A.R}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>At constant pressure, Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>, the change in <b>enthalpy</b> <i>H</i> = <i>U</i> + <i>PV</i>. So the heat is just <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ: the same answer in one step.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: 'The ledger for one process',
  },
  {
    kicker: '3.5', title: 'Specific heats', sub: 'c_v, c_p, and u and h of ideal gases',
    body: `
      <p class="lede">The <b>specific heat</b> is the energy needed to raise 1 kg by 1 K, and it depends on how the heating is done. At constant volume all the energy stays in the substance, <i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>. At constant pressure the substance also expands and does work, so it needs more, <i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>.</p>
      <p>For an <b>ideal gas</b>, <i>u</i> and <i>h</i> depend on temperature alone, and</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(with the specific heats at an average temperature when they vary). Values at 300 K, in kJ/(kg·K):</p>
      <table class="data"><tr><th>gas</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>Warm the same ${f(P.m, 3)} kg of air from ${P.T1} K to ${P.T2} K both ways: a rigid tank needs <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ, the cylinder <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ. The difference, ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>, is the boundary work. Both end with the same Δ<i>U</i>, because <i>u</i> depends only on <i>T</i>.</p>
      <p>Monatomic helium stores energy only as translation, so its <i>k</i> is 5/3; air’s molecules also rotate, and its <i>k</i> is 1.4.</p>
      <p><b>Liquids and solids</b> are nearly <b>incompressible</b>: <i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>, Δ<i>u</i> = <i>c</i>Δ<i>T</i> and Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>. Water’s <i>c</i> is ${M.C_WATER} kJ/(kg·K).</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: 'Constant volume against constant pressure',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg of air: a closed system. Its internal energy depends only on its temperature.`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ['U − U₁', kJ(M.pistDU(T))]]; } },
  piston: { text: `The weighted piston keeps the air at ${P.P} kPa. As the air expands it lifts the piston: work out.`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: 'Heat crosses the cylinder’s floor because the burner is hotter than the air (or, on the way back, colder).', facts: s => [['Q so far', kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: 'The first law for the air, from state 1: the heat in minus the work out is the change in internal energy.', facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ['ΔU = Q − W', kJ(M.pistDU(T))]]; } },
  pv: { text: 'Constant pressure: a flat path. The air’s state slides right as it expands and warms.', facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: 'The area under the path is the boundary work, P(V − V₁) here.', facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `One kilogram of water moving at ${M.FORM.V} m/s.`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: 'Kinetic and potential energy of the whole mass are small next to the internal energy changes that heating brings.', facts: () => [['KE at 100 m/s', `${f(M.KE, 2)} kJ`], ['PE 100 m up', `${f(M.PE, 2)} kJ`], ['ΔU for 10 K', `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: 'A rigid tank of air. Its walls don’t move, so no boundary work; but work can still enter through a shaft or a wire.', facts: () => [['ΔU in 10 min', `${M.DU_TANK} kJ`]] },
  paddle: { text: 'A paddle wheel stirring the air: shaft work in, which friction turns into internal energy.', facts: () => [['power', `${M.TANK.paddle * 1000} W`], ['in 10 min', `${M.W_SHAFT} kJ`]] },
  heater: { text: 'A resistance heater inside the boundary: the current crossing the boundary is electrical work, not heat.', facts: () => [['power', `${M.TANK.heater} kW`], ['in 10 min', `${M.W_ELEC} kJ`]] },
  works: { text: 'Both arrows are work crossing the boundary into the system.', facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: 'Heat leaving through the walls to the cooler room.', facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: 'Energy in minus energy out over ten minutes: the change in the air’s internal energy.', facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: 'Three expansions from the same state to the same final volume: n = 0 (flat), n = 1 and n = 1.3 (steeper). Each ends at a different pressure.', facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: 'The path being run and the area under it so far.', facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ['W_b so far', kJ(M.bwWork(p, M.bwU(s.c)))], ['W_b in all', kJ(p.W)]]; } },
  rigid: { text: 'Air warmed in a rigid tank: no work, so every kilojoule of heat goes into internal energy.', facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: 'Air warmed under a free piston: the same rise in internal energy, plus the work of pushing the piston up.', facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: 'The weight holds the pressure constant.', facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: 'Heat into each, enough to take both from 300 K to the same temperature.', facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: 'The heat each needs. The constant-pressure bar is taller by the work done, mRΔT.', facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ['c_p − c_v = R', `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
