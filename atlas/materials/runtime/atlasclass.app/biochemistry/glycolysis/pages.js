// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Glycolysis', sub: 'glucose split, ATP made, NAD⁺ spent',
    body: `
      <p class="lede">Glycolysis splits one glucose into two pyruvates in ten steps, in the cytosol of nearly every cell on Earth. It needs no oxygen, and it pays out two ATP.</p>
      <p>The figure follows glucose’s six carbons (black) down the pathway. In the first five steps, the <b>preparatory phase</b>, the cell <i>spends</i> two ATP to put phosphates (red) on the sugar, then cuts it into two three-carbon halves. In the last five, the <b>payoff phase</b>, each half is oxidized and yields two ATP, so four in all, and one NADH.</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>This chapter starts with the free-energy bookkeeping that makes metabolism run, then walks the pathway, finds the three steps that set its direction and its speed, follows what happens to NADH when there is no oxygen, and ends with the pathway that runs the other way: <b>gluconeogenesis</b>.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: 'Glucose, down ten steps',
  },
  {
    kicker: '4.1', title: 'Free energy and ATP', sub: 'ΔG = ΔG°′ + RT ln Q',
    body: `
      <p class="lede">A reaction runs forward only if its free-energy change is negative. In a cell, that change depends on concentrations, not just on the standard value in a table.</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′° is the change under biochemical standard conditions (1 M of everything, pH 7). <i>Q</i> is the ratio of products to reactants actually present. At equilibrium Δ<i>G</i> = 0.</p>
      <p><b>ATP</b> carries free energy between reactions. Removing its terminal (γ) phosphate releases a lot: Δ<i>G</i>′° = ${A.dG0} kJ/mol (<i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)} at 37 °C). Its products are stabilized by resonance and by less crowding of negative charge.</p>
      <p><b>Worked example.</b> In a human red cell, [ATP] = ${A.atp * 1e3} mM, [ADP] = ${A.adp * 1e3} mM, [P<sub>i</sub>] = ${A.pi * 1e3} mM. At 37 °C, <i>RT</i> = ${f2(M.RT)} kJ/mol:</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>The cell keeps ATP far from equilibrium with ADP, so its hydrolysis releases far more than the table value. That is the free energy a cell spends.</p>
      <p><b>Coupling.</b> An unfavorable reaction goes forward when it shares an intermediate with a favorable one, so that the two Δ<i>G</i>s add. Glucose + P<sub>i</sub> → glucose 6-phosphate (+13.8 kJ/mol) does not go; glucose + ATP → glucose 6-phosphate + ADP does (${M.STEPS[0][3]} kJ/mol), the first step of glycolysis.</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: 'ATP, losing and regaining its γ phosphate',
  },
  {
    kicker: '4.2', title: 'The ten steps', sub: 'invest two ATP, collect four',
    body: `
      <p class="lede">Each step is catalyzed by its own enzyme. The logic is to trap glucose, split it evenly, and then move phosphate groups onto ADP.</p>
      <table class="data">
        <tr><th>step</th><th>enzyme</th><th>what happens</th></tr>
        <tr><td>1</td><td>hexokinase</td><td>ATP phosphorylates glucose, trapping it in the cell</td></tr>
        <tr><td>2</td><td>phosphohexose isomerase</td><td>glucose 6-P to fructose 6-P</td></tr>
        <tr><td>3</td><td>phosphofructokinase-1</td><td>second ATP spent: fructose 1,6-bisphosphate (the committed step)</td></tr>
        <tr><td>4</td><td>aldolase</td><td>the six-carbon sugar cut into two trioses</td></tr>
        <tr><td>5</td><td>triose phosphate isomerase</td><td>DHAP to glyceraldehyde 3-P, so both halves continue</td></tr>
        <tr><td>6</td><td>glyceraldehyde 3-P dehydrogenase</td><td>oxidation: NAD<sup>+</sup> to NADH, and P<sub>i</sub> added</td></tr>
        <tr><td>7</td><td>phosphoglycerate kinase</td><td>1,3-BPG gives a phosphate to ADP: ATP</td></tr>
        <tr><td>8</td><td>phosphoglycerate mutase</td><td>the phosphate moves from C-3 to C-2</td></tr>
        <tr><td>9</td><td>enolase</td><td>water removed: phosphoenolpyruvate (PEP)</td></tr>
        <tr><td>10</td><td>pyruvate kinase</td><td>PEP gives its phosphate to ADP: ATP</td></tr>
      </table>
      <p>Steps 6 to 10 happen twice per glucose. Steps 7 and 10 are <b>substrate-level phosphorylation</b>: a phosphate passed directly from a high-energy substrate to ADP. The tally: −2 ATP in steps 1 and 3, +2 in step 7 and +2 in step 10, a net of <b>2 ATP</b>, plus <b>2 NADH</b> from step 6.</p>
      <p>Pyruvate still holds most of glucose’s energy. With oxygen, it goes on to the citric acid cycle (Chapter 5); without, it is reduced (page 4.5).</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: 'The tally: −2, +4',
  },
  {
    kicker: '4.3', title: 'Which steps decide', sub: 'far from equilibrium, and close to it',
    body: `
      <p class="lede">What matters in a cell is Δ<i>G</i>, not Δ<i>G</i>′°. Measured in red cells, seven of glycolysis’s steps sit near equilibrium and three are far from it.</p>
      <table class="data">
        <tr><th>step</th><th>Δ<i>G</i>′° (kJ/mol)</th><th>Δ<i>G</i> in a red cell</th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>Near equilibrium</b> (Δ<i>G</i> close to 0): these steps run in whichever direction concentrations push them. Aldolase is the striking case: Δ<i>G</i>′° = +${ald[3]} kJ/mol, strongly unfavorable on paper, yet ${sgn(ald[4])} kJ/mol in the cell, because its products are kept at very low concentration (two products from one substrate makes <i>Q</i> small).</p>
      <p><b>Far from equilibrium</b>: steps 1 (hexokinase), 3 (phosphofructokinase-1) and 10 (pyruvate kinase). They are effectively irreversible, they give the pathway its direction, and they are where it is <b>regulated</b>: changing the activity of an enzyme near equilibrium would barely change the flux, but these three control it.</p>
      <p>Over the whole pathway, the table’s Δ<i>G</i>′° values (counting steps 6–10 twice) add up to ${f1(M.sumDG0)} kJ/mol, and the Δ<i>G</i>’s to ${f1(M.sumDG)} kJ/mol. Glycolysis runs downhill all the way.</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: 'ΔG of each step, in a red cell',
  },
  {
    kicker: '4.4', title: 'Regulating glycolysis', sub: 'phosphofructokinase-1 reads the cell’s energy',
    body: `
      <p class="lede">The cell runs glycolysis fast when it needs ATP and slowly when it has plenty. The main control point is phosphofructokinase-1 (PFK-1), the first step committed to glycolysis alone.</p>
      <ul>
        <li><b>ATP</b> is both a substrate of PFK-1 and an allosteric inhibitor: at high concentration it binds a regulatory site and raises the enzyme’s <i>K</i><sub>0.5</sub> for fructose 6-phosphate. In the figure (hypothetical numbers), <i>K</i><sub>0.5</sub> swings between ${M.PFK.lowATP} and ${M.PFK.highATP} mM.</li>
        <li><b>AMP</b> and <b>ADP</b>, which rise as ATP is used, relieve the inhibition. Because adenylate kinase keeps 2 ADP ⇌ ATP + AMP near equilibrium, a small fall in ATP gives a large relative rise in AMP: a sensitive signal.</li>
        <li><b>Citrate</b>, a sign that the citric acid cycle is full, inhibits PFK-1.</li>
        <li><b>Fructose 2,6-bisphosphate</b>, made when blood sugar is high (signaled by insulin), is a potent activator in the liver.</li>
      </ul>
      <p>At ${M.PFK.highATP / 2} mM fructose 6-phosphate, the enzyme runs at ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}% of its maximum with ATP low, and ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}% with ATP high.</p>
      <p>The other two irreversible steps are regulated too: hexokinase is inhibited by its own product, glucose 6-phosphate; pyruvate kinase is inhibited by ATP and alanine and activated by fructose 1,6-bisphosphate (<b>feed-forward</b> activation from the step before it).</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: 'ATP slows PFK-1',
  },
  {
    kicker: '4.5', title: 'Fermentation', sub: 'regenerating NAD⁺ without oxygen',
    body: `
      <p class="lede">Step 6 needs NAD<sup>+</sup>, and a cell holds only a little. Without oxygen to reoxidize NADH, glycolysis would stop within seconds unless the cell finds another way to give the electrons away.</p>
      <p>The answer is to hand them to pyruvate. In <b>lactic acid fermentation</b> (muscle in a sprint, red cells, many bacteria), lactate dehydrogenase reduces pyruvate to lactate:</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>The figure is the loop: NAD<sup>+</sup> (white) picks up electrons at GAPDH and becomes NADH (blue); NADH gives them to pyruvate at LDH and is NAD<sup>+</sup> again. No net NADH is made, and the cell keeps the <b>2 ATP</b> per glucose from glycolysis.</p>
      <p>In <b>alcoholic fermentation</b> (yeast), pyruvate is first decarboxylated to acetaldehyde, releasing CO<sub>2</sub>, and acetaldehyde is reduced to ethanol by NADH. The CO<sub>2</sub> raises bread; the ethanol is in beer and wine.</p>
      <p>Two ATP per glucose is a small yield. Fully oxidizing glucose with oxygen gives about 30 to 32 (Chapter 6), so a fermenting cell burns glucose about fifteen times faster to get the same ATP. The lactate made by muscle goes to the liver, which turns it back into glucose: the <b>Cori cycle</b>.</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: 'NAD⁺ and NADH, round and round',
  },
  {
    kicker: '4.6', title: 'Gluconeogenesis', sub: 'making glucose by going around the irreversible steps',
    body: `
      <p class="lede">The liver and kidneys make glucose from pyruvate, lactate, glycerol and most amino acids. They use the seven reversible steps of glycolysis backward and new enzymes to get around the three that cannot be reversed.</p>
      <table class="data">
        <tr><th>bypass</th><th>enzymes</th><th>goes around</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>The first bypass takes two steps and two compartments: pyruvate carboxylase, in the mitochondrion, uses ATP to add CO<sub>2</sub> and make oxaloacetate; PEP carboxykinase spends GTP to remove it again and make PEP. Spending energy twice is what makes the reverse direction favorable.</p>
      <p><b>The cost.</b> Two pyruvates to one glucose takes ${M.GNG.atp} ATP, ${M.GNG.gtp} GTP and ${M.GNG.nadh} NADH, against the 2 ATP and 2 NADH glycolysis gives in the other direction. The extra four phosphoanhydride bonds are the price of making both directions run downhill.</p>
      <p><b>Reciprocal regulation.</b> If both pathways ran at once, the cell would only burn ATP in a <b>futile cycle</b>. So the signals that speed one slow the other: fructose 2,6-bisphosphate and AMP activate PFK-1 and inhibit fructose 1,6-bisphosphatase; acetyl-CoA activates pyruvate carboxylase while inhibiting pyruvate’s oxidation.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: 'Three bypasses back up the pathway',
  },
];

export const PLATES = {
  adenosine: { text: 'Adenosine: the base adenine joined to the sugar ribose. The phosphates hang off the ribose’s 5′ carbon.', facts: () => [] },
  phosphates: { text: 'The α and β phosphates. In ADP, the β phosphate is the end of the chain.', facts: () => [] },
  gamma: { text: 'The γ phosphate: transferred to another molecule, or released as inorganic phosphate (Pi).', facts: () => [['ΔG°′ of hydrolysis', `${A.dG0} kJ/mol`], ['ΔG in a red cell', `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: 'The same reaction, two free-energy changes: at 1 M of everything, and at the concentrations a cell keeps.', facts: () => [['ATP, ADP, Pi', `${A.atp * 1e3}, ${A.adp * 1e3}, ${A.pi * 1e3} mM`]] },
  stations: { text: 'The ten intermediates from glucose to pyruvate. Every one after glucose carries a phosphate, which keeps it inside the cell.', facts: () => [] },
  carbons: { text: 'Glucose’s six carbons. After aldolase and triose phosphate isomerase, two identical three-carbon molecules go on together.', facts: s => { const t = M.tally(s.c); return [['steps done', `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: 'Energy in and out, per glucose: 2 ATP spent (red), 4 ATP and 2 NADH made (blue).', facts: s => { const t = M.tally(s.c); return [['net ATP', sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: 'The three detours gluconeogenesis takes around glycolysis’s irreversible steps.', facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: 'Hexokinase, phosphofructokinase-1 and pyruvate kinase: large negative ΔG in the cell. These set the direction and are regulated.', facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: 'The other steps: ΔG near zero, so the same enzymes serve gluconeogenesis in reverse.', facts: () => [] },
  lowATP: { text: 'PFK-1 when ATP is low: high affinity for fructose 6-phosphate, so glycolysis runs.', facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: 'PFK-1 when ATP is high: ATP at the regulatory site lowers its affinity, so glycolysis slows.', facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: 'PFK-1 as the cell’s energy charge rises and falls.', facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: 'The path NAD⁺ takes: reduced in glycolysis, reoxidized by fermentation.', facts: () => [] },
  gapdh: { text: 'Glyceraldehyde 3-phosphate dehydrogenase, step 6: the one oxidation in glycolysis.', facts: () => [['makes', '2 NADH per glucose']] },
  ldh: { text: 'Lactate dehydrogenase: pyruvate takes NADH’s electrons and becomes lactate.', facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: 'NAD⁺ (white) and NADH (blue): one carrier, shuttling electrons from GAPDH to LDH.', facts: () => [] },
};
