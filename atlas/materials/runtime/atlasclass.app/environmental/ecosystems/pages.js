// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 10,000
const pct = x => `${Math.round(x * 100)}%`;
const C = M.CBUDGET, WF = M.WFLUX, H = M.HOPPER;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'The living world: ecosystems', sub: 'how energy flows and matter cycles',
    body: `
      <p class="lede">An ecosystem is every living thing in an area together with the nonliving world it depends on. This chapter follows two things through it: energy, which flows one way, and matter, which goes around.</p>
      <p>The figure is an energy pyramid. Producers capture about ${M.SUN_CAPTURED}% of the sunlight that reaches them, ${k(M.pEnergy(0))} kcal per square meter each year here. Each level above keeps only about ${pct(M.RULE)} of the level below; the rest leaves as heat (red). That is why the top is so small.</p>
      <p>The chapter starts with how species interact and where they live: the biomes on land and in water, set by climate, light and nutrients. It then follows atoms of carbon, nitrogen, phosphorus and water through their cycles between living things, air, water and rock. Last, it follows energy: how much producers capture, how it passes up trophic levels, and how food chains interlock into webs.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.8, 0], az: 24, el: 20, dist: 32 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: 'Energy through an ecosystem',
  },
  {
    kicker: '1.1', title: 'Introduction to ecosystems', sub: 'how species interact, and how competition is reduced',
    body: `
      <p class="lede">An <b>ecosystem</b> is all the organisms in an area together with the nonliving (abiotic) parts they depend on: water, soil, air, sunlight and temperature. The living (biotic) parts are tied to one another by who eats whom and who competes with whom.</p>
      <p>In <b>predation</b> a predator eats another organism, its prey. <b>Symbiosis</b> is a close, long-term interaction between two species; its three types are mutualism, commensalism and parasitism.</p>
      <table class="data">
        <tr><th>interaction</th><th>species 1</th><th>species 2</th><th>example</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ benefits, − is harmed, 0 is unaffected.) A parasite usually feeds on its host without killing it quickly; a predator kills its prey.</p>
      <p><b>Competition</b> happens whenever a resource is limited: food, water, light, nesting sites. It can be between members of one species or between different species, and it harms both sides, since each gets less than it would alone.</p>
      <p><b>Resource partitioning</b> reduces competition: species divide a resource by using it in different ways, places or times.</p>
      <ul>
        <li><b>Temporal:</b> at different times, like hawks hunting by day and owls by night.</li>
        <li><b>Spatial:</b> in different places, like the warblers in the figure.</li>
        <li><b>Morphological:</b> with different body features, like finches whose beaks fit seeds of different sizes.</li>
      </ul>
      <p><b>The figure.</b> Several warbler species eat insects in the same spruce forests. In the 1950s Robert MacArthur watched where each one fed. The Cape May warbler (red) fed mostly near the top and the outer tips. The bay-breasted warbler (blue) fed in the middle, close to the trunk. The yellow-rumped warbler (black) fed low in the tree. They share the trees, but each has its own part of them.</p>`,
    cam: { target: [ST.part + 1.4, -0.1, 0], az: 18, el: 10, dist: 27 }, lit: 'capemay', look: {}, scene: 'part',
    fig: 'Warblers dividing one spruce',
  },
  {
    kicker: '1.2', title: 'Terrestrial biomes', sub: 'temperature and precipitation decide what grows',
    body: `
      <p class="lede">A <b>biome</b> is a large region whose plants and animals are adapted to its climate. On land, the two numbers that matter most are the average temperature and the yearly precipitation.</p>
      <p><b>The figure</b> is a climate diagram. Each disc is a typical place in one biome, placed by its mean annual temperature (across) and its precipitation (up). The red point visits each in turn. Real ranges are wide and overlap: a biome is a pattern, not a fence.</p>
      <table class="data">
        <tr><th>biome</th><th>°C</th><th>cm/yr</th><th>what marks it</th></tr>
        ${M.BIOMES.map(b => `<tr><td>${b.name}</td><td>${F(b.temp, 0)}</td><td>${b.precip}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>Read the diagram in two directions. Going up at a fixed temperature, more rain means more and taller plants: at about 10 °C, grassland gives way to seasonal forest and then rainforest. Going across, warmth sets the length of the growing season: tundra and desert both get little rain, but one is frozen and the other hot.</p>
      <p><b>Soil nutrients</b> follow decomposition. In a tropical rainforest, warmth and rain decompose dead matter fast and plants take the nutrients back at once, so the soil itself is thin and poor. In the tundra and taiga, cold slows decomposition and nutrients stay locked in dead matter.</p>
      <p>Where trees for lumber, fresh water and other land resources are found depends on climate, geography, latitude, altitude, nutrients and soil. Biomes are not fixed: their boundaries have moved in the past and are shifting again as the climate warms. Climbing a mountain is like traveling toward a pole: the biomes change with altitude as they do with latitude.</p>`,
    cam: { target: [ST.biome + 0.2, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'place', look: {}, scene: 'biome',
    fig: 'Biomes on a climate diagram',
  },
  {
    kicker: '1.3', title: 'Aquatic biomes', sub: 'salinity, depth, light and nutrients',
    body: `
      <p class="lede">In water, the deciding factors are <b>salinity</b>, <b>depth</b>, <b>turbidity</b> (how cloudy the water is), <b>nutrients</b> and <b>temperature</b>. Together they decide where fish and other aquatic resources are found.</p>
      <p><b>Freshwater</b> biomes are streams, rivers, ponds and lakes; they are a vital source of drinking water. <b>Marine</b> biomes are the oceans, coral reefs, salt marshes and estuaries.</p>
      <p><b>A lake</b> has four zones, shown in the figure.</p>
      <ul>
        <li><b>Littoral:</b> the shallow edge, where light reaches the bottom and rooted plants grow.</li>
        <li><b>Limnetic:</b> open water near the surface, lit well enough for phytoplankton to photosynthesize.</li>
        <li><b>Profundal:</b> deep open water below the light, where little or no photosynthesis happens.</li>
        <li><b>Benthic:</b> the bottom sediment, home to worms, insect larvae and decomposers.</li>
      </ul>
      <p><b>Light fades with depth.</b> Each meter of water absorbs the same fraction of the light reaching it. In this lake (hypothetical, clear water) the light halves every ${F(M.HALF_DEPTH)} m:</p>
      <div class="eq">${tex(String.raw`I = I_0\,e^{-kz}, \quad k = ${M.KLIGHT.toFixed(2)}\ \text{m}^{-1}`)}</div>
      <p>At ${M.LAKE.photic} m only ${F(M.light(M.LAKE.photic), 0)}% of the surface light is left. That depth is usually taken as the floor of the <b>photic zone</b>, the layer where photosynthesis can outpace respiration. Murky water has a larger <i>k</i> and a shallower photic zone.</p>
      <p><b>Wetlands</b> have soil saturated with water for much of the year. They filter pollutants, absorb floodwater and recharge groundwater. <b>Estuaries</b>, where rivers meet the sea, mix fresh and salt water; salt marshes and mangrove forests grow there, and rivers bring the nutrients that make them very productive. <b>Coral reefs</b> grow in warm, shallow, clear water, built by corals that live in mutualism with algae in their tissue. The <b>open ocean</b> is poor in nutrients per square meter, but it is so large that its algae carry out roughly half of Earth’s photosynthesis, supplying much of the oxygen in the air and taking in carbon dioxide.</p>`,
    cam: { target: [ST.lake + 0.4, -0.6, 0], az: 10, el: 6, dist: 37 }, lit: 'light', look: {}, scene: 'lake',
    fig: 'Zones of a lake',
  },
  {
    kicker: '1.4', title: 'The carbon cycle', sub: 'sources, sinks, and the carbon that stays in the air',
    body: `
      <p class="lede">The carbon cycle is the movement of carbon atoms between <b>sources</b>, which release carbon, and <b>sinks</b>, which take more in than they release.</p>
      <p><b>Fast exchanges.</b> Photosynthesis takes CO<sub>2</sub> out of the air and builds it into sugar: a sink. Cellular respiration by plants, animals and decomposers returns it: a source. CO<sub>2</sub> also dissolves into the ocean’s surface water and comes back out. These exchanges move carbon in years to centuries.</p>
      <p><b>Slow stores.</b> Some reservoirs hold carbon for millions of years. Marine organisms build shells of calcium carbonate that settle and become limestone. Dead plants and plankton buried before they could decompose became coal, oil and natural gas. Burning those <b>fossil fuels</b> releases, in decades, carbon that was locked away for millions of years.</p>
      <table class="data">
        <tr><th>reservoir</th><th>carbon (GtC)</th></tr>
        ${M.RESERVOIRS.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>The atmosphere’s budget</b>, averaged over 2010–2019 (Global Carbon Budget 2020), in gigatonnes of carbon a year:</p>
      <table class="data">
        <tr><th>sources</th><th>GtC/yr</th><th>sinks</th><th>GtC/yr</th></tr>
        <tr><td>fossil fuels and cement</td><td>${C.fossil}</td><td>land plants and soils</td><td>${C.land}</td></tr>
        <tr><td>land-use change</td><td>${C.landUse}</td><td>ocean</td><td>${C.ocean}</td></tr>
        <tr><th>total</th><th>${F(M.C_SOURCES)}</th><th>total</th><th>${F(M.C_SINKS)}</th></tr>
      </table>
      <p>What the sinks do not take stays in the air: ${F(M.C_SOURCES)} − ${F(M.C_SINKS)} = ${F(M.C_GROWTH)} GtC a year, about ${pct(M.C_GROWTH / M.C_SOURCES)} of what was released. One part per million of CO<sub>2</sub> in the atmosphere is ${M.GTC_PER_PPM} GtC, so:</p>
      <div class="eq">${tex(String.raw`\frac{${F(M.C_GROWTH)}\ \text{GtC/yr}}{${M.GTC_PER_PPM}\ \text{GtC/ppm}} = ${F(M.PPM_PER_YR)}\ \text{ppm per year}`)}</div>
      <p><b>The figure.</b> Each ball is ${M.C_TOKEN} GtC. In one year ${Math.round(M.C_SOURCES / M.C_TOKEN)} pour into the air (red) and ${Math.round(M.C_SINKS / M.C_TOKEN)} leave it, for plants (black) and the ocean (blue). The red layer is what is left over: the year’s rise in atmospheric CO<sub>2</sub>.</p>`,
    cam: { target: [ST.carbon - 0.4, 0.8, 0], az: 8, el: 8, dist: 37 }, lit: 'added', look: {}, scene: 'carbon',
    fig: 'The atmosphere’s carbon budget',
  },
  {
    kicker: '1.5', title: 'The nitrogen cycle', sub: 'fixation, assimilation, ammonification, nitrification, denitrification',
    body: `
      <p class="lede">The nitrogen cycle is the movement of atoms and molecules containing nitrogen between sources and sinks. Microorganisms in the soil carry out most of its steps.</p>
      <p>Nitrogen is in every protein and nucleic acid. The <b>atmosphere</b>, ${M.AIR_N2}% N<sub>2</sub>, is by far the largest reservoir, but N<sub>2</sub>’s triple bond is so strong that plants and animals cannot use it. The other reservoirs, in soil, water and living things, hold nitrogen compounds for relatively short times.</p>
      <p><b>The figure</b> follows one nitrogen atom (red) through all five steps.</p>
      <ol>
        <li><b>Nitrogen fixation.</b> Certain soil bacteria convert atmospheric N<sub>2</sub> into ammonia (NH<sub>3</sub>). Some live free in the soil; others live in the root nodules of legumes such as beans and clover, in a mutualism. In the soil, ammonia quickly becomes ammonium (NH<sub>4</sub><sup>+</sup>), which is available to living things.</li>
        <li><b>Assimilation.</b> Plants take up ammonium or nitrate through their roots and build the nitrogen into proteins and DNA. Animals assimilate it by eating plants or other animals.</li>
        <li><b>Ammonification.</b> When organisms die or excrete waste, decomposers break down the nitrogen compounds and release ammonium into the soil.</li>
        <li><b>Nitrification.</b> Other soil bacteria convert ammonium into nitrite (NO<sub>2</sub><sup>−</sup>) and then nitrate (NO<sub>3</sub><sup>−</sup>), which plants also take up readily.</li>
        <li><b>Denitrification.</b> In waterlogged, low-oxygen soil, bacteria convert nitrate back into N<sub>2</sub> (and some N<sub>2</sub>O), which returns to the atmosphere.</li>
      </ol>
      <p><b>Why nitrogen limits growth.</b> How much usable nitrogen a soil holds is limited by how fast it is fixed. In many ecosystems that makes nitrogen the factor that limits primary production: add it, and plants grow more.</p>
      <p><b>Human changes.</b> Industry now fixes N<sub>2</sub> on a huge scale to make fertilizer (the Haber–Bosch process), and burning fuel releases nitrogen oxides. Fertilizer that runs off fields carries nitrate into rivers and lakes, feeding algal blooms (eutrophication); in heavily fertilized soil, denitrification releases more N<sub>2</sub>O, a greenhouse gas.</p>`,
    cam: { target: [ST.nitro, 0.9, 0], az: 6, el: 6, dist: 33 }, lit: 'atomN', look: {}, scene: 'nitro',
    fig: 'One nitrogen atom through the cycle',
  },
  {
    kicker: '1.6', title: 'The phosphorus cycle', sub: 'a slow cycle through rock, with no gas phase',
    body: `
      <p class="lede">The phosphorus cycle is the movement of atoms and molecules containing phosphorus between sources and sinks. Unlike carbon and nitrogen, it has no significant atmospheric part: phosphorus moves through rock, soil, water and living things only.</p>
      <p>Living things need phosphorus for DNA and RNA, for ATP, and for the phospholipids of every cell membrane, and vertebrates for bones and teeth.</p>
      <p><b>The figure</b> follows one phosphorus atom (red):</p>
      <table class="data">
        <tr><th>where it is</th><th>typical stay</th><th>how it leaves</th></tr>
        ${M.PSTOPS.map(s => `<tr><td>${s.name}</td><td>${s.time}</td><td>${s.step}</td></tr>`).join('')}
      </table>
      <p>The major reservoirs are <b>rock</b> and <b>ocean sediments</b> that contain phosphorus-bearing minerals. Rain and roots weather the rock, releasing phosphate (PO<sub>4</sub><sup>3−</sup>) that producers absorb. Consumers get it by eating; waste and decomposition return it to the soil. Runoff carries phosphate to lakes and the ocean, where it settles into sediment. Over millions of years the sediment becomes rock, and tectonic uplift raises it again.</p>
      <p><b>Why phosphorus limits growth.</b> Rocks weather slowly, so phosphorus is relatively scarce in ecosystems. It is often the limiting nutrient for producers, particularly in freshwater and in some land ecosystems.</p>
      <p><b>Human changes.</b> Phosphate rock is mined to make fertilizer, and phosphates were long added to detergents. Runoff from fields and sewage brings phosphorus into lakes, where it was the limiting nutrient: algae bloom, then die, and their decomposition uses up the dissolved oxygen (eutrophication).</p>`,
    cam: { target: [ST.phos, 0.4, 0], az: 6, el: 6, dist: 35 }, lit: 'atomP', look: {}, scene: 'phos',
    fig: 'One phosphorus atom through the cycle',
  },
  {
    kicker: '1.7', title: 'The hydrologic (water) cycle', sub: 'powered by the sun',
    body: `
      <p class="lede">The hydrologic cycle is the movement of water, as solid, liquid and gas, between sources and sinks. The sun’s energy drives it.</p>
      <p>The sun heats the ocean and water <b>evaporates</b>. Plants draw water from the soil and release it from their leaves (<b>transpiration</b>; with evaporation from land, <b>evapotranspiration</b>). The vapor rises, cools and <b>condenses</b> into clouds, and falls as <b>precipitation</b>. On land it either soaks into the ground (<b>infiltration</b>), recharging groundwater in aquifers, or flows over the surface as <b>runoff</b> into rivers, lakes and the sea.</p>
      <p><b>Where the water is</b> (Shiklomanov, 1993):</p>
      <table class="data">
        <tr><th>reservoir</th><th>% of Earth’s water</th></tr>
        ${M.WSTORE.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>The oceans are the primary reservoir. Only ${M.FRESH}% of all water is fresh, and ${M.ICE_OF_FRESH}% of that is frozen in ice caps and glaciers, with most of the rest underground. Ice caps and groundwater are the next largest reservoirs, far smaller than the ocean.</p>
      <p><b>The yearly flows</b> (Trenberth and others, 2007), in thousands of km³:</p>
      <table class="data">
        <tr><th></th><th>ocean</th><th>land</th></tr>
        <tr><td>evaporation, evapotranspiration</td><td>${WF.oceanEvap}</td><td>${WF.et}</td></tr>
        <tr><td>precipitation</td><td>${WF.oceanPrecip}</td><td>${WF.landPrecip}</td></tr>
      </table>
      <p>The ocean loses ${WF.oceanEvap} − ${WF.oceanPrecip} = ${M.W_TRANSPORT} more than rains back on it; that vapor is blown over land. The land gets ${WF.landPrecip} − ${WF.et} = ${M.W_RUNOFF} more than it sends back up, and returns it to the sea as runoff and groundwater. The cycle balances.</p>
      <p><b>The figure.</b> Each drop is ${M.W_TOKEN} thousand km³. Most of the water the sun lifts from the ocean falls straight back on it; a small share is carried inland to rain on the land.</p>`,
    cam: { target: [ST.water + 1.0, 1.2, 0], az: 8, el: 6, dist: 37 }, lit: 'sunW', look: {}, scene: 'water',
    fig: 'The water cycle',
  },
  {
    kicker: '1.8', title: 'Primary productivity', sub: 'gross, net, and what limits it',
    body: `
      <p class="lede"><b>Primary productivity</b> is the rate at which producers convert solar energy into organic compounds by photosynthesis. It is measured as energy (or mass) per unit area per unit time, such as kcal/m²/yr.</p>
      <p><b>Gross primary productivity</b> (GPP) is the total rate of photosynthesis in an area. Producers burn part of what they make in their own cellular respiration (R). What is left, stored as new plant matter and available to consumers, is <b>net primary productivity</b>:</p>
      <div class="eq">${tex(String.raw`\text{NPP} = \text{GPP} - R`)}</div>
      <p><b>Example</b> (hypothetical). A forest fixes ${k(M.FOREST.gpp)} g of plant matter per m² in a year and respires ${k(M.FOREST.r)} g of it. NPP = ${k(M.FOREST.gpp)} − ${k(M.FOREST.r)} = ${k(M.FOREST_NPP)} g/m²/yr, ${pct(M.FOREST_NPP / M.FOREST.gpp)} of GPP. That is the stacked bar under the chart.</p>
      <p><b>The figure</b> ranks mean NPP by ecosystem (Whittaker, 1975):</p>
      <table class="data">
        <tr><th>ecosystem</th><th>NPP (g/m²/yr)</th></tr>
        ${M.NPP.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)}</td></tr>`).join('')}
      </table>
      <p>Productivity is highest where light, water, warmth and nutrients are all plentiful: reefs, tropical rainforests, marshes and estuaries, where rivers deliver nutrients. Deserts are limited by water, tundra by cold, and the open ocean by scarce nutrients. Even so, the open ocean covers so much of the planet that its total production is enormous.</p>
      <p><b>Light in water.</b> Water absorbs the colors of sunlight unequally. Red light is absorbed within the top few meters, while blue light penetrates deepest, beyond 100 m in clear ocean water, so most aquatic producers live near the surface.</p>
      <p><b>Efficiency.</b> Producers capture only around ${M.SUN_CAPTURED}% of the sunlight reaching them; the rest is reflected, passes through, or warms the leaves.</p>`,
    cam: { target: [ST.npp + 0.4, 0.2, 0], az: 0, el: 2, dist: 30 }, lit: 'nppNow', look: {}, scene: 'npp',
    fig: 'Net primary productivity by ecosystem',
  },
  {
    kicker: '1.9', title: 'Trophic levels', sub: 'the laws of thermodynamics in a food chain',
    body: `
      <p class="lede">All ecosystems depend on a continuous supply of energy, almost always from the sun. Energy enters as light, passes from organism to organism as food, and leaves as heat.</p>
      <p>Each feeding step is a <b>trophic level</b>:</p>
      <table class="data">
        <tr><th>level</th><th>what it eats</th><th>examples</th></tr>
        <tr><td>producers (autotrophs)</td><td>make food by photosynthesis</td><td>grass, trees, algae</td></tr>
        <tr><td>primary consumers</td><td>producers</td><td>herbivores: grasshoppers, deer</td></tr>
        <tr><td>secondary consumers</td><td>primary consumers</td><td>carnivores and omnivores: frogs, mice</td></tr>
        <tr><td>tertiary consumers</td><td>secondary consumers</td><td>carnivores: snakes, hawks</td></tr>
      </table>
      <p><b>Decomposers</b> (bacteria and fungi) and <b>detritivores</b> (earthworms, millipedes, dung beetles) feed on dead matter and waste from every level.</p>
      <p><b>The first law of thermodynamics:</b> energy is neither created nor destroyed, only changed in form. An animal’s energy budget must balance. <b>The second law:</b> every energy transformation turns some energy into heat, which no organism can use for work. So energy flows one way through an ecosystem; it does not cycle.</p>
      <p><b>The figure</b> follows a grasshopper’s day (hypothetical):</p>
      <table class="data">
        <tr><th>energy</th><th>J</th></tr>
        <tr><td>eaten</td><td>${H.eaten}</td></tr>
        <tr><td>passed as waste (to decomposers)</td><td>${H.waste}</td></tr>
        <tr><td>used in respiration, lost as heat</td><td>${H.resp}</td></tr>
        <tr><td>stored as growth</td><td>${M.HOPPER_GROWTH}</td></tr>
      </table>
      <p>The first law checks out: ${H.waste} + ${H.resp} + ${M.HOPPER_GROWTH} = ${H.eaten} J. Only the ${M.HOPPER_GROWTH} J of growth, ${pct(M.HOPPER_GROWTH / H.eaten)} of what was eaten, is there for a bird that eats the grasshopper. The heat is gone for good, and the waste feeds decomposers instead.</p>`,
    cam: { target: [ST.budget - 0.5, 0.6, 0], az: 10, el: 10, dist: 26 }, lit: 'heatB', look: {}, scene: 'budget',
    fig: 'A grasshopper’s energy budget',
  },
  {
    kicker: '1.10', title: 'Energy flow and the 10% rule', sub: 'why there are few top predators',
    body: `
      <p class="lede">The <b>10% rule</b> approximates that only about 10% of the energy at one trophic level is passed to the next. The other 90% is used in respiration and lost as heat, or never eaten, or passed as waste.</p>
      <p><b>The figure.</b> An area receives ${k(M.SUN)} kcal of sunlight per m² per year (hypothetical). Producers capture about ${M.SUN_CAPTURED}%, and each level above keeps ${pct(M.RULE)} of the one below. Each step carries a few of its organisms: many grass plants, fewer grasshoppers, fewer shrews, one owl. Of every ten packets of energy that reach a level, nine leave, mostly as heat (red), and one climbs to the level above (blue):</p>
      <table class="data">
        <tr><th>level</th><th>energy (kcal/m²/yr)</th></tr>
        ${M.PLEVELS.map((L, i) => `<tr><td>${L.name} (${L.eg})</td><td>${k(M.pEnergy(i))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`E_{\text{tertiary}} = ${k(M.pEnergy(0)).replace(',', '{,}')} \times 0.1^3 = ${k(M.pEnergy(3))}\ \text{kcal/m}^2\text{/yr}`)}</div>
      <p>The top level gets ${+(M.pEnergy(3) / M.pEnergy(0) * 100).toPrecision(2)}% of what the producers stored, and ${+(M.pEnergy(3) / M.SUN * 100).toPrecision(2)}% of the sunlight. That is why food chains rarely have more than four or five levels, why top predators are few and range over large areas, and why they are the first to suffer when a lower level declines.</p>
      <p><b>Pyramids.</b> An energy pyramid always narrows upward. A pyramid of numbers or of biomass usually does too, but not always: in the open ocean the standing biomass of phytoplankton can be smaller than that of the zooplankton eating it, because the phytoplankton reproduce so fast.</p>
      <p><b>Eating lower on the food chain.</b> Grain fed to cattle loses about 90% of its energy before it reaches a person as beef. The same cropland feeds roughly ten times as many people when they eat the grain directly.</p>
      <p>The 10% figure is a rule of thumb: real transfers range from a few percent to about 20%.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.3, 0], az: 18, el: 18, dist: 33 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: 'An energy pyramid',
  },
  {
    kicker: '1.11', title: 'Food chains and food webs', sub: 'interlocking paths of energy and matter',
    body: `
      <p class="lede">A <b>food chain</b> shows the flow of energy and matter from producers (autotrophs) to primary consumers (herbivores), and on to secondary and tertiary consumers (omnivores and carnivores).</p>
      <p>A <b>food web</b> is a model of interlocking food chains: it shows the flow of energy and matter through two or more of them. Each arrow points from the eaten to the eater, the way energy flows.</p>
      <p><b>The figure</b> is a woodland web. The red path is one food chain; the figure traces ${M.CHAINS.length} of them in turn, but this small web holds ${M.allChains().length} in all, from grass or oak to a consumer nothing here eats. Many organisms sit on more than one level: the mouse is a primary consumer when it eats seeds and acorns, and a secondary consumer when it eats grasshoppers.</p>
      <p><b>Decomposers and detritivores</b> play an essential role. Fungi and bacteria (decomposers) and earthworms, millipedes and other detritivores break down dead organisms and waste from every level and return nutrients such as nitrogen and phosphorus to the soil (blue), where producers take them up again. Energy flows through the web once; matter goes around.</p>
      <p><b>Webs are sturdier than chains.</b> A consumer with several food sources can switch when one declines. But removing a species still spreads: if the snakes in this web disappeared, mice might multiply and eat more grass and grasshoppers, while hawks would depend more heavily on mice. An effect that passes down through the levels this way is a <b>trophic cascade</b>.</p>`,
    cam: { target: [ST.web + 0.4, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'chain', look: {}, scene: 'web',
    fig: 'A woodland food web',
  },
];

const Bi = s => M.BIOMES[M.biomeTour(s.c).at];
const nowN = s => M.NSTOPS[M.nAt(s.c).i], nowP = s => M.PSTOPS[M.pAt(s.c).i];
const chain = s => M.CHAINS[M.chainAt(s.c)];
const nm = key => M.FOOD.find(n => n.key === key).name.toLowerCase();
export const PLATES = {
  // 1.1
  spruce: { text: 'A white spruce: insects live all through it, from the tips of the top branches to the shaded inner twigs low down. One tree offers several different places to feed.', facts: () => [['height (model)', `${M.SPRUCE.h} m`]] },
  ...Object.fromEntries(M.WARBLERS.map(sp => [sp.key, { text: `${sp.name}. It searches for insects mostly ${{ capemay: 'at the top of the tree, on the outer tips', baybreast: 'in the middle of the tree, near the trunk', yellowrump: 'low in the tree and on the ground' }[sp.key]}. Feeding in its own zone, it competes less with the other warblers.`, facts: () => [['feeding zone', `${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}% of the height`]] }])),
  // 1.2
  ...Object.fromEntries(M.BIOMES.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [['mean temperature', `${F(b.temp, 0)} °C`], ['precipitation', `${b.precip} cm/yr`]] }])),
  place: { text: 'A place on the climate diagram. Its mean annual temperature and precipitation predict which biome grows there.', facts: s => { const p = M.biomeTour(s.c); return [['temperature', `${F(p.temp, 0)} °C`], ['precipitation', `${Math.round(p.precip)} cm/yr`], ['biome', Bi(s).name]]; } },
  // 1.3
  littoral: { text: 'The littoral zone: shallow water near shore, where light reaches the bottom. Rooted plants such as cattails grow here, sheltering insects, frogs and young fish.', facts: () => [] },
  limnetic: { text: 'The limnetic zone: open water lit well enough for photosynthesis. Phytoplankton here are the base of the lake’s food web.', facts: () => [['depth', `0–${M.LAKE.photic} m`]] },
  profundal: { text: 'The profundal zone: deep, open water too dark for photosynthesis. Its oxygen comes from above, and decomposition can use it up.', facts: () => [['depth', `${M.LAKE.photic}–${M.LAKE.depth} m`]] },
  benthic: { text: 'The benthic zone: the lake bottom. Dead matter rains down onto it, feeding worms, insect larvae and decomposers.', facts: () => [] },
  light: { text: `Sunlight entering the lake. Each meter absorbs the same fraction, so the light falls exponentially: half is gone every ${F(M.HALF_DEPTH)} m, and 1% remains at ${M.LAKE.photic} m.`, facts: s => { const d = M.probeZ(s.c); return [['meter depth', `${F(d)} m`], ['light left', `${F(M.light(d), d > 6 ? 1 : 0)}%`]]; } },
  // 1.4
  air: { text: 'The atmosphere holds carbon as CO₂. It is one of the smaller reservoirs, so the carbon added to it each year raises its concentration measurably.', facts: () => [['about', `${M.RESERVOIRS.find(r => r[0] === 'atmosphere')[1]} GtC`]] },
  added: { text: 'The carbon the sinks did not take: it stays in the air and raises the CO₂ concentration.', facts: s => { const u = M.cYear(s.c); return [['this year so far', `${F(M.C_GROWTH * u)} GtC`], ['per year', `${F(M.C_GROWTH)} GtC = ${F(M.PPM_PER_YR)} ppm`]]; } },
  fossil: { text: 'Coal, oil and natural gas: the remains of organisms buried millions of years ago. Burning them (and making cement) is the largest source of new carbon to the air.', facts: () => [['source', `${C.fossil} GtC/yr`]] },
  landuse: { text: 'Clearing forest for farms and towns releases the carbon stored in the trees and soil, by burning or by decay.', facts: () => [['source', `${C.landUse} GtC/yr`]] },
  plants: { text: 'Land plants take in more CO₂ by photosynthesis than plants, animals and decomposers return by respiration: overall a sink.', facts: () => [['sink', `${C.land} GtC/yr`]] },
  ocean: { text: 'CO₂ dissolves in seawater, and more dissolves as the air’s CO₂ rises. The ocean is the largest active carbon reservoir; the extra CO₂ also makes it more acidic.', facts: () => [['sink', `${C.ocean} GtC/yr`]] },
  sediment: { text: 'Shells of calcium carbonate settle to the sea floor and over millions of years become limestone, the largest carbon reservoir of all and the slowest to exchange.', facts: () => [] },
  // 1.5
  atmN: { text: `The atmosphere is ${M.AIR_N2}% N₂, the largest nitrogen reservoir. Its triple bond makes it unusable by most life until it is fixed.`, facts: () => [] },
  soilN: { text: 'Soil: microorganisms here carry out fixation, ammonification, nitrification and denitrification. Compounds stay in it only a short time.', facts: () => [] },
  legume: { text: 'A legume. Nitrogen-fixing bacteria live in its root nodules: the plant feeds them sugar, they supply it with ammonium. A mutualism.', facts: () => [] },
  compounds: { text: 'The forms nitrogen takes: N₂ gas, ammonia NH₃, ammonium NH₄⁺, the amino groups of proteins, nitrite NO₂⁻ and nitrate NO₃⁻. Plants can use only ammonium and nitrate.', facts: s => [['the atom is in', nowN(s).name]] },
  fixation: { text: 'Nitrogen fixation: certain soil bacteria convert N₂ into ammonia, NH₃, which quickly becomes ammonium, NH₄⁺, in the soil. Its rate limits how much usable nitrogen the soil holds.', facts: () => [] },
  assimilation: { text: 'Assimilation: plants take up ammonium or nitrate and build the nitrogen into proteins and nucleic acids; animals assimilate it by eating.', facts: () => [] },
  ammonification: { text: 'Ammonification: decomposers break down dead organisms and waste and release their nitrogen as ammonium.', facts: () => [] },
  nitrification: { text: 'Nitrification: bacteria convert ammonium to nitrite, NO₂⁻, and then to nitrate, NO₃⁻.', facts: () => [] },
  denitrification: { text: 'Denitrification: in waterlogged, low-oxygen soil, bacteria convert nitrate back into N₂ (and some N₂O), returning nitrogen to the air.', facts: () => [] },
  atomN: { text: 'One nitrogen atom, followed through the whole cycle and back to the air.', facts: s => [['now', nowN(s).name], ['next step', nowN(s).step]] },
  // 1.6
  atmP: { text: 'The atmosphere plays no significant part in the phosphorus cycle: phosphorus forms no common gas.', facts: () => [] },
  rock: { text: 'Phosphate rock: minerals such as apatite. With ocean sediments, the major reservoir. It weathers slowly, so phosphate is released slowly.', facts: () => [] },
  soilP: { text: 'Soil holds phosphate released by weathering and decomposition, much of it bound tightly to soil particles.', facts: () => [] },
  plantP: { text: 'Producers absorb phosphate through their roots and use it in DNA, ATP and phospholipids.', facts: () => [] },
  animalP: { text: 'Consumers get phosphorus by eating producers or other consumers, and return it in waste and, when they die, through decomposers.', facts: () => [] },
  waterP: { text: 'Runoff carries phosphate into lakes and the ocean. In fresh water it is often the limiting nutrient, so a little extra causes algal blooms.', facts: () => [] },
  sedP: { text: 'Phosphate settles to the bottom as sediment, which over millions of years becomes sedimentary rock.', facts: () => [] },
  phosphate: { text: 'Phosphate ion, PO₄³⁻: one phosphorus atom bonded to four oxygens, the form in which phosphorus dissolves and is taken up.', facts: () => [] },
  ...Object.fromEntries(['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'].map((key, i) => [key, { text: { weathering: 'Weathering: rain, freezing and roots slowly break down phosphate rock, releasing phosphate into the soil.', uptake: 'Uptake: producers absorb dissolved phosphate through their roots.', feeding: 'Feeding: consumers take in phosphorus in their food.', decay: 'Waste and decomposition: decomposers release phosphate from waste and dead matter back into the soil.', washoff: 'Runoff: rain washes phosphate from soil into streams, lakes and the sea.', sedimentation: 'Sedimentation: phosphate settles out of the water onto the bottom.', burial: 'Burial: layers of sediment are pressed into sedimentary rock over geological time.', uplift: 'Uplift: tectonic forces raise sedimentary rock back to the surface, where it can weather again.' }[key], facts: () => [['from', M.PSTOPS[i].name], ['timescale there', M.PSTOPS[i].time]] }])),
  atomP: { text: 'One phosphorus atom, followed from rock through soil, life and water back into rock. It never enters the air.', facts: s => [['now', nowP(s).name], ['typical stay', nowP(s).time], ['next step', nowP(s).step]] },
  // 1.7
  oceanW: { text: `The ocean holds ${M.WSTORE[0][1]}% of Earth’s water: the primary reservoir, and the main source of evaporation.`, facts: () => [['evaporation', `${WF.oceanEvap} thousand km³/yr`]] },
  landW: { text: 'Rain on land soaks into the soil (infiltration) or runs over it (runoff). Paving and compacted soil mean less infiltration and more runoff.', facts: () => [['precipitation on land', `${WF.landPrecip} thousand km³/yr`]] },
  ice: { text: `Ice caps, glaciers and permanent snow: ${M.WSTORE[1][1]}% of all water, but ${M.ICE_OF_FRESH}% of the fresh water.`, facts: () => [] },
  aquifer: { text: 'Groundwater fills the pores of rock and sediment in aquifers. Infiltration recharges it; it seeps slowly to rivers and the sea.', facts: () => [['share of all water', `${M.WSTORE[2][1]}%`]] },
  treesW: { text: 'Plants pull water up from the soil and release it as vapor through their leaves: transpiration.', facts: () => [] },
  clouds: { text: 'Water vapor cools as it rises and condenses into clouds, then falls as rain or snow.', facts: () => [] },
  sunW: { text: 'Sunlight heats the ocean’s surface and evaporates water: the energy that drives the whole cycle.', facts: () => [] },
  evap: { text: 'Evaporation from the ocean, driven by the sun.', facts: () => [['per year', `${WF.oceanEvap} thousand km³`]] },
  precip: { text: 'Precipitation: most of the ocean’s evaporated water falls straight back on the ocean.', facts: () => [['on the ocean', `${WF.oceanPrecip} thousand km³/yr`], ['on land', `${WF.landPrecip} thousand km³/yr`]] },
  transport: { text: 'The vapor the ocean loses beyond what rains back on it is blown over the land.', facts: () => [['per year', `${M.W_TRANSPORT} thousand km³`]] },
  et: { text: 'Evapotranspiration: evaporation from soil and lakes plus transpiration from plants.', facts: () => [['per year', `${WF.et} thousand km³`]] },
  runoffW: { text: 'Runoff over the surface and groundwater flow return to the sea what the land received beyond what it sent back up.', facts: () => [['per year', `${M.W_RUNOFF} thousand km³`]] },
  // 1.8
  bars: { text: 'Mean net primary productivity of each ecosystem: the plant matter added per square meter each year, after the producers’ own respiration.', facts: () => [] },
  nppNow: { text: 'The ecosystem highlighted now.', facts: s => { const [n, v] = M.NPP[M.nppAt(s.c)]; return [['ecosystem', n], ['NPP', `${k(v)} g/m²/yr`]]; } },
  gppSplit: { text: 'One hypothetical forest’s year: of everything photosynthesis fixed (GPP), what remains after respiration is NPP.', facts: () => [['GPP', `${k(M.FOREST.gpp)} g/m²/yr`], ['NPP', `${k(M.FOREST_NPP)} g/m²/yr`]] },
  respiration: { text: 'The producers’ own cellular respiration: energy spent staying alive, never available to consumers.', facts: () => [['R', `${k(M.FOREST.r)} g/m²/yr`]] },
  // 1.9
  grassB: { text: 'Grass, a producer: it captured the energy from sunlight.', facts: () => [] },
  hopperB: { text: 'A grasshopper, a primary consumer. Its energy budget balances: what it eats equals what it loses as waste and heat plus what it stores.', facts: () => [['eaten', `${H.eaten} J`], ['absorbed', `${M.ASSIMILATED} J`]] },
  eaten: { text: 'Energy in the grass the grasshopper eats.', facts: () => [['per day', `${H.eaten} J`]] },
  heatB: { text: 'Energy used in cellular respiration to move, digest and keep the body running, ending as heat. By the second law it cannot be used again.', facts: () => [['per day', `${H.resp} J`], ['share of food', pct(H.resp / H.eaten)]] },
  waste: { text: 'Energy eaten but not absorbed, passed as droppings. It feeds decomposers and detritivores, not the next level.', facts: () => [['per day', `${H.waste} J`]] },
  growth: { text: 'Energy stored as new body tissue: the only part a predator that eats the grasshopper can get.', facts: () => [['per day', `${M.HOPPER_GROWTH} J`], ['share of food', pct(M.HOPPER_GROWTH / H.eaten)]] },
  // 1.10
  ...Object.fromEntries(M.PLEVELS.map((L, i) => [L.key, { text: `${L.name} (${L.eg}). ${i ? `They receive about ${pct(M.RULE)} of the energy of the level below.` : `They fix about ${M.SUN_CAPTURED}% of the sunlight that reaches them.`}`, facts: () => [['energy', `${k(M.pEnergy(i))} kcal/m²/yr`]] }])),
  heatP: { text: 'About 90% of each level’s energy does not reach the next: it is respired and lost as heat, or never eaten, or passed as waste to decomposers.', facts: () => [['lost per step', pct(1 - M.RULE)]] },
  passedP: { text: 'About 10% of each level’s energy becomes biomass in the level above.', facts: () => [['passed per step', pct(M.RULE)]] },
  sunP: { text: 'Sunlight reaching the area. Producers capture only a small part of it.', facts: () => [['sunlight', `${k(M.SUN)} kcal/m²/yr`], ['fixed', `${k(M.pEnergy(0))} kcal/m²/yr`]] },
  // 1.11
  ...Object.fromEntries(M.FOOD.map(n => [n.key, { text: {
    grass: 'Grass: a producer, eaten by grasshoppers, mice and deer.', oak: 'Oak: a producer; its acorns and leaves feed mice and deer.',
    hopper: 'Grasshopper: a primary consumer (herbivore).', mouse: 'Mouse: an omnivore. Eating seeds it is a primary consumer; eating grasshoppers, a secondary consumer.',
    deer: 'Deer: a primary consumer. Nothing in this web eats it, so chains through it end there.', snake: 'Snake: eats mice and grasshoppers; a secondary or tertiary consumer.',
    fox: 'Fox: an omnivore that eats mice and insects.', hawk: 'Hawk: a top carnivore, at the end of the longest chains.',
    decomp: 'Fungi, bacteria (decomposers), earthworms and millipedes (detritivores): they break down dead organisms and waste from every level.',
    soil: 'Nutrients in the soil, such as nitrogen and phosphorus, returned by decomposers and taken up again by producers.',
  }[n.key], facts: () => n.kind === 'consumer' ? [['eats', M.EATS.filter(([, b]) => b === n.key).map(([a]) => nm(a)).join(', ')]] : [] }])),
  links: { text: 'Each arrow points from the eaten to the eater: the direction energy and matter flow.', facts: () => [['feeding links', `${M.EATS.length}`]] },
  chain: { text: 'One food chain: a single path through the web from a producer to a top consumer.', facts: s => [['chain', chain(s).map(nm).join(' → ')], ['trophic levels', `${chain(s).length}`]] },
  nutrients: { text: 'Decomposers and detritivores return the nutrients of dead matter and waste to the soil, and producers take them up again: matter cycles.', facts: () => [] },
};
