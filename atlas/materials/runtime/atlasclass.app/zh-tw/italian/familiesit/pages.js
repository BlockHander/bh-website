// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第 1 章", title: "家庭與社區", sub: "義大利語世界，以及這門課如何進行",
    body: `
      <p class="lede">AP 義大利語是一門溝通的課程：理解你讀到與聽到的義大利語，並讓別人理解你，談的是真實地方的真實生活。</p>
      <p>義大利語是 ${M.OFFICIAL.length} 個國家的官方語言：${M.OFFICIAL.join(', ')}。在瑞士，它是四種國家語言之一，通行於提契諾，以及格勞賓登州的義大利語山谷。它也是伊斯特拉（斯洛維尼亞與克羅埃西亞）的共同官方語言，那裡有一個歷史悠久的義大利社群。而且它還隨人遠行：1870 年代到 1970 年代之間離開義大利的家庭，把它帶到了阿根廷、巴西、美國、加拿大與澳洲。</p>
      <p>圖中一次亮起義大利語世界的一個區域：${M.AREAS.map(a => it(a.it)).join(', ')}，${M.MICRO.map(p => it(p.it)).join(' and ')} 以藍色圖釘標出。義大利本身有 ${M.REGIONS_IT} 個大區，而 ${it("il Nord")} 與 ${it("il Sud")} 之間的差異（食物、口音、工作，甚至一天的節奏）是閱讀文本一再回到的主題。</p>
      <p>College Board 把這門課建立在三種<b>溝通模式</b>上：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六個單元是主題，不是文法章節：${M.UNITS.join(', ')}。文法在能為任務服務的地方教。這裡的每一章都取一個主題、它的學習目標、各種題型的閱讀與音訊，以及這些任務所需要的文法。</p>
      <p>單元 1 問的是：${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")}（在說義大利語的社會裡，什麼構成一個家庭？）以及 ${it("Come vivono il mondo di oggi le famiglie e le comunità?")}（家庭與社群如何經歷當今的世界？）</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "義大利語通行之處",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "產品、習俗、觀念", sub: "人們製造什麼、做什麼，以及為什麼",
    body: `
      <p class="lede">考試中的每一道文化題，都歸結為 CED 精確定義的三個詞。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${it(p.it)}): ${p.def}.</li>`).join('')}</ul>
      <p>圖中建構了一個例子，${it("il pranzo della domenica")}。<b>產品</b>是這一餐和它的各道菜（藍色），依義大利餐的順序排列：</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p><b>實踐</b>是這場聚會：孩子、孫子，常常還有阿姨和堂表兄弟姊妹，圍坐在祖父母的餐桌旁，咖啡喝完後仍久久不散。在這兩者之下的是<b>觀點</b>（紅色）：${M.PPP[2].eg}。</p>
      <p>觀點被畫成另外兩者所站立的地面，因為評分指引就是這樣使用它的。在專題報告中，文化理解要拿到最高分，需要的例子必須解釋產品或實踐如何與觀點相關。只說出千層麵的名字得不到多少分；解釋午餐為什麼持續整個下午，因為星期日屬於家人，才能得分。</p>
      <p>用任何一個例子來測試自己：說出那件東西（產品）、那個習慣（實踐），以及解釋兩者的信念（觀點）。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在觀念之上的習俗",
  },
  {
    kicker: '1.2 · the main idea', title: "讀出主旨", sub: "一篇文章：它在談什麼，為什麼寫它？",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it("Qual è l’idea principale dell’articolo?")}, ${it("Qual è lo scopo dell’articolo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it("Lontani ma vicini")}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it("tornare giù")} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "這篇文章所談的那一句",
  },
  {
    kicker: '1.3 · supporting details', title: "支持的細節", sub: "找出題目問的那個事實",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it("Secondo l’articolo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it("Come resta in contatto Giulia con sua madre?")} The article says ${it("in videochiamata")}, every evening after dinner.</li>
        <li>${it("Che cosa riceve Giulia ogni mese?")} A parcel (${it("un pacco")}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it("Dove passa l’estate la famiglia?")} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it("tre settimane")} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it("il legame")} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it("fatto in casa")} (homemade), ${it("il napoletano")} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "展現它的細節",
  },
  {
    kicker: '1.4 · promotional material', title: "宣傳材料", sub: "一張傳單：它寫給誰，想要什麼",
    body: `
      <p class="lede">宣傳素材是四種閱讀題型之一：一則廣告、一張傳單、一本小冊子、一個推銷或邀請的網頁。</p>
      <p>這張傳單是為 Atlas 寫的（活動是虛構的；聖薩爾瓦里奧是杜林的一個真實街區）：</p>
      ${passage(M.FLYER.lines)}
      <p>它的目的（紅色亮起）在第 ${M.FLYER.purpose + 1} 行：${it(M.FLYER.lines[M.FLYER.purpose])} 它邀請鄰居帶一道家常菜，在街上同一張長桌上一起吃飯。命令式 ${it('porta')} 和 ${it('siediti')} 像義大利廣告通常做的那樣，以 ${it('tu')} 稱呼讀者。</p>
      <p>宣傳文本把細節塞進短短幾行，而題目就針對這些細節：何時（${it("domenica, dalle 12:30 alle 17:00")}）、多少錢（${it('gratuita')}，免費）、如何參加（${it("prenotazione obbligatoria")}，須預約，9 月 10 日前）、有多少名額（${M.FLYER.seats}），以及下雨怎麼辦（${it("in caso di pioggia")}：學校體育館）。題目也可能要你做推論：預約期限與固定的座位數都在說「早點預約」。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "傳單想要什麼",
  },
  {
    kicker: '1.5 · audio and chart', title: "音訊與圖表", sub: "一則廣播報導，旁邊附一份調查",
    body: `
      <p class="lede">聽力與圖表是一種聽力題型：你先讀一張圖表，再聽一份談同一主題的音訊資料，題目會問各自的內容，也問兩者合起來的內容。</p>
      <p>圖表（一項假設的調查，對象是巴里 ${M.SURVEY.n} 個有三歲以下孩子的家庭；可複選）：</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>接下來是報導，有一位記者和一位母親（為 Atlas 撰寫）：</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>注意音訊怎麼處理圖表。它把 ${M.SURVEY.rows[0][1]}% 變成文字（${it("sei famiglie su dieci")}，十個家庭裡有六個），並特別挑出低的長條（圖中的紅色）：${it("meno di una famiglia su tre")} 使用托兒所（${M.SURVEY.rows[M.CHART_KEY][1]}%）。接著母親給出圖表給不了的原因：${it("pochi posti e costa troppo")}，以及對 ${it("la nonna")} 的信任。</p>
      <p>要熟記的圖表詞彙：${it("la percentuale")}、${it("la maggioranza")}、${it("la metà")}（一半）、${it("un terzo")}、${it('aumentare')} 與 ${it('diminuire')}（上升、下降）。結合多個資料來源的題目（${it("Secondo il grafico e l’audio, …")}）要的是圖表上的數字，以及聲音所給的解釋。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '1.6 · agreement and articles', title: "一致", sub: "詞性與單複數，從名詞向外擴散",
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it("-o / -i")} (masculine) or ${it("-a / -e")} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it("il padre, i padri; la madre, le madri")}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it("simpatiche, amiche")}; the masculine often softens: ${it("simpatici, amici")}.</li>
        <li>A mixed group takes the masculine plural: ${it("i nonni")} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名詞改變；它的詞跟著改變",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere 與 avere", sub: "是與有，以及它們互換位置的地方",
    body: `
      <p class="lede">${it("Essere")}（是）與 ${it('avere')}（有）是義大利語中最常用的兩個動詞，兩者也都用來構成過去時態。這塊板子把它們的現在時逐人稱變化：</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>英語說「to be」的地方，義大利語常常說「to have」：</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>年齡、飢餓、口渴、冷、熱、害怕、有道理：${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}。</li>
        <li>${it('È')}（是）帶重音符；${it('e')}（和）不帶。${it("Ho, hai, ha, hanno")} 保留一個不發音的 <i>h</i>，以免與 ${it('o')}（或）、${it('ai')}（給這個）、${it('a')}（到）和 ${it('anno')}（年）混淆。</li>
        <li>大寫 L 的 ${it("Lei")} 是正式的「你」，與 ${it('lui')} 和 ${it('lei')} 用同一個動詞形式：${it("Lei è di Roma?")}（您是羅馬人嗎？，對不認識的成年人說）。</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere 與 avere，逐人稱",
  },
  {
    kicker: '1.8 · family vocabulary', title: "稱呼一個家庭", sub: "親戚，以及所有格何時省略冠詞",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "從 io 到每一位親戚",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "說出你喜歡什麼、想什麼", sub: "piacere，以及與它類似的動詞",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "請聽：一個帶有對比的意見")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "動詞跟著被喜歡的東西",
  },
  {
    kicker: '1.10 · circumlocution', title: "當你想不到那個詞", sub: "迂說法與改寫",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "原本是那個詞的地方，換成一段描述",
  },
  {
    kicker: '1.11 · pronunciation', title: "重音與雙子音", sub: "聲音落在哪裡，以及持續多久",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "聽")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "聽")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "重音音節，一個字一個字來",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "專題問答", sub: "四個問題，每個聽兩次，各 40 秒",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "跨越差距的問題",
  },
  {
    kicker: "考試 · 選擇題", title: "選擇題如何進行", sub: "十一組，每組五題",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it("Quale domanda sarebbe appropriato fare a…?")} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "一份資料，五個問題",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "以紙雕浮雕呈現的義大利與其鄰國。義大利語是義大利、聖馬利諾、梵蒂岡與瑞士的官方語言，在伊斯特拉為共同官方語言。", facts: () => [["官方語言於", M.OFFICIAL.join(', ')], ["義大利的大區", `${M.REGIONS_IT}（${M.SPECIAL} 個享有特別自治章程）`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "聖馬利諾與梵蒂岡：兩個說義大利語的國家，各被義大利完全包圍，小到無法畫成方塊。", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.it}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "一篇為 Atlas 寫的文章。主旨是第 2 句，不是第 1 句；它後面的句子是呈現它的細節。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨與它的細節" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "目前還沒有"]]; } },
  flyer: { text: "一張為 Atlas 寫的傳單：宣傳材料。目的句發出邀請；小字帶有題目會問的細節。", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita（免費）"]] },
  chart: { text: `一項針對 ${M.SURVEY.n} 個家庭的調查（假設的數據）：父母工作時誰照顧幼兒。可複選，所以長條加起來超過 100%。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "報導特別挑出的那一列：托兒所（asilo nido），使用的家庭不到三分之一。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音訊來源：一位記者和一位母親，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "一個句子化為方塊。名詞（藍色）決定詞性和單複數；冠詞和形容詞兩者都要一致，動詞只在單複數上一致。凸釘：先是詞性，再是單複數；紅色是陰性或複數。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Essere 與 avere 的現在時。Avere 也用來表示年齡、飢餓、口渴、冷、熱和有道理，這些地方英語說「to be」。", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "一個三代同堂的家庭：祖父母在後排，然後是他們的子女，再來是孫子女。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "從 io 到一位親戚的關係，用所有格而不加冠詞：單數的家庭名詞。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "用 piacere 表達意見。被喜歡的東西是主詞：動詞與它一致（piace、piacciono），而不是與喜歡的人一致。", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "迂迴表達：句子繼續說下去，在該有那個詞的地方用一段描述。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `說話者缺少的那個詞（「${M.GAP.missing}」）。換成英語就失去了重點；描述它才能保住。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "對話者（錄音）與你。每個問題聽兩次；你用 40 秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四個事先沒見過的問題。至少有一個邀請你做文化比較。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一組題的來源：閱讀部分是文本（文章、圖表、文學作品、廣告），聽力部分是錄音。", facts: () => [["考試中的組數", `${M.EXAM.sets}`]] },
  five: { text: "每組五個問題，全部以義大利語出題，依資料來源的順序排列。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
