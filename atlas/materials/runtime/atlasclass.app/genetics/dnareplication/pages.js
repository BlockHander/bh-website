// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'DNA and its replication', sub: 'copying the double helix',
    body: `
      <p class="lede">A gene is a stretch of DNA, and DNA carries information in the order of four bases. Its structure explains at a glance how that information is copied.</p>
      <p>This chapter starts with the experiments that showed genes are made of DNA, then the double helix, the experiment that showed how it is copied, the machinery at the replication fork, the scale of the job, and the special problem of a chromosome’s ends.</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: 'The double helix',
  },
  {
    kicker: '3.1', title: 'The genetic material', sub: 'protein or DNA?',
    body: `
      <p class="lede">Chromosomes are made of DNA and protein. Into the 1940s most biologists bet on protein: twenty amino acids seemed a richer alphabet than four bases.</p>
      <table class="data">
        <tr><th>year</th><th>who</th><th>finding</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>Griffith</b> injected mice with pneumococci. Live smooth (S) bacteria killed them; live rough (R) bacteria or heat-killed S did not; but heat-killed S mixed with live R did, and live S bacteria came back from the dead mice. Something from the dead cells had <b>transformed</b> the R strain, heritably.</p>
      <p><b>Avery, MacLeod and McCarty</b> purified the transforming principle and destroyed one class of molecule at a time. Enzymes that destroy protein or RNA left it active; DNase destroyed it.</p>
      <p><b>Hershey and Chase</b>, in the figure, labelled phage T2 two ways. Phages grown with <sup>35</sup>S have labelled protein (DNA has no sulfur); phages grown with <sup>32</sup>P have labelled DNA (most protein has no phosphorus). After the phages infected bacteria, a kitchen blender sheared their coats off. The <sup>35</sup>S stayed mostly in the liquid with the empty coats; the <sup>32</sup>P went into the cells, and new phages followed. What enters the cell and directs new phages is DNA.</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: 'The DNA goes in; the coats stay out',
  },
  {
    kicker: '3.2', title: 'The double helix', sub: 'Watson, Crick, Franklin and Wilkins',
    body: `
      <p class="lede">In 1953 James Watson and Francis Crick proposed the structure, built on Rosalind Franklin’s and Maurice Wilkins’s X-ray pictures and on Erwin Chargaff’s base counts.</p>
      <p>Each strand is a chain of nucleotides: a deoxyribose sugar, a phosphate, and one of four bases, the purines adenine (A) and guanine (G) and the pyrimidines thymine (T) and cytosine (C). Phosphodiester bonds join the 3′ carbon of one sugar to the 5′ carbon of the next, so a strand has a direction, 5′ to 3′.</p>
      <p>Two strands wind around each other, <b>antiparallel</b>, with the bases inside. A pairs with T by two hydrogen bonds, G with C by three: a purine always faces a pyrimidine, so the helix is a constant ${M.HELIX.diameter} nm across. B-DNA has about ${M.HELIX.turn} base pairs per turn, ${M.HELIX.rise} nm apart, ${f(M.PITCH)} nm per turn.</p>
      <p>Pairing explains <b>Chargaff’s rules</b>: in double-stranded DNA, A = T and G = C. If a genome is ${CG.A}% A, it is ${CG.T}% T, ${CG.G}% G and ${CG.C}% C. (A single-stranded virus need not obey them.)</p>
      <p>The strand in the figure, 5′-${M.HELIX.seq}-3′, is ${pct(M.gc(M.HELIX.seq))} G + C, held to its partner by ${M.hbonds(M.HELIX.seq)} hydrogen bonds. More G + C, more bonds, and a higher temperature to separate the strands.</p>
      <p>A human cell’s ${sci(M.HUMAN_BP)} base pairs per genome copy, at ${M.HELIX.rise} nm each, stretch about ${f(M.HUMAN_M, 1)} m. It has two copies, about 2 m, packed into a nucleus a few micrometers wide.</p>
      <p>Watson and Crick ended with a famous understatement: the pairing “immediately suggests a possible copying mechanism for the genetic material.”</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: 'Antiparallel strands, paired bases',
  },
  {
    kicker: '3.3', title: 'Semiconservative replication', sub: 'Meselson and Stahl, 1958',
    body: `
      <p class="lede">If each strand is a template, each new double helix should keep one old strand and gain one new one. Matthew Meselson and Franklin Stahl tested this with nitrogen isotopes.</p>
      <p>They grew <i>E. coli</i> for many generations on <sup>15</sup>N, making all its DNA heavy, then moved it to <sup>14</sup>N and took samples each generation. Spun in a cesium chloride gradient, DNA settles where its density matches: heavy at ${M.MS.rho.heavy} g/cm³, light at ${M.MS.rho.light}.</p>
      <table class="data">
        <tr><th>generation</th><th>heavy</th><th>hybrid</th><th>light</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>After one generation there was a single band halfway, at ${M.MS.rho.hybrid}: every molecule was half old, half new. After two, half hybrid and half light. After <i>n</i> ≥ 1 generations the hybrid fraction is 2/2<sup><i>n</i></sup>, because the two original strands are never lost and never paired with each other again.</p>
      <p>The rivals fail. <b>Conservative</b> replication (the old helix kept whole) would give heavy and light bands, no hybrid, after one generation. <b>Dispersive</b> replication (old and new mixed along each strand) would give one band at every generation, moving lighter each time, never splitting in two. The second generation rules it out.</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: 'Heavy, hybrid, light',
  },
  {
    kicker: '3.4', title: 'The replication fork', sub: 'leading and lagging strands',
    body: `
      <p class="lede">DNA polymerases add nucleotides only to a 3′ end, so a new strand grows 5′ → 3′, and they cannot start a strand from nothing. The two strands of a fork are made in two different ways because of these two rules.</p>
      <p><b>Helicase</b> unzips the parent helix; single-strand binding proteins keep the strands apart; <b>topoisomerase</b> ahead of the fork cuts and rejoins DNA to release the twisting.</p>
      <p><b>Primase</b> lays down a short RNA <b>primer</b>, giving the polymerase a 3′ end. The <b>leading strand</b> then grows continuously toward the fork, on one primer.</p>
      <p>The other template runs the opposite way. Its new strand, the <b>lagging strand</b>, is made in pieces, each started on a new primer near the fork and extended away from it: <b>Okazaki fragments</b>, ${M.OKAZAKI.bacteria[0]}–${big(M.OKAZAKI.bacteria[1])} nucleotides long in bacteria and ${M.OKAZAKI.eukaryotes[0]}–${M.OKAZAKI.eukaryotes[1]} in eukaryotes.</p>
      <p>In <i>E. coli</i>, DNA polymerase III makes both strands, DNA polymerase I replaces each RNA primer with DNA, and <b>DNA ligase</b> seals the nicks between fragments.</p>
      <table class="data">
        <tr><th>enzyme</th><th>job</th></tr>
        <tr><td>helicase</td><td>separates the strands</td></tr>
        <tr><td>topoisomerase</td><td>relieves the overwinding ahead of the fork</td></tr>
        <tr><td>primase</td><td>makes RNA primers</td></tr>
        <tr><td>DNA polymerase III</td><td>extends primers, 5′ → 3′, and proofreads</td></tr>
        <tr><td>DNA polymerase I</td><td>removes primers and fills the gaps with DNA</td></tr>
        <tr><td>DNA ligase</td><td>joins Okazaki fragments</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: 'Continuous and in fragments',
  },
  {
    kicker: '3.5', title: 'Origins and speed', sub: 'one origin or tens of thousands',
    body: `
      <p class="lede">Replication starts at <b>origins</b> and runs both ways from each, so every origin makes two forks.</p>
      <p>The <i>E. coli</i> chromosome is a circle of ${big(M.ECOLI.bp)} base pairs with one origin, <i>oriC</i>. Two forks, each about ${big(M.ECOLI.fork)} nucleotides a second, meet opposite it:</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>Yet in rich medium <i>E. coli</i> divides every 20 minutes or so. It manages by starting new rounds at <i>oriC</i> before the last one has finished.</p>
      <p>A human diploid cell has about ${sci(M.HUMAN.bp)} base pairs, and its forks are slower, up to about ${M.HUMAN.fork} nucleotides a second. From a single origin, copying would take</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>or about ${f(M.HUMAN_ONE / 3.156e7, 1)} years.</p>
      <p>The S phase takes about 8 hours. Even with every origin firing at once, that needs more than ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} origins; human cells have tens of thousands. Their bubbles grow and merge, as in the figure.</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: 'A circle with one origin, a line with many',
  },
  {
    kicker: '3.6', title: 'Telomeres', sub: 'the end-replication problem',
    body: `
      <p class="lede">At the very end of a linear chromosome, the last primer of the lagging strand has no DNA behind it to be replaced from. Each round, the new strand comes out a little shorter than its template.</p>
      <p>Chromosome ends are capped with <b>telomeres</b>: thousands of copies of a short repeat, in humans 5′-${M.TELO.repeat}-3′, about ${M.TELO.kb[0]}–${M.TELO.kb[1]} kb long, ending in a 3′ overhang. Telomeres are buffers: they shorten instead of genes, and proteins bound to them keep the end from being mistaken for a broken chromosome.</p>
      <p><b>Telomerase</b>, discovered by Elizabeth Blackburn and Carol Greider in 1984, restores them. It is a reverse transcriptase that carries its own RNA template, in humans 3′-${M.TELO.template}-5′. It pairs the template with the overhang, adds a repeat to the 3′ end, slides along and repeats. Primase and polymerase can then fill in the other strand.</p>
      <p>Germ cells and stem cells keep telomerase active; most body cells do not, and their telomeres shorten with each division. Human cells in culture stop dividing after about ${M.TELO.hayflick[0]}–${M.TELO.hayflick[1]} divisions (the Hayflick limit). About 85–90% of cancers switch telomerase back on, one way a tumor escapes that limit.</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: 'Telomerase adds TTAGGG',
  },
];

export const PLATES = {
  backbone: { text: 'The two sugar–phosphate backbones, running in opposite directions: one 5′→3′ left to right, the other 3′→5′.', facts: () => [['bp per turn', `${M.HELIX.turn}`], ['rise', `${M.HELIX.rise} nm per bp`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: 'The base pairs: A (red) with T (blue), G (ink) with C (grey). A purine always faces a pyrimidine.', facts: () => [['G + C', pct(M.gc(M.HELIX.seq))], ['hydrogen bonds', `${M.hbonds(M.HELIX.seq)}`], ['A–T, G–C', '2 and 3 bonds']] },
  bacterium: { text: 'An E. coli cell under attack by phage T2.', facts: () => [['inside after infection', '³²P'], ['outside after blending', 'most ³⁵S']] },
  coat: { text: 'The phages’ protein coats, labelled with ³⁵S in one experiment. They inject and stay outside; the blender knocks them off.', facts: () => [['labelled with', '³⁵S (sulfur in methionine, cysteine)']] },
  phageDNA: { text: 'The phage DNA, labelled with ³²P in the other experiment. It enters the cell and directs the making of new phages.', facts: () => [['labelled with', '³²P (phosphate backbone)']] },
  tube: { text: 'A centrifuge tube of cesium chloride. Spun hard, it forms a density gradient, and DNA settles where its density matches.', facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: 'The DNA bands, each with the duplex it holds: ¹⁵N strands blue, ¹⁴N strands red. Band thickness is the share of DNA.', facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: 'The two parent strands, unwound at the fork. Each is copied; their 3′ and 5′ ends point opposite ways.', facts: () => [['new strand grows', '5′ → 3′ only']] },
  leading: { text: 'The leading strand, made continuously toward the fork from one primer.', facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: 'The lagging strand, made away from the fork in Okazaki fragments, each on its own primer, later joined by ligase.', facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: 'RNA primers (blue), a few nucleotides of RNA laid down by primase. DNA polymerase I later replaces them with DNA.', facts: () => [['made by', 'primase'], ['removed by', 'DNA polymerase I']] },
  enzymes: { text: 'Helicase (the ring at the fork), topoisomerase (ahead of it), and ligase (dark dots sealing the fragments).', facts: () => [['helicase', 'unwinds'], ['topoisomerase', 'relieves twisting'], ['ligase', 'seals nicks']] },
  circle: { text: 'A bacterial chromosome: one circle, one origin. The two forks travel around it and meet at the terminus.', facts: () => [['E. coli', `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} min`]] },
  linear: { text: 'A stretch of eukaryotic chromosome with four origins firing at different times. Their bubbles grow and merge.', facts: () => [['one origin, human', `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} years`], ['origins needed', `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: 'A chromosome end: the strand ending 3′ overhangs, and the other cannot be finished once its last primer is removed.', facts: () => [['human repeat', `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: 'Telomerase: a protein (reverse transcriptase) and an RNA. The RNA pairs with the overhang and is the template for new repeats.', facts: () => [['RNA template', `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: 'The repeats telomerase has added, one nucleotide at a time, TTAGGG over and over.', facts: s => [['repeats added', `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
