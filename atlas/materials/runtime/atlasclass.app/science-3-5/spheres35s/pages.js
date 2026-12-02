// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 10', title: 'Earth’s spheres and water', sub: 'land, water, air and life together',
    body: `
      <p class="lede">Earth has four big parts, called <b>spheres</b>: the land, the water, the air and the living things.</p>
      <p>They are not separate. Rain falls from the air onto the land. Plants grow in soil and drink water. Fish swim in the ocean. Each sphere changes the others all the time.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: 'A slice of Earth',
  },
  {
    kicker: '10.1 · Grade 5', title: 'Earth’s four spheres', sub: 'rock, water, air and life',
    body: `
      <p class="lede">Scientists sort Earth into four spheres:</p>
      ${rows(['sphere', 'what it is'], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>A cloud is part of the hydrosphere, because it is made of tiny drops of water. A tree is part of the biosphere. The soil it grows in is part of the geosphere.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: 'The four spheres',
  },
  {
    kicker: '10.2 · Grade 5', title: 'The spheres work together', sub: 'each one changes the others',
    body: `
      <p class="lede">The spheres act on each other. Here are some ways:</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)} and ${b}:</b> ${d}.</li>`).join('')}</ul>
      <p>In the figure, rain runs down a hill and carries sand (red) to the bottom, where it piles up. A tree’s root grows into a crack and slowly splits a rock in two.</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: 'Rain, sand and a root',
  },
  {
    kicker: '10.3 · Grade 5', title: 'Where Earth’s water is', sub: 'almost all of it is salty',
    body: `
      <p class="lede">About ${M.SALTY_PCT}% of Earth’s water is salty. Only ${M.ALL[2][1]}% is fresh, and most of that is frozen.</p>
      ${rows(['all of Earth’s water', 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(['the fresh water', 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>Imagine all Earth’s water in a ${M.BOTTLE / 1000}-liter bottle (${M.BOTTLE} mL). Just ${M.FRESH_ML} mL would be fresh, and about ${M.ICE_ML} mL of that would be ice. Lakes, rivers, swamps, wet soil, the air and frozen ground together would be about ${M.SURFACE_ML} mL: a few drops.</p>
      <p class="small">Shares from the USGS Water Science School, after Gleick (1996).</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: 'All the water, then the fresh part',
  },
  {
    kicker: '10.4 · Grade 5', title: 'Protecting Earth’s resources', sub: 'what people and towns can do',
    body: `
      <p class="lede">People use land, water and air every day. Communities use science to protect them.</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>Small changes add up. Say a shower uses ${M.SHOWER.perMin} liters of water a minute (made-up numbers). A ${M.SHOWER.long}-minute shower uses ${M.LONG_L} liters. A ${M.SHOWER.short}-minute shower uses ${M.SHORT_L} liters, saving ${M.SAVED_L} liters. Every day for a week, that is ${M.SAVED_WEEK} liters.</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: 'Two showers’ water',
  },
];

export const PLATES = {
  geo1: { text: 'The geosphere: rock, soil and sand, down to Earth’s hot center.', facts: () => [] },
  hydro1: { text: 'The hydrosphere: the ocean, plus every river, lake, cloud, glacier and drop of groundwater.', facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: 'The atmosphere: the air around Earth, where weather and clouds happen.', facts: () => [] },
  bio1: { text: 'The biosphere: every living thing, from trees and people to fish in the sea.', facts: () => [] },
  hill2: { text: 'A hill of rock and soil, worn down a little with every rain.', facts: () => [] },
  rain2: { text: 'Rain from the air runs downhill as a stream. Water shapes the land.', facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: 'Sand carried by the water. It is dropped where the water slows, and piles up.', facts: () => [] },
  rock2: { text: 'A rock split by a growing root. Living things change the land too.', facts: s => [['split', `${Math.round(M.crack(s.c) * 100)}% of the way`]] },
  tree2: { text: 'A tree whose root grows into a crack in the rock.', facts: () => [] },
  ocean3: { text: 'The oceans: salty, so we cannot drink this water.', facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: 'Salty groundwater and salt lakes.', facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: 'All the fresh water on Earth: a thin sliver of the total.', facts: () => [['share', `${M.ALL[2][1]}%`], ['in a 1-liter bottle', `${M.FRESH_ML} mL`]] },
  ice3: { text: 'Ice caps and glaciers: fresh water, but frozen.', facts: () => [['share of fresh', `${M.FRESH[0][1]}%`], ['in the bottle', `about ${M.ICE_ML} mL`]] },
  ground3: { text: 'Fresh groundwater, under the ground. Wells reach it.', facts: () => [['share of fresh', `${M.FRESH[1][1]}%`]] },
  surface3: { text: 'Lakes, rivers, swamps, wet soil, the air and frozen ground: the fresh water that is not ice or groundwater.', facts: () => [['share of fresh', `${M.FRESH[2][1]}%`], ['in the bottle', `about ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: 'A home, where a family chooses how much water to use.', facts: () => [] },
  long4: { text: `A ${M.SHOWER.long}-minute shower (made-up numbers).`, facts: () => [['water used', `${M.LONG_L} L`]] },
  short4: { text: `A ${M.SHOWER.short}-minute shower: the same shower, half as long.`, facts: () => [['water used', `${M.SHORT_L} L`]] },
  saved4: { text: 'The water saved by the shorter shower.', facts: () => [['each shower', `${M.SAVED_L} L`], ['in a week', `${M.SAVED_WEEK} L`]] },
  more4: { text: 'Recycling and protecting parks also help: less trash, and homes for plants and animals.', facts: () => [] },
};
