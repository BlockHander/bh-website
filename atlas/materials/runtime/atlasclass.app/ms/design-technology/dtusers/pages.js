// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.STAT, P = M.POP, R = M.RAMP, B = M.BODYMM;
const th = p => `ke-${p}<sup></sup>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Mereka bentuk untuk manusia", sub: "ergonomik, penyelidikan dan reka bentuk inklusif",
    body: `
      <p class="lede">Setiap produk digunakan oleh badan dan minda. Reka pintu, kerusi atau cerek untuk orang “purata” dan ia muat dengan baik hampir tiada sesiapa: manusia datang dalam pelbagai saiz, kekuatan, kebolehan dan citarasa.</p>
      <p>Rajah menyusun tujuh lelaki daripada populasi hipotetik, daripada persentil ${th(1)} hingga ${th(99)} bagi ketinggian badan: ${r0(M.pct(1, S))} mm hingga ${r0(M.pct(99, S))} mm. Garis merah menandakan persentil ${th(5)} dan ${th(95)}, jalur yang dibuat untuk dimuatkan oleh kebanyakan reka bentuk.</p>
      <p><b>Ergonomik</b> (atau faktor manusia) ialah kajian tentang cara manusia berinteraksi dengan produk, sistem dan persekitaran, dan mereka bentuknya supaya sesuai dengan manusia. Ia menggunakan tiga jenis data: <b>antropometri</b> (saiz badan), <b>fisiologi</b> (cara badan berfungsi: kekuatan, keletihan, keselesaan) dan <b>psikologi</b> (cara manusia melihat, berfikir dan merasa).</p>
      <p>Bab ini meliputi ergonomik, kemudian cara pereka bentuk mengetahui apa yang pengguna perlukan (temu bual, pemerhatian, tinjauan, persona dan peta empati), proses reka bentuk berpusatkan pengguna, reka bentuk inklusif, dan, untuk HL, apa yang menjadikan produk sesuatu yang menyeronokkan dan bukan sekadar boleh digunakan.</p>`,
    cam: { target: [ST.crowd, 3.3, 0], az: 0, el: 6, dist: 44 }, lit: 'range', look: {}, scene: 'crowd',
    fig: "Manusia datang dalam pelbagai saiz",
  },
  {
    kicker: "A1.1 · IB Teknologi Reka Bentuk", title: "Antropometri", sub: "data statik dan dinamik",
    body: `
      <p class="lede"><b>Antropometri</b> ialah pengukuran saiz dan perkadaran badan manusia, supaya produk boleh disaizkan agar sesuai dengan orang yang akan menggunakannya.</p>
      <p><b>Data statik (struktur)</b> diukur pada badan yang diam dalam postur piawai: ketinggian badan, ketinggian mata, ketinggian bahu, ketinggian siku, ketinggian duduk, ketinggian popliteal (lantai ke bahagian bawah paha di belakang lutut), panjang tangan, lilitan kepala. <b>Data dinamik (fungsian)</b> diukur semasa badan bergerak atau bekerja: capaian, genggaman, julat pergerakan sendi, ruang yang diperlukan untuk melutut atau berpusing.</p>
      ${tbl(['dimension', 'kind', "lelaki persentil ke-50 (mm)"], [['stature', 'static', r0(B.stature)], ["ketinggian mata", 'static', r0(B.eye)], ["ketinggian bahu", 'static', r0(B.shoulder)], ["ketinggian siku", 'static', r0(B.elbow)], ["jangkauan genggaman menegak", 'dynamic', r0(B.reachUp)]])}
      <p>Nilai dikira daripada perkadaran lazim badan (ketinggian mata kira-kira 0.936 daripada ketinggian badan, bahu 0.818), jadi ia anggaran: tinjauan sebenar mengukur setiap dimensi secara langsung. Lengkok merah dalam rajah ialah <b>sampul capaian</b>: tempat tangan boleh berada dengan lengan lurus. Di atas kepala, genggaman mencapai ketinggian bahu ditambah panjang lengan, ${r0(B.shoulder)} + ${r0(B.arm)} = ${r0(B.reachUp)} mm.</p>
      <p><b>Data primer</b> diukur oleh pereka bentuk pada pengguna sebenar; <b>data sekunder</b> datang daripada jadual yang diterbitkan. Dalam kedua-dua cara, data mesti sepadan dengan <b>populasi pengguna</b>: umur, jantina, kewarganegaraan dan malah dekad penting (manusia telah bertambah tinggi sepanjang abad lalu), dan pakaian, kasut dan postur menambah elaun.</p>`,
    cam: { target: [ST.measure + 0.6, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'reach', look: {}, scene: 'measure',
    fig: "Data statik dan dinamik",
  },
  {
    kicker: "A1.1 · IB Teknologi Reka Bentuk", title: "Persentil", sub: "di mana sesuatu nilai terletak dalam populasinya",
    body: `
      <p class="lede">Kebanyakan dimensi badan hampir <b>bertaburan normal</b>: ramai orang berhampiran min, semakin sedikit ke arah ekstrem, dalam lengkung loceng yang simetri.</p>
      <p><b>Persentil ke-<i>p</i></b> ialah nilai di bawahnya <i>p</i>% populasi jatuh. Persentil ${th(50)} ialah median, yang bagi taburan normal ialah min. Mana-mana persentil diperoleh daripada min μ dan sisihan piawai σ:</p>
      <div class="eq">${tex(String.raw`x_p = \mu + z\,\sigma`)}</div>
      <p>dengan <i>z</i> dibaca daripada jadual normal: <i>z</i> = −${f(M.Z95, 3)} bagi persentil ${th(5)} dan +${f(M.Z95, 3)} bagi ${th(95)}, jadi julat ${th(5)} hingga ${th(95)} meliputi 90% pertengahan orang.</p>
      <p><b>Contoh.</b> Ketinggian badan populasi hipotetik lelaki dewasa: μ = ${S.mu} mm, σ = ${S.sd} mm.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_{5} &= ${S.mu} - ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P5, 0)}\ \text{mm}\\ x_{95} &= ${S.mu} + ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P95, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>Secara songsang: pintu setinggi ${M.DOOR} mm memberi ruang kepada lelaki sehingga <i>z</i> = (${M.DOOR} − ${S.mu})/${S.sd} = ${f(M.DOOR_Z, 2)}, persentil ke-${f(M.DOOR_RANK, 1)}, sebelum sebarang elaun untuk kasut, topi atau lantunan langkah.</p>
      <p>Persentil tidak boleh dijumlahkan: lelaki pada persentil ${th(95)} bagi ketinggian badan tidak berada pada ${th(95)} bagi setiap dimensi, jadi reka bentuk disemak dimensi demi dimensi, tidak sekali-kali dibina daripada satu “orang persentil ${th(95)}”.</p>`,
    cam: { target: [ST.curve - 1.6, 1, 0], az: 0, el: 4, dist: 50 }, lit: 'band', look: {}, scene: 'curve',
    fig: "Satu lengkung normal ketinggian badan",
  },
  {
    kicker: "A1.1 · IB Teknologi Reka Bentuk", title: "Mereka bentuk untuk satu julat", sub: "ruang bebas, jangkauan dan kebolehlarasan",
    body: `
      <p class="lede">Persentil mana yang dipilih oleh pereka bentuk bergantung pada apa yang tidak kena di hujung ekstrem.</p>
      ${tbl(["reka bentuk mesti…", "reka bentuk untuk", 'examples'], [["beri <b>kelegaan</b>", `yang besar: ${th(95)} (atau ${th(99)} di tempat keselamatan penting)`, "pintu, panjang katil, pintu keluar kecemasan, ruang merangkak"], ["berada dalam <b>capaian</b>", `yang kecil: ${th(5)} (atau ${th(1)})`, "ketinggian rak, kawalan, penghenti kecemasan"], ["<b>muat semua orang</b>", `laras daripada ${th(5)} hingga ${th(95)}`, "kerusi pejabat, tempat duduk kereta, pelana basikal, meja"]])}
      <p>Produk yang mesti muat dengan populasi campuran lelaki dan perempuan mengambil persentil ${th(5)}nya daripada kumpulan yang lebih kecil dan ${th(95)}nya daripada kumpulan yang lebih besar, jadi julatnya lebih luas daripada mana-mana satu sahaja.</p>
      <p><b>Contoh.</b> Kerusi pejabat untuk orang dewasa yang ketinggian popliteal (hipotetik) mempunyai μ = ${P.mu} mm, σ = ${P.sd} mm. Tempat duduk tidak boleh lebih tinggi daripada ketinggian popliteal, ditambah elaun kasut ${M.SHOE} mm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{lowest} &= ${P.mu} - ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_LO, 0)}\ \text{mm}\\ \text{highest} &= ${P.mu} + ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_HI, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>Lajur gas memerlukan kira-kira ${f(M.SEAT_RANGE, 0)} mm pergerakan. Tempat duduk tetap setinggi ${M.FIXED} mm akan membiarkan ${f(M.FIXED_SHORT, 0)}% pengguna yang ketinggian popliteal di bawah ${M.FIXED - M.SHOE} mm dengan kaki terangkat daripada lantai dan tepi hadapan tempat duduk menekan paha mereka.</p>`,
    cam: { target: [ST.seat - 0.4, 3.3, 0], az: 12, el: 8, dist: 36 }, lit: 'seatpan', look: {}, scene: 'seat',
    fig: "Tempat duduk yang muat dengan persentil ke-5 hingga ke-95",
  },
  {
    kicker: "A1.1 · IB Teknologi Reka Bentuk", title: "Faktor fisiologi", sub: "keselesaan, keletihan dan postur",
    body: `
      <p class="lede"><b>Faktor fisiologi</b> berkaitan cara badan berfungsi: kekuatan, daya tahan, postur, suhu, deria dan cara ia letih. Reka bentuk yang mengabaikannya menyebabkan ketidakselesaan, keletihan dan, selepas beberapa bulan, kecederaan.</p>
      <p>Otot yang menahan postur diam (kerja <b>statik</b>) letih lebih cepat daripada otot yang bergerak (kerja <b>dinamik</b>), kerana otot yang mengecut secara berterusan menghimpit bekalan darahnya sendiri. Jadi reka bentuk yang baik mengelakkan beban statik yang lama, sudut sendi yang janggal dan gerakan berulang, dan mengekalkan daya dalam batas yang boleh dikenakan oleh pengguna yang lebih lemah.</p>
      <p><b>Contoh.</b> Mata pengguna yang duduk berada ${r0(M.DESK.eye)} mm di atas lantai. Memandang skrin komputer riba yang berpusat ${M.SCREENS[0].c} mm ke atas dan ${M.SCREENS[0].d} mm jauhnya, garis pandangan jatuh</p>
      <div class="eq">${tex(String.raw`\theta = \tan^{-1}\frac{${r0(M.DESK.eye)} - ${M.SCREENS[0].c}}{${M.SCREENS[0].d}} = ${f(M.GAZE.laptop, 1)}^\circ`)}</div>
      <p>Mata memandang ke bawah kira-kira ${M.EYE_ROLL}° dengan selesa; leher tunduk untuk ${f(M.bow(M.GAZE.laptop), 1)}° yang lain. Memodelkan kepala ${M.HEAD.m} kg sebagai condong pada satu pasak dengan pusat jisimnya ${M.HEAD.d} m di atasnya, otot leher mesti menahan momen <i>mgd</i> sin θ = ${M.HEAD.m} × ${M.HEAD.g} × ${M.HEAD.d} × sin ${f(M.bow(M.GAZE.laptop), 1)}° = ${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m, sepanjang hari. Monitor pada lengan, berpusat ${M.SCREENS[1].c} mm ke atas dan ${M.SCREENS[1].d} mm jauhnya, membawa pandangan kepada ${f(M.GAZE.monitor, 1)}°: tiada tunduk langsung.</p>
      <p>Persekitaran juga penting: pendengaran rosak akibat pendedahan lama kepada bunyi di atas kira-kira ${M.NOISE.limit} dB(A) sepanjang hari ${M.NOISE.hours} jam, dan keselesaan bergantung pada suhu, kelembapan dan cahaya.</p>`,
    cam: { target: [ST.posture + 1.6, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'sight', look: {}, scene: 'posture',
    fig: "Menaikkan skrin",
  },
  {
    kicker: "A1.1 · IB Teknologi Reka Bentuk", title: "Faktor psikologi dan faktor manusia", sub: "persepsi, pemetaan dan ralat",
    body: `
      <p class="lede"><b>Faktor psikologi</b> berkaitan cara manusia melihat dan bertindak balas: kepada cahaya, bunyi, bau, rasa, tekstur, suhu dan warna, dan kepada tekanan, kewaspadaan dan jangkaan.</p>
      <p>Persepsi berbeza antara orang dan keadaan, jadi data psikologi selalunya <b>kualitatif</b> atau dikumpulkan pada skala: <b>nominal</b> (kategori: merah, hijau), <b>ordinal</b> (diberi pangkat: lebih panas, lebih sejuk), <b>sela</b> (langkah sama, tiada sifar sebenar: °C) dan <b>nisbah</b> (dengan sifar sebenar: jisim, pencahayaan dalam lux). Penggera mesti kedengaran di atas bunyi latar; warna panas dibaca sebagai “panas”; paparan yang berselerak memperlahankan pengguna yang tertekan.</p>
      <p><b>Faktor manusia</b> berkaitan keseluruhan interaksi. Manusia membuat <b>terlupa</b> (niat yang betul, tindakan yang salah) dan <b>kesilapan</b> (niat yang salah), dan reka bentuk yang baik menjadikan kedua-duanya kurang berkemungkinan: <b>maklum balas</b> yang jelas (klik, lampu), <b>affordance</b> (pemegang yang berkata “tarik”), <b>kekangan</b> (palam yang muat dengan satu cara) dan <b>pemetaan</b> yang semula jadi.</p>
      <p>Rajah menunjukkan pemetaan. Dengan empat tombol dalam satu baris, dua tombol kiri menjalankan penunu kiri, tetapi yang mana belakang dan yang mana depan? Pengguna mesti membaca label atau meneka, dan tekaan di bawah tekanan menyalakan penunu yang salah. Apabila disusun seperti penunu itu sendiri, tombol tidak memerlukan label langsung.</p>`,
    cam: { target: [ST.mapping, 0, 0.7], az: 0, el: 50, dist: 26 }, lit: 'knobs', look: {}, scene: 'mapping',
    fig: "Pemetaan semula jadi pada dapur hob",
  },
  {
    kicker: "A2.1 · IB Teknologi Reka Bentuk", title: "Kaedah penyelidikan pengguna", sub: "temu bual, pemerhatian dan tinjauan",
    body: `
      <p class="lede">Penyelidikan berpusatkan pengguna mengetahui siapa pengguna, apa yang mereka perlukan dan apa yang tidak kena bagi mereka sekarang, sebelum apa-apa direka.</p>
      ${tbl(['method', 'data', 'strengths', 'limitations'], [["<b>temu bual</b>: seorang pengguna, soalan terbuka atau tetap", "kebanyakannya kualitatif", "mendalam; boleh menyusuli sesuatu jawapan", "sedikit pengguna; masa; penemu bual boleh mempengaruhi"], ["<b>pemerhatian</b>: menonton pengguna dalam konteks", "kualitatif, sedikit bilangan", "menunjukkan apa yang orang lakukan, bukan apa yang mereka katakan", "diperhatikan mengubah tingkah laku; tiada sebab diberi"], ["<b>tinjauan</b>: soal selidik kepada ramai orang", "kebanyakannya kuantitatif", "ramai pengguna, murah, mudah dianalisis", "soalan tertutup terlepas perkara tidak dijangka; respons rendah"], ["<b>kumpulan fokus</b>: perbincangan berpandu", 'qualitative', "idea bertambah daripada satu sama lain", "suara yang lantang mendominasi"]])}
      <p>Kaedah selalunya digabungkan: perhati dan temu bual beberapa pengguna untuk mencari isu, kemudian tinjau ramai orang untuk melihat sejauh mana meluasnya setiap isu. <b>Etika</b> terpakai pada semuanya: persetujuan termaklum, kerahsiaan identiti, hak untuk menarik diri.</p>
      <p><b>Contoh.</b> ${M.N} pengguna menilai “Cerek mudah dituang” daripada 1 (sangat tidak setuju) hingga 5 (sangat setuju), <b>skala Likert</b>: ${M.COUNTS.map((c, i) => `${c} chose ${i + 1}`).join(', ')}. Min ialah (${M.COUNTS.map((c, i) => `${c}×${i + 1}`).join(' + ')})/${M.N} = ${f(M.MEAN, 3)}; median dan mod kedua-duanya ${M.MEDIAN}; ${r0(M.AGREE)}% bersetuju. Jawapan Likert adalah ordinal, jadi median ialah ringkasan yang lebih selamat: jurang daripada 1 ke 2 tidak semestinya sama dengan jurang daripada 4 ke 5.</p>`,
    cam: { target: [ST.survey - 0.6, 0.7, 0], az: 0, el: 4, dist: 38 }, lit: 'answers', look: {}, scene: 'survey',
    fig: "Satu tinjauan Likert",
  },
  {
    kicker: "A2.1 · IB Teknologi Reka Bentuk", title: "Persona dan peta empati", sub: "menjadikan penyelidikan sebagai seorang manusia",
    body: `
      <p class="lede">Penyelidikan menghasilkan longgokan petikan, bilangan dan nota. <b>Persona</b> dan <b>peta empati</b> menukarnya menjadi sesuatu yang boleh direka oleh pasukan.</p>
      <p><b>Persona</b> ialah pengguna rekaan tetapi berasaskan penyelidikan yang mewakili satu kumpulan: nama, umur, gambar, konteks, matlamat dan kekecewaan. Di sini: ${M.PERSONA.name}, ${M.PERSONA.age}, seorang ${M.PERSONA.about}, yang matlamatnya ialah ${M.PERSONA.goal}. Pasukan bertanya “adakah ${M.PERSONA.name} akan dapat menguruskan ini?” dan bukannya mereka bentuk untuk diri sendiri. Persona yang tidak berasaskan data hanyalah stereotaip.</p>
      <p><b>Peta empati</b> mengelaskan apa yang dipelajari tentang seorang pengguna (atau persona) kepada empat sukuan:</p>
      ${tbl(['quadrant', "apa yang dimasukkan di dalamnya", "daripada penyelidikan cerek"], M.QUADS.map(q => [q, { says: "petikan daripada temu bual", thinks: "kepercayaan dan kebimbangan, selalunya tidak diluahkan", does: "tindakan yang dilihat dalam pemerhatian", feels: 'emotions' }[q], M.NOTES.filter(n => n[0] === q).map(n => n[1]).join('; ')]))}
      <p>Nilainya ada pada jurang antara sukuan: ${M.PERSONA.name} berkata dia dapat menguruskan, tetapi dia menggelongsorkan cerek dan bukannya mengangkatnya dan takut melecur. Jurang itu ialah peluang reka bentuk.</p>`,
    cam: { target: [ST.empathy, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'persona', look: {}, scene: 'empathy',
    fig: "Satu peta empati",
  },
  {
    kicker: "B1.1 · IB Teknologi Reka Bentuk", title: "Reka bentuk berpusatkan pengguna", sub: "pengguna terlibat pada setiap langkah",
    body: `
      <p class="lede"><b>Reka bentuk berpusatkan pengguna</b> (UCD) ialah pendekatan yang mana keperluan, kebolehan dan konteks pengguna mendorong setiap keputusan, dan pengguna mengambil bahagian sepanjang masa, bukan hanya pada akhir.</p>
      <p>Piawaian antarabangsanya (ISO 9241-210) menamakan empat aktiviti, diulang sebagai gelung:</p>
      ${tbl(['activity', "apa yang berlaku"], M.UCD.map(([a, b]) => [a, b]))}
      <p>Prinsipnya: reka bentuk berasaskan pemahaman jelas tentang pengguna, tugas dan persekitaran; pengguna terlibat sepanjang masa; reka bentuk didorong dan diperhalusi oleh penilaian bersama pengguna; prosesnya <b>berulang</b>; ia menangani seluruh pengalaman pengguna; dan pasukan membawa beberapa disiplin.</p>
      <p>Tujuannya ialah <b>kebolehgunaan</b>: sejauh mana produk boleh digunakan oleh pengguna tertentu untuk mencapai matlamat tertentu dengan <b>keberkesanan</b> (bolehkah mereka melakukannya?), <b>kecekapan</b> (berapa banyak usaha dan masa?) dan <b>kepuasan</b> (apa perasaan mereka tentangnya?).</p>
      <p>Dalam rajah, setiap pusingan penilaian mendapati pengguna yang genggamannya lemah masih bergelut, dan pemegang cerek menjadi lebih tebal. Pengulangan berhenti apabila keperluan dipenuhi, bukan apabila pereka bentuk menyukai hasilnya.</p>`,
    cam: { target: [ST.ucd, 0, 0], az: 0, el: 4, dist: 54 }, lit: 'token', look: {}, scene: 'ucd',
    fig: "Kitar reka bentuk berpusatkan pengguna",
  },
  {
    kicker: "C1.2 · IB Teknologi Reka Bentuk", title: "Reka bentuk inklusif", sub: "boleh digunakan oleh seramai mungkin orang",
    body: `
      <p class="lede"><b>Reka bentuk inklusif</b> menjadikan produk dan persekitaran arus perdana boleh digunakan oleh seberapa ramai orang yang munasabah, apa pun umur, kebolehan atau keadaan mereka, tanpa memerlukan penyesuaian khas.</p>
      <p>Ia berbeza daripada mereka bentuk <i>untuk</i> ketidakupayaan (produk pakar untuk satu kumpulan, selalunya kelihatan seperti perubatan) dan daripada menambah <b>teknologi bantuan</b> kemudian. Ketidakupayaan boleh kekal (satu lengan), sementara (lengan patah) atau mengikut keadaan (ibu bapa yang mendukung bayi), jadi mereka bentuk untuk hujung ekstrem membantu semua orang. <b>Tujuh prinsip reka bentuk sejagat</b> (Mace dan rakan sekerja, 1997):</p>
      ${tbl(['principle', 'meaning'], M.UD.map(([a, b]) => [a, b]))}
      <p><b>Kebolehcapaian</b> ialah bahagian yang boleh diukur: sama ada orang dengan kelemahan tertentu boleh menggunakan produk itu langsung, selalunya ditetapkan oleh undang-undang dan piawaian.</p>
      <p><b>Contoh.</b> Tanjakan pada cerun maksimum biasa 1 : ${R.slope} ke pelantar ${R.rise} mm tinggi memerlukan larian ${R.rise} × ${R.slope} = ${R.run} mm, cerun tan<sup>−1</sup>(1/${R.slope}) = ${f(R.angle, 2)}°, dan permukaan ${r0(R.length)} mm panjang. ${R.steps} anak tangga di sebelahnya lebih pendek tetapi tidak memuatkan pengguna kerusi roda, dan tanjakan itu juga berguna untuk kereta sorong bayi, troli dan kaki yang letih.</p>`,
    cam: { target: [ST.ramp, 1.2, 0], az: 22, el: 20, dist: 56 }, lit: 'ramp', look: {}, scene: 'ramp',
    fig: "Satu tanjakan dan anak tangga",
  },
  {
    kicker: "C1.3 · IB Teknologi Reka Bentuk HL", title: "Melangkaui kebolehgunaan", sub: "keseronokan dan emosi",
    body: `
      <p class="lede">Produk boleh berfungsi dan mudah digunakan namun tidak disayangi. <b>Hierarki keperluan pengguna</b> Patrick Jordan (2000) meletakkan <b>kefungsian</b> di dasar, <b>kebolehgunaan</b> di atasnya dan <b>keseronokan</b> di puncak: sebaik sahaja produk berfungsi dan boleh digunakan, orang mahu ia menjadi sesuatu yang menyeronokkan.</p>
      <p>Jordan menerangkan <b>empat kenikmatan</b> yang boleh diberikan oleh produk, di sini untuk cerek:</p>
      ${tbl(['pleasure', 'from', "cerek yang memberikannya"], M.PLEASURES.map(([a, b, c]) => [`<b>kenikmatan ${a}</b>`, b, c]))}
      <p><b>Reka bentuk emosi</b> Donald Norman (2004) menerangkan tiga peringkat tindak balas manusia: <b>viseral</b> (reaksi segera terhadap rupa, rasa dan bunyi), <b>tingkah laku</b> (pengalaman penggunaan) dan <b>reflektif</b> (makna, imej diri, kenangan). Produk yang sama boleh menggembirakan pada satu peringkat dan menjengkelkan pada peringkat lain.</p>
      <p>Keseronokan bersifat subjektif dan bergantung pada budaya, umur dan personaliti, jadi ia diselidik bersama pengguna: skala penilaian tindak balas emosi, temu bual tentang kesayangan, dan pemerhatian terhadap apa yang orang simpan, baiki dan tunjuk-tunjukkan. Produk yang disayangi orang disimpan lebih lama, yang mengaitkan keseronokan dengan kelestarian.</p>`,
    cam: { target: [ST.pleasure, 3.0, 0], az: 0, el: 20, dist: 38 }, lit: 'pleasure', look: {}, scene: 'pleasure',
    fig: "Hierarki Jordan dan empat keseronokan",
  },
];

const pf = s => M.pct(M.seatP(M.U(s, 'seat')), P);
export const PLATES = {
  row: { text: "Tujuh lelaki daripada populasi hipotetik, pada persentil ke-1, ke-5, ke-25, ke-50, ke-75, ke-95 dan ke-99 bagi ketinggian badan. Dua yang pudar berada di luar julat ke-5–ke-95.", facts: () => M.ROW.map(p => [`${p}th`, `${r0(M.pct(p, S))} mm`]) },
  range: { text: "Persentil ke-5 hingga ke-95: 90% pertengahan populasi, jalur yang dimuatkan oleh kebanyakan produk.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`]] },
  stature: { text: "Ketinggian badan: jarak menegak dari lantai ke puncak kepala, berdiri tegak, tanpa kasut.", facts: s => { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return [['percentile', `${p}th`], ['stature', `${r0(M.pct(p, S))} mm`]]; } },
  body: { text: "Lelaki persentil ke-50 daripada populasi yang sama, perkadarannya seperti dalam teks antropometri.", facts: () => [['stature', `${r0(B.stature)} mm`]] },
  static: { text: "Data statik: diukur pada badan yang diam dalam postur piawai.", facts: () => [["ketinggian mata", `${r0(B.eye)} mm`], ["ketinggian bahu", `${r0(B.shoulder)} mm`], ["ketinggian siku", `${r0(B.elbow)} mm`]] },
  reach: { text: "Data dinamik: sampul capaian lengan lurus yang berayun ke hadapan dan ke atas dari bahu.", facts: s => [["ketinggian genggaman sekarang", `${r0(M.gripAt(M.armAngle(M.U(s, 'measure'))))} mm`], ["jangkauan genggaman menegak", `${r0(B.reachUp)} mm`]] },
  normal: { text: "Ketinggian badan populasi sebagai lengkung normal: tinggi lengkung ialah bahagian lelaki dalam setiap jalur 10 mm.", facts: () => [['mean', `${S.mu} mm`], ["sisihan piawai", `${S.sd} mm`]] },
  band: { text: "Persentil ke-5 hingga ke-95, dilorek: 90% luas di bawah lengkung.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`], ['z', `±${f(M.Z95, 3)}`]] },
  marker: { text: "Persentil menyapu populasi: ketinggian badan yang p% lelaki lebih pendek daripadanya.", facts: s => { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, S); return [['percentile', `${f(p, 0)}th`], ['stature', `${r0(x)} mm`], ['z', f((x - S.mu) / S.sd, 2)]]; } },
  man: { text: "Lelaki setinggi penanda, di antara garis persentil ke-5 dan ke-95 pada kebanyakan masa.", facts: s => [['stature', `${r0(M.pct(M.sweep(M.U(s, 'curve'), 1.5, 98.5), S))} mm`]] },
  chair: { text: "Tapak dan lajur gas luar, tetap.", facts: () => [] },
  seatpan: { text: "Pelapik tempat duduk dan penyandar, dinaikkan dan diturunkan pada lajur gas untuk sesuai dengan pengguna.", facts: s => [["ketinggian tempat duduk", `${r0(pf(s) + M.SHOE)} mm (dengan kasut)`], ['range', `${r0(M.SEAT_LO)}–${r0(M.SEAT_HI)} mm`]] },
  user: { text: "Pengguna daripada persentil ke-5 hingga ke-95 bagi ketinggian popliteal duduk secara bergilir.", facts: s => [['percentile', `${f(M.seatP(M.U(s, 'seat')), 0)}th`], ["ketinggian popliteal", `${r0(pf(s))} mm`]] },
  limits: { text: "Ketinggian popliteal persentil ke-5 dan ke-95: hujung pelarasan, sebelum elaun kasut.", facts: () => [['5th', `${r0(M.POP5)} mm`], ['95th', `${r0(M.POP95)} mm`], ['travel', `${r0(M.SEAT_RANGE)} mm`]] },
  workstation: { text: "Satu meja dan kerusi pada ketinggian lazim.", facts: () => [['seat', `${M.DESK.seat} mm`], ['desk', `${M.DESK.desk} mm`]] },
  sitter: { text: "Lelaki persentil ke-50, duduk. Kepalanya tunduk apabila skrin terlalu rendah untuk matanya sahaja.", facts: () => [["ketinggian mata, duduk", `${r0(M.DESK.eye)} mm`]] },
  screen: { text: "Skrin: komputer riba di atas meja, kemudian monitor yang dinaikkan pada lengan.", facts: () => M.SCREENS.map(s => [s.name, `${s.c} mm ke atas, ${s.d} mm jauhnya`]) },
  sight: { text: "Garis pandangan, dan ufuk tempat ia diukur.", facts: () => [['laptop', `${f(M.GAZE.laptop, 1)}° di bawah`], ['monitor', `${f(M.GAZE.monitor, 1)}° di bawah`], ["momen leher, komputer riba", `${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m`]] },
  hob: { text: "Satu hob dengan empat pembakar dalam bentuk segi empat sama.", facts: () => [] },
  knobs: { text: "Empat tombol: mula-mula dalam satu baris, kemudian disusun dalam segi empat sama yang sepadan dengan penunu (pemetaan semula jadi).", facts: s => [['layout', M.U(s, 'mapping') < 0.46 || M.U(s, 'mapping') > 0.96 ? "baris: memerlukan label" : "dipetakan: jelas dengan sendirinya"]] },
  link: { text: "Pembakar yang dikawal oleh tombol yang diputar.", facts: () => [] },
  answers: { text: `Jawapan kepada satu item Likert, tiba satu demi satu (tinjauan hipotetik ${M.N} pengguna).`, facts: s => { const c = M.countsAt(M.arrived(M.U(s, 'survey'))); return c.map((n, i) => [`${i + 1}: ${M.LIKERT[i]}`, `${n}`]); } },
  mean: { text: "Min jawapan setakat ini. Bagi data ordinal, median lebih selamat.", facts: () => [['mean', f(M.MEAN, 3)], ['median', `${M.MEDIAN}`], ['mode', `${M.MODE}`]] },
  map: { text: "Peta empati: berkata, berfikir, melakukan dan merasa, di sekeliling pengguna.", facts: () => [] },
  persona: { text: `${M.PERSONA.name}, persona: rekaan, tetapi dibina daripada penyelidikan.`, facts: () => [['age', `${M.PERSONA.age}`], ['about', M.PERSONA.about], ['goal', M.PERSONA.goal]] },
  notes: { text: "Nota daripada temu bual dan pemerhatian, masing-masing dikelaskan ke dalam sukuan.", facts: () => M.QUADS.map(q => [q, `${M.NOTES.filter(n => n[0] === q).length} notes`]) },
  loop: { text: "Empat aktiviti reka bentuk berpusatkan pengguna (ISO 9241-210), sebagai gelung.", facts: () => M.UCD.map(([a], i) => [`${i + 1}`, a]) },
  token: { text: "Di mana pasukan reka bentuk berada dalam gelung.", facts: s => { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return [['iteration', `${k + 1} of ${M.LAPS}`], ['activity', M.UCD[Math.min(3, Math.floor(u * 4))][0]]]; } },
  product: { text: "Cerek yang sedang direka. Pemegangnya menebal selepas setiap penilaian (dilukis berlebihan).", facts: () => [] },
  ground: { text: "Tanah dan pelantar di atasnya.", facts: () => [['rise', `${R.rise} mm`]] },
  ramp: { text: `Tanjakan pada 1 : ${R.slope}, cerun maksimum biasa bagi pengguna kerusi roda.`, facts: () => [['run', `${R.run} mm`], ['angle', `${f(R.angle, 2)}°`], ['length', `${r0(R.length)} mm`]] },
  steps: { text: "Anak tangga ke pelantar yang sama: lebih pendek, tetapi tidak memuatkan pengguna kerusi roda.", facts: () => [['risers', `${R.steps} × ${R.step} mm`]] },
  wheelchair: { text: "Pengguna kerusi roda, naik tanjakan dan kembali.", facts: () => [] },
  need0: { text: "Kefungsian: produk melakukan apa yang ia dibuat untuknya.", facts: () => [] },
  need1: { text: "Kebolehgunaan: berkesan, cekap dan memuaskan untuk digunakan.", facts: () => [] },
  pleasure: { text: "Keseronokan: puncak hierarki Jordan, dicapai hanya apabila dua yang di bawahnya dipenuhi.", facts: () => [] },
  four: { text: "Empat keseronokan Jordan, secara bergilir.", facts: s => { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return [[`${p[0]}-pleasure`, p[1]], ['example', p[2]]]; } },
};
