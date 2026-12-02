// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The American Revolution', sub: 'from a tax on tea to a new nation',
    body: `
      <p class="lede">In ${M.FROM}, the thirteen colonies were proud to be British. By ${M.TO}, they were a new, independent country: the United States of America.</p>
      <p>A <b>revolution</b> is a big change, often a fight to replace a government. The timeline shows the steps, one after another.</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: 'The road to independence, 1754–1783',
  },
  {
    kicker: '5.1 · Grade 5', title: 'The French and Indian War', sub: 'Britain wins, and needs money',
    body: `
      <p class="lede">From ${M.WAR.from} to ${M.WAR.to}, Britain and France fought over North America. Many Native nations fought too, most of them beside the French.</p>
      <p>Britain won. France gave up Canada and its land east of the Mississippi River to Britain, and its land west of the river to Spain.</p>
      <p>The war cost Britain a great deal of money. To keep peace with Native nations, the king also drew the <b>Proclamation Line of 1763</b> along the Appalachian Mountains and told colonists not to settle west of it. Many colonists were angry.</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: 'North America before and after the war',
  },
  {
    kicker: '5.2 · Grade 5', title: 'Taxes and protest', sub: '“no taxation without representation”',
    body: `
      <p class="lede">To pay for the war, Parliament, Britain’s lawmakers, taxed the colonies.</p>
      ${rows(['year', 'law', 'what it taxed'], M.TAXES)}
      <p>The colonists had no representatives in Parliament. They said only their own elected assemblies could tax them: “no taxation without representation.” Many <b>boycotted</b>, or refused to buy, British goods.</p>
      <p>On ${M.MASSACRE.date}, British soldiers fired into a crowd in Boston and killed ${M.MASSACRE.killed} people: the <b>Boston Massacre</b>. On ${M.PARTY.date}, colonists boarded three ships and dumped ${M.PARTY.chests} chests of tea into Boston Harbor: the <b>Boston Tea Party</b>. Britain closed the harbor in return.</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: 'The Boston Tea Party, 1773',
  },
  {
    kicker: '5.3 · Grade 5', title: 'The war begins', sub: 'Lexington and Concord',
    body: `
      <p class="lede">On ${M.BATTLE.date}, British soldiers marched from Boston to Concord to seize the colonists’ guns and gunpowder.</p>
      <p>Riders, including Paul Revere, warned the countryside the night before. Colonial <b>militia</b>, called minutemen, met the soldiers at Lexington and then at Concord. Shots were fired, and the British marched back to Boston under fire the whole way.</p>
      <p>The American Revolution had begun. The Second Continental Congress, leaders from the colonies, chose <b>George Washington</b> to lead a new Continental Army.</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: 'The march to Concord and back',
  },
  {
    kicker: '5.4 · Grade 5', title: 'The Declaration of Independence', sub: `${M.DECL.date}`,
    body: `
      <p class="lede">On ${M.DECL.date}, the Continental Congress in ${M.DECL.place} adopted the <b>Declaration of Independence</b>. It said the colonies were now free and independent states.</p>
      <p>${M.DECL.author} wrote most of it. Its most famous words are:</p>
      <blockquote>“${M.QUOTE}”</blockquote>
      <p>It listed the king’s wrongs against the colonies. ${M.DECL.signers} men signed it.</p>
      <p>At the time, “all men” did not truly include everyone. Enslaved people, women and Native Americans did not get these rights. People have worked ever since to make the promise true for all.</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: 'The Declaration, and its signatures',
  },
  {
    kicker: '5.5 · Grade 5', title: 'Winning independence', sub: 'Saratoga, Valley Forge and Yorktown',
    body: `
      <p class="lede">The war lasted eight years. The Continental Army was smaller and poorer than Britain’s, but it did not give up.</p>
      <ul class="rules">
        <li><b>Saratoga, ${M.WIN.saratoga}</b>: an American victory. It convinced France to join the war on the American side in ${M.WIN.france}.</li>
        <li><b>Valley Forge</b>: Washington’s army spent the cold winter of 1777–78 there, hungry, and trained to fight better.</li>
        <li><b>Yorktown</b>: the American and French armies trapped a British army, and a French fleet kept British ships away. It surrendered on ${M.WIN.yorktown}.</li>
      </ul>
      <p>In the <b>Treaty of Paris</b>, signed ${M.WIN.treaty}, Britain recognized the United States. Its land reached west to the Mississippi River.</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: 'The United States in 1783',
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: 'A timeline puts events in the order they happened.', facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: 'Each post is an event on the road to independence.', facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', 'before 1754']]; } },
  namap: { text: 'North America, as the war changed who claimed it.', facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: 'British land: the colonies, then Canada and the land east of the Mississippi.', facts: () => [['won', String(M.WAR.to)]] },
  france: { text: 'France’s land, all given up in 1763.', facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: 'Spain received Louisiana, west of the Mississippi.', facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: 'The Proclamation Line of 1763: no colonists west of the Appalachians.', facts: () => [['drawn', '1763']] },
  harbor: { text: 'Boston Harbor, where the tea ships were tied up.', facts: () => [['date', M.PARTY.date]] },
  teaship: { text: 'One of the three tea ships boarded that night.', facts: () => [['ships', '3']] },
  tea: { text: `Chests of taxed tea, thrown overboard: ${M.PARTY.chests} in all.`, facts: s => [['shown over the side', `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ['in all', String(M.PARTY.chests)]] },
  patriots: { text: 'The Sons of Liberty, colonists who protested British taxes.', facts: () => [['protest', 'the Tea Act']] },
  road: { text: 'The road from Boston west to Lexington and Concord.', facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: 'British soldiers, called redcoats for their uniforms.', facts: s => [['marching', M.U(c(s)) < 0.5 ? 'out to Concord' : 'back to Boston']] },
  militia: { text: 'Colonial militia: farmers and townspeople trained to fight.', facts: () => [['towns', 'Lexington, Concord']] },
  declaration: { text: 'The Declaration of Independence: the colonies are free and independent states.', facts: () => [['adopted', M.DECL.date], ['written mostly by', M.DECL.author]] },
  signers: { text: `The signatures fill in, ${M.DECL.signers} in all.`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: 'Documents were written with quill pens and ink.', facts: () => [['place', M.DECL.place]] },
  usmap: { text: 'North America after the war.', facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: 'The United States in 1783: from the Atlantic to the Mississippi.', facts: () => [['west edge', 'the Mississippi River'], ['states', '13']] },
  yorktown: { text: 'Yorktown, where the last big battle ended.', facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: 'French warships kept the British navy from rescuing its army.', facts: () => [['ally', `France, from ${M.WIN.france}`]] },
};
