// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n = x => x.toLocaleString('en-US');
const C = M.CAPE, D = M.DEITY, N = M.NENE, MD = M.MADOL, MO = M.MOAI, F = M.FIJI;

export const PAGES = [
  {
    kicker: 'Unit 9', title: 'The Pacific', sub: '700–1980 CE',
    body: `
      <p class="lede">The Pacific Ocean covers a third of the earth’s surface. Its more than ${M.UNIT.islands} islands, about ${M.UNIT.inhabited} of them inhabited, are continental, volcanic or coral atolls, and the sea both joins and separates the peoples who live on them.</p>
      <p>The eleven required works of this unit run from a city of basalt built on a reef to a ceremony performed for a queen in 1953. Many were made to be performed, worn, wrapped, exchanged or destroyed: in Pacific arts the <b>act</b> (the dance, the presentation, the unveiling) often carries the meaning, not the object alone. Power and life force, <b>mana</b>, is shown and guarded by covering and by prohibition, <b>tapu</b>.</p>
      <p>The names of the three regions are European: in 1831 the French explorer Jules Dumont d’Urville divided the ocean into <b>Micronesia</b> (“small islands”), <b>Polynesia</b> (“many islands”) and <b>Melanesia</b> (“black islands”). The figure runs the clock from ${M.MAP.from} to ${M.MAP.to} CE on a schematic chart: each work rises, ${red('red')}, at its place in its year; ${blue('blue')}, the Polynesian triangle.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        <tr><td>9.1</td><td>Materials, processes and techniques</td><td>215, 217, 219</td></tr>
        <tr><td>9.2</td><td>Interactions within and across cultures</td><td>216, 218, 220, 221, 223</td></tr>
        <tr><td>9.3</td><td>Theories and interpretations</td><td>213, 214, 222</td></tr>
      </table>
      <p>Unit 9 is about ${M.UNIT.share} of the multiple-choice section.</p>`,
    cam: { target: [ST.map + 0.8, 0, -0.6], az: 0, el: 70, dist: 72 }, lit: 'w213', look: {}, scene: 'map',
    fig: 'Eleven works on one ocean',
  },
  {
    kicker: '9.1', title: '‘Ahu ‘ula (feather cape)', sub: 'a chief’s cape of red and yellow feathers',
    body: `
      ${plate(215)}
      <p class="lede">In Hawaiʻi, chiefs (<b>aliʻi</b>) wore capes and cloaks of feathers, <i>ʻahu ʻula</i>, “red garment.” The larger the garment, the higher the rank.</p>
      <p>The foundation is a net of fibre from the <b>olonā</b> plant, knotted in a fine mesh. To it, in rows, makers tied tiny bundles of feathers so that they overlap like a bird’s plumage: red from the <b>ʻiʻiwi</b> and ʻapapane, yellow from the <b>ʻōʻō</b> and the mamo. Each bird gave only a few feathers. Bird-catchers trapped them on branches smeared with sticky sap; the yellow birds were often plucked and let go, the red ʻiʻiwi more often killed. The cloak of Kamehameha I holds about ${n(C.kam)} mamo feathers. Bold shapes, crescents above all, stand out against the field.</p>
      <p>The rarity of the feathers and the labor of thousands of hours made the cape a display of wealth and rank. It did more than display: worn in battle and ceremony, it shielded the chief’s sacred body, and his <b>mana</b> passed into it. Capes were gifts of state, too. In ${C.cook} the chief Kalaniʻōpuʻu put his own cloak on Captain Cook at Kealakekua Bay; it went to England, then to New Zealand’s national museum, and in ${C.back} it came home to Hawaiʻi.</p>
      <p>On the exam: precious materials as a display of status, covering as protection of mana, and the virtuosity of the making. The figure ties the feathers onto the ${blue('olonā net')} row by row from the hem: ${red('red')} the ʻiʻiwi feathers, paper the yellow.</p>`,
    cam: { target: [ST.cape, 2.3, 0], az: 0, el: 8, dist: 19 }, lit: 'iiwi', look: {}, scene: 'cape',
    fig: 'Feathers tied to a net',
  },
  {
    kicker: '9.1', title: 'Female deity', sub: 'a goddess from Nukuoro, reduced to smooth geometric volumes',
    body: `
      ${plate(217)}
      <p class="lede">Nukuoro is a coral atoll in Micronesia whose people speak a Polynesian language: a <b>Polynesian outlier</b>. Its carvers made wooden figures of deities, <i>tino aitu</i>, from ${D.cmMin} cm to ${D.cmMax} cm tall, all with much the same proportions.</p>
      <p>The forms are pared to essentials: a smooth, egg-shaped head with no face, a long neck, sloping shoulders, arms held a little away from the body, small breasts, the knees slightly bent. Planes and curves meet cleanly; there is no surface decoration. On Nukuoro the gods lived in animals, stones and pieces of wood as well as in these figures, such as the island’s great goddess, which stood in the community temple; and in ceremonies they were dressed with woven bands, mats and headdresses: what we see bare was meant to be covered.</p>
      <p>Most of the figures had left the island before ${D.gone}, and in museums they lost their function. In Europe their simplicity drew modern sculptors such as Alberto Giacometti and Henry Moore: a reception that has nothing to do with what the figures meant on Nukuoro, and an example of how an object’s meaning changes with its setting.</p>
      <p>On the exam: abstraction and simplified form, wood as the medium, and the gap between a work’s original function and its later reception. The figure turns it on a plinth; ${red('red')} the featureless head.</p>`,
    cam: { target: [ST.deity, 2.0, 0], az: 18, el: 10, dist: 15 }, lit: 'deity', look: {}, scene: 'deity',
    fig: 'Smooth volumes, a head with no face',
  },
  {
    kicker: '9.1', title: 'Hiapo (tapa)', sub: 'bark cloth from Niue, painted freehand',
    body: `
      ${plate(219)}
      <p class="lede">Bark cloth, called tapa across Polynesia and <i>hiapo</i> on the island of Niue, is made from the inner bark of the <b>paper mulberry</b>.</p>
      <p>Women stripped the bark, soaked it and beat it with a grooved wooden beater on an anvil until the fibres spread into a thin sheet; pieces were layered and beaten together, <b>felted</b>, into large cloths. Elsewhere in Polynesia patterns were often rubbed on over carved design boards. Niuean women instead painted <b>freehand</b>, in fine dark lines: a grid of panels filled with small geometric motifs, spirals, circles and triangles, and, by the late nineteenth century, plants and human figures. Niueans were among the first in Polynesia to put human figures on bark cloth.</p>
      <p>The art itself is a product of contact. In the 1830s Samoan teachers of the London Missionary Society brought tapa-making to Niue (Niueans may have made bark cloth before). By the late 1800s Niuean women had made the style their own; by the early 1900s it had almost disappeared. Across Polynesia bark cloth was women’s wealth.</p>
      <p>On the exam: the process (beating, felting, painting), the role of women, and how a missionary-era introduction became a distinct local style. The figure beats ${blue('strips of bark')} into one sheet, then paints it ${red('freehand')}, grid first and motifs after.</p>`,
    cam: { target: [ST.hiapo, 0.2, 0], az: 0, el: 52, dist: 15 }, lit: 'paint', look: {}, scene: 'hiapo',
    fig: 'Beaten, then painted freehand',
  },
  {
    kicker: '9.2', title: 'Staff god', sub: 'a god wrapped in bark cloth, from Rarotonga',
    body: `
      ${plate(216)}
      <p class="lede">On Rarotonga, in the Cook Islands, gods were made as long wooden staffs: a carved head at one end, a column of small figures below it, a carved end at the other, and between them a great roll of bark cloth.</p>
      <p>The small figures, frontal and in profile, are usually read as generations of ancestors descending from the god. The wrapping mattered most. Hidden inside it were red feathers and a string of polished pearl shell; the missionary John Williams, who saw the staffs in ${M.STAFF.year}, recorded that these were said to be the <i>manava</i>, the “soul,” of the god. Wrapping kept the god’s power in and people out: the CED’s principle that <b>mana</b> is protected by covering, under <b>tapu</b>.</p>
      <p>Williams described ${M.STAFF.idols} “immense idols” laid at the missionaries’ feet by converts, one wrapped “until it became two or three yards in circumference.” The London Missionary Society stripped many of their cloth, burned some, hung others in the chapel, and sent a few to London as trophies of conversion. The surviving staff in the British Museum lost most of its wrapping and its lower end. Once evidence of “idolatry,” these objects are now studied as records of Rarotongan belief and of the encounter that destroyed most of them.</p>
      <p>On the exam: wrapping as protection of mana, and how missionary contact changed a work’s form and meaning. The figure unwinds the ${red('bark cloth')} to show the ${blue('carved wood')} and the feathers at its heart, then winds it back.</p>`,
    cam: { target: [ST.staff, 4.2, 0], az: 24, el: 8, dist: 30 }, lit: 'tapa', look: {}, scene: 'staff',
    fig: 'Unwrapping the god',
  },
  {
    kicker: '9.2', title: 'Buk (mask)', sub: 'turtle shell from the Torres Strait',
    body: `
      ${plate(218)}
      <p class="lede">The islands of the Torres Strait, between New Guinea and Australia, are known for masks made of <b>turtle shell</b>. This one, from Mabuiag Island, is about ${M.BUK.inch} inches high.</p>
      <p>Plates of shell were heated to soften them, shaped, pierced along their edges and <b>sewn</b> together with fibre into a hollow form. A human face, perhaps a culture hero, is surmounted by a <b>frigate bird</b>, perhaps his totem; a fringe of cassowary feathers once hung from it. Human and animal, sea and sky, are joined in one mask.</p>
      <p>Masks like it are reported to have been worn, with costumes of grass, in funerary ceremonies and in rites to increase harvests and the food supply: the mask was one part of a performance. How exactly this one was used is not known. In July ${M.BUK.lms} the London Missionary Society landed on Erub (Darnley Island), an event islanders mark each year as “the Coming of the Light”; after it, the old ceremonies faded and masks went to collectors. This one is now in the Metropolitan Museum of Art.</p>
      <p>On the exam: the material (turtle shell, heated and sewn), the combination of human and animal, and performance as the setting. The figure brings the ${red('plates')} together into the face and ${blue('sews')} the seams.</p>`,
    cam: { target: [ST.buk, 2.2, 0.6], az: 14, el: 12, dist: 17 }, lit: 'shell', look: {}, scene: 'buk',
    fig: 'Plates of shell, sewn into a face',
  },
  {
    kicker: '9.2', title: 'Tamati Waka Nene', sub: 'a Māori chief in a European oil portrait',
    body: `
      ${plate(220)}
      <p class="lede">Tāmati Wāka Nene was a rangatira (chief) of Ngāti Hao in the Hokianga, of Ngāpuhi. He spoke for the British at Waitangi in ${N.treaty}, and fought on the government’s side in the Northern War of ${N.war[0]}–${N.war[1]}. He died in ${N.died}.</p>
      <p>Gottfried Lindauer, born in Bohemia and trained in Vienna, came to New Zealand in ${N.arrived}. He painted this portrait in ${N.painted}, nineteen years after Nene’s death, from a <b>photograph</b>. Lindauer used the European conventions of the formal portrait: oil on canvas, a three-quarter-length figure against a plain ground, carefully modeled light, a realism close to the photograph’s. But what Nene wears and holds is Māori: a cloak, a greenstone ear pendant, a <i>tewhatewha</i> (a long club) set with pāua shell, and the full facial tattoo, <b>tā moko</b>, painted line by line.</p>
      <p>The patron was Henry Partridge, who commissioned portraits of Māori leaders and in ${N.gift} gave ${N.portraits} of them to the Auckland Art Gallery. Settlers saw them as a record of a people they expected to disappear. Māori see them otherwise: as <b>taonga</b> (treasures) in which ancestors are present, to be greeted, spoken to and mourned.</p>
      <p>On the exam: cross-cultural interaction (a European medium and genre, a Māori subject and his regalia), and the portrait’s two receptions. The figure carries the ${blue('photograph')} onto the canvas by a grid, then draws the ${red('figure')}.</p>`,
    cam: { target: [ST.nene, 2.5, 0], az: 8, el: 8, dist: 18 }, lit: 'figure', look: {}, scene: 'nene',
    fig: 'From photograph to canvas',
  },
  {
    kicker: '9.2', title: 'Navigation chart', sub: 'sticks and shells from the Marshall Islands',
    body: `
      ${plate(221)}
      <p class="lede">Marshall Islanders sailed between their atolls by reading the <b>swells</b>, the long waves of the open ocean. They taught the patterns with charts made of sticks.</p>
      <p>The charts are an open frame of the midribs of coconut fronds, lashed together with fibre. Shells, or the junctions of sticks, mark islands; straight and curved sticks mark the swells and the way they bend (refract) and cross as they meet an island. A navigator felt those patterns in the motion of the canoe. Some charts taught the principles, others mapped one chain of atolls or both.</p>
      <p>A chart was made by one navigator and could be read fully only by him. It was studied and memorized on land and not carried on the voyage: the knowledge was in the navigator, and the chart was its record. Europeans learned of the system late; Captain Winkler of the German navy described it in ${M.CHARTS.winkler}.</p>
      <p>The CED ties the chart to the theme of the sea, which connects and separates Pacific peoples, and to the sailing expertise that carried migrations and exchange across it. On the exam: function (a teaching and memory device, not a map to carry), materials, and knowledge held by designated people. The figure sends ${blue('swells')} across the chart; where they pass the island they bend, as its ${red('curved sticks')} record.</p>`,
    cam: { target: [ST.chart, 0, 0.2], az: 0, el: 58, dist: 15 }, lit: 'curves', look: {}, scene: 'chart',
    fig: 'Swells bending round an island',
  },
  {
    kicker: '9.2', title: 'Presentation of Fijian mats and tapa cloths to Queen Elizabeth II', sub: 'a ceremony, and the photograph that records it',
    body: `
      ${plate(223)}
      <p class="lede">On ${F.day}, Queen Elizabeth II arrived in Fiji, then a British colony, for a ${F.days}-day visit, the first Pacific stop of her Commonwealth tour. She was received with Fijian ceremonies of welcome and exchange.</p>
      <p>The work is the ceremony itself: a <b>performance</b> of costume, scented oil, chant and movement, in which women in procession carried and presented <b>masi</b> (Fijian bark cloth, beaten from mulberry bark, joined with arrowroot paste and painted) and fine mats of <b>pandanus</b>. The visit also included a kava (yaqona) ceremony, at which the Queen was served first. We know the presentation from photographs and short films, which is why the CED lists photographic documentation as part of the medium.</p>
      <p>Masi and mats are women’s wealth, given at births, weddings, funerals and to honoured guests. Such gifts belong to a cycle of <b>reciprocity</b>: the giving binds giver and receiver, each with a part to play. Presented to the British monarch, the gift honoured a guest of the highest rank and stated Fijian status and identity within the colony at the same time.</p>
      <p>On the exam: a work that is an event; exchange and reciprocity; and how the performance engages all the senses. The CED’s caption says “Polynesia,” though Fiji is usually counted in Melanesia. The figure: women carry the ${red('masi')} in procession and lay ${red('mats')} before the ${blue('guest')}.</p>`,
    cam: { target: [ST.fiji + 2.0, 1.3, 0.4], az: 4, el: 18, dist: 25 }, lit: 'masi', look: {}, scene: 'fiji',
    fig: 'Bark cloth carried in procession',
  },
  {
    kicker: '9.3', title: 'Nan Madol', sub: 'a city of basalt built on a reef',
    body: `
      ${plate(213)}
      <p class="lede">Off the east coast of Pohnpei, in Micronesia, nearly a hundred artificial islets stand on the reef, separated by canals: the ceremonial and political center of the <b>Saudeleur Dynasty</b>, which ruled the island until about 1628.</p>
      <p>The islets were raised from the reef with coral rubble and walled with <b>basalt</b>, which forms naturally in long, prismatic columns. Builders laid the columns in alternating courses, lengthwise and crosswise like a log cabin (<b>header and stretcher</b>), and filled the cores with coral rubble, with no mortar. Around the royal mortuary islet, <b>Nandauwas</b>, the walls rise about ${MD.wallM} m; one cornerstone weighs some ${MD.cornerT} tonnes. The stone came from the other side of Pohnpei, more than ${MD.km} km away; how it was moved is unknown.</p>
      <p>The city had two parts: Madol Pah, where the rulers lived and governed, and Madol Powe, of priests and tombs. Pohnpeian tradition says the twin sorcerers Olisihpa and Olosohpa built it, the stones flying into place; the last Saudeleur was overthrown by the hero Isokelekel, whose system of chiefs survives. Archaeology has changed the dates and the reading: islet-building began centuries before the walls, which date from about 1200, and the city is now read as the work of a strongly stratified society that could command labor for some ${n(MD.totalT)} tonnes of stone. In ${MD.unesco} it became a World Heritage Site, and was listed as in danger the same year.</p>
      <p>On the exam: who commanded it and why (power made visible), the construction, and how oral tradition and archaeology interpret it. The figure raises a walled enclosure course by course: ${red('red')} the basalt columns, ${blue('blue')} the coral fill.</p>`,
    cam: { target: [ST.madol, 0.8, 0], az: 22, el: 30, dist: 25 }, lit: 'basalt', look: {}, scene: 'madol',
    fig: 'Headers and stretchers of basalt',
  },
  {
    kicker: '9.3', title: 'Moai on platform (ahu)', sub: 'ancestors in stone on Rapa Nui',
    body: `
      ${plate(214)}
      <p class="lede">On Rapa Nui (Easter Island), the easternmost corner of the Polynesian triangle, people carved about ${MO.count} monumental figures, <b>moai</b>, and set many of them on stone platforms, <b>ahu</b>, along the coast.</p>
      <p>Nearly all were cut from the volcanic tuff of one quarry, <b>Rano Raraku</b>. They share a form: a long head, heavy brow, long nose and ears, a jutting chin, arms close to the body and hands meeting at the waist, the body ending at the hips. Some carried a topknot, <i>pukao</i>, of red scoria from another crater, and eyes of white coral with dark stone pupils were set in them on the ahu. The tallest ever erected, Paro, is about ${MO.paroM} m and some ${MO.paroT} tonnes. On the ahu they stand with their backs to the sea, facing the community.</p>
      <p>They were probably carved to commemorate important ancestors, whose <b>mana</b> protected the living. How they were moved and what happened to the island are the great questions, and the answers have changed. One theory had them dragged on wooden sledges, felling the island’s forest and bringing collapse. Islanders said the moai <b>walked</b>; in 2013 Carl Lipo and Terry Hunt rocked a ${MO.replicaT}-tonne replica upright, with ropes, ${MO.m} m in ${MO.min} minutes with ${MO.crew} people. Hunt and Lipo also argue that rats, not people alone, destroyed the palms, and that the population fell after European contact.</p>
      <p>On the exam: describing interpretations and the evidence each rests on (visual analysis, oral tradition, experiment, ecology). The figure “walks” a ${red('moai')} with ropes, rocking it side to side; on the ahu the others stand with their backs to the ${blue('sea')}.</p>`,
    cam: { target: [ST.moai + 1.0, 1.9, 0], az: -24, el: 12, dist: 34 }, lit: 'walker', look: {}, scene: 'moai',
    fig: 'A moai, walked',
  },
  {
    kicker: '9.3', title: 'Malagan display and mask', sub: 'carvings made to be seen once, from New Ireland',
    body: `
      ${plate(222)}
      <p class="lede">In New Ireland, Papua New Guinea, <b>malagan</b> (the word means roughly “likeness” or “to carve”) are ceremonies that honour and farewell the dead, months or years after the death, and the carvings made for them.</p>
      <p>Carvers work for months in a secluded enclosure, from designs that belong to a clan and may come in dreams. The carvings are intricate <b>openwork</b>: figures, fish, birds and snakes interlocked, painted, with eyes of the shell of a sea snail. At the ceremony they are unveiled in a display house built for the occasion; dancers perform before them in masks such as the <b>tatanua</b>, of wood, fibre and shell, its crest of hair shorn on one side as men shave their heads in mourning. The rites also settle the dead person’s obligations and pass on rights, to land among them.</p>
      <p>Once shown, the carving has done its work. It is “hot,” dangerous, and is left to rot, destroyed, or, since the late nineteenth century, sold to outsiders: which is why so many are in museums. What lasts is the <b>memory</b> and the right to the design, which can be transferred, like a copyright. The CED uses malagan for its principle that the act of creation, performance and even destruction can carry a work’s meaning more than the object does. Museums display as permanent what was made to be seen once.</p>
      <p>On the exam: meaning in performance and memory, not the object; ephemerality; function. The figure carves the ${red('malagan')} behind a screen, unveils it, dances the ${blue('tatanua')} before it, and lets it go.</p>`,
    cam: { target: [ST.malagan, 1.8, 0.4], az: 6, el: 12, dist: 24 }, lit: 'malagan', look: {}, scene: 'malagan',
    fig: 'Carved, shown, let go',
  },
];

const workPlate = k => ({ text: `${work(k).title}. ${[work(k).artist, work(k).place, work(k).culture].filter(Boolean).join(', ')}. ${work(k).date}. ${work(k).medium}.`, facts: () => [['date', work(k).date], ['medium', work(k).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(k => [`w${k}`, workPlate(+k)])),
  triangle: { text: 'The Polynesian triangle: Hawaiʻi, Aotearoa New Zealand and Rapa Nui at its corners. The peoples inside it share related languages and descend from Lapita voyagers.', facts: () => [['corners', 'Hawaiʻi, Aotearoa, Rapa Nui']] },
  net: { text: 'The foundation: a net of olonā fibre knotted in a fine mesh, to which the feather bundles are tied.', facts: () => [['fibre', 'olonā']] },
  iiwi: { text: 'Red feathers, chiefly of the ʻiʻiwi, tied in small bundles in overlapping rows.', facts: s => [['rows tied', `${Math.floor(M.capeFill(M.U(s, 'cape')) * C.rows)} of ${C.rows}`]] },
  oo: { text: 'Yellow feathers of the ʻōʻō and the mamo, rarer than the red, along the edges and in crescents.', facts: () => [['Kamehameha’s cloak', `about ${n(C.kam)} mamo feathers`]] },
  deity: { text: `A female deity from Nukuoro: wood, a featureless ovoid head, sloping shoulders, bent knees. Such figures range from ${D.cmMin} to ${D.cmMax} cm.`, facts: () => [['date', work(217).date], ['medium', work(217).medium]] },
  bark: { text: 'Inner bark of the paper mulberry, soaked and beaten until the fibres spread, then layered and felted into one cloth.', facts: s => [['beaten', `${Math.round(100 * M.beatU(M.U(s, 'hiapo')))}%`]] },
  ike: { text: 'The beater: a grooved wooden mallet, used on a wooden anvil.', facts: () => [['wood', 'beater and anvil']] },
  paint: { text: 'Painted freehand in fine dark lines: a grid of panels and small geometric motifs, later plants and human figures.', facts: () => [['date', work(219).date]] },
  carving: { text: 'The carved wood: the head of the god, a column of small figures (generations of ancestors), the shaft and its carved end.', facts: () => [['date', work(216).date]] },
  core: { text: 'Inside the wrapping: red feathers and a string of polished pearl shell, the god’s manava or soul (Williams, 1827).', facts: () => [['recorded', `${M.STAFF.year}, John Williams`]] },
  tapa: { text: 'The bark-cloth wrapping: it kept the god’s power in and human contact out. Missionaries stripped most staffs of it.', facts: s => [['wrapped', `${Math.round(100 * M.wrapU(M.U(s, 'staff')))}%`]] },
  shell: { text: 'Plates of turtle shell, heated, shaped, pierced along their edges and sewn into a hollow face.', facts: () => [['height', `about ${M.BUK.inch} in`]] },
  stitch: { text: 'Fibre stitches through holes drilled along the edges of the plates.', facts: () => [['material', 'fibre']] },
  fringe: { text: 'A fringe of cassowary feathers once hung from the mask’s lower edge.', facts: () => [['feathers', 'cassowary']] },
  bird: { text: 'A frigate bird surmounts the human face: perhaps the totem of the culture hero the face shows.', facts: () => [['island', 'Mabuiag']] },
  canvas: { text: `Oil on canvas, ${N.mm[0]} × ${N.mm[1]} mm. Auckland Art Gallery Toi o Tāmaki, gift of H. E. Partridge, ${N.gift}.`, facts: () => [['painted', `${N.painted}`], ['sitter died', `${N.died}`]] },
  photo: { text: 'Lindauer painted many of his Māori portraits from photographs, often after the sitter had died.', facts: () => [['years after death', `${N.painted - N.died}`]] },
  figure: { text: 'The figure as painted: a cloak, a greenstone ear pendant, a tewhatewha set with pāua shell, and full tā moko.', facts: () => [['artist', 'Gottfried Lindauer']] },
  sticks: { text: 'The frame: midribs of coconut fronds lashed with fibre into an open lattice.', facts: () => [['described', `${M.CHARTS.winkler}, Winkler`]] },
  shells: { text: 'Shells lashed to the frame mark islands.', facts: () => [['marks', 'islands']] },
  curves: { text: 'Curved sticks: swells bending as they meet an island, felt by the navigator in the canoe’s motion.', facts: () => [['carried at sea', 'no: memorized']] },
  swells: { text: 'Ocean swells: long waves that keep their direction across open water and bend round islands.', facts: () => [['read by', 'the navigator']] },
  masi: { text: 'Masi, Fijian bark cloth: beaten mulberry bark joined with arrowroot paste and painted.', facts: () => [['year', `${F.year}`]] },
  mats: { text: 'Fine mats of pandanus leaf: like masi, women’s wealth, given in exchange.', facts: s => [['laid', `${Math.round(5 * M.layU(M.U(s, 'fiji')))} of 5`]] },
  women: { text: 'The presenters: women in procession, in costume and scented oil, with chant.', facts: () => [['date', F.day]] },
  guest: { text: `The guest of honour: Queen Elizabeth II, on a ${F.days}-day visit from ${F.day}. Fiji was a British colony from ${F.colony[0]} to ${F.colony[1]}.`, facts: () => [['visit', `${F.days} days`]] },
  basalt: { text: `Columns of basalt, natural prisms, laid in alternating courses. Nandauwas’s walls rise about ${MD.wallM} m.`, facts: s => [['course', `${Math.min(Math.ceil(M.buildU(M.U(s, 'madol')) * MD.courses), MD.courses)} of ${MD.courses}`], ['quarried', `more than ${MD.km} km away`]] },
  coral: { text: 'Coral rubble filling the cores of the walls and raising the islets from the reef. No mortar was used.', facts: () => [['mortar', 'none']] },
  tomb: { text: 'The central tomb of Nandauwas, the royal mortuary, roofed with basalt columns.', facts: () => [['islet', 'Nandauwas']] },
  walker: { text: `A moai “walked”: rocked from side to side by ropes, each rock a step. Lipo and Hunt moved a ${MO.replicaT}-tonne replica ${MO.m} m in ${MO.min} minutes with ${MO.crew} people.`, facts: () => [['crew', `${MO.crew} people`], ['speed', `${MO.m} m in ${MO.min} min`]] },
  ahu: { text: 'The ahu: a stone platform on the coast. Its moai stand with their backs to the sea, facing the community.', facts: () => [['moai on the island', `about ${MO.count}`]] },
  sea: { text: 'The sea behind the ahu.', facts: () => [['moai face', 'inland']] },
  house: { text: 'The display house, built for the ceremony; at the unveiling its screen is taken away.', facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  malagan: { text: 'The malagan carvings: openwork figures, painted, with shell eyes, made for one ceremony.', facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  tatanua: { text: 'A tatanua mask of wood, fibre and shell, its crest shorn on one side as in mourning, danced before the display.', facts: () => [['worn by', 'a dancer']] },
};
