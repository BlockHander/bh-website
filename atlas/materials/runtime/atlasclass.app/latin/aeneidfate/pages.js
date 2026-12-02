// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = 'Translation written for Atlas.';
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Vergil, <i>Aeneid</i> ${b}.${a}${z > a ? `–${z}` : ''} (The Latin Library). ${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The Aeneid: Books 4 to 12', sub: 'Dido, the underworld, Italy and the last duel',
    body: `
      <p class="lede">The second half of the required Aeneid follows Aeneas from Carthage, where he leaves Dido, to the underworld, where he sees Rome’s future, and to Latium, where he must fight for it.</p>
      <p>The red line on the map is the road of Books 4 to 7: from Carthage (Book 4) back to Sicily (Book 5), to Cumae near Naples, where the Sibyl leads him into the underworld (Book 6), and up the coast to the mouth of the Tiber (Book 7). There the Latin king Latinus offers him his daughter Lavinia, and Turnus, king of the Rutulians at Ardea, who had hoped to marry her, goes to war. Books 7–12 are that war: the <i>Iliad</i> half of the poem.</p>
      <p>The required readings (CED Unit 5) are seven: Dido in love and the rumor that spreads it (4.74–89, 165–197); the quarrel (4.305–361); Dido’s shade and the parade of future Romans (6.450–476, 788–800, 847–853); Latinus, Turnus and Camilla (7.45–58, 783–792, 803–817); Camilla’s childhood (11.532–594); Juno’s reconciliation (12.791–828, in part); and the final duel (12.919–952).</p>
      <p>Two threads run through them. One is <b>${la('pietas')}</b> against <b>${la('furor')}</b>: duty to the gods and the mission against passion, Dido’s and finally Aeneas’s own. The other is the cost of Rome: every reading weighs what the mission takes from people (a queen, a girl warrior, a defeated king) against what it builds.</p>`,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: 'Carthage to Latium',
  },
  {
    kicker: '5.1', title: 'Dido in love; the city stops', sub: 'Aeneid 4.74–89',
    body: `
      <p class="lede">Venus has made Dido fall in love with Aeneas. Book 4 shows love as a wound and a fire, and it shows what it does to a queen’s work.</p>
      ${poem(4, 74, 79, 'Now she leads Aeneas with her through the middle of the walls and shows off her Sidonian wealth and the city ready-made; she begins to speak and stops in mid-voice; now, as the day slips away, she seeks the same banquets, and madly asks again to hear the labors of Troy, and hangs again on the lips of the speaker.')}
      <p>Look at the verbs: ${la('incipit effari mediaque in voce resistit')}, she begins to speak and stops halfway; ${la('iterum … iterum')}, again and again, she asks to hear his story. ${la('demens')}, “out of her mind,” is the poet’s judgment.</p>
      ${poem(4, 86, 89, 'The towers that were begun rise no further, the young men do not practice arms or make ready harbors or battlements safe for war: the works hang interrupted, the huge threats of the walls, and the crane leveled with the sky.')}
      <p>The figure shows lines 86–89: the towers stand half-built, the young men drift from their drill, and the crane (red), ${la('aequata machina caelo')}, hangs idle. Notice the <b>anaphora</b> of ${la('non … non')} and the delay of the subject: ${la('pendent opera interrupta')}, the works <i>hang</i>, cut off. The queen who was ${la('instans operi regnisque futuris')} in Book 1 (1.504), pressing on her work, has stopped. Love, in this poem, is a threat to a city.</p>
      <p><i>On the exam:</i> “Lines 86–89 primarily show …” (the effect of Dido’s love on Carthage) and “${la('demens')} (line 78) suggests …” (that she is out of her right mind).</p>`,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: 'The towers left unfinished',
  },
  {
    kicker: '5.1', title: 'Fama: the monster Rumor', sub: 'Aeneid 4.165–197',
    body: `
      <p class="lede">In a storm, Dido and Aeneas shelter in the same cave, and the earth and Juno give the signal of a wedding. Dido calls it marriage; Rumor spreads it.</p>
      ${poem(4, 169, 172, 'That day was the first cause of death and the first of evils; for Dido is not moved by appearance or reputation, nor does she now plan a secret love: she calls it marriage; with this name she covered her fault.')}
      ${poem(4, 173, 177, 'At once Rumor goes through the great cities of Libya, Rumor, an evil than which no other is swifter: she thrives on movement and gains strength by going, small at first through fear, soon she lifts herself into the air, and walks on the ground and hides her head among the clouds.')}
      <p>Vergil makes rumor a <b>personification</b>, then a monster (red in the figure). She grows as she moves (${la('viresque adquirit eundo')}), starting ${la('parva')} and ending with her head in the clouds. Her body is covered with eyes, tongues, mouths and ears, as many as her feathers:</p>
      ${poem(4, 181, 183, 'a monster horrible, huge, who has as many watchful eyes beneath as there are feathers on her body (wondrous to say), as many tongues, as many mouths sound, as many ears she pricks up.')}
      <p>Line 181 scans with four spondees, heavy as the monster it names (and two elisions, ${la('monstr(um) horrend(um) ingens')}):</p>
      ${scanned('4.181')}
      <p>She is ${la('tam ficti pravique tenax quam nuntia veri')}, “as clinging to the false and wicked as she is a messenger of truth” (188), and she sings ${la('facta atque infecta')}, things done and not done (190): that the two lovers spend the winter in luxury, ${la('regnorum immemores')}, forgetful of their kingdoms. She flies to Iarbas, the African king Dido refused, and his prayer brings Jupiter into the story.</p>`,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: 'Fama, eyes and tongues',
  },
  {
    kicker: '5.2', title: 'Dido and Aeneas: two speeches', sub: 'Aeneid 4.305–361',
    body: `
      <p class="lede">Jupiter sends Mercury to order Aeneas to sail. Dido learns of it before he tells her, and confronts him. The two speeches are the poem’s most famous argument.</p>
      ${poem(4, 305, 308, 'Did you hope too, faithless one, that you could hide so great a wrong, and leave my land in silence? Does neither our love hold you, nor the right hand once given, nor Dido, who will die a cruel death?')}
      <p><b>Dido</b> (the left leaf; red lines end in questions) argues in a storm of <b>rhetorical questions</b> and appeals. She calls him ${la('perfide')}; she begs ${la('per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos')} (314–316), with the <b>anaphora</b> of ${la('per')}, “by these tears and your right hand … by our marriage, by the wedding begun.” She ends on a wish for a child: ${la('si quis mihi parvulus aula luderet Aeneas')}, if only a little Aeneas played in her hall.</p>
      ${poem(4, 340, 347, 'If the fates allowed me to lead my life by my own auspices and to settle my cares by my own will, I would be tending first the city of Troy and the dear remains of my people, Priam’s high roofs would stand, and with my own hand I would have set up a Pergamum reborn for the conquered. But now Grynean Apollo has ordered me to seize great Italy, the Lycian oracles have ordered Italy: this is my love, this my homeland.')}
      <p><b>Aeneas</b> (the right leaf; blue lines appeal to fate, the gods, Italy) answers ${la('pauca')}, a few words, ${la('Iovis monitis')}, “by Jove’s warnings,” keeping his eyes still. He never denies her (${la('numquam, regina, negabo promeritam')}), but he denies that this was a marriage (${la('nec coniugis umquam praetendi taedas')}). His case rests on fate: Apollo, his father’s ghost, his son’s inheritance, Mercury himself. ${la('hic amor, haec patria est')}: his love is Italy. The last words are a half-line, ${la('Italiam non sponte sequor')}: “I seek Italy not of my own will.”</p>
      <p>Is he cold or dutiful? The AP essay often asks you to judge. Evidence for duty: the gods’ orders, ${la('curam sub corde premebat')} (332), he pressed his pain down in his heart. Evidence for coldness: his ${la('pro re pauca loquar')} against her flood of feeling. A strong essay uses both.</p>`,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: 'Two speeches side by side',
  },
  {
    kicker: '5.3', title: 'Dido’s shade', sub: 'Aeneid 6.450–476',
    body: `
      <p class="lede">In the underworld, among those who died of love, Aeneas sees Dido, the wound still fresh. Now he speaks with feeling; now she is silent.</p>
      ${poem(6, 450, 455, 'Among them Phoenician Dido, fresh from her wound, was wandering in the great forest; as soon as the Trojan hero stood near her and recognized her dim through the shadows, as one sees, or thinks he has seen, the moon rising through the clouds at the start of the month, he let fall tears and spoke to her with sweet love:')}
      <p>The <b>simile</b> of the new moon, seen or only thought seen through clouds, makes Dido faint and uncertain, a shade. Aeneas (blue) weeps and pleads: ${la('invitus, regina, tuo de litore cessi')}, “unwillingly, queen, I left your shore” (460), an echo of a line of Catullus, and he blames ${la('iussa deum')}, the commands of the gods.</p>
      ${poem(6, 469, 474, 'She, turned away, kept her eyes fixed on the ground, and is no more moved in her face by the speech he had begun than if she stood as hard flint or Marpesian rock. At last she tore herself away and fled, hostile, into the shady grove, where her former husband Sychaeus answers her cares and matches her love.')}
      <p>In the figure Dido (red) turns and walks into the grove, toward Sychaeus. The scene reverses Book 4: there he was the one ${la('immota tenebat lumina')}, keeping his eyes unmoved (4.331–332), and she the one pleading; here she is stone. Line 469 scans:</p>
      ${scanned('6.469')}
      <p>Notice ${la('inimica')}: she flees as an enemy. Dido’s silence is the answer the poem gives to his excuse, and Aeneas ${la('prosequitur lacrimis longe et miseratur euntem')}: he follows her far with tears and pities her as she goes.</p>`,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: 'Dido turns away',
  },
  {
    kicker: '5.3', title: 'The parade of heroes: “remember, Roman”', sub: 'Aeneid 6.788–800, 847–853',
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, 'This is the man, this is he whom you hear promised to you so often, Augustus Caesar, son of a god, who will found again a golden age in Latium, through the fields once ruled by Saturn, and will extend his empire beyond the Garamantes and the Indians;')}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la('aurea … saecula')}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, 'you, Roman, remember to rule peoples with power (these will be your arts), and to impose a custom on peace, to spare the conquered and to war down the proud.')}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la('parcere subiectis et debellare superbos')}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: 'The arts of Rome',
  },
  {
    kicker: '5.4', title: 'Latium: Latinus, Turnus and Camilla', sub: 'Aeneid 7.45–58, 783–792, 803–817',
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, 'King Latinus, already old, was ruling the fields and the cities in long peace. We hear he was born of Faunus and the Laurentine nymph Marica; Picus was Faunus’s father, and he names you, Saturn, as his parent; you are the first founder of the blood.')}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la('ante alios pulcherrimus omnis Turnus')}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la('toto vertice supra')}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, 'a warrior woman, not one who had accustomed her woman’s hands to Minerva’s distaff or baskets of wool, but a maiden, hardened to endure battles and to outstrip the winds with the speed of her feet. She would fly over the tops of uncut grain and not hurt the tender ears in her course, or make her way through the middle of the sea, hung on the swelling wave, and not wet her swift soles in the water.')}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la('non … sed')}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: 'Camilla over the grain',
  },
  {
    kicker: '5.5', title: 'The story of Camilla', sub: 'Aeneid 11.532–594',
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, 'balancing it in his huge right hand he speaks thus to the sky: “Kindly one, cultivator of the groves, Latonian maiden, I myself, her father, vow this girl to you as your servant; holding your weapons first, she flees the enemy through the air as a suppliant. Accept her, goddess, I pray, as yours, who is now entrusted to the uncertain breezes.” He spoke, and with his arm drawn back he hurls the whirled shaft: the waters sounded, and over the rushing river poor Camilla flees on the whistling javelin.')}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la('sola contenta Diana')} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la('Tros Italusque')}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la('fatis urgetur acerbis')}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: 'Across the Amasenus',
  },
  {
    kicker: '5.6', title: 'The fate of the Trojans is decided', sub: 'Aeneid 12.791–796, 803–812, 818–828',
    body: `
      <p class="lede">Before the last duel, Jupiter ends Juno’s war. She gives way, on one condition, and the poem decides what Rome will be.</p>
      ${poem(12, 803, 806, 'It has come to the end. You have been able to drive the Trojans over lands or waves, to kindle an unspeakable war, to disfigure a house and mix wedding songs with grief: I forbid you to attempt more.')}
      <p>Juno yields (${la('cedo equidem')}, 818), and asks one thing ${la('pro Latio … pro maiestate tuorum')}, for Latium and for the greatness of Jupiter’s own people:</p>
      ${poem(12, 823, 828, 'do not order the native Latins to change their old name, nor to become Trojans and be called Teucrians, nor the men to change their language or alter their dress. Let there be Latium, let there be Alban kings through the ages, let there be a Roman race powerful with Italian courage: Troy has fallen, and allow it to stay fallen, with its name.')}
      <p>The figure shows the bargain: the blue tiles stay (Latium, the Alban kings, the Roman race, Italian courage); the red sink (Troy’s name, its people’s name, its language and dress). The <b>anaphora</b> of ${la('sit … sint … sit')} builds Rome in three wishes; the last line repeats ${la('occidit, occideritque')} to bury Troy for good. Jupiter agrees (lines 834–840, beyond the required lines): the Trojans will be absorbed, and the Romans will speak Latin.</p>
      <p>This is the poem’s answer to the proem’s ${la('genus unde Latinum')} (1.6): Rome is Trojan in origin and Italian in name, language and character, and Juno, Carthage’s goddess, is reconciled to it.</p>`,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: 'What stays and what falls',
  },
  {
    kicker: '5.7', title: 'The final duel', sub: 'Aeneid 12.919–952',
    body: `
      <p class="lede">The poem ends with Aeneas standing over a defeated Turnus, who begs for his life. What he does, and why, is the most debated moment in Latin literature.</p>
      ${poem(12, 919, 921, 'As Turnus hesitates, Aeneas brandishes the fatal spear, choosing his chance with his eyes, and with all his body hurls it from afar.')}
      <p>The spear flies ${la('atri turbinis instar')}, like a black whirlwind, through the rim of the seven-layered shield and through his thigh (the figure, with the shield’s ${M.LAYERS} layers). Turnus falls to his knee. He asks for mercy, or at least his body’s return to his father: ${la('vicisti … tua est Lavinia coniunx, ulterius ne tende odiis')}, “you have won … Lavinia is your wife; do not push your hatred further” (936–938).</p>
      <p>Aeneas hesitates, and the speech was beginning to sway him. Then he sees Pallas’s belt on Turnus’s shoulder (red): the sword belt Turnus took from the young Pallas, whom Aeneas had promised to protect, when he killed him in Book 10.</p>
      ${poem(12, 945, 952, 'He, after he drank in with his eyes the reminders of savage grief and the spoils, set on fire by fury and terrible in his anger: “Are you, dressed in the spoils of my own, to be snatched from me? Pallas, Pallas sacrifices you with this wound and takes his punishment from your criminal blood.” Saying this, he buries the sword in the breast before him, burning; and Turnus’s limbs go slack with chill, and his life with a groan flees, resentful, down to the shades.')}
      ${scanned('12.952')}
      <p>Read the evidence both ways. Against Aeneas: ${la('furiis accensus et ira terribilis')}, the language of <i>furor</i>, which the poem has condemned in others; and Anchises’ ${la('parcere subiectis')}. For him: ${la('pietas')} toward Pallas and his father Evander, a duty of revenge. Line 951 repeats the words that described Aeneas himself in the storm, ${la('solvuntur frigore membra')} (1.92): the poem ends where it began, with a man’s limbs loosened in fear. And the last word is ${la('umbras')}.</p>`,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: 'Pallas’s belt',
  },
];

export const PLATES = {
  road: { text: 'The Trojans’ route in Books 4 to 7: Carthage, Sicily, Cumae (the entrance to the underworld), the Tiber.', facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: 'The places of Books 4 to 12: blue for the Italians of the war, red for where the Trojans land.', facts: () => M.PLACES.map(p => [p.name, `Book ${p.book}`]) },
  towers: { text: 'Carthage’s towers, begun and abandoned while the queen is in love (4.86-88).', facts: () => [['4.86', 'non coeptae adsurgunt turres']] },
  crane: { text: 'The crane, as tall as the sky, idle: “pendent opera interrupta” (4.88-89).', facts: () => [['4.89', 'aequataque machina caelo']] },
  youth: { text: 'The young men no longer train for war or build harbors and battlements (4.86-88).', facts: () => [] },
  fama: { text: 'Fama: small at first, she grows as she goes until her head is in the clouds (4.175-177).', facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: 'As many eyes, tongues, mouths and ears as she has feathers (4.181-183). The figure shows a sample.', facts: () => [['eyes shown', String(M.EYES)], ['tongues shown', String(M.TONGUES)]] },
  cities: { text: 'She sits on rooftops and high towers and terrifies great cities (4.186-187).', facts: () => [] },
  didoSpeech: { text: 'Dido’s speech, 4.305-330, one bar per line. Red: lines with a question.', facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: 'Aeneas’s reply, 4.333-361. Blue: lines that appeal to fate, the gods or Italy.', facts: () => [['lines', String(M.AEN_SP.length)], ['last words', 'Italiam non sponte sequor']] },
  grove: { text: 'The grove of those who died of love, in the Fields of Mourning (6.440-444).', facts: () => [] },
  sychaeus: { text: 'Sychaeus, Dido’s first husband, who “matches her love” (6.474).', facts: () => [] },
  didoShade: { text: 'Dido’s shade turns away without a word, as hard as flint or Marpesian rock (6.469-471).', facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: 'Aeneas weeps and pleads: “invitus, regina, tuo de litore cessi” (6.460).', facts: () => [] },
  moon: { text: 'The simile: as one sees, or thinks he has seen, the new moon rising through clouds (6.453-454).', facts: () => [] },
  parade: { text: 'The souls of future Romans, from Romulus to Augustus (6.756-886).', facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: 'Augustus Caesar, divi genus, who will found a golden age again (6.791-794).', facts: () => [['6.792', 'Augustus Caesar, divi genus']] },
  anchises: { text: 'Anchises shows his son the Romans to come from a mound in the underworld (6.752-755).', facts: () => [] },
  artes: { text: 'Rome’s arts: to rule peoples, to impose a custom on peace, to spare the conquered, to war down the proud (6.851-853).', facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: 'Turnus, king of the Rutulians, his helmet crested with the Chimaera and his shield showing Io (7.783-792).', facts: () => [] },
  field: { text: 'The uncut grain she runs over without hurting the tender ears (7.808-809).', facts: () => [] },
  camilla: { text: 'Camilla, leader of the Volscians: a warrior, not a spinner of wool (7.803-807).', facts: () => [] },
  amasenus: { text: 'The Amasenus in flood, blocking Metabus’s escape (11.547-549).', facts: () => [] },
  metabus: { text: 'Metabus, exiled king of Privernum, who swims after his daughter (11.539-566).', facts: () => [] },
  javelin: { text: 'The spear, with the infant wrapped in cork bark and bound to its middle (11.552-555).', facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: 'Metabus vows his daughter to Diana as her servant (11.557-560).', facts: () => [] },
  keep: { text: 'What Juno asks to keep: the Latin name, language and dress, the Alban kings, a Roman race strong in Italian courage (12.823-827).', facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: 'What falls: “occidit, occideritque sinas cum nomine Troia” (12.828).', facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: 'Aeneas, who hesitates, then sees the belt (12.938-946).', facts: () => [] },
  turnusDuel: { text: 'Turnus on one knee, a suppliant (12.926-938).', facts: () => [] },
  shield: { text: 'The seven-layered shield the spear passes through (12.924-925).', facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: 'The spear flies like a black whirlwind (12.923-924).', facts: () => [] },
  belt: { text: 'The belt of Pallas, killed by Turnus in Book 10. Seeing it, Aeneas kills Turnus (12.941-950).', facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
