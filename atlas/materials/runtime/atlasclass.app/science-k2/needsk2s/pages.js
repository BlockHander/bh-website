// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'What living things need', sub: 'to stay alive and grow',
    body: `
      <p class="lede">Plants and animals are <b>living things</b>. They need things to live.</p>
      <p>A plant needs ${list(M.PLANT_NEEDS)}.</p>
      <p>An animal needs ${list(M.ANIMAL_NEEDS)}.</p>
      <p>Here the rabbit goes to the pond for a drink.</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: 'A plant and a rabbit',
  },
  {
    kicker: '3.1 · Kindergarten', title: 'What plants need', sub: 'water and light',
    body: `
      <p class="lede">A class tests two plants for ${M.DAYS1} days.</p>
      <p>Both get light. Both start ${M.START1} cm tall. Only one gets water.</p>
      <table class="data"><tr><th>plant</th><td>water</td><td>no water</td></tr><tr><th>after ${M.DAYS1} days</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm, drooping</td></tr></table>
      <p>Plants need <b>water</b> and <b>light</b> to grow. They do not eat food like we do. They use light to make their own.</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: 'Watered and not watered',
  },
  {
    kicker: '3.2 · Kindergarten', title: 'What animals need', sub: 'food, water, air and shelter',
    body: `
      <p class="lede">Animals need <b>food</b>. Some eat plants. Some eat other animals.</p>
      <p>They need <b>water</b> to drink and <b>air</b> to breathe.</p>
      <p>Many need <b>shelter</b>, a safe place to rest. This rabbit rests in a burrow.</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: 'Food, water and shelter',
  },
  {
    kicker: '3.3 · Kindergarten', title: 'Living things change places', sub: 'roots push, animals dig',
    body: `
      <p class="lede">Plants and animals can change the land around them.</p>
      <p>A tree’s roots grow thick under a sidewalk. They push it up and crack it.</p>
      <p>A squirrel digs holes to hide nuts. Beavers cut trees and build dams across streams.</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: 'Roots and a digging squirrel',
  },
  {
    kicker: '3.4 · Kindergarten', title: 'A place to live', sub: 'where needs are met',
    body: `
      <p class="lede">Animals live where they can find what they need.</p>
      <p>Here the Sun gives the grass light. The pond gives water. The grass is food for the rabbit.</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a} gives ${b} ${w}</li>`).join('')}</ul>
      <p>The plants, the animals and the place all go together.</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: 'Sun, grass, pond and rabbit',
  },
  {
    kicker: '3.5 · Kindergarten', title: 'People can help', sub: 'care for the land, water and air',
    body: `
      <p class="lede">People change the land, too. We can make changes that help.</p>
      <p><b>Recycle</b> cans, bottles and boxes. They get made into new things.</p>
      <p>Plant trees. A class plants ${M.TREES5}. Trees give animals homes and food.</p>
      <p>Use less. Turn off the water while you brush your teeth.</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: 'Recycling and planting trees',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: 'Light for the plant.', facts: () => [['gives', 'light']] },
  plant0: { text: 'A plant needs water, light, air and room to grow.', facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: 'Water for living things.', facts: () => [['gives', 'water']] },
  rabbit0: { text: 'A rabbit needs food, water, air and shelter.', facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: 'Both plants get the same light.', facts: () => [['light', 'both']] },
  wet1: { text: 'This plant gets water and light.', facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: 'This plant gets light but no water.', facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: 'Grass is food for a rabbit.', facts: () => [['need', 'food']] },
  pond2: { text: 'The rabbit drinks here.', facts: () => [['need', 'water']] },
  burrow2: { text: 'A safe place to rest.', facts: () => [['need', 'shelter']] },
  rabbit2: { text: 'The rabbit goes where its needs are.', facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: 'The tree grows next to the sidewalk.', facts: () => [['changes', 'the sidewalk']] },
  roots3: { text: 'Growing roots push the sidewalk up.', facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : 'a little']] },
  squirrel3: { text: 'The squirrel digs to hide nuts.', facts: () => [['changes', 'the ground']] },
  sun4: { text: 'The Sun gives the grass light.', facts: () => [['gives', 'light']] },
  grass4: { text: 'Grass needs light and water. It is food.', facts: () => [['gets', 'light, water'], ['gives', 'food']] },
  pond4: { text: 'Water for the grass and the rabbit.', facts: () => [['gives', 'water']] },
  rabbit4: { text: 'The rabbit lives where it finds what it needs.', facts: () => [['gets', 'food, water']] },
  links4: { text: 'Each arrow shows what goes where.', facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}: ${a} to ${b}`]]; } },
  bin5: { text: 'Cans, bottles and boxes get made into new things.', facts: s => [['in the bin', `${M.inBin5(s.c)}`]] },
  trees5: { text: 'New trees: homes and food for animals.', facts: () => [['planted', `${M.TREES5}`]] },
};
