// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The citric acid cycle', sub: 'two carbons in, two CO₂ out',
    body: `
      <p class="lede">Glycolysis leaves most of glucose’s energy in pyruvate. The citric acid cycle, in the mitochondrial matrix, finishes the job: it oxidizes the two-carbon acetyl group to two CO<sub>2</sub> and loads the electrons onto carriers.</p>
      <p>The figure is the cycle. An acetyl group (red carbons) joins four-carbon <b>oxaloacetate</b> to make six-carbon citrate. Eight steps later, two carbons have left as CO<sub>2</sub> and oxaloacetate is back, ready for the next acetyl. Along the way the cycle makes ${Y.nadh} NADH, ${Y.fadh2} FADH<sub>2</sub> and ${Y.gtp} GTP.</p>
      <p>It is called the <b>Krebs cycle</b> after Hans Krebs, who worked it out in 1937, and the <b>tricarboxylic acid (TCA) cycle</b> after citrate’s three carboxyl groups.</p>
      <p>This chapter goes from pyruvate to acetyl-CoA, round the eight steps, through the cycle’s energy accounts and its controls, and ends with fat: the other fuel that feeds the cycle, two carbons at a time.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: 'The cycle, one turn',
  },
  {
    kicker: '5.1', title: 'From pyruvate to acetyl-CoA', sub: 'the pyruvate dehydrogenase complex',
    body: `
      <p class="lede">Pyruvate crosses into the mitochondrion and is oxidized: its carboxyl group leaves as CO<sub>2</sub>, and the remaining two carbons are attached to coenzyme A.</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>The <b>pyruvate dehydrogenase complex</b> is three enzymes, many copies of each, assembled into one particle: E1 removes the CO<sub>2</sub>, E2 moves the acetyl group onto CoA, E3 passes the electrons to NAD<sup>+</sup>. The intermediate never leaves the complex; a long, flexible lipoyl arm on E2 swings it from one active site to the next.</p>
      <table class="data">
        <tr><th>cofactor</th><th>from the vitamin</th><th>used by</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>A shortage of thiamine (vitamin B<sub>1</sub>) cripples this step. The resulting disease, <b>beriberi</b>, hits nerve and heart first, because the brain runs almost entirely on glucose.</p>
      <p>The step is irreversible. Animals cannot turn acetyl-CoA back into pyruvate, so they cannot make glucose from fatty acids, whose carbons all arrive as acetyl-CoA.</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: 'Pyruvate loses a carbon',
  },
  {
    kicker: '5.2', title: 'Eight steps', sub: 'condense, rearrange, oxidize, regenerate',
    body: `
      <p class="lede">The cycle has a simple plan: build a six-carbon acid, take two carbons off as CO<sub>2</sub> with two oxidations, then rebuild oxaloacetate from the four-carbon remainder with two more.</p>
      <table class="data">
        <tr><th>step</th><th>enzyme</th><th>product</th><th>gives off</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Step 1</b> condenses acetyl-CoA with oxaloacetate; hydrolysis of the thioester makes it strongly favorable.</li>
        <li><b>Step 2</b> moves the hydroxyl to a carbon that can be oxidized.</li>
        <li><b>Steps 3 and 4</b> are <b>oxidative decarboxylations</b>: each releases CO<sub>2</sub> and NADH. α-Ketoglutarate dehydrogenase works exactly like the pyruvate dehydrogenase complex, with the same cofactors.</li>
        <li><b>Step 5</b> uses the energy of succinyl-CoA’s thioester to make GTP (or ATP), substrate-level phosphorylation.</li>
        <li><b>Steps 6 to 8</b> turn succinate back into oxaloacetate: an oxidation that makes FADH<sub>2</sub>, a hydration, and an oxidation that makes NADH. Succinate dehydrogenase is the one cycle enzyme bound to the inner membrane; it is also Complex II of the respiratory chain.</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: 'Round the eight steps',
  },
  {
    kicker: '5.3', title: 'What one turn yields', sub: 'and where the carbons go',
    body: `
      <p class="lede">The cycle itself makes almost no ATP. Its product is electrons, carried by NADH and FADH<sub>2</sub> to the respiratory chain, where they are worth most of the ATP the cell makes.</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>Worked example.</b> Each NADH is worth about ${P.nadh} ATP in oxidative phosphorylation, each FADH<sub>2</sub> about ${P.fadh2} (Chapter 6). One turn is worth ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} ATP. One glucose makes two acetyl-CoA, so the cycle is worth ${2 * M.atpPerAcetyl} ATP per glucose, against glycolysis’s 2.</p>
      <p><b>Following the carbons.</b> The two carbons that leave as CO<sub>2</sub> in steps 3 and 4 are not the two that just came in. In the figure the acetyl carbons (red) survive the turn; the CO<sub>2</sub> comes from oxaloacetate’s carbons (ink). The acetyl carbons are lost only in later turns. Over many turns, every carbon of acetyl-CoA is oxidized, but no single turn makes oxaloacetate from acetyl-CoA.</p>
      <p>Because the cycle returns its oxaloacetate, a small amount of it can process any amount of acetyl-CoA: it is <b>catalytic</b>. Intermediates drained off for biosynthesis (α-ketoglutarate to glutamate, oxaloacetate to aspartate, succinyl-CoA to heme) must be replaced, page 5.5.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: 'The acetyl carbons survive the turn',
  },
  {
    kicker: '5.4', title: 'The cycle’s energy accounts', sub: 'one uphill step, pulled by the next',
    body: `
      <p class="lede">Most steps run downhill, but the last, malate to oxaloacetate, is strongly uphill under standard conditions. The cycle keeps turning anyway.</p>
      <table class="data">
        <tr><th>step</th><th>enzyme</th><th>Δ<i>G</i>′° (kJ/mol)</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>Step 8, malate dehydrogenase, has Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol. In the cell it goes forward because citrate synthase, step 1, removes oxaloacetate as fast as it forms, with Δ<i>G</i>′° = ${sgn(M.CYCLE[0][3])} kJ/mol. The concentration of oxaloacetate in the mitochondrion stays below a micromolar, which makes <i>RT</i> ln <i>Q</i> for step 8 large and negative.</p>
      <p>That is the general rule: a pathway’s steps need not each be favorable, only each step’s actual Δ<i>G</i> in the cell, and that can be arranged by pulling products away.</p>
      <p>For one turn, the Δ<i>G</i>′° values add to ${f1(M.sumDG0)} kJ/mol (aconitase’s two partial steps counted together as step 2). The big releases come at the three steps that are effectively irreversible, and those are where the cycle is controlled.</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: 'ΔG°′ of each step',
  },
  {
    kicker: '5.5', title: 'Control and refilling', sub: 'regulated steps and anaplerotic reactions',
    body: `
      <p class="lede">The cycle runs only as fast as the respiratory chain can take its NADH. It is throttled at its irreversible steps, and refilled when its intermediates are taken away.</p>
      <ul>
        <li><b>Pyruvate dehydrogenase</b> (the gate into the cycle) is inhibited by its products, acetyl-CoA and NADH, and by ATP. It is also switched off by phosphorylation by PDH kinase, which those same signals activate; PDH phosphatase, activated by Ca<sup>2+</sup> in working muscle, switches it back on.</li>
        <li><b>Citrate synthase</b> is inhibited by NADH, succinyl-CoA and citrate itself.</li>
        <li><b>Isocitrate dehydrogenase</b> is activated by ADP and Ca<sup>2+</sup>, inhibited by ATP.</li>
        <li><b>α-Ketoglutarate dehydrogenase</b> is inhibited by its products, succinyl-CoA and NADH, and activated by Ca<sup>2+</sup>.</li>
      </ul>
      <p>The logic: a high NADH/NAD<sup>+</sup> or ATP/ADP ratio means the cell has energy, and the cycle slows; Ca<sup>2+</sup>, the signal for muscle contraction, speeds it before ATP has a chance to fall.</p>
      <p><b>Anaplerosis</b> (“filling up”). The most important refilling reaction is <b>pyruvate carboxylase</b>: pyruvate + CO<sub>2</sub> + ATP → oxaloacetate. Acetyl-CoA activates it, so when acetyl groups pile up for want of oxaloacetate to join, the cell makes more oxaloacetate.</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: 'The regulated steps',
  },
  {
    kicker: '5.6', title: 'Fats feed the cycle', sub: 'β-oxidation, two carbons at a time',
    body: `
      <p class="lede">Fatty acids are the body’s richest fuel. In the mitochondrion they are cut into acetyl-CoA, two carbons at a time, and every round also makes one FADH<sub>2</sub> and one NADH.</p>
      <p>A fatty acid is first <b>activated</b> to its CoA thioester in the cytosol, at a cost of two phosphoanhydride bonds (ATP → AMP + PP<sub>i</sub>), and carried into the matrix by the carnitine shuttle. Then each round of <b>β-oxidation</b> takes four steps: an oxidation (FADH<sub>2</sub>), a hydration, a second oxidation (NADH), and thiolysis by CoA, which cuts off acetyl-CoA and leaves a chain two carbons shorter.</p>
      <p><b>Worked example: palmitate</b> (${M.PALM.n} carbons). ${M.rounds} rounds cut it into ${M.rounds + 1} acetyl-CoA (the last round leaves two):</p>
      <table class="data">
        <tr><th></th><th>count</th><th>ATP each</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>acetyl-CoA, through the cycle</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>activation</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>total</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>Palmitate (molar mass 256 g/mol) gives ${M.palmATP} ATP; glucose (180 g/mol) gives about 32. Per gram, fat yields about ${f1((M.palmATP / 256) / (32 / 180))} times as much ATP as sugar, and it is stored without water.</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: 'Palmitate, cut into eight',
  },
];

export const PLATES = {
  pyruvate: { text: 'Pyruvate, from glycolysis. Its carboxyl carbon leaves as CO₂; the other two become the acetyl group (red).', facts: () => [['carbons', '3']] },
  coa: { text: 'Coenzyme A: a long carrier ending in a thiol. The acetyl group rides on it as a high-energy thioester.', facts: () => [['from vitamin', 'pantothenate (B₅)']] },
  complex: { text: 'The pyruvate dehydrogenase complex: E1, E2 and E3, with five cofactors, passing the intermediate from site to site.', facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: 'NAD⁺ takes the two electrons removed from pyruvate and becomes NADH.', facts: () => [] },
  co2: { text: 'The first carbon of glucose’s breakdown to be fully oxidized.', facts: () => [] },
  stations: { text: 'The eight intermediates. Oxaloacetate, used in step 1, is made again in step 8.', facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: 'The carbon skeleton going round. Red: the two carbons from this turn’s acetyl-CoA. Ink: oxaloacetate’s four, two of which leave as CO₂.', facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ['next step', M.CYCLE[k][2]]]; } },
  outputs: { text: 'Per turn: 2 CO₂ (steps 3, 4), 3 NADH (steps 3, 4, 8), 1 FADH₂ (step 6), 1 GTP (step 5).', facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: 'The three steps far from equilibrium inside the cycle, each regulated by the energy state of the cell.', facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: 'Citrate synthase (step 1) and malate dehydrogenase (step 8). The large drop of the first pulls the uphill second.', facts: () => [['step 1', `${M.CYCLE[0][3]} kJ/mol`], ['step 8', `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: 'The other steps, with their standard free-energy changes.', facts: () => [['sum of all eight', `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: 'Palmitoyl-CoA, shortening by two carbons each round from its CoA end.', facts: s => [['rounds done', `${M.palmDone(s.c)} of ${M.rounds}`], ['carbons left', `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: 'The acetyl-CoA cut off, each to go round the citric acid cycle.', facts: () => [['from palmitate', `${M.rounds + 1}`]] },
  carriers: { text: 'One FADH₂ and one NADH per round, for the respiratory chain.', facts: () => [['per palmitate', `${M.rounds} each`], ['total ATP', `${M.palmATP}`]] },
};
