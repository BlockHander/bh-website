// Native nations of North America, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MAPCAM = { target: at('areas', -97, 38.5), az: 0, el: 56, dist: 76 };
const DIO = k => ({ target: [ST[k], 0.6, 0.4], az: 0, el: 34, dist: 42 });

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Native nations of North America', sub: 'how the land shaped each way of life',
    body: `
      <p class="lede">People lived in North America for many thousands of years before Europeans arrived. They formed hundreds of <b>nations</b>, each with its own language, beliefs and government.</p>
      <p>Nations that lived in the same kind of place often lived in similar ways. Historians group them into <b>culture areas</b>. Each area’s land, water and climate shaped its homes, food and clothing.</p>
      ${rows(['culture area', 'some of its nations'], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>The figure lights one area at a time. Its edges are only roughly drawn.</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: 'Culture areas of North America',
  },
  {
    kicker: '3.1 · Grade 5', title: 'The Eastern Woodlands', sub: 'longhouses and the Three Sisters',
    body: `
      <p class="lede">The Eastern Woodlands had thick forests, many rivers and cold winters.</p>
      <p>The <b>Haudenosaunee</b> (Iroquois) lived in <b>longhouses</b> made of wooden poles covered with elm bark. Many families of one clan shared a longhouse. Clan mothers chose the chiefs.</p>
      <p>They grew the <b>Three Sisters</b> together: corn grows tall, beans climb the corn stalks, and wide squash leaves shade the soil. The figure plants one garden and grows it.</p>
      <p>Five nations, the ${M.NATIONS5.slice(0, -1).join(', ')} and ${M.NATIONS5.at(-1)}, joined under the Great Law of Peace to form the <b>Haudenosaunee Confederacy</b>. The Tuscarora joined in about ${M.TUSCARORA}, making six.</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: 'A longhouse and a Three Sisters garden',
  },
  {
    kicker: '3.2 · Grade 5', title: 'The Great Plains', sub: 'the bison and the horse',
    body: `
      <p class="lede">The Great Plains are a sea of grass. Huge herds of <b>bison</b> (buffalo) once roamed them.</p>
      <p>Nations such as the Lakota, Cheyenne and Comanche followed the herds. Their homes were <b>tipis</b>: poles covered with bison hides, quick to take down and carry.</p>
      <p>They used every part of the bison:</p>
      ${rows(['part', 'used for'], M.BISON_USES)}
      <p>Spanish colonists brought horses to the Americas. By the 1700s, many Plains nations rode horses to hunt and travel.</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: 'A camp of tipis and a bison herd',
  },
  {
    kicker: '3.3 · Grade 5', title: 'The Southwest', sub: 'pueblos in a dry land',
    body: `
      <p class="lede">The Southwest is hot and dry, with little rain.</p>
      <p><b>Pueblo</b> peoples, such as the Hopi and the Zuni, built homes of <b>adobe</b>: bricks of mud and straw dried in the sun. Thick adobe walls stay cool in the day and warm at night.</p>
      <p>Homes were stacked in stories, each set back from the one below. People climbed <b>ladders</b> to the roofs. They farmed corn, beans and squash, and used every drop of water carefully.</p>
      <p>The <b>Diné</b> (Navajo) built round homes called <b>hogans</b>, with the door facing east toward the rising sun.</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: 'A pueblo and a hogan',
  },
  {
    kicker: '3.4 · Grade 5', title: 'The Northwest Coast', sub: 'cedar and salmon',
    body: `
      <p class="lede">The Northwest Coast is rainy, with tall cedar forests and rivers full of fish.</p>
      <p>Each year <b>salmon</b> swim up the rivers. Nations such as the Tlingit, Haida and Chinook caught and dried enough to last all year.</p>
      <p>With so much food close by, they could stay in one place. They built large <b>plank houses</b> from cedar, carved canoes from single cedar trees, and raised <b>totem poles</b> carved with animals that told a family’s history.</p>
      <p>At a <b>potlatch</b>, a family hosted a feast and gave gifts to mark an important event.</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: 'A plank house, a totem pole and the salmon run',
  },
  {
    kicker: '3.5 · Grade 5', title: 'Native nations today', sub: 'governments of their own',
    body: `
      <p class="lede">Native nations are not only part of the past. Millions of Native people live in the United States today.</p>
      <p>The United States recognizes ${M.TRIBES} tribes. Each is a <b>sovereign</b> nation: it has its own government, makes its own laws and runs its own schools, courts and police.</p>
      <p>The Navajo Nation has the largest land, about ${M.NAVAJO_MI2.toLocaleString('en-US')} square miles in Arizona, New Mexico and Utah. The figure marks three nations’ capitals:</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: 'Three Native nations’ capitals today',
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: 'North America, home to Native nations for many thousands of years.', facts: () => [['culture areas shown', String(M.AREAS.length)]] },
  area: { text: 'A culture area: nations whose land gave them similar ways of life.', facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `Today the United States recognizes ${M.TRIBES} tribes, each with its own government.`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: 'A longhouse: poles bent into an arch and covered with elm bark. A clan’s families lived along it, each with its own fire.', facts: () => [['people', 'Haudenosaunee'], ['material', 'wood and elm bark']] },
  sisters: { text: 'The Three Sisters: corn holds up the beans, and squash shades out weeds.', facts: s => [['now', M.stage(c(s))]] },
  camp: { text: 'Tipis: poles and bison hides, quick to pack up and move after the herds.', facts: () => [['people', 'Lakota'], ['material', 'poles and bison hide']] },
  bison: { text: 'The bison gave food, clothing, shelter and tools.', facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: 'Horses came from Spanish colonies and spread north across the Plains.', facts: () => [['by', 'the 1700s']] },
  pueblo: { text: 'A pueblo: adobe homes stacked in stories, reached by ladders.', facts: () => [['stories', String(M.STORIES)], ['material', 'adobe (sun-dried mud and straw)']] },
  climber: { text: 'Ladders led from roof to roof.', facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: 'A Diné hogan: round, of logs and earth, its door facing east.', facts: () => [['door faces', 'east']] },
  plankhouse: { text: 'A plank house: cedar planks over a cedar frame.', facts: () => [['material', 'cedar']] },
  totem: { text: 'A totem pole, carved from cedar with animals that tell a family’s story.', facts: () => [['material', 'cedar']] },
  salmon: { text: 'Salmon swim upriver every year. Dried, they fed people all winter.', facts: () => [['fish shown', String(M.SALMON)]] },
  canoe: { text: 'A canoe carved from a single cedar tree.', facts: () => [['material', 'one cedar log']] },
};
