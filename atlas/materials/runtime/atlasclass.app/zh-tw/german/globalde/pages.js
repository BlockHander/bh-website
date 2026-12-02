// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球脈絡", sub: "一條河，六個國家，與論述文",
    body: `
      <p class="lede">最後一個單元問的是，世界上的大問題（氣候、交通、歷史、政策）如何影響德語社群，以及人們為此做了什麼。</p>
      <p>其核心問題，依 CED 所列：${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")} 和 ${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")}（全球現象如何影響德語地區，個人在理解與回應這些現象中能扮演什麼角色？）</p>
      <p>圖中追蹤一樣跨越國界的東西：${de("der Rhein")}，即萊茵河，流經 ${M.COUNTRIES} 個國家。</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>這條河本身就是一個全球脈絡：來自阿爾卑斯冰川的水、在瑞士和大海之間運送貨物的船隻、沿著它劃出的邊界。本單元建議的脈絡有全球溝通、自然世界、歷史、政策與規劃，以及交通運輸。</p>
      <p>它也是這門課的壓軸：它練習每一項詮釋性學習目標，以及<b>論述文</b>評分的每一項技能。本章的後半部會從資料來源到定稿，建構一篇文章。</p>
`,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "萊茵河，從阿爾卑斯山到大海",
  },
  {
    kicker: '6.1 · audio report', title: "聽兩次的音訊報導", sub: "先抓大意，再看細節與態度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>（圖中的${p.name === 'first play' ? 'blue' : 'red'}）：${p.listen}。筆記像是${p.notes.map(de).join(', ')}。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "兩次聆聽，兩種筆記",
  },
  {
    kicker: '6.2 · article and chart', title: "文章與圖表", sub: "一條自行車高速道路，用文字和數字來說",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cycle highways (${de("Radschnellwege")}) are a real policy in German cities: wide, nearly signal-free routes for commuters. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives the share of trips made by bike in four districts:</p>
      ${shares}
      <p>The figure draws each district’s share before (paper) and after (blue), and a commuter on the route behind. One bar barely moves: the Südstadt (red), the district the route does not reach. The chart shows a gap the article only reports as a complaint in its last line.</p>
      <p>Read the numbers in German: ${de("Prozent")}, ${de("der Anteil")} (the share), ${de("從 9% 升到 21%")} (rose from 9 to 21 percent), ${de("hat sich mehr als verdoppelt")} (more than doubled).</p>`,
    cam: { target: [ST.bike, 2.2, -1], az: -10, el: 22, dist: 50 }, lit: 'left', look: {}, scene: 'bike',
    fig: "路線沒到的那個區",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "連結兩個來源", sub: "文章中的一個主張，圖表中的一個數字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "每個主張連到它的數字",
  },
  {
    kicker: '6.4 · words in context', title: "你不認識的詞", sub: "讓句子和詞的組成部分來定義它",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${de(M.CONTEXT.words.join(' '))} The figure lights the clues (blue) around the unknown word (red): ${de("nach Wochen der")} says it lasts a long time, and ${de("das Wasser rationieren")} says what it causes. A long spell that forces water rationing: a <b>${M.CONTEXT.en}</b>.</p>
      <p>German gives you a second clue inside the word: ${de('trocken')} (dry) + ${de('-heit')} (a noun ending) is dryness. Long words are often compounds of short ones you know; read them from the end, because the last part names the thing (${de("die Wasserknappheit")}: water + scarcity, a scarcity of water).</p>
      <ul>
        <li><b>Noun endings</b>: ${de("-heit, -keit, -ung, -schaft")} make nouns (${de("die Sicherheit")}, safety; ${de("die Erwärmung")}, warming).</li>
        <li><b>Prefixes</b>: ${de('un-')} (not: ${de('unsicher')}), ${de('ver-')} often a change or a loss (${de('verschwinden')}, to disappear), ${de('-los')} without (${de('arbeitslos')}).</li>
        <li><b>Cause and contrast</b>: ${de("deshalb, darum")} link the word to its effect; ${de("aber, sondern, dagegen")} tell you it means the opposite of something you know.</li>
        <li><b>Cognates, with care</b>: ${de("das Klima")} is the climate, but ${de("das Gift")} is poison, ${de('aktuell')} means current, and ${de('eventuell')} means possibly.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 70 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "這個詞周圍的線索",
  },
  {
    kicker: '6.5 · real conditions', title: "如果發生：wenn + 現在式", sub: "以及動詞放在哪裡",
    body: `
      <p class="lede">論證靠條件運作：如果做了這件事，那件事就會隨之而來。在德語中，條件也會移動動詞，圖中顯示了這兩種移動。</p>
      <p>從兩個簡單的句子開始：${de(R.plainDe)} 用 ${de('wenn')} 連起來：</p>
      <p>${de(R.de)}（${R.en}）</p>
      <ul>
        <li><b>在 wenn 子句裡，動詞放到句尾</b>（藍色）：${de("wenn es morgen regnet")}。${de("Wenn")} 是從屬連接詞，就像 ${de("weil, dass, obwohl")}。</li>
        <li><b>整個 wenn 子句就算作句子的第一個成分</b>，所以主句以它的動詞（紅色）開頭，動詞在第二位：${de("…, sagen wir den Ausflug ab")}，絕不是 ${de("…, wir sagen den Ausflug ab")}。</li>
        <li>可分字首留在句尾：${de('absagen')} → ${de("sagen … ab")}。</li>
      </ul>
      <p>真實條件，也就是可能發生的條件，兩邊都用現在式（或用 ${de('werden')} 的未來式，或命令句）：${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} 在文章裡，真實條件能做出你可以捍衛的預測。</p>
`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "兩個子句合成一個",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "如果是這樣：Konjunktiv II", sub: "hätte、wäre、würde",
    body: `
      <p class="lede"><b>假設</b>條件，也就是現在不是事實或不太可能的條件，使用 Konjunktiv II：${de('hätte')}、${de('wäre')}，或 ${de('würde')} + 不定式。</p>
      <p>這根槓桿把一個句子從真實條件轉成假設條件；條件句的動詞改變，而在結果句中，${de('würden')} 佔第二位，不定式（紅色）則放到最末尾：</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>事實沒有變；變的是說話者對事實的看法。要知道的形式：</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>用 ${de('wäre')} 和 ${de('hätte')}，而不是 ${de("würde sein")} 或 ${de("würde haben")}；大多數其他動詞則用 ${de('würde')} + 不定式。情態動詞有各自的形式：${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}。</p>
      <p>關於過去沒有發生的條件：${de('hätte')} 或 ${de('wäre')} + 過去分詞：${de(M.PAST.de)}（${M.PAST.en}）</p>
      <p>在文章中，Konjunktiv II 是提出建議並表達禮貌的自然方式：${de("Es wäre sinnvoll, …")}、${de("Die Regierung sollte …")}、${de("Man könnte …")}。</p>
`,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "一根槓桿：真實或假設",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "屬格", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">德語有四個格，屬格是你讀到的遠比聽到的多的那一個。正式書寫和文章，會期待你在少數幾個介系詞之後使用它。</p>
      <p>在日常口語中，許多德國人說 ${de("wegen dem Regen")}（與格）。書寫時是 ${de("wegen des Regens")}：屬格。圖中把每個片語從口語翻成書面，由冠詞方塊（紅色）帶著格：</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>屬格冠詞：</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>接屬格的介系詞：${de('wegen')}（因為）、${de('trotz')}（儘管）、${de('während')}（在……期間）、${de('statt')}（代替）、${de("innerhalb, außerhalb")}（在……之內、之外）、${de('aufgrund')}（根據）。</li>
        <li>屬格也表示所屬：${de("die Ufer des Rheins")}（萊茵河的兩岸）、${de("die Zukunft der Städte")}。</li>
        <li>陽性和中性名詞加 ${de('-s')}（在 s、ß、z 之後加 ${de('-es')}：${de("des Flusses")}）。</li>
      </ul>
      <p>在文章裡，一兩個正確的屬格（${de("trotz der hohen Kosten")}）就能顯示語言掌控這一項評分所尋找的多樣句型。</p>
`,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "口語用與格，書面用屬格",
  },
  {
    kicker: '6.8 · cohesive devices', title: "連接詞與動詞", sub: "三種類型，三種語序",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. In German, choosing a connector also chooses where the verb goes.</p>
      <p>The figure changes one connector in each sentence, and the verb (red) moves:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="de">${c.aDe}</td><td lang="de">${c.bDe}</td><td>${c.rule}</td></tr>`).join('')}</table>
      <p>Every connector belongs to one of three kinds:</p>
      <table class="data">${M.KINDS.map(k => `<tr><td>${k.kind}</td><td lang="de">${k.words.join(', ')}</td><td lang="de">${k.eg}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Deshalb")} and ${de('trotzdem')} are adverbs: they take the first place themselves, so the verb follows at once.</li>
        <li>${de("Weil")} and ${de('obwohl')} open a subordinate clause: a comma before, the conjugated verb last.</li>
        <li>${de("Denn")} and ${de('weil')} both mean because, but only ${de('weil')} moves the verb.</li>
        <li>For sequence: ${de("erstens, zweitens, schließlich")}; to conclude: ${de("zusammenfassend, insgesamt")}; to give an example: ${de("zum Beispiel, das heißt")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${de('außerdem')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.6], az: 0, el: 46, dist: 40 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "連接詞移動動詞",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "題目與三個來源", sub: "一段 Hörtext、一篇 Artikel、一張 Infografik",
    body: `
      <p class="lede">論述文（占考試的 15%，10 分，55 分鐘）會給一個問題和三份觀點不同的資料來源，其中一份是聽兩遍的音訊。你要表明立場，並用這三份來捍衛它。</p>
      <p>一道完整的練習題，為 Atlas 以 CED 的形式寫成（測試路段及其數字是虛構的；高速公路大部分路段沒有一般速限，只有建議的 130 km/h，這點是真的）：</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>，${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "聽 Quellenmaterial 1", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>，${M.SOURCES[1].name}：</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>，${M.SOURCES[2].name}：</p>
      ${chart}
      <p>選邊之前先把三份都讀完，並注意各自的用途：音訊提供各種聲音（通勤者、警察、汽車俱樂部），文章提供一種反對意見，圖表提供檢驗兩方的數字。</p>
`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "三個來源，逐一發下",
  },
  {
    kicker: '6.10 · claims and evidence', title: "把主張連到來源", sub: "每個來源都用到，每個主張都有支持",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "每個主張連到它的證據",
  },
  {
    kicker: '6.11 · organizing the essay', title: "一段一段看這篇作文", sub: "一份示範的最終定稿",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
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
        <li>A qualified or conditional position (‘It depends…’) can still earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English, or in any language other than German, earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written German, counts:</p>
      <ul>
        <li>Every noun takes a capital: ${de("die Stadt, das Tempolimit, die Sicherheit")}; so does the formal ${de("Sie")}.</li>
        <li>Umlauts and ${de('ß')} (${de("größer, außerdem, Straße")}); if a keyboard lacks them, ${de("ae, oe, ue, ss")} are the accepted spellings.</li>
        <li>A comma before every subordinate clause: ${de("…, dass …")}, ${de("…, weil …")}, ${de("…, wenn …")}.</li>
        <li>Quotation marks ${de('„so“')}, and verbs in their places: second in a main clause, last in a subordinate one.</li>
      </ul>
      <p>Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "五列，十分",
  },
  {
    kicker: "考試 · 議論文", title: "那 55 分鐘", sub: "倒數計時、聽兩次、規劃、寫作、修改",
    body: `
      <p class="lede">考試中，文章有 ${M.MINUTES} 分鐘。音訊播放前會出現 ${M.COUNTDOWN} 分鐘的倒數計時；說明（用德語）會要你在等待時閱讀說明、題目和書面資料來源（${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")}）。</p>
      <p>圖中讓時鐘沿著一份建議的計畫走（這是 Atlas 的分配；只有倒數計時是 College Board 的）：</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>倒數計時期間，在每份書面資料來源中，標出一個你可以用的事實，以及一個你得回應的事實。</li>
        <li>兩次聽音訊就像報導那一頁一樣：先抓大意，再聽細節和說話者的態度。</li>
        <li>動筆之前先在紙上規劃：一句話的立場、三個論點、每個論點各一份資料來源、一個讓步。</li>
        <li>從一開始就用德語寫；從英語翻譯既花時間，又會留下英語語序，讓動詞放錯位置。</li>
      </ul>
`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "沿著計畫走的時鐘",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "瑞士（die Schweiz）", Austria: "奧地利（Österreich）", Germany: "德國（Deutschland）", France: "法國（Frankreich）", Netherlands: "荷蘭（die Niederlande）" };
export const PLATES = {
  land: { text: "紙雕地形的中歐和西歐。", facts: () => [["萊茵河沿岸的國家", `${M.COUNTRIES}`]] },
  rhine: { text: "萊茵河，從瑞士阿爾卑斯山的源頭，穿過康斯坦茨湖，沿著法德邊界，橫越德國和荷蘭，流入北海。", facts: s => [["目前在", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["瑞士", "奧地利", "德國", "法國", "荷蘭"].map(c => [`c${c}`, { text: `${NAME[c]}：萊茵河沿岸的一個國家。`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["亮起的國家", s.has.length ? s.has.join(', ') : "列支敦斯登，太小，放不進地圖的方塊"]] }])),
  plays: { text: "錄音沿著時間條播放兩次：第一次播放（藍色）抓大意，第二次（紅色）看細節和態度。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "第二次播放" : 'first play']]; } },
  radio: { text: "音訊報導：一個夏季用水來自冰川的山村（為 Atlas 而寫，瑞士人的聲音）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "自行車高速道路啟用前（紙色）和啟用後（藍色），各區騎單車出行的比例（虛構）。", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "南城區：路線沒有到達那裡，所以幾乎沒有變化。文章的抱怨，用一個數字表示。", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "自行車高速道路：寬闊，幾乎沒有紅綠燈，從北邊各區通往中央車站。", facts: () => [['length', "12 km"]] },
  ties: { text: "文章中的每個主張連到印證它的圖表那一列。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "一個生字（紅色）和它的線索（藍色）：它持續多久，以及造成什麼。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "一個真實條件。在 wenn 子句裡，動詞放到句尾；這個子句佔了第一位，所以主句以它的動詞開頭。", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "同一個句子，真實或假設：條件句用 hätten，結果句用 würden 放第二位，不定式放最後。", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "說話者的選擇：把條件當作可能，或當作並非如此。", facts: () => [['real', "wenn + 現在式"], ['hypothetical', "wenn + Konjunktiv II"]] },
  genitive: { text: "書寫時接屬格的介系詞；冠詞帶著格。", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "兩個句子，各換掉一個連接詞。Deshalb 佔第一位，所以動詞緊跟其後；weil 引導從屬子句，所以動詞放最後。", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "作文題目：對它表明立場。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "三個來源：一段音訊報導（聽兩次）、一篇意見文章、一張圖表。", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "三個主張，各連到支持它的來源。每個來源至少用到一次。", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "作文的五個段落，依序排列。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `評分指南的五列，總共 ${M.TOTAL} 分。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `那 ${M.MINUTES} 分鐘：${M.COUNTDOWN} 分鐘的倒數計時，然後是一份建議的計畫。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時鐘現在的位置。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
