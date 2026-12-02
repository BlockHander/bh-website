// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
// 4.26 × 10⁹ as HTML, and as TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const pct = (x, n = 2) => `${(100 * x).toFixed(n)}%`;
const S = M.SUN;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Matahari dan bintang", sub: "bagaimana bintang bersinar, berapa lama bertahan, dan apa yang dibuatnya",
    body: `
      <p class="lede">Hampir semua energi yang menggerakkan cuaca, lautan, dan kehidupan di Bumi berasal dari satu bintang. Matahari bersinar karena, jauh di dalam intinya, inti hidrogen berfusi menjadi helium dan sedikit massanya berubah menjadi energi.</p>
      <p>Gambar membelah Matahari. <b>Inti</b>-nya (merah) adalah tempat fusi terjadi, pada sekitar ${S.core} juta kelvin. Energi yang dibuat di sana menempuh jalur keluar yang panjang dan lambat: melalui <b>zona radiatif</b>, tempat cahaya diserap dan dipancarkan kembali berulang kali (jalur foton biru yang mengembara), lalu naik melalui <b>zona konvektif</b>, tempat gas panas naik, mendingin di permukaan, dan tenggelam lagi.</p>
      <p>Bab ini mengikuti energi itu dari inti ke Bumi, lalu meluas: berapa lama Matahari dapat terus bersinar, bagaimana bintang lain dibandingkan dengannya, dan bagaimana bintang membangun unsur kimia yang menyusun planet dan manusia.</p>`,
    cam: { target: [ST.core + 4.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'core', look: {}, scene: 'core',
    fig: "Di dalam Matahari",
  },
  {
    kicker: '1.1', title: "Fusi di inti Matahari", sub: "empat inti hidrogen masuk, satu inti helium dan energi keluar",
    body: `
      <p class="lede">Di inti, suhu dan tekanan begitu tinggi sehingga inti hidrogen (proton) bertumbukan cukup keras untuk berfusi. Melalui rangkaian langkah yang disebut <b>rantai proton–proton</b>, empat di antaranya menjadi satu inti helium-4, melepaskan energi, dua positron, dan dua neutrino.</p>
      <p>Inti helium memiliki massa sedikit lebih kecil daripada empat proton yang membentuknya. Menggunakan massa atom,</p>
      <div class="eq">${tex(String.raw`4(${M.MASS.H}) - ${M.MASS.He} = ${M.DM.toFixed(6)}\ \text{u}`)}</div>
      <p>yaitu ${pct(M.DM_FRAC)} dari massa awal. ${tex.inline(String.raw`E = mc^2`)} Einstein mengatakan massa yang hilang itu menjadi energi: ${M.DM.toFixed(6)} u × ${M.U_MEV} MeV/u = ${F(M.E_MEV)} MeV untuk setiap inti helium yang dibuat.</p>
      <p><b>Berapa massa yang hilang dari Matahari?</b> Matahari memancarkan <i>L</i> = ${sci(S.L)} watt (joule per detik). Dibagi ${tex.inline(String.raw`c^2`)}, dengan <i>c</i> = ${sci(M.C, 3)} m/s,</p>
      <div class="eq">${tex(String.raw`\frac{\Delta m}{\Delta t} = \frac{L}{c^2} \approx ${sciT(M.LOSS)}\ \text{kg/s}`)}</div>
      <p>Jadi Matahari mengubah sekitar ${k(M.LOSS / 1e9)} miliar kilogram massa menjadi energi setiap detik. Karena hanya ${pct(M.DM_FRAC)} massa hidrogen yang hilang, ia harus memfusikan sekitar ${sci(M.FUSED, 1)} kg hidrogen per detik. Meski begitu, Matahari begitu masif (${sci(S.M)} kg) sehingga ini nyaris tidak mengurangi massanya.</p>
      <p><b>Keluar.</b> Energi meninggalkan inti sebagai cahaya berenergi tinggi. Di zona radiatif gasnya begitu padat sehingga cahaya hanya menempuh jarak sangat kecil sebelum diserap dan dipancarkan kembali ke arah acak, sehingga energi memerlukan ribuan tahun untuk melintasinya. Pada ${pct(1 - S.radR, 0)} jari-jari terluar, konveksi membawa energi naik ke <b>fotosfer</b>, permukaan yang terlihat pada sekitar ${k(S.surface)} K.</p>`,
    cam: { target: [ST.core + 8.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'fuse', look: {}, scene: 'core',
    fig: "Hidrogen berfusi menjadi helium",
  },
  {
    kicker: '1.2', title: "Sinar Matahari yang tiba di Bumi", sub: "energi yang sama tersebar pada bola yang makin besar",
    body: `
      <p class="lede">Matahari mengirim energinya sama rata ke segala arah. Pada jarak <i>d</i>, energi itu tersebar pada bola seluas ${tex.inline(String.raw`4\pi d^2`)}, sehingga energi yang mencapai setiap meter persegi berkurang sebagai ${tex.inline(String.raw`1/d^2`)}: <b>hukum kuadrat terbalik</b>.</p>
      <p><b>Gambar.</b> Cahaya yang melewati satu persegi pada jarak <i>d</i> menutupi 4 persegi pada 2<i>d</i> dan 9 persegi pada 3<i>d</i>. Dua kali lebih jauh, seperempat energi per meter persegi; tiga kali lebih jauh, sepersembilan.</p>
      <p>Pada jarak Bumi, 1 satuan astronomi (SA) atau ${sci(M.AU, 3)} m, energi per meter persegi yang menghadap Matahari, dengan <i>L</i> = ${sci(S.L)} W, adalah</p>
      <div class="eq">${tex(String.raw`S = \frac{L}{4\pi d^2} \approx ${k(M.SOLAR)}\ \text{W/m}^2`)}</div>
      <p>Ini adalah <b>tetapan Matahari</b>, diukur di atas atmosfer. Hukum yang sama memberikan nilai planet lain:</p>
      <table class="data">
        <tr><th>planet</th><th>jarak (SA)</th><th>sinar Matahari (W/m²)</th></tr>
        ${M.PLANETS.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${k(M.flux(d))}</td></tr>`).join('')}
      </table>
      <p>Cahaya melintasi 1 SA dalam ${k(M.LIGHT_S)} detik, sekitar ${F(M.LIGHT_S / 60)} menit: kita melihat Matahari seperti ${F(M.LIGHT_S / 60)} menit yang lalu.</p>
      <p><b>Apakah konstan?</b> Hampir. Keluaran Matahari naik dan turun hanya sekitar ${M.CYCLE.swing}% selama <b>siklus bintik Matahari</b> sekitar ${M.CYCLE.years} tahun, ketika permukaannya lebih dan kurang aktif. Semburan Matahari dan partikel <b>angin Matahari</b> tetap dapat mengganggu satelit, radio, dan jaringan listrik, serta menciptakan aurora.</p>`,
    cam: { target: [ST.flux - 2, 0, 0], az: 30, el: 16, dist: 34 }, lit: 'light', look: {}, scene: 'flux',
    fig: "Hukum kuadrat terbalik",
  },
  {
    kicker: '1.3', title: "Rentang hidup Matahari", sub: "sekitar 10 miliar tahun hidrogen, lalu raksasa, lalu katai",
    body: `
      <p class="lede">Kehidupan bintang adalah pertarungan antara gravitasi yang menariknya ke dalam dan tekanan gas panas yang mendorong ke luar. Fusi menjaga inti cukup panas untuk menahan gravitasi, selama inti masih memiliki hidrogen untuk difusikan.</p>
      <p><b>Gambar</b> menjalankan kehidupan Matahari sepanjang garis waktu:</p>
      <table class="data">
        <tr><th>tahap</th><th>miliar tahun</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.t0}–${s.t1}</td></tr>`).join('')}
      </table>
      <p>Matahari terbentuk sekitar ${S.age} miliar tahun lalu dari awan gas dan debu yang runtuh, sehingga ia sedikit kurang dari separuh jalan dalam masa hidup sekitar ${S.life} miliar tahun pada <b>deret utama</b>. Saat helium menumpuk di inti, inti perlahan menyusut dan memanas, dan Matahari bertambah terang: Matahari muda hanya memancarkan sekitar ${Math.round(M.YOUNG * 100)}% energi yang dipancarkannya hari ini.</p>
      <p>Dalam sekitar ${S.life - S.age > 5 ? 'five' : F(S.life - S.age)} miliar tahun hidrogen di inti akan habis. Inti akan menyusut dan lapisan luar akan membengkak menjadi <b>raksasa merah</b> dengan jari-jari sekitar ${M.GIANT_R} kali jari-jari sekarang, mendekati orbit Bumi. Inti lalu akan memfusikan helium menjadi karbon dan oksigen untuk sementara. Akhirnya lapisan luar melayang pergi sebagai selubung berpijar (nebula planet), meninggalkan <b>katai putih</b>: inti sekitar ${M.DWARF.mass} massa Matahari, ${M.DWARF.size}, yang perlahan mendingin.</p>
      <p><b>Buktinya.</b> Kita tidak bisa menyaksikan satu bintang hidup selama miliaran tahun. Sebagai gantinya para astronom mengamati ribuan bintang pada tahap berbeda, dan mencocokkannya dengan model yang dibangun dari fisika gas, gravitasi, dan fusi, diperiksa terhadap massa, ukuran, kecerahan Matahari sendiri, dan neutrino dari intinya.</p>`,
    cam: { target: [ST.life, -0.4, 0], az: 0, el: 8, dist: 36 }, lit: 'star', look: {}, scene: 'life',
    fig: "Kehidupan Matahari, skematis",
  },
  {
    kicker: '1.4', title: "Bintang dari setiap massa", sub: "diagram Hertzsprung–Russell",
    body: `
      <p class="lede">Plot bintang menurut suhu permukaan dan luminositas (daya total, dalam Matahari) dan mereka tidak tersebar acak. Kebanyakan jatuh pada sebuah pita, <b>deret utama</b>: bintang yang memfusikan hidrogen di intinya. Plot ini adalah <b>diagram Hertzsprung–Russell (H-R)</b>.</p>
      <p>Suhu berjalan mundur, panas di kiri, dan luminositas berada pada skala tempat setiap garis sepuluh kali garis di bawahnya. Di atas deret utama ada raksasa dan <b>mahaaraksasa</b>, besar dan terang tetapi dingin (Betelgeuse); di bawahnya <b>katai putih</b>, panas tetapi kecil dan redup (Sirius B).</p>
      <p><b>Massa menentukan.</b> Sepanjang deret utama, bintang yang lebih masif lebih panas dan jauh lebih terang. Kaidah praktisnya adalah ${tex.inline(String.raw`L \approx M^{${M.MS.exp}}`)} (dalam Matahari). Umur bintang adalah bahan bakarnya (∝ <i>M</i>) dibagi seberapa cepat ia membakarnya (∝ <i>L</i>):</p>
      <div class="eq">${tex(String.raw`t \approx ${M.MS.lifeSun}\ \text{Gyr} \times \frac{M}{L} = ${M.MS.lifeSun}\ \text{Gyr} \times M^{-2.5}`)}</div>
      <p>(Gyr: semiliar tahun.)</p>
      <table class="data">
        <tr><th>massa (Matahari)</th><th>luminositas (Matahari)</th><th>umur</th></tr>
        ${M.LIFE_EX.map(r => `<tr><td>${r.m}</td><td>${r.L < 10 ? F(r.L, 2) : k(r.L)}</td><td>${r.t >= 1 ? `${F(r.t)} miliar tahun` : `${k(r.t * 1000)} juta thn`}</td></tr>`).join('')}
      </table>
      <p>Bintang bermassa 10 kali Matahari bersinar sekitar ${k(M.lum(10))} kali lebih terang dan hanya bertahan sekitar ${k(M.msLife(10) * 1000)} juta tahun. Katai merah terkecil akan bersinar jauh lebih lama daripada usia alam semesta sejauh ini.</p>
      <p><b>Akhir hidupnya</b> juga bergantung pada massa. Bintang seperti Matahari menjadi katai putih. Bintang di atas sekitar ${M.SN_MIN} massa Matahari berakhir dalam <b>supernova</b>, meninggalkan bintang neutron atau lubang hitam.</p>`,
    cam: { target: [ST.hr, 0.2, 0], az: 0, el: 4, dist: 34 }, lit: 'probe', look: {}, scene: 'hr',
    fig: "Diagram H-R",
  },
  {
    kicker: '1.5', title: "Dari mana unsur-unsur berasal", sub: "dibuat dalam Dentuman Besar, di bintang, dan dalam ledakannya",
    body: `
      <p class="lede">Dentuman Besar hampir hanya membuat hidrogen dan helium, dengan sedikit litium. Hampir setiap unsur lain, karbon dalam tubuhmu, oksigen yang kamu hirup, besi dalam darahmu, dibuat kemudian di dalam bintang: <b>nukleosintesis bintang</b>.</p>
      <p><b>Helium menjadi karbon.</b> Ketika inti bintang kehabisan hidrogen, ia menyusut dan memanas sampai helium dapat berfusi. Tiga inti helium-4 (partikel alfa) bergabung menjadi karbon-12, <b>proses tiga-alfa</b> dalam gambar:</p>
      <div class="eq">${tex(String.raw`3(${M.MASS.He}) - ${M.C12} = ${M.DM3.toFixed(6)}\ \text{u}`)}</div>
      <p>Massa itu menjadi ${M.E3_MEV.toFixed(2)} MeV energi. Menambahkan satu inti helium lagi ke karbon menghasilkan oksigen.</p>
      <p><b>Lapisan.</b> Bintang dengan massa lebih dari sekitar ${M.SN_MIN} kali Matahari melangkah lebih jauh. Setiap kali satu bahan bakar habis, inti menyusut, memanas, dan mulai memfusikan abu tahap sebelumnya, sementara bahan bakar sebelumnya terus terbakar di lapisan di sekelilingnya, seperti lapisan bawang: hidrogen, helium, karbon, oksigen dan neon, silikon, dan di pusat besi.</p>
      <p><b>Mengapa besi adalah akhir.</b> Inti besi dan nikel adalah yang paling erat terikat dari semuanya (sekitar ${M.BIND.Fe56} MeV per nukleon untuk besi-56). Memfusikan inti yang lebih ringan ke arahnya melepaskan energi; memfusikan besi menjadi yang lebih berat memerlukan energi. Tanpa energi tersisa untuk menopangnya, inti besi sekitar ${M.CHANDRA} massa Matahari runtuh dalam kurang dari satu detik dan bintang meledak sebagai <b>supernova</b>.</p>
      <p><b>Lebih berat daripada besi.</b> Unsur di luar besi terbentuk ketika inti menangkap neutron: perlahan dalam bintang raksasa (proses-s), dan cepat dalam supernova dan tumbukan bintang neutron (proses-r), sumber sebagian besar emas, platina, dan uranium di Bumi. Ledakan dan angin bintang menyebarkan semuanya ke angkasa, tempat ia dikumpulkan menjadi bintang dan planet baru.</p>
      <p><b>Buktinya</b> ada pada cahaya bintang: setiap unsur menyerap dan memancarkan rangkaian panjang gelombangnya sendiri, sehingga <b>spektrum</b> bintang menunjukkan penyusunnya. Bintang tua memiliki lebih sedikit unsur berat daripada yang muda seperti Matahari, yang terbentuk dari gas yang sudah diperkaya generasi sebelumnya.</p>`,
    cam: { target: [ST.nucleo + 4.8, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'alpha', look: {}, scene: 'nucleo',
    fig: "Lapisan-lapisan bintang masif",
  },
];

export const PLATES = {
  // 1.1
  core: { text: "Inti Matahari, hingga sekitar seperempat jari-jarinya. Hanya di sini cukup panas dan padat bagi hidrogen untuk berfusi.", facts: () => [['temperature', `${S.core} juta K`], ["massa menjadi energi", `${sci(M.LOSS)} kg/s`]] },
  radiate: { text: "Zona radiatif. Energi bergerak keluar sebagai cahaya, diserap dan dipancarkan kembali ke arah acak, sehingga memerlukan ribuan tahun untuk melintasinya.", facts: () => [['extent', `${S.coreR}–${S.radR} dari jari-jari`]] },
  convect: { text: "Zona konvektif. Gas yang dipanaskan dari bawah naik, melepaskan panasnya di permukaan, dan tenggelam lagi, dalam sel yang tampak di permukaan sebagai granula.", facts: () => [['surface', `${k(S.surface)} K`]] },
  photon: { text: "Lintasan satu foton, digambar jauh lebih pendek daripada yang sebenarnya: jalan acak keluar dari inti, lalu naik bersama konveksi, lalu 8 menit menuju Bumi.", facts: () => [["Matahari ke Bumi", `${F(M.LIGHT_S / 60)} minutes`]] },
  fuse: { text: "Reaksi bersih rantai proton–proton: empat proton menjadi satu inti helium-4 (dua proton, dua neutron), dan massa yang hilang dilepaskan sebagai energi.", facts: () => [["massa yang hilang", pct(M.DM_FRAC)], ["energi per He", `${F(M.E_MEV)} MeV`]] },
  // 1.2
  sunball: { text: "Matahari memancar sama rata ke segala arah, sehingga daya totalnya tersebar pada bola di sekelilingnya.", facts: () => [['luminosity', `${sci(S.L)} W`]] },
  squares: { text: "Cahaya yang sama melintasi 1 persegi pada d, 4 pada 2d, dan 9 pada 3d: energi per persegi berkurang sebagai 1/d².", facts: () => [["pada 2d", '1/4'], ["pada 3d", '1/9']] },
  light: { text: "Cahaya mempertahankan energinya saat merambat; ia hanya menyebar pada area yang lebih besar.", facts: () => [["di Bumi", `${k(M.SOLAR)} W/m²`]] },
  // 1.3
  timeline: { text: "Kehidupan Matahari dalam miliar tahun, dari awan yang runtuh hingga katai putih yang mendingin.", facts: () => [["umur hari ini", `${S.age} miliar tahun`]] },
  proto: { text: "Protobintang: awan gas dan debu yang runtuh oleh gravitasi, memanas saat menyusut, hingga intinya mencapai jutaan kelvin dan fusi dimulai.", facts: () => [] },
  main: { text: "Deret utama: hidrogen berfusi stabil di inti. Ini sebagian besar kehidupan bintang.", facts: () => [['length', `sekitar ${S.life} miliar tahun`]] },
  giant: { text: "Raksasa merah: dengan hidrogen inti habis, inti menyusut dan lapisan luar membengkak serta mendingin.", facts: () => [['radius', `sekitar ${M.GIANT_R} × hari ini`]] },
  dwarf: { text: "Katai putih: inti yang tersisa, tidak lagi berfusi, berpijar hanya dari panas tersimpan.", facts: () => [['mass', `sekitar ${M.DWARF.mass} Matahari`]] },
  today: { text: "Tempat Matahari sekarang.", facts: () => [['age', `${S.age} miliar tahun`]] },
  star: { text: "Ukuran Matahari sepanjang hidupnya, skematis: raksasa merah digambar jauh lebih kecil daripada yang akan terjadi.", facts: () => [] },
  // 1.4
  mainseq: { text: "Bintang yang memfusikan hidrogen di intinya terletak di sepanjang pita ini, dari katai merah dingin dan redup (kanan bawah) hingga bintang biru panas dan terang (kiri atas).", facts: () => [["kaidah praktis", "L ≈ M^3.5"]] },
  stars: { text: "Enam bintang nyata, dengan nilai katalog yang dibulatkan.", facts: () => M.STARS.map(s => [s.name, `${k(s.T)} K, ${s.L < 1 ? s.L : k(s.L)} L☉`]) },
  probe: { text: "Bintang deret utama dengan massa yang ditunjukkan: bintang yang lebih berat lebih panas, jauh lebih terang, dan jauh lebih singkat hidupnya.", facts: s => { const m = M.hrM(s.c); return [['mass', `${F(m, 2)} Matahari`], ['luminosity', `${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} Matahari`], ['lifetime', `${F(M.msLife(m), M.msLife(m) < 1 ? 3 : 1)} miliar tahun`]]; } },
  // 1.5
  ...Object.fromEntries(M.SHELLS.map(s => [s.key, { text: `Lapisan ${s.name}, ${s.key === 'sFe' ? "inti" : 'fusing'}: ${s.fuses}.`, facts: () => [['element', s.el]] }])),
  alpha: { text: "Tiga inti helium-4 membentuk satu inti karbon-12; massa yang hilang dilepaskan sebagai energi.", facts: () => [["massa yang hilang", `${M.DM3.toFixed(6)} u`], ['energy', `${M.E3_MEV.toFixed(2)} MeV`]] },
};
