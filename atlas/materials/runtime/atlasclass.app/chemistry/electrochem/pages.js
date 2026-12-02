// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Thermodynamics and electrochemistry', sub: 'which way a reaction runs, and the work it can do',
    body: `
      <p class="lede">Some reactions run on their own and some do not. Two quantities decide which: the energy a reaction releases as heat, and how much it spreads matter and energy out.</p>
      <p>In the figure, zinc gives electrons to copper ions. Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu runs on its own, so it can be split in two: the zinc loses electrons in one beaker, the copper ions gain them in the other, and the electrons (red) are made to travel through a wire on the way. They can do work there: light a bulb, run a phone. The voltmeter reads the push, ${f(M.E_ZNCU)} V.</p>
      <p>This chapter measures the spreading, <b>entropy</b>; combines it with enthalpy into <b>Gibbs free energy</b>, which says whether a process is favored; links free energy to the equilibrium constant; and then to the voltage of a cell, under standard conditions and not. It ends with the reverse: pushing a current through to drive a reaction that would not go by itself.</p>`,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: 'A zinc–copper galvanic cell',
  },
  {
    kicker: '9.1', title: 'Entropy', sub: 'the spreading of matter and energy',
    body: `
      <p class="lede"><b>Entropy</b>, <i>S</i>, measures how dispersed a system’s matter and energy are: how many ways, called <b>microstates</b>, its particles and their energy can be arranged with the same total energy.</p>
      <p>Let the ${M.NGAS} gas particles at the bottom left into twice the volume. Each particle now has twice as many places to be, so there are 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} times as many arrangements. The chance of finding all ${M.NGAS} back in the left half at one moment is 1 in ${M.WAYS.toLocaleString('en-US')}. Gases spread out because spread-out arrangements vastly outnumber gathered ones.</p>
      <p>Entropy increases when</p>
      <table class="data">
        <tr><th>change</th><th>why</th></tr>
        <tr><td>solid → liquid → gas</td><td>particles gain freedom to move: <i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>a gas expands</td><td>more volume to spread into</td></tr>
        <tr><td>temperature rises</td><td>particles have a wider spread of kinetic energies</td></tr>
        <tr><td>a reaction makes more moles of gas</td><td>gas particles are by far the most dispersed</td></tr>
      </table>
      <p>So CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) has Δ<i>S</i> &gt; 0 (a gas from a solid), and N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) has Δ<i>S</i> &lt; 0 (4 mol of gas become 2).</p>`,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: 'More room, more arrangements',
  },
  {
    kicker: '9.2', title: 'Absolute entropy and entropy change', sub: 'ΔS° = ΣS°(products) − ΣS°(reactants)',
    body: `
      <p class="lede">A perfect crystal at 0 K has one arrangement and zero entropy. Every substance above 0 K has a positive <b>standard molar entropy</b>, <i>S</i>°, in J/(mol·K).</p>
      <p>The red point follows water as it warms. <i>S</i>° climbs steadily within each phase and jumps at each phase change: by Δ<i>S</i><sub>fus</sub> = Δ<i>H</i><sub>fus</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K) on melting, and by ${M.dSvap.toFixed(1)} J/(mol·K) on boiling. Boiling spreads the particles far more than melting does.</p>
      <p>Unlike Δ<i>H</i><sub>f</sub>°, an element’s <i>S</i>° is not zero. With the table, a reaction’s entropy change is products minus reactants, each times its coefficient:</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>Negative, as 9.1 predicted: four moles of gas become two.</p>`,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: 'The entropy of water, 0 to 600 K',
  },
  {
    kicker: '9.3', title: 'Gibbs free energy', sub: 'ΔG° = ΔH° − TΔS°',
    body: `
      <p class="lede">A process is <b>thermodynamically favored</b> when Δ<i>G</i>° &lt; 0, where the <b>Gibbs free energy</b> change combines both drives:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>Releasing heat (Δ<i>H</i>° &lt; 0) and spreading out (Δ<i>S</i>° &gt; 0) both make Δ<i>G</i>° negative. Temperature sets how much the entropy term counts:</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>favored</th></tr>
        <tr><td>−</td><td>+</td><td>at all <i>T</i></td></tr>
        <tr><td>+</td><td>−</td><td>at no <i>T</i></td></tr>
        <tr><td>−</td><td>−</td><td>at low <i>T</i></td></tr>
        <tr><td>+</td><td>+</td><td>at high <i>T</i></td></tr>
      </table>
      <p><b>Example.</b> Limestone, CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g), has Δ<i>H</i>° = ${sg(M.DH)} kJ and Δ<i>S</i>° = ${sg(M.DS)} J/K. Convert J to kJ first. At 298 K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>Positive: not favored at 298 K.</p>
      <p>It becomes favored above the temperature where Δ<i>G</i>° = 0, <i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K, assuming Δ<i>H</i>° and Δ<i>S</i>° do not change much with <i>T</i>. That is why lime kilns run hot. Δ<i>G</i>° can also come from tables: Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(products) − ΣΔ<i>G</i><sub>f</sub>°(reactants).</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: 'ΔG° against temperature',
  },
  {
    kicker: '9.4', title: 'Thermodynamic and kinetic control', sub: 'favored is not the same as fast',
    body: `
      <p class="lede">Δ<i>G</i>° says whether a process can go, not how fast. A favored process that does not happen at a measurable rate is under <b>kinetic control</b>: its activation energy is too high.</p>
      <p>In the figure the products lie below the reactants, so Δ<i>G</i>° &lt; 0. But the red reactants rock in their well and never reach the top of the barrier: at this temperature almost no collisions have energy <i>E</i><sub>a</sub>. On a catalyzed path (blue) the barrier is lower and the reaction runs. The catalyst changes the rate only; Δ<i>G</i>° and <i>K</i> are the same on both paths.</p>
      <p><b>Examples.</b> Diamond turning into graphite has Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol, yet diamonds last. A mixture of methane and oxygen is stable for years, though combustion is strongly favored, until a spark supplies the activation energy.</p>
      <p>The converse does not hold: a process with Δ<i>G</i>° &gt; 0 is not made to go by a catalyst. It needs outside energy (9.7).</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: 'Favored, but stuck',
  },
  {
    kicker: '9.5', title: 'Free energy and equilibrium', sub: 'ΔG° = −RT ln K',
    body: `
      <p class="lede">A reaction mixture runs downhill in <i>G</i> until it reaches the minimum: the equilibrium mixture. Δ<i>G</i>° decides where that minimum lies.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>at equilibrium</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>mostly products</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>comparable amounts</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>mostly reactants</td></tr>
      </table>
      <p>In the figure, as Δ<i>G</i>° for A ⇌ B is swept, the minimum (black) slides between all-A and all-B. At 298 K, <i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol, so <i>K</i> changes tenfold for every ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol of Δ<i>G</i>°. A Δ<i>G</i>° of a few kJ gives a <i>K</i> near 1; tens of kJ give a <i>K</i> far from 1.</p>
      <p><b>Example.</b> N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g), Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol. With <i>R</i> in J, Δ<i>G</i>° must be in J:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° fixes <i>K</i>; Δ<i>G</i> (no degree sign) depends on where the mixture is now. If <i>Q</i> &lt; <i>K</i>, Δ<i>G</i> &lt; 0 and the forward reaction runs; at equilibrium, <i>Q</i> = <i>K</i> and Δ<i>G</i> = 0.</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: 'The minimum of G is equilibrium',
  },
  {
    kicker: '9.6', title: 'Free energy of dissolution', sub: 'why some salts dissolve and some do not',
    body: `
      <p class="lede">Dissolving is a process like any other: it is favored when Δ<i>G</i>° &lt; 0, and both enthalpy and entropy have a say.</p>
      <p><b>Enthalpy.</b> Separating the ions of the lattice, and pushing water molecules apart, takes energy. Water molecules gathering around each ion (ion–dipole attractions) releases energy. The two are similar in size, so Δ<i>H</i>° of solution can be small and of either sign, and hard to predict.</p>
      <p><b>Entropy.</b> Ions leaving an ordered crystal for the whole solution increases entropy. But each ion holds a shell of water molecules in place, which decreases it, most for small, highly charged ions. The net Δ<i>S</i>° can be either sign too.</p>
      <p><b>Example.</b> NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Dissolving salt is slightly endothermic; the entropy gain makes it favored. In the figure the solution is saturated: ions leave the lattice and return at the same rate.</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: 'Salt dissolving in water',
  },
  {
    kicker: '9.7', title: 'Coupled reactions', sub: 'a favored reaction can drive an unfavoured one',
    body: `
      <p class="lede">A reaction with Δ<i>G</i>° &gt; 0 can be made to go by coupling it to one with a larger negative Δ<i>G</i>°, through a shared intermediate. Free energies of reactions that add up, add up.</p>
      <p>Copper can be extracted from Cu<sub>2</sub>S, but not by heating it alone:</p>
      <table class="data">
        <tr><th>reaction</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>Sulfur, made in the first step and used in the second, is the common intermediate; it cancels when the reactions are added. The overall reaction is favored. Since <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>, adding Δ<i>G</i>° values multiplies the <i>K</i> values.</p>
      <p>Living cells couple the same way: making glutamine from glutamate (Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol) is paired with ATP hydrolysis (${sg(M.ATP.atp)}), for ${sg(M.ATP.glu + M.ATP.atp)} overall. An outside energy source can also drive an unfavoured process: light in photosynthesis, an electric current in electrolysis (9.11).</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: 'Uphill, paid for by downhill',
  },
  {
    kicker: '9.8', title: 'Galvanic and electrolytic cells', sub: 'redox reactions split in two',
    body: `
      <p class="lede">In an electrochemical cell, oxidation and reduction happen at separate electrodes, and electrons pass between them through a wire.</p>
      <p><b>Oxidation</b> (loss of electrons) happens at the <b>anode</b>; <b>reduction</b> (gain) at the <b>cathode</b>. In the external wire, electrons always flow from anode to cathode.</p>
      <p>In this <b>galvanic</b> (voltaic) cell the reaction is favored, so it runs by itself and does electrical work:</p>
      <table class="data">
        <tr><td>anode (zinc)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>the electrode loses mass</td></tr>
        <tr><td>cathode (copper)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>copper plates out; the blue fades</td></tr>
      </table>
      <p>Without the <b>salt bridge</b> charge would pile up (positive ions in the anode beaker, too few in the cathode beaker) and the current would stop at once. Its ions move to balance it: anions (NO<sub>3</sub><sup>−</sup>) toward the anode, cations (K<sup>+</sup>) toward the cathode.</p>
      <p>In an <b>electrolytic</b> cell an external source forces an unfavoured reaction (9.11). The names keep their meaning, oxidation at the anode, but the signs flip: in a galvanic cell the anode is the negative electrode; in an electrolytic cell it is connected to the positive terminal.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: 'Oxidation here, reduction there',
  },
  {
    kicker: '9.9', title: 'Cell potential and free energy', sub: 'ΔG° = −nFE°',
    body: `
      <p class="lede">A cell’s standard potential is how strongly the cathode’s half-reaction pulls electrons, less how strongly the anode’s does:</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>Both are taken from a table of standard <b>reduction</b> potentials. The higher rung is reduced; the lower is the anode, and its half-reaction runs backward. A potential is not multiplied when a half-reaction is: it is a property of the substance, not of how much of it there is.</p>
      <p>A positive <i>E</i>°<sub>cell</sub> means a favored reaction, a galvanic cell:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>with <i>n</i> the moles of electrons transferred and <i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>, the charge of a mole of electrons.</p>
      <p><b>Example.</b> Zn | Cu: <i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V, <i>n</i> = 2.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>cell</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>galvanic</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>needs a source: electrolytic</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: 'Standard reduction potentials',
  },
  {
    kicker: '9.10', title: 'Cell potential under nonstandard conditions', sub: 'a battery runs down',
    body: `
      <p class="lede"><i>E</i>° is the potential at 1 M and 1 atm. Away from that, the cell potential depends on the reaction quotient, by the <b>Nernst equation</b>:</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>For Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, <i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]. Reason with Le Chatelier: more reactant (<i>Q</i> &lt; 1) pushes harder, <i>E</i> &gt; <i>E</i>°; more product (<i>Q</i> &gt; 1), <i>E</i> &lt; <i>E</i>°.</p>
      <p><b>Example.</b> [Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M, [Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M, so <i>Q</i> = ${M.NEX.zn / M.NEX.cu}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>As the cell runs, Zn<sup>2+</sup> builds up and Cu<sup>2+</sup> runs out, so <i>Q</i> rises and <i>E</i> falls. The red point follows a cell that starts at [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M. When <i>Q</i> reaches <i>K</i>, <i>E</i> = 0 and Δ<i>G</i> = 0: the cell is at equilibrium, a dead battery.</p>
      <p>A <b>concentration cell</b> has the same half-reaction on both sides, so <i>E</i>° = 0, yet it gives a voltage when the concentrations differ. The dilute side is the anode: oxidation there makes its ions more concentrated, and the cell runs until the two match.</p>`,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: 'E falls as Q climbs to K',
  },
  {
    kicker: '9.11', title: 'Electrolysis and Faraday’s law', sub: 'counting electrons with an ammeter and a clock',
    body: `
      <p class="lede">In <b>electrolysis</b> an external source pushes electrons through a cell the wrong way for the reaction, driving one with Δ<i>G</i>° &gt; 0. It must supply at least the size of <i>E</i>°<sub>cell</sub>, in practice more.</p>
      <p>In the figure the battery pulls electrons out of the left electrode, the anode, where copper is oxidised to Cu<sup>2+</sup>, and pushes them into the right electrode, the cathode, where Cu<sup>2+</sup> is reduced and plates out. Copper is refined and objects are electroplated this way.</p>
      <p>Charge is current times time, <i>q</i> = <i>It</i>, and every mole of electrons carries <i>F</i> coulombs. Then the half-reaction’s coefficients turn moles of electrons into moles of product.</p>
      <p><b>Example.</b> ${M.CU.I.toFixed(2)} A for ${M.CU.min.toFixed(1)} min through Cu<sup>2+</sup>(aq). Time in seconds:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>Two electrons per Cu<sup>2+</sup>; one per Ag<sup>+</sup>. The same current deposits twice as many moles of silver as of copper.</p>`,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: 'An electrolytic cell',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: 'The zinc anode. Zinc atoms give up two electrons each and leave as Zn²⁺ ions, so the electrode slowly loses mass and [Zn²⁺] rises.', facts: () => [['half-reaction', 'Zn → Zn²⁺ + 2e⁻'], ['E° (as reduction)', `${f(M.half('Zn').E)} V`], ['sign', 'negative electrode']] },
  cathode: { text: 'The copper cathode. Cu²⁺ ions from the solution take two electrons each and deposit as copper metal: the electrode gains mass and the blue solution pales.', facts: () => [['half-reaction', 'Cu²⁺ + 2e⁻ → Cu'], ['E°', `${f(M.half('Cu').E)} V`], ['sign', 'positive electrode']] },
  electrons: { text: 'Electrons leave the zinc, where they are released, and travel through the wire and meter to the copper, where they are taken up. Ions, not electrons, carry the charge through the solutions.', facts: () => [['direction', 'anode → cathode'], ['per Zn atom', '2 e⁻']] },
  meter: { text: 'The voltmeter reads the cell potential. With 1 M solutions at 25 °C it reads the standard potential.', facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ['ΔG° = −nFE°', `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: 'A tube of KNO₃ solution. Its ions keep both beakers neutral: NO₃⁻ moves toward the anode, where Zn²⁺ is being made; K⁺ toward the cathode, where Cu²⁺ is being used up.', facts: () => [['anions →', 'anode'], ['cations →', 'cathode']] },
  solid: { text: 'In a solid each particle vibrates about a fixed place in the lattice: few arrangements, low entropy.', facts: () => [['entropy', 'lowest']] },
  liquid: { text: 'A liquid’s particles are as close as a solid’s but slide past each other, so there are many more arrangements.', facts: () => [['entropy', 'higher than the solid']] },
  gashalf: { text: `${M.NGAS} gas particles confined to half the box by a wall.`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `The same ${M.NGAS} particles in twice the volume. Each has twice the room, so there are 2${sup(M.NGAS)} times as many arrangements: entropy is higher.`, facts: () => [['volume', '2V'], ['arrangements ×', M.WAYS.toLocaleString('en-US')], ['all on the left', `1 in ${M.WAYS.toLocaleString('en-US')}`]] },
  scurve: { text: 'The standard molar entropy of water from 0 K. It rises within each phase and jumps at 273 K and 373 K. (The ice segment is drawn as a straight line; the true curve starts flatter.)', facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: 'Total standard entropy of each side of N₂ + 3H₂ → 2NH₃, coefficients included. The products have less: ΔS° is negative.', facts: () => [['ΣS° reactants', `${M.SR.toFixed(1)} J/K`], ['ΣS° products', `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: 'ΔG° = ΔH° − TΔS° for the decomposition of limestone. Endothermic but entropy-driven: favored only above the crossing temperature.', facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: 'The other three sign cases, labeled (ΔH°, ΔS°). (−, +) is favored at every T; (+, −) at none; (−, −) only below its crossing.', facts: () => [['slope of each line', '−ΔS°'], ['value at T = 0', 'ΔH°']] },
  uncat: { text: 'The reaction’s own path. Products are lower in free energy, but the barrier is high: the reactants rock in their well and almost never get over. The reaction is under kinetic control.', facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', 'immeasurably slow']] },
  cat: { text: 'The path with a catalyst: a lower barrier, so particles get over often. The start and end are the same, so ΔG° and K are unchanged.', facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: 'The free energy of a mixture of A and B, from all A (left) to all B (right). Mixing lowers G, so the curve has a minimum between the ends: the equilibrium mixture.', facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ['fraction B at equilibrium', M.xiEq(g).toFixed(3)]]; } },
  klink: { text: 'ΔG° against log K at 298 K: a straight line through K = 1, ΔG° = 0. Negative ΔG°, K above 1.', facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['log K', f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: 'Na⁺ and Cl⁻ in a lattice, each surrounded by six of the other. Pulling ions out of it costs energy.', facts: () => [['lattice', 'endothermic to break']] },
  hydrated: { text: 'An ion that has left the lattice, held in a shell of water: the O ends face Na⁺, the H ends face Cl⁻. Forming the shell releases energy but orders the water.', facts: () => [['ΔH°soln (NaCl)', `${sg(M.NACL.dH)} kJ/mol`], ['TΔS° at 298 K', `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: 'Water molecules, polar: a partly negative O and two partly positive H.', facts: () => [] },
  uphill: { text: 'Cu₂S → 2Cu + S. Uphill in free energy: not favored alone.', facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: 'S + O₂ → SO₂. Steeply downhill. It consumes the sulfur the first step makes, which ties the two together.', facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: 'The sum of the two steps. The intermediate S cancels; ΔG° is the sum of the two ΔG° values.', facts: () => [['ΔG° net', `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: 'Standard reduction potentials, half-reactions written as reductions. Higher means a stronger oxidising agent on the left; lower, a stronger reducing agent on the right. 2H⁺/H₂ is the zero.', facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: 'The cell made from two rungs: the higher is reduced (cathode), the lower oxidised (anode). E°cell is the height between them, always positive for a galvanic cell.', facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [['anode | cathode', `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: 'The Nernst equation for the zinc–copper cell, against log Q. E = E° at Q = 1; E falls by 0.030 V for every tenfold rise in Q, reaching 0 at Q = K.', facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [['log Q', f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: 'Copper(II) sulfate solution. Cu²⁺ ions migrate to the negative cathode; SO₄²⁻ ions to the positive anode.', facts: () => [['ions', 'Cu²⁺, SO₄²⁻']] },
  eanode: { text: 'The anode, joined to the + terminal. Copper atoms are oxidised and dissolve: the electrode thins.', facts: () => [['half-reaction', 'Cu → Cu²⁺ + 2e⁻']] },
  ecath: { text: 'The cathode, joined to the − terminal. Cu²⁺ ions take electrons and deposit as copper: the electrode thickens.', facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ['copper plated', `${m.toFixed(3)} g`]]; } },
  ewire: { text: 'The battery pumps electrons out of the anode and into the cathode, against the direction the reaction would push them by itself.', facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: 'The external source. It must supply more than the size of E°cell to drive the unfavoured reaction.', facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};
