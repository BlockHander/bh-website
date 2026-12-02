// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = 'Translation written for Atlas.';
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Vergil, <i>Aeneid</i> ${b}.${a}–${z} (The Latin Library). ${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'The Aeneid: Books 1 and 2', sub: 'the epic begins: arms, a storm, a queen and a horse',
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: 'The voyage, Troy to Latium',
  },
  {
    kicker: '4.4', title: 'The proem: “arms and the man”', sub: 'Aeneid 1.1–11: subject, invocation, question',
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la('arma virumque')}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), 'I sing of arms and the man who first, an exile by fate, came from the shores of Troy to Italy and the Lavinian shores, much tossed on lands and on the deep by the force of the gods, because of savage Juno’s mindful anger, and having suffered much in war too, until he could found a city and bring his gods to Latium; from whom came the Latin race, the Alban fathers and the walls of lofty Rome. Muse, recall to me the causes: by what offence to her divinity, or grieving at what, did the queen of the gods drive a man outstanding in piety to pass through so many misfortunes, to face so many labors? Are there such great angers in heavenly minds?')}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la('qui primus …')}, runs on for seven lines and ends on ${la('altae moenia Romae')}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la('Musa, mihi causas memora')}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la('Tantaene animis caelestibus irae?')} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la('fato profugus')}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la('insignem pietate virum')}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la('Musa')} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: 'The proem, 1.1–11',
  },
  {
    kicker: '4.4', title: 'Dactylic hexameter', sub: 'long and short syllables, six feet to a line',
    body: `
      <p class="lede">Latin verse is built from the <b>length</b> of syllables, not their stress. Every line of the <i>Aeneid</i> is a <b>dactylic hexameter</b>: six feet, each a <b>dactyl</b> (long, short, short: ¯ ˘ ˘) or a <b>spondee</b> (long, long: ¯ ¯).</p>
      <p>In the figure each syllable is a block, a long one twice as wide as a short (red long, paper short). So a dactyl and a spondee are the same width, and the line has an even beat of six. The rules of the line:</p>
      <ul>
        <li>Feet 1–4: dactyl or spondee, the poet’s choice.</li>
        <li>Foot 5: almost always a dactyl (¯ ˘ ˘).</li>
        <li>Foot 6: two syllables, the first long; the last may be long or short (it counts as long). So every line ends ¯ ˘ ˘ | ¯ ×, the “shave and a haircut” cadence.</li>
      </ul>
      <p>A syllable is <b>long</b> if:</p>
      <ul>
        <li><b>by nature</b>: its vowel is long (the ${la('ā')} of ${la('canō')}), which you learn with the word or its ending;</li>
        <li>it holds a <b>diphthong</b>: ae, oe, au (${la('Troiae')}, ${la('saevae')});</li>
        <li><b>by position</b>: its vowel is followed by two consonants, in the same word or across a word break (${la('Arma')}: the a before r-m). x and z count as two; h counts as none; qu counts as one.</li>
      </ul>
      <p>A vowel before another vowel in the same word is short (the ${la('i')} of ${la('Lavinia')}). A mute and a liquid (p, b, t, d, c, g + l or r) together may leave the syllable short or make it long (${la('patres')}).</p>
      <p>Line 1, scanned (top row):</p>
      ${scanned('1.1')}
      <p>That is ${M.feetOf('1.1').slice(0, 5).join(', ')}, then the final foot: ${M.nDactyls('1.1')} dactyls and the rest spondees. Count to check: a line has 12 syllables plus one for every dactyl, so line 1, with ${M.nDactyls('1.1')} dactyls, has ${12 + M.nDactyls('1.1')} syllables.</p>
      <p><i>On the exam:</i> you will be asked for the pattern of the first four feet of a line (as ${la(p4.slice(0, 4).split('').join(''))} for line 1: D for dactyl, S for spondee) or to scan a line in Free-Response Question 1. Start from the end: the last five syllables are ¯ ˘ ˘ ¯ ×, which leaves only the first four feet to work out.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'hexameter', look: {}, scene: 'meter',
    fig: 'Line 1.1 as long and short blocks',
  },
  {
    kicker: '4.4', title: 'Elision and the caesura', sub: 'what the line swallows, and where it breathes',
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), 'much tossed both on lands and on the deep')}
      ${scanned('1.3')}
      <p>${la('multum ille et')} is read ${la('mult’ ill’ et')}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), 'So great a burden it was to found the Roman race!')}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la('tantae molis')}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: 'Elision and caesura in 1.3 and 1.33',
  },
  {
    kicker: '4.4', title: 'Word order: reading a line of Vergil', sub: 'endings, not positions, join the words',
    body: `
      <p class="lede">In Latin poetry, an adjective may stand far from its noun. The endings say what goes with what: an adjective agrees with its noun in gender, number and case.</p>
      <p>Line 4 has two noun–adjective pairs, and they cross:</p>
      ${poem([{ n: 4, text: M.T['1.4'] }], VG(1, 4, 4).replace('4–4', '4'), M.ORDER_EN)}
      <ul>
        <li>${la('saevae … Iunonis')} (red, A): both genitive singular feminine, “of savage Juno.”</li>
        <li>${la('memorem … iram')} (blue, B): both accusative singular feminine, “the mindful anger,” the object of ${la('ob')}.</li>
      </ul>
      <p>The order is A B A B: <b>interlocking word order</b>, or <b>synchysis</b>. The arches in the figure join each pair. The effect: Juno and her anger are woven into one another, as if she <i>is</i> her anger.</p>
      <p>Its mirror is <b>chiasmus</b>, A B B A, which sets two pairs against each other. And Vergil often frames a line with a pair, adjective first and noun last, so the line holds the picture between them: ${la('Tantae molis erat Romanam condere gentem')} delays ${la('gentem')} until the end, where ${la('Romanam … gentem')} lands with full weight.</p>
      <p><b>How to read a line:</b> find the verb; find its subject (nominative) and object (accusative); then match every adjective to a noun by its ending, ignoring where it stands. In ${la('vi superum saevae memorem Iunonis ob iram')}: ${la('superum')} is genitive plural (an old form of ${la('superorum')}), “of the gods,” going with ${la('vi')}.</p>
      <p><i>On the exam:</i> “In line 4, ${la('saevae')} modifies …” or “the word order in line 4 emphasizes …”. Check case, number and gender, not position; a nearby noun in the wrong case is the usual trap.</p>`,
    cam: { target: [ST.order, 1.4, 0], az: 0, el: 34, dist: 25 }, lit: 'pairA', look: {}, scene: 'order',
    fig: 'Line 1.4: two pairs, interlocked',
  },
  {
    kicker: '4.4', title: 'Juno’s anger and Carthage', sub: 'Aeneid 1.12–33: the causes the Muse is asked for',
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), 'There was an ancient city (Tyrian settlers held it), Carthage, facing Italy and the mouths of the Tiber far off, rich in wealth and most fierce in the pursuits of war, which Juno is said to have cherished alone above all lands, with Samos held second; here were her arms, here her chariot; even then the goddess intends and fosters this, that it be the ruler of nations, if the Fates somehow allow. But she had heard that offspring was being drawn from Trojan blood that would some day overturn the Tyrian citadels; that from it a people ruling widely and proud in war would come for the destruction of Libya: so the Fates were spinning it.')}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la('Italiam contra')}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la('iudicium Paridis spretaeque iniuria formae')}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la('iactatos aequore toto')}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la('Tantae molis erat Romanam condere gentem')}.</p>
      <p>Notice the structure: the proem asked a question (${la('Tantaene animis caelestibus irae?')}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: 'Carthage, facing Italy',
  },
  {
    kicker: '4.5', title: 'The storm', sub: 'Aeneid 1.88–107: Aeneas wishes he had died at Troy',
    body: `
      <p class="lede">Juno bribes Aeolus, king of the winds, to wreck the fleet. Vergil makes the storm happen in the sound and order of the words.</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), 'Suddenly clouds snatch the sky and the daylight from the Trojans’ eyes; black night lies on the sea. The poles thundered, and the upper air flashes with frequent fires, and everything threatens the men with present death. At once Aeneas’s limbs are loosened with chill: he groans, and stretching his two palms to the stars he speaks such words: “O three and four times blessed, those whose lot it was to die before their fathers’ eyes under the high walls of Troy! O Diomedes, son of Tydeus, bravest of the Danaans’ race! Could I not have fallen on the plains of Ilium and poured out this life by your right hand, where fierce Hector lies by the weapon of Achilles, where huge Sarpedon lies, where the Simois seizes and rolls under its waves so many shields and helmets of men, and brave bodies?”')}
      <p>Our first sight of the hero is not heroic. ${la('solvuntur frigore membra')}: his limbs go slack with cold fear. His first words wish he had died at Troy, ${la('O terque quaterque beati')}, “O three and four times blessed” (an echo of Odysseus in a storm in Homer’s <i>Odyssey</i>, Book 5). The man of ${la('pietas')} is also a man in despair; Vergil lets us see both.</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), 'As he flings out such words, a gale howling from the north strikes the sail head-on and lifts the waves to the stars. The oars are broken; then the prow swings round and gives its side to the waves; there follows, in a heap, a sheer mountain of water. Some hang on the crest of a wave; for others the gaping sea opens up the ground between the waves; the surge rages with sand.')}
      <p>In the figure the winds (blue) strike from four quarters, the ship rolls, and the wave (red) rises. Line 105 ends on a single-syllable word, ${la('mons')}, which is rare in hexameter: the line crashes down on it. Scanned:</p>
      ${scanned('1.105')}
      <p>Look for the devices the CED names: <b>alliteration</b> (the p of ${la('procella')}, ${la('prora')}, ${la('praeruptus')}), <b>hyperbole</b> (${la('fluctus ad sidera tollit')}: “lifts the waves to the stars”), and vivid present tenses (${la('franguntur, avertit, dat, insequitur')}) that put the reader on deck.</p>`,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: 'The storm, 1.102–105',
  },
  {
    kicker: '4.5', title: 'Queen Dido: the Diana simile', sub: 'Aeneid 1.496–508',
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), 'the queen, Dido, most beautiful in form, walked to the temple with a great crowd of young men pressing round her. As on the banks of the Eurotas or along the ridges of Cynthus Diana leads her dances, and following her a thousand mountain nymphs gather on this side and that; she carries a quiver on her shoulder and, as she walks, towers over all the goddesses: joys pass through Latona’s silent heart: such was Dido, such she carried herself happily through their midst, pressing on the work and her future kingdom. Then at the doors of the goddess, under the temple’s vaulted roof, hedged by arms and leaning on her high throne, she sat down. She was giving laws and rules to the men, and was dividing the labor of the works in fair parts or drawing it by lot.')}
      <p>The simile is framed by ${la('qualis … talis')}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la('talis erat Dido')} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la('iura dabat legesque viris')}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: 'qualis Diana … talis Dido',
  },
  {
    kicker: '4.6', title: 'Laocoön: “I fear the Greeks”', sub: 'Aeneid 2.40–56',
    body: `
      <p class="lede">Book 2 is Aeneas’s own story of Troy’s last night, told to Dido. The Greeks have sailed away, leaving a huge wooden horse. Laocoön, a priest, runs down from the citadel to stop his people from bringing it in.</p>
      ${poem(M.LAOC, VG(2, 40, 56), 'First of all there, with a great crowd attending, Laocoön runs down burning from the top of the citadel, and from far off: “O wretched citizens, what such great madness is this? Do you believe the enemy has sailed away? Or do you think any gifts of the Danaans lack tricks? Is Ulysses known so? Either Achaeans are shut up hidden in this wood, or this machine has been built against our walls, to look into our homes and come down on the city from above, or some deception lurks; do not trust the horse, Trojans. Whatever it is, I fear the Danaans even bearing gifts.” So he spoke, and with mighty strength he hurled a huge spear into its side and into the beast’s belly, curved with joints. It stood quivering, and with the womb struck, the hollow caverns resounded and gave a groan. And if the fates of the gods, if our mind had not been perverse, he had driven us to defile the Argive hiding places with iron, and Troy would now be standing, and you, high citadel of Priam, would remain.')}
      <p>Laocoön’s speech is a run of urgent questions and a <b>tricolon</b> of possibilities, ${la('aut … aut … aut')} (lines 45–48), ending in the line everyone remembers: ${la('timeo Danaos et dona ferentis')}, “I fear the Greeks even bearing gifts.” (${la('ferentis')} is an accusative plural participle, = ${la('ferentes')}; ${la('et')} here means “even.”)</p>
      <p>His spear (red, in the figure) strikes the horse’s side, the horse quivers, and the hollow belly booms: ${la('insonuere cavae gemitumque dedere cavernae')}. The repeated hard c and the rumbling ${la('-ere … -ere')} make the sound of the hollow wood; inside, unseen (blue), the Greeks wait. The truth is <i>heard</i> and ignored.</p>
      <p>Lines 54–56 are a <b>contrary-to-fact condition</b>: ${la('si … fuisset, impulerat … staret … maneres')}, “if our mind had not been perverse, he would have driven us …; Troy would now be standing.” And the last line turns to address the citadel itself, ${la('Priamique arx alta maneres')}: <b>apostrophe</b>, the grief of the man telling the story years later.</p>`,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: 'Laocoön’s spear in the horse',
  },
  {
    kicker: '4.6', title: 'The serpents, and the horse inside the walls', sub: 'Aeneid 2.201–249',
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), 'Laocoön, chosen by lot as priest for Neptune, was sacrificing a huge bull at the solemn altars. But look, from Tenedos through the calm deep (I shudder as I tell it) twin snakes in immense coils lean on the sea and side by side make for the shore; their breasts raised among the waves and their blood-red crests rise above the water; the rest skims the sea behind and curves their huge backs in a coil. A sound arises as the sea foams; and now they were holding the fields, their burning eyes suffused with blood and fire, licking their hissing mouths with quivering tongues. We scatter, bloodless at the sight.')}
      <p>Vergil makes you hear them: ${la('sibila lambebant linguis vibrantibus ora')}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), 'We cut through the walls and lay open the city’s defenses. All gird themselves for the work, and under its feet they set the gliding of wheels, and stretch hempen ropes on its neck; the fatal machine climbs the walls, pregnant with arms. Around it boys and unmarried girls sing sacred songs and rejoice to touch the rope with their hand; it moves up and glides threatening into the middle of the city. O fatherland, O Ilium, home of the gods, and walls of the Dardanians famous in war! Four times at the very threshold of the gate it stopped, and four times the arms gave a sound in its womb; we press on nonetheless, heedless and blind with madness, and set the ill-omened monster on the sacred citadel.')}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la('quater ipso in limine portae substitit atque utero sonitum quater arma dedere')}. Four warnings, and ${la('instamus tamen immemores caecique furore')}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la('o patria')}, or the meaning of ${la('fatalis machina')}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la('immemores caecique furore')} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: 'Four halts at the gate',
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: 'Aeneas’s route from Troy to Latium, in the order of events: Books 2 and 3 are his story to Dido, told at Carthage in Book 1.', facts: () => [['stops', n0(M.STOPS.length)], ['Book 1', 'the storm, to Carthage']] },
  stops: { text: 'Where the Trojans land: Thrace, Delos, Crete, the Strophades, Actium, Buthrotum and Sicily (Book 3), Carthage (Book 1), Cumae (Book 6), the Tiber (Book 7).', facts: () => [['red', 'Carthage'], ['blue', 'Troy']] },
  fleet: { text: 'Aeneas’s ship. He set out with twenty ships (1.381); after the storm he gathers seven at the Libyan shore (1.170).', facts: () => [['ships', '20 at the start, 7 together after the storm']] },
  proem: { text: 'Aeneid 1.1-11: one bar per line, as long as the line. The subject in lines 1-7, the invocation in line 8, the question in line 11.', facts: () => [['lines', '11'], ['first words', 'arma virumque cano']] },
  poet: { text: 'The poet speaks in the first person: “cano,” I sing. The Aeneid’s narrator rarely says “I”; when he does, it matters.', facts: () => [['verb', 'cano, first person singular present']] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', '8: Musa, mihi causas memora']] },
  hexameter: { text: 'Each block is a syllable; long blocks are twice as wide as short ones, so a dactyl (¯ ˘ ˘) and a spondee (¯ ¯) take the same space.', facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: 'Elided syllables: a final vowel or vowel + m swallowed by the next word’s first vowel. They are not counted.', facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: 'The caesura: a word end inside a foot, here in the third. Strong after a long syllable, weak after a short.', facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `foot ${M.SCAN[r.k].caesura.foot}, ${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: 'The reader’s beat: one marker per syllable, read in time, a long taking twice a short.', facts: () => [] },
  line14: { text: 'Aeneid 1.4 as word tiles in Vergil’s order. Endings, not positions, say which words agree.', facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: 'saevae … Iunonis: genitive singular feminine. “Of savage Juno.”', facts: () => [['order', 'A B A B (synchysis)']] },
  pairB: { text: 'memorem … iram: accusative singular feminine, the object of ob. “The mindful anger.”', facts: () => [['order', 'A B A B (synchysis)']] },
  sea: { text: '“Eripiunt subito nubes caelumque diemque”: the clouds snatch sky and daylight (1.88).', facts: () => [] },
  ship: { text: 'The ship: its oars break, its prow swings round, and it gives its side to the waves (1.104-105).', facts: () => [['verbs', 'franguntur, avertit, dat']] },
  wave: { text: 'praeruptus aquae mons: a sheer mountain of water. Line 105 ends on the monosyllable mons.', facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: 'The winds Aeolus lets loose: Eurus (east), Notus (south) and Africus (southwest) rush out together (1.85-86); Aquilo (north) strikes the sail (1.102).', facts: () => [] },
  diana: { text: 'Diana: virgin goddess of the hunt, with her quiver (pharetram … fert umero).', facts: () => [['frame', 'qualis']] },
  nymphs: { text: '“mille secutae … oreades”: a thousand mountain nymphs throng behind her.', facts: () => [] },
  dido: { text: 'Dido, queen of Carthage, walking to Juno’s temple among her people.', facts: () => [['frame', 'talis erat Dido']] },
  tyrians: { text: '“magna iuvenum stipante caterva”: the crowd of young men around Dido, as the nymphs around Diana.', facts: () => [] },
  simile: { text: 'The simile’s frame: qualis (as) … talis (so). Everything between is Diana; after it, Dido.', facts: () => [['lines', '498-504']] },
  horse: { text: 'The wooden horse, hollow, with Greeks hidden inside (blue, seen through its side).', facts: () => [['2.45', 'aut hoc inclusi ligno occultantur Achivi']] },
  arx: { text: 'The citadel of Troy, from which Laocoon runs down.', facts: () => [] },
  laocoon: { text: 'Laocoon, priest of Neptune: the one Trojan who argues against the horse.', facts: () => [['2.49', 'timeo Danaos et dona ferentis']] },
  spear: { text: 'Laocoon’s spear strikes the horse’s side; the hollow belly resounds (2.50-53).', facts: () => [['2.52', 'stetit illa tremens']] },
  walls: { text: 'The walls of Troy, which the Trojans cut through themselves to bring the horse in (2.234).', facts: () => [] },
  horse2: { text: '“scandit fatalis machina muros feta armis”: the fatal machine climbs the walls, pregnant with arms (2.237-238).', facts: () => [] },
  halts: { text: 'Four times at the threshold the horse stopped, and four times the arms inside rang out (2.242-243). The Trojans press on.', facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: '“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent” (2.238-239).', facts: () => [] },
};
