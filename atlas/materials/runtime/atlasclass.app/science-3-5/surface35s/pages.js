// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Earth’s changing surface', sub: 'layers, weathering, erosion and hazards',
    body: `
      <p class="lede">Earth’s surface is always changing. Most changes are very slow, like a river wearing away rock. Some are fast, like an earthquake.</p>
      <p>In the figure, layers of rock are laid down one on top of another, over a very long time. The layers keep a record of what the land was like.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: 'Rock layers building up',
  },
  {
    kicker: '7.1 · Grade 4', title: 'Rock layers and fossils', sub: 'reading the story in a cliff',
    body: `
      <p class="lede">Sand and mud settle in flat layers and slowly harden into rock. New layers form on top of old ones, so the <b>oldest layer is at the bottom</b>.</p>
      ${rows(['layer', 'rock', 'formed in'], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">The layers in the figure are made up, to show the idea.</p>
      <p>A <b>fossil</b> is what is left of a living thing in rock. A sea shell in a layer means that place was under water when the layer formed, even if it is dry land or a mountain today.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: 'A shell fossil in the limestone',
  },
  {
    kicker: '7.2 · Grade 4', title: 'Weathering', sub: 'breaking rock into smaller pieces',
    body: `
      <p class="lede"><b>Weathering</b> breaks rock into smaller pieces. Water, ice, wind and plants all do it.</p>
      <p>In the figure, water fills a crack in a rock. When it freezes, it grows by about ${M.SWELL}%. The ice pushes the crack wider. It melts, fills again and freezes again. Bit by bit, the rock splits apart.</p>
      <ul class="rules">
        <li><b>Plants:</b> roots grow into cracks and pry them open.</li>
        <li><b>Wind:</b> blowing sand scrapes rock away.</li>
        <li><b>Water:</b> flowing water knocks stones together and rounds them.</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: 'Ice splitting a rock',
  },
  {
    kicker: '7.3 · Grade 4', title: 'Erosion and deposition', sub: 'moving the pieces, and dropping them',
    body: `
      <p class="lede"><b>Erosion</b> carries broken rock away. Moving water, wind and ice do most of it.</p>
      <p>In the figure, a river carries away sand and stones and cuts its channel deeper and deeper. Where it reaches the sea, the water slows and drops its sand. Dropping is called <b>deposition</b>. Over time it builds new land called a <b>delta</b>.</p>
      <p>Erosion is usually slow. The Colorado River cut the Grand Canyon over roughly the last ${M.CANYON.myLo} to ${M.CANYON.myHi} million years. Today the canyon is about ${M.CANYON.miles} river miles long and about ${M.CANYON.deepMi} mile (${M.CANYON.deepKm} km) deep.</p>
      <p class="small">Grand Canyon figures from the National Park Service.</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: 'A river cutting a canyon',
  },
  {
    kicker: '7.4 · Grade 4', title: 'Patterns on a map', sub: 'where mountains, volcanoes and earthquakes are',
    body: `
      <p class="lede">Maps show where Earth’s features are. When you put them on one map, patterns appear.</p>
      <p>Earth’s outer shell is broken into huge pieces called <b>plates</b>. Where plates meet, the ground shakes in earthquakes, volcanoes form, and mountains are pushed up.</p>
      <p>Many plate edges go around the Pacific Ocean. So many volcanoes and earthquakes are there that it is called the <b>Ring of Fire</b>. About ${M.RING_PCT}% of the world’s largest earthquakes happen along it.</p>
      <p class="small">Earthquake share from the U.S. Geological Survey.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: 'The Ring of Fire',
  },
  {
    kicker: '7.5 · Grade 4', title: 'Staying safe from hazards', sub: 'designs that reduce the harm',
    body: `
      <p class="lede">We cannot stop earthquakes, floods or eruptions. But we can design ways to reduce the harm they do.</p>
      ${rows(['hazard', 'one solution'], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>A class built towers and shook them on a table ${M.TEST_SHAKES} times (made-up results):</p>
      ${rows(['design', 'shakes it lasted', 'cost (blocks)'], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>The ${M.BEST} lasted longest. Engineers compare designs like this, then choose the one that works best for its cost.</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: 'Two towers on a shaking table',
  },
];

export const PLATES = {
  layers1: { text: 'Layers of rock, laid down one on another. The bottom one is the oldest.', facts: s => [['layers so far', String(M.layersDown(s.c))]] },
  fossil1: { text: `A shell fossil in the ${M.LAYERS[M.FOSSIL][0]}. This place was once a shallow sea.`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: 'The sea that once covered this place while the shale and limestone formed.', facts: () => [] },
  ground2: { text: 'The ground under the rock.', facts: () => [] },
  rock2: { text: 'A boulder with a crack. Each freeze splits it a little wider.', facts: () => [] },
  ice2: { text: `Water in the crack. Frozen, it takes up about ${M.SWELL}% more room and pushes the rock apart.`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`${M.ICE_L} mL of water`, `about ${M.ICE_AFTER} mL of ice`]] },
  plateau3: { text: 'The land: layers of rock the river cuts down through.', facts: () => [] },
  river3: { text: 'The river: flowing water that carries sand and stones away.', facts: () => [] },
  sea3: { text: 'The sea. Here the river slows down and drops its load.', facts: () => [] },
  sand3: { text: 'Sand and mud: carried off by the river (erosion), dropped at the sea (deposition) to build a delta.', facts: () => [['Grand Canyon depth', `about ${M.CANYON.deepKm} km`], ['time to cut it', `about ${M.CANYON.myLo}–${M.CANYON.myHi} million years`]] },
  pacific4: { text: 'The Pacific Ocean, the largest ocean, with plate edges around much of it.', facts: () => [] },
  land4: { text: 'The lands around the Pacific: Asia and Australia to the west, the Americas to the east.', facts: () => [] },
  volcanoes4: { text: 'Volcanoes in a ring around the Pacific: the Ring of Fire.', facts: () => [] },
  quakes4: { text: 'Earthquakes, also in the ring, where plates push and slide past each other.', facts: () => [['largest earthquakes here', `about ${M.RING_PCT}%`]] },
  table5: { text: 'A table that shakes like the ground in an earthquake.', facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: 'A plain tower. It sways a lot.', facts: () => [['lasted', `${M.DESIGNS[0][1]} of ${M.TEST_SHAKES} shakes`]] },
  braced5: { text: 'A tower with red cross braces. They stiffen each floor, so it sways less.', facts: () => [['lasted', `${M.DESIGNS[1][1]} of ${M.TEST_SHAKES} shakes`]] },
};
