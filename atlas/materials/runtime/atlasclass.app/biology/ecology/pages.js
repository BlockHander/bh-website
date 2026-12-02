// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 20,000
const pct = x => `${Math.round(x * 100)}%`;
const E = M.levelEnergy, L = M.LOGI, X = M.EXPO, B = M.BOTTLE, Q = M.QUADS;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Ecology', sub: 'energy and populations in communities',
    body: `
      <p class="lede">Ecology studies how organisms interact with one another and with their surroundings, and how energy and matter move between them.</p>
      <p>The pyramid in the figure is a model ecosystem. Producers capture ${k(E(0))} kcal of energy per square meter each year. Only about a tenth of that reaches the herbivores that eat them, a tenth of theirs reaches the carnivores, and so on. The rest leaves each level as heat (red).</p>
      <p>The chapter climbs the levels of organization. An <b>individual</b> responds to its environment and balances an energy budget. A <b>population</b>, the individuals of one species in one area, grows until resources run short. A <b>community</b>, all the populations in an area, is shaped by how species eat, compete with and help one another. An <b>ecosystem</b> adds the nonliving parts: water, soil, air, light.</p>
      <p>The last pages ask what keeps an ecosystem stable, and what happens when it is disrupted.</p>`,
    cam: { target: [ST.pyr + 1.6, 0.2, 0], az: 26, el: 16, dist: 36 }, lit: 'heat', look: {}, scene: 'pyr',
    fig: 'Energy through an ecosystem',
  },
  {
    kicker: '8.1', title: 'Responses to the environment', sub: 'behavior and physiology that answer a signal',
    body: `
      <p class="lede">Organisms detect changes in their environment and respond, by behavior or by physiology, in ways that tend to keep them alive and reproducing.</p>
      <p>Plants respond too. In <b>phototropism</b> a shoot grows toward light; in <b>photoperiodism</b> a plant flowers when the night reaches a certain length. Among animals, a <b>taxis</b> is movement directed toward or away from a stimulus, like a moth flying to a light. A <b>kinesis</b> changes only the speed or the turning rate of undirected movement. Being active by night (<b>nocturnal</b>) or by day (<b>diurnal</b>) and the fight-or-flight response are responses too.</p>
      <p><b>The figure.</b> Pill bugs in a choice chamber walk fast and fairly straight on dry paper, and slowly, turning often, on moist paper. None of them aims for the moisture. Each one simply lingers there, about ${pct(M.MOIST_FRACTION)} of its time in this model, so the moist half fills up. That is a kinesis.</p>
      <p><b>Testing the result.</b> After 10 minutes a class counts ${M.COUNT.moist} of ${M.COUNT.moist + M.COUNT.dry} bugs on the moist side. The null hypothesis, no preference, predicts ${M.EXPECTED} and ${M.EXPECTED}:</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = \frac{(${M.COUNT.moist}-${M.EXPECTED})^2}{${M.EXPECTED}} + \frac{(${M.COUNT.dry}-${M.EXPECTED})^2}{${M.EXPECTED}} = ${F(M.CHI2, 1)}`)}</div>
      <p>With two categories there is 1 degree of freedom, and the critical value at <i>p</i> = 0.05 is ${M.CRIT.df1}. Since ${F(M.CHI2, 1)} > ${M.CRIT.df1}, reject the null hypothesis: the bugs are not spread at random.</p>
      <p><b>Communication.</b> Animals exchange information by visual, audible, tactile, electrical and chemical signals (a <b>pheromone</b> is a chemical one). A honeybee’s waggle dance tells nestmates where food is; an alarm call warns of a predator. Signals change the behavior of the receiver.</p>
      <p><b>Behavior and fitness.</b> Natural selection favors innate and learned behaviors that raise survival and reproductive success. Cooperative behavior, such as meerkats taking turns as lookouts, helps the population survive.</p>`,
    cam: { target: [ST.bugs, 0, 0.2], az: 8, el: 46, dist: 17 }, lit: 'bugs', look: {}, scene: 'bugs',
    fig: 'Isopods in a choice chamber',
  },
  {
    kicker: '8.2', title: 'Energy budgets', sub: 'endotherms, ectotherms and body size',
    body: `
      <p class="lede">Every organism needs energy to keep its cells organized, to grow and to reproduce. Over time, the energy it takes in must cover the energy it spends.</p>
      <p><b>Endotherms</b> (birds and mammals) keep a steady body temperature with heat from their own metabolism. <b>Ectotherms</b> (most fish, amphibians, reptiles and invertebrates) lack efficient internal heating and take heat from their surroundings, as a lizard basking on a rock does. At the same body mass an ectotherm needs far less food, but it is sluggish when it is cold.</p>
      <p><b>Body size.</b> Metabolic rate per unit of body mass falls as mass rises: a small animal has more surface for each gram of body, loses heat faster, and must burn fuel faster to replace it. The curve is an empirical fit for mammals, ${M.KLEIBER.a}<i>M</i><sup>${M.KLEIBER.b}</sup> watts for the whole body, so ${M.KLEIBER.a}<i>M</i><sup>−0.25</sup> watts per kilogram:</p>
      <table class="data">
        <tr><th>animal</th><th>mass</th><th>whole body</th><th>per kg</th></tr>
        ${M.ANIMALS.map(([n, m]) => `<tr><td>${n}</td><td>${k(m)} kg</td><td>${+M.bmr(m).toPrecision(2)} W</td><td>${F(M.perKg(m), 2)} W/kg</td></tr>`).join('')}
      </table>
      <p>An elephant uses far more energy in all than a mouse, but each kilogram of mouse uses ${Math.round(M.perKg(0.02) / M.perKg(4000))} times as much as a kilogram of elephant. The red arrows in the figure show the heat from each kilogram.</p>
      <p><b>Net gain or loss.</b> An organism that takes in more energy than it uses stores the excess, as fat or starch, and grows. One that takes in less burns its stores and loses mass; if that continues, it dies. Reproduction is costly, so many organisms breed only when energy is plentiful, in a particular season.</p>`,
    cam: { target: [ST.meta + 0.2, 0, 0], az: -10, el: 6, dist: 36 }, lit: 'mheat', look: {}, scene: 'meta',
    fig: 'Metabolic rate per kilogram',
  },
  {
    kicker: '8.2', title: 'Energy flows through trophic levels', sub: 'about a tenth passed on, the rest lost as heat',
    body: `
      <p class="lede">Energy enters most ecosystems as sunlight, passes from organism to organism as food, and leaves as heat. It flows one way; it does not cycle.</p>
      <p><b>Autotrophs</b> (producers) capture energy from the physical world: photosynthetic organisms from light, and <b>chemosynthetic</b> bacteria and archaea, at deep-sea vents for example, from inorganic chemicals. <b>Heterotrophs</b> (consumers) get energy by eating other organisms. <b>Decomposers</b> such as fungi and bacteria break down dead matter and waste.</p>
      <p>Each feeding step is a <b>trophic level</b>. A <b>food chain</b> follows one path of feeding; a <b>food web</b> shows all of them.</p>
      <table class="data">
        <tr><th>level</th><th>energy stored (kcal/m²/yr)</th></tr>
        ${M.LEVELS.map((v, i) => `<tr><td>${v.name}</td><td>${k(E(i))}</td></tr>`).join('')}
      </table>
      <p>Only about ${pct(M.EFF)} of the energy in one level becomes biomass in the next. The rest is used in cellular respiration and lost as heat, or never eaten, or not digested and passed on to decomposers. The figure’s cubes have volumes to scale: each is a tenth of the one below. The top level gets ${E(3) / E(0) * 100}% of what the producers stored, which is why food chains rarely have more than four or five levels.</p>
      <p><b>Primary productivity</b> is the rate at which producers store energy. <b>Gross</b> primary productivity is all that photosynthesis captures; <b>net</b> primary productivity is what is left after the producers’ own respiration, NPP = GPP − R, and is what consumers can eat.</p>
      <p><b>Example.</b> Two bottles of pond water start at ${F(B.initial, 1)} mg/L of dissolved O<sub>2</sub>. After a day the one kept in light reads ${F(B.light, 1)} mg/L and the one kept dark reads ${F(B.dark, 1)} mg/L. In the dark there is only respiration: R = ${F(B.initial, 1)} − ${F(B.dark, 1)} = ${F(M.RESP, 1)}. In light, net productivity is ${F(B.light, 1)} − ${F(B.initial, 1)} = ${F(M.NET_P, 1)}. So GPP = ${F(M.NET_P, 1)} + ${F(M.RESP, 1)} = ${F(M.GROSS_P, 1)} mg O<sub>2</sub>/L per day.</p>`,
    cam: { target: [ST.pyr + 1.4, 0.0, 0], az: 16, el: 12, dist: 33 }, lit: 'passed', look: {}, scene: 'pyr',
    fig: 'An energy pyramid',
  },
  {
    kicker: '8.2', title: 'Matter cycles', sub: 'carbon, nitrogen, phosphorus and water',
    body: `
      <p class="lede">Energy flows through an ecosystem and is lost, but its atoms stay. Carbon, nitrogen, phosphorus and water move between living things and nonliving reservoirs over and over: <b>biogeochemical cycles</b>.</p>
      <p><b>Carbon</b> is in every carbohydrate, lipid, protein and nucleic acid. Photosynthesis takes CO<sub>2</sub> out of the air into sugar (black, in the figure); consumers take it in by eating. Cellular respiration, by producers, consumers and decomposers, returns it as CO<sub>2</sub>. The ocean dissolves CO<sub>2</sub> and releases it (blue). Burning fossil fuels returns, in decades, carbon that was buried for millions of years (red), so atmospheric CO<sub>2</sub> rises.</p>
      <p><b>Nitrogen</b> is in proteins and nucleic acids. The air is 78% N<sub>2</sub>, which most organisms cannot use. <b>Nitrogen fixation</b> by bacteria, some living in the root nodules of legumes, turns N<sub>2</sub> into ammonia (NH<sub>3</sub>, as NH<sub>4</sub><sup>+</sup> in soil). <b>Nitrification</b> by other bacteria turns ammonium into nitrate (NO<sub>3</sub><sup>−</sup>). Plants take up ammonium and nitrate; decomposers return ammonium from dead matter (<b>ammonification</b>); <b>denitrification</b> by bacteria returns N<sub>2</sub> to the air.</p>
      <p><b>Phosphorus</b> is in nucleic acids, ATP and phospholipids. It has no important gas phase: it enters ecosystems as phosphate weathered from rock, passes through food webs, and settles into sediments that become rock again. It is slow, so it often limits growth.</p>
      <p><b>Water</b> evaporates from oceans and lakes and transpires from leaves, condenses and falls as precipitation, and returns as runoff and groundwater.</p>
      <table class="data">
        <tr><th>cycle</th><th>main reservoir</th><th>into living things</th></tr>
        <tr><td>carbon</td><td>atmosphere CO<sub>2</sub>, ocean, rock</td><td>photosynthesis</td></tr>
        <tr><td>nitrogen</td><td>atmosphere N<sub>2</sub></td><td>fixation, then uptake</td></tr>
        <tr><td>phosphorus</td><td>rock and sediment</td><td>uptake of phosphate</td></tr>
        <tr><td>water</td><td>ocean</td><td>uptake by roots</td></tr>
      </table>`,
    cam: { target: [ST.carbon + 0.3, -0.5, 0], az: 6, el: 14, dist: 32 }, lit: 'burn', look: {}, scene: 'carbon',
    fig: 'The carbon cycle',
  },
  {
    kicker: '8.3', title: 'Population growth', sub: 'unlimited resources, exponential growth',
    body: `
      <p class="lede">A population is the individuals of one species living in one area. It grows by births and shrinks by deaths (and by migration, set aside here).</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = B - D`)}</div>
      <p>where <i>N</i> is the population size and <i>B</i> and <i>D</i> are births and deaths per unit of time. With unlimited food and space and no disease, each individual contributes at the species’ highest rate, the <b>maximum per capita growth rate</b> <i>r</i><sub>max</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N`)}</div>
      <p>The growth rate is proportional to the size, so the more there are, the faster they add more: <b>exponential growth</b>, a J-shaped curve. In the figure the red line is the slope of the curve, <i>dN</i>/<i>dt</i>. It steepens as <i>N</i> rises.</p>
      <p><b>The figure.</b> ${X.N0} individuals with <i>r</i><sub>max</sub> = ${X.r} per year. After ${X.tMax} years there are ${k(Math.round(M.expN(X.tMax)))}. Each dot on the right is ten of them.</p>
      <p><b>Example.</b> When this population reaches ${M.EXPO_EX.N}:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = ${M.EXPO_EX.r} \times ${M.EXPO_EX.N} = ${M.EXPO_EX.r * M.EXPO_EX.N}\ \text{individuals per year}`)}</div>
      <p>Exponential growth happens when resources are plentiful: bacteria in fresh broth, a species newly arrived in an empty habitat, a population recovering after a crash. It never lasts.</p>`,
    cam: { target: [ST.expo + 0.3, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'etan', look: {}, scene: 'expo',
    fig: 'Exponential growth',
  },
  {
    kicker: '8.4', title: 'Density limits growth', sub: 'the logistic model and carrying capacity',
    body: `
      <p class="lede">As a population grows, each individual gets less food, space and shelter. Growth slows and stops at the <b>carrying capacity</b> <i>K</i>, the largest population the habitat can sustain.</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N \, \frac{K - N}{K}`)}</div>
      <p>The factor (<i>K</i> − <i>N</i>)/<i>K</i> is the fraction of capacity still unused. Near <i>N</i> = 0 it is close to 1 and growth is nearly exponential; at <i>N</i> = <i>K</i> it is 0; above <i>K</i> it is negative and the population shrinks. The curve is S-shaped: <b>logistic growth</b>.</p>
      <p><b>The figure.</b> The same start as 8.3, ${L.N0} individuals with <i>r</i><sub>max</sub> = ${L.r}, now with <i>K</i> = ${L.K}. The gray curve is exponential growth with the same <i>r</i><sub>max</sub>.</p>
      <table class="data">
        <tr><th><i>N</i></th>${M.LOGI_EX.map(([N]) => `<td>${N}</td>`).join('')}</tr>
        <tr><th><i>dN</i>/<i>dt</i> per year</th>${M.LOGI_EX.map(([, r]) => `<td>${+r.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>Growth is fastest at <i>N</i> = <i>K</i>/2 = ${L.K / 2}: ${L.r} × ${L.K / 2} × ½ = ${M.MAX_RATE} per year.</p>
      <p><b>Density-dependent factors</b> grow stronger as the population gets denser: competition for food and nesting sites, predation, disease and parasites spreading from host to host, and the build-up of waste. They are what hold a population near <i>K</i>. <b>Density-independent factors</b> strike regardless of density: a freeze, a drought, a fire, a flood.</p>`,
    cam: { target: [ST.logi + 0.6, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'lcurve', look: {}, scene: 'logi',
    fig: 'Logistic growth',
  },
  {
    kicker: '8.5', title: 'Community ecology', sub: 'how species affect one another',
    body: `
      <p class="lede">A community is all the populations living in one area. Its structure is the species it holds, how many there are of each, and how they interact.</p>
      <table class="data">
        <tr><th>interaction</th><th>species 1</th><th>species 2</th><th>example</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ helped, − harmed, 0 unaffected.) In <b>mutualism</b> both gain; in <b>commensalism</b> one gains and the other is unaffected. Predation, herbivory and parasitism all feed one species at the other’s expense.</p>
      <p><b>Competition.</b> Two species that need exactly the same limited resource cannot coexist for long: one excludes the other (<b>competitive exclusion</b>). Species that overlap often divide the resource, feeding at different heights or times, and so coexist (<b>resource partitioning</b>).</p>
      <p><b>Predator and prey.</b> When prey are plentiful, predators eat well and their numbers rise. More predators eat more prey, and the prey fall. With little to eat, the predators fall, and the prey recover. In the figure the prey (black) peak at year ${M.PP.period / 4}; the predators (red) peak ${M.PP.period / 4} years later, a quarter of the ${M.PP.period}-year cycle behind.</p>
      <p>Interactions shape a community more than any one species does: a predator can keep a superior competitor in check and so let more species persist.</p>`,
    cam: { target: [ST.pp + 0.2, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'pred', look: {}, scene: 'pp',
    fig: 'Predator and prey cycles',
  },
  {
    kicker: '8.6', title: 'Biodiversity', sub: 'why many species make a sturdier ecosystem',
    body: `
      <p class="lede">Ecosystems with more biodiversity are generally more resilient: they withstand and recover from disease, drought or other change better than simple ones.</p>
      <p><b>Measuring diversity.</b> Diversity depends on how many species there are and how evenly the individuals are spread among them. <b>Simpson’s diversity index</b> combines both:</p>
      <div class="eq">${tex(String.raw`\text{SDI} = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <p>where <i>n</i> is the number of individuals of one species and <i>N</i> the total of all species. It runs from 0 (one species) toward 1 (many species in even numbers).</p>
      <p><b>The figure.</b> Two plots, each with 20 plants of the same 4 species.</p>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(Q.even)} = ${F(M.SDI_EVEN)}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(Q.uneven)} = ${F(M.SDI_UNEVEN)}`)}</div>
      <p>A blight kills the red species. Plot A keeps ${pct(M.standing(Q.even, 1))} of its plants; plot B, dominated by that one species, keeps ${pct(M.standing(Q.uneven, 1))}. Genetic diversity within one population works the same way: a field of genetically identical crops can be wiped out by one disease.</p>
      <p><b>Keystone species.</b> Some species have an effect far larger than their numbers. Sea otters eat sea urchins, which graze kelp; where otters were hunted out, urchins multiplied and stripped the kelp forests, and the many species living in the kelp went with them. When a <b>keystone species</b> is removed, the ecosystem often collapses.</p>
      <p>Producers, at the base of every food web, and abiotic factors such as water, nutrients and temperature also set how much diversity an ecosystem can hold.</p>`,
    cam: { target: [ST.div, 0.1, 0], az: 0, el: 34, dist: 26 }, lit: 'blight', look: {}, scene: 'div',
    fig: 'Diversity and a blight',
  },
  {
    kicker: '8.7', title: 'Disruptions to ecosystems', sub: 'invaders, human change and natural events',
    body: `
      <p class="lede">An ecosystem shaped over long times can change quickly when something new arrives or conditions shift.</p>
      <p><b>Invasive species.</b> A species carried to a new place may find resources and no predators, parasites or competitors that keep it in check at home. It grows exponentially and takes over a niche. Zebra mussels, native to the region of the Black and Caspian Seas, reached the Great Lakes in ships’ ballast water in the 1980s. They filter phytoplankton from the water, leaving less for zooplankton and native mussels, and they settle on native mussels’ shells and smother them.</p>
      <p><b>The figure</b> shows a model lake web: as the red invader grows, the phytoplankton shrink, the native mussels almost vanish, and the loss climbs the web to the fish.</p>
      <p><b>Human activity</b> changes environments faster than many populations can adapt: habitat destroyed or broken into fragments, overharvesting, pollution and climate change.</p>
      <p><b>Eutrophication.</b> Fertilizer and sewage add nitrogen and phosphorus to lakes and coasts. Algae bloom, then die; decomposers breaking them down use up the dissolved oxygen; fish and other animals suffocate. The result is a hypoxic “dead zone.”</p>
      <p><b>Biomagnification.</b> A persistent toxin such as DDT or methylmercury is stored in fat rather than excreted. Each consumer eats many prey and keeps their toxin, so its concentration rises at each trophic level and is highest in top predators. DDT thinned the eggshells of eagles and pelicans.</p>
      <p><b>Natural events</b> disrupt too: volcanic eruptions, El Niño, floods and fires, and, over geological time, moving continents and asteroid impacts that caused mass extinctions. After each, surviving lineages diversified into the emptied niches.</p>`,
    cam: { target: [ST.web + 0.5, -0.6, 0], az: -8, el: 6, dist: 27 }, lit: 'zebra', look: {}, scene: 'web',
    fig: 'An invader in a food web',
  },
];

const n0 = s => M.invasion(s.c);
const node = key => M.NODES.find(n => n.key === key);
const rel = (key, s) => pct(M.size(node(key), n0(s)));
export const PLATES = {
  chamber: { text: 'A choice chamber: a tray with moist filter paper on one side and dry on the other. The bugs can cross freely.', facts: () => [['bugs', `${M.CHAMBER.n}`]] },
  moist: { text: 'The moist half. Pill bugs (isopods) breathe with gills that must stay damp, so moist places help them survive.', facts: s => [['bugs here now', `${M.onMoist(s.c)}`]] },
  bugs: { text: 'Each bug walks at random. On moist paper it slows and turns more; on dry paper it speeds up. Lingering where it is moist, it spends most of its time there: a kinesis, not a taxis.', facts: s => [['moist side', `${M.onMoist(s.c)}`], ['dry side', `${M.CHAMBER.n - M.onMoist(s.c)}`], ['time on moist, each bug', pct(M.MOIST_FRACTION)]] },
  mcurve: { text: 'Basal metabolic rate per kilogram for mammals, against body mass on a log scale. Small mammals burn fuel much faster per kilogram.', facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ['per kg', `${F(M.perKg(m))} W/kg`]]; } },
  body: { text: 'The body grows with its mass, and its total heat output grows too, but more slowly than its mass.', facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ['whole body', `${+M.bmr(m).toPrecision(2)} W`]]; } },
  mheat: { text: 'Heat lost from each kilogram. A small body has more surface per kilogram, so it loses heat faster and must make it faster.', facts: s => [['per kg', `${F(M.perKg(10 ** M.metaLog(s.c)))} W/kg`]] },
  ...Object.fromEntries(M.LEVELS.map((v, i) => [v.key, { text: `${v.name} (${v.eg}). ${i ? `They receive about ${pct(M.EFF)} of the energy stored by the level below.` : 'They capture light energy and store it in organic molecules.'}`, facts: () => [['energy stored', `${k(E(i))} kcal/m²/yr`], ['share of producers’', `${+(E(i) / E(0) * 100).toPrecision(2)}%`]] }])),
  sun: { text: 'Sunlight. Producers capture only a small part of the light that reaches them; that captured part is the base of the pyramid.', facts: () => [] },
  heat: { text: 'About 90% of each level’s energy never reaches the next: it is used in respiration and lost as heat, or ends up in uneaten or undigested matter for decomposers.', facts: () => [['lost per step', pct(1 - M.EFF)]] },
  passed: { text: 'About 10% of each level’s energy becomes biomass in the level above.', facts: () => [['passed per step', pct(M.EFF)]] },
  atm: { text: 'Carbon dioxide in the air. Photosynthesis removes it; respiration and combustion return it.', facts: () => [] },
  soil: { text: 'Dead leaves, wood, bodies and waste. Decomposers respire their carbon back to the air as CO₂.', facts: () => [] },
  ocean: { text: 'The ocean dissolves CO₂ from the air and releases it; it holds far more carbon than the atmosphere.', facts: () => [] },
  fossil: { text: 'Coal, oil and gas: the remains of organisms buried for millions of years. Burning them adds CO₂ to the air faster than the cycle removes it.', facts: () => [] },
  plants: { text: 'Producers fix CO₂ into sugar by photosynthesis and release some again by their own cellular respiration.', facts: () => [] },
  animals: { text: 'Consumers take in carbon in their food, respire some away as CO₂, and leave the rest in waste and, finally, their bodies.', facts: () => [] },
  photo: { text: 'Carbon into living things: photosynthesis from the air, and feeding from producer to consumer.', facts: () => [] },
  resp: { text: 'Cellular respiration by producers, consumers and decomposers returns carbon to the air as CO₂. Dead matter carries carbon to the soil.', facts: () => [] },
  exchange: { text: 'CO₂ dissolves into seawater where the air has more, and comes out where the water has more.', facts: () => [] },
  burn: { text: 'Combustion of fossil fuels: carbon stored for millions of years returned to the air in decades.', facts: () => [] },
  ecurve: { text: `Exponential growth from ${X.N0} individuals at r_max = ${X.r} per year: N = ${X.N0}e^(${X.r}t).`, facts: s => { const t = M.expT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.expN(t))}`]]; } },
  etan: { text: 'The slope of the curve, dN/dt = r_max N. It grows in proportion to N.', facts: s => { const N = M.expN(M.expT(s.c)); return [['N', `${Math.round(N)}`], ['dN/dt', `${Math.round(X.r * N)} per yr`]]; } },
  epop: { text: 'The population itself. Each dot is ten individuals.', facts: s => [['N', `${Math.round(M.expN(M.expT(s.c)))}`]] },
  lexp: { text: 'Exponential growth with the same r_max, for comparison. The two agree only while N is far below K.', facts: () => [] },
  lK: { text: `The carrying capacity, K = ${L.K}: the largest population the habitat can sustain.`, facts: () => [['K', `${L.K}`], ['K/2', `${L.K / 2}`]] },
  lcurve: { text: 'Logistic growth: nearly exponential at first, fastest at K/2, leveling off at K.', facts: s => { const t = M.logT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.logN(t))}`]]; } },
  ltan: { text: 'The growth rate dN/dt = r_max N (K − N)/K: small at first, largest at K/2, zero at K.', facts: s => { const N = M.logN(M.logT(s.c)); return [['N', `${Math.round(N)}`], ['(K − N)/K', F((L.K - N) / L.K)], ['dN/dt', `${F(M.logRate(N), 1)} per yr`]]; } },
  lpop: { text: 'The population. Each dot is ten individuals.', facts: s => [['N', `${Math.round(M.logN(M.logT(s.c)))}`]] },
  prey: { text: 'The prey. They increase when predators are scarce and crash when predators are many.', facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['prey', `${Math.round(M.prey(t))}`]]; } },
  pred: { text: 'The predators. Their numbers follow the prey’s, a quarter of a cycle later.', facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['predators', `${Math.round(M.pred(t))}`]]; } },
  quadA: { text: `Plot A: ${Q.even.join(', ')} plants of four species. Even numbers give a high Simpson’s index.`, facts: s => [['Simpson’s index', F(M.SDI_EVEN)], ['plants standing', pct(M.standing(Q.even, M.blight(s.c)))]] },
  quadB: { text: `Plot B: ${Q.uneven.join(', ')}. Same four species, but one dominates, so the index is low.`, facts: s => [['Simpson’s index', F(M.SDI_UNEVEN)], ['plants standing', pct(M.standing(Q.uneven, M.blight(s.c)))]] },
  blight: { text: `The red species, struck by a disease that kills only it. Where it is one of four even species little is lost; where it dominates, most of the plot is.`, facts: s => [['wilted', pct(M.blight(s.c))]] },
  ...Object.fromEntries(M.NODES.map(n => [n.key, { text: {
    phyto: 'Phytoplankton: the producers of the lake. Zebra mussels filter them out of the water.',
    zoo: 'Zooplankton graze phytoplankton; with less to eat, there are fewer of them.',
    native: 'Native mussels also filter phytoplankton. They lose their food to the invader, and are smothered when zebra mussels settle on their shells.',
    zebra: 'Zebra mussels: introduced, with no predators, parasites or competitors to hold them back, they grow exponentially.',
    smallfish: 'Small fish eat zooplankton, so the loss reaches them one level up.',
    bigfish: 'Walleye, a top predator, eat small fish: the loss reaches them last and least.',
  }[n.key], facts: s => n.key === 'zebra' ? [['abundance (of its peak)', pct(n0(s))]] : [['size vs before the invasion', rel(n.key, s)]] }])),
  links: { text: 'Each link points from the eaten to the eater, the way energy flows.', facts: () => [] },
};
