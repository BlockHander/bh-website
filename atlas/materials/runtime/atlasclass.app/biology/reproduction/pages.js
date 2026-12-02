// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: 'Chapter 12', title: 'Reproduction', sub: 'making new organisms, sexually and asexually',
    body: `
      <p class="lede">Every organism alive descends from an unbroken line of ancestors that each managed to reproduce. This chapter is about how.</p>
      <p>In the figure, sperm (blue) swim toward an egg (red). Only one will fertilize it, and the cell that results carries one set of chromosomes from each parent.</p>
      <p>The chapter starts with why sexual reproduction needs <b>meiosis</b>, then the human reproductive systems, the egg and the sperm, and the hormones that run the <b>menstrual cycle</b>. Then fertilization and IVF, and the same story in flowering plants: pollination, fertilization, seeds and germination. Two HL pages end the chapter: the hormones of pregnancy, and the positive feedback that drives birth.</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: 'Sperm swimming to an egg',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'Sexual and asexual reproduction', sub: 'one parent or two',
    body: `
      <p class="lede">In <b>asexual</b> reproduction one parent produces offspring by mitosis, so they are genetically identical to it and to each other: <b>clones</b>. In <b>sexual</b> reproduction two gametes fuse, and the offspring differ from both parents and from each other.</p>
      <table class="data">
        <tr><th></th><th>asexual</th><th>sexual</th></tr>
        <tr><td>parents</td><td>one</td><td>usually two</td></tr>
        <tr><td>cell division</td><td>mitosis</td><td>meiosis to make gametes</td></tr>
        <tr><td>offspring</td><td>identical</td><td>genetically varied</td></tr>
        <tr><td>speed</td><td>fast: every individual can reproduce</td><td>slower: needs a mate, and only half make offspring directly</td></tr>
      </table>
      <p>Asexual reproduction is quick and needs no mate, and an organism well suited to a stable place passes that suitability on unchanged. Examples: bacteria dividing, yeast budding, strawberry runners, aphids in summer.</p>
      <p>Sexual reproduction is slower and costlier, but the <b>variation</b> it makes means some offspring may survive a change in the environment, such as a new disease, that would kill a population of clones. That is the usual explanation for why it is so common.</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: 'Clones and a new mixture',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'Meiosis in sexual reproduction', sub: 'halving the chromosome number',
    body: `
      <p class="lede">If two diploid cells simply fused, the chromosome number would double every generation. <b>Meiosis</b> prevents that: it halves the number, so gametes are <b>haploid</b> and fertilization restores the diploid number.</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>In the figure a cell with ${M.MEI.pairs} pairs of <b>homologous chromosomes</b> (red from the mother, blue from the father) divides twice:</p>
      <ul>
        <li><b>Meiosis I</b>: homologs pair up and swap segments (<b>crossing over</b>), then the pairs separate. Each pair lines up independently of the others, so which homolog goes to which cell is random: <b>independent assortment</b>.</li>
        <li><b>Meiosis II</b>: the sister chromatids of each chromosome separate, giving four haploid cells.</li>
      </ul>
      <p>Independent assortment alone gives 2<sup>n</sup> kinds of gamete. For humans:</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>and two parents can make about ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> different zygotes, before crossing over adds more. Random fertilization, which sperm meets which egg, multiplies the variety again.</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: 'Meiosis: two pairs of homologs',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'The male reproductive system', sub: 'making sperm and delivering them',
    body: `
      <p class="lede">The male system makes sperm in huge numbers, keeps them, adds fluid to them and delivers them into the female system.</p>
      <table class="data">
        <tr><th>part</th><th>function</th></tr>
        <tr><td>testis</td><td>makes sperm by meiosis in its tubules, and secretes testosterone</td></tr>
        <tr><td>scrotum</td><td>holds the testes outside the body, about ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C cooler, which sperm production needs</td></tr>
        <tr><td>epididymis</td><td>a coiled tube where sperm mature and are stored</td></tr>
        <tr><td>sperm duct</td><td>carries sperm to the urethra at ejaculation</td></tr>
        <tr><td>seminal vesicle and prostate</td><td>add fluid: fructose for energy, mucus, and alkali that neutralizes vaginal acid; sperm plus fluid is <b>semen</b></td></tr>
        <tr><td>urethra and penis</td><td>carry semen (and, at other times, urine) out of the body</td></tr>
      </table>
      <p>In the figure sperm leave a testis, pass through the epididymis and sperm duct, collect fluid where the duct meets the urethra, and leave through the penis.</p>
      <p><b>Testosterone</b>, from the testes, starts the male system's development before birth, causes the changes of puberty and keeps sperm production going.</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: 'The male reproductive system',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'The female reproductive system', sub: 'eggs, and a place for an embryo to grow',
    body: `
      <p class="lede">The female system releases eggs, receives sperm, and if an egg is fertilized it shelters and feeds the embryo for nine months.</p>
      <table class="data">
        <tr><th>part</th><th>function</th></tr>
        <tr><td>ovary</td><td>follicles mature there; one releases an egg each cycle; secretes estradiol and progesterone</td></tr>
        <tr><td>oviduct</td><td>catches the egg and moves it to the uterus by cilia and muscle; fertilization happens here</td></tr>
        <tr><td>uterus</td><td>a thick muscular wall around a lining, the <b>endometrium</b>, where an embryo implants</td></tr>
        <tr><td>cervix</td><td>the neck of the uterus; holds the fetus in until birth</td></tr>
        <tr><td>vagina</td><td>receives the penis and sperm; the birth canal</td></tr>
      </table>
      <p>In the figure a follicle in the right ovary swells and bursts (<b>ovulation</b>), the egg is swept into the oviduct, and what is left of the follicle becomes the <b>corpus luteum</b>.</p>
      <p>A girl is born with all the eggs she will ever have, about a million, as cells part-way through meiosis. Ovulation from about age ${M.OVULATIONS.from} to ${M.OVULATIONS.to}, once every ${M.CYCLE_DAYS} days or so, releases at most:</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: 'The female reproductive system',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'Egg and sperm', sub: 'two very different gametes',
    body: `
      <p class="lede">Both gametes are haploid, but they are built for opposite jobs: the egg carries food and stays put, the sperm carries almost nothing and swims.</p>
      <table class="data">
        <tr><th></th><th>egg</th><th>sperm</th></tr>
        <tr><td>size</td><td>about ${M.EGG.d} µm across</td><td>about ${M.SPERM.length} µm long, head ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>number</td><td>usually one a cycle</td><td>tens of millions in each ejaculate</td></tr>
        <tr><td>movement</td><td>moved by the oviduct</td><td>swims with its flagellum</td></tr>
        <tr><td>special features</td><td>cytoplasm with food reserves, cortical granules, zona pellucida, follicle cells</td><td>acrosome of enzymes, midpiece of mitochondria, little cytoplasm</td></tr>
      </table>
      <p>Treat the egg as a sphere and the sperm head as an ellipsoid ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm:</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>Almost all of the zygote's cytoplasm and organelles, including its mitochondria, therefore come from the egg. The sperm contributes its nucleus and the centriole that organizes the first division.</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: 'An egg, and a sperm to scale and enlarged',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'The menstrual cycle', sub: 'four hormones, one cycle',
    body: `
      <p class="lede">About every ${M.CYCLE_DAYS} days the ovary matures and releases an egg, and the uterus prepares its lining to receive an embryo. Four hormones coordinate the two.</p>
      <table class="data">
        <tr><th>hormone</th><th>from</th><th>effect</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Menstruation</b> (days 0–5): the endometrium is shed. FSH is rising.</li>
        <li><b>Follicular phase</b>: FSH makes a follicle grow; the follicle secretes estradiol, which rebuilds the endometrium.</li>
        <li><b>Ovulation</b> (about day ${M.OVULATION_DAY}): high estradiol triggers a surge of LH (and FSH), and the follicle releases its egg.</li>
        <li><b>Luteal phase</b>: the corpus luteum secretes progesterone, which keeps the endometrium thick. If no embryo implants, the corpus luteum breaks down, progesterone falls, and menstruation begins again.</li>
      </ul>
      <p>The curves in the figure are relative levels, drawn for illustration; real levels vary from person to person and cycle to cycle.</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: 'Hormones and the endometrium over a cycle',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'Feedback in the menstrual cycle', sub: 'negative, then positive, then negative',
    body: `
      <p class="lede">The cycle runs itself because the ovary's hormones feed back on the pituitary that controls the ovary.</p>
      <p>The hypothalamus secretes GnRH, which makes the anterior pituitary release FSH and LH. These reach the ovary in the blood.</p>
      <table class="data">
        <tr><th>days</th><th>hormone</th><th>feedback</th><th>result</th></tr>
        <tr><td>0–11</td><td>estradiol (low)</td><td>negative</td><td>FSH is held down, so only one follicle usually matures</td></tr>
        <tr><td>11–14</td><td>estradiol (high)</td><td>positive</td><td>the LH surge, then ovulation</td></tr>
        <tr><td>14–28</td><td>progesterone</td><td>negative</td><td>FSH and LH stay low: no new follicle while the lining waits for an embryo</td></tr>
      </table>
      <p><b>Negative feedback</b> keeps a level steady: a rise causes a response that brings it down. <b>Positive feedback</b> amplifies a change, so it produces sudden events, like the LH surge, and has to be ended by something else; here, ovulation itself.</p>
      <p>When the corpus luteum dies, progesterone falls, the inhibition is lifted, FSH rises, and the next cycle starts.</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: 'Hormonal feedback through the cycle',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'Fertilization', sub: 'one sperm, one egg',
    body: `
      <p class="lede">Fertilization is the fusion of a sperm and an egg. In humans it happens in an oviduct, usually within a day of ovulation.</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Sperm cluster around the egg. When one binds to the zona pellucida, its <b>acrosome</b> releases enzymes that digest a path through. The sperm's membrane then fuses with the egg's, and its nucleus enters.</p>
      <p><b>Polyspermy</b>, entry of a second sperm, would give a zygote with three sets of chromosomes, which cannot develop normally. The <b>cortical reaction</b> prevents it: cortical granules release their contents by exocytosis, and enzymes from them change the zona pellucida so that no other sperm can bind or pass.</p>
      <p>The egg then completes meiosis II. In humans the two nuclei do not fuse directly: their membranes break down and both sets of chromosomes join on the spindle of the first mitosis, making a diploid zygote.</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: 'Fertilization and the cortical reaction',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'In vitro fertilization', sub: 'fertilization outside the body',
    body: `
      <p class="lede"><b>IVF</b> treats infertility by bringing egg and sperm together in a dish ("in vitro", in glass) and placing an embryo in the uterus.</p>
      <ol>
        <li><b>Down-regulation</b>: a drug stops the woman's own cycle, so the timing can be controlled.</li>
        <li><b>Superovulation</b>: injections of FSH make many follicles mature at once; an injection of hCG (which acts like LH) finishes their maturation.</li>
        <li>Eggs are collected from the follicles with a fine needle.</li>
        <li>Eggs are mixed with sperm, or a sperm is injected into each egg (ICSI).</li>
        <li>Embryos grow in culture for a few days; one, sometimes two, is placed in the uterus, with progesterone to support the lining.</li>
      </ol>
      <p>Not every egg makes it. In one illustrative cycle:</p>
      <table class="data">
        <tr><th>stage</th><th>number</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>So ${M.IVF.fertilized} of the ${M.IVF.mature} mature eggs, ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%, were fertilized, and half of those reached day 5. Spare embryos can be frozen for later attempts.</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: 'Eggs to embryo in one IVF cycle',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'Flowers and pollination', sub: 'sexual reproduction in flowering plants',
    body: `
      <p class="lede">A flower is a plant's reproductive organ. Most have both parts: <b>stamens</b> (male), each an anther on a filament, and a <b>carpel</b> (female): stigma, style and ovary with its ovules.</p>
      <p><b>Pollination</b> is the transfer of pollen from an anther to a stigma, usually by insects or the wind. Insect-pollinated flowers have bright petals, scent and nectar; wind-pollinated ones are small and dull, with feathery stigmas and light pollen made in huge amounts.</p>
      <p>In the figure a pollen grain (blue) from another plant lands on the stigma (red) and grows a <b>pollen tube</b> down the style. The tube carries the male gamete nucleus to an ovule, where it fertilizes the female gamete. The ovule then becomes a seed and the ovary a fruit.</p>
      <p><b>Self-pollination</b> (pollen onto a stigma of the same plant) is reliable but gives inbred offspring with little variation. <b>Cross-pollination</b> (pollen from a different plant) mixes genes. Many plants stop self-pollination: the anthers and stigma mature at different times, the male and female flowers are on separate plants, or genes for <b>self-incompatibility</b> stop pollen tubes growing on a stigma of the same plant.</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: 'Pollination and the pollen tube',
  },
  {
    kicker: 'D3.1 · IB Biology', title: 'Seeds: dispersal and germination', sub: 'from ovule to seedling',
    body: `
      <p class="lede">A seed is an embryo plant with a food store, inside a tough coat, the <b>testa</b>. It can wait, dormant, until conditions suit growth.</p>
      <p><b>Dispersal</b> spreads seeds away from the parent, so the seedlings do not compete with it or each other, and the species can reach new places. Fruits are adapted for it: wings or parachutes for the wind (as in the figure), hooks that catch on fur, fleshy fruits that animals eat and whose seeds pass out in their feces, pods that burst open.</p>
      <p><b>Germination</b> needs water, oxygen and a suitable temperature (some seeds also need light, or a cold spell first). Water is absorbed first; it activates the embryo, which makes the hormone gibberellin, which triggers the making of amylase. Amylase digests starch in the cotyledons to maltose, which feeds aerobic respiration and growth. The <b>radicle</b> grows first, downward; then the <b>plumule</b> grows up into the light and the first leaves open.</p>
      <p>Worked example: in a class trial ${M.GERM.germinated} of ${M.GERM.sown} seeds germinated.</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: 'A seed germinating; a winged fruit',
  },
  {
    kicker: 'D3.1 · IB Biology HL', title: 'Hormones in pregnancy', sub: 'hCG, then the placenta',
    body: `
      <p class="lede">If an embryo implants, the corpus luteum must not die, or progesterone would fall and the endometrium, with the embryo, would be shed.</p>
      <p>The embryo prevents this: its outer cells secrete <b>hCG</b> (human chorionic gonadotropin) from about a week after fertilization. hCG acts like LH and keeps the corpus luteum secreting progesterone and estrogen. hCG passes into the urine, which is what a pregnancy test detects.</p>
      <p>hCG peaks around week ${M.PREG.hcgPeak} (counted from the last period) and then falls. By weeks ${M.PREG.shift[0]}–${M.PREG.shift[1]} the <b>placenta</b> has taken over making progesterone and estrogen, and the corpus luteum is no longer needed.</p>
      <ul>
        <li><b>Progesterone</b> keeps the endometrium in place, stops the uterus muscle contracting, and, with estrogen, inhibits FSH and LH, so no more eggs are released.</li>
        <li><b>Estrogen</b> stimulates growth of the uterus muscle and of the milk glands in the breasts, and near the end makes the uterus more sensitive to oxytocin.</li>
      </ul>
      <p>The levels in the figure are relative and illustrative.</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: 'Hormone levels over 40 weeks',
  },
  {
    kicker: 'D3.1 · IB Biology HL', title: 'Birth and positive feedback', sub: 'oxytocin',
    body: `
      <p class="lede">Birth is driven by <b>positive feedback</b>: each contraction of the uterus causes a stronger one, until the baby is born.</p>
      <ol>
        <li>Near term, progesterone's restraint on the uterus weakens and estrogen has made it sensitive to oxytocin.</li>
        <li>The fetus's head presses on the cervix, stretching it. Stretch receptors there send nerve impulses to the hypothalamus.</li>
        <li>The <b>posterior pituitary</b> releases <b>oxytocin</b> into the blood.</li>
        <li>Oxytocin makes the smooth muscle of the uterus wall contract, pushing the head harder against the cervix.</li>
        <li>More stretch gives more oxytocin, and stronger, more frequent contractions.</li>
      </ol>
      <p>In the figure each round makes the contraction ${M.BIRTH.gain} times stronger (an illustrative number), so after k rounds it is ${M.BIRTH.gain}<sup>k</sup> times the first:</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>Positive feedback cannot hold anything steady; it runs until something ends it. Here that is the birth itself: once the baby is out the cervix is no longer stretched, the impulses stop and oxytocin falls.</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: 'The oxytocin feedback loop',
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: 'The egg: a large haploid cell with food reserves, inside the zona pellucida.', facts: () => [['diameter', `about ${M.EGG.d} µm`]] },
  sperm: { text: 'Sperm: small haploid cells that swim with a beating flagellum. Many reach the egg; one fertilizes it.', facts: () => [['length', `about ${M.SPERM.length} µm`]] },
  asexual: { text: 'Asexual reproduction: one parent divides by mitosis. The offspring carry exactly its chromosomes: clones.', facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: 'Sexual reproduction: two parents, each giving one set of chromosomes through a gamete.', facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: 'Gametes: haploid cells made by meiosis, one set of chromosomes each.', facts: () => [] },
  offspring: { text: 'The offspring: a set from each parent, so it is unlike either.', facts: () => [] },
  meicell: { text: 'The cell dividing: one diploid cell, then two cells after meiosis I, then four haploid cells after meiosis II.', facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: 'Chromosomes: two homologous pairs, a long and a short, one of each pair from each parent. Each is two sister chromatids.', facts: s => [['now', M.meiStep(s.c)], ['kinds of gamete (n = 2)', `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: 'The bladder stores urine. The urethra leaving it is shared with the reproductive system.', facts: () => [] },
  scrotum: { text: 'The scrotum holds the testes outside the body cavity, a little cooler than the body.', facts: () => [['testes', `about ${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: 'A testis: sperm are made by meiosis in its tubules; cells between the tubules secrete testosterone.', facts: () => [] },
  epididymis: { text: 'The epididymis: a long coiled tube where sperm mature, gain the ability to swim, and are stored.', facts: () => [] },
  spermduct: { text: 'The sperm duct (vas deferens): a muscular tube that moves sperm to the urethra at ejaculation.', facts: () => [] },
  vesicle: { text: 'A seminal vesicle: secretes fluid rich in fructose, which the sperm respire.', facts: () => [] },
  prostate: { text: 'The prostate gland: adds an alkaline fluid that helps neutralize the acid of the vagina.', facts: () => [] },
  urethra: { text: 'The urethra runs through the penis, carrying semen out of the body.', facts: () => [] },
  msperm: { text: 'Sperm on their route: testis, epididymis, sperm duct, urethra.', facts: () => [] },
  uterus: { text: 'The uterus: a thick wall of smooth muscle around a lining, the endometrium.', facts: () => [] },
  endometrium: { text: 'The endometrium: a lining rich in blood vessels. It thickens each cycle and is shed at menstruation if no embryo implants.', facts: () => [['thickness', `about ${M.ENDO.low}–${M.ENDO.high} mm (illustrative)`]] },
  cervix: { text: 'The cervix: a ring of muscle at the neck of the uterus.', facts: () => [] },
  vagina: { text: 'The vagina: a muscular tube from the cervix to the outside.', facts: () => [] },
  oviduct: { text: 'An oviduct: its fimbriae catch the egg; cilia and muscle move it toward the uterus. Fertilization happens here.', facts: () => [] },
  ovary: { text: 'An ovary: a follicle matures and releases its egg; the follicle then becomes the corpus luteum.', facts: () => [['eggs released in a lifetime', `at most about ${M.LIFETIME_EGGS}`]] },
  fegg: { text: 'The egg, released at ovulation, moving down the oviduct.', facts: () => [] },
  egg2: { text: 'The egg: its cytoplasm holds food reserves and most of the organelles the embryo starts with.', facts: () => [['diameter', `about ${M.EGG.d} µm`], ['volume vs sperm head', `about ${big(M.VOL_RATIO)}×`]] },
  eggnuc: { text: 'The egg’s haploid nucleus: 23 chromosomes, one of them an X.', facts: () => [] },
  cortical: { text: 'Cortical granules: vesicles under the membrane. At fertilization they release enzymes that harden the zona pellucida.', facts: () => [] },
  zona: { text: 'The zona pellucida: a layer of glycoproteins that sperm must bind to and digest through.', facts: () => [] },
  corona: { text: 'The corona radiata: follicle cells that stay round the egg after ovulation.', facts: () => [] },
  scalesperm: { text: 'A sperm drawn to the same scale as the egg.', facts: () => [['length', `about ${M.SPERM.length} µm`]] },
  spermhead: { text: 'The sperm head: a haploid nucleus with very little cytoplasm. 23 chromosomes, with an X or a Y.', facts: () => [['head', `about ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: 'The acrosome: a large vesicle of hydrolytic enzymes over the nucleus, released to digest the zona pellucida.', facts: () => [] },
  midpiece: { text: 'The midpiece: a spiral of mitochondria that make ATP for the flagellum by aerobic respiration.', facts: () => [] },
  flagellum: { text: 'The tail (flagellum): microtubules that slide past each other, making it beat and the sperm swim.', facts: () => [] },
  fshc: { text: 'FSH: makes follicles grow. Low estradiol holds it down; it rises again when progesterone falls at the end of the cycle.', facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: 'LH: low most of the cycle; a surge, caused by high estradiol, triggers ovulation and the forming of the corpus luteum.', facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: 'Estradiol: secreted by the growing follicle. It rebuilds the endometrium and, at its peak, causes the LH surge.', facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: 'Progesterone: secreted by the corpus luteum. It keeps the endometrium thick and holds FSH and LH down.', facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: 'The endometrium: shed at menstruation, rebuilt under estradiol, kept thick by progesterone.', facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: 'The day of the cycle shown, counted from the first day of menstruation.', facts: cyc },
  hypothalamus: { text: 'The hypothalamus: secretes GnRH, which stimulates the pituitary to release FSH and LH.', facts: () => [] },
  pituitary: { text: 'The anterior pituitary: secretes FSH and LH. Their amounts are set by feedback from the ovary.', facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: 'The ovary: a follicle in the first half of the cycle, the corpus luteum in the second.', facts: cyc },
  uterus2: { text: 'The uterus: its lining follows estradiol and progesterone.', facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: 'GnRH from the hypothalamus; FSH and LH from the pituitary to the ovary. Arrow strength follows the level.', facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: 'Feedback: the ovary’s hormones act back on the pituitary, negative most of the cycle, positive just before ovulation.', facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: 'The egg: a secondary oocyte, halted in meiosis II until a sperm enters.', facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: 'The zona pellucida: digested by acrosome enzymes to let one sperm through, then hardened by the cortical reaction.', facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: 'Sperm at the egg. The first to fuse gets in; the others are kept out.', facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: 'The acrosome reaction: the acrosome releases its enzymes onto the zona pellucida.', facts: () => [] },
  cgran: { text: 'The cortical reaction: cortical granules release enzymes by exocytosis that change the zona, preventing polyspermy.', facts: () => [] },
  pronuclei: { text: 'The two haploid sets of chromosomes, one from each gamete, come together: the zygote is diploid.', facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: 'A culture dish: eggs and sperm are brought together outside the body.', facts: () => [] },
  ivfeggs: { text: 'Eggs, then embryos. At each stage some drop out.', facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: 'How many reach each stage in one illustrative IVF cycle.', facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: 'Petals: in insect-pollinated flowers, large and colored to attract insects.', facts: () => [] },
  sepals: { text: 'Sepals: they protected the flower while it was a bud.', facts: () => [] },
  fovary: { text: 'The ovary: contains the ovules. After fertilization it develops into the fruit.', facts: () => [] },
  ovules: { text: 'Ovules: each contains a female gamete. A fertilized ovule becomes a seed.', facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: 'The style: holds the stigma up; the pollen tube grows down through it.', facts: () => [] },
  stigma: { text: 'The stigma: a sticky surface where pollen lands and germinates.', facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: 'Stamens: each an anther, which makes pollen, on a filament.', facts: () => [] },
  other: { text: 'A stamen of another plant: pollen from it gives cross-pollination.', facts: () => [] },
  pollen: { text: 'A pollen grain: it contains the male gamete nucleus.', facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: 'The pollen tube: grows from the grain down the style and into an ovule, carrying the male gamete.', facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: 'Soil: supplies water and air (oxygen) for germination.', facts: () => [] },
  testa: { text: 'The testa: the seed coat. It protects the embryo and splits as the seed absorbs water.', facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: 'The cotyledons: seed leaves that store starch, digested by amylase to feed the seedling until it can photosynthesize.', facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: 'The radicle: the embryo root. It emerges first and grows down, anchoring the seedling and absorbing water.', facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: 'The plumule: the embryo shoot. It grows up to the light, where the first leaves open.', facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: 'Water is absorbed first: it rehydrates the cells and activates the embryo’s enzymes.', facts: () => [] },
  winged: { text: 'A winged fruit, spun by the wind away from its parent: wind dispersal.', facts: () => [] },
  shift: { text: 'The placenta takes over from the corpus luteum as the source of progesterone and estrogen.', facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: 'hCG: secreted by the embryo, later the placenta. It keeps the corpus luteum alive in early pregnancy. Pregnancy tests detect it.', facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ['hCG (relative)', f(M.hcg(w))]]; } },
  progpc: { text: 'Progesterone: high throughout pregnancy. It maintains the endometrium and stops the uterus contracting.', facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ['progesterone (relative)', f(M.progP(w))]]; } },
  estpc: { text: 'Estrogen: rises through pregnancy. It grows the uterus muscle and breasts and prepares the uterus for oxytocin.', facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ['estrogen (relative)', f(M.estrogenP(w))]]; } },
  brain: { text: 'The hypothalamus: receives nerve impulses from the cervix and signals the posterior pituitary.', facts: () => [] },
  pituitary2: { text: 'The posterior pituitary: releases oxytocin, made in the hypothalamus, into the blood.', facts: () => [] },
  uterus3: { text: 'The uterus wall: smooth muscle that contracts in response to oxytocin.', facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: 'The fetus, head down. Each contraction pushes its head against the cervix.', facts: () => [] },
  cervix2: { text: 'The cervix: stretch receptors here detect the pressure of the head.', facts: () => [] },
  nerve: { text: 'Nerve impulses from the stretch receptors to the hypothalamus: more stretch, more impulses.', facts: () => [] },
  oxyt: { text: 'Oxytocin: carried in the blood to the uterus, where it makes the muscle contract. Stronger contractions cause more release: positive feedback.', facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['contraction strength', f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `Contraction strength by round, ×${M.BIRTH.gain} each time (illustrative).`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
