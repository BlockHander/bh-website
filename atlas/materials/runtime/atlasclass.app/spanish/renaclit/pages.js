// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every quotation is public domain and copied from the edition named
// beside it:
//   Lazarillo de Tormes (Burgos, 1554), Project Gutenberg #320: https://www.gutenberg.org/cache/epub/320/pg320.txt
//     (the Alcalá interpolations, in braces there, are left out)
//   Hernán Cortés, Segunda carta de relación (30 October 1520), in Cartas del famoso conquistador Hernán Cortés, pp. 142–144,
//     es.wikisource: Página:13_Cartas_del_Famoso_Conquistador_Hernán_Cortés.pdf/153–155
//   Garcilaso de la Vega, Soneto XXIII, Poesías (ed. T. Navarro Tomás, 1919), es.wikisource:
//     Página:Poesías_de_Garcilaso_de_la_Vega_(1919).pdf/161
// León-Portilla’s Visión de los vencidos (1959) is under copyright: it is described here, never quoted.
import * as M from './model.js';
import { ST, MAP_AT } from './world.js';
import { listen } from '/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an essay, in Spanish as the exam's are written
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const LAZ = '<i>Lazarillo de Tormes</i> (anónimo, 1554)';
export const SONETO = ['En tanto que de rosa y azucena', 'se muestra la color en vuestro gesto,', 'y que vuestro mirar ardiente, honesto,', 'enciende el corazón y lo refrena,', '',
  'y en tanto que el cabello, que en la vena', 'del oro se escogió, con vuelo presto,', 'por el hermoso cuello blanco, enhiesto,', 'el viento mueve, esparce y desordena;', '',
  'coged de vuestra alegre primavera', 'el dulce fruto, antes que el tiempo airado', 'cubra de nieve la hermosa cumbre.', '',
  'Marchitará la rosa el viento helado,', 'todo lo mudará la edad ligera,', 'por no hacer mudanza en su costumbre.'];
const SONETO_SRC = 'Garcilaso de la Vega, Soneto XXIII (escrito antes de 1536; impreso en 1543)';

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'El siglo XVI', sub: 'the picaresque, the conquest and the Renaissance sonnet',
    body: `
      <p class="lede">In 1492 the Catholic Monarchs took Granada and Columbus reached the Caribbean. Over the next century Spain became the center of an empire on both sides of the Atlantic, and its writers found new forms for it: the first picaresque novel, letters from a conqueror to his emperor, and a sonnet in the Italian manner.</p>
      <p>The figure traces the century on the map. Hernán Cortés sailed from Cuba in 1519, founded Veracruz on the Gulf coast and marched inland to Tenochtitlan, the Mexica capital, which fell on 13 August 1521. His <i>Segunda carta de relación</i>, dated 30 October 1520, describes the city for Charles V. In Spain, Garcilaso de la Vega and Juan Boscán took up the eleven-syllable Italian line in 1526; Garcilaso died in 1536, and their poems were printed together in 1543. In 1554 three editions of an anonymous little book appeared, <i>La vida de Lazarillo de Tormes</i>; the Inquisition’s Index banned it in 1559.</p>
      <p>The unit has four required readings. Each one answers the course’s big questions from a different side: who tells the story, who is left out of it, and what time does to people.</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b> (Prólogo; Tratados 1, 2, 3 y 7): a poor boy tells his own life, master by master. Themes: <i>las sociedades en contacto</i>, <i>las relaciones interpersonales</i>.</li>
        <li><b>Hernán Cortés, “Segunda carta de relación”</b>: the conqueror describes Tenochtitlan as an eyewitness. Theme: <i>las sociedades en contacto</i>, <i>la construcción de la realidad</i>.</li>
        <li><b>Miguel León-Portilla, <i>Visión de los vencidos</i></b> (“Los presagios, según los informantes de Sahagún” and “Se ha perdido el pueblo mexica”): the conquest told by the Nahua.</li>
        <li><b>Garcilaso de la Vega, Soneto XXIII</b> (“En tanto que de rosa y azucena”): beauty, youth and time. Theme: <i>el tiempo y el espacio</i>, <i>el carpe diem</i>.</li>
      </ul>
      <p>On the exam, this unit carries more class time than any but the seventeenth century in the CED. Its texts appear in the ${M.EXAM.read}-question reading section, in the ${M.EXAM.listen}-question listening section, and in the free-response questions (each short answer is ${M.EXAM.saq}% of the score, each essay ${M.EXAM.essay}%).</p>`,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: 'Spain, the crossing, Mexico, 1492–1577',
  },
  {
    kicker: '1.C', title: 'Lazarillo: a life told to Vuestra Merced', sub: 'the picaresque, the first-person narrator and the narratario',
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i> is the first <i>novela picaresca</i> (picaresque novel): a <i>pícaro</i>, a poor boy who survives by his wits, tells his own life as he moves from master to master. Each <i>tratado</i> (chapter) is a new master and a new lesson in hunger and deceit.</p>
      ${prose(['Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto.'], `${LAZ}, Prólogo`)}
      <p>Read the frame carefully. The book is a letter. The <i>narrador en primera persona</i> (first-person narrator) is the adult Lázaro, now a town crier in Toledo. He writes to a powerful reader, <i>Vuestra Merced</i> (“Your Grace”), who has asked him to explain “el caso” (the case, the affair). Vuestra Merced is the <i>narratario</i> (narratee): the person inside the fiction to whom the story is told. So Lázaro starts “por el principio”, with his birth in the river Tormes, to explain how he got where he is.</p>
      <p>That frame makes him a <i>narrador no fidedigno</i> (unreliable narrator). He chooses what to tell, and he has a reason to look good. He calls himself one of those who, with Fortune against them, “con fuerza y maña remando, salieron a buen puerto”. The reader will soon judge the port he reached for himself.</p>
      <p>The figure shows the road: the seven masters, the four the CED requires standing forward (the blind man, the priest, the squire, and in the seventh tratado the constable and the archpriest), and at the end the grown Lázaro writing to Vuestra Merced. He is an <i>antihéroe</i> (antihero): a protagonist with no nobility, no lineage and no honor, which in 1554 was itself a jab at a society obsessed with <i>honra</i> and <i>limpieza de sangre</i>.</p>
      ${essay('Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.')}`,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: 'The road of masters, and the letter',
  },
  {
    kicker: '1.E', title: 'Tratado 1: the blind man', sub: 'the stone bull, the jar of wine, the post: an education in deceit',
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(['Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”',
        'Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.',
        'Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba.'], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay('Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.')}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: 'Three blows: the bull, the jar, the post',
  },
  {
    kicker: '2.B', title: 'Tratados 2 and 3: hunger and honra', sub: 'the priest’s locked chest and the squire’s empty house',
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(['¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!'], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay('El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.')}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: 'A locked chest; a cape over an empty house',
  },
  {
    kicker: '1.F', title: 'Tratado 7: the summit of good fortune', sub: 'the caso, and the irony of the ending',
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(['Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna.'], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay('La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.')}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: 'His fortune as told; his honor as judged',
  },
  {
    kicker: '2.E', title: 'Cortés describes Tenochtitlan', sub: 'the narrador testigo, enumeración and polisíndeton',
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(['Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas.'],
        'Hernán Cortés, “Segunda carta de relación” (1520)')}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay('La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.')}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: 'Temixtitan in the salt lake',
  },
  {
    kicker: '1.D', title: 'Visión de los vencidos', sub: 'the conquest told by the conquered',
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay('Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.')}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: 'Eight omens round the temple; the city falls',
  },
  {
    kicker: '1.C', title: 'Garcilaso, Soneto XXIII', sub: 'carpe diem in fourteen endecasílabos',
    body: `
      <p class="lede">Garcilaso de la Vega, soldier and courtier of Charles V, brought the Italian sonnet into Spanish. Soneto XXIII is a <i>carpe diem</i> poem: enjoy your youth before time takes it.</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: 'Escucha el poema', kind: 'reading', plays: 2 })}
      <p><b>The form.</b> A <i>soneto</i> has ${M.SONNET.lines} lines in two <i>cuartetos</i> (quatrains) and two <i>tercetos</i> (tercets), each line an <i>endecasílabo</i>, eleven syllables. Count line 1 as the figure does: en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na. “sa y” is one syllable by <i>sinalefa</i> (synalepha, two vowels across words read as one), and the stresses fall on the ${M.STRESS[0]}th and ${M.STRESS[1]}th syllables. The <i>rima consonante</i> (full rhyme) runs ABBA ABBA CDE DCE: <i>azucena, refrena, vena, desordena</i>; <i>gesto, honesto, presto, enhiesto</i>.</p>
      <p><b>The argument.</b> The two quatrains are one long “en tanto que” clause, <i>anáfora</i> (anaphora): while your face shows rose and lily, while the wind tosses your golden hair… Only in line 9 does the main verb arrive, an imperative: “coged de vuestra alegre primavera / el dulce fruto”. The tercets then turn to what time will do: “el tiempo airado” will cover “de nieve la hermosa cumbre” (white hair on the head), and “Marchitará la rosa el viento helado”.</p>
      <p><b>The images.</b> The <i>cromatismo</i> (play of colour) of the Renaissance ideal of beauty, rose and lily (red cheeks, white skin), gold hair, a white neck, is undone by winter’s white snow. The <i>metáforas</i> make a life a year: spring, fruit, snow. The last line closes in a paradox: age changes everything “por no hacer mudanza en su costumbre”, so the one thing that never changes is change. Note the <i>hipérbaton</i> (inverted word order) of “el cabello, que en la vena / del oro se escogió”: hair chosen from the vein of gold.</p>
      ${essay('Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.')}`,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: 'Fourteen lines, five rhymes, one rose',
  },
  {
    kicker: '4.B', title: 'Text and art: the Renaissance ideal', sub: 'Garcilaso beside Botticelli’s Venus, as the second short answer asks',
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay('Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.')}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: 'Venus and the sonnet, feature by feature',
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: 'Spain under Charles V (king from 1516, emperor from 1519): the crown that sent the ships and read the letters.', facts: () => [['Granada taken', '1492'], ['Charles V', 'king 1516; emperor 1519']] },
  mexico: { text: 'The lands of the Mexica empire and its neighbours, conquered between 1519 and 1521 and named New Spain.', facts: () => [['capital', 'Tenochtitlan'], ['fell', '13 August 1521']] },
  route: { text: 'From Seville to the Caribbean; from Cuba to Veracruz in 1519; inland to Tenochtitlan.', facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: 'The chapter’s places: Lázaro’s Salamanca and Toledo; Cortés’s Veracruz and Tenochtitlan.', facts: () => M.PLACES.map(p => [p.name, `${Math.abs(p.lat)}° N`]) },
  century: { text: 'The century’s dates, from Granada to Sahagún’s Book XII.', facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: 'Seven tratados, seven masters: the shape of the picaresque, a life told as a series of services.', facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: 'The CED requires tratados 1, 2, 3 and 7, besides the prologue.', facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: 'Lázaro, born in the river Tormes; his father arrested when the boy was eight.', facts: s => [['now with', M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: 'The prologue’s last paragraph: he writes because Vuestra Merced asked about “el caso”.', facts: () => [['narrador', 'en primera persona; no fidedigno'], ['narratario', 'Vuestra Merced']] },
  vm: { text: 'Vuestra Merced, the narratario: a reader of rank, perhaps a friend of the archpriest, to whom the whole book is addressed.', facts: () => [['asks about', '“el caso”']] },
  bull: { text: 'The stone bull at the bridge of Salamanca: the blind man’s first lesson, “un punto más que el diablo”.', facts: () => [['blow 1', 'el ciego → Lázaro']] },
  jar: { text: 'The jar of wine: a straw, then a hole stopped with wax; then “aquel dulce y amargo jarro” breaks the boy’s teeth.', facts: () => [['blow 2', 'el ciego → Lázaro']] },
  post: { text: 'The post at Escalona: Lázaro sets the blind man to jump a stream into a stone pillar, and runs.', facts: () => [['blow 3', 'Lázaro → el ciego']] },
  ciego: { text: 'The blind beggar: cruel, cunning, and, Lázaro admits, the one who taught him to live.', facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: 'Lázaro as a boy, waking from innocence: “me cumple avivar el ojo y avisar, pues solo soy”.', facts: () => [['learns', 'deceit']] },
  arcaz: { text: 'The arcaz, where the priest of Maqueda locks the offering bread; Lázaro gets in with a key from a tinker.', facts: () => [['his ration', `one onion every ${M.ONION_DAYS} days`]] },
  clerigo: { text: 'The priest of Maqueda: “toda la laceria del mundo estaba encerrada en éste”.', facts: () => [['satire of', 'the clergy’s avarice']] },
  escudero: { text: 'The squire: good clothes, a sword, and nothing to eat; the servant begs to feed the master.', facts: () => [['days without food', `${M.SQUIRE_DAYS}`], ['lives for', '“la negra que llaman honra”']] },
  told: { text: 'His fortune as Lázaro tells it, rising to “la cumbre de toda buena fortuna” (a picture, not a measurement).', facts: () => [['at the top', 'pregonero de Toledo']] },
  judged: { text: 'His honour as the reader judges it, falling as the price of the summit grows.', facts: () => [['the caso', 'his wife and the archpriest']] },
  lake: { text: 'The salt lake (Texcoco) in which the city stands; a fresh lake joins it to the south.', facts: () => [['to the shore', `${M.CITY.leagues} leagues`]] },
  city: { text: 'Temixtitan as Cortés describes it: “tan grande… como Sevilla y Córdoba”, streets half land and half water.', facts: () => [['compared with', 'Sevilla y Córdoba']] },
  templo: { text: 'The Templo Mayor at the city’s centre.', facts: () => [['gods', 'Huitzilopochtli and Tláloc']] },
  causeways: { text: '“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”', facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: 'The great market plaza, generally identified with Tlatelolco; Cortés lists its goods in a long enumeración.', facts: s => [['size', `${M.CITY.salamancas} × Salamanca`], ['people a day', `> ${M.CITY.souls.toLocaleString('en-US')}`], ['listed so far', `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: 'Salamanca, twice over: the measure Cortés gives a Spanish reader for the plaza.', facts: () => [['why', 'the unknown made familiar']] },
  canoes: { text: 'Canoes on the lake and the canals: “por la cual andan en sus canoas”.', facts: () => [['streets', 'half land, half water']] },
  cortes: { text: 'Cortés, the narrador testigo, writing to his narratario, Charles V.', facts: () => [['letter', 'second, 30 October 1520']] },
  temple: { text: 'Tenochtitlan as the Nahua informants remembered it, and its fall in 1521.', facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: 'The eight omens of Book XII, chapter 1, as Visión de los vencidos presents them (described, not quoted).', facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `${k} of 8`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: 'Soneto XXIII as fourteen bars: two cuartetos, two tercetos. Red the A rhyme, blue the B.', facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: 'The rhymes tied line to line: ABBA ABBA CDE DCE, consonant rhyme throughout.', facts: () => [['A', '-ena'], ['B', '-esto'], ['C D E', '-era, -ado, -umbre']] },
  line1: { text: 'Line 1 counted out: eleven syllables, “sa y” joined by sinalefa, stresses on 6 and 10.', facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: 'The rose that the cold wind will wither, and the snow that will cover “la hermosa cumbre”.', facts: () => [['metaphor', 'youth as spring; age as winter']] },
  painting: { text: `Botticelli, El nacimiento de Venus (${M.VENUS.year}), described: Venus on a shell, Zephyr’s wind, falling roses.`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: 'Zephyr, the west wind, and the roses he scatters: the wind and flowers the sonnet shares.', facts: () => [['in the sonnet', '“el viento mueve, esparce y desordena”']] },
  sonnet2: { text: 'Soneto XXIII again, its three shared lines marked red.', facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
