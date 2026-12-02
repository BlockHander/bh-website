// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第 1 章", title: "家庭與社區", sub: "法語世界，以及這門課如何進行",
    body: `
      <p class="lede">AP 法語是一門溝通的課程：理解你讀到和聽到的法語，並讓別人理解你，談的是真實地方的真實生活。</p>
      <p>法語是 5 大洲 ${M.COUNTRIES} 個國家的官方語言。圖中一個地區一個地區地亮起：${M.REGIONS.map(r => fr(r.fr)).join(', ')}；${M.OFF_MAP.join(', ')}太小，畫不出來。接著用藍色標出法語屬於日常生活、但不是官方語言的地方：馬格里布（摩洛哥、阿爾及利亞、突尼西亞）、馬利、布吉納法索和尼日（它們在 2023 到 2025 年間把本國語言定為官方語言，並保留法語為工作語言），還有路易斯安那。國際法語組織（Organisation internationale de la Francophonie）在 2022 年統計有 ${M.SPEAKERS} million 名法語使用者。</p>
      <p>College Board 以三種<b>溝通模式</b>來建構這門課：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六個單元是主題，不是文法章節：${M.UNITS.join(', ')}。文法在需要它完成任務的地方教。這裡每一章取一個主題、它的學習目標、各題型的閱讀與音訊，以及這些任務所需的文法。</p>
      <p>第 1 單元的問題是：${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")}（法語社會中家庭價值與家庭生活的重要面向有哪些？）以及${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "法語通行的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "產品、習俗、觀念", sub: "人們製造什麼、做什麼，以及為什麼",
    body: `
      <p class="lede">考試中的每一道文化題，都歸結到 CED 精確定義的三個詞。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${fr(p.fr + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>圖中建構了一個塞內加爾的例子：新生兒的命名儀式${fr("le baptême")}，在沃洛夫語中叫做${fr('ngénte')}。<b>產品</b>（藍色）是${M.PPP[0].eg}。<b>習俗</b>：${M.PPP[1].eg}；與他同名的孩子是這個人的${fr('homonyme')}。兩者底下是<b>觀點</b>（紅色）：${M.PPP[2].eg}。</p>
      <p>觀點被畫成另外兩者站立的地面，因為評分指南就是這樣使用它的。在專題簡報中，要在文化理解上拿到最高分，需要的例子要能顯示文化觀點與產品或習俗之間的關係。只描述那碗粥得不到什麼分數；說明嬰兒在鄰居面前被取名，是因為孩子屬於社群，才拿得到這一分。</p>
      <p>拿任何例子來測試自己：說出那樣東西（產品）、那個習慣（習俗），以及解釋它們的信念（觀點）。如果你只說得出前兩個，那是描述，不是解釋。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在觀念之上的習俗",
  },
  {
    kicker: '1.2 · the main idea', title: "讀出主旨", sub: "一篇文章：它在談什麼，為什麼寫它？",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr("Quelle est l’idée principale de l’article ?")}, ${fr("Quel est le but de l’article ?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr("« Ici, personne n’est seul »")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "這篇文章所談的那一句",
  },
  {
    kicker: '1.3 · supporting details', title: "支持的細節", sub: "找出題目問的那個事實",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr("Selon l’article, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr("Qui aide les enfants à faire leurs devoirs ?")} The article says ${fr("va chercher les enfants à l’école et les aide")}; a choice might say ${fr("s’occupe des enfants après l’école")}. Both point to the grandmother.</li>
        <li>${fr("Comment paient-ils les dépenses de la maison ?")} ${fr("Elles sont partagées entre les deux couples")}: the two couples split them.</li>
        <li>${fr("Quand commence le déjeuner du dimanche ?")} ${fr("À quatorze heures")}: at 2 p.m. French schedules use the 24-hour clock, so ${fr("dix-neuf heures")} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr("le quartier")} (neighborhood), ${fr("prendre soin de")} (to take care of), ${fr("faire les courses")} (to do the grocery shopping), ${fr("les commerçants")} (shopkeepers), ${fr("les dépenses")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "展現它的細節",
  },
  {
    kicker: '1.4 · promotional material', title: "宣傳材料", sub: "一張傳單：它寫給誰，想要什麼",
    body: `
      <p class="lede">宣傳材料是四種閱讀題型之一：廣告、傳單、小冊子、推銷或邀請人的網頁。</p>
      <p>這張布魯塞爾的傳單是為 Atlas 寫的（這間社區中心是虛構的）：</p>
      ${passage(M.FLYER.lines)}
      <p>它的目的（亮紅色）在第 ${M.FLYER.purpose + 1} 行：邀請祖父母和孫子女一起烹煮家傳食譜。它用${fr('tu')}（${fr("Ta grand-mère")}、${fr("Viens")}）直接對孫子女說話，而它的例子是比利時的：${fr("la carbonnade")}，用啤酒慢燉的牛肉。</p>
      <p>宣傳文字把細節塞進短短的幾行，而題目就問這些：何時（${fr("le samedi de 10 h à 12 h")}；法語寫時間用${fr("10 h")}）、多少錢（${fr('gratuit')}）、如何報名（${fr("à l’accueil ou par téléphone")}），以及有多少名額（${M.FLYER.pairs} 組）。要讀小字：${fr("places limitées")}（名額有限）這種句子，題目會要你推論（及早報名）。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "傳單想要什麼",
  },
  {
    kicker: '1.5 · audio and chart', title: "音訊與圖表", sub: "一則廣播報導，旁邊附一份調查",
    body: `
      <p class="lede">音訊與圖表是一種聽力題型：你先讀一張圖表，再聽一段同一主題的音訊，題目分別問各自的內容，也問兩者合起來的內容。</p>
      <p>圖表（一份對魁北克市 ${M.SURVEY.n} 個家庭的假設調查）：</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>接下來是報導，有一位記者和一位居民（為 Atlas 而寫；魁北克的聲音）：</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>注意音訊如何處理圖表。它把 ${M.SURVEY.rows[0][1]}% 說成文字（${fr("près de deux familles sur trois")}，差不多三分之二），並挑出最低的那一條（圖中的紅色）：${fr("moins d’une famille sur quatre")}參加街區活動（${M.SURVEY.rows[M.CHART_KEY][1]}%）。接著居民給出了圖表給不了的原因：${fr("la semaine, on travaille fort")}。</p>
      <p>魁北克法語在字詞中顯現：${fr("le souper")}是晚餐（在魁北克，如同在比利時和瑞士，${fr("déjeuner, dîner, souper")}分別是早餐、午餐、晚餐），${fr("travailler fort")}是努力工作，${fr('pis')}是${fr('puis')}（那麼）的口語形式。結合多個來源的題目（${fr("Selon le tableau et l’audio, …")}）正好獎勵這一點：數字來自圖表，解釋來自人聲。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '1.6 · agreement', title: "一致", sub: "詞性與單複數，從名詞向外擴散",
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr("le, la, l’, les")}; ${fr("un, une, des")}. ${fr("Le")} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr("l’oncle, l’amie")}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr("-eux → -euse")} (${fr("généreux, généreuse")}), ${fr("-if → -ive")} (${fr("sportif, sportive")}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr("Nouveau")} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr("les grands-parents")}, ${fr("mes cousins")} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名詞改變；它的詞跟著改變",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être 與 avoir", sub: "是與有，以及法語在哪裡用另一個",
    body: `
      <p class="lede">法語中最常用的兩個動詞，都是不規則的，而且都用在英語想不到的地方。</p>
      <p>表格把兩者的現在式各變位一遍，一次一個人稱：</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>英語說 <i>to be</i> 的地方，法語常說 <i>to have</i>：</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>典型的失誤是年齡：${fr("J’ai seize ans")}，絕不是${fr("je suis seize")}。其他要整組學的：${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}。${fr('être')}後面接職業或國籍時，法語省略冠詞（${fr("Elle est avocate")}），但在${fr('c’est')}之後則保留（${fr("C’est une avocate")}）。</p>
      <p>${fr("On")}（泛指的人，或在對話中指「我們」）搭配第三人稱單數：${fr("on est")}、${fr("on a")}。在口語中，你聽到${fr('on')}的次數遠多於${fr('nous')}。</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Être 與 avoir，逐個人稱",
  },
  {
    kicker: '1.8 · family vocabulary', title: "稱呼一個家庭", sub: "親戚，以及血緣之外的連結",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr("mon beau-père")} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr("la famille recomposée")} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr("sa mère")} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr("mon amie, mon arrière-grand-mère")}.</li>
        <li>${fr("Le parrain")} and ${fr("la marraine")} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "從「moi」到每位親戚",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "說出你喜歡什麼、想什麼", sub: "aimer、adorer、détester，以及它們所接的冠詞",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "請聽：一個帶有對比的意見")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "冠詞跟在表示喜好的動詞後面",
  },
  {
    kicker: '1.10 · circumlocution', title: "當你想不到那個詞", sub: "迂說法與改寫",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "原本是那個詞的地方，換成一段描述",
  },
  {
    kicker: '1.11 · pronunciation', title: "發音", sub: "不發音的字母、連音、鼻化母音",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "聽")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)}如${fr(b)}`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "每條規則所指的那一段",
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "跨越差距的問題",
  },
  {
    kicker: "考試 · 選擇題", title: "選擇題如何進行", sub: "十一組，每組五題",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr("Quelle question serait appropriée pour…?")} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "大西洋世界：歐洲、非洲和美洲。法語從法國和比利時出發，經由殖民帝國傳到北美洲、加勒比海、非洲和印度洋。", facts: () => [["官方語言於", `${M.COUNTRIES} countries`], ["使用者（OIF，2022）", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "在日常生活中使用但沒有官方地位的法語：在馬格里布，它是學校、商業和媒體的語言；馬利、布吉納法索和尼日保留它作為工作語言；在路易斯安那，它是傳承語言，在法語沉浸式學校中教授。", facts: () => [['places', "摩洛哥、阿爾及利亞、突尼西亞、馬利、布吉納法索、尼日、路易斯安那"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.fr}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "一篇為 Atlas 寫的文章。主旨是第 2 句，不是第 1 句；其餘是展現它的細節。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨與它的細節" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "目前還沒有"]]; } },
  flyer: { text: "一張為 Atlas 寫的傳單：宣傳材料。目的句發出邀請；小字帶有題目會問的細節。", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit（免費）"]] },
  chart: { text: `一份對 ${M.SURVEY.n} 個家庭的調查（假設的）：他們星期日做什麼。可以複選，所以長條加起來超過 100%。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "報導挑出的那一列：街區活動，參加的家庭不到四分之一。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音訊來源：一位記者和一位居民，為 Atlas 而寫，以魁北克法語配音。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "一個句子化為方塊。名詞（藍色）決定詞性和單複數；冠詞和形容詞兩者都要一致，動詞只在單複數上一致。凸釘：先是詞性，再是單複數；紅色是陰性或複數。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "être 與 avoir 的現在式。Avoir 也用來表示年齡、飢餓、口渴、冷、需要和害怕：j’ai seize ans, j’ai faim。", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "一個三代同堂的家庭：祖父母在後排，然後是他們的子女，再來是孫子女。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "從「moi」到某位親戚的關係，用說話者會用的稱呼說出。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "一個用 adorer 的意見。表示喜好的動詞談的是整體的事物，所以冠詞是 le、la 或 les，不是 des。", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "迂迴表達：句子繼續說下去，在該有那個詞的地方用一段描述。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `說話者缺少的那個詞（「${M.GAP.missing}」）。換成英語就失去了重點；描述它才能保住。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["那一段", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "對話者（錄音）與你。每個問題聽兩次；你用 40 秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四個事先沒見過的問題。至少有一個邀請你做文化比較。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一組題的來源：閱讀部分是文本（文章、圖表、文學作品、廣告），聽力部分是錄音。", facts: () => [["考試中的組數", `${M.EXAM.sets}`]] },
  five: { text: "每組五題，全用法語，依來源的順序。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
