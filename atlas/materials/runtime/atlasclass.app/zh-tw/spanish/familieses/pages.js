// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第 1 章", title: "家庭與社區", sub: "西語世界，以及這門課如何進行",
    body: `
      <p class="lede">AP 西班牙語是一門溝通的課程：理解你讀到和聽到的西班牙語，並讓別人理解你，談的是真實地方的真實生活。</p>
      <p>西班牙語在 ${M.COUNTRIES} 個國家和波多黎各是官方語言。圖中一次點亮一個地區：${M.REGIONS.map(r => es(r.es)).join(', ')}。這門課要你把這些地方當作社群來認識，而不是一張清單：人們做什麼、怎麼做，以及為什麼。</p>
      <p>College Board 把這門課建立在三種<b>溝通模式</b>上：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六個單元是主題，不是文法章節：${M.UNITS.join(', ')}。文法在任務需要時才教，CED 還明確指出這門課「力求不為了文法正確而犧牲溝通」。這裡每一章取一個主題、它的學習目標、各種題型的閱讀和聽力，以及這些任務需要的文法。</p>
      <p>第 1 單元的問題是：${es("¿Qué constituye una familia en las sociedades hispanohablantes?")}（在西語社會中，什麼構成一個家庭？），以及家庭和社區如何經歷當今的世界。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "說西班牙語的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "產品、習俗、觀念", sub: "人們製造什麼、做什麼，以及為什麼",
    body: `
      <p class="lede">考試中每一道文化題，都歸結到 CED 精確定義的三個詞。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${es(p.es + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>圖中建構了一個例子。<b>產物</b>（product）是漫長的星期天午餐和其中的菜餚（藍色）。<b>習俗</b>（practice）是 ${es("la sobremesa")}：盤子都空了很久，一家人仍留在桌邊聊天。兩者的底下是<b>觀點</b>（perspective，紅色）：${M.PPP[2].eg}。</p>
      <p>觀點被畫成另外兩者所站的地面，因為評分指引正是這樣使用它。在 Project Presentation 中，文化理解拿高分，需要「說明具體的文化產物或習俗」與觀點的關係。只描述 paella 得分很少；說明午餐持續四個小時是因為大家看重相聚的時光，才能得分。</p>
      <p>你可以用任何例子來測試自己：說出那件東西（產物）、那個習慣（習俗），以及解釋它們的信念（觀點）。如果只說得出前兩項，你只是描述，而不是解釋。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在觀念之上的習俗",
  },
  {
    kicker: '1.2 · the main idea', title: "讀出主旨", sub: "一篇文章：它在談什麼，為什麼寫它？",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es("¿Cuál es la idea principal del artículo?")}, ${es("¿Cuál es el propósito del artículo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es("«Aquí nadie está solo»")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "這篇文章所談的那一句",
  },
  {
    kicker: '1.3 · supporting details', title: "支持的細節", sub: "找出題目問的那個事實",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es("Según el artículo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es("¿Quién ayuda a los niños con la tarea?")} The article says ${es("los deberes")}; the question says ${es("la tarea")}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es("¿Cómo pagan los gastos de la casa?")} ${es("Se dividen entre las dos parejas")}: the two couples share them.</li>
        <li>${es("¿Cuánto dura a veces la comida del domingo?")} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es("el piso")} (apartment, Spain), ${es("el barrio")} (neighborhood), ${es("encargarse de")} (to be in charge of), ${es("la compra")} (the grocery shopping), ${es("los gastos")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "展現它的細節",
  },
  {
    kicker: '1.4 · promotional material', title: "宣傳材料", sub: "一張傳單：它寫給誰，想要什麼",
    body: `
      <p class="lede">Promotional Material 是四種閱讀題型之一：廣告、傳單、小冊子，或是用來推銷或邀請的網頁。</p>
      <p>這張傳單是為 Atlas 寫的（社區中心是虛構的）：</p>
      ${passage(M.FLYER.lines)}
      <p>它的目的（亮紅色）在第 ${M.FLYER.purpose + 1} 行：${es(M.FLYER.lines[M.FLYER.purpose])} 它邀請祖父母和孫子女一起做家傳食譜。命令式 ${es("¡Que te enseñe la receta!")}（讓她教你這道食譜！）直接對孫子女說話。</p>
      <p>宣傳文字把細節塞進簡短的句子，題目就出在這些細節之後：何時（${es("los sábados de 10:00 a 12:00")}）、多少錢（${es('gratis')}）、如何報名（${es("en la recepción o por teléfono")}）、有多少名額（${M.FLYER.pairs} 組）。注意小字：${es("plazas limitadas")}（名額有限）就是題目會要你推論的那種句子（要早點報名）。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "傳單想要什麼",
  },
  {
    kicker: '1.5 · audio and chart', title: "音訊與圖表", sub: "一則廣播報導，旁邊附一份調查",
    body: `
      <p class="lede">Audio and Chart 是一種聽力題型：你先讀一張圖表，再聽一段同一主題的音訊，題目會問每一份資料，也問兩者合起來的內容。</p>
      <p>圖表（一份虛構的調查，對象是墨西哥普埃布拉的 ${M.SURVEY.n} 個家庭）：</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>接著是報導，有一位記者和一位居民（為 Atlas 撰寫；墨西哥口音）：</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>注意音檔如何處理圖表。它把 ${M.SURVEY.rows[0][1]}% 說成文字（${es("casi dos de cada tres")}，將近三分之二），並挑出最低的長條（圖中的紅色）：${es("menos de una familia de cada cuatro")} 參加社區活動（${M.SURVEY.rows[M.CHART_KEY][1]}%）。然後居民給出圖表說不出的原因：${es("entre semana trabajamos mucho")}。</p>
      <p>結合多份資料的題目（${es("Según la tabla y el audio, …")}）考的正是這一點：數字取自圖表，解釋取自聲音。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '1.6 · agreement', title: "一致", sub: "詞性與單複數，從名詞向外擴散",
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es("el, la, los, las")}; ${es("un, una, unos, unas")}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es("el tío amable, la tía amable; los tíos amables")}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es("los abuelos")} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名詞改變；它的詞跟著改變",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser 與 estar", sub: "兩個表示「是」的動詞",
    body: `
      <p class="lede">西班牙語把英語的 <i>to be</i> 分成兩個。${es("Ser")} 說明某物是什麼；${es('estar')} 說明它在哪裡，或它此刻的狀態。</p>
      <p>這塊板子把兩個動詞都用現在式變位，一次一個人稱：</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>下面的每一對只差一個動詞，意思就跟著變：</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>陷阱在於事件。位置用 ${es('estar')}（${es("Mi abuela está en Oaxaca")}），但事件發生的地點用 ${es('ser')}：${es("La fiesta es en casa de mis tíos")}。而且有些形容詞意思會變：${es("es aburrido")}（他很無聊）、${es("está aburrido")}（他覺得無聊）；${es("es listo")}（聰明）、${es("está listo")}（準備好了）。</p>
      <p>${es("Vosotros")}（${es("sois, estáis")}）是西班牙使用的非正式複數；拉丁美洲對任何一群人都用 ${es('ustedes')}。考試中兩種你都會聽到。</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "ser 與 estar，逐人稱列出",
  },
  {
    kicker: '1.8 · family vocabulary', title: "稱呼一個家庭", sub: "親戚，以及血緣之外的連結",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es("mis padres")} (my parents), ${es("mis tíos")} (my aunts and uncles), ${es("mis hermanos")} (my brothers and sisters).</li>
        <li>${es("El padrino")} and ${es("la madrina")} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "從「yo」到每位親戚",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "說出你喜歡什麼、想什麼", sub: "gustar 以及和它相似的動詞",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "請聽：一個帶有對比的意見")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "動詞跟著被喜歡的東西",
  },
  {
    kicker: '1.10 · circumlocution', title: "當你想不到那個詞", sub: "迂說法與改寫",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "原本是那個詞的地方，換成一段描述",
  },
  {
    kicker: '1.11 · pronunciation', title: "發音與重音", sub: "五個母音與重音符號的規則",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "聽")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "跨越差距的問題",
  },
  {
    kicker: "考試 · 選擇題", title: "選擇題如何進行", sub: "十一組，每組五題",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es("¿Qué pregunta sería apropiada para…?")} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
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
  land: { text: "大西洋世界：歐洲、非洲與美洲。西班牙語自 1492 年起隨西班牙來到美洲，如今從格蘭河到火地島都說西班牙語。", facts: () => [["官方語言於", `${M.COUNTRIES} 個國家和波多黎各`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.es}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "一篇為 Atlas 寫的文章。主旨是第 2 句，不是第 1 句；其餘是展現它的細節。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨與它的細節" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "目前還沒有"]]; } },
  flyer: { text: "一張為 Atlas 寫的傳單：宣傳材料。目的句發出邀請；小字帶有題目會問的細節。", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis（免費）"]] },
  chart: { text: `一份對 ${M.SURVEY.n} 個家庭的調查（假設的）：他們星期日做什麼。可以複選，所以長條加起來超過 100%。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "報導挑出的那一列：街區活動，參加的家庭不到四分之一。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音訊資料：一位記者和一位居民，為 Atlas 撰寫，以墨西哥西班牙語錄音。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "一個句子化為方塊。名詞（藍色）決定詞性和單複數；冠詞和形容詞兩者都要一致，動詞只在單複數上一致。凸釘：先是詞性，再是單複數；紅色是陰性或複數。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "現在式的 ser 與 estar。Ser：身分、來源、特質、時間、事件發生的地點。Estar：位置、狀態、結果。", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "一個三代同堂的家庭：祖父母在後排，然後是他們的子女，再來是孫子女。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "從「yo」到一位親戚的關係，用說話者會用的稱呼。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "用 gustar 表達意見。被喜歡的東西是主詞：動詞與它一致（gusta、gustan），而不是與喜歡的人一致。", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "迂迴表達：句子繼續說下去，在該有那個詞的地方用一段描述。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `說話者缺少的那個詞（「${M.GAP.missing}」）。換成英語就失去了重點；描述它才能保住。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "對話者（錄音）與你。每個問題聽兩次；你用 40 秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四個事先沒見過的問題。至少有一個邀請你做文化比較。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一組題的來源：閱讀部分是文本（文章、圖表、文學作品、廣告），聽力部分是錄音。", facts: () => [["考試中的組數", `${M.EXAM.sets}`]] },
  five: { text: "每組五題，全部用西班牙語，依資料的順序出現。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
