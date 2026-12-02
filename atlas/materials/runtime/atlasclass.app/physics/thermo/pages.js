// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: 'Chapter 16', title: 'Thermodynamics', sub: 'gases, heat and entropy',
    body: `
      <p class="lede">A gas is a crowd of atoms flying in straight lines and bouncing off each other and off the walls. Everything a gas does, from the push it puts on a piston to the way it warms and cools, comes from that motion.</p>
      <p>In the cylinder, heat flows into a gas under a weighted piston. Its atoms speed up, the gas expands and lifts the weight, and on the graph its state slides along a line of constant pressure. Some of the heat went into the atoms’ motion; the rest left again as work done lifting the piston.</p>
      <p>This chapter builds thermodynamics from the atoms up: where pressure and temperature come from, the ideal gas law, how heat flows, the first law’s bookkeeping of heat and work, specific heat and conduction, and why heat only ever flows one way.</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: 'Heat in, work out',
  },
  {
    kicker: '16.1', title: 'Kinetic theory of pressure', sub: 'a push from every bounce',
    body: `
      <p class="lede">The atoms of a gas move in every direction at once. Each time one strikes a wall it bounces off, and the wall feels a small push. The pressure of a gas is billions of those pushes, every instant.</p>
      <p>Take one atom of mass <i>m</i> striking a wall head-on at speed <i>v</i><sub><i>x</i></sub> and bouncing straight back, an elastic collision. Its momentum perpendicular to the wall reverses, from +<i>mv</i><sub><i>x</i></sub> to −<i>mv</i><sub><i>x</i></sub>. Momentum is conserved, so the wall gains what the atom lost:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>The force on the wall is the momentum it gains per unit time, summed over all the atoms that strike it. Spread over the wall’s area, that is the pressure:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Faster atoms give each push more momentum <i>and</i> strike more often, so pressure rises with speed. More atoms in the box means more strikes, and more pressure too.</p>
      <p>Pressure is not only at the walls. A surface placed anywhere in the gas is struck from both sides, so the pressure exists throughout the gas.</p>
      <p><b>Example.</b> An argon atom (<i>m</i> = ${sci(M.M_AR)} kg) at ${f(M.V_KIN, 0)} m/s strikes a wall head-on. It gives the wall</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>The traced atom in the figure strikes the right-hand wall ${M.KIN_HITS} times each loop; the other atoms add their own pushes, shorter for the slower ones.</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: 'Atoms striking a wall',
  },
  {
    kicker: '16.2', title: 'Kinetic theory of temperature', sub: 'the average kinetic energy of the atoms',
    body: `
      <p class="lede">Temperature is a measure of how fast a gas’s atoms move. More exactly, the absolute temperature <i>T</i> is proportional to the average kinetic energy of the atoms:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K is Boltzmann’s constant, and <i>T</i> is in kelvin. <i>v</i><sub>rms</sub>, the <b>root-mean-square speed</b>, is the square root of the average of <i>v</i><sup>2</sup>: the speed an atom with the average kinetic energy would have.</p>
      <p><b>Example.</b> Argon at ${M.MB.T1} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>No atom keeps one speed for long: collisions trade energy between them all the time. At any instant the speeds are spread out in the <b>Maxwell–Boltzmann distribution</b>: a few atoms nearly still, most near the middle, a long tail of fast ones.</p>
      <p>Warm the gas and the whole curve shifts to higher speeds. Its peak moves right and drops, and it spreads wider. The area under it, the number of atoms, stays the same. At ${M.MB.hi} K, three times ${M.MB.T1} K, <i>v</i><sub>rms</sub> is √3 times as large: ${f(M.vrms(M.MB.hi), 0)} m/s.</p>
      <p>At one temperature every gas has the same <i>K</i><sub>avg</sub>, so lighter atoms move faster: helium’s <i>v</i><sub>rms</sub> is ${f(M.RMS_HE, 2)} times argon’s, since argon’s atoms are ten times as massive.</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: 'The spread of speeds',
  },
  {
    kicker: '16.3', title: 'The ideal gas law', sub: 'PV = nRT',
    body: `
      <p class="lede">An <b>ideal gas</b> is the simplest model of a gas, and real gases follow it closely unless they are very dense or nearly cold enough to condense. It assumes</p>
      <ul><li>the atoms move in random directions at a spread of speeds;</li><li>the atoms’ own volume is negligible next to the gas’s volume;</li><li>collisions, with each other and with the walls, are elastic;</li><li>the atoms exert forces on each other only while colliding.</li></ul>
      <p>For such a gas, pressure, volume and temperature are tied together by the <b>ideal gas law</b>:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> is the amount in moles and <i>R</i> = ${M.R} J/(mol·K); or <i>N</i> is the number of atoms and <i>k</i><sub>B</sub> is Boltzmann’s constant. (<i>N</i> = <i>nN</i><sub>A</sub>, and <i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>.) <i>P</i> in pascals, <i>V</i> in m³ and <i>T</i> in kelvin.</p>
      <p><b>Example.</b> ${f(M.LAW.n, 3)} mol of gas fills a rigid ${L(M.LAW.V)} box (${f(M.LAW.V / 1000, 4)} m³) at 0 °C = ${M.K0} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>Hold the volume fixed and warm the gas: the pressure rises in proportion to the absolute temperature, ${f(M.lawP(0) / 1000)} kPa at 0 °C and ${f(M.lawP(100) / 1000)} kPa at 100 °C. Plotted against <i>T</i> in °C the points lie on a straight line. Extend it to lower temperatures and it reaches zero pressure at −${M.K0} °C, and so does the line for any other amount of any gas. That temperature is <b>absolute zero</b>, 0 K, where the atoms’ kinetic energy would be zero.</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: 'Pressure against temperature',
  },
  {
    kicker: '16.4', title: 'Thermal energy transfer and equilibrium', sub: 'from hotter to colder, until the temperatures meet',
    body: `
      <p class="lede">When two objects at different temperatures are in thermal contact, energy passes from the hotter to the colder. Energy transferred that way, because of a temperature difference, is <b>heat</b>, <i>Q</i>.</p>
      <p>It can go three ways:</p>
      <ul><li><b>Conduction:</b> atoms in contact collide, and on average the faster ones give energy to the slower. Solids, at a touching surface.</li><li><b>Convection:</b> a warm fluid moves, carrying its energy with it, as warm air rises from a heater.</li><li><b>Radiation:</b> electromagnetic waves carry the energy, with no material needed in between. Sunlight warming the Earth.</li></ul>
      <p>Heat flows from hot to cold spontaneously, and never the other way on its own. The atoms trade energy in both directions all the time; but there are vastly more ways for the energy to be shared out evenly than for it to stay bunched in the hotter object, so evenly shared is overwhelmingly the most probable state.</p>
      <p>When the temperatures are equal the two objects are in <b>thermal equilibrium</b>. Energy still passes back and forth in collisions, but equally each way: there is no <i>net</i> transfer, and both temperatures stay put.</p>
      <p><b>Example.</b> Two blocks of the same metal and mass, at ${M.EQ.TA} °C and ${M.EQ.TB} °C, are pressed together. Each degree one loses, the other gains, so they meet halfway, at ${M.T_EQ} °C. The heat flows fastest at first, when the difference is largest, and slows as the temperatures close.</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: 'Two blocks reach one temperature',
  },
  {
    kicker: '16.5', title: 'The first law of thermodynamics', sub: 'ΔU = Q + W',
    body: `
      <p class="lede">The <b>internal energy</b> <i>U</i> of a system is the total kinetic and potential energy of its atoms and molecules. An ideal gas’s atoms exert no forces on each other between collisions, so it has no internal potential energy; for a monatomic ideal gas</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>There are two ways to change a gas’s internal energy: heat it, or do work on it. That is the <b>first law of thermodynamics</b>, the conservation of energy:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> is the energy transferred <i>into</i> the gas by heating (negative if it leaves). <i>W</i> is the work done <i>on</i> the gas. At constant (or average) pressure,</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>When the gas expands it pushes the piston out and does work on its surroundings, so the work done on it is negative. Compress it and <i>W</i> is positive.</p>
      <p><b>Example.</b> ${f(P.n, 3)} mol of gas under a weighted piston stays at ${f(P.P / 1000, 0)} kPa while it is heated from ${L(P.VA)} to ${L(P.VB)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>Of the ${f(M.Q_AB, 0)} J of heat, ${f(M.DU_AB, 0)} J stays in the gas as faster atoms (its temperature rises from ${f(M.T_A, 0)} K to ${f(M.T_B, 0)} K) and ${f(-M.W_AB, 0)} J leaves as work lifting the weight. Cool it back to A and every term changes sign.</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: 'Heat, work and internal energy',
  },
  {
    kicker: '16.6', title: 'Processes on a PV diagram', sub: 'the area under the path is the work',
    body: `
      <p class="lede">A gas’s state is a point on a graph of pressure against volume; a process is a path from one point to another. The size of the work is the area under the path:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>Moving right (expanding), the work done on the gas is negative; moving left (compressing), positive. Curves of constant temperature, <b>isotherms</b>, are hyperbolas, <i>PV</i> = constant; isotherms farther from the origin are hotter. Since <i>U</i> = (3/2)<i>PV</i> for a monatomic gas, ΔU can be read from the end points.</p>
      <p>Four processes from state A (${f(M.PV.PA, 0)} kPa, ${L(M.PV.VA)}):</p>
      <table class="data">
        <tr><th>process</th><th>held fixed</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: '<i>P</i>', isothermal: '<i>T</i>', adiabatic: '<i>Q</i> = 0', isochoric: '<i>V</i>' }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Isobaric</b> (constant pressure): a flat path; <i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³).</li>
      <li><b>Isovolumetric</b> (constant volume): a vertical path with no area, so <i>W</i> = 0 and Δ<i>U</i> = <i>Q</i>.</li>
      <li><b>Isothermal</b> (constant temperature): along an isotherm, so Δ<i>U</i> = 0 and <i>Q</i> = −<i>W</i>: every joule of work done comes in as heat.</li>
      <li><b>Adiabatic</b> (no heat, <i>Q</i> = 0): Δ<i>U</i> = <i>W</i>. Expanding, the gas does work out of its own internal energy and cools, so its path falls more steeply than the isotherm.</li></ul>
      <p>The same start and end states can be joined by different paths with different <i>W</i> and <i>Q</i>; Δ<i>U</i> depends only on the end states.</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: 'Four processes from one state',
  },
  {
    kicker: '16.7', title: 'Specific heat and thermal conductivity', sub: 'how much heat warms it, how fast heat gets through',
    body: `
      <p class="lede">The heat needed to change an object’s temperature is proportional to its mass and to the change in temperature:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><i>c</i>, the <b>specific heat</b>, is the energy to warm 1 kg by 1 K (or 1 °C). It is a property of the material, the same for any sample of it; here it is taken not to change with temperature.</p>
      <table class="data">
        <tr><th>material</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>Example.</b> ${f(M.HEAT.Q / 1000, 1)} kJ goes into ${f(M.HEAT.m, 3)} kg each of water and aluminum: water rises Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K, aluminum ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K. Water’s large specific heat is why it warms and cools slowly.</p>
      <p>Heat conducts through a slab or rod at a rate set by the material and the shape:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> is the cross-sectional area, <i>L</i> the length the heat travels, Δ<i>T</i> the temperature difference across it, and <i>k</i> the material’s <b>thermal conductivity</b>: copper ${M.K_TH.copper}, aluminum ${M.K_TH.aluminum}, glass ${f(M.K_TH.glass, 2)}, wood ${f(M.K_TH.wood, 2)} W/(m·K).</p>
      <p><b>Example.</b> A copper rod with <i>A</i> = ${sci(M.ROD.A, 1)} m² and <i>L</i> = ${f(M.ROD.L, 2)} m joins ${M.ROD.TH} °C to ${M.ROD.TC} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>The same rod in glass would pass only ${f(M.ROD_GLASS, 4)} W. Double the area and the rate doubles; double the length and it halves.</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: 'Equal heat, unequal rises; heat along a rod',
  },
  {
    kicker: '16.8', title: 'Entropy and the second law of thermodynamics', sub: 'energy spreads out, and stays spread',
    body: `
      <p class="lede">Lift the partition and the gas spreads into the empty half of the box. Nothing pushes it there: the atoms simply move, and there are far more ways for ${M.ENT.n} atoms to be spread through the whole box than gathered in one half. The chance of finding all ${M.ENT.n} back in the left half at once is (½)<sup>${M.ENT.n}</sup>, about ${sci(M.ALL_LEFT, 0)}.</p>
      <p><b>Entropy</b> measures how spread out a system’s energy is, over its atoms and over space. It is a state function: it depends only on the system’s state, not on how it got there. A system left to itself moves toward the state of greatest entropy, which is equilibrium.</p>
      <p>The <b>second law of thermodynamics</b>: the total entropy of an isolated system never decreases. In an irreversible process, such as the gas spreading, heat flowing from hot to cold, or friction, it increases. It stays constant only in an ideal reversible process.</p>
      <p>That is why heat flows from hot to cold on its own. The energy spread over both objects has more entropy than the energy bunched in the hot one.</p>
      <p>The entropy of a system that is <i>not</i> isolated can decrease, as long as the entropy of its surroundings increases at least as much. Water freezing in a freezer loses entropy; the freezer’s heat, released into the kitchen, raises the kitchen’s by more.</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: 'A gas spreads into a vacuum',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `Argon at ${M.KIN.T} K. Each atom moves in a straight line until it strikes a wall (or, in a real gas, another atom), and bounces off elastically.`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: 'One atom, traced. Between bounces its velocity (blue) is constant; at a wall the component across the wall reverses and the others are unchanged.', facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [['moving in x', M.going(g, l) > 0 ? 'toward the right wall' : 'toward the left wall'], ['hits on the right wall per loop', `${M.KIN_HITS}`]]; } },
  wall: { text: 'Each bounce reverses the atom’s momentum across the wall, so the wall gains 2mvₓ. The force is the momentum gained per second from all the bounces; the pressure is that force per unit area.', facts: () => [['push from one head-on bounce', `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `The speeds of argon’s atoms at ${M.MB.T1} K. The curve’s height is how many atoms have each speed; the area under it is the number of atoms.`, facts: () => [['most likely speed', `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: 'The same gas at a temperature that rises and falls. Hotter: the peak moves to higher speeds and drops, and the curve widens. The area, the number of atoms, is unchanged.', facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: 'The root-mean-square speed: the speed of an atom with the average kinetic energy. It goes as √T, so quadrupling the temperature doubles it.', facts: s => [['v_rms now', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['at 300 K', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `${M.LAW.n.toFixed(3)} mol of gas, ${f(M.LAW_N / 1e23, 2)} × 10²³ atoms, in a box that cannot change size. Warming it speeds its atoms up, and they strike the walls harder and more often.`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: 'The force of the gas on each wall, the same per square meter in every direction. At constant volume it is proportional to the absolute temperature.', facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `Pressure against temperature for ${M.LAW.n.toFixed(3)} mol in ${L(M.LAW.V)}, measured between 0 °C and 100 °C. A straight line.`, facts: () => [['at 0 °C', `${f(M.lawP(0) / 1000)} kPa`], ['at 100 °C', `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `Half as much gas in the same box: half the pressure at every temperature. A different slope, the same zero.`, facts: () => [['at 0 °C', `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ['at 100 °C', `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: 'Both lines, extended, reach zero pressure at the same temperature, −273 °C. Any gas does. That is absolute zero, 0 K, the zero of the kelvin scale.', facts: () => [['absolute zero', `−${M.K0} °C = 0 K`]] },
  blockA: { text: `The hotter block. Its atoms vibrate about fixed places, harder than block B’s; at the contact they pass energy to B’s atoms.`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: 'The colder block, the same metal and mass as A. It gains exactly the energy A loses.', facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: 'The net flow of energy, from hotter to colder. It is largest when the temperatures differ most and stops when they are equal: thermal equilibrium.', facts: s => [['A − B', `${f(M.tA(s.c) - M.tB(s.c))} °C`], ['net flow', M.tA(s.c) - M.tB(s.c) > 0.5 ? 'A → B' : 'none: equilibrium']] },
  tgraph: { text: 'Both temperatures against time. They close quickly at first, then more slowly, on the same final temperature.', facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `${P.n.toFixed(3)} mol of a monatomic ideal gas. Its internal energy is only its atoms’ kinetic energy, U = (3/2)nRT, so it rises and falls with the temperature.`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `A free piston under a weight. Whatever the gas does, the weight keeps its pressure at ${f(P.P / 1000, 0)} kPa: the process is isobaric.`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: 'Heat into the gas while it expands from A to B; heat out while it is compressed back.', facts: s => [['Q from A', J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: 'The first law, from state A: the heat in (Q) plus the work done on the gas (W) is the change in its internal energy (ΔU). Expanding, W is negative: the gas does work lifting the weight.', facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ['ΔU = Q + W', J(M.pistDU(v))]]; } },
  pvPath: { text: 'The gas’s state, on a graph of pressure against volume. At constant pressure it moves along a flat line, crossing to hotter isotherms as it expands.', facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: 'The area under the path: the size of the work, PΔV. Expanding, the work done on the gas is negative.', facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: 'Constant pressure. The gas expands and warms: heat in is the rise in U plus the work the gas does.', facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: 'Constant temperature, along an isotherm PV = constant. U is unchanged, so the heat in equals the work the gas does.', facts: () => [['W', J(PR.isothermal.W)], ['ΔU', '0 J'], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: 'No heat in or out. The gas does its work out of its own internal energy, so it cools: the path falls below the isotherm.', facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', '0 J']] },
  isochoric: { text: 'Constant volume: a vertical path, no area, no work. Every joule of heat goes into or out of U.', facts: () => [['W', '0 J'], ['ΔU = Q', J(PR.isochoric.dU)]] },
  pvNow: { text: 'The process being run now, and the area under its path: the size of the work. It runs out from A and then back along the same path, the reverse process, where every sign changes.', facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ['W so far', J(M.pvWork(p, u))], ['W in all', J(p.W)]]; } },
  water: { text: `${M.HEAT.m.toFixed(3)} kg of water. Its specific heat is large, so the same heat warms it the least.`, facts: s => [['Q in', `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `${M.HEAT.m.toFixed(3)} kg of aluminum. The same heat as the water warms it ${f(M.C_SP.water / M.C_SP.aluminum, 2)} times as much.`, facts: s => [['Q in', `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `A reservoir kept at ${M.ROD.TH} °C: it supplies heat without cooling.`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `A reservoir kept at ${M.ROD.TC} °C: it takes in heat without warming.`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: 'Heat conducts along the rod, atom to atom, from the hot end to the cold. In steady state the same energy passes every cross-section each second.', facts: () => [['Q/Δt = kAΔT/L', `${f(M.ROD_RATE)} W`], ['k (copper)', `${M.ROD.k} W/(m·K)`], ['in glass instead', `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: 'The temperature along the rod falls in a straight line from hot to cold. The steeper it falls (larger ΔT, shorter L), the faster heat flows.', facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `${M.ENT.n} atoms. Once the partition is gone, nothing stops them crossing; they spread through the whole box and stay spread.`, facts: s => [['in the left half', `${M.entLeft(s.c)}`], ['in the right half', `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: 'Lifting it does no work on the gas and adds no heat. The spreading happens on its own: an irreversible process.', facts: () => [] },
  sbar: { text: 'The gas’s entropy rises as it spreads and stays at its maximum, equilibrium. The box is isolated, so it can never fall back.', facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ['chance all are back on the left', `${sci(M.ALL_LEFT, 0)}`]] },
};
