// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: 'The wave: a paper model of the print’s composition, simplified.', facts: () => [['color', 'Prussian blue'], ['shape', 'a curling crest with claw-like foam']] };
const boats = { text: `${M.BOATS} long, narrow boats, rowed hard through the waves.`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: 'Mount Fuji: the subject of the whole series, and the smallest thing in the picture.', facts: () => [['size in the picture', 'small'], ['place', 'center, under the curl']] };

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Art across cultures and time', sub: 'how to look at, talk about and judge any artwork',
    body: `
      <p class="lede">People in every culture and every age have made art. Looking closely at it, and putting what you see into words, is a skill you can learn.</p>
      <p>Art critics often work in four steps, always in this order:</p>
      ${tbl(['step', 'the question', 'what you do'], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>The order matters. If you judge first (“I don’t like it”), you stop looking. Describing and analyzing first gives you evidence, so your judgment is more than a feeling.</p>
      <p>This chapter works through all four steps on one famous print from Japan, then sets it beside art from other places and times.</p>`,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: 'The four steps',
  },
  {
    kicker: '4.1', title: 'Describe', sub: 'what is there, and nothing else',
    body: `
      <p class="lede">The work: <b>${W.title}</b>, often called <b>${W.nick}</b>, by ${W.artist}, ${W.date}.</p>
      <p>To <b>describe</b>, list only what anyone could see. No opinions yet.</p>
      ${tbl(['you see', 'details'], M.SEE)}
      <p>Notice the size: about ${W.cm[0]} by ${W.cm[1]} cm, bigger than a sheet of notebook paper. It was made to be printed many times and sold cheaply, not to hang alone in a museum.</p>
      <p>The figure is a simplified paper model of the print’s composition, not the print itself.</p>`,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: 'The Great Wave, as a paper model',
  },
  {
    kicker: '4.2', title: 'Analyze', sub: 'how the elements and principles are used',
    body: `
      <p class="lede">To <b>analyze</b>, explain how the artwork is organized, using the words of Chapter 1.</p>
      <ul class="rules"><li><b>Movement:</b> the eye rides up the wave, around the claw-like curl, and drops to Fuji.</li><li><b>Scale and contrast:</b> the huge wave against the tiny boats and tiny mountain.</li><li><b>Emphasis:</b> Fuji is small, but it sits near the center, framed in the hollow under the curl.</li><li><b>Repetition:</b> the little wave in front has a peak shaped like Fuji’s, an echo that ties the two together.</li><li><b>Color:</b> a limited palette of blues, which unifies the picture.</li></ul>
      <p>Each point names an element or principle and says where it is. That is what makes it analysis, not just liking or disliking.</p>`,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: 'The path the eye follows',
  },
  {
    kicker: '4.3', title: 'Interpret', sub: 'meaning, and the context that explains it',
    body: `
      <p class="lede">To <b>interpret</b>, say what the work means or how it feels, and back it up with evidence from the first two steps.</p>
      <p>One interpretation: the sea is huge and dangerous, the people in the boats are small and struggling, and Fuji sits calm and still beyond it all. Nature’s power, against something that lasts.</p>
      <p><b>Context</b>, facts about when, where and why it was made, can strengthen an interpretation. But only some facts are <b>relevant</b>:</p>
      ${tbl(['fact', 'helps explain it?'], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>Hokusai was about ${M.AGE[0]} when he made it, living in ${W.place}.</p>`,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: 'Sorting relevant context',
  },
  {
    kicker: '4.4', title: 'Judge', sub: 'a judgment backed by criteria',
    body: `
      <p class="lede">To <b>judge</b>, decide whether the work succeeds, and say why. Good judgments use <b>criteria</b>: the standards you measure against.</p>
      ${tbl(['criterion', 'the question'], [['composition', 'Do the parts work together to lead the eye?'], ['craftsmanship', 'Is it made with skill and care?'], ['expression', 'Does it make you feel or think something?'], ['originality', 'Is it a fresh idea or a fresh way of showing one?']])}
      <p>The bars show one viewer’s ratings, out of ${M.MAXR}, as an example; another viewer might weigh things differently. What makes a judgment strong is not the score, but that each rating points back to evidence.</p>
      <p>You can judge your own work the same way, which is how artists revise.</p>`,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: 'Four criteria, rated',
  },
  {
    kicker: '4.5', title: 'Across cultures and time', sub: 'what art tells us about the people who made it',
    body: `
      <p class="lede">Art shows how people lived and what they valued. The same four steps work for art from any place and time.</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>The timeline puts them in order, oldest first. It is not to scale: the gap from Lascaux to the pyramid alone is more than 12,000 years.</p>
      <p>Each work answers different needs: a tomb for a ruler, a temple for a goddess, a print anyone could afford. Asking “who made this, and for whom?” is part of interpreting it. Art also travels: Japanese prints like ${W.nick} were collected by European painters in the late 1800s, and Vincent van Gogh copied some of them.</p>`,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: 'A timeline of works',
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `Step ${i + 1}, ${k}: ${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: 'The path the eye follows, set by the wave’s curve.', facts: () => [['from', 'the wave’s left foot'], ['to', 'Mount Fuji']] },
  frame: { text: 'The hollow under the curl works like a frame around Fuji.', facts: () => [['frames', 'Mount Fuji']] },
  trays: { text: 'Two trays: context that helps explain the meaning, and context that does not.', facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ['not relevant', `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: 'Facts about the work, sorted one at a time.', facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `Four criteria, each a scale out of ${M.MAXR}.`, facts: () => M.CRITERIA.map(([n]) => [n, `out of ${M.MAXR}`]) },
  ratings: { text: 'One viewer’s ratings, as an example of a judgment with criteria.', facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: 'A timeline from about 17,000 years ago to 1889, in order but not to scale.', facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: 'Six works from six cultures.', facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};
