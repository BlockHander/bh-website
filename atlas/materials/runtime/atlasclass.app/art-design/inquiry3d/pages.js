// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>rank</th><th>question</th><th>ratings</th><th>total</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>work</th><th>opening</th><th>the question it raised</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>tradition</th><th>how it is made</th><th>the student’s work</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Inquiry and investigation', sub: 'questions, documentation, context and traditions',
    body: `
      <p class="lede">Every AP 3-D portfolio begins with something the student wonders about. The College Board calls the wondering an <b>inquiry</b>, and the work it drives a <b>sustained investigation</b>.</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, 'CED, AP Art and Design Rubric Terminology')}
      <p>The figure shows one line of inquiry from a hypothetical student. The first work is a solid block and a question: what if it were opened? Each answer raises a new question, and each new work opens the block further, from ${pc(M.removed(P[0].v))} to ${pc(M.removed(P[P.length - 1].v))} of its face. The red thread is the inquiry: it passes through every work and ties them into one investigation.</p>
      <p>This chapter is Big Idea 1, <b>Investigate materials, processes, and ideas</b>, with the start of Big Idea 2: how experiences become documented questions; why a theme is not an inquiry; how to generate and rank questions; how an inquiry guides practice, experimentation and revision; how context shapes interpretation; how to relate a work to art and design traditions; how to select materials, processes and ideas; and how to evaluate a work with feedback.</p>
      <p>None of this is a written exam. It is how the Sustained Investigation (${M.SI.images} images) is made, and row A of its rubric, Inquiry, scores it.</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: 'One inquiry through six works',
  },
  {
    kicker: '4.1', title: 'Experiences spark questions', sub: 'what informs why, how and what artists make',
    body: `
      <p class="lede">An investigation starts before any making: with something that happened to you, noticed closely enough to ask about.</p>
      ${q('An experience is an event or occurrence. Experiences include interacting with actual surroundings; imagining abstract and fictional concepts; communication; and research. Reflecting on experiences often sparks questions and inspires investigation.', 'CED')}
      <p>In the figure, the red form is the experience: ${M.EXPERIENCE}. Holding it raises questions a sculptor can work on: why does a hole make a heavy stone look lighter? What if a block were worn open on purpose? Questions like these are where the opener’s line of inquiry began.</p>
      <ul>
        <li><b>Actual surroundings</b>: a walk, a building you pass every day, a kitchen tool, how your grandmother folds a cloth.</li>
        <li><b>Imagining</b>: a creature, a place that cannot exist, an abstract idea such as weight or absence.</li>
        <li><b>Communication</b>: a conversation, a story, a message, a critique.</li>
        <li><b>Research</b>: reading, a museum visit, talking to an expert in another field.</li>
      </ul>
      <p>The CED is plain about the source: students ‘should formulate their inquiry based on their own experiences and ideas.’ An inquiry borrowed from a list of prompts has no experience behind it, and it tends to show.</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: 'An experience',
  },
  {
    kicker: '4.2', title: 'Documentation', sub: 'recording information, so it becomes a resource',
    body: `
      <p class="lede">An experience you do not record fades. Documenting it turns it into material you can return to, compare and build on.</p>
      ${q('Documentation is recording information. Documentation takes many formats, including images (e.g., drawings, photos, diagrams, videos), samples of materials, models, verbal description, and sound.', 'CED')}
      <p>In the figure, the stone is documented ${M.FORMATS.length} ways, one after another (blue): ${M.FORMATS.join(', ')}. Then the records gather into one stack. The CED repeats one line for every kind of documentation: it ‘becomes a resource for the artist/designer’, and it ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>For a 3-D student this is practical: a quick clay model records a form better than a sketch; a photo of the stone from three sides records its depth; a sample of the worn surface records its texture. Process documentation can be among the ${M.SI.images} Sustained Investigation images.</p>
      <p>Three more terms from the same learning objective:</p>
      ${q('Viewers are people who look at a work of art or design (the artist or designer who made the work is also a viewer).', 'CED')}
      ${q('Interpretation is understanding based on personal experiences and perspectives.', 'CED')}
      ${q('Feedback is information about how someone responds to a work of art or design.', 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: 'Six ways to record it',
  },
  {
    kicker: 'SI', title: 'An inquiry, not a theme', sub: 'the first decision rule of row A',
    body: `
      <p class="lede">The most common way to lose row A is to name a subject instead of asking a question that drives discovery.</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, 'Sustained Investigation rubric, row A, decision rules')}
      <p>If the answer is no, row A is 1 point, whatever the work looks like. The rubric’s terms make the line clear: a <b>theme</b> is ‘${M.TERMS.theme}’; <b>exploration</b> is ‘${M.TERMS.exploration}’.</p>
      <p>In the figure (both rows hypothetical), the blue row is a theme, ‘${M.THEME.name}’: ${M.THEME.works.join(', ')}. Each is about balance, but none comes from the one before it; you could shuffle them. The red row is an inquiry: ‘${M.INQ.q}’ Each work answers it by standing on less, from ${pc(M.INQ.contact[0])} of its base to ${pc(M.INQ.contact[M.INQ.contact.length - 1])}, and each leans further than the last. The order matters, because each work is what the student learned from the one before.</p>
      <ul>
        <li>Theme: ‘My investigation is about nature.’ Inquiry: ‘How can a form built from leaves keep its shape as they dry?’</li>
        <li>Theme: ‘Identity.’ Inquiry: ‘What if a portrait were made only of objects a person carries every day?’</li>
      </ul>
      <p>Row A’s first prompt, word for word (${M.SI.prompt} characters maximum, including spaces):</p>
      ${q(M.PROMPT1, 'Sustained Investigation, writing prompt 1')}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: 'A theme, and an inquiry',
  },
  {
    kicker: '4.4', title: 'Generating and ranking questions', sub: 'what if, how, why: and which has the most to discover',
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
    fig: 'Questions, grouped and ranked',
  },
  {
    kicker: '4.5', title: 'How inquiry guides investigation', sub: 'question, practice, experiment, revise, learn',
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q('A sustained investigation through art and design is an inquiry-based, in-depth study of materials, processes, and ideas done over time. … A question is words used to find information. Questions can be as simple as asking who, what, when, where, why, how, what if, and why not.', 'CED')}
      ${q('Sustained investigation is guided by questions or inquiry. It involves research: discovering or verifying information.', 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: 'The inquiry leads, lap after lap',
  },
  {
    kicker: '4.6', title: 'Questions are refined', sub: 'each work answers one question and asks the next',
    body: `
      <p class="lede">An inquiry is formulated at the start, but it is not fixed: the investigation changes it.</p>
      ${q('Questions are continually formulated, documented (visually and with writing), developed, and evaluated throughout a sustained investigation. Investigation and making often inspire more questions. Learning and discovery during the investigation can lead to refinement of questions.', 'CED')}
      <p>The CED’s portfolio pages say the same: an inquiry ‘is typically formulated at the beginning of portfolio development’ and should be ‘further developed by students throughout the sustained investigation.’</p>
      <p>The opener’s six works (hypothetical), with the share of each block’s face opened and the question each one left behind:</p>
      ${pathTable}
      <p>Read down the last column: the first question is about an object (a block), the last is about a relationship (frame and void). That shift is the investigation’s discovery, and it is what prompt 1 asks you to describe: how you developed and refined the inquiry. In the figure, the question above the works changes as each one rises.</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: 'Questions refined, work by work',
  },
  {
    kicker: '4.7', title: 'Context', sub: 'when, where, how, why and by whom',
    body: `
      <p class="lede">A sculpture is never seen alone. Where it stands, how big it is, and who made it for whom all change what it means.</p>
      ${q('Context is information about when, where, how, why, and by who a work was made and viewed. Context affects how a work is interpreted by its maker and by viewers.', 'CED')}
      <p>In the figure (hypothetical), the same arch (red) is viewed twice. On a plinth in a gallery, small, it reads as ‘${M.CTX[0].reads[0]}’ or ‘${M.CTX[0].reads[1]}’. Outdoors at ${M.CTX[1].scale} times the size, ${M.CTX[1].where.replace(/^outdoors in a park, /, '')}, it becomes ‘${M.CTX[1].reads[0]}’: a viewer walks through it. Nothing about the form changed; the context (blue) did.</p>
      <ul>
        <li><b>When</b> and <b>where</b>: the year, the place made and the place shown.</li>
        <li><b>How</b>: the materials and processes, and the scale and setting they produce.</li>
        <li><b>Why</b> and <b>by whom</b>: the maker’s purpose, and who it was made for.</li>
      </ul>
      <p>For 3-D work, context includes the space around it: a plinth sets a work apart to be looked at; the floor or the ground puts it among the viewers.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: 'One work, two contexts',
  },
  {
    kicker: '4.8', title: 'Viewers and interpretation', sub: 'what people bring to a work, and how to find out',
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q('The materials, processes, and ideas used to make a work of art or design influence the artist or designer making the work, and these components influence viewer interpretations. People associate what they perceive in a work with their own experiences, affecting their interpretation.', 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q('By investigating how viewers interpret art and design based on materials, processes, and ideas, artists and designers can develop understanding of how people respond to work, including work that they make.', 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: 'What viewers bring',
  },
  {
    kicker: '4.9', title: 'Art and design traditions', sub: 'comparing, then aligning or challenging',
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q('Artists and designers make work in the context of art and design traditions established throughout history by diverse cultures around the world.', 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q('When artists and designers relate their work to art and design traditions, they can decide whether to align with or challenge those traditions. Documenting influences of art and design traditions on work can demonstrate integrity by acknowledging references and influences.', 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: 'Aligning with, or challenging',
  },
  {
    kicker: '4.10', title: 'Selecting materials, processes and ideas', sub: 'inherent and interpreted; one choice leads to the next',
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q('Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.', 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q('Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making.', 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: 'A choice, and the questions it raises',
  },
  {
    kicker: '4.11', title: 'Evaluation, critique and feedback', sub: 'components, connections, and visual evidence',
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q('Works of art and design can be interpreted through the process of evaluation: using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work.', 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q('Evaluative decisions about relationships of materials, processes, and ideas of a work, whether made by the artist/designer or a viewer, should be supported by visual evidence within the work.', 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: 'Evaluating the connections',
  },
  {
    kicker: '4.12', title: 'Inquiry and investigation, in summary', sub: 'an inquiry-based, in-depth study over time',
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
    fig: 'The investigation, whole',
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: 'Six plinths in a row: the order of the works is the order of the investigation.', facts: () => [['works', `${P.length}`]] },
  works: { text: 'Six hypothetical works, each a block with a square opening; each opening is wider than the last.', facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ['its question', P[k].q]]; } },
  thread: { text: 'The inquiry: the intentional process of questioning that guides exploration and discovery over time. It runs through every work.', facts: s => [['now asking', P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: 'A worktable: where the records of an experience are kept and gone back to.', facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', 'surroundings, imagining, communication, research']] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: 'Two rows of four plinths: a theme behind, an inquiry in front.', facts: () => [['works per row', '4']] },
  themerow: { text: `A theme: ‘${M.THEME.name}’. Four works on one subject, in no necessary order. A theme alone is not an inquiry.`, facts: () => [['works', M.THEME.works.join(', ')], ['row A', '1 point if no inquiry is identified']] },
  inquiryrow: { text: `An inquiry: ‘${M.INQ.q}’ Each work answers it with less of its base touching, and leans further.`, facts: () => [['base in contact', M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: 'Where the questions are sorted.', facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: 'The question ranked highest for its potential for discovery: it guides the investigation.', facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: 'Each column is three classmates’ ratings added: the question’s potential for discovery.', facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ['time round', `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: 'The work, changed each time round: visible change is how the rubric sees an inquiry guiding.', facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: 'The inquiry, leading the investigation from station to station.', facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: 'A record left at every station: documentation becomes a resource for the artist.', facts: () => [['per time round', `${M.STATIONS.length}`]] },
  context: { text: 'Context: when, where, how, why and by whom a work was made and viewed.', facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: 'One hypothetical arch, unchanged: only its setting and size differ.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: 'Four generic traditions of making form, each practiced by many cultures and times.', facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: 'A hypothetical student’s work: open coils held apart on three rods, so the space inside is part of the form.', facts: () => [['built', 'ring by ring, nothing removed']] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: 'A studio table laid out in three rows: materials, processes and ideas.', facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: 'Material samples. Each has inherent attributes (observable, physical) and interpreted ones (set by context).', facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: 'Processes: the actions and decisions used to make the work.', facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: 'Ideas: concepts used to make the work, evident visually or in writing.', facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: 'The questions a material raises: how can it be used (a process)? what does it connote (an idea)?', facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: 'A hypothetical work: a slab, an upright, and a ring that at first floats apart from them.', facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'resting on the upright' : 'floating apart']] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: 'The relationships among the components. Strengthening the weak one moves the work toward synthesis.', facts: s => [['pairs', `${M.LINKS}`], ['weak one', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : 'idea and material']] },
};
