// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="de"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]), [`<span lang="de">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Quelle 1): written for Atlas, the electrician hypothetical
const QUELLE1 = [
  ['A', 'Immer mehr Mieterinnen und Mieter fragen, ob sie ein kleines Solarmodul an den Balkon hängen dürfen.'],
  ['B', 'Technisch ist das einfach: Man steckt das Gerät in die Steckdose, und der Strom fließt direkt in die Wohnung. Aber es muss sicher befestigt sein, gerade bei Wind.'],
  ['A', 'Manche Vermieter sagen nein, weil sie Schäden an der Fassade fürchten.'],
];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Science and technology', sub: 'words in context, connected sources, and the essay',
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name} in ${de(p.city)} (${p.year})`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de('Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?')} ${de('Wie fördert Technologie die weltweite Kommunikation?')} ${de('Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?')}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: 'Five places of science',
  },
  {
    kicker: '4.1 · words in context', title: 'Words from context', sub: 'reading an unknown word from its neighbors',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${de(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => de(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less often because a sensor measures the soil’s moisture, it must be to ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${de('bewässern')} stands second, after a plural subject, and ends in <i>-n</i>: a verb in the present, something farmers do.</li>
        <li><b>The word inside the word</b>: ${de('be-')} + ${de('Wasser')} + <i>-n</i>. Inside ${de('bewässern')} is ${de('Wasser')}, water. German builds long words from short ones you already know (next page).</li>
        <li><b>Cause and contrast words</b>: ${de('weil')}, ${de('aber')}, ${de('sondern')}, ${de('das heißt')} (that is) often explain the word for you.</li>
      </ul>
      <p>Word-in-context questions look like ${de('Was bedeutet das Wort „bewässern“ in diesem Zusammenhang?')} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 84 }, lit: 'unknown', look: {}, scene: 'context',
    fig: 'The neighbors tell you the word',
  },
  {
    kicker: '4.2 · compound nouns', title: 'Compound nouns', sub: 'long words built from short ones',
    body: `
      <p class="lede">German writes a new idea as one word: ${de('der Handschuh')}, a hand shoe, is a glove. Take a compound apart and you can read it.</p>
      <p>In the figure two nouns close into one, and an article comes with them. It is always the <b>last</b> noun’s article (red); the first noun (blue) only narrows it down:</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>The last noun is the thing; the ones before say what kind. ${de('Ein Kraftwerk')} is a kind of ${de('Werk')}, not a kind of ${de('Kraft')}.</li>
        <li>A linking letter sometimes joins them: ${de('Sonne')} + <i>n</i> + ${de('Energie')}, ${de('Forschung')} + <i>s</i> + ${de('Labor')}.</li>
        <li>Only the first letter of the whole word is capital: ${de('der Datenschutz')}, not <i>DatenSchutz</i>.</li>
      </ul>
      <p>Compounds you will meet in this unit’s readings:</p>
      ${table(M.LONG)}
      <p>Reading a long one, start from the end: ${de('das Handyladegerät')} is a ${de('Gerät')} (device) that ${de('lädt')} (charges) a ${de('Handy')}.</p>`,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: 'The last noun decides',
  },
  {
    kicker: '4.3 · cognates', title: 'Cognates and false friends', sub: 'when the English look-alike helps, and when it lies',
    body: `
      <p class="lede">German and English are sister languages, and science adds Latin and Greek words to both. Most look-alikes help; a famous few mislead.</p>
      <p>In the figure each German word is tied to its English look-alike. True cognates turn blue; false friends turn red, with what they really mean:</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ['German', 'looks like', 'means'])}
      <p>True cognates that make technical German easy: ${M.TRUE.map(de).join(', ')}. False friends to know by heart:</p>
      ${table(M.FALSE)}
      <p>On the exam a distractor is often the false friend: a choice that reads ${de('Er bekommt eine Nachricht')} as “he becomes a message” instead of “he gets a message”. When a look-alike makes a sentence strange, test the other meaning.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: 'True and false look-alikes',
  },
  {
    kicker: '4.4 · article and chart', title: 'Connecting an article and a chart', sub: 'the same fact in words and in numbers',
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the cooperative is hypothetical) is about plug-in solar panels on balconies, which Germans call a ${de('Balkonkraftwerk')}, a balcony power station:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${de('vier von fünf Haushalten')} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]} %. Questions on the pair work the same way:</p>
      <ul>
        <li>${de('Laut der Grafik …')} reads one number; ${de('Laut dem Artikel und der Grafik …')} needs both.</li>
        <li>The article rounds (${de('vier von fünf')}, ${de('mehr als die Hälfte')}, ${de('jeder Dritte')}); the chart is exact. Match the claim to the bar.</li>
        <li>German writes a decimal comma and a space before the percent sign: ${de('81,5 %')}.</li>
      </ul>`,
    cam: { target: [ST.chart - 1.5, 2.2, 0], az: -8, el: 16, dist: 60 }, lit: 'link', look: {}, scene: 'chart',
    fig: 'A sentence tied to its bar',
  },
  {
    kicker: '4.5 · the interview', title: 'Listening to an interview', sub: 'questions and answers, connected',
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: 'Listen to the interview', kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de('mit Messstangen über das Eis')}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de('vor Ort')} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de('Strasse')} for ${de('Straße')}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de('das Velo')} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de('Warum benutzt die Forscherin Drohnen?')} (cause), ${de('Was kann die Drohne nicht ersetzen?')} (connection), and one that goes beyond: ${de('Welche Frage wäre passend, um das Interview fortzusetzen?')}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: 'Question, answer, question, answer',
  },
  {
    kicker: '4.6 · instructional guidance', title: 'Instructions and advice', sub: 'listening to steps, giving them',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: 'Listen to the instructions', kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de('Sie')} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de('Schalten Sie … ein')} and ${de('Schalten Sie … aus')} are opposites.</p>
      <p>Questions ask ${de('Was soll man zuerst tun?')} or ${de('Was soll man auf keinen Fall tun?')} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de('zum Schluss')}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de('Ich empfehle Ihnen, …')}, ${de('Sie sollten …')}, ${de('Es ist besser, wenn …')}, ${de('An Ihrer Stelle würde ich …')}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: 'Five steps, in order',
  },
  {
    kicker: '4.7 · the imperative', title: 'The imperative', sub: 'Sie, du and ihr',
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', 'for example'])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de('Machen Sie!')} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de('du nimmst')} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de('Seien Sie, sei, seid')}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de('Bitte nicht berühren.')} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de('Sie')}. ${de('Bitte')} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: 'Three rows of commands',
  },
  {
    kicker: '4.8 · separable verbs', title: 'Separable verbs', sub: 'the prefix goes to the end',
    body: `
      <p class="lede">Many technical verbs come in two parts: ${de('einschalten')} (switch on), ${de('aufladen')} (charge), ${de('herunterladen')} (download). In a main clause the verb stands second and its prefix goes to the very end.</p>
      <p>In the figure the infinitive (the prefix in red, joined to the verb in blue) comes apart: the verb takes its place in the sentence and the prefix slides to the end.</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>The common separable prefixes, each also a word on its own:</p>
      ${table(M.SEP)}
      <ul>
        <li><b>The stress</b> tells you: separable prefixes are stressed (${de('EINschalten')}); the inseparable ones, ${M.INSEP.map(de).join(', ')}, never are and never split (${de('Ich verstehe das Gerät')}).</li>
        <li><b>In a subordinate clause</b> the verb goes to the end and the prefix rejoins it: ${de('…, weil ich das Handy jeden Abend auflade.')}</li>
        <li><b>The participle</b> puts <i>ge</i> between them: ${de('eingeschaltet')}, ${de('aufgeladen')}, ${de('heruntergeladen')}.</li>
      </ul>
      <p>Listening, wait for the end of the clause: the prefix can change the meaning completely (${de('Er ruft an')}, he phones; ${de('Er ruft aus')}, he calls out).</p>`,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: 'The prefix moves to the end',
  },
  {
    kicker: '4.9 · the passive', title: 'The passive', sub: 'werden and a participle, round the middle of the sentence',
    body: `
      <p class="lede">Scientific and technical German often leaves out who does the action. The passive is how: a form of ${de('werden')} plus the past participle.</p>
      <p>In the figure the sentence turns round. ${de('Das Handy')} (blue) moves to the front; ${de('wird')} takes second place; the participle ${de('recycelt')} goes to the end. The two verb parts (red) close round everything else like a bracket, the ${de('Satzklammer')}:</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>Tense</b> is carried by ${de('werden')}: ${de('wird')} (present), ${de('wurde')} (simple past), ${de('ist … worden')} (perfect; in the passive the participle of werden is ${de('worden')}, not ${de('geworden')}).</li>
        <li><b>The agent</b>, if named, comes with ${de('von')}: ${de('Das Gerät wurde von einer Firma in Graz entwickelt.')}</li>
        <li><b>Not the future.</b> ${de('Das Handy wird recycelt')} is passive (is recycled); ${de('Das Handy wird alt')} uses werden on its own (gets old); ${de('Ich werde das Handy recyceln')} is the future (an infinitive at the end).</li>
      </ul>
      <p>Reading tip: ${de('es wurde entdeckt')}, ${de('es wird erwartet')}, ${de('man sagt')} report what was found or expected without naming who. A question asking who did it may have no answer in the text, and the right choice says so.</p>`,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: 'The verb bracket',
  },
  {
    kicker: '4.10 · integrating sources', title: 'Using all three sources', sub: 'evidence, cited, for your position',
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}, a ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: 'Listen to Quelle 1', kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de('Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).')}</li>
        <li><b>Paraphrase</b>: ${de('Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).')}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de('laut, nach, … sagt, erklärt, betont, zeigt, behauptet')}. ${de('Laut')} and ${de('nach')} take the dative: ${de('laut dem Artikel')}, ${de('nach der Grafik')}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: 'Every source tied to a claim',
  },
  {
    kicker: '4.11 · organization', title: 'Organizing the essay', sub: 'five paragraphs, one position',
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow throughout, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.de}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="de">Immer mehr Menschen wollen ihren Strom selbst erzeugen, auch wenn sie zur Miete wohnen. Ich bin der Meinung, dass Mieterinnen und Mieter ein Balkonkraftwerk installieren dürfen sollten, aber nur mit klaren Regeln für die Sicherheit.</blockquote>
      <blockquote lang="de">Erstens senken die Module die Stromkosten. Laut der Infografik (Quelle 3) nennen ${M.SURVEY.rows[0][1]} % der Haushalte das Stromsparen als Grund. Im Artikel (Quelle 2) liest man außerdem, dass ein Modul genug Strom für den Kühlschrank und das WLAN liefert. Deshalb ist ein Balkonkraftwerk gerade für Mieter mit wenig Geld sinnvoll.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), two sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${de('deshalb')} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and which side it supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: 'The essay, paragraph by paragraph',
  },
  {
    kicker: '4.12 · cohesive devices', title: 'Connectors and word order', sub: 'some keep the verb second, some send it to the end',
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas. In German, the connector you choose also decides where the verb goes.</p>
      <p>The figure keeps one idea after ${de(M.LINK.first)} and changes the connector (red). Watch the verb (red, labelled):</p>
      ${table(M.LINK.turns.map(t => [t.text, t.what]))}
      <ul>
        <li><b>Adverbs</b> such as ${de('deshalb')}, ${de('trotzdem')}, ${de('außerdem')} take first place, so the verb stays second and the subject moves behind it: ${de('Deshalb lernen die Schüler weniger')}, never <i>Deshalb die Schüler lernen</i>.</li>
        <li><b>Subordinating conjunctions</b> such as ${de('weil')}, ${de('dass')}, ${de('obwohl')}, ${de('wenn')} send the verb to the end, after a comma.</li>
        <li><b>Coordinating conjunctions</b> ${de('und, aber, oder, denn, sondern')} change nothing: ${de('…, denn die Schüler lernen weniger.')}</li>
      </ul>
      ${table(M.CONNECTORS)}
      <p>Variety counts: the rubric’s top organization score names cohesive devices used effectively, and an essay that says ${de('und')} and ${de('auch')} throughout reads as limited. Mixing ${de('weil')} and ${de('deshalb')} also shows Row E that you control German word order.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0], az: 0, el: 44, dist: 30 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: 'The connector moves the verb',
  },
  {
    kicker: 'Exam · the Argumentative Essay', title: 'How the essay is scored', sub: 'five rows, ten points',
    body: `
      <p class="lede">Question 3 of Section I: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, scored on five rows for ${M.ESSAY.points} points.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', 'what the top score needs'])}
      <p>The figure fills the board for one sample essay: ${M.SCORED.reduce((a, b) => a + b, 0)} of ${M.ESSAY.points}. It took a clear position, used all three sources and was well organized, but it mostly summarized the sources without explaining how they support the position (Row C), and its language control left a point behind.</p>
      <p>How the task runs on exam day:</p>
      <ul>
        <li>A ${M.ESSAY.countdown}-minute countdown runs before the audio plays: read the instructions, the prompt and the two printed sources during it.</li>
        <li>The audio source plays ${M.ESSAY.plays} times. Take notes the first time on the main point, the second on the details and numbers.</li>
        <li>The CED’s notes for Row A: a qualified position (‘it depends …’) still earns the point if it answers the prompt; an essay in English earns nothing.</li>
        <li>Row E does not reward copying: language lifted straight from the sources without paraphrase counts against you. Put the sources’ facts into your own German.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: 'The rubric, filled row by row',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Central Europe in paper relief. German is an official language in Germany, Austria, Switzerland, Liechtenstein and Luxembourg.', facts: () => [['places pinned', `${M.PLACES.length}`]] },
  dach: { text: 'Germany, Austria and Switzerland, where most German speakers live. Switzerland has four national languages; German is the most widely spoken.', facts: () => [['countries', 'Deutschland, Österreich, die Schweiz']] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: 'A sentence with one unknown word. Its neighbors are the cues: the topic, the grammar, the cause word.', facts: () => [['in English', M.CONTEXT.en]] },
  unknown: { text: 'The unknown word: bewässern, be- + Wasser: to water or irrigate.', facts: () => [['read from', M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}: ${c.en}. The last noun sets the article.`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: 'German words tied to their English look-alikes. True cognates (blue) mean the same; false friends (red) do not.', facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: 'An article written for Atlas; the cooperative is hypothetical. Sentence 2 is the one the chart measures.', facts: () => [['linked sentence', `${M.ARTICLE.link + 1}`]] },
  chart: { text: `A survey (hypothetical): ${M.SURVEY.place}. More than one answer was allowed.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: 'The connection: the article’s “vier von fünf” is the chart’s first bar.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: 'A radio host and a glacier researcher, written for Atlas, in Swiss voices.', facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: 'The interview’s turns, in order: questions blue, answers paper.', facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: 'Instructions as Sie commands, in order. The red step says what not to do.', facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: 'The imperative: Sie keeps its pronoun after the verb; du drops it and the -st; ihr drops the pronoun.', facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}: in a main clause the prefix goes to the end.`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: 'Active to passive: the object becomes the subject, werden stands second, the participle goes to the end.', facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? 'Das Handy wird im Werk recycelt.' : 'Das Werk recycelt das Handy.']]; } },
  bracket: { text: 'The verb bracket (Satzklammer): the conjugated verb second, the participle last, everything else between them.', facts: () => [['here', 'wird … recycelt']] },
  srcs: { text: 'The three sources of an Argumentative Essay: a Hörtext heard twice, an Artikel and an Infografik. Row B: two sources earn 1 point, all three earn 2.', facts: s => [['tied to a claim', `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} of 3`]] },
  position: { text: 'The position: one clear answer to the prompt, held up by claims (Row A, 1 point).', facts: () => [['here', M.POSITION]] },
  paras: { text: 'An essay as five paragraphs: introduction with the position, three body paragraphs with sources, conclusion.', facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: 'The connector decides the word order: deshalb keeps the verb second (the subject moves after it); weil sends it to the end.', facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: 'The sentence before the connector.', facts: () => [['', M.LINK.first]] },
  rubric: { text: `The Argumentative Essay’s rubric: rows A to E, ${M.ESSAY.points} points.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
