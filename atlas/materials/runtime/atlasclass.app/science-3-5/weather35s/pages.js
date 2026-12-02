// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Weather and climate', sub: 'measuring the sky and finding its patterns',
    body: `
      <p class="lede"><b>Weather</b> is what the air is like at one place and time: hot or cold, wet or dry, calm or windy.</p>
      <p>Scientists measure the weather every day and look for patterns. The patterns help them predict what the weather will usually be like.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: 'A weather station',
  },
  {
    kicker: '3.1 · Grade 3', title: 'Measuring weather', sub: 'tools that read the air',
    body: `
      <p class="lede">A <b>weather station</b> has tools that measure the weather.</p>
      <ul class="rules">
        <li><b>Thermometer:</b> measures temperature, how warm the air is, in degrees (°F).</li>
        <li><b>Rain gauge:</b> collects rain and snow so you can measure how much fell, in inches.</li>
        <li><b>Wind vane:</b> points to the direction the wind comes from.</li>
        <li><b>Anemometer:</b> its cups spin faster when the wind is stronger.</li>
      </ul>
      <p>In the figure, one day goes by (made-up readings). The air warms from ${M.DAY.low} °F to ${M.DAY.high} °F. A cloud passes in the afternoon and drops ${M.DAY.rain} inches of rain. The wind blows from the ${M.DAY.from}.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: 'One day at the station',
  },
  {
    kicker: '3.2 · Grade 3', title: 'Weather data in a graph', sub: 'patterns that help us predict',
    body: `
      <p class="lede">Weather changes from day to day. But if you record it for many years, patterns appear.</p>
      <p>The bar graph shows how much rain and snow (melted) falls in Chicago in a normal month. It is an average over ${M.NORMAL_YEARS} years.</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>The pattern lets you predict: plan a picnic in Chicago for ${MONTH[M.WARMEST]}, and it will most likely be warm. A whole year brings about ${M.YEAR_PRECIP} inches.</p>
      <p class="small">Normals for 1991–2020, National Weather Service, Chicago office.</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: 'Chicago’s rain, month by month',
  },
  {
    kicker: '3.3 · Grade 3', title: 'Climates around the world', sub: 'the usual weather of a place',
    body: `
      <p class="lede"><b>Climate</b> is the usual weather of a place over many years. Weather is one day; climate is the pattern.</p>
      <p>Places near the equator get the most direct sunlight, so they are warm. Places near the poles get slanting sunlight, so they are cold.</p>
      ${rows(['climate', 'where', 'what it is like'], M.CLIMATES)}
      <p>Living things suit their climate. Polar bears have thick fur for the cold. Cactuses store water for the dry desert.</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: 'Earth’s climate zones',
  },
  {
    kicker: '3.4 · Grade 3', title: 'Staying safe from weather', sub: 'designs that reduce the damage',
    body: `
      <p class="lede">People cannot stop storms, but they can design ways to reduce the harm they do.</p>
      ${rows(['hazard', 'designs that help'], M.HAZARDS)}
      <p>In the figure, heavy rain makes the river rise. The <b>levee</b>, a long wall of earth, keeps the water off the town. Lightning strikes the tall <b>lightning rod</b>, and a wire carries it safely into the ground instead of through the house.</p>
      <p>Weather forecasts and warnings help too: they give people time to get ready or get to safety.</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: 'A levee and a lightning rod',
  },
];

export const PLATES = {
  ground1: { text: 'An open spot, so buildings and trees do not block the wind or rain.', facts: () => [] },
  thermo1: { text: 'A thermometer. The red liquid rises as the air warms.', facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: 'A rain gauge. The water inside shows how much rain fell.', facts: s => [['rain so far', `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: 'A tall pole holds the wind tools up in the open wind.', facts: () => [] },
  vane1: { text: 'A wind vane. Its arrow points to where the wind comes from.', facts: () => [['wind from', `the ${M.DAY.from}`]] },
  cups1: { text: 'An anemometer. The stronger the wind, the faster its cups spin.', facts: () => [] },
  cloud1: { text: 'A rain cloud passing over in the afternoon.', facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `The wind, blowing from the ${M.DAY.from}.`, facts: () => [] },
  axis2: { text: 'The graph: months along the bottom, inches up the side.', facts: () => [] },
  bars2: { text: 'Chicago’s normal rain and snow each month, 1991–2020 (National Weather Service).', facts: () => [['whole year', `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: 'The month being drawn.', facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ['rain and snow', `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: 'The tropical zone, near the equator: hot all year.', facts: () => [['from the equator', `up to ${M.TILT}°`]] },
  northT3: { text: 'The northern temperate zone: warm summers and cold winters. Most of the United States is here.', facts: () => [] },
  southT3: { text: 'The southern temperate zone.', facts: () => [] },
  northP3: { text: 'The northern polar zone, around the Arctic: cold all year.', facts: () => [] },
  southP3: { text: 'The southern polar zone: Antarctica, the coldest, windiest and driest continent.', facts: () => [] },
  sun3: { text: 'Sunlight hits straight on near the equator and slants near the poles.', facts: () => [] },
  land4: { text: 'Low land beside a river, where a town is built.', facts: () => [] },
  river4: { text: 'The river. After heavy rain it rises.', facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: 'A levee: a long wall of earth that keeps flood water off the town.', facts: () => [] },
  house4: { text: 'A house, kept dry by the levee and safe by the lightning rod.', facts: () => [] },
  rod4: { text: 'A lightning rod, with a wire running down into the ground.', facts: () => [] },
  bolt4: { text: 'Lightning strikes the tall rod and runs down the wire into the ground.', facts: () => [] },
  storm4: { text: 'A storm cloud bringing heavy rain and lightning.', facts: () => [] },
};
