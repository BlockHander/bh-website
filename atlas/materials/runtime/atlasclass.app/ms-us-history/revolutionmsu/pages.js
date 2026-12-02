// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'The American Revolution', sub: '1775–1783',
    body: `
      <p class="lede">In 1776 the colonies declared themselves free and independent states. It took seven more years of war to make it true.</p>
      <p>The figure is the <b>Declaration of Independence</b>. Its first part, in red, states ideas about government that Americans have argued over and appealed to ever since. Its long middle part, in blue, lists the colonists’ complaints against King George III. Below, the signers’ names fill in.</p>
      <p>This chapter follows the Revolution from the decision for independence, through the war, to the peace that recognized a new nation.</p>`,
    cam: { target: [ST.decl, 4.4, 0], az: 0, el: 6, dist: 44 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: 'The Declaration of Independence',
  },
  {
    kicker: '3.1', title: 'Common Sense and the Declaration', sub: 'from protest to independence, 1776',
    body: `
      <p class="lede">For a year after Lexington, most colonists still hoped to make peace with the king. A pamphlet helped change their minds.</p>
      <p><i>Common Sense</i>, by Thomas Paine, appeared on ${M.DECL.cs}. In plain words it argued that it made no sense for an island to rule a continent, and that kings ruled only by inheritance, not by right. It was read aloud in taverns and sold everywhere.</p>
      <p>On ${M.DECL.lee}, the Second Continental Congress voted for independence. On ${M.DECL.adopted}, it adopted the Declaration, written mostly by <b>Thomas Jefferson</b>. Its most famous sentence states the purpose of government:</p>
      <blockquote>“${M.TRUTHS}”</blockquote>
      <blockquote>“${M.CONSENT}”</blockquote>
      <p>These ideas came from the Enlightenment, especially John Locke: people have <b>natural rights</b>; governments exist to protect them; government gets its power from the <b>consent of the governed</b>; and people may change a government that destroys their rights. ${M.DECL.signers} delegates signed it, most on ${M.DECL.signed}.</p>
      <p>The words “all men are created equal” did not yet apply to everyone. About one in five people in the colonies was enslaved, and women could not vote. But later Americans, including abolitionists and women’s rights reformers, used these same words to demand their rights.</p>`,
    cam: { target: [ST.decl, 5.2, 0], az: 0, el: 6, dist: 34 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: 'The preamble',
  },
  {
    kicker: '3.2', title: 'Patriots and Loyalists', sub: 'a people divided',
    body: `
      <p class="lede">Not every colonist wanted independence. The Revolution was also a civil war among Americans.</p>
      <ul class="rules">
        <li><b>Patriots</b> supported independence. Many were farmers, artisans, merchants and planters who resented British taxes and control.</li>
        <li><b>Loyalists</b> stayed loyal to the king. Some were royal officials or merchants who traded with Britain; others simply feared war and disorder. Tens of thousands left for Canada or Britain when the war ended.</li>
        <li>Many people stayed <b>neutral</b>, waiting to see who would win, and some changed sides as armies came and went.</li>
      </ul>
      <p>Other Americans chose the side that seemed to promise them the most. In ${M.SIDES.dunmore.split(', ')[1]}, Virginia’s royal governor, Lord Dunmore, promised freedom to people enslaved by Patriots who joined the British. Thousands of enslaved people escaped to British lines during the war. An estimated ${k(M.SIDES.blackPatriots)} Black soldiers, free and enslaved, fought on the Patriot side. Most American Indian nations sided with Britain, which had tried to keep settlers off their lands.</p>
      <p>The figure is an illustration, not a count: no one counted the sides.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'patriots', look: {}, scene: 'people',
    fig: 'Patriots, Loyalists and the undecided',
  },
  {
    kicker: '3.3', title: 'The turning point', sub: 'Trenton, Saratoga, Valley Forge and France',
    body: `
      <p class="lede">Britain had the stronger army and navy. The Patriots had to avoid losing until Britain gave up.</p>
      <p>The war went badly at first. The British took New York in 1776, and Washington’s army retreated across New Jersey. Then, on the night of ${M.TURN.trenton}, Washington crossed the icy Delaware River and surprised enemy troops at <b>Trenton</b>, a small victory that kept the army and its hopes alive.</p>
      <p>In 1777 a British army marching south from Canada was surrounded and surrendered at <b>Saratoga</b>, New York, on ${M.TURN.saratoga}. Saratoga was the <b>turning point</b>: it convinced France that the Americans could win. On ${M.TURN.france}, France signed an alliance with the United States and sent soldiers, money and its navy.</p>
      <p>That winter, at <b>Valley Forge</b>, Pennsylvania, almost ${k(M.TURN.valley.died)} of about ${k(M.TURN.valley.of)} soldiers died of disease and cold. Baron von Steuben, a Prussian officer, drilled the survivors into a better-trained army.</p>
      <p>Red pins are Patriot victories; blue pins are British ones.</p>`,
    cam: { target: EP(-75.5, 40.5), az: 0, el: 58, dist: 46 }, lit: 'pwins', look: {}, scene: 'war',
    fig: 'The war in the North, 1775–1778',
  },
  {
    kicker: '3.4', title: 'Yorktown', sub: 'the war in the South, and why the Patriots won',
    body: `
      <p class="lede">In 1778 Britain moved the war south, hoping Loyalists there would rise to help it.</p>
      <p>The British took Savannah and Charleston and won at Camden. But Patriot militia won at Kings Mountain, and the Continental Army won at Cowpens. British General Cornwallis marched into Virginia and camped at <b>Yorktown</b>, on the coast, to wait for the navy.</p>
      <p>The French fleet arrived first and blocked the Chesapeake Bay (the dark ships). Washington’s army and French troops surrounded Yorktown. On ${M.YORK.date}, Cornwallis surrendered about ${k(M.YORK.surrendered)} soldiers and sailors. Fighting went on in places, but Britain gave up trying to win the war.</p>
      <table class="data"><tr><th>why the Patriots won</th><th></th></tr>
        ${row('they fought at home', 'they knew the land, and every region had militia')}
        ${row('leadership', 'Washington kept the army together through defeats')}
        ${row('help from abroad', 'France sent troops, money and a navy; Spain and the Netherlands also fought Britain')}
        ${row('a reason to fight', 'they were defending their homes and their ideas')}
        ${row('distance', 'Britain had to ship soldiers and supplies 3,000 miles')}</table>`,
    cam: { target: EP(-79, 36), az: 0, el: 58, dist: 44 }, lit: 'fleet', look: {}, scene: 'war',
    fig: 'The war in the South, 1778–1781',
  },
  {
    kicker: '3.5', title: 'The Treaty of Paris, 1783', sub: 'a new nation on the map',
    body: `
      <p class="lede">The peace treaty was signed in Paris on ${M.PEACE.date}.</p>
      <p>Britain recognized the United States as an independent nation. The new nation stretched west to the <b>Mississippi River</b>, north to British Canada, and south to Florida, which Britain returned to Spain. Americans won the right to fish off Newfoundland, and both sides promised to pay debts and to treat Loyalists fairly.</p>
      <p>Look at the map: the new nation was much larger than the thirteen colonies. Watch it fill in from the coast west to the river. Most of the land west of the Appalachians was still the home of American Indian nations, who were not invited to the peace talks. Britain gave away their lands without asking them, and settlers soon poured west.</p>`,
    cam: { target: NP(-84, 39), az: 0, el: 58, dist: 74 }, lit: 'usa', look: {}, scene: 'treaty',
    fig: 'North America after 1783',
  },
  {
    kicker: '3.6', title: 'Who won what', sub: 'women, African Americans and Native nations',
    body: `
      <p class="lede">The Revolution was fought for liberty and equality, but it did not bring them to everyone.</p>
      <p><b>Women</b> ran farms and businesses while men fought, raised money, made supplies and followed the army as cooks and nurses; a few, like Deborah Sampson, disguised themselves and fought. In 1776 Abigail Adams wrote to her husband John, a member of Congress:</p>
      <blockquote>“${M.LADIES}”</blockquote>
      <p>The new states did not give women the vote (New Jersey let some women vote until 1807).</p>
      <p><b>African Americans</b> fought on both sides, hoping for freedom. In the North, states began to end slavery: Vermont in 1777, then Pennsylvania, Massachusetts and others. In the South, slavery remained.</p>
      <p><b>American Indian nations</b> lost the most. With Britain gone, they faced a new nation hungry for their land.</p>
      <p>Still, the Revolution’s ideas, that people are equal and that government rests on the consent of the governed, became promises that later Americans worked to make true for all.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'undecided', look: {}, scene: 'people',
    fig: 'A people divided',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  decl: { text: 'The Declaration of Independence: why the colonies broke from Britain.', facts: () => [['adopted', M.DECL.adopted], ['main author', 'Thomas Jefferson']] },
  preamble: { text: 'The preamble: all men are created equal, with rights to life, liberty and the pursuit of happiness; government rests on the consent of the governed.', facts: () => [['source of the ideas', 'the Enlightenment, John Locke']] },
  grievances: { text: 'The grievances: the list of the king’s wrongs, from taxes without consent to troops kept in peacetime.', facts: () => [['charges', `${M.DECL.grievances}`]] },
  signers: { text: 'The signers: delegates of the thirteen states in the Second Continental Congress.', facts: s => [['signed so far', `${M.signed(s.c)} of ${M.DECL.signers}`], ['most signed on', M.DECL.signed]] },
  colonists: { text: 'An illustration of a divided people. No one counted the sides.', facts: () => [] },
  patriots: { text: 'Patriots: colonists who supported independence.', facts: () => [['Black soldiers on the Patriot side', `about ${k(M.SIDES.blackPatriots)}`]] },
  undecided: { text: 'The neutral and undecided: many waited to see who would win, and some changed sides.', facts: () => [] },
  loyalists: { text: 'Loyalists: colonists who stayed loyal to the king.', facts: () => [['after the war', 'tens of thousands left']] },
  seaboard: { text: 'The thirteen states, where most of the fighting happened.', facts: s => [['date', M.monthOf(M.warYear(s.c))]] },
  pwins: { text: 'Patriot (and, at Yorktown, French) victories.', facts: s => [['so far', `${M.wins(s.c, 'P')}`]] },
  bwins: { text: 'British victories: Britain took the biggest cities but could not hold the countryside.', facts: s => [['so far', `${M.wins(s.c, 'B')}`]] },
  fleet: { text: 'The French fleet that closed the Chesapeake Bay, trapping Cornwallis at Yorktown.', facts: () => [['surrender', M.YORK.date]] },
  na: { text: 'North America, as paper relief.', facts: () => [] },
  usa: { text: 'The United States in 1783: from the Atlantic to the Mississippi, from Canada to Florida.', facts: () => [['treaty signed', M.PEACE.date]] },
  canada: { text: 'British North America: Canada stayed British, and many Loyalists moved there.', facts: () => [] },
  spainna: { text: 'Spanish America: Louisiana west of the Mississippi, and Florida, which Britain returned to Spain.', facts: () => [] },
};
