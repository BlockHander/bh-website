// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Gene regulation', sub: 'switching genes on and off',
    body: `
      <p class="lede">Every cell of your body has the same genes. A liver cell and a neuron differ because they use different ones, and a bacterium survives by switching genes on when it needs them and off when it does not.</p>
      <p>Most regulation acts on transcription: proteins bound near a gene decide whether RNA polymerase starts there. This chapter begins with the system where that was first worked out, the <i>lac</i> operon of <i>E. coli</i>, then moves to attenuation, to eukaryotic enhancers, and to epigenetic marks that a cell passes to its descendants.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: 'The lac operon',
  },
  {
    kicker: '5.1', title: 'The lac operon', sub: 'negative control by a repressor',
    body: `
      <p class="lede"><i>E. coli</i> makes the enzymes for using lactose only when lactose is present. François Jacob and Jacques Monod explained how in 1961.</p>
      <p>Three genes, <i>lacZ</i> (β-galactosidase, which splits lactose), <i>lacY</i> (permease, which brings it in) and <i>lacA</i> (transacetylase), lie side by side and are transcribed together, from one promoter, into one mRNA. Genes under one control like this form an <b>operon</b>.</p>
      <p>Next to them, <i>lacI</i> makes the <b>Lac repressor</b> all the time. The repressor binds the <b>operator</b>, a sequence overlapping the promoter, and blocks RNA polymerase. The operon is off.</p>
      <p>When lactose enters, a little is converted to <b>allolactose</b>, the <b>inducer</b>. It binds the repressor and changes its shape so that it lets go of the operator. RNA polymerase transcribes <i>lacZYA</i>. When the lactose is used up, the repressor binds again.</p>
      <table class="data">
        <tr><th>gene or site</th><th>what it is</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>This is <b>negative</b> control: the regulator turns transcription off, and the inducer turns the regulator off. Lab work often uses IPTG, which induces the operon without being broken down.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: 'Lactose pulls the repressor off',
  },
  {
    kicker: '5.2', title: 'Mutants and partial diploids', sub: 'cis and trans',
    body: `
      <p class="lede">Jacob and Monod worked out the parts by putting a second copy of the <i>lac</i> region into a cell on an F′ plasmid, making a partial diploid, and asking which mutation is dominant.</p>
      <p>A product that diffuses, like a protein, can act on either copy: it acts in <b>trans</b>. A DNA site acts only on the genes on its own molecule: in <b>cis</b>.</p>
      <table class="data">
        <tr><th>genotype</th><th>β-gal, no inducer</th><th>with inducer</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b> makes no repressor, so the operon is always on, <b>constitutive</b>. With <i>I</i><sup>+</sup> on the other copy it becomes inducible again: the good repressor diffuses over. <i>I</i><sup>−</sup> is recessive, and <i>lacI</i> acts in trans.</p>
      <p><b><i>O</i><sup>c</sup></b> cannot bind repressor, so its own operon is always on. In the figure the chromosome carries <i>O</i><sup>c</sup> with a broken <i>Z</i>, the F′ a normal operon: without inducer no β-galactosidase is made at all. <i>O</i><sup>c</sup> frees only the genes beside it. The operator acts in cis, as a site in DNA must.</p>
      <p><b><i>I</i><sup>s</sup></b> makes a repressor that cannot bind inducer, so it never lets go: the operon is never induced, even with <i>I</i><sup>+</sup> present. A dominant, trans-acting mutation that turns a gene off for good is the sign of a repressor.</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: 'Oᶜ acts only on its own copy',
  },
  {
    kicker: '5.3', title: 'Catabolite repression', sub: 'positive control by CAP',
    body: `
      <p class="lede">Given both glucose and lactose, <i>E. coli</i> uses the glucose first. The <i>lac</i> promoter is weak, and it needs an activator to work well.</p>
      <p>The activator is <b>CAP</b> (catabolite activator protein, also called CRP). It binds DNA just upstream of the <i>lac</i> promoter only when it holds <b>cyclic AMP</b>, and it helps RNA polymerase bind. Glucose transport keeps cAMP low; when glucose runs out, cAMP rises.</p>
      <table class="data">
        <tr><th>glucose</th><th>lactose</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>Two switches, two signals. The repressor answers “is there lactose?” and CAP answers “is there anything better?” The operon is fully on only for lactose without glucose. This is <b>positive</b> control: the regulator, when active, turns transcription on.</p>
      <p>Growing on a mix, the cells show two growth phases, with a pause between as they switch: Monod’s <b>diauxie</b> (1941), the observation that started the whole study.</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: 'Glucose and lactose, together',
  },
  {
    kicker: '5.4', title: 'Attenuation', sub: 'the trp operon reads its own leader',
    body: `
      <p class="lede">The <i>trp</i> operon makes the enzymes for tryptophan, and it should be off when tryptophan is plentiful. A repressor does part of this: it binds the operator only when it holds tryptophan. Charles Yanofsky found a second control that works through translation.</p>
      <p>Before the first gene, <i>trpE</i>, the mRNA has a ${M.TRP.leader}-nucleotide <b>leader</b> with four regions that can pair: 1 with 2, 2 with 3, or 3 with 4. The 3:4 hairpin, followed by U’s, is a <b>terminator</b>. Region 1 encodes a ${M.TRP.peptide.length}-amino-acid leader peptide with two tryptophans in a row, at positions ${M.TRP_W.join(' and ')}.</p>
      <p>In bacteria a ribosome starts translating the leader while it is still being made, right behind the polymerase:</p>
      <table class="data">
        <tr><th>tryptophan</th><th>ribosome</th><th>hairpin</th><th>result</th></tr>
        <tr><td>plenty</td><td>reads through region 1, covers 2</td><td>3:4</td><td>transcription stops</td></tr>
        <tr><td>scarce</td><td>stalls at the Trp codons in region 1</td><td>2:3</td><td>no terminator: <i>trpEDCBA</i> made</td></tr>
      </table>
      <p>The ribosome is the sensor: it waits at the Trp codons only if charged tRNA<sup>Trp</sup> is scarce. Repression and attenuation together vary the operon’s output several hundredfold. Attenuation needs coupled transcription and translation, so it is a bacterial trick.</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: 'Which hairpin forms',
  },
  {
    kicker: '5.5', title: 'Eukaryotic regulation', sub: 'enhancers and combinations',
    body: `
      <p class="lede">Eukaryotic genes are mostly off unless activated, and their switches can be far away.</p>
      <p><b>Enhancers</b> are DNA sites that bind activators and raise transcription, from upstream, downstream or inside an intron, in either orientation, sometimes very far off: the limb enhancer of the <i>Sonic hedgehog</i> gene lies about a million base pairs from it. The DNA between loops out, so the activator on the enhancer touches the <b>Mediator</b> complex and RNA polymerase II at the promoter.</p>
      <p>Activators have a DNA-binding domain and an activation domain, which can be swapped between proteins and still work. Many recruit enzymes that open chromatin. Repressors bind <b>silencers</b>. <b>Insulators</b> keep an enhancer from reaching the wrong gene.</p>
      <p>Control is <b>combinatorial</b>: a gene is on in the cells that hold the right combination of a few factors, so a few thousand transcription factors can specify hundreds of cell types.</p>
      <p>After transcription, control continues: which exons are spliced (4.3), how long an mRNA lasts, whether it is translated. Small RNAs do much of this. A <b>microRNA</b> about 22 nucleotides long guides a protein complex (RISC) to mRNAs it partly matches and represses them. Andrew Fire and Craig Mello showed in 1998 that double-stranded RNA silences a matching gene (RNA interference), and Victor Ambros and Gary Ruvkun found the first microRNA, <i>lin-4</i>, in worms in 1993.</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: 'An enhancer loops to the promoter',
  },
  {
    kicker: '5.6', title: 'Epigenetics', sub: 'marks a cell passes on',
    body: `
      <p class="lede">Some states of a gene, on or off, are copied when a cell divides though the DNA sequence is unchanged. These heritable marks are <b>epigenetic</b>.</p>
      <p><b>DNA methylation:</b> methyl groups on cytosines in CG pairs, usually silencing. After replication, an enzyme reads the old strand’s methyl groups and methylates the new strand to match, so the pattern is inherited. <b>Histone marks:</b> acetylation loosens chromatin and goes with activity; some methylations compact it.</p>
      <p><b>X inactivation.</b> A female mammal has two X chromosomes, a male one. In 1961 Mary Lyon proposed that early in the embryo each cell shuts down one X at random, and all its descendants keep the same one off. The silent X is condensed as a <b>Barr body</b>: a cell with <i>n</i> X chromosomes has <i>n</i> − 1. A long noncoding RNA, <i>Xist</i>, coats the X it comes from and silences it.</p>
      <p>The figure is a cat heterozygous for an X-linked coat gene, <i>X</i><sup>O</sup> (orange) and <i>X</i><sup>o</sup> (black). Each patch is the clone of one embryonic cell; in the figure ${Math.round(M.ORANGE_SHARE * 100)}% of the coat ended up orange. (Real calicos also have white spotting from another gene.) Calicos are nearly all female; the rare males are XXY.</p>
      <p><b>Genomic imprinting:</b> a few genes are expressed from only one parent’s copy, set by methylation in the egg or sperm. In mice and humans, <i>Igf2</i> is expressed from the father’s chromosome and <i>H19</i> from the mother’s. Losing the paternal copy of a region of chromosome 15 causes Prader–Willi syndrome; losing the maternal copy causes Angelman syndrome.</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: 'Random X inactivation',
  },
];

export const PLATES = {
  lacDNA: { text: 'The lac region: lacI with its own promoter, then the operon’s promoter, operator and the three genes.', facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: 'The Lac repressor, a tetramer. On the operator it blocks transcription; with inducer bound it lets go.', facts: s => [['on the operator', M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: 'Allolactose, made from lactose, binds the repressor and changes its shape.', facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: 'RNA polymerase transcribing lacZ, lacY and lacA into one mRNA.', facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: 'The chromosome’s lac region: I⁺ Oᶜ Z⁻. Its operator cannot bind repressor, so its broken lacZ is transcribed all the time.', facts: () => [['genotype', 'I⁺ Oᶜ Z⁻'], ['makes', 'inactive protein, always']] },
  fprime: { text: 'The F′ plasmid’s lac region: normal, so repressed until inducer is added.', facts: s => [['genotype', 'I⁺ O⁺ Z⁺'], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: 'Repressors from either lacI gene diffuse through the cell and can bind any O⁺, but not Oᶜ.', facts: () => [['acts', 'in trans']] },
  enzyme: { text: 'What the two lacZ genes make: grey inactive protein from Z⁻, red β-galactosidase from Z⁺.', facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: 'Transcription of lacZYA in the four conditions: high only with lactose and without glucose.', facts: () => M.CONDS.map(c => [`glucose ${yes(c.glucose)}, lactose ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: 'Glucose (white), lactose (grey), and CAP–cAMP (blue), which binds near the promoter only when glucose is gone.', facts: () => [['glucose present', 'cAMP low'], ['glucose absent', 'cAMP high']] },
  leader: { text: 'The trp leader: region 1 (ink, with the two Trp codons), 2 (blue), 3 (red) and 4 (grey). 3:4 is the terminator; 2:3 prevents it.', facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: 'The ribosome translating the leader peptide just behind the polymerase. Where it stops decides which hairpin forms.', facts: () => [['leader peptide', M.TRP.peptide], ['Trp at', M.TRP_W.join(', ')]] },
  trpPol: { text: 'RNA polymerase making the leader. A 3:4 hairpin makes it let go.', facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: 'DNA with an enhancer far upstream of the promoter. The DNA between loops out.', facts: () => [['enhancer to promoter', 'can be ~10⁶ bp']] },
  activator: { text: 'An activator on the enhancer. Through the loop it reaches Mediator and the polymerase.', facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: 'RNA polymerase II, the general transcription factors and Mediator at the promoter.', facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: 'The coat: orange where the cells’ active X carries the orange allele, black where it carries the black one.', facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ['founder cells', `${M.XI.founders}`]] },
  nucleus: { text: 'A nucleus of the coat: one X active, the other condensed as a Barr body.', facts: () => [['Barr bodies, XX', `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};
