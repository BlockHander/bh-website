// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Maps and globes', sub: 'map keys, directions, land and water',
    body: `
      <p class="lede">A <b>globe</b> is a model of the Earth. It is round, like the Earth.</p>
      <p>The blue is water. The white is land. The red pin is on the United States.</p>
      <p>Most of the Earth is covered by water: about ${M.WATER} parts out of 100.</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: 'The Earth as a globe',
  },
  {
    kicker: '3.1', title: 'A picture from above', sub: 'what a map is',
    body: `
      <p class="lede">A <b>map</b> is a drawing of a place, seen from above.</p>
      <p>Think of a bird flying over a town. It sees the tops of houses, trees and roads.</p>
      <p>Watch the town get flat. Now it is a map. You can make a map of your room or your school.</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: 'A town, then its map',
  },
  {
    kicker: '3.2', title: 'The map key', sub: 'what the symbols mean',
    body: `
      <p class="lede">A map uses <b>symbols</b>: small shapes that stand for real things.</p>
      <p>The <b>map key</b> tells what each symbol means.</p>
      <table class="data"><tr><th>symbol</th><th>means</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>Find a symbol in the key. Then find it on the map.</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: 'A map and its key',
  },
  {
    kicker: '3.3', title: 'Which way?', sub: 'north, south, east and west',
    body: `
      <p class="lede">There are four main <b>directions</b>: north, south, east and west.</p>
      <p>On most maps, north is at the top. South is at the bottom. East is to the right. West is to the left.</p>
      <p>A <b>compass rose</b> shows the directions.</p>
      <p>To get to the park, walk ${M.NORTH3} blocks north. Then walk ${M.EAST3} blocks east.</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: 'A walk to the park',
  },
  {
    kicker: '3.4', title: 'Land and water', sub: 'landforms and bodies of water',
    body: `
      <p class="lede">The Earth has many kinds of land and water.</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li>A <b>${k}</b> is ${what}.</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: 'Land and water',
  },
  {
    kicker: '3.5', title: 'Continents and oceans', sub: 'the biggest land and the biggest water',
    body: `
      <p class="lede">The biggest pieces of land are called <b>continents</b>. There are ${M.CONTINENTS.length}.</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}.</p>
      <p>The biggest bodies of water are called <b>oceans</b>. There are ${M.OCEANS.length}.</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}.</p>
      <p>The United States is on the continent of North America.</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: 'The globe turns',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: 'A globe is a small, round model of the Earth.', facts: () => [['water', `about ${M.WATER} of 100 parts`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: 'The United States, in North America.', facts: () => [['continent', 'North America']] },
  town1: { text: 'A town with houses, trees and a road.', facts: s => [['seen as', M.flat1(s.c) > 0.5 ? 'a map' : 'a town']] },
  school1: { text: 'From above, the school is just a shape.', facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: 'The town as a map.', facts: () => [['seen from', 'above']] },
  school2: { text: 'The school, as a symbol.', facts: () => [['symbol', 'red square']] },
  key2: { text: 'The key tells what each symbol means.', facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: 'Streets cross to make blocks.', facts: () => [['blocks walked', `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: 'The walk starts at home.', facts: () => [['start', 'home']] },
  park3: { text: 'The walk ends at the park.', facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: 'North is at the top of the map.', facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: 'First north, then east.', facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: 'Mountains, a hill, a plain and an island.', facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: 'A river, a lake and the ocean.', facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: 'The one named now.', facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: 'The globe turns, as the Earth does each day.', facts: s => [['facing you', M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
