// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const kv = p => Math.round(M.karvonen(p));
const zt = s => M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones'));
const pw = s => M.WEEKS * 0.999 * M.U(s, 'period');
const comp = k => M.COMPONENTS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Latihan", sub: "komponen kecergasan, dan bagaimana latihan menambah baiknya",
    body: `
      <p class="lede">Kecergasan bukan satu perkara. Pelari maraton, gimnas dan penjaga gol semuanya cergas, dengan cara yang berbeza. Latihan bermula dengan menamakan komponen yang penting untuk sukan dan orang itu.</p>
      ${tbl(['component', "apa itu", "satu ujian lazim"], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p>Komponen <b>berkaitan kesihatan</b> (lima yang pertama, biru dalam rajah) menjejaskan sebaik mana badan berfungsi dan risiko penyakit. Komponen <b>berkaitan kemahiran</b> (ditandakan “skill”) menjejaskan sebaik mana seseorang melakukan gerakan dalam sukan; ia lebih bergantung pada sistem saraf dan sebahagiannya diwarisi.</p>
      <p><b>Profil kecergasan</b> menskor pemain pada setiap komponen; membandingkannya dengan tuntutan sukan menunjukkan apa yang perlu dilatih. Rajah memberikan seorang pemain tengah bola sepak andaian: daya tahan kardiorespirasi yang tinggi (${comp('cardio').score}/10) untuk berlari 10 km atau lebih dalam sesebuah perlawanan, dan kelenturan yang lebih rendah (${comp('flex').score}/10).</p>
      <p>Halaman seterusnya tentang bagaimana latihan patut dirancang: <b>prinsip</b> yang menjadikannya berkesan, pemboleh ubah <b>FITT</b>, <b>kaedah</b>, dan <b>periodisasi</b> sesuatu musim.</p>`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: "Satu profil kecergasan",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Prinsip latihan", sub: "beban lampau, kemajuan, kekhususan, pemulihan, kepelbagaian, kebolehbalikan",
    body: `
      <p class="lede">Badan menyesuaikan diri dengan tuntutan yang dikenakan ke atasnya, tetapi hanya dengan tuntutan yang dikenakan ke atasnya, dan hanya jika ia mempunyai masa untuk pulih.</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>Rajah menunjukkan gerak balas ilustrasi. Setiap sesi (biru) menyebabkan <b>keletihan</b> serta-merta, jadi prestasi merosot. Semasa <b>pemulihan</b>, badan membaiki dan membina berlebihan: prestasi melantun melebihi tempat ia bermula (<b>superkompensasi</b>). Sesi seterusnya, sedikit lebih berat (<b>beban lampau progresif</b>), jatuh pada paras yang lebih tinggi itu, dan kecergasan meningkat sesi demi sesi.</p>
      <ul>
        <li>Beban lampau yang terlalu sedikit, dan tiada apa-apa untuk disesuaikan. Terlalu banyak, atau pemulihan terlalu sedikit, dan keletihan menimbun: jalan menuju latihan berlebihan.</li>
        <li><b>Kekhususan</b>: sesi pelari pecut melatih sistem ATP–CP dan gentian pantas; sesi pelari jarak jauh melatih sistem aerobik. VO₂maks perenang bertambah baik paling banyak apabila diuji semasa berenang.</li>
        <li><b>Kebolehbalikan</b>: apabila latihan berhenti pada hari ${M.STOP}, perolehan itu pudar. Penyesuaian aerobik hilang dalam beberapa minggu; kekuatan pudar lebih perlahan.</li>
        <li><b>Kepelbagaian</b> memastikan latihan menarik dan menyebarkan tekanan merentasi tisu, mengurangkan kecederaan guna lebih.</li>
      </ul>`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: "Beban lebih, pemulihan dan kebolehbalikan",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "FITT", sub: "kekerapan, keamatan, masa dan jenis",
    body: `
      <p class="lede">Beban lampau dikenakan melalui empat pemboleh ubah, yang diingati sebagai FITT.</p>
      <ul>
        <li><b>Kekerapan</b> (Frequency): berapa kerap, dalam sesi seminggu.</li>
        <li><b>Keamatan</b> (Intensity): betapa berat, sebagai % kadar denyutan jantung maksimum atau rizab kadar denyutan jantung, % 1RM, laju, atau penilaian tahap usaha yang dirasai.</li>
        <li><b>Masa</b> (Time): berapa lama setiap sesi (atau jumlah isi padu).</li>
        <li><b>Jenis</b> (Type): apakah jenis aktiviti, dipilih untuk kekhususan.</li>
      </ul>
      <p>Rajah menunjukkan pelan seorang pemula andaian dan pelan orang yang sama lapan minggu kemudian:</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `${M.sessions(M.PLAN_A)} seminggu`, `${M.sessions(M.PLAN_B)} seminggu`], ['intensity', `${M.PLAN_A.hr[0]}–${M.PLAN_A.hr[1]}% HRmaks`, `${M.PLAN_B.hr[0]}–${M.PLAN_B.hr[1]}% HRmaks`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ["minit seminggu", M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>Keempat-empat pemboleh ubah meningkat, tetapi secara beransur-ansur: isi padu mingguan naik daripada ${M.weekMin(M.PLAN_A)} kepada ${M.weekMin(M.PLAN_B)} minit dalam tempoh lapan minggu. Menaikkan satu pemboleh ubah pada satu masa, dan memastikan peningkatan mingguan sederhana, mengenakan beban lampau sambil meninggalkan masa untuk pulih.</p>
      <p>Sesi juga disebarkan sepanjang minggu, supaya hari yang berat diikuti oleh hari yang lebih ringan.</p>`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: "Satu pelan mingguan, dimajukan",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Zon kadar denyutan jantung", sub: "menetapkan keamatan dengan kaedah Karvonen",
    body: `
      <p class="lede">Kadar denyutan jantung meningkat seiring dengan pengambilan oksigen, jadi ia ialah cara yang mudah untuk menetapkan dan memantau keamatan aerobik.</p>
      <p>Kadar denyutan jantung maksimum lazimnya dianggar sebagai 220 − umur (individu berbeza daripada ini sebanyak 10 bpm atau lebih). <b>Kaedah Karvonen</b> juga menggunakan kadar denyutan jantung rehat, dan bekerja dengan <b>rizab kadar denyutan jantung</b> (HRR), julat antara rehat dan maksimum:</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>Bagi seorang berumur ${M.AGE} tahun andaian dengan kadar denyutan jantung rehat ${M.HR_REST} bpm, berlatih pada ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% daripada HRR:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p><b>Kaedah %HRmaks</b> yang lebih mudah akan memberikan ${Math.round(M.pctMax(M.TARGET[0]))}–${Math.round(M.pctMax(M.TARGET[1]))} bpm bagi peratusan yang sama: lebih rendah, kerana ia mengabaikan kadar rehat. Orang yang lebih cergas dengan kadar rehat yang lebih rendah mendapat zon yang berbeza daripada Karvonen, itulah kelebihannya.</p>
      ${tbl(["zon (% HRR)", "bpm di sini", "kesan latihan"], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>Skim lima zon itu ialah satu konvensyen yang lazim; jurulatih melabelkan zon dalam beberapa cara. Kadar denyutan jantung dipengaruhi oleh haba, dehidrasi, kafein, tekanan dan sesetengah ubat, jadi ia sering disemak berbanding penilaian tahap usaha yang dirasai (RPE).</p>`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: "Zon kadar denyutan jantung",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Kaedah latihan: berterusan, selang, fartlek", sub: "bagaimana keamatan disusun sepanjang sesi",
    body: `
      <p class="lede">Jumlah kerja yang sama boleh disusun dalam cara yang sangat berbeza, dan susunan itu menentukan apa yang bertambah baik.</p>
      ${tbl(['method', "apa itu"], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li>Latihan <b>berterusan</b> (larian stabil 30 minit, tunggangan jauh) terutamanya membangunkan sistem aerobik dan daya tahan otot. Ia mudah dan sesuai untuk pemula, tetapi boleh membosankan dan tidak khusus untuk sukan berhenti-dan-mula.</li>
        <li>Latihan <b>selang</b> berselang antara kerja dan rehat yang dirancang. Kerana rehat membolehkan pemulihan, lebih banyak jumlah masa dihabiskan pada keamatan tinggi berbanding yang dapat dikekalkan secara berterusan. Nisbah kerja:rehat dan panjang setiap pusingan menyasarkan sistem tenaga: pusingan pendek dan maksimum dengan rehat panjang (kira-kira 1:5 atau lebih) untuk sistem ATP–CP; pusingan 30 s hingga 2 min dengan rehat kira-kira 1:2 untuk glikolisis anaerobik; pusingan lebih panjang dengan rehat singkat (1:1 atau kurang) untuk sistem aerobik.</li>
        <li><b>Fartlek</b> (bahasa Sweden untuk “permainan laju”) mencampurkan kadar secara bebas, selalunya di atas permukaan yang pelbagai. Ia melatih sistem aerobik dan anaerobik bersama-sama dan sesuai untuk pemain permainan, tetapi keamatannya sukar dikawal dan direkodkan.</li>
      </ul>
      <p>Dalam rajah, titik biru melalui sesi ${M.MRUN} minit bagi setiap kaedah; yang diterangi diterangkan di atasnya.</p>`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: "Tiga cara menyusun satu sesi",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Latihan litar, rintangan dan pliometrik", sub: "stesen, set dan ulangan, dan regangan-pemendekan",
    body: `
      <p class="lede">Sesetengah kaedah ditakrifkan oleh cara latihan diatur dan bukan oleh keamatan sepanjang masa.</p>
      <p><b>Latihan litar</b> ialah satu siri stesen, setiap satu ialah latihan yang berbeza, dilakukan satu demi satu dengan sedikit rehat. Litar andaian dalam rajah mempunyai ${M.STATIONS.length} stesen, ${M.WORK_S} s kerja dan ${M.REST_S} s untuk berpindah, diulang selama ${M.LAPS} pusingan: ${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN} minit. Menggilirkan bahagian badan membolehkan satu kumpulan otot pulih sementara yang lain bekerja; ia membangunkan daya tahan otot dan kecergasan aerobik serta sesuai untuk kumpulan.</p>
      <p><b>Latihan rintangan</b> menggunakan berat, pita atau berat badan. Beban ditetapkan sebagai peratusan <b>satu ulangan maksimum (1RM)</b>, dan matlamat menentukan ulangan dan rehat:</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>Bagi 1RM mencangkung andaian ${M.ONE_RM} kg, kerja kekuatan pada ${M.LOAD_PCT}% menggunakan ${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg.</p>
      <p><b>Latihan pliometrik</b> (melompat, melonjak, lompat dari ketinggian) menggunakan <b>kitaran regangan-pemendekan</b>: otot yang diregangkan dengan pantas di bawah beban (fasa eksentrik) dan kemudian serta-merta dipendekkan (konsentrik) mengecut dengan lebih kuat, berkat tenaga kenyal yang disimpan dalam tendon dan refleks regangan. Memastikan sentuhan dengan tanah singkat ialah tujuannya. Ia membangunkan kuasa untuk melompat dan memecut, tetapi hentamannya yang tinggi bermakna ia memerlukan asas kekuatan dan peningkatan yang berhati-hati.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: "Satu litar",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Pengkalaan", sub: "makrokitar, mesokitar dan mikrokitar",
    body: `
      <p class="lede">Seorang atlet tidak boleh berlatih keras sepanjang tahun dan memuncak pada setiap perlumbaan. <b>Periodisasi</b> membahagikan tahun latihan kepada fasa, setiap satu dengan tujuan tersendiri, supaya kecergasan memuncak apabila ia penting.</p>
      <ul>
        <li><b>Makrosiklus</b> ialah keseluruhan pelan, selalunya satu musim atau setahun (empat tahun bagi satu kitaran Olimpik).</li>
        <li><b>Mesosiklus</b> ialah blok beberapa minggu dengan satu fokus, seperti asas aerobik atau kelajuan.</li>
        <li><b>Mikrosiklus</b> biasanya satu minggu sesi.</li>
      </ul>
      ${tbl(['phase', "minggu (rajah)", 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>Rajah menunjukkan corak ilustrasi yang klasik: <b>isi padu</b> (biru) tinggi pada awalnya dan menurun; <b>keamatan</b> (merah) rendah pada awalnya dan meningkat. Sebelum pertandingan utama (minggu ${M.PEAK_WEEK}) atlet <b>mengurangkan latihan</b>: isi padu menurun dengan mendadak selama satu hingga tiga minggu sementara keamatan dikekalkan, supaya keletihan pulih dan hasil latihan kelihatan.</p>
      <p>Sukan berpasukan dengan musim yang panjang tidak boleh memuncak sekali sahaja; mereka merancang kitaran yang lebih pendek dan latihan penyelenggaraan sepanjang fasa pertandingan. Periodisasi juga memasukkan minggu pemulihan, yang menjaga daripada latihan berlebihan.</p>`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: "Satu musim, dikalakan",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Memanaskan dan menyejukkan badan", sub: "bersedia untuk sesi dan pulih daripadanya",
    body: `
      <p class="lede">Sesi bermula dengan menaikkan badan secara beransur-ansur ke arah kerja yang akan datang, dan berakhir dengan menurunkannya semula secara beransur-ansur.</p>
      <p><b>Pemanasan badan</b> biasanya bergerak daripada penambah nadi (berjoging perlahan), melalui kebolehgerakan dan regangan dinamik, kepada latihan khusus sukan pada keamatan yang meningkat. Kesannya:</p>
      <ul>
        <li>suhu otot meningkat: aktiviti enzim dan konduksi saraf lebih pantas, otot dan tendon lebih kenyal, dan hemoglobin membebaskan oksigen dengan lebih mudah;</li>
        <li>kadar denyutan jantung dan aliran darah ke otot yang bekerja meningkat, jadi sistem aerobik sudah berjalan dan defisit oksigen lebih kecil;</li>
        <li>latihan kemahiran dan kesediaan psikologi (rangsangan, fokus).</li>
      </ul>
      <p>Pemanasan badan memperbaik prestasi dalam kebanyakan kajian; bukti bahawa ia mencegah kecederaan adalah sederhana, paling kuat untuk program berstruktur (seperti pemanasan neuromuskular dalam sukan berpasukan). Regangan statik yang panjang yang dipegang sejurus sebelum acara yang eksplosif boleh mengurangkan kuasa sedikit, jadi regangan dinamik biasanya diutamakan.</p>
      <p><b>Penyejukan</b> (aktiviti ringan, kemudian regangan) menurunkan kadar denyutan jantung secara beransur-ansur dan mengekalkan pam otot yang mengembalikan darah ke jantung, mencegah darah bertakung di kaki dan pening. Pemulihan aktif membersihkan laktat darah lebih cepat berbanding berehat. Ia tidak terbukti mencegah sakit otot lewat mula.</p>`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: "Satu sesi, dari mula hingga akhir",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "Aktif: berapa banyak", sub: "garis panduan WHO",
    body: `
      <p class="lede">Aktiviti fizikal ialah sebarang gerakan yang menggunakan tenaga, daripada berjalan ke sekolah hingga perlawanan. Pertubuhan Kesihatan Sedunia (2020) mengesyorkan, bagi orang dewasa:</p>
      <ul>
        <li><b>${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} minit</b> aktiviti aerobik sederhana seminggu, atau <b>${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} minit</b> aktiviti cergas, atau campuran;</li>
        <li>aktiviti memperkuat otot pada sekurang-kurangnya <b>${M.WHO.adults.strength} hari</b> seminggu;</li>
        <li>kurangkan masa duduk: sebarang aktiviti lebih baik daripada tiada, dan lebih banyak memberi manfaat tambahan.</li>
      </ul>
      <p>Bagi kanak-kanak dan remaja (5–17) ia ialah purata <b>${M.WHO.youth.daily} minit sehari</b> aktiviti sederhana hingga cergas, dengan aktiviti cergas dan aktiviti yang memperkuat otot dan tulang pada sekurang-kurangnya ${M.WHO.youth.vigorousDays} hari seminggu.</p>
      <p>Rajah menjumlahkan seminggu andaian: ${M.ACTIVE.filter(m => m).length} hari ${M.ACTIVE.find(m => m)} minit berjalan pantas atau berbasikal ialah ${M.ACTIVE_TOT} minit, had bawah julat orang dewasa. Seminit aktiviti cergas dikira kira-kira dua minit aktiviti sederhana, jadi ${M.WHO.adults.vigorous[0]} minit cergas melakukan kerja yang sama.</p>
      <p>Aktiviti <b>sederhana</b> menaikkan pernafasan dan kadar denyutan jantung dengan ketara (anda boleh bercakap tetapi tidak boleh menyanyi; kira-kira 3 hingga 6 kali penggunaan tenaga ketika rehat). Aktiviti <b>cergas</b> menyukarkan bercakap dalam ayat (kira-kira 6 kali atau lebih ketika rehat).</p>
      <p>Kebanyakan remaja dan lebih suku orang dewasa di seluruh dunia tidak memenuhi garis panduan ini, itulah sebabnya ketidakaktifan fizikal dianggap sebagai masalah kesihatan awam yang besar.</p>`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: "Satu minggu ke arah garis panduan",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "Manfaat menjadi aktif", sub: "kesihatan kardiovaskular, metabolik dan mental",
    body: `
      <p class="lede">Aktiviti yang tetap mengubah hampir setiap sistem dalam badan, dan merendahkan risiko penyakit kronik utama.</p>
      <p><b>Kardiovaskular.</b> Latihan ketahanan membesarkan ventrikel kiri dan menambah isi padu darah, jadi setiap denyutan memancutkan lebih banyak darah. Ketika rehat badan memerlukan keluaran kardium yang hampir sama, jadi jantung berdenyut kurang kerap (<b>bradikardia rehat</b>). Dengan nilai andaian:</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>Aktiviti juga merendahkan tekanan darah rehat, menaikkan kolesterol HDL, dan memperbaik fungsi dinding saluran, mengurangkan risiko penyakit jantung koronari dan strok.</p>
      <p><b>Metabolik.</b> Otot yang bekerja mengambil glukosa, dan latihan meningkatkan kepekaan insulin, merendahkan risiko diabetes jenis 2. Aktiviti membantu mengawal lemak badan (imbangan tenaga) dan menguatkan tulang, mengurangkan risiko osteoporosis; ia juga merendahkan risiko sesetengah kanser (kolon, payudara).</p>
      <p><b>Mental.</b> Aktiviti yang tetap mengurangkan gejala kemurungan dan keresahan, memperbaik mood, tidur dan harga diri, dan menyokong fungsi kognitif, termasuk pada usia tua. Sukan berpasukan menambah hubungan sosial.</p>
      <p>Manfaat ini mengikut corak tindak balas-dos: perolehan terbesar datang daripada beralih dari tidak aktif kepada sedikit aktif.</p>`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: "Degupan yang lebih sedikit dan lebih kuat",
  },
  {
    kicker: "A.3.2 · IB SEHS HL", title: "Mempreskripsikan senaman untuk kumpulan tertentu", sub: "kanak-kanak, warga emas dan orang yang mempunyai keadaan kronik",
    body: `
      <p class="lede">Preskripsi senaman menggunakan FITT pada seseorang. Prinsipnya kekal sama; titik permulaan, risiko dan matlamat berbeza.</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li><b>Saringan</b> didahulukan: soal selidik seperti PAR-Q+ mengenal pasti orang yang memerlukan nasihat perubatan sebelum bermula.</li>
        <li><b>Kanak-kanak dan remaja</b>: bermain dan sukan yang pelbagai; latihan rintangan selamat dengan penyeliaan dan teknik yang baik. Mereka kurang baik mengawal haba berbanding orang dewasa, jadi mereka memerlukan rehat dan cecair dalam cuaca panas.</li>
        <li><b>Warga emas</b>: kerja kekuatan dan keseimbangan untuk melambatkan kehilangan otot (sarkopenia) dan tulang serta mencegah jatuh; aktiviti menanggung berat; pemanasan badan yang lebih panjang.</li>
        <li><b>Kehamilan</b>: sekurang-kurangnya ${M.WHO.adults.moderate[0]} minit seminggu aktiviti sederhana disyorkan bagi wanita tanpa komplikasi; elakkan sukan sentuhan dan berbaring telentang lama pada kehamilan lewat.</li>
        <li><b>Keadaan kronik</b> (diabetes jenis 2, hipertensi, penyakit jantung, obesiti): mulakan rendah dan maju perlahan-lahan; bagi diabetes, semak glukosa darah sekitar sesi; elakkan menahan nafas semasa mengangkat jika menghidap hipertensi.</li>
      </ul>
      <p>Apabila kadar denyutan jantung tidak boleh dipercayai (ubat penyekat beta, kehamilan, usia tua), keamatan ditetapkan oleh <b>skala RPE Borg</b> (${M.BORG[0]}–${M.BORG[1]}) atau <b>ujian bercakap</b>. Preskripsi disemak dan dimajukan apabila orang itu menyesuaikan diri.</p>`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: "Tiga preskripsi",
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name} (berkaitan ${c.kind}): ${c.is}.`, facts: () => [['test', c.test], ["skor profil", `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `Latihan ${m.name}: ${m.is}.`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `${Math.round(m.f(t))}% daripada maksimum`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}: ${p.from}–${p.to} minit sesi (ilustrasi).`, facts: () => [["kadar denyutan jantung pada akhir", `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `Jantung ${h.name} ketika rehat (nilai andaian).`, facts: () => [["kadar denyutan jantung", `${h.hr} bpm`], ["isi padu strok", `${h.sv} mL`], ["keluaran jantung", `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', "saringan (PAR-Q+)"]] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: "Sesi latihan, setiap satu sedikit lebih berat daripada yang terdahulu: beban lampau progresif.", facts: () => [['sessions', `${M.SESSIONS.length}, setiap 2 hari`], ["beban terakhir", `${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)} × yang pertama`]] },
  baseline: { text: "Prestasi sebelum latihan bermula.", facts: () => [['level', '1.00']] },
  perf: { text: "Prestasi: kecergasan yang diperoleh tolak keletihan (model ilustrasi). Ia merosot selepas setiap sesi dan mengalami superkompensasi.", facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: "Satu mikrokitar: seminggu sesi.", facts: () => [['days', '7']] },
  plan: { text: "Sesi, ketinggian melawan masa. Ia bertukar merah apabila keamatan meningkat kepada 70–80% HRmaks.", facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min} min`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min} min`]] },
  zonesband: { text: "Lima zon, setiap satu selebar 10% rizab kadar denyutan jantung.", facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `Zon sasaran, ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% rizab kadar denyutan jantung.`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: "Kadar denyutan jantung pada larian stabil (ilustrasi): ia meningkat dalam beberapa minit pertama, kemudian kekal dalam zon.", facts: s => [['minute', f(zt(s), 1)], ["kadar denyutan jantung", `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: "Litar stesen, setiap satu latihan yang berbeza, menggilirkan bahagian badan.", facts: () => [["jumlah masa", `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `Stesen ${i + 1}: ${n.toLowerCase()}.`, facts: () => [['work', `${M.WORK_S} s`], ['then', `${M.REST_S} s untuk berpindah`]] }])),
  athlete: { text: "Atlet bekerja di setiap stesen, kemudian terus berpindah ke stesen seterusnya.", facts: s => [["stesen sekarang", M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: "Fasa satu makrosiklus (musim ilustrasi).", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: "Isi padu: berapa banyak latihan. Tinggi semasa persediaan, dikurangkan semasa pengurangan latihan.", facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: "Keamatan: betapa berat. Ia meningkat ke arah fasa pertandingan.", facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: "Satu minggu: satu mikrokitar.", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: "Kadar denyutan jantung sepanjang sesi (ilustrasi).", facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: "Minit aktiviti sederhana setiap hari (andaian).", facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: "Jumlah terkumpul untuk minggu itu.", facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `WHO (2020): ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} min aktiviti sederhana, atau ${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} min aktiviti cergas, seminggu bagi orang dewasa.`, facts: () => [['plus', `kerja kekuatan ${M.WHO.adults.strength}+ hari seminggu`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};
