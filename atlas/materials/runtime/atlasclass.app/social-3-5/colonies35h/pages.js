// Exploration and the thirteen colonies, page by page: text on the left; for the figure the camera, the one lit thing
// and which scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const S = n => M.SETTLE.find(s => s[0] === n);
const COLCAM = { target: at('cols', -77, 38.2), az: 0, el: 60, dist: 76 };

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Exploration and the thirteen colonies', sub: 'sailing west, and settling the coast',
    body: `
      <p class="lede">In ${M.FIRST}, English colonists built a fort at Jamestown, Virginia. By ${M.LAST}, England had ${M.COLONIES.length} colonies along the Atlantic coast.</p>
      <p>A <b>colony</b> is a settlement ruled by a faraway country. These colonies were ruled by England (later called Great Britain).</p>
      <p>The figure founds them one by one, in order. The colonies are drawn with today’s state lines, which came later.</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: 'The thirteen colonies, founded one by one',
  },
  {
    kicker: '4.1 · Grade 5', title: 'Why Europeans explored', sub: 'a faster way to Asia',
    body: `
      <p class="lede">In the 1400s, Europeans wanted spices, silk and gold from Asia. The trip over land was long, slow and costly.</p>
      <p>Sailors hoped to reach Asia by sea. New ships and tools, like the compass, helped them sail farther from land.</p>
      <p><b>Christopher Columbus</b> believed he could reach Asia by sailing west. Spain paid for his trip. His three ships, the ${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')}, left Spain on ${M.SAIL.left}. They stopped at the Canary Islands, then crossed the Atlantic.</p>
      <p>On ${M.SAIL.landfall}, they reached an island in the Bahamas. Columbus thought he was near Asia. He had reached the Americas, lands that Europeans did not know about, but where millions of people already lived.</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: 'Columbus’s first voyage, 1492',
  },
  {
    kicker: '4.2 · Grade 5', title: 'Spain, France and England', sub: 'three empires in North America',
    body: `
      <p class="lede">After Columbus, European countries raced to claim land in the Americas.</p>
      ${rows(['country', 'first lasting town', 'what it wanted'], [
        ['Spain', `${S('St. Augustine')[0]}, ${S('St. Augustine')[2]}`, 'gold and silver, and to spread its religion'],
        ['England', `${S('Jamestown')[0]}, ${S('Jamestown')[2]}`, 'land to farm, and riches to sell'],
        ['France', `${S('Quebec')[0]}, ${S('Quebec')[2]}`, 'furs, traded with Native nations'],
      ])}
      <p>St. Augustine, in Florida, is the oldest city founded by Europeans in what is now the United States. The Dutch also built a colony, New Netherland, which England took in 1664 and renamed New York.</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: 'Spain, England and France settle',
  },
  {
    kicker: '4.3 · Grade 5', title: 'Jamestown and Plymouth', sub: 'the first English colonies',
    body: `
      <p class="lede">In May ${M.JAMESTOWN.year}, about ${M.JAMESTOWN.colonists} English colonists built a fort on the James River in Virginia. They named it <b>Jamestown</b>.</p>
      <p>The first years were hard. Many colonists died from hunger and disease. The Powhatan people, who lived there, traded food with them, and sometimes fought them.</p>
      <p>Then colonists began growing <b>tobacco</b> to sell in England, and the colony grew. In ${M.JAMESTOWN.assembly}, Virginia’s colonists elected their own assembly to make laws. That same year, the first enslaved Africans were brought to Virginia.</p>
      <p>In ${M.PLYMOUTH.year}, the <b>Pilgrims</b> sailed on the <b>Mayflower</b>, with ${M.PLYMOUTH.passengers} passengers, and founded Plymouth in Massachusetts. Before landing, the men signed the <b>Mayflower Compact</b>, agreeing to make fair laws together. The Wampanoag people helped them learn to farm the land.</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: 'Jamestown: the fort, the ship and the tobacco',
  },
  {
    kicker: '4.4 · Grade 5', title: 'Three colonial regions', sub: 'how the land shaped each one',
    body: `
      <p class="lede">The colonies grew into three regions. Each region’s land and climate shaped how people lived.</p>
      ${rows(['region', 'land and climate', 'how people made a living'], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>In New England, towns held <b>town meetings</b> where men voted on local matters. Philadelphia, in the Middle Colonies, became the largest city.</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: 'New England, Middle and Southern Colonies',
  },
  {
    kicker: '4.5 · Grade 5', title: 'Slavery in the colonies', sub: 'people held in bondage',
    body: `
      <p class="lede"><b>Slavery</b> means people are owned by other people and forced to work without pay.</p>
      <p>Africans were captured, chained in ships and carried across the Atlantic. Many died on the way. Those who lived were sold to colonists. Their children were enslaved too.</p>
      <p>Slavery was legal in all thirteen colonies. Most enslaved people worked on Southern plantations.</p>
      ${rows(['year', 'people in the colonies', 'Black people'], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>By ${M.POP[2][0]}, about 1 in ${Math.round(1 / M.SHARE_1750)} people in the colonies was Black, and most of them were enslaved. Enslaved people resisted in many ways: they worked slowly, ran away, kept their own music and beliefs, and sometimes rose up.</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: 'People in the colonies, 1650–1750',
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: 'The Atlantic coast of North America, drawn with today’s state lines.', facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: 'The thirteen English colonies, each lit when it was founded.', facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: 'The three regions of the colonies.', facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: 'The Atlantic Ocean, between Europe and Africa and the Americas.', facts: () => [['crossed by Columbus', '1492']] },
  voyage: { text: 'Columbus’s route in 1492: Spain, the Canary Islands, then west across the Atlantic.', facts: s => [['left Spain', M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: 'North America, as three European empires began to claim it.', facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: 'New Spain: Mexico, and Florida to the north.', facts: () => [['first town', 'St. Augustine, 1565']] },
  france: { text: 'New France: along the St. Lawrence River.', facts: () => [['first town', 'Quebec, 1608']] },
  england: { text: 'English Virginia, and later the other colonies along the coast.', facts: () => [['first town', 'Jamestown, 1607']] },
  fort: { text: 'James Fort: a triangle of tall wooden posts beside the James River.', facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: 'The colonists came on three small ships.', facts: () => [['arrived', 'May 1607']] },
  tobacco: { text: 'Tobacco, sold in England, made Virginia rich and drove its need for workers.', facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: 'The Powhatan people had lived here long before the English came.', facts: () => [['homes', 'bark-covered houses']] },
  chart: { text: 'How many people lived in the colonies.', facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: 'Everyone living in the thirteen colonies (Native nations not counted).', facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: 'Black people in the colonies. Most were enslaved.', facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
