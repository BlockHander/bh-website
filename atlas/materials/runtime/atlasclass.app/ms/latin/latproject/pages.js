// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Terjemahan ditulis untuk Atlas.";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Ovid, <i>Metamorphoses</i> 8.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Puisi Latin dan projek kursus", sub: "puisi secara langsung, Daedalus karya Ovid dan esei projek",
    body: `
      <p class="lede">Unit terakhir mempunyai dua bahagian: lebih banyak puisi Latin, yang dipilih oleh guru anda dan dibaca secara langsung, dan projek kursus, empat petikan baharu yang anda pelajari dengan teliti dan tulis tentangnya dalam peperiksaan.</p>
      <p>Separuh daripada bahagian aneka pilihan ialah <b>bacaan langsung</b>: 26 daripada 52 soalan adalah tentang petikan yang belum anda lihat, oleh Pliny, Vergil dan pengarang lain, sebahagiannya ditulis untuk peperiksaan. Puisi dalam kalangan petikan itu paling kerap ialah heksameter daktilik. Jadi bab ini membaca puisi seperti yang diminta oleh peperiksaan: baris demi baris, tanpa ulasan, bermula daripada akhiran dan metrum.</p>
      <p>Puisinya ialah salah satu bacaan Teacher’s Choice yang dicadangkan oleh CED: kisah Ovid tentang <b>Daedalus dan Icarus</b> (<i>Metamorphoses</i> 8.183–235). Ovid (43 BCE–17 CE) satu generasi lebih muda daripada Vergil; <i>Metamorphoses</i>nya, siap kira-kira 8 CE, ialah epik perubahan dalam metrum yang sama dengan <i>Aeneid</i>, tetapi lebih pantas, lebih bijak dan lebih berminat pada perasaan daripada empayar. Rajah mengikuti penerbangan itu: ke utara dari Crete, dengan Delos dan Paros di belakang, Samos di sebelah kiri dan Lebinthos serta Calymne di sebelah kanan, sehingga Icarus naik terlalu tinggi dan jatuh ke dalam laut yang memikul namanya.</p>
      <p>Kemudian <b>projek kursus</b> (CED Unit 6): ${P.passages} petikan di luar sukatan, ${P.prose} prosa dan ${P.poetry} puisi, dikeluarkan setiap musim panas; dua semakan dalam kelas; dan Soalan Respons Bebas 4 dan 5 dalam peperiksaan. Bersama-sama ia bernilai ${M.PROJECT_PTS} mata dan ${M.PROJECT_WEIGHT}% daripada markah AP anda.</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "Penerbangan dari Crete",
  },
  {
    kicker: '6.1', title: "Membaca puisi secara langsung", sub: "kata kerja dahulu, kemudian akhiran, kemudian metrum",
    body: `
      <p class="lede">Secara langsung, baca satu baris puisi dalam beberapa lintasan: cari kata kerja, kemudian padankan setiap akhiran, kemudian biarkan metrum menyelesaikan apa yang ditinggalkan terbuka oleh akhiran.</p>
      ${poem(188, 189, "Dia berkata, dan menghantar fikirannya ke dalam seni yang tidak diketahui, dan menjadikan alam baharu. Kerana dia menyusun bulu mengikut turutan …")}
      <ol>
        <li><b>Kata kerja</b> (merah): ${la('dixit')}, ${la('dimittit')}. Akhirannya memberikan subjek: dia, Daedalus.</li>
        <li><b>Akhiran</b>: ${la('animum')} ialah akusatif, objek bagi ${la('dimittit')}; ${la('ignotas')} dan ${la('artes')} (biru) kedua-duanya akusatif jamak feminin, jadi ia berpasangan, “seni yang tidak diketahui”, dan ${la('in')} dengan akusatif bermaksud “ke dalam”. Pasangan itu membingkai separuh kedua baris, corak kegemaran Ovid dan Vergil.</li>
        <li><b>Metrum</b>: apabila akhiran boleh bermaksud dua perkara, imbas. -a akhir ialah pendek dalam nominatif dan panjang dalam ablatif tunggal; metrum memberitahu anda yang mana satu.</li>
      </ol>
      <p>Tabiat lain yang berbaloi: <b>participle</b> kepunyaan sesuatu kata nama dan sering menyembunyikan seluruh klausa (${la("motaque pependit in aura")}, “dia tergantung di udara yang digerakkannya”); <b>-que</b> menyambung perkataan yang dilekatinya kepada apa yang datang sebelum ini; <b>ablatif</b> tanpa preposisi biasanya bermaksud cara, kaedah atau ablatif mutlak; puisi menggugurkan ${la('esse')} dan menggunakan bentuk pendek (${la('maduere')} = ${la('maduerunt')}).</p>
      <p><i>Dalam peperiksaan:</i> soalan bacaan langsung bertanya makna perkataan dalam konteks, kasus dan kegunaan sesuatu kata nama, apa yang dirujuk oleh sesuatu kata ganti, dan terjemahan terbaik bagi sesuatu frasa. Baca seluruh petikan sekali sebelum anda menjawab apa-apa.</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "Satu baris Ovid, dibaca secara langsung",
  },
  {
    kicker: '6.1', title: "Daedalus membina sayap", sub: "Metamorphoses 8.183–195",
    body: `
      <p class="lede">Terkurung di Crete oleh Raja Minos, pencipta Daedalus memutuskan bahawa jika darat dan laut tertutup, langit terbuka.</p>
      ${poem(183, 187, "Daedalus sementara itu, membenci Crete dan buangannya yang lama, dan tersentuh oleh cinta akan tempat kelahirannya, terkurung oleh laut. “Walaupun dia menyekat daratan dan ombak,” katanya, “langit sekurang-kurangnya terbuka; kita akan pergi ke sana: Minos boleh memiliki segala-galanya, dia tidak memiliki udara.”")}
      <p>Perhatikan pengulangan dengan lencongan: ${la("possideat … non possidet")}, “biarlah dia memiliki … dia tidak memiliki”, dan perkataan ${la('aera')}, udara, disimpan untuk akhir. Kemudian kerja itu:</p>
      ${poem(189, 195, "… Kerana dia menyusun bulu mengikut turutan, bermula daripada yang paling kecil, yang panjang mengikuti yang lebih pendek, sehingga anda akan menyangka ia tumbuh di cerun: begitulah dahulu seruling gembala naik sedikit demi sedikit daripada buluh yang panjangnya tidak sama; kemudian dia mengikat bahagian tengah dengan benang dan bahagian bawah dengan lilin, dan, setelah disusun demikian, melengkungkannya sedikit, untuk meniru burung yang sebenar. Budak Icarus berdiri di sisinya …")}
      <p>Rajah membina sayap seperti yang dilakukan Ovid: bulu (merah) disusun dari yang paling kecil ke atas, setiap satu lebih panjang daripada yang sebelumnya (${la("longam breviore sequenti")}, ablatif mutlak: “yang panjang, yang lebih pendek mengikuti”), benang pada bahagian tengah dan lilin pada pangkal (biru), kemudian lengkungan yang lembut. <b>Simile</b> seruling gembala (${la('fistula')}) memberikan bentuknya: buluh yang panjangnya semakin bertambah.</p>
      <p><b>Susunan perkataan</b> Ovid berbaloi diteliti: ${la("lino medias et ceris alligat imas")} meletakkan dua pasang selari (benang–tengah, lilin–bawah), dengan kata kerja di antaranya. Dan perhatikan gelaran yang diberikan puisi kepada Daedalus: dia menjadikan alam baharu (${la("naturamque novat")}). Persoalan kisah ini ialah sama ada dia patut berbuat demikian.</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "Bulu disusun, yang paling kecil dahulu",
  },
  {
    kicker: '6.1', title: "Mengimbas Ovid", sub: "heksameter yang sama, sentuhan yang lebih ringan",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "Minos boleh memiliki segala-galanya, dia tidak memiliki udara.")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "Baris 8.187–189 diimbas",
  },
  {
    kicker: '6.2', title: "Jalan tengah", sub: "Metamorphoses 8.200–216",
    body: `
      <p class="lede">Sayap telah siap. Daedalus mengujinya, kemudian memberi anaknya amaran yang menjadi paksi seluruh kisah.</p>
      ${poem(203, 208, "Dia juga mengajar anaknya: “Icarus,” katanya, “aku memberi amaran supaya kamu menyusuri jalan tengah, supaya, jika kamu terlalu rendah, air tidak memberatkan bulumu, atau, jika terlalu tinggi, api membakarnya: terbanglah di antara keduanya. Dan aku tidak menyuruh kamu memandang Bootes atau Helice atau pedang terhunus Orion: ambillah jalan dengan aku sebagai pemandu!”")}
      <p>Tatabahasa sebuah amaran: ${la("moneo, ne … unda gravet … ignis adurat")}, klausa <b>tujuan negatif</b> (atau ketakutan) dengan subjunktif; dua syarat, ${la("si demissior ibis … si celsior")}, dengan komparatif (“terlalu rendah”, “terlalu tinggi”). Imperatif datang terakhir dan pendek: ${la("inter utrumque vola")}; ${la("me duce carpe viam")}, dengan ablatif mutlak, ${la("me duce")}, “dengan aku sebagai pemimpin”.</p>
      <p>Dalam rajah, Daedalus (biru) kekal di jalur tengah yang pucat; Icarus (merah) mengikuti, naik ke arah matahari, dan jatuh. Ovid menyediakan kejatuhan itu dengan perasaan: ketika memasang sayap, pipi lelaki tua itu basah dan tangannya menggeletar (${la("genae maduere seniles, et patriae tremuere manus")}), dan dia mencium anaknya ${la("non iterum repetenda")}, “ciuman yang tidak akan diulang”. Kemudian <b>simile</b>: dia terbang di hadapan seperti burung yang telah memimpin anak-anaknya dari sarang tinggi ke udara.</p>
      <p>Seorang nelayan, seorang gembala dan seorang petani memandang ke atas dan menyangka mereka tuhan (8.217–220): Ovid menunjukkan keajaiban itu dari tanah sebelum malapetaka.</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "Antara laut dan matahari",
  },
  {
    kicker: '6.2', title: "Kejatuhan Icarus", sub: "Metamorphoses 8.220–235",
    body: `
      <p class="lede">Melepasi pulau-pulau, budak itu mula menikmati penerbangannya yang berani, meninggalkan pemandunya dan naik. Matahari melembutkan lilin.</p>
      ${poem(223, 230, "ketika budak itu mula bergembira dengan penerbangannya yang berani dan meninggalkan pemimpinnya dan, ditarik oleh keinginan terhadap langit, memandu laluannya lebih tinggi. Kedekatan matahari yang membakar melembutkan lilin yang harum, ikatan bulu; lilin telah cair: dia menggoyangkan lengannya yang tidak berbulu, dan, tanpa dayung, dia tidak menangkap udara, dan mulutnya, yang menjerit nama bapanya, disambar oleh air biru gelap, yang mengambil namanya daripadanya.")}
      ${poem(231, 235, "Tetapi bapa yang malang itu, bukan lagi seorang bapa, berkata “Icarus,” katanya, “Icarus, di mana kamu? Di kawasan mana patut aku mencari kamu?” “Icarus” dia terus menyebutnya: dia melihat bulu-bulu di atas ombak dan mengutuk seni-senimya sendiri, dan membaringkan jasad itu dalam makam, dan tanah itu dinamakan daripada orang yang dikebumikan di sana.")}
      <p>Cari apa yang menjadikan pengakhiran itu menyentuh hati: <b>pengulangan</b> ${la("Icare")} tiga kali, masing-masing dengan kata kerja yang berbeza (${la("dixit, dixit, dicebat")}); paradoks ${la("pater infelix, nec iam pater")}, “bapa yang bukan lagi seorang bapa”; <b>metafora</b> ${la("remigio … carens")}, “tanpa dayung”, lengannya kini dayung tanpa bilah; dan <b>etiologi</b>, menerangkan sesuatu nama, dalam kedua-dua pengakhiran: Laut Icarus (${la("quae nomen traxit ab illo")}) dan tanah itu, Icaria, dinamakan sempena budak yang dikebumikan di sana.</p>
      <p>Dan ironinya: pencipta yang “menjadikan alam baharu” mengutuk seni-senimya sendiri (${la("devovitque suas artes")}). Untuk esei, ini ialah tuntutan yang kukuh: Ovid mempersembahkan ciptaan manusia sebagai menakjubkan dan berbahaya pada masa yang sama.</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "Ke dalam Laut Icarus",
  },
  {
    kicker: "Projek", title: "Projek kursus", sub: "empat petikan, dua pusat semakan",
    body: `
      <p class="lede">Projek kursus ialah baharu dengan CED 2025. Setiap musim panas program AP Latin mengeluarkan ${P.passages} petikan Latin asli yang dipelajari pelajar sepanjang tahun.</p>
      <ul>
        <li><b>Petikan:</b> ${P.prose} prosa dan ${P.poetry} puisi, masing-masing ${P.words[0]}–${P.words[1]} perkataan, daripada pelbagai pengarang, topik dan zaman. Setiap satu disertakan tajuk, atribusi, pengenalan ringkas, teks Latin, glosari perkataan yang tiada dalam senarai kosa kata wajib, dan ulasan ringkas. Ia dikeluarkan kepada guru melalui AP Digital Portfolio.</li>
        <li><b>Pusat semakan 1</b> (${P.cp1} mata): draf ringkasan bertulis bagi satu petikan.</li>
        <li><b>Pusat semakan 2</b> (${P.cp2} mata): satu produk atau pembentangan yang mentafsirkan satu petikan, disokong dengan bukti daripada teks.</li>
        <li>Guru anda menilai kedua-dua pusat semakan dengan rubrik CED; bersama-sama ia dikira ${M.WEIGHT.checkpoints}% daripada markah AP anda.</li>
      </ul>
      <p>Dalam peperiksaan, Soalan Respons Bebas 4 dan 5 masing-masing mencetak satu petikan, satu prosa dan satu puisi, seperti yang diberikan dalam kelas tetapi tanpa tajuk, atribusi, pengenalan, glosari atau ulasannya. Anda tidak akan tahu yang mana dua lebih awal, jadi sediakan kesemua empat.</p>
      <p>Cara menyediakan satu petikan: terjemahkannya secara harfiah dan semak setiap bentuk; tulis ringkasan dalam 4–5 ayat yang merangkumi permulaan, pertengahan dan pengakhirannya; senaraikan idea utamanya, sudut pandangannya, dan alat gayanya dengan perkataan Latin bagi setiap satu; dan pelajari konteks yang diberikan oleh pengenalan. Anda boleh membaca karya yang lebih besar tempat ia berasal, dalam bahasa Latin atau Inggeris, tetapi anda tidak diwajibkan, dan peperiksaan tidak memberi ganjaran untuknya.</p>
      <p>Atlas tidak boleh mencetak petikan tahun itu (ia dikeluarkan kepada bilik darjah), jadi FRQ latihannya menggunakan petikan domain awam yang sama panjang dan jenisnya.</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "Dua prosa, dua puisi",
  },
  {
    kicker: "Projek", title: "Menulis FRQ 4 dan 5", sub: "ringkasan dan esei pendek",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}: ${n} mata</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}: ${n} mata</li>` : `<li>${t}: ${n} mata</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "Sebelas mata",
  },
];

export const PLATES = {
  flight: { text: "Penerbangan dari Crete, ke utara di antara pulau-pulau; Icarus jatuh berhampiran pulau yang kemudian dipanggil Icaria (8.220-235).", facts: () => [['from', "Kreta"], ['falls', "Laut Icarus"]] },
  isles: { text: "Pulau-pulau yang dinamakan Ovid: Delos dan Paros ditinggalkan di belakang, Samos di sebelah kiri, Lebinthos dan Calymne di sebelah kanan.", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "Metamorphoses 8.188 sebagai jubin perkataan: kata kerja merah, pasangan yang sepadan biru.", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes: akusatif jamak feminin, objek bagi in.", facts: () => [] },
  feathers: { text: "Bulu, disusun mengikut turutan dari yang paling kecil, setiap satu lebih panjang daripada yang sebelumnya (8.189-190).", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "Benang mengikat bulu pada bahagian tengah (8.193).", facts: () => [] },
  wax: { text: "Lilin mengikatnya pada pangkal (8.193); matahari akan mencairkannya (8.226-227).", facts: () => [] },
  panpipe: { text: "Simile: seruling gembala daripada buluh yang panjangnya tidak sama (8.191-192).", facts: () => [] },
  ovidMeter: { text: "Baris 8.187-189 diimbas: setiap blok satu suku kata, yang panjang dua kali lebih lebar daripada yang pendek.", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "Rentak pembaca, satu suku kata pada satu masa.", facts: () => [] },
  sea: { text: "Terlalu rendah, dan percikan akan memberatkan bulu (8.205).", facts: () => [] },
  sun: { text: "Terlalu tinggi, dan matahari akan membakarnya (8.205).", facts: () => [] },
  middle: { text: "Jalan tengah: “medio … limite curras … inter utrumque vola” (8.203-206).", facts: () => [] },
  daedalus: { text: "Daedalus terbang di hadapan, seperti burung memimpin anak-anaknya dari sarang (8.213-215).", facts: () => [] },
  icarus: { text: "Icarus meninggalkan pemandunya, naik, dan jatuh apabila lilin cair (8.223-230).", facts: () => [] },
  passages: { text: "Empat petikan projek: dua prosa dan dua puisi, 100-150 perkataan setiap satu, dikeluarkan setiap musim panas.", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "Dua pusat semakan dalam kelas, dinilai oleh guru.", facts: () => [["Pusat semakan 1", `${P.cp1} points`], ["Pusat semakan 2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "Bahagian A: ringkasan, 4 mata (baris CED).", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "Bahagian B: esei pendek, 7 mata (baris CED).", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
