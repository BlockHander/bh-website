// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Sunlight, warmth and weather', sub: 'the Sun warms the ground',
    body: `
      <p class="lede">Sunlight makes things warm.</p>
      <p>A class puts two thermometers outside. One is in the sunlight. One is in the shade.</p>
      <p>In the morning both read ${M.START0}°. At noon the one in the sun reads ${M.SUN0}°. The one in the shade reads ${M.SHADE0}°.</p>
      <p>The red line goes up when it gets <b>warmer</b>.</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: 'In the sun and in the shade',
  },
  {
    kicker: '2.1 · Kindergarten', title: 'The Sun warms things', sub: 'sand, rock and water',
    body: `
      <p class="lede">The Sun shines on sand, a rock and water.</p>
      <p>A class checks them in the morning. All three are ${M.START1}°.</p>
      <p>At noon they check again:</p>
      <table class="data"><tr><th>thing</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>at noon</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>All three got warmer in the sunlight. Some got warmer than others.</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: 'Sand, rock and water in the Sun',
  },
  {
    kicker: '2.2 · Kindergarten', title: 'Make some shade', sub: 'block the sunlight to stay cool',
    body: `
      <p class="lede">A spot on the playground gets hot.</p>
      <p>The class builds a <b>shade</b>. It blocks the sunlight.</p>
      <p>In the sun the spot is ${M.OPEN2}°. Under the shade it is ${M.UNDER2}°.</p>
      <p>A tree, an umbrella or a roof can all make shade.</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: 'A shade over a hot spot',
  },
  {
    kicker: '2.3 · Kindergarten', title: 'What is the weather?', sub: 'look up and look at the thermometer',
    body: `
      <p class="lede"><b>Weather</b> is what the sky and air are like today.</p>
      <p>It can be ${M.KINDS3.slice(0, -1).join(", ")} or ${M.KINDS3.at(-1)}. It can be windy, too.</p>
      <p>We look at the sky. We read a thermometer to see how warm it is.</p>
      <p>Weather can change from day to day.</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: 'Four kinds of weather',
  },
  {
    kicker: '2.4 · Kindergarten', title: 'Weather has patterns', sub: 'count the days',
    body: `
      <p class="lede">A class marks the weather every day in ${M.MONTH4}.</p>
      <table class="data"><tr><th>weather</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>days</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>${cap(M.most4)} days came the most. ${cap(M.least4)} days came the least.</p>
      <p>Some patterns come back each year. Summer is warm. Winter is cold.</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `Our weather in ${M.MONTH4}`,
  },
  {
    kicker: '2.5 · Kindergarten', title: 'Get ready for storms', sub: 'a forecast tells us what is coming',
    body: `
      <p class="lede">A <b>forecast</b> tells us what the weather will be.</p>
      <p>This one says a storm is coming. The family goes inside before it comes.</p>
      <p>Storms can bring strong wind, heavy rain and lightning. When you hear thunder, go inside.</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: 'A storm rolls in',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: 'The Sun’s light warms the ground.', facts: () => [['shines on', 'the open ground']] },
  inSun0: { text: 'This one sits in the sunlight.', facts: s => [['now', `${M.sun0(s.c)}°`], ['at noon', `${M.SUN0}°`]] },
  inShade0: { text: 'This one sits under a shade.', facts: s => [['now', `${M.shade0(s.c)}°`], ['at noon', `${M.SHADE0}°`]] },
  sun1: { text: 'The Sun shines on all three.', facts: () => [['morning', `${M.START1}° each`]] },
  sand1: { text: 'Sand in the Sun.', facts: s => [['now', `${M.temp1(0, s.c)}°`], ['at noon', `${M.THINGS1[0][1]}°`]] },
  rock1: { text: 'A rock in the Sun.', facts: s => [['now', `${M.temp1(1, s.c)}°`], ['at noon', `${M.THINGS1[1][1]}°`]] },
  water1: { text: 'Water in the Sun.', facts: s => [['now', `${M.temp1(2, s.c)}°`], ['at noon', `${M.THINGS1[2][1]}°`]] },
  sun2: { text: 'The noon Sun shines down.', facts: () => [['on open ground', `${M.OPEN2}°`]] },
  shade2: { text: 'The shade blocks the sunlight.', facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : 'in the sun']] },
  spot2: { text: 'The spot under the shade stays cooler.', facts: s => [['now', `${M.ground2(s.c)}°`], ['in the sun', `${M.OPEN2}°`], ['in shade', `${M.UNDER2}°`]] },
  sky3: { text: 'The sky changes from day to day.', facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: 'The thermometer tells how warm it is.', facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `One mark for each day of ${M.MONTH4}.`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `${cap(M.most4)} days came the most.`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: 'Inside is the safe place in a storm.', facts: () => [['go in', 'before the storm']] },
  family5: { text: 'They heard the forecast and got ready.', facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : 'going in']] },
  storm5: { text: 'Dark clouds, rain and lightning.', facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: 'A forecast tells us the weather to come.', facts: s => [['says', M.stage5(s.c)]] },
};
