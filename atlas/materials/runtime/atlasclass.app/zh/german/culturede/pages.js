// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "听", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title}(写于${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "语言与文化", sub: "一门语言如何承载说这门语言的人",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "德语怎么说你好",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "语域即距离", sub: "对四位听者提出同一个问题",
    body: `
      <p class="lede">语体是你对某人有多正式,德语把它内置在代词和动词里。图中把它画成距离。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>用于</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")}所用的动词与${de('sie')}(他们)相同,并且总是大写:${de("Kommen Sie?")}它既可用于一个人,也可用于许多人。</li>
        <li>用${de('du')}是${de('duzen')};用${de("Sie")}是${de('siezen')}。这种转换是提议出来的,不是自己决定的:年长的或职位较高的人说${de("Wollen wir uns duzen?")}</li>
        <li>学生对老师说${de("Sie")},带上${de("Herr")}或${de("Frau")}和姓:${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>读文章时,语体也是证据。对读者说${de('du')}的文本是面向年轻人或同龄人的;说${de("Sie")}(${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")})的则比较正式,常常来自企业或机构。关于目标受众的题目(${de("An wen richtet sich der Text?")})常常可以由<i>你</i>的形式得到答案。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "差距就是语域",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "一样东西，三个词", sub: "德国、奥地利和瑞士的德语",
    body: `
      <p class="lede">德语不止一种标准。奥地利德语和瑞士标准德语都是正确的书面德语,有各自的词,考试材料来自这三个国家。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>图中某个词与德国的用词(蓝色)不同时,会亮成红色。在维也纳,西红柿常说${de("der Paradeiser")};在瑞士,一种软白面包叫${de("das Weggli")}。在德语区瑞士,人们日常说瑞士德语方言(${de("Schweizerdeutsch")}),书写则用标准德语,瑞士新闻里听到的也是标准德语。</p>
      <p>同一份订单,在维也纳和在苏黎世(为 Atlas 而写):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>地区性词汇不是错误:CED 要求你理解“目标语言的各种说话者”。在你自己的写作中,选定一种变体并保持一致。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "一次一行",
  },
  {
    kicker: '2.3 · the intended audience', title: "写给谁看？", sub: "一篇文章和一张图表",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de("die Lehre")}; an apprentice is ${de("ein Azubi")}, short for ${de("Auszubildende")}), addressed as ${de('du')}, and given advice (${de("Unser Tipp…")}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de("Du")} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: "点明读者的那一行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "两种观点", sub: "一则音频报道",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "听报道", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "两种看法,一根带子",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "一首诗中的语气", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">文学文本是一种阅读题型:一首诗、一个故事、一个场景。语气题问说话的声音有什么感受,而证据既在词语里,也在形式里。</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "听这首诗")}
      <p>歌德(1749–1832)于 ${M.POEM.written} 年把这八行诗写在图林根伊尔梅瑙附近基克尔哈恩山上一间木屋的墙上;它们以${de("Ein gleiches")}(<i>另一首同类的</i>)为题收入他的文集,排在他的第一首${de("Wandrers Nachtlied")}之后,也以这个名字为人所知。群峰之上一片宁静;树梢上几乎感觉不到一丝气息;小鸟在林中沉默(图中为蓝色)。然后诗转向读者:${de("Warte nur, balde / Ruhest du auch")},稍等一等,不久你也将安息(红色)。</p>
      <p>语气平静安详,底下还藏着别的东西:即将到来的安息,可能是睡眠,也可能是死亡。随着世界归于寂静,诗行越来越短,最后一个词${de('auch')}把读者也裹进了那份寂静。旧的拼写是这首诗自己的:用${de("Ueber")}代替${de("Über")},用${de('spürest')}和${de('ruhest')}代替${de('spürst')}和${de('ruhst')},用${de('balde')}代替${de('bald')}。</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "世界归于寂静,然后转折",
  },
  {
    kicker: '2.6 · the Perfekt', title: "谈论过去", sub: "句子括号",
    body: `
      <p class="lede">德语口语中日常使用的过去时是${de("Perfekt")}:一个助动词,${de('haben')}或${de('sein')},加一个过去分词。重点是它们放在哪里。</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>图中,现在时动词折叠起来;助动词取而代之,位于句子第二位,分词则去到最末尾(都是红色)。它们像括号一样把其余所有内容括起来:德语语法称之为${de("Satzklammer")},即句子括号。你补充的一切(何时、何地、与谁)都放在括号里:${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>规则动词:${de('ge-')} + 词干 + ${de('-t')}:${de("kaufen → gekauft, machen → gemacht")}。</li>
        <li>不规则动词以${de('-en')}结尾,往往伴有元音变化:${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}。</li>
        <li>以${de('-ieren')}结尾的动词或带不重读前缀的动词没有${de('ge-')}:${de("telefoniert, besucht, verstanden")}。可分前缀放在它前面:${de("aufmachen → aufgemacht")}。</li>
      </ul>
      <p>英语把整个动词放在一起(<i>we have bought</i>);德语则把句子一直敞开到最后一个词。听的时候,等着分词:它告诉你发生了什么。</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "括号合上",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben 还是 sein", sub: "用哪个助动词",
    body: `
      <p class="lede">大多数动词构成${de("Perfekt")}时用${de('haben')}。一小类动词,即从一处移动到另一处和状态变化的动词,用${de('sein')}。</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>:位置的变化(${de("Ich bin nach Graz gefahren")})或状态的变化(${de("Er ist eingeschlafen")}、${de("Das Kind ist gewachsen")}),以及${de('sein')}和${de('bleiben')}本身:${de("Wir sind zu Hause geblieben")}。</li>
        <li><b>${de('haben')}</b>:其他所有动词,包括任何带直接宾语的动词:${de("Ich habe das Auto gefahren")}(我开了车)用${de('haben')},因为车是宾语。</li>
      </ul>
      <p>在德国南部、奥地利和瑞士,少数表示位置的动词用${de('sein')}:${de("Ich bin gesessen")},而北方说${de("Ich habe gesessen")}。两者在各自地区都是标准用法。</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "Haben 和 sein,逐个人称",
  },
  {
    kicker: '2.8 · narrating the past', title: "书面和口语中的过去", sub: "书面用 Präteritum,口语用 Perfekt",
    body: `
      <p class="lede">德语还有第二种过去时,即${de("Präteritum")}(${de("kaufte, fuhr, kam")})。两者的意义没有区别,不像西班牙语的两种过去时;它们的区别在语体。</p>
      <p>图中把一个晚上讲了两遍(为 Atlas 而写)。第一遍作为书面故事,用${de("Präteritum")}(蓝色):</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>然后像对朋友讲那样,用${de("Perfekt")}(红色):</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "听:口语版本", 'de-AT')}
      <ul>
        <li><b>书面叙述</b>(小说、新闻报道、考试中的文学文本):多数用${de("Präteritum")}。</li>
        <li><b>口语</b>:多数用${de("Perfekt")},尤其在南部、奥地利和瑞士;上面的口语版本是用奥地利口音朗读的。</li>
        <li>少数动词即使在口语中也保持用${de("Präteritum")}:${de("war, hatte")}和情态动词(${de("konnte, musste, wollte")})。这就是为什么口语故事里仍然说${de('stand')}。</li>
      </ul>
      <p>对考试而言:阅读时要认得${de("Präteritum")},说话时要使用${de("Perfekt")}。在作文中,两者都对;保持用其中一种。</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "一个晚上,讲两遍",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "习语", sub: "含义超出字面的表达",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "听:使用中的一个习语")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "五个习语，一次一个",
  },
  {
    kicker: '2.10 · written conventions', title: "把它写对", sub: "名词大写、ß,以及 dass 之前的逗号",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de("das Lesen, etwas Neues")}. Adjectives of nationality don’t: ${de("die deutsche Sprache")}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de("die Straße, groß, weiß")}), ss after a short vowel (${de("dass, der Fluss, ich muss")}). Switzerland and Liechtenstein write ss everywhere: ${de("die Strasse")}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de("Ich glaube, dass…; Ich bleibe zu Hause, weil…")}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "一次一个符号",
  },
  {
    kicker: '2.11 · integrating sources', title: "把资料织进文章", sub: "每份资料都与一个论点相连",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de("laut Quelle 1, wie die Grafik zeigt")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de("Das zeigt, dass…")}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de("Zwar behauptet Quelle 2, dass…, aber…")}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de("Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen")}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "资料与论点相连",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "文化比较", sub: "习俗和庆典",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "两个圣诞节,逐行相连",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中欧。德语是德国、奥地利、瑞士、列支敦士登和卢森堡的官方语言,也是比利时和南蒂罗尔的官方语言。", facts: () => [["被点亮的地区", `${M.REGIONS.length},以及 ${M.PINS.length} 个钉标`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name}(${r.de}):对这张地图的图块来说太小,所以钉在它的首都。`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "说话者和听者：两者之间的距离就是语体，由听者是谁决定。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "一样东西,三个国家的用词:德国、奥地利和瑞士。红色:与德国不同的词。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "为 Atlas 而写的一篇文章,写给刚开始学徒生涯的年轻人:它的第一行就点明了读者。", facts: () => [['audience', "新学徒,称呼用 du"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "为 Atlas 写的一则音频报道中的两种观点，以及它们共有的一点（红色的带子）。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["他们意见一致", M.AGREE]] },
  poem: { text: `${M.POEM.who},${M.POEM.title}。蓝色:归于寂静的世界;红色:转向读者。`, facts: () => [['tone', "平静、安详,带着一丝死亡的暗示"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `带${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}的 Perfekt:助动词在第二位,分词在最后,其余都在括号里面。`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "现在时的 haben 和 sein:Perfekt 的两个助动词。", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "一个晚上排在时间线上,从到达到敲门。", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "这些事件,先用书面的 Präteritum(蓝色)讲出,再用口语的 Perfekt(红色)讲出。", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}：逐字翻译，“${d.lit}”。`, facts: () => [['means', d.means]] }])),
  sentence: { text: "一个匆忙打出的句子,每次纠正一条规范。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "三份资料，各与它所支持的论点相连，并注明出处。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `文化比较：${M.COMPARE.left}和${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
