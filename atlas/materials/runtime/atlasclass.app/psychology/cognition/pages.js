// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; data marked hypothetical or illustrative are invented to show a
// pattern, and the published results (Miller, Ebbinghaus, Loftus and Palmer) are the published figures.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MS = M.MILLER, G = M.GLASS, I = M.IQ;
const ebbTable = tbl(['time since learning', ...M.EBB_T.slice(0, 4)], [['savings', ...M.EBB.slice(0, 4).map(r => `${r[1]}%`)]]) +
  tbl(['time since learning', ...M.EBB_T.slice(4)], [['savings', ...M.EBB.slice(4).map(r => `${r[1]}%`)]]);
const ctxTable = tbl(['learned', 'tested on land', 'tested underwater'], [['on land', M.CTX[0].words, M.CTX[1].words], ['underwater', M.CTX[2].words, M.CTX[3].words]]);
const glassTable = tbl(['question a week earlier', 'said yes to broken glass'], G.map(g => [g.verb === 'no speed question' ? 'no question about speed' : `‘…when they ${g.verb} each other?’`, `${g.yes} of ${g.n} (${pc(g.yes / g.n)})`]));

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Cognition', sub: 'perception, thinking, memory and intelligence',
    body: `
      <p class="lede">Cognition is everything the mind does with information: taking it in and making sense of it, thinking and deciding with it, storing it and getting it back, and the abilities intelligence tests try to measure.</p>
      <p>The figure follows information through memory as the <b>multi-store model</b> pictures it. In each loop ${M.STORE.n} stimuli arrive (an illustration, not data). Most fade from <b>sensory memory</b> within moments because no one paid attention to them. The ${M.STORE_ATT} that are attended (red) enter <b>short-term memory</b> and are kept alive by rehearsal; ${M.STORE_LTM} of them are <b>encoded</b> into <b>long-term memory</b>, from which <b>retrieval</b> can bring them back.</p>
      <p>This chapter covers, in order:</p>
      <ul>
        <li><b>Perception</b> (2.1): how the brain organizes sensation, what attention lets in, and how we see depth.</li>
        <li><b>Thinking</b> (2.2): concepts and prototypes, problem solving, and the shortcuts and biases in judgment.</li>
        <li><b>Memory</b> (2.3–2.7): its systems, then encoding, storing, retrieving and forgetting, and how memories are rebuilt each time they are recalled.</li>
        <li><b>Intelligence</b> (2.8): theories of what it is, how tests are built and scored, and what makes a test reliable, valid and fair.</li>
      </ul>
      <p>The AP exam gives this unit 15–25% of its weight. Most questions describe a situation (a student studying, a witness, a test) and ask which concept it shows, or ask you to read a study’s design and data.</p>`,
    cam: { target: [ST.stores + 0.6, 2.4, 0], az: -8, el: 14, dist: 72 }, lit: 'items', look: {}, scene: 'stores',
    fig: 'Information through memory',
  },
  {
    kicker: '2.1', title: 'Perception', sub: 'bottom-up and top-down processing; Gestalt grouping',
    body: `
      <p class="lede"><b>Sensation</b> is the senses detecting energy; <b>perception</b> is the brain organizing and interpreting it. The same input can be perceived in different ways.</p>
      <ul>
        <li><b>Bottom-up processing</b> builds a perception from the raw features of the input: lines, edges, colors.</li>
        <li><b>Top-down processing</b> uses what you already know and expect to interpret it. It is why you can read a messy handwritten word, or hear words in a song you know.</li>
        <li><b>Schemas</b> are mental frameworks that organize knowledge and guide what you expect. A <b>perceptual set</b> is a readiness to perceive one thing and not another, set by schemas, context, expectations, emotions and culture: told an ambiguous sketch is a duck, you see a duck.</li>
      </ul>
      <p><b>Gestalt psychology</b> (Wertheimer, Köhler, Koffka) held that the whole is different from the sum of its parts: the mind groups features into wholes by rules of its own. The figure takes ${M.GRID * M.GRID} identical discs and changes one thing at a time:</p>
      <ul>
        <li><b>Figure and ground</b>: the discs stand out as figures against the board, their ground. In reversible pictures (a vase or two faces) the two trade places.</li>
        <li><b>Proximity</b>: things near each other are grouped. Slide the columns into pairs and you see three pairs.</li>
        <li><b>Similarity</b>: things alike in color, shape or size are grouped. Color alternate rows and you see rows.</li>
        <li><b>Closure</b>: gaps are filled in to see a complete, familiar form. Four arcs are seen as one circle.</li>
      </ul>
      <p>Nothing about the discs changes from one grouping to the next: the grouping is done by the perceiver.</p>`,
    cam: { target: [ST.gestalt, 3.4, 0], az: -6, el: 6, dist: 46 }, lit: 'discs', look: {}, scene: 'gestalt',
    fig: 'The mind groups what it sees',
  },
  {
    kicker: '2.1', title: 'Attention', sub: 'selective attention, the cocktail party effect, and what we fail to see',
    body: `
      <p class="lede">At any moment the senses take in far more than the mind can process. <b>Selective attention</b> focuses awareness on a small part of it, and the rest goes largely unnoticed.</p>
      <ul>
        <li><b>Cocktail party effect</b>: in a noisy room you follow one conversation, yet your own name spoken elsewhere still grabs your attention, so unattended input is monitored to some degree (Cherry, 1953, studied listening to one of two messages).</li>
        <li><b>Inattentional blindness</b>: failing to see a visible object when attention is directed elsewhere. In Simons and Chabris’s (1999) study, viewers counted the passes made by the players in white. A person in a gorilla suit walked through the game, stopped and beat its chest; about half of the viewers never noticed it.</li>
        <li><b>Change blindness</b>: failing to notice a change in the scene, such as a conversation partner replaced by a different person while a door was carried between them.</li>
      </ul>
      <p>In the figure, attention (the blue spotlight) follows the ball as it passes among the white team, ${M.PASSES} passes each loop. The gorilla (red) crosses the floor in plain view, outside the spotlight.</p>
      <p>The lesson for the exam: we perceive what we attend to, not everything in front of us. Eyewitnesses, drivers using phones, and anyone absorbed in a task are open to it.</p>`,
    cam: { target: [ST.attend, 1.8, 0], az: -10, el: 26, dist: 46 }, lit: 'spot', look: {}, scene: 'attend',
    fig: 'Counting passes, missing the gorilla',
  },
  {
    kicker: '2.1', title: 'Depth, constancy and motion', sub: 'binocular and monocular cues; perceptual constancy; apparent movement',
    body: `
      <p class="lede">The image on each retina is flat, yet we see a world in three dimensions. The brain recovers depth from cues; infants show depth perception by the time they crawl (Gibson and Walk’s visual cliff, 1960).</p>
      <p><b>Binocular cues</b> need both eyes:</p>
      <ul>
        <li><b>Retinal disparity</b>: the eyes are a few centimeters apart, so each gets a slightly different image. The nearer the object, the greater the difference between them.</li>
        <li><b>Convergence</b>: the eyes turn inward to look at a near object, and the brain reads how far they turn. In the figure the angle between the lines of sight grows from ${M.convergence(M.DEPTH[1]).toFixed(0)}° to ${M.convergence(M.DEPTH[0]).toFixed(0)}° as the object comes from ${M.DEPTH[1]} to ${M.DEPTH[0]} units away.</li>
      </ul>
      <p><b>Monocular cues</b> work with one eye, and are what painters use on a flat canvas (the picture in the figure):</p>
      <ul>
        <li><b>Relative size</b>: of two objects assumed to be the same size, the one with the smaller image looks farther away (the two posts).</li>
        <li><b>Linear perspective</b>: parallel lines, like rails, seem to converge with distance.</li>
        <li><b>Texture gradient</b>: a surface’s texture grows finer and more densely packed with distance (the ties).</li>
        <li><b>Interposition</b>: an object that partly blocks another is seen as closer.</li>
        <li><b>Relative clarity</b>: hazy, less sharp objects look farther away.</li>
      </ul>
      <p><b>Perceptual constancy</b> keeps objects stable while their images change: <b>size constancy</b> (a person walking away does not seem to shrink), <b>shape constancy</b> (a door opening still looks rectangular), and <b>lightness (color) constancy</b> (white paper looks white in shadow). <b>Apparent movement</b> is motion seen where there is none, as in a film’s rapid series of still frames.</p>`,
    cam: { target: [ST.depth - 1.2, 2.4, 0], az: -18, el: 30, dist: 50 }, lit: 'sight', look: {}, scene: 'depth',
    fig: 'Two eyes and a picture',
  },
  {
    kicker: '2.2', title: 'Concepts, prototypes and schemas', sub: 'how thinking organizes the world',
    body: `
      <p class="lede">Thinking runs on <b>concepts</b>: mental groupings of similar objects, events, ideas or people. ‘Bird’ lets you know a thing you have never met will lay eggs and have feathers.</p>
      <ul>
        <li>We often form concepts around a <b>prototype</b>, a mental image or best example of the category (Eleanor Rosch’s research). For most Americans a robin is a more typical bird than a penguin.</li>
        <li>The closer a new case is to the prototype, the faster and more easily we place it in the category. ‘Is a sparrow a bird?’ is answered faster than ‘Is a penguin a bird?’, and fuzzy cases (is a tomato a vegetable?) are slow and disputed.</li>
      </ul>
      <p>In the figure (an illustration, not measured distances) members of the concept sit at distances from the prototype by how typical they are. Each probe (blue) is judged by its likeness to the robin: the sparrow lands near and is judged fast, the penguin near the edge and slowly, and the bat outside.</p>
      <p><b>Schemas</b> are larger frameworks of concepts: what a restaurant visit or a classroom involves. Jean Piaget described two ways they change:</p>
      <ul>
        <li><b>Assimilation</b>: interpreting new experience in terms of an existing schema (a toddler calls every four-legged animal ‘doggy’).</li>
        <li><b>Accommodation</b>: changing a schema to fit new information (learning that cats are not dogs).</li>
      </ul>`,
    cam: { target: [ST.proto + 0.8, 0.6, 0], az: -8, el: 38, dist: 40 }, lit: 'proto', look: {}, scene: 'proto',
    fig: 'A concept around its prototype',
  },
  {
    kicker: '2.2', title: 'Solving problems', sub: 'algorithms and heuristics; mental set and functional fixedness; creativity',
    body: `
      <p class="lede">Two strategies for a problem: follow a procedure that is sure to work, or take a shortcut that usually does.</p>
      <ul>
        <li>An <b>algorithm</b> is a methodical, step-by-step procedure that guarantees a solution: trying every possible arrangement of the letters of an anagram. Sure, but often slow.</li>
        <li>A <b>heuristic</b> is a simple thinking strategy, a rule of thumb, that is quick but can fail: try the likeliest letter combinations first.</li>
      </ul>
      <p>In the figure the answer is in one of ${M.SEARCH.n} boxes. The algorithm opens them in order and finds it on check ${M.ALG_CHECKS}; the heuristic tries the places experience points to (blue) and finds it on check ${M.HEU_CHECKS}. Had the answer been somewhere unlikely, the heuristic would have been the slow one.</p>
      <p>Obstacles to solving problems:</p>
      <ul>
        <li><b>Mental set</b>: approaching a problem the way that worked before. In Luchins’s water-jar problems, people who had solved several with one long formula kept using it when a simpler one would do.</li>
        <li><b>Functional fixedness</b>: thinking of an object only in its usual function. In Duncker’s candle problem, people given a candle, matches and a box of tacks struggle to see the box as a shelf for the candle.</li>
      </ul>
      <p><b>Executive functions</b>, largely in the frontal lobes, are the cognitive skills that manage problem solving: planning, organizing, holding goals in mind, shifting strategies and inhibiting impulses. They also make <b>critical thinking</b> possible: weighing evidence and questioning assumptions before reaching a conclusion.</p>
      <p><b>Creativity</b> is the ability to produce ideas that are both novel and valuable. It draws on <b>divergent thinking</b>, expanding the number of possible solutions (how many uses for a brick?), as well as <b>convergent thinking</b>, narrowing the possibilities to the single best one (a multiple-choice item).</p>`,
    cam: { target: [ST.search, 1.4, 0], az: -4, el: 48, dist: 38 }, lit: 'lids', look: {}, scene: 'search',
    fig: 'Every place in order, or the likely ones',
  },
  {
    kicker: '2.2', title: 'Judgments and decisions', sub: 'heuristics, framing, priming and fallacies',
    body: `
      <p class="lede">Amos Tversky and Daniel Kahneman showed that quick judgments rely on heuristics that produce predictable errors.</p>
      <ul>
        <li><b>Representativeness heuristic</b>: judging the likelihood of something by how well it matches a prototype, ignoring base rates. Told a quiet man loves poetry, people guess ‘classics professor’ over ‘truck driver’, though truck drivers far outnumber classics professors.</li>
        <li><b>Availability heuristic</b>: judging how likely an event is by how easily examples come to mind. Vivid, recent, widely reported events (a plane crash, a shark attack) seem more common than they are.</li>
        <li><b>Framing</b>: the way an issue is posed changes decisions and judgments. Ground beef labeled ‘75% lean’ is preferred to the same meat labeled ‘25% fat’; a surgery with a ‘90% survival rate’ is chosen more often than one with a ‘10% death rate’.</li>
        <li><b>Priming</b>: activating associations, often without awareness, that shape what you perceive, recall and decide next.</li>
        <li><b>Sunk-cost fallacy</b>: continuing to invest in something because of what has already been spent on it (sitting through a bad movie because the ticket is paid for).</li>
        <li><b>Gambler’s fallacy</b>: believing chance events are affected by previous ones, so after a run of one outcome the other is ‘due’.</li>
      </ul>
      <p>The figure flips a fair coin. Before any flip, five heads in a row has probability ½<sup>5</sup> = ${pc(M.RUN5, 1)}. But once four have landed, the fifth is still ${pc(M.P_HEADS)} heads: the coin has no memory. The bars for the next flip never move, whatever the run.</p>
      <p>Related errors you may meet: <b>confirmation bias</b> (seeking evidence that supports what you already believe) and <b>overconfidence</b> (being more confident than correct).</p>`,
    cam: { target: [ST.coins - 1.2, 2.2, 0], az: -6, el: 18, dist: 52 }, lit: 'chance', look: {}, scene: 'coins',
    fig: 'The coin has no memory',
  },
  {
    kicker: '2.3', title: 'Introduction to memory', sub: 'encoding, storage and retrieval; the multi-store model',
    body: `
      <p class="lede"><b>Memory</b> is learning that persists over time. It takes three processes: <b>encoding</b> (getting information in), <b>storage</b> (keeping it) and <b>retrieval</b> (getting it back out).</p>
      <p>The <b>multi-store model</b> (Atkinson and Shiffrin, 1968) describes memory as three stages:</p>
      ${tbl(['store', 'holds', 'how long'], [['sensory memory', 'a large, brief record of all sensory input', `iconic (sight): ${M.SENSE.iconic}; echoic (sound): ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} seconds`], ['short-term memory', `about ${MS.span} ± ${MS.pm} items`, `under about ${M.STM_S} seconds without rehearsal`], ['long-term memory', 'essentially unlimited', 'up to a lifetime']])}
      <ul>
        <li><b>Attention</b> moves information from sensory memory into short-term memory; the rest is lost.</li>
        <li><b>Maintenance rehearsal</b>, repeating information, keeps it in short-term memory (the loop above the box in the figure).</li>
        <li><b>Encoding</b> moves it into long-term memory; <b>retrieval</b> brings it back into short-term memory, where you are aware of it.</li>
      </ul>
      <p>Later researchers refined the model: short-term memory is an active <b>working memory</b> (next page), and some information reaches long-term memory automatically, without rehearsal. The <b>levels of processing</b> model (Craik and Lockhart, 1972) explains retention by how deeply information is processed rather than by which store it is in (page 2.4).</p>`,
    cam: { target: [ST.stores - 1.2, 2.6, 0], az: 8, el: 10, dist: 60 }, lit: 'stm', look: {}, scene: 'stores',
    fig: 'Three stores',
  },
  {
    kicker: '2.3', title: 'Working memory and long-term memory', sub: 'the working memory model; explicit and implicit memory; memory in the brain',
    body: `
      <p class="lede">Alan Baddeley and Graham Hitch (1974) recast short-term memory as <b>working memory</b>: a workspace that holds and manipulates information while you use it.</p>
      <ul>
        <li>The <b>central executive</b> directs attention and coordinates the other parts (red in the figure, sending attention to one helper at a time).</li>
        <li>The <b>phonological loop</b> holds sounds and words by rehearsing them, like repeating a phone number.</li>
        <li>The <b>visuospatial sketchpad</b> holds images and spatial layout, like picturing the route home.</li>
        <li>The <b>episodic buffer</b> (added by Baddeley in 2000) links the parts with long-term memory into one episode.</li>
      </ul>
      <p>Because the loop and the sketchpad are separate, a verbal task and a visual task interfere with each other less than two verbal tasks do.</p>
      <p><b>Long-term memory</b> comes in two broad kinds:</p>
      ${tbl(['kind', 'what it is', 'example'], [['explicit (declarative)', 'facts and experiences you consciously know and can declare', ''], ['· episodic', 'personal experiences, tied to a time and place', 'your first day of high school'], ['· semantic', 'general facts and knowledge', 'Paris is the capital of France'], ['implicit (nondeclarative)', 'retained without conscious recollection', ''], ['· procedural', 'skills and habits', 'riding a bike, typing']])}
      <p><b>Prospective memory</b> is remembering to do something in the future (take medicine at 8 p.m.).</p>
      <p><b>In the brain.</b> The <b>hippocampus</b> is key to forming new explicit memories, which are later consolidated for storage in the cortex; the <b>cerebellum</b> and basal ganglia support implicit memories such as conditioned reflexes and skills; the frontal lobes support working memory. At the level of synapses, <b>long-term potentiation</b> (LTP) is the lasting increase in a synapse’s strength after brief, rapid stimulation, and is believed to be a neural basis for learning and memory.</p>`,
    cam: { target: [ST.wm, 2.8, 0], az: -4, el: 10, dist: 44 }, lit: 'exec', look: {}, scene: 'wm',
    fig: 'A workspace with its helpers',
  },
  {
    kicker: '2.4', title: 'Encoding memories', sub: 'automatic and effortful processing; levels of processing; chunking and mnemonics',
    body: `
      <p class="lede">Some information is encoded without trying; much takes effort, and how you encode it decides how well you will remember it.</p>
      <ul>
        <li><b>Automatic processing</b>: unconscious encoding of incidental information, such as where you were this morning, how often you have seen a word, or the order of the day’s events.</li>
        <li><b>Effortful processing</b>: encoding that takes attention and conscious effort, like learning the terms on this page.</li>
      </ul>
      <p><b>Levels of processing</b> (Craik and Lockhart, 1972): <b>shallow processing</b> encodes the surface, a word’s letters (structural) or its sound (phonemic); <b>deep processing</b> encodes its meaning (semantic). Deeper processing gives better retention. Relating material to yourself, the <b>self-reference effect</b>, is especially deep.</p>
      <p>Ways to encode more:</p>
      <ul>
        <li><b>Chunking</b>: organizing items into familiar, manageable units. In the figure, ${M.LETTERS.length} letters are more than short-term memory holds one by one (${MS.span} ± ${MS.pm}, Miller, ${MS.year}); regrouped as ${M.CHUNKS.join(', ')}, they are ${M.CHUNKS.length} chunks, well within it.</li>
        <li><b>Mnemonic devices</b>: memory aids, often vivid imagery or organization. The <b>method of loci</b> places each item at a spot along a familiar route and ‘walks’ it to recall them; acronyms (ROY G BIV) and rhymes are others.</li>
        <li><b>Categories and hierarchies</b>: organizing material into broad concepts divided into narrower ones, as an outline does.</li>
      </ul>`,
    cam: { target: [ST.chunk, 1.4, -0.6], az: -4, el: 26, dist: 42 }, lit: 'chunks', look: {}, scene: 'chunk',
    fig: 'Twelve letters, four chunks',
  },
  {
    kicker: '2.4', title: 'Serial position and spacing', sub: 'primacy and recency; distributed practice',
    body: `
      <p class="lede">Learn a list and try to recall it at once: you remember the first and the last items best. This is the <b>serial position effect</b>.</p>
      <ul>
        <li><b>Primacy effect</b>: better recall of the first items. They were rehearsed more, so more of them reached long-term memory.</li>
        <li><b>Recency effect</b>: better recall of the last items, still in short-term memory when recall begins.</li>
      </ul>
      <p>The figure plots made-up data in the classic pattern: the percentage of people recalling each word of a ${M.SERIAL.now.length}-word list. Recalled at once (red), the curve is U-shaped: ${M.SERIAL.now[0]}% for the first word, ${Math.min(...M.SERIAL.now)}% in the middle, ${M.SERIAL.now.at(-1)}% for the last. After a delay filled with counting backward (blue), short-term memory has been cleared: the recency effect disappears and the primacy effect remains.</p>
      <p>That pattern is evidence for separate short- and long-term stores. In a ‘which effect?’ question, ask which end of the list is favored and when recall happened.</p>
      <p>The <b>spacing effect</b>: we retain information better when study is distributed over time (<b>distributed practice</b>) than when it is crammed into one session (<b>massed practice</b>), even for the same total time. Ebbinghaus noticed it in the 1880s. Spaced study with self-testing beats a night of rereading.</p>`,
    cam: { target: [ST.serial, 3.0, 0], az: -4, el: 6, dist: 42 }, lit: 'now', look: {}, scene: 'serial',
    fig: 'First and last remembered best',
  },
  {
    kicker: '2.5', title: 'Storing memories', sub: 'sensory, short-term and long-term memory; consolidation; amnesia',
    body: `
      <p class="lede">Each store has its own capacity and duration.</p>
      <ul>
        <li><b>Sensory memory</b> holds a nearly complete copy of what the senses register, very briefly. <b>Iconic memory</b> (vision) lasts ${M.SENSE.iconic}: in George Sperling’s (1960) experiments, people who glimpsed a grid of letters could report any one row cued just after it vanished, but not the whole grid. <b>Echoic memory</b> (hearing) lasts ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} seconds, so you can still ‘replay’ what someone just said.</li>
        <li><b>Short-term memory</b> holds about ${MS.span} ± ${MS.pm} items (George Miller, ${MS.year}); later work suggests about ${M.COWAN} chunks. Without rehearsal it fades within about ${M.STM_S} seconds.</li>
        <li><b>Long-term memory</b> has an essentially unlimited capacity and can last a lifetime.</li>
      </ul>
      <p>The figure shows the shape Peterson and Peterson (1959) found when they gave people three consonants and then had them count backward by threes so they could not rehearse (values illustrative): recall falls steeply within seconds, from ${Math.round(M.recallAt(0))}% at once to about ${Math.round(M.recallAt(M.DECAY.max))}% after ${M.DECAY.max} seconds.</p>
      <p><b>Maintenance rehearsal</b> (simple repetition) holds information in short-term memory; <b>elaborative rehearsal</b> (linking it to what you know) helps move it to long-term storage.</p>
      <p><b>Memory consolidation</b> is the neural storage of a long-term memory: over time, and especially during sleep, memories formed with the help of the hippocampus are stabilized in the cortex. <b>Autobiographical memory</b> is memory for the events of one’s own life, a mix of episodic and semantic memory. A rare few people with <b>highly superior autobiographical memory</b> (hyperthymesia) can recall the events of almost every day of their lives.</p>
      <p><b>When storage fails.</b> Injury, disease and development can all impair storage. <b>Amnesia</b> is memory loss, usually from brain injury or disease:</p>
      <ul>
        <li><b>Anterograde amnesia</b>: an inability to form new memories after the injury. Henry Molaison (‘H.M.’), after surgery in 1953 removed much of both medial temporal lobes including the hippocampus, could not form new explicit memories, yet he improved with practice at a mirror-drawing task: his implicit (procedural) memory was intact.</li>
        <li><b>Retrograde amnesia</b>: an inability to retrieve memories formed before the injury.</li>
        <li><b>Infantile amnesia</b>: adults recall little or nothing from before about age 3–4, when the brain areas for lasting explicit memory are still developing.</li>
        <li><b>Alzheimer’s disease</b> is a progressive brain disease that typically begins with trouble forming new memories and goes on to erode older ones.</li>
      </ul>`,
    cam: { target: [ST.decay, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'stmcurve', look: {}, scene: 'decay',
    fig: 'Short-term memory without rehearsal',
  },
  {
    kicker: '2.6', title: 'Retrieving memories', sub: 'recall, recognition and relearning; retrieval cues; context and state',
    body: `
      <p class="lede">A memory can be stored and still not come back when you need it. Three measures of retrieval show different amounts:</p>
      <ul>
        <li><b>Recall</b>: retrieving information without cues (a fill-in-the-blank question).</li>
        <li><b>Recognition</b>: identifying information you learned earlier among choices (a multiple-choice question). Easier than recall.</li>
        <li><b>Relearning</b>: learning something a second time faster than the first. Even what you cannot recall or recognize can leave <b>savings</b> (page 2.7).</li>
      </ul>
      <p><b>Retrieval cues</b> are the anchors of memories: the more cues tied to a memory at encoding, the better. <b>Priming</b> activates associations that make related memories easier to reach. The <b>encoding specificity principle</b> says cues present at encoding are the best cues for retrieval, which explains the next three:</p>
      <ul>
        <li><b>Context-dependent memory</b>: recall is better in the setting where you learned. Godden and Baddeley (1975) had divers learn words on land or underwater; they recalled more when tested where they had learned. The figure gives hypothetical counts in that pattern:</li>
      </ul>
      ${ctxTable}
      <ul>
        <li><b>State-dependent memory</b>: recall is better in the same internal state as at learning (sober, tired, caffeinated).</li>
        <li><b>Mood-congruent memory</b>: we tend to recall experiences that match our current mood, good or bad.</li>
      </ul>
      <p>The <b>testing effect</b> (retrieval practice): enhanced memory after retrieving information rather than simply rereading it. <b>Metacognition</b>, thinking about your own thinking, helps you judge what you actually know.</p>`,
    cam: { target: [ST.context, 3.2, 0], az: -6, el: 8, dist: 38 }, lit: 'same', look: {}, scene: 'context',
    fig: 'Recall is best where you learned',
  },
  {
    kicker: '2.7', title: 'Forgetting', sub: 'the forgetting curve; encoding failure, decay and retrieval failure',
    body: `
      <p class="lede">Hermann Ebbinghaus (1885) memorized lists of nonsense syllables (such as JIH and BAZ), then relearned them after delays. He measured what remained as <b>savings</b>: how much less time relearning took than the first learning.</p>
      ${ebbTable}
      <p>savings = (time to learn − time to relearn) ÷ time to learn</p>
      <p>The <b>forgetting curve</b>: forgetting is rapid at first, then levels off. In his figures, savings fell to ${M.EBB[0][1]}% within ${M.EBB_T[0]} and to ${M.EBB[3][1]}% within ${M.EBB_T[3]}, but were still ${M.EBB.at(-1)[1]}% after ${M.EBB_T.at(-1)}. The figure plots his points on a log scale of time.</p>
      <p>Why we forget:</p>
      <ul>
        <li><b>Encoding failure</b>: the information never entered long-term memory. Most people cannot draw the front of a coin they have handled thousands of times.</li>
        <li><b>Storage decay</b>: the physical memory trace fades over time.</li>
        <li><b>Retrieval failure</b>: the memory is stored but cannot be reached. The <b>tip-of-the-tongue</b> phenomenon is the classic example: you know the first letter of the word but cannot bring it up, and a cue may release it.</li>
      </ul>
      <p>Overlearning (practicing beyond the first perfect recitation) increases retention, and spaced relearning flattens the curve.</p>`,
    cam: { target: [ST.forget, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'ebb', look: {}, scene: 'forget',
    fig: 'The forgetting curve',
  },
  {
    kicker: '2.7', title: 'Interference and repression', sub: 'proactive and retroactive interference; motivated forgetting',
    body: `
      <p class="lede">Memories compete. Learning one thing can disrupt recall of another, in either direction in time.</p>
      <ul>
        <li><b>Proactive interference</b>: old learning disrupts recall of new information (pro = forward). Last year’s locker combination keeps coming to mind when you try to recall this year’s.</li>
        <li><b>Retroactive interference</b>: new learning disrupts recall of old information (retro = backward). After learning Spanish vocabulary, the French words you learned earlier are harder to recall.</li>
      </ul>
      <p>In the figure, list A was learned first and list B second. Tested on B, words from A push forward and some B words are lost (proactive); tested on A, B reaches back (retroactive). A memory trick: name the interference by the direction the disruption travels from the <i>interfering</i> learning.</p>
      <p>Sigmund Freud proposed <b>repression</b>, the pushing of anxiety-arousing memories out of awareness; many researchers doubt that it happens as he described, since traumatic events are usually remembered all too well.</p>`,
    cam: { target: [ST.interfere, 2.8, 0], az: -4, el: 10, dist: 42 }, lit: 'pull', look: {}, scene: 'interfere',
    fig: 'Old forward, new backward',
  },
  {
    kicker: '2.7', title: 'Memory as reconstruction', sub: 'the misinformation effect, source amnesia and false memories',
    body: `
      <p class="lede">Memory is not a recording. Each time we retrieve a memory we rebuild it, and what we learned since can be woven in: <b>reconsolidation</b> and <b>constructive memory</b>.</p>
      <p><b>The misinformation effect</b> (Elizabeth Loftus): misleading information after an event distorts the memory of it. Loftus and Palmer (1974) showed students films of car crashes. Asked how fast the cars were going when they ‘smashed into’ each other, they estimated about ${M.SPEED.smashed} mph on average; asked about cars that ‘contacted’ each other, about ${M.SPEED.contacted} mph. In a second experiment, a week after the questions, all were asked whether they had seen broken glass. There was none in the film:</p>
      ${glassTable}
      <p>One verb, a week earlier, more than doubled the false ‘yes’ answers: ${pc(G[0].yes / G[0].n)} against ${pc(G[1].yes / G[1].n)} and ${pc(G[2].yes / G[2].n)}.</p>
      <ul>
        <li><b>Source amnesia</b> (source misattribution): remembering something but forgetting where it came from, as when you recall a dream as a real event or something you read as something you saw.</li>
        <li><b>Imagination inflation</b>: repeatedly imagining an event makes it feel more like a memory. Suggestion can go further and plant a false memory: in Loftus and Pickrell’s (1995) ‘lost in the mall’ study, ${M.LOST_MALL.yes} of ${M.LOST_MALL.n} adults came to remember, fully or partly, a childhood event their families said never happened.</li>
      </ul>
      <p>For the exam: eyewitness testimony, leading questions in interviews, and ‘recovered’ memories of long-forgotten trauma are all open to these effects. Confidence in a memory is not proof that it is accurate.</p>`,
    cam: { target: [ST.loftus - 2.4, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'glass', look: {}, scene: 'loftus',
    fig: 'Broken glass that was never there',
  },
  {
    kicker: '2.8', title: 'Theories of intelligence', sub: 'g, multiple intelligences, the triarchic theory, fluid and crystallized',
    body: `
      <p class="lede"><b>Intelligence</b> is the ability to learn from experience, solve problems and use knowledge to adapt to new situations. Psychologists disagree about whether it is one ability or several.</p>
      <ul>
        <li><b>General intelligence (<i>g</i>)</b>. Charles Spearman (1904) noticed that people who score high on one kind of test tend to score high on others. Using <b>factor analysis</b>, a statistical method that finds clusters of related items, he argued for one general ability underlying all of them. In the figure each test score stands on the same red block, <i>g</i>, plus a blue one specific to that test (an illustration).</li>
        <li><b>Primary mental abilities</b>: L. L. Thurstone identified seven clusters of ability (such as word fluency, spatial ability and memory), but people strong in one tended to be strong in the others, which supported <i>g</i>.</li>
        <li><b>Multiple intelligences</b>: Howard Gardner proposed eight relatively independent intelligences: linguistic, logical-mathematical, musical, spatial, bodily-kinesthetic, intrapersonal, interpersonal and naturalist. Evidence he cites: people with <b>savant syndrome</b>, who have an exceptional skill in one area alongside limited abilities in others, and brain damage that destroys one ability and spares the rest.</li>
        <li><b>Triarchic theory</b>: Robert Sternberg’s three intelligences: <b>analytical</b> (academic problem solving), <b>creative</b> (adapting to new situations, generating ideas) and <b>practical</b> (everyday tasks with more than one solution).</li>
        <li><b>Fluid and crystallized intelligence</b> (Raymond Cattell): <b>fluid</b> intelligence is the ability to reason speedily and abstractly, which tends to decline in later adulthood; <b>crystallized</b> intelligence is accumulated knowledge and verbal skill, which tends to hold or increase with age.</li>
      </ul>
      <p><b>Emotional intelligence</b> (Salovey and Mayer) is the ability to perceive, understand, manage and use emotions.</p>`,
    cam: { target: [ST.g, 2.4, 0], az: -10, el: 14, dist: 40 }, lit: 'gpart', look: {}, scene: 'g',
    fig: 'One ability under every score',
  },
  {
    kicker: '2.8', title: 'Measuring intelligence', sub: 'mental age, IQ, standardization and the normal curve',
    body: `
      <p class="lede">Alfred Binet and Théodore Simon (1905) built the first practical test to find French schoolchildren who needed extra help. It estimated a child’s <b>mental age</b>: the level of performance typical of a given chronological age.</p>
      <p>Lewis Terman at Stanford revised it for Americans (the <b>Stanford-Binet</b>, 1916) and used the <b>intelligence quotient</b>:</p>
      <p>IQ = mental age ÷ chronological age × 100</p>
      <p>A ${M.RATIO_EX.ca}-year-old who performs like a typical ${M.RATIO_EX.ma}-year-old has an IQ of ${M.ratioIQ(M.RATIO_EX.ma, M.RATIO_EX.ca)}. The ratio works poorly for adults, so modern tests such as David Wechsler’s <b>WAIS</b> (adults) and <b>WISC</b> (children) compare a person with others of the same age. The WAIS gives an overall score and subscores (such as verbal comprehension, perceptual reasoning, working memory and processing speed). Today IQ scores are often used to identify students for educational services, such as special education or gifted programs.</p>
      <p><b>Standardization</b> gives a test to a large, representative <b>standardization sample</b> under the same conditions, to set <b>norms</b> that scores are compared with. Scores are set so they fall in a <b>normal curve</b> with a mean of ${I.mean} and a standard deviation of ${I.sd}:</p>
      ${tbl(['within', 'scores', 'share of people'], M.BANDS.map(b => [`${b.k} SD`, `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`, `${b.pct}%`]))}
      <p>So about ${((100 - M.BANDS[1].pct) / 2).toFixed(1)}% score above ${I.mean + 2 * I.sd} and as many below ${I.mean - 2 * I.sd}. An <b>intellectual disability</b> is diagnosed from a score of about ${I.mean - 2 * I.sd} or below together with difficulty adapting to the demands of daily life; giftedness is usually set near ${I.mean + 2 * I.sd}.</p>
      <p>The <b>Flynn effect</b>: average raw performance on intelligence tests rose through the 1900s, roughly ${M.FLYNN} points per decade in many countries, so tests must be restandardized. The rise is linked to societal changes such as higher socioeconomic status, better health care and better nutrition. <b>Achievement tests</b> measure what you have learned (an AP exam); <b>aptitude tests</b> predict your ability to learn (the SAT was built as one).</p>`,
    cam: { target: [ST.normal - 1.6, 3.0, 0], az: -4, el: 6, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: 'Scores on the normal curve',
  },
  {
    kicker: '2.8', title: 'Reliability, validity and fairness', sub: 'what makes a good test; stereotype threat; mindset',
    body: `
      <p class="lede">A useful test must be both <b>reliable</b> (consistent) and <b>valid</b> (measuring what it claims to measure).</p>
      <ul>
        <li><b>Reliability</b>: the extent to which a test yields consistent results. Checked by <b>test-retest</b> (the same test on two occasions), <b>split-half</b> (scores on the two halves agree) or alternate forms.</li>
        <li><b>Validity</b>: the extent to which a test measures or predicts what it is supposed to. <b>Content validity</b>: it samples the behavior of interest (a driving test that tests driving). <b>Predictive validity</b>: it predicts the behavior it is meant to predict (aptitude scores and later grades). <b>Construct validity</b>: it measures the theoretical trait (intelligence, anxiety) it claims to.</li>
      </ul>
      <p>In the figure the bull’s-eye is the true value. Darts clustered on it: reliable and valid. Clustered off to one side: reliable but not valid (a scale that always reads five pounds heavy). Scattered: neither. <b>A test can be reliable without being valid, but cannot be valid without being reliable.</b></p>
      <p><b>Fairness and bias.</b> A test is biased if it predicts less accurately for one group than another; items that depend on one culture’s experience can make it culturally biased. In the early 1900s, intelligence tests were misused in the United States to support the eugenics movement, including restrictions on immigration and forced sterilization. Scores have also been used to limit access to jobs, military ranks and schools.</p>
      <ul>
        <li><b>Stereotype threat</b>: a self-confirming concern that one will be judged by a negative stereotype, which can lower performance (Steele and Aronson, 1995). <b>Stereotype lift</b> is the boost some get from a positive stereotype about their group. Test makers aim for socioculturally responsive tests that reduce both.</li>
        <li><b>Mindset</b> (Carol Dweck): a <b>growth mindset</b>, the belief that ability can be developed with effort, is linked with persisting through difficulty; a <b>fixed mindset</b> treats ability as unchangeable.</li>
      </ul>
      <p>Heredity and environment both matter: identical twins, even raised apart, have more similar scores than fraternal twins, and enriched or deprived environments raise or lower scores. Scores vary more within any group than between groups, and poverty, discrimination and unequal schooling can lower the scores of individuals and whole groups. Differences between groups do not show that they are genetic.</p>`,
    cam: { target: [ST.target, 2.4, 0], az: -4, el: 6, dist: 46 }, lit: 'darts', look: {}, scene: 'target',
    fig: 'Reliable, valid, or neither',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const storeFacts = () => [['each loop', `${M.STORE.n} stimuli`], ['attended', `${M.STORE_ATT}`], ['encoded', `${M.STORE_LTM}`], ['', 'an illustration, not data']];
const flip = s => M.flipsLanded(M.U(s, 'coins'));
export const PLATES = {
  sensory: { text: 'Sensory memory: a large, brief record of everything the senses take in. What is not attended to is lost.', facts: () => [['iconic (sight)', M.SENSE.iconic], ['echoic (sound)', `${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} seconds`]] },
  stm: { text: 'Short-term memory: the few items you are aware of now. Rehearsal keeps them; without it they fade.', facts: () => [['capacity', `${M.MILLER.span} ± ${M.MILLER.pm} items`], ['without rehearsal', `under about ${M.STM_S} seconds`]] },
  ltm: { text: 'Long-term memory: the lasting store, with an essentially unlimited capacity.', facts: () => [['in', 'encoding'], ['out', 'retrieval, back to short-term memory']] },
  flow: { text: 'The processes between the stores: attention (sensory to short-term), encoding (short-term to long-term) and retrieval (back again).', facts: () => [['model', 'Atkinson and Shiffrin, 1968']] },
  items: { text: 'Stimuli arriving: gray ones are never attended and fade from sensory memory; red ones are attended, and some are encoded.', facts: storeFacts },
  ground: { text: 'The ground: the background a figure stands out from. In reversible figures, figure and ground can swap.', facts: () => [['principle', 'figure and ground']] },
  discs: { text: 'The same discs throughout. Only their spacing, color or arrangement changes, and the mind groups them anew.', facts: s => { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return [['now', g.name], ['', g.text]]; } },
  players: { text: 'The white team. Viewers were told to count their passes.', facts: () => [['task', 'count the passes']] },
  others: { text: 'The black team, passing their own ball. Ignoring them takes attention too.', facts: () => [['task', 'ignore them']] },
  ball: { text: 'The ball, which attention tracks from player to player.', facts: s => [['passes so far', `${M.passCount(M.U(s, 'attend'))} of ${M.PASSES}`]] },
  spot: { text: 'Selective attention: focus on a small part of what the senses take in.', facts: () => [['inside it', 'the passes'], ['outside it', 'nearly everything else']] },
  gorilla: { text: 'A person in a gorilla suit walks through, stops and beats its chest, in plain view. About half of the viewers in Simons and Chabris (1999) never saw it: inattentional blindness.', facts: () => [['study', 'Simons and Chabris, 1999'], ['missed it', 'about half']] },
  eyes: { text: 'Two eyes a few centimeters apart, each with a slightly different view: the source of the binocular cues.', facts: () => [['cues', 'retinal disparity, convergence']] },
  object: { text: 'The object, moving nearer and farther.', facts: s => { const d = M.depthD(M.U(s, 'depth')); return [['distance', `${d.toFixed(1)} units`], ['convergence', `${M.convergence(d).toFixed(0)}°`]]; } },
  sight: { text: 'Lines of sight from each eye. The nearer the object, the more the eyes turn in (convergence) and the more their images differ (retinal disparity).', facts: s => { const d = M.depthD(M.U(s, 'depth')); return [['angle between them', `${M.convergence(d).toFixed(0)}°`], ['range', `${M.convergence(M.DEPTH[1]).toFixed(0)}° far to ${M.convergence(M.DEPTH[0]).toFixed(0)}° near`]]; } },
  picture: { text: 'A flat picture that still shows depth, by monocular cues.', facts: () => [['shown', 'linear perspective, texture gradient, relative size'], ['also', 'interposition, relative clarity']] },
  concept: { text: 'The concept ‘bird’: a mental grouping of similar things. Its edge is fuzzy, not sharp.', facts: () => [['typicality', 'distance from the center (illustrative)']] },
  proto: { text: 'The prototype: the best example of the category, against which new cases are compared.', facts: () => [['bird', 'robin'], ['researcher', 'Eleanor Rosch']] },
  members: { text: 'Members of the category, from typical (near the robin) to atypical (near the edge).', facts: () => [['typical', 'sparrow, blue jay'], ['atypical', 'penguin, ostrich']] },
  probe: { text: 'A new case judged by its likeness to the prototype: fast near it, slow far from it.', facts: s => { const p = M.PROBES[M.part(s, 'proto', 3).k]; return [['case', p.name], ['judged', `${p.yes ? 'a bird, ' : ''}${p.speed}`]]; } },
  grid: { text: 'The problem space: every place the answer might be.', facts: () => [['possibilities', `${M.SEARCH.n}`]] },
  lids: { text: 'Each lid lifted is one possibility checked.', facts: s => { const p = M.part(s, 'search', 2); return [['strategy', p.k ? 'heuristic' : 'algorithm'], ['checks', `${M.searchOpen(p.k, p.u)}`]]; } },
  answer: { text: 'The answer. The algorithm is guaranteed to find it; the heuristic finds it fast here because it is where experience said to look.', facts: () => [['algorithm', `${M.ALG_CHECKS} checks`], ['heuristic', `${M.HEU_CHECKS} checks`]] },
  hunch: { text: 'The likely places: a heuristic’s rule of thumb about where to look first.', facts: () => [['tried first', `${M.SEARCH.likely.length} places`]] },
  coins: { text: 'Fair coin flips: red heads, blue tails. A run of heads changes nothing about the next flip.', facts: s => { const n = flip(s); return [['flipped', `${n} of ${M.FLIPS.length}`], ['run', n ? `${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : '–']]; } },
  chance: { text: 'The chance of heads on the next flip: always 50%. Believing tails is ‘due’ after a run of heads is the gambler’s fallacy.', facts: () => [['heads', pc(M.P_HEADS)], ['tails', pc(1 - M.P_HEADS)], ['five heads, before flipping', pc(M.RUN5, 1)]] },
  ltm2: { text: 'Long-term memory, which working memory draws on and adds to.', facts: () => [['link', 'the episodic buffer']] },
  exec: { text: 'The central executive: directs attention among the other parts and coordinates them.', facts: s => [['attending to', M.WM[M.part(s, 'wm', 2).k].name]] },
  loop: { text: 'The phonological loop: holds words and sounds by repeating them.', facts: () => [['example', 'repeating a phone number']] },
  pad: { text: 'The visuospatial sketchpad: holds images and the layout of space.', facts: () => [['example', 'picturing the route home']] },
  buffer: { text: 'The episodic buffer: binds sounds, images and long-term memories into one episode.', facts: () => [['added', 'Baddeley, 2000']] },
  letters: { text: 'Twelve separate letters: too many to hold one by one.', facts: () => [['letters', M.LETTERS]] },
  chunks: { text: 'Chunks: the letters organized into familiar units, each held as one item.', facts: () => [['chunks', M.CHUNKS.join(', ')]] },
  span: { text: 'Short-term memory’s span: about seven items, give or take two.', facts: s => [['in use', M.chunkW(M.U(s, 'chunk')) < 0.5 ? `all ${M.MILLER.span}, and over` : `${M.CHUNKS.length} of ${M.MILLER.span}`]] },
  now: { text: 'Recalled at once: primacy and recency (hypothetical data).', facts: () => [['first word', `${M.SERIAL.now[0]}%`], ['middle', `${Math.min(...M.SERIAL.now)}%`], ['last word', `${M.SERIAL.now.at(-1)}%`]] },
  late: { text: 'Recalled after 30 seconds of counting backward: the recency effect is gone, the primacy effect remains (hypothetical data).', facts: () => [['last word', `${M.SERIAL.late.at(-1)}%`]] },
  stmcurve: { text: 'Recall of a few letters when rehearsal is blocked: steep loss within seconds. Values illustrative; the shape is Peterson and Peterson’s (1959).', facts: () => [['at once', `${Math.round(M.recallAt(0))}%`], [`after ${M.DECAY.max} s`, `${Math.round(M.recallAt(M.DECAY.max))}%`]] },
  delay: { text: 'The delay, spent counting backward by threes so that the letters cannot be rehearsed.', facts: s => { const t = M.decayT(M.U(s, 'decay')); return [['delay', `${t.toFixed(1)} s`], ['recalled', `${Math.round(M.recallAt(t))}%`]]; } },
  water: { text: 'Underwater: one of the two learning contexts.', facts: () => [['study', 'Godden and Baddeley, 1975']] },
  same: { text: 'Tested in the same place as learning: more words recalled (hypothetical counts).', facts: () => M.CTX.filter(c => c.learn === c.test).map(c => [`learned and tested ${c.test === 'land' ? 'on land' : 'underwater'}`, `${c.words}`]) },
  diff: { text: 'Tested in the other place: fewer words recalled (hypothetical counts).', facts: () => M.CTX.filter(c => c.learn !== c.test).map(c => [`learned ${c.learn === 'land' ? 'on land' : 'underwater'}, tested ${c.test === 'land' ? 'on land' : 'underwater'}`, `${c.words}`]) },
  ebb: { text: 'Ebbinghaus’s savings on relearning, after each interval: rapid loss, then a long, slow tail.', facts: s => { const k = M.ebbShown(M.U(s, 'forget')); return k ? [['after', M.EBB_T[k - 1]], ['savings', `${M.EBB[k - 1][1]}%`]] : [['savings', 'Ebbinghaus, 1885']]; } },
  listA: { text: 'List A, learned first.', facts: () => [['words', `${M.LIST}`]] },
  listB: { text: 'List B, learned second.', facts: () => [['words', `${M.LIST}`]] },
  pull: { text: 'Interference: proactive when old learning disrupts the new, retroactive when new learning disrupts the old.', facts: s => { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return [['now', g.name], ['', g.text]]; } },
  cars: { text: 'The film: two cars collide. There was no broken glass in it.', facts: () => [['‘smashed’', `about ${M.SPEED.smashed} mph`], ['‘contacted’', `about ${M.SPEED.contacted} mph`]] },
  glass: { text: 'A week after the questions, the share who said they had seen broken glass (Loftus and Palmer, 1974, experiment 2).', facts: () => G.map(g => [g.verb, `${g.yes} of ${g.n}`]) },
  tests: { text: 'Four tests of different abilities. Scores on them correlate: people high on one tend to be high on the others.', facts: () => [['tests', M.ABIL.map(a => a.name).join(', ')]] },
  gpart: { text: 'g, general intelligence: the shared ability Spearman found by factor analysis, underlying every test.', facts: () => [['proposed by', 'Charles Spearman, 1904'], ['method', 'factor analysis']] },
  spart: { text: 's: what each test measures beyond g. The heights are an illustration.', facts: () => M.ABIL.map(a => [a.name, `${a.s.toFixed(1)}`]) },
  curve: { text: 'The normal curve of intelligence scores, by design: mean 100, standard deviation 15.', facts: () => [['mean', `${I.mean}`], ['SD', `${I.sd}`]] },
  band: { text: 'Scores within one, two and three standard deviations of the mean.', facts: s => { const b = M.BANDS[M.part(s, 'normal', 3).k]; return [['band', `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`], ['share', `${b.pct}%`]]; } },
  targets: { text: 'Three tests aimed at the same true value, the bull’s-eye.', facts: () => M.TARGETS.map(t => [t.name, t.key === 'both' ? 'clustered on target' : t.key === 'rel' ? 'clustered, off target' : 'scattered']) },
  darts: { text: 'Each dart is one measurement. Close together: reliable. Centered on the bull’s-eye: valid.', facts: () => [['per test', `${M.DARTS}`]] },
};
