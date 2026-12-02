// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Ancient Egypt and Kush', sub: 'kingdoms of the Nile',
    body: `
      <p class="lede">Egypt is mostly desert. But through it runs ${blue('the Nile')}, and along its banks lies a narrow ribbon of ${red('rich farmland')}. On that ribbon, one of the world’s longest-lasting civilizations grew up.</p>
      <p>Egypt’s kings, the <b>pharaohs</b>, ruled for about 3,000 years. They built pyramids and temples that still stand, and their scribes wrote in <b>hieroglyphs</b>. Up the river to the south, in Nubia, rose another great kingdom: <b>Kush</b>, Egypt’s trading partner, rival, and for a time its ruler.</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: 'The Nile and its valley',
  },
  {
    kicker: '3.1', title: 'The gift of the Nile', sub: 'flood, black land and red land',
    body: `
      <p class="lede">The Nile is about ${k(M.NILE_KM)} km long, one of the two longest rivers on Earth. It flows <b>north</b>, from the mountains of East Africa to the Mediterranean Sea.</p>
      <p>Each summer, rains far to the south made the river rise and spill over its banks. When the water went down, it left a layer of dark, rich silt. The Greek historian Herodotus called Egypt “the gift of the river.”</p>
      ${rows(['season', 'what happened'], [['Akhet', 'the flood, June to September'], ['Peret', 'planting and growing in the wet silt'], ['Shemu', 'harvest, while the river was low']])}
      <p>Egyptians called their farmland <b>Kemet</b>, “the black land,” for the color of its soil, and the desert around it “the red land.” The desert also protected Egypt from invaders. A tool called the <b>shaduf</b>, a pole with a bucket, lifted water from the river to the fields in the dry months.</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: 'The year of the Nile',
  },
  {
    kicker: '3.2', title: 'Pharaohs and a united Egypt', sub: 'Upper and Lower Egypt become one',
    body: `
      <p class="lede">At first there were two kingdoms: ${red('Upper Egypt')}, the long valley in the south, and ${blue('Lower Egypt')}, the wide delta in the north. (They are named by the river: upriver is “up.”) About ${bce(M.UNITE)}, a king of Upper Egypt, remembered as Narmer or Menes, united them.</p>
      <p>From then on, Egypt’s kings wore a double crown. Later they were called <b>pharaoh</b>, which means “great house.” Egyptians believed the pharaoh was a god on Earth, who kept order and made the Nile flood. A line of rulers from one family is a <b>dynasty</b>.</p>
      ${rows(['from the top', 'role'], M.CLASSES)}
      <p>Most Egyptians were farmers. They paid taxes in crops and, when the river flooded their fields, worked on the pharaoh’s building projects.</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: 'Two lands become one',
  },
  {
    kicker: '3.3', title: 'Religion and the afterlife', sub: 'many gods, mummies and the weighing of the heart',
    body: `
      <p class="lede">Egyptians worshipped many gods, and believed life went on after death, in an afterlife much like Egypt itself.</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>To live on, the body had to be kept. Priests made a <b>mummy</b>: they removed the organs, dried the body with a salt called natron, and wrapped it in linen. It took about ${M.MUMMY_DAYS} days.</li>
        <li>Tombs were filled with food, furniture and treasure for the next life, and painted with prayers and spells.</li>
        <li>In the afterlife, the god Anubis weighed the dead person’s ${red('heart')}, which held their deeds, against ${blue('the feather of Ma’at')}, goddess of truth. A heart no heavier than the feather passed on to a happy afterlife.</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: 'The weighing of the heart',
  },
  {
    kicker: '3.4', title: 'The pyramids', sub: 'tombs for the pharaohs',
    body: `
      <p class="lede">The pyramids were tombs for pharaohs of the Old Kingdom. The first, the step pyramid of King Djoser, was built about ${bce(M.DJOSER)}.</p>
      <p>The largest is the <b>Great Pyramid</b> at Giza, built for Khufu about ${bce(M.KHUFU.y)}. It was about ${M.KHUFU.h} meters tall, with a base about ${M.KHUFU.base} meters on each side, made of about ${(M.KHUFU.blocks / 1e6).toFixed(1)} million stone blocks. For almost 4,000 years, nothing people built was taller.</p>
      <ul class="rules">
        <li>Builders laid the blocks in layers called <b>courses</b>, dragging them up ramps on wooden sledges (the figure shows ${M.BUILD.courses} courses instead of more than 200).</li>
        <li>Smooth white casing stones covered the steps when it was done.</li>
        <li>The workers were not slaves, as people once thought. Experts estimate ${k(M.KHUFU.workers[0])} to ${k(M.KHUFU.workers[1])} paid workers and farmers, fed on bread and beer, built it over about 20 years.</li>
      </ul>
      <p>A project this big shows how much power the pharaoh had: to plan it, and to feed and organize the workers, took a strong government.</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: 'Course by course',
  },
  {
    kicker: '3.5', title: 'Hieroglyphs and the three kingdoms', sub: 'writing, and 3,000 years of history',
    body: `
      <p class="lede">Egyptian scribes wrote in <b>hieroglyphs</b>, hundreds of picture signs, on stone and on <b>papyrus</b>, a paper made from Nile reeds.</p>
      <p>For over a thousand years, no one could read them. Then, in ${M.ROSETTA.found}, French soldiers found the <b>Rosetta Stone</b>: one decree from ${bce(M.ROSETTA.decree)} in ${M.ROSETTA.scripts.join(', ')}. Using the Greek, Jean-François Champollion worked out the hieroglyphs in ${M.ROSETTA.read}.</p>
      ${rows(['period', 'about', 'known for'], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>New Kingdom rulers included <b>Hatshepsut</b> (about ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}), one of the few women pharaohs, and <b>Ramses II</b> (${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)}), who built Abu Simbel.</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: 'Three kingdoms and one stone',
  },
  {
    kicker: '3.6', title: 'The kingdom of Kush', sub: 'Nubia, up the Nile',
    body: `
      <p class="lede">South of Egypt, past the rapids called cataracts, lay <b>Nubia</b>. There the kingdom of ${red('Kush')} grew rich on gold, ivory, ebony and trade along the river.</p>
      <ul class="rules">
        <li>Egypt and Kush traded and fought for centuries. In the New Kingdom, Egypt conquered Kush, and Kushites took up many Egyptian customs and gods.</li>
        <li>Then the tables turned. About ${bce(M.KUSH.piye)}, King Piye of Kush marched north and conquered ${blue('Egypt')}. Kushite kings ruled Egypt as pharaohs, the 25th Dynasty, until the Assyrians drove them south in the 600s BCE.</li>
        <li>Kush moved its capital south to <b>Meroë</b>, a center of iron-making. Kush built more pyramids than Egypt did, and developed its own writing.</li>
      </ul>
      <p>Kush lasted until about ${M.KUSH.end} CE, about a thousand years after it left Egypt.</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: 'Kush conquers Egypt',
  },
];

export const PLATES = {
  land: { text: 'Northeast Africa: desert on both sides of the river.', facts: () => [] },
  nile: { text: 'The Nile, flowing north to the Mediterranean.', facts: () => [['length', `about ${k(M.NILE_KM)} km`]] },
  upper: { text: 'Upper Egypt: the long, narrow valley in the south, upriver.', facts: () => [] },
  lower: { text: 'Lower Egypt: the wide, wet delta in the north, where the river splits before the sea.', facts: s => [['now', M.united(s.c) > 0.5 ? 'united with Upper Egypt' : 'a separate kingdom'], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: 'Egypt, which Kush conquered in the 700s BCE.', facts: () => [] },
  kush: { text: 'Kush, in Nubia, south of Egypt: rich in gold, and later famous for iron.', facts: () => [['conquered Egypt', `about ${bce(M.KUSH.piye)}`], ['lasted until', `about ${M.KUSH.end} CE`]] },
  places: { text: 'Some of the great places of the Nile.', facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: 'The red land: desert that almost never sees rain. It protected Egypt from invaders.', facts: () => [] },
  blackland: { text: 'The black land: Kemet, the dark farmland along the river.', facts: () => [] },
  silt: { text: 'Silt: mud left by the flood, renewing the soil every year.', facts: () => [] },
  river: { text: 'The Nile at its usual level.', facts: () => [] },
  inundation: { text: 'The flood: the Nile rose every summer, covering the fields.', facts: s => [['now', M.season(s.c)]] },
  crops: { text: 'Wheat, barley and flax, planted in the wet silt as the flood went down.', facts: () => [] },
  shaduf: { text: 'A shaduf: a long pole on a post, a bucket at one end and a weight at the other, to lift water.', facts: () => [] },
  pyramid: { text: 'The Great Pyramid of Khufu at Giza.', facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `about ${M.KHUFU.h} m`], ['base', `about ${M.KHUFU.base} m a side`], ['blocks', `about ${(M.KHUFU.blocks / 1e6).toFixed(1)} million`]] },
  course: { text: 'The course being laid: one layer of blocks, set before the next.', facts: s => [['course', `${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)} of ${M.BUILD.courses} (drawn)`]] },
  ramp: { text: 'A ramp of mud brick and rubble, raised as the pyramid grew. Teams dragged each block up on a sledge.', facts: () => [] },
  scales: { text: 'The weighing of the heart, from the Book of the Dead: the god Anubis tends the balance.', facts: () => [] },
  heart: { text: 'The heart, which Egyptians believed held a person’s deeds and thoughts.', facts: () => [] },
  feather: { text: 'The feather of Ma’at: truth, justice and right order.', facts: () => [] },
  timeline: { text: 'Egypt’s history, from about 3200 BCE.', facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: 'The Old, Middle and New Kingdoms: long times of strong, united rule.', facts: () => M.KINGDOMS.map(K => [K.name, `about ${bce(K.from)}–${bce(K.to)}`]) },
  events: { text: 'Some events of Egypt’s history.', facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: 'The year the timeline has reached.', facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: 'The Rosetta Stone: one decree written three times, in hieroglyphs, Demotic and Greek.', facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}, by Champollion`]] },
};
