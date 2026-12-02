// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Control volumes', sub: 'mass and energy through devices',
    body: `
      <p class="lede">Most engineering devices have fluid flowing through them: turbines, compressors, pumps, nozzles, valves, heat exchangers. Following one fixed lump of fluid through them is awkward. Instead, draw a <b>control volume</b> around the device and count what crosses its surface.</p>
      <p>Steam enters the turbine at ${T.P1 / 1000} MPa and ${T.T1} °C, ${T.m} kilograms every second. It expands through rows of blades, pushing them around, and leaves at ${T.P2} kPa as a wet mixture. Every kilogram carries ${f(M.H1, 1)} kJ of enthalpy in and ${f(M.H2, 1)} kJ out; the ${f(M.W_T, 1)} kJ difference leaves through the shaft as work. At ${T.m} kg/s that is ${f(M.POWER, 2)} MW.</p>
      <p>This chapter extends the two conservation laws, mass and energy, to open systems. With them, each common device reduces to a line or two of algebra and a property table.</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: 'A steam turbine',
  },
  {
    kicker: '4.1', title: 'Conservation of mass', sub: 'what goes in comes out',
    body: `
      <p class="lede">Mass can’t be created or destroyed, so for a control volume the mass inside changes only by what flows in and out:</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p>The <b>mass flow rate</b> through a cross-section of area <i>A</i>, where the fluid moves at average speed <i>V</i> with density ρ, is</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>and the <b>volume flow rate</b> is <i>V̇</i> = <i>VA</i>. Most devices run in <b>steady flow</b>: nothing inside changes with time, so Σ<i>ṁ</i><sub>in</sub> = Σ<i>ṁ</i><sub>out</sub>. For one inlet and one outlet, ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>.</p>
      <p><b>Example.</b> Water (ρ = ${M.RHO_W} kg/m³) flows at ${f(M.PIPE.V1, 1)} m/s in a pipe ${M.PIPE.d1 * 100} cm across, which narrows to ${M.PIPE.d2 * 100} cm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Half the diameter is a quarter of the area, so the water moves four times as fast. Liquids are nearly incompressible, so the volume flow rate is conserved too; for a gas, whose density changes, only the mass flow rate is.</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: 'Equal mass, faster flow',
  },
  {
    kicker: '4.2', title: 'Flow work and the steady-flow energy equation', sub: 'why enthalpy appears',
    body: `
      <p class="lede">Fluid doesn’t enter a control volume on its own: the fluid behind it pushes it in. That push is work, the <b>flow work</b>. A parcel of volume <i>V</i> at pressure <i>P</i> is pushed through a distance <i>L</i> by a force <i>PA</i>, so the work is <i>PAL</i> = <i>PV</i>, or per unit mass</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>Every kilogram crossing the surface therefore brings its internal energy <i>u</i> plus <i>Pv</i>, together the <b>enthalpy</b> <i>h</i> = <i>u</i> + <i>Pv</i>, plus its kinetic and potential energy. For air at ${M.FW.T} K, <i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg. Enthalpy is the natural property for anything that flows; that is why the tables list it.</p>
      <p>With that, energy conservation for a steady-flow device with one inlet and one outlet is</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> is the heat rate into the device and <i>Ẇ</i> the power it delivers (shaft or electrical). Per unit mass, <i>q</i> − <i>w</i> = Δ<i>h</i> + Δke + Δpe. Watch the units: <i>V</i>²/2 in m²/s² is J/kg, so divide by 1000 to add it to <i>h</i> in kJ/kg.</p>
      <p>For a device with several streams, sum <i>ṁθ</i> over every outlet minus every inlet, where θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>.</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: 'Flow work',
  },
  {
    kicker: '4.3', title: 'Nozzles and diffusers', sub: 'trading enthalpy for speed',
    body: `
      <p class="lede">A <b>nozzle</b> speeds a fluid up at the expense of its pressure and enthalpy; a <b>diffuser</b> slows it down and raises its pressure. Rockets, jet engines, garden hoses and turbine stages use them.</p>
      <p>No shaft, so <i>Ẇ</i> = 0. The fluid passes too quickly to exchange much heat, so <i>Q̇</i> ≈ 0, and Δpe ≈ 0. Kinetic energy is the whole point, so it stays:</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>Example.</b> Air enters an adiabatic nozzle at ${M.NOZ.T1} K and ${M.NOZ.V1} m/s and leaves at ${M.NOZ.V2} m/s. With Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>, <i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>The air cools by ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K: its enthalpy fell by the ${f(M.NOZ_DKE, 1)} kJ/kg its kinetic energy gained. (Note the ${A.cp * 1000} in J/(kg·K), to match the m²/s².)</p>
      <p>Subsonic nozzles converge, as here. Above the speed of sound the rule flips, and a supersonic nozzle must diverge, which is why rocket nozzles are bell-shaped beyond their throat.</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: 'Air through a nozzle',
  },
  {
    kicker: '4.4', title: 'Turbines and compressors', sub: 'work through a shaft',
    body: `
      <p class="lede">A <b>turbine</b> takes work out of a flowing fluid through its rotating blades: steam turbines in power plants, gas turbines in jet engines, hydraulic turbines in dams. <b>Compressors</b>, <b>pumps</b> and <b>fans</b> do the opposite, putting shaft work in to raise a fluid’s pressure.</p>
      <p>Heat transfer is usually small next to the shaft work, and kinetic and potential energy changes are too, so for one kilogram</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>Example: the turbine.</b> Steam in at ${T.P1 / 1000} MPa, ${T.T1} °C: the superheated table gives <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg. Out at ${T.P2} kPa, quality ${T.x2}: <i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>Example: a compressor.</b> Air enters at 100 kPa and ${M.COMP.T1} K and leaves at ${M.COMP.T2} K; <i>ṁ</i> = ${M.COMP.m} kg/s. Then <i>w</i><sub>in</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg and <i>Ẇ</i><sub>in</sub> = ${f(M.POWER_C, 1)} kW.</p>
      <p>Whether those outlet states are as good as they could be is the second law’s question (Chapter 6, isentropic efficiency).</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: 'Work from the steam',
  },
  {
    kicker: '4.5', title: 'Throttling valves', sub: 'a pressure drop at constant enthalpy',
    body: `
      <p class="lede">A <b>throttling valve</b> is any restriction that makes a fluid’s pressure drop sharply: a partly closed valve, a porous plug, a long capillary tube. It does no work, it is small and quick so it exchanges little heat, and the kinetic energy change is usually small. So</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>For an ideal gas, constant <i>h</i> means constant <i>T</i>. For a liquid near saturation, though, the drop in pressure makes part of it boil (it <b>flashes</b>), and the energy to boil it comes from the fluid itself, which cools sharply. Every refrigerator and air conditioner depends on this.</p>
      <p><b>Example.</b> R-134a leaves a condenser as saturated liquid at ${M.THR.P1} kPa (${f(M.THR_T1, 2)} °C, <i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg) and is throttled to ${M.THR.P2} kPa, where <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C, <i>h</i><sub>f</sub> = ${M.R120.hf} and <i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>A third of it flashes to vapor, and the temperature falls by ${f(M.THR_T1 - M.THR_T2, 1)} K with no heat removed at all. (These enthalpies use the IIR reference state; tables built on another reference list every value shifted by a constant, so the quality comes out the same.)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: 'Throttled refrigerant',
  },
  {
    kicker: '4.6', title: 'Mixing chambers and heat exchangers', sub: 'more than one stream',
    body: `
      <p class="lede">A <b>mixing chamber</b> joins streams into one, like the hot and cold water in a shower valve. With no work and (if insulated) no heat, the energy equation says the enthalpy flowing out equals the enthalpy flowing in:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>Example.</b> Cold water at ${M.MIX.Tc} °C flows in at ${M.MIX.mc} kg/s. How much hot water at ${M.MIX.Th} °C makes a ${M.MIX.T3} °C stream? For liquid water <i>h</i> ≈ <i>c</i><i>T</i> + constant, so</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>and ${f(M.MIX_M3, 2)} kg/s comes out. The heat the hot stream gives up is exactly what the cold one takes in.</p>
      <p>A <b>heat exchanger</b> does the same exchange without mixing: the streams pass on either side of a wall. Choose the whole exchanger as the control volume and no heat crosses its surface; choose one fluid and the heat through the wall appears.</p>
      <p><b>Example.</b> ${M.HX.mo} kg/s of oil (<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K)) is cooled from ${M.HX.To1} °C to ${M.HX.To2} °C by water warming from ${M.HX.Tw1} °C to ${M.HX.Tw2} °C. The oil gives up <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW, so the water needs <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s.</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: 'Two streams into one',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: 'Steam pushes on rows of curved blades and turns the rotor. Its pressure and temperature fall from stage to stage, so the blades grow longer toward the exit.', facts: () => [['in', `${T.P1 / 1000} MPa, ${T.T1} °C`], ['out', `${T.P2} kPa, x = ${T.x2}`]] },
  shaft: { text: 'The work leaves through the shaft to a generator. Steady flow: the same power every second.', facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `${T.m} kg of steam per second, in through the top pipe and out through the exhaust. Steady flow: the same mass leaves as enters.`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: 'The control surface, drawn around the turbine. Mass crosses it at the inlet and outlet; work crosses where the shaft passes through.', facts: () => [['crossing', 'mass, work']] },
  hbars: { text: 'Each kilogram brings h₁ in and takes h₂ out. With no heat loss and small changes in speed and height, the difference is the shaft work.', facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ['w = h₁ − h₂', `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: 'A pipe narrowing to half its diameter: a quarter of the area.', facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: 'Water flowing steadily. Between neighboring beads there is the same mass everywhere; they spread apart where the water speeds up.', facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: 'Two cross-sections. Every second the same mass crosses each: ρV₁A₁ = ρV₂A₂.', facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: 'The pipe leading into the control volume, full of fluid at pressure P.', facts: () => [['P', 'the fluid’s pressure at the inlet']] },
  cvbox: { text: 'The device the fluid flows into, inside its control surface.', facts: () => [['boundary', 'fixed in space']] },
  plug: { text: 'One parcel of fluid, about to cross the control surface. It carries u, ke and pe with it, and is pushed in by the fluid behind.', facts: () => [['energy it brings', 'u + Pv + V²/2 + gz = h + V²/2 + gz']] },
  imagpiston: { text: 'The fluid upstream acts like a piston pushing the parcel in, with force PA through the parcel’s length: work PV.', facts: () => [['flow work', 'Pv per kg'], ['air at 300 K', `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: 'An adiabatic nozzle: no work, no heat. Enthalpy falls as kinetic energy rises.', facts: () => [['T₁ → T₂', `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ['V₁ → V₂', `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: 'The air speeds up as the nozzle narrows; the beads spread apart.', facts: () => [['Δke', `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: 'The air’s speed along the nozzle.', facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: 'The air’s temperature along the nozzle, falling as the speed rises: c_pΔT = −Δ(V²/2).', facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: 'A partly closed valve. The refrigerant squeezes through, losing pressure without doing work or exchanging heat.', facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: 'Saturated liquid going in. Past the valve its pressure is below saturation, so part of it flashes to vapor.', facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: 'The temperature on each side. The vapor that forms takes its heat of vaporization from the rest of the fluid.', facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: 'An insulated chamber where two streams mix. No work and no heat: enthalpy in equals enthalpy out.', facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: 'The cold stream.', facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: 'The hot stream, sized to make the mix come out at 40 °C.', facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: 'The mixed stream: the sum of the two flows, between their temperatures.', facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: 'Mass flow in each stream: the outlet carries the sum.', facts: () => [['cold + hot', `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
