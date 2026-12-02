// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Theme and point of view', sub: 'what a story means, and who is telling it',
    body: `
      <p class="lede">A story is about more than what happens. Underneath the events is a <b>theme</b>, and every story is told from a <b>point of view</b>.</p>
      <p>This chapter reads one very short story, “The Seed Jars”:</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: 'Details rise into a theme',
  },
  {
    kicker: '2.1 · Grade 6', title: 'Topic and theme', sub: 'a word, or a message',
    body: `
      <p class="lede">The <b>topic</b> is what a story is about, in a word or two. The <b>theme</b> is what the story says about that topic, in a full sentence.</p>
      <p>The topic of “The Seed Jars” is ${M.TOPIC}. Its theme is a statement about generosity: “${M.THEME}”</p>
      <p>Stories rarely state their theme. You infer it from the details, especially from what changes and how the conflict ends. Here, ${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}. That a detail like “${M.DETAILS.find(d => !d.theme).text}” stays below the theme is the point: not every detail carries it.</p>
      <p>A theme is not a single word (“generosity”) and not a summary of the plot (“a man lends seeds”). Test it: does it apply to life beyond this story?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: 'Four details carry the theme',
  },
  {
    kicker: '2.2 · Grade 7', title: 'How a theme develops', sub: 'beginning, middle and end each add to it',
    body: `
      <p class="lede">A theme is built over the whole course of a text. Each part does its own work.</p>
      <p>${M.DEVELOP.map(d => `The <b>${d.part}</b> ${d.adds}.`).join(' ')}</p>
      <p>To analyze how a theme develops, look at where the story starts, what tests the characters, and how the conflict is settled. The ending often confirms or overturns the beginning: the neighbors who laughed are the ones who bring the seeds.</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: 'The theme, part by part',
  },
  {
    kicker: '2.3 · Grade 6', title: 'An objective summary', sub: 'key events, in order, without opinions',
    body: `
      <p class="lede">A <b>summary</b> retells the main events briefly, in order and in your own words. An <b>objective</b> summary leaves out your opinions.</p>
      <p>In the figure each statement is sorted. Key events go in: ${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}. Opinions (“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”) and minor details (“${M.SORT.find(d => d.why === 'a minor detail').text}”) are cut.</p>
      <p>The test for an opinion: could someone reasonably disagree with it? The test for a minor detail: would the story still make sense without it?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: 'Sorting a summary',
  },
  {
    kicker: '2.4 · Grade 6', title: 'Point of view', sub: 'who tells the story, and how much they know',
    body: `
      <p class="lede">The <b>point of view</b> is the position the story is told from.</p>
      <p>In <b>first person</b>, a character tells the story using “I”: ${M.SAMPLES.first} We know only what that character knows and thinks.</p>
      <p>In <b>third person limited</b>, a narrator outside the story uses “he,” “she” and “they,” but follows one character’s thoughts: ${M.SAMPLES.limited}</p>
      <p>In <b>third person omniscient</b>, the narrator knows every character’s thoughts, and even the future: ${M.SAMPLES.omni}</p>
      <p>The point of view decides what a reader can learn. A first-person narrator may be wrong about other people, because we only see them from outside.</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: 'Three points of view',
  },
  {
    kicker: '2.5 · Grade 8', title: 'Dramatic irony', sub: 'when the reader knows more than a character',
    body: `
      <p class="lede"><b>Dramatic irony</b> is a gap between what a character knows and what the reader knows.</p>
      <p>Imagine “The Seed Jars” told another way: in the fall, the reader is shown that ${M.IRONY.secret}, while ${M.IRONY.thinks}. Every scene of his worry now reads differently, because we know what he does not.</p>
      <p>The gap can create <b>suspense</b> (will he find out in time?) or <b>humor</b> (a character confidently gets it wrong). When you see it, ask what the author gains by letting the reader in on the secret.</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: 'Over the wall',
  },
];

export const PLATES = {
  story: { text: '“The Seed Jars,” line by line. The details come from here.', facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: 'The theme: what the story says about its topic, as a sentence.', facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: 'Details from the story. Four carry the theme; one does not.', facts: () => [['carry it', `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: 'The story’s beginning, middle and end.', facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: 'How fully the theme is made after each part (a reading).', facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: 'The summary: key events only, in order.', facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: 'What an objective summary leaves out.', facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: 'Statements about the story, sorted one by one.', facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [['this one', d.text], ['is', d.why]]; } },
  cast: { text: 'The story’s characters.', facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: 'The narrator: the voice telling the story.', facts: s => [['point of view', M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: 'What the narrator can see: the minds the telling can enter.', facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [['minds entered', P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: 'What stands between the character and the truth.', facts: () => [] },
  secret: { text: 'What the reader knows and the character does not.', facts: () => [['secret', M.IRONY.secret]] },
  character: { text: 'Mr. Abara, on the near side of the wall.', facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: 'The reader, who can see over the wall.', facts: () => [] },
};
