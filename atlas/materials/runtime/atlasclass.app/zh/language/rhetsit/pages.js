// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "为 Atlas 编写") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "第1章", title: "修辞情境", sub: "作者、受众、缘起、目的",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "一个修辞情境",
  },
  {
    kicker: "1.A · 六个组成部分", title: "修辞情境", sub: "缘起、作者、信息、目的、受众、背景环境",
    body: `
      <p class="lede">一篇文本的修辞情境总体上指六样东西:缘起、目的、受众、作者、背景环境和信息。</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>来看一个真实的例子。1862 年 8 月,内战进行了十六个月之后,《纽约论坛报》(<i>New York Tribune</i>)的编辑霍勒斯·格里利刊出一封致林肯总统的公开信,要求他对奴隶制采取行动。林肯公开作答:</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "亚伯拉罕·林肯,致霍勒斯·格里利的信,1862 年 8 月 22 日")}
      ${tbl(['', "在这封信中"], [['exigence', "格里利的公开信,指责他的政策不明确"], ['writer', "总统,写给一位老朋友兼批评者"], ['message', "他唯一的目标是拯救联邦"], ['purpose', "公开地消除人们对他政策的疑虑"], ['audience', "格里利,以及关注此事的报纸读者"], ['context', "1862 年 8 月,战局不利;一封见诸报端的回信"]])}
      <p>这些组成部分相互依存。因为格里利是<i>通过</i>报纸写信的,林肯真正的受众也包括公众,而公众受众塑造了一位总统所能说的话。这就是 “strategic writing choices based on that situation” 的含义。</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "六个组成部分,一个情境",
  },
  {
    kicker: "1.A · 缘起", title: "缘起", sub: "是什么促成一篇文本",
    body: `
      <p class="lede"><b>缘起</b>(exigence)是修辞情境中激励、刺激、引发或促使作者创作文本的那一部分。</p>
      <p>它通常是具体的:一个事件、一场危机、一项决定、另一篇文本、一份发言的邀请。图中,一个事件发出圈圈涟漪。它们到达所有人,但只有作者作答,一篇文本从桌上升起。</p>
      <p>1917 年 4 月 2 日,伍德罗·威尔逊在向国会特别会议发表的演说开头,点明了他的缘起:</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "伍德罗·威尔逊,在国会的演说,1917 年 4 月 2 日")}
      <p>缘起是德国的无限制潜艇战,以及它迫使他作出的决定。它不同于主题(与德国开战),也不同于目的(请国会宣战)。</p>
      <ul>
        <li><b>缘起</b>回答<i>为什么是现在?</i>它先于文本。</li>
        <li><b>目的</b>回答<i>为了什么?</i>它是文本希望促成的事。</li>
        <li><b>背景环境</b>回答<i>何时、何地、在什么场合?</i>它包围着文本。</li>
      </ul>
      <p>考试中关于缘起的题目,常有一个干扰项,它对那个时代是真的,但不是促成<i>这篇</i>文本的原因。要找作者所回应的原因,它常常在题注或开头几行里点明。</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "一个要求回应的事件",
  },
  {
    kicker: "1.A · 目的与信息", title: "目的与信息", sub: "作者希望达成什么,以及文本说了什么",
    body: `
      <p class="lede">一篇文本的<b>目的</b>是作者希望通过它达成的事。作者在一篇文本中可以有不止一个目的。<b>信息</b>是文本传达的主旨。</p>
      <p>目的要用一个动词来陈述:告知(inform)、解释(explain)、说服(persuade)、反驳(refute)、辩护(defend)、动员(rally)、安慰(console)、促使受众行动(move an audience to act)。图中把一条信息射向三个圆环;它到达的每一个都保持点亮,因为一篇文本可以同时做几件事。</p>
      <p>林肯给格里利的回信用一句话给出了它的信息:</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "亚伯拉罕·林肯,致霍勒斯·格里利的信,1862 年 8 月 22 日")}
      <p>并且在结尾点出了两个目的,一个是公职上的,一个是个人的:</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "同一封信")}
      <p>读一读背景环境,层次就显现出来。林肯那年 7 月已经向内阁宣读过一份解放宣言的草稿;在这封信写完一个月后,也就是 9 月,他发布了预备性的宣言。一个目的是回答格里利。另一个目的,许多历史学家认为,是为公众做准备:如果解放奴隶能拯救联邦,他刚刚已经说过他会这么做。</p>
      <p>考试中一个出色的目的陈述会点明行动、受众和效果:“to reassure anxious depositors that reopened banks are safe,” 而不是 “to talk about banks.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "一条信息,不止一个目标",
  },
  {
    kicker: "1.A · 受众", title: "观众", sub: "共同的和各自的信念、价值观、需要和背景",
    body: `
      <p class="lede">一篇文本的<b>受众</b>既有共同的,也有各自的信念、价值观、需要和背景。</p>
      <p>图中给每个棋子一枚徽章,表示它所看重的东西。有些徽章在全场共有(蓝色);另一些属于一个人或一个群体(灰色)。作者可以指望共有的徽章,而对其余的则必须加以应对。</p>
      <p>约翰·F·肯尼迪的就职演说(1961 年 1 月 20 日)面对的是一个庞大的受众,他当众把他们一个群体一个群体地区分开来:</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "约翰·F·肯尼迪,就职演说,1961 年 1 月 20 日")}
      <p>每个群体都得到它所需要的:盟友得到忠诚;新独立的国家得到一个承诺,保证不会出现新的 “tyranny”;对手得到的是请求而不是保证。在这一切之下,贯穿着人们被认为共有的东西:在核时代生存下去的愿望。</p>
      <ul>
        <li><b>预期受众</b>(intended audience)是作者所面向或心中所想的对象;一篇文本可以有主要受众,也有旁听的其他人。</li>
        <li>题注中的受众(“delivered to the graduating class of a women’s college”)是论据。代词也是:<i>we</i>、<i>you</i>、“my fellow citizens.”</li>
        <li>问一问:这个受众已经相信什么、看重什么、需要什么,以及他们带着什么背景来面对这个主题。</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "一个受众,及其价值观",
  },
  {
    kicker: "1.A · 背景环境", title: "语境", sub: "时间、地点和场合",
    body: `
      <p class="lede">作者在特定的<b>背景环境</b>(context)中创作文本,背景环境包括时间、地点和场合。</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>图把一条信息带过这三种背景环境,它在每一种中都改变了形状。同一位总统,相隔八天,听起来就不一样。在国会大厦,大萧条最低谷时宣誓就职,富兰克林·罗斯福面对典礼讲话:</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "富兰克林·D·罗斯福,第一次就职演说,1933 年 3 月 4 日")}
      <p>在收音机里,在关闭全国所有银行之后,他对家中的家庭讲话:</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "富兰克林·D·罗斯福,炉边谈话,1933 年 3 月 12 日")}
      <p>场合设定了期望。就职典礼需要庄重的、全国性的语言(“consecration”);对忧心忡忡的储户的广播谈话则需要平实的解释(“the simple fact”)。每种文本还有各自的<b>惯例</b>(conventions):信有称呼语,演说可以直接对听众讲话,社论要表明立场。背景环境包括当时发生的事:挤兑风潮、战争、文本所加入的那场争论。</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "同一类信息,三种背景环境",
  },
  {
    kicker: "1.A · 作者", title: "作者", sub: "位置、关系和可信度",
    body: `
      <p class="lede"><b>作者</b>(writer)是创作文本的人,作者的位置(角色、经历、与受众的关系)塑造了受众如何听待它。</p>
      <p>作者对句法和措辞的选择,影响受众如何看待他们,也可能影响受众在多大程度上接受论证。图中,作者站在由声望搭成的方块上;受众的信任是右边的那根柱子。一个带倾向的词落下,把最上面的方块撞歪了。</p>
      <p>德怀特·艾森豪威尔在告别演说的开头就亮出了自己的身份:</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower，告别演说，1961 年 1 月 17 日")}
      <p>这种身份正是这篇演说的要点。这位曾指挥盟军登陆欧洲的将军,随后警告要防范 “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” 出自军方批评者之口,这是意料之中的;出自他之口,则是新闻。接近结尾时他又一次倚重这一点:“As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>可信度</b>(credibility)是这个受众在这个主题上对这位作者的信任程度。它可以来自经历、职位或专业知识,来自共同的价值观,或来自对另一方的公平。</li>
        <li>用词可能反映作者的<b>偏见</b>(bias),并可能影响在特定受众面前的可信度:带嘲讽的标签可能讨好同意的读者,却失去作者需要争取的人。</li>
        <li>作者和文本的声音可以不同。讽刺作家可能以一个他所鄙视的说话者的口吻写作(见关于阅读题的那一页)。</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "声望,以及一个词对它的影响",
  },
  {
    kicker: "1.B · 信念、价值观、需要", title: "针对受众的价值观写作", sub: "论证如何表明它理解自己的受众",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "玛丽·沃斯通克拉夫特,A Vindication of the Rights of Woman 的题献,1792 年")}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: "一个诉求遇到了它的价值观",
  },
  {
    kicker: "1.B · 比较与用词", title: "比较、措辞与偏见", sub: "与受众相联系,或失去受众",
    body: `
      <p class="lede">作者可以作<b>比较</b>(明喻、隐喻、类比、轶事),设法与受众建立联系。有效的比较必须为受众所共有并理解,才能推进作者的目的。</p>
      <p>图把一个比较像木板一样从作者架向受众。受众这一边没有可依托的东西时,它掉下去了;架在共同的经验(蓝色桥墩)上时,它稳住了,信息得以通过。</p>
      <p>罗斯福的炉边谈话用每位听众都拥有的形象,结束了一场银行恐慌:</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "富兰克林·D·罗斯福,炉边谈话,1933 年 3 月 12 日")}
      <p>人人都知道床垫。拿债券市场作比较,会是对的,但对大多数人没有用。1895 年,布克·T·华盛顿在亚特兰大博览会上的演说,建立在一则听众能够想象的轶事上:</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "布克·T·华盛顿,在亚特兰大博览会上的演说,1895 年 9 月 18 日")}
      <p>用词也是同样的道理。作者对措辞和句法的选择影响受众如何看待他们,用词可能反映偏见,并影响在特定受众面前的可信度。罗斯福把恐慌性提款称为 “hoarding”,并说它 “has become an exceedingly unfashionable pastime”:一个轻松的、略带嘲讽的说法,既让这种行为感到羞愧,又不冒犯听众。</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "比较需要一个桥墩",
  },
  {
    kicker: "1.B · 一条信息,两类受众", title: "一条信息,两类受众", sub: "为读者选择论据、组织方式和语言",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "富兰克林·D·罗斯福,炉边谈话,1933 年 3 月 12 日")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "面向学校董事会(为 Atlas 编写)")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "面向学生(为 Atlas 编写)")}
      ${tbl(['', "学校董事会", 'students'], [['evidence', "费用,其他学区的成果", "他们自己的睡眠和早晨"], ['organization', "先提主张,再讲费用和回报", "先提问题,再讲这项改变"], ['language', "正式的,第三人称", "直接的,第二人称"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "一个主张,两个版本",
  },
  {
    kicker: "1.A · 阅读题", title: "关于情境的阅读题", sub: "考试如何考查作者、受众、缘起和目的",
    body: `
      <p class="lede">每组阅读题都以题注开头:“The following passage is excerpted from …”。它写明作者、日期,常常还有受众和场合。要把它当作文段的一部分来读。</p>
      <p>关于情境的题目有几种固定的形式:</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?(缘起)</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …(主要目的)</li>
        <li>The <b>audience</b> of the passage is most likely …(受众)</li>
        <li>The writer refers to X most likely in order to …(一个由受众来解释的选择)</li>
        <li>The writer’s attitude toward the audience is best described as …(对受众的态度)</li>
      </ul>
      <p>正确答案符合<i>整篇</i>文段。错误答案以常见的方式出错:太窄(只对一个段落成立)、太宽(对任何文本都成立)、是真的但不是促成这篇文本的原因、受众错了,或者使用了文段从未支持的极端用词。</p>
      <p>当声音不是作者自己的时,目的类题目最难。乔纳森·斯威夫特的 <i>A Modest Proposal</i>(1729 年)是以一位冷静的改革者的口吻开头的:</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "乔纳森·斯威夫特,A Modest Proposal,1729 年")}
      <p>说话者的目的,是提议穷人把自己的婴儿卖作食物。斯威夫特的目的则相反:震撼读者,使他们看清有权势的人已经是如何对待爱尔兰穷人的。当一道题问作者的目的时,指的是斯威夫特的目的。</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "对每篇文段都要问的六个问题",
  },
  {
    kicker: "2.A · 引言", title: "写引言", sub: "引导、吸引、聚焦",
    body: `
      <p class="lede">论证的<b>引言</b>(introduction)向受众介绍论证的主题和/或作者。引言可以提出论证的论点。</p>
      <p>引言可以通过提出引文、引人入胜的陈述、轶事、问题、统计数字、数据、置于背景中的信息或一个情景,来引导、吸引和/或聚焦受众。图中,读者走上引言,经过三级台阶(orient、engage、focus)和论点,然后正文才开始。</p>
      <p>亨利·大卫·梭罗在《公民不服从》(Civil Disobedience,1849 年)开头先引了一句格言,然后把它推得比原作者的本意更远:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "亨利·大卫·梭罗,Civil Disobedience,1849 年")}
      <p>这句熟悉的格言引导了知道它的读者;转折(“not at all”)吸引了他们;开头的其余部分聚焦于眼前的案例,即墨西哥战争。</p>
      <p>在考试中,作文的引言很简短:两到四个句子,安置主题,并以一个站得住脚的论点结束。在修辞分析中,它安置文本:</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "一篇学生写的引言(为 Atlas 编写)")}
      <p>不要用那种可以放在任何作文开头的开场白(“Throughout history, people have …”)。要问这个受众首先需要什么:背景、一个关心的理由,还是主张本身,以及论点放在最前还是留到最后效果更好。</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "被引入:引导、吸引、聚焦",
  },
  {
    kicker: "2.A · 结论", title: "写结论", sub: "一个统一的结尾",
    body: `
      <p class="lede">论证的<b>结论</b>(conclusion)把论证带到一个统一的结尾。结论可以提出论证的论点。</p>
      <p>它可以通过以下方式吸引和/或聚焦受众:在更广的背景中解释论证的意义、建立联系、号召受众行动、提示行为或态度的改变、提出解决办法、给受众留下一个有力的形象、说明其含义、概括论证,或回扣引言。图中,读者一到达,一道弧线就把结尾与开头系在一起,一支箭头指向作文之外。</p>
      <p>三个结尾,是这份清单中的三种选择:</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "约翰·F·肯尼迪,就职演说,1961 年:号召行动")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "富兰克林·D·罗斯福,炉边谈话,1933 年:态度的改变,共同承担")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "伍德罗·威尔逊,战争咨文,1917 年:最大背景中的意义")}
      <p>在考试中,只是重复论点的结论得不到额外的分。通过把论证置于更广的背景中,来解释其含义或局限的结论,是论证题评分标准 C 行所列的表现高级表达的方式之一。针对“上课时间”这篇作文的结论,可以回到引言中的 7:25 那个黑暗中的公交站,只是现在已是日出时分。</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "被引出,又回到开头",
  },
  {
    kicker: "2.B · 为受众写作", title: "表现出对受众的理解", sub: "共同立场、异议与语域",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "预判、让步并回应的一条异议(为 Atlas 而写)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "异议,在落地之前就回应",
  },
  {
    kicker: "2.B · 写作题", title: "针对写作情境的写作题", sub: "哪个选项最符合这个目的和这类受众",
    body: `
      <p class="lede">写作题会给你一篇带编号句子的草稿,让你修改。情境类题目问的都是同一件事:对这类受众来说,哪个选项能做到作者想做的?</p>
      <p>题干会点明目标。常见的问法:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>这样来做。第一,在题干中划出目标:受众和任务。第二,读空缺前后的句子。第三,把每个选项放到目标的<i>两个</i>部分上检验:图中有四个句子都想填这个空缺,只有一个合适。干扰项通常是做错了事的好句子:有趣但跑题,准确但乏味,对错误的受众有说服力,或者题干要求写意义而它只是重述。</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "一篇学生草稿(为 Atlas 而写)")}
      <p>如果作者想以对担心预算的市议员的呼吁收尾,最好的第 4 句会回到城市的开支(“every container returned is one the city does not pay to pick up”),而不是公园的美景,尽管后者也是真的。</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "四个选项,一个空缺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "作者周围的世界,事件在这里发生在每个人身上。", facts: () => [["见图中", "涟漪扩散所经的地面"]] },
  event: { text: "写作动因(exigence):激发、促使或催促作者创作一篇文本的东西。", facts: () => [['examples', "一个事件、一场危机、一项决定、另一篇文本、一份邀请"], ['asks', "为什么是现在?"]] },
  writer2: { text: "作者,用一篇文本回应写作动因。", facts: () => [["见图中", "涟漪到达时,一张纸升起"]] },
  text: { text: "文本:作者为回应写作动因而创作的东西。", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "尚未被触动" : "正在写作"]] },
  others: { text: "旁观者。同一个事件也传到了他们那里,但他们没有作出回应:写作动因属于一种情境,而不只是属于一个事件。", facts: () => [['bystanders', '6']] },
  floor2: { text: "情境:一位作者、一则信息,以及作者希望它起到的作用。", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "作者,决定文本的用途。", facts: () => [['purpose', "作者希望达成的事"]] },
  aims: { text: "目的:一篇文本可以有不止一个目的。信息到达的每一圈涟漪,在这一轮循环的其余时间里都保持亮着。", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["即", a.verb]]; } },
  message2: { text: "信息:文本传达的主要意思。红色条带是它的主张。", facts: () => [["一则信息", "多个目的"]] },
  floor3: { text: "受众聚集的房间。", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "受众:共有的和个人的信念、价值观、需求和背景。", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "每个徽章是一个人所持的一种价值观。蓝色:这则信息所诉诸的价值观。灰色:其他价值观。", facts: () => [["持有蓝色价值观的人", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "诉诸(appeal):触及受众所持有的某种信念、价值观或需求的一种选择。持有它的人会转向它。", facts: () => [["说服方式", "ethos、logos、pathos"]] },
  occasion: { text: "三种语境:每一种都有一个时间、一个地点和一种场合。", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "当前语境,红色:信息现在所处的情境。", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "每种语境带来的受众:国会山前的人群、收音机旁的家庭、报纸读者。", facts: () => [["每种语境", "图中为 3"]] },
  message3: { text: "被每种语境重塑的信息:正式、平实、简短。", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "一位作者和一类受众。", facts: () => [['audience', "图中为 8"]] },
  standing: { text: "作者的立场(standing):由经历、角色以及与受众共有的利害关系建立起来。", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "作者,通过受众对他们的了解和文本所显示的内容而被感知。", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "带倾向性的词:暴露偏见的措辞,可能让作者最需要争取的读者不再信任他。", facts: () => [['example', "对另一方的一个嘲讽式称呼"]] },
  audience3: { text: "受众,正在决定在这个主题上多大程度地信任这位作者。", facts: () => [["他们权衡", "立场、公正、措辞"]] },
  cred: { text: "可信度(credibility):这类受众在多大程度上信任这位作者。它随立场而升高,随带倾向性的词而下降。", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "作者与受众,两者所知之间有一道空隙。", facts: () => [["桥", "一个比较"]] },
  pier: { text: "共同基础:受众已经知道或亲身经历过的东西。比较必须建立在它之上。", facts: () => [['example', "一张床垫,海上的一艘船"]] },
  plank: { text: "比较:明喻、隐喻、类比或轶事,从作者的想法架向受众的经验。", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "信息,借一个站得住的比较过河。", facts: () => [['crosses', "只能在共同基础上"]] },
  floor5: { text: "两个房间,两类受众。", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "主张:两个版本中的立场相同。", facts: () => [['changes', 'never']] },
  versions: { text: "两个版本:围绕同一个主张,为每类受众选择证据、组织方式和语言。", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "学校董事会:它得到的版本先提主张,再讲成本和结果。", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "学生:他们得到的版本从一个关于他们自己早晨的问题开始。", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "引言(introduction):使受众有方向、被吸引并聚焦,可以用引文、引人入胜的陈述、轶事、问题、统计数据、背景或设想的情景。", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "论点(thesis)。这里它结束引言;论证文也可以把它留到结论。", facts: () => [['where', "引言或结论"]] },
  body: { text: "正文:推理思路(line of reasoning),一次一段(第3章)。", facts: () => [['paragraphs', `图中为 ${M.BODY_N}`]] },
  outro: { text: "结论(conclusion):一个统一的结尾,说明意义、建立联系、发出行动号召、留下一个画面,或呼应引言。", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "重新开始"]] },
  reader: { text: "读者,由引言带入,由结论带出。", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "重新开始"]] },
  ground: { text: "共同立场(common ground):作者与持怀疑态度的读者共有的一种价值观,位于论证双方的脚下。", facts: () => [['example', "我们都希望学生在上学路上平安"]] },
  argument: { text: "作者的论证:它的主张、立场。", facts: () => [['claims', '3']] },
  skeptics: { text: "持怀疑态度的读者:论证最需要争取的那部分受众。", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "异议:读者怀疑这个论证的理由。", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "在异议落地之前给出的回应:对其中属实部分的让步,以及反驳。", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "一篇草稿,逐句排列,有一处要填。", facts: () => [['sentences', "4 句,缺 1 句"]] },
  gap: { text: "空缺:什么合适,由题干的目的和受众决定,而不是看哪个句子泛泛来说最好。", facts: () => [['test', "目标的两个部分"]] },
  cands: { text: "四个选项。一个符合目的和受众;其余的都是做错了事的好句子。", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
