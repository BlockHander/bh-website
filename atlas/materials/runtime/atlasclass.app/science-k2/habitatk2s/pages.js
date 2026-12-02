// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Habitats, seeds and pollinators', sub: 'plants and animals help each other',
    body: `
      <p class="lede">A bee visits a flower to drink sweet nectar.</p>
      <p>A fine dust called <b>pollen</b> sticks to the bee. The bee carries it to the next flower.</p>
      <p>The bee gets food. The flowers get pollen, so they can make seeds. Plants and animals help each other.</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: 'A bee visits three flowers',
  },
  {
    kicker: '8.1 · Grade 2', title: 'What plants need to grow', sub: 'a fair test',
    body: `
      <p class="lede">Do plants need water and light? A class tests ${M.TEST1.length} plants for ${M.DAYS1} days.</p>
      <p>All three start at ${M.START_CM} cm tall. Only one thing is different for each.</p>
      <table class="data"><tr><th>plant</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>day ${M.DAYS1} (cm)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>The plant with water and light grew to ${ok.cm} cm. The one with ${dry.name.toLowerCase()} drooped. The one with ${dark.name.toLowerCase()} grew thin and weak.</p>
      <p>Plants need <b>water</b> and <b>light</b> to grow well.</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: 'Three plants, two weeks',
  },
  {
    kicker: '8.2 · Grade 2', title: 'How seeds travel', sub: 'wind, fur and water',
    body: `
      <p class="lede">A plant cannot walk. But its seeds can travel.</p>
      <ul class="rules">${M.WAYS2.map(w => `<li>Some seeds, like <b>${w.seed}</b>, ${w.how}.</li>`).join('')}</ul>
      <p>Animals help too. Some eat fruit and drop the seeds far away.</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: 'Seeds travel three ways',
  },
  {
    kicker: '8.3 · Grade 2', title: 'Pollen makes seeds', sub: 'the work of pollinators',
    body: `
      <p class="lede">Many flowers need pollen from another flower to make seeds.</p>
      <p>A bee picks up pollen at the first flower. It brings the pollen to the second flower. Then the second flower can make seeds.</p>
      <p>Animals that carry pollen are called <b>pollinators</b>. Bees, butterflies, moths and some birds and bats are pollinators.</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: 'Pollen from one flower to another',
  },
  {
    kicker: '8.4 · Grade 2', title: 'Habitats', sub: 'many kinds of life in one place',
    body: `
      <p class="lede">A <b>habitat</b> is the place where a plant or animal lives.</p>
      <p>A class counts the kinds of living things they see. In the pond: ${M.POND4.join(', ')}. That is ${M.POND4.length} kinds.</p>
      <p>In the field: ${M.FIELD4.join(', ')}. That is ${M.FIELD4.length} kinds.</p>
      <p>Each habitat has many kinds of living things. Each one gets what it needs there.</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: 'A pond and a field',
  },
  {
    kicker: '8.5 · Kindergarten to grade 2', title: 'Make a model bee', sub: 'test how it works',
    body: `
      <p class="lede">You can make a <b>model</b> of a pollinator.</p>
      <p>Put ${M.DOTS5} dots of powder on a paper flower. Touch it with a fuzzy stick. Then touch a second flower.</p>
      <p>In one try the stick picked up ${M.STUCK5} dots. It left ${M.LEFT5} on the second flower. It works like a bee!</p>
      <p>Try a smooth stick, too. Which one moves more powder?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: 'A fuzzy stick as a model bee',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: 'Flowers make sweet nectar. Bees come to drink it.', facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: 'It carries pollen from flower to flower.', facts: s => [['now at', `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: 'Only one thing is different for each plant.', facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: 'It keeps light away from one plant.', facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: 'Two plants get water.', facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: 'Light, fluffy seeds blow away.', facts: () => [['carried by', 'the wind']] },
  fur2: { text: 'Hooks catch on fur. The seed rides along.', facts: () => [['carried by', 'an animal']] },
  water2: { text: 'A coconut floats far across the sea.', facts: () => [['carried by', 'the water']] },
  flower3: { text: 'The second flower needs pollen from the first.', facts: () => [] },
  seeds3: { text: 'Seeds form after pollen arrives.', facts: () => [['seeds', '6']] },
  bee3: { text: 'A pollinator.', facts: s => [['carrying pollen', M.U(s.c) < 0.5 ? 'yes' : 'some left']] },
  pond4: { text: 'A water habitat.', facts: () => [['kinds', `${M.POND4.length}`], ['living things', M.POND4.join(', ')]] },
  field4: { text: 'A land habitat.', facts: () => [['kinds', `${M.FIELD4.length}`], ['living things', M.FIELD4.join(', ')]] },
  flowers5: { text: 'Paper flowers. Powder stands in for pollen.', facts: () => [['dots at the start', `${M.DOTS5}`]] },
  stick5: { text: 'Fuzzy, like a bee. Powder sticks to it.', facts: () => [['picked up', `${M.STUCK5}`], ['left on flower 2', `${M.LEFT5}`]] },
};
