// The chapter, page by page (engineering thermodynamics, chapter 7: power and refrigeration cycles): text on the left,
// and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AIR, O = M.OT_S, D = M.DI_S, K0 = M.K0;
const RK_CARNOT = 1 - (M.RK_T1 + K0) / (M.RK.T3 + K0);
const VC_CARNOT = 1 / ((M.VC_T3 + K0) / (M.VC_T1 + K0) - 1);
const OT_MEP = M.OT_W / (O[0].v - O[1].v);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Power and refrigeration cycles', sub: 'the machines that run the world',
    body: `
      <p class="lede">Almost all the world’s electricity comes from a working fluid taken around a cycle: water and steam in coal, nuclear and solar-thermal plants, air and combustion gas in gas turbines. Car engines run a cycle in each cylinder thousands of times a minute. Refrigerators and air conditioners run one backward.</p>
      <p>The previous chapters supply every tool: property tables, the first law for each device, and the second law’s limits. This chapter puts them together for the classic <b>ideal cycles</b>, each a model with the irreversibilities removed so that its analysis is simple and its lessons are clear:</p>
      <ul><li>the <b>Otto</b> and <b>Diesel</b> cycles of piston engines;</li><li>the <b>Brayton</b> cycle of gas turbines;</li><li>the <b>Rankine</b> cycle of steam power plants, drawn in the figure;</li><li>the <b>vapor-compression refrigeration</b> cycle.</li></ul>
      <p>For each, the same questions: how much heat goes in, how much work comes out, and what sets the efficiency.</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: 'A steam power plant',
  },
  {
    kicker: '7.1', title: 'The Otto cycle', sub: 'the ideal spark-ignition engine',
    body: `
      <p class="lede">Real engines burn fuel in air and exhaust the products; the <b>air-standard assumptions</b> replace that with a fixed mass of air, an ideal gas, taken around a closed cycle of internally reversible processes, with combustion modelled as heat in and the exhaust as heat out. Here specific heats are constant, at room temperature (<i>c</i><sub>v</sub> = ${A.cv}, <i>k</i> = ${A.k}).</p>
      <p>In a gasoline engine the spark fires so quickly that the heat goes in at nearly constant volume. The <b>Otto cycle</b>:</p>
      <ol><li><b>1→2</b> isentropic compression;</li><li><b>2→3</b> heat in at constant volume;</li><li><b>3→4</b> isentropic expansion, the power stroke;</li><li><b>4→1</b> heat out at constant volume.</li></ol>
      <p>Its efficiency depends only on the <b>compression ratio</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>Example.</b> <i>r</i> = ${M.OT.r}, air at ${M.OT.P1} kPa and ${M.OT.T1} K at the start of compression, ${M.OT.qin} kJ/kg added.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>as 1 − 1/${M.OT.r}<sup>0.4</sup> predicts. The peak pressure is ${f(O[2].P / 1000, 2)} MPa. The <b>mean effective pressure</b>, the steady pressure that would give the same work over one stroke, is <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa.</p>
      <p>Higher <i>r</i> means higher efficiency, but the fuel–air mixture then ignites on its own before the spark (<b>knock</b>), which holds gasoline engines to about 8 to 12.</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: 'The Otto cycle',
  },
  {
    kicker: '7.2', title: 'The Diesel cycle', sub: 'compression ignition',
    body: `
      <p class="lede">A diesel engine compresses air alone, so hot that fuel sprayed in at the top of the stroke ignites by itself. The fuel burns as the piston starts down, so in the ideal <b>Diesel cycle</b> the heat goes in at <b>constant pressure</b>; the other three legs are as in the Otto cycle.</p>
      <p>With the <b>cutoff ratio</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub>, how far the piston moves while fuel burns:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>The last factor is always above 1, so at the same <i>r</i> a Diesel cycle is less efficient than an Otto cycle. But with no knock to fear, diesels run at <i>r</i> = 12 to 24, and end up more efficient.</p>
      <p><b>Example.</b> <i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}, starting at ${M.DI.P1} kPa and ${M.DI.T1} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>The formula gives the same ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}%. The pressure at the top is ${f(D[1].P / 1000, 2)} MPa, and stays there while the fuel burns.</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: 'The Diesel cycle',
  },
  {
    kicker: '7.3', title: 'The Brayton cycle', sub: 'gas turbines and jet engines',
    body: `
      <p class="lede">A gas turbine is a steady-flow machine: a compressor squeezes air, fuel burns in it in a combustion chamber, and the hot gas expands through a turbine that drives both the compressor and, through the same shaft, a generator or a propeller. Model the open loop as a closed one and you get the ideal <b>Brayton cycle</b>:</p>
      <ol><li><b>1→2</b> isentropic compression;</li><li><b>2→3</b> heat in at constant pressure;</li><li><b>3→4</b> isentropic expansion;</li><li><b>4→1</b> heat out at constant pressure.</li></ol>
      <p>With the <b>pressure ratio</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>Example.</b> <i>r</i><sub>p</sub> = ${M.BR.rp}, air in at ${M.BR.T1} K, turbine inlet ${M.BR.T3} K. Each device is a steady-flow device from chapter 4 with <i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>With ${M.BR.m} kg/s of air the plant delivers ${f(M.BR_POWER, 2)} MW. Note the <b>back work ratio</b>, <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%: nearly half of what the turbine makes goes straight back to the compressor. A steam plant’s pump takes a fraction of a percent. That is why gas turbines need very efficient compressors and turbines, and why they were impractical until those existed.</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: 'A gas turbine',
  },
  {
    kicker: '7.4', title: 'The Rankine cycle', sub: 'the ideal steam power plant',
    body: `
      <p class="lede">A steam plant pumps liquid water to high pressure, boils and superheats it, expands the steam through a turbine and condenses it back to liquid. Pumping a liquid takes almost no work, which is the great advantage of a vapor cycle. The ideal <b>Rankine cycle</b>:</p>
      <ol><li><b>1→2</b> isentropic pumping;</li><li><b>2→3</b> heat in at constant pressure in the boiler;</li><li><b>3→4</b> isentropic expansion in the turbine;</li><li><b>4→1</b> heat out at constant pressure in the condenser.</li></ol>
      <p><b>Example.</b> Steam enters the turbine at ${M.RK.PH / 1000} MPa and ${M.RK.T3} °C; the condenser is at ${M.RK.PL} kPa. From the tables: <i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)}, <i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg, <i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>At ${M.RK.m} kg/s that is ${f(M.RK_POWER, 1)} MW. A Carnot engine between the same top and bottom temperatures would reach ${f(100 * RK_CARNOT, 1)}%: most of the heat goes in while the water is far below ${M.RK.T3} °C.</p>
      <p>Real plants raise the efficiency by <b>lowering the condenser pressure</b>, <b>raising the boiler pressure and superheat temperature</b>, <b>reheating</b> the steam partway through the turbine, and <b>regeneration</b>: preheating the feedwater with steam bled from the turbine. The exit quality matters too: below about 90%, water droplets erode the last turbine blades.</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: 'The Rankine cycle',
  },
  {
    kicker: '7.5', title: 'Vapor-compression refrigeration', sub: 'the cycle in every fridge',
    body: `
      <p class="lede">Reverse a vapor power cycle and swap the turbine for a cheap valve, and you have the <b>ideal vapor-compression refrigeration cycle</b>, the one in nearly every refrigerator, air conditioner and heat pump:</p>
      <ol><li><b>1→2</b> saturated vapor is compressed isentropically and leaves superheated;</li><li><b>2→3</b> it condenses at constant pressure, rejecting heat to the room;</li><li><b>3→4</b> the liquid is <b>throttled</b> through an expansion valve, <i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>, falling to a cold liquid–vapor mixture;</li><li><b>4→1</b> it evaporates at constant pressure, taking heat from the cold space.</li></ol>
      <p><b>Example.</b> R-134a between ${M.VC.PL / 1000} and ${M.VC.PH / 1000} MPa at ${M.VC.m} kg/s. From the R-134a tables: <i>h</i><sub>1</sub> = <i>h</i><sub>g</sub> at ${M.VC.PL / 1000} MPa = ${M.VC_H1} kJ/kg; at ${M.VC.PH / 1000} MPa with <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>, <i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg; <i>h</i><sub>3</sub> = <i>h</i><sub>f</sub> at ${M.VC.PH / 1000} MPa = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>A reversible refrigerator between the refrigerant’s own temperatures, ${f(M.VC_T1, 1)} °C and ${f(M.VC_T3, 1)} °C, would reach ${f(VC_CARNOT, 2)}. The throttle and the superheated vapor leaving the compressor are where the ideal cycle loses to Carnot; the throttle stays because a turbine to recover that little work would cost far more than it saves.</p>
      <p>Enthalpies here use the IIR reference (<i>h</i> = 200 kJ/kg for saturated liquid at 0 °C). Tables on another reference shift every <i>h</i> by the same constant, so every difference above is unchanged.</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: 'A refrigerator’s cycle',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: 'A kilogram of air standing in for the fuel–air mixture and the exhaust: the air-standard model.', facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: 'The piston moves between bottom dead center (largest volume) and top dead center (smallest).', facts: () => [['v₁ / v₂', f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: 'Heat in, standing in for combustion; heat out, standing in for the exhaust.', facts: s => [['now', ['compressing', 'heat in', 'expanding', 'heat out'][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: 'The area enclosed by the loop on the P–v diagram is the net work per cycle.', facts: () => extra.work },
  [`${key}Now`]: { text: 'The state now, going clockwise.', facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K, ${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: 'The Otto cycle: compression, heat in at constant volume, expansion, heat out at constant volume.', work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: 'The Diesel cycle: like the Otto cycle, but heat goes in at constant pressure.', work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: 'An axial compressor raising the pressure tenfold. Ideally isentropic.', facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: 'Fuel burns in the compressed air at nearly constant pressure.', facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: 'The hot gas expands through the turbine back to atmospheric pressure.', facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: 'One shaft: the turbine drives the compressor, and what is left drives the generator.', facts: () => [['back work ratio', `${f(100 * M.BR_BWR, 1)}%`], ['net power', `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: 'Air drawn in, compressed, heated and exhausted. The ideal cycle closes the loop with a constant-pressure heat rejection.', facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: 'Turbine work, compressor work (taken back from the turbine) and the net work left over.', facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: 'A steam power plant as a loop: the same water goes round and round.', facts: () => [['ṁ', `${M.RK.m} kg/s`], ['net power', `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: 'The boiler heats the compressed liquid, boils it and superheats the steam, all at 3 MPa.', facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ['boils at', `${M.RK_TB} °C`]] },
  rturbine: { text: 'The turbine expands the steam to the condenser pressure, ideally at constant entropy.', facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ['exit quality', f(M.RK_X4, 4)]] },
  condenser: { text: 'The condenser turns the wet exhaust back into liquid, rejecting heat to cooling water.', facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: 'The pump raises the liquid to boiler pressure. A liquid’s small volume makes this cheap.', facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: 'Heat in at the boiler, work out at the turbine, heat out at the condenser, a little work in at the pump.', facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: 'Water’s T–s diagram, with temperature in kelvins.', facts: () => [['critical point', '647.1 K']] },
  rcycle: { text: 'The ideal Rankine cycle on T–s. The pump leg is too short to see; heating follows the liquid line, boiling runs across the dome, superheating climbs the 3 MPa isobar, and the turbine drops straight down.', facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ['Carnot, same T range', `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: 'The water now, once around the cycle.', facts: () => [['loop', 'pump → boiler → turbine → condenser']] },
  vloop: { text: 'R-134a circulating through the four components.', facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: 'The compressor takes saturated vapor and delivers superheated vapor at the condenser pressure.', facts: () => [['h₁ → h₂', `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: 'The condenser coils, usually at the back of the fridge, reject heat to the kitchen.', facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: 'The expansion valve or capillary tube: a throttle, so the enthalpy is unchanged while the pressure and temperature drop.', facts: () => [['h', `${M.VC_H3} kJ/kg`], ['quality after', f(M.VC_X4, 3)]] },
  vevap: { text: 'The evaporator, inside the cold space: the refrigerant boils, absorbing heat.', facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: 'Heat removed plus compressor power equals heat rejected.', facts: () => [['COP_R', f(M.VC_COP, 2)], ['Carnot limit', f(VC_CARNOT, 2)]] },
};
