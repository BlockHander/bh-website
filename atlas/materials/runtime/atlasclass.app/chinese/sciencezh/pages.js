// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = 'Listen') => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Science and technology', sub: 'how inventions change words, habits and lives',
    body: `
      <p class="lede">Unit 4 asks what drives discovery, how technology connects people, and what it does to a society: ${zh('科学或科技的进步对社会有什么影响？')} (What is the societal impact of scientific or technological advancements?)</p>
      <p>Chinese schoolbooks open the subject with ${zh('四大发明', 'si4 da4 fa1ming2')}, the four great inventions, lit one at a time in the figure: ${M.FOUR.map(f => `${zh(f.zh, f.py)} (${f.en})`).join(', ')}. They are taught as a source of pride and as a lesson in how ideas travel: each spread from China to the rest of the world.</p>
      <p>The unit’s skills are about the words technology brings and the sources that report on it:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues. New technology makes new words, and Chinese builds them from parts you already know.</li>
        <li>Connect information within or across sources: an article and its chart, a report and its interview.</li>
        <li>In writing, register, examples and advice, and cohesive devices, all of which the <b>Email Response</b> scores.</li>
      </ul>
      <p>The task types: Audio Report, Conversation, Article, Article and Chart, and Promotional Material.</p>`,
    cam: { target: [ST.four, 1, 0], az: 0, el: 36, dist: 40 }, lit: 'f0', look: {}, scene: 'four',
    fig: 'The four great inventions',
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: 'Paying with a scan', sub: 'a product, a practice, and the value under them',
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', 'fu4 qian2')} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: 'A practice standing on a perspective',
  },
  {
    kicker: '4.2 · words from their parts', title: 'Words built from parts', sub: 'electric brain, hand machine',
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', 'shang4 wang3')} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: 'Two parts make a word',
  },
  {
    kicker: '4.3 · words in context', title: 'A word in context', sub: 'the sentences around it explain it',
    body: `
      <p class="lede">The second cue is outside the word. A question like ‘What does 网购达人 most likely mean?’ is answered by the sentences before it.</p>
      <p>Read this article, written for Atlas (the people are hypothetical):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>The figure lights the new word (red) in the last sentence: ${zh(M.ARTICLE.target)}. The lines before it (blue) are the clue: Grandma Liu learned to buy groceries online, and now teaches her neighbors. Its parts agree: ${zh('网购')} (online shopping) + ${zh('达人')} (an expert, a master). So: ${M.ARTICLE.guess}.</p>
      <p>Three kinds of clue to look for:</p>
      <ul>
        <li><b>Explanation</b>: the next sentence says what it means (${zh('就是')}, ${zh('也就是说')}: that is).</li>
        <li><b>Contrast</b>: ${zh('以前……现在……')} or ${zh('可是')} tells you the word is the opposite of something you know.</li>
        <li><b>Example</b>: ${zh('比如')} (for example) lists cases of it.</li>
      </ul>
      <p>The quotation marks around ${zh('“网购达人”')} are a cue too: Chinese writers put a new or playful term in quotation marks.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: 'The word, and the lines that explain it',
  },
  {
    kicker: '4.4 · connecting sources', title: 'Article and chart', sub: 'which row supports which claim',
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}: ${en}. Supported by ${zh(M.LINK.rows[r][0])}, ${M.LINK.rows[r][2]}%.</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: 'Each claim tied to its row',
  },
  {
    kicker: '4.5 · audio report', title: 'An audio report', sub: 'a new train, and two sides of the change',
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, 'Listen to the report', 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: 'Five hours, then one',
  },
  {
    kicker: '4.6 · conversation', title: 'A conversation', sub: 'two voices, and what they agree on',
    body: `
      <p class="lede">Conversation is one of the five listening task types: two people talking, often students. You must follow who says what.</p>
      ${say(M.TALK, 'Listen to the conversation')}
      <p>Two classmates (written for Atlas) talk about an AI app that writes homework. The figure lights each speaker in turn, and the line being said (red).</p>
      <ul>
        <li>Xiaomei’s experience: ${zh('它写得很快，可是有好几个地方是错的')}: fast, but wrong in several places.</li>
        <li>What she does instead: ${zh('我只是用它帮我检查语法，作文还是自己写的')}: only to check grammar; she writes her own essays.</li>
        <li>The other student’s verdict: ${zh('既能学习，又不会被老师批评')}: she can learn and won’t be criticized. ${zh('既……又……')} (both … and …) joins two advantages.</li>
      </ul>
      <p>Conversation questions often end with how someone feels or what they will do next. Here the attitude is approval, shown by ${zh('这个办法不错')} (this way is good).</p>`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: 'Turn by turn',
  },
  {
    kicker: '4.7 · promotional material', title: 'Who is the ad for?', sub: 'the reader is not always the user',
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: 'The buyer and the user',
  },
  {
    kicker: '4.8 · cohesive devices', title: 'Connectors that come in pairs', sub: 'one in each clause',
    body: `
      <p class="lede">Use a variety of cohesive devices. Both writing rubrics give a point for ‘a variety of cohesive devices’, and Chinese connectors often come in pairs, one in each clause.</p>
      <p>In the figure the two connectors (red) drop into place around the clauses (blue):</p>
      <table class="data">${M.GLUE.map(g => row(zh(g.s.join('，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('虽然')} needs its ${zh('但是')} (or ${zh('可是')}); English drops the ‘but’, Chinese keeps it.</li>
        <li>${zh('如果')} pairs with ${zh('就')}, which goes after the subject of the second clause: ${zh('如果明天下雨，我们就不去了')}.</li>
        <li>For the order of an email or a story: ${zh('首先', 'shou3xian1')} (first), ${zh('另外', 'ling4wai4')} (besides), ${zh('然后', 'ran2hou4')} (then), ${zh('总之', 'zong3zhi1')} (in short).</li>
      </ul>
      <p>The rubric counts variety. An email that joins every sentence with ${zh('然后')} has a cohesive device; one that uses ${zh('虽然……但是')}, ${zh('不但……而且')} and ${zh('另外')} has a variety.</p>`,
    cam: { target: [ST.glue, 0.8, 0.6], az: 0, el: 42, dist: 36 }, lit: 'glue', look: {}, scene: 'glue',
    fig: 'Two connectors, two clauses',
  },
  {
    kicker: '4.9 · advice and idioms', title: 'Advice, and a few set phrases', sub: 'what the email asks for, said naturally',
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: 'An idiom, character by character',
  },
  {
    kicker: '4.10 · register', title: 'Writing to a friend, writing to a principal', sub: 'the same request at two distances',
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The Email Response is written to ‘a friend or member of the community’, and the rubric’s language-control row checks that the register fits.</p>
      <p>In the figure the distance is the register: close for a friend, far (red) for a principal.</p>
      <table class="data"><tr><th></th><th>to a friend</th><th>to a principal</th></tr>
        ${row('greeting', zh(M.REG.friend.to + M.REG.friend.hi), zh(M.REG.formal.to + M.REG.formal.hi))}
        ${row('asking', zh(M.REG.friend.ask), zh(M.REG.formal.ask))}
        ${row('closing', zh(M.REG.friend.bye), zh(M.REG.formal.bye))}</table>
      <ul>
        <li>${zh('您')} for the principal, ${zh('你')} for the friend, and keep it: switching between them in one email is a register slip.</li>
        <li>A title, not a name: ${zh('王校长')}, ${zh('李老师')}, ${zh('张阿姨')}. ${zh('尊敬的')} (respected) begins a formal letter.</li>
        <li>${zh('请问')} (may I ask) and ${zh('能否')} (whether it is possible) are the formal ways to ask; ${zh('能不能')} is the everyday one.</li>
        <li>${zh('此致　敬礼')} closes a formal letter (此致 on one line, 敬礼 on the next); ${zh('祝好')} or ${zh('祝你学习进步')} closes a friendly one.</li>
      </ul>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: 0, el: 28, dist: 26 }, lit: 'register', look: {}, scene: 'reg',
    fig: 'Near for a friend, far for a principal',
  },
  {
    kicker: 'Exam · the Email Response', title: 'The Email Response', sub: 'two requests, two answers, 8 points',
    body: `
      <p class="lede">Question 4 of the exam: read an email from a friend or a member of the community and type a reply that answers <b>both</b> of its requests. It is worth 7.5% of the score, ${M.EMAIL.points} points, and shares 30 minutes with the Story Narration.</p>
      <p>A practice email (written for Atlas):</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>Find the two requests first: ${zh('应该有哪些活动？')} (what activities should there be?) and ${zh('你愿意帮什么忙？')} (how are you willing to help?). The figure deals out the four parts of the answer; the two answers are red:</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>The scoring rows: ${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}. Message development gives 3 only for both requests answered with relevant details; one request answered well is 2. Organization needs a greeting and a closing. Language control includes the register: this is a teacher, so ${zh('赵老师，您好！')}.</p>
      <p>Plan for two minutes, write for about twenty, and use the rest to check for characters picked wrongly from the pinyin list (${zh('在')} for ${zh('再')}, ${zh('的')} for ${zh('得')}).</p>`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: 'Greeting, two answers, closing',
  },
  {
    kicker: 'Exam · free response', title: 'The free-response section', sub: 'four tasks, half the score',
    body: `
      <p class="lede">Section I is four questions, 50% of the score, 40 to 45 minutes. The figure stands each as a bar of its share; the two you can practise most precisely here are the writing tasks.</p>
      <table class="data"><tr><th>question</th><th>part</th><th>share</th><th>time</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li>The <b>Project Presentation</b> and <b>Project Q&A</b> come from your course project: a topic released in January, researched, outlined in your Personalized Project Reference, which you have on exam day.</li>
        <li>The <b>Story Narration</b> tells the story of four pictures (taught in the last chapter); the <b>Email Response</b> answers two requests (the page before).</li>
        <li>You type the writing tasks, in simplified or traditional characters. Practise typing pinyin and picking the right character: the CED reminds students to keep ‘practicing typing and identifying the desired characters’.</li>
      </ul>`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: 'The four free-response tasks',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}: ${f.zh}, one of the four great inventions (四大发明) taught in Chinese schools.`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `The ${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  word: { text: 'Two characters, each with its meaning, make one word.', facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: 'An article written for Atlas. The new word is in the last sentence; the sentences before it explain it.', facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `A chart (a hypothetical survey of ${M.LINK.n} adults) and an article’s claims, each tied to the row that supports it.`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: 'The trip from a small city to its provincial capital, before and after the high-speed train (written for Atlas).', facts: () => [['by bus', `${M.TRIP.before} h`], ['by train', `${M.TRIP.after} h`]] },
  train: { text: 'The same trip by high-speed train.', facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: 'The audio source: a reporter and a commuter, written for Atlas.', facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: 'Two classmates in a conversation written for Atlas. The one speaking is lit.', facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? 'the classmate' : 'Xiaomei']]; } },
  turns: { text: 'The conversation’s lines, in order; the one being said is red.', facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: 'An ad written for Atlas: a smart watch for older parents, addressed to their grown children.', facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: 'The buyer reads the ad; the user wears the watch.', facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: 'Paired connectors: one in each clause.', facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: 'A set phrase, learned whole.', facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: 'Register as distance: close to a friend, far from a principal.', facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: 'The four parts of an Email Response: greeting, the two answers, closing.', facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: 'Section I, free response: two speaking tasks from the course project and two writing tasks.', facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
