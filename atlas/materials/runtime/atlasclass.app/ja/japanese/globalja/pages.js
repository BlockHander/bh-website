// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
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
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "第6章", title: "グローバルな文脈", sub: "自然、歴史、そして共同体がどう出会うか",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "日本の自然の世界遺産",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "無駄にすることへの惜しさと、それが人にさせること",
    body: `
      <p class="lede">地球規模の問題は、共同体自身の価値観を通して届きます。日本の無駄についての話は、一つの言葉を軸に回ります。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>産物</b>（青）は ${ja(rb('風呂敷', 'ふろしき'))} です。一枚の四角い布が、贈り物、弁当、びん二本を包み、たたまれて再び使われます。<b>実践</b>は、布で包み、運ぶこと、そして現代のその親戚です。自分のバッグを持参する、水筒を持ち歩く。両方の下（赤）には、${ja('もったいない')} が名づける<b>視点</b>があります。まだ使えるものを無駄にするのは惜しいことだ、というものです。</p>
      <p>発表では、この言葉は、名前を挙げるだけでなく、説明する価値があります。${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')}（この言葉は、物を大切に扱う気持ちを示しています。）その文は実践を視点に結びつけ、文化理解の行が採点するのはそれです。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "もったいない の上に立つ再利用",
  },
  {
    kicker: '6.2 · audio and chart', title: "音声と図表", sub: "人々が環境のためにしていること",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが説明する棒",
  },
  {
    kicker: '6.3 · point of view', title: "会話", sub: "二人の友人、二つの視点",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "会話を聞く")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "二つの見方を、せりふごとに",
  },
  {
    kicker: '6.4 · organizing structures', title: "記事の組み立て", sub: "問題、原因、取り組み、書き手の見方",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "記事の各部分を順に",
  },
  {
    kicker: '6.5 · citing sources', title: "…によると", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `${c.en}によると、${c.cen}。`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "資料、主張、枠",
  },
  {
    kicker: '6.6 · register', title: "3つの距離", sub: "普通体、丁寧体、尊敬",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "同じ質問を三つの距離で",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "尊敬語と謙譲語", sub: "相手のため、そして自分のための特別な動詞",
    body: `
      <p class="lede">敬語には二つの半分があります。${ja(rb('尊敬語', 'そんけいご'))}（尊敬）は敬う人の動作のため、${ja(rb('謙譲語', 'けんじょうご'))}（謙譲）は相手に対する自分の動作のためです。</p>
      <table class="data"><tr><th></th><th>普通</th><th>尊敬</th><th>謙譲</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>ボードは動詞を一つずつ光らせ、尊敬は赤、謙譲は青です。特別な形のない動詞のほとんどは、二つの型に従います。尊敬 ${ja('お＋stem＋になる')}（${ja('お待ちになる')}、待つ）、謙譲 ${ja('お＋stem＋する')}（${ja('お持ちする')}、お持ちします）。</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} 先生は何を召し上がりますか。（その人の動作：尊敬）</li>
        <li>${ja('私はコーヒーをいただきます。')} 私はコーヒーをいただきます。（自分の動作：謙譲）</li>
      </ul>
      <p>試験は、敬語を多く作ることは求めませんが、読むことは問われます。お知らせ、団体からの手紙、宣伝の文章はそれを使い、${ja('いらっしゃる')} や ${ja('申す')} が、よく知っている動詞を隠すことがあります。</p>`,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "六つの動詞、三通りの言い方",
  },
  {
    kicker: '6.8 · raising and lowering', title: "上と下", sub: "誰の動作か",
    body: `
      <p class="lede">尊敬と謙譲の選択は、一つの問いにかかっています。誰の動作か。</p>
      <p>図では、尊敬の文で先生の台座が上がり、謙譲の文で自分の台座が沈みます。どちらでも二人の距離は広がり、その距離が敬意です：</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>自分に尊敬の動詞を使ってはいけません。${ja('私がいらっしゃいます')} は典型的な誤りです。</li>
        <li>自分の家族は、外の人に話すときは「自分」に数えます（第1章のうち・そとの線）：${ja('父が申しておりました')}、父がそう申しました。</li>
        <li>ビジネスメールや店の案内では、謙譲の形がどこにでもあります：${ja('お待ちしております')}（お越しをお待ちしております）、${ja('ご案内いたします')}（ご案内いたします）。</li>
      </ul>`,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "相手を上げるか、自分を下げるか",
  },
  {
    kicker: '6.9 · comparison', title: "比べる", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">比較は、文化やグローバルな話の大部分を担います。どちらが大きい、古い、よい、よくあるか。</p>
      <p>図は日本で最も高い三つの山を縮尺を合わせて持ち上げます：</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>二つのもの：${ja('富士山は北岳より高いです。')} 富士山は北岳より高いです。（${ja('より')} = より。比べる相手の後ろ。）</li>
        <li>たずねる：${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')}（${M.PEAKS[1].m - M.PEAKS[2].m} m の差）</li>
        <li>三つ以上：${ja('日本の山の中で、富士山が一番高いです。')} 日本の山の中で、富士山が一番高いです（赤）。</li>
        <li>同じ：${ja('〜と同じぐらい')}（…と同じくらい）。…ほどではない：${ja('〜ほど…ない')}（${ja('奥穂高岳は富士山ほど高くない')}）。</li>
      </ul>
      <p>これらは文化の比較（次のページ）と、質疑応答の比較の問いの道具です。</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "より高い、そして最も高い",
  },
  {
    kicker: '6.10 · cultural comparison', title: "共同体を比べる", sub: "日本とアメリカの学校",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "二つの学校を、点ごとに結ぶ",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "形のある意見", sub: "主張、理由、例、結論",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "聞いてみよう：意見の全体")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "四つの部分を順に",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "それが意味したこと", sub: "日本と世界の四つの瞬間",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "四つの日付と、その意味",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "比較の問い", sub: "四つの問い、そのうち一つは比較",
    body: `
      <p class="lede">プロジェクトの質疑応答では、文化理解の行は「少なくとも一つの答えで、文化の比較、または文化的な視点と文化的な産物・実践との関係についての考察」を求めます。備えておきましょう。</p>
      <p>環境についての発表に対する練習問題。各質問は${M.QA.plays}回聞こえ、答えるのに${M.QA.seconds}秒あります（試験の${M.QA.weight}%、${M.QA.points}点）：</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>問い3は比較をそのまま求め、問い4は考察を促します。40秒の比較：${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>両方の共同体を挙げ、似ている点か違う点を一つ示し、視点でそれを説明しましょう。</li>
        <li>${ja('です・ます')} を守りましょう。対話の相手がそれを使います。</li>
        <li>話の筋を見失ったら、型に戻って言い直しましょう：${ja('私の意見は〜です。なぜなら〜')}。</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "溝をまたぐ質問",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "北の知床から南の西表まで、日本。", facts: () => [["自然の世界遺産", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.n.toLocaleString('en-US')}人の成人への調査（架空）：環境のためにしていること。複数回答が可能だった。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `レポートが説明する行：マイバッグ。${M.BAG}年にレジ袋が有料になってから増えた。`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音声の資料：記者と買い物客。Atlas のために書かれたもの。", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "ケンとマイ、二人の友人：近しい間柄なので、普通体で話す。", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "会話をせりふごとに：ケンは赤、マイは青。", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "Atlas のために書かれた記事：問題、その原因、これまでの取り組み、そして書き手の見方。", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "まだなし"]]; } },
  cite: { text: "引用：によると で資料を、普通形で主張を、そして そうです。", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "距離としての言葉づかい：離れるほど、動詞は改まる。", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "尊敬の動詞は相手の動作を高め、謙譲の動詞は自分の動作を低める。", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "誰の動作か。相手の動作：尊敬、その人を高める。自分の動作：謙譲、自分を低める。", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "縮尺を合わせて描いた、日本で最も高い三つの山。", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "日本（左）とアメリカ（右）の学校を、点ごとに結んだもの。", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "四つの部分からなる意見：主張、理由、例、結論。", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "1840年から2030年の日本と世界。", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["日本語で", e.ja]] }])),
  people: { text: "対話の相手（録音）とあなた。各質問は2回聞き、40秒で答える。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四つの問いは、事前には見られない。問い3は比較を求める。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
