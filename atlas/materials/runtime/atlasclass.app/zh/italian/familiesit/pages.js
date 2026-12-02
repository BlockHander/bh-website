// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "家庭与社区", sub: "意大利语世界,以及这门课如何运作",
    body: `
      <p class="lede">AP 意大利语是一门交际课程:理解你读到和听到的意大利语,并让别人理解你,谈论真实地方的真实生活。</p>
      <p>意大利语是 ${M.OFFICIAL.length} 个国家的官方语言:${M.OFFICIAL.join(', ')}。在瑞士,它是四种国家语言之一,通行于提契诺和格劳宾登的意大利语山谷。它在斯洛文尼亚和克罗地亚的伊斯特拉也是共同官方语言,那里生活着历史悠久的意大利人社群。而且它随人走了出去:1870 年代到 1970 年代之间离开意大利的家庭,把它带到了阿根廷、巴西、美国、加拿大和澳大利亚。</p>
      <p>图中依次点亮意大利语世界的各个区域:${M.AREAS.map(a => it(a.it)).join(', ')},并用蓝色标出 ${M.MICRO.map(p => it(p.it)).join(' and ')}。意大利本身有 ${M.REGIONS_IT} 个大区,${it("il Nord")} 和 ${it("il Sud")} 之间的差异(饮食、口音、工作,甚至一天的节奏)是阅读材料反复回到的主题。</p>
      <p>College Board 把这门课建立在 3 种<b>交际模式</b>之上:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>这 6 个单元是主题,不是语法章节:${M.UNITS.join(', ')}。语法在为完成任务而需要的地方讲授。这里的每一章围绕一个主题,包括它的学习目标、其题型的阅读和音频材料,以及这些任务需要的语法。</p>
      <p>第 1 单元提出:${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")}(在说意大利语的社会里,是什么构成了家庭?)和 ${it("Come vivono il mondo di oggi le famiglie e le comunità?")}(家庭和社群如何经历当今的世界?)</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "意大利语通行的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "产品、习俗、观念", sub: "人们做出什么，做什么，以及为什么",
    body: `
      <p class="lede">考试中的每一个文化问题,归根结底都是 CED 精确定义的 3 个词。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${it(p.it)}）：${p.def}。</li>`).join('')}</ul>
      <p>图中构建了一个例子,${it("il pranzo della domenica")}。<b>产品</b>是这顿饭和它的各道菜(蓝色),按意大利餐的顺序:</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p><b>实践</b>是聚会:孩子们、孙辈,常常还有姑姨和表兄弟姐妹,坐在祖父母的餐桌旁,咖啡喝完后还久久不散。两者之下是<b>观点</b>(红色):${M.PPP[2].eg}。</p>
      <p>观点被画成另外两者所立足的地面,因为评分指南就是这样使用它的。在项目演讲中,文化理解一栏要拿最高分,需要有例子解释产品或实践与观点之间的关系。点出千层面的名字得不到多少分;解释午餐为什么持续一整个下午,是因为星期日属于家人,才能得分。</p>
      <p>用任何一个例子来检验自己:说出这件东西(产品)、这个习惯(实践)以及解释它们的信念(观点)。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立足于一种观念的习俗",
  },
  {
    kicker: '1.2 · the main idea', title: "读出主旨", sub: "一篇文章：它讲什么，为什么写？",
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
    fig: "文章所讲的那个句子",
  },
  {
    kicker: '1.3 · supporting details', title: "支撑细节", sub: "找到题目要的那个事实",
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
    fig: "体现它的细节",
  },
  {
    kicker: '1.4 · promotional material', title: "宣传材料", sub: "一张传单：它写给谁，想要什么",
    body: `
      <p class="lede">宣传材料是 4 种阅读题型之一:广告、传单、宣传册、用来推销或邀请的网页。</p>
      <p>这张传单是为 Atlas 撰写的(活动是虚构的;圣萨尔瓦里奥是都灵的一个真实街区):</p>
      ${passage(M.FLYER.lines)}
      <p>它的目的(红色)在第 ${M.FLYER.purpose + 1} 行:${it(M.FLYER.lines[M.FLYER.purpose])} 它邀请邻居们带一道家常菜,在街上一张长桌旁一起吃饭。命令式 ${it('porta')} 和 ${it('siediti')} 以 ${it('tu')} 的形式对读者说话,意大利语广告通常如此。</p>
      <p>宣传文本把细节塞进短短的几行里,题目就针对它们:何时(${it("domenica, dalle 12:30 alle 17:00")})、多少钱(${it('gratuita')},免费)、如何参加(${it("prenotazione obbligatoria")},需要预约,9 月 10 日前)、有多少名额(${M.FLYER.seats})、下雨怎么办(${it("in caso di pioggia")}:学校体育馆)。题目可能要求你推断:预约截止日期和固定的座位数都在说“请尽早预约”。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "传单想要什么",
  },
  {
    kicker: '1.5 · audio and chart', title: "音频与图表", sub: "一则广播报道，旁边有一项调查",
    body: `
      <p class="lede">音频与图表是一种听力题型:你先读一幅图表,然后听一段关于同一主题的音频材料,题目分别问到两者,也问到两者结合。</p>
      <p>图表(一项假设的调查,对象是巴里 ${M.SURVEY.n} 个有 3 岁以下孩子的家庭;可多选):</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>现在是报告,有一位记者和一位母亲(为 Atlas 撰写):</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>注意音频是如何处理图表的。它把 ${M.SURVEY.rows[0][1]}% 转成了文字(${it("sei famiglie su dieci")},10 户中有 6 户),并单独指出最低的那一柱(图中红色):${it("meno di una famiglia su tre")} 使用托儿所(${M.SURVEY.rows[M.CHART_KEY][1]}%)。然后母亲给出了图表无法给出的原因:${it("pochi posti e costa troppo")},以及对 ${it("la nonna")} 的信任。</p>
      <p>需要牢记的图表词汇:${it("la percentuale")}、${it("la maggioranza")}、${it("la metà")}(一半)、${it("un terzo")}、${it('aumentare')} 和 ${it('diminuire')}(上升,下降)。结合多种资料的题目(${it("Secondo il grafico e l’audio, …")})要的是图表里的数字和声音里的解释。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '1.6 · agreement and articles', title: "一致关系", sub: "阴阳性和单复数，从名词向外推",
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
    fig: "名词变了，它的词随之变化",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere 和 avere", sub: "“是”和“有”,以及它们互换位置的地方",
    body: `
      <p class="lede">${it("Essere")}(是)和 ${it('avere')}(有)是意大利语中最常用的两个动词,而且两者都构成过去时。这块板把它们在现在时中逐个人称变位:</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>英语说“是”的地方,意大利语常常说“有”:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>年龄、饥饿、口渴、冷、热、害怕、有理:${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}。</li>
        <li>${it('È')}(是)带重音符号;${it('e')}(和)不带。${it("Ho, hai, ha, hanno")} 保留不发音的 <i>h</i>,以免与 ${it('o')}(或)、${it('ai')}(给这个)、${it('a')}(给)和 ${it('anno')}(年)混淆。</li>
        <li>大写 L 的 ${it("Lei")} 是正式的“您”,与 ${it('lui')} 和 ${it('lei')} 使用同样的动词:${it("Lei è di Roma?")}(您是罗马人吗?,对一位不认识的成年人说)。</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere 和 avere,逐个人称",
  },
  {
    kicker: '1.8 · family vocabulary', title: "家人怎么称呼", sub: "亲属称谓,以及物主词何时不带冠词",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "从“io”到每一位亲戚",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "说出你喜欢和认为什么", sub: "piacere,以及与它相似的动词",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "听：一个带转折的观点")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "动词跟随被喜欢的事物",
  },
  {
    kicker: '1.10 · circumlocution', title: "想不起那个词的时候", sub: "迂回说法和改述",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "在那个词的位置上放一段描述",
  },
  {
    kicker: '1.11 · pronunciation', title: "重音和双辅音", sub: "声音落在哪里,以及保持多久",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "听")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "听")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "问题越过空缺",
  },
  {
    kicker: "考试 · 选择题", title: "选择题怎么考", sub: "11 组，每组 5 题",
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
    fig: "一段材料，五个问题",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸浮雕样式的意大利及其邻国。意大利语是意大利、圣马力诺、梵蒂冈和瑞士的官方语言,在伊斯特拉是共同官方语言。", facts: () => [["官方语言的地方：", M.OFFICIAL.join(', ')], ["意大利的大区", `${M.REGIONS_IT}(${M.SPECIAL} 享有特殊自治章程)`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "圣马力诺和梵蒂冈:两个说意大利语的国家,各自完全被意大利包围,小到无法画成块。", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.it}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "一篇为 Atlas 撰写的文章。主旨在第 2 句,而不是第 1 句;它后面的句子是体现主旨的细节。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨及其细节" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "还没有"]]; } },
  flyer: { text: "一张为 Atlas 写的传单：宣传材料。它的目的句是邀请；小字行里有题目要问的细节。", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita (free)"]] },
  chart: { text: `一项对 ${M.SURVEY.n} 个家庭的调查(假设数据):父母工作时由谁照看小孩。可以多选,所以各柱之和超过 100%。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "报告特别点出的一行:托儿所(asilo nido),不到三分之一的家庭使用。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音频资料:一位记者和一位母亲,为 Atlas 撰写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "一个句子化作词牌。名词（蓝色）决定性和数；冠词和形容词在两者上都与它一致，动词只在数上一致。钉子：先是性，再是数；红色是阴性或复数。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "现在时中的 essere 和 avere。Avere 还可以表示年龄、饥饿、口渴、冷、热和有理,而英语在这些地方说“是”。", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "一个三代同堂的家庭：祖父母在后排，然后是他们的子女，再是孙辈。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "从“io”到一位亲戚的关系,带物主词而没有冠词:单数的亲属称谓。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "用 piacere 表达意见。被喜欢的东西是主语:动词与它一致(piace、piacciono),而不是与喜欢它的人一致。", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "迂回表达：句子继续说下去，在那个词的位置上放一段描述。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `说话者想不起来的词（“${M.GAP.missing}”）。换成英语就丢了这一分；描述它就保住了。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "对话者（录音）和你。每个问题听两遍；你有40秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "这四个问题，事先从没见过。至少有一个会请你做文化比较。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一组的资料：阅读部分是一篇文本（文章、图表、文学文本、广告），听力部分是一段录音。", facts: () => [["考试中的组数", `${M.EXAM.sets}`]] },
  five: { text: "每组 5 道题,全部用意大利语,按资料的顺序出现。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
