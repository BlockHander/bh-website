// A growing nation, page by page: text on the left; for the figure the camera, the one lit thing and which scene's
// readout shows. Every date, number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const cam = (which, lon = -96, lat = 37) => ({ target: at(which, lon, lat), az: 0, el: 56, dist: 70 });

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'A growing nation', sub: 'west to the Pacific, and people from far away',
    body: `
      <p class="lede">In 1783 the United States reached west only to the Mississippi River. By 1853 it stretched to the Pacific Ocean.</p>
      <p>The figure adds each piece of land in turn:</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>Much of this land was already home to Native nations. As the country grew, they lost most of it.</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: 'The United States grows, 1783–1853',
  },
  {
    kicker: '8.1 · Grade 5', title: 'The Louisiana Purchase', sub: 'the country doubles in size',
    body: `
      <p class="lede">In ${M.LOUISIANA.year}, President ${M.LOUISIANA.president} bought the Louisiana Territory from ${M.LOUISIANA.from} for $${M.LOUISIANA.price} million.</p>
      <p>It stretched from the Mississippi River to the Rocky Mountains. It was about ${fmt(M.LOUISIANA.mi2)} square miles, almost as big as the whole country before it (${fmt(M.LOUISIANA.before)}), so the United States about doubled in size.</p>
      <p>The purchase gave the country the port of New Orleans, so farmers could ship crops down the Mississippi to the sea.</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: 'The Louisiana Purchase, 1803',
  },
  {
    kicker: '8.2 · Grade 5', title: 'Lewis and Clark', sub: 'exploring the West, 1804–1806',
    body: `
      <p class="lede">Jefferson sent Meriwether Lewis and William Clark to explore the new land and find a way to the Pacific.</p>
      <p>Their group, the <b>Corps of Discovery</b>, left from near St. Louis on ${M.LC.left}. They paddled up the Missouri River and crossed the Rocky Mountains.</p>
      <p><b>Sacagawea</b>, a Lemhi Shoshone woman, traveled with them. She helped them speak with the Shoshone and get horses to cross the mountains.</p>
      <p>They reached the Pacific Ocean in ${M.LC.pacific} and returned to St. Louis on ${M.LC.back}. They brought back maps and notes on the land, plants, animals and nations they met.</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: 'The route of Lewis and Clark',
  },
  {
    kicker: '8.3 · Grade 5', title: 'Trails west and the Gold Rush', sub: 'covered wagons and the forty-niners',
    body: `
      <p class="lede">In the 1840s, thousands of families loaded <b>covered wagons</b> and set out west on the <b>Oregon Trail</b>.</p>
      <p>The trail ran about ${fmt(M.TRAIL.miles)} miles, from Independence, Missouri, to Oregon. The trip took ${M.TRAIL.months} months. People came for rich farmland.</p>
      <p>On ${M.TRAIL.gold}, gold was found at Sutter’s Mill in California. In ${M.TRAIL.rush}, so many people rushed there that they were called the <b>forty-niners</b>. California grew fast and became a state in 1850.</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: 'The Oregon Trail, and gold in California',
  },
  {
    kicker: '8.4 · Grade 5', title: 'Native nations forced west', sub: 'the Trail of Tears',
    body: `
      <p class="lede">As settlers wanted more land, the government pushed Native nations off theirs.</p>
      <p>The <b>Indian Removal Act</b> of ${M.REMOVAL.act}, signed by President Andrew Jackson, led to the forced removal of the ${M.REMOVAL.nations.slice(0, -1).join(', ')} and ${M.REMOVAL.nations.at(-1)} nations from the Southeast to Indian Territory, now Oklahoma.</p>
      <p>In ${M.REMOVAL.march}, soldiers forced the Cherokee to walk west through winter. About ${fmt(M.REMOVAL.died)} Cherokee died. This journey is called the <b>Trail of Tears</b>.</p>
      <p>The Cherokee Nation rebuilt its government in Oklahoma, where its capital is today.</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: 'The Trail of Tears, 1838–39',
  },
  {
    kicker: '8.5 · Grade 5', title: 'Railroads and immigrants', sub: 'tying the country together',
    body: `
      <p class="lede">In ${M.RAIL.act}, Congress paid two companies to build a railroad across the country. The Central Pacific built east from Sacramento; the Union Pacific built west from Omaha.</p>
      <p>Thousands of Chinese workers built much of the Central Pacific, through the steep Sierra Nevada. Many Irish workers built the Union Pacific. The two lines met at ${M.RAIL.place}, on ${M.RAIL.met}. A trip across the country that had taken months now took about a week.</p>
      <p>Millions of <b>immigrants</b> came to the United States for work and freedom. From ${M.ELLIS.open} to ${M.ELLIS.close}, more than ${M.ELLIS.millions} million of them first stepped ashore at <b>Ellis Island</b> in New York Harbor.</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: 'The transcontinental railroad, and Ellis Island',
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: 'North America, as the United States grew west.', facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: 'The land the United States held; the newest piece stands up in red.', facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', 'before 1783']]; } },
  purchase: { text: 'The Louisiana Purchase: from the Mississippi to the Rocky Mountains.', facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price} million`], ['size', `about ${fmt(M.LOUISIANA.mi2)} square miles`]] },
  routemap: { text: 'The United States today, with a route of the 1800s on it.', facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: 'The Corps of Discovery: up the Missouri, over the Rockies, down the Columbia to the Pacific.', facts: () => [['left', M.LC.left], ['reached the Pacific', M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: 'The Oregon Trail, walked beside covered wagons.', facts: () => [['length', `about ${fmt(M.TRAIL.miles)} miles`], ['time', `${M.TRAIL.months} months`], ['gold found', M.TRAIL.gold]] },
  tears: { text: 'The Trail of Tears: the Cherokee forced from their homeland to Indian Territory.', facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: 'Two railroads built toward each other until they met.', facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ['Ellis Island', `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
