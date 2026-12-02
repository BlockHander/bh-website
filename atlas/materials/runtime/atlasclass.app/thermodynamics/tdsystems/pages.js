// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Systems and properties', sub: 'what thermodynamics keeps track of',
    body: `
      <p class="lede">Thermodynamics is the science of energy: how it is stored, how it moves as heat and as work, and why some of those moves happen on their own while others never do. It runs power plants, jet engines, refrigerators and the cooling of every computer chip.</p>
      <p>In the cylinder, a fixed amount of gas is heated from below. Its molecules speed up, it expands and lifts the weighted piston: heat went in across the bottom, and work came out across the top. Cool it, and both arrows turn around.</p>
      <p>Every problem in thermodynamics starts the same way: pick the <b>system</b>, the part of the world you will keep accounts for, and draw its boundary. Then ask what crosses that boundary (heat, work, mass) and what state the system is in before and after. This chapter sets up that bookkeeping: systems, properties and states, pressure, temperature, and processes.</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: 'Heat in, work out',
  },
  {
    kicker: '1.1', title: 'Systems and control volumes', sub: 'closed, open and isolated',
    body: `
      <p class="lede">A <b>system</b> is whatever quantity of matter or region of space we choose to study. Everything outside it is the <b>surroundings</b>, and the surface between them is the <b>boundary</b>. The boundary can be real or imaginary, fixed or moving.</p>
      <ul><li><b>Closed system</b> (a control mass): a fixed amount of mass. No mass crosses the boundary, but energy can, as heat or work. The gas under the piston is one; its boundary moves as the piston rises.</li>
      <li><b>Open system</b> (a <b>control volume</b>): a region of space, usually around a device, that mass flows through. Its boundary is the <b>control surface</b>. Nozzles, turbines, compressors, pumps and heat exchangers are all analyzed this way.</li>
      <li><b>Isolated system</b>: neither mass nor energy crosses its boundary. A sealed, perfectly insulated flask comes close. The universe as a whole is one.</li></ul>
      <p>Choosing the system is a decision, not a fact about the device. The same car engine can be studied as a control volume (air and fuel in, exhaust out) or, for one stroke, as the closed mass of gas trapped in one cylinder. Pick whichever makes the crossings easiest to count.</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: 'Closed, open and isolated',
  },
  {
    kicker: '1.2', title: 'Properties, state and equilibrium', sub: 'intensive and extensive',
    body: `
      <p class="lede">A <b>property</b> is any measurable characteristic of a system: pressure <i>P</i>, temperature <i>T</i>, volume <i>V</i>, mass <i>m</i>, energy <i>E</i>. Cut a system in half and ask which properties change.</p>
      <ul><li><b>Intensive</b> properties don’t depend on size: <i>T</i>, <i>P</i>, density ρ. Each half has the same values as the whole.</li><li><b>Extensive</b> properties scale with size: <i>m</i>, <i>V</i>, <i>E</i>. Each half has half.</li></ul>
      <p>An extensive property divided by the mass is a <b>specific</b> property, which is intensive: specific volume <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ, specific energy <i>e</i> = <i>E</i>/<i>m</i>. Lowercase letters are per unit mass.</p>
      <p><b>Example.</b> A rigid box holds ${f(M.BLK.V, 3)} m³ of air at ${M.BLK.P} kPa and ${M.BLK.T} K. Air behaves as an ideal gas here (Chapter 2), with <i>R</i> = ${M.AIR.R} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>Slide a partition in and pull the halves apart: each holds ${f(M.BLK_M / 2, 3)} kg in ${f(M.BLK.V / 2, 3)} m³, still at ${M.BLK.P} kPa, ${M.BLK.T} K and ${f(M.BLK_RHO, 3)} kg/m³.</p>
      <p>The <b>state</b> of a system is the set of its property values. A system is in <b>equilibrium</b> when nothing changes within it on its own: no unbalanced forces (mechanical), no temperature differences (thermal), no net reactions or phase changes. Properties are only defined for equilibrium states. The <b>state postulate</b> says how many it takes to pin one down: for a <b>simple compressible system</b> (one where only compression work matters, which covers most fluids), two independent intensive properties fix the state. Every other property follows from them.</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: 'Half a system',
  },
  {
    kicker: '1.3', title: 'Pressure', sub: 'absolute, gage and vacuum',
    body: `
      <p class="lede"><b>Pressure</b> is the normal force a fluid exerts per unit area, <i>P</i> = <i>F</i>/<i>A</i>. Its SI unit is the pascal, 1 Pa = 1 N/m²; engineers mostly work in kilopascals and megapascals. Standard atmospheric pressure is 101.325 kPa = 1 atm.</p>
      <p>Most gauges read the difference between a pressure and the atmosphere around them:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>Thermodynamic relations always use <b>absolute</b> pressure. A tire at “220 kPa” is at about 320 kPa absolute; a steam condenser at ${M.VAC.abs} kPa absolute is under a vacuum of ${f(M.PATM - M.VAC.abs, 1)} kPa when the air outside is at ${M.PATM} kPa.</p>
      <p>In a fluid at rest, pressure grows with depth because each layer holds up the weight of the fluid above it:</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p>That is how a <b>manometer</b> works. One leg of a U-tube is connected to the tank and the other is open to the air. The liquid settles where the extra pressure of the tank is balanced by a taller column on the open side.</p>
      <p><b>Example.</b> The mercury (ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³) stands <i>h</i> = ${f(M.MANO.h, 2)} m higher in the open leg, and the atmosphere is at ${M.PATM} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: 'A manometer on a tank',
  },
  {
    kicker: '1.4', title: 'Temperature and the zeroth law', sub: 'what thermometers agree on',
    body: `
      <p class="lede">Put a hot block against a cold one and heat flows until their temperatures are equal: they reach <b>thermal equilibrium</b>. The <b>zeroth law of thermodynamics</b> says that if two bodies are each in thermal equilibrium with a third, they are in thermal equilibrium with each other.</p>
      <p>It sounds obvious, but it is what makes thermometers possible. The thermometer is the third body: if it reads the same in A and in B, then A and B would exchange no heat if they touched.</p>
      <p>Temperature scales are built on reproducible states, like water freezing and boiling at 1 atm. Two of the four scales start at <b>absolute zero</b>, the lowest temperature possible; those are the ones thermodynamic equations use.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>A kelvin and a degree Celsius are the same size, so a temperature <i>difference</i> is the same in both: Δ<i>T</i>(K) = Δ<i>T</i>(°C). Likewise Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K).</p>
      <p><b>Example.</b> Room temperature, ${M.SCALE.ex} °C, is ${f(M.toK(M.SCALE.ex), 2)} K, ${f(M.toF(M.SCALE.ex), 0)} °F and ${f(M.toR(M.SCALE.ex), 2)} R. Doubling “25 °C” to 50 °C does not double anything physical: on the absolute scale it goes from ${f(M.toK(25), 2)} K to ${f(M.toK(50), 2)} K, up ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}%.</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: 'One temperature, four scales',
  },
  {
    kicker: '1.5', title: 'Processes and cycles', sub: 'paths between states',
    body: `
      <p class="lede">Any change from one equilibrium state to another is a <b>process</b>, and the series of states it passes through is its <b>path</b>. A <b>cycle</b> is a series of processes that returns the system to its initial state.</p>
      <p>A path can only be drawn if every state along it is an equilibrium state. A process slow enough for that is <b>quasi-equilibrium</b> (or quasi-static). Real processes are faster, but many come close: in a car engine the piston moves slowly compared with the speed of sound in the gas, so the pressure stays nearly uniform.</p>
      <p>Processes that hold one property fixed get a name with the prefix <i>iso</i>:</p>
      <ul><li><b>isothermal</b>: constant <i>T</i>;</li><li><b>isobaric</b>: constant <i>P</i>;</li><li><b>isochoric</b> (isometric): constant <i>v</i>;</li><li><b>isentropic</b>: constant entropy (Chapter 6).</li></ul>
      <p>The figure runs a cycle of four processes on a <i>P</i>–<i>v</i> diagram. Air is compressed from 1 to 2, heated at constant volume from 2 to 3, expanded from 3 to 4, and cooled at constant volume back to 1, the idealized cycle of a gasoline engine (Chapter 7). At state 1 it is at ${M.CYC.P1} kPa and ${f(M.CYC.v1, 2)} m³/kg, so <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K; at state 3, ${M.CYC.P3} kPa and ${f(M.CYC.v2, 2)} m³/kg, <i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K.</p>
      <p>Each time around, every property returns to its starting value. Heat and work do not: they depend on the path taken, which is why they are not properties. The area enclosed by the loop is the net work the cycle delivers (Chapter 3).</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: 'A cycle on a P–v diagram',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: 'A fixed mass of gas. Heat can enter or leave across its boundary, and work can cross as the piston moves, but no gas gets in or out.', facts: s => [['gas volume', `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? 'heated, expanding' : 'cooled, contracting']] },
  piston: { text: 'The piston and weight are part of the surroundings. The weight keeps the pressure on the gas constant while the piston moves.', facts: () => [['part of', 'the surroundings']] },
  boundary: { text: 'The surface between the system and its surroundings. Here it is real (the cylinder walls and piston face) and moves as the piston moves.', facts: () => [['mass crossing', 'none: a closed system']] },
  heatIn: { text: 'Heat: energy that crosses the boundary because of a temperature difference. In while the burner is hotter than the gas, out while it is colder.', facts: s => [['direction', M.sysRate(s.c) > 0 ? 'into the gas' : 'out of the gas']] },
  workOut: { text: 'Work: energy that crosses as a force acting through a distance. The expanding gas pushes the piston up, so work leaves the system.', facts: s => [['direction', M.sysRate(s.c) > 0 ? 'done by the gas' : 'done on the gas']] },
  open: { text: 'A nozzle: fluid flows in, speeds up as the passage narrows, and flows out. Mass crosses the control surface continuously, carrying energy with it.', facts: () => [['analyzed as', 'a control volume'], ['mass crosses', 'yes']] },
  surface: { text: 'A control surface is drawn wherever it is convenient, usually just around the device. It can cut through the fluid where the fluid enters and leaves.', facts: () => [['boundary', 'fixed in space']] },
  isolated: { text: 'Sealed and insulated, with rigid walls: no mass, no heat and no work can cross. Its total energy cannot change.', facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: 'Half the system. Its extensive properties are half the whole’s; its intensive ones are unchanged.', facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: 'The other half: the same as the first. Specific volume v = V/m is the same in both, and in the whole.', facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: 'The partition only divides the system; the state of the air on each side is unchanged. That is the test for intensive properties.', facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: 'A rigid tank of gas whose absolute pressure rises and falls. Its pressure is the same everywhere inside, including at the mouth of the line to the manometer.', facts: s => [['P (absolute)', `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: 'A U-tube of mercury. The tank pushes on one side and the atmosphere on the other; the difference in level h measures the difference in pressure, ρgh.', facts: s => { const P = M.manoP(s.c); return [['h', `${f(M.manoH(P) * 100, 1)} cm of mercury`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: 'Absolute pressure is measured from a perfect vacuum; gage pressure from the atmosphere. The equations of thermodynamics need the absolute value.', facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: 'The kelvin scale: absolute, with 0 K at absolute zero and the same size steps as Celsius.', facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: 'The Celsius scale: 0 °C at the ice point, 100 °C at the steam point (at 1 atm).', facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: 'The Fahrenheit scale: 32 °F and 212 °F at the same two points, 180 steps apart.', facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: 'The Rankine scale: absolute, with Fahrenheit-sized steps. Used with English units.', facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: 'The ice point and steam point of water at 1 atm, read on each scale. Every thermometer at the same level reads the same temperature, in its own units.', facts: () => [['ice point', '273.15 K = 0 °C = 32 °F = 491.67 R'], ['steam point', '373.15 K = 100 °C = 212 °F = 671.67 R']] },
  cycle: { text: 'Four quasi-equilibrium processes that bring the air back to state 1. Every property returns to its first value at the end of each lap.', facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: 'The air’s state, moving along the path. Two independent properties (here P and v) fix it; the temperature follows from Pv = RT.', facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: 'The area enclosed by the cycle. Going around clockwise, the gas does more work expanding than is done on it compressing: the difference is the cycle’s net work.', facts: () => [['sense', 'clockwise: net work out']] },
};
