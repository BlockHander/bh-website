// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const list = r => M.inRegion(r).map(c => `${c[0]} (${c[2]})`).join(', ');
const ALL = { ne: 1, mid: 1, ches: 1, south: 1 };

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'The thirteen colonies', sub: `${M.COLONIES[0][2]}–${M.COLONIES[12][2]}`,
    body: `
      <p class="lede">Between ${M.COLONIES[0][2]} and ${M.COLONIES[12][2]}, England planted thirteen colonies along the Atlantic coast of North America.</p>
      <p>In the figure the years run from ${M.FOUND.y0} to ${M.FOUND.y1}. Each colony rises when it is founded, and a pin marks its first town. The colonies are drawn with today’s state lines, so Maine is part of Massachusetts and West Virginia part of Virginia, as they were then.</p>
      <p>The land was not empty. Millions of American Indians lived in North America, in hundreds of nations, and the colonies grew on their homelands, by trade, by treaty and by war.</p>
      <p>Historians group the colonies into regions. Each had its own land, climate, people and way of making a living:</p>
      <ul class="rules">
        <li><b>New England:</b> ${list('ne')}.</li>
        <li><b>The Middle Colonies:</b> ${list('mid')}.</li>
        <li><b>The Southern Colonies:</b> the Chesapeake, ${list('ches')}; and farther south, ${list('south')}.</li>
      </ul>`,
    cam: { target: EP(-77.5, 38.5), az: 0, el: 60, dist: 70 }, lit: 'ches', look: ALL, scene: 'map',
    fig: 'The thirteen colonies, founded',
  },
  {
    kicker: '1.1', title: 'Jamestown and the Chesapeake', sub: 'tobacco, the first assembly, and slavery',
    body: `
      <p class="lede">The first lasting English colony was Jamestown, Virginia, founded in May ${M.JAMES.year}.</p>
      <p>${M.JAMES.settlers} men and boys landed. They had come to find gold and get rich, not to farm. Many died of disease and hunger, and the colony survived its first years only with food traded, or taken, from the Powhatan people.</p>
      <p><b>Tobacco</b> saved it. John Rolfe shipped his first crop in ${M.JAMES.tobacco}, and tobacco sold well in England. Planters wanted more land and more workers. At first most workers were <b>indentured servants</b>, who worked for several years to pay for their passage.</p>
      <p>${M.JAMES.burgesses} was a turning point in two ways:</p>
      <ul class="rules">
        <li>The <b>House of Burgesses</b> met, the first elected assembly in the English colonies. Self-government began here.</li>
        <li>The first recorded Africans arrived in English Virginia. Over the next decades, slavery became law, and enslaved Africans replaced servants as the main workers on Chesapeake plantations.</li>
      </ul>
      <p>Maryland, founded in ${M.COLONIES[3][2]}, was a refuge for English Catholics. Its Toleration Act of 1649 protected the worship of all Christians.</p>`,
    cam: { target: EP(-77.5, 38), az: 0, el: 58, dist: 44 }, lit: 'ches', look: { ches: 1 }, scene: 'map',
    fig: 'The Chesapeake: Virginia and Maryland',
  },
  {
    kicker: '1.2', title: 'New England', sub: 'Pilgrims, Puritans and town meetings',
    body: `
      <p class="lede">New England was settled by families who came for religious reasons.</p>
      <p>The <b>Pilgrims</b> wanted to separate from the Church of England. In ${M.NE.compact}, ${M.NE.passengers} passengers sailed on the <i>Mayflower</i>. Before landing at Plymouth, ${M.NE.signers} men signed the <b>Mayflower Compact</b>, an agreement to make fair laws and obey them. It is an early example of people agreeing to govern themselves.</p>
      <p>The <b>Puritans</b> wanted to purify the church from within. Beginning in ${M.NE.bay}, thousands settled the Massachusetts Bay Colony. Each town ran its own affairs in a <b>town meeting</b>, and towns built schools so children could read the Bible. Harvard College opened in ${M.NE.harvard}.</p>
      <p>Not everyone agreed with the Puritan leaders. <b>Roger Williams</b> was banished and founded Providence, Rhode Island, in ${M.COLONIES[5][2]}, where church and government were kept apart. Anne Hutchinson was banished too.</p>
      <p>The soil was rocky and the winters long, so New Englanders lived by small farms, fishing, lumber, shipbuilding and trade.</p>`,
    cam: { target: EP(-71.5, 43), az: 0, el: 58, dist: 40 }, lit: 'ne', look: { ne: 1 }, scene: 'map',
    fig: 'New England',
  },
  {
    kicker: '1.3', title: 'The Middle Colonies', sub: 'many peoples, many faiths, much wheat',
    body: `
      <p class="lede">The Middle Colonies were the most mixed of the three regions.</p>
      <p>The Dutch founded New Netherland on the Hudson River. When the English took it in ${M.MID.taken}, it became New York and New Jersey. Swedes had settled Delaware. Germans, Scots-Irish, Dutch, English and Africans, free and enslaved, lived side by side.</p>
      <p><b>William Penn</b>, a Quaker, received Pennsylvania in ${M.MID.penn}. He called it a “holy experiment”: settlers of any faith were welcome, and Penn bought land from the Lenape people by treaty. Philadelphia became the largest city in the colonies.</p>
      <p>Rich soil and a milder climate made the region the colonies’ <b>breadbasket</b>. Farmers grew wheat and corn and shipped flour from New York and Philadelphia.</p>
      <table class="data">
        <tr><th>region</th><th>land and climate</th><th>how people made a living</th></tr>
        <tr><td>New England</td><td>rocky soil, cold winters</td><td>small farms, fishing, ships, trade</td></tr>
        <tr><td>Middle</td><td>rich soil, milder</td><td>wheat and other grains, trade</td></tr>
        <tr><td>Southern</td><td>rich soil, long warm summers</td><td>plantations of tobacco, rice and indigo</td></tr>
      </table>`,
    cam: { target: EP(-75.5, 41), az: 0, el: 58, dist: 40 }, lit: 'mid', look: { mid: 1 }, scene: 'map',
    fig: 'The Middle Colonies',
  },
  {
    kicker: '1.4', title: 'The Southern Colonies', sub: 'plantations and enslaved labor',
    body: `
      <p class="lede">In the South, the warm climate and long growing season made <b>plantations</b> pay.</p>
      <p>The Carolinas were chartered in ${M.COLONIES[7][2]}. In South Carolina, planters grew <b>rice</b> and <b>indigo</b> (a blue dye) with the labor of enslaved Africans, many of whom already knew how to grow rice in West Africa. By the early 1700s, enslaved people outnumbered free colonists there. In 1739, in the Stono Rebellion, enslaved people rose up and marched south toward freedom in Spanish Florida before they were stopped.</p>
      <p><b>Georgia</b>, the last colony, was chartered in ${M.COLONIES[12][2]}. James Oglethorpe planned it as a fresh start for poor English people and as a buffer between South Carolina and Spanish Florida. It banned slavery at first, then allowed it in 1751.</p>
      <p>Slavery was legal in all thirteen colonies. But it was the base of the Southern economy, and the region’s wealthiest people were planters who owned many enslaved workers.</p>`,
    cam: { target: EP(-80.5, 34), az: 0, el: 58, dist: 46 }, lit: 'south', look: { south: 1 }, scene: 'map',
    fig: 'The Carolinas and Georgia',
  },
  {
    kicker: '1.5', title: 'The Middle Passage', sub: 'the Atlantic slave trade',
    body: `
      <p class="lede">Enslaved Africans were carried across the Atlantic in the <b>Middle Passage</b>, the middle leg of a triangle of trade.</p>
      <p>From ${M.SLAVE.from} to ${M.SLAVE.to}, about ${M.SLAVE.embarked} million Africans were forced onto slave ships. About ${M.SLAVE.landed} million survived the voyage; about ${M.pctLost()}% died at sea, of disease, hunger and cruelty in crowded holds.</p>
      <p>Most were taken to the Caribbean and Brazil. About ${k(M.SLAVE.mainland)} were carried directly to mainland North America. There, the enslaved population grew mostly through births, and slavery passed from parents to children.</p>
      <p>Enslaved Africans kept parts of their cultures alive: music, foods, stories and faith. They resisted by working slowly, running away and, sometimes, rebelling.</p>
      <p>The red route is the Middle Passage, from West Africa to the West Indies.</p>`,
    cam: { target: AP(-38, 26), az: 0, el: 58, dist: 82 }, lit: 'passage', look: {}, scene: 'trade',
    fig: 'The Middle Passage',
  },
  {
    kicker: '1.6', title: 'Trade and self-government', sub: 'mercantilism, and the colonies running their own affairs',
    body: `
      <p class="lede">England believed colonies existed to make the home country rich.</p>
      <p>This idea is called <b>mercantilism</b>. Colonies sent raw materials (tobacco, rice, furs, lumber) to England, and bought England’s manufactured goods (cloth, tools). The <b>Navigation Acts</b>, from 1651 on, said many colonial goods could be shipped only to England, on English or colonial ships.</p>
      <p>New England merchants also sailed a <b>triangle trade</b>: rum to West Africa, enslaved Africans to the West Indies, and sugar and molasses back to New England to make more rum.</p>
      <p>England was far away, and it often did not enforce its trade laws strictly. Historians call this <b>salutary neglect</b>. Meanwhile each colony elected an <b>assembly</b> that passed laws and voted taxes, as the House of Burgesses and New England’s town meetings did. Only some colonists could vote, usually white men who owned property. Still, colonists grew used to governing themselves, and that habit mattered when Britain tried to tighten its control.</p>`,
    cam: { target: AP(-40, 32), az: 0, el: 58, dist: 86 }, lit: 'england', look: {}, scene: 'trade',
    fig: 'The trade routes of the colonies',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const reg = r => ({ text: `${M.REGIONS[r][0].toUpperCase()}${M.REGIONS[r].slice(1)}: ${M.inRegion(r).map(c => c[0]).join(', ')}.`, facts: s => M.inRegion(r).map(c => [c[0], M.foundYear(s.c) >= c[2] ? `founded ${c[2]}` : `not yet (${c[2]})`]) });
export const PLATES = {
  land: { text: 'The Atlantic coast of North America, as paper relief. The colonies are drawn with today’s state lines.', facts: s => [['year', `${Math.floor(M.foundYear(s.c))}`], ['colonies founded', `${M.foundedBy(M.foundYear(s.c))} of 13`]] },
  ne: reg('ne'), mid: reg('mid'), ches: reg('ches'), south: reg('south'),
  atlantic: { text: 'The Atlantic world: the colonies traded with England, the West Indies and West Africa.', facts: () => [] },
  passage: { text: 'The Middle Passage: enslaved Africans carried from West Africa to the Americas.', facts: () => [['forced aboard, 1501–1866', `about ${M.SLAVE.embarked} million`], ['survived the voyage', `about ${M.SLAVE.landed} million`], ['to mainland North America', `about ${k(M.SLAVE.mainland)}`]] },
  triangle: { text: 'The triangle trade: rum to Africa, enslaved people to the West Indies, molasses to New England.', facts: s => [['leg now sailing', `${M.legOn(s.c)} of 3`]] },
  england: { text: 'Mercantilism: raw goods to England, manufactured goods back to the colonies.', facts: () => [['to England', 'tobacco, rice, furs, lumber'], ['to the colonies', 'cloth, tools, other goods']] },
};
