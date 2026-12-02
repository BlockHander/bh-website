// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'The Constitution', sub: '1781–1790',
    body: `
      <p class="lede">The Constitution, written in 1787, still governs the United States. It is the oldest written national constitution in use today.</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>Its first words, “We the People,” say where the government’s power comes from. The rest divides that power: among three branches, which check one another (the halls and the red arrow), and between the national government and the states.</p>
      <p>This chapter starts with the plan of government that came before it, and why it failed.</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: 'Three branches, and the checks between them',
  },
  {
    kicker: '4.1', title: 'The Articles of Confederation', sub: 'a weak national government, 1781–1789',
    body: `
      <p class="lede">The first national government was set up by the <b>Articles of Confederation</b>, in force from ${M.ART.inForce}.</p>
      <p>Americans had just fought a war against a strong central government, so they made the new one weak on purpose. There was one house of Congress, and each state had <b>one vote</b>, whatever its size. There was no president to carry out laws and no national courts.</p>
      <p>The figure shows two votes. A major law needed ${M.ART.pass} of the ${M.ART.states} states, so a few states could block it. Changing the Articles needed all ${M.ART.amend}: when Rhode Island said no to a national tax on imports, the change failed.</p>
      <table class="data"><tr><th>under the Articles, Congress could not</th><th>so</th></tr>
        ${row('collect taxes', 'it could only ask the states for money, and they often paid little')}
        ${row('control trade between states', 'states taxed each other’s goods')}
        ${row('force states to obey its laws', 'its laws were often ignored')}</table>
      <p>The Articles did one big thing well: the <b>Northwest Ordinance</b> (${M.ART.nwo}) set up a way for western territories to become equal states, and banned slavery there.</p>
      <p>In ${M.ART.shays}, farmers in Massachusetts, deep in debt, closed courts to stop them taking their farms: <b>Shays’ Rebellion</b>. Congress had no army to help. Leaders like George Washington and James Madison decided the national government had to be stronger.</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: 'Thirteen states, one vote each',
  },
  {
    kicker: '4.2', title: 'The Constitutional Convention', sub: 'the Great Compromise, 1787',
    body: `
      <p class="lede">From ${M.CONV.opened}, ${M.CONV.delegates} delegates met in Philadelphia. They had been sent to fix the Articles. Instead they wrote a new constitution.</p>
      <p>George Washington presided. James Madison of Virginia planned so much of it that he is called the “Father of the Constitution.” The hardest question was how the states would be represented in Congress:</p>
      <ul class="rules">
        <li>The <b>Virginia Plan</b>: two houses, both based on population. Big states liked it.</li>
        <li>The <b>New Jersey Plan</b>: one house, one vote per state, as under the Articles. Small states liked it.</li>
        <li>The <b>Great Compromise</b> (or Connecticut Compromise): two houses. In the <b>House of Representatives</b>, seats depend on population. In the <b>Senate</b>, every state has two senators.</li>
      </ul>
      <p>The figure shows each plan in turn, using the House seats the Constitution gave each state until the first census: ${M.HOUSE} in the House, and ${M.SENATE} in the Senate. Virginia had ${M.STATES[9][2]} representatives; Delaware had ${M.STATES[7][2]}. In the Senate, each had 2.</p>
      <p>On ${M.CONV.signed}, ${M.CONV.signers} delegates signed the Constitution.</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: 'Congress under three plans',
  },
  {
    kicker: '4.3', title: 'Compromises over slavery', sub: 'three-fifths, the slave trade, and fugitives',
    body: `
      <p class="lede">The delegates also bargained over slavery. The word “slavery” does not appear in the original Constitution, but it shaped three of its rules.</p>
      <ul class="rules">
        <li><b>The Three-Fifths Compromise.</b> Southern states wanted enslaved people counted when seats in the House were shared out, to gain more seats; Northern states did not. They agreed to count ${M.FIFTHS.counted} of every ${M.FIFTHS.of} enslaved people. Enslaved people had no vote, but the count gave the slave states more power in Congress.</li>
        <li><b>The slave trade.</b> Congress could not ban bringing enslaved people into the country before ${M.FIFTHS.tradeUntil}. (It banned the trade as soon as it could, from January 1, 1808.)</li>
        <li><b>Fugitives.</b> People who escaped slavery to another state had to be returned.</li>
      </ul>
      <p>Many delegates disliked slavery, and some hoped it would die out. But they feared the Southern states would refuse to join a union that threatened it. These compromises kept the states together, and left the question of slavery for later Americans to fight over.</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: 'Seats in the House',
  },
  {
    kicker: '4.4', title: 'Separation of powers', sub: 'three branches',
    body: `
      <p class="lede">The Constitution divides the national government’s power among three branches, so no one person or group holds all of it.</p>
      <table class="data"><tr><th>branch</th><th>who</th><th>job</th><th>article</th></tr>
        ${row('legislative', 'Congress: the House and the Senate', 'makes the laws', 'I')}
        ${row('executive', 'the president', 'carries out and enforces the laws', 'II')}
        ${row('judicial', 'the Supreme Court and lower courts', 'decides what laws mean and settles disputes', 'III')}</table>
      <p>The idea came from the French writer Montesquieu, who argued that liberty is safest when the powers of government are separated. The framers had seen what one ruler with all the power could do: they had just fought a war against a king.</p>
      <p>Each branch is chosen a different way: representatives by the voters every two years, senators every six years (by state legislatures until 1913), the president every four years through the Electoral College, and judges by the president with the Senate’s approval, to serve during good behavior.</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: 'The three branches',
  },
  {
    kicker: '4.5', title: 'Checks and balances', sub: 'each branch can limit the others',
    body: `
      <p class="lede">Separating the powers was not enough. The framers also gave each branch ways to <b>check</b>, or limit, the others, so that their power stays in <b>balance</b>.</p>
      <p>Watch the red arrow pass from branch to branch:</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>A veto override is hard on purpose. Today the House has ${M.OVERRIDE.house} members and the Senate ${M.OVERRIDE.senate}, so overriding a veto takes ${M.need(M.OVERRIDE.house)} votes in the House and ${M.need(M.OVERRIDE.senate)} in the Senate (if every member votes).</p>
      <p>The courts’ power to rule a law unconstitutional, <b>judicial review</b>, is not written in the Constitution. The Supreme Court claimed it in <i>Marbury v. Madison</i> in 1803 (chapter 6).</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: 'Checks and balances',
  },
  {
    kicker: '4.6', title: 'Federalism', sub: 'power shared between the nation and the states',
    body: `
      <p class="lede">The Constitution also divides power between the national government and the state governments. This is called <b>federalism</b>.</p>
      <ul class="rules">
        <li><b>Delegated powers</b> belong to the national government: ${M.POWERS.national.join(', ')}.</li>
        <li><b>Reserved powers</b> belong to the states: ${M.POWERS.state.join(', ')}. The Tenth Amendment says powers not given to the nation are reserved to the states or the people.</li>
        <li><b>Concurrent powers</b> are shared by both: ${M.POWERS.shared.join(', ')}.</li>
      </ul>
      <p>When a state law conflicts with the Constitution or a national law, the national law wins. Article VI calls the Constitution and national laws “the supreme Law of the Land.” This is the <b>supremacy clause</b>.</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: 'National, shared and state powers',
  },
  {
    kicker: '4.7', title: 'Ratification', sub: 'Federalists and Anti-Federalists, 1787–1790',
    body: `
      <p class="lede">The Constitution would take effect when ${M.NEEDED} of the 13 states ratified (approved) it, each in a special convention.</p>
      <p>Americans argued about it for months. <b>Federalists</b> supported it: the nation needed a stronger government to survive. Alexander Hamilton, James Madison and John Jay wrote ${M.FEDERALIST} newspaper essays defending it, now called <i>The Federalist Papers</i>. <b>Anti-Federalists</b>, like Patrick Henry, feared a strong national government would crush the states and the people’s liberties. Above all, they objected that it had no <b>bill of rights</b>.</p>
      <p>Delaware ratified first, on ${M.RATIFY[0][1]}. New Hampshire was the ninth, on ${M.RATIFY[8][1]}, and the Constitution took effect. But Virginia and New York, large and powerful, were still deciding; they ratified after Federalists promised to add a bill of rights. Rhode Island was last, on ${M.RATIFY[12][1]}.</p>
      <p>Watch the states turn red as each ratifies.</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: 'Ratification, state by state',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: 'Congress, the legislative branch (Article I): the House and the Senate make the laws.', facts: () => [['House today', `${M.OVERRIDE.house} members`], ['Senate today', `${M.OVERRIDE.senate} members`]] },
  executive: { text: 'The president, the executive branch (Article II): carries out the laws and commands the military.', facts: () => [['term', '4 years']] },
  judicial: { text: 'The Supreme Court, the judicial branch (Article III): decides cases about what the laws and the Constitution mean.', facts: () => [['judges serve', 'during good behavior']] },
  checks: { text: 'Checks and balances: each branch can limit the other two.', facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: 'The Confederation Congress: one house, one vote per state.', facts: () => [['major laws need', `${M.ART.pass} of ${M.ART.states}`], ['changes need', `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: 'The thirteen states, equal under the Articles whatever their size.', facts: s => { const v = M.vote(s.c); return [['voting on', v.half ? 'an amendment' : 'a major law'], ['yes', `${v.yes} of ${v.need} needed`]]; } },
  chamber: { text: 'The thirteen states, north to south, as the Constitution lists them.', facts: s => [['plan shown', M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: 'The House of Representatives: seats by population.', facts: () => [['first House', `${M.HOUSE} seats`], ['Virginia', `${M.STATES[9][2]}`], ['Delaware', `${M.STATES[7][2]}`]] },
  senate: { text: 'The Senate: two senators from every state.', facts: () => [['first Senate', `${M.SENATE} seats`]] },
  national: { text: 'Delegated powers, held by the national government.', facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: 'Reserved powers, held by the states.', facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: 'Concurrent powers, held by both.', facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: 'The thirteen states. Each held a convention to vote on the Constitution.', facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: 'States that have ratified the Constitution.', facts: s => [['so far', `${M.ratifiedBy(M.ratYear(s.c))} of 13`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: 'States still deciding.', facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};
