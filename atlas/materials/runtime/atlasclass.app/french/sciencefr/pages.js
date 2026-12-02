// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="fr"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="fr">${M.SURVEY.title}</span>`, '%']);
const pct = k => M.SURVEY.rows[k][1];
// the essay's audio source (Source 1), in Senegalese voices: written for Atlas, the speakers hypothetical
const SOURCE1 = [
  ['A', 'Au Sénégal, le paiement par téléphone fait désormais partie de la vie quotidienne, du taxi au marché.'],
  ['B', 'Moi, je paie presque tout avec mon téléphone. C’est rapide, et je n’ai plus peur de perdre mon portefeuille.'],
  ['A', 'Mais quand le réseau tombe en panne, certains commerçants ne peuvent plus rien vendre. C’est pourquoi beaucoup gardent toujours un peu d’argent liquide.'],
];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Science and technology', sub: 'words in context, connected sources, and the essay',
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in French-speaking communities, and it asks more of your French: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${M.QUESTIONS.map(([f, e]) => `${fr(f)} (${e})`).join('; ')}.</p>
      <p>The francophone world gives the unit its examples: ${M.FACTS.map(f => `<b>${f.who}</b>, ${f.what}`).join('; ')}.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${fr(s.fr)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${fr(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: 'Three sources under one position',
  },
  {
    kicker: '4.1 · words in context', title: 'Words from context', sub: 'reading an unknown word from its neighbors',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence, from a fishing port in Senegal (written for Atlas), has one word you may not know (red): ${fr(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => fr(M.CONTEXT.words[k].replace(/[.,]$/, ''))).join(', ')}. Something measured in meters, that keeps fishermen in port: ${fr('la houle')} must be ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A port, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${fr('la houle')} has an article, so it is a noun, and ${fr('dépasse trois mètres')} (goes over three meters) says it can be measured.</li>
        <li><b>Cause and restatement words</b>: ${fr('parce que')}, ${fr('donc')}, ${fr('mais')}, ${fr('c’est-à-dire')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know, or beside a synonym (${fr('les vagues')}, the waves).</li>
      </ul>
      <p>Word-in-context questions look like ${fr('Que signifie le mot « houle » dans le contexte de l’article ?')} or ${fr('Que veut dire l’expression « … » ?')} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 52 }, lit: 'unknown', look: {}, scene: 'context',
    fig: 'The neighbors tell you the word',
  },
  {
    kicker: '4.2 · word formation', title: 'Taking words apart', sub: 'prefixes, roots and endings',
    body: `
      <p class="lede">Technical French is built from parts you can learn once and read everywhere.</p>
      <p>The figure splits three words, their prefixes in red and roots in blue:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>The parts that do the most work in this unit’s readings:</p>
      ${table(M.AFFIX, ['part', 'means', 'for example'])}
      <p>Two notes. The adverb ending ${fr('-ment')} goes on the feminine adjective (${fr('lente')} → ${fr('lentement')}), but ${fr('-ment')} on a verb’s stem makes a noun (${fr('développer')} → ${fr('le développement')}). And a word you have never seen, such as ${fr('réutilisable')}, comes apart as ${fr('ré-')} (again) + ${fr('utilis-')} (use) + ${fr('-able')}: reusable. With the context cues of the last page, most new words give themselves up.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: 'Prefix, root, ending',
  },
  {
    kicker: '4.3 · cognates', title: 'Cognates and faux amis', sub: 'when the English look-alike helps, and when it lies',
    body: `
      <p class="lede">French and English share thousands of words, most of them through Latin and through the French spoken in England after 1066. Most cognates help; the ${fr('faux amis')} (false friends) mislead.</p>
      <p>In the figure each French word is tied to its English look-alike. The true cognates turn blue; the false ones turn red, with what they really mean:</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ['French', 'looks like', 'means'])}
      <p>Faux amis that come up again and again:</p>
      ${table(M.FALSE)}
      <p>On the exam, a distractor is often the false friend: a choice that reads ${fr('actuellement')} as “actually” when the text means “at present”. When a cognate makes a sentence strange, test the other meaning.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: 'True and false look-alikes',
  },
  {
    kicker: '4.4 · article and chart', title: 'Connecting an article and a chart', sub: 'the same fact in words and in numbers',
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the vendor is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}; more than one answer allowed):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${fr('plus de deux clients sur trois')} is the chart’s ${pct(M.CHART_KEY)}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${fr('Selon l’infographie, …')} reads one number; ${fr('D’après l’article et l’infographie, …')} needs both.</li>
        <li>The article rounds and paraphrases (${fr('plus de deux sur trois')}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4 mentions only ${fr('certains clients âgés')} who pay cash, but the chart’s ${fr(M.SURVEY.rows[1][0])} bar is ${pct(1)}%: cash is far from gone.</li>
      </ul>
      <p>Numbers in French: a decimal comma (${fr('3,5 %')}), a space before the percent sign, and fractions in words: ${fr('la moitié')} (half), ${fr('un tiers')} (a third), ${fr('un quart')} (a quarter).</p>`,
    cam: { target: [ST.chart + 1.2, 2.2, 0], az: -8, el: 16, dist: 50 }, lit: 'link', look: {}, scene: 'chart',
    fig: 'A sentence tied to its bar',
  },
  {
    kicker: '4.5 · the interview', title: 'Listening to an interview', sub: 'questions and answers, connected',
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: 'Listen to the interview', kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr('quand l’eau était déjà dans la rue')}) explains the invention.</li>
        <li>The invention (${fr('des capteurs qui mesurent le niveau de l’eau')}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr('les communes les partagent')}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr('un GSM')} for a cell phone (${fr('un portable')} in France, ${fr('un cellulaire')} in Québec, ${fr('un natel')} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr('Pourquoi l’ingénieure a-t-elle créé ce réseau ?')} (cause), ${fr('Comment résout-elle le problème du coût ?')} (connection), and one that goes beyond: ${fr('Quelle question serait appropriée pour continuer l’interview ?')}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: 'Question, answer, question, answer',
  },
  {
    kicker: '4.6 · instructional guidance', title: 'Instructions and advice', sub: 'listening to steps, giving them',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: 'Listen to the instructions', kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr('Que faut-il faire en premier ?')} or ${fr('Qu’est-ce que l’enregistrement conseille de NE PAS faire ?')} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr('avant de')}, ${fr('dès que')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr('Je te conseille de…')}, ${fr('Il vaut mieux que…')} (+ subjunctive), ${fr('Tu devrais…')} (you should), ${fr('Si j’étais toi, …')}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: 'Five steps, in order',
  },
  {
    kicker: '4.7 · the imperative', title: 'The imperative', sub: 'tu, nous and vous, affirmative and negative',
    body: `
      <p class="lede">The French imperative has three persons and no subject pronoun. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>The forms</b> are the present tense’s ${fr('tu')}, ${fr('nous')} and ${fr('vous')} forms without the pronoun: ${fr('choisis, choisissons, choisissez')}.</li>
        <li><b>-er verbs drop the s</b> of the ${fr('tu')} form: ${fr('tu fermes')} → ${fr('Ferme !')}; ${fr('tu vas')} → ${fr('Va !')} The s comes back before ${fr('y')} and ${fr('en')}: ${fr('Vas-y !')}, ${fr('Parles-en.')}</li>
        <li><b>Four irregulars</b> borrow subjunctive-like forms: ${M.IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join('; ')}. ${fr('Veuillez')} + infinitive is the formal “please” of written instructions: ${fr('Veuillez éteindre votre téléphone.')}</li>
        <li><b>The negative</b> wraps the same form in ${fr('ne … pas')}: ${fr('Ne fermez pas')}. Unlike Spanish, nothing changes mood.</li>
        <li><b>Pronouns</b> follow an affirmative command, with a hyphen, and ${fr('me')}, ${fr('te')} become ${fr('moi')}, ${fr('toi')}: ${fr('Éteins-le')}, ${fr('Déconnecte-toi')}. In the negative they go back in front: ${fr('Ne l’éteins pas')}.</li>
      </ul>
      <p>Choose the person for your audience: a friend gets ${fr('tu')}; a teacher, an official or the reader of a formal text gets ${fr('vous')}. Printed rules often use the infinitive: ${fr('Ne pas fumer.')}</p>`,
    cam: { target: [ST.commands - 1, 0, 0.4], az: 0, el: 56, dist: 40 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: 'Four rows of commands',
  },
  {
    kicker: '4.8 · the subjunctive', title: 'The subjunctive after il faut que', sub: 'a trigger flips the clause',
    body: `
      <p class="lede">Some verbs and expressions throw a switch: the verb in the clause after them goes into the subjunctive.</p>
      <p>The figure has four levers. Three are thrown, and the clause’s verb changes from ${fr(M.CLAUSE.ind)} to ${fr(M.CLAUSE.subj)} (red); the fourth stays off, and the verb stays indicative (blue):</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>The triggers</b> in this unit: necessity (${fr('il faut que, il est nécessaire que')}), recommendations and requests (${fr('recommander, conseiller, demander que')}), wishes (${fr('vouloir, souhaiter, préférer que')}) and judgments (${fr('il est important, il vaut mieux que')}).</li>
        <li><b>Two subjects.</b> The switch works only when the clause has a new subject: ${fr('Je veux que tu éteignes ton portable')} but ${fr('Je veux éteindre mon portable')}.</li>
        <li><b>Facts stay indicative</b>: ${fr('il est vrai que')}, ${fr('je sais que')}. So does ${fr('espérer que')}: ${fr('J’espère que tu viens')}, a trap for anyone who knows Spanish.</li>
      </ul>
      <p>Forming it: take the ${fr('ils')} form of the present, drop <i>-ent</i>, and add ${fr('-e, -es, -e, -ions, -iez, -ent')}. The board beside the levers does it for ${fr('éteindre')}, a person at a time: the stem ${fr('éteign-')} shows in every person, while for an -er verb only ${fr('nous')} and ${fr('vous')} sound different (${fr('que nous parlions')}).</p>
      ${table(M.SUBJ_FORMS, ['infinitive', 'ils, present', 'subjunctive'])}
      <p>Seven irregulars to know cold: ${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: 'Throw the switch, change the mood',
  },
  {
    kicker: '4.9 · on and the passive', title: 'On and the pronominal passive', sub: 'no one in particular',
    body: `
      <p class="lede">Scientific and technical French often leaves out who does the action. ${fr('On')} and the pronominal passive are how.</p>
      <p>With ${fr('se')}, the verb agrees with the noun it follows. In the figure the noun (blue) becomes plural and the verb (red) follows: ${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr('On')}</b> + the third-person singular: people in general, someone, or (in speech) we: ${fr('on dit que…')} (people say that…), ${fr('on a découvert…')}.</li>
        <li><b>The pronominal passive</b>: ${fr('se')} + verb, for how things are usually done: ${fr('ça ne se fait pas')} (that isn’t done), ${fr('ce mot s’écrit avec deux l')}.</li>
        <li><b>The passive with être</b> + past participle, which agrees: ${fr('Le radium a été découvert par Marie et Pierre Curie.')}</li>
      </ul>
      <p>Reading tip: in an article, ${fr('on a découvert')}, ${fr('on estime que')}, ${fr('il a été démontré que')} report what was found or believed without naming who. A question asking who did it may have no answer in the text, and the right choice says so.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: 'The verb follows the noun',
  },
  {
    kicker: '4.10 · integrating sources', title: 'Using all three sources', sub: 'evidence, cited, for your position',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: 'Listen to Source 1', kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr('La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).')}</li>
        <li><b>Paraphrase</b>: ${fr('Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).')}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr('selon, d’après, affirme, explique, souligne, montre')}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: 'Every source tied to a claim',
  },
  {
    kicker: '4.11 · organization', title: 'Organizing the essay', sub: 'five paragraphs, one position',
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name} : ${p.fr}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="fr">Aujourd’hui, au Sénégal comme ailleurs, on peut presque tout payer avec un téléphone. Pourtant, je pense que le paiement mobile doit compléter l’argent liquide, et non le remplacer, car tout le monde n’y a pas accès de la même façon.</blockquote>
      <blockquote lang="fr">Il est vrai que le paiement mobile simplifie la vie : selon l’enquête menée au marché de Thiès (Source 3), ${pct(0)} % des clients paient avec leur téléphone. De plus, la vendeuse explique qu’elle garde moins d’argent liquide sur elle (Source 2). Cependant, la même enquête montre que ${pct(1)} % des clients utilisent encore les espèces, et le reportage (Source 1) rappelle qu’une panne de réseau peut bloquer toutes les ventes. Par conséquent, supprimer l’argent liquide exclurait une partie des clients au lieu de les aider.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${fr('par conséquent')} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized ‘around source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: 'The essay, paragraph by paragraph',
  },
  {
    kicker: '4.12 · cohesive devices', title: 'Connecting ideas', sub: 'transitions that tell the reader what comes next',
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr('Bien que')} always takes the subjunctive: ${fr('bien que le réseau soit lent')}; ${fr('même si')} never does: ${fr('même si le réseau est lent')}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr('C’est une application dont tout le monde parle')}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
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
        <li>The prompt always opens the same way: ${fr(M.ESSAY.stem)} The sources are labelled ${fr('Source 1 : audio')}, ${fr('Source 2 : article')} and ${fr('Source 3 : infographie')}.</li>
        <li>You read the prompt and the two printed sources during a ${M.ESSAY.countdown}-minute countdown before the audio plays.</li>
        <li>The audio source plays ${M.ESSAY.plays} times. Take notes the first time on the main point, the second on the details and numbers.</li>
        <li>The CED’s notes for Row A: a qualified position (‘It depends…’) still earns the point if it answers the prompt; an essay in English earns nothing.</li>
        <li>Row C rewards explaining how evidence supports a claim; an essay that only summarizes the sources stays at 1 point.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: 'The rubric, filled row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: 'The three sources of an Argumentative Essay: an audio report heard twice, an article and an infographic. Row B: two sources can earn 1 point, all three earn 2.', facts: s => [['tied to a claim', `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} of 3`]] },
  position: { text: 'The position: one clear answer to the prompt, held up by claims (Row A, 1 point).', facts: () => [['here', M.POSITION]] },
  csentence: { text: 'A sentence with one unknown word. Its neighbors are the cues: the topic, the grammar, the measure.', facts: () => [['in English', M.CONTEXT.en]] },
  unknown: { text: `The unknown word: la houle, ${M.CONTEXT.gloss}.`, facts: () => [['read from', M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: 'French words tied to their English look-alikes. True cognates (blue) mean the same; faux amis (red) do not.', facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: 'An article written for Atlas; the vendor is hypothetical. Sentence 2 is the one the chart measures.', facts: () => [['linked sentence', `${M.ARTICLE.link + 1}`]] },
  chart: { text: `A survey (hypothetical): ${M.SURVEY.place}. More than one answer was allowed.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `The connection: the article’s “plus de deux clients sur trois” is the chart’s first bar, ${pct(M.CHART_KEY)}%.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: 'A radio host and an engineer, written for Atlas, in Belgian voices.', facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: 'The interview’s turns, in order: questions blue, answers paper.', facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: 'Instructions as tu commands, in order. The negative command (red) wraps the same form in ne … jamais.', facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: 'The imperative: the present’s tu, nous and vous forms without the pronoun; -er verbs drop the s of the tu form.', facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: 'Triggers: necessity, recommendations and wishes put the next clause in the subjunctive; statements of fact do not.', facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: 'The clause after the trigger. Its verb changes mood; the rest stays the same.', facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: 'Éteindre in the present indicative and subjunctive. The subjunctive’s stem is the ils form’s (éteign-).', facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: 'The pronominal passive: the verb agrees with the noun before se.', facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: 'An essay as five paragraphs: introduction with the position, three body paragraphs with sources, conclusion.', facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: 'A connector tells the reader what the next sentence will do: add, contrast, conclude, illustrate.', facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `The Argumentative Essay’s rubric: rows A to E, ${M.ESSAY.points} points.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
