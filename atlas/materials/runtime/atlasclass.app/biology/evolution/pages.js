// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Natural selection', sub: 'how populations change over generations',
    body: `
      <p class="lede">A population evolves when its genetic makeup changes from one generation to the next. Natural selection is the change that comes from some heritable traits leaving more offspring than others.</p>
      <p>In the figure, moths rest on bark darkened by soot. Birds find the light moths easily and eat them; the dark ones are hard to see. The survivors breed, and their offspring look like them. Generation by generation, the dark form spreads: ${M.MOTHS[0].n} of ${Mo.n} moths at the start, ${M.MOTHS[Mo.gens].n} after ${Mo.gens} generations.</p>
      <p>No moth changed color. Selection acts on individuals, but it is the <b>population</b> that evolves.</p>
      <p>This chapter covers how selection works and what it acts on, the other forces that change allele frequencies (drift, gene flow, mutation), the Hardy–Weinberg model of a population that is not evolving, the evidence for evolution and common ancestry, how trees of relationship are read, how new species form, and how life may have begun.</p>`,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: 'Moths on dark bark',
  },
  {
    kicker: '7.1', title: 'Introduction to natural selection', sub: 'variation, inheritance, overproduction, differential success',
    body: `
      <p class="lede">Natural selection follows from four observations about any population.</p>
      <table class="data">
        <tr><th>1</th><td>Individuals <b>vary</b> in their traits.</td></tr>
        <tr><th>2</th><td>Some of that variation is <b>heritable</b>: passed from parent to offspring in genes.</td></tr>
        <tr><th>3</th><td>More offspring are produced than can survive, so individuals <b>compete</b> for limited resources.</td></tr>
        <tr><th>4</th><td>Those whose heritable traits suit the environment better survive and reproduce more.</td></tr>
      </table>
      <p>So the favored heritable traits become more common in the next generation. The <b>environment</b> decides which traits are favored, and when it changes, so does the direction of selection.</p>
      <p><b>The peppered moth.</b> In industrial England, soot darkened tree trunks and the dark form became common. When air pollution was reduced, trunks lightened and the light form returned.</p>
      <p><b>A model.</b> Let birds eat ${pc(Mo.s)} of the light moths each generation and none of the dark. If a fraction <i>f</i> is dark, the dark fraction among the survivors is</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>generation</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>dark, expected</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>dark, in the figure</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>Selection is not random, but the variation it sorts arises by random mutation. A moth cannot become dark because dark would help.</p>`,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: 'The dark form spreads',
  },
  {
    kicker: '7.2', title: 'Natural selection acts on phenotypes', sub: 'directional, stabilizing and disruptive selection',
    body: `
      <p class="lede">Selection acts on <b>phenotypes</b>, the traits an organism shows, and through them on the genes that produce them. Its pressure comes from the environment: predators, climate, food, disease, competitors.</p>
      <p>In each panel, gray is the trait’s distribution before selection, blue is how well each trait value survives and reproduces, and red is the population after ${M.SEL.gens} generations.</p>
      <table class="data">
        <tr><th>selection</th><th>favors</th><th>the population</th></tr>
        <tr><td><b>directional</b></td><td>one extreme</td><td>mean shifts toward it</td></tr>
        <tr><td><b>stabilizing</b></td><td>the middle</td><td>variation narrows</td></tr>
        <tr><td><b>disruptive</b></td><td>both extremes</td><td>splits toward two forms</td></tr>
      </table>
      <p><b>Directional.</b> After a drought on the Galápagos left mainly large, hard seeds, ground finches with deeper beaks survived better, and the next generation’s average beak depth was larger.</p>
      <p><b>Stabilizing.</b> Human babies of very low or very high birth weight have historically survived less often than those of medium weight.</p>
      <p><b>Disruptive.</b> In one African finch, birds with small bills eat soft seeds and birds with large bills crack hard ones; medium bills do neither well.</p>
      <p><b>Sexual selection</b> favors traits that win mates, such as a peacock’s tail, even when they make survival harder.</p>`,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: 'Three ways to reshape a population',
  },
  {
    kicker: '7.3', title: 'Artificial selection', sub: 'humans choose who breeds',
    body: `
      <p class="lede">In <b>artificial selection</b>, people decide which individuals breed, choosing for traits they want. The mechanism is the same as natural selection; the selective agent is human.</p>
      <p>A breeder keeps the tallest ${pc(A.keep)} of a crop as parents each generation. In generation 0 the crop averages ${A.m0} cm; every plant kept is at least ${M.artCut(0).toFixed(1)} cm, and the kept plants average ${(A.m0 + M.ART_GAIN).toFixed(1)} cm. Their offspring average ${M.ART_MEAN[1].toFixed(1)} cm: taller, but less tall than their parents, because part of the variation in height came from soil and water rather than genes.</p>
      <table class="data">
        <tr><th>generation</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>mean height (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>Selection only sorts variation that already exists and is heritable.</p>
      <p><b>One wild species, many crops.</b> Wild mustard, <i>Brassica oleracea</i>, was bred into:</p>
      <table class="data">
        <tr><th>selected for</th><th>crop</th></tr>
        <tr><td>leaves</td><td>kale</td></tr>
        <tr><td>terminal bud</td><td>cabbage</td></tr>
        <tr><td>lateral buds</td><td>Brussels sprouts</td></tr>
        <tr><td>flowers and stems</td><td>broccoli</td></tr>
        <tr><td>stem</td><td>kohlrabi</td></tr>
      </table>
      <p>Dog breeds, all descended from wolves, are another example. Their great differences arose in a few thousand years.</p>`,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: 'Breeding from the tallest fifth',
  },
  {
    kicker: '7.4', title: 'Population genetics', sub: 'drift, bottlenecks, founders and gene flow',
    body: `
      <p class="lede">Evolution is a change in a population’s <b>allele frequencies</b>. Natural selection is one cause; random chance, migration and mutation are others.</p>
      <p><b>Mutation</b> is the source of new alleles; it is the raw material of all the others.</p>
      <p><b>Genetic drift</b> is a random change in allele frequency from one generation to the next, because which individuals happen to reproduce is partly chance. It is strongest in small populations. In the figure every population starts at <i>p</i> = ${M.DRIFT.p0}:</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>allele lost or fixed by generation ${M.DRIFT.gens}</td><td>${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)} of ${M.DRIFT.lines}</td><td>${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)} of ${M.DRIFT.lines}</td></tr>
        <tr><td><i>p</i> at generation ${M.DRIFT.gens}</td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} to ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>Drift ignores fitness: a harmful allele can be fixed and a useful one lost. It reduces genetic variation within a population.</p>
      <p>Two cases of drift. A <b>bottleneck</b>: a disaster or overhunting cuts a population to a few survivors, whose alleles may not represent the original population. A <b>founder effect</b>: a few individuals colonize a new place, and the new population carries only their alleles.</p>
      <p><b>Gene flow</b> is the movement of alleles between populations by migrating individuals or gametes. It makes populations more alike.</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: 'Drift in small and large populations',
  },
  {
    kicker: '7.5', title: 'Hardy–Weinberg equilibrium', sub: 'a population that is not evolving',
    body: `
      <p class="lede">For a gene with two alleles, let <i>p</i> be the frequency of <i>A</i> and <i>q</i> the frequency of <i>a</i>. Then</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>If gametes combine at random, an <i>AA</i> offspring needs <i>A</i> from both parents, probability <i>p</i>²; <i>aa</i>, <i>q</i>²; <i>Aa</i>, <i>pq</i> two ways, 2<i>pq</i>. That is the square in the figure. The allele frequencies come out unchanged, generation after generation, if five conditions hold:</p>
      <table class="data">
        <tr><td>a large population</td><td>no drift</td></tr>
        <tr><td>no migration</td><td>no gene flow</td></tr>
        <tr><td>no mutation</td><td>no new alleles</td></tr>
        <tr><td>random mating</td><td>no mate choice</td></tr>
        <tr><td>no natural selection</td><td>equal fitness</td></tr>
      </table>
      <p>Real populations rarely meet all five. The equation is a null model: a population that departs from it is evolving.</p>
      <p><b>Example.</b> White flowers are recessive. In a population at equilibrium, ${M.HWX.white} of ${M.HWX.n} plants are white:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>So about ${Math.round(hx.Aa * M.HWX.n)} of ${M.HWX.n} plants are purple but carry the white allele, and ${Math.round(hx.AA * M.HWX.n)} are <i>AA</i>. Always start from <i>q</i>²: the recessive phenotype is the only genotype seen directly.</p>
      <p><b>A test.</b> A count finds ${M.HWC.AA} <i>AA</i>, ${M.HWC.Aa} <i>Aa</i>, ${M.HWC.aa} <i>aa</i>. Then <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)}, and equilibrium predicts ${Math.round(hc.AA * M.HWC_N)}, ${Math.round(hc.Aa * M.HWC_N)}, ${Math.round(hc.aa * M.HWC_N)}. Too few heterozygotes: something, such as nonrandom mating, is acting. A chi-square test says whether a gap is bigger than chance.</p>`,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: 'p² + 2pq + q² = 1',
  },
  {
    kicker: '7.6', title: 'Evidence of evolution', sub: 'fossils, anatomy, molecules and geography',
    body: `
      <p class="lede">Evolution is supported by several independent kinds of evidence that agree with one another.</p>
      <p><b>Homologous structures</b> share an origin but may differ in function. In the figure, the forelimbs of a human, cat, whale and bat are built from the same bones in the same order: one upper-arm bone, two forearm bones, wrist bones, five digits. They are similar because they were inherited from a common ancestor, not because the jobs are similar.</p>
      <p><b>Analogous structures</b> do similar jobs but evolved independently: the wings of birds and of insects. That is <b>convergent evolution</b>, and it is not evidence of close relationship.</p>
      <p><b>Vestigial structures</b> are reduced remnants of structures that were functional in ancestors, such as the small hip bones of whales.</p>
      <p><b>Fossils.</b> Deeper rock layers are generally older, and their fossils show change over time. <b>Radiometric dating</b> gives absolute ages. Potassium-40 has a half-life of ${M.K40.half} billion years; a rock with ${pc(M.K40.left)} of its potassium-40 left has been through ${Math.log2(1 / M.K40.left)} half-lives, so is about ${M.K40_AGE} billion years old.</p>
      <p><b>Molecular evidence.</b> The more similar two species’ DNA and protein sequences, the more recently they shared an ancestor. Human and chimpanzee cytochrome c, a protein of the electron transport chain, are identical in amino-acid sequence.</p>
      <p><b>Biogeography.</b> Island species most resemble those of the nearest mainland, as on the Galápagos.</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: 'One set of bones, four uses',
  },
  {
    kicker: '7.7', title: 'Common ancestry', sub: 'what every living cell shares',
    body: `
      <p class="lede">Features shared by all living things are best explained by descent from a common ancestor.</p>
      <p><b>All three domains</b> (Bacteria, Archaea, Eukarya) share:</p>
      <table class="data">
        <tr><td>DNA and RNA</td><td>carry genetic information</td></tr>
        <tr><td>the genetic code</td><td>the same codons specify the same amino acids, with few exceptions</td></tr>
        <tr><td>ribosomes</td><td>translate mRNA into protein</td></tr>
        <tr><td>core metabolic pathways</td><td>glycolysis, for example</td></tr>
        <tr><td>a plasma membrane</td><td>a phospholipid bilayer</td></tr>
      </table>
      <p>That is why a human gene placed in a bacterium can be translated into the human protein.</p>
      <p><b>All eukaryotes</b> also share features bacteria lack, evidence that they descend from one eukaryotic ancestor:</p>
      <table class="data">
        <tr><td>membrane-bound organelles</td><td>nucleus, mitochondria</td></tr>
        <tr><td>linear chromosomes</td><td>bacteria have one circular chromosome</td></tr>
        <tr><td>genes that contain introns</td><td>removed from the RNA before translation</td></tr>
      </table>
      <p>In the figure the red pulses run from one ancestor down to each cell: the ribosomes and the code they read were inherited, not invented three times.</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: 'Three cells, one ancestry',
  },
  {
    kicker: '7.8', title: 'Continuing evolution', sub: 'resistance, evolving as we watch',
    body: `
      <p class="lede">All species continue to evolve. It can be seen in a few years where generations are short and selection is strong.</p>
      <p><b>Antibiotic resistance.</b> A culture holds ${M.BUGS[0].n} resistant cells among ${Dr.n}. Each treatment kills ${pc(Dr.kill)} of the susceptible cells and none of the resistant; the survivors divide and refill the dish.</p>
      <table class="data">
        <tr><th>round</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>resistant, expected</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>resistant, in the figure</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>The antibiotic does not cause resistance. The resistance alleles arose earlier by random mutation; the drug selects them by killing everything else.</p>
      <p>The same happens with insects and pesticides, weeds and herbicides, tumor cells and chemotherapy, and HIV and antiviral drugs. Influenza changes so quickly that the vaccine is remade each year. Pathogens that evolve to infect new hosts cause <b>emergent diseases</b>.</p>
      <p>The fossil record and genomes record the same continuing change over longer times.</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: 'Rounds of antibiotic',
  },
  {
    kicker: '7.9', title: 'Phylogeny', sub: 'reading and building evolutionary trees',
    body: `
      <p class="lede">A <b>phylogenetic tree</b> or <b>cladogram</b> is a hypothesis about how groups are related by descent.</p>
      <p>Each <b>node</b> is the most recent common ancestor of everything beyond it. Two groups are more closely related the more recent their shared node. Rotating branches about a node changes nothing.</p>
      <p>A <b>clade</b> is an ancestor and all its descendants. Clades are defined by <b>shared derived characters</b>, traits that arose in their common ancestor. Here each red bar marks where a trait arose:</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>The <b>outgroup</b>, the lancelet, shares none of these traits; it shows which state is ancestral. The simplest tree, with the fewest changes, is preferred (<b>parsimony</b>).</p>
      <p>Trees are built from morphology and, more reliably, from DNA and protein sequences. A cladogram shows only the order of branching; a phylogenetic tree may scale branch lengths to time or to the amount of change. A <b>molecular clock</b> uses a steady rate of mutation to estimate when lineages split.</p>
      <p>A tree is not a ladder: the leopard is not more evolved than the tuna. All living groups have evolved for equally long.</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: 'A cladogram of vertebrates',
  },
  {
    kicker: '7.10', title: 'Speciation', sub: 'one species becomes two',
    body: `
      <p class="lede">By the <b>biological species concept</b>, a species is a group whose members can interbreed in nature and produce viable, fertile offspring, and cannot do so with other groups.</p>
      <p>A new species forms when populations become <b>reproductively isolated</b>. Isolating barriers:</p>
      <table class="data">
        <tr><th>prezygotic</th><td>habitat, timing, courtship behavior, mechanical fit, gametes that do not fuse</td></tr>
        <tr><th>postzygotic</th><td>hybrids that do not survive; sterile hybrids (a mule, from a horse and a donkey); hybrids whose offspring fail</td></tr>
      </table>
      <p><b>Allopatric speciation</b>, in the figure: a geographic barrier divides a population. With no gene flow, the halves diverge by mutation, drift and selection. If they no longer interbreed when the barrier goes, they are two species.</p>
      <p><b>Sympatric speciation</b> happens without a barrier. In plants, an error in meiosis can produce <b>polyploid</b> offspring that cannot form fertile hybrids with the parent species, a new species in one generation.</p>
      <p><b>Tempo.</b> In <b>gradualism</b>, species change slowly and steadily; in <b>punctuated equilibrium</b>, long stasis is broken by rapid change. <b>Adaptive radiation</b> is the rapid rise of many species from one ancestor as new habitats or resources open, as with the Galápagos finches.</p>`,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: 'A barrier divides a population',
  },
  {
    kicker: '7.11', title: 'Variation and fitness in populations', sub: 'diversity is a population’s insurance',
    body: `
      <p class="lede">A population’s genetic variation determines how well it can survive an environmental change. Selection can only favor alleles that are already present.</p>
      <p>In the figure a blight crosses two fields. In the clone field every plant has the same genotype, and none survives. In the varied field, ${M.RESIST_N} of ${M.PLOT_N} plants carry resistance and remain to reseed it.</p>
      <p>This happened in Ireland in the 1840s. The potatoes grown were propagated as clones, and the potato blight killed almost all of them, causing famine.</p>
      <p><b>Fitness</b> is reproductive success: the number of offspring an individual leaves that survive to reproduce, relative to others. It is not strength or lifespan. <b>Relative fitness</b> divides each genotype’s success by the best:</p>
      <table class="data">
        <tr><th>genotype</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>offspring</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>relative fitness</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>Fitness depends on the environment. Where malaria is common, people heterozygous for the sickle-cell allele resist malaria and have the highest fitness; where it is absent, the same allele brings only cost. Such <b>heterozygote advantage</b> keeps both alleles in the population.</p>`,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: 'A blight in a clone field and a varied field',
  },
  {
    kicker: '7.12', title: 'Origin of life on Earth', sub: 'from simple molecules to cells',
    body: `
      <p class="lede">Earth formed about ${M.ORIGIN.earth} billion years ago. Its surface was too hostile for life until about ${M.ORIGIN.hostile} billion years ago, and the earliest fossil evidence of life is about ${M.ORIGIN.fossil} billion years old.</p>
      <p><b>Organic molecules without life.</b> In ${M.ORIGIN.year}, Stanley Miller and Harold Urey boiled water into a flask of methane (CH<sub>4</sub>), ammonia (NH<sub>3</sub>) and hydrogen (H<sub>2</sub>), passed sparks through it as lightning, and cooled the products. Within a week, amino acids had formed. Experiments like this show that organic monomers can arise from inorganic molecules, given energy.</p>
      <p>Organic molecules may also have formed near deep-sea hydrothermal vents, or arrived on meteorites.</p>
      <p>A model of the steps:</p>
      <table class="data">
        <tr><th>1</th><td>abiotic synthesis of monomers: amino acids, nucleotides</td></tr>
        <tr><th>2</th><td>monomers join into polymers, for example on hot rock or clay</td></tr>
        <tr><th>3</th><td>polymers are enclosed in membranes: <b>protocells</b> with an internal chemistry</td></tr>
        <tr><th>4</th><td>self-replicating molecules make inheritance possible</td></tr>
      </table>
      <p><b>The RNA world.</b> RNA can both store information and catalyze reactions (ribozymes), so it may have been the first genetic material, before DNA and proteins took over those roles.</p>`,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: 'The Miller–Urey experiment',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [['mean shift', `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `${f2(1 - (1 - M.SEL.narrow) * u)} × the start`]] : [['peaks at', `±${f2(M.SEL.split * u)} SD`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: 'Bark darkened by soot. Against it a light moth stands out to a bird and a dark one does not: the environment decides which color is favored.', facts: () => [['eaten each generation', `${pc(Mo.s)} of light moths, no dark`]] },
  moths: { text: 'The population. Color is heritable; offspring take their parent’s color. Moths turning red are the light ones the birds find; the gaps fill with offspring of the survivors.', facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: 'The fraction of dark moths each generation. Gray: what the model expects. Red: what these moths did. The rise is fastest when both forms are common.', facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark, here', f2(M.MOTHS[g].n / Mo.n)], ['dark, expected', f2(M.MOTH_F[g])]]; } },
  fitness: { text: 'Relative fitness of each trait value: how well individuals with it survive and reproduce in this environment. Selection reshapes the population toward the high parts.', facts: () => [['scale', 'top of the board = highest fitness']] },
  before: { text: 'The trait’s distribution at the start: most individuals near the middle, a few at either extreme.', facts: () => [['shape', 'bell curve']] },
  directional: { text: 'Directional selection: one extreme is favored, so the whole distribution moves that way.', facts: selFacts('directional') },
  stabilizing: { text: 'Stabilizing selection: intermediate values are favored and both extremes lose out, so variation shrinks around an unchanged mean.', facts: selFacts('stabilizing') },
  disruptive: { text: 'Disruptive selection: both extremes are favored over the middle, so the population splits toward two forms.', facts: selFacts('disruptive') },
  crop: { text: 'The crop’s plant heights in the current generation. The gray line is where the crop started.', facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ['spread (SD)', `${A.sd} cm`]]; } },
  chosen: { text: `The tallest ${pc(A.keep)}, kept as parents. Only they breed; the rest are discarded.`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ['parents’ mean', `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ['offspring mean', `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: 'The crop’s average height. Each generation it rises by half the parents’ advantage, the heritable half.', facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ['gain per generation', `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `Six populations of ${M.DRIFT.small} individuals (${2 * M.DRIFT.small} gene copies). Chance alone pushes p up and down until the allele is fixed (p = 1) or lost (p = 0).`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ['fixed or lost', `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ['first at generation', `${Math.min(...smallFix)}`]]; } },
  large: { text: `Six populations of ${M.DRIFT.large}. The same chance, averaged over many more individuals, moves p only a little.`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ['range of p', `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: 'The gene pool: allele frequencies among the gametes. Red is A (p), blue is a (q); p + q = 1. Along the top, the sperm; up the side, the eggs.', facts: hwFacts },
  AA: { text: 'Homozygous dominant: an A sperm meets an A egg, p × p.', facts: hwFacts },
  Aa: { text: 'Heterozygous: A sperm with a egg, or a sperm with A egg. Two rectangles, pq each: 2pq.', facts: hwFacts },
  aa: { text: 'Homozygous recessive: q × q. The only genotype you can count by eye when a is recessive, so problems start here.', facts: hwFacts },
  humerus: { text: 'The humerus: one bone in the upper limb of every one of these mammals, whatever the limb does.', facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: 'The radius and ulna: two forearm bones, long in the bat’s wing, short and broad in the whale’s flipper.', facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: 'The carpals, the wrist bones, in the same place in every limb.', facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: 'Metacarpals and phalanges: five digits. Long and spread in the bat, where they hold the wing; short in the cat’s paw.', facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: 'The plasma membrane, a phospholipid bilayer, bounds every cell. The plant cell and the bacterium also have cell walls, made of different materials.', facts: () => [['in', 'all three']] },
  dna: { text: 'DNA is the genetic material of all three. The bacterium’s single chromosome is circular and sits in the cytoplasm; the eukaryotes’ linear chromosomes are in a nucleus.', facts: () => [['DNA', 'all three'], ['nucleus', 'eukaryotes only']] },
  organelles: { text: 'Mitochondria, membrane-bound organelles. Found in eukaryotes, never in bacteria: evidence that all eukaryotes share one ancestor.', facts: () => [['in', 'plant and animal cells']] },
  ribo: { text: 'Ribosomes translate mRNA into protein in every living cell, reading the same genetic code.', facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: 'The common ancestor and the lineages from it. The eukaryotes share a more recent ancestor with each other than with the bacterium.', facts: () => [['inherited by all', 'DNA, code, ribosomes, membrane']] },
  dish: { text: 'A culture dish of agar. Each round, the antibiotic is added and then washed away, and the survivors regrow.', facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: 'The bacteria. Gray cells are susceptible; red carry a resistance allele that arose earlier by mutation. Cells that divide pass their type on.', facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `The antibiotic kills ${pc(Dr.kill)} of susceptible cells each round and no resistant ones. It selects; it does not mutate.`, facts: () => [['kills', `${pc(Dr.kill)} of susceptible`]] },
  stem: { text: 'The lineage that leads to the leopard, and the nodes where other lineages split from it. Each node is a common ancestor.', facts: s => [['time reached', `${f2(M.treeS(s.c) / M.TREE.top)} of the way`]] },
  outgroup: { text: 'The lancelet: a chordate without a backbone. As the outgroup it has none of the derived traits, so it shows the ancestral state of each.', facts: () => [['derived traits', '0 of 5']] },
  branches: { text: 'The taxa at the tips are living groups. The tuna and the leopard are equally modern; the tree records how long ago lineages separated, not which is higher.', facts: () => M.TAXA.slice(1).map((t, i) => [t, `${i + 1} of 5 traits`]) },
  traits: { text: 'Shared derived characters, each gained once on the branch below the clade that has it.', facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: 'The western half. With no gene flow from the east, its own mutations, drift and selection move it one way (red).', facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: 'The eastern half, changing in its own way (blue).', facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: 'A river that the animals cannot cross: no gene flow. When it goes, the two groups meet but no longer interbreed: two species.', facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: 'A clone field: every plant has the same genotype, so a pathogen that kills one kills all.', facts: () => [['resistant', `0 of ${M.PLOT_N}`]] },
  diverse: { text: 'A varied field: different genotypes. Some (blue) carry resistance, so the population survives the blight.', facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: 'The pathogen front. It kills only plants without a resistance allele.', facts: s => [['across the fields', pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: 'The boiling flask stood for the early ocean. Heating it sent water vapor into the gas flask.', facts: () => [['contents', 'water']] },
  atmosphere: { text: 'The gas flask: methane, ammonia and hydrogen with water vapor, a reducing atmosphere. Sparks between the electrodes supplied energy, as lightning would.', facts: () => [['gases', 'CH₄, NH₃, H₂, H₂O'], ['energy', 'electric sparks']] },
  condenser: { text: 'The condenser cooled the gases so that water and the new molecules fell back as liquid, like rain.', facts: () => [['role', 'cooling']] },
  trap: { text: 'Samples were taken here. They held amino acids and other organic compounds that were not present at the start.', facts: () => [['found', 'amino acids']] },
  molecules: { text: 'Molecules circulating. Gray: the starting gases and water. Red: organic molecules made in the spark, carried down into the water.', facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};
