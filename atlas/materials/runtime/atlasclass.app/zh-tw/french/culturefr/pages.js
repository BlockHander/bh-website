// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "聽", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第2章", title: "語言與文化", sub: "一種語言如何承載說它的人",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "七十說成 septante 的地方",
  },
  {
    kicker: '2.1 · tu and vous', title: "語域即距離", sub: "向三位聽者提出同一個問題",
    body: `
      <p class="lede">語域指的是你對一個人有多正式，而在法語中，它內建在代名詞與動詞裡。圖中把它畫成距離。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>同一個問題，三種距離。對朋友，差距很小：${fr('tu')}、${fr("tu viens")}。對年長的鄰居，距離拉大：${fr('vous')}、${fr("vous venez")}。對校長，則又拉大，在 ${fr('vous')} 之上再加上稱謂（${fr("Madame")}）。從 ${fr('vous')} 轉為 ${fr('tu')} 是關係中的一步，法語有專門的動詞表達它：${fr('tutoyer')} 與 ${fr('vouvoyer')}。${fr(M.nb("On se tutoie ?"))} 則是請求許可去採用它。</p>
      <p>語域在你閱讀時也是證據。一篇用 ${fr('tu')}（${fr(M.nb("Tu arrives à Montréal… ?"))}）稱呼讀者的文本，是寫給年輕人或同儕的；用 ${fr('vous')}（${fr(M.nb("Madame, Monsieur, nous vous informons que…"))}）的則是正式的，常常來自企業或機構。關於預設讀者（${fr(M.nb("À qui ce texte s’adresse-t-il ?"))}）的題目，常常可以從 <i>你</i> 的形式找到答案。</p>
      <p>而且它因地而異。在魁北克，${fr('tu')} 來得比在法國早得多，即使對服務生或老師也是如此。在許多西非家庭裡，孩子對年長的親戚說 ${fr('vous')}，以表示尊敬。規則不是「vous 很冷淡」；而是「先聽，再配合」。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "差距就是語域",
  },
  {
    kicker: '2.2 · regional variety', title: "數過六十", sub: "法國、比利時與瑞士",
    body: `
      <p class="lede">考試中你會聽到來自許多國家的法語。數字是最容易看出差異的地方，一道聽力題可能就取決於一個數字。</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>法國以二十為基礎來構成 70 到 99：${fr('soixante-dix')} 是 60 + 10，${fr('quatre-vingts')} 是 4 × 20，${fr('quatre-vingt-dix-neuf')} 是 4 × 20 + 10 + 9。</li>
        <li>比利時與瑞士說 ${fr('septante')} 與 ${fr('nonante')}。80 說成 ${fr("Huitante")} 是瑞士的用法，而且只在沃州、瓦萊州與弗里堡州；日內瓦說 ${fr('quatre-vingts')}（板上的紅色標出與法國不同的詞）。</li>
        <li>${fr('Quatre-vingts')} 只有在後面沒有其他詞時才加 <i>s</i>：${fr("quatre-vingts ans")}，但 ${fr("quatre-vingt-deux ans")}。</li>
      </ul>
      <p>在你自己的法語裡，任何一套系統都是正確的；只要能辨認它們全部就好。比利時價格 ${fr("nonante euros")} 與巴黎的 ${fr("quatre-vingt-dix euros")} 一樣，都是 90 歐元。</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "聽聽看：布魯塞爾的一個價格", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "七十到九十九，三種說法",
  },
  {
    kicker: '2.3 · the intended audience', title: "這是寫給誰的？", sub: "一篇文章與一張圖表",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "點出讀者的那一行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "兩種觀點", sub: "一則音訊報導",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "聽這則報導", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "兩種看法，一條連線",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "一首詩中的語氣", sub: "Verlaine, Il pleure dans mon cœur",
    body: `
      <p class="lede">文學文本是一種閱讀題型：一首詩、一則故事、一幕場景。語氣題會問聲音感受到什麼，而證據在聲音與形式上，並不亞於字詞。</p>
      <p>這首詩的題詞：${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>保羅．魏爾倫（Paul Verlaine，1844–1896）於 ${M.POEM.year} 年在 ${fr(M.POEM.book)} 發表了它。第一行建立在一種回聲上：${fr("il pleure")}（它哭泣）聽起來幾乎像 ${fr("il pleut")}（它下雨）。圖中點亮了這個回聲的兩面：外面的雨（藍色）與裡面的心（紅色）。</p>
      <p>語氣是憂鬱，一種沒有原因的倦怠。說話者尋找原因卻找不到：${fr(M.nb("Quoi ! nulle trahison ?"))}（什麼！沒有背叛？），${fr("Ce deuil est sans raison")}。最後一節點出最糟的部分：${fr("la pire peine / De ne savoir pourquoi")}，最大的痛苦是不知道為什麼。短促的詩行與重複的 ${fr('cœur')} 和 ${fr('pluie')}，使這首詩聽起來像它所描寫的連綿細雨。</p>
      <p>考試用的語氣詞：${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}。</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "窗外的雨，心裡的情",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "講一個故事", sub: "場景用 imparfait，事件用 passé composé",
    body: `
      <p class="lede">法語的每個故事都同時用兩種過去式。imparfait 描繪場景；passé composé 推動情節。</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "聽這個故事", 'fr-CA')}
      <p>這是為 Atlas 寫的一段魁北克市平安夜（${fr('tourtière')}是魁北克${fr('réveillon')}的肉餡派）。在圖中的時間軸上，imparfait 是區間（藍色）：${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')}正在進行，看不到開始或結束。passé composé 是定點（紅色）：${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')}一件接一件地發生在場景之中。</p>
      <ul>
        <li><b>Imparfait</b>：背景、描寫、時間與天氣（${fr("c’était, il faisait froid")}）、正在進行的事（${fr('préparait')}）、過去的習慣。</li>
        <li><b>Passé composé</b>：依序完成的事件，尤其是在${fr("tout à coup")}之後。</li>
      </ul>
      <p>最後一句兩者兼有：${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}。她走了進來（事件）；她從巴黎來（那件事的背景）。閱讀時，這個切換告訴你動作何時開始；寫作時，用對它能展現語言運用一列所看重的多樣句型。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "區間與定點",
  },
  {
    kicker: '2.7 · the passé composé', title: "構成 passé composé", sub: "avoir 或 être，加過去分詞",
    body: `
      <p class="lede">Passé composé 由兩個詞組成：現在式的助動詞，再加過去分詞。大多數動詞用${fr('avoir')}；少數動詞用${fr('être')}。表格各列出一個，一次一個人稱。</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>用${fr('être')}時，過去分詞要像形容詞一樣與主詞一致：${fr("elle est arrivée")}、${fr("ils sont arrivés")}、${fr("elles sont arrivées")}。</li>
        <li>${fr('être')}動詞是表示來去和狀態改變的動詞：${M.WITH_ETRE.map(fr).join(', ')}；以及所有反身動詞（${fr("je me suis levée")}）。</li>
        <li>用${fr('avoir')}時，過去分詞不與主詞一致（${fr("elles ont fêté")}）；只與放在它前面的直接受詞一致（${fr("la fête qu’elles ont organisée")}）。</li>
      </ul>
      <p>Imparfait 只要一步：取現在式的${fr('nous')}形，去掉${fr('-ons')}，加上${fr("-ais, -ais, -ait, -ions, -iez, -aient")}：${M.IMPF.map(fr).join(', ')}。只有${fr('être')}是不規則的（${fr('j’étais')}）。</p>
      <table class="data"><tr><td>passé composé</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>imparfait</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>時間標記有幫助，但最終看語意：${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "慣用語", sub: "意思比字面更多的表達",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "五個慣用語，逐一看",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "一樣東西，三個說法", sub: "世界中的法語",
    body: `
      <p class="lede">法語是一種語言，卻有各地區的詞彙。考試的材料來自許多地方，所以同一樣東西在同一組的兩份材料裡可能有不同的名稱。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>三餐是個陷阱。在魁北克、比利時和瑞士，${fr("le déjeuner")}是早餐，${fr("le dîner")}是午餐；在法國則分別是午餐和晚餐。一張寫著${fr("à dîner")}的邀請，在布魯塞爾指的是中午，在巴黎指的是晚上。</p>
      <p>法語世界各地的更多詞彙：</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>地區詞彙不是錯誤：CED 要求你理解「各種目標語言的使用者」，而不是只有一種標準。自己寫作時，選定一種變體並保持一致；遇到不認識的詞，就把它描述出來（迂說法，第 1 章）。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "一列一列來",
  },
  {
    kicker: '2.10 · written conventions', title: "把它寫對", sub: "重音符號、小寫字母、空格",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "一個符號一個符號來",
  },
  {
    kicker: '2.11 · organization', title: "一篇條理分明的文章", sub: "段落與連接它們的詞",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "五個段落，逐段展開",
  },
  {
    kicker: '2.12 · integrating sources', title: "把資料來源織進去", sub: "每個來源都連到一個主張",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "連到主張的來源",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "一次文化比較", sub: "習俗與節慶",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "兩個節慶，逐列相連",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "西歐與馬格里布。法語在這裡有兩種方式說七十和九十。", facts: () => [["數字比較", `${M.NUMS.length}`]] },
  septante: { text: "Septante（70）和 nonante（90）：比利時和瑞士法語區。Huitante（80）在沃州、瓦萊州和弗里堡州使用。", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix 和 quatre-vingt-dix：法國，以二十為單位計數。魁北克和大部分法語系非洲也這樣數。", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "說話者與聆聽者：兩者之間的距離就是語體，由聆聽者是誰決定。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "法國、比利時和瑞士法語區的七十到九十九。紅色：與法國不同的詞。", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "一篇為 Atlas 寫給抵達蒙特婁的學生的文章：第一行就點出它的讀者。", facts: () => [['audience', "來求學的學生，以 tu 稱呼"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "一段為 Atlas 寫的音訊報導中的兩個觀點，以及它們共有的一點（紅色連線）。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["他們意見一致", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}：整首詩。藍色：雨；紅色：心。`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "一個夜晚在時間軸上，從平安夜的第一刻到最後一刻。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "場景，用 imparfait：正在進行的事，看不到開始或結束。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "事件，用 passé composé：已完成，依序發生。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "Passé composé：fêter 搭配 avoir，arriver 搭配 être（其過去分詞與主詞一致）。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}：逐字翻譯為「${d.lit}」。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "一樣東西，三個地方的說法：法國、魁北克和比利時。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "一個匆忙打出的問句，一次修正一個規範。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "一篇文章的段落，每段以一個連接詞開頭。", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "三個來源，各自連到它所支持的主張，並加以引用。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `一次文化比較：${M.COMPARE.left}與${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
