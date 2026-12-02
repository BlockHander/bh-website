// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} If no, <b>${g.no}</b>.${i === row.gates.length - 1 ? ' If yes, <b>3</b>.' : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>field, for each image</th><th>limit</th><th>image ${M.EX_I + 1} (hypothetical)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max} characters</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>Size (height × width × depth)</td><td>in inches</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>image (hypothetical)</th><th>kind</th><th>size</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>row</th><th>criterion</th><th>skills</th><th>weight</th><th>score</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The Sustained Investigation', sub: 'practice, experimentation and revision, scored',
    body: `
      <p class="lede">The bigger half of your AP 3-D Art and Design score is one long piece of research done in material: ${M.N_IMAGES} images, guided by one question you chose yourself.</p>
      ${q('Sustained Investigation is work united by a single guiding inquiry. It involves practice, experimentation, and revision using materials, processes, and ideas.', 'CED, Sustained Investigation section')}
      <p>There is no written exam. The portfolio has two sections: the <b>Sustained Investigation</b> is ${pc(M.SHARE.si)} of the total score and the <b>Selected Works</b> ${pc(M.SHARE.sw)} (Chapter 6). The Sustained Investigation asks for ‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’</p>
      <p>In the figure, the ${M.N_IMAGES} images of one made-up investigation go up one at a time, and a red thread, the inquiry, runs through every one of them. Some are finished works, some are process documentation (blue cards: tests, sketches), and two are close-up details.</p>
      <p>This chapter covers what to submit and what to write for each image; what <b>practice</b>, <b>experimentation</b> and <b>revision</b> mean; how to sequence the images; the two writing prompts; the four rubric rows and their decision rules; and the rules on authorship and AI.</p>
      <p>The work can take longer than one school year: the CED says portfolio works ‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: 'Fifteen images, one inquiry',
  },
  {
    kicker: 'SI', title: 'What to submit, and what to write for each image', sub: '15 images; materials, processes, digital tools, size, citation',
    body: `
      <p class="lede">For the AP 3-D Art and Design Sustained Investigation, students must submit ${M.N_IMAGES} digital images that demonstrate:</p>
      <ul>
        <li>Sustained investigation through practice, experimentation, and revision</li>
        <li>Sustained investigation of materials, processes, and ideas</li>
        <li>Synthesis of materials, processes, and ideas</li>
        <li>3-D skills</li>
      </ul>
      <p>For <b>each image</b> you fill in five fields. The character limits include spaces. The figure fills them for image ${M.EX_I + 1} of the made-up investigation, and measures the work with three red rods:</p>
      ${fieldTable}
      <p>Processes gets the most room: ${M.FIELDS[1][1]} characters here, against ${M.SW_PROCESSES} in the Selected Works. Use it to say what you did and in what order, with numbers where they help (how many units, what angle).</p>
      ${q('For images that document process or show detail, students should enter “N/A” for size … For digital and virtual work, students should enter the size of the intended visual display.', 'CED, AP 3-D Art and Design Portfolio Exam')}
      <p>If you used preexisting source material, you must identify and cite the source in the appropriate written fields. The CED also asks that ‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: 'Five fields per image',
  },
  {
    kicker: '5.2', title: 'Practice', sub: 'the same material, process or idea, again and again',
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q('Practice is repeatedly using a material, process, or idea over a period of time. Practice should support learning and development.', 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: 'The same vessel, five times',
  },
  {
    kicker: '5.3', title: 'Experimentation', sub: 'what if …?',
    body: `
      <p class="lede">Practice repeats; experimentation changes something to find out what happens.</p>
      ${q('Experimentation is testing a material, process, or idea. An experiment can begin with a question as simple as <i>What if . . . ?</i> Experimenting involves trying something different. Results can be surprising, sparking new ways of thinking about and using components.', 'CED')}
      <p>In the figure, a simple stacked form is tested three ways while a blue copy, the control, stays as it was:</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? ' The layers spread apart and the form becomes a set of floating planes.' : t.key === 'void' ? ' A plug slides out and unoccupied space opens through the mass.' : ` Each layer turns a little more, up to ${t.deg}° at the top, and the block becomes a twist.`}</li>`).join('')}</ul>
      <p>Change one thing at a time when you can, so you know what caused the result, and keep the tests even when they fail: a failed test that leads to a new direction is strong visual evidence. In 3-D work, experiments test materials (the same form in clay, wire, card), processes (carved instead of built) or ideas (the same form at human scale).</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: 'What if …?',
  },
  {
    kicker: '5.4', title: 'Revision', sub: 'bringing the actual state and the desired state together',
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q('Practice and experimentation often include revision to modify, clarify, or reimagine works and ideas. Revision can be spontaneous, quick changes made during the working process. Revision can be methodical, complex, substantial changes made after stopping to evaluate work. Revision is often based on bringing together actual and desired states of work. It can include consideration of relationships of materials, processes, and ideas.', 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: 'Actual, then desired',
  },
  {
    kicker: '5.5', title: 'How an investigation develops across 15 images', sub: 'sequence, process documentation and details',
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q('There is no required order; images should be presented to best demonstrate sustained investigation through practice, experimentation, and revision using materials, processes, and ideas.', 'CED, Additional information about the Sustained Investigation section')}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: 'The investigation, in order',
  },
  {
    kicker: '5.6', title: 'Writing prompt 1: the inquiry', sub: `${M.PROMPT_MAX} characters, including spaces`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q('Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)', 'CED, Writing prompt 1')}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, 'the example investigation (hypothetical)')}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: 'Prompt 1, cut to fit',
  },
  {
    kicker: '5.7', title: 'Writing prompt 2: how it developed', sub: `${M.PROMPT_MAX} characters, including spaces`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q('Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)', 'CED, Writing prompt 2')}
      <p>The CED gives a plan for it:</p>
      ${q('Consider writing about what was done, how it was done (practice, experimentation, and revision in relation to questions), and why it was done (to conduct a sustained investigation through art and design)', 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: 'Prompt 2, cut to fit',
  },
  {
    kicker: 'SI', title: 'Row A: Inquiry', sub: `${pc(A.weight)} of the section; written and visual evidence`,
    body: `
      <p class="lede">Row A asks whether there is a real inquiry, and whether it shows in the work.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Written evidence does not identify an inquiry.</td><td>Written evidence identifies an inquiry AND Visual evidence demonstrates exploration of the inquiry.</td><td>Written evidence identifies an inquiry, AND Visual evidence demonstrates the inquiry, AND The inquiry guides the development of the sustained investigation.</td></tr></table>
      <p>The decision rules, read in order after prompt 1:</p>
      ${rules(A)}
      ${q('A question or a statement that merely identifies a theme or a topic is not an inquiry.', 'CED, row A decision rules')}
      <p>In the figure, each row of the rubric is a lane of gates, one gate per decision rule. A made-up portfolio (red) walks the lane; at the first ‘no’ a bar drops across the gate and the portfolio goes to that rule’s score. Three portfolios run in turn, ending at 1, 2 and 3.</p>
      <p>‘Guides’ has its own definition: ‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’. Visible change, across the images, is what moves a 2 to a 3.</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: 'Row A: the gates',
  },
  {
    kicker: 'SI', title: 'Row B: Practice, Experimentation, and Revision', sub: `${pc(B.weight)} of the section; written and visual evidence`,
    body: `
      <p class="lede">Row B scores the development itself: the images, then prompt 2.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.</td><td>Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.</td><td>Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.</td></tr></table>
      <p>The decision rules:</p>
      ${rules(B)}
      <p>Notice that both the visual and the written evidence are checked twice. Writing that does not relate to the investigation holds the row at 1 even with strong images; and a 3 needs both images that show development and writing that describes it.</p>
      <p>Development is ‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’. Fifteen good works that never change do not show it.</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: 'Row B: the gates',
  },
  {
    kicker: 'SI', title: 'Rows C and D: synthesis and 3-D skills', sub: `${pc(C.weight)} and ${pc(D.weight)} of the section; visual evidence`,
    body: `
      <p class="lede">The last two rows are read from the images.</p>
      <p><b>Row C: Materials, Processes, and Ideas.</b> 1: ‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2: ‘Visual relationships among materials, processes, and ideas are evident.’ 3: ‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q('In this row, written evidence is not scored but reading student responses may inform the evidence of visual relationships.', 'CED, row C decision rules')}
      <p><b>Synthesis</b> is ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ In the example, the folding process, the paper and the idea of weightlessness all point the same way.</p>
      <p><b>Row D: 3-D Skills.</b> 1: ‘Visual evidence of rudimentary and moderate’ skills; 2: ‘moderate and good’; 3: ‘good and advanced’. The rubric’s own words: rudimentary is ‘emerging or undeveloped’, moderate ‘adequate’, good ‘proficient’, advanced ‘highly developed’.</p>
      ${rules(D)}
      <p>3-D skills are ‘the application of three-dimensional elements and principles’, the list of Chapters 1 and 2. In the figure, rows C and D run their own portfolios through their own gates.</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: 'Rows C and D',
  },
  {
    kicker: 'SI', title: 'The four rows together', sub: 'each 1–3, scored on its own, then weighted',
    body: `
      <p class="lede">A reader scores each row separately; the four scores need not match.</p>
      ${q('When applying the rubric, score each row independently using the rubric criteria, decision rules, and the preponderance of evidence.', 'CED, Sustained Investigation rubric, general scoring notes')}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>The rows do not count equally. ‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’:</p>
      ${rowTable}
      <p>Rows B and C carry ${pc(B.weight + C.weight)} between them: development and synthesis matter more than the inquiry statement or skill alone. In the figure all four lanes run at once, and the same portfolio can land on different scores in different rows.</p>
      <p>The College Board does not publish how the row scores and the Selected Works score turn into the final AP score of 1–5, so no conversion is given here.</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: 'Four rows, four scores',
  },
  {
    kicker: 'SI', title: 'Authorship and the AI policy', sub: 'what is allowed, what is not, and what you must cite',
    body: `
      <p class="lede">From Fall 2026 the rubric spells out where AI may and may not appear.</p>
      <p><b>Allowed</b>:</p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>Not allowed</b>:</p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>Generative AI features built into editing software are prohibited in final submitted artwork too: any feature that generates or inserts new content counts as generative.</li>
      </ul>
      <p>In the figure, a generative tool (blue) visits each early stage, and is stopped short of the final work (red), which is the student’s alone.</p>
      <p><b>Cite and describe.</b> ‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ Both prompts ask how you used AI; ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ If generative AI imagery appears in final work, readers ‘do not credit it as evidence and score only the student-authored portions of the images’; and ‘Process documentation alone does not establish authorship of the images’.</p>
      <p>When you submit, you attest:</p>
      ${q('I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.', 'CED, AP Art and Design Student Artistic Integrity Agreement')}
      <p>The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam, and using generative AI tools for final submitted artwork is one of the violations for which the College Board may cancel a score.</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: 'AI in the process, not the work',
  },
  {
    kicker: 'SI', title: 'The Sustained Investigation, on one page', sub: 'what to make, write and check',
    body: `
      <p class="lede">${M.N_IMAGES} images, two prompts of ${M.PROMPT_MAX} characters, four rows: ${pc(M.SHARE.si)} of the portfolio.</p>
      <ul>
        <li><b>The inquiry</b>: a question about materials, processes and ideas that you can only answer by making; not a theme. Typically set at the start, refined throughout.</li>
        <li><b>Practice</b> (repeating), <b>experimentation</b> (what if …?), <b>revision</b> (spontaneous or methodical, actual toward desired): make all three visible.</li>
        <li><b>The images</b>: works and process documentation, in the order that best shows development; details only when the close-up is evidence.</li>
        <li><b>Each image</b>: materials ${M.FIELDS[0][1]}, processes ${M.FIELDS[1][1]}, digital tools ${M.FIELDS[2][1]}, citation ${M.FIELDS[3][1]} characters; size h × w × d in inches, or N/A for process and detail images.</li>
        <li><b>Prompt 1</b> identifies the inquiry (row A); <b>prompt 2</b> describes the development (row B).</li>
        <li><b>The rubric</b>: A ${pc(A.weight)}, B ${pc(B.weight)}, C ${pc(C.weight)}, D ${pc(D.weight)}; each row 1–3, scored independently from score point 1.</li>
        <li><b>Authorship</b>: no generative AI in final work; cite all preexisting material, AI imagery included, and transform it observably.</li>
      </ul>
      <p>Work is uploaded through the AP Digital Portfolio, which opens in August each year. Photograph each piece in good light, in focus, against a plain background: the CED warns that images that are ‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: 'The whole investigation',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `Row ${row.key}, ${row.name}: one gate per decision rule. At the first ‘no’ the portfolio takes that rule’s score; through every gate, 3.`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ['this portfolio', t.drop > 0.9 ? `${t.sc}` : 'walking the rules']]; } });
export const PLATES = {
  wall: { text: 'The Sustained Investigation section: 15 digital images, read together.', facts: () => [['images', `${M.N_IMAGES}`], ['share of the portfolio', pc(M.SHARE.si)], ['prompts', `2, ${M.PROMPT_MAX} characters each`]] },
  images: { text: 'The images of a made-up investigation: works, process documentation (blue cards) and details (ink lenses).', facts: s => [['up so far', `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: 'The inquiry: one guiding question that unites the investigation, here drawn as a thread through every image.', facts: () => [['inquiry (hypothetical)', M.INQUIRY]] },
  work: { text: `Image ${M.EX_I + 1} of the example: ${EX.what}.`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: 'Size: height × width × depth, in inches. “N/A” for process and detail images; for digital or virtual work, the size of the intended display.', facts: () => [['h × w × d', M.sizeStr(EX)]] },
  card: { text: 'The written fields for each image, with their limits (characters, including spaces).', facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: 'Earlier attempts at the same coil vessel: the record of practice.', facts: () => [['wobble, first to last', M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: 'The control: the form unchanged, so each test can be compared with where it started.', facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: 'The desired state: what the work is meant to be. Revision brings actual and desired together.', facts: () => [['quick change', `closes ${pc(M.QUICK)} of the gap each`]] },
  floor: { text: 'The example investigation laid out in the order its images are submitted. There is no required order.', facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: 'The works: the column grows, twists, leans, is rebalanced, and finally hangs from one wire.', facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: 'Process documentation: tests, sketches and studies that show how the work developed, and who made it.', facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: 'Details: close-ups, used only where the close view is itself evidence.', facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: 'The image now in view, walking the sequence.', facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: 'Writing prompt 1: identify the inquiry and how it was developed and refined. One block = 50 characters.', facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ['draft → final', `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: 'Writing prompt 2: how the investigation developed through practice, experimentation and revision.', facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ['draft → final', `${P2.draft} → ${P2.final}`]] },
  limit: { text: 'The limit for each prompt, spaces included. Ink blocks past it would not fit.', facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: 'The Sustained Investigation rubric: four rows, each scored 1–3 independently, weighted to give the section score.', facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: 'The early stages, where generative AI may be used (and must be cited and described).', facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: 'The final submitted work: student-authored. Generative AI may not create it, even through a feature inside an editing tool.', facts: () => [['attestation', 'all works done by me']] },
  barrier: { text: 'The rule: use of generative AI tools to create final submitted artwork is prohibited.', facts: () => [['if found', 'not credited; only student-authored portions scored']] },
  genai: { text: 'A generative AI tool, visiting each early stage in turn.', facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}: allowed` : 'final work: not allowed']]; } },
};
