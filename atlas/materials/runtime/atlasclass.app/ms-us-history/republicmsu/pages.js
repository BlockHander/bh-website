// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAPCAM = { target: NP(-98, 39), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'The early republic', sub: '1789–1825',
    body: `
      <p class="lede">The Constitution was a plan on paper. The first presidents had to make it work, and they doubled the size of the nation along the way.</p>
      <p>In the figure, the land in red is the <b>Louisiana Purchase</b> of 1803; the black line is the route of Lewis and Clark to the Pacific.</p>
      <table class="data"><tr><th>president</th><th>years</th><th>party</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: 'The Louisiana Purchase and Lewis and Clark',
  },
  {
    kicker: '6.1', title: 'Washington sets the precedents', sub: '1789–1797',
    body: `
      <p class="lede">George Washington took the oath of office on ${M.INAUG.date}, in ${M.INAUG.city}. Everything he did set a <b>precedent</b>, an example for later presidents.</p>
      <ul class="rules">
        <li><b>The cabinet.</b> The Constitution does not mention one. Washington chose department heads to advise him: ${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}.</li>
        <li><b>Enforcing the law.</b> In ${M.WHISKEY}, farmers in western Pennsylvania rebelled against a tax on whiskey. Washington led militia to end the <b>Whiskey Rebellion</b>, showing that the new government could enforce its laws, as the old one under the Articles could not.</li>
        <li><b>Two terms.</b> He stepped down after two terms. Every president followed his example until Franklin Roosevelt; the 22nd Amendment (1951) made it the law.</li>
      </ul>
      <p>In his <b>Farewell Address</b> (${M.FAREWELL}), Washington warned Americans against bitter political parties and against permanent alliances with foreign nations.</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: 'Washington and his cabinet',
  },
  {
    kicker: '6.2', title: 'Hamilton, Jefferson and the first parties', sub: 'two visions of the nation',
    body: `
      <p class="lede">Washington’s warning came too late: his own cabinet had split into the first political parties.</p>
      <table class="data"><tr><th></th><th>Federalists</th><th>Democratic-Republicans</th></tr>
        ${row('leader', 'Alexander Hamilton', 'Thomas Jefferson')}
        ${row('national government', 'strong', 'limited; more power to the states')}
        ${row('reading the Constitution', '<b>loose</b>: Congress may do what is “necessary and proper”', '<b>strict</b>: only what it plainly allows')}
        ${row('the economy', 'trade, banks and manufacturing', 'farmers and the land')}
        ${row('support strongest in', 'New England and the cities', 'the South and the West')}</table>
      <p>Hamilton’s plan had the national government pay the states’ war debts and create a <b>national bank</b> (${M.BANK}). Jefferson argued the Constitution gave Congress no power to charter a bank.</p>
      <p>In the election of 1800, Jefferson defeated President John Adams, a Federalist, and power passed peacefully from one party to another. Jefferson called it the “Revolution of 1800.” The tablets show each president’s party: blue Federalist, red Democratic-Republican.</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: 'The first five presidents, by party',
  },
  {
    kicker: '6.3', title: 'Marbury v. Madison', sub: `judicial review, ${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">In 1803 the Supreme Court claimed the power to strike down a law that conflicts with the Constitution.</p>
      <p>William Marbury had been named a justice of the peace by President Adams in his last days in office, but his commission was never delivered. He asked the Supreme Court to order Jefferson’s secretary of state, James Madison, to deliver it.</p>
      <p>Chief Justice <b>John Marshall</b> ruled that Marbury deserved his commission, but that the part of the ${M.MARBURY.act} letting him bring his case straight to the Supreme Court went beyond what the Constitution allows. So that part of the law was void. Marshall wrote:</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>This power, <b>judicial review</b>, made the courts an equal branch, able to check Congress and the president. The figure shows it as scales: the Constitution outweighs any law that conflicts with it.</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: 'Judicial review',
  },
  {
    kicker: '6.4', title: 'The Louisiana Purchase', sub: 'and Lewis and Clark, 1803–1806',
    body: `
      <p class="lede">In 1803 the United States bought Louisiana from France and nearly doubled in size.</p>
      <p>Jefferson only wanted to buy New Orleans, the port where Western farmers shipped their crops down the Mississippi. But Napoleon, the ruler of France, needed money for war in Europe and offered all of Louisiana. The treaty was signed on ${M.LP.date}: about ${k(M.LP.sqmi)} square miles for $${k(M.LP.cost)}, roughly $${Math.round(M.perSqMi())} a square mile, or about ${Math.round(100 * M.perAcre())} cents an acre.</p>
      <p>Jefferson believed in a strict reading of the Constitution, which says nothing about buying land. He bought it anyway, deciding the chance was too good to miss.</p>
      <p>He sent <b>Meriwether Lewis</b> and <b>William Clark</b> to explore it. Their Corps of Discovery left on ${M.LC.left}, went up the Missouri River, crossed the Rocky Mountains with the help of <b>Sacagawea</b>, a Shoshone woman who interpreted, and reached the Pacific in ${M.LC.pacific}. They returned on ${M.LC.back} with maps, notes on plants and animals, and knowledge of the nations who lived there.</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: 'The route of Lewis and Clark',
  },
  {
    kicker: '6.5', title: 'The War of 1812', sub: '1812–1815',
    body: `
      <p class="lede">The United States went to war with Britain again on ${M.WAR.declared}.</p>
      <p><b>Causes.</b> At war with France, Britain stopped American ships and seized thousands of American sailors to serve in its navy (<b>impressment</b>). In the West, settlers blamed Britain for arming Native nations; the Shawnee leader <b>Tecumseh</b> was uniting nations to resist American expansion. “War Hawks” in Congress also hoped to take Canada.</p>
      <p><b>The war.</b> American attacks on Canada failed. The Americans won on Lake Erie and at the Thames, where Tecumseh was killed. On ${M.WAR.burned}, British troops burned Washington, D.C., including the White House. But Fort McHenry held at Baltimore, inspiring Francis Scott Key to write “The Star-Spangled Banner.”</p>
      <p><b>Results.</b> The Treaty of Ghent (${M.WAR.ghent}) changed no borders. Before the news arrived, Andrew Jackson won the Battle of New Orleans (${M.WAR.orleans}). Americans felt a new pride in their nation, and Native nations east of the Mississippi lost their British ally.</p>
      <p>Red pins are American victories, blue are British.</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: 'The War of 1812',
  },
  {
    kicker: '6.6', title: 'The Monroe Doctrine', sub: M.MONROE.date,
    body: `
      <p class="lede">After the war, Americans felt so united that the years of President James Monroe were called the “Era of Good Feelings.” The Federalist Party faded away.</p>
      <p>Meanwhile, most of Spain’s colonies in Latin America had won their independence. Monroe feared European powers would try to take them back. In his message to Congress on ${M.MONROE.date}, he declared that</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>In return, the United States would stay out of Europe’s wars. This <b>Monroe Doctrine</b> guided American foreign policy for the next century. At first, the US had no navy strong enough to enforce it; Britain’s navy, which also wanted Latin America open to trade, did.</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: 'The Americas and Europe, 1823',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: 'George Washington, president 1789–1797. He belonged to no party.', facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: 'The Federalists: a strong national government, a loose reading of the Constitution, trade and manufacturing.', facts: () => [['leader', 'Alexander Hamilton'], ['president', 'John Adams, 1797–1801']] },
  republicans: { text: 'The Democratic-Republicans: a limited national government, a strict reading of the Constitution, farmers.', facts: () => [['leader', 'Thomas Jefferson']] },
  cabinet: { text: 'Washington’s first cabinet: department heads who advised the president.', facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: 'The scales of justice: when a law and the Constitution conflict, the Constitution wins.', facts: () => [['case', 'Marbury v. Madison'], ['decided', M.MARBURY.date]] },
  constitution: { text: 'The Constitution, the supreme law.', facts: () => [['Chief Justice', M.MARBURY.chief]] },
  law: { text: `Section 13 of the ${M.MARBURY.act}, which the Court held went beyond the Constitution.`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: 'North America, as paper relief.', facts: () => [] },
  us1803: { text: 'The United States in 1803, from the Atlantic to the Mississippi.', facts: () => [] },
  purchase: { text: 'The Louisiana Purchase: bought from France in 1803.', facts: () => [['area', `about ${k(M.LP.sqmi)} sq mi`], ['price', `$${k(M.LP.cost)}`], ['per acre', `about ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: 'Lewis and Clark’s route, from near St. Louis to the Pacific.', facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: 'Battles of the War of 1812.', facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: 'The Atlantic world in 1823.', facts: () => [] },
  newnations: { text: 'The new nations of Latin America, independent of Spain and Portugal, and Haiti of France.', facts: () => [] },
  usa1823: { text: 'The United States, which warned Europe against new colonies in the Americas.', facts: () => [['message to Congress', M.MONROE.date]] },
  europe: { text: 'The European powers. The doctrine warned them away from new colonies in the Americas.', facts: () => [] },
};
