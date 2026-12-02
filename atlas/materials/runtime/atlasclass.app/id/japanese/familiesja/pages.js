// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Keluarga dan komunitas", sub: "Jepang, bahasa Jepang, dan cara kerja kursus ini",
    body: `
      <p class="lede">AP Japanese adalah kursus berkomunikasi: memahami bahasa Jepang yang kamu baca dan dengar, dan membuat dirimu dipahami, tentang kehidupan nyata di tempat-tempat nyata.</p>
      <p>Bahasa Jepang dituturkan oleh sekitar ${M.PEOPLE} juta orang di Jepang, dan oleh komunitas keturunan Jepang dari Hawai‘i sampai São Paulo. Gambar menyalakan wilayah utama Jepang bergiliran: ${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}.</p>
      <p>College Board membangun kursus ini di atas tiga <b>modus komunikasi</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Keenam unit adalah tema, bukan bab tata bahasa: ${M.UNITS.join(', ')}. Tata bahasa muncul di tempat sebuah tugas membutuhkannya. Setiap bab di sini membahas satu tema, tujuan pembelajarannya, bacaan dan audio jenis tugasnya, serta tata bahasa dan kosakata yang dibutuhkan tugas-tugas itu.</p>
      <p>Unit 1 bertanya: ${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')} (Apa yang membentuk sebuah keluarga dalam masyarakat berbahasa Jepang?) dan bagaimana keluarga serta komunitas mengalami dunia masa kini.</p>
      <p>Catatan tentang halaman ini: bahasa Jepang di sini tetap memakai kanji dari daftar kursus AP, dengan bacaan dalam kana kecil (furigana) di atas yang lebih sulit, seperti yang dicetak dalam buku pelajaran Jepang.</p>`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "Tempat bahasa Jepang dituturkan",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produk, praktik, perspektif", sub: "apa yang orang buat, apa yang mereka lakukan, dan mengapa",
    body: `
      <p class="lede">Setiap poin budaya yang dinilai ujian bermuara pada tiga kata yang dipakai CED dengan tepat.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.def}.</li>`).join('')}</ul>
      <p>Gambar membangun satu contoh, Tahun Baru (${ja(rb('お正月', 'おしょうがつ'))}). <b>Produknya</b> adalah ${ja('おせち料理')}, hidangan yang dikemas dalam kotak bertumpuk (biru), masing-masing dengan harapan yang menyertainya:</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p><b>Praktiknya</b>: keluarga berkumpul pada Hari Tahun Baru, menyantap osechi bersama, dan melakukan kunjungan pertama tahun itu ke kuil, ${ja(rb('初詣', 'はつもうで'))}. Di bawah keduanya ada <b>perspektif</b> (merah): ${M.PPP[2].eg}.</p>
      <p>Perspektif digambar sebagai tanah tempat yang lain berdiri, karena begitulah pedoman penilaian memakainya: baris pemahaman budaya pada presentasi meminta contoh yang menunjukkan ‘hubungan antara perspektif budaya dan produk/praktik budaya.’ Menyebut nama hidangan itu mendeskripsikan; mengatakan mengapa masing-masing disantap itu menjelaskan.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Sebuah praktik yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "Tiga aksara dalam satu kalimat", sub: "kanji untuk makna, hiragana untuk tata bahasa, katakana untuk kata serapan",
    body: `
      <p class="lede">Setiap soal rincian dimulai dengan membaca kalimatnya, dan sebuah kalimat bahasa Jepang mencampur tiga aksara.</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)} (Saya siswa SMA Amerika.) Gambar menyalakan setiap aksara bergiliran:</p>
      <table class="data"><tr><th>aksara</th><th>berfungsi</th><th>jumlah</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>Polanya adalah alat membaca. Deretan kanji biasanya isinya (nomina, batang verba); hiragana sesudahnya adalah tata bahasanya (partikel, akhiran): ${ja('食べます')} adalah kanji 食 ‘makan’ + ${ja('べます')}. Katakana menandai kata pinjaman: ${ja('アメリカ')} (Amerika), ${ja('ホームステイ')} (homestay), ${ja('パーティー')} (pesta). Ucapkan dengan keras dan sering ternyata itu bahasa Inggris.</p>
      <p>Tidak ada spasi di antara kata, jadi peralihan dari kanji ke hiragana adalah tempat matamu menemukan batas kata. Bila sebuah kanji baru, konteks dan hiragana di sekitarnya tetap memberi tahu jenis kata apa itu.</p>`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "Kanji, hiragana, katakana",
  },
  {
    kicker: '1.3 · correspondence', title: "Sebuah surat: tujuan dan rincian", sub: "mengapa ditulis, dan apa yang disampaikannya",
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "Kalimat yang menjadi tujuan surat",
  },
  {
    kicker: '1.4 · instructional guidance', title: "Panduan instruksional", sub: "sebuah lingkungan menjelaskan cara membuang sampah",
    body: `
      <p class="lede">Petunjuk Instruksional adalah jenis tugas menyimak: arahan, aturan, atau jadwal yang diucapkan. Soalnya menginginkan rincian yang persis.</p>
      <p>Sebuah perkumpulan lingkungan menyambut warga baru (ditulis untuk Atlas; kotanya hipotetis):</p>
      ${say(M.NOTICE, "Dengarkan pengumumannya", 'announcement')}
      <p>Memilah sampah rumah tangga menurut jenis, masing-masing pada harinya sendiri, adalah praktik nyata di seluruh Jepang; setiap kota menetapkan hari dan aturannya sendiri. Dalam gambar, seminggu berjalan dari Senin sampai Minggu (${ja(M.DAYS.join('・'))}), sampah yang dapat dibakar berwarna merah dan yang dapat didaur ulang biru:</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>Soal pada sumber seperti ini menanyakan apa, kapan, dan di mana: sudah dikeluarkan pukul ${M.BY} pagi (${ja('朝八時までに')}), di tempat yang disepakati di depan balai komunitas (${ja('公民館の前')}), jangan pernah malam sebelumnya. Dengarkan alasannya juga: ${ja('カラスがごみを散らかしてしまいますから')}, burung gagak menyebarkannya. Alasan yang diberikan dengan ${ja('から')} adalah sasaran favorit untuk soal ‘mengapa’.</p>
      <p>Hari dalam seminggu: ${ja('月・火・水・木・金・土・日')} (bulan, api, air, kayu, logam, tanah, matahari), masing-masing + ${ja('曜日')}.</p>`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "Hari sampah dalam satu minggu",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio dan bagan", sub: "laporan radio dengan survei di sampingnya",
    body: `
      <p class="lede">Audio dan Bagan adalah jenis tugas menyimak: kamu membaca sebuah bagan, lalu mendengar audio tentang topik yang sama, dan soalnya menanyakan masing-masing serta keduanya.</p>
      <p>Bagannya (survei hipotetis terhadap ${M.SURVEY.n.toLocaleString('en-US')} siswa SMA):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>Sekarang laporannya, dengan seorang penyiar dan seorang siswa (ditulis untuk Atlas):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report')}
      <p>Audio mengubah angka bagan menjadi kata-kata. ${M.SURVEY.rows[0][2]}% menjadi ${ja(rb('約四割', 'やくよんわり'))}, sekitar empat dari sepuluh (${ja('割')} adalah sepersepuluh); ${M.SURVEY.rows[M.CHART_KEY][2]}% menjadi ${ja('十人に一人ぐらい')}, sekitar satu dari sepuluh (merah dalam gambar). Lalu sang siswa memberikan alasan yang tidak bisa diberikan bagan: orang tua yang bekerja larut malam, dan hot-pot keluarga pada Minggu malam.</p>
      <p>Kata bagan yang perlu diketahui: ${ja('約')} (sekitar), ${ja('割')} (sepersepuluh), ${ja('半分')} (setengah), ${ja('増える')} (meningkat), ${ja('減る')} (menurun), ${ja('一方')} (di sisi lain).</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Batang yang dibicarakan laporan",
  },
  {
    kicker: '1.6 · particles and word order', title: "Partikel membawa peran", sub: "verba datang terakhir; sisanya bisa berpindah",
    body: `
      <p class="lede">Bahasa Inggris menunjukkan siapa melakukan apa lewat urutan kata. Bahasa Jepang menunjukkannya lewat partikel, kata hiragana kecil sesudah setiap nomina, dan menaruh verba di akhir.</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} Ibuku membuat bekal makan siang di dapur setiap pagi.</p>
      <p>Dalam gambar, setiap nomina berjalan bersama partikelnya (merah), dan potongan-potongannya bertukar tempat; verba (biru) tidak pernah beranjak dari akhir. Ketiga urutan itu berarti sama, karena partikel, bukan posisi, yang menyatakan siapa melakukan apa:</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>Urutan baku adalah topik, waktu, tempat, objek, verba, dan itu urutan paling aman untuk menulis. Tetapi saat menyimak, jangan menunggu urutan kata memberi tahu perannya: dengarkan ${ja('は')}, ${ja('を')}, ${ja('に')}, ${ja('で')}. Dan sebuah kalimat belum selesai sampai verbanya: ${ja('作ります')} dan ${ja('作りません')} (tidak membuat) hanya berbeda pada suku kata terakhir.</p>
      <p>Perhatikan ejaannya: partikel topik ditulis ${ja('は')} tetapi diucapkan <i>wa</i>; partikel objek ditulis ${ja('を')} dan diucapkan <i>o</i>.</p>`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "Potongan berpindah; verba tetap di akhir",
  },
  {
    kicker: '1.7 · wa and ga', title: "は dan が", sub: "topik, dan informasi baru",
    body: `
      <p class="lede">Keduanya bisa berada sesudah subjek, dan perbedaannya adalah apa yang sudah diketahui pendengar.</p>
      <table class="data"><tr><th>pertanyaan</th><th>jawaban</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> menandai subjek sebagai kabar: jawaban untuk <i>siapa?</i> atau <i>apa?</i> Kata tanya memakai ${ja('が')} (${ja('だれが')}, ${ja('何が')}), dan jawabannya juga.</li>
        <li><b>${ja('は')}</b> menandai topik, sesuatu yang sudah ada di meja: ‘kalau soal nenekku, …’. Ia juga menyiapkan kontras: ${ja('祖母は来ませんでした')} mengisyaratkan bahwa orang lain memang datang.</li>
        <li>Sesudah suka, ingin, dan kemampuan, objek memakai ${ja('が')}: ${ja('すしが好きです')}, ${ja('日本語が分かります')}. Halaman 10 memakai ini.</li>
      </ul>
      <p>Patokan untuk menulis: perkenalkan sesuatu yang baru dengan ${ja('が')}, lalu teruskan membicarakannya dengan ${ja('は')}. ${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')} (Dahulu kala ada seorang kakek di sebuah desa. Kakek itu pergi ke gunung setiap hari.) Begitulah cerita Jepang dimulai, dan Narasi Cerita menghargainya.</p>`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "Siapa yang datang, dan bagaimana dengan dia",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Keluargaku dan keluargamu", sub: "uchi dan soto: satu keluarga, dua perangkat kata",
    body: `
      <p class="lede">Bahasa Jepang punya dua kata untuk kebanyakan kerabat: kata biasa untuk keluargamu sendiri saat berbicara kepada orang luar, dan kata sopan untuk keluarga orang lain.</p>
      <p>Gambar menyebut satu keluarga dengan kedua cara: pertama sebagai keluarga si penutur sendiri (di dalam garis biru: ${ja(rb('内', 'うち'))}, <i>uchi</i>), lalu sebagai keluarga orang lain (merah: ${ja(rb('外', 'そと'))}, <i>soto</i>).</p>
      <table class="data"><tr><th></th><th>… saya</th><th>… Anda</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} Ibuku seorang guru. ${ja('田中さんのお母さんは先生ですか。')} Apakah ibu Tanaka seorang guru?</li>
        <li>Di dalam keluarga, orang memakai perangkat sopan untuk saling memanggil: seorang anak memanggil ${ja('お母さん！')}, bukan ${ja('はは')}.</li>
      </ul>
      <p>Ini adalah praktik yang menunjukkan sebuah perspektif: penutur merendahkan kelompoknya sendiri dan meninggikan kelompok pendengar. Garis yang sama antara dalam dan luar berlaku pada perusahaan dan sekolah, dan itulah akar tingkat kesopanan di Bab 2. Pada Balasan Email, memakai ${ja('母')} untuk ibumu dan ${ja('お母さん')} untuk ibu temanmu merupakan bagian dari register yang dinilai rubrik.</p>`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "Satu keluarga, disebut dengan dua cara",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Mengatakan apa yang kamu sukai dan pikirkan", sub: "〜が好きです dan 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "Dengarkan: pendapat dengan alasan")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が menandai hal yang disukai",
  },
  {
    kicker: '1.10 · circumlocution', title: "Ketika kamu tidak punya katanya", sub: "gambarkan dengan klausa sebelum nomina",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Sebuah deskripsi di tempat kata itu seharusnya",
  },
  {
    kicker: '1.11 · pronunciation', title: "Ketukan: mora", sub: "vokal panjang dan っ kecil masing-masing memakai satu ketukan",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "Dengarkan")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "Satu ketukan lebih banyak, satu kata berbeda",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Tanya Jawab Proyek", sub: "empat pertanyaan, masing-masing didengar dua kali, 40 detik tiap jawaban",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "Dengarkan: pengantarnya", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pertanyaan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Pertanyaan yang menyeberangi celah",
  },
  {
    kicker: "Ujian · pilihan ganda", title: "Cara kerja pilihan ganda", sub: "sebelas set masing-masing lima soal, ditanyakan dalam bahasa Inggris",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Satu sumber, lima soal",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Jepang dan tetangganya: kepulauan dengan empat pulau utama dan banyak pulau kecil, dari Hokkaido di utara sampai Okinawa di selatan.", facts: () => [['people', `sekitar ${M.PEOPLE} juta`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "Satu kalimat, tiga aksara: kanji untuk makna, hiragana untuk tata bahasa, katakana untuk kata pinjaman.", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "Sebuah email yang ditulis untuk Atlas: korespondensi. Tujuannya adalah kalimat 2; sisanya rincian.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "tujuan dan detailnya" : p.main > 0.5 && p.back < 0.5 ? "tujuannya" : "belum ada"]]; } },
  week: { text: "Seminggu hari sampah di sebuah kota hipotetis. Sampah yang dapat dibakar merah, yang dapat didaur ulang biru.", facts: () => [["dikeluarkan sebelum", `pukul ${M.BY}:00 pagi`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `Survei terhadap ${M.SURVEY.n.toLocaleString('en-US')} siswa (hipotetis): seberapa sering mereka makan malam bersama keluarga.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "Baris yang disorot laporan: sekitar satu dari sepuluh siswa hampir tidak pernah makan malam bersama keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Sumber audio: seorang penyiar dan seorang siswa, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "Sebuah kalimat dalam potongan: setiap nomina dengan partikelnya (merah), verba (biru) di akhir. Potongan bisa bertukar urutan; maknanya tetap.", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "Sebuah keluarga tiga generasi: kakek-nenek di belakang, orang tua, lalu anak-anak.", facts: s => [["disebut sebagai", M.familyU(M.U(s, 'family')).soto > 0.5 ? "keluarga orang lain (soto)" : "keluargaku sendiri (uchi)"]] },
  uchi: { text: "Uchi, kelompok dalam: saat berbicara kepada orang luar tentang keluargamu sendiri, kamu memakai kata biasa (母, 父), bukan yang sopan.", facts: () => [["ibuku", "母 (はは)"], ["ibumu", 'お母さん']] },
  suki: { text: "Pendapat dengan 好き. 好き adalah kata sifat, jadi hal yang disukai memakai が, bukan を.", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "Perifrasis: kalimat berlanjut, dengan sebuah deskripsi (klausa sebelum nomina) di tempat kata itu semestinya berada.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `Kata yang tidak dimiliki sang penutur (“${M.GAP.missing}”). Beralih ke bahasa Inggris menghilangkan intinya; menjelaskannya mempertahankannya.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["perbedaannya", m.why]] }]))),
  people: { text: "Lawan bicara (rekaman) dan kamu. Tiap pertanyaan didengar dua kali; kamu menjawab dalam 40 detik.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Keempat pertanyaan, tidak pernah terlihat sebelumnya. Setidaknya satu mengajak membandingkan budaya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Sumber satu set: pada bagian membaca sebuah teks (surat, artikel, bagan, brosur, teks sastra), pada bagian menyimak sebuah rekaman.", facts: () => [["set pada ujian", `${M.EXAM.sets}`]] },
  five: { text: "Lima soal per set, dalam bahasa Inggris, sesuai urutan sumbernya.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
