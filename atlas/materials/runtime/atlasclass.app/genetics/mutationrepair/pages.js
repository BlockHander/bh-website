// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Mutation and repair', sub: 'how DNA changes, and how cells fix it',
    body: `
      <p class="lede">DNA is copied with very few errors, but not none, and it is damaged every day by chemicals, radiation and its own instability. A change in the sequence that is passed on is a <b>mutation</b>.</p>
      <p>Mutations are the raw material of evolution and the cause of genetic disease and cancer. This chapter sorts them by size, from one base to whole sets of chromosomes, shows how geneticists proved they arise at random and how they test chemicals for causing them, and follows the repair systems that keep the error rate near one in a billion.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: 'One codon, four mutations',
  },
  {
    kicker: '6.1', title: 'Point mutations', sub: 'one base changed, added or lost',
    body: `
      <p class="lede">The figure shows the start of the mRNA of human β-globin, ${codons(M.HBB)}, and the protein it encodes. The first methionine is removed, so the sixth amino acid is the glutamate encoded by GAG.</p>
      <table class="data">
        <tr><th>mutation</th><th>codon 6</th><th>protein from there</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p>A <b>silent</b> (synonymous) mutation changes a codon to another for the same amino acid, most often at the third base. A <b>missense</b> mutation changes the amino acid. GAG → GUG, glutamate to valine, is the sickle-cell mutation: the valine makes deoxygenated hemoglobin stick together in long fibers that bend red cells into sickles. A <b>nonsense</b> mutation makes a stop codon and cuts the protein short. Inserting or deleting a number of bases that is not a multiple of three is a <b>frameshift</b>: every codon after it is read in the wrong frame, usually until a stop codon turns up.</p>
      <p>Base substitutions come in two kinds. A <b>transition</b> swaps a purine for a purine (A ↔ G) or a pyrimidine for a pyrimidine (C ↔ T). A <b>transversion</b> swaps a purine for a pyrimidine or back. Of the ${M.SUBS.length} possible changes, ${M.N_TRANSITIONS} are transitions and ${M.N_TRANSVERSIONS} transversions, yet transitions are the more common in real genomes: the mispairs that cause them fit the helix better.</p>
      <p>A <b>forward</b> mutation changes the wild type; a <b>reverse</b> mutation (reversion) restores it. A <b>suppressor</b> mutation elsewhere hides the first one’s effect without undoing it.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: 'Silent, missense, nonsense, frameshift',
  },
  {
    kicker: '6.2', title: 'Mutations are random', sub: 'the fluctuation test',
    body: `
      <p class="lede">Bacteria exposed to a virus soon include resistant cells. Did the virus cause the resistance, or were resistant mutants already there? In 1943 Salvador Luria and Max Delbrück answered with a test of variances.</p>
      <p>If the virus induces resistance, every culture of the same size should give about the same number of resistant colonies, varying only by chance, so the variance would be close to the mean. If mutations happen at random during growth, a culture where one arose early is full of resistant descendants (a <b>jackpot</b>), and most cultures have none: the variance is far above the mean.</p>
      <p>The figure uses hypothetical counts in the pattern they found. Twenty separate cultures, each plated with phage: mean ${M.mean(M.CULTURES)}, variance ${Math.round(M.variance(M.CULTURES))}. Twenty samples of one big culture: mean ${M.mean(M.SAMPLES)}, variance ${M.variance(M.SAMPLES).toFixed(1)}, as expected from sampling alone. The mutations were there before the virus. Joshua and Esther Lederberg showed the same in 1952 by replica plating: resistant colonies sat at the same places on copies of a plate that had never met the selection.</p>
      <p>The cultures also give the <b>mutation rate</b>. Mutations arise at random, so the number per culture follows a Poisson distribution, and the share of cultures with none is P₀ = e<sup>−m</sup>. Here P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length}, so m = −ln ${M.P0} = ${M.M_MUT.toFixed(2)} mutations per culture. Divided by the ${sci(M.FLUCT.cells)} cells each culture grew to, the rate is about ${sci(M.MU)} per cell division.</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: 'Jackpots against sampling noise',
  },
  {
    kicker: '6.3', title: 'Mutagens', sub: 'and the Ames test',
    body: `
      <p class="lede">Mutations that arise without an outside cause are <b>spontaneous</b>: errors in replication, rare forms of the bases, and damage such as the loss of a base or the deamination of C to U. A <b>mutagen</b> raises the rate.</p>
      <table class="data">
        <tr><th>kind</th><th>example</th><th>what it does</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Most carcinogens are mutagens, so Bruce Ames built a fast test on that. <i>Salmonella</i> strains with a mutation in a <i>his</i> gene cannot make histidine and do not grow without it. Plated on a medium with only a trace of histidine, they form a colony only if a cell mutates back to <i>his</i><sup>+</sup>. Some strains revert by a base substitution, others by a frameshift, so the test shows which kind a chemical causes.</p>
      <p>Many chemicals become mutagens only after liver enzymes process them, so an extract of rat liver (S9) is added. In the figure’s hypothetical plates the control has ${M.AMES.control} revertant colonies and the test chemical ${M.AMES.test}, ${M.FOLD.toFixed(2)} times as many. A common rule calls a result positive at ${M.AMES.rule} times the control or more, rising with the dose.</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: 'Revertants: control and test',
  },
  {
    kicker: '6.4', title: 'DNA repair', sub: 'proofreading, mismatch repair, excision',
    body: `
      <p class="lede">The polymerase picks the right base most of the time; several later systems catch most of what it misses.</p>
      <table class="data">
        <tr><th>step</th><th>errors per base</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>about 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>Proofreading:</b> the polymerase’s 3′→5′ exonuclease removes a wrong base just added. <b>Mismatch repair</b> fixes mismatches left after replication. In <i>E. coli</i>, MutS finds the mismatch and the new strand is recognized because it is not yet methylated at GATC sites, so the old strand’s base is kept.</p>
      <p><b>Direct reversal</b> undoes the damage in place: photolyase splits thymine dimers using light, and a methyltransferase takes the alkyl group off O⁶-methylguanine. <b>Base excision repair</b> starts with a glycosylase that removes one damaged base, such as uracil. <b>Nucleotide excision repair</b>, in the figure, handles bulky damage that distorts the helix, like the <b>thymine dimer</b> UV light makes. In <i>E. coli</i> the UvrABC proteins cut the damaged strand on both sides, ${M.NER.cut[1] - M.NER.cut[0]} nucleotides apart; a helicase removes the piece, DNA polymerase I fills the gap using the other strand, and ligase seals it. Humans cut out 24 to 32 nucleotides with other proteins; people lacking one of them have <b>xeroderma pigmentosum</b>, with extreme sensitivity to sunlight and skin cancers.</p>
      <p>Breaks in both strands are joined by <b>nonhomologous end joining</b>, which can lose a few bases, or by <b>homologous recombination</b>, which copies the sister chromatid. Inherited faults in mismatch repair cause Lynch syndrome; in recombination (BRCA1, BRCA2), breast and ovarian cancer.</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: 'Nucleotide excision repair',
  },
  {
    kicker: '6.5', title: 'Chromosome rearrangements', sub: 'deletions, duplications, inversions, translocations',
    body: `
      <p class="lede">Larger mutations change the structure of a chromosome. The figure labels its segments A to G, with the centromere between D and E.</p>
      <table class="data">
        <tr><th>rearrangement</th><th>new order</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p>A <b>deletion</b> loses a segment; a large one is usually harmful in a heterozygote too, since a dose of one copy is not enough for some genes. Cri-du-chat syndrome is a deletion in the short arm of chromosome 5. A <b>duplication</b> repeats a segment. Duplicated genes are free to change, and gene families such as the globins arose that way.</p>
      <p>An <b>inversion</b> turns a segment around (bold in the table). A <b>paracentric</b> one lies within one arm; a <b>pericentric</b> one includes the centromere and can change the arms’ lengths. Inversions lose nothing, but in a heterozygote a crossover inside the loop gives gametes with missing or extra pieces, so recombinant offspring are lost and the genes in the inversion are inherited together.</p>
      <p>A <b>translocation</b> moves a segment to another chromosome. In a reciprocal translocation two chromosomes swap ends. The Philadelphia chromosome, a swap between 9 and 22, fuses <i>BCR</i> to <i>ABL</i> and causes chronic myeloid leukemia. A Robertsonian translocation fuses two acrocentric chromosomes at their centromeres; it is the cause of a few percent of Down syndrome.</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: 'Five arrangements of one chromosome',
  },
  {
    kicker: '6.6', title: 'Aneuploidy and polyploidy', sub: 'changes in chromosome number',
    body: `
      <p class="lede">The figure’s organism has ${M.PLOIDY.n} kinds of chromosome. A normal diploid has two of each, 2<i>n</i> = ${M.count(0)}.</p>
      <table class="data">
        <tr><th>karyotype</th><th>chromosomes</th><th>count</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p><b>Aneuploidy</b> is a gain or loss of single chromosomes, usually from <b>nondisjunction</b>, when homologs or sister chromatids fail to separate in meiosis. In humans most are lethal before birth. Down syndrome is trisomy 21 (${M.HUMAN.trisomy21} chromosomes), and its risk rises steeply with the mother’s age. Turner syndrome is 45,X (${M.HUMAN.turner}), the only viable human monosomy. Klinefelter syndrome is 47,XXY (${M.HUMAN.klinefelter}). Extra or missing X chromosomes are tolerated better than autosomes because all but one X are inactivated.</p>
      <p><b>Polyploidy</b> adds whole sets. It is rare in animals but common in plants: an <b>autopolyploid</b> doubles its own sets; an <b>allopolyploid</b> combines the sets of two species. Bread wheat is an allohexaploid of three ancestral species, 2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}. Triploids are usually sterile, because three sets cannot be shared evenly in meiosis: that is why the common banana (3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x}) and seedless watermelons have no seeds.</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: 'Euploid, aneuploid, polyploid',
  },
];

export const PLATES = {
  mrnaMut: { text: 'The first nine codons of the β-globin mRNA. Changed bases are drawn thicker.', facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ['codon 6', m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: 'The amino acids the mRNA encodes, one bead each; red where the mutation changed one.', facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: 'Resistant colonies from 20 separate cultures (hypothetical): mostly none, a few jackpots.', facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ['cultures with none', `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: 'Resistant colonies from 20 samples of one culture (hypothetical): only sampling noise.', facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: 'The control plate: his⁻ Salmonella with no added chemical. Each colony is a spontaneous revertant.', facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: 'The plate with the test chemical and liver extract.', facts: () => [['colonies', `${M.AMES.test}`], ['times the control', M.FOLD.toFixed(2)]] },
  dnaRepair: { text: 'The DNA being repaired: the damaged strand above, the intact template below.', facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: 'Two adjacent thymines joined by UV light into a cyclobutane dimer. It bends the helix and blocks replication.', facts: () => [['made by', 'UV light']] },
  excised: { text: 'The piece cut out around the dimer and removed by a helicase.', facts: () => [['length', `${M.NER.cut[1] - M.NER.cut[0]} nucleotides (E. coli)`]] },
  patch: { text: 'New DNA (red) made by DNA polymerase I from the intact strand, then sealed by ligase.', facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: 'The chromosome’s segments, A to G, with the centromere (ink) between D and E.', facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: 'The segments the rearrangement changed: doubled, turned around, or next to a gap.', facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ['includes the centromere', M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: 'The cell’s chromosomes, sorted by kind: three kinds, and how many copies of each.', facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: 'The extra chromosome of a trisomy: three copies of chromosome 2, from nondisjunction.', facts: () => [['human example', `trisomy 21, ${M.HUMAN.trisomy21} chromosomes`]] },
};
