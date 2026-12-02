// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Body structures and senses', sub: 'parts that help living things survive',
    body: `
      <p class="lede">Every living thing is built from parts. Each part has a job that helps it live, grow and make more of its kind.</p>
      <p>In the figure, water climbs from the roots of a plant, up its stem, to its leaves. Later pages look inside an animal, follow light into an eye, and watch a child catch a ball.</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: 'A flowering plant',
  },
  {
    kicker: '6.1 · Grade 4', title: 'Plant parts and their jobs', sub: 'roots, stems, leaves, flowers and thorns',
    body: `
      <p class="lede">A plant’s parts work together to keep it alive. Each part has its own job.</p>
      ${rows(['part', 'its job'], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>Watch the blue water. It goes in at the roots, up the stem and out to the leaves. Some parts are <b>outside</b> structures, like thorns and flowers. Others are <b>inside</b>, like the tiny tubes in the stem that carry the water.</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: 'Water climbing a plant',
  },
  {
    kicker: '6.2 · Grade 4', title: 'Inside and outside an animal', sub: 'organs that keep a body working',
    body: `
      <p class="lede">Animals have parts inside and outside their bodies. Each one helps the animal survive.</p>
      ${rows(['inside', 'its job'], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>In the figure, the red heart beats and the blue lungs fill with air. A resting adult’s heart beats about ${M.HEART.lo} to ${M.HEART.hi} times a minute.</p>
      <p>Outside parts help too: ${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}.</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: 'Organs inside a body',
  },
  {
    kicker: '6.3 · Grade 4', title: 'How we see', sub: 'light bounces off things and into our eyes',
    body: `
      <p class="lede">You see an object when light bounces off it and enters your eyes.</p>
      <p>A lamp makes its own light. An apple does not. Light from the lamp hits the apple and bounces off. Some of that light travels into the eye, so the eye sees the apple.</p>
      <p>Then the lamp goes off. No light bounces off the apple, so the eye sees nothing. That is why you cannot see in a dark room.</p>
      <p>Light is very fast. It travels about ${k(M.LIGHT_KM_S)} kilometers every second.</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: 'Lamp, apple, eye',
  },
  {
    kicker: '6.4 · Grade 4', title: 'Senses, brain and response', sub: 'sense it, think about it, then act',
    body: `
      <p class="lede">Your senses gather information. Your brain makes sense of it and decides what to do.</p>
      <p>The five senses are ${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}.</p>
      <p>In the figure, the eyes see a ball. A message travels to the brain. The brain sends a message to the arms, and the hands catch the ball. All of this takes less than a second.</p>
      <p>The brain also <b>remembers</b>. With practice, you catch faster. In a made-up class test, a dropped ruler fell less each try before it was caught:</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [['ruler fell (cm)', ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: 'Seeing a ball and catching it',
  },
];

export const PLATES = {
  soil1: { text: 'Soil holds water and the roots.', facts: () => [] },
  roots1: { text: `Roots: ${M.PLANT[0][1]}.`, facts: () => [] },
  stem1: { text: `The stem ${M.PLANT[1][1]}.`, facts: () => [] },
  thorns1: { text: `Thorns ${M.PLANT[4][1]}.`, facts: () => [] },
  leaves1: { text: `Leaves ${M.PLANT[2][1]}.`, facts: () => [] },
  flower1: { text: `The flower ${M.PLANT[3][1]}.`, facts: () => [] },
  water1: { text: 'Water from the soil, moving in at the roots and up the stem to the leaves.', facts: () => [] },
  skin2: { text: `Skin: ${M.OUTSIDE[0][1]}.`, facts: () => [] },
  brain2: { text: `The brain ${M.ORGANS[0][1]}.`, facts: () => [] },
  lungs2: { text: `The lungs ${M.ORGANS[2][1]}.`, facts: () => [['breaths in the figure', `${M.perMinute(M.BREATH)} a minute`]] },
  heart2: { text: `The heart ${M.ORGANS[1][1]}.`, facts: () => [['resting adult', `${M.HEART.lo}–${M.HEART.hi} beats a minute`], ['in the figure', `${M.perMinute(M.BEAT)} a minute`]] },
  stomach2: { text: `The stomach ${M.ORGANS[3][1]}.`, facts: () => [] },
  table3: { text: 'A table for the apple to sit on.', facts: () => [] },
  lamp3: { text: 'The lamp makes its own light.', facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: 'The apple makes no light of its own. We see it by the light that bounces off it.', facts: () => [] },
  eye3: { text: 'The eye sees the apple only when light from the apple enters it.', facts: s => [['sees the apple', M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: 'Light from the lamp, bouncing off the apple and into the eye.', facts: () => [['speed', `about ${k(M.LIGHT_KM_S)} km each second`]] },
  dark3: { text: 'With the lamp off, no light bounces off the apple, so nothing is seen.', facts: () => [] },
  kid4: { text: 'A child about to catch a ball.', facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: 'The eyes sense the ball coming.', facts: () => [] },
  arms4: { text: 'The arms and hands move when the brain sends them a message.', facts: () => [] },
  ball4: { text: 'A ball thrown toward the child.', facts: () => [] },
  nerves4: { text: 'The message: from the eyes to the brain, then from the brain to the arms.', facts: s => [['now', M.STEP(s.c)]] },
};
