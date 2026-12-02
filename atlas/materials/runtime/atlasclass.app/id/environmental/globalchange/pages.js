// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 10,200
const pct = x => `${Math.round(x * 100)}%`;
const BU = M.BUDGET, G = M.GASES, Fr = M.FRAG;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

export const PAGES = [
  {
    kicker: "Bab 9", title: "Perubahan global", sub: "ozon, efek rumah kaca, dan hilangnya keanekaragaman hayati",
    body: `
      <p class="lede">Manusia kini mengubah seluruh planet: gas di udara, suhu lautan, spesies mana yang hidup di mana, dan mana yang bertahan.</p>
      <p>Gambar menunjukkan perubahan yang menjadi pusat unit ini. Sinar matahari (biru) melewati udara dan menghangatkan tanah. Tanah yang hangat memancarkan inframerah (merah). Nitrogen dan oksigen meloloskannya, tetapi beberapa gas, karbon dioksida, uap air, metana, dinitrogen oksida, menyerapnya dan mengirim sebagian kembali ke bawah. Menambah gas-gas itu membuat lebih banyak panas tertahan di dekat permukaan.</p>
      <p>Unit ini terdiri dari tiga bagian. Pertama, lapisan ozon: bagaimana klorin dari CFC menipiskannya, dan bagaimana sebuah perjanjian membuatnya pulih. Lalu efek rumah kaca dan perubahan iklim yang menyusul dari bertambahnya gas rumah kaca, dengan dampaknya pada lautan: pemanasan dan pengasaman. Terakhir, hilangnya keanekaragaman hayati: spesies invasif, spesies terancam punah, dan tekanan manusia di balik keduanya.</p>
      <p>Perubahan global adalah unit dengan bobot terbesar pada ujian AP, 15–20% bobot pilihan ganda, dan sering menyediakan data untuk soal uraian.</p>`,
    cam: { target: [ST.green, 1.4, 0], az: 14, el: 10, dist: 40 }, lit: 'back', look: {}, scene: 'green',
    fig: "Efek rumah kaca",
  },
  {
    kicker: '9.1', title: "Penipisan ozon stratosfer", sub: "bagaimana satu atom klorin menghancurkan ribuan molekul ozon",
    body: `
      <p class="lede">Ozon (O<sub>3</sub>) di stratosfer, sekitar ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km di atas, menyerap sebagian besar radiasi ultraviolet Matahari sebelum mencapai tanah.</p>
      <p><b>Mengapa penting.</b> UV-B merusak DNA. Lebih banyak UV-B di permukaan berarti lebih banyak kanker kulit dan katarak pada manusia, serta kerusakan pada tanaman dan fitoplankton, dasar jaring-jaring makanan laut. (Ozon dekat tanah berbeda: di sana ia adalah polutan dalam smog fotokimia.)</p>
      <p><b>Penyebabnya.</b> Klorofluorokarbon (CFC) dipakai sebagai zat pendingin, pendorong aerosol, dan dalam pembuatan busa. Zat ini begitu stabil sehingga bertahan puluhan tahun di udara bawah dan melayang naik ke stratosfer. Di sana, UV yang kuat memutus ikatan C–Cl dan membebaskan atom klorin.</p>
      <p><b>Gambar.</b> Klorin yang bebas (merah) menarik satu atom oksigen dari molekul ozon, menyisakan O<sub>2</sub>. Klorin monoksida itu lalu bertemu atom oksigen bebas; kedua oksigen pergi bersama sebagai O<sub>2</sub>, dan klorin bebas lagi:</p>
      <div class="eq">${tex(String.raw`\text{Cl} + \text{O}_3 \rightarrow \text{ClO} + \text{O}_2`)}</div>
      <div class="eq">${tex(String.raw`\text{ClO} + \text{O} \rightarrow \text{Cl} + \text{O}_2`)}</div>
      <p>Jumlahkan kedua langkah dan klorinnya saling menghilang: bersih, O<sub>3</sub> + O → 2O<sub>2</sub>. Klorin adalah <b>katalis</b>, dipakai lalu dikembalikan, sehingga satu atom dapat menghancurkan lebih dari ${k(M.OZONE.perCl)} molekul ozon sebelum terkunci. Bromin (dari halon dan metil bromida) melakukan hal yang sama.</p>
      <p><b>Lubang ozon.</b> Penipisan paling parah di atas Antarktika setiap musim semi (September–Oktober). Pada musim dingin kutub, awan stratosfer kutub terbentuk, dan reaksi pada kristal esnya melepaskan klorin; ketika sinar matahari kembali di musim semi, siklusnya berjalan cepat.</p>`,
    cam: { target: [ST.ozone - 1.2, 0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'cl', look: {}, scene: 'ozone',
    fig: "Siklus katalitik klorin",
  },
  {
    kicker: '9.2', title: "Mengurangi penipisan ozon", sub: "Protokol Montreal dan pengganti CFC",
    body: `
      <p class="lede">Penipisan ozon sedang dibalikkan dengan mengganti bahan kimia penyebabnya dengan yang tidak mengandung klorin atau bromin.</p>
      <p><b>Protokol Montreal</b> (${M.MONTREAL}) menghentikan secara bertahap produksi CFC, halon, karbon tetraklorida, dan zat perusak ozon lainnya. Setiap negara di PBB telah meratifikasinya. Karena CFC bertahan puluhan tahun di udara, lapisan ozon pulih dengan lambat: penilaian WMO/UNEP 2022 memproyeksikan kembalinya ke tingkat 1980 sekitar ${M.RECOVER.rest} untuk sebagian besar dunia, ${M.RECOVER.arctic} di atas Arktik, dan ${M.RECOVER.antarctic} di atas Antarktika.</p>
      <p><b>Gambar.</b> UV yang sama menyinari dua zat pendingin. CFC-12 (CCl<sub>2</sub>F<sub>2</sub>) melepaskan atom klorin, yang dapat memulai siklus pada 9.1. Penggantinya, HFC-134a (CH<sub>2</sub>FCF<sub>3</sub>), sama sekali tidak mengandung klorin, sehingga tidak dapat menghancurkan ozon.</p>
      <p><b>Masalahnya.</b> Hidrofluorokarbon (HFC) adalah gas rumah kaca yang kuat. Selama 100 tahun, satu kilogram HFC-134a memerangkap panas ${k(M.gwp('hfc'))} kali lipat dibandingkan satu kilogram CO<sub>2</sub> (CFC-12: ${k(M.gwp('cfc12'))} kali). Amendemen Kigali (${M.KIGALI}) pada Protokol Montreal mengurangi HFC secara bertahap pula, menuju zat pendingin dengan potensi pemanasan rendah.</p>
      <p>Perbaikan lain: mengambil kembali zat pendingin dari kulkas dan pendingin udara lama alih-alih membuangnya ke udara, dan memakai pendorong serta busa yang tidak membutuhkan halokarbon.</p>`,
    cam: { target: [ST.swap, 0.8, 0], az: 0, el: 8, dist: 30 }, lit: 'freecl', look: {}, scene: 'swap',
    fig: "Sebuah CFC dan penggantinya",
  },
  {
    kicker: '9.3', title: "Efek rumah kaca", sub: "mengapa Bumi cukup hangat untuk kehidupan",
    body: `
      <p class="lede">Gas rumah kaca menyerap radiasi inframerah yang dipancarkan permukaan Bumi dan memancarkannya kembali ke segala arah, sebagian ke bawah, sehingga permukaan tetap lebih hangat daripada seharusnya.</p>
      <p><b>Aliran energi.</b> Sinar matahari sebagian besar adalah cahaya tampak, yang melewati udara. Rata-rata ${BU.incoming} W/m² tiba di puncak atmosfer; ${BU.reflected} dipantulkan oleh awan, es, dan tanah, ${BU.absAtm} diserap udara dan ${BU.absSurface} oleh permukaan. Permukaan yang hangat memancarkan ${BU.surfaceIR} W/m² inframerah. Sebagian besar diserap gas rumah kaca dan awan, yang mengirim ${BU.backIR} W/m² kembali ke bawah (Trenberth, Fasullo, dan Kiehl, 2009).</p>
      <p><b>Tanpa itu</b>, planet yang menyerap ${pct(1 - M.ALBEDO)} sinar matahari akan seimbang pada titik ia memancarkan sebanyak yang diserapnya:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{S_0 (1 - \alpha)}{4\sigma}\right)^{1/4}`)}</div>
      <div class="eq">${tex(String.raw`T = \left(\frac{${M.S0} \times ${F(1 - M.ALBEDO, 1)}}{4 \times 5.67 \times 10^{-8}}\right)^{1/4} \approx ${Math.round(M.T_BARE)}\ \text{K}`)}</div>
      <p>yaitu ${F(M.T_BARE_C, 0)} °C, dengan <i>S</i><sub>0</sub> = ${M.S0} W/m² sinar matahari yang tiba pada jarak Bumi, <i>α</i> = ${F(M.ALBEDO, 1)} bagian yang dipantulkan, dan <i>σ</i> tetapan Stefan–Boltzmann.</p>
      <p>Suhu permukaan rata-rata Bumi yang sebenarnya sekitar ${M.T_MEAN_C} °C. Efek rumah kaca alami membuatnya sekitar ${Math.round(M.T_MEAN_C - M.T_BARE_C)} °C lebih hangat: cukup hangat untuk air cair dan kehidupan.</p>
      <p><b>Gas-gasnya.</b> Gas rumah kaca utama adalah karbon dioksida, metana, uap air, dinitrogen oksida, dan CFC. Uap air paling melimpah, tetapi hanya bertahan di udara sekitar sembilan hari dan jumlahnya mengikuti suhu, sehingga ia memperkuat pemanasan, bukan memulainya.</p>
      <p><b>Potensi pemanasan global</b> (GWP) membandingkan seberapa banyak panas yang diperangkap satu kilogram gas selama 100 tahun dengan satu kilogram CO<sub>2</sub>. Nilainya bergantung pada seberapa kuat gas menyerap inframerah dan berapa lama ia bertahan.</p>
      <table class="data">
        <tr><th>gas</th><th>GWP (100 thn)</th><th>masa hidup</th></tr>
        ${M.GWP.map(g => `<tr><td>${g.name}, ${g.f}</td><td>${k(g.gwp)}</td><td>${g.life}</td></tr>`).join('')}
      </table>
      <p>(IPCC, 2013. Sumber yang lebih lama memberi metana 25 dan dinitrogen oksida 298.) CO<sub>2</sub> memiliki GWP terendah, tetapi manusia melepaskannya begitu banyak sehingga ia menyebabkan sebagian besar pemanasan tambahan.</p>`,
    cam: { target: [ST.green, 1.2, 0], az: 6, el: 6, dist: 34 }, lit: 'ghg', look: {}, scene: 'green',
    fig: "Gas rumah kaca dan inframerah",
  },
  {
    kicker: '9.4', title: "Peningkatan gas rumah kaca", sub: "kurva Keeling dan asal gas-gas itu",
    body: `
      <p class="lede">Sejak Revolusi Industri, pembakaran bahan bakar fosil, pembukaan hutan, dan pertanian telah menaikkan konsentrasi setiap gas rumah kaca utama.</p>
      <p><b>Kurva Keeling.</b> Charles David Keeling mulai mengukur CO<sub>2</sub> di Mauna Loa, Hawaii, pada 1958. Rata-rata tahunan naik dari ${M.co2Year(M.CO2_Y0)} ppm pada ${M.CO2_Y0} menjadi ${M.co2Year(M.CO2_Y1)} ppm pada ${M.CO2_Y1} (NOAA), persen perubahan sebesar</p>
      <div class="eq">${tex(String.raw`\frac{${M.co2Year(M.CO2_Y1)} - ${M.co2Year(M.CO2_Y0)}}{${M.co2Year(M.CO2_Y0)}} \times 100 = ${F(M.RISE_PCT, 1)}\%`)}</div>
      <p>Kenaikannya semakin cepat: ${F(M.RATE_FIRST)} ppm per tahun pada 1960-an, ${F(M.RATE_LAST)} ppm per tahun dari ${M.CO2_Y1 - 10} sampai ${M.CO2_Y1}.</p>
      <p><b>Zigzag tahunan.</b> Setiap tahun kurva memuncak pada bulan Mei dan mencapai dasar pada bulan September, dengan ayunan sekitar ${F(M.SEASON_SWING, 0)} ppm (rata-rata 2015–2024). Sebagian besar daratan dan hutan berada di Belahan Bumi Utara: pada musim panasnya, fotosintesis mengambil CO<sub>2</sub> dari udara lebih cepat daripada respirasi dan pembusukan mengembalikannya; pada musim dingin keseimbangannya berbalik.</p>
      <table class="data">
        <tr><th>gas</th><th>1750</th><th>${M.CO2_Y1}</th><th>sumber utama dari manusia</th></tr>
        ${G.map(g => `<tr><td>${g.f}</td><td>${g.pre} ${g.unit}</td><td>${g.now} ${g.unit}</td><td>${g.from}</td></tr>`).join('')}
      </table>
      <p>(1750: IPCC, 2021. ${M.CO2_Y1}: NOAA, rata-rata global kecuali CO<sub>2</sub>, yaitu Mauna Loa.) Sejak 1750, CO<sub>2</sub> naik ${pct(G[0].now / G[0].pre - 1)}, metana ${pct(G[1].now / G[1].pre - 1)}, dan dinitrogen oksida ${pct(G[2].now / G[2].pre - 1)}.</p>
      <p><b>Sumber alami</b> juga ada: gunung berapi dan respirasi (CO<sub>2</sub>), lahan basah dan rayap (metana), dan bakteri tanah (N<sub>2</sub>O). Inti es menunjukkan bahwa selama 800,000 tahun sebelum industri, CO<sub>2</sub> bertahan di antara sekitar 180 dan 300 ppm.</p>`,
    cam: { target: [ST.keel - 0.8, 0.3, 0], az: -4, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keel',
    fig: "Kurva Keeling",
  },
  {
    kicker: '9.5', title: "Perubahan iklim global", sub: "planet yang menghangat dan akibatnya",
    body: `
      <p class="lede">Iklim Bumi telah berubah sepanjang sejarahnya, tetapi pemanasan sejak akhir 1800-an terjadi jauh lebih cepat daripada perubahan alami masa lalu, dan mengikuti kenaikan gas rumah kaca.</p>
      <p><b>Catatan.</b> Batang-batang itu adalah suhu rata-rata global NASA, setiap tahun dibandingkan dengan rata-rata 1951–1980. Tahun terhangat yang tercatat adalah ${M.WARMEST}, pada ${sgn(M.tempYear(M.WARMEST))} °C; dibandingkan dengan 1880–1900, itu sekitar ${F(M.WARM_VS_EARLY, 1)} °C lebih hangat. Tahun-tahun tunggal berayun (tahun El Niño cenderung hangat), tetapi setiap dekade sejak 1970-an lebih hangat daripada dekade sebelumnya.</p>
      <p><b>Dampak.</b></p>
      <p>• <b>Permukaan laut naik</b> karena air laut memuai saat menghangat dan karena gletser serta lapisan es mencair, menggenangi lahan basah pesisir dan memindahkan penduduk pesisir.</p>
      <p>• <b>Cuaca menjadi lebih ekstrem:</b> lebih banyak gelombang panas, kekeringan yang lebih parah, dan hujan deras yang lebih lebat; badai yang lebih kuat.</p>
      <p>• <b>Spesies bergeser</b> ke arah kutub dan naik ke pegunungan, dan waktu musiman (pembungaan, migrasi) berubah. Vektor penyakit seperti nyamuk menyebar ke tempat baru.</p>
      <p>• <b>Kutub menghangat paling cepat.</b> Es laut yang mencair memperlihatkan lautan gelap, yang menyerap lebih banyak sinar matahari dan menghangat lebih lanjut: <b>umpan balik positif</b>. Permafrost yang mencair melepaskan CO<sub>2</sub> dan metana, umpan balik lainnya.</p>
      <p>• <b>Sirkulasi laut</b> dapat melambat karena air lelehan tawar mengencerkan air dingin dan asin yang tenggelam menggerakkan sirkulasi termohalin.</p>
      <p><b>Bukti iklim masa lalu</b> berasal dari inti es (gelembung udara menyimpan atmosfer lama; isotop oksigen mencatat suhu), cincin pohon, dan sedimen.</p>`,
    cam: { target: [ST.temp - 0.6, -0.5, 0], az: -4, el: 4, dist: 33 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "Catatan suhu global",
  },
  {
    kicker: '9.6', title: "Pemanasan laut", sub: "ke mana sebagian besar panas tambahan pergi",
    body: `
      <p class="lede">Laut telah menyerap sekitar ${pct(M.OCEAN_HEAT)} panas tambahan yang diperangkap gas rumah kaca sejak 1971 (IPCC, 2021).</p>
      <p><b>Pemutihan karang.</b> Karang pembentuk terumbu adalah hewan yang hidup bermitra dengan alga, <b>zooxanthellae</b>, dalam jaringannya. Alga berfotosintesis dan memberi karang gula; karang memberi mereka perlindungan dan nutrien (mutualisme). Ketika air bertahan sekitar 1 °C di atas bulan terhangat yang biasa, karang yang tertekan mengeluarkan algannya dan menjadi putih. Jika panas berlalu dengan cepat, alga dapat kembali dalam beberapa minggu sampai bulan; jika berlangsung lama, karang kelaparan dan mati, dan banyak spesies terumbu kehilangan habitatnya.</p>
      <p><b>Gambar.</b> Sebuah polip pada terumbu hipotetis yang bulan terhangatnya rata-rata ${M.REEF.mmm} °C. Saat air melewati ${M.BLEACH_AT} °C alga (biru) pergi dan polip memucat; saat air mendingin, alga kembali.</p>
      <p><b>Dampak lain air yang lebih hangat.</b></p>
      <p>• Air hangat menampung lebih sedikit oksigen terlarut, sehingga ikan dan hewan lain memiliki lebih sedikit untuk bernapas.</p>
      <p>• Spesies berpindah ke arah kutub atau ke air yang lebih dalam; yang tidak dapat berpindah, atau yang mangsanya berpindah, menurun.</p>
      <p>• Air memuai saat menghangat, menaikkan permukaan laut.</p>
      <p>• Es laut menyusut, mengambil habitat dari spesies yang berburu atau berbiak di atasnya, seperti beruang kutub dan anjing laut.</p>`,
    cam: { target: [ST.reef - 0.6, -0.5, 0], az: 10, el: 12, dist: 28 }, lit: 'algae', look: {}, scene: 'reef',
    fig: "Pemutihan karang",
  },
  {
    kicker: '9.7', title: "Pengasaman laut", sub: "CO₂ larut dalam air laut",
    body: `
      <p class="lede">Laut menyerap sekitar seperempat CO<sub>2</sub> yang dilepaskan manusia. Itu memperlambat pemanasan, tetapi membuat air laut lebih asam.</p>
      <p><b>Kimianya.</b> CO<sub>2</sub> larut dan bereaksi dengan air membentuk asam karbonat, yang melepaskan ion hidrogen:</p>
      <div class="eq">${tex(String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`)}</div>
      <div class="eq">${tex(String.raw`\text{H}_2\text{CO}_3 \rightarrow \text{H}^+ + \text{HCO}_3^-`)}</div>
      <p>Lebih banyak H<sup>+</sup> berarti pH lebih rendah. pH permukaan laut telah turun dari sekitar ${M.PH.pre} sebelum industri menjadi sekitar ${M.PH.now} sekarang (IPCC, 2021). Skala pH bersifat logaritmik, sehingga</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{\text{now}}}{[\text{H}^+]_{\text{before}}} = 10^{${M.PH.pre} - ${M.PH.now}} \approx ${F(M.H_FACTOR)}`)}</div>
      <p>sekitar ${pct(M.H_FACTOR - 1)} lebih banyak ion hidrogen (sering dibulatkan menjadi 30%).</p>
      <p><b>Mengapa cangkang menderita.</b> Pada gambar, ion hidrogen (merah) bergabung dengan ion karbonat, mengubahnya menjadi bikarbonat:</p>
      <div class="eq">${tex(String.raw`\text{H}^+ + \text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`)}</div>
      <p>Karang, kerang, tiram, bulu babi, dan sebagian plankton membangun cangkang dan rangkanya dari kalsium karbonat, CaCO<sub>3</sub>, dari Ca<sup>2+</sup> dan CO<sub>3</sub><sup>2−</sup>. Dengan karbonat yang lebih sedikit di air, membangun cangkang membutuhkan lebih banyak energi, dan pada air yang cukup asam, cangkang yang sudah ada larut. Karena hewan-hewan ini menopang banyak jaring-jaring makanan laut, dan terumbu karang melindungi sekitar seperempat spesies laut, kerugiannya menyebar.</p>
      <p>Pengasaman disebabkan oleh lebih banyak CO<sub>2</sub> di udara, terutama dari pembakaran bahan bakar fosil; satu-satunya perbaikan yang bertahan lama adalah mengurangi emisi.</p>`,
    cam: { target: [ST.acid, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'hion', look: {}, scene: 'acid',
    fig: "Asam karbonat dan karbonat",
  },
  {
    kicker: '9.8', title: "Spesies invasif", sub: "spesies yang diintroduksi, menyebar, dan mengambil alih",
    body: `
      <p class="lede">Spesies invasif adalah spesies yang dipindahkan manusia, dengan sengaja atau tidak, ke tempat ia menyebar cepat dan merugikan spesies asli, ekosistem, atau perekonomian.</p>
      <p><b>Mengapa mereka berhasil.</b> Penyerbu sering kali <b>generalis</b> dan <b>terseleksi-r</b>: mereka memakan banyak hal, menoleransi banyak kondisi, dan bereproduksi dini dan sering. Di tempat baru mereka meninggalkan pemangsa, parasit, dan pesaing yang menahan mereka di tempat asal. Mereka mengalahkan atau memakan spesies asli dan dapat mengubah habitatnya sendiri.</p>
      <p><b>Gambar</b> (hipotetis): penyerbu tiba di pelabuhan dan menyebar ke luar, petak demi petak. Penyebarannya mengikuti kurva berbentuk S: fase lambat saat hanya sedikit individu menetap, lalu penyebaran cepat, lalu mendatar saat mengisi habitat yang tersedia. Inilah mengapa <b>deteksi dini dan respons cepat</b> paling penting: pengendalian paling murah saat populasi masih kecil.</p>
      <table class="data">
        <tr><th>penyerbu</th><th>bagaimana tiba</th><th>kerugian</th></tr>
        <tr><td>kerang zebra</td><td>air balast kapal, Danau-Danau Besar, 1980-an</td><td>menyaring plankton, menyumbat pipa saluran masuk air, mencekik kerang asli</td></tr>
        <tr><td>kudzu</td><td>ditanam di AS bagian Selatan untuk mengendalikan erosi</td><td>tumbuh menutupi dan menaungi pohon asli</td></tr>
        <tr><td>ikan karper Asia</td><td>didatangkan untuk membersihkan kolam akuakultur</td><td>mengalahkan ikan asli dalam memperebutkan plankton</td></tr>
        <tr><td>kumbang penggerek ash zamrud</td><td>dalam bahan kemasan kayu</td><td>telah membunuh ratusan juta pohon ash</td></tr>
        <tr><td>kodok tebu</td><td>dilepas di Australia untuk mengendalikan kumbang</td><td>meracuni pemangsa asli yang memakannya</td></tr>
      </table>
      <p><b>Pengendalian.</b> Memeriksa dan membersihkan air balast, perahu, dan muatan; menyingkirkan penyerbu dengan tangan, perangkap, atau herbisida; dan, dengan hati-hati, memasukkan pemangsa alami (pengendalian hayati), yang dapat menjadi invasif sendiri, seperti yang dialami kodok tebu.</p>`,
    cam: { target: [ST.inv - 1.0, -1.0, 0], az: -4, el: 18, dist: 40 }, lit: 'invader', look: {}, scene: 'inv',
    fig: "Penyerbu yang menyebar",
  },
  {
    kicker: '9.9', title: "Spesies terancam punah", sub: "spesies mana yang berisiko, dan bagaimana mereka dilindungi",
    body: `
      <p class="lede">Suatu spesies terancam punah ketika berisiko punah di seluruh atau sebagian besar wilayah sebarannya; terancam (threatened) ketika kemungkinan menjadi terancam punah.</p>
      <p><b>Siapa yang berisiko.</b> Spesies dengan makanan atau habitat khusus, wilayah sebaran kecil, laju reproduksi rendah (spesies terseleksi-K seperti mamalia dan burung besar), atau wilayah yang luas paling terpukul. Begitu pula spesies yang dihargai manusia sebagai makanan, piala, atau obat.</p>
      <p><b>Penyebabnya</b> sebagian besar hilangnya habitat, disusul spesies invasif, pemanenan berlebihan (termasuk perburuan liar), pencemaran, dan perubahan iklim.</p>
      <p><b>Perlindungan.</b></p>
      <p>• <b>Endangered Species Act</b> (AS, 1973) mendaftar spesies terancam punah dan terancam, melarang merugikan mereka, dan melindungi habitat kritis mereka.</p>
      <p>• <b>CITES</b> (1973, internasional) mengendalikan perdagangan spesies terancam punah dan bagian tubuhnya, seperti gading.</p>
      <p>• Kawasan lindung, penangkaran dan reintroduksi, serta pemulihan habitat.</p>
      <p><b>Gambar: elang botak.</b> DDT yang disemprotkan pada tanaman mengalami biomagnifikasi sepanjang rantai makanan, dan elang dengan kadar tinggi bertelur dengan cangkang tipis yang pecah. Pada ${M.EAGLE[0][0]} hanya ${k(M.EAGLE[0][1])} pasang sarang yang diketahui di 48 negara bagian bawah. Setelah AS melarang DDT pada 1972 dan elang dilindungi di bawah Endangered Species Act, jumlahnya pulih: ${k(M.EAGLE[1][1])} pasang pada ${M.EAGLE[1][0]}, ${Math.round(M.EAGLE_X)} kali lipat, saat dikeluarkan dari daftar (US Fish and Wildlife Service). Survei udara ${M.EAGLE[2][0]} memperkirakan ${k(M.EAGLE[2][1])} pasang. Batang-batangnya berskala logaritmik: setiap garis kisi adalah sepuluh kali garis di bawahnya.</p>`,
    cam: { target: [ST.eagle - 0.8, 0, 0], az: -4, el: 4, dist: 32 }, lit: 'pairs', look: {}, scene: 'eagle',
    fig: "Pemulihan elang botak",
  },
  {
    kicker: '9.10', title: "Dampak manusia pada keanekaragaman hayati", sub: "hilangnya habitat, fragmentasi, dan cara memperlambatnya",
    body: `
      <p class="lede">Ancaman utama bagi keanekaragaman hayati diringkas sebagai <b>HIPPCO</b>: Habitat destruction (perusakan habitat), Invasive species (spesies invasif), Population growth (pertumbuhan penduduk), Pollution (pencemaran), Climate change (perubahan iklim), dan Overexploitation (eksploitasi berlebihan).</p>
      <p><b>Fragmentasi habitat.</b> Jalan, pertanian, penebangan, dan kota memecah habitat besar menjadi petak-petak kecil yang terisolasi. Setiap potongan menambah tepi. Dekat tepi ada lebih banyak cahaya, angin, dan pengeringan, serta lebih banyak pemangsa, parasit, dan spesies invasif; spesies yang membutuhkan bagian dalam hutan yang dalam tidak dapat hidup di sana.</p>
      <p><b>Gambar</b> (hipotetis): hutan ${Fr.L} km × ${Fr.L} km, ${M.AREA} km², yang efek tepinya menjangkau ${Fr.d} km ke dalam. Utuh, bagian dalamnya adalah (${Fr.L} − 2 × ${Fr.d})² = ${M.INT_WHOLE} km². Dua jalan memotongnya menjadi empat persegi ${Fr.L / 2} km, masing-masing dengan bagian dalam (${Fr.L / 2} − 2 × ${Fr.d})² = ${(Fr.L / 2 - 2 * Fr.d) ** 2} km²:</p>
      <div class="eq">${tex(String.raw`4 \times ${(Fr.L / 2 - 2 * Fr.d) ** 2} = ${M.INT_CUT}\ \text{km}^2`)}</div>
      <div class="eq">${tex(String.raw`\frac{${M.INT_WHOLE} - ${M.INT_CUT}}{${M.INT_WHOLE}} \times 100 = ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}\%\ \text{lost}`)}</div>
      <p>Jalan-jalan itu hampir tidak memakan luas, namun ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}% habitat bagian dalam hilang. Petak yang kecil dan terisolasi juga menampung populasi kecil, yang kehilangan keanekaragaman genetik dan mudah musnah (biogeografi pulau, 2.3).</p>
      <p><b>Tekanan lain.</b> Eksploitasi berlebihan (penangkapan ikan berlebihan, perburuan liar, perdagangan hewan peliharaan); pencemaran; perubahan iklim yang menggeser habitat lebih cepat daripada yang dapat diikuti spesies; dan domestikasi serta pertanian monokultur yang mempersempit keanekaragaman genetik tanaman dan ternak.</p>
      <p><b>Cara memperlambat kehilangan.</b> Melindungi cagar yang luas; <b>koridor habitat</b> yang menghubungkan petak-petak sehingga hewan dapat berpindah dan populasi bercampur; penyeberangan satwa liar di atas dan di bawah jalan; memulihkan habitat yang hilang; dan penggunaan lahan yang berkelanjutan, seperti penebangan selektif alih-alih tebang habis.</p>`,
    cam: { target: [ST.frag, -2.2, 0], az: 18, el: 40, dist: 31 }, lit: 'interior', look: {}, scene: 'frag',
    fig: "Habitat tepi dan bagian dalam",
  },
];

const T = s => M.water(s.c);
export const PLATES = {
  ground: { text: "Permukaan menyerap sinar matahari dan, karena hangat, memancarkan inframerah. Semakin hangat, semakin banyak yang dipancarkannya.", facts: () => [["sinar matahari yang diserap", `${BU.absSurface} W/m²`], ["inframerah yang dipancarkan", `${BU.surfaceIR} W/m²`]] },
  atmos: { text: "Nitrogen dan oksigen, 99% udara kering, hampir tidak menyerap inframerah. Efek rumah kaca berasal dari sedikit gas yang menyerapnya.", facts: () => [["sinar matahari yang diserapnya", `${BU.absAtm} W/m²`]] },
  ghg: { text: "Molekul dengan tiga atom atau lebih (CO₂, H₂O, CH₄, N₂O) bergetar saat menyerap inframerah, lalu memancarkannya kembali ke arah acak: ke atas ke angkasa atau kembali ke bawah.", facts: () => [["GWP metana", `${M.gwp('ch4')}`], ["GWP dinitrogen oksida", `${M.gwp('n2o')}`]] },
  sun: { text: "Sinar matahari sebagian besar adalah cahaya tampak, yang diloloskan udara. Sekitar 30% dipantulkan; sisanya menghangatkan udara dan tanah.", facts: () => [["tiba, rata-rata", `${BU.incoming} W/m²`], ['reflected', `${BU.reflected} W/m²`]] },
  ir: { text: "Permukaan memancarkan inframerah. Sebagian lolos ke angkasa melalui celah tempat tidak ada gas yang menyerap; sebagian besar tertangkap di atmosfer. (Jalur pada gambar bersifat skematis.)", facts: () => [["dari permukaan", `${BU.surfaceIR} W/m²`], ["menuju angkasa", `${BU.outIR} W/m²`]] },
  back: { text: "Inframerah yang dipancarkan kembali ke bawah oleh gas rumah kaca dan awan: efek rumah kaca. Semakin banyak gas rumah kaca, semakin banyak pula inframerah ini.", facts: () => [["kembali ke permukaan", `${BU.backIR} W/m²`], ["permukaan, tanpa efek itu", `${F(M.T_BARE_C, 0)} °C`], ["permukaan, dengan efek itu", `sekitar ${M.T_MEAN_C} °C`]] },
  cfc: { text: "CFC-11 (CFCl₃), dahulu dipakai dalam kaleng aerosol dan busa. Zat ini tidak reaktif di udara bawah, sehingga bertahan cukup lama untuk mencapai stratosfer.", facts: () => [["atom klorin", '3']] },
  uv: { text: "Ultraviolet kuat (UV-C), yang hanya ada tinggi di stratosfer, memiliki energi cukup untuk memutus ikatan karbon–klorin.", facts: () => [] },
  cl: { text: "Klorin bebas. Ia mengambil oksigen dari O₃, lalu memberikannya kepada atom O bebas sebagai O₂, dan siap memulai lagi: sebuah katalis.", facts: s => [['step', M.ozStep(s.c)], ["O₃ yang dihancurkan per Cl", `over ${k(M.OZONE.perCl)}`]] },
  o3: { text: "Ozon menyerap UV-B dan UV-C, melindungi kehidupan di tanah dari kerusakan DNA.", facts: () => [['layer', `${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km di atas`]] },
  oatom: { text: "Atom oksigen bebas terbentuk di stratosfer ketika UV memecah O₂ dan O₃. ClO bertemu satu atom dan menyerahkan oksigennya kepadanya.", facts: () => [] },
  cfc12: { text: "CFC-12 (CCl₂F₂), dahulu zat pendingin yang lazim pada kulkas dan pendingin udara mobil.", facts: () => [["GWP (100 thn)", k(M.gwp('cfc12'))], ["dilarang berdasarkan", `Protokol Montreal, ${M.MONTREAL}`]] },
  hfc: { text: "HFC-134a hanya memiliki karbon, hidrogen, dan fluor. Tidak ada klorin, jadi tidak ada penipisan ozon; tetapi ia memerangkap panas dengan kuat.", facts: () => [["GWP (100 thn)", k(M.gwp('hfc'))], ["dikurangi bertahap berdasarkan", `Amendemen Kigali, ${M.KIGALI}`]] },
  freecl: { text: "Setiap klorin yang dibebaskan dari satu CFC dapat menghancurkan ribuan molekul ozon.", facts: () => [] },
  uv2: { text: "Sinar ultraviolet yang sama mengenai kedua molekul; hanya yang berklorin yang melepaskan perusak ozon.", facts: () => [] },
  keel: { text: "CO₂ bulanan di Mauna Loa: rata-rata tahunan (NOAA, 1959–2025) dengan rata-rata siklus musiman 2015–2024 di atasnya.", facts: s => { const t = M.keelT(s.c); return [['year', F(t, 1)], ['CO₂', `${F(M.co2(t), 1)} ppm`]]; } },
  trend: { text: "Rata-rata tahunan. Ia naik lebih cepat setiap dekade.", facts: () => [['1960s', `${F(M.RATE_FIRST)} ppm/yr`], [`${M.CO2_Y1 - 10}–${M.CO2_Y1}`, `${F(M.RATE_LAST)} ppm/yr`]] },
  warm: { text: "Tahun yang lebih hangat daripada rata-rata 1951–1980 (NASA GISTEMP v4). Sejak 1980 hampir setiap tahun begitu.", facts: s => { const y = Math.min(Math.floor(M.tempT(s.c)), M.T_Y1); return [['year', `${y}`], ['anomaly', `${sgn(M.tempYear(y))} °C`]]; } },
  cool: { text: "Tahun yang lebih dingin daripada rata-rata 1951–1980. Hampir semuanya sebelum 1980.", facts: () => [] },
  zero: { text: "Suhu rata-rata global 1951–1980, garis dasar yang menjadi acuan NASA setiap tahun.", facts: () => [] },
  skeleton: { text: "Polip karang membangun kerangkanya dari kalsium karbonat. Lapis demi lapis, selama berabad-abad, mereka membentuk terumbu.", facts: () => [] },
  polyp: { text: "Seekor polip karang, hewan yang berkerabat dengan ubur-ubur. Warnanya sebagian besar berasal dari alga di jaringannya; tanpa alga itu ia putih.", facts: s => [["alga tersisa", pct(1 - M.expelled(T(s)))]] },
  algae: { text: "Zooxanthellae: alga fotosintetik yang memberi karang sebagian besar makanannya. Saat tertekan panas, karang mengeluarkannya.", facts: s => [['water', `${F(T(s), 1)} °C`], ['expelled', pct(M.expelled(T(s)))]] },
  thermo: { text: `Terumbu hipotetis yang bulan terhangatnya rata-rata ${M.REEF.mmm} °C. Pemutihan dimulai sekitar 1 °C di atasnya.`, facts: s => [['water', `${F(T(s), 1)} °C`], ['threshold', `${M.BLEACH_AT} °C`]] },
  sea: { text: "Air laut menyerap CO₂ dari udara. Makin banyak CO₂ di udara, makin banyak yang larut.", facts: () => [["pH sebelum industri", `about ${M.PH.pre}`], ["pH saat ini", `about ${M.PH.now}`]] },
  shell: { text: "Cangkang dan kerangka kalsium karbonat dibangun dari Ca²⁺ dan CO₃²⁻. Ion karbonat yang lebih sedikit membuat pembangunan lebih sulit.", facts: () => [] },
  co2in: { text: "Satu molekul CO₂ dari udara. Bersama air ia membentuk asam karbonat, H₂CO₃.", facts: s => [['step', M.acStep(s.c)]] },
  water: { text: "Air bergabung dengan CO₂ membentuk asam karbonat; oksigennya menjadi oksigen ketiga pada asam itu.", facts: () => [] },
  hion: { text: "Ion hidrogen yang dilepaskan asam karbonat. Ia menurunkan pH, dan menangkap ion karbonat.", facts: s => [['step', M.acStep(s.c)], ["H⁺ sejak industri", `naik sekitar ${pct(M.H_FACTOR - 1)}`]] },
  carb: { text: "Sebuah ion karbonat, dalam perjalanan menuju cangkang, sampai ion hidrogen mengubahnya menjadi bikarbonat, yang tidak dapat dipakai cangkang.", facts: () => [] },
  land: { text: "Lanskap habitat asli (hipotetis), dibagi menjadi petak-petak untuk mengikuti penyebarannya.", facts: s => [["petak yang diinvasi", `${M.invCells(M.invT(s.c))} of ${M.INV_N}`]] },
  port: { text: "Sebagian besar invasi dimulai di tempat barang dan orang tiba: pelabuhan, jalan, kebun, dan toko hewan peliharaan.", facts: () => [] },
  natives: { text: "Spesies asli menyusut di tempat penyerbu mengambil alih ruang, cahaya, makanan, atau air mereka.", facts: () => [] },
  invader: { text: "Si penyerbu: berkembang biak cepat dan bebas dari musuh alaminya, ia menyebar ke luar dari tempat ia tiba.", facts: s => { const t = M.invT(s.c); return [["tahun sejak kedatangan", F(t, 1)], ["bagian yang diinvasi", pct(M.invaded(t))]]; } },
  spread: { text: "Bagian lanskap yang diinvasi: masa tertunda, penyebaran cepat, lalu mendatar ketika hampir tidak ada lagi yang dapat diambil.", facts: s => { const t = M.invT(s.c); return [['years', F(t, 1)], ['share', pct(M.invaded(t))]]; } },
  pairs: { text: `Pasangan elang botak bersarang di 48 negara bagian bawah (USFWS). Angka ${M.EAGLE[2][0]} adalah perkiraan survei udara, metode berbeda dari penghitungan sarang sebelumnya.`, facts: () => M.EAGLE.map(([y, n]) => [`${y}`, k(n)]) },
  laws: { text: "DDT dilarang di AS pada 1972; Endangered Species Act 1973 melindungi elang dan sarangnya. Elang dikeluarkan dari daftar pada 2007.", facts: () => [] },
  forest: { text: `Hutan persegi hipotetis, ${Fr.L} km pada tiap sisinya.`, facts: () => [['area', `${M.AREA} km²`]] },
  edge: { text: `Habitat tepi: dalam jarak ${Fr.d} km dari tepi, tempat cahaya, angin, pemangsa, dan penyerbu masuk.`, facts: s => [["luas tepi", `${F(M.AREA - M.interiorNow(M.cut(s.c)), 0)} km²`]] },
  interior: { text: "Habitat inti, jauh dari tepi mana pun: yang dibutuhkan spesies hutan dalam. Ia menyusut jauh lebih cepat daripada luas hutan.", facts: s => [['interior', `${F(M.interiorNow(M.cut(s.c)), 0)} km²`], ["seluruh hutan", `${M.INT_WHOLE} km²`], ["dibagi empat", `${M.INT_CUT} km²`]] },
  roads: { text: "Dua jalan melintasi hutan. Keduanya memakan sedikit luas tetapi menambah tepi di kedua sisi masing-masing.", facts: () => [] },
};
