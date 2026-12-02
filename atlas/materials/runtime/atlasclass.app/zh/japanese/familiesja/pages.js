// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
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
    kicker: "第1章", title: "家庭与社区", sub: "日本、日语,以及这门课如何运作",
    body: `
      <p class="lede">AP 日语是一门交流课程:理解你读到和听到的日语,并让别人理解你,谈论真实地点中的真实生活。</p>
      <p>约 ${M.PEOPLE} 百万人在日本说日语,从夏威夷到圣保罗,还有日裔社群也在使用。图中依次点亮日本的主要地区:${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}。</p>
      <p>College Board 围绕 3 种<b>交际模式</b>来构建这门课:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>这 6 个单元是主题,而不是语法章节:${M.UNITS.join(', ')}。语法在任务需要的地方出现。这里每一章围绕一个主题,包含它的学习目标、各任务类型的阅读和音频,以及这些任务所需的语法和词汇。</p>
      <p>第 1 单元问:${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')}(在说日语的社会里,什么构成一个家庭?)以及家庭和社群如何经历当今的世界。</p>
      <p>关于本页的说明:这里的日语只使用 AP 课程列表中的汉字,较难的汉字上方用小假名(振假名)标出读音,就像日本的课本那样印刷。</p>
`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "日语通行的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "产品、习俗、观念", sub: "人们做出什么，做什么，以及为什么",
    body: `
      <p class="lede">考试给分的每一个文化要点,归结起来就是 CED 所精确使用的 3 个词。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${ja(p.ja)}）：${p.def}。</li>`).join('')}</ul>
      <p>图中构建了一个例子,新年(${ja(rb('お正月', 'おしょうがつ'))})。<b>产品</b>是 ${ja('おせち料理')},装在多层食盒(蓝色)里的菜肴,每一道都带着一个愿望:</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p><b>实践</b>:一家人在元旦聚在一起,一起吃御节料理,并进行一年中的第一次参拜,${ja(rb('初詣', 'はつもうで'))}。在两者之下的是<b>观念</b>(红色):${M.PPP[2].eg}。</p>
      <p>观念被画成其他东西所站立的地面,因为评分指南正是这样使用它的:展示的文化理解一行要求有能显示“文化观念与文化产品/实践之间的关系”的例子。说出菜肴的名字只是描述;说出每一道为什么要吃,才是解释。</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立足于一种观念的习俗",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "一个句子里的 3 种文字", sub: "汉字表意,平假名表语法,片假名表外来语",
    body: `
      <p class="lede">每一道细节题都从读句子开始,而日语句子混用 3 种文字。</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)}(我是一名美国高中生。)图中依次点亮每种文字:</p>
      <table class="data"><tr><th>文字</th><th>作用</th><th>数量</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>这种规律是一种阅读工具。一串汉字通常是内容(名词、动词词干);它后面的平假名是语法(助词、词尾):${ja('食べます')} 是汉字 食 “吃” + ${ja('べます')}。片假名标示借词:${ja('アメリカ')}(美国)、${ja('ホームステイ')}(寄宿家庭)、${ja('パーティー')}(派对)。大声读出来,常常会发现它其实是英语。</p>
      <p>词与词之间没有空格,所以从汉字转为平假名的地方,就是眼睛找到词语分界的地方。遇到新的汉字时,语境和它周围的平假名仍然能告诉你这是哪一类词。</p>
`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "汉字、平假名、片假名",
  },
  {
    kicker: '1.3 · correspondence', title: "一封信:目的和细节", sub: "它为什么写,它告诉了你什么",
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
    fig: "这封信为之而写的那个句子",
  },
  {
    kicker: '1.4 · instructional guidance', title: "指示说明", sub: "一个社区讲解如何丢垃圾",
    body: `
      <p class="lede">指令类是一种听力题型:口头讲述的指示、规则或日程。题目要求准确掌握细节。</p>
      <p>一个邻里协会欢迎新居民(为 Atlas 撰写;这个小镇是假设的):</p>
      ${say(M.NOTICE, "听通知", 'announcement')}
      <p>按类别分拣生活垃圾,每类在各自的日子丢弃,是日本各地真实的做法;每个城市自行规定日期和规则。图中一周从周一排到周日(${ja(M.DAYS.join('・'))}),可燃垃圾为红色,可回收物为蓝色:</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>针对这类材料的题目问的是什么、何时、何地:早上 ${M.BY} 前放出(${ja('朝八時までに')}),放在社区会馆前约定的地点(${ja('公民館の前')}),绝不能前一天晚上放。也要听清原因:${ja('カラスがごみを散らかしてしまいますから')},乌鸦会把它弄得到处都是。用 ${ja('から')} 给出的原因是“为什么”题最爱考的目标。</p>
      <p>星期:${ja('月・火・水・木・金・土・日')}(月、火、水、木、金、土、日),每个后面加 ${ja('曜日')}。</p>
`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "一周的垃圾回收日",
  },
  {
    kicker: '1.5 · audio and chart', title: "音频与图表", sub: "一则广播报道，旁边有一项调查",
    body: `
      <p class="lede">音频与图表是一种听力题型:你先读一张图表,再听同一主题的音频,题目会问其中每一个,也问两者合起来的内容。</p>
      <p>图表(一项针对 ${M.SURVEY.n.toLocaleString('en-US')} 名高中生的假设调查):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>现在是报道,有一位播音员和一名学生(为 Atlas 撰写):</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>音频把图表中的数字变成了语言。${M.SURVEY.rows[0][2]}% 变成 ${ja(rb('約四割', 'やくよんわり'))},约 10 个里的 4 个(${ja('割')} 是 1/10);${M.SURVEY.rows[M.CHART_KEY][2]}% 变成 ${ja('十人に一人ぐらい')},约 10 个里的 1 个(图中为红色)。然后学生给出图表无法给出的原因:父母加班到很晚,以及周日晚上全家吃火锅。</p>
      <p>要掌握的图表用语:${ja('約')}(大约)、${ja('割')}(1/10)、${ja('半分')}(一半)、${ja('増える')}(增加)、${ja('減る')}(减少)、${ja('一方')}(另一方面)。</p>
`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '1.6 · particles and word order', title: "助词承担角色", sub: "动词在最后;其余的可以移动",
    body: `
      <p class="lede">英语靠语序表示谁做了什么。日语靠助词来表示,助词是每个名词后面的小小平假名词,并把动词放在句末。</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} 我母亲每天早上在厨房里做便当。</p>
      <p>图中每个名词都带着它的助词(红色)一起移动,各个语块换位置;动词(蓝色)始终不离开句末。3 种语序意思相同,因为是助词,而不是位置,说明了谁做什么:</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>默认的语序是话题、时间、地点、宾语、动词,这也是写作时最稳妥的语序。但在听的时候,不要等语序告诉你各个角色:要听 ${ja('は')}、${ja('を')}、${ja('に')}、${ja('で')}。而且句子要到动词出现才算结束:${ja('作ります')} 和 ${ja('作りません')}(不做)只在最后几个音节上不同。</p>
      <p>注意拼写:话题助词写作 ${ja('は')},但读作 <i>wa</i>;宾语助词写作 ${ja('を')},读作 <i>o</i>。</p>
`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "各个语块移动;动词始终在最后",
  },
  {
    kicker: '1.7 · wa and ga', title: "は 和 が", sub: "话题,以及新信息",
    body: `
      <p class="lede">两者都可以放在主语后面,区别在于听者已经知道什么。</p>
      <table class="data"><tr><th>问</th><th>答</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> 把主语标为新闻:是对<i>谁?</i>或<i>什么?</i>的回答。疑问词用 ${ja('が')}(${ja('だれが')}、${ja('何が')}),它们的回答也用。</li>
        <li><b>${ja('は')}</b> 标出话题,即已经摆在桌面上的东西:“至于我祖母,……”。它还会构成对比:${ja('祖母は来ませんでした')} 暗示别人来了。</li>
        <li>在喜欢、想要和能力之后,宾语用 ${ja('が')}:${ja('すしが好きです')}、${ja('日本語が分かります')}。第 10 页会用到这一点。</li>
      </ul>
      <p>写作的经验法则:用 ${ja('が')} 引入新事物,然后用 ${ja('は')} 继续谈它。${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')}(很久以前,村子里有一位老人。这位老人每天上山。)日语故事就是这样开头的,故事叙述也奖励这一点。</p>
`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "谁来了,她又怎么样",
  },
  {
    kicker: '1.8 · family vocabulary', title: "我的家人和你的家人", sub: "uchi 和 soto:同一个家庭,2 套词",
    body: `
      <p class="lede">日语对大多数亲属有 2 个词:对外人谈起自己的家人时用朴素的一个,谈起别人的家人时用礼貌的一个。</p>
      <p>图中用 2 种方式称呼同一个家庭:先作为说话人自己的家庭(蓝线之内:${ja(rb('内', 'うち'))},<i>uchi</i>),再作为别人的家庭(红色:${ja(rb('外', 'そと'))},<i>soto</i>)。</p>
      <table class="data"><tr><th></th><th>我的……</th><th>你的……</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} 我母亲是老师。${ja('田中さんのお母さんは先生ですか。')} 田中的母亲是老师吗?</li>
        <li>在家庭内部,人们用礼貌的那套词互相称呼:孩子呼唤 ${ja('お母さん！')},绝不会呼唤 ${ja('はは')}。</li>
      </ul>
      <p>这是一种体现观念的实践:说话人降低自己这一方,抬高听者那一方。同样的内外界线贯穿公司和学校,它是第 2 章中礼貌层级的根源。在电子邮件回复中,对自己的母亲用 ${ja('母')},对朋友的母亲用 ${ja('お母さん')},是评分标准给分的语体的一部分。</p>
`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "一个家庭,2 种称呼",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "说出你喜欢和认为什么", sub: "〜が好きです 和 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "听:带理由的意见")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が 标出被喜欢的东西",
  },
  {
    kicker: '1.10 · circumlocution', title: "想不起那个词的时候", sub: "用名词前面的从句来描述它",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "在那个词的位置上放一段描述",
  },
  {
    kicker: '1.11 · pronunciation', title: "音拍:莫拉", sub: "长元音和小的 っ 各占一个音拍",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "听")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "多一个音拍,换一个词",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "项目问答", sub: "四个问题，每个听两遍，每题40秒",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "问题越过空缺",
  },
  {
    kicker: "考试 · 选择题", title: "选择题怎么考", sub: "十一组，每组五题，用英语提问",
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
    fig: "一段材料，五个问题",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "日本及其邻近地区:一个由 4 个主要岛屿和许多小岛组成的群岛,从北部的北海道到南部的冲绳。", facts: () => [['people', `约 ${M.PEOPLE} 百万`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "一个句子,3 种文字:汉字表意,平假名表语法,片假名表外来词。", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "一封为 Atlas 撰写的电子邮件:书信往来。它的目的在第 2 句;其余是细节。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "目的及其细节" : p.main > 0.5 && p.back < 0.5 ? "目的" : "还没有"]]; } },
  week: { text: "一个假设的小镇一周的垃圾回收日。可燃垃圾为红色,可回收物为蓝色。", facts: () => [["放出的时间", `早上 ${M.BY}:00`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `一项针对 ${M.SURVEY.n.toLocaleString('en-US')} 名学生的调查(假设):他们与家人一起吃晚饭的频率。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "报道特别指出的那一行:约 10 名学生中有 1 名几乎从不和家人一起吃晚饭。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音频材料:一位播音员和一名学生,为 Atlas 撰写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "一个按语块拆开的句子:每个名词带着它的助词(红色),动词(蓝色)在最后。语块可以调换顺序;意思不变。", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "3 代同堂的一个家庭:祖父母在后排,然后是父母,然后是孩子们。", facts: s => [["称为", M.familyU(M.U(s, 'family')).soto > 0.5 ? "别人的家人(soto)" : "我自己的家人(uchi)"]] },
  uchi: { text: "Uchi,内部的群体:对外人谈起自己的家人时,用朴素的词(母、父),而不是礼貌的词。", facts: () => [["我的母亲", "母 (はは)"], ["你的母亲", 'お母さん']] },
  suki: { text: "用 好き 表达的意见。好き 是形容词,所以被喜欢的东西用 が,而不是 を。", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "迂回表达:句子继续下去,在应该出现那个词的地方,用一段描述(名词前面的从句)代替。", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `说话者想不起来的词（“${M.GAP.missing}”）。换成英语就丢了这一分；描述它就保住了。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["区别", m.why]] }]))),
  people: { text: "对话者（录音）和你。每个问题听两遍；你有40秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "这四个问题，事先从没见过。至少有一个会请你做文化比较。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一组题的材料:阅读部分是一篇文本(一封信、一篇文章、一张图表、一张宣传单、一篇文学文本),听力部分是一段录音。", facts: () => [["考试中的组数", `${M.EXAM.sets}`]] },
  five: { text: "每组五个问题，用英语，按材料的顺序。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
