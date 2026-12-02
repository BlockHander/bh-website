// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Maps and the five themes', sub: 'reading a map, and five ways to see a place',
    body: `
      <p class="lede">A <b>map</b> is a drawing of a place as seen from above.</p>
      <p>This map shows the United States. North is at the top. The <b>compass rose</b> shows the four <b>cardinal directions</b>: north, east, south and west.</p>
      <p>Between them are the <b>intermediate directions</b>: northeast, southeast, southwest and northwest. Watch the red pointer name each one in turn.</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: 'The United States and a compass rose',
  },
  {
    kicker: '1.1 · Grade 3', title: 'Parts of a map', sub: 'title, compass rose, key and scale',
    body: `
      <p class="lede">Most maps have the same parts. Each part helps you read the map.</p>
      <ul class="rules">
        <li><b>Title</b>: tells what the map shows.</li>
        <li><b>Compass rose</b>: shows the directions.</li>
        <li><b>Key</b>, or <b>legend</b>: tells what each symbol means.</li>
        <li><b>Scale</b>: tells how far apart things really are.</li>
      </ul>
      <p>On this town map, the key says the building with the dark roof is the school. The walker leaves home and goes ${M.EAST1} blocks east, then ${M.NORTH1} blocks north, to reach it.</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: 'A town map: the walk to school',
  },
  {
    kicker: '1.2 · Grade 3', title: 'Scale and distance', sub: 'how far is it really?',
    body: `
      <p class="lede">A map is much smaller than the place it shows. The <b>scale</b> tells you how much smaller.</p>
      <p>On this map, one length of the scale bar stands for ${M.SCALE.miles} miles. Lay the bar from Millbrook to Pine Hill. It fits ${M.SCALE.lengths} times.</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles} miles = ${M.MILES2} miles</div>
      <p>So the towns are about ${M.MILES2} miles apart. A road that bends is longer than the straight line between them.</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: 'Measuring with a scale bar',
  },
  {
    kicker: '1.3 · Grade 3', title: 'Continents and oceans', sub: 'the biggest pieces of land and water',
    body: `
      <p class="lede">Earth has seven <b>continents</b> and five <b>oceans</b>.</p>
      <p>The continents, from largest to smallest, are ${M.CONTINENTS.slice(0, -1).join(', ')} and ${M.CONTINENTS.at(-1)}. Antarctica, around the South Pole, is below the bottom of this map.</p>
      <p>The oceans, from largest to smallest, are the ${M.OCEANS.slice(0, -1).join(', ')} and ${M.OCEANS.at(-1)}. About 71 percent of Earth’s surface is water.</p>
      <p>The United States is in North America. The figure lights one continent at a time.</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: 'The continents and oceans',
  },
  {
    kicker: '1.4 · Grade 4', title: 'Latitude and longitude', sub: 'a grid that gives every place an address',
    body: `
      <p class="lede">Lines of <b>latitude</b> and <b>longitude</b> make a grid over Earth. Every place has a spot on it.</p>
      <ul class="rules">
        <li><b>Latitude</b> lines run east and west. They tell how far north or south of the <b>equator</b> a place is. The equator is 0°.</li>
        <li><b>Longitude</b> lines run north and south. They tell how far east or west of the <b>prime meridian</b> a place is. The prime meridian is 0° and runs through London.</li>
      </ul>
      <p>The equator splits Earth into the Northern and Southern <b>Hemispheres</b>. The prime meridian helps split it into the Western and Eastern Hemispheres.</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: 'The equator, the prime meridian and four cities',
  },
  {
    kicker: '1.5 · Grade 3', title: 'The five themes of geography', sub: 'five ways to look at a place',
    body: `
      <p class="lede">Geographers ask five kinds of questions about a place. These are the <b>five themes of geography</b>.</p>
      <ul class="rules">
        <li><b>Location</b>: where is it? An exact location is like an address. A relative location compares: the town is east of the river.</li>
        <li><b>Place</b>: what is it like? Hills and rivers are physical features. Houses and roads are human features.</li>
        <li><b>Human–environment interaction</b>: how do people and the land change each other? Farmers plow fields. People build a bridge to cross a river.</li>
        <li><b>Movement</b>: how do people, goods and ideas travel? By truck, by boat, by phone.</li>
        <li><b>Region</b>: what area has something in common? The farms east of the river make a farm region.</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: 'A river valley, one theme at a time',
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: 'The United States, as seen from above. North is at the top of most maps.', facts: () => [['top of the map', 'north']] },
  rose: { text: 'The compass rose shows the directions. The red pointer names each one in turn.', facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', 'N, E, S, W'], ['intermediate', 'NE, SE, SW, NW']]; } },
  town: { text: 'A made-up town. Streets run east and west; avenues run north and south.', facts: () => [['blocks across', String(M.TOWN.cols - 1)]] },
  river: { text: 'Water is drawn in blue on most maps.', facts: () => [['symbol', 'blue line']] },
  school: { text: 'The school: the key shows its symbol, a building with a dark roof.', facts: () => [['from home', `${M.EAST1} east, ${M.NORTH1} north`]] },
  key: { text: 'The key, or legend, tells what each symbol on the map means.', facts: () => [['symbols', 'house, school, park, river']] },
  bar: { text: 'The scale bar: each length on it stands for one block.', facts: () => [['1 length', '1 block']] },
  rose1: { text: 'The compass rose. North is up, so east is to the right.', facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `The walk to school: ${M.EAST1} blocks east, then ${M.NORTH1} blocks north.`, facts: s => { const w = M.walker(c(s)); return [['east', `${Math.floor(w.x + 1e-6)} of ${M.EAST1} blocks`], ['north', `${Math.floor(w.y + 1e-6)} of ${M.NORTH1} blocks`]]; } },
  county: { text: 'A county map with two made-up towns.', facts: () => [['towns', 'Millbrook, Pine Hill']] },
  bar2: { text: `On this map one length of the scale bar stands for ${M.SCALE.miles} miles.`, facts: () => [['1 length', `${M.SCALE.miles} miles`]] },
  ruler: { text: 'The scale bar laid end to end from one town to the other.', facts: s => { const n = M.laid2(c(s)); return [['lengths laid', `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: 'The whole world, flattened onto paper. A globe shows it without stretching.', facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: 'A continent is one of Earth’s seven largest areas of land.', facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: 'The equator: latitude 0°, the line halfway between the North and South Poles.', facts: () => [['latitude', '0°']] },
  meridian: { text: 'The prime meridian: longitude 0°. It runs through Greenwich, in London.', facts: () => [['longitude', '0°']] },
  city: { text: 'A city’s latitude and longitude: where its two lines cross.', facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: 'A made-up river valley: hills, a river, a town, a road and farms.', facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: 'The five themes of geography. The red things belong to the theme being read.', facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
