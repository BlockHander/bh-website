// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 21,000
const pct = x => `${Math.round(x * 100)}%`;
const hr = h => `${h % 12 === 0 ? 12 : Math.floor(h % 12)}${h % 1 ? ':30' : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const I = M.INV, R = M.RADON, A = M.ACID, N = M.NOISE;

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Atmospheric pollution', sub: 'smog, inversions and acid rain',
    body: `
      <p class="lede">Air pollution is any substance in the air at a level high enough to harm people, other living things or materials. Most of it comes from burning fuel: coal in power plants, gasoline and diesel in vehicles.</p>
      <p>In the figure a coal-fired power plant and a car release gases and particles. Some are harmful as they leave the smokestack or tailpipe. Others change in the air: downwind, in sunlight and moist air, sulfur dioxide becomes droplets of sulfuric acid and nitrogen dioxide helps make ozone (red).</p>
      <p>The chapter follows those pollutants. It sorts them into primary and secondary, shows how sunlight makes photochemical smog, how a layer of warm air traps it, and how particles and indoor pollutants such as radon harm health. Then it turns to the devices and laws that reduce emissions, to acid rain, and to noise.</p>`,
    cam: { target: [ST.stack + 1.2, 4.4, 0], az: 12, el: 10, dist: 54 }, lit: 'plant', look: {}, scene: 'stack',
    fig: 'Pollutants from a plant and a car',
  },
  {
    kicker: '7.1', title: 'Introduction to air pollution', sub: 'primary and secondary pollutants, and the Clean Air Act',
    body: `
      <p class="lede">A <b>primary pollutant</b> is released directly into the air from a natural or human source. A <b>secondary pollutant</b> forms when primary pollutants react with one another or with other substances in the air, such as water, oxygen or sunlight.</p>
      <p><b>Burning fossil fuels.</b> Coal combustion releases carbon dioxide, sulfur dioxide, toxic metals such as mercury, and particulates. Burning any fossil fuel releases nitrogen oxides (NO<sub>x</sub>), carbon monoxide, hydrocarbons and particulate matter. Sulfur dioxide comes from sulfur in the fuel: coal above all, and diesel.</p>
      <p>Nitrogen oxides lead to ozone and photochemical smog, and turn into nitric acid in the atmosphere, causing acid rain. In the figure, NO<sub>2</sub> becomes ozone (O<sub>3</sub>) and SO<sub>2</sub> becomes sulfuric acid (H<sub>2</sub>SO<sub>4</sub>) downwind: both are secondary.</p>
      <table class="data">
        <tr><th>pollutant</th><th>kind</th><th>main sources</th></tr>
        <tr><td>CO<sub>2</sub>, CO</td><td>primary</td><td>combustion of fossil fuels and wood</td></tr>
        <tr><td>SO<sub>2</sub></td><td>primary</td><td>coal, diesel; volcanoes</td></tr>
        <tr><td>NO<sub>x</sub></td><td>primary</td><td>vehicles, power plants; lightning</td></tr>
        <tr><td>particulates</td><td>primary</td><td>combustion, dust; wildfires</td></tr>
        <tr><td>O<sub>3</sub> near the ground</td><td>secondary</td><td>NO<sub>x</sub> and VOCs in sunlight</td></tr>
        <tr><td>H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub></td><td>secondary</td><td>SO<sub>2</sub> and NO<sub>x</sub> with water and oxygen</td></tr>
      </table>
      <p><b>The Clean Air Act</b> (${M.CAA_YEAR}) lets the Environmental Protection Agency (EPA) set air-quality standards for six <b>criteria pollutants</b>: ${M.CRITERIA.join(', ')}. Under it the EPA phased lead out of gasoline, and the lead in U.S. air fell by about ${pct(M.LEAD_DROP)} between 1980 and 2023.</p>`,
    cam: { target: [ST.stack + 1.4, 4.6, 0], az: -6, el: 8, dist: 50 }, lit: 'sulf', look: {}, scene: 'stack',
    fig: 'Primary and secondary pollutants',
  },
  {
    kicker: '7.2', title: 'Photochemical smog', sub: 'nitrogen oxides, VOCs and sunlight make ozone',
    body: `
      <p class="lede"><b>Photochemical smog</b> forms when nitrogen oxides and volatile organic compounds react in heat and sunlight. Its main product is ozone near the ground, with other irritants such as peroxyacyl nitrates (PANs).</p>
      <p><b>Volatile organic compounds</b> (VOCs) are carbon compounds that evaporate at room temperature: gasoline, formaldehyde, paint solvents. Trees are a natural source.</p>
      <p><b>The reactions.</b> Sunlight (wavelengths below about ${M.WAVE.NO2} nm) splits nitrogen dioxide, and the free oxygen atom joins an O<sub>2</sub> molecule:</p>
      <div class="eq">${tex(String.raw`\mathrm{NO_2} \xrightarrow{\text{sunlight}} \mathrm{NO + O} \qquad \mathrm{O + O_2 \rightarrow O_3}`)}</div>
      <p>Alone, that makes little ozone, because the NO destroys it as fast as it forms (upper lane):</p>
      <div class="eq">${tex(String.raw`\mathrm{NO + O_3 \rightarrow NO_2 + O_2}`)}</div>
      <p>With VOCs, sunlight makes VOC radicals (RO<sub>2</sub>) that turn NO back into NO<sub>2</sub> without using ozone (lower lane). Each pass of the cycle now leaves an ozone molecule behind, and ozone builds up.</p>
      <div class="eq">${tex(String.raw`\mathrm{RO_2 + NO \rightarrow RO + NO_2}`)}</div>
      <p><b>Where and when.</b> Smog is worst in cities, with many vehicles, on hot, sunny, still days. It causes respiratory problems, worsens asthma, irritates the eyes, and damages plant leaves, lowering crop yields. It is reduced by cutting emissions of nitrogen oxides and VOCs.</p>
      <p>Ozone high in the stratosphere shields life from ultraviolet light (Unit 9). Near the ground the same molecule is a pollutant.</p>`,
    cam: { target: [ST.smog - 0.6, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'laneB', look: {}, scene: 'smog',
    fig: 'Ozone made and destroyed',
  },
  {
    kicker: '7.2', title: 'A smoggy day', sub: 'NO in the morning, ozone in the afternoon',
    body: `
      <p class="lede">On a sunny day in a city, the pollutants of photochemical smog peak one after another.</p>
      <p>The graph is a hypothetical summer day with the typical shape. <b>Nitric oxide</b> (NO) from tailpipes peaks in the morning rush hour, about ${hr(M.PEAK.NO)}. As it reacts with oxygen in the air, <b>nitrogen dioxide</b> peaks a few hours later, about ${hr(M.PEAK.NO2)}. <b>Ozone</b> builds as sunlight strengthens and NO<sub>2</sub> accumulates, and peaks in mid-afternoon, about ${hr(M.PEAK.O3)}, here at ${M.O3_PEAK} ppb, above the EPA’s standard of ${M.O3_STD} ppb.</p>
      <p>After sunset no more ozone is made, and the evening’s NO destroys what is left (NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub>), so ozone falls overnight.</p>
      <p>Ozone levels are higher in summer than in winter, because there is more sunlight and heat to drive the reactions.</p>`,
    cam: { target: [ST.day, 0.2, 0], az: 0, el: 4, dist: 36 }, lit: 'dO3', look: {}, scene: 'day',
    fig: 'Smog over a day',
  },
  {
    kicker: '7.3', title: 'Thermal inversion', sub: 'warm air over cool air traps pollution',
    body: `
      <p class="lede">Normally the air cools with height, by about ${I.lapse} °C per kilometer on average. Air warmed at the ground rises, carrying pollutants up and spreading them out.</p>
      <p>In a <b>thermal inversion</b> that gradient is reversed near the ground: the air at the surface is cooler than the air above it. Cool air is denser than warm air, so it cannot rise through the warm layer, which acts as a lid. Smog and particulates are trapped near the ground, where people breathe them.</p>
      <p>In the figure’s hypothetical profile the inversion is at its strongest when the ground is ${F(M.T_SURF, 0)} °C and the air at ${I.top} m is ${F(M.T_TOP)} °C: warmer above. The smoke rises no higher than the top of the inversion. When the inversion weakens, the profile tilts back and the smoke rises freely.</p>
      <p><b>Causes.</b> On clear, calm nights the ground loses heat quickly and cools the air touching it. Cold air also drains into valleys. Cities in valleys or basins ringed by mountains, such as Los Angeles, Mexico City and Salt Lake City, have frequent inversions. Sunlight warming the ground, or wind, breaks them up.</p>
      <p><b>Effects.</b> Trapped pollution causes respiratory problems. In London in December ${M.LONDON.year}, an inversion held coal smoke over the city for ${M.LONDON.days} days, and about ${k(M.LONDON.deaths)} people died.</p>`,
    cam: { target: [ST.inv - 1.0, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'warm', look: {}, scene: 'inv',
    fig: 'A thermal inversion',
  },
  {
    kicker: '7.4', title: 'Atmospheric CO₂ and particulates', sub: 'natural sources, PM₁₀ and PM₂.₅, and haze',
    body: `
      <p class="lede">Carbon dioxide and particles enter the air naturally as well as from human activity.</p>
      <p><b>Carbon dioxide</b> comes naturally from cellular respiration, decomposition and volcanic eruptions; people add it by burning fossil fuels and forests. At Mauna Loa it averaged ${M.CO2PPM.now} ppm in ${M.CO2PPM.year}, against about ${M.CO2PPM.pre} ppm before the Industrial Revolution.</p>
      <p><b>Particulate matter</b> (PM) is solid or liquid particles suspended in the air. Natural sources include dust, sea salt, pollen, volcanic ash and wildfire smoke; human sources include burning coal, diesel and wood, construction and farming.</p>
      <p>Particles are grouped by diameter. <b>PM<sub>10</sub></b> is ${M.PM.pm10} µm or less and lodges in the nose, throat and upper airways. <b>PM<sub>2.5</sub></b> is ${M.PM.pm25} µm or less and reaches deep into the lungs, and even the blood, causing respiratory and heart disease.</p>
      <p>The figure draws them to scale beside a human hair, about ${M.PM.hair} µm across. The hair’s cross-section has ${M.HAIR_PM25} times the area of a PM<sub>2.5</sub> particle’s, and a PM<sub>10</sub> particle has ${M.PM10_PM25_VOL} times the volume of a PM<sub>2.5</sub> one.</p>
      <p><b>Haze.</b> Particles absorb and scatter sunlight, so air full of them looks hazy and visibility falls. Less light also reaches the ground and the plants on it.</p>`,
    cam: { target: [ST.pm + 0.6, 0.5, 0], az: 0, el: 6, dist: 40 }, lit: 'pm25', look: {}, scene: 'pm',
    fig: 'Particles to scale, and haze',
  },
  {
    kicker: '7.5', title: 'Indoor air pollutants', sub: 'radon, carbon monoxide, VOCs, lead and asbestos',
    body: `
      <p class="lede">Indoor air can be more polluted than outdoor air: people spend most of their time inside, and pollutants build up where air is not exchanged.</p>
      <p><b>Natural sources</b> include radon, mold and dust. <b>Human-made sources</b> include insulation (asbestos in older buildings), VOCs such as formaldehyde from furniture, paneling, carpets and glues, and lead from old paint (banned in U.S. housing in ${M.LEAD_PAINT}) and old pipes.</p>
      <p><b>Carbon monoxide</b> from stoves, furnaces and indoor burning is an <b>asphyxiant</b>: it binds to hemoglobin more tightly than oxygen, so the blood carries less oxygen. It has no color or smell; a detector warns of it.</p>
      <p>In developing countries many households cook and heat with wood, charcoal, dung or coal indoors with poor ventilation, filling the air with carbon monoxide and particulates. The WHO estimates that this household air pollution caused about ${M.WHO_HH.deaths} million deaths a year in ${M.WHO_HH.year}.</p>
      <p><b>Radon-222</b> is a radioactive gas made as uranium decays in some rocks and soils. It moves up through the soil and enters homes through cracks in foundations and walls and gaps around pipes, or dissolved in well water. Breathing it causes lung cancer: radon is the second leading cause of lung cancer in the U.S. after smoking, about ${k(R.deaths)} deaths a year. The EPA recommends fixing a home at ${R.action} pCi/L or more; the average indoor level is ${R.indoor} pCi/L.</p>
      <p>In the figure radon builds up in a basement to a hypothetical ${R.high} pCi/L, ${R.high / R.action} times the action level. Then a fan draws soil gas out from under the slab and vents it above the roof, and the level falls to ${R.low} pCi/L. Sealing cracks and ventilating also help.</p>`,
    cam: { target: [ST.radon + 0.3, -0.4, 0], az: 14, el: 6, dist: 40 }, lit: 'radon', look: {}, scene: 'radon',
    fig: 'Radon in a basement',
  },
  {
    kicker: '7.6', title: 'Reduction of air pollutants', sub: 'laws, conservation, cleaner fuels and catalytic converters',
    body: `
      <p class="lede">Air pollution is reduced by regulation (emission limits and standards), by conservation (using less fuel), by alternative fuels, and by devices that clean exhaust before it leaves a tailpipe or smokestack.</p>
      <p><b>Regulation.</b> The Clean Air Act sets standards for the criteria pollutants. Its ${M.CAA_1990} amendments capped sulfur dioxide emissions from power plants and let them trade allowances (cap and trade). <b>Conservation</b>: public transit, carpooling, efficient vehicles and buildings. <b>Alternative fuels</b>: natural gas, low-sulfur fuels, renewable electricity.</p>
      <p>A <b>vapor recovery nozzle</b> on a gasoline pump captures the fumes, VOCs, that escape from a car’s tank while it is filled.</p>
      <p>A <b>catalytic converter</b> sits in a vehicle’s exhaust. Platinum, palladium and rhodium coat a ceramic honeycomb with a huge surface. On it, carbon monoxide, nitrogen oxides and unburned hydrocarbons become carbon dioxide, nitrogen, oxygen and water:</p>
      <table class="data">
        <tr><th>pollutant in</th><th>reaction on the catalyst</th></tr>
        <tr><td>carbon monoxide</td><td>${M.CAT_EQ[0]}</td></tr>
        <tr><td>nitric oxide</td><td>${M.CAT_EQ[1]}</td></tr>
        <tr><td>a hydrocarbon (methane here)</td><td>${M.CAT_EQ[2]}</td></tr>
      </table>
      <p>The catalyst speeds the reactions without being used up. Lead coats and ruins it, so U.S. cars built with catalytic converters from ${M.UNLEADED} needed unleaded gasoline.</p>`,
    cam: { target: [ST.cat, 0.4, 0], az: 14, el: 12, dist: 42 }, lit: 'honey', look: {}, scene: 'cat',
    fig: 'A catalytic converter',
  },
  {
    kicker: '7.6', title: 'Cleaning a smokestack', sub: 'electrostatic precipitators and scrubbers',
    body: `
      <p class="lede">Coal-burning power plants clean their flue gas in stages before it leaves the stack.</p>
      <p>An <b>electrostatic precipitator</b> removes particulate matter using an electric charge. Wires give the particles in the gas a charge; plates of the opposite charge attract them. The plates are rapped from time to time, and the ash falls into a hopper. Precipitators remove ${pct(M.ESP.eff)} or more of the particulates, but not the gases.</p>
      <p>A <b>scrubber</b> removes particulates or gases from an exhaust stream. In a <b>wet scrubber</b> a spray of limestone slurry absorbs sulfur dioxide:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + SO_2 \rightarrow CaSO_3 + CO_2}`)}</div>
      <p>The calcium sulfite is oxidized to gypsum, which can be sold for wallboard. Wet limestone scrubbers capture ${pct(M.ESP.scrub)} or more of the SO<sub>2</sub>; in the figure ${M.ESP.gas - 1} molecules of every ${M.ESP.gas} are caught. A <b>dry scrubber</b> sprays dry lime or limestone powder instead.</p>
      <p>Sulfur can also be cut before burning, by choosing low-sulfur coal or washing it. Nitrogen oxides are cut by burning fuel at lower temperatures.</p>
      <p>None of these devices removes carbon dioxide: CO<sub>2</sub> is the main product of burning carbon, not an impurity.</p>`,
    cam: { target: [ST.esp - 0.6, 0.4, 0], az: 14, el: 8, dist: 36 }, lit: 'plates', look: {}, scene: 'esp',
    fig: 'A precipitator and a scrubber',
  },
  {
    kicker: '7.7', title: 'Acid rain', sub: 'sulfur and nitrogen oxides fall back as acid',
    body: `
      <p class="lede">Acid rain and acid deposition come from nitrogen oxides and sulfur oxides in the atmosphere, from human and natural sources.</p>
      <p>Nitrogen oxides come from motor vehicles and coal-burning power plants; sulfur dioxide mainly from coal-burning power plants. Volcanoes and lightning add some. In the air they react with water and oxygen to form sulfuric acid (H<sub>2</sub>SO<sub>4</sub>) and nitric acid (HNO<sub>3</sub>), which fall as rain, snow and fog, or settle as dry particles. Tall stacks and the wind carry them far, so acid deposition mainly affects places downwind of coal-burning power plants.</p>
      <p><b>How acid.</b> Clean rain is slightly acidic, about pH ${A.clean}, because CO<sub>2</sub> dissolves to form carbonic acid. Rain below pH ${A.clean} is acid rain. pH is a logarithmic scale: rain at pH ${A.rain} has 10<sup>${F(A.clean - A.rain)}</sup>, about ${Math.round(M.H_RATIO)}, times the hydrogen-ion concentration of clean rain.</p>
      <p><b>Effects.</b> Acid deposition acidifies soils and lakes. It leaches calcium and magnesium from soil, and frees aluminum that harms fish gills and plant roots. Many species cannot live in acidified lakes: at pH ${A.eggs} most fish eggs cannot hatch. Acid also corrodes buildings, statues (especially limestone and marble) and metal.</p>
      <p><b>The bedrock matters.</b> Limestone (calcium carbonate) neutralizes the acid, so lakes over it stay near neutral:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + 2H^+ \rightarrow Ca^{2+} + CO_2 + H_2O}`)}</div>
      <p>Lakes over granite have no such buffer. In the figure’s hypothetical storm the limestone lake goes from pH ${F(A.limeA)} to ${F(A.limeA - A.dropA)}, while the granite lake falls from ${F(A.graniteB)} to ${F(A.graniteB - A.dropB)} and loses its fish. Scrubbers, low-sulfur fuels and the ${M.CAA_1990} cap on SO<sub>2</sub> reduce acid rain; adding lime to a lake treats the symptom.</p>`,
    cam: { target: [ST.acid, 3.2, 0], az: 6, el: 10, dist: 56 }, lit: 'rain', look: {}, scene: 'acid',
    fig: 'Acid rain on two lakes',
  },
  {
    kicker: '7.8', title: 'Noise pollution', sub: 'decibels, hearing and wildlife',
    body: `
      <p class="lede"><b>Noise pollution</b> is sound at levels high enough to cause physiological stress and hearing loss.</p>
      <p><b>Sources.</b> In cities: transportation (traffic, aircraft, trains), construction, and domestic and industrial activity.</p>
      <p><b>Decibels.</b> Sound level is measured in decibels (dB) on a logarithmic scale: every 10 dB more is ten times the sound intensity, and about 3 dB more is twice it. NIOSH recommends no more than ${N.limit} dBA averaged over ${N.hours} hours, and half as long for every ${N.ex} dB above that.</p>
      <div class="eq">${tex(String.raw`t_{\text{safe}} = \frac{${N.hours}\ \text{h}}{2^{(L - ${N.limit})/${N.ex}}}`)}</div>
      <p><b>Distance.</b> Sound from a small source spreads over a growing sphere, so its level falls about ${F(M.PER_DOUBLE, 0)} dB each time the distance doubles. In the figure a jackhammer is ${N.L0} dB at ${N.r0} m (hypothetical): safe for only ${Math.round(M.safeHours(N.L0) * 60)} minutes a day. It falls to ${N.limit} dB at ${F(M.R_LIMIT)} m and to ${F(M.level(N.rMax), 0)} dB at ${N.rMax} m.</p>
      <p><b>Effects on wildlife.</b> Noise causes stress in animals, masks the sounds they use to communicate or hunt (a bird’s song, a bat’s echolocation, a whale’s call), damages hearing, and can change migratory routes. Barriers along highways, quieter engines and zoning reduce it.</p>`,
    cam: { target: [ST.noise, 3.0, 0], az: 8, el: 12, dist: 44 }, lit: 'rings', look: {}, scene: 'noise',
    fig: 'Sound level and distance',
  },
];

const Rlvl = s => M.radonLevel(s.c), ph = x => x.toFixed(1);
export const PLATES = {
  plant: { text: 'Burning coal releases CO₂, sulfur dioxide, nitrogen oxides, particulates and toxic metals such as mercury.', facts: () => [['from', 'coal combustion']] },
  car: { text: 'Burning gasoline or diesel releases nitrogen oxides, carbon monoxide, hydrocarbons and particulates.', facts: () => [['from', 'fuel combustion']] },
  sun1: { text: 'Sunlight drives the reactions that turn NO₂ into ozone downwind: ozone is a secondary pollutant.', facts: () => [] },
  co2: { text: 'Carbon dioxide: the main product of burning any carbon fuel. A primary pollutant and a greenhouse gas.', facts: () => [['kind', 'primary']] },
  so2: { text: 'Sulfur dioxide, from sulfur in coal and diesel. Downwind it is oxidized to sulfuric acid.', facts: () => [['kind', 'primary'], ['becomes', 'H₂SO₄']] },
  no2: { text: 'Nitrogen oxides, from nitrogen in the air combining with oxygen at combustion temperatures. In sunlight they lead to ozone.', facts: () => [['kind', 'primary'], ['becomes', 'O₃, HNO₃']] },
  co: { text: 'Carbon monoxide, from incomplete combustion. It stays carbon monoxide: a primary pollutant.', facts: () => [['kind', 'primary']] },
  pm: { text: 'Particulate matter: soot, ash and droplets emitted directly.', facts: () => [['kind', 'primary']] },
  sulf: { text: 'Sulfuric acid droplets: SO₂ oxidized in moist air. Never emitted as such, so a secondary pollutant.', facts: () => [['kind', 'secondary'], ['from', 'SO₂ + O₂ + H₂O']] },
  o3: { text: 'Ozone near the ground: made from NO₂, oxygen and sunlight. A secondary pollutant.', facts: () => [['kind', 'secondary'], ['from', 'NOₓ, VOCs, sunlight']] },
  light: { text: `Sunlight below about ${M.WAVE.NO2} nm has enough energy to split NO₂ into NO and an oxygen atom.`, facts: () => [] },
  voc: { text: 'A radical made from a volatile organic compound. It hands an oxygen atom to NO, making NO₂ without using up ozone.', facts: () => [['reaction', 'RO₂ + NO → RO + NO₂']] },
  laneA: { text: 'Without VOCs: NO₂ splits, the O atom makes ozone, and the NO destroys the ozone again. The cycle returns to its start with no ozone gained.', facts: () => [['net ozone', '0']] },
  laneB: { text: 'With VOCs: the radical, not ozone, turns NO back into NO₂, so every turn of the cycle leaves an ozone molecule behind.', facts: () => [['net ozone', '+1 per cycle']] },
  dNO: { text: 'Nitric oxide from vehicle exhaust: highest in the morning rush hour.', facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO', `${Math.round(M.NO(h))} ppb`]]; } },
  dNO2: { text: 'Nitrogen dioxide, made as NO reacts with oxygen: peaks a few hours after NO.', facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO₂', `${Math.round(M.NO2c(h))} ppb`]]; } },
  dO3: { text: 'Ozone: made from NO₂ in sunlight, it peaks in mid-afternoon and falls after dark.', facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['O₃', `${Math.round(M.O3(h))} ppb`], ['peak', `${M.O3_PEAK} ppb`]]; } },
  dStd: { text: `The EPA’s ozone standard: ${M.O3_STD} ppb averaged over 8 hours.`, facts: () => [['standard', `${M.O3_STD} ppb`]] },
  dSun: { text: 'Sunlight drives ozone formation, so ozone rises through the day and falls after sunset.', facts: () => [] },
  normal: { text: `The normal profile: air cools by about ${I.lapse} °C for each kilometer of height.`, facts: () => [['ground', `${I.T0} °C`], [`${I.zMax} m`, `${F(M.temp(I.zMax, 0))} °C`]] },
  profile: { text: 'The temperature now. Where it slopes to the right as height rises, the air warms upward: an inversion.', facts: s => { const q = M.invK(s.c); return [['ground', `${F(M.temp(0, q))} °C`], [`${I.top} m`, `${F(M.temp(I.top, q))} °C`]]; } },
  valley: { text: 'A town in a valley: the hills stop the cool air from draining away, so inversions are common.', facts: () => [] },
  warm: { text: 'The warm layer above cooler air: a lid that the cooler, denser air below cannot rise through.', facts: () => [['top', `${I.top} m`]] },
  cool: { text: 'Cool, dense air at the ground, chilled by the ground on a clear, calm night.', facts: () => [] },
  smoke: { text: 'Smoke rises only while it is warmer than the air around it; under the lid it spreads sideways and stays.', facts: s => [['ceiling', `${Math.round(M.ceiling(M.invK(s.c)))} m`]] },
  hair: { text: 'A human hair, drawn to the same scale as the particles.', facts: () => [['diameter', `${M.PM.hair} µm`]] },
  pm10: { text: 'PM₁₀: inhalable particles up to 10 µm, such as dust and pollen. They lodge in the nose, throat and upper airways.', facts: () => [['diameter', `≤ ${M.PM.pm10} µm`]] },
  pm25: { text: 'PM₂.₅: fine particles up to 2.5 µm, mostly from combustion. They reach the deepest parts of the lungs.', facts: () => [['diameter', `≤ ${M.PM.pm25} µm`], ['hair’s area over this', `${M.HAIR_PM25}`]] },
  haze: { text: 'Particles suspended in the air (not to scale). They absorb and scatter light, which we see as haze.', facts: () => [] },
  beam: { text: 'Sunlight. A ray that meets a particle is scattered off in a new direction.', facts: () => [] },
  rock: { text: 'Granite and some shales contain traces of uranium, whose decay makes radium and then radon.', facts: () => [['radon half-life', `${R.half} days`]] },
  soil: { text: 'Radon is a gas, so it moves up through the pores in soil.', facts: () => [] },
  house: { text: 'Air pressure in a house is often a little lower than in the soil, so soil gas is drawn in.', facts: () => [] },
  crack: { text: 'Cracks in the slab and walls, and gaps around pipes, let radon into the basement.', facts: () => [] },
  stove: { text: 'Carbon monoxide from incomplete combustion in stoves, furnaces and heaters: an asphyxiant.', facts: () => [] },
  sofa: { text: 'Formaldehyde and other VOCs evaporate from glues, pressed wood, upholstery and carpet.', facts: () => [] },
  paint: { text: 'Lead in old paint and pipes harms the nervous system, especially in children.', facts: () => [['banned in U.S. housing', `${M.LEAD_PAINT}`]] },
  insul: { text: 'Asbestos fibers from old insulation and tiles cause asbestosis and lung cancer when breathed.', facts: () => [] },
  fan: { text: 'Sub-slab depressurization: a pipe and fan pull soil gas from under the slab and vent it above the roof.', facts: s => [['fan', M.fanOn(s.c) ? 'on' : 'off']] },
  radon: { text: 'Radon-222: colorless, odorless and radioactive. Breathed in, its decay damages lung tissue.', facts: s => [['basement', `${F(Rlvl(s))} pCi/L`], ['action level', `${R.action} pCi/L`]] },
  conv: { text: 'The catalytic converter: a steel shell around the catalyst, between the engine and the tailpipe.', facts: () => [] },
  honey: { text: 'A ceramic honeycomb coated with platinum, palladium and rhodium. Its many channels give the exhaust a huge surface to react on.', facts: () => [['catalysts', 'Pt, Pd, Rh']] },
  catIn: { text: 'From the engine: carbon monoxide, nitric oxide and unburned hydrocarbons.', facts: () => [] },
  catOut: { text: 'To the tailpipe: carbon dioxide, nitrogen, oxygen and water vapor.', facts: () => [] },
  esp: { text: 'The precipitator: wires charge the particles, and the oppositely charged plates collect them.', facts: () => [['particulates removed', `≥ ${pct(M.ESP.eff)}`]] },
  plates: { text: 'Collection plates attract the charged particles. Rapping knocks the layer of ash down into the hopper.', facts: () => [] },
  dust: { text: 'Fly ash: the particles in the flue gas from burning coal.', facts: () => [] },
  scrubber: { text: 'The wet scrubber: the gas rises through a spray of limestone slurry, which absorbs SO₂.', facts: () => [['reaction', 'CaCO₃ + SO₂ → CaSO₃ + CO₂']] },
  spray: { text: 'Drops of water with powdered limestone (calcium carbonate).', facts: () => [] },
  so2s: { text: 'Sulfur dioxide from the sulfur in coal. Most is captured; a little passes through.', facts: () => [['captured', `≥ ${pct(M.ESP.scrub)}`]] },
  stackE: { text: 'The stack releases what is left: mostly CO₂, water vapor and nitrogen.', facts: () => [] },
  plantA: { text: 'A coal-fired power plant: the main source of SO₂ and a large source of NOₓ.', facts: () => [] },
  cloud: { text: 'In clouds SO₂ and NO₂ react with water and oxygen to form sulfuric and nitric acids.', facts: () => [] },
  rain: { text: 'Acid rain: below pH 5.6, the pH of rain in balance with CO₂.', facts: () => [['rain', `pH ${A.rain}`], ['[H⁺] over clean rain', `about ${Math.round(M.H_RATIO)}×`]] },
  lakeA: { text: 'A lake over limestone: dissolved calcium carbonate neutralizes the acid.', facts: s => [['pH', ph(M.lakeA(s.c))]] },
  lakeB: { text: 'A lake over granite: little buffering, so the acid lowers its pH.', facts: s => [['pH', ph(M.lakeB(s.c))]] },
  lime: { text: 'Limestone bedrock: calcium carbonate, which reacts with and neutralizes acid.', facts: () => [] },
  granite: { text: 'Granite bedrock: weathers slowly and releases almost no carbonate to buffer acid.', facts: () => [] },
  fishA: { text: 'Fish in the limestone lake: the water stays near neutral.', facts: s => [['pH', ph(M.lakeA(s.c))]] },
  fishB: { text: 'Fish in the granite lake: as the pH falls, species are lost, and below about pH 5 most fish eggs fail to hatch.', facts: s => [['pH', ph(M.lakeB(s.c))], ['fish left', `${M.FISH.filter(l => M.lakeB(s.c) > l).length} of ${M.FISH.length}`]] },
  source: { text: `A loud source: ${N.L0} dB at ${N.r0} m in this example.`, facts: () => [['safe exposure', `${Math.round(M.safeHours(N.L0) * 60)} min`]] },
  rings: { text: 'Wavefronts spreading from the source. The same sound energy covers a larger area as it goes, so it is quieter farther away.', facts: () => [['per doubling', `−${F(M.PER_DOUBLE)} dB`]] },
  nline: { text: 'Sound level against distance, with distance doubling at each step: a straight line falling about 6 dB per step.', facts: s => { const r = 2 ** M.noiseLog2(s.c); return [['distance', `${F(r)} m`], ['level', `${F(M.level(r))} dB`]]; } },
  limit: { text: `NIOSH’s recommended limit: ${N.limit} dBA for ${N.hours} hours. Inside the red region the level is above it.`, facts: () => [['reached at', `${F(M.R_LIMIT)} m`]] },
  ear: { text: 'A listener walking away from the source.', facts: s => { const L = M.level(2 ** M.noiseLog2(s.c)); return [['level', `${F(L)} dB`], ['safe for', L > N.limit ? `${F(M.safeHours(L))} h` : `${N.hours} h or more`]]; } },
  bird: { text: 'A songbird: traffic and machine noise masks its song, so mates and rivals hear it less well.', facts: () => [['distance', `${N.bird} m`], ['noise there', `${F(M.level(N.bird), 0)} dB`]] },
};
