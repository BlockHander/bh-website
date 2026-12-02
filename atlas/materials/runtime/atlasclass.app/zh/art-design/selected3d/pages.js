// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED（2026）";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>每件作品</th><th>上限</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>五个字段合计</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>字段</th><th>假设的填写内容</th><th>已用</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. 技能</th><th>C. 材料、工艺、想法</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "Selected Works 与作品展示", sub: "两个角度、综合与书面佐证",
    body: `
      <p class="lede">Selected Works部分占AP 3D艺术与设计作品集分数的${M.pc(M.SW.weight)}：${M.SW.works}件完成的作品，每件从${M.SW.views}个角度拍摄，共${M.IMAGES}张图像。</p>
      ${q("This section of the AP Art and Design Portfolio Exams offers students the opportunity to make and present final works of art and design with minimal constraints. Each work is expected to demonstrate skillful synthesis of materials, processes, and ideas.", `${CED}，Selected Works Section`)}
      <p>Sustained Investigation（${M.pc(M.SI.weight)}，${M.SI.images}张图像，第5章）展示一组从同一个探究中成长出来的作品，而Selected Works展示你最好的完成作品。图中，相机依次为五件虚构作品各拍两个角度，展板被这${M.IMAGES}张图像填满：角度1（红色）在上，角度2（蓝色）在下。</p>
      <p>每件作品你还要写五个简短字段：视觉上明显的想法、材料、工艺、数字工具和图像出处。五件作品作为整体，用一套评分标准，按1到5分整体评分。</p>
      <p>本章按你实际工作的顺序展开：选出五件、为每件拍两个角度、拍好它们、写好字段、综合的含义、评分标准及其判定规则如何运作、艺术诚信，以及提交。</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "五件作品，每件两个角度",
  },
  {
    kicker: "SW", title: "选出那五件", sub: "相关的、不相关的，或两者兼有",
    body: `
      <p class="lede">挑出最能展示综合和3D技能的五件作品。它们不必属于同一组。</p>
      ${q("Students should carefully select works that best demonstrate their skillful synthesis of materials, processes, and ideas. The submission can be a group of related works, unrelated works, or a combination of related and unrelated works. These works may also be submitted in the Sustained Investigation section, but they don’t have to be.", `${CED}，Selected Works Section`)}
      <p>图依次演示这三种情形：同一个扭转形体的五种变化（红色）、五件毫无共同点的作品，以及一族中的三件加另外两件。蓝色标签标出也用在Sustained Investigation中的作品，这是允许的，但不是必须的。</p>
      <ul>
        <li><b>任何媒介。</b>‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’CED列出具象或抽象雕塑、建筑模型、金属作品、陶艺、玻璃作品、装置、表演、集合艺术和3D织物与纤维艺术等可能的形式；视频或影片的静帧也被接受。</li>
        <li><b>3D技能优先。</b>3D作品集可以包括相关的绘画（雕塑的构思图、平面图），但对这一部分，CED说作品集‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
        <li><b>按评分标准选。</b>一件弱作品会拉低整体分数。选材料、工艺和想法配合得最清楚、制作最娴熟的五件，而不是你最喜欢或做得最久的五件。</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "相关的、不相关的，或两者兼有",
  },
  {
    kicker: "SW", title: "每件作品的两个角度", sub: "为什么一张照片无法展示圆雕",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "角度2绕着作品摆动",
  },
  {
    kicker: '6.3', title: "拍摄3D作品", sub: "光线、对焦、清晰度和素色背景",
    body: `
      <p class="lede">评审只看到你的照片，所以就分数而言，照片就是作品。</p>
      ${q("为作品集用数码方式拍摄艺术与设计作品和过程记录时，务必检查每张图像的光线、对焦和整体清晰度，以确保清晰可辨。", CED)}
      ${q("Images that are unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success with the AP Art and Design Portfolio Exams.", `${CED}，Photographing Artwork`)}
      <p>图依次演示这些步骤。作品后面的杂物（灰色）让位于一个素色的表面。取景框（红色）收紧，直到作品占满它宽度的${M.pc(M.PHOTO.work / M.PHOTO.tight)}而不是${M.pc(M.PHOTO.work / M.PHOTO.wide)}，整件作品仍然在框内。然后检查光线、对焦和清晰度。</p>
      <ul>
        <li><b>光线</b>从一侧来，经过柔化，让形体靠明暗显现；平的正面光会让3D作品看起来是平的。</li>
        <li><b>对焦</b>在作品上，整个形体都清晰；用三脚架和定时器避免抖动。</li>
        <li><b>素色背景</b>：一面墙或一张弯曲的纸，单一的中性色调，画面中没有别的东西。</li>
        <li><b>完整且不变形</b>：相机与作品等高，并退得足够远，使镜头不会拉伸它。</li>
      </ul>
      <p>CED还建议在高分辨率文件中编辑，然后另存一份符合提交规格的副本，并把图像存放在不止一个地方。</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "清场、充满、检查",
  },
  {
    kicker: "SW", title: "书面字段", sub: "每件作品五个简短回答，有严格的上限",
    body: `
      <p class="lede">对五件作品中的每一件，你要用文字陈述视觉上明显的想法、材料和工艺，另加数字工具和图像出处。每个上限都按字符计，含空格。</p>
      ${fieldTable}
      <p>每件作品最多${M.PER_WORK}个字符，${M.SW.works}件共${M.ALL_WORKS}个。注意，这里的Processes有${F('processes').max}个字符，而Sustained Investigation中每张图像是${M.SI_PROCESSES}个。</p>
      <p>图中每根条都与它的上限一样长，红色填充是一位假设学生为一件假设的折叠纸板雕塑所写的内容：</p>
      ${exTable}
      <ul>
        <li><b>什么算数。</b>‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>想法必须看得见。</b>这个字段是‘Idea(s) visually evident’：写观者在作品中能看到的想法，而不是作品没有展示出来的背景故事。</li>
        <li><b>AI不是材料。</b>评分标准的术语表：‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "五个字段，五个上限",
  },
  {
    kicker: '6.5', title: "写材料和工艺", sub: "用具体的词写观者看不到的东西",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("When writing about materials, processes, and ideas used, it’s important to make strong connections between visual evidence seen in the work and the words used in writing. It may be helpful to avoid giving information that’s visually obvious and less important, instead focusing on more important and less visible aspects of the components used. For example, when identifying materials, processes, and ideas within a drawing of a tree that was made using a piece of charred twig and paper found on the ground, instead of identifying materials as “charcoal on paper” and process as “drawing,” the artist could identify materials as “burned twig on found paper” and processes as “foraging, burning, recycling, and observational drawing.”", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "捡来的纸上的烧焦树枝",
  },
  {
    kicker: '6.6', title: "综合", sub: "无关、相关、综合",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "分开、有关、合一",
  },
  {
    kicker: "SW", title: "1–5分评分标准", sub: "书面证据、3D技能，以及材料、工艺和想法",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "五级台阶",
  },
  {
    kicker: "SW", title: "判定规则", sub: "当文字把分数限制在2分时",
    body: `
      <p class="lede">有两条规则，会让文字拖住哪怕出色的作品。</p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.", `${CED}，Selected Works评分标准，判定规则A`)}
      ${q("If written evidence is completely unrelated to the works, the maximum possible score is 2.", `${CED}，Selected Works评分标准，General Scoring Notes`)}
      <p>图演示三份假设的作品集。灰色球标出视觉佐证所符合的列；红色标记是该作品集能达到的最高得分点。当某条规则适用时，2分和3分之间会立起一堵蓝色的墙：</p>
      <table class="data"><tr><th>假设的作品集</th><th>视觉佐证</th><th>最高可达</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>这条规则也反过来适用：‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’为每件作品指出这三项，并与它的图像明确相关，是作品集里成本最低的保分办法。</p>
      <p><b>AI与原创性。</b>‘Automated imagery is not evidence of skill.’评分标准只允许在早期使用生成式AI：‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’，并且‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’不允许：‘Use of generative AI tools to create final submitted artwork is prohibited’，包括‘generative AI features embedded in digital editing tools’。如果最终作品中有生成式图像，评审‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "2分的上限",
  },
  {
    kicker: "SW", title: "艺术诚信", sub: "注明出处、加以转化、只提交一次",
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’可以使用来源；不可以照抄。</p>
      ${q("Any use of preexisting source material—including imagery generated by tools or systems—must be cited and observably transformed through the student’s own practice, experimentation, and revision. Final submitted work must reflect the student’s authorship.", `${CED}，Selected Works Section`)}
      <p>图展示这条规则：一张已有的图像（蓝色）被注明出处，一个新的形体（红色）一层一层从中建造起来，直到它明显是一件不同的三维作品。使用已有材料的作品必须：</p>
      <ul>
        <li>‘Give full credit to any preexisting work’（Image Citation字段，${F('citation').max}个字符）；</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>一件作品只进一份作品集。</b>‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’一件作品可以同时出现在你3D作品集的两个部分，但不能同时出现在你的2D或绘画作品集中，而在以后年份重新提交，必须是完全不同的作品。</p>
      <p><b>声明。</b>提交时，你要声明：</p>
      ${q(M.ATTEST, `${CED}，Artistic Integrity Agreement`)}
      <p>不注明已有作品的出处、在最终提交的作品中使用生成式AI工具，或把别人的作品冒充自己的，都可能导致College Board取消成绩。</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "先注明出处，再转化",
  },
  {
    kicker: "SW", title: "提交", sub: "AP Digital Portfolio与截止日期",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "十张图像，已上传",
  },
  {
    kicker: "SW", title: "小结：Selected Works", sub: "这一部分的要点汇总",
    body: `
      <p class="lede">${M.SW.works}件作品 × ${M.SW.views}个角度 = ${M.IMAGES}张图像，占作品集的${M.pc(M.SW.weight)}，一起按1到5分评分。</p>
      <ul>
        <li><b>选出</b>最能展示综合和3D技能的五件作品：相关、不相关或两者兼有；它们也可以在Sustained Investigation中。</li>
        <li>每件作品的<b>两个角度</b>，都要完整，选择时要显示不同的信息（深度、背面、空洞），通常相隔约四分之一圈；细节不算一个角度。</li>
        <li>为清晰易读而<b>拍摄</b>：光线、对焦、整体清晰度、素色背景、作品充满取景框。</li>
        <li>每件作品<b>写</b>五个字段：视觉上明显的想法${F('ideas').max}、材料${F('materials').max}、工艺${F('processes').max}、数字工具${F('tools').max}、图像出处${F('citation').max}个字符。要具体：写‘${TS.materials}’，不写‘${TP.materials}’。</li>
        <li><b>综合</b>：无关、有关、综合；评分标准C从几乎没有到‘evident and demonstrate synthesis’。</li>
        <li><b>评分标准</b>：A书面证据，B 3D技能，C材料、工艺和想法，依据证据的优势来判断。文字没有指出材料、工艺和想法，或与作品完全无关，会把分数限制在${M.CAP}分。</li>
        <li><b>诚信</b>：注明任何来源的出处并明显转化；最终作品中不用生成式AI；一件作品只进一份作品集；声明。</li>
        <li>在${M.SUBMIT.due}，${M.SUBMIT.time}前通过AP Digital Portfolio<b>提交</b>。</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "精选作品",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "五件虚构的作品，各是不同的形体：堆叠的、拱形的、扭转的、镂空的和旋转的。在Selected Works中，它们可以相关、不相关或两者兼有。", facts: () => [['works', `${M.SW.works}`], ["每件的角度数", `${M.SW.views}`], ["占分数的比例", M.pc(M.SW.weight)]] },
  images: { text: "十张图像：每件作品的两个角度，角度1在上，角度2在下，就是相机所见。", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "相机以四分之三角度拍角度1，然后绕作品移动四分之一圈拍角度2。", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["两角度相差", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["全部图像", `${M.IMAGES}`]]; } },
  plinths: { text: "五个位置：Selected Works恰好是五件作品。", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "一组相关的作品：一个扭转的形体，高度和扭转各不相同。相关的作品是允许的，不是必须的。", facts: s => [['now', set(s).name], ["来自同一族", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "不相关的作品：各有自己的形体和想法。提交不相关的作品和相关的一组同样有效。", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "同时提交在Sustained Investigation部分的作品：可以，但不是必须。", facts: s => [["也在SI中", `${set(s).si.length}`]] },
  subject: { text: "一件把自己藏起来的假设作品：从正面只看到面板；球和臂在它后面。", facts: () => [['parts', "前面板、球、臂"]] },
  view1: { text: "角度1，正对前方：只显示面板，看不到它后面的东西。", facts: () => [['angle', '0°']] },
  view2: { text: "角度2，绕作品转过。相对相机转了d的面，只显示它真实深度的sin d。", facts: s => [["离角度1", deg(v2(s))], ["看到的侧面", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "细节照：作品局部的特写。它不是整件作品的第二个角度。", facts: () => [['use', "不是那两个角度之一"]] },
  sweep: { text: "作品后面和下面是一个素色、均匀的表面，这样没有东西与它竞争。", facts: () => [['tone', "一种中性色"]] },
  clutter: { text: "干扰性的背景：CED把‘distracting backgrounds’列为不利于成功的缺陷之一。", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "画面中"]] },
  frame: { text: "照片的取景框：整件作品在框内，充满它，没有被截掉。", facts: s => [["作品占满", `宽度的${M.pc(M.fill(M.U(s, 'photo')))}`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "被拍摄的作品，完整地放在低矮的底座上。", facts: () => [['check', "光线、对焦、整体清晰度"]] },
  photocam: { text: "相机与作品等高并正对着它，所以作品不变形。", facts: () => [['height', "作品的中部"]] },
  limits: { text: "每件作品的五个字段，每个都和它的字符上限（含空格）一样长。", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["每件作品", `${M.PER_WORK}`]] },
  typed: { text: "一位假设学生为一件假设作品逐字段打出的内容。", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "一根一端烧焦、当炭笔用的树枝。‘Burned twig’说出了‘charcoal’所隐去的东西。", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "三个组成部分所站的底座。", facts: () => [['components', "材料、工艺、想法"]] },
  components: { text: "一种材料、一种工艺和一个想法：分开时无关；排成一列并接触时有关。", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["评分标准C", t.c]]; } },
  unified: { text: "一件综合的作品：三者整合成一个结果，整体大于部分之和。", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["得分点", t.pts]]; } },
  steps: { text: "Selected Works评分标准的五个得分点，各配有技能水平。", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "这份假设的作品集按评分标准及其判定规则能达到的最高得分点。", facts: s => { const c = kase(s); return [['portfolio', c.name], ["最高可达", `${M.best(c)}`]]; } },
  evidence: { text: "仅凭视觉佐证，作品集会落在哪里：它最符合其描述的那一列。", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "一条判定规则：文字没有指出材料、工艺和想法，或与作品完全无关，会把分数限制在2分。", facts: s => [["现在适用", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "一张已有的图像：必须在Image Citation字段中给予完整的出处。", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "学生的作品：来源经过实践、试验和修改，被明显转化成新的三维形体。", facts: s => [["已建的层", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "AP Digital Portfolio，上传和提交作品的地方，仅限数字提交。", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "十张图像：五件作品，每件两个角度。", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
