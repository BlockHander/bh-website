// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "第 3 章", title: "藝術與創意", sub: "一個社群創造什麼，又說出什麼",
    body: `
      <p class="lede">第 3 單元探討藝術如何塑造日常生活、如何反映並挑戰一種文化的觀點，以及如何記錄歷史。</p>
      <p>圖中標出西語世界裡五處藝術遺產：</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>本單元的情境有建築、藝術遺產、美與美學、時尚與設計、文學，以及視覺與表演藝術。它的核心問題，用 CED 的西班牙語來說：${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")} 和 ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}</p>
      <p>這個單元很重要，有兩個原因。它的閱讀技能（資料、趨勢、文本如何建構）貫穿整個選擇題部分。而且 College Board 2026–27 年度的課程專題也以它為基礎，以音樂為切入點：你在考試當天進行的專題簡報（Project Presentation），就是在本章中建立的。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "五處藝術遺產",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "作為產品的一件樂器", sub: "cajón、peña，以及它們為什麼重要",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "聽聽看：一個關於 cajón 的句子")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在一個觀點上的樂器",
  },
  {
    kicker: '3.2 · data points', title: "讀懂資料", sub: "一張圖表，以及談論它的報導",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式與趨勢", sub: "什麼在變，何時轉折",
    body: `
      <p class="lede">趨勢是許多資料點合在一起所顯示的方向。趨勢題會問往哪個方向、何時轉向，以及幅度多大。</p>
      <p>圖中顯示一座城市博物館六年的參觀人數，單位為千人（虛構資料）：</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>把它當作一個有轉折的故事來讀。參觀人數在 ${T.years[lo]}（紅色）從 ${T.v[0]} 千人降到 ${T.v[lo]} 千人，之後每年都上升，並在 ${T.years[up]} 超過了 ${T.years[0]} 的水準。</p>
      <p>值得把趨勢的西班牙語當作一組來學：</p>
      <ul>
        <li>${es("aumentar, subir, crecer")}（上升）；${es("disminuir, bajar, caer")}（下降）；${es("mantenerse estable")}（保持穩定）。</li>
        <li>${es("alcanzar su punto más alto / más bajo")}（達到高峰／觸底）；${es('superar')}（超過）；${es('recuperarse')}（回升）。</li>
        <li>${es("el doble, la mitad, un tercio")}；${es("en un 20 %")}（幅度為 20%）；${es("de cada diez, siete")}。</li>
      </ul>
      <p>一個典型的選項：${es("El número de visitantes se recuperó y superó el nivel anterior.")} 這裡為真。它的陷阱：${es("disminuyó de forma constante")}（它只下降過一次）和 ${es("se mantuvo estable")}（它從未如此）。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "先下降，後回升",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章如何建構", sub: "開場、背景、發展、聲音、結論",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "每個句子與它的作用",
  },
  {
    kicker: '3.5 · literary text', title: "一篇文學文本", sub: "貝克爾，與一首詩的形狀",
    body: `
      <p class="lede">文學文本（Literary Text）是一種閱讀題型：一首詩、一個故事、一個場景。題目會問它的意義是什麼，以及它是如何構成的。</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>（「為了一個眼神，一個世界；為了一個微笑，一片天空；為了一個吻……我不知道我會為了一個吻給你什麼！」）</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "聽這首詩", 'lecture')}
      <p>結構是<b>漸層法</b>，在圖中畫成台階：每一行為更大的給予提供更多（一個眼神，一個世界；一個微笑，一片天空）。前兩行完全平行（藍色）。第三行以同樣的方式開始，然後中斷（紅色）：沒有任何代價大得足以換一個吻，而這首詩用放棄自己的模式來表達這一點。</p>
      <p>關於這樣一首詩的題目：</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} 平行結構（${es('paralelismo')}）。</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} 它顯示出一種大到裝不進模式的感情。</li>
        <li>文學詞彙：${es("el verso")}（詩行）、${es("la estrofa")}（詩節）、${es("el tono")}、${es("la metáfora")}、${es("la exclamación")}。</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "每一個給予都比上一個更大",
  },
  {
    kicker: '3.6 · promotional material', title: "一張海報", sub: "標題、細節，以及號召行動",
    body: `
      <p class="lede">宣傳材料的目的是讓你去做某件事。它的結構幾乎總是一樣：一個吸引人的標題、提供資訊的細節，以及一個行動呼籲。</p>
      <p>一張為 Atlas 而寫的海報（這個音樂節是虛構的）：</p>
      ${passage(M.POSTER.lines)}
      <p>標題（藍色）點出活動名稱；第 3 到 5 行是讀者需要的事實（何時、何地、費用多少、給孩子的是什麼）；第 ${M.POSTER.call + 1} 行（紅色）是行動呼籲：${es(M.POSTER.lines[M.POSTER.call])} 注意非正式的 ${es('tú')}（${es("¿Tocas…? ¡Inscríbete!")}）：這張海報像朋友一樣對鄰居說話。</p>
      <p>關於海報的題目，會問到受眾（${es("¿A quién se dirige?")}：該街區的音樂家和家庭）、目的、細節和推論：${es("hasta completar el aforo")}（直到擠滿為止）暗示早點到是明智的。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "海報要你做什麼",
  },
  {
    kicker: '3.7 · relative pronouns', title: "用 que 連接想法", sub: "關係代名詞作為銜接",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("芙烈達·卡蘿")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "兩個句子合為一句",
  },
  {
    kicker: '3.8 · transitions', title: "轉折語（transitions）", sub: "告訴聽者你要往哪裡去的詞",
    body: `
      <p class="lede">轉折詞是路標：每一個都告訴聽者下一個想法與上一個想法有什麼關係。板子依功能把它們分組，一次一列。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>兩點提醒：</p>
      <ul>
        <li>${es("Aunque")} 連接句子內部的子句（${es("Aunque es caro, vale la pena.")}）；${es("sin embargo")} 則在句號或分號之後開啟一個新句。</li>
        <li>${es("Ya que")} 在前或在後給出原因；${es("por eso")} 在後面給出結果。</li>
      </ul>
      <p>做簡報時，加上那些為一場演講建立結構的轉折詞：${es("En primer lugar…")}、${es("Otro factor importante es…")}、${es("Por último…")}、${es("Para concluir…")}。說出口時，它們的作用就像紙上的段落。</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "聽聽看：演講中的轉折語")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "依作用分類的轉折語",
  },
  {
    kicker: '3.9 · comparisons', title: "做比較", sub: "más、menos 和 tan … como",
    body: `
      <p class="lede">比較是描述藝術的文法：這棟建築、那種風格，過去與現在。</p>
      <p>圖中，大教堂（藍色）在博物館旁邊改變高度，紅線標出博物館的高度：</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>不等比較：${es("más / menos + 形容詞 + que")}。同等比較：${es("tan + 形容詞 + como")}；與名詞連用時，${es("tanto、tanta、tantos、tantas + 名詞 + como")}（${es("tantos cuadros como")}）。</li>
        <li>最高級：${es("el / la / los / las + más + 形容詞 + de")}：${es("la obra más famosa del museo")}。</li>
        <li>四個不規則形式：${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}。（${es("Mayor")} 和 ${es('menor')} 用於年齡；談大小時用 ${es("más grande")}。）</li>
        <li>與數字連用時，${es("más de")}：${es("más de cien cuadros")}。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "更高、一樣高、沒那麼高",
  },
  {
    kicker: '3.10 · register', title: "暫存器", sub: "對朋友，或對一組評審",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `聽聽看：${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "差距就是語域",
  },
  {
    kicker: '3.11 · research strategies', title: "為專題做研究", sub: "從資料來源到各項因素",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "聽聽看：一段開場")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "五個部分，依發言順序",
  },
  {
    kicker: '3.13 · rate and intonation', title: "速度與語調", sub: "一個陳述句如何變成疑問句",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "聽聽看：疑問句" : "聽聽看：陳述句")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "逐個音節看音高",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋兩岸的西語世界。", facts: () => [["標出的地點", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.es}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "佛朗明哥：倒數第二短的長條，報導用家庭記憶來解釋它。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音訊來源：一位記者和一位年輕聽眾，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "趨勢轉折的那一年：低點，之後每年都在上升。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["再度高於 " + T.years[0], String(T.years[up])]] },
  article: { text: "一篇為 Atlas 撰寫的文章，逐句看：每個句子的作用。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Bécquer, Rima XXIII：四行詩，一個漸層與一次中斷。", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "漸層：每一行提供更多。第三行和第四行（紅色）打破模式：沒有任何代價足夠。", facts: s => [["顯示的行數", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "一張為 Atlas 撰寫的海報：標題、細節、號召行動。", facts: () => [["號召行動", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "一個帶關係子句的句子：que 取代了重複的主詞。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "第二個句子。它的主詞與第一句重複，所以可以變成一個關係子句。", facts: () => [['', M.REL.b]] },
  transitions: { text: "依作用分組的轉折語。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "一座假設的博物館（左）與大教堂（右）。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "把博物館的高度延伸過去：在它之上，más alto；齊平，tan alto como；在它之下，menos alto。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "語域作為距離：對朋友用 tú，對評審團用 ustedes（或 usted）。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `一個練習主題的研究：${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `分成五個部分的簡報：${M.PRES.talk} 分鐘，至少 ${M.PRES.factors} 項因素。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "同樣的字詞，作為陳述句與疑問句：只有最後一個音節的音高不同。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
