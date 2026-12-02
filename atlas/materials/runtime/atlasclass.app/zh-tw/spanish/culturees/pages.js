// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "聽", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第2章", title: "語言與文化", sub: "一種語言如何承載說它的人",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "vos 和 vosotros 在哪裡使用",
  },
  {
    kicker: '2.1 · tú and usted', title: "語域即距離", sub: "向三位聽者提出同一個問題",
    body: `
      <p class="lede">語體（register）指你和對方相處時有多正式，在西班牙語中它直接體現在動詞上。圖中把它畫成距離。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>同一個問題，三種距離。對朋友，距離很小：${es('tú')}、${es('vienes')}。對年長的鄰居，距離拉開：${es('usted')}，動詞用第三人稱（${es('viene')}）。對校長，距離又更遠，${es('usted')} 之上還加了頭銜（${es("señora directora")}）。</p>
      <p>語體在閱讀時也是證據。一篇文章若以 ${es('tú')}（${es("¿Vienes a estudiar…?")}）稱呼讀者，目標讀者是年輕人或同儕；若用 ${es('usted')}（${es("Estimado cliente, le informamos…")}），則比較正式，通常是商業或機構的文字。關於目標讀者（${es("¿A quién va dirigido el texto?")}）的題目，常常由<i>你</i>的形式就能回答。</p>
      <p>語體也因地而異。在哥倫比亞和哥斯大黎加的部分地區，許多家庭成員彼此用 ${es('usted')}，那是親愛的表現，而不是疏遠。規則不是「usted 很冷淡」，而是「先聽，再配合」。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "差距就是語域",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "「你」的五種說法", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">考試中這五種你都會聽到，因為資料來源來自整個西語世界。你要能全部辨認，自己使用時則要始終用同一套。</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>使用地區</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>現在式的 ${es('vos')} 變位重音落在字尾：${es('hablás')}、${es('comés')}、${es('vivís')}；<i>你是</i>則是 ${es("vos sos")}。</li>
        <li>${es("Usted")} 和 ${es('ustedes')} 用第三人稱變位，因為它們在歷史上是尊稱：${es("vuestra merced")}，意為<i>閣下</i>。</li>
        <li>${es('vosotros')} 這一列（圖中的藍色）只用於西班牙：${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>在自己說話和寫作時，任何一種變體都是正確的；但在同一個句子裡混用就不對。對朋友選 ${es('tú')}（或 ${es('vos')}），正式場合用 ${es('usted')}，並保持與你的選擇相配的動詞和代名詞（${es('te')} 配 ${es('tú')}，${es('le/lo/la')} 配 ${es('usted')}）。</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "聽聽看：阿根廷的 vos", 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "五種形式，一次一列",
  },
  {
    kicker: '2.3 · the intended audience', title: "這是寫給誰的？", sub: "一篇文章與一張圖表",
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
    fig: "點出讀者的那一行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "兩種觀點", sub: "一則音訊報導",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "聽這則報導", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "兩種看法，一條連線",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "一首詩中的語氣", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">Literary Text 是一種閱讀題型：一首詩、一個故事、一幕戲。語氣題問的是聲音裡的情感，而證據既在字詞裡，也在形式裡。</p>
      ${verse(M.POEM.lines)}
      <p>古斯塔沃·阿道夫·貝克爾（Gustavo Adolfo Bécquer，1836–1870）寫下了西班牙語中最常被引用的情詩；《韻詩集》（Rimas）在他去世後一年出版。逐行來看：深色的燕子會回來，把巢掛在你的陽台上（圖中的藍色），但那些停下來欣賞你的美和我的幸福、學會了我們名字的燕子，${es("ésas… ¡no volverán!")}（紅色）。</p>
      <p>語氣是懷舊而無奈的，而結構造成了這種語氣。每一節都許諾一次回來（${es('volverán')}），下一節又把它奪走（${es("no volverán")}）。省略號（${es('Ésas…')}）是重擊前的停頓。注意古老的拼法：貝克爾的版本把介系詞 ${es('a')} 寫成帶重音的 ${es('á')}；今天已不再加重音。</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "會回來的，與不會回來的",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "講一個故事", sub: "場景用未完成過去式，事件用簡單過去式",
    body: `
      <p class="lede">西班牙語的每個故事都同時使用兩種過去時態。未完成過去式描繪場景；簡單過去式推動情節。</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "聽這個故事")}
      <p>在圖中的時間軸上，未完成過去式是一段區間（藍色）：${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} 正在進行，看不到開始或結束。簡單過去式是一根根柱子（紅色）：${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} 發生了，在場景中一件接著一件。</p>
      <ul>
        <li><b>未完成過去式</b>：背景、描述、時間和天氣（${es("era, hacía frío")}）、正在進行的事（${es('preparaba')}）、過去的習慣。</li>
        <li><b>簡單過去式</b>：依序完成的事件，尤其是在 ${es("de repente")} 之後。</li>
      </ul>
      <p>最後一句兩者都有：${es("entró mi prima, que llegaba de Madrid")}。她走進來（一個事件）；她正從馬德里來的路上（事件的背景）。閱讀時，這種轉換告訴你動作從何時開始；寫作時，用對它能展現語言掌控一列所獎勵的多樣句型。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "區間與定點",
  },
  {
    kicker: '2.7 · the two past tenses', title: "構成過去式", sub: "celebrar 的簡單過去式與未完成過去式",
    body: `
      <p class="lede">這張表把一個規則動詞用兩種過去時態各變位一遍，一次一個人稱。</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>簡單過去式在 ${es('yo')} 和 ${es('él')} 要寫重音符號：${es("celebré, celebró")}。沒有重音的話，${es('celebro')} 就是現在式。</li>
        <li>${es('nosotros')} 的簡單過去式和現在式相同（${es('celebramos')}）；由上下文判斷。</li>
        <li>${es('-er')} 和 ${es('-ir')} 動詞的未完成過去式字尾是 ${es('-ía')}：${es("comía, vivíamos")}。未完成過去式中只有三個動詞是不規則的：${es("ser (era), ir (iba), ver (veía)")}。</li>
      </ul>
      <p>標示各時態的信號詞：</p>
      <table class="data"><tr><td>簡單過去式</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>未完成過去式</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>信號詞有幫助，但最終由意義決定：${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "慣用語", sub: "意思比字面更多的表達",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "五個慣用語，逐一看",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "一樣東西，三個說法", sub: "世界中的西班牙語",
    body: `
      <p class="lede">西班牙語是一種語言，卻有各地的詞彙。考試的資料來源來自許多國家，所以同一個東西在同一組的兩份資料中可能有不同的名稱。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>有兩點要小心。同一個詞在不同地方可能有不同意思：${es('camión')} 到處都指卡車，在墨西哥還指市區公車。而且地方詞彙不是錯誤：CED 要求你理解「目標語言的各種說話者」，而不是只有一種標準。</p>
      <p>自己寫作時，選一種變體並保持一致；遇到不知道的地方詞彙時，就用描述的方式帶過（迂迴說法，第 1 章）。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "一列一列來",
  },
  {
    kicker: '2.10 · written conventions', title: "把它寫對", sub: "問號、重音、小寫字母",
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
    fig: "一個符號一個符號來",
  },
  {
    kicker: '2.11 · organization', title: "一篇條理分明的文章", sub: "段落與連接它們的詞",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "五個段落，逐段展開",
  },
  {
    kicker: '2.12 · integrating sources', title: "把資料來源織進去", sub: "每個來源都連到一個主張",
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
    fig: "連到主張的來源",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "一次文化比較", sub: "習俗與節慶",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "兩個節慶，逐列相連",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋世界。西班牙語在大西洋兩岸說「你」的方式不同，而且在每個國家內部也不同。", facts: () => [["「你」的各種形式", `${M.YOU.length}`]] },
  general: { text: "Voseo 普遍通行：vos 是日常非正式的「你」，口語中使用，書面也常見。", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "Voseo 只在某些地區或語體使用，與 tú 並用（畫成較小的方塊：不是整個國家）。", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros：西班牙非正式的複數「你們」。拉丁美洲對任何一群人都用 ustedes。", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "說話者與聆聽者：兩者之間的距離就是語體，由聆聽者是誰決定。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "hablar、comer 和 ser 的現在式中「你」的五種形式。", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "一篇為 Atlas 寫給要到麥德林求學的學生的文章：第一行就點出它的讀者。", facts: () => [['audience', "來求學的學生，以 tú 稱呼"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "一段為 Atlas 寫的音訊報導中的兩個觀點，以及它們共有的一點（紅色連線）。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["他們意見一致", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}：前兩節。藍色：會回來的；紅色：不會回來的。`, facts: () => [['tone', "懷舊、無奈"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "一個夜晚的時間軸，從平安夜的第一刻到最後一刻。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "場景，用未完成過去式：正在進行的事，看不到開始或結束。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "事件，用簡單過去式：已完成，依序發生。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "celebrar 的簡單過去式與未完成過去式。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}：逐字翻譯為「${d.lit}」。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "同一樣東西，三個國家的說法：西班牙、墨西哥和阿根廷。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "一個匆忙打出的問句，一次修正一個規範。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "一篇文章的段落，每段以一個連接詞開頭。", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "三個來源，各自連到它所支持的主張，並加以引用。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `一次文化比較：${M.COMPARE.left}與${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
