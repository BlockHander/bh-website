// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "當代生活", sub: "日常生活，以及跨社群的比較",
    body: `
      <p class="lede">第 5 單元談的是人們現在怎麼生活：學校與工作、飲食與健康、運動、媒體、旅遊。它也是課程要你做比較的地方。</p>
      <p>CED 為這個單元提出的核心問題：</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>圖中把巴伐利亞一座小鎮的兩天並排放在一起。在 ${de("ein Werktag")}（藍色），商店可以從 ${M.clock(M.DAYS.work.shops[0])} 營業到 ${M.clock(M.DAYS.work.shops[1])}；人們下班後享受 ${de("Feierabend")}，也就是屬於自己的夜晚，許多家庭吃 ${de("Abendbrot")}，一頓有麵包、起司和冷盤肉的冷晚餐。在 ${de("ein Sonntag")}（紅色），商店整天關門：麵包店也許早上開幾個小時，下午則留給 ${de("Kaffee und Kuchen")} 和散步。</p>
      <p>自 2006 年起，德國各邦（${de("陸地")}）自行訂定商店營業時間：柏林讓商店在平日全天候營業，而巴伐利亞的法律（自 2025 年 8 月起）仍規定 20:00 到 6:00 關門。星期日不同：《基本法》把它保留為「休息、不工作並提升精神的日子」（${de("der Arbeitsruhe und der seelischen Erhebung")}），全國幾乎每間商店都關門。</p>
      <p>建議的脈絡包括 ${M.CONTEXTS.join(', ')}。本章需要的文法：動詞放句尾的子句、情態動詞、二向介系詞和未來式。</p>
`,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "工作日和星期日",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "讀出字裡行間", sub: "故事顯示卻從不說出口的事",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely name feelings; they show them.</p>
      <p>A story written for Atlas:</p>
      ${passage(M.STORY.lines)}
      <p>Nowhere does it say that Mia and her father have made peace. But sentence 1 (lit red) shows Mia choosing, on her own, to put the phone away, and sentence 3 tells you why that matters: months of arguments at supper. Then the clues (blue) confirm it: the last piece of cheese pushed across without a word, and a song he hasn’t hummed in years.</p>
      <p>How to answer an inference question (${de("Was kann man aus dem Text schließen?")}, ${de("Was deutet … an?")}):</p>
      <ul>
        <li>Find the line the question points to, then read the lines around it.</li>
        <li>The right choice is never stated word for word, but every part of it is supported.</li>
        <li>Reject choices that go further than the text (${de("Mia gibt ihr Handy für immer ab")}) or that contradict it.</li>
      </ul>`,
    cam: { target: [ST.infer + 0.6, 2.8, 0], az: -6, el: 8, dist: 28 }, lit: 'story', look: {}, scene: 'infer',
    fig: "暗示的那一行，以及證實的那幾行",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "從兩個來源得出結論", sub: "圖表說明是什麼；音訊說明為什麼",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "穿過長條的趨勢",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示說明", sub: "步驟，以及一個步驟省略的原因",
    body: `
      <p class="lede">指示說明是一種聽力任務類型：有人解釋如何做某件事。題目會問該做什麼、按什麼順序，以及為什麼。</p>
      <p>在德國搬進公寓的人，必須登記新地址。一份為 Atlas 寫的指南，依據真實規定（《聯邦戶籍法》Bundesmeldegesetz：兩週內登記，並附上房東的確認）：</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "聽這份指引", 'announcement')}
      <p>這些指示是帶 ${de("Sie")} 的正式命令句：動詞在最前，然後是 ${de("Sie")}（${de("Buchen Sie …")}、${de("Bringen Sie … mit")}）。注意可分動詞：${de('mitbringen')} 和 ${de('mitnehmen')} 會分開，它們的字首 ${de('mit')} 落在句尾。</p>
      <p>第 ${M.STEP_INFER + 1} 步（紅色）沒有給理由。要你自己推論：${de("Meldebescheinigung")} 是地址證明，銀行、雇主或學校都會要求。像 ${de("Warum soll man die Meldebescheinigung aufbewahren?")} 這樣的題目考的正是這個。</p>
`,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "五個步驟，其中一個留給你推論",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "動詞放句尾", sub: "weil、dass、ob 把動詞送到句尾；denn 不會",
    body: `
      <p class="lede">德語按規則安排動詞的位置。在主句中，變位動詞排第二；在從屬子句中，它放到最末尾。</p>
      <p>看看圖。兩個子句共用同樣的詞；只有連接詞（藍色）改變，動詞（紅色）的位置也隨之改變：</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>從屬連接詞把動詞送到句尾：${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}。對等連接詞則不改變語序：${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}。</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")}（我想她明天會來。）</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")}（你知道這家店今天有沒有開嗎？）</li>
        <li>有兩個動詞時，變位動詞放在全句最後：${de("…, weil ich heute arbeiten muss.")}</li>
        <li>從屬子句放在最前面算作一個位置，所以主句動詞緊接著出現：${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>在日常口語中，你會聽到 ${de('weil')} 後面動詞放第二位（${de("weil ich bin müde")}）；在考試中，要把動詞寫在句尾。</p>
`,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "weil 之後，動詞滑到句尾",
  },
  {
    kicker: '5.5 · modal verbs', title: "能、必須、可以", sub: "情態動詞在第二位，不定式在最後",
    body: `
      <p class="lede">情態動詞表達許可、義務和能力，也就是規則和計畫的語言。它們有一個框架：情態動詞放第二位，不定式放句尾。</p>
      <p>這塊板子依人稱，一次變位其中三個。單數形式會改變母音，在 ${de('ich')} 和 ${de("er, sie, es")} 沒有詞尾：</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>其他的：${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}。</p>
      <p>板子下面是德國星期日的一條規定：${de(M.RULE.words.join(' ') + '.')}（${M.RULE.en}）聯邦噪音規定禁止在住宅區的星期日和假日全天使用割草機，平日則從 20:00 到 7:00 禁止。情態動詞（紅色）在第二位；不定式（藍色）在句尾等著。</p>
      <p>兩個陷阱：${de("müssen nicht")} 的意思是<i>不必</i>（${de("Am Sonntag muss man nicht arbeiten")}），而<i>不准</i>是 ${de("nicht dürfen")}。還有 ${de('möchten')}（想要）是客氣的想要方式：${de("Ich möchte einen Termin machen.")}</p>
`,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "情態動詞，一個人稱一個人稱",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "往哪裡，或在哪裡", sub: "同一個介系詞，兩個格",
    body: `
      <p class="lede">有九個介系詞可接任一個格：${M.WECHSEL.map(de).join(', ')}。由問句決定。${de('Wohin?')}（往哪裡：朝某個地方的移動）接受格；${de('Wo?')}（在哪裡：位置）接與格。</p>
      <p>圖中書飛進袋子裡，冠詞方塊（紅色）寫著 ${de('die')}：受格。等它躺在那裡之後，方塊變成藍色，寫著 ${de('der')}：與格。</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>這些動詞成對出現，一個表示放置（受格），一個表示在那裡（與格）：</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>縮合形式會隱藏格：${de("in dem")} → ${de('im')}（與格）、${de("in das")} → ${de('ins')}（受格）、${de("an dem")} → ${de('am')}。所以是 ${de("Ich gehe ins Kino")}，但 ${de("Ich bin im Kino")}。</p>
`,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "放進袋子裡，然後在袋子裡",
  },
  {
    kicker: '5.7 · the future', title: "計畫", sub: "現在式加時間詞，或 werden",
    body: `
      <p class="lede">德語談論未來，大多用現在式：由時間詞來完成這個工作。${de("Werden")} + 不定式用於預測、意圖和較遠的未來。</p>
      <p>圖中在時間軸上放了三個計畫；前兩個（藍色）用現在式，第三個（紅色）用 ${de('werden')}：</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")} 是不規則的：${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}。它佔第二位，並把不定式送到句尾，就像情態動詞：${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>要準備好的時間詞：${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}。其中一個放在最前面時，動詞緊接其後：${de("Nächstes Jahr mache ich …")}</p>
      <p>在專題問答中，一個關於未來的問題（${de("Glaubst du, dass … in zwanzig Jahren …?")}）就是邀請你展示這一點：${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>
`,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "線上的計畫",
  },
  {
    kicker: '5.8 · register in writing', title: "親愛的安娜、敬啟者", sub: "開頭和結尾決定了距離",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience. In writing, the first and last lines show it.</p>
      <p>The figure stands writer and reader nearer or farther apart for each letter:</p>
      <table class="data"><tr><th>to</th><th>opening</th><th>closing</th><th>you</th></tr>${M.SITUATIONS.map(t => `<tr><td>${t.who}</td><td lang="de">${t.open}</td><td lang="de">${t.close}</td><td lang="de">${t.you}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sehr geehrte Frau Krüger")}, ${de("Sehr geehrter Herr Krüger")}: the adjective agrees with the person.</li>
        <li>After the comma, the letter goes on with a small letter: ${de("Sehr geehrte Damen und Herren, ich interessiere mich für …")}</li>
        <li>${de("Sie")}, ${de("Ihnen")} and ${de("Ihr")} are capitalized; ${de('du')} and ${de('dich')} may be, in a letter, but need not be.</li>
        <li>No comma after the closing: ${de("Mit freundlichen Grüßen")}, then your name on the next line.</li>
      </ul>
      <p>Keep the register you started with. A formal email that slips into ${de('du')} halfway through, or signs off ${de("Tschüss")}, loses the point the register earned.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "先近，再遠",
  },
  {
    kicker: '5.9 · self-correction', title: "大聲更正口誤", sub: "發現它、說出來、說對、繼續",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "請聽：一個口誤和它的更正")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "一個口誤，和它的更正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "說話時引用來源", sub: "說出資料來源，然後使用它",
    body: `
      <p class="lede">在專題簡報和問答中，你說出名稱的研究，才是評分者可以給分的研究。口頭引用只需要一個片語。</p>
      <p>圖中每份資料來源都抬起，一條線從它連到你：</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>留意這些片語帶出的語序。${de("Laut")} 接與格並放在句首，所以動詞緊跟其後：${de("Laut Quelle 1 sind fast 30 Prozent …")}。在 ${de('dass')} 之後，動詞放到句尾：${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>要具體：${de("ein Artikel aus der „Kleinen Zeitung“")} 或 ${de("ein Interview mit einer Lehrerin aus Graz")} 比 ${de("eine Quelle")} 更能告訴聽的人什麼。然後說出它顯示了什麼，以及為什麼和你的論點有關。</p>
`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "一份資料來源，在使用時說出名稱",
  },
  {
    kicker: '5.11 · cultural comparison', title: "做一次文化比較", sub: "產品對產品，習俗對習俗，然後說為什麼",
    body: `
      <p class="lede">專題問答獎勵至少在一個回答中做文化比較。好的比較是拿同類的東西比較，然後觸及底下的觀點。</p>
      <p>圖中把 ${M.COMPARE.left} 和 ${M.COMPARE.right}，一列一列地連起來：</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>在德語中，比較需要連接詞：${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}。${de("Während")} 是從屬連接詞，所以它的動詞放最後：${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>瑞士在這方面和德國很接近。一位來自蘇黎世的學生（瑞士口音）：</p>
      ${say(M.ZURICH, "聽：蘇黎世的一個星期日", 'interview', M.ZURICH_LANG)}
      <p>要公平：${de("in meiner Gemeinde")} 或 ${de("in meiner Familie")}，而不是「在美國」。以一個觀點作結的比較（${de("Das zeigt, dass …")}）能得到文化理解分。</p>
`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "兩個星期日，一列一列相連",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "深入看專題問答", sub: "四個問題，每題 40 秒",
    body: `
      <p class="lede">在你的專題簡報之後，一位錄音中的對話者會問你四個沒見過的問題。每題播放兩遍；你回答 ${M.QA.seconds} 秒。它占 ${M.QA.points} 分，也占考試的 15%。</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>能填滿 40 秒的架構：${M.QA.shape.join(' → ')}。第一句就回答，給一個理由（${de("weil …")}，動詞放最後），一個來自你研究的例子（${de("Laut …")}），再把它連到一個觀點或你自己的社區。</p>
      <table class="data"><tr><th>評分項目</th><th>分數</th><th>怎樣得分</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>第 3 題直接要求做比較；第 4 題問的是未來，需要 ${de('werden')} 或一個 ${de('dass')} 子句。配合對話者的語體：這些問題用 ${de('du')}，所以要像對一位你認識的老師那樣回答，有禮貌，但不用 ${de("Sie")}。</p>
`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "一個問題，然後 40 秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "巴伐利亞小鎮的一個工作日：商店可以從 6:00 營業到 20:00；Feierabend，然後是 Abendbrot。時間因家庭而異。", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `一個星期日：商店依法關門。依舊的聯邦規定（許多邦仍以它為準），麵包店最多可以營業 ${M.BAKERY_SUNDAY} 小時。`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "一則為 Atlas 寫的故事。它從不說米雅和她爸爸已經和好：它是把這件事顯示出來。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推論和它的線索" : p.clue > 0.5 && p.back < 0.5 ? "暗示它的那一句" : "目前還沒有"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "圖表支持的結論：這個比例每次都在上升。報導提供了原因。", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "音訊報導：一位記者和一位來自奧地利格拉茨的學生（為 Atlas 而寫）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "登記新地址，五個正式命令句。紅色的那個把原因留給你推論。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出發的步驟", `${n} of ${M.STEPS.length}`], ['inferred', "銀行和雇主都會要求"]]; } },
  clause: { text: "兩個子句。在 denn 之後動詞仍在第二位；在 weil 之後它放到該子句的句尾。", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können、müssen、dürfen 的現在式。ich 以及 er、sie、es 沒有詞尾；單數用另一個母音。", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "一條星期日的規定：情態動詞第二位，不定式最後。", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "地點。Wohin？in die Tasche（受格）。Wo？in der Tasche（與格）。", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "書：移進袋子時用受格；躺在裡面時用與格。", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "這個句子：只有冠詞的格改變。", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "時間，從現在稍早一點到之後。", facts: () => [['present', "帶時間詞的計畫"], ['werden', "預測、意圖、較遠的未來"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "一個用 werden + 不定式的計畫。" : "一個用現在式的計畫：由時間詞讓它變成未來。", facts: () => [[q.de, q.en]] }])),
  pair: { text: "你和你的讀者。這個距離就是語體：用 du 時親近，用 Sie 時較遠。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "一個口說的句子：口誤保留（因為說出口了），更正跟在它後面。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "你的來源：一篇文章、一段訪談、一張圖表。", facts: () => [['sources', '3']] },
  speaker: { text: "你在做簡報：每個想法都附上它來源的名稱。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "一個大聲說出的引用。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `一次文化比較：${M.COMPARE.left}對照${M.COMPARE.right}，逐列相連。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "對話者（錄音）和你。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "四個問題，每題聽兩次，事先看不到。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "每個回答四十秒：大約四句話。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
