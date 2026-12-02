// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>來源 ${s.key}(${s.short})。${s.who[0].toUpperCase() + s.who.slice(1)};${s.where}。</i>`;
const chartTable = `<table class="data"><tr><th>平均每日訪客</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>封街前</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>封街期間</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>變化</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>分數</th><th>證據</th><th>評析</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>時間</th><th>內容</th><th>分鐘</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "綜合論述文", sub: "第 1 題:六個來源,你的立場",
    body: `
      <p class="lede">第 1 題給你六個關於同一場辯論的來源,並要你提出對它的立場。來源是你的證據;論證必須是你自己的。</p>
      <p>圖就是這篇文章的縮影。六個來源以紙卡的形式放在桌上:四篇文本、一張圖表和一張圖片。你的<b>立場</b>是那枚紅色圖釘。每當你用一個來源來支持它,就有一條線從那張卡拉到圖釘。評分標準至少需要 ${E.minSources} 條線,而且每一條都必須繫上你自己的解釋。</p>
      <p>考試本身的描述:六個來源,其中 ${E.visual} 個是視覺資料,其中至少一個是量化資料(圖表、圖形、表格),文字來源各約 ${E.words} 個字。你必須整合至少 ${E.minSources} 個來源的材料,並發展出你自己的立場。依 CED 的說法,<b>整合</b>(synthesize)就是 “combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>這一題占 ${E.points} 分,依三個評分項目計分:項目 A,論旨(0–1);項目 B,證據與評析(0–4);項目 C,複雜度(0–1)。三篇文章合計占考試成績的 ${Math.round(100 * E.weight)}%。</p>
      <p>本章帶你用一道 Atlas 寫的題目,從第一次閱讀走到一篇完整的文章,並逐項計分:題幹、時間、閱讀與分類來源、論旨、證據與評析、引用、推理脈絡、圖表、彼此不同意的來源,以及評分標準的三個項目。</p>
`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "六個來源,一個立場",
  },
  {
    kicker: "第 1 題 · 題幹", title: "題目與它固定不變的措辭", sub: "兩個空格會變;其餘每年都相同",
    body: `
      <p class="lede">每一道整合寫作題幹都由同一個框架組成。只有兩個部分會變:主題介紹,以及你要表明立場的具體主題。</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED,第 1 題固定的題幹措辭")}
      <p>CED 自己的範例在空格中填入了土地徵收(eminent domain)(“develops your position on ${M.TOPICS[0].subject}”)和公共圖書館(“${M.TOPICS[1].subject}”)。在框架之下,題幹每年都列出相同的四項任務:一個提出站得住腳立場的論旨;來自至少三個來源的證據,以 Source A、Source B 等方式引用,或以括號中的描述引用;說明證據如何支持你的推理脈絡的評析;以及適當的文法和標點。</p>
      <p>因為框架從不改變,現在讀一次就好,把時間花在空格上。第二個空格是你的工作:接在 “develops your position on” 之後的內容,就是你的論旨必須回答的。以下是 Atlas 的範例題幹,本章其餘部分都使用它(它和它的六個來源都是虛構的):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Atlas 範例題幹")}
      <p>請注意 “develops your position on whether towns should close their main streets to cars” 要求的是什麼:一個「是」、一個「否」,或有條件的「是」或「否」,並加以論證。它不是要你說明這場辯論。</p>
`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "同一個框架,新的空格",
  },
  {
    kicker: "第 1 題 · 時間", title: "十五分鐘閱讀,四十分鐘寫作", sub: "閱讀時間,以及這篇文章的計畫",
    body: `
      <p class="lede">第二部分共 ${E.sectionMin / 60 | 0} 小時 ${E.sectionMin % 60} 分鐘,要寫三篇文章,其中包括 ${E.readingMin} 分鐘的<b>閱讀時間</b>。CED 建議每篇文章約 ${E.perEssay} 分鐘。</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} 分鐘:這一部分剛好是閱讀時間加上三篇文章。整合寫作是考試中閱讀量最大的一題(四篇約 ${E.words} 字的文本、一張圖表和一張圖片),所以閱讀時間正好用來讀它的來源。圖中把這一部分排成一條附有時鐘的緞帶,下方是第 1 題的計畫:</p>
      ${timeTable}
      <p>這是 Atlas 建議的計畫,不是規則;三篇文章之間的時間由你自己掌握。它保護的是:</p>
      <ul>
        <li><b>拿著鉛筆讀。</b>對每個來源,用幾個字記下它的主張、它對題目的立場,以及一句你可能會用到的話或一個數字。</li>
        <li><b>動筆之前先決定。</b>花五分鐘選定一個立場和三個理由,可以省下二十分鐘寫到一半才改變想法的文章。</li>
        <li><b>依評分標準重讀。</b>每個本論段落是否都引用了一個來源並加以解釋?至少三個來源是否以字母或描述加以引用?</li>
      </ul>
      <p>如果時間不夠,一個完成且附有評析的段落,比再多兩段摘要更有價值。</p>
`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "這一部分放在一個時鐘上",
  },
  {
    kicker: "第 1 題 · 閱讀來源", title: "六個來源,從最上面讀起", sub: "簡介行:誰、在哪裡、為什麼",
    body: `
      <p class="lede">題幹要你讀 “the introductory information for each source.” 這是每個來源最先要讀的東西,也是最少被善用的。</p>
      <p>每個來源開頭都有一行,告訴你是誰寫的或做的、出現在哪裡、什麼時候。那一行就是關於證據的證據。圖中每張卡片依序升起,先讀它的簡介行。Atlas 的六個來源(虛構的):</p>
      <ul>${M.SOURCES.map(s => `<li>來源 ${s.key}(${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}):${s.who};${s.where}。</li>`).join('')}</ul>
      <p>每一個都要用修辭的角度來讀:誰在說話,對誰說,對結果有什麼利害關係?CED 在這一點上說得很直接。</p>
      <ul>
        <li>有些來源比其他來源更可靠或更可信。研究過許多城鎮的規劃師(來源 C)比一位店主一季的經驗(來源 A)知道得更多;但一位店主比任何人都更了解自己的店。</li>
        <li>最有力的論證會承認並指出其來源的<b>偏見與限制</b>,並加以考量。觀光局(來源 E)希望城鎮看起來很好,而且選了夏天的一個星期六;規劃處(來源 B)則主辦了它所報告的試辦計畫。</li>
        <li>一個來源考慮其他立場的程度,反映它的<b>偏見</b>。Okafor(來源 A)從未提到訪客的消費;Lin(來源 C)則權衡了贏家與輸家。</li>
      </ul>
      <p>偏見不是丟掉一個來源的理由。它是說明這個來源能顯示什麼、不能顯示什麼的理由,而這正是評分標準所獎勵的一種評析。</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>來源 B 是一張圖表;它的數字在關於閱讀量化來源的那一頁。</p>
`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "先讀最上面一行",
  },
  {
    kicker: "第 1 題 · 來源分類", title: "支持、使情況複雜化、挑戰", sub: "每個來源站在哪裡,以及從哪裡站",
    body: `
      <p class="lede">在表明立場之前,先依一個暫定的立場為來源分類。證據和來源要麼支持、要麼補充、要麼反駁一個論旨。</p>
      <p>試試 “close Main Street” 這個立場。圖中六張卡片滑入三個堆:</p>
      <table class="data"><tr><th>堆</th><th>來源</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>中間那堆最豐富。Lin(來源 C)和 Hale(來源 D)不說是或否;他們說 <i>yes, if</i>(是,如果……)。文章就是在這些條件裡找到了除了 “it is good” 或 “it is bad” 以外可說的東西。</p>
      <p><b>立場</b>(position)和<b>觀點</b>(perspective)是不同的。Okafor(來源 A)和 Abernathy(來源 F)都挑戰封街,但觀點不同:一位擔心銷售的店主,和一位根本到不了那條街的居民。立場相同的來源,可以給你兩個不同的理由,以及兩個不同的答案。</p>
      <p>分類也在檢驗你的暫定立場。如果反對你的那一堆比你預期的更重,就改變它:CED 指出,新的證據可能需要修改論旨或推理脈絡。一篇投入討論的文章會處理已經被提出的立場,而不是忽略自己不同意的那一堆。</p>
      <p>並沒有一個必須從中論證的正確堆。一篇站得住腳的文章可以主張封街、反對封街,或附條件地封街,只要來源能提供證據。</p>
`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "三堆",
  },
  {
    kicker: "第 1 題 · 評分項目 A", title: "表明立場", sub: "項目 A,論旨:一分",
    body: `
      <p class="lede">項目 A 給一分,條件是論旨 “responds to the prompt with a thesis that presents a defensible position.” 這裡大部分失去的分數,都是以同樣三種方式失去的。</p>
      <p>圖中對同一個問題試擬了三個論旨。只有一個能讓圖釘立住。</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>評分標準的判定規則指出,如果回答出現以下情況,就不得分:</p>
      <ul>
        <li>只是重述題幹;</li>
        <li>沒有表明立場,或立場含糊、必須靠推論;</li>
        <li>模稜兩可,或只摘要別人的論證而沒有學生自己的(“some people say it’s good, some people say it’s bad”);</li>
        <li>陳述一個顯而易見的事實,而不是提出一項需要辯護的主張(“Millbrook closed Main Street for one summer.”)。</li>
      </ul>
      <p><b>站得住腳</b>(defensible)的論旨,是一位通情達理的讀者可能不同意的論旨,也是來源至少能提供最低限度證據的論旨。你不必在論旨本身引用那項證據。</p>
      <p>評分標準的其他說明,值得確切知道:</p>
      <ul>
        <li>論旨可以不止一句,只要這些句子靠得近,而且可以出現在回答的任何地方。不過還是把它放在第一段的結尾,那是讀者會去找的地方。</li>
        <li>它可以預告推理脈絡,但不一定要;論旨不必列出接下來的各點。</li>
        <li>這一分是給論旨的,不論文章其餘部分是否支持它。</li>
      </ul>
      <p>有限定的立場(“close it, but only once …”)仍然是立場,而且往往更強。完全沒有站邊的立場則不是。</p>
`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "立得住的圖釘",
  },
  {
    kicker: "第 1 題 · 證據與評析", title: "是證據,不是摘要", sub: "只有當你把來源繫到你的主張上,它才站得住",
    body: `
      <p class="lede">來源不是論證。當你解釋它顯示了什麼,以及為什麼它支持你的主張,它才成為證據。這個解釋就是<b>評析</b>(commentary)。</p>
      <p>圖中,來源 B 的線在倒下的主張下面懸著:那是摘要。接著評析(紅色的結)把它繫上,主張就立起來了。CED 說:有效運用證據,是用評析在證據與它所支持的主張之間建立邏輯關係。作者以評析把來源材料整合進自己的推理脈絡,來引入來源材料。</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "學生草稿,摘要(Atlas 撰寫)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "同樣的證據加上評析(Atlas 撰寫)")}
      <p>第二個版本做到了第一個版本沒有做到的三件事:</p>
      <ul>
        <li>它以<b>自己的主張</b>開頭,而不是以來源開頭:讀者知道這個數字為什麼在這裡。</li>
        <li>它挑出重要的<b>具體細節</b>(平日、百分比),而不是描述圖表。</li>
        <li>它最後說明了<b>這項證據對論證的意義</b>。</li>
      </ul>
      <p>一個有用的檢驗:把來源的句子遮住。如果剩下的什麼都沒說,這個段落就全是摘要。依 CED 的說法,整合需要考慮、說明並把他人的論證整合進自己的論證。</p>
`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "評析把線繫上",
  },
  {
    kicker: "第 1 題 · 引用", title: "引用來源", sub: "Source C,或括號中的描述",
    body: `
      <p class="lede">每次使用來源都需要引用,不論你是引述、轉述還是摘要它。作者必須承認他人的文字、想法、圖像和其他作品。</p>
      <p>題幹允許兩種形式:“Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” 所謂描述,就是來源清單上括號中的標籤,例如 (Lin article)。兩種都可以;選一種並一直使用。</p>
      <p>把來源引進文章的三種方式,每一種仍然要引用(圖中依序輪流展示):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li><b>引述</b>:在確切字句重要時使用:一個引人注目的短語,或是你想證明來源確實提出過的主張。引文要簡短,並嵌入你自己的句子中。</li>
        <li><b>轉述</b>:在想法比措辭更重要時使用。它仍然是來源的想法:要引用。</li>
        <li><b>摘要</b>:用一個子句帶出一個來源,然後把你的句子用在說明它的意義上。</li>
      </ul>
      <p>當有助於論證時,可以點出說話者的名字:“Okafor, who has sold hardware on Main Street for twenty-two years, …” 把簡介行變成可信度的證據。引用圖片也一樣:“the tourism office’s photograph (Source E) shows …”。</p>
      <p>評分標準在項目 B 會計算來源的數量,所以要讓你用到的每一個都看得見。沒有引用的轉述,是讀者無法計入的來源。</p>
`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "引述、轉述、摘要:都要引用",
  },
  {
    kicker: "第 1 題 · 推理脈絡", title: "至少三個來源,一條推理脈絡", sub: "一步一步通向論旨的主張",
    body: `
      <p class="lede">項目 B 獎勵<b>推理脈絡</b>(line of reasoning):一連串的主張,每一項都有證據支持,合起來通向論旨。三個來源是最低要求;推理脈絡才是目標。</p>
      <p>圖中,每項主張是通向論旨的一塊踏腳石,每塊石頭都由來自兩個來源的線撐住。來源的數量在途中達到 ${E.minSources};在每項主張都被撐住之前,推理脈絡還沒有完成。範例文章的計畫:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}:來源 ${c.src.join(' and ')}。</li>`).join('')}</ol>
      <p>整合時,作者從多個來源汲取論證,策略性地挑選最相關的資訊,並把貼切而具體的來源材料結合進自己的論證。這意味著:</p>
      <ul>
        <li><b>依主張組織,而不是依來源組織。</b>每個來源一段(“Source A says … Source B says …”)只是來源的導覽。每項主張一段,讓兩個來源對話,才是整合。</li>
        <li><b>把來源放在一起使用。</b>圖中第二塊石頭把一個挑戰這個立場的來源 (A) 和一個回應它的來源 (C) 配成一對。在同一段中互相同意、反對或限定的來源,是最清楚的整合。</li>
        <li><b>安排主張的順序。</b>計畫從支持封街的理由,到它的代價,再到回應代價的條件。每項主張都需要前一項。</li>
        <li><b>用你需要的。</b>不需要用上全部六個來源。善用三個,勝過只提到六個。</li>
      </ul>
      <p>轉折承載著這條推理脈絡:“More visitors do not mean every shop gains.” “The same is true of access.” 每一個都說明下一項主張與上一項的關係。</p>
`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "每塊石頭都被撐住",
  },
  {
    kicker: "第 1 題 · 量化來源", title: "閱讀圖表", sub: "它測量什麼,顯示什麼,以及不能顯示什麼",
    body: `
      <p class="lede">至少有一個來源是量化的:圖表、圖形或表格。要像讀文本一樣讀它:誰做的,主張什麼,以及它的數字能支持什麼、不能支持什麼。</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>依序來讀:</p>
      <ul>
        <li><b>標題和座標軸。</b>它計算的是<i>訪客</i>,即街上的人。它不測量銷售額,也不測量誰在消費。</li>
        <li><b>比較。</b>封街前與封街期間,平日和週末分開比。</li>
        <li><b>算一算。</b>平日:${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])},也就是 ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}。週末:${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])},即 ${M.pct(M.CH_PCT[1])}。週末的增加量不論以人數或百分比來看都比較大,但並不是 “double”。</li>
        <li><b>限制。</b>只有一個夏天,來自主辦試辦計畫的單位。夏天本來可能就人多;圖表也沒有對照的街道。</li>
      </ul>
      <p>然後把它當成證據來用,附上評析,並把主張控制在它所顯示的範圍內:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>過度解讀圖表(“the closure doubled business”)是誤用圖表最常見的方式。一個正確的小主張,比一個錯誤的大主張是更好的證據。</p>
`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "封街前與封街期間",
  },
  {
    kicker: "第 1 題 · 彼此不同意的來源", title: "讓步與反駁", sub: "承認屬實的部分,再用一個來源回應其餘的",
    body: `
      <p class="lede">各來源會彼此不同意,而最有力的文章會善用這一點。作者在駁斥、反駁或讓步於相反的論證與矛盾的證據時,會提高自己的可信度。</p>
      <p>CED 定義了這兩個動作:</p>
      <ul>
        <li><b>讓步</b>(concede)是承認一項對立主張的全部或一部分是正確的,同意它在不同情況下是正確的,或承認自己論證的限制。</li>
        <li><b>反駁</b>(rebut)是對一個論證及其證據提出對比的觀點,或提供另一種證據,顯示對立主張的全部或一部分無效。</li>
      </ul>
      <p>圖中來源 A 推擠你的主張,它傾斜了。你讓步一部分(楔子:<i>for most shops</i>),然後來源 C 推回去。主張再次站穩,變得更窄、更穩。</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "Atlas 撰寫:先讓步,再以來源反駁")}
      <p>要注意三件事:</p>
      <ul>
        <li>讓步是<b>具體的</b>並加以引用,而不是含糊的 “some may disagree.”</li>
        <li>反駁使用<b>另一個來源</b>,所以兩者在對話:這就是整合。</li>
        <li>主張最後是<b>有限定的</b>。論證是持續進行的論述的一部分,因此有效的論證往往避免絕對的說法;<i>most</i>、<i>often</i>、<i>only if</i> 這類修飾語把主張限制在證據所能支持的範圍內。</li>
      </ul>
`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "先讓步,再反駁",
  },
  {
    kicker: "第 1 題 · 評分項目 B", title: "項目 B,逐級而上", sub: "證據與評述：0 到 4 分",
    body: `
      <p class="lede">項目 B 占六分中的四分。每上一級都需要更多來源,而且最重要的是更好的評析。</p>
      ${rowB}
      <p>項目 B 為整篇文章計分;這裡用一個 Atlas 撰寫的段落爬上階梯,讓你看見每一級。(帶有妨礙溝通的錯誤的寫作,得不到第四分。)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0:重述論旨;沒有來源")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1:兩個來源,只有摘要")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2:三個來源;解釋過於簡化,沒有推理脈絡")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3:三個來源的具體證據支持主張;解釋了其中一部分")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4:每項證據都有解釋,段落引向下一項主張")}
      <p>從 3 到 4,證據幾乎沒變;變的是評析。3 分的段落以一句概括作結(“more customers for the town’s businesses”),而它自己的來源 C 就與之矛盾。4 分的段落解釋了每個細節,並把段落轉向下一項主張。</p>
`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "項目 B,0 到 4",
  },
  {
    kicker: "第 1 題 · 評分項目 C", title: "老練度（sophistication）", sub: "項目 C:給屬於論證一部分的複雜度一分",
    body: `
      <p class="lede">項目 C 給一分,條件是 “sophistication of thought and/or a complex understanding of the rhetorical situation.” 它由整體論證取得,而不是靠一個片語。</p>
      <p>評分標準對整合寫作的判定規則列出四種取得它的方式:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>前兩種在整合寫作中最可靠。圖中,立場位於兩個互相拉扯的來源之間(更多訪客,來源 B;沒有進入的途徑,來源 F),更廣脈絡的圓環在它們周圍擴大:公共街道是為誰而設的問題。</p>
      <p>回答在以下情況<i>不能</i>得這一分:</p>
      <ul>
        <li>嘗試放入脈絡,但主要是空泛的概括(“Throughout history, people have always loved walking”);</li>
        <li>只是暗示或略微提及其他論證;</li>
        <li>使用複雜的句子或詞彙,卻無助於論證。</li>
      </ul>
      <p>還有評分標準的一項說明:只有當複雜度是學生論證的一部分,而不只是一個片語或一處參照時,才給這一分。結論中的一個 “however” 並不是細緻入微的論證;一個由張力建立,並在每個段落都因它而有所限定的立場,才是。</p>
      <p>對一個議題的複雜性缺乏理解,會導致過度簡化。複雜度則相反:看見來源 B 中的訪客和來源 F 中的居民都是真實的,並為一條同時回應兩者的街道提出論證。它也是<b>限制</b>:說明你最好的來源不能證明什麼。</p>
`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "脈絡中的張力",
  },
  {
    kicker: "第 1 題 · 一篇完整的文章", title: "一篇範例文章與評分", sub: "Atlas 的題幹,一篇文章,逐項評分",
    body: `
      <p class="lede">一篇 Atlas 撰寫、回應 Main Street 題幹的文章,約 450 個字,這是一篇出色的 40 分鐘作答所能達到的長度。接著是逐項評分。</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "第 1 段")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "第 2 段")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "第 3 段")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "第 4 段")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "第 5 段")}
      <table class="data"><tr><th>評分項目</th><th>得分</th><th>原因</th></tr>
        <tr><td>A 論旨</td><td>1 / 1</td><td>畫底線的句子提出了一個站得住腳、有限定的立場(要封街,但必須有進入的途徑),來源支持它,讀者也可能反對它。它不是重述,也不是 “some say.”</td></tr>
        <tr><td>B 證據與評析</td><td>4 / 4</td><td>六個來源都有引用;至少需要三個。每個本論段落提出一項主張,給出具體證據(數字、引用的短語),並加以解釋。這些主張形成一條脈絡:人會來;收益不均,但可以補救;進入的途徑必須內建。</td></tr>
        <tr><td>C 複雜度</td><td>1 / 1</td><td>它全程探討各來源之間的張力(訪客對上進入途徑,Okafor 對上 Lin),指出自己最好的證據的限制(來源 B 和 E 是誰做的、何時做的),並把這場辯論放進一個更廣的問題:公共街道是為誰而設。</td></tr></table>
      <p>${M.EXAM.points} / ${M.EXAM.points}。請注意它沒有做的事:它沒有依序摘要各個來源,沒有宣稱超出圖表所顯示的內容,也從不讓一段引文後面沒有一個說明它意義的句子。</p>
`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "六個來源全數引用",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Atlas 範例題幹的六個來源,全是虛構的:四篇文本、一張圖表(來源 B)和一張圖片(來源 E)。", facts: () => [['texts', "A, C, D, F"], ['visual', "B(量化)、E"], ["至少引用", `${E.minSources}`]] },
  pin: { text: "你的立場:這篇文章所捍衛的主張。每一項證據都與它相連。", facts: () => [["評分項 A", "站得住腳的立場,1 分"]] },
  threads6: { text: "每個用作證據的來源一條線。評分標準較高的等級需要來自至少三個來源的具體證據。", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "範例文章的得分,每一分一個方塊。", facts: () => [["評分項 A", "1 / 1"], ["評分項 B", "4 / 4"], ["評分項 C", "1 / 1"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "固定的措辭:每一道整合寫作題幹的框架,每年都相同。", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "會變動的兩個空格:主題介紹(藍色),以及你的立場必須回答的具體主題(紅色)。", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `第二部分:三篇文章共 ${E.sectionMin} 分鐘,包含 ${E.readingMin} 分鐘的閱讀時間。`, facts: () => [["每篇文章", `約 ${E.perEssay} 分鐘(CED)`], ['weight', `占考試的 ${Math.round(100 * E.weight)}%`]] },
  plan: { text: "Atlas 對第 1 題的建議計畫:在閱讀時間內閱讀,然後是簡短的計畫、本論和重讀。", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時鐘,掃過這一部分。", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `來源 ${s.key},從簡介行讀起(虛構)。`, facts: () => srcFacts(s) }])),
  reading: { text: "簡介行:誰製作了這個來源,它出現在哪裡,因此可能有什麼利害關係。", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "針對暫定立場的三堆:支持、使情況複雜化、挑戰。", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "用來為來源分類的暫定立場。來源分類之後,它可能會改變。", facts: () => [['position', "close Main Street to cars"]] },
  sorted: { text: "六個來源,各依其立場放置。來源 A 和 F 立場相同,但觀點不同。", facts: () => M.SOURCES.map(s => [`來源 ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "題幹所問的問題:城鎮是否應該封閉主要街道,禁止汽車通行。", facts: () => [["回答它", "是、否,或附帶條件的是/否"]] },
  thesis: { text: "預定的論旨。重述的論旨平躺在地上;“some say, others say” 在兩個位置之間搖擺;站得住腳的立場則立著。", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["評分項 A", `${t.pts}`]]; } },
  srcB2: { text: "來源 B,規劃處的圖表,即將用作證據。", facts: () => srcFacts(S('B')) },
  claim: { text: "你的主張:你的立場的一個理由。只有當證據與它相連時,它才站得住。", facts: () => [['claim', "the closure brings people downtown"]] },
  evthread: { text: "證據。只有摘要而沒有評析,它就懸著:靠近主張,卻撐不住它。", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "以評析繫住"]] },
  commentary: { text: "評析:你對證據顯示了什麼、為什麼支持主張的解釋。", facts: () => [['CED', "在證據與主張之間建立邏輯關係"]] },
  sentence: { text: "你的句子:你自己的話承載來源的話。", facts: () => [['rule', "每次使用來源都要引用"]] },
  borrowed: { text: "來自來源的部分:引述(確切的字句)、轉述(用你的話說它的想法),或摘要(濃縮它的主要論點)。", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "引用:Source C,或括號中的描述,(Lin article)。", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "六個來源。推理脈絡用它需要的那些:至少三個。", facts: s => [["目前已引用", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "推理脈絡:三項主張,每一項通向下一項,每一項由兩個來源撐住。", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "這些主張所通向的論旨。", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "證據的線,一次一個來源。", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `來源 B(虛構):${C.title.toLowerCase()},封街前(藍)與封街期間(紅)。`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "差異,即封街期間減去封街前,以及占封街前的百分比。它測量的是訪客,不是銷售額。", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "你的主張,由一個不同意的來源檢驗。", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "來源 A 提出反駁:一位五金行老闆,試辦期間銷售額下降。", facts: () => srcFacts(S('A')) },
  concede: { text: "讓步:承認屬實的部分。主張縮小到大多數商店,而不是每一家商店。", facts: () => [['CED', "接受一項對立主張的全部或一部分"]] },
  rebut: { text: "反駁:另一個來源(Lin,來源 C)回應了其餘的反對意見。", facts: () => [['CED', "另一種證據,顯示主張的一部分無效"]] },
  stair: { text: "項目 B 如階梯:每一級是評分標準的一個等級。", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "一份作答,隨著證據與評析改善而向上爬。", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "各來源之間的張力:更多訪客(來源 B)對上到不了這條街的居民(來源 F)。", facts: () => [["項目 C 的路徑", M.ROWC[0]]] },
  pin3: { text: "你的立場,被夾在兩個來源之間,並由兩者加以限定。", facts: () => [['position', "close it, with access built in"]] },
  ctx: { text: "更廣的脈絡:這場辯論是一個更大問題的一部分。", facts: () => [["項目 C 的路徑", M.ROWC[1]]] },
};
