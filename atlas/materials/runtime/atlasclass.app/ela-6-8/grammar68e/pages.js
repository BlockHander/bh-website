// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Grammar and sentences', sub: 'how sentences are built',
    body: `
      <p class="lede">Grammar is the set of patterns that turn words into sentences. Knowing the patterns lets you build sentences on purpose instead of by accident.</p>
      <p>This chapter takes sentences apart: into clauses, into types, into the jobs their words do. The figure starts with one sentence:</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: 'One sentence, two clauses',
  },
  {
    kicker: '8.1 · Grade 7', title: 'Phrases and clauses', sub: 'groups of words, with and without a subject and verb',
    body: `
      <p class="lede">A <b>clause</b> is a group of words with a subject and a verb. A <b>phrase</b> is a group of words without that pair.</p>
      <p>“${M.SENTENCE}” has two clauses. “${ind.text}” is an <b>independent clause</b>: ${ind.why}. “${dep.text}” is a <b>dependent clause</b>: ${dep.why}. Words like <i>when, because, although, if</i> and <i>since</i> start dependent clauses.</p>
      <p>Phrases add detail but cannot make a sentence: ${M.PHRASES.map(p => `“${p}”`).join(', ')}. A dependent clause on its own is a <b>fragment</b>: “When the bell rang.” Join it to an independent clause.</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: 'Subjects joined to verbs',
  },
  {
    kicker: '8.2 · Grade 7', title: 'Four kinds of sentences', sub: 'simple, compound, complex, compound-complex',
    body: `
      <p class="lede">Sentences are named by the clauses they contain.</p>
      <table class="data"><tr><th>type</th><th>clauses</th><th>example</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>Join two independent clauses with a comma and a coordinating conjunction (<i>${M.FANBOYS.join(', ')}</i>), or with a semicolon. Joining them with only a comma makes a <b>comma splice</b>. Mixing the four types makes writing easier to read and lets you show how ideas relate.</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: 'Sentences by their clauses',
  },
  {
    kicker: '8.3 · Grade 8', title: 'Verbals', sub: 'gerunds, participles and infinitives',
    body: `
      <p class="lede">A <b>verbal</b> is a verb form used as another part of speech.</p>
      ${M.VERBALS.map(v => `<p>A <b>${v.name}</b> (“${v.form}”) works as ${v.job}: ${v.ex}</p>`).join('')}
      <p>Gerunds and present participles look the same (both end in <i>-ing</i>). Tell them apart by the job: a gerund names a thing (“Swimming is…”); a participle describes a noun (“the swimming dog”).</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: 'One verb, three jobs',
  },
  {
    kicker: '8.4 · Grade 8', title: 'Active and passive voice', sub: 'who does the action, and who comes first',
    body: `
      <p class="lede">In the <b>active voice</b> the subject does the action. In the <b>passive voice</b> the subject receives it.</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>The passive uses a form of <i>be</i> plus a past participle (<i>was chased</i>), and the doer moves to a “by” phrase, or disappears: “The window was broken.” By whom?</p>
      <p>Active voice is usually clearer and stronger. Use the passive when the doer is unknown or unimportant (“The museum was built in 1902”) or when you want the reader to focus on what was acted on.</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: 'The doer moves',
  },
  {
    kicker: '8.5 · Grade 7', title: 'Misplaced modifiers', sub: 'describing words in the wrong place',
    body: `
      <p class="lede">A <b>modifier</b> describes another word. Put it next to the word it describes, or the sentence says something you did not mean.</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>Here, “driving to school” sits next to “a deer,” so the deer seems to be driving. Move it next to the person who was driving:</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p>A <b>dangling modifier</b> has nothing in the sentence to describe at all: “Walking home, the rain started.” (The rain was not walking.) Fix it by naming who did it: “Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: 'Moving the modifier',
  },
];

export const PLATES = {
  dependent: { text: 'The dependent clause: a subject and verb, but not a complete thought.', facts: () => [['clause', dep.text]] },
  independent: { text: 'The independent clause: a complete thought.', facts: () => [['clause', ind.text]] },
  pairs: { text: 'Each clause’s subject joined to its verb.', facts: () => [['dependent', 'bell / rang'], ['independent', 'students / left']] },
  clauses: { text: 'Clause blocks: tall ones independent, short ones dependent.', facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: 'The sentence type being shown.', facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `The verb “${M.VERB}”.`, facts: () => [] },
  jobs: { text: 'Three jobs a verbal can do.', facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: 'The verb, in the form that does the job.', facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: 'The doer of the action: the dog.', facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: 'The receiver of the action: the ball.', facts: () => [] },
  verbpart: { text: 'The verb: “chased” in the active, “was chased” in the passive.', facts: () => [] },
  words: { text: 'The rest of the sentence.', facts: () => [] },
  modifier: { text: 'The modifier “driving to school”.', facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? 'I (right)' : 'a deer (wrong)']] },
  target: { text: 'The word the modifier attaches to.', facts: () => [] },
};
