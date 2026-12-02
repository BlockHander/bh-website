// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = 'Translation written for Atlas.';
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Ovid, <i>Metamorphoses</i> 8.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Latin poetry and the course project', sub: 'sight poetry, Ovid’s Daedalus and the project essays',
    body: `
      <p class="lede">The last unit has two parts: more Latin poetry, chosen by your teacher and read at sight, and the course project, four new passages you study closely and write about on the exam.</p>
      <p>Half of the multiple-choice section is <b>sight reading</b>: 26 of the 52 questions are on passages you have not seen, by Pliny, Vergil and other authors, some written for the exam. The poetry among them is most often dactylic hexameter. So this chapter reads poetry the way the exam asks you to: line by line, without a commentary, starting from the endings and the meter.</p>
      <p>Its poem is one of the Teacher’s Choice readings the CED suggests: Ovid’s story of <b>Daedalus and Icarus</b> (<i>Metamorphoses</i> 8.183–235). Ovid (43 BCE–17 CE) was a generation younger than Vergil; his <i>Metamorphoses</i>, finished about 8 CE, is an epic of transformations in the same meter as the <i>Aeneid</i>, but quicker, wittier and more interested in feeling than in empire. The figure follows the flight: north from Crete, with Delos and Paros behind, Samos on the left and Lebinthos and Calymne on the right, until Icarus climbs too high and falls into the sea that bears his name.</p>
      <p>Then the <b>course project</b> (CED Unit 6): ${P.passages} nonsyllabus passages, ${P.prose} prose and ${P.poetry} poetry, released each summer; two in-class checkpoints; and Free-Response Questions 4 and 5 on the exam. Together they are ${M.PROJECT_PTS} points and ${M.PROJECT_WEIGHT}% of your AP score.</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: 'The flight from Crete',
  },
  {
    kicker: '6.1', title: 'Reading poetry at sight', sub: 'verb first, then endings, then the meter',
    body: `
      <p class="lede">At sight, read a line of verse in passes: find the verbs, then match every ending, then let the meter settle what the endings leave open.</p>
      ${poem(188, 189, 'He spoke, and sends his mind into unknown arts, and makes nature new. For he lays feathers in order …')}
      <ol>
        <li><b>Verbs</b> (red): ${la('dixit')}, ${la('dimittit')}. Their endings give the subject: he, Daedalus.</li>
        <li><b>Endings</b>: ${la('animum')} is accusative, the object of ${la('dimittit')}; ${la('ignotas')} and ${la('artes')} (blue) are both accusative plural feminine, so they go together, “unknown arts,” and ${la('in')} with the accusative means “into.” The pair frames the second half of the line, a favorite pattern of both Ovid and Vergil.</li>
        <li><b>Meter</b>: when an ending could be two things, scan. A final -a is short in the nominative and long in the ablative singular; the meter tells you which.</li>
      </ol>
      <p>Other habits that pay off: a <b>participle</b> belongs to a noun and often hides a whole clause (${la('motaque pependit in aura')}, “he hung in the air that he had moved”); <b>-que</b> joins the word it is on to what came before; an <b>ablative</b> without a preposition is usually means, manner or an ablative absolute; poetry drops ${la('esse')} and uses short forms (${la('maduere')} = ${la('maduerunt')}).</p>
      <p><i>On the exam:</i> sight questions ask for the meaning of a word in context, the case and use of a noun, what a pronoun refers to, and the best translation of a phrase. Read the whole passage once before you answer anything.</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: 'A line of Ovid, read at sight',
  },
  {
    kicker: '6.1', title: 'Daedalus builds the wings', sub: 'Metamorphoses 8.183–195',
    body: `
      <p class="lede">Shut in on Crete by King Minos, the inventor Daedalus decides that if land and sea are closed, the sky is open.</p>
      ${poem(183, 187, 'Daedalus meanwhile, hating Crete and his long exile, and touched by love of his native place, was shut in by the sea. “Though he blocks the lands and the waves,” he said, “the sky at least lies open; we will go that way: Minos may possess everything, he does not possess the air.”')}
      <p>Notice the repetition with a twist: ${la('possideat … non possidet')}, “let him possess … he does not possess,” and the word ${la('aera')}, air, saved for the end. Then the work:</p>
      ${poem(189, 195, '… For he lays feathers in order, begun from the smallest, a long one following a shorter, so that you would think they had grown on a slope: so once a shepherd’s pipe rises little by little from reeds of unequal length; then he binds the middles with thread and the bottoms with wax, and, so arranged, bends them in a small curve, to imitate real birds. The boy Icarus stood beside him …')}
      <p>The figure builds the wing as Ovid does: feathers (red) laid from the smallest up, each longer than the last (${la('longam breviore sequenti')}, an ablative absolute: “a long one, a shorter one following”), the thread at the middles and the wax at the base (blue), then the gentle curve. The <b>simile</b> of the shepherd’s pipe (${la('fistula')}) gives the shape: reeds of rising length.</p>
      <p>Ovid’s <b>word order</b> repays care: ${la('lino medias et ceris alligat imas')} sets two pairs in parallel (thread–middles, wax–bottoms), with the verb between. And note the title the poem gives Daedalus: he makes nature new (${la('naturamque novat')}). The question of the story is whether he should.</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: 'Feathers laid smallest first',
  },
  {
    kicker: '6.1', title: 'Scanning Ovid', sub: 'the same hexameter, a lighter touch',
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, 'Minos may possess everything, he does not possess the air.')}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la('-ramque no-')}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: 'Lines 8.187–189 scanned',
  },
  {
    kicker: '6.2', title: 'The middle way', sub: 'Metamorphoses 8.200–216',
    body: `
      <p class="lede">The wings are finished. Daedalus tests them, then gives his son the warning the whole story turns on.</p>
      ${poem(203, 208, 'He instructs his son too: “Icarus,” he says, “I warn you to run on the middle path, so that, if you go too low, the water does not weigh down your feathers, or, if too high, the fire scorch them: fly between the two. And I do not order you to look at Bootes or Helice or the drawn sword of Orion: take the road with me as your guide!”')}
      <p>The grammar of a warning: ${la('moneo, ne … unda gravet … ignis adurat')}, a <b>negative purpose</b> (or fear) clause with the subjunctive; two conditions, ${la('si demissior ibis … si celsior')}, with comparatives (“too low,” “too high”). The imperatives come last and short: ${la('inter utrumque vola')}; ${la('me duce carpe viam')}, with an ablative absolute, ${la('me duce')}, “with me as leader.”</p>
      <p>In the figure, Daedalus (blue) keeps to the pale middle band; Icarus (red) follows, rises toward the sun, and falls. Ovid prepares the fall with feeling: as he fits the wings, the old man’s cheeks are wet and his hands tremble (${la('genae maduere seniles, et patriae tremuere manus')}), and he kisses his son ${la('non iterum repetenda')}, “kisses not to be repeated.” Then a <b>simile</b>: he flies ahead like a bird that has led its young from the high nest into the air.</p>
      <p>A fisherman, a shepherd and a ploughman look up and take them for gods (8.217–220): Ovid shows the wonder from the ground before the disaster.</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: 'Between the sea and the sun',
  },
  {
    kicker: '6.2', title: 'The fall of Icarus', sub: 'Metamorphoses 8.220–235',
    body: `
      <p class="lede">Past the islands, the boy begins to enjoy his bold flight, leaves his guide and climbs. The sun softens the wax.</p>
      ${poem(223, 230, 'when the boy began to delight in his bold flight and deserted his leader and, drawn by desire for the sky, drove his course higher. The nearness of the scorching sun softens the fragrant wax, the bonds of the feathers; the wax had melted: he shakes his bare arms, and, lacking oars, he catches no air, and his mouth, shouting his father’s name, is taken by the dark blue water, which took its name from him.')}
      ${poem(231, 235, 'But the unhappy father, no longer a father, said “Icarus,” he said, “Icarus, where are you? In what region should I look for you?” “Icarus” he kept saying: he saw the feathers on the waves and cursed his own arts, and laid the body in a tomb, and the land was named from the one buried there.')}
      <p>Look for what makes the ending moving: the <b>repetition</b> of ${la('Icare')} three times, each with a different verb (${la('dixit, dixit, dicebat')}); the paradox ${la('pater infelix, nec iam pater')}, “a father no longer a father”; the <b>metaphor</b> ${la('remigio … carens')}, “lacking oarage,” his arms now oars without blades; and the <b>aetiology</b>, explaining a name, in both endings: the Icarian Sea (${la('quae nomen traxit ab illo')}) and the land, Icaria, named for the boy buried there.</p>
      <p>And the irony: the inventor who “made nature new” curses his own arts (${la('devovitque suas artes')}). For an essay, this is a strong claim: Ovid presents human invention as wonderful and dangerous at once.</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: 'Into the Icarian Sea',
  },
  {
    kicker: 'Project', title: 'The course project', sub: 'four passages, two checkpoints',
    body: `
      <p class="lede">The course project is new with the 2025 CED. Every summer the AP Latin program releases ${P.passages} authentic Latin passages that students study during the year.</p>
      <ul>
        <li><b>The passages:</b> ${P.prose} prose and ${P.poetry} poetry, ${P.words[0]}–${P.words[1]} words each, from a variety of authors, topics and periods. Each comes with a title, an attribution, a short introduction, the Latin text, a glossary of words not on the required vocabulary list, and a brief commentary. They are released to teachers through the AP Digital Portfolio.</li>
        <li><b>Checkpoint 1</b> (${P.cp1} points): a written draft summary of one passage.</li>
        <li><b>Checkpoint 2</b> (${P.cp2} points): a product or presentation interpreting one passage, supported with evidence from the text.</li>
        <li>Your teacher scores both checkpoints with the CED’s rubrics; together they count ${M.WEIGHT.checkpoints}% of your AP score.</li>
      </ul>
      <p>On the exam, Free-Response Questions 4 and 5 each print one of the passages, one prose and one poetry, as it was given in class but without its title, attribution, introduction, glossary or commentary. You won’t know which two ahead of time, so prepare all four.</p>
      <p>How to prepare a passage: translate it literally and check every form; write a summary in 4–5 sentences that covers its beginning, middle and end; list its main ideas, its points of view, and its stylistic devices with the Latin for each; and learn the context the introduction gives. You may read the larger work it comes from, in Latin or English, but you are not required to, and the exam does not reward it.</p>
      <p>Atlas can’t print the year’s passages (they are released to classrooms), so its practice FRQs use public-domain passages of the same length and kind.</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: 'Two prose, two poetry',
  },
  {
    kicker: 'Project', title: 'Writing FRQs 4 and 5', sub: 'the summary and the short essay',
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}: ${n} point</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}: ${n} points</li>` : `<li>${t}: ${n} point</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la('naturamque novat')} (189) … ${la('devovitque suas artes')} (234) … The repetition of ${la('Icare')} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: 'Eleven points',
  },
];

export const PLATES = {
  flight: { text: 'The flight from Crete, north between the islands; Icarus falls near the island later called Icaria (8.220-235).', facts: () => [['from', 'Crete'], ['falls', 'the Icarian Sea']] },
  isles: { text: 'The islands Ovid names: Delos and Paros left behind, Samos on the left, Lebinthos and Calymne on the right.', facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: 'Metamorphoses 8.188 as word tiles: verbs in red, the agreeing pair in blue.', facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: 'ignotas … artes: accusative plural feminine, the object of in.', facts: () => [] },
  feathers: { text: 'The feathers, laid in order from the smallest, each longer than the one before (8.189-190).', facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: 'Thread binds the feathers at the middle (8.193).', facts: () => [] },
  wax: { text: 'Wax binds them at the base (8.193); the sun will melt it (8.226-227).', facts: () => [] },
  panpipe: { text: 'The simile: a shepherd’s pipe of reeds of unequal length (8.191-192).', facts: () => [] },
  ovidMeter: { text: 'Lines 8.187-189 scanned: each block a syllable, a long one twice as wide as a short.', facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: 'The reader’s beat, one syllable at a time.', facts: () => [] },
  sea: { text: 'Too low, and the spray will weigh down the feathers (8.205).', facts: () => [] },
  sun: { text: 'Too high, and the sun will scorch them (8.205).', facts: () => [] },
  middle: { text: 'The middle way: “medio … limite curras … inter utrumque vola” (8.203-206).', facts: () => [] },
  daedalus: { text: 'Daedalus flies ahead, like a bird leading its young from the nest (8.213-215).', facts: () => [] },
  icarus: { text: 'Icarus leaves his guide, climbs, and falls when the wax melts (8.223-230).', facts: () => [] },
  passages: { text: 'The four project passages: two prose and two poetry, 100-150 words each, released each summer.', facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: 'The two in-class checkpoints, scored by the teacher.', facts: () => [['Checkpoint 1', `${P.cp1} points`], ['Checkpoint 2', `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: 'Part A: the summary, 4 points (the CED’s rows).', facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: 'Part B: the short essay, 7 points (the CED’s rows).', facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
