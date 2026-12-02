// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Land and water', sub: 'the Earth is always changing',
    body: `
      <p class="lede">Rain falls on a hill. The water runs down.</p>
      <p>It takes tiny bits of sand and soil with it. They end up in the lake at the bottom.</p>
      <p>Wind and water move land, a little at a time. Some changes to the land are fast. Some are very slow.</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: 'Rain carries sand into a lake',
  },
  {
    kicker: '9.1 · Grade 2', title: 'Fast and slow', sub: 'minutes, or millions of years',
    body: `
      <p class="lede">Some changes happen fast. A landslide can happen in minutes. A volcano can erupt in hours.</p>
      <p>Some changes are very, very slow. A river wears away rock, bit by bit.</p>
      <p>The Colorado River made the Grand Canyon this way. It took about ${lo} to ${hi} million years.</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: 'A landslide and a canyon',
  },
  {
    kicker: '9.2 · Grade 2', title: 'Water moves land', sub: 'a sand hill in a tray',
    body: `
      <p class="lede">Build a sand hill in a tray. Pour ${M.POUR2} cups of water on top.</p>
      <p>The water runs down. It carries sand with it and spreads it out at the bottom.</p>
      <p>Moving water, wind and ice carry land away. This is called <b>erosion</b>.</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: 'Water washes a sand hill',
  },
  {
    kicker: '9.3 · Grade 2', title: 'Slow it down', sub: 'plants, walls and fences',
    body: `
      <p class="lede">A class makes two hills. One is bare. One has plants. Both get the same rain.</p>
      <p>The bare hill lost ${M.BARE3} cups of sand. The planted hill lost only ${M.PLANTED3}.</p>
      <p>Roots hold the soil in place. People also build walls, fences and dams to slow wind and water down.</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: 'A bare hill and a planted hill',
  },
  {
    kicker: '9.4 · Grade 2', title: 'Maps of land and water', sub: 'looking down from above',
    body: `
      <p class="lede">A <b>map</b> is a picture of a place seen from above.</p>
      <p>It shows the shapes of the land and the water: ${M.FEATURES4.join(', ')}.</p>
      <p>Land is high or flat. A river is long and thin. A lake has land all around it. The ocean is huge.</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: 'Land and water from above',
  },
  {
    kicker: '9.5 · Grade 2', title: 'Where water is', sub: 'salty, fresh, solid, liquid',
    body: `
      <p class="lede">Think of all the water on Earth as ${M.DROPS5} drops.</p>
      <p>About ${M.OCEAN_PCT} drops are in the <b>ocean</b>. Ocean water is salty.</p>
      <p>The rest is mostly ice, and water under the ground. Only a tiny bit is in rivers and lakes. They are fresh water.</p>
      <p>Water can be solid, like ice and snow. It can be liquid, like rain. Warm ice melts into water.</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: 'Where Earth’s water is',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: 'Rain runs down it.', facts: () => [] },
  lake0: { text: 'Sand settles at the bottom.', facts: () => [] },
  sand0: { text: 'Moving water carries it down.', facts: () => [['grains drawn', `${M.GRAINS0}`]] },
  slide1: { text: 'Fast: done in minutes.', facts: () => [['how fast', 'minutes']] },
  canyon1: { text: 'Slow: a river wears the rock away.', facts: s => [['Grand Canyon', `about ${lo} to ${hi} million years`], ['shown', `${M.years1(s.c).toFixed(1)} million years`]] },
  tray2: { text: 'A sand hill at one end.', facts: () => [] },
  water2: { text: 'Poured on top of the hill.', facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: 'Carried down and spread out: erosion.', facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: 'No roots to hold the soil.', facts: () => [['sand washed down', `${M.BARE3} cups`]] },
  planted3: { text: 'Roots hold the soil in place.', facts: () => [['sand washed down', `${M.PLANTED3} cups`]] },
  washed3: { text: 'One grain for each cup.', facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: 'High land and flat land.', facts: () => [['shapes', 'mountain, hill, flat land']] },
  water4: { text: 'A river, a lake and the ocean.', facts: s => [['named now', M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: 'Most of Earth’s water is in the salty ocean.', facts: () => [['ocean', `about ${M.OCEAN_PCT} of ${M.DROPS5}`], ['everything else', `about ${M.DROPS5 - M.OCEAN_PCT} of ${M.DROPS5}`]] },
  ice5: { text: 'Solid water. It melts when warm.', facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};
