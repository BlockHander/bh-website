// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Chemical reactions', sub: 'equations and stoichiometry',
    body: `
      <p class="lede">In a chemical reaction, bonds break and new bonds form, so the atoms end up in new substances. No atom is created or destroyed: the same atoms are only regrouped.</p>
      <p>In the box, nitrogen and hydrogen molecules become ammonia. The balanced equation, ${ch('N2 + 3H2 -> 2NH3')}, says one N<sub>2</sub> reacts with three H<sub>2</sub> to make two NH<sub>3</sub>. The box starts with ${M.LIMIT.n2} N<sub>2</sub> and ${M.LIMIT.h2} H<sub>2</sub>. The hydrogen runs out after ${M.LIMIT_NH3} NH<sub>3</sub> have formed, and ${M.LIMIT_N2_LEFT} N<sub>2</sub> is left with nothing to react with.</p>
      <p>This chapter tells chemical changes from physical ones, writes reactions as the ions that actually react, and reads particle diagrams. It uses the coefficients of an equation to calculate amounts, in grams, in liters of gas and in titrations. It ends with the three types of reaction on the AP exam: precipitation, acid–base (a proton moves) and redox (electrons move).</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: 'Nitrogen and hydrogen make ammonia',
  },
  {
    kicker: '4.1', title: 'Evidence of a reaction', sub: 'a new substance, or the same one changed',
    body: `
      <p class="lede">A <b>physical change</b> alters a substance’s form, such as its state, shape or size, but not its identity. A <b>chemical change</b> makes new substances with new properties.</p>
      <p>In the left beaker, ice melts. Liquid water is still H<sub>2</sub>O, and freezing it gives the ice back. In the right beaker, magnesium ribbon fizzes in hydrochloric acid and slowly disappears. The bubbles are hydrogen, a gas that was not there before: ${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}.</p>
      <p>Signs that a reaction may have happened are a gas, a solid forming from two solutions (a <b>precipitate</b>), a color change, light, or a change in temperature. Each sign also has a physical look-alike, so no single observation proves a reaction. The proof is a new substance.</p>
      <table class="data">
        <tr><th>observation</th><th>a chemical change</th><th>a physical look-alike</th></tr>
        <tr><td>gas forms</td><td>Mg in acid gives H<sub>2</sub></td><td>water boils</td></tr>
        <tr><td>solid forms</td><td>Ag<sup>+</sup> + Cl<sup>−</sup> give AgCl</td><td>salt crystallizes as water evaporates</td></tr>
        <tr><td>temperature changes</td><td>methane burns</td><td>steam condenses and warms its surroundings</td></tr>
        <tr><td>color changes</td><td>blue Cu<sup>2+</sup> fades as zinc reacts with it</td><td>gray solid iodine sublimes to violet vapor</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: 'Melting and fizzing',
  },
  {
    kicker: '4.2', title: 'Net ionic equations', sub: 'only the ions that react',
    body: `
      <p class="lede">Many reactions happen between ions in water. A net ionic equation shows only the ions that change.</p>
      <p>Mixing silver nitrate and sodium chloride solutions makes a white solid. The <b>molecular equation</b> writes each compound whole:</p>
      <div class="eq">${ch('AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)')}</div>
      <p>Soluble ionic compounds, strong acids and strong bases are <b>strong electrolytes</b>: in water they exist as separate ions. The <b>complete ionic equation</b> writes them that way:</p>
      <div class="eq">${ch('Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)')}</div>
      <p>Na<sup>+</sup> and NO<sub>3</sub><sup>−</sup> appear unchanged on both sides. These <b>spectator ions</b> cancel, which leaves the <b>net ionic equation</b>:</p>
      <div class="eq">${ch('Ag^+(aq) + Cl^-(aq) -> AgCl(s)')}</div>
      <p>In the figure, the red Ag<sup>+</sup> and ink Cl<sup>−</sup> pair up and settle as a lattice. The blue Na<sup>+</sup> and paper NO<sub>3</sub><sup>−</sup> keep drifting.</p>
      <p>Keep as whole formulas anything that is not a strong electrolyte in solution: solids, liquids, gases, and weak acids and bases. For acetic acid with sodium hydroxide, the net ionic equation is ${ch('CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)')}. All salts of Na<sup>+</sup>, K<sup>+</sup>, NH<sub>4</sub><sup>+</sup> and NO<sub>3</sub><sup>−</sup> are soluble; the exam gives any other solubility you need. A net ionic equation must balance both atoms and charge.</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: 'A precipitate forms; spectators drift',
  },
  {
    kicker: '4.3', title: 'Representations of reactions', sub: 'particle diagrams and balanced equations',
    body: `
      <p class="lede">A balanced equation and a particle diagram show the same thing: which particles react, in what ratio, and that every atom is still there afterwards.</p>
      <p>Carbon monoxide burns: ${ch('2CO(g) + O2(g) -> 2CO2(g)')}. The coefficients are a ratio of particles, 2 : 1 : 2, so the box holds ${M.MIX.co} CO and ${M.MIX.o2} O<sub>2</sub> and makes ${M.MIX_CO2} CO<sub>2</sub>. Each O<sub>2</sub> splits, and its two atoms go to two different CO<sub>2</sub> molecules.</p>
      <table class="data">
        <tr><th></th><th>C atoms</th><th>O atoms</th></tr>
        <tr><td>before: ${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>after: ${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>Because atoms are conserved, so is mass. ${M.MIX.co} mol of CO and ${M.MIX.o2} mol of O<sub>2</sub> weigh ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g. ${M.MIX_CO2} mol of CO<sub>2</sub> weighs ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g.</p>
      <p>To balance an equation, change only the coefficients and use the lowest whole numbers. Changing a subscript changes the substance: CO<sub>2</sub> is not CO. In a particle diagram, draw the products with the same atoms, and include any reactant left over.</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: '2CO + O₂ → 2CO₂, atom by atom',
  },
  {
    kicker: '4.4', title: 'Physical and chemical changes', sub: 'attractions between particles, or bonds within them',
    body: `
      <p class="lede">At the particle level, a <b>chemical process</b> breaks and forms chemical bonds. A <b>physical process</b>, such as a phase change, changes only the attractions between particles.</p>
      <p>On the left, water boils. Each H<sub>2</sub>O molecule leaves the liquid whole: hydrogen bonds between molecules are overcome, and every O–H bond survives. On the right, water decomposes, ${ch('2H2O -> 2H2 + O2')}. O–H bonds break, and H–H and O=O bonds form.</p>
      <p>The energies show the difference. Vaporizing a mole of water takes ${M.PHASE_E.vap} kJ. Breaking both O–H bonds in a mole of water molecules takes about 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ, over twenty times more. Bonds within a molecule are much stronger than the attractions between molecules.</p>
      <p>Some processes are not clear-cut. When NaCl dissolves, ionic bonds between Na<sup>+</sup> and Cl<sup>−</sup> break and new ion–dipole attractions to water form. You could argue that this is a physical change, because evaporating the water gives back NaCl, or a chemical one, because bonds break. A good answer gives the argument, not just the label.</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: 'Boiling and decomposing water',
  },
  {
    kicker: '4.5', title: 'Stoichiometry', sub: 'amounts from mole ratios',
    body: `
      <p class="lede">The coefficients of a balanced equation are mole ratios. To find one amount from another, go through moles: mass → moles → ratio → moles → mass.</p>
      <p><b>Limiting reactant.</b> ${S.mN2.toFixed(1)} g of N<sub>2</sub> and ${S.mH2.toFixed(2)} g of H<sub>2</sub> react: ${ch('N2 + 3H2 -> 2NH3')}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>The N<sub>2</sub> would need 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol of H<sub>2</sub>, and only ${M.STO_n.H2.toFixed(3)} mol is there. H<sub>2</sub> is the <b>limiting reactant</b>: it runs out first and sets how much product forms. N<sub>2</sub> is in <b>excess</b>, like the leftover molecule in the box.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g is the <b>theoretical yield</b>. If ${S.actual.toFixed(1)} g is actually collected, the <b>percent yield</b> is ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%. Left over: ${M.STO_left.toFixed(1)} g of N<sub>2</sub>.</p>
      <p><b>With a gas.</b> The ${G.mMg} g of Mg from page 4.1 is ${M.GAS_nH2.toFixed(4)} mol, and it gives ${M.GAS_nH2.toFixed(4)} mol of H<sub>2</sub> (1 : 1). At ${G.T} K and ${G.P.toFixed(2)} atm, ${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}. For solutions, moles = molarity × volume in liters.</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: 'Hydrogen runs out first',
  },
  {
    kicker: '4.6', title: 'Introduction to titration', sub: 'finding a concentration',
    body: `
      <p class="lede">A <b>titration</b> finds the amount of a substance, the <b>analyte</b>, by adding a solution of known concentration, the <b>titrant</b>, until it has reacted exactly.</p>
      <p>The burette holds ${T.cB.toFixed(3)} M NaOH. The flask holds ${T.Va.toFixed(2)} mL of HCl of unknown concentration, with a few drops of the indicator phenolphthalein. Each drop of base neutralizes some acid: ${ch('H^+(aq) + OH^-(aq) -> H2O(l)')}.</p>
      <p>The <b>equivalence point</b> is reached when the moles of OH<sup>−</sup> added equal the moles of H<sup>+</sup> that were in the flask. The indicator turns pink at the <b>endpoint</b>, which a good indicator places very close to the equivalence point. Here the endpoint came at ${T.Veq.toFixed(2)} mL:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>The graph shows the moles. The acid left (ink) falls in a straight line to zero at ${T.Veq.toFixed(2)} mL. After that, extra OH<sup>−</sup> (blue) builds up with nothing to react with.</p>
      <p>Mind the ratio. A diprotic acid such as H<sub>2</sub>SO<sub>4</sub> needs two OH<sup>−</sup> for each acid molecule.</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: 'NaOH into HCl, to the endpoint',
  },
  {
    kicker: '4.7', title: 'Types of chemical reactions', sub: 'precipitation, acid–base, redox',
    body: `
      <p class="lede">AP Chemistry sorts reactions by what is transferred or formed: an insoluble solid, a proton, or electrons.</p>
      <table class="data">
        <tr><th>type</th><th>what happens</th><th>example</th></tr>
        <tr><td>precipitation</td><td>ions in solution combine into an insoluble solid</td><td>${ch('Ag^+ + Cl^- -> AgCl(s)')}</td></tr>
        <tr><td>acid–base</td><td>a proton, H<sup>+</sup>, moves from an acid to a base</td><td>${ch('HCl + NH3 -> NH4^+ + Cl^-')}</td></tr>
        <tr><td>redox</td><td>electrons move; oxidation numbers change</td><td>${ch('Zn + Cu^2+ -> Zn^2+ + Cu')}</td></tr>
      </table>
      <p>The figure burns methane: ${ch('CH4 + 2O2 -> CO2 + 2H2O')}. <b>Combustion</b> is a redox reaction. Carbon goes from −4 in CH<sub>4</sub> to +4 in CO<sub>2</sub>, so it is oxidized. Oxygen goes from 0 in O<sub>2</sub> to −2, so it is reduced.</p>
      <p>Some quick tests help. If an element appears uncombined on one side and in a compound on the other, the reaction is redox. If a solid forms from two solutions and no oxidation number changes, it is a precipitation. If H<sup>+</sup> moves, as when an acid meets a hydroxide, carbonate or ammonia, it is acid–base.</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: 'Methane burns: a redox reaction',
  },
  {
    kicker: '4.8', title: 'Introduction to acid–base reactions', sub: 'Brønsted–Lowry: a proton changes hands',
    body: `
      <p class="lede">A <b>Brønsted–Lowry acid</b> donates a proton (H<sup>+</sup>). A <b>Brønsted–Lowry base</b> accepts one, using a lone pair of electrons.</p>
      <p>Ammonia in water:</p>
      <div class="eq">${ch('NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)')}</div>
      <p>Water gives a proton to ammonia, so water is the acid and ammonia is the base. The nitrogen’s lone pair (the blue lobe) becomes the new N–H bond. The reverse reaction is also a proton transfer: NH<sub>4</sub><sup>+</sup> gives it back to OH<sup>−</sup>. The two-way arrow shows that both directions happen, and in fact most of the ammonia stays as NH<sub>3</sub>.</p>
      <p>An acid and the base it becomes after losing H<sup>+</sup> are a <b>conjugate acid–base pair</b>; they differ by exactly one H<sup>+</sup>. Here the pairs are H<sub>2</sub>O/OH<sup>−</sup> and NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>.</p>
      <p>Water can also act as a base. With HCl, water accepts the proton: ${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}. A species that can either donate or accept a proton, such as H<sub>2</sub>O or HCO<sub>3</sub><sup>−</sup>, is <b>amphoteric</b>. In water, “H<sup>+</sup>” means H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: 'A proton changes hands',
  },
  {
    kicker: '4.9', title: 'Oxidation–reduction (redox) reactions', sub: 'electrons change hands',
    body: `
      <p class="lede"><b>Oxidation</b> is the loss of electrons. <b>Reduction</b> is the gain of electrons. They always happen together, and every electron lost by one species is gained by another.</p>
      <p>A strip of zinc in blue copper(II) sulfate solution. Each zinc atom at the surface gives two electrons to a Cu<sup>2+</sup> ion. The zinc leaves as Zn<sup>2+</sup>, and copper metal (ink in the figure) is left on the strip:</p>
      <div class="eq">${ch('Zn(s) -> Zn^2+(aq) + 2e^-')}&emsp;oxidation<br>${ch('Cu^2+(aq) + 2e^- -> Cu(s)')}&emsp;reduction</div>
      <p>Cu<sup>2+</sup> is the <b>oxidizing agent</b>: it takes the electrons and is reduced. Zn is the <b>reducing agent</b>: it gives the electrons and is oxidized.</p>
      <p><b>Oxidation numbers</b> track electrons. They are bookkeeping, not real charges. An uncombined element is 0, and a monatomic ion is its charge. In compounds, F is −1, H is +1 with nonmetals, and O is usually −2. The numbers add up to the charge of the species. In MnO<sub>4</sub><sup>−</sup>: Mn + 4(−2) = −1, so Mn is +7. Oxidation raises an oxidation number; reduction lowers it.</p>
      <p><b>Balancing in acid.</b> Balance each half-reaction for its atoms, then add H<sub>2</sub>O to balance O, H<sup>+</sup> to balance H, and electrons to balance charge. Then multiply the halves so the electrons cancel. Mn goes from +7 to +2 and takes ${M.MNO4.e} e<sup>−</sup>; each Fe<sup>2+</sup> gives one, so ${M.MNO4.Fe} are needed:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>`,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: 'Zinc gives electrons to copper(II)',
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: 'An ice cube melting in water. The molecules stay H₂O; only the arrangement changes from a rigid lattice to a liquid. Freezing reverses it: a physical change.', facts: s => [['melted', P(M.evid(s.c))], ['substance', 'H₂O before and after']] },
  mg: { text: 'A magnesium ribbon in hydrochloric acid. The metal disappears because Mg atoms become Mg²⁺ ions in solution, a new substance: a chemical change (and a redox reaction).', facts: s => [['reacted', P(M.evid(s.c))], ['H₂ released', `${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol of ${(1000 * M.GAS_nH2).toFixed(1)}`]] },
  bubbles: { text: 'Hydrogen gas, made by the reaction. A gas forming is evidence of a reaction, but not proof: boiling water bubbles too. Here the gas is a new substance, H₂.', facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g Mg`], ['volume at 298 K, 1 atm', `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: 'Ag⁺ and Cl⁻, the ions that react. They meet and lock into the solid AgCl, which settles. The net ionic equation is Ag⁺(aq) + Cl⁻(aq) → AgCl(s).', facts: s => [['AgCl units formed', `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: 'Na⁺ and NO₃⁻ are spectator ions. They are in solution before and after the reaction, unchanged, so they cancel from the net ionic equation.', facts: () => [['Na⁺', `${M.IONIC.pairs}, free throughout`], ['NO₃⁻', `${M.IONIC.pairs}, free throughout`]] },
  co: { text: 'Carbon monoxide molecules. Each keeps its C and O and gains one more O atom from an O₂.', facts: s => [['CO₂ formed', `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ['C atoms', `${M.MIX.co} before and after`]] },
  o2: { text: 'Oxygen molecules. Each O₂ splits; its two atoms join two different CO molecules. That is why one O₂ goes with two CO in the equation.', facts: () => [['O atoms', `${M.MIX.co + 2 * M.MIX.o2} before, ${2 * M.MIX_CO2} after`], ['ratio CO : O₂ : CO₂', '2 : 1 : 2']] },
  boil: { text: 'Water boiling. Whole H₂O molecules leave the liquid; the hydrogen bonds between them are overcome and no covalent bond breaks. A physical change.', facts: s => [['in the vapor', `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ['ΔH vaporization', `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: 'Water decomposing (as in electrolysis). O–H bonds break and H–H and O=O bonds form: new substances, a chemical change.', facts: s => [['products formed', `${M.formed(s.c, 6)} of 6 (4 H₂, 2 O₂)`], ['O–H bond enthalpy', `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: 'Nitrogen that reacts. Each N₂ supplies the N for two NH₃.', facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [['NH₃ formed', `${k} of ${M.LIMIT_NH3}`], ['N₂ used', `${k / 2}`]]; } },
  h2: { text: 'Hydrogen, the limiting reactant. Three H₂ for every N₂ means the nine H₂ are enough for only three N₂.', facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [['H₂ used', `${1.5 * k} of ${M.LIMIT.h2}`], ['needed for all four N₂', `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: 'The excess reactant: one N₂ left over once the hydrogen is gone. The amount of product is set by the limiting reactant, not by this one.', facts: () => [['left over', `${M.LIMIT_N2_LEFT} N₂`], ['in the gram example', `${M.STO_left.toFixed(1)} g N₂`]] },
  burette: { text: `The burette delivers the titrant, ${M.TITR.cB.toFixed(3)} M NaOH, and is read to 0.01 mL. The volume used is the final reading minus the initial one.`, facts: s => { const v = M.titrV(s.c); return [['NaOH added', `${v.toFixed(2)} mL`], ['OH⁻ added', `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `The analyte: ${M.TITR.Va.toFixed(2)} mL of HCl with phenolphthalein, which is colorless in acid and pink in base. It turns at the endpoint.`, facts: s => { const v = M.titrV(s.c); return [['H⁺ left', `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: 'Moles against volume of base. The acid falls by 0.100 mmol per mL added and reaches zero at the equivalence point; after it, OH⁻ accumulates.', facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ['acid left', `${M.acidLeft(v).toFixed(3)} mmol`], ['OH⁻ in excess', `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: 'Methane, the fuel. Its carbon is oxidized, from −4 to +4; its hydrogen stays +1 and ends up in water.', facts: s => [['products formed', `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: 'Oxygen, the oxidizing agent. Each O atom goes from 0 in O₂ to −2 in CO₂ or H₂O: it is reduced.', facts: () => [['O', '0 → −2'], ['O₂ per CH₄', '2']] },
  water: { text: 'Water as an acid: it donates H⁺ to ammonia and becomes its conjugate base, OH⁻.', facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', 'H₂O / OH⁻']] },
  ammonia: { text: 'Ammonia as a base: the lone pair on N accepts H⁺, making the conjugate acid NH₄⁺.', facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', 'NH₄⁺ / NH₃']] },
  proton: { text: 'The proton, H⁺: a hydrogen atom without its electron. Brønsted–Lowry acid–base reactions are its transfer from one species to another, in either direction.', facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: 'Zinc metal, the reducing agent. Each surface atom loses two electrons and leaves as Zn²⁺(aq): oxidized, 0 → +2.', facts: s => [['Zn²⁺ formed', `${M.redoxDone(s.c)}`]] },
  copper: { text: 'Copper(II) ions, the oxidizing agent (they make the solution blue). Each gains two electrons and becomes copper metal: reduced, +2 → 0.', facts: s => [['Cu deposited', `${M.redoxDone(s.c)}`]] },
  electrons: { text: 'Electrons move straight from Zn to Cu²⁺ where they touch: two lost by each Zn, two gained by each Cu²⁺, so the totals always match.', facts: s => [['electrons transferred', `${2 * M.redoxDone(s.c)}`]] },
};
