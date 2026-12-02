// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "第 7 章", title: "精选作品与展示", sub: "综合、评议、文字写作和分数",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("艺术家和设计师会对如何呈现自己的作品做出选择。他们的选择会影响观者的诠释。", "CED，大概念 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "五件作品和它们的文字",
  },
  {
    kicker: '7.1', title: "精选作品要求什么", sub: "五件作品；相关的、不相关的，或两者兼有",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["评分标准"], [["创作体现 2-D 技能的作品"], ["创作体现材料、过程和想法综合的作品"], ["用文字指出所用的材料、过程和想法"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "相关的、不相关的，或两者兼有",
  },
  {
    kicker: '7.2', title: "综合", sub: "无关、相关、综合",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "三个要素，一件作品",
  },
  {
    kicker: '7.2', title: "材料、过程和想法", sub: "每个词的含义，以及如何描述综合",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "评分标准的定义", "例如"], [["材料", `“${M.MPI[0].def}”`, "水粉、捡来的纸板、蓝晒纸、线、手机的相机传感器"], ["过程", `“${M.MPI[1].def}”`, "剪切、叠层、遮盖、印制、缝纫、扫描；以及概念性的过程：收集、排序、转译、擦除"], ["想法", `“${M.MPI[2].def}”`, "等待是一种共有的仪式；记忆是会被磨损的东西；地图是一种肖像"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "材料、过程、想法",
  },
  {
    kicker: '7.3', title: "“精选作品”的评分标准", sub: "一个 1 到 5 的分数，对应三项标准",
    body: `
      <p class="lede">“精选作品”得到一个 1 到 5 的整体分数。三项标准一起阅读：A，书面证据；B，2-D 技能；C，材料、过程和想法。</p>
      ${tbl(['', "A. 书面证据", "B. 2-D 技能的视觉证据", "C. 材料、过程和想法之间的视觉关联"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>按列来读。<b>A</b> 只变化一次，在 2 和 3 之间：“may identify”变成“identifies”。<b>B</b> 每一级都上升：little to no、rudimentary、moderate、good、advanced（几乎没有、初级、中等、良好、高级）。<b>C</b> 在 1 和 2 都是“little to no evidence”，然后是 evident but unclear、evident，只有在 5 才是“evident and demonstrate synthesis”。</p>
      <p>总的评分说明：</p>
      ${q("应用评分标准时，根据证据占优原则给分。回答可能不满足所有标准。如果书面证据与作品完全无关，可能得到的最高分是 2。", "2026 年评分指南，精选作品")}
      <p>评分标准术语把<b>占优</b>（preponderance）定义为“more than half”。这 ${n} 件作品是作为一组来评分的，所以分数取决于大部分证据所在的位置，而不是最好的作品或最差的作品。图中，假设的作品集的证据所在的方砖用浅红色标出，下面的标记显示它得到的分数。</p>
`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "三项标准，五个水平",
  },
  {
    kicker: '7.3', title: "判定规则", sub: "书面证据关卡、技能水平、综合",
    body: `
      <p class="lede">评分标准的判定规则说明了怎样阅读它，分三步。</p>
      <p><b>A. 审阅书面证据。</b></p>
      ${q("如果书面证据没有指出材料、过程和想法，这份作品集只能得到分数档 1 和 2。如果书面证据指出了材料、过程和想法，这份作品集可以得到全部五个分数档。", "判定规则 A")}
      <p>这是一道关卡，就是图中的蓝色墙。无论作品多强，只要文字没有指出全部三者，分数就封顶在 2。文字“completely unrelated to the works”时，同样封顶在 2。</p>
      <p><b>B. 审阅 2-D 技能</b>，确定它们的成就水平：</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. 阅读书面证据，然后评价</b>材料、过程和想法之间的视觉关联：</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>图中依次展示 ${M.CASES.length} 份假设的作品集。两份作品同样是良好的作品（水平 4），分别得 ${M.swScore('identifies', 4)} 和 ${M.swScore('missing', 4)}：第二份把想法字段只写成了标题。评分也只看学生自己创作的部分：“Automated imagery is not evidence of skill,”最终作品中的生成式 AI 图像不计分；评分者只给学生自己创作的部分评分。</p>
`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "书面证据关卡",
  },
  {
    kicker: '7.4', title: "书面字段", sub: "每件作品五个字段，及其限制",
    body: `
      <p class="lede">对 ${n} 件作品中的每一件，你要填写五个简短的字段。每个都有字符限制，“including spaces.”</p>
      ${tbl(['field', "精选作品", "持续探究"], [["想法在视觉上清晰可见", `${lim('ideas')}`, '—'], ["使用的材料", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["使用的过程", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["数字工具", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["图像出处", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>与持续探究有两处不同：“精选作品”要求写出每件作品中<b>视觉上清晰可见的想法</b>，而且它的过程字段更短（${lim('processes')} 个字符，而不是 ${M.limit('processes', 'SI')} 个）。持续探究还要求写出每件作品的尺寸，以及两个 ${M.SI.prompt} 字符的提示（第 6 章）。</p>
      <p>CED 说明了评分者奖励什么：</p>
      ${q("从评价角度看，最成功的回答是这样的：与提交的作品图像明确相关，直接而完整地回应提示，并提供作品中所显示的材料、过程和想法的娴熟综合的进一步证据。回答不评价拼写、语法或标点是否正确。", "CED，“精选作品”部分")}
      <p>图中每根条的长度就是对应字段所允许的长度。拼写不计分，但相关性计分：一个字段必须回答它自己的提示，说的是它旁边那件作品。</p>
`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "五个字段及其限制",
  },
  {
    kicker: '7.4', title: "写出有力的证据", sub: "具体、不那么显眼、并且在作品中看得到",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "先是较弱的条目，再是较强的条目",
  },
  {
    kicker: '7.4', title: "来源、出处和 AI", sub: "艺术诚信：注明出处并加以转化",
    body: `
      <p class="lede">所有提交的作品都必须是学生的原创。你用过的任何已经存在的东西，都必须注明出处，并由你加以改变。</p>
      <p>提交时你要声明：“I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.”使用“preexisting photographs, images, or works of any kind”的作品必须同时做到：</p>
      <ul>
        <li>“Give full credit to any preexisting work”（<b>图像出处</b>字段，最多 ${lim('citation')} 个字符）；</li>
        <li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>
      <p>图中，一张注明出处的来源照片（蓝色）被切成条，错开、展开，并在上面作画（红色）：这种转化在作品本身中看得见，而不只是在文字里宣称。</p>
      <p><b>AI</b>，按 2026 年评分指南：</p>
      ${tbl(['allowed', "不允许"], [["早期阶段的生成式 AI：研究、构思、练习、实验、修改", "用生成式 AI 创作最终提交的作品"], ["在任何阶段用非生成式 AI 编辑你自己的图像", "最终作品中编辑软件内的生成式功能：“Any AI feature that generates or inserts new content … is treated as generative.”"]])}
      <p>已有的图像包括“imagery generated by tools or systems”：它同样必须注明出处并加以可观察的转化。不注明来源或用生成式 AI 创作最终作品，都可能导致成绩被取消。同一件作品也不得用于不止一份 AP 艺术与设计作品集。</p>
`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "一个注明出处的来源，经过转化",
  },
  {
    kicker: '7.5', title: "评议", sub: "描述、分析、诠释、评价",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "四种看法",
  },
  {
    kicker: '7.5', title: "语境与呈现", sub: "何时、何地、如何、为何、由谁；向观者展示作品",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("语境是关于一件作品在何时、何地、如何、为何、由谁创作和观看的信息。语境影响创作者和观者如何诠释一件作品。", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "创作与观看",
  },
  {
    kicker: '7.6', title: "拍摄 2-D 作品", sub: "光线均匀、与镜头垂直、裁切到边缘",
    body: `
      <p class="lede">评分者只看得到你的图像。一件好作品如果拍得暗、歪、杂乱，就按照照片所显示的来评分。</p>
      ${q("为作品集用数码方式拍摄艺术与设计作品和过程记录时，务必检查每张图像的光线、对焦和整体清晰度，以确保清晰可辨。", 'CED')}
      <p>CED 列出了无益的情况：图像${M.BAD_IMAGES.slice(0, -1).join(', ')}，或者有${M.BAD_IMAGES.at(-1)}。图中以一件假设的 ${M.PHOTO.W} × ${M.PHOTO.H} 英寸的作品，演示通常的补救办法：</p>
      <ul>
        <li><b>光线均匀。</b>一盏灯在左边 ${M.PHOTO.ANG}°，离中心 ${M.PHOTO.L} 英寸，使远边得到的光只有近边的 ${pc(M.ONE_LAMP)}（平方反比定律，再乘以角度的影响）。右边再放一盏同样的灯，能让每一点的亮度都接近中心的 ${pc(M.TWO_LAMP - 1)} 以内。来自窗户的、避开直射阳光的漫射日光也行。</li>
        <li><b>与镜头垂直。</b>把作品倾斜 ${M.PHOTO.tilt}°，对着 ${M.PHOTO.cam} 英寸外的相机，它的远边会比近边窄 ${pc(1 - M.KEY)}：这就是梯形变形。把相机放在作品的中心线上，镜头与画面平行。</li>
        <li><b>裁切到边缘。</b>让画面填满，再把墙、画架和你的手裁掉：不要有干扰的背景。</li>
        <li><b>颜色准确、对焦清晰。</b>让照片与作品的实物外观一致（白平衡，不加滤镜），并保持清晰。你声明过你的图像“accurately represent my actual work.”</li>
      </ul>
      <p>CED 对文件的建议：在高分辨率文件中编辑，然后另存一份符合 AP 数字作品集规格的副本（发布在 apstudents.org/digitalportfolio），并把图像存放在“more than one location.”</p>
`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "光线、角度、裁切",
  },
  {
    kicker: '7.7', title: "作品集如何变成分数", sub: "两个部分，加权；评分者；2025 年的分数",
    body: `
      <p class="lede">每个部分各得一个分数；两者加权后合成一个 1 到 5 的 AP 分数。</p>
      ${tbl(['part', "在其部分中的权重", "占 AP 分数的比例"], [...M.SI_ROWS.map(r => [`持续探究，${r.key} 行：${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["精选作品（一个整体分数，1–5）", '—', `${M.SW.weight}%`]])}
      <p>所以“精选作品”的权重比持续探究的任何一行都大：${M.SW.weight}%，而 B 行或 C 行是 ${M.ofTotal(SIR('B').w)}%。</p>
      <p><b>评分者。</b>作品集由大学教师和资深 AP 教师评分。对两个部分，“multiple readers independently score student work”（每个部分至少由 ${M.READERS} 位评分者阅读），如果他们的分数有分歧，“an experienced reading leader adjudicates and assigns a final score.”分数“are weighted and converted into a composite AP score on a 1–5 scale.”AP 分数是标准参照的，不是按曲线划分的。</p>
      <p><b>2025 年的分数</b>，AP 2-D 艺术与设计（${M.N2025.toLocaleString('en-US')} 名学生）：</p>
      ${tbl(["AP 分数", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}% 得 3 分或更高。最常见的分数是 3。</p>
`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "权重与 2025 年的分数",
  },
  {
    kicker: '7.8', title: "选出那五件", sub: "综合最强、技能最强、想法清晰可见",
    body: `
      <p class="lede">你的成品可能比名额多。选出最能体现评分标准所奖励内容的 ${n} 件，因为这一组是一起评分的。</p>
      <ul>
        <li><b>综合优先。</b>水平 5 要求的关联是“evident and demonstrate synthesis.”一件很美的作品，如果材料和想法毫不相干，就只是较低水平的证据。</li>
        <li><b>技能。</b>优先选择 2-D 技能良好到高级的作品：对元素和原则有清晰的掌控。</li>
        <li><b>想法，看得见。</b>CED 要求“visual evidence of the written idea in all five works.”如果你指不出想法在哪里体现，就换一件作品，或者重写。</li>
        <li><b>一致性。</b>分数取决于证据占优，也就是超过一半的证据。四件强作品加一件弱作品，大部分证据是强的；三件加两件，多数就悬在一件作品上。要替换最弱的那件，而不是为了多样性再加一件。</li>
        <li><b>相关与否</b>由你决定；两者都允许。一组相关的作品可以展现广度；一组不相关的作品必须每件各自站得住。</li>
        <li><b>然后是文字</b>：每个字段，全部 ${n} 件作品，都要指出材料、过程和想法。没有它，这一组就封顶在 2。</li>
      </ul>
      <p>图中把 ${M.POOL.length} 件假设的候选作品分类，每件都标出了技能水平和综合水平；两者都最强、想法也清晰可见的 ${n} 件升上墙面。“精选作品”可以包括你持续探究中的作品。要在 ${M.DEADLINE} 之前留出拍照和写作的时间。</p>
`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "十件候选，选出五件",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `${n} 件精选作品：每件都是成品，与其他几件作为一组一起评分。`, facts: s => [['now', `第 ${M.cycle(s, 'wall', n).k + 1} 件，共 ${n} 件`], ["在其部分中的权重", `${M.SW.weight}%`]] },
  motif: { text: "共同的图案：红色圆圈把三件作品联系起来。另外两件不相关，使这一组成为组合，CED 允许这样。", facts: () => [['allowed', "相关的、不相关的，或两者兼有"]] },
  cards: { text: "每件作品旁边的书面证据：视觉上清晰可见的想法、材料、过程、数字工具、图像出处。", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `材料：${M.MPI[0].def}。`, facts: () => [["书面字段", `${lim('materials')} characters`]] },
  proc: { text: `过程：${M.MPI[1].def}。`, facts: () => [["书面字段", `${lim('processes')} characters`]] },
  idea: { text: `想法：${M.MPI[2].def}。`, facts: () => [["书面字段", `${lim('ideas')} characters`]] },
  links: { text: "各要素之间看得见的联系：作品是相关的，但每个部分仍然可以单独拿出来。", facts: () => [["评分标准水平", "3 到 4：明显"]] },
  whole: { text: "综合：“coalescence/integration of materials, processes, and ideas.”组合起来的效果大于各部分之和。", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["评分标准水平", '5']] },
  rubric: { text: "评分标准：A 行（书面证据）、B 行（2-D 技能）、C 行（材料、过程、想法）；列是五个分数档。红色：证据所在的位置。", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "判定规则 A：文字没有指出材料、过程和想法，只能得分数档 1 和 2；与作品完全无关的文字使分数封顶在 2。", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "分数：视觉证据所在的位置，除非被书面证据规则封顶。", facts: s => [["视觉证据", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "每个字段的限制，以字符计，包括空格。", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `一件假设作品（${M.WORK}）的条目：先是较弱的一组，再是较强的一组。`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "一张已有的照片。可以使用它，前提是注明出处并加以可观察的转化。", facts: () => [['must', "给予充分署名"]] },
  transform: { text: "学生的作品：来源被切成条，错开、展开，并在上面作画。变化在作品中看得见。", facts: () => [['must', "超越单纯的复制"]] },
  cite: { text: "图像出处：来源从哪里来，写在作品自己的字段里。", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "一件假设的学生作品：浅色底板上的一个红色圆圈、三根灰色条和一个蓝色方块。", facts: () => [['components', "3 个形状"]] },
  describe: { text: "描述：指出并列出那里有什么，暂时不作评判。", facts: () => [['found', "红色圆圈、灰色条、蓝色方块"]] },
  analyze: { text: "分析：各个组成部分如何相互作用。对比（红对灰）和平衡（方块对圆圈）。", facts: () => [['principles', "对比、平衡、重复"]] },
  viewers: { text: "诠释：观者通过自己的经历解读作品。创作者也是观者。", facts: () => [['readings', "3 种，各不相同"]] },
  criteria: { text: "评价：用视觉证据把作品与标准作比较。对作品集来说，标准就是评分标准。", facts: () => [['criteria', "综合、2-D 技能、想法清晰可见"]] },
  context: { text: "语境：一件作品在何时、何地、如何、为何、由谁创作和观看。", facts: () => M.CONTEXT.map(c => [c, "创作 · 观看"]) },
  workP: { text: `墙上一件假设的 ${M.PHOTO.W} × ${M.PHOTO.H} 英寸的作品。它的灰度显示每个部分得到多少光。`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["灯亮着", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `两盏相同的灯，各在一侧，成 ${M.PHOTO.ANG}°，离中心 ${M.PHOTO.L} 英寸。`, facts: () => [["一盏灯：远边", `近边的 ${pc(M.ONE_LAMP)}`], ["两盏灯：边缘", `中心的 ${pc(M.TWO_LAMP)}`]] },
  camera: { text: `相机放在作品的中心线上，距离 ${M.PHOTO.cam} 英寸，镜头与画面平行。`, facts: () => [[`倾斜 ${M.PHOTO.tilt}°`, `远边宽度为 ${pc(M.KEY)}`]] },
  photo: { text: "相机记录下的东西。最后裁切到作品的边缘，周围没有墙。", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `AP 分数的权重：精选作品 ${M.SW.weight}%；持续探究的四行 ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}。`, facts: () => [["精选作品", `${M.SW.weight}%`], ["持续探究", `${M.SI.weight}%`]] },
  readers: { text: `评分者：每个部分至少由 ${M.READERS} 位独立阅读；分数有分歧时由评分组长裁定。`, facts: () => [["每个部分的评分者人数", `至少 ${M.READERS}`]] },
  dist: { text: `AP 2-D 艺术与设计，2025 年：${M.N2025.toLocaleString('en-US')} 名学生。红色：3 分及以上。`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "留在桌上的候选作品：技能或综合较弱，或者想法在作品中看不出来。", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `选中的 ${n} 件：技能和综合都最强，且想法清晰可见。`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `技能 ${M.POOL[i].skill} · 综合 ${M.POOL[i].mpi}`]) },
};
