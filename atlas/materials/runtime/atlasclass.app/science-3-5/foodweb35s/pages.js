// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Food webs and the cycle of matter', sub: 'plants, animals and decomposers',
    body: `
      <p class="lede">Every living thing needs <b>matter</b> to build its body and <b>energy</b> to live.</p>
      <p>Plants make food from air, water and sunlight. Animals get matter and energy by eating plants or other animals. When living things die, decomposers break them down, and the matter goes back to the soil and air to be used again.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: 'A food web',
  },
  {
    kicker: '9.1 · Grade 5', title: 'Plants are built from air and water', sub: 'not from the soil',
    body: `
      <p class="lede">Where does a tree’s wood come from? Mostly from the <b>air</b> and <b>water</b>, not the soil.</p>
      <p>About 400 years ago, Jan Baptist van Helmont planted a ${M.WILLOW.start} lb willow in a pot of ${M.WILLOW.soil} lb of dried soil. He gave it only rain water. After ${M.WILLOW.years} years the tree weighed about ${M.WILLOW.end} lb. The soil had lost only about ${M.WILLOW.lostOz} ounces.</p>
      ${rows(['', 'at the start', `after ${M.WILLOW.years} years`], [['willow', `${M.WILLOW.start} lb`, `about ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `${M.WILLOW.lostOz} oz less`]])}
      <p>Van Helmont thought it was all water. Today we know leaves also take in a gas from the air, <b>carbon dioxide</b>. Using sunlight, plants build their bodies from carbon dioxide and water.</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: 'Van Helmont’s willow',
  },
  {
    kicker: '9.2 · Grade 5', title: 'Energy from the Sun', sub: 'the energy in food was once sunlight',
    body: `
      <p class="lede">Plants capture energy from sunlight and store it in the food they make. The energy in every animal’s food was once energy from the Sun.</p>
      <p>A <b>food chain</b> shows who eats whom: ${M.CHAIN.join(' → ')}. The arrows point the way the energy goes, from the food to the eater.</p>
      <p>Animals use most of the energy they eat to move, grow and keep warm. Only about a tenth is passed on to the next eater (a rule of thumb; made-up amounts):</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: 'A food chain',
  },
  {
    kicker: '9.3 · Grade 5', title: 'Food webs', sub: 'many chains joined together',
    body: `
      <p class="lede">Most animals eat more than one kind of food. Joining many food chains makes a <b>food web</b>.</p>
      <ul class="rules">
        <li><b>Producers</b> make their own food: here, ${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}.</li>
        <li><b>Consumers</b> eat other living things: rabbits eat plants, and foxes and owls eat other animals.</li>
      </ul>
      <p>In this web, the mouse is eaten by the ${M.eatenBy('mouse').join(', the ')}. If the mice disappeared, those animals would have less food.</p>
      <p>The red dot follows one path: ${M.PATH3.join(' → ')}.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: 'Who eats whom',
  },
  {
    kicker: '9.4 · Grade 5', title: 'Decomposers and the cycle of matter', sub: 'nothing is wasted',
    body: `
      <p class="lede"><b>Decomposers</b>, like worms, mushrooms and bacteria, feed on dead plants, dead animals and droppings.</p>
      <p>They break them down into tiny pieces. The minerals go back into the soil, and gases go back into the air. Plants take them in again.</p>
      <p>So matter goes around in a loop: ${M.CYCLE.join(' → ')} → plant again.</p>
      <p>Without decomposers, dead leaves would pile up, and the soil would run out of what plants need.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: 'The loop of matter',
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}: a producer. It makes its own food from air, water and sunlight.` : `${cap(n)}: a consumer.`,
  facts: () => [['eats', M.foodOf(n).join(', ') || 'nothing: it makes food'], ['eaten by', M.eatenBy(n).join(', ') || 'none here']] });
export const PLATES = {
  pot1: { text: 'The pot of dried soil, weighed before and after.', facts: () => [['soil at the start', `${M.WILLOW.soil} lb`], ['lost', `about ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: 'The willow. It grew from a little sapling into a young tree.', facts: s => [['year', String(M.year(s.c))], ['planted at', `${M.WILLOW.start} lb`], [`after ${M.WILLOW.years} years`, `about ${M.WILLOW.end} lb`]] },
  air1: { text: 'Carbon dioxide from the air, taken in by the leaves. Most of the tree’s new matter came from it.', facts: () => [['the tree gained', `about ${M.GAIN} lb`]] },
  water1: { text: 'Rain soaks into the soil, and the roots draw it up into the tree.', facts: () => [] },
  bars1: { text: 'The weighings: the tree gained a lot, and the soil hardly changed.', facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → ${M.WILLOW.lostOz} oz less`]] },
  ground2: { text: 'A meadow.', facts: () => [] },
  sun2: { text: 'The Sun: the source of the energy in every food chain.', facts: () => [] },
  grass2: { text: 'Grass captures sunlight and stores its energy in the food it makes.', facts: () => [['energy', `${M.ENERGY[0]} units (made-up)`]] },
  rabbit2: { text: 'A rabbit eats the grass and gets some of its energy.', facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: 'A fox eats the rabbit and gets some of its energy.', facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: 'Each arrow points from the food to the eater: the way the energy goes.', facts: () => [] },
  energy2: { text: 'Energy from the Sun, passed along the chain. Less is passed on at each step.', facts: () => [['passed on each step', `about 1/${M.TENTH}`]] },
  board3: { text: 'A food web: many food chains joined together.', facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: 'Each arrow goes from the food to the eater.', facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: 'Food moving through the web, carrying matter and energy.', facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: 'The forest floor, where dead leaves fall and rot.', facts: () => [] },
  plant4: { text: 'A plant builds its body from air, water and minerals in the soil.', facts: () => [] },
  animal4: { text: 'An animal eats plants, and their matter becomes its body.', facts: () => [] },
  waste4: { text: 'Fallen leaves, droppings and dead bodies: food for decomposers.', facts: () => [] },
  decomp4: { text: 'Decomposers (worms, mushrooms, bacteria) break leftovers down and return them to the soil and air.', facts: () => [] },
  soil4: { text: 'Soil, holding the minerals the decomposers returned.', facts: () => [] },
  loop4: { text: 'The loop the matter travels.', facts: s => [['now at', M.stage4(s.c)]] },
  matter4: { text: 'Matter going around: the same matter is used again and again.', facts: s => [['now at', M.stage4(s.c)]] },
};
