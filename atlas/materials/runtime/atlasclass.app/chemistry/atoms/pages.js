// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Atomic structure and properties', sub: 'the mole, the shell, the spectrum',
    body: `
      <p class="lede">Atoms are far too small to count one by one. Chemistry counts them by weighing, and explains what they do by where their electrons are.</p>
      <p>The figure is the <b>shell model</b> of an atom. The nucleus holds the protons (red) and the neutrons. The electrons sit in shells around it, held by their attraction to the nucleus. As the figure adds one proton and one electron at a time, it runs from hydrogen, <i>Z</i> = 1, to calcium, <i>Z</i> = 20.</p>
      <p>Electrons in the outermost shell are the <b>valence electrons</b> (red). They are the ones an atom loses, gains or shares, so they decide how an element behaves.</p>
      <p>This chapter counts atoms with the mole, reads isotopes from a mass spectrum and works out the composition of compounds and mixtures. Then it builds atoms shell by shell with Coulomb’s law, checks the shells against photoelectron spectra, and explains the periodic trends and the charges of ions.</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: 'An atom, built up one electron at a time',
  },
  {
    kicker: '1.1', title: 'Counting atoms by weighing', sub: 'moles and molar mass',
    body: `
      <p class="lede">Each pan receives the same number of atoms, carbon on the left and magnesium on the right. The magnesium pan always weighs ${f(A.Mg / A.C)} times as much.</p>
      <p>Atoms have tiny masses, so they are measured in <b>atomic mass units</b> (amu): 1 amu = ${sci(M.AMU_G, 5)} g. An average carbon atom has a mass of ${A.C} amu, and an average magnesium atom ${A.Mg} amu.</p>
      <p>A <b>mole</b> is ${sci(M.NA, 4)} particles, <b>Avogadro’s number</b> <i>N</i><sub>A</sub>. It is chosen so that a mole of atoms has a mass in grams equal to the mass of one atom in amu. That mass is the <b>molar mass</b>: ${A.C} g/mol for carbon and ${A.Mg} g/mol for magnesium.</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>Here <i>n</i> is the amount in moles, <i>m</i> the mass, <i>M</i> the molar mass and <i>N</i> the number of particles. How many atoms are in ${f(M.EX1.g)} g of magnesium?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>A compound’s molar mass is the sum of its atoms’ molar masses: H<sub>2</sub>O is 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol.</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: 'Equal numbers of atoms, different masses',
  },
  {
    kicker: '1.2', title: 'Isotopes and average mass', sub: 'the mass spectrum of an element',
    body: `
      <p class="lede">Atoms of one element all have the same number of protons, but not always the same number of neutrons. These versions are <b>isotopes</b>, and they differ in mass.</p>
      <p>A <b>mass spectrum</b> of an element shows one peak for each isotope. A peak’s position is the isotope’s mass; its height is the isotope’s <b>relative abundance</b>, the percentage of the atoms that are that isotope. Magnesium has three:</p>
      <table class="data">
        <tr><th>isotope</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>mass (amu)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>abundance (%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>The <b>average atomic mass</b> on the periodic table is the mean over all the atoms, so each isotope counts by its abundance:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>In the figure the atoms are counted one at a time. Early on the peaks and the red average jump about; as the count grows they settle on the true spectrum and on ${M.MG_AVG.toFixed(2)} amu.</p>
      <p>No single magnesium atom has a mass of ${M.MG_AVG.toFixed(2)} amu: it is an average. The average lies closest to the most abundant isotope. Chlorine is ${M.CL_ISO[0].pct}% <sup>35</sup>Cl and ${M.CL_ISO[1].pct}% <sup>37</sup>Cl, so its average, ${M.CL_AVG.toFixed(2)} amu, sits much nearer 35 than 37.</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: 'The mass spectrum of magnesium',
  },
  {
    kicker: '1.3', title: 'Fixed composition', sub: 'mass percent and the empirical formula',
    body: `
      <p class="lede">A pure compound has the same composition in every sample: the same elements in the same proportion by mass. This is the <b>law of definite proportions</b>.</p>
      <p>The <b>mass percent</b> of an element in a compound is the mass of that element in one mole of the compound over the molar mass. For ethene, C<sub>2</sub>H<sub>4</sub>:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p>The <b>empirical formula</b> gives the simplest whole-number ratio of atoms. Ethene and cyclopropane, C<sub>3</sub>H<sub>6</sub>, both come apart into CH<sub>2</sub> units, so both have the empirical formula CH<sub>2</sub> and the same mass percents, ${M.PCT_C.toFixed(1)}% C and ${pctH.toFixed(1)}% H. Mass data alone find the empirical formula, not the molecular one.</p>
      <p>From mass percents back to a formula: take 100 g, so each percent is grams; convert to moles; divide by the smallest. A compound is ${M.EX3.pct.C}% C, ${M.EX3.pct.H}% H and ${M.EX3.pct.O}% O:</p>
      <table class="data">
        <tr><th></th><th>grams</th><th>moles</th><th>÷ smallest</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>The ratio is 1 : 2 : 1, so the empirical formula is CH<sub>2</sub>O. Glucose, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, has this composition.</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: 'Two compounds, one empirical formula',
  },
  {
    kicker: '1.4', title: 'Mixtures vary', sub: 'the composition of mixtures',
    body: `
      <p class="lede">A <b>mixture</b> is two or more substances that are not chemically combined. Unlike a pure compound, its composition can vary from sample to sample.</p>
      <p>The figure’s sample is a mixture of sodium chloride and potassium chloride. Each pure salt has its own fixed percent of chlorine by mass:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>As the mix changes, the percent of chlorine slides along a straight line between those two values. If <i>x</i> is the mass fraction of NaCl:</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>Elemental analysis runs this backwards. A sample is found to be ${f(M.EX4.pctCl, 1)}% Cl by mass. Then</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>so the sample is ${f(100 * M.EX4.x, 1)}% NaCl by mass. The same reasoning finds the purity of a sample: if an impurity contains none of the element measured, the impurity lowers its mass percent below the pure compound’s value.</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: 'A mixture whose composition drifts',
  },
  {
    kicker: '1.5', title: 'Electrons in shells', sub: 'Coulomb’s law and electron configuration',
    body: `
      <p class="lede">An atom is a small, dense, positive nucleus with negative electrons around it. The atomic number <i>Z</i> is the number of protons, and in a neutral atom it is also the number of electrons.</p>
      <p>What holds an electron is its electrostatic attraction to the nucleus. <b>Coulomb’s law</b> says the force between two charges grows with the charges and falls with the square of the distance between them:</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>So an electron is held more tightly, and takes more energy to remove, when the nucleus has more protons or when the electron is closer to it.</p>
      <p>Electrons occupy <b>shells</b> (<i>n</i> = 1, 2, 3, …) at increasing distance, and each shell has <b>subshells</b>: s holds 2 electrons, p holds 6. Electrons fill the lowest-energy subshells first (the <b>aufbau principle</b>), in the order 1s, 2s, 2p, 3s, 3p, 4s. The orbital diagram on the right shows each orbital as a box holding at most two electrons of opposite spin. The result is the <b>electron configuration</b>:</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>The inner, filled shells are the <b>core electrons</b>. They lie between the nucleus and the valence electrons and <b>shield</b> them: sodium’s one 3s electron feels its 11 protons partly canceled by 10 core electrons, so it is held loosely.</p>
      <p>An ion’s configuration follows from its electron count: Na<sup>+</sup> has 10 electrons, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>, and Cl<sup>−</sup> has 18, the configuration of argon.</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: 'Shells and subshells filling',
  },
  {
    kicker: '1.6', title: 'Measuring the shells', sub: 'photoelectron spectroscopy',
    body: `
      <p class="lede">Photoelectron spectroscopy (PES) tests the shell model directly. High-energy photons knock electrons out of atoms, and the energy each electron needed to escape is measured.</p>
      <p>That energy is the electron’s <b>binding energy</b>. The photon’s energy is known, so the electron’s kinetic energy as it leaves gives it: binding energy = photon energy − kinetic energy.</p>
      <p>Electrons in the same subshell have the same binding energy, so each subshell makes one peak. A peak’s <b>position</b> is its binding energy: how strongly that subshell is held. Its <b>height</b> is proportional to the number of electrons in it. Silicon:</p>
      <table class="data">
        <tr><th>subshell</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>binding energy (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>relative height</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Binding energy is plotted increasing to the left, and in the figure on a log scale so that 178 and 0.79 fit on one axis. Five peaks are five subshells, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>; the heights add to ${M.SI_ELECTRONS}, silicon’s atomic number.</p>
      <p>The spectrum follows Coulomb’s law. The 1s electrons are closest to the nucleus and unshielded, so their peak is far to the left. The same subshell sits at higher binding energy in an element with more protons: 1s is ${M.PES.Na[0][1]} MJ/mol in sodium and ${M.PES.Mg[0][1]} MJ/mol in magnesium.</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: 'The photoelectron spectrum of silicon',
  },
  {
    kicker: '1.7', title: 'Periodic trends', sub: 'size, ionization energy and electronegativity',
    body: `
      <p class="lede">Across a period atoms get smaller and hold their electrons more tightly. Down a group they get larger and hold them less tightly. Coulomb’s law and the shell model explain both.</p>
      <p><b>Across a period</b> each element has one more proton, but the new electron joins the same shell. The core is unchanged, so shielding barely changes, and the valence electrons are pulled in harder. <b>Down a group</b> each element adds a shell: the valence electrons are farther out and shielded by more core electrons.</p>
      <table class="data">
        <tr><th>period 3</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>radius (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p>The <b>atomic radius</b> falls across a period and rises down a group. The <b>first ionization energy</b>, the energy to remove one electron from a gaseous atom, does the opposite: it is lowest for the alkali metals and highest for the noble gases. Two small dips, at boron and at oxygen in period 2 (aluminum and sulfur in period 3), come from the subshell structure; the overall pattern is the Coulombic one.</p>
      <p><b>Electronegativity</b>, an atom’s pull on the electrons in a bond it shares, follows the ionization energy: it rises across a period and falls down a group, so fluorine is the most electronegative element. <b>Electron affinity</b>, the energy change when an atom gains an electron, also tends to grow more favorable across a period.</p>
      <p>Ions break from their atoms in size: a cation is smaller than its atom, having lost its outer electrons, and an anion is larger, its extra electron repelled by the rest.</p>`,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: 'Atomic radius and first ionization energy',
  },
  {
    kicker: '1.8', title: 'Valence electrons make ions', sub: 'charges and formulas of ionic compounds',
    body: `
      <p class="lede">Sodium has one valence electron and chlorine has seven. When they react, sodium loses its electron, chlorine gains it, and the two ions attract.</p>
      <p>For a main-group element the number of valence electrons follows from its group, and the typical charge of its ion follows from that. Metals lose their valence electrons; nonmetals gain enough to fill their valence shell. Either way the ion has the electron configuration of a noble gas.</p>
      <table class="data">
        <tr><th>group</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>valence electrons</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>ion</th><td>${ion('Na', 1)}</td><td>${ion('Mg', 2)}</td><td>${ion('Al', 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion('Cl', -1)}</td></tr>
      </table>
      <p>Sodium stops at +1 because its next electron is a core electron. Its first ionization energy is ${M.IE_NA[0]} kJ/mol, but its second is ${M.IE_NA[1]} kJ/mol: that electron is in the second shell, closer to the nucleus and unshielded by the 3s electron that left.</p>
      <p>The ions’ attraction is again Coulombic, and an ionic compound has no net charge, so its formula balances the charges: NaCl, MgCl<sub>2</sub>, Na<sub>2</sub>O, Al<sub>2</sub>O<sub>3</sub>. Elements in the same group form ions of the same charge and so compounds of the same form: Na<sub>2</sub>O and K<sub>2</sub>O, MgCl<sub>2</sub> and CaCl<sub>2</sub>.</p>
      <p>In the solid, ions of opposite charge surround each other in a <b>lattice</b>: in sodium chloride each Na<sup>+</sup> has six Cl<sup>−</sup> neighbors, and each Cl<sup>−</sup> six Na<sup>+</sup>.</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: 'An electron moves; two ions attract',
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: 'Two scales. Each pan sinks in proportion to the mass of its pile, so the magnesium pan always sinks about twice as far.', facts: s => { const n = M.moleN(s.c); return [['each pile', `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `Carbon atoms, average mass ${A.C} amu each. A mole of them has a mass of ${A.C} g. Each ball stands for ${M.MOLE.per} mol.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `Magnesium atoms, average mass ${A.Mg} amu each, so ${A.Mg} g per mole. The same number of atoms as the carbon pile, ${f(A.Mg / A.C)} times the mass.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ['mass ratio Mg : C', f(A.Mg / A.C)]]; } },
  peaks: { text: 'One peak per isotope of magnesium. As more atoms are counted the heights settle to the isotopes’ abundances.', facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} amu)`, t ? `${n[k]} of ${t} counted` : '—']); } },
  avg: { text: `The red line is the average mass of the atoms counted so far; the thin blue line is the average atomic mass, ${M.MG_AVG.toFixed(2)} amu. The average is weighted by abundance, so it lies near ²⁴Mg.`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [['ions counted', `${t}`], ['running average', t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ['average atomic mass', `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: 'Ethene, C₂H₄: two carbons joined by a double bond, two hydrogens on each. It comes apart into two CH₂ units.', facts: () => [['molar mass', `${f(M.molar(M.ETHENE))} g/mol`], ['empirical formula', 'CH₂'], ['% C', M.PCT_C.toFixed(1)]] },
  cyclo: { text: 'Cyclopropane, C₃H₆: a ring of three carbons, two hydrogens on each. Three CH₂ units: a different molecule with the same composition as ethene.', facts: () => [['molar mass', `${f(M.molar(M.CYCLO))} g/mol`], ['empirical formula', 'CH₂'], ['% C', M.PCT_C.toFixed(1)]] },
  massbar: { text: 'The mass of a CH₂ compound, split by element. Every sample of ethene, and every sample of cyclopropane, has this split: the law of definite proportions.', facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: 'A mixture of NaCl (red Na⁺) and KCl (blue K⁺) formula units, each with its Cl⁻. The numbers drift: a mixture has no fixed composition.', facts: s => { const k = M.mixK(s.c); return [['NaCl units', `${k}`], ['KCl units', `${M.MIX.units - k}`], ['NaCl by mass', `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `Percent Cl against percent NaCl by mass: a straight line from pure KCl (${M.CL_KCL.toFixed(2)} %) to pure NaCl (${M.CL_NACL.toFixed(2)} %). The red dot is the sample.`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [['NaCl by mass', `${F(100 * x, 1)} %`], ['Cl by mass', `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: 'Protons (red) and neutrons, packed into a nucleus about 10⁻¹⁵ m across, far smaller than the atom. The protons’ charge is what holds the electrons.', facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ['neutrons (most common isotope)', `${M.NEUTRONS[z]}`]]; } },
  core: { text: 'Core electrons fill the inner shells. They sit between the nucleus and the valence electrons and shield them from part of its charge.', facts: s => shellFacts(s, (z, sh, nv) => [['core electrons', `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ['shells filled', `${nv}`]]) },
  valence: { text: 'Valence electrons, in the outermost occupied shell. Farthest from the nucleus and shielded by the core, they are the most easily removed, and they take part in bonding.', facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]} (Z = ${z})`], ['valence shell', `n = ${nv + 1}`], ['valence electrons', `${sh[nv]}`]]) },
  orbitals: { text: 'Each box is an orbital, holding two electrons of opposite spin. Subshells fill in order of energy; within a p subshell the electrons spread one per box before they pair.', facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: 'A silicon atom: 14 electrons in three shells, 1s² 2s² 2p⁶ 3s² 3p². Each photon that strikes it knocks one electron out.', facts: () => [['configuration', '1s² 2s² 2p⁶ 3s² 3p²'], ['valence electrons', '4']] },
  photo: { text: 'Photons of known energy (red) come in; electrons (blue) come out. Each electron leaves with the photon’s energy minus its binding energy, so slow electrons were tightly bound.', facts: s => { const n = M.pesCounts(s.c); return [['electrons detected', `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: 'The photoelectron spectrum: one peak per subshell. Left to right: 1s, 2s, 2p, 3s, 3p. The 2p peak is three times the others: six electrons to their two.', facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}, ${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: 'Atoms to scale by covalent radius: periods 2 and 3 across, potassium and calcium below. Each shrinks across its row and grows down each column.', facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ['valence electrons', `${M.valence(e)}`], ['valence shell', `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: 'First ionization energy against atomic number. Peaks at the noble gases, troughs at the alkali metals, a sawtooth rising across each period.', facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `Sodium, 2, 8, 1. It loses its lone 3s electron (${M.IE_NA[0]} kJ/mol) and becomes Na⁺, with neon’s configuration and one shell fewer, so it is smaller.`, facts: () => [['atom radius', `${M.RADIUS.Na} pm`], ['Na⁺ radius', `${M.ION_R.Na} pm`]] },
  cl: { text: 'Chlorine, 2, 8, 7. It gains an electron to fill its third shell and becomes Cl⁻, with argon’s configuration; the extra electron makes it larger.', facts: () => [['atom radius', `${M.RADIUS.Cl} pm`], ['Cl⁻ radius', `${M.ION_R.Cl} pm`]] },
  transfer: { text: 'The electron that moves: sodium’s 3s electron, the one loosely held. It ends in chlorine’s third shell, completing it at eight.', facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? 'on sodium' : t < 4 ? 'crossing' : t < 5 ? 'on chlorine' : 'ions attracting']]; } },
  lattice: { text: 'Solid sodium chloride: Na⁺ (red) and Cl⁻ alternate in three directions, each ion with six neighbors of the opposite charge. The formula NaCl is the ratio, 1 : 1.', facts: () => [['ratio', 'Na⁺ : Cl⁻ = 1 : 1'], ['neighbors of each ion', '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs
