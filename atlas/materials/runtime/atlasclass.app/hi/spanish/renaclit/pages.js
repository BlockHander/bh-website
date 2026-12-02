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
import { listen } from '/hi/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an essay, in Spanish as the exam's are written
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const LAZ = "<i>Lazarillo de Tormes</i> (anónimo, 1554)";
export const SONETO = ["En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "enciende el corazón y lo refrena,", '',
  "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto,", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena;", '',
  "coged de vuestra alegre primavera", "el dulce fruto, antes que el tiempo airado", "cubra de nieve la hermosa cumbre.", '',
  "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera,", "por no hacer mudanza en su costumbre."];
const SONETO_SRC = "Garcilaso de la Vega, Soneto XXIII (escrito antes de 1536; impreso en 1543)";

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "El siglo XVI", sub: "पिकारेस्क, विजय और पुनर्जागरण का सॉनेट",
    body: `
      <p class="lede">1492 में कैथोलिक सम्राटों ने ग्रेनाडा ले लिया और कोलंबस कैरिबियन पहुँचा। अगली सदी में स्पेन अटलांटिक के दोनों ओर फैले एक साम्राज्य का केंद्र बन गया, और उसके लेखकों ने उसके लिए नए रूप खोजे: पहला पिकारेस्क उपन्यास, एक विजेता के अपने सम्राट को पत्र, और इतालवी ढंग का एक सॉनेट।</p>
      <p>आकृति नक़्शे पर सदी का पथ खींचती है। एरनान कोर्तेस 1519 में क्यूबा से रवाना हुआ, खाड़ी तट पर वेराक्रूस बसाया और भीतर की ओर तेनोचतित्लान, मेशिका राजधानी, तक बढ़ा, जो 13 अगस्त 1521 को गिर गई। उसकी <i>Segunda carta de relación</i>, 30 अक्टूबर 1520 की तारीख़ की, चार्ल्स पंचम के लिए शहर का वर्णन करती है। स्पेन में गारसिलासो दे ला वेगा और खुआन बोस्कान ने 1526 में ग्यारह अक्षरों वाली इतालवी पंक्ति अपनाई; गारसिलासो 1536 में मरा, और उनकी कविताएँ 1543 में साथ छपीं। 1554 में एक अज्ञात लेखक की छोटी किताब की तीन आवृत्तियाँ आईं, <i>La vida de Lazarillo de Tormes</i>; इंक्विज़िशन की सूची ने 1559 में उस पर रोक लगा दी।</p>
      <p>इकाई में चार अनिवार्य पाठ हैं। हर एक पाठ्यक्रम के बड़े प्रश्नों का उत्तर अलग तरफ़ से देता है: कहानी कौन सुनाता है, उसमें किसे छोड़ दिया गया है, और समय लोगों के साथ क्या करता है।</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b> (Prólogo; Tratados 1, 2, 3 y 7): एक ग़रीब लड़का अपना जीवन स्वामी-दर-स्वामी सुनाता है। विषय: <i>las sociedades en contacto</i>, <i>las relaciones interpersonales</i>।</li>
        <li><b>एरनान कोर्तेस, “Segunda carta de relación”</b>: विजेता तेनोचतित्लान का वर्णन एक प्रत्यक्षदर्शी के रूप में करता है। विषय: <i>las sociedades en contacto</i>, <i>la construcción de la realidad</i>।</li>
        <li><b>मिगेल लेओन-पोर्तिया, <i>Visión de los vencidos</i></b> (“Los presagios, según los informantes de Sahagún” और “Se ha perdido el pueblo mexica”): नाहुआ लोगों की ज़ुबानी विजय।</li>
        <li><b>गारसिलासो दे ला वेगा, Soneto XXIII</b> (“En tanto que de rosa y azucena”): सुंदरता, यौवन और समय। विषय: <i>el tiempo y el espacio</i>, <i>el carpe diem</i>।</li>
      </ul>
      <p>परीक्षा में, यह इकाई CED में सत्रहवीं सदी को छोड़कर किसी भी इकाई से ज़्यादा कक्षा-समय लेती है। इसके पाठ ${M.EXAM.read} प्रश्नों वाले पठन खंड में, ${M.EXAM.listen} प्रश्नों वाले श्रवण खंड में, और मुक्त-उत्तर प्रश्नों में आते हैं (हर छोटा उत्तर अंकों का ${M.EXAM.saq}% और हर निबंध ${M.EXAM.essay}% है)।</p>
      `,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "स्पेन, समुद्र-पार, मेक्सिको, 1492–1577",
  },
  {
    kicker: "1.C", title: "Lazarillo: Vuestra Merced को सुनाया गया जीवन", sub: "पिकारेस्क, प्रथम-पुरुष कथावाचक और narratario",
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i> पहला <i>novela picaresca</i> (पिकारेस्क उपन्यास) है: एक <i>pícaro</i>, एक ग़रीब लड़का जो अपनी चतुराई से जीता है, स्वामी से स्वामी तक जाते हुए अपना जीवन सुनाता है। हर <i>tratado</i> (अध्याय) एक नया स्वामी और भूख व छल का एक नया सबक़ है।</p>
      ${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
      <p>ढाँचे को ध्यान से पढ़िए। किताब एक पत्र है। <i>narrador en primera persona</i> (प्रथम-पुरुष कथावाचक) वयस्क लासारो है, जो अब तोलेदो में मुनादी करने वाला है। वह एक ताकतवर पाठक, <i>Vuestra Merced</i> (“आपकी कृपा”), को लिखता है, जिसने उससे “el caso” (मामला, प्रसंग) समझाने को कहा है। Vuestra Merced <i>narratario</i> है: कथा के भीतर का वह व्यक्ति जिसे कहानी सुनाई जाती है। इसलिए लासारो “por el principio” शुरू करता है, तोरमेस नदी में अपने जन्म से, यह समझाने के लिए कि वह यहाँ तक कैसे पहुँचा।</p>
      <p>यह ढाँचा उसे <i>narrador no fidedigno</i> (अविश्वसनीय कथावाचक) बना देता है। वह चुनता है कि क्या बताना है, और उसके पास अच्छा दिखने की वजह है। वह ख़ुद को उन लोगों में गिनता है जो भाग्य के विरुद्ध होने पर भी “con fuerza y maña remando, salieron a buen puerto”। पाठक जल्द ही उस बंदरगाह को आँकेगा जहाँ वह ख़ुद पहुँचा।</p>
      <p>आकृति सड़क दिखाती है: सात स्वामी, उनमें से CED के लिए ज़रूरी चार आगे खड़े हैं (अंधा आदमी, पादरी, escudero, और सातवें tratado में सिपाही व प्रधान पादरी), और अंत में बड़ा हो चुका लासारो जो Vuestra Merced को लिख रहा है। वह एक <i>antihéroe</i> (प्रतिनायक) है: बिना कुलीनता, बिना वंश और बिना इज़्ज़त का नायक, जो 1554 में अपने आप में <i>honra</i> और <i>limpieza de sangre</i> पर मोहित समाज पर एक तंज़ था।</p>
      ${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}
      `,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "स्वामियों की सड़क, और पत्र",
  },
  {
    kicker: "1.E", title: "Tratado 1: अंधा आदमी", sub: "पत्थर का बैल, शराब की सुराही, खंभा: छल की एक पढ़ाई",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "तीन प्रहार: बैल, सुराही, खंभा",
  },
  {
    kicker: "2.B", title: "Tratados 2 और 3: भूख और honra", sub: "पादरी की ताले वाली संदूक और escudero का ख़ाली घर",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "एक ताले वाली संदूक; एक ख़ाली घर पर लबादा",
  },
  {
    kicker: "1.F", title: "Tratado 7: सौभाग्य का शिखर", sub: "caso, और अंत की विडंबना",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "उसकी क़िस्मत जैसी सुनाई गई; उसकी इज़्ज़त जैसी आँकी गई",
  },
  {
    kicker: "2.E", title: "कोर्तेस तेनोचतित्लान का वर्णन करता है", sub: "narrador testigo, enumeración और polisíndeton",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "खारी झील में Temixtitan",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "पराजितों की ज़ुबानी विजय",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "मंदिर के चारों ओर आठ अपशकुन; शहर गिरता है",
  },
  {
    kicker: "1.C", title: "गार्सिलासो, Soneto XXIII", sub: "चौदह endecasílabos में carpe diem",
    body: `
      <p class="lede">गारसिलासो दे ला वेगा, चार्ल्स पंचम का सैनिक और दरबारी, इतालवी सॉनेट को स्पेनिश में लाया। Soneto XXIII एक <i>carpe diem</i> कविता है: अपने यौवन का आनंद लीजिए इससे पहले कि समय उसे छीन ले।</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p><b>रूप।</b> एक <i>soneto</i> में ${M.SONNET.lines} पंक्तियाँ होती हैं, दो <i>cuartetos</i> (चतुष्पदी) और दो <i>tercetos</i> (त्रिपदी) में, हर पंक्ति एक <i>endecasílabo</i>, ग्यारह अक्षर की। पंक्ति 1 को वैसे गिनिए जैसे आकृति गिनती है: en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na। “sa y” <i>sinalefa</i> (सिनेलेफ़ा, शब्दों के आर-पार दो स्वर एक पढ़े जाते हैं) से एक अक्षर है, और बलाघात ${M.STRESS[0]}वें और ${M.STRESS[1]}वें अक्षर पर पड़ते हैं। <i>rima consonante</i> (पूर्ण तुक) ABBA ABBA CDE DCE चलती है: <i>azucena, refrena, vena, desordena</i>; <i>gesto, honesto, presto, enhiesto</i>।</p>
      <p><b>तर्क।</b> दोनों चतुष्पदियाँ एक लंबा “en tanto que” उपवाक्य हैं, <i>anáfora</i> (पुनरावृत्ति अलंकार): जब तक तुम्हारे चेहरे पर गुलाब और कुमुदिनी दिखती है, जब तक हवा तुम्हारे सुनहरे बालों को उड़ाती है… पंक्ति 9 में ही मुख्य क्रिया आती है, एक आज्ञार्थक: “coged de vuestra alegre primavera / el dulce fruto”। फिर त्रिपदियाँ मुड़कर बताती हैं कि समय क्या करेगा: “el tiempo airado” “de nieve la hermosa cumbre” (सिर पर सफ़ेद बाल) को ढँक देगा, और “Marchitará la rosa el viento helado”।</p>
      <p><b>बिंब।</b> सौंदर्य के पुनर्जागरण आदर्श का <i>cromatismo</i> (रंगों का खेल), गुलाब और कुमुदिनी (लाल गाल, गोरी त्वचा), सुनहरे बाल, सफ़ेद गर्दन, सर्दी की सफ़ेद बर्फ़ से मिट जाता है। <i>metáforas</i> एक जीवन को एक साल बना देते हैं: वसंत, फल, बर्फ़। आख़िरी पंक्ति एक विरोधाभास पर बंद होती है: उम्र सब कुछ बदल देती है “por no hacer mudanza en su costumbre”, इसलिए जो एक चीज़ कभी नहीं बदलती वह बदलाव है। “el cabello, que en la vena / del oro se escogió” के <i>hipérbaton</i> (उलटे शब्द-क्रम) पर ध्यान दीजिए: सोने की नस से चुने गए बाल।</p>
      ${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}
      `,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "चौदह पंक्तियाँ, पाँच तुकें, एक गुलाब",
  },
  {
    kicker: "4.B", title: "पाठ और कला: पुनर्जागरण का आदर्श", sub: "गारसिलासो, बॉतीचेल्ली की Venus के बगल में, जैसा दूसरा छोटा उत्तर माँगता है",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "Venus और सॉनेट, विशेषता-दर-विशेषता",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "चार्ल्स पंचम के अधीन स्पेन (1516 से राजा, 1519 से सम्राट): वह ताज जिसने जहाज़ भेजे और पत्र पढ़े।", facts: () => [["ग्रेनाडा लिया गया", '1492'], ["चार्ल्स पंचम", "राजा 1516; सम्राट 1519"]] },
  mexico: { text: "मेशिका साम्राज्य और उसके पड़ोसियों की भूमि, जो 1519 और 1521 के बीच जीती गई और जिसका नाम New Spain पड़ा।", facts: () => [['capital', "तेनोच्तित्लान"], ['fell', "13 अगस्त 1521"]] },
  route: { text: "सेविया से कैरिबियन तक; 1519 में क्यूबा से वेराक्रूस तक; भीतर तेनोचतित्लान तक।", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "अध्याय के स्थान: लासारो का सलामांका और तोलेदो; कोर्तेस का वेराक्रूस और तेनोचतित्लान।", facts: () => M.PLACES.map(p => [p.name, `${Math.abs(p.lat)}° N`]) },
  century: { text: "सदी की तारीख़ें, ग्रेनाडा से साहागुन की पुस्तक XII तक।", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "सात tratados, सात स्वामी: पिकारेस्क का आकार, सेवाओं की श्रृंखला के रूप में सुनाया गया जीवन।", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "CED प्रस्तावना के अलावा tratados 1, 2, 3 और 7 को ज़रूरी बताता है।", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "लासारो, तोरमेस नदी में जन्मा; उसका पिता तब गिरफ़्तार हुआ जब लड़का आठ साल का था।", facts: s => [["अब साथ", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "प्रस्तावना का आख़िरी अनुच्छेद: वह इसलिए लिखता है कि Vuestra Merced ने “el caso” के बारे में पूछा।", facts: () => [['narrador', "en primera persona; no fidedigno"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "Vuestra Merced, narratario: ऊँचे पद का एक पाठक, शायद प्रधान पादरी का मित्र, जिसे पूरी किताब संबोधित है।", facts: () => [["पूछता है", "“el caso”"]] },
  bull: { text: "सलामांका के पुल पर पत्थर का बैल: अंधे का पहला सबक़, “un punto más que el diablo”।", facts: () => [["प्रहार 1", "el ciego → Lázaro"]] },
  jar: { text: "शराब की सुराही: एक तिनका, फिर मोम से बंद एक छेद; फिर “aquel dulce y amargo jarro” लड़के के दाँत तोड़ देता है।", facts: () => [["प्रहार 2", "el ciego → Lázaro"]] },
  post: { text: "एस्कालोना का खंभा: लासारो अंधे को नाला कूदने भेजता है, पत्थर के खंभे में, और भाग निकलता है।", facts: () => [["प्रहार 3", "Lázaro → el ciego"]] },
  ciego: { text: "अंधा भिखारी: क्रूर, चालाक, और, लासारो मानता है, वही जिसने उसे जीना सिखाया।", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "लासारो एक लड़के के रूप में, मासूमियत से जागता हुआ: “me cumple avivar el ojo y avisar, pues solo soy”।", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "arcaz, जहाँ मकेदा का पादरी चढ़ावे की रोटी बंद रखता है; लासारो एक ठठेरे की चाबी से उसमें पहुँच जाता है।", facts: () => [["उसका राशन", `हर ${M.ONION_DAYS} दिन में एक प्याज़`]] },
  clerigo: { text: "मकेदा का पादरी: “toda la laceria del mundo estaba encerrada en éste”।", facts: () => [["इसका व्यंग्य", "पादरियों का लोभ"]] },
  escudero: { text: "escudero: अच्छे कपड़े, एक तलवार, और खाने को कुछ नहीं; नौकर स्वामी को खिलाने के लिए भीख माँगता है।", facts: () => [["बिना खाए दिन", `${M.SQUIRE_DAYS}`], ["के लिए जीता है", "“la negra que llaman honra”"]] },
  told: { text: "उसकी क़िस्मत जैसी लासारो सुनाता है, “la cumbre de toda buena fortuna” तक चढ़ती हुई (एक तस्वीर, माप नहीं)।", facts: () => [["शीर्ष पर", "pregonero de Toledo"]] },
  judged: { text: "उसकी इज़्ज़त जैसी पाठक आँकता है, शिखर की क़ीमत बढ़ने के साथ गिरती हुई।", facts: () => [["caso", "उसकी पत्नी और प्रधान पादरी"]] },
  lake: { text: "खारी झील (Texcoco) जिसमें शहर खड़ा है; दक्षिण में एक मीठे पानी की झील उससे जुड़ती है।", facts: () => [["किनारे तक", `${M.CITY.leagues} leagues`]] },
  city: { text: "Temixtitan जैसा कोर्तेस उसका वर्णन करता है: “tan grande… como Sevilla y Córdoba”, आधी ज़मीन और आधे पानी वाली गलियाँ।", facts: () => [["की तुलना में", "Sevilla y Córdoba"]] },
  templo: { text: "शहर के केंद्र में Templo Mayor।", facts: () => [['gods', "ह्वित्सिलोपोचत्ली और त्लालोक"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "बड़ा बाज़ार का चौक, जिसे आम तौर पर त्लातेलोल्को माना जाता है; कोर्तेस उसका सामान एक लंबी enumeración में गिनाता है।", facts: s => [['size', `${M.CITY.salamancas} × सलामांका`], ["लोग रोज़", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["अब तक गिनाए", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "सलामांका, दोगुना: वह पैमाना जो कोर्तेस स्पेनिश पाठक को चौक के लिए देता है।", facts: () => [['why', "अज्ञात को परिचित बनाना"]] },
  canoes: { text: "झील और नहरों पर डोंगियाँ: “por la cual andan en sus canoas”।", facts: () => [['streets', "आधी ज़मीन, आधा पानी"]] },
  cortes: { text: "कोर्तेस, narrador testigo, अपने narratario चार्ल्स पंचम को लिखता हुआ।", facts: () => [['letter', "दूसरा, 30 अक्टूबर 1520"]] },
  temple: { text: "तेनोचतित्लान जैसा नाहुआ सूचकों ने उसे याद रखा, और 1521 में उसका पतन।", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "पुस्तक XII, अध्याय 1 के आठ अपशकुन, जैसे Visión de los vencidos उन्हें पेश करती है (वर्णित, उद्धृत नहीं)।", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `8 में से ${k}`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "Soneto XXIII चौदह पट्टियों के रूप में: दो cuartetos, दो tercetos। लाल A तुक, नीला B।", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "पंक्ति से पंक्ति जुड़ी तुकें: ABBA ABBA CDE DCE, पूरे में पूर्ण तुक।", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "पंक्ति 1 गिनी हुई: ग्यारह अक्षर, “sa y” sinalefa से जुड़े, बलाघात 6 और 10 पर।", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "वह गुलाब जिसे ठंडी हवा मुरझा देगी, और वह बर्फ़ जो “la hermosa cumbre” को ढँक लेगी।", facts: () => [['metaphor', "यौवन वसंत के रूप में; बुढ़ापा सर्दी के रूप में"]] },
  painting: { text: `बॉतीचेल्ली, El nacimiento de Venus (${M.VENUS.year}), वर्णित: सीपी पर वीनस, ज़ेफ़िर की हवा, गिरते गुलाब।`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "ज़ेफ़िर, पश्चिमी हवा, और वे गुलाब जो वह बिखेरता है: वही हवा और फूल जो सॉनेट में भी हैं।", facts: () => [["सॉनेट में", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "Soneto XXIII फिर से, उसकी तीन साझा पंक्तियाँ लाल रंग में चिह्नित।", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
