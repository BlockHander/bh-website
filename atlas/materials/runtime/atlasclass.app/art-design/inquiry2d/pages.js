// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', 'decision rule (2026-27)', 'if no'], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', 'every answer yes', `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', 'the rubric says'], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'The sustained investigation', sub: 'inquiry, practice, experimentation and revision',
    body: `
      <p class="lede">The AP 2-D Art and Design portfolio has no written exam. ${M.SI.share}% of the score comes from one section: a <b>Sustained Investigation</b> of ${M.SI.images} images, a year of making guided by a question you chose.</p>
      <p>The rubric defines it: a sustained investigation is ${q(`an inquiry-based and in-depth study of materials, processes, and ideas over time`)}. The CED calls it ${q('work united by a single guiding inquiry')}. It involves practice, experimentation and revision, and it is expected to show skillful synthesis of materials, processes and ideas.</p>
      <p>The figure fills a wall with one hypothetical student’s ${M.SI.images} images, in the order she chose. The red thread is her inquiry: one question running through all of them. Each print layers translucent blue sheets over a red disc, the hour of day she made it; across the images the number and order of the layers change, because that is what she was investigating.</p>
      <p>This chapter follows the section from start to finish: what it asks for; how an inquiry differs from a theme; how to generate possibilities and research them; what the rubric means by practice, experimentation and revision; how materials, processes and ideas relate; how each of the rubric’s four rows is scored; the writing and the fields for each image; citing sources and the rules on AI; and planning the year. Selected Works, the other ${M.SW.share}%, is Chapter 7.</p>`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: 'Fifteen images, one inquiry',
  },
  {
    kicker: '6.1', title: 'What the section asks for', sub: '15 images: works, process and details',
    body: `
      <p class="lede">You submit ${M.SI.images} digital images. They are evaluated together, as one body of evidence, not one at a time.</p>
      <p>The CED requires the ${M.SI.images} images to demonstrate:</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>The images may be <b>finished works</b>, <b>process documentation</b> (studies, tests, works in progress) and <b>details</b>. Detail images should be submitted only when it is important to see a close-up of a work as evidence of practice, experimentation and revision or of synthesis. Process images should give insight into your inquiry, thinking and making. The scoring guidelines say to evaluate finished works and process documentation using the same criteria.</p>
      <p>There is <b>no required order</b>. Sequence the images to best show the investigation developing, and consider how they relate to what you write. In the figure the hypothetical student’s ${M.SI.images} are ${M.KIND_N('work')} works, ${M.KIND_N('process')} process images and ${M.KIND_N('detail')} detail; the tags mark the ones whose size she enters as N/A.</p>
      <p>Any 2-D form counts: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities, as are still images from video or film and composite images. Work may come from class or your own time, and may span more than one school year. Works from this section may also be submitted in Selected Works, but they don’t have to be.</p>`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: 'Works, process and a detail',
  },
  {
    kicker: '6.2', title: 'Inquiry, not theme', sub: 'the rubric’s first decision rule',
    body: `
      <p class="lede">Row A of the rubric begins with one question, and many portfolios stop there: does the written evidence identify an inquiry <i>by describing discovery and exploration</i>?</p>
      <p>The rubric adds: ${q('A question or a statement that merely identifies a theme or a topic is not an inquiry.')} Its terminology makes the difference exact:</p>
      <ul>
        <li><b>Inquiry</b>: ${q(M.TERMS.inquiry)}.</li>
        <li><b>Theme</b>: ${q(M.TERMS.theme)}.</li>
      </ul>
      <p>A theme says <i>what</i> the work is about. An inquiry says what you will <i>find out</i> by making: which materials, processes or ideas you will test, and what could change. A question mark does not make an inquiry (${q(M.STATEMENTS[2].text)} only names a theme), and an inquiry need not be a question at all: a statement can set out what will be explored.</p>
      <p>The figure runs six hypothetical statements through the gate:</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? '<b>inquiry</b>' : 'theme or topic']))}
      <p>The test is not ambition or length. A short inquiry passes if it describes discovery and exploration; a long, heartfelt paragraph about a subject still fails.</p>`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: 'Inquiry, or theme?',
  },
  {
    kicker: '6.2', title: 'Questions that grow', sub: 'formulating and refining the inquiry (Skills 1.B, 2.A)',
    body: `
      <p class="lede">An inquiry is usually formulated at the start of portfolio development, from your own experiences and ideas, and then developed throughout. Questions are continually formulated, documented, developed and evaluated.</p>
      <p>The CED lists ways to find one: reflect on documentation of your experiences; think about past and current work, knowledge, skills, intentions and goals; ask about materials, processes and ideas; write open-ended queries that begin with <i>what if</i>, <i>how</i>, <i>why</i>; group similar questions; and evaluate and rank them by their <b>potential for discovery</b>. Exchange feedback with classmates on whether each other’s questions could sustain a year of making.</p>
      <p>Making then answers the question and changes it. In the figure a hypothetical student starts in ${M.QUESTS[0].when} with ${q(M.QUESTS[0].q)} Her tests show that ${M.QUESTS[0].found}, so by ${M.QUESTS[1].when} she asks ${q(M.QUESTS[1].q)} Critique shows that ${M.QUESTS[1].found}, and by ${M.QUESTS[2].when} her question is ${q(M.QUESTS[2].q)}</p>
      <p>Each version is narrower and more testable than the last, and each change came from something the work revealed. That trail, documented in images and writing, is what the rubric calls an inquiry that <b>guides</b> the investigation: ${q(M.TERMS.guides)}.</p>`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: 'A question, revised by making',
  },
  {
    kicker: '6.3', title: 'Generating possibilities', sub: 'experience, documentation and feedback',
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
    fig: 'Nine possibilities, one pursued',
  },
  {
    kicker: '6.3', title: 'Research, traditions and context', sub: 'investigating materials, processes and ideas (Skills 1.C–1.E)',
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
    fig: 'One material, three sources, two questions',
  },
  {
    kicker: '6.4', title: 'Practice, experimentation, revision', sub: 'the rubric’s three words, defined',
    body: `
      <p class="lede">Row B is scored on practice, experimentation and revision, and the rubric defines each one. Use its words exactly when you write.</p>
      ${tbl(['term', 'rubric terminology', 'in the figure'], [['<b>Practice</b>', q(M.TERMS.practice), `one line study tried ${M.PRACTICE_N} times; the line steadies`], ['<b>Experimentation</b>', q(M.TERMS.experimentation), 'one motif, one variable changed per tile'], ['<b>Revision</b>', q(M.TERMS.revision), 'a print changed after stopping to evaluate it']])}
      <p>The CED adds detail. Practice should support learning and development. An experiment can begin with a question as simple as <i>What if…?</i>; it involves trying something different, and results can be surprising. Revision can be spontaneous (quick changes while working) or methodical (substantial changes after stopping to evaluate), and it is often based on bringing together the <b>actual and desired states</b> of the work.</p>
      <p>The experiments in the figure change one variable at a time: ${M.TRIALS.slice(1).map(t => t.v).join(', ')}. Changing one thing at a time is what makes a result readable: you can say what caused the difference.</p>
      <p>All three only count toward row B when they relate to the investigation. Fifteen unrelated experiments show curiosity, not a sustained investigation.</p>`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: 'Practice, experimentation, revision',
  },
  {
    kicker: '6.4', title: 'Process documentation', sub: 'evidence of development and authorship',
    body: `
      <p class="lede">Throughout the investigation you document, with images and words, your practice, experimentation and revision. From that record you choose the images that best show it.</p>
      <p>The rubric’s terminology: <b>process documentation</b> is ${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>It may include any studies or exploratory materials you used, provided they clearly show your authorship and the development of ideas, materials and processes.</li>
        <li>Process images should show evidence of practice, experimentation and revision, or of synthesis: insight into your inquiry, thinking and making.</li>
        <li>For an image that documents process or shows a detail, enter N/A for size. For a finished work, give height × width × depth in inches; for digital or virtual work, the size of the intended display.</li>
        <li>The scoring guidelines warn: process documentation alone does not establish authorship. Readers look for visual relationships and synthesis between the process images and the works.</li>
      </ul>
      <p>The figure follows one hypothetical work: a ${M.STAGES.slice(0, -1).join(', a ')}, then the ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in finished print, and a detail of the place where three layers overlap, the evidence the whole image is too small to show.</p>
      <p>Photograph as you go. The CED warns that images that are unclear, out of focus, lacking contrast, distorted, too light or dark, or on distracting backgrounds do not support success.</p>`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: 'Stages, a work, a detail',
  },
  {
    kicker: '6.5', title: 'Materials, processes and ideas', sub: 'unrelated, related, synthesized',
    body: `
      <p class="lede">Every work is made of three kinds of component, and row C asks how they relate.</p>
      ${tbl(['component', 'rubric terminology'], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>The terminology adds: ${q(M.AI_NOT_MATERIAL)}</p>
      <p>The CED describes three possibilities: materials, processes and ideas may be visually unrelated or disconnected within a work; they may be related or connected; or they may be <b>synthesized</b>, which is ${q(M.TERMS.synthesis)}. The figure moves the three planes through those states, which are row C’s three score points.</p>
      <p>Write about the less obvious components. The CED’s example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of ${q('charcoal on paper')} and ${q('drawing')}, write materials ${q('burned twig on found paper')} and processes ${q('foraging, burning, recycling, and observational drawing')}. The second version shows how material and process carry the idea.</p>
      <p>The CED’s example of moving toward synthesis: a student investigating negative human impacts on the environment with digital photography might switch to an <b>anthotype</b> process, making ephemeral images with plant-based photosensitive materials, so the material and the process themselves say what the idea says.</p>`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: 'Three components coming together',
  },
  {
    kicker: '6.6', title: 'Row A: Inquiry', sub: 'written and visual evidence of an inquiry',
    body: `
      <p class="lede">Row A reads your response to writing prompt 1 and then the images. Its decision rules run in order, beginning with score point 1; the first “no” decides the score.</p>
      ${rule('A')}
      <p>The first rule carries the note from page 6.2: a question or statement that merely identifies a theme or a topic is not an inquiry, and scores 1 however strong the images are. Rule 2 asks whether the images show the inquiry being explored; <b>exploration</b> is ${q('a journey of experimentation and discovery directed by inquiry')}. Rule 3 asks whether the inquiry <b>guides</b> the development: whether it leads directed experimentation, compositional choices, material decisions or conceptual deepening that results in visible change.</p>
      ${desc('A')}
      <p>The figure walks three hypothetical portfolios down the ladder. A portfolio whose inquiry is clear and whose images explore it, but whose work stops changing early, stops at rule 3: score 2.</p>`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: 'Row A, decision by decision',
  },
  {
    kicker: '6.6', title: 'Row B: Practice, experimentation, revision', sub: 'visual evidence, and writing that describes it',
    body: `
      <p class="lede">Row B reads your response to writing prompt 2 together with the images. It needs both kinds of evidence, and the top score needs each to do something specific.</p>
      ${rule('B')}
      ${desc('B')}
      <p>Notice the step up. For a 2, visual and written evidence of practice, experimentation and revision must <i>relate</i> to the investigation. For a 3, the images must <i>demonstrate development</i> (${q(M.TERMS.development)}) and the writing must <i>describe ways</i> the investigation developed. Writing that lists steps (“I made a print, then another”) relates; writing that says what each test showed and how the next work changed because of it describes development.</p>
      <p>Strong process images are what make development visible: a test beside the work it changed, or a before and after.</p>`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: 'Row B, decision by decision',
  },
  {
    kicker: '6.6', title: 'Rows C and D: synthesis and 2-D skills', sub: 'scored on the images alone',
    body: `
      <p class="lede">Rows C and D are judged from the visual evidence. In row C, written evidence is not scored, but reading the responses may inform the evidence of visual relationships.</p>
      <p><b>Row C: Materials, Processes, and Ideas.</b></p>
      ${rule('C')}
      <p><b>Row D: 2-D Skills.</b> The levels are defined: rudimentary means ${M.LEVELS.rudimentary}; moderate, ${M.LEVELS.moderate}; good, ${M.LEVELS.good}; advanced, ${M.LEVELS.advanced}.</p>
      ${rule('D')}
      <p>Row D’s third rule is the one to plan for: a 3 needs a <b>range of good to advanced skills across all works</b>, not one showpiece. One advanced work among weak ones stops at 2.</p>
      <p>The 2-D skills are the elements (${M.ELEMENTS.join(', ')}) and principles (${M.PRINCIPLES.join(', ')}). The scoring guidelines add: ${q('Automated imagery is not evidence of skill.')} Evaluation criteria apply equally across all media.</p>`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: 'Rows C and D',
  },
  {
    kicker: '6.6', title: 'How the rows add up', sub: 'independent rows, weighted; preponderance of evidence',
    body: `
      <p class="lede">The ${M.SI.images} images are evaluated collectively against four criteria, each scored separately on 1 to 3.</p>
      <p>The general scoring notes: score each row independently using the rubric criteria, the decision rules and the <b>preponderance of evidence</b>; begin with score point 1; scores may differ across rows. The terminology defines preponderance as ${q(M.TERMS.preponderance)}. In the figure’s hypothetical row, ${M.PREP.k} of ${M.PREP.of} images show the criterion: more than half. One brilliant image does not carry a row; neither does one weak image sink it.</p>
      <p>The section score is calculated from the relative weight of the four rows:</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', 'Inquiry', `${W.A}%`], ['B', 'Practice, experimentation, and revision', `${W.B}%`], ['C', 'Materials, processes, and ideas (synthesis)', `${W.C}%`], ['D', '2-D skills', `${W.D}%`]])}
      <p>Rows B and C together carry ${W.B + W.C}% of the section. The figure cycles three hypothetical portfolios with different patterns: the rows really are independent, so a portfolio can score 1 on inquiry and 3 on synthesis.</p>
      <p>Each section is read by at least ${M.READERS} readers. How the section scores combine into the AP score of 1 to 5 is in Chapter 7.</p>`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: 'Four rows, weighted',
  },
  {
    kicker: '6.7', title: 'The writing and the fields', sub: 'two prompts of 850 characters; five fields per image',
    body: `
      <p class="lede">You answer two prompts, ${M.SI.prompt} characters maximum each, including spaces. Spelling, grammar and punctuation are not evaluated; relevance is.</p>
      <p><b>Prompt 1</b> (scored in row A): ${q(M.PROMPTS[0])}</p>
      <p><b>Prompt 2</b> (scored in row B): ${q(M.PROMPTS[1])}</p>
      <p>The most successful responses are clearly related to the images, directly and completely address the prompts, and provide evidence of inquiry-based sustained investigation through practice, experimentation and revision.</p>
      <p>For each image you also identify:</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} characters, including spaces` : 'N/A for process or detail images']))}
      <p>Processes get ${F('proc').max} characters here, against ${M.SW_PROC} in Selected Works: room to name the tests and changes behind each image.</p>
      <p>A hypothetical response to prompt 1, ${M.SAMPLE1_LEN} characters: ${q(M.SAMPLE1)} It names a process tested on an idea, says what was discovered, and how research and an AI chat shaped the questions, not the images.</p>`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: 'Two prompts and five fields',
  },
  {
    kicker: '6.8', title: 'Integrity, sources and AI', sub: 'the Artistic Integrity Agreement and the 2026-27 AI rules',
    body: `
      <p class="lede">All submitted work must be your original creation. When you submit you attest: ${q(M.AFFIRM)}</p>
      <p><b>Preexisting works.</b> Any submission that uses preexisting photographs, images or works of any kind must both:</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>Cite the source in the image citation field. <b>Automated imagery</b> is ${q(M.TERMS.automated)} It counts as preexisting source material, must be cited and transformed, and may not be a primary visual component of final work.</p>
      <p><b>AI</b>, as the 2026-27 scoring guidelines state it:</p>
      ${tbl(['allowed', 'not allowed'], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>If generative AI imagery appears in final submitted artwork, readers do not credit it as evidence and score only the student-authored portions. Failing to cite preexisting works, using generative AI for final artwork, or passing off another’s work may lead the College Board to cancel the score. The same artwork may not be submitted for more than one AP Art and Design portfolio.</p>`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: 'Where AI is allowed',
  },
  {
    kicker: '6.9', title: 'Planning the year', sub: 'from first possibilities to the May deadline',
    body: `
      <p class="lede">The AP Digital Portfolio opens in ${M.OPENS}. The deadline is ${M.DEADLINE}. Between them sits a year of making, and ${M.SI.images} images is fewer than it sounds once you count tests and revisions.</p>
      <p>The figure lays out one hypothetical plan, month by month:</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>Habits that serve every row:</p>
      <ul>
        <li><b>Write the inquiry early, and keep revising it.</b> Date each version and note what made it change. That record is most of prompt 1.</li>
        <li><b>Photograph every stage</b>, well lit and in focus, so you can choose process images later instead of wishing you had them.</li>
        <li><b>Change one thing at a time</b> when you experiment, and write down what each test showed. That record is most of prompt 2.</li>
        <li><b>Use the rubric as you go.</b> The CED suggests applying it formatively all year, in critiques with classmates and your teacher.</li>
        <li><b>Leave the last month for selection and sequencing.</b> Choose the ${M.SI.images} images that best show development, put them in an order that tells it, and write within the limits.</li>
      </ul>`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: 'A year, month by month',
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `Row ${row}, ${M.RULES[row].name}: ${M.RULES[row].steps.length} decisions, read from score point 1.`;
export const PLATES = {
  thread: { text: 'The inquiry: one guiding question running through the whole section, image after image.', facts: s => [['images shown', `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `${M.SI.share}% of the score`]] },
  works: { text: 'Finished works: each print layers translucent sheets over the hour’s red disc (hypothetical).', facts: () => [['works', `${M.KIND_N('work')}`], ['size', 'height × width × depth, in inches']] },
  process: { text: 'Process images: studies and tests. Evaluated with the same criteria as finished works.', facts: () => [['process images', `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: 'A detail: a close-up, submitted only when it shows evidence the whole image cannot.', facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: 'Hypothetical statements a student might write for prompt 1, one at a time.', facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: 'Row A’s first decision: does the written evidence identify an inquiry by describing discovery and exploration?', facts: () => [['not an inquiry', 'a question or statement that merely identifies a theme or topic']] },
  inquiryTray: { text: 'Statements that describe what will be explored and discovered.', facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: 'Statements that only name a subject: a theme or a topic. Row A awards 1.', facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: 'The statement being judged.', facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : 'theme or topic'], ['why', st.why]]; } },
  questions: { text: 'Three versions of one hypothetical inquiry, each refined by what the making found.', facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: 'The making between versions: practice and experimentation that answer the question and change it.', facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: 'A sketchbook: documentation of experiences becomes a resource for the artist.', facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: 'Thumbnails: quick possibilities, each a different arrangement of the same parts.', facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: 'The one pursued: enlarged into a study.', facts: () => [['pursued', '1']] },
  material: { text: `One selected material, ${M.MATERIAL.name}.`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: 'Research: discovering or verifying information. Indirect (studying work) or direct (talking with someone).', facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `Practice: “${M.TERMS.practice}”.`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', 'the line steadies']] },
  experiment: { text: `Experimentation: “${M.TERMS.experimentation}”.`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `Revision: “${M.TERMS.revision}”.`, facts: () => [['based on', 'actual and desired states of the work']] },
  stages: { text: 'Process documentation: evidence of development used to demonstrate authorship.', facts: () => M.STAGES.slice(0, -1).map(x => [x, 'size N/A']) },
  final: { text: 'The finished work the stages led to (hypothetical).', facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: 'A detail image: the close-up where three layers overlap.', facts: () => [['size', 'N/A']] },
  materials: { text: `Materials: ${M.MPI[0].def}.`, facts: () => [['not materials', 'AI tools (for scoring purposes)']] },
  processes: { text: `Processes: ${M.MPI[1].def}.`, facts: () => [['field limit', `${F('proc').max} characters per image`]] },
  ideas: { text: `Ideas: ${M.MPI[2].def}.`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: 'Synthesis: the three integrated into a unified result.', facts: () => [['row C', '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([['all yes', `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: 'Score points 1 to 3. The first “no” awards the score beside it.', facts: ruleFacts(r) }],
    [`token${r}`, { text: 'A hypothetical portfolio walking down the rules.', facts: ruleFacts(r) }],
  ])),
  weights: { text: 'The section weighting of the four rows.', facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: 'Each row scored on its own criteria, 1 to 3. Scores may differ across rows.', facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: 'Preponderance: more than half of the evidence.', facts: () => [['shows it', `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `Two prompts, ${M.SI.prompt} characters maximum each, including spaces.`, facts: () => [['prompt 1', 'row A'], ['prompt 2', 'row B'], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: 'What you identify for each of the 15 images.', facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : 'N/A for process or detail']) },
  phases: { text: 'The artistic process, from research to the final submitted artwork.', facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: 'Generative AI: allowed in the early stages; prohibited in final submitted artwork.', facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: 'Non-generative AI may be used to edit student-authored images in all stages.', facts: () => [['allowed', 'all stages']] },
  source: { text: 'A preexisting image: given full credit, and observably transformed through the student’s own practice, experimentation and revision.', facts: () => [['field', `image citation, ${F('cite').max} characters`]] },
  months: { text: 'The school year, August to May.', facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: 'Images made, month by month (a hypothetical plan).', facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: 'The 2027 submission deadline.', facts: () => [['deadline', M.DEADLINE]] },
};
