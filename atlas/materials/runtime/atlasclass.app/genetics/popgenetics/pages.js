// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Population and quantitative genetics', sub: 'genes in populations, and traits that vary by degrees',
    body: `
      <p class="lede">Mendel followed one cross at a time. Population genetics follows every copy of a gene in a population, and asks what makes their frequencies change from one generation to the next.</p>
      <p>Four forces change them: mutation, migration, natural selection and genetic drift. Without them, Hardy and Weinberg showed, frequencies stay put. This chapter counts alleles, tests for that balance, then adds inbreeding, selection and drift one at a time, and ends with traits like height, set by many genes and the environment together.</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: 'Genotypes to alleles',
  },
  {
    kicker: '7.1', title: 'Allele frequencies', sub: 'counting the copies',
    body: `
      <p class="lede">A <b>population</b>, in genetics, is a group of individuals that interbreed. Its <b>gene pool</b> is every allele they carry. The MN blood group suits counting well: the <i>M</i> and <i>N</i> alleles are codominant, so every genotype can be read off directly.</p>
      <table class="data">
        <tr><th>genotype</th><th>people</th><th>genotype frequency</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>In this hypothetical sample of ${M.N_PEOPLE.toLocaleString('en-US')} people there are ${(2 * M.N_PEOPLE).toLocaleString('en-US')} alleles. Each <i>MM</i> person carries two <i>M</i>, each <i>MN</i> person one:</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>Equivalently, p is the frequency of <i>MM</i> plus half that of <i>MN</i>. In the figure each person is a bar with two halves, one per allele; the halves are then sorted by allele. Allele frequencies are what passes to the next generation, since each gamete carries one allele.</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: 'Counting alleles',
  },
  {
    kicker: '7.2', title: 'The Hardy–Weinberg law', sub: 'p² + 2pq + q² = 1',
    body: `
      <p class="lede">In 1908 G. H. Hardy and Wilhelm Weinberg each showed that with random mating, allele frequencies do not change by themselves, and genotype frequencies settle at fixed proportions after one generation.</p>
      <p>If gametes meet at random, an <i>A</i> egg meets an <i>A</i> sperm with probability p × p. So the genotypes are <b>p²</b> <i>AA</i>, <b>2pq</b> <i>Aa</i> and <b>q²</b> <i>aa</i>, and these give gametes with <i>A</i> at p² + pq = p again. That holds when the population is large, mating is random, and there is no mutation, migration or selection. Each broken assumption is a force that changes the frequencies, which is what makes the law a baseline.</p>
      <p>The figure plots the three proportions against p. Heterozygotes are most common at p = ½. When an allele is rare, almost all its copies are in heterozygotes. Cystic fibrosis affects about 1 in ${M.CF.births.toLocaleString('en-US')} births in people of northern European descent, so q² = 1/${M.CF.births.toLocaleString('en-US')}, q = ${M.CF_Q}, and carriers are 2pq = ${pct(M.CF_CARRIER)}, about 1 in ${Math.round(1 / M.CF_CARRIER)}: about ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} times as many carriers as affected people.</p>
      <p><b>X-linked genes.</b> Males have one X, so the share of affected males is q itself. Red–green color blindness affects about ${pct(M.XL.q, 0)} of men of European descent; women need two copies, so about q² = ${pct(M.XL.q ** 2, 2)} are affected.</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: 'Genotype frequencies against p',
  },
  {
    kicker: '7.3', title: 'Testing Hardy–Weinberg', sub: 'the χ² test, one degree of freedom',
    body: `
      <p class="lede">Does a sample fit Hardy–Weinberg proportions? Estimate p from the sample, compute the expected counts, and compare them with χ².</p>
      <table class="data">
        <tr><th>genotype</th><th>observed</th><th>expected</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}. There are three classes, but the degrees of freedom are 3 − 1 − 1 = ${M.DF}: one is lost because the counts must add to N, and one more because p was estimated from the same data. The 5% critical value for 1 df is ${M.CRIT}, so the sample fits.</p>
      <p>A poor fit points to a broken assumption. Too few heterozygotes suggests inbreeding, or a sample that mixes populations with different frequencies (the <b>Wahlund effect</b>). Too few of one homozygote can mean selection against it, before the sample was taken.</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: 'Observed and expected',
  },
  {
    kicker: '7.4', title: 'Inbreeding', sub: 'mating among relatives',
    body: `
      <p class="lede">Relatives share alleles inherited from common ancestors, so their children are more often homozygous. The <b>inbreeding coefficient</b> F is the probability that an individual’s two alleles at a locus are identical by descent, copies of one ancestral allele.</p>
      <p>To find F, trace each loop from one parent up to a common ancestor and down to the other parent. If n people are on the loop (the child not counted), the chance that one allele passes all the way round is (½)<sup>n</sup>. For first cousins each loop has ${M.LOOP} people and there are two grandparents:</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>(If the common ancestor is itself inbred, each term is multiplied by 1 + F<sub>A</sub>.) Inbreeding moves genotypes from heterozygotes to homozygotes without changing allele frequencies:</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>For a recessive allele at q = ${M.INB.q}, a random couple’s child is <i>aa</i> with probability ${M.pAA(M.INB.q, 0).toFixed(4)}; a first cousins’ child, ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)}, about ${M.INB_RATIO.toFixed(1)} times as often. The rarer the allele, the larger the ratio, which is why rare recessive disorders turn up disproportionately among the children of relatives. The loss of fitness that follows is <b>inbreeding depression</b>. Self-fertilization halves the heterozygotes every generation.</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: 'Two loops, F = 1/16',
  },
  {
    kicker: '7.5', title: 'Natural selection', sub: 'fitness and the change in q',
    body: `
      <p class="lede">The <b>fitness</b> w of a genotype is its relative contribution to the next generation. If <i>AA</i>, <i>Aa</i> and <i>aa</i> have fitnesses w<sub>AA</sub>, w<sub>Aa</sub>, w<sub>aa</sub>, one generation of selection gives</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>A recessive lethal</b> (w<sub>aa</sub> = 0) falls as q<sub>t</sub> = q₀/(1 + tq₀). From ${M.LETHAL.q0} it is ${M.qLethal(10).toFixed(3)} after 10 generations, but halving from q takes 1/q generations, so a rare allele hides in heterozygotes and declines very slowly. A dominant lethal, by contrast, is gone in one generation. Rare harmful alleles persist at a balance between new mutation and selection, about q̂ = √(μ/s) for a recessive: ${M.Q_MUTSEL} for μ = 10<sup>−6</sup> and a lethal.</p>
      <p><b>Heterozygote advantage</b> (overdominance) keeps both alleles. With fitnesses 1 − s, 1, 1 − t, q settles at q̂ = s/(s + t); in the figure s = ${M.HETADV.s}, t = ${M.HETADV.t}, q̂ = ${M.Q_HAT}. The textbook case is sickle cell: in regions with malaria, <i>Hb<sup>A</sup>Hb<sup>S</sup></i> carriers are protected from severe malaria while <i>Hb<sup>S</sup>Hb<sup>S</sup></i> people have sickle-cell disease, and the <i>Hb<sup>S</sup></i> allele stays common.</p>
      <p><b>Migration</b> (gene flow) mixes populations: if a fraction m of each generation arrives from a population with frequency Q, q′ = (1 − m)q + mQ, and the difference shrinks by a factor of 1 − m each generation.</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: 'Two kinds of selection',
  },
  {
    kicker: '7.6', title: 'Genetic drift', sub: 'chance in small populations',
    body: `
      <p class="lede">Each generation’s alleles are a sample of the last one’s. In a small population the sample can stray far, so frequencies wander at random: <b>genetic drift</b>.</p>
      <p>The figure runs ${M.DRIFT.pops} populations of ${M.DRIFT.N} individuals (${2 * M.DRIFT.N} alleles each), all starting at p = ${M.DRIFT.p0}, for ${M.DRIFT.gens} generations. Each drifts until the allele is <b>fixed</b> (p = 1) or <b>lost</b> (p = 0), after which nothing changes. By the end ${M.FIXED} are fixed, ${M.LOST} lost and ${M.DRIFT.pops - M.FIXED - M.LOST} still segregating. Populations diverge from each other, each loses variation, yet the average across them stays near ${M.DRIFT.p0}: the chance that an allele is eventually fixed is its current frequency. A new neutral mutation starts at 1/(2N), so it is almost always lost; the rare one that is fixed takes about 4N generations.</p>
      <p>What counts is the <b>effective population size</b> N<sub>e</sub>, usually smaller than the head count. With unequal numbers of breeding males and females, N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>): ${M.NE_EX.m} males and ${M.NE_EX.f} females make N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)}, not ${M.NE_EX.m + M.NE_EX.f}.</p>
      <p>A <b>founder effect</b> is drift when a few people start a new population: Ellis–van Creveld syndrome, a rare recessive form of dwarfism, is far more common among the Old Order Amish of Lancaster County, descended from a small group of founders. A <b>bottleneck</b> is a crash in numbers: northern elephant seals were hunted to perhaps 20 animals in the 1890s, and today’s large population has very little genetic variation.</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: 'Ten populations drifting',
  },
  {
    kicker: '7.7', title: 'Quantitative traits', sub: 'many genes, heritability, and response to selection',
    body: `
      <p class="lede">Height, yield and blood pressure vary continuously. They are <b>quantitative</b> (polygenic) traits: many genes, each with a small effect, plus the environment.</p>
      <p>In 1909 Herman Nilsson-Ehle crossed red and white wheat. Kernel color followed three genes with additive alleles: n such genes give ${M.classes(3)} = 2n + 1 color classes in the F₂, the extremes each (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}. With more genes and some environmental noise, the classes blur into a bell curve.</p>
      <p>The trait’s variance splits as V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>, and V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub> (additive, dominance, interaction). <b>Broad-sense heritability</b> is H² = V<sub>G</sub>/V<sub>P</sub>; <b>narrow-sense</b> h² = V<sub>A</sub>/V<sub>P</sub> is the part that makes offspring resemble their parents. It is estimated from the resemblance of relatives, for instance twins: h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>). Heritability belongs to one population in one environment. It says nothing about why two groups differ.</p>
      <p>Breeders predict the <b>response to selection</b> with</p>
      <p class="eq">R = h²S</p>
      <p>where S, the selection differential, is how far the chosen parents’ mean lies above the population’s. In the figure (hypothetical) the population has mean ${M.QT.mean}, the top ${Math.round(M.SHARE * 100)}% are bred, with mean ${M.QT.sel}, so S = ${M.S_DIFF}; with h² = ${M.QT.h2}, the offspring average ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}. The genes behind such traits are found as <b>QTLs</b> (quantitative trait loci) by mapping, and in humans by genome-wide association studies (8.5).</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: 'R = h²S',
  },
];

export const PLATES = {
  genotypes: { text: 'The sample’s people, as bars sized by count: MM, MN and NN. Each bar’s two halves are the two alleles.', facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: 'The same alleles sorted: M (red) and N (blue).', facts: () => [['M', `${2 * M.MN.MM + M.MN.MN} of ${2 * M.N_PEOPLE}, p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}, q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: 'The homozygotes at Hardy–Weinberg equilibrium: p² and q².', facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: 'The heterozygotes, 2pq: highest, ½, when p = ½.', facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ['Aa', M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: 'The genotype counts in the sample.', facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: 'The counts Hardy–Weinberg predicts from the sample’s own p.', facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)} (df ${M.DF})`]] },
  family: { text: 'A first-cousin marriage: the cousins’ parents are brother and sister.', facts: () => [['F of their child', '1/16']] },
  loopA: { text: 'One path from cousin to cousin through the grandfather: five people, so (½)⁵.', facts: () => [['people on the loop', `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: 'The second path, through the grandmother: another (½)⁵.', facts: () => [['people on the loop', `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: 'A recessive lethal allele: aa never reproduces, but carriers hide it.', facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: 'An allele kept by heterozygote advantage, rising from rare to its balance point.', facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: 'Each line one population’s allele frequency: red if it ends fixed, blue if lost, grey if still segregating.', facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ['still segregating', `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: 'The average of the ten populations, which drift does not move on average.', facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: 'The trait in the population: a bell curve.', facts: () => [['mean', `${M.QT.mean}`], ['standard deviation', `${M.QT.sd}`]] },
  selected: { text: 'The parents chosen for breeding: everyone above the cut-off.', facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ['their mean', `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: 'Their offspring: shifted by only h² of the parents’ advantage.', facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};
