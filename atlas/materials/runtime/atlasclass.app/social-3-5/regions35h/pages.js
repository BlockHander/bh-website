// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Regions of the United States', sub: 'land, water, resources and states',
    body: `
      <p class="lede">The United States has ${M.STATES} states. Geographers group them into <b>regions</b>: areas whose places have something in common.</p>
      <p>One common way uses ${M.REGIONS.length} regions: the ${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')} and ${M.REGIONS.at(-1).name}. The states in a region are near each other and often share landforms, climate and ways of earning a living.</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>Not every book draws the lines the same way. Some put Delaware, Maryland or West Virginia in a different region. Alaska and Hawaii, off this map, are in the West.</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: 'The five regions',
  },
  {
    kicker: '2.1 · Grade 4', title: 'Mountains and plains', sub: 'the shape of the land',
    body: `
      <p class="lede">A <b>landform</b> is a natural shape of the land, like a mountain, a valley or a plain.</p>
      <ul class="rules">
        <li>The <b>Rocky Mountains</b> run through the West. They are high and rugged.</li>
        <li>The <b>Appalachian Mountains</b> run through the East. They are much older, and worn lower and rounder.</li>
        <li>The <b>Great Plains</b> lie between them: wide, flat land good for farming and ranching.</li>
        <li>A low, flat <b>coastal plain</b> runs along the Atlantic Ocean and the Gulf of Mexico.</li>
      </ul>
      <p>In the figure, higher land stands taller.</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: 'Mountain ranges and plains',
  },
  {
    kicker: '2.2 · Grade 4', title: 'Rivers, lakes and coasts', sub: 'where the water is',
    body: `
      <p class="lede">The <b>Mississippi River</b> starts at Lake Itasca in Minnesota and flows south to the Gulf of Mexico.</p>
      <p>Many smaller rivers flow into it. Boats and barges carry crops and goods along it.</p>
      <p>The five <b>Great Lakes</b> lie between the United States and Canada: Superior, Michigan, Huron, Erie and Ontario. Lake Michigan is the only one entirely in the United States.</p>
      <p>The country has coasts on the Pacific Ocean, the Atlantic Ocean and the Gulf of Mexico. Many big cities grew up on coasts, lakes and rivers, where ships could reach them.</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: 'The Mississippi flows south',
  },
  {
    kicker: '2.3 · Grade 4', title: 'Natural resources', sub: 'what the land and water give us',
    body: `
      <p class="lede">A <b>natural resource</b> is something from nature that people use, like water, soil, trees or oil.</p>
      <ul class="rules">
        <li><b>Renewable</b> resources grow back or are replaced: forests, crops, fish, wind and sunlight.</li>
        <li><b>Nonrenewable</b> resources take millions of years to form. Once used, they are gone: oil, coal and natural gas.</li>
      </ul>
      <p>Each region uses what it has. Texas, in the ${R('southwest').name}, pumps more oil than any other state. Wyoming, in the ${R('west').name}, mines the most coal. ${M.NAMES[res('Corn')[5]]} grows corn on the rich soil of the ${R('midwest').name}. Washington grows the most apples. Maine is famous for lobster.</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: 'Resources and where they come from',
  },
  {
    kicker: '2.4 · Grade 4', title: 'States and capitals', sub: 'how every state is set up',
    body: `
      <p class="lede">Each state has a <b>capital</b>: the city where its government meets.</p>
      <p>Every state works in much the same way. It has its own constitution, a <b>governor</b> who leads it, a <b>legislature</b> that makes its laws, and its own courts.</p>
      <p>The capital is not always the biggest city:</p>
      ${rows(['state', 'capital', 'largest city'], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>In Ohio, the capital and the largest city are the same: Columbus.</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: 'A state, its capital and its largest city',
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `The United States: ${M.STATES} states.`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: 'The region named in the figure, lit in red.', facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: 'The land of the United States, with higher ground standing taller.', facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: 'The Rockies in the West and the Appalachians in the East, with the Great Plains between.', facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: 'The Mississippi River: from Lake Itasca, Minnesota, south to the Gulf of Mexico.', facts: () => [['starts', 'Lake Itasca, Minnesota'], ['ends', 'Gulf of Mexico']] },
  resmap: { text: 'Where some natural resources come from.', facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: 'Nonrenewable: oil and coal took millions of years to form.', facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: 'Renewable: crops, trees and fish grow back if they are used with care.', facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: 'The fifty states, each with a capital.', facts: () => [['states', String(M.STATES)]] },
  state: { text: 'One state, with a pin at its capital.', facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: 'The state’s largest city, by number of people.', facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['largest city', r[4]]]; } },
};
