// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Plant and animal parts', sub: 'parts that help them live',
    body: `
      <p class="lede">A plant has parts. An animal has parts too.</p>
      <p>Each part has a job. The parts help it get what it needs and stay safe.</p>
      <p>Watch the plant grow. Look for its ${M.PARTS.length} parts: ${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: 'A plant and its parts',
  },
  {
    kicker: '5.1 · Grade 1', title: 'Plant parts', sub: 'what each part does',
    body: `
      <p class="lede">Each part of a plant has a job.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>Watch the water. It goes in at the roots, up the stem, and out to the leaves.</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: 'Water moves up a plant',
  },
  {
    kicker: '5.2 · Grade 1', title: 'Animal parts', sub: 'to move, to sense, to stay safe',
    body: `
      <p class="lede">Animals have parts that help them live.</p>
      <p>A rabbit has strong <b>legs</b> to hop and run. It has <b>eyes</b> to see and long <b>ears</b> to hear.</p>
      <p>A turtle has a hard <b>shell</b>. When danger comes, it pulls its head inside.</p>
      <p>Wings, fins, claws and fur help other animals.</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: 'A rabbit and a turtle',
  },
  {
    kicker: '5.3 · Grade 1', title: 'Copy nature', sub: 'ideas from plants and animals',
    body: `
      <p class="lede">A burr is a seed case covered in tiny hooks.</p>
      <p>The hooks catch on an animal’s fur. That is how the seeds get carried far away.</p>
      <p>In ${M.IDEA_YEAR3}, a man named George de Mestral came home from a walk with his dog. Burrs were stuck all over the dog’s fur.</p>
      <p>He made a tape with tiny hooks on one side and loops on the other. We call it <b>hook-and-loop tape</b>. It may be on your shoes!</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: 'A burr and hook-and-loop tape',
  },
  {
    kicker: '5.4 · Grade 1', title: 'Parents help their young', sub: 'calling and feeding',
    body: `
      <p class="lede">Baby birds cannot find food yet.</p>
      <p>The ${M.CHICKS4} chicks open their beaks and call. The parent hears them. It flies to the nest with food.</p>
      <p>Many parents feed their young, keep them warm and keep them safe. Young animals cry or call when they need help.</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: 'A parent bird feeds its chicks',
  },
  {
    kicker: '5.5 · Grade 1', title: 'Like their parents', sub: 'alike, but not exactly',
    body: `
      <p class="lede">Young animals look a lot like their parents.</p>
      <p>These ${M.PUPS5} young have the same shape as their parent. They have four legs, a tail and two ears.</p>
      <p>But they are not exactly alike. One has a dark coat. One has floppy ears. They are also smaller.</p>
      <p>Young plants are like their parent plants in the same way.</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: 'A parent and its young',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: 'Roots grow down into the soil.', facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: 'Every part has a job.', facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: 'Roots take in water from the soil.', facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: 'Stem, leaves and flower.', facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: 'Water goes up from the roots to the leaves.', facts: () => [['path', 'roots, stem, leaves']] },
  animal2: { text: 'Legs to move. Eyes to see. Ears to hear.', facts: () => [['legs', '4'], ['ears', '2, long']] },
  turtle2: { text: 'A hard shell keeps it safe.', facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: 'Soft hairs. Hooks catch on them.', facts: () => [] },
  burr3: { text: 'A seed case with tiny hooks.', facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: 'Hooks on one side, loops on the other.', facts: () => [['idea', `${M.IDEA_YEAR3}, from burrs`]] },
  nest4: { text: 'The chicks stay in the nest.', facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: 'They call with open beaks.', facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: 'The parent brings food.', facts: () => [['food', 'a worm']] },
  parent5: { text: 'The grown-up animal.', facts: () => [['size', 'big']] },
  young5: { text: 'Like the parent, but not exactly.', facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `${p.coat === 'dark' ? 'dark' : 'light'} coat, ears ${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};
