// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Hukum kedua", sub: "enjin, peti sejuk dan Carnot",
    body: `
      <p class="lede">Hukum pertama menyatakan bahawa tenaga adalah abadi. Ia tidak menyatakan arah mana proses berlaku. Secangkir kopi panas menyejuk dalam bilik dan tidak pernah memanaskan dirinya semula, walaupun itu juga mengekalkan tenaga. <b>Hukum kedua termodinamik</b> menyatakan arahnya, dan berapa banyak kerja berguna yang boleh diberikan oleh sebarang proses.</p>
      <p>Akibatnya yang paling tajam ialah tentang enjin. Relau sebuah loji kuasa membekalkan ${M.ENG.QH} MW haba. ${M.ENG.W} MW keluar sebagai kerja; baki ${M.ENG_QL} MW mesti dibuang ke sungai atau udara. Tiada reka bentuk, secerdik mana pun, yang boleh mengelak daripada membuang sebahagiannya: hukum kedua menjadikan reservoir sejuk sama perlu seperti reservoir panas.</p>
      <p>Bab ini menyatakan hukum kedua bagi enjin dan peti sejuk, memisahkan proses boleh balik daripada proses sebenar, dan mencari had mutlak prestasi: kecekapan Carnot, yang bergantung hanya pada dua suhu.</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "Sebuah enjin haba",
  },
  {
    kicker: '5.1', title: "Enjin haba dan pernyataan Kelvin–Planck", sub: "tiada kitar yang menukar semua habanya menjadi kerja",
    body: `
      <p class="lede"><b>Reservoir tenaga terma</b> ialah jasad yang begitu besar sehingga mengambil haba daripadanya atau menambah haba kepadanya tidak mengubah suhunya: atmosfera, tasik, relau yang dikekalkan pada suatu suhu. <b>Enjin haba</b> ialah peranti yang berjalan dalam satu kitar antara dua reservoir sedemikian:</p>
      <ol><li>ia menerima haba <i>Q</i><sub>H</sub> daripada sumber bersuhu tinggi pada <i>T</i><sub>H</sub>;</li><li>ia menukar sebahagiannya menjadi kerja <i>W</i><sub>net,out</sub>;</li><li>ia membuang baki, <i>Q</i><sub>L</sub>, ke sinki bersuhu rendah pada <i>T</i><sub>L</sub>;</li><li>dan ia berulang.</li></ol>
      <p>Dalam satu kitar Δ<i>U</i> = 0, jadi <i>W</i><sub>net,out</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>. <b>Kecekapan terma</b> ialah pecahan haba yang menjadi kerja:</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>Contoh.</b> Loji kuasa itu: η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%, dan ia membuang <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW.</p>
      <p>Bolehkah enjin tidak membuang apa-apa? <b>Pernyataan Kelvin–Planck</b> bagi hukum kedua menjawab tidak: <i>mustahil bagi mana-mana peranti yang beroperasi dalam satu kitar untuk menerima haba daripada satu reservoir sahaja dan menghasilkan sejumlah kerja bersih.</i> Setiap enjin haba mesti membuang haba ke sinki yang bersuhu lebih rendah, jadi tiada enjin haba yang mempunyai η = 100%.</p>
      <p>Itu ialah fakta uji kaji: tiada sesiapa pernah membina peranti yang melanggarnya, dan setiap percubaan, iaitu <b>mesin gerak kekal jenis kedua</b>, ternyata mempunyai sinki tersembunyi atau ralat tersembunyi.</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "Enjin yang mungkin dan mustahil",
  },
  {
    kicker: '5.2', title: "Peti sejuk, pam haba dan pernyataan Clausius", sub: "menggerakkan haba ke atas memerlukan kerja",
    body: `
      <p class="lede">Haba mengalir daripada panas ke sejuk dengan sendirinya. Untuk menggerakkannya ke arah sebaliknya, diperlukan peranti dan kerja. <b>Peti sejuk</b> mengeluarkan haba <i>Q</i><sub>L</sub> daripada ruang sejuk menggunakan kerja <i>W</i><sub>net,in</sub>, dan membuang <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>net,in</sub> ke persekitaran yang lebih hangat. <b>Pam haba</b> ialah mesin yang sama dengan matlamat yang lain: menghantar <i>Q</i><sub>H</sub> untuk memanaskan sebuah rumah.</p>
      <p>Prestasi kedua-duanya ialah <b>pekali prestasi</b>, apa yang anda mahu berbanding apa yang anda bayar:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>Tidak seperti kecekapan, COP boleh, dan biasanya, lebih besar daripada 1.</p>
      <p><b>Contoh.</b> Peti sejuk mengeluarkan haba daripada petak makanannya pada ${M.FR.QL} W sambil menggunakan kuasa elektrik ${M.FR.W} W. COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)}, dan ia membuang ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W ke dapur. Jika dijalankan sebagai pam haba, mesin yang sama akan mempunyai COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}.</p>
      <p><b>Pernyataan Clausius</b> bagi hukum kedua: <i>mustahil membina peranti yang beroperasi dalam satu kitar dan tidak menghasilkan kesan lain selain pemindahan haba daripada jasad bersuhu lebih rendah kepada jasad bersuhu lebih tinggi.</i> Peti sejuk memerlukan pemampatnya. Kedua-dua pernyataan itu setara: peranti yang melanggar salah satu boleh digabungkan dengan enjin atau peti sejuk biasa untuk melanggar yang satu lagi.</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "Sebuah peti sejuk",
  },
  {
    kicker: '5.3', title: "Proses boleh balik dan tidak boleh balik", sub: "unggul yang tidak dicapai oleh mana-mana proses sebenar",
    body: `
      <p class="lede"><b>Proses boleh balik</b> boleh dijalankan ke belakang supaya sistem dan persekitarannya kembali dengan tepat ke tempat mereka bermula, tanpa kesan yang tertinggal di mana-mana. Setiap proses sebenar adalah <b>tidak boleh balik</b>.</p>
      <p>Punca ketakbolehbalikan, yang dipanggil <b>ketakbolehbalikan</b>, ada di mana-mana:</p>
      <ul><li><b>geseran</b>, yang menukar kerja menjadi tenaga dalaman;</li><li><b>pemindahan haba merentasi perbezaan suhu terhingga</b>;</li><li><b>pengembangan tanpa sekatan</b> gas ke dalam vakum atau tekanan yang lebih rendah;</li><li><b>percampuran</b> bahan yang berbeza;</li><li>rintangan elektrik, ubah bentuk tak kenyal, tindak balas kimia.</li></ul>
      <p>Blok dalam rajah, ${M.SLIDE.m} kg yang menggelongsor pada ${M.SLIDE.V} m/s, berhenti dalam jarak yang pendek: ${f(M.SLIDE_KE, 0)} J tenaga kinetiknya menjadi tenaga dalaman blok dan lantai, yang menjadi sedikit panas. Tenaga adalah abadi. Tetapi sebaliknya, lantai menyejuk dan tenaganya menolak blok kembali kepada lajunya, tidak pernah berlaku. Untuk memulihkan blok itu, anda perlu membekalkan ${f(M.SLIDE_KE, 0)} J kerja dari luar, dan lantai akan kekal panas: persekitaran tertinggal berubah.</p>
      <p>Proses boleh balik ialah idealisasi, yang dihampiri oleh proses yang sangat perlahan, tanpa geseran dan didorong oleh perbezaan yang terlalu kecil. Ia penting kerana ia yang terbaik yang mungkin: enjin boleh balik menghasilkan kerja yang paling banyak, pemampat boleh balik memerlukan yang paling sedikit. Proses <b>boleh balik secara dalaman</b> tidak mempunyai ketakbolehbalikan di dalam sistem; proses <b>boleh balik sepenuhnya</b> juga tidak mempunyainya dalam persekitarannya.</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "Proses yang hanya berjalan satu arah",
  },
  {
    kicker: '5.4', title: "Kitar Carnot", sub: "enjin yang boleh balik sepenuhnya",
    body: `
      <p class="lede">Enjin terbaik yang mungkin menjalankan satu kitar empat proses boleh balik, yang dicadangkan oleh Sadi Carnot pada tahun 1824. Jalankannya dalam omboh-silinder:</p>
      <ol><li><b>1→2, pengembangan isoterma boleh balik pada <i>T</i><sub>H</sub>.</b> Silinder berdiri di atas reservoir panas; gas mengembang perlahan-lahan, kekal pada <i>T</i><sub>H</sub>, dan menerima <i>Q</i><sub>H</sub>.</li>
      <li><b>2→3, pengembangan adiabatik boleh balik.</b> Di atas penebat, gas terus mengembang dan menyejuk daripada <i>T</i><sub>H</sub> kepada <i>T</i><sub>L</sub>.</li>
      <li><b>3→4, mampatan isoterma boleh balik pada <i>T</i><sub>L</sub>.</b> Di atas reservoir sejuk, gas dimampatkan dan membuang <i>Q</i><sub>L</sub>.</li>
      <li><b>4→1, mampatan adiabatik boleh balik.</b> Di atas penebat sekali lagi, mampatan memanaskannya kembali kepada <i>T</i><sub>H</sub>.</li></ol>
      <p><b>Contoh.</b> 1 kg udara antara <i>T</i><sub>H</sub> = ${C.TH} K dan <i>T</i><sub>L</sub> = ${C.TL} K, mengembang secara isoterma daripada ${f(C.v1, 2)} kepada ${f(C.v2, 2)} m³/kg. Bagi gas unggul pada <i>T</i> malar, <i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>), dan pada adiabat <i>Tv</i><sup><i>k</i>−1</sup> adalah malar, yang menjadikan <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>Itu tepat 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}. Jalankan ke belakang, setiap anak panah berbalik dan ia menjadi <b>peti sejuk Carnot</b>.</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "Kitar Carnot",
  },
  {
    kicker: '5.5', title: "Prinsip Carnot", sub: "had yang ditetapkan oleh dua suhu",
    body: `
      <p class="lede">Dua <b>prinsip Carnot</b> terbit daripada hukum kedua:</p>
      <ol><li>Enjin tidak boleh balik sentiasa kurang cekap daripada enjin boleh balik yang beroperasi antara dua reservoir yang sama.</li><li>Semua enjin boleh balik antara dua reservoir yang sama mempunyai kecekapan yang sama.</li></ol>
      <p>Jadi kecekapan enjin boleh balik bergantung hanya pada suhu reservoir, yang mentakrifkan <b>skala suhu termodinamik (Kelvin)</b>: <i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>. Dengannya, prestasi terbaik yang mungkin ialah</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>dalam kelvin, sentiasa. Menaikkan <i>T</i><sub>H</sub> atau merendahkan <i>T</i><sub>L</sub> menaikkan had itu, itulah sebabnya loji kuasa mengejar suhu stim yang lebih tinggi.</p>
      <p><b>Contoh.</b></p>
      <ul><li>Enjin antara ${M.EX_ENG.TH} K dan ${M.EX_ENG.TL} K: paling banyak 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%.</li>
      <li>Peti sejuk pada ${M.EX_FR.TL} °C dalam dapur ${M.EX_FR.TH} °C: COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}.</li>
      <li>Pam haba yang mengekalkan rumah pada ${M.EX_HP.TH} °C apabila suhu di luar ${M.EX_HP.TL} °C: COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}.</li>
      <li>Seorang pencipta mendakwa sebuah enjin yang mengambil ${M.CLAIM.QH} kJ daripada sumber ${M.CLAIM.TH} K, membuang ke ${M.CLAIM.TL} K dan menghasilkan ${M.CLAIM.W} kJ: η = ${f(100 * M.CLAIM_ETA, 0)}%, melebihi had ${f(100 * M.CLAIM_MAX, 0)}%. Mustahil.</li></ul>
      <p>Mesin sebenar jauh ketinggalan daripada had ini, tetapi had itu memberitahu jurutera berapa banyak ruang yang masih ada.</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "Kecekapan Carnot",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "Reservoir tenaga terma pada suhu tinggi: relau atau reaktor. Ia membekalkan haba tanpa suhunya berubah.", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "Reservoir tenaga terma pada suhu rendah: sungai, tasik, atmosfera. Ia menyerap haba yang dibuang.", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "Enjin berjalan dalam satu kitar, jadi ia tidak menyimpan tenaga: bagi setiap kitar, haba masuk = kerja keluar + haba dibuang.", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "Aliran tenaga, sebagai aliran: daripada setiap 100 unit haba masuk, 38 keluar sebagai kerja dan 62 dibuang.", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "Enjin yang menukar semua haba daripada satu reservoir menjadi kerja tanpa membuang apa-apa. Pernyataan Kelvin–Planck menyatakan bahawa ia tidak boleh wujud.", facts: () => [["η yang didakwa", '100%'], ['status', "melanggar hukum kedua"]] },
  kitchen: { text: "Persekitaran yang hangat. Gegelung peti sejuk di belakang membuang haba ke dalamnya.", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "Petak makanan yang sejuk, tempat haba dikeluarkan.", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "Peti sejuk: satu kitar yang dipacu oleh kerja pemampat, menggerakkan haba daripada sejuk ke panas.", facts: () => [['COP_R', f(M.COP_R, 1)], ["COP sebagai pam haba", f(M.COP_HP, 1)]] },
  rflows: { text: "Haba yang dikeluarkan tambah kerja masuk sama dengan haba yang dibuang: Q_H = Q_L + W.", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "Peranti yang menggerakkan haba daripada sejuk ke panas tanpa kerja masuk. Pernyataan Clausius menyatakan bahawa ia tidak boleh wujud.", facts: () => [["W masuk", '0'], ['status', "melanggar hukum kedua"]] },
  floor: { text: "Geseran antara blok dan lantai menukar tenaga kinetik blok menjadi tenaga dalaman, memanaskan kedua-duanya sedikit.", facts: s => [["tenaga yang telah dilesapkan setakat ini", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `Blok ${M.SLIDE.m} kg dilancarkan pada ${M.SLIDE.V} m/s.`, facts: () => [["KE pada permulaan", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "Proses songsang: lantai panas menyejuk dan menolak blok kembali. Ia akan mengekalkan tenaga, tetapi tidak pernah berlaku: geseran ialah satu ketakbolehbalikan.", facts: () => [['observed', 'never']] },
  kebars: { text: "Tenaga kinetik jatuh kepada sifar; tenaga dalaman naik dengan jumlah yang sama.", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J, abadi`]] },
  gas: { text: "Satu kilogram udara, bendalir kerja. Suhunya kekal tetap pada isoterma dan berubah pada adiabat.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "Omboh tanpa geseran, digerakkan cukup perlahan supaya gas melalui keadaan keseimbangan.", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "Silinder berdiri di atas reservoir panas untuk pengembangan isoterma, di atas penebat untuk adiabat, di atas reservoir sejuk untuk mampatan isoterma.", facts: s => [['now', ["reservoir panas", 'insulation', "reservoir sejuk", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "Dua isoterma (merah pada T_H, biru pada T_L) dan dua adiabat. Haba merentas hanya pada isoterma, pada satu suhu setiap satu: itulah yang menjadikannya boleh balik.", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "Keadaan sekarang. Luas yang dikelilingi gelung ialah kerja bersih bagi setiap kitar.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "Kecekapan Carnot bagi sinki pada 300 K. Ia naik dengan curam pada mulanya, kemudian semakin perlahan menuju 1.", facts: () => [["pada 600 K", '50%'], ["pada 1500 K", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "Enjin antara 800 K dan 300 K: tiada enjin, sesempurna mana pun, yang boleh menukar lebih daripada pecahan haba ini menjadi kerja.", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "Enjin yang didakwa di atas lengkung: lebih cekap daripada enjin boleh balik antara suhu yang sama, jadi ia tidak boleh wujud.", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "Satu suhu sumber dan yang terbaik yang boleh dilakukan oleh mana-mana enjin dengannya, membuang haba pada 300 K.", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
