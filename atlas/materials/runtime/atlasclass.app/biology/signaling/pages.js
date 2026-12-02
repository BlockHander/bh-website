// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const G = M.GLU, P = M.PHASES, g1 = P[0], sp = P[1], g2 = P[2], mp = P[3];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Cell communication and the cell cycle', sub: 'signals, and the division they trigger',
    body: `
      <p class="lede">Cells talk to one another with molecules. A signal arrives, a receptor catches it, and a chain of proteins inside the cell passes it on until something changes: a gene switches on, an enzyme starts work, the cell divides.</p>
      <p>On the right, one molecule of epinephrine binds a receptor on a liver cell. Inside, each protein switches on several of the next, so one signal at the surface ends as thousands of active enzymes breaking down glycogen.</p>
      <p>This chapter follows such signals: how far they travel, how a receptor turns them into a response, what happens when a pathway is broken, and how feedback holds the body steady. Then it turns to the response that matters most for growth and repair, the cell cycle, and to the signals and checkpoints that control it. When those controls fail, the result is cancer.</p>`,
    cam: { target: [ST.path - 0.6, 0.6, 0], az: 18, el: 12, dist: 38 }, lit: 'targets', look: {}, scene: 'path',
    fig: 'One signal, many responses',
  },
  {
    kicker: '4.1', title: 'Cell communication', sub: 'by contact, locally, and at a distance',
    body: `
      <p class="lede">A signal is a molecule (a <b>ligand</b>) that one cell releases and another detects. How far it must travel sorts signaling into three kinds.</p>
      <p><b>Direct contact.</b> Animal cells joined by <b>gap junctions</b>, and plant cells joined by <b>plasmodesmata</b>, share their cytoplasm: ions and small molecules pass straight across. Cells can also signal by touch, when a protein on one cell’s surface binds a receptor on another’s. An immune cell that presents an antigen activates a helper T cell this way.</p>
      <p><b>Local signaling.</b> A cell secretes a local regulator that diffuses to nearby cells (paracrine signaling). Growth factors work this way, and morphogens in an embryo tell cells where they are. At a synapse a neuron releases neurotransmitter across a narrow gap to one target. Bacteria release signals too: when enough cells are present, the signal reaches a threshold and the population responds together (<b>quorum sensing</b>).</p>
      <p><b>Long-distance signaling.</b> Endocrine cells release <b>hormones</b> into the blood, which carries them through the body: insulin, human growth hormone, thyroid hormones, testosterone and estrogen. Plants send hormones through their vascular tissue, or, like ethylene, through the air.</p>
      <p>A signal reaches many cells but only those with the matching <b>receptor</b> respond. In the figure the hormone passes the cell with no receptor and acts on the one that has it.</p>`,
    cam: { target: [ST.comm, -0.4, 0], az: 0, el: 5, dist: 46 }, lit: 'local', look: {}, scene: 'comm',
    fig: 'Three distances',
  },
  {
    kicker: '4.2', title: 'Introduction to signal transduction', sub: 'reception, transduction, response',
    body: `
      <p class="lede">Every signaling pathway has three stages. <b>Reception</b>: the ligand binds its receptor. <b>Transduction</b>: the receptor changes shape and passes the signal through a series of molecules. <b>Response</b>: the cell does something.</p>
      <p>A receptor is a protein whose binding site fits its ligand’s shape and charges, the way an enzyme’s active site fits its substrate. That is why a signal acts only on cells with its receptor, and why a molecule with a similar shape can block or mimic it.</p>
      <p>Where the receptor sits depends on the ligand:</p>
      <table class="data">
        <tr><th>ligand</th><th>examples</th><th>receptor</th></tr>
        <tr><td>polar or large</td><td>epinephrine, insulin, most peptides</td><td>in the plasma membrane, binding site outside</td></tr>
        <tr><td>small, nonpolar</td><td>steroid hormones (testosterone, estrogen), thyroid hormone</td><td>in the cytoplasm or nucleus</td></tr>
      </table>
      <p>On the left, a water-soluble ligand cannot cross the bilayer; it binds a membrane receptor whose shape change reaches a relay protein inside. On the right, a steroid diffuses through the bilayer, binds a receptor in the cytoplasm, and the pair enters the nucleus as a <b>transcription factor</b> that switches a gene on.</p>
      <p>Responses include changes in gene expression, in enzyme activity, in the cytoskeleton, cell division and cell death. Many pathways get there by <b>protein modification</b>, most often adding phosphate groups, one protein after another.</p>`,
    cam: { target: [ST.recv, 0.5, 0], az: 12, el: 10, dist: 33 }, lit: 'receptor', look: {}, scene: 'recv',
    fig: 'Two places for a receptor',
  },
  {
    kicker: '4.3', title: 'Signal transduction pathways', sub: 'second messengers, kinases and amplification',
    body: `
      <p class="lede">Epinephrine (adrenaline) tells a liver cell to release glucose. It never enters the cell; a chain of proteins carries its message inside.</p>
      <p>Epinephrine binds a <b>G protein-coupled receptor</b> (GPCR), which crosses the membrane seven times. The receptor changes shape and activates a <b>G protein</b>, which swaps GDP for GTP and switches on the enzyme <b>adenylyl cyclase</b>. That enzyme turns ATP into cyclic AMP (<b>cAMP</b>), a <b>second messenger</b>: small, quick to make and diffusing through the cytoplasm. (Ca<sup>2+</sup> and IP<sub>3</sub> are second messengers in other pathways.)</p>
      <p>cAMP activates <b>protein kinase A</b>. A <b>kinase</b> transfers a phosphate group from ATP to another protein, changing its shape and its activity. Kinase phosphorylates kinase, a <b>phosphorylation cascade</b>, until the last one activates glycogen phosphorylase, which cuts glucose from glycogen. <b>Phosphatases</b> remove the phosphates, so the pathway switches off when the signal stops.</p>
      <p><b>Amplification.</b> Each step activates many copies of the next. With these numbers for each step:</p>
      <table class="data">
        <tr><th>one epinephrine molecule gives</th><th>molecules</th></tr>
        ${M.AMP_STEPS.map(([w, n]) => `<tr><td>${w}</td><td>${big(n)}</td></tr>`).join('')}
      </table>
      <p>The gains multiply: ${tex.inline(String.raw`${M.AMP.gPerR}\times${M.AMP.campPerAC}\times${M.AMP.pkaPerCamp}\times${M.AMP.phkPerPKA}\times${M.AMP.phPerPhk}\times${M.AMP.g1pPerPh} = ${M.AMP_TOTAL / 10 ** Math.floor(Math.log10(M.AMP_TOTAL))}\times10^{${Math.floor(Math.log10(M.AMP_TOTAL))}}`)}. A cascade of several steps also gives more places to regulate the signal, and lets one signal branch to several responses.</p>
      <p>Other receptors work differently. A <b>receptor tyrosine kinase</b> pairs up when its ligand binds and phosphorylates itself, starting several pathways at once. A <b>ligand-gated ion channel</b> opens to let ions through.</p>`,
    cam: { target: [ST.path - 0.6, 0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'camp', look: {}, scene: 'path',
    fig: 'The epinephrine cascade',
  },
  {
    kicker: '4.3', title: 'Changes in signal transduction pathways', sub: 'mutations, drugs and toxins',
    body: `
      <p class="lede">A response is only as good as every link in its pathway. Change any component, by a mutation or a chemical, and the response changes with it.</p>
      <p>On the right, three copies of one pathway receive the same pulse of ligand (gray trace):</p>
      <table class="data">
        <tr><th>pathway</th><th>what changed</th><th>response</th></tr>
        <tr><td>normal</td><td>nothing</td><td>on while the ligand is bound, off after</td></tr>
        <tr><td>receptor blocked</td><td>an antagonist fills the binding site</td><td>none, however much ligand</td></tr>
        <tr><td>relay stuck on</td><td>a mutation keeps the relay active</td><td>always on, with or without ligand</td></tr>
      </table>
      <p><b>Mutations.</b> A change in the receptor’s binding domain can stop it binding its ligand; a change elsewhere can leave it signaling with no ligand at all. A relay protein that can no longer switch off keeps telling the cell to divide; mutated Ras proteins of this kind are found in many cancers.</p>
      <p><b>Chemicals.</b> An <b>antagonist</b> binds a receptor without activating it: beta-blockers occupy epinephrine’s receptors on the heart and lower blood pressure, and antihistamines block histamine receptors. An <b>agonist</b> mimics the ligand. Cholera toxin alters a G protein in intestinal cells so it stays active; cAMP stays high, the cells pump out Cl<sup>−</sup>, and water follows, causing severe diarrhoea.</p>
      <p>Diseases follow the same logic: in type 2 diabetes target cells respond weakly to insulin, so the signal is sent but the response falls short.</p>`,
    cam: { target: [ST.change, 0.6, 0], az: 0, el: 5, dist: 43 }, lit: 'stuck', look: {}, scene: 'change',
    fig: 'One pathway, three ways',
  },
  {
    kicker: '4.4', title: 'Negative feedback', sub: 'a change triggers its own correction',
    body: `
      <p class="lede">In <b>negative feedback</b> the response opposes the change that caused it, returning the system to its <b>set point</b>. It is how the body keeps blood glucose, temperature and water balance nearly constant: <b>homeostasis</b>.</p>
      <p>After a meal, blood glucose rises. β cells in the pancreas detect it and release <b>insulin</b>. Insulin signals liver, muscle and fat cells to take up glucose, and the liver to store it as glycogen, so glucose falls back. When glucose drops below the set point, α cells release <b>glucagon</b>, the liver breaks down glycogen, and glucose rises again.</p>
      <table class="data">
        <tr><th>minutes after the meal</th>${M.GLU_ROWS.map(r => `<td>${r[0]}</td>`).join('')}</tr>
        <tr><th>glucose (mg/dL)</th>${M.GLU_ROWS.map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><th>insulin (µU/mL)</th>${M.GLU_ROWS.map(r => `<td>${r[2]}</td>`).join('')}</tr>
      </table>
      <p>Glucose peaks about ${Math.round(M.GLU_PEAK_T)} minutes after the meal and is close to ${G.set} mg/dL again by ${G.ts[4]} minutes. Insulin rises with glucose and falls once glucose is back: the correction switches itself off.</p>
      <p><b>When the loop breaks.</b> In type 1 diabetes the β cells are destroyed and no insulin is made (gray curve): glucose starts high and stays high. In Graves’ disease, antibodies stimulate the thyroid as its own regulating hormone would; the thyroid makes more and more hormone, which no longer shuts off its stimulus.</p>`,
    cam: { target: [ST.neg + 0.4, 0, 0], az: 0, el: 3, dist: 33 }, lit: 'glucose', look: {}, scene: 'neg',
    fig: 'Blood glucose after a meal',
  },
  {
    kicker: '4.4', title: 'Positive feedback', sub: 'a change that drives itself further',
    body: `
      <p class="lede">In <b>positive feedback</b> the response amplifies the change that caused it, moving the system further from where it started. It is used for events that must be completed quickly, and something outside the loop has to end it.</p>
      <p><b>Labor.</b> The baby’s head stretches the cervix. Nerves signal the brain, and the posterior pituitary releases <b>oxytocin</b>. Oxytocin makes the uterus contract harder, which stretches the cervix more, which releases more oxytocin. In the figure each contraction is ${M.POS.gain} times the last. Birth removes the stretch, and the loop stops.</p>
      <p><b>Lactation.</b> A baby suckling triggers hormones that release milk, so it suckles more; weaning ends it. <b>Fruit ripening.</b> Ripening fruit makes the gas ethylene, which speeds ripening in itself and in its neighbors. <b>Blood clotting.</b> Platelets at a wound release chemicals that attract more platelets, until the wound is sealed.</p>
      <table class="data">
        <tr><th></th><th>negative feedback</th><th>positive feedback</th></tr>
        <tr><td>the response</td><td>opposes the change</td><td>reinforces the change</td></tr>
        <tr><td>the result</td><td>stability about a set point</td><td>a rapid, completed change</td></tr>
        <tr><td>examples</td><td>blood glucose, body temperature</td><td>labor, lactation, ripening</td></tr>
      </table>`,
    cam: { target: [ST.pos + 2.0, 2.3, 0], az: 0, el: 3, dist: 37 }, lit: 'loop', look: {}, scene: 'pos',
    fig: 'Stretch, oxytocin, contraction',
  },
  {
    kicker: '4.5', title: 'The cell cycle', sub: 'interphase, then division',
    body: `
      <p class="lede">The <b>cell cycle</b> is the life of a cell from one division to the next. Most of it is <b>interphase</b>, when the cell grows and copies its DNA; a short <b>M phase</b> divides it.</p>
      <table class="data">
        <tr><th>phase</th><th>what happens</th><th>hours</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${p.what}</td><td>${p.h}</td></tr>`).join('')}
      </table>
      <p>For a human cell in culture the whole cycle takes about ${M.CYCLE_H} hours, ${g1.h + sp.h + g2.h} of them interphase. On the graph, DNA per cell doubles from 2C to 4C through S, stays at 4C through G<sub>2</sub> and mitosis, and halves when one cell becomes two.</p>
      <p>After S, each of a human cell’s ${M.HUMAN.n2} chromosomes is two identical <b>sister chromatids</b> joined at the centromere: ${M.HUMAN.n2} chromosomes, ${2 * M.HUMAN.n2} chromatids. Mitosis gives one of each pair to each daughter, so both get ${M.HUMAN.n2} and are genetically identical to the parent. Mitosis builds a growing body, repairs tissue, and is how many organisms reproduce asexually.</p>
      <p><b>G<sub>0</sub>.</b> A cell that specializes often leaves the cycle and stops dividing. Most mature nerve and muscle cells stay in G<sub>0</sub>; liver cells can return to the cycle when the liver is injured.</p>
      <p><b>Timing from a snapshot.</b> In a sample of dividing cells, the fraction in each phase is the fraction of the cycle spent there. If ${M.MI.inM} of ${M.MI.cells} cells are in mitosis, M lasts ${M.MI.inM}/${M.MI.cells} × ${M.CYCLE_H} h = ${f(M.MI.inM / M.MI.cells * M.CYCLE_H)} h.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 3, dist: 37 }, lit: 's', look: {}, scene: 'cycle',
    fig: 'The cycle, and DNA per cell',
  },
  {
    kicker: '4.5', title: 'Mitosis', sub: 'replicate, align, separate',
    body: `
      <p class="lede">Mitosis shares one complete copy of the genome with each daughter. It runs in order: chromosomes already <b>replicated</b> in S condense, <b>align</b> in the middle of the cell, and <b>separate</b> to opposite ends.</p>
      <p>The cell on the right has 2<i>n</i> = ${M.MIT.n2}: two homologous pairs, red from one parent, blue from the other. It is a continuous process; the usual names mark its stages.</p>
      <p><b>Prophase.</b> Chromatin condenses into compact chromosomes, each two sister chromatids. The nuclear envelope breaks up, and the two centrosomes move apart, growing the <b>spindle</b> of microtubules between them.</p>
      <p><b>Metaphase.</b> Microtubules from opposite poles attach to each chromosome’s centromere, one to each sister, and the chromosomes line up on the <b>metaphase plate</b>.</p>
      <p><b>Anaphase.</b> The sisters separate and are pulled to opposite poles. Each chromatid is now a chromosome in its own right: for a moment the cell holds ${2 * M.MIT.n2}.</p>
      <p><b>Telophase and cytokinesis.</b> A nuclear envelope forms round each set, and the chromosomes loosen. <b>Cytokinesis</b> divides the cytoplasm: an animal cell pinches in two at a cleavage furrow; a plant cell builds a cell plate across the middle.</p>
      <table class="data">
        <tr><th></th><th>chromosomes</th><th>chromatids (DNA molecules)</th></tr>
        <tr><td>G<sub>1</sub></td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
        <tr><td>G<sub>2</sub> to metaphase</td><td>${M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>anaphase</td><td>${2 * M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>each daughter</td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
      </table>
      <p>The AP exam asks for the order of these events (replication, alignment, separation) and what each achieves, not the names of the phases.</p>`,
    cam: { target: [ST.mitosis, 0.4, 0], az: 0, el: 3, dist: 28 }, lit: 'chromosomes', look: {}, scene: 'mitosis',
    fig: 'Mitosis, 2n = 4',
  },
  {
    kicker: '4.6', title: 'Regulation of the cell cycle', sub: 'checkpoints, cyclins and CDKs',
    body: `
      <p class="lede">A cell divides only when it should. At <b>checkpoints</b> the cycle stops until conditions are right.</p>
      <table class="data">
        <tr><th>checkpoint</th><th>it asks</th></tr>
        ${M.CHECKS.map(k => `<tr><td>${k.name}</td><td>${k.asks}</td></tr>`).join('')}
      </table>
      <p>A cell that fails the G<sub>1</sub> checkpoint does not enter S; it may enter G<sub>0</sub>. A cell that fails the M checkpoint holds in metaphase, so no chromosome is lost.</p>
      <p><b>Cyclins and CDKs.</b> A <b>cyclin-dependent kinase</b> (CDK) is present all through the cycle but is active only when bound to a <b>cyclin</b>. Cyclin is made steadily through interphase (red curve) and destroyed in mitosis. Once enough cyclin has built up, cyclin–CDK complexes phosphorylate the proteins that carry the cell into the next stage. The complex that triggers mitosis is <b>MPF</b> (blue). When cyclin is destroyed in anaphase, MPF switches off and the cell can finish dividing.</p>
      <p>Signals from outside feed in here. A <b>growth factor</b>, such as platelet-derived growth factor at a wound, binds a receptor and starts a pathway that raises cyclin levels and pushes the cell past the G<sub>1</sub> checkpoint.</p>`,
    cam: { target: [ST.reg, 0.6, 0], az: 0, el: 3, dist: 37 }, lit: 'cyclin', look: {}, scene: 'reg',
    fig: 'Cyclin, CDK and MPF over two cycles',
  },
  {
    kicker: '4.6', title: 'Cancer and apoptosis', sub: 'when the controls fail',
    body: `
      <p class="lede">Disrupting the cell cycle can end in one of two ways: a cell that divides when it should not, or a cell that is made to die.</p>
      <p><b>Cancer</b> is uncontrolled cell division, caused by mutations in the genes that regulate the cycle. Normal cells in a dish stop dividing when they touch (<b>density-dependent inhibition</b>) and divide only when attached to a surface (<b>anchorage dependence</b>). Cancer cells ignore both and pile up into a tumor.</p>
      <p>Two kinds of gene are involved. <b>Proto-oncogenes</b> encode proteins that promote division, such as growth-factor receptors and relay proteins; a mutation that makes one overactive, an <b>oncogene</b>, works like an accelerator held down. <b>Tumor-suppressor genes</b> encode the brakes. The best known, <b>p53</b>, stops the cycle when DNA is damaged and, if the damage cannot be repaired, starts apoptosis. Cancer usually needs several such mutations in one cell line.</p>
      <p><b>Apoptosis</b> is programmed cell death. The cell shrinks, its DNA is cut up, and it breaks into membrane-bound fragments that other cells engulf, without spilling its contents into the tissue. It removes damaged cells, and shapes the body: in a human embryo it removes the tissue between the fingers.</p>
      <p><b>Doubling.</b> A culture of cancer cells that doubles every ${M.GROW.td} hours, starting from ${big(M.GROW.n0)} cells:</p>
      <table class="data">
        <tr><th>hours</th>${M.GROW.hours.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>cells</th>${M.GROW.hours.map(h => `<td>${big(M.cancerCount(h))}</td>`).join('')}</tr>
      </table>
      <p>${tex.inline(String.raw`N = N_0 \cdot 2^{t/T_d}`)}: after ${M.GROW.hours[4]} h, ${M.GROW.hours[4] / M.GROW.td} doublings, ${big(M.cancerCount(M.GROW.hours[4]) / M.GROW.n0)} times as many cells.</p>`,
    cam: { target: [ST.cancer, 0.4, 0], az: 16, el: 34, dist: 24 }, lit: 'clone', look: {}, scene: 'cancer',
    fig: 'A tumor, and a cell that dies',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const on = x => x > 0.5 ? 'on' : 'off';
export const PLATES = {
  contact: { text: 'Gap junctions are protein channels joining the cytoplasm of two animal cells; plasmodesmata do the same between plant cells. Ions and small molecules pass straight through.', facts: () => [['distance', 'adjacent cells'], ['example', 'heart muscle cells contracting together']] },
  touch: { text: 'Signaling by contact without a channel: a molecule on one cell’s surface binds a receptor on the other. An antigen-presenting cell activates a helper T cell this way.', facts: () => [['distance', 'touching cells'], ['example', 'immune cells']] },
  local: { text: 'A cell secretes a local regulator that diffuses to nearby cells with receptors for it. It is soon taken up or broken down, so it acts only close by.', facts: () => [['distance', 'micrometres'], ['examples', 'growth factors, neurotransmitters, morphogens']] },
  endocrine: { text: 'An endocrine cell releases a hormone into the blood, which carries it everywhere; only cells with its receptor respond.', facts: () => [['distance', 'the whole body'], ['examples', 'insulin, growth hormone, thyroid hormones, testosterone, estrogen']] },
  membrane: { text: 'The phospholipid bilayer: polar heads outside, nonpolar tails within. Polar and large signal molecules cannot cross it, so their receptors sit in it.', facts: () => [] },
  receptor: { text: 'A membrane receptor binds its ligand outside the cell and changes shape. The change reaches the inside, where it activates the first relay protein.', facts: s => [['ligand bound', on(M.recvBound(M.local(s, M.RECV)))], ['relay', on(M.recvBound(M.local(s, M.RECV)))]] },
  ligand: { text: 'The signal molecule. Its shape and charges fit the receptor’s binding site, as a substrate fits an enzyme. It binds reversibly and later leaves.', facts: s => [['bound', on(M.recvBound(M.local(s, M.RECV)))]] },
  steroid: { text: 'A steroid hormone is small and nonpolar, so it diffuses through the bilayer. Testosterone and estrogen work this way.', facts: () => [['receptor', 'inside the cell']] },
  intracellular: { text: 'An intracellular receptor binds its hormone in the cytoplasm or nucleus. Together they act as a transcription factor, switching genes on or off.', facts: () => [['response', 'a change in gene expression']] },
  dna: { text: 'The hormone–receptor complex binds DNA near a gene and turns up its transcription: more mRNA (red), then more of the protein.', facts: () => [] },
  pmem: { text: 'The plasma membrane of a liver cell, with the receptor, the G protein and adenylyl cyclase in it or on its inner face.', facts: () => [] },
  gpcr: { text: 'A G protein-coupled receptor: one protein crossing the membrane seven times. Binding epinephrine changes its shape, and it activates a G protein inside.', facts: s => [['ligand bound', on(M.smooth(M.local(s, M.PATH), ...M.PATH.bind) * M.pathOn(M.local(s, M.PATH)))]] },
  epi: { text: 'Epinephrine, the first messenger. It is polar, so it stays outside the cell and acts through its receptor.', facts: () => [['made by', 'the adrenal glands'], ['effect on the liver', 'release glucose']] },
  gprotein: { text: 'A G protein: switched on when it releases GDP and binds GTP, switched off when it hydrolyses the GTP. Its α subunit slides along the membrane to adenylyl cyclase.', facts: s => { const t = M.local(s, M.PATH); return [['state', M.smooth(t, ...M.PATH.gprot) * M.pathOn(t) > 0.5 ? 'active (GTP)' : 'inactive (GDP)']]; } },
  ac: { text: 'Adenylyl cyclase, an enzyme in the membrane. Switched on by the G protein, it converts ATP into many molecules of cAMP.', facts: () => [['makes', 'cAMP from ATP'], [`cAMP per enzyme (model)`, `${M.AMP.campPerAC}`]] },
  camp: { text: 'Cyclic AMP, a second messenger: small, made fast and in large numbers, it diffuses through the cytoplasm and activates protein kinase A. An enzyme, phosphodiesterase, breaks it down when the signal stops.', facts: s => [['level', `${Math.round(100 * M.campOn(M.local(s, M.PATH)))}% of peak`]] },
  k1: { text: 'Protein kinase A, released by cAMP. A kinase moves a phosphate group from ATP onto another protein, switching it on.', facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 0) * 1)} of 1`]] },
  k2: { text: 'The next kinases, each phosphorylated (black bead) by the one above. In the figure each kinase activates three.', facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 1) * 3)} of 3`]] },
  k3: { text: 'Third tier: nine kinases from one at the top. Phosphatases remove the phosphates, so the cascade resets when the signal ends.', facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 2) * 9)} of 9`]] },
  targets: { text: 'The targets: glycogen phosphorylase, which cuts glucose units from glycogen. One signal at the surface, many enzymes at work: amplification.', facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 3) * 27)} of 27`], ['gain in the figure', '3 × 3 × 3 = 27']] },
  normal: { text: 'The working pathway: the relay is active only while the ligand is bound, and the response follows the signal up and down.', facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', on(M.ligandIn(M.local(s, M.CHANGE)))]] },
  blocked: { text: 'An antagonist sits in the binding site. The ligand cannot bind, so there is no response, as when a beta-blocker occupies epinephrine’s receptor.', facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'off']] },
  stuck: { text: 'A mutant relay that cannot switch itself off. The response is on all the time, signal or not. Mutant Ras proteins do this in many cancers.', facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'on']] },
  range: { text: `The normal fasting range of blood glucose, about ${G.lo}–${G.hi} mg/dL, with the set point at ${G.set} mg/dL.`, facts: () => [['set point', `${G.set} mg/dL`]] },
  glucose: { text: 'Blood glucose after a meal: it rises as sugar is absorbed, then insulin brings it back to the set point. Negative feedback.', facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['glucose', `${Math.round(M.glucose(t))} mg/dL`]]; } },
  insulin: { text: 'Insulin, from β cells in the pancreas. It rises as glucose rises and tells liver, muscle and fat cells to take glucose up; it falls once glucose is back.', facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['insulin', `${Math.round(M.insulin(t))} µU/mL`]]; } },
  diabetes: { text: 'With no insulin (type 1 diabetes), nothing tells cells to take glucose up: it starts high, climbs after the meal and stays high.', facts: s => { const t = M.gluT(s); return [['glucose', `${Math.round(M.diabetic(t))} mg/dL`]]; } },
  loop: { text: 'A positive feedback loop: each step drives the next harder, so the signal grows each time round, until birth breaks the loop.', facts: s => { const t = M.posT(s); return t < M.POS.n * M.POS.per ? [['contraction', `${M.pulseNo(t)} of ${M.POS.n}`], ['strength', `${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × the first`]] : [['loop', 'stopped: birth']]; } },
  contractions: { text: `Contractions of the uterus, each ${M.POS.gain} times as strong as the last in the figure.`, facts: s => [['now', `${f(M.contraction(M.posT(s)), 2)}`]] },
  oxytocin: { text: 'Oxytocin, released by the posterior pituitary when the cervix is stretched. It strengthens contractions, which stretch the cervix more.', facts: s => [['level', f(M.oxy(M.posT(s)), 2)]] },
  g1: { text: `G1: the cell grows, makes proteins and organelles, and does its job. About ${g1.h} h here. The G1 checkpoint at its end decides whether the cell divides.`, facts: () => [['DNA', '2C']] },
  s: { text: `S: every chromosome is replicated, so DNA per cell doubles from 2C to 4C. About ${sp.h} h here.`, facts: s => { const h = M.cycleH(s); return [['DNA now', `${f(M.dnaC(h), 2)}C`]]; } },
  g2: { text: `G2: more growth and the proteins needed to divide. About ${g2.h} h. DNA stays at 4C.`, facts: () => [['DNA', '4C']] },
  m: { text: `M: mitosis divides the nucleus, cytokinesis the cytoplasm. About ${mp.h} h, the shortest phase.`, facts: () => [['DNA', '4C, then 2C in each daughter']] },
  g0: { text: 'G0: a non-dividing state outside the cycle. Most mature nerve and muscle cells are here; some cells, like liver cells, return to G1 when signaled.', facts: () => [] },
  hand: { text: 'One cell going round its cycle.', facts: s => { const h = M.cycleH(s); return [['hour', f(h % M.CYCLE_H)], ['phase', P[M.phaseAt(h)].plain]]; } },
  dnaC: { text: 'DNA per cell: 2C in G1, rising through S as the DNA is copied, 4C in G2 and mitosis, and 2C in each daughter.', facts: s => { const h = M.cycleH(s); return [['hour', f(h)], ['DNA', `${f(M.dnaC(h), 2)}C`]]; } },
  cellm: { text: 'The plasma membrane. In an animal cell a ring of actin filaments pinches it in at the cleavage furrow until it separates into two cells.', facts: s => [['cells', `${M.counts(M.mitT(s)).cells}`]] },
  chromosomes: { text: 'Two homologous pairs: a long and a short chromosome from each parent (red, blue). Each is two sister chromatids until anaphase.', facts: s => { const c = M.counts(M.mitT(s)); return [['chromosomes in the cell', `${c.chromosomes}`], ['chromatids', `${c.chromatids}`]]; } },
  spindle: { text: 'Microtubules grow from the two centrosomes. They attach to each chromosome’s centromere from both sides, line the chromosomes up, then shorten to pull sisters apart.', facts: () => [] },
  envelope: { text: 'The nuclear envelope breaks into pieces at the start of mitosis, so the spindle can reach the chromosomes, and re-forms round each set at the end.', facts: () => [] },
  plate: { text: 'The metaphase plate: the plane midway between the poles where chromosomes line up, one sister facing each pole.', facts: () => [] },
  cyclin: { text: 'Cyclin is made steadily through interphase and destroyed during mitosis, so its level rises and falls once per cycle.', facts: s => { const h = M.regH(s); return [['hour', f(h % M.CYCLE_H)], ['cyclin', f(M.cyclin(h), 2)]]; } },
  cdk: { text: 'A cyclin-dependent kinase: its level stays constant, but it is active only when bound to cyclin.', facts: () => [['level', `${M.REG.cdk} (constant)`]] },
  mpf: { text: 'MPF, the cyclin–CDK complex that triggers mitosis. Active only when cyclin is high; it phosphorylates proteins that condense chromosomes and break up the nuclear envelope.', facts: s => { const h = M.regH(s); return [['activity', f(M.mpf(h), 2)]]; } },
  checkpoints: { text: 'Checkpoints at the end of G1, the end of G2, and in metaphase. The cycle goes on only when each is satisfied.', facts: () => M.CHECKS.map(k => [k.name.replace(/<\/?sub>/g, ''), k.asks]) },
  tissue: { text: 'Normal cells form one layer and stop dividing when they touch their neighbors (density-dependent inhibition).', facts: () => [] },
  clone: { text: 'A cell with mutations in its cycle controls divides again and again, ignoring its neighbors, and its descendants pile up into a tumor.', facts: s => [['cells in the clone', `${M.cloneSize(M.cloneT(s))}`]] },
  apoptosis: { text: 'Apoptosis: a damaged cell shrinks and breaks into membrane-bound fragments that neighboring cells engulf. Its contents never spill.', facts: () => [] },
};
