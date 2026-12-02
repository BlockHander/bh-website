// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Grammar and conventions', sub: 'parts of speech, tenses, commas and quotation marks',
    body: `
      <p class="lede">Grammar is how words fit together into sentences. Conventions are the agreed rules for capitals, punctuation and spelling.</p>
      ${ex(SENT)}
      <p>In the figure, each word in this sentence has a job. Watch the nouns rise together, then the verbs, then the words that describe.</p>
      <p>Knowing the jobs helps you write sentences that are clear and correct.</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: 'A sentence, word by word',
  },
  {
    kicker: '7.1 · Grades 3–5', title: 'Parts of speech', sub: 'the job each word does',
    body: `
      <p class="lede">Every word in a sentence is a <b>part of speech</b>: a kind of word with its own job.</p>
      ${rows(['part of speech', 'job', 'examples'], M.POS)}
      <p>In “${SENT}” the nouns are <i>dog</i>, <i>ball</i> and <i>yard</i>; the verb is <i>chased</i>; <i>quickly</i> is an adverb; <i>across the yard</i> is a <b>prepositional phrase</b>.</p>
      <p><i>A</i>, <i>an</i> and <i>the</i> are <b>articles</b>, a small kind of adjective.</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: 'Words lifted by their job',
  },
  {
    kicker: '7.2 · Grades 3–5', title: 'Verb tenses', sub: 'when the action happens',
    body: `
      <p class="lede">A verb’s <b>tense</b> tells when an action happens: in the past, the present or the future.</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li><b>Progressive</b> tenses show an action going on: “I was walking when it started to rain.”</li>
        <li><b>Perfect</b> tenses show an action finished before another time: “By noon, I had walked two miles.”</li>
      </ul>
      <p>Many common verbs are <b>irregular</b>: their past tense doesn’t end in <i>-ed</i>. ${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}.</p>
      <p>Keep the tense steady. Don’t switch from past to present in the middle of a story unless the time really changes.</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: 'Walk, from past to future',
  },
  {
    kicker: '7.3 · Grade 3', title: 'Agreement', sub: 'subjects and verbs, pronouns and the nouns they replace',
    body: `
      <p class="lede">A verb must <b>agree</b> with its subject. One subject takes a singular verb; more than one takes a plural verb.</p>
      ${rows(['subject', 'verb', 'how many'], M.AGREE)}
      <p>The trick: in the present tense, a singular subject’s verb usually ends in <i>-s</i>. “The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>Pronouns</b> must agree too. A pronoun matches the noun it stands for:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> stands for Maya (one girl); <i>their</i> stands for the kids (more than one).</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: 'A subject and its verb, agreeing',
  },
  {
    kicker: '7.4 · Grades 3–4', title: 'Compound and complex sentences', sub: 'joining ideas, and avoiding run-ons',
    body: `
      <p class="lede">A <b>simple sentence</b> has one subject and one verb. A <b>compound sentence</b> joins two with a comma and a conjunction.</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>The joining words are the <b>coordinating conjunctions</b>: ${M.FANBOYS.join(', ')}.</p>
      <p>A <b>complex sentence</b> joins an idea that can’t stand alone, using words like <i>because</i>, <i>when</i> and <i>although</i>:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li>A <b>run-on</b> jams two sentences together with nothing joining them: <i>${M.RUNON}</i></li>
        <li>A <b>fragment</b> is part of a sentence written as if it were whole: <i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: 'Two sentences joined',
  },
  {
    kicker: '7.5 · Grades 3–5', title: 'Commas', sub: 'where the reader pauses',
    body: `
      <p class="lede">A <b>comma</b> tells the reader where to pause, and keeps ideas from running together.</p>
      ${rows(['use a comma', 'example'], M.COMMAS)}
      <p>The comma before <i>and</i> at the end of a list is often called the serial comma. Many writers use it to keep the last two items apart.</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: 'Commas in a list',
  },
  {
    kicker: '7.6 · Grades 3–4', title: 'Quotation marks', sub: 'showing exactly what someone said',
    body: `
      <p class="lede"><b>Quotation marks</b> go around a speaker’s exact words. They come in pairs: one to open, one to close.</p>
      ${rows(['when the speaker tag comes', 'example'], M.QUOTES)}
      <ul class="rules">
        <li>Commas and periods go <b>inside</b> the closing quotation mark. So do question marks and exclamation points that belong to the speaker’s words.</li>
        <li>Start the quotation with a capital letter.</li>
        <li>Start a new paragraph each time a different person speaks.</li>
      </ul>
      <p>Titles of short works (songs, poems, stories) also go in quotation marks.</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: 'Quotation marks around spoken words',
  },
  {
    kicker: '7.7 · Grades 3–4', title: 'Confusing words, capitals and possessives', sub: 'small things readers notice',
    body: `
      <p class="lede">Some words sound alike but are spelled differently and mean different things. Pick by meaning.</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>Capitals</b> start sentences and names, and the important words in titles: <i>The Cat in the Hat</i>.</li>
        <li>A <b>possessive</b> shows who owns something: one girl’s bike (<i>girl’s</i>), two girls’ bikes (<i>girls’</i>).</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: 'There, their, they’re',
  },
];

export const PLATES = {
  psSentence: { text: 'A sentence: the lifted words share a part of speech.', facts: s => { const p = M.pos1(s.c); return [['now showing', `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: 'Time, from past to future.', facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: 'The verb walk, in each tense.', facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: 'The subject: who or what the sentence is about.', facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ['how many', M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: 'The verb changes to agree with the subject.', facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: 'A simple sentence.', facts: () => [['sentence', M.A4]] },
  cpB: { text: 'Another simple sentence.', facts: () => [['sentence', M.B4]] },
  cpJoin: { text: 'A comma and a conjunction join them.', facts: () => [['joining words', M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: 'A list of three things.', facts: () => [['items', 'apples, grapes, cheese']] },
  cmCommas: { text: 'Commas between the items in a list.', facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: 'The speaker’s exact words.', facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: 'Quotation marks open and close around them.', facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: 'Three sentences, each missing one word.', facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: 'Three words that sound alike.', facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};
