// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.STAT, P = M.POP, R = M.RAMP, B = M.BODYMM;
const th = p => `${p}<sup>th</sup>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Merancang untuk manusia", sub: "ergonomi, riset, dan desain inklusif",
    body: `
      <p class="lede">Setiap produk dipakai oleh tubuh dan pikiran. Rancang pintu, kursi, atau ketel untuk orang “rata-rata” dan ia nyaris tidak cocok dengan siapa pun: orang datang dalam rentang ukuran, kekuatan, kemampuan, dan selera.</p>
      <p>Gambar ini menjajarkan tujuh pria dari populasi hipotetis, dari persentil ${th(1)} sampai persentil ${th(99)} tinggi badan: ${r0(M.pct(1, S))} mm sampai ${r0(M.pct(99, S))} mm. Garis merah menandai persentil ${th(5)} dan ${th(95)}, pita yang menjadi sasaran kecocokan sebagian besar rancangan.</p>
      <p><b>Ergonomi</b> (atau faktor manusia) adalah studi tentang bagaimana orang berinteraksi dengan produk, sistem, dan lingkungan, serta perancangannya agar sesuai dengan manusia. Ia memakai tiga jenis data: <b>antropometrik</b> (ukuran tubuh), <b>fisiologis</b> (cara kerja tubuh: kekuatan, kelelahan, kenyamanan), dan <b>psikologis</b> (cara orang mempersepsi, berpikir, dan merasa).</p>
      <p>Bab ini membahas ergonomi, lalu bagaimana perancang mengetahui apa yang dibutuhkan pengguna (wawancara, pengamatan, survei, persona, dan peta empati), proses desain berpusat pada pengguna, desain inklusif, dan, untuk HL, apa yang membuat produk menjadi kesenangan, bukan sekadar dapat dipakai.</p>`,
    cam: { target: [ST.crowd, 3.3, 0], az: 0, el: 6, dist: 44 }, lit: 'range', look: {}, scene: 'crowd',
    fig: "Manusia hadir dalam berbagai ukuran",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Antropometri", sub: "data statis dan dinamis",
    body: `
      <p class="lede"><b>Antropometri</b> adalah pengukuran ukuran dan proporsi tubuh manusia, sehingga produk dapat diukur agar cocok bagi orang yang akan memakainya.</p>
      <p><b>Data statis (struktural)</b> diukur pada tubuh yang diam dalam postur standar: tinggi badan, tinggi mata, tinggi bahu, tinggi siku, tinggi duduk, tinggi popliteal (dari lantai sampai sisi bawah paha di belakang lutut), panjang tangan, lingkar kepala. <b>Data dinamis (fungsional)</b> diukur ketika tubuh bergerak atau bekerja: jangkauan, genggaman, rentang gerak sendi, ruang yang dibutuhkan untuk berlutut atau berbalik.</p>
      ${tbl(['dimension', 'kind', "pria persentil ke-50 (mm)"], [['stature', 'static', r0(B.stature)], ["tinggi mata", 'static', r0(B.eye)], ["tinggi bahu", 'static', r0(B.shoulder)], ["tinggi siku", 'static', r0(B.elbow)], ["jangkauan genggam vertikal", 'dynamic', r0(B.reachUp)]])}
      <p>Nilai-nilai itu dihitung dari proporsi umum tubuh (tinggi mata sekitar 0.936 dari tinggi badan, bahu 0.818), sehingga merupakan perkiraan: survei nyata mengukur setiap dimensi secara langsung. Busur merah pada gambar adalah <b>selubung jangkauan</b> (reach envelope): tempat tangan dapat berada dengan lengan lurus. Ke atas, genggaman mencapai tinggi bahu ditambah panjang lengan, ${r0(B.shoulder)} + ${r0(B.arm)} = ${r0(B.reachUp)} mm.</p>
      <p><b>Data primer</b> diukur oleh perancang pada pengguna nyata; <b>data sekunder</b> berasal dari tabel yang diterbitkan. Bagaimanapun data harus cocok dengan <b>populasi pengguna</b>: usia, jenis kelamin, kewarganegaraan, bahkan dasawarsa berpengaruh (orang bertambah tinggi selama satu abad terakhir), dan pakaian, sepatu, serta postur menambah kelonggaran.</p>`,
    cam: { target: [ST.measure + 0.6, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'reach', look: {}, scene: 'measure',
    fig: "Data statis dan dinamis",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Persentil", sub: "letak suatu nilai dalam populasinya",
    body: `
      <p class="lede">Sebagian besar dimensi tubuh mendekati <b>distribusi normal</b>: banyak orang di dekat rata-rata, makin sedikit ke arah ekstrem, dalam kurva lonceng simetris.</p>
      <p><b>Persentil ke-<i>p</i></b> adalah nilai yang di bawahnya terdapat <i>p</i>% populasi. Persentil ${th(50)} adalah median, yang untuk distribusi normal adalah rata-rata. Setiap persentil berasal dari rata-rata μ dan simpangan baku σ:</p>
      <div class="eq">${tex(String.raw`x_p = \mu + z\,\sigma`)}</div>
      <p>dengan <i>z</i> dibaca dari tabel normal: <i>z</i> = −${f(M.Z95, 3)} untuk persentil ${th(5)} dan +${f(M.Z95, 3)} untuk persentil ${th(95)}, sehingga rentang persentil ${th(5)} sampai ${th(95)} mencakup 90% orang di tengah.</p>
      <p><b>Contoh.</b> Tinggi badan populasi hipotetis pria dewasa: μ = ${S.mu} mm, σ = ${S.sd} mm.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_{5} &= ${S.mu} - ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P5, 0)}\ \text{mm}\\ x_{95} &= ${S.mu} + ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P95, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>Sebaliknya: pintu setinggi ${M.DOOR} mm memberi ruang bagi pria hingga <i>z</i> = (${M.DOOR} − ${S.mu})/${S.sd} = ${f(M.DOOR_Z, 2)}, persentil ke-${f(M.DOOR_RANK, 1)}, sebelum kelonggaran untuk sepatu, topi, atau lonjakan langkah.</p>
      <p>Persentil tidak dapat dijumlahkan: pria pada persentil ${th(95)} tinggi badan tidak berada pada persentil ${th(95)} untuk setiap dimensi, sehingga rancangan diperiksa dimensi demi dimensi, tidak pernah dibangun dari satu “orang persentil ${th(95)}”.</p>`,
    cam: { target: [ST.curve - 1.6, 1, 0], az: 0, el: 4, dist: 50 }, lit: 'band', look: {}, scene: 'curve',
    fig: "Kurva normal tinggi badan",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Mendesain untuk suatu rentang", sub: "kelonggaran, jangkauan, dan kemampuan penyesuaian",
    body: `
      <p class="lede">Persentil mana yang dipilih perancang bergantung pada apa yang salah di ekstrem.</p>
      ${tbl(["desain harus…", "desain untuk", 'examples'], [["beri <b>ruang bebas</b> (clearance)", `yang besar: ${th(95)} (atau ${th(99)} jika keselamatan penting)`, "pintu, panjang tempat tidur, pintu darurat, ruang merangkak"], ["berada dalam <b>jangkauan</b>", `yang kecil: ${th(5)} (atau ${th(1)})`, "tinggi rak, kontrol, tombol darurat"], ["<b>cocok bagi semua orang</b>", `dapat disesuaikan dari persentil ${th(5)} sampai ${th(95)}`, "kursi kantor, kursi mobil, sadel sepeda, meja"]])}
      <p>Produk yang harus cocok bagi populasi campuran pria dan wanita mengambil persentil ${th(5)}-nya dari kelompok yang lebih kecil dan persentil ${th(95)}-nya dari kelompok yang lebih besar, sehingga rentangnya lebih lebar daripada untuk salah satunya saja.</p>
      <p><b>Contoh.</b> Kursi kantor untuk orang dewasa yang tinggi popliteal-nya (hipotetis) dengan μ = ${P.mu} mm, σ = ${P.sd} mm. Dudukan tidak boleh lebih tinggi daripada tinggi popliteal, ditambah kelonggaran sepatu ${M.SHOE} mm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{lowest} &= ${P.mu} - ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_LO, 0)}\ \text{mm}\\ \text{highest} &= ${P.mu} + ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_HI, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>Kolom gas membutuhkan sekitar ${f(M.SEAT_RANGE, 0)} mm gerak. Dudukan tetap setinggi ${M.FIXED} mm akan membuat ${f(M.FIXED_SHORT, 0)}% pengguna dengan tinggi popliteal di bawah ${M.FIXED - M.SHOE} mm kakinya terangkat dari lantai dan tepi depan dudukan menekan pahanya.</p>`,
    cam: { target: [ST.seat - 0.4, 3.3, 0], az: 12, el: 8, dist: 36 }, lit: 'seatpan', look: {}, scene: 'seat',
    fig: "Dudukan yang cocok bagi persentil ke-5 sampai ke-95",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Faktor fisiologis", sub: "kenyamanan, kelelahan, dan postur",
    body: `
      <p class="lede"><b>Faktor fisiologis</b> berkaitan dengan cara kerja tubuh: kekuatan, daya tahan, postur, suhu, indra, dan cara tubuh lelah. Rancangan yang mengabaikannya menyebabkan ketidaknyamanan, kelelahan, dan, selama berbulan-bulan, cedera.</p>
      <p>Otot yang menahan postur diam (kerja <b>statis</b>) lebih cepat lelah daripada otot yang bergerak (kerja <b>dinamis</b>), karena otot yang berkontraksi terus-menerus menekan pasokan darahnya sendiri. Jadi rancangan yang baik menghindari beban statis yang lama, sudut sendi yang janggal, dan gerakan berulang, serta menjaga gaya dalam batas yang dapat dikerahkan pengguna yang lebih lemah.</p>
      <p><b>Contoh.</b> Mata pengguna yang duduk berada ${r0(M.DESK.eye)} mm di atas lantai. Memandang layar laptop yang berpusat ${M.SCREENS[0].c} mm di atas dan ${M.SCREENS[0].d} mm jauhnya, garis pandang turun</p>
      <div class="eq">${tex(String.raw`\theta = \tan^{-1}\frac{${r0(M.DESK.eye)} - ${M.SCREENS[0].c}}{${M.SCREENS[0].d}} = ${f(M.GAZE.laptop, 1)}^\circ`)}</div>
      <p>Mata nyaman memandang ke bawah sekitar ${M.EYE_ROLL}°; leher menunduk untuk ${f(M.bow(M.GAZE.laptop), 1)}° sisanya. Dengan memodelkan kepala ${M.HEAD.m} kg yang berjungkat pada sebuah poros dengan pusat massa ${M.HEAD.d} m di atasnya, otot leher harus menahan momen <i>mgd</i> sin θ = ${M.HEAD.m} × ${M.HEAD.g} × ${M.HEAD.d} × sin ${f(M.bow(M.GAZE.laptop), 1)}° = ${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m, sepanjang hari. Monitor pada lengan, berpusat ${M.SCREENS[1].c} mm di atas dan ${M.SCREENS[1].d} mm jauhnya, membawa pandangan ke ${f(M.GAZE.monitor, 1)}°: tanpa menunduk sama sekali.</p>
      <p>Lingkungan juga berpengaruh: pendengaran rusak oleh paparan lama pada bising di atas sekitar ${M.NOISE.limit} dB(A) selama hari kerja ${M.NOISE.hours} jam, dan kenyamanan bergantung pada suhu, kelembapan, dan cahaya.</p>`,
    cam: { target: [ST.posture + 1.6, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'sight', look: {}, scene: 'posture',
    fig: "Menaikkan layar",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Faktor psikologis dan faktor manusia", sub: "persepsi, pemetaan, dan kesalahan",
    body: `
      <p class="lede"><b>Faktor psikologis</b> berkaitan dengan cara orang mempersepsi dan menanggapi: cahaya, bunyi, bau, rasa, tekstur, suhu, dan warna, serta stres, kewaspadaan, dan harapan.</p>
      <p>Persepsi berbeda antarorang dan antarsituasi, sehingga data psikologis sering bersifat <b>kualitatif</b> atau dikumpulkan pada skala: <b>nominal</b> (kategori: merah, hijau), <b>ordinal</b> (berperingkat: lebih panas, lebih dingin), <b>interval</b> (langkah sama, tanpa nol sejati: °C), dan <b>rasio</b> (dengan nol sejati: massa, iluminansi dalam lux). Alarm harus terdengar di atas bising latar; warna hangat terbaca sebagai “panas”; tampilan yang berantakan memperlambat pengguna yang sedang stres.</p>
      <p><b>Faktor manusia</b> berkaitan dengan seluruh interaksi. Orang membuat <b>slip</b> (niat benar, tindakan salah) dan <b>kesalahan</b> (niat salah), dan rancangan yang baik membuat keduanya kurang mungkin: <b>umpan balik</b> yang jelas (bunyi klik, lampu), <b>affordance</b> (gagang yang berkata “tarik”), <b>batasan</b> (steker yang hanya cocok satu arah), dan <b>pemetaan</b> yang alami.</p>
      <p>Gambar ini menunjukkan pemetaan. Dengan empat kenop dalam satu baris, dua kenop kiri mengoperasikan tungku kiri, tetapi mana yang belakang dan mana yang depan? Pengguna harus membaca label atau menebak, dan tebakan saat stres menyalakan tungku yang salah. Ditata seperti tungku itu sendiri, kenop tidak membutuhkan label sama sekali.</p>`,
    cam: { target: [ST.mapping, 0, 0.7], az: 0, el: 50, dist: 26 }, lit: 'knobs', look: {}, scene: 'mapping',
    fig: "Pemetaan alami pada kompor",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "Metode riset pengguna", sub: "wawancara, observasi, dan survei",
    body: `
      <p class="lede">Riset berpusat pada pengguna mencari tahu siapa penggunanya, apa yang mereka butuhkan, dan apa yang kini salah bagi mereka, sebelum apa pun dirancang.</p>
      ${tbl(['method', 'data', 'strengths', 'limitations'], [["<b>wawancara</b>: satu pengguna, pertanyaan terbuka atau tetap", "kebanyakan kualitatif", "mendalam; dapat menindaklanjuti jawaban", "sedikit pengguna; waktu; pewawancara dapat mengarahkan"], ["<b>pengamatan</b>: mengamati pengguna dalam konteks", "kualitatif, sebagian berupa hitungan", "menunjukkan apa yang dilakukan orang, bukan apa yang mereka katakan", "diamati mengubah perilaku; tidak ada alasan yang diberikan"], ["<b>survei</b>: kuesioner untuk banyak orang", "kebanyakan kuantitatif", "banyak pengguna, murah, mudah dianalisis", "pertanyaan tertutup melewatkan yang tak terduga; tingkat tanggapan rendah"], ["<b>diskusi kelompok terfokus</b>: diskusi yang dipandu", 'qualitative', "gagasan saling membangun", "suara yang keras mendominasi"]])}
      <p>Metode sering digabungkan: amati dan wawancarai beberapa pengguna untuk menemukan masalah, lalu survei banyak orang untuk melihat seberapa luas setiap masalah. <b>Etika</b> berlaku untuk semuanya: persetujuan yang diinformasikan, anonimitas, hak untuk mengundurkan diri.</p>
      <p><b>Contoh.</b> ${M.N} pengguna menilai “Ketel mudah dituang” dari 1 (sangat tidak setuju) sampai 5 (sangat setuju), sebuah <b>skala Likert</b>: ${M.COUNTS.map((c, i) => `${c} chose ${i + 1}`).join(', ')}. Rata-ratanya (${M.COUNTS.map((c, i) => `${c}×${i + 1}`).join(' + ')})/${M.N} = ${f(M.MEAN, 3)}; median dan modusnya sama-sama ${M.MEDIAN}; ${r0(M.AGREE)}% setuju. Jawaban Likert bersifat ordinal, sehingga median adalah ringkasan yang lebih aman: selisih dari 1 ke 2 tidak harus sama dengan selisih dari 4 ke 5.</p>`,
    cam: { target: [ST.survey - 0.6, 0.7, 0], az: 0, el: 4, dist: 38 }, lit: 'answers', look: {}, scene: 'survey',
    fig: "Survei skala Likert",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "Persona dan peta empati", sub: "menjadikan riset sebagai sosok seseorang",
    body: `
      <p class="lede">Riset menghasilkan tumpukan kutipan, hitungan, dan catatan. <b>Persona</b> dan <b>peta empati</b> mengubahnya menjadi sesuatu yang dapat dirancang oleh tim.</p>
      <p><b>Persona</b> adalah pengguna fiktif tetapi berbasis riset yang mewakili sekelompok orang: nama, usia, foto, konteks, tujuan, dan kekecewaan. Di sini: ${M.PERSONA.name}, ${M.PERSONA.age}, seorang ${M.PERSONA.about}, yang tujuannya adalah ${M.PERSONA.goal}. Tim bertanya “apakah ${M.PERSONA.name} sanggup memakai ini?” alih-alih merancang untuk dirinya sendiri. Persona yang tidak berpijak pada data hanyalah stereotipe.</p>
      <p><b>Peta empati</b> memilah apa yang dipelajari tentang satu pengguna (atau persona) ke dalam empat kuadran:</p>
      ${tbl(['quadrant', "apa yang dimasukkan", "dari riset ketel"], M.QUADS.map(q => [q, { says: "kutipan dari wawancara", thinks: "keyakinan dan kekhawatiran, sering tak terucap", does: "tindakan yang terlihat dalam observasi", feels: 'emotions' }[q], M.NOTES.filter(n => n[0] === q).map(n => n[1]).join('; ')]))}
      <p>Nilainya ada pada celah antarkuadran: ${M.PERSONA.name} mengatakan ia sanggup, tetapi ia menggeser ketel alih-alih mengangkatnya dan takut terkena air panas. Celah itu adalah peluang desain.</p>`,
    cam: { target: [ST.empathy, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'persona', look: {}, scene: 'empathy',
    fig: "Sebuah peta empati",
  },
  {
    kicker: "B1.1 · IB Design Technology", title: "Desain berpusat pada pengguna", sub: "pengguna dilibatkan di setiap langkah",
    body: `
      <p class="lede"><b>Desain berpusat pada pengguna</b> (user-centred design, UCD) adalah pendekatan yang kebutuhan, kemampuan, dan konteks pengguna menggerakkan setiap keputusan, dan pengguna ikut serta sepanjang proses, bukan hanya di akhir.</p>
      <p>Standar internasionalnya (ISO 9241-210) menamai empat kegiatan, yang diulang sebagai sebuah putaran:</p>
      ${tbl(['activity', "apa yang terjadi"], M.UCD.map(([a, b]) => [a, b]))}
      <p>Prinsipnya: rancangan didasarkan pada pemahaman yang eksplisit tentang pengguna, tugas, dan lingkungan; pengguna dilibatkan sepanjang proses; rancangan digerakkan dan disempurnakan oleh evaluasi bersama pengguna; prosesnya <b>iteratif</b>; ia menangani seluruh pengalaman pengguna; dan tim membawa beberapa disiplin ilmu.</p>
      <p>Tujuannya adalah <b>kegunaan</b> (usability): sejauh mana produk dapat dipakai oleh pengguna tertentu untuk mencapai tujuan tertentu dengan <b>efektivitas</b> (dapatkah mereka melakukannya?), <b>efisiensi</b> (berapa banyak upaya dan waktu?), dan <b>kepuasan</b> (bagaimana perasaan mereka tentangnya?).</p>
      <p>Pada gambar, setiap putaran evaluasi menemukan bahwa pengguna dengan genggaman lemah masih kesulitan, dan gagang ketel menjadi lebih tebal. Iterasi berhenti ketika persyaratan terpenuhi, bukan ketika perancang menyukai hasilnya.</p>`,
    cam: { target: [ST.ucd, 0, 0], az: 0, el: 4, dist: 54 }, lit: 'token', look: {}, scene: 'ucd',
    fig: "Siklus desain berpusat pada pengguna",
  },
  {
    kicker: "C1.2 · IB Design Technology", title: "Desain inklusif", sub: "dapat digunakan oleh sebanyak mungkin orang",
    body: `
      <p class="lede"><b>Desain inklusif</b> membuat produk dan lingkungan arus utama dapat dipakai oleh sebanyak mungkin orang yang wajar, apa pun usia, kemampuan, atau situasinya, tanpa perlu adaptasi khusus.</p>
      <p>Ini berbeda dari merancang <i>untuk</i> disabilitas (produk khusus untuk satu kelompok, sering tampak medis) dan dari menambahkan <b>teknologi bantu</b> sesudahnya. Disabilitas dapat permanen (satu lengan), sementara (lengan patah), atau situasional (orang tua yang menggendong bayi), sehingga merancang untuk ekstrem membantu semua orang. <b>Tujuh prinsip desain universal</b> (Mace dan rekan-rekannya, 1997):</p>
      ${tbl(['principle', 'meaning'], M.UD.map(([a, b]) => [a, b]))}
      <p><b>Aksesibilitas</b> adalah bagian yang terukur: apakah orang dengan gangguan tertentu dapat memakai produk sama sekali, sering ditetapkan oleh hukum dan standar.</p>
      <p><b>Contoh.</b> Tanjakan pada kemiringan maksimum yang lazim 1 : ${R.slope} menuju bordes setinggi ${R.rise} mm membutuhkan panjang datar ${R.rise} × ${R.slope} = ${R.run} mm, kemiringan tan<sup>−1</sup>(1/${R.slope}) = ${f(R.angle, 2)}°, dan permukaan sepanjang ${r0(R.length)} mm. ${R.steps} anak tangga di sampingnya lebih pendek tetapi mengecualikan pengguna kursi roda, sedangkan tanjakan juga melayani kereta bayi, troli, dan kaki yang lelah.</p>`,
    cam: { target: [ST.ramp, 1.2, 0], az: 22, el: 20, dist: 56 }, lit: 'ramp', look: {}, scene: 'ramp',
    fig: "Sebuah jalan landai dan tangga",
  },
  {
    kicker: "C1.3 · IB Design Technology HL", title: "Melampaui kebergunaan", sub: "kenikmatan dan emosi",
    body: `
      <p class="lede">Produk dapat berfungsi dan mudah dipakai tetapi tetap tidak dicintai. <b>Hierarki kebutuhan pengguna</b> Patrick Jordan (2000) menaruh <b>fungsionalitas</b> di dasar, <b>kegunaan</b> di atasnya, dan <b>kesenangan</b> di puncak: begitu produk berfungsi dan dapat dipakai, orang ingin produk itu menjadi kesenangan.</p>
      <p>Jordan menjelaskan <b>empat kesenangan</b> yang dapat diberikan produk, di sini untuk sebuah ketel:</p>
      ${tbl(['pleasure', 'from', "ketel yang memberikannya"], M.PLEASURES.map(([a, b, c]) => [`<b>${a}-pleasure</b>`, b, c]))}
      <p><b>Desain emosional</b> Donald Norman (2004) menjelaskan tiga tingkat tempat orang menanggapi: <b>viseral</b> (reaksi seketika terhadap tampilan, rasa, dan bunyi), <b>perilaku</b> (pengalaman memakai), dan <b>reflektif</b> (makna, citra diri, kenangan). Produk yang sama dapat menyenangkan pada satu tingkat dan mengganggu pada tingkat lain.</p>
      <p>Kesenangan bersifat subjektif dan bergantung pada budaya, usia, dan kepribadian, sehingga diteliti bersama pengguna: skala penilaian tanggapan emosional, wawancara tentang keterikatan, dan pengamatan tentang apa yang dipertahankan, diperbaiki, dan dipamerkan orang. Produk yang disayangi orang disimpan lebih lama, yang menghubungkan kesenangan dengan keberlanjutan.</p>`,
    cam: { target: [ST.pleasure, 3.0, 0], az: 0, el: 20, dist: 38 }, lit: 'pleasure', look: {}, scene: 'pleasure',
    fig: "Hierarki Jordan dan empat kenikmatan",
  },
];

const pf = s => M.pct(M.seatP(M.U(s, 'seat')), P);
export const PLATES = {
  row: { text: "Tujuh pria dari populasi hipotetis, pada persentil ke-1, ke-5, ke-25, ke-50, ke-75, ke-95, dan ke-99 tinggi badan. Dua yang samar berada di luar rentang persentil ke-5 sampai ke-95.", facts: () => M.ROW.map(p => [`${p}th`, `${r0(M.pct(p, S))} mm`]) },
  range: { text: "Persentil ke-5 sampai ke-95: 90% populasi di tengah, pita yang menjadi sasaran kecocokan sebagian besar produk.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`]] },
  stature: { text: "Tinggi badan: jarak vertikal dari lantai sampai puncak kepala, berdiri tegak, tanpa alas kaki.", facts: s => { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return [['percentile', `${p}th`], ['stature', `${r0(M.pct(p, S))} mm`]]; } },
  body: { text: "Pria persentil ke-50 dari populasi yang sama, proporsinya sesuai buku antropometri.", facts: () => [['stature', `${r0(B.stature)} mm`]] },
  static: { text: "Data statis: diukur pada tubuh yang diam dalam postur standar.", facts: () => [["tinggi mata", `${r0(B.eye)} mm`], ["tinggi bahu", `${r0(B.shoulder)} mm`], ["tinggi siku", `${r0(B.elbow)} mm`]] },
  reach: { text: "Data dinamis: selubung jangkauan lengan lurus yang berayun ke depan dan ke atas dari bahu.", facts: s => [["tinggi pegangan saat ini", `${r0(M.gripAt(M.armAngle(M.U(s, 'measure'))))} mm`], ["jangkauan genggam vertikal", `${r0(B.reachUp)} mm`]] },
  normal: { text: "Tinggi badan populasi sebagai kurva normal: tinggi kurva adalah bagian pria pada setiap pita 10 mm.", facts: () => [['mean', `${S.mu} mm`], ["simpangan baku", `${S.sd} mm`]] },
  band: { text: "Persentil ke-5 sampai ke-95, diarsir: 90% luas di bawah kurva.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`], ['z', `±${f(M.Z95, 3)}`]] },
  marker: { text: "Sebuah persentil yang menyapu populasi: tinggi badan yang lebih pendek daripada p% pria.", facts: s => { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, S); return [['percentile', `${f(p, 0)}th`], ['stature', `${r0(x)} mm`], ['z', f((x - S.mu) / S.sd, 2)]]; } },
  man: { text: "Seorang pria setinggi penanda, kebanyakan berada di antara garis persentil ke-5 dan ke-95.", facts: s => [['stature', `${r0(M.pct(M.sweep(M.U(s, 'curve'), 1.5, 98.5), S))} mm`]] },
  chair: { text: "Dasar dan kolom gas luar, tetap.", facts: () => [] },
  seatpan: { text: "Dudukan dan sandaran, dinaikkan dan diturunkan pada kolom gas sesuai pengguna.", facts: s => [["tinggi tempat duduk", `${r0(pf(s) + M.SHOE)} mm (dengan sepatu)`], ['range', `${r0(M.SEAT_LO)}–${r0(M.SEAT_HI)} mm`]] },
  user: { text: "Pengguna dari persentil ke-5 sampai ke-95 tinggi popliteal duduk bergantian.", facts: s => [['percentile', `${f(M.seatP(M.U(s, 'seat')), 0)}th`], ["tinggi poplitea", `${r0(pf(s))} mm`]] },
  limits: { text: "Tinggi popliteal persentil ke-5 dan ke-95: ujung-ujung penyesuaian, sebelum kelonggaran sepatu.", facts: () => [['5th', `${r0(M.POP5)} mm`], ['95th', `${r0(M.POP95)} mm`], ['travel', `${r0(M.SEAT_RANGE)} mm`]] },
  workstation: { text: "Meja dan kursi pada tinggi yang umum.", facts: () => [['seat', `${M.DESK.seat} mm`], ['desk', `${M.DESK.desk} mm`]] },
  sitter: { text: "Pria persentil ke-50, duduk. Kepalanya menunduk ketika layar terlalu rendah untuk matanya saja.", facts: () => [["tinggi mata, duduk", `${r0(M.DESK.eye)} mm`]] },
  screen: { text: "Layar: laptop di atas meja, lalu monitor yang dinaikkan pada lengan.", facts: () => M.SCREENS.map(s => [s.name, `${s.c} mm ke atas, ${s.d} mm jauhnya`]) },
  sight: { text: "Garis pandang, dan horizontal yang menjadi acuan pengukurannya.", facts: () => [['laptop', `${f(M.GAZE.laptop, 1)}° di bawah`], ['monitor', `${f(M.GAZE.monitor, 1)}° di bawah`], ["momen leher, laptop", `${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m`]] },
  hob: { text: "Kompor dengan empat tungku dalam susunan persegi.", facts: () => [] },
  knobs: { text: "Empat kenop: pertama dalam satu baris, lalu ditata dalam persegi yang cocok dengan tungku (pemetaan alami).", facts: s => [['layout', M.U(s, 'mapping') < 0.46 || M.U(s, 'mapping') > 0.96 ? "baris: perlu label" : "terpetakan: jelas dengan sendirinya"]] },
  link: { text: "Tungku mana yang dikendalikan kenop putar.", facts: () => [] },
  answers: { text: `Jawaban untuk satu butir Likert, tiba satu per satu (survei hipotetis terhadap ${M.N} pengguna).`, facts: s => { const c = M.countsAt(M.arrived(M.U(s, 'survey'))); return c.map((n, i) => [`${i + 1}: ${M.LIKERT[i]}`, `${n}`]); } },
  mean: { text: "Rata-rata jawaban sejauh ini. Untuk data ordinal, median lebih aman.", facts: () => [['mean', f(M.MEAN, 3)], ['median', `${M.MEDIAN}`], ['mode', `${M.MODE}`]] },
  map: { text: "Peta empati: berkata, berpikir, melakukan, dan merasakan, di sekitar pengguna.", facts: () => [] },
  persona: { text: `${M.PERSONA.name}, persona: fiktif, tetapi dibangun dari riset.`, facts: () => [['age', `${M.PERSONA.age}`], ['about', M.PERSONA.about], ['goal', M.PERSONA.goal]] },
  notes: { text: "Catatan dari wawancara dan pengamatan, masing-masing dipilah ke dalam kuadran.", facts: () => M.QUADS.map(q => [q, `${M.NOTES.filter(n => n[0] === q).length} notes`]) },
  loop: { text: "Empat kegiatan desain berpusat pada pengguna (ISO 9241-210), sebagai putaran.", facts: () => M.UCD.map(([a], i) => [`${i + 1}`, a]) },
  token: { text: "Posisi tim desain dalam siklus.", facts: s => { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return [['iteration', `${k + 1} of ${M.LAPS}`], ['activity', M.UCD[Math.min(3, Math.floor(u * 4))][0]]]; } },
  product: { text: "Ketel yang sedang dirancang. Gagangnya menebal setelah setiap evaluasi (digambar berlebihan).", facts: () => [] },
  ground: { text: "Tanah dan sebuah pelataran di atasnya.", facts: () => [['rise', `${R.rise} mm`]] },
  ramp: { text: `Tanjakan pada 1 : ${R.slope}, kemiringan maksimum yang lazim untuk pengguna kursi roda.`, facts: () => [['run', `${R.run} mm`], ['angle', `${f(R.angle, 2)}°`], ['length', `${r0(R.length)} mm`]] },
  steps: { text: "Anak tangga menuju bordes yang sama: lebih pendek, tetapi mengecualikan pengguna kursi roda.", facts: () => [['risers', `${R.steps} × ${R.step} mm`]] },
  wheelchair: { text: "Pengguna kursi roda, naik tanjakan dan kembali.", facts: () => [] },
  need0: { text: "Fungsionalitas: produk melakukan apa yang menjadi tujuannya.", facts: () => [] },
  need1: { text: "Kegunaan: efektif, efisien, dan memuaskan untuk dipakai.", facts: () => [] },
  pleasure: { text: "Kesenangan: puncak hierarki Jordan, hanya tercapai setelah kedua yang di bawahnya terpenuhi.", facts: () => [] },
  four: { text: "Empat kenikmatan Jordan, satu per satu.", facts: s => { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return [[`${p[0]}-pleasure`, p[1]], ['example', p[2]]]; } },
};
