// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Language and culture', sub: 'one language, two scripts, and the culture inside the words',
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: 'Where each script is written',
  },
  {
    kicker: '2.1 · how characters are built', title: 'Two meanings make a third', sub: 'compound ideographs',
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: 'Two parts, one character',
  },
  {
    kicker: '2.2 · meaning and sound', title: 'A meaning part and a sound part', sub: 'semantic-phonetic compounds',
    body: `
      <p class="lede">Most characters (over 80%, by the usual estimates) join a part that hints at the meaning, the radical, to a part that hints at the sound.</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>In ${zh('妈')} the sound part still sounds almost the same (mǎ, mā). In ${zh('河')} it has drifted (kě, hé): the hint is old, and sounds have changed in the centuries since.</p>
      <p>The figure lines up four characters that share one sound part, ${zh('青')} ${pinyin(M.QING.py)} (blue), and lights each radical (red) in turn:</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>All four are read qing, in different tones, and the radical tells you the field: water for clear, sun for sunny, speech for to invite, heart for feeling. Dictionaries are ordered by radicals (the Kangxi Dictionary of 1716 used ${M.COMMON.radicals}). A 1988 list of the characters in common use names ${M.COMMON.common.toLocaleString('en-US')} common ones and ${M.COMMON.less.toLocaleString('en-US')} less common.</p>
      <p>On the exam you type, so you pick characters rather than draw them, but the parts are how you tell ${zh('请')} from ${zh('情')} in the list you pick from.</p>`,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: 'One sound part, four radicals',
  },
  {
    kicker: '2.3 · simplified and traditional', title: 'Simplified and traditional', sub: 'change a part once, and every character with it changes',
    body: `
      <p class="lede">Simplification did not redraw characters one by one. Much of it simplified a component, and every character built with that component changed with it.</p>
      <p>In the figure each traditional component (blue) stands beside the simplified form it became (red):</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>So once you know ${T('言')} → ${H('讠')}, you can read ${T('說話')} as ${H('说话')} and ${T('請')} as ${H('请')}. Many common characters did not change at all: ${zh('人')}, ${zh('大')}, ${zh('中')}, ${zh('好')}, ${zh('家')}.</p>
      <p>What the exam asks:</p>
      <ul>
        <li>Every reading and audio script is given in both forms; read the one you learned.</li>
        <li>Write in either, but stay in one: an answer that mixes ${H('说')} and ${T('話')} reads as careless control of written conventions.</li>
        <li>In this book, open the traditional form under any reading to compare.</li>
      </ul>`,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: 'A component, before and after',
  },
  {
    kicker: '2.4 · intended audience', title: 'Who is it for?', sub: 'promotional material and its audience',
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: 'The lines that name the reader',
  },
  {
    kicker: '2.5 · point of view and tone', title: 'What does the writer think?', sub: 'an article: one view stated, another answered',
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: 'The turn, and the view after it',
  },
  {
    kicker: '2.6 · conversation', title: 'A conversation', sub: 'listening for attitude: the couplets and the upside-down 福',
    body: `
      <p class="lede">Conversation is a listening task type: two people talk, and the questions ask what about, what each says, and how they feel.</p>
      <p>Listen to two students a week before the Spring Festival (written for Atlas):</p>
      ${say(M.TALK, 'Listen to the conversation')}
      <p>The figure shows what they are talking about. ${zh('春联', 'chun1lian2')} are couplets: two matching lines of good wishes written on red paper and pasted either side of the door, with a banner, ${zh('横批', 'heng2pi1')}, above. Then the single character ${zh('福', 'fu2')} (good fortune), pasted upside down, for a pun the girl explains: ${zh('倒', 'dao4')} (upside down) sounds like ${zh('到', 'dao4')} (to arrive), so ‘福 is upside down’ sounds like ‘good fortune has arrived’.</p>
      <p>Attitude is in the small words: Mark is modest about his calligraphy (${zh('写得不好看')}), relieved and eager (${zh('太好了！')}), and pleased to learn (${zh('原来是这样！')}: so that’s why!). The CED’s advice for conversations: before you listen, know what each question asks, so you catch the detail as it goes by.</p>`,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: 'The couplets, and 福 turned over',
  },
  {
    kicker: '2.7 · audio report', title: 'An audio report', sub: 'typing pinyin, and forgetting how to write',
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', 'ti2 bi3 wang4 zi4')}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: 'qing typed, 请 picked',
  },
  {
    kicker: '2.8 · register', title: 'You and you', sub: '你, 您, and the titles people go by',
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? '您: respectful' : '你: plain')).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', 'Listen: to a teacher')}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: 'The distance in a greeting',
  },
  {
    kicker: '2.9 · idioms', title: 'Four-character idioms', sub: '成语: a story in four characters',
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}: from the ${i.src}.</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: 'Character by character, then the whole',
  },
  {
    kicker: '2.10 · punctuation', title: 'Chinese punctuation', sub: 'full-width marks, and two the English page lacks',
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: 'The marks, one kind at a time',
  },
  {
    kicker: '2.11 · the email', title: 'The parts of an email', sub: 'greeting, opening, body, closing, signature',
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh('学生 马克')}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: 'An email, part by part',
  },
  {
    kicker: 'Exam · the writing section', title: 'The two writing tasks', sub: 'Story Narration and Email Response, 30 minutes',
    body: `
      <p class="lede">Part B of the free response gives you ${M.WRITING.minutes} minutes for two typed tasks, each worth ${M.WRITING.story.weight}% of the exam and scored out of ${M.WRITING.story.points} points.</p>
      <table class="data"><tr><th>task</th><th>what you do</th><th>rubric rows</th></tr>
        ${row('Story Narration', 'tell the story four pictures show, in their order, as a class assignment', M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row('Email Response', 'reply to an email, answering both of its requests', M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>What this unit’s skills add to each row:</p>
      <ul>
        <li><b>Language control</b> (3 points): a range of vocabulary and structures, ‘culturally relevant expressions’ (an idiom, a set phrase), correct characters, Chinese punctuation, and for the email a register that fits the writer.</li>
        <li><b>Organization</b> (2 points): the story’s beginning, middle and end, joined (${zh('先')}, ${zh('然后')}, ${zh('后来')}, ${zh('最后')}); the email’s greeting and closing, its answers in order.</li>
        <li><b>Development</b> (3 points): every picture used, with details or dialogue; both requests answered, with details or examples.</li>
      </ul>
      <p>Split the time about evenly, and leave two minutes to reread for wrong characters picked from the input list.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: 'Four pictures and an email',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'East and Southeast Asia. The same language is written in simplified characters in mainland China, Singapore and Malaysia, and in traditional ones in Taiwan, Hong Kong and Macau.', facts: () => [['simplified', 'mainland China, Singapore, Malaysia'], ['traditional', 'Taiwan, Hong Kong, Macau']] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}) writes ${p.script} characters.`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: 'The two parts: each a character, or a form of one, with a meaning of its own.', facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: 'The character the two meanings make together.', facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad} (${r.radEn}) + 青: the radical gives the field, 青 the sound.`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `The component ${r.trad} (${r.en}) was simplified to ${r.simp}, and every character built with it changed too.`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: 'An ad written for Atlas: promotional material. Its audience is named in lines 2 and 4.', facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: 'An opinion column written for Atlas: another view first (blue), then the turn and the writer’s own (red).', facts: () => [['the turn', M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: 'A front door at the Spring Festival.', facts: () => [['lines in the conversation', `${M.TALK.length}`]] },
  couplets: { text: 'Spring Festival couplets (春联): two matching lines of wishes on red paper either side of the door, and a banner (横批) above.', facts: () => [['pieces', '3']] },
  fu: { text: '福 (good fortune), pasted upside down: 倒 (upside down) and 到 (to arrive) are both dào, so 福倒了 sounds like 福到了.', facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? 'upside down' : 'upright']] },
  typed: { text: 'Pinyin typed without tones: the input method offers every character with that sound.', facts: () => [['typed', M.INPUT.py]] },
  cands: { text: 'The candidates for qing. The writer picks by meaning.', facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: 'Register as distance: close for 你, wide for 您.', facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: 'A four-character idiom, glossed character by character; the meaning of the whole is rarely the sum.', facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: 'A sentence with its full-width marks.', facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: 'The parts of a Chinese email, in order.', facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? 'none yet' : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: 'The Story Narration: four pictures, told as one story in their order.', facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: 'The Email Response: a reply that answers both requests, in a register that fits the writer.', facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
