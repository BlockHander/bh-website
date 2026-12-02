// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Gene expression and regulation', sub: 'from DNA to protein',
    body: `
      <p class="lede">A gene is a stretch of DNA whose sequence of bases spells out an RNA, and usually a protein. Expressing it takes two steps: <b>transcription</b>, DNA to RNA, and <b>translation</b>, RNA to protein.</p>
      <p>The figure is a piece of the double helix, turning. Its two strands are held together by the base pairs in the middle, and the order of those bases is the information.</p>
      <p>This chapter follows that information: how DNA is built (6.1) and copied (6.2), how a gene is read into RNA (6.3) and into protein (6.4), how cells decide which genes to read (6.5, 6.6), what happens when the sequence changes (6.7), and how a lab cuts, copies and sorts DNA (6.8).</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: 'The double helix',
  },
  {
    kicker: '6.1', title: 'DNA and RNA', sub: 'DNA and RNA structure',
    body: `
      <p class="lede">DNA, and in some viruses RNA, is the heritable information of a cell. Both are chains of <b>nucleotides</b>: a sugar, a phosphate and a nitrogenous base.</p>
      <p>Sugars and phosphates alternate to form the <b>backbone</b>. Each strand has a direction: a <b>5′</b> end with a free phosphate and a <b>3′</b> end with a free –OH on the sugar. The two strands of DNA run opposite ways, <b>antiparallel</b>, and twist into a double helix.</p>
      <p>The bases pair across the middle by hydrogen bonds: <b>A with T</b> (two bonds) and <b>G with C</b> (three). A and G are <b>purines</b>, with two rings; C, T and U are <b>pyrimidines</b>, with one. Every pair is one purine and one pyrimidine, so the helix keeps the same width (about 2 nm), turning once every ${M.HELIX.turn} base pairs.</p>
      <p><b>Chargaff’s rule.</b> Because of the pairing, double-stranded DNA has A = T and G = C. If a sample is ${M.CHARGAFF.A}% A, it is ${M.CHARGAFF.T}% T, and the remaining ${100 - 2 * M.CHARGAFF.A}% is split equally: ${M.CHARGAFF.G}% G and ${M.CHARGAFF.C}% C.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>sugar</td><td>deoxyribose</td><td>ribose</td></tr>
        <tr><td>bases</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>strands</td><td>two, a double helix</td><td>usually one</td></tr>
      </table>
      <p>Prokaryotes keep their DNA in one <b>circular</b> chromosome; eukaryotes in several <b>linear</b> chromosomes, wound on histone proteins in the nucleus. Both can carry <b>plasmids</b>: small, circular, double-stranded DNA outside the chromosome.</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: 'DNA, and a strand of RNA',
  },
  {
    kicker: '6.2', title: 'Copying DNA', sub: 'replication',
    body: `
      <p class="lede">Replication is <b>semiconservative</b>: each new double helix keeps one old strand and gains one new one, built on it as a template by base pairing.</p>
      <p>At the <b>replication fork</b>, <b>helicase</b> unwinds the parent helix, breaking the hydrogen bonds between the bases. <b>Topoisomerase</b>, ahead of the fork, relaxes the twisting that unwinding causes.</p>
      <p><b>DNA polymerase</b> adds nucleotides only to the 3′ end of a strand, so a new strand grows only 5′→3′. And it cannot start a strand from nothing: it needs a short <b>RNA primer</b> (blue) to build on.</p>
      <p>The two templates run opposite ways, so the two new strands (red) are made differently:</p>
      <table class="data">
        <tr><th></th><th>leading strand</th><th>lagging strand</th></tr>
        <tr><td>direction</td><td>toward the fork</td><td>away from the fork</td></tr>
        <tr><td>made</td><td>continuously, one primer</td><td>in pieces, a primer each</td></tr>
      </table>
      <p>The pieces of the lagging strand are <b>Okazaki fragments</b>. Their RNA primers are replaced with DNA, and <b>DNA ligase</b> seals the gaps between them into one continuous strand.</p>
      <p>DNA polymerase also proofreads, so replication errors are rare, though never zero: the ones that remain are mutations (6.7).</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: 'A replication fork',
  },
  {
    kicker: '6.3', title: 'DNA to RNA', sub: 'transcription and RNA processing',
    body: `
      <p class="lede">In <b>transcription</b>, RNA polymerase opens the DNA at a gene and builds an RNA copy of one strand.</p>
      <p>It binds at the <b>promoter</b>, reads the <b>template strand</b> 3′→5′, and builds the RNA 5′→3′, pairing A with U, T with A, G with C and C with G. It stops at a terminator. The RNA has the sequence of the other, <b>coding strand</b>, with U for T.</p>
      <table class="data">
        <tr><th>coding strand 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>template strand 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>Three kinds of RNA take part in making a protein: <b>mRNA</b> carries the gene’s message; <b>tRNA</b> brings the amino acids; <b>rRNA</b> forms the core of the ribosome.</p>
      <p><b>Processing.</b> In eukaryotes the first transcript, the pre-mRNA, is modified in the nucleus before it leaves: a <b>5′ cap</b> (a modified guanine nucleotide) and a <b>poly-A tail</b> are added, protecting it and helping it get translated, and the <b>introns</b> are spliced out while the <b>exons</b> are joined. The pre-mRNA below is ${M.PRE_NT} nucleotides; its exons total ${M.EXON_NT}.</p>
      <p>By <b>alternative splicing</b>, one gene can yield different mRNAs, and so different proteins, depending on which exons are kept.</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: 'Transcription, then splicing',
  },
  {
    kicker: '6.4', title: 'RNA to protein', sub: 'translation',
    body: `
      <p class="lede">In <b>translation</b>, a ribosome reads an mRNA three bases at a time, one <b>codon</b> per amino acid.</p>
      <p><b>Initiation.</b> The small subunit binds the mRNA and finds the <b>start codon</b>, AUG; the first tRNA, carrying methionine, pairs with it; the large subunit joins.</p>
      <p><b>Elongation.</b> Each tRNA has an <b>anticodon</b> that pairs with one codon, and carries that codon’s amino acid. A new tRNA enters the A site; the ribosome joins the growing chain to its amino acid by a <b>peptide bond</b>; the ribosome moves one codon toward the 3′ end, and the empty tRNA leaves from the E site.</p>
      <p><b>Termination.</b> At a <b>stop codon</b> (UAA, UAG, UGA) no tRNA pairs; a release factor frees the polypeptide.</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>amino acid</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>The code is read from the genetic code table, and it is nearly <b>universal</b>: the same codons mean the same amino acids in bacteria and in people, which is why a human gene can be expressed in a bacterium. It is also redundant: 61 codons for 20 amino acids.</p>
      <p>In prokaryotes, ribosomes translate an mRNA while it is still being transcribed. <b>Retroviruses</b> such as HIV run the flow backward first: their reverse transcriptase copies the viral RNA into DNA, which joins the host’s genome.</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: 'A ribosome walking an mRNA',
  },
  {
    kicker: '6.5', title: 'Switching genes on and off', sub: 'regulation of gene expression',
    body: `
      <p class="lede">A cell does not express all of its genes all the time. <b>Regulatory sequences</b> in the DNA bind <b>regulatory proteins</b>, which turn transcription up or down.</p>
      <p><b>The <i>lac</i> operon</b> of <i>E. coli</i> is an <b>operon</b>: genes for one job (using lactose) under one promoter and one <b>operator</b>, transcribed into one mRNA. It is <b>inducible</b>, normally off:</p>
      <table class="data">
        <tr><th>condition</th><th>repressor</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>The <b>repressor</b>, made by the separate gene <i>lacI</i>, sits on the operator and blocks RNA polymerase. When lactose is present, allolactose (made from it) binds the repressor and changes its shape; it falls off, and the genes are transcribed. (Transcription is strongest when glucose is also scarce.)</p>
      <p><b>The <i>trp</i> operon</b> is <b>repressible</b>, normally on. Its repressor is made inactive; when tryptophan is plentiful, tryptophan binds it, the repressor binds the operator, and the genes for making tryptophan turn off.</p>
      <p><b>Epigenetic changes</b> regulate genes without changing the sequence. <b>Acetylation</b> of histones loosens the DNA on them and allows transcription; <b>methylation</b> of DNA usually silences it. These marks are reversible, and can be passed on when cells divide.</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: 'The lac operon',
  },
  {
    kicker: '6.6', title: 'One genome, many cell types', sub: 'gene expression and cell specialization',
    body: `
      <p class="lede">Nearly every cell in your body has the same genes. Cells differ because they express different ones.</p>
      <p>A eukaryotic gene is turned on by <b>transcription factors</b>. General factors help RNA polymerase bind the <b>promoter</b>. Specific <b>activators</b> bind <b>enhancers</b>, which may lie thousands of bases away; the DNA bends so that the activator touches the machinery at the promoter, and transcription rises. Repressors bind and block it.</p>
      <p>In the figure: the chromatin is condensed and silent; acetyl groups (red) loosen the histones; an activator (blue) binds the enhancer, the DNA loops, and mRNAs are made.</p>
      <table class="data">
        <tr><th>cell</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Each cell type has its own set of transcription factors, and so its own set of active genes and proteins. Genes that share a regulatory sequence respond to the same factor, so a single signal can switch on a whole program together.</p>
      <p>Expression is also tuned after transcription: <b>small RNAs</b> (such as microRNAs) pair with particular mRNAs and block their translation or have them destroyed.</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: 'An enhancer loops to the promoter',
  },
  {
    kicker: '6.7', title: 'When the sequence changes', sub: 'mutations',
    body: `
      <p class="lede">A <b>mutation</b> is a change in the DNA sequence. It can change the protein a gene makes, and so the phenotype.</p>
      <p>The figure mutates the mRNA ${cod(M.MUT.wt)}, which codes for ${M.WT_PROTEIN.join('-')}:</p>
      <table class="data">
        <tr><th>mutation</th><th>codon</th><th>protein</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p>A <b>silent</b> substitution changes a codon to another for the same amino acid. A <b>missense</b> substitution changes one amino acid: GAG → GUG, glutamate to valine, is the sickle-cell mutation in hemoglobin. A <b>nonsense</b> substitution makes a stop codon and cuts the protein short. An insertion or deletion of one base is a <b>frameshift</b>: every codon after it is read in the wrong frame.</p>
      <p>Mutations arise from errors in replication or repair, and from radiation and chemicals. They are random with respect to what the organism needs; their effect may be harmful, neutral or beneficial depending on the environment. They are the original source of genetic variation.</p>
      <p>Whole chromosomes change too: <b>nondisjunction</b> in meiosis gives a gamete an extra or missing chromosome, as in trisomy 21 (Down syndrome). Bacteria also gain genes sideways: <b>transformation</b> (taking up DNA), <b>transduction</b> (carried by a virus), <b>conjugation</b> (cell to cell) and <b>transposition</b> (genes moving within a genome).</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: 'Four mutations of one gene',
  },
  {
    kicker: '6.8', title: 'Reading and copying DNA', sub: 'biotechnology',
    body: `
      <p class="lede">Four lab methods follow from what DNA is.</p>
      <p><b>Gel electrophoresis</b> sorts DNA by size. DNA is negative (its phosphates), so in an electric field it runs toward the + end; the gel holds back long pieces more than short ones, so the shortest travel farthest. A <b>ladder</b> of known sizes is run beside the samples. Distance falls steadily with the logarithm of size:</p>
      <table class="data">
        <tr><th>size (bp)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>distance (mm)</th>${gelRows}</tr>
      </table>
      <p>A band ${M.UNKNOWN.d} mm from the well lies between the 500 and 300 bp bands; reading it on the line gives about ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} bp. In the figure, the crime-scene sample’s bands match suspect 2’s.</p>
      <p><b>PCR</b> (polymerase chain reaction) copies a chosen stretch of DNA: heat to ${M.PCR.steps[0][1]} °C to separate the strands, cool to about ${M.PCR.steps[1][1]} °C so primers bind either side of the target, then ${M.PCR.steps[2][1]} °C for a heat-stable DNA polymerase to extend them. Each cycle doubles the target: ${M.PCR.cycles} cycles turn one copy into ${M.copies(M.PCR.cycles)}, and 30 cycles into about ${(M.copies(30) / 1e9).toFixed(2)} billion.</p>
      <p><b>Bacterial transformation</b> puts a gene into bacteria on a plasmid, often with a gene for antibiotic resistance so that only transformed cells grow on a plate with the antibiotic.</p>
      <p><b>DNA sequencing</b> reads the order of the bases.</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: 'A gel, and PCR doubling',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: 'Each backbone is sugar, phosphate, sugar, phosphate. The phosphates carry negative charge. One strand runs 5′→3′ left to right, the other right to left.', facts: s => [['strands', '2, antiparallel'], ['turned', deg(s.c)]] },
  pairs: { text: 'A pairs with T by two hydrogen bonds, G with C by three. Each pair is a purine (A, G: two rings) and a pyrimidine (T, C: one ring).', facts: () => [['base pairs shown', M.HELIX.seq.length], ['per turn', M.HELIX.turn], ['rise per pair', `${M.HELIX.rise} nm`]] },
  rna: { text: 'RNA is usually a single strand: ribose for deoxyribose, uracil (U) for thymine. It folds on itself rather than pairing with a partner strand.', facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: 'The two old strands, unwound. Each is a template: its bases decide which nucleotides are added opposite them.', facts: () => [['template bases shown', 'grey'], ['kept in each new helix', '1 old strand']] },
  leading: { text: 'The strand made toward the fork, continuously, from a single primer. Its template runs 3′→5′ toward the fork.', facts: () => [['grows', '5′→3′, toward the fork'], ['primers', '1']] },
  lagging: { text: 'The strand made away from the fork, in short Okazaki fragments, each from its own primer, later joined by ligase.', facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', '5′→3′, away from the fork'], ['newest fragment', `${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% made`]]; } },
  primer: { text: 'DNA polymerase cannot start a new strand; it can only extend one. A short RNA primer gives it a 3′ end to extend. The primers are later replaced by DNA.', facts: () => [['made of', 'RNA'], ['on the lagging strand', 'one per fragment']] },
  pol: { text: 'DNA polymerase adds nucleotides to the 3′ end of the new strand, matching each to the template, and proofreads as it goes.', facts: () => [['direction', 'new strand 5′→3′'], ['needs', 'a template and a primer']] },
  helicase: { text: 'Helicase unwinds the double helix at the fork, separating the strands by breaking the hydrogen bonds between base pairs.', facts: () => [['breaks', 'hydrogen bonds between bases']] },
  topo: { text: 'Unwinding overtwists the DNA ahead of the fork. Topoisomerase cuts, untwists and rejoins it, relieving the strain.', facts: () => [['acts', 'ahead of the fork']] },
  ligase: { text: 'Once a primer is replaced, a gap remains in the backbone between two fragments. DNA ligase seals it with a covalent bond.', facts: () => [['joins', 'Okazaki fragments']] },
  template: { text: 'Only one strand of a gene is read: the template strand, 3′→5′. The other, the coding strand, has the same sequence as the RNA, with T for U.', facts: () => [['coding 5′→3′', sp(G.coding)], ['template 3′→5′', sp(G.template)]] },
  rnap: { text: 'RNA polymerase binds the promoter, opens a bubble of DNA, and adds RNA nucleotides 5′→3′. Unlike DNA polymerase, it needs no primer.', facts: s => { const t = M.txState(s.c); return [['RNA made', `${Math.round(t.u * G.mrna.length)} of ${G.mrna.length} nt`]]; } },
  transcript: { text: 'The RNA grows from its 5′ end; each new nucleotide pairs with the template while it is added, and then the RNA peels away.', facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [['so far', G.mrna.slice(0, k) || '—']]; } },
  splice: { text: 'Eukaryotic pre-mRNA is processed in the nucleus: a 5′ cap and a poly-A tail are added, and the introns are cut out and the exons joined.', facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ['exons kept', `${M.EXON_NT} nt`], ['introns removed', `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: 'The message, read 5′→3′ from the start codon AUG, in non-overlapping codons of three bases.', facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: 'Two subunits of rRNA and protein. The A site takes the incoming tRNA, the P site holds the tRNA with the chain, the E site is the exit.', facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ['codon in A site', n.A]]; } },
  trna: { text: 'Each tRNA carries one amino acid and has an anticodon complementary to that amino acid’s codon.', facts: s => { const n = tlNow(s); return [['codon in A site', n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? 'none: a release factor' : M.CODE[n.A]]]; } },
  chain: { text: 'The polypeptide grows from its amino (N) end; each amino acid is joined to the chain by a peptide bond made in the ribosome.', facts: s => [['so far', tlNow(s).chain]] },
  lacdna: { text: 'The lac operon: a promoter and an operator, then lacZ, lacY and lacA, all transcribed together into one mRNA. lacI, with its own promoter, makes the repressor.', facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: 'A short DNA sequence between the promoter and the genes. With the repressor bound to it, RNA polymerase cannot get through.', facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: 'lacZ codes for β-galactosidase (splits lactose into glucose and galactose), lacY for a permease (lets lactose in), lacA for a transacetylase.', facts: s => [['being transcribed', lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: 'Made all the time by lacI. Alone, it binds the operator. With allolactose bound, its shape changes and it lets go.', facts: s => { const L = lacNow(s); return [['allolactose bound', L.bound ? 'yes' : 'no'], ['on the operator', L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: 'When lactose enters, a little is converted to allolactose, the inducer: the signal that switches the operon on.', facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: 'RNA polymerase binds the promoter; it can move into the genes only when the operator is clear.', facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: 'One mRNA carries all three genes (polycistronic), so their proteins are made together.', facts: () => [['genes on it', 'lacZ, lacY, lacA']] },
  chromatin: { text: 'In eukaryotes DNA is wound around histone proteins as nucleosomes. Tightly packed chromatin is hard for RNA polymerase to reach.', facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: 'Acetyl groups added to histones weaken their hold on DNA; the chromatin loosens and the gene can be transcribed. An epigenetic change: reversible, and no change in sequence.', facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: 'A specific transcription factor, an activator, binds an enhancer far from the gene. The DNA loops so that it can contact the polymerase complex at the promoter.', facts: s => [['activator bound', specNow(s).loop > 0.5 ? 'yes' : 'no'], ['DNA looped', `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: 'RNA polymerase and the general transcription factors gather at the promoter. Without activators they transcribe slowly, if at all.', facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: 'mRNAs for this gene are made only in cells that have the activator, and only while the chromatin is open.', facts: s => [['made now', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: 'The normal mRNA, split into codons from AUG.', facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: 'The same mRNA with one base changed, or one added. The red base is the mutation.', facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: 'Each bead is an amino acid; red beads differ from the normal protein.', facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: 'Samples are loaded in wells at the − end. With the current on, DNA, negative, runs toward the + end through the gel’s mesh.', facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: 'Each band is many DNA pieces of the same length. Shorter pieces move farther.', facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: 'Pieces of known length, run in the same gel, to read the sizes of the others.', facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: 'Heat to separate the strands, cool for primers to bind, warm for the polymerase to extend: each cycle doubles the target.', facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
