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
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 2", title: "El siglo XVI", sub: "pikaresk, penaklukan dan soneto Renaissance",
    body: `
      <p class="lede">Pada 1492 Raja-Raja Katolik menawan Granada dan Columbus sampai ke Caribbean. Dalam seabad berikutnya Sepanyol menjadi pusat sebuah empayar di kedua-dua belah Atlantik, dan penulisnya menemui bentuk baharu untuknya: novel pikaresk pertama, surat daripada seorang penakluk kepada maharajanya, dan sebuah soneto gaya Itali.</p>
      <p>Rajah menjejak abad itu pada peta. Hernán Cortés belayar dari Cuba pada 1519, mengasaskan Veracruz di pantai Teluk dan mara ke pedalaman menuju Tenochtitlan, ibu negara Mexica, yang jatuh pada 13 Ogos 1521. <i>Segunda carta de relación</i>nya, bertarikh 30 Oktober 1520, menghuraikan bandar itu kepada Charles V. Di Sepanyol, Garcilaso de la Vega dan Juan Boscán mengambil baris Itali sebelas suku kata pada 1526; Garcilaso meninggal pada 1536, dan puisi mereka dicetak bersama pada 1543. Pada 1554 tiga edisi sebuah buku kecil tanpa nama muncul, <i>La vida de Lazarillo de Tormes</i>; Index Inkuisisi mengharamkannya pada 1559.</p>
      <p>Unit ini mempunyai empat bacaan wajib. Setiap satu menjawab soalan besar kursus ini dari sisi yang berbeza: siapa yang bercerita, siapa yang ditinggalkan daripadanya, dan apa yang masa lakukan kepada manusia.</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b> (Prólogo; Tratados 1, 2, 3 y 7): seorang budak miskin menceritakan hidupnya sendiri, tuan demi tuan. Tema: <i>las sociedades en contacto</i>, <i>las relaciones interpersonales</i>.</li>
        <li><b>Hernán Cortés, “Segunda carta de relación”</b>: penakluk menghuraikan Tenochtitlan sebagai saksi mata. Tema: <i>las sociedades en contacto</i>, <i>la construcción de la realidad</i>.</li>
        <li><b>Miguel León-Portilla, <i>Visión de los vencidos</i></b> (“Los presagios, según los informantes de Sahagún” dan “Se ha perdido el pueblo mexica”): penaklukan diceritakan oleh orang Nahua.</li>
        <li><b>Garcilaso de la Vega, Soneto XXIII</b> (“En tanto que de rosa y azucena”): kecantikan, belia dan masa. Tema: <i>el tiempo y el espacio</i>, <i>el carpe diem</i>.</li>
      </ul>
      <p>Dalam peperiksaan, unit ini mendapat lebih banyak waktu kelas daripada mana-mana unit lain dalam CED kecuali abad ke-17. Teksnya muncul dalam bahagian bacaan ${M.EXAM.read} soalan, bahagian mendengar ${M.EXAM.listen} soalan, dan dalam soalan respons bebas (setiap jawapan pendek bernilai ${M.EXAM.saq}% daripada markah, setiap esei ${M.EXAM.essay}%).</p>`,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "Sepanyol, pelayaran, Mexico, 1492–1577",
  },
  {
    kicker: "1.C", title: "Lazarillo: sebuah kehidupan yang diceritakan kepada Vuestra Merced", sub: "pikaresk, pencerita orang pertama dan narratario",
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i> ialah <i>novela picaresca</i> (novel pikaresk) pertama: seorang <i>pícaro</i>, budak miskin yang bertahan hidup dengan akalnya, menceritakan hidupnya sendiri ketika berpindah dari tuan ke tuan. Setiap <i>tratado</i> (bab) ialah tuan baharu dan pelajaran baharu tentang kelaparan dan penipuan.</p>
      ${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
      <p>Baca bingkainya dengan teliti. Buku ini ialah sepucuk surat. <i>Narrador en primera persona</i> (pencerita orang pertama) ialah Lázaro dewasa, kini seorang pengumum pekan di Toledo. Dia menulis kepada seorang pembaca berkuasa, <i>Vuestra Merced</i> (“Yang Mulia”), yang memintanya menerangkan “el caso” (kes, perkara itu). Vuestra Merced ialah <i>narratario</i> (penerima naratif): orang di dalam fiksyen kepada siapa cerita disampaikan. Maka Lázaro bermula “por el principio”, dengan kelahirannya di sungai Tormes, untuk menerangkan bagaimana dia sampai ke kedudukannya.</p>
      <p>Bingkai itu menjadikannya <i>narrador no fidedigno</i> (pencerita tidak boleh dipercayai). Dia memilih apa yang diceritakan, dan dia ada sebab untuk kelihatan baik. Dia menggelar dirinya salah seorang daripada mereka yang, walaupun Nasib menentang, “con fuerza y maña remando, salieron a buen puerto”. Pembaca tidak lama lagi akan menilai pelabuhan yang dicapainya sendiri.</p>
      <p>Rajah menunjukkan jalan itu: tujuh tuan, empat yang diperlukan CED berdiri di hadapan (si buta, paderi, escudero, dan dalam tratado ketujuh konstabel dan ketua paderi), dan pada akhirnya Lázaro dewasa menulis kepada Vuestra Merced. Dia ialah <i>antihéroe</i> (antihero): protagonis tanpa kemuliaan, tanpa keturunan dan tanpa maruah, yang pada 1554 itu sendiri merupakan sindiran kepada masyarakat yang taksub dengan <i>honra</i> dan <i>limpieza de sangre</i>.</p>
      ${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}`,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "Jalan para tuan, dan surat itu",
  },
  {
    kicker: "1.E", title: "Tratado 1: si buta", sub: "lembu batu, tempayan wain, tiang: pendidikan dalam penipuan",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "Tiga pukulan: lembu, tempayan, tiang",
  },
  {
    kicker: "2.B", title: "Tratados 2 dan 3: kelaparan dan honra", sub: "peti berkunci milik paderi dan rumah kosong milik escudero",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "Peti berkunci; jubah di atas rumah kosong",
  },
  {
    kicker: "1.F", title: "Tratado 7: kemuncak nasib baik", sub: "el caso, dan ironi pengakhirannya",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "Nasibnya seperti diceritakan; maruahnya seperti dinilai",
  },
  {
    kicker: "2.E", title: "Cortés menghuraikan Tenochtitlan", sub: "narrador testigo, enumeración dan polisíndeton",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "Temixtitan di tasik masin",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "penaklukan diceritakan oleh yang ditakluki",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "Lapan petanda di sekeliling kuil; bandar jatuh",
  },
  {
    kicker: "1.C", title: "Garcilaso, Soneto XXIII", sub: "carpe diem dalam empat belas endecasílabo",
    body: `
      <p class="lede">Garcilaso de la Vega, askar dan pembesar istana Charles V, membawa soneto Itali ke dalam bahasa Sepanyol. Soneto XXIII ialah puisi <i>carpe diem</i>: nikmati masa mudamu sebelum masa mengambilnya.</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p><b>Bentuk.</b> <i>Soneto</i> mempunyai ${M.SONNET.lines} baris dalam dua <i>cuarteto</i> (kuatrain) dan dua <i>terceto</i> (terset), setiap baris ialah <i>endecasílabo</i>, sebelas suku kata. Kira baris 1 seperti dalam rajah: en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na. “sa y” ialah satu suku kata melalui <i>sinalefa</i> (sinalefa, dua vokal merentas perkataan dibaca sebagai satu), dan tekanan jatuh pada suku kata ke-${M.STRESS[0]} dan ke-${M.STRESS[1]}. <i>Rima consonante</i> (rima penuh) berpola ABBA ABBA CDE DCE: <i>azucena, refrena, vena, desordena</i>; <i>gesto, honesto, presto, enhiesto</i>.</p>
      <p><b>Hujah.</b> Dua kuatrain ialah satu klausa panjang “en tanto que”, <i>anáfora</i> (anafora): semasa wajahmu menunjukkan mawar dan lili, semasa angin menggerakkan rambut emasmu… Hanya pada baris 9 kata kerja utama tiba, sebuah perintah: “coged de vuestra alegre primavera / el dulce fruto”. Terset kemudian beralih kepada apa yang akan dilakukan masa: “el tiempo airado” akan meliputi “de nieve la hermosa cumbre” (rambut putih di kepala), dan “Marchitará la rosa el viento helado”.</p>
      <p><b>Imejan.</b> <i>Cromatismo</i> (permainan warna) dalam cita-cita kecantikan Renaissance, mawar dan lili (pipi merah, kulit putih), rambut emas, leher putih, dimusnahkan oleh salji putih musim sejuk. <i>Metáforas</i> menjadikan satu hayat setahun: musim bunga, buah, salji. Baris terakhir ditutup dengan paradoks: usia mengubah segalanya “por no hacer mudanza en su costumbre”, maka satu-satunya yang tidak pernah berubah ialah perubahan. Perhatikan <i>hipérbaton</i> (susunan kata terbalik) pada “el cabello, que en la vena / del oro se escogió”: rambut yang dipilih daripada urat emas.</p>
      ${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}`,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "Empat belas baris, lima rima, sekuntum mawar",
  },
  {
    kicker: "4.B", title: "Teks dan seni: cita-cita Renaissance", sub: "Garcilaso di sebelah Venus karya Botticelli, seperti yang diminta jawapan pendek kedua",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "Venus dan soneto, ciri demi ciri",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "Sepanyol di bawah Charles V (raja dari 1516, maharaja dari 1519): mahkota yang menghantar kapal dan membaca surat.", facts: () => [["Granada ditawan", '1492'], ["Charles V", "raja 1516; maharaja 1519"]] },
  mexico: { text: "Tanah empayar Mexica dan jirannya, ditakluki antara 1519 dan 1521 dan dinamakan New Spain.", facts: () => [['capital', "Tenochtitlan"], ['fell', "13 Ogos 1521"]] },
  route: { text: "Dari Seville ke Caribbean; dari Cuba ke Veracruz pada 1519; ke pedalaman menuju Tenochtitlan.", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "Tempat dalam bab ini: Salamanca dan Toledo milik Lázaro; Veracruz dan Tenochtitlan milik Cortés.", facts: () => M.PLACES.map(p => [p.name, `${Math.abs(p.lat)}° U`]) },
  century: { text: "Tarikh abad itu, dari Granada hingga Buku XII Sahagún.", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "Tujuh tratado, tujuh tuan: bentuk pikaresk, kehidupan yang diceritakan sebagai rangkaian perkhidmatan.", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "CED mewajibkan tratado 1, 2, 3 dan 7, selain prolog.", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "Lázaro, lahir di sungai Tormes; bapanya ditangkap ketika budak itu berumur lapan tahun.", facts: s => [["kini bersama", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "Perenggan terakhir prolog: dia menulis kerana Vuestra Merced bertanya tentang “el caso”.", facts: () => [['narrador', "en primera persona; no fidedigno"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "Vuestra Merced, narratario: seorang pembaca berpangkat, mungkin sahabat ketua paderi, yang kepadanya seluruh buku ini ditujukan.", facts: () => [["bertanya tentang", "“el caso”"]] },
  bull: { text: "Lembu batu di jambatan Salamanca: pelajaran pertama si buta, “un punto más que el diablo”.", facts: () => [["pukulan 1", "el ciego → Lázaro"]] },
  jar: { text: "Tempayan wain: sebatang jerami, kemudian lubang ditutup lilin; kemudian “aquel dulce y amargo jarro” memecahkan gigi budak itu.", facts: () => [["pukulan 2", "el ciego → Lázaro"]] },
  post: { text: "Tiang di Escalona: Lázaro menyuruh si buta melompati anak sungai ke arah tiang batu, lalu lari.", facts: () => [["pukulan 3", "Lázaro → el ciego"]] },
  ciego: { text: "Pengemis buta: kejam, licik, dan, Lázaro mengakui, orang yang mengajarnya hidup.", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "Lázaro sebagai budak, terjaga daripada kenaifan: “me cumple avivar el ojo y avisar, pues solo soy”.", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "Arcaz, tempat paderi Maqueda mengunci roti persembahan; Lázaro masuk dengan kunci daripada seorang tukang kelim.", facts: () => [["catuannya", `sebiji bawang setiap ${M.ONION_DAYS} hari`]] },
  clerigo: { text: "Paderi Maqueda: “toda la laceria del mundo estaba encerrada en éste”.", facts: () => [["satira terhadap", "ketamakan paderi"]] },
  escudero: { text: "Escudero: pakaian elok, pedang, dan tiada makanan; hamba itu meminta-minta untuk memberi makan tuannya.", facts: () => [["hari tanpa makanan", `${M.SQUIRE_DAYS}`], ["hidup untuk", "“la negra que llaman honra”"]] },
  told: { text: "Nasib Lázaro seperti yang diceritakannya, naik ke “la cumbre de toda buena fortuna” (gambaran, bukan ukuran).", facts: () => [["di titik tertinggi", "pregonero de Toledo"]] },
  judged: { text: "Maruahnya seperti yang dinilai pembaca, jatuh apabila harga kemuncak meningkat.", facts: () => [["el caso", "isterinya dan ketua paderi"]] },
  lake: { text: "Tasik masin (Texcoco) tempat bandar itu berdiri; sebuah tasik air tawar bersambung dengannya di selatan.", facts: () => [["ke pantai", `${M.CITY.leagues} leagues`]] },
  city: { text: "Temixtitan seperti yang dihuraikan Cortés: “tan grande… como Sevilla y Córdoba”, jalan separuh darat dan separuh air.", facts: () => [["berbanding", "Sevilla y Córdoba"]] },
  templo: { text: "Templo Mayor di tengah bandar.", facts: () => [['gods', "Huitzilopochtli dan Tláloc"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "Dataran pasar besar, lazimnya dikenal pasti sebagai Tlatelolco; Cortés menyenaraikan barangannya dalam enumeración yang panjang.", facts: s => [['size', `${M.CITY.salamancas} × Salamanca`], ["orang sehari", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["disenaraikan setakat ini", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "Salamanca, dua kali ganda: ukuran yang diberikan Cortés kepada pembaca Sepanyol untuk dataran itu.", facts: () => [['why', "yang tidak dikenali dijadikan biasa"]] },
  canoes: { text: "Kano di tasik dan terusan: “por la cual andan en sus canoas”.", facts: () => [['streets', "separuh darat, separuh air"]] },
  cortes: { text: "Cortés, narrador testigo, menulis kepada narratarionya, Charles V.", facts: () => [['letter', "kedua, 30 Oktober 1520"]] },
  temple: { text: "Tenochtitlan seperti yang diingati para informan Nahua, dan kejatuhannya pada 1521.", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "Lapan petanda dalam Buku XII, bab 1, seperti yang dikemukakan Visión de los vencidos (diperihalkan, tidak dipetik).", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `${k} daripada 8`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "Soneto XXIII sebagai empat belas palang: dua cuarteto, dua terceto. Merah ialah rima A, biru rima B.", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "Rima mengikat baris demi baris: ABBA ABBA CDE DCE, rima konsonan sepanjang masa.", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "Baris 1 dikira: sebelas suku kata, “sa y” disambung oleh sinalefa, tekanan pada 6 dan 10.", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "Mawar yang akan dilayukan angin sejuk, dan salji yang akan meliputi “la hermosa cumbre”.", facts: () => [['metaphor', "belia sebagai musim bunga; usia sebagai musim sejuk"]] },
  painting: { text: `Botticelli, El nacimiento de Venus (${M.VENUS.year}), diperihalkan: Venus di atas kulit kerang, angin Zephyr, mawar yang gugur.`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "Zephyr, angin barat, dan mawar yang ditaburkannya: angin dan bunga yang dikongsi soneto itu.", facts: () => [["dalam soneto", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "Soneto XXIII sekali lagi, tiga barisnya yang dikongsi ditanda merah.", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
