// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const stanzas = (ls, n) => ls.flatMap((l, i) => i && i % n === 0 ? ['', l] : [l]);
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const [ROM, REAL, NAT] = M.PERIODS;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'La literatura romántica, realista y naturalista', sub: 'the storm, the swallows and the red stockings',
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: 'A century of Spanish literature',
  },
  {
    kicker: '2.C', title: 'Romanticism and the sublime', sub: 'the self, freedom, and nature that mirrors the soul',
    body: `
      <p class="lede">Romantic writing begins with a person who feels intensely and says “yo”. Nature is no longer a calm, ordered backdrop; it is wild, vast and full of meaning, and it echoes the speaker’s emotions.</p>
      <p>The features to recognize in a Romantic text:</p>
      <ul>
        <li><b>El yo</b>: a first-person poetic voice (<i>voz poética</i>) whose emotions are the subject.</li>
        <li><b>La naturaleza</b>: storms, seas, ruins, night. Nature is often personified (<i>prosopopeya</i>) and mirrors the speaker’s inner state.</li>
        <li><b>Lo sublime</b> (the sublime): beauty mixed with terror, a power so great that it overwhelms and lifts the viewer at once.</li>
        <li><b>La libertad</b>: freedom from rules, society and form; the rebel, the outlaw, the exile.</li>
        <li><b>Exclamaciones</b> and rhetorical questions: emotion breaks into the syntax.</li>
      </ul>
      <p>The figure shows the pattern in Heredia’s poem. The blue figure is the poetic voice. The storm comes, darkens the sun and drowns the land, and the speaker does not hide: he rises toward it. The same idea is in the painting the course pairs with this poem, Caspar David Friedrich’s <i>El caminante sobre el mar de nubes</i> (about 1818), where a lone man stands on a peak above a sea of fog.</p>
      <p>On the exam, a Romantic text is often set beside a later one. Ask: is the speaker’s feeling the subject (Romantic), or is the world observed from outside (realist)?</p>`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: 'The self before the storm',
  },
  {
    kicker: '1.C', title: 'Heredia, “En una tempestad”', sub: 'apostrophe, personification, and a voice that rises',
    body: `
      <p class="lede">The poem follows a tropical hurricane from its first breath to its full fury, and the speaker’s feeling grows with it, from awe to ecstasy to tears of worship.</p>
      ${poem(M.TEMPESTAD_1, 'José María Heredia, “En una tempestad” (1822), first stanza')}
      <p>It opens with an <b><i>apóstrofe</i></b> (apostrophe): the speaker speaks directly to the hurricane, “Huracán, huracán”, as to a person who can hear. Throughout, <b><i>prosopopeya</i></b> (personification) turns the storm into a being: a “Gigante de los aires” with a “manto aterrador y majestoso”, whose arms reach “de monte a monte”. The sun, too, trembles and “vela en triste vapor su faz gloriosa”.</p>
      <p>The storm is also God’s chariot: “En las nubes retumba despeñado / El carro del Señor”. The bull that “llama la tempestad con sus bramidos” and the birds that “tiemblan y se esconden” show two answers to it: defiance and fear. The speaker chooses neither. In the last stanza he forgets the “mundo vil y miserable” and is lifted:</p>
      ${poem(M.TEMPESTAD_8, 'José María Heredia, “En una tempestad” (1822), last stanza')}
      <p>The form suits the content. The poem is a <i>silva</i>, lines of seven and eleven syllables (<i>heptasílabos</i> and <i>endecasílabos</i>) mixed freely, in verse paragraphs of unequal length, what the course calls a <i>poema no estrófico</i>. The lines lengthen and break like gusts. <b><i>Exclamaciones</i></b> and questions (“¿Al toro no miráis?”, “¿No le veis?”) pull the reader into the scene.</p>
      <p>The course lists the poem under the themes <i>la naturaleza y el ambiente</i>, <i>el individuo en su entorno</i> and <i>el tiempo y el espacio</i>. The 2025 exam’s text-comparison essay set a fragment of it beside Rubén Darío’s “Lo fatal”, on the theme of introspection.</p>
      ${essay('Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.')}`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: 'The hurricane and the poet',
  },
  {
    kicker: '1.C', title: 'Bécquer, Rima LIII', sub: 'parallelism, anaphora and the pie quebrado',
    body: `
      <p class="lede">A lover speaks to the woman who has left him. Everything else will come back, he says: the swallows, the honeysuckle, even words of love. What they shared will not.</p>
      ${poem(stanzas(M.RIMA, 4), 'Gustavo Adolfo Bécquer, Rima LIII, <i>Rimas</i> (1871)')}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: 'Escucha el poema', kind: 'reading', plays: 2 })}
      <p>The structure is a <b><i>paralelismo</i></b> (parallelism) in three pairs, as the figure ties them. Stanzas 1, 3 and 5 begin with the same word, “Volverán” (<b><i>anáfora</i></b>, anaphora), and promise that nature and love return. Stanzas 2, 4 and 6 begin “Pero aquellas…” and close “¡no volverán!”: the particular swallows that “aprendieron nuestros nombres”, the dew “como lágrimas del día”. The last pair turns from nature to people: someone may love her again, but “¡Así no te querrán!”</p>
      <p>The meter is the <b><i>pie quebrado</i></b> (“broken foot”): three long lines, then a short one. The first three lines of each stanza are <i>endecasílabos</i> (${M.METER.long} syllables); the fourth is a <i>heptasílabo</i> (${M.METER.short}). Count “Jugando llamarán”: ${M.SHORT_SYL.join('-')} is ${M.SHORT_SYL.length} written syllables, and a line ending on a stressed syllable (<i>aguda</i>, “llamarán”) counts one more, ${M.METER.short}. The short line falls like a sigh. The even lines share an <i>asonancia</i> in á (colgar, llamarán; contemplar, volverán), all of them stressed at the end.</p>
      <p>Bécquer also uses <b><i>hipérbaton</i></b> (inverted word order: “De tu jardín las tapias a escalar”), <b><i>encabalgamiento</i></b> (enjambment: “que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”) and the dramatic pauses of “Esas… ¡no volverán!”</p>
      ${essay('El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.')}`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: 'What returns, and what will not',
  },
  {
    kicker: '2.E', title: 'Realism and Naturalism', sub: 'the world observed, and the forces that shape a life',
    body: `
      <p class="lede">After mid-century, prose takes over. The realist novelist describes ordinary life in a specific place with exact detail, as if holding up a mirror. The naturalist goes further and treats the character almost as a case study.</p>
      <ul>
        <li><b>Realismo</b>: everyday settings, middle-class and working people, careful description (<i>descripción</i>), believable dialogue, an <i>narrador omnisciente</i> (omniscient narrator) who knows and judges.</li>
        <li><b>Naturalismo</b>: influenced by Émile Zola, it shows people shaped, even trapped, by <i>la herencia</i> (heredity) and <i>el medio</i> (environment): poverty, hard labour, violence, illness. Its descriptions dwell on the harsh and the ugly.</li>
        <li><b>Regionalismo</b>: many Spanish realists set their stories in one region and let its speech in (<i>regionalismos</i>). Pardo Bazán writes about her own Galicia.</li>
      </ul>
      <p>The figure shows the naturalist’s picture of a person: a red figure in a village, pressed on by blue forces, ${M.FORCES.map(f => f.es).join(', ')}. The character still chooses, but within narrow walls.</p>
      <p>Pardo Bazán, a devout Catholic, did not accept Zola’s full determinism; in <i>La cuestión palpitante</i> (${M.CUESTION}) she defended the method of observation while keeping free will. Her stories still show how much the setting decides.</p>
      <p>For the exam (relating a text to its historical and social context): when a passage dwells on poverty, work, money and brutal detail, and its narrator watches from above, think <i>realismo</i> or <i>naturalismo</i>.</p>`,
    cam: { target: [ST.medio, 1.4, 0], az: -10, el: 30, dist: 32 }, lit: 'fuerzas', look: {}, scene: 'medio',
    fig: 'A life inside its forces',
  },
  {
    kicker: '1.B', title: 'Pardo Bazán, “Las medias rojas”', sub: 'a symbol, a blow, and a closed door',
    body: `
      <p class="lede">Ildara, a young Galician peasant, plans to emigrate to America. Her father, tío Clodio, notices she is wearing red stockings and guesses where the money came from.</p>
      ${prose(['Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…'],
        'Emilia Pardo Bazán, “Las medias rojas” (1914)')}
      <p>The stockings are the story’s <b>symbol</b>. Red against the mud and smoke, they stand for vanity, youth, the city and America: the wider life Ildara wants. They were bought with the five pesos “de señal” the emigration agent (<i>el gancho</i>) advanced her. Note the word “aprisionada”: even the stocking holds her leg prisoner.</p>
      <p>The father beats her, with the rage of a man who would rather see her dead “antes que verla marchar, dejándole a él solo”. One blow detaches her retina. The ending is cold and exact: “Y nunca más el barco la recibió en sus concavidades”, because “Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>The CED’s terms at work here:</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>: the narrator enters both minds, Ildara’s dream of a land “donde el oro rueda por las calles” and the father’s fear of being left alone, and reports the violence without comment.</li>
        <li><b><i>Diálogo</i></b> with <b><i>regionalismos</i></b>: “¿Qué novidá es ésa?”, “la hirmán del abade”, “no se las debo a ninguén”, Galician words in Spanish speech.</li>
        <li><b><i>Ambiente</i></b> and <b><i>atmósfera</i></b>: wet wood, acrid smoke, the black pot; <b><i>prosopopeya</i></b> in the flame “lamedora de la negra panza del pote”.</li>
        <li><b><i>Sinestesia</i></b>: after the blow she sees “miles de puntos brillantes … sobre un negro terciopeloso”, light and touch mixed.</li>
      </ul>
      <p>Its themes in the course are <i>la construcción del género</i> (a daughter as her father’s labour, a woman’s body as her only capital) and <i>las divisiones socioeconómicas</i>.</p>
      ${essay('En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.')}`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: 'The red stockings',
  },
  {
    kicker: '2.E', title: 'Galicia and the ships to America', sub: 'the context behind the story',
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: 'Out of Galicia',
  },
  {
    kicker: '3.A', title: 'Writing the text comparison', sub: 'one required text, one new one, a theme and a device in each',
    body: `
      <p class="lede">Question 4 of the exam is the text comparison essay: ${M.EXAM.q4Min} minutes, ${M.EXAM.q4Points} points (content and language, 1–5 each), written in Spanish. One text is on the required list; the other is new to you.</p>
      <p>Suppose the prompt reads: <i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, 'José de Espronceda, “Canción del pirata” (1835), the refrain')}
      <p>Plan in three steps, as the figure builds:</p>
      <ol>
        <li><b>A device in Text 1</b> (red): the <i>apóstrofe</i> “¡Sublime tempestad!” makes the storm a presence the speaker addresses and joins; he rises “al trono del Señor”.</li>
        <li><b>A device in Text 2</b> (blue): the <i>anáfora</i> “Que es mi … / Que es mi …” and the list (<i>enumeración</i>) of the pirate’s possessions: ship, freedom, force, wind, sea. He owns nothing but nature and liberty.</li>
        <li><b>The comparison</b>: both are Romantic: the self finds its true home in wild nature, against society (“mundo vil” in Heredia; no law but “la fuerza y el viento” in Espronceda). The difference: Heredia’s freedom is religious ecstasy; Espronceda’s is rebellion against every law.</li>
      </ol>
      <p>What earns the top content score (5): an explicit comparison, with relevant examples from both texts, analysing at least one device in each, organized around a thesis. Describing each poem in turn without comparing them stays at 3.</p>
      ${essay('Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.')}`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: 'Two texts, one theme',
  },
];

export const PLATES = {
  places: { text: 'Where the three writers lived and wrote: the Caribbean and Mexico, Andalusia and Madrid, Galicia.', facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: 'The three movements, with approximate dates: they overlap, and a single writer can belong to more than one.', facts: () => M.PERIODS.map(p => [p.name, `about ${p.a}–${p.b}`]) },
  works: { text: 'The three required works of the unit, by date of first publication.', facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: 'The land, the hills, the bull that bellows at the storm and the birds that hide from it.', facts: () => [['the bull', 'defiance'], ['the birds', 'fear']] },
  sky: { text: 'The sun, veiled: “Luz fúnebre y sombría, / Que no es noche ni día”.', facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: 'The hurricane, addressed and personified: a giant with a cloak and arms, God’s chariot in the clouds.', facts: () => [['devices', 'apóstrofe, prosopopeya'], ['form', `a silva of ${M.STORM_LINES} lines`]] },
  poeta: { text: 'The poetic voice: not afraid but exalted, lifted “al trono del Señor”, weeping as he worships.', facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: 'Rima LIII as six quatrains: each “Volverán” stanza answered by a “Pero aquellas” stanza.', facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: 'The parallel: what returns (blue) and what will not (red), three times.', facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', 'words of love']] },
  meter: { text: 'Each stanza: three endecasílabos and a heptasílabo, the pie quebrado. An aguda ending counts one syllable more.', facts: () => [['long line', `${M.METER.long}`], ['short line', `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', 'asonante in á, even lines']] },
  golondrinas: { text: 'The swallows come back every spring; “aquellas”, the ones that knew the lovers’ names, never will.', facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: 'The milieu, observed as it is: the realist’s subject.', facts: () => [['method', 'observation, detail']] },
  persona: { text: 'The naturalist’s character, shaped by what presses on it.', facts: () => [['free?', 'within narrow limits']] },
  fuerzas: { text: 'The forces of naturalism.', facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: 'The kitchen: wet wood, acrid smoke, the black pot. The setting tells the poverty.', facts: () => [['atmósfera', 'smoke, damp, dark']] },
  ildara: { text: 'Ildara: young, pretty, saving herself for the ship. The red stockings give her away.', facts: s => [['the stockings', `from the ${M.PESOS} pesos “de señal”`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? 'blinded in one eye' : 'planning to leave']] },
  clodio: { text: 'Tío Clodio: a widower who farms rented land and would rather maim his daughter than be left alone.', facts: () => [['he says', '“¡Cluecas andan las gallinas que no ponen!”']] },
  barco: { text: 'The ship to America: it takes only the healthy.', facts: () => [['condition', '“sanos, válidos”']] },
  galicia: { text: 'Galicia, the northwest corner of Spain: small rented farms and the sea toward America.', facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: 'The routes of the emigrant ships to Cuba and Argentina.', facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: 'The emigrants (a picture, not a count): young people leaving the parishes of Galicia.', facts: () => [['who', 'the able-bodied']] },
  quedada: { text: 'Ildara stays: the story’s ending, set against a whole generation that left.', facts: () => [['why', 'a detached retina']] },
  heredia: { text: 'Text 1, required: the last stanza of “En una tempestad”. Red: the apostrophe and the speaker’s rise.', facts: () => [['device', 'apóstrofe'], ['freedom as', 'union with God']] },
  espronceda: { text: 'Text 2, not on the list: the refrain of “Canción del pirata”. Blue: the anaphora.', facts: () => [['device', 'anáfora, enumeración'], ['freedom as', 'rebellion']] },
  tema: { text: 'The theme the two texts share, built from a device in each: the comparison is the essay.', facts: () => [['score', `content 1–5 + language 1–5 = ${M.EXAM.q4Points}`]] },
};
