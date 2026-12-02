// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球脈絡", sub: "自然世界、歷史，以及社群如何相遇",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "日本的自然世界遺產",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "對浪費的惋惜，以及它讓人做什麼",
    body: `
      <p class="lede">全球議題透過社群自己的價值觀影響社群。日本談論浪費時，圍繞著一個詞。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>產物</b>（藍色）是 ${ja(rb('風呂敷', 'ふろしき'))}：一塊方布能包禮物、便當盒或兩個瓶子，之後摺起來重複使用。<b>實踐</b>是用布包裝與攜帶，以及它的現代親戚：自備購物袋、帶水壺。在兩者底下（紅色）是 ${ja('もったいない')} 所指的<b>觀點</b>：浪費某樣仍然有用的東西是可惜的。</p>
      <p>在簡報中，這個詞值得解釋，而不只是說出來：${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')}（這個詞顯示一種愛惜事物的心情。）這個句子把實踐連結到觀點，而這正是文化理解那一列所評的。</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在 もったいない 上的重複使用",
  },
  {
    kicker: '6.2 · audio and chart', title: "音訊與圖表", sub: "人們為環境做了什麼",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導解釋的那根長條",
  },
  {
    kicker: '6.3 · point of view', title: "一段對話", sub: "兩位朋友，兩種觀點",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "聽這段對話")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "兩種看法，逐行對照",
  },
  {
    kicker: '6.4 · organizing structures', title: "一篇文章如何建構", sub: "問題、原因、努力、作者的看法",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "文章的各部分，依序呈現",
  },
  {
    kicker: '6.5 · citing sources', title: "根據……", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `根據 ${c.en}，${c.cen}。`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "一份資料來源、一個論點、一個框架",
  },
  {
    kicker: '6.6 · register', title: "三種距離", sub: "普通體、禮貌體、敬語",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "同一個問題，三種距離",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "尊敬語與謙讓語", sub: "給對方用的特殊動詞，也有給你自己用的",
    body: `
      <p class="lede">敬語有兩半。${ja(rb('尊敬語', 'そんけいご'))}（尊敬語）用於你所尊敬的人的動作；${ja(rb('謙譲語', 'けんじょうご'))}（謙讓語）用於你自己對他們做的動作。</p>
      <table class="data"><tr><th></th><th>普通體</th><th>尊敬語</th><th>謙讓語</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>表格一次亮起一個動詞，尊敬語為紅色，謙讓語為藍色。大多數沒有特殊形式的動詞遵循兩種模式：尊敬語 ${ja('お＋stem＋になる')}（${ja('お待ちになる')}，等待）、謙讓語 ${ja('お＋stem＋する')}（${ja('お持ちする')}，我來幫您拿）。</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} 老師，您要點什麼？（他們的動作：尊敬語）</li>
        <li>${ja('私はコーヒーをいただきます。')} 我要咖啡。（我的動作：謙讓語）</li>
      </ul>
      <p>考試不會要求你說出很多敬語，但閱讀敬語是會考的：公告、機構寄來的信和宣傳文本都會用到，而 ${ja('いらっしゃる')} 或 ${ja('申す')} 可能藏著一個熟悉的動詞。</p>
`,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "六個動詞，三種說法",
  },
  {
    kicker: '6.8 · raising and lowering', title: "上與下", sub: "這是誰的動作？",
    body: `
      <p class="lede">在尊敬語與謙讓語之間做選擇，取決於一個問題：這是誰的動作？</p>
      <p>圖中，在尊敬語的句子裡老師的台座升高，在謙讓語的句子裡你的台座下沉。無論哪種，你們之間的距離都拉大，而那段距離就是尊敬：</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>絕不要對自己用尊敬語動詞：${ja('私がいらっしゃいます')} 是典型的錯誤。</li>
        <li>對外人說話時，你自己的家人也算「你」（第 1 章的 uchi／soto 界線）：${ja('父が申しておりました')}，我父親是這麼說的。</li>
        <li>在商務電子郵件或商店公告裡，謙讓形式隨處可見：${ja('お待ちしております')}（恭候您的光臨）、${ja('ご案内いたします')}（我們會為您引導）。</li>
      </ul>
`,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "抬高對方，或降低自己",
  },
  {
    kicker: '6.9 · comparison', title: "做比較", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">比較承載了大部分文化與全球的討論：哪個更大、更老、更好、更常見。</p>
      <p>圖中按比例升起日本三座最高的山：</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>兩件事物：${ja('富士山は北岳より高いです。')} 富士山比北岳高。（${ja('より')} = 比，放在被比較的對象之後。）</li>
        <li>詢問：${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')}（高 ${M.PEAKS[1].m - M.PEAKS[2].m} 公尺）</li>
        <li>三個或更多：${ja('日本の山の中で、富士山が一番高いです。')} 在日本的山中，富士山最高（紅色）。</li>
        <li>相同：${ja('〜と同じぐらい')}（和……差不多）；不如：${ja('〜ほど…ない')}（${ja('奥穂高岳は富士山ほど高くない')}）。</li>
      </ul>
      <p>這些是文化比較（下一頁）以及問答中比較題的工具。</p>
`,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "更高，與最高",
  },
  {
    kicker: '6.10 · cultural comparison', title: "比較社群", sub: "日本與美國的學校",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "兩所學校，逐點連起來",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "有形狀的意見", sub: "立場、理由、例子、結論",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "聽：完整的意見")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "四個部分，依序排列",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "它意味著什麼", sub: "日本與世界的四個時刻",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "四個日期，以及它們的意義",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "比較題", sub: "四個問題，其中一個是比較",
    body: `
      <p class="lede">在專題問答中，文化理解那一列要求「至少在一個回答中，有文化比較，或對文化觀點與文化產物／實踐之間關係的省思」。要事先計畫。</p>
      <p>一組練習題，主題是關於環境的簡報，每個問題聽 ${M.QA.plays} 次，有 ${M.QA.seconds} 秒作答（占考試的 ${M.QA.weight}%，${M.QA.points} 分）：</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>第 3 題直接要求比較；第 4 題邀請省思。一段 40 秒的比較：${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>說出兩個社群，給出一個相似或不同之處，並用一個觀點來解釋它。</li>
        <li>保持 ${ja('です・ます')}；對話者就是這樣用的。</li>
        <li>如果你亂了頭緒，就用這個結構重新開始：${ja('私の意見は〜です。なぜなら〜')}。</li>
      </ul>
`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "跨越差距的問題",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "日本，從北方的知床到南方的西表。", facts: () => [["自然世界遺產", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `一份針對 ${M.SURVEY.n.toLocaleString('en-US')} 名成年人的調查（假設）：他們為環境做了什麼。可以選一個以上的答案。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `報導解釋的那一列：自備購物袋，自 ${M.BAG} 年購物袋開始收費後增加。`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音訊資料來源：一位記者和一位購物者，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "健與舞，兩位朋友：彼此親近，所以用普通體說話。", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "逐行呈現的對話：健的是紅色，舞的是藍色。", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "為 Atlas 撰寫的一篇文章：一個問題、它的原因、目前為止的努力，以及作者的看法。", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "目前還沒有"]]; } },
  cite: { text: "引用：資料來源加 によると，論點用普通形，再接 そうです。", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "語體即距離：距離越遠，動詞越正式。", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "尊敬語動詞抬高對方的動作；謙讓語動詞降低自己的動作。", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "這是誰的動作？他們的：尊敬語，抬高他們。你的：謙讓語，降低你自己。", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "日本三座最高的山，按比例繪製。", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "日本（左）與美國（右）的學校，逐點連起來。", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "一個分成四部分的意見：立場、理由、例子、結論。", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "日本與世界，從 1840 年到 2030 年。", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["用日語", e.ja]] }])),
  people: { text: "對話者（錄音）與你。每個問題聽兩次；你用 40 秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "這四個問題事先看不到。第 3 題要求比較。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
