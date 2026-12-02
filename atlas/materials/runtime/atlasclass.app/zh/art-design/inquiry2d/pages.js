// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "判定规则（2026-27）", "如果不是"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "每个回答都是“是”", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "评分标准说"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "第 6 章", title: "持续探究", sub: "探究、练习、实验和修改",
    body: `
      <p class="lede">AP 2-D 艺术与设计作品集没有笔试。得分的 ${M.SI.share}% 来自一个部分：由 ${M.SI.images} 张图像组成的<b>持续探究</b>，也就是用一年时间、围绕你自己选定的一个问题进行创作。</p>
      <p>评分标准是这样定义的：持续探究是${q(`随着时间推移，以探究为基础、对材料、过程和想法进行深入的研究`)}。CED 称之为${q("由同一个引导性探究问题统一起来的作品")}。它包含练习、实验和修改，并且应当体现出对材料、过程和想法的娴熟综合。</p>
      <p>图中，一面墙挂满了一位假设学生的 ${M.SI.images} 张图像，按她选定的顺序排列。红线是她的探究问题：贯穿所有图像的一个问题。每张版画都在一个红色圆盘上叠了半透明的蓝色薄片，代表她制作时是一天中的哪个钟点；在这些图像中，图层的数量和顺序在变化，因为这正是她所探究的。</p>
      <p>本章从头到尾讲这个部分：它要求什么；探究问题与主题有什么不同；如何产生各种可能并研究它们；评分标准所说的练习、实验和修改是什么意思；材料、过程和想法之间如何关联；评分标准的四行各怎样计分；文字写作以及每张图像的各个字段；引用来源和关于 AI 的规定；以及规划这一年。另外的 ${M.SW.share}% 是“精选作品”，见第 7 章。</p>
    `,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "十五张图像，一个探究问题",
  },
  {
    kicker: '6.1', title: "这个部分要求什么", sub: "15 张图像：作品、过程和细节",
    body: `
      <p class="lede">你要提交 ${M.SI.images} 张数字图像。它们是作为一整套证据一起评价的，而不是一张一张地评。</p>
      <p>CED 要求这 ${M.SI.images} 张图像体现：</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>图像可以是<b>成品</b>、<b>过程记录</b>（习作、试验、未完成的作品）和<b>细节图</b>。只有当必须看到某件作品的特写，才能作为练习、实验和修改或综合的证据时，才提交细节图。过程图像应当让人看出你的探究、思考和创作。评分指南说，成品和过程记录用同样的标准评价。</p>
      <p><b>没有规定的顺序</b>。把图像排成最能表现探究发展的顺序，并考虑它们与你所写文字的关系。图中，这位假设学生的 ${M.SI.images} 张图像里，有 ${M.KIND_N('work')} 件作品、${M.KIND_N('process')} 张过程图像和 ${M.KIND_N('detail')} 张细节图；标签标出了她把尺寸填为不适用的那些。</p>
      <p>任何2-D 形式都算：平面设计、数字图像、摄影、拼贴、织物设计、编织、服装设计、服装插画、绘画和版画都是可能的形式，视频或电影的静帧以及合成图像也可以。作品可以来自课堂或你自己的时间，也可以跨越不止一个学年。这个部分的作品也可以在“精选作品”中提交，但不是必须的。</p>
    `,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "作品、过程和细节",
  },
  {
    kicker: '6.2', title: "是探究，不是主题", sub: "评分标准的第一条判定规则",
    body: `
      <p class="lede">评分标准的 A 行从一个问题开始，许多作品集就停在这里：书面证据是否<i>通过描述发现与探索</i>来指出一个探究问题？</p>
      <p>评分标准补充说：${q("只是指出主题或题材的问题或陈述，不是探究。")} 它的术语把区别说得很明确：</p>
      <ul>
        <li><b>探究</b>：${q(M.TERMS.inquiry)}。</li>
        <li><b>主题</b>：${q(M.TERMS.theme)}。</li>
      </ul>
      <p>主题说的是作品<i>关于什么</i>。探究说的是你通过创作将<i>发现什么</i>：你要测试哪些材料、过程或想法，以及什么可能发生变化。加上问号并不能构成探究（${q(M.STATEMENTS[2].text)}只是指出了一个主题），探究也不一定非得是问句：一句陈述也可以说明将要探索什么。</p>
      <p>图中让六条假设的陈述依次通过关卡：</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>探究</b>" : "主题或题材"]))}
      <p>判断标准不是抱负或篇幅。只要描述了发现与探索，短短一句探究也能通过；而一大段关于某个对象的深情文字，仍然通不过。</p>
    `,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "是探究，还是主题？",
  },
  {
    kicker: '6.2', title: "会生长的问题", sub: "提出并完善探究问题（技能 1.B、2.A）",
    body: `
      <p class="lede">探究问题通常在作品集开始构思时，从你自己的经历和想法中提出，然后贯穿始终地发展。问题不断地被提出、记录、发展和评价。</p>
      <p>CED 列出了找到探究问题的方法：回顾对自己经历的记录；想一想过去和现在的作品、知识、技能、意图和目标；就材料、过程和想法提问；写下以<i>如果……会怎样</i>、<i>怎样</i>、<i>为什么</i>开头的开放式问题；把相似的问题归类；并按<b>发现的潜力</b>来评价和排序。与同学互相反馈，看彼此的问题能否支撑一年的创作。</p>
      <p>创作随后回答这个问题，也改变这个问题。图中，一位假设的学生在 ${M.QUESTS[0].when} 从 ${q(M.QUESTS[0].q)} 开始。她的测试表明 ${M.QUESTS[0].found}，所以到 ${M.QUESTS[1].when} 她问 ${q(M.QUESTS[1].q)} 评议显示 ${M.QUESTS[1].found}，到 ${M.QUESTS[2].when} 她的问题是 ${q(M.QUESTS[2].q)}</p>
      <p>每一个版本都比上一个更窄、更容易检验，每一次变化都来自作品所揭示的东西。这条用图像和文字记录下来的轨迹，就是评分标准所说的<b>引导</b>整个探究的探究问题：${q(M.TERMS.guides)}。</p>
    `,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "一个问题，在创作中被修改",
  },
  {
    kicker: '6.3', title: "产生各种可能", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "九种可能，深入一种",
  },
  {
    kicker: '6.3', title: "研究、传统和背景", sub: "研究材料、过程和想法（技能 1.C–1.E）",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "一种材料，三个来源，两个问题",
  },
  {
    kicker: '6.4', title: "练习、实验、修改", sub: "评分标准的三个词及其定义",
    body: `
      <p class="lede">B 行按练习、实验和修改打分，评分标准对每一个都有定义。写作时要准确使用它的用词。</p>
      ${tbl(['term', "评分标准术语", "见图中"], [["<b>练习</b>", q(M.TERMS.practice), `一项线条习作画了 ${M.PRACTICE_N} 次；线条越来越稳`], ["<b>实验</b>", q(M.TERMS.experimentation), "一个图案，每块方砖只改变一个变量"], ["<b>修改</b>", q(M.TERMS.revision), "停下来评价之后改动的一幅版画"]])}
      <p>CED 补充了细节。练习应当支持学习和发展。实验可以从一个简单的问题开始，比如<i>如果……会怎样？</i>；它要尝试不同的做法，结果可能出人意料。修改可以是随性的（边做边快速调整），也可以是有条理的（停下来评价之后做大幅修改），常常基于把作品的<b>实际状态与期望状态</b>放在一起比较。</p>
      <p>图中的实验一次只改变一个变量：${M.TRIALS.slice(1).map(t => t.v).join(', ')}。一次只改一样东西，结果才看得懂：你能说清是什么造成了差别。</p>
      <p>只有这三者与探究相关时，才算入 B 行。十五个互不相关的实验显示的是好奇心，而不是持续探究。</p>
`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "练习、实验、修改",
  },
  {
    kicker: '6.4', title: "过程记录", sub: "发展和作者身份的证据",
    body: `
      <p class="lede">在整个探究过程中，你用图像和文字记录自己的练习、实验和修改。然后从这些记录中选出最能表现它们的图像。</p>
      <p>评分标准的术语：<b>过程记录</b>是${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>它可以包括你用过的任何习作或探索性材料，只要它们清楚地显示你的作者身份，以及想法、材料和过程的发展。</li>
        <li>过程图像应当显示练习、实验和修改的证据，或综合的证据：让人看出你的探究、思考和创作。</li>
        <li>对于记录过程或展示细节的图像，尺寸填“不适用”（N/A）。对于成品，填写以英寸为单位的高 × 宽 × 深；对于数字或虚拟作品，填写预定展示的尺寸。</li>
        <li>评分指南提醒：仅有过程记录并不能确立作者身份。评分者会寻找过程图像与作品之间的视觉关联和综合。</li>
      </ul>
      <p>图中跟随一件假设的作品：一张${M.STAGES.slice(0, -1).join(', a ')}，然后是 ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} 英寸的成品版画，以及三个图层重叠处的细节图，这是整幅图像太小而显示不出来的证据。</p>
      <p>边做边拍照。CED 提醒：不清楚、失焦、缺乏对比、变形、过亮或过暗、或背景干扰的图像，无助于取得好成绩。</p>
`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "几个阶段、一件作品、一处细节",
  },
  {
    kicker: '6.5', title: "材料、过程和想法", sub: "无关、相关、综合",
    body: `
      <p class="lede">每件作品都由三类要素构成，C 行考察它们之间如何关联。</p>
      ${tbl(['component', "评分标准术语"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>术语补充说：${q(M.AI_NOT_MATERIAL)}</p>
      <p>CED 描述了三种可能：材料、过程和想法在作品中可能在视觉上互不相关、彼此脱节；也可能相关、彼此连接；还可能被<b>综合</b>，也就是${q(M.TERMS.synthesis)}。图中让三个平面依次经过这些状态，它们就是 C 行的三个分数档。</p>
      <p>要写那些不那么显而易见的要素。CED 的例子：用烧焦的树枝在地上捡来的纸上画的一棵树。与其写${q("纸上炭笔")}和${q('drawing')}，不如写材料${q("在捡来的纸上用烧焦的树枝")}、过程${q("觅取、焚烧、再利用和写生")}。第二种写法表明材料和过程如何承载想法。</p>
      <p>CED 中走向综合的例子：一位学生用数码摄影研究人类对环境的负面影响，他可能改用<b>蓝晒植物显影</b>（anthotype）工艺，用植物性感光材料制作转瞬即逝的图像，这样材料和过程本身就说出了想法所说的话。</p>
`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "三个要素汇合",
  },
  {
    kicker: '6.6', title: "A 行：探究", sub: "探究的书面证据和视觉证据",
    body: `
      <p class="lede">A 行先读你对写作提示 1 的回答，再读图像。它的判定规则按顺序进行，从分数档 1 开始；第一个“否”就决定分数。</p>
      ${rule('A')}
      <p>第一条规则带着第 6.2 页的提示：只是指出主题或题材的问题或陈述，不是探究，无论图像多出色都只得 1 分。规则 2 问图像是否显示探究问题正在被探索；<b>探索</b>是${q("由探究引导的、实验与发现的旅程")}。规则 3 问探究问题是否<b>引导</b>了发展：它是否引领了有方向的实验、构图选择、材料决定或概念深化，并带来可见的变化。</p>
      ${desc('A')}
      <p>图中让三份假设的作品集沿着阶梯走下去。一份作品集的探究问题很清楚，图像也探索了它，但作品很早就不再变化，它就停在规则 3：得 2 分。</p>
`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "A 行，逐条判定",
  },
  {
    kicker: '6.6', title: "B 行：练习、实验、修改", sub: "视觉证据，以及描述它的文字",
    body: `
      <p class="lede">B 行把你对写作提示 2 的回答与图像一起阅读。它需要两种证据，而要拿最高分，每一种都得做到特定的事。</p>
      ${rule('B')}
      ${desc('B')}
      <p>注意这一级的跨越。要得 2 分，练习、实验和修改的视觉证据和书面证据必须与探究<i>相关</i>。要得 3 分，图像必须<i>体现发展</i>（${q(M.TERMS.development)}），文字必须<i>描述</i>探究是如何发展的。只列步骤的文字（“我做了一幅版画，然后又做了一幅”）算是相关；而说明每次测试显示了什么、下一件作品因此怎样改变的文字，才是在描述发展。</p>
      <p>好的过程图像能让发展看得见：一次测试和它所改变的作品并排放在一起，或者改动前后的对照。</p>
`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "B 行，逐条判定",
  },
  {
    kicker: '6.6', title: "C 行和 D 行：综合与 2-D 技能", sub: "只根据图像评分",
    body: `
      <p class="lede">C 行和 D 行根据视觉证据来判断。在 C 行中，书面证据不计分，但阅读这些回答可以为视觉关联的证据提供参考。</p>
      <p><b>C 行：材料、过程和想法。</b></p>
      ${rule('C')}
      <p><b>D 行：2-D 技能。</b>各水平的定义是：初级是${M.LEVELS.rudimentary}；中等是${M.LEVELS.moderate}；良好是${M.LEVELS.good}；高级是${M.LEVELS.advanced}。</p>
      ${rule('D')}
      <p>D 行的第三条规则是需要重点准备的：要得 3 分，需要<b>所有作品呈现从良好到高级的一系列技能</b>，而不是一件压轴之作。弱作品中夹着一件高级作品，只能停在 2 分。</p>
      <p>2-D 技能就是各个元素（${M.ELEMENTS.join(', ')}）和原则（${M.PRINCIPLES.join(', ')}）。评分指南补充：${q("自动生成的图像不能作为技能的证据。")}评价标准对所有媒介一视同仁。</p>
`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "C 行和 D 行",
  },
  {
    kicker: '6.6', title: "各行如何相加", sub: "各行相互独立，加权计算；证据占优",
    body: `
      <p class="lede">这 ${M.SI.images} 张图像是整体对照四项标准来评价的，每项单独按 1 到 3 打分。</p>
      <p>总的评分说明：根据评分标准、判定规则和<b>证据占优</b>原则，对每一行独立评分；从分数档 1 开始；各行的分数可以不同。术语把“占优”定义为${q(M.TERMS.preponderance)}。在图中那一条假设的行里，${M.PREP.of} 张图像中有 ${M.PREP.k} 张显示了该标准：超过一半。一张出色的图像撑不起一行；一张较弱的图像也不会拖垮一行。</p>
      <p>这个部分的分数是按四行的相对权重计算的：</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', "探究", `${W.A}%`], ['B', "练习、实验和修改", `${W.B}%`], ['C', "材料、过程和想法（综合）", `${W.C}%`], ['D', "2-D 技能", `${W.D}%`]])}
      <p>B 行和 C 行合起来占这个部分的 ${W.B + W.C}%。图中依次展示三份模式不同的假设作品集：各行确实相互独立，所以一份作品集可以在探究上得 1 分，在综合上得 3 分。</p>
      <p>每个部分至少由 ${M.READERS} 位评分者阅读。各部分的分数如何合成 1 到 5 的 AP 总分，见第 7 章。</p>
`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "四行，加权",
  },
  {
    kicker: '6.7', title: "文字写作和各个字段", sub: "两个 850 字符的提示；每张图像五个字段",
    body: `
      <p class="lede">你要回答两个提示，每个最多 ${M.SI.prompt} 个字符，包括空格。拼写、语法和标点不评分；相关性才评分。</p>
      <p><b>提示 1</b>（在 A 行计分）：${q(M.PROMPTS[0])}</p>
      <p><b>提示 2</b>（在 B 行计分）：${q(M.PROMPTS[1])}</p>
      <p>最成功的回答与图像明确相关，直接而完整地回应提示，并提供通过练习、实验和修改进行的、以探究为基础的持续探究的证据。</p>
      <p>对每张图像，你还要说明：</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} 个字符，包括空格` : "过程图像或细节图像填不适用"]))}
      <p>这里“过程”允许 ${F('proc').max} 个字符，而“精选作品”中只有 ${M.SW_PROC} 个：有空间写明每张图像背后的测试和改动。</p>
      <p>一份对提示 1 的假设回答，${M.SAMPLE1_LEN} 个字符：${q(M.SAMPLE1)} 它指出了在一个想法上测试的过程，说明发现了什么，以及研究和一次 AI 聊天如何塑造了问题，而不是塑造了图像。</p>
`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "两个提示和五个字段",
  },
  {
    kicker: '6.8', title: "诚信、来源和 AI", sub: "艺术诚信协议和 2026-27 年的 AI 规定",
    body: `
      <p class="lede">所有提交的作品都必须是你的原创。提交时你要声明：${q(M.AFFIRM)}</p>
      <p><b>已有作品。</b>任何使用已有照片、图像或任何形式作品的提交，必须同时做到：</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>在图像出处字段中注明来源。<b>自动生成的图像</b>是${q(M.TERMS.automated)}它算作已有的源材料，必须注明出处并加以转化，且不得作为最终作品的主要视觉成分。</p>
      <p><b>AI</b>，按 2026-27 年评分指南的表述：</p>
      ${tbl(['allowed', "不允许"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>如果最终提交的作品中出现生成式 AI 图像，评分者不会把它作为证据计分，只对由学生自己创作的部分评分。不注明已有作品的出处、用生成式 AI 创作最终作品，或把别人的作品冒充自己的，都可能导致 College Board 取消成绩。同一件作品不得用于不止一份 AP 艺术与设计作品集。</p>
`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "哪里允许使用 AI",
  },
  {
    kicker: '6.9', title: "规划这一年", sub: "从最初的各种可能到五月的截止日期",
    body: `
      <p class="lede">AP 数字作品集在 ${M.OPENS} 开放。截止日期是 ${M.DEADLINE}。两者之间是一整年的创作，算上测试和修改，${M.SI.images} 张图像其实比听起来要少。</p>
      <p>图中按月份排出一份假设的计划：</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>对每一行都有用的习惯：</p>
      <ul>
        <li><b>早点写下探究问题，并不断修改它。</b>给每个版本标上日期，注明是什么让它改变。这份记录就是提示 1 的大部分内容。</li>
        <li><b>拍下每个阶段</b>，光线好、对焦准，这样以后才能挑选过程图像，而不是后悔没有拍。</li>
        <li>实验时<b>一次只改变一样东西</b>，并写下每次测试显示了什么。这份记录就是提示 2 的大部分内容。</li>
        <li><b>边做边用评分标准。</b>CED 建议全年在与同学和老师的评议中，把它用作形成性评价。</li>
        <li><b>把最后一个月留给挑选和排序。</b>选出最能表现发展的 ${M.SI.images} 张图像，按能讲出这段发展的顺序排好，并在字数限制内写好文字。</li>
      </ul>
`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "一年，逐月",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `${row} 行，${M.RULES[row].name}：${M.RULES[row].steps.length} 条判定，从分数档 1 开始读。`;
export const PLATES = {
  thread: { text: "探究：一个引导性问题，贯穿整个部分，一张图像接一张图像。", facts: s => [["显示的图像", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `占得分的 ${M.SI.share}%`]] },
  works: { text: "成品：每幅版画都在当时钟点的红色圆盘上叠了半透明薄片（假设）。", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "高 × 宽 × 深，单位英寸"]] },
  process: { text: "过程图像：习作和测试。用与成品相同的标准评价。", facts: () => [["过程图像", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "细节图：特写，只有当它显示整幅图像无法显示的证据时才提交。", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "学生可能为提示 1 写下的假设陈述，一次一条。", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "A 行的第一个判定：书面证据是否通过描述发现与探索来指出一个探究问题？", facts: () => [["不是探究", "只是指出主题或题材的问题或陈述"]] },
  inquiryTray: { text: "描述将要探索和发现什么的陈述。", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "只是点出一个对象的陈述：一个主题或题材。A 行给 1 分。", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "正在被判断的陈述。", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "主题或题材"], ['why', st.why]]; } },
  questions: { text: "同一个假设探究问题的三个版本，每个都根据创作中的发现作了完善。", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "版本之间的创作：回答问题并改变问题的练习和实验。", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "速写本：对经历的记录成为艺术家的资源。", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "缩略图：快速的各种可能，每张都是同样几个部分的不同排列。", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "继续深入的那一个：放大成习作。", facts: () => [['pursued', '1']] },
  material: { text: `选定的一种材料，${M.MATERIAL.name}。`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "研究：发现或验证信息。间接的（研究作品）或直接的（与人交谈）。", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `练习：“${M.TERMS.practice}”。`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "线条越来越稳"]] },
  experiment: { text: `实验：“${M.TERMS.experimentation}”。`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `修改：“${M.TERMS.revision}”。`, facts: () => [["基于", "作品的实际状态与期望状态"]] },
  stages: { text: "过程记录：用来证明作者身份的发展证据。", facts: () => M.STAGES.slice(0, -1).map(x => [x, "尺寸不适用"]) },
  final: { text: "这些阶段最终得到的成品（假设）。", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "细节图：三个图层重叠处的特写。", facts: () => [['size', 'N/A']] },
  materials: { text: `材料：${M.MPI[0].def}。`, facts: () => [["不是材料", "AI 工具（评分时）"]] },
  processes: { text: `过程：${M.MPI[1].def}。`, facts: () => [["字段限制", `每张图像 ${F('proc').max} 个字符`]] },
  ideas: { text: `想法：${M.MPI[2].def}。`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "综合：三者整合成一个统一的结果。", facts: () => [["C 行", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["全部为是", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "分数档 1 到 3。第一个“否”给出它旁边的分数。", facts: ruleFacts(r) }],
    [`token${r}`, { text: "一份假设的作品集沿着规则走下去。", facts: ruleFacts(r) }],
  ])),
  weights: { text: "四行在这个部分中的权重。", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "每行按自己的标准独立打分，1 到 3。各行的分数可以不同。", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "占优：超过一半的证据。", facts: () => [["显示了它", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `两个提示，每个最多 ${M.SI.prompt} 个字符，包括空格。`, facts: () => [["提示 1", "A 行"], ["提示 2", "B 行"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "你要为 15 张图像各自说明的内容。", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "过程图像或细节图像填不适用"]) },
  phases: { text: "艺术创作的过程，从研究到最终提交的作品。", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "生成式 AI：早期阶段允许；最终提交的作品中禁止。", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "非生成式 AI 可以在所有阶段用来编辑学生自己创作的图像。", facts: () => [['allowed', "所有阶段"]] },
  source: { text: "一幅已有的图像：给予充分的署名，并通过学生自己的练习、实验和修改得到可观察的转化。", facts: () => [['field', `图像出处，${F('cite').max} 个字符`]] },
  months: { text: "学年，从 8 月到 5 月。", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "逐月完成的图像（一份假设的计划）。", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "2027 年的提交截止日期。", facts: () => [['deadline', M.DEADLINE]] },
};
