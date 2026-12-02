// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = 'Translation written for Atlas.';
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Pliny, <i>Letters</i> ${cite}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Pliny: the eruption of Vesuvius', sub: 'Letters 6.16 and 6.20',
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: 'The Bay of Naples',
  },
  {
    kicker: '2.1', title: 'A letter for a historian', sub: 'Letter 6.16.1–3: why Pliny writes',
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, 'You ask that I write to you about my uncle’s death, so that you can hand it down to posterity more truly. I thank you; for I see that, if his death is made famous by you, undying glory is set before it. For although he died in the destruction of the most beautiful lands, as peoples and cities did, by a memorable disaster, as if he would live forever, and although he himself wrote very many works that will last, still the everlastingness of your writings will add much to his lasting fame. For my part I consider blessed those to whom it has been granted by the gift of the gods either to do things worth writing or to write things worth reading, and most blessed those to whom both. Among their number my uncle will be, by both his own books and yours. So I take on all the more willingly, even demand, what you enjoin.')}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la('immortalem gloriam')}, ${la('quasi semper victurus')}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la('aut facere scribenda aut scribere legenda')}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la('beatos … beatissimos')}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la('aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere')}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: 'Letter 6.16, section by section',
  },
  {
    kicker: '2.1', title: 'The cloud like a pine', sub: 'Letter 6.16.4–6: the seventh hour',
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, 'He was at Misenum and was commanding the fleet in person. On the ninth day before the Kalends of September, at about the seventh hour, my mother points out to him that a cloud is appearing, unusual in both size and appearance. He had taken the sun, then a cold bath, had eaten lying down and was studying; he calls for his sandals, climbs to a place from which that wonder could best be seen. A cloud was rising (it was unclear to those looking from far off from which mountain; it was learned afterwards to have been Vesuvius) whose likeness and shape no tree would have expressed better than a pine. For, carried up high as if on a very long trunk, it spread out into branches of a sort, I believe because, raised by a fresh blast and then left unsupported as the blast weakened, or even overcome by its own weight, it was thinning out sideways, sometimes white, sometimes dirty and spotted, according as it had carried up earth or ash.')}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la('nonum Kal. Septembres')}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la('non alia magis arbor quam pinus expresserit')}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la('longissimo velut trunco elata in altum')}, then ${la('quibusdam ramis diffundebatur')}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la('credo quia …')}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: 'The cloud like a pine',
  },
  {
    kicker: '2.1', title: 'The scholar turns rescuer', sub: 'Letter 6.16.7–12: toward the danger',
    body: `
      <p class="lede">The Elder sets out to study the cloud and ends up leading a rescue. Pliny marks the change in one sentence: ${la('Vertit ille consilium')}, “he changes his plan.”</p>
      ${P16(7, 11, 'To a most learned man it seemed a great thing, and one to be known more closely. He orders a light galley to be made ready; he gives me the chance to come with him if I wished; I answered that I preferred to study, and as it happened he himself had given me something to write. He was leaving the house; he receives a note from Rectina, wife of Tascus, terrified by the danger hanging over her (for her villa lay below the mountain, and there was no escape except by ships): she begged him to snatch her from so great a peril. He changes his plan, and what he had begun in the spirit of a scholar he carries through in the spirit of a hero. He launches the quadriremes and goes on board himself, to bring help not only to Rectina but to many (for the lovely shore was thickly settled). He hurries to where others are fleeing, and holds a straight course, with the helm straight, into the danger, so free from fear that he dictated and had noted down all the movements of that evil, all its shapes, as he caught them with his eyes. Already ash was falling on the ships, hotter and thicker the nearer they came; already pumice too, and black stones, burnt and broken by fire; already a sudden shallows, and shores blocked by the mountain’s collapse. Having hesitated a little whether he should turn back, soon he said to the helmsman, who was advising him to do so: “Fortune helps the brave: make for Pomponianus.”')}
      <p>On the map the red line follows him: across the open bay toward the shore below the mountain, turned by the shallows and the falling stones, and south with the wind to Stabiae, where his friend Pomponianus was waiting for the wind to change (6.16.12). A <b>liburnica</b> (a light, fast galley) becomes ${la('quadriremes')}, the fleet’s big warships: from a scientist’s outing to a naval rescue.</p>
      <p>Pliny builds the Elder’s courage with style:</p>
      <ul>
        <li><b>Antithesis</b>: ${la('properat illuc unde alii fugiunt')}, he hurries to where others flee; ${la('quod studioso animo incohaverat obit maximo')}, begun as a scholar, finished as a hero.</li>
        <li><b>Polyptoton</b> (a word repeated in another form): ${la('rectumque cursum recta gubernacula')}.</li>
        <li><b>Anaphora</b>: ${la('iam … iam … iam')} (section 11), the danger closing in step by step, with comparatives ${la('calidior et densior')}.</li>
        <li>His motto, ${la('Fortes fortuna iuvat')}, is a proverb (in Terence and others): fortune favors the bold.</li>
      </ul>
      <p>Even the scholar stays: he dictates notes on ${la('omnes illius mali motus omnes figuras')} while sailing in. Pliny the narrator, meanwhile, chose to stay home and study (section 7): a detail that matters in 6.20.</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: 'The Elder’s crossing to Stabiae',
  },
  {
    kicker: '2.2', title: 'Stabiae: calm in a falling house', sub: 'Letter 6.16.13–16',
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, 'Meanwhile from Mount Vesuvius very broad flames and tall fires were shining in many places, their glare and brightness heightened by the darkness of the night. He kept saying, as a remedy for their fear, that these were fires left by the panicking country people and deserted villas burning in the emptiness. Then he gave himself to rest and slept a sleep that was entirely real; for his breathing, which because of his bulk was rather heavy and loud, was heard by those who passed the threshold. But the courtyard from which his suite was entered had by now risen so high, filled with ash mixed with pumice, that if he stayed longer in the bedroom he would be denied a way out. Woken, he comes out and rejoins Pomponianus and the others, who had stayed awake. They consult together whether to stay under cover or wander in the open. For the buildings were swaying with frequent, violent tremors and, as if torn from their foundations, seemed to move now this way, now that, and back again. Under the open sky, on the other hand, the fall of pumice stones, though light and porous, was feared; yet a comparison of the dangers chose this; and with him reason won over reason, with the others fear over fear. They put pillows on their heads and tie them on with cloths; this was their protection against what was falling.')}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la('si longior in cubiculo mora, exitus negaretur')}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la('aut hilaris aut — quod aeque magnum — similis hilari')}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la('in remedium formidinis')}; he sleeps ${la('verissimo quidem somno')}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la('apud illum quidem ratio rationem, apud alios timorem timor vicit')}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la('intra tecta subsistant an in aperto vagentur')} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la('quamquam … casus metuebatur')} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: 'The courtyard at Stabiae filling',
  },
  {
    kicker: '2.2', title: 'The death of Pliny the Elder', sub: 'Letter 6.16.17–22',
    body: `
      <p class="lede">At dawn elsewhere, it is blacker than any night at Stabiae. The Elder goes down to the shore, lies on a sheet, and dies there.</p>
      ${P16(17, 20, 'Now it was day elsewhere; there, night blacker and thicker than all nights; yet many torches and various lights broke it. They decided to go out onto the shore and see from close by whether the sea now allowed anything; it still remained wild and against them. There, lying on a sheet spread out, he asked once and again for cold water and drank it. Then flames, and the smell of sulfur that heralds flames, turn the others to flight and rouse him. Leaning on two young slaves he stood up and at once collapsed, as I gather, because his breathing was choked by the thicker fumes and his windpipe closed, which in him was by nature weak and narrow and often inflamed. When daylight returned (it was the third from the one he had last seen), his body was found whole, unharmed and covered, just as he had been dressed: its look more like one resting than one dead.')}
      <p>Pliny tells it with restraint. The Elder does not die in action but quietly: ${la('innitens servolis duobus assurrexit et statim concidit')}. Pliny gives a cause in his own voice (${la('ut ego colligo')}, “as I gather”): he was not there, and says so. The last image, ${la('habitus corporis quiescenti quam defuncto similior')}, returns to the calm of the night before: he looks asleep.</p>
      <p><b>The third day.</b> Romans counted inclusively: ${la('tertius')} from the day he was last seen is two days later by our counting. His body was found in the open where he fell.</p>
      ${P16(21, 22, 'Meanwhile at Misenum my mother and I — but this has nothing to do with history, and you did not want to know anything except about his death. So I will make an end. I will add one thing: that I have gone through everything I was present for and everything I heard at once, when things are remembered most truly. You will pick out what matters most; for it is one thing to write a letter, another history; one thing to write to a friend, another to everyone. Farewell.')}
      <p>Section 21 breaks off mid-sentence (<b>aposiopesis</b>): ${la('Interim Miseni ego et mater —')}. Pliny stops himself, and Tacitus asked for more, which is how we have 6.20. The close defends the account as an eyewitness’s (${la('omnia me quibus interfueram')}) and hands it over to the historian.</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: 'On the shore at Stabiae',
  },
  {
    kicker: '2.3', title: 'Misenum: a young man reading Livy', sub: 'Letter 6.20.1–10',
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la('Quamquam animus meminisse horret … incipiam')} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la('Campaniae solitus')}); that night they grew so strong ${la('ut non moveri omnia sed verti crederentur')}.</p>
      ${P20(5, 5, 'I am unsure whether I should call it steadiness or rashness (for I was in my eighteenth year): I call for a book of Titus Livy and, as if at leisure, I read, and even make the excerpts I had begun. Look: a friend of my uncle’s who had lately come to him from Spain, when he sees my mother and me sitting, and me even reading, scolds her patience and my unconcern. With no less attention I keep at my book.')}
      <p>${la('agebam enim duodevicensimum annum')}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la('constantiam … an imprudentiam')}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, 'Besides, we saw the sea sucked back into itself and, as it were, driven back by the earthquake. Certainly the shore had moved forward and was holding many sea creatures on the dry sand. On the other side a black and dreadful cloud, torn by twisting, quivering runs of fiery breath, was gaping open into long shapes of flame; these were like lightning, and larger.')}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la('non commissuros nos ut de salute illius incerti nostrae consuleremus')}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la('committere ut')}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: 'The sea drawn back at Misenum',
  },
  {
    kicker: '2.4', title: 'Flight in the dark', sub: 'Letter 6.20.11–20',
    body: `
      <p class="lede">The cloud comes down over the sea and the town. Pliny and his mother leave the road and sit in a darkness like a closed room with the lamp put out.</p>
      ${P20(12, 14, 'Then my mother begs, urges, orders me to flee by any means; a young man could, she said; she, heavy with years and body, would die well if she had not been the cause of my death. I, on the contrary, said I would not be saved except together with her; then, taking her hand, I force her to quicken her step. She obeys reluctantly and blames herself for slowing me. Now ash, though still sparse. I look back: a thick darkness loomed at our backs, which, poured over the land like a torrent, was following us. “Let us turn aside,” I say, “while we can see, so that we are not knocked down in the road and trampled in the dark by the crowd going with us.” We had scarcely sat down, and night came: not as on a moonless or cloudy night, but as in closed places when the lamp is put out. You could hear the shrieks of women, the wailing of infants, the shouts of men; some were looking for parents, some for children, some for spouses with their voices, recognizing them by their voices; these lamented their own fate, those their families’; there were some who from fear of death prayed for death.')}
      <p>Read the style:</p>
      <ul>
        <li><b>Asyndeton</b>: ${la('orare hortari iubere')}, three verbs, no “and,” in historical infinitives (infinitives used as main verbs for rapid action).</li>
        <li><b>Simile</b>: ${la('torrentis modo')}, the cloud pours like a torrent; ${la('non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto')}, darkness measured against two kinds of night.</li>
        <li><b>Tricolon and anaphora</b>: ${la('ululatus feminarum, infantum quiritatus, clamores virorum')}; ${la('alii … alii … alii')}; ${la('vocibus requirebant, vocibus noscitabant')}.</li>
        <li><b>Paradox</b>: ${la('metu mortis mortem precarentur')}.</li>
      </ul>
      <p>Some thought the gods were gone and the world’s last night had come (6.20.15). The light that returned was fire, then darkness again, and ash so heavy they had to keep standing and shaking it off (6.20.16). Pliny admits his one comfort: ${la('me cum omnibus, omnia mecum perire')}, “that I was dying with everything, and everything with me” (6.20.17).</p>
      ${P20(18, 18, 'At last that darkness thinned and drifted off as if into smoke or mist; soon real daylight; the sun even shone out, but lurid, as it usually is when it is in eclipse. To eyes still trembling everything appeared changed, and covered in deep ash as if with snow.')}
      <p>They return to Misenum and wait, ${la('spe ac metu')}, for news of the Elder. The letter ends by handing Tacitus a story “in no way worthy of history,” ${la('nequaquam historia digna')}: modest, and knowing it will be read.</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: 'The black cloud follows them',
  },
  {
    kicker: '2.4', title: 'Reading Pliny: one sentence, word by word', sub: 'participles, clauses and the cases they hang on',
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la('Cunctatus')} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la('an retro flecteret')}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la('gubernatori … monenti')} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la('ut ita faceret')}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la('Fortes fortuna iuvat')}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la('profecto avunculo')} (6.20.2), “my uncle having set out”; ${la('lumine exstincto')} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la('Vesuvium fuisse postea cognitum est')} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la('cum maxime vera memorantur')} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la('ut … leniret')} (6.16.12), purpose; ${la('ita … ut … crederentur')} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la('scribenda … legenda')} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: '6.16.11, word by word',
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: 'The Bay of Naples: the gulf between Cape Misenum and the Sorrento peninsula. Pliny calls the curve of its shore sinus.', facts: () => [['Misenum to Stabiae', `about ${M.CROSS_KM} km, straight`], ['Misenum to Vesuvius', `about ${M.VESUV_KM} km`]] },
  land: { text: 'Campania’s coast, simplified from today’s shoreline. In 79 CE the shore near Herculaneum and Pompeii lay farther inland; the eruption pushed it out.', facts: () => [] },
  vesuvius: { text: 'Vesuvius, near the middle of the land round the bay and visible from almost everywhere on it. Its column is drawn growing.', facts: () => [['date', `${M.DATE} August 79 CE (the manuscripts)`]] },
  places: { text: 'The towns of the bay: Misenum (the fleet), Puteoli and Neapolis to the north; Herculaneum, Pompeii and Stabiae, buried, to the south and east.', facts: () => [] },
  elder: { text: 'The Elder’s crossing: across the bay toward the shore below the mountain, then, with the shore blocked, south to Stabiae.', facts: () => [['ships', 'quadriremes'], ['motto', 'Fortes fortuna iuvat']] },
  nephew: { text: 'The nephew’s flight: out of Misenum with his mother, then off the road to escape the crowd in the dark.', facts: () => [['age', n0(M.AGE)]] },
  letter: { text: 'Letter 6.16: one bar per section, as long as the section in words.', facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: 'The frame: Pliny writes because Tacitus asked, so that his uncle may live in Tacitus’s history.', facts: () => [['to', 'Tacitus'], ['22', 'aliud est enim epistulam aliud historiam']] },
  narrative: { text: 'The narrative: from the cloud at the seventh hour to the body found on the third day.', facts: () => [['sections', '4-20']] },
  mountain: { text: 'Vesuvius from Misenum: the cloud rose from a mountain no one could yet name.', facts: () => [] },
  cloud: { text: 'The cloud like a pine: a long trunk, then branches spreading and thinning sideways (6.16.5-6).', facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: 'Ash and pumice falling from the cloud: white or dirty and spotted, as it carried earth or ash.', facts: () => [] },
  hours: { text: 'The Roman day: twelve hours of daylight, longer in summer than in winter. The seventh began at noon.', facts: () => [['day, 24 August', `${f1h(M.DAY_H)} h`], ['one Roman hour', `about ${Math.round(M.HOUR_MIN)} min`]] },
  villa: { text: 'Pomponianus’s house at Stabiae: the bedroom (cubiculum) off the courtyard (area).', facts: () => [] },
  sleeper: { text: 'The Elder asleep: his heavy breathing heard at the door (6.16.13).', facts: () => [] },
  area: { text: 'The courtyard filling with ash and pumice until the bedroom door would have been blocked (6.16.14).', facts: s => [['ash', `${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}% of the way`]] },
  others: { text: 'Out in the open, the household ties pillows on with cloths against the falling pumice (6.16.16).', facts: () => [] },
  shore: { text: 'The shore: the Elder lies on a sheet, drinks cold water, rises leaning on two slaves and collapses (6.16.18-19).', facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? 'the third day, counted inclusively' : `day ${M.FOUND}, counted inclusively`)]] },
  sulfur: { text: 'Flames and the smell of sulfur that heralds them turn the others to flight (6.16.18).', facts: () => [] },
  road: { text: 'The road out of Misenum, where the family stops once past the buildings (6.20.8).', facts: () => [] },
  sea: { text: 'The sea sucked back, the shore advanced, sea creatures left on dry sand (6.20.9).', facts: () => [] },
  family: { text: 'Pliny and his mother: she urges him to leave her; he takes her hand and makes her walk faster (6.20.12).', facts: () => [['his age', n0(M.AGE)]] },
  crowd: { text: 'The crowd that follows the family, preferring another’s plan to its own (6.20.7).', facts: () => [] },
  carts: { text: 'Carts driven in opposite directions on level ground, not still even when propped with stones (6.20.8).', facts: () => [] },
  blackcloud: { text: 'The black cloud, poured over the land like a torrent (6.20.13), then a darkness like a closed room with the lamp out (6.20.14).', facts: () => [] },
  line11: { text: 'Letter 6.16.11 as word tiles: the end of the crossing.', facts: () => [['translation', M.G11_EN]] },
  subject: { text: 'Cunctatus: a perfect participle of a deponent verb, so active in meaning, describing the subject of inquit.', facts: () => [] },
  dative: { text: 'gubernatori … monenti: dative singular, the noun and its participle framing the indirect command ut ita faceret.', facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
