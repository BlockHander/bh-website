// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Climate and the carbon cycle', sub: 'what sets Earth’s temperature, and what changes it',
    body: `
      <p class="lede">Earth’s climate is set by a balance: energy arriving as sunlight and energy leaving as heat. Anything that shifts the balance, from the shape of Earth’s orbit to the gases in its air, changes the climate.</p>
      <p>The figure shows the balance. Sunlight comes in; about ${pc(M.ALBEDO)} is reflected straight back; the rest warms the ground, which radiates heat as infrared. Gases in the air absorb much of that infrared and send part of it back down, keeping the surface far warmer than it would otherwise be.</p>
      <p>This chapter works out the budget, follows carbon through the air, oceans, plants and rocks, looks at what has changed the climate in the past, reads the record of carbon dioxide since 1959, and ends with how scientists forecast the climate to 2100.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: 'Earth’s energy budget',
  },
  {
    kicker: '7.1', title: 'Earth’s energy budget', sub: 'sunlight in, heat out, and the greenhouse effect',
    body: `
      <p class="lede">At Earth’s distance, sunlight carries ${k(M.SOLAR)} W/m² onto a surface facing the Sun. Earth catches it on a disc of area πR² but spreads it over a spinning sphere of area 4πR², so the average over the whole surface is a quarter:</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>Reflected.</b> Clouds, ice, snow and bright ground reflect about ${pc(M.ALBEDO)} of it (Earth’s <b>albedo</b>). The rest is absorbed:</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>Radiated.</b> A warm body radiates energy as σT⁴ (the Stefan–Boltzmann law). If Earth had no atmosphere, it would warm until it radiated exactly what it absorbs:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>The greenhouse effect.</b> Earth’s average surface is about ${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C), about ${k(M.GREENHOUSE)} °C warmer. Sunlight passes through the air, but the infrared the ground gives off is absorbed by <b>greenhouse gases</b> (water vapor, carbon dioxide, methane, nitrous oxide), which re-emit part of it back down (the blue arrows). The surface warms until the heat escaping to space again matches the sunlight absorbed.</p>
      <p><b>Out of balance.</b> Adding greenhouse gases traps a little more heat, so Earth now absorbs slightly more than it radiates, close to 1 W/m² on average. About 90% of that extra energy goes into the oceans.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: 'Earth’s energy budget',
  },
  {
    kicker: '7.2', title: 'The carbon cycle', sub: 'where carbon is stored, and how it moves',
    body: `
      <p class="lede">Carbon moves among the <b>atmosphere</b>, <b>biosphere</b>, <b>hydrosphere</b> and <b>geosphere</b>. The figure draws each store as a cube whose volume matches the carbon in it (billions of tonnes of carbon, GtC; IPCC AR6, rounded).</p>
      <table class="data">
        <tr><th>store</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>Natural flows are large but balanced.</b> Plants take in about ${M.NATURAL.photosynthesis} GtC a year by photosynthesis, and respiration and decay return about the same. The ocean absorbs and releases roughly ${M.NATURAL.oceanSwap} GtC a year. Over millions of years, weathering of rock and burial of carbonate shells move carbon into the geosphere, and volcanoes return it.</p>
      <p><b>Humans add a one-way flow.</b> In 2023, burning fossil fuels released ${M.HUMAN.fossil} GtC (about ${k(M.HUMAN.fossil * M.CO2_GTC)} billion tonnes of CO₂), and clearing land ${M.HUMAN.landUse} GtC more (Global Carbon Budget 2024). Where did the ${F(M.EMITTED)} GtC go?</p>
      <table class="data">
        <tr><th>sink</th><th>GtC</th><th>share</th></tr>
        <tr><td>stayed in the air</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>into the ocean</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>into land plants and soils</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>Each part per million of CO₂ in the air is about ${M.PPM_GTC} GtC, so the ${M.SINKS.air} GtC that stayed raised it by</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>The carbon the ocean takes up forms carbonic acid: surface seawater has become about 0.1 pH units more acidic since before industry, which makes it harder for corals and shellfish to build their shells.</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: 'The carbon stores, to scale',
  },
  {
    kicker: '7.3', title: 'Why climate changes', sub: 'orbits, the Sun, volcanoes and greenhouse gases',
    body: `
      <p class="lede">Anything that changes how much sunlight Earth absorbs, or how much heat escapes, changes the climate. The causes act over very different spans of time.</p>
      <p><b>Earth’s orbit</b> (tens to hundreds of thousands of years). Three slow cycles, the <b>Milankovitch cycles</b>, change how sunlight is spread over the seasons and latitudes (the figure, drawn exaggerated):</p>
      <table class="data">
        <tr><th>cycle</th><th>what changes</th><th>range</th><th>about every</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')} years</td></tr>`).join('')}
      </table>
      <p>They paced the ice ages. At the last glacial maximum, about ${k(M.LGM.kyr * 1000)} years ago, Earth was about ${M.LGM.colder} °C colder on average and sea level was about ${M.LGM.sea} m lower. Air trapped in Antarctic ice shows CO₂ swinging between about ${M.ICE_CORE.lo} ppm in ice ages and ${M.ICE_CORE.hi} ppm in warm periods over ${k(M.ICE_CORE.kyr * 1000)} years. The orbit started each change and CO₂ amplified it: a feedback.</p>
      <p><b>The Sun</b> (years to billions of years). Its output varies by about 0.1% over the 11-year sunspot cycle. Over billions of years it has brightened by about 30%.</p>
      <p><b>Volcanoes</b> (a year or two). Large eruptions put sulfur droplets in the stratosphere that reflect sunlight: after Mount Pinatubo in 1991, Earth cooled by about 0.5 °C for a year or so.</p>
      <p><b>Plates and life</b> (millions of years and more). Moving continents change ocean currents and where ice can build; mountain building speeds weathering, which draws down CO₂.</p>
      <p><b>Greenhouse gases</b> (decades to millennia). Since the 1800s, the rise in CO₂ and other gases from human activity has become the main cause of change.</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: 'Earth’s orbit and axis, slowly changing',
  },
  {
    kicker: '7.4', title: 'The record of carbon dioxide', sub: 'the Keeling curve, 1959 to today',
    body: `
      <p class="lede">In 1958 Charles David Keeling began measuring carbon dioxide on Mauna Loa, a volcano in Hawaii, far from cities and forests. The measurements continue today (NOAA). The figure draws them.</p>
      <table class="data">
        <tr><th>year</th><th>CO₂ (ppm, yearly average)</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>A rise, and it is speeding up.</b> CO₂ rose ${F(M.RISE)} ppm from ${M.MLO[0][0]} to ${M.MLO[2][0]}:</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>Before industry it was about ${M.PRE} ppm (from ice cores), so the air now holds about ${pc(M.MLO[2][1] / M.PRE - 1)} more CO₂, more than at any time in the ${k(M.ICE_CORE.kyr * 1000)}-year ice-core record.</p>
      <p><b>A yearly sawtooth.</b> Each spring and summer the Northern Hemisphere’s forests grow and draw CO₂ down; each fall and winter, decay releases it. The level peaks around May and dips around September, swinging about ${2 * M.SEASON} ppm: the planet breathing.</p>
      <p><b>How we know it is from fossil fuels.</b> Fossil carbon is millions of years old, so it has lost all its radioactive carbon-14, and plants preferred light carbon-12 when they made it. As CO₂ has risen, the share of both carbon-14 and carbon-13 in the air has fallen, as burning fossil carbon predicts. Oxygen in the air is falling slightly too, as burning uses it.</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: 'The Keeling curve',
  },
  {
    kicker: '7.5', title: 'Forecasting the climate', sub: 'models, scenarios and what they project',
    body: `
      <p class="lede">A <b>climate model</b> divides the atmosphere, oceans, ice and land into a 3-D grid and steps the laws of physics forward in time: energy, motion, water, carbon. Scientists test models by running them over the past and checking them against what was measured.</p>
      <p><b>What has happened.</b> In ${M.OBS.span}, Earth’s surface was about ${M.OBS.warm} °C warmer than in 1850–1900, and sea level rose about ${M.OBS.sea} m from 1901 to 2018, as ocean water expanded and glaciers and ice sheets melted (IPCC AR6).</p>
      <p><b>What could happen.</b> The future depends most on how much more CO₂ is emitted, so models are run under <b>scenarios</b>. Best estimates of warming by 2081–2100 (the figure; curves schematic):</p>
      <table class="data">
        <tr><th>scenario</th><th>emissions</th><th>warming (°C)</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>Each estimate has a range, mostly because it is uncertain how strongly clouds and other feedbacks respond. Whatever the scenario, sea level keeps rising for centuries, as the deep ocean slowly warms and ice sheets respond.</p>
      <p><b>Using forecasts.</b> Forecasts help communities plan: higher sea walls, crops suited to hotter summers, water storage for longer droughts. The 2015 Paris Agreement set a goal of keeping warming well below 2 °C and aiming for 1.5 °C (the dashed lines).</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: 'Warming to 2100 under three futures',
  },
];

const B = () => [['incoming, averaged', `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: 'Earth absorbs sunlight and radiates the same energy away as infrared.', facts: () => [...B(), ['surface', `${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C)`]] },
  atmos: { text: 'The atmosphere: nearly transparent to sunlight, but greenhouse gases in it absorb infrared.', facts: () => [['warming it causes', `about ${k(M.GREENHOUSE)} °C`]] },
  disc: { text: 'Sunlight lands on Earth’s cross-section, a disc of area πR², but is spread over the whole sphere, 4πR².', facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: 'Sunlight arriving at Earth.', facts: () => [['at Earth', `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: 'The share of sunlight reflected straight back to space: Earth’s albedo.', facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: 'Infrared radiated by the warm surface. At balance it carries away as much energy as Earth absorbs.', facts: () => [['with no air', `${k(M.T_BARE)} K`]] },
  backrad: { text: 'Infrared absorbed by greenhouse gases and re-emitted downward. It keeps the surface warmer.', facts: () => [['greenhouse warming', `about ${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}: a store of carbon.`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: 'Natural exchanges: photosynthesis and respiration, and the ocean absorbing and releasing CO₂. Each is roughly balanced.', facts: () => [['photosynthesis', `about ${M.NATURAL.photosynthesis} GtC/yr`], ['ocean ⇄ air', `about ${M.NATURAL.oceanSwap} GtC/yr`]] },
  human: { text: 'Carbon from fossil fuels and land clearing. About half stays in the air; the ocean and land take up the rest.', facts: () => [['released (2023)', `${F(M.EMITTED)} GtC`], ['stayed in the air', pc(M.AIRBORNE)], ['CO₂ rise', `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: 'The Sun, at one focus of Earth’s elliptical orbit.', facts: () => [] },
  ecc: { text: 'Eccentricity: how stretched the orbit is. Drawn far more stretched than it ever gets.', facts: () => [['range', M.MILANK[0].range], ['cycle', `about ${M.MILANK[0].period.toLocaleString('en-US')} yr`]] },
  earth3: { text: 'Earth. Its seasons come from its tilt, not its distance from the Sun.', facts: () => [] },
  tilt: { text: 'Obliquity: the tilt of Earth’s axis. More tilt means hotter summers and colder winters. Drawn 5× steeper than it changes.', facts: s => [['tilt now (figure)', `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: 'Precession: the axis slowly swings round a circle, changing which season falls when Earth is closest to the Sun.', facts: () => [['cycle', `about ${M.MILANK[2].period.toLocaleString('en-US')} yr`]] },
  // 7.4
  trend: { text: 'The yearly average at Mauna Loa (NOAA), as a smooth curve through three of its yearly averages.', facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: 'CO₂ through the seasons: up in winter, down in summer, rising year after year (seasonal swing schematic).', facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: 'Warming observed since 1850–1900 (smoothed, schematic shape).', facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [['warming by 2081–2100', `${s.warm} °C`]] }])),
  paris: { text: 'The Paris Agreement’s goal: well below 2 °C, aiming for 1.5 °C.', facts: () => [] },
};
