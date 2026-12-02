// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Westward expansion and reform', sub: '1820–1860',
    body: `
      <p class="lede">Between 1783 and 1853 the United States grew from the Atlantic to the Pacific.</p>
      <p>Watch the map: each new piece rises in red as it is added, then joins the rest in blue.</p>
      <table class="data"><tr><th>year</th><th>land</th><th>how</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>The growth came at a cost: Native nations were forced off their lands, and a war was fought with Mexico. At the same time, Americans built canals, factories and railroads, and reformers worked to change American society itself.</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: 'The United States grows, 1783–1853',
  },
  {
    kicker: '7.1', title: 'Jackson and Indian Removal', sub: 'the Trail of Tears',
    body: `
      <p class="lede">Andrew Jackson, elected in 1828, was the first president from the West, a hero to ordinary white farmers and workers. To American Indian nations in the Southeast, he was a disaster.</p>
      <p>The Cherokee, Creek, Choctaw, Chickasaw and Seminole held land that settlers and cotton planters wanted. The Cherokee had a written language, a newspaper and a constitution, and they turned to the courts. In <b>Worcester v. Georgia</b> (${M.REMOVAL.worcester}), the Supreme Court ruled that Georgia’s laws had no force in the Cherokee Nation. Jackson did not enforce the ruling.</p>
      <p>The <b>Indian Removal Act</b> (${M.REMOVAL.act}) let the president trade land in the West for the nations’ homelands. In ${M.REMOVAL.trail}, soldiers forced about ${k(M.REMOVAL.removed)} Cherokee from their homes into camps and then west to <b>Indian Territory</b>, in today’s Oklahoma. Historians estimate that about ${k(M.REMOVAL.died)} died of disease, cold and hunger. The Cherokee call it the <b>Trail of Tears</b>.</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: 'The Trail of Tears, 1838–1839',
  },
  {
    kicker: '7.2', title: 'Manifest Destiny', sub: 'Texas and Oregon',
    body: `
      <p class="lede">In 1845 a newspaper editor, John O’Sullivan, wrote that it was America’s “manifest destiny” to spread across the continent. Many Americans believed it.</p>
      <p><b>Texas.</b> Americans had settled in Mexican Texas, many bringing enslaved people. In ${M.WAR.alamo} they rebelled; after losing the Alamo, they won independence at San Jacinto. The Republic of Texas joined the United States in 1845.</p>
      <p><b>Oregon.</b> Thousands of families walked the <b>Oregon Trail</b>, about five months by wagon, to farm in the Northwest. Britain and the US had shared the Oregon Country; in 1846 they divided it at the 49th parallel.</p>
      <p>To believers, Manifest Destiny meant spreading democracy. To Mexicans and Native nations, it meant losing their land.</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: 'Texas (1845) and Oregon (1846)',
  },
  {
    kicker: '7.3', title: 'War with Mexico, and gold', sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">Mexico had never accepted Texas’s independence, and the two nations disagreed about its border.</p>
      <p>In ${M.WAR.from}, after fighting along the Rio Grande, the US declared war. American armies took California and New Mexico and captured Mexico City. Some Americans, like the young Abraham Lincoln, opposed the war as an excuse to grab land.</p>
      <p>In the <b>Treaty of Guadalupe Hidalgo</b> (${M.WAR.treaty}), Mexico gave up the <b>Mexican Cession</b>: California, Nevada, Utah and parts of four other states. The US paid $${M.WAR.paid} million. Counting Texas, Mexico lost about half its land. In 1853 the US bought a strip of southern Arizona and New Mexico, the <b>Gadsden Purchase</b>, for $${M.WAR.gadsden} million.</p>
      <p>Days before the treaty, on ${M.WAR.gold}, gold was found at Sutter’s Mill in California. In the <b>Gold Rush</b> of 1849, tens of thousands came from around the world. California became a state in ${M.WAR.ca}, raising a question that would tear the nation apart: would the new lands allow slavery?</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: 'The Mexican Cession and the Gadsden Purchase',
  },
  {
    kicker: '7.4', title: 'Canals, factories and railroads', sub: 'a market economy',
    body: `
      <p class="lede">New ways of moving goods and making them changed how Americans lived and worked.</p>
      <p><b>The Erie Canal</b> opened on ${M.ERIE.opened}. It ran ${M.ERIE.miles} miles across New York from the Hudson River to Lake Erie, climbing about ${M.ERIE.rise} feet through ${M.ERIE.locks} locks, about ${M.perLock().toFixed(1)} feet each. The cost of shipping goods between the Great Lakes and New York City fell sharply, and New York became the nation’s largest port. The figure shows how a lock works: the boat enters, the gates close, water fills the lock, and the boat rises to the next level.</p>
      <p><b>Factories.</b> In Lowell, Massachusetts, textile mills hired young women from farm families, the “mill girls,” to run spinning and weaving machines. In the North, more people worked for wages.</p>
      <p><b>Railroads</b> spread fast; by 1860 the US had about ${k(M.RAIL.miles1860)} miles of track, most in the North.</p>
      <p><b>Immigrants</b> filled the new jobs, many of them Irish fleeing the famine of the late 1840s and Germans fleeing hard times and failed revolutions.</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: 'Locks on the Erie Canal',
  },
  {
    kicker: '7.5', title: 'An age of reform', sub: 'abolition, women’s rights and more',
    body: `
      <p class="lede">A religious revival, the <b>Second Great Awakening</b>, taught that people could improve themselves and their society. Many Americans set out to fix what they saw as wrong.</p>
      <table class="data"><tr><th>reform</th><th>leaders and goals</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>Abolitionists</b> demanded an end to slavery. In ${M.LIBERATOR} William Lloyd Garrison began his newspaper, <i>The Liberator</i>. Frederick Douglass, who had escaped slavery, became its most powerful speaker. Harriet Tubman led enslaved people to freedom on the Underground Railroad.</p>
      <p>Women in the abolition movement noticed that they, too, lacked rights. On ${M.SENECA.dates}, about 300 people met at <b>Seneca Falls</b>, New York. Elizabeth Cady Stanton wrote a <b>Declaration of Sentiments</b> modeled on the Declaration of Independence:</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>It demanded rights for women, including the vote. ${M.SIGNERS} people signed it: ${M.SENECA.women} women and ${M.SENECA.men} men, among them Frederick Douglass.</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: 'The Declaration of Sentiments, 1848',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: 'North America as paper relief, drawn with today’s state lines.', facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: 'Indian Territory, today’s Oklahoma: where the removed nations were sent.', facts: () => [] },
  trail: { text: 'The Trail of Tears: the Cherokee forced west in 1838–1839.', facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: 'The Erie Canal, from the Hudson River to Lake Erie.', facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `about ${M.ERIE.rise} feet`]] },
  locks: { text: 'A lock: a chamber with gates at each end. Water fills it to lift a boat, or drains to lower it.', facts: () => [['lift per lock', `about ${M.perLock().toFixed(1)} feet`]] },
  boat: { text: 'A canal boat, pulled by mules or horses walking the towpath.', facts: s => [['lock', `${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)} of ${M.STEPS_DRAWN} drawn`]] },
  sentiments: { text: 'The Declaration of Sentiments, written mainly by Elizabeth Cady Stanton.', facts: () => [['signed', M.SENECA.dates]] },
  women: { text: 'The women who signed the Declaration of Sentiments.', facts: s => [['signed so far', `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: 'The men who signed, listed separately, among them Frederick Douglass.', facts: s => [['signed so far', `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
