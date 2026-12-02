// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every poem and line quoted comes from model.js.
//   Burns, "A Red, Red Rose" (1794): https://www.gutenberg.org/ebooks/1279
//   Dickinson, "Hope is the thing with feathers" (Poems, Second Series, 1891): https://www.gutenberg.org/ebooks/12242
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
import * as M from './model.js';
import { ST } from './world.js';

const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => l ? `<li${i && !lines[i - 1] ? ' style="margin-top: .9em"' : ''}>${l}</li>` : '').join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const [simile, metaphor] = M.COMPARE;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Poetry and figurative language', sub: 'saying one thing in terms of another',
    body: `
      <p class="lede">Poets pack meaning into few words. They compare, they repeat sounds, and they choose words for their feeling as well as their meaning.</p>
      <p>Language that means more than its literal words is <b>figurative language</b>. When Robert Burns writes that his love is “like a red, red rose,” he does not mean she has petals. He means she is beautiful and fresh, the way a rose is. The figure shows those traits crossing from the rose to the beloved.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: 'Traits cross a comparison',
  },
  {
    kicker: '3.1 · Grade 6', title: 'Simile and metaphor', sub: 'comparisons, with and without “like”',
    body: `
      <p class="lede">A <b>simile</b> compares two unlike things using <i>like</i> or <i>as</i>. A <b>metaphor</b> makes the comparison directly, saying one thing <i>is</i> another.</p>
      ${poem(M.BURNS, 'Robert Burns, “A Red, Red Rose” (1794), lines 1–4')}
      <p>Burns uses two similes. His love is like a rose (beautiful, “newly sprung”) and like a melody (sweet, in tune).</p>
      ${poem(M.HOPE.slice(0, 1), 'Emily Dickinson, 1891, line 1')}
      <p>Dickinson’s comparison has no <i>like</i>: hope simply is “the thing with feathers.” That is a metaphor. To explain a comparison, name the <b>main subject</b> (${simile.main}; ${metaphor.main}), the <b>comparison subject</b> (${simile.comp}; ${metaphor.comp}), and the traits that carry over.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: 'A simile above, a metaphor below',
  },
  {
    kicker: '3.2 · Grade 7', title: 'Extended metaphor and personification', sub: 'a comparison that keeps going, and things given human traits',
    body: `
      <p class="lede">An <b>extended metaphor</b> carries one comparison through many lines.</p>
      ${poem(M.HOPE, 'Emily Dickinson, “Hope is the thing with feathers,” first published 1891, stanzas 1–2')}
      <p>The bird never leaves the poem. It has ${M.BIRD_WORDS.slice(0, 1)}, it ${M.BIRD_WORDS.slice(1, 3).join(' and ')}, it ${M.BIRD_WORDS[3]}, it is “sweetest in the gale,” and it “kept so many warm.” Each detail says something about hope: it lives inside us, it keeps going in hard times, and it comforts others.</p>
      <p><b>Personification</b> gives human qualities to something that is not human. In Robert Frost’s “Nothing Gold Can Stay,” nature gets a woman’s pronoun: “${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: 'The bird, line after line',
  },
  {
    kicker: '3.3 · Grade 7', title: 'The sounds of a poem', sub: 'rhyme, rhyme scheme and alliteration',
    body: `
      <p class="lede">Poems are made to be heard. Repeated sounds tie lines together and make words stand out.</p>
      ${poem(M.FROST, 'Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)')}
      <p><b>End rhyme</b> repeats the ending sounds of lines: ${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}. The <b>rhyme scheme</b> labels each new end sound with the next letter: this poem is <i>${M.SCHEME}</i>, four rhyming pairs of lines, or <b>couplets</b>.</p>
      <p><b>Alliteration</b> repeats a first consonant sound in words close together: “${M.FROST[M.ALLIT[0].line]}” (${M.ALLIT[0].sound}) and “${M.FROST[M.ALLIT[1].line]}” (${M.ALLIT[1].sound}). The repeated sounds slow the line down and make it easy to remember.</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: 'Couplets and alliteration',
  },
  {
    kicker: '3.4 · Grade 6', title: 'Connotation and tone', sub: 'the feeling a word carries',
    body: `
      <p class="lede">A word’s <b>denotation</b> is its dictionary meaning. Its <b>connotation</b> is the feeling or idea that comes with it.</p>
      <p>Try one sentence three ways: “${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `With <i>${t.w}</i>, it feels ${t.feel}.`).join(' ')}</p>
      <p>All three verbs mean that air moved. Only the connotation changes, and with it the <b>tone</b>, the writer’s attitude that the reader feels. Poets choose words with this in mind: Dickinson’s storm is “sore,” and it would “abash” the bird; both words make the storm feel cruel, not just strong.</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: 'One sentence, three tones',
  },
  {
    kicker: '3.5 · Grade 8', title: 'How form makes meaning', sub: 'lines, stanzas and structure',
    body: `
      <p class="lede">A poem’s <b>form</b>, its lines, stanzas and pattern, is part of what it says.</p>
      <p>“Nothing Gold Can Stay” has eight short lines in four couplets. Each couplet takes one step down from something golden: ${M.STEPS.map(s => s.fall).join('; ')}. The last line, “${M.FROST[7]}”, states the pattern the steps have shown.</p>
      <p>The form fits the meaning. The lines are short, as the golden moments are; the poem is over almost as soon as it begins. Dickinson’s poem works differently: three stanzas of four lines (<b>quatrains</b>). The first says what hope is, the second tests it in a storm, and the third says it never asked “a crumb” in return.</p>
      <p>To analyze form, ask: how is the poem divided, what changes from one part to the next, and why might the poet have built it this way?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: 'Four steps down',
  },
];

export const PLATES = {
  comp: { text: 'The comparison subjects: what the poet compares to.', facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: 'The main subjects: what the comparisons are about.', facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: 'The traits each comparison carries over.', facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: 'Dickinson’s poem: the first two of its three four-line stanzas.', facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: 'The lines that keep the bird going: the extended metaphor.', facts: s => [['marked so far', `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: 'Frost’s poem: eight lines, four couplets.', facts: () => [['rhyme scheme', M.SCHEME]] },
  rhymes: { text: 'The end rhymes, linked in pairs.', facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: 'Alliteration: repeated first sounds.', facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: 'One sentence, with a blank for the verb.', facts: () => [] },
  word: { text: 'The verb: the same denotation each time, a different connotation.', facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: 'The tone the sentence gives off, from calm to threatening.', facts: () => [] },
  steps: { text: 'The four couplets as four steps down.', facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: 'Something golden, losing its gold at every step.', facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};
