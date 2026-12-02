// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const pct = x => `${Math.round(x * 100)}%`;
const G = M.GROW, O = M.OVER, N = M.NIGER;
const R = c => M.rni(c.cbr, c.cdr);
const country = name => M.COUNTRIES.find(c => c.name === name);
const US = country('United States'), JP = country('Japan');
const GROW_N = M.GROW_EX.N;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Populations', sub: 'how populations grow, level off, crash and change',
    body: `
      <p class="lede">A population is all the individuals of one species living in one area. Its size changes through births, deaths and movement in and out, and the environment sets how far it can grow.</p>
      <p>The chapter starts with strategies: species with narrow or broad niches, species that make many young or few, and the survivorship curves that follow from them. Then it turns to limits: carrying capacity, overshoot and dieback, and the J- and S-shaped curves of growth with plentiful or scarce resources.</p>
      <p>The second half applies the same ideas to people. The figure shows three model age structure diagrams, each age group rising one band at a time: a wide base means a growing population, a narrow one a shrinking population. The last pages measure fertility, birth and death rates, the rate of natural increase and doubling time, and follow a country through the demographic transition.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 8, el: 10, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: 'Three populations, three futures',
  },
  {
    kicker: '3.1', title: 'Generalist and specialist species', sub: 'broad niches, narrow niches, and a changing world',
    body: `
      <p class="lede">A species’ <b>niche</b> is its role and the conditions it needs: what it eats, where it lives, the temperatures it tolerates. Some niches are broad, some narrow.</p>
      <p><b>Specialist species</b> have a narrow niche. They need a particular food or habitat, and use it well. A giant panda eats almost nothing but bamboo; a koala eats eucalyptus leaves. In a stable environment a specialist does well, because little competes with it for what it is best at.</p>
      <p><b>Generalist species</b> have a broad niche. Raccoons, rats, coyotes and cockroaches eat many foods and live in many habitats, including cities. No single loss starves them.</p>
      <p><b>The figure.</b> Two model species share ten food types. The specialist (red) gets ${pct(Math.max(...M.DIET.spec))} of its diet from one food; the generalist spreads its diet across all ten. Then a die-off wipes out most of the food the specialist relies on (the blue blocks drop). At the worst the specialist can find only ${pct(M.FOOD_LOW.spec)} of its usual food and its numbers fall with it; the generalist still finds ${pct(M.FOOD_LOW.gen)}.</p>
      <p><b>Which does better?</b> Specialists are favored when conditions stay the same; generalists are favored when the environment changes, whether by a drought, a new disease, or humans clearing a forest. That is why specialists are more likely to become endangered, and why generalists are more likely to become successful invasive species.</p>`,
    cam: { target: [ST.niche - 0.2, -0.6, 0], az: -6, el: 8, dist: 42 }, lit: 'spec', look: {}, scene: 'niche',
    fig: 'A specialist and a generalist',
  },
  {
    kicker: '3.2', title: 'K-selected and r-selected species', sub: 'many young left to chance, or a few raised with care',
    body: `
      <p class="lede">A species’ reproductive strategy is a trade-off: the energy for reproduction can make many small offspring or a few large ones.</p>
      <p><b>r-selected species</b> (r for rate of growth) produce many small offspring, mature early, and give little or no parental care, so most offspring die young. Many reproduce only once. Their populations grow fast after a disturbance and often overshoot and crash. Insects, mice, weeds, oysters and many fish are r-selected.</p>
      <p><b>K-selected species</b> (K for carrying capacity) produce few, large offspring, mature late, reproduce several times in a lifetime, and invest heavily in parental care. Their populations stay near the carrying capacity and they are strong competitors when resources are limited. Elephants, whales, great apes and humans are K-selected.</p>
      <p><b>The figure.</b> In one model season the r-selected parent releases ${M.RK.r.young} young and leaves them; most are eaten or starve, and ${M.RK.r.live} live. The K-selected parent raises ${M.RK.K.young} young beside it, and both survive.</p>
      <p><b>Disturbance.</b> A population of a K-selected species recovers slowly from a loss, so K-selected species are more at risk from habitat change, overhunting and invasive species. r-selected species rebound quickly, and many invasive species are r-selected. Most species fall somewhere between the two extremes.</p>
      <table class="data">
        <tr><th></th><th>r-selected</th><th>K-selected</th></tr>
        <tr><td>offspring</td><td>many, small</td><td>few, large</td></tr>
        <tr><td>parental care</td><td>little or none</td><td>a lot</td></tr>
        <tr><td>maturity</td><td>early</td><td>late</td></tr>
        <tr><td>population</td><td>booms and crashes</td><td>stays near K</td></tr>
      </table>`,
    cam: { target: [ST.rk, 0.2, 0], az: 0, el: 34, dist: 40 }, lit: 'ryoung', look: {}, scene: 'rk',
    fig: 'One breeding season, two strategies',
  },
  {
    kicker: '3.3', title: 'Survivorship curves', sub: 'how many of a cohort are still alive at each age',
    body: `
      <p class="lede">A <b>survivorship curve</b> follows a cohort, a group born at the same time, and plots how many are still alive at each age. The number alive is drawn on a log scale, so equal steps down mean equal fractions lost.</p>
      <p>Each model curve starts with ${k(M.SURV.born)} born and ends with 1 at the maximum lifespan.</p>
      <p><b>Type I</b> (blue): most survive to old age, then die in a short span. Death comes late, as in humans and elephants, species with few young and much parental care.</p>
      <p><b>Type II</b> (black): a constant fraction dies at every age, so on a log scale the line is straight. Many songbirds and some lizards are close to this.</p>
      <p><b>Type III</b> (red): most die very young, and the few that reach adulthood live long. Oysters, sea turtles and most fish release huge numbers of eggs or young with no care.</p>
      <p>At 10% of the lifespan, ${M.HALF[0]} of the Type I cohort are alive, ${M.HALF[1]} of Type II, and only ${M.HALF[2]} of Type III.</p>
      <p><b>Linking the ideas.</b> K-selected species tend to have Type I curves and r-selected species Type III curves. Real curves change with conditions: human survivorship moves toward Type I as health care, sanitation and nutrition improve.</p>`,
    cam: { target: [ST.surv + 0.2, -0.4, 0], az: -4, el: 6, dist: 34 }, lit: 'three', look: {}, scene: 'surv',
    fig: 'Survivorship curves',
  },
  {
    kicker: '3.4', title: 'Carrying capacity', sub: 'overshoot, resource depletion and dieback',
    body: `
      <p class="lede">The <b>carrying capacity</b> (<i>K</i>) of an environment is the largest population of a species it can sustain, set by its food, water, space and other resources.</p>
      <p>When a population grows past <i>K</i>, it is in <b>overshoot</b>. It uses resources faster than they are renewed, which degrades the environment: food is overgrazed, water fouled, soil eroded.</p>
      <p>A major effect of overshoot is <b>dieback</b>: a sharp, often severe drop in population as the lack of resources brings famine, disease or conflict.</p>
      <p><b>The figure.</b> A model population starts at ${O.N0} with <i>K</i> = ${k(O.K)}. Its births respond to crowding a few years late, so it keeps growing past <i>K</i> to about ${k(Math.round(M.PEAK.N / 10) * 10)} in year ${Math.round(M.PEAK.t)}. Its food stock (blue) is grazed down to ${pct(M.FOOD_MIN)} of untouched. It then dies back to about ${Math.round(M.TROUGH.N / 10) * 10} in year ${Math.round(M.TROUGH.t)}, and swings in smaller and smaller cycles around <i>K</i> while the food grows back.</p>
      <p><b>A real case.</b> In ${M.MATTHEW[0][0]}, ${M.MATTHEW[0][1]} reindeer were released on St. Matthew Island, Alaska, which had no wolves. They numbered about ${k(M.MATTHEW[1][1])} in ${M.MATTHEW[1][0]} and about ${k(M.MATTHEW[2][1])} in ${M.MATTHEW[2][0]}, by which time they had overgrazed the lichen they lived on through winter. After the hard winter of 1963–64 only ${M.MATTHEW[3][1]} were left in ${M.MATTHEW[3][0]}. With its lichen gone, the island could then support far fewer reindeer than before.</p>`,
    cam: { target: [ST.over + 0.2, -0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'overN', look: {}, scene: 'over',
    fig: 'Overshoot and dieback',
  },
  {
    kicker: '3.5', title: 'Population growth and resource availability', sub: 'the J-curve, the S-curve and density dependence',
    body: `
      <p class="lede">Population growth is limited by environmental factors, above all by the resources and space available. Resources are finite at every scale.</p>
      <p><b>Exponential growth.</b> When resources are plentiful, each individual adds offspring at the same rate, so the more there are, the faster the population grows. Plotted against time the population makes a <b>J-curve</b>. No real population can keep it up for long.</p>
      <p><b>Logistic growth.</b> As a population grows, each individual gets a smaller share of food, water and space. Births fall and deaths rise, and growth slows until the population levels off at the carrying capacity. Plotted against time it makes an <b>S-curve</b>:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta N}{\Delta t} = rN\left(1 - \frac{N}{K}\right)`)}</div>
      <p>where <i>r</i> is the per capita growth rate with no crowding. In the figure <i>r</i> = ${G.r} per year and <i>K</i> = ${G.K}. At <i>N</i> = ${GROW_N}, the population grows by ${G.r} × ${GROW_N} × (1 − ${GROW_N}/${G.K}) = ${M.GROW_EX.rate.toFixed(0)} individuals a year. The right-hand graph shows growth per individual falling in a straight line from ${G.r} to zero at <i>K</i>.</p>
      <p><b>Density-dependent factors</b> act harder as a population gets crowded: competition for food, water and territory, disease spreading, predators. <b>Density-independent factors</b> strike regardless of density: storms, fires, heat waves, droughts, floods.</p>
      <p><b>A shrinking resource base.</b> When resources shrink, they tend to be shared more unequally, and the result is more deaths, fewer births, or both.</p>`,
    cam: { target: [ST.grow - 0.4, -0.4, 0], az: -4, el: 6, dist: 44 }, lit: 'scurve', look: {}, scene: 'grow',
    fig: 'J-curve and S-curve',
  },
  {
    kicker: '3.6', title: 'Age structure diagrams', sub: 'a population’s past births, and its future',
    body: `
      <p class="lede">An <b>age structure diagram</b> (a population pyramid) shows how many people are in each age group, males on the left and females on the right. Its shape tells you whether a population is growing, stable or shrinking.</p>
      <p><b>Rapid growth</b> (a pyramid with a wide base): each new group of children is larger than the last. Many countries in sub-Saharan Africa and South Asia have this shape.</p>
      <p><b>Slow growth or stable</b> (straight sides): each group of children is about as large as the last; the sides narrow only at old age.</p>
      <p><b>Decline</b> (narrower at the base than the middle): fewer children are born than in the past. Japan and Italy have this shape.</p>
      <p><b>The figure.</b> Three model populations with the same survival but different births. The bars ride up one 5-year band per loop: the red band is the newest children, the blue bands are ages 15–44, the people who will have the next children. In the rapid-growth model ${pct(M.YOUNG[0])} of people are under 15 and ${pct(M.OLD[0])} are 65 or older; in the declining one, ${pct(M.YOUNG[2])} and ${pct(M.OLD[2])}.</p>
      <p><b>Momentum.</b> A wide base means a large group about to reach childbearing age, so a rapid-growth population keeps growing for decades even if each woman has fewer children. A narrow base means a shrinking workforce supporting a growing number of older people.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: 'Three age structure diagrams',
  },
  {
    kicker: '3.7', title: 'Total fertility rate', sub: 'the average number of children per woman',
    body: `
      <p class="lede">The <b>total fertility rate</b> (TFR) is the average number of children a woman in a population would have over her lifetime at current birth rates.</p>
      <p><b>Replacement-level fertility</b> is the TFR at which each generation exactly replaces itself. It is about ${M.REPLACE} where child mortality is low: two children to replace the parents, plus a little because some children die before they have children of their own and slightly more boys are born than girls. It is higher where child mortality is high.</p>
      <p><b>The figure.</b> Each dot is a woman, and each row a generation, starting from ${M.TFR.start} women. At TFR ${M.REPLACE} each generation is the same size. At TFR ${M.TFR.cases[0].tfr} it shrinks to ${Math.round(M.women(M.TFR.cases[0].tfr, 2))} in two generations; at TFR ${M.TFR.cases[2].tfr} it grows to ${Math.round(M.women(M.TFR.cases[2].tfr, 2))}.</p>
      <table class="data">
        <tr><th>country</th><th>TFR</th><th>source</th></tr>
        ${M.TFR_REAL.map(([c, t, s]) => `<tr><td>${c}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>What lowers TFR:</b> access to education for women, family planning and contraception, a later age at first pregnancy, women working outside the home, and government policies (China’s one-child policy, 1980–2015). <b>What raises it:</b> children working on farms or caring for parents in old age, cultural or religious norms, and high infant mortality.</p>
      <p>The <b>infant mortality rate</b> is the number of infants who die before their first birthday per 1,000 live births. Where it is high, families tend to have more children; as it falls, TFR usually falls too.</p>`,
    cam: { target: [ST.tfr - 0.9, -0.8, 0], az: 0, el: 8, dist: 42 }, lit: 'tfr_high', look: {}, scene: 'tfr',
    fig: 'Generations at three fertility rates',
  },
  {
    kicker: '3.8', title: 'Human population dynamics', sub: 'birth and death rates, natural increase and doubling time',
    body: `
      <p class="lede">Human population growth and decline are set by four rates: birth, death, immigration and emigration. Birth and death rates depend on access to education, family planning, health care and nutrition.</p>
      <p>The <b>crude birth rate</b> (CBR) and <b>crude death rate</b> (CDR) are births and deaths per 1,000 people per year. The <b>rate of natural increase</b> (RNI) subtracts one from the other and is written as a percentage:</p>
      <div class="eq">${tex(String.raw`\text{RNI}\ (\%) = \frac{\text{CBR} - \text{CDR}}{10}`)}</div>
      <p>The overall growth rate also counts migration: (births + immigrants) − (deaths + emigrants), divided by the population.</p>
      <p><b>Doubling time.</b> A population growing at a steady percentage doubles in about 70 divided by that percentage, the <b>rule of 70</b>:</p>
      <div class="eq">${tex(String.raw`t_{\text{double}} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      <table class="data">
        <tr><th>2023</th><th>CBR</th><th>CDR</th><th>RNI</th><th>doubling time</th></tr>
        ${M.COUNTRIES.map(c => `<tr><td>${c.name}</td><td>${c.cbr.toFixed(1)}</td><td>${c.cdr.toFixed(1)}</td><td>${F(R(c), 2)}%</td><td>${R(c) > 0 ? `${k(Math.round(M.double70(R(c))))} yr` : 'shrinking'}</td></tr>`).join('')}
      </table>
      <p><b>Example.</b> Niger: (${N.cbr} − ${N.cdr}) / 10 = ${M.NIGER_RNI}%, and 70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} years. The figure fills a population at that rate: births (red) far outnumber deaths, and it doubles three times in ${Math.round(3 * M.NIGER_DBL)} years. The United States’ RNI is only ${F(R(US), 2)}%; its population grows faster than that because of immigration. Japan’s is ${F(R(JP), 2)}%: more deaths than births, so without migration it shrinks.</p>
      <p><b>Limits.</b> Human population growth is affected by <b>density-independent factors</b> (major storms, fires, heat waves, droughts) and <b>density-dependent factors</b> (access to clean water and air, food, disease transmission, territory). Thomas Malthus argued in 1798 that population would outgrow its food supply. The world passed 8 billion people in 2022, and how many people Earth can support depends on how much each person uses.</p>`,
    cam: { target: [ST.rni - 0.2, -0.2, 0], az: 4, el: 8, dist: 40 }, lit: 'dcurve', look: {}, scene: 'rni',
    fig: 'Births, deaths and doubling time',
  },
  {
    kicker: '3.9', title: 'Demographic transition', sub: 'death rates fall first, birth rates follow',
    body: `
      <p class="lede">The <b>demographic transition model</b> describes how birth and death rates change as a country develops economically, in four stages.</p>
      <p><b>Stage 1, pre-industrial.</b> Birth and death rates are both high (about ${Math.round(M.cbr(0))} and ${Math.round(M.cdr(0))} per 1,000 in the model). Disease, famine and poor sanitation keep deaths high; the population grows slowly.</p>
      <p><b>Stage 2, transitional.</b> Better food supply, clean water, sanitation and medicine cut the death rate, but birth rates stay high. The gap between them (red) is widest here, about ${Math.round(M.GAP_MAX.gap)} per 1,000, a growth rate of ${F(M.GAP_MAX.gap / 10, 1)}% a year, and the population grows fastest.</p>
      <p><b>Stage 3, industrial.</b> The birth rate falls: people move to cities, children go to school instead of working, women gain education and jobs, and contraception spreads. Growth slows.</p>
      <p><b>Stage 4, post-industrial.</b> Birth and death rates are both low (about ${Math.round(M.cbr(4))} and ${Math.round(M.cdr(4))} per 1,000). The population is stable or slowly declining, and many people are old. Some countries, such as Japan, have a birth rate below the death rate.</p>
      <p>The population (blue) rises steeply through stages 2 and 3; the model country ends about ${Math.round(M.dtmPop(4))} times larger than it began. Developing countries, mostly in stages 2 and 3, tend to grow faster than developed countries in stage 4.</p>`,
    cam: { target: [ST.dtm + 0.2, -0.1, 0], az: -4, el: 6, dist: 34 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: 'The demographic transition',
  },
];

const tfrCase = key => M.TFR.cases.find(c => c.key === key);
const gens = tfr => Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(tfr, n))).join(' → ');
const pyr = key => M.AGES.pops.findIndex(p => p.key === key);
export const PLATES = {
  spec: { text: 'The specialist’s diet: most of it from one food type. It is efficient at using that food, and helpless without it.', facts: s => [['top food’s share', pct(Math.max(...M.DIET.spec))], ['usual food it can find now', pct(M.food('spec', M.dieOff(s.c)))]] },
  gen: { text: 'The generalist’s diet: spread across many foods, so losing one costs it little.', facts: s => [['top food’s share', pct(Math.max(...M.DIET.gen))], ['usual food it can find now', pct(M.food('gen', M.dieOff(s.c)))]] },
  food: { text: 'Ten food types. A die-off strikes the foods the specialist relies on, then they grow back.', facts: s => [['die-off', pct(M.dieOff(s.c))]] },
  specpop: { text: 'The specialists, as many as their food will support.', facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('spec', M.dieOff(s.c)))}`]] },
  genpop: { text: 'The generalists, as many as their food will support.', facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('gen', M.dieOff(s.c)))}`]] },
  rpar: { text: 'An r-selected parent: matures early, makes many small young and leaves them.', facts: () => [['young per season', `${M.RK.r.young}`]] },
  kpar: { text: 'A K-selected parent: matures late, makes few large young and raises them.', facts: () => [['young per season', `${M.RK.K.young}`]] },
  ryoung: { text: 'Many small young with no care: most are eaten or starve.', facts: s => [['alive now', `${M.rAlive(s.c)} of ${M.RK.r.young}`], ['survive the season', `${M.RK.r.live}`]] },
  kyoung: { text: 'A few large young, fed and guarded: most survive.', facts: () => [['survive the season', `${M.RK.K.live} of ${M.RK.K.young}`]] },
  ...Object.fromEntries(M.SURV.types.map((T, i) => [T.key, { text: `${T.name}: ${['most live to old age and die late', 'a constant fraction dies at every age', 'most die young; the few survivors live long'][i]}. Examples: ${T.eg}.`, facts: s => { const a = M.survAge(s.c); return [['age', `${Math.round(a)}% of lifespan`], ['alive', `${k(Math.round(M.survivors(T.k, a)))} of ${k(M.SURV.born)}`]]; } }])),
  overK: { text: 'The carrying capacity: the largest population the habitat can sustain.', facts: () => [['K', k(O.K)]] },
  overN: { text: 'The population overshoots K because its births respond to crowding late, then dies back as its food runs out.', facts: s => { const t = M.overT(s.c); return [['year', F(t, 1)], ['N', k(Math.round(M.overN(t)))], ['peak', `${k(Math.round(M.PEAK.N))} in year ${F(M.PEAK.t, 1)}`]]; } },
  overF: { text: 'The food stock, as a share of untouched. A population above K eats it faster than it regrows: environmental degradation.', facts: s => [['food stock', pct(M.overF(M.overT(s.c)))], ['lowest', pct(M.FOOD_MIN)]] },
  jcurve: { text: `Exponential growth from ${G.N0} at r = ${G.r} per year: the J-curve of a population with unlimited resources.`, facts: () => [] },
  growK: { text: `The carrying capacity, K = ${G.K}.`, facts: () => [['K', `${G.K}`]] },
  scurve: { text: 'Logistic growth: nearly exponential while resources are plentiful, slowing as they run short, leveling off at K.', facts: s => { const t = M.growT(s.c); return [['year', F(t, 1)], ['N', `${Math.round(M.sN(t))}`]]; } },
  srate: { text: 'Growth per individual falls as the population gets crowded: density dependence.', facts: s => { const n = M.sN(M.growT(s.c)); return [['N', `${Math.round(n)}`], ['per capita rate', `${F(M.perCap(n), 3)} per yr`]]; } },
  ...Object.fromEntries(M.AGES.pops.map((p, i) => [p.key, { text: `${p.name}: ${['each new group of children larger than the last', 'each new group of children about the same size', 'each new group of children smaller than the last'][i]}. Red: the newest children; blue: ages 15–44.`, facts: () => [['under 15', pct(M.YOUNG[pyr(p.key)])], ['65 and over', pct(M.OLD[pyr(p.key)])]] }])),
  ...Object.fromEntries(['low', 'rep', 'high'].map(key => [`tfr_${key}`, { text: `Total fertility rate ${tfrCase(key).tfr}. Each dot is a woman; each row a generation.`, facts: () => [['women per generation', gens(tfrCase(key).tfr)]] }])),
  tank: { text: 'The population as a stock: births flow in, deaths flow out. The level rises at the rate of natural increase.', facts: s => [['population', `${F(M.dblN(M.dblT(s.c)), 2)} × start`]] },
  births: { text: `Births at Niger’s 2023 crude birth rate, ${N.cbr} per 1,000 people per year.`, facts: () => [['CBR', `${N.cbr} per 1,000`]] },
  deaths: { text: `Deaths at Niger’s 2023 crude death rate, ${N.cdr} per 1,000 people per year.`, facts: () => [['CDR', `${N.cdr} per 1,000`]] },
  dcurve: { text: `Growth at ${M.NIGER_RNI}% a year doubles the population about every ${Math.round(M.NIGER_DBL)} years: ×2, ×4, ×8.`, facts: s => { const t = M.dblT(s.c); return [['year', F(t, 1)], ['population', `${F(M.dblN(t), 2)} × start`]]; } },
  cbr: { text: 'The crude birth rate: high until people move to cities, educate their children and use family planning.', facts: s => [['now', `${F(M.cbr(M.dtmX(s.c)), 1)} per 1,000`]] },
  cdr: { text: 'The crude death rate: falls first, with better food, clean water, sanitation and medicine.', facts: s => [['now', `${F(M.cdr(M.dtmX(s.c)), 1)} per 1,000`]] },
  gap: { text: 'Birth rate minus death rate: the rate of natural increase. Widest in stage 2.', facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['RNI', `${F(M.rni(M.cbr(x), M.cdr(x)), 2)}%`]]; } },
  dpop: { text: 'The population, to its own scale: it grows fastest while the gap is wide.', facts: s => [['population', `${F(M.dtmPop(M.dtmX(s.c)), 1)} × start`]] },
};
