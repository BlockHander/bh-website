// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const [A, B, C] = M.PLOTS.list, [NEAR, FAR] = M.ISLANDS, I = M.ISL, T = M.TOL, S = M.SEL, SEA = M.SEA, CK = M.CATSKILL;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.filter(n => n).forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };
const letters = ks => ks.map(j => 'ABCDE'[j]).join(', ');
const kept = [0, 1, 2, 3, 4].filter(j => M.shareAfter(j) > 0), lost = [0, 1, 2, 3, 4].filter(j => !M.shareAfter(j));

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'The living world: biodiversity', sub: 'variety, its value, and how it changes',
    body: `
      <p class="lede">Biodiversity is the variety of life: of genes within a population, of species within a community, and of habitats across a landscape.</p>
      <p>The figure is a model of how species accumulate on islands. New species arrive from the mainland (blue) and others die out (red). On a large island near the mainland the two balance at ${NEAR.S} species; on a small, distant one, at only ${FAR.S}.</p>
      <p>The chapter starts with how biodiversity is measured and why it makes ecosystems resilient, and what ecosystems give people for free. It then asks what limits where each species can live: islands, tolerance of conditions, and natural disruptions from storms to ice ages. It ends with how populations adapt by natural selection, and how communities rebuild after a disturbance, by succession.</p>`,
    cam: { target: [ST.island + 0.4, 1.4, 0], az: 0, el: 30, dist: 34 }, lit: 'nearIsl', look: {}, scene: 'island',
    fig: 'Species on islands',
  },
  {
    kicker: '2.1', title: 'Introduction to biodiversity', sub: 'genetic, species and habitat diversity',
    body: `
      <p class="lede">Biodiversity is found at three levels: <b>genetic diversity</b> within a population, <b>species diversity</b> within a community, and <b>habitat diversity</b> within an ecosystem or landscape.</p>
      <p><b>Species richness</b> is the number of different species. <b>Species evenness</b> is how evenly the individuals are spread among them, their relative abundance. A community can be rich but uneven.</p>
      <p><b>The figure.</b> Students count three plots of 20 plants, one plant at a time. A and B have the same richness, ${M.richness(A.counts)} species, but A’s are even (${A.counts.join(', ')}) and B is dominated by one (${B.counts.join(', ')}). C is even but holds only ${M.richness(C.counts)}. Simpson’s diversity index combines richness and evenness:</p>
      <div class="eq">${tex(String.raw`D = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(A.counts)} = ${F(M.simpson(A.counts))}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(B.counts)} = ${F(M.simpson(B.counts))}`)}</div>
      <p>C, even but with half the species, scores ${F(M.simpson(C.counts))}. Here <i>n</i> is the count of one species and <i>N</i> the count of all. The index is the chance that two plants picked at random are different species.</p>
      <p><b>Why it matters.</b> Ecosystems with more species are more likely to recover from a disruption: if one species is lost, others can fill its role. When habitat is lost, <b>specialist</b> species, which need narrow conditions or one food, disappear first, followed by <b>generalists</b>. Species that need large territories, such as wolves and big cats, also decline.</p>`,
    cam: { target: [ST.plots, 0.6, 0.2], az: 0, el: 34, dist: 38 }, lit: 'tally', look: {}, scene: 'plots',
    fig: 'Counting three plots',
  },
  {
    kicker: '2.1', title: 'Genetic diversity and bottlenecks', sub: 'why a small population is fragile',
    body: `
      <p class="lede">The more genetically diverse a population is, the better it can respond to environmental stressors such as a new disease, drought or rising temperatures: some individuals are likely to carry alleles that help them survive.</p>
      <p>A <b>population bottleneck</b> is a sharp drop in a population’s size, from a disaster, disease, or overhunting. The few survivors carry only some of the population’s alleles, and the alleles they lack are lost even if the population recovers.</p>
      <p><b>The figure.</b> ${M.BOT_N} individuals carry ${M.ALLELES_BEFORE} alleles of one gene, A to E (one shape each), in numbers ${M.BOT.counts.join(', ')}. A disaster kills all but ${M.SURV.length}, at random. The survivors carry alleles ${letters(kept)}. They breed back to ${M.BOT_N}, but every one of those inherits ${letters(kept)}: alleles ${letters(lost)} are gone, though ${letters(lost)} made up ${pct((M.BOT.counts[lost[0]] + M.BOT.counts[lost[1]]) / M.BOT_N)} of the original population.</p>
      <p><b>A real case.</b> Northern elephant seals were hunted to perhaps ${M.SEALS.low} animals by the ${M.SEALS.lowYear}. Protected, they now number more than ${k(Math.floor(M.SEALS.now / 1e5) * 1e5)}, but they have very little genetic variation, so a single new disease could threaten them all.</p>
      <p>Small populations also lose alleles by chance from one generation to the next, and inbreeding makes harmful recessive traits more common. Conservation tries to keep populations large and connected.</p>`,
    cam: { target: [ST.bottle, 0.2, 0.3], az: 0, el: 40, dist: 30 }, lit: 'lost', look: {}, scene: 'bottle',
    fig: 'A population bottleneck',
  },
  {
    kicker: '2.2', title: 'Ecosystem services', sub: 'what ecosystems do for people',
    body: `
      <p class="lede">Ecosystems provide benefits to people, called <b>ecosystem services</b>. They fall into four categories.</p>
      <table class="data">
        <tr><th>service</th><th>what it is</th><th>examples</th></tr>
        <tr><td>provisioning</td><td>goods taken directly from ecosystems</td><td>food, fresh water, timber, fiber, medicines</td></tr>
        <tr><td>regulating</td><td>benefits from the regulation of natural processes</td><td>climate regulation by carbon storage, flood control, water and air purification</td></tr>
        <tr><td>cultural</td><td>non-material benefits</td><td>recreation, tourism, spiritual value, scientific study</td></tr>
        <tr><td>supporting</td><td>processes every other service depends on</td><td>nutrient cycling, soil formation, primary production, habitat</td></tr>
      </table>
      <p>Pollination of crops by bees is a service too; some lists class it as regulating, others as supporting.</p>
      <p><b>The figure.</b> Rain falls on two slopes. On the forested one, leaves, litter and roots slow the water, and most of it soaks into the soil (blue), recharging groundwater and releasing it slowly and filtered. In this model only ${pct(M.RAIN.runoff.forest)} runs off. On the cleared slope ${pct(M.RAIN.runoff.cleared)} runs off, fast, carrying soil (red) into the stream: floods, muddy water, lost topsoil. The forest’s flood control and water purification are regulating services.</p>
      <p><b>Services have economic value.</b> New York City gets its drinking water from the Catskill Mountains. In the 1990s, rather than build a filtration plant estimated at $${CK.plant[0]}–${CK.plant[1]} billion, the city spent about $${CK.protect} billion protecting the watershed, letting the forests and soils clean the water.</p>
      <p>Human activities, such as clearcutting, draining wetlands and overfishing, disrupt ecosystem services, with both ecological and economic consequences.</p>`,
    cam: { target: [ST.services + 0.4, 1.4, 0], az: 24, el: 22, dist: 36 }, lit: 'infil', look: {}, scene: 'services',
    fig: 'Rain on two slopes',
  },
  {
    kicker: '2.3', title: 'Island biogeography', sub: 'size, distance, and the species an island holds',
    body: `
      <p class="lede"><b>Island biogeography</b> studies the ecological relationships and distribution of organisms on islands, and how their communities are structured. Every species on an island arrived from somewhere else at some time, or evolved from one that did.</p>
      <p><b>The equilibrium model.</b> Species reach an island from a mainland pool, here ${I.P} species. The fewer the island already has, the more of the arrivals are new, so the <b>immigration rate</b> falls as species accumulate. The more it has, the more there are to die out, so the <b>extinction rate</b> rises. Where the two lines cross, arrivals balance losses and the number of species holds steady, though which species are present keeps changing.</p>
      <ul>
        <li><b>Distance:</b> a near island receives more arrivals. Here immigration starts at ${I.a.near} new species per century near and ${I.a.far} far.</li>
        <li><b>Size:</b> a large island has more habitats and larger populations, which are less likely to die out. Here each species’ extinction rate is ${I.b.large} per century on the large island and ${I.b.small} on the small one.</li>
      </ul>
      <p>The large near island settles at ${NEAR.S} species; the small far one at ${FAR.S}. The other pairings give ${M.eqS(I.a.near, I.b.small)} each.</p>
      <p><b>Species and area.</b> In most cases, the larger the island, the more species it has. Ten times the area typically holds about ${Math.round(M.areaFactor(10))} times the species.</p>
      <p><b>Evolution on islands.</b> With few competitors and limited food and territory, island species often evolve into <b>specialists</b>, and one colonist can radiate into many species (<b>adaptive radiation</b>), as Darwin’s finches did in the Galápagos. These specialists are vulnerable when <b>invasive species</b>, typically generalists, are introduced and outcompete them.</p>
      <p>The model also applies to <b>habitat islands</b>: a forest fragment surrounded by farmland, a lake, a mountaintop, a national park.</p>`,
    cam: { target: [ST.island + 0.4, 1.8, -0.6], az: 0, el: 22, dist: 36 }, lit: 'immig', look: {}, scene: 'island',
    fig: 'The equilibrium model',
  },
  {
    kicker: '2.4', title: 'Ecological tolerance', sub: 'the range of conditions a species can endure',
    body: `
      <p class="lede"><b>Ecological tolerance</b> is the range of conditions, such as temperature, salinity, flow rate and sunlight, that an organism can endure before injury or death results.</p>
      <p>Tolerance applies both to individuals and to species. Within the <b>optimal range</b>, organisms grow and reproduce best, and the population is largest. In the <b>zones of physiological stress</b> on either side, they survive but grow and reproduce less, and are fewer. Beyond the limits, in the <b>zones of intolerance</b>, they die.</p>
      <p><b>The figure.</b> A hypothetical stream fish. Its optimal range is ${T.s1}–${T.s2} °C; it is stressed from ${T.lo} to ${T.s1} °C and from ${T.s2} to ${T.hi} °C, and cannot survive below ${T.lo} °C or above ${T.hi} °C. The fish in the stream below the graph crowd where the water suits them best.</p>
      <p>Organisms outside their optimal range may respond by moving, by changing their behavior, or, over generations, by adapting. A species’ tolerance limits explain much of where it lives: corals, for example, live only where the water is warm, clear and salty enough, and they <b>bleach</b>, expelling the algae that feed them, when the water stays even about 1 °C warmer than usual.</p>
      <p>The factor in shortest supply relative to the organism’s needs often sets the limit (a <b>limiting factor</b>): phosphorus in many lakes, water in a desert.</p>`,
    cam: { target: [ST.tol, 0.4, 0], az: 0, el: 12, dist: 31 }, lit: 'probe', look: {}, scene: 'tol',
    fig: 'A tolerance curve',
  },
  {
    kicker: '2.5', title: 'Natural disruptions to ecosystems', sub: 'periodic, episodic and random, over days to ages',
    body: `
      <p class="lede">Natural disruptions can change an ecosystem as much as, or more than, many human-made ones. The 1980 eruption of Mount St. Helens flattened about 600 km² of forest in minutes.</p>
      <p>Earth system processes operate on many time scales, and they can be:</p>
      <ul>
        <li><b>periodic</b>, recurring at regular intervals: tides, the seasons, the cycles of ice ages;</li>
        <li><b>episodic</b>, recurring irregularly: droughts, El Niño every few years, floods;</li>
        <li><b>random</b>, with no pattern: volcanic eruptions, earthquakes, a meteorite impact.</li>
      </ul>
      <p><b>Climate over geological time.</b> Earth’s climate has changed for many reasons: variations in its orbit, volcanic activity, the movement of continents. For the last several hundred thousand years, ice ages have come and gone roughly every ${k(SEA.cycle)} years.</p>
      <p><b>The figure.</b> As ice sheets grow on land, the water they hold comes out of the ocean, and sea level falls. At the peak of the last ice age, about ${k(SEA.lgm)} years ago, it was about ${-SEA.low} m lower than today. The floor of the Bering Strait between Asia and Alaska lies only about ${-SEA.sill} m down, so it became dry land, a bridge about 1,000 km wide. Animals and people crossed it into North America; as the ice melted, the sea rose and flooded it again.</p>
      <p>Major environmental upheavals change habitats over large areas, and wildlife responds by migrating, for the short term (seasonal migrations) and the long term (ranges shifting as climate changes).</p>`,
    cam: { target: [ST.sea - 2.2, -0.8, 0], az: 0, el: 20, dist: 42 }, lit: 'animals', look: {}, scene: 'sea',
    fig: 'The Bering land bridge',
  },
  {
    kicker: '2.6', title: 'Adaptations', sub: 'how populations respond to a changing environment',
    body: `
      <p class="lede">Natural selection acts on heritable traits, causing populations to adapt to their environment over generations through incremental changes at the genetic level.</p>
      <p>Individuals do not adapt; populations do. Individuals vary, partly because they carry different alleles. Those whose traits suit the current environment survive and reproduce more, and pass those alleles on, so the next generation has more of them.</p>
      <p><b>The figure.</b> Hypothetical finches, after Peter and Rosemary Grant’s studies on Daphne Major in the Galápagos, where a drought in 1977 left mostly large, hard seeds and the survivors had deeper beaks. Here ${S.N} birds have beak depths averaging ${F(S.mu0, 1)} mm. Each generation the shallowest ${pct(1 - M.SURVIVE)} cannot crack the seeds and starve (red). The survivors average ${F(M.S_DIFF)} mm deeper. Because the trait is only partly heritable, their offspring (blue) average ${F(M.RESP)} mm deeper than their parents’ generation:</p>
      <table class="data">
        <tr><th>generation</th>${[0, 1, 2, 3, 4].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>mean beak depth (mm)</th>${[0, 1, 2, 3, 4].map(g => `<td>${F(M.meanAt(g))}</td>`).join('')}</tr>
      </table>
      <p>Environmental change, sudden or gradual, can threaten a species’ survival. Individuals must change their behavior, move, or die. A population adapts only if heritable variation exists and the change is slow enough relative to its generation time. That is why bacteria and insects, with short generations and huge populations, quickly evolve resistance to antibiotics and pesticides, while large, slow-breeding species often cannot keep up with rapid change.</p>`,
    cam: { target: [ST.select + 0.6, -0.4, 0], az: 0, el: 6, dist: 29 }, lit: 'starve', look: {}, scene: 'select',
    fig: 'Selection on beak depth',
  },
  {
    kicker: '2.7', title: 'Ecological succession', sub: 'primary succession, from bare rock',
    body: `
      <p class="lede"><b>Ecological succession</b> is the change, over time, in the species that make up a community. There are two main types: primary and secondary.</p>
      <p><b>Primary succession</b> happens where there was no soil and no previous community: rock left bare by a retreating glacier, a cooled lava flow, a new volcanic island. It takes centuries or longer.</p>
      <p><b>The figure.</b> <b>Pioneer species</b>, lichens and mosses (red), colonize the bare rock first. They tolerate harsh, dry, nutrient-poor conditions, and they begin to make soil: acids from lichens weather the rock, and their dead remains add organic matter. As soil deepens, grasses and herbs move in, then shrubs, then sun-loving trees, and finally shade-tolerant trees, whose seedlings can grow in the shade of the trees above them. Each stage changes conditions in a way that lets the next take over.</p>
      <p>Over succession, <b>total biomass</b> rises as plants get larger. <b>Species richness</b> (blue) tends to peak in the middle stages, where species of several stages overlap. <b>Net primary productivity</b> is high in young, fast-growing communities and lower in mature ones, where respiration uses up much of what photosynthesis makes.</p>
      <p>Pioneer members of early successional species often move into unoccupied habitat and, over time, adapt to its particular conditions, which can lead to new species, as on newly formed islands.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 0, el: 16, dist: 38 }, lit: 'pioneers', look: { sec: 0 }, scene: 'succ',
    fig: 'Primary succession',
  },
  {
    kicker: '2.7', title: 'Secondary succession, keystone and indicator species', sub: 'regrowth where soil remains',
    body: `
      <p class="lede"><b>Secondary succession</b> happens where a disturbance removed the community but left the soil: after a fire, a flood, a hurricane, logging, or a farm field abandoned.</p>
      <p><b>The figure.</b> A fire (red stumps) kills the plants, but the soil (beige) remains, with its seeds, roots and nutrients. There is no lichen stage: grasses and fast-growing herbs return within a year, then shrubs, then trees. Secondary succession is much faster than primary, decades to about ${M.SUCC.secondaryYears} years to a mature forest, rather than centuries or more.</p>
      <p>A disturbance resets succession, and a landscape of patches at different stages holds more habitats, and more species, than one uniform mature forest.</p>
      <p><b>Keystone species</b> are species whose activities have a large role in determining community structure, out of proportion to their numbers. Sea otters eat sea urchins; where otters were hunted out, urchins grazed the kelp forests away, and the many species sheltering in the kelp went too. Beavers, whose dams turn streams into ponds and wetlands, are another example. Removing a keystone species can change an ecosystem drastically.</p>
      <p><b>Indicator species</b> are plants or animals whose presence, abundance, scarcity or chemical composition shows something about the quality of their environment. Lichens are sensitive to sulfur dioxide, so their absence suggests polluted air. Mayfly and stonefly larvae need clean, well-oxygenated water, so finding them in a stream indicates good water quality.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 14, el: 16, dist: 38 }, lit: 'soil', look: { sec: 1 }, scene: 'succ',
    fig: 'Secondary succession',
  },
];

const tal = (L, s) => M.tally(L.counts, M.counted(s.c));
const plotPlate = L => ({ text: `${L.name}: ${L.counts.filter(n => n).join(', ')} plants of ${M.richness(L.counts)} species. ${L.counts[0] === 17 ? 'Rich but uneven: one species dominates.' : M.richness(L.counts) === 2 ? 'Even, but only two species.' : 'Rich and even.'}`,
  facts: s => [['richness', `${M.richness(L.counts)}`], ['Simpson’s index', F(M.simpson(L.counts))], ['counted so far', `${M.counted(s.c)} of 20`], ['tally', tal(L, s).slice(0, M.richness(L.counts)).join(' · ')]] });
const isl = (Ii, s) => [['species now', `${M.onIsland(Ii, s.c)}`], ['equilibrium', `${Ii.S}`], ['turnover', `${M.turnover(Ii)} species per century`]];
const sec = () => [['primary, to forest', `~${k(M.SUCC.primaryYears)} years or more`], ['secondary, to forest', `~${M.SUCC.secondaryYears} years`]];
const sc = () => M.SUCC.now || 0, tNow = s => M.succT(s.c, sc());   // the scene's own setting: primary or secondary
export const PLATES = {
  sea: { text: 'Open water: the barrier every colonist has to cross, by flying, swimming, drifting or being carried.', facts: () => [] },
  mainland: { text: `The mainland: the source of colonists, ${I.P} species in this model.`, facts: () => [['species pool', `${I.P}`]] },
  immig: { text: 'Immigration: new species arriving. The rate falls as the island fills, since more arrivals are already present, and it is higher for an island near the mainland.', facts: () => [['near, empty island', `${I.a.near} per century`], ['far, empty island', `${I.a.far} per century`]] },
  extinct: { text: 'Extinction: species dying out on the island. The rate rises with the number of species present, and is higher on a small island, whose populations are smaller.', facts: () => [['per species, large', `${I.b.large} per century`], ['per species, small', `${I.b.small} per century`]] },
  equil: { text: 'Where immigration equals extinction, the number of species holds steady while the species themselves keep turning over.', facts: () => M.ISLANDS.map(Ii => [Ii.name.toLowerCase(), `${Ii.S} species`]) },
  nearIsl: { text: 'Near and large: many arrivals and few extinctions, so it holds many species.', facts: s => isl(NEAR, s) },
  farIsl: { text: 'Far and small: few arrivals and frequent extinctions, so it holds few species.', facts: s => isl(FAR, s) },
  counter: { text: 'A student records each plant in turn. Counting every individual gives both richness and evenness.', facts: s => [['plants counted', `${M.counted(s.c)} of 20`]] },
  tally: { text: 'The tally: one column per species. Columns of equal height mean an even community; one tall column means it is dominated.', facts: s => M.PLOTS.list.map(L => [L.name, tal(L, s).join(' · ')]) },
  plotA: plotPlate(A), plotB: plotPlate(B), plotC: plotPlate(C),
  trays: { text: 'The same population before the disaster (left) and after it recovers (right). The narrow neck is the bottleneck.', facts: () => [] },
  pop: { text: `The population before: ${M.BOT_N} individuals, ${M.ALLELES_BEFORE} alleles of one gene, shown as shapes.`, facts: () => M.BOT.counts.map((n, j) => [`allele ${'ABCDE'[j]}`, `${n}`]) },
  lost: { text: `A disaster kills all but ${M.SURV.length}. Which survive is a matter of chance, not of which alleles are best.`, facts: s => [['alive', `${M.botAlive(s.c)}`]] },
  young: { text: `The population regrows to ${M.BOT_N}, but each new individual inherits a survivor’s allele: ${letters(lost)} are gone for good.`, facts: () => [['alleles before', `${M.ALLELES_BEFORE}`], ['alleles after', `${M.ALLELES_AFTER}`], ...kept.map(j => [`allele ${'ABCDE'[j]}`, pct(M.shareAfter(j))])] },
  forest: { text: 'Leaves break the fall of rain, litter covers the soil, and roots open channels into it, so most of the water soaks in.', facts: () => [['runoff', pct(M.RAIN.runoff.forest)]] },
  cleared: { text: 'With the trees cut, rain strikes bare soil, seals its surface, and runs downhill, taking soil with it.', facts: () => [['runoff', pct(M.RAIN.runoff.cleared)]] },
  stream: { text: 'The stream receives the runoff: after clearing, it floods faster and runs muddy.', facts: () => [] },
  infil: { text: 'Water soaking into the soil is filtered and released slowly to streams and wells: flood control and water purification, regulating services.', facts: () => [['soaking in, forest', pct(1 - M.RAIN.runoff.forest)], ['soaking in, cleared', pct(1 - M.RAIN.runoff.cleared)]] },
  runoff: { text: 'Runoff over bare ground erodes topsoil (red) and carries it into streams.', facts: () => [['runoff, forest', pct(M.RAIN.runoff.forest)], ['runoff, cleared', pct(M.RAIN.runoff.cleared)]] },
  optimal: { text: 'The optimal range: conditions in which the fish grows and reproduces best.', facts: () => [['range', `${T.s1}–${T.s2} °C`]] },
  stress: { text: 'Zones of physiological stress: the fish survives, but grows and reproduces less, so there are fewer.', facts: () => [['cold side', `${T.lo}–${T.s1} °C`], ['warm side', `${T.s2}–${T.hi} °C`]] },
  intol: { text: 'Zones of intolerance: beyond the tolerance limits the fish dies.', facts: () => [['below', `${T.lo} °C`], ['above', `${T.hi} °C`]] },
  tcurve: { text: 'Relative abundance against temperature: a plateau over the optimal range, falling through the stress zones to zero at the limits.', facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['relative abundance', pct(M.perf(t))]]; } },
  probe: { text: 'The temperature being read, swept from cold to warm and back.', facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['zone', M.zone(t)]]; } },
  fish: { text: `${T.fish} fish of one species. Most sit in the optimal range; fewer in the stress zones; none beyond the limits.`, facts: () => [['in the optimal range', `${M.FISH_T.filter(t => t >= T.s1 && t <= T.s2).length}`], ['in the stress zones', `${M.FISH_T.filter(t => t < T.s1 || t > T.s2).length}`]] },
  land: { text: `Asia and Alaska, cut in section. The Bering Strait’s floor is only about ${-SEA.sill} m below today’s sea level.`, facts: () => [['strait floor', `−${-SEA.sill} m`]] },
  ocean: { text: 'The ocean: water evaporated from it and fallen as snow on land is stored in ice sheets, so sea level falls.', facts: s => [['sea level', `${F(M.seaLevel(s.c), 0)} m`]] },
  ice: { text: 'Ice sheets on land grow through a glacial period and melt in the warm interglacial that follows.', facts: s => [['share of glacial ice', pct(M.iceShare(s.c))]] },
  animals: { text: 'Animals crossing while the land bridge is dry: a long-term migration made possible by a natural change.', facts: s => [['sea level', `${F(M.seaLevel(s.c), 0)} m`], ['bridge', M.bridgeOpen(s.c) ? 'dry' : 'flooded']] },
  gen: { text: `This generation’s beak depths, ${S.N} birds in bins of ${S.bin} mm.`, facts: s => [['generation', `${M.selStage(s.c).g}`], ['mean', `${F(M.meanAt(M.selStage(s.c).g))} mm`]] },
  starve: { text: 'Selection: in the drought only hard seeds remain, and birds with the shallowest beaks cannot crack them.', facts: () => [['survive', pct(M.SURVIVE)], ['survivors’ mean, above the whole', `${F(M.S_DIFF)} mm`]] },
  kids: { text: 'The offspring of the survivors. Beak depth is partly heritable, so they shift only part of the way toward the survivors’ mean.', facts: () => [['heritability', `${S.h2}`], ['shift per generation', `${F(M.RESP)} mm`]] },
  beak: { text: 'A finch’s beak, as deep as this generation’s average.', facts: s => [['generation', `${M.selStage(s.c).g}`]] },
  rock: { text: 'Bare rock: no soil, no seeds. Where primary succession begins.', facts: () => [] },
  soil: { text: 'Soil builds from weathered rock and the remains of each stage. After a fire or flood it remains, so secondary succession starts with soil.', facts: s => [['depth now', `${pct(M.soilDepth(tNow(s), sc()) / M.SUCC.soil)} of mature`]] },
  ...Object.fromEntries(M.GROUPS.map(G => [G.key, { text: {
    pioneers: 'Pioneer species: lichens and mosses that colonize bare rock, weather it, and start the soil.',
    grasses: 'Grasses and herbs: fast-growing, sun-loving plants that need some soil.',
    shrubs: 'Shrubs: woody plants that shade out the grasses.',
    pines: 'Sun-loving trees such as pines: they grow fast in full sun, but their own seedlings cannot grow in their shade.',
    hardwoods: 'Shade-tolerant trees such as oaks, maples and beeches: their seedlings grow beneath the canopy, so they persist as a mature forest.',
  }[G.key], facts: s => [['abundance', pct(M.groupOn(G, tNow(s), sc()))]] }])),
  burn: { text: 'A fire: it kills the plants, but leaves the soil, seeds and roots, so the community regrows by secondary succession.', facts: () => sec() },
  curves: { text: 'Total biomass (black) rises through succession. Species richness (blue) peaks where several stages overlap.', facts: s => [['stage', M.stageName(tNow(s), sc())], ['biomass', pct(M.biomass(tNow(s), sc()))]] },
};
