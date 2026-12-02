// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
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
    kicker: 'Chapter 2', title: 'Language and culture', sub: 'how a language carries the people who speak it',
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: 'Japanese in the world',
  },
  {
    kicker: '2.1 · register', title: 'Politeness as distance', sub: 'plain, です・ます, and keigo',
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', 'Listen: keigo to a teacher')}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: 'The same question at three distances',
  },
  {
    kicker: '2.2 · the intended audience', title: 'Who is it for?', sub: 'promotional material and its readers',
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: 'The line that names its readers',
  },
  {
    kicker: '2.3 · point of view', title: 'Two points of view', sub: 'a conversation about keigo at work',
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, 'Listen to the conversation')}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: 'Where two speakers agree',
  },
  {
    kicker: '2.4 · loanwords', title: 'Words from abroad', sub: 'katakana words and their histories',
    body: `
      <p class="lede">A language’s borrowed words are a record of its contacts. Japanese writes them in katakana.</p>
      <table class="data"><tr><th></th><th>means</th><th>from</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>The oldest come from the Portuguese traders and missionaries of the 16th century (${ja('パン')}) and the Dutch, the one European nation allowed to trade at Nagasaki during the Edo period (${ja('コーヒー')}).</li>
        <li>Many English words are shortened: ${ja('テレビ')}, ${ja('スマホ')} (smartphone), ${ja('コンビニ')} (convenience store).</li>
        <li>Some are made in Japan from English parts and mean something English doesn’t: ${ja('サラリーマン')} (an office worker on a salary).</li>
      </ul>
      <p>When you meet katakana you don’t know, say it aloud: the sound often leads to the English. But check the meaning in context: ${ja('アルバイト')} is a part-time job, not work in general.</p>`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: 'Where five words came from',
  },
  {
    kicker: '2.5 · the te-form', title: 'The te-form', sub: 'one rule for each ending',
    body: `
      <p class="lede">The te-form joins verbs, makes requests (${ja('〜てください')}), and builds ${ja('〜ている')}. It is the verb form a story needs most.</p>
      <p>For る-verbs, drop ${ja('る')} and add ${ja('て')}. For the other verbs (う-verbs) the rule depends on the last kana. The board lights one row at a time:</p>
      <table class="data"><tr><th>ending</th><th>dictionary</th><th>te-form</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>Two traps: ${ja('行く')} ends in ${ja('く')} but takes ${ja('行って')}, not ${ja('行いて')}; and some verbs ending in ${ja('る')} are う-verbs: ${ja('帰る → 帰って')}, ${ja('入る → 入って')}, ${ja('走る → 走って')}.</p>
      <p>The past (${ja('た')}) form follows exactly the same rules: ${ja('買って / 買った')}, ${ja('読んで / 読んだ')}. Learn one and you have both.</p>`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: 'Dictionary form to te-form',
  },
  {
    kicker: '2.6 · verb chains', title: 'Chaining actions', sub: 'te, te, te, and the tense at the end',
    body: `
      <p class="lede">A Japanese sentence can carry a whole sequence of actions: each verb but the last in the te-form, and the last one alone carrying the tense and the politeness.</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>In the figure the te-forms (red) arrive in order and the last verb (blue) closes the chain: ${M.CHAIN.map(c => c.en).join(' ')} Because ${ja('行きました')} is past and polite, the whole chain is past and polite.</p>
      <ul>
        <li>The te-form means ‘and then’: the actions happen in that order.</li>
        <li>For two actions in no particular order, use ${ja('〜たり〜たりします')}: ${ja('週末は本を読んだり、映画を見たりします')}.</li>
        <li>Don’t chain forever: three or four actions per sentence reads well; ten reads like a list.</li>
      </ul>
      <p>The Story Narration rewards exactly this: actions in order, joined, with the tense right at the end of each sentence.</p>`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: 'Four actions, one tense',
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: 'The phrases of a day', sub: 'set expressions and their replies',
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: 'A day of set phrases',
  },
  {
    kicker: '2.8 · written conventions', title: 'Writing it right', sub: 'kana, kanji, and the squares of genkō yōshi',
    body: `
      <p class="lede">Use standard conventions of written language. On a typed exam the conventions are punctuation, the right kana, and the right kanji.</p>
      <p>Japanese students learn them on <b>genkō yōshi</b>, squared paper with one character per square. The figure writes a short diary entry, written for Atlas, and lights each rule’s square in turn:</p>
      <ol>${M.RULES.map(r => `<li>${r.rule}</li>`).join('')}</ol>
      <p>Typed on the exam, the same habits show up as:</p>
      <ul>
        <li>${ja('、')} and ${ja('。')}, never a comma or a full stop; ${ja('「」')} for quotations, never “ ”.</li>
        <li>Small kana where they belong: ${ja('きって')} (stamp), not ${ja('きつて')}; ${ja('きょう')} (today), not ${ja('きよう')}.</li>
        <li>Long vowels spelled out: ${ja('おとうさん')}, ${ja('せんせい')}; ${ja('ー')} only in katakana: ${ja('コーヒー')}.</li>
        <li>The right kanji from the IME’s choices: ${ja('会う')} (meet) and ${ja('合う')} (fit) are both <i>au</i>.</li>
      </ul>`,
    cam: { target: [ST.genko, 0, 0.6], az: 0, el: 62, dist: 25 }, lit: 'genko', look: {}, scene: 'genko',
    fig: 'One character per square',
  },
  {
    kicker: '2.9 · tone and attitude', title: 'ね and よ', sub: 'the last syllable sets the tone',
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], 'Listen: ね, then よ')}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: 'The last tile turns',
  },
  {
    kicker: '2.10 · the Email Response', title: 'The Email Response', sub: 'answer both questions, in order, in register',
    body: `
      <p class="lede">Question 4 on the exam: read an email from a friend or a member of the community and type a reply that answers both of its requests. It is worth ${M.WRITING.weight}% of the exam (${M.EMAIL.points} points); you have ${M.WRITING.minutes} minutes for it and the Story Narration together.</p>
      <p>The CED’s sample email, from ${ja(M.EMAIL.from)} (subject ${ja(M.EMAIL.subject)}), asks what seasonal events your country has and which one you like best, and why. A reply, written for Atlas, in five parts (the figure slides each out in turn):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>The rubric’s three rows, and what earns the top of each:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b> (${p} points)${n === 'Message development' ? ': both requests answered, with details and examples' : n === 'Organization' ? ': a greeting and a closing, and cohesive devices that join the ideas' : ': a variety of vocabulary and structures, few errors, one register throughout'}.</li>`).join('')}</ul>
      <p>A model that loses points: answering only the first question, or answering both in one line each with no reason or example. Answer request 1, then request 2, each with ${ja('たとえば')} or ${ja('〜からです')}.</p>`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: 'Five parts of a reply',
  },
  {
    kicker: '2.11 · the Story Narration', title: 'The Story Narration', sub: 'four pictures, one story, joined',
    body: `
      <p class="lede">Question 3 on the exam: four pictures, and a story you write that ‘follows the order of the pictures’. ${M.POINTS[0]} points, ${M.WRITING.weight}% of the exam.</p>
      <p>The figure lays out four pictures and joins them, in order, with the words that move a story on (red). A story for them, written for Atlas:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>The rubric scores narrative development (all four pictures, a complete story, details and dialogue), organization (a beginning, middle and end, joined by cohesive devices), and language control. So:</p>
      <ul>
        <li>One or two sentences per picture, in the past tense, です・ます or plain but never both.</li>
        <li>A detail no picture shows (why he forgot the umbrella) and a line of dialogue in ${ja('「」')} lift the story above description.</li>
        <li>Introduce a character with ${ja('が')}, then continue with ${ja('は')} (Chapter 1).</li>
      </ul>`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: 'Four pictures, joined in order',
  },
  {
    kicker: 'Exam · the writing tasks', title: 'How the writing is scored', sub: 'two tasks, three rows each',
    body: `
      <p class="lede">Section I, Part B: two writing tasks in ${M.WRITING.minutes} minutes, ${M.POINTS[0]} points each, ${M.WRITING.weight}% of the exam each.</p>
      <table class="data"><tr><th>row</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>The figure draws each task’s rows as bars of points. The two rubrics have the same shape: content 3, organization 2, language 3. That means a short, safe answer can’t score well: content and organization together are 5 of the 8 points, and both need you to write enough to develop and connect.</p>
      <ul>
        <li>Spend about a minute planning each: what happens in each picture; what you’ll say to each request.</li>
        <li>Write it straight, then use the last minutes to check particles, verb endings and register.</li>
        <li>Typing: the IME turns kana into kanji. Kana is never wrong; a wrong kanji can be. When unsure, leave it in kana.</li>
      </ul>`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: 'Content, organization, language',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'The world in paper relief, cropped to the Pacific and the Americas.', facts: () => [['lit', 'Japan and three communities of Japanese descent']] },
  japan: { text: 'Japan, where Japanese is the national language.', facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name} (${a.ja}): organized emigration from Japan began in ${a.year}.`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `The ${l.name} (${l.ja}), for ${l.to}.`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: 'A flyer written for Atlas: promotional material. Its audience line is red; the line that invites a second group is blue.', facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: 'Two speakers’ points as two columns. The tie joins the one point both make.', facts: () => [['they agree', M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: 'Loanwords in katakana, each from a different contact.', facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}, from ${l.from}`]]; } },
  teboard: { text: 'The te-form: the ending of the dictionary form decides the rule.', facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: 'A chain of te-forms; only the last verb carries the tense.', facts: () => [['tense from', M.CHAIN.at(-1).w]] },
  day: { text: 'One day of set phrases, 6:00 to 22:00.', facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: 'Genkō yōshi: one character per square, punctuation and small kana included.', facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: 'A sentence whose last particle sets its tone.', facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: 'An email reply in five parts: greeting, both answers, a question back, closing.', facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `Picture ${i + 1}: ${st.pic}.`, facts: () => [['joined by', `${st.join} (${st.en})`]] }])),
  joins: { text: 'The joining words that carry the story from one picture to the next.', facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}: ${M.POINTS[i]} points.`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `The two writing tasks share ${M.WRITING.minutes} minutes.`, facts: () => [['each', `${M.WRITING.weight}% of the exam`]] },
};
