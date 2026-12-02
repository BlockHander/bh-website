// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LIFE.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Earth and human activity', sub: 'resources, hazards and living sustainably',
    body: `
      <p class="lede">People depend on Earth for water, soil, fuel and metals, live with its earthquakes, floods and storms, and change it in return. In ${M.POP[2][0]} the world’s population passed ${M.POP[2][1]} billion.</p>
      <p>The figure cuts open a landscape to show what draws people to a place: a river for water and transport, fertile soil on its floodplain, groundwater below, coal and metal ores in the rocks.</p>
      <p>This chapter looks at how resources and hazards shape where people live, how to weigh different energy sources, how to model whether a use of a resource can last, and how people have reduced their impact on Earth’s systems.</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'town', look: {}, scene: 'land',
    fig: 'What people settle near',
  },
  {
    kicker: '8.1', title: 'Resources shape where we live', sub: 'water, soil, energy and minerals',
    body: `
      <p class="lede"><b>Natural resources</b> are materials people take from Earth. Some are <b>renewable</b> on a human timescale (fresh water, soil, timber, fish, sunlight, wind); others are <b>nonrenewable</b>, made over millions of years (coal, oil, natural gas, metal ores).</p>
      <p><b>Water and soil first.</b> The earliest cities grew along rivers: the Nile, the Tigris and Euphrates, the Indus, the Yellow River. Rivers gave fresh water and transport, and their floods laid down fertile soil (the dark layer in the figure). Volcanic soils are fertile too, which is why farms crowd the slopes of active volcanoes.</p>
      <p><b>Resources are uneven</b> because the geology that makes them is uneven. Coal formed from swamp plants buried in particular places and ages; oil and gas from ocean plankton buried in sedimentary basins. Many metal ores, such as copper and gold, were concentrated by hot fluids around magma at plate boundaries, so mining towns cluster in mountain belts. Groundwater collects in porous rock layers called <b>aquifers</b>.</p>
      <p><b>Using them changes the land.</b> Pumping an aquifer faster than rain refills it lowers the water table and can make the ground sink. Mining leaves pits and waste rock; damming a river traps the sediment that once renewed its floodplain.</p>
      <p><b>Living with hazards.</b> The same places that attract people can be dangerous: fertile floodplains flood, coasts face storms and rising seas, volcanic slopes erupt. Where people settle is a trade between resources and risk (page 8.2).</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'ore', look: {}, scene: 'land',
    fig: 'What people settle near',
  },
  {
    kicker: '8.2', title: 'Natural hazards', sub: 'earthquakes, eruptions, floods and storms',
    body: `
      <p class="lede">A <b>natural hazard</b> becomes a disaster when it strikes where people live. Hazards cannot be stopped, but their risk can be reduced by where and how people build.</p>
      <p><b>Measuring earthquakes.</b> Earthquake <b>magnitude</b> is a logarithmic scale. Each whole step means about ${M.AMP_STEP}× the ground motion on a seismogram, and about ${k(M.ENERGY_STEP)}× the energy released (the cubes, each about ${k(M.ENERGY_STEP)} times the volume of the last):</p>
      <div class="eq">${tex(String.raw`10^{1.5} \approx ${F(M.ENERGY_STEP)}, \qquad \text{M}8 \text{ vs M}6: \; 10^{1.5 \times 2} = ${k(M.energyRatio(6, 8))}`)}</div>
      <p>The seismogram in the figure shows it: a magnitude 6 barely wiggles at a scale where magnitude 8 swings right off the chart. Worldwide there are about ${M.PER_YEAR.m7} earthquakes of magnitude 7 or more a year, and about ${M.PER_YEAR.m8} of magnitude 8 or more. The largest ever recorded was ${M.QUAKES[0].name} (magnitude ${M.QUAKES[0].m}); the ${M.QUAKES[1].name} earthquake (magnitude ${M.QUAKES[1].m}) set off a tsunami that killed about 18,000 people.</p>
      <p><b>Where hazards strike</b> follows the planet’s systems. Most earthquakes and volcanoes are on plate boundaries (chapter 5). Hurricanes form over warm tropical oceans. Floods follow heavy rain and snowmelt in river valleys.</p>
      <p><b>Reducing the risk.</b> Building codes and base isolators keep buildings standing in quakes. Hazard maps keep homes off floodplains and fault lines. Warning systems (seismometers, tsunami buoys, satellite storm tracking) buy time to evacuate.</p>`,
    cam: { target: [ST.hazards - 1.4, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'm8', look: {}, scene: 'hazards',
    fig: 'Earthquakes of magnitude 6, 7 and 8',
  },
  {
    kicker: '8.3', title: 'Weighing energy choices', sub: 'costs, benefits and risks',
    body: `
      <p class="lede">Every way of making electricity has costs, benefits and risks. Comparing them fairly means counting the whole life of each source: mining or growing the fuel, building the plant, running it, and cleaning up after it.</p>
      <p><b>Greenhouse gases over the whole life cycle</b> (IPCC AR5, median grams of CO₂-equivalent per kWh of electricity; the figure):</p>
      <table class="data">
        <tr><th>source</th><th>g CO₂e per kWh</th></tr>
        ${M.LIFE.map(l => `<tr><td>${l.name}</td><td>${l.g}</td></tr>`).join('')}
      </table>
      <p>For a home using a hypothetical ${k(M.HOME_KWH)} kWh a year, coal electricity would put about ${F(M.homeTonnes(L.coal.g))} tonnes of CO₂-equivalent into the air, wind about ${F(M.homeTonnes(L.wind.g), 2)} tonnes:</p>
      <div class="eq">${tex(String.raw`${k(M.HOME_KWH)}\ \text{kWh} \times ${L.coal.g}\ \tfrac{\text{g}}{\text{kWh}} = ${k(M.HOME_KWH * L.coal.g)}\ \text{g} \approx ${F(M.homeTonnes(L.coal.g))}\ \text{t}`)}</div>
      <p><b>Other things to weigh.</b> Burning coal also releases sulfur, soot and mercury that harm health. Natural gas burns cleaner but leaks methane. Sun and wind are clean but vary with weather, so they need storage or backup. Hydropower floods valleys and blocks fish. Nuclear power runs steadily with little carbon but leaves radioactive waste that must be stored for thousands of years. Mining for metals and fuels disturbs land for every source.</p>
      <p><b>A good design solution</b> states its criteria (cost, reliability, safety, environmental impact) and its constraints, and compares options against all of them, not just one.</p>`,
    cam: { target: [ST.energy, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'coal', look: {}, scene: 'energy',
    fig: 'Life-cycle emissions of electricity',
  },
  {
    kicker: '8.4', title: 'Modeling sustainability', sub: 'can this use of a resource last?',
    body: `
      <p class="lede">A use of a resource is <b>sustainable</b> if it can go on indefinitely without running the resource down. A computer model can test that before the resource is gone.</p>
      <p><b>The figure is a simulation</b> of a fishery, with made-up numbers. The sea can hold at most ${M.FISH.K} thousand tonnes of fish. Each year the stock grows by</p>
      <div class="eq">${tex(String.raw`\text{growth} = ${M.FISH.r}\,N\left(1 - \frac{N}{${M.FISH.K}}\right)`)}</div>
      <p>which is small when there are few fish to breed, and small again when the sea is nearly full. It is largest at half full, where the fish replace</p>
      <div class="eq">${tex(String.raw`${M.FISH.r} \times 50 \times \left(1 - \tfrac{50}{${M.FISH.K}}\right) = ${M.MSY}\ \text{thousand tonnes a year}`)}</div>
      <p>That is the most that can be caught year after year. The model subtracts each year’s catch and steps forward one year at a time:</p>
      <ul>
        <li><b>Catch ${M.FISH.low} a year</b> (blue): the stock falls until its growth matches the catch, then levels off near ${k(M.settle(M.FISH.low))} thousand tonnes. Sustainable.</li>
        <li><b>Catch ${M.FISH.high} a year</b> (red): the catch is always more than the fish can replace, so the stock shrinks faster and faster and is gone in year ${M.collapseYear}.</li>
      </ul>
      <p>This happened for real: the Grand Banks cod fishery off Newfoundland collapsed and was closed in 1992. The same reasoning applies to groundwater, soil and forests. Population growth raises demand: there were ${M.POP[0][1]} billion people around ${M.POP[0][0]}, ${M.POP[1][1]} billion in ${M.POP[1][0]}, and ${M.POP[2][1]} billion in ${M.POP[2][0]} (UN).</p>`,
    cam: { target: [ST.sustain, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'hard', look: {}, scene: 'sustain',
    fig: 'A fishery, simulated',
  },
  {
    kicker: '8.5', title: 'Reducing our impact', sub: 'how the ozone layer is healing',
    body: `
      <p class="lede">Human activity changes Earth’s systems, and people can change course. The ozone layer is the clearest success.</p>
      <p><b>The problem.</b> Ozone high in the stratosphere absorbs most of the Sun’s harmful ultraviolet light. Chemicals called <b>CFCs</b>, used in refrigerators and spray cans, drift up there, where sunlight breaks them apart and frees chlorine. Each chlorine atom can destroy thousands of ozone molecules. In 1985 scientists reported a deep seasonal ozone “hole” over Antarctica.</p>
      <p><b>The solution.</b> In ${M.MONTREAL} the <b>Montreal Protocol</b> began phasing out CFCs, and every country in the world has since signed it. Chlorine in the stratosphere peaked in the late 1990s and is slowly falling, because CFCs last decades in the air (the figure; schematic). The ozone layer is expected to return to its 1980 state around ${M.RECOVER.rest} for most of the world, ${M.RECOVER.arctic} over the Arctic and ${M.RECOVER.antarctic} over Antarctica (WMO/UNEP, 2022).</p>
      <p><b>Other successes.</b> Scrubbers on power plants and limits on sulfur emissions cut acid rain in North America and Europe. Removing lead from gasoline lowered lead in children’s blood. Reforestation, cleaner engines and recycling reduce impacts too.</p>
      <p><b>Systems are linked</b>. A change in one system ripples through the others: CFCs (made by people) thinned the ozone in the atmosphere, letting more ultraviolet reach living things in the biosphere. Carbon dioxide from burning fossil fuels warms the atmosphere, acidifies the hydrosphere and shifts where plants and animals can live. Models and measurements of these links show which solutions will work.</p>`,
    cam: { target: [ST.ozone - 0.6, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hole', look: {}, scene: 'ozone',
    fig: 'The ozone hole opening and closing',
  },
];

export const PLATES = {
  // 8.1
  ground: { text: 'A landscape cut open: mountains, a river valley and the coast.', facts: () => [] },
  soil: { text: 'Floodplain soil, renewed by each flood: fertile ground for farms.', facts: () => [] },
  aquifer: { text: 'An aquifer: porous rock whose pores hold groundwater.', facts: () => [] },
  seam: { text: 'Coal: the remains of swamp plants, buried and pressed over millions of years. Nonrenewable.', facts: () => [] },
  ore: { text: 'Metal ore, concentrated by hot fluids around old magma. Nonrenewable.', facts: () => [] },
  ocean: { text: 'The coast: fishing, harbors and trade, and storms and rising seas.', facts: () => [] },
  town: { text: 'A town where resources meet: fresh water, fertile soil, a route to the sea.', facts: () => [] },
  river: { text: 'A river: water, transport, power and fertile floods, and the danger of floods.', facts: () => [] },
  well: { text: 'A well drawing groundwater. Pumping faster than rain refills the aquifer lowers the water table.', facts: () => [] },
  // 8.2
  seismo: { text: 'The same seismometer recording quakes of magnitude 6, 7 and 8: each step swings 10 times wider.', facts: s => [['magnitude', `${M.magAt(s.c)}`]] },
  ...Object.fromEntries([6, 7, 8].map(m => [`m${m}`, { text: `Energy released by a magnitude ${m} earthquake, drawn as a volume.`, facts: () => [['vs magnitude 6', `${k(M.energyRatio(6, m))}×`]] }])),
  // 8.3
  ...Object.fromEntries(M.LIFE.map(l => [l.key, { text: `${l.name}: life-cycle greenhouse emissions, from building the plant and getting the fuel to running and dismantling it.`, facts: () => [['g CO₂e per kWh', `${l.g}`], ['hypothetical home', `${F(M.homeTonnes(l.g), 2)} t/yr`]] }])),
  axis3: { text: 'Median life-cycle emissions (IPCC AR5 WG3, Annex III).', facts: () => [] },
  // 8.4
  capacity: { text: 'The most fish the sea can support (made-up number).', facts: () => [['capacity', `${M.FISH.K} thousand t`]] },
  gentle: { text: 'Catching less than the stock can replace: it levels off.', facts: s => [['catch', `${M.FISH.low} a year`], ['stock', `${k(M.at(M.LOW, M.fishY(s.c)))}`]] },
  hard: { text: 'Catching more than the stock can ever replace: it collapses.', facts: s => [['catch', `${M.FISH.high} a year`], ['stock', `${k(M.at(M.HIGH, M.fishY(s.c)))}`], ['gone in year', `${M.collapseYear}`]] },
  // 8.5
  chlorine: { text: 'Chlorine from CFCs in the stratosphere (schematic shape): it rose until the late 1990s and is slowly falling.', facts: () => [['peak', 'late 1990s']] },
  protocol: { text: 'The Montreal Protocol, signed in 1987, phased out CFCs worldwide.', facts: () => [['signed', `${M.MONTREAL}`]] },
  ozone: { text: 'Ozone in the stratosphere over Antarctica, which absorbs harmful ultraviolet light.', facts: () => [] },
  hole: { text: 'The ozone hole that opens each Antarctic spring (size schematic).', facts: () => [['back to 1980 levels', `about ${M.RECOVER.antarctic}`]] },
};
