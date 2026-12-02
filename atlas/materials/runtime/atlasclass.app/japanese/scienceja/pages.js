// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Science and technology', sub: 'how a society builds, connects and prepares',
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: 'Tokyo to Shin-Osaka',
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: 'Ready before it happens', sub: 'the early warning and the drill',
    body: `
      <p class="lede">Japan sits where four tectonic plates meet, and its technology and habits around earthquakes are a clear case of products and practices standing on a perspective.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue): since ${M.EEW}, the Japan Meteorological Agency has broadcast ${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))}, an alert that reaches phones, TV and radio a few seconds before the strong shaking. The <b>practice</b>: ${ja(rb('防災訓練', 'ぼうさいくんれん'))}, drills at schools and in neighborhoods, many on ${ja('9月1日')}, ${ja(rb('防災の日', 'ぼうさいのひ'))} (Disaster Prevention Day), the anniversary of the Great Kantō earthquake of ${M.BOUSAI.year}.</p>
      <p>The <b>perspective</b> (red) is what makes both make sense: prepare in advance, and take responsibility for one another. A presentation that names the alert has described a product; one that explains why a whole neighborhood practices together has shown a perspective.</p>
      ${one('地震です。机の下に入ってください。', 'Listen: the first thing a drill says')}`,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'A drill standing on a perspective',
  },
  {
    kicker: '4.2 · counters', title: 'Counting things', sub: 'the counter depends on the shape',
    body: `
      <p class="lede">Japanese counts with counters: a number plus a word for the kind of thing. Charts and technical texts are full of them.</p>
      <table class="data"><tr><th>counter</th><th>for</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>In the figure each row adds its things one at a time and the reading follows; the readings that change sound turn red. The changes follow the sounds, not the counter’s meaning: 1, 6, 8 and 10 tend to shorten into a small ${ja('っ')} before <i>h</i>, <i>k</i>, <i>s</i> and <i>t</i> (${ja('いっぽん')}, ${ja('いっこ')}), and after 3 an <i>h</i> often voices (${ja('さんぼん')}).</p>
      <ul>
        <li>${ja('パソコンが三台あります。')} There are three computers.</li>
        <li>${ja('チケットを二枚ください。')} Two tickets, please.</li>
        <li>Without a special counter, use the native series ${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')} (up to ten), which fits almost anything.</li>
      </ul>
      <p>The order is noun, particle, number+counter, verb: ${ja('ペンを二本買いました')}, not “two pens” in front.</p>`,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: 'Things counted, counter by counter',
  },
  {
    kicker: '4.3 · numbers in charts', title: 'Big numbers', sub: 'grouped by four: 万 and 億',
    body: `
      <p class="lede">Identify data points, patterns and trends. In Japanese the first trap is the size of the number.</p>
      <p>English groups digits in threes (thousand, million); Japanese in fours: ${ja(rb('万', 'まん'))} is ten thousand and ${ja(rb('億', 'おく'))} is a hundred million. The figure splits 123,456,789 at the Japanese breaks (red): ${ja(M.jaNum(123456789))}, said ${ja('いちおく にせんさんびゃくよんじゅうごまん ろくせんななひゃくはちじゅうきゅう')}.</p>
      <table class="data">${M.BIG.map(b => row([b.n.toLocaleString('en-US'), ja(rb(b.ja, b.read))])).join('')}</table>
      <p>So a million is ${ja('百万')} (a hundred ten-thousands), and Japan’s population, about ${M.POP.toLocaleString('en-US')}, is ${ja(M.jaNum(M.POP) + '人')}, said ${ja('一億二千四百万人')}.</p>
      <p>Two habits for charts: count the zeros in fours from the right before reading a large number aloud, and watch the unit in the chart’s heading, ${ja('（万人）')} or ${ja('（億円）')}, which multiplies every number below it.</p>`,
    cam: { target: [ST.num, 0.6, 0.4], az: 0, el: 40, dist: 26 }, lit: 'breaks', look: {}, scene: 'num',
    fig: '123,456,789 = 1億2345万6789',
  },
  {
    kicker: '4.4 · words in context', title: 'A kanji you know, in a word you don’t', sub: 'meaning from the parts of a compound',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)} (${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: 'One kanji, four words',
  },
  {
    kicker: '4.5 · connecting sources', title: 'Audio and chart', sub: 'a survey of phone time, and a report on it',
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '4.6 · instructional guidance', title: 'Following instructions', sub: 'a ticket machine, step by step',
    body: `
      <p class="lede">Instructional Guidance on the listening part gives steps in order; the questions ask for one step, the order, or a condition.</p>
      <p>Station guidance on topping up a transit IC card (written for Atlas):</p>
      ${say(M.GUIDE, 'Listen to the guidance', 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>The words that order the steps are the ones to listen for: ${ja('まず')} (first), ${ja('次に')} (next), ${ja('それから')} (then), ${ja('最後に')} (finally). The request form ${ja('〜てください')} marks each thing to do, and ${ja('〜ないでください')} the one thing not to (${ja('忘れないでください')}, don’t forget the card).</p>
      <p>An extra fact at the end is a favorite question: ${ja('一万円札も使えます')}, ten-thousand-yen notes are accepted too. ${ja('も')} (also) is the word that carries it.</p>`,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: 'Five steps in order',
  },
  {
    kicker: '4.7 · the potential form', title: 'What it lets you do', sub: 'can: 〜える, 〜られる, できる',
    body: `
      <p class="lede">Technology is described by what it makes possible, and Japanese has a verb form for that: the potential.</p>
      <table class="data"><tr><th>group</th><th>how</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>The board makes each verb (blue) into its potential (red), a verb at a time:</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>The thing you can do usually takes ${ja('が')}: ${ja('このアプリで日本語の新聞が読めます')}. With this app you can read Japanese newspapers.</li>
        <li>The potential is itself a ru-verb: ${ja('読めない')} (can’t read), ${ja('読めました')} (could read).</li>
        <li>In speech, ${ja('見られる')} is often shortened to ${ja('見れる')}; write the full form on the exam.</li>
      </ul>`,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: 'Each verb and what it can do',
  },
  {
    kicker: '4.8 · giving advice', title: 'You had better…', sub: '〜たほうがいい and 〜ないほうがいい',
    body: `
      <p class="lede">Use examples to provide advice or information. The everyday pattern for advice is ${ja('ほうがいい')}, “it is the better side.”</p>
      <table class="data">${M.ADVICE.map(a => row([ja(a.words.join('')), a.en, a.form])).join('')}</table>
      <p>In the figure the form before ${ja('ほうがいい')} (blue) lights red. The trap is the tense: advice to do something takes the past ${ja('た')} form, though it is about the future (${ja('寝たほうがいい')}); advice not to takes the plain negative (${ja('見ないほうがいい')}).</p>
      <ul>
        <li>Soften it with ${ja('〜と思います')} or ${ja('〜ですよ')}: ${ja('早く寝たほうがいいと思いますよ')}.</li>
        <li>Give the example the objective asks for: ${ja('たとえば、私は夜十時からスマホを使わないようにしています。')}</li>
        <li>Stronger: ${ja('〜てはいけません')} (must not); suggestion: ${ja('〜たらどうですか')} (why not …?).</li>
      </ul>`,
    cam: { target: [ST.advice, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'ad0', look: {}, scene: 'advice',
    fig: 'Do, and don’t, before ほうがいい',
  },
  {
    kicker: '4.9 · cohesive devices', title: 'Joining sentences', sub: 'まず, それに, しかし, だから',
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: 'Connectors between the sentences',
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: 'Loanwords, Japanese style', sub: 'clipped, combined and made in Japan',
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: 'Long words, clipped',
  },
  {
    kicker: '4.11 · correspondence', title: 'An email from a friend', sub: 'kanji in context, in casual writing',
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: 'Two words, read from context',
  },
  {
    kicker: '4.12 · the Project Presentation', title: 'The Project Presentation', sub: 'three factors, and the perspective under them',
    body: `
      <p class="lede">On exam day you present the course project you researched: ${M.PRES.prep} minutes to prepare with your Personalized Project Reference, then ${M.PRES.talk} minutes recorded. It is ${M.PRES.weight}% of the exam (${M.PRES.points} points).</p>
      <p>The CED asks you to explain ‘at least three factors with relevant details’ and to show ‘the relationship between cultural perspectives and cultural products/practices’. A shape that does both, slid out part by part in the figure:</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>Cite as you go: ${ja('〜によると')} (according to …), ${ja('資料1によると、…')}. Use ${ja('です・ます')} throughout; it is a talk to an audience. The rubric’s rows, as points:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: 'Introduction, three factors, conclusion',
  },
  {
    kicker: '4.13 · delivery', title: 'Six minutes', sub: 'how to spend the preparation and the talk',
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', 'Listen: an opening')}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: 'Three minutes to prepare, three to talk',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Central Honshu, from Tokyo to Osaka: the corridor the Tokaido Shinkansen serves.', facts: () => [['opened', `October 1, ${M.OPENED}`]] },
  line: { text: 'The Tokaido Shinkansen, the world’s first high-speed railway.', facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: 'Four of its stations.', facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : 'none yet']]; } }])),
  number: { text: '123,456,789, grouped by four from the right as Japanese reads it.', facts: () => [['Japanese', M.jaNum(123456789)]] },
  breaks: { text: '万 (ten thousand) and 億 (a hundred million): the breaks every four digits.', facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k} (${M.DEN.read}): ${M.DEN.en}. It keeps that meaning inside every word it starts.`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part} (${c.pen})`]] }])),
  chart: { text: `A survey of ${M.SURVEY.n.toLocaleString('en-US')} students (hypothetical): daily smartphone time.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: 'The row the report singles out: close to one student in five uses a phone four hours a day or more.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ['2 hours or more', `${M.OVER2}%`]] },
  radio: { text: 'The audio source: a reporter and a student, written for Atlas.', facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: 'Topping up a transit IC card: five steps, in order.', facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? 'between steps' : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: 'The potential form: u-verbs change u to e and add る; ru-verbs add られる; する and 来る are irregular.', facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: 'A short talk of five sentences, drawn as bars by their length.', facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: 'The connectors that join the sentences: each says how the next one relates to the last.', facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}, clipped from ${l.parts.join('')} (${l.from}).`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: 'An email between friends, written for Atlas: casual plain forms.', facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: 'The presentation in five parts: an introduction, three factors, a conclusion that names the perspective.', facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: 'The six minutes of the task.', facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: 'Preparation: three minutes, with your Personalized Project Reference.', facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: 'The presentation: three minutes, recorded.', facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
