// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 1,300
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SEASON_EX, R = M.RAIN, H = M.HORIZONS;
const lat = d => `${F(Math.abs(d), 1)}° ${d >= 0 ? 'N' : 'S'}`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Earth systems and resources', sub: 'the rock, soil, air and water that shape where life can live',
    body: `
      <p class="lede">Earth’s surface is shaped by systems that move matter and energy: plates carrying continents, soil building up and washing away, air turning in great cells, water draining through watersheds, and sunlight arriving at a changing angle.</p>
      <p>The globe in the figure shows one of them. Sunlight heats the equator most, so warm air rises there, flows toward the poles high up and sinks near 30°; the spinning Earth turns the air that returns along the surface into the trade winds (blue). Three such cells in each hemisphere decide where rain falls and where deserts lie.</p>
      <p>The chapter starts in the solid Earth, with plate tectonics and the soil that forms on top of it, rises through the layers of the atmosphere and its winds, follows water through watersheds, and ends with the climate patterns these systems produce: the seasons, rain shadows, and the swings of El Niño and La Niña.</p>`,
    cam: { target: [ST.winds + 0.4, 0, 0], az: -14, el: 12, dist: 27 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: 'Earth’s circulation cells',
  },
  {
    kicker: '4.1', title: 'Plate tectonics', sub: 'where plates meet: ridges, trenches, faults',
    body: `
      <p class="lede">Earth’s rigid outer shell, the <b>lithosphere</b>, is broken into plates that move a few centimeters a year over the hot, slowly flowing <b>asthenosphere</b> beneath, driven by convection in the mantle and by the pull of sinking plates.</p>
      <p>What happens at a plate boundary depends on how the two plates move.</p>
      <table class="data">
        <tr><th>boundary</th><th>motion</th><th>what forms</th></tr>
        <tr><td>divergent</td><td>apart</td><td>mid-ocean ridges and sea-floor spreading, rift valleys; volcanoes, earthquakes</td></tr>
        <tr><td>convergent</td><td>together</td><td>subduction zones with trenches and volcanoes, island arcs, or mountain ranges</td></tr>
        <tr><td>transform</td><td>sliding past</td><td>faults and earthquakes, like the San Andreas Fault</td></tr>
      </table>
      <p><b>The figure.</b> At the <b>mid-ocean ridge</b> (left) the plates pull apart and magma (red) rises to fill the gap, making new sea floor. As the rock cools it records Earth’s magnetic field, which has reversed many times, so the sea floor carries matching <b>magnetic stripes</b> on both sides of the ridge. On the right, dense oceanic plate meets a thick, light continent and sinks beneath it: <b>subduction</b>. A deep-ocean <b>trench</b> marks where it goes down, earthquakes start deeper and deeper along the sinking slab, and water driven out of it melts the mantle above, feeding a chain of volcanoes such as the Andes.</p>
      <p>Where two oceanic plates converge, subduction builds a volcanic <b>island arc</b> (Japan, the Aleutians). Where two continents collide, neither sinks and the crust crumples into mountains (the Himalayas). <b>Hot spots</b>, plumes of hot mantle under the middle of a plate, make volcanic island chains such as Hawaii. Most of the world’s volcanoes and large earthquakes ring the Pacific along its subduction zones: the <b>Ring of Fire</b>.</p>
      <p><b>How fast?</b> The Atlantic widens about ${M.SPREAD.rate} cm a year at the Mid-Atlantic Ridge. Sea floor ${k(M.AGE_EX.km)} km from a ridge, carried away at ${M.SPREAD.rate} cm a year, is</p>
      <div class="eq">${tex(String.raw`t = \frac{${k(M.AGE_EX.km)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.SPREAD.rate}\ \text{cm/yr}} = ${M.ageMyr(M.AGE_EX.km)} \times 10^6\ \text{years old}`)}</div>
      <p>In the figure the trench is ${k(M.RIDGE_KM)} km from the ridge, so the sea floor that sinks there is about ${M.TRENCH_AGE} million years old.</p>`,
    cam: { target: [ST.plates - 0.2, -2.2, 0], az: 16, el: 12, dist: 42 }, lit: 'ocean', look: {}, scene: 'plates',
    fig: 'A ridge and a subduction zone',
  },
  {
    kicker: '4.2', title: 'Soil formation and erosion', sub: 'horizons built slowly, lost quickly',
    body: `
      <p class="lede">Soil is a mix of weathered rock, organic matter, water and air. It forms where <b>parent material</b>, the bedrock or sediment beneath, is weathered and organic matter is added from living things.</p>
      <p><b>Weathering</b> breaks rock down. It is physical (ice expanding in cracks, roots prying), chemical (acid rain, carbonic acid dissolving limestone, oxidation) or biological (lichens, burrowing animals). Five factors set what kind of soil forms: parent material, climate, organisms, <b>topography</b> (the slope) and time.</p>
      <p><b>The figure</b> is a typical soil profile. Its layers, the <b>horizons</b>, form as water carries material down:</p>
      <table class="data">
        <tr><th>horizon</th><th>depth (cm)</th><th>what it is</th></tr>
        ${H.map(h => `<tr><td>${h.name.replace(' horizon', '')}</td><td>${h.top}–${h.bot}</td><td>${h.what}</td></tr>`).join('')}
      </table>
      <p>Soil forms slowly: it can take up to ${k(M.FORM.years)} years to form ${M.FORM.cm} cm of topsoil. It can be lost far faster.</p>
      <p><b>Erosion</b> is the removal of soil by water and wind, which deposit it elsewhere, often as sediment in streams. On the grassed half of the figure, rain soaks in (blue) and roots hold the soil; on the bare half it runs off and carries topsoil (red) to the stream. Tilling, overgrazing, deforestation and construction all leave soil bare. Windbreaks, contour plowing, terracing, no-till farming and keeping a cover crop all slow erosion.</p>
      <p><b>Example</b> (hypothetical rates). A hectare of topsoil 1 cm deep, at a bulk density of ${M.EROSION.density} g/cm³, has a mass of</p>
      <div class="eq">${tex(String.raw`10^8\ \text{cm}^2 \times 1\ \text{cm} \times ${M.EROSION.density}\ \text{g/cm}^3 = ${M.EROSION.density} \times 10^8\ \text{g} = ${M.T_PER_CM}\ \text{t}`)}</div>
      <p>Bare ground losing ${M.EROSION.bare} t/ha a year loses that centimeter in ${M.YEARS_PER_CM.bare} years; with grass cover, losing ${M.EROSION.grass} t/ha a year, it would take ${M.YEARS_PER_CM.grass} years.</p>`,
    cam: { target: [ST.soil + 0.6, -1.4, 0], az: 24, el: 18, dist: 30 }, lit: 'erosion', look: {}, scene: 'soil',
    fig: 'A soil profile',
  },
  {
    kicker: '4.3', title: 'Soil composition and properties', sub: 'the texture triangle, water and fertility',
    body: `
      <p class="lede">The mineral part of a soil is a mix of three particle sizes. Their proportions, the soil’s <b>texture</b>, set how much water it holds, how fast water drains through it and how well it feeds plants.</p>
      <table class="data">
        <tr><th>particle</th><th>diameter (mm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p><b>The soil texture triangle</b> lets you identify and compare soil types from their percentages of clay, silt and sand. A soil is one point: read clay straight across to the left side, silt up along the lines parallel to the left side to the right side, and sand down along the lines parallel to the right side to the base. The three always add to 100%. The point in the figure tours the triangle; the jar beside it shows the same sample settled in water, sand at the bottom (it sinks first), then silt, then clay.</p>
      <p>A soil of ${M.TOUR[0][0]}% sand, ${M.TOUR[0][1]}% silt and ${M.TOUR[0][2]}% clay falls in <b>${M.texture(...M.TOUR[0])}</b>. <b>Loam</b> is a blend of clay, silt and sand that can support a variety of crops.</p>
      <p><b>Water.</b> <b>Porosity</b> is the share of a soil’s volume that is pore space; <b>permeability</b> is how easily water moves through those pores. Sandy soil has large pores: water infiltrates and drains quickly, so it holds little for plants and loses nutrients to leaching. Clay has tiny pores: it drains slowly, holds water tightly and can become waterlogged. Loam balances the two. Soil with more organic matter holds more water.</p>
      <p><b>Fertility</b> is a soil’s ability to support plant growth. Clay particles and humus carry negative charges that hold nutrient cations such as K<sup>+</sup>, Ca<sup>2+</sup> and Mg<sup>2+</sup> (<b>cation exchange</b>), so clay-rich and organic soils tend to be fertile. Erosion, leaching and harvesting crops deplete nutrients. Soil tests measure pH, nitrate, phosphate and potassium, how fast water percolates, and how much water the soil holds.</p>`,
    cam: { target: [ST.texture + 0.5, -0.5, 0], az: 0, el: 4, dist: 36 }, lit: 'sample', look: {}, scene: 'texture',
    fig: 'The soil texture triangle',
  },
  {
    kicker: '4.4', title: 'Earth’s atmosphere', sub: 'its gases and its layers',
    body: `
      <p class="lede">The atmosphere is a thin layer of gases held by gravity. Dry air is ${M.AIR[0][2]}% nitrogen, ${M.AIR[1][2]}% oxygen and ${M.AIR[2][2]}% argon by volume, with carbon dioxide at about ${M.CO2_PPM} parts per million (0.04%). Water vapor varies from almost none to about 4%.</p>
      <p>The layers are named by how temperature changes with height (the black curve):</p>
      <table class="data">
        <tr><th>layer</th><th>altitude (km)</th><th>temperature</th><th>what happens there</th></tr>
        <tr><td>troposphere</td><td>0–${M.LAYERS[0].hi}</td><td>falls with height</td><td>weather; most of the air’s mass and nearly all its water vapor</td></tr>
        <tr><td>stratosphere</td><td>${M.LAYERS[1].lo}–${M.LAYERS[1].hi}</td><td>rises with height</td><td>the ozone layer absorbs ultraviolet light</td></tr>
        <tr><td>mesosphere</td><td>${M.LAYERS[2].lo}–${M.LAYERS[2].hi}</td><td>falls with height</td><td>the coldest layer; meteors burn up</td></tr>
        <tr><td>thermosphere</td><td>above ${M.LAYERS[3].lo}</td><td>rises with height</td><td>absorbs X-rays and far ultraviolet; auroras</td></tr>
      </table>
      <p>Above the thermosphere the thin <b>exosphere</b> fades into space. The boundaries vary: the troposphere is thicker over the equator than over the poles.</p>
      <p><b>Why the zigzag?</b> The troposphere is heated from below, by the ground, so it cools upward, by about ${M.LAPSE} °C per km in the standard atmosphere. In the stratosphere, ozone (O<sub>3</sub>, ${M.OZONE.lo}–${M.OZONE.hi} km, blue) absorbs ultraviolet light and warms the air, so temperature rises again. The mesosphere has little to absorb sunlight and cools upward. In the thermosphere the few molecules there absorb the Sun’s most energetic radiation and reach very high temperatures.</p>
      <p>The ozone layer protects life from ultraviolet radiation that damages DNA. The greenhouse gases of the troposphere, water vapor, CO<sub>2</sub>, methane and others, keep Earth’s surface warm enough for life.</p>`,
    cam: { target: [ST.atmos - 0.4, -0.1, 0], az: 0, el: 4, dist: 46 }, lit: 'tcurve', look: {}, scene: 'atmos',
    fig: 'Temperature through the atmosphere',
  },
  {
    kicker: '4.5', title: 'Global wind patterns', sub: 'uneven heating and a spinning Earth',
    body: `
      <p class="lede">Global winds start with sunlight. It is most intense at the equator, so air there is heated most, becomes less dense and rises; air at the poles is cold and dense and sinks. Air flows from high pressure to low to even out the difference.</p>
      <p><b>Three cells in each hemisphere.</b> At the equator warm, moist air rises, cools and drops its water as heavy rain: tropical rainforests. Aloft it flows toward the poles and sinks near 30° N and S as dry air, so many of the world’s great deserts lie near 30° (the Sahara, the Arabian, the Australian). This loop is the <b>Hadley cell</b> (red). Near 60° air rises again, bringing rain, and at the poles it sinks: the <b>polar cell</b>. Between them the <b>Ferrel cell</b> turns the other way.</p>
      <p><b>The Coriolis effect.</b> Earth spins eastward, so air moving across its surface is deflected to the right in the Northern Hemisphere and to the left in the Southern. Air returning to the equator along the surface is turned into the <b>trade winds</b>, blowing from the northeast (south of the equator, the southeast). Air flowing poleward between 30° and 60° becomes the <b>westerlies</b>; air leaving the poles becomes the <b>polar easterlies</b>.</p>
      <table class="data">
        <tr><th>latitude</th><th>surface wind</th><th>air</th><th>climate</th></tr>
        <tr><td>0°</td><td>calm (the doldrums)</td><td>rising</td><td>wet</td></tr>
        <tr><td>0–30°</td><td>trade winds</td><td></td><td></td></tr>
        <tr><td>30°</td><td>calm</td><td>sinking</td><td>dry</td></tr>
        <tr><td>30–60°</td><td>westerlies</td><td></td><td></td></tr>
        <tr><td>60°</td><td></td><td>rising</td><td>wet</td></tr>
        <tr><td>60–90°</td><td>polar easterlies</td><td></td><td></td></tr>
      </table>
      <p>These winds carry heat from the tropics toward the poles, drive the surface ocean currents, and decide where it rains, so they shape the pattern of biomes.</p>`,
    cam: { target: [ST.winds + 0.9, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: 'Atmospheric circulation cells',
  },
  {
    kicker: '4.6', title: 'Watersheds', sub: 'all the land that drains to one place',
    body: `
      <p class="lede">A <b>watershed</b> (drainage basin) is all the land that drains into one body of water: a stream, a river, a lake or a bay. Its edges are the <b>divides</b>, ridge tops where rain falling on one side flows to one outlet and rain on the other side to another.</p>
      <p><b>The figure.</b> Raindrops follow the steepest way downhill. Every drop inside the red divides ends up in the stream and leaves through the lake at the outlet; a drop that lands just beyond a divide drains to the next watershed.</p>
      <p>Watersheds nest: small ones drain into larger ones. The Chesapeake Bay’s covers about ${k(M.CHESAPEAKE.mi2)} square miles in six states and Washington, D.C.</p>
      <p><b>What shapes a watershed.</b> Its area, length and slope, its soils and its vegetation set how fast water reaches the stream. Steep, bare or paved ground sends water off quickly as runoff, with sediment and pollutants; forest and wetlands slow it, filter it and let it soak in to recharge groundwater.</p>
      <p><b>Human activity anywhere in a watershed reaches its outlet.</b> Fertilizer and manure from farms carry nitrogen and phosphorus downstream (feeding algal blooms in the bay); clearing forests and paving land for cities add sediment and make floods peak higher and faster; mining and industry add toxic metals.</p>
      <p><b>Example</b> (hypothetical). ${F(M.STORM.cm)} cm of rain falls on a ${M.STORM.km2} km² watershed:</p>
      <div class="eq">${tex(String.raw`${M.STORM.km2}\ \text{km}^2 \times 10^6\ \tfrac{\text{m}^2}{\text{km}^2} \times ${M.STORM.cm / 100}\ \text{m} = ${k(M.STORM_M3)}\ \text{m}^3`)}</div>
      <p>If ${pct(M.STORM.runoff)} runs off rather than soaking in, ${k(M.STORM_RUNOFF)} m³ reaches the stream.</p>`,
    cam: { target: [ST.shed, 0.3, 0.4], az: 12, el: 36, dist: 34 }, lit: 'divide', look: {}, scene: 'shed',
    fig: 'A watershed and its divides',
  },
  {
    kicker: '4.7', title: 'Solar radiation and Earth’s seasons', sub: 'the angle of the light, and the tilt of the axis',
    body: `
      <p class="lede"><b>Insolation</b> is the solar radiation reaching Earth’s surface. It is most intense where the Sun is high overhead, and weaker toward the poles.</p>
      <p><b>Angle.</b> A beam of sunlight that strikes the ground straight on lights the smallest patch. When the Sun is lower, the same beam spreads over a larger patch (the inset), and it passes through more atmosphere on the way. The energy per square meter falls in proportion to the sine of the Sun’s height. At the top of the atmosphere, face on, sunlight delivers about ${k(M.SOLAR)} W/m².</p>
      <p><b>Seasons.</b> Earth’s axis is tilted ${M.TILT}° and keeps pointing the same way in space as Earth orbits the Sun (the red axis). Around the June solstice the Northern Hemisphere leans toward the Sun: the Sun stands high at noon, days are long, and it is summer there and winter in the south. Six months later the south leans toward the Sun. At the equinoxes neither does, and the Sun is overhead at the equator.</p>
      <p>Noon Sun height at latitude <i>φ</i>, when the Sun is overhead at latitude <i>δ</i>, is 90° − |<i>φ</i> − <i>δ</i>|. At ${M.SUN.lat}° N:</p>
      <table class="data">
        <tr><th>date</th><th>Sun overhead at</th><th>noon Sun height</th><th>energy per m² of ground</th></tr>
        ${S.map(x => `<tr><td>${x.n}</td><td>${x.d ? lat(x.d) : '0° (equator)'}</td><td>${F(x.e)}°</td><td>${pct(x.i)} of face on</td></tr>`).join('')}
      </table>
      <p>Distance does not cause the seasons: Earth is closest to the Sun in early January (about ${M.ORBIT.peri} million km) and farthest in early July (about ${M.ORBIT.aph} million km), during the northern winter and summer.</p>`,
    cam: { target: [ST.sun + 4.6, -0.2, 0], az: 0, el: 30, dist: 54 }, lit: 'axis', look: {}, scene: 'sun',
    fig: 'The seasons',
  },
  {
    kicker: '4.8', title: 'Earth’s geography and climate', sub: 'mountains, oceans and the rain shadow',
    body: `
      <p class="lede"><b>Weather</b> is the state of the atmosphere over hours and days; <b>climate</b> is its long-term pattern of temperature and precipitation. Climate depends on latitude, the global winds, ocean currents, distance from the sea, elevation and landforms.</p>
      <p><b>The rain shadow.</b> Moist air from the ocean, pushed against a mountain range, is forced up the <b>windward</b> side. Rising air expands and cools; when it cools to its dew point its water vapor condenses into cloud and falls as rain or snow. Having lost its moisture, the air sinks down the <b>leeward</b> side, is compressed and warms, and the land beyond is dry: a desert in the mountains’ rain shadow, like the Great Basin east of the Sierra Nevada, or the Patagonian steppe east of the Andes.</p>
      <p><b>The figure</b> uses typical rates: unsaturated air cools about ${R.dry} °C per km as it rises; once cloud forms, condensation releases heat and it cools only about ${R.wet} °C per km. Air at ${R.T0} °C at sea level reaches cloud base at ${R.base} km:</p>
      <div class="eq">${tex(String.raw`${R.T0} - ${R.dry}(${R.base}) - ${R.wet}(${R.peak - R.base}) = ${F(M.SUMMIT_T, 0)}\ ^\circ\text{C at the ${R.peak} km summit}`)}</div>
      <p>Sinking dry, it warms ${R.dry} °C per km all the way down: ${F(M.SUMMIT_T, 0)} + ${R.dry * R.peak} = ${M.LEE_T} °C back at sea level, warmer and much drier than it started.</p>
      <p><b>Oceans.</b> Water has a high specific heat, about ${M.HEAT.water} J/(g·°C) against about ${M.HEAT.soil} for dry soil, so it warms and cools slowly: coasts have milder summers and winters than continental interiors at the same latitude. Ocean currents move heat too: the Gulf Stream carries warm water north and keeps western Europe mild for its latitude.</p>
      <p><b>Elevation.</b> Air cools with height, so mountain climates are cooler than the lowlands around them.</p>`,
    cam: { target: [ST.shadow, 1.0, 0], az: 8, el: 10, dist: 42 }, lit: 'parcel', look: {}, scene: 'shadow',
    fig: 'A rain shadow',
  },
  {
    kicker: '4.9', title: 'El Niño and La Niña', sub: 'the Pacific’s swings, and the world’s weather',
    body: `
      <p class="lede"><b>El Niño–Southern Oscillation</b> (ENSO) is a natural cycle of the tropical Pacific: every 2 to 7 years its winds and surface waters swing from one pattern to another, and weather around the world changes with them.</p>
      <p><b>A normal (neutral) year.</b> The trade winds blow from east to west along the equator and pile warm surface water up in the western Pacific, near Indonesia and Australia. There the boundary between warm surface water and cold deep water, the <b>thermocline</b>, lies about ${M.WEST_M} m down; off South America it is only about ${M.EAST_M} m deep. Off Peru, as the wind pushes surface water away, cold, nutrient-rich water <b>upwells</b> from below and supports some of the richest fisheries on Earth. Warm water in the west feeds rising air and heavy rain.</p>
      <p><b>El Niño.</b> The trade winds weaken, or even reverse. Warm water spreads east across the Pacific and the thermocline flattens, so upwelling off South America brings up only warm water. Fisheries collapse; Peru and Ecuador get floods; Indonesia and Australia get drought and wildfires; the southern United States tends to have a wetter winter. Global average temperature rises for a while.</p>
      <p><b>La Niña</b> is the opposite: stronger trade winds, colder water and more upwelling in the east, heavier rain in the west, and often drought across the southern United States.</p>
      <p>NOAA declares El Niño conditions when sea-surface temperature in the central equatorial Pacific (the Niño 3.4 region) runs at least ${M.ENSO.thr} °C above average, and La Niña when it runs at least ${M.ENSO.thr} °C below. The figure cycles through neutral, El Niño, neutral and La Niña.</p>`,
    cam: { target: [ST.enso + 0.5, -0.4, 0], az: 12, el: 12, dist: 42 }, lit: 'warm', look: {}, scene: 'enso',
    fig: 'The equatorial Pacific',
  },
];

const samp = s => M.pctRound(M.sample(s.c));
const day = s => M.dayOf(s.c);
export const PLATES = {
  // 4.1
  ocean: { text: 'Oceanic lithosphere: basalt made at the ridge, older and colder (and deeper) the farther it has traveled. At the trench it is dense enough to sink into the mantle.', facts: () => [['ridge to trench', `${k(M.RIDGE_KM)} km`], ['age at the trench', `${M.TRENCH_AGE} million years`]] },
  west: { text: 'The plate on the far side of the ridge, moving away at the same rate. Its magnetic stripes mirror those on the near side.', facts: () => [['spreading', `${M.SPREAD.rate} cm/yr`]] },
  cont: { text: 'Continental crust is thicker and less dense than oceanic crust, so where the two converge the oceanic plate sinks beneath it. Melt rising from the slab builds volcanoes on the continent’s edge.', facts: () => [] },
  mantle: { text: 'The asthenosphere: solid rock hot enough to flow very slowly. Convection here carries heat out of Earth and moves the plates above.', facts: () => [] },
  sea: { text: 'The ocean over the plates. It is shallowest over the young, warm ridge and deepest at the trench.', facts: () => [] },
  ridge: { text: 'A divergent boundary. Magma rises into the gap as the plates separate and cools into new sea floor, recording the magnetic field of the time.', facts: () => [['type', 'divergent']] },
  melt: { text: 'Water squeezed out of the sinking plate lowers the melting point of the mantle above it. The magma rises to feed the volcanoes.', facts: () => [['type', 'convergent']] },
  quakes: { text: 'Earthquakes happen where the plates grind past each other, deeper and deeper along the sinking slab.', facts: () => [] },
  motion: { text: 'The plates move a few centimeters a year: slowly, but over millions of years enough to open and close oceans.', facts: () => [['example', `${k(M.AGE_EX.km)} km in ${M.ageMyr(M.AGE_EX.km)} million years`]] },
  // 4.2
  ...Object.fromEntries(H.map(h => [h.key, { text: `${h.name}: ${h.what}.`, facts: () => [['depth', `${h.top}–${h.bot} cm`]] }])),
  grass: { text: 'Plant cover protects soil: leaves break the impact of raindrops, roots bind the soil, and dead plant matter adds humus.', facts: () => [['erosion, grassed', `${M.EROSION.grass} t/ha/yr`]] },
  rain: { text: 'Rain either infiltrates the soil or runs off over its surface. Bare, compacted or paved ground sends more of it off as runoff.', facts: () => [] },
  infil: { text: 'Water soaking down carries dissolved minerals and fine clay out of the upper horizons (leaching) and deposits them in the B horizon.', facts: () => [] },
  erosion: { text: 'Topsoil carried away by runoff from bare ground. The A horizon, the most fertile layer, goes first.', facts: () => [['bare ground', `${M.EROSION.bare} t/ha/yr`], ['1 cm of topsoil lost in', `${M.YEARS_PER_CM.bare} years`]] },
  stream: { text: 'Eroded soil becomes sediment: it clouds the water, buries the gravel where fish spawn, and carries nutrients and pesticides with it.', facts: () => [] },
  // 4.3
  triangle: { text: 'The USDA soil texture triangle. Each side is one particle size from 0 to 100%; every point inside is one mix of the three.', facts: () => [] },
  classes: { text: 'The twelve texture classes, from sand to clay. Loam sits in the middle: a blend of sand, silt and clay.', facts: () => [] },
  sample: { text: 'The sample’s point. Read clay straight across to the left side, silt along the lines parallel to the left side, and sand along the lines parallel to the right side.', facts: s => { const [a, b, c] = samp(s); return [['sand', `${a}%`], ['silt', `${b}%`], ['clay', `${c}%`], ['class', M.texture(a, b, c)]]; } },
  jar: { text: 'A jar test: shake soil in water and let it settle. Sand sinks in about a minute, silt in hours, clay can take a day or more.', facts: () => [] },
  sandL: { text: 'Sand: the largest grains, 0.05 to 2 mm. Large pores: water drains fast and few nutrients are held.', facts: s => [['share', `${samp(s)[0]}%`]] },
  siltL: { text: 'Silt: 0.002 to 0.05 mm, between sand and clay in every property.', facts: s => [['share', `${samp(s)[1]}%`]] },
  clayL: { text: 'Clay: below 0.002 mm. Tiny pores hold water tightly and drain slowly; charged surfaces hold nutrient cations.', facts: s => [['share', `${samp(s)[2]}%`]] },
  // 4.4
  ...Object.fromEntries(M.LAYERS.map(L => [L.key, { text: `${L.name}: from about ${L.lo} to ${L.hi} km${L.key === 'thermo' ? ' and above' : ''}; temperature ${L.trend}.`, facts: () => [['altitude', `${L.lo}–${L.hi} km`], ['top of layer', `${F(M.tempAt(L.hi), 0)} °C`]] }])),
  ozone: { text: 'The ozone layer, where O₃ is concentrated. It absorbs most of the Sun’s ultraviolet radiation, which warms the stratosphere and shields life below.', facts: () => [['altitude', `${M.OZONE.lo}–${M.OZONE.hi} km`]] },
  tcurve: { text: 'Temperature against altitude in the U.S. Standard Atmosphere (1976). Each change of direction marks the edge of a layer.', facts: () => [['sea level', `${M.PROFILE[0][1]} °C`], ['tropopause', `${M.PROFILE[1][1]} °C at ${M.PROFILE[1][0]} km`], ['mesopause', `${M.PROFILE[7][1]} °C at ${M.PROFILE[7][0]} km`]] },
  probe: { text: 'A reading at one altitude, as a balloon or rocket would take it on the way up.', facts: s => { const z = M.altitude(s.c); return [['altitude', `${F(z, 0)} km`], ['temperature', `${F(M.tempAt(z), 0)} °C`], ['layer', M.layerAt(z).name.toLowerCase()]]; } },
  n2: { text: 'Nitrogen, N₂: most of the air, and chemically unreactive. Bacteria fix it into forms living things can use.', facts: () => [['share of dry air', `${M.AIR[0][2]}%`]] },
  o2: { text: 'Oxygen, O₂, made by photosynthesis and used in respiration and combustion.', facts: () => [['share of dry air', `${M.AIR[1][2]}%`]] },
  ar: { text: 'Argon, an inert gas, makes up almost all of the last 1%. Carbon dioxide is a tiny share but a strong greenhouse gas.', facts: () => [['argon', `${M.AIR[2][2]}%`], ['CO₂', `about ${M.CO2_PPM} ppm`]] },
  // 4.5
  globe: { text: 'Earth, heated most strongly at the equator, where sunlight arrives nearly straight on, and spinning eastward.', facts: () => [] },
  hadley: { text: 'The Hadley cells: air rising at the equator, flowing poleward aloft, sinking near 30° and returning along the surface as the trade winds.', facts: s => { const p = M.hadleyPhase(M.frac(s.c / M.WIND.run)); return [['parcel', `${F(p.lat, 0)}° N`], ['now', p.stage]]; } },
  ferrel: { text: 'The Ferrel cells, between 30° and 60°: driven by the cells on either side, sinking at 30° and rising at 60°.', facts: () => [] },
  polar: { text: 'The polar cells: cold, dense air sinking over the poles and spreading toward 60°, where it meets milder air and rises.', facts: () => [] },
  trades: { text: 'The trade winds: surface air flowing back to the equator, turned west by the Coriolis effect. From the northeast in the north, the southeast in the south.', facts: () => [['latitudes', '0–30°']] },
  westerlies: { text: 'The westerlies: surface air flowing poleward between 30° and 60°, turned east. They carry weather across North America and Europe from west to east.', facts: () => [['latitudes', '30–60°']] },
  easterlies: { text: 'The polar easterlies: cold air flowing away from the poles, turned west.', facts: () => [['latitudes', '60–90°']] },
  // 4.6
  land: { text: 'The land surface. Water always moves downhill, so the shape of the land decides where every drop goes.', facts: () => [] },
  streamS: { text: 'The stream and the lake at the outlet: every drop that falls inside the divides passes through here.', facts: () => [['storm runoff (hypothetical)', `${k(M.STORM_RUNOFF)} m³`]] },
  divide: { text: 'The divides: the ridge lines that bound the watershed. Rain falling on either side drains to a different outlet.', facts: () => [] },
  inside: { text: 'Rain inside the divides. Whatever it picks up on the way, soil, fertilizer, oil from roads, ends up at the outlet.', facts: () => [] },
  outside: { text: 'Rain just beyond a divide flows the other way, into a neighboring watershed.', facts: () => [] },
  // 4.7
  sunS: { text: 'The Sun. Its light reaches Earth as nearly parallel rays.', facts: () => [['at the top of the atmosphere', `${k(M.SOLAR)} W/m²`]] },
  orbit: { text: 'Earth’s orbit is nearly circular. Earth is closest to the Sun in early January, so distance cannot explain the seasons.', facts: () => [['closest', `${M.ORBIT.peri} million km`], ['farthest', `${M.ORBIT.aph} million km`]] },
  earth: { text: 'Earth with its equator, tropics and polar circles. The tropics mark how far north and south the Sun can be overhead.', facts: s => [['date', M.dateOf(day(s))]] },
  axis: { text: `Earth’s axis, tilted ${M.TILT}° and always pointing the same way. The red dot marks where the Sun is straight overhead.`, facts: s => { const d = M.decl(day(s)); return [['date', M.dateOf(day(s))], ['Sun overhead at', lat(d)]]; } },
  rays: { text: 'Sunlight arriving from the Sun.', facts: () => [] },
  ground: { text: `Flat ground at ${M.SUN.lat}° N.`, facts: s => [['noon Sun height', `${F(M.noonElev(M.SUN.lat, M.decl(day(s))))}°`]] },
  beam: { text: 'A beam of sunlight of fixed width: the same energy, whatever the date.', facts: () => [] },
  patch: { text: 'The ground the beam lights. Its area is 1/sin of the Sun’s height times the beam’s, so the energy per square meter is sin of the Sun’s height times the face-on value.', facts: s => { const e = M.noonElev(M.SUN.lat, M.decl(day(s))); return [['patch / beam', F(1 / M.intensity(e), 2)], ['energy per m²', `${pct(M.intensity(e))} of face on`]]; } },
  // 4.8
  sea2: { text: 'The ocean, where the air picks up its water vapor.', facts: () => [] },
  range: { text: 'A mountain range across the prevailing wind, forcing the air to rise over it.', facts: () => [['height', `${R.peak} km`]] },
  forest: { text: 'The windward slope gets the rain, and supports forest.', facts: () => [] },
  cloud: { text: 'Cloud forms where rising air has cooled enough for its water vapor to condense.', facts: () => [['cloud base', `${R.base} km`]] },
  rainR: { text: 'Rain on the windward side: the water the air carried from the ocean.', facts: () => [] },
  parcel: { text: 'A parcel of air. Rising, it expands and cools; once saturated it cools more slowly, because condensation releases heat. Sinking, it is compressed and warms.', facts: s => { const x = M.parcelX(M.frac(s.c / R.run)); return [['height of the ground', `${F(M.ground(x), 1)} km`], ['temperature', `${F(M.parcelT(x), 0)} °C`]]; } },
  // 4.9
  cold: { text: 'Cold water below the thermocline: dense and rich in nutrients from the decay of sinking organic matter.', facts: () => [] },
  warm: { text: 'The warm surface layer. Trade winds pile it up in the west; when they weaken, it spreads east.', facts: s => { const e = M.enso(s.c); return [['Niño 3.4 anomaly (model)', `${M.anomaly(e) >= 0 ? '+' : '−'}${F(Math.abs(M.anomaly(e)))} °C`], ['state', M.phase(M.anomaly(e))]]; } },
  thermocline: { text: 'The thermocline, where temperature drops quickly with depth. It tilts up toward the east in a normal year and flattens in El Niño.', facts: s => { const e = M.enso(s.c); return [['west', `${k(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`], ['east', `${k(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`]]; } },
  asia: { text: 'Indonesia and northern Australia: rainy when warm water lies nearby, in drought during El Niño.', facts: () => [] },
  samerica: { text: 'Peru and Ecuador: normally dry, with cold upwelling offshore; flooded in El Niño years.', facts: () => [] },
  tradesE: { text: 'The trade winds, blowing east to west along the equator. They weaken in El Niño and strengthen in La Niña.', facts: s => [['strength', `${pct(Math.max(0, M.trades(M.enso(s.c))))} of normal`]] },
  upwell: { text: 'Upwelling off South America: as surface water is pushed west, cold, nutrient-rich water rises to replace it, feeding plankton and the anchovy fishery.', facts: () => [] },
  storms: { text: 'Rising air and heavy rain sit over the warmest water. In El Niño they move east to the central Pacific.', facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/earthsystems.mjs
