// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'My community', sub: 'places, helpers and getting around',
    body: `
      <p class="lede">A <b>community</b> is a place where people live, work and play together.</p>
      <p>It is the homes, the school and the stores. Most of all, it is the <b>people</b>.</p>
      <p>Neighbors help each other.</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: 'Our street',
  },
  {
    kicker: '4.1', title: 'Places in a community', sub: 'where people live, learn, work and play',
    body: `
      <p class="lede">Every place in a community has a job.</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li>A <b>${k}</b> is ${what}.</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: 'Places in town',
  },
  {
    kicker: '4.2', title: 'Community helpers', sub: 'people whose work helps us all',
    body: `
      <p class="lede">Many people work to help the whole community.</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li>A <b>${who}</b> ${what}.</li>`).join('')}</ul>
      <p>You can help too: be kind, and follow the rules.</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: 'The fire truck goes out',
  },
  {
    kicker: '4.3', title: 'City, suburb and country', sub: 'three kinds of communities',
    body: `
      <p class="lede">Communities are not all alike.</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>Farms in rural places grow much of the food that people in cities eat.</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: 'From the city to the country',
  },
  {
    kicker: '4.4', title: 'Getting around', sub: 'people and things move from place to place',
    body: `
      <p class="lede">People need to get from place to place.</p>
      <p>They walk, ride bikes, drive cars, or take a bus or a train.</p>
      <p>A bus carries many people at once. It stops at bus stops. Here ${M.WAITING4.join(', then ')} people get on: ${M.RIDERS4} riders in all.</p>
      <p>Trucks, trains, ships and planes move <b>goods</b> too, like food and toys.</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: 'The bus route',
  },
  {
    kicker: '4.5', title: 'Making it better', sub: 'working together for our community',
    body: `
      <p class="lede">People can make their community a better place.</p>
      <p>Here, neighbors clean up the park. They pick up ${M.TRASH5} pieces of trash. Then they plant ${M.TREES5} new trees.</p>
      <p>When we work together, a big job gets done.</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: 'A park clean-up',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: 'Homes, a school and a store on one street.', facts: () => [['places', '5']] },
  people0: { text: 'The people who live and work here.', facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: 'Each place has a job.', facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: 'The place named now.', facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: 'The fire truck waits here.', facts: () => [['helpers', 'firefighters']] },
  house2: { text: 'Someone here needs help.', facts: () => [['called', 'the fire station']] },
  truck2: { text: 'Firefighters drive to help.', facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: 'Firefighters keep people safe.', facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: 'More helpers in the community.', facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `City: ${M.KINDS3[0][1]}.`, facts: () => [['kind', 'city']] },
  suburb3: { text: `Suburb: ${M.KINDS3[1][1]}.`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `Rural: ${M.KINDS3[2][1]}.`, facts: () => [['kind', 'rural']] },
  car3: { text: 'The car drives from the city to the country.', facts: s => [['now in', M.kind3(s.c)]] },
  route4: { text: 'The bus drives the same loop again and again.', facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: 'People wait at the stops.', facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: 'One bus carries many people.', facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: 'A park is for everyone.', facts: () => [['shared by', 'the community']] },
  bin5: { text: 'Trash goes in the can.', facts: s => [['picked up', `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: 'Trash on the grass.', facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: 'Neighbors working together.', facts: () => [['neighbors', '3']] },
  trees5: { text: 'New trees for the park.', facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs
