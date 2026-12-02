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
    kicker: "Bab 6", title: "Puisi Latin dan proyek kursus", sub: "puisi tanpa persiapan, Daedalus karya Ovid, dan esai proyek",
    body: `
      <p class="lede">Unit terakhir punya dua bagian: lebih banyak puisi Latin, dipilih oleh gurumu dan dibaca langsung tanpa persiapan, dan proyek kursus, empat bacaan baru yang kamu pelajari dengan saksama dan tuliskan pada ujian.</p>
      <p>Separuh bagian pilihan ganda adalah <b>membaca tanpa persiapan</b>: 26 dari 52 soal berasal dari bacaan yang belum pernah kamu lihat, oleh Pliny, Vergil, dan pengarang lain, sebagian ditulis khusus untuk ujian. Puisi di antaranya paling sering berupa heksameter daktilik. Jadi bab ini membaca puisi seperti yang diminta ujian: baris demi baris, tanpa komentar, mulai dari akhiran dan metrum.</p>
      <p>Puisinya adalah salah satu bacaan Teacher’s Choice yang disarankan CED: kisah Ovid tentang <b>Daedalus dan Icarus</b> (<i>Metamorphoses</i> 8.183–235). Ovid (43 SM–17 M) satu generasi lebih muda dari Vergil; <i>Metamorphoses</i> miliknya, selesai sekitar 8 M, adalah epos perubahan wujud dalam metrum yang sama dengan <i>Aeneid</i>, tetapi lebih cepat, lebih jenaka, dan lebih tertarik pada perasaan daripada pada kekaisaran. Gambar mengikuti penerbangan itu: ke utara dari Kreta, dengan Delos dan Paros di belakang, Samos di kiri dan Lebinthos serta Calymne di kanan, sampai Icarus naik terlalu tinggi dan jatuh ke laut yang menyandang namanya.</p>
      <p>Lalu <b>proyek kursus</b> (CED Unit 6): ${P.passages} bacaan di luar silabus, ${P.prose} prosa dan ${P.poetry} puisi, dirilis setiap musim panas; dua titik periksa di kelas; dan Free-Response Question 4 dan 5 pada ujian. Totalnya ${M.PROJECT_PTS} poin dan ${M.PROJECT_WEIGHT}% dari skor APmu.</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "Penerbangan dari Kreta",
  },
  {
    kicker: '6.1', title: "Membaca puisi tanpa persiapan", sub: "kata kerja dahulu, lalu akhiran, lalu metrum",
    body: `
      <p class="lede">Saat membaca tanpa persiapan, bacalah sebaris puisi dalam beberapa putaran: temukan kata kerjanya, lalu cocokkan setiap akhiran, lalu biarkan metrum menentukan apa yang masih terbuka dari akhiran.</p>
      ${poem(188, 189, "Ia berkata, dan mengirim pikirannya ke dalam seni-seni yang tak dikenal, dan membuat alam menjadi baru. Sebab ia menata bulu-bulu berurutan …")}
      <ol>
        <li><b>Kata kerja</b> (merah): ${la('dixit')}, ${la('dimittit')}. Akhirannya memberi subjek: ia, Daedalus.</li>
        <li><b>Akhiran</b>: ${la('animum')} adalah akusatif, objek dari ${la('dimittit')}; ${la('ignotas')} dan ${la('artes')} (biru) keduanya akusatif jamak feminin, jadi keduanya berpasangan, “seni-seni yang tak dikenal,” dan ${la('in')} dengan akusatif berarti “ke dalam.” Pasangan itu membingkai paruh kedua baris, pola kesukaan Ovid dan Vergil.</li>
        <li><b>Metrum</b>: ketika sebuah akhiran bisa dua hal, pindailah. -a di akhir pendek pada nominatif dan panjang pada ablatif tunggal; metrum memberi tahu yang mana.</li>
      </ol>
      <p>Kebiasaan lain yang berguna: sebuah <b>partisip</b> milik sebuah kata benda dan sering menyembunyikan seluruh anak kalimat (${la("motaque pependit in aura")}, “ia menggantung di udara yang telah ia gerakkan”); <b>-que</b> menyambung kata yang ditempelinya dengan apa yang datang sebelumnya; sebuah <b>ablatif</b> tanpa preposisi biasanya berarti sarana, cara, atau ablatif absolut; puisi menghilangkan ${la('esse')} dan memakai bentuk pendek (${la('maduere')} = ${la('maduerunt')}).</p>
      <p><i>Pada ujian:</i> soal tanpa persiapan menanyakan arti sebuah kata dalam konteks, kasus dan fungsi sebuah kata benda, apa yang dirujuk sebuah pronomina, dan terjemahan terbaik sebuah frasa. Bacalah seluruh bacaan sekali sebelum menjawab apa pun.</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "Sebaris Ovid, dibaca tanpa persiapan",
  },
  {
    kicker: '6.1', title: "Daedalus membuat sayap", sub: "Metamorphoses 8.183–195",
    body: `
      <p class="lede">Terkurung di Kreta oleh Raja Minos, sang penemu Daedalus memutuskan bahwa jika darat dan laut tertutup, langit terbuka.</p>
      ${poem(183, 187, "Daedalus sementara itu, membenci Kreta dan pengasingannya yang lama, dan tersentuh cinta akan tempat kelahirannya, terkurung oleh laut. “Meskipun ia menutup daratan dan ombak,” katanya, “langit setidaknya terbuka; kita akan pergi lewat sana: Minos boleh menguasai segalanya, ia tidak menguasai udara.”")}
      <p>Perhatikan pengulangan dengan putaran: ${la("possideat … non possidet")}, “biarlah ia menguasai … ia tidak menguasai,” dan kata ${la('aera')}, udara, disimpan untuk akhir. Lalu pekerjaannya:</p>
      ${poem(189, 195, "… Sebab ia menata bulu-bulu berurutan, dimulai dari yang terkecil, satu yang panjang menyusul yang lebih pendek, sehingga kamu mengira bulu-bulu itu tumbuh di lereng: begitulah dahulu seruling gembala naik sedikit demi sedikit dari buluh yang panjangnya tak sama; lalu ia mengikat bagian tengahnya dengan benang dan bagian bawahnya dengan lilin, dan, setelah tertata demikian, melengkungkannya sedikit, untuk meniru burung sejati. Si anak Icarus berdiri di sampingnya …")}
      <p>Gambar membangun sayap seperti Ovid: bulu-bulu (merah) disusun dari yang terkecil ke atas, masing-masing lebih panjang dari sebelumnya (${la("longam breviore sequenti")}, ablatif absolut: “satu yang panjang, satu yang lebih pendek menyusul”), benang di bagian tengah dan lilin di dasar (biru), lalu lengkungan lembut. <b>Perumpamaan</b> seruling gembala (${la('fistula')}) memberi bentuknya: buluh dengan panjang yang meningkat.</p>
      <p><b>Susunan kata</b> Ovid pantas diperhatikan: ${la("lino medias et ceris alligat imas")} menempatkan dua pasangan sejajar (benang–bagian tengah, lilin–bagian bawah), dengan kata kerja di antaranya. Dan perhatikan gelar yang diberikan puisi kepada Daedalus: ia membuat alam menjadi baru (${la("naturamque novat")}). Pertanyaan kisah ini adalah apakah ia seharusnya melakukannya.</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "Bulu-bulu disusun dari yang terkecil",
  },
  {
    kicker: '6.1', title: "Memindai Ovid", sub: "heksameter yang sama, dengan sentuhan yang lebih ringan",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "Minos boleh menguasai segalanya, ia tidak menguasai udara.")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "Baris 8.187–189 dipindai",
  },
  {
    kicker: '6.2', title: "Jalan tengah", sub: "Metamorphoses 8.200–216",
    body: `
      <p class="lede">Sayap-sayap telah selesai. Daedalus mengujinya, lalu memberi putranya peringatan yang menjadi poros seluruh kisah.</p>
      ${poem(203, 208, "Ia juga mengajari putranya: “Icarus,” katanya, “aku menasihatimu untuk berlari di jalan tengah, agar, jika kamu terbang terlalu rendah, air tidak memberati bulu-bulumu, atau, jika terlalu tinggi, api tidak membakarnya: terbanglah di antara keduanya. Dan aku tidak menyuruhmu memandang Bootes atau Helice atau pedang terhunus Orion: ambillah jalan dengan aku sebagai penuntunmu!”")}
      <p>Tata bahasa sebuah peringatan: ${la("moneo, ne … unda gravet … ignis adurat")}, sebuah klausa <b>tujuan negatif</b> (atau ketakutan) dengan subjungtif; dua syarat, ${la("si demissior ibis … si celsior")}, dengan komparatif (“terlalu rendah,” “terlalu tinggi”). Imperatif datang terakhir dan pendek: ${la("inter utrumque vola")}; ${la("me duce carpe viam")}, dengan ablatif absolut, ${la("me duce")}, “dengan aku sebagai pemimpin.”</p>
      <p>Pada gambar, Daedalus (biru) tetap di pita tengah yang pucat; Icarus (merah) mengikuti, naik ke arah matahari, dan jatuh. Ovid menyiapkan kejatuhan itu dengan perasaan: saat memasang sayap, pipi sang orang tua basah dan tangannya gemetar (${la("genae maduere seniles, et patriae tremuere manus")}), dan ia mencium putranya ${la("non iterum repetenda")}, “ciuman yang tak akan terulang.” Lalu sebuah <b>perumpamaan</b>: ia terbang di depan seperti burung yang telah memimpin anak-anaknya dari sarang tinggi ke udara.</p>
      <p>Seorang nelayan, seorang gembala, dan seorang petani membajak melihat ke atas dan mengira mereka dewa (8.217–220): Ovid menunjukkan keajaiban itu dari tanah sebelum bencana.</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "Antara laut dan matahari",
  },
  {
    kicker: '6.2', title: "Jatuhnya Icarus", sub: "Metamorphoses 8.220–235",
    body: `
      <p class="lede">Melewati pulau-pulau, sang anak mulai menikmati penerbangannya yang berani, meninggalkan penuntunnya dan naik. Matahari melunakkan lilin.</p>
      ${poem(223, 230, "ketika sang anak mulai bersukacita dalam penerbangannya yang berani dan meninggalkan pemimpinnya dan, tertarik oleh hasrat akan langit, memacu jalannya lebih tinggi. Dekatnya matahari yang membakar melunakkan lilin yang harum, pengikat bulu-bulu itu; lilin itu telah meleleh: ia mengibaskan lengannya yang telanjang, dan, tanpa dayung, ia tidak menangkap udara, dan mulutnya, berteriak memanggil nama ayahnya, ditelan air biru tua, yang mengambil namanya darinya.")}
      ${poem(231, 235, "Tetapi sang ayah yang malang, bukan lagi seorang ayah, berkata “Icarus,” katanya, “Icarus, di mana kamu? Di wilayah mana harus kucari kamu?” “Icarus” terus ia ucapkan: ia melihat bulu-bulu di atas ombak dan mengutuk seni-seninya sendiri, dan membaringkan jasad itu dalam sebuah makam, dan tanah itu dinamai dari yang dimakamkan di sana.")}
      <p>Carilah apa yang membuat akhir ini mengharukan: <b>pengulangan</b> ${la("Icare")} tiga kali, masing-masing dengan kata kerja berbeda (${la("dixit, dixit, dicebat")}); paradoks ${la("pater infelix, nec iam pater")}, “seorang ayah yang bukan lagi ayah”; <b>metafora</b> ${la("remigio … carens")}, “tanpa dayung,” lengannya kini dayung tanpa bilah; dan <b>etiologi</b>, penjelasan sebuah nama, pada kedua akhir: Laut Icaria (${la("quae nomen traxit ab illo")}) dan tanah, Icaria, yang dinamai dari sang anak yang dimakamkan di sana.</p>
      <p>Dan ironinya: sang penemu yang “membuat alam menjadi baru” mengutuk seni-seninya sendiri (${la("devovitque suas artes")}). Untuk sebuah esai, ini klaim yang kuat: Ovid menampilkan penemuan manusia sebagai hal yang menakjubkan sekaligus berbahaya.</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "Ke dalam Laut Icaria",
  },
  {
    kicker: "Proyek", title: "Proyek kursus", sub: "empat bacaan, dua titik periksa",
    body: `
      <p class="lede">Proyek kursus adalah hal baru sejak CED 2025. Setiap musim panas program AP Latin merilis ${P.passages} bacaan Latin asli yang dipelajari siswa sepanjang tahun.</p>
      <ul>
        <li><b>Bacaannya:</b> ${P.prose} prosa dan ${P.poetry} puisi, masing-masing ${P.words[0]}–${P.words[1]} kata, dari berbagai pengarang, topik, dan periode. Masing-masing disertai judul, atribusi, pengantar singkat, teks Latin, glosarium kata-kata yang tidak ada pada daftar kosakata wajib, dan komentar singkat. Bacaan itu dirilis kepada guru melalui AP Digital Portfolio.</li>
        <li><b>Titik periksa 1</b> (${P.cp1} poin): draf ringkasan tertulis dari satu bacaan.</li>
        <li><b>Titik periksa 2</b> (${P.cp2} poin): sebuah produk atau presentasi yang menafsirkan satu bacaan, didukung dengan bukti dari teks.</li>
        <li>Gurumu menilai kedua titik periksa dengan rubrik CED; bersama-sama keduanya bernilai ${M.WEIGHT.checkpoints}% dari skor APmu.</li>
      </ul>
      <p>Pada ujian, Free-Response Question 4 dan 5 masing-masing mencetak satu bacaan, satu prosa dan satu puisi, seperti yang diberikan di kelas tetapi tanpa judul, atribusi, pengantar, glosarium, atau komentarnya. Kamu tidak akan tahu dua yang mana sebelumnya, jadi persiapkan keempatnya.</p>
      <p>Cara menyiapkan sebuah bacaan: terjemahkan secara harfiah dan periksa setiap bentuk; tulis ringkasan dalam 4–5 kalimat yang mencakup awal, tengah, dan akhirnya; daftar gagasan utamanya, sudut pandangnya, dan piranti gayanya dengan bahasa Latin untuk masing-masing; dan pelajari konteks yang diberikan pengantar. Kamu boleh membaca karya yang lebih besar tempat bacaan itu berasal, dalam bahasa Latin atau Inggris, tetapi tidak wajib, dan ujian tidak memberi nilai untuk itu.</p>
      <p>Atlas tidak dapat mencetak bacaan tahun ini (bacaan itu dirilis ke ruang kelas), jadi FRQ latihannya memakai bacaan domain publik dengan panjang dan jenis yang sama.</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "Dua prosa, dua puisi",
  },
  {
    kicker: "Proyek", title: "Menulis FRQ 4 dan 5", sub: "ringkasan dan esai pendek",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}: ${n} poin</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}: ${n} poin</li>` : `<li>${t}: ${n} poin</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "Sebelas poin",
  },
];

export const PLATES = {
  flight: { text: "Penerbangan dari Kreta, ke utara di antara pulau-pulau; Icarus jatuh dekat pulau yang kelak disebut Icaria (8.220-235).", facts: () => [['from', "Kreta"], ['falls', "Laut Icaria"]] },
  isles: { text: "Pulau-pulau yang disebut Ovid: Delos dan Paros ditinggalkan di belakang, Samos di kiri, Lebinthos dan Calymne di kanan.", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "Metamorphoses 8.188 sebagai kartu kata: kata kerja merah, pasangan yang sepadan biru.", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes: akusatif jamak feminin, objek dari in.", facts: () => [] },
  feathers: { text: "Bulu-bulu, disusun berurutan dari yang terkecil, masing-masing lebih panjang dari yang sebelumnya (8.189-190).", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "Benang mengikat bulu-bulu di bagian tengah (8.193).", facts: () => [] },
  wax: { text: "Lilin mengikatnya di dasar (8.193); matahari akan melelehkannya (8.226-227).", facts: () => [] },
  panpipe: { text: "Perumpamaan: seruling gembala dari buluh yang panjangnya tak sama (8.191-192).", facts: () => [] },
  ovidMeter: { text: "Baris 8.187-189 dipindai: setiap blok adalah satu suku kata, yang panjang dua kali selebar yang pendek.", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "Ketukan pembaca, satu suku kata demi satu.", facts: () => [] },
  sea: { text: "Terlalu rendah, dan percikan air akan memberati bulu-bulu (8.205).", facts: () => [] },
  sun: { text: "Terlalu tinggi, dan matahari akan membakarnya (8.205).", facts: () => [] },
  middle: { text: "Jalan tengah: “medio … limite curras … inter utrumque vola” (8.203-206).", facts: () => [] },
  daedalus: { text: "Daedalus terbang di depan, seperti burung yang memimpin anak-anaknya dari sarang (8.213-215).", facts: () => [] },
  icarus: { text: "Icarus meninggalkan penuntunnya, naik, dan jatuh ketika lilin meleleh (8.223-230).", facts: () => [] },
  passages: { text: "Empat bacaan proyek: dua prosa dan dua puisi, masing-masing 100-150 kata, dirilis setiap musim panas.", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "Dua titik periksa di kelas, dinilai oleh guru.", facts: () => [["Titik periksa 1", `${P.cp1} points`], ["Titik periksa 2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "Bagian A: ringkasan, 4 poin (baris-baris dari CED).", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "Bagian B: esai pendek, 7 poin (baris-baris dari CED).", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
