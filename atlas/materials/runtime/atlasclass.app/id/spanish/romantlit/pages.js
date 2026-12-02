// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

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
    kicker: "Bab 4", title: "La literatura romántica, realista y naturalista", sub: "badai, burung layang-layang, dan stoking merah",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "Satu abad sastra Spanyol",
  },
  {
    kicker: "2.C", title: "Romantisisme dan yang agung", sub: "diri, kebebasan, dan alam yang mencerminkan jiwa",
    body: `
      <p class="lede">Tulisan Romantik dimulai dengan seseorang yang merasakan dengan intens dan berkata “yo”. Alam bukan lagi latar yang tenang dan teratur; ia liar, luas, dan penuh makna, dan menggemakan emosi si pembicara.</p>
      <p>Ciri-ciri yang perlu dikenali dalam teks Romantik:</p>
      <ul>
        <li><b>El yo</b>: suara puitis orang pertama (<i>voz poética</i>) yang emosinya menjadi pokok.</li>
        <li><b>La naturaleza</b>: badai, laut, reruntuhan, malam. Alam sering dipersonifikasikan (<i>prosopopeya</i>) dan mencerminkan keadaan batin si pembicara.</li>
        <li><b>Lo sublime</b> (yang agung): keindahan bercampur kengerian, kekuatan yang begitu besar hingga menggentarkan sekaligus mengangkat si pengamat.</li>
        <li><b>La libertad</b>: kebebasan dari aturan, masyarakat, dan bentuk; pemberontak, buronan, orang buangan.</li>
        <li><b>Exclamaciones</b> dan pertanyaan retoris: emosi menerobos sintaksis.</li>
      </ul>
      <p>Gambar menunjukkan polanya dalam puisi Heredia. Sosok biru adalah suara puitis. Badai datang, menggelapkan matahari dan menenggelamkan tanah, dan sang pembicara tidak bersembunyi: ia naik menyongsongnya. Gagasan yang sama ada dalam lukisan yang dipasangkan kursus dengan puisi ini, <i>El caminante sobre el mar de nubes</i> karya Caspar David Friedrich (sekitar 1818), tempat seorang pria sendirian berdiri di puncak di atas lautan kabut.</p>
      <p>Pada ujian, teks Romantik sering disandingkan dengan teks yang lebih kemudian. Tanyakan: apakah perasaan si pembicara yang menjadi pokok (Romantik), atau dunia diamati dari luar (realis)?</p>`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "Sang diri di hadapan badai",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "apostrof, personifikasi, dan suara yang naik",
    body: `
      <p class="lede">Puisi ini mengikuti badai tropis dari embusan pertamanya hingga amukan penuhnya, dan perasaan si pembicara tumbuh bersamanya, dari kekaguman ke ekstase hingga air mata pemujaan.</p>
      ${poem(M.TEMPESTAD_1, "José María Heredia, “En una tempestad” (1822), bait pertama")}
      <p>Puisi dibuka dengan sebuah <b><i>apóstrofe</i></b> (apostrof): si pembicara berbicara langsung kepada badai, “Huracán, huracán”, seperti kepada seseorang yang bisa mendengar. Sepanjang puisi, <b><i>prosopopeya</i></b> (personifikasi) mengubah badai menjadi sesosok makhluk: “Gigante de los aires” dengan “manto aterrador y majestoso”, yang lengannya menjangkau “de monte a monte”. Matahari pun gemetar dan “vela en triste vapor su faz gloriosa”.</p>
      <p>Badai juga adalah kereta Tuhan: “En las nubes retumba despeñado / El carro del Señor”. Banteng yang “llama la tempestad con sus bramidos” dan burung-burung yang “tiemblan y se esconden” menunjukkan dua jawaban terhadapnya: menantang dan takut. Si pembicara tidak memilih keduanya. Pada bait terakhir ia melupakan “mundo vil y miserable” dan terangkat:</p>
      ${poem(M.TEMPESTAD_8, "José María Heredia, “En una tempestad” (1822), bait terakhir")}
      <p>Bentuknya sesuai dengan isinya. Puisi ini adalah sebuah <i>silva</i>, larik tujuh dan sebelas suku kata (<i>heptasílabos</i> dan <i>endecasílabos</i>) bercampur bebas, dalam paragraf bait yang panjangnya tak sama, yang disebut kursus ini <i>poema no estrófico</i>. Larik-lariknya memanjang dan terputus seperti embusan angin. <b><i>Exclamaciones</i></b> dan pertanyaan (“¿Al toro no miráis?”, “¿No le veis?”) menarik pembaca ke dalam adegan.</p>
      <p>Kursus ini mencantumkan puisi itu di bawah tema <i>la naturaleza y el ambiente</i>, <i>el individuo en su entorno</i>, dan <i>el tiempo y el espacio</i>. Esai perbandingan teks ujian 2025 menyandingkan sebuah kutipannya dengan “Lo fatal” karya Rubén Darío, dengan tema introspeksi.</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "Badai dan sang penyair",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "paralelisme, anafora, dan pie quebrado",
    body: `
      <p class="lede">Seorang kekasih berbicara kepada perempuan yang telah meninggalkannya. Segalanya akan kembali, katanya: burung layang-layang, honeysuckle, bahkan kata-kata cinta. Yang pernah mereka bagi tidak akan kembali.</p>
      ${poem(stanzas(M.RIMA, 4), "Gustavo Adolfo Bécquer, Rima LIII, <i>Rimas</i> (1871)")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Strukturnya adalah <b><i>paralelismo</i></b> (paralelisme) dalam tiga pasang, seperti yang diikat gambar. Bait 1, 3, dan 5 dimulai dengan kata yang sama, “Volverán” (<b><i>anáfora</i></b>, anafora), dan menjanjikan bahwa alam dan cinta kembali. Bait 2, 4, dan 6 dimulai dengan “Pero aquellas…” dan ditutup “¡no volverán!”: burung layang-layang tertentu yang “aprendieron nuestros nombres”, embun “como lágrimas del día”. Pasangan terakhir beralih dari alam ke manusia: seseorang mungkin mencintainya lagi, tetapi “¡Así no te querrán!”</p>
      <p>Metrumnya adalah <b><i>pie quebrado</i></b> (“kaki patah”): tiga larik panjang, lalu satu larik pendek. Tiga larik pertama setiap bait adalah <i>endecasílabo</i> (${M.METER.long} suku kata); yang keempat adalah <i>heptasílabo</i> (${M.METER.short}). Hitung “Jugando llamarán”: ${M.SHORT_SYL.join('-')} ada ${M.SHORT_SYL.length} suku kata tertulis, dan larik yang berakhir pada suku kata bertekanan (<i>aguda</i>, “llamarán”) dihitung satu lagi, jadi ${M.METER.short}. Larik pendek itu jatuh seperti desah. Larik genap berbagi <i>asonancia</i> pada á (colgar, llamarán; contemplar, volverán), semuanya bertekanan di akhir.</p>
      <p>Bécquer juga memakai <b><i>hipérbaton</i></b> (susunan kata terbalik: “De tu jardín las tapias a escalar”), <b><i>encabalgamiento</i></b> (enjambemen: “que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”) dan jeda dramatis “Esas… ¡no volverán!”</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "Apa yang kembali, dan apa yang tidak",
  },
  {
    kicker: "2.E", title: "Realisme dan Naturalisme", sub: "dunia yang diamati, dan kekuatan yang membentuk sebuah hidup",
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
    fig: "Sebuah hidup di dalam kekuatan-kekuatannya",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "sebuah simbol, sebuah pukulan, dan sebuah pintu tertutup",
    body: `
      <p class="lede">Ildara, seorang petani muda Galisia, berencana beremigrasi ke Amerika. Ayahnya, tío Clodio, menyadari ia mengenakan stoking merah dan menebak dari mana uangnya.</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "Emilia Pardo Bazán, “Las medias rojas” (1914)")}
      <p>Stoking itu adalah <b>simbol</b> cerita ini. Merah di tengah lumpur dan asap, melambangkan kesia-siaan, masa muda, kota, dan Amerika: kehidupan yang lebih luas yang diinginkan Ildara. Stoking itu dibeli dengan lima peso “de señal” yang dibayarkan lebih dulu oleh agen emigrasi (<i>el gancho</i>) kepadanya. Perhatikan kata “aprisionada”: bahkan stoking menahan kakinya sebagai tawanan.</p>
      <p>Sang ayah memukulnya, dengan amarah seorang pria yang lebih rela melihatnya mati “antes que verla marchar, dejándole a él solo”. Satu pukulan melepaskan retinanya. Akhir ceritanya dingin dan tepat: “Y nunca más el barco la recibió en sus concavidades”, karena “Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>Istilah CED yang bekerja di sini:</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>: narator memasuki kedua pikiran, mimpi Ildara tentang negeri “donde el oro rueda por las calles” dan ketakutan sang ayah ditinggal sendirian, dan melaporkan kekerasan tanpa komentar.</li>
        <li><b><i>Diálogo</i></b> dengan <b><i>regionalismos</i></b>: “¿Qué novidá es ésa?”, “la hirmán del abade”, “no se las debo a ninguén”, kata-kata Galisia dalam tuturan Spanyol.</li>
        <li><b><i>Ambiente</i></b> dan <b><i>atmósfera</i></b>: kayu basah, asap menyengat, periuk hitam; <b><i>prosopopeya</i></b> pada nyala api yang “lamedora de la negra panza del pote”.</li>
        <li><b><i>Sinestesia</i></b>: setelah pukulan itu ia melihat “miles de puntos brillantes … sobre un negro terciopeloso”, cahaya dan sentuhan bercampur.</li>
      </ul>
      <p>Tema-temanya dalam kursus adalah <i>la construcción del género</i> (seorang putri sebagai tenaga kerja ayahnya, tubuh perempuan sebagai satu-satunya modalnya) dan <i>las divisiones socioeconómicas</i>.</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "Stoking merah",
  },
  {
    kicker: "2.E", title: "Galisia dan kapal-kapal ke Amerika", sub: "konteks di balik cerita",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "Keluar dari Galisia",
  },
  {
    kicker: "3.A", title: "Menulis perbandingan teks", sub: "satu teks wajib, satu teks baru, sebuah tema dan sebuah perangkat pada masing-masing",
    body: `
      <p class="lede">Soal 4 ujian adalah esai perbandingan teks: ${M.EXAM.q4Min} menit, ${M.EXAM.q4Points} poin (isi dan bahasa, masing-masing 1–5), ditulis dalam bahasa Spanyol. Satu teks ada dalam daftar wajib; yang lain baru bagi Anda.</p>
      <p>Misalkan soalnya berbunyi: <i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "José de Espronceda, “Canción del pirata” (1835), refren")}
      <p>Rencana dalam tiga langkah, seperti yang disusun gambar:</p>
      <ol>
        <li><b>Sebuah perangkat dalam Teks 1</b> (merah): <i>apóstrofe</i> “¡Sublime tempestad!” menjadikan badai sebagai kehadiran yang disapa dan diikuti si pembicara; ia naik “al trono del Señor”.</li>
        <li><b>Sebuah perangkat dalam Teks 2</b> (biru): <i>anáfora</i> “Que es mi … / Que es mi …” dan daftar (<i>enumeración</i>) milik sang bajak laut: kapal, kebebasan, kekuatan, angin, laut. Ia tak memiliki apa pun selain alam dan kemerdekaan.</li>
        <li><b>Perbandingannya</b>: keduanya Romantik: diri menemukan rumah sejatinya dalam alam liar, melawan masyarakat (“mundo vil” pada Heredia; tak ada hukum selain “la fuerza y el viento” pada Espronceda). Bedanya: kebebasan Heredia adalah ekstase religius; kebebasan Espronceda adalah pemberontakan terhadap segala hukum.</li>
      </ol>
      <p>Yang meraih nilai isi tertinggi (5): perbandingan yang eksplisit, dengan contoh relevan dari kedua teks, menganalisis sedikitnya satu perangkat pada masing-masing, tersusun di sekitar sebuah tesis. Menguraikan tiap puisi bergantian tanpa membandingkannya tetap bernilai 3.</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "Dua teks, satu tema",
  },
];

export const PLATES = {
  places: { text: "Tempat ketiga penulis itu tinggal dan menulis: Karibia dan Meksiko, Andalusia dan Madrid, Galisia.", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "Tiga aliran, dengan tanggal perkiraan: saling tumpang tindih, dan satu penulis bisa tergolong lebih dari satu.", facts: () => M.PERIODS.map(p => [p.name, `sekitar ${p.a}–${p.b}`]) },
  works: { text: "Ketiga karya wajib unit ini, menurut tanggal terbit pertama.", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "Tanah, perbukitan, banteng yang melenguh pada badai dan burung-burung yang bersembunyi darinya.", facts: () => [["banteng", 'defiance'], ["burung-burung", 'fear']] },
  sky: { text: "Matahari yang tertutup: “Luz fúnebre y sombría, / Que no es noche ni día”.", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "Badai yang disapa dan dipersonifikasikan: raksasa berjubah dan berlengan, kereta Tuhan di awan.", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `sebuah silva dengan ${M.STORM_LINES} larik`]] },
  poeta: { text: "Suara puitis: tidak takut tetapi bergelora, terangkat “al trono del Señor”, menangis saat memuja.", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "Rima LIII sebagai enam kuatrin: setiap bait “Volverán” dijawab oleh bait “Pero aquellas”.", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "Paralelnya: apa yang kembali (biru) dan apa yang tidak (merah), tiga kali.", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "kata-kata cinta"]] },
  meter: { text: "Setiap bait: tiga endecasílabo dan satu heptasílabo, pie quebrado. Akhiran aguda dihitung satu suku kata lebih banyak.", facts: () => [["larik panjang", `${M.METER.long}`], ["larik pendek", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "asonansi á, larik genap"]] },
  golondrinas: { text: "Burung layang-layang kembali setiap musim semi; “aquellas”, yang tahu nama sepasang kekasih itu, tak akan pernah.", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "Lingkungan, diamati apa adanya: pokok sang realis.", facts: () => [['method', "pengamatan, rincian"]] },
  persona: { text: "Tokoh naturalis, dibentuk oleh apa yang menekannya.", facts: () => [['free?', "dalam batas yang sempit"]] },
  fuerzas: { text: "Kekuatan-kekuatan naturalisme.", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "Dapur: kayu basah, asap menyengat, periuk hitam. Latarnya menuturkan kemiskinan.", facts: () => [['atmósfera', "asap, lembap, gelap"]] },
  ildara: { text: "Ildara: muda, cantik, menabung demi kapal. Stoking merah membongkarnya.", facts: s => [["stoking itu", `dari ${M.PESOS} peso “de señal”`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "buta sebelah mata" : "berencana pergi"]] },
  clodio: { text: "Tío Clodio: seorang duda yang menggarap tanah sewaan dan lebih rela mencederai putrinya daripada ditinggal sendirian.", facts: () => [["ia berkata", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "Kapal ke Amerika: hanya mengangkut yang sehat.", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "Galisia, pojok barat laut Spanyol: pertanian sewaan kecil dan laut menuju Amerika.", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "Rute kapal-kapal emigran ke Kuba dan Argentina.", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "Para emigran (sebuah gambaran, bukan hitungan): kaum muda meninggalkan paroki-paroki Galisia.", facts: () => [['who', "yang bertubuh sehat"]] },
  quedada: { text: "Ildara tetap tinggal: akhir cerita, berlawanan dengan seluruh generasi yang pergi.", facts: () => [['why', "retina yang lepas"]] },
  heredia: { text: "Teks 1, wajib: bait terakhir “En una tempestad”. Merah: apostrof dan naiknya si pembicara.", facts: () => [['device', 'apóstrofe'], ["kebebasan sebagai", "persatuan dengan Tuhan"]] },
  espronceda: { text: "Teks 2, tidak ada dalam daftar: refren “Canción del pirata”. Biru: anafora.", facts: () => [['device', "anáfora, enumeración"], ["kebebasan sebagai", 'rebellion']] },
  tema: { text: "Tema yang dibagi kedua teks, dibangun dari satu perangkat pada masing-masing: perbandingan itulah esainya.", facts: () => [['score', `isi 1–5 + bahasa 1–5 = ${M.EXAM.q4Points}`]] },
};
