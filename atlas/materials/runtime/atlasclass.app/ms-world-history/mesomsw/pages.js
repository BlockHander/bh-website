// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Mesopotamia', sub: 'the land between the rivers',
    body: `
      <p class="lede">The world’s first cities grew up in Mesopotamia, a name that means “the land between the rivers” in Greek. The rivers are the ${blue('Tigris and the Euphrates')}, in what is now Iraq.</p>
      <p>Mesopotamia lies at the eastern end of the ${red('Fertile Crescent')}, an arc of good farmland that curves from the Persian Gulf up to the Mediterranean coast. Farming began here, and by about ${bce(-3500)} farming villages in the south, a land called <b>Sumer</b>, had grown into cities.</p>
      <p>In this chapter: how people farmed a dry land, what life was like in the cities of Sumer, the invention of writing, and the empires and laws that followed.</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: 'The Fertile Crescent',
  },
  {
    kicker: '2.1', title: 'The land between the rivers', sub: 'floods, silt and irrigation',
    body: `
      <p class="lede">Southern Mesopotamia gets very little rain. Its summers are hot and dry. Yet its soil could grow huge harvests, because of the rivers.</p>
      <ul class="rules">
        <li>Each spring, snow melted in the mountains to the north, and the rivers <b>flooded</b>. The flood left behind a layer of rich mud called <b>silt</b>, which made the soil fertile.</li>
        <li>But the floods were hard to predict. Some years they were too small; some years they swept away fields and villages.</li>
        <li>So farmers built <b>levees</b> (walls of earth along the river) to hold floods back, and dug <b>irrigation canals</b> to carry water to their fields when they needed it.</li>
      </ul>
      <p>Canals took many people working together, and someone to plan the work, settle arguments over water, and keep the canals clean of silt. That need helped give rise to leaders and governments.</p>
      <p>In the figure, the river floods and leaves silt; then the gate opens and the canals carry ${red('water')} to the fields.</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: 'A year on the river',
  },
  {
    kicker: '2.2', title: 'The city-states of Sumer', sub: 'walls, temples and social classes',
    body: `
      <p class="lede">Sumer was never one country. It was a group of <b>city-states</b>: each a city and the farmland around it, with its own ruler, its own army and its own god. Uruk, Ur and the others often fought over land and water.</p>
      <ul class="rules">
        <li>A thick wall of mud brick protected each city. Uruk’s wall ran about ${M.URUK_WALL} km.</li>
        <li>At the center stood a <b>ziggurat</b>, a huge stepped temple. Sumerians believed many gods controlled nature, and each city honored its own god in the shrine on top. The ziggurat of Ur had a base about ${M.ZIG.base[0]} by ${M.ZIG.base[1]} meters.</li>
        <li>Historians think priests at first led many cities. Later, war leaders became kings, and said the gods had chosen them.</li>
      </ul>
      <table class="data">
        <tr><th>social class</th><th>what they did</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: 'A Sumerian city-state',
  },
  {
    kicker: '2.3', title: 'Writing and inventions', sub: 'cuneiform, the wheel and more',
    body: `
      <p class="lede">The Sumerians invented one of the world’s first systems of writing, around ${bce(M.WRITING)}. It began as a way to keep records: how much grain, how many sheep, who owed what.</p>
      <p>Writers called <b>scribes</b> pressed a cut reed, the stylus, into wet clay, then let the tablet dry hard. Every mark was made of wedges, so the writing is called <b>cuneiform</b>, from the Latin word for “wedge.” Scribes trained for years in schools. In time, cuneiform recorded laws, letters, prayers and stories, such as the <i>Epic of Gilgamesh</i>, about a king of Uruk.</p>
      <table class="data">
        <tr><th>invention</th><th>what it did</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: 'Wedges pressed into clay',
  },
  {
    kicker: '2.4', title: 'The first empires', sub: 'Sargon of Akkad and Hammurabi of Babylon',
    body: `
      <p class="lede">An <b>empire</b> is a land with many peoples and places under one ruler. The first one in Mesopotamia was built by force.</p>
      <ul class="rules">
        <li><b>Sargon</b>, king of Akkad, conquered the city-states of Sumer and lands to the north. He ruled from about ${bce(M.SARGON.from)} to ${bce(M.SARGON.to)} (these dates are traditional and uncertain). His Akkadian Empire was one of the world’s first.</li>
        <li>Later, the city of <b>Babylon</b> rose. Its king <b>Hammurabi</b> (ruled about ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)}) conquered most of Mesopotamia and made Babylon a great city of trade.</li>
      </ul>
      <p>Empires rose and fell again and again in this open, flat land, which had few natural barriers to stop an army. The figure shows them in turn, in ${red('red')}: the city-states of Sumer, then each empire at its largest (outlines simplified).</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: 'Empires of Mesopotamia',
  },
  {
    kicker: '2.5', title: 'Hammurabi’s code', sub: 'written law',
    body: `
      <p class="lede">Hammurabi had about ${M.HAMMURABI.laws} laws carved on a stone pillar, a <b>stele</b>, and set up for people to see. It was found in ${M.HAMMURABI.found} and is now in the Louvre museum in Paris.</p>
      <p>The laws covered trade, farming, family life, injuries and crimes. Two from an old translation:</p>
      <blockquote>Law ${M.LAWS[0].n}: “${M.LAWS[0].text}”<br>Law ${M.LAWS[2].n}: “${M.LAWS[2].text}”</blockquote>
      <ul class="rules">
        <li>Punishments were often harsh, and matched the crime: “an eye for an eye.”</li>
        <li>But they were not equal. Hurting a noble cost more than hurting a commoner or an enslaved person.</li>
        <li>Because the laws were written down and public, everyone could know the rules, and judges were expected to follow them. That idea, rule by written law, still matters today.</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: 'The laws in stone',
  },
  {
    kicker: '2.6', title: 'Later empires and the Phoenicians', sub: 'Assyria, Babylon again, and the alphabet',
    body: `
      <p class="lede">Over the next thousand years, new empires took over Mesopotamia.</p>
      <ul class="rules">
        <li>The <b>Assyrians</b>, from the north, built a feared army with iron weapons, chariots and siege machines. From their capital, Nineveh, they ruled lands from Mesopotamia to Egypt, until their enemies destroyed Nineveh in ${bce(M.NINEVEH)}.</li>
        <li>Babylon rose again. Its king <b>Nebuchadnezzar II</b> (ruled ${bce(M.NEBU.from)}–${bce(M.NEBU.to)}) rebuilt the city with the blue-glazed Ishtar Gate. In ${bce(M.CYRUS)}, the Persians under Cyrus the Great took Babylon.</li>
      </ul>
      <p>On the Mediterranean coast lived the <b>Phoenicians</b>, sea traders from cities such as Tyre and Sidon. ${blue('Their ships')} carried goods, and ideas, across the sea. By about ${bce(M.ALPHABET.y)} they used an <b>alphabet</b> of ${M.ALPHABET.letters} letters, each standing for one sound. It was far easier to learn than cuneiform’s hundreds of signs. The Greeks borrowed it and added vowels, and the alphabet you are reading grew from theirs.</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: 'Assyria, Babylon and the sea traders',
  },
];

export const PLATES = {
  land: { text: 'Southwest Asia, with the Mediterranean Sea to the west and the Persian Gulf to the southeast.', facts: () => [] },
  crescent: { text: 'The Fertile Crescent: a curve of land watered by rivers and rain, where farming began.', facts: () => [] },
  rivers: { text: 'The Tigris and the Euphrates: both rise in the mountains of what is now Turkey and flow to the Persian Gulf.', facts: () => [] },
  cities: { text: 'Some of Mesopotamia’s great cities.', facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: 'Each empire at its largest, in turn (outlines simplified).', facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `about ${bce(e.from)}–${bce(e.to)}`]]; } },
  phoenicians: { text: 'Phoenician ships traded across the Mediterranean, carrying cedar wood, purple-dyed cloth, glass and their alphabet.', facts: () => [['alphabet', `${M.ALPHABET.letters} letters, by about ${bce(M.ALPHABET.y)}`]] },
  river: { text: 'The river rises each spring with melting snow from the northern mountains.', facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: 'Irrigation canals: a gate lets river water into the main canal, and smaller canals carry it to each field.', facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: 'Fields of barley and wheat, watered by the canals.', facts: () => [] },
  silt: { text: 'Silt: fine, rich mud the flood leaves behind. It made Mesopotamia’s soil fertile.', facts: () => [] },
  ziggurat: { text: 'The ziggurat: a stepped temple of mud brick at the heart of the city, with a shrine to the city’s god on top.', facts: () => [['the ziggurat of Ur, base', `about ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: 'A thick wall of mud brick kept out raiders and rival city-states.', facts: () => [['Uruk’s wall', `about ${M.URUK_WALL} km long`]] },
  homes: { text: 'Houses and workshops of mud brick, packed along narrow streets.', facts: () => [] },
  worshippers: { text: 'People brought offerings to the temple, which also stored grain and ran workshops.', facts: () => [] },
  classes: { text: 'Sumer’s social classes, from the few at the top to the many who farmed.', facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: 'A clay tablet: written on wet, then dried in the sun or baked to last.', facts: s => [['wedges pressed', `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: 'A scribe presses the end of a cut reed into the clay: each press makes a wedge.', facts: () => [['first used', `about ${bce(M.WRITING)}, for records of goods`]] },
  wheel: { text: `The wheel: in use in Mesopotamia by about ${bce(M.WHEEL)}, for pottery and for carts.`, facts: () => [] },
  stele: { text: 'Hammurabi’s stele: at the top, the king stands before Shamash, the god of justice; the laws are carved below.', facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}, at Susa in Iran`]] },
  law: { text: 'The law being read.', facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
