// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 4", title: "La literatura romántica, realista y naturalista", sub: "ribut, burung layang-layang dan stoking merah",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "Satu abad sastera Sepanyol",
  },
  {
    kicker: "2.C", title: "Romantisisme dan yang sublim", sub: "diri, kebebasan, dan alam yang mencerminkan jiwa",
    body: `
      <p class="lede">Penulisan Romantik bermula dengan seseorang yang merasa dengan hebat dan berkata “yo”. Alam bukan lagi latar yang tenang dan teratur; ia liar, luas dan penuh makna, dan menggemakan emosi penutur.</p>
      <p>Ciri yang perlu dikenali dalam teks Romantik:</p>
      <ul>
        <li><b>El yo</b>: suara puitis orang pertama (<i>voz poética</i>) yang emosinya menjadi subjek.</li>
        <li><b>La naturaleza</b>: ribut, laut, runtuhan, malam. Alam sering diperanakan (<i>prosopopeya</i>) dan mencerminkan keadaan dalaman penutur.</li>
        <li><b>Lo sublime</b> (yang sublim): keindahan bercampur kengerian, kuasa yang begitu besar sehingga menenggelamkan dan mengangkat pemerhati serentak.</li>
        <li><b>La libertad</b>: kebebasan daripada peraturan, masyarakat dan bentuk; si pemberontak, si penjenayah buruan, si buangan.</li>
        <li><b>Exclamaciones</b> dan soalan retorik: emosi memecah masuk ke dalam sintaks.</li>
      </ul>
      <p>Rajah menunjukkan corak dalam puisi Heredia. Figura biru ialah suara puitis. Ribut datang, menggelapkan matahari dan menenggelamkan tanah, dan penutur tidak bersembunyi: dia naik ke arahnya. Idea yang sama terdapat dalam lukisan yang dipasangkan kursus ini dengan puisi ini, <i>El caminante sobre el mar de nubes</i> karya Caspar David Friedrich (kira-kira 1818), tempat seorang lelaki bersendirian berdiri di puncak di atas lautan kabus.</p>
      <p>Dalam peperiksaan, teks Romantik sering diletakkan di sebelah teks yang lebih kemudian. Tanyakan: adakah perasaan penutur menjadi subjek (Romantik), atau dunia diperhatikan dari luar (realis)?</p>`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "Diri di hadapan ribut",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "apostrof, personifikasi, dan suara yang naik",
    body: `
      <p class="lede">Puisi ini mengikuti taufan tropika dari nafas pertamanya hingga kemarahan penuhnya, dan perasaan penutur membesar bersamanya, daripada kekaguman kepada kegembiraan kepada air mata pemujaan.</p>
      ${poem(M.TEMPESTAD_1, "José María Heredia, “En una tempestad” (1822), rangkap pertama")}
      <p>Ia dibuka dengan <b><i>apóstrofe</i></b> (apostrof): penutur bercakap terus kepada taufan, “Huracán, huracán”, seperti kepada orang yang boleh mendengar. Sepanjang puisi, <b><i>prosopopeya</i></b> (personifikasi) menjadikan ribut itu satu makhluk: “Gigante de los aires” dengan “manto aterrador y majestoso”, yang lengannya sampai “de monte a monte”. Matahari juga menggeletar dan “vela en triste vapor su faz gloriosa”.</p>
      <p>Ribut juga ialah kereta kuda Tuhan: “En las nubes retumba despeñado / El carro del Señor”. Lembu jantan yang “llama la tempestad con sus bramidos” dan burung yang “tiemblan y se esconden” menunjukkan dua jawapan kepadanya: pembangkangan dan ketakutan. Penutur memilih kedua-duanya tidak. Pada rangkap terakhir dia melupakan “mundo vil y miserable” dan diangkat:</p>
      ${poem(M.TEMPESTAD_8, "José María Heredia, “En una tempestad” (1822), rangkap terakhir")}
      <p>Bentuknya sesuai dengan kandungan. Puisi ini ialah <i>silva</i>, baris tujuh dan sebelas suku kata (<i>heptasílabos</i> dan <i>endecasílabos</i>) bercampur bebas, dalam perenggan sajak yang panjangnya tidak sama, apa yang dipanggil kursus <i>poema no estrófico</i>. Baris memanjang dan terputus seperti tiupan angin kencang. <b><i>Exclamaciones</i></b> dan soalan (“¿Al toro no miráis?”, “¿No le veis?”) menarik pembaca ke dalam adegan.</p>
      <p>Kursus menyenaraikan puisi ini di bawah tema <i>la naturaleza y el ambiente</i>, <i>el individuo en su entorno</i> dan <i>el tiempo y el espacio</i>. Esei perbandingan teks peperiksaan 2025 meletakkan serpihannya di sebelah “Lo fatal” karya Rubén Darío, dengan tema introspeksi.</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "Taufan dan penyair",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "selarian, anafora dan pie quebrado",
    body: `
      <p class="lede">Seorang kekasih bercakap kepada wanita yang meninggalkannya. Semua yang lain akan kembali, katanya: burung layang-layang, honeysuckle, malah kata-kata cinta. Apa yang mereka kongsi tidak akan kembali.</p>
      ${poem(stanzas(M.RIMA, 4), "Gustavo Adolfo Bécquer, Rima LIII, <i>Rimas</i> (1871)")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Strukturnya ialah <b><i>paralelismo</i></b> (selarian) dalam tiga pasang, seperti yang diikat rajah. Rangkap 1, 3 dan 5 bermula dengan perkataan yang sama, “Volverán” (<b><i>anáfora</i></b>, anafora), dan berjanji bahawa alam dan cinta kembali. Rangkap 2, 4 dan 6 bermula “Pero aquellas…” dan berakhir “¡no volverán!”: burung layang-layang tertentu yang “aprendieron nuestros nombres”, embun “como lágrimas del día”. Pasangan terakhir beralih daripada alam kepada manusia: seseorang mungkin mencintainya lagi, tetapi “¡Así no te querrán!”</p>
      <p>Mitranya ialah <b><i>pie quebrado</i></b> (“kaki patah”): tiga baris panjang, kemudian satu pendek. Tiga baris pertama setiap rangkap ialah <i>endecasílabos</i> (${M.METER.long} suku kata); yang keempat ialah <i>heptasílabo</i> (${M.METER.short}). Kira “Jugando llamarán”: ${M.SHORT_SYL.join('-')} ialah ${M.SHORT_SYL.length} suku kata bertulis, dan baris yang berakhir pada suku kata bertekanan (<i>aguda</i>, “llamarán”) dikira satu lagi, ${M.METER.short}. Baris pendek itu jatuh seperti keluhan. Baris genap berkongsi <i>asonancia</i> dalam á (colgar, llamarán; contemplar, volverán), kesemuanya bertekanan pada akhir.</p>
      <p>Bécquer juga menggunakan <b><i>hipérbaton</i></b> (susunan kata terbalik: “De tu jardín las tapias a escalar”), <b><i>encabalgamiento</i></b> (enjambemen: “que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”) dan jeda dramatik “Esas… ¡no volverán!”</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "Apa yang kembali, dan apa yang tidak akan kembali",
  },
  {
    kicker: "2.E", title: "Realisme dan Naturalisme", sub: "dunia yang diperhatikan, dan daya yang membentuk sebuah kehidupan",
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
    fig: "Sebuah kehidupan dalam daya-dayanya",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "simbol, pukulan, dan pintu yang tertutup",
    body: `
      <p class="lede">Ildara, seorang petani muda Galicia, merancang untuk berhijrah ke Amerika. Bapanya, tío Clodio, perasan dia memakai stoking merah dan meneka dari mana wangnya datang.</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "Emilia Pardo Bazán, “Las medias rojas” (1914)")}
      <p>Stoking itu ialah <b>simbol</b> cerita. Merah berlatarkan lumpur dan asap, ia melambangkan kesombongan, belia, bandar dan Amerika: kehidupan lebih luas yang diingini Ildara. Ia dibeli dengan lima peso “de señal” yang dimajukan kepadanya oleh ejen penghijrahan (<i>el gancho</i>). Perhatikan perkataan “aprisionada”: malah stoking menawan kakinya.</p>
      <p>Si bapa memukulnya, dengan kemarahan seorang lelaki yang lebih rela melihatnya mati “antes que verla marchar, dejándole a él solo”. Satu pukulan menyebabkan retinanya tertanggal. Pengakhirannya dingin dan tepat: “Y nunca más el barco la recibió en sus concavidades”, kerana “Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>Istilah CED yang berperanan di sini:</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>: pencerita memasuki kedua-dua fikiran, mimpi Ildara tentang tanah “donde el oro rueda por las calles” dan ketakutan si bapa ditinggalkan seorang diri, dan melaporkan keganasan tanpa ulasan.</li>
        <li><b><i>Diálogo</i></b> dengan <b><i>regionalismos</i></b>: “¿Qué novidá es ésa?”, “la hirmán del abade”, “no se las debo a ninguén”, perkataan Galicia dalam pertuturan Sepanyol.</li>
        <li><b><i>Ambiente</i></b> dan <b><i>atmósfera</i></b>: kayu basah, asap pedih, periuk hitam; <b><i>prosopopeya</i></b> pada api yang “lamedora de la negra panza del pote”.</li>
        <li><b><i>Sinestesia</i></b>: selepas pukulan itu dia melihat “miles de puntos brillantes … sobre un negro terciopeloso”, cahaya dan sentuhan bercampur.</li>
      </ul>
      <p>Temanya dalam kursus ialah <i>la construcción del género</i> (seorang anak perempuan sebagai tenaga kerja bapanya, tubuh wanita sebagai satu-satunya modalnya) dan <i>las divisiones socioeconómicas</i>.</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "Stoking merah",
  },
  {
    kicker: "2.E", title: "Galicia dan kapal ke Amerika", sub: "konteks di sebalik cerita",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "Keluar dari Galicia",
  },
  {
    kicker: "3.A", title: "Menulis perbandingan teks", sub: "satu teks wajib, satu teks baharu, satu tema dan satu peranti dalam setiap satu",
    body: `
      <p class="lede">Soalan 4 peperiksaan ialah esei perbandingan teks: ${M.EXAM.q4Min} minit, ${M.EXAM.q4Points} mata (kandungan dan bahasa, 1–5 setiap satu), ditulis dalam bahasa Sepanyol. Satu teks terdapat dalam senarai wajib; yang satu lagi baharu kepada anda.</p>
      <p>Andaikan soalan berbunyi: <i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "José de Espronceda, “Canción del pirata” (1835), korus")}
      <p>Rancang dalam tiga langkah, seperti yang dibina rajah:</p>
      <ol>
        <li><b>Satu peranti dalam Teks 1</b> (merah): <i>apóstrofe</i> “¡Sublime tempestad!” menjadikan ribut itu satu kehadiran yang disapa dan disertai penutur; dia naik “al trono del Señor”.</li>
        <li><b>Satu peranti dalam Teks 2</b> (biru): <i>anáfora</i> “Que es mi … / Que es mi …” dan senarai (<i>enumeración</i>) milik lanun: kapal, kebebasan, kekuatan, angin, laut. Dia tidak memiliki apa-apa kecuali alam dan kebebasan.</li>
        <li><b>Perbandingan</b>: kedua-duanya Romantik: diri menemui rumah sebenarnya dalam alam liar, menentang masyarakat (“mundo vil” pada Heredia; tiada undang-undang kecuali “la fuerza y el viento” pada Espronceda). Perbezaannya: kebebasan Heredia ialah kegembiraan agama; kebebasan Espronceda ialah pemberontakan terhadap setiap undang-undang.</li>
      </ol>
      <p>Apa yang memperoleh skor kandungan tertinggi (5): perbandingan yang jelas, dengan contoh berkaitan daripada kedua-dua teks, menganalisis sekurang-kurangnya satu peranti dalam setiap satu, disusun sekitar satu tesis. Menghuraikan setiap puisi bergilir tanpa membandingkannya kekal pada 3.</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "Dua teks, satu tema",
  },
];

export const PLATES = {
  places: { text: "Tempat tiga penulis tinggal dan menulis: Caribbean dan Mexico, Andalusia dan Madrid, Galicia.", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "Tiga aliran, dengan tarikh anggaran: ia bertindih, dan seorang penulis boleh tergolong dalam lebih daripada satu.", facts: () => M.PERIODS.map(p => [p.name, `kira-kira ${p.a}–${p.b}`]) },
  works: { text: "Tiga karya wajib unit ini, mengikut tarikh penerbitan pertama.", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "Tanah, bukit, lembu jantan yang melenguh kepada ribut dan burung yang bersembunyi daripadanya.", facts: () => [["lembu jantan", 'defiance'], ["burung", 'fear']] },
  sky: { text: "Matahari, berselubung: “Luz fúnebre y sombría, / Que no es noche ni día”.", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "Taufan, disapa dan diperanakan: seorang gergasi dengan jubah dan lengan, kereta kuda Tuhan dalam awan.", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `silva ${M.STORM_LINES} baris`]] },
  poeta: { text: "Suara puitis: tidak takut tetapi gembira, diangkat “al trono del Señor”, menangis ketika memuja.", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "Rima LIII sebagai enam kuatrain: setiap rangkap “Volverán” dijawab oleh rangkap “Pero aquellas”.", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "Selarian: apa yang kembali (biru) dan apa yang tidak (merah), tiga kali.", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "kata-kata cinta"]] },
  meter: { text: "Setiap rangkap: tiga endecasílabo dan satu heptasílabo, pie quebrado. Pengakhiran aguda dikira satu suku kata lebih.", facts: () => [["baris panjang", `${M.METER.long}`], ["baris pendek", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "asonante dalam á, baris genap"]] },
  golondrinas: { text: "Burung layang-layang kembali setiap musim bunga; “aquellas”, yang tahu nama pasangan kekasih itu, tidak akan kembali.", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "Persekitaran, diperhatikan seadanya: subjek si realis.", facts: () => [['method', "pemerhatian, butiran"]] },
  persona: { text: "Watak si naturalis, dibentuk oleh apa yang menekannya.", facts: () => [['free?', "dalam had yang sempit"]] },
  fuerzas: { text: "Daya naturalisme.", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "Dapur: kayu basah, asap pedih, periuk hitam. Latar menceritakan kemiskinan.", facts: () => [['atmósfera', "asap, lembap, gelap"]] },
  ildara: { text: "Ildara: muda, cantik, menyimpan dirinya untuk kapal. Stoking merah membongkarnya.", facts: s => [["stoking", `daripada ${M.PESOS} peso “de señal”`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "buta sebelah mata" : "merancang untuk pergi"]] },
  clodio: { text: "Tío Clodio: seorang duda yang mengusahakan tanah sewaan dan lebih rela mencederakan anak perempuannya daripada ditinggalkan seorang diri.", facts: () => [["katanya", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "Kapal ke Amerika: ia hanya mengambil yang sihat.", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "Galicia, sudut barat laut Sepanyol: ladang sewaan kecil dan laut menuju Amerika.", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "Laluan kapal pendatang ke Cuba dan Argentina.", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "Para pendatang (gambaran, bukan bilangan): orang muda meninggalkan paroki Galicia.", facts: () => [['who', "yang sihat badan"]] },
  quedada: { text: "Ildara tinggal: pengakhiran cerita, berbanding seluruh generasi yang pergi.", facts: () => [['why', "retina tertanggal"]] },
  heredia: { text: "Teks 1, wajib: rangkap terakhir “En una tempestad”. Merah: apostrof dan kenaikan penutur.", facts: () => [['device', 'apóstrofe'], ["kebebasan sebagai", "kesatuan dengan Tuhan"]] },
  espronceda: { text: "Teks 2, tidak dalam senarai: korus “Canción del pirata”. Biru: anafora.", facts: () => [['device', "anáfora, enumeración"], ["kebebasan sebagai", 'rebellion']] },
  tema: { text: "Tema yang dikongsi kedua-dua teks, dibina daripada satu peranti dalam setiap satu: perbandingan itulah esei.", facts: () => [['score', `kandungan 1–5 + bahasa 1–5 = ${M.EXAM.q4Points}`]] },
};
