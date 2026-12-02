// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "听", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "语言与文化", sub: "一门语言如何承载说这门语言的人",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "vos 和 vosotros 在哪里使用",
  },
  {
    kicker: '2.1 · tú and usted', title: "语域即距离", sub: "对三位听者提出同一个问题",
    body: `
      <p class="lede">语域指的是你对某人的正式程度，在西班牙语中它直接体现在动词上。图中用距离来表示。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>同一个问题，三种距离。对朋友，距离很小：${es('tú')}、${es('vienes')}。对年长的邻居，距离拉大：${es('usted')}，用第三人称动词（${es('viene')}）。对校长，距离再拉大：在 ${es('usted')} 之上再加一个头衔（${es("señora directora")}）。</p>
      <p>阅读时，语域也是证据。一篇文章用 ${es('tú')}（${es("¿Vienes a estudiar…?")}）称呼读者，说明它面向年轻人或同龄人；用 ${es('usted')}（${es("Estimado cliente, le informamos…")}）则是正式的，多半出自企业或机构。关于目标读者的题目（${es("¿A quién va dirigido el texto?")}）常常可以由<i>你</i>的形式作答。</p>
      <p>语域还因地而异。在哥伦比亚和哥斯达黎加的一些地区，许多家庭成员之间互相用 ${es('usted')}，那表示亲昵，而不是疏远。所以规则不是“usted 就是冷淡”，而是“先听，再照着说”。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "差距就是语域",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "“你”的五种说法", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">这五种形式你在考试中都会听到，考试材料来自整个西班牙语世界。你需要全部认得，自己则要前后一致地使用其中一套体系。</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>使用地区</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>现在时的 ${es('vos')} 形式重音落在词尾：${es('hablás')}、${es('comés')}、${es('vivís')}；<i>你是</i>则是 ${es("vos sos")}。</li>
        <li>${es("Usted")} 和 ${es('ustedes')} 用第三人称形式，因为它们在历史上是敬称：${es("vuestra merced")}，<i>阁下</i>。</li>
        <li>${es('vosotros')} 一行（图中为蓝色）只用于西班牙：${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>在自己的口语和写作中，任何一种变体都是正确的；但在同一个句子里混用就不对了。对朋友选 ${es('tú')}（或 ${es('vos')}），对正式场合选 ${es('usted')}，并保持与所选形式搭配的动词和代词（${es('te')} 配 ${es('tú')}，${es('le/lo/la')} 配 ${es('usted')}）。</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "听一听：阿根廷的 vos", 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "五种形式，逐行来看",
  },
  {
    kicker: '2.3 · the intended audience', title: "写给谁看？", sub: "一篇文章和一张图表",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="es">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${es("¿Vienes a estudiar a Medellín?")} It speaks to a student arriving from elsewhere, as ${es('tú')}, and gives advice (${es("Nuestro consejo…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost everyone (${M.CHART.rows[0][1]}%) uses ${es('usted')} with strangers, but ${M.CHART.rows[3][1]}% also use it with their parents: the article’s ${es('usted')} of affection, measured.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "点明读者的那一行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "两种观点", sub: "一则音频报道",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "听报道", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "两种看法,一根带子",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "一首诗中的语气", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">文学文本是一类阅读任务：一首诗、一个故事、一个场景。语气题问的是叙述者的感受，而证据既在词语里，也在形式里。</p>
      ${verse(M.POEM.lines)}
      <p>古斯塔沃·阿道夫·贝克尔（Gustavo Adolfo Bécquer，1836–1870）写下了西班牙语中最常被引用的爱情诗；《抒情诗集》（Rimas）在他去世后的第二年出版。逐行来看：黑色的燕子会回来，在你的阳台上筑巢（图中为蓝色），但那些曾停下来看你的美貌和我的幸福、曾学会我们名字的燕子，${es("ésas… ¡no volverán!")}（红色）。</p>
      <p>语气是怀旧而无奈的，结构造就了这种语气。每一节都许诺一次归来（${es('volverán')}），下一节又把它收回（${es("no volverán")}）。省略号（${es('Ésas…')}）是重击之前的停顿。注意旧式拼写：贝克尔的版本把介词 ${es('a')} 写成带重音的 ${es('á')}；今天已不再带重音。</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "什么会回来，什么不会回来",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "讲一个故事", sub: "场景用未完成过去时，事件用简单过去时",
    body: `
      <p class="lede">西班牙语里的每个故事都同时用到两种过去时。未完成过去时描绘场景；简单过去时推动情节。</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "听这个故事")}
      <p>在图中的时间线上，未完成过去时是一段段区间（蓝色）：${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} 正在进行，看不到开始或结束。简单过去时是一根根标桩（红色）：${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} 发生了，一件接着一件，就在这个场景里。</p>
      <ul>
        <li><b>未完成过去时</b>：背景、描写、时间和天气（${es("era, hacía frío")}）、正在进行的事（${es('preparaba')}），以及过去经常发生的事。</li>
        <li><b>简单过去时</b>：按顺序完成的事件，尤其是在 ${es("de repente")} 之后。</li>
      </ul>
      <p>最后一句两者都有：${es("entró mi prima, que llegaba de Madrid")}。她进来了（一个事件）；她是从马德里来的（它的背景）。阅读时，时态的转换告诉你动作何时开始；写作时，用对它能体现语言控制一项所奖励的结构多样性。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "区段与桩子",
  },
  {
    kicker: '2.7 · the two past tenses', title: "构成过去时", sub: "celebrar 的简单过去时和未完成过去时",
    body: `
      <p class="lede">这块表把一个规则动词的两种过去时按人称逐个变位。</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>简单过去时在 ${es('yo')} 和 ${es('él')} 上带书面重音符：${es("celebré, celebró")}。没有重音符的话，${es('celebro')} 就是现在时。</li>
        <li>${es('nosotros')} 的简单过去时与现在时相同（${es('celebramos')}）；由上下文来决定。</li>
        <li>${es('-er')} 和 ${es('-ir')} 动词的未完成过去时以 ${es('-ía')} 结尾：${es("comía, vivíamos")}。未完成过去时只有三个不规则动词：${es("ser (era), ir (iba), ver (veía)")}。</li>
      </ul>
      <p>标志每种时态的词：</p>
      <table class="data"><tr><td>简单过去时</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>未完成过去时</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>标志词有帮助，但最终由意思来决定：${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "习语", sub: "含义超出字面的表达",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "五个习语，一次一个",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "一样东西，三个词", sub: "世界各地的西班牙语",
    body: `
      <p class="lede">西班牙语是一种语言，但各地有各自的词汇。考试材料来自许多国家，所以同一件东西在同一组的两份材料里可能有不同的名称。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>有两点要注意。一个词在不同地方可能意思不同：${es('camión')} 在哪里都指卡车，在墨西哥还指城市公交车。而且地方性的词不是错误：CED 要求你理解“目标语言的各种说话者”，而不是只有一种标准。</p>
      <p>在自己的写作中，选一种变体并保持一致；遇到不认识的地方性词语时，就描述它（迂回表达，第 1 章）。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "一次一行",
  },
  {
    kicker: '2.10 · written conventions', title: "把它写对", sub: "问号、重音符、小写字母",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${es(M.MARKS.wrong.join(' '))} → ${es(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${es(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>¿ and ¡</b> open every question and exclamation, where it begins, even mid-sentence: ${es("Si llueve, ¿vamos al cine?")}</li>
        <li><b>Question words take an accent</b> when they ask, directly or indirectly: ${es('¿Qué?')}, ${es("No sé dónde está")}; not when they don’t: ${es("El libro que leí")}.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${es("el lunes, en mayo, el español, los mexicanos")}. Countries and cities stay capitalized: ${es("México")}.</li>
        <li><b>Accents that tell words apart</b>: ${es("tú/tu, él/el, sí/si, más/mas")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for ¿, ¡ and accents takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "一次一个符号",
  },
  {
    kicker: '2.11 · organization', title: "一篇组织得当的作文", sub: "段落和连接它们的词",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "五个段落，依次展开",
  },
  {
    kicker: '2.12 · integrating sources', title: "把资料织进文章", sub: "每份资料都与一个论点相连",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="es">${x.claim}</td><td lang="es">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${es("Esto demuestra que…")}, ${es("Por lo tanto,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${es("Aunque la Fuente 2 afirma que…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "资料与论点相连",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "文化比较", sub: "习俗和庆典",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "两个庆典，逐行对照",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋世界。西班牙语在大西洋两岸、甚至在每个国家内部，说“你”的方式都不同。", facts: () => [["“你”的形式", `${M.YOU.length}`]] },
  general: { text: "voseo 通行：vos 是日常的非正式“你”，口语中用，书面语中也常用。", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "voseo 只在某些地区或语域使用，与 tú 并用（画成较小的方块：不是整个国家）。", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros：西班牙的非正式复数“你们”。拉丁美洲对所有群体都用 ustedes。", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "说话者和听者：两者之间的距离就是语体，由听者是谁决定。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "hablar、comer 和 ser 的现在时中“你”的五种形式。", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "一篇为 Atlas 撰写的文章，写给来到麦德林的学生：它的第一句点出了读者是谁。", facts: () => [['audience', "来学习的学生，用 tú 称呼"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "为 Atlas 写的一则音频报道中的两种观点，以及它们共有的一点（红色的带子）。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["他们意见一致", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}：前两节。蓝色：会回来的；红色：不会回来的。`, facts: () => [['tone', "怀旧、无奈"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "一个夜晚的时间线，从平安夜的第一刻到最后一刻。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "场景，用未完成过去时：正在发生的事，看不到开始或结束。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "事件，用简单过去时：已完成，按顺序。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "celebrar 的简单过去时和未完成过去时。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}：逐字翻译，“${d.lit}”。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "同一样东西，三个国家的说法：西班牙、墨西哥和阿根廷。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "匆忙打出的一个问句，一次改正一条规范。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "一篇作文的各段，每段由一个连接词引出。", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "三份资料，各与它所支持的论点相连，并注明出处。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `文化比较：${M.COMPARE.left}和${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
