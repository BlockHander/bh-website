// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 1) => (x > 0 ? '+' : '') + f(x, n);                              // with its sign either way
const S = M.SALTS, CAL = M.CAL, EQ = M.EQ, D = M.DHF;
const H2O = 'H<sub>2</sub>O', CO2 = 'CO<sub>2</sub>', CH4 = 'CH<sub>4</sub>', O2 = 'O<sub>2</sub>', H2 = 'H<sub>2</sub>';
const kJr = 'kJ/mol<sub>rxn</sub>';

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Thermochemistry', sub: 'the heat of a reaction',
    body: `
      <p class="lede">Every chemical reaction and every change of state moves energy between the substances that change and everything around them. Thermochemistry measures that energy as heat.</p>
      <p>In the cup, an acid and a base react. The energy their reaction releases goes into the water, and the thermometer climbs ${f(M.CAL_DT)} °C. From that rise, the mass of the water and how much heat water needs per degree, the heat of the reaction can be worked out.</p>
      <p>This chapter follows energy as heat: which way it flows, how it is measured, what it does during melting and boiling, and how the heat of a reaction comes from bonds, from tables of formation enthalpies, and from adding reactions together.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: 'A reaction warms the water',
  },
  {
    kicker: '6.1', title: 'Endothermic and exothermic processes', sub: 'which way the heat flows',
    body: `
      <p class="lede">The <b>system</b> is the substances being studied: the salt and the water it dissolves into, say. The <b>surroundings</b> are everything else. Energy the system gains, the surroundings lose, and the other way round.</p>
      <p>A process is <b>endothermic</b> when the system absorbs heat from the surroundings, and <b>exothermic</b> when it releases heat to them. The thermometer reads the surroundings: it falls in an endothermic process and rises in an exothermic one.</p>
      <p>Breaking bonds or pulling particles apart against their attractions always takes energy. Forming bonds or attractions always releases it. A process is exothermic when what it forms releases more than what it breaks costs.</p>
      <p>This covers physical changes as well as reactions. Melting and boiling are endothermic; freezing and condensing are exothermic. Dissolving can go either way: NH<sub>4</sub>NO<sub>3</sub> absorbs ${f(S.cold.dH)} kJ per mole dissolved, and CaCl<sub>2</sub> releases ${f(-S.hot.dH)} kJ per mole.</p>
      <p><b>Example.</b> ${f(M.PACK.salt)} g of ${S.cold.html} (${S.cold.M} g/mol) dissolves in ${f(M.PACK.water)} g of water at ${f(M.PACK.T0)} °C. It absorbs heat (<i>q</i> > 0), which comes out of the ${f(M.PACK.salt + M.PACK.water)} g of solution, so the solution’s ΔT is negative:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>The cold pack falls to ${f(M.PACK.T0 + M.packDT('cold'))} °C. The same mass of ${S.hot.html} warms its water by ${f(M.packDT('hot'))} °C, to ${f(M.PACK.T0 + M.packDT('hot'))} °C.</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: 'Heat in, heat out',
  },
  {
    kicker: '6.2', title: 'Energy diagrams', sub: 'reactants, products and the climb between',
    body: `
      <p class="lede">An energy diagram plots the enthalpy <i>H</i> of a reacting system against the progress of the reaction. Reactants are on the left, products on the right.</p>
      <p>The height difference between them is the <b>enthalpy of reaction</b>:</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>In an exothermic reaction the products lie lower, so Δ<i>H</i> < 0; the energy that is missing has left as heat. Burning methane, ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l), has Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}.</p>
      <p>In an endothermic reaction the products lie higher, so Δ<i>H</i> > 0. N<sub>2</sub> + ${O2} → 2 NO has Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}.</p>
      <p>Between the two levels is a hump. Its height above the reactants is the <b>activation energy</b>, <i>E</i><sub>a</sub>: the energy colliding particles need to rearrange. It sets how fast the reaction goes, not how much heat it gives off. Δ<i>H</i> depends only on where the system starts and ends.</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: 'Exothermic and endothermic',
  },
  {
    kicker: '6.3', title: 'Heat transfer and thermal equilibrium', sub: 'hot to cold, until the temperatures meet',
    body: `
      <p class="lede">Temperature measures the average kinetic energy of a substance’s particles. When a hot thing touches a cold one, their particles collide at the boundary, and on average the faster ones lose energy to the slower ones.</p>
      <p>That transfer of energy because of a temperature difference is <b>heat</b>. It always flows from the higher temperature to the lower, and it stops when the two reach the same temperature: <b>thermal equilibrium</b>.</p>
      <p>If no heat escapes, every joule the hot object loses, the cold one gains:</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>Example.</b> ${f(EQ.mCu)} g of copper (<i>c</i> = ${M.C_CU} J/g °C) at ${f(EQ.TCu)} °C is dropped into ${f(EQ.mW)} g of water at ${f(EQ.TW)} °C. Set the heat lost equal to the heat gained and solve for the final temperature:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>The copper falls ${f(EQ.TCu - M.T_FINAL)} °C; the water rises only ${f(M.T_FINAL - EQ.TW)} °C. Both took part in the same ${(M.Q_EQ / 1000).toFixed(2)} kJ of heat, but water needs far more energy per degree.</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: 'Copper and water come to one temperature',
  },
  {
    kicker: '6.4', title: 'Heat capacity and calorimetry', sub: 'q = mcΔT',
    body: `
      <p class="lede">The heat needed to warm a sample is proportional to its mass and to its rise in temperature:</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> is the <b>specific heat capacity</b>, the heat to warm 1 g by 1 °C. The <b>heat capacity</b> <i>C</i> = <i>mc</i> is the heat to warm the whole object by 1 °C. A positive <i>q</i> means the sample gained heat.</p>
      <table class="data">
        <tr><th>substance</th><td>water</td><td>aluminum</td><td>iron</td><td>copper</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p>A <b>calorimeter</b> runs a process inside a known mass of water and measures how much the water’s temperature changes. In a coffee-cup calorimeter the cups hold the heat in, so the heat the reaction releases is the heat the solution gains: <i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>.</p>
      <p><b>Example.</b> ${f(CAL.V)} mL of ${CAL.M.toFixed(2)} M HCl and ${f(CAL.V)} mL of ${CAL.M.toFixed(2)} M NaOH, both at ${f(CAL.Ti)} °C, are mixed. The temperature rises to ${f(CAL.Tf)} °C. Take the solution as ${f(M.CAL_MASS)} g of water:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>The sign is negative because the reaction released the heat the water gained. Heat lost through the cup or to the air makes the measured Δ<i>T</i> too small, and so the size of Δ<i>H</i> too small.</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: 'A coffee-cup calorimeter',
  },
  {
    kicker: '6.5', title: 'Energy of phase changes', sub: 'flat steps on the heating curve',
    body: `
      <p class="lede">Heat ${f(M.HEAT.m)} g of ice at a steady rate from ${f(M.HEAT.T0)} °C to steam at ${f(M.HEAT.T1)} °C. The temperature climbs, stops while the ice melts, climbs, and stops again while the water boils.</p>
      <p>On the sloped parts the heat speeds the particles up: <i>q</i> = <i>mc</i>Δ<i>T</i>, each phase with its own <i>c</i>. On the flat parts the heat goes into pulling the particles apart against their attractions, not into kinetic energy, so the temperature holds. There <i>q</i> = <i>n</i>Δ<i>H</i>, with the <b>enthalpy of fusion</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol and the <b>enthalpy of vaporization</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol.</p>
      <table class="data">
        <tr><th>step</th><th>how</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>ice</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>water</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>steam</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>total</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>Here <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol. Boiling takes the most by far: melting only loosens the attractions, while boiling separates the molecules completely.</p>
      <p>Run backward, every step releases the same heat: condensing and freezing are exothermic, with Δ<i>H</i> = −Δ<i>H</i><sub>vap</sub> and −Δ<i>H</i><sub>fus</sub>.</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: 'The heating curve of water',
  },
  {
    kicker: '6.6', title: 'Enthalpy of reaction', sub: 'ΔH belongs to the equation as written',
    body: `
      <p class="lede">At constant pressure the heat a reaction absorbs or releases is its <b>enthalpy change</b>, Δ<i>H</i>. It is quoted per mole of reaction: once through the balanced equation as written, with its coefficients in moles.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>That is ${f(-M.DH_H2)} kJ released for every 2 mol of ${H2} and 1 mol of ${O2} used, or 2 mol of water made. Change the equation and Δ<i>H</i> changes with it:</p>
      <table class="data">
        <tr><th>equation</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>Halve the coefficients and Δ<i>H</i> halves; reverse the reaction and Δ<i>H</i> changes sign.</p>
      <p><b>Example.</b> How much heat does burning ${f(M.BURN.g)} g of ${H2} release?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>About ${f(-M.BURN_Q, 0)} kJ leave as heat. In the figure each event is one mole of reaction, and each adds ${f(-M.DH_H2)} kJ to the heat out.</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: 'Each mole of reaction, the same heat',
  },
  {
    kicker: '6.7', title: 'Bond enthalpies', sub: 'energy in to break, energy out to make',
    body: `
      <p class="lede">A reaction can be imagined in two stages: break every bond in the reactants, then make every bond in the products. Breaking bonds costs energy; making them releases it.</p>
      <p>The <b>bond enthalpy</b> is the energy to break one mole of a bond in the gas phase. Tables list averages over many molecules:</p>
      <table class="data">
        <tr><th>bond</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>Example.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g). Draw the structures and count the bonds: 4 C–H and 2 O=O are broken; 2 C=O and 4 O–H are made. In kJ per mole of reaction:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>The bonds made are stronger than the bonds broken, so the reaction is exothermic. Measured, it is ${f(M.DH_COMB_G)} kJ: the estimate is close but not exact, because each table value is an average and not the bond in this molecule.</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: 'Bonds broken, bonds made',
  },
  {
    kicker: '6.8', title: 'Enthalpy of formation', sub: 'every compound measured from its elements',
    body: `
      <p class="lede">The <b>standard enthalpy of formation</b>, Δ<i>H</i>°<sub>f</sub>, is the enthalpy change when one mole of a compound forms from its elements in their standard states (1 atm, usually 25 °C).</p>
      <p>For an element in its standard state, such as ${O2}(g), ${H2}(g) or C(s, graphite), Δ<i>H</i>°<sub>f</sub> = 0. Formation is defined from the elements, so the elements are the zero.</p>
      <table class="data">
        <tr><th>substance</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>Any reaction can be run, on paper, by unmaking the reactants into elements and then forming the products. That gives</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>Example.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>Multiply each Δ<i>H</i>°<sub>f</sub> by its coefficient, and watch the state: water as a gas gives ${f(M.DH_COMB_G)} kJ instead.</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: 'Through the elements',
  },
  {
    kicker: '6.9', title: 'Hess’s law', sub: 'add the steps, add their ΔH',
    body: `
      <p class="lede">Enthalpy is a <b>state function</b>: Δ<i>H</i> depends only on where a process starts and ends, not on the path. So if a reaction is the sum of several steps, its Δ<i>H</i> is the sum of theirs. That is <b>Hess’s law</b>.</p>
      <p>Carbon can burn straight to ${CO2}, or first to CO and then to ${CO2}:</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>To make given equations add up to a target: <b>reverse</b> one and change the sign of its Δ<i>H</i>; <b>multiply</b> one by a factor and multiply its Δ<i>H</i> by the same factor; then add, canceling what appears on both sides.</p>
      <p><b>Example.</b> Find Δ<i>H</i> for 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) from three combustions:</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>as is</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>reversed</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>The ${CO2}, the water and the ⁵⁄₂ ${O2} cancel, leaving the target. The answer is positive: acetylene sits ${f(M.ACET_DH)} kJ above its elements.</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: 'Two paths, one ΔH',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g of NH₄NO₃ dissolving in ${M.PACK.water.toFixed(1)} g of water. Dissolving it absorbs heat, so the water around it cools: endothermic.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ['ΔH of solution', `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g of CaCl₂ dissolving in ${M.PACK.water.toFixed(1)} g of water. Its ions attract water strongly; forming those attractions releases more than breaking the crystal costs, so the water warms: exothermic.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ['ΔH of solution', `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: 'Heat flowing from the surroundings into the system. It flows only while the salt is dissolving.', facts: s => [['heat absorbed so far', `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: 'Heat flowing from the system out to the surroundings. The thermometer reads the surroundings, so it rises.', facts: s => [['heat released so far', `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: 'Methane burning. The products lie below the reactants; the difference left as heat.', facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol rxn`]] },
  endoDiag: { text: 'Nitrogen and oxygen forming NO, as in a hot engine. The products lie above the reactants; the difference was absorbed as heat.', facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol rxn`]] },
  dHexo: { text: 'ΔH = H(products) − H(reactants). Pointing down: negative, exothermic.', facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol rxn`]] },
  dHendo: { text: 'ΔH = H(products) − H(reactants). Pointing up: positive, endothermic.', facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol rxn`]] },
  eaExo: { text: 'The activation energy: how far above the reactants the barrier stands. It sets the rate, not ΔH.', facts: () => [] },
  eaEndo: { text: 'The activation energy of an endothermic reaction is at least as large as its ΔH, since the barrier stands above the products.', facts: () => [] },
  tgraph: { text: 'Both temperatures against time. They close on the same final temperature and then stay there: thermal equilibrium.', facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g of copper, c = ${M.C_CU} J/g °C. Its heat capacity is only ${M.CCU.toFixed(1)} J/°C, so it changes temperature easily.`, facts: s => [['temperature', T1(M.tCu(s.c))], ['heat capacity mc', `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g of water, c = ${M.C_WATER} J/g °C: a heat capacity of ${M.CW.toFixed(0)} J/°C, over twenty times the copper’s.`, facts: s => [['temperature', T1(M.tW(s.c))], ['heat capacity mc', `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: 'Heat: energy passed from the faster-moving particles of the hotter body to the slower ones of the colder, in collisions at the boundary. It slows as the temperatures approach each other and stops when they are equal.', facts: s => [['heat passed so far', `${M.eqQ(s.c).toFixed(0)} J`], ['in all', `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: 'Two nested foam cups and a lid. Foam conducts heat poorly, so nearly all the reaction’s heat stays in the solution. The cup’s own heat capacity is taken as negligible.', facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g of solution, taken to have the specific heat of water. H₃O⁺ (red) and OH⁻ (blue) meet and form water, releasing heat into it.`, facts: s => [['temperature', T1(M.calT(s.c))], ['heat gained so far', `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: 'The thermometer reads the solution, the surroundings of the reaction. A rise means the reaction is exothermic.', facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `The temperature, flat at ${CAL.Ti.toFixed(1)} °C until the solutions are mixed, then rising quickly to ${CAL.Tf.toFixed(1)} °C.`, facts: s => [['T now', T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ['q = mcΔT', `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: 'Temperature against the heat added. Sloped while one phase warms; flat at 0 °C and 100 °C while the phase changes.', facts: s => { const q = M.heatQ(s.c); return [['heat added', `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: 'The water’s molecules: fixed in a vibrating lattice, then sliding past each other, then flying free. The heat on the flat steps goes into separating them.', facts: s => { const q = M.heatQ(s.c); return [['liquid or gas', `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: 'Two H₂ and one O₂ become two H₂O: once through the equation as written. Each burst is the heat released.', facts: s => [['moles of reaction', M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `The heat released: ${f(-M.DH_H2)} kJ per mole of reaction, so it grows in equal steps.`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol rxn`]] },
  atoms: { text: 'Methane and two oxygen molecules come apart into atoms, which then join as carbon dioxide and two water molecules.', facts: s => { const b = M.bondStep(s.c); return [['bonds broken', `${Math.min(Math.floor(b), 6)} of 6`], ['bonds made', `${Math.max(Math.floor(b) - 6, 0)} of 6`]]; } },
  ladder: { text: 'The enthalpy, step by step: up by each bond enthalpy as a bond breaks, down by each as a bond forms.', facts: s => [['H now', `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ['top (free atoms)', `+${M.BE_IN} kJ`]] },
  dHbond: { text: 'Where the ladder ends: bonds broken minus bonds formed.', facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: 'Carbon, hydrogen and oxygen in their standard states. Their enthalpy of formation is zero by definition: the level every ΔH°f is measured from.', facts: () => [['ΔH°f', '0']] },
  reactants: { text: 'One mole of CH₄ and two of O₂.', facts: () => [['Σ nΔH°f', `${f(D.CH4)} kJ`]] },
  products: { text: 'One mole of CO₂ and two of liquid H₂O.', facts: () => [['Σ nΔH°f', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: 'Up: unmaking CH₄ into its elements, the reverse of its formation. Down: forming CO₂ and two H₂O from elements.', facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: 'The reaction goes straight from reactants to products; the ΔH is the same as the path through the elements.', facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: 'Graphite and oxygen: elements, H = 0.', facts: () => [] },
  hessMid: { text: 'Carbon monoxide and the oxygen still to react. Not every route has to pass here.', facts: () => [['ΔH°f of CO', `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: 'Carbon dioxide.', facts: () => [['ΔH°f of CO₂', `${f(D.CO2)} kJ/mol`]] },
  direct: { text: 'Carbon burned straight to CO₂.', facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: 'Carbon to CO, then CO to CO₂. The two steps add to the one: the same start, the same end, the same ΔH.', facts: () => [['step 1', `${f(M.HESS.co)} kJ`], ['step 2', `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
