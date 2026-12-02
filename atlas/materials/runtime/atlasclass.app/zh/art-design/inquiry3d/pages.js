// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>名次</th><th>问题</th><th>评分</th><th>总分</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>作品</th><th>开口</th><th>它提出的问题</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>传统</th><th>怎么做</th><th>学生的作品</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "探究与研究", sub: "问题、记录、语境与传统",
    body: `
      <p class="lede">每份AP 3D作品集都从学生好奇的某件事开始。College Board把这种好奇称为<b>inquiry</b>（探究），由它推动的作品称为<b>sustained investigation</b>（持续探究）。</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED，AP艺术与设计评分标准术语")}
      <p>图中展示一位假设学生的一条探究线索。第一件作品是一个实心方块和一个问题：如果把它打开会怎样？每个回答都引出新的问题，每件新作品都把方块打开得更大，从正面的${pc(M.removed(P[0].v))}到${pc(M.removed(P[P.length - 1].v))}。红线就是探究：它穿过每件作品，把它们系成一个探究。</p>
      <p>本章是大概念1，<b>Investigate materials, processes, and ideas</b>（探究材料、工艺和想法），同时是大概念2的开头：体验如何变成有记录的问题；为什么主题不是探究；如何提出问题并排序；探究如何引导练习、试验和修改；语境如何影响解读；如何把作品与艺术和设计传统联系起来；如何选择材料、工艺和想法；以及如何借助反馈评价作品。</p>
      <p>这些都不是笔试内容。它们是Sustained Investigation（${M.SI.images}张图像）的制作方法，其评分标准的A行Inquiry就对它评分。</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "一个探究，六件作品",
  },
  {
    kicker: '4.1', title: "体验引出问题", sub: "什么影响艺术家为什么做、怎么做、做什么",
    body: `
      <p class="lede">探究在任何制作之前就开始了：从发生在你身上的某件事开始，你观察得足够仔细，才会想去问。</p>
      ${q("An experience is an event or occurrence. Experiences include interacting with actual surroundings; imagining abstract and fictional concepts; communication; and research. Reflecting on experiences often sparks questions and inspires investigation.", 'CED')}
      <p>图中，红色的形体就是那次体验：${M.EXPERIENCE}。拿在手里，会引出雕塑家可以着手的问题：为什么一个洞会让沉重的石头看上去更轻？如果有意把一个方块磨开会怎样？像这样的问题，正是开篇那条探究线索的起点。</p>
      <ul>
        <li><b>真实的周围环境</b>：一次散步、你每天经过的一栋建筑、一件厨房用具、奶奶叠布的方式。</li>
        <li><b>想象</b>：一种生物、一个不可能存在的地方、重量或缺失这样的抽象概念。</li>
        <li><b>交流</b>：一次谈话、一个故事、一条信息、一次评讲。</li>
        <li><b>研究</b>：阅读、参观博物馆、请教其他领域的专家。</li>
      </ul>
      <p>CED对来源说得很明白：学生‘should formulate their inquiry based on their own experiences and ideas.’从一份题目清单里借来的探究背后没有体验，往往一看就能看出来。</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "一种体验",
  },
  {
    kicker: '4.2', title: "文档", sub: "记录信息，使它成为资源",
    body: `
      <p class="lede">不记录的体验会淡去。把它记录下来，它就成为你可以回头看、对照、在其上继续创作的材料。</p>
      ${q("Documentation is recording information. Documentation takes many formats, including images (e.g., drawings, photos, diagrams, videos), samples of materials, models, verbal description, and sound.", 'CED')}
      <p>图中，石头被用${M.FORMATS.length}种方式依次记录（蓝色）：${M.FORMATS.join(', ')}。然后记录汇集成一叠。CED对每种记录都重复同一句话：它‘becomes a resource for the artist/designer’，并且‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>对3D学生来说这很实用：一个快速的泥塑小样比速写更能记录形体；从三面拍的石头照片记录它的深度；一块磨损表面的样本记录它的肌理。过程记录可以算入${M.SI.images}张Sustained Investigation图像之中。</p>
      <p>同一学习目标中的另外三个术语：</p>
      ${q("Viewers are people who look at a work of art or design (the artist or designer who made the work is also a viewer).", 'CED')}
      ${q("Interpretation is understanding based on personal experiences and perspectives.", 'CED')}
      ${q("Feedback is information about how someone responds to a work of art or design.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "六种记录方式",
  },
  {
    kicker: "SI", title: "是探究，不是主题", sub: "A行的第一条判定规则",
    body: `
      <p class="lede">A行丢分最常见的原因，是只写出一个主题，而没有提出一个能推动发现的问题。</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, "Sustained Investigation评分标准，A行，判定规则")}
      <p>如果答案是否定的，不论作品看上去如何，A行都是1分。评分标准的术语把界线划得很清楚：<b>主题</b>（theme）是‘${M.TERMS.theme}’；<b>探索</b>（exploration）是‘${M.TERMS.exploration}’。</p>
      <p>图中（两排都是假设的），蓝色一排是主题，‘${M.THEME.name}’：${M.THEME.works.join(', ')}。每件都关于平衡，但没有一件来自前一件；顺序可以打乱。红色一排是探究：‘${M.INQ.q}’每件作品都以更小的底面站立来回答它，从底面的${pc(M.INQ.contact[0])}到${pc(M.INQ.contact[M.INQ.contact.length - 1])}，每件都比前一件倾斜得更远。顺序很重要，因为每件作品都是学生从前一件学到的结果。</p>
      <ul>
        <li>主题：‘My investigation is about nature.’探究：‘How can a form built from leaves keep its shape as they dry?’</li>
        <li>主题：‘Identity.’探究：‘What if a portrait were made only of objects a person carries every day?’</li>
      </ul>
      <p>A行的第一条提示，一字不差（最多${M.SI.prompt}个字符，含空格）：</p>
      ${q(M.PROMPT1, "Sustained Investigation，写作提示1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "一个主题，和一个探究",
  },
  {
    kicker: '4.4', title: "提出问题并排序", sub: "what if、how、why：以及哪个有最多可发现的东西",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "分组并排序的问题",
  },
  {
    kicker: '4.5', title: "探究如何引导研究", sub: "提问、练习、试验、修改、学习",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("A sustained investigation through art and design is an inquiry-based, in-depth study of materials, processes, and ideas done over time. … A question is words used to find information. Questions can be as simple as asking who, what, when, where, why, how, what if, and why not.", 'CED')}
      ${q("Sustained investigation is guided by questions or inquiry. It involves research: discovering or verifying information.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "探究引领，一圈又一圈",
  },
  {
    kicker: '4.6', title: "问题被打磨", sub: "每件作品回答一个问题，并提出下一个",
    body: `
      <p class="lede">探究在开始时提出，但并非固定不变：研究过程会改变它。</p>
      ${q("Questions are continually formulated, documented (visually and with writing), developed, and evaluated throughout a sustained investigation. Investigation and making often inspire more questions. Learning and discovery during the investigation can lead to refinement of questions.", 'CED')}
      <p>CED的作品集页面也这样说：探究‘is typically formulated at the beginning of portfolio development’，并且应该由学生‘further developed by students throughout the sustained investigation.’</p>
      <p>开篇的六件作品（假设的），列出每个方块正面被打开的比例，以及每件作品留下的问题：</p>
      ${pathTable}
      <p>从上往下读最后一列：第一个问题关于一个物体（一个方块），最后一个关于一种关系（框架与空洞）。这一转变就是探究的发现，也正是提示1要你描述的：你如何发展和打磨探究。图中，随着每件作品升起，作品上方的问题也跟着改变。</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "问题逐件作品被打磨",
  },
  {
    kicker: '4.7', title: "语境", sub: "何时、何地、如何、为何，以及由谁",
    body: `
      <p class="lede">雕塑从来不是孤立被看的。它放在哪里、有多大、是谁为谁做的，都会改变它的意义。</p>
      ${q("语境是关于一件作品在何时、何地、如何、为何、由谁创作和观看的信息。语境影响创作者和观者如何诠释一件作品。", 'CED')}
      <p>图中（假设的），同一座拱（红色）被看了两次。在画廊的底座上，小小的，它被读成‘${M.CTX[0].reads[0]}’或‘${M.CTX[0].reads[1]}’。在户外放大${M.CTX[1].scale}倍，${M.CTX[1].where.replace(/^outdoors in a park, /, '')}，它成了‘${M.CTX[1].reads[0]}’：观者从中走过。形体丝毫没变；变的是语境（蓝色）。</p>
      <ul>
        <li><b>何时</b>与<b>何地</b>：年份、制作的地点和展示的地点。</li>
        <li><b>如何</b>：材料和工艺，以及由它们带来的尺度和环境。</li>
        <li><b>为何</b>与<b>由谁</b>：作者的目的，以及为谁而做。</li>
      </ul>
      <p>对3D作品来说，语境还包括它周围的空间：底座把作品隔开供人观赏；地面则把它放进观者之中。</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "一件作品，两种语境",
  },
  {
    kicker: '4.8', title: "观者与解读", sub: "人们带给作品什么，以及如何了解",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("The materials, processes, and ideas used to make a work of art or design influence the artist or designer making the work, and these components influence viewer interpretations. People associate what they perceive in a work with their own experiences, affecting their interpretation.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("By investigating how viewers interpret art and design based on materials, processes, and ideas, artists and designers can develop understanding of how people respond to work, including work that they make.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "观者带来什么",
  },
  {
    kicker: '4.9', title: "艺术与设计传统", sub: "比较，然后顺应或挑战",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("Artists and designers make work in the context of art and design traditions established throughout history by diverse cultures around the world.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("When artists and designers relate their work to art and design traditions, they can decide whether to align with or challenge those traditions. Documenting influences of art and design traditions on work can demonstrate integrity by acknowledging references and influences.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "顺应，或挑战",
  },
  {
    kicker: '4.10', title: "选择材料、工艺和想法", sub: "固有与解读的属性；一个选择引出下一个",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "一个选择，以及它引出的问题",
  },
  {
    kicker: '4.11', title: "评价、评讲与反馈", sub: "组成部分、联系与视觉佐证",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("Works of art and design can be interpreted through the process of evaluation: using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("Evaluative decisions about relationships of materials, processes, and ideas of a work, whether made by the artist/designer or a viewer, should be supported by visual evidence within the work.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "评价这些联系",
  },
  {
    kicker: '4.12', title: "探究与研究小结", sub: "一项基于探究的、长时间的深入研究",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "完整的探究",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "一排六个底座：作品的顺序就是探究的顺序。", facts: () => [['works', `${P.length}`]] },
  works: { text: "六件假设的作品，每件都是带方形开口的方块；每个开口都比前一个更宽。", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["它的问题", P[k].q]]; } },
  thread: { text: "探究：有意识地提问的过程，引导人长时间探索和发现。它贯穿每一件作品。", facts: s => [["正在询问", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "工作台：放置体验的记录并可随时回头查看的地方。", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "周围环境、想象、交流、研究"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "两排各四个底座：后排是主题，前排是探究。", facts: () => [["每排的作品数", '4']] },
  themerow: { text: `一个主题：‘${M.THEME.name}’。四件作品围绕同一个主题，没有必然的顺序。只有主题不是探究。`, facts: () => [['works', M.THEME.works.join(', ')], ["A 行", "未识别出探究则得1分"]] },
  inquiryrow: { text: `一个探究：‘${M.INQ.q}’每件作品都以更少的底面接触来回答它，并倾斜得更远。`, facts: () => [["接触的底面", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "问题被分类的地方。", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "因发现的潜力而排名最高的问题：它引导探究。", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "每一列是三位同学的评分之和：问题的发现潜力。", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["圈数", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "每转一圈作品都会改变：可见的变化是评分标准看到探究在起引导作用的方式。", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "探究，引领探究从一个工作站走向下一个。", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "每个工作站留下的一份记录：记录成为艺术家的资源。", facts: () => [["每圈", `${M.STATIONS.length}`]] },
  context: { text: "语境：一件作品在何时、何地、如何、为何、由谁创作和观看。", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "同一座假设的拱，丝毫未变：只有环境和大小不同。", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "四种一般的造型传统，各被许多文化和时代所实践。", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "一位假设学生的作品：开放的盘绕被三根杆撑开，所以内部的空间也是形体的一部分。", facts: () => [['built', "一圈一圈，没有去掉任何东西"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "一张分三行摆放的工作室桌子：材料、工艺和想法。", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "材料样本。每种既有固有属性（可观察的、物理的），也有解读的属性（由语境决定）。", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "工艺：制作作品所用的动作和决定。", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "想法：用来制作作品的概念，在视觉上或文字中显而易见。", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "一种材料引出的问题：它可以怎么用（工艺）？它有什么含义（想法）？", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "一件假设的作品：一块板、一根立柱，和一个起初与它们分离悬浮的环。", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "落在立柱上" : "分离悬浮"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "各组成部分之间的关系。加强薄弱的那个，作品就更接近综合。", facts: s => [['pairs', `${M.LINKS}`], ["薄弱的一处", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "想法与材料"]] },
};
