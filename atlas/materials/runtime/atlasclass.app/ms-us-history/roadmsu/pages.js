// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const yr = y => Math.floor(y);
const acts = kind => M.ACTS.filter(r => r[2] === kind);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'The road to revolution', sub: '1754–1775',
    body: `
      <p class="lede">In 1763 most colonists were proud to be British. Twelve years later, colonial militia were shooting at British soldiers.</p>
      <p>What changed? Britain won a long war, and to pay for it, Parliament began to tax the colonies directly. The colonists answered that only their own elected assemblies could tax them.</p>
      <p>The timeline shows the pattern. Each red block in front is a British act, most of them laws of Parliament; each blue block behind is a colonial answer. Act, answer, a stronger act, a stronger answer: from ${M.TL.y0} to ${yr(M.ACTS.at(-1)[0])} the steps led to war.</p>`,
    cam: { target: [ST.acts, 1.4, 0.4], az: 0, el: 22, dist: 66 }, lit: 'timeline', look: {}, scene: 'acts',
    fig: 'Acts and answers, 1763–1775',
  },
  {
    kicker: '2.1', title: 'The French and Indian War', sub: `${M.WAR.y0}–${M.WAR.y1}`,
    body: `
      <p class="lede">Britain and France both claimed the Ohio River valley. Their fight over it became a world war.</p>
      <p>In ${M.WAR.y0}, a young Virginia officer, <b>George Washington</b>, clashed with French troops near the Ohio and was forced to surrender at Fort Necessity. Colonists called the war that followed the <b>French and Indian War</b>, because the French fought alongside many American Indian nations.</p>
      <p>The same year, Benjamin Franklin proposed the <b>Albany Plan of Union</b>, a council to unite the colonies for defense. The colonial assemblies rejected it: each wanted to keep its own power.</p>
      <p>After early defeats, Britain sent more troops and money. It took Fort Duquesne (1758), Quebec (1759) and Montreal (1760). In the <b>Treaty of Paris</b> (${M.WAR.paris}), France gave up Canada and its land east of the Mississippi to Britain; it had already handed Louisiana west of the river to Spain. Watch the map: blue New France turns red.</p>
      <p><b>The effects.</b> Britain had won an empire, but its national debt nearly doubled, from about £${M.DEBT.before} million to about £${M.DEBT.after} million. Parliament decided the colonists should help pay for their own defense.</p>`,
    cam: { target: NP(-84, 40), az: 0, el: 58, dist: 80 }, lit: 'britain', look: {}, scene: 'na',
    fig: 'North America, 1754 and 1763',
  },
  {
    kicker: '2.2', title: 'The Proclamation of 1763', sub: 'a line along the mountains',
    body: `
      <p class="lede">With France gone, American Indian nations no longer had a European ally to play against the British.</p>
      <p>In 1763 an Ottawa leader, <b>Pontiac</b>, led nations of the Great Lakes in attacks on British forts. To keep peace and avoid another costly war, King George III issued the <b>Proclamation of 1763</b>: colonists were not to settle west of the Appalachian Mountains (the black line).</p>
      <p>The same line looked different from each side:</p>
      <ul class="rules">
        <li>To Native nations, it protected some of their homelands, for a while.</li>
        <li>To the British government, it was a cheap way to keep peace on the frontier.</li>
        <li>To colonists, especially land speculators and farmers who had fought for the Ohio valley, it took away the prize they had won. Many ignored it and moved west anyway.</li>
      </ul>`,
    cam: { target: NP(-82, 38), az: 0, el: 60, dist: 60 }, lit: 'proc', look: { proc: 1 }, scene: 'na',
    fig: 'The Proclamation Line of 1763',
  },
  {
    kicker: '2.3', title: 'No taxation without representation', sub: 'the Stamp Act and the Townshend Acts',
    body: `
      <p class="lede">Colonists said Parliament had no right to tax them, because they elected no members of Parliament.</p>
      <p>The <b>Stamp Act</b> (1765) taxed printed paper: newspapers, licenses, legal documents, even playing cards. Colonists protested. Delegates from ${M.STAMP.congress} colonies met in the <b>Stamp Act Congress</b>, the first time colonies acted together against a British law. Merchants agreed to a <b>boycott</b>, refusing to buy British goods. The Sons of Liberty frightened stamp sellers into quitting.</p>
      <p>Parliament repealed the Stamp Act in 1766, but in the <b>Declaratory Act</b> it said it could make laws for the colonies “in all cases whatsoever.” In 1767 the <b>Townshend Acts</b> taxed glass, lead, paint, paper and tea. The boycotts returned, and the <b>Daughters of Liberty</b> spun their own cloth, called homespun, instead of buying British cloth.</p>
      <table class="data"><tr><th>year</th><th>British acts</th></tr>${acts('act').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts - 4.5, 1.2, 0.4], az: 0, el: 22, dist: 40 }, lit: 'acts', look: {}, scene: 'acts',
    fig: 'Britain’s acts',
  },
  {
    kicker: '2.4', title: 'The Boston Massacre and the Tea Party', sub: '1770 and 1773',
    body: `
      <p class="lede">British troops were sent to Boston in 1768 to keep order. Tension grew.</p>
      <p>On ${M.MASSACRE.date}, a crowd threw snowballs and insults at soldiers on King Street. The soldiers fired, and ${M.MASSACRE.killed} colonists were killed, among them Crispus Attucks, a sailor of African and Native descent. Paul Revere’s engraving of the “Boston Massacre” spread anger through the colonies. Yet John Adams, a Patriot lawyer, defended the soldiers in court, because he believed everyone deserved a fair trial.</p>
      <p>In 1773 the <b>Tea Act</b> let the East India Company sell its tea cheaply in the colonies, with the tax still included. Colonists saw a trick to make them accept Parliament’s right to tax. On the night of ${M.TEA.date}, men disguised as Mohawk Indians boarded three ships at Boston and dumped ${M.TEA.chests} chests of tea into the harbor: the <b>Boston Tea Party</b>.</p>`,
    cam: { target: [ST.tea, 1.2, 0.4], az: 16, el: 26, dist: 58 }, lit: 'chests', look: {}, scene: 'tea',
    fig: 'Boston harbor, December 16, 1773',
  },
  {
    kicker: '2.5', title: 'The Intolerable Acts', sub: 'Britain punishes Boston, and the colonies unite',
    body: `
      <p class="lede">Parliament answered the Tea Party with laws so harsh that colonists called them the <b>Intolerable Acts</b> (1774).</p>
      <ul class="rules">
        <li>The port of Boston was closed until the tea was paid for.</li>
        <li>Massachusetts lost much of its self-government; town meetings were limited.</li>
        <li>British soldiers could be housed in colonists’ empty buildings.</li>
      </ul>
      <p>The acts were meant to isolate Boston. Instead, other colonies sent it food and support. <b>Committees of correspondence</b>, groups that wrote to each other across the colonies, spread the news.</p>
      <p>In September ${M.FCC.year}, delegates from ${M.FCC.colonies} of the 13 colonies (all but Georgia) met in Philadelphia as the <b>First Continental Congress</b>. They petitioned the king, agreed to boycott British goods, and urged colonists to train their militias.</p>
      <table class="data"><tr><th>year</th><th>colonists answer</th></tr>${acts('answer').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts + 4.5, 1.6, -0.2], az: 0, el: 22, dist: 40 }, lit: 'answers', look: {}, scene: 'acts',
    fig: 'The colonists’ answers',
  },
  {
    kicker: '2.6', title: 'Lexington and Concord', sub: M.ROAD.date,
    body: `
      <p class="lede">The war began when British soldiers marched out of Boston to seize the militia’s weapons at Concord.</p>
      <p>On the night of April 18, 1775, Paul Revere and William Dawes rode to warn the towns that the British regulars were coming. At dawn on ${M.ROAD.date}, the regulars met militia on Lexington green. Shots were fired, and eight militiamen were killed. At Concord’s North Bridge, the militia fired back and the British turned for Boston. All the way back, militia from the towns around fired on them from behind trees and walls.</p>
      <p>Decades later the poet Ralph Waldo Emerson called the first shot at Concord “the shot heard round the world.”</p>
      <p>On ${M.ROAD.second}, the <b>Second Continental Congress</b> met. It made George Washington commander of a new Continental Army. On ${M.ROAD.bunker}, at the Battle of Bunker Hill, colonists showed they could stand against British regulars. The colonies were at war, though most still hoped to make peace with the king.</p>`,
    cam: { target: [ST.road, 0.4, 0.6], az: 0, el: 34, dist: 54 }, lit: 'regulars', look: {}, scene: 'road',
    fig: 'The road to Concord, April 19, 1775',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  na: { text: 'North America as paper relief: who claimed the land, before and after the war.', facts: s => [['year', `${yr(M.warYear(s.c))}`]] },
  britain: { text: 'British North America: the thirteen colonies, Nova Scotia and Hudson’s Bay; after the war, Canada and the land to the Mississippi.', facts: () => [['debt before the war', `about £${M.DEBT.before} million`], ['debt after', `about £${M.DEBT.after} million`]] },
  france: { text: 'New France and Louisiana: few settlers, many forts and trading posts, many Native allies.', facts: () => [['lost', `all of its mainland land, ${M.WAR.paris}`]] },
  spain: { text: 'Spanish America. Spain lost Florida to Britain in 1763 but gained Louisiana west of the Mississippi.', facts: () => [] },
  proc: { text: 'The Proclamation Line of 1763, along the Appalachian divide: no colonial settlement beyond it.', facts: () => [['issued by', 'King George III'], ['year', `${M.WAR.proclamation}`]] },
  battles: { text: 'Battles of the French and Indian War, from Washington’s surrender to the fall of Montreal.', facts: () => [] },
  timeline: { text: 'A timeline from 1763 to 1776, one tick a year.', facts: s => [['year', `${yr(M.tlYear(s.c))}`], ['latest', M.lastAct(s.c)?.[1] ?? '']] },
  acts: { text: 'Britain’s acts: laws and measures made in London for the colonies, and its soldiers in Boston.', facts: s => [['so far', `${M.count(s.c, 'act')} of ${acts('act').length}`]] },
  answers: { text: 'The colonists’ answers: petitions, boycotts, congresses and crowds.', facts: s => [['so far', `${M.count(s.c, 'answer')} of ${acts('answer').length}`]] },
  harbor: { text: 'Griffin’s Wharf, Boston, where the three tea ships were tied up.', facts: () => [['date', M.TEA.date]] },
  ships: { text: `The tea ships: the ${M.TEA.ships.join(', the ')}.`, facts: () => [['ships', `${M.TEA.ships.length}`]] },
  chests: { text: 'Chests of East India Company tea, smashed open and dumped into the harbor.', facts: s => [['dumped so far', `${M.dumped(s.c)}`], ['in all', `${M.TEA.chests}`]] },
  road: { text: 'The road from Boston west to Lexington and Concord.', facts: s => [['now', M.roadStep(s.c)]] },
  towns: { text: 'Boston, Lexington and Concord, Massachusetts.', facts: () => [] },
  regulars: { text: 'The British regulars, sent to seize the militia’s weapons and powder at Concord.', facts: s => [['now', M.roadStep(s.c)]] },
  militia: { text: 'Militia and minutemen, citizen soldiers from the towns, ready at a minute’s warning.', facts: () => [['date', M.ROAD.date]] },
};
