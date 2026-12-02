// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Entropy', sub: 'the property the second law needs',
    body: `
      <p class="lede">The second law, as chapter 5 stated it, is about cycles and devices. <b>Entropy</b> turns it into a property, something every state has, like <i>T</i> or <i>h</i>, and that lets the second law be applied to any process, step by step.</p>
      <p>Put a block at ${X.TH} K against one at ${X.TL} K and let ${X.Q} kJ of heat pass from the hot one to the cold one. Energy is conserved: one loses ${X.Q} kJ and the other gains it. But the entropy books do not balance. The hot block’s entropy falls by ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K; the cold block’s rises by ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K. The total goes up by ${f(M.S_GEN, 2)} kJ/K.</p>
      <p>It always goes up, or at best stays the same. That is the second law in its most general form, and this chapter builds it: the definition of entropy, how to find entropy changes, the T–s diagram, and what “isentropic” means for real turbines and compressors.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: 'Heat from hot to cold',
  },
  {
    kicker: '6.1', title: 'The Clausius inequality and entropy', sub: 'dS = δQ/T, along a reversible path',
    body: `
      <p class="lede">Take any cycle and add up the heat it receives, each bit divided by the absolute temperature of the boundary where it crosses. Clausius showed the result is never positive:</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>with equality only for an internally reversible cycle. A quantity whose cyclic integral is zero is a property, so for reversible processes δ<i>Q</i>/<i>T</i> is the change of one. Clausius named it <b>entropy</b>, <i>S</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>Its unit is kJ/K; the specific entropy <i>s</i> is in kJ/(kg·K). Only changes in entropy matter in engineering; the <b>third law</b> sets the absolute zero point (a pure crystal at 0 K has zero entropy). Because <i>S</i> is a property, Δ<i>S</i> between two states is the same for every process, reversible or not; the integral above is just a way to compute it along a reversible path.</p>
      <p>The easiest case is heat added at one temperature, an <b>isothermal heat transfer</b>: Δ<i>S</i> = <i>Q</i>/<i>T</i>.</p>
      <p><b>Example.</b> Boil ${M.BOIL.m} kg of water at 1 atm. It takes <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg, all at ${B1.T} °C = ${f(M.BOIL_TK, 2)} K, so</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>which is the steam table’s <i>s</i><sub>fg</sub> = ${B1.sfg}. On the T–s diagram, the path runs straight across the dome, and the area under it is the heat.</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: 'Boiling at one temperature',
  },
  {
    kicker: '6.2', title: 'Entropy generation and the increase of entropy', sub: 'S_gen ≥ 0',
    body: `
      <p class="lede">For a process that is not reversible, the Clausius inequality gives Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>. The difference is the <b>entropy generated</b> by the irreversibilities, <i>S</i><sub>gen</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>Entropy can be carried in or out with heat (and, for open systems, with mass), but it can only be <i>created</i>, never destroyed. For an isolated system, or a system plus its surroundings, nothing crosses, so</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>This is the <b>increase of entropy principle</b>: a process can happen only if <i>S</i><sub>gen</sub> > 0; it is reversible if <i>S</i><sub>gen</sub> = 0; and it is impossible if <i>S</i><sub>gen</sub> &lt; 0.</p>
      <p><b>Example.</b> The two blocks: ${X.Q} kJ from ${X.TH} K to ${X.TL} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>Positive, so heat flows this way. Run it backward, ${X.Q} kJ from cold to hot, and <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K: forbidden, which is the Clausius statement again. The closer the two temperatures, the less entropy is generated; with no temperature difference at all the transfer would be reversible, and infinitely slow.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: 'Entropy generated',
  },
  {
    kicker: '6.3', title: 'The T–s diagram', sub: 'areas are heat',
    body: `
      <p class="lede">For an internally reversible process δ<i>Q</i> = <i>T</i> d<i>S</i>, so</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>which is the <b>area under the process on a T–s diagram</b>, with <i>T</i> in kelvins measured from zero. A P–v diagram shows work as an area; a T–s diagram shows heat.</p>
      <p>Two processes are especially simple on it:</p>
      <ul><li>an <b>isothermal</b> process is a horizontal line, and its heat is <i>T</i>Δ<i>s</i>;</li><li>a reversible adiabatic process carries no heat and generates no entropy, so <i>s</i> stays fixed: it is <b>isentropic</b>, a vertical line.</li></ul>
      <p>So the Carnot cycle, two isotherms and two reversible adiabats, is a rectangle. The area under the top side is <i>q</i><sub>H</sub>, the area under the bottom side is <i>q</i><sub>L</sub>, and the rectangle itself is the net work.</p>
      <p><b>Example.</b> Chapter 5’s Carnot cycle, air between ${M.CT.TH} K and ${M.CT.TL} K with the volume doubling on each isotherm: Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>and η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%: the Carnot efficiency, read straight off the picture.</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: 'The Carnot cycle on T–s',
  },
  {
    kicker: '6.4', title: 'Entropy change of gases, liquids and solids', sub: 'from the T ds relations',
    body: `
      <p class="lede">Put δ<i>Q</i> = <i>T</i> d<i>S</i> and δ<i>W</i> = <i>P</i> d<i>V</i> into the first law for a reversible process, per unit mass, and you get the <b>Gibbs equations</b>, the <i>T</i> d<i>s</i> relations:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>They relate properties only, so they hold for every process. For an <b>ideal gas</b>, put in d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> and <i>v</i> = <i>RT</i>/<i>P</i> and integrate with constant specific heats:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>Example.</b> Air goes from ${M.GS.T1} K, ${M.GS.P1} kPa to ${M.GS.T2} K, ${M.GS.P2} kPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>The figure takes one path, heating at constant pressure and then compressing at constant temperature, but any path between the same states gives the same answer.</p>
      <p>A <b>liquid or solid</b> is nearly incompressible, so d<i>v</i> ≈ 0 and d<i>u</i> = <i>c</i> d<i>T</i>: Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>). Warming water from ${M.LIQ.T1} °C to ${M.LIQ.T2} °C: Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K). Always in kelvins.</p>
      <p>For steam and refrigerants, read <i>s</i> from the tables, as <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub> inside the dome.</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: 'Same states, same Δs',
  },
  {
    kicker: '6.5', title: 'Isentropic processes', sub: 'reversible and adiabatic',
    body: `
      <p class="lede">A process with no heat transfer and no irreversibilities keeps entropy fixed: <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>. Well-insulated turbines, compressors and nozzles come close, so the <b>isentropic process</b> is the ideal they are measured against.</p>
      <p>For an ideal gas with constant specific heats, set Δ<i>s</i> = 0 in the relations of 6.4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>the same <i>Pv</i><sup><i>k</i></sup> = constant as the polytropic process of chapter 3 with <i>n</i> = <i>k</i>.</p>
      <p><b>Example.</b> Air enters a compressor at ${M.IS.P1} kPa and ${M.IS.T1} K and leaves at ${M.IS.P2} kPa. If the compression is isentropic,</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>Compressing raises the temperature by ${f(M.IS_T2 - M.IS.T1, 0)} K with no heat in at all: the work done on the gas shows up as internal energy. As a steady-flow compressor (kinetic and potential energy changes neglected), the work is</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>An isothermal compression, cooled as it goes, would need less: kept at ${M.IS.T1} K, the gas stays denser and takes less work to push. That is why large compressors use intercoolers.</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: 'Isentropic compression',
  },
  {
    kicker: '6.6', title: 'Isentropic efficiencies', sub: 'how close a real device comes',
    body: `
      <p class="lede">A real compressor or turbine is adiabatic but not reversible: friction and mixing generate entropy, so the exit state lies to the right of the ideal one on the T–s diagram. Its <b>isentropic efficiency</b> compares it with an isentropic device between the same inlet state and exit pressure:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>A compressor needs <i>more</i> work than the ideal; a turbine delivers <i>less</i>; a nozzle gives less exit kinetic energy. Each ratio is written to be below 1.</p>
      <p><b>Example.</b> The compressor of 6.5 has η<sub>C</sub> = ${M.EFF.eta}. Then</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>The extra ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg ends up heating the air: it leaves ${f(M.EFF_T2 - M.IS_T2, 1)} K hotter than the ideal. Its entropy rises by</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>which, with no heat transfer, is all entropy generated. The actual path is drawn dashed: it isn’t a sequence of equilibrium states, so only its ends are known.</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: 'Ideal and actual compressors',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `A block large enough that losing ${X.Q} kJ leaves its temperature at ${X.TH} K. Heat leaving at ${X.TH} K takes entropy Q/T with it.`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `A block at ${X.TL} K. The same heat arriving at a lower temperature brings more entropy.`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: 'The bar between them carries the heat across a temperature difference of 500 K. That difference is the irreversibility: entropy is generated in the bar.', facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: 'The heat transferred so far.', facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: 'The entropy change of each block, Q/T. The cold block gains more than the hot block loses.', facts: s => [['ΔS hot', `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ['ΔS cold', `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: 'Entropy generated: the total change of the two blocks together, an isolated system. Positive, as the second law requires.', facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: 'An open pot at atmospheric pressure. While the water boils, its temperature stays at the saturation temperature.', facts: () => [['P', '101.325 kPa'], ['T', `${B1.T} °C`]] },
  water: { text: '1 kg of water turning from liquid to vapor at constant temperature and pressure.', facts: s => [['quality x', M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: 'The heat added, all of it at one temperature: Δs = q/T.', facts: s => [['q so far', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: 'Water’s saturation dome on a T–s diagram. Left of it is compressed liquid, right of it superheated vapor, inside it a mixture.', facts: () => [['critical point', '647.1 K, s = 4.407']] },
  boilLine: { text: 'Boiling at 1 atm: a horizontal line across the dome, from saturated liquid to saturated vapor.', facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: 'The area under the path, T times Δs, is the heat added in a reversible process.', facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} of ${B1.hfg} kJ/kg`]] },
  boilNow: { text: 'The state now, on the line at 99.97 °C.', facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: 'The area under the bottom side: the heat rejected to the cold reservoir.', facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: 'The area inside the rectangle: heat in minus heat out, the net work of the cycle.', facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: 'The Carnot cycle on T–s: isotherms horizontal, isentropes vertical. Heat crosses only on the horizontal sides.', facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ['Δs', `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: 'The state now, going clockwise: a power cycle.', facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ['s − s₁', f(ss, 4)]]; } },
  agas: { text: 'One kilogram of air, treated as an ideal gas with constant specific heats.', facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['s − s₁', f(st.s, 4)]]; } },
  apiston: { text: 'First the gas is heated at constant pressure, then compressed while held at constant temperature.', facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? 'heating at 100 kPa' : 'compressing at 500 K']] },
  isobars: { text: 'Lines of constant pressure on T–s. At the same temperature, the higher pressure has lower entropy.', facts: () => [['gap at fixed T', `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: 'Heating adds entropy; compressing at constant temperature (with cooling) removes some. The net change is the same by any path.', facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ['Δs', `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: 'The state now on the T–s diagram.', facts: s => { const st = M.gsAt(s.c); return [['s − s₁', `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: 'Air compressed with no heat transfer and no friction: its entropy stays fixed while its temperature rises.', facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: 'A frictionless piston, moved slowly.', facts: () => [['Pv^k', 'constant']] },
  insul: { text: 'Insulation: no heat crosses, so the process is adiabatic.', facts: () => [['Q', '0']] },
  isentrope: { text: 'Temperature against pressure for isentropic compression of air: T rises as P^0.286.', facts: () => [['T₂ at 800 kPa', `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: 'The same pressure rise at constant temperature, which needs cooling as it goes.', facts: () => [['T', '300 K']] },
  inow: { text: 'The state now.', facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: 'The inlet and outlet pressures. Both compressors start at state 1 and end on the 800 kPa isobar.', facts: () => [['P₂/P₁', '8']] },
  ideal: { text: 'The isentropic compressor: straight up the T–s diagram.', facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: 'The actual compressor, with η_C = 0.85: it ends hotter and with more entropy. Dashed, because the states between the ends are not equilibrium states.', facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ['s₂a − s₁', `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: 'Work per kilogram: ideal and actual. Their ratio is the isentropic efficiency.', facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
