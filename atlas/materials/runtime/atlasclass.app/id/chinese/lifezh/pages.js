// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the story, the email, the scripts) is written for
// Atlas, set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
// Facts: the gaokao starts on June 7 each year and has had more than ten million registered candidates a year recently
// (13.42 million in 2024, Ministry of Education figures as reported by Xinhua); the opener's dates are public record.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/id/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan masa kini", sub: "bagaimana kehidupan sehari-hari berubah, dan apa yang bertahan",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "Dua puluh tahun pada sebuah garis",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "Gaokao", sub: "ujian yang dipersiapkan seluruh negeri",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}, ujian masuk perguruan tinggi nasional, dimulai pada ${M.GAOKAO.day} setiap tahun, dan tahun-tahun terakhir memiliki lebih dari sepuluh juta peserta.</p>
      <p>Gambar menyusunnya dengan cara CED:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>Ujian (biru) adalah produknya. Praktiknya adalah apa yang tumbuh di sekelilingnya: tahun terakhir peserta (${zh('高三')}) diserahkan untuk belajar ulang, kota menenangkan jalan di dekat lokasi ujian, pengemudi menawarkan tumpangan. Di bawahnya (merah) ada perspektif yang menjelaskan keduanya: ${zh('重视教育')}, pendidikan sebagai jalan menuju hidup yang lebih baik, bagi keluarga sebanyak bagi siswa.</p>
      <p>Presentasi atau jawaban Tanya Jawab yang kuat membuat kaitan itu secara eksplisit. ‘Siswa belajar keras’ mendeskripsikan; ‘siswa menyerahkan satu tahun penuh untuk itu karena sebuah keluarga memandang pendidikan sebagai masa depan anak-anaknya’ menjelaskan, dan itulah yang dihargai baris pemahaman budaya.</p>
      <p>Kata untuk konteks ini: ${zh('考试', 'kao3shi4')} (ujian), ${zh('成绩', 'cheng2ji4')} (hasil), ${zh('压力', 'ya1li4')} (tekanan), ${zh('复习', 'fu4xi2')} (belajar ulang), ${zh('考上大学', "kao3shang4 da4xue2")} (masuk universitas).</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Sebuah ujian yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '5.2 · literary text', title: "Membaca apa yang tidak dikatakan", sub: "sebuah cerita yang tidak pernah menyebut alasannya",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam leave the important thing unsaid, and a question asks for it anyway.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines, M.STORY.title)}
      <p>The story never says why Grandma makes so many dumplings. The clues (blue in the figure) are in sentences ${M.STORY.clue.map(i => i + 1).join(' and ')}: she keeps watching the clock, as if waiting for someone, and when the doorbell rings she runs faster than anyone. The last sentence (red) is the answer, given as an action: she says nothing and goes back to make more dumplings. ${M.STORY.meaning}.</p>
      <p>How to answer ‘What can be inferred…?’:</p>
      <ul>
        <li>Find the details that do not explain themselves (why watch the clock?).</li>
        <li>Choose the answer that explains all of them, not one.</li>
        <li>Reject a choice that needs facts the text does not give: nothing says she is ill or that the uncle is unwelcome.</li>
      </ul>
      <p>Useful words: ${zh('好像', 'hao3xiang4')} (seem, as if), ${zh('一边……一边……', "yi4bian1 … yi4bian1")} (doing two things at once), ${zh('什么也没说', "shen2me5 ye3 mei2 shuo1")} (said nothing at all).</p>`,
    cam: { target: [ST.story, 2.4, 0], az: -6, el: 8, dist: 22 }, lit: 'story', look: {}, scene: 'story',
    fig: "Petunjuk, dan apa yang disiratkannya",
  },
  {
    kicker: '5.3 · correspondence', title: "Penolakan yang sopan", sub: "apa yang dimaksud sebuah email tetapi tidak dikatakan",
    body: `
      <p class="lede">Korespondensi sering mengatakan tidak dengan halus. CED mencatat bahwa siswa sulit mengikuti korespondensi; membacanya dalam potongan membantu, begitu pula mengetahui di mana titik baliknya.</p>
      <p>Sebuah email yang ditulis untuk Atlas, dari seorang manajer perusahaan kepada seorang siswa yang melamar magang musim panas:</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>Jawabannya ada pada kalimat ${M.MAIL.turn + 1} (merah): ${zh(M.MAIL.lines[M.MAIL.turn])} Tempat tahun ini sudah penuh. Semua di sekitarnya (biru) melunakkannya: pujian dulu, janji sesudahnya.</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}, ${zh('可是', 'ke3shi4')}, ${zh('但是', 'dan4shi4')}: titik balik biasanya mengikuti salah satunya.</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")} (jika ada kesempatan) itu sopan, bukan janji: inferensinya adalah Li Ming sebaiknya tidak mengharapkan tempat tahun ini.</li>
        <li>Soal seperti ‘What is most likely true about Li Ming’s application?’ menginginkan maknanya, bukan kesopanannya.</li>
      </ul>
`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "Titik balik, dan pelunakan di sekitarnya",
  },
  {
    kicker: '5.4 · audio and chart', title: "Menarik kesimpulan", sub: "survei dan laporan, dibaca bersama",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Batang yang menjadi poros kedua sumber",
  },
  {
    kicker: '5.5 · instructional guidance', title: "Mengikuti petunjuk", sub: "pelajaran memasak yang direkam",
    body: `
      <p class="lede">Panduan Instruksional meminta Anda mengikuti langkah-langkah yang hanya didengar sekali atau dua kali. Dengarkan kata-kata penanda urutan.</p>
      <p>Pelajaran rekaman dari seorang guru memasak (ditulis untuk Atlas), untuk hidangan yang hampir dibuat setiap keluarga, ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")} (tomat dan telur):</p>
      ${say(M.GUIDE.script, "Dengarkan pelajarannya", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Strukturnya ada pada kata-kata yang menandai tiap langkah: ${zh('第一步', "di4yi1 bu4")}, ${zh('第二步', "di4er4 bu4")}, ${zh('先', 'xian1')}, ${zh('再', 'zai4')}, ${zh('最后', 'zui4hou4')}, dan pada ${zh('以后', 'yi3hou4')} (setelah) dan ${zh('就', 'jiu4')} (lalu, segera): ${zh('鸡蛋熟了就盛出来')}, angkat telurnya begitu matang.</p>
      <p>Soal menanyakan apa yang pertama, apa yang ditambahkan (garam pada telur, gula di akhir), berapa banyak (${M.GUIDE.eggs} telur) dan mengapa suatu langkah dilakukan (telur dimasukkan lagi di akhir agar tetap lembut).</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Langkah-langkahnya, berurutan",
  },
  {
    kicker: '5.6 · presentation', title: "Sebuah presentasi", sub: "senam persegi, dan dua sisinya",
    body: `
      <p class="lede">Tugas mendengarkan Presentasi adalah ceramah singkat yang berstruktur: topik, poin-poin, sering dua sisi, dan pandangan pembicara sendiri di akhir.</p>
      <p>Presentasi seorang siswa, ditulis untuk Atlas, tentang ${zh('广场舞', 'guang3chang3wu3')}, menari berkelompok mengikuti musik di alun-alun dan taman, pemandangan malam yang akrab di kota-kota Tiongkok:</p>
      ${say(M.DANCE.script, "Dengarkan presentasinya", 'lecture')}
      <p>Dengarkan strukturnya: apa itu; mengapa orang melakukannya (${zh('不但能锻炼身体，而且能交朋友')}); masalahnya (musik, merah pada gambar, dan para tetangga, biru); tanggapannya (jam dan volume yang ditetapkan, menari dengan headphone); pandangan pembicara (${zh('我觉得')}…).</p>
      <p>Kesimpulannya mengaitkan sebuah praktik dengan sebuah perspektif: orang yang lebih tua menghargai kesehatan dan kehidupan bermasyarakat. Soal ujian tentang presentasi menanyakan gagasan utama, sebuah detail, pandangan yang berlawanan, dan kesimpulan pembicara.</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "Penari, musik, dan tetangga",
  },
  {
    kicker: '5.7 · aspect 了', title: "了: selesai, atau berubah", sub: "apa yang terjadi, dan apa yang baru",
    body: `
      <p class="lede">Kata kerja bahasa Mandarin tidak berubah menurut kala. Partikel menyatakan bagaimana suatu tindakan berada dalam waktu, dan 了 adalah yang pertama: tindakan itu sudah selesai (titik merah), dan hasilnya bertahan (biru).</p>
      ${aspectRows(A.le)}
      <ul>
        <li>Setelah kata kerja, 了 menandai tindakan yang telah selesai: ${zh('我吃了饺子')}. Ini bukan ‘kala lampau’: ${zh('明天我下了课就去')} (besok, setelah kelas selesai, saya akan pergi) adalah masa depan.</li>
        <li>Di akhir kalimat, 了 menandai perubahan, situasi baru: ${zh('下雨了')} (hujan sudah mulai turun), ${zh('我十七岁了')} (sekarang saya tujuh belas tahun).</li>
        <li>Bentuk negatif membuang 了 dan memakai 没: ${zh('我没吃饺子')}.</li>
      </ul>
      <p>Dalam Narasi Cerita, 了 membawa peristiwa maju: ${zh('他跑了过去，拿起了手机')}. Tetapi tidak setiap kata kerja lampau memakainya: kebiasaan dan keadaan tidak (${zh('小时候我常常去奶奶家')}).</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "Selesai, dan masih benar sekarang",
  },
  {
    kicker: '5.8 · aspect 过', title: "过: pernah, sebelumnya", sub: "sebuah pengalaman di suatu waktu di masa lalu",
    body: `
      <p class="lede">过 mengatakan bahwa hal itu telah terjadi setidaknya sekali, di suatu waktu sebelum sekarang. Kapan tidak penting; yang penting itu pernah terjadi. Gambar menempatkan titik (merah) di mana saja pada rentang masa lalu (biru).</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}: Saya pernah ke Beijing (saya mengenalnya). ${zh('我去了北京')}: Saya pergi ke Beijing (dalam sebuah perjalanan yang sedang Anda ceritakan).</li>
        <li>Bentuk negatifnya ${zh('没（有）……过')}: ${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}, saya belum pernah makan tahu busuk.</li>
        <li>Pertanyaannya: ${zh('你去过中国吗？')} atau ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过 adalah partikel untuk pertanyaan perbandingan dan pengalaman dalam Tanya Jawab Proyek: ${zh('你吃过……吗？')} (Pernahkah Anda makan…?) menginginkan jawaban dengan 过: ${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "Sekali, di suatu waktu sebelum sekarang",
  },
  {
    kicker: '5.9 · aspect 着', title: "着: sedang berlangsung", sub: "suatu keadaan yang bertahan, sekitar sekarang",
    body: `
      <p class="lede">着 mengatakan bahwa suatu keadaan sedang berlangsung: pintunya terbuka, dia sedang mengenakan qipao. Gambar menggambarkannya sebagai rentang (merah) di atas sekarang. Taiwan menuliskannya ${zh('著')}, itulah sebabnya teks aksara tradisional dalam buku ini menampilkan ${zh('着')} sebagai 著.</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着 menggambarkan keadaan sesuatu, sering dalam sebuah adegan: ${zh('墙上挂着一幅画')} (sebuah lukisan tergantung di dinding).</li>
        <li>着 juga menentukan cara dari tindakan kedua: ${zh('他笑着说')} (katanya sambil tersenyum), ${zh('走着去')} (pergi dengan berjalan kaki).</li>
        <li>着 adalah keadaan; 在 adalah tindakan yang sedang berlangsung. ${zh('她在穿衣服')}: dia sedang memakai pakaiannya. ${zh('她穿着旗袍')}: dia mengenakan qipao.</li>
      </ul>
      <p>Dalam sebuah cerita, 着 melukiskan latar belakang sementara 了 menggerakkan peristiwa: ${zh('外面下着雨，他打开了门。')} Di luar sedang hujan; dia membuka pintu.</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "Suatu keadaan, berlangsung sekitar sekarang",
  },
  {
    kicker: '5.10 · comparing', title: "Membuat perbandingan", sub: "比, 没有……那么, 跟……一样",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The Q&A always invites a comparison, so the grammar for it has to be ready.</p>
      <p>The figure compares two students’ hours of sleep (hypothetical), the thing compared red, the other blue:</p>
      <table class="data">${M.COMPARE.map(c => row(zh(c.zh), c.en, c.form)).join('')}</table>
      <ul>
        <li>${zh('比')} takes the adjective bare, never with ${zh('很')}: ${zh('北京比上海冷')}, not ${zh('北京比上海很冷')}. To say how much, put it after: ${zh('冷得多')} (much colder), ${zh('冷一点儿')} (a little colder).</li>
        <li>The negative of 比 is usually ${zh('没有……（那么）')}: ${zh('我们社区没有那里那么热闹')}.</li>
        <li>Sameness: ${zh('跟……一样')}; difference: ${zh('跟……不一样')}, ${zh('跟……不同')}.</li>
      </ul>
      <p>A comparison earns the cultural-understanding point when it goes past the facts to why: ${zh('在我们社区，大家更重视……；在那里，人们更重视……')}</p>`,
    cam: { target: [ST.compare, 2, 0], az: 0, el: 18, dist: 22 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Yang satu dibandingkan dengan yang lain",
  },
  {
    kicker: '5.11 · the complement of degree', title: "Seberapa baik, seberapa cepat", sub: "kata kerja + 得 + sebuah deskripsi",
    body: `
      <p class="lede">Untuk menyatakan seberapa baik atau seberapa cepat seseorang melakukan sesuatu, bahasa Mandarin menaruh deskripsi setelah kata kerja, dihubungkan oleh ${zh('得', 'de5')} (merah); deskripsi itu (biru) adalah pelengkapnya.</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>Dengan objek, ucapkan kata kerja dua kali atau pindahkan objek ke depan: ${zh('他说中文说得很流利')}, atau ${zh('他中文说得很流利')}.</li>
        <li>Bentuk negatif ditaruh setelah 得: ${zh('我跑得不快')}, bukan ${zh('我不跑得快')}.</li>
        <li>Inilah cara memuji, dan cara menggambarkan sebuah penampilan: ${zh('她唱得非常好')}; ${zh('你中文说得真好！')}</li>
      </ul>
      <p>Tiga partikel terdengar mirip tetapi ditulis berbeda: ${zh('的')} sebelum kata benda (${zh('我的书')}), ${zh('地')} sebelum kata kerja (${zh('慢慢地走')}), ${zh('得')} setelah kata kerja (${zh('走得慢')}). Baris pengendalian bahasa pada tugas menulis menghitung perbedaan tulisan ini (ortografi).</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "Kata kerja, 得, dan bagaimana",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Tanya Jawab Proyek, dijawab dengan baik", sub: "sembilan poin, empat jawaban, empat puluh detik masing-masing",
    body: `
      <p class="lede">Tanya Jawab dinilai pada empat baris: ${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}, total ${M.QA.points} poin.</p>
      <p>Satu set latihan, setelah presentasi tentang makanan dan kesehatan di sebuah kota Tiongkok:</p>
      ${say(M.QA.intro, "Dengarkan: pengantarnya", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pertanyaan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Jawaban nilai penuh untuk pertanyaan 3, perbandingan:</p>
      ${say(M.QA.model, "Dengarkan: contoh jawaban", 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>Jawaban ini menjawab sejak kata-kata pertamanya (${zh('跟我们社区比')}), memberi contoh dari penelitian (${zh('夏天喝绿豆汤')}), membandingkan dengan ${zh('更')} dan ${zh('很少')}, dan diakhiri dengan sebuah perspektif (${zh('把健康看成是日常生活的一部分')}).</p>
      <p>Peringatan CED untuk tugas ini: jawab semua bagian dari setiap pertanyaan; jangan bergantung pada frasa klise (‘Pertanyaan yang bagus’, ‘Biar saya pikir sebentar’) di setiap giliran; pertahankan register yang Anda mulai; dan koreksi diri ketika Anda keliru, karena siswa ‘tidak dihukum karena melakukannya pada ujian.’ Gunakan seluruh 40 detik.</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Pertanyaan yang menyeberangi celah",
  },
  {
    kicker: "Ujian · berbicara", title: "Bagian berbicara", sub: "bersiap, mempresentasikan, menjawab",
    body: `
      <p class="lede">Bagian A dari Seksi I diucapkan dan direkam, sekitar lima belas menit seluruhnya. Gambar menjalankan jamnya: ${M.SPEAK.prep} menit untuk bersiap (biru), ${M.SPEAK.talk} untuk mempresentasikan, lalu empat jawaban masing-masing ${M.SPEAK.answer * 60} detik (merah).</p>
      <table class="data">
        <tr><th>soal</th><th>bobot</th><th>poin</th><th>waktu</th></tr>
        <tr><td>S1 Presentasi Proyek</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>${M.SPEAK.prep} menit untuk bersiap, ${M.SPEAK.talk} untuk mempresentasikan, dengan Personalized Project Reference Anda</td></tr>
        <tr><td>S2 Tanya Jawab Proyek</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 pertanyaan, masing-masing didengar dua kali, ${M.SPEAK.answer * 60} detik per jawaban</td></tr>
      </table>
      <p>Keduanya bersama-sama bernilai lebih dari sepertiga ujian. Cara memanfaatkan waktu dengan baik:</p>
      <ul>
        <li>Dalam 3 menit persiapan, beri nomor pada tiga faktor Anda di referensi dan pilih satu contoh perspektif untuk masing-masing.</li>
        <li>Dalam presentasi, ucapkan strukturnya dengan lantang: ${zh('首先……其次……最后……总的来说……')}</li>
        <li>Dalam Tanya Jawab, kalimat pertama menjawab; sisanya memberi alasan dan contoh. Diam lebih merugikan daripada kesalahan kecil.</li>
      </ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "Bersiap, mempresentasikan, menjawab",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "Dua puluh tahun kehidupan sehari-hari pada sebuah garis, beberapa penanda terangkat darinya.", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  story: { text: "Sebuah cerita pendek yang ditulis untuk Atlas. Petunjuknya biru; kalimat terakhir, merah, menjawabnya tanpa mengatakan alasannya.", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "Sebuah email yang ditulis untuk Atlas: penolakan yang sopan. Titik baliknya merah; pelunakan di sekitarnya biru.", facts: () => [["jawabannya", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `Survei terhadap siswa ${M.SURVEY.n} (hipotetis): apa yang paling sering mereka lakukan sepulang sekolah.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "Baris yang menjadi poros laporan dan ahli: olahraga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Sumber audio: seorang reporter dan seorang siswa, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "Pelajaran memasak yang direkam (ditulis untuk Atlas): panduan instruksional.", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "Langkah-langkah yang diberikan guru, dibagikan berurutan.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "belum ada" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "Senam persegi: kelompok yang menari mengikuti musik di alun-alun pada malam hari.", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "Pengeras suara: musik adalah masalah yang menjadi poros presentasi.", facts: () => [['response', "jam dan volume yang ditetapkan; menari dengan headphone"]] },
  neighbors: { text: "Para tetangga yang menginginkan ketenangan di malam hari: sisi lain dari presentasi.", facts: () => [['complaint', "musiknya terlalu keras"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "Dua batang dibandingkan. Bentuknya: 比 untuk lebih, 没有……那么 untuk kurang, 跟……一样 untuk sama.", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "Kata kerja + 得 + sebuah deskripsi: seberapa baik, seberapa cepat, seberapa banyak.", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "Lawan bicara (rekaman) dan kamu. Tiap pertanyaan didengar dua kali; kamu menjawab dalam 40 detik.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Empat pertanyaan, tidak pernah dilihat sebelumnya. Satu meminta perbandingan.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "Bagian berbicara pada jam dalam hitungan menit.", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} detik`]] },
};
