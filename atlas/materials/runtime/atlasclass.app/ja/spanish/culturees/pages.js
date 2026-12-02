// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "聞く", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第2章", title: "言語と文化", sub: "言語は、それを話す人々をどう運ぶか",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "vos と vosotros が使われる地域",
  },
  {
    kicker: '2.1 · tú and usted', title: "距離としての言葉づかい", sub: "三人の聞き手への同じ問い",
    body: `
      <p class="lede">敬意の度合い（レジスター）とは、相手にどれだけあらたまって話すかのことで、スペイン語では動詞にそれが組み込まれています。図では、それを距離として描いています。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>同じ質問でも、距離は3通りです。友人には距離が小さく、${es('tú')}、${es('vienes')}。年上の隣人には広がり、${es('usted')} となって、三人称の動詞（${es('viene')}）を取ります。校長先生にはさらに広がり、${es('usted')} の上に敬称（${es("señora directora")}）が付きます。</p>
      <p>レジスターは、読むときの手がかりにもなります。読者に ${es('tú')}（${es("¿Vienes a estudiar…?")}）と呼びかける文章は、若者や同年代に向けたものです。${es('usted')}（${es("Estimado cliente, le informamos…")}）を使う文章はあらたまっていて、企業や機関のものであることが多いです。想定される読者（${es("¿A quién va dirigido el texto?")}）を問う問題は、<i>you</i>（あなた）の形で答えが決まることがよくあります。</p>
      <p>しかも、場所によって違います。コロンビアやコスタリカの一部では、多くの家庭で家族どうしが ${es('usted')} を使い、それは距離ではなく愛情のしるしです。決まりは「usted は冷たい」ではなく、「まず聞いて、それに合わせる」です。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "隔たりが言葉づかいである",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "「あなた」の5つの言い方", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">試験では5つすべてを耳にします。出典がスペイン語圏全体から集められているからです。すべてを見分けられるようにして、自分で使うときは一つの体系を一貫して使いましょう。</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>使用</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>現在形の ${es('vos')} の活用は、語尾にアクセントがあります：${es('hablás')}、${es('comés')}、${es('vivís')}。<i>you are</i>（あなたは〜です）は ${es("vos sos")} です。</li>
        <li>${es("Usted")} と ${es('ustedes')} は三人称の活用を取ります。もともと敬称だったからです：${es("vuestra merced")}、<i>your grace</i>（閣下）。</li>
        <li>${es('vosotros')} の行（図では青）はスペインだけのものです：${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>自分で話したり書いたりするときは、どの変種でも正しいですが、一つの文の中で混ぜるのは誤りです。友人には ${es('tú')}（または ${es('vos')}）、あらたまった相手には ${es('usted')} を選び、その選択に合う動詞と代名詞を保ちましょう（${es('te')} には ${es('tú')}、${es('le/lo/la')} には ${es('usted')}）。</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "聞いてみよう：アルゼンチンの vos", 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "5つの形を、1行ずつ",
  },
  {
    kicker: '2.3 · the intended audience', title: "だれに向けたものか", sub: "記事と図表",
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
    fig: "読み手の名を挙げる行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "二つの視点", sub: "音声の報告",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "レポートを聞く", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "二つの見方、一つの結び目",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "詩の口調", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">文学テキストは読解の課題の一つで、詩、物語、場面が出題されます。口調を問う問題は、語り手の声がどう感じているかを尋ね、その根拠は言葉と同じくらい形式にあります。</p>
      ${verse(M.POEM.lines)}
      <p>グスターボ・アドルフォ・ベッケル（1836–1870）は、スペイン語で最もよく引用される恋愛詩を書きました。『Rimas』は彼の死の翌年に出版されました。一行ずつ見ていきます。暗いツバメはまた戻ってきて、あなたのバルコニーに巣を掛けるだろう（図では青）。けれど、あなたの美しさと私の幸せを見つめて足を止めたツバメ、私たちの名を覚えたツバメは、${es("ésas… ¡no volverán!")}（赤）。</p>
      <p>口調は懐かしく、あきらめに満ちていて、それは構造が作っています。各連が帰還を約束し（${es('volverán')}）、次の連がそれを奪います（${es("no volverán")}）。省略記号（${es('Ésas…')}）は、一撃の前の間です。古い綴りにも注意しましょう。ベッケルの版では前置詞 ${es('a')} にアクセントを付けて ${es('á')} と書きました。今はアクセントがありません。</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "戻るもの、戻らないもの",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "物語を語る", sub: "場面は線過去で、出来事は点過去で",
    body: `
      <p class="lede">スペイン語の物語は、2つの過去時制を同時に使います。線過去が場面を描き、点過去が筋を進めます。</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "物語を聞く")}
      <p>図の時間軸では、線過去は区間（青）です。${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} は進行中で、始まりも終わりも見えません。点過去は杭（赤）です。${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} は場面の中で、次々に起きた出来事です。</p>
      <ul>
        <li><b>線過去</b>：背景、描写、時刻や天気（${es("era, hacía frío")}）、進行中だったこと（${es('preparaba')}）、かつて習慣だったこと。</li>
        <li><b>点過去</b>：順番に起きた完了した出来事。特に ${es("de repente")} のあとで。</li>
      </ul>
      <p>最後の一行には両方があります：${es("entró mi prima, que llegaba de Madrid")}。彼女が入ってきた（出来事）。彼女はマドリードから来る途中だった（その背景）。読むときは、この切り替えが動作の始まる場所を教えてくれます。書くときは、これを正しく使うことが、言語運用の採点項目が評価する構造の多様さを示します。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "区間と杭",
  },
  {
    kicker: '2.7 · the two past tenses', title: "過去を作る", sub: "celebrar の点過去と線過去",
    body: `
      <p class="lede">ボードでは、規則動詞を一つ取り、2つの過去時制で人称ごとに活用させます。</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>点過去では、${es('yo')} と ${es('él')} にアクセント記号が付きます：${es("celebré, celebró")}。それがなければ、${es('celebro')} は現在形です。</li>
        <li>${es('nosotros')} の点過去は現在形と同じです（${es('celebramos')}）。どちらかは文脈で決まります。</li>
        <li>${es('-er')} 動詞と ${es('-ir')} 動詞では、線過去の語尾は ${es('-ía')} です：${es("comía, vivíamos")}。線過去で不規則なのは3つの動詞だけです：${es("ser (era), ir (iba), ver (veía)")}。</li>
      </ul>
      <p>それぞれの時制の目印になる語：</p>
      <table class="data"><tr><td>点過去</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>線過去</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>目印は助けになりますが、決め手は意味です：${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "イディオム", sub: "言葉以上の意味を持つ表現",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "イディオムを1つずつ",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "1つのものに、3つの言葉", sub: "世界のスペイン語",
    body: `
      <p class="lede">スペイン語は一つの言語ですが、地域ごとに語彙があります。試験の出典は多くの国から選ばれるため、同じものが一組の中の2つの資料で違う名前になっていることもあります。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>注意が2つあります。同じ語が場所によって違う意味になることがあります。${es('camión')} はどこでもトラックですが、メキシコでは市内バスでもあります。そして地域の語は間違いではありません。CED が求めているのは、標準語を一つ知ることではなく、「目標言語のさまざまな話者」を理解することです。</p>
      <p>自分で書くときは、一つの変種を選んでそれで通しましょう。地域の語がわからないときは、言葉で説明します（迂言法、第1章）。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "1行ずつ",
  },
  {
    kicker: '2.10 · written conventions', title: "正しく書く", sub: "疑問符、アクセント、小文字",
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
    fig: "1つの記号ずつ",
  },
  {
    kicker: '2.11 · organization', title: "構成されたエッセイ", sub: "段落と、それをつなぐ言葉",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "5つの段落を配る",
  },
  {
    kicker: '2.12 · integrating sources', title: "資料を織り込む", sub: "それぞれの資料を主張に結びつける",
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
    fig: "主張に結びついた資料",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "文化の比較", sub: "習慣と祝祭",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "2つの祝祭を、行ごとに結ぶ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋の世界。スペイン語の「あなた」は大西洋の両側で言い方が違い、各国の中でも違います。", facts: () => [["「あなた」の形", `${M.YOU.length}`]] },
  general: { text: "voseo が一般的な地域：vos は話し言葉でも、書き言葉でも多くの場合、日常的でくだけた「あなた」です。", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "一部の地域や場面だけの voseo で、tú と並びます（小さなタイルで描いています：国全体ではありません）。", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros：スペインのくだけた複数の「あなたたち」。中南米では、どんな集団にも ustedes を使います。", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "話し手と聞き手。2人の距離が文体で、聞き手が誰かで決まります。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "hablar、comer、ser の現在形にある、「あなた」の5つの形。", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "メデジンに来る学生に向けて Atlas のために書かれた記事：最初の一行が読者を示しています。", facts: () => [['audience', "勉強に来る学生。tú で呼びかけられている"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas のために書いた音声レポートの2つの見方と、それらが共有する1つの点(赤い結び目)。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["2人は一致している", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}：最初の2つの連。青は戻ってくるもの、赤は戻らないもの。`, facts: () => [['tone', "懐かしさ、あきらめ"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "ある夜を時間軸にしたもの。ノチェブエナの最初の瞬間から最後まで。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "場面は線過去で：起きていたこと。始まりも終わりも見えません。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "出来事は点過去で：完了していて、順番に起きます。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "celebrar の点過去と線過去。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}: 直訳すると、「${d.lit}」。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "一つのものを、3か国の言葉で：スペイン、メキシコ、アルゼンチン。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "急いで打った疑問文を、規則を1つずつ直していく。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "エッセイの段落。それぞれが接続表現で始まります。", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "3つの資料。それぞれが、支える主張に結びつき、出典が示されています。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `文化の比較: ${M.COMPARE.left}と${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
