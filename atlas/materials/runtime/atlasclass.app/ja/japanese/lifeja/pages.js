// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the ad, the emails, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第5章", title: "現代の生活", sub: "学校、仕事、食べ物、余暇、旅行",
    body: `
      <p class="lede">Unit 5 asks how traditions shape contemporary life, and what shapes a person’s choices: school, work, food, health, media, sports, travel.</p>
      <p>The figure runs one weekday of a Japanese high-school student (a hypothetical but common pattern): ${M.BLOCKS.map(b => `${ja(rb(b.ja, b.read))} (${b.en}) ${M.hm(b.t0)}–${M.hm(b.t1)}`).join(', ')}. Club activities (${ja('部活')}, red) are where many students spend their afternoons, often six days a week.</p>
      <p>Unit 5’s interpretive objectives are the hardest in the course: synthesize meaning to draw logical conclusions, and infer implied meaning through context. Its task types: Audio Report, Conversation, Article, Article and Chart, Promotional Material. Its written tasks are the two on the exam’s writing part: the <b>Story Narration</b> and the <b>Email Response</b>. And it asks for all three cultural objectives, describing, comparing and reflecting.</p>`,
    cam: { target: [ST.day + 1, 0.6, 0], az: -48, el: 28, dist: 30 }, lit: 'b1', look: {}, scene: 'day',
    fig: "平日の一日",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "学校給食", sub: "生徒が配り、そのあと掃除もする",
    body: `
      <p class="lede">At most Japanese elementary and junior-high schools, lunch is part of the school day, and students run it.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue) is the tray: ${ja(rb('給食', 'きゅうしょく'))}, one menu for everyone, eaten in the classroom with the teacher. The <b>practice</b>: students on ${ja(rb('給食当番', 'きゅうしょくとうばん'))}, in white coats and caps, serve their classmates; everyone says ${ja('いただきます')} together; afterwards the class cleans its own room (${ja(rb('掃除', 'そうじ'))}).</p>
      <p>The <b>perspective</b> (red): school teaches how to live in a group, taking turns and taking responsibility, as well as subjects. Reflect on the significance of a practice like this: not just that students clean, but what a school that has them clean believes.</p>`,
    cam: { target: [ST.ppp, 1, -0.6], az: -20, el: 32, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ給食",
  },
  {
    kicker: '5.2 · inferring implied meaning', title: "話し手はどれくらい確かか", sub: "かもしれない, そうだ, でしょう, はずだ",
    body: `
      <p class="lede">Infer implied meaning through context. Japanese speakers rarely state things flatly; the sentence ending tells you how sure they are.</p>
      <table class="data">${M.SURE.map(w => row([ja(w.ja), w.en, ja(w.eg)])).join('')}</table>
      <p>The figure orders them from less sure to more sure (the heights show the order, not a measure). Now a conversation between two club members (written for Atlas):</p>
      ${say(M.CONVO, "会話を聞く")}
      <p>What can you infer? Yuto has had a cough since yesterday (${ja('ずっとせきが出ていて')}), so he missed practice. His friend thinks he <i>might</i> miss tomorrow’s game (${ja('無理かもしれない')}). He will play anyway, and his reason, ${ja('キャプテンだし、みんなに迷惑をかけたくないから')}, says what he values: not letting the team down. A question asking “What does Yuto’s answer suggest about him?” wants that inference, which no single line states.</p>
      <p>Also listen for the trailing ${ja('…')}: a sentence left unfinished (${ja('熱はないんだけど')}, I don’t have a fever, but…) asks the listener to fill in the rest.</p>`,
    cam: { target: [ST.sure, 1.2, 0], az: 0, el: 22, dist: 24 }, lit: 'sure', look: {}, scene: 'sure',
    fig: "「かも」から「はず」まで",
  },
  {
    kicker: '5.3 · drawing conclusions', title: "記事とグラフ", sub: "部活動を、数と言葉で",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. An Article and Chart set asks what follows from the two together.</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${passage(M.ARTICLE)}
      <p>The article puts the chart into words: ${ja('約八割')} (about eight in ten) is the two club rows together, ${M.IN}%; ${ja('半分を超えた')} is sports clubs at ${M.SURVEY.rows[0][2]}%; ${ja('五人に一人ほど')} is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. Then it adds what the chart can’t: why some students have no club (part-time jobs, cram school) and that more clubs now rest two days a week.</p>
      <p>A conclusion question might ask which statement both sources support (most students belong to a club) or what the article suggests about club life (it is changing to allow more rest). A choice that is true of the chart but contradicted by the article, or the other way round, is the usual trap.</p>`,
    cam: { target: [ST.chart - 3, 1.6, 0], az: -10, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "部活に入っていない生徒",
  },
  {
    kicker: '5.4 · giving and receiving', title: "あげた、くれた、もらった", sub: "あげる, くれる, もらう",
    body: `
      <p class="lede">日本語には、1つのやりとりに3つの動詞があり、どれを使うかは自分から見た向きで決まります。</p>
      <table class="data">${M.GIVE.map(g => row([ja(g.v), ja(g.s), g.en, g.rule])).join('')}</table>
      <p>図では、本が私(青)と友達の間を行き来し、矢印(赤)が向きを示します。${ja('あげる')}は私から離れる向き、${ja('くれる')}は私に向かう向きです。${ja('もらう')}は同じ内向きの授受を、受け取る人を主語にして表し、あげた人は${ja('に')}や${ja('から')}で示します。</p>
      <ul>
        <li>「自分のグループ」は私に含まれます:${ja('友だちが妹にケーキをくれました')}(友達が妹にケーキをくれた)。</li>
        <li>て形をつけると、恩恵を表します:${ja('母が駅まで送ってくれました')}、母が駅まで車で送ってくれました。日本語は「ありがとう」と言わずに感謝を表すのです。ストーリー・ナレーションでは、これが評価されます。</li>
      </ul>`,
    cam: { target: [ST.give, 1.4, 0.4], az: 0, el: 26, dist: 22 }, lit: 'dir', look: {}, scene: 'give',
    fig: "贈り物が向かう方向",
  },
  {
    kicker: '5.5 · the te-iru form', title: "進行中か、今も続く状態か", sub: "〜ているの2つの意味",
    body: `
      <p class="lede">て形+${ja('いる')}には2つの意味があり、どちらになるかは動詞で決まります。</p>
      <table class="data">${M.TEIRU.map(t => row([ja(t.s), t.en, t.kind])).join('')}</table>
      <p>時間軸の赤い部分が${ja('〜ている')}の表す範囲です。動作動詞(${ja('見る')}、${ja('食べる')}、${ja('勉強する')})では、今をまたいで続く動作を表します。変化の動詞(${ja('結婚する')}、${ja('住む')}、${ja('知る')}、${ja('来る')})では、変化のあとに残った状態を表します。青い杭が変化の起きた瞬間で、赤い部分はそこから今までです。</p>
      <ul>
        <li>${ja('東京に住んでいます')}:東京に住んでいます(引っ越して、今もそうです)。</li>
        <li>${ja('田中さんを知っていますか')}:田中さんを知っていますか。(${ja('知りますか')}ではありません。)</li>
        <li>習慣も表します:${ja('毎朝ジョギングをしています')}、毎朝ジョギングをしています。</li>
      </ul>`,
    cam: { target: [ST.teiru, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'span', look: {}, scene: 'teiru',
    fig: "動作と状態",
  },
  {
    kicker: '5.6 · culturally relevant expressions', title: "一日のあいさつ", sub: "決まった表現とその返事",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Some phrases go with fixed moments of the day, and a student who uses them sounds like someone who has lived there.</p>
      <table class="data"><tr><th>phrase</th><th>when</th><th>the reply</th></tr>${M.PHRASES.map(p => row([ja(p.ja), p.en, p.reply ? ja(p.reply) : '—'])).join('')}</table>
      <p>The figure lights them along a day. None translates well: ${ja('いただきます')} is literally “I humbly receive,” a thanks to everyone (and everything) that made the meal. ${ja('おつかれさまでした')} acknowledges shared effort, said to teammates after practice or colleagues after work.</p>
      <p>In a Story Narration they are the culturally relevant expressions the language-control row looks for: ${ja('「いってきます！」と言って、家を出ました。')}</p>
      ${one('ただいま。今日は部活で疲れたけど、楽しかったよ。', "聞いてみよう:帰宅")}`,
    cam: { target: [ST.phrases, 0.8, 0.4], az: 0, el: 32, dist: 26 }, lit: 'phrases', look: {}, scene: 'phrases',
    fig: "一日を通した決まり文句",
  },
  {
    kicker: '5.7 · cultural comparison', title: "学校生活を比べる", sub: "一行ずつ、その下に視点を添えて",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <table class="data"><tr><th>Japan</th><th></th><th>many US schools</th></tr>${M.COMPARE.map(c => row([ja(c.a), c.ae, c.b])).join('')}</table>
      <p>The figure ties each row across (red to blue). A comparison earns the point when it goes past the list to a reason: ${ja('日本では生徒が掃除をしますが、アメリカでは清掃員がします。日本の学校は、自分たちの場所を自分たちで大切にすることを教えているのだと思います。')}</p>
      <p>Useful frames: ${ja('〜では…が、〜では…')} (in A …, but in B …), ${ja('〜と同じように')} (just as), ${ja('〜と違って')} (unlike), ${ja('一方')} (on the other hand). Avoid judging one side better; the rubric asks for understanding, not a verdict.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: 0, el: 16, dist: 34 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "日本と米国の多くの学校を、一行ずつ",
  },
  {
    kicker: '5.8 · aizuchi', title: "声に出して聞く", sub: "会話を続けさせる短い返事",
    body: `
      <p class="lede">日本語では聞き手も話します。${ja(rb('相づち', 'あいづち'))}と呼ばれる短い返事で、聞いていることを示します。</p>
      <table class="data">${M.AIZUCHI.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>図は、これらを聞き手から話し手へ一つずつ送ります。電話で黙っていると、回線が切れたように聞こえることがあります。ほどよく入れた${ja('なるほど')}や${ja('そうですね')}は、じゃまではなく、よいマナーです。</p>
      <p>試験では、${ja('そうですね')}は考えながら答えを始めるときの自然な言い方でもあり、プロジェクトQ&Aの答えの最初の1秒を、沈黙や「えーと」よりずっとよく埋めてくれます:${ja('そうですね…。私がこのテーマを選んだのは、…')}</p>`,
    cam: { target: [ST.aizuchi, 1.6, 0], az: -6, el: 20, dist: 22 }, lit: 'aizuchi', look: {}, scene: 'aizuchi',
    fig: "聞き手の返事",
  },
  {
    kicker: '5.9 · promotional material', title: "広告", sub: "旅行:何が提供され、どんな条件か",
    body: `
      <p class="lede">Promotional Material on the reading part is an ad, a brochure or a web page; the questions ask what it offers, to whom, and under what conditions.</p>
      <p>An ad for an inn in the mountains (written for Atlas; hypothetical):</p>
      ${passage(M.AD)}
      <p>The price line (red): ${ja('平日のご宿泊は、一泊二食付きで一万二千円')}, weekdays ${M.AD_PRICE.toLocaleString('en-US')} yen a night with two meals. The condition (blue): the free shuttle needs a reservation, ${ja('要予約')}. And the last line rules out pets in the inn’s politest way, ${ja('ご遠慮ください')} (literally “please refrain”).</p>
      <p>Drawing conclusions: the price is for weekdays, so a question about a Saturday stay can’t be answered from the ad; someone with a dog should look elsewhere. Ads reward reading every condition.</p>
      <p>Note the honorific language of service: ${ja('ご覧いただけます')}, ${ja('お客様')}, ${ja('ご宿泊')}. Chapter 6 takes it apart.</p>`,
    cam: { target: [ST.promo, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'promo',
    fig: "料金と条件",
  },
  {
    kicker: '5.10 · the Story Narration', title: "ストーリー・ナレーション", sub: "4枚の絵、1つの完結した物語",
    body: `
      <p class="lede">最初の書く課題です。4枚の絵に沿って、完結した物語を書きます。試験の${M.WRITE.weight}%(${M.STORY.points}点)です。</p>
      <p>CEDの指示:「4枚の絵をすべて使い、絵の順に沿って完結した物語を語りなさい。」絵1枚につき1文のお手本で、どの文も接続の表現で始めます(図では赤):</p>
      <table class="data">${M.STORY.panels.map((p, i) => row([`${i + 1}`, p.en, ja(p.ja)])).join('')}</table>
      <p>採点の観点:${M.STORY.rows.map(([r, n]) => `${r} (${n})`).join(', ')}。それぞれで最高点に届くには:</p>
      <ul>
        <li><b>物語:</b>4枚すべての絵に加え、絵にない細部や会話を入れる:${ja('「あっ、遅刻だ！」')}。</li>
        <li><b>構成:</b>始め・中・終わりがあり、さまざまな方法でつなぐ:${ja('ある朝、それから、すると、ところが、最後に')}。</li>
        <li><b>言語コントロール:</b>全体を過去形にし、て形、${ja('〜ながら')}、${ja('〜てしまう')}(後悔)、${ja('〜てくれる')}(恩恵)を使う。</li>
      </ul>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 38 }, lit: 'connectors', look: {}, scene: 'story',
    fig: "4枚の絵、4つの接続表現",
  },
  {
    kicker: '5.11 · the Email Response', title: "メール返信", sub: "2つの質問に、ふさわしい文体で2つ答える",
    body: `
      <p class="lede">The second writing task: an email from a friend or someone in the community that asks for two things; you reply to both. It is ${M.WRITE.weight}% of the exam (${M.WRITE.points} points).</p>
      <p>An email written for Atlas. ${ja(`差出人：${M.MAIL.from}　件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>The two requests are sentences ${M.MAIL.asks.map(i => i + 1).join(' and ')}: what high-school students in your country do on weekends, and which you prefer, weekends or weekdays, and why. The reply in four parts, slid out in the figure:</p>
      <table class="data">${M.REPLY.map(r => row([ja(r.ja), r.en, ja(r.eg)])).join('')}</table>
      <p>Register is scored in the language-control row: the writer uses ${ja('です・ます')}, so you do too, all the way through. Answering only one question caps message development at 2 of 3.</p>`,
    cam: { target: [ST.email, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'reply', look: {}, scene: 'email',
    fig: "あいさつ、二つの答え、結び",
  },
  {
    kicker: "試験 · 書く部分", title: "両方で三十分", sub: "物語とメールのペース配分",
    body: `
      <p class="lede">The two writing tasks share one block of ${M.WRITE.minutes} minutes, and you type both in Japanese.</p>
      <p>The figure splits it evenly, about ${M.WRITE.story} minutes for the story (blue) and ${M.WRITE.email} for the email (red); both are worth ${M.WRITE.points} points. In each:</p>
      <ul>
        <li>Two minutes planning: for the story, a connector and a detail per picture; for the email, which sentences ask the two questions.</li>
        <li>Ten minutes writing; three minutes rereading for particles, verb endings, and the kanji-kana conversion your keyboard chose (${ja('はし')}: ${ja('橋')} or ${ja('箸')}?).</li>
      </ul>
      <p>Typing Japanese means typing the reading in roman letters and converting: <i>kyou</i> → ${ja('今日')}. If a conversion goes wrong, kana is always acceptable; a wrong kanji is a spelling error.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'em', look: {}, scene: 'write',
    fig: "物語、そしてメール",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  day: { text: "高校生のある平日(架空):学校、部活、学習塾。", facts: s => [['now', M.hm(M.dayU(M.U(s, 'day')))]] },
  ...Object.fromEntries(M.BLOCKS.map((b, i) => [`b${i}`, { text: `${b.ja} (${b.read}): ${b.en}.`, facts: () => [['from', M.hm(b.t0)], ['to', M.hm(b.t1)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  sure: { text: "話し手がどれくらい確かかを表す文末を、確かさが低いものから高いものへ。", facts: s => { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return [[w.ja, w.en]]; } },
  chart: { text: `${M.SURVEY.n.toLocaleString('en-US')}人の生徒の調査(架空):部活動への所属。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "記事の3文目が述べている行:約5人に1人はどの部活にも入っていません。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["部活に入っている", `${M.IN}%`]] },
  article: { text: "Atlas用に書いた記事:同じ調査についての5つの文。", facts: () => [['sentences', `${M.ARTICLE.length}`]] },
  pair: { text: "私(青)と友達。", facts: s => { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return [[g.v, g.en]]; } },
  book: { text: "あげるもの。", facts: () => [['verbs', "あげる · くれる · もらう"]] },
  dir: { text: "贈り物の向き:私から離れる向きはあげる、私に向かう向きはくれる(または私が主語のもらう)。", facts: s => [['rule', M.GIVE[M.turn(s, 'give', M.GIVE.length).k].rule]] },
  teiru: { text: "過去から未来への時間軸で、真ん中が今。", facts: s => [['now', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].s]] },
  span: { text: "〜ているが表すもの:今続いている動作、または今まで続く状態。", facts: s => [['kind', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].kind]] },
  event: { text: "状態のきっかけになった変化:彼は結婚し、今も結婚しています。", facts: () => [['verb', '結婚する']] },
  phrases: { text: "一日の決まった場面で使う決まり文句。", facts: s => { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return [[p.ja, p.en]]; } },
  compare: { text: "学校生活の比較:左が日本、右が米国の多くの学校。", facts: () => M.COMPARE.map(c => [c.ae, c.b]) },
  talk: { text: "話し手と聞き手。", facts: () => [['aizuchi', `よく使う${M.AIZUCHI.length}つ`]] },
  aizuchi: { text: "あいづち:聞き手の短い返事。", facts: s => { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return [[a[0], a[1]]]; } },
  ad: { text: "宿の広告(Atlas用に作成):宣伝資料。", facts: () => [["平日料金", `${M.AD_PRICE.toLocaleString('en-US')}円、2食付き`], ['shuttle', "無料、予約制"]] },
  panels: { text: "4枚の絵:遅刻、走る、電車が出る、父の車で送ってもらう。", facts: () => M.STORY.panels.map((p, i) => [`${i + 1}`, p.en]) },
  connectors: { text: "物語の各部分の最初に置く接続表現。", facts: () => M.STORY.panels.map((p, i) => [`picture ${i + 1}`, p.c]) },
  reply: { text: "4つの部分の返信:あいさつ、それぞれの質問への答え、結び。", facts: s => { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.REPLY[k].en]]; } },
  clock: { text: "書く部分:2つの課題で三十分。", facts: s => [['minute', M.writeU(M.U(s, 'write')).toFixed(1)]] },
  st: { text: "ストーリー・ナレーション:約十五分。", facts: () => [['points', `${M.STORY.points}`]] },
  em: { text: "メール返信:約十五分。", facts: () => [['points', `${M.WRITE.points}`]] },
};
