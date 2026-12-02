// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Sistem dan sifat", sub: "perkara yang dijejaki oleh termodinamik",
    body: `
      <p class="lede">Termodinamik ialah sains tenaga: bagaimana ia disimpan, bagaimana ia bergerak sebagai haba dan sebagai kerja, dan mengapa sebahagian daripada pergerakan itu berlaku dengan sendirinya manakala yang lain tidak pernah berlaku. Ia menggerakkan loji kuasa, enjin jet, peti sejuk dan penyejukan setiap cip komputer.</p>
      <p>Dalam silinder, sejumlah gas yang tetap dipanaskan dari bawah. Molekulnya menjadi laju, ia mengembang dan mengangkat omboh berbeban: haba masuk melalui bahagian bawah, dan kerja keluar melalui bahagian atas. Sejukkannya, dan kedua-dua anak panah berbalik.</p>
      <p>Setiap masalah dalam termodinamik bermula dengan cara yang sama: pilih <b>sistem</b>, bahagian dunia yang akan anda rekodkan, dan lukis sempadannya. Kemudian tanya apa yang merentasi sempadan itu (haba, kerja, jisim) dan keadaan sistem sebelum dan selepas. Bab ini menyediakan perekodan itu: sistem, sifat dan keadaan, tekanan, suhu, dan proses.</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: "Haba masuk, kerja keluar",
  },
  {
    kicker: '1.1', title: "Sistem dan isi padu kawalan", sub: "tertutup, terbuka dan terpencil",
    body: `
      <p class="lede"><b>Sistem</b> ialah apa-apa kuantiti jirim atau kawasan ruang yang kita pilih untuk dikaji. Segala-galanya di luarnya ialah <b>persekitaran</b>, dan permukaan di antara keduanya ialah <b>sempadan</b>. Sempadan boleh nyata atau khayalan, tetap atau bergerak.</p>
      <ul><li><b>Sistem tertutup</b> (jisim kawalan): jisim yang tetap. Tiada jisim merentasi sempadan, tetapi tenaga boleh, sebagai haba atau kerja. Gas di bawah omboh ialah satu contoh; sempadannya bergerak apabila omboh naik.</li>
      <li><b>Sistem terbuka</b> (<b>isi padu kawalan</b>): kawasan ruang, biasanya di sekeliling suatu peranti, yang dilalui oleh jisim. Sempadannya ialah <b>permukaan kawalan</b>. Nozel, turbin, pemampat, pam dan penukar haba semuanya dianalisis dengan cara ini.</li>
      <li><b>Sistem terpencil</b>: tiada jisim atau tenaga yang merentasi sempadannya. Kelalang tertutup yang bertebat sempurna menghampirinya. Alam semesta secara keseluruhan ialah satu contoh.</li></ul>
      <p>Memilih sistem ialah satu keputusan, bukan fakta tentang peranti itu. Enjin kereta yang sama boleh dikaji sebagai isi padu kawalan (udara dan bahan api masuk, ekzos keluar) atau, bagi satu lejang, sebagai jisim gas tertutup yang terperangkap dalam satu silinder. Pilih yang mana-mana yang memudahkan pengiraan apa yang merentas.</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: "Tertutup, terbuka dan terpencil",
  },
  {
    kicker: '1.2', title: "Sifat, keadaan dan keseimbangan", sub: "intensif dan ekstensif",
    body: `
      <p class="lede"><b>Sifat</b> ialah sebarang ciri sistem yang boleh diukur: tekanan <i>P</i>, suhu <i>T</i>, isi padu <i>V</i>, jisim <i>m</i>, tenaga <i>E</i>. Potong sesuatu sistem separuh dan tanya sifat yang manakah berubah.</p>
      <ul><li>Sifat <b>intensif</b> tidak bergantung pada saiz: <i>T</i>, <i>P</i>, ketumpatan ρ. Setiap separuh mempunyai nilai yang sama dengan keseluruhan.</li><li>Sifat <b>ekstensif</b> berskala dengan saiz: <i>m</i>, <i>V</i>, <i>E</i>. Setiap separuh mempunyai separuh.</li></ul>
      <p>Sifat ekstensif yang dibahagi dengan jisim ialah sifat <b>tentu</b>, yang intensif: isi padu tentu <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ, tenaga tentu <i>e</i> = <i>E</i>/<i>m</i>. Huruf kecil bermaksud bagi seunit jisim.</p>
      <p><b>Contoh.</b> Kotak tegar mengandungi ${f(M.BLK.V, 3)} m³ udara pada ${M.BLK.P} kPa dan ${M.BLK.T} K. Udara berkelakuan sebagai gas unggul di sini (Bab 2), dengan <i>R</i> = ${M.AIR.R} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>Selitkan sekatan dan tarik kedua-dua separuh berasingan: setiap satu mengandungi ${f(M.BLK_M / 2, 3)} kg dalam ${f(M.BLK.V / 2, 3)} m³, masih pada ${M.BLK.P} kPa, ${M.BLK.T} K dan ${f(M.BLK_RHO, 3)} kg/m³.</p>
      <p><b>Keadaan</b> sesuatu sistem ialah set nilai sifatnya. Sistem berada dalam <b>keseimbangan</b> apabila tiada apa-apa di dalamnya berubah dengan sendirinya: tiada daya tak seimbang (mekanikal), tiada perbezaan suhu (terma), tiada tindak balas bersih atau perubahan fasa. Sifat hanya ditakrifkan bagi keadaan keseimbangan. <b>Postulat keadaan</b> menyatakan berapa banyak yang diperlukan untuk menentukan satu keadaan: bagi <b>sistem boleh mampat ringkas</b> (sistem yang hanya kerja mampatan penting, yang merangkumi kebanyakan bendalir), dua sifat intensif yang bebas menentukan keadaan. Setiap sifat yang lain terbit daripada kedua-duanya.</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: "Separuh daripada satu sistem",
  },
  {
    kicker: '1.3', title: "Tekanan", sub: "mutlak, tolok dan vakum",
    body: `
      <p class="lede"><b>Tekanan</b> ialah daya normal yang dikenakan oleh bendalir bagi seunit luas, <i>P</i> = <i>F</i>/<i>A</i>. Unit SInya ialah pascal, 1 Pa = 1 N/m²; jurutera kebanyakannya bekerja dalam kilopascal dan megapascal. Tekanan atmosfera piawai ialah 101.325 kPa = 1 atm.</p>
      <p>Kebanyakan tolok membaca perbezaan antara satu tekanan dengan atmosfera di sekelilingnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>Hubungan termodinamik sentiasa menggunakan tekanan <b>mutlak</b>. Tayar pada “220 kPa” berada pada kira-kira 320 kPa mutlak; pemeluwap stim pada ${M.VAC.abs} kPa mutlak berada di bawah vakum ${f(M.PATM - M.VAC.abs, 1)} kPa apabila udara di luar berada pada ${M.PATM} kPa.</p>
      <p>Dalam bendalir yang pegun, tekanan bertambah dengan kedalaman kerana setiap lapisan menampung berat bendalir di atasnya:</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p>Beginilah <b>manometer</b> berfungsi. Satu kaki tiub-U disambungkan kepada tangki dan satu lagi terbuka kepada udara. Cecair mendap di tempat tekanan lebih tangki diimbangi oleh turus yang lebih tinggi di sebelah yang terbuka.</p>
      <p><b>Contoh.</b> Merkuri (ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³) berdiri <i>h</i> = ${f(M.MANO.h, 2)} m lebih tinggi pada kaki yang terbuka, dan atmosfera berada pada ${M.PATM} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: "Manometer pada sebuah tangki",
  },
  {
    kicker: '1.4', title: "Suhu dan hukum sifar", sub: "apa yang dipersetujui oleh termometer",
    body: `
      <p class="lede">Letakkan blok panas bersebelahan blok sejuk dan haba mengalir sehingga suhu kedua-duanya sama: kedua-duanya mencapai <b>keseimbangan terma</b>. <b>Hukum sifar termodinamik</b> menyatakan bahawa jika dua jasad masing-masing berada dalam keseimbangan terma dengan jasad ketiga, kedua-duanya berada dalam keseimbangan terma antara satu sama lain.</p>
      <p>Kedengarannya jelas, tetapi inilah yang membolehkan termometer wujud. Termometer ialah jasad ketiga: jika ia membaca sama dalam A dan dalam B, maka A dan B tidak akan bertukar haba jika bersentuhan.</p>
      <p>Skala suhu dibina berdasarkan keadaan yang boleh diulang, seperti air membeku dan mendidih pada 1 atm. Dua daripada empat skala bermula pada <b>sifar mutlak</b>, suhu terendah yang mungkin; itulah skala yang digunakan oleh persamaan termodinamik.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>Satu kelvin dan satu darjah Celsius sama saiz, jadi <i>perbezaan</i> suhu adalah sama dalam kedua-duanya: Δ<i>T</i>(K) = Δ<i>T</i>(°C). Begitu juga Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K).</p>
      <p><b>Contoh.</b> Suhu bilik, ${M.SCALE.ex} °C, ialah ${f(M.toK(M.SCALE.ex), 2)} K, ${f(M.toF(M.SCALE.ex), 0)} °F dan ${f(M.toR(M.SCALE.ex), 2)} R. Menggandakan “25 °C” kepada 50 °C tidak menggandakan apa-apa yang fizikal: pada skala mutlak, ia naik daripada ${f(M.toK(25), 2)} K kepada ${f(M.toK(50), 2)} K, iaitu naik ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}%.</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: "Satu suhu, empat skala",
  },
  {
    kicker: '1.5', title: "Proses dan kitar", sub: "laluan antara keadaan",
    body: `
      <p class="lede">Sebarang perubahan daripada satu keadaan keseimbangan kepada yang lain ialah <b>proses</b>, dan siri keadaan yang dilaluinya ialah <b>laluan</b>nya. <b>Kitar</b> ialah siri proses yang mengembalikan sistem kepada keadaan awalnya.</p>
      <p>Laluan hanya boleh dilukis jika setiap keadaan di sepanjangnya ialah keadaan keseimbangan. Proses yang cukup perlahan untuk itu ialah <b>separa keseimbangan</b> (atau kuasi-statik). Proses sebenar lebih pantas, tetapi banyak yang menghampirinya: dalam enjin kereta, omboh bergerak perlahan berbanding laju bunyi dalam gas, jadi tekanan kekal hampir seragam.</p>
      <p>Proses yang mengekalkan satu sifat tetap diberi nama dengan awalan <i>iso</i>:</p>
      <ul><li><b>isoterma</b>: <i>T</i> malar;</li><li><b>isobarik</b>: <i>P</i> malar;</li><li><b>isokorik</b> (isometrik): <i>v</i> malar;</li><li><b>isentropik</b>: entropi malar (Bab 6).</li></ul>
      <p>Rajah menjalankan satu kitar empat proses pada rajah <i>P</i>–<i>v</i>. Udara dimampatkan daripada 1 ke 2, dipanaskan pada isi padu malar daripada 2 ke 3, dikembangkan daripada 3 ke 4, dan disejukkan pada isi padu malar kembali ke 1, iaitu kitar unggul enjin petrol (Bab 7). Pada keadaan 1 ia berada pada ${M.CYC.P1} kPa dan ${f(M.CYC.v1, 2)} m³/kg, jadi <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K; pada keadaan 3, ${M.CYC.P3} kPa dan ${f(M.CYC.v2, 2)} m³/kg, <i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K.</p>
      <p>Setiap kali mengelilingi, setiap sifat kembali kepada nilai permulaannya. Haba dan kerja tidak: ia bergantung pada laluan yang diambil, itulah sebabnya ia bukan sifat. Luas yang dikelilingi gelung ialah kerja bersih yang dihasilkan oleh kitar itu (Bab 3).</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: "Satu kitar pada rajah P–v",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: "Jisim gas yang tetap. Haba boleh masuk atau keluar merentasi sempadannya, dan kerja boleh merentas apabila omboh bergerak, tetapi tiada gas yang masuk atau keluar.", facts: s => [["isi padu gas", `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? "dipanaskan, mengembang" : "disejukkan, mengecut"]] },
  piston: { text: "Omboh dan pemberat ialah sebahagian daripada persekitaran. Pemberat mengekalkan tekanan pada gas malar semasa omboh bergerak.", facts: () => [["sebahagian daripada", "persekitaran"]] },
  boundary: { text: "Permukaan antara sistem dan persekitarannya. Di sini ia nyata (dinding silinder dan muka omboh) dan bergerak apabila omboh bergerak.", facts: () => [["jisim merentas", "tiada: sistem tertutup"]] },
  heatIn: { text: "Haba: tenaga yang merentasi sempadan kerana perbezaan suhu. Masuk semasa pembakar lebih panas daripada gas, keluar semasa ia lebih sejuk.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "masuk ke dalam gas" : "keluar daripada gas"]] },
  workOut: { text: "Kerja: tenaga yang merentas sebagai daya yang bertindak melalui suatu jarak. Gas yang mengembang menolak omboh ke atas, jadi kerja meninggalkan sistem.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "dilakukan oleh gas" : "dilakukan ke atas gas"]] },
  open: { text: "Sebuah nozel: bendalir mengalir masuk, menjadi laju apabila laluan menyempit, dan mengalir keluar. Jisim merentasi permukaan kawalan secara berterusan, membawa tenaga bersamanya.", facts: () => [["dianalisis sebagai", "isi padu kawalan"], ["jisim merentas", 'yes']] },
  surface: { text: "Permukaan kawalan dilukis di mana sahaja yang mudah, biasanya betul-betul di sekeliling peranti. Ia boleh memotong bendalir di tempat bendalir masuk dan keluar.", facts: () => [['boundary', "tetap dalam ruang"]] },
  isolated: { text: "Tertutup dan bertebat, dengan dinding tegar: tiada jisim, haba atau kerja yang boleh merentas. Jumlah tenaganya tidak boleh berubah.", facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: "Separuh sistem. Sifat ekstensifnya separuh daripada keseluruhan; sifat intensifnya tidak berubah.", facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: "Separuh yang lain: sama seperti yang pertama. Isi padu tentu v = V/m sama dalam kedua-duanya, dan dalam keseluruhan.", facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: "Sekatan hanya membahagikan sistem; keadaan udara pada setiap sisi tidak berubah. Itulah ujian bagi sifat intensif.", facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: "Tangki gas tegar yang tekanan mutlaknya naik dan turun. Tekanannya sama di mana-mana di dalamnya, termasuk di mulut talian ke manometer.", facts: s => [["P (mutlak)", `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: "Tiub-U merkuri. Tangki menolak pada satu sisi dan atmosfera pada sisi yang lain; perbezaan paras h mengukur perbezaan tekanan, ρgh.", facts: s => { const P = M.manoP(s.c); return [['h', `${f(M.manoH(P) * 100, 1)} cm merkuri`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: "Tekanan mutlak diukur dari vakum sempurna; tekanan tolok dari atmosfera. Persamaan termodinamik memerlukan nilai mutlak.", facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: "Skala Kelvin: mutlak, dengan 0 K pada sifar mutlak dan langkah yang sama saiz dengan Celsius.", facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: "Skala Celsius: 0 °C pada takat ais, 100 °C pada takat stim (pada 1 atm).", facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: "Skala Fahrenheit: 32 °F dan 212 °F pada dua titik yang sama, berjarak 180 langkah.", facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: "Skala Rankine: mutlak, dengan langkah sebesar Fahrenheit. Digunakan dengan unit Inggeris.", facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: "Takat ais dan takat stim air pada 1 atm, dibaca pada setiap skala. Setiap termometer pada paras yang sama membaca suhu yang sama, dalam unitnya sendiri.", facts: () => [["takat ais", "273.15 K = 0 °C = 32 °F = 491.67 R"], ["takat stim", "373.15 K = 100 °C = 212 °F = 671.67 R"]] },
  cycle: { text: "Empat proses separa keseimbangan yang membawa udara kembali ke keadaan 1. Setiap sifat kembali kepada nilai pertamanya pada penghujung setiap pusingan.", facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: "Keadaan udara, bergerak di sepanjang laluan. Dua sifat bebas (di sini P dan v) menentukannya; suhu terbit daripada Pv = RT.", facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: "Luas yang dikelilingi oleh kitar. Mengikut arah jam, gas melakukan lebih banyak kerja semasa mengembang daripada yang dilakukan ke atasnya semasa dimampatkan: perbezaannya ialah kerja bersih kitar.", facts: () => [['sense', "mengikut arah jam: kerja bersih keluar"]] },
};
