// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Matter and its changes', sub: 'particles, properties and new substances',
    body: `
      <p class="lede"><b>Matter</b> is anything that has weight and takes up space. Water, sugar, air and you are all matter.</p>
      <p>All matter is made of <b>particles</b> far too small to see. In the figure, sugar is stirred into water. The sugar seems to vanish, but the scale shows it is still there: ${M.WATER_G} g of water and ${M.SUGAR_G} g of sugar weigh ${M.SOLUTION_G} g together.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: 'Sugar in water, on a scale',
  },
  {
    kicker: '8.1 · Grade 5', title: 'Particles too small to see', sub: 'air is matter too',
    body: `
      <p class="lede">You cannot see air, but it is made of particles. Pump air into a balloon, and the particles push out on the skin from inside. The balloon grows.</p>
      <p>Air has weight too. About ${M.AIR_G_PER_L} g of air fills each liter. So a ${M.BALLOON_L}-liter balloon (a made-up size) holds about ${M.BALLOON_AIR_G} g of air.</p>
      <p>Each red ball in the figure stands for many, many real particles. Real ones are far too small to see, even with a hand lens.</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: 'A balloon filling with air',
  },
  {
    kicker: '8.2 · Grade 5', title: 'Dissolving', sub: 'the sugar is still there',
    body: `
      <p class="lede">When sugar <b>dissolves</b>, it breaks into particles too small to see. They spread out among the water particles.</p>
      <p>You can’t see the sugar anymore, but you can taste it. And the scale shows it is still there (made-up amounts):</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ['sugar water', `${M.SOLUTION_G} g`]])}
      <p>Let the water dry up, and the sugar is left behind in the glass.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: 'Sugar spreading through water',
  },
  {
    kicker: '8.3 · Grade 5', title: 'Changing form keeps the weight', sub: 'melting, freezing and boiling',
    body: `
      <p class="lede">Matter can change form: ice <b>melts</b> into water, water <b>freezes</b> into ice, and water boils into a gas.</p>
      <p>When matter changes form, its weight stays the same. An ice cube of ${M.ICE_G} g (made-up) melts into ${M.ICE_G} g of water. No particles were added or taken away. They only moved differently.</p>
      <p>This is true for every change: the total weight of matter is <b>conserved</b> (kept the same).</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: 'An ice cube melting on a scale',
  },
  {
    kicker: '8.4 · Grade 5', title: 'Properties of materials', sub: 'how to tell one material from another',
    body: `
      <p class="lede">A <b>property</b> is something you can observe or test about a material. Properties help you identify it.</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>In the figure, a magnet passes over every object. It pulls up only the steel nail. Copper and aluminum are metals too, but a magnet does not pull them.</p>
      <p>Other properties: color, hardness and whether a material is a solid, liquid or gas.</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: 'A magnet over six materials',
  },
  {
    kicker: '8.5 · Grade 5', title: 'Mixing to make something new', sub: 'new substances, and the same weight',
    body: `
      <p class="lede">Sometimes mixing two substances makes a <b>new substance</b> with new properties.</p>
      <p>Baking soda (a powder) and vinegar (a liquid) mixed together fizz. They make a gas, carbon dioxide, that was not there before. In a sealed bag the gas puffs the bag up.</p>
      <p>Nothing got in or out of the bag, so the weight stays the same (made-up amounts):</p>
      ${rows(['', 'weight'], [['baking soda', `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ['before and after', `${M.BAG_G} g`]])}
      <p>Not every mix makes something new. Sand and iron filings make a <b>mixture</b>. Each keeps its own properties, so a magnet can pull the iron back out.</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: 'Baking soda and vinegar in a sealed bag',
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: 'A pump pushing air into the balloon.', facts: () => [] },
  balloon1: { text: 'The balloon grows because the air inside takes up space.', facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: 'Air particles: too small to see, but they push on the balloon and have weight.', facts: () => [['1 liter of air', `about ${M.AIR_G_PER_L} g`], [`${M.BALLOON_L} liters`, `about ${M.BALLOON_AIR_G} g`]] },
  scale2: { text: 'The scale reads the same before and after the sugar dissolves.', facts: () => [['water + sugar', `${M.WATER_G} g + ${M.SUGAR_G} g`], ['sugar water', `${M.SOLUTION_G} g`]] },
  glass2: { text: 'A glass of water. Its particles (blue) are always moving.', facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: 'Sugar particles (red) spread out among the water particles. They are too small to see, but still there.', facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : 'a lump']] },
  scale3: { text: 'The scale reads the same while the ice melts.', facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: 'Ice: solid water. Warmed, it melts into a liquid.', facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: 'The melted water: the same particles, now a liquid.', facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: 'Six objects made of six materials.', facts: () => [] },
  magnet4: { text: 'A magnet. It pulls iron and steel, so of these six it picks out only the nail.', facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: 'The scale reads the same before and after the fizzing.', facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: 'A sealed bag: nothing can get in or out.', facts: s => [['bag', M.fizz(s.c) > 0.3 ? 'puffed up' : 'flat']] },
  vinegar5: { text: 'Vinegar, a liquid.', facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: 'Baking soda, a white powder. It changes into new substances as it fizzes.', facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: 'Carbon dioxide gas: a new substance made by the mixing.', facts: () => [['total weight', `${M.BAG_G} g, unchanged`]] },
};
