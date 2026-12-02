// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Poetry, drama and figurative language', sub: 'stanzas, similes, metaphors and scripts',
    body: `
      <p class="lede">Poems and plays are built differently from stories. And writers in every form use words in surprising ways to help you see.</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>The figure shows this poem as a page of lines. Watch the red links: they join the lines that rhyme.</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: 'A poem, its rhymes linked',
  },
  {
    kicker: '3.1 · Grades 3–4', title: 'The parts of a poem', sub: 'lines, stanzas, rhyme and rhythm',
    body: `
      <p class="lede">A poem is written in <b>lines</b>, not sentences that run to the edge of the page. Lines are grouped into <b>stanzas</b>, like paragraphs in a story.</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>This poem has ${M.LINES} lines in ${M.STANZAS} stanzas (the rest of the poem has two more).</li>
        <li><b>Rhyme</b>: words that end with the same sound. Here the lines rhyme in pairs: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}.</li>
        <li><b>Rhythm</b>: the beat you hear when you read aloud. Tap it: “I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” A steady beat is called <b>meter</b>.</li>
      </ul>
      <p>When you write about a poem, say <b>stanza</b> and <b>line</b>, not paragraph and sentence: “In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: 'Two stanzas, four rhymes',
  },
  {
    kicker: '3.2 · Grades 4–5', title: 'Similes and metaphors', sub: 'saying one thing is like another',
    body: `
      <p class="lede">A <b>simile</b> compares two different things using <b>like</b> or <b>as</b>. A <b>metaphor</b> compares them without those words: it says one thing <i>is</i> another.</p>
      ${quote(S.line, 'Stevenson, “My Shadow,” stanza 2, line 3')}
      <p>The shadow is compared to ${S.comp}. Not every trait of a ball fits a shadow. Only the ones that make sense carry over:</p>
      ${rows(['trait of a ball', 'fits the shadow?'], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, 'a metaphor, written for Atlas')}
      <p>The hallway isn’t really a river. It was ${M.METAPHOR.carries}.</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: 'What carries over in a simile',
  },
  {
    kicker: '3.3 · Grades 4–5', title: 'Personification and hyperbole', sub: 'giving things life, and stretching the truth',
    body: `
      <p class="lede"><b>Personification</b> gives human actions or feelings to something that is not a person.</p>
      ${quote(M.PERS.line, 'written for Atlas')}
      <p>Cars can’t really cough, groan or refuse. Those human actions make you hear an old car straining and picture it struggling up the hill.</p>
      <p><b>Hyperbole</b> is a huge exaggeration that no one is meant to believe. “${M.HYPER.line}” means ${M.HYPER.means}.</p>
      <p>Both are kinds of <b>figurative language</b>: words that mean more than, or something other than, what they literally say.</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: 'A car that acts like a person',
  },
  {
    kicker: '3.4 · Grades 4–5', title: 'Idioms, adages and proverbs', sub: 'sayings that don’t mean what they say',
    body: `
      <p class="lede">An <b>idiom</b> is a saying whose meaning is different from its words. Adages and proverbs are old sayings that give advice.</p>
      ${rows(['saying', 'kind', 'the words say', 'it means'], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>In the figure, the pointer swings from the picture the words make to what the saying means. When a phrase doesn’t make sense word by word, ask whether it is an idiom.</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: 'From the words to the meaning',
  },
  {
    kicker: '3.5 · Grade 4', title: 'Drama', sub: 'stories written to be performed',
    body: `
      <p class="lede">A <b>drama</b>, or play, is a story told by actors on a stage. It is written as a <b>script</b>.</p>
      ${quote(script, '“The Lost Mitten,” written for Atlas')}
      <ul class="rules">
        <li>The <b>cast</b> of characters lists who is in the play.</li>
        <li>The <b>setting</b> tells where and when it happens.</li>
        <li><b>Dialogue</b> is what the characters say. Each line starts with the speaker’s name.</li>
        <li><b>Stage directions</b>, in parentheses and italics, tell actors how to move and speak. They are not read aloud.</li>
      </ul>
      <p>Plays are split into <b>acts</b> and <b>scenes</b> instead of chapters.</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: 'A script and its stage',
  },
  {
    kicker: '3.6 · Grades 3–5', title: 'Sound and imagery', sub: 'words you can hear, see and feel',
    body: `
      <p class="lede">Writers choose words for their sounds and for the pictures they put in your mind.</p>
      <ul class="rules">
        <li><b>Onomatopoeia</b>: a word that sounds like what it names: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}.</li>
        <li><b>Alliteration</b>: words close together that start with the same sound: “${M.ALLIT}”</li>
        <li><b>Imagery</b>: words that appeal to the senses.</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>Ask what each choice adds. “Thunder grumbled” is a sound and a mood at once: a storm that sounds annoyed.</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: 'A sound word rippling out',
  },
];

export const PLATES = {
  stPoem: { text: 'Each bar is one line of the poem, as long as the line. A gap splits the stanzas.', facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: 'Each link joins two lines that rhyme.', facts: () => M.RHYMES.map(r => [`lines ${r[0] + 1} and ${r[1] + 1}`, r[2]]) },
  smComp: { text: `${S.comp}: what the shadow is compared to.`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: what the simile is about.`, facts: () => [['main subject', S.main]] },
  smTraits: { text: 'The traits that fit carry over; the others stay behind.', facts: () => S.traits.map(([t, f]) => [t, f ? 'carries over' : 'stays']) },
  psCar: { text: 'The car: not a person.', facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: 'The human actions the writer gives it.', facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: 'The saying, word for word.', facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: 'What the words literally say.', facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: 'What the saying means.', facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: 'The script, line by line. The red line is the one being read.', facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: 'Where the actors perform the script.', facts: () => [['setting', 'a snowy playground']] },
  snWord: { text: 'A word that sounds like what it names.', facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: 'The sound, spreading out.', facts: () => [['kind', 'onomatopoeia']] },
};
