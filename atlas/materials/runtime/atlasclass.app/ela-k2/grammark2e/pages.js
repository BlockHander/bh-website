// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Grammar and words', sub: 'how words work together',
    body: `
      <p class="lede">Words are like blocks. We put them together to make sentences.</p>
      <p>In <b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b>, the word frog names who. The word jumps tells what the frog does.</p>
      <p>This chapter is about kinds of words and how to build good sentences.</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: 'A sentence of blocks',
  },
  {
    kicker: '7.1 · Kindergarten and grade 1', title: 'Nouns and verbs', sub: 'naming words and action words',
    body: `
      <p class="lede">A <b>noun</b> names a person, a place or a thing: ${of('noun')}.</p>
      <p>A <b>verb</b> is an action, something you do: ${of('verb')}.</p>
      <p>Watch each word go into its tray.</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: 'Sorting nouns and verbs',
  },
  {
    kicker: '7.2 · Kindergarten and grade 1', title: 'More than one', sub: 'adding -s or -es',
    body: `
      <p class="lede">To mean more than one, we usually add <b>-s</b>: ${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}.</p>
      <p>When a word ends in s, x, ch or sh, add <b>-es</b>: ${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}.</p>
      <p>Say boxes. You can hear the extra part at the end.</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: 'One and more than one',
  },
  {
    kicker: '7.3 · Kindergarten and grade 1', title: 'Capitals and end marks', sub: 'fixing a sentence',
    body: `
      <p class="lede">Use a <b>capital letter</b> for:</p>
      <ul class="rules">
        <li>the first word of a sentence</li>
        <li>names of people, like Sam</li>
        <li>days of the week, like Monday</li>
        <li>the word I</li>
      </ul>
      <p>End a telling sentence with a <b>period</b>: <b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: 'Fixing capitals and the end mark',
  },
  {
    kicker: '7.4 · Grades 1 and 2', title: 'Complete sentences', sub: 'a naming part and a telling part',
    body: `
      <p class="lede">A complete sentence has two parts.</p>
      <p>The <b>naming part</b> tells who or what. The <b>telling part</b> tells what they do.</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}” by itself is not a sentence. What does the bird do?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: 'Building sentences',
  },
  {
    kicker: '7.5 · Grades 1 and 2', title: 'Word parts', sub: 'new words from old ones',
    body: `
      <p class="lede">A <b>prefix</b> goes at the start of a word. It changes what the word means.</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>Two small words can also make one new word, a <b>compound word</b>:</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: 'Prefixes and compound words',
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: '“The” comes before a noun.', facts: () => [['kind', 'a little word']] },
  noun0: { text: '“frog” is a noun: who the sentence is about.', facts: () => [['kind', 'noun']] },
  verb0: { text: '“jumps” is a verb: what the frog does.', facts: () => [['kind', 'verb']] },
  end0: { text: 'The period ends the sentence.', facts: () => [['mark', '.']] },
  nouns1: { text: 'Nouns name a person, a place or a thing.', facts: () => [['nouns', of('noun')]] },
  verbs1: { text: 'Verbs are actions.', facts: () => [['verbs', of('verb')]] },
  words1: { text: 'Words to sort.', facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `One ${w}.`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `Add -${e} for more than one.`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: 'The sentence, fixed.', facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: 'A period ends a telling sentence.', facts: () => [['end mark', M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}: the naming part.`, facts: () => [['tells', 'who or what']] }], [`telling4${r}`, { text: `${b.replace('.', '')}: the telling part.`, facts: () => [['tells', 'what they do']] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `The word ${w}.`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [['new word', `${p}${w}`]] }]]),
};
