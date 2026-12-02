// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>种类</th><th>针对分论点 ‘${M.TOPIC}’</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "论点与证据", sub: "中心论点、论据与限定",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "一篇论证，从地面搭起",
  },
  {
    kicker: "3.A · 分论点", title: "论点与证据", sub: "需要辩护的立场，以及用什么来辩护它",
    body: `
      <p class="lede">分论点（claim）是读者有理由怀疑的立场。论据（evidence）则是让怀疑消散的东西。</p>
      <p>作者通过一个或多个需要辩护的分论点来表达自己的立场，并用论据和/或推理为这些分论点辩护。有两条检验标准，可以把分论点与文中的其他内容区分开：</p>
      <ul>
        <li><b>分论点可以被反驳。</b>‘The first bell rings at 7:25’ 是事实：查一下课表，事情就了结了。‘The first bell rings too early’ 是分论点：有人可能不同意，所以需要支持。</li>
        <li><b>分论点需要辩护。</b>有效的分论点能引起兴趣，并需要辩护，而不是仅仅陈述一个无需辩护或证明的、显而易见的已知事实。</li>
      </ul>
      <p>图中，红色立柱是一个下面什么也没有的分论点：一个摇摇晃晃的意见。接着有两块论据滑进来，它就立住了。</p>
      <p>作者的分论点有大有小。中心论点最大：它是主要的、统领全文的分论点。它之下是支持性的分论点，常常是主体段的主题句。一句话也可以带有它自己的小分论点。阅读题会要求你找出这三种大小的分论点，并把它们与为其提供的论据区分开。</p>
      <p>还有一个区别：<b>推理</b>（reasoning）是把论据与分论点连起来的思考（‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’）。有论据而没有推理，只是一堆事实；有推理而没有论据，则是带着逻辑外形的意见。</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "分论点，以及它所立足的东西",
  },
  {
    kicker: "3.A · 论据的种类", title: "论据的种类", sub: "事实、轶事、统计数据、证词 ……",
    body: `
      <p class="lede">课程列出了 ${N} 种论据。它们在图中各有不同的形状，并依次升起。</p>
      <p>论据的种类可以包括：事实、轶事、类比、统计数据、例子、细节、图示、专家意见、亲身观察、亲身经历、证词或实验。下面是针对同一个分论点 ‘${M.TOPIC}’ 的每种各一例（均为 Atlas 所写；人物和数字都是假设的）：</p>
      ${evTable}
      <p>有几对容易混淆：</p>
      <ul>
        <li><b>轶事</b>是有先后事件的故事；<b>例子</b>是一般观点的一个个案，可以有故事，也可以没有。</li>
        <li><b>亲身观察</b>是作者看到别人身上发生的事；<b>亲身经历</b>是作者自己身上发生的事。</li>
        <li><b>证词</b>是目击者的叙述；<b>专家意见</b>是出自专业训练的判断。统计头痛就诊次数的护士是在作证；解释其原因的睡眠研究者给出的是意见。</li>
        <li><b>类比</b>单独不能证明任何东西。它靠比较来解释，而它的好坏只取决于它所声称的相似程度。</li>
      </ul>
      <p>考试中会要求你说出一段文字用的是哪种论据，而更常考的是它在那里起什么作用。</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "十二种论据",
  },
  {
    kicker: "3.A · 论据的作用", title: "有目的的论据", sub: "说明、阐明、渲染气氛、举例、建立联想或强化",
    body: `
      <p class="lede">作者选用论据是为了完成某项任务。对每一条论据都要问：它在这里起什么作用？</p>
      <p>作者有策略、有目的地使用论据，来<b>说明</b>（illustrate）、<b>阐明</b>（clarify）、<b>渲染气氛</b>（set a mood）、<b>举例</b>（exemplify）、<b>建立联想</b>（associate）或<b>强化</b>（amplify）一个观点。经过策略性选择的论据同时做三件事：增强论证的有效性与推理，触动受众的情感和价值观，以及提高作者的可信度。</p>
      <p>雅各布·里斯（Jacob Riis）在 1890 年论证纽约的廉租公寓正在害死住户，他在几句话里用了三种论据：</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis，<i>How the Other Half Lives</i>（1890），第 5 章（省略了一个脚注标记）")}
      ${''}
      <ul>
        <li><b>统计数据</b>起强化作用：68.28 对 46.20，把 ‘many children die here’ 变成了一个可衡量、可比较的超额。</li>
        <li>来源是一个政府委员会，建立了可信度：这些数字不是作者的猜测。</li>
        <li>第三句是推理，不是论据：它告诉读者，为什么儿童死亡率能衡量一个街区的健康状况。</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis，第 5 章")}
      <p>这个比较是精心选的：‘the same class of people’，更拥挤，却住在更好的楼里。它回应了那些会怪罪住户的读者，并把原因归结到住房上。灵车‘只来了两次’是一个细节，渲染出了单靠统计数据做不到的气氛。</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "每种论据的用途",
  },
  {
    kicker: "4.A · 充分的论据", title: "足够，并且切题", sub: "相关、具体、充分",
    body: `
      <p class="lede">有效的论证包含充分的论据；当论据的数量和质量能为论证提供恰当的支持时，论据就是充分的。</p>
      <p>数量和质量都重要。三条薄弱的论据加起来也抵不上一条有力的。可以用四个问题来检验每一条论据：</p>
      <ul>
        <li><b>相关</b>：它针对的是这个分论点，还是旁边的某件事？图中，分论点 2 是 ‘${M.SAG.claim}’ 它的其中一块（红色）是 ‘${M.SAG.weak}’ 也许是真的，但谈的是钱，不是道路。细心的读者会把它放到一边，就像图中把它抽出来一样，分论点于是支撑不足：它下垂，中心论点也随之倾斜。</li>
        <li><b>具体</b>：它有没有指出时间、地点、数字、人物？‘Many students are tired’ 是笼统的；‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ 是具体的。</li>
        <li><b>准确且可信</b>：它是真的吗？它的来源是否有资格知道？</li>
        <li><b>有代表性</b>：它是典型的，还是把一个惹眼的个案包装成了规律？一次撞车是轶事，不是趋势。</li>
      </ul>
      <p>作文评分标准（Row B）用的是同一把尺子。‘mostly general’ 的论据在 ${M.RUBRIC.rowB} 分中只得 ${M.RUBRIC.general} 分；要得 ${M.RUBRIC.specific} 分或 ${M.RUBRIC.rowB} 分，需要 ‘specific evidence to support all claims in a line of reasoning’。</p>
      <p>然后一块相关而具体的论据（蓝色）滑进来，分论点 2 重新站平。</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "抽出无关的论据",
  },
  {
    kicker: "3.B · 中心论点", title: "论点", sub: "主要的、统领全文的分论点",
    body: `
      <p class="lede">中心论点是作者试图通过有论据支持的推理来捍卫或证明的、主要的、统领全文的分论点。</p>
      <p>每篇论证都有中心论点，但并非每篇都会用一句话把它说出来。作者的中心论点不一定是一句话或一个明确的陈述，可能需要通读全文才能识别；当它被直接表达出来时，就称为<b>中心论点句</b>（thesis statement）。</p>
      <p>亨利·戴维·梭罗（Henry David Thoreau）的 ‘Civil Disobedience’（1849）以一句著名的格言开头，但这句格言并不完全是他的中心论点：</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau，‘Civil Disobedience’（1849）")}
      ${''}
      <p>几段之后，他把它收窄为自己真正要论证的内容：</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>要找中心论点，就问：这篇文章里的其他一切，都是为了证明什么？中心论点常常在引言里，但也可能出现得较晚，分在两句话里，或只是隐含的。中心论点也不是主题（government），不是话题（我们需要多少政府）；它是作者对此所持的立场。</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "中心论点立在它的分论点上",
  },
  {
    kicker: "3.B · 预告结构", title: "有预告的中心论点", sub: "接下来的分论点，按顺序排列",
    body: `
      <p class="lede">中心论点句可以预告论证的推理思路：接下来的分论点，以及它们的顺序。</p>
      <p>图中，中心论点在任何分论点出现之前，就带着三根幽灵般的立柱：那是承诺。随后分论点升起，进入它们：先是第一个，接着是下一个，最后是末一个。</p>
      <p>玛丽·沃斯通克拉夫特（Mary Wollstonecraft）告诉读者她的书将如何构建：</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft，<i>A Vindication of the Rights of Woman</i>（1792），Introduction")}
      ${''}
      <p>约翰·斯图尔特·密尔（John Stuart Mill）在一章的开头做了同样的事，并在同一口气里表明自己的立场：</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill，<i>On Liberty</i>（1859），第 2 章")}
      ${''}
      <p>这两个假设是：被压制的意见可能是真的，以及即使它是假的，压制它也有害。每一个都成为这一章的一条分支。</p>
      <p>预告是允许的，但不是必需的。CED 说得很明确：这并不是说中心论点句必须列出论证的要点、要分析的方面或要使用的具体论据。只是列举的中心论点（‘This essay will discuss X, Y and Z’）有预告而没有表明立场，得不到任何分数。</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "中心论点许诺它的分论点",
  },
  {
    kicker: "4.B · 站得住的中心论点", title: "需要辩护的中心论点", sub: "不是事实，不是复述题目，也不是两边都讲",
    body: `
      <p class="lede">每篇作文的评分标准 Row A 都是 1 分：一个针对题目、表明站得住的立场的中心论点。</p>
      <p>图中针对同一道题目 ‘${M.PROMPT}’ 试了四个备选的中心论点。只有一个需要在下面放分论点：</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>评分标准的判定规则指出了拿不到这一分的几种情形：中心论点只是复述题目；它没有表明立场，或者立场含糊、需要读者去推断；它陈述的是一个显而易见的事实，而不是提出一个需要辩护的分论点；或者它只是说有利有弊。</p>
      <p>要写出能拿到这一分的中心论点：</p>
      <ul>
        <li><b>回答题目所问的问题</b>，用你自己的话，并选定一方。</li>
        <li><b>让它可以被反驳</b>：通情达理的读者可以不同意。</li>
        <li><b>如果可以，加上一个理由</b>（‘because …’）。中心论点可以建立一条推理思路，但不必这样做也能拿到这一分。</li>
        <li><b>把它放在读者找得到的地方</b>。它可以在任何位置，句子紧挨着时也可以不止一句，但引言的末尾是最稳妥的位置。</li>
      </ul>
      <p>中心论点可以复杂，而不必骑墙：‘Later start times help most students, but only if bus routes are redrawn to match’ 既表明了立场，又加了限定。</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "只有一个需要托住",
  },
  {
    kicker: "4.A · 分论点、论据、评述", title: "主体段", sub: "分论点、论据，以及把它们连起来的评述",
    body: `
      <p class="lede">有效地使用论据，是借助评述在论据与它所支持的分论点之间建立逻辑关系。</p>
      <p>一个主体段有三个起作用的部分，图中把它们叠了起来：上面是分论点，下面是论据，中间是红色的<b>评述</b>（commentary）。没有评述，分论点就悬在论据之上，没有连接。评述就是把它们系在一起的东西。</p>
      <ol class="passage">
        <li><b>分论点。</b>${M.PARA.claim}</li>
        <li><b>论据。</b>${M.PARA.evidence}（一个假设的学区）</li>
        <li><b>评述。</b>${M.PARA.commentary}</li>
      </ol>
      <p>评述不是对论据的概述（‘This shows that crashes went down’）。它回答的是 <i>so what</i>：这条论据为什么能证明这个分论点，排除了什么，读者现在应该相信什么。一个有用的检验：把论据盖住；如果剩下的句子仍然解释了论据本身没有说的东西，它就是评述。</p>
      <p>Row B 直接对此评分。‘summarizes the evidence but does not explain how the evidence supports the argument’ 的回答得 ${M.RUBRIC.general} 分；‘consistently explains how the evidence supports a line of reasoning’ 的得 ${M.RUBRIC.rowB} 分。</p>
      <p>一个主体段的大致比例：一个分论点，一两条论据，评述至少和论据一样多。</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "评述把论据与分论点系在一起",
  },
  {
    kicker: "4.A · 使用材料", title: "材料，嵌入并注明出处", sub: "引用、转述、概括；每一处都要注明出处",
    body: `
      <p class="lede">作者把材料与自己的论证联系起来的方法，是在句法上把一个或多个来源中引用、转述或概括的信息嵌入自己的想法之中。</p>
      <p>图中，三份假设的材料各送出一根红线进入论证，每根线都以一个出处标注结尾。引入材料有三种方式：</p>
      <ul>
        <li><b>引用</b>（quotation）：材料的原话，放在你的句子里：Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>转述</b>（paraphrase）：用你自己的话重述一段文字，篇幅与原文差不多。</li>
        <li><b>概括</b>（summary）：材料的要点，篇幅短得多。</li>
      </ul>
      <p>无论用哪一种，作者都要借助评述把材料恰当地融入自己的推理思路，并且必须通过<b>注明出处</b>（attribution）、引注或参考，承认他人的文字、观点、图像、文本和其他知识产权。</p>
      <p>在材料之间做选择（综合性作文，即第 5 章，会完整讲解）：</p>
      <ul>
        <li>有些材料比其他的更可靠、更可信。要问：谁写的，他知道什么，他能从中得到什么。</li>
        <li><b>立场</b>（position）和<b>视角</b>（perspective）是不同的。两份材料可以从不同的视角出发而持相同的立场：交通安全研究者和开校车的家长，都可以因不同的原因而赞成推迟上课时间。</li>
        <li>最有力的论证会认识到自己材料的偏见与局限，并予以说明。一份材料在多大程度上考虑了其他立场，就反映出它在多大程度上有偏见。</li>
        <li><b>综合</b>（synthesis）要求考虑、解释并把他人的论证融入自己的论证：选出最相关的信息，把恰当而具体的材料作为你论证的一部分结合起来，而不是把材料一份份地巡礼一遍。</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "每份材料都被穿线并标注",
  },
  {
    kicker: "3.C · 限定分论点", title: "用修饰语加以限定", sub: "把分论点修剪到论据所能承受的程度",
    body: `
      <p class="lede">因为论证通常是持续讨论的一部分，有效的论证常常避免用绝对的措辞来表述分论点、推理和论据。</p>
      <p>对某个主题或议题的复杂性缺乏了解，可能导致<b>过度简化</b>（oversimplification）或<b>以偏概全</b>（generalizations）。图中，分论点 ‘${M.QUALIFY.absolute}’ 在两侧都伸出了它的支撑之外，而伸出的部分（红色）下垂。修饰语把它修剪到立柱所能托住的程度：‘${M.QUALIFY.qualified}’</p>
      <p>作者可以有策略地使用词、短语和分句作为<b>修饰语</b>（modifiers），来限定或限制论证的范围：</p>
      <table class="data">
        <tr><th>词</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>短语</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>分句</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>梭罗在 ‘Civil Disobedience’ 开头几行之后，就做了精确的限定：</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau，‘Civil Disobedience’（1849）")}
      ${''}
      <p>‘At best’、‘most … usually’、‘all … sometimes’：每个修饰语都恰如其分地定下了分论点的大小。‘All governments are inexpedient’ 很容易被驳倒；‘all governments are sometimes inexpedient’ 则很难否认。</p>
      <p>限定不是削弱。带限定的分论点是作者能够完全捍卫的；绝对的分论点则会招来一个就能把它推倒的反例。过度限定（‘it might perhaps sometimes be possible’）是相反的失败：分论点小到无关紧要。</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "修剪到与它的支撑相称",
  },
  {
    kicker: "3.C · 反方论点", title: "反方论点、让步、反驳", sub: "回应另一方",
    body: `
      <p class="lede">作者在驳斥、反驳或让步于相反的论证和相矛盾的论据时，会提高自己的可信度。</p>
      <p><b>反方论点</b>（counterargument）是一个相反的分论点，或是反对你的论据。图中它从侧面（红色）推来。作者可以用三种方式回应它，CED 对每一种都作了界定：</p>
      <ul>
        <li><b>让步</b>（concede）：承认对立的立场或分论点全部或部分是对的，同意它在另一组情形下是对的，或承认自己论证的局限。图中让出了一块。</li>
        <li><b>反驳</b>（rebut）：对一个论证及其论据提出对照的视角，或提供另外的论据，以提出对立分论点全部或部分无效。图中撑住了。</li>
        <li><b>驳斥</b>（refute）：用论据证明对立的立场或分论点全部或部分无效。反驳是回应；驳斥是证明。</li>
      </ul>
      <p>托马斯·潘恩（Thomas Paine）在 1776 年为美国独立辩护，在两段话里把三者都做了：</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine，<i>Common Sense</i>（1776）")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ 和 ‘say some’ 引出反方论点；‘Nothing can be more fallacious’ 和牛奶与肉的类比反驳了第一条。‘Is true … is admitted’ 对受到保护这一事实让步，而转折（‘from the same motive’）则反驳了人们由此得出的结论：英国保护的是自己的贸易，而不是美洲。</p>
      <p>可以用过渡语引出反方论点：<i>some argue</i>、<i>critics claim</i>、<i>admittedly</i>、<i>granted</i>、<i>of course</i>、<i>it is true that</i>，随后跟着转折：<i>but</i>、<i>yet</i>、<i>however</i>、<i>even so</i>。并不是所有论证都要明确地处理反方论点。</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "一次推，让出一块，一次撑住",
  },
  {
    kicker: "4.C · 限定你自己的分论点", title: "在自己的写作中让步", sub: "先承认一点，再转过来",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower，告别演说，1961 年 1 月 17 日")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "艾森豪威尔")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "让你让得起的，然后撑住",
  },
  {
    kicker: "3.C · 其他视角", title: "一场持续的对话", sub: "支持、补充或推翻的论据",
    body: `
      <p class="lede">有效地加入一场关于某个主题的持续对话，意味着要与那些已经被考虑过、争论过的立场交锋。</p>
      <p>密尔（Mill）论证了了解对方立场的必要，说得比此后大多数作者都好：</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill，<i>On Liberty</i>（1859），第 2 章")}
      ${''}
      <p>论据和材料，要么<b>支持</b>（support）、要么<b>补充</b>（complement）、要么<b>推翻</b>（contradict）作者的中心论点。图中来了三块新的论据：</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>支持，是给已经提出的分论点增加分量；补充，是增加一个新的理由；推翻，则落在中心论点说得过头的那一部分之下（红色），使它下垂。考虑并使用新的论据，可能需要修订中心论点句和/或改变推理思路。于是 ‘${M.REVISED.before}’ 变成了 ‘${M.REVISED.after}’</p>
      <p><b>其他视角</b>（alternative perspective）是看待这个议题的另一种方式（公交司机的、教练的、上夜班的家长的），而不只是相反的立场。点出一种视角，并说明你的分论点在哪里依然成立、在哪里不成立，是限定分论点的一种方式，也是高阶表现那一分（Row C）所奖励的做法之一：‘identifying and exploring complexities or tensions’。</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "新的论据，与修订后的中心论点",
  },
  {
    kicker: "3.A · 阅读题", title: "关于分论点的阅读题", sub: "分论点、论据，以及它起什么作用",
    body: `
      <p class="lede">第一部分约有一半是针对两篇文章的阅读题。涉及分论点与论据的题目，有几种容易辨认的形式。</p>
      <ul>
        <li><b>找出分论点</b>：‘Which of the following best states the writer’s claim in lines 12–18?’ 或 ‘the writer’s position on …’。要选出陈述了文章所捍卫的某个立场的选项，而不是某个细节或话题。</li>
        <li><b>论据的作用</b>：‘The example in the third paragraph serves primarily to …’。答案要说出这条论据为分论点做了什么（说明、支持、驳斥、限定），而不只是它说了什么。</li>
        <li><b>论据的种类</b>：‘In lines 20–24 the writer relies chiefly on …’（轶事、统计数据、专家证词、类比）。</li>
        <li><b>中心论点及其预告</b>：‘Which of the following best describes the overarching thesis?’ 或 ‘The first paragraph prepares the reader for …’。</li>
        <li><b>限定</b>：‘The writer qualifies the claim in line 9 by …’，或 ‘the phrase “at best” serves to …’（限制、让步、承认）。</li>
        <li><b>反方论点</b>：‘In lines 30–35 the writer addresses the objection that …’；‘the writer concedes that … but argues …’。</li>
      </ul>
      <p>有帮助的习惯：</p>
      <ul>
        <li>读选项之前，先用自己的话说出这几行在论证中起什么作用。</li>
        <li>一个选项可能对文章来说是真的，对这道题来说却是错的：它描述的是另一段，或是论据说了什么，而不是论据起什么作用。</li>
        <li>留意动词和分量。‘Proves’、‘always’、‘rejects entirely’ 通常比文章本身说得更强；‘suggests’、‘acknowledges’、‘qualifies’ 往往符合一位谨慎的作者。</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "找出每个部分及其承载的内容",
  },
  {
    kicker: "4.A · 写作题", title: "关于论据的写作题", sub: "哪条论据最能支持这个分论点",
    body: `
      <p class="lede">写作题会给你一篇学生的草稿，句子编了号，要求你按作者的意图来修改。其中涉及分论点与论据的题目是最常见的几种之一。</p>
      <ul>
        <li><b>最能支持</b>：‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ 答案要具体，并且与那个分论点相关，而不是泛泛地谈全文的话题。</li>
        <li><b>最能确立立场</b>：‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ 先读完整篇草稿：正确的版本陈述的是草稿其余部分所捍卫的分论点。</li>
        <li><b>展开一次让步</b>，或<b>引入一个反方论点</b>：答案要就同一个议题，公平地陈述对方的分论点。</li>
        <li><b>限定一个分论点</b>：答案用一个草稿中的论据能够证明的修饰语来限制它的范围。</li>
      </ul>
      <p>图中，有三个选项被递向红色分论点 ‘${M.SAG.claim}’ 之下的缺口：</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>过于笼统的那块谈的是话题，却够不到这个分论点：疲倦不等于不安全。偏离分论点的那块谈的是另一个好处。只有第三块谈的是青少年司机和安全，并且足够具体，算得上数。</p>
      <p>陷阱反复出现：一个选项是真的，但偏离了分论点；一个相关，但含糊；一个生动，但没有代表性；一个支持的是相反的立场；一个只是把分论点换个说法重复一遍。</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "哪一块适合这个分论点？",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["常用来", e.use], ["例如", e.eg]] });
export const PLATES = {
  evidence: { text: "论据：分论点所立足的东西。每一种在这里都有自己的形状；三个分论点之下，是六种各一的六条论据。", facts: () => [["这里的种类", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "分论点：中心论点成立的理由，每一个都是需要自己辩护的立场。在作文中，常常是主体段的主题句。", facts: () => [['claims', `${M.ARCH.length}`], ["各自立在", "2 条论据"]] },
  thesis: { text: "中心论点：主要的、统领全文的分论点，整篇论证都是为捍卫它而存在。它立在分论点上，而不是直接立在论据上。", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "正在落下"]] },
  claim1: { text: "分论点：读者可能怀疑的立场。没有论据，它只是一个意见。", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "它的论据：这里是统计数据和一位专家的意见。论据和/或推理是为分论点辩护的东西。", facts: () => [['kinds', "统计数据、专家意见"]] },
  kinds: { text: `CED 列出的 ${N} 种论据，每块方砖一种。依次升起。`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "相关的论据：它与自己所在的分论点有关。", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "无关的论据：也许是真的，但谈的是这个分论点之外的东西。把它拿走，分论点需要的东西没有任何变化，同时也显示出真正托着它的是什么。", facts: () => [["它说的", M.SAG.weak], ["分论点谈的", "道路安全，而不是钱"]] },
  strong: { text: "相关而具体的论据：关于这个分论点，带有时间、地点或数字。分论点一直需要的东西。", facts: () => [['sufficient', "数量和质量合在一起"]] },
  sagclaim: { text: "中心论点的一部分之下的两个分论点。一个分论点的水平，只取决于它最弱的支撑，中心论点随之倾斜。", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "有预告的中心论点：它幽灵般的立柱就是它所许诺的分论点，按它点名的顺序排列。", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "不：中心论点可以预告，不是必须预告"]] },
  ppillars: { text: "分论点逐个升起，进入中心论点所许诺的位置。推理思路沿着预告展开。", facts: s => [["就位", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "题目。中心论点必须回应它，并持有自己的立场，而不是复述它。", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "分论点与论据：只有站得住的中心论点才需要它们。事实本来就立在地面上了。", facts: () => [["需要它的是", "别人可能提出异议的立场"]] },
  candidate: { text: "一个备选的中心论点，对照 Row A 检验。", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "分论点：主题句，这一段将要证明的立场。", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "论据：具体、相关的支持（这里是一个假设学区的撞车记录）。", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "评述：作者对论据如何、为何证明分论点的解释。没有它，分论点就悬空了。", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "你的论证：材料用于其中，而不是取代它。", facts: () => [["已注明出处的材料", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}：${sr.what}（假设的）。`, facts: () => [["引入方式", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "出处标注：每一处引用、转述或概括都注明其来源。在综合性作文中，用 (Source A) 或对材料的描述。", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "一个缺少一处支撑的分论点，向缺口倾斜。", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["它合适吗？", c.key === 'fit' ? "是：切合分论点，并且具体" : c.key === 'general' ? "不是：只在话题上，太含糊，够不到分论点" : "不是：谈的是另一个好处"]] }])),
  qpillars: { text: "支撑：两个分论点立在各自的论据上。分论点可以像这样宽，但不能更宽。", facts: () => [['evidence', "4 条"]] },
  qslab: { text: "带限定的分论点，被修饰语修剪到论据所能承受的程度。", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "过度延伸：一个绝对的分论点，伸出了它的支撑之外。一个反例就能把它推倒。", facts: () => [['absolute', M.QUALIFY.absolute], ["修剪用", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "一篇论证：一个中心论点之下的两个分论点。", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "反方论点：一个相反的分论点，或相矛盾的论据，压向中心论点。", facts: () => [["引入方式", "some argue, critics claim, it is said"]] },
  concede: { text: "让步：承认对方有一部分是对的，或在其他情形下是对的，或承认自己论证的局限。", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "反驳：一个对照的视角或另外的论据，表明对立的分论点或其中一部分无效。若有证明它的论据，就成了驳斥。", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "中心论点，在新论据出现前后。", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "中心论点说得过头的地方：“every” high school。相矛盾的论据显示它在哪里不成立。", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `新的论据 ${e.name.toLowerCase()} 中心论点。`, facts: () => [['', e.text]] }])),
};
