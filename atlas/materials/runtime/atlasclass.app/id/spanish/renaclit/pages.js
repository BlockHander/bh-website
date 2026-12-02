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
import { listen } from '/id/js/speech.js';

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
    kicker: "Bab 2", title: "El siglo XVI", sub: "picaresque, penaklukan, dan soneta Renaisans",
    body: `
      <p class="lede">Pada 1492 Para Raja Katolik merebut Granada dan Columbus mencapai Karibia. Selama satu abad berikutnya Spanyol menjadi pusat sebuah imperium di kedua sisi Atlantik, dan para penulisnya menemukan bentuk-bentuk baru untuknya: novel picaresque pertama, surat-surat seorang penakluk kepada kaisarnya, dan sebuah soneta bergaya Italia.</p>
      <p>Gambar menelusuri abad itu pada peta. Hernán Cortés berlayar dari Kuba pada 1519, mendirikan Veracruz di pesisir Teluk dan berbaris ke pedalaman menuju Tenochtitlan, ibu kota Mexica, yang jatuh pada 13 Agustus 1521. <i>Segunda carta de relación</i>-nya, bertanggal 30 Oktober 1520, melukiskan kota itu kepada Charles V. Di Spanyol, Garcilaso de la Vega dan Juan Boscán mengadopsi larik Italia sebelas suku kata pada 1526; Garcilaso meninggal pada 1536, dan puisi-puisi mereka dicetak bersama pada 1543. Pada 1554 muncul tiga edisi sebuah buku kecil anonim, <i>La vida de Lazarillo de Tormes</i>; Indeks Inkuisisi melarangnya pada 1559.</p>
      <p>Unit ini memiliki empat bacaan wajib. Masing-masing menjawab pertanyaan besar kursus ini dari sisi yang berbeda: siapa yang bercerita, siapa yang tersisih dari cerita itu, dan apa yang dilakukan waktu terhadap manusia.</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b> (Prólogo; Tratados 1, 2, 3 y 7): seorang anak miskin menceritakan hidupnya sendiri, majikan demi majikan. Tema: <i>las sociedades en contacto</i>, <i>las relaciones interpersonales</i>.</li>
        <li><b>Hernán Cortés, “Segunda carta de relación”</b>: sang penakluk melukiskan Tenochtitlan sebagai saksi mata. Tema: <i>las sociedades en contacto</i>, <i>la construcción de la realidad</i>.</li>
        <li><b>Miguel León-Portilla, <i>Visión de los vencidos</i></b> (“Los presagios, según los informantes de Sahagún” dan “Se ha perdido el pueblo mexica”): penaklukan yang dituturkan oleh orang Nahua.</li>
        <li><b>Garcilaso de la Vega, Soneto XXIII</b> (“En tanto que de rosa y azucena”): kecantikan, masa muda, dan waktu. Tema: <i>el tiempo y el espacio</i>, <i>el carpe diem</i>.</li>
      </ul>
      <p>Pada ujian, unit ini mendapat waktu kelas lebih banyak daripada unit mana pun dalam CED kecuali abad ketujuh belas. Teksnya muncul di bagian membaca yang berisi ${M.EXAM.read} soal, di bagian mendengarkan yang berisi ${M.EXAM.listen} soal, dan di soal esai (tiap jawaban singkat bernilai ${M.EXAM.saq}% dari skor, tiap esai ${M.EXAM.essay}%).</p>`,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "Spanyol, penyeberangan, Meksiko, 1492–1577",
  },
  {
    kicker: "1.C", title: "Lazarillo: kehidupan yang dituturkan kepada Vuestra Merced", sub: "picaresque, narator orang pertama, dan narratario",
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i> adalah <i>novela picaresca</i> (novel picaresque) pertama: seorang <i>pícaro</i>, anak miskin yang bertahan hidup dengan akal, menceritakan hidupnya sendiri saat berpindah dari majikan ke majikan. Setiap <i>tratado</i> (bab) adalah majikan baru dan pelajaran baru tentang kelaparan dan tipu daya.</p>
      ${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
      <p>Cermati bingkainya. Buku ini adalah sebuah surat. <i>Narrador en primera persona</i> (narator orang pertama) adalah Lázaro dewasa, kini pewarta kota di Toledo. Ia menulis kepada pembaca yang berkuasa, <i>Vuestra Merced</i> (“Yang Mulia”), yang memintanya menjelaskan “el caso” (perkara itu). Vuestra Merced adalah <i>narratario</i> (narratee): orang di dalam fiksi yang kepadanya cerita ini dituturkan. Maka Lázaro mulai “por el principio”, dengan kelahirannya di sungai Tormes, untuk menjelaskan bagaimana ia sampai di tempatnya sekarang.</p>
      <p>Bingkai itu menjadikannya <i>narrador no fidedigno</i> (narator tak terpercaya). Ia memilih apa yang diceritakan, dan ia punya alasan untuk tampil baik. Ia menyebut dirinya salah satu dari mereka yang, dengan Fortuna menentang, “con fuerza y maña remando, salieron a buen puerto”. Pembaca segera akan menilai pelabuhan yang ia capai sendiri.</p>
      <p>Gambar menunjukkan jalannya: tujuh majikan, empat yang dituntut CED tampil di depan (si buta, sang pastor, sang squire, dan pada tratado ketujuh sang constable dan sang archpriest), dan di ujung Lázaro dewasa yang menulis kepada Vuestra Merced. Ia adalah <i>antihéroe</i> (antihero): tokoh utama tanpa kebangsawanan, tanpa garis keturunan, dan tanpa kehormatan, yang pada 1554 sudah merupakan sindiran bagi masyarakat yang terobsesi pada <i>honra</i> dan <i>limpieza de sangre</i>.</p>
      ${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}`,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "Jalan para majikan, dan sebuah surat",
  },
  {
    kicker: "1.E", title: "Tratado 1: si buta", sub: "banteng batu, kendi anggur, tiang: pendidikan dalam tipu daya",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "Tiga pukulan: banteng, kendi, tiang",
  },
  {
    kicker: "2.B", title: "Tratados 2 dan 3: kelaparan dan honra", sub: "peti terkunci sang pastor dan rumah kosong sang squire",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "Peti terkunci; jubah di atas rumah kosong",
  },
  {
    kicker: "1.F", title: "Tratado 7: puncak keberuntungan", sub: "sang caso, dan ironi akhir cerita",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "Nasibnya menurut ceritanya; kehormatannya menurut penilaian",
  },
  {
    kicker: "2.E", title: "Cortés melukiskan Tenochtitlan", sub: "narrador testigo, enumeración, dan polisíndeton",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "Temixtitan di danau asin",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "penaklukan yang dituturkan oleh pihak yang ditaklukkan",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "Delapan pertanda mengelilingi kuil; kota jatuh",
  },
  {
    kicker: "1.C", title: "Garcilaso, Soneto XXIII", sub: "carpe diem dalam empat belas endecasílabo",
    body: `
      <p class="lede">Garcilaso de la Vega, prajurit dan abdi istana Charles V, membawa soneta Italia ke dalam bahasa Spanyol. Soneto XXIII adalah puisi <i>carpe diem</i>: nikmati masa mudamu sebelum waktu merenggutnya.</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p><b>Bentuknya.</b> Sebuah <i>soneto</i> terdiri atas ${M.SONNET.lines} larik dalam dua <i>cuarteto</i> (kuatrin) dan dua <i>terceto</i> (tersina), setiap larik berupa <i>endecasílabo</i>, sebelas suku kata. Hitunglah larik 1 seperti yang dilakukan gambar: en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na. “sa y” menjadi satu suku kata lewat <i>sinalefa</i> (sinalefa, dua vokal di antara kata dibaca sebagai satu), dan tekanannya jatuh pada suku kata ke-${M.STRESS[0]} dan ke-${M.STRESS[1]}. <i>Rima consonante</i> (rima penuh) berpola ABBA ABBA CDE DCE: <i>azucena, refrena, vena, desordena</i>; <i>gesto, honesto, presto, enhiesto</i>.</p>
      <p><b>Argumennya.</b> Kedua kuatrin adalah satu klausa panjang “en tanto que”, <i>anáfora</i> (anafora): selagi wajahmu menampakkan mawar dan lili, selagi angin mengibaskan rambut emasmu… Baru pada larik 9 kata kerja utama tiba, sebuah imperatif: “coged de vuestra alegre primavera / el dulce fruto”. Tersina lalu beralih ke apa yang akan dilakukan waktu: “el tiempo airado” akan menutupi “de nieve la hermosa cumbre” (rambut putih di kepala), dan “Marchitará la rosa el viento helado”.</p>
      <p><b>Citranya.</b> <i>Cromatismo</i> (permainan warna) dalam cita-cita kecantikan Renaisans, mawar dan lili (pipi merah, kulit putih), rambut emas, leher putih, dihapus oleh salju putih musim dingin. <i>Metáforas</i> menjadikan sebuah hidup satu tahun: musim semi, buah, salju. Larik terakhir ditutup dengan paradoks: usia mengubah segalanya “por no hacer mudanza en su costumbre”, sehingga satu-satunya yang tak pernah berubah adalah perubahan. Perhatikan <i>hipérbaton</i> (susunan kata terbalik) pada “el cabello, que en la vena / del oro se escogió”: rambut yang dipilih dari urat emas.</p>
      ${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}`,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "Empat belas larik, lima rima, satu mawar",
  },
  {
    kicker: "4.B", title: "Teks dan seni: cita-cita Renaisans", sub: "Garcilaso di samping Venus karya Botticelli, seperti yang diminta jawaban singkat kedua",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "Venus dan soneta, ciri demi ciri",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "Spanyol di bawah Charles V (raja sejak 1516, kaisar sejak 1519): mahkota yang mengirim kapal-kapal dan membaca surat-suratnya.", facts: () => [["Granada direbut", '1492'], ["Charles V", "raja 1516; kaisar 1519"]] },
  mexico: { text: "Wilayah imperium Mexica dan tetangganya, ditaklukkan antara 1519 dan 1521 dan dinamai Spanyol Baru.", facts: () => [['capital', "Tenochtitlan"], ['fell', "13 Agustus 1521"]] },
  route: { text: "Dari Sevilla ke Karibia; dari Kuba ke Veracruz pada 1519; ke pedalaman menuju Tenochtitlan.", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "Tempat-tempat dalam bab ini: Salamanca dan Toledo milik Lázaro; Veracruz dan Tenochtitlan milik Cortés.", facts: () => M.PLACES.map(p => [p.name, `${Math.abs(p.lat)}° LU`]) },
  century: { text: "Tanggal-tanggal abad itu, dari Granada hingga Buku XII Sahagún.", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "Tujuh tratado, tujuh majikan: bentuk picaresque, sebuah hidup yang dituturkan sebagai rangkaian pengabdian.", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "CED mewajibkan tratado 1, 2, 3, dan 7, selain prolog.", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "Lázaro, lahir di sungai Tormes; ayahnya ditangkap ketika anak itu berusia delapan tahun.", facts: s => [["kini bersama", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "Paragraf terakhir prolog: ia menulis karena Vuestra Merced menanyakan “el caso”.", facts: () => [['narrador', "en primera persona; no fidedigno"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "Vuestra Merced, sang narratario: pembaca berpangkat, mungkin sahabat sang archpriest, yang kepadanya seluruh buku ini ditujukan.", facts: () => [["menanyakan", "“el caso”"]] },
  bull: { text: "Banteng batu di jembatan Salamanca: pelajaran pertama si buta, “un punto más que el diablo”.", facts: () => [["pukulan 1", "el ciego → Lázaro"]] },
  jar: { text: "Kendi anggur: sedotan jerami, lalu lubang yang disumbat lilin; lalu “aquel dulce y amargo jarro” mematahkan gigi si anak.", facts: () => [["pukulan 2", "el ciego → Lázaro"]] },
  post: { text: "Tiang di Escalona: Lázaro menyuruh si buta melompati parit ke tiang batu, dan lari.", facts: () => [["pukulan 3", "Lázaro → el ciego"]] },
  ciego: { text: "Pengemis buta: kejam, licik, dan, Lázaro mengakui, orang yang mengajarinya hidup.", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "Lázaro kecil, terbangun dari kepolosan: “me cumple avivar el ojo y avisar, pues solo soy”.", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "Arcaz, tempat pastor Maqueda mengunci roti persembahan; Lázaro masuk dengan kunci dari seorang tukang patri.", facts: () => [["jatahnya", `satu bawang setiap ${M.ONION_DAYS} hari`]] },
  clerigo: { text: "Pastor Maqueda: “toda la laceria del mundo estaba encerrada en éste”.", facts: () => [["satire terhadap", "kekikiran para rohaniwan"]] },
  escudero: { text: "Sang squire: pakaian bagus, pedang, dan tak ada yang bisa dimakan; sang pelayan mengemis untuk memberi makan majikannya.", facts: () => [["hari tanpa makanan", `${M.SQUIRE_DAYS}`], ["hidup untuk", "“la negra que llaman honra”"]] },
  told: { text: "Nasibnya menurut cerita Lázaro, naik menuju “la cumbre de toda buena fortuna” (sebuah gambaran, bukan pengukuran).", facts: () => [["di puncak", "pregonero de Toledo"]] },
  judged: { text: "Kehormatannya menurut penilaian pembaca, jatuh seiring naiknya harga puncak itu.", facts: () => [["sang caso", "istrinya dan sang archpriest"]] },
  lake: { text: "Danau asin (Texcoco) tempat kota itu berdiri; sebuah danau air tawar menyatu dengannya di selatan.", facts: () => [["ke tepi", `${M.CITY.leagues} leagues`]] },
  city: { text: "Temixtitan seperti yang dilukiskan Cortés: “tan grande… como Sevilla y Córdoba”, jalan-jalan setengah daratan dan setengah air.", facts: () => [["dibandingkan dengan", "Sevilla y Córdoba"]] },
  templo: { text: "Templo Mayor di pusat kota.", facts: () => [['gods', "Huitzilopochtli dan Tláloc"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "Alun-alun pasar besar, yang umumnya diidentifikasi sebagai Tlatelolco; Cortés mendaftar barang-barangnya dalam sebuah enumeración panjang.", facts: s => [['size', `${M.CITY.salamancas} × Salamanca`], ["orang sehari", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["yang sudah disebut", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "Salamanca, dua kali lipat: ukuran yang diberikan Cortés kepada pembaca Spanyol untuk alun-alun itu.", facts: () => [['why', "yang tak dikenal dibuat akrab"]] },
  canoes: { text: "Kano-kano di danau dan kanal: “por la cual andan en sus canoas”.", facts: () => [['streets', "setengah daratan, setengah air"]] },
  cortes: { text: "Cortés, sang narrador testigo, menulis kepada narratario-nya, Charles V.", facts: () => [['letter', "kedua, 30 Oktober 1520"]] },
  temple: { text: "Tenochtitlan seperti yang diingat para informan Nahua, dan kejatuhannya pada 1521.", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "Delapan pertanda dalam Buku XII, bab 1, seperti yang disajikan Visión de los vencidos (diuraikan, tidak dikutip).", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `${k} dari 8`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "Soneto XXIII sebagai empat belas batang: dua cuarteto, dua terceto. Merah untuk rima A, biru untuk rima B.", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "Rima yang mengikat larik demi larik: ABBA ABBA CDE DCE, rima konsonan sepanjang puisi.", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "Larik 1 dihitung: sebelas suku kata, “sa y” digabung oleh sinalefa, tekanan pada suku kata 6 dan 10.", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "Mawar yang akan dilayukan angin dingin, dan salju yang akan menutupi “la hermosa cumbre”.", facts: () => [['metaphor', "masa muda sebagai musim semi; usia sebagai musim dingin"]] },
  painting: { text: `Botticelli, El nacimiento de Venus (${M.VENUS.year}), diuraikan: Venus di atas kerang, angin Zephyr, mawar berjatuhan.`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "Zephyr, angin barat, dan mawar-mawar yang ia tebarkan: angin dan bunga yang sama dalam soneta itu.", facts: () => [["dalam soneta", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "Soneto XXIII lagi, dengan tiga larik yang sama ditandai merah.", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
