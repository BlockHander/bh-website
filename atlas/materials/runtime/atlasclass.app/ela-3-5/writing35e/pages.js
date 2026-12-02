// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Informative and narrative writing', sub: 'facts in groups, and stories in order',
    body: `
      <p class="lede">Informative writing teaches a reader about a topic. Narrative writing tells a story. Both need a plan.</p>
      <p>Before writing a report on ${M.TOPIC.toLowerCase()}, sort your facts. In the figure, each fact drops into the box for its subtopic: ${M.GROUPS.join(', ')}.</p>
      <p>Each box becomes one paragraph. That one step turns a pile of notes into a report.</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: 'Facts sorted into subtopics',
  },
  {
    kicker: '6.1 · Grades 3–5', title: 'Introduce and group', sub: 'the shape of a report',
    body: `
      <p class="lede">An informative piece starts by <b>introducing the topic</b>, then <b>groups related information</b> together.</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>Each group gets its own paragraph, and often its own <b>heading</b>. Pictures, diagrams and charts can help explain too.</p>
      ${sample('Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.')}
      <p>This introduction names the topic and previews the three groups.</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: 'Three subtopics, three paragraphs',
  },
  {
    kicker: '6.2 · Grades 4–5', title: 'Develop the topic', sub: 'facts, definitions, examples and quotations',
    body: `
      <p class="lede">A paragraph grows strong when you <b>develop</b> its idea with different kinds of information.</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>Mix the kinds. A definition helps a reader with a new word; an example makes a fact easy to picture; a quotation from an expert adds weight.</p>
      <p>Finish with a <b>concluding statement</b> that sums up the topic: “Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: 'A topic, built up',
  },
  {
    kicker: '6.3 · Grades 4–5', title: 'Precise words', sub: 'the exact word, not the nearly right one',
    body: `
      <p class="lede"><b>Precise</b> words say exactly what you mean. They help a reader see, hear and understand.</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>Informative writing also uses <b>domain-specific vocabulary</b>, the words of the subject: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}. Explain each one the first time you use it.</p>
      <p>In stories, strong verbs and sensory words do the same job: not “the dog went,” but “the dog bolted.”</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: 'Vague words, swapped',
  },
  {
    kicker: '6.4 · Grades 3–5', title: 'Writing a story', sub: 'a narrator, characters and events in order',
    body: `
      <p class="lede">A <b>narrative</b> tells real or imagined events. Start by setting up the <b>situation</b>: who, where, and what is happening.</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>Introduce the narrator and the characters early. Then let the events unfold in an order that makes sense, so each one leads to the next.</p>
      <p>The best stories center on a <b>problem</b>. Here it is Maya’s fear of the high dive.</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: 'A story, event by event',
  },
  {
    kicker: '6.5 · Grades 3–5', title: 'Show, don’t tell', sub: 'dialogue and description',
    body: `
      <p class="lede">Instead of telling the reader how a character feels, <b>show</b> it with actions, dialogue and details.</p>
      ${sample(M.TELL)}
      <p>That tells. This shows:</p>
      ${sample('Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.')}
      <p>The reader works out that Maya is nervous, and feels it with her. <b>Dialogue</b> (what characters say) and <b>description</b> (what they do and what you could see, hear or feel) do the showing.</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: 'Showing details around a character',
  },
  {
    kicker: '6.6 · Grades 3–5', title: 'Transitions and endings', sub: 'moving through time, and finishing well',
    body: `
      <p class="lede"><b>Transitions</b> tell the reader when things happen, and help a story move between places and people.</p>
      ${rows(['to show', 'transitions'], M.TRANSITIONS)}
      <p>In the figure, Maya’s story runs on one line and her dad’s on another. <i>Meanwhile</i> and <i>at the same moment</i> jump between them.</p>
      <p>End with a <b>conclusion</b> that follows from the events and gives a sense of closure:</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: 'Two lines of events, joined by transitions',
  },
];

export const PLATES = {
  gbBoxes: { text: 'One box for each subtopic: each becomes a paragraph.', facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: 'The facts, each sorted into its subtopic.', facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: 'The topic the paragraph develops.', facts: () => [['topic', 'how octopuses hide']] },
  dvPieces: { text: 'Each kind of information adds to the topic.', facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: 'Vague words: nearly right.', facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: 'Precise words: exactly right.', facts: () => M.PRECISE.map(p => [p[1], 'instead of ' + p[0]]) },
  tlEvents: { text: 'The events, in order.', facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: 'Maya moves through the story.', facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: 'A sentence that tells.', facts: () => [['telling', M.TELL]] },
  swMaya: { text: 'Maya, at the top of the ladder.', facts: () => [['feeling', 'nervous (shown, not told)']] },
  swShow: { text: 'Details that show how she feels.', facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: 'Two lines of events happening at once.', facts: () => M.TRACKS.map((t, r) => [r ? 'Dad' : 'Maya', t.join(' → ')]) },
  trToken: { text: 'Where the story is now, and the transition that took it there.', facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
