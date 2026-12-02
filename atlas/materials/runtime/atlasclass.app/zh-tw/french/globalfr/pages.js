// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球脈絡", sub: "自然世界、變化，以及議論文",
    body: `
      <p class="lede">最後一個單元探討世界上的大問題（氣候、能源、交通、災害、政策）如何影響法語社群，以及人們如何因應。</p>
      <p>它的核心問題：${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")}和${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")}（全球現象如何影響法語社群？個人在理解和回應這些現象時扮演什麼角色？）</p>
      <p>圖中標出六個地點，每個都連同周圍的土地亮起：</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>這個單元建議的情境是全球溝通、自然世界、歷史、政策與規劃，以及交通。它也是整門課的壓軸：它演練每一項詮釋學習目標，以及<b>議論文</b>所評分的每一項技能。這一章的後半段，從來源資料到最終定稿，建構一篇文章。</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "六個地點，一個世界",
  },
  {
    kicker: '6.1 · audio report', title: "聽兩次的音訊報導", sub: "先抓大意，再看細節與態度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>${p.name}</b>（圖中的${i ? 'red' : 'blue'}）：${p.listen}。筆記像是${p.notes.map(fr).join(', ')}。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "兩次聆聽，兩種筆記",
  },
  {
    kicker: '6.2 · article and chart', title: "文章與圖表", sub: "一條電車路線，用文字和數字說明",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "電車錯過的街區",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "連結兩個來源", sub: "文章中的一個主張，圖表中的一個數字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "每個主張連到它的數字",
  },
  {
    kicker: '6.4 · words in context', title: "你不認識的詞", sub: "讓句子來定義它",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${fr(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${fr("des mois de")} says it lasts a long time, and ${fr("rationner l’eau")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${fr("donc, c’est pourquoi, par conséquent")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${fr("mais, pourtant, en revanche")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${fr('dé-')} (undo: ${fr('défaire')}), ${fr('re-/ré-')} (again: ${fr('reboiser')}, to replant a forest), ${fr('-eur/-euse')} (a person: ${fr('vendeur')}), ${fr('-té')} (an abstract noun: ${fr('pauvreté')}), ${fr('-ment')} on an adjective (an adverb: ${fr('rapidement')}), ${fr('en-/em-')} + adjective or noun (to make or become: ${fr('enrichir')}, ${fr('embellir')}).</li>
        <li><b>Cognates, with care</b>: ${fr("la pollution")} is pollution, but ${fr('actuellement')} means currently, ${fr('éventuellement')} possibly, ${fr("une librairie")} a bookshop, and ${fr('sensible')} sensitive.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "這個詞周圍的線索",
  },
  {
    kicker: '6.5 · real conditions', title: "如果發生：si + présent", sub: "可能成真的條件",
    body: `
      <p class="lede">論證靠條件運作：如果做了這個，就會有那個。法語用${fr('si')}後面的時態標示條件有多可能。</p>
      <p><b>真實</b>條件，也就是可能發生的條件，在${fr('si')}之後用現在式，結果用未來式（或命令式，或現在式）：${fr(M.REAL.words.join(' '))}（${M.REAL.en}）圖中條件（藍色）升起，結果（紅色）跟在後面。</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")}（futur）</li>
        <li>${fr(M.SI[0].fr)}（impératif）</li>
        <li>${fr("Si on chauffe la glace, elle fond.")}（présent：總是發生的事）</li>
      </ul>
      <p>英語使用者最常犯的規則：<b>${fr('si')}之後絕不直接接未來式或條件式</b>。${fr("Si il pleuvra")}和${fr("si il pleuvrait")}都是錯的（而且${fr("si il")}要省音成${fr('s’il')}；${fr("si elle")}則不省音）。與西班牙語不同，法語在${fr('si')}之後也沒有虛擬式。在作文中，真實條件做出你能為之辯護的預測：${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "條件，然後是它的結果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "如果是那樣：si + imparfait", sub: "想像與提議",
    body: `
      <p class="lede"><b>假設</b>條件，也就是現在不成立或不太可能的條件，在${fr('si')}之後用<b>imparfait</b>，結果用<b>conditionnel présent</b>。絕不在${fr('si')}本身之後用條件式。</p>
      <p>圖中的槓桿把一個句子從真實翻成假設；先變的是條件，然後是結果：</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事實沒有變；變的是說話者看待它們的方式。第一句把更多公車當作真實的可能，第二句把它當作這座城市沒有的東西。</p>
      <ul>
        <li><b>Imparfait</b>：現在式的${fr('nous')}形去掉${fr('-ons')}，加上${fr("-ais, -ais, -ait, -ions, -iez, -aient")}（${fr("nous avons → j’avais")}；${fr("nous finissons → je finissais")}）。只有${fr('être')}是不規則的：${fr('j’étais')}。</li>
        <li><b>Conditionnel</b>：未來式詞幹加上同樣的詞尾（${fr("laisser → je laisserais")}；${fr("avoir → j’aurais")}、${fr("être → je serais")}、${fr("faire → je ferais")}、${fr("pouvoir → je pourrais")}）。</li>
      </ul>
      <p>在作文中，假設是提出建議的自然方式：${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")}這也是語言掌控一列會注意到的結構。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "一根槓桿：真實或假設",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "如果當時是那樣：si + plus-que-parfait", sub: "conditionnel passé，用於遺憾與事後之見",
    body: `
      <p class="lede">關於過去、但並未發生的條件，在${fr('si')}之後用 <b>plus-que-parfait</b>，結果用 <b>conditionnel passé</b>：${fr(M.PAST.fr)}（${M.PAST.en}）</p>
      <p>三種句型並列：</p>
      <table class="data"><tr><th>條件</th><th>si 之後</th><th>結果句</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>Conditionnel passé 是條件式的${fr('avoir')}或${fr('être')}，再加過去分詞。在 passé composé 中用${fr('être')}的動詞，在這裡也用它，而且過去分詞要與主詞一致。表格一次亮起一個人稱：</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Plus-que-parfait 的構成方式相同，只是助動詞用 imparfait：${fr("si nous avions su")}、${fr("si elle était partie")}。當過去的原因造成現在的結果時，可以混用：${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "兩個動詞，一次一個人稱",
  },
  {
    kicker: '6.8 · cohesive devices', title: "連接詞", sub: "兩個想法之間的那個詞",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="fr">${c.a} <b>${c.c}</b>${c.c.endsWith('’') ? '' : ' '}${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr("Cependant")}, ${fr('pourtant')} and ${fr('toutefois')} turn against what came before; ${fr("en revanche")} (in speech also ${fr("par contre")}) sets two things side by side.</li>
        <li>${fr("Bien que")} and ${fr('quoique')} always take the subjunctive, fact or not: ${fr("bien qu’il soit plus cher")} (although it is more expensive). ${fr("Même si")} takes the indicative: ${fr("même s’il est plus cher")}.</li>
        <li>For consequence: ${fr('donc')} inside the sentence, ${fr("par conséquent")} or ${fr("c’est pourquoi")} to open one. For sequence: ${fr("d’abord, ensuite, enfin")}; to conclude: ${fr("en conclusion, en somme")}; to give an example: ${fr("par exemple, autrement dit")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${fr("de plus")} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "同樣的子句，不同的關係",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "題目與三個來源", sub: "一段音訊、一篇文章、一張圖表",
    body: `
      <p class="lede">議論文（佔考試的 15%，10 分，55 分鐘）會給一個問題和三個持不同看法的來源，其中一個是播放兩次的音訊。你要表明立場，並用全部三個來源為它辯護。</p>
      <p>說明每年的開頭都一樣：${fr(M.INSTR)}以下是一道完整的練習題目，為 Atlas 而寫（這座城市和它的數字是虛構的）：</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>來源 1</b>，${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "聽來源 1", 'report', M.LANG, 2)}
      <p><b>來源 2</b>，${M.SOURCES[1].name}：</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>來源 3</b>，${M.SOURCES[2].name}：</p>
      ${chart}
      <p>先把三個來源都讀完再選邊，並注意各自的用途：音訊提供人聲（一位麵包師、醫生、年長居民），文章提供一個反對意見，圖表提供檢驗兩者的數字。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "三個來源，逐一發下",
  },
  {
    kicker: '6.10 · claims and evidence', title: "把主張連到來源", sub: "每個來源都用到，每個主張都有支持",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `來源 ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "每個主張連到它的證據",
  },
  {
    kicker: '6.11 · organizing the essay', title: "一段一段看這篇作文", sub: "一份示範的最終定稿",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "五個段落，逐段攤開",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "作文如何評分", sub: `${M.TOTAL} 分，分五列`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Scoring notes from the CED that change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English earns no position point, and one mostly in English earns no language-control points.</li>
        <li>Language copied straight from the sources, without paraphrase or summary, earns no language-control points: quote briefly, then say it in your own words.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written French, counts: accents (${fr("à, où, déjà, très, forêt")}), the space before ${fr(': ; ? !')} and inside ${fr('« »')}, and lower case for days, months, languages and adjectives of nationality (${fr("le lundi, en mai, le français, une ville française")}), but a capital for the people (${fr("les Français, les Québécois")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "五列，十分",
  },
  {
    kicker: "考試 · 議論文", title: "那 55 分鐘", sub: "倒數計時、聽兩次、規劃、寫作、修改",
    body: `
      <p class="lede">考試中這篇作文有 ${M.MINUTES} 分鐘。音訊播放之前，會出現 ${M.COUNTDOWN} 分鐘的倒數計時：等待時讀題目和兩份書面來源（${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")}）。</p>
      <p>圖中一個時鐘沿著一份建議的計畫走動（這是 Atlas 的分配；只有倒數計時是 College Board 的）：</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>倒數計時期間，在每份書面來源中劃線標出一個你能用的事實，和一個你必須回應的事實。</li>
        <li>把兩次聆聽用得像報導那一頁一樣：先抓大意，再看細節和說話者的態度。</li>
        <li>寫作之前先在紙上規劃：一句話的立場、三個主張、各自的來源、一個讓步。</li>
        <li>從一開始就用法語寫；從英語翻譯很花時間，也會在語言掌控一列顯現出來。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "沿著計畫走的時鐘",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋世界：歐洲、非洲和美洲，以紙雕立體呈現。", facts: () => [["已標出的地點", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "錄音沿著時間條播放兩次：第一次播放（藍色）抓大意，第二次（紅色）看細節和態度。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "第二次播放" : "第一次播放"]]; } },
  radio: { text: "音訊報導：一個薩赫爾村莊和它的菜園（為 Atlas 而寫，塞內加爾人的聲音）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "電車（假設的）通車前（紙色）後（藍色），從各街區到市中心的分鐘數。", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune：沒有車站，所以幾乎沒有變化。文章的抱怨，用一個數字說出來。", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} min`]]; } },
  tram: { text: "電車路線，把北部街區連到火車站。", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "文章中的每個主張連到印證它的圖表那一列。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "一個生字（紅色）和它的線索（藍色）：它持續多久，以及造成什麼。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "一個真實條件：si + présent，然後是 futur。它可能發生。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同一個句子，真實或假設：si + imparfait，然後是 conditionnel。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "說話者的選擇：把條件當作可能，或當作並非如此。", facts: () => [['real', "si + présent"], ['hypothetical', "si + imparfait"]] },
  conj: { text: "Conditionnel passé：條件式的 avoir 或 être，再加過去分詞（用 être 時，要一致）。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "兩個子句之間的一個連接詞：換掉它，關係就變了。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "作文題目：對它表明立場。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "三個來源：一段音訊報導（聽兩次）、一篇意見文章、一張圖表。", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "三個主張，各連到支持它的來源。每個來源至少用到一次。", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "作文的五個段落，依序排列。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `評分指南的五列，總共 ${M.TOTAL} 分。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `那 ${M.MINUTES} 分鐘：${M.COUNTDOWN} 分鐘的倒數計時，然後是一份建議的計畫。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時鐘現在的位置。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
