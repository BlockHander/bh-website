// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "aturan keputusan (2026-27)", "jika tidak"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "setiap jawaban ya", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "kata rubrik"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Sustained Investigation", sub: "inkuiri, latihan, eksperimen, dan revisi",
    body: `
      <p class="lede">Portofolio AP 2-D Art and Design tidak punya ujian tertulis. ${M.SI.share}% dari skor berasal dari satu bagian: <b>Sustained Investigation</b> yang terdiri dari ${M.SI.images} gambar, setahun berkarya yang dipandu oleh pertanyaan pilihanmu.</p>
      <p>Rubrik mendefinisikannya: sustained investigation adalah ${q(`kajian mendalam berbasis inkuiri atas bahan, proses, dan gagasan seiring waktu`)}. CED menyebutnya ${q("karya yang dipersatukan oleh satu inkuiri pemandu")}. Ia melibatkan latihan, eksperimen, dan revisi, dan diharapkan menunjukkan sintesis bahan, proses, dan gagasan yang terampil.</p>
      <p>Gambar ini memenuhi dinding dengan ${M.SI.images} gambar milik satu siswi hipotetis, dalam urutan pilihannya. Benang merah adalah inkuirinya: satu pertanyaan yang mengalir melalui semuanya. Tiap cetakan melapisi lembaran biru tembus cahaya di atas cakram merah, yaitu jam saat ia membuatnya; di sepanjang gambar, jumlah dan urutan lapisan berubah, karena itulah yang ia selidiki.</p>
      <p>Bab ini mengikuti bagian tersebut dari awal sampai akhir: apa yang diminta; apa beda inkuiri dan tema; cara menghasilkan kemungkinan dan meriset; apa arti latihan, eksperimen, dan revisi menurut rubrik; bagaimana bahan, proses, dan gagasan berhubungan; bagaimana tiap dari empat baris rubrik dinilai; tulisan dan kolom untuk setiap gambar; mengutip sumber dan aturan tentang AI; dan merencanakan satu tahun. Selected Works, ${M.SW.share}% sisanya, ada di Bab 7.</p>`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "Lima belas gambar, satu inkuiri",
  },
  {
    kicker: '6.1', title: "Apa yang diminta bagian ini", sub: "15 gambar: karya, proses, dan detail",
    body: `
      <p class="lede">Kamu mengumpulkan ${M.SI.images} gambar digital. Gambar-gambar itu dinilai bersama, sebagai satu kumpulan bukti, bukan satu per satu.</p>
      <p>CED mewajibkan ${M.SI.images} gambar itu menunjukkan:</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>Gambar boleh berupa <b>karya jadi</b>, <b>dokumentasi proses</b> (studi, uji coba, karya yang sedang dikerjakan), dan <b>detail</b>. Gambar detail sebaiknya dikumpulkan hanya bila penting untuk melihat close-up sebuah karya sebagai bukti latihan, eksperimen, dan revisi atau sintesis. Gambar proses harus memberi gambaran tentang inkuiri, pemikiran, dan cara berkaryamu. Pedoman penilaian menyatakan karya jadi dan dokumentasi proses dinilai dengan kriteria yang sama.</p>
      <p>Tidak ada <b>urutan yang diwajibkan</b>. Susun gambar-gambar itu agar paling baik menunjukkan perkembangan investigasi, dan pikirkan bagaimana hubungannya dengan tulisanmu. Pada gambar ini, ${M.SI.images} milik siswi hipotetis itu terdiri dari ${M.KIND_N('work')} karya, ${M.KIND_N('process')} gambar proses, dan ${M.KIND_N('detail')} detail; tag menandai gambar yang ukurannya ia isi sebagai N/A.</p>
      <p>Bentuk 2-D apa pun boleh: desain grafis, pencitraan digital, fotografi, kolase, desain kain, tenun, desain busana, ilustrasi busana, lukisan, dan seni cetak termasuk di antara kemungkinannya, begitu pula gambar diam dari video atau film dan gambar komposit. Karya boleh berasal dari kelas atau waktumu sendiri, dan boleh mencakup lebih dari satu tahun ajaran. Karya dari bagian ini juga boleh dikumpulkan di Selected Works, tetapi tidak harus.</p>`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "Karya, proses, dan satu detail",
  },
  {
    kicker: '6.2', title: "Inkuiri, bukan tema", sub: "aturan keputusan pertama dalam rubrik",
    body: `
      <p class="lede">Baris A rubrik dimulai dengan satu pertanyaan, dan banyak portofolio berhenti di situ: apakah bukti tertulis mengidentifikasi inkuiri <i>dengan menjelaskan penemuan dan eksplorasi</i>?</p>
      <p>Rubrik menambahkan: ${q("Pertanyaan atau pernyataan yang hanya mengidentifikasi tema atau topik bukanlah inkuiri.")} Istilahnya membuat perbedaannya tegas:</p>
      <ul>
        <li><b>Inkuiri</b>: ${q(M.TERMS.inquiry)}.</li>
        <li><b>Tema</b>: ${q(M.TERMS.theme)}.</li>
      </ul>
      <p>Tema mengatakan karya itu tentang <i>apa</i>. Inkuiri mengatakan apa yang akan kamu <i>temukan</i> lewat berkarya: bahan, proses, atau gagasan mana yang akan kamu uji, dan apa yang bisa berubah. Tanda tanya tidak otomatis membuat inkuiri (${q(M.STATEMENTS[2].text)} hanya menyebut tema), dan inkuiri tidak harus berupa pertanyaan: sebuah pernyataan bisa menguraikan apa yang akan dieksplorasi.</p>
      <p>Gambar ini melewatkan enam pernyataan hipotetis melalui gerbang:</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>inkuiri</b>" : "tema atau topik"]))}
      <p>Ujiannya bukan ambisi atau panjang. Inkuiri yang singkat lolos bila ia menjelaskan penemuan dan eksplorasi; paragraf panjang yang penuh perasaan tentang suatu subjek tetap gagal.</p>`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "Inkuiri, atau tema?",
  },
  {
    kicker: '6.2', title: "Pertanyaan yang tumbuh", sub: "merumuskan dan menyempurnakan inkuiri (Skill 1.B, 2.A)",
    body: `
      <p class="lede">Inkuiri biasanya dirumuskan di awal pengembangan portofolio, dari pengalaman dan gagasanmu sendiri, lalu dikembangkan sepanjang jalan. Pertanyaan terus dirumuskan, didokumentasikan, dikembangkan, dan dievaluasi.</p>
      <p>CED mendaftar cara menemukannya: merefleksikan dokumentasi pengalamanmu; memikirkan karya, pengetahuan, keterampilan, niat, dan tujuan yang lalu dan sekarang; bertanya tentang bahan, proses, dan gagasan; menulis pertanyaan terbuka yang diawali <i>bagaimana jika</i>, <i>bagaimana</i>, <i>mengapa</i>; mengelompokkan pertanyaan yang serupa; dan mengevaluasi serta meranking pertanyaan menurut <b>potensi penemuannya</b>. Bertukar umpan balik dengan teman sekelas tentang apakah pertanyaan satu sama lain bisa menopang setahun berkarya.</p>
      <p>Berkarya kemudian menjawab pertanyaan itu dan mengubahnya. Pada gambar ini seorang siswi hipotetis memulai di ${M.QUESTS[0].when} dengan ${q(M.QUESTS[0].q)} Ujiannya menunjukkan bahwa ${M.QUESTS[0].found}, sehingga pada ${M.QUESTS[1].when} ia bertanya ${q(M.QUESTS[1].q)} Kritik menunjukkan bahwa ${M.QUESTS[1].found}, dan pada ${M.QUESTS[2].when} pertanyaannya adalah ${q(M.QUESTS[2].q)}</p>
      <p>Setiap versi lebih sempit dan lebih bisa diuji daripada sebelumnya, dan setiap perubahan datang dari sesuatu yang terungkap oleh karyanya. Jejak itu, yang didokumentasikan dalam gambar dan tulisan, adalah yang disebut rubrik inkuiri yang <b>memandu</b> investigasi: ${q(M.TERMS.guides)}.</p>`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "Sebuah pertanyaan, direvisi lewat berkarya",
  },
  {
    kicker: '6.3', title: "Menghasilkan kemungkinan", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "Sembilan kemungkinan, satu ditindaklanjuti",
  },
  {
    kicker: '6.3', title: "Riset, tradisi, dan konteks", sub: "menyelidiki bahan, proses, dan gagasan (Skill 1.C–1.E)",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "Satu bahan, tiga sumber, dua pertanyaan",
  },
  {
    kicker: '6.4', title: "Latihan, eksperimen, revisi", sub: "tiga kata dalam rubrik, beserta definisinya",
    body: `
      <p class="lede">Baris B dinilai dari latihan, eksperimen, dan revisi, dan rubrik mendefinisikan masing-masing. Pakai kata-katanya persis saat kamu menulis.</p>
      ${tbl(['term', "istilah rubrik", "pada gambar"], [["<b>Latihan</b>", q(M.TERMS.practice), `satu studi garis dicoba ${M.PRACTICE_N} kali; garisnya makin mantap`], ["<b>Eksperimen</b>", q(M.TERMS.experimentation), "satu motif, satu variabel berubah per kotak"], ["<b>Revisi</b>", q(M.TERMS.revision), "sebuah cetakan diubah setelah berhenti untuk mengevaluasinya"]])}
      <p>CED menambahkan rincian. Latihan harus mendukung pembelajaran dan perkembangan. Eksperimen bisa dimulai dari pertanyaan sesederhana <i>Bagaimana jika…?</i>; ia melibatkan mencoba sesuatu yang berbeda, dan hasilnya bisa mengejutkan. Revisi bisa spontan (perubahan cepat saat berkarya) atau metodis (perubahan besar setelah berhenti untuk mengevaluasi), dan sering didasarkan pada mempertemukan <b>keadaan nyata dan keadaan yang diinginkan</b> dari karya itu.</p>
      <p>Eksperimen pada gambar ini mengubah satu variabel sekali waktu: ${M.TRIALS.slice(1).map(t => t.v).join(', ')}. Mengubah satu hal sekali waktu membuat hasil bisa dibaca: kamu bisa mengatakan apa penyebab perbedaannya.</p>
      <p>Ketiganya hanya dihitung untuk baris B bila berhubungan dengan investigasi. Lima belas eksperimen yang tak berkaitan menunjukkan rasa ingin tahu, bukan sustained investigation.</p>`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "Latihan, eksperimen, revisi",
  },
  {
    kicker: '6.4', title: "Dokumentasi proses", sub: "bukti perkembangan dan kepenulisan karya sendiri",
    body: `
      <p class="lede">Sepanjang investigasi, kamu mendokumentasikan latihan, eksperimen, dan revisimu dengan gambar dan kata-kata. Dari catatan itu kamu memilih gambar yang paling baik menunjukkannya.</p>
      <p>Istilah dalam rubrik: <b>dokumentasi proses</b> adalah ${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>Dapat mencakup studi atau bahan eksplorasi apa pun yang kamu pakai, selama jelas menunjukkan kepenulisan karyamu dan perkembangan gagasan, bahan, dan proses.</li>
        <li>Gambar proses harus menunjukkan bukti latihan, eksperimen, dan revisi, atau sintesis: gambaran tentang inkuiri, pemikiran, dan cara berkaryamu.</li>
        <li>Untuk gambar yang mendokumentasikan proses atau menunjukkan detail, isi N/A pada ukuran. Untuk karya jadi, tulis tinggi × lebar × kedalaman dalam inci; untuk karya digital atau virtual, ukuran tampilan yang dimaksudkan.</li>
        <li>Pedoman penilaian memperingatkan: dokumentasi proses saja tidak membuktikan kepenulisan karya. Pembaca mencari hubungan visual dan sintesis antara gambar proses dan karya.</li>
      </ul>
      <p>Gambar ini mengikuti satu karya hipotetis: ${M.STAGES.slice(0, -1).join(', a ')}, lalu cetakan jadi ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in, dan detail tempat tiga lapisan tumpang tindih, bukti yang terlalu kecil untuk terlihat pada keseluruhan gambar.</p>
      <p>Fotolah selagi berjalan. CED memperingatkan bahwa gambar yang tidak jelas, tidak fokus, kurang kontras, terdistorsi, terlalu terang atau gelap, atau dengan latar yang mengganggu tidak mendukung keberhasilan.</p>`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "Tahapan, sebuah karya, sebuah detail",
  },
  {
    kicker: '6.5', title: "Bahan, proses, dan gagasan", sub: "tak berhubungan, berhubungan, tersintesis",
    body: `
      <p class="lede">Setiap karya dibuat dari tiga jenis komponen, dan baris C menanyakan bagaimana hubungan di antaranya.</p>
      ${tbl(['component', "istilah rubrik"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>Istilah tersebut menambahkan: ${q(M.AI_NOT_MATERIAL)}</p>
      <p>CED menjelaskan tiga kemungkinan: bahan, proses, dan gagasan bisa tidak berhubungan atau terputus dalam sebuah karya; bisa berhubungan atau terhubung; atau bisa <b>tersintesis</b>, yaitu ${q(M.TERMS.synthesis)}. Gambar ini menggerakkan ketiga bidang melalui keadaan-keadaan itu, yang merupakan tiga poin skor baris C.</p>
      <p>Tulislah tentang komponen yang kurang kentara. Contoh CED: gambar pohon yang dibuat dengan ranting hangus di atas kertas yang ditemukan di tanah. Alih-alih ${q("arang di atas kertas")} dan ${q('drawing')}, tulis bahan ${q("ranting terbakar di atas kertas temuan")} dan proses ${q("mencari, membakar, mendaur ulang, dan menggambar observasi")}. Versi kedua menunjukkan bagaimana bahan dan proses membawa gagasan.</p>
      <p>Contoh CED tentang bergerak menuju sintesis: seorang siswa yang menyelidiki dampak negatif manusia terhadap lingkungan dengan fotografi digital bisa beralih ke proses <b>anthotype</b>, membuat gambar fana dengan bahan peka cahaya dari tumbuhan, sehingga bahan dan prosesnya sendiri mengatakan apa yang dikatakan gagasan.</p>`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "Tiga komponen menyatu",
  },
  {
    kicker: '6.6', title: "Baris A: Inkuiri", sub: "bukti tertulis dan visual tentang sebuah inkuiri",
    body: `
      <p class="lede">Baris A membaca jawabanmu atas perintah menulis 1 lalu gambar-gambarnya. Aturan keputusannya berjalan berurutan, dimulai dari poin skor 1; “tidak” yang pertama menentukan skor.</p>
      ${rule('A')}
      <p>Aturan pertama membawa catatan dari halaman 6.2: pertanyaan atau pernyataan yang hanya mengidentifikasi tema atau topik bukanlah inkuiri, dan mendapat skor 1 sekuat apa pun gambarnya. Aturan 2 menanyakan apakah gambar menunjukkan inkuiri sedang dieksplorasi; <b>eksplorasi</b> adalah ${q("perjalanan eksperimen dan penemuan yang diarahkan oleh inkuiri")}. Aturan 3 menanyakan apakah inkuiri <b>memandu</b> perkembangan: apakah ia memimpin eksperimen terarah, pilihan komposisi, keputusan bahan, atau pendalaman konseptual yang menghasilkan perubahan yang terlihat.</p>
      ${desc('A')}
      <p>Gambar ini menuruni tangga bersama tiga portofolio hipotetis. Portofolio yang inkuirinya jelas dan gambarnya mengeksplorasinya, tetapi karyanya berhenti berubah lebih awal, berhenti di aturan 3: skor 2.</p>`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "Baris A, keputusan demi keputusan",
  },
  {
    kicker: '6.6', title: "Baris B: Latihan, eksperimen, revisi", sub: "bukti visual, dan tulisan yang menjelaskannya",
    body: `
      <p class="lede">Baris B membaca jawabanmu atas perintah menulis 2 bersama dengan gambar. Ia membutuhkan kedua jenis bukti, dan skor tertinggi menuntut masing-masing melakukan sesuatu yang spesifik.</p>
      ${rule('B')}
      ${desc('B')}
      <p>Perhatikan lompatannya. Untuk skor 2, bukti visual dan tertulis tentang latihan, eksperimen, dan revisi harus <i>berhubungan</i> dengan investigasi. Untuk skor 3, gambar harus <i>menunjukkan perkembangan</i> (${q(M.TERMS.development)}) dan tulisan harus <i>menjelaskan cara</i> investigasi berkembang. Tulisan yang mendaftar langkah (“Aku membuat satu cetakan, lalu satu lagi”) berhubungan; tulisan yang mengatakan apa yang ditunjukkan tiap uji coba dan bagaimana karya berikutnya berubah karenanya menjelaskan perkembangan.</p>
      <p>Gambar proses yang kuat membuat perkembangan terlihat: uji coba di samping karya yang diubahnya, atau sebelum dan sesudah.</p>`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "Baris B, keputusan demi keputusan",
  },
  {
    kicker: '6.6', title: "Baris C dan D: sintesis dan keterampilan 2-D", sub: "dinilai dari gambar saja",
    body: `
      <p class="lede">Baris C dan D dinilai dari bukti visual. Pada baris C, bukti tertulis tidak dinilai, tetapi membaca jawabannya dapat menjadi masukan bagi bukti hubungan visual.</p>
      <p><b>Baris C: Bahan, Proses, dan Gagasan.</b></p>
      ${rule('C')}
      <p><b>Baris D: Keterampilan 2-D.</b> Tingkatnya didefinisikan: dasar berarti ${M.LEVELS.rudimentary}; menengah, ${M.LEVELS.moderate}; baik, ${M.LEVELS.good}; tingkat lanjut, ${M.LEVELS.advanced}.</p>
      ${rule('D')}
      <p>Aturan ketiga baris D adalah yang perlu direncanakan: skor 3 membutuhkan <b>rentang keterampilan baik hingga tingkat lanjut di seluruh karya</b>, bukan satu karya andalan. Satu karya tingkat lanjut di antara yang lemah berhenti di skor 2.</p>
      <p>Keterampilan 2-D adalah elemen (${M.ELEMENTS.join(', ')}) dan prinsip (${M.PRINCIPLES.join(', ')}). Pedoman penilaian menambahkan: ${q("Citra otomatis bukan bukti keterampilan.")} Kriteria evaluasi berlaku sama untuk semua media.</p>`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "Baris C dan D",
  },
  {
    kicker: '6.6', title: "Cara baris-baris itu dijumlahkan", sub: "baris yang mandiri, berbobot; mayoritas bukti",
    body: `
      <p class="lede">${M.SI.images} gambar dievaluasi secara kolektif berdasarkan empat kriteria, masing-masing dinilai terpisah dengan skala 1 sampai 3.</p>
      <p>Catatan penilaian umum: nilai setiap baris secara mandiri dengan kriteria rubrik, aturan keputusan, dan <b>mayoritas bukti</b>; mulai dari poin skor 1; skor bisa berbeda antar baris. Istilahnya mendefinisikan mayoritas bukti sebagai ${q(M.TERMS.preponderance)}. Pada baris hipotetis di gambar ini, ${M.PREP.k} dari ${M.PREP.of} gambar menunjukkan kriteria itu: lebih dari separuh. Satu gambar yang gemilang tidak menopang sebuah baris; satu gambar yang lemah pun tidak menenggelamkannya.</p>
      <p>Skor bagian dihitung dari bobot relatif keempat baris:</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', "Inkuiri", `${W.A}%`], ['B', "Latihan, eksperimen, dan revisi", `${W.B}%`], ['C', "Bahan, proses, dan gagasan (sintesis)", `${W.C}%`], ['D', "Keterampilan 2-D", `${W.D}%`]])}
      <p>Baris B dan C bersama menyumbang ${W.B + W.C}% dari bagian ini. Gambar ini memutar tiga portofolio hipotetis dengan pola berbeda: baris-barisnya memang mandiri, sehingga sebuah portofolio bisa mendapat 1 untuk inkuiri dan 3 untuk sintesis.</p>
      <p>Setiap bagian dibaca oleh sedikitnya ${M.READERS} pembaca. Cara skor bagian digabung menjadi skor AP 1 sampai 5 ada di Bab 7.</p>`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "Empat baris, berbobot",
  },
  {
    kicker: '6.7', title: "Tulisan dan kolom isian", sub: "dua perintah masing-masing 850 karakter; lima kolom per gambar",
    body: `
      <p class="lede">Kamu menjawab dua perintah, maksimal ${M.SI.prompt} karakter masing-masing, termasuk spasi. Ejaan, tata bahasa, dan tanda baca tidak dievaluasi; relevansi dievaluasi.</p>
      <p><b>Perintah 1</b> (dinilai di baris A): ${q(M.PROMPTS[0])}</p>
      <p><b>Perintah 2</b> (dinilai di baris B): ${q(M.PROMPTS[1])}</p>
      <p>Jawaban yang paling berhasil jelas berhubungan dengan gambar, menjawab perintah secara langsung dan lengkap, dan memberikan bukti sustained investigation berbasis inkuiri melalui latihan, eksperimen, dan revisi.</p>
      <p>Untuk setiap gambar, kamu juga mengidentifikasi:</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} karakter, termasuk spasi` : "N/A untuk gambar proses atau detail"]))}
      <p>Proses mendapat ${F('proc').max} karakter di sini, dibandingkan ${M.SW_PROC} di Selected Works: ruang untuk menyebutkan uji coba dan perubahan di balik setiap gambar.</p>
      <p>Contoh jawaban hipotetis untuk perintah 1, ${M.SAMPLE1_LEN} karakter: ${q(M.SAMPLE1)} Jawaban itu menyebut proses yang diuji pada sebuah gagasan, mengatakan apa yang ditemukan, dan bagaimana riset serta AI chat membentuk pertanyaan, bukan gambarnya.</p>`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "Dua perintah dan lima kolom",
  },
  {
    kicker: '6.8', title: "Integritas, sumber, dan AI", sub: "Artistic Integrity Agreement dan aturan AI 2026-27",
    body: `
      <p class="lede">Semua karya yang dikumpulkan harus ciptaan aslimu. Saat mengumpulkan, kamu menyatakan: ${q(M.AFFIRM)}</p>
      <p><b>Karya yang sudah ada.</b> Setiap pengumpulan yang memakai foto, gambar, atau karya apa pun yang sudah ada harus keduanya:</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>Cantumkan sumber di kolom sitasi gambar. <b>Citra otomatis</b> adalah ${q(M.TERMS.automated)} Ia dihitung sebagai bahan sumber yang sudah ada, harus dikutip dan ditransformasi, dan tidak boleh menjadi komponen visual utama karya akhir.</p>
      <p><b>AI</b>, sebagaimana dinyatakan pedoman penilaian 2026-27:</p>
      ${tbl(['allowed', "tidak diizinkan"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>Jika citra AI generatif muncul dalam karya akhir yang dikumpulkan, pembaca tidak mengkreditkannya sebagai bukti dan hanya menilai bagian yang dibuat siswa. Tidak mengutip karya yang sudah ada, memakai AI generatif untuk karya akhir, atau mengaku-aku karya orang lain dapat membuat College Board membatalkan skor. Karya yang sama tidak boleh dikumpulkan untuk lebih dari satu portofolio AP Art and Design.</p>`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "Di mana AI diizinkan",
  },
  {
    kicker: '6.9', title: "Merencanakan satu tahun", sub: "dari kemungkinan pertama sampai tenggat Mei",
    body: `
      <p class="lede">AP Digital Portfolio dibuka pada ${M.OPENS}. Tenggatnya ${M.DEADLINE}. Di antaranya ada setahun berkarya, dan ${M.SI.images} gambar lebih sedikit daripada kedengarannya bila kamu menghitung uji coba dan revisi.</p>
      <p>Gambar ini menata satu rencana hipotetis, bulan demi bulan:</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>Kebiasaan yang berguna untuk setiap baris:</p>
      <ul>
        <li><b>Tulis inkuiri sejak awal, dan terus revisi.</b> Beri tanggal tiap versi dan catat apa yang membuatnya berubah. Catatan itu adalah sebagian besar perintah 1.</li>
        <li><b>Fotolah setiap tahap</b>, dengan cahaya baik dan fokus, supaya kamu bisa memilih gambar proses nanti alih-alih menyesal tidak memilikinya.</li>
        <li><b>Ubah satu hal sekali waktu</b> saat bereksperimen, dan tuliskan apa yang ditunjukkan tiap uji coba. Catatan itu adalah sebagian besar perintah 2.</li>
        <li><b>Pakai rubrik sambil berjalan.</b> CED menyarankan menerapkannya secara formatif sepanjang tahun, dalam kritik bersama teman sekelas dan gurumu.</li>
        <li><b>Sisakan bulan terakhir untuk memilih dan mengurutkan.</b> Pilih ${M.SI.images} gambar yang paling baik menunjukkan perkembangan, susun dalam urutan yang menceritakannya, dan menulislah dalam batasnya.</li>
      </ul>`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "Setahun, bulan demi bulan",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `Baris ${row}, ${M.RULES[row].name}: ${M.RULES[row].steps.length} keputusan, dibaca mulai dari poin skor 1.`;
export const PLATES = {
  thread: { text: "Inkuiri: satu pertanyaan pemandu yang mengalir melalui seluruh bagian, gambar demi gambar.", facts: s => [["gambar yang ditampilkan", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `${M.SI.share}% dari skor`]] },
  works: { text: "Karya jadi: tiap cetakan melapisi lembaran tembus cahaya di atas cakram merah jam itu (hipotetis).", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "tinggi × lebar × kedalaman, dalam inci"]] },
  process: { text: "Gambar proses: studi dan uji coba. Dievaluasi dengan kriteria yang sama seperti karya jadi.", facts: () => [["gambar proses", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "Sebuah detail: close-up, dikumpulkan hanya bila menunjukkan bukti yang tidak bisa ditunjukkan gambar keseluruhan.", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "Pernyataan hipotetis yang mungkin ditulis siswa untuk perintah 1, satu per satu.", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "Keputusan pertama baris A: apakah bukti tertulis mengidentifikasi inkuiri dengan menjelaskan penemuan dan eksplorasi?", facts: () => [["bukan inkuiri", "pertanyaan atau pernyataan yang hanya mengidentifikasi tema atau topik"]] },
  inquiryTray: { text: "Pernyataan yang menguraikan apa yang akan dieksplorasi dan ditemukan.", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "Pernyataan yang hanya menyebut subjek: tema atau topik. Baris A memberi 1.", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "Pernyataan yang sedang dinilai.", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "tema atau topik"], ['why', st.why]]; } },
  questions: { text: "Tiga versi satu inkuiri hipotetis, masing-masing disempurnakan oleh apa yang ditemukan saat berkarya.", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "Berkarya di antara versi: latihan dan eksperimen yang menjawab pertanyaan dan mengubahnya.", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "Buku sketsa: dokumentasi pengalaman menjadi sumber bagi senimannya.", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "Thumbnail: kemungkinan cepat, masing-masing susunan berbeda dari bagian yang sama.", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "Yang ditindaklanjuti: diperbesar menjadi studi.", facts: () => [['pursued', '1']] },
  material: { text: `Satu bahan terpilih, ${M.MATERIAL.name}.`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "Riset: menemukan atau memverifikasi informasi. Tidak langsung (mempelajari karya) atau langsung (berbincang dengan seseorang).", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `Latihan: “${M.TERMS.practice}”.`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "garisnya makin mantap"]] },
  experiment: { text: `Eksperimen: “${M.TERMS.experimentation}”.`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `Revisi: “${M.TERMS.revision}”.`, facts: () => [["berdasarkan", "keadaan nyata dan keadaan yang diinginkan dari karya"]] },
  stages: { text: "Dokumentasi proses: bukti perkembangan yang dipakai untuk menunjukkan kepenulisan karya sendiri.", facts: () => M.STAGES.slice(0, -1).map(x => [x, "ukuran N/A"]) },
  final: { text: "Karya jadi yang dituju oleh tahapan-tahapan itu (hipotetis).", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "Gambar detail: close-up tempat tiga lapisan tumpang tindih.", facts: () => [['size', 'N/A']] },
  materials: { text: `Bahan: ${M.MPI[0].def}.`, facts: () => [["bukan bahan", "Alat AI (untuk keperluan penilaian)"]] },
  processes: { text: `Proses: ${M.MPI[1].def}.`, facts: () => [["batas kolom", `${F('proc').max} karakter per gambar`]] },
  ideas: { text: `Gagasan: ${M.MPI[2].def}.`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "Sintesis: ketiganya terpadu menjadi satu hasil yang utuh.", facts: () => [["baris C", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["semua ya", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "Poin skor 1 sampai 3. “Tidak” yang pertama memberi skor di sampingnya.", facts: ruleFacts(r) }],
    [`token${r}`, { text: "Sebuah portofolio hipotetis menuruni aturan-aturan itu.", facts: ruleFacts(r) }],
  ])),
  weights: { text: "Bobot bagian dari keempat baris.", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "Setiap baris dinilai dengan kriterianya sendiri, 1 sampai 3. Skor bisa berbeda antar baris.", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "Mayoritas bukti: lebih dari separuh bukti.", facts: () => [["menunjukkannya", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `Dua perintah, maksimal ${M.SI.prompt} karakter masing-masing, termasuk spasi.`, facts: () => [["perintah 1", "baris A"], ["perintah 2", "baris B"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "Apa yang kamu identifikasi untuk masing-masing dari 15 gambar.", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "N/A untuk gambar proses atau detail"]) },
  phases: { text: "Proses artistik, dari riset sampai karya akhir yang dikumpulkan.", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "AI generatif: diizinkan pada tahap awal; dilarang pada karya akhir yang dikumpulkan.", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "AI non-generatif boleh dipakai untuk menyunting gambar karya siswa sendiri pada semua tahap.", facts: () => [['allowed', "semua tahap"]] },
  source: { text: "Sebuah gambar yang sudah ada: diberi kredit penuh, dan jelas ditransformasi lewat latihan, eksperimen, dan revisi siswa sendiri.", facts: () => [['field', `sitasi gambar, ${F('cite').max} karakter`]] },
  months: { text: "Tahun ajaran, Agustus sampai Mei.", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "Gambar yang dibuat, bulan demi bulan (rencana hipotetis).", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "Tenggat pengumpulan 2027.", facts: () => [['deadline', M.DEADLINE]] },
};
