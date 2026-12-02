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
    kicker: 'Chapter 7', title: 'Selected works and presenting', sub: 'synthesis, critique, writing and the score',
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q('Artists and designers make choices about how they present their work. Their choices affect viewer interpretation.', 'CED, Big Idea 3')}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: 'Five works and their writing',
  },
  {
    kicker: '7.1', title: 'What Selected Works asks for', sub: 'five works; related, unrelated, or both',
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(['scoring criterion'], [['Make works that demonstrate 2-D skills'], ['Make works that demonstrate synthesis of materials, processes, and ideas'], ['Identify, in writing, materials, processes, and ideas used']])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: 'Related, unrelated, or both',
  },
  {
    kicker: '7.2', title: 'Synthesis', sub: 'unrelated, related, synthesized',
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
    fig: 'Three components, one work',
  },
  {
    kicker: '7.2', title: 'Materials, processes and ideas', sub: 'what each word means, and describing synthesis',
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', 'rubric definition', 'for example'], [['Materials', `“${M.MPI[0].def}”`, 'gouache, found cardboard, cyanotype paper, thread, a phone’s camera sensor'], ['Processes', `“${M.MPI[1].def}”`, 'cutting, layering, masking, printing, sewing, scanning; and conceptual ones: collecting, sequencing, translating, erasing'], ['Ideas', `“${M.MPI[2].def}”`, 'waiting as a shared ritual; memory as something that wears away; a map as a kind of portrait']])}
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
    fig: 'Materials, processes, ideas',
  },
  {
    kicker: '7.3', title: 'The Selected Works rubric', sub: 'one score from 1 to 5, over three criteria',
    body: `
      <p class="lede">Selected Works gets one holistic score from 1 to 5. Three criteria are read together: A, the written evidence; B, 2-D skills; C, materials, processes and ideas.</p>
      ${tbl(['', 'A. written evidence', 'B. visual evidence of 2-D skills', 'C. visual relationships among materials, processes, and ideas'], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>Read the columns. <b>A</b> changes once, between 2 and 3: “may identify” becomes “identifies.” <b>B</b> climbs a level every step: little to no, rudimentary, moderate, good, advanced. <b>C</b> is “little to no evidence” at both 1 and 2, then evident but unclear, evident, and, only at 5, “evident and demonstrate synthesis.”</p>
      <p>The general scoring note:</p>
      ${q('When applying the rubric, award scores based on the preponderance of evidence. The response may not meet all criteria. If written evidence is completely unrelated to the works, the maximum possible score is 2.', '2026 Scoring Guidelines, Selected Works')}
      <p><b>Preponderance</b> is defined in the rubric terms as “more than half.” The ${n} works are scored as a set, so the score is where most of the evidence sits, not the best work or the worst. In the figure, the tiles where a hypothetical portfolio’s evidence sits light red, and the marker below shows the score it earns.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: 'Three criteria, five levels',
  },
  {
    kicker: '7.3', title: 'The decision rules', sub: 'the written-evidence gate, skill levels, synthesis',
    body: `
      <p class="lede">The rubric’s decision rules say how to read it, in three steps.</p>
      <p><b>A. Review written evidence.</b></p>
      ${q('If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2. If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.', 'Decision rule A')}
      <p>This is a gate, the blue wall in the figure. However strong the work, writing that does not identify all three caps the score at 2. Writing that is “completely unrelated to the works” is capped at 2 as well.</p>
      <p><b>B. Review the 2-D skills</b> to find their accomplishment level:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. Read the written evidence, then evaluate the visual relationships</b> among materials, processes and ideas:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>The figure runs ${M.CASES.length} hypothetical portfolios. Two with the same good work (level 4) score ${M.swScore('identifies', 4)} and ${M.swScore('missing', 4)}: the second left its ideas fields as titles. Scoring also looks only at what the student made: “Automated imagery is not evidence of skill,” and generative AI imagery in final work is not credited; readers score only the student-authored parts.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: 'The written-evidence gate',
  },
  {
    kicker: '7.4', title: 'The written fields', sub: 'five fields per work, and their limits',
    body: `
      <p class="lede">For each of the ${n} works you fill in five short fields. Each has a limit in characters, “including spaces.”</p>
      ${tbl(['field', 'Selected Works', 'Sustained Investigation'], [['Idea(s) visually evident', `${lim('ideas')}`, '—'], ['Materials used', `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ['Processes used', `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ['Digital tools', `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ['Image citation', `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>Two differences from the Sustained Investigation: Selected Works asks for the <b>idea(s) visually evident</b> in each work, and its processes field is shorter (${lim('processes')} characters, not ${M.limit('processes', 'SI')}). The Sustained Investigation also asks for each work’s size and two ${M.SI.prompt}-character prompts (Chapter 6).</p>
      <p>The CED says what the readers reward:</p>
      ${q('The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.', 'CED, Selected Works Section')}
      <p>In the figure each bar is as long as its field allows. Spelling does not count, but relevance does: a field must answer its own prompt, about the work beside it.</p>`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: 'Five fields and their limits',
  },
  {
    kicker: '7.4', title: 'Writing strong evidence', sub: 'specific, less visible, and seen in the work',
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
    fig: 'A weak entry, then a strong one',
  },
  {
    kicker: '7.4', title: 'Sources, citation and AI', sub: 'artistic integrity: cite and transform',
    body: `
      <p class="lede">All submitted work must be the student’s original creation. Anything you used that already existed must be credited, and changed by you.</p>
      <p>When you submit, you affirm: “I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” A work that uses “preexisting photographs, images, or works of any kind” must both:</p>
      <ul>
        <li>“Give full credit to any preexisting work” (the <b>image citation</b> field, up to ${lim('citation')} characters);</li>
        <li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>
      <p>In the figure, a cited source photograph (blue) is cut into strips, shifted, spread and drawn into (red): the transformation is visible in the work itself, not just claimed in writing.</p>
      <p><b>AI</b>, per the 2026 scoring guidelines:</p>
      ${tbl(['allowed', 'not allowed'], [['Generative AI in the early stages: research, ideation, practice, experimentation, revision', 'Generative AI to create final submitted artwork'], ['Non-generative AI to edit your own images, at any stage', 'Generative features inside editing software, in final work: “Any AI feature that generates or inserts new content … is treated as generative.”']])}
      <p>Preexisting imagery includes “imagery generated by tools or systems”: it too must be cited and observably transformed. Failing to credit sources or using generative AI for final work can get the score canceled. And the same artwork may not be submitted in more than one AP Art and Design portfolio.</p>`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: 'A cited source, transformed',
  },
  {
    kicker: '7.5', title: 'Critique', sub: 'describe, analyze, interpret, evaluate',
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
    fig: 'Four ways of looking',
  },
  {
    kicker: '7.5', title: 'Context and presenting', sub: 'when, where, how, why, by whom; showing work to viewers',
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q('Context is information about when, where, how, why, and by who a work was made and viewed. Context affects how a work is interpreted by its maker and by viewers.', 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: 'Made, and viewed',
  },
  {
    kicker: '7.6', title: 'Photographing 2-D work', sub: 'even light, square to the lens, cropped to the edges',
    body: `
      <p class="lede">Readers see only your images. A good work in a dark, tilted, cluttered photo is scored on what the photo shows.</p>
      ${q('When digitally photographing works of art and design and process documentation for the portfolio, it is important to check lighting, focus, and overall clarity of each image to ensure legibility.', 'CED')}
      <p>The CED lists what does not help: images that are ${M.BAD_IMAGES.slice(0, -1).join(', ')}, or have ${M.BAD_IMAGES.at(-1)}. The figure works through the usual fixes with a hypothetical ${M.PHOTO.W} × ${M.PHOTO.H} inch work:</p>
      <ul>
        <li><b>Even light.</b> One lamp at ${M.PHOTO.ANG}° from the left, ${M.PHOTO.L} inches from the center, leaves the far edge with ${pc(M.ONE_LAMP)} of the light the near edge gets (the inverse-square law, times the angle). A matching lamp on the right brings every point to within about ${pc(M.TWO_LAMP - 1)} of the center. Diffuse daylight from a window, out of direct sun, also works.</li>
        <li><b>Square to the lens.</b> Tilt the work ${M.PHOTO.tilt}° to a camera ${M.PHOTO.cam} inches away and its far edge comes out ${pc(1 - M.KEY)} narrower than the near edge: a keystone. Put the camera on the work’s center line, with the lens parallel to the surface.</li>
        <li><b>Cropped to the edges.</b> Fill the frame, then crop out the wall, the easel and your hand: no distracting background.</li>
        <li><b>Colour-accurate and in focus.</b> Match the photo to the work as it looks in person (white balance, no filters), and keep it sharp. You affirm that your images “accurately represent my actual work.”</li>
      </ul>
      <p>The CED’s file advice: edit in a high-resolution file, then save a copy that meets the AP Digital Portfolio’s specifications (posted at apstudents.org/digitalportfolio), and store images “in more than one location.”</p>`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: 'Light, angle, crop',
  },
  {
    kicker: '7.7', title: 'How the portfolio becomes a score', sub: 'two sections, weighted; readers; the 2025 scores',
    body: `
      <p class="lede">Each section gets its own score; the two are weighted and combined into one AP score from 1 to 5.</p>
      ${tbl(['part', 'weight in its section', 'share of the AP score'], [...M.SI_ROWS.map(r => [`Sustained Investigation, row ${r.key}: ${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ['Selected Works (one holistic score, 1–5)', '—', `${M.SW.weight}%`]])}
      <p>So Selected Works carries more weight than any single Sustained Investigation row: ${M.SW.weight}% against ${M.ofTotal(SIR('B').w)}% for row B or C.</p>
      <p><b>The readers.</b> Portfolios are scored by college faculty and expert AP teachers. For both sections, “multiple readers independently score student work” (each section is read by at least ${M.READERS} readers), and if their scores diverge, “an experienced reading leader adjudicates and assigns a final score.” The scores “are weighted and converted into a composite AP score on a 1–5 scale.” AP scores are criterion-referenced, not curved.</p>
      <p><b>The 2025 scores</b>, AP 2-D Art and Design (${M.N2025.toLocaleString('en-US')} students):</p>
      ${tbl(['AP score', ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}% scored 3 or higher. The most common score was 3.</p>`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: 'Weights and the 2025 scores',
  },
  {
    kicker: '7.8', title: 'Choosing the five', sub: 'strongest synthesis, strongest skill, idea visible',
    body: `
      <p class="lede">You probably have more finished works than slots. Choose the ${n} that best show what the rubric rewards, because the set is scored together.</p>
      <ul>
        <li><b>Synthesis first.</b> Level 5 asks for relationships that are “evident and demonstrate synthesis.” A beautiful work whose materials and idea have nothing to do with each other is evidence for a lower level.</li>
        <li><b>Skill.</b> Prefer works with good to advanced 2-D skills: clear control of the elements and principles.</li>
        <li><b>The idea, visible.</b> The CED wants “visual evidence of the written idea in all five works.” If you cannot point to where the idea shows, choose another work or rewrite.</li>
        <li><b>Consistency.</b> The score follows the preponderance, more than half, of the evidence. With four strong works and one weak one, most of the evidence is strong; with three and two, the majority hangs on a single work. Replace the weakest rather than adding a work for variety.</li>
        <li><b>Related or not</b> is your call; both are allowed. A related set can show a range; an unrelated set must stand work by work.</li>
        <li><b>Then the writing</b>: every field, all ${n} works, identifying materials, processes and ideas. Without it the set is capped at 2.</li>
      </ul>
      <p>The figure sorts ${M.POOL.length} hypothetical candidates, each labeled with its skill and synthesis levels; the ${n} with the strongest of both, and their ideas visible, rise to the wall. Selected Works can include works from your Sustained Investigation. Leave time to photograph and write before ${M.DEADLINE}.</p>`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: 'Ten candidates, five chosen',
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `The ${n} Selected Works: each one a finished work, scored with the others as one set.`, facts: s => [['now', `work ${M.cycle(s, 'wall', n).k + 1} of ${n}`], ['section weight', `${M.SW.weight}%`]] },
  motif: { text: 'A shared motif: the red circle relates three works. The other two are unrelated, making the set a combination, which the CED allows.', facts: () => [['allowed', 'related, unrelated, or both']] },
  cards: { text: 'The written evidence beside each work: ideas visually evident, materials, processes, digital tools, image citation.', facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `Materials: ${M.MPI[0].def}.`, facts: () => [['written field', `${lim('materials')} characters`]] },
  proc: { text: `Processes: ${M.MPI[1].def}.`, facts: () => [['written field', `${lim('processes')} characters`]] },
  idea: { text: `Ideas: ${M.MPI[2].def}.`, facts: () => [['written field', `${lim('ideas')} characters`]] },
  links: { text: 'Visible connections between the components: the work is related, but each part could still be lifted out.', facts: () => [['rubric level', '3 to 4: evident']] },
  whole: { text: 'Synthesis: “coalescence/integration of materials, processes, and ideas.” The combined effect is greater than the parts.', facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ['rubric level', '5']] },
  rubric: { text: 'The rubric: rows A (written evidence), B (2-D skills), C (materials, processes, ideas); columns the five score points. Red: where the evidence sits.', facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: 'Decision rule A: writing that does not identify materials, processes and ideas leaves only score points 1 and 2; completely unrelated writing caps the score at 2.', facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: 'The score: where the visual evidence sits, unless the written-evidence rule caps it.', facts: s => [['visual evidence', `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: 'Each field’s limit, in characters, spaces included.', facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `Entries for one hypothetical work, ${M.WORK}: the weak set, then the strong set.`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: 'A preexisting photograph. Using it is allowed, if it is cited and observably transformed.', facts: () => [['must', 'give full credit']] },
  transform: { text: 'The student’s work: the source cut into strips, shifted, spread and drawn into. The change is visible in the work.', facts: () => [['must', 'extend beyond mere duplication']] },
  cite: { text: 'The image citation: where the source came from, in the work’s own field.', facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: 'A hypothetical student work: a red circle, three gray bars, a blue square on a light board.', facts: () => [['components', '3 shapes']] },
  describe: { text: 'Describe: point out and list what is there, without judging it yet.', facts: () => [['found', 'red circle, gray bars, blue square']] },
  analyze: { text: 'Analyze: how the components interact. Contrast (red against gray) and balance (square against circle).', facts: () => [['principles', 'contrast, balance, repetition']] },
  viewers: { text: 'Interpret: viewers read the work through their own experiences. The maker is a viewer too.', facts: () => [['readings', '3, all different']] },
  criteria: { text: 'Evaluate: compare the work with criteria, using visual evidence. For the portfolio, the rubric’s.', facts: () => [['criteria', 'synthesis, 2-D skills, idea evident']] },
  context: { text: 'Context: when, where, how, why and by whom a work was made and viewed.', facts: () => M.CONTEXT.map(c => [c, 'made · viewed']) },
  workP: { text: `A hypothetical ${M.PHOTO.W} × ${M.PHOTO.H} inch work on the wall. Its greys show how much light each part gets.`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [['lamps on', p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `Two matched lamps at ${M.PHOTO.ANG}°, one each side, ${M.PHOTO.L} inches from the center.`, facts: () => [['one lamp: far edge', `${pc(M.ONE_LAMP)} of the near edge`], ['two lamps: edge', `${pc(M.TWO_LAMP)} of the center`]] },
  camera: { text: `The camera on the work’s center line, ${M.PHOTO.cam} inches away, lens parallel to the surface.`, facts: () => [[`tilted ${M.PHOTO.tilt}°`, `far edge ${pc(M.KEY)} as wide`]] },
  photo: { text: 'What the camera records. Cropped to the work’s edges at the end, with no wall around it.', facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `The AP score’s weights: Selected Works ${M.SW.weight}%; the Sustained Investigation’s four rows ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}.`, facts: () => [['Selected Works', `${M.SW.weight}%`], ['Sustained Investigation', `${M.SI.weight}%`]] },
  readers: { text: `Readers: each section is read by at least ${M.READERS}, independently; a reading leader adjudicates when scores diverge.`, facts: () => [['readers per section', `at least ${M.READERS}`]] },
  dist: { text: `AP 2-D Art and Design, 2025: ${M.N2025.toLocaleString('en-US')} students. Red: scores of 3 and up.`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: 'The candidates left on the table: weaker skill or synthesis, or an idea that does not show in the work.', facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `The chosen ${n}: the strongest skill and synthesis together, each with its idea visible.`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `skill ${M.POOL[i].skill} · synthesis ${M.POOL[i].mpi}`]) },
};
