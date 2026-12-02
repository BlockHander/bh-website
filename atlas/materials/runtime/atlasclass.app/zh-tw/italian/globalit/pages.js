// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球脈絡", sub: "自然世界、變化，以及議論文",
    body: `
      <p class="lede">最後一個單元問的是：世界的大問題（氣候、交通、歷史、政策）如何觸及說義大利語的社群，以及人們為此做了什麼。</p>
      <p>它的核心問題：${it("In che modo i fenomeni globali incidono sulle comunità italofone?")} 與 ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")}（全球現象如何影響說義大利語的社群，個人在理解與回應它們時扮演什麼角色？）</p>
      <p>圖中標出六個地點，每一個都與擁有它的國家一起亮起。三個是義大利的自然景觀，一個與瑞士共有，兩個在大洋彼岸，因為義大利的歷史也是一部離開的歷史：在 1870 年代到第一次世界大戰的大移民潮中，約有一千四百萬義大利人離開，許多人去了阿根廷、巴西和美國。</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>本單元建議的情境有全球通訊、自然世界、歷史、政策與規劃，以及交通運輸。它也是這門課的壓軸：它練習每一個詮釋性學習目標，以及<b>議論文</b>評分的每一項技能。本章的後半部會從資料來源到最後定稿，建構出一篇短文。</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "六個地點，國內與國外",
  },
  {
    kicker: '6.1 · audio report', title: "聽兩次的音訊報導", sub: "先抓大意，再看細節與態度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>（圖中的${p.name === 'first play' ? 'blue' : 'red'}）：${p.listen}。筆記像是${p.notes.map(it).join(', ')}。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "兩次聆聽，兩種筆記",
  },
  {
    kicker: '6.2 · article and chart', title: "文章與圖表", sub: "一座纜車，用文字與數字來看",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "纜車沒有到達的那個街區",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "連結兩個來源", sub: "文章中的一個主張，圖表中的一個數字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "每個主張連到它的數字",
  },
  {
    kicker: '6.4 · words in context', title: "你不認識的詞", sub: "讓句子來定義它",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "這個詞周圍的線索",
  },
  {
    kicker: '6.5 · real conditions', title: "如果發生：se + 現在時", sub: "可能成真的條件",
    body: `
      <p class="lede">論證靠條件運作：如果做了這個，那個就會隨之而來。義大利語透過 ${it('se')} 後面的時態來標示條件的可能性（${it("il periodo ipotetico")}）。</p>
      <p><b>真實</b>條件，也就是可能發生的條件，在 ${it('se')} 之後用現在時（或未來時），而結果用未來時、命令式或現在時：${it(M.REAL.words.join(' '))}（${M.REAL.en}）圖中條件（藍色）升起，結果（紅色）隨後跟上。</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")}（未來時）</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")}（命令式）</li>
        <li>${it("Se piove, il fiume cresce.")}（現在時：總是發生的事）</li>
      </ul>
      <p>義大利語也可以兩邊都用未來時：${it("Se pioverà, annulleremo la gita.")} 它絕不會把條件式放在 ${it('se')} 後面：${it("se pioverebbe")} 是個典型的錯誤。在短文中，真實條件做出你能為之辯護的預測：${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "條件，然後是它的結果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "如果是那樣：se + 未完成虛擬式", sub: "想像、提議、後悔",
    body: `
      <p class="lede"><b>假設</b>條件，也就是現在不為真或不太可能的條件，在 ${it('se')} 之後用未完成虛擬式（${it("congiuntivo imperfetto")}），而結果用條件式。</p>
      <p>圖中的槓桿把一個句子從真實翻到假設；先改變的是條件，然後是結果：</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事實沒有變；變的是說話者對它們的看法。第一句把更多公車視為真實的可能，第二句則把它視為這座城市所沒有的東西。</p>
      <p>一個關於過去而沒有發生的條件，用過去完成虛擬式，而結果用條件式（現在或過去）：${it(M.PAST.it)}（${M.PAST.en}）</p>
      <p>在短文中，假設是提出建議的自然方式：${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} 它也是語言掌控那一項會注意到的結構。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "一根槓桿：真實或假設",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "未完成虛擬式", sub: "幾乎每個動詞都適用一條規則",
    body: `
      <p class="lede">未完成虛擬式建立在未完成過去式之上，所以它自己的不規則動詞很少。</p>
      <p>取 ${it('imperfetto')} 的詞幹（${it("parla-vo, ave-vo, dormi-vo")}），加上 ${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")}。這塊板子一次亮起一個人稱：</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>未完成過去式詞幹較長的動詞會保留它：${it("fare → facevo → facessi")}、${it("dire → dicevo → dicessi")}、${it("bere → bevevo → bevessi")}。真正不規則的很少：${it("essere → fossi")}、${it("dare → dessi")}、${it("stare → stessi")}。</p>
      <p>除了 ${it('se')} 之外，它還出現在：</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "三個動詞，逐人稱",
  },
  {
    kicker: '6.8 · cohesive devices', title: "連接詞", sub: "兩個想法之間的那個詞",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "同樣的子句，不同的關係",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "題目與三個來源", sub: "一段音訊、一篇文章、一張圖表",
    body: `
      <p class="lede">議論文（占考試的 15%，10 分，55 分鐘）會給你一個問題和三份持不同看法的資料來源，其中一份是聽兩次的音訊。你要採取一個立場，並用這三份資料來捍衛它。</p>
      <p>一道完整的練習題目，用考試固定的措辭（CED 第 100 頁），為 Atlas 撰寫（這座城市和它的數字是虛構的）。封閉歷史中心是個義大利式的問題：大多數義大利城市都設有 ${it('ZTL')}、${it("zona a traffico limitato")}，私家車需要許可證才能進入。</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>，${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "聆聽 Fonte 1", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>，${M.SOURCES[1].name}：</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>，${M.SOURCES[2].name}：</p>
      ${chart}
      <p>選邊之前先把三份都讀完，並記下每一份的用途：音訊提供聲音（一位店主、幾位醫生、年長的居民），文章提供一個反對意見，圖表提供檢驗兩者的數字。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "三個來源，逐一發下",
  },
  {
    kicker: '6.10 · claims and evidence', title: "把主張連到來源", sub: "每個來源都用到，每個主張都有支持",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "每個主張連到它的證據",
  },
  {
    kicker: '6.11 · organizing the essay', title: "一段一段看這篇作文", sub: "一份示範的最終定稿",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "五個段落，逐段攤開",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "作文如何評分", sub: `${M.TOTAL} 分，分五列`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "五列，十分",
  },
  {
    kicker: "考試 · 議論文", title: "那 55 分鐘", sub: "倒數計時、聽兩次、規劃、寫作、修改",
    body: `
      <p class="lede">考試中短文有 ${M.MINUTES} 分鐘。音訊播放之前，會出現 ${M.COUNTDOWN} 分鐘的倒數：趁等待時，閱讀題目和兩份書面資料來源。</p>
      <p>圖中讓一座時鐘沿著一個建議的計畫走（這是 Atlas 的分配；只有倒數是 College Board 的）：</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>倒數期間，在每份書面資料來源中，劃出一個你可以用的事實，和一個你必須回應的事實。</li>
        <li>像報導那一頁一樣使用兩次聆聽：先抓大意，再抓細節與說話者的態度。</li>
        <li>下筆前先在紙上規劃：用一句話寫出立場、三項主張、每項主張的一份資料來源、一個讓步。</li>
        <li>從一開始就用義大利語寫；從英語翻譯會花掉時間，也會在語言掌控那一項上看得出來。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "沿著計畫走的時鐘",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "以紙雕浮雕呈現的歐洲與美洲：義大利，以及義大利移民定居的國家。", facts: () => [["已標出的地點", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "錄音沿著時間條播放兩次：第一次播放（藍色）抓大意，第二次（紅色）看細節和態度。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "第二次播放" : 'first play']]; } },
  radio: { text: "音訊報導：威尼斯、高潮與 MOSE 水閘（為 Atlas 撰寫）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "從每個街區到市中心的分鐘數，纜車之前（紙色）與之後（藍色）（假設的數據）。", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "沒有車站的街區：幾乎沒有變化。文章的抱怨，化為一個數字。", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} min`]]; } },
  cable: { text: "纜車：四個車站，把山坡上的街區連到地鐵。", facts: () => [['stations', '4']] },
  ties: { text: "文章中的每個主張連到印證它的圖表那一列。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "一個生字（紅色）和它的線索（藍色）：它持續多久，以及造成什麼。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "真實條件：se + 現在時，然後是未來時。它可能發生。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同一個句子，真實或假設：se + 未完成虛擬式，然後是條件式。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "說話者的選擇：把條件當作可能，或當作並非如此。", facts: () => [['real', "se + 現在時"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "未完成虛擬式：未完成過去式的詞幹加上 -ssi、-ssi、-sse、-ssimo、-ste、-ssero。", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "兩個子句之間的一個連接詞：換掉它，關係就變了。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "作文題目：對它表明立場。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "三個來源：一段音訊報導（聽兩次）、一篇意見文章、一張圖表。", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "三個主張，各連到支持它的來源。每個來源至少用到一次。", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "作文的五個段落，依序排列。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `評分指南的五列，總共 ${M.TOTAL} 分。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `那 ${M.MINUTES} 分鐘：${M.COUNTDOWN} 分鐘的倒數計時，然後是一份建議的計畫。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時鐘現在的位置。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
