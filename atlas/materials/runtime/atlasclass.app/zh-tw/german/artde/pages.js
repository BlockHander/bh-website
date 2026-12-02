// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "第 3 章", title: "藝術與創意", sub: "一個社群創造什麼，又說出什麼",
    body: `
      <p class="lede">第 3 單元探討藝術如何塑造日常生活、如何反映並挑戰一個文化的觀點，以及如何記錄歷史。</p>
      <p>圖中亮起德國、奧地利和瑞士，並在其中標出五個藝術地點：</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>維也納分離派展館的門上方刻著它的座右銘：${de(M.MOTTO)}（每個時代有它的藝術，藝術有它的自由。）這是八個字寫成的一種觀點：藝術應該屬於自己的時代，沒有人該告訴它應該是什麼樣子。</p>
      <p>本單元的情境有建築、藝術遺產、美與美學、時尚與設計、文學，以及視覺與表演藝術。其中一個核心問題，以 CED 的德語寫成：${de("Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?")}</p>
      <p>這個單元重要兩次。它的閱讀技能（資料、趨勢、文本如何建構）貫穿整個選擇題部分，而課程專題也取材於此：考試當天你要做的專題簡報，就在這一章準備。</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: "五個藝術地點",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "一把椅子作為產物", sub: "包浩斯、它的工坊，以及它們為什麼重要",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de("der Formmeister")}) and a craftsman (${de("der Werkmeister")}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.", "聆聽：一句關於包浩斯的話")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立在一種觀點上的椅子",
  },
  {
    kicker: '3.2 · data points', title: "讀懂資料", sub: "一張圖表，以及談論它的報導",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de("Wie viel Prozent der Jugendlichen waren im Theater?")} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de("fast vier von fünf")} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de("mehr als jeder dritte")} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de("ausgerechnet in Wien")} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de("der Stehplatz")}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de("Jänner")} for January, ${de('heuer')} for this year, ${de("Servus")} for hello and goodbye.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式與趨勢", sub: "什麼在變，何時轉折",
    body: `
      <p class="lede">趨勢是許多資料點合起來的方向。趨勢題會問往哪個方向、何時轉向，以及變化多少。</p>
      <p>圖中是一座城市博物館六年的參觀人數，單位為千人（虛構）：</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>把它當成有轉折的故事來讀。參觀人數在 ${T.years[lo]} 年從 ${T.v[0]} 千人掉到 ${T.v[lo]} 千人（紅色），之後每年上升，${T.years[up]} 年超過 ${T.years[0]} 年的水準。</p>
      <p>趨勢的德語值得一組一起學：</p>
      <ul>
        <li>${de("steigen, zunehmen, wachsen")}（上升）；${de("sinken, abnehmen, zurückgehen")}（下降）；${de("gleich bleiben")}（維持穩定）。</li>
        <li>${de("den Höchststand / Tiefststand erreichen")}（達到高峰／觸底）；${de('übertreffen')}（超越）；${de("sich erholen")}（回升）。</li>
        <li>${de("doppelt so viele, die Hälfte, ein Drittel")}；${de("um 20 Prozent")}（20%）；${de("sieben von zehn")}。</li>
        <li>德語的小數用逗號，千位用句點：${de("1.200 Jugendliche")}、${de("41,5 Prozent")}。</li>
      </ul>
      <p>一個典型的選項：${de("Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.")} 這裡正確。它的陷阱：${de("sind ständig gesunken")}（它只下降過一次）和 ${de("sind gleich geblieben")}（它從沒有）。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: "先下降，後回升",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章如何建構", sub: "開場、背景、發展、聲音、結論",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de("Wie ist der Artikel aufgebaut?")} or ${de("Welche Funktion hat der dritte Satz?")}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de("zuerst … dann … schließlich")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "每個句子與它的作用",
  },
  {
    kicker: '3.5 · literary text', title: "一篇文學文本", sub: "里爾克，以及一首詩的形狀",
    body: `
      <p class="lede">文學文本是一種閱讀題型：一首詩、一個故事、一個場景。題目會問它的意思，以及它如何建構。</p>
      <p>萊納·馬利亞·里爾克，1875 年生於布拉格，約 1902 年在巴黎看了植物園（Jardin des Plantes）動物園裡的一隻黑豹之後寫下這首詩：</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "聽這首詩", 'lecture')}
      <p>結構一節一節地往內推進（圖中為紅色）：</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>第一節把牢籠由內向外翻轉：欄杆彷彿從他身旁經過，而不是他經過欄杆，直到有了 ${de("tausend Stäbe")}，而在它們後面是 ${de("keine Welt")}。第二節把他的踱步變成繞著一個 ${de("Mitte")} 的舞蹈，其中一個強大的意志麻木地站著。第三節放進一個影像，而它在他心中死去。它的最後一行比其他行短了一個音步：詩在這裡戛然而止，就像那個影像一樣。</p>
      <p>關於這類詩的題目：</p>
      <ul>
        <li>${de("Welches Stilmittel wird in Vers 3 und 4 verwendet?")} 重複（${de("die Wiederholung")}：${de("tausend Stäbe … tausend Stäben")}）。</li>
        <li>${de("Was zeigt der Vergleich „wie ein Tanz von Kraft“?")} 無處可去的力量。</li>
        <li>文學的詞彙：${de("der Vers")}（詩行）、${de("die Strophe")}（詩節）、${de("der Reim")}、${de("die Stimmung")}（氣氛）、${de("der Vergleich")}（明喻）。</li>
        <li>舊式拼法在較早的文本中很正常：${de('daß')} 就是今天的 ${de('dass')}。</li>
      </ul>`,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: "欄杆、圓圈、影像",
  },
  {
    kicker: '3.6 · promotional material', title: "一張海報", sub: "標題、細節，以及號召行動",
    body: `
      <p class="lede">宣傳材料的設計目的，是讓你採取行動。它的結構幾乎永遠一樣：吸引人的標題、提供資訊的細節、行動呼籲。</p>
      <p>為 Atlas 撰寫的一張海報（這個市集是虛構的）：</p>
      ${passage(M.POSTER.lines)}
      <p>標題（藍色）點出活動名稱；第 2 到 5 行是讀者需要的事實（什麼、何時、多少錢、兒童有什麼）；第 ${M.POSTER.call + 1} 行（紅色）是行動呼籲：${de(M.POSTER.lines[M.POSTER.call])} 注意正式的 ${de("Sie")}：德語海報對不認識的成年人說話，通常會保持這種距離，即使語氣友善也一樣。</p>
      <p>關於海報的題目會問對象（${de("An wen richtet sich das Plakat?")}：該地區的工匠與家庭）、目的、細節和推論：${de("Anmeldung nötig")}（需要報名）暗示兒童工作坊名額有限。要知道的兩個縮寫：${de("e. V.")}（${de("eingetragener Verein")}，登記註冊的協會）和搭配 24 小時制的 ${de("Uhr")}。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "海報要你做什麼",
  },
  {
    kicker: '3.7 · relative clauses', title: "用 der、die、das 連結想法", sub: "關係代名詞，以及放在句尾的動詞",
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de("der Maler")} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de("…, der das Bild gemalt hat")}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de("der Maler")}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "動詞滑到句尾",
  },
  {
    kicker: '3.8 · comparisons', title: "做比較", sub: "höher als, so hoch wie, am höchsten",
    body: `
      <p class="lede">比較是描述藝術的文法：這棟建築、那種風格，還有過去與現在。</p>
      <p>圖中大教堂（藍色）在博物館旁邊改變高度，紅線標出博物館的高度：</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>比較級加上 ${de('-er')}，並取 ${de('als')}：${de("schöner als")}、${de("moderner als")}。許多短形容詞還要加變音符號（umlaut）：${de("alt, älter")}；${de("groß, größer")}。</li>
        <li>相等：${de("so … wie")}；${de("nicht so … wie")} 是委婉地說「比較少」的方式。</li>
        <li>最高級：動詞後面用 ${de("am … -sten")}（${de("Dieses Bild gefällt mir am besten")}），名詞前面用 ${de("der, die, das … -ste")}（${de("das höchste Gebäude")}）。</li>
        <li>不規則形式：${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}。</li>
      </ul>
      <p>一個值得記住的真實例子：${de("Das Ulmer Münster ist höher als der Kölner Dom.")} 烏爾姆大教堂的塔高 ${M.TOWERS.ulm} 公尺，從 1890 年起是世界上最高的教堂塔樓，直到 2025 年被巴塞隆納的聖家堂超越；科隆大教堂的尖塔高 ${M.TOWERS.koeln} 公尺。</p>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "比較低、一樣高、比較高",
  },
  {
    kicker: '3.9 · register', title: "暫存器", sub: "對朋友，或對一組評審",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `聽聽看：${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de("du kommst, dir, dein")} against ${de("Sie kommen, Ihnen, Ihr")}. Formal ${de("Sie")} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de("Kommt ihr zu meiner Präsentation?")}</p>
      <p>Your Project Presentation is a formal talk: open with ${de("Guten Tag")} or ${de("Heute möchte ich Ihnen … vorstellen")}, not ${de("Hallo Leute!")}. Avoid fillers (${de("ähm, halt, sozusagen")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "差距就是語域",
  },
  {
    kicker: '3.10 · research strategies', title: "為專題做研究", sub: "從資料來源到各項因素",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de("die Fasnacht")}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de("Laut einem Artikel aus …")}, ${de("In einem Interview erklärt …")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: "每個資料來源連到一項因素",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "專題簡報", sub: `${M.PRES.prep} 分鐘準備，${M.PRES.talk} 分鐘發言`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de("Erstens … Außerdem … Zum Schluss …")}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de("das Kulturerbe")}, ${de("die Tradition pflegen")}, ${de("Gänsehaut bekommen")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.", "聽聽看：一段開場")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "五個部分，依發言順序",
  },
  {
    kicker: '3.12 · rate and intonation', title: "速度與語調", sub: "一個陳述句如何變成疑問句",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de("Kommst du zum Konzert?")}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "聽聽看：疑問句" : "聽聽看：陳述句")).join(' ')}
      <ul>
        <li>Questions with a question word (${de("Wo …? Warum …?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de("die Instrumente, die Lieder und die Feste")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de("Kunsthandwerkermarkt")}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "逐個音節看音高",
  },
  {
    kicker: '3.13 · word stress', title: "單字重音", sub: "詞幹、外來語、字首",
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "聽")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de("Bilder, malen, Maler, Farbe")}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}: ${de("beschreiben, gemalt, verstehen")}.</li>
        <li><b>Separable prefixes</b> always do: ${de("ausstellen, anfangen, vorstellen")}. So ${de("die Ausstellung")} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de("Museum, Theater, Konzert, Musik, Skulptur")}; and endings like ${de("-ei, -ie, -tion, -ur")} are stressed: ${de("Malerei, Galerie, Tradition, Kultur")}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de("Stadt")} city, short; ${de("Staat")} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: "重音音節，一個字一個字來",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "以紙質浮雕呈現的中歐。德語也是官方語言的列支敦斯登和盧森堡，對這張地圖的方塊來說太小了。", facts: () => [["已標出的地點", `${M.SITES.length}`]] },
  dach: { text: "德國、奧地利和瑞士：德語在這三國都是官方語言（在瑞士與法語、義大利語和羅曼什語並列）。", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.de}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "歌劇：最低的長條，報導認為這在維也納這種地方格外引人注目。", facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: "音訊資料來源：一位記者和一位年輕聽眾，為 Atlas 撰寫，以奧地利德語錄製。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "趨勢轉折的那一年：低點，之後每年都在上升。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["再度高於 " + T.years[0], String(T.years[up])]] },
  article: { text: "一篇為 Atlas 撰寫的文章，逐句看：每個句子的作用。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "里爾克，Der Panther：三節，每節四行，押 abab 韻，從目光移到踱步，再移到心。", facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: "那些彷彿從他身旁經過的欄杆：“als ob es tausend Stäbe gäbe”。", facts: () => [['poem', "Neue Gedichte, 1907"]] },
  panther: { text: "黑豹繞著一個中心打轉，其中一個強大的意志麻木地站著；偶爾有一個影像進來，並在他心中死去。", facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: "一張為 Atlas 撰寫的海報：標題、細節、號召行動。", facts: () => [["號召行動", M.POSTER.lines[M.POSTER.call]]] },
  first: { text: "第一句：它點出畫家，也就是關係代名詞接下來要回指的名詞。", facts: () => [['', M.REL.a]] },
  joined: { text: "一個帶關係子句的句子：der 回指 der Maler，而變位動詞放到句尾。", facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: "一座假設的博物館（左）與大教堂（右）。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "博物館的高度帶過去：低於大教堂頂端，niedriger als；齊平，so hoch wie；高於，höher als。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "語域即距離：對朋友用 du，對評審團用 Sie。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `一個練習主題的研究：${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `分成五個部分的簡報：${M.PRES.talk} 分鐘，至少 ${M.PRES.factors} 項因素。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "同樣的字詞，作為陳述句與疑問句：只有最後一個音節的音高不同。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
