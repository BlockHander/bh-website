// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the ad, the emails, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "当代生活", sub: "学校、工作、饮食、休闲、旅行",
    body: `
      <p class="lede">Unit 5 asks how traditions shape contemporary life, and what shapes a person’s choices: school, work, food, health, media, sports, travel.</p>
      <p>The figure runs one weekday of a Japanese high-school student (a hypothetical but common pattern): ${M.BLOCKS.map(b => `${ja(rb(b.ja, b.read))} (${b.en}) ${M.hm(b.t0)}–${M.hm(b.t1)}`).join(', ')}. Club activities (${ja('部活')}, red) are where many students spend their afternoons, often six days a week.</p>
      <p>Unit 5’s interpretive objectives are the hardest in the course: synthesize meaning to draw logical conclusions, and infer implied meaning through context. Its task types: Audio Report, Conversation, Article, Article and Chart, Promotional Material. Its written tasks are the two on the exam’s writing part: the <b>Story Narration</b> and the <b>Email Response</b>. And it asks for all three cultural objectives, describing, comparing and reflecting.</p>`,
    cam: { target: [ST.day + 1, 0.6, 0], az: -48, el: 28, dist: 30 }, lit: 'b1', look: {}, scene: 'day',
    fig: "一个工作日",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "学校午餐", sub: "学生盛饭,然后打扫",
    body: `
      <p class="lede">At most Japanese elementary and junior-high schools, lunch is part of the school day, and students run it.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue) is the tray: ${ja(rb('給食', 'きゅうしょく'))}, one menu for everyone, eaten in the classroom with the teacher. The <b>practice</b>: students on ${ja(rb('給食当番', 'きゅうしょくとうばん'))}, in white coats and caps, serve their classmates; everyone says ${ja('いただきます')} together; afterwards the class cleans its own room (${ja(rb('掃除', 'そうじ'))}).</p>
      <p>The <b>perspective</b> (red): school teaches how to live in a group, taking turns and taking responsibility, as well as subjects. Reflect on the significance of a practice like this: not just that students clean, but what a school that has them clean believes.</p>`,
    cam: { target: [ST.ppp, 1, -0.6], az: -20, el: 32, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在一种观点上的午餐",
  },
  {
    kicker: '5.2 · inferring implied meaning', title: "说话人有多确定?", sub: "かもしれない, そうだ, でしょう, はずだ",
    body: `
      <p class="lede">Infer implied meaning through context. Japanese speakers rarely state things flatly; the sentence ending tells you how sure they are.</p>
      <table class="data">${M.SURE.map(w => row([ja(w.ja), w.en, ja(w.eg)])).join('')}</table>
      <p>The figure orders them from less sure to more sure (the heights show the order, not a measure). Now a conversation between two club members (written for Atlas):</p>
      ${say(M.CONVO, "听对话")}
      <p>What can you infer? Yuto has had a cough since yesterday (${ja('ずっとせきが出ていて')}), so he missed practice. His friend thinks he <i>might</i> miss tomorrow’s game (${ja('無理かもしれない')}). He will play anyway, and his reason, ${ja('キャプテンだし、みんなに迷惑をかけたくないから')}, says what he values: not letting the team down. A question asking “What does Yuto’s answer suggest about him?” wants that inference, which no single line states.</p>
      <p>Also listen for the trailing ${ja('…')}: a sentence left unfinished (${ja('熱はないんだけど')}, I don’t have a fever, but…) asks the listener to fill in the rest.</p>`,
    cam: { target: [ST.sure, 1.2, 0], az: 0, el: 22, dist: 24 }, lit: 'sure', look: {}, scene: 'sure',
    fig: "从“也许”到“应该”",
  },
  {
    kicker: '5.3 · drawing conclusions', title: "文章与图表", sub: "学校社团,数字与文字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. An Article and Chart set asks what follows from the two together.</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${passage(M.ARTICLE)}
      <p>The article puts the chart into words: ${ja('約八割')} (about eight in ten) is the two club rows together, ${M.IN}%; ${ja('半分を超えた')} is sports clubs at ${M.SURVEY.rows[0][2]}%; ${ja('五人に一人ほど')} is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. Then it adds what the chart can’t: why some students have no club (part-time jobs, cram school) and that more clubs now rest two days a week.</p>
      <p>A conclusion question might ask which statement both sources support (most students belong to a club) or what the article suggests about club life (it is changing to allow more rest). A choice that is true of the chart but contradicted by the article, or the other way round, is the usual trap.</p>`,
    cam: { target: [ST.chart - 3, 1.6, 0], az: -10, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "没参加社团的学生",
  },
  {
    kicker: '5.4 · giving and receiving', title: "给出、给了我、接受", sub: "あげる, くれる, もらう",
    body: `
      <p class="lede">同一次授受,日语有3个动词,用哪个取决于相对于“我”的方向。</p>
      <table class="data">${M.GIVE.map(g => row([ja(g.v), ja(g.s), g.en, g.rule])).join('')}</table>
      <p>图中,书在我(蓝色)和朋友之间传递,箭头(红色)表示方向。${ja('あげる')}指向远离我的方向;${ja('くれる')}指向我;${ja('もらう')}描述同样朝向我的给予,但以接受者为主语,给予者用${ja('に')}或${ja('から')}标出。</p>
      <ul>
        <li>“我的群体”算作我:${ja('友だちが妹にケーキをくれました')}(我的朋友给了我妹妹一块蛋糕)。</li>
        <li>与て形连用,它们表示恩惠:${ja('母が駅まで送ってくれました')},妈妈好心开车送我去车站。日语就是这样不说谢谢也能表达感激,故事叙述也会因此加分。</li>
      </ul>`,
    cam: { target: [ST.give, 1.4, 0.4], az: 0, el: 26, dist: 22 }, lit: 'dir', look: {}, scene: 'give',
    fig: "礼物往哪个方向走",
  },
  {
    kicker: '5.5 · the te-iru form', title: "进行中,或仍然成立", sub: "〜ている的两种含义",
    body: `
      <p class="lede">て形 + ${ja('いる')}有两种含义,由动词决定是哪一种。</p>
      <table class="data">${M.TEIRU.map(t => row([ja(t.s), t.en, t.kind])).join('')}</table>
      <p>在时间轴上,红色区段就是${ja('〜ている')}所描述的部分。动作动词(${ja('見る')}、${ja('食べる')}、${ja('勉強する')})表示动作在此刻持续进行。变化动词(${ja('結婚する')}、${ja('住む')}、${ja('知る')}、${ja('来る')})表示变化之后留下的状态:蓝色的柱子是变化发生的时刻,红色区段从那一刻延伸到现在。</p>
      <ul>
        <li>${ja('東京に住んでいます')}:我住在东京(我搬到那里,现在仍住在那里)。</li>
        <li>${ja('田中さんを知っていますか')}:你认识田中吗?(不是${ja('知りますか')}。)</li>
        <li>习惯也可以这样表达:${ja('毎朝ジョギングをしています')},我每天早上慢跑。</li>
      </ul>`,
    cam: { target: [ST.teiru, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'span', look: {}, scene: 'teiru',
    fig: "一个动作,一种状态",
  },
  {
    kicker: '5.6 · culturally relevant expressions', title: "一天中的惯用语", sub: "固定表达及其回应",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Some phrases go with fixed moments of the day, and a student who uses them sounds like someone who has lived there.</p>
      <table class="data"><tr><th>phrase</th><th>when</th><th>the reply</th></tr>${M.PHRASES.map(p => row([ja(p.ja), p.en, p.reply ? ja(p.reply) : '—'])).join('')}</table>
      <p>The figure lights them along a day. None translates well: ${ja('いただきます')} is literally “I humbly receive,” a thanks to everyone (and everything) that made the meal. ${ja('おつかれさまでした')} acknowledges shared effort, said to teammates after practice or colleagues after work.</p>
      <p>In a Story Narration they are the culturally relevant expressions the language-control row looks for: ${ja('「いってきます！」と言って、家を出ました。')}</p>
      ${one('ただいま。今日は部活で疲れたけど、楽しかったよ。', "听:回到家")}`,
    cam: { target: [ST.phrases, 0.8, 0.4], az: 0, el: 32, dist: 26 }, lit: 'phrases', look: {}, scene: 'phrases',
    fig: "一天中的固定说法",
  },
  {
    kicker: '5.7 · cultural comparison', title: "比较学校生活", sub: "逐行比较,并在下面写出观点",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <table class="data"><tr><th>Japan</th><th></th><th>many US schools</th></tr>${M.COMPARE.map(c => row([ja(c.a), c.ae, c.b])).join('')}</table>
      <p>The figure ties each row across (red to blue). A comparison earns the point when it goes past the list to a reason: ${ja('日本では生徒が掃除をしますが、アメリカでは清掃員がします。日本の学校は、自分たちの場所を自分たちで大切にすることを教えているのだと思います。')}</p>
      <p>Useful frames: ${ja('〜では…が、〜では…')} (in A …, but in B …), ${ja('〜と同じように')} (just as), ${ja('〜と違って')} (unlike), ${ja('一方')} (on the other hand). Avoid judging one side better; the rubric asks for understanding, not a verdict.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: 0, el: 16, dist: 34 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "日本与美国许多学校,逐行对照",
  },
  {
    kicker: '5.8 · aizuchi', title: "出声地倾听", sub: "让对话继续下去的简短回应",
    body: `
      <p class="lede">在日语里,听的人也要说话:称为${ja(rb('相づち', 'あいづち'))}的简短回应表示你在认真听。</p>
      <table class="data">${M.AIZUCHI.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>图中把它们逐个从听者送回说者。打电话时的沉默可能让人以为线断了;恰当的${ja('なるほど')}或${ja('そうですね')}是礼貌的一部分,而不是打断。</p>
      <p>在考试中,${ja('そうですね')}也是思考时自然开始回答的方式,在项目问答回答的第一秒,它比沉默或“呃”好得多:${ja('そうですね…。私がこのテーマを選んだのは、…')}</p>`,
    cam: { target: [ST.aizuchi, 1.6, 0], az: -6, el: 20, dist: 22 }, lit: 'aizuchi', look: {}, scene: 'aizuchi',
    fig: "听者的回应",
  },
  {
    kicker: '5.9 · promotional material', title: "一则广告", sub: "旅行:提供什么,条件是什么",
    body: `
      <p class="lede">Promotional Material on the reading part is an ad, a brochure or a web page; the questions ask what it offers, to whom, and under what conditions.</p>
      <p>An ad for an inn in the mountains (written for Atlas; hypothetical):</p>
      ${passage(M.AD)}
      <p>The price line (red): ${ja('平日のご宿泊は、一泊二食付きで一万二千円')}, weekdays ${M.AD_PRICE.toLocaleString('en-US')} yen a night with two meals. The condition (blue): the free shuttle needs a reservation, ${ja('要予約')}. And the last line rules out pets in the inn’s politest way, ${ja('ご遠慮ください')} (literally “please refrain”).</p>
      <p>Drawing conclusions: the price is for weekdays, so a question about a Saturday stay can’t be answered from the ad; someone with a dog should look elsewhere. Ads reward reading every condition.</p>
      <p>Note the honorific language of service: ${ja('ご覧いただけます')}, ${ja('お客様')}, ${ja('ご宿泊')}. Chapter 6 takes it apart.</p>`,
    cam: { target: [ST.promo, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'promo',
    fig: "价格与条件",
  },
  {
    kicker: '5.10 · the Story Narration', title: "故事叙述", sub: "四幅图,一个完整的故事",
    body: `
      <p class="lede">第一项写作任务:根据四幅图,写出按图序展开的完整故事。它占考试的${M.WRITE.weight}%(${M.STORY.points}分)。</p>
      <p>CED的题目要求:‘使用全部四幅图,按图片顺序叙述一个完整的故事。’示范如下,每幅图一句,每句都以连接词开头(图中为红色):</p>
      <table class="data">${M.STORY.panels.map((p, i) => row([`${i + 1}`, p.en, ja(p.ja)])).join('')}</table>
      <p>评分标准的几项:${M.STORY.rows.map(([r, n]) => `${r} (${n})`).join(', ')}。要拿到每项的最高分:</p>
      <ul>
        <li><b>叙事:</b>用到全部四幅图,再加上图中没有的细节和对话:${ja('「あっ、遅刻だ！」')}。</li>
        <li><b>结构:</b>有开头、中间和结尾,并用多种手段衔接:${ja('ある朝、それから、すると、ところが、最後に')}。</li>
        <li><b>语言运用:</b>全文使用过去时,配合て形、${ja('〜ながら')}、${ja('〜てしまう')}(遗憾)和${ja('〜てくれる')}(恩惠)。</li>
      </ul>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 38 }, lit: 'connectors', look: {}, scene: 'story',
    fig: "四幅图,四个连接词",
  },
  {
    kicker: '5.11 · the Email Response', title: "电子邮件回复", sub: "两个问题,两个回答,用对语体",
    body: `
      <p class="lede">The second writing task: an email from a friend or someone in the community that asks for two things; you reply to both. It is ${M.WRITE.weight}% of the exam (${M.WRITE.points} points).</p>
      <p>An email written for Atlas. ${ja(`差出人：${M.MAIL.from}　件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>The two requests are sentences ${M.MAIL.asks.map(i => i + 1).join(' and ')}: what high-school students in your country do on weekends, and which you prefer, weekends or weekdays, and why. The reply in four parts, slid out in the figure:</p>
      <table class="data">${M.REPLY.map(r => row([ja(r.ja), r.en, ja(r.eg)])).join('')}</table>
      <p>Register is scored in the language-control row: the writer uses ${ja('です・ます')}, so you do too, all the way through. Answering only one question caps message development at 2 of 3.</p>`,
    cam: { target: [ST.email, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'reply', look: {}, scene: 'email',
    fig: "问候语、两个回答、结尾",
  },
  {
    kicker: "考试 · 写作部分", title: "两项共用的时间", sub: "分配故事和邮件的时间",
    body: `
      <p class="lede">The two writing tasks share one block of ${M.WRITE.minutes} minutes, and you type both in Japanese.</p>
      <p>The figure splits it evenly, about ${M.WRITE.story} minutes for the story (blue) and ${M.WRITE.email} for the email (red); both are worth ${M.WRITE.points} points. In each:</p>
      <ul>
        <li>Two minutes planning: for the story, a connector and a detail per picture; for the email, which sentences ask the two questions.</li>
        <li>Ten minutes writing; three minutes rereading for particles, verb endings, and the kanji-kana conversion your keyboard chose (${ja('はし')}: ${ja('橋')} or ${ja('箸')}?).</li>
      </ul>
      <p>Typing Japanese means typing the reading in roman letters and converting: <i>kyou</i> → ${ja('今日')}. If a conversion goes wrong, kana is always acceptable; a wrong kanji is a spelling error.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'em', look: {}, scene: 'write',
    fig: "先写故事,再写邮件",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  day: { text: "一名高中生的一个工作日(虚构):学校、社团、补习班。", facts: s => [['now', M.hm(M.dayU(M.U(s, 'day')))]] },
  ...Object.fromEntries(M.BLOCKS.map((b, i) => [`b${i}`, { text: `${b.ja} (${b.read}): ${b.en}.`, facts: () => [['from', M.hm(b.t0)], ['to', M.hm(b.t1)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  sure: { text: "表示说话人有多确定的句尾,从不太确定到更确定。", facts: s => { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return [[w.ja, w.en]]; } },
  chart: { text: `对${M.SURVEY.n.toLocaleString('en-US')}名学生的调查(虚构):参加学校社团的情况。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "文章第3句所说的那一行:大约每5个学生中有1人没参加任何社团。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["参加社团", `${M.IN}%`]] },
  article: { text: "为Atlas而写的文章:就同一项调查写的5个句子。", facts: () => [['sentences', `${M.ARTICLE.length}`]] },
  pair: { text: "我(蓝色)和一位朋友。", facts: s => { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return [[g.v, g.en]]; } },
  book: { text: "被给予的东西。", facts: () => [['verbs', "あげる · くれる · もらう"]] },
  dir: { text: "礼物的方向:远离我是あげる;朝向我是くれる(或以我为主语的もらう)。", facts: s => [['rule', M.GIVE[M.turn(s, 'give', M.GIVE.length).k].rule]] },
  teiru: { text: "从过去到未来的时间轴,现在在中间。", facts: s => [['now', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].s]] },
  span: { text: "〜ている所描述的:此刻正在进行的动作,或持续到现在的状态。", facts: s => [['kind', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].kind]] },
  event: { text: "开启这一状态的变化:他结了婚,至今仍是已婚。", facts: () => [['verb', '結婚する']] },
  phrases: { text: "一天中固定时刻的惯用语。", facts: s => { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return [[p.ja, p.en]]; } },
  compare: { text: "学校生活的比较:左边是日本,右边是美国的许多学校。", facts: () => M.COMPARE.map(c => [c.ae, c.b]) },
  talk: { text: "一位说话人和一位听者。", facts: () => [['aizuchi', `${M.AIZUCHI.length}个常用的`]] },
  aizuchi: { text: "相づち:听者的简短回应。", facts: s => { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return [[a[0], a[1]]]; } },
  ad: { text: "为Atlas而写的旅馆广告:宣传材料。", facts: () => [["工作日价格", `${M.AD_PRICE.toLocaleString('en-US')}日元,含两餐`], ['shuttle', "免费,需预约"]] },
  panels: { text: "四幅图:迟到、奔跑、列车开走、爸爸送她一程。", facts: () => M.STORY.panels.map((p, i) => [`${i + 1}`, p.en]) },
  connectors: { text: "开启故事各部分的连接词。", facts: () => M.STORY.panels.map((p, i) => [`picture ${i + 1}`, p.c]) },
  reply: { text: "分四个部分的回复:问候、对每个问题的回答、结尾。", facts: s => { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.REPLY[k].en]]; } },
  clock: { text: "写作部分:两项任务共用的限时。", facts: s => [['minute', M.writeU(M.U(s, 'write')).toFixed(1)]] },
  st: { text: "故事叙述:约15分钟。", facts: () => [['points', `${M.STORY.points}`]] },
  em: { text: "邮件回复:约15分钟。", facts: () => [['points', `${M.WRITE.points}`]] },
};
