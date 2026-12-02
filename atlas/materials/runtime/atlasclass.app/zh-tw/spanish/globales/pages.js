// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球脈絡", sub: "自然世界、變化，以及議論文",
    body: `
      <p class="lede">最後一個單元探討世界的重大問題（氣候、交通、歷史、政策）如何觸及西語社群，以及人們如何應對。</p>
      <p>本章的核心問題：${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")} 與 ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")}（全球現象如何影響西語社群？個人在理解和回應它們時扮演什麼角色？）</p>
      <p>圖中標出自然世界的六個地點，每一處都亮起擁有它的國家：</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>本單元建議的情境有全球溝通、自然世界、歷史、政策與規劃，以及交通。它也是整門課的收尾：練習每一項詮釋性學習目標，以及<b>議論文</b>（Argumentative Essay）評分的每一項技能。本章後半部分從資料到最終稿，建構一篇作文。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "六個地點，六個國家",
  },
  {
    kicker: '6.1 · audio report', title: "聽兩次的音訊報導", sub: "先抓大意，再看細節與態度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>（圖中的${p.name === 'first play' ? 'blue' : 'red'}）：${p.listen}。筆記像是${p.notes.map(es).join(', ')}。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "兩次聆聽，兩種筆記",
  },
  {
    kicker: '6.2 · article and chart', title: "文章與圖表", sub: "一座纜車，用文字與數字來看",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "纜車漏掉的 barrio",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "連結兩個來源", sub: "文章中的一個主張，圖表中的一個數字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "每個主張連到它的數字",
  },
  {
    kicker: '6.4 · words in context', title: "你不認識的詞", sub: "讓句子來定義它",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "這個詞周圍的線索",
  },
  {
    kicker: '6.5 · real conditions', title: "如果發生：si + 現在式", sub: "可能成真的條件",
    body: `
      <p class="lede">論證靠條件推進：如果做了這件事，就會有那個結果。西班牙語以 ${es('si')} 後面的時態標示條件的可能性。</p>
      <p><b>真實</b>條件，也就是可能發生的條件，在 ${es('si')} 後面用現在式，結果用未來式（或命令式、現在式）：${es(M.REAL.words.join(' '))}（${M.REAL.en}）圖中條件（藍色）升起，結果（紅色）隨後出現。</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")}（未來式）</li>
        <li>${es("Si ves basura en la playa, recógela.")}（命令式）</li>
        <li>${es("Si llueve, el río crece.")}（現在式：總是會發生的事）</li>
      </ul>
      <p>${es('si')} 後面絕不能直接用未來式或現在虛擬式：${es("si lloverá")} 和 ${es("si llueva")} 都是錯的。在作文中，真實條件句做出你能為之辯護的預測：${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "條件，然後是它的結果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "如果真是那樣：si + 未完成虛擬式", sub: "想像、提議、後悔",
    body: `
      <p class="lede"><b>假設</b>條件，也就是現在不是真的或不太可能的條件，在 ${es('si')} 後面用未完成虛擬式，結果用條件式。</p>
      <p>圖中的槓桿把一個句子從真實翻成假設；先變的是條件，然後是結果：</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事實沒有變；變的是說話者對事實的看法。第一句把增加公車視為真實的可能，第二句則把它視為這座城市所沒有的東西。</p>
      <p>關於過去未曾發生的條件，用過去完成虛擬式，結果通常用條件完成式：${es(M.PAST.es)}（${M.PAST.en}）</p>
      <p>在作文中，假設句是提出建議的自然方式：${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} 它也是語言掌控一列會注意到的句型。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "一根槓桿：真實或假設",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "未完成虛擬式", sub: "一條規則適用於每個動詞",
    body: `
      <p class="lede">未完成虛擬式沒有自己的不規則動詞：它借用簡單過去式的不規則變化。</p>
      <p>取簡單過去式的 ${es('ellos')} 形，去掉 ${es('-ron')}，再加上 ${es("-ra, -ras, -ra, -ramos, -rais, -ran")}。${es('nosotros')} 形要寫重音符號。這塊板子一次亮起一個人稱：</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>另一組字尾（${es("-se, -ses, -se, -semos, -seis, -sen")}：${es("hablase, tuviese")}）意思相同，在西班牙和書面語中很常見。</p>
      <p>除了 ${es('si')} 之外還會出現的地方：</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "三個動詞，逐人稱",
  },
  {
    kicker: '6.8 · cohesive devices', title: "連接詞", sub: "兩個想法之間的那個詞",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "同樣的子句，不同的關係",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "題目與三個來源", sub: "一段音訊、一篇文章、一張圖表",
    body: `
      <p class="lede">議論文（Argumentative Essay，占考試的 15%，10 分，55 分鐘）給出一個問題和三份觀點各異的資料，其中一份是聽兩遍的音訊。你要選定一個立場，並用三份資料全部來為它辯護。</p>
      <p>一道完整的練習題，為 Atlas 撰寫（這座城市和它的數字都是虛構的）：</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>，${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "聽 Fuente 1", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>，${M.SOURCES[1].name}：</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>，${M.SOURCES[2].name}：</p>
      ${chart}
      <p>先把三份都讀完再選邊，並記下每一份的用途：音訊提供聲音（一位店主、醫生、年長居民），文章提出反對意見，圖表給出能檢驗兩者的數字。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "三個來源，逐一發下",
  },
  {
    kicker: '6.10 · claims and evidence', title: "把主張連到來源", sub: "每個來源都用到，每個主張都有支持",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "每個主張連到它的證據",
  },
  {
    kicker: '6.11 · organizing the essay', title: "一段一段看這篇作文", sub: "一份示範的最終定稿",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "五個段落，逐段攤開",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "作文如何評分", sub: `${M.TOTAL} 分，分五列`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "五列，十分",
  },
  {
    kicker: "考試 · 議論文", title: "那 55 分鐘", sub: "倒數計時、聽兩次、規劃、寫作、修改",
    body: `
      <p class="lede">考試中作文有 ${M.MINUTES} 分鐘。音訊播放前會出現 ${M.COUNTDOWN} 分鐘的倒數：等待時，先讀題目和兩份書面資料。</p>
      <p>圖中讓時鐘沿著一份建議的計畫走動（這是 Atlas 的分配；只有倒數是 College Board 規定的）：</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>倒數期間，在每份書面資料中劃線標出一項你可以使用的事實，以及一項你必須回應的內容。</li>
        <li>兩次聆聽的做法和報導那一頁一樣：先抓大意，再注意細節和說話者的態度。</li>
        <li>動筆前先在紙上規劃：一句話的立場、三項主張、各自的資料來源、一項讓步。</li>
        <li>從一開始就用西班牙語寫；從英語翻譯過來既耗時，又會在語言掌控一列顯現出來。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "沿著計畫走的時鐘",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋世界：歐洲、非洲和美洲，以紙雕立體呈現。", facts: () => [["已標出的地點", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "錄音沿著時間條播放兩次：第一次播放（藍色）抓大意，第二次（紅色）看細節和態度。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "第二次播放" : 'first play']]; } },
  radio: { text: "音訊報導：一個用水來自冰川的村莊（為 Atlas 撰寫，玻利維亞口音）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "每個 barrio 到市中心的分鐘數，纜車前（紙色）與纜車後（藍色）（虛構）。", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "La Quebrada：沒有車站，所以幾乎沒有變化。文章的抱怨，化成一個數字。", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} min`]]; } },
  cable: { text: "纜車：四個車站，把山坡上的 barrio 連到地鐵。", facts: () => [['stations', '4']] },
  ties: { text: "文章中的每個主張連到印證它的圖表那一列。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "一個生字（紅色）和它的線索（藍色）：它持續多久，以及造成什麼。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "真實條件：si + 現在式，結果用未來式。它可能發生。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同一個句子，真實或假設：si + 未完成虛擬式，結果用條件式。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "說話者的選擇：把條件當作可能，或當作並非如此。", facts: () => [['real', "si + 現在式"], ['hypothetical', "si + 未完成虛擬式"]] },
  conj: { text: "未完成虛擬式：簡單過去式的 ellos 形，去掉 -ron，加上 -ra。", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "兩個子句之間的一個連接詞：換掉它，關係就變了。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "作文題目：對它表明立場。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "三個來源：一段音訊報導（聽兩次）、一篇意見文章、一張圖表。", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "三個主張，各連到支持它的來源。每個來源至少用到一次。", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "作文的五個段落，依序排列。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `評分指南的五列，總共 ${M.TOTAL} 分。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `那 ${M.MINUTES} 分鐘：${M.COUNTDOWN} 分鐘的倒數計時，然後是一份建議的計畫。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時鐘現在的位置。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
