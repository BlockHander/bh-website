// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "家庭与社区", sub: "西班牙语世界，以及这门课如何运作",
    body: `
      <p class="lede">AP 西班牙语是一门交流的课程：理解你读到和听到的西班牙语，并让别人听懂你的话，谈的是真实地方的真实生活。</p>
      <p>西班牙语是 ${M.COUNTRIES} 个国家和波多黎各的官方语言。图中逐个地区点亮它们：${M.REGIONS.map(r => es(r.es)).join(', ')}。课程要求你把这些地方当作社区来认识，而不是当作一张名单：人们制作什么，做什么，为什么这样做。</p>
      <p>College Board 把这门课建立在三种<b>交际模式</b>之上：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>这六个单元是主题，而不是语法章节：${M.UNITS.join(', ')}。语法在任务需要时才教，CED 也明确说，这门课“力求不为语法准确而牺牲交流”。这里每一章取一个主题，包括它的学习目标、各类任务的阅读和音频，以及这些任务所需的语法。</p>
      <p>第 1 单元问：${es("¿Qué constituye una familia en las sociedades hispanohablantes?")}（在西班牙语社会里，什么构成一个家庭？），以及家庭和社区如何经历当今世界。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "说西班牙语的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "产品、习俗、观念", sub: "人们做出什么，做什么，以及为什么",
    body: `
      <p class="lede">考试里的每一道文化题，都归结为 CED 精确定义的三个词。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${es(p.es + 's')}）：${p.def}。</li>`).join('')}</ul>
      <p>图中搭起了一个例子。<b>产品</b>是漫长的周日午餐和其中的菜肴（蓝色）。<b>实践</b>是 ${es("la sobremesa")}：盘子空了很久之后，一家人还坐在桌边聊天。在这两者之下是<b>观点</b>（红色）：${M.PPP[2].eg}。</p>
      <p>观点被画成另外两者站立的地面，因为评分指南就是这样用它的。在项目展示中，文化理解的最高分需要这样的例子：它们“解释具体的文化产品或习俗”如何与观点相关。描述一道海鲜饭得分不多；解释这顿饭为什么要吃四个小时，因为人们珍视在一起的时间，才能得分。</p>
      <p>可以用任何一个例子来检验自己：说出这件东西（产品）、这个习惯（实践），以及解释它们的信念（观点）。如果你只能说出前两个，那你只是描述了，没有解释。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立足于一种观念的习俗",
  },
  {
    kicker: '1.2 · the main idea', title: "读出主旨", sub: "一篇文章：它讲什么，为什么写？",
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
    fig: "文章所讲的那个句子",
  },
  {
    kicker: '1.3 · supporting details', title: "支撑细节", sub: "找到题目要的那个事实",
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
    fig: "体现它的细节",
  },
  {
    kicker: '1.4 · promotional material', title: "宣传材料", sub: "一张传单：它写给谁，想要什么",
    body: `
      <p class="lede">宣传材料是四种阅读任务类型之一：广告、传单、小册子、推销或邀请的网页。</p>
      <p>这张传单是为 Atlas 写的（社区中心是虚构的）：</p>
      ${passage(M.FLYER.lines)}
      <p>它的目的（红色）在第 ${M.FLYER.purpose + 1} 行：${es(M.FLYER.lines[M.FLYER.purpose])} 它邀请祖父母和孙辈一起做家传的菜谱。命令句 ${es("¡Que te enseñe la receta!")}（让她教你这道菜谱！）直接对孙辈说话。</p>
      <p>宣传文本把细节塞进短短的几行里，题目就从这些细节里出：何时（${es("los sábados de 10:00 a 12:00")}）、多少钱（${es('gratis')}）、如何报名（${es("en la recepción o por teléfono")}）、有多少名额（${M.FLYER.pairs} 对）。要读小字：${es("plazas limitadas")}（名额有限）就是题目要你推断的那类句子（早点报名）。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "传单想要什么",
  },
  {
    kicker: '1.5 · audio and chart', title: "音频与图表", sub: "一则广播报道，旁边有一项调查",
    body: `
      <p class="lede">音频与图表是一类听力任务：你先看一幅图表，再听同一主题的一段音频材料，题目分别问到两者，也问到两者合起来的信息。</p>
      <p>图表（对墨西哥普埃布拉 ${M.SURVEY.n} 个家庭的一项假设性调查）：</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>现在是报道，由一位记者和一位居民出场（为 Atlas 撰写；墨西哥口音）：</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>注意音频是怎样处理图表的。它把 ${M.SURVEY.rows[0][1]}% 说成了文字（${es("casi dos de cada tres")}，差不多三分之二），并单独点出了最低的那根柱子（图中为红色）：${es("menos de una familia de cada cuatro")} 参加街区活动（${M.SURVEY.rows[M.CHART_KEY][1]}%）。然后居民给出了图表给不出的原因：${es("entre semana trabajamos mucho")}。</p>
      <p>综合多份材料的题目（${es("Según la tabla y el audio, …")}）正好考这一点：数字来自图表，解释来自说话人。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '1.6 · agreement', title: "一致关系", sub: "阴阳性和单复数，从名词向外推",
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
    fig: "名词变了，它的词随之变化",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser 与 estar", sub: "表示“是”的两个动词",
    body: `
      <p class="lede">西班牙语把英语的 <i>to be</i> 分成了两个。${es("Ser")} 说明某物是什么；${es('estar')} 说明它在哪里，或者此刻怎么样。</p>
      <p>这块表把两者的现在时按人称逐个变位：</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>下面这些成对的句子只差一个动词，意思也随之改变：</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>陷阱是事件。位置用 ${es('estar')}（${es("Mi abuela está en Oaxaca")}），但事件发生的地点用 ${es('ser')}：${es("La fiesta es en casa de mis tíos")}。还有一些形容词会改变意思：${es("es aburrido")}（他很无聊）、${es("está aburrido")}（他觉得无聊）；${es("es listo")}（聪明）、${es("está listo")}（准备好了）。</p>
      <p>${es("Vosotros")}（${es("sois, estáis")}）是西班牙使用的非正式复数；拉丁美洲对任何群体都用 ${es('ustedes')}。这两种你在考试中都会听到。</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "ser 与 estar，逐个人称",
  },
  {
    kicker: '1.8 · family vocabulary', title: "家人怎么称呼", sub: "亲属，以及血缘之外的关系",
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
    fig: "从“yo”到每一位亲人",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "说出你喜欢和认为什么", sub: "gustar，以及与它相似的动词",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "听：一个带转折的观点")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "动词跟随被喜欢的事物",
  },
  {
    kicker: '1.10 · circumlocution', title: "想不起那个词的时候", sub: "迂回说法和改述",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "在那个词的位置上放一段描述",
  },
  {
    kicker: '1.11 · pronunciation', title: "发音与重音", sub: "五个元音和重音符规则",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "听")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
    fig: "重读音节,逐词来看",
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "问题越过空缺",
  },
  {
    kicker: "考试 · 选择题", title: "选择题怎么考", sub: "11 组，每组 5 题",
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
    fig: "一段材料，五个问题",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋世界：欧洲、非洲和美洲。西班牙语从 1492 年起随西班牙来到美洲，如今从格兰德河一直说到火地岛。", facts: () => [["官方语言的地方：", `${M.COUNTRIES} 个国家和波多黎各`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.es}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "一篇为 Atlas 写的文章。主旨是第 2 句，不是第 1 句；其余是体现它的细节。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨及其细节" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "还没有"]]; } },
  flyer: { text: "一张为 Atlas 写的传单：宣传材料。它的目的句是邀请；小字行里有题目要问的细节。", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis（免费）"]] },
  chart: { text: `一项 ${M.SURVEY.n} 个家庭的调查（虚构）：他们星期天做什么。可以多选，所以柱子加起来超过 100%。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "报道单独指出的一行：街区活动，参加的家庭不到四分之一。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音频材料：一位记者和一位居民，为 Atlas 撰写，用墨西哥西班牙语播出。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "一个句子化作词牌。名词（蓝色）决定性和数；冠词和形容词在两者上都与它一致，动词只在数上一致。钉子：先是性，再是数；红色是阴性或复数。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "现在时的 ser 和 estar。Ser：身份、来源、特征、时间、事件发生的地点。Estar：位置、状态、结果。", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "一个三代同堂的家庭：祖父母在后排，然后是他们的子女，再是孙辈。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "从“yo”到某一位亲人的关系，按说话人的叫法来称呼。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "用 gustar 表达意见。被喜欢的事物是主语：动词与它一致（gusta、gustan），而不是与喜欢它的人一致。", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "迂回表达：句子继续说下去，在那个词的位置上放一段描述。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `说话者想不起来的词（“${M.GAP.missing}”）。换成英语就丢了这一分；描述它就保住了。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "对话者（录音）和你。每个问题听两遍；你有40秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "这四个问题，事先从没见过。至少有一个会请你做文化比较。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一组的资料：阅读部分是一篇文本（文章、图表、文学文本、广告），听力部分是一段录音。", facts: () => [["考试中的组数", `${M.EXAM.sets}`]] },
  five: { text: "每组五道题，全部用西班牙语，按材料的顺序排列。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
