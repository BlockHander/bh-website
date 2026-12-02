// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Sistem dan sifat", sub: "apa yang dicatat termodinamika",
    body: `
      <p class="lede">Termodinamika adalah ilmu tentang energi: bagaimana energi disimpan, bagaimana energi berpindah sebagai kalor dan sebagai kerja, dan mengapa sebagian perpindahan itu terjadi dengan sendirinya sementara yang lain tidak pernah. Termodinamika menjalankan pembangkit listrik, mesin jet, kulkas, dan pendinginan setiap chip komputer.</p>
      <p>Di dalam silinder, sejumlah tetap gas dipanaskan dari bawah. Molekulnya bergerak lebih cepat, gas memuai dan mengangkat piston berbeban: kalor masuk lewat bagian bawah, dan kerja keluar lewat bagian atas. Dinginkan, dan kedua panah berbalik arah.</p>
      <p>Setiap soal termodinamika dimulai dengan cara yang sama: pilih <b>sistem</b>, bagian dunia yang akan Anda catat pembukuannya, dan gambar batasnya. Lalu tanyakan apa yang melintasi batas itu (kalor, kerja, massa) dan dalam keadaan apa sistem itu sebelum dan sesudahnya. Bab ini menyiapkan pembukuan tersebut: sistem, sifat dan keadaan, tekanan, suhu, dan proses.</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: "Kalor masuk, usaha keluar",
  },
  {
    kicker: '1.1', title: "Sistem dan volume atur", sub: "tertutup, terbuka, dan terisolasi",
    body: `
      <p class="lede"><b>Sistem</b> adalah sejumlah materi atau daerah ruang apa pun yang kita pilih untuk dipelajari. Segala sesuatu di luarnya adalah <b>lingkungan</b>, dan permukaan di antara keduanya adalah <b>batas</b>. Batas dapat nyata atau khayal, tetap atau bergerak.</p>
      <ul><li><b>Sistem tertutup</b> (massa atur): sejumlah massa yang tetap. Tidak ada massa yang melintasi batas, tetapi energi dapat melintas, sebagai kalor atau kerja. Gas di bawah piston adalah salah satunya; batasnya bergerak saat piston naik.</li>
      <li><b>Sistem terbuka</b> (<b>volume atur</b>): daerah ruang, biasanya di sekeliling suatu peralatan, yang dilewati aliran massa. Batasnya adalah <b>permukaan atur</b>. Nosel, turbin, kompresor, pompa, dan penukar kalor semuanya dianalisis dengan cara ini.</li>
      <li><b>Sistem terisolasi</b>: baik massa maupun energi tidak melintasi batasnya. Labu tertutup yang terisolasi sempurna mendekatinya. Alam semesta secara keseluruhan adalah satu sistem terisolasi.</li></ul>
      <p>Memilih sistem adalah keputusan, bukan fakta tentang peralatan. Mesin mobil yang sama dapat dipelajari sebagai volume atur (udara dan bahan bakar masuk, gas buang keluar) atau, untuk satu langkah, sebagai massa tertutup gas yang terperangkap dalam satu silinder. Pilih yang membuat persilangan paling mudah dihitung.</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: "Tertutup, terbuka, dan terisolasi",
  },
  {
    kicker: '1.2', title: "Sifat, keadaan, dan kesetimbangan", sub: "intensif dan ekstensif",
    body: `
      <p class="lede"><b>Sifat</b> adalah ciri sistem apa pun yang dapat diukur: tekanan <i>P</i>, suhu <i>T</i>, volume <i>V</i>, massa <i>m</i>, energi <i>E</i>. Potong sebuah sistem menjadi dua dan tanyakan sifat mana yang berubah.</p>
      <ul><li>Sifat <b>intensif</b> tidak bergantung pada ukuran: <i>T</i>, <i>P</i>, massa jenis ρ. Setiap bagian memiliki nilai yang sama dengan keseluruhan.</li><li>Sifat <b>ekstensif</b> berskala dengan ukuran: <i>m</i>, <i>V</i>, <i>E</i>. Setiap bagian memiliki separuhnya.</li></ul>
      <p>Sifat ekstensif dibagi massa adalah sifat <b>spesifik</b>, yang bersifat intensif: volume spesifik <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ, energi spesifik <i>e</i> = <i>E</i>/<i>m</i>. Huruf kecil berarti per satuan massa.</p>
      <p><b>Contoh.</b> Sebuah kotak kaku berisi ${f(M.BLK.V, 3)} m³ udara pada ${M.BLK.P} kPa dan ${M.BLK.T} K. Udara berperilaku sebagai gas ideal di sini (Bab 2), dengan <i>R</i> = ${M.AIR.R} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>Selipkan sekat dan tarik kedua bagiannya menjauh: masing-masing memuat ${f(M.BLK_M / 2, 3)} kg dalam ${f(M.BLK.V / 2, 3)} m³, tetap pada ${M.BLK.P} kPa, ${M.BLK.T} K, dan ${f(M.BLK_RHO, 3)} kg/m³.</p>
      <p><b>Keadaan</b> sebuah sistem adalah kumpulan nilai sifat-sifatnya. Sistem berada dalam <b>kesetimbangan</b> bila tidak ada yang berubah di dalamnya dengan sendirinya: tidak ada gaya tak seimbang (mekanis), tidak ada perbedaan suhu (termal), tidak ada reaksi neto atau perubahan fase. Sifat hanya terdefinisi untuk keadaan setimbang. <b>Postulat keadaan</b> menyatakan berapa banyak sifat yang diperlukan untuk menetapkan satu keadaan: untuk <b>sistem kompresibel sederhana</b> (sistem yang hanya kerja kompresinya yang penting, mencakup sebagian besar fluida), dua sifat intensif yang bebas menetapkan keadaan. Setiap sifat lainnya mengikuti dari keduanya.</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: "Setengah sistem",
  },
  {
    kicker: '1.3', title: "Tekanan", sub: "mutlak, ukur, dan vakum",
    body: `
      <p class="lede"><b>Tekanan</b> adalah gaya normal yang dikerjakan fluida per satuan luas, <i>P</i> = <i>F</i>/<i>A</i>. Satuan SI-nya adalah pascal, 1 Pa = 1 N/m²; para insinyur kebanyakan bekerja dalam kilopascal dan megapascal. Tekanan atmosfer standar adalah 101.325 kPa = 1 atm.</p>
      <p>Kebanyakan alat ukur membaca selisih antara sebuah tekanan dan atmosfer di sekitarnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>Hubungan termodinamika selalu memakai tekanan <b>mutlak</b>. Ban pada “220 kPa” bertekanan sekitar 320 kPa mutlak; kondensor uap pada ${M.VAC.abs} kPa mutlak berada di bawah vakum sebesar ${f(M.PATM - M.VAC.abs, 1)} kPa ketika udara di luar bertekanan ${M.PATM} kPa.</p>
      <p>Dalam fluida diam, tekanan bertambah dengan kedalaman karena tiap lapisan menopang berat fluida di atasnya:</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p>Begitulah cara kerja <b>manometer</b>. Satu kaki tabung-U dihubungkan ke tangki dan kaki lainnya terbuka ke udara. Cairan menetap di tempat tekanan lebih dari tangki diimbangi oleh kolom yang lebih tinggi di sisi terbuka.</p>
      <p><b>Contoh.</b> Air raksa (ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³) berdiri <i>h</i> = ${f(M.MANO.h, 2)} m lebih tinggi di kaki yang terbuka, dan atmosfer bertekanan ${M.PATM} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: "Manometer pada sebuah tangki",
  },
  {
    kicker: '1.4', title: "Suhu dan hukum ke-nol", sub: "yang disepakati semua termometer",
    body: `
      <p class="lede">Tempelkan balok panas pada balok dingin dan kalor mengalir sampai suhunya sama: keduanya mencapai <b>kesetimbangan termal</b>. <b>Hukum ke-nol termodinamika</b> menyatakan bahwa jika dua benda masing-masing berada dalam kesetimbangan termal dengan benda ketiga, maka keduanya berada dalam kesetimbangan termal satu sama lain.</p>
      <p>Kedengarannya jelas, tetapi itulah yang membuat termometer mungkin ada. Termometer adalah benda ketiga: jika ia membaca nilai yang sama pada A dan pada B, maka A dan B tidak akan bertukar kalor bila bersentuhan.</p>
      <p>Skala suhu dibangun di atas keadaan yang dapat direproduksi, seperti air membeku dan mendidih pada 1 atm. Dua dari empat skala bermula dari <b>nol mutlak</b>, suhu terendah yang mungkin; itulah skala yang dipakai persamaan termodinamika.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>Satu kelvin dan satu derajat Celsius sama besar, sehingga <i>selisih</i> suhu sama pada keduanya: Δ<i>T</i>(K) = Δ<i>T</i>(°C). Demikian pula Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K).</p>
      <p><b>Contoh.</b> Suhu ruangan, ${M.SCALE.ex} °C, adalah ${f(M.toK(M.SCALE.ex), 2)} K, ${f(M.toF(M.SCALE.ex), 0)} °F, dan ${f(M.toR(M.SCALE.ex), 2)} R. Menggandakan “25 °C” menjadi 50 °C tidak menggandakan apa pun secara fisik: pada skala mutlak, suhu itu naik dari ${f(M.toK(25), 2)} K menjadi ${f(M.toK(50), 2)} K, naik ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}%.</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: "Satu suhu, empat skala",
  },
  {
    kicker: '1.5', title: "Proses dan siklus", sub: "lintasan di antara keadaan",
    body: `
      <p class="lede">Setiap perubahan dari satu keadaan setimbang ke keadaan setimbang lain adalah <b>proses</b>, dan rangkaian keadaan yang dilaluinya adalah <b>lintasan</b>-nya. <b>Siklus</b> adalah rangkaian proses yang mengembalikan sistem ke keadaan awalnya.</p>
      <p>Lintasan hanya dapat digambar jika setiap keadaan di sepanjangnya adalah keadaan setimbang. Proses yang cukup lambat untuk itu disebut <b>kuasi-kesetimbangan</b> (atau kuasi-statik). Proses nyata lebih cepat, tetapi banyak yang mendekatinya: pada mesin mobil, piston bergerak lambat dibandingkan kecepatan suara dalam gas, sehingga tekanan tetap hampir seragam.</p>
      <p>Proses yang menjaga satu sifat tetap diberi nama dengan awalan <i>iso</i>:</p>
      <ul><li><b>isotermal</b>: <i>T</i> konstan;</li><li><b>isobarik</b>: <i>P</i> konstan;</li><li><b>isokhorik</b> (isometrik): <i>v</i> konstan;</li><li><b>isentropik</b>: entropi konstan (Bab 6).</li></ul>
      <p>Gambar ini menjalankan siklus empat proses pada diagram <i>P</i>–<i>v</i>. Udara dimampatkan dari 1 ke 2, dipanaskan pada volume konstan dari 2 ke 3, dimuaikan dari 3 ke 4, dan didinginkan pada volume konstan kembali ke 1, siklus ideal mesin bensin (Bab 7). Pada keadaan 1 udara berada pada ${M.CYC.P1} kPa dan ${f(M.CYC.v1, 2)} m³/kg, sehingga <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K; pada keadaan 3, ${M.CYC.P3} kPa dan ${f(M.CYC.v2, 2)} m³/kg, <i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K.</p>
      <p>Setiap kali mengelilingi, setiap sifat kembali ke nilai awalnya. Kalor dan kerja tidak: keduanya bergantung pada lintasan yang ditempuh, itulah sebabnya keduanya bukan sifat. Luas yang dikelilingi lintasan tertutup adalah kerja neto yang dihasilkan siklus (Bab 3).</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: "Sebuah siklus pada diagram P–v",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: "Massa gas yang tetap. Kalor dapat masuk atau keluar melintasi batasnya, dan kerja dapat melintas saat piston bergerak, tetapi tidak ada gas yang masuk atau keluar.", facts: s => [["volume gas", `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? "dipanaskan, memuai" : "didinginkan, menyusut"]] },
  piston: { text: "Piston dan beban adalah bagian dari lingkungan. Beban menjaga tekanan pada gas tetap konstan saat piston bergerak.", facts: () => [["bagian dari", "lingkungan"]] },
  boundary: { text: "Permukaan di antara sistem dan lingkungannya. Di sini nyata (dinding silinder dan muka piston) dan bergerak saat piston bergerak.", facts: () => [["massa yang melintas", "tidak ada: sistem tertutup"]] },
  heatIn: { text: "Kalor: energi yang melintasi batas karena perbedaan suhu. Masuk selama pembakar lebih panas daripada gas, keluar selama lebih dingin.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "ke dalam gas" : "keluar dari gas"]] },
  workOut: { text: "Kerja: energi yang melintas sebagai gaya yang bekerja sepanjang suatu jarak. Gas yang memuai mendorong piston ke atas, sehingga kerja meninggalkan sistem.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "dilakukan oleh gas" : "dilakukan pada gas"]] },
  open: { text: "Nosel: fluida mengalir masuk, bertambah cepat saat saluran menyempit, dan mengalir keluar. Massa melintasi permukaan atur secara terus-menerus, membawa energi bersamanya.", facts: () => [["dianalisis sebagai", "sebuah volume atur"], ["massa melintas", 'yes']] },
  surface: { text: "Permukaan atur digambar di mana pun yang praktis, biasanya tepat di sekeliling peralatan. Permukaan itu dapat memotong fluida di tempat fluida masuk dan keluar.", facts: () => [['boundary', "tetap di ruang"]] },
  isolated: { text: "Tertutup rapat dan terisolasi, dengan dinding kaku: tidak ada massa, kalor, maupun kerja yang dapat melintas. Energi totalnya tidak dapat berubah.", facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: "Setengah sistem. Sifat ekstensifnya separuh dari keseluruhan; sifat intensifnya tidak berubah.", facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: "Separuh lainnya: sama dengan yang pertama. Volume spesifik v = V/m sama pada keduanya, dan pada keseluruhan.", facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: "Sekat hanya membagi sistem; keadaan udara di tiap sisi tidak berubah. Itulah uji untuk sifat intensif.", facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: "Tangki kaku berisi gas yang tekanan mutlaknya naik dan turun. Tekanannya sama di mana-mana di dalam, termasuk pada mulut saluran ke manometer.", facts: s => [["P (mutlak)", `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: "Tabung-U air raksa. Tangki mendorong satu sisi dan atmosfer sisi lainnya; selisih tinggi h mengukur selisih tekanan, ρgh.", facts: s => { const P = M.manoP(s.c); return [['h', `${f(M.manoH(P) * 100, 1)} cm air raksa`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: "Tekanan mutlak diukur dari vakum sempurna; tekanan ukur dari atmosfer. Persamaan termodinamika memerlukan nilai mutlak.", facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: "Skala kelvin: mutlak, dengan 0 K pada nol mutlak dan langkah yang sama besar dengan Celsius.", facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: "Skala Celsius: 0 °C pada titik es, 100 °C pada titik uap (pada 1 atm).", facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: "Skala Fahrenheit: 32 °F dan 212 °F pada dua titik yang sama, berjarak 180 langkah.", facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: "Skala Rankine: mutlak, dengan langkah sebesar Fahrenheit. Dipakai dengan satuan Inggris.", facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: "Titik es dan titik uap air pada 1 atm, dibaca pada tiap skala. Setiap termometer pada ketinggian yang sama membaca suhu yang sama, dalam satuannya sendiri.", facts: () => [["titik es", "273.15 K = 0 °C = 32 °F = 491.67 R"], ["titik uap", "373.15 K = 100 °C = 212 °F = 671.67 R"]] },
  cycle: { text: "Empat proses kuasi-kesetimbangan yang membawa udara kembali ke keadaan 1. Setiap sifat kembali ke nilai pertamanya di akhir setiap putaran.", facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: "Keadaan udara, bergerak sepanjang lintasan. Dua sifat bebas (di sini P dan v) menetapkannya; suhu mengikuti dari Pv = RT.", facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: "Luas yang dikelilingi siklus. Berputar searah jarum jam, gas melakukan kerja lebih besar saat memuai daripada kerja yang dikerjakan padanya saat dimampatkan: selisihnya adalah kerja neto siklus.", facts: () => [['sense', "searah jarum jam: kerja neto keluar"]] },
};
