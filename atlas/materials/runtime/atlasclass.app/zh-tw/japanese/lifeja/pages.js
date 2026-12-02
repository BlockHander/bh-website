// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the ad, the emails, the audio scripts) is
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

export const PAGES = [
  {
    kicker: "第 5 章", title: "當代生活", sub: "學校、工作、飲食、休閒、旅遊",
    body: `
      <p class="lede">Unit 5 asks how traditions shape contemporary life, and what shapes a person’s choices: school, work, food, health, media, sports, travel.</p>
      <p>The figure runs one weekday of a Japanese high-school student (a hypothetical but common pattern): ${M.BLOCKS.map(b => `${ja(rb(b.ja, b.read))} (${b.en}) ${M.hm(b.t0)}–${M.hm(b.t1)}`).join(', ')}. Club activities (${ja('部活')}, red) are where many students spend their afternoons, often six days a week.</p>
      <p>Unit 5’s interpretive objectives are the hardest in the course: synthesize meaning to draw logical conclusions, and infer implied meaning through context. Its task types: Audio Report, Conversation, Article, Article and Chart, Promotional Material. Its written tasks are the two on the exam’s writing part: the <b>Story Narration</b> and the <b>Email Response</b>. And it asks for all three cultural objectives, describing, comparing and reflecting.</p>`,
    cam: { target: [ST.day + 1, 0.6, 0], az: -48, el: 28, dist: 30 }, lit: 'b1', look: {}, scene: 'day',
    fig: "一個平日",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "學校午餐", sub: "學生自己盛餐，之後自己打掃",
    body: `
      <p class="lede">At most Japanese elementary and junior-high schools, lunch is part of the school day, and students run it.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue) is the tray: ${ja(rb('給食', 'きゅうしょく'))}, one menu for everyone, eaten in the classroom with the teacher. The <b>practice</b>: students on ${ja(rb('給食当番', 'きゅうしょくとうばん'))}, in white coats and caps, serve their classmates; everyone says ${ja('いただきます')} together; afterwards the class cleans its own room (${ja(rb('掃除', 'そうじ'))}).</p>
      <p>The <b>perspective</b> (red): school teaches how to live in a group, taking turns and taking responsibility, as well as subjects. Reflect on the significance of a practice like this: not just that students clean, but what a school that has them clean believes.</p>`,
    cam: { target: [ST.ppp, 1, -0.6], az: -20, el: 32, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "午餐，站在一個觀點之上",
  },
  {
    kicker: '5.2 · inferring implied meaning', title: "說話的人有多確定？", sub: "かもしれない, そうだ, でしょう, はずだ",
    body: `
      <p class="lede">Infer implied meaning through context. Japanese speakers rarely state things flatly; the sentence ending tells you how sure they are.</p>
      <table class="data">${M.SURE.map(w => row([ja(w.ja), w.en, ja(w.eg)])).join('')}</table>
      <p>The figure orders them from less sure to more sure (the heights show the order, not a measure). Now a conversation between two club members (written for Atlas):</p>
      ${say(M.CONVO, "聽這段對話")}
      <p>What can you infer? Yuto has had a cough since yesterday (${ja('ずっとせきが出ていて')}), so he missed practice. His friend thinks he <i>might</i> miss tomorrow’s game (${ja('無理かもしれない')}). He will play anyway, and his reason, ${ja('キャプテンだし、みんなに迷惑をかけたくないから')}, says what he values: not letting the team down. A question asking “What does Yuto’s answer suggest about him?” wants that inference, which no single line states.</p>
      <p>Also listen for the trailing ${ja('…')}: a sentence left unfinished (${ja('熱はないんだけど')}, I don’t have a fever, but…) asks the listener to fill in the rest.</p>`,
    cam: { target: [ST.sure, 1.2, 0], az: 0, el: 22, dist: 24 }, lit: 'sure', look: {}, scene: 'sure',
    fig: "從也許到應該",
  },
  {
    kicker: '5.3 · drawing conclusions', title: "文章與圖表", sub: "學校社團，用數字也用文字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. An Article and Chart set asks what follows from the two together.</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${passage(M.ARTICLE)}
      <p>The article puts the chart into words: ${ja('約八割')} (about eight in ten) is the two club rows together, ${M.IN}%; ${ja('半分を超えた')} is sports clubs at ${M.SURVEY.rows[0][2]}%; ${ja('五人に一人ほど')} is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. Then it adds what the chart can’t: why some students have no club (part-time jobs, cram school) and that more clubs now rest two days a week.</p>
      <p>A conclusion question might ask which statement both sources support (most students belong to a club) or what the article suggests about club life (it is changing to allow more rest). A choice that is true of the chart but contradicted by the article, or the other way round, is the usual trap.</p>`,
    cam: { target: [ST.chart - 3, 1.6, 0], az: -10, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "沒有參加社團的學生",
  },
  {
    kicker: '5.4 · giving and receiving', title: "給了、給我、收到", sub: "あげる, くれる, もらう",
    body: `
      <p class="lede">日語用三個動詞表達同一種交換，用哪一個取決於相對於你的方向。</p>
      <table class="data">${M.GIVE.map(g => row([ja(g.v), ja(g.s), g.en, g.rule])).join('')}</table>
      <p>圖中，書在我（藍色）與朋友之間傳遞，箭頭（紅色）指出方向。${ja('あげる')}指向遠離我的方向；${ja('くれる')}指向我；${ja('もらう')}以接受者為主語，描述同一件朝內的贈予，給予者則用${ja('に')}或${ja('から')}標示。</p>
      <ul>
        <li>「我的群體」算作我：${ja('友だちが妹にケーキをくれました')}（我的朋友送了我妹妹一個蛋糕）。</li>
        <li>搭配て形時，它們描述受人恩惠：${ja('母が駅まで送ってくれました')}，我媽媽好心開車送我到車站。日語就是這樣不說謝謝也能表達感激，「故事敘述」題也看重這一點。</li>
      </ul>`,
    cam: { target: [ST.give, 1.4, 0.4], az: 0, el: 26, dist: 22 }, lit: 'dir', look: {}, scene: 'give',
    fig: "禮物往哪個方向走",
  },
  {
    kicker: '5.5 · the te-iru form', title: "進行中，或仍然如此", sub: "〜ている的兩種意思",
    body: `
      <p class="lede">て形加${ja('いる')}有兩種意思，由動詞決定是哪一種。</p>
      <table class="data">${M.TEIRU.map(t => row([ja(t.s), t.en, t.kind])).join('')}</table>
      <p>在時間軸上，紅色區段就是${ja('〜ている')}所描述的部分。搭配動作動詞（${ja('見る')}、${ja('食べる')}、${ja('勉強する')}）時，表示動作橫跨現在持續進行。搭配變化動詞（${ja('結婚する')}、${ja('住む')}、${ja('知る')}、${ja('来る')}）時，表示變化後留下的狀態：藍色標竿是變化發生的瞬間，紅色區段從那裡延伸到現在。</p>
      <ul>
        <li>${ja('東京に住んでいます')}：我住在東京（我搬到那裡，現在仍住在那裡）。</li>
        <li>${ja('田中さんを知っていますか')}：你認識田中嗎？（不是${ja('知りますか')}。）</li>
        <li>習慣也可以這樣說：${ja('毎朝ジョギングをしています')}，我每天早上慢跑。</li>
      </ul>`,
    cam: { target: [ST.teiru, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'span', look: {}, scene: 'teiru',
    fig: "一個動作，與一個狀態",
  },
  {
    kicker: '5.6 · culturally relevant expressions', title: "一天中的慣用語", sub: "固定表達與它們的回應",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Some phrases go with fixed moments of the day, and a student who uses them sounds like someone who has lived there.</p>
      <table class="data"><tr><th>phrase</th><th>when</th><th>the reply</th></tr>${M.PHRASES.map(p => row([ja(p.ja), p.en, p.reply ? ja(p.reply) : '—'])).join('')}</table>
      <p>The figure lights them along a day. None translates well: ${ja('いただきます')} is literally “I humbly receive,” a thanks to everyone (and everything) that made the meal. ${ja('おつかれさまでした')} acknowledges shared effort, said to teammates after practice or colleagues after work.</p>
      <p>In a Story Narration they are the culturally relevant expressions the language-control row looks for: ${ja('「いってきます！」と言って、家を出ました。')}</p>
      ${one('ただいま。今日は部活で疲れたけど、楽しかったよ。', "聽聽看：回到家")}`,
    cam: { target: [ST.phrases, 0.8, 0.4], az: 0, el: 32, dist: 26 }, lit: 'phrases', look: {}, scene: 'phrases',
    fig: "一天中的固定用語",
  },
  {
    kicker: '5.7 · cultural comparison', title: "比較學校生活", sub: "逐列對照，下方附上觀點",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <table class="data"><tr><th>Japan</th><th></th><th>many US schools</th></tr>${M.COMPARE.map(c => row([ja(c.a), c.ae, c.b])).join('')}</table>
      <p>The figure ties each row across (red to blue). A comparison earns the point when it goes past the list to a reason: ${ja('日本では生徒が掃除をしますが、アメリカでは清掃員がします。日本の学校は、自分たちの場所を自分たちで大切にすることを教えているのだと思います。')}</p>
      <p>Useful frames: ${ja('〜では…が、〜では…')} (in A …, but in B …), ${ja('〜と同じように')} (just as), ${ja('〜と違って')} (unlike), ${ja('一方')} (on the other hand). Avoid judging one side better; the rubric asks for understanding, not a verdict.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: 0, el: 16, dist: 34 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "日本與美國許多學校，逐列對照",
  },
  {
    kicker: '5.8 · aizuchi', title: "出聲地聆聽", sub: "讓對話持續下去的簡短回應",
    body: `
      <p class="lede">在日語中，聽的人也要說話：稱為${ja(rb('相づち', 'あいづち'))}的簡短回應，表示你正在跟著聽。</p>
      <table class="data">${M.AIZUCHI.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>圖中把它們一個一個從聽者送回說話者。電話中的沉默可能讓人以為斷線了；適時說一聲${ja('なるほど')}或${ja('そうですね')}是良好的禮貌，而不是打斷。</p>
      <p>考試時，${ja('そうですね')}也是一邊思考一邊開始作答的自然方式，用來填補專題問答回答最初的一秒，比沉默或「呃」好得多：${ja('そうですね…。私がこのテーマを選んだのは、…')}</p>`,
    cam: { target: [ST.aizuchi, 1.6, 0], az: -6, el: 20, dist: 22 }, lit: 'aizuchi', look: {}, scene: 'aizuchi',
    fig: "聽者的回應",
  },
  {
    kicker: '5.9 · promotional material', title: "一則廣告", sub: "旅遊：提供什麼，條件是什麼",
    body: `
      <p class="lede">Promotional Material on the reading part is an ad, a brochure or a web page; the questions ask what it offers, to whom, and under what conditions.</p>
      <p>An ad for an inn in the mountains (written for Atlas; hypothetical):</p>
      ${passage(M.AD)}
      <p>The price line (red): ${ja('平日のご宿泊は、一泊二食付きで一万二千円')}, weekdays ${M.AD_PRICE.toLocaleString('en-US')} yen a night with two meals. The condition (blue): the free shuttle needs a reservation, ${ja('要予約')}. And the last line rules out pets in the inn’s politest way, ${ja('ご遠慮ください')} (literally “please refrain”).</p>
      <p>Drawing conclusions: the price is for weekdays, so a question about a Saturday stay can’t be answered from the ad; someone with a dog should look elsewhere. Ads reward reading every condition.</p>
      <p>Note the honorific language of service: ${ja('ご覧いただけます')}, ${ja('お客様')}, ${ja('ご宿泊')}. Chapter 6 takes it apart.</p>`,
    cam: { target: [ST.promo, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'promo',
    fig: "價格與條件",
  },
  {
    kicker: '5.10 · the Story Narration', title: "故事敘述", sub: "四張圖，一個完整的故事",
    body: `
      <p class="lede">第一項寫作題：四張圖，以及依序寫出的完整故事。占考試的 ${M.WRITE.weight}%（${M.STORY.points} 分）。</p>
      <p>課程與考試說明（CED）的題目是：「用全部四張圖敘述一個依圖片順序發展的完整故事。」範例，每張圖一句，每句都以連接詞開頭（圖中紅色）：</p>
      <table class="data">${M.STORY.panels.map((p, i) => row([`${i + 1}`, p.en, ja(p.ja)])).join('')}</table>
      <p>評分標準的各列：${M.STORY.rows.map(([r, n]) => `${r} (${n})`).join(', ')}。想在每一列拿到最高分：</p>
      <ul>
        <li><b>敘事：</b>涵蓋四張圖，再加上圖片沒有畫出的細節與對話：${ja('「あっ、遅刻だ！」')}。</li>
        <li><b>組織：</b>有開頭、中間和結尾，並用多樣的方式銜接：${ja('ある朝、それから、すると、ところが、最後に')}。</li>
        <li><b>語言掌控：</b>全程使用過去時態，搭配て形、${ja('〜ながら')}、${ja('〜てしまう')}（遺憾）和${ja('〜てくれる')}（受人恩惠）。</li>
      </ul>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 38 }, lit: 'connectors', look: {}, scene: 'story',
    fig: "四張圖，四個連接詞",
  },
  {
    kicker: '5.11 · the Email Response', title: "電子郵件回覆", sub: "兩個問題，兩個回答，用對語體",
    body: `
      <p class="lede">The second writing task: an email from a friend or someone in the community that asks for two things; you reply to both. It is ${M.WRITE.weight}% of the exam (${M.WRITE.points} points).</p>
      <p>An email written for Atlas. ${ja(`差出人：${M.MAIL.from}　件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>The two requests are sentences ${M.MAIL.asks.map(i => i + 1).join(' and ')}: what high-school students in your country do on weekends, and which you prefer, weekends or weekdays, and why. The reply in four parts, slid out in the figure:</p>
      <table class="data">${M.REPLY.map(r => row([ja(r.ja), r.en, ja(r.eg)])).join('')}</table>
      <p>Register is scored in the language-control row: the writer uses ${ja('です・ます')}, so you do too, all the way through. Answering only one question caps message development at 2 of 3.</p>`,
    cam: { target: [ST.email, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'reply', look: {}, scene: 'email',
    fig: "問候、兩個回答、結尾",
  },
  {
    kicker: "考試 · 寫作部分", title: "兩項共三十分鐘", sub: "掌握故事與電子郵件的時間",
    body: `
      <p class="lede">The two writing tasks share one block of ${M.WRITE.minutes} minutes, and you type both in Japanese.</p>
      <p>The figure splits it evenly, about ${M.WRITE.story} minutes for the story (blue) and ${M.WRITE.email} for the email (red); both are worth ${M.WRITE.points} points. In each:</p>
      <ul>
        <li>Two minutes planning: for the story, a connector and a detail per picture; for the email, which sentences ask the two questions.</li>
        <li>Ten minutes writing; three minutes rereading for particles, verb endings, and the kanji-kana conversion your keyboard chose (${ja('はし')}: ${ja('橋')} or ${ja('箸')}?).</li>
      </ul>
      <p>Typing Japanese means typing the reading in roman letters and converting: <i>kyou</i> → ${ja('今日')}. If a conversion goes wrong, kana is always acceptable; a wrong kanji is a spelling error.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'em', look: {}, scene: 'write',
    fig: "先寫故事，再寫電子郵件",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  day: { text: "一名高中生的一個平日（虛構）：學校、社團、補習班。", facts: s => [['now', M.hm(M.dayU(M.U(s, 'day')))]] },
  ...Object.fromEntries(M.BLOCKS.map((b, i) => [`b${i}`, { text: `${b.ja} (${b.read}): ${b.en}.`, facts: () => [['from', M.hm(b.t0)], ['to', M.hm(b.t1)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  sure: { text: "表示說話者有多確定的語尾，由較不確定到較確定。", facts: s => { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return [[w.ja, w.en]]; } },
  chart: { text: `${M.SURVEY.n.toLocaleString('en-US')}名學生的調查（虛構）：學校社團參加情況。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "文章第三句所談的那一列：大約每五名學生就有一人沒有參加任何社團。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["有參加社團", `${M.IN}%`]] },
  article: { text: "為 Atlas 撰寫的文章：針對同一份調查的五句話。", facts: () => [['sentences', `${M.ARTICLE.length}`]] },
  pair: { text: "我（藍色）和一位朋友。", facts: s => { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return [[g.v, g.en]]; } },
  book: { text: "被給予的東西。", facts: () => [['verbs', "あげる · くれる · もらう"]] },
  dir: { text: "贈予的方向：離開我是あげる；朝向我是くれる（或以我為主語的もらう）。", facts: s => [['rule', M.GIVE[M.turn(s, 'give', M.GIVE.length).k].rule]] },
  teiru: { text: "一條由過去到未來的時間軸，現在在中間。", facts: s => [['now', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].s]] },
  span: { text: "〜ている所描述的：現在正在進行的動作，或持續到現在的狀態。", facts: s => [['kind', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].kind]] },
  event: { text: "開啟這個狀態的變化：他結了婚，至今仍是已婚。", facts: () => [['verb', '結婚する']] },
  phrases: { text: "一天中固定時刻的慣用語。", facts: s => { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return [[p.ja, p.en]]; } },
  compare: { text: "比較學校生活：左邊是日本，右邊是美國許多學校。", facts: () => M.COMPARE.map(c => [c.ae, c.b]) },
  talk: { text: "一位說話者和一位聽者。", facts: () => [['aizuchi', `${M.AIZUCHI.length}個常見的`]] },
  aizuchi: { text: "附和語：聽者的簡短回應。", facts: s => { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return [[a[0], a[1]]]; } },
  ad: { text: "為 Atlas 撰寫的旅館廣告：宣傳資料。", facts: () => [["平日價格", `${M.AD_PRICE.toLocaleString('en-US')}日圓，兩餐`], ['shuttle', "免費，需預約"]] },
  panels: { text: "四張圖：遲到、奔跑、電車開走、爸爸載她一程。", facts: () => M.STORY.panels.map((p, i) => [`${i + 1}`, p.en]) },
  connectors: { text: "開啟故事每個部分的連接詞。", facts: () => M.STORY.panels.map((p, i) => [`picture ${i + 1}`, p.c]) },
  reply: { text: "分四個部分的回信：問候、對每個問題的回答、結尾。", facts: s => { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.REPLY[k].en]]; } },
  clock: { text: "寫作部分：兩項題目共三十分鐘。", facts: s => [['minute', M.writeU(M.U(s, 'write')).toFixed(1)]] },
  st: { text: "故事敘述：約十五分鐘。", facts: () => [['points', `${M.STORY.points}`]] },
  em: { text: "電子郵件回覆：約十五分鐘。", facts: () => [['points', `${M.WRITE.points}`]] },
};
