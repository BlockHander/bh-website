// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Heredity', sub: 'meiosis and Mendel',
    body: `
      <p class="lede">A parent passes on half of its chromosomes. Which half is a matter of chance, and that chance is what Mendel counted.</p>
      <p>In the figure a cell with four chromosomes makes four cells with two. The red chromosomes came from the cell’s mother, the blue ones from its father. Each new cell gets one of each pair, but which one is random.</p>
      <p>This chapter follows chromosomes through <b>meiosis</b>, shows how meiosis shuffles them, and uses probability to predict the offspring of a cross. Then it turns to the patterns Mendel’s ratios do not describe, to the environment’s part in a phenotype, and to what happens when chromosomes are sorted wrongly.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: 'Meiosis in a cell with 2n = 4',
  },
  {
    kicker: '5.1', title: 'Meiosis', sub: 'one diploid cell, four haploid cells',
    body: `
      <p class="lede">Meiosis makes gametes (eggs and sperm) with half the parent’s chromosome number.</p>
      <p>A <b>diploid</b> cell (2<i>n</i>) holds two sets of chromosomes, one set from each parent. The two chromosomes of a pair are <b>homologous chromosomes</b>: the same length, the same genes in the same order, possibly with different versions (<b>alleles</b>) of those genes. Human body cells have 2<i>n</i> = ${H2}; human gametes are <b>haploid</b>, <i>n</i> = ${HN}.</p>
      <p>Before meiosis the DNA is copied, so each chromosome is two identical <b>sister chromatids</b> joined at a centromere. Then there are two divisions:</p>
      <p><b>Meiosis I</b> separates homologues. The pairs line up together in the middle of the cell and one of each pair goes to each pole. Each of the two cells is now haploid, though its chromosomes still have two chromatids.</p>
      <p><b>Meiosis II</b> separates sister chromatids, much as mitosis does. Result: four haploid cells.</p>
      <table class="data">
        <tr><th>in the figure</th><th>cells</th><th>chromosomes per cell</th><th>chromatids each</th><th>DNA per cell</th></tr>
        ${stageRow('before meiosis I', 0)}${stageRow('after meiosis I', 3)}${stageRow('after meiosis II', 5)}
      </table>
      <p>DNA per cell is in units of one gamete’s. Mitosis keeps the chromosome number and makes identical cells; meiosis halves it and makes cells that differ. Fertilization joins two haploid gametes and restores 2<i>n</i>.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: 'Two divisions halve the number',
  },
  {
    kicker: '5.2', title: 'Crossing over', sub: 'homologues trade segments',
    body: `
      <p class="lede">While homologues are paired at the start of meiosis I, non-sister chromatids exchange matching segments. This is <b>crossing over</b>.</p>
      <p>The paired homologues, four chromatids together, form a <b>tetrad</b>. A chromatid of the red homologue and one of the blue break at the same place and rejoin to each other. The point where they cross is a <b>chiasma</b>.</p>
      <p>In the figure, gene <i>A</i> lies above the crossover and gene <i>B</i> below it. The red homologue carried <i>A</i> and <i>B</i>, the blue one <i>a</i> and <i>b</i>. After meiosis the four chromatids carry:</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>The <b>recombinant</b> chromatids carry combinations of alleles that neither of the parent’s chromosomes had. Crossing over is why each chromosome a gamete gets is a patchwork of the two homologues, not a copy of either.</p>
      <p>Two genes far apart on a chromosome are more likely to have a crossover fall between them than two genes close together (5.4).</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: 'A crossover between A and B',
  },
  {
    kicker: '5.2', title: 'Independent assortment and random fertilization', sub: 'more combinations than people',
    body: `
      <p class="lede">At metaphase I each homologous pair lines up with its mother’s chromosome on one side or the other, independently of every other pair. This is <b>independent assortment</b>.</p>
      <p>In the figure, the long pair carries gene <i>A</i> and the short pair gene <i>B</i>. One lining-up sends <i>A B</i> to one pole and <i>a b</i> to the other. Its mirror image sends <i>A b</i> and <i>a B</i>. Over many meioses the four kinds of gamete are equally common.</p>
      <p>With <i>n</i> pairs there are 2<sup><i>n</i></sup> combinations. For a human, <i>n</i> = ${HN}:</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>Random fertilization.</b> Any one of these eggs can meet any one of these sperm, so one couple could make ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} different zygotes, before crossing over adds more.</p>
      <p>Crossing over, independent assortment and random fertilization together make each offspring of sexual reproduction genetically unique (identical twins aside), and give natural selection variation to act on.</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: 'Two pairs, two ways to line up',
  },
  {
    kicker: '5.3', title: 'Mendel’s law of segregation', sub: 'one allele from each parent',
    body: `
      <p class="lede">Mendel crossed pea plants and counted the offspring. When he crossed the hybrids of round-seeded and wrinkled-seeded plants, the next generation (F<sub>2</sub>) was about 3 round : 1 wrinkled.</p>
      <table class="data">
        <tr><th>trait</th><th>dominant</th><th>recessive</th><th>ratio</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>A gene comes in alleles: <i>R</i> (round) and <i>r</i> (wrinkled). An organism’s pair of alleles is its <b>genotype</b>; the trait it shows is its <b>phenotype</b>. <i>RR</i> and <i>rr</i> are <b>homozygous</b>, <i>Rr</i> <b>heterozygous</b>. <i>R</i> is <b>dominant</b>: <i>Rr</i> seeds are round. <i>r</i> is <b>recessive</b>: it shows only in <i>rr</i>.</p>
      <p><b>The law of segregation.</b> The two alleles of a gene separate into different gametes, half the gametes carrying each. That is meiosis I: the homologues that carry them go to opposite poles.</p>
      <p>The <b>Punnett square</b> crosses each kind of egg with each kind of sperm: <i>Rr</i> × <i>Rr</i> gives 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>, so 3 round : 1 wrinkled.</p>
      <p>A round seed may be <i>RR</i> or <i>Rr</i>. A <b>testcross</b> to an <i>rr</i> plant tells which: <i>RR</i> gives all round offspring, <i>Rr</i> half wrinkled.</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: 'Rr × Rr',
  },
  {
    kicker: '5.3', title: 'Two genes, and the rules of probability', sub: '9 : 3 : 3 : 1',
    body: `
      <p class="lede">Genes on different chromosomes are inherited independently of each other: Mendel’s <b>law of independent assortment</b>, the result of the pairs lining up independently (5.2).</p>
      <p>So two genes can be treated one at a time and combined with two rules:</p>
      <p><b>Product rule.</b> For independent events, P(<i>A</i> and <i>B</i>) = P(<i>A</i>) × P(<i>B</i>).<br><b>Sum rule.</b> For events that exclude each other, P(<i>A</i> or <i>B</i>) = P(<i>A</i>) + P(<i>B</i>).</p>
      <p><b>Example.</b> <i>RrYy</i> × <i>RrYy</i>, with yellow (<i>Y</i>) dominant over green (<i>y</i>). Each gene alone gives 3/4 dominant, 1/4 recessive:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>phenotype</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>of 16</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>The sum rule finds a heterozygote: from <i>Rr</i> × <i>Rr</i>, <i>Rr</i> arises as <i>R</i> egg with <i>r</i> sperm or <i>r</i> egg with <i>R</i> sperm, ¼ + ¼ = ½.</p>
      <p>The rules scale where a Punnett square would not: from <i>AaBbCc</i> × <i>AaBbCc</i>, P(<i>aabbcc</i>) = (¼)³ = 1/64.</p>
      <p>In the figure each seed’s shape is its shape; white stands for yellow and gray for green.</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: 'RrYy × RrYy',
  },
  {
    kicker: '5.3', title: 'Testing a ratio: chi-square', sub: 'is the difference just chance?',
    body: `
      <p class="lede">Real counts never match a predicted ratio exactly. The <b>chi-square test</b> asks whether the difference is small enough to be chance.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>where <i>o</i> is each observed count and <i>e</i> the count expected. The <b>null hypothesis</b> here: the two genes assort independently, so the F<sub>2</sub> is 9 : 3 : 3 : 1. Mendel counted ${M.NTOT} seeds:</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>total</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>Degrees of freedom = classes − 1 = ${M.CHI.df}. From the formula sheet the critical value at <i>p</i> = 0.05 is ${M.CRIT[3]}. Since ${f(M.CHI2)} < ${M.CRIT[3]}, we <b>fail to reject</b> the null hypothesis: deviations this size are what chance gives.</p>
      <p>A χ² above the critical value would reject it: the genes may be linked (5.4), or one genotype may survive less well. Use counts, never percentages; and failing to reject supports a hypothesis but does not prove it.</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: 'Observed against expected',
  },
  {
    kicker: '5.4', title: 'Linked genes and map units', sub: 'genes that travel together',
    body: `
      <p class="lede">Genes close together on the same chromosome are <b>linked</b>: they tend to be inherited together, and do not assort independently.</p>
      <p>Only a crossover between them separates them. In the figure, a crossover between <i>A</i> and <i>B</i> makes recombinant chromatids; one outside that stretch leaves the combinations as they were.</p>
      <p><b>Testcross.</b> A fly that got <i>A B</i> from one parent and <i>a b</i> from the other is crossed to <i>aabb</i>. If the genes assorted independently the four classes would be 1 : 1 : 1 : 1. They are not:</p>
      <table class="data">
        <tr><th>offspring</th><th>number</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>RF is the <b>recombination frequency</b>. One <b>map unit</b> (centimorgan) is 1% recombination, so <i>A</i> and <i>B</i> are ${+(M.RF * 100).toFixed(1)} map units apart. Farther apart, more crossovers fall between: higher frequency. It never exceeds 50%, which is what unlinked genes give.</p>
      <p><b>Mapping.</b> If <i>A</i>–<i>B</i> is ${M.MAP3.AB}, <i>B</i>–<i>C</i> ${M.MAP3.BC} and <i>A</i>–<i>C</i> ${M.MAP3.AC}, then ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}: the order is <i>A</i>–<i>B</i>–<i>C</i>.</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: 'Where the crossover falls',
  },
  {
    kicker: '5.4', title: 'Sex-linked genes', sub: 'sons get their X from their mother',
    body: `
      <p class="lede">In humans and fruit flies, females are XX and males XY. Genes on the X chromosome are <b>X-linked</b>; the small Y carries few genes.</p>
      <p>A male has one X, so whatever allele it carries shows, dominant or recessive. A female shows a recessive X-linked trait only if both her X’s carry it; with one copy she is a <b>carrier</b>.</p>
      <p><b>Morgan’s flies.</b> White eyes (<i>r</i>) is a recessive X-linked allele. A carrier female X<sup><i>R</i></sup>X<sup><i>r</i></sup> × a red-eyed male X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>daughters</th><th>sons</th></tr>
        <tr><td>red eyes</td><td>all (half carriers)</td><td>half</td></tr>
        <tr><td>white eyes</td><td>none</td><td>half</td></tr>
      </table>
      <p>A father gives his X to every daughter and his Y to every son. So an X-linked recessive trait is far more common in males, usually reaches them through carrier mothers, and is never passed from father to son.</p>
      <p>Human examples: red–green color blindness and hemophilia.</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: 'Xᴿ Xʳ × Xᴿ Y',
  },
  {
    kicker: '5.4', title: 'Beyond simple dominance', sub: 'many patterns of inheritance',
    body: `
      <p class="lede">Mendel’s ratios assume one gene, two alleles, one dominant, and one trait. Many traits break one of those.</p>
      <table class="data">
        <tr><th>pattern</th><th>what happens</th><th>example</th></tr>
        <tr><td><b>incomplete dominance</b></td><td>the heterozygote is in between</td><td>red × white snapdragons give pink; F<sub>2</sub> 1 red : 2 pink : 1 white</td></tr>
        <tr><td><b>codominance</b></td><td>both alleles show in full</td><td><i>I<sup>A</sup>I<sup>B</sup></i>: type AB blood</td></tr>
        <tr><td><b>multiple alleles</b></td><td>more than two alleles in the population</td><td>ABO: <i>I<sup>A</sup></i>, <i>I<sup>B</sup></i>, <i>i</i></td></tr>
        <tr><td><b>polygenic</b></td><td>several genes add up</td><td>human height, skin color</td></tr>
        <tr><td><b>pleiotropy</b></td><td>one gene affects several traits</td><td>the sickle-cell allele</td></tr>
      </table>
      <p><b>Polygenic.</b> In the figure three genes each add one unit of a trait per capital allele. <i>AaBbCc</i> × <i>AaBbCc</i> gives 64 equally likely combinations, and the number of capital alleles falls in a bell shape, ${M.POLY_COUNTS.join(' : ')}. With more genes, and the environment, the steps blur into continuous variation.</p>
      <p><b>Pleiotropy.</b> The sickle-cell allele changes one amino acid of hemoglobin. Its effects include sickled red blood cells, anemia, pain, damage to several organs, and, in heterozygotes, resistance to malaria.</p>
      <p>Such traits do not give Mendel’s ratios; a chi-square test against 3 : 1 or 9 : 3 : 3 : 1 will reject them.</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: 'Three genes add up',
  },
  {
    kicker: '5.4', title: 'Genes outside the nucleus', sub: 'mitochondria come with the egg',
    body: `
      <p class="lede">Mitochondria and chloroplasts have their own DNA. Their genes do not follow Mendel’s laws.</p>
      <p>These organelles are not divided by meiosis. They are shared out at random to daughter cells and gametes, with the cytoplasm.</p>
      <p>In humans and other animals the zygote’s mitochondria come from the egg. The sperm brings its nucleus; its few mitochondria, in the midpiece, are destroyed in the egg. So a trait coded in mitochondrial DNA is <b>maternally inherited</b>:</p>
      <table class="data">
        <tr><th>parent with the trait</th><th>children who can inherit it</th></tr>
        <tr><td>mother</td><td>sons and daughters</td></tr>
        <tr><td>father</td><td>none</td></tr>
      </table>
      <p>Example: Leber’s hereditary optic neuropathy, a loss of vision caused by mutations in mitochondrial genes.</p>
      <p>In plants, chloroplasts sorted at random to cells can give leaves patches of green and white (variegation).</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: 'Fertilization, and whose mitochondria',
  },
  {
    kicker: '5.5', title: 'Environmental effects on phenotype', sub: 'one genotype, more than one phenotype',
    body: `
      <p class="lede">A phenotype is made by genes and environment together. One genotype giving different phenotypes in different environments is <b>phenotypic plasticity</b>.</p>
      <p><b>Temperature and sex.</b> Many turtles have no sex chromosomes; the temperature of the egg during development sets the sex. In the figure’s model species, eggs below the pivotal temperature, ${M.TSD.pivot} °C, hatch mostly male, above it mostly female: at 27 °C, ${pct(M.female(27))} female; at 31 °C, ${pct(M.female(31))}.</p>
      <table class="data">
        <tr><th>environment</th><th>effect</th></tr>
        <tr><td>soil pH</td><td>hydrangeas flower blue in acid soil, pink in alkaline</td></tr>
        <tr><td>temperature</td><td>Himalayan rabbits grow dark fur where skin is cold (ears, nose, paws)</td></tr>
        <tr><td>season</td><td>arctic foxes grow a white coat in winter, brown in summer</td></tr>
        <tr><td>diet</td><td>a low-phenylalanine diet prevents the intellectual disability of PKU</td></tr>
        <tr><td>nutrition</td><td>human height</td></tr>
      </table>
      <p>The rabbit’s pigment enzyme is temperature-sensitive: it works only where the body is cool. The PKU genotype is unchanged by the diet; the phenotype is not.</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: 'Incubation temperature sets sex',
  },
  {
    kicker: '5.6', title: 'Chromosomes and nondisjunction', sub: 'when meiosis mis-sorts',
    body: `
      <p class="lede">Genes sit on chromosomes, and chromosomes’ movements in meiosis explain Mendel’s laws: this is the <b>chromosome theory of inheritance</b>. When those movements go wrong, gametes get the wrong number.</p>
      <p><b>Nondisjunction</b> is a failure to separate: homologues in meiosis I, or sister chromatids in meiosis II.</p>
      <table class="data">
        <tr><th>fails in</th><th>gametes</th></tr>
        <tr><td>meiosis I</td><td>two <i>n</i> + 1, two <i>n</i> − 1</td></tr>
        <tr><td>meiosis II (one cell)</td><td>two <i>n</i>, one <i>n</i> + 1, one <i>n</i> − 1</td></tr>
      </table>
      <p>An <i>n</i> + 1 gamete fertilized by a normal one gives a <b>trisomy</b> (2<i>n</i> + 1); an <i>n</i> − 1 gamete gives a <b>monosomy</b> (2<i>n</i> − 1).</p>
      <table class="data">
        <tr><th>condition</th><th>chromosomes</th></tr>
        <tr><td>Down syndrome, trisomy 21</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>Turner syndrome, one X</td><td>${M.ND.human.turner}, X</td></tr>
        <tr><td>Klinefelter syndrome</td><td>${M.ND.human.klinefelter}, XXY</td></tr>
      </table>
      <p>Most other changes in chromosome number are lethal before birth. The risk of trisomy 21 rises with the mother’s age.</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: 'Nondisjunction in meiosis I',
  },
  {
    kicker: '5.6', title: 'Pedigrees and human disorders', sub: 'reading inheritance from a family',
    body: `
      <p class="lede">A <b>pedigree</b> charts a trait through a family: squares are males, circles females, filled symbols affected; a horizontal line joins parents, and a vertical one leads to their children.</p>
      <p><b>Working it out.</b> II-2 is affected, but his parents are not. So the trait is recessive, and he is <i>aa</i>. Each parent gave him an <i>a</i> while showing <i>A</i>: both are <i>Aa</i>. His children are unaffected but got an <i>a</i> from him: <i>Aa</i>.</p>
      <p>His unaffected sister II-1 is <i>AA</i> or <i>Aa</i>. Of the children of <i>Aa</i> × <i>Aa</i> who are unaffected, 2 in 3 are <i>Aa</i>:</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>pattern</th><th>signs</th><th>example</th></tr>
        <tr><td>autosomal recessive</td><td>skips generations; affected children of unaffected parents</td><td>cystic fibrosis, sickle-cell disease</td></tr>
        <tr><td>autosomal dominant</td><td>every affected person has an affected parent</td><td>Huntington’s disease</td></tr>
        <tr><td>X-linked recessive</td><td>mostly males, through carrier mothers</td><td>hemophilia</td></tr>
        <tr><td>mitochondrial</td><td>from mothers to all their children</td><td>LHON</td></tr>
      </table>
      <p>Genetic testing and counseling raise ethical, social and medical questions: who should know a result, and what to do with it.</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: 'An autosomal recessive pedigree',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: 'The cell and, after each division, its daughters. One diploid cell gives two cells after meiosis I and four after meiosis II.', facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ['chromosomes per cell', `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: 'Two homologous pairs, a long one and a short one. Each chromosome is two sister chromatids until meiosis II separates them.', facts: s => { const k = stage(s); return [['chromatids per chromosome', `${M.COUNTS[k][2]}`], ['DNA per cell', `${M.DNA[k]} × a gamete’s`], ['in humans', `2n = ${H2}, n = ${HN}`]]; } },
  tetrad: { text: 'A homologous pair in prophase I: four chromatids, two red sisters and two blue. Genes A and B are on the red homologue; a and b on the blue.', facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: 'The crossover: a red and a blue chromatid break at the same point and rejoin to each other, swapping everything below it.', facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: 'Two homologous pairs at metaphase I. Which side the red chromosome of a pair faces is random, and does not depend on the other pair.', facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? 'A with B, a with b' : 'A with b, a with B'], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: 'The four kinds of gamete. Each lining-up gives two of them; over many meioses all four are equally common.', facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ['human, n = 23', big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: 'An Rr plant’s gametes: half carry R, half r, because the homologues carrying them separate in meiosis I. Red: R; white: r.', facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: 'Each square is one fertilization, equally likely: one allele from the egg, one from the sperm.', facts: s => [['filled', `${filledOf(s, M.MONO, M.MONO.run, 4)} of 4`], ['genotypes', '1 RR : 2 Rr : 1 rr']] },
  monoSeeds: { text: 'The offspring’s seeds. RR and Rr are round, rr wrinkled.', facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ['Mendel', `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: 'An RrYy plant’s four kinds of gamete, a quarter each, because the two genes are on different chromosomes. Red balls are the dominant alleles R and Y.', facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: 'Sixteen equally likely fertilizations, each 1/4 × 1/4 = 1/16.', facts: s => [['filled', `${filledOf(s, M.DI, M.DI.run, 16)} of 16`]] },
  diSeeds: { text: 'The offspring. Shape: round or wrinkled. Color: white for yellow, gray for green.', facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: 'The four phenotypes counted from the square: 9 : 3 : 3 : 1.', facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: 'Mendel’s counts of the F₂ of a dihybrid cross, counted in as the figure runs.', facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: 'What 9 : 3 : 3 : 1 predicts for the same number of seeds: the total times 9/16, 3/16, 3/16 and 1/16.', facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: 'χ² = Σ (o − e)²/e, against the critical value for 3 degrees of freedom at p = 0.05. Below the line: fail to reject the null hypothesis.', facts: () => [['χ²', f(M.CHI2)], ['critical value', `${M.CRIT[3]}`], ['conclusion', 'fail to reject']] },
  linkChroms: { text: 'One chromatid of each homologue: A and B on the red, a and b on the blue. A crossover swaps everything to its right.', facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['crossover at', f(x, 1)], ['A at', `${M.LINK.A}`], ['B at', `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: 'Where this meiosis’s crossover falls. Only a crossover between the two genes recombines them, so genes farther apart recombine more often.', facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['between A and B', M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: 'A testcross of the AaBb fly to aabb. The parental classes far outnumber the recombinant ones: the genes are linked.', facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} map units`]] },
  sexGametes: { text: 'The mother’s eggs carry Xᴿ or Xʳ; the father’s sperm carry his Xᴿ or his Y.', facts: () => [['eggs', 'Xᴿ, Xʳ'], ['sperm', 'Xᴿ, Y']] },
  sexCells: { text: 'Each fertilization. An egg with the father’s X makes a daughter; with his Y, a son.', facts: s => [['filled', `${filledOf(s, M.SEX, M.SEX.run, 4)} of 4`]] },
  eyes: { text: 'The offspring’s eyes: red or white. Every daughter has red eyes; half the sons have white.', facts: () => [['daughters', 'all red'], ['sons', '1/2 red, 1/2 white']] },
  polyDots: { text: 'Each dot is one of the 64 equally likely offspring, in the column for its number of capital alleles.', facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: 'The expected counts: the number of ways to get k capital alleles out of 6 draws.', facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: 'The egg: its nucleus, and all the cytoplasm the zygote starts with.', facts: () => [['gives', 'nucleus, cytoplasm, mitochondria']] },
  eggMito: { text: 'The egg’s mitochondria, each with its own DNA. They are the only ones the offspring keeps.', facts: () => [['in the figure', `${M.MITO.egg}`]] },
  sperm: { text: 'The sperm. Its head carries the father’s nucleus into the egg; the tail stays behind.', facts: () => [['gives', 'a haploid nucleus']] },
  spermMito: { text: 'The sperm’s mitochondria, in its midpiece, which powers the tail. In the egg they are destroyed.', facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: 'The fraction of eggs that hatch female, against incubation temperature, for a model turtle with a pivotal temperature of 29 °C.', facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: 'A clutch incubated at the marked temperature: red hatch female, blue male. Same genes; the temperature decides.', facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: 'The dividing cell and its daughters. After nondisjunction in meiosis I, one daughter has both homologues and the other neither.', facts: () => [['gametes', 'n + 1, n + 1, n − 1, n − 1']] },
  ndChroms: { text: 'One homologous pair that fails to separate in meiosis I: both go to the same pole. Meiosis II then separates sisters as usual.', facts: () => [['in humans', 'trisomy 21: 47 chromosomes']] },
  pedUnaffected: { text: 'Unaffected people: genotype AA or Aa. Some can be shown to be carriers from their relatives.', facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: 'II-2, affected: aa, though both his parents are unaffected. That is the mark of a recessive trait.', facts: () => [['genotype', 'aa']] },
  pedWork: { text: 'The order the genotypes are worked out: the affected son first, then his parents, then his children.', facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
