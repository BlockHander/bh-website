// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Plot, conflict and character', sub: 'how a story is built, and what drives it',
    body: `
      <p class="lede">A story is a chain of events. Something pushes against a character, the pressure builds, and something has to give.</p>
      <p>This chapter follows one short story, “The Kite.” Twelve-year-old Nadia builds a kite from her late grandfather’s plans and flies it at the town festival. The figure stands each event of her story on graph paper, as tall as the tension it carries.</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: 'The plot arc of “The Kite”',
  },
  {
    kicker: '1.1 · Grade 6', title: 'The plot arc', sub: 'exposition, rising action, climax, falling action, resolution',
    body: `
      <p class="lede">Most stories move through five stages. Together they make the <b>plot arc</b>.</p>
      <p>The <b>exposition</b> introduces the characters and setting: ${ev[0].what}. In the <b>rising action</b>, complications build tension: ${ev[1].what}, then ${ev[2].what}, then ${ev[3].what}.</p>
      <p>The <b>climax</b> is the turning point, the moment of highest tension, when the main conflict is decided: ${ev[M.CLIMAX].what}. In the <b>falling action</b>, the story deals with what the climax caused: ${ev[5].what}. The <b>resolution</b> ties things off: ${ev[6].what}.</p>
      <p>The heights in the figure are a reading, not a measurement. Readers can disagree about exactly how tense a moment is, but the climax is where the outcome is settled.</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: 'Five stages, seven events',
  },
  {
    kicker: '1.2 · Grade 6', title: 'Conflict', sub: 'the struggle that drives the plot',
    body: `
      <p class="lede">A <b>conflict</b> is a struggle between opposing forces. Without one, nothing happens.</p>
      <p>An <b>external</b> conflict sets a character against something outside: another person (<b>character vs. character</b>), a force of nature (<b>character vs. nature</b>), or a law, custom or group (<b>character vs. society</b>). An <b>internal</b> conflict is a struggle inside the character’s own mind (<b>character vs. self</b>).</p>
      <p>Nadia faces all four. ${M.CONFLICTS.map(c => `In ${c.kind}, ${c.what}.`).join(' ')} Most stories have one main conflict, the one the climax settles. In “The Kite,” that is Nadia against the wind, and against her own doubt.</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: 'Four kinds of conflict',
  },
  {
    kicker: '1.3 · Grade 7', title: 'How story elements interact', sub: 'setting, character and plot shape one another',
    body: `
      <p class="lede">The parts of a story are not separate. The setting can cause events, events can change characters, and characters’ choices steer the plot.</p>
      <p>In “The Kite,” the setting is ${M.ELEMENTS.setting}. ${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>To explain an interaction, name both elements and the change: not just “the story is set on a hill,” but “the hill’s wind <i>causes</i> the dive that tests Nadia.” Words like <i>causes</i>, <i>forces</i>, <i>leads to</i> and <i>changes</i> show the link.</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: 'Setting, character, plot',
  },
  {
    kicker: '1.4 · Grade 6', title: 'How characters change', sub: 'dynamic and static characters, and their motives',
    body: `
      <p class="lede">A <b>dynamic</b> character changes in an important way during the story. A <b>static</b> character stays the same.</p>
      <p>At the start, Nadia doubts herself and the old-fashioned kite. By the end she trusts her own judgment. The change comes at the climax, when she acts on her grandfather’s advice. She is dynamic.</p>
      <p>Mrs. Ortiz, the strict festival judge, is just as strict at the end as at the start. She is static. A static character is not a weaker one: her fixed standard is what makes Nadia’s win mean something.</p>
      <p>To trace a change, compare what a character says, does and thinks at the start with the same things at the end, and look for the event that caused the difference. Ask what the character wants, too. Nadia’s <b>motive</b> is to honor her grandfather, which is why she risks his advice.</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: 'Confidence and strictness, start to end',
  },
  {
    kicker: '1.5 · Grade 8', title: 'Dialogue and incidents', sub: 'lines that move the story, reveal a character, or force a choice',
    body: `
      <p class="lede">Good dialogue does work. A line can <b>propel the action</b>, <b>reveal a character</b>, or <b>provoke a decision</b>.</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `One line ${r.role}: ${r.why}.`).join(' ')}</p>
      <p>When you explain what a line of dialogue does, quote it, then say what changes because of it: the stakes, what we know about a character, or what a character does next.</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: 'Three jobs for a line of dialogue',
  },
];

export const PLATES = {
  board: { text: 'Graph paper for the story: where each event falls, and how tense it is (a reading).', facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: 'The events of “The Kite,” each standing as tall as its tension.', facts: () => [['events', `${ev.length}`]] },
  climax: { text: 'The climax: the turning point, where the main conflict is decided.', facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: 'Where the reader has reached in the story.', facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? 'the opening' : ev[k].part]]; } },
  nadia: { text: 'Nadia, the protagonist: every conflict presses on her.', facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: 'Theo, her rival: a conflict with another person.', facts: () => [['type', 'external']] },
  cs: { text: 'Her doubt: a conflict inside her own mind.', facts: () => [['type', 'internal']] },
  cn: { text: 'The wind: a conflict with nature.', facts: () => [['type', 'external']] },
  cy: { text: 'The festival rule and the crowd behind it: a conflict with society.', facts: () => [['type', 'external']] },
  elements: { text: 'Setting and plot, two of the story’s elements.', facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: 'The character, shaped by the setting and the plot, and shaping the plot in turn.', facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: 'One element changing another.', facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: 'The story from start to end, one stop for each event.', facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: 'Nadia’s confidence (a reading): low until the climax, high after it.', facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ['start → end', `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: 'Mrs. Ortiz’s strictness: the same at every stop.', facts: () => [['start → end', `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: 'The dive in “The Kite,” told almost all in dialogue.', facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: 'Three jobs a line of dialogue can do.', facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [['this line', r.role]]; } },
};
