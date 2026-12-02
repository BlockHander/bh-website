// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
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
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球背景", sub: "自然界、历史,以及社群如何相遇",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "日本的自然世界遗产",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "对浪费的惋惜,以及它促使人们做什么",
    body: `
      <p class="lede">全球性问题通过一个社群自己的价值观影响它。日本人谈论浪费,都围绕一个词。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>产品</b>(蓝色)是 ${ja(rb('風呂敷', 'ふろしき'))}:一块方布可以包礼物、便当盒或 2 个瓶子,然后折起来以便再次使用。<b>实践</b>是用布包裹和携带,以及它在现代的同类做法:自带购物袋、带水瓶。在两者之下(红色)的是 ${ja('もったいない')} 所表达的<b>观念</b>:浪费仍然有用的东西是可惜的。</p>
      <p>在展示中,这个词值得解释,而不只是说出它:${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')}(这个词表现出一种爱惜东西的心情。)这个句子把实践与观念联系起来,这正是文化理解一行所评分的。</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "建立在もったいない之上的重复使用",
  },
  {
    kicker: '6.2 · audio and chart', title: "音频与图表", sub: "人们为环境做了什么",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "听报道", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道所解释的那根柱子",
  },
  {
    kicker: '6.3 · point of view', title: "一段对话", sub: "2 位朋友,2 种观点",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "听对话")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "2 种观点,逐行对照",
  },
  {
    kicker: '6.4 · organizing structures', title: "一篇文章是怎样构成的", sub: "问题、原因、努力、作者的看法",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "文章的各个部分,按顺序",
  },
  {
    kicker: '6.5 · citing sources', title: "根据……", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `根据 ${c.en},${c.cen}。`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "一个来源,一个说法,一个框架",
  },
  {
    kicker: '6.6 · register', title: "三种距离", sub: "简体、礼貌体、敬语",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "3 种距离上的同一个问题",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "尊敬语和谦让语", sub: "给他们的特殊动词,和给你自己的",
    body: `
      <p class="lede">敬语有 2 半。${ja(rb('尊敬語', 'そんけいご'))}(尊敬语)用于你所尊敬的人的动作;${ja(rb('謙譲語', 'けんじょうご'))}(谦让语)用于你自己对他们做的动作。</p>
      <table class="data"><tr><th></th><th>简体</th><th>尊敬语</th><th>谦让语</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>图板每次点亮一个动词,尊敬语为红色,谦让语为蓝色。大多数没有专门形式的动词遵循 2 种句型:尊敬语 ${ja('お＋stem＋になる')}(${ja('お待ちになる')},等待),谦让语 ${ja('お＋stem＋する')}(${ja('お持ちする')},我来替您拿)。</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} 老师,您要吃点什么?(他们的动作:尊敬语)</li>
        <li>${ja('私はコーヒーをいただきます。')} 我要咖啡。(我的动作:谦让语)</li>
      </ul>
      <p>考试不会要求你说出很多敬语,但会考查阅读敬语:通知、机构来信和宣传文字都会用它,而 ${ja('いらっしゃる')} 或 ${ja('申す')} 可能藏着一个你熟悉的动词。</p>
`,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "6 个动词,3 种形式",
  },
  {
    kicker: '6.8 · raising and lowering', title: "上与下", sub: "这是谁的动作?",
    body: `
      <p class="lede">尊敬语和谦让语的选择取决于一个问题:这是谁的动作?</p>
      <p>图中老师的底座在尊敬语句子中升高,然后在谦让语句子中,你的底座下沉。无论哪种,你们之间的距离都拉大了,而这种距离就是尊敬:</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>绝不要对自己用尊敬语动词:${ja('私がいらっしゃいます')} 是一个典型的错误。</li>
        <li>对外人说话时,你自己的家人也算“你”这一边(第 1 章的 uchi/soto 界线):${ja('父が申しておりました')},家父是这么说的。</li>
        <li>在商务邮件或商店广播中,谦让语随处可见:${ja('お待ちしております')}(我们期待您的光临)、${ja('ご案内いたします')}(我们将为您引导)。</li>
      </ul>
`,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "抬高对方,或降低自己",
  },
  {
    kicker: '6.9 · comparison', title: "比较", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">比较承载着大多数关于文化和全球问题的讨论:哪个更大、更老、更好、更常见。</p>
      <p>图中按比例画出日本最高的 3 座山:</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>两样东西:${ja('富士山は北岳より高いです。')} 富士山比北岳高。(${ja('より')} = 比,放在被比较对象之后。)</li>
        <li>提问:${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')}(相差 ${M.PEAKS[1].m - M.PEAKS[2].m} m)</li>
        <li>3 样或更多:${ja('日本の山の中で、富士山が一番高いです。')} 在日本的山中,富士山最高(红色)。</li>
        <li>相同:${ja('〜と同じぐらい')}(大约和……一样);不如:${ja('〜ほど…ない')}(${ja('奥穂高岳は富士山ほど高くない')})。</li>
      </ul>
      <p>这些是文化比较(下一页)和问答中比较题的工具。</p>
`,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "更高,与最高",
  },
  {
    kicker: '6.10 · cultural comparison', title: "比较社群", sub: "日本和美国的学校",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "2 所学校,逐点相连",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "有结构的意见", sub: "立场、理由、例子、结论",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "听:完整的意见")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "4 个部分,按顺序",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "它意味着什么", sub: "日本与世界的 4 个时刻",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "4 个日期,以及它们的意义",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "比较题", sub: "4 个问题,其中 1 个是比较",
    body: `
      <p class="lede">在项目问答中,文化理解一行要求“至少在一个回答中有文化比较,或对文化观念与文化产品/实践之间关系的反思”。要为此做好准备。</p>
      <p>一组关于环境的展示的练习,每个问题听 ${M.QA.plays} 遍,有 ${M.QA.seconds} 秒回答时间(占考试的 ${M.QA.weight}%,${M.QA.points} 分):</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>第 3 题直接要求比较;第 4 题邀请你反思。一个 40 秒的比较:${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>点明 2 个社群,给出 1 个相似点或不同点,并用一种观念来解释它。</li>
        <li>保持 ${ja('です・ます')};对话者用的就是它。</li>
        <li>如果思路断了,就用这个结构重新开始:${ja('私の意見は〜です。なぜなら〜')}。</li>
      </ul>
`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "问题越过空缺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "日本,从北部的知床到南部的西表岛。", facts: () => [["自然世界遗产", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `一项针对 ${M.SURVEY.n.toLocaleString('en-US')} 名成年人的调查(假设):他们为环境做了什么。允许多选。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `报道所解释的那一行:自带购物袋,自 ${M.BAG} 年购物袋收费以来有所上升。`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音频材料:一位记者和一位购物者,为 Atlas 撰写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "Ken 和 Mai,2 位朋友:关系亲近,所以用简体说话。", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "逐行呈现的对话:Ken 的为红色,Mai 的为蓝色。", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "一篇为 Atlas 撰写的文章:一个问题、它的原因、迄今为止的努力,以及作者的看法。", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "还没有"]]; } },
  cite: { text: "引用:来源用 によると,说法用简体,然后是 そうです。", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "语体即距离:离得越远,动词越正式。", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "尊敬语动词抬高对方的动作;谦让语动词降低自己的动作。", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "这是谁的动作?他们的:尊敬语,抬高他们。你的:谦让语,降低你自己。", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "按比例画出的日本最高的 3 座山。", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "日本(左)和美国(右)的学校,逐点相连。", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "一个分为 4 个部分的意见:立场、理由、例子、结论。", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "日本与世界,从 1840 年到 2030 年。", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["用日语", e.ja]] }])),
  people: { text: "对话者（录音）和你。每个问题听两遍；你有40秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "4 个事先没见过的问题。第 3 题要求比较。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
