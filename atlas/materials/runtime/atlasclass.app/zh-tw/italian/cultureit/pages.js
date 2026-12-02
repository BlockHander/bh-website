// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "聽", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第2章", title: "語言與文化", sub: "一種語言如何承載說它的人",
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
    fig: "義大利語通行之處",
  },
  {
    kicker: '2.1 · tu and Lei', title: "語域即距離", sub: "向三位聽者提出同一個問題",
    body: `
      <p class="lede">語體指的是你對某人有多正式，而在義大利語裡，它直接內建在動詞中。圖中把它畫成距離。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>同一個問題，三種距離。對朋友，距離很小：${it('tu')}、${it('vieni')}。對年長的鄰居，距離拉大：${it("Lei")}，它用第三人稱動詞（${it('viene')}），與 <i>她</i> 的形式相同。對校長，距離再度拉大，在 ${it("Lei")} 之上再加上頭銜（${it('professoressa')}）。</p>
      <p>對某人寫正式的文字時，${it("Lei")} 及其代名詞（${it("La ringrazio")}、${it("Le scrivo")}）要大寫：這在紙面上表示尊重。</p>
      <p>閱讀時，語體也是證據。一篇以 ${it('tu')}（${it("Sei appena arrivato…?")}）稱呼讀者的文本，是寫給年輕人或同輩的；用 ${it("Lei")}（${it("Gentile cliente, La informiamo che…")}）的則是正式的，通常來自企業或機構。有關目標讀者（${it("A chi si rivolge il testo?")}）的題目，常常能從 <i>你</i> 的形式找到答案。</p>
      <p>從 ${it("Lei")} 換成 ${it('tu')} 本身就是一件小事：${it("Diamoci del tu!")}（我們用 tu 吧），通常由年長或職位較高的人提出。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "差距就是語域",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "說「你」的四種方式", sub: "一人或多人，親近或正式",
    body: `
      <p class="lede">義大利語有四種 <i>你</i> 的形式，你必須全部認得；其中兩種承擔了幾乎所有工作。</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>用法</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} 和 ${it("Loro")} 採用第三人稱形式，因為它們原本是敬稱（<i>閣下</i>），而這些敬稱在文法上是陰性的。</li>
        <li>對一群人，如今即使在商店或辦公室，${it('voi')} 也是通用的形式：${it("Signori, cosa prendete?")} ${it("Loro")} 則保留在非常正式的服務場合：${it("I signori desiderano?")}</li>
        <li>在南部的一些地方，年長的說話者仍用 ${it('voi')} 恭敬地稱呼一個人，標準義大利語已用 ${it("Lei")} 取代了這個形式。你可能會在以拿坡里為背景的電影裡聽到它。</li>
      </ul>
      <p>在你自己的口說與寫作中，依情境選擇 ${it('tu')} 或 ${it("Lei")}，並保持與之搭配的動詞與代名詞（${it('ti')} 配 ${it('tu')}，${it("La, Le")} 配 ${it("Lei")}）。在一個回答中途轉換，是評分標準會注意到的錯誤。</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "聆聽：對陌生人用 Lei")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "四種形式，一次一列",
  },
  {
    kicker: '2.3 · the intended audience', title: "這是寫給誰的？", sub: "一篇文章與一張圖表",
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
    fig: "點出讀者的那一行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "兩種觀點", sub: "一則音訊報導",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "聽這則報導", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "兩種看法，一條連線",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "一首詩中的語氣", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">文學文本是一種閱讀題型：一首詩、一個故事、一幕戲。語氣題問的是聲音的感受，而證據在形式裡，和在字詞裡一樣多。</p>
      ${verse(M.POEM.lines)}
      <p>賈科莫·萊奧帕爾迪（1798–1837）於 1819 年在他的家鄉馬爾凱的雷卡納蒂寫下這十五行詩；它們是義大利學校裡研讀最多的詩句之一。詩人坐在一座孤獨的山丘上（${it("ermo colle")}），後面是一道遮住地平線的樹籬（圖中的藍色）。因為看不見，他開始想像：無盡的空間、超乎人類的寂靜、永恆。思緒在這片浩瀚中沉沒，${it("il naufragar m’è dolce in questo mare")}：在這片海裡遇難對他是甜蜜的（紅色）。</p>
      <p>語氣從平靜的喜愛（${it("Sempre caro mi fu")}），經過一個恐懼的瞬間（${it("il cor non si spaura")}：心幾乎被嚇到），走向甜蜜的臣服。形式也有幫助：句子跨過行尾繼續（${it("interminati / Spazi")}），所以讀者也隨之越過每一個界限。</p>
      <p>你會在詩中遇到的古老形式：${it('cor')} 代表 ${it('cuore')}，${it('pensier')} 代表 ${it('pensiero')}，${it('vo')} 代表 ${it('vado')}。認得它們就好，不要自己寫。</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "樹籬，以及樹籬之外的海",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "講一個故事", sub: "場景用未完成過去式，事件用近過去式",
    body: `
      <p class="lede">義大利語的故事同時使用兩種過去時態。${it('imperfetto')} 描繪場景；${it("passato prossimo")} 推動情節。</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "聽這個故事")}
      <p>在圖中的時間線上，未完成過去式是區段（藍色）：${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} 正在進行，看不到開始或結束。近過去式是立柱（紅色）：${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} 在場景之中一個接一個地發生。</p>
      <ul>
        <li><b>未完成過去式</b>：背景、描述、時間與天氣（${it("era, faceva freddo")}）、正在進行的事（${it('riempiva')}）、過去經常發生的事。</li>
        <li><b>近過去式</b>：依序完成的事件，特別是在 ${it('all’improvviso')} 之後。</li>
      </ul>
      <p>地區說明：在書面敘事中，以及南部大部分地區（西西里、卡拉布里亞）的日常口語裡，同樣的事件是用 ${it("passato remoto")} 來講的：${it("suonò il campanello, mio zio aprì la porta")}。你會在文學文本中讀到它；在你自己的口說與寫作中，講最近發生的事用近過去式永遠沒錯。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "區間與定點",
  },
  {
    kicker: '2.7 · forming the past', title: "構成過去式", sub: "festeggiare，以及 avere 或 essere 的選擇",
    body: `
      <p class="lede">這塊板子把一個規則動詞在兩種過去時態中逐人稱變化。</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>近過去式由兩個詞組成：一個現在時的助動詞，加上一個過去分詞（${it("-are → -ato, -ere → -uto, -ire → -ito")}）。難的是助動詞：</p>
      <ul>
        <li>大多數動詞用 ${it('avere')}：${it("ho festeggiato, abbiamo mangiato")}。</li>
        <li>表示移動或狀態改變的動詞，以及反身動詞，用 ${it('essere')}，此時過去分詞要像形容詞一樣與主詞一致：${M.ESSERE.slice(0, 3).map(it).join('; ')}…… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>常見的不規則過去分詞：${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}。</li>
      </ul>
      <p>標示各個時態的詞：</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>標示詞有幫助，但最後由意思決定：${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "慣用語", sub: "意思比字面更多的表達",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "五個慣用語，逐一看",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "一樣東西，三個說法", sub: "義大利與瑞士的義大利語",
    body: `
      <p class="lede">義大利語是一種語言，但各地有各自的詞彙。考試的資料來源來自整個義大利語世界，所以同一樣東西在同一組的兩份資料裡可能有不同的名稱。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>這些界線並不分明（羅馬說 ${it('cocomero')}，米蘭說 ${it('anguria')}，兩者在各地都聽得懂），但說話者用的詞，常常能告訴你他在哪裡長大。</p>
      <p>提契諾的瑞士義大利語有自己的日常用語，常受德語與法語影響：</p>
      <table class="data"><tr><th>提契諾</th><th>義大利</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>地方詞彙不是錯誤：CED 要求你理解「目標語言的各種說話者」。在你自己的寫作中，使用標準詞彙；而當你完全不認識一個詞時，就描述它（迂迴表達，第 1 章）。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "一列一列來",
  },
  {
    kicker: '2.10 · written conventions', title: "把它寫對", sub: "重音符號、撇號、小寫字母",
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
    fig: "一個符號一個符號來",
  },
  {
    kicker: '2.11 · organization', title: "一篇條理分明的文章", sub: "段落與連接它們的詞",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "五個段落，逐段展開",
  },
  {
    kicker: '2.12 · integrating sources', title: "把資料來源織進去", sub: "每個來源都連到一個主張",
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
    fig: "連到主張的來源",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "一次文化比較", sub: "習俗與節慶",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "兩個節慶，逐列相連",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "以紙雕浮雕呈現的義大利與其鄰國。義大利語在義大利各地以及國界之外通行；其他語言與它並存。", facts: () => [["義大利受保護的少數語言", `${M.MINORITIES.length}`]] },
  general: { text: "義大利：義大利語是全國通用語言，與許多地方語言和方言並存。", facts: () => [["少數語言（1999 年第 482 號法）", M.MINORITIES.join(', ')]] },
  partial: { text: "義大利以外的義大利語：瑞士的國家語言之一（提契諾與格勞賓登州的山谷），在伊斯特拉（斯洛維尼亞與克羅埃西亞）為共同官方語言。", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "義大利有兩個地區設有第二官方語言：南蒂羅爾用德語，奧斯塔谷用法語。", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "說話者與聆聽者：兩者之間的距離就是語體，由聆聽者是誰決定。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "parlare、prendere 與 essere 現在時中「你」的各種形式。", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "一篇為 Atlas 寫的文章，寫給即將抵達拿坡里的交換學生：它的第一行就點出了讀者。", facts: () => [['audience', "伊拉斯謨學生，以 tu 稱呼"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "一段為 Atlas 寫的音訊報導中的兩個觀點，以及它們共有的一點（紅色連線）。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["他們意見一致", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}。藍色：遮住地平線的山丘與樹籬；紅色：沉入無限的思緒。`, facts: () => [['tone', "先平靜，再敬畏，再甜蜜地臣服"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "時間線上的一個傍晚，貝法娜的前夕。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "場景，用未完成過去式：當時正在發生的事，看不到開始或結束。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "事件，用近過去式：已完成，依序發生。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "Festeggiare 的近過去式與未完成過去式。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}：逐字翻譯為「${d.lit}」。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "一樣東西，三個詞：義大利的北部、中部與南部。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "一個匆忙打出的問句，一次修正一個規範。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "一篇文章的段落，每段以一個連接詞開頭。", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "三個來源，各自連到它所支持的主張，並加以引用。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `一次文化比較：${M.COMPARE.left}與${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
