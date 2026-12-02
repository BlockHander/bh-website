// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Linkage and mapping', sub: 'where genes sit on chromosomes',
    body: `
      <p class="lede">Mendel’s second law holds for genes on different chromosomes. Genes on the same chromosome travel together, unless a crossover separates them, and how often it does measures how far apart they are.</p>
      <p>That idea turned the chromosome into a map. In ${M.MORGAN.year} Thomas Hunt Morgan tied a gene to a chromosome for the first time, and three years later his student Alfred Sturtevant drew the first genetic map, of genes on the fruit fly’s X chromosome.</p>
      <p>This chapter follows that path: genes on the sex chromosomes, linkage and recombination, the three-point cross that orders genes, why a map distance is not a recombination frequency, and how human genes are mapped from families.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: 'A white-eyed mother, a red-eyed father',
  },
  {
    kicker: '2.1', title: 'Sex chromosomes and X linkage', sub: 'Morgan’s white-eyed fly',
    body: `
      <p class="lede">In many animals, sex goes with a pair of chromosomes that differ. In humans and fruit flies, females are XX and males XY.</p>
      <p>How sex is set differs. In mammals the Y’s <i>SRY</i> gene starts male development, so XXY people are male and X people (Turner syndrome) female. In fruit flies the Y does not decide: the ratio of X chromosomes to sets of autosomes does, so XXY flies are female and X flies male. Birds use Z and W, with females ZW.</p>
      <p>In ${M.MORGAN.year} Morgan found a white-eyed male among his red-eyed flies. Crossed to red-eyed females, it gave all red-eyed offspring, and their F<sub>2</sub> was 3 red : 1 white, but every white-eyed fly was male. He proposed that the eye-color gene is on the X, which the Y does not match.</p>
      <p>The reciprocal cross tells. A white-eyed female (X<sup>w</sup>X<sup>w</sup>) × a red-eyed male (X<sup>+</sup>Y), in the figure:</p>
      <table class="data">
        <tr><th></th><th>sperm X<sup>+</sup></th><th>sperm Y</th></tr>
        <tr><th>egg X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> red-eyed daughter</td><td>X<sup>w</sup>Y white-eyed son</td></tr>
      </table>
      <p>Daughters take their father’s X, sons their mother’s, so the trait goes “criss-cross” from mother to son. A male has one copy of each X gene (he is <b>hemizygous</b>), so a recessive X allele always shows in him. That is why X-linked recessive conditions such as hemophilia A and red-green color blindness are far more common in males.</p>
      <p>A reciprocal cross that gives different results is the signature of sex linkage. In 1916 Calvin Bridges clinched the case: rare exceptional flies with unexpected eye colors had exactly the abnormal sex chromosomes the theory predicted.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: 'Xʷ Xʷ × X⁺ Y',
  },
  {
    kicker: '2.2', title: 'Linkage and recombination', sub: 'genes that travel together',
    body: `
      <p class="lede">Two genes on one chromosome are <b>linked</b>. A gamete gets them in the combination its parent got, unless a crossover between them in meiosis I swaps them onto the other homologue.</p>
      <p>Take a fly that got <i>A B</i> from one parent and <i>a b</i> from the other: <b>coupling</b> (cis), written <i>A B</i>/<i>a b</i>. (<i>A b</i>/<i>a B</i> would be <b>repulsion</b>, trans.) A testcross to <i>a b</i>/<i>a b</i> shows each of its gametes directly. In a hypothetical cross:</p>
      <table class="data">
        <tr><th>gamete</th><th>offspring</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>Unlinked genes would give the four classes in equal numbers. Here the parental classes dominate, the mark of linkage. The <b>recombination frequency</b> is</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>Sturtevant’s insight was that a crossover is about equally likely anywhere, so genes farther apart recombine more often. One <b>map unit</b>, or <b>centimorgan</b> (cM), is 1% recombination: <i>A</i> and <i>B</i> are about ${Math.round(M.RF * 100)} cM apart.</p>
      <p>The figure runs ${M.LINK.events} meioses, each with one crossover at a different place. Only the ones that fall between <i>A</i> and <i>B</i> give recombinant chromatids.</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: 'Only crossovers between A and B count',
  },
  {
    kicker: '2.3', title: 'The three-point testcross', sub: 'order and distance at once',
    body: `
      <p class="lede">Crossing a triple heterozygote to a triple recessive gives eight classes of offspring, and they reveal the order of the genes as well as the distances.</p>
      <table class="data">
        <tr><th>gamete (genes listed a, b, c)</th><th>offspring</th><th>kind</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. Parentals:</b> the two largest classes, <i>A B C</i> and <i>a b c</i>. <b>2. Double crossovers:</b> the two smallest, <i>A B c</i> and <i>a b C</i>. A double crossover swaps only the <b>middle</b> gene, and comparing these with the parentals, it is <i>C</i> that has moved: the order is <i>A</i>–<i>C</i>–<i>B</i>.</p>
      <p><b>3. Distances:</b> each interval’s recombinants are its single crossovers plus the double crossovers, which recombine both intervals:</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>So <i>A</i> and <i>B</i> are ${M.D_AB} cM apart. Counting only the <i>A</i>–<i>B</i> recombinants directly gives ${M.RF_AB}%: the double crossovers put <i>A</i> and <i>B</i> back in their parental combination and hide.</p>
      <p><b>4. Interference:</b> if crossovers in the two intervals were independent, double crossovers would number ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}. There were ${M.DCO}.</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>A crossover makes another nearby less likely. Positive interference like this is the rule.</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: 'The middle gene moves in a double crossover',
  },
  {
    kicker: '2.4', title: 'Map distance and the 50% ceiling', sub: 'mapping functions',
    body: `
      <p class="lede">Recombination frequency never exceeds 50%, however far apart two genes are. A crossover involves only two of a tetrad’s four chromatids, and with many crossovers the two genes end up shuffled at random: half the gametes parental, half recombinant.</p>
      <p>Map distance is the average number of crossovers between two genes per chromatid, × 100. For close genes the two match. For distant ones, even numbers of crossovers restore the parental combination, and recombination falls behind distance.</p>
      <p>If crossovers fall independently (no interference), Haldane’s mapping function links them, with <i>d</i> in Morgans (1 M = 100 cM):</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>Measured recombination of ${pct(M.HAL_R, 0)} becomes</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>That is why maps are built by adding short intervals, never from one long one. Genes on one chromosome can be more than 50 cM apart on the map yet assort as if unlinked: they are still <b>syntenic</b>, on one chromosome, which only the map shows.</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: 'Recombination levels off at 50%',
  },
  {
    kicker: '2.5', title: 'Mapping human genes', sub: 'LOD scores',
    body: `
      <p class="lede">Human families are small, so linkage between a disease gene and a marker is weighed as evidence: how much likelier are the family’s children if the two are linked at recombination fraction θ than if they are unlinked (θ = 0.5)?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>for <i>n</i> informative meioses of which <i>k</i> are recombinant. In the figure’s family, ${M.LOD.k} of ${M.LOD.n} children is recombinant. The best estimate is θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta}, where</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>The data are 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} times likelier with linkage. Because independent families multiply their likelihoods, their LOD scores <b>add</b>. By convention a total of 3 or more (odds of 1,000 to 1) is taken as evidence of linkage, and −2 or less as evidence against. Two families like this one give ${f(2 * M.LOD_MAX)}, past the threshold.</p>
      <p>Linkage mapping in families found the genes for Huntington disease and cystic fibrosis in the 1980s. Genome-wide association studies (chapter 8) now do much of this work in large populations instead.</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: 'Evidence for linkage, summed over families',
  },
];

export const PLATES = {
  xlGametes: { text: 'The mother’s eggs all carry Xʷ (white); the father’s sperm carry X⁺ (red) or Y (ink, short).', facts: () => [['eggs', 'Xʷ'], ['sperm', 'X⁺ or Y']] },
  xlKids: { text: 'Each daughter gets her father’s X⁺ and has red eyes; each son gets his mother’s Xʷ and has white eyes.', facts: s => [['filled', `${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} of 4`], ['daughters', 'all red'], ['sons', 'all white']] },
  linkChroms: { text: 'One chromatid from each homologue of the A B / a b fly. A crossover swaps everything to its right.', facts: () => [['A at', `${M.LINK.A}`], ['B at', `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: 'Where this meiosis’s crossover falls. Between A and B the chromatids become recombinant (A b, a B); outside, A and B stay together.', facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ['crossover at', f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: 'The running count. In the long run the recombinant share is the fraction of the chromosome between the genes.', facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ['expected share', pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: 'The two homologues of the triple heterozygote, with A, C and B in their true order. The figure walks through no crossover, one in each interval, and both.', facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', 'A – C – B']] },
  threeBars: { text: 'The eight classes of the testcross. Blue: parental. White: single crossovers. Red: double crossovers, the rarest.', facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: 'Haldane’s mapping function: recombination against map distance when crossovers are independent. It flattens toward 50%.', facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: 'r = d: what recombination would be if every crossover showed. Close genes follow it; distant ones fall far below.', facts: () => [['30% recombination', `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: 'The LOD score of one family with 1 recombinant in 10 meioses, at each value of θ.', facts: () => [['peak θ', `${M.LOD.theta}`], ['peak LOD', f(M.LOD_MAX)]] },
  lodTwo: { text: 'Two independent families of the same kind: their LOD scores add, and the peak passes 3.', facts: () => [['peak LOD', f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};
