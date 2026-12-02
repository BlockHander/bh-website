// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas के लिए लिखा गया अनुवाद।";
// numbered lines of Latin, then the source; en: an Atlas translation under them
const poem = (ls, s, en) => `<ol class="passage" start="${ls[0].n}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${ls.map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(s)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const L = (b, a, z) => M.T && Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `वर्जिल, <i>एनीड</i> ${b}.${a}–${z} (The Latin Library)। ${AT}`;
// a scansion written out: syllables in their feet, long ¯ and short ˘, elisions struck
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => `${r.syl[i].t}`).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const p4 = M.PATTERN['1.1'];

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "एनीड: पुस्तक 1 और 2", sub: "महाकाव्य शुरू होता है: शस्त्र, एक तूफ़ान, एक रानी और एक घोड़ा",
    body: `
      <p class="lede">Vergil’s <i>Aeneid</i> is the story of how a defeated Trojan prince, Aeneas, carried his family, his people and his gods from burning Troy to Italy, where his descendants would found Rome.</p>
      <p>Vergil (70–19 BCE) wrote it in the last decade of his life, under the emperor Augustus, who claimed descent from Aeneas through Aeneas’s son Iulus. The poem is a foundation legend with a political point: the Romans were fated to rule, and Augustus was the fate fulfilled. Vergil left it unfinished at his death; it has twelve books, about ten thousand lines of dactylic hexameter.</p>
      <p>The figure follows the voyage. Book 1 opens near the end of it, <i>in medias res</i>: the Trojans have sailed from Sicily for Italy when Juno sends a storm that throws them onto the coast of Africa, by Carthage. There Aeneas tells Queen Dido the story so far: the fall of Troy (Book 2) and seven years of wandering (Book 3). The red line is that story laid out in order, from Troy round Greece and Sicily to Carthage, then on to Cumae and the Tiber.</p>
      <p>This chapter reads the required lines from Books 1 and 2 (CED Unit 4): the opening (1.1–33), the storm (1.88–107), Queen Dido (1.496–508), and Laocoön and the horse (2.40–56, 201–249). With them come the tools for reading verse: <b>dactylic hexameter</b>, <b>elision</b>, the <b>caesura</b>, and Vergil’s word order. Unit 4 also has three Teacher’s Choice poetry readings; the last chapter of this book reads poetry at sight.</p>
      <p>On the AP exam, Vergil is half the syllabus: a short set and a long set of multiple-choice questions on required lines, and Free-Response Questions 1–3 may use him (one or more of them always will, since no exam uses only one author for those three).</p>`,
    cam: { target: geoAt(18.3, 38.8, 0), az: 0, el: 64, dist: 34 }, lit: 'voyage', look: {}, scene: 'voyage',
    fig: "यात्रा, ट्रॉय से लैटियम तक",
  },
  {
    kicker: '4.4', title: "प्रस्तावना: “शस्त्र और वह पुरुष”", sub: "एनीड 1.1–11: विषय, आह्वान, प्रश्न",
    body: `
      <p class="lede">An epic opens with a <b>proem</b>: the poet names his subject and calls on a Muse to tell it. Vergil’s first two words are his subject: ${la("arma virumque")}, “arms and the man.”</p>
      ${poem(M.PROEM, VG(1, 1, 11), "मैं शस्त्रों और उस पुरुष का गान करता हूँ जो सबसे पहले, भाग्य से निर्वासित, ट्रॉय के तटों से इटली और लविनियाई तटों तक आया, देवताओं के बल से धरती और समुद्र पर बहुत भटका, क्रूर जूनो के स्मरणशील क्रोध के कारण, और युद्ध में भी बहुत कुछ सहकर, जब तक वह एक नगर बसा न सका और अपने देवताओं को लैटियम न ला सका; जिससे लैटिन जाति, अल्बा के पूर्वज और ऊँचे रोम की दीवारें आईं। हे म्यूज़, मुझे कारण याद दिला: किस देवत्व के अपमान से, या किस बात से व्यथित होकर, देवताओं की रानी ने धर्मनिष्ठा में अग्रणी एक पुरुष को इतनी विपत्तियों से गुज़रने, इतने कष्ट झेलने पर विवश किया? क्या स्वर्गीय मनों में इतने बड़े क्रोध होते हैं?")}
      <p>Read it as three movements, lit in turn on the leaf:</p>
      <ul>
        <li><b>The subject</b> (lines 1–7, red): ${la('arma')} looks to the war poetry of Homer’s <i>Iliad</i>, ${la('virum')} to the wandering man of the <i>Odyssey</i>. One relative clause, ${la("qui primus …")}, runs on for seven lines and ends on ${la("altae moenia Romae")}, “the walls of lofty Rome”: the whole poem’s goal is its last word.</li>
        <li><b>The invocation</b> (line 8, blue): ${la("Musa, mihi causas memora")}. Vergil asks the Muse not for the story but for its <i>causes</i>.</li>
        <li><b>The question</b> (line 11, red): ${la("Tantaene animis caelestibus irae?")} The proem ends on a question about the gods that the poem never fully answers.</li>
      </ul>
      <p>Two words to watch from the start. ${la("fato profugus")}: Aeneas is “an exile <i>by fate</i>,” driven by a plan bigger than he is. ${la("insignem pietate virum")}: a man “outstanding in <i>pietas</i>,” the Roman duty to gods, country and family. Juno’s anger against a dutiful man is the problem the poem sets.</p>
      <p><i>On the exam:</i> a question may ask what ${la('cano')} or ${la("Musa")} signals (the conventions of epic), or what ${la('fato')} contributes (Aeneas’s journey is fated, not chosen).</p>`,
    cam: { target: [ST.proem, 3.4, 0], az: 0, el: 6, dist: 42 }, lit: 'proem', look: {}, scene: 'proem',
    fig: "प्रस्तावना, 1.1–11",
  },
  {
    kicker: '4.4', title: "डैक्टिलिक हेक्सामीटर", sub: "दीर्घ और ह्रस्व अक्षर, एक पंक्ति में छह पाद",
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
        <li>it holds a <b>diphthong</b>: ae, oe, au (${la("Troiae")}, ${la('saevae')});</li>
        <li><b>by position</b>: its vowel is followed by two consonants, in the same word or across a word break (${la("Arma")}: the a before r-m). x and z count as two; h counts as none; qu counts as one.</li>
      </ul>
      <p>A vowel before another vowel in the same word is short (the ${la('i')} of ${la("Lavinia")}). A mute and a liquid (p, b, t, d, c, g + l or r) together may leave the syllable short or make it long (${la('patres')}).</p>
      <p>Line 1, scanned (top row):</p>
      ${scanned('1.1')}
      <p>That is ${M.feetOf('1.1').slice(0, 5).join(', ')}, then the final foot: ${M.nDactyls('1.1')} dactyls and the rest spondees. Count to check: a line has 12 syllables plus one for every dactyl, so line 1, with ${M.nDactyls('1.1')} dactyls, has ${12 + M.nDactyls('1.1')} syllables.</p>
      <p><i>On the exam:</i> you will be asked for the pattern of the first four feet of a line (as ${la(p4.slice(0, 4).split('').join(''))} for line 1: D for dactyl, S for spondee) or to scan a line in Free-Response Question 1. Start from the end: the last five syllables are ¯ ˘ ˘ ¯ ×, which leaves only the first four feet to work out.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'hexameter', look: {}, scene: 'meter',
    fig: "पंक्ति 1.1 दीर्घ और ह्रस्व खंडों के रूप में",
  },
  {
    kicker: '4.4', title: "लोप और यति", sub: "पंक्ति क्या निगलती है, और कहाँ साँस लेती है",
    body: `
      <p class="lede">Two more features let you scan any line: <b>elision</b>, where a syllable disappears, and the <b>caesura</b>, a pause where a word ends inside a foot.</p>
      <p><b>Elision</b>: when a word ends in a vowel, a diphthong or a vowel + m, and the next word begins with a vowel or h, the first word’s last syllable is swallowed and not counted. Line 3 has two in a row (second row, the ghost blocks above the line):</p>
      ${poem(M.T && [{ n: 3, text: M.T['1.3'] }], VG(1, 3, 3).replace('3–3', '3'), "धरती और समुद्र दोनों पर बहुत भटका")}
      ${scanned('1.3')}
      <p>${la("multum ille et")} is read ${la("mult’ ill’ et")}: the -um of ${la('multum')} and the -e of ${la('ille')} vanish, and what is left of each word (${la('mult-')}, ${la('ill-')}) is long by position. Scanning skips the elided syllable entirely: always mark elisions first, then count.</p>
      <p>The <b>caesura</b> is a word end inside a foot, usually the third (the red post in each row). After a long syllable it is <b>strong</b>, after the first short of a dactyl <b>weak</b>. In line 1 it falls after ${la('cano')}: “Arma virumque cano, ‖ Troiae qui primus ab oris.” A caesura often marks a pause in sense, so the two halves of the line can be weighed against each other. Line 33, which closes the opening, pivots the same way:</p>
      ${poem([{ n: 33, text: M.T['1.33'] }], VG(1, 33, 33).replace('33–33', '33'), "रोमन जाति की स्थापना करना इतना बड़ा बोझ था!")}
      ${scanned('1.33')}
      <p>Three spondees in four feet make the line heavy and slow, the sound of ${la("tantae molis")}, “so great a burden.” Meter can mirror meaning: spondees for weight, effort or solemnity; dactyls for speed. Say what the rhythm does, not only what it is.</p>`,
    cam: { target: [ST.meter - 0.4, 2.2, 0], az: -8, el: 14, dist: 42 }, lit: 'elision', look: {}, scene: 'meter',
    fig: "1.3 और 1.33 में लोप और यति",
  },
  {
    kicker: '4.4', title: "शब्द-क्रम: वर्जिल की एक पंक्ति पढ़ना", sub: "शब्दों को स्थान नहीं, प्रत्यय जोड़ते हैं",
    body: `
      <p class="lede">In Latin poetry, an adjective may stand far from its noun. The endings say what goes with what: an adjective agrees with its noun in gender, number and case.</p>
      <p>Line 4 has two noun–adjective pairs, and they cross:</p>
      ${poem([{ n: 4, text: M.T['1.4'] }], VG(1, 4, 4).replace('4–4', '4'), M.ORDER_EN)}
      <ul>
        <li>${la("saevae … Iunonis")} (red, A): both genitive singular feminine, “of savage Juno.”</li>
        <li>${la("memorem … iram")} (blue, B): both accusative singular feminine, “the mindful anger,” the object of ${la('ob')}.</li>
      </ul>
      <p>The order is A B A B: <b>interlocking word order</b>, or <b>synchysis</b>. The arches in the figure join each pair. The effect: Juno and her anger are woven into one another, as if she <i>is</i> her anger.</p>
      <p>Its mirror is <b>chiasmus</b>, A B B A, which sets two pairs against each other. And Vergil often frames a line with a pair, adjective first and noun last, so the line holds the picture between them: ${la("Tantae molis erat Romanam condere gentem")} delays ${la('gentem')} until the end, where ${la("Romanam … gentem")} lands with full weight.</p>
      <p><b>How to read a line:</b> find the verb; find its subject (nominative) and object (accusative); then match every adjective to a noun by its ending, ignoring where it stands. In ${la("vi superum saevae memorem Iunonis ob iram")}: ${la('superum')} is genitive plural (an old form of ${la('superorum')}), “of the gods,” going with ${la('vi')}.</p>
      <p><i>On the exam:</i> “In line 4, ${la('saevae')} modifies …” or “the word order in line 4 emphasizes …”. Check case, number and gender, not position; a nearby noun in the wrong case is the usual trap.</p>`,
    cam: { target: [ST.order, 1.4, 0], az: 0, el: 34, dist: 25 }, lit: 'pairA', look: {}, scene: 'order',
    fig: "पंक्ति 1.4: दो जोड़े, एक-दूसरे में गुँथे",
  },
  {
    kicker: '4.4', title: "जूनो का क्रोध और कार्थेज", sub: "एनीड 1.12–33: वे कारण जो म्यूज़ से माँगे गए",
    body: `
      <p class="lede">The Muse answers at once. There was an ancient city, Carthage, that Juno loved above all lands, and she had heard that a race of Trojan blood would one day overthrow it.</p>
      ${poem(L(1, 12, 22), VG(1, 12, 22), "एक प्राचीन नगर था (टायर के बसने वाले उसे थामे थे), कार्थेज, इटली और दूर टाइबर के मुहानों के सामने, धन में समृद्ध और युद्ध के कामों में अत्यंत उग्र, जिसे जूनो अकेली सब भूमियों से अधिक चाहती बताई जाती है, सामोस दूसरे स्थान पर; यहाँ उसके शस्त्र थे, यहाँ उसका रथ; तब भी देवी इरादा करती और पोसती है कि यह राष्ट्रों का शासक बने, यदि नियतियाँ किसी तरह अनुमति दें। पर उसने सुना था कि ट्रोजन रक्त से एक संतति निकाली जा रही है जो किसी दिन टायरी गढ़ों को उलट देगी; कि उससे एक व्यापक शासन करने वाली और युद्ध में गर्वीली जाति लीबिया के विनाश के लिए आएगी: ऐसा नियतियाँ कात रही थीं।")}
      <p>On the map, Carthage (red) faces Italy across the sea: ${la("Italiam contra")}. To a Roman reader the prophecy had already come true. Rome fought Carthage in the three Punic Wars (264–146 BCE) and destroyed it in 146 BCE. Vergil’s Juno is fighting history itself.</p>
      <p>Lines 23–28 give her older grudges: the Trojan War she fought for the Greeks, the <b>judgment of Paris</b> (he gave the prize for beauty to Venus, not to her: ${la("iudicium Paridis spretaeque iniuria formae")}, “the judgment of Paris and the insult to her scorned beauty”), and Ganymede, the Trojan boy taken to be Jupiter’s cupbearer. So she keeps the Trojans ${la("iactatos aequore toto")}, “tossed over the whole sea,” far from Latium, and the opening closes on line 33: ${la("Tantae molis erat Romanam condere gentem")}.</p>
      <p>Notice the structure: the proem asked a question (${la("Tantaene animis caelestibus irae?")}); these lines answer it with causes, and line 33 sums up the cost. The gods drive the plot.</p>`,
    cam: { target: geoAt(12.5, 38.5, 0), az: 0, el: 60, dist: 20 }, lit: 'stops', look: {}, scene: 'voyage',
    fig: "कार्थेज, इटली के सामने",
  },
  {
    kicker: '4.5', title: "तूफ़ान", sub: "एनीड 1.88–107: एनीअस चाहता है कि वह ट्रॉय में मर गया होता",
    body: `
      <p class="lede">जूनो हवाओं के राजा ऐओलस को रिश्वत देती है कि वह बेड़ा तबाह कर दे। वर्जिल तूफ़ान को शब्दों की ध्वनि और क्रम में घटित कराते हैं।</p>
      ${poem(L(1, 88, 101), VG(1, 88, 101), "अचानक बादल ट्रोजनों की आँखों से आकाश और दिन का प्रकाश छीन लेते हैं; काली रात समुद्र पर पड़ती है। आकाश गरजा, और ऊपरी हवा बार-बार की आग से चमकती है, और सब कुछ पुरुषों को तत्काल मृत्यु से धमकाता है। तुरंत एनीअस के अंग ठंड से ढीले पड़ जाते हैं: वह कराहता है, और दोनों हथेलियाँ तारों की ओर फैलाकर ऐसे शब्द कहता है: “हे तीन और चार बार धन्य वे, जिनके भाग्य में ट्रॉय की ऊँची दीवारों के नीचे अपने पिताओं की आँखों के सामने मरना था! हे डायोमीडीज़, टाइडियस के पुत्र, डानाइयों की जाति के सबसे वीर! क्या मैं इलियम के मैदानों में गिरकर तेरे दाहिने हाथ से यह जीवन नहीं उँडेल सकता था, जहाँ भयंकर हेक्टर एकिलीज़ के हथियार से पड़ा है, जहाँ विशाल सर्पीडोन पड़ा है, जहाँ सिमोइस इतनी ढालें और पुरुषों के शिरस्त्राण, और वीर देह अपनी लहरों के नीचे खींचकर लुढ़काता है?”")}
      <p>नायक की हमारी पहली झलक वीरोचित नहीं है। ${la("solvuntur frigore membra")}: उसके अंग ठंडे भय से ढीले पड़ जाते हैं। उसके पहले शब्द चाहते हैं कि वह ट्रॉय में मर गया होता, ${la("O terque quaterque beati")}, “हे तीन और चार बार धन्य” (होमर की <i>ओडिसी</i>, पुस्तक 5 में तूफ़ान में ओडिसियस की प्रतिध्वनि)। ${la('pietas')} का पुरुष निराशा में पड़ा पुरुष भी है; वर्जिल हमें दोनों देखने देते हैं।</p>
      ${poem(L(1, 102, 107), VG(1, 102, 107), "जब वह ऐसे शब्द उछालता है, उत्तर से चीखती आँधी पाल से सीधी टकराती है और लहरों को तारों तक उठाती है। चप्पू टूट जाते हैं; फिर गलही घूम जाती है और बगल लहरों को दे देती है; ढेर लगाकर पानी का एक सीधा पहाड़ आ पड़ता है। कुछ लहर की चोटी पर लटके हैं; औरों के लिए फटा समुद्र लहरों के बीच की ज़मीन खोल देता है; उफान रेत के साथ उबलता है।")}
      <p>चित्र में हवाएँ (नीली) चार दिशाओं से टकराती हैं, जहाज़ डोलता है, और लहर (लाल) उठती है। पंक्ति 105 एक अकेले अक्षर वाले शब्द, ${la('mons')}, पर खत्म होती है, जो हेक्सामीटर में दुर्लभ है: पंक्ति उस पर धड़ाम से गिरती है। छंद-विभाजित:</p>
      ${scanned('1.105')}
      <p>उन साधनों को खोजिए जिनका CED नाम लेता है: <b>अनुप्रास (alliteration)</b> (${la('procella')}, ${la('prora')}, ${la('praeruptus')} का p), <b>अतिशयोक्ति</b> (${la("fluctus ad sidera tollit")}: “लहरों को तारों तक उठाती है”), और जीवंत वर्तमान काल (${la("franguntur, avertit, dat, insequitur")}) जो पाठक को डेक पर खड़ा कर देते हैं।</p>`,
    cam: { target: [ST.storm, 1.6, 0], az: 14, el: 18, dist: 48 }, lit: 'wave', look: {}, scene: 'storm',
    fig: "तूफ़ान, 1.102–105",
  },
  {
    kicker: '4.5', title: "रानी डीडो: डायना की उपमा", sub: "एनीड 1.496–508",
    body: `
      <p class="lede">Shipwrecked at Carthage, Aeneas sees the queen for the first time, through a <b>simile</b>: Dido walks among her people as the goddess Diana leads her dancers.</p>
      ${poem(M.DIDO, VG(1, 496, 508), "रानी, डीडो, रूप में सबसे सुंदर, मंदिर की ओर चली, उसके चारों ओर नौजवानों की बड़ी भीड़ दबाव डाले थी। जैसे यूरोटस के किनारों पर या सिंथस की चोटियों पर डायना अपने नृत्यों का नेतृत्व करती है, और उसके पीछे चलती एक हज़ार पर्वतीय अप्सराएँ इस ओर और उस ओर जुटती हैं; वह कंधे पर तरकश उठाए है और चलते हुए सब देवियों से ऊँची खड़ी है: लेटोना के मौन हृदय में आनंद दौड़ते हैं: वैसी ही डीडो थी, वैसी ही उसने प्रसन्नता से उनके बीच से अपने को चलाया, काम और अपने भावी राज्य पर ज़ोर देती हुई। फिर देवी के द्वारों पर, मंदिर की मेहराबदार छत के नीचे, शस्त्रों से घिरी और अपने ऊँचे सिंहासन पर टिकी, वह बैठ गई। वह पुरुषों को कानून और नियम दे रही थी, और काम का श्रम उचित भागों में बाँट रही थी या पर्ची से निकाल रही थी।")}
      <p>The simile is framed by ${la("qualis … talis")}, “as … so” (the arch in the figure). Everything between them is about Diana: the dance, the thousand nymphs, the quiver, her mother Latona’s silent joy. Then ${la("talis erat Dido")} turns it onto the queen.</p>
      <p>What carries over: Diana is a virgin goddess of the hunt, tall, admired, at the center of a crowd. Dido is a widow who has sworn loyalty to her dead husband, a leader whom her people follow. The simile praises her poise and authority, and it is unsettling too: Diana is the goddess who refused love. Readers of Book 4 know what Venus is about to do to this queen.</p>
      <p>Lines 507–508 show her at work: ${la("iura dabat legesque viris")}, she gives laws and divides the labor fairly. Dido is a founder, building a city as Aeneas must; the poem sets the two side by side.</p>
      <p><i>On the exam:</i> “The simile in lines 498–502 compares …” (Dido to Diana) and “What does the comparison suggest about Dido?” (her beauty, dignity and command). Find the frame words: ${la('qualis')}/${la('talis')}, ${la('velut')}, ${la('ut')}, ${la('sic')}.</p>`,
    cam: { target: [ST.simile, 1.5, 0], az: 0, el: 22, dist: 36 }, lit: 'simile', look: {}, scene: 'simile',
    fig: "qualis Diana … talis Dido",
  },
  {
    kicker: '4.6', title: "लाओकून: “मुझे यूनानियों से डर लगता है”", sub: "एनीड 2.40–56",
    body: `
      <p class="lede">पुस्तक 2 ट्रॉय की अंतिम रात की एनीअस की अपनी कहानी है, जो वह डीडो को सुनाता है। यूनानी जहाज़ चलाकर चले गए हैं, एक विशाल लकड़ी का घोड़ा छोड़कर। लाओकून, एक पुजारी, गढ़ से दौड़कर नीचे आता है ताकि अपने लोगों को उसे भीतर लाने से रोक सके।</p>
      ${poem(M.LAOC, VG(2, 40, 56), "सबसे पहले वहाँ, बड़ी भीड़ के साथ, लाओकून गढ़ की चोटी से दहकता हुआ दौड़ा आता है, और दूर से: “हे अभागे नागरिको, यह कैसा इतना बड़ा पागलपन है? क्या तुम मानते हो कि शत्रु जहाज़ चलाकर चला गया? या तुम सोचते हो कि डानाइयों का कोई उपहार छल से खाली है? क्या ऊलिसीज़ ऐसा ही जाना जाता है? या तो इस लकड़ी में एकाइयाई छिपे बंद हैं, या यह यंत्र हमारी दीवारों के विरुद्ध बनाया गया है, हमारे घरों में झाँकने और ऊपर से नगर पर उतरने के लिए, या कोई छल घात लगाए है; घोड़े पर भरोसा मत करो, ट्रोजनो। जो भी हो, मैं डानाइयों से डरता हूँ, उपहार लाते हुए भी।” यों कहकर, उसने भारी बल से एक विशाल भाला उसकी बगल और जोड़ों से मुड़े पशु के पेट में फेंका। वह काँपता खड़ा रहा, और गर्भ के चोट खाने पर खोखली गुफाएँ गूँजीं और कराह उठीं। और यदि देवताओं की नियतियाँ न होतीं, यदि हमारा मन टेढ़ा न होता, तो उसने हमें लोहे से आर्गिवों के छिपने के ठिकाने बिगाड़ने पर विवश कर दिया होता, और ट्रॉय अब खड़ा होता, और तुम, प्रियम के ऊँचे गढ़, बने रहते।")}
      <p>लाओकून का भाषण तात्कालिक प्रश्नों की एक कड़ी और संभावनाओं का एक <b>त्रिक (tricolon)</b> है, ${la("aut … aut … aut")} (पंक्तियाँ 45–48), जो उस पंक्ति पर खत्म होता है जिसे सब याद रखते हैं: ${la("timeo Danaos et dona ferentis")}, “मुझे यूनानियों से डर लगता है, उपहार लाते हुए भी।” (${la('ferentis')} कर्म कारक बहुवचन कृदंत है, = ${la('ferentes')}; ${la('et')} का अर्थ यहाँ “भी” है।)</p>
      <p>उसका भाला (चित्र में लाल) घोड़े की बगल में लगता है, घोड़ा काँपता है, और खोखला पेट गूँजता है: ${la("insonuere cavae gemitumque dedere cavernae")}। दोहराए गए कठोर c और गड़गड़ाते ${la("-ere … -ere")} खोखली लकड़ी की ध्वनि बनाते हैं; भीतर, अदृश्य (नीले), यूनानी प्रतीक्षा करते हैं। सच <i>सुना</i> जाता है और अनसुना कर दिया जाता है।</p>
      <p>पंक्तियाँ 54–56 एक <b>तथ्य-विरुद्ध शर्त</b> हैं: ${la("si … fuisset, impulerat … staret … maneres")}, “यदि हमारा मन टेढ़ा न होता, तो उसने हमें विवश कर दिया होता …; ट्रॉय अब खड़ा होता।” और अंतिम पंक्ति गढ़ को ही संबोधित करने लगती है, ${la("Priamique arx alta maneres")}: <b>संबोधन (apostrophe)</b>, वर्षों बाद कहानी सुनाने वाले पुरुष का शोक।</p>`,
    cam: { target: [ST.horse - 2, 2.6, 0], az: 12, el: 14, dist: 34 }, lit: 'spear', look: {}, scene: 'horse',
    fig: "घोड़े में लाओकून का भाला",
  },
  {
    kicker: '4.6', title: "नाग, और दीवारों के भीतर घोड़ा", sub: "एनीड 2.201–249",
    body: `
      <p class="lede">Then a portent: two serpents swim from Tenedos, kill Laocoön’s two sons and Laocoön himself, and glide to the temple of Minerva. The Trojans read it as punishment for striking the sacred horse, and haul it in.</p>
      ${poem(L(2, 201, 212), VG(2, 201, 212), "लाओकून, जो नेपच्यून के पुजारी के रूप में पर्ची से चुना गया था, पवित्र वेदियों पर एक विशाल बैल की बलि दे रहा था। पर देखो, टेनेडोस से शांत गहराई के पार (कहते हुए मैं काँपता हूँ) जुड़वाँ साँप विशाल कुंडलियों में समुद्र पर झुकते हैं और साथ-साथ तट की ओर बढ़ते हैं; उनके सीने लहरों के बीच उठे हैं और उनकी रक्त-लाल कलगियाँ पानी के ऊपर उठती हैं; बाक़ी पीछे समुद्र को छूता है और उनकी विशाल पीठों को कुंडली में मोड़ता है। एक ध्वनि उठती है जब समुद्र झाग छोड़ता है; और अब वे खेतों पर पहुँच चुके थे, उनकी जलती आँखें रक्त और आग से भरी, फुफकारते मुखों को काँपती जीभों से चाटते हुए। हम बिखर जाते हैं, दृश्य से रक्तहीन।")}
      <p>Vergil makes you hear them: ${la("sibila lambebant linguis vibrantibus ora")}, the hissing s and l of “licking their hissing mouths with quivering tongues.” The snakes are a portent, and the Trojans misread it, as the gods intend.</p>
      ${poem(L(2, 234, 245), VG(2, 234, 245), "हम दीवारों को काटते हैं और नगर की रक्षा-पंक्तियाँ खोल देते हैं। सब काम के लिए कमर कसते हैं, और उसके पैरों के नीचे पहियों का सरकना लगाते हैं, और उसकी गर्दन पर सन की रस्सियाँ तानते हैं; घातक यंत्र दीवारों पर चढ़ता है, शस्त्रों से गर्भवती। उसके चारों ओर बालक और अविवाहित कन्याएँ पवित्र गीत गाते हैं और हाथ से रस्सी छूकर आनंदित होते हैं; वह ऊपर चढ़ता है और धमकाता हुआ नगर के बीच सरकता है। हे पितृभूमि, हे इलियम, देवताओं के घर, और युद्ध में प्रसिद्ध दार्दानियों की दीवारो! द्वार की देहरी पर ही वह चार बार रुका, और चार बार उसके गर्भ में शस्त्रों ने ध्वनि दी; फिर भी हम, लापरवाह और पागलपन से अंधे, आगे बढ़ते हैं और अपशकुनी राक्षस को पवित्र गढ़ पर रख देते हैं।")}
      <p>The figure follows lines 234–245: the Trojans break their own wall, children sing as they haul, and at the gate the horse halts ${M.HALTS} times, the arms clanging inside each time (red), ${la("quater ipso in limine portae substitit atque utero sonitum quater arma dedere")}. Four warnings, and ${la("instamus tamen immemores caecique furore")}: “we press on nonetheless, heedless and blind with madness.”</p>
      <p><b>Dramatic irony</b> drives the whole scene: the reader, and the narrator, know what is in the horse. Note how Vergil keeps calling it a ${la('machina')} and a ${la('monstrum')}, and how the children’s joy (${la('gaudent')}) sits beside ${la('fatalis')}. Then Cassandra, fated never to be believed, prophesies in vain (2.246–247), and the Trojans spend their last day decking the temples with festive garlands.</p>
      <p><i>On the exam:</i> a long set on these lines may ask about the sound effects (${la('sibila')}), the portent and how the Trojans read it, the apostrophe ${la("o patria")}, or the meaning of ${la("fatalis machina")}. For the short essay, the Trojans’ blindness is a strong claim: support it with ${la("immemores caecique furore")} and the four ignored halts.</p>`,
    cam: { target: [ST.walls, 2.4, 0], az: 26, el: 20, dist: 42 }, lit: 'halts', look: {}, scene: 'walls',
    fig: "द्वार पर चार ठहराव",
  },
];

const n0 = n => String(n);
export const PLATES = {
  voyage: { text: "घटनाओं के क्रम में ट्रॉय से लैटियम तक एनीअस का मार्ग: पुस्तक 2 और 3 डीडो को उसकी कहानी हैं, जो पुस्तक 1 में कार्थेज में सुनाई गई।", facts: () => [['stops', n0(M.STOPS.length)], ["पुस्तक 1", "तूफ़ान, कार्थेज तक"]] },
  stops: { text: "जहाँ ट्रोजन उतरते हैं: थ्रेस, डीलोस, क्रीट, स्ट्रोफ़ेडीज़, ऐक्टियम, ब्यूथ्रोटम और सिसिली (पुस्तक 3), कार्थेज (पुस्तक 1), कूमे (पुस्तक 6), टाइबर (पुस्तक 7)।", facts: () => [['red', "कार्थेज"], ['blue', "ट्रॉय"]] },
  fleet: { text: "एनीअस का जहाज़। वह बीस जहाज़ों के साथ निकला था (1.381); तूफ़ान के बाद वह लीबियाई तट पर सात इकट्ठा करता है (1.170)।", facts: () => [['ships', "शुरू में 20, तूफ़ान के बाद साथ 7"]] },
  proem: { text: "एनीड 1.1-11: हर पंक्ति के लिए एक पट्टी, पंक्ति जितनी लंबी। पंक्तियों 1-7 में विषय, पंक्ति 8 में आह्वान, पंक्ति 11 में प्रश्न।", facts: () => [['lines', '11'], ["पहले शब्द", "arma virumque cano"]] },
  poet: { text: "कवि प्रथम पुरुष में बोलता है: “cano,” मैं गाता हूँ। एनीड का कथावाचक शायद ही कभी “मैं” कहता है; जब कहता है, तो उसका महत्व होता है।", facts: () => [['verb', "cano, प्रथम पुरुष एकवचन वर्तमान"]] },
  muse: { text: 'The Muse: the goddess of poetry whom an epic poet invokes. Vergil asks her for causes.', facts: () => [['line', "8: Musa, mihi causas memora"]] },
  hexameter: { text: "हर खंड एक अक्षर है; दीर्घ खंड ह्रस्व से दोगुने चौड़े हैं, इसलिए एक डैक्टिल (¯ ˘ ˘) और एक स्पॉन्डी (¯ ¯) बराबर जगह लेते हैं।", facts: () => M.ROWS.map(r => [r.k, M.PATTERN[r.k] + ' + ¯ ×']) },
  elision: { text: "लोप हुए अक्षर: अंतिम स्वर या स्वर + m जिसे अगले शब्द का पहला स्वर निगल लेता है। वे गिने नहीं जाते।", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].elided.map(e => e.t).join(', ') || 'none']) },
  caesura: { text: "यति: पाद के भीतर शब्द का अंत, यहाँ तीसरे में। दीर्घ अक्षर के बाद प्रबल, ह्रस्व के बाद दुर्बल।", facts: () => M.ROWS.map(r => [r.k, M.SCAN[r.k].caesura ? `पाद ${M.SCAN[r.k].caesura.foot}, ${M.SCAN[r.k].caesura.kind}` : 'none']) },
  beat: { text: "पाठक की लय: हर अक्षर के लिए एक चिह्न, समय में पढ़ा हुआ, दीर्घ ह्रस्व से दोगुना।", facts: () => [] },
  line14: { text: "एनीड 1.4 शब्द-पट्टिकाओं के रूप में, वर्जिल के क्रम में। प्रत्यय बताते हैं कि कौन-से शब्द मेल खाते हैं, स्थान नहीं।", facts: () => [['translation', M.ORDER_EN]] },
  pairA: { text: "saevae … Iunonis: संबंध कारक एकवचन स्त्रीलिंग। “क्रूर जूनो का।”", facts: () => [['order', "A B A B (synchysis)"]] },
  pairB: { text: "memorem … iram: कर्म कारक एकवचन स्त्रीलिंग, ob का कर्म। “स्मरणशील क्रोध।”", facts: () => [['order', "A B A B (synchysis)"]] },
  sea: { text: "“Eripiunt subito nubes caelumque diemque”: बादल आकाश और दिन का प्रकाश छीन लेते हैं (1.88)।", facts: () => [] },
  ship: { text: "जहाज़: उसके चप्पू टूटते हैं, उसकी गलही घूमती है, और वह अपनी बगल लहरों को देता है (1.104-105)।", facts: () => [['verbs', "franguntur, avertit, dat"]] },
  wave: { text: "praeruptus aquae mons: पानी का एक सीधा पहाड़। पंक्ति 105 एकाक्षरी शब्द mons पर खत्म होती है।", facts: () => [['1.105', M.PATTERN['1.105'] + ' + ¯ ×']] },
  winds: { text: "हवाएँ जिन्हें ऐओलस छोड़ता है: यूरस (पूर्व), नोटस (दक्षिण) और अफ़्रिकस (दक्षिण-पश्चिम) साथ-साथ बाहर दौड़ती हैं (1.85-86); एक्विलो (उत्तर) पाल पर प्रहार करता है (1.102)।", facts: () => [] },
  diana: { text: "डायना: शिकार की कुँवारी देवी, अपने तरकश के साथ (pharetram … fert umero)।", facts: () => [['frame', 'qualis']] },
  nymphs: { text: "“mille secutae … oreades”: एक हज़ार पर्वतीय अप्सराएँ उसके पीछे भीड़ लगाती हैं।", facts: () => [] },
  dido: { text: "डीडो, कार्थेज की रानी, अपने लोगों के बीच जूनो के मंदिर की ओर चलती हुई।", facts: () => [['frame', "talis erat Dido"]] },
  tyrians: { text: "“magna iuvenum stipante caterva”: डीडो के चारों ओर नौजवानों की भीड़, जैसे डायना के चारों ओर अप्सराएँ।", facts: () => [] },
  simile: { text: "उपमा का ढाँचा: qualis (जैसे) … talis (वैसे)। बीच का सब कुछ डायना है; उसके बाद, डीडो।", facts: () => [['lines', '498-504']] },
  horse: { text: "लकड़ी का घोड़ा, खोखला, भीतर छिपे यूनानियों के साथ (नीला, उसकी बगल से दिखता हुआ)।", facts: () => [['2.45', "aut hoc inclusi ligno occultantur Achivi"]] },
  arx: { text: "ट्रॉय का गढ़, जहाँ से लाओकून दौड़कर उतरता है।", facts: () => [] },
  laocoon: { text: "लाओकून, नेपच्यून का पुजारी: वह अकेला ट्रोजन जो घोड़े के विरुद्ध तर्क देता है।", facts: () => [['2.49', "timeo Danaos et dona ferentis"]] },
  spear: { text: "लाओकून का भाला घोड़े की बगल में लगता है; खोखला पेट गूँज उठता है (2.50-53)।", facts: () => [['2.52', "stetit illa tremens"]] },
  walls: { text: "ट्रॉय की दीवारें, जिन्हें ट्रोजन घोड़े को भीतर लाने के लिए खुद काटते हैं (2.234)।", facts: () => [] },
  horse2: { text: "“scandit fatalis machina muros feta armis”: घातक यंत्र दीवारों पर चढ़ता है, शस्त्रों से गर्भवती (2.237-238)।", facts: () => [] },
  halts: { text: "देहरी पर चार बार घोड़ा रुका, और चार बार भीतर शस्त्र बज उठे (2.242-243)। ट्रोजन आगे बढ़ते जाते हैं।", facts: () => [['halts', n0(M.HALTS)]] },
  children: { text: "“pueri circum innuptaeque puellae sacra canunt funemque manu contingere gaudent” (2.238-239)।", facts: () => [] },
};
