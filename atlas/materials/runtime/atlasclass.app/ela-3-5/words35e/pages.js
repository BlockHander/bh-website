// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Word study', sub: 'prefixes, suffixes, roots and long words',
    body: `
      <p class="lede">Many long words are built from smaller parts. If you know the parts, you can often work out the word.</p>
      <p>In the figure, the prefix <b>${B.pre}</b> and the suffix <b>${B.suf}</b> slide onto the base word <b>${B.root}</b>. Together they make <b>${B.word}</b>: ${B.means}.</p>
      <p>This chapter shows the parts of words, how to break a long word into syllables, and how the words around a new word help you understand it.</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: 'A word built from three parts',
  },
  {
    kicker: '1.1 · Grade 3', title: 'Prefixes', sub: 'a part added to the front of a word',
    body: `
      <p class="lede">A <b>prefix</b> is a word part added to the beginning of a base word. It changes the word’s meaning.</p>
      <p>The base word is a word on its own, like <b>heat</b>. Add <b>pre</b>, which means “before,” and you get <b>preheat</b>: to heat before.</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>To read a new word with a prefix, cover the prefix, read the base word, then put the meaning of the prefix in front of it.</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: 'Prefixes joining base words',
  },
  {
    kicker: '1.2 · Grade 3', title: 'Suffixes', sub: 'a part added to the end of a word',
    body: `
      <p class="lede">A <b>suffix</b> is a word part added to the end of a base word. It changes the meaning, and often the kind of word.</p>
      ${rows(['suffix', 'meaning', 'example', 'kind of word'], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> and <b>careless</b> share a base word but mean opposite things. The suffix makes the difference.</p>
      <p>Prefixes and suffixes can go on the same word: <b>agree</b>, <b>agreeable</b>, <b>disagreeable</b>.</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: 'Suffixes joining base words',
  },
  {
    kicker: '1.3 · Grades 4–5', title: 'Greek and Latin roots', sub: 'one root, many words',
    body: `
      <p class="lede">A <b>root</b> is the main part of a word, but it usually can’t stand alone. Many English roots come from Greek and Latin.</p>
      <p>The ${R.from} root <b>${R.root}</b> means “${R.means}.” It is in every word around the hub:</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>More roots to know:</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>When you meet a new word, look for a root you know. <b>Company</b> and <b>companion</b> share a root, so knowing one helps with the other.</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: 'The root graph and its words',
  },
  {
    kicker: '1.4 · Grades 3–4', title: 'Syllables in long words', sub: 'break it into parts you can say',
    body: `
      <p class="lede">A <b>syllable</b> is a part of a word with one vowel sound. Break a long word into syllables and read one part at a time.</p>
      <p>In the figure each word splits apart, and one red dot rises over each syllable for its vowel sound: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}.</p>
      <ul class="rules">
        <li>Clap the word, or put a hand under your chin: each beat is a syllable.</li>
        <li>Two consonants between vowels usually split: <b>rab·bit</b>, <b>fan·tas·tic</b>.</li>
        <li>A <b>closed</b> syllable ends in a consonant and has a short vowel: <b>${M.TYPES4.closed[0]}</b>. An <b>open</b> syllable ends in its vowel and has a long vowel: <b>${M.TYPES4.open[0]}</b>, as in <b>ro·bot</b>.</li>
        <li>Prefixes and suffixes are often syllables of their own: <b>re·fill</b>, <b>care·ful</b>.</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: 'Words split into syllables',
  },
  {
    kicker: '1.5 · Grades 4–5', title: 'Context clues', sub: 'the words around a word you don’t know',
    body: `
      <p class="lede"><b>Context</b> is the words and sentences around a word. They often give clues to what a new word means.</p>
      <p>“${M.CTX.words.join(' ')}” What does <b>treacherous</b> mean? The clue words point to it: loose rocks and slippery ice. So <b>treacherous</b> means <b>${M.CTX.means}</b>.</p>
      <p>Clues come in different kinds:</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>Check your guess: put your meaning in place of the word and reread the sentence. If it makes sense, you are probably right.</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: 'Clue words pointing at a new word',
  },
  {
    kicker: '1.6 · Grades 3–5', title: 'Shades of meaning', sub: 'words that are close but not the same',
    body: `
      <p class="lede">Some words mean almost the same thing. Choosing between them changes what a sentence says.</p>
      <p>These four words tell how sure someone is. They climb from least sure to most sure: <b>${M.SURE.join('</b>, <b>')}</b>.</p>
      <p>“Sam <b>wondered</b> if the dog took the sock” means he isn’t sure at all. “Sam <b>knew</b> the dog took the sock” means he is certain.</p>
      <ul class="rules">
        <li><b>Synonyms</b> are words with similar meanings: <i>${M.SIZE6[0]}</i> and <i>${M.SIZE6[1]}</i>. They are rarely exactly the same: tiny is smaller than small.</li>
        <li><b>Antonyms</b> are words with opposite meanings: <i>careful</i> and <i>careless</i>.</li>
        <li><b>Homographs</b> are spelled the same but mean different things: a <i>bat</i> that flies and a <i>bat</i> for baseball.</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: 'From wondered to knew',
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ['base word', B.root], ['suffix', B.suf]] },
  pfRows: { text: 'Each prefix slides onto its base word and changes what it means.', facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: 'Each suffix slides onto the end of its base word.', facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: ${R.from} for “${R.means}.”`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: 'Every word on a spoke has the same root.', facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: 'Each syllable has one vowel sound: one red dot.', facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: 'The red word is the new one; the blue words are clues.', facts: () => [['new word', M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: 'Loose rocks and slippery ice: the trail is dangerous.', facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: 'Each step says the speaker is surer.', facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: 'The word chosen tells the reader how sure Sam is.', facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};
