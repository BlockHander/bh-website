// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, '“The Ant and the Grasshopper,” a fable by Aesop, retold for Atlas');

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Reading stories', sub: 'characters, plot, theme and point of view',
    body: `
      <p class="lede">A story has characters, a problem, and events that build to a turning point. Under it all is a message about life: the theme.</p>
      ${FABLE}
      <p>The figure is this story’s <b>plot</b>, drawn as a mountain. Each block is one part, and the taller the block, the more tense the story is there.</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: 'A story mountain',
  },
  {
    kicker: '2.1 · Grades 3–5', title: 'Characters', sub: 'what they do and say shows who they are',
    body: `
      <p class="lede">A character’s <b>traits</b> are what they are like inside: brave, selfish, curious. Writers rarely tell you. They show you.</p>
      <p>Look at three kinds of evidence: what a character <b>does</b>, what they <b>say</b>, and what they <b>think or feel</b>.</p>
      ${rows(['evidence', 'from the story'], M.TRAIT.evidence)}
      <p>All three point the same way: Ant is <b>${M.TRAIT.trait}</b>. Grasshopper ${M.OTHER.evidence[0]} and asks, ${M.OTHER.evidence[1]} He is <b>${M.OTHER.trait}</b>.</p>
      <p>Then ask <b>why</b> a character acts (their motive) and how their actions move the story along. Grasshopper’s choice to sing all summer is what leaves him hungry in winter.</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: 'Evidence builds a character',
  },
  {
    kicker: '2.2 · Grades 3–5', title: 'Plot', sub: 'how the events build',
    body: `
      <p class="lede">The <b>plot</b> is the chain of events in a story. Each event leads to the next.</p>
      ${rows(['part', 'in the fable'], M.PLOT.map(([a, b]) => [a, b]))}
      <p>The <b>climax</b> is the turning point, the moment of most tension. Here it is winter, when Grasshopper has nothing to eat. After it, the story winds down to the <b>resolution</b>, where the problem is settled.</p>
      <p>Longer stories split into <b>chapters</b>. Each chapter builds on the ones before it, the way each block builds on the last.</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: 'The plot, part by part',
  },
  {
    kicker: '2.3 · Grades 3–5', title: 'Theme and summary', sub: 'the lesson under the events',
    body: `
      <p class="lede">The <b>theme</b> is the message about life that a story teaches. A <b>topic</b> is just what it is about.</p>
      <p>The topic here is ${M.TOPIC}. The theme is a whole sentence: <b>${M.THEME}</b></p>
      <p>To find a theme, look at the key details and ask what lesson they add up to. In the figure, three details hold up the theme like pillars:</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>A <b>summary</b> tells the most important events in a few sentences, in order, in your own words, without your opinion:</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: 'A theme held up by details',
  },
  {
    kicker: '2.4 · Grades 3–5', title: 'Point of view', sub: 'who is telling the story',
    body: `
      <p class="lede">The <b>narrator</b> is the voice telling the story. The narrator’s <b>point of view</b> shapes what you learn.</p>
      <ul class="rules">
        <li><b>First person</b>: the narrator is a character in the story and says <i>I</i> and <i>me</i>. You only know what that character knows and feels.</li>
        <li><b>Third person</b>: the narrator is outside the story and says <i>he</i>, <i>she</i> and <i>they</i>. The narrator can show many characters.</li>
      </ul>
      ${story([M.THIRD], 'third person')}
      ${story([M.FIRST], 'the same moment in first person, told by Grasshopper (written for Atlas)')}
      <p>Grasshopper telling it makes his choice sound sensible. That is why a reader must ask: whose view is this? Your own point of view may be different from a narrator’s or a character’s.</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: 'A narrator outside, then inside',
  },
  {
    kicker: '2.5 · Grades 3–5', title: 'Inferences and evidence', sub: 'reading between the lines',
    body: `
      <p class="lede">An <b>inference</b> is a smart guess. You make it from clues in the text plus what you already know.</p>
      ${story([M.INFER.text], 'written for Atlas')}
      <p>The text never says the dog is lost. But the clues (${M.INFER.clues.join(', ')}) plus what you know (${M.INFER.know}) add up: <b>${M.INFER.then}</b></p>
      <p>When you answer a question about a story, back it up. <b>Quote</b> the exact words in quotation marks, or point to the detail, and explain how it supports your answer.</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: 'Clues plus what you know',
  },
  {
    kicker: '2.6 · Grades 3–5', title: 'Comparing stories', sub: 'alike and different',
    body: `
      <p class="lede">Two very different stories can share the same theme. Comparing them shows what each one does its own way.</p>
      ${story(M.SNOW, '“The Snow Day Plan,” written for Atlas')}
      <p>The figure sorts the two stories in a Venn diagram. The overlap holds what both share.</p>
      ${rows(['', 'the fable', 'The Snow Day Plan'], [['characters', 'Ant and Grasshopper', 'Ava and Max'], ['setting', 'a field, summer to winter', 'a house, one stormy night'], ['kind of story', 'fable (animals that talk)', 'realistic fiction'], ['theme', M.THEME, M.THEME]])}
      <p>Compare stories by their characters, settings, plots and themes. Fables, myths and folktales from many cultures often teach the same lessons.</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: 'Two stories, one theme',
  },
];

export const PLATES = {
  mtEvents: { text: 'Each block is one part of the plot; its height is how tense the story is there.', facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: 'The turning point: the tallest block.', facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: 'The reader moves through the events in order.', facts: s => [['now at', M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: 'The lines of the story that show Ant’s trait.', facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ['shown by', 'actions and words']] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ['shown by', M.OTHER.evidence[0]]] },
  chEvidence: { text: 'Each piece of evidence carries part of the trait to the character.', facts: () => [['kinds', 'does, says, thinks or feels']] },
  thDetails: { text: 'The key details of the story.', facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: 'The lesson the details add up to.', facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: 'The world of the story and its characters.', facts: () => [['characters', 'Ant, Grasshopper']] },
  pvNarrator: { text: 'The voice telling the story.', facts: s => [['point of view', M.pov4(s.c) > 0.5 ? 'first person (I)' : 'third person (he, she)']] },
  inClues: { text: 'What the text tells you.', facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: 'What you already know from life.', facts: () => [['I know', M.INFER.know]] },
  inInference: { text: 'Clues plus what you know.', facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: 'The fable.', facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: 'The realistic story.', facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: 'What both stories share.', facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};
