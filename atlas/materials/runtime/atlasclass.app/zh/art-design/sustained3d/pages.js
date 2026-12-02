// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')}如否，<b>${g.no}</b>。${i === row.gates.length - 1 ? " 如是，<b>3</b>。" : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>每张图像的字段</th><th>上限</th><th>第${M.EX_I + 1}张图像（假设的）</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max}个字符</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>Size（高 × 宽 × 深）</td><td>单位英寸</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>图像（假设的）</th><th>类型</th><th>尺寸</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>行</th><th>标准</th><th>技能</th><th>权重</th><th>得分</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "Sustained Investigation（持续探究）", sub: "练习、试验和修改，并评分",
    body: `
      <p class="lede">你的AP 3D艺术与设计分数中较大的一半，是一次用材料完成的长期研究：${M.N_IMAGES}张图像，由你自己选定的一个问题引导。</p>
      ${q("Sustained Investigation is work united by a single guiding inquiry. It involves practice, experimentation, and revision using materials, processes, and ideas.", "CED，Sustained Investigation部分")}
      <p>没有笔试。作品集分两个部分：<b>Sustained Investigation</b>占总分的${pc(M.SHARE.si)}，<b>Selected Works</b>占${pc(M.SHARE.sw)}（第6章）。Sustained Investigation要求‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’</p>
      <p>图中，一项虚构探究的${M.N_IMAGES}张图像一张接一张挂上墙，一条红线（即探究）穿过每一张。有些是完成的作品，有些是过程记录（蓝色卡片：试验、草图），还有两张是特写细节。</p>
      <p>本章涵盖：每张图像要提交什么、写什么；<b>练习</b>、<b>试验</b>和<b>修改</b>各是什么意思；怎样给图像排序；两条写作提示；四条评分标准的行及其判定规则；以及关于原创性和AI的规则。</p>
      <p>这项工作可能耗时超过一个学年：CED说作品集的作品‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "十五张图像，一个探究问题",
  },
  {
    kicker: "SI", title: "每张图像要提交什么、写什么", sub: "15张图像；Materials、Processes、Digital Tools、Size、Citation",
    body: `
      <p class="lede">对AP 3D艺术与设计的Sustained Investigation，学生必须提交${M.N_IMAGES}张数码图像，用来展示：</p>
      <ul>
        <li>Sustained investigation through practice, experimentation, and revision</li>
        <li>Sustained investigation of materials, processes, and ideas</li>
        <li>Synthesis of materials, processes, and ideas</li>
        <li>3-D skills</li>
      </ul>
      <p><b>每张图像</b>你要填五个字段。字符上限含空格。图为虚构探究的第${M.EX_I + 1}张图像填写这些字段，并用三根红杆测量作品：</p>
      ${fieldTable}
      <p>Processes得到的空间最多：这里是${M.FIELDS[1][1]}个字符，而Selected Works是${M.SW_PROCESSES}个。用它说明你做了什么、按什么顺序，必要时加上数字（多少个单元、什么角度）。</p>
      ${q("For images that document process or show detail, students should enter “N/A” for size … For digital and virtual work, students should enter the size of the intended visual display.", "CED，AP 3-D Art and Design Portfolio Exam")}
      <p>如果你使用了已有的来源材料，必须在相应的书面字段中指明并注明出处。CED还要求‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "每张图像五个字段",
  },
  {
    kicker: '5.2', title: "练习", sub: "同一种材料、工艺或想法，一遍又一遍",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("Practice is repeatedly using a material, process, or idea over a period of time. Practice should support learning and development.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "同一只容器，做五次",
  },
  {
    kicker: '5.3', title: "实验", sub: "如果……会怎样？",
    body: `
      <p class="lede">练习是重复；试验是改变一点东西，看看会发生什么。</p>
      ${q("Experimentation is testing a material, process, or idea. An experiment can begin with a question as simple as <i>What if . . . ?</i> Experimenting involves trying something different. Results can be surprising, sparking new ways of thinking about and using components.", 'CED')}
      <p>图中，一个简单的叠起的形体用三种方式测试，而一个蓝色的副本，即对照，保持原样：</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? " 各层散开，形体变成一组漂浮的面。" : t.key === 'void' ? " 一个塞子滑出，虚空间穿过体块打开。" : ` 每一层多转一点，到顶部达到${t.deg}°，方块变成了一个扭转体。`}</li>`).join('')}</ul>
      <p>可以的话一次只改变一件事，这样你就知道是什么造成了结果；即使失败也要保留试验：一次引出新方向的失败试验是强有力的视觉佐证。在3D作品中，试验可以测试材料（同一个形体用黏土、金属丝、卡纸做）、工艺（用雕刻代替搭建）或想法（同一个形体放大到人的尺度）。</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "如果……会怎样？",
  },
  {
    kicker: '5.4', title: "修改", sub: "把实际状态和理想状态带到一起",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("Practice and experimentation often include revision to modify, clarify, or reimagine works and ideas. Revision can be spontaneous, quick changes made during the working process. Revision can be methodical, complex, substantial changes made after stopping to evaluate work. Revision is often based on bringing together actual and desired states of work. It can include consideration of relationships of materials, processes, and ideas.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "先实际，后理想",
  },
  {
    kicker: '5.5', title: "一项探究如何在15张图像中展开", sub: "顺序、过程记录与细节",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("There is no required order; images should be presented to best demonstrate sustained investigation through practice, experimentation, and revision using materials, processes, and ideas.", "CED，Additional information about the Sustained Investigation section")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "探究，按顺序",
  },
  {
    kicker: '5.6', title: "写作提示1：探究", sub: `${M.PROMPT_MAX} 个字符，包括空格`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED，Writing prompt 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "示例探究（假设的）")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "提示1，裁剪到合适",
  },
  {
    kicker: '5.7', title: "写作提示2：它是如何发展的", sub: `${M.PROMPT_MAX} 个字符，包括空格`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED，Writing prompt 2")}
      <p>The CED gives a plan for it:</p>
      ${q("Consider writing about what was done, how it was done (practice, experimentation, and revision in relation to questions), and why it was done (to conduct a sustained investigation through art and design)", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "提示2，裁剪到合适",
  },
  {
    kicker: "SI", title: "A 行：探究", sub: `占该部分的${pc(A.weight)}；书面和视觉证据`,
    body: `
      <p class="lede">A行问的是：是否有一个真正的探究，它是否体现在作品中。</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>书面证据没有指出探究。</td><td>书面证据指出了探究，并且视觉证据展示了对探究的探索。</td><td>书面证据指出了探究，并且视觉证据展示了该探究，并且该探究引导了sustained investigation的发展。</td></tr></table>
      <p>判定规则，在提示1之后按顺序阅读：</p>
      ${rules(A)}
      ${q("只是指出主题或题材的问题或陈述，不是探究。", "CED，A行判定规则")}
      <p>图中，评分标准的每一行是一条关卡通道，每条判定规则一道关卡。一份虚构的作品集（红色）沿通道走；在第一个“否”处，一根杆落下横在关卡前，作品集得到该规则对应的分数。三份作品集依次运行，分别停在1、2和3分。</p>
      <p>‘Guides’有它自己的定义：‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’。跨越各张图像的可见变化，是把2分变成3分的东西。</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "A行：关卡",
  },
  {
    kicker: "SI", title: "B行：Practice, Experimentation, and Revision（练习、试验和修改）", sub: `占该部分的${pc(B.weight)}；书面和视觉证据`,
    body: `
      <p class="lede">B行给发展本身评分：先看图像，再看提示2。</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>练习、试验和修改的视觉证据与sustained investigation无关。</td><td>练习、试验和修改的视觉和书面证据与sustained investigation有关。</td><td>练习、试验和修改的视觉证据展示了sustained investigation的发展，并且书面证据描述了sustained investigation通过练习、试验和修改发展的方式。</td></tr></table>
      <p>判定规则：</p>
      ${rules(B)}
      <p>注意视觉和书面证据都要检查两次。与探究无关的文字，即使图像很强，也会把这一行压在1分；而3分既需要显示发展的图像，也需要描述它的文字。</p>
      <p>发展是‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’。十五件从不变化的好作品不能显示它。</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "B行：关卡",
  },
  {
    kicker: "SI", title: "C行和D行：综合与3D技能", sub: `占该部分的${pc(C.weight)}和${pc(D.weight)}；视觉证据`,
    body: `
      <p class="lede">最后两行是从图像来读的。</p>
      <p><b>C行：Materials, Processes, and Ideas。</b>1分：‘Little to no evidence of visual relationships among materials, processes, and ideas.’2分：‘Visual relationships among materials, processes, and ideas are evident.’3分：‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q("In this row, written evidence is not scored but reading student responses may inform the evidence of visual relationships.", "CED，C行判定规则")}
      <p><b>综合</b>是‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’在这个例子中，折叠工艺、纸和失重的想法，都指向同一个方向。</p>
      <p><b>D行：3D技能。</b>1分：‘Visual evidence of rudimentary and moderate’技能；2分：‘moderate and good’；3分：‘good and advanced’。评分标准自己的说法：rudimentary是‘emerging or undeveloped’，moderate是‘adequate’，good是‘proficient’，advanced是‘highly developed’。</p>
      ${rules(D)}
      <p>3D技能是‘the application of three-dimensional elements and principles’，即第1章和第2章的清单。图中，C行和D行各自让自己的作品集通过自己的关卡。</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "C 行和 D 行",
  },
  {
    kicker: "SI", title: "四行合在一起", sub: "每行1–3分，各自评分，再加权",
    body: `
      <p class="lede">阅卷人分别给每一行打分；四个分数不必一致。</p>
      ${q("When applying the rubric, score each row independently using the rubric criteria, decision rules, and the preponderance of evidence.", "CED，Sustained Investigation评分标准，总体评分说明")}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>这些行的权重并不相等。‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’：</p>
      ${rowTable}
      <p>B行和C行合计占${pc(B.weight + C.weight)}：发展和综合比单独的探究陈述或技能更重要。图中四条通道同时运行，同一份作品集在不同的行里可能得到不同的分数。</p>
      <p>College Board没有公布各行分数和Selected Works分数如何转成最终1–5分的AP分数，所以这里不作换算。</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "四行，四个分数",
  },
  {
    kicker: "SI", title: "原创性与AI政策", sub: "什么允许、什么不允许，以及你必须注明什么",
    body: `
      <p class="lede">从2026年秋季起，评分标准明确规定了AI可以和不可以出现在哪里。</p>
      <p><b>允许</b>：</p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>不允许</b>：</p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>编辑软件中内置的生成式AI功能，在最终提交的作品中同样被禁止：任何生成或插入新内容的功能都算生成式。</li>
      </ul>
      <p>图中，一个生成式工具（蓝色）造访每个早期阶段，但在最终作品（红色）前被拦下，最终作品只属于学生自己。</p>
      <p><b>注明并描述。</b>‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’两条提示都问你如何使用AI；‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’如果最终作品中出现了生成式AI图像，阅卷人‘do not credit it as evidence and score only the student-authored portions of the images’；并且‘Process documentation alone does not establish authorship of the images’。</p>
      <p>提交时，你要声明：</p>
      ${q("我在此声明，这份作品集中的所有作品都是我自己完成的，这些图像如实反映了我的实际作品。", "CED，AP Art and Design Student Artistic Integrity Agreement")}
      <p>同一件作品不得提交给多个AP Art and Design作品集考试，在最终提交的作品中使用生成式AI工具是College Board可以取消成绩的违规行为之一。</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "AI在过程中，不在作品里",
  },
  {
    kicker: "SI", title: "Sustained Investigation，一页纸概览", sub: "要做什么、写什么、检查什么",
    body: `
      <p class="lede">${M.N_IMAGES}张图像，两条${M.PROMPT_MAX}字符的提示，四行：占作品集的${pc(M.SHARE.si)}。</p>
      <ul>
        <li><b>探究</b>：关于材料、工艺和想法的一个只有通过制作才能回答的问题；不是主题。通常在开始时确定，全程打磨。</li>
        <li><b>练习</b>（重复）、<b>试验</b>（如果……会怎样？）、<b>修改</b>（自发的或有条理的，从实际走向理想）：让三者都看得见。</li>
        <li><b>图像</b>：作品和过程记录，按最能显示发展的顺序排列；只有当特写本身是证据时才用细节。</li>
        <li><b>每张图像</b>：Materials ${M.FIELDS[0][1]}、Processes ${M.FIELDS[1][1]}、Digital Tools ${M.FIELDS[2][1]}、Citation ${M.FIELDS[3][1]}个字符；Size为高 × 宽 × 深，单位英寸，过程和细节图像填N/A。</li>
        <li><b>提示1</b>指出探究（A行）；<b>提示2</b>描述发展（B行）。</li>
        <li><b>评分标准</b>：A ${pc(A.weight)}、B ${pc(B.weight)}、C ${pc(C.weight)}、D ${pc(D.weight)}；每行1–3分，从得分点1开始各自独立评分。</li>
        <li><b>原创性</b>：最终作品中不用生成式AI；为所有已有材料（包括AI图像）注明出处，并明显地转化它。</li>
      </ul>
      <p>作品通过AP Digital Portfolio上传，它每年8月开放。每件作品都要在良好的光线下、对焦清晰、用素色背景拍摄：CED警告说，‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’的图像。2027年的截止时间是${M.DEADLINE}。</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "完整的探究",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `行${row.key}，${row.name}：每条判定规则一道关卡。在第一个“否”处，作品集得到该规则的分数；通过每一道关卡，得3分。`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["这份作品集", t.drop > 0.9 ? `${t.sc}` : "正在逐条走过规则"]]; } });
export const PLATES = {
  wall: { text: "Sustained Investigation部分：15张数码图像，合在一起读。", facts: () => [['images', `${M.N_IMAGES}`], ["占作品集的比例", pc(M.SHARE.si)], ['prompts', `2条，每条${M.PROMPT_MAX}个字符`]] },
  images: { text: "一项虚构探究的图像：作品、过程记录（蓝色卡片）和细节（墨色放大镜）。", facts: s => [["目前已挂上", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "探究：统一整个研究的一个引导性问题，这里画成穿过每张图像的一条线。", facts: () => [["探究（假设的）", M.INQUIRY]] },
  work: { text: `示例的第${M.EX_I + 1}张图像：${EX.what}。`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "Size：高 × 宽 × 深，单位英寸。过程和细节图像填“N/A”；数字或虚拟作品，填预期显示的尺寸。", facts: () => [["高 × 宽 × 深", M.sizeStr(EX)]] },
  card: { text: "每张图像的书面字段及其上限（字符，含空格）。", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "同一只泥条盘筑容器的早期尝试：练习的记录。", facts: () => [["晃动，从第一次到最后一次", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "对照：形体保持不变，这样每次测试都能与起点比较。", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "理想状态：作品本该是什么样。修改把实际和理想带到一起。", facts: () => [["快速改动", `各缩小${pc(M.QUICK)}的差距`]] },
  floor: { text: "示例探究按其图像提交的顺序摆开。没有要求的顺序。", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "作品：柱子长高、扭转、倾斜、重新平衡，最后悬在一根金属丝上。", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "过程记录：显示作品如何发展、由谁完成的试验、草图和习作。", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "细节：特写，只用于近距离观看本身就是证据的地方。", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "现在看到的图像，沿着顺序前进。", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "写作提示1：指出探究，以及它如何被发展和打磨。一块 = 50个字符。", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["初稿 → 终稿", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "写作提示2：探究如何通过练习、试验和修改发展。", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["初稿 → 终稿", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "每条提示的上限，含空格。超过它的墨色块放不进去。", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "Sustained Investigation评分标准：四行，每行独立评1–3分，加权得出该部分的分数。", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "早期阶段，可以使用生成式AI（并且必须注明出处和描述）。", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "最终提交的作品：学生自己创作。生成式AI不得创作它，即使通过编辑工具内部的功能。", facts: () => [['attestation', "所有作品由我完成"]] },
  barrier: { text: "规则：在最终提交的作品中使用生成式AI工具创作是被禁止的。", facts: () => [["如被发现", "不计入证据；只给学生自己创作的部分评分"]] },
  genai: { text: "一个生成式AI工具，依次造访每个早期阶段。", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}：允许` : "最终作品：不允许"]]; } },
};
