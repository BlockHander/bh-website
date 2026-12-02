// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 1,300
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SEASON_EX, R = M.RAIN, H = M.HORIZONS;
const lat = d => `${F(Math.abs(d), 1)}° ${d >= 0 ? 'N' : 'S'}`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sistem Bumi dan sumber daya", sub: "batuan, tanah, udara, dan air yang membentuk di mana kehidupan dapat hidup",
    body: `
      <p class="lede">Permukaan Bumi dibentuk oleh sistem yang memindahkan materi dan energi: lempeng yang membawa benua, tanah yang terbentuk dan terkikis, udara yang berputar dalam sel-sel besar, air yang mengalir melalui daerah aliran sungai, dan sinar matahari yang tiba dengan sudut yang berubah.</p>
      <p>Globe pada gambar menunjukkan salah satunya. Sinar matahari memanaskan khatulistiwa paling banyak, sehingga udara hangat naik di sana, mengalir ke arah kutub di ketinggian dan turun dekat 30°; rotasi Bumi membelokkan udara yang kembali di sepanjang permukaan menjadi angin pasat (biru). Tiga sel seperti itu di setiap belahan bumi menentukan di mana hujan turun dan di mana gurun berada.</p>
      <p>Bab ini dimulai dari Bumi padat, dengan tektonik lempeng dan tanah yang terbentuk di atasnya, naik melalui lapisan atmosfer dan anginnya, mengikuti air melalui daerah aliran sungai, dan berakhir pada pola iklim yang dihasilkan sistem-sistem ini: musim, bayangan hujan, dan ayunan El Niño dan La Niña.</p>`,
    cam: { target: [ST.winds + 0.4, 0, 0], az: -14, el: 12, dist: 27 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Sel-sel sirkulasi Bumi",
  },
  {
    kicker: '4.1', title: "Tektonik lempeng", sub: "tempat lempeng bertemu: punggungan, palung, sesar",
    body: `
      <p class="lede">Kulit luar Bumi yang kaku, <b>litosfer</b>, terpecah menjadi lempeng yang bergerak beberapa sentimeter per tahun di atas <b>astenosfer</b> di bawahnya yang panas dan mengalir perlahan, digerakkan oleh konveksi di mantel dan oleh tarikan lempeng yang tenggelam.</p>
      <p>Apa yang terjadi di batas lempeng bergantung pada bagaimana kedua lempeng bergerak.</p>
      <table class="data">
        <tr><th>batas</th><th>gerakan</th><th>apa yang terbentuk</th></tr>
        <tr><td>divergen</td><td>saling menjauh</td><td>punggungan tengah samudra dan pemekaran dasar laut, lembah retakan; gunung berapi, gempa bumi</td></tr>
        <tr><td>konvergen</td><td>saling mendekat</td><td>zona subduksi dengan palung dan gunung berapi, busur kepulauan, atau pegunungan</td></tr>
        <tr><td>transform</td><td>saling bergeser</td><td>sesar dan gempa bumi, seperti Sesar San Andreas</td></tr>
      </table>
      <p><b>Gambar.</b> Di <b>punggungan tengah samudra</b> (kiri) lempeng saling menjauh dan magma (merah) naik mengisi celah, membentuk dasar laut baru. Saat batuan mendingin, ia merekam medan magnet Bumi, yang telah berbalik berkali-kali, sehingga dasar laut membawa <b>garis-garis magnet</b> yang sepadan di kedua sisi punggungan. Di kanan, lempeng samudra yang padat bertemu benua yang tebal dan ringan dan tenggelam di bawahnya: <b>subduksi</b>. <b>Palung</b> laut dalam menandai tempat ia turun, gempa bumi bermula semakin dalam di sepanjang lempeng yang tenggelam, dan air yang terdorong keluar darinya melelehkan mantel di atasnya, menyuplai rangkaian gunung berapi seperti Andes.</p>
      <p>Di tempat dua lempeng samudra bertemu, subduksi membangun <b>busur kepulauan</b> vulkanik (Jepang, Aleut). Di tempat dua benua bertabrakan, tidak ada yang tenggelam dan kerak melipat menjadi pegunungan (Himalaya). <b>Titik panas</b>, gumpalan mantel panas di bawah tengah lempeng, membentuk rantai pulau vulkanik seperti Hawaii. Sebagian besar gunung berapi dan gempa bumi besar di dunia mengelilingi Pasifik di sepanjang zona subduksinya: <b>Cincin Api</b>.</p>
      <p><b>Seberapa cepat?</b> Atlantik melebar sekitar ${M.SPREAD.rate} cm per tahun di Punggungan Tengah Atlantik. Dasar laut yang berjarak ${k(M.AGE_EX.km)} km dari punggungan, terbawa menjauh dengan ${M.SPREAD.rate} cm per tahun, berumur</p>
      <div class="eq">${tex(String.raw`t = \frac{${k(M.AGE_EX.km)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.SPREAD.rate}\ \text{cm/yr}} = ${M.ageMyr(M.AGE_EX.km)} \times 10^6\ \text{years old}`)}</div>
      <p>Pada gambar, palung berjarak ${k(M.RIDGE_KM)} km dari punggungan, sehingga dasar laut yang tenggelam di sana berumur sekitar ${M.TRENCH_AGE} juta tahun.</p>`,
    cam: { target: [ST.plates - 0.2, -2.2, 0], az: 16, el: 12, dist: 42 }, lit: 'ocean', look: {}, scene: 'plates',
    fig: "Sebuah punggungan dan zona subduksi",
  },
  {
    kicker: '4.2', title: "Pembentukan dan erosi tanah", sub: "horizon yang dibangun perlahan, hilang dengan cepat",
    body: `
      <p class="lede">Tanah adalah campuran batuan lapuk, bahan organik, air, dan udara. Tanah terbentuk di tempat <b>bahan induk</b>, batuan dasar atau sedimen di bawahnya, lapuk dan bahan organik ditambahkan dari makhluk hidup.</p>
      <p><b>Pelapukan</b> memecah batuan. Pelapukan dapat bersifat fisik (es memuai di retakan, akar mencungkil), kimia (hujan asam, asam karbonat melarutkan batu gamping, oksidasi) atau biologis (lumut kerak, hewan penggali). Lima faktor menentukan jenis tanah yang terbentuk: bahan induk, iklim, organisme, <b>topografi</b> (kemiringan), dan waktu.</p>
      <p><b>Gambar</b> adalah profil tanah yang khas. Lapisannya, yaitu <b>horizon</b>, terbentuk saat air membawa material ke bawah:</p>
      <table class="data">
        <tr><th>horizon</th><th>kedalaman (cm)</th><th>apa itu</th></tr>
        ${H.map(h => `<tr><td>${h.name.replace(' horizon', '')}</td><td>${h.top}–${h.bot}</td><td>${h.what}</td></tr>`).join('')}
      </table>
      <p>Tanah terbentuk perlahan: bisa memakan waktu hingga ${k(M.FORM.years)} tahun untuk membentuk ${M.FORM.cm} cm tanah lapisan atas. Tanah dapat hilang jauh lebih cepat.</p>
      <p><b>Erosi</b> adalah terkikisnya tanah oleh air dan angin, yang mengendapkannya di tempat lain, sering sebagai sedimen di sungai. Pada separuh gambar yang berumput, hujan meresap (biru) dan akar menahan tanah; pada separuh yang gundul, hujan mengalir di permukaan dan membawa tanah lapisan atas (merah) ke sungai. Pengolahan tanah, penggembalaan berlebihan, deforestasi, dan konstruksi semuanya membuat tanah terbuka. Penahan angin, pembajakan menurut kontur, terasering, pertanian tanpa olah tanah, dan menjaga tanaman penutup tanah semuanya memperlambat erosi.</p>
      <p><b>Contoh</b> (laju hipotetis). Satu hektare tanah lapisan atas sedalam 1 cm, dengan massa jenis curah ${M.EROSION.density} g/cm³, bermassa</p>
      <div class="eq">${tex(String.raw`10^8\ \text{cm}^2 \times 1\ \text{cm} \times ${M.EROSION.density}\ \text{g/cm}^3 = ${M.EROSION.density} \times 10^8\ \text{g} = ${M.T_PER_CM}\ \text{t}`)}</div>
      <p>Tanah gundul yang kehilangan ${M.EROSION.bare} t/ha per tahun kehilangan sentimeter itu dalam ${M.YEARS_PER_CM.bare} tahun; dengan penutup rumput, yang kehilangan ${M.EROSION.grass} t/ha per tahun, dibutuhkan ${M.YEARS_PER_CM.grass} tahun.</p>`,
    cam: { target: [ST.soil + 0.6, -1.4, 0], az: 24, el: 18, dist: 30 }, lit: 'erosion', look: {}, scene: 'soil',
    fig: "Profil tanah",
  },
  {
    kicker: '4.3', title: "Komposisi dan sifat tanah", sub: "segitiga tekstur, air, dan kesuburan",
    body: `
      <p class="lede">Bagian mineral tanah adalah campuran tiga ukuran partikel. Perbandingannya, yaitu <b>tekstur</b> tanah, menentukan berapa banyak air yang ditahan, secepat apa air mengalir melaluinya, dan sebaik apa ia memberi makan tumbuhan.</p>
      <table class="data">
        <tr><th>partikel</th><th>diameter (mm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p><b>Segitiga tekstur tanah</b> memungkinkan kamu mengenali dan membandingkan jenis tanah dari persentase lempung, debu, dan pasirnya. Sebuah tanah adalah satu titik: baca lempung lurus ke sisi kiri, debu naik sepanjang garis sejajar sisi kiri ke sisi kanan, dan pasir turun sepanjang garis sejajar sisi kanan ke dasar. Ketiganya selalu berjumlah 100%. Titik pada gambar menjelajahi segitiga itu; toples di sampingnya menunjukkan sampel yang sama yang mengendap dalam air, pasir di dasar (ia tenggelam lebih dulu), lalu debu, lalu lempung.</p>
      <p>Tanah dengan ${M.TOUR[0][0]}% pasir, ${M.TOUR[0][1]}% debu, dan ${M.TOUR[0][2]}% lempung termasuk <b>${M.texture(...M.TOUR[0])}</b>. <b>Lempung berpasir (loam)</b> adalah campuran lempung, debu, dan pasir yang dapat menopang berbagai tanaman.</p>
      <p><b>Air.</b> <b>Porositas</b> adalah bagian volume tanah yang berupa ruang pori; <b>permeabilitas</b> adalah seberapa mudah air bergerak melalui pori itu. Tanah berpasir memiliki pori besar: air meresap dan mengalir cepat, sehingga hanya sedikit yang tertahan untuk tumbuhan dan nutrien hilang karena pelindian. Lempung memiliki pori yang sangat kecil: ia mengalirkan air lambat, menahan air dengan kuat, dan dapat tergenang. Loam menyeimbangkan keduanya. Tanah dengan lebih banyak bahan organik menahan lebih banyak air.</p>
      <p><b>Kesuburan</b> adalah kemampuan tanah menopang pertumbuhan tumbuhan. Partikel lempung dan humus membawa muatan negatif yang menahan kation nutrien seperti K<sup>+</sup>, Ca<sup>2+</sup>, dan Mg<sup>2+</sup> (<b>pertukaran kation</b>), sehingga tanah kaya lempung dan organik cenderung subur. Erosi, pelindian, dan panen tanaman menghabiskan nutrien. Uji tanah mengukur pH, nitrat, fosfat, dan kalium, seberapa cepat air merembes, dan berapa banyak air yang ditahan tanah.</p>`,
    cam: { target: [ST.texture + 0.5, -0.5, 0], az: 0, el: 4, dist: 36 }, lit: 'sample', look: {}, scene: 'texture',
    fig: "Segitiga tekstur tanah",
  },
  {
    kicker: '4.4', title: "Atmosfer Bumi", sub: "gas dan lapisannya",
    body: `
      <p class="lede">Atmosfer adalah lapisan gas tipis yang ditahan oleh gravitasi. Udara kering terdiri dari ${M.AIR[0][2]}% nitrogen, ${M.AIR[1][2]}% oksigen, dan ${M.AIR[2][2]}% argon menurut volume, dengan karbon dioksida sekitar ${M.CO2_PPM} bagian per juta (0.04%). Uap air bervariasi dari hampir tidak ada sampai sekitar 4%.</p>
      <p>Lapisannya dinamai menurut bagaimana suhu berubah terhadap ketinggian (kurva hitam):</p>
      <table class="data">
        <tr><th>lapisan</th><th>ketinggian (km)</th><th>suhu</th><th>apa yang terjadi di sana</th></tr>
        <tr><td>troposfer</td><td>0–${M.LAYERS[0].hi}</td><td>turun seiring ketinggian</td><td>cuaca; sebagian besar massa udara dan hampir semua uap airnya</td></tr>
        <tr><td>stratosfer</td><td>${M.LAYERS[1].lo}–${M.LAYERS[1].hi}</td><td>naik seiring ketinggian</td><td>lapisan ozon menyerap cahaya ultraviolet</td></tr>
        <tr><td>mesosfer</td><td>${M.LAYERS[2].lo}–${M.LAYERS[2].hi}</td><td>turun seiring ketinggian</td><td>lapisan terdingin; meteor terbakar habis</td></tr>
        <tr><td>termosfer</td><td>di atas ${M.LAYERS[3].lo}</td><td>naik seiring ketinggian</td><td>menyerap sinar-X dan ultraviolet jauh; aurora</td></tr>
      </table>
      <p>Di atas termosfer, <b>eksosfer</b> yang tipis memudar ke angkasa. Batas-batasnya bervariasi: troposfer lebih tebal di atas khatulistiwa daripada di atas kutub.</p>
      <p><b>Mengapa berzigzag?</b> Troposfer dipanaskan dari bawah, oleh tanah, sehingga mendingin ke atas, sekitar ${M.LAPSE} °C per km pada atmosfer standar. Di stratosfer, ozon (O<sub>3</sub>, ${M.OZONE.lo}–${M.OZONE.hi} km, biru) menyerap cahaya ultraviolet dan menghangatkan udara, sehingga suhu naik lagi. Mesosfer hanya memiliki sedikit yang dapat menyerap sinar matahari dan mendingin ke atas. Di termosfer, sedikit molekul yang ada menyerap radiasi Matahari yang paling berenergi dan mencapai suhu yang sangat tinggi.</p>
      <p>Lapisan ozon melindungi kehidupan dari radiasi ultraviolet yang merusak DNA. Gas rumah kaca di troposfer, uap air, CO<sub>2</sub>, metana, dan lainnya, menjaga permukaan Bumi cukup hangat untuk kehidupan.</p>`,
    cam: { target: [ST.atmos - 0.4, -0.1, 0], az: 0, el: 4, dist: 46 }, lit: 'tcurve', look: {}, scene: 'atmos',
    fig: "Suhu menembus atmosfer",
  },
  {
    kicker: '4.5', title: "Pola angin global", sub: "pemanasan yang tidak merata dan Bumi yang berputar",
    body: `
      <p class="lede">Angin global bermula dari sinar matahari. Intensitasnya paling tinggi di khatulistiwa, sehingga udara di sana dipanaskan paling banyak, menjadi kurang padat dan naik; udara di kutub dingin dan padat serta turun. Udara mengalir dari tekanan tinggi ke rendah untuk menyamakan perbedaan itu.</p>
      <p><b>Tiga sel di setiap belahan bumi.</b> Di khatulistiwa udara hangat dan lembap naik, mendingin, dan menjatuhkan airnya sebagai hujan lebat: hutan hujan tropis. Di ketinggian, udara mengalir ke arah kutub dan turun dekat 30° LU dan LS sebagai udara kering, sehingga banyak gurun besar dunia terletak dekat 30° (Sahara, Arab, Australia). Putaran ini adalah <b>sel Hadley</b> (merah). Dekat 60° udara naik lagi, membawa hujan, dan di kutub udara turun: <b>sel kutub</b>. Di antara keduanya <b>sel Ferrel</b> berputar ke arah lain.</p>
      <p><b>Efek Coriolis.</b> Bumi berputar ke timur, sehingga udara yang bergerak melintasi permukaannya dibelokkan ke kanan di Belahan Bumi Utara dan ke kiri di Belahan Bumi Selatan. Udara yang kembali ke khatulistiwa di sepanjang permukaan dibelokkan menjadi <b>angin pasat</b>, yang bertiup dari timur laut (di selatan khatulistiwa, tenggara). Udara yang mengalir ke arah kutub antara 30° dan 60° menjadi <b>angin barat</b>; udara yang meninggalkan kutub menjadi <b>angin timur kutub</b>.</p>
      <table class="data">
        <tr><th>lintang</th><th>angin permukaan</th><th>udara</th><th>iklim</th></tr>
        <tr><td>0°</td><td>tenang (doldrum)</td><td>naik</td><td>basah</td></tr>
        <tr><td>0–30°</td><td>angin pasat</td><td></td><td></td></tr>
        <tr><td>30°</td><td>tenang</td><td>turun</td><td>kering</td></tr>
        <tr><td>30–60°</td><td>angin barat</td><td></td><td></td></tr>
        <tr><td>60°</td><td></td><td>naik</td><td>basah</td></tr>
        <tr><td>60–90°</td><td>angin timur kutub</td><td></td><td></td></tr>
      </table>
      <p>Angin-angin ini membawa panas dari daerah tropis ke arah kutub, menggerakkan arus laut permukaan, dan menentukan di mana hujan turun, sehingga membentuk pola bioma.</p>`,
    cam: { target: [ST.winds + 0.9, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Sel-sel sirkulasi atmosfer",
  },
  {
    kicker: '4.6', title: "Daerah aliran sungai", sub: "semua daratan yang mengalir ke satu tempat",
    body: `
      <p class="lede"><b>Daerah aliran sungai (DAS)</b> adalah semua daratan yang mengalir ke satu badan air: kali, sungai, danau, atau teluk. Tepinya adalah <b>pemisah</b>, puncak punggungan tempat hujan yang turun di satu sisi mengalir ke satu muara dan hujan di sisi lain ke muara yang lain.</p>
      <p><b>Gambar.</b> Tetesan hujan mengikuti jalan menurun yang paling curam. Setiap tetes di dalam pemisah merah berakhir di sungai dan keluar melalui danau di muara; tetes yang jatuh tepat di luar pemisah mengalir ke DAS berikutnya.</p>
      <p>DAS bersarang: yang kecil mengalir ke yang lebih besar. DAS Teluk Chesapeake mencakup sekitar ${k(M.CHESAPEAKE.mi2)} mil persegi di enam negara bagian dan Washington, D.C.</p>
      <p><b>Apa yang membentuk DAS.</b> Luas, panjang, dan kemiringannya, tanahnya, dan vegetasinya menentukan secepat apa air mencapai sungai. Tanah yang curam, gundul, atau beraspal mengalirkan air dengan cepat sebagai limpasan, bersama sedimen dan polutan; hutan dan lahan basah memperlambatnya, menyaringnya, dan membiarkannya meresap untuk mengisi ulang air tanah.</p>
      <p><b>Kegiatan manusia di mana pun dalam DAS sampai ke muaranya.</b> Pupuk dan pupuk kandang dari pertanian membawa nitrogen dan fosfor ke hilir (menyuburkan ledakan alga di teluk); membuka hutan dan mengaspal lahan untuk kota menambah sedimen dan membuat puncak banjir lebih tinggi dan lebih cepat; pertambangan dan industri menambah logam beracun.</p>
      <p><b>Contoh</b> (hipotetis). Hujan ${F(M.STORM.cm)} cm turun di DAS seluas ${M.STORM.km2} km²:</p>
      <div class="eq">${tex(String.raw`${M.STORM.km2}\ \text{km}^2 \times 10^6\ \tfrac{\text{m}^2}{\text{km}^2} \times ${M.STORM.cm / 100}\ \text{m} = ${k(M.STORM_M3)}\ \text{m}^3`)}</div>
      <p>Jika ${pct(M.STORM.runoff)} menjadi limpasan dan bukan meresap, ${k(M.STORM_RUNOFF)} m³ mencapai sungai.</p>`,
    cam: { target: [ST.shed, 0.3, 0.4], az: 12, el: 36, dist: 34 }, lit: 'divide', look: {}, scene: 'shed',
    fig: "Sebuah DAS dan pemisahnya",
  },
  {
    kicker: '4.7', title: "Radiasi matahari dan musim di Bumi", sub: "sudut cahaya, dan kemiringan sumbu",
    body: `
      <p class="lede"><b>Insolasi</b> adalah radiasi matahari yang mencapai permukaan Bumi. Insolasi paling kuat di tempat Matahari berada tinggi di atas kepala, dan lebih lemah ke arah kutub.</p>
      <p><b>Sudut.</b> Berkas sinar matahari yang menumbuk tanah tegak lurus menyinari bercak terkecil. Ketika Matahari lebih rendah, berkas yang sama menyebar di atas bercak yang lebih besar (sisipan), dan melewati lebih banyak atmosfer dalam perjalanannya. Energi per meter persegi turun sebanding dengan sinus tinggi Matahari. Di puncak atmosfer, tegak lurus, sinar matahari menyampaikan sekitar ${k(M.SOLAR)} W/m².</p>
      <p><b>Musim.</b> Sumbu Bumi miring ${M.TILT}° dan terus menunjuk ke arah yang sama di ruang angkasa saat Bumi mengorbit Matahari (sumbu merah). Sekitar titik balik Matahari Juni, Belahan Bumi Utara condong ke Matahari: Matahari berdiri tinggi pada tengah hari, hari panjang, dan di sana musim panas sedangkan di selatan musim dingin. Enam bulan kemudian selatan condong ke Matahari. Pada ekuinoks tidak ada yang condong, dan Matahari berada tepat di atas khatulistiwa.</p>
      <p>Tinggi Matahari tengah hari pada lintang <i>φ</i>, ketika Matahari tepat di atas kepala pada lintang <i>δ</i>, adalah 90° − |<i>φ</i> − <i>δ</i>|. Pada ${M.SUN.lat}° LU:</p>
      <table class="data">
        <tr><th>tanggal</th><th>Matahari di atas kepala pada</th><th>tinggi Matahari tengah hari</th><th>energi per m² tanah</th></tr>
        ${S.map(x => `<tr><td>${x.n}</td><td>${x.d ? lat(x.d) : "0° (khatulistiwa)"}</td><td>${F(x.e)}°</td><td>${pct(x.i)} dari tegak lurus</td></tr>`).join('')}
      </table>
      <p>Jarak tidak menyebabkan musim: Bumi paling dekat dengan Matahari pada awal Januari (sekitar ${M.ORBIT.peri} juta km) dan paling jauh pada awal Juli (sekitar ${M.ORBIT.aph} juta km), saat musim dingin dan musim panas di utara.</p>`,
    cam: { target: [ST.sun + 4.6, -0.2, 0], az: 0, el: 30, dist: 54 }, lit: 'axis', look: {}, scene: 'sun',
    fig: "Musim",
  },
  {
    kicker: '4.8', title: "Geografi dan iklim Bumi", sub: "pegunungan, samudra, dan bayangan hujan",
    body: `
      <p class="lede"><b>Cuaca</b> adalah keadaan atmosfer selama jam dan hari; <b>iklim</b> adalah pola jangka panjang suhu dan presipitasinya. Iklim bergantung pada lintang, angin global, arus laut, jarak dari laut, ketinggian, dan bentang alam.</p>
      <p><b>Bayangan hujan.</b> Udara lembap dari samudra, yang terdorong ke pegunungan, dipaksa naik di sisi <b>hadap angin</b>. Udara yang naik memuai dan mendingin; ketika mendingin sampai titik embunnya, uap airnya mengembun menjadi awan dan jatuh sebagai hujan atau salju. Setelah kehilangan kelembapannya, udara turun di sisi <b>bawah angin</b>, termampatkan, dan menghangat, sehingga daratan di baliknya kering: gurun dalam bayangan hujan pegunungan, seperti Great Basin di timur Sierra Nevada, atau stepa Patagonia di timur Andes.</p>
      <p><b>Gambar</b> memakai laju yang khas: udara tak jenuh mendingin sekitar ${R.dry} °C per km saat naik; begitu awan terbentuk, kondensasi melepaskan panas dan udara hanya mendingin sekitar ${R.wet} °C per km. Udara bersuhu ${R.T0} °C di permukaan laut mencapai dasar awan pada ${R.base} km:</p>
      <div class="eq">${tex(String.raw`${R.T0} - ${R.dry}(${R.base}) - ${R.wet}(${R.peak - R.base}) = ${F(M.SUMMIT_T, 0)}\ ^\circ\text{C at the ${R.peak} km summit}`)}</div>
      <p>Saat turun dalam keadaan kering, udara menghangat ${R.dry} °C per km sepanjang jalan turun: ${F(M.SUMMIT_T, 0)} + ${R.dry * R.peak} = ${M.LEE_T} °C kembali di permukaan laut, lebih hangat dan jauh lebih kering daripada saat memulai.</p>
      <p><b>Samudra.</b> Air memiliki kalor jenis yang tinggi, sekitar ${M.HEAT.water} J/(g·°C) dibandingkan sekitar ${M.HEAT.soil} untuk tanah kering, sehingga menghangat dan mendingin lambat: pantai memiliki musim panas dan musim dingin yang lebih sejuk daripada pedalaman benua pada lintang yang sama. Arus laut juga memindahkan panas: Arus Teluk (Gulf Stream) membawa air hangat ke utara dan menjaga Eropa barat tetap sejuk untuk lintangnya.</p>
      <p><b>Ketinggian.</b> Udara mendingin seiring ketinggian, sehingga iklim pegunungan lebih sejuk daripada dataran rendah di sekitarnya.</p>`,
    cam: { target: [ST.shadow, 1.0, 0], az: 8, el: 10, dist: 42 }, lit: 'parcel', look: {}, scene: 'shadow',
    fig: "Sebuah bayangan hujan",
  },
  {
    kicker: '4.9', title: "El Niño dan La Niña", sub: "ayunan Pasifik, dan cuaca dunia",
    body: `
      <p class="lede"><b>El Niño–Osilasi Selatan</b> (ENSO) adalah siklus alami Pasifik tropis: setiap 2 sampai 7 tahun angin dan air permukaannya berayun dari satu pola ke pola lain, dan cuaca di seluruh dunia berubah bersamanya.</p>
      <p><b>Tahun normal (netral).</b> Angin pasat bertiup dari timur ke barat sepanjang khatulistiwa dan menumpuk air permukaan hangat di Pasifik barat, dekat Indonesia dan Australia. Di sana batas antara air permukaan hangat dan air dalam yang dingin, yaitu <b>termoklin</b>, berada sekitar ${M.WEST_M} m ke bawah; di lepas Amerika Selatan kedalamannya hanya sekitar ${M.EAST_M} m. Di lepas Peru, saat angin mendorong air permukaan menjauh, air dingin yang kaya nutrien <b>naik</b> dari bawah (upwelling) dan menopang sebagian perikanan terkaya di Bumi. Air hangat di barat menyuplai udara yang naik dan hujan lebat.</p>
      <p><b>El Niño.</b> Angin pasat melemah, atau bahkan berbalik. Air hangat menyebar ke timur melintasi Pasifik dan termoklin mendatar, sehingga upwelling di lepas Amerika Selatan hanya membawa naik air hangat. Perikanan runtuh; Peru dan Ekuador dilanda banjir; Indonesia dan Australia mengalami kekeringan dan kebakaran hutan; Amerika Serikat bagian selatan cenderung mengalami musim dingin yang lebih basah. Suhu rata-rata global naik untuk sementara.</p>
      <p><b>La Niña</b> adalah kebalikannya: angin pasat yang lebih kuat, air lebih dingin dan upwelling lebih banyak di timur, hujan lebih lebat di barat, dan sering kekeringan di seluruh Amerika Serikat bagian selatan.</p>
      <p>NOAA menyatakan kondisi El Niño ketika suhu permukaan laut di Pasifik khatulistiwa tengah (wilayah Niño 3.4) setidaknya ${M.ENSO.thr} °C di atas rata-rata, dan La Niña ketika setidaknya ${M.ENSO.thr} °C di bawahnya. Gambar berputar melalui netral, El Niño, netral, dan La Niña.</p>`,
    cam: { target: [ST.enso + 0.5, -0.4, 0], az: 12, el: 12, dist: 42 }, lit: 'warm', look: {}, scene: 'enso',
    fig: "Pasifik khatulistiwa",
  },
];

const samp = s => M.pctRound(M.sample(s.c));
const day = s => M.dayOf(s.c);
export const PLATES = {
  // 4.1
  ocean: { text: "Litosfer samudra: basal yang dibentuk di punggungan, makin tua dan makin dingin (dan makin dalam) semakin jauh ia berpindah. Di palung ia cukup padat untuk tenggelam ke mantel.", facts: () => [["punggungan ke palung", `${k(M.RIDGE_KM)} km`], ["umur di palung", `${M.TRENCH_AGE} juta tahun`]] },
  west: { text: "Lempeng di sisi seberang punggungan, bergerak menjauh dengan laju yang sama. Garis-garis magnetnya menjadi cerminan dari garis-garis di sisi dekat.", facts: () => [['spreading', `${M.SPREAD.rate} cm/yr`]] },
  cont: { text: "Kerak benua lebih tebal dan kurang padat daripada kerak samudra, sehingga di tempat keduanya bertemu lempeng samudra tenggelam di bawahnya. Lelehan yang naik dari lempeng itu membangun gunung berapi di tepi benua.", facts: () => [] },
  mantle: { text: "Astenosfer: batuan padat yang cukup panas untuk mengalir sangat lambat. Konveksi di sini membawa panas keluar dari Bumi dan menggerakkan lempeng di atasnya.", facts: () => [] },
  sea: { text: "Laut di atas lempeng. Laut paling dangkal di atas punggungan yang muda dan hangat dan paling dalam di palung.", facts: () => [] },
  ridge: { text: "Batas divergen. Magma naik ke celah saat lempeng berpisah dan mendingin menjadi dasar laut baru, merekam medan magnet pada masanya.", facts: () => [['type', 'divergent']] },
  melt: { text: "Air yang terperas dari lempeng yang tenggelam menurunkan titik leleh mantel di atasnya. Magma naik menyuplai gunung berapi.", facts: () => [['type', 'convergent']] },
  quakes: { text: "Gempa bumi terjadi di tempat lempeng saling bergesekan, makin dalam di sepanjang lempeng yang tenggelam.", facts: () => [] },
  motion: { text: "Lempeng bergerak beberapa sentimeter per tahun: lambat, tetapi selama jutaan tahun cukup untuk membuka dan menutup samudra.", facts: () => [['example', `${k(M.AGE_EX.km)} km dalam ${M.ageMyr(M.AGE_EX.km)} juta tahun`]] },
  // 4.2
  ...Object.fromEntries(H.map(h => [h.key, { text: `${h.name}: ${h.what}.`, facts: () => [['depth', `${h.top}–${h.bot} cm`]] }])),
  grass: { text: "Tutupan tumbuhan melindungi tanah: daun memecah benturan tetesan hujan, akar mengikat tanah, dan materi tumbuhan mati menambah humus.", facts: () => [["erosi, berumput", `${M.EROSION.grass} t/ha/yr`]] },
  rain: { text: "Hujan meresap ke dalam tanah atau mengalir di permukaannya. Tanah gundul, padat, atau beraspal mengalirkan lebih banyak sebagai limpasan.", facts: () => [] },
  infil: { text: "Air yang meresap ke bawah membawa mineral terlarut dan lempung halus keluar dari horizon atas (pelindian) dan mengendapkannya di horizon B.", facts: () => [] },
  erosion: { text: "Tanah lapisan atas yang terbawa limpasan dari tanah gundul. Horizon A, lapisan paling subur, hilang lebih dulu.", facts: () => [["tanah gundul", `${M.EROSION.bare} t/ha/yr`], ["1 cm tanah lapisan atas hilang dalam", `${M.YEARS_PER_CM.bare} years`]] },
  stream: { text: "Tanah yang terkikis menjadi sedimen: ia mengeruhkan air, mengubur kerikil tempat ikan bertelur, dan membawa nutrien serta pestisida bersamanya.", facts: () => [] },
  // 4.3
  triangle: { text: "Segitiga tekstur tanah USDA. Setiap sisi adalah satu ukuran partikel dari 0 sampai 100%; setiap titik di dalamnya adalah satu campuran dari ketiganya.", facts: () => [] },
  classes: { text: "Dua belas kelas tekstur, dari pasir sampai lempung. Loam berada di tengah: campuran pasir, debu, dan lempung.", facts: () => [] },
  sample: { text: "Titik sampel. Baca lempung lurus ke sisi kiri, debu sepanjang garis sejajar sisi kiri, dan pasir sepanjang garis sejajar sisi kanan.", facts: s => { const [a, b, c] = samp(s); return [['sand', `${a}%`], ['silt', `${b}%`], ['clay', `${c}%`], ['class', M.texture(a, b, c)]]; } },
  jar: { text: "Uji toples: kocok tanah dalam air lalu biarkan mengendap. Pasir tenggelam dalam sekitar satu menit, debu dalam hitungan jam, lempung bisa memakan waktu sehari atau lebih.", facts: () => [] },
  sandL: { text: "Pasir: butir terbesar, 0.05 sampai 2 mm. Pori besar: air mengalir cepat dan sedikit nutrien yang tertahan.", facts: s => [['share', `${samp(s)[0]}%`]] },
  siltL: { text: "Debu: 0.002 sampai 0.05 mm, di antara pasir dan lempung dalam setiap sifat.", facts: s => [['share', `${samp(s)[1]}%`]] },
  clayL: { text: "Lempung: di bawah 0.002 mm. Pori yang kecil menahan air dengan kuat dan mengalirkan lambat; permukaan bermuatan menahan kation nutrien.", facts: s => [['share', `${samp(s)[2]}%`]] },
  // 4.4
  ...Object.fromEntries(M.LAYERS.map(L => [L.key, { text: `${L.name}: dari sekitar ${L.lo} sampai ${L.hi} km${L.key === 'thermo' ? " ke atas" : ''}; suhu ${L.trend}.`, facts: () => [['altitude', `${L.lo}–${L.hi} km`], ["puncak lapisan", `${F(M.tempAt(L.hi), 0)} °C`]] }])),
  ozone: { text: "Lapisan ozon, tempat O₃ terkonsentrasi. Lapisan ini menyerap sebagian besar radiasi ultraviolet Matahari, yang menghangatkan stratosfer dan melindungi kehidupan di bawahnya.", facts: () => [['altitude', `${M.OZONE.lo}–${M.OZONE.hi} km`]] },
  tcurve: { text: "Suhu terhadap ketinggian dalam Atmosfer Standar AS (1976). Setiap perubahan arah menandai tepi sebuah lapisan.", facts: () => [["permukaan laut", `${M.PROFILE[0][1]} °C`], ['tropopause', `${M.PROFILE[1][1]} °C pada ${M.PROFILE[1][0]} km`], ['mesopause', `${M.PROFILE[7][1]} °C pada ${M.PROFILE[7][0]} km`]] },
  probe: { text: "Pembacaan pada satu ketinggian, seperti yang diambil balon atau roket dalam perjalanan ke atas.", facts: s => { const z = M.altitude(s.c); return [['altitude', `${F(z, 0)} km`], ['temperature', `${F(M.tempAt(z), 0)} °C`], ['layer', M.layerAt(z).name.toLowerCase()]]; } },
  n2: { text: "Nitrogen, N₂: sebagian besar udara, dan tidak reaktif secara kimia. Bakteri menambatnya menjadi bentuk yang dapat dipakai makhluk hidup.", facts: () => [["bagian udara kering", `${M.AIR[0][2]}%`]] },
  o2: { text: "Oksigen, O₂, dibuat melalui fotosintesis dan dipakai dalam respirasi dan pembakaran.", facts: () => [["bagian udara kering", `${M.AIR[1][2]}%`]] },
  ar: { text: "Argon, gas lembam, membentuk hampir seluruh 1% terakhir. Karbon dioksida adalah bagian yang sangat kecil tetapi gas rumah kaca yang kuat.", facts: () => [['argon', `${M.AIR[2][2]}%`], ['CO₂', `sekitar ${M.CO2_PPM} ppm`]] },
  // 4.5
  globe: { text: "Bumi, yang dipanaskan paling kuat di khatulistiwa, tempat sinar matahari tiba hampir tegak lurus, dan berputar ke timur.", facts: () => [] },
  hadley: { text: "Sel Hadley: udara naik di khatulistiwa, mengalir ke arah kutub di ketinggian, turun dekat 30°, dan kembali di sepanjang permukaan sebagai angin pasat.", facts: s => { const p = M.hadleyPhase(M.frac(s.c / M.WIND.run)); return [['parcel', `${F(p.lat, 0)}° LU`], ['now', p.stage]]; } },
  ferrel: { text: "Sel Ferrel, antara 30° dan 60°: digerakkan oleh sel di kedua sisinya, turun pada 30° dan naik pada 60°.", facts: () => [] },
  polar: { text: "Sel kutub: udara dingin yang padat turun di atas kutub dan menyebar ke arah 60°, tempat ia bertemu udara yang lebih sejuk dan naik.", facts: () => [] },
  trades: { text: "Angin pasat: udara permukaan yang mengalir kembali ke khatulistiwa, dibelokkan ke barat oleh efek Coriolis. Dari timur laut di utara, tenggara di selatan.", facts: () => [['latitudes', '0–30°']] },
  westerlies: { text: "Angin barat: udara permukaan yang mengalir ke arah kutub antara 30° dan 60°, dibelokkan ke timur. Angin ini membawa cuaca melintasi Amerika Utara dan Eropa dari barat ke timur.", facts: () => [['latitudes', '30–60°']] },
  easterlies: { text: "Angin timur kutub: udara dingin yang mengalir menjauhi kutub, dibelokkan ke barat.", facts: () => [['latitudes', '60–90°']] },
  // 4.6
  land: { text: "Permukaan daratan. Air selalu bergerak menurun, sehingga bentuk daratan menentukan ke mana setiap tetes pergi.", facts: () => [] },
  streamS: { text: "Sungai dan danau di muara: setiap tetes yang jatuh di dalam pemisah melewati tempat ini.", facts: () => [["limpasan badai (hipotetis)", `${k(M.STORM_RUNOFF)} m³`]] },
  divide: { text: "Pemisah: garis punggungan yang membatasi DAS. Hujan yang jatuh di kedua sisinya mengalir ke muara yang berbeda.", facts: () => [] },
  inside: { text: "Hujan di dalam pemisah. Apa pun yang dibawanya, tanah, pupuk, minyak dari jalan, berakhir di muara.", facts: () => [] },
  outside: { text: "Hujan tepat di luar pemisah mengalir ke arah lain, ke DAS tetangga.", facts: () => [] },
  // 4.7
  sunS: { text: "Matahari. Cahayanya tiba di Bumi sebagai sinar yang hampir sejajar.", facts: () => [["di puncak atmosfer", `${k(M.SOLAR)} W/m²`]] },
  orbit: { text: "Orbit Bumi hampir melingkar. Bumi paling dekat dengan Matahari pada awal Januari, sehingga jarak tidak dapat menjelaskan musim.", facts: () => [['closest', `${M.ORBIT.peri} juta km`], ['farthest', `${M.ORBIT.aph} juta km`]] },
  earth: { text: "Bumi beserta khatulistiwa, garis balik, dan lingkaran kutubnya. Garis balik menandai seberapa jauh ke utara dan selatan Matahari dapat berada tepat di atas kepala.", facts: s => [['date', M.dateOf(day(s))]] },
  axis: { text: `Sumbu Bumi, miring ${M.TILT}° dan selalu menunjuk ke arah yang sama. Titik merah menandai tempat Matahari tepat di atas kepala.`, facts: s => { const d = M.decl(day(s)); return [['date', M.dateOf(day(s))], ["Matahari di atas kepala di", lat(d)]]; } },
  rays: { text: "Sinar matahari yang tiba dari Matahari.", facts: () => [] },
  ground: { text: `Tanah datar di ${M.SUN.lat}° LU.`, facts: s => [["tinggi Matahari tengah hari", `${F(M.noonElev(M.SUN.lat, M.decl(day(s))))}°`]] },
  beam: { text: "Seberkas sinar matahari dengan lebar tetap: energi yang sama, pada tanggal apa pun.", facts: () => [] },
  patch: { text: "Tanah yang disinari berkas itu. Luasnya adalah 1/sin tinggi Matahari kali luas berkas, sehingga energi per meter persegi adalah sin tinggi Matahari kali nilai saat tegak lurus.", facts: s => { const e = M.noonElev(M.SUN.lat, M.decl(day(s))); return [["bidang / berkas", F(1 / M.intensity(e), 2)], ["energi per m²", `${pct(M.intensity(e))} dari tegak lurus`]]; } },
  // 4.8
  sea2: { text: "Samudra, tempat udara mengambil uap airnya.", facts: () => [] },
  range: { text: "Pegunungan yang melintang terhadap angin dominan, memaksa udara naik melewatinya.", facts: () => [['height', `${R.peak} km`]] },
  forest: { text: "Lereng menghadap angin mendapat hujan, dan menopang hutan.", facts: () => [] },
  cloud: { text: "Awan terbentuk di tempat udara yang naik telah cukup dingin sehingga uap airnya mengembun.", facts: () => [["dasar awan", `${R.base} km`]] },
  rainR: { text: "Hujan di sisi menghadap angin: air yang dibawa udara dari samudra.", facts: () => [] },
  parcel: { text: "Sebongkah udara. Saat naik, ia memuai dan mendingin; setelah jenuh, ia mendingin lebih lambat, karena pengembunan melepaskan panas. Saat turun, ia dimampatkan dan menghangat.", facts: s => { const x = M.parcelX(M.frac(s.c / R.run)); return [["ketinggian tanah", `${F(M.ground(x), 1)} km`], ['temperature', `${F(M.parcelT(x), 0)} °C`]]; } },
  // 4.9
  cold: { text: "Air dingin di bawah termoklin: padat dan kaya nutrisi dari pembusukan bahan organik yang tenggelam.", facts: () => [] },
  warm: { text: "Lapisan permukaan yang hangat. Angin pasat menumpuknya di barat; ketika melemah, lapisan itu menyebar ke timur.", facts: s => { const e = M.enso(s.c); return [["Anomali Niño 3.4 (model)", `${M.anomaly(e) >= 0 ? '+' : '−'}${F(Math.abs(M.anomaly(e)))} °C`], ['state', M.phase(M.anomaly(e))]]; } },
  thermocline: { text: "Termoklin, tempat suhu turun cepat seiring kedalaman. Ia miring naik ke arah timur pada tahun normal dan mendatar pada El Niño.", facts: s => { const e = M.enso(s.c); return [['west', `${k(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`], ['east', `${k(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`]]; } },
  asia: { text: "Indonesia dan Australia utara: hujan ketika air hangat berada di dekatnya, kekeringan saat El Niño.", facts: () => [] },
  samerica: { text: "Peru dan Ekuador: biasanya kering, dengan upwelling dingin di lepas pantai; banjir pada tahun El Niño.", facts: () => [] },
  tradesE: { text: "Angin pasat, bertiup dari timur ke barat di sepanjang khatulistiwa. Angin ini melemah pada El Niño dan menguat pada La Niña.", facts: s => [['strength', `${pct(Math.max(0, M.trades(M.enso(s.c))))} dari normal`]] },
  upwell: { text: "Upwelling di lepas Amerika Selatan: saat air permukaan terdorong ke barat, air dingin kaya nutrisi naik menggantikannya, memberi makan plankton dan perikanan ikan teri.", facts: () => [] },
  storms: { text: "Udara naik dan hujan lebat berada di atas air terhangat. Pada El Niño keduanya bergerak ke timur menuju Pasifik tengah.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/earthsystems.mjs
