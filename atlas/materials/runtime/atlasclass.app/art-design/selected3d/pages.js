// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = 'AP Art and Design CED (2026)';
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>for each work</th><th>limit</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>all five fields</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>field</th><th>hypothetical entry</th><th>used</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. skills</th><th>C. materials, processes, ideas</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Selected Works and presenting', sub: 'two views, synthesis and the written evidence',
    body: `
      <p class="lede">The Selected Works section is ${M.pc(M.SW.weight)} of the AP 3-D Art and Design portfolio score: ${M.SW.works} finished works, each photographed from ${M.SW.views} views, ${M.IMAGES} images in all.</p>
      ${q('This section of the AP Art and Design Portfolio Exams offers students the opportunity to make and present final works of art and design with minimal constraints. Each work is expected to demonstrate skillful synthesis of materials, processes, and ideas.', `${CED}, Selected Works Section`)}
      <p>Where the Sustained Investigation (${M.pc(M.SI.weight)}, ${M.SI.images} images, Chapter 5) shows a body of work growing out of one inquiry, the Selected Works show your best finished pieces. In the figure, a camera takes the two views of each of five invented works in turn, and the board fills with the ${M.IMAGES} images: view 1 (red) above, view 2 (blue) below.</p>
      <p>For each work you also write five short fields: the idea visually evident, the materials, the processes, any digital tools, and an image citation. The five works are scored together, holistically, on one rubric from 1 to 5.</p>
      <p>This chapter goes in the order you will work: choosing the five, taking two views of each, photographing them well, writing the fields, what synthesis means, how the rubric and its decision rules work, artistic integrity, and submitting.</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: 'Five works, two views each',
  },
  {
    kicker: 'SW', title: 'Choosing the five', sub: 'related, unrelated, or both',
    body: `
      <p class="lede">Pick the five works that best show synthesis and 3-D skill. They do not have to belong together.</p>
      ${q('Students should carefully select works that best demonstrate their skillful synthesis of materials, processes, and ideas. The submission can be a group of related works, unrelated works, or a combination of related and unrelated works. These works may also be submitted in the Sustained Investigation section, but they don’t have to be.', `${CED}, Selected Works Section`)}
      <p>The figure cycles through all three: five variations of one twisted form (red), five works with nothing in common, and three of the family with two others. The blue tags mark works also used in the Sustained Investigation, which is allowed but not required.</p>
      <ul>
        <li><b>Any medium.</b> ‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ The CED lists figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage and 3-D fabric and fiber arts among the possibilities; still images from videos or film are accepted.</li>
        <li><b>3-D skills first.</b> A 3-D portfolio may include related drawings (a concept drawing of a sculpture, a floor plan), but for this section the CED says portfolios ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
        <li><b>Choose for the rubric.</b> One weak work pulls down a holistic score. Choose the five where materials, processes and idea most clearly work together and where the making is most accomplished, not the five you like most or worked on longest.</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: 'Related, unrelated, or both',
  },
  {
    kicker: 'SW', title: 'Two views of each work', sub: 'why one photograph cannot show a form in the round',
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
    fig: 'View 2 swings round the work',
  },
  {
    kicker: '6.3', title: 'Photographing 3-D work', sub: 'lighting, focus, clarity and a plain background',
    body: `
      <p class="lede">The evaluators see only your photographs, so the photographs are the work as far as the score is concerned.</p>
      ${q('When digitally photographing works of art and design and process documentation for the portfolio, it is important to check lighting, focus, and overall clarity of each image to ensure legibility.', CED)}
      ${q('Images that are unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success with the AP Art and Design Portfolio Exams.', `${CED}, Photographing Artwork`)}
      <p>The figure runs the steps in order. The clutter behind the work (grey) gives way to one plain surface. The frame (red) closes in until the work fills ${M.pc(M.PHOTO.work / M.PHOTO.tight)} of its width instead of ${M.pc(M.PHOTO.work / M.PHOTO.wide)}, with all of the work still inside it. Then light, focus and clarity are checked.</p>
      <ul>
        <li><b>Light</b> from one side, softened, so the form shows by its light and shadow; flat front light makes a 3-D work look flat.</li>
        <li><b>Focus</b> on the work, with the whole form sharp; a tripod and a timer avoid shake.</li>
        <li><b>A plain background</b>: a wall or a curved sheet of paper in one neutral tone, with nothing else in the picture.</li>
        <li><b>Whole and undistorted</b>: the camera level with the work and far enough back that the lens does not stretch it.</li>
      </ul>
      <p>The CED also advises editing in a high-resolution file and then saving a copy that meets the submission specifications, and storing images in more than one place.</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: 'Clear, fill, check',
  },
  {
    kicker: 'SW', title: 'The written fields', sub: 'five short answers for each work, with hard limits',
    body: `
      <p class="lede">For each of the five works you state, in writing, the idea visually evident, the materials and the processes, plus digital tools and an image citation. Each limit counts characters, including spaces.</p>
      ${fieldTable}
      <p>That is at most ${M.PER_WORK} characters per work, ${M.ALL_WORKS} for all ${M.SW.works}. Note that processes get ${F('processes').max} characters here, against ${M.SI_PROCESSES} for each image in the Sustained Investigation.</p>
      <p>In the figure each bar is as long as its limit, and the red fill is one hypothetical student’s entry for a hypothetical folded-cardboard sculpture:</p>
      ${exTable}
      <ul>
        <li><b>What counts.</b> ‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>The idea must be visible.</b> The field is ‘Idea(s) visually evident’: write the idea a viewer can see in the work, not a backstory the work does not show.</li>
        <li><b>AI is not a material.</b> The rubric’s glossary: ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: 'Five fields, five limits',
  },
  {
    kicker: '6.5', title: 'Writing materials and processes', sub: 'specific words for what the viewer cannot see',
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q('When writing about materials, processes, and ideas used, it’s important to make strong connections between visual evidence seen in the work and the words used in writing. It may be helpful to avoid giving information that’s visually obvious and less important, instead focusing on more important and less visible aspects of the components used. For example, when identifying materials, processes, and ideas within a drawing of a tree that was made using a piece of charred twig and paper found on the ground, instead of identifying materials as “charcoal on paper” and process as “drawing,” the artist could identify materials as “burned twig on found paper” and processes as “foraging, burning, recycling, and observational drawing.”', CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: 'Burned twig on found paper',
  },
  {
    kicker: '6.6', title: 'Synthesis', sub: 'unrelated, related, synthesized',
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q('Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.', CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: 'Apart, related, one',
  },
  {
    kicker: 'SW', title: 'The 1–5 rubric', sub: 'written evidence, 3-D skills, and materials, processes and ideas',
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
    fig: 'Five steps',
  },
  {
    kicker: 'SW', title: 'The decision rules', sub: 'when the writing caps the score at 2',
    body: `
      <p class="lede">Two rules let the writing hold back even excellent work.</p>
      ${q('If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.', `${CED}, Selected Works rubric, decision rule A`)}
      ${q('If written evidence is completely unrelated to the works, the maximum possible score is 2.', `${CED}, Selected Works rubric, General Scoring Notes`)}
      <p>The figure runs three hypothetical portfolios. The grey ball marks the column the visual evidence matches; the red marker is the highest score point the portfolio can reach. When a rule applies, a blue wall stands between 2 and 3:</p>
      <table class="data"><tr><th>hypothetical portfolio</th><th>visual evidence</th><th>can reach</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>The rule also runs the other way: ‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ Identifying all three, for each work, clearly related to its images, is the cheapest point protection in the portfolio.</p>
      <p><b>AI and authorship.</b> ‘Automated imagery is not evidence of skill.’ The rubric allows generative AI only early: ‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’, and ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ Not allowed: ‘Use of generative AI tools to create final submitted artwork is prohibited’, including ‘generative AI features embedded in digital editing tools’. If generative imagery is present in a final work, evaluators ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: 'The cap at 2',
  },
  {
    kicker: 'SW', title: 'Artistic integrity', sub: 'cite it, transform it, submit it once',
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’ Using a source is allowed; copying it is not.</p>
      ${q('Any use of preexisting source material—including imagery generated by tools or systems—must be cited and observably transformed through the student’s own practice, experimentation, and revision. Final submitted work must reflect the student’s authorship.', `${CED}, Selected Works Section`)}
      <p>The figure shows the rule: a preexisting image (blue) is cited, and a new form (red) is built from it layer by layer until it is clearly a different, three-dimensional work. A work that uses preexisting material must:</p>
      <ul>
        <li>‘Give full credit to any preexisting work’ (the Image Citation field, ${F('citation').max} characters);</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>One portfolio per work.</b> ‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ A work may appear in both sections of your 3-D portfolio, but not in your 2-D or Drawing portfolio as well, and a resubmission in a later year must be completely different work.</p>
      <p><b>The attestation.</b> When you submit, you affirm:</p>
      ${q(M.ATTEST, `${CED}, Artistic Integrity Agreement`)}
      <p>Failing to attribute preexisting works, using generative AI tools for final submitted artwork, or passing off another’s work as your own can lead the College Board to cancel the score.</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: 'Cited, then transformed',
  },
  {
    kicker: 'SW', title: 'Submitting', sub: 'the AP Digital Portfolio and the deadline',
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
    fig: 'Ten images, uploaded',
  },
  {
    kicker: 'SW', title: 'Summary: Selected Works', sub: 'the section on one page',
    body: `
      <p class="lede">${M.SW.works} works × ${M.SW.views} views = ${M.IMAGES} images, ${M.pc(M.SW.weight)} of the portfolio, scored together from 1 to 5.</p>
      <ul>
        <li><b>Choose</b> five works that best show synthesis and 3-D skill: related, unrelated or both; they may also be in the Sustained Investigation.</li>
        <li><b>Two views</b> of each, whole, chosen to show different information (depth, the back, the voids), often about a quarter turn apart; a detail is not a view.</li>
        <li><b>Photograph</b> for legibility: lighting, focus, overall clarity, a plain background, the work filling the frame.</li>
        <li><b>Write</b> five fields per work: idea(s) visually evident ${F('ideas').max}, materials ${F('materials').max}, processes ${F('processes').max}, digital tools ${F('tools').max}, image citation ${F('citation').max} characters. Be specific: ‘${TS.materials}’, not ‘${TP.materials}’.</li>
        <li><b>Synthesis</b>: unrelated, related, synthesized; rubric C runs from little to none to ‘evident and demonstrate synthesis’.</li>
        <li><b>The rubric</b>: A written evidence, B 3-D skills, C materials, processes and ideas, judged on the preponderance of evidence. Writing that does not identify materials, processes and ideas, or is completely unrelated, caps the score at ${M.CAP}.</li>
        <li><b>Integrity</b>: cite and observably transform any source; no generative AI in final work; one portfolio per work; the attestation.</li>
        <li><b>Submit</b> through the AP Digital Portfolio by ${M.SUBMIT.due}, ${M.SUBMIT.time}.</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: 'The Selected Works',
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
  works: { text: 'Five invented works, each a different form: stacked, arched, twisted, pierced and turned. In the Selected Works they may be related, unrelated or both.', facts: () => [['works', `${M.SW.works}`], ['views each', `${M.SW.views}`], ['share of the score', M.pc(M.SW.weight)]] },
  images: { text: 'The ten images: the two views of each work, view 1 above and view 2 below, as the camera saw them.', facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: 'The camera takes view 1 at a three-quarter angle, then moves a quarter turn round the work for view 2.', facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ['views apart', deg(M.SHOT.a2 - M.SHOT.a1)]] : [['all images', `${M.IMAGES}`]]; } },
  plinths: { text: 'Five places: the Selected Works are exactly five works.', facts: () => [['works', `${M.SW.works}`]] },
  family: { text: 'A group of related works: one twisted form, varied in height and turn. Related works are allowed, not required.', facts: s => [['now', set(s).name], ['from the family', `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: 'Unrelated works: each its own form and idea. A submission of unrelated works is as valid as a related group.', facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: 'Works also submitted in the Sustained Investigation section: they may be, but they don’t have to be.', facts: s => [['also in the SI', `${set(s).si.length}`]] },
  subject: { text: 'A hypothetical work that hides itself: from the front, only the plane; the sphere and the arm are behind it.', facts: () => [['parts', 'front plane, sphere, arm']] },
  view1: { text: 'View 1, square to the front: it shows the plane and nothing behind it.', facts: () => [['angle', '0°']] },
  view2: { text: 'View 2, turned round the work. A face turned d from the camera shows sin d of its true depth.', facts: s => [['from view 1', deg(v2(s))], ['side seen', M.pc(M.sideShare(v2(s)))]] },
  detail: { text: 'A detail shot: a close-up of part of the work. It is not a second view of the whole work.', facts: () => [['use', 'not one of the two views']] },
  sweep: { text: 'One plain, even surface behind and under the work, so nothing competes with it.', facts: () => [['tone', 'one neutral colour']] },
  clutter: { text: 'A distracting background: the CED lists ‘distracting backgrounds’ among the faults that do not support success.', facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : 'in the picture']] },
  frame: { text: 'The frame of the photograph: the whole work inside it, filling it, nothing cut off.', facts: s => [['work fills', `${M.pc(M.fill(M.U(s, 'photo')))} of its width`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: 'The work being photographed, whole, on a low plinth.', facts: () => [['check', 'lighting, focus, overall clarity']] },
  photocam: { text: 'The camera, level with the work and square to it, so the work is not distorted.', facts: () => [['height', 'the work’s middle']] },
  limits: { text: 'The five fields for each work, each as long as its limit in characters, including spaces.', facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ['per work', `${M.PER_WORK}`]] },
  typed: { text: 'One hypothetical student’s entry for one hypothetical work, typed field by field.', facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: 'A twig with a burned end, used as charcoal. ‘Burned twig’ says what ‘charcoal’ hides.', facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: 'The base the three components stand on.', facts: () => [['components', 'materials, processes, ideas']] },
  components: { text: 'A material, a process and an idea: apart they are unrelated; lined up and touching, related.', facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ['rubric C', t.c]]; } },
  unified: { text: 'A synthesized work: the three integrated into one result, the whole greater than the parts.', facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ['score points', t.pts]]; } },
  steps: { text: 'The five score points of the Selected Works rubric, each with its level of skill.', facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: 'The highest score point this hypothetical portfolio can reach under the rubric and its decision rules.', facts: s => { const c = kase(s); return [['portfolio', c.name], ['can reach', `${M.best(c)}`]]; } },
  evidence: { text: 'Where the visual evidence alone would place the portfolio: the column whose descriptions it best matches.', facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: 'A decision rule: writing that does not identify materials, processes and ideas, or is completely unrelated to the works, caps the score at 2.', facts: s => [['applies now', M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: 'A preexisting image: it must be given full credit in the Image Citation field.', facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: 'The student’s work: the source observably transformed through practice, experimentation and revision into a new, three-dimensional form.', facts: s => [['layers built', `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: 'The AP Digital Portfolio, where work is uploaded and submitted, digitally only.', facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: 'The ten images: two views each of five works.', facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
