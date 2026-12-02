// Chapter 4, page by page: machines and surges in water systems (hydropower, turbines, pumps, cavitation at the
// inlet, water hammer). Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const PL = M.PLANT, PE = M.PELTON, OP = M.OP, NP = M.NPSH, HM = M.HAMMER;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Pumps, turbines and surges', sub: 'machines that trade head',
    body: `
      <p class="lede">Water systems run on <b>head</b>: energy per unit weight, measured in meters of water. A turbine takes head out of the flow and turns it into shaft work; a pump puts head in. Both obey the energy equation from Fluids, with a machine term added.</p>
      <p>The figure is a hydropower plant: a reservoir ${PL.H} m above the tailwater, a penstock carrying ${f(PL.Q, 0)} m³/s down to a turbine and its generator.</p>
      <p>This chapter sizes that plant, picks the right turbine for a head, finds where a pump will run on its pipe system, keeps its inlet from boiling, and shows why slamming a valve shut can burst a pipe.</p>`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: 'A reservoir, a penstock and a turbine',
  },
  {
    kicker: '4.1', title: 'Hydropower', sub: 'P = ηρgQH',
    body: `
      <p class="lede">Each second a mass ρ<i>Q</i> of water drops through the head <i>H</i>, giving up ρ<i>gQH</i> of potential energy. The turbine and generator turn a fraction η of it into electricity:</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p>With <i>H</i> = ${PL.H} m, <i>Q</i> = ${f(PL.Q, 0)} m³/s and η = ${PL.eta}: the water offers ${f(PL.Pin / 1e6, 2)} MW and the plant delivers ${f(PL.P / 1e6, 2)} MW. Running all year, that is about ${f(PL.year / 1000, 1)} GWh.</p>
      <p>Head and flow trade off: the same power comes from ${f(PL.Q / 2, 0)} m³/s through ${PL.H * 2} m, or ${PL.Q * 10} m³/s through ${PL.H / 10} m. Large modern turbines reach efficiencies above 90%.</p>
      <p>Strictly <i>H</i> is the <b>net head</b>: the gross drop less the friction losses in the penstock (Fluids’ Darcy–Weisbach), which a designer keeps to a few percent.</p>`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: 'The head the turbine works with',
  },
  {
    kicker: '4.2', title: 'Turbines and head', sub: 'Pelton, Francis, Kaplan',
    body: `
      <p class="lede">High heads make fast jets and little flow; low heads make slow, enormous flows. Each calls for a different runner:</p>
      <table class="data"><tr><th></th><th>suits</th><th>how</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p>A <b>Pelton wheel</b> turns head into a free jet. Under ${PE.H} m the jet leaves at ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s. Each bucket turns the jet nearly back on itself; the force on it is proportional to <i>v</i> − <i>u</i>, and the power to <i>u</i>(<i>v</i> − <i>u</i>), which is largest when the buckets move at half the jet’s speed:</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>Then the water leaves the bucket with almost no speed: all its energy stayed behind. On a ${PE.R} m radius that is ${f(PE.rpm, 0)} rpm.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: 'bucket speed u / jet speed v', ylabel: 'power, u(v − u) / v²', label: 'Power to the buckets against bucket speed: a parabola with its peak at half the jet speed', h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, 'u = v/2', 6, -6]] })}</div>
      <p class="hintline">The wheel is shown turning very slowly.</p>`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: 'A jet driving a Pelton wheel',
  },
  {
    kicker: '4.3', title: 'Pump and system', sub: 'where the curves cross',
    body: `
      <p class="lede">A centrifugal pump gives less head the more it delivers: its <b>pump curve</b> falls from the shut-off head. The pipe system needs more head the more it carries: the static lift plus friction and fitting losses, which grow as <i>Q</i>²:</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>The pump runs where the two meet, the <b>operating point</b>: <i>Q</i> = ${f(OP.Q, 3)} m³/s at <i>H</i> = ${f(OP.H, 1)} m. Nothing else is possible: at any other flow the pump would give more or less head than the pipes take, and the flow would change until they agreed.</p>
      <p>Partly closing a valve adds loss, steepens the system curve, and slides the point up and to the left: less flow, more head. That is how flow is throttled, and why it wastes energy.</p>
      <p class="hintline">The valve closes a little and opens again.</p>`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: 'A pump curve, a system curve and where they cross',
  },
  {
    kicker: '4.4', title: 'Cavitation at the inlet', sub: 'net positive suction head',
    body: `
      <p class="lede">A pump that sucks water up from below lowers the pressure at its own inlet. If it falls to the vapor pressure, the water boils there and the pump cavitates, losing head and eating its impeller (Chapter 3). The head available above vapor pressure at the inlet is the <b>NPSH</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>The atmosphere supplies ${f(NP.atm)} m of water; vapor pressure at 20 °C takes ${f(NP.vap, 3)} m. With the pump ${NP.lift} m above the sump and ${NP.loss} m of suction loss, NPSH<sub>A</sub> = ${f(NP.avail)} m. The maker says this pump needs NPSH<sub>R</sub> = ${f(NP.req, 1)} m, so it is safe, but only up to a lift of ${f(NP.maxLift)} m.</p>
      <p>No suction pump, however strong, can lift cold water more than about ${f(NP.atm - NP.vap, 0)} m: the atmosphere is doing the pushing. Deep wells put the pump at the bottom.</p>`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: 'A suction lift and its head budget',
  },
  {
    kicker: '4.5', title: 'Water hammer', sub: 'stopping a column of water',
    body: `
      <p class="lede">Shut a valve instantly at the end of a long pipe and the water against it stops dead. The stop cannot reach the rest of the pipe at once: it travels upstream as a pressure wave at the speed of sound in the pipe, <i>a</i>, raising the pressure by the <b>Joukowsky</b> jump:</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>For water at ${HM.V} m/s in a steel main where <i>a</i> ≈ ${HM.a} m/s (less than the ${HM.aWater} m/s of water alone, because the pipe wall stretches), Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa, about ${f(HM.atm, 0)} atmospheres, or ${f(HM.dH, 0)} m of head.</p>
      <p>The wave reaches the reservoir after <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s, reflects as a drop, and comes back: the pressure rings with period 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s until friction damps it. Closing slower than 2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s lets the relief wave return before the valve is shut, and the surge is smaller; that is why big valves close slowly, and why systems have surge tanks.</p>
      <p class="hintline">Shown ${HM.slow}× slower, without friction.</p>`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: 'A pressure surge running up a main',
  },
];

export const PLATES = {
  plant: { text: `Water falls from the reservoir through the penstock to the turbine, then out to the tailwater. The generator sits on the turbine’s shaft.`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `The head is the drop from one free surface to the other. Every meter of it is worth ρg = ${f(PL.rho * M.G, 0)} J per cubic meter of water.`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ['× η', `${f(PL.P / 1e6, 2)} MW`], ['a year at full output', `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `The buckets are split in two by a ridge that splits the jet and turns each half back.`,
    facts: () => [['buckets', PE.buckets], ['bucket speed u', `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `The nozzle turns the whole head into speed (ignoring its small loss).`,
    facts: () => [['H', `${PE.H} m`], ['v = √(2gH)', `${f(PE.v, 2)} m/s`], ['½v² = gH', `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `This pump’s curve: the head it gives at each flow.`,
    facts: () => [['shut-off head', `${M.PUMP.H0} m`], ['at 0.05 m³/s', `${f(M.pumpH(0.05), 1)} m`], ['at 0.10 m³/s', `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `The head the pipes need: the lift to the top tank, plus losses that grow as Q².`,
    facts: () => [['static lift', `${M.SYS.z} m`], ['k (valve open)', M.SYS.k], ['at 0.10 m³/s', `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `Where pump and system agree. Throttling moves it up the pump curve.`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ['with k = 3000', `${f(M.operating(3000).Q, 3)} m³/s at ${f(M.operating(3000).H, 1)} m`]] },
  suction: { text: `The pump sits above the sump; the atmosphere pushes water up the suction pipe to it.`,
    facts: () => [['lift (lesson)', `${NP.lift} m`], ['suction loss', `${NP.loss} m`]] },
  margin: { text: `The blue bar is the NPSH available; the red line is what the pump needs. Raise the pump and the bar shrinks until it cavitates.`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ['NPSH_A at 4 m', `${f(NP.avail, 2)} m`], ['highest safe lift', `${f(NP.maxLift, 2)} m`]] },
  main: { text: `A long steel main from a reservoir to a valve. Before the valve shuts the water flows at ${HM.V} m/s.`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `The red line is the change in head along the pipe. Behind each front the water has stopped (or reversed); the front carries the news at a.`,
    facts: () => [['ΔH = aV/g', `${f(HM.dH, 1)} m`], ['Δp = ρaV', `${f(HM.dp / 1e6, 3)} MPa`], ['period 4L/a', `${f(HM.period, 1)} s`]] },
};
