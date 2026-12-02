// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'From gene to protein', sub: 'transcription, processing, translation',
    body: `
      <p class="lede">A gene’s base sequence becomes a protein’s amino-acid sequence in two steps: <b>transcription</b> copies the DNA into RNA, and <b>translation</b> reads the RNA three bases at a time.</p>
      <p>Crick called this flow of information, DNA → RNA → protein, the central dogma. (Retroviruses and telomerase copy RNA back into DNA, but no cell translates protein back into nucleic acid.)</p>
      <p>The chapter starts with the experiment that tied genes to enzymes, then follows a gene through transcription, RNA processing, the genetic code and the ribosome.</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: 'A ribosome reading codons',
  },
  {
    kicker: '4.1', title: 'One gene, one enzyme', sub: 'Beadle and Tatum',
    body: `
      <p class="lede">In 1941 George Beadle and Edward Tatum X-rayed the bread mold <i>Neurospora</i> and collected mutants that could no longer grow on minimal medium, though they grew if given one particular nutrient.</p>
      <p>Their students Adrian Srb and Norman Horowitz sorted <i>Neurospora</i> mutants that needed arginine (1944). Each grew on arginine; some also on citrulline; some on citrulline or ornithine. Three classes, in the pattern below:</p>
      <table class="data">
        <tr><th>mutant</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>The pattern fits a pathway, ${M.PATH.steps.join(' → ')}, with each class blocked at a different step: a mutant grows on anything made <i>after</i> its block. Class III grows only on arginine, so it is blocked at the last step; class I grows on ornithine, so its block is before ornithine.</p>
      <p>Each mutation broke one gene and knocked out one enzyme: the <b>one gene, one enzyme</b> hypothesis, later refined to one gene, one polypeptide, since many proteins are built from several polypeptides made by different genes, and some genes make RNAs that are never translated.</p>
      <p>Their method, ordering a pathway by which intermediates rescue which mutants, is still how geneticists dissect a pathway.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: 'Which mutant grows on what',
  },
  {
    kicker: '4.2', title: 'Transcription', sub: 'RNA polymerase copies one strand',
    body: `
      <p class="lede"><b>RNA polymerase</b> binds a <b>promoter</b>, opens the double helix, and builds RNA complementary to one strand, the <b>template</b>, adding nucleotides to the RNA’s 3′ end.</p>
      <p>So the RNA has the same sequence as the other strand, the <b>coding</b> (non-template) strand, with U for T. For the gene of this chapter:</p>
      <table class="data">
        <tr><td>coding strand</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>template strand</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>mRNA</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>Unlike DNA polymerase, RNA polymerase needs no primer. In <i>E. coli</i> one RNA polymerase, guided by a σ factor, finds promoters by two short sequences upstream of the start: the −35 box (consensus ${M.PROMOTER.m35}) and the −10 box (${M.PROMOTER.m10}), about ${M.PROMOTER.spacer} bp apart. The closer a promoter is to the consensus, the more often it starts.</p>
      <p>Transcription ends at a <b>terminator</b>. In bacteria a common one is a GC-rich hairpin in the RNA followed by a run of U’s, which loosens the RNA–DNA hybrid until it falls apart.</p>
      <p>Eukaryotes have three nuclear RNA polymerases: I (most rRNA), II (mRNA) and III (tRNA, 5S rRNA). Pol II does not find promoters alone: general transcription factors assemble first, many promoters on a TATA box (consensus ${M.PROMOTER.tata}) about 25–30 bp upstream.</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: 'RNA polymerase moving along a gene',
  },
  {
    kicker: '4.3', title: 'RNA processing', sub: 'caps, tails and splicing',
    body: `
      <p class="lede">A eukaryotic gene’s first transcript, the pre-mRNA, is processed in the nucleus before it is exported and translated.</p>
      <p><b>5′ cap:</b> a 7-methylguanosine joined to the first nucleotide by an unusual 5′–5′ triphosphate bridge. It protects the 5′ end and helps the ribosome find the mRNA.</p>
      <p><b>3′ poly(A) tail:</b> the RNA is cut after an AAUAAA signal and about ${M.SPLICE.tail} A’s are added, with no template. The tail helps export and sets how long the mRNA lasts.</p>
      <p><b>Splicing:</b> genes are split into <b>exons</b>, which are kept, and <b>introns</b>, which are removed. The spliceosome, made of small RNAs and proteins, recognizes an intron by GU at its 5′ end, AG at its 3′ end and a branch-point A between, loops it out as a lariat and joins the exons.</p>
      <p>In the figure, a pre-mRNA of ${big(M.PRE_NT)} nucleotides (exons ${M.SPLICE.exons.join(', ')}; introns ${M.SPLICE.introns.join(', ')}) becomes an mRNA of ${M.EXON_NT} plus cap and tail. In human genes introns usually far outweigh exons.</p>
      <p><b>Alternative splicing</b> joins different exons from the same gene, so one gene can make several proteins. Over 90% of human multi-exon genes are spliced more than one way. A gene with <i>k</i> optional exons, each in or out, has 2<sup><i>k</i></sup> possible mRNAs. The record is the fruit fly’s <i>Dscam</i>, with clusters of ${M.DSCAM_CLUSTERS.join(', ')} alternative exons, one chosen from each: ${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)} possible proteins.</p>
      <p>Bacterial mRNAs have no caps, introns are rare, and translation can start while the RNA is still being made (4.6).</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: 'Introns out, exons joined',
  },
  {
    kicker: '4.4', title: 'The genetic code', sub: 'three bases per amino acid',
    body: `
      <p class="lede">Four bases must spell twenty amino acids. Pairs give only 4<sup>2</sup> = 16 words; triplets give 4<sup>3</sup> = 64, enough with room to spare.</p>
      <p>In 1961 Crick, Brenner and colleagues showed the code is read in triplets, from a fixed start, with no gaps. In a phage gene, adding or deleting one base (a frameshift) destroyed it, but three additions, or three deletions, close together often restored it.</p>
      <p>The same year Marshall Nirenberg and Heinrich Matthaei put a synthetic RNA, poly(U), into a cell-free translation system and got polyphenylalanine: UUU means Phe. By 1966 all 64 codons were assigned.</p>
      <table class="data">
        <tr><td>codons</td><td>64</td></tr>
        <tr><td>sense codons</td><td>${M.SENSE}, for 20 amino acids</td></tr>
        <tr><td>stop codons</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>start codon</td><td>AUG (Met)</td></tr>
      </table>
      <p>The code is <b>degenerate</b> (redundant): most amino acids have several codons, Leu and Ser and Arg six each, Met and Trp one. Synonymous codons usually differ in the third base. It is <b>nearly universal</b>: mitochondria and a few organisms read a codon or two differently.</p>
      <p>Every stretch of RNA can be read in three <b>reading frames</b>; the start codon picks one. The figure reads one sequence three ways:</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>frame ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: 'One sequence, three frames',
  },
  {
    kicker: '4.5', title: 'Translation', sub: 'the ribosome and tRNA',
    body: `
      <p class="lede">The <b>ribosome</b> moves along the mRNA 5′ → 3′, one codon at a time, and joins the amino acids that <b>transfer RNAs</b> bring to it.</p>
      <p>Each tRNA has an <b>anticodon</b>, three bases that pair with a codon, antiparallel, and carries the matching amino acid on its 3′ end. Enzymes called aminoacyl-tRNA synthetases, one per amino acid, attach the right amino acid to the right tRNAs: they, not the ribosome, do the decoding.</p>
      <p>A cell needs fewer than 61 kinds of tRNA, because pairing at the codon’s third base is loose, <b>wobble</b>. A G at the anticodon’s first (5′) position pairs with C or U; inosine (I) there pairs with U, C or A.</p>
      <p>Ribosomes are two subunits of rRNA and protein: 30S and 50S in bacteria (together 70S), 40S and 60S in eukaryotes (80S). Three tRNA sites sit between them:</p>
      <table class="data">
        <tr><td>A site</td><td>the incoming aminoacyl-tRNA</td></tr>
        <tr><td>P site</td><td>the tRNA holding the growing chain</td></tr>
        <tr><td>E site</td><td>the empty tRNA, on its way out</td></tr>
      </table>
      <p><b>Initiation:</b> the small subunit, an initiator tRNA (Met; formyl-Met in bacteria) and the start codon assemble, then the large subunit joins. <b>Elongation:</b> a tRNA enters the A site; the large subunit’s rRNA, a ribozyme, moves the chain onto its amino acid; the ribosome steps one codon. <b>Termination:</b> a release factor reads a stop codon and the chain is freed.</p>
      <p>The figure’s mRNA, 5′-${cod(G.mrna)}-3′, gives ${G.protein.join('-')}. Each amino acid costs ${M.TL.bondsPerAA} high-energy bonds: 2 to charge its tRNA, 1 GTP to bring it in, 1 to move on. A bacterial ribosome adds about ${M.TL.rateBact.join('–')} amino acids a second; a eukaryotic one, a few.</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: 'Elongation, codon by codon',
  },
  {
    kicker: '4.6', title: 'Many copies at once', sub: 'coupled transcription and translation',
    body: `
      <p class="lede">A bacterium has no nucleus, so ribosomes load onto an mRNA while RNA polymerase is still making it.</p>
      <p>In 1970 Oscar Miller and colleagues spread <i>E. coli</i> genes onto electron-microscope grids and saw exactly the figure’s picture: a strand of DNA with RNA polymerases along it, an mRNA hanging from each, longer the farther the polymerase has gone, and each mRNA studded with ribosomes.</p>
      <p>A string of ribosomes on one mRNA is a <b>polyribosome</b> (polysome). Eukaryotic mRNAs carry polysomes too, in the cytoplasm, after they have been processed and exported.</p>
      <p>Coupling lets bacteria regulate a gene through its translation as it is transcribed, as in the <i>trp</i> operon’s attenuation (chapter 5). It also means bacterial mRNAs are short-lived, often only minutes, so the protein a cell makes follows its transcription closely.</p>
      <table class="data">
        <tr><th></th><th>bacteria</th><th>eukaryotes</th></tr>
        <tr><td>where translated</td><td>as transcribed</td><td>cytoplasm, after export</td></tr>
        <tr><td>cap and tail</td><td>no</td><td>yes</td></tr>
        <tr><td>introns</td><td>rare</td><td>common</td></tr>
        <tr><td>genes per mRNA</td><td>often several (operons)</td><td>usually one</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: 'Polymerases followed by ribosomes',
  },
];

export const PLATES = {
  mrna: { text: 'The mRNA, read 5′ → 3′ in codons.', facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: 'The ribosome: a small subunit on the mRNA and a large one above, with A, P and E sites for tRNAs between them.', facts: s => [['codon in the P site', `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', '30S + 50S = 70S'], ['eukaryotes', '40S + 60S = 80S']] },
  trnas: { text: 'tRNAs (blue). The one arriving fits the codon in the A site; the one in the P site holds the chain; the empty one leaves from E.', facts: () => [['sense codons', `${M.SENSE}`], ['pairing', 'anticodon with codon, antiparallel']] },
  chain: { text: 'The polypeptide, first amino acid (Met) dark, growing by one amino acid per codon.', facts: s => [['so far', G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: 'The arginine pathway: each arrow is a reaction catalyzed by one enzyme, the product of one gene.', facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: 'Each mutant class on each medium. A mutant grows on any intermediate made after its blocked step.', facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: 'The gene: the coding strand above, the template strand below. Only the template is read.', facts: () => [['coding 5′→3′', G.coding], ['template 3′→5′', G.template]] },
  promoter: { text: 'The promoter (blue), where the polymerase binds and the DNA first opens, and the terminator (grey), where it lets go.', facts: () => [['−35 box', M.PROMOTER.m35], ['−10 box', M.PROMOTER.m10], ['TATA box', M.PROMOTER.tata]] },
  rnap: { text: 'RNA polymerase holding open a bubble of unpaired DNA and adding ribonucleotides to the RNA’s 3′ end.', facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ['needs a primer', 'no']] },
  txRNA: { text: 'The transcript, growing from its 5′ end out of the polymerase.', facts: () => [['mRNA', G.mrna]] },
  exons: { text: 'The exons (red), kept and joined end to end.', facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: 'The introns, looped out and removed by the spliceosome. Each starts GU and ends AG.', facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: 'The 5′ cap (blue ball) and the poly(A) tail (blue strand), added in the nucleus.', facts: () => [['cap', '7-methylguanosine, 5′–5′'], ['tail', `≈ ${M.SPLICE.tail} A`]] },
  frameRNA: { text: 'A short mRNA. Nothing in it marks where one codon ends and the next begins.', facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: 'The codons of the frame being read, alternately white and blue, with the amino acid each means below.', facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: 'A bacterial gene, its promoter at the left.', facts: () => [['nucleus', 'none']] },
  polymerases: { text: 'RNA polymerases following one another along the gene. The farther along, the longer the mRNA behind it.', facts: () => [['in view', `${M.POLY.rnas}`]] },
  polysomes: { text: 'Ribosomes (blue) loaded onto each growing mRNA: translation begins before transcription is done.', facts: () => [['seen', 'Miller, Hamkalo and Thomas, 1970']] },
};
