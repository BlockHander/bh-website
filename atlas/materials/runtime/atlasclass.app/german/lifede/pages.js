// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Contemporary life', sub: 'daily life, and comparing it across communities',
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>The figure sets two days side by side in a Bavarian town. On ${de('ein Werktag')} (blue) the shops may open from ${M.clock(M.DAYS.work.shops[0])} to ${M.clock(M.DAYS.work.shops[1])}; people leave work for ${de('Feierabend')}, the evening that belongs to you, and many families eat ${de('Abendbrot')}, a cold supper of bread, cheese and cold cuts. On ${de('ein Sonntag')} (red) the shops stay shut all day: a bakery may open for a few hours in the morning, and the afternoon is for ${de('Kaffee und Kuchen')} and a walk.</p>
      <p>Since 2006 each German state (${de('Land')}) sets its own shop hours: Berlin lets shops open around the clock on weekdays, while Bavaria’s law (from August 2025) still closes them from 20:00 to 6:00. Sunday is different: the Basic Law keeps it as a day ‘of rest from work and of spiritual elevation’ (${de('der Arbeitsruhe und der seelischen Erhebung')}), and almost every shop in the country closes.</p>
      <p>Recommended contexts include ${M.CONTEXTS.join(', ')}. Grammar this chapter needs: clauses with the verb at the end, the modal verbs, the two-way prepositions and the future.</p>`,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: 'A working day and a Sunday',
  },
  {
    kicker: '5.1 · inferring implied meaning', title: 'Reading between the lines', sub: 'what the story shows but never says',
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely name feelings; they show them.</p>
      <p>A story written for Atlas:</p>
      ${passage(M.STORY.lines)}
      <p>Nowhere does it say that Mia and her father have made peace. But sentence 1 (lit red) shows Mia choosing, on her own, to put the phone away, and sentence 3 tells you why that matters: months of arguments at supper. Then the clues (blue) confirm it: the last piece of cheese pushed across without a word, and a song he hasn’t hummed in years.</p>
      <p>How to answer an inference question (${de('Was kann man aus dem Text schließen?')}, ${de('Was deutet … an?')}):</p>
      <ul>
        <li>Find the line the question points to, then read the lines around it.</li>
        <li>The right choice is never stated word for word, but every part of it is supported.</li>
        <li>Reject choices that go further than the text (${de('Mia gibt ihr Handy für immer ab')}) or that contradict it.</li>
      </ul>`,
    cam: { target: [ST.infer + 0.6, 2.8, 0], az: -6, el: 8, dist: 28 }, lit: 'story', look: {}, scene: 'infer',
    fig: 'The line that implies, the lines that confirm',
  },
  {
    kicker: '5.2 · drawing conclusions', title: 'Drawing conclusions from two sources', sub: 'a chart says what; the audio says why',
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, 'Listen to the report', 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de('der neue Radweg am Fluss')}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de('nicht einmal jeder Fünfte')} (not even one in five: under 20%), ${de('fast jeder Dritte')} (almost one in three). And notice the student’s speech: ${de('fahr ich')} for ${de('fahre ich')}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: 'The trend through the bars',
  },
  {
    kicker: '5.3 · instructional guidance', title: 'Instructional guidance', sub: 'steps, and the reason a step leaves out',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: someone explains how to do something. The questions ask what to do, in what order, and why.</p>
      <p>Anyone who moves into a flat in Germany must register the new address. A guide written for Atlas, on the real rules (the Bundesmeldegesetz: register within two weeks, with your landlord’s confirmation):</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), 'Listen to the guide', 'announcement')}
      <p>The instructions are formal commands with ${de('Sie')}: the verb first, then ${de('Sie')} (${de('Buchen Sie …')}, ${de('Bringen Sie … mit')}). Notice the separable verbs: ${de('mitbringen')} and ${de('mitnehmen')} split, and their prefix ${de('mit')} lands at the end.</p>
      <p>Step ${M.STEP_INFER + 1} (red) gives no reason. You are meant to infer it: the ${de('Meldebescheinigung')} is the proof of address that a bank, an employer or a school will ask for. A question like ${de('Warum soll man die Meldebescheinigung aufbewahren?')} tests exactly that.</p>`,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: 'Five steps, one left to infer',
  },
  {
    kicker: '5.4 · word order with weil and denn', title: 'The verb at the end', sub: 'weil, dass, ob send it there; denn does not',
    body: `
      <p class="lede">German places its verbs by rule. In a main clause the conjugated verb is second; in a subordinate clause it goes to the very end.</p>
      <p>Watch the figure. The two clauses share their words; only the joining word (blue) changes, and with it the place of the verb (red):</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>Subordinating conjunctions send the verb to the end: ${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}. The coordinating ones leave the order alone: ${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}.</p>
      <ul>
        <li>${de('Ich glaube, dass sie morgen kommt.')} (I think that she’s coming tomorrow.)</li>
        <li>${de('Weißt du, ob der Laden heute offen ist?')} (Do you know whether the shop is open today?)</li>
        <li>With two verbs, the conjugated one is last of all: ${de('…, weil ich heute arbeiten muss.')}</li>
        <li>A subordinate clause first counts as one position, so the main verb comes next: ${de('Weil ich müde bin, bleibe ich zu Hause.')}</li>
      </ul>
      <p>In everyday speech you will hear ${de('weil')} with the verb second (${de('weil ich bin müde')}); on the exam, write it with the verb at the end.</p>`,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: 'After weil, the verb slides to the end',
  },
  {
    kicker: '5.5 · modal verbs', title: 'Can, must, may', sub: 'the modal second, the infinitive last',
    body: `
      <p class="lede">The modal verbs carry permission, obligation and ability, the language of rules and plans. They come with a frame: the modal in second place, the infinitive at the end.</p>
      <p>The board conjugates three of them, a person at a time. The singular forms change their vowel and have no ending in ${de('ich')} and ${de('er, sie, es')}:</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>The others: ${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}.</p>
      <p>Under the board is a rule of German Sundays: ${de(M.RULE.words.join(' ') + '.')} (${M.RULE.en}) A federal noise regulation bans lawn mowers in residential areas all day on Sundays and holidays, and on working days from 20:00 to 7:00. The modal (red) is second; the infinitive (blue) waits at the end.</p>
      <p>Two traps: ${de('müssen nicht')} means <i>don’t have to</i> (${de('Am Sonntag muss man nicht arbeiten')}), while <i>must not</i> is ${de('nicht dürfen')}. And ${de('möchten')} (would like to) is the polite way to want: ${de('Ich möchte einen Termin machen.')}</p>`,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: 'Modals, person by person',
  },
  {
    kicker: '5.6 · two-way prepositions', title: 'Where to, or where', sub: 'the same preposition, two cases',
    body: `
      <p class="lede">Nine prepositions take either case: ${M.WECHSEL.map(de).join(', ')}. The question decides. ${de('Wohin?')} (where to: motion toward a place) takes the accusative; ${de('Wo?')} (where: a location) takes the dative.</p>
      <p>In the figure the book flies into the bag, and the article tile (red) says ${de('die')}: accusative. Once it lies there, the tile turns blue and says ${de('der')}: dative.</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>The verbs come in pairs, one for putting (accusative), one for being there (dative):</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>Contractions hide the case: ${de('in dem')} → ${de('im')} (dative), ${de('in das')} → ${de('ins')} (accusative), ${de('an dem')} → ${de('am')}. So ${de('Ich gehe ins Kino')} but ${de('Ich bin im Kino')}.</p>`,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: 'Into the bag, then in it',
  },
  {
    kicker: '5.7 · the future', title: 'Plans', sub: 'the present with a time word, or werden',
    body: `
      <p class="lede">German talks about the future mostly in the present tense: the time word does the work. ${de('Werden')} + infinitive is there for predictions, intentions and the more distant future.</p>
      <p>The figure places three plans on the time strip; the first two (blue) are in the present, the third (red) uses ${de('werden')}:</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de('Werden')} is irregular: ${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}. It takes second place and sends the infinitive to the end, like a modal: ${de('Ich werde nächstes Jahr in Wien studieren.')}</p>
      <p>Time words to have ready: ${['morgen', 'übermorgen', 'nächste Woche', 'nächstes Jahr', 'nach dem Abitur', 'in zehn Jahren', 'bald'].map(de).join(', ')}. With one of them at the front, the verb comes next: ${de('Nächstes Jahr mache ich …')}</p>
      <p>On the Project Q&A a question about the future (${de('Glaubst du, dass … in zwanzig Jahren …?')}) is an invitation to show this: ${de('Ich glaube, dass Vereine wichtig bleiben werden, weil …')}</p>`,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: 'Plans on the line',
  },
  {
    kicker: '5.8 · register in writing', title: 'Dear Anna, Dear Sir or Madam', sub: 'the opening and closing set the distance',
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience. In writing, the first and last lines show it.</p>
      <p>The figure stands writer and reader nearer or farther apart for each letter:</p>
      <table class="data"><tr><th>to</th><th>opening</th><th>closing</th><th>you</th></tr>${M.SITUATIONS.map(t => `<tr><td>${t.who}</td><td lang="de">${t.open}</td><td lang="de">${t.close}</td><td lang="de">${t.you}</td></tr>`).join('')}</table>
      <ul>
        <li>${de('Sehr geehrte Frau Krüger')}, ${de('Sehr geehrter Herr Krüger')}: the adjective agrees with the person.</li>
        <li>After the comma, the letter goes on with a small letter: ${de('Sehr geehrte Damen und Herren, ich interessiere mich für …')}</li>
        <li>${de('Sie')}, ${de('Ihnen')} and ${de('Ihr')} are capitalized; ${de('du')} and ${de('dich')} may be, in a letter, but need not be.</li>
        <li>No comma after the closing: ${de('Mit freundlichen Grüßen')}, then your name on the next line.</li>
      </ul>
      <p>Keep the register you started with. A formal email that slips into ${de('du')} halfway through, or signs off ${de('Tschüss')}, loses the point the register earned.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: 'Closer, then farther',
  },
  {
    kicker: '5.9 · self-correction', title: 'Fixing a slip out loud', sub: 'notice it, say so, say it right, go on',
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${['Entschuldigung, …', 'ich meine …', 'besser gesagt …', 'nein, …'].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one('Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.', 'Listen: a slip and its repair')}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: 'A slip, and its repair',
  },
  {
    kicker: '5.10 · citing sources aloud', title: 'Citing sources when you speak', sub: 'name the source, then use it',
    body: `
      <p class="lede">In the Project Presentation and the Q&A, research you name is research the scorer can credit. A citation said aloud takes one phrase.</p>
      <p>In the figure each source lifts and a thread runs from it to you:</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>Mind the word order the phrases set off. ${de('Laut')} takes the dative and starts the sentence, so the verb follows: ${de('Laut Quelle 1 sind fast 30 Prozent …')}. After ${de('dass')}, the verb goes to the end: ${de('Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.')}</p>
      <p>Be specific: ${de('ein Artikel aus der „Kleinen Zeitung“')} or ${de('ein Interview mit einer Lehrerin aus Graz')} tells the listener more than ${de('eine Quelle')}. Then say what it shows and why it matters to your point.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: 'A source, named as it is used',
  },
  {
    kicker: '5.11 · cultural comparison', title: 'Making a cultural comparison', sub: 'product to product, practice to practice, then why',
    body: `
      <p class="lede">The Project Q&A rewards a cultural comparison in at least one answer. A good one compares like with like, then reaches the perspective underneath.</p>
      <p>The figure ties ${M.COMPARE.left} to ${M.COMPARE.right}, row by row:</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>In German, the comparison needs its connectors: ${['im Gegensatz zu', 'während', 'dagegen', 'genauso wie', 'ähnlich wie'].map(de).join(', ')}. ${de('Während')} is subordinating, so its verb goes last: ${de('In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.')}</p>
      <p>Switzerland is close to Germany here. A student from Zurich (Swiss voice):</p>
      ${say(M.ZURICH, 'Listen: a Sunday in Zurich', 'interview', M.ZURICH_LANG)}
      <p>Keep it fair: ${de('in meiner Gemeinde')} or ${de('in meiner Familie')}, not “in America”. A comparison that ends on a perspective (${de('Das zeigt, dass …')}) earns the cultural-understanding point.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: 'Two Sundays, tied row by row',
  },
  {
    kicker: '5.12 · the Project Q&A', title: 'The Project Q&A, in depth', sub: 'four questions, 40 seconds each',
    body: `
      <p class="lede">After your Project Presentation a recorded interlocutor asks four questions you haven’t seen. Each plays twice; you answer for ${M.QA.seconds} seconds. It is worth ${M.QA.points} points and 15% of the exam.</p>
      ${say(M.QA.intro, 'Listen: the introduction', 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Question ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>A shape that fills 40 seconds: ${M.QA.shape.join(' → ')}. Answer in the first sentence, give a reason (${de('weil …')}, verb last), an example from your research (${de('Laut …')}), and connect it to a perspective or to your own community.</p>
      <table class="data"><tr><th>rubric row</th><th>points</th><th>what earns them</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Question 3 asks for a comparison outright; question 4 asks about the future, which calls for ${de('werden')} or a ${de('dass')}-clause. Match the interlocutor’s register: these questions say ${de('du')}, so answer as you would to a teacher you know, politely but without ${de('Sie')}.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: 'A question, then 40 seconds',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: 'A working day in a Bavarian town: shops may open 6:00 to 20:00; Feierabend, then Abendbrot. Times vary by family.', facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `A Sunday: shops shut by law. Under the old federal rule, still a model for many states, a bakery could open up to ${M.BAKERY_SUNDAY} hours.`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: 'A story written for Atlas. It never says Mia and her father have made peace: it shows it.', facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? 'the inference and its clues' : p.clue > 0.5 && p.back < 0.5 ? 'the line that implies it' : 'nothing yet']]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: 'The conclusion the chart supports: the share rises every time. The report supplies a cause.', facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: 'The audio report: a reporter and a student from Graz, Austria (written for Atlas).', facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: 'Registering a new address, as five formal commands. The red one leaves its reason for you to infer.', facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [['steps out', `${n} of ${M.STEPS.length}`], ['inferred', 'banks and employers ask for it']]; } },
  clause: { text: 'Two clauses. After denn the verb stays second; after weil it goes to the end of its clause.', facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: 'Können, müssen, dürfen in the present. No ending in ich and er, sie, es; a new vowel in the singular.', facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: 'A Sunday rule: the modal second, the infinitive last.', facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: 'The place. Wohin? in die Tasche (accusative). Wo? in der Tasche (dative).', facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: 'The book: moving into the bag, it takes the accusative; lying in it, the dative.', facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: 'The sentence: only the article changes case.', facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: 'Time, from a little before now to later.', facts: () => [['present', 'plans with a time word'], ['werden', 'predictions, intentions, the far future']] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? 'A plan with werden + infinitive.' : 'A plan in the present tense: the time word makes it future.', facts: () => [[q.de, q.en]] }])),
  pair: { text: 'You and your reader. The gap is the register: close for du, farther for Sie.', facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: 'A spoken sentence: the slip stays (it was said), and the repair follows it.', facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: 'Your sources: an article, an interview, a chart.', facts: () => [['sources', '3']] },
  speaker: { text: 'You, presenting: each idea arrives with the name of its source.', facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: 'A citation said aloud.', facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `A cultural comparison: ${M.COMPARE.left} against ${M.COMPARE.right}, tied row by row.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: 'The interlocutor (recorded) and you.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: 'The four questions, each heard twice, never seen in advance.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: 'Forty seconds for each answer: about four sentences.', facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
