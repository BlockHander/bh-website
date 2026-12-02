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
    kicker: "Bab 6", title: "Latihan", sub: "komponen kebugaran, dan bagaimana latihan memperbaikinya",
    body: `
      <p class="lede">Kebugaran bukan satu hal. Pelari maraton, pesenam, dan penjaga gawang semuanya bugar, dengan cara yang berbeda. Latihan dimulai dengan menyebutkan komponen mana yang penting bagi cabang olahraga dan orangnya.</p>
      ${tbl(['component', "apa itu", "sebuah tes yang umum"], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p>Komponen <b>terkait kesehatan</b> (lima yang pertama, biru pada gambar) memengaruhi seberapa baik tubuh bekerja dan risiko penyakit. Komponen <b>terkait keterampilan</b> (ditandai “skill”) memengaruhi seberapa baik seseorang melakukan gerakan dalam olahraga; komponen ini lebih bergantung pada sistem saraf dan sebagian diwariskan.</p>
      <p><b>Profil kebugaran</b> menilai seorang pemain pada tiap komponen; membandingkannya dengan tuntutan cabang olahraga menunjukkan apa yang perlu dilatih. Gambar ini memperlihatkan gelandang sepak bola hipotetis: daya tahan kardiorespirasi yang tinggi (${comp('cardio').score}/10) untuk berlari 10 km atau lebih dalam satu pertandingan, dan kelentukan yang lebih rendah (${comp('flex').score}/10).</p>
      <p>Halaman-halaman berikutnya membahas bagaimana latihan sebaiknya direncanakan: <b>prinsip</b> yang membuatnya berhasil, variabel <b>FITT</b>, <b>metode</b>, dan <b>periodisasi</b> satu musim.</p>
`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: "Profil kebugaran",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Prinsip-prinsip latihan", sub: "beban lebih, progresi, kekhususan, pemulihan, variasi, reversibilitas",
    body: `
      <p class="lede">Tubuh beradaptasi dengan tuntutan yang diberikan padanya, tetapi hanya pada tuntutan yang diberikan padanya, dan hanya jika ia punya waktu untuk pulih.</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>Gambar ini menunjukkan respons ilustrasi. Setiap sesi (biru) langsung menyebabkan <b>kelelahan</b>, sehingga performa turun. Selama <b>pemulihan</b> tubuh memperbaiki dan membangun berlebih: performa bangkit di atas titik awalnya (<b>superkompensasi</b>). Sesi berikutnya, sedikit lebih berat (<b>beban lebih progresif</b>), jatuh pada tingkat yang lebih tinggi itu, dan kebugaran naik sesi demi sesi.</p>
      <ul>
        <li>Beban lebih terlalu sedikit, dan tidak ada yang perlu diadaptasi. Terlalu banyak, atau pemulihan terlalu sedikit, dan kelelahan menumpuk: jalan menuju overtraining.</li>
        <li><b>Kekhususan</b>: sesi pelari cepat melatih sistem ATP–CP dan serat cepat; sesi pelari jarak jauh melatih sistem aerobik. VO₂maks perenang paling meningkat bila diuji saat berenang.</li>
        <li><b>Reversibilitas</b>: ketika latihan berhenti pada hari ke-${M.STOP}, hasilnya memudar. Adaptasi aerobik hilang dalam hitungan minggu; kekuatan memudar lebih lambat.</li>
        <li><b>Variasi</b> menjaga latihan tetap menarik dan menyebarkan tekanan ke berbagai jaringan, mengurangi cedera pemakaian berlebih.</li>
      </ul>
`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: "Beban lebih, pemulihan, dan reversibilitas",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "FITT", sub: "frekuensi, intensitas, waktu, dan jenis",
    body: `
      <p class="lede">Beban lebih diterapkan melalui empat variabel, yang diingat sebagai FITT.</p>
      <ul>
        <li><b>Frequency</b> (frekuensi): seberapa sering, dalam sesi per minggu.</li>
        <li><b>Intensity</b> (intensitas): seberapa berat, sebagai % denyut jantung maksimum atau cadangan denyut jantung, % dari 1RM, kecepatan, atau penilaian tingkat kerja yang dirasakan.</li>
        <li><b>Time</b> (waktu): berapa lama tiap sesi (atau total volume).</li>
        <li><b>Type</b> (jenis): jenis aktivitas, dipilih menurut kekhususan.</li>
      </ul>
      <p>Gambar ini menunjukkan rencana seorang pemula hipotetis dan rencana orang yang sama delapan minggu kemudian:</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `${M.sessions(M.PLAN_A)} seminggu`, `${M.sessions(M.PLAN_B)} seminggu`], ['intensity', `${M.PLAN_A.hr[0]}–${M.PLAN_A.hr[1]}% HRmaks`, `${M.PLAN_B.hr[0]}–${M.PLAN_B.hr[1]}% HRmaks`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ["menit per minggu", M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>Keempat variabel naik, tetapi bertahap: volume mingguan naik dari ${M.weekMin(M.PLAN_A)} menjadi ${M.weekMin(M.PLAN_B)} menit dalam delapan minggu. Menaikkan satu variabel pada satu waktu, dan menjaga kenaikan mingguan tetap sedang, menerapkan beban lebih sambil menyisakan waktu untuk pulih.</p>
      <p>Sesi juga disebar sepanjang minggu, sehingga hari yang berat diikuti hari yang lebih ringan.</p>
`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: "Rencana mingguan, dengan progresi",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Zona denyut jantung", sub: "menetapkan intensitas dengan metode Karvonen",
    body: `
      <p class="lede">Denyut jantung naik seiring pengambilan oksigen, sehingga ia cara yang mudah untuk menetapkan dan memantau intensitas aerobik.</p>
      <p>Denyut jantung maksimum biasanya diperkirakan sebagai 220 − usia (individu berbeda dari ini sebesar 10 dpm atau lebih). <b>Metode Karvonen</b> juga memakai denyut jantung istirahat, dan bekerja dengan <b>cadangan denyut jantung</b> (HRR), rentang antara istirahat dan maksimum:</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>Untuk seseorang hipotetis berusia ${M.AGE} tahun dengan denyut jantung istirahat ${M.HR_REST} dpm, berlatih pada ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% HRR:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p><b>Metode %HRmaks</b> yang lebih sederhana akan memberi ${Math.round(M.pctMax(M.TARGET[0]))}–${Math.round(M.pctMax(M.TARGET[1]))} dpm untuk persentase yang sama: lebih rendah, karena mengabaikan denyut istirahat. Orang yang lebih bugar dengan denyut istirahat lebih rendah mendapat zona yang berbeda dari Karvonen, yang merupakan keunggulannya.</p>
      ${tbl(["zona (% HRR)", "bpm di sini", "efek latihan"], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>Skema lima zona itu adalah salah satu konvensi yang umum; pelatih menamai zona dengan beberapa cara. Denyut jantung dipengaruhi panas, dehidrasi, kafein, stres, dan beberapa obat, sehingga sering diperiksa terhadap penilaian tingkat kerja yang dirasakan (RPE).</p>
`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: "Zona denyut jantung",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Metode latihan: kontinu, interval, fartlek", sub: "bagaimana intensitas diatur sepanjang sesi",
    body: `
      <p class="lede">Total kerja yang sama dapat diatur dengan cara yang sangat berbeda, dan pengaturannya menentukan apa yang membaik.</p>
      ${tbl(['method', "apa itu"], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li>Latihan <b>kontinu</b> (lari stabil 30 menit, bersepeda jauh) terutama mengembangkan sistem aerobik dan daya tahan otot. Latihan ini sederhana dan cocok untuk pemula, tetapi bisa membosankan dan tidak khusus untuk olahraga yang berhenti-dan-mulai.</li>
        <li>Latihan <b>interval</b> bergantian antara kerja dan istirahat terencana. Karena istirahat memberi waktu pemulihan, lebih banyak total waktu dihabiskan pada intensitas tinggi daripada yang dapat dipertahankan secara kontinu. Rasio kerja:istirahat dan lama tiap rangkaian menyasar sistem energinya: rangkaian pendek dan maksimal dengan istirahat panjang (sekitar 1:5 atau lebih) untuk sistem ATP–CP; rangkaian 30 s sampai 2 menit dengan istirahat sekitar 1:2 untuk glikolisis anaerobik; rangkaian lebih panjang dengan istirahat pendek (1:1 atau kurang) untuk sistem aerobik.</li>
        <li><b>Fartlek</b> (bahasa Swedia untuk “permainan kecepatan”) memadukan kecepatan secara bebas, sering pada medan yang bervariasi. Latihan ini melatih sistem aerobik dan anaerobik bersama-sama dan cocok untuk pemain permainan bola, tetapi intensitasnya sulit dikendalikan dan dicatat.</li>
      </ul>
      <p>Pada gambar, titik biru menjalani sesi ${M.MRUN} menit untuk tiap metode; yang menyala dijelaskan di atasnya.</p>
`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: "Tiga cara menyusun sebuah sesi",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Latihan sirkuit, tahanan, dan pliometrik", sub: "pos, set dan repetisi, dan siklus regang-pendek",
    body: `
      <p class="lede">Beberapa metode ditentukan oleh cara latihan diatur, bukan oleh intensitas terhadap waktu.</p>
      <p><b>Latihan sirkuit</b> adalah rangkaian pos, masing-masing latihan yang berbeda, dikerjakan satu demi satu dengan sedikit istirahat. Sirkuit hipotetis pada gambar memiliki ${M.STATIONS.length} pos, ${M.WORK_S} s kerja dan ${M.REST_S} s untuk berpindah, diulang ${M.LAPS} putaran: ${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN} menit. Bergantian antarbagian tubuh memungkinkan satu kelompok otot pulih sementara yang lain bekerja; latihan ini mengembangkan daya tahan otot dan kebugaran aerobik dan cocok untuk kelompok.</p>
      <p><b>Latihan tahanan</b> memakai beban, karet, atau berat badan. Beban ditetapkan sebagai persentase dari <b>satu repetisi maksimum (1RM)</b>, dan tujuannya menentukan repetisi dan istirahat:</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>Untuk 1RM squat hipotetis ${M.ONE_RM} kg, latihan kekuatan pada ${M.LOAD_PCT}% memakai ${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg.</p>
      <p><b>Latihan pliometrik</b> (lompatan melangkah, melompat, depth jump) memakai <b>siklus regang-pendek</b>: otot yang diregangkan cepat di bawah beban (fase eksentrik) lalu segera dipendekkan (konsentrik) berkontraksi lebih kuat, berkat energi elastis yang tersimpan di tendon dan refleks regang. Menjaga kontak dengan tanah tetap singkat adalah intinya. Latihan ini mengembangkan daya untuk melompat dan sprint, tetapi benturannya yang tinggi membuatnya membutuhkan dasar kekuatan dan progresi yang hati-hati.</p>
`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: "Sirkuit",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Periodisasi", sub: "makrosiklus, mesosiklus, dan mikrosiklus",
    body: `
      <p class="lede">Atlet tidak bisa berlatih keras sepanjang tahun dan memuncak pada setiap lomba. <b>Periodisasi</b> membagi tahun latihan menjadi fase-fase, masing-masing dengan tujuannya sendiri, sehingga kebugaran memuncak saat dibutuhkan.</p>
      <ul>
        <li><b>Makrosiklus</b> adalah seluruh rencana, sering satu musim atau satu tahun (empat tahun untuk satu siklus Olimpiade).</li>
        <li><b>Mesosiklus</b> adalah blok beberapa minggu dengan satu fokus, seperti dasar aerobik atau kecepatan.</li>
        <li><b>Mikrosiklus</b> biasanya satu minggu sesi.</li>
      </ul>
      ${tbl(['phase', "minggu (gambar)", 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>Gambar ini menunjukkan pola ilustrasi klasik: <b>volume</b> (biru) tinggi di awal lalu turun; <b>intensitas</b> (merah) rendah di awal lalu naik. Sebelum kompetisi utama (minggu ${M.PEAK_WEEK}) atlet melakukan <b>tapering</b>: volume turun tajam selama satu sampai tiga minggu sementara intensitas dipertahankan, sehingga kelelahan hilang dan hasil latihan tampak.</p>
      <p>Olahraga beregu dengan musim panjang tidak dapat memuncak sekali; mereka merencanakan siklus yang lebih pendek dan latihan pemeliharaan sepanjang fase kompetisi. Periodisasi juga memasukkan minggu pemulihan, yang menjaga dari overtraining.</p>
`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: "Satu musim, terperiodisasi",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Pemanasan dan pendinginan", sub: "bersiap untuk sesi dan pulih darinya",
    body: `
      <p class="lede">Sesi dimulai dengan menaikkan tubuh secara bertahap menuju kerja yang akan datang, dan diakhiri dengan menurunkannya kembali secara bertahap.</p>
      <p><b>Pemanasan</b> biasanya bergerak dari penaik denyut nadi (jogging ringan), melalui mobilitas dan peregangan dinamis, ke latihan khusus cabang olahraga dengan intensitas meningkat. Efeknya:</p>
      <ul>
        <li>suhu otot naik: aktivitas enzim dan hantaran saraf lebih cepat, otot dan tendon lebih elastis, dan hemoglobin melepaskan oksigen lebih mudah;</li>
        <li>denyut jantung dan aliran darah ke otot yang bekerja naik, sehingga sistem aerobik sudah berjalan dan defisit oksigen lebih kecil;</li>
        <li>latihan keterampilan dan kesiapan psikologis (gairah, fokus).</li>
      </ul>
      <p>Pemanasan memperbaiki performa pada sebagian besar studi; bukti bahwa pemanasan mencegah cedera sedang, paling kuat untuk program terstruktur (seperti pemanasan neuromuskular pada olahraga beregu). Peregangan statis yang lama tepat sebelum cabang eksplosif dapat sedikit menurunkan daya, sehingga peregangan dinamis biasanya lebih disukai.</p>
      <p><b>Pendinginan</b> (aktivitas ringan, lalu peregangan) menurunkan denyut jantung secara bertahap dan menjaga pompa otot tetap mengembalikan darah ke jantung, mencegah darah menggenang di kaki dan pusing. Pemulihan aktif membersihkan laktat darah lebih cepat daripada istirahat. Pendinginan belum terbukti mencegah nyeri otot yang muncul belakangan.</p>
`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: "Sebuah sesi, dari awal hingga akhir",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "Aktif bergerak: seberapa banyak", sub: "pedoman WHO",
    body: `
      <p class="lede">Aktivitas fisik adalah gerakan apa pun yang memakai energi, dari berjalan ke sekolah sampai pertandingan. Organisasi Kesehatan Dunia (WHO, 2020) menganjurkan, untuk orang dewasa:</p>
      <ul>
        <li><b>${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} menit</b> aktivitas aerobik sedang seminggu, atau <b>${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} menit</b> aktivitas berat, atau campuran keduanya;</li>
        <li>aktivitas penguat otot pada sedikitnya <b>${M.WHO.adults.strength} hari</b> seminggu;</li>
        <li>mengurangi waktu duduk: aktivitas apa pun lebih baik daripada tidak ada, dan lebih banyak memberi manfaat tambahan.</li>
      </ul>
      <p>Untuk anak-anak dan remaja (5–17) rata-ratanya adalah <b>${M.WHO.youth.daily} menit sehari</b> aktivitas sedang sampai berat, dengan aktivitas berat serta penguat otot dan tulang pada sedikitnya ${M.WHO.youth.vigorousDays} hari seminggu.</p>
      <p>Gambar ini menjumlahkan seminggu hipotetis: ${M.ACTIVE.filter(m => m).length} hari ${M.ACTIVE.find(m => m)} menit berjalan cepat atau bersepeda adalah ${M.ACTIVE_TOT} menit, batas bawah rentang orang dewasa. Satu menit aktivitas berat kira-kira dihitung sebagai dua menit aktivitas sedang, sehingga ${M.WHO.adults.vigorous[0]} menit aktivitas berat memiliki fungsi yang sama.</p>
      <p>Aktivitas <b>sedang</b> menaikkan napas dan denyut jantung secara nyata (kamu bisa bicara tetapi tidak bisa bernyanyi; sekitar 3 sampai 6 kali pemakaian energi saat istirahat). Aktivitas <b>berat</b> membuat berbicara dalam kalimat menjadi sulit (sekitar 6 kali atau lebih dari saat istirahat).</p>
      <p>Sebagian besar remaja dan lebih dari seperempat orang dewasa di seluruh dunia tidak memenuhi pedoman ini, itulah sebabnya kurang aktivitas fisik dianggap sebagai masalah besar kesehatan masyarakat.</p>
`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: "Satu minggu menuju pedoman",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "Manfaat aktif bergerak", sub: "kesehatan kardiovaskular, metabolik, dan mental",
    body: `
      <p class="lede">Aktivitas teratur mengubah hampir setiap sistem dalam tubuh, dan menurunkan risiko penyakit kronis utama.</p>
      <p><b>Kardiovaskular.</b> Latihan daya tahan memperbesar bilik kiri dan menambah volume darah, sehingga setiap denyut memompa lebih banyak darah. Saat istirahat tubuh membutuhkan curah jantung yang hampir sama, sehingga jantung berdenyut lebih jarang (<b>bradikardia saat istirahat</b>). Dengan nilai hipotetis:</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>Aktivitas juga menurunkan tekanan darah saat istirahat, menaikkan kolesterol HDL, dan memperbaiki fungsi dinding pembuluh, mengurangi risiko penyakit jantung koroner dan stroke.</p>
      <p><b>Metabolik.</b> Otot yang bekerja mengambil glukosa, dan latihan menambah sensitivitas insulin, menurunkan risiko diabetes tipe 2. Aktivitas membantu mengendalikan lemak tubuh (keseimbangan energi) dan menguatkan tulang, mengurangi risiko osteoporosis; ia juga menurunkan risiko beberapa kanker (kolon, payudara).</p>
      <p><b>Mental.</b> Aktivitas teratur mengurangi gejala depresi dan kecemasan, memperbaiki suasana hati, tidur, dan harga diri, serta menunjang fungsi kognitif, termasuk pada usia lanjut. Olahraga beregu menambah kontak sosial.</p>
      <p>Manfaat ini mengikuti pola dosis-respons: keuntungan terbesar datang dari berpindah dari tidak aktif menjadi sedikit aktif.</p>
`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: "Denyut lebih sedikit, lebih besar",
  },
  {
    kicker: "A.3.2 · IB SEHS HL", title: "Meresepkan olahraga untuk kelompok tertentu", sub: "anak-anak, lansia, dan orang dengan kondisi kronis",
    body: `
      <p class="lede">Resep olahraga menerapkan FITT pada satu orang. Prinsipnya tetap sama; titik awal, risiko, dan tujuannya berbeda.</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li><b>Penyaringan</b> didahulukan: kuesioner seperti PAR-Q+ mengidentifikasi orang yang memerlukan saran medis sebelum mulai.</li>
        <li><b>Anak-anak dan remaja</b>: bermain dan olahraga yang bervariasi; latihan tahanan aman dengan pengawasan dan teknik yang baik. Mereka mengatur panas lebih buruk daripada orang dewasa, sehingga membutuhkan istirahat dan cairan saat panas.</li>
        <li><b>Lansia</b>: latihan kekuatan dan keseimbangan untuk memperlambat hilangnya otot (sarkopenia) dan tulang serta mencegah jatuh; aktivitas menumpu beban; pemanasan lebih lama.</li>
        <li><b>Kehamilan</b>: sedikitnya ${M.WHO.adults.moderate[0]} menit seminggu aktivitas sedang dianjurkan bagi perempuan tanpa komplikasi; hindari olahraga kontak dan berbaring telentang lama pada kehamilan lanjut.</li>
        <li><b>Kondisi kronis</b> (diabetes tipe 2, hipertensi, penyakit jantung, obesitas): mulai rendah dan maju perlahan; pada diabetes, periksa glukosa darah di sekitar sesi; hindari menahan napas saat mengangkat beban pada hipertensi.</li>
      </ul>
      <p>Ketika denyut jantung tidak dapat diandalkan (obat penyekat beta, kehamilan, usia lanjut), intensitas ditetapkan dengan <b>skala RPE Borg</b> (${M.BORG[0]}–${M.BORG[1]}) atau <b>uji bicara</b>. Resep ditinjau dan ditingkatkan seiring adaptasi orangnya.</p>
`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: "Tiga resep",
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name} (terkait ${c.kind}): ${c.is}.`, facts: () => [['test', c.test], ["skor profil", `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `Latihan ${m.name}: ${m.is}.`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `${Math.round(m.f(t))}% dari maksimum`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}: menit ke-${p.from}–${p.to} sesi (ilustrasi).`, facts: () => [["denyut jantung di akhir", `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `Jantung ${h.name} saat istirahat (nilai hipotetis).`, facts: () => [["denyut jantung", `${h.hr} bpm`], ["volume sekuncup", `${h.sv} mL`], ["curah jantung", `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', "skrining (PAR-Q+)"]] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: "Sesi latihan, masing-masing sedikit lebih berat dari sebelumnya: beban lebih progresif.", facts: () => [['sessions', `${M.SESSIONS.length}, setiap 2 hari`], ["beban terakhir", `${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)} × yang pertama`]] },
  baseline: { text: "Performa sebelum latihan dimulai.", facts: () => [['level', '1.00']] },
  perf: { text: "Performa: kebugaran yang didapat dikurangi kelelahan (model ilustrasi). Turun setelah tiap sesi dan menyuperkompensasi.", facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: "Satu mikrosiklus: seminggu sesi.", facts: () => [['days', '7']] },
  plan: { text: "Sesi-sesi itu, tinggi untuk waktu. Berubah merah saat intensitas naik ke 70–80% HRmaks.", facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min} menit`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min} menit`]] },
  zonesband: { text: "Kelima zona, masing-masing selebar 10% cadangan denyut jantung.", facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `Zona target, ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% cadangan denyut jantung.`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: "Denyut jantung pada lari stabil (ilustrasi): naik selama beberapa menit pertama, lalu bertahan dalam zona.", facts: s => [['minute', f(zt(s), 1)], ["denyut jantung", `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: "Sirkuit pos, masing-masing latihan yang berbeda, bergantian antarbagian tubuh.", facts: () => [["total waktu", `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `Pos ${i + 1}: ${n.toLowerCase()}.`, facts: () => [['work', `${M.WORK_S} s`], ['then', `${M.REST_S} s untuk berpindah`]] }])),
  athlete: { text: "Atlet bekerja di tiap pos, lalu langsung berpindah ke pos berikutnya.", facts: s => [["stasiun saat ini", M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: "Fase-fase satu makrosiklus (musim ilustrasi).", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: "Volume: seberapa banyak latihan. Tinggi saat persiapan, dipotong saat tapering.", facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: "Intensitas: seberapa berat. Naik menuju fase kompetisi.", facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: "Satu minggu: sebuah mikrosiklus.", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: "Denyut jantung selama sesi (ilustrasi).", facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: "Menit aktivitas sedang setiap hari (hipotetis).", facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: "Jumlah kumulatif minggu ini.", facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `WHO (2020): ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} menit aktivitas sedang, atau ${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} menit aktivitas berat, seminggu untuk orang dewasa.`, facts: () => [['plus', `latihan kekuatan ${M.WHO.adults.strength}+ hari seminggu`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};
