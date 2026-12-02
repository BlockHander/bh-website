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
    kicker: "Bab 4", title: "Sistem Bumi dan sumber", sub: "batuan, tanah, udara dan air yang membentuk tempat hidupan boleh hidup",
    body: `
      <p class="lede">Permukaan Bumi dibentuk oleh sistem yang menggerakkan jirim dan tenaga: plat yang membawa benua, tanah yang terbina dan hanyut, udara yang berputar dalam sel besar, air yang mengalir melalui kawasan tadahan, dan cahaya matahari yang tiba pada sudut yang berubah.</p>
      <p>Glob dalam rajah menunjukkan salah satunya. Cahaya matahari memanaskan khatulistiwa paling banyak, jadi udara panas naik di situ, mengalir ke arah kutub di atas dan turun berhampiran 30°; Bumi yang berputar memesongkan udara yang kembali di sepanjang permukaan menjadi angin pasat (biru). Tiga sel sebegini dalam setiap hemisfera menentukan tempat hujan turun dan tempat gurun terletak.</p>
      <p>Bab ini bermula dalam Bumi pepejal, dengan tektonik plat dan tanah yang terbentuk di atasnya, naik melalui lapisan atmosfera dan anginnya, mengikuti air melalui kawasan tadahan, dan berakhir dengan corak iklim yang dihasilkan sistem ini: musim, bayang hujan, dan ayunan El Niño dan La Niña.</p>`,
    cam: { target: [ST.winds + 0.4, 0, 0], az: -14, el: 12, dist: 27 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Sel peredaran Bumi",
  },
  {
    kicker: '4.1', title: "Tektonik plat", sub: "tempat plat bertemu: rabung, parit, sesar",
    body: `
      <p class="lede">Cangkerang luar Bumi yang keras, <b>litosfera</b>, terpecah kepada plat yang bergerak beberapa sentimeter setahun di atas <b>astenosfera</b> di bawahnya yang panas dan mengalir perlahan, digerakkan oleh perolakan dalam mantel dan tarikan plat yang tenggelam.</p>
      <p>Apa yang berlaku di sempadan plat bergantung pada cara kedua-dua plat bergerak.</p>
      <table class="data">
        <tr><th>sempadan</th><th>gerakan</th><th>apa yang terbentuk</th></tr>
        <tr><td>mencapah</td><td>menjauh</td><td>rabung tengah lautan dan pemekaran dasar laut, lembah rekahan; gunung berapi, gempa bumi</td></tr>
        <tr><td>menumpu</td><td>bersama</td><td>zon subduksi dengan parit dan gunung berapi, gugusan pulau, atau banjaran gunung</td></tr>
        <tr><td>transform</td><td>menggelongsor melepasi</td><td>sesar dan gempa bumi, seperti Sesar San Andreas</td></tr>
      </table>
      <p><b>Rajah.</b> Di <b>rabung tengah lautan</b> (kiri) plat menjauh dan magma (merah) naik mengisi ruang itu, membentuk dasar laut baharu. Apabila batuan menyejuk ia merekodkan medan magnet Bumi, yang telah terbalik berkali-kali, jadi dasar laut membawa <b>jalur magnet</b> yang sepadan di kedua-dua sisi rabung. Di sebelah kanan, plat lautan yang tumpat bertemu benua yang tebal dan ringan lalu tenggelam di bawahnya: <b>subduksi</b>. <b>Parit</b> laut dalam menandakan tempat ia turun, gempa bumi bermula semakin dalam di sepanjang papak yang tenggelam, dan air yang dikeluarkan daripadanya melebur mantel di atas, menyuburkan rantaian gunung berapi seperti Andes.</p>
      <p>Apabila dua plat lautan bertumpu, subduksi membina <b>gugusan pulau</b> gunung berapi (Jepun, Aleutian). Apabila dua benua berlanggar, tiada yang tenggelam dan kerak berkerut menjadi gunung (Himalaya). <b>Titik panas</b>, kepulan mantel panas di bawah tengah plat, membentuk rantaian pulau gunung berapi seperti Hawaii. Kebanyakan gunung berapi dan gempa bumi besar di dunia mengelilingi Pasifik di sepanjang zon subduksinya: <b>Lingkaran Api</b>.</p>
      <p><b>Seberapa pantas?</b> Atlantik melebar kira-kira ${M.SPREAD.rate} cm setahun di Rabung Tengah Atlantik. Dasar laut ${k(M.AGE_EX.km)} km dari rabung, dibawa pergi pada ${M.SPREAD.rate} cm setahun, berusia</p>
      <div class="eq">${tex(String.raw`t = \frac{${k(M.AGE_EX.km)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.SPREAD.rate}\ \text{cm/yr}} = ${M.ageMyr(M.AGE_EX.km)} \times 10^6\ \text{years old}`)}</div>
      <p>Dalam rajah, parit berada ${k(M.RIDGE_KM)} km dari rabung, jadi dasar laut yang tenggelam di situ berusia kira-kira ${M.TRENCH_AGE} juta tahun.</p>`,
    cam: { target: [ST.plates - 0.2, -2.2, 0], az: 16, el: 12, dist: 42 }, lit: 'ocean', look: {}, scene: 'plates',
    fig: "Rabung dan zon subduksi",
  },
  {
    kicker: '4.2', title: "Pembentukan tanah dan hakisan", sub: "horizon yang terbina perlahan, hilang dengan cepat",
    body: `
      <p class="lede">Tanah ialah campuran batuan terluluhawa, bahan organik, air dan udara. Ia terbentuk di tempat <b>bahan induk</b>, batuan dasar atau mendapan di bawahnya, diluluhawakan dan bahan organik ditambah daripada benda hidup.</p>
      <p><b>Luluhawa</b> memecahkan batuan. Ia bersifat fizikal (ais mengembang dalam retakan, akar mencungkil), kimia (hujan asid, asid karbonik melarutkan batu kapur, pengoksidaan) atau biologi (lichen, haiwan menggali). Lima faktor menentukan jenis tanah yang terbentuk: bahan induk, iklim, organisma, <b>topografi</b> (cerun) dan masa.</p>
      <p><b>Rajah</b> ialah profil tanah biasa. Lapisannya, <b>horizon</b>, terbentuk apabila air membawa bahan ke bawah:</p>
      <table class="data">
        <tr><th>horizon</th><th>kedalaman (cm)</th><th>apakah ia</th></tr>
        ${H.map(h => `<tr><td>${h.name.replace(' horizon', '')}</td><td>${h.top}–${h.bot}</td><td>${h.what}</td></tr>`).join('')}
      </table>
      <p>Tanah terbentuk perlahan: ia boleh mengambil sehingga ${k(M.FORM.years)} tahun untuk membentuk ${M.FORM.cm} cm tanah atas. Ia boleh hilang jauh lebih cepat.</p>
      <p><b>Hakisan</b> ialah penyingkiran tanah oleh air dan angin, yang memendapkannya di tempat lain, sering sebagai mendapan dalam sungai. Pada separuh rajah yang berumput, hujan meresap (biru) dan akar menahan tanah; pada separuh yang kosong ia mengalir sebagai air larian dan membawa tanah atas (merah) ke sungai. Pembajakan, ragutan berlebihan, penebangan hutan dan pembinaan semuanya meninggalkan tanah terdedah. Penahan angin, pembajakan kontur, penterasan, pertanian tanpa bajak dan mengekalkan tanaman penutup semuanya memperlahankan hakisan.</p>
      <p><b>Contoh</b> (kadar andaian). Satu hektar tanah atas sedalam 1 cm, pada ketumpatan pukal ${M.EROSION.density} g/cm³, mempunyai jisim</p>
      <div class="eq">${tex(String.raw`10^8\ \text{cm}^2 \times 1\ \text{cm} \times ${M.EROSION.density}\ \text{g/cm}^3 = ${M.EROSION.density} \times 10^8\ \text{g} = ${M.T_PER_CM}\ \text{t}`)}</div>
      <p>Tanah terdedah yang kehilangan ${M.EROSION.bare} t/ha setahun kehilangan satu sentimeter itu dalam ${M.YEARS_PER_CM.bare} tahun; dengan penutup rumput, kehilangan ${M.EROSION.grass} t/ha setahun, ia akan mengambil ${M.YEARS_PER_CM.grass} tahun.</p>`,
    cam: { target: [ST.soil + 0.6, -1.4, 0], az: 24, el: 18, dist: 30 }, lit: 'erosion', look: {}, scene: 'soil',
    fig: "Profil tanah",
  },
  {
    kicker: '4.3', title: "Komposisi dan sifat tanah", sub: "segi tiga tekstur, air dan kesuburan",
    body: `
      <p class="lede">Bahagian mineral tanah ialah campuran tiga saiz zarah. Kadarnya, <b>tekstur</b> tanah, menentukan berapa banyak air yang ditahan, seberapa cepat air mengalir melaluinya dan seberapa baik ia menyuburkan tumbuhan.</p>
      <table class="data">
        <tr><th>zarah</th><th>diameter (mm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p><b>Segi tiga tekstur tanah</b> membolehkan anda mengenal pasti dan membandingkan jenis tanah daripada peratusan tanah liat, kelodak dan pasirnya. Tanah ialah satu titik: baca tanah liat melintang ke sisi kiri, kelodak ke atas di sepanjang garisan selari dengan sisi kiri ke sisi kanan, dan pasir ke bawah di sepanjang garisan selari dengan sisi kanan ke tapak. Ketiga-tiganya sentiasa berjumlah 100%. Titik dalam rajah mengelilingi segi tiga itu; balang di sebelahnya menunjukkan sampel yang sama termendap dalam air, pasir di bawah (ia tenggelam dahulu), kemudian kelodak, kemudian tanah liat.</p>
      <p>Tanah yang mengandungi ${M.TOUR[0][0]}% pasir, ${M.TOUR[0][1]}% kelodak dan ${M.TOUR[0][2]}% tanah liat jatuh dalam <b>${M.texture(...M.TOUR[0])}</b>. <b>Loam</b> ialah campuran tanah liat, kelodak dan pasir yang boleh menyokong pelbagai tanaman.</p>
      <p><b>Air.</b> <b>Keliangan</b> ialah bahagian isi padu tanah yang merupakan ruang liang; <b>kebolehtelapan</b> ialah betapa mudah air bergerak melalui liang itu. Tanah berpasir mempunyai liang besar: air meresap dan mengalir keluar dengan cepat, jadi ia menyimpan sedikit untuk tumbuhan dan kehilangan nutrien melalui larut lesap. Tanah liat mempunyai liang kecil: ia mengalirkan air perlahan, menahan air dengan kuat dan boleh bertakung air. Loam mengimbangi kedua-duanya. Tanah dengan lebih banyak bahan organik menyimpan lebih banyak air.</p>
      <p><b>Kesuburan</b> ialah keupayaan tanah menyokong pertumbuhan tumbuhan. Zarah tanah liat dan humus membawa cas negatif yang menahan kation nutrien seperti K<sup>+</sup>, Ca<sup>2+</sup> dan Mg<sup>2+</sup> (<b>pertukaran kation</b>), jadi tanah kaya tanah liat dan organik cenderung subur. Hakisan, larut lesap dan penuaian tanaman menyusutkan nutrien. Ujian tanah mengukur pH, nitrat, fosfat dan kalium, kelajuan air menelap, dan berapa banyak air yang disimpan tanah.</p>`,
    cam: { target: [ST.texture + 0.5, -0.5, 0], az: 0, el: 4, dist: 36 }, lit: 'sample', look: {}, scene: 'texture',
    fig: "Segi tiga tekstur tanah",
  },
  {
    kicker: '4.4', title: "Atmosfera Bumi", sub: "gas dan lapisannya",
    body: `
      <p class="lede">Atmosfera ialah lapisan gas nipis yang ditahan oleh graviti. Udara kering ialah ${M.AIR[0][2]}% nitrogen, ${M.AIR[1][2]}% oksigen dan ${M.AIR[2][2]}% argon mengikut isi padu, dengan karbon dioksida kira-kira ${M.CO2_PPM} bahagian per juta (0.04%). Wap air berbeza daripada hampir tiada hingga kira-kira 4%.</p>
      <p>Lapisan dinamakan mengikut cara suhu berubah dengan ketinggian (lengkung hitam):</p>
      <table class="data">
        <tr><th>lapisan</th><th>altitud (km)</th><th>suhu</th><th>apa yang berlaku di situ</th></tr>
        <tr><td>troposfera</td><td>0–${M.LAYERS[0].hi}</td><td>menurun dengan ketinggian</td><td>cuaca; kebanyakan jisim udara dan hampir semua wap airnya</td></tr>
        <tr><td>stratosfera</td><td>${M.LAYERS[1].lo}–${M.LAYERS[1].hi}</td><td>meningkat dengan ketinggian</td><td>lapisan ozon menyerap cahaya ultraungu</td></tr>
        <tr><td>mesosfera</td><td>${M.LAYERS[2].lo}–${M.LAYERS[2].hi}</td><td>menurun dengan ketinggian</td><td>lapisan paling sejuk; meteor terbakar</td></tr>
        <tr><td>termosfera</td><td>di atas ${M.LAYERS[3].lo}</td><td>meningkat dengan ketinggian</td><td>menyerap sinar-X dan ultraungu jauh; aurora</td></tr>
      </table>
      <p>Di atas termosfera, <b>eksosfera</b> yang nipis pudar ke angkasa. Sempadannya berbeza: troposfera lebih tebal di atas khatulistiwa berbanding di atas kutub.</p>
      <p><b>Mengapa berliku-liku?</b> Troposfera dipanaskan dari bawah, oleh tanah, jadi ia menyejuk ke atas, sebanyak kira-kira ${M.LAPSE} °C setiap km dalam atmosfera piawai. Dalam stratosfera, ozon (O<sub>3</sub>, ${M.OZONE.lo}–${M.OZONE.hi} km, biru) menyerap cahaya ultraungu dan memanaskan udara, jadi suhu meningkat semula. Mesosfera tidak banyak untuk menyerap cahaya matahari dan menyejuk ke atas. Dalam termosfera, molekul yang sedikit di situ menyerap sinaran paling bertenaga Matahari dan mencapai suhu yang sangat tinggi.</p>
      <p>Lapisan ozon melindungi hidupan daripada sinaran ultraungu yang merosakkan DNA. Gas rumah hijau dalam troposfera, wap air, CO<sub>2</sub>, metana dan lain-lain, memastikan permukaan Bumi cukup hangat untuk hidupan.</p>`,
    cam: { target: [ST.atmos - 0.4, -0.1, 0], az: 0, el: 4, dist: 46 }, lit: 'tcurve', look: {}, scene: 'atmos',
    fig: "Suhu merentasi atmosfera",
  },
  {
    kicker: '4.5', title: "Corak angin global", sub: "pemanasan tidak sekata dan Bumi yang berputar",
    body: `
      <p class="lede">Angin global bermula dengan cahaya matahari. Ia paling kuat di khatulistiwa, jadi udara di situ dipanaskan paling banyak, menjadi kurang tumpat dan naik; udara di kutub sejuk dan tumpat dan turun. Udara mengalir dari tekanan tinggi ke rendah untuk menyamakan perbezaan itu.</p>
      <p><b>Tiga sel dalam setiap hemisfera.</b> Di khatulistiwa udara panas dan lembap naik, menyejuk dan menjatuhkan airnya sebagai hujan lebat: hutan hujan tropika. Di atas ia mengalir ke arah kutub dan turun berhampiran 30° U dan S sebagai udara kering, jadi banyak gurun besar dunia terletak berhampiran 30° (Sahara, Arab, Australia). Gelung ini ialah <b>sel Hadley</b> (merah). Berhampiran 60° udara naik semula, membawa hujan, dan di kutub ia turun: <b>sel kutub</b>. Di antara keduanya, <b>sel Ferrel</b> berputar ke arah yang lain.</p>
      <p><b>Kesan Coriolis.</b> Bumi berputar ke timur, jadi udara yang bergerak merentasi permukaannya dipesongkan ke kanan di Hemisfera Utara dan ke kiri di Hemisfera Selatan. Udara yang kembali ke khatulistiwa di sepanjang permukaan dipesongkan menjadi <b>angin pasat</b>, bertiup dari timur laut (di selatan khatulistiwa, tenggara). Udara yang mengalir ke arah kutub antara 30° dan 60° menjadi <b>angin barat</b>; udara yang meninggalkan kutub menjadi <b>angin timur kutub</b>.</p>
      <table class="data">
        <tr><th>latitud</th><th>angin permukaan</th><th>udara</th><th>iklim</th></tr>
        <tr><td>0°</td><td>tenang (doldrum)</td><td>naik</td><td>basah</td></tr>
        <tr><td>0–30°</td><td>angin pasat</td><td></td><td></td></tr>
        <tr><td>30°</td><td>tenang</td><td>turun</td><td>kering</td></tr>
        <tr><td>30–60°</td><td>angin barat</td><td></td><td></td></tr>
        <tr><td>60°</td><td></td><td>naik</td><td>basah</td></tr>
        <tr><td>60–90°</td><td>angin timur kutub</td><td></td><td></td></tr>
      </table>
      <p>Angin ini membawa haba dari kawasan tropika ke arah kutub, menggerakkan arus lautan permukaan, dan menentukan tempat hujan turun, jadi ia membentuk corak biom.</p>`,
    cam: { target: [ST.winds + 0.9, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Sel peredaran atmosfera",
  },
  {
    kicker: '4.6', title: "Kawasan tadahan", sub: "semua tanah yang mengalir ke satu tempat",
    body: `
      <p class="lede"><b>Kawasan tadahan</b> (lembangan saliran) ialah semua tanah yang mengalir ke dalam satu jasad air: sungai kecil, sungai besar, tasik atau teluk. Tepinya ialah <b>pemisah tadahan</b>, puncak rabung tempat hujan yang jatuh di satu sisi mengalir ke satu saluran keluar dan hujan di sisi lain ke saluran lain.</p>
      <p><b>Rajah.</b> Titisan hujan mengikut jalan menurun yang paling curam. Setiap titisan di dalam pemisah merah berakhir di sungai dan keluar melalui tasik di saluran keluar; titisan yang jatuh tepat di seberang pemisah mengalir ke kawasan tadahan seterusnya.</p>
      <p>Kawasan tadahan bersarang: yang kecil mengalir ke dalam yang lebih besar. Kawasan tadahan Teluk Chesapeake meliputi kira-kira ${k(M.CHESAPEAKE.mi2)} batu persegi di enam negeri dan Washington, D.C.</p>
      <p><b>Apa yang membentuk kawasan tadahan.</b> Kawasannya, panjang dan cerunnya, tanahnya dan tumbuh-tumbuhannya menentukan seberapa cepat air sampai ke sungai. Tanah curam, terdedah atau berturap menghantar air pergi dengan cepat sebagai air larian, bersama mendapan dan bahan pencemar; hutan dan tanah lembap memperlahankannya, menapisnya dan membenarkannya meresap untuk mengisi semula air bumi.</p>
      <p><b>Aktiviti manusia di mana-mana dalam kawasan tadahan sampai ke saluran keluarnya.</b> Baja dan baja kandang dari ladang membawa nitrogen dan fosforus ke hilir (menyuburkan percambahan alga di teluk); pembersihan hutan dan penurapan tanah untuk bandar menambah mendapan dan menjadikan puncak banjir lebih tinggi dan lebih pantas; perlombongan dan industri menambah logam toksik.</p>
      <p><b>Contoh</b> (andaian). ${F(M.STORM.cm)} cm hujan jatuh di atas kawasan tadahan ${M.STORM.km2} km²:</p>
      <div class="eq">${tex(String.raw`${M.STORM.km2}\ \text{km}^2 \times 10^6\ \tfrac{\text{m}^2}{\text{km}^2} \times ${M.STORM.cm / 100}\ \text{m} = ${k(M.STORM_M3)}\ \text{m}^3`)}</div>
      <p>Jika ${pct(M.STORM.runoff)} mengalir sebagai air larian dan bukannya meresap, ${k(M.STORM_RUNOFF)} m³ sampai ke sungai.</p>`,
    cam: { target: [ST.shed, 0.3, 0.4], az: 12, el: 36, dist: 34 }, lit: 'divide', look: {}, scene: 'shed',
    fig: "Kawasan tadahan dan pemisahnya",
  },
  {
    kicker: '4.7', title: "Sinaran suria dan musim Bumi", sub: "sudut cahaya, dan kecondongan paksi",
    body: `
      <p class="lede"><b>Insolasi</b> ialah sinaran suria yang sampai ke permukaan Bumi. Ia paling kuat di tempat Matahari tinggi di atas kepala, dan lebih lemah ke arah kutub.</p>
      <p><b>Sudut.</b> Sinar cahaya matahari yang jatuh lurus ke tanah menerangi kawasan paling kecil. Apabila Matahari lebih rendah, sinar yang sama merebak ke atas kawasan yang lebih besar (sisipan), dan ia melalui lebih banyak atmosfera dalam perjalanan. Tenaga bagi setiap meter persegi menurun berkadar dengan sinus ketinggian Matahari. Di bahagian atas atmosfera, menghadap terus, cahaya matahari menyampaikan kira-kira ${k(M.SOLAR)} W/m².</p>
      <p><b>Musim.</b> Paksi Bumi condong ${M.TILT}° dan terus menghala ke arah yang sama di angkasa semasa Bumi mengorbit Matahari (paksi merah). Sekitar solstis Jun, Hemisfera Utara condong ke arah Matahari: Matahari tinggi pada tengah hari, hari panjang, dan ia musim panas di sana dan musim sejuk di selatan. Enam bulan kemudian selatan condong ke arah Matahari. Pada ekuinoks tiada yang condong, dan Matahari berada tegak di atas khatulistiwa.</p>
      <p>Ketinggian Matahari tengah hari pada latitud <i>φ</i>, apabila Matahari berada tegak di latitud <i>δ</i>, ialah 90° − |<i>φ</i> − <i>δ</i>|. Pada ${M.SUN.lat}° U:</p>
      <table class="data">
        <tr><th>tarikh</th><th>Matahari tegak di</th><th>ketinggian Matahari tengah hari</th><th>tenaga bagi setiap m² tanah</th></tr>
        ${S.map(x => `<tr><td>${x.n}</td><td>${x.d ? lat(x.d) : "0° (khatulistiwa)"}</td><td>${F(x.e)}°</td><td>${pct(x.i)} daripada menghadap terus</td></tr>`).join('')}
      </table>
      <p>Jarak tidak menyebabkan musim: Bumi paling dekat dengan Matahari pada awal Januari (kira-kira ${M.ORBIT.peri} juta km) dan paling jauh pada awal Julai (kira-kira ${M.ORBIT.aph} juta km), semasa musim sejuk dan musim panas utara.</p>`,
    cam: { target: [ST.sun + 4.6, -0.2, 0], az: 0, el: 30, dist: 54 }, lit: 'axis', look: {}, scene: 'sun',
    fig: "Musim",
  },
  {
    kicker: '4.8', title: "Geografi dan iklim Bumi", sub: "gunung, lautan dan bayang hujan",
    body: `
      <p class="lede"><b>Cuaca</b> ialah keadaan atmosfera dalam beberapa jam dan hari; <b>iklim</b> ialah corak jangka panjang suhu dan kerpasannya. Iklim bergantung pada latitud, angin global, arus lautan, jarak dari laut, ketinggian dan bentuk muka bumi.</p>
      <p><b>Bayang hujan.</b> Udara lembap dari lautan, ditolak ke arah banjaran gunung, dipaksa naik di sisi <b>menghadap angin</b>. Udara yang naik mengembang dan menyejuk; apabila ia menyejuk ke takat embunnya, wap airnya terpeluwap menjadi awan dan jatuh sebagai hujan atau salji. Setelah kehilangan lembapannya, udara turun di sisi <b>bawah angin</b>, dimampatkan dan menjadi panas, dan tanah di seberangnya kering: gurun di bayang hujan gunung, seperti Great Basin di timur Sierra Nevada, atau stepa Patagonia di timur Andes.</p>
      <p><b>Rajah</b> menggunakan kadar biasa: udara tidak tepu menyejuk kira-kira ${R.dry} °C setiap km apabila naik; sebaik awan terbentuk, pemeluwapan membebaskan haba dan ia menyejuk hanya kira-kira ${R.wet} °C setiap km. Udara pada ${R.T0} °C di paras laut sampai ke dasar awan pada ${R.base} km:</p>
      <div class="eq">${tex(String.raw`${R.T0} - ${R.dry}(${R.base}) - ${R.wet}(${R.peak - R.base}) = ${F(M.SUMMIT_T, 0)}\ ^\circ\text{C at the ${R.peak} km summit}`)}</div>
      <p>Turun dalam keadaan kering, ia menjadi panas ${R.dry} °C setiap km sepanjang jalan ke bawah: ${F(M.SUMMIT_T, 0)} + ${R.dry * R.peak} = ${M.LEE_T} °C kembali di paras laut, lebih panas dan jauh lebih kering daripada permulaannya.</p>
      <p><b>Lautan.</b> Air mempunyai muatan haba tentu yang tinggi, kira-kira ${M.HEAT.water} J/(g·°C) berbanding kira-kira ${M.HEAT.soil} bagi tanah kering, jadi ia panas dan sejuk perlahan: pantai mempunyai musim panas dan musim sejuk yang lebih sederhana daripada pedalaman benua pada latitud yang sama. Arus lautan juga menggerakkan haba: Arus Teluk membawa air panas ke utara dan memastikan Eropah barat sederhana untuk latitudnya.</p>
      <p><b>Ketinggian.</b> Udara menyejuk dengan ketinggian, jadi iklim gunung lebih sejuk daripada tanah rendah di sekelilingnya.</p>`,
    cam: { target: [ST.shadow, 1.0, 0], az: 8, el: 10, dist: 42 }, lit: 'parcel', look: {}, scene: 'shadow',
    fig: "Bayang hujan",
  },
  {
    kicker: '4.9', title: "El Niño dan La Niña", sub: "ayunan Pasifik, dan cuaca dunia",
    body: `
      <p class="lede"><b>El Niño–Ayunan Selatan</b> (ENSO) ialah kitaran semula jadi Pasifik tropika: setiap 2 hingga 7 tahun angin dan air permukaannya berayun dari satu corak ke corak lain, dan cuaca di seluruh dunia berubah bersamanya.</p>
      <p><b>Tahun biasa (neutral).</b> Angin pasat bertiup dari timur ke barat di sepanjang khatulistiwa dan menimbun air permukaan panas di Pasifik barat, berhampiran Indonesia dan Australia. Di situ sempadan antara air permukaan panas dan air dalam sejuk, <b>termoklin</b>, terletak kira-kira ${M.WEST_M} m ke bawah; di luar pantai Amerika Selatan ia hanya sedalam kira-kira ${M.EAST_M} m. Di luar pantai Peru, apabila angin menolak air permukaan pergi, air sejuk kaya nutrien <b>naik</b> dari bawah dan menyokong sebahagian perikanan terkaya di Bumi. Air panas di barat menyuburkan udara yang naik dan hujan lebat.</p>
      <p><b>El Niño.</b> Angin pasat melemah, atau malah berbalik. Air panas merebak ke timur merentasi Pasifik dan termoklin mendatar, jadi pengangkatan air di luar pantai Amerika Selatan hanya membawa naik air panas. Perikanan runtuh; Peru dan Ecuador mengalami banjir; Indonesia dan Australia mengalami kemarau dan kebakaran hutan; selatan Amerika Syarikat cenderung mengalami musim sejuk yang lebih basah. Suhu purata global meningkat untuk seketika.</p>
      <p><b>La Niña</b> adalah sebaliknya: angin pasat lebih kuat, air lebih sejuk dan lebih banyak pengangkatan air di timur, hujan lebih lebat di barat, dan sering kemarau di selatan Amerika Syarikat.</p>
      <p>NOAA mengisytiharkan keadaan El Niño apabila suhu permukaan laut di Pasifik khatulistiwa tengah (kawasan Niño 3.4) sekurang-kurangnya ${M.ENSO.thr} °C di atas purata, dan La Niña apabila sekurang-kurangnya ${M.ENSO.thr} °C di bawahnya. Rajah berkitar melalui neutral, El Niño, neutral dan La Niña.</p>`,
    cam: { target: [ST.enso + 0.5, -0.4, 0], az: 12, el: 12, dist: 42 }, lit: 'warm', look: {}, scene: 'enso',
    fig: "Pasifik khatulistiwa",
  },
];

const samp = s => M.pctRound(M.sample(s.c));
const day = s => M.dayOf(s.c);
export const PLATES = {
  // 4.1
  ocean: { text: "Litosfera lautan: basalt yang dihasilkan di rabung, lebih tua dan lebih sejuk (dan lebih dalam) semakin jauh ia bergerak. Di parit ia cukup tumpat untuk tenggelam ke dalam mantel.", facts: () => [["rabung ke parit", `${k(M.RIDGE_KM)} km`], ["umur di parit", `${M.TRENCH_AGE} juta tahun`]] },
  west: { text: "Plat di seberang rabung, bergerak menjauh pada kadar yang sama. Jalur magnetnya mencerminkan jalur di sisi dekat.", facts: () => [['spreading', `${M.SPREAD.rate} cm/yr`]] },
  cont: { text: "Kerak benua lebih tebal dan kurang tumpat daripada kerak lautan, jadi di tempat keduanya bertumpu, plat lautan tenggelam di bawahnya. Leburan yang naik daripada papak membina gunung berapi di tepi benua.", facts: () => [] },
  mantle: { text: "Astenosfera: batuan pepejal yang cukup panas untuk mengalir sangat perlahan. Perolakan di sini membawa haba keluar dari Bumi dan menggerakkan plat di atas.", facts: () => [] },
  sea: { text: "Lautan di atas plat. Ia paling cetek di atas rabung yang muda dan panas, dan paling dalam di parit.", facts: () => [] },
  ridge: { text: "Sempadan mencapah. Magma naik ke dalam ruang apabila plat berpisah dan menyejuk menjadi dasar laut baharu, merekodkan medan magnet pada masa itu.", facts: () => [['type', 'divergent']] },
  melt: { text: "Air yang diperah keluar daripada plat yang tenggelam merendahkan takat lebur mantel di atasnya. Magma naik untuk menyuburkan gunung berapi.", facts: () => [['type', 'convergent']] },
  quakes: { text: "Gempa bumi berlaku di tempat plat bergeser melepasi satu sama lain, semakin dalam di sepanjang papak yang tenggelam.", facts: () => [] },
  motion: { text: "Plat bergerak beberapa sentimeter setahun: perlahan, tetapi dalam berjuta-juta tahun cukup untuk membuka dan menutup lautan.", facts: () => [['example', `${k(M.AGE_EX.km)} km dalam ${M.ageMyr(M.AGE_EX.km)} juta tahun`]] },
  // 4.2
  ...Object.fromEntries(H.map(h => [h.key, { text: `${h.name}: ${h.what}.`, facts: () => [['depth', `${h.top}–${h.bot} cm`]] }])),
  grass: { text: "Litupan tumbuhan melindungi tanah: daun memecahkan hentaman titisan hujan, akar mengikat tanah, dan bahan tumbuhan mati menambah humus.", facts: () => [["hakisan, berumput", `${M.EROSION.grass} t/ha/yr`]] },
  rain: { text: "Hujan sama ada meresap ke dalam tanah atau mengalir di permukaannya. Tanah terdedah, dimampatkan atau berturap menghantar lebih banyak daripadanya sebagai air larian.", facts: () => [] },
  infil: { text: "Air yang meresap ke bawah membawa mineral terlarut dan tanah liat halus keluar dari horizon atas (larut lesap) dan memendapkannya dalam horizon B.", facts: () => [] },
  erosion: { text: "Tanah atas dibawa pergi oleh air larian dari tanah terdedah. Horizon A, lapisan paling subur, hilang dahulu.", facts: () => [["tanah terdedah", `${M.EROSION.bare} t/ha/yr`], ["1 cm tanah atas hilang dalam", `${M.YEARS_PER_CM.bare} years`]] },
  stream: { text: "Tanah terhakis menjadi mendapan: ia mengeruhkan air, menimbus batu kerikil tempat ikan bertelur, dan membawa nutrien dan racun perosak bersamanya.", facts: () => [] },
  // 4.3
  triangle: { text: "Segi tiga tekstur tanah USDA. Setiap sisi ialah satu saiz zarah dari 0 hingga 100%; setiap titik di dalam ialah satu campuran ketiga-tiganya.", facts: () => [] },
  classes: { text: "Dua belas kelas tekstur, dari pasir ke tanah liat. Loam terletak di tengah: campuran pasir, kelodak dan tanah liat.", facts: () => [] },
  sample: { text: "Titik sampel. Baca tanah liat melintang ke sisi kiri, kelodak di sepanjang garisan selari dengan sisi kiri, dan pasir di sepanjang garisan selari dengan sisi kanan.", facts: s => { const [a, b, c] = samp(s); return [['sand', `${a}%`], ['silt', `${b}%`], ['clay', `${c}%`], ['class', M.texture(a, b, c)]]; } },
  jar: { text: "Ujian balang: goncang tanah dalam air dan biarkan ia termendap. Pasir tenggelam dalam kira-kira seminit, kelodak dalam beberapa jam, tanah liat boleh mengambil sehari atau lebih.", facts: () => [] },
  sandL: { text: "Pasir: butir terbesar, 0.05 hingga 2 mm. Liang besar: air mengalir pantas dan sedikit nutrien ditahan.", facts: s => [['share', `${samp(s)[0]}%`]] },
  siltL: { text: "Kelodak: 0.002 hingga 0.05 mm, antara pasir dan tanah liat dalam setiap sifat.", facts: s => [['share', `${samp(s)[1]}%`]] },
  clayL: { text: "Tanah liat: di bawah 0.002 mm. Liang kecil menahan air dengan kuat dan mengalir perlahan; permukaan bercas menahan kation nutrien.", facts: s => [['share', `${samp(s)[2]}%`]] },
  // 4.4
  ...Object.fromEntries(M.LAYERS.map(L => [L.key, { text: `${L.name}: dari kira-kira ${L.lo} hingga ${L.hi} km${L.key === 'thermo' ? " dan ke atas" : ''}; suhu ${L.trend}.`, facts: () => [['altitude', `${L.lo}–${L.hi} km`], ["puncak lapisan", `${F(M.tempAt(L.hi), 0)} °C`]] }])),
  ozone: { text: "Lapisan ozon, tempat O₃ tertumpu. Ia menyerap kebanyakan sinaran ultraungu Matahari, yang memanaskan stratosfera dan melindungi hidupan di bawah.", facts: () => [['altitude', `${M.OZONE.lo}–${M.OZONE.hi} km`]] },
  tcurve: { text: "Suhu melawan altitud dalam Atmosfera Piawai AS (1976). Setiap perubahan arah menandakan tepi satu lapisan.", facts: () => [["paras laut", `${M.PROFILE[0][1]} °C`], ['tropopause', `${M.PROFILE[1][1]} °C pada ${M.PROFILE[1][0]} km`], ['mesopause', `${M.PROFILE[7][1]} °C pada ${M.PROFILE[7][0]} km`]] },
  probe: { text: "Bacaan pada satu altitud, seperti yang diambil oleh belon atau roket dalam perjalanan ke atas.", facts: s => { const z = M.altitude(s.c); return [['altitude', `${F(z, 0)} km`], ['temperature', `${F(M.tempAt(z), 0)} °C`], ['layer', M.layerAt(z).name.toLowerCase()]]; } },
  n2: { text: "Nitrogen, N₂: kebanyakan udara, dan tidak reaktif secara kimia. Bakteria menetapkannya kepada bentuk yang boleh digunakan benda hidup.", facts: () => [["bahagian udara kering", `${M.AIR[0][2]}%`]] },
  o2: { text: "Oksigen, O₂, dihasilkan oleh fotosintesis dan digunakan dalam respirasi dan pembakaran.", facts: () => [["bahagian udara kering", `${M.AIR[1][2]}%`]] },
  ar: { text: "Argon, gas lengai, membentuk hampir semua 1% terakhir. Karbon dioksida ialah bahagian yang kecil tetapi gas rumah hijau yang kuat.", facts: () => [['argon', `${M.AIR[2][2]}%`], ['CO₂', `kira-kira ${M.CO2_PPM} ppm`]] },
  // 4.5
  globe: { text: "Bumi, dipanaskan paling kuat di khatulistiwa, tempat cahaya matahari tiba hampir lurus, dan berputar ke timur.", facts: () => [] },
  hadley: { text: "Sel Hadley: udara naik di khatulistiwa, mengalir ke arah kutub di atas, turun berhampiran 30° dan kembali di sepanjang permukaan sebagai angin pasat.", facts: s => { const p = M.hadleyPhase(M.frac(s.c / M.WIND.run)); return [['parcel', `${F(p.lat, 0)}° U`], ['now', p.stage]]; } },
  ferrel: { text: "Sel Ferrel, antara 30° dan 60°: digerakkan oleh sel di kedua-dua sisi, turun pada 30° dan naik pada 60°.", facts: () => [] },
  polar: { text: "Sel kutub: udara sejuk dan tumpat turun di atas kutub dan merebak ke arah 60°, tempat ia bertemu udara yang lebih sederhana dan naik.", facts: () => [] },
  trades: { text: "Angin pasat: udara permukaan mengalir kembali ke khatulistiwa, dipesongkan ke barat oleh kesan Coriolis. Dari timur laut di utara, tenggara di selatan.", facts: () => [['latitudes', '0–30°']] },
  westerlies: { text: "Angin barat: udara permukaan mengalir ke arah kutub antara 30° dan 60°, dipesongkan ke timur. Ia membawa cuaca merentasi Amerika Utara dan Eropah dari barat ke timur.", facts: () => [['latitudes', '30–60°']] },
  easterlies: { text: "Angin timur kutub: udara sejuk mengalir menjauhi kutub, dipesongkan ke barat.", facts: () => [['latitudes', '60–90°']] },
  // 4.6
  land: { text: "Permukaan tanah. Air sentiasa bergerak menurun, jadi bentuk tanah menentukan ke mana setiap titisan pergi.", facts: () => [] },
  streamS: { text: "Sungai dan tasik di saluran keluar: setiap titisan yang jatuh di dalam pemisah melalui sini.", facts: () => [["air larian ribut (andaian)", `${k(M.STORM_RUNOFF)} m³`]] },
  divide: { text: "Pemisah tadahan: garis rabung yang mengehadkan kawasan tadahan. Hujan yang jatuh di kedua-dua sisi mengalir ke saluran keluar yang berbeza.", facts: () => [] },
  inside: { text: "Hujan di dalam pemisah. Apa sahaja yang diambilnya sepanjang jalan, tanah, baja, minyak dari jalan, berakhir di saluran keluar.", facts: () => [] },
  outside: { text: "Hujan tepat di seberang pemisah mengalir ke arah lain, ke dalam kawasan tadahan jiran.", facts: () => [] },
  // 4.7
  sunS: { text: "Matahari. Cahayanya sampai ke Bumi sebagai sinar yang hampir selari.", facts: () => [["di bahagian atas atmosfera", `${k(M.SOLAR)} W/m²`]] },
  orbit: { text: "Orbit Bumi hampir bulat. Bumi paling dekat dengan Matahari pada awal Januari, jadi jarak tidak dapat menerangkan musim.", facts: () => [['closest', `${M.ORBIT.peri} juta km`], ['farthest', `${M.ORBIT.aph} juta km`]] },
  earth: { text: "Bumi dengan khatulistiwa, garisan tropika dan bulatan kutubnya. Garisan tropika menandakan sejauh mana ke utara dan ke selatan Matahari boleh berada tepat di atas kepala.", facts: s => [['date', M.dateOf(day(s))]] },
  axis: { text: `Paksi Bumi, condong ${M.TILT}° dan sentiasa menunjuk ke arah yang sama. Titik merah menandakan tempat Matahari tepat di atas kepala.`, facts: s => { const d = M.decl(day(s)); return [['date', M.dateOf(day(s))], ["Matahari di atas kepala pada", lat(d)]]; } },
  rays: { text: "Cahaya matahari yang tiba daripada Matahari.", facts: () => [] },
  ground: { text: `Tanah rata pada ${M.SUN.lat}° U.`, facts: s => [["ketinggian Matahari tengah hari", `${F(M.noonElev(M.SUN.lat, M.decl(day(s))))}°`]] },
  beam: { text: "Alur cahaya matahari berlebar tetap: tenaga yang sama, apa pun tarikhnya.", facts: () => [] },
  patch: { text: "Tanah yang disinari alur itu. Luasnya ialah 1/sin ketinggian Matahari kali luas alur, jadi tenaga bagi setiap meter persegi ialah sin ketinggian Matahari kali nilai menghadap tepat.", facts: s => { const e = M.noonElev(M.SUN.lat, M.decl(day(s))); return [["petak / alur", F(1 / M.intensity(e), 2)], ["tenaga bagi setiap m²", `${pct(M.intensity(e))} daripada menghadap tepat`]]; } },
  // 4.8
  sea2: { text: "Lautan, tempat udara mengambil wap airnya.", facts: () => [] },
  range: { text: "Banjaran gunung merentasi angin lazim, memaksa udara naik melaluinya.", facts: () => [['height', `${R.peak} km`]] },
  forest: { text: "Cerun menghadap angin mendapat hujan, dan menyokong hutan.", facts: () => [] },
  cloud: { text: "Awan terbentuk di tempat udara yang naik telah menyejuk cukup untuk wap airnya terkondensasi.", facts: () => [["dasar awan", `${R.base} km`]] },
  rainR: { text: "Hujan di sebelah menghadap angin: air yang dibawa udara dari lautan.", facts: () => [] },
  parcel: { text: "Seketul udara. Apabila naik, ia mengembang dan menyejuk; setelah tepu ia menyejuk lebih perlahan, kerana kondensasi membebaskan haba. Apabila turun, ia dimampatkan dan menjadi panas.", facts: s => { const x = M.parcelX(M.frac(s.c / R.run)); return [["ketinggian tanah", `${F(M.ground(x), 1)} km`], ['temperature', `${F(M.parcelT(x), 0)} °C`]]; } },
  // 4.9
  cold: { text: "Air sejuk di bawah termoklin: tumpat dan kaya nutrien daripada reput bahan organik yang tenggelam.", facts: () => [] },
  warm: { text: "Lapisan permukaan yang hangat. Angin pasat menimbunnya di barat; apabila ia melemah, lapisan itu merebak ke timur.", facts: s => { const e = M.enso(s.c); return [["Anomali Niño 3.4 (model)", `${M.anomaly(e) >= 0 ? '+' : '−'}${F(Math.abs(M.anomaly(e)))} °C`], ['state', M.phase(M.anomaly(e))]]; } },
  thermocline: { text: "Termoklin, tempat suhu jatuh dengan cepat mengikut kedalaman. Ia condong ke atas ke arah timur pada tahun biasa dan menjadi rata semasa El Niño.", facts: s => { const e = M.enso(s.c); return [['west', `${k(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`], ['east', `${k(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`]]; } },
  asia: { text: "Indonesia dan utara Australia: hujan apabila air hangat berada berdekatan, kemarau semasa El Niño.", facts: () => [] },
  samerica: { text: "Peru dan Ecuador: biasanya kering, dengan air sejuk naik di luar pantai; dibanjiri pada tahun El Niño.", facts: () => [] },
  tradesE: { text: "Angin pasat, bertiup dari timur ke barat di sepanjang khatulistiwa. Ia melemah semasa El Niño dan menguat semasa La Niña.", facts: s => [['strength', `${pct(Math.max(0, M.trades(M.enso(s.c))))} daripada biasa`]] },
  upwell: { text: "Air naik di luar pantai Amerika Selatan: apabila air permukaan ditolak ke barat, air sejuk yang kaya nutrien naik menggantikannya, memberi makan plankton dan perikanan ikan bilis.", facts: () => [] },
  storms: { text: "Udara yang naik dan hujan lebat berada di atas air yang paling hangat. Semasa El Niño ia berpindah ke timur ke Pasifik tengah.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/earthsystems.mjs
