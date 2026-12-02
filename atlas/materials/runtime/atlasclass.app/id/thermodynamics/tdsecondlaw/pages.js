// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Hukum kedua", sub: "mesin, kulkas, dan Carnot",
    body: `
      <p class="lede">Hukum pertama menyatakan bahwa energi kekal. Hukum itu tidak mengatakan ke arah mana proses berjalan. Secangkir kopi panas mendingin di dalam ruangan dan tidak pernah menghangat sendiri kembali, padahal itu juga akan menjaga kekekalan energi. <b>Hukum kedua termodinamika</b> menyatakan ke arah mana, dan berapa banyak kerja berguna yang dapat dihasilkan sebuah proses.</p>
      <p>Konsekuensinya yang paling tajam menyangkut mesin. Tungku sebuah pembangkit listrik memasok ${M.ENG.QH} MW kalor. ${M.ENG.W} MW keluar sebagai kerja; ${M.ENG_QL} MW sisanya harus dibuang ke sungai atau udara. Tidak ada rancangan, secerdas apa pun, yang dapat menghindari pembuangan itu: hukum kedua menjadikan reservoir dingin sama perlunya dengan reservoir panas.</p>
      <p>Bab ini menyatakan hukum kedua untuk mesin dan kulkas, memisahkan proses reversibel dari proses nyata, dan menemukan batas mutlak kinerja: efisiensi Carnot, yang hanya bergantung pada dua suhu.</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "Sebuah mesin kalor",
  },
  {
    kicker: '5.1', title: "Mesin kalor dan pernyataan Kelvin–Planck", sub: "tidak ada siklus yang mengubah seluruh kalornya menjadi kerja",
    body: `
      <p class="lede"><b>Reservoir energi termal</b> adalah benda yang begitu besar sehingga mengambil kalor darinya atau menambahkan kalor kepadanya tidak mengubah suhunya: atmosfer, danau, tungku yang dijaga pada suhu tertentu. <b>Mesin kalor</b> adalah peralatan yang bekerja dalam satu siklus di antara dua reservoir semacam itu:</p>
      <ol><li>mesin menerima kalor <i>Q</i><sub>H</sub> dari sumber bersuhu tinggi pada <i>T</i><sub>H</sub>;</li><li>mesin mengubah sebagian darinya menjadi kerja <i>W</i><sub>net,out</sub>;</li><li>mesin membuang sisanya, <i>Q</i><sub>L</sub>, ke penampung bersuhu rendah pada <i>T</i><sub>L</sub>;</li><li>dan mengulanginya lagi.</li></ol>
      <p>Dalam satu siklus Δ<i>U</i> = 0, sehingga <i>W</i><sub>net,out</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>. <b>Efisiensi termal</b> adalah bagian kalor yang menjadi kerja:</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>Contoh.</b> Pembangkit listrik tadi: η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%, dan membuang <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW.</p>
      <p>Mungkinkah sebuah mesin tidak membuang apa-apa? <b>Pernyataan Kelvin–Planck</b> tentang hukum kedua menjawab tidak: <i>tidak mungkin ada peralatan yang bekerja dalam satu siklus menerima kalor dari satu reservoir saja dan menghasilkan sejumlah kerja neto.</i> Setiap mesin kalor harus membuang kalor ke penampung bersuhu lebih rendah, sehingga tidak ada mesin kalor yang memiliki η = 100%.</p>
      <p>Itu adalah fakta eksperimen: belum pernah ada yang membuat peralatan yang melanggarnya, dan setiap percobaan, sebuah <b>mesin gerak abadi jenis kedua</b>, ternyata memiliki penampung tersembunyi atau kesalahan tersembunyi.</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "Mesin yang mungkin dan tidak mungkin",
  },
  {
    kicker: '5.2', title: "Kulkas, pompa kalor, dan pernyataan Clausius", sub: "memindahkan kalor ke atas memerlukan kerja",
    body: `
      <p class="lede">Kalor mengalir dari panas ke dingin dengan sendirinya. Memindahkannya ke arah sebaliknya memerlukan peralatan dan kerja. <b>Kulkas</b> mengambil kalor <i>Q</i><sub>L</sub> dari ruang dingin dengan memakai kerja <i>W</i><sub>net,in</sub>, dan membuang <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>net,in</sub> ke lingkungan yang lebih hangat. <b>Pompa kalor</b> adalah mesin yang sama dengan tujuan lain: mengantarkan <i>Q</i><sub>H</sub> untuk menghangatkan rumah.</p>
      <p>Kinerjanya berupa <b>koefisien kinerja</b>, yaitu apa yang Anda inginkan dibagi apa yang Anda bayar:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>Berbeda dari efisiensi, COP bisa, dan biasanya, lebih besar daripada 1.</p>
      <p><b>Contoh.</b> Sebuah kulkas mengambil kalor dari kompartemen makanannya sebesar ${M.FR.QL} W sambil menarik daya listrik ${M.FR.W} W. COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)}, dan kulkas membuang ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W ke dapur. Bila dijalankan sebagai pompa kalor, mesin yang sama akan memiliki COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}.</p>
      <p><b>Pernyataan Clausius</b> tentang hukum kedua: <i>tidak mungkin membuat peralatan yang bekerja dalam satu siklus dan tidak menghasilkan efek lain kecuali perpindahan kalor dari benda bersuhu lebih rendah ke benda bersuhu lebih tinggi.</i> Kulkas memerlukan kompresornya. Kedua pernyataan itu setara: peralatan yang melanggar salah satunya dapat digabungkan dengan mesin atau kulkas biasa untuk melanggar yang lain.</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "Sebuah kulkas",
  },
  {
    kicker: '5.3', title: "Proses reversibel dan ireversibel", sub: "ideal yang tidak dicapai proses nyata mana pun",
    body: `
      <p class="lede"><b>Proses reversibel</b> dapat dijalankan mundur sehingga baik sistem maupun lingkungannya kembali persis ke tempat awal, tanpa meninggalkan jejak di mana pun. Setiap proses nyata bersifat <b>ireversibel</b>.</p>
      <p>Penyebab ketakreversibelan, yang disebut <b>ketakreversibelan</b> (irreversibilities), ada di mana-mana:</p>
      <ul><li><b>gesekan</b>, yang mengubah kerja menjadi energi dalam;</li><li><b>perpindahan kalor melintasi perbedaan suhu yang terhingga</b>;</li><li><b>ekspansi bebas</b> gas ke dalam ruang hampa atau tekanan yang lebih rendah;</li><li><b>pencampuran</b> zat-zat yang berbeda;</li><li>hambatan listrik, deformasi tak elastis, reaksi kimia.</li></ul>
      <p>Balok pada gambar, ${M.SLIDE.m} kg meluncur pada ${M.SLIDE.V} m/s, berhenti dalam jarak pendek: energi kinetiknya sebesar ${f(M.SLIDE_KE, 0)} J menjadi energi dalam balok dan lantai, yang menghangat sedikit. Energi kekal. Tetapi kebalikannya, lantai mendingin dan energinya mendorong balok kembali ke lajunya semula, tidak pernah terjadi. Untuk memulihkan balok, Anda harus memberikan ${f(M.SLIDE_KE, 0)} J kerja dari luar, dan lantai akan tetap hangat: lingkungan tertinggal dalam keadaan berubah.</p>
      <p>Proses reversibel adalah idealisasi, yang didekati oleh proses yang sangat lambat, tanpa gesekan, dan digerakkan oleh perbedaan yang sangat kecil. Proses ini penting karena merupakan yang terbaik yang mungkin: mesin reversibel menghasilkan kerja terbesar, kompresor reversibel memerlukan kerja terkecil. Proses <b>reversibel internal</b> tidak memiliki ketakreversibelan di dalam sistem; proses <b>reversibel total</b> juga tidak memilikinya di lingkungannya.</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "Proses yang hanya berjalan satu arah",
  },
  {
    kicker: '5.4', title: "Siklus Carnot", sub: "mesin yang sepenuhnya reversibel",
    body: `
      <p class="lede">Mesin terbaik yang mungkin menjalankan siklus yang terdiri dari empat proses reversibel, yang diusulkan Sadi Carnot pada 1824. Jalankan dalam piston-silinder:</p>
      <ol><li><b>1→2, ekspansi isotermal reversibel pada <i>T</i><sub>H</sub>.</b> Silinder berdiri di atas reservoir panas; gas memuai perlahan, tetap pada <i>T</i><sub>H</sub>, dan menyerap <i>Q</i><sub>H</sub>.</li>
      <li><b>2→3, ekspansi adiabatik reversibel.</b> Di atas insulasi, gas terus memuai dan mendingin dari <i>T</i><sub>H</sub> ke <i>T</i><sub>L</sub>.</li>
      <li><b>3→4, kompresi isotermal reversibel pada <i>T</i><sub>L</sub>.</b> Di atas reservoir dingin, gas dimampatkan dan membuang <i>Q</i><sub>L</sub>.</li>
      <li><b>4→1, kompresi adiabatik reversibel.</b> Di atas insulasi lagi, kompresi memanaskannya kembali ke <i>T</i><sub>H</sub>.</li></ol>
      <p><b>Contoh.</b> 1 kg udara di antara <i>T</i><sub>H</sub> = ${C.TH} K dan <i>T</i><sub>L</sub> = ${C.TL} K, memuai secara isotermal dari ${f(C.v1, 2)} sampai ${f(C.v2, 2)} m³/kg. Untuk gas ideal pada <i>T</i> konstan, <i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>), dan pada adiabat <i>Tv</i><sup><i>k</i>−1</sup> konstan, sehingga <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>Itu persis 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}. Jalankan mundur, setiap panah berbalik dan menjadi <b>kulkas Carnot</b>.</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "Siklus Carnot",
  },
  {
    kicker: '5.5', title: "Prinsip-prinsip Carnot", sub: "batas yang ditetapkan oleh dua suhu",
    body: `
      <p class="lede">Dua <b>prinsip Carnot</b> mengikuti dari hukum kedua:</p>
      <ol><li>Mesin ireversibel selalu kurang efisien daripada mesin reversibel yang bekerja di antara dua reservoir yang sama.</li><li>Semua mesin reversibel di antara dua reservoir yang sama memiliki efisiensi yang sama.</li></ol>
      <p>Jadi efisiensi mesin reversibel hanya bergantung pada suhu reservoir, yang mendefinisikan <b>skala suhu termodinamika (Kelvin)</b>: <i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>. Dengannya, kinerja terbaik yang mungkin adalah</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>dalam kelvin, selalu. Menaikkan <i>T</i><sub>H</sub> atau menurunkan <i>T</i><sub>L</sub> menaikkan batasnya, itulah sebabnya pembangkit listrik mengejar suhu uap yang lebih tinggi.</p>
      <p><b>Contoh.</b></p>
      <ul><li>Mesin di antara ${M.EX_ENG.TH} K dan ${M.EX_ENG.TL} K: paling tinggi 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%.</li>
      <li>Kulkas pada ${M.EX_FR.TL} °C di dapur ${M.EX_FR.TH} °C: COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}.</li>
      <li>Pompa kalor yang menjaga rumah pada ${M.EX_HP.TH} °C ketika di luar ${M.EX_HP.TL} °C: COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}.</li>
      <li>Seorang penemu mengklaim mesin yang mengambil ${M.CLAIM.QH} kJ dari sumber ${M.CLAIM.TH} K, membuang ke ${M.CLAIM.TL} K, dan menghasilkan ${M.CLAIM.W} kJ: η = ${f(100 * M.CLAIM_ETA, 0)}%, di atas batas ${f(100 * M.CLAIM_MAX, 0)}%. Mustahil.</li></ul>
      <p>Mesin nyata jauh di bawah batas ini, tetapi batas itu memberi tahu insinyur seberapa banyak ruang yang masih tersisa.</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "Efisiensi Carnot",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "Reservoir energi termal bersuhu tinggi: tungku atau reaktor. Reservoir ini memasok kalor tanpa suhunya berubah.", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "Reservoir energi termal bersuhu rendah: sungai, danau, atmosfer. Reservoir ini menyerap kalor yang dibuang.", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "Mesin bekerja dalam satu siklus, sehingga tidak menyimpan energi: pada tiap siklus, kalor masuk = kerja keluar + kalor yang dibuang.", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "Aliran energi, sebagai aliran-aliran: dari setiap 100 satuan kalor yang masuk, 38 keluar sebagai kerja dan 62 dibuang.", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "Mesin yang mengubah seluruh kalor dari satu reservoir menjadi kerja tanpa membuang apa pun. Pernyataan Kelvin–Planck menyatakan mesin itu tidak mungkin ada.", facts: () => [["η yang diklaim", '100%'], ['status', "melanggar hukum kedua"]] },
  kitchen: { text: "Lingkungan yang hangat. Koil kulkas di bagian belakang membuang kalor ke sana.", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "Kompartemen makanan yang dingin, tempat kalor diambil.", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "Kulkas: siklus yang digerakkan oleh kerja kompresor, memindahkan kalor dari dingin ke panas.", facts: () => [['COP_R', f(M.COP_R, 1)], ["COP sebagai pompa kalor", f(M.COP_HP, 1)]] },
  rflows: { text: "Kalor yang diambil ditambah kerja masuk sama dengan kalor yang dibuang: Q_H = Q_L + W.", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "Peralatan yang memindahkan kalor dari dingin ke panas tanpa kerja masuk. Pernyataan Clausius menyatakan peralatan itu tidak mungkin ada.", facts: () => [["W masuk", '0'], ['status', "melanggar hukum kedua"]] },
  floor: { text: "Gesekan antara balok dan lantai mengubah energi kinetik balok menjadi energi dalam, menghangatkan keduanya sedikit.", facts: s => [["energi yang terdisipasi sejauh ini", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `Balok ${M.SLIDE.m} kg yang diluncurkan pada ${M.SLIDE.V} m/s.`, facts: () => [["KE di awal", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "Proses kebalikannya: lantai hangat mendingin dan mendorong balok kembali. Itu akan menjaga kekekalan energi, tetapi tidak pernah terjadi: gesekan adalah ketakreversibelan.", facts: () => [['observed', 'never']] },
  kebars: { text: "Energi kinetik turun menjadi nol; energi dalam naik sebesar yang sama.", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J, kekal`]] },
  gas: { text: "Satu kilogram udara, fluida kerja. Suhunya tetap pada isoterm dan berubah pada adiabat.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "Piston tanpa gesekan, digerakkan cukup lambat sehingga gas melewati keadaan-keadaan setimbang.", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "Silinder berdiri di atas reservoir panas untuk ekspansi isotermal, di atas insulasi untuk adiabat, di atas reservoir dingin untuk kompresi isotermal.", facts: s => [['now', ["reservoir panas", 'insulation', "reservoir dingin", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "Dua isoterm (merah pada T_H, biru pada T_L) dan dua adiabat. Kalor melintas hanya pada isoterm, pada satu suhu tiap kalinya: itulah yang membuatnya reversibel.", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "Keadaan saat ini. Luas yang dikelilingi lintasan tertutup adalah kerja neto per siklus.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "Efisiensi Carnot untuk penampung pada 300 K. Naik curam pada awalnya, lalu makin lambat menuju 1.", facts: () => [["pada 600 K", '50%'], ["pada 1500 K", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "Mesin di antara 800 K dan 300 K: tidak ada mesin, sesempurna apa pun, yang dapat mengubah lebih dari bagian kalor ini menjadi kerja.", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "Mesin yang diklaim di atas kurva: lebih efisien daripada mesin reversibel di antara suhu yang sama, sehingga tidak mungkin ada.", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "Suhu sumber dan hasil terbaik yang dapat dicapai mesin mana pun dengannya, membuang kalor pada 300 K.", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
