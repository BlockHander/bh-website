// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const W = n => `<i>${work(n).title}</i>`;
const H = M.HENGE, P = M.PLAN, B = M.BEAKER, C = M.CONG, L = M.LASCAUX;

export const PAGES = [
  {
    kicker: 'Unit 1', title: 'Global Prehistory', sub: '30,000–500 BCE',
    body: `
      <p class="lede">People made images long before they wrote. The eleven required works of this unit come from every inhabited continent, and they span more than twenty thousand years, from charcoal animals on stone slabs in Namibia to a stone circle in England and a shard of pottery in the Solomon Islands.</p>
      <p>None of them comes with a written explanation. What they meant is reconstructed from where they were found, what they are made of, how they were made, and what later peoples did with similar things. That is the unit’s lesson: art before writing is evidence, and its interpretations change as the evidence does.</p>
      <p>The figure runs the clock forward on a log scale (so 25,500 BCE and 1000 BCE both get room): each work rises, ${red('red')}, at its find site when the clock reaches its date.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        <tr><td>1.1</td><td>Cultural influences on prehistoric art</td><td>1, 9, 10</td></tr>
        <tr><td>1.2</td><td>Materials, processes and techniques</td><td>3, 4, 5, 6, 7, 11</td></tr>
        <tr><td>1.3</td><td>Theories and interpretations</td><td>2, 8</td></tr>
      </table>
      <p>The periods are named for stone tools: <b>Paleolithic</b> (Old Stone Age), <b>Mesolithic</b> (Middle) and <b>Neolithic</b> (New Stone Age: farming, herding, settled villages, pottery and polished stone). Unit 1 is about ${M.UNIT.share} of the multiple-choice section.</p>`,
    cam: { target: [ST.map, 0, 1.2], az: 0, el: 66, dist: 74 }, lit: 'w8', look: {}, scene: 'map',
    fig: 'Eleven works, four continents',
  },
  {
    kicker: '1.1', title: 'The Apollo 11 stones', sub: 'the oldest required work, painted on portable slabs',
    body: `
      ${plate(1)}
      <p class="lede">In 1969 the archaeologist Wolfgang Erich Wendt was digging a rock shelter in the Huns Mountains of southern Namibia when the Apollo 11 astronauts landed on the Moon; he named the cave after the mission.</p>
      <p>Deep in its floor he found ${M.SLABS} slabs of stone painted with animals in charcoal, ochre and white. Charcoal and ostrich eggshell from the same layer gave radiocarbon dates of ${M.STRATA[2].bp}: these are among the oldest figurative images in Africa. One shows a feline-like animal with what may be human hind legs, possibly a <b>therianthrope</b>, part animal, part human, a figure that recurs in the art of shamanic cultures.</p>
      <p>The slabs were <b>portable</b>, painted on stone brought into the cave, not on its walls. The figure digs a trench down through the floor: ${red('red')} the layer with the slabs, lifted out one by one. Its upper and lower layers are a schematic; the slabs’ layer and dates are Wendt’s.</p>
      <p>On the exam: the earliest art is found worldwide, and it shares a concern with the natural world, animals above all, and humans’ place in it.</p>`,
    cam: { target: [ST.strata + 1.2, -0.9, 0], az: -14, el: 16, dist: 26 }, lit: 'slabs', look: {}, scene: 'strata',
    fig: 'Digging down to the slabs',
  },
  {
    kicker: '1.1', title: 'The Ambum stone', sub: 'a creature in stone from the New Guinea highlands',
    body: `
      ${plate(9)}
      <p class="lede">A small figure, about ${M.AMBUM.cm} cm tall, ground from greywacke, a hard stone: a long-snouted animal head on a hunched body, arms folded to the chest.</p>
      <p>It was found in the Ambum Valley of Papua New Guinea’s Enga highlands and dated to about 1500 BCE. What it shows is uncertain: an echidna (a spiny anteater the highlanders hunted and prized), the embryo of a bird or animal, or an ancestor-spirit. Its base may have served as a pestle for pounding food, and the Enga, who found it centuries later, kept such stones in ritual houses as objects of power.</p>
      <p>It shows two things the unit stresses: the earliest Pacific arts came with peoples who reached New Guinea over land bridges and short sea crossings when sea levels were lower, and a practical object and a ritual one need not be separate things.</p>
      <p>The figure turns it on a plinth; ${red('red')}, the snout.</p>`,
    cam: { target: [ST.ambum, 1.2, 0], az: 20, el: 12, dist: 9 }, lit: 'ambum', look: {}, scene: 'ambum',
    fig: 'The Ambum stone',
  },
  {
    kicker: '1.1', title: 'The Tlatilco female figurine', sub: 'a figure with two faces from a village burial',
    body: `
      ${plate(10)}
      <p class="lede">Tlatilco was a farming village in the Valley of Mexico, now under Mexico City. Its burials held hundreds of small clay figurines, most of them female, with wide hips and thighs, small arms and elaborate hair.</p>
      <p>This one has <b>two faces and three eyes</b> sharing one head. That the figurines show women in this exaggerated way suggests fertility; that some are doubled or masked suggests something beyond the everyday: duality, transformation, the supernatural. The CED connects these features to <b>shamanism</b>, a religion of spirit journeys that the first Americans may have brought with them from Asia.</p>
      <p>The figurines were made by hand, not in molds, and buried with the dead, among them women and children: they belong to the cultural practices of settlement and burial that the unit names.</p>
      <p>The figure: a paper figure with the Tlatilco proportions, its ${red('second face')} red.</p>`,
    cam: { target: [ST.tlatilco, 1.2, 0], az: 16, el: 10, dist: 8 }, lit: 'tlatilco', look: {}, scene: 'tlatilco',
    fig: 'Two faces, wide hips',
  },
  {
    kicker: '1.2', title: 'The camelid sacrum', sub: 'a bone that already looked like an animal',
    body: `
      ${plate(3)}
      <p class="lede">Found in 1870 at Tequixquiac, north of Mexico City, this is the sacrum (the triangular bone at the base of the spine) of an extinct camelid, a relative of the llama, dated 14,000–7000 BCE.</p>
      <p>Its shape already suggests the head of a dog or coyote. The carver added only a little: holes for nostrils at the tip, and lines that sharpen the features. The work is about choosing a material that suggests an image and finishing what nature began, a habit the CED notes across early American art (“adapts animal images to the natural contours of the chosen materials”).</p>
      <p>The bone’s name may matter too: <i>os sacrum</i>, “sacred bone” in Latin, a name European anatomists gave it, not the carver. The pelvis held new life, and some scholars read the carving as tied to rebirth; that reading is a hypothesis.</p>
      <p>The figure: the bone, and ${red('in red')} the few marks the carver made, appearing one by one.</p>`,
    cam: { target: [ST.sacrum, 0.6, 0.2], az: -20, el: 30, dist: 9 }, lit: 'sacrum', look: {}, scene: 'sacrum',
    fig: 'A bone, finished as a head',
  },
  {
    kicker: '1.2', title: 'Running horned woman', sub: 'rock painting from a green Sahara',
    body: `
      ${plate(4)}
      <p class="lede">The plateau of Tassili n’Ajjer in southeastern Algeria holds thousands of paintings and engravings on its rock shelters. This one, 6000–4000 BCE, shows a woman running, with horns on her head, her body dotted with paint or scars, and fringes streaming from her arms and legs.</p>
      <p>When it was painted the Sahara was grassland, with lakes, cattle and the people who herded them: the <b>African Humid Period</b> lasted from about ${-M.SAHARA.wet[0]} to ${-M.SAHARA.wet[1]} BCE. As it ended the region became desert, and the paintings record the change: wild animals and hunters first, herds of cattle later, then horses and camels.</p>
      <p>Her horns may be a headdress, and her dotting body paint; the figure is often read as a goddess or a dancer in a ritual, perhaps tied to agriculture. Pigment was ground from ochre and other minerals and mixed with a binder (milk, egg or plant juices are suggested).</p>
      <p>The figure: ${red('red')} the running figure on the shelter wall, one stride after another; ${'<span style="color:var(--blue)">blue</span>'} the water of the green Sahara, drying up as the clock runs from ${M.fmtYear(M.SAHARA.from)} to ${M.fmtYear(M.SAHARA.to)}.</p>`,
    cam: { target: [ST.tassili, 1.7, 0], az: 8, el: 12, dist: 13 }, lit: 'runner', look: {}, scene: 'tassili',
    fig: 'A runner, and a drying Sahara',
  },
  {
    kicker: '1.2', title: 'Beaker with ibex motifs', sub: 'painted pottery from a cemetery at Susa',
    body: `
      ${plate(5)}
      <p class="lede">A tall, thin-walled cup, ${B.h} cm high, made at Susa in southwestern Iran about 4200–3500 BCE and buried in its cemetery.</p>
      <p>Its painting is organized in horizontal <b>registers</b>. At the top, a frieze of long-necked wading birds; below, a band of stretched-out dogs (sometimes read as running, sometimes as reclining); and filling most of the body, an <b>ibex</b> (a wild mountain goat) whose curved horns swell into two great circles that enclose a geometric motif. Animals are reduced to a few geometric shapes, and the shapes fit the cup: abstraction in the service of a curving surface.</p>
      <p>Iran produced ceramics from the eighth millennium BCE; in the fourth, the <b>potter’s wheel</b> (or a slow turntable) spread and vessel forms grew more refined. Whether this beaker was thrown on a wheel is debated, but its thin walls and even profile show a practised potter’s control. Pots like it, placed in graves, suggest status and belief in a life after death.</p>
      <p>The figure turns the cup: ${red('red')} the ibex register, ${'<span style="color:var(--blue)">blue</span>'} the dogs and the birds above it.</p>`,
    cam: { target: [ST.beaker, 1.9, 0], az: 0, el: 10, dist: 13 }, lit: 'ibex', look: {}, scene: 'beaker',
    fig: 'Registers on a turning cup',
  },
  {
    kicker: '1.2', title: 'Anthropomorphic stele', sub: 'a standing stone made a person',
    body: `
      ${plate(6)}
      <p class="lede">A slab of sandstone from the Arabian Peninsula, fourth millennium BCE, carved in low relief with just enough to make it a person: a face, a double cord over the shoulders, a belt, and a <b>double-bladed dagger</b> at the waist.</p>
      <p>A <b>stele</b> is an upright stone slab carved with images or writing. <i>Anthropomorphic</i> means “in human form.” The CED counts it among the “impressive funerary steles from Saudi Arabia and Yemen”: such stones probably stood at graves or sacred places, marking and perhaps standing for the dead.</p>
      <p>The features are simplified and set flat against the slab; the stone stays a stone. The dagger and the belt tell of status (a weapon, perhaps a warrior), and the cord may be a sign of rank or dress.</p>
      <p>The figure: the slab and its raised shapes, ${red('red')} the dagger.</p>`,
    cam: { target: [ST.stele, 1.75, 0], az: 14, el: 8, dist: 13 }, lit: 'stele', look: {}, scene: 'stele',
    fig: 'A stone with a belt and a dagger',
  },
  {
    kicker: '1.2', title: 'Jade cong', sub: 'square outside, round inside: Liangzhu, China',
    body: `
      ${plate(7)}
      <p class="lede">The Liangzhu culture of the Yangzi delta, 3300–2200 BCE, buried its elite with jade: discs (<i>bi</i>), axes and <b>cong</b>, tubes square outside and round inside.</p>
      <p>Jade (here nephrite) is about ${C.mohsJade} on the Mohs scale of hardness, harder than iron (about ${C.mohsIron}): it cannot be carved with metal, let alone stone. It was worked by <b>abrasion</b>, sawn with cords or blades carrying wet sand and ground and drilled, a slow process that made each piece a display of labor and value. The bore was drilled from both ends.</p>
      <p>The cong’s corners carry stylized faces, eyes and mouths, possibly a god or a spirit-mask, repeated tier on tier. Later Chinese texts called the round <i>bi</i> a symbol of heaven and the square of earth; reading the cong, round inside square, as joining heaven and earth is an interpretation from much later sources, not from Liangzhu itself.</p>
      <p>This was the start of a five-thousand-year Chinese tradition of jade. The figure: ${red('red')} the round bore, ${'<span style="color:var(--blue)">blue</span>'} a cord sawing a corner.</p>`,
    cam: { target: [ST.cong, 1.6, 0], az: -24, el: 20, dist: 14 }, lit: 'bore', look: {}, scene: 'cong',
    fig: 'Round inside, square outside',
  },
  {
    kicker: '1.2', title: 'Terra cotta fragment, Lapita', sub: 'the pottery of the first voyagers into the far Pacific',
    body: `
      ${plate(11)}
      <p class="lede">A shard of fired clay from the Reef Islands, in the Solomon Islands, about 1000 BCE, with patterns pressed and incised into it before firing.</p>
      <p>Lapita potters decorated their wares with <b>dentate stamping</b>: a toothed tool pressed into the wet clay, making rows of tiny dots, here and there building stylized faces. The name comes from a site in New Caledonia excavated in 1952. The pottery marks a migration: from the Bismarck Archipelago, about ${-M.LAPITA[0].y} BCE, Lapita people sailed east in outrigger canoes to islands no one had reached, as far as Fiji, Tonga and Samoa by about ${-M.LAP.to} BCE, some ${M.lapKm.toLocaleString('en-US')} km. They were the ancestors of the Polynesians.</p>
      <p>The CED points to the afterlife of their designs: the same geometric patterns reappear across the region in tattoo, bark cloth (tapa) and carving to this day.</p>
      <p>The figure: islands lit ${red('red')} in the year their first Lapita pottery appears (the dates are approximate), and beside them the fragment, enlarged, its stamped dots forming bands and a face.</p>`,
    cam: { target: [ST.lapita, 0, 1.4], az: 0, el: 58, dist: 38 }, lit: 'lapita', look: {}, scene: 'lapita',
    fig: 'Lapita, island by island',
  },
  {
    kicker: '1.3', title: 'Great Hall of the Bulls, Lascaux', sub: 'paintings in the dark, and what they were for',
    body: `
      ${plate(2)}
      <p class="lede">In ${L.found} four teenagers found the cave of Lascaux in the Dordogne, France. Its first chamber, the <b>Hall of the Bulls</b>, is painted with aurochs (wild cattle, the largest about ${L.bull} m long), horses and deer, 15,000–13,000 BCE.</p>
      <p>The animals overlap and run in all directions, with no ground line. Many are shown in <b>twisted perspective</b>: the body in profile, the horns turned to face the viewer, each part from its most recognizable side. Painters used mineral pigments (ochre for reds and yellows, manganese and charcoal for blacks), applied with pads, brushes and by blowing, working by the light of stone lamps that burned animal fat. Outlines follow the bulges of the rock.</p>
      <p>What were they for? People did not live deep in caves, so the paintings were made for something else. Interpretations have changed with the evidence: <b>hunting magic</b> (Henri Breuil’s, to make the hunt succeed), but the animals painted are not mainly the ones the bones show were eaten (reindeer); sign systems and male and female pairings (André Leroi-Gourhan); <b>shamanism</b>, the cave as a passage to a spirit world, built on ethnographic analogy with living hunter-gatherers (David Lewis-Williams). None is proven.</p>
      <p>Visitors’ breath and lights damaged the paintings, and the cave was closed to the public in ${L.closed}; people now visit replicas. The figure carries a lamp in; the ${red('frieze')} comes out of the dark as it passes.</p>`,
    cam: { target: [ST.lascaux, 1.8, -1.0], az: 6, el: 10, dist: 25 }, lit: 'frieze', look: {}, scene: 'lascaux',
    fig: 'A lamp in the Hall of the Bulls',
  },
  {
    kicker: '1.3', title: 'Stonehenge', sub: 'a stone circle aligned with the sun',
    body: `
      ${plate(8)}
      <p class="lede">Built and rebuilt over a thousand years on Salisbury Plain, c. 2500–1600 BCE in the CED’s dates: a ring of standing stones in a circular ditch and bank.</p>
      <ul>
        <li>The <b>sarsen circle</b>, about ${H.d} m across: ${H.sarsens} uprights of local sandstone (sarsen, from West Woods about ${H.sarsenKm} km north) carrying a ring of lintels.</li>
        <li>Inside, a <b>horseshoe of ${H.trilithons} trilithons</b>, each two uprights and a lintel, the tallest at the back.</li>
        <li>Smaller <b>bluestones</b>, dragged or rafted from the Preseli Hills of Wales, about ${H.bluestoneKm} km away.</li>
      </ul>
      <p>It is <b>post-and-lintel</b> construction, and the builders joined the stones as carpenters join wood: <b>mortise-and-tenon</b> joints lock lintels onto uprights, and tongue-and-groove joints lock lintels to each other.</p>
      <p>Its axis points to the <b>midsummer sunrise</b> (about ${H.axis}° east of north), past the Heel Stone, and the other way to the midwinter sunset: awareness of astronomical cycles, as the CED puts it. Was it a calendar, a temple of the sun, a cemetery (cremation burials were placed there), a place of healing (the bluestones were thought to cure)? Radiocarbon dating, studies of the stones’ sources and of nearby Durrington Walls (a great timber circle and village, perhaps the builders’ home) keep changing the answer.</p>
      <p>The figure runs one year: the sun’s rising point moves along the horizon and lines up with the ${red('axis')} at midsummer.</p>`,
    cam: { target: [ST.henge + 6, 0, 0.3], az: 0, el: 58, dist: 66 }, lit: 'sun', look: {}, scene: 'henge',
    fig: 'Midsummer sunrise on the axis',
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ...Object.fromEntries(M.STRATA.map((L, i) => [`layer${i}`, { text: `${L.name}: ${L.bp}.${L.slabs ? ' Radiocarbon dates from charcoal and ostrich eggshell in this layer (Wendt 1976).' : ' A schematic of the dig, not a measured section.'}`, facts: () => [['age', L.bp]] }])),
  slabs: { text: `The ${M.SLABS} painted slabs: animals in charcoal, ochre and white, on stone brought into the cave. Now in the National Museum of Namibia, Windhoek.`, facts: () => [['found', '1969 (Wendt)'], ['dated', M.STRATA[2].bp]] },
  ambum: { text: 'The Ambum stone: greywacke, ground into a long-snouted creature with folded arms. An echidna, an embryo, an ancestor: its meaning is uncertain.', facts: () => [['height', `about ${M.AMBUM.cm} cm`], ['date', work(9).date]] },
  snout: { text: 'The snout: long and tubular, bending down from a domed head. It suggests an echidna’s snout, a bird’s bill or a curled embryo; no one knows which was meant.', facts: () => [['height', `about ${M.AMBUM.cm} cm`]] },
  faces: { text: 'One head, two faces side by side: two noses, two mouths and three eyes, the middle one shared. Read as duality or transformation, part of a shamanic religion.', facts: () => [['faces', '2'], ['eyes', '3']] },
  tlatilco: { text: 'A Tlatilco figurine: handmade clay, wide hips, small arms, and a head with two faces and three eyes. Buried with the dead.', facts: () => [['date', work(10).date], ['medium', work(10).medium]] },
  sacrum: { text: 'The sacrum of an extinct camelid, carved at the tip with nostrils so that the bone reads as a canine head.', facts: () => [['found', '1870, Tequixquiac'], ['date', work(3).date]] },
  water: { text: `A green Sahara: lakes and grassland during the African Humid Period, about ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} BCE, drying out after.`, facts: s => [['year', M.fmtYear(M.saharaYear(M.U(s, 'tassili')))]] },
  runner: { text: 'Running horned woman: horns, a dotted body, fringed arms and legs, mid-stride. Pigment on rock at Tassili n’Ajjer.', facts: () => [['date', work(4).date], ['medium', work(4).medium]] },
  beaker: { text: `Beaker with ibex motifs, from the cemetery at Susa: thin-walled painted terra cotta, ${B.h} cm high and ${B.d} cm across.`, facts: () => [['height', `${B.h} cm`], ['date', work(5).date]] },
  ...Object.fromEntries(M.REGISTERS.map(r => [r.key, { text: `${r.name}: one of the beaker’s painted registers, the animal reduced to geometric shapes that wrap the cup.`, facts: () => [['register', r.name]] }])),
  stele: { text: 'The anthropomorphic stele: a sandstone slab with a face, a double cord, a belt and a double-bladed dagger in low relief.', facts: () => [['date', work(6).date], ['medium', work(6).medium]] },
  cong: { text: `The jade cong: ${C.tiers} tiers, square outside with faces at the corners, a round bore drilled from both ends.`, facts: () => [['date', work(7).date], ['culture', 'Liangzhu']] },
  bore: { text: 'The round bore, drilled from both ends with tubes or drills and wet sand. Round inside square: later texts link the circle to heaven, the square to earth.', facts: () => [['drilled', 'from both ends']] },
  saw: { text: `Abrasion: jade (${C.mohsJade} on the Mohs scale) is harder than iron (${C.mohsIron}), so it was sawn and ground with abrasive sand, not carved.`, facts: () => [['jade', `Mohs ${C.mohsJade}`], ['iron', `Mohs ${C.mohsIron}`]] },
  lapita: { text: `Lapita pottery spreading east, island by island, from the Bismarck Archipelago (about ${-M.LAPITA[0].y} BCE) to Samoa (about ${-M.LAP.to} BCE). Dates are approximate.`, facts: s => { const y = M.lapYear(M.U(s, 'lapita')), r = M.LAPITA.filter(p => p.y <= y); return [['year', M.fmtYear(y)], ['latest', r.length ? r.sort((a, b) => b.y - a.y)[0].name : '—']]; } },
  shard: { text: `${work(11).title}, Reef Islands: part of a pot wall decorated before firing by dentate stamping, rows of dots pressed in with a toothed tool, here in bands and a stylised face.`, facts: () => [['date', work(11).date], ['technique', 'dentate stamping']] },
  frieze: { text: `The Hall of the Bulls: aurochs, horses and deer overlapping on the walls and ceiling, the largest bull about ${L.bull} m long.`, facts: () => [['found', `${L.found}`], ['closed', `${L.closed}`]] },
  lamp: { text: 'A stone lamp: a hollow stone holding animal fat and a wick. Painters worked deep in the cave by its light.', facts: () => [['fuel', 'animal fat']] },
  circle: { text: `The sarsen circle: about ${H.d} m across, ${H.sarsens} uprights and a continuous ring of lintels, locked with mortise-and-tenon and tongue-and-groove joints.`, facts: () => [['diameter', `about ${H.d} m`], ['sarsens from', `about ${H.sarsenKm} km`]] },
  trilithons: { text: `The ${H.trilithons} trilithons, in a horseshoe open toward the midsummer sunrise, the tallest at the closed end.`, facts: () => [['trilithons', `${H.trilithons}`]] },
  earthwork: { text: `The earthwork, the monument’s first phase: a circular ditch with a bank inside it, about ${2 * P.ditchR} m across and open to the north-east, the ${P.aubrey} Aubrey holes inside the bank, and the Avenue, two banks about ${P.avenue} m apart running out along the axis.`, facts: () => [['enclosure', `about ${2 * P.ditchR} m across`], ['Heel Stone', `about ${P.heel} m out`]] },
  bluestones: { text: `The bluestones, smaller stones brought from the Preseli Hills of Wales, about ${H.bluestoneKm} km away: a circle inside the sarsens and a horseshoe inside the trilithons.`, facts: () => [['from', `about ${H.bluestoneKm} km`], ['height', `about ${P.blueH} m`]] },
  heel: { text: 'The Heel Stone, outside the circle on the axis: from the centre, the midsummer sun rises near it.', facts: () => [['on', 'the solstice axis']] },
  sun: { text: `The rising sun over one year: its bearing swings between about 130° (midwinter) and about ${H.axis}° (midsummer) east of north.`, facts: s => { const u = M.U(s, 'henge'); return [['month', M.monthOf(u)], ['sunrise bearing', `${Math.round(M.sunBearing(u))}°`]]; } },
};
