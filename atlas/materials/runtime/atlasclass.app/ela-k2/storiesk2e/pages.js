// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Reading stories', sub: 'who, where, what happens, and why it matters',
    body: `
      <p class="lede">A story has people or animals in it. Things happen to them.</p>
      ${story}
      <p>This chapter reads this one story in five ways.</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: 'A story map',
  },
  {
    kicker: '4.1 · Kindergarten', title: 'Who and where', sub: 'characters and setting',
    body: `
      <p class="lede">The <b>characters</b> are who the story is about.</p>
      <p>In ${M.TITLE}, the characters are ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}.</p>
      <p>The <b>setting</b> is where and when the story happens. Here it is ${M.SETTING.where}, on ${M.SETTING.when}.</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: 'The story, acted out',
  },
  {
    kicker: '4.2 · Kindergarten and grade 1', title: 'Beginning, middle, end', sub: 'telling the story again',
    body: `
      <p class="lede">To <b>retell</b> a story, tell what happens in order.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>Use the big events. Leave out the small ones.</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: 'Three story cards',
  },
  {
    kicker: '4.3 · Grades 1 and 2', title: 'How characters feel', sub: 'feelings change when things happen',
    body: `
      <p class="lede">Characters have feelings, just like you.</p>
      <p>Pip is happy when her kite flies. She is sad when it gets stuck. The story says, “She felt sad.”</p>
      <p>When Bo helps, things get better. At the end, Pip is happy again.</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: 'Pip’s feelings',
  },
  {
    kicker: '4.4 · Grade 2', title: 'Problem and solution', sub: 'the story mountain',
    body: `
      <p class="lede">Many stories have a <b>problem</b>. The story climbs up to it.</p>
      <p><b>Problem:</b> ${M.PROBLEM}</p>
      <p><b>Solution:</b> ${M.SOLUTION}</p>
      <p>The beginning starts the story. The end wraps it up.</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: 'The story mountain',
  },
  {
    kicker: '4.5 · Grade 2', title: 'The lesson', sub: 'what the story teaches',
    body: `
      <p class="lede">Many stories teach a <b>lesson</b>.</p>
      <p>Look at what the characters do. Pip needs help. Bo helps her. Pip says thank you.</p>
      <p>So the lesson is: <b>${M.LESSON}</b></p>
      <p>A <b>fable</b> is a short story that teaches a lesson. Its characters are often animals that talk.</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: 'Events and the lesson',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: 'Every story has a beginning, a middle and an end.', facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: 'Pip, the main character.', facts: () => [['character', 'Pip the mouse']] },
  setting1: { text: 'Where and when the story happens.', facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: 'Pip is the main character.', facts: () => [['who', 'a mouse']] },
  bo1: { text: 'Bo is Pip’s friend.', facts: () => [['who', 'a bird']] },
  kite1: { text: 'The kite is what the story is about.', facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: 'The parts, in order.', facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: 'The part we are retelling.', facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: 'Up is happy. Down is sad.', facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: 'How Pip feels from start to end.', facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: 'How Pip feels right now.', facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: 'The problem is at the top.', facts: () => [['top', 'the problem']] },
  stops4: { text: 'The four stops on the mountain.', facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: 'Pip, going through the story.', facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: 'What happens in the story.', facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: 'What the story teaches.', facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: 'The events show the lesson.', facts: () => [['events', `${M.EVENTS5.length}`]] },
};
