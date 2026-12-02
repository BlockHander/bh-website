// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the audio scripts, the sample
// presentation) is written for Atlas except Bashō's haiku (public domain), set inside lang="ja" so translation leaves it
// alone, with furigana on harder kanji, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const MUSEUM_REPORT = [
  ['A', 'みどり市美術館の、春から夏にかけての来館者数です。'],
  ['A', '一番多かったのは八月で、二千六百人でした。夏休みに、子ども向けのワークショップを開いたからです。'],
  ['A', '五月も、ゴールデンウィークがあったので、二千人をこえました。'],
  ['A', '一方、六月は雨が多く、九百人しかいませんでした。'],
];

export const PAGES = [
  {
    kicker: "第 3 章", title: "艺术与创意", sub: "一个社群创造什么,以及它说什么",
    body: `
      <p class="lede">Unit 3 asks how art and creativity shape a community’s life and values, and how the arts carry a community’s history.</p>
      <p>The figure pins five places of artistic heritage, each a UNESCO World Heritage Site, in the order they were inscribed:</p>
      <table class="data">${M.SITES.map(s => row([ja(rb(s.ja, s.read)), s.name, `${s.year}`, s.what])).join('')}</table>
      <p>The unit’s learning objectives turn to how texts are built: reading data and trends, seeing how an article or a poem is organized. Its speaking skills are for presenting: cohesive devices, research, examples, pace and intonation. Its free-response tasks are the <b>Project Presentation</b> and the <b>Project Q&amp;A</b>.</p>
      <p>The essential question: ${ja('芸術と創造性は、地域社会の生活と価値観にどのような影響を与えますか。')} (How do art and creativity influence a community’s life and values?)</p>`,
    cam: { target: [ST.map - 1.6, 0, 2.2], az: 0, el: 62, dist: 46 }, lit: 's0', look: {}, scene: 'map',
    fig: "5 处艺术遗产地",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "一碗茶", sub: "茶道作为产品、实践和观念",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. The tea ceremony shows all three in one room.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${ja(rb(p.ja, p.read))}, ${p.eg}.</li>`).join('')}</ul>
      <p>In the figure the bowl (blue) passes from host to guest over the tatami, and both stand on the perspective (red). The guest turns the bowl before drinking so as not to drink from its front, and admires it afterward: the practice treats a plain, hand-made object as worth attention.</p>
      <p>The perspective explains the rest. If this gathering will never come again, each movement is done with care and each guest is the most important one. That is the move the presentation rubric’s cultural-understanding row rewards: from what people do (the set movements) to why (${ja('一期一会')}).</p>
      ${one('お茶の時間は一度しかないので、心をこめておもてなしをします。', "听:用一句话说出观念")}`,
    cam: { target: [ST.tea, 1, 0], az: -20, el: 30, dist: 32 }, lit: 'perspective', look: {}, scene: 'tea',
    fig: "立在观念上的一只茶碗",
  },
  {
    kicker: '3.2 · data points', title: "读数据", sub: "一篇文章及其图表",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: the questions ask about the chart, the article, and both.</p>
      <p>A hypothetical survey of ${M.SURVEY.n} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>The article beside it might say: ${ja('茶道をやったことがある高校生は、五人に一人もいません。')} Under one in five has tried the tea ceremony: that is the red bar, ${M.SURVEY.rows[M.SURVEY_KEY][2]}%. Matching the article’s words to the chart’s numbers is the skill:</p>
      <ul>
        <li>${ja('五人に一人')} = 20%; ${ja('〜もいません')} = not even that many.</li>
        <li>${ja('半分以上')} (more than half): origami and calligraphy.</li>
        <li>${ja('最も多い')} / ${ja('一番多い')} (the most), ${ja('最も少ない')} (the fewest): origami, flower arranging.</li>
      </ul>
      <p>Read the chart’s title first: it says who was asked and what was counted. A choice that is true of the world but not shown in the chart is wrong.</p>`,
    cam: { target: [ST.survey, 3.2, 0], az: -10, el: 18, dist: 38 }, lit: 'key', look: {}, scene: 'survey',
    fig: "文章谈到的那根柱子",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式与趋势", sub: "何时上升,何时下降,以及为什么",
    body: `
      <p class="lede">趋势题问的是随时间发生了什么变化,而原因通常由音频或文章给出。</p>
      <p>一家假设的博物馆的参观人数:</p>
      <table class="data"><tr>${M.MUSEUM.months.map(m => `<th>${ja(m)}</th>`).join('')}</tr><tr>${M.MUSEUM.n.map(v => `<td>${v.toLocaleString('en-US')}</td>`).join('')}</tr></table>
      ${say(MUSEUM_REPORT, "听报道", 'report')}
      <p>峰值(红色)在 ${M.MUSEUM.en_m[M.PEAK]},为 ${M.MUSEUM.n[M.PEAK].toLocaleString('en-US')},原因是暑期工作坊;最低点在 ${M.MUSEUM.en_m[M.LOW]},为 ${M.MUSEUM.n[M.LOW].toLocaleString('en-US')},原因是下雨。规律是 2 个高峰,各在一个假期。</p>
      <p>趋势词:${ja('増える')}(增加)、${ja('減る')}(减少)、${ja('〜をこえる')}(超过)、${ja('〜しかない')}(只有,不超过)、${ja('〜にかけて')}(从……到……)、${ja('一方')}(另一方面)。</p>
`,
    cam: { target: [ST.museum, 3.2, 0], az: -10, el: 18, dist: 36 }, lit: 'peak', look: {}, scene: 'museum',
    fig: "2 个高峰,各在一个假期",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章是怎样构成的", sub: "开头、背景、问题、回应、引语、结论",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles follow a shape, and knowing it tells you where to look.</p>
      <p>An article written for Atlas (the town and the artisan are hypothetical; the UNESCO listing is real): <b lang="ja">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(([n, ls]) => row([n, `sentence ${ls.map(i => i + 1).join(', ')}`])).join('')}</table>
      <p>The figure lights each part in turn. The turn comes at ${ja('しかし')} (however, sentence 4): before it, what washi is; after it, the problem and the answer. ${ja('そこで')} (so, in response) introduces the solution. A quotation in ${ja('「」')} gives a human voice, and the last line states the point.</p>
      <p>Questions on structure ask ‘What is the purpose of the quotation?’ or ‘How does the author develop the article?’ Name the part, not just its content.</p>`,
    cam: { target: [ST.article, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "文章的各个部分,依次展示",
  },
  {
    kicker: '3.5 · literary text', title: "一首俳句", sub: "Bashō, 古池や",
    body: `
      <p class="lede">The Literary Text task type can be a story, an essay or a poem. Japanese poetry is built on counted beats (morae, Chapter 1).</p>
      <p>${M.HAIKU.poet}, ${M.HAIKU.year}:</p>
      <p lang="ja" style="font-size:20px">${rb('古池', 'ふるいけ')}や　${rb('蛙', 'かわず')}${rb('飛', 'と')}びこむ　${rb('水', 'みず')}の${rb('音', 'おと')}</p>
      <p>${M.HAIKU.en.join(' / ')}</p>
      <p>The figure sets it as three rows of beats: ${M.HAIKU.kana.map(r => r.length).join(', ')}. Two features every haiku question can ask about:</p>
      <ul>
        <li>The <b>season word</b> (${ja('季語')}, blue): ${ja(M.HAIKU.kigo)}, the frog, places the poem in ${M.HAIKU.season}.</li>
        <li>The <b>cutting word</b> (${ja('切れ字')}, red): ${ja(M.HAIKU.kireji)} after the pond. It pauses, like a dash, and sets the still pond against the sudden sound.</li>
      </ul>
      <p>Notice what the poem leaves out: no feeling is named. The tone (calm, then a single sound, then calm again) is in the arrangement, and that is what a tone question would ask you to infer.</p>
      ${one("ふるいけや　かわずとびこむ　みずのおと", "听:俳句")}`,
    cam: { target: [ST.haiku + 1.5, 0.5, 0], az: 0, el: 50, dist: 30 }, lit: 'haiku', look: {}, scene: 'haiku',
    fig: "5、7、5",
  },
  {
    kicker: '3.6 · how a kanji is built', title: "由部件构成的汉字", sub: "2 个部件,1 个字",
    body: `
      <p class="lede">Most kanji are built from smaller parts, and the parts are clues to an unfamiliar character’s meaning or sound.</p>
      <p>In the figure two part tiles slide together and the character they make rises (red):</p>
      <table class="data">${M.KANJI.map(k => row([`${ja(k.parts.join(' + '))}`, `${k.pn.join(' + ')}`, ja(rb(k.k, k.read)), k.en])).join('')}</table>
      <ul>
        <li>The left-hand part often names the category: ${ja('亻')} people, ${ja('氵')} water (${ja("海, 泳")}), ${ja('言')} speech (${ja("話, 語")}), ${ja('木')} trees and wood (${ja("林, 机")}).</li>
        <li>The other part often hints at the sound: ${ja('青')} (sei) in ${ja('晴')} (sei, clear weather) and ${ja('静')} (sei, quiet).</li>
      </ul>
      <p>On the exam, a question may ask what a kanji means in context (the course description’s sample asks about ${ja('寮')}, dormitory). Parts plus the sentence around it usually narrow it to one choice.</p>`,
    cam: { target: [ST.kanji + 0.6, 0.4, 0], az: 0, el: 56, dist: 34 }, lit: 'k0', look: {}, scene: 'kanji',
    fig: "两个部件，一个字",
  },
  {
    kicker: '3.7 · describing a work', title: "描述的词语", sub: "い形容词和な形容词",
    body: `
      <p class="lede">Describing a work of art needs adjectives, and Japanese has two kinds that change form differently.</p>
      <table class="data"><tr><th></th>${M.ADJ_COLS.map(c => `<th>${c}</th>`).join('')}</tr>${M.ADJ.map(a => row([`${ja(a.a)} (${a.kind}) ${a.en}`, ...a.forms.map(ja)])).join('')}</table>
      <ul>
        <li><b>い-adjectives</b> change their own ending: ${ja('〜くない')} (not), ${ja('〜かった')} (was). ${ja('いい')} borrows ${ja('よ')}: ${ja("よくない, よかった")}.</li>
        <li><b>な-adjectives</b> take ${ja('な')} before a noun and ${ja('じゃない')}, ${ja('だった')} after. ${ja('きれい')} and ${ja('きらい')} end in い but are な-adjectives.</li>
      </ul>
      <p>The exam asks for examples that explain an opinion, and adjectives carry them: ${ja('この絵は色が明るくて、とても楽しい感じがします。')} The te-form of an い-adjective (${ja('明るくて')}) joins two descriptions; for a な-adjective it is ${ja('で')}: ${ja('静かで、きれいな庭')}.</p>`,
    cam: { target: [ST.adj - 0.8, 0, 0.4], az: 0, el: 58, dist: 28 }, lit: 'adjboard', look: {}, scene: 'adj',
    fig: "5 个形容词的 3 种形式",
  },
  {
    kicker: '3.8 · noun-modifying clauses', title: "从句在前", sub: "用整个句子来描述一样东西",
    body: `
      <p class="lede">English puts a describing clause after the noun (<i>the kimono that my grandmother made</i>). Japanese puts it before, with no word for <i>that</i>.</p>
      <table class="data">${M.CLAUSES.map(c => row([ja(c.clause.join('') + c.noun), c.en])).join('')}</table>
      <p>In the figure the clause (red) starts where English puts it, after the noun (blue), and moves in front of it. The verb at the end of the clause is in the plain form: ${ja('作った')}, never ${ja('作りました')}, even in a polite sentence. The clause’s subject takes ${ja('が')} (or ${ja('の')}): ${ja('祖母が作った着物')}.</p>
      <p>Clauses are cohesive devices: they fold two sentences into one. ${ja('祖母が着物を作りました。その着物は美しいです。')} becomes ${ja('祖母が作った着物は美しいです。')} The course description names relative clauses first among cohesive devices.</p>
      <p>When reading, a long clause can hide the noun: find the noun after the plain verb, then read back.</p>`,
    cam: { target: [ST.clause, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'c0', look: {}, scene: 'clause',
    fig: "从句移到名词前面",
  },
  {
    kicker: '3.9 · cohesive devices', title: "连接想法", sub: "说明你要去哪里的词语",
    body: `
      <p class="lede">连接词告诉听者下一个句子与上一句是什么关系。展示和两项写作任务都会给它们的使用打分。</p>
      <p>图中一句一句地构建一段简短的描述,每一句都由连接词(红色)连接:${ja(M.CONN.map(c => (c.c ? c.c + '、' : '') + c.s).join(''))}</p>
      <table class="data">${M.CONN.filter(c => c.c).map(c => row([ja(c.c), c.en])).join('')}${M.MORE_CONN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>2 点提醒。${ja('しかし')} 和 ${ja('でも')} 都表示<i>但是</i>;${ja('しかし')} 用于书面语和正式的讲话,${ja('でも')} 用于交谈。连接词还必须符合逻辑:${ja('だから')} 用在原因之后,绝不能用在转折之后。</p>
      <p>评分标准的组织结构一行要求“多样的衔接手段”:要用几种不同的,而不是把 ${ja('そして')} 用 5 次。</p>
`,
    cam: { target: [ST.conn, 0.6, 0], az: 0, el: 50, dist: 36 }, lit: 'conn', look: {}, scene: 'conn',
    fig: "依次连接的句子",
  },
  {
    kicker: '3.10 · research strategies', title: "研究项目", sub: "从资料来源到因素",
    body: `
      <p class="lede">The Project Presentation asks you to explain at least three factors, each supported by your research. Use research strategies to gather information and evidence.</p>
      <p>The figure ties each source (blue) to the factor it supports (red when tied), for a project on washi:</p>
      <table class="data">${M.RESEARCH.map(r => row([`${r.src} (${ja(r.ja)})`, r.factor])).join('')}</table>
      <ul>
        <li>Start from the project packet’s sources, then find one or two of your own, ideally in Japanese.</li>
        <li>Note for each source one fact and one perspective: what it shows people value.</li>
        <li>Cite as you speak: ${ja('〜によると')} (according to …), ${ja('〜の記事では')} (in … article), ${ja('グラフを見ると')} (looking at the chart).</li>
      </ul>
      <p>A factor with no source behind it is an opinion; the rubric’s task-execution row wants ‘relevant details’ for each.</p>`,
    cam: { target: [ST.research, 1.4, 0], az: 0, el: 24, dist: 36 }, lit: 'research', look: {}, scene: 'research',
    fig: "每个因素都连到一份材料",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "项目陈述", sub: `${M.PRES.prep} 分钟准备,${M.PRES.talk} 分钟发言`,
    body: `
      <p class="lede">考试第 1 题:在 ${M.PRES.prep} 分钟准备之后,围绕项目主题做 ${M.PRES.talk} 分钟的口头展示,你的个人项目参考资料放在身边。占考试的 ${M.PRES.weight}%,${M.PRES.points} 分。</p>
      <p>一个 5 部分的结构(图中依次滑出每一部分),每一部分配一个为 Atlas 撰写的示范句:</p>
      <table class="data">${M.PRES.parts.map(p => row([`${ja(p.ja)} ${p.name}`, ja(p.say)])).join('')}</table>
      <p>评分标准的各行:</p>
      <table class="data">${M.PRES.rows.map(([n, p]) => row([n, `${p} points`])).join('')}</table>
      <p>文化理解是丢分最多的地方:上面的结论把一件产品(和纸)与一种观念(${ja('物を大切にする')},珍惜事物并用心使用)联系起来。在你的 3 分钟准备时间里,把这个句子规划好。</p>
`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'pres', look: {}, scene: 'pres',
    fig: "一场讲话的 5 个部分",
  },
  {
    kicker: '3.12 · register in a presentation', title: "3 分钟,用对语体", sub: "开始和结束一场讲话的用语",
    body: `
      <p class="lede">Adopt an appropriate register for the audience. A presentation is formal: です・ます throughout, with keigo at the opening and closing.</p>
      <p>The figure runs the three minutes as a strip, filling section by section:</p>
      <table class="data">${M.CLOCK.map(c => row([`${c.from}–${c.to} 秒`, c.name, ja(c.say)])).join('')}</table>
      <ul>
        <li>${ja('〜と申します')}: humble ‘my name is’. ${ja('発表いたします')}: humble ‘I will present’.</li>
        <li>${ja('以上です')} (that is all) signals the end; ${ja('ご清聴ありがとうございました')} thanks the audience for listening.</li>
        <li>Spend most of the time on the factors: an opening and closing of about ${M.CLOCK[0].to} seconds each leaves over two minutes for content.</li>
      </ul>
      ${say([['A', M.CLOCK[0].say], ['A', M.CLOCK[3].say]], "听:一段开场白和一段结束语", 'lecture')}`,
    cam: { target: [ST.clock, 1.2, 0.4], az: 0, el: 30, dist: 40 }, lit: 'clock', look: {}, scene: 'clock',
    fig: "3 分钟,逐段",
  },
  {
    kicker: '3.13 · rate and intonation', title: "语速与语调", sub: "そうですか 如何有两种意思",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. Intonation can change what a sentence does.</p>
      <p>The figure raises the beats of ${ja('そうですか')} to its pitch: first falling, then rising on the last beat (red).</p>
      <ul>
        <li>Falling: ${M.TONE.fall}</li>
        <li>Rising: ${M.TONE.rise}</li>
      </ul>
      <p>A question ending in ${ja('か')} rises; in casual speech the rise alone makes the question (${ja('行く？')}). A statement falls at the end.</p>
      <p>Rate: the delivery row rewards speech that is ‘clear and confident, with appropriate pacing.’ Japanese gives every beat its time (Chapter 1), so rushing swallows long vowels and small ${ja('っ')}. Pause at ${ja('、')} and between sections; a steady pace with clear beats beats a fast one.</p>
      ${say([['A', 'そうですか。'], ['B', 'そうですか？']], "听:先降后升")}`,
    cam: { target: [ST.tone, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'tone', look: {}, scene: 'tone',
    fig: "最后一拍上升",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸浮雕的日本地图,标出 5 处艺术与建筑方面的世界遗产。", facts: () => [['sites', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}：${p.ja}（${p.read}）。`, facts: () => [['here', p.eg]] }])),
  survey: { text: `一项针对 ${M.SURVEY.n} 名学生的调查(假设)。允许多选,所以各柱之和超过 100%。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "文章讨论的那一行:不到 5 名学生中的 1 名尝试过茶道。", facts: () => [[M.SURVEY.rows[M.SURVEY_KEY][1], `${M.SURVEY.rows[M.SURVEY_KEY][2]}%`]] },
  museum: { text: "一家博物馆每月的参观人数(假设)。", facts: () => M.MUSEUM.n.map((v, i) => [M.MUSEUM.en_m[i], v.toLocaleString('en-US')]) },
  peak: { text: "峰值月份:暑假和儿童工作坊。", facts: () => [[M.MUSEUM.en_m[M.PEAK], M.MUSEUM.n[M.PEAK].toLocaleString('en-US')]] },
  article: { text: "一篇为 Atlas 撰写的关于和纸的文章,它的各个部分依次点亮。", facts: s => { const k = M.articleU(M.U(s, 'article')).k; return [['part', M.ARTICLE.parts[k][0]], ['sentences', M.ARTICLE.parts[k][1].map(i => i + 1).join(', ')]]; } },
  haiku: { text: `${M.HAIKU.poet}, ${M.HAIKU.year}: ${M.HAIKU.text.join(' ')}.`, facts: () => [['beats', M.HAIKU.kana.map(r => r.length).join('-')], ["季语", `${M.HAIKU.kigo} (${M.HAIKU.season})`], ["切字", M.HAIKU.kireji]] },
  ...Object.fromEntries(M.KANJI.map((k, i) => [`k${i}`, { text: `${k.parts.join(' + ')} = ${k.k}: ${k.en}.`, facts: () => [['reading', k.read]] }])),
  adjboard: { text: "5 个形容词的 3 种形式。い形容词改变自己的词尾;な形容词加 な、じゃない、だった。", facts: s => { const a = M.ADJ[M.turn(s, 'adj', M.ADJ.length).k]; return [[a.a, a.forms.join(' · ')]]; } },
  ...Object.fromEntries(M.CLAUSES.map((c, i) => [`c${i}`, { text: `${c.clause.join('')}${c.noun}: ${c.en}.`, facts: () => [['clause', c.clause.join('')], ['noun', c.noun]] }])),
  conn: { text: "由连接词连接起来的 4 个句子。", facts: () => M.CONN.filter(c => c.c).map(c => [c.c, c.en]) },
  research: { text: "每份材料都连到它所支持的因素。", facts: () => M.RESEARCH.map(r => [r.src, r.factor]) },
  pres: { text: `一场分为 5 个部分的展示:${M.PRES.talk} 分钟,${M.PRES.points} 分。`, facts: s => { const k = M.presU(M.U(s, 'pres')).k; return [['section', M.PRES.parts[k].name], ['says', M.PRES.parts[k].say]]; } },
  clock: { text: "展示的 3 分钟,逐段展示。", facts: s => { const t = M.clockU(M.U(s, 'clock')).t; return [['elapsed', `${Math.round(t)} s`]]; } },
  tone: { text: "そうですか:降调时,表示接受消息;升调时,表示发问。", facts: s => [['now', M.toneU(M.U(s, 'tone')).k ? 'rising' : 'falling']] },
};
