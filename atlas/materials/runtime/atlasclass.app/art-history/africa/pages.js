// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const D = M.DJENNE, Z = M.ZIMB, S = M.SIZE;

export const PAGES = [
  {
    kicker: 'Unit 6', title: 'Africa', sub: '1100–1980 CE',
    body: `
      <p class="lede">Fourteen works from a continent of hundreds of peoples and languages: a stone city in southern Africa, a mud-brick mosque on the Niger’s floodplain, brass from a royal palace, a golden stool, figures, masks, a memory board, and a carved post signed in all but name by a known master.</p>
      <p>The unit’s lesson is about <b>context</b>. Most of these works were made to be used: worn and danced, consulted, sworn on, sung over, carried in procession. The CED puts it plainly: African arts are “meant to be performed rather than simply viewed.” Seen in a museum case, a mask has lost its costume, its music, its dancer and its audience; the exam asks what they were.</p>
      <p>The figure runs the clock from ${M.MAP.from} to ${M.MAP.to}, slowing as it nears the present: each work rises, ${red('red')}, in its home region when the clock reaches its date. Most are recent, the nineteenth and twentieth centuries: wood rarely survives longer in the tropics.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        <tr><td>6.1</td><td>Cultural contexts of African art</td><td>168–173, 176, 178, 180</td></tr>
        <tr><td>6.2</td><td>Purpose and audience in African art</td><td>174, 175, 177, 179</td></tr>
        <tr><td>6.3</td><td>Theories and interpretations of African art</td><td>167</td></tr>
      </table>
      <p>A warning the CED gives: outsiders long collected and exhibited African arts as <b>primitive, anonymous and static</b>. They were none of these. Artists were recognized specialists, often working for knowledgeable patrons, and the traditions changed through trade, conquest and contact. Unit 6 is about ${M.UNIT.share} of the multiple-choice section.</p>`,
    cam: { target: [ST.map, 0, 1.0], az: 0, el: 70, dist: 112 }, lit: 'w167', look: {}, scene: 'map',
    fig: 'Fourteen works, one continent',
  },
  {
    kicker: '6.1', title: 'The Great Mosque of Djenné', sub: 'a mud building that the whole town remakes every year',
    body: `
      ${plate(168)}
      <p class="lede">The largest mud-brick building in the world stands on the floodplain of the Bani River in Mali, raised on a platform about ${D.side} m square and ${D.plat} m above the market square.</p>
      <p>The first mosque here dates to the thirteenth century, when, by the town’s chronicle, its ruler Koi Kunboro converted to Islam and made his palace a mosque. In the 1830s the reformer Seku Amadu let it fall into ruin and built a plainer one. The present building was raised in ${D.rebuilt[0]}–${D.rebuilt[1]}, under French colonial rule, by the masons’ guild led by Ismaila Traoré, on the old mosque’s footprint.</p>
      <p>It is <b>adobe</b>: sun-dried mud bricks (<i>ferey</i>) laid in mud mortar and coated in mud plaster, the walls ${D.wall[0]}–${D.wall[1]} cm thick. Three towers rise from the <b>qibla wall</b>, which faces east, toward Mecca and onto the market; ostrich eggs sit on their pinnacles. Buttresses climb the walls and end in pinnacles above the roof. Bundles of palm wood, <b>toron</b>, stick out of the walls in rows: they are permanent scaffolding.</p>
      <p>They are needed because rain washes mud away. Every year, before the rains, the town holds a festival of <b>replastering</b>: boys mix the mud, women carry water, and men climb the toron to spread it, under the direction of the masons’ guild. The building lasts because a community keeps making it: its form, its material and its social life are one. The old towns of Djenné are a UNESCO World Heritage site (${D.unesco}).</p>
      <p>On the exam: how material and climate shape form and upkeep, and a mosque’s parts (qibla wall, minaret towers) in an African building tradition. The figure runs one year: ${red('fresh mud')} climbs the qibla wall in spring, and the ${blue('flood')} rises round the town in the rainy season, held below the platform.</p>`,
    cam: { target: [ST.djenne, 1.2, 1.2], az: 24, el: 24, dist: 29 }, lit: 'plaster', look: {}, scene: 'djenne',
    fig: 'A year at the mosque',
  },
  {
    kicker: '6.1', title: 'Wall plaque, from the Oba’s palace', sub: 'brass for the walls of the king of Benin',
    body: `
      ${plate(169)}
      <p class="lede">The kings (obas) of Benin, in what is now southern Nigeria, had the wooden pillars of their palace sheathed in rectangular brass plaques: some ${M.PLAQUE.n} survive. This one, in the Metropolitan Museum, is ${M.PLAQUE.cm} cm high.</p>
      <p>A warrior chief stands at the centre, frontal and largest, in the highest relief, wearing a coral-studded helmet and collar and a leopard-tooth necklace. Warriors flank him, smaller; smaller still are the attendants, one with a fan, one blowing a horn. This is <b>hierarchical scale</b>: size shows rank, not distance. The background is filled with small incised patterns.</p>
      <p>The plaques were cast by the royal guild of brass casters, the <b>Igun Eronmwon</b>, by the <b>lost-wax</b> process: a wax model is coated in clay, the wax is melted out, and molten metal is poured into the space it leaves. Brass and copper came in quantity with Portuguese traders from the late fifteenth century, often as horseshoe-shaped <b>manillas</b> used as currency; brass, which does not rust, was a royal material. Oral tradition dates the plaques to Oba Esigie and his son in the sixteenth century.</p>
      <p>They recorded court life, ritual and war, and probably hung in a narrative order. By the time the British arrived they had been taken down and stored. In ${M.PLAQUE.looted} a British <b>Punitive Expedition</b> sacked Benin City, burned the palace and carried off thousands of works, which is why the plaques are now in museums around the world, and why their return is now negotiated.</p>
      <p>The figure: the heights of the figures as fractions of the plaque, rising in order of rank: ${red('the chief')}, ${blue('the warriors')}, the attendants. Behind, plaques on a palace pillar.</p>`,
    cam: { target: [ST.benin - 0.6, 3.0, 0], az: 14, el: 10, dist: 24 }, lit: 'chief', look: {}, scene: 'benin',
    fig: 'Size is rank',
  },
  {
    kicker: '6.1', title: 'Sika dwa kofi (Golden Stool)', sub: 'the soul of the Asante nation, which no one sits on',
    body: `
      ${plate(170)}
      <p class="lede">For the Asante (Ashanti) of Ghana a stool is not furniture: a person’s stool holds something of his or her spirit. The Golden Stool holds the spirit of the whole nation, the living, the dead and those yet to be born.</p>
      <p>Tradition says that about 1700 the priest Okomfo Anokye called it down from the sky into the lap of Osei Tutu, the first Asantehene (king), uniting the Asante states under him. Its name means “the golden stool born on a Friday.” It is wood covered in gold, ${M.STOOL.cm} cm high, with the familiar Asante form: a rectangular base, a central column with corner supports, and a curved seat. <b>Bells</b> and small cast-gold figures of defeated enemies hang from it.</p>
      <p>It is never sat on and never touches the ground. As the CED notes, it is shown <b>on its side</b> and sits on its own stool. Only the Asantehene may handle it; it appears only on great occasions, and where it is kept is a secret. When a chief who served well dies, his own stool is blackened and kept as a shrine: stools carry ancestors.</p>
      <p>In ${M.STOOL.war} the British governor Frederick Hodgson demanded to sit on it. The demand set off the <b>War of the Golden Stool</b>, led by Yaa Asantewaa, the Queen Mother of Ejisu; the British never got the stool. The episode is the clearest case in the unit of an object that <i>is</i> the state, not a picture of it.</p>
      <p>The figure: ${red('the Golden Stool')} comes down from above, turns onto its side and settles on ${blue('its own stool')}.</p>`,
    cam: { target: [ST.stool, 2.4, 0], az: 18, el: 30, dist: 17 }, lit: 'goldstool', look: {}, scene: 'stool',
    fig: 'On its side, on its own stool',
  },
  {
    kicker: '6.1', title: 'Ndop of King Mishe miShyaang maMbul', sub: 'a portrait recognized by its emblem, not its face',
    body: `
      ${plate(171)}
      <p class="lede">The Kuba kingdom of the Kasai region (Democratic Republic of the Congo) commemorated its kings (each a <i>nyim</i>) in wooden figures called <b>ndop</b>. This one, ${M.NDOP.cm} cm high, in the Brooklyn Museum, is identified as Mishe miShyaang maMbul, who ruled about 1760–1780.</p>
      <p>Every ndop follows one formula: the king sits cross-legged on a pedestal, calm and symmetrical, wearing the royal regalia, a hat with a visor (<i>shody</i>), belts, armbands and shoulder ornaments. The head is very large, about a third of the figure: the proportions are of idea, not anatomy. The face is not a likeness. What tells one king from another is the <b>ibol</b>, a personal emblem carved on the pedestal in front of him: for this king, a drum with a hand on it.</p>
      <p>Kuba tradition credits the founding king Shyaam aMbul aNgoong with starting the custom. An ndop was more than a record: it was thought to hold the king’s double. It was kept with his wives, who cared for it as for him and touched it for safe childbirth, and a new king spent time in isolation with his predecessor’s figure. The surface was rubbed with <i>tukula</i>, red camwood powder.</p>
      <p>On the exam: idealized royal portraits that name a ruler by an emblem rather than a face; compare the ruler’s formula with Egyptian royal statues. The figure: ${red('the ibol')} before the king, and in ${blue('blue')} the head’s share of his height.</p>`,
    cam: { target: [ST.ndop, 1.4, 0], az: 18, el: 10, dist: 15 }, lit: 'ibol', look: {}, scene: 'ndop',
    fig: 'Head and emblem',
  },
  {
    kicker: '6.1', title: 'Power figure (Nkisi n’kondi)', sub: 'a figure that hunts wrongdoers, one nail at a time',
    body: `
      ${plate(172)}
      <p class="lede">A Kongo <b>nkisi</b> is a container for spiritual forces; an <b>nkondi</b> (“hunter”) is one that hunts down wrongdoers. This one, ${M.NKISI.cm} cm high, in the Detroit Institute of Arts, comes from the Chiloango River region.</p>
      <p>A carver made the figure, but a ritual specialist, the <b>nganga</b>, made it work: he loaded it with <b>bilongo</b>, medicines of earth, plants and other substances, packed into the belly and sealed behind a <b>mirror</b> or glass. The mirror was thought to let the spirit see into the world of the dead and spy out its prey. The figure stands leaning forward, hands on hips, ready to act, the stance of figures of its type.</p>
      <p>Its surface bristles with <b>nails and blades</b>. Each was driven in by the nganga for a client: to seal an oath or an agreement, to settle a dispute, to call down punishment on a thief or a liar. A peg might mark a matter settled, a deep nail a grave crime. Parties to an agreement might lick the nail first. Driving it in roused the nkondi, even enraged it, to act. The figure is a record of a community’s promises: it was finished only when it was no longer used.</p>
      <p>In the late nineteenth century missionaries seized and burned such figures as “fetishes,” evidence of sorcery; colonial officers and collectors carried others to Europe as curiosities. On the exam: an object whose meaning is in its use, made by more than one specialist, and changed by every use. The figure: ${red('nails')} added one by one through each loop (a drawing, not a count of the real ones), and ${blue('the mirror')} over the medicine.</p>`,
    cam: { target: [ST.nkisi, 1.8, 0], az: 16, el: 10, dist: 17 }, lit: 'nails', look: {}, scene: 'nkisi',
    fig: 'A nail for each oath',
  },
  {
    kicker: '6.1', title: 'Female (Pwo) mask', sub: 'a woman’s beauty, danced by a man',
    body: `
      ${plate(173)}
      <p class="lede">A Chokwe <b>pwo</b> mask shows an ideal woman: young, beautiful, a mother. This one, ${S.pwo} cm high, in the Smithsonian’s National Museum of African Art, is carved wood with a fibre coiffure and metal earrings.</p>
      <p>The face is smooth and composed, the eyes half closed, the mouth open on filed teeth. Scarification is carved in relief: on the forehead the <b>cingelyengelye</b>, a cross-shaped mark (likely modelled on crosses that Capuchin missionaries gave out, worn as an emblem), and marks like tears beneath the eyes. Chokwe women wore such marks.</p>
      <p>Pwo honours women, and the founding female ancestor of the lineage. But it was carved by men and is <b>worn by men</b>: the dancer, in the mask and a costume, imitates a woman’s steps. Pwo appeared at celebrations and, in the recent past, at <b>mukanda</b>, the initiation of boys. A carver might model a mask on a woman he admired, but the face shows an ideal, not a person; when the dancer dies, the mask is buried with him.</p>
      <p>On the exam: gender and performance (a female ideal performed by men), and the mask as one part of a whole: costume, music, dance, audience. The figure: the mask turning, its ${red('scarification')} red and its ${blue('coiffure')} blue, and a man dancing it.</p>`,
    cam: { target: [ST.pwo + 1.3, 1.7, 0], az: 8, el: 8, dist: 16 }, lit: 'marks', look: {}, scene: 'pwo',
    fig: 'Mask and dancer',
  },
  {
    kicker: '6.1', title: 'Ikenga (shrine figure)', sub: 'a man’s right hand, his strength and his success',
    body: `
      ${plate(176)}
      <p class="lede">Among the Igbo of southeastern Nigeria, a man’s power to achieve, to farm, fight, trade and rise in rank, was believed to lie in his <b>right hand</b>. An <b>ikenga</b> is a shrine to that power.</p>
      <p>The most elaborate kind is a seated man with <b>ram’s horns</b> on his head, a <b>knife</b> in his right hand and a tusk or a severed head in his left. The horns stand for determination: as an Igbo saying has it, the ram fights head first. The knife is the hand that acts. Simpler ikenga are only a horned head on a cylinder; the largest, owned by a whole lineage or age group, can stand over a metre high.</p>
      <p>An ikenga belonged to one man (sometimes a woman of high standing). It was consecrated before his kin, and he made offerings to it, of yams, kola, wine or a cock. It was tied to his personal god (<i>chi</i>) and his own ambition: when he died it was split or destroyed. The word is usually explained as “place of strength,” though its exact sense is debated.</p>
      <p>On the exam: art as personal and active, an object that asks for success rather than shows it. The figure: ${red('the horns')} and ${blue('the knife')} in the right hand, on a seated figure.</p>`,
    cam: { target: [ST.ikenga, 1.6, 0], az: 16, el: 10, dist: 14 }, lit: 'horns', look: {}, scene: 'ikenga',
    fig: 'Horns and the right hand',
  },
  {
    kicker: '6.1', title: 'Aka elephant mask', sub: 'beads, the elephant and the leopard: the arts of a king’s court',
    body: `
      ${plate(178)}
      <p class="lede">In the grassfields of western Cameroon, the Bamileke kingdoms are ruled by a king, the <b>fon</b>. Only one society, the <b>Kuosi</b>, was allowed to dance the elephant mask; its members were royals, title holders, the wealthy and great warriors, and it had begun as a warriors’ society.</p>
      <p>The mask is a cloth hood that covers the dancer’s head, with two great round <b>ears</b> and two long panels, one hanging down the front, one down the back: the elephant’s trunk. It is covered in <b>glass beads</b> imported from Europe (from Venice and Bohemia), costly and a sign of wealth, sewn in patterns of <b>triangles</b> that evoke the leopard’s spots. One in the Metropolitan Museum is ${S.aka} cm high.</p>
      <p>The elephant and the leopard are royal animals: the fon was believed able to turn into an elephant, the leopard able to take human form. The dancer also wore a leopard pelt, a feather headdress and a full costume, and performed at the Kuosi’s assemblies, held every two years in the past, and at the funerals of members and kings. The mask displayed the fon’s power and the society’s wealth.</p>
      <p>On the exam: trade (imported beads) as a material of local power; a mask as part of a costume and a performance. The figure: ${red('beaded triangles')} on the trunk panels and ${blue('the ears')}.</p>`,
    cam: { target: [ST.aka, 2.1, 0], az: 24, el: 10, dist: 17 }, lit: 'beads', look: {}, scene: 'aka',
    fig: 'Ears, trunk and leopard spots',
  },
  {
    kicker: '6.1', title: 'Veranda post of enthroned king and senior wife', sub: 'Olowe of Ise, the master who carved the palace',
    body: `
      ${plate(180)}
      <p class="lede">The Yoruba sculptor <b>${work(180).artist}</b> (died 1938) is known by name, and was praised in his lifetime in <i>oriki</i>, praise poems. About 1910–1914 he carved posts for the palace veranda of the Ogoga (king) of Ikere; this one, ${S.olowe} cm high, is in the Art Institute of Chicago.</p>
      <p>It holds up a roof, and the figures carry it. The king sits on his throne wearing a tall conical beaded crown, a bird at its top: the protection of the ancestral mothers. Behind him, much taller, stands his <b>senior wife</b>, her hands on the back of the throne, her head rising to the roof. At his feet, small, a junior wife kneels and a flute player stands.</p>
      <p>The scale is the meaning. The king is small; the senior wife towers: she guarded his interests, was credited with political judgment and spiritual knowledge, and in the enthronement she placed the crown on his head. Olowe carved deep, freeing the figures from the trunk so that space opens between them, and stretched their necks and heads. Traces of blue, red and white paint remain.</p>
      <p>On the exam: a named African artist, against the old idea that African art is anonymous; royal art and the power of women; architecture and sculpture as one. In 1924 a pair of his palace doors was shown in London at the British Empire Exhibition. The figure: ${red('the senior wife')} and ${blue('the king')}, and a ghost block, the wood Olowe cut away.</p>`,
    cam: { target: [ST.olowe, 2.7, 0], az: 18, el: 10, dist: 22 }, lit: 'wife', look: {}, scene: 'olowe',
    fig: 'The wife holds up the roof',
  },
  {
    kicker: '6.2', title: 'Portrait mask (Mblo)', sub: 'a woman’s double, danced beside her',
    body: `
      ${plate(174)}
      <p class="lede">The Baule of Côte d’Ivoire danced masks for entertainment as well as ritual. The <b>Mblo</b> portrait mask honoured a particular, admired person; the best known, by the carver Owie Kimou, portrays a woman named Moya Yanso, ${S.mblo} cm high.</p>
      <p>Its face is idealized, not a likeness: a high forehead (wisdom), downcast, half-slit eyes (modesty and restraint), a small mouth, a long nose, scarification at the temples, a carefully dressed coiffure, and a glossy surface. The Baule call such a mask the person’s <b>ndoma</b>, the “double” or namesake.</p>
      <p>Her husband commissioned the mask and danced it himself; later his sons did. Masking was a man’s privilege, but Moya Yanso, a fine dancer, came out with her mask in performance after performance for most of her adult life. So the audience saw the portrait and the person side by side: a portrait completed by its subject. In her village the dances were called <i>Gbagba</i>. The tradition of portrait masks ended in the early 1980s.</p>
      <p>The art historian Susan Vogel, who worked among the Baule from the 1960s, gathered the history of this mask. On the exam: purpose and audience (entertainment, honour), and how a portrait can be idealized and still be of someone. The figure: the dancer in ${red('the mask')} beside ${blue('the woman it portrays')}.</p>`,
    cam: { target: [ST.mblo, 1.6, 0], az: 6, el: 10, dist: 16 }, lit: 'mblo', look: {}, scene: 'mblo',
    fig: 'The mask and its sitter',
  },
  {
    kicker: '6.2', title: 'Sande Sowei mask', sub: 'the rare mask worn by women',
    body: `
      ${plate(175)}
      <p class="lede">The <b>Sande</b> society of the Mende and their neighbours in Sierra Leone and Liberia is a women’s association that educates girls and brings them into adulthood. Its helmet masks are the only known masquerade tradition in which the masks are <b>worn by women</b>.</p>
      <p>A senior official, a <b>sowei</b> (the word means the society’s medicine and the woman who keeps it), wears the mask, with a raffia costume, at the end of the initiates’ training. The mask covers the whole head. It shows the Mende ideal of a woman: an elaborate braided coiffure, a smooth, broad forehead, narrow eyes, a small closed mouth, and a <b>ringed neck</b>.</p>
      <p>The rings have two readings that do not cancel each other. They are rolls of healthy flesh, a sign of a well-fed, beautiful woman; and they are the ripples on the surface of the water as the Sande spirit, who lives at the river’s bottom, rises from it. The glossy black surface is oiled skin, and the dark of the river bed. The masks were carved by men but belong to women.</p>
      <p>On the exam: who makes, who wears and who owns; the mask as the society’s spirit made present at a turning point in girls’ lives. The figure: the mask rising from ${blue('the water')}, ${red('the neck rings')} spreading like ripples.</p>`,
    cam: { target: [ST.sowei, 1.1, 0], az: 14, el: 18, dist: 14 }, lit: 'rings', look: {}, scene: 'sowei',
    fig: 'Rising from the water',
  },
  {
    kicker: '6.2', title: 'Lukasa (memory board)', sub: 'history read by touch',
    body: `
      ${plate(177)}
      <p class="lede">The Luba kingdom rose in the Upemba depression of the southern Democratic Republic of the Congo. Its history was kept by the <b>Mbudye</b> society, whose members were “men of memory,” with a small hand-held board, the <b>lukasa</b>.</p>
      <p>The board is hourglass-shaped, about ${S.lukasa} cm long, narrow at the waist so it fits the left hand. Its face is studded with <b>beads</b>, shells and metal pins, in clusters and lines; the back is carved with geometric designs. A reader runs the forefinger of the right hand over it, and the beads prompt the recitation: large beads ringed with small ones can stand for chiefs and sacred places, lines for roads and migrations. Its subjects are the origins of the kingdom, its founding heroes and the list of its kings.</p>
      <p>A lukasa is not a text that says the same thing every time. The reader adapts his telling to the occasion and the audience, and two readers may read one board differently. It is a device for performance, and it gave the Mbudye political weight: they kept and interpreted the history that made kings legitimate.</p>
      <p>On the exam: art as a record and an aid to memory, knowledge held by specialists (the CED: histories “often sung or recited” and “traditionally the responsibility of specialists”). The figure: ${red('a reader’s path')} from ${blue('bead to bead')}.</p>`,
    cam: { target: [ST.lukasa, 1.0, 0.3], az: 0, el: 30, dist: 14 }, lit: 'path', look: {}, scene: 'lukasa',
    fig: 'A reading',
  },
  {
    kicker: '6.2', title: 'Reliquary figure (byeri)', sub: 'a guardian on the box of the ancestors’ bones',
    body: `
      ${plate(179)}
      <p class="lede">The Fang of southern Cameroon and Gabon kept the skulls and bones of important ancestors in cylindrical <b>bark boxes</b>. On the lid sat a carved wooden figure, its legs dangling over the edge: the <b>byeri</b>, guardian of the relics. One in the Brooklyn Museum is ${S.byeri} cm high.</p>
      <p>It is frontal and symmetrical, still and expressionless. It joins the large head and short limbs of an infant to the long, muscled torso of an adult: a balance of opposites the Fang admired, and perhaps a link between death and rebirth. The surface was dark and glossy from palm oil rubbed on in purification and offerings. These figures stood for ancestors; they were not portraits.</p>
      <p>The relics were the sacred thing; the figure guarded them. At initiation into the byeri cult, the figures were taken off their boxes and moved like puppets, in performances that dramatized the raising of the dead.</p>
      <p>When the Fang gave up much of their old religion in the early twentieth century, most of these figures went to Western collections. Paris dealers sold them to artists: this one belonged to Paul Guillaume, who sold African works to Picasso. Modernists prized such figures as form, cut off from use: an example of the reception the CED warns about. The figure: ${red('the guardian')}, lifted from ${blue('the box')} for the rite and set back.</p>`,
    cam: { target: [ST.byeri, 2.0, 0], az: 24, el: 12, dist: 15 }, lit: 'byeri', look: {}, scene: 'byeri',
    fig: 'Guardian of the relics',
  },
  {
    kicker: '6.3', title: 'Great Zimbabwe', sub: 'a stone city, and a century of arguments over who built it',
    body: `
      ${plate(167)}
      <p class="lede">On a plateau in southeastern Zimbabwe stand the ruins of a city built between about 1000 and 1400 by ancestors of the <b>Shona</b>: a Hill Complex on a granite hill, a valley of houses, and the <b>Great Enclosure</b>, its largest building.</p>
      <p>Its outer wall is about ${Z.len} m long and up to ${Z.h} m high, and in places ${Z.thick} m thick: <b>coursed granite blocks</b>, split from the bedrock and laid in level courses without mortar, curving to follow the land. A chevron (zigzag) band runs along the top on the side nearest the <b>conical tower</b>, a solid tower about ${Z.tower} m high and ${Z.towerD} m across. A narrow <b>parallel passage</b> runs between the outer wall and an inner one toward it. What the tower was is not known; it may have stood for a granary, the ruler as giver of grain.</p>
      <p>The city grew rich on trade: gold and ivory went to the Swahili ports of the coast, and Chinese porcelain and Persian ceramics came back. Eight birds carved in soapstone, set on pillars, were found at the site.</p>
      <p>This is the unit’s case of <b>interpretation shaped by bias</b>. Europeans who reached the site would not believe Africans had built it: Karl Mauch (1871) linked it to the Queen of Sheba; J. Theodore Bent (1891) to a northern race from Arabia; and early diggers destroyed layers that held the evidence. Archaeologists David Randall-MacIver (1905) and Gertrude Caton-Thompson (1929) showed it was medieval and African. The white-minority government of Rhodesia went on pressing for the foreign theory. At independence in 1980 the country took the ruins’ name, and a soapstone bird for its flag; UNESCO listed the site in ${Z.unesco}.</p>
      <p>The figure: the wall rising ${Z.courses} courses to full height around ${red('the conical tower')}, then the readings, one after another.</p>`,
    cam: { target: [ST.zimbabwe, 0.6, 0.4], az: 16, el: 34, dist: 36 }, lit: 'tower', look: {}, scene: 'zimbabwe',
    fig: 'Course by course',
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).culture, work(n).place].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // Djenné
  mosque: { text: `The Great Mosque: sun-dried mud brick, mud mortar and mud plaster; three towers on the qibla wall, buttresses ending in pinnacles, and rows of toron (palm-wood bundles) left in the walls as scaffolding.`, facts: () => [['founded', 'thirteenth century'], ['rebuilt', `${D.rebuilt[0]}–${D.rebuilt[1]}`]] },
  platform: { text: `The platform, about ${D.side} m square and ${D.plat} m above the market, keeps the mosque above the floods of the Bani.`, facts: () => [['side', `about ${D.side} m`], ['height', `about ${D.plat} m`]] },
  plaster: { text: 'The replastering: every year before the rains the whole town spreads fresh mud over the walls, climbing on the toron, under the masons’ guild.', facts: s => [['month', M.monthOf(M.U(s, 'djenne'))], ['coat', `${Math.round(M.plasterU(M.U(s, 'djenne')) * 100)}% up the wall`]] },
  flood: { text: 'The Bani in flood. In the rainy season the water surrounds Djenné; the platform holds the mosque above it.', facts: s => [['month', M.monthOf(M.U(s, 'djenne'))]] },
  // Benin
  pillar: { text: `A wooden pillar of the Oba’s palace, sheathed in brass plaques. About ${M.PLAQUE.n} plaques survive; they had been taken down and stored before ${M.PLAQUE.looted}.`, facts: () => [['plaques', `about ${M.PLAQUE.n}`], ['taken', `${M.PLAQUE.looted}, by a British expedition`]] },
  plaque: { text: `The plaque: cast brass, ${M.PLAQUE.cm} × ${M.PLAQUE.w} cm, made by the lost-wax process by the royal casters’ guild.`, facts: () => [['size', `${M.PLAQUE.cm} × ${M.PLAQUE.w} cm`], ...W(169)] },
  ...Object.fromEntries(M.RANKS.map(r => [r.key, { text: `${r.name}: about ${Math.round(r.h * 100)}% of the plaque’s height. Hierarchical scale: the more important, the larger.`, facts: () => [['height', `${Math.round(r.h * 100)}% of the plaque`]] }])),
  // the Golden Stool
  goldstool: { text: `The Golden Stool: wood covered in gold, ${M.STOOL.cm} cm high, hung with bells and cast-gold figures. It holds the soul of the Asante nation and is never sat on.`, facts: () => [['height', `${M.STOOL.cm} cm`], ...W(170)] },
  ownstool: { text: 'The stool it rests on: the Golden Stool never touches the ground. It lies on its side on a stool of its own.', facts: () => [['never', 'on the ground']] },
  // ndop
  ndop: { text: `The ndop: a Kuba king, seated cross-legged on a pedestal, in his regalia. Brooklyn Museum, ${M.NDOP.cm} cm.`, facts: () => [['height', `${M.NDOP.cm} cm`], ...W(171)] },
  head: { text: 'The head, about a third of the figure: proportion as a statement of importance, not anatomy. The hat with its visor is royal regalia.', facts: () => [['head', 'about ⅓ of the figure']] },
  ibol: { text: 'The ibol: each king’s own emblem, carved before him. For Mishe miShyaang maMbul, a drum with a hand.', facts: () => [['ibol', 'a drum with a hand']] },
  // nkisi
  nkisi: { text: `The power figure: carved wood, filled with medicines and studded with nails and blades by the nganga. Detroit Institute of Arts, ${M.NKISI.cm} cm.`, facts: () => [['height', `${M.NKISI.cm} cm`], ...W(172)] },
  nails: { text: 'Nails and blades: each one an oath sealed, an agreement made, a wrongdoer named. Driving it in roused the figure to act.', facts: s => [['in this loop', `${M.nailsIn(M.U(s, 'nkisi'))} nails drawn`]] },
  mirror: { text: 'The medicine pack (bilongo) in the belly, sealed behind a mirror, through which the spirit was thought to see.', facts: () => [['bilongo', 'earth, plants and other substances']] },
  // Pwo
  pwo: { text: `The Pwo mask: carved wood, fibre coiffure, metal earrings; half-closed eyes, filed teeth. Smithsonian, ${S.pwo} cm.`, facts: () => [['height', `${S.pwo} cm`], ...W(173)] },
  marks: { text: 'Scarification: the cross-shaped cingelyengelye on the forehead and tear marks under the eyes, marks of a Chokwe woman’s beauty.', facts: () => [['forehead', 'cingelyengelye']] },
  coif: { text: 'The coiffure: twisted fibre, coloured, set on the carved head.', facts: () => [['material', 'plant fibre']] },
  dancer: { text: 'The dancer: a man, in the mask and a costume, dancing a woman’s steps.', facts: () => [['worn by', 'men']] },
  // Ikenga
  ikenga: { text: 'Ikenga: a seated man with ram’s horns, a knife in his right hand, a tusk in his left. A shrine to one man’s achievement.', facts: () => W(176) },
  horns: { text: 'Ram’s horns: the ram fights head first. Determination, drive.', facts: () => [['means', 'determination']] },
  knife: { text: 'The knife, raised in the right hand: the hand of action, where a man’s power to achieve lies.', facts: () => [['hand', 'right']] },
  // Aka
  aka: { text: `The elephant mask: a beaded cloth hood with round ears and long front and back panels. Metropolitan Museum, ${S.aka} cm.`, facts: () => [['height', `${S.aka} cm`], ...W(178)] },
  ears: { text: 'The ears: two great beaded discs. The elephant, a royal animal the fon could become.', facts: () => [['animal', 'elephant']] },
  beads: { text: 'Beaded triangles: imported glass beads, costly, in a pattern that evokes the leopard’s spots.', facts: () => [['beads from', 'Venice and Bohemia']] },
  // Olowe
  veranda: { text: 'The veranda of the palace courtyard at Ikere: a roof carried on carved posts.', facts: () => [['palace', 'the Ogoga of Ikere']] },
  wife: { text: 'The senior wife: the tallest figure, her hands on the throne, her head under the roof. She placed the crown on the king’s head at his enthronement.', facts: () => [['artist', work(180).artist]] },
  king: { text: 'The king, enthroned, in a conical beaded crown topped by a bird: small beside his wife.', facts: () => [['crown', 'conical, beaded, a bird on top']] },
  log: { text: `The block: the post was carved from one piece of wood, ${S.olowe} cm high, the figures cut deep and free, with open space between them.`, facts: s => [['height', `${S.olowe} cm`], ...W(180)] },
  // Mblo
  mblo: { text: `The portrait mask, danced by a man: an idealized face, high forehead, downcast eyes, dressed coiffure. Owie Kimou’s mask of Moya Yanso is ${S.mblo} cm.`, facts: () => [['height', `${S.mblo} cm`], ...W(174)] },
  sitter: { text: 'The woman it portrays. The mask is her ndoma, her double; she danced beside it.', facts: () => [['Baule', 'ndoma, “double”']] },
  // Sowei
  sowei: { text: 'The Sowei mask: a helmet of black, oiled wood, worn over the whole head by a senior woman of the Sande society.', facts: () => W(175) },
  rings: { text: 'The neck rings: rolls of healthy flesh, and ripples on the water as the Sande spirit rises.', facts: () => [['readings', 'beauty and health; water']] },
  water: { text: 'The water: the Sande spirit lives at the river’s bottom; the black of the mask is the river bed.', facts: () => [['spirit', 'of the water']] },
  // Lukasa
  lukasa: { text: `The lukasa: an hourglass board about ${S.lukasa} cm long, held in the left hand, its face studded with beads and pins.`, facts: () => [['length', `about ${S.lukasa} cm`], ...W(177)] },
  path: { text: 'A reading: the right forefinger moves from bead to bead as the reader recites, and the telling changes with the audience.', facts: s => [['bead', `${Math.min(Math.floor(M.readU(M.U(s, 'lukasa')) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} of ${M.LUKASA.stops}`]] },
  // Byeri
  byeri: { text: `The guardian figure: an infant’s large head and short limbs on an adult’s body, sitting on the rim of the box. Brooklyn Museum, ${S.byeri} cm.`, facts: s => [['now', M.byeriState(M.U(s, 'byeri'))], ['height', `${S.byeri} cm`]] },
  box: { text: 'The bark box holding the skulls and bones of the lineage’s ancestors: the sacred thing the figure guards.', facts: () => [['holds', 'skulls and bones']] },
  // Great Zimbabwe
  wall: { text: `The outer wall of the Great Enclosure: coursed granite without mortar, about ${Z.len} m long and up to ${Z.h} m high.`, facts: s => [['courses laid', `${Math.round(M.courseU(M.U(s, 'zimbabwe')) * Z.courses)} of ${Z.courses} (drawn)`], ['height', `up to ${Z.h} m`]] },
  passage: { text: 'The parallel passage: a narrow lane between the outer wall and an inner wall, leading toward the tower.', facts: () => [['leads to', 'the conical tower']] },
  tower: { text: `The conical tower: solid granite, about ${Z.tower} m high and ${Z.towerD} m across. Its purpose is unknown; perhaps a symbolic granary.`, facts: s => { const r = M.readingAt(M.U(s, 'zimbabwe')); return [['height', `about ${Z.tower} m`], ['reading', `${r.y}, ${r.who}`]]; } },
};
