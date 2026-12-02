// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Control volumes', sub: 'the conservation laws for flowing fluid',
    body: `
      <p class="lede">Newton’s laws are written for a <b>system</b>: a fixed lump of matter. But water doesn’t stay put. A pump, a nozzle or a jet engine has fluid pouring in and out, and what an engineer wants is the force on the hardware or the power it takes.</p>
      <p>So draw a <b>control volume</b>: a region fixed in space, with the hardware inside it. The water inside changes from moment to moment. The <b>Reynolds transport theorem</b> converts a law for the system into one for the control volume. For any amount <i>B</i> the fluid carries, with <i>b</i> = <i>B</i> per unit mass,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>The change for the system equals the change stored inside the box plus the net amount carried out through its surface. In the figure the red water, the system, starts exactly filling the box; a moment later part of it has left through the right face, and new water has come in through the left.</p>
      <p>With <i>B</i> as mass, momentum and energy, this gives the three equations of the chapter.</p>`,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: 'A system and a control volume',
  },
  {
    kicker: '5.1', title: 'Conservation of mass', sub: 'what comes in, stays, or leaves',
    body: `
      <p class="lede">With <i>B</i> = mass, <i>dm</i><sub>sys</sub>/<i>dt</i> = 0, and the theorem says the mass stored in a control volume changes only by what crosses its surface:</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>Chapter 4’s nozzle was the steady case: nothing stored, so in = out. A tank filling is the unsteady case. Its control volume is the tank, with ${f(T.Qin * 1000, 0)} L/s coming in and ${f(T.Qout * 1000, 0)} L/s going out, on a floor of ${T.A} m²:</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>\n      <div class=\"eq\">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>In ${T.T} s the level climbs ${f(M.dhdt() * T.T, 2)} m, from ${f(T.h0, 1)} to ${f(M.tankH(1), 1)} m. Swap the numbers and the tank empties; make them equal and the level holds, however much flows through.</p>`,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: 'A tank filling',
  },
  {
    kicker: '5.2', title: 'The momentum equation', sub: 'force from a change in momentum flow',
    body: `
      <p class="lede">With <i>B</i> = momentum, Newton’s second law becomes: the forces on what’s inside a control volume equal the rate at which momentum leaves it, minus the rate it comes in (plus any change stored, zero in steady flow):</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>The forces include pressure on the surface and the push of any solid the surface cuts. It is a vector equation; work it one direction at a time.</p>
      <p>A ${f(J.D * 100, 0)} cm jet at ${J.V} m/s carries ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s. It hits a flat plate square on and spreads out sideways, leaving with no <i>x</i>-velocity at all. The free jet is at atmospheric pressure everywhere, so the only <i>x</i>-force on the water is the plate’s:</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>The force goes as <i>V</i>²: as the figure’s jet speeds up from 6 to 12 m/s, the force grows from ${f(M.plateF(6), 0)} to ${f(M.plateF(12), 0)} N.</p>`,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: 'A jet on a flat plate',
  },
  {
    kicker: '5.3', title: 'Turning a jet', sub: 'vanes and blades',
    body: `
      <p class="lede">A smooth curved vane turns the jet without slowing it (friction aside, Bernoulli at atmospheric pressure keeps the speed). It changes only the direction, and that takes a force.</p>
      <p>The jet comes in along <i>x</i> and leaves at angle θ. The momentum equation in each direction gives the force on the vane:</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>Turning the jet straight back (θ = 180°) doubles the flat plate’s force: the momentum is not just stopped but reversed. This is the idea behind every turbine blade, and behind a Pelton wheel’s split buckets.</p>`,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: 'A jet turned by a vane',
  },
  {
    kicker: '5.4', title: 'A moving vane', sub: 'power from a jet',
    body: `
      <p class="lede">To take power from a jet, the vane has to move: a force on something standing still does no work. Put the vane on a cart running away from the jet at <i>U</i>, and work in the cart’s frame, where the flow is steady.</p>
      <p>Relative to the cart, the water arrives at <i>V</i> − <i>U</i>, and less of it catches the vane each second: ρ<i>A</i>(<i>V</i> − <i>U</i>). So</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p>At <i>U</i> = 0 there is force but no power; at <i>U</i> = <i>V</i> the jet never catches up. In between, <i>dP</i>/<i>dU</i> = 0 gives the best speed, <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s: ${f(M.movF(M.MOV_U), 0)} N and ${f(M.movP(M.MOV_U), 0)} W, ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}% of the jet’s ${f(M.jetPower(), 0)} W.</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: 'U (m/s)', ylabel: 'power (W)', label: 'Power against the vane speed: a single vane peaks at a third of the jet speed, a wheel of buckets at half', h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, 'one vane'] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, 'a wheel'] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p>A <b>Pelton wheel</b> does better: one bucket after another meets the jet, so all of it is caught, ṁ = ρ<i>AV</i>. Its best speed is <i>V</i>/2, where the water leaves the bucket at rest and all ${f(M.jetPower(), 0)} W is taken (friction aside).</p>`,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: 'A vane on a cart',
  },
  {
    kicker: '5.5', title: 'Forces on pipes and nozzles', sub: 'pressure counts too',
    body: `
      <p class="lede">A nozzle on the end of a pipe speeds the water up, so the water must be pushed forward. Draw the control volume around the water inside the nozzle and add up the <i>x</i>-forces: the pressure <i>p</i><sub>1</sub> on the inlet face, the nozzle’s push <i>F<sub>x</sub></i>, and atmospheric pressure (zero gauge) at the exit.</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>Using Chapter 4’s nozzle (${f(N.D1 * 100, 0)} to ${f(N.D2 * 100, 0)} cm, ${f(N.V1, 0)} to ${f(M.nozV2(), 0)} m/s), Bernoulli to the free jet gives <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa. The momentum change is ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N and the pressure force <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N, so</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>The sign is the surprise: the nozzle pushes the water <i>backward</i>. The pressure behind the water is more than it takes to speed it up. In return, the water pushes the nozzle ${f(M.nozBolts(), 0)} N downstream, and the flange bolts must hold that in tension. Fire hoses kick for the same reason.</p>`,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: 'A nozzle bolted to a pipe',
  },
  {
    kicker: '5.6', title: 'The energy equation', sub: 'pumps and head losses',
    body: `
      <p class="lede">With <i>B</i> = energy, the first law of thermodynamics for steady flow between an inlet 1 and an outlet 2, written in heads, is Bernoulli plus two new terms:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> is the head a pump adds, <i>h<sub>T</sub></i> the head a turbine takes, and <i>h<sub>L</sub></i> the head lost to friction, turned to heat. Chapter 6 computes <i>h<sub>L</sub></i>.</p>
      <p>Pump ${f(P.Q * 1000, 0)} L/s between two reservoirs ${P.dz} m apart, losing ${P.hL} m to friction. From surface to surface, <i>p</i> = 0 and <i>V</i> ≈ 0, so</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>\n      <div class=\"eq\">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>That is the power the water receives. At ${f(P.eta * 100, 0)}% efficiency the motor must supply ${kW(M.pumpShaft(), 1)}. The EGL shows the bookkeeping: flat in the reservoir, a jump of <i>h<sub>p</sub></i> at the pump, then a slope down as friction takes ${P.hL} m.</p>`,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: 'A pump lifting water uphill',
  },
  {
    kicker: '5.7', title: 'Turbines', sub: 'taking power from falling water',
    body: `
      <p class="lede">A turbine runs the energy equation the other way: the water gives up head, and the turbine turns it into shaft work.</p>
      <p>Water falls ${TU.dz} m from a reservoir to the river below a dam, ${f(TU.Q, 0)} m³/s of it, losing ${TU.hL} m to friction in the penstock. Surface to surface,</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [['if nothing were lost: γQ Δz', kW(M.turbIdeal(), 0)], ['to the turbine: γQ h_T', kW(M.turbPower(), 0)], [`to the shaft (η = ${TU.eta})`, kW(M.turbShaft(), 0)]])}
      <p>Power is γ<i>Q</i> times head, so a hydro plant wants either a great deal of water or a great height: a run-of-river plant on a big river, or a mountain plant with a long drop. A turbine’s efficiency, over 90% in large plants, is among the highest of any machine.</p>`,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: 'A turbine below a dam',
  },
];

export const PLATES = {
  cv: { text: 'The control volume: a box fixed in space. Water flows in through its left face and out through its right. Its contents change; it doesn’t.', facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ['inflow = outflow', 'steady flow']] },
  system: { text: 'The system: the water that filled the box at one instant, followed as it moves on. Newton’s laws apply to it.', facts: s => [['moved on', `${f(M.rttShift(ph('rtt', s)), 2)} m`], ['still in the box', `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: 'The control volume is the whole tank. The mass inside grows at ρ(Q_in − Q_out).', facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: 'The two places water crosses the tank’s surface. Only their difference matters to the level.', facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s in`]] },
  jetp: { text: 'A free jet: atmospheric pressure inside it, so no pressure force acts on it along x. It carries momentum at ṁV.', facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ['ṁ = ρAV', `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: 'The plate stops the jet’s x-momentum. The force it feels is the momentum flow it removes, ρAV².', facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ['at 10 m/s', `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: 'The jet into the vane, and out of it: the same speed, a new direction.', facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: 'The force on the vane: along the jet, ṁV(1 − cos θ); across it, ṁV sin θ, toward the side the jet came from.', facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: 'The fixed nozzle. The water catches the cart at V − U relative to it, and leaves the vane at V − U backward, relative to the cart.', facts: () => [['V', `${J.V} m/s`], ['V − U', `${f(J.V - M.MOV_U, 2)} m/s`], ['leaves, from the ground', `${f(J.V - 2 * M.MOV_U, 2)} m/s backward`]] },
  cart: { text: 'The vane turns the water 180° and is pushed along by F = ρA(V − U)²(1 − cos θ). At U = V/3 the power FU is greatest.', facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ['P = FU', `${f(M.movP(M.MOV_U), 0)} W`], ['jet’s power', `${f(M.jetPower(), 0)} W`]] },
  noz: { text: 'The control volume holds the water in the nozzle. Pressure pushes it in at the inlet; it leaves faster through the exit.', facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ['ṁ(V₂ − V₁)', `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: 'The water pushes the nozzle downstream; six bolts hold it on, in tension.', facts: () => [['force on the nozzle', `${f(M.nozBolts(), 1)} N`], ['per bolt', `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: 'Both surfaces are at atmospheric pressure and nearly at rest, so their heads are just their heights.', facts: () => [['Δz', `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: 'The impeller spins and flings the water outward, raising its pressure: h_p meters of head.', facts: () => [['h_p', `${M.pumpHead()} m`], ['to the water', kW(M.pumpPower(), 2)], [`shaft (η = ${P.eta})`, kW(M.pumpShaft(), 2)]] },
  pline: { text: 'The EGL: flat in the lower reservoir, up h_p at the pump, down h_L along the pipe to the upper reservoir’s surface.', facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ['Δz', `${P.dz} m`]] },
  dam: { text: `The reservoir surface and the tailwater are ${TU.dz} m apart, both at atmospheric pressure.`, facts: () => [['Δz', `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: 'The runner turns as the water passes it, driving the generator above. The water leaves with h_T less head.', facts: () => [['h_T', `${M.turbHead()} m`], ['to the turbine', kW(M.turbPower(), 0)], [`to the shaft (η = ${TU.eta})`, kW(M.turbShaft(), 0)]] },
  tline: { text: 'The EGL slopes down by h_L in the penstock, then drops by h_T at the turbine, to the tailwater.', facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};
