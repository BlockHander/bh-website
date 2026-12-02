// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Genomes and biotechnology', sub: 'reading, copying and editing DNA',
    body: `
      <p class="lede">In 1970 no one could read a gene. Today a human genome can be sequenced in about a day, and a single base in it can be changed on purpose.</p>
      <p>This chapter follows the tools in the order they arrived: enzymes that cut DNA at chosen sequences, PCR to copy it, gels to sort it, sequencing to read it, whole genomes, and CRISPR to edit it. Each builds on the molecules of the earlier chapters: base pairing, polymerases, and a bacterial defense against viruses.</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: 'EcoRI cuts GAATTC',
  },
  {
    kicker: '8.1', title: 'Restriction enzymes and cloning', sub: 'cutting and pasting DNA',
    body: `
      <p class="lede">Bacteria defend themselves against viruses with <b>restriction enzymes</b>, which cut DNA at short, specific sequences. They protect their own DNA by methylating those sites.</p>
      <p>EcoRI, from <i>E. coli</i>, cuts at ${M.ECORI.site}. The site is a <b>palindrome</b>: read 5′→3′, the two strands say the same thing, so the enzyme (a dimer, one half for each strand) cuts both between G and A. The cuts are offset, leaving each end with a single-stranded 5′ ${M.OVERHANG} overhang. These <b>sticky ends</b> pair with any other EcoRI end, and DNA ligase seals them. In random sequence a 6-base site turns up about once every 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} bp; a 4-base site, every 256.</p>
      <p>That is the basis of <b>recombinant DNA</b> (Stanley Cohen and Herbert Boyer, 1973). Cut a gene and a <b>plasmid</b> vector with the same enzyme, mix and ligate, and put the plasmid into bacteria (<b>transformation</b>). A vector carries an origin of replication, a gene for antibiotic resistance to select cells that took it up, and a cluster of cut sites. In many vectors the sites lie inside <i>lacZ</i>α: a plasmid with an insert no longer makes β-galactosidase, so its colony stays white on X-gal while colonies without an insert turn blue.</p>
      <p>A gene from a eukaryote is usually cloned as <b>cDNA</b>, copied from its mRNA by reverse transcriptase, so it has no introns and bacteria can express it. Human insulin made in <i>E. coli</i> was approved in 1982.</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: 'Sticky ends',
  },
  {
    kicker: '8.2', title: 'PCR', sub: 'the polymerase chain reaction',
    body: `
      <p class="lede">Kary Mullis devised PCR in 1983 (Nobel Prize, 1993). It copies one stretch of DNA, chosen by two short primers, over and over in a tube.</p>
      <table class="data">
        <tr><th>step</th><th>about</th><th>what happens</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>${M.PCR.steps[0][1]} °C</td><td>the strands separate</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>${M.PCR.steps[1][1]} °C</td><td>a primer pairs with each strand, at either end of the target</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>${M.PCR.steps[2][1]} °C</td><td>DNA polymerase extends each primer</td></tr>
      </table>
      <p>Each cycle doubles the target: after n cycles there are 2<sup>n</sup> copies, and 30 cycles turn one molecule into 2<sup>30</sup> = ${n0(M.COPIES_30)}, about a billion, in an hour or two. The polymerase must survive the heating, so PCR uses <b>Taq polymerase</b> from <i>Thermus aquaticus</i>, a bacterium of hot springs. (The annealing temperature depends on the primers.)</p>
      <p>PCR is used for diagnosis, forensics (copying DNA from a trace of blood) and cloning. <b>Quantitative PCR</b> measures how much target a sample held from the cycle at which product appears; <b>RT-PCR</b> first copies RNA into DNA, as in tests for RNA viruses.</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: 'Doubling each cycle',
  },
  {
    kicker: '8.3', title: 'Gel electrophoresis', sub: 'sorting DNA by size',
    body: `
      <p class="lede">DNA is negatively charged along its phosphate backbone, so in an electric field it moves toward the positive electrode. Pushed through a gel of agarose, short pieces slip through faster than long ones.</p>
      <p>The distance a fragment travels falls roughly with the logarithm of its length, so a <b>ladder</b> of known sizes in one lane gives the sizes of the rest. The bands are seen with a dye that binds DNA and glows under UV or blue light.</p>
      <p>In the figure, a hypothetical ${n0(M.INSERT.length)}-bp piece has EcoRI sites ${M.INSERT.sites.map(n0).join(' and ')} bp from one end. Uncut, it runs as one band; cut, as three: ${M.FRAGMENTS.join(', ')} bp, adding back to ${n0(M.INSERT.length)}. Mapping where enzymes cut is a <b>restriction map</b>.</p>
      <p>A <b>Southern blot</b> (Edwin Southern, 1975) transfers the gel’s DNA to a membrane and finds one sequence among them with a labeled probe that pairs with it; the same done with RNA is a Northern blot, and with proteins and antibodies a Western blot. <b>DNA fingerprinting</b> compares the lengths of repeated sequences that vary from person to person; forensic labs now amplify short tandem repeats by PCR.</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: 'A ladder, a piece, a digest',
  },
  {
    kicker: '8.4', title: 'DNA sequencing', sub: 'from Sanger to the human genome',
    body: `
      <p class="lede">Frederick Sanger’s method of 1977 makes copies of a template that stop at every position, then sorts them by length.</p>
      <p>The reaction has a primer, DNA polymerase, the four normal nucleotides and a little of each <b>dideoxynucleotide</b> (ddNTP). A ddNTP lacks the 3′ OH the next nucleotide must join to, so wherever one is added the chain ends. Each chain ends in a ddNTP of the base the template called for there, and with enough chains every length is made.</p>
      <p>Each ddNTP carries its own fluorescent dye. A capillary sorts the chains by length, shortest first, and a detector reads the dye of each: the colors, in order, are the sequence, 5′→3′. In the figure the chains read ${M.READ}. A run reads about 700 to 1,000 bases.</p>
      <p>The Human Genome Project used Sanger sequencing and was declared complete in 2003, with about 8% still missing; the first gapless sequence came in 2022. <b>Next-generation</b> methods read hundreds of millions of short fragments at once, and <b>long-read</b> methods (single molecules, tens of thousands of bases) span repeats; overlapping reads are assembled by computer.</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: 'Every length, sorted',
  },
  {
    kicker: '8.5', title: 'Genomes', sub: 'what the sequences show',
    body: `
      <p class="lede">Sequenced genomes range from under 200,000 bp in some symbiotic bacteria to more than 100 billion in some plants. Size says little about complexity.</p>
      <table class="data">
        <tr><th>organism</th><th>genome</th><th>protein-coding genes</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? '<i>E. coli</i>' : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>about ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>A nematode has about as many genes as a person, and a mustard plant more. That genome size does not track complexity is the <b>C-value paradox</b>: most of the difference is noncoding DNA. Only about ${Math.round(M.HUMAN.coding * 1000) / 10}% of the human genome codes for protein; nearly half descends from <b>transposable elements</b>. The rest includes introns, regulatory regions, genes for RNAs, and repeats at centromeres and telomeres.</p>
      <p>Comparing genomes shows which sequences evolution has conserved, and so which matter. Two people’s genomes differ at about 1 base in ${n0(M.HUMAN.snpEvery)}, mostly <b>single-nucleotide polymorphisms</b> (SNPs). A <b>genome-wide association study</b> tests hundreds of thousands of SNPs for ones more common in people with a trait or disease; for quantitative traits like height it finds thousands, each of small effect (7.7). <b>Transcriptomics</b> and <b>proteomics</b> survey every RNA and protein in a cell.</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: 'Size against genes',
  },
  {
    kicker: '8.6', title: 'CRISPR and genome editing', sub: 'a bacterial immune system, repurposed',
    body: `
      <p class="lede">Bacteria store snippets of viral DNA between repeats in their genome (CRISPR). Their RNA copies guide a nuclease, Cas9, to cut the matching virus when it returns.</p>
      <p>In 2012 Jennifer Doudna and Emmanuelle Charpentier showed that Cas9 can be programmed with a single <b>guide RNA</b> to cut any chosen DNA (Nobel Prize in Chemistry, 2020). The guide’s ${M.CRISPR.guide} bases pair with the target; the cut also needs a <b>PAM</b>, NGG, just past the target on the strand the guide does not pair with. Cas9 cuts both strands ${M.CRISPR.cutFromPam} bp before the PAM, leaving blunt ends.</p>
      <p>The cell then repairs the break (6.4). <b>Nonhomologous end joining</b> often adds or loses a few bases; in a coding sequence that usually shifts the frame and knocks the gene out, as in the figure. If a repair template with the desired change is supplied, <b>homology-directed repair</b> can copy it in. Newer variants change a single base without cutting both strands (base editing).</p>
      <p>Uses range from knocking out genes in research organisms to crops and medicine. The first approved CRISPR therapy (2023) treats sickle-cell disease (6.1) not by fixing the mutation but by disrupting an enhancer of the <i>BCL11A</i> gene in blood stem cells, which turns fetal hemoglobin back on. Editing embryos, whose changes would be inherited, raises ethical questions that remain unsettled.</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: 'Find, cut, repair',
  },
];

export const PLATES = {
  leftEnd: { text: 'The left piece after EcoRI cuts. Its bottom strand runs on past the top one: a single-stranded overhang.', facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: 'The right piece. Its top strand starts with the overhang that can pair with any other EcoRI end.', facts: () => [['overhang', `5′ ${M.OVERHANG}`], ['expected every', `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: 'EcoRI, a dimer: it binds the palindrome and cuts each strand between G and A.', facts: () => [['site', `${M.ECORI.site}, cut G^AATTC`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: 'The molecule PCR started from (blue). It stays in the tube, copied every cycle.', facts: () => [['copies after 30 cycles', n0(M.COPIES_30)]] },
  copies: { text: 'Copies: each has one older strand (ink) and one made in a later cycle (red).', facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: 'A ladder of fragments of known size, for reading the others.', facts: () => [['sizes, bp', M.LADDER.join(', ')]] },
  gelUncut: { text: 'The uncut piece: one band.', facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: 'The piece cut with EcoRI: three bands, the smallest farthest.', facts: () => [['fragments, bp', M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: 'The primer every chain starts from.', facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: 'Chains of every length, each ending in a dye-labeled dideoxy base. Sorted, their last bases spell the sequence.', facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: 'Genome sizes on a scale where each line is ten times the last.', facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: 'Protein-coding genes, approximately. Size and gene number do not line up.', facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: 'The DNA to edit: the 20-bp target matching the guide, then the PAM.', facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: 'The guide RNA’s 20 bases, pairing with the target strand.', facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: 'Cas9 holding the guide. It needs the PAM to bind, then cuts both strands.', facts: () => [['PAM', 'NGG'], ['cut', `${M.CRISPR.cutFromPam} bp before the PAM, blunt`]] },
  indel: { text: 'An extra base pair added as the ends were joined: in a gene, a frameshift.', facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};
