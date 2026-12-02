// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MV = M.MESA, HD = M.HEAD, CU = M.CUSCO, TP = M.TEMPLO, SP = M.SERPENT;

export const PAGES = [
  {
    kicker: 'Unit 5', title: 'Indigenous Americas', sub: '1000 BCE–1980 CE',
    body: `
      <p class="lede">The art of the Indigenous Americas is among the oldest traditions in the world. Its roots lie in northern Asia, but it grew on its own for thousands of years, until the European invasions that began in 1492. The fourteen required works of this unit run from a temple in the Peruvian highlands, begun about 900 BCE, to a pot made at San Ildefonso Pueblo in the twentieth century.</p>
      <p>The CED sorts them two ways. <b>Ancient America</b> is the art made before 1550 south of today’s United States–Mexico border: <b>Mesoamerica</b> (the Maya, the Mexica or Aztec) and the <b>Andes</b> (Chavín, the Inka). <b>Native North America</b> is the art of the peoples north of that border, from ancient times to now: the Southwest, the Plains, the Eastern Woodlands, the Northwest Coast. Across them run shared ideas: art that holds life force and is meant to be used, worn and danced, not only looked at; unity with the natural world; shamanic transformation; and a high value on animal materials such as feathers and hide.</p>
      <p>The figure runs the clock from ${M.fmtYear(M.MAP.from)} to ${M.fmtYear(M.MAP.to)}: each work rises, ${red('red')}, at its site when the clock reaches its date. A work with no find site stands at the city it was made for.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        <tr><td>5.1</td><td>Interactions within and across cultures</td><td>154, 155, 161, 163, 165</td></tr>
        <tr><td>5.2</td><td>Materials, processes and techniques</td><td>158, 159, 160, 162, 166</td></tr>
        <tr><td>5.3</td><td>Purpose and audience</td><td>157, 164</td></tr>
        <tr><td>5.4</td><td>Theories and interpretations</td><td>153, 156</td></tr>
      </table>
      <p>Unit 5 is about ${M.UNIT.share} of the multiple-choice section.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 68, dist: 86 }, lit: 'w157', look: {}, scene: 'map',
    fig: 'Fourteen works, two continents',
  },
  {
    kicker: '5.1', title: 'Mesa Verde cliff dwellings', sub: 'Cliff Palace: a village built into an alcove of the cliff',
    body: `
      ${plate(154)}
      <p class="lede">On the mesas of southwestern Colorado, Ancestral Puebloans farmed the tops for centuries; around 1200 CE many moved down into the alcoves of the canyon walls and built villages there. Cliff Palace, the largest, has ${MV.rooms} rooms and ${MV.kivas} kivas, for about ${MV.people} people.</p>
      <p>The walls are blocks of sandstone shaped with harder river stones, laid in a mortar of soil, water and ash, with small chinking stones in the joints, then plastered in earth colors. Rooms of one to four storeys rise against the back of the alcove. In front are the <b>kivas</b>: round rooms sunk into the ground and roofed, entered by a ladder through the roof, used for ceremony and gathering. A small hole in the floor, the <b>sipapu</b>, recalls the place where the ancestors emerged into this world. Tree-ring dates put most of the building between about 1190 and 1260.</p>
      <p>The site answers its setting. The alcove faces south-southwest: in summer the overhang shades the rooms from the high sun, in winter the low sun reaches into them. Within a few generations, in a long drought in the late 1200s, the people left and moved south; the Hopi, Zuni and Rio Grande Pueblos count them as ancestors. That is why the older name, <i>Anasazi</i>, a Navajo word, has given way to <b>Ancestral Puebloan</b>. Ranchers came upon Cliff Palace in 1888; it became a national park in 1906.</p>
      <p>On the exam: architecture shaped by its environment, the kiva’s ritual function, and continuity with living Pueblo peoples. The figure runs one year at noon: the ${red('sun')} reaches the rooms in winter and meets the overhang in summer; ${blue('blue')}, the kivas.</p>`,
    cam: { target: [ST.mesa, 1.6, 0], az: 16, el: 14, dist: 34 }, lit: 'sun', look: {}, scene: 'mesa',
    fig: 'Winter sun, summer shade',
  },
  {
    kicker: '5.1', title: 'Yaxchilán', sub: 'a Maya city on the Usumacinta, and a queen’s vision',
    body: `
      ${plate(155)}
      <p class="lede">Yaxchilán stands in a loop of the Usumacinta River, on today’s border of Mexico and Guatemala. Its rulers built temples on terraces climbing from the river and recorded their deeds in carved stone.</p>
      <p><b>Structure 23</b> was built by the king Itzamnaaj Bahlam III (Shield Jaguar the Great; older books call him Shield Jaguar II) for his principal wife, <b>Lady K’ab’al Xook</b>, and dedicated in ${M.YAX.dedicated}: it is often called the first Maya temple made for a woman. Over its three doorways lie Lintels ${M.YAX.lintels.join(', ')}, limestone beams carved on the <b>underside</b>, seen by looking up while passing beneath. On Lintel 24 she draws a rope set with thorns through her tongue, a <b>bloodletting</b> rite, while the king holds a torch. On Lintel 25 a <b>vision serpent</b> rears from a bowl of bloody paper, and a warrior emerges from its jaws: the founder of the dynasty, or the king himself, scholars disagree. Its main text is carved in mirror image. Both lintels have been in the British Museum since Alfred Maudslay removed them in 1882.</p>
      <p>Later, Bird Jaguar IV (r. 752–768) built Structure 33, a temple with a tall <b>roof comb</b> and a hieroglyphic stair, high above the river. The lintels’ glyphs, read with Tatiana Proskouriakoff’s work of the early 1960s, showed that Maya inscriptions record history: rulers, dates, wives and wars.</p>
      <p>On the exam: art that glorifies a ruler and his lineage, ritual and shamanic vision, and the role of royal women. The figure lifts Lintel 25 out of Structure 23 and turns it to show its carved face; ${red('red')} the lintels, ${blue('blue')} the river.</p>`,
    cam: { target: [ST.yax, 1.6, 0.6], az: 18, el: 16, dist: 27 }, lit: 'lintels', look: {}, scene: 'yax',
    fig: 'Lintel 25, carved underneath',
  },
  {
    kicker: '5.1', title: 'City of Machu Picchu', sub: 'an Inka royal estate on a ridge, built into the mountain',
    body: `
      ${plate(161)}
      <p class="lede">Machu Picchu sits on a ridge about ${M.MACHU.alt.toLocaleString('en-US')} m up, between the peaks of Machu Picchu and Huayna Picchu, above a bend of the Urubamba River. It was built about 1450, probably as a royal estate of the Inka ruler Pachacuti.</p>
      <p>The builders used the granite of the ridge itself. Temples and royal rooms are fine <b>ashlar</b>, cut blocks fitted without mortar; houses and storehouses are rougher fieldstone set in clay. Buildings follow the rock: the <b>Torreón</b>, a curved tower built over a carved outcrop, has a window through which the sun rises at the June solstice, and the <b>Intihuatana</b> is bedrock carved into a stepped stone. Andean art, the CED says, sculpts nature itself and fits architecture to the land.</p>
      <p>The steep slopes are held by <b>terraces</b> for farming and for stability. Behind each retaining wall lies a layered fill, large stones at the base, then gravel, sand and topsoil, so that the heavy rains drain away underground instead of washing the mountain down. The engineers who studied the site, Kenneth Wright and Alfredo Valencia Zegarra, estimate that as much as ${M.MACHU.under}% of the builders’ effort went below ground.</p>
      <p>The Spanish never found it. Hiram Bingham was led there by local farmers in 1911, and families were living and farming on the terraces. The figure cuts one terrace open: ${red('red')} its layers, ${blue('blue')} the rain draining through them.</p>`,
    cam: { target: [ST.machu, 3.0, -1.6], az: 34, el: 20, dist: 38 }, lit: 'fill', look: {}, scene: 'machu',
    fig: 'A terrace, cut open',
  },
  {
    kicker: '5.1', title: 'Bandolier bag', sub: 'Lenape beadwork: an old form in new materials',
    body: `
      ${plate(163)}
      <p class="lede">A bag with a broad strap, worn over one shoulder and across the body so the pouch hangs at the hip. This one, now in the National Museum of the American Indian, is Lenape (Delaware), about 1850: hide covered in glass beads, with cotton cloth, silk ribbon, wool yarn and metal cones.</p>
      <p>Its shape probably follows the shot pouches and cartridge bags of European soldiers, and its <b>glass seed beads</b> came by trade from Europe. Before them, Eastern Woodlands artists decorated hide with dyed porcupine quills; beads, brighter and easier to work, took their place, and the old designs moved into the new material. This is the CED’s point that imported materials such as glass beads are now considered traditional: “there is no singular, timeless, authentic Native American art.”</p>
      <p>Women made bandolier bags; men wore them, at ceremonies and as signs of status. Its floral designs and ribbonwork show European textiles absorbed into a Native form. By 1850 the Lenape had been forced from their homeland along the Delaware River, west through Ohio, Indiana and Kansas to Oklahoma, with other groups in Wisconsin and Ontario: the bag is made of new materials by a people in new places, holding to an old practice.</p>
      <p>The figure: the ${red('bag')} on a turning wearer, and the ${blue('beads')} sewn onto it, one by one.</p>`,
    cam: { target: [ST.bag, 1.5, 0], az: 12, el: 8, dist: 10 }, lit: 'bag', look: {}, scene: 'bag',
    fig: 'Worn across the body',
  },
  {
    kicker: '5.1', title: 'Painted elk hide', sub: 'a Sun Dance and a buffalo hunt, painted on the reservation',
    body: `
      ${plate(165)}
      <p class="lede">An elk hide painted about 1890–1900 on the Wind River Reservation in Wyoming, attributed to the Eastern Shoshone artist <b>Cotsiogo</b> (Cadzi Cody). Now in the Brooklyn Museum, it is about 2 m square. At its centre is a camp and the <b>Sun Dance</b>, an eagle above the centre pole and a buffalo head below; around it, men on horseback hunt buffalo with rifles.</p>
      <p>Painting on hide was an old Plains art: by custom men painted figures and stories (deeds, battles, visions), women geometric designs. Cotsiogo painted when both scenes were things of the past. The great herds had been destroyed by the 1880s, and the United States government suppressed the Sun Dance with its other ceremonies. On the reservation, Cotsiogo sold painted hides to tourists and other non-Native buyers: memory painted for an outside market.</p>
      <p>That is why the hide is in 5.1. It shows interaction: the horse, brought by the Spanish, has become a staple of Plains life and art, as the CED notes; an outside audience shapes the work; and the painting keeps the ceremonies alive in image while they were banned in practice.</p>
      <p>The figure: the ${red('dancers')} circling the Sun Dance pole, and round the edge the ${blue('riders')} chasing the bison.</p>`,
    cam: { target: [ST.hide, 2.2, 0], az: 0, el: 6, dist: 17 }, lit: 'sundance', look: {}, scene: 'hide',
    fig: 'The dance, and the hunt around it',
  },
  {
    kicker: '5.2', title: 'Ruler’s feather headdress', sub: 'quetzal feathers and gold, from the Mexica',
    body: `
      ${plate(158)}
      <p class="lede">A fan of green feathers ${HD.h} cm high and ${HD.w} cm across, now in the Weltmuseum Wien: the only surviving featherwork headdress of its kind from Mexico before the conquest.</p>
      <p>It was made by <b>amanteca</b>, the Mexica’s professional featherworkers. The outer fan is hundreds of long tail feathers of the male <b>quetzal</b>, a bird of the cloud forests far to the south, obtained in trade and tribute. Inside are bands of blue <b>cotinga</b> feathers and feathers of the roseate spoonbill and the squirrel cuckoo, and more than a thousand small gold plaques. Feathers were tied onto a framework of wood and fiber.</p>
      <p>To the Mexica, feathers were the most precious material there was, above gold, and green above all: quetzal feathers and jadeite, the CED notes, were prized across Mesoamerica. Only the highest ranks could wear them.</p>
      <p>Its history is part of its meaning. It is first recorded in 1596, in the collection of Archduke Ferdinand II at Ambras Castle in Austria; the name “Motecuhzoma’s headdress” is a later label with no document behind it, and the museum itself thinks it more likely a priest’s. Mexico has asked for its return; a Mexican–Austrian study of 2010–2012 found that it is too fragile to travel. The figure opens the fan: ${red('red')} the quetzal feathers, ${blue('blue')} the cotinga band.</p>`,
    cam: { target: [ST.head, 2.6, 0], az: 0, el: 6, dist: 21 }, lit: 'quetzal', look: {}, scene: 'head',
    fig: 'The fan opens',
  },
  {
    kicker: '5.2', title: 'City of Cusco', sub: 'the Inka capital, and the convent built on its temple',
    body: `
      ${plate(159)}
      <p class="lede">Cusco was the capital of the Inka empire. The ruler Pachacuti, from about ${CU.built}, rebuilt it in stone; the chroniclers say its plan took the shape of a puma, with the fortress-temple of <b>Saqsa Waman</b> as the head, a reading still debated.</p>
      <p>Its masonry is the Inka art the CED singles out. Blocks of andesite were shaped by pounding with harder hammerstones and fitted to one another by trial, without mortar, so tightly that no blade enters the joints. Doorways and niches are <b>trapezoidal</b>, narrower at the top. Saqsa Waman’s three tiers of zigzag walls are built of stones of more than 100 tons.</p>
      <p>The <b>Qorikancha</b>, the “golden enclosure,” was the temple of Inti, the sun; its walls were sheathed in sheets of gold. After the conquest the Spanish stripped it and gave it to the Dominicans, who built the convent of <b>Santo Domingo</b> on its walls (${CU.convent.join('–')}), reusing the Inka curved wall beneath the church’s apse. The earthquake of ${CU.quakes[0]} badly damaged the church; the one of ${CU.quakes[1]} damaged it again and exposed the Inka walls, still standing.</p>
      <p>On the exam: Inka ashlar, and the colonial building set on top as conquest made visible. The figure: the ${red('Inka walls')}, the ${blue('convent')} rising on them and shaking in each earthquake.</p>`,
    cam: { target: [ST.cusco - 1, 1.6, -0.6], az: 18, el: 22, dist: 31 }, lit: 'inka', look: {}, scene: 'cusco',
    fig: 'A convent on an Inka wall',
  },
  {
    kicker: '5.2', title: 'Maize cobs', sub: 'corn made of metal, for a garden of gold',
    body: `
      ${plate(160)}
      <p class="lede">An ear of maize pushing out of its husk, made of thin sheet metal: the kernels are raised by <b>repoussé</b> (the smith hammers the sheet from the back so the forms swell out on the front) among jagged metal leaves.</p>
      <p>Maize was the staple of the Andes and the grain of <i>chicha</i>, the maize beer drunk in every Inka ritual. The Spanish chroniclers describe, in the Qorikancha in Cusco, a garden of gold and silver: maize plants, llamas and their herders, all life size in metal. Gold was the sweat of the sun, silver the tears of the moon, and such works were offerings, not money. Nearly all were melted down by the Spanish, beginning with the ransom of the ruler Atahualpa in 1532–1533.</p><p>That scarcity raises the page’s other question. The cobs in the CED, in Berlin’s Ethnologisches Museum, are about 26 cm long, and a 2017 study found that they were bought from dealers in New York in the 1960s and that their metal is silver and copper, with no gold. Some scholars now doubt that they are Inka at all: a reminder that a work’s history of collecting is evidence too.</p>
      <p>The CED places them in its hierarchy of Andean materials: metal stood in the middle, below textiles, feathers and greenstone, above ceramics and wood. The cob is a work about the most ordinary plant, made in a precious material, for a sacred place: the Andean reverence for the plant world in one object.</p>
      <p>The figure: a hollow cob cut away to show the sheet, its ${red('kernels')} raised one by one by a ${blue('punch')} working from inside.</p>`,
    cam: { target: [ST.maize, 1.8, 0], az: 20, el: 14, dist: 11 }, lit: 'kernels', look: {}, scene: 'maize',
    fig: 'Raised from behind',
  },
  {
    kicker: '5.2', title: 'All-T’oqapu tunic', sub: 'a tunic made entirely of the Inka’s squares',
    body: `
      ${plate(162)}
      <p class="lede">A tunic ${M.TUNIC.h} cm long and ${M.TUNIC.w} cm wide, now at Dumbarton Oaks in Washington, DC, woven on undyed cotton warps with dyed camelid-fiber wefts, ${M.TUNIC.wefts.join('–')} of them to the centimeter, and covered almost entirely in <b>t’oqapu</b>: small squares, each with its own geometric design.</p>
      <p>Cloth was the most valued material of the Andes, the top of the hierarchy the CED describes, given as gifts, burned as offerings, stored by the state. The finest, <b>qompi</b>, was tapestry woven with so many threads that it is the same on both sides; it was made by specialists, among them the <b>aqllakuna</b>, chosen women kept cloistered to weave for the state and the gods. Andean tunics were woven to shape as one piece, never cut (cutting would harm the cloth’s life force), folded at the shoulders with a slit for the head and sewn up the sides.</p>
      <p>Most Inka tunics carry a single pattern, or a band of t’oqapu at the waist; no other known tunic has so many, or so varied. One square is a tiny checkerboard tunic with a red collar, the tunic Inka soldiers wore: other garments appear inside this one. Its fineness and variety suggest it was made for the ruler, the <b>Sapa Inka</b>; one reading is that its designs stand for the peoples and places he ruled. The Inka had no writing, and whether the t’oqapu were a sign system is still argued.</p>
      <p>The figure weaves the grid square by square; ${red('red')} each square as it is woven. The grid is a schematic, not a count of the real squares.</p>`,
    cam: { target: [ST.tunic, 2.4, 0], az: 0, el: 4, dist: 16 }, lit: 'toqapu', look: {}, scene: 'tunic',
    fig: 'A grid of squares',
  },
  {
    kicker: '5.2', title: 'Black-on-black ceramic vessel', sub: 'Maria and Julian Martínez, San Ildefonso Pueblo',
    body: `
      ${plate(166)}
      <p class="lede">A black pot on which the design is black too: glossy where it was polished, matte where it was painted. It was made by <b>Maria Martínez</b> and her husband <b>Julian</b> at San Ildefonso Pueblo, New Mexico.</p>
      <p>The work is shared, as Pueblo pottery was: Maria built and polished, Julian painted. The pot is <b>coiled</b> by hand, not thrown on a wheel, scraped smooth, coated with a slip and <b>burnished</b> with a stone. Julian painted the design over the polish in a matte slip. The firing is smothered: the pots are covered with dried manure, which starves the fire of air; the smoke turns the red clay black, the polished ground shining and the painted design dull.</p>
      <p>The style was a <b>revival</b>. The archaeologist Edgar Lee Hewett, digging ancestral sites on the Pajarito Plateau about 1908 (Julian worked on the dig), asked Maria to make pots like the ancient shards he found; by about 1919 she and Julian had worked out the black-on-black. The CED names it as the case where native and non-native stories converge: a revival of ancient technique encouraged by anthropologists. From about 1923 Maria signed her pots (first as “Marie”, later with Julian’s name too), and they sold to collectors under her name; the pots made her an individual artist in the modern market while San Ildefonso’s potters, taught by her, kept the tradition.</p>
      <p>The figure: coil, polish, paint, fire; ${red('red')} the polished body, ${blue('blue')} the matte design.</p>`,
    cam: { target: [ST.pot, 1.2, 0], az: 14, el: 14, dist: 14 }, lit: 'polished', look: {}, scene: 'pot',
    fig: 'Coiled, polished, painted, smothered',
  },
  {
    kicker: '5.3', title: 'Templo Mayor', sub: 'the twin temple at the centre of Tenochtitlan',
    body: `
      ${plate(157)}
      <p class="lede">The Mexica founded Tenochtitlan on an island in Lake Texcoco, by tradition in ${TP.founded}. At its centre stood the Templo Mayor: one stepped pyramid carrying <b>twin temples</b> and twin stairs.</p>
      <p>On the south side was the temple of <b>Huitzilopochtli</b>, the Mexica’s patron god of the sun and war; on the north, the temple of <b>Tlaloc</b>, god of rain and farming. The pyramid stood for two sacred mountains: Coatepec, Serpent Mountain, where Huitzilopochtli was born, and Tonacatepetl, the Mountain of Sustenance. War and water, tribute and food: the two things the empire lived on.</p>
      <p>It was enlarged in ${TP.phases} main phases, each new pyramid built over the last, as the CED says Mesoamerican sacred sites were. At the foot of Huitzilopochtli’s stair lay the <b>Coyolxauhqui Stone</b>, a disc of volcanic stone found by electrical workers in ${TP.found}: the moon goddess, beheaded and dismembered by her brother Huitzilopochtli when she attacked their mother at Coatepec. Sacrificed captives were thrown down the stair to land on her, repeating the myth before the crowds in the plaza. Offerings buried in the pyramid held objects from across the empire, among them an <b>Olmec-style jadeite mask</b> already about two thousand years old: an heirloom of an older people. The basalt <b>Calendar Stone</b> was found nearby in 1790.</p>
      <p>On the exam: purpose and audience (great public rituals, and offerings for the gods alone), and the twin plan. The figure cuts the pyramid in half to show the phases nested inside; ${red('red')} Huitzilopochtli’s shrine and the Coyolxauhqui Stone, ${blue('blue')} Tlaloc’s.</p>`,
    cam: { target: [ST.templo - 1.2, 2.0, 0.8], az: -42, el: 22, dist: 33 }, lit: 'huitz', look: {}, scene: 'templo',
    fig: 'Seven temples, one inside the next',
  },
  {
    kicker: '5.3', title: 'Transformation mask', sub: 'Kwakwaka’wakw: a mask that opens in the dance',
    body: `
      ${plate(164)}
      <p class="lede">A mask of carved and painted wood, now in the Musée du quai Branly in Paris, that changes: in the dance, the dancer pulls strings and the outer face, a bird (a crow or an eagle), splits open to reveal a second face inside, a human ancestor.</p>
      <p>The Kwakwaka’wakw of the Northwest Coast of Canada perform such masks at winter ceremonies and at the <b>potlatch</b>, a feast at which a family displays its inherited rights, names, dances and crests, and gives gifts to the guests who witness them. The mask tells a family’s origin story, the moment an ancestor took off the animal form; the right to show it is owned. It was meant to be seen moving, by firelight, at the climax of the dance, not in a case: art, as the CED says, as “participatory and active.”</p>
      <p>Masks were carved by professional artists commissioned by the families. Canada banned the potlatch from ${M.POTLATCH.ban} to ${M.POTLATCH.lifted}; in 1921, after a potlatch held in defiance of the law, the government seized masks and regalia, some of which have since come home to Kwakwaka’wakw cultural centres. Many masks of the late nineteenth century went to museums and collectors in these years.</p>
      <p>The figure opens and closes the mask on its ${blue('strings')}: the ${red('inner face')} appears.</p>`,
    cam: { target: [ST.mask, 1.8, 0.4], az: 22, el: 12, dist: 14 }, lit: 'face', look: {}, scene: 'mask',
    fig: 'The outer face opens',
  },
  {
    kicker: '5.4', title: 'Chavín de Huántar', sub: 'a temple of dark galleries in the Andes',
    body: `
      ${plate(153)}
      <p class="lede">A temple complex about ${M.CHAVIN.alt.toLocaleString('en-US')} m up in the northern highlands of Peru, where two rivers meet, between the coast and the Amazon. Pilgrims came from far away.</p>
      <p>The <b>Old Temple</b> is a U of stone platforms opening east around a sunken circular plaza. Inside run narrow, lightless <b>galleries</b>, turning corners. At the centre, where two galleries cross, stands the <b>Lanzón</b>, a granite shaft about ${M.CHAVIN.lanzon} m tall, carved with a fanged being with snake hair, one hand raised and one lowered; its top passes into the gallery above. On the outside walls, carved <b>tenon heads</b> showed a human face changing, step by step, into a fanged animal one: shamanic transformation, probably helped by the mescaline of the San Pedro cactus. The New Temple’s Black and White Portal has a white granite half and a black limestone half. Chavín smiths hammered <b>gold alloy</b> into jewelry.</p>
      <p>Its interpretation has changed with its evidence. Julio C. Tello, digging from 1919, called Chavín the “mother culture” of the Andes. Later excavation (Richard Burger, John Rick) showed a long, staged history. Rick’s team found conch-shell trumpets in a gallery in 2001 and studied the water channels and the sound of the galleries: the temple, they argue, was built to work on pilgrims’ senses, darkness, echoing sound, sudden light, so that priests could show the god and build their authority.</p>
      <p>On the exam: how site, iconography and new evidence shape readings. The figure: a ${blue('pilgrim')} walks in from the plaza through the dark to the ${red('Lanzón')}.</p>`,
    cam: { target: [ST.chavin, 1.2, -0.6], az: 24, el: 34, dist: 31 }, lit: 'lanzon', look: {}, scene: 'chavin',
    fig: 'Through the dark to the Lanzón',
  },
  {
    kicker: '5.4', title: 'Great Serpent Mound', sub: 'an effigy in earth, and the argument over its date',
    body: `
      ${plate(156)}
      <p class="lede">An earthwork in the shape of a serpent, about ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) long and about 3 ft high, winding along a ridge above Ohio Brush Creek in southern Ohio.</p>
      <p>It is an <b>effigy mound</b>, a mound in the form of an animal: no one is buried in it. The body curves seven times between a coiled tail and a head at the end of the ridge, with an oval at the jaws, read as an eye, an egg or the sun. The head points toward the <b>summer solstice sunset</b>, and some propose other alignments for the curves; like all such readings, these are argued. The ridge itself sits in an ancient impact structure, a disturbed patch of bedrock.</p>
      <p>Who built it, and when, is the page’s lesson in interpretation. Frederic Ward Putnam of Harvard dug at the site in the 1880s; nearby burial mounds belong to the earlier <b>Adena</b> people. In 1991 radiocarbon dates from charcoal in the serpent gave about 1070 CE, pointing to the later <b>Fort Ancient</b> culture: the date the CED uses, and a link to the comet of 1066 that some suggested. In 2014 a new study dated soil from the mound to about 300 BCE and argued the Adena built it, with repairs later; the debate continues. The same mound, new methods, a different answer.</p>
      <p>The figure draws the ${red('serpent')} from tail to head, then sets the summer solstice ${blue('sun')} along its head.</p>`,
    cam: { target: [ST.serpent - 1.0, 0.6, -0.4], az: -10, el: 52, dist: 46 }, lit: 'serpent', look: {}, scene: 'serpent',
    fig: 'The head toward the solstice sunset',
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['culture', work(n).culture || work(n).place]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  rooms: { text: `Cliff Palace’s rooms: sandstone blocks in mortar of soil, water and ash, one to four storeys against the back of the alcove. ${MV.rooms} rooms in all.`, facts: () => [['rooms', `${MV.rooms}`], ['people', `about ${MV.people}`]] },
  kivas: { text: 'Kivas: round rooms sunk into the ground, roofed, entered by a ladder through the roof; a small hole in the floor, the sipapu, recalls the place of emergence.', facts: () => [['kivas', `${MV.kivas}`]] },
  sun: { text: `The noon sun over a year at ${MV.lat}° N. Below about ${Math.round(M.cutoff)}° (the figure’s alcove) it reaches the rooms; higher, the overhang shades them.`, facts: s => { const u = M.U(s, 'mesa'); return [['month', M.monthOf(u)], ['noon sun', `${Math.round(M.noonAlt(u))}° up`], ['rooms', M.sunlit(u) ? 'in sun' : 'in shade']]; } },
  river: { text: 'The Usumacinta: Yaxchilán stands in a loop of it, on the border of Mexico and Guatemala, its temples on terraces above.', facts: () => [['river', 'Usumacinta']] },
  structure: { text: `Structure 23, built for Lady K’ab’al Xook and dedicated in ${M.YAX.dedicated}: a long building of three doorways on a terrace.`, facts: () => [['dedicated', `${M.YAX.dedicated} CE`], ['doorways', '3']] },
  lintels: { text: 'Lintels 24, 25 and 26: limestone beams over the doorways, carved on the underside. On 25, Lady Xook conjures a vision serpent; a warrior emerges from its jaws.', facts: () => [['carved', 'on the underside'], ['24 and 25', 'British Museum']] },
  fill: { text: 'A terrace in section: large stones at the base, gravel, sand, and topsoil to plant in. The layers drain the rain away underground.', facts: () => [['underground', `up to ${M.MACHU.under}% of the work`]] },
  rain: { text: 'Rain: heavy in the wet season. It sinks through the terrace fill and runs out at the base, so the slope does not wash away.', facts: () => [['altitude', `about ${M.MACHU.alt.toLocaleString('en-US')} m`]] },
  bag: { text: 'A bandolier bag: a pouch on a broad strap, worn over one shoulder and across the body, beaded all over. Worn by men in ceremony, as a sign of status.', facts: () => [['date', work(163).date], ['medium', work(163).medium]] },
  beads: { text: 'Glass seed beads, from European trade, taking the place of dyed porcupine quills: an imported material now considered traditional.', facts: s => [['sewn', `${Math.round(M.beadU(M.U(s, 'bag')) * M.BAG.beads)} of ${M.BAG.beads} (in the figure)`]] },
  sundance: { text: 'The Sun Dance at the centre: dancers round the centre pole, an eagle above it. The US government suppressed the ceremony when the hide was painted.', facts: () => [['artist', 'Cotsiogo (Cadzi Cody)'], ['date', work(165).date]] },
  hunt: { text: 'The buffalo hunt around the edge: riders on horses, brought by the Spanish, chasing bison already nearly gone by the 1880s.', facts: () => [['riders', `${M.HIDE.riders} (in the figure)`]] },
  quetzal: { text: `The outer fan: hundreds of long tail feathers of the male quetzal, the most precious material the Mexica knew. The headdress is ${HD.h} cm high, ${HD.w} cm across.`, facts: () => [['height', `${HD.h} cm`], ['width', `${HD.w} cm`]] },
  cotinga: { text: 'Inside the fan: bands of blue cotinga feathers, spoonbill and cuckoo feathers, and more than a thousand gold plaques, on a frame of wood and fiber.', facts: () => [['made by', 'amanteca (featherworkers)']] },
  inka: { text: `The Qorikancha’s Inka walls: andesite blocks fitted without mortar, the curved wall now beneath the church’s apse. They stood through the earthquakes of ${CU.quakes.join(' and ')}.`, facts: s => [['year', M.fmtYear(M.cuscoYear(M.U(s, 'cusco')))]] },
  convent: { text: `Santo Domingo, the Dominican convent built on the Inka temple, ${CU.convent.join('–')}. Damaged in ${CU.quakes[0]} and again in ${CU.quakes[1]}.`, facts: () => [['built', CU.convent.join('–')]] },
  saqsa: { text: 'Saqsa Waman, above Cusco: three tiers of zigzag walls of huge fitted stones, some of more than 100 tons.', facts: () => [['tiers', '3']] },
  cob: { text: 'A maize cob of thin sheet metal among jagged metal husk leaves. The chroniclers describe life-size metal maize plants in the Qorikancha’s garden of gold and silver.', facts: () => [['date', work(160).date], ['medium', work(160).medium]] },
  kernels: { text: 'The kernels, raised in repoussé: hammered out from the back of the sheet so they swell on the front.', facts: s => [['raised', `${Math.round(M.raiseU(M.U(s, 'maize')) * M.MAIZE.rows * M.MAIZE.per)} of ${M.MAIZE.rows * M.MAIZE.per} (in the figure)`]] },
  punch: { text: 'A punch, struck with a hammer from inside the sheet: repoussé works from the back.', facts: () => [['technique', 'repoussé']] },
  toqapu: { text: `T’oqapu: small squares, each a geometric design; this tunic is covered in them. ${M.TUNIC.h} × ${M.TUNIC.w} cm, cotton warps, camelid-fiber wefts.`, facts: () => [['size', `${M.TUNIC.h} × ${M.TUNIC.w} cm`]] },
  neck: { text: 'The neck slit: the tunic is one cloth, folded at the shoulders and sewn up the sides, with openings for the arms.', facts: () => [['woven', 'as one piece']] },
  coils: { text: 'Coils of clay, rolled by hand and built up into the pot: no potter’s wheel.', facts: () => [['coils', `${M.POT.coils} (in the figure)`]] },
  polished: { text: 'The polished body: slipped and burnished with a stone. After the smothered firing it is glossy black.', facts: s => [['stage', M.stageOf(M.U(s, 'pot')).name]] },
  matte: { text: 'The design, painted by Julian over the polish in a matte slip: dull black against the gloss after firing.', facts: () => [['painted by', 'Julian Martínez']] },
  fire: { text: 'The smothered firing: dried manure heaped over the pots cuts off the air; the smoke turns the clay black.', facts: () => [['firing', 'reduction (no air)']] },
  ...Object.fromEntries(Array.from({ length: TP.phases }, (_, i) => [`phase${i + 1}`, { text: `Building phase ${i + 1} of ${TP.phases}: ${i === TP.phases - 1 ? 'the last, the temple the Spanish saw' : 'buried inside the next, each a larger twin pyramid'}.`, facts: () => [['phase', `${i + 1} of ${TP.phases}`]] }])),
  huitz: { text: 'The temple of Huitzilopochtli, on the south: the Mexica’s patron god of the sun and war, born on Coatepec, Serpent Mountain.', facts: () => [['side', 'south'], ['mountain', 'Coatepec']] },
  tlaloc: { text: 'The temple of Tlaloc, on the north: god of rain and farming; the Mountain of Sustenance.', facts: () => [['side', 'north'], ['mountain', 'Tonacatepetl']] },
  coyol: { text: `The Coyolxauhqui Stone: the moon goddess, dismembered by Huitzilopochtli, at the foot of his stair. Found by electrical workers in ${TP.found}.`, facts: () => [['found', `${TP.found}`], ['medium', 'volcanic stone']] },
  face: { text: 'The inner face: a human ancestor, revealed when the outer creature opens, as in the family’s origin story.', facts: s => [['mask', M.openU(M.U(s, 'mask')) > 0.5 ? 'open' : 'closed']] },
  outer: { text: 'The outer mask: carved and painted wood, a creature’s head in two halves that swing apart.', facts: () => [['medium', work(164).medium]] },
  strings: { text: 'The strings: pulled by the dancer, by firelight, to open the mask at the climax of the dance.', facts: () => [['potlatch banned', `${M.POTLATCH.ban}–${M.POTLATCH.lifted}`]] },
  temple: { text: 'The Old Temple: a U of stone platforms opening east around a sunken circular plaza, its inside honeycombed with galleries.', facts: () => [['altitude', `about ${M.CHAVIN.alt.toLocaleString('en-US')} m`]] },
  lanzon: { text: `The Lanzón: a granite shaft about ${M.CHAVIN.lanzon} m tall where two galleries cross, carved with a fanged being, one hand up, one down.`, facts: () => [['height', `about ${M.CHAVIN.lanzon} m`], ['stone', 'granite']] },
  path: { text: 'The way in: from the bright plaza into narrow, dark, turning galleries, to come face to face with the god.', facts: s => [['walked', `${Math.round(100 * M.walkU(M.U(s, 'chavin')))}%`]] },
  serpent: { text: `The Great Serpent Mound: an earthen effigy about ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) long, about 3 ft high, a coiled tail and an oval at the head.`, facts: () => [['length', `about ${SP.m} m`], ['dates', '1070 CE, or about 300 BCE']] },
  sunset: { text: `The summer solstice sunset, about ${Math.round(M.sunsetAz)}° from north at this latitude: the direction the head points.`, facts: () => [['bearing', `about ${Math.round(M.sunsetAz)}°`]] },
};
