// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const yr = y => y < 0 ? `${-y} BCE` : `${y} CE`;
const K = M.KARNAK, P = M.PAN, C = M.COL, T = M.TRAJ, A = M.APA, PA = M.PARTH;

export const PAGES = [
  {
    kicker: 'Unit 2', title: 'Ancient Mediterranean', sub: '3500 BCE–300 CE',
    body: `
      <p class="lede">Thirty-six required works from four thousand years around one sea: the temples and kings of Mesopotamia and Persia, the tombs and gods of dynastic Egypt, and the cities, athletes and emperors of Greece, Etruria and Rome.</p>
      <p>This is the first unit with a large, well-documented set of works, and its lesson is <b>tradition</b>: forms invented in one culture are taken up, adapted and changed by the next. The Egyptian striding figure becomes the Greek kouros; Greek temples and statues are copied and recombined by Etruscans and Romans. On the exam you explain how a work continues a tradition or breaks from it, and why.</p>
      <p>The figure runs the clock from ${yr(M.MAP.from)} to ${yr(M.MAP.to)}: each work rises, ${red('red')}, at its site when the clock reaches its date.</p>
      <table class="data">
        <tr><th>topic</th><th></th><th>works</th></tr>
        <tr><td>2.1</td><td>Cultural contexts</td><td>12–18, 20, 22, 24–26, 28, 29, 32, 33, 36, 38, 40, 41, 46, 47</td></tr>
        <tr><td>2.2</td><td>Interactions within and across cultures</td><td>27, 34, 43, 44</td></tr>
        <tr><td>2.3</td><td>Purpose and audience</td><td>19, 21, 23, 30, 35, 39, 42, 45</td></tr>
        <tr><td>2.4</td><td>Theories and interpretations</td><td>31, 37</td></tr>
      </table>
      <p>Greek art is divided into periods by style (<b>Archaic</b>, <b>Classical</b>, <b>Hellenistic</b>); Roman art by government (<b>Republican</b>, <b>Imperial</b>, <b>Late Imperial</b>). Unit 2 is about ${M.UNIT.share} of the multiple-choice section.</p>`,
    cam: { target: [ST.map, 0, 1.5], az: 0, el: 62, dist: 80 }, lit: 'w46', look: {}, scene: 'map',
    fig: 'Thirty-six works around one sea',
  },
  {
    kicker: '2.1', title: 'The White Temple and its ziggurat', sub: 'a mountain of mud brick, a house for a god',
    body: `
      ${plate(12)}
      <p class="lede">At Uruk, one of the first cities, the Sumerians raised a platform of mud brick about ${M.ZIG.m} m high and set on it a temple, whitewashed so that it shone over the flat plain: the <b>White Temple</b>, probably for <b>${M.ZIG.god}</b>, the sky god.</p>
      <p>A <b>ziggurat</b> is a stepped or sloping platform: an artificial mountain that brought the temple nearer the heavens. Mud brick was the material at hand (Mesopotamia has little stone or timber); its sloping walls were laid in courses and faced to resist the rain.</p>
      <p>The climb was not straight. Stairs led up one side and the way then turned, a <b>bent-axis approach</b>, so the shrine was never seen head-on and the approach became a ritual. Inside, the priests kept the god’s statue and received offerings; ordinary people saw the temple from below. Religion and city were one: the temple stood at the centre of Uruk’s life and economy.</p>
      <p>On the exam: the ziggurat as a monumental setting for worship (the CED’s term), and the link between height, religion and civic power.</p>
      <p>The figure lays the ziggurat course by course, sets the ${red('temple')} on top and walks the ${blue('bent axis')} up to its side door.</p>`,
    cam: { target: [ST.zig, 1.4, 0.5], az: 30, el: 26, dist: 32 }, lit: 'temple', look: {}, scene: 'zig',
    fig: 'A ziggurat and its bent axis',
  },
  {
    kicker: '2.1', title: 'The Palette of King Narmer', sub: 'a king who unites Egypt, at the start of the conventions',
    body: `
      ${plate(13)}
      <p class="lede">A shield-shaped slab of greywacke about ${M.NARMER.cm} cm tall, found at Hierakonpolis in ${M.NARMER.found}, carved in low relief on both sides around 3000 BCE.</p>
      <p>It takes the form of a palette for grinding cosmetics, made ceremonial. On one side Narmer wears the white crown of <b>Upper Egypt</b>; on the other the red crown of <b>Lower Egypt</b>: it is usually read as a record of the unification of Egypt under one king, although whether it records a real event or a claim is debated.</p>
      <p>Here the conventions of Egyptian art appear almost complete. Scenes are set in <b>registers</b> on <b>ground lines</b>. The king is shown in <b>composite view</b> (head and legs in profile, eye and shoulders frontal) and by <b>hierarchical scale</b>: he is far larger than the enemy he grasps by the hair, and larger again than his sandal-bearer. Horus, the falcon god, holds the conquered land on a rope: the king acts with the gods.</p>
      <p>On the exam: hierarchical scale and registers as early forms of historical narrative, and the king as god-like.</p>
      <p>The figure: ${red('Narmer')}, mace raised, and the ${blue('kneeling enemy')}, in the registers of the palette.</p>`,
    cam: { target: [ST.narmer, 2.0, 0], az: 8, el: 6, dist: 17 }, lit: 'narmer', look: {}, scene: 'narmer',
    fig: 'Registers and hierarchical scale',
  },
  {
    kicker: '2.1', title: 'Votive figures from Eshnunna', sub: 'worshippers who never stop praying',
    body: `
      ${plate(14)}
      <p class="lede">In 1933–34 excavators of the Oriental Institute found ${M.VOTIVE.n} figures buried together under the floor of the Square Temple at Eshnunna (Tell Asmar): standing men and women, the tallest about ${M.VOTIVE.tallest} cm.</p>
      <p>They are <b>votive figures</b>: stand-ins for the worshippers who paid for them, set in the temple to pray on their behalf before the god’s statue. Their hands are clasped at the chest, some holding a cup; their eyes are huge, inlaid with shell and black limestone, wide open in perpetual attention.</p>
      <p>The forms are simplified: cylinders and cones for bodies and skirts, symmetrical and frontal. Gypsum is soft and easy to carve; the inlay gives the eyes their force. The figures differ in size, and the larger have been read as gods or more important donors, but they share one posture: the figure, not the individual, mattered.</p>
      <p>On the exam: function (worship by proxy) shaping form (frontality, the gaze), and Sumerian religion at the centre of the city.</p>
      <p>The figure: the group on its plinth, their ${red('eyes')} red.</p>`,
    cam: { target: [ST.votive, 1.4, 0], az: 14, el: 14, dist: 18 }, lit: 'eyes', look: {}, scene: 'votive',
    fig: 'A congregation in stone',
  },
  {
    kicker: '2.1', title: 'Seated scribe', sub: 'a lifelike official, for the tomb',
    body: `
      ${plate(15)}
      <p class="lede">A scribe sits cross-legged, a papyrus unrolled across his lap, his hand once holding a brush. Painted limestone, ${M.SCRIBE.cm} cm high, found at Saqqara in ${M.SCRIBE.found} by Auguste Mariette.</p>
      <p>His eyes are inlaid with rock crystal set in copper, and they seem to follow the viewer. His body is soft: a slack chest, a belly over his kilt. Compare the idealized, athletic body of the king Menkaura: Egyptian art distinguishes ranks, and <b>naturalism</b> belongs to the lower one. A scribe was an important official, literate in a society where few were, but he served the king.</p>
      <p>Like most Egyptian tomb statues, he was made to house the <b>ka</b> (the life force) after death, so that the scribe could go on living and serving in the afterlife. The statue was meant to be permanent, made of stone, painted to look alive.</p>
      <p>On the exam: rank shown by idealization versus naturalism, and the ka statue’s function.</p>
      <p>The figure: the ${red('scribe')}, his eyes inlaid, and the ${blue('papyrus')} across his lap.</p>`,
    cam: { target: [ST.scribe, 1.0, 0], az: 18, el: 12, dist: 10 }, lit: 'scribe', look: {}, scene: 'scribe',
    fig: 'Seated, alert, ready to write',
  },
  {
    kicker: '2.1', title: 'The Standard of Ur', sub: 'war on one side, peace on the other',
    body: `
      ${plate(16)}
      <p class="lede">A hollow wooden box ${M.UR.h} cm high and ${M.UR.l} cm long, its sides inlaid in shell, red limestone and lapis lazuli, found by Leonard Woolley in the Royal Cemetery at Ur in ${M.UR.found}. Its use is unknown: Woolley thought it a standard carried on a pole; it may have been a sound box for an instrument.</p>
      <p>Each long side has three <b>registers</b>, read from the bottom up. On the <b>War</b> side, chariots drawn by donkeys trample enemies, soldiers lead captives, and at the top the king stands among them. On the <b>Peace</b> side, men bring animals and goods, and at the top the king and his men feast to the music of a lyre.</p>
      <p>The king is larger than everyone else: his head breaks the frame of the top register (<b>hierarchical scale</b>). The materials tell of trade: lapis lazuli came from Afghanistan, far to the east. The box was buried with the elite dead of Ur, among other rich goods.</p>
      <p>On the exam: registers as narrative, hierarchical scale, and the materials as evidence of a wide trade network.</p>
      <p>The figure turns the box from the War side to the Peace side: ${red('red')}, the king at the top.</p>`,
    cam: { target: [ST.ur, 1.3, 0], az: 0, el: 14, dist: 17 }, lit: 'king', look: {}, scene: 'ur',
    fig: 'War and Peace, in registers',
  },
  {
    kicker: '2.1', title: 'The Great Pyramids and the Great Sphinx', sub: 'tombs for god-kings at Giza',
    body: `
      ${plate(17)}
      <p class="lede">Three kings of the Fourth Dynasty built their tombs on the plateau at Giza: Khufu’s, about ${M.PYR[0].h} m high as built and ${M.PYR[0].b} m a side; his son Khafre’s, slightly smaller; Menkaure’s, about ${M.PYR[2].h} m.</p>
      <p>The pyramid grew out of the <b>mastaba</b> (a flat-topped tomb) and the stepped pyramid of Djoser; the smooth, true pyramid was reached in the generation before Khufu. Cut limestone blocks were quarried on site and faced with fine white limestone from Tura, now almost all gone. Each pyramid had a mortuary temple against it and a causeway down to a valley temple by the Nile.</p>
      <p>The form may echo the rays of the sun or the mound of creation: the pharaoh, son of the sun god Ra, would rise to join the gods. The <b>Great Sphinx</b>, about ${M.SPHINX.l} m long, carved from the bedrock beside Khafre’s causeway, gives a lion’s body the king’s head in the royal headcloth: power and guardianship together.</p>
      <p>On the exam: permanence and the cult of the sun, the king as god, and the monument as the work of a state that could organize labour on this scale.</p>
      <p>The figure raises the three in the order they were built: ${red('Khufu’s')} red, the ${blue('Sphinx')} blue.</p>`,
    cam: { target: [ST.giza - 6, 1, 7.5], az: 20, el: 34, dist: 74 }, lit: 'khufu', look: {}, scene: 'giza',
    fig: 'Three pyramids, in order',
  },
  {
    kicker: '2.1', title: 'King Menkaura and queen', sub: 'the canon of the royal body',
    body: `
      ${plate(18)}
      <p class="lede">A king and queen stand side by side against a slab of greywacke, ${M.MENK.cm} cm high, found in ${M.MENK.found} in Menkaura’s valley temple at Giza. The lower part was left unfinished.</p>
      <p>The king is the <b>ideal</b> body: broad shoulders, a narrow waist, a young face, the royal headcloth and false beard. He steps forward with his left foot, but his weight stays on both legs and his arms hang at his sides, fists clenched. He does not walk: the stride is a sign, not a movement. The queen embraces him with one arm round his back and one hand on his arm; her body shows through a close-fitting dress.</p>
      <p>The figures never leave the block: the back slab and the stone between legs and body remain. This is the Egyptian <b>canon</b> of proportions, used for centuries: frontal, symmetrical, permanent. Set in the valley temple, the statue could receive offerings and house the king’s <b>ka</b>.</p>
      <p>On the exam: the canon and its continuity, the ka, and the striding pose that Greek kouroi took up.</p>
      <p>The figure: the king’s ${red('striding left leg')}, the queen’s ${blue('embracing arm')}, both bound to the slab.</p>`,
    cam: { target: [ST.menkaura, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'pair', look: {}, scene: 'menkaura',
    fig: 'A stride that does not move',
  },
  {
    kicker: '2.1', title: 'Temple of Amun-Re and Hypostyle Hall', sub: 'a forest of columns and a clerestory, at Karnak',
    body: `
      ${plate(20)}
      <p class="lede">Karnak, the great temple of the god Amun-Re near Thebes (modern Luxor), was enlarged by pharaoh after pharaoh for some two thousand years. Its <b>hypostyle hall</b> (a hall whose roof rests on columns), about ${K.w} × ${K.d} m, was built under Seti I and Ramesses II.</p>
      <p>It holds ${K.cols} columns in ${K.rows} rows. The ${K.nave} along the central aisle are about ${K.tall} m tall, with open papyrus capitals; the rest are about ${K.short} m, with closed bud capitals. The higher roof over the middle leaves a band of wall above the lower side roofs, pierced by stone grilles: a <b>clerestory</b>, the CED’s example of an Egyptian innovation that later architecture (the Roman basilica, the Christian church) would reuse.</p>
      <p>The temple was entered through massive sloping gateways (<b>pylons</b>), and it grew darker and lower toward the sanctuary, where only the king and priests went. The columns, carved and painted with plants, suggested the marsh of creation. Ordinary people stayed in the outer courts.</p>
      <p>On the exam: the clerestory, the pylon temple, and architecture that restricts access as it nears the god.</p>
      <p>The figure: the ${red('clerestory')} between the high and low roofs, and the ${blue('light')} through it moving over the day.</p>`,
    cam: { target: [ST.karnak, 1.6, 0], az: 0, el: 26, dist: 34 }, lit: 'clerestory', look: {}, scene: 'karnak',
    fig: 'A raised roof, a clerestory',
  },
  {
    kicker: '2.1', title: 'Akhenaten, Nefertiti, and three daughters', sub: 'a new god, a new style',
    body: `
      ${plate(22)}
      <p class="lede">A small limestone slab, ${M.AMARNA.h} × ${M.AMARNA.w} cm, carved in <b>sunken relief</b> (the figures cut into the surface): a house altar from Akhenaten’s new capital at Amarna.</p>
      <p>Akhenaten broke with the old religion and made the <b>Aten</b>, the disc of the sun, the one god of the state. Here the Aten shines over the royal family, its rays ending in hands, some holding the <b>ankh</b>, the sign of life. The king and queen sit face to face; he lifts a daughter to kiss her, the others play on Nefertiti’s lap and shoulder.</p>
      <p>The <b>Amarna style</b> is a deliberate departure from the canon: long heads, narrow shoulders, soft bellies and wide hips, curving outlines, and a family shown with tenderness instead of formality. Only the king and his family could approach the Aten directly; such altars let courtiers worship it through them. After Akhenaten’s death the old gods and the old style returned, and Amarna was abandoned.</p>
      <p>On the exam: the Amarna period as the CED’s “cultural reform and stylistic revolution,” a short-lived break in a long tradition.</p>
      <p>The figure: the ${red('Aten’s rays')} reaching down to the family, the ${blue('daughters')} blue.</p>`,
    cam: { target: [ST.amarna, 1.7, 0], az: 0, el: 6, dist: 13 }, lit: 'aten', look: {}, scene: 'amarna',
    fig: 'Rays that end in hands',
  },
  {
    kicker: '2.1', title: 'Last judgment of Hunefer', sub: 'a page from the Book of the Dead',
    body: `
      ${plate(24)}
      <p class="lede">A painted papyrus about ${M.HUNEFER.cm} cm high, from the tomb of Hunefer, a royal scribe: a sheet of his <b>Book of the Dead</b>, the spells that guided the dead through the underworld.</p>
      <p>Read from left to right, it is a <b>continuous narrative</b>. The jackal-headed god <b>Anubis</b> leads Hunefer in, then tends the balance where his heart is weighed against the feather of <b>Maat</b> (truth, order). Ammit, part crocodile, part lion, part hippopotamus, waits to devour the heart if it is heavy with wrongdoing. Ibis-headed <b>Thoth</b> records the result; <b>Horus</b> presents the justified Hunefer to <b>Osiris</b>, enthroned, with Isis and Nephthys behind him. In a band above, Hunefer kneels before the gods.</p>
      <p>The figures follow the conventions: composite view, ground lines, hierarchical scale (Osiris enthroned under a canopy). Text and image work together, as in a manuscript.</p>
      <p>On the exam: Egyptian funerary belief, judgment and rebirth, and the narrative read in sequence.</p>
      <p>The figure: the balance, nudged, swings and settles level: the ${red('heart')} weighs no more than the ${blue('feather')}.</p>`,
    cam: { target: [ST.hunefer, 1.4, 0], az: 0, el: 10, dist: 22 }, lit: 'heart', look: {}, scene: 'hunefer',
    fig: 'The heart against the feather',
  },
  {
    kicker: '2.1', title: 'Lamassu from the citadel of Sargon II', sub: 'guardians at the palace gate',
    body: `
      ${plate(25)}
      <p class="lede">At the gates of Sargon II’s new capital at Dur Sharrukin (Khorsabad) stood pairs of <b>lamassu</b>: winged bulls with bearded human heads, carved from single blocks of alabaster about ${M.LAMASSU.m} m high.</p>
      <p>They are part relief, part sculpture in the round, still joined to the wall of the gateway. Seen from the front the creature stands still, its two front legs together; seen from the side it strides forward with four legs. Together that makes <b>${M.LAMASSU.legs} legs</b>: the sculptor showed each view complete, rather than one body seen from a single point.</p>
      <p>The horned cap marks divinity; the man’s head intelligence, the bull’s body strength, the wings the speed of an eagle. Lamassu were <b>apotropaic</b>: they warded off evil and awed anyone entering. The Neo-Assyrian palace, heavily fortified, proclaimed the king’s power, as the CED puts it; its reliefs inside showed his campaigns and hunts.</p>
      <p>On the exam: the five legs (a conceptual, not optical, view), and palace art as royal propaganda.</p>
      <p>The figure turns the lamassu from the front to the side and back: the ${red('fifth leg')} appears.</p>`,
    cam: { target: [ST.lamassu, 1.4, 0], az: 0, el: 10, dist: 16 }, lit: 'fifth', look: {}, scene: 'lamassu',
    fig: 'Five legs, two views',
  },
  {
    kicker: '2.1', title: 'Athenian agora', sub: 'the open heart of a democracy',
    body: `
      ${plate(26)}
      <p class="lede">The agora of Athens was its civic centre for some seven hundred and fifty years, from about ${-M.AGORA_SPAN[0]} BCE to ${M.AGORA_SPAN[1]} CE: an open space surrounded by public buildings, crossed by the <b>Panathenaic Way</b> that led the city’s great procession to the Acropolis.</p>
      <p>The CED’s work is a <b>plan</b>, because the buildings survive mostly as foundations. On the west side stood the buildings of the democracy: the <b>Bouleuterion</b>, where the council met, and the round <b>Tholos</b>, where its standing committee ate and slept. Long <b>stoas</b> (covered colonnades) lined the square, used for business, law courts and philosophy: Zeno taught in the Painted Stoa, and the Stoics are named for it. On the hill to the west stands the Temple of Hephaistos.</p>
      <p>The agora changed with each period. Hellenistic kings gave stoas (the Stoa of Attalos, about 115 m long, rebuilt in the 1950s); under Rome a concert hall, the Odeion of Agrippa, filled the open centre.</p>
      <p>On the exam: architecture serving civic ideals (democracy, debate, commerce), and a site that grew over centuries.</p>
      <p>The figure raises the buildings period by period: ${red('red')} the council’s, ${blue('blue')} the Panathenaic Way.</p>`,
    cam: { target: [ST.agora - 0.5, 0, 0], az: 0, el: 60, dist: 56 }, lit: 'ag_civic', look: {}, scene: 'agora',
    fig: 'A plan, period by period',
  },
  {
    kicker: '2.1', title: 'Peplos Kore from the Acropolis', sub: 'a painted maiden, and who she may be',
    body: `
      ${plate(28)}
      <p class="lede">A standing young woman about ${M.KORE.m} m high, of marble with painted details, found on the Acropolis in ${M.KORE.found}. She was buried in the debris after the Persians sacked Athens in 480 BCE.</p>
      <p>A <b>kore</b> (maiden; plural korai) is the clothed female counterpart of the kouros. Her stance is frontal, feet together, and she has the <b>Archaic smile</b>. Her right arm hangs at her side; her left forearm, now lost, stretched forward and probably held an offering, carved separately and set in a socket.</p>
      <p>She was named for the <b>peplos</b>, the heavy woollen dress she seemed to wear. Traces of paint tell another story: they show bands of animals running down the front, and some scholars, among them Vinzenz Brinkmann in his painted reconstruction, read the dress as a goddess’s garment, making her not a votive maiden but a goddess, Artemis or Athena. Greek sculpture was painted; its whiteness is the loss of colour, not the original.</p>
      <p>On the exam: the kore type, the Archaic style, and an interpretation that changed with new evidence (paint analysis).</p>
      <p>The figure: her ${red('lost forearm')} red, and her ${blue('paint')}, coming and going.</p>`,
    cam: { target: [ST.kore, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'kore', look: {}, scene: 'kore',
    fig: 'A forearm reached out, and paint',
  },
  {
    kicker: '2.1', title: 'Sarcophagus of the Spouses', sub: 'an Etruscan couple at an eternal banquet',
    body: `
      ${plate(29)}
      <p class="lede">A husband and wife recline together on a banquet couch, ${M.SPOUSES.h} m high and ${M.SPOUSES.l} m long, of terra cotta, found in ${M.SPOUSES.found} in the Banditaccia cemetery at Cerveteri. Despite its name, it held cremated remains.</p>
      <p>They lean on cushions, his arm round her shoulder, their hands once holding a cup, perfume or food. Their faces have the Archaic smile and almond eyes, their hair falls in long braids, the bodies flatten below the waist: the upper bodies carry the life of the work.</p>
      <p>The wife reclines at the banquet as her husband’s equal. Greek women of rank did not dine with men, and Greek writers were shocked by Etruscan custom; the sarcophagus shows that Etruscan women took part in public and social life. Clay allowed a large work to be modelled and fired: it was made in two halves.</p>
      <p>On the exam: Etruscan funerary art, the banquet in death, and women’s status as context.</p>
      <p>The figure: the ${red('wife')} and the ${blue('husband')}, reclining together on one couch.</p>`,
    cam: { target: [ST.spouses, 1.1, 0], az: 12, el: 14, dist: 15 }, lit: 'wife', look: {}, scene: 'spouses',
    fig: 'Reclining together',
  },
  {
    kicker: '2.1', title: 'Tomb of the Triclinium', sub: 'a painted dining room for the dead',
    body: `
      ${plate(32)}
      <p class="lede">A chamber tomb cut into the soft tufa at Tarquinia, found in ${M.TRICLINIUM.found}, its walls painted in fresco: a banquet on the back wall, dancers and musicians on the side walls.</p>
      <p>The tomb is named for the <b>triclinium</b>, a dining room with three couches. On the back wall couples recline on couches, served by attendants; on the sides men and women dance among trees and birds, with the lyre and the double pipes. The figures are lively, outlined and filled with flat colour; the ceiling is painted as a gabled roof, so the chamber is a house.</p>
      <p>The tomb was a home for the dead, and the banquet and dance may show the funeral feast, or the life the dead would continue. The paintings were detached from the walls to preserve them and are now in the museum at Tarquinia. Etruscan art is known chiefly from its tombs and from what outside writers said: little of Etruscan literature survives.</p>
      <p>On the exam: funerary practice, the house-like tomb, and how much of Etruscan culture is reconstructed from the tombs.</p>
      <p>The figure: the room cut open, the ${red('banqueters')} on the back wall, the ${blue('dancers')} on the sides.</p>`,
    cam: { target: [ST.triclinium, 1.2, 0], az: 26, el: 20, dist: 18 }, lit: 'banquet', look: {}, scene: 'triclinium',
    fig: 'A banquet on the walls',
  },
  {
    kicker: '2.1', title: 'Niobides Krater', sub: 'figures in space, on a red-figure vase',
    body: `
      ${plate(33)}
      <p class="lede">A calyx krater (a wide bowl for mixing wine with water), ${M.KRATER.cm} cm high, painted in Athens by the artist called the <b>Niobid Painter</b> and found at Orvieto, in Etruria.</p>
      <p>In <b>red-figure</b> technique, the painter covers the background with black gloss and leaves the figures in the colour of the clay, drawing their details with a brush. On one side Apollo and Artemis shoot the children of Niobe, who boasted that she had more children than their mother: a story of pride punished. On the other, Herakles and Athena stand among heroes.</p>
      <p>The figures do not stand on one line along the bottom. They stand on several <b>ground lines</b> at different heights, up and down a hillside, some partly hidden by the terrain: an attempt to show space. It probably reflects lost wall paintings by Polygnotos, which ancient writers described in this way.</p>
      <p>On the exam: red-figure technique, the move toward spatial depth, and a Greek vase traded into Etruria (the Etruscans prized them).</p>
      <p>The figure turns the krater: the ${red('ground lines')} at different heights, the figures standing on them.</p>`,
    cam: { target: [ST.krater, 1.6, 0], az: 0, el: 16, dist: 14 }, lit: 'grounds', look: {}, scene: 'krater',
    fig: 'Ground lines at different heights',
  },
  {
    kicker: '2.1', title: 'Grave stele of Hegeso', sub: 'quiet grief in Classical Athens',
    body: `
      ${plate(36)}
      <p class="lede">A marble grave marker about ${M.HEGESO.m} m high from the Kerameikos cemetery of Athens, found in ${M.HEGESO.found}. The inscription names Hegeso, daughter of Proxenos.</p>
      <p>Hegeso sits on a chair, her feet on a footstool, and looks at something she has taken from the jewel box her maid holds out: a necklace, once painted, now gone. The scene is framed as a little temple front (a <b>naiskos</b>), with pilasters and a pediment. The drapery clings and falls in deep folds; the figures are calm, idealized, and turned inward: Classical restraint.</p>
      <p>The stele shows a woman of a well-to-do family in the domestic role expected of her (jewellery as dowry and status). It honours the dead and comforts the living, as many Athenian grave reliefs of the late fifth century do, and it was attributed to the workshop of Kallimachos.</p>
      <p>On the exam: Classical style in a private, funerary work, and the gender roles it records.</p>
      <p>The figure: ${red('Hegeso')} seated, the ${blue('maid')} standing, and the necklace, red, that the paint once showed.</p>`,
    cam: { target: [ST.hegeso, 1.8, 0], az: 0, el: 6, dist: 14 }, lit: 'hegeso', look: {}, scene: 'hegeso',
    fig: 'A necklace that was painted',
  },
  {
    kicker: '2.1', title: 'Great Altar of Zeus and Athena at Pergamon', sub: 'gods against giants, out of the frame',
    body: `
      ${plate(38)}
      <p class="lede">A monumental altar built at Pergamon, a Hellenistic kingdom in Asia Minor, about 175 BCE: a platform with an Ionic colonnade on top and a great stairway cut into its front. Excavated in ${M.PERG.dug}, it was taken to Berlin, where it was rebuilt in a museum.</p>
      <p>Round its base runs a frieze about ${M.PERG.frieze} m long and ${M.PERG.fh} m high: the <b>Gigantomachy</b>, the battle of the gods and the giants. Athena seizes a giant by the hair as Nike crowns her; Zeus hurls thunderbolts. The figures are carved in very high relief, twisting, straining, faces full of pain: <b>Hellenistic</b> drama and emotion. Near the stairs some giants crawl out of the frieze onto the steps the worshipper climbs, breaking the boundary between the art and the viewer’s space.</p>
      <p>The myth had a message: the Attalid kings had defeated the Gauls, and the gods’ victory over the giants was read as civilization’s over barbarism, with Pergamon as the new Athens.</p>
      <p>On the exam: Hellenistic style (drama, movement, emotion) and myth as political propaganda.</p>
      <p>The figure: the ${red('frieze')} round the base, and ${blue('giants')} climbing out onto the stairs.</p>`,
    cam: { target: [ST.pergamon, 0.9, 0.6], az: 26, el: 22, dist: 26 }, lit: 'frieze', look: {}, scene: 'pergamon',
    fig: 'A frieze that spills onto the stairs',
  },
  {
    kicker: '2.1', title: 'Alexander Mosaic from the House of the Faun', sub: 'a Greek painting, copied in stone',
    body: `
      ${plate(40)}
      <p class="lede">A floor mosaic from the House of the Faun at Pompeii, its figured field about ${M.MOSAIC.w} × ${M.MOSAIC.h} m, made of ${M.MOSAIC.tesserae} tiny cut stones (<b>tesserae</b>).</p>
      <p>It shows Alexander the Great charging from the left, bareheaded, at the Persian king Darius III. Darius, in his chariot, turns back with his arm out as his driver whips the horses away. The battle is probably Issus (333 BCE). Spears against the sky, a horse seen from behind in sharp <b>foreshortening</b>, a soldier’s face reflected in a shield, shading and highlights: the illusion of space and volume is a painter’s.</p>
      <p>It is almost certainly a copy of a Greek painting of about 315 BCE, perhaps by Philoxenos of Eretria, now lost. A wealthy Roman family in Pompeii had it laid in their house a little over two centuries later: Romans admired and collected Greek art, and copies like this are how much of it survives.</p>
      <p>On the exam: the mosaic as evidence of lost Greek painting, Roman taste for Greek models, and the drama of the turned head.</p>
      <p>The figure sets the tesserae, then draws ${red('Alexander’s charge')} and ${blue('Darius’s gaze')} back.</p>`,
    cam: { target: [ST.mosaic, 1.65, 0], az: 0, el: 6, dist: 18 }, lit: 'alexander', look: {}, scene: 'mosaic',
    fig: 'The charge and the turned head',
  },
  {
    kicker: '2.1', title: 'Seated boxer', sub: 'a champion after the fight',
    body: `
      ${plate(41)}
      <p class="lede">A bronze boxer, ${M.BOXER.m} m high, sits slumped on a rock, his gloved hands on his knees, his head turned up and to the side. He was found in Rome in ${M.BOXER.found}, carefully buried.</p>
      <p>Hellenistic sculptors showed what Classical ones left out: age, pain, exhaustion. The boxer is a powerful athlete, but his nose is broken, his ears swollen, his face cut; inlaid copper marks the blood. He wears the <b>caestus</b>, leather thongs wrapped round the hands. Is he looking up at someone calling him, at the next opponent, at the crowd? The moment is left open.</p>
      <p>It was cast by the <b>lost-wax</b> method in several pieces and joined: bronze allowed a pose open to the space around it. Few ancient bronzes survive, since most were melted down for the metal.</p>
      <p>On the exam: Hellenistic naturalism and emotion, compared with the ideal athletes of the Classical period (the Doryphoros).</p>
      <p>The figure: his ${red('head')} turning up, his ${blue('gloves')} resting.</p>`,
    cam: { target: [ST.boxer, 1.1, 0], az: 20, el: 10, dist: 12 }, lit: 'boxer', look: {}, scene: 'boxer',
    fig: 'A boxer, looking up',
  },
  {
    kicker: '2.1', title: 'Pantheon', sub: 'a dome that holds a sphere',
    body: `
      ${plate(46)}
      <p class="lede">A temple to all the gods, rebuilt in Rome under the emperor Hadrian. Its rotunda is ${P.d} m across and ${P.d} m from floor to the top of the dome: a sphere of that size would fit inside it exactly.</p>
      <p>The dome is <b>concrete</b>, poured over wooden formwork, thick at the base and thinner toward the top, its aggregate lighter (pumice) as it rises. It is lightened again by <b>coffers</b>, ${P.rings} rings of ${P.coffers} sunken panels, and opens at the top in the <b>oculus</b>, about ${P.oculus} m across, the only light. As the day passes the disc of sun moves across the coffers and walls.</p>
      <p>Outside, a <b>portico</b> of ${P.cols} granite columns, ${P.front} across the front, with a pediment, looks like a Greek temple; it hides the drum from anyone approaching, so the vast space inside is a surprise. The inscription names Marcus Agrippa, who built the earlier Pantheon: Hadrian kept it. The building survived as a church from 609 CE.</p>
      <p>On the exam: Roman concrete and the dome as technical innovation, the joining of a Greek porch to a Roman rotunda, and a cosmic interior.</p>
      <p>The figure cuts the rotunda open: the ${red('sphere')} that fits it, and the ${blue('sunlight')} through the oculus.</p>`,
    cam: { target: [ST.pantheon - 1.5, 2.0, 0], az: 18, el: 24, dist: 26 }, lit: 'sphere', look: {}, scene: 'pantheon',
    fig: 'The sphere inside the dome',
  },
  {
    kicker: '2.1', title: 'Ludovisi Battle Sarcophagus', sub: 'a crowded battle, a calm general',
    body: `
      ${plate(47)}
      <p class="lede">A marble sarcophagus ${M.LUDO.m} m high, found in Rome in ${M.LUDO.found}, its front carved in very high relief with Romans fighting barbarians (Goths, the bearded figures).</p>
      <p>There is no ground and no space: bodies fill the field from edge to edge (<b>horror vacui</b>). The order is moral, not physical: Romans, armoured and in control, above; barbarians, falling and trampled, below. At the top centre the general rides bareheaded with his arm flung out, calm in the chaos, untouched by the fight. An X on his forehead may be the mark of a follower of Mithras; he has been identified, tentatively, as Hostilian, a son of the emperor Decius.</p>
      <p>The style moves away from Classical balance toward the <b>Late Imperial</b>: figures crowded and stacked, the hero set apart by position. Burial in sarcophagi had replaced cremation among wealthy Romans by this time.</p>
      <p>On the exam: hierarchy shown by placement, horror vacui, and Late Imperial change.</p>
      <p>The figure crowds the front, figure by figure: the ${red('general')} last, the ${blue('barbarians')} below.</p>`,
    cam: { target: [ST.ludovisi, 1.2, 0.5], az: 6, el: 10, dist: 15 }, lit: 'general', look: {}, scene: 'ludovisi',
    fig: 'No space left',
  },
  {
    kicker: '2.2', title: 'Anavysos Kouros', sub: 'the Egyptian stride, freed from the block',
    body: `
      ${plate(27)}
      <p class="lede">A nude young man, about ${M.KOUROS.m} m high, of marble with remnants of paint, made to stand over a grave at Anavysos, near Athens. The inscription on its base asks the passer-by to stay and mourn Kroisos, killed by Ares, the war god, as he fought in the front ranks.</p>
      <p>A <b>kouros</b> (young man; plural kouroi) is the Archaic Greek standing male type. The stance comes from Egypt: frontal, the left foot forward, the arms at the sides, the fists closed, as in Menkaura. But the kouros is nude, and he stands free of the block: no back slab, the stone cut away between the legs and arms.</p>
      <p>The Anavysos Kouros is late Archaic: rounded, swelling muscle, not the flat patterns of earlier kouroi, with the <b>Archaic smile</b>, stylized hair, and traces of paint. He was not a portrait of Kroisos but an ideal of youth and heroic death.</p>
      <p>On the exam (2.2): continuity with the Egyptian canon and change from it, the clearest case of one culture taking up another’s form.</p>
      <p>The figure: the ${red('kouros')}, stepping forward, and the ${blue('block')} the Egyptian figures stayed joined to, fading away.</p>`,
    cam: { target: [ST.kouros, 1.6, 0], az: 22, el: 8, dist: 13 }, lit: 'kouros', look: {}, scene: 'kouros',
    fig: 'Out of the block',
  },
  {
    kicker: '2.2', title: 'Doryphoros (Spear Bearer)', sub: 'Polykleitos’ Canon, and contrapposto',
    body: `
      ${plate(34)}
      <p class="lede">The Spear Bearer by Polykleitos was a bronze of about 450–440 BCE, now lost; it survives in Roman marble copies, the best from Pompeii, ${M.DORY.m} m high.</p>
      <p>Polykleitos wrote a treatise, the <b>Canon</b>, setting out ideal proportions, each part a measure of the others (the head about one-seventh of the height in this figure); the statue embodied it. Its pose is <b>contrapposto</b>: the weight on the right leg, the left relaxed and bent; the hips tilt one way, the shoulders the other; the body curves in an S. The balance of tension and relaxation runs across the figure, arm against leg.</p>
      <p>The kouros stood; the Doryphoros can move. It is the Classical ideal: a perfect body, calm, idealized, harmonious, as the CED says, expressing values of harmony and order. The marble copy needs a tree-stump support that the bronze did not.</p>
      <p>On the exam (2.2): the change from the Archaic kouros to the Classical figure, and the Roman copy as evidence (and its changes).</p>
      <p>The figure shifts its weight: the ${red('hip line')} and the ${blue('shoulder line')} tilt opposite ways; the rod beside it marks ${M.DORY.heads} head-heights.</p>`,
    cam: { target: [ST.doryphoros + 0.4, 1.7, 0], az: 8, el: 6, dist: 13 }, lit: 'hips', look: {}, scene: 'doryphoros',
    fig: 'Contrapposto, and the Canon',
  },
  {
    kicker: '2.2', title: 'Augustus of Prima Porta', sub: 'an emperor in the Doryphoros’ stance',
    body: `
      ${plate(43)}
      <p class="lede">A marble statue of Rome’s first emperor, ${M.AUG.m} m high, found in ${M.AUG.found} at the villa of his wife Livia at Prima Porta, outside Rome.</p>
      <p>The body is the <b>Doryphoros</b>: the same contrapposto and proportions, borrowed to make Augustus an ideal. His face is young and calm (he would be shown so all his life). His raised right arm is the gesture of an orator addressing troops (<b>adlocutio</b>). On his breastplate, the Parthians hand back the Roman military standards they had captured, a diplomatic success of ${-M.AUG.standards} BCE, among gods and personifications.</p>
      <p>At his right leg, <b>Cupid</b> rides a dolphin: Cupid was the son of Venus, from whom Augustus’ family claimed descent; his bare feet may suggest a hero or a god. The statue joins Greek form to Roman political message: peace (the <b>Pax Romana</b>) through victory, an emperor close to the divine.</p>
      <p>On the exam (2.2): Roman borrowing of Greek models, and portraiture as propaganda.</p>
      <p>The figure: the ${red('raised arm')}, and the ${blue('Doryphoros')} under him, coming and going.</p>`,
    cam: { target: [ST.augustus, 1.8, 0], az: 14, el: 6, dist: 13 }, lit: 'augustus', look: {}, scene: 'augustus',
    fig: 'The Doryphoros, made emperor',
  },
  {
    kicker: '2.2', title: 'Colosseum (Flavian Amphitheater)', sub: 'Greek orders on Roman concrete',
    body: `
      ${plate(44)}
      <p class="lede">An amphitheatre for gladiator fights and animal hunts, begun by Vespasian and opened by his son Titus in 80 CE, on the site of the lake of Nero’s palace: land Nero had taken for himself, given back to the people.</p>
      <p>It is an ellipse about ${C.a} × ${C.b} m and ${C.h} m high, seating about ${C.seats}. Under the seats a system of <b>concrete</b> barrel vaults and radial walls carries the crowd and lets them in and out through ${C.arches} arches on each storey. The engineering is Roman; the decoration is Greek. The façade stacks the orders: Tuscan (a Roman Doric) half-columns on the ground storey, Ionic on the second, Corinthian on the third, and Corinthian pilasters on the attic. They carry nothing: they frame the arches.</p>
      <p>Free entertainment was a way to win the people’s favour (bread and circuses). The building was a gift from the Flavian dynasty, and a monument to it.</p>
      <p>On the exam (2.2): the Roman combination of borrowed Greek orders with its own technology (concrete, the arch, the vault).</p>
      <p>The figure raises the four storeys and cuts them open on the ${red('vaults')} beneath the seats.</p>`,
    cam: { target: [ST.colosseum, 1.4, 0], az: 12, el: 34, dist: 32 }, lit: 'vaults', look: {}, scene: 'colosseum',
    fig: 'Arches, orders, vaults',
  },
  {
    kicker: '2.3', title: 'Mortuary temple of Hatshepsut', sub: 'a female pharaoh’s terraces against the cliff',
    body: `
      ${plate(21)}
      <p class="lede">At Deir el-Bahri, across the Nile from Thebes, Hatshepsut built a temple for her own cult and the god Amun: ${M.HAT.terraces} terraces rising toward the cliff, joined by ramps on one axis, each fronted by colonnades.</p>
      <p>Hatshepsut ruled as pharaoh, not as queen, and the temple was her claim to legitimacy. Its reliefs tell of her divine birth as the daughter of Amun and of her trading expedition to Punt; statues show her with the king’s headcloth and false beard, sometimes as a sphinx. Her official Senenmut is credited with the design. The temple’s horizontal terraces and pillars answer the vertical cliff, and the building seems to grow from the rock.</p>
      <p>After her death her successor, Thutmose III, had many of her images destroyed and her name removed: an act of political memory. The temple served the festival processions of Amun across the river.</p>
      <p>On the exam (2.3): the purpose and patron (a ruler who needed to justify her rule) shaping the work, and its reception after her death.</p>
      <p>The figure raises the terraces against the cliff and climbs the ${red('ramps')} on the axis.</p>`,
    cam: { target: [ST.hatshepsut, 1.4, 0.5], az: 22, el: 26, dist: 34 }, lit: 'ramps', look: {}, scene: 'hatshepsut',
    fig: 'Terraces and ramps',
  },
  {
    kicker: '2.3', title: 'Tutankhamun’s tomb, innermost coffin', sub: 'gold for eternity',
    body: `
      ${plate(23)}
      <p class="lede">Howard Carter found the tomb of the young king Tutankhamun in the Valley of the Kings in ${M.TUT.found}, nearly intact. The king’s body lay in three nested coffins; the innermost is solid gold, ${M.TUT.kg} kg, inlaid with enamel and semiprecious stones.</p>
      <p>The coffins lay in a stone sarcophagus, inside four gilded wooden shrines that filled the burial chamber. The innermost shows the king as <b>Osiris</b>, god of the dead and of rebirth: arms crossed holding the <b>crook and flail</b> of kingship, the false beard, the royal headdress, the cobra and vulture of Lower and Upper Egypt on his brow, the protective wings of goddesses wrapping his body.</p>
      <p>Gold was thought to be the flesh of the gods, imperishable: the material itself served the purpose. The tomb was made for no audience but the king and the gods; its fame came from its discovery, which set off a wave of popular fascination with Egypt in the West.</p>
      <p>On the exam (2.3): funerary purpose, the cult of rebirth, and material as meaning.</p>
      <p>The figure opens the shrines, the sarcophagus and two coffins in turn, down to the ${red('gold')}.</p>`,
    cam: { target: [ST.tut, 1.2, 0], az: 14, el: 26, dist: 20 }, lit: 'gold', look: {}, scene: 'tut',
    fig: 'Shrines, sarcophagus, coffins, gold',
  },
  {
    kicker: '2.3', title: 'Audience Hall (apadana) of Darius and Xerxes', sub: 'the peoples of an empire, at Persepolis',
    body: `
      ${plate(30)}
      <p class="lede">On a terrace at Persepolis, Darius I and his son Xerxes built the <b>apadana</b>, an audience hall: a square of ${A.hall} columns, six by six, with porticoes on three sides, ${A.total} columns in all, about ${A.m} m high, topped by capitals of animal fore-parts back to back.</p>
      <p>The reliefs on its stairways show ${A.delegations} delegations from the empire’s peoples, each in its own dress, bringing gifts (tribute) to the king: cloth, vessels, animals. Persian and Median guards line the other side. The figures are calm and orderly, repeated in procession, no one fighting or suffering: an image of a peaceful, organized empire, gathered round the king.</p>
      <p>The Achaemenid Persians drew on all their subjects’ arts (Assyrian, Egyptian, Greek, Mesopotamian) and made a style of their own: the apadana was built, an inscription of Darius says, by craftsmen from across the empire. Alexander the Great burned Persepolis in 330 BCE.</p>
      <p>On the exam (2.3): the audience (those coming before the king) and the purpose (the king’s power over many peoples) shaping the work.</p>
      <p>The figure: the forest of columns, and the ${red('delegations')} marching along the stairway.</p>`,
    cam: { target: [ST.apadana, 1.8, 1.2], az: 16, el: 26, dist: 40 }, lit: 'delegations', look: {}, scene: 'apadana',
    fig: 'Columns and delegations',
  },
  {
    kicker: '2.3', title: 'Acropolis', sub: 'the Parthenon and the city’s goddess',
    body: `
      ${plate(35)}
      <p class="lede">After the Persians sacked the Acropolis of Athens in 480 BCE, Pericles rebuilt it with money from the Delian League (a Greek alliance Athens led). The <b>Parthenon</b>, by Iktinos and Kallikrates, was built ${-PA.built[0]}–${-PA.built[1]} BCE, with sculpture directed by Phidias.</p>
      <p>The Parthenon is a <b>Doric</b> temple of ${PA.ends} columns across the ends and ${PA.sides} along the sides, ${PA.l} × ${PA.w} m, with Ionic touches (a continuous frieze round the cella). Its proportions follow ratios, and its lines curve slightly: the floor rises at the middle, the columns swell (entasis) and lean in, refinements that make it look straight and alive. Inside stood Phidias’ gold and ivory Athena Parthenos, about 12 m high. Nearby are the Propylaia (the gateway), the small Ionic temple of Athena Nike and the Erechtheion with its porch of six caryatids.</p>
      <p>The Acropolis was for Athena and for Athens: the Panathenaic procession climbed to it, the frieze showed the citizens, the pediments the gods. Its purpose was religious and political, a monument to the city, its democracy and its empire.</p>
      <p>On the exam (2.3): purpose and patron (Pericles, the Delian League’s funds), audience (citizens in procession).</p>
      <p>The figure: the ${red('Parthenon')} on the rock, and the ${blue('procession')} up through the Propylaia.</p>`,
    cam: { target: [ST.acropolis - 2, 1, 0.5], az: 6, el: 34, dist: 46 }, lit: 'parthenon', look: {}, scene: 'acropolis',
    fig: 'The Parthenon and the procession',
  },
  {
    kicker: '2.3', title: 'House of the Vettii', sub: 'a freedmen’s house, built to be seen',
    body: `
      ${plate(39)}
      <p class="lede">A house in Pompeii, rebuilt after the earthquake of ${M.VETTII.rebuilt[0]} CE and buried by Vesuvius in ${M.VETTII.rebuilt[1]}, owned by two brothers, Aulus Vettius Conviva and Aulus Vettius Restitutus. They were <b>freedmen</b>, former slaves who had grown rich in trade.</p>
      <p>A Roman <b>domus</b> was laid out on an axis. From the street the narrow entry (<b>fauces</b>) opens into the <b>atrium</b>, a hall with a hole in the roof (the compluvium) over a basin for rainwater (the <b>impluvium</b>); beyond lies the <b>peristyle</b>, a garden ringed by columns. The view runs straight through, from the door to the garden: the house was meant to be looked into.</p>
      <p>The walls are painted in the <b>Fourth Style</b>: framed mythological scenes, as in the Ixion room, set among painted architecture and colour fields. At the entrance a painted Priapus weighs his phallus against a bag of money: wealth and fertility, a joke and a boast. The house was the stage for the morning visits of the owners’ clients.</p>
      <p>On the exam (2.3): the patrons (new money, displaying status) and the audience (visitors) shaping the house.</p>
      <p>The figure: the ${red('axis')} from the door into the garden, and the ${blue('impluvium')} in the atrium.</p>`,
    cam: { target: [ST.vettii, 0, 0], az: 26, el: 48, dist: 32 }, lit: 'axis', look: {}, scene: 'vettii',
    fig: 'Door, atrium, garden',
  },
  {
    kicker: '2.3', title: 'Head of a Roman patrician', sub: 'old age as a virtue',
    body: `
      ${plate(42)}
      <p class="lede">A marble portrait head, about ${M.PATR.cm} cm high, from Otricoli, of the late Roman Republic: an old man, deeply lined.</p>
      <p>Its style is <b>verism</b> (from Latin <i>verus</i>, true): sunken cheeks, furrowed brow, a thin, set mouth. The wrinkles are kept, perhaps exaggerated, because they meant something: experience, seriousness (<b>gravitas</b>), service to the Republic. It is the opposite of the Greek ideal, which made bodies young and faces the same.</p>
      <p>Patrician families kept wax masks of their ancestors (<b>imagines</b>) and carried them in funeral processions, so that the family’s past stood behind its living members; veristic portraits in stone may have grown out of the custom. A man’s face, marked by age, was a political claim: this is what a lifetime of public duty looks like.</p>
      <p>On the exam (2.3): the purpose (to honour an ancestor and assert the family’s standing) and its audience, and verism against Greek idealism.</p>
      <p>The figure: the ${red('veristic head')} with its lines, and an ${blue('idealized head')} beside it.</p>`,
    cam: { target: [ST.patrician, 1.2, 0], az: 0, el: 8, dist: 15 }, lit: 'wrinkles', look: {}, scene: 'patrician',
    fig: 'Every wrinkle kept',
  },
  {
    kicker: '2.3', title: 'Forum of Trajan', sub: 'a column wound with a war',
    body: `
      ${plate(45)}
      <p class="lede">The last and largest of Rome’s imperial forums, designed by Apollodorus of Damascus and paid for by the spoils of Trajan’s conquest of Dacia (modern Romania): a great court, the <b>Basilica Ulpia</b>, two libraries, the Column of Trajan, and on the hillside the brick and concrete Markets of Trajan.</p>
      <p>The basilica, a long hall with an apse at each end, housed law courts and business; its plan, a nave with aisles, lit by a clerestory, later shaped Christian churches. Behind it stands the column, ${T.feet} Roman feet (about ${T.m} m) high. A frieze about ${T.frieze} m long winds round it ${T.turns} times, a <b>continuous narrative</b> of the Dacian Wars (${T.wars.join(' and ')} CE) with ${T.figures.toLocaleString('en-US')} figures: marching, building camps, crossing rivers, sieges, Trajan addressing his troops. His ashes were placed in its base.</p>
      <p>It could hardly be read from the ground; viewers may have followed it from the library terraces. It was a monument to the emperor as general and builder, and to the army.</p>
      <p>On the exam (2.3): imperial patronage and propaganda; the basilica plan; the column’s narrative.</p>
      <p>The figure winds the ${red('frieze')} up the column, and lays out the ${blue('basilica')} beside it.</p>`,
    cam: { target: [ST.trajan, 3.8, 0.8], az: 18, el: 14, dist: 30 }, lit: 'helix', look: {}, scene: 'trajan',
    fig: 'A spiral of 23 turns',
  },
  {
    kicker: '2.3', title: 'The Code of Hammurabi', sub: 'laws given by the sun god',
    body: `
      ${plate(19)}
      <p class="lede">A basalt stele ${M.CODE.m} m high, set up by Hammurabi, king of Babylon, about 1792–1750 BCE. An Elamite king carried it off as plunder to Susa, in present-day Iran, in the twelfth century BCE; French excavators found it there in ${M.CODE.found}.</p>
      <p>At the top, in relief, Hammurabi stands before <b>Shamash</b>, the sun god and god of justice, who sits on a throne with flames rising from his shoulders and hands the king a rod and ring, symbols of authority. Shamash’s body is in profile, his horned crown turned to face us (a composite view); seated, he is still as tall as the standing king: he is the greater. Below and round the back run the laws, in cuneiform: about ${M.CODE.laws} of them, each “if… then…”, the punishment often scaled to the social rank of those involved.</p>
      <p>The image tells the audience why to obey: the law comes from the gods through the king. The text is one of the earliest surviving written law codes; the stele was public, a monument of royal justice.</p>
      <p>On the exam (2.3): the purpose (to legitimize law and king) shaping form (the relief above the text).</p>
      <p>The figure: ${red('Shamash’s gift')} of authority above, the ${blue('laws')} filling the stone below.</p>`,
    cam: { target: [ST.hammurabi, 2.5, 0], az: 8, el: 6, dist: 11 }, lit: 'relief', look: {}, scene: 'hammurabi',
    fig: 'Authority from above',
  },
  {
    kicker: '2.4', title: 'Temple of Minerva and sculpture of Apollo', sub: 'an Etruscan temple, known from Vitruvius',
    body: `
      ${plate(31)}
      <p class="lede">The temple at Veii, near Rome, was built of wood, mud brick and tufa, and almost nothing of it stands. Its terra cotta sculptures survive, among them the <b>Apollo of Veii</b>, about ${M.VEII.m} m, found in ${M.VEII.found}, attributed to the master sculptor <b>Vulca</b>.</p>
      <p>What the temple looked like is reconstructed from its foundations and from <b>Vitruvius</b>, a Roman architect who described the Etruscan (Tuscan) temple some five centuries later: a high <b>podium</b> with <b>stairs at the front only</b>, a deep porch of widely spaced Tuscan columns, and ${M.VEII.cellas} cellas at the back; a low roof with wide eaves. Unlike a Greek temple, approached from all sides, it faces one way.</p>
      <p>Apollo stood on the roof ridge with other gods, a story of the god contesting a sacred deer with Herakles told against the sky. He strides forward, his drapery in tight folds, the Archaic smile on his face: Greek influence, made in clay, the Etruscan material for large sculpture.</p>
      <p>On the exam (2.4): how interpretations rest on evidence (the excavated remains, a Roman text, comparison with Greek work), and how little the Etruscans’ own texts tell us.</p>
      <p>The figure: the temple as Vitruvius describes it, ${red('Apollo')} striding on the ridge, the ${blue('front stairs')}.</p>`,
    cam: { target: [ST.veii, 2.0, 0.5], az: 30, el: 16, dist: 22 }, lit: 'apollo', look: {}, scene: 'veii',
    fig: 'A temple from a text',
  },
  {
    kicker: '2.4', title: 'Winged Victory of Samothrace', sub: 'landing on a ship, in the wind',
    body: `
      ${plate(37)}
      <p class="lede">Nike, the goddess of victory, alights on the prow of a warship, her wings spread back, the wind pressing her drapery against her body. The marble figure is about ${M.NIKE.m} m high; Charles Champoiseau found it on the island of Samothrace in ${M.NIKE.found}.</p>
      <p>The drapery is the work’s great display: thin and clinging where the wind presses it, deep and windblown where it streams behind, a play of light and shadow. The pose twists in space, the moment caught: <b>Hellenistic</b> movement and drama.</p>
      <p>How it was meant to be seen has changed with the evidence. Later excavations found the place it stood, high in the Sanctuary of the Great Gods, perhaps in a basin of water, seen from below and from the side; her right hand was found in ${M.NIKE.hand}. The grey marble of the ship comes from Rhodes, which suggests a Rhodian dedication for a naval victory; who won it, and when, is still argued.</p>
      <p>On the exam (2.4): how archaeology changed the interpretation of the work’s setting, viewing and meaning.</p>
      <p>The figure: her ${red('wings')} red, the ${blue('wind')} blowing against her.</p>`,
    cam: { target: [ST.nike, 2.4, 0.4], az: 30, el: 8, dist: 18 }, lit: 'nike', look: {}, scene: 'nike',
    fig: 'Victory in the wind',
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}${work(n).artist || work(n).place || work(n).culture ? '. ' : ''}${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];
const st = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ziggurat: st(`The ziggurat: a platform of mud brick about ${M.ZIG.m} m high, its walls sloping, laid course on course.`, () => [['height', `about ${M.ZIG.m} m`], ['material', 'mud brick']]),
  temple: st(`The White Temple on top, whitewashed, probably for ${M.ZIG.god}. Priests kept the god’s statue inside.`, () => W(12)),
  climb: st('The bent-axis approach: stairs up one side, then turns, so the shrine is never faced head-on from below.', s => [['climbed', `${Math.round(100 * M.zigClimb(M.U(s, 'zig')))}%`]]),
  narmer: st('Narmer, the king, in composite view and far larger than anyone else: hierarchical scale.', () => W(13)),
  enemy: st('The kneeling enemy, grasped by the hair: the king’s victory as a sign, repeated in Egyptian art for millennia.', () => [['found', `Hierakonpolis, ${M.NARMER.found}`]]),
  registers: st('Registers on ground lines: the top with the king’s name between cow-headed goddesses, the main scene, fallen enemies below.', () => [['height', `about ${M.NARMER.cm} cm`]]),
  votive: st(`The ${M.VOTIVE.n} figures of the hoard, buried under the Square Temple floor: worshippers by proxy.`, () => [['found', `${M.VOTIVE.found}`], ['tallest', `about ${M.VOTIVE.tallest} cm`]]),
  eyes: st('The eyes: shell and black limestone inlay, huge and wide open, attentive to the god.', () => [['inlay', 'shell, black limestone']]),
  scribe: st(`The Seated scribe: painted limestone, ${M.SCRIBE.cm} cm, his soft body a sign of rank below the king’s.`, () => [['found', `Saqqara, ${M.SCRIBE.found}`], ['height', `${M.SCRIBE.cm} cm`]]),
  scroll: st('The papyrus, unrolled across his kilt: his office, writing for the king.', () => [['material', 'papyrus (shown in stone)']]),
  box: st(`The box: wood inlaid with shell, lapis lazuli and red limestone, ${M.UR.h} × ${M.UR.l} cm.`, () => [['found', `Ur, ${M.UR.found}`]]),
  king: st('The king, at the top of both sides, larger than everyone, his head breaking the frame.', s => [['side', `${M.urSide(M.U(s, 'ur') + 0.07)}`]]),
  figures: st(`${M.UR.registers} registers a side, read bottom to top: on War, chariots, soldiers, captives; on Peace, bearers, livestock, the banquet.`, () => [['registers', `${M.UR.registers} a side`]]),
  ...Object.fromEntries(M.PYR.map(p => [p.key, st(`Pyramid of ${p.name}: about ${p.h} m high as built, ${p.b} m a side, cut limestone once faced with white limestone.`, s => [['height', `about ${p.h} m`], ['built', `${Math.round(100 * M.pyrRise(M.U(s, 'giza'), M.PYR.indexOf(p)))}%`]])])),
  sphinx: st(`The Great Sphinx: a lion with the king’s head, carved from the bedrock, about ${M.SPHINX.l} m long and ${M.SPHINX.h} m high.`, () => [['length', `about ${M.SPHINX.l} m`]]),
  pair: st(`King Menkaura and queen: greywacke, ${M.MENK.cm} cm, the king striding, bound to the back slab.`, () => [['found', `${M.MENK.found}, valley temple`], ['height', `${M.MENK.cm} cm`]]),
  queen: st('The queen, embracing the king: her arm round his back, her hand on his arm.', () => W(18)),
  columns: st(`${K.cols} columns in ${K.rows} rows: the central ${K.nave} about ${K.tall} m tall, the rest about ${K.short} m.`, () => [['tall', `about ${K.tall} m`], ['short', `about ${K.short} m`]]),
  roofs: st('The roofs: the central one raised over the tall columns, the side ones lower.', () => [['difference', `about ${K.tall - K.short} m`]]),
  clerestory: st('The clerestory: stone grilles in the band of wall between the high roof and the low, letting light into the hall.', () => [['hall', `about ${K.w} × ${K.d} m`]]),
  light: st('Sunlight through the clerestory, falling in shafts into the dim forest of columns.', s => [['sun', `${Math.round(M.sunEl(M.U(s, 'karnak')))}° up`]]),
  aten: st('The Aten, the sun disc, its rays ending in hands, some holding the ankh (life) to the king and queen.', () => [['rays', `${M.AMARNA.rays} drawn`]]),
  family: st('Akhenaten and Nefertiti, seated face to face: long heads, soft bellies, curving outlines.', () => W(22)),
  daughters: st('Three daughters: one kissed, two playing on their mother’s lap.', () => [['size', `${M.AMARNA.h} × ${M.AMARNA.w} cm`]]),
  papyrus: st('The papyrus, read left to right: Anubis leads Hunefer in, the weighing, Thoth, Horus, Osiris.', () => W(24)),
  scale: st('The balance, tended by Anubis: the heart must weigh no more than the feather.', s => [['beam', `${(M.beam(M.U(s, 'hunefer')) * 180 / Math.PI).toFixed(1)}°`]]),
  heart: st('Hunefer’s heart: the record of his deeds, weighed.', () => [['verdict', 'justified']]),
  feather: st('The feather of Maat: truth, justice and order.', () => [['goddess', 'Maat']]),
  lamassu: st(`The lamassu: a winged, human-headed bull in alabaster, about ${M.LAMASSU.m} m, still joined to the gate.`, s => [['view', M.lamView(M.U(s, 'lamassu'))]]),
  fifth: st(`The fifth leg: from the front two legs stand still; from the side four stride. ${M.LAMASSU.legs} in all.`, () => [['legs', `${M.LAMASSU.legs}`]]),
  ag_civic: st('The buildings of the democracy: the Royal Stoa, the Bouleuterion (council house) and the Tholos.', s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_stoas: st('The stoas: covered colonnades for business, courts and philosophy. The Stoa of Attalos is about 115 m long.', s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_heph: st('The Temple of Hephaistos, a Doric temple on the hill over the agora, still standing.', () => [['period', 'Classical']]),
  ag_odeion: st('The Odeion of Agrippa, a Roman concert hall built in the open middle of the agora.', () => [['period', 'Roman']]),
  way: st('The Panathenaic Way: the route of the procession from the city gate, across the agora, up to the Acropolis.', () => [['span', `${-M.AGORA_SPAN[0]} BCE–${M.AGORA_SPAN[1]} CE`]]),
  kore: st(`The Peplos Kore, about ${M.KORE.m} m: frontal, feet together, the Archaic smile; her left forearm, lost, held an offering.`, () => [['found', `${M.KORE.found}, Acropolis`], ['height', `about ${M.KORE.m} m`]]),
  paint: st('Her paint, as the traces show it: bands of animals and patterns, perhaps a goddess’s dress, not a peplos.', s => [['shown', `${Math.round(100 * M.paintU(M.U(s, 'kore')))}%`]]),
  couch: st(`A banquet couch in terra cotta, ${M.SPOUSES.h} × ${M.SPOUSES.l} m, made in two halves; it held cremated remains.`, () => [['found', `Cerveteri, ${M.SPOUSES.found}`]]),
  wife: st('The wife, reclining beside her husband at the banquet, as an equal: an Etruscan custom Greek writers found shocking.', () => W(29)),
  husband: st('The husband, his arm round her shoulder, his hand once holding something they shared.', () => W(29)),
  room: st(`A chamber cut in the tufa at Tarquinia, its ceiling painted as a roof; found ${M.TRICLINIUM.found}.`, () => [['found', `${M.TRICLINIUM.found}`]]),
  banquet: st(`The banquet on the back wall: couples reclining on ${M.TRICLINIUM.couches} couches, served by attendants.`, () => W(32)),
  dancers: st('Dancers and musicians on the side walls, with the lyre and the double pipes, among trees and birds.', () => [['technique', 'fresco']]),
  krater: st(`A calyx krater, ${M.KRATER.cm} cm, in red-figure: black gloss round figures left in the clay’s colour.`, () => W(33)),
  grounds: st('Several ground lines at different heights: figures placed up and down a landscape.', () => [['ground lines', `${M.KRATER.grounds} drawn`]]),
  kfigures: st('Apollo and Artemis shooting the children of Niobe, on one side; Herakles and Athena among heroes on the other.', () => [['painter', 'the Niobid Painter']]),
  frame: st('The naiskos: pilasters and a pediment, a little temple front round the scene; the inscription names Hegeso, daughter of Proxenos.', () => [['height', `about ${M.HEGESO.m} m`]]),
  hegeso: st('Hegeso, seated, looking at the jewel she has taken from the box.', () => W(36)),
  maid: st('Her maid, standing, holding out the jewel box.', () => [['found', `Kerameikos, ${M.HEGESO.found}`]]),
  necklace: st('The necklace: painted, not carved, and lost with the paint.', s => [['shown', `${Math.round(100 * M.necklace(M.U(s, 'hegeso')))}%`]]),
  altar: st('The altar: a platform with an Ionic colonnade round its top, the great stairs cut into its west front.', () => [['excavated', M.PERG.dug]]),
  frieze: st(`The Gigantomachy: gods against giants, about ${M.PERG.frieze} m long and ${M.PERG.fh} m high, in very high relief.`, () => [['length', `about ${M.PERG.frieze} m`], ['height', `${M.PERG.fh} m`]]),
  giants: st('Giants crawling from the frieze onto the stairs: the battle enters the viewer’s space.', () => [['style', 'Hellenistic']]),
  tiles: st(`Tesserae: ${M.MOSAIC.tesserae} small cut stones, laid in mortar to copy a painting.`, s => [['set', `${Math.round(100 * M.tileU(M.U(s, 'mosaic')))}%`]]),
  alexander: st('Alexander, bareheaded on his horse, charging from the left.', () => W(40)),
  darius: st('Darius III, turning back in his chariot, his arm reaching out, as his driver flees.', () => [['battle', 'Issus, 333 BCE (probably)']]),
  spears: st('Spears against the sky, a horse foreshortened from behind: a painter’s illusion of space, in stone.', () => [['after', 'a Greek painting, c. 315 BCE']]),
  boxer: st(`The Seated boxer: bronze, ${M.BOXER.m} m, cast in pieces by lost wax; cuts and bruises inlaid in copper.`, s => [['found', `Rome, ${M.BOXER.found}`], ['head turned', `${Math.round(100 * M.boxerHead(M.U(s, 'boxer')) / 0.55)}%`]]),
  gloves: st('The caestus: leather thongs wrapped round the hands and forearms.', () => W(41)),
  rotunda: st(`The rotunda: concrete, ${P.d} m across and ${P.d} m high, its dome coffered (${P.rings} rings of ${P.coffers}) and opened in an oculus.`, () => [['diameter', `${P.d} m`], ['oculus', `about ${P.oculus} m`]]),
  portico: st(`The portico: ${P.cols} granite columns, ${P.front} across the front, and a pediment, like a Greek temple’s front.`, () => [['columns', `${P.cols}`]]),
  sphere: st(`The sphere that fits: ${P.d} m across, touching the floor and the inside of the dome.`, () => [['diameter = height', `${P.d} m`]]),
  sun: st('The sun through the oculus: a disc of light moving across the interior over the day.', s => [['from vertical', `${Math.round(Math.abs(M.sunTilt(M.U(s, 'pantheon'))) * 180 / Math.PI)}°`]]),
  chest: st(`The sarcophagus: marble, ${M.LUDO.m} m high, found ${M.LUDO.found}.`, () => W(47)),
  romans: st('Roman soldiers in the upper part: armoured, ordered, winning.', () => [['position', 'above']]),
  barbarians: st('Barbarians (Goths) below: bearded, falling, trampled.', () => [['position', 'below']]),
  general: st('The general, centre top, bareheaded, his arm flung out: calm amid the battle. Perhaps Hostilian, a son of Decius.', s => [['crowding', `${Math.round(100 * M.crowd(M.U(s, 'ludovisi')))}%`]]),
  kouros: st(`The Anavysos Kouros: marble, about ${M.KOUROS.m} m, left foot forward, arms at the sides, free of the block.`, () => W(27)),
  block: st('The block: Egyptian statues keep a back slab and stone between legs and arms. The kouros has none.', s => [['block', `${Math.round(100 * M.blockU(M.U(s, 'kouros')))}%`]]),
  dory: st(`The Doryphoros: the Roman marble copy, ${M.DORY.m} m, after Polykleitos’ bronze.`, s => [['contrapposto', `${Math.round(100 * M.contra(M.U(s, 'doryphoros')))}%`]]),
  hips: st('The hip line: tilted, the weight on the right leg, the left bent and relaxed.', s => [['tilt', `${(M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  shoulders: st('The shoulder line: tilted the other way. The body curves in an S: contrapposto.', s => [['tilt', `${(-M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  canon: st(`The Canon: the parts in proportion to one another; here the head about 1/${M.DORY.heads} of the height.`, () => [['head-heights', `${M.DORY.heads}`]]),
  augustus: st(`Augustus of Prima Porta: marble, ${M.AUG.m} m, raised arm, breastplate, Cupid on a dolphin.`, () => [['found', `Prima Porta, ${M.AUG.found}`]]),
  ghost: st('The Doryphoros under him: the same stance and proportions, borrowed.', s => [['shown', `${Math.round(100 * M.ghostU(M.U(s, 'augustus')))}%`]]),
  storeys: st(`Four storeys, ${C.arches} arches round each: Tuscan, Ionic and Corinthian half-columns, then Corinthian pilasters on the attic.`, () => [['size', `about ${C.a} × ${C.b} m`], ['height', `about ${C.h} m`]]),
  vaults: st(`Concrete barrel vaults on radial walls, carrying about ${C.seats} spectators and the passages to their seats.`, () => [['seats', `about ${C.seats}`]]),
  cliff: st('The cliff of Deir el-Bahri: the temple’s innermost sanctuary is cut into it.', () => [['site', 'Deir el-Bahri']]),
  terraces: st(`${M.HAT.terraces} terraces, each fronted by a colonnade of square pillars.`, () => W(21)),
  ramps: st('The ramps, on one axis, carrying the procession up from the valley toward the sanctuary in the rock.', s => [['climbed', `${Math.round(100 * M.walk(M.U(s, 'hatshepsut')))}%`]]),
  shrines: st('Four gilded wooden shrines, nested, filling the burial chamber.', () => [['found', `${M.TUT.found}`]]),
  sarcophagus: st('The stone sarcophagus, quartzite, inside the shrines.', () => [['material', 'quartzite']]),
  coffins: st('The outer and middle coffins, of gilded wood, in the form of the king.', () => [['coffins', '3 in all']]),
  gold: st(`The innermost coffin: solid gold, ${M.TUT.kg} kg, the king as Osiris, holding the crook and flail.`, () => [['weight', `${M.TUT.kg} kg`], ['medium', work(23).medium]]),
  hall: st(`The hall: ${A.hall} columns, six by six, and porticoes on three sides, ${A.total} in all, about ${A.m} m high.`, () => [['columns', `${A.total}`]]),
  stairs: st('The stairway: its face carved with tribute-bearers and guards.', () => W(30)),
  delegations: st(`${A.delegations} delegations, each in its own dress, bringing the gifts of its land to the king.`, () => [['delegations', `${A.delegations}`]]),
  parthenon: st(`The Parthenon: Doric, ${PA.ends} × ${PA.sides} columns, ${PA.l} × ${PA.w} m, built ${-PA.built[0]}–${-PA.built[1]} BCE.`, () => [['architects', 'Iktinos and Kallikrates']]),
  others: st('The Propylaia (the gateway), the Temple of Athena Nike, and the Erechtheion with its porch of six caryatids.', () => [['caryatids', '6']]),
  route: st('The Panathenaic procession: up through the Propylaia and along the Parthenon to the altar of Athena.', s => [['walked', `${Math.round(100 * M.procession(M.U(s, 'acropolis')))}%`]]),
  house: st(`The House of the Vettii: rebuilt after ${M.VETTII.rebuilt[0]} CE, buried in ${M.VETTII.rebuilt[1]}.`, () => [['owners', 'the Vettii brothers, freedmen']]),
  peristyle: st('The peristyle: a garden ringed by columns, its rooms painted in the Fourth Style.', () => [['style', 'Fourth Style']]),
  impluvium: st('The impluvium: a basin in the atrium floor, catching rain through the compluvium above.', () => [['room', 'atrium']]),
  axis: st('The axis: from the entry, through the atrium, into the garden. Visitors saw straight in.', s => [['walked', `${Math.round(100 * M.visit(M.U(s, 'vettii')))}%`]]),
  veristic: st(`The patrician: marble, about ${M.PATR.cm} cm, every line of age kept.`, () => W(42)),
  wrinkles: st('The wrinkles: furrows on the brow, sunken cheeks, folds by the mouth: gravitas and experience.', () => [['style', 'verism']]),
  ideal: st('An idealized head, Greek and Classical: smooth, ageless, the same for everyone.', () => [['style', 'idealism']]),
  column: st(`The Column of Trajan: ${T.feet} Roman feet (about ${T.m} m) on a pedestal that held his ashes.`, () => [['height', `about ${T.m} m`]]),
  helix: st(`The frieze: about ${T.frieze} m long, ${T.turns} turns, ${T.figures.toLocaleString('en-US')} figures: the Dacian Wars.`, s => [['wound', `${Math.round(100 * M.frieze(M.U(s, 'trajan')))}%`]]),
  libraries: st('The two libraries, Greek and Latin, either side of the column: from their upper floors readers could follow the frieze.', () => [['libraries', '2']]),
  basilica: st('The Basilica Ulpia: a hall with a nave, aisles and an apse at each end, for law courts and business.', () => W(45)),
  stele: st(`The stele: basalt, ${M.CODE.m} m high. Carried to Susa as plunder; found there in ${M.CODE.found}.`, () => W(19)),
  relief: st('Shamash, enthroned, hands Hammurabi a rod and ring: the king’s law comes from the god.', () => [['god', 'Shamash (sun, justice)']]),
  laws: st(`About ${M.CODE.laws} laws in cuneiform, each “if… then…”.`, s => [['written', `${Math.round(100 * M.write(M.U(s, 'hammurabi')))}%`]]),
  etemple: st(`The Etruscan temple as Vitruvius describes it: a high podium, a deep porch, ${M.VEII.cellas} cellas, a wide low roof.`, () => [['cellas', `${M.VEII.cellas}`]]),
  front: st('Stairs at the front only: the temple faces one way, unlike a Greek temple.', () => [['approach', 'from the front']]),
  apollo: st(`Apollo of Veii: terra cotta, about ${M.VEII.m} m, striding along the roof ridge; attributed to Vulca.`, () => [['found', `${M.VEII.found}`]]),
  prow: st('The ship’s prow, in grey marble from Rhodes.', () => [['marble', 'grey, from Rhodes']]),
  nike: st(`Nike: the figure about ${M.NIKE.m} m, landing, wings back, drapery wet in the wind.`, () => [['found', `Samothrace, ${M.NIKE.found}`], ['hand found', `${M.NIKE.hand}`]]),
  wind: st('The wind from in front, pressing the drapery against her body and pulling it out behind.', () => [['style', 'Hellenistic']]),
};
