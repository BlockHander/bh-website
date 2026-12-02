// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "第 3 章", title: "藝術與創意", sub: "一個社群創造什麼，又說出什麼",
    body: `
      <p class="lede">單元 3 問的是：藝術如何塑造日常生活、如何反映並挑戰一種文化的觀點、社群如何看重它，以及它如何記錄歷史。</p>
      <p>圖中標出了義大利與義屬瑞士的六處藝術遺產：</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>本單元的情境包括建築、藝術遺產、美與美學、時尚與設計、文學，以及視覺與表演藝術。它的核心問題，以 CED 的義大利文寫成：${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} 與 ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>這個單元很重要，原因有兩個。它的閱讀技能（資料、趨勢、文本如何組成）貫穿整個選擇題部分。而它的口說技能（語體、研究、語速）正是「專題報告」的評分重點：本章最後會帶你建構一份報告。</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "六處藝術遺產",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "作為產品的一件樂器", sub: "小提琴、工坊，以及它們為何重要",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "聆聽：一句關於克雷莫納的話")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在一個觀點上的樂器",
  },
  {
    kicker: '3.2 · data points', title: "讀懂資料", sub: "一張圖表，以及談論它的報導",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式與趨勢", sub: "什麼在變，何時轉折",
    body: `
      <p class="lede">趨勢是許多資料點合起來的走向。趨勢題會問往哪個方向、何時轉折、變了多少。</p>
      <p>圖中顯示一間市立美術館六年間的參觀人數，單位為千人（假設的數據）：</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>把它當成一個有轉折的故事來讀。參觀人數在 ${T.years[lo]}（紅色）從 ${T.v[0]} 千人降到 ${T.v[lo]} 千人，之後每年上升，在 ${T.years[up]} 超過了 ${T.years[0]} 的水準。</p>
      <p>義大利文裡描述趨勢的說法，值得整組學起來：</p>
      <ul>
        <li>${it("aumentare, salire, crescere")}（上升）；${it("diminuire, scendere, calare")}（下降）；${it("rimanere stabile")}（保持穩定）。</li>
        <li>${it("raggiungere il punto più alto / più basso")}（達到高峰／觸底）；${it('superare')}（超過）；${it('riprendersi')}（回升）。</li>
        <li>${it("il doppio, la metà, un terzo")}；${it("del 20%")}（增加 20%）；${it("sette su dieci")}（十分之七）。</li>
      </ul>
      <p>一個典型的選項：${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} 這裡為真。它的陷阱是：${it("è diminuito costantemente")}（只下降過一次）和 ${it("è rimasto stabile")}（從未如此）。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "先下降，後回升",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章如何建構", sub: "開場、背景、發展、聲音、結論",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "每個句子與它的作用",
  },
  {
    kicker: '3.5 · literary text', title: "一篇文學文本", sub: "科洛迪，以及開頭的形式",
    body: `
      <p class="lede">文學文本是一種閱讀題型：一首詩、一個故事、一幕戲。題目問的是它的意思，以及它如何構成。</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>（「從前從前有……『一位國王！』我的小讀者馬上會這麼說。不對，孩子們，你們錯了。從前從前有一塊木頭。它不是什麼好木頭，只是柴堆裡一根普通的圓木，就是冬天放進爐子和壁爐裡生火、讓房間暖和起來的那種。」）</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "聆聽開頭", 'lecture')}
      <p>卡洛·科洛迪（卡洛·洛倫齊尼的筆名，來自佛羅倫斯）在 1883 年把《<i>Pinocchio</i>》出版成書。它的開頭幾行是照<b>反轉</b>來寫的，圖中以步驟畫出：童話的套語 ${it("C’era una volta")} 先立起期待（藍色），想像中的讀者用一位國王把它補完，然後敘述者推翻了它（紅色）：不是國王，是一塊木頭，而且還是一塊普通的木頭。</p>
      <p>這類段落的題目：</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} 一則童話的開頭，有一位國王。</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} 它讓讀者意外，也讓敘述者成為直接對孩子說話的俏皮聲音。</li>
        <li>文學詞彙：${it("il narratore")}、${it("il racconto")}、${it("il tono")}、${it("la metafora")}、${it("il verso")}（一行詩）、${it("la strofa")}（詩節）。</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "先有期待，再有反轉",
  },
  {
    kicker: '3.6 · promotional material', title: "一張海報", sub: "標題、細節，以及號召行動",
    body: `
      <p class="lede">宣傳素材是設計來讓你採取行動的。它的結構幾乎總是一樣：吸引目光的標題、提供資訊的細節、行動呼籲。</p>
      <p>一張為 Atlas 寫的海報（這個節慶是虛構的）：</p>
      ${passage(M.POSTER.lines)}
      <p>標題（藍色）點出活動名稱；第 3 到 5 行是讀者需要的資訊（時間、地點、費用、兒童專區）；第 ${M.POSTER.call + 1} 行（紅色）是行動呼籲：${it(M.POSTER.lines[M.POSTER.call])} 注意非正式的 ${it('tu')}（${it("Suoni…? Iscriviti!")}）：這張海報像朋友一樣對鄰居說話。</p>
      <p>有關海報的題目會問對象（${it("A chi si rivolge?")}：街區的音樂家與家庭）、目的、細節與推論：${it("fino a esaurimento posti")}（直到名額額滿）暗示提早到場比較明智。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "海報要你做什麼",
  },
  {
    kicker: '3.7 · relative pronouns', title: "用 che 連接想法", sub: "關係代名詞作為銜接",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("阿提米夏·簡提列斯基")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "兩個句子合為一句",
  },
  {
    kicker: '3.8 · transitions', title: "轉折語（transitions）", sub: "告訴聽者你要往哪裡去的詞",
    body: `
      <p class="lede">轉折詞是路標：每一個都告訴聽者下一個想法和上一個想法有什麼關係。圖板依功能分組，一次一列。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>兩點提醒：</p>
      <ul>
        <li>${it("Anche se")} 連接一個句子內的子句（${it("Anche se è caro, ne vale la pena.")}）；${it('tuttavia')} 通常在句號或分號之後開啟新的一句。</li>
        <li>${it("Poiché")} 給出理由；${it('perciò')} 和 ${it('quindi')} 則在理由之後給出結果。</li>
      </ul>
      <p>做報告時，再加上能為一場演說建立結構的轉折詞：${it("Prima di tutto…")}、${it("Un altro fattore importante è…")}、${it('Infine…')}、${it("Per concludere…")}。說出口時，它們的作用就像書面文章裡的段落。</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "聽聽看：演講中的轉折語")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "依作用分類的轉折語",
  },
  {
    kicker: '3.9 · comparisons', title: "做比較", sub: "più、meno 與 come",
    body: `
      <p class="lede">比較是描述藝術的文法：這棟建築、那種風格，過去與現在。</p>
      <p>圖中，大教堂（藍色）在博物館旁邊改變高度，紅線標出博物館的高度：</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>不等比較：${it("più / meno + 形容詞 + di")} 放在名詞或代名詞前，與它的冠詞合併（${it("del duomo, della chiesa")}）；比較兩個形容詞、動詞或片語時用 ${it('che')}（${it("più bello che utile")}、${it("più a Roma che a Milano")}）。</li>
        <li>同等比較：${it('come')} 或 ${it("tanto … quanto")}：${it("alto come il duomo")}、${it("tanto alto quanto il duomo")}。</li>
        <li>最高級：${it("il / la / i / le + più + 形容詞 + di")}：${it("l’opera più famosa del museo")}。</li>
        <li>在規則形式旁邊的四個不規則形式：${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}。副詞則是 ${it("bene → meglio")}、${it("male → peggio")}。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "更高、一樣高、沒那麼高",
  },
  {
    kicker: '3.10 · register', title: "暫存器", sub: "對朋友，或對一組評審",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `聽聽看：${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "差距就是語域",
  },
  {
    kicker: '3.11 · research strategies', title: "為專題做研究", sub: "從資料來源到各項因素",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "每個資料來源連到一項因素",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "專題簡報", sub: `${M.PRES.prep} 分鐘準備，${M.PRES.talk} 分鐘發言`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "聽聽看：一段開場")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "五個部分，依發言順序",
  },
  {
    kicker: '3.13 · rate and intonation', title: "速度與語調", sub: "一個陳述句如何變成疑問句",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "聽聽看：疑問句" : "聽聽看：陳述句")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "逐個音節看音高",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "以紙雕浮雕呈現的義大利與義屬瑞士。", facts: () => [["標出的地點", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.it}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "歌劇：倒數第二低的長條，報導以家庭記憶來解釋。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音訊來源：一位記者和一位年輕聽眾，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "趨勢轉折的那一年：低點，之後每年都在上升。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["再度高於 " + T.years[0], String(T.years[up])]] },
  article: { text: "一篇為 Atlas 撰寫的文章，逐句看：每個句子的作用。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "科洛迪，《Pinocchio》的開頭：一句童話套語、一個猜測，以及一個反轉。", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "期待與反轉"]] },
  climb: { text: "反轉：前兩行立起一位國王的期待（藍色）；後兩行端出一塊木頭（紅色）。", facts: s => [["顯示的行數", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "一張為 Atlas 撰寫的海報：標題、細節、號召行動。", facts: () => [["號召行動", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "一個帶關係子句的句子：che 取代了重複的主詞。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "第二個句子。它的主詞與第一句重複，所以可以變成一個關係子句。", facts: () => [['', M.REL.b]] },
  transitions: { text: "依作用分組的轉折語。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "一座假設的博物館（左）與大教堂（右）。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "博物館的高度，延伸到各處：在它之上，più alto；齊平，alto come；在它之下，meno alto。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "把語體看成距離：對朋友用 tu，對評審團用正式的 voi。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `一個練習主題的研究：${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `分成五個部分的簡報：${M.PRES.talk} 分鐘，至少 ${M.PRES.factors} 項因素。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "同樣的字詞，作為陳述句與疑問句：只有最後一個音節的音高不同。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
