// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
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
    kicker: 'Chapter 1', title: 'Families and communities', sub: 'Japan, the Japanese language, and how the course works',
    body: `
      <p class="lede">AP Japanese is a course in communicating: understanding Japanese you read and hear, and making yourself understood, about real lives in real places.</p>
      <p>Japanese is spoken by about ${M.PEOPLE} million people in Japan, and by communities of Japanese descent from Hawai‘i to São Paulo. The figure lights Japan’s main regions in turn: ${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}.</p>
      <p>The College Board builds the course on three <b>modes of communication</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>The six units are themes, not grammar chapters: ${M.UNITS.join(', ')}. Grammar comes where a task needs it. Each chapter here takes one theme, its learning objectives, the readings and audio of its task types, and the grammar and vocabulary those tasks need.</p>
      <p>Unit 1 asks: ${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')} (What makes a family in Japanese-speaking societies?) and how families and communities experience today’s world.</p>
      <p>A note on the page: Japanese here keeps to the kanji of the AP course’s list, with readings in small kana (furigana) above the harder ones, as a Japanese textbook prints them.</p>`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: 'Where Japanese is spoken',
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: 'Products, practices, perspectives', sub: 'what people make, what they do, and why',
    body: `
      <p class="lede">Every cultural point the exam scores comes down to three words the CED uses exactly.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${ja(p.ja)}): ${p.def}.</li>`).join('')}</ul>
      <p>The figure builds one example, the New Year (${ja(rb('お正月', 'おしょうがつ'))}). The <b>product</b> is ${ja('おせち料理')}, dishes packed in stacked boxes (blue), each with a wish attached:</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p>The <b>practice</b>: the family gathers on New Year’s Day, eats the osechi together and makes the year’s first shrine visit, ${ja(rb('初詣', 'はつもうで'))}. Underneath both is the <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>The perspective is drawn as the ground the others stand on, because that is how the scoring guidelines use it: the presentation’s cultural-understanding row asks for examples that show ‘the relationship between cultural perspectives and cultural products/practices.’ Naming the dishes describes; saying why each one is eaten explains.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: 'A practice standing on a perspective',
  },
  {
    kicker: '1.2 · reading kana and kanji', title: 'Three scripts in one sentence', sub: 'kanji for meaning, hiragana for grammar, katakana for loanwords',
    body: `
      <p class="lede">Every detail question starts with reading the sentence, and a Japanese sentence mixes three scripts.</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)} (I am an American high-school student.) The figure lights each script in turn:</p>
      <table class="data"><tr><th>script</th><th>does</th><th>how many</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>The pattern is a reading tool. A run of kanji is usually the content (a noun, a verb stem); the hiragana after it is the grammar (a particle, an ending): ${ja('食べます')} is the kanji 食 ‘eat’ + ${ja('べます')}. Katakana flags a borrowed word: ${ja('アメリカ')} (America), ${ja('ホームステイ')} (homestay), ${ja('パーティー')} (party). Say it aloud and it often turns out to be English.</p>
      <p>There are no spaces between words, so the switch from kanji to hiragana is where your eye finds the word breaks. When a kanji is new, the context and the hiragana around it still tell you what kind of word it is.</p>`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: 'Kanji, hiragana, katakana',
  },
  {
    kicker: '1.3 · correspondence', title: 'A letter: purpose and details', sub: 'why it was written, and what it tells you',
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: 'The sentence the letter is for',
  },
  {
    kicker: '1.4 · instructional guidance', title: 'Instructional guidance', sub: 'a neighborhood explains how to put out the rubbish',
    body: `
      <p class="lede">Instructional Guidance is a listening task type: directions, rules or a schedule, spoken. The questions want the details exactly.</p>
      <p>A neighborhood association welcomes new residents (written for Atlas; the town is hypothetical):</p>
      ${say(M.NOTICE, 'Listen to the announcement', 'announcement')}
      <p>Sorting household rubbish by type, each on its own day, is a real practice across Japan; each city sets its own days and rules. In the figure the week runs Monday to Sunday (${ja(M.DAYS.join('・'))}), burnable rubbish in red and recyclables in blue:</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>The questions on a source like this ask what, when and where: out by ${M.BY} in the morning (${ja('朝八時までに')}), at the agreed spot in front of the community hall (${ja('公民館の前')}), never the night before. Listen for the reason too: ${ja('カラスがごみを散らかしてしまいますから')}, crows scatter it. A reason given with ${ja('から')} is a favorite target for ‘why’ questions.</p>
      <p>Days of the week: ${ja('月・火・水・木・金・土・日')} (moon, fire, water, wood, metal, earth, sun), each + ${ja('曜日')}.</p>`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: 'The rubbish days of one week',
  },
  {
    kicker: '1.5 · audio and chart', title: 'Audio and chart', sub: 'a radio report with a survey beside it',
    body: `
      <p class="lede">Audio and Chart is a listening task type: you read a chart, then hear audio on the same topic, and the questions ask about each and about both.</p>
      <p>The chart (a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>Now the report, with an announcer and a student (written for Atlas):</p>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <p>The audio turns the chart’s numbers into words. ${M.SURVEY.rows[0][2]}% becomes ${ja(rb('約四割', 'やくよんわり'))}, about four in ten (${ja('割')} is a tenth); ${M.SURVEY.rows[M.CHART_KEY][2]}% becomes ${ja('十人に一人ぐらい')}, about one in ten (red in the figure). Then the student gives the reasons the chart can’t: parents working late, and the family hot-pot on Sunday nights.</p>
      <p>Chart words to know: ${ja('約')} (about), ${ja('割')} (a tenth), ${ja('半分')} (half), ${ja('増える')} (to increase), ${ja('減る')} (to decrease), ${ja('一方')} (on the other hand).</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: 'The bar the report talks about',
  },
  {
    kicker: '1.6 · particles and word order', title: 'Particles carry the roles', sub: 'the verb comes last; the rest can move',
    body: `
      <p class="lede">English shows who did what by word order. Japanese shows it with particles, small hiragana words after each noun, and puts the verb at the end.</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} My mother makes box lunches in the kitchen every morning.</p>
      <p>In the figure each noun travels with its particle (red), and the chunks change places; the verb (blue) never moves from the end. All three orders mean the same thing, because the particles, not the positions, say who does what:</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>The default order is topic, time, place, object, verb, and that is the safest order to write in. But when you listen, don’t wait for the word order to tell you the roles: listen for ${ja('は')}, ${ja('を')}, ${ja('に')}, ${ja('で')}. And a sentence isn’t over until the verb: ${ja('作ります')} and ${ja('作りません')} (doesn’t make) differ only in the last syllables.</p>
      <p>Note the spelling: the topic particle is written ${ja('は')} but said <i>wa</i>; the object particle is written ${ja('を')} and said <i>o</i>.</p>`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: 'The chunks move; the verb stays last',
  },
  {
    kicker: '1.7 · wa and ga', title: 'は and が', sub: 'the topic, and the new information',
    body: `
      <p class="lede">Both can sit after the subject, and the difference is what the listener already knows.</p>
      <table class="data"><tr><th>question</th><th>answer</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> marks the subject as the news: the answer to <i>who?</i> or <i>what?</i> Question words take ${ja('が')} (${ja('だれが')}, ${ja('何が')}), and so do their answers.</li>
        <li><b>${ja('は')}</b> marks the topic, something already on the table: ‘as for my grandmother, …’. It also sets up a contrast: ${ja('祖母は来ませんでした')} hints that someone else did come.</li>
        <li>After likes, wants and abilities, the object takes ${ja('が')}: ${ja('すしが好きです')}, ${ja('日本語が分かります')}. Page 10 uses this.</li>
      </ul>
      <p>A rule of thumb for writing: introduce something new with ${ja('が')}, then keep talking about it with ${ja('は')}. ${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')} (Long ago there was an old man in a village. The old man went to the mountain every day.) That is how Japanese stories begin, and the Story Narration rewards it.</p>`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: 'Who came, and what about her',
  },
  {
    kicker: '1.8 · family vocabulary', title: 'My family and yours', sub: 'uchi and soto: one family, two sets of words',
    body: `
      <p class="lede">Japanese has two words for most relatives: a plain one for your own family when you talk to an outsider, and a polite one for someone else’s.</p>
      <p>The figure names one family both ways: first as the speaker’s own (inside the blue line: ${ja(rb('内', 'うち'))}, <i>uchi</i>), then as someone else’s (red: ${ja(rb('外', 'そと'))}, <i>soto</i>).</p>
      <table class="data"><tr><th></th><th>my …</th><th>your …</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} My mother is a teacher. ${ja('田中さんのお母さんは先生ですか。')} Is Tanaka’s mother a teacher?</li>
        <li>Inside the family, people use the polite set to address each other: a child calls out ${ja('お母さん！')}, never ${ja('はは')}.</li>
      </ul>
      <p>This is a practice that shows a perspective: speakers lower their own group and raise the listener’s. The same line between inside and outside runs through companies and schools, and it is the root of the politeness levels in Chapter 2. On the Email Response, using ${ja('母')} for your mother and ${ja('お母さん')} for your friend’s is part of the register the rubric scores.</p>`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: 'One family, named two ways',
  },
  {
    kicker: '1.9 · opinions and preferences', title: 'Saying what you like and think', sub: '〜が好きです and 〜と思います',
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', 'Listen: an opinion with a reason')}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: 'が marks the thing liked',
  },
  {
    kicker: '1.10 · circumlocution', title: 'When you don’t have the word', sub: 'describe it with a clause before the noun',
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: 'A description where the word was',
  },
  {
    kicker: '1.11 · pronunciation', title: 'Beats: the mora', sub: 'long vowels and small っ each take a beat',
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), 'Listen')])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: 'One beat more, one word different',
  },
  {
    kicker: '1.12 · the Project Q&A', title: 'The Project Q&A', sub: 'four questions, each heard twice, 40 seconds each',
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, 'Listen: the introduction', 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Question ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: 'Questions crossing the gap',
  },
  {
    kicker: 'Exam · multiple choice', title: 'How the multiple choice works', sub: 'eleven sets of five, asked in English',
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: 'One source, five questions',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'Japan and its neighbors: an archipelago of four main islands and many small ones, from Hokkaido in the north to Okinawa in the south.', facts: () => [['people', `about ${M.PEOPLE} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()} (${p.ja}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  scripts: { text: 'One sentence, three scripts: kanji for meaning, hiragana for grammar, katakana for borrowed words.', facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: 'An email written for Atlas: correspondence. Its purpose is sentence 2; the rest are details.', facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? 'the purpose and its details' : p.main > 0.5 && p.back < 0.5 ? 'the purpose' : 'nothing yet']]; } },
  week: { text: 'A week of rubbish days in a hypothetical town. Burnable rubbish in red, recyclables in blue.', facts: () => [['out by', `${M.BY}:00 in the morning`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `A survey of ${M.SURVEY.n.toLocaleString('en-US')} students (hypothetical): how often they eat dinner with their family.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: 'The row the report singles out: about one student in ten almost never eats dinner with the family.', facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: 'The audio source: an announcer and a student, written for Atlas.', facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: 'A sentence in chunks: each noun with its particle (red), the verb (blue) last. The chunks can change order; the meaning stays.', facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: 'A family in three generations: grandparents at the back, parents, then the children.', facts: s => [['named as', M.familyU(M.U(s, 'family')).soto > 0.5 ? 'someone else’s (soto)' : 'my own (uchi)']] },
  uchi: { text: 'Uchi, the inside group: talking to an outsider about your own family, you use the plain words (母, 父), not the polite ones.', facts: () => [['my mother', '母 (はは)'], ['your mother', 'お母さん']] },
  suki: { text: 'An opinion with 好き. 好き is an adjective, so the thing liked takes が, not を.', facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: 'Circumlocution: the sentence goes on, with a description (a clause before the noun) where the word would be.', facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `The word the speaker doesn’t have (“${M.GAP.missing}”). Switching to English loses the point; describing it keeps it.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ['the difference', m.why]] }]))),
  people: { text: 'The interlocutor (recorded) and you. Each question is heard twice; you answer in 40 seconds.', facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: 'The four questions, never seen in advance. At least one invites a cultural comparison.', facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: 'One set’s source: on the reading part a text (a letter, an article, a chart, a flyer, a literary text), on the listening part a recording.', facts: () => [['sets on the exam', `${M.EXAM.sets}`]] },
  five: { text: 'Five questions per set, in English, in the order of the source.', facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
