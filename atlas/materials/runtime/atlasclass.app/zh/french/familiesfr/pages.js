// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "家庭与社区", sub: "法语世界，以及这门课如何运作",
    body: `
      <p class="lede">AP 法语是一门交流的课程：理解你读到和听到的法语，并就真实地方的真实生活让别人听懂你的话。</p>
      <p>法语是 ${M.COUNTRIES} 个国家的官方语言，分布在五大洲。图中一次点亮一个地区：${M.REGIONS.map(r => fr(r.fr)).join(', ')}；${M.OFF_MAP.join(', ')}太小，画不出来。然后，用蓝色标出法语虽非官方语言、却是日常生活一部分的地方：马格里布（摩洛哥、阿尔及利亚、突尼斯）、马里、布基纳法索和尼日尔（它们在 2023 年到 2025 年之间把本国语言定为官方语言，并保留法语作为工作语言），以及路易斯安那。法语国家组织（Organisation internationale de la Francophonie）统计 2022 年有 ${M.SPEAKERS} 百万法语使用者。</p>
      <p>大学理事会把这门课建立在三种<b>交际模式</b>之上：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六个单元是主题，不是语法章节：${M.UNITS.join(', ')}。语法放在需要它的任务里教。这里的每一章围绕一个主题，包含它的学习目标、各种任务类型的阅读和音频，以及这些任务所需的语法。</p>
      <p>第 1 单元问：${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")}（法语社会中家庭价值观和家庭生活有哪些重要方面？）以及${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "法语使用的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "产品、习俗、观念", sub: "人们做出什么，做什么，以及为什么",
    body: `
      <p class="lede">考试中的每一道文化题都归结为课程标准精确定义的三个词。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${fr(p.fr + 's')}）：${p.def}。</li>`).join('')}</ul>
      <p>图中构建了一个来自塞内加尔的例子：新生儿的命名仪式，${fr("le baptême")}，沃洛夫语称为 ${fr('ngénte')}。<b>产品</b>（蓝色）是${M.PPP[0].eg}。<b>实践</b>：${M.PPP[1].eg}；与这个人同名的孩子是那个人的 ${fr('homonyme')}。两者之下是<b>观念</b>（红色）：${M.PPP[2].eg}。</p>
      <p>观念被画成另外两者所站立的地基，因为评分标准就是这样使用它的。在项目演示中，文化理解要拿高分，需要的例子要表明文化观念与产品或实践之间的关系。描述那碗粥得分很少；解释婴儿为什么在邻居面前取名，因为孩子属于社区，才能得分。</p>
      <p>用任何一个例子来检验自己：说出这件东西（产品）、这个习惯（实践），以及解释它们的信念（观念）。如果你只能说出前两个，你只是描述了，没有解释。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立足于一种观念的习俗",
  },
  {
    kicker: '1.2 · the main idea', title: "读出主旨", sub: "一篇文章：它讲什么，为什么写？",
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
    fig: "文章所讲的那个句子",
  },
  {
    kicker: '1.3 · supporting details', title: "支撑细节", sub: "找到题目要的那个事实",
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
    fig: "体现它的细节",
  },
  {
    kicker: '1.4 · promotional material', title: "宣传材料", sub: "一张传单：它写给谁，想要什么",
    body: `
      <p class="lede">宣传材料是四种阅读任务类型之一：广告、传单、小册子、推销或邀请人的网页。</p>
      <p>这张布鲁塞尔的传单是为 Atlas 写的（这家社区活动中心是虚构的）：</p>
      ${passage(M.FLYER.lines)}
      <p>它的目的（亮红色）在第 ${M.FLYER.purpose + 1} 行：邀请祖父母和孙辈一起做家传菜。它直接对孙辈说话，用的是 ${fr('tu')}（${fr("Ta grand-mère")}、${fr("Viens")}），举的例子是比利时的：${fr("la carbonnade")}，用啤酒慢炖的牛肉。</p>
      <p>宣传文字把细节塞进短短的行里，题目就问这些：什么时候（${fr("le samedi de 10 h à 12 h")}；法语写钟点用 ${fr("10 h")}）、多少钱（${fr('gratuit')}）、怎么报名（${fr("à l’accueil ou par téléphone")}）、有多少名额（${M.FLYER.pairs} 对）。要读小字：${fr("places limitées")}（名额有限）这样的句子，正是题目要你推断（尽早报名）的那类。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "传单想要什么",
  },
  {
    kicker: '1.5 · audio and chart', title: "音频与图表", sub: "一则广播报道，旁边有一项调查",
    body: `
      <p class="lede">音频与图表是一种听力任务类型：你先读一张图表，再听一段同一话题的音频，题目分别问它们各自，以及两者合起来。</p>
      <p>图表（一项虚构的魁北克城 ${M.SURVEY.n} 个家庭的调查）：</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>现在是报道，有一位记者和一位居民（为 Atlas 撰写；魁北克的声音）：</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>注意音频是怎样处理图表的。它把 ${M.SURVEY.rows[0][1]}% 说成了话（${fr("près de deux familles sur trois")}，差不多三分之二），并且单独指出最低的那根柱子（图中红色）：${fr("moins d’une famille sur quatre")}参加街区活动（${M.SURVEY.rows[M.CHART_KEY][1]}%）。然后居民说出了图表说不出的原因：${fr("la semaine, on travaille fort")}。</p>
      <p>魁北克法语体现在词里：${fr("le souper")} 是晚餐（在魁北克，和在比利时、瑞士一样，${fr("déjeuner, dîner, souper")} 分别是早餐、午餐、晚餐），${fr("travailler fort")} 是拼命工作，${fr('pis')} 是 ${fr('puis')}（那么）的口语形式。把多种资料结合起来的题目（${fr("Selon le tableau et l’audio, …")}）奖励的正是这一点：数字来自图表，解释来自说话的声音。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '1.6 · agreement', title: "一致关系", sub: "阴阳性和单复数，从名词向外推",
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
    fig: "名词变了，它的词随之变化",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être 和 avoir", sub: "“是”和“有”，以及法语在哪里用另一个",
    body: `
      <p class="lede">法语中最常用的两个动词，都是不规则的，而且都用在英语想不到的地方。</p>
      <p>图中的板子一次一个人称，把两个动词的现在时都变位：</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>英语说<i>是</i>的地方，法语常说<i>有</i>：</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>最典型的失误是年龄：${fr("J’ai seize ans")}，绝不是 ${fr("je suis seize")}。其他要当作整体来记的：${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}。在 ${fr('être')} 之后接职业或国籍时，法语省略冠词（${fr("Elle est avocate")}），但在 ${fr('c’est')} 之后则保留（${fr("C’est une avocate")}）。</p>
      <p>${fr("On")}（泛指人们，或者在交谈中指我们）用第三人称单数：${fr("on est")}、${fr("on a")}。口语中你听到 ${fr('on')} 比 ${fr('nous')} 多得多。</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Être 和 avoir，逐个人称",
  },
  {
    kicker: '1.8 · family vocabulary', title: "家人怎么称呼", sub: "亲属，以及血缘之外的关系",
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
    fig: "从“moi”到每一位亲属",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "说出你喜欢和认为什么", sub: "aimer、adorer、détester，以及它们所接的冠词",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "听：一个带转折的观点")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "冠词跟在表示喜欢的动词后面",
  },
  {
    kicker: '1.10 · circumlocution', title: "想不起那个词的时候", sub: "迂回说法和改述",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "在那个词的位置上放一段描述",
  },
  {
    kicker: '1.11 · pronunciation', title: "发音", sub: "不发音的字母、连诵、鼻化元音",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "听")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)}，如 ${fr(b)}`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "每条规则所针对的那一部分",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "项目问答", sub: "四个问题，每个听两遍，每题40秒",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "问题越过空缺",
  },
  {
    kicker: "考试 · 选择题", title: "选择题怎么考", sub: "11 组，每组 5 题",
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
    fig: "一段材料，五个问题",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋世界：欧洲、非洲和美洲。法语从法国和比利时出发，通过殖民帝国传到北美、加勒比、非洲和印度洋。", facts: () => [["官方语言的地方：", `${M.COUNTRIES} countries`], ["使用者（法语国家组织，2022 年）", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "没有官方地位却用于日常生活的法语：在马格里布，它是学校、商业和媒体的语言；马里、布基纳法索和尼日尔把它保留为工作语言；在路易斯安那，它是传承语言，在法语沉浸式学校里教授。", facts: () => [['places', "摩洛哥、阿尔及利亚、突尼斯、马里、布基纳法索、尼日尔、路易斯安那"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.fr}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "一篇为 Atlas 写的文章。主旨是第 2 句，不是第 1 句；其余是体现它的细节。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨及其细节" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "还没有"]]; } },
  flyer: { text: "一张为 Atlas 写的传单：宣传材料。它的目的句是邀请；小字行里有题目要问的细节。", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit（免费）"]] },
  chart: { text: `一项 ${M.SURVEY.n} 个家庭的调查（虚构）：他们星期天做什么。可以多选，所以柱子加起来超过 100%。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "报道单独指出的一行：街区活动，参加的家庭不到四分之一。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音频资料：一位记者和一位居民，为 Atlas 撰写，用魁北克法语朗读。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "一个句子化作词牌。名词（蓝色）决定性和数；冠词和形容词在两者上都与它一致，动词只在数上一致。钉子：先是性，再是数；红色是阴性或复数。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "être 和 avoir 的现在时。avoir 还用于表示年龄、饥饿、口渴、冷、需要和害怕：j’ai seize ans，j’ai faim。", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "一个三代同堂的家庭：祖父母在后排，然后是他们的子女，再是孙辈。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "从“moi”到某位亲属的关系，按说话者的叫法命名。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "用 adorer 表达一个观点。表示喜欢的动词谈的是整个这类东西，所以冠词是 le、la 或 les，不是 des。", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "迂回表达：句子继续说下去，在那个词的位置上放一段描述。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `说话者想不起来的词（“${M.GAP.missing}”）。换成英语就丢了这一分；描述它就保住了。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["那一部分", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "对话者（录音）和你。每个问题听两遍；你有40秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "这四个问题，事先从没见过。至少有一个会请你做文化比较。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一组的资料：阅读部分是一篇文本（文章、图表、文学文本、广告），听力部分是一段录音。", facts: () => [["考试中的组数", `${M.EXAM.sets}`]] },
  five: { text: "每组五道题，全部用法语，按资料的顺序排列。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
