// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="it"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="it">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fonte 1): written for Atlas, the teacher hypothetical
const FONTE1 = [
  ['A', 'In molte scuole si discute se i cellulari debbano restare fuori dall’aula.'],
  ['B', 'Da quando mettiamo via i telefoni all’inizio della lezione, i ragazzi si concentrano di più. Ma quando dobbiamo cercare qualcosa, li tiriamo fuori con il permesso.'],
  ['A', 'Alcuni genitori, però, vogliono che i figli possano chiamarli in caso di emergenza.'],
];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Science and technology', sub: 'words in context, connected sources, and the essay',
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Italian-speaking communities, and it asks more of your Italian: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Science is part of Italian culture’s products: Alessandro Volta’s electric pile, announced in 1800 (the <i>volt</i> is named for him); Guglielmo Marconi’s radio, which won him a share of the 1909 Nobel Prize in Physics; Olivetti’s Programma 101, a desktop computer shown in New York in 1965.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${it(s.it)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${it(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: 'Three sources under one position',
  },
  {
    kicker: '4.1 · words in context', title: 'Words from context', sub: 'reading an unknown word from its neighbors',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${it(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => it(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${it('Irrigare')} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${it('irrigano')} follows a plural subject and ends in <i>-ano</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${it('perché')}, ${it('ma')}, ${it('invece')}, ${it('cioè')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${it('l’irrigazione')}).</li>
      </ul>
      <p>Word-in-context questions look like ${it('Che cosa significa la parola «irrigano» nel contesto dell’articolo?')} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: 'The neighbors tell you the word',
  },
  {
    kicker: '4.2 · word formation', title: 'Taking words apart', sub: 'prefixes, roots and endings',
    body: `
      <p class="lede">Technical Italian is built from parts you can learn once and read everywhere.</p>
      <p>The figure splits three words, their prefixes in red and roots in blue:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>The parts that do the most work in this unit’s readings:</p>
      ${table(M.AFFIX, ['part', 'means', 'for example'])}
      <p>A word you have never seen, such as ${it('riutilizzabile')}, comes apart as ${it('ri-')} (again) + ${it('utilizz-')} (use) + ${it('-abile')}: reusable. Italian also loves endings that change size and feeling: ${it('il telefonino')} (a mobile phone, literally a little phone), ${it('il portone')} (the big front door), ${it('una casetta')}. Combine this with the context cues of the last page and most new words give themselves up.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: 'Prefix, root, ending',
  },
  {
    kicker: '4.3 · cognates', title: 'Cognates and false friends', sub: 'when the English look-alike helps, and when it lies',
    body: `
      <p class="lede">Science and technology are full of cognates, Italian words that look like English ones because both come from Latin or Greek. Most help; a few mislead (${it('i falsi amici')}).</p>
      <p>In the figure each Italian word is tied to its English look-alike. The true cognates turn blue; the false ones turn red, with what they really mean:</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ['Italian', 'looks like', 'means'])}
      <p>False friends that come up again and again:</p>
      ${table(M.FALSE)}
      <p>On the exam, a distractor is often the false friend: a choice that reads ${it('attuale')} as “actual” when the text means “current”. When a cognate makes a sentence strange, test the other meaning.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: 'True and false look-alikes',
  },
  {
    kicker: '4.4 · article and chart', title: 'Connecting an article and a chart', sub: 'the same fact in words and in numbers',
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${it('quasi otto studenti su dieci')} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${it('Secondo il grafico, …')} reads one number; ${it('Secondo l’articolo e il grafico, …')} needs both.</li>
        <li>The article rounds and paraphrases (${it('quasi otto su dieci')}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${it(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: 'A sentence tied to its bar',
  },
  {
    kicker: '4.5 · the interview', title: 'Listening to an interview', sub: 'questions and answers, connected',
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: 'Listen to the interview', kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it('irrigava a occhio')}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it('alcuni sensori misurano l’umidità del terreno')}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it('le cooperative')} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it('Perché l’ingegnera ha deciso di creare l’app?')} (cause), ${it('Come risolve il problema dei costi?')} (connection), and one that goes beyond: ${it('Quale domanda sarebbe adatta per continuare l’intervista?')}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: 'Question, answer, question, answer',
  },
  {
    kicker: '4.6 · instructional guidance', title: 'Instructions and advice', sub: 'listening to steps, giving them',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: 'Listen to the instructions', kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it('Che cosa bisogna fare per prima cosa?')} or ${it('Che cosa consiglia di NON fare la registrazione?')} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it('prima di')}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it('Ti consiglio di…')}, ${it('È meglio che…')}, ${it('Dovresti…')} (you should), ${it('Se fossi in te, …')}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: 'Five steps, in order',
  },
  {
    kicker: '4.7 · the imperative', title: 'Commands', sub: 'tu and Lei, affirmative and negative',
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tu, affirmative</b>: like the present tense (${it('spegni, dormi')}), except that -are verbs end in <i>-a</i>: ${it('salva, guarda')}. Short irregulars: ${M.IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</li>
        <li><b>Tu, negative</b>: ${it('non')} + the infinitive: ${it('non spegnere, non salvare, non fare')}. This is the form students most often get wrong.</li>
        <li><b>Lei</b>, affirmative and negative: the present subjunctive (two pages on): ${it('spenga, non spenga')}.</li>
        <li><b>Pronouns</b> attach to the end of a tu command (${it('Spegnilo!')}, and with the short forms the consonant doubles: ${it('Dimmi!')}, ${it('Fammi vedere')}) but go before a Lei command: ${it('Lo spenga, per favore.')}</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${it('tu')}; a teacher, an official or the reader of a formal text gets ${it('Lei')}. Printed instructions and signs often use the infinitive: ${it('Non fumare')}, ${it('Spegnere il cellulare')}.</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: 'Four rows of commands',
  },
  {
    kicker: '4.8 · the subjunctive', title: 'The subjunctive after recommendations', sub: 'a trigger flips the clause',
    body: `
      <p class="lede">Some verbs and expressions throw a switch: the verb in the clause after them goes into the subjunctive (${it('il congiuntivo')}).</p>
      <p>The figure has four levers. Three are thrown, and the clause’s verb changes from ${it(M.CLAUSE.ind)} to ${it(M.CLAUSE.subj)} (red); the fourth stays off, and the verb stays indicative (blue):</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>The triggers</b> in this unit: advice and requests (${it('consigliare, chiedere, suggerire che')}), wishes (${it('volere, sperare, preferire che')}), and impersonal judgments (${it('è importante, è necessario, è meglio, bisogna che')}).</li>
        <li><b>Two subjects.</b> The switch works only when the clause has a new subject: ${it('Voglio che tu spenga il cellulare')} but ${it('Voglio spegnere il cellulare')}.</li>
        <li><b>Facts stay indicative</b>: ${it('so che')}, ${it('è vero che')}, ${it('è chiaro che')}.</li>
        <li>The three singular forms are the same (${it('che io parli, che tu parli, che lui parli')}), so Italian often keeps the subject pronoun: ${it('che tu')}.</li>
      </ul>
      <p>Forming it: take the io form of the present, drop the <i>-o</i>, and switch the vowel (-are verbs take <i>i</i>, -ere and -ire verbs take <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', 'io, present', 'congiuntivo'])}
      <p>Irregulars: ${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: 'Throw the switch, change the mood',
  },
  {
    kicker: '4.9 · si', title: 'Si: no one in particular', sub: 'the impersonal and passive si',
    body: `
      <p class="lede">Scientific and technical Italian often leaves out who does the action. ${it('Si')} is how.</p>
      <p>With a noun, the verb agrees with the noun, as ${it('piacere')} does. In the figure the noun (blue) becomes plural and the verb (red) follows: ${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>Passive si</b> (${it('si passivante')}): ${it('si + verb + noun')}, the verb singular or plural to match: ${it('si cercano volontari')}. Ads compress it to one word: ${it('Vendesi')}, ${it('Affittasi')}, ${it('Cercasi')}.</li>
        <li><b>Impersonal si</b>: no noun, the verb singular: ${it('si lavora molto')}, ${it('si dice che…')} (people say that…).</li>
      </ul>
      <p>Reading tip: in an article, ${it('si è scoperto')}, ${it('si prevede')}, ${it('si stima')} report what was discovered, expected or estimated without naming who. A question asking who did it may have no answer in the text, and the right choice says so.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: 'The verb follows the noun',
  },
  {
    kicker: '4.10 · integrating sources', title: 'Using all three sources', sub: 'evidence, cited, for your position',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: 'Listen to Fonte 1', kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it('La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).')}</li>
        <li><b>Paraphrase</b>: ${it('Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).')}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it('ad es. Fonte 1')}). Verbs that introduce a source: ${it('secondo, afferma, spiega, sottolinea, sostiene, mostra')}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: 'Every source tied to a claim',
  },
  {
    kicker: '4.11 · organization', title: 'Organizing the essay', sub: 'five paragraphs, one position',
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.it}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="it">Oggi quasi tutti gli studenti hanno un cellulare in tasca. Anche se il telefono può distrarre, credo che le scuole debbano limitarne l’uso, non vietarlo, perché serve anche per imparare.</blockquote>
      <blockquote lang="it">È vero che il cellulare distrae: secondo il sondaggio di Bari (Fonte 3), il ${M.SURVEY.rows[0][1]}% degli studenti lo usa per mandare messaggi durante le lezioni. Tuttavia, lo stesso grafico mostra che il ${M.SURVEY.rows[2][1]}% lo usa per cercare informazioni, e nell’articolo (Fonte 2) alcuni ragazzi spiegano che ne hanno bisogno per il dizionario. Quindi una regola chiara, come mettere via il telefono e tirarlo fuori con il permesso (Fonte 1), è meglio di un divieto totale.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${it('quindi')} draws the conclusion from the evidence). And ${it('credo che le scuole debbano')}: in Italian an opinion with ${it('credo che')} takes the subjunctive.</p>
      <p>Build the paragraphs around your claims, not around the sources: an essay organized as source-by-source summaries loses the organization point.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: 'The essay, paragraph by paragraph',
  },
  {
    kicker: '4.12 · cohesive devices', title: 'Connecting ideas', sub: 'transitions that tell the reader what comes next',
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it('Sebbene')} and ${it('benché')} (although) always take the subjunctive: ${it('sebbene il cellulare distragga')}; ${it('anche se')} takes the indicative: ${it('anche se il cellulare distrae')}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: 'One connector, four directions',
  },
  {
    kicker: 'Exam · the Argumentative Essay', title: 'How the essay is scored', sub: 'five rows, ten points',
    body: `
      <p class="lede">Question 3 of Section I: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, scored on five rows for ${M.ESSAY.points} points.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', 'what the top score needs'])}
      <p>The figure fills the board for one sample essay: ${M.SCORED.reduce((a, b) => a + b, 0)} of ${M.ESSAY.points}. It took a clear position, used all three sources and explained its claims, but its organization and language control left points behind.</p>
      <p>How the task runs on exam day:</p>
      <ul>
        <li>You read the prompt and the two printed sources during a ${M.ESSAY.countdown}-minute countdown before the audio plays (CED p. 100).</li>
        <li>The audio source plays ${M.ESSAY.plays} times. Take notes the first time on the main point, the second on the details and numbers.</li>
        <li>A qualified position (${it('dipende…')}) still earns the position point if it answers the prompt; an essay in English earns nothing.</li>
        <li>Row B counts sources used to support the position, so a source you only summarize helps less than one you argue with.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: 'The rubric, filled row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: 'The three sources of an Argumentative Essay: an audio report heard twice, an article and a chart. Row B: two sources earn 1 point, all three earn 2.', facts: s => [['tied to a claim', `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} of 3`]] },
  position: { text: 'The position: one clear answer to the prompt, held up by claims (Row A, 1 point).', facts: () => [['here', M.POSITION]] },
  csentence: { text: 'A sentence with one unknown word. Its neighbors are the cues: the topic, the grammar, the cause word.', facts: () => [['in English', M.CONTEXT.en]] },
  unknown: { text: 'The unknown word: irrigano, from irrigare, to water or irrigate.', facts: () => [['read from', M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: 'Italian words tied to their English look-alikes. True cognates (blue) mean the same; false friends (red) do not.', facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: 'An article written for Atlas; the school is hypothetical. Sentence 2 is the one the chart measures.', facts: () => [['linked sentence', `${M.ARTICLE.link + 1}`]] },
  chart: { text: `A survey (hypothetical): ${M.SURVEY.place}. More than one answer was allowed.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: 'The connection: the article’s “quasi otto su dieci” is the chart’s first bar.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: 'A radio host and an engineer, written for Atlas, in Swiss Italian voices.', facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: 'The interview’s turns, in order: questions blue, answers paper.', facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: 'Instructions as commands, in order. The negative tu command (red) is non + the infinitive.', facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: 'Commands: tu affirmative is close to the present; tu negative is non + infinitive; Lei uses the present subjunctive.', facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: 'Triggers: advice, wishes and judgments put the next clause in the subjunctive; statements of fact do not.', facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: 'The clause after the trigger. Its verb changes mood; the rest stays the same.', facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: 'The passive si: the verb agrees with the noun that follows.', facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: 'An essay as five paragraphs: introduction with the position, three body paragraphs with sources, conclusion.', facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: 'A connector tells the reader what the next sentence will do: add, contrast, conclude, illustrate.', facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `The Argumentative Essay’s rubric: rows A to E, ${M.ESSAY.points} points.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
