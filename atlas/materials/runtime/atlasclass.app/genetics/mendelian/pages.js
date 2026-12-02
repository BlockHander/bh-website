// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Mendelian inheritance', sub: 'segregation, assortment and probability',
    body: `
      <p class="lede">Genes come in pairs, and a parent hands on one of each pair at random. Almost everything in this chapter follows from that one sentence and the rules of probability.</p>
      <p>Gregor Mendel worked it out from garden peas. He published his results in 1866, and they were ignored until three botanists, Hugo de Vries, Carl Correns and Erich von Tschermak, found the same patterns in 1900.</p>
      <p>The chapter starts with one gene, then two, then any number, and shows how to predict a cross and how to test a prediction against counts. Then it turns to genes whose alleles blend, kill or mask one another, and to reading inheritance from a family tree.</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: 'Rr × Rr',
  },
  {
    kicker: '1.1', title: 'The law of segregation', sub: 'one allele from each parent',
    body: `
      <p class="lede">Mendel crossed true-breeding round-seeded peas with wrinkled-seeded ones. Every F<sub>1</sub> seed was round. When the F<sub>1</sub> plants self-fertilized, the F<sub>2</sub> was about 3 round : 1 wrinkled. He saw the same for all seven traits he studied:</p>
      <table class="data">
        <tr><th>trait</th><th>dominant</th><th>recessive</th><th>ratio</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>all seven</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>His explanation: each plant carries two copies of a hereditary factor, now called a <b>gene</b>, and the copies can differ. The versions are <b>alleles</b>: <i>R</i> (round) and <i>r</i> (wrinkled). The two alleles of a plant <b>segregate</b> into different gametes, so an <i>Rr</i> plant makes <i>R</i> and <i>r</i> gametes in equal numbers. Gametes combine at random.</p>
      <p>The square in the figure is a <b>Punnett square</b>: eggs down the side, sperm across the top, and each cell one equally likely fertilization. Genotypes come out 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>. Because <i>R</i> is <b>dominant</b>, <i>RR</i> and <i>Rr</i> look alike, and the phenotypes are 3 : 1.</p>
      <p>A round seed may be <i>RR</i> or <i>Rr</i>. A <b>testcross</b> to the recessive <i>rr</i> tells them apart: <i>RR</i> × <i>rr</i> gives all round, <i>Rr</i> × <i>rr</i> gives 1 round : 1 wrinkled.</p>
      <p>The physical basis is meiosis: the two alleles sit on the two members of a pair of homologous chromosomes, which go to different gametes in meiosis I.</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: 'A monohybrid cross',
  },
  {
    kicker: '1.2', title: 'Independent assortment', sub: 'the branch method',
    body: `
      <p class="lede">Genes on different chromosomes assort independently: which allele of one gene a gamete gets says nothing about which allele of the other it gets.</p>
      <p>So a cross of two genes is two one-gene crosses at once, and probabilities multiply. In <i>Aa Bb</i> × <i>Aa Bb</i>, P(<i>A</i>_) = 3/4 and P(<i>B</i>_) = 3/4, so</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>and the four phenotypes come in the ratio 9 : 3 : 3 : 1. The figure draws this as a <b>branch diagram</b>: one fork per gene, each branch weighted by its probability, and a leaf's probability the product along its path.</p>
      <p>The method scales where Punnett squares do not. For three genes, <i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>:</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>genes heterozygous in both parents</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>kinds of gamete</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>genotypes among offspring</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>phenotypes (complete dominance)</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>cells in the Punnett square</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>Two rules do all the work. <b>Product rule</b>: for independent events, P(A and B) = P(A) P(B). <b>Sum rule</b>: for mutually exclusive events, P(A or B) = P(A) + P(B). The chance of a heterozygote from <i>Aa</i> × <i>Aa</i> is 1/4 + 1/4 = 1/2: <i>A</i> from the egg and <i>a</i> from the sperm, or the other way round.</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: 'Probabilities multiply along a branch',
  },
  {
    kicker: '1.3', title: 'The binomial', sub: 'how many of a family',
    body: `
      <p class="lede">Two carriers of a recessive condition have a 1/4 chance that each child is affected, independently. What is the chance that exactly two of their four children are?</p>
      <p>One order, say affected, affected, unaffected, unaffected, has probability (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256. But the two affected children could be any two of the four, and there are C(4, 2) = 6 such orders, all mutually exclusive:</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>In general, if each of <i>n</i> independent trials succeeds with probability <i>p</i>,</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>affected of 4</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>probability (/256)</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>The five chances add to 1. The likeliest family has one affected child, not the “expected” 4 × 1/4 = 1: ratios describe large numbers, and a family of four is small.</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: 'Families of four, by number affected',
  },
  {
    kicker: '1.4', title: 'Testing a ratio', sub: 'the chi-square goodness-of-fit test',
    body: `
      <p class="lede">Counts never match a ratio exactly. The <b>chi-square test</b> asks whether the gap is small enough to be chance.</p>
      <p>Mendel’s dihybrid F<sub>2</sub> had ${M.NTOT} seeds. The null hypothesis is that the genes assort independently, so the classes should be 9 : 3 : 3 : 1, and the expected count of a class is ${M.NTOT} times its fraction:</p>
      <table class="data">
        <tr><th>class</th><th>observed <i>o</i></th><th>expected <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>There are 4 classes, so <b>degrees of freedom</b> = 4 − 1 = ${M.DF}. The critical value for df = 3 at <i>p</i> = 0.05 is ${M.CRIT[3]}. Here χ² is far below it (<i>p</i> ≈ ${f(M.P_VALUE)}): we fail to reject independent assortment.</p>
      <p>Two cautions. The test uses <b>counts</b>, never percentages, because the same percentages from more seeds are stronger evidence. And it needs every expected count to be at least about 5.</p>
      <p>A large χ² means the data do not fit; it does not say why. Linked genes (chapter 2), a lethal allele, or seeds that died unevenly can all push it up.</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: 'Observed against expected',
  },
  {
    kicker: '1.5', title: 'Dominance and its exceptions', sub: 'blending, both, and death',
    body: `
      <p class="lede">Dominance is a relation between two alleles’ effects on a phenotype, not a property of an allele. Mendel’s seven traits happened to show complete dominance.</p>
      <p><b>Incomplete dominance:</b> the heterozygote is in between. Red snapdragons (<i>C</i><sup>R</sup><i>C</i><sup>R</sup>) crossed with white (<i>C</i><sup>W</sup><i>C</i><sup>W</sup>) give pink, and pink × pink gives 1 red : 2 pink : 1 white. The phenotype ratio is the genotype ratio, because every genotype looks different. One <i>C</i><sup>R</sup> allele makes half as much pigment as two.</p>
      <p><b>Codominance:</b> the heterozygote shows both. In the ABO blood groups, <i>I</i><sup>A</sup> and <i>I</i><sup>B</sup> each put their own sugar on red blood cells, so <i>I</i><sup>A</sup><i>I</i><sup>B</sup> is type AB, and both are dominant to <i>i</i>. Three alleles give ${M.genotypeCount(3)} genotypes but ${M.ABO.phenotypes} phenotypes (A, B, AB, O). With <i>n</i> alleles of a gene there are <i>n</i>(<i>n</i> + 1)/2 genotypes.</p>
      <p><b>Lethal alleles:</b> in 1905 Lucien Cuénot found that yellow mice crossed together gave yellow and non-yellow young in 2 : 1, never 3 : 1, and no true-breeding yellow line. The yellow allele <i>A</i><sup>Y</sup> (written <i>Y</i> in the figure) is dominant for coat color but recessive for death: <i>YY</i> embryos die, removing the 1/4 that would have been <i>YY</i>.</p>
      <p>Each of these changes a ratio, and each is still Mendelian: the alleles segregate as before, only their phenotypes differ.</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: 'Pink snapdragons and missing mice',
  },
  {
    kicker: '1.6', title: 'Epistasis', sub: 'one gene masks another',
    body: `
      <p class="lede">When two genes act in one pathway, one can hide the other’s effect. This is <b>epistasis</b>, and it sorts the 16 squares of a dihybrid cross into fewer classes.</p>
      <p>In the figure the 16 squares of <i>Aa Bb</i> × <i>Aa Bb</i> stay the same; only the rule that turns a genotype into a phenotype changes.</p>
      <table class="data">
        <tr><th>interaction</th><th>example</th><th>ratio</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>Recessive epistasis:</b> in Labrador retrievers, <i>B</i> (black) is dominant to <i>b</i> (chocolate), but a dog with <i>ee</i> cannot put dark pigment into its hair and is yellow whatever its <i>B</i> gene. The 3 <i>B</i>_<i>ee</i> and 1 <i>bbee</i> merge: 9 : 3 : 4.</p>
      <p><b>Duplicate recessive epistasis:</b> two genes each make an enzyme of one pathway to purple pigment. Either one homozygous recessive breaks the pathway, so only <i>C</i>_<i>P</i>_ is purple: 9 : 7. Bateson and Punnett crossed two white sweet peas and got purple F<sub>1</sub> plants, because each parent was broken at a different step.</p>
      <p><b>Dominant epistasis:</b> in summer squash a dominant <i>W</i> makes white fruit whatever the other gene; in <i>ww</i> plants, <i>Y</i>_ is yellow and <i>yy</i> green: 12 : 3 : 1.</p>
      <p>A modified ratio is a clue to a pathway: 9 : 7 says two steps in one line, either of which can fail.</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: 'Sixteen squares, four ratios',
  },
  {
    kicker: '1.7', title: 'Pedigrees', sub: 'inheritance read from a family',
    body: `
      <p class="lede">Human crosses cannot be designed, so geneticists read a family’s <b>pedigree</b>: squares for males, circles for females, filled symbols for affected people, generations in Roman numerals.</p>
      <table class="data">
        <tr><th>pattern</th><th>signs</th></tr>
        <tr><td>autosomal recessive</td><td>affected children of unaffected parents; skips generations; both sexes alike</td></tr>
        <tr><td>autosomal dominant</td><td>every affected person has an affected parent; about half the children of an affected parent are affected</td></tr>
        <tr><td>X-linked recessive</td><td>mostly males, related through unaffected mothers; never father to son</td></tr>
        <tr><td>X-linked dominant</td><td>an affected father passes it to every daughter and no son</td></tr>
      </table>
      <p>In the figure, II-1 is affected though his parents are not: the trait is recessive and both parents are <i>Aa</i>. His sister II-2 is unaffected, so she is not <i>aa</i>. Of the three remaining equally likely outcomes, <i>AA</i>, <i>Aa</i>, <i>aA</i>, two make her a carrier:</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>Her partner is a known carrier. For their child to be affected, she must be a carrier and both must pass on <i>a</i>:</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>Two refinements matter in real families. <b>Penetrance</b> is the fraction of people with a genotype who show the phenotype at all; a dominant allele with 80% penetrance can appear to skip a generation. <b>Expressivity</b> is how strongly it shows in those who do.</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: 'An autosomal recessive pedigree',
  },
];

export const PLATES = {
  monoGametes: { text: 'An Rr plant’s gametes, eggs down the side and sperm across the top: half carry R (red, dominant), half r (white).', facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: 'Each cell is one fertilization, equally likely: one allele from the egg, one from the sperm.', facts: s => [['filled', `${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} of 4`], ['genotypes', '1 RR : 2 Rr : 1 rr']] },
  monoSeeds: { text: 'The offspring: RR and Rr seeds are round, rr wrinkled.', facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ['Mendel', `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: 'One fork per gene. The A fork splits 3/4 A_ and 1/4 aa; each of its branches then splits the same way for B, independently.', facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', 'genes on different chromosomes']] },
  leaves: { text: 'Each leaf’s probability is the product along its path, in sixteenths.', facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: 'The chance that k of 4 children are affected when each is affected with probability 1/4.', facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: 'Exactly two of four: each order has probability (1/4)²(3/4)² = 9/256, and the six orders cycle through above the graph.', facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: 'Mendel’s counts of the four seed classes, counted in as the figure runs.', facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: 'What 9 : 3 : 3 : 1 predicts for the same number of seeds.', facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: 'χ² grows with the counts, drawn to scale against the critical value for df = 3 at p = 0.05.', facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [['χ² so far', f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ['final χ²', f(M.CHI2, 3)], ['critical value', `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: 'The F₂ of red × white snapdragons. Pink heterozygotes make half the pigment; every genotype has its own color.', facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: 'Yy × Yy mice. The YY quarter dies as embryos, so the young that are born are 2 yellow : 1 non-yellow.', facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ['yellow born', '2/3'], ['non-yellow born', '1/3']] },
  epiGrid: { text: 'The 16 genotypes of a dihybrid cross. They never change; the rule sorting them into phenotypes does.', facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: 'How many of the 16 squares fall in each phenotype under the current rule.', facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: 'Two unaffected parents with an affected son: both must be carriers, so the trait is recessive.', facts: () => [['I-1, I-2', 'Aa'], ['II-1', 'aa'], ['II-2', 'AA or Aa']] },
  pedRisk: { text: 'Their child’s chance of being aa: II-2 must be a carrier (2/3), and both parents must pass a (1/4).', facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};
