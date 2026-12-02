// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = 'Translation written for Atlas.';
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`Caesar, <i>Gallic War</i> ${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''} (The Latin Library). ${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Reading Latin prose', sub: 'cases, verbs and clauses, with Caesar’s Gaul',
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], 'All Gaul is divided into three parts, of which the Belgae inhabit one, the Aquitani another, and those who in their own language are called Celts, in ours Gauls, the third.')}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la('provincia nostra')}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: 'Gaul in three parts',
  },
  {
    kicker: '1.1', title: 'Nouns and their cases', sub: 'the ending says what a noun is doing',
    body: `
      <p class="lede">A Latin noun’s ending tells its <b>case</b>, and the case tells its job in the sentence. Word order is free because the endings carry the grammar.</p>
      ${parse('s1')}
      ${en(`“${M.S.s1.en}.” ${AT}`)}
      <p>The five cases you will meet everywhere:</p>
      <ul>
        <li><b>Nominative</b>: the subject, or a word renamed by a linking verb. ${la('Gallia')} is the subject; ${la('omnis')} and ${la('divisa')} describe it (red).</li>
        <li><b>Genitive</b>: “of,” possession or part: ${la('totius Galliae')}, “of all Gaul.”</li>
        <li><b>Dative</b>: “to” or “for,” the indirect object, and the object of verbs like ${la('persuadeo, impero, credo')}.</li>
        <li><b>Accusative</b>: the direct object, and the object of prepositions of motion: ${la('in partes tres')}, “into three parts” (blue).</li>
        <li><b>Ablative</b>: “by, with, from, in,” often with no preposition: means, manner, time, place, separation, cause.</li>
      </ul>
      <p>Two more: the <b>vocative</b>, for the person addressed (${la('Musa')} in the Aeneid’s proem), and the <b>locative</b>, for “at” a city or a few words like ${la('domi')} and ${la('Romae')}.</p>
      <p>The trap: an ending can belong to more than one case. ${la('-ae')} is genitive or dative singular, or nominative plural, of the first declension; ${la('-is')} is dative or ablative plural. Decide by the sentence: what does the verb need, and what does a nearby adjective agree with?</p>`,
    cam: onRow('s1', 38), lit: 's1', look: {}, scene: 's1',
    fig: '“Gallia est omnis divisa in partes tres”',
  },
  {
    kicker: '1.1', title: 'Agreement, pronouns and relative clauses', sub: 'which word goes with which',
    body: `
      <p class="lede">Adjectives agree with their nouns in gender, number and case. Pronouns agree with what they stand for in gender and number; their case comes from their own job.</p>
      ${parse('s2')}
      ${en(`“${M.S.s2.en}.” ${AT}`)}
      <p>Three things to see in the rest of 1.1.1:</p>
      <ul>
        <li><b>The relative pronoun</b> ${la('quarum')} is genitive plural feminine because its antecedent is ${la('partes')} (feminine, plural) and in its own clause it means “of which.”</li>
        <li><b>Words left out</b> (ellipsis): ${la('aliam Aquitani')} borrows ${la('incolunt')}; ${la('unam, aliam, tertiam')} all mean ${la('partem')}; ${la('nostra')} means ${la('nostra lingua')}. Latin expects you to supply them.</li>
        <li><b>A relative clause with no stated antecedent</b>: ${la('qui … appellantur')}, “those who are called” (blue bar). The verb ${la('appellantur')} is passive, and with it ${la('Celtae')} and ${la('Galli')} are nominatives in the predicate: called <i>Celts</i>, called <i>Gauls</i>.</li>
      </ul>
      <p>${la('ipsorum lingua … nostra')}: “in their own language … in ours” is the first sign of a writer who never lets you forget who is speaking: a Roman, about other peoples.</p>
      <p>Two pronoun uses the exam likes: a relative at the start of a sentence often means “this” (${la('Qua de causa')}, “for this reason,” 1.1.4), and ${la('se')}/${la('suus')} refer to the subject of their own clause or, in indirect speech, to the speaker.</p>`,
    cam: onRow('s2', 40), lit: 's2c0', look: {}, scene: 's2',
    fig: 'The relative clause in 1.1.1',
  },
  {
    kicker: '1.2', title: 'Verbs: tense, voice and mood', sub: 'Orgetorix persuades the Helvetii',
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], 'Among the Helvetii by far the noblest and the richest was Orgetorix. He, when Marcus Messala and Marcus Piso were consuls, led on by desire for kingship, made a conspiracy of the nobility and persuaded the state to go out from their territory with all their forces: it was very easy, since they surpassed all in courage, to gain control of all Gaul.')}
      ${parse('s3')}
      <ul>
        <li><b>Indicative</b> states a fact: ${la('fuit')}, ${la('fecit')}, ${la('persuasit')} (perfect: a completed action).</li>
        <li><b>Passive</b>: ${la('inductus')} (“led on”) is a perfect passive participle; ${la('appellantur')} is present passive.</li>
        <li><b>Subjunctive</b> in a dependent clause: ${la('ut … exirent')}, an <b>indirect command</b> after ${la('persuasit')}. The command was “go out!”; reported, it becomes “that they go out.”</li>
        <li><b>Deponent</b> verbs look passive but mean active: ${la('potiri')} (“to gain control of”), ${la('conantur')} (“they try,” 1.5.1), ${la('mortuus est')} (“he died,” 1.4.3).</li>
      </ul>
      <p><b>Sequence of tenses:</b> after a past main verb (${la('persuasit')}), the subjunctive is imperfect (${la('exirent')}) for the same time or later, pluperfect for earlier. After a present, it is present or perfect.</p>
      <p>Caesar often uses the <b>historical present</b>: ${la('diem dicunt')}, “they name a day,” for a past event. Translate it as past or present, but keep it consistent.</p>`,
    cam: onRow('s3', 38), lit: 's3c0', look: {}, scene: 's3',
    fig: 'An indirect command: ut … exirent',
  },
  {
    kicker: '1.2', title: 'The Helvetii and their borders', sub: 'the ablative in a description',
    body: `
      <p class="lede">Caesar gives the Helvetii a reason to leave home: their land is boxed in by nature.</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], 'He persuaded them of this the more easily because the Helvetii are confined on every side by the nature of the place: on one side by the river Rhine, very wide and very deep, which separates the Helvetian land from the Germans; on another by the very high Jura mountain, which is between the Sequani and the Helvetii; on the third by Lake Geneva and the river Rhone, which separates our Province from the Helvetii. From these things it happened that they both wandered less widely and could less easily make war on their neighbors; on which account, being men eager for making war, they were afflicted with great resentment.')}
      <p>The figure lights the Helvetii (red), the Rhine on their north and east, and the Rhone flowing out of Lake Geneva at Genava. Their territory, Caesar says, stretched ${H.long} miles long and ${H.wide} wide (${la('milia passuum CCXL … CLXXX')}, 1.2.6): too small, they thought, for their numbers and their glory in war.</p>
      <p>Look at how the description is built: ${la('una ex parte … altera ex parte … tertia')}, “on one side … on another … on the third,” three <b>ablatives of means</b> (${la('flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano')}) with ${la('continentur')}, “they are hemmed in.” Each barrier gets a relative clause (${la('qui … dividit')}) that places it. Prose this orderly is easy to summarize: name the three barriers and the conclusion.</p>
      <p>Then the numbers of their preparations: they burned all ${H.oppida} towns and about ${H.vici} villages so that, with the hope of returning home removed, they would be readier for every danger, and each was ordered to take ${H.months} months’ ground grain from home (1.5.2–3).</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: 'The Helvetii, boxed in',
  },
  {
    kicker: '1.2', title: 'Participles and the ablative absolute', sub: 'a phrase that sets the scene',
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la('-ns, -ntis')}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la('-tus, -a, -um')}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la('portaturi erant')}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}.” ${AT} (Literally: “all things having been prepared for the departure.”)`)}
      <p>${la('omnibus rebus … comparatis')} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la('domum reditionis spe sublata')}, “with the hope of returning home removed” (1.5.3); ${la('regno occupato')}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la('M. Messala et M. Pisone consulibus')}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: 'An ablative absolute in 1.6.3',
  },
  {
    kicker: '1.3', title: 'Indirect statement', sub: 'reporting words and thoughts',
    body: `
      <p class="lede">After a verb of saying, thinking, knowing or perceiving, Latin reports the statement with its subject in the <b>accusative</b> and its verb in the <b>infinitive</b>. English says “that”; Latin has no word for it.</p>
      ${parse('s5')}
      ${en(`“${M.S.s5.en}.” ${AT}`)}
      <p>Orgetorix’s argument (red) depends on ${la('persuasit')}: “(it is) very easy to gain control.” Inside it, ${la('cum … praestarent')} (blue) is a subordinate clause, and in indirect statement every subordinate clause goes into the subjunctive.</p>
      <p>The infinitive’s tense is relative to the main verb:</p>
      <ul>
        <li>present (${la('esse')}): the same time as the main verb: “that it <i>was</i>” after a past verb;</li>
        <li>perfect (${la('fuisse')}, ${la('pulsum esse')}): earlier: “that it <i>had been</i>”;</li>
        <li>future (${la('futurum esse')}, ${la('persuasuros [esse]')}): later: “that they <i>would</i> persuade.”</li>
      </ul>
      <p>For example, the Helvetii ${la('existimabant')} that they ${la('vel persuasuros vel vi coacturos')}: “they thought that they would either persuade (the Allobroges) or force them by violence” (1.6.3). ${la('esse')} is often left out with these participles, as here.</p>
      <p>And watch for ${la('se')}: in indirect statement it means the speaker. In ${la('se suis copiis … regna conciliaturum confirmat')} (1.3.6), ${la('se')} is Orgetorix: “he assures them that he will win kingdoms for them with his own forces.”</p>`,
    cam: onRow('s5', 40), lit: 's5c1', look: {}, scene: 's5',
    fig: 'An indirect statement in 1.2.2',
  },
  {
    kicker: '1.3', title: 'Subjunctive clauses', sub: 'purpose, result, cum, questions and conditions',
    body: `
      <p class="lede">Most subjunctives you meet are in dependent clauses. The word that introduces the clause, and what the main clause says, tell you which kind.</p>
      ${parse('s6')}
      ${en(`“${M.S.s6.en}.” ${AT}`)}
      <ul>
        <li><b>Result</b>: ${la('ut')} (negative ${la('ut non')}) after a word of degree (${la('tam, ita, sic, tantus, adeo')}) or a verb like ${la('fit, accidit')}: ${la('fiebat ut … vagarentur … possent')} (red), “it happened that they wandered … could.”</li>
        <li><b>Purpose</b>: ${la('ut')} or ${la('ne')}, “in order to”: ${la('sementes … facere, ut in itinere copia frumenti suppeteret')}, “to sow crops so that there might be a supply of grain on the march” (1.3.1).</li>
        <li><b>Indirect command</b>: ${la('ut/ne')} after a verb of asking or ordering (the last page).</li>
        <li><b>cum</b> + subjunctive: “when,” “since” or “although”: ${la('Cum civitas … ius suum exsequi conaretur … Orgetorix mortuus est')}, “when the state was trying to enforce its right, Orgetorix died” (1.4.3).</li>
        <li><b>Indirect question</b>: a question word + subjunctive after a verb of asking or knowing.</li>
        <li><b>Conditions</b>: ${la('si')}, ${la('nisi')}. Indicative for facts: ${la('si quod est admissum facinus … idem decernunt')}, “if any crime has been committed, they decide” (6.13.6). Subjunctive for the hypothetical: imperfect for “were … would,” pluperfect for “had … would have.”</li>
      </ul>
      <p>Telling purpose from result: purpose is what someone <i>intends</i> (negative ${la('ne')}); result is what <i>happens</i> (negative ${la('ut non')}), usually set up by a word of degree. In 1.2.4 nobody intended the Helvetii to wander less; it followed from their borders.</p>`,
    cam: onRow('s6', 42), lit: 's6c0', look: {}, scene: 's6',
    fig: 'A result clause in 1.2.4',
  },
  {
    kicker: '1.3', title: 'Gerunds, gerundives and the supine', sub: 'verbs used as nouns and adjectives',
    body: `
      <p class="lede">Latin makes nouns and adjectives from verbs, and Caesar, writing about plans and preparations, uses them on every page.</p>
      ${parse('s7')}
      ${en(`“${M.S.s7.en}.” ${AT}`)}
      <ul>
        <li>The <b>gerund</b> is a verbal noun: ${la('bellandi cupidi')}, “eager <i>for making war</i>” (1.2.5). It has no nominative; English uses “-ing.”</li>
        <li>The <b>gerundive</b> is a verbal adjective, “to be -ed,” that agrees with a noun: ${la('ad eas res conficiendas')} (red), literally “for these things to be accomplished,” in good English “for accomplishing these things.” ${la('ad')} + gerund or gerundive, and ${la('causa')} + genitive, show <b>purpose</b>.</li>
        <li>With ${la('sum')}, the gerundive shows <b>necessity</b>, the <b>passive periphrastic</b>, with the person who must act in the dative: ${la('id sibi contendendum … existimabat')}, “he thought that this had to be striven for by him” (4.17.2), and ${la('concedendum non putabat')}, “he thought it was not to be granted” (1.7.3).</li>
        <li>The <b>supine</b> in ${la('-u')} follows an adjective: ${la('Perfacile factu esse')}, “that it was very easy <i>to do</i>” (1.3.5). (The ${la('-um')} supine shows purpose after a verb of motion.)</li>
      </ul>
      <p>On the exam, the question is often “The case and use of ${la('conficiendas')} is …” or “${la('contendendum')} expresses …”. Name both: gerundive, accusative, with ${la('ad')} for purpose; gerundive with an implied ${la('esse')}, showing obligation.</p>`,
    cam: onRow('s7', 38), lit: 's7c0', look: {}, scene: 's7',
    fig: 'ad eas res conficiendas',
  },
  {
    kicker: '1.4', title: 'Caesar’s bridge over the Rhine', sub: 'reading technical prose: Gallic War 4.17',
    body: `
      <p class="lede">In 55 BCE Caesar decided to cross the Rhine, and not by boat: crossing in boats was neither safe enough, he says, nor fitting for his own dignity or the Roman people’s. So his army built a bridge.</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], 'He set up this plan for the bridge. He joined two posts each a foot and a half thick, sharpened a little at the bottom, measured to the depth of the river, at an interval of two feet from each other. When he had lowered these into the river with machines and driven them in with rams, not straight up like a pile but sloping forward, so that they leaned with the current of the river, he set opposite them two more joined in the same way, at an interval of forty feet from the lower part, turned against the force and rush of the river.')}
      <p>The figure builds it in Caesar’s order. Each <b>pair of posts</b> (${B.beam} feet thick, ${B.pairGap} feet apart) leans with the current; ${B.between} feet downstream the <b>opposing pair</b> leans against it. A <b>crossbeam</b> ${B.trabs} feet thick drops into the gap of each pair, and two <b>braces</b> (${la('fibulae')}, red) lock each end. Then the deck, the slanting <b>buttress piles</b> downstream, and the <b>fenders</b> upstream.</p>
      ${cs(['4.17.7'], 'When these were held apart and bound in the opposite direction, so great was the strength of the work and such the nature of the structure that the greater the force of the water rushing against it, the more tightly the parts were held bound together.')}
      <p>That is the point Caesar wants you to see: the river itself tightens the joints (watch the current rise). The sentence is a <b>result clause</b> (${la('tanta … ut')}) holding a comparison, ${la('quo maior … hoc artius')}: “by how much greater … by so much more tightly.”</p>
      <p>Technical prose asks you to build a picture, piece by piece: list the parts, then the numbers (${la('sesquipedalia')}: 1½ feet; ${la('pedum quadragenum')}: forty feet, distributive). The trestle count and spacing in the figure are drawn, not given. The whole bridge was finished in ${B.days} days from when the timber began to be brought (${la(M.BRIDGE_418)}, 4.18.1).</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: 'The Rhine bridge, 4.17',
  },
  {
    kicker: '1.4', title: 'The Druids, and reading at sight', sub: 'Gallic War 6.13–14: summary and evidence',
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], 'The former take part in divine matters, look after public and private sacrifices, and interpret religious questions; to them a great number of young men flock for the sake of instruction, and they are held in great honor among them. For they decide about almost all disputes, public and private,')}
      ${cs(['6.13.10'], 'At a fixed time of year they sit in a consecrated place in the territory of the Carnutes, a region considered the center of all Gaul. Here all who have disputes come together from everywhere and obey their decrees and judgments.')}
      ${cs(['6.14.3'], 'There they are said to learn by heart a great number of verses. And so some remain in training for twenty years.')}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la('his … omnibus druidibus praeest unus')}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la('ut, cum, qui, si')}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la('magnoque hi sunt apud eos honore')} and ${la('eorumque decretis iudiciisque parent')}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: 'The Druids and the assembly',
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: 'Caesar’s three parts of Gaul: Belgae in the north, Aquitani in the southwest, Celtae (Galli) between. Drawn after his rivers, not surveyed.', facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: 'The Province: Gallia Narbonensis, Roman since the 120s BCE. Caesar calls it “provincia nostra.”', facts: () => [] },
  helvetii: { text: 'The Helvetii, hemmed in by the Rhine, the Jura and Lake Geneva with the Rhone (1.2.3).', facts: () => [['territory', `${H.long} × ${H.wide} Roman miles`], ['towns burned', `${H.oppida}; villages about ${H.vici}`]] },
  rivers: { text: 'The rivers Caesar names as borders, from source to mouth.', facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: 'Genava, where the bridge over the Rhone was cut (1.7.2); the land of the Carnutes, where the Druids meet (6.13.10); the Rhine bridge, probably near Koblenz.', facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `Caesar ${M.S[k].ref}, word by word, in his order. Hover a tile for its grammar.`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: 'The arches join words that agree in gender, number and case, or a verb and the case it governs.', facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [['Latin', M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: 'The Rhine: wide, fast and deep (4.17.2). The water is drawn 18 feet deep; Caesar gives no depth.', facts: () => [['depth drawn', `${B.depth} ft`]] },
  current: { text: 'The current. The posts lean so that the harder it pushes, the tighter the joints hold (4.17.7).', facts: () => [] },
  posts: { text: 'Pairs of posts a foot and a half thick, two feet apart, sharpened at the foot and driven in leaning with the current.', facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: 'The opposing pair, forty feet downstream, leaning against the current.', facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: 'Crossbeams two feet thick, set into the two-foot gap at the top of each pair.', facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: 'Two braces at each end of the crossbeam: they hold the posts apart and the beam fast.', facts: () => [['per crossbeam', '4']] },
  deck: { text: 'The deck: timbers laid lengthwise, then poles and wickerwork (4.17.8).', facts: () => [] },
  buttress: { text: 'Piles driven slantwise on the downstream side, joined to the work, taking the river’s force like a battering ram (4.17.9).', facts: () => [] },
  fenders: { text: 'Fenders a little way upstream, against tree trunks or boats sent to wreck the bridge (4.17.10).', facts: () => [] },
  classes: { text: 'The two classes “who are of some account and honor”: Druids and knights (6.13.1-3).', facts: () => [] },
  druids: { text: 'The Druids: priests, teachers and judges, exempt from war and taxes (6.13.4-6.14.1).', facts: () => [['training', `up to ${M.DRUIDS.years} years`]] },
  knights: { text: 'The knights: the warrior nobility (6.15).', facts: () => [] },
  plebs: { text: '“plebes paene servorum habetur loco”: the common people are held almost as slaves.', facts: () => [] },
  chief: { text: 'One Druid presides over all, with the highest authority (6.13.8).', facts: () => [] },
  assembly: { text: 'Once a year, in the territory of the Carnutes, “considered the center of all Gaul,” the Druids sit in judgment (6.13.10).', facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
