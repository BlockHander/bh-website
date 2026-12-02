// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "听", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "语言与文化", sub: "一门语言如何承载说这门语言的人",
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it("Alto Adige")}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: "意大利语通行的地方",
  },
  {
    kicker: '2.1 · tu and Lei', title: "语域即距离", sub: "对三位听者提出同一个问题",
    body: `
      <p class="lede">语域指你对某人有多正式,在意大利语中它已经内置于动词里。图中把它画成距离。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>同一个问题,三种距离。对朋友,距离很小:${it('tu')}、${it('vieni')}。对年长的邻居,距离拉大:${it("Lei")},它使用第三人称动词(${it('viene')}),与表示<i>她</i>的形式相同。对校长,距离再次拉大,在 ${it("Lei")} 之上加了一个头衔(${it('professoressa')})。</p>
      <p>向某人写正式的内容时,${it("Lei")} 及其代词(${it("La ringrazio")}、${it("Le scrivo")})要大写:这在书面上表示尊重。</p>
      <p>阅读时,语域也是证据。把读者称作 ${it('tu')}(${it("Sei appena arrivato…?")})的文本面向年轻人或同辈;使用 ${it("Lei")}(${it("Gentile cliente, La informiamo che…")})的文本比较正式,往往来自企业或机构。关于目标读者(${it("A chi si rivolge il testo?")})的题目,常常可以由<i>你</i>的形式得出答案。</p>
      <p>从 ${it("Lei")} 转为 ${it('tu')} 本身就是一件小事:${it("Diamoci del tu!")}(我们用 tu 吧),通常由年长或职位较高的人提出。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "差距就是语域",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "“你”的四种说法", sub: "一个人或多个人,亲近或正式",
    body: `
      <p class="lede">意大利语有四种形式的<i>你</i>,你需要全部认识;其中两种承担了几乎所有的用途。</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>用法</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} 和 ${it("Loro")} 使用第三人称形式,因为它们最初是敬称(<i>阁下</i>),在语法上是阴性。</li>
        <li>对一群人,如今即使在商店或办公室,通常也用 ${it('voi')}:${it("Signori, cosa prendete?")} ${it("Loro")} 只在非常正式的服务场合保留着:${it("I signori desiderano?")}</li>
        <li>在南部一些地方,年长的人仍用 ${it('voi')} 恭敬地称呼一个人,标准意大利语用 ${it("Lei")} 取代了这种形式。你可能会在以那不勒斯为背景的电影里听到它。</li>
      </ul>
      <p>在你自己的口语和写作中,要根据情境选择 ${it('tu')} 或 ${it("Lei")},并保持与之搭配的动词和代词(${it('ti')} 配 ${it('tu')},${it("La, Le")} 配 ${it("Lei")})。在一个回答中途换用,是评分标准会注意到的错误。</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "听一听:对陌生人用 Lei")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "四种形式,一次一行",
  },
  {
    kicker: '2.3 · the intended audience', title: "写给谁看？", sub: "一篇文章和一张图表",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it("Sei appena arrivato a Napoli con l’Erasmus?")} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it("Lei")} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "点明读者的那一行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "两种观点", sub: "一则音频报道",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "听报道", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "两种看法,一根带子",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "一首诗中的语气", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">文学文本是一种阅读题型:一首诗、一个故事、一个场景。语气题问的是声音的感受如何,而证据既在词语里,也在形式里。</p>
      ${verse(M.POEM.lines)}
      <p>贾科莫·莱奥帕尔迪(1798–1837)于 1819 年在家乡马尔凯的雷卡纳蒂写下了这 15 行诗;它们是意大利学校里研读最多的诗句之一。诗人坐在一座孤零零的山丘上(${it("ermo colle")}),身后的树篱遮住了地平线(图中为蓝色)。因为看不见,他便去想象:无尽的空间、超越人间的静默、永恒。思绪在这浩瀚中沉没,${it("il naufragar m’è dolce in questo mare")}:在这片海中沉没,对他是甜美的(红色)。</p>
      <p>语气从平静的眷恋(${it("Sempre caro mi fu")}),经过一瞬间的恐惧(${it("il cor non si spaura")}:心几乎受到惊吓),到甜美的臣服。形式也在帮忙:句子越过行尾继续(${it("interminati / Spazi")}),所以读者也跟着越过每一道界限。</p>
      <p>你在诗歌中会遇到的旧形式:${it('cor')} 代替 ${it('cuore')},${it('pensier')} 代替 ${it('pensiero')},${it('vo')} 代替 ${it('vado')}。要能认出它们,但不要自己写。</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "树篱,以及它外面的大海",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "讲一个故事", sub: "场景用 imperfetto,事件用 passato prossimo",
    body: `
      <p class="lede">意大利语的故事同时使用两种过去时。${it('imperfetto')} 描绘场景;${it("passato prossimo")} 推动情节。</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "听这个故事")}
      <p>在图中的时间轴上,imperfetto 是跨度(蓝色):${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} 正在进行,看不到开始或结束。passato prossimo 是标桩(红色):${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} 在场景之中一件接一件地发生了。</p>
      <ul>
        <li><b>Imperfetto</b>:背景、描写、时间和天气(${it("era, faceva freddo")})、正在进行的事(${it('riempiva')})、过去经常发生的事。</li>
        <li><b>Passato prossimo</b>:按顺序发生的已完成事件,尤其是在 ${it('all’improvviso')} 之后。</li>
      </ul>
      <p>地区说明:在书面叙事中,以及在南部大部分地区(西西里、卡拉布里亚)的日常口语中,同样的事件用 ${it("passato remoto")} 来讲:${it("suonò il campanello, mio zio aprì la porta")}。你会在文学文本中读到它;在你自己的口语和写作中,讲述最近的事时用 passato prossimo 永远没错。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "区段与桩子",
  },
  {
    kicker: '2.7 · forming the past', title: "构成过去时", sub: "festeggiare,以及 avere 或 essere 的选择",
    body: `
      <p class="lede">这块板把一个规则动词在两种过去时中逐个人称变位。</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>Passato prossimo 由两个词构成:一个现在时的助动词和一个过去分词(${it("-are → -ato, -ere → -uto, -ire → -ito")})。难点在助动词:</p>
      <ul>
        <li>大多数动词用 ${it('avere')}:${it("ho festeggiato, abbiamo mangiato")}。</li>
        <li>表示移动或状态变化的动词以及自反动词用 ${it('essere')},此时过去分词像形容词一样与主语保持一致:${M.ESSERE.slice(0, 3).map(it).join('; ')}…… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>常见的不规则分词:${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}。</li>
      </ul>
      <p>标示每种时态的词:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>标志词有帮助,但最终由意思决定:${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "习语", sub: "含义超出字面的表达",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "五个习语，一次一个",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "一样东西，三个词", sub: "意大利和瑞士各地的意大利语",
    body: `
      <p class="lede">意大利语是一种语言,但有各地区的词汇。考试的材料来自整个意大利语世界,所以同一件东西在同一组的两份材料中可能有不同的名称。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>这些界线并不分明(罗马说 ${it('cocomero')},米兰说 ${it('anguria')},两者在各地都听得懂),但说话者用的词往往能告诉你他在哪里长大。</p>
      <p>提契诺的瑞士意大利语有自己的日常词汇,常受德语和法语影响:</p>
      <table class="data"><tr><th>提契诺</th><th>意大利</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>地区词汇不是错误:CED 要求你理解“目标语言的各种说话者”。在你自己的写作中,要用标准词汇;当你完全不知道某个词时,就描述它(迂回表达,第 1 章)。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "一次一行",
  },
  {
    kicker: '2.10 · written conventions', title: "把它写对", sub: "重音符号、撇号、小写字母",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it("città, però, più, virtù")}. A few words ending in ${it('-ché')} take the acute: ${it("perché, poiché, benché")}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it("un amico")}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it("qual è")} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it("il lunedì, a giugno, l’italiano, gli svizzeri")}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "一次一个符号",
  },
  {
    kicker: '2.11 · organization', title: "一篇组织得当的作文", sub: "段落和连接它们的词",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "五个段落，依次展开",
  },
  {
    kicker: '2.12 · integrating sources', title: "把资料织进文章", sub: "每份资料都与一个论点相连",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it("Fonte 1, 2, 3")}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it("Questo dimostra che…")}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it("Anche se la Fonte 2 afferma che…, …")}).</li>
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
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "两个庆典，逐行对照",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸浮雕样式的意大利及其邻国。意大利语通行于意大利境内和境外;其他语言与它并存。", facts: () => [["意大利受保护的少数民族语言", `${M.MINORITIES.length}`]] },
  general: { text: "意大利:意大利语是全国通用语言,与许多地区语言和方言并存。", facts: () => [["少数民族语言(1999 年第 482 号法)", M.MINORITIES.join(', ')]] },
  partial: { text: "意大利以外的意大利语:瑞士的国家语言(提契诺和格劳宾登的山谷),在伊斯特拉(斯洛文尼亚和克罗地亚)是共同官方语言。", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "意大利两个有第二官方语言的大区:南蒂罗尔是德语,奥斯塔谷地是法语。", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "说话者和听者：两者之间的距离就是语体，由听者是谁决定。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "parlare、prendere 和 essere 的现在时中“你”的各种形式。", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "一篇为 Atlas 撰写、面向抵达那不勒斯的交换生的文章:它的第一行点明了它的读者。", facts: () => [['audience', "以 tu 称呼的伊拉斯谟交换生"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "为 Atlas 写的一则音频报道中的两种观点，以及它们共有的一点（红色的带子）。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["他们意见一致", M.AGREE]] },
  poem: { text: `${M.POEM.who},${M.POEM.title}。蓝色:遮住地平线的山丘和树篱;红色:沉没在无限之中的思绪。`, facts: () => [['tone', "平静,然后敬畏,然后甜蜜地臣服"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "一个晚上放在时间轴上:贝法娜前夜。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "场景,用 imperfetto:正在发生的事,看不到开始或结束。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "事件,用 passato prossimo:已经完成,按先后顺序。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "passato prossimo 和 imperfetto 中的 festeggiare。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}：逐字翻译，“${d.lit}”。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "同一件东西,三个词:意大利的北部、中部和南部。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "匆忙打出的一个问句，一次改正一条规范。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "一篇作文的各段，每段由一个连接词引出。", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "三份资料，各与它所支持的论点相连，并注明出处。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `文化比较：${M.COMPARE.left}和${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
