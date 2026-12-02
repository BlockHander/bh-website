// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'Vocabulary', sub: 'working out what words mean',
    body: `
      <p class="lede">Strong readers do not know every word. They know how to work out the ones they don’t.</p>
      <p>Three tools do most of the work: the <b>context</b> around a word, the <b>parts</b> it is built from, and its <b>relationships</b> to words you already know. The figure starts with context:</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: 'Clues fly to an unknown word',
  },
  {
    kicker: '9.1 · Grade 6', title: 'Context clues', sub: 'the words around a word',
    body: `
      <p class="lede"><b>Context clues</b> are hints in the nearby words or sentences that help you figure out a word’s meaning.</p>
      <p>In the figure, “no rain had fallen for a year” tells you <i>arid</i> means ${C.meaning}. Clues come in several kinds:</p>
      <table class="data"><tr><th>clue</th><th>example</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>Signal words help: <i>or, that is, such as, for example, unlike, but</i>. After you guess, test it: put your meaning in place of the word and see if the sentence still makes sense.</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: 'Three clues, one meaning',
  },
  {
    kicker: '9.2 · Grade 6', title: 'Roots and affixes', sub: 'the parts words are built from',
    body: `
      <p class="lede">Many English words are built from Greek and Latin parts. A <b>root</b> carries the core meaning; a <b>prefix</b> before it and a <b>suffix</b> after it change that meaning.</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>Once you know a part, you can unlock every word that uses it: <i>vis</i> is in <i>vision</i>, <i>visible</i> and <i>visitor</i>; <i>tele</i> is in <i>television</i> and <i>telescope</i>.</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: 'A word snaps together',
  },
  {
    kicker: '9.3 · Grade 7', title: 'Word families', sub: 'one root, many words',
    body: `
      <p class="lede">Words that share a root form a <b>word family</b>. Knowing the root gives you a head start on all of them.</p>
      <p>The Latin root <i>${M.ROOT.root}</i> means “${M.ROOT.means}.” ${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}.</p>
      <p>A dictionary confirms a guess: it gives the exact meaning, the part of speech, and often the word’s origin (its <b>etymology</b>). Use the root to guess, then the dictionary to check.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: 'The port family',
  },
  {
    kicker: '9.4 · Grade 7', title: 'Shades of meaning', sub: 'similar words, different strengths',
    body: `
      <p class="lede">Words with similar <b>denotations</b> (dictionary meanings) can differ in strength and feeling.</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}: all name a good feeling, from mild to overwhelming. Saying you were “ecstatic” about a sandwich sounds silly; saying you were “content” after winning a championship sounds too calm.</p>
      <p>Choose the word whose strength matches what you mean. The same is true of feeling: <i>thrifty</i> praises someone for saving money; <i>stingy</i> criticizes them for it.</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: 'Weaker to stronger',
  },
  {
    kicker: '9.5 · Grade 8', title: 'Analogies', sub: 'relationships between words',
    body: `
      <p class="lede">An <b>analogy</b> compares two pairs of words that are related in the same way. Read “A : B :: C : D” as “A is to B as C is to D.”</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>To solve one, state the first pair’s relationship as a sentence (“a nest is where a bird lives”), then find the pair that fits the same sentence (“a hive is where a bee lives”). Common relationships: part and whole, opposites, synonyms, cause and effect, a tool and its use.</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: 'One relationship, two pairs',
  },
];

export const PLATES = {
  sentence: { text: 'The sentence around the unknown word.', facts: () => [] },
  clues: { text: 'The context clues: “no rain had fallen.”', facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: 'The unknown word.', facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: 'The word’s other parts: prefixes, suffixes, a second root.', facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: 'The root: the core of the word’s meaning.', facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `The root “${M.ROOT.root}”: ${M.ROOT.means}.`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: 'Words built on the root.', facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: 'The word being read.', facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: 'Four words for a good feeling, weakest to strongest.', facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: 'The word chosen for the sentence.', facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: 'The first pair: it sets the relationship.', facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: 'The second pair: it must share the relationship.', facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: 'The relationship both pairs share.', facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};
