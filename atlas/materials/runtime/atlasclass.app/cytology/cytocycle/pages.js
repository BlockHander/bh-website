// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Cell cycle, death and cancer', sub: 'cyclins, checkpoints, mitosis and apoptosis',
    body: `
      <p class="lede">An adult human makes millions of new cells every second, and loses as many. Both are tightly controlled, and cancer is what happens when the controls on making cells break.</p>
      <p>This chapter follows one cycle of division: its phases, the cyclin–Cdk engine that drives it, the checkpoints that can stop it, and mitosis itself. Then it turns to how cells kill themselves on purpose, and to how mutations that unlock the cycle add up to cancer.</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: 'The cell cycle as a clock',
  },
  {
    kicker: '6.1', title: 'The phases of the cycle', sub: 'G1, S, G2, M',
    body: `
      <p class="lede">A dividing cell has two jobs: copy its DNA exactly once, and then share the copies equally. These happen in separate phases, with gaps between them.</p>
      <table class="data">
        <tr><th>phase</th><th>hours (typical, cultured human cell)</th><th>what happens</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>growth; the decision to divide</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>DNA replication</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>growth; checking the copy</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>mitosis and cytokinesis</td></tr>
      </table>
      <p>G1, S and G2 together are <b>interphase</b>: ${M.HOURS - M.PHASES[3][1]} of the ${M.HOURS} hours. The figure plots DNA per cell, in units of the haploid amount C: 2C in G1, rising through S, 4C in G2 and M, back to 2C in each daughter. Flow cytometry measures exactly this, cell by cell, with a DNA-binding dye.</p>
      <p>In a growing population, the fraction of cells in a phase is roughly that phase’s share of the cycle. The <b>mitotic index</b>, the fraction in M, is about</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>Cells that stop dividing leave G1 for a resting state, <b>G0</b>: neurons and heart muscle cells for good, liver cells until the liver is damaged. Early embryos skip the gaps and cycle in under an hour.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: 'Phases, and DNA per cell',
  },
  {
    kicker: '6.2', title: 'Cyclins and Cdks', sub: 'the engine of the cycle',
    body: `
      <p class="lede">The cycle is driven by <b>cyclin-dependent kinases</b> (Cdks), enzymes that phosphorylate target proteins. A Cdk is present all the time but inactive on its own; it works only when bound to a <b>cyclin</b>, and cyclins rise and fall.</p>
      <table class="data">
        <tr><th>cyclin</th><th>partner</th><th>triggers</th></tr>
        <tr><td>G1/S cyclin (cyclin E)</td><td>Cdk2</td><td>commitment to divide; the start of S</td></tr>
        <tr><td>S cyclin (cyclin A)</td><td>Cdk2, Cdk1</td><td>DNA replication, once only</td></tr>
        <tr><td>M cyclin (cyclin B)</td><td>Cdk1</td><td>mitosis: condensation, envelope breakdown, spindle</td></tr>
      </table>
      <p>Each cyclin is made, accumulates, and is then destroyed abruptly by ubiquitylation and the proteasome. The destruction of M cyclin is the sharpest: the <b>anaphase-promoting complex</b> (APC/C) tags it at the end of metaphase, Cdk1 activity collapses, and the cell leaves mitosis. It cannot run backward, because the cyclin is gone.</p>
      <p>Cdk activity is tuned by phosphates too. An activating kinase (CAK) adds one phosphate; Wee1 adds an inhibitory one that Cdc25 removes. Because active Cdk1 activates Cdc25 and inhibits Wee1, M-Cdk switches on all at once, like a toggle. Inhibitor proteins such as p21 and p27 bind and block cyclin–Cdks.</p>
      <p>Leland Hartwell (yeast <i>cdc</i> genes), Paul Nurse (Cdk1, cdc2 in fission yeast) and Tim Hunt (cyclins, seen rising and vanishing in sea urchin eggs) shared the 2001 Nobel Prize in Physiology or Medicine.</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: 'Cyclin levels through one cycle',
  },
  {
    kicker: '6.3', title: 'Mitosis and checkpoints', sub: 'dividing exactly',
    body: `
      <p class="lede">Mitosis separates the two copies of every chromosome. The cell checks before each irreversible step, and waits if something is wrong.</p>
      <table class="data">
        <tr><th>stage</th><th>what happens</th></tr>
        <tr><td>prophase</td><td>chromosomes condense; the two centrosomes move apart and grow a spindle</td></tr>
        <tr><td>prometaphase</td><td>the nuclear envelope breaks down; microtubules capture kinetochores</td></tr>
        <tr><td>metaphase</td><td>every pair of sisters is pulled from both poles and lines up in the middle</td></tr>
        <tr><td>anaphase</td><td>cohesin is cut; sisters move to opposite poles</td></tr>
        <tr><td>telophase, cytokinesis</td><td>nuclei re-form; an actin–myosin ring pinches the cell in two</td></tr>
      </table>
      <p>Three <b>checkpoints</b> matter most:</p>
      <table class="data">
        <tr><th>checkpoint</th><th>asks</th><th>how it stops the cycle</th></tr>
        <tr><td>G1 (Start, restriction point)</td><td>are there growth signals? is the DNA intact?</td><td>Rb holds E2F off the S-phase genes until G1-Cdks phosphorylate it</td></tr>
        <tr><td>G2/M and in G1</td><td>is the DNA damaged?</td><td>p53 is stabilized and makes p21, which blocks cyclin–Cdks</td></tr>
        <tr><td>spindle assembly</td><td>is every kinetochore attached?</td><td>Mad2 at any unattached kinetochore inhibits the APC/C</td></tr>
      </table>
      <p>In the figure, one pair is captured late. Until its second kinetochore is attached, the spindle checkpoint keeps the APC/C off, so cohesin stays intact and no sisters separate. A single unattached kinetochore is enough. Once all are attached, the APC/C destroys securin, freeing <b>separase</b> to cut cohesin, and anaphase starts in all pairs at once.</p>
      <p>When the checkpoint fails, daughters get the wrong number of chromosomes (aneuploidy), common in cancer cells.</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: 'Mitosis waits for the last chromosome',
  },
  {
    kicker: '6.4', title: 'Apoptosis', sub: 'programmed cell death',
    body: `
      <p class="lede">Cells also die on purpose, neatly. In <b>apoptosis</b> a cell shrinks, its chromatin condenses and its DNA is cut into pieces, it breaks into membrane-wrapped fragments, and these are eaten before anything leaks out. There is no inflammation, unlike <b>necrosis</b>, where injured cells swell and burst.</p>
      <p>An adult human loses an estimated ${M.APO.perDay} cells a day this way. In development, apoptosis carves fingers from paddle-shaped hands and removes most of the neurons first made. In the worm <i>C. elegans</i>, exactly ${M.APO.worm.die} of the ${big(M.APO.worm.made)} somatic cells made in the hermaphrodite die, leaving ${M.WORM_LEFT}; Sydney Brenner, Robert Horvitz and John Sulston shared the 2002 Nobel Prize for tracing them and finding the genes involved.</p>
      <p>The executioners are <b>caspases</b>, proteases made as inactive procaspases. Initiator caspases activate executioner caspases (caspase-3, -7), which cut hundreds of proteins: lamins, so the nucleus falls apart, and an inhibitor that frees a DNase. Each active caspase activates many more, so the decision, once made, is quick and complete.</p>
      <table class="data">
        <tr><th>pathway</th><th>trigger</th><th>initiator</th></tr>
        <tr><td>intrinsic</td><td>DNA damage, stress: Bax and Bak open the mitochondrial outer membrane; cytochrome c builds the apoptosome with Apaf1</td><td>caspase-9</td></tr>
        <tr><td>extrinsic</td><td>a death signal such as Fas ligand binds a death receptor on the surface</td><td>caspase-8</td></tr>
      </table>
      <p>Bcl-2, the first such gene found in a lymphoma, blocks Bax and Bak and so keeps damaged cells alive. The dying cell flips <b>phosphatidylserine</b> to its outer leaflet, an “eat me” signal for macrophages.</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: 'A cell dying cleanly',
  },
  {
    kicker: '6.5', title: 'Cancer', sub: 'many hits to one cell line',
    body: `
      <p class="lede">A cancer is a clone of cells that has escaped the controls on division and death. No single mutation does it: it takes several, collected one after another in the same cell line.</p>
      <p>The mutated genes fall into two kinds. <b>Proto-oncogenes</b> push the cycle forward (Ras, Myc, cyclin D, growth-factor receptors); a mutation that makes one overactive, an <b>oncogene</b>, acts as a dominant gain of function. <b>Tumor suppressors</b> hold it back or repair damage (Rb, p53, BRCA1); both copies must be lost.</p>
      <p>The number of steps shows in the statistics. If <i>k</i> independent hits are needed, each occurring at a small steady rate, a cell’s chance of having all <i>k</i> by age <i>t</i> grows as <i>t</i><sup><i>k</i></sup>, so the rate of new cases grows as <i>t</i><sup><i>k</i>−1</sup> (Armitage and Doll, 1954). On log–log axes that is a straight line of slope <i>k</i> − 1. Many common cancers rise with about the fifth or sixth power of age, as if five to seven hits were needed. With <i>k</i> = ${M.HITS.k}, going from age 30 to 60:</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>Alfred Knudson used the same reasoning on <b>retinoblastoma</b> in 1971. Children who inherit one bad copy of the <i>RB</i> gene (about ${f(M.RB.heritable * 100, 0)}% of cases) need just one more hit in a retinal cell, so they get tumors young, often in both eyes; in the other cases both hits must happen in the same cell, and tumors are single and later. That is the <b>two-hit hypothesis</b>, and it is why tumor suppressors act recessively in cells but run in families as dominant risks.</p>
      <p>Each driver mutation lets its cell out-grow its neighbors, so a tumor evolves by natural selection inside the body: the reason cancers grow more varied, and more resistant to treatment, with time.</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: 'Incidence against age',
  },
];

export const PLATES = {
  cycle: { text: 'One cycle of a cultured human cell, drawn as a 24-hour clock, the hand moving one hour a second.', facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: 'DNA per cell: 2C in G1, doubling through S, 4C until division.', facts: s => [['DNA now', `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ['mitotic index', `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: 'G1/S cyclin rises at the end of G1 and commits the cell to dividing; it is gone early in S.', facts: s => [['level now', f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: 'S cyclin rises at the start of S and stays through G2; it starts replication and stops it being repeated.', facts: s => [['level now', f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: 'M cyclin builds through S and G2, triggers mitosis, and is destroyed by the APC/C at anaphase.', facts: s => [['level now', f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: 'The hour of the cycle, sweeping across.', facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: 'The cell elongates in anaphase and is pinched in two by a contractile ring of actin and myosin II.', facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: 'The two spindle poles, each organized by a centrosome.', facts: () => [['centrosomes', '2, duplicated in S']] },
  chromosomes: { text: 'Pairs of sister chromatids (red and blue) held by cohesin, lined up and then pulled apart.', facts: s => [['stage', M.mitStep(s.c)], ['pairs shown', `${M.MIT.pairs}`]] },
  fibers: { text: 'Microtubules from opposite poles attach to the two sisters’ kinetochores: tension shows the attachment is right.', facts: () => [['attach at', 'kinetochores']] },
  checkpoint: { text: 'The black dot marks an unattached kinetochore: it makes the Mad2 signal that holds back the APC/C.', facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: 'The cell shrinks, blebs, and breaks into apoptotic bodies, its membrane intact throughout.', facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: 'Mitochondria: Bax and Bak make pores in the outer membrane in the intrinsic pathway.', facts: () => [['blocked by', 'Bcl-2']] },
  cytc: { text: 'Cytochrome c (blue) normally carries electrons between complexes III and IV; in the cytosol it triggers death.', facts: () => [['builds', 'the apoptosome with Apaf1'], ['activates', 'caspase-9']] },
  macrophage: { text: 'A macrophage recognizes phosphatidylserine on the fragments and engulfs them.', facts: () => [['signal', 'phosphatidylserine outside']] },
  sixHits: { text: 'If six hits are needed, the rate rises as age to the fifth power: slope 5 on log–log axes.', facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ['rate vs age 50', `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: 'If only one hit is still needed (one inherited), the rate rises far more gently: slope 1 for two hits.', facts: () => [['example', 'heritable retinoblastoma']] },
  hitCell: { text: 'One cell line collecting driver mutations as the years pass.', facts: s => [['hits so far', `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};
