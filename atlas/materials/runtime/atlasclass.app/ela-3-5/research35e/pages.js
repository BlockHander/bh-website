// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Research and presenting', sub: 'questions, notes, sources and speaking',
    body: `
      <p class="lede">Research means finding out the answer to a real question, then sharing what you learned.</p>
      ${ex(M.QUESTION)}
      <p>The figure is the research cycle. The red token is the project, going around: ask, find, take notes, share. Often the answer raises a new question, and the cycle starts again.</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: 'The research cycle',
  },
  {
    kicker: '8.1 · Grades 3–5', title: 'A short research project', sub: 'from a question to an answer',
    body: `
      <p class="lede">A short research project starts with a question you really want answered, and ends when you can answer it.</p>
      ${rows(['step', 'what you do'], M.CYCLE)}
      <p>A good research question is not too big (“What are birds?”) and not too small (“What color is a hummingbird?”). It needs several facts to answer.</p>
      <p>Use several sources, so you can check that they agree.</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: 'Ask, find, take notes, share',
  },
  {
    kicker: '8.2 · Grades 3–5', title: 'Taking notes', sub: 'gathering facts and sorting them',
    body: `
      <p class="lede">Notes are short: just the facts you need, in a few words. Sort them into groups as you go.</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>Write down where each fact came from. At the end, list your <b>sources</b>:</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>Check whether a source can be trusted. Who made it? Do they know the subject? Is it up to date?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: 'Notes from sources, sorted',
  },
  {
    kicker: '8.3 · Grades 4–5', title: 'Paraphrase or quote', sub: 'using a source’s ideas honestly',
    body: `
      <p class="lede">When you use what a source says, either put it in your own words or quote it exactly. Either way, name the source.</p>
      ${ex(M.SOURCE3.join(' '))}
      <p>A <b>paraphrase</b> keeps the fact but changes the words: <i>${M.PARA3.join(' ')}</i></p>
      <p>A <b>quotation</b> uses the exact words, inside quotation marks:</p>
      ${ex(M.QUOTE3)}
      <p>Copying someone’s words and passing them off as your own is <b>plagiarism</b>. It is a kind of cheating.</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: 'The same fact, in new words',
  },
  {
    kicker: '8.4 · Grades 3–5', title: 'Discussions', sub: 'talking and listening in a group',
    body: `
      <p class="lede">In a good discussion, everyone gets a turn, and each person builds on what others said.</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>Sentence starters help:</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>At the end, sum up what the group decided and what it still wonders about.</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: 'Taking turns',
  },
  {
    kicker: '8.5 · Grades 3–5', title: 'Presenting', sub: 'speaking to a group, with a visual',
    body: `
      <p class="lede">A presentation shares what you learned. Tell it in order, with facts and details, and help the audience see it.</p>
      ${rows(['to do', 'how'], M.TIPS)}
      <p>A <b>visual display</b>, like a poster, a diagram or a short video, should make the main ideas clearer, not just decorate. In the figure, each panel lights as the speaker reaches it.</p>
      <p>Practice out loud first. Time yourself.</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: 'A speaker, a poster, an audience',
  },
  {
    kicker: '8.6 · Grades 3–5', title: 'Listening', sub: 'hearing a speaker’s reasons and evidence',
    body: `
      <p class="lede">Good listeners don’t just hear. They sort what a speaker says into <b>reasons</b> and the <b>evidence</b> for them.</p>
      ${rows(['heard', 'it is'], M.TALK.map(([k, t]) => [t, k]))}
      <p>Then ask a question about what you heard: “Where did you find that?” or “Can you give an example?”</p>
      <p>Notice a reason with no evidence after it. That is the place to ask.</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: 'Reasons and evidence, sorted',
  },
];

export const PLATES = {
  cyStations: { text: 'The four steps of a research project.', facts: () => M.CYCLE },
  cyProject: { text: 'The project, going around the cycle.', facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: 'Where the facts come from.', facts: () => M.SOURCES },
  ntCards: { text: 'One fact on each card, sorted into groups.', facts: () => M.NOTES },
  paSource: { text: 'The source’s exact words.', facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: 'The same fact in new words. Only the blue words are kept.', facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: 'The discussion group.', facts: () => [['students', String(M.N4)]] },
  dsToken: { text: 'The talking token: whoever has it speaks.', facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: 'The speaker.', facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: 'The visual, panel by panel.', facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: 'The audience.', facts: () => [['listeners', '8']] },
  lsSpeaker: { text: 'The speaker giving a short talk.', facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: 'The listener, sorting what is heard.', facts: () => [['sorts into', 'reasons, evidence']] },
  lsPoints: { text: 'What the speaker said, sorted.', facts: () => M.TALK.map(([k, t]) => [k, t]) },
};
