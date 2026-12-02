// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Reading informational text', sub: 'central ideas, evidence and structure',
    body: `
      <p class="lede">Informational texts explain how the world works. Reading them well means finding the main point, the facts that support it, and the way the writer has organized them.</p>
      <p>This chapter reads one short article, “${M.TITLE}”:</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: 'The waggle dance, and the flight it points to',
  },
  {
    kicker: '4.1 · Grade 6', title: 'Central idea and supporting details', sub: 'what the text is mostly about',
    body: `
      <p class="lede">The <b>central idea</b> (or main idea) is the most important point of a text. <b>Supporting details</b> are the facts, examples and explanations that develop it.</p>
      <p>The central idea of the article: “${M.CENTRAL}” Each later paragraph supports it: ${M.DETAILS.map(d => d.text).join('; ')}.</p>
      <p>To find a central idea, ask what every paragraph has in common. The first paragraph often points to it (“She has told them where to go with a dance”). Then check: does each detail help explain it? If a detail doesn’t, it isn’t part of the central idea.</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: 'A central idea on four supports',
  },
  {
    kicker: '4.2 · Grade 7', title: 'Citing textual evidence', sub: 'the strongest support, quoted',
    body: `
      <p class="lede">A claim about a text needs <b>evidence</b>: words from the text that show it is true. Some evidence is stronger than other evidence.</p>
      <p>Claim: “${M.CLAIM}” In the figure, three sentences are tried in turn.</p>
      <p>“${S(M.EVIDENCE[0].s)}” is the <b>strongest</b>: ${M.EVIDENCE[0].why}. “${S(M.EVIDENCE[1].s)}” gives <b>some</b> support: ${M.EVIDENCE[1].why}. “${S(M.EVIDENCE[2].s)}” is <b>off the point</b>: ${M.EVIDENCE[2].why}.</p>
      <p>Cite evidence by quoting the exact words in quotation marks and saying how they support your claim. Use several pieces when one is not enough.</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: 'Three sentences, one claim',
  },
  {
    kicker: '4.3 · Grade 6', title: 'Text structure', sub: 'how a writer organizes information',
    body: `
      <p class="lede"><b>Text structure</b> is the pattern a writer uses to organize ideas. Five are common.</p>
      <table class="data"><tr><th>structure</th><th>signal words</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>“${M.TITLE}” is mostly <b>description</b>: it describes the dance and what each part means. Inside it, the second paragraph uses <b>sequence</b> (“Then she circles back”). Writers often mix structures; name the one that organizes the most.</p>
      <p>Knowing the structure helps you take notes: a sequence becomes a numbered list, a comparison a two-column chart.</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: 'Five structures',
  },
  {
    kicker: '4.4 · Grade 8', title: 'How a paragraph builds an idea', sub: 'each sentence has a job',
    body: `
      <p class="lede">In a well-built paragraph, every sentence plays a role in developing one key idea.</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `The ${M.ROLES[i].role}, “${t}”, ${M.ROLES[i].does}.`).join(' ')}</p>
      <p>When you analyze a paragraph, say what each sentence adds: does it state the idea, define a term, give an example, or explain a cause? Take one away and see what the paragraph loses.</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: 'Three sentences, stacked',
  },
  {
    kicker: '4.5 · Grade 6', title: 'Text and visuals together', sub: 'a diagram says what words cannot',
    body: `
      <p class="lede">Informational texts often add <b>text features</b>: headings, photos, captions, maps and diagrams. Each adds information the words alone do not.</p>
      <p>The figure is a diagram for the article. On the left, the comb: the bee’s waggle run tilts ${M.ANGLE}° to the right of straight up. On the right, the ground seen from above: the flowers lie ${M.ANGLE}° to the right of the sun. The words say the angles match; the diagram lets you see it.</p>
      <p>To use a visual, read it alongside the text: what does each part stand for, and which sentence does it explain? Here the diagram illustrates one sentence: “${S(8)}”</p>
      <p>The article ends with the scientist who worked this out, Karl von Frisch, who shared the ${M.NOBEL.year} Nobel Prize in ${M.NOBEL.prize} with ${M.NOBEL.with.join(' and ')}.</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: 'A diagram of the dance',
  },
];

export const PLATES = {
  comb: { text: 'The honeycomb: an upright wall inside the dark hive. On it, straight up stands for the sun.', facts: () => [] },
  waggle: { text: 'The waggle run: its angle from straight up is the flight’s angle from the sun.', facts: () => [['angle', `${M.ANGLE}° right of up`]] },
  bee: { text: 'The dancing bee, shaking on the straight run and looping back.', facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? 'waggle run' : `return loop, ${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: 'Outside, seen from above: the hive, the sun’s direction and the flowers.', facts: () => [['flowers', `${M.ANGLE}° right of the sun`]] },
  flight: { text: 'The flight the dance describes.', facts: () => [['direction', `${M.ANGLE}° right of the sun`], ['distance', 'shown by the run’s length']] },
  pillars: { text: 'The supporting details, one from each later paragraph.', facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: 'The central idea of the whole article.', facts: () => [['idea', M.CENTRAL]] },
  article: { text: 'The article, one bar per sentence.', facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: 'A claim about the article that needs evidence.', facts: () => [['claim', M.CLAIM]] },
  evidence: { text: 'Sentences offered as evidence, from strongest to off the point.', facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [['this one', e.strength]]; } },
  shapes: { text: 'Five text structures, each drawn as the shape of its parts.', facts: () => [] },
  pointer: { text: 'The structure being shown.', facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ['signal words', st.signal]]; } },
  paragraph: { text: 'The third paragraph, its sentences stacking in order.', facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: 'The topic sentence: the idea the paragraph develops.', facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};
