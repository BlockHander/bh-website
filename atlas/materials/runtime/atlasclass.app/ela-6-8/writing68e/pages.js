// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Informative and narrative writing', sub: 'explaining clearly, and telling a story well',
    body: `
      <p class="lede">Informative writing explains a topic so a reader understands it. Narrative writing tells a story so a reader lives it.</p>
      <p>Both depend on order. An informative essay sorts its facts into sections; a story puts its events in a sequence and decides which moments deserve the most words. The figure begins by sorting facts about ${M.TOPIC.toLowerCase()} into the sections of an essay.</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: 'Facts into sections',
  },
  {
    kicker: '7.1 · Grade 6', title: 'Organizing an informative essay', sub: 'an introduction, sections, a conclusion',
    body: `
      <p class="lede">An informative essay introduces its topic, groups related information into sections, and ends with a conclusion.</p>
      <p>The topic, ${M.TOPIC.toLowerCase()}, splits into three sections: ${M.SECTIONS.join(', ')}. ${M.SECTIONS.map((sct, i) => `Under ${sct}: ${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}.`).join(' ')}</p>
      <p>Each section becomes a paragraph, with a topic sentence that tells the reader what it covers. Headings can help in a longer report. The conclusion pulls the sections together: why do these facts matter?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: 'Three sections',
  },
  {
    kicker: '7.2 · Grade 7', title: 'Developing the topic', sub: 'facts, definitions, details, examples, quotations',
    body: `
      <p class="lede">A topic is developed with <b>relevant</b> support of different kinds.</p>
      <table class="data"><tr><th>kind</th><th>about sea turtles</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p>Use <b>precise language</b>: <i>hatchling</i>, not “baby turtle thing.” Define a word your reader may not know. And keep a formal style: an informative essay explains; it does not chat.</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: 'Five kinds of support',
  },
  {
    kicker: '7.3 · Grade 6', title: 'Telling a story in order', sub: 'narrator, characters, sequence',
    body: `
      <p class="lede">A narrative starts by setting up the situation and the narrator, then moves through events in a clear order.</p>
      <p>The story: ${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}.</p>
      <p>The narrator is ${M.NARRATOR}. Each event leads to the next: the tag sends Maya to Alder Lane; the missing number sends her to a neighbor; the neighbor sends her to Birch Street. A story with clear causes feels like it is going somewhere.</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: 'Five events, in order',
  },
  {
    kicker: '7.4 · Grade 7', title: 'Pacing, dialogue and description', sub: 'slowing down where it matters',
    body: `
      <p class="lede"><b>Pacing</b> is how quickly a story moves. Good writers summarize the ordinary and slow down for the moments that matter.</p>
      <p>The search can be told in a few sentences. The moment at the door deserves a page: ${M.SLOW.join(', ')}. Concrete <b>description</b> (sights, sounds, feelings) and <b>dialogue</b> slow time down, so the reader feels the moment as Maya does.</p>
      ${q('“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.')}
      <p>Ask of every scene: is this a moment to rush through, or to live in?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: 'The key moment, stretched',
  },
  {
    kicker: '7.5 · Grade 8', title: 'Shifts in time, and the ending', sub: 'transitions that move the reader',
    body: `
      <p class="lede">When a story jumps in time or place, a <b>transition</b> tells the reader. A jump back is a <b>flashback</b>.</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” drops the reader into the past; “Now” brings them back. The flashback explains why the lost dog matters so much to Maya: she has lost a pet herself.</p>
      <p>The <b>conclusion</b> of a narrative reflects on what happened. Not just “and then I went home,” but what Maya understood: “I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: 'Into the past and back',
  },
];

export const PLATES = {
  topic: { text: 'The essay’s topic.', facts: () => [['topic', M.TOPIC]] },
  sections: { text: 'The sections: one for each part of the topic.', facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: 'Facts, each placed in its section.', facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: 'The topic, at the center of its support.', facts: () => [['topic', M.TOPIC]] },
  kinds: { text: 'Five kinds of support.', facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: 'The support being added now.', facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: 'The story’s events, in order.', facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: 'Each event, leading to the next.', facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: 'Maya, the narrator.', facts: () => [['point of view', M.NARRATOR]] },
  summarized: { text: 'Events told quickly, in summary.', facts: () => [] },
  moment: { text: 'The key moment, slowed down.', facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: 'The story’s present.', facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: 'The past: a flashback.', facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: 'Transitions that carry the reader between times.', facts: () => [['back', '“Four years earlier”'], ['forward', '“Now”']] },
  reader: { text: 'Where the story is, moment to moment.', facts: s => [['now in', M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};
