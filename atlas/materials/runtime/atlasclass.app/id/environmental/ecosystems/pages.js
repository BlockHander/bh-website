// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 10,000
const pct = x => `${Math.round(x * 100)}%`;
const C = M.CBUDGET, WF = M.WFLUX, H = M.HOPPER;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Dunia makhluk hidup: ekosistem", sub: "bagaimana energi mengalir dan materi berdaur",
    body: `
      <p class="lede">Ekosistem adalah semua makhluk hidup di suatu area bersama dunia tak hidup yang menjadi tumpuan mereka. Bab ini mengikuti dua hal di dalamnya: energi, yang mengalir satu arah, dan materi, yang berputar.</p>
      <p>Gambar adalah piramida energi. Produsen menangkap sekitar ${M.SUN_CAPTURED}% sinar matahari yang sampai kepadanya, di sini ${k(M.pEnergy(0))} kkal per meter persegi setiap tahun. Setiap tingkat di atasnya hanya menyimpan sekitar ${pct(M.RULE)} dari tingkat di bawahnya; sisanya keluar sebagai kalor (merah). Itulah sebabnya puncaknya sangat kecil.</p>
      <p>Bab ini dimulai dengan bagaimana spesies berinteraksi dan di mana mereka hidup: bioma di darat dan di air, yang ditentukan oleh iklim, cahaya, dan nutrien. Kemudian mengikuti atom karbon, nitrogen, fosfor, dan air melalui siklusnya antara makhluk hidup, udara, air, dan batuan. Terakhir, mengikuti energi: berapa banyak yang ditangkap produsen, bagaimana ia berpindah naik tingkat trofik, dan bagaimana rantai makanan saling terkait menjadi jaring-jaring.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.8, 0], az: 24, el: 20, dist: 32 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Energi melalui ekosistem",
  },
  {
    kicker: '1.1', title: "Pengantar ekosistem", sub: "bagaimana spesies berinteraksi, dan bagaimana persaingan dikurangi",
    body: `
      <p class="lede"><b>Ekosistem</b> adalah semua organisme di suatu area bersama bagian tak hidup (abiotik) yang menjadi tumpuan mereka: air, tanah, udara, sinar matahari, dan suhu. Bagian hidup (biotik) saling terikat oleh siapa memakan siapa dan siapa bersaing dengan siapa.</p>
      <p>Pada <b>predasi</b> pemangsa memakan organisme lain, mangsanya. <b>Simbiosis</b> adalah interaksi erat jangka panjang antara dua spesies; ketiga jenisnya adalah mutualisme, komensalisme, dan parasitisme.</p>
      <table class="data">
        <tr><th>interaksi</th><th>spesies 1</th><th>spesies 2</th><th>contoh</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ diuntungkan, − dirugikan, 0 tidak terpengaruh.) Parasit biasanya memakan inangnya tanpa cepat membunuhnya; pemangsa membunuh mangsanya.</p>
      <p><b>Kompetisi</b> terjadi setiap kali suatu sumber daya terbatas: makanan, air, cahaya, tempat bersarang. Ia dapat terjadi antaranggota satu spesies atau antarspesies berbeda, dan merugikan kedua pihak, karena masing-masing mendapat lebih sedikit daripada jika sendiri.</p>
      <p><b>Pembagian sumber daya</b> mengurangi kompetisi: spesies membagi suatu sumber daya dengan memakainya dengan cara, tempat, atau waktu yang berbeda.</p>
      <ul>
        <li><b>Temporal:</b> pada waktu berbeda, seperti elang berburu siang hari dan burung hantu malam hari.</li>
        <li><b>Spasial:</b> di tempat berbeda, seperti burung warbler pada gambar.</li>
        <li><b>Morfologis:</b> dengan ciri tubuh berbeda, seperti burung finch yang paruhnya cocok untuk biji berukuran berbeda.</li>
      </ul>
      <p><b>Gambar.</b> Beberapa spesies burung warbler memakan serangga di hutan cemara yang sama. Pada 1950-an Robert MacArthur mengamati di mana masing-masing mencari makan. Warbler Cape May (merah) mencari makan terutama di dekat puncak dan ujung terluar. Warbler dada-cokelat (biru) mencari makan di bagian tengah, dekat batang. Warbler pantat-kuning (hitam) mencari makan di bagian rendah pohon. Mereka berbagi pohon, tetapi masing-masing punya bagiannya sendiri.</p>`,
    cam: { target: [ST.part + 1.4, -0.1, 0], az: 18, el: 10, dist: 27 }, lit: 'capemay', look: {}, scene: 'part',
    fig: "Burung warbler membagi satu pohon cemara",
  },
  {
    kicker: '1.2', title: "Bioma darat", sub: "suhu dan presipitasi menentukan apa yang tumbuh",
    body: `
      <p class="lede"><b>Bioma</b> adalah wilayah luas yang tumbuhan dan hewannya beradaptasi dengan iklimnya. Di darat, dua angka yang paling penting adalah suhu rata-rata dan presipitasi tahunan.</p>
      <p><b>Gambar</b> adalah diagram iklim. Setiap cakram adalah tempat khas dalam satu bioma, diletakkan menurut suhu rata-rata tahunannya (mendatar) dan presipitasinya (ke atas). Titik merah mengunjungi masing-masing secara bergiliran. Rentang nyata lebar dan saling tumpang tindih: bioma adalah pola, bukan pagar.</p>
      <table class="data">
        <tr><th>bioma</th><th>°C</th><th>cm/tahun</th><th>ciri khasnya</th></tr>
        ${M.BIOMES.map(b => `<tr><td>${b.name}</td><td>${F(b.temp, 0)}</td><td>${b.precip}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>Bacalah diagram ke dua arah. Naik pada suhu tetap, lebih banyak hujan berarti tumbuhan lebih banyak dan lebih tinggi: pada sekitar 10 °C, padang rumput berganti hutan musiman lalu hutan hujan. Mendatar, kehangatan menentukan panjang musim tumbuh: tundra dan gurun sama-sama mendapat sedikit hujan, tetapi yang satu beku dan yang lain panas.</p>
      <p><b>Nutrien tanah</b> mengikuti penguraian. Di hutan hujan tropis, suhu hangat dan hujan menguraikan materi mati dengan cepat dan tumbuhan langsung menyerap kembali nutriennya, sehingga tanahnya tipis dan miskin. Di tundra dan taiga, suhu dingin memperlambat penguraian dan nutrien tetap terkunci dalam materi mati.</p>
      <p>Di mana pohon untuk kayu, air tawar, dan sumber daya lahan lain ditemukan bergantung pada iklim, geografi, lintang, ketinggian, nutrien, dan tanah. Bioma tidak tetap: batasnya telah bergeser pada masa lalu dan bergeser lagi seiring iklim menghangat. Mendaki gunung seperti bepergian menuju kutub: bioma berubah menurut ketinggian seperti menurut lintang.</p>`,
    cam: { target: [ST.biome + 0.2, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'place', look: {}, scene: 'biome',
    fig: "Bioma pada diagram iklim",
  },
  {
    kicker: '1.3', title: "Bioma perairan", sub: "salinitas, kedalaman, cahaya, dan nutrien",
    body: `
      <p class="lede">Di air, faktor penentunya adalah <b>salinitas</b>, <b>kedalaman</b>, <b>kekeruhan</b> (seberapa keruh air), <b>nutrien</b>, dan <b>suhu</b>. Bersama-sama, faktor ini menentukan di mana ikan dan sumber daya perairan lain ditemukan.</p>
      <p>Bioma <b>air tawar</b> adalah sungai kecil, sungai, kolam, dan danau; semuanya sumber air minum yang vital. Bioma <b>laut</b> adalah samudra, terumbu karang, rawa asin, dan estuari.</p>
      <p><b>Danau</b> memiliki empat zona, ditunjukkan pada gambar.</p>
      <ul>
        <li><b>Litoral:</b> tepi dangkal, tempat cahaya mencapai dasar dan tumbuhan berakar tumbuh.</li>
        <li><b>Limnetik:</b> perairan terbuka dekat permukaan, cukup terang bagi fitoplankton untuk berfotosintesis.</li>
        <li><b>Profundal:</b> perairan terbuka dalam di bawah jangkauan cahaya, tempat sedikit atau tidak ada fotosintesis.</li>
        <li><b>Bentik:</b> sedimen dasar, rumah bagi cacing, larva serangga, dan pengurai.</li>
      </ul>
      <p><b>Cahaya memudar seiring kedalaman.</b> Setiap meter air menyerap pecahan cahaya yang sama dari yang sampai kepadanya. Di danau ini (hipotetis, air jernih) cahaya berkurang setengah setiap ${F(M.HALF_DEPTH)} m:</p>
      <div class="eq">${tex(String.raw`I = I_0\,e^{-kz}, \quad k = ${M.KLIGHT.toFixed(2)}\ \text{m}^{-1}`)}</div>
      <p>Pada ${M.LAKE.photic} m hanya ${F(M.light(M.LAKE.photic), 0)}% cahaya permukaan yang tersisa. Kedalaman itu biasanya dianggap sebagai dasar <b>zona fotik</b>, lapisan tempat fotosintesis dapat melampaui respirasi. Air keruh memiliki <i>k</i> lebih besar dan zona fotik lebih dangkal.</p>
      <p><b>Lahan basah</b> memiliki tanah yang jenuh air selama sebagian besar tahun. Lahan basah menyaring polutan, menyerap air banjir, dan mengisi ulang air tanah. <b>Estuari</b>, tempat sungai bertemu laut, mencampur air tawar dan air asin; rawa asin dan hutan bakau tumbuh di sana, dan sungai membawa nutrien yang membuatnya sangat produktif. <b>Terumbu karang</b> tumbuh di perairan hangat, dangkal, dan jernih, dibangun oleh karang yang hidup bermutualisme dengan alga di jaringannya. <b>Samudra terbuka</b> miskin nutrien per meter persegi, tetapi begitu luas sehingga algainya melakukan kira-kira separuh fotosintesis Bumi, menyuplai sebagian besar oksigen di udara dan menyerap karbon dioksida.</p>`,
    cam: { target: [ST.lake + 0.4, -0.6, 0], az: 10, el: 6, dist: 37 }, lit: 'light', look: {}, scene: 'lake',
    fig: "Zona-zona danau",
  },
  {
    kicker: '1.4', title: "Siklus karbon", sub: "sumber, penyerap, dan karbon yang tetap di udara",
    body: `
      <p class="lede">Siklus karbon adalah perpindahan atom karbon antara <b>sumber</b>, yang melepaskan karbon, dan <b>penyerap</b>, yang mengambil lebih banyak daripada yang dilepaskannya.</p>
      <p><b>Pertukaran cepat.</b> Fotosintesis mengambil CO<sub>2</sub> dari udara dan membangunnya menjadi gula: penyerap. Respirasi seluler oleh tumbuhan, hewan, dan pengurai mengembalikannya: sumber. CO<sub>2</sub> juga larut ke dalam air permukaan laut dan keluar lagi. Pertukaran ini memindahkan karbon dalam hitungan tahun hingga abad.</p>
      <p><b>Penyimpan lambat.</b> Sebagian reservoir menyimpan karbon selama jutaan tahun. Organisme laut membangun cangkang kalsium karbonat yang mengendap dan menjadi batu gamping. Tumbuhan dan plankton mati yang terkubur sebelum sempat terurai menjadi batu bara, minyak, dan gas alam. Membakar <b>bahan bakar fosil</b> itu melepaskan, dalam hitungan dekade, karbon yang terkunci selama jutaan tahun.</p>
      <table class="data">
        <tr><th>reservoir</th><th>karbon (GtC)</th></tr>
        ${M.RESERVOIRS.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>Anggaran atmosfer</b>, dirata-ratakan selama 2010–2019 (Global Carbon Budget 2020), dalam gigaton karbon per tahun:</p>
      <table class="data">
        <tr><th>sumber</th><th>GtC/tahun</th><th>penyerap</th><th>GtC/tahun</th></tr>
        <tr><td>bahan bakar fosil dan semen</td><td>${C.fossil}</td><td>tumbuhan darat dan tanah</td><td>${C.land}</td></tr>
        <tr><td>perubahan penggunaan lahan</td><td>${C.landUse}</td><td>laut</td><td>${C.ocean}</td></tr>
        <tr><th>total</th><th>${F(M.C_SOURCES)}</th><th>total</th><th>${F(M.C_SINKS)}</th></tr>
      </table>
      <p>Apa yang tidak diambil penyerap tetap di udara: ${F(M.C_SOURCES)} − ${F(M.C_SINKS)} = ${F(M.C_GROWTH)} GtC per tahun, sekitar ${pct(M.C_GROWTH / M.C_SOURCES)} dari yang dilepaskan. Satu bagian per juta CO<sub>2</sub> di atmosfer adalah ${M.GTC_PER_PPM} GtC, jadi:</p>
      <div class="eq">${tex(String.raw`\frac{${F(M.C_GROWTH)}\ \text{GtC/yr}}{${M.GTC_PER_PPM}\ \text{GtC/ppm}} = ${F(M.PPM_PER_YR)}\ \text{ppm per year}`)}</div>
      <p><b>Gambar.</b> Setiap bola adalah ${M.C_TOKEN} GtC. Dalam satu tahun ${Math.round(M.C_SOURCES / M.C_TOKEN)} tercurah ke udara (merah) dan ${Math.round(M.C_SINKS / M.C_TOKEN)} meninggalkannya, ke tumbuhan (hitam) dan laut (biru). Lapisan merah adalah sisanya: kenaikan CO<sub>2</sub> atmosfer pada tahun itu.</p>`,
    cam: { target: [ST.carbon - 0.4, 0.8, 0], az: 8, el: 8, dist: 37 }, lit: 'added', look: {}, scene: 'carbon',
    fig: "Anggaran karbon atmosfer",
  },
  {
    kicker: '1.5', title: "Siklus nitrogen", sub: "fiksasi, asimilasi, amonifikasi, nitrifikasi, denitrifikasi",
    body: `
      <p class="lede">Siklus nitrogen adalah perpindahan atom dan molekul yang mengandung nitrogen antara sumber dan penyerap. Mikroorganisme di tanah menjalankan sebagian besar langkahnya.</p>
      <p>Nitrogen ada dalam setiap protein dan asam nukleat. <b>Atmosfer</b>, ${M.AIR_N2}% N<sub>2</sub>, adalah reservoir terbesar dengan selisih jauh, tetapi ikatan rangkap tiga N<sub>2</sub> begitu kuat sehingga tumbuhan dan hewan tidak dapat memakainya. Reservoir lain, di tanah, air, dan makhluk hidup, menyimpan senyawa nitrogen untuk waktu yang relatif singkat.</p>
      <p><b>Gambar</b> mengikuti satu atom nitrogen (merah) melalui kelima langkah.</p>
      <ol>
        <li><b>Fiksasi nitrogen.</b> Bakteri tanah tertentu mengubah N<sub>2</sub> atmosfer menjadi amonia (NH<sub>3</sub>). Sebagian hidup bebas di tanah; yang lain hidup di bintil akar legum seperti kacang dan semanggi, dalam mutualisme. Di tanah, amonia dengan cepat menjadi amonium (NH<sub>4</sub><sup>+</sup>), yang tersedia bagi makhluk hidup.</li>
        <li><b>Asimilasi.</b> Tumbuhan menyerap amonium atau nitrat melalui akarnya dan membangun nitrogen itu menjadi protein dan DNA. Hewan mengasimilasinya dengan memakan tumbuhan atau hewan lain.</li>
        <li><b>Amonifikasi.</b> Ketika organisme mati atau mengeluarkan limbah, pengurai menguraikan senyawa nitrogen dan melepaskan amonium ke tanah.</li>
        <li><b>Nitrifikasi.</b> Bakteri tanah lain mengubah amonium menjadi nitrit (NO<sub>2</sub><sup>−</sup>) lalu nitrat (NO<sub>3</sub><sup>−</sup>), yang juga mudah diserap tumbuhan.</li>
        <li><b>Denitrifikasi.</b> Di tanah yang tergenang dan miskin oksigen, bakteri mengubah nitrat kembali menjadi N<sub>2</sub> (dan sedikit N<sub>2</sub>O), yang kembali ke atmosfer.</li>
      </ol>
      <p><b>Mengapa nitrogen membatasi pertumbuhan.</b> Berapa banyak nitrogen yang dapat dipakai dalam suatu tanah dibatasi oleh seberapa cepat ia difiksasi. Di banyak ekosistem itu menjadikan nitrogen faktor yang membatasi produksi primer: tambahkan, dan tumbuhan tumbuh lebih banyak.</p>
      <p><b>Perubahan oleh manusia.</b> Industri kini memfiksasi N<sub>2</sub> dalam skala besar untuk membuat pupuk (proses Haber–Bosch), dan pembakaran bahan bakar melepaskan nitrogen oksida. Pupuk yang hanyut dari ladang membawa nitrat ke sungai dan danau, menyuburkan ledakan alga (eutrofikasi); pada tanah yang banyak dipupuk, denitrifikasi melepaskan lebih banyak N<sub>2</sub>O, gas rumah kaca.</p>`,
    cam: { target: [ST.nitro, 0.9, 0], az: 6, el: 6, dist: 33 }, lit: 'atomN', look: {}, scene: 'nitro',
    fig: "Satu atom nitrogen melalui siklus",
  },
  {
    kicker: '1.6', title: "Siklus fosfor", sub: "siklus lambat melalui batuan, tanpa fase gas",
    body: `
      <p class="lede">Siklus fosfor adalah perpindahan atom dan molekul yang mengandung fosfor antara sumber dan penyerap. Tidak seperti karbon dan nitrogen, ia tidak memiliki bagian atmosfer yang berarti: fosfor hanya berpindah melalui batuan, tanah, air, dan makhluk hidup.</p>
      <p>Makhluk hidup memerlukan fosfor untuk DNA dan RNA, untuk ATP, dan untuk fosfolipid setiap membran sel, dan vertebrata untuk tulang dan gigi.</p>
      <p><b>Gambar</b> mengikuti satu atom fosfor (merah):</p>
      <table class="data">
        <tr><th>di mana ia berada</th><th>lama tinggal yang khas</th><th>bagaimana ia pergi</th></tr>
        ${M.PSTOPS.map(s => `<tr><td>${s.name}</td><td>${s.time}</td><td>${s.step}</td></tr>`).join('')}
      </table>
      <p>Reservoir utamanya adalah <b>batuan</b> dan <b>sedimen laut</b> yang mengandung mineral pembawa fosfor. Hujan dan akar melapukkan batuan, melepaskan fosfat (PO<sub>4</sub><sup>3−</sup>) yang diserap produsen. Konsumen memperolehnya dengan makan; limbah dan penguraian mengembalikannya ke tanah. Limpasan membawa fosfat ke danau dan laut, tempat ia mengendap menjadi sedimen. Selama jutaan tahun sedimen menjadi batuan, dan pengangkatan tektonik mengangkatnya lagi.</p>
      <p><b>Mengapa fosfor membatasi pertumbuhan.</b> Batuan melapuk lambat, sehingga fosfor relatif langka dalam ekosistem. Fosfor sering menjadi nutrien pembatas bagi produsen, terutama di air tawar dan di beberapa ekosistem darat.</p>
      <p><b>Perubahan oleh manusia.</b> Batuan fosfat ditambang untuk membuat pupuk, dan fosfat lama ditambahkan ke deterjen. Limpasan dari ladang dan limbah membawa fosfor ke danau, tempat ia menjadi nutrien pembatas: alga berkembang pesat, lalu mati, dan penguraiannya menghabiskan oksigen terlarut (eutrofikasi).</p>`,
    cam: { target: [ST.phos, 0.4, 0], az: 6, el: 6, dist: 35 }, lit: 'atomP', look: {}, scene: 'phos',
    fig: "Satu atom fosfor melalui siklus",
  },
  {
    kicker: '1.7', title: "Siklus hidrologi (air)", sub: "digerakkan oleh matahari",
    body: `
      <p class="lede">Siklus hidrologi adalah perpindahan air, sebagai padat, cair, dan gas, antara sumber dan penyerap. Energi matahari menggerakkannya.</p>
      <p>Matahari memanaskan laut dan air <b>menguap</b>. Tumbuhan menarik air dari tanah dan melepaskannya dari daunnya (<b>transpirasi</b>; bersama penguapan dari daratan, <b>evapotranspirasi</b>). Uap naik, mendingin, dan <b>berkondensasi</b> menjadi awan, lalu jatuh sebagai <b>presipitasi</b>. Di darat air itu meresap ke tanah (<b>infiltrasi</b>), mengisi ulang air tanah di akuifer, atau mengalir di permukaan sebagai <b>limpasan</b> ke sungai, danau, dan laut.</p>
      <p><b>Di mana air berada</b> (Shiklomanov, 1993):</p>
      <table class="data">
        <tr><th>reservoir</th><th>% air Bumi</th></tr>
        ${M.WSTORE.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Samudra adalah reservoir utama. Hanya ${M.FRESH}% dari semua air adalah air tawar, dan ${M.ICE_OF_FRESH}% darinya membeku dalam lapisan es dan gletser, dengan sebagian besar sisanya di bawah tanah. Lapisan es dan air tanah adalah reservoir terbesar berikutnya, jauh lebih kecil daripada laut.</p>
      <p><b>Aliran tahunan</b> (Trenberth dkk., 2007), dalam ribuan km³:</p>
      <table class="data">
        <tr><th></th><th>laut</th><th>darat</th></tr>
        <tr><td>evaporasi, evapotranspirasi</td><td>${WF.oceanEvap}</td><td>${WF.et}</td></tr>
        <tr><td>presipitasi</td><td>${WF.oceanPrecip}</td><td>${WF.landPrecip}</td></tr>
      </table>
      <p>Laut kehilangan ${WF.oceanEvap} − ${WF.oceanPrecip} = ${M.W_TRANSPORT} lebih banyak daripada yang turun kembali sebagai hujan di atasnya; uap itu tertiup ke daratan. Daratan mendapat ${WF.landPrecip} − ${WF.et} = ${M.W_RUNOFF} lebih banyak daripada yang dikirimnya kembali ke atas, dan mengembalikannya ke laut sebagai limpasan dan air tanah. Siklus ini seimbang.</p>
      <p><b>Gambar.</b> Setiap tetes adalah ${M.W_TOKEN} ribu km³. Sebagian besar air yang diangkat matahari dari laut jatuh langsung kembali ke laut; sebagian kecil terbawa ke daratan untuk menjadi hujan di sana.</p>`,
    cam: { target: [ST.water + 1.0, 1.2, 0], az: 8, el: 6, dist: 37 }, lit: 'sunW', look: {}, scene: 'water',
    fig: "Siklus air",
  },
  {
    kicker: '1.8', title: "Produktivitas primer", sub: "kotor, bersih, dan apa yang membatasinya",
    body: `
      <p class="lede"><b>Produktivitas primer</b> adalah laju produsen mengubah energi matahari menjadi senyawa organik melalui fotosintesis. Ia diukur sebagai energi (atau massa) per satuan luas per satuan waktu, misalnya kkal/m²/tahun.</p>
      <p><b>Produktivitas primer kotor</b> (GPP) adalah total laju fotosintesis di suatu area. Produsen membakar sebagian dari yang dibuatnya dalam respirasi seluler mereka sendiri (R). Yang tersisa, tersimpan sebagai materi tumbuhan baru dan tersedia bagi konsumen, adalah <b>produktivitas primer bersih</b>:</p>
      <div class="eq">${tex(String.raw`\text{NPP} = \text{GPP} - R`)}</div>
      <p><b>Contoh</b> (hipotetis). Hutan memfiksasi ${k(M.FOREST.gpp)} g materi tumbuhan per m² dalam setahun dan merespirasi ${k(M.FOREST.r)} g darinya. NPP = ${k(M.FOREST.gpp)} − ${k(M.FOREST.r)} = ${k(M.FOREST_NPP)} g/m²/tahun, ${pct(M.FOREST_NPP / M.FOREST.gpp)} dari GPP. Itulah batang bertumpuk di bawah grafik.</p>
      <p><b>Gambar</b> mengurutkan rata-rata NPP menurut ekosistem (Whittaker, 1975):</p>
      <table class="data">
        <tr><th>ekosistem</th><th>NPP (g/m²/tahun)</th></tr>
        ${M.NPP.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)}</td></tr>`).join('')}
      </table>
      <p>Produktivitas tertinggi di tempat cahaya, air, kehangatan, dan nutrien semuanya melimpah: terumbu, hutan hujan tropis, rawa, dan estuari, tempat sungai mengantarkan nutrien. Gurun dibatasi air, tundra oleh dingin, dan samudra terbuka oleh nutrien yang langka. Meski begitu, samudra terbuka meliputi begitu banyak bagian planet sehingga produksi totalnya sangat besar.</p>
      <p><b>Cahaya di air.</b> Air menyerap warna sinar matahari secara tidak merata. Cahaya merah terserap dalam beberapa meter teratas, sedangkan cahaya biru menembus paling dalam, melampaui 100 m di air laut yang jernih, sehingga sebagian besar produsen perairan hidup dekat permukaan.</p>
      <p><b>Efisiensi.</b> Produsen hanya menangkap sekitar ${M.SUN_CAPTURED}% sinar matahari yang sampai kepadanya; sisanya dipantulkan, menembus, atau menghangatkan daun.</p>`,
    cam: { target: [ST.npp + 0.4, 0.2, 0], az: 0, el: 2, dist: 30 }, lit: 'nppNow', look: {}, scene: 'npp',
    fig: "Produktivitas primer bersih menurut ekosistem",
  },
  {
    kicker: '1.9', title: "Tingkat trofik", sub: "hukum termodinamika dalam rantai makanan",
    body: `
      <p class="lede">Semua ekosistem bergantung pada pasokan energi yang terus-menerus, hampir selalu dari matahari. Energi masuk sebagai cahaya, berpindah dari organisme ke organisme sebagai makanan, dan keluar sebagai kalor.</p>
      <p>Setiap langkah makan adalah satu <b>tingkat trofik</b>:</p>
      <table class="data">
        <tr><th>tingkat</th><th>apa yang dimakan</th><th>contoh</th></tr>
        <tr><td>produsen (autotrof)</td><td>membuat makanan lewat fotosintesis</td><td>rumput, pohon, alga</td></tr>
        <tr><td>konsumen primer</td><td>produsen</td><td>herbivora: belalang, rusa</td></tr>
        <tr><td>konsumen sekunder</td><td>konsumen primer</td><td>karnivora dan omnivora: katak, tikus</td></tr>
        <tr><td>konsumen tersier</td><td>konsumen sekunder</td><td>karnivora: ular, elang</td></tr>
      </table>
      <p><b>Pengurai</b> (bakteri dan jamur) dan <b>detritivor</b> (cacing tanah, luwing, kumbang kotoran) memakan materi mati dan limbah dari setiap tingkat.</p>
      <p><b>Hukum pertama termodinamika:</b> energi tidak diciptakan maupun dimusnahkan, hanya berubah bentuk. Anggaran energi hewan harus seimbang. <b>Hukum kedua:</b> setiap transformasi energi mengubah sebagian energi menjadi kalor, yang tidak dapat dipakai organisme mana pun untuk kerja. Jadi energi mengalir satu arah melalui ekosistem; ia tidak berdaur.</p>
      <p><b>Gambar</b> mengikuti satu hari seekor belalang (hipotetis):</p>
      <table class="data">
        <tr><th>energi</th><th>J</th></tr>
        <tr><td>dimakan</td><td>${H.eaten}</td></tr>
        <tr><td>dikeluarkan sebagai limbah (ke pengurai)</td><td>${H.waste}</td></tr>
        <tr><td>dipakai dalam respirasi, hilang sebagai kalor</td><td>${H.resp}</td></tr>
        <tr><td>tersimpan sebagai pertumbuhan</td><td>${M.HOPPER_GROWTH}</td></tr>
      </table>
      <p>Hukum pertama terbukti: ${H.waste} + ${H.resp} + ${M.HOPPER_GROWTH} = ${H.eaten} J. Hanya ${M.HOPPER_GROWTH} J pertumbuhan, ${pct(M.HOPPER_GROWTH / H.eaten)} dari yang dimakan, yang tersedia bagi burung yang memakan belalang. Kalor hilang selamanya, dan limbah memberi makan pengurai.</p>`,
    cam: { target: [ST.budget - 0.5, 0.6, 0], az: 10, el: 10, dist: 26 }, lit: 'heatB', look: {}, scene: 'budget',
    fig: "Anggaran energi seekor belalang",
  },
  {
    kicker: '1.10', title: "Aliran energi dan aturan 10%", sub: "mengapa pemangsa puncak sedikit",
    body: `
      <p class="lede"><b>Aturan 10%</b> memperkirakan bahwa hanya sekitar 10% energi pada satu tingkat trofik yang diteruskan ke tingkat berikutnya. Sisanya, 90%, dipakai dalam respirasi dan hilang sebagai kalor, atau tidak pernah dimakan, atau dibuang sebagai limbah.</p>
      <p><b>Gambar.</b> Suatu area menerima ${k(M.SUN)} kkal sinar matahari per m² per tahun (hipotetis). Produsen menangkap sekitar ${M.SUN_CAPTURED}%, dan setiap tingkat di atasnya menyimpan ${pct(M.RULE)} dari tingkat di bawahnya. Setiap langkah membawa beberapa organismenya: banyak tanaman rumput, lebih sedikit belalang, lebih sedikit tikus cecurut, satu burung hantu. Dari setiap sepuluh paket energi yang sampai ke suatu tingkat, sembilan keluar, sebagian besar sebagai kalor (merah), dan satu naik ke tingkat di atasnya (biru):</p>
      <table class="data">
        <tr><th>tingkat</th><th>energi (kkal/m²/tahun)</th></tr>
        ${M.PLEVELS.map((L, i) => `<tr><td>${L.name} (${L.eg})</td><td>${k(M.pEnergy(i))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`E_{\text{tertiary}} = ${k(M.pEnergy(0)).replace(',', '{,}')} \times 0.1^3 = ${k(M.pEnergy(3))}\ \text{kcal/m}^2\text{/yr}`)}</div>
      <p>Tingkat teratas mendapat ${+(M.pEnergy(3) / M.pEnergy(0) * 100).toPrecision(2)}% dari yang disimpan produsen, dan ${+(M.pEnergy(3) / M.SUN * 100).toPrecision(2)}% dari sinar matahari. Itulah sebabnya rantai makanan jarang memiliki lebih dari empat atau lima tingkat, mengapa predator puncak jumlahnya sedikit dan wilayah jelajahnya luas, dan mengapa mereka yang pertama menderita ketika tingkat di bawahnya menurun.</p>
      <p><b>Piramida.</b> Piramida energi selalu menyempit ke atas. Piramida jumlah atau biomassa biasanya juga begitu, tetapi tidak selalu: di laut lepas, biomassa fitoplankton yang ada pada suatu saat bisa lebih kecil daripada zooplankton yang memakannya, karena fitoplankton berkembang biak sangat cepat.</p>
      <p><b>Makan lebih rendah dalam rantai makanan.</b> Biji-bijian yang diberikan kepada sapi kehilangan sekitar 90% energinya sebelum sampai ke manusia sebagai daging sapi. Lahan pertanian yang sama dapat memberi makan sekitar sepuluh kali lebih banyak orang jika mereka memakan biji-bijian secara langsung.</p>
      <p>Angka 10% adalah patokan kasar: transfer sebenarnya berkisar dari beberapa persen hingga sekitar 20%.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.3, 0], az: 18, el: 18, dist: 33 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Piramida energi",
  },
  {
    kicker: '1.11', title: "Rantai makanan dan jaring-jaring makanan", sub: "jalur energi dan materi yang saling terkait",
    body: `
      <p class="lede"><b>Rantai makanan</b> menunjukkan aliran energi dan materi dari produsen (autotrof) ke konsumen primer (herbivora), lalu ke konsumen sekunder dan tersier (omnivora dan karnivora).</p>
      <p><b>Jaring-jaring makanan</b> adalah model rantai makanan yang saling terkait: ia menunjukkan aliran energi dan materi melalui dua rantai atau lebih. Setiap panah menunjuk dari yang dimakan ke yang memakan, searah aliran energi.</p>
      <p><b>Gambar</b> adalah jaring-jaring makanan hutan. Jalur merah adalah satu rantai makanan; gambar menelusuri ${M.CHAINS.length} di antaranya bergiliran, tetapi jaring-jaring kecil ini memuat ${M.allChains().length} seluruhnya, dari rumput atau ek sampai konsumen yang tidak dimakan apa pun di sini. Banyak organisme berada pada lebih dari satu tingkat: tikus adalah konsumen primer saat memakan biji dan buah ek, dan konsumen sekunder saat memakan belalang.</p>
      <p><b>Pengurai dan detritivor</b> berperan penting. Jamur dan bakteri (pengurai) serta cacing tanah, luwing, dan detritivor lain menguraikan organisme mati dan limbah dari setiap tingkat dan mengembalikan nutrien seperti nitrogen dan fosfor ke tanah (biru), tempat produsen menyerapnya lagi. Energi mengalir melalui jaring-jaring sekali; materi berputar.</p>
      <p><b>Jaring-jaring lebih kokoh daripada rantai.</b> Konsumen dengan beberapa sumber makanan dapat berganti ketika satu sumber menurun. Tetapi hilangnya satu spesies tetap menjalar: jika ular dalam jaring-jaring ini lenyap, tikus mungkin berkembang biak dan memakan lebih banyak rumput dan belalang, sedangkan elang akan lebih bergantung pada tikus. Dampak yang menurun melalui tingkat-tingkat dengan cara ini adalah <b>kaskade trofik</b>.</p>`,
    cam: { target: [ST.web + 0.4, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'chain', look: {}, scene: 'web',
    fig: "Jaring-jaring makanan hutan",
  },
];

const Bi = s => M.BIOMES[M.biomeTour(s.c).at];
const nowN = s => M.NSTOPS[M.nAt(s.c).i], nowP = s => M.PSTOPS[M.pAt(s.c).i];
const chain = s => M.CHAINS[M.chainAt(s.c)];
const nm = key => M.FOOD.find(n => n.key === key).name.toLowerCase();
export const PLATES = {
  // 1.1
  spruce: { text: "Seekor cemara putih: serangga hidup di seluruh bagiannya, dari ujung cabang atas sampai ranting dalam yang teduh di bagian bawah. Satu pohon menawarkan beberapa tempat mencari makan yang berbeda.", facts: () => [["tinggi (model)", `${M.SPRUCE.h} m`]] },
  ...Object.fromEntries(M.WARBLERS.map(sp => [sp.key, { text: `${sp.name}. It searches for insects mostly ${{ capemay: "di puncak pohon, pada ujung terluar", baybreast: "di tengah pohon, dekat batang", yellowrump: "di bagian rendah pohon dan di tanah" }[sp.key]}. Feeding in its own zone, it competes less with the other warblers.`, facts: () => [["zona mencari makan", `${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}% dari tinggi`]] }])),
  // 1.2
  ...Object.fromEntries(M.BIOMES.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [["suhu rata-rata", `${F(b.temp, 0)} °C`], ['precipitation', `${b.precip} cm/yr`]] }])),
  place: { text: "Satu tempat pada diagram iklim. Suhu rata-rata tahunan dan presipitasinya meramalkan bioma apa yang tumbuh di sana.", facts: s => { const p = M.biomeTour(s.c); return [['temperature', `${F(p.temp, 0)} °C`], ['precipitation', `${Math.round(p.precip)} cm/yr`], ['biome', Bi(s).name]]; } },
  // 1.3
  littoral: { text: "Zona litoral: perairan dangkal dekat tepi, tempat cahaya mencapai dasar. Tumbuhan berakar seperti rumput kaca tumbuh di sini, melindungi serangga, katak, dan ikan muda.", facts: () => [] },
  limnetic: { text: "Zona limnetik: perairan terbuka yang cukup terang untuk fotosintesis. Fitoplankton di sini adalah dasar jaring-jaring makanan danau.", facts: () => [['depth', `0–${M.LAKE.photic} m`]] },
  profundal: { text: "Zona profundal: perairan terbuka yang dalam dan terlalu gelap untuk fotosintesis. Oksigennya berasal dari atas, dan penguraian dapat menghabiskannya.", facts: () => [['depth', `${M.LAKE.photic}–${M.LAKE.depth} m`]] },
  benthic: { text: "Zona bentik: dasar danau. Materi mati berjatuhan ke atasnya, memberi makan cacing, larva serangga, dan pengurai.", facts: () => [] },
  light: { text: `Sinar matahari yang memasuki danau. Setiap meter menyerap pecahan yang sama, sehingga cahaya turun secara eksponensial: separuh hilang setiap ${F(M.HALF_DEPTH)} m, dan 1% tersisa pada ${M.LAKE.photic} m.`, facts: s => { const d = M.probeZ(s.c); return [["kedalaman meter", `${F(d)} m`], ["cahaya tersisa", `${F(M.light(d), d > 6 ? 1 : 0)}%`]]; } },
  // 1.4
  air: { text: "Atmosfer menyimpan karbon sebagai CO₂. Ia salah satu reservoir yang lebih kecil, sehingga karbon yang ditambahkan ke dalamnya setiap tahun menaikkan konsentrasinya secara terukur.", facts: () => [['about', `${M.RESERVOIRS.find(r => r[0] === 'atmosphere')[1]} GtC`]] },
  added: { text: "Karbon yang tidak diambil penyerap: ia tetap di udara dan menaikkan konsentrasi CO₂.", facts: s => { const u = M.cYear(s.c); return [["tahun ini sejauh ini", `${F(M.C_GROWTH * u)} GtC`], ["per tahun", `${F(M.C_GROWTH)} GtC = ${F(M.PPM_PER_YR)} ppm`]]; } },
  fossil: { text: "Batu bara, minyak, dan gas alam: sisa organisme yang terkubur jutaan tahun lalu. Membakarnya (dan membuat semen) adalah sumber karbon baru terbesar ke udara.", facts: () => [['source', `${C.fossil} GtC/yr`]] },
  landuse: { text: "Membuka hutan untuk ladang dan kota melepaskan karbon yang tersimpan dalam pohon dan tanah, melalui pembakaran atau pembusukan.", facts: () => [['source', `${C.landUse} GtC/yr`]] },
  plants: { text: "Tumbuhan darat menyerap lebih banyak CO₂ melalui fotosintesis daripada yang dikembalikan tumbuhan, hewan, dan pengurai melalui respirasi: secara keseluruhan penyerap.", facts: () => [['sink', `${C.land} GtC/yr`]] },
  ocean: { text: "CO₂ larut dalam air laut, dan makin banyak yang larut seiring naiknya CO₂ di udara. Laut adalah reservoir karbon aktif terbesar; CO₂ tambahan juga membuatnya lebih asam.", facts: () => [['sink', `${C.ocean} GtC/yr`]] },
  sediment: { text: "Cangkang kalsium karbonat mengendap ke dasar laut dan selama jutaan tahun menjadi batu gamping, reservoir karbon terbesar dari semuanya dan yang paling lambat bertukar.", facts: () => [] },
  // 1.5
  atmN: { text: `Atmosfer adalah ${M.AIR_N2}% N₂, reservoir nitrogen terbesar. Ikatan rangkap tiganya membuatnya tak dapat dipakai sebagian besar kehidupan sampai difiksasi.`, facts: () => [] },
  soilN: { text: "Tanah: mikroorganisme di sini menjalankan fiksasi, amonifikasi, nitrifikasi, dan denitrifikasi. Senyawa hanya tinggal sebentar di dalamnya.", facts: () => [] },
  legume: { text: "Seekor legum. Bakteri pemfiksasi nitrogen hidup di bintil akarnya: tumbuhan memberi mereka gula, mereka memasok amonium. Suatu mutualisme.", facts: () => [] },
  compounds: { text: "Bentuk-bentuk nitrogen: gas N₂, amonia NH₃, amonium NH₄⁺, gugus amino protein, nitrit NO₂⁻, dan nitrat NO₃⁻. Tumbuhan hanya dapat memakai amonium dan nitrat.", facts: s => [["atom berada di", nowN(s).name]] },
  fixation: { text: "Fiksasi nitrogen: bakteri tanah tertentu mengubah N₂ menjadi amonia, NH₃, yang dengan cepat menjadi amonium, NH₄⁺, di dalam tanah. Lajunya membatasi jumlah nitrogen yang dapat dipakai dalam tanah.", facts: () => [] },
  assimilation: { text: "Asimilasi: tumbuhan menyerap amonium atau nitrat dan menyusun nitrogen itu menjadi protein dan asam nukleat; hewan mengasimilasinya dengan makan.", facts: () => [] },
  ammonification: { text: "Amonifikasi: pengurai menguraikan organisme mati dan limbah, lalu melepaskan nitrogennya sebagai amonium.", facts: () => [] },
  nitrification: { text: "Nitrifikasi: bakteri mengubah amonium menjadi nitrit, NO₂⁻, lalu menjadi nitrat, NO₃⁻.", facts: () => [] },
  denitrification: { text: "Denitrifikasi: di tanah yang tergenang dan miskin oksigen, bakteri mengubah nitrat kembali menjadi N₂ (dan sedikit N₂O), mengembalikan nitrogen ke udara.", facts: () => [] },
  atomN: { text: "Satu atom nitrogen, diikuti sepanjang seluruh siklus hingga kembali ke udara.", facts: s => [['now', nowN(s).name], ["langkah berikutnya", nowN(s).step]] },
  // 1.6
  atmP: { text: "Atmosfer tidak berperan penting dalam siklus fosfor: fosfor tidak membentuk gas yang umum.", facts: () => [] },
  rock: { text: "Batuan fosfat: mineral seperti apatit. Bersama sedimen laut, merupakan reservoir utama. Batuan ini lapuk perlahan, sehingga fosfat dilepaskan perlahan.", facts: () => [] },
  soilP: { text: "Tanah menyimpan fosfat yang dilepaskan oleh pelapukan dan penguraian, sebagian besar terikat kuat pada partikel tanah.", facts: () => [] },
  plantP: { text: "Produsen menyerap fosfat lewat akarnya dan memakainya dalam DNA, ATP, dan fosfolipid.", facts: () => [] },
  animalP: { text: "Konsumen memperoleh fosfor dengan memakan produsen atau konsumen lain, dan mengembalikannya lewat limbah dan, saat mati, lewat pengurai.", facts: () => [] },
  waterP: { text: "Limpasan membawa fosfat ke danau dan laut. Di air tawar, fosfat sering menjadi nutrien pembatas, sehingga sedikit tambahan saja menyebabkan ledakan alga.", facts: () => [] },
  sedP: { text: "Fosfat mengendap ke dasar sebagai sedimen, yang selama jutaan tahun menjadi batuan sedimen.", facts: () => [] },
  phosphate: { text: "Ion fosfat, PO₄³⁻: satu atom fosfor terikat pada empat oksigen, bentuk tempat fosfor larut dan diserap.", facts: () => [] },
  ...Object.fromEntries(['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'].map((key, i) => [key, { text: { weathering: "Pelapukan: hujan, pembekuan, dan akar perlahan menghancurkan batuan fosfat, melepaskan fosfat ke dalam tanah.", uptake: "Penyerapan: produsen menyerap fosfat terlarut lewat akarnya.", feeding: "Makan: konsumen memperoleh fosfor dari makanannya.", decay: "Limbah dan penguraian: pengurai melepaskan fosfat dari limbah dan materi mati kembali ke dalam tanah.", washoff: "Limpasan: hujan membawa fosfat dari tanah ke sungai, danau, dan laut.", sedimentation: "Sedimentasi: fosfat mengendap dari air ke dasar.", burial: "Penimbunan: lapisan sedimen terpadatkan menjadi batuan sedimen dalam waktu geologis.", uplift: "Pengangkatan: gaya tektonik mengangkat batuan sedimen kembali ke permukaan, tempat batuan itu dapat lapuk lagi." }[key], facts: () => [['from', M.PSTOPS[i].name], ["rentang waktu di sana", M.PSTOPS[i].time]] }])),
  atomP: { text: "Satu atom fosfor, diikuti dari batuan melalui tanah, makhluk hidup, dan air hingga kembali menjadi batuan. Atom itu tidak pernah masuk ke udara.", facts: s => [['now', nowP(s).name], ["lama tinggal tipikal", nowP(s).time], ["langkah berikutnya", nowP(s).step]] },
  // 1.7
  oceanW: { text: `Laut menyimpan ${M.WSTORE[0][1]}% air Bumi: reservoir utama, dan sumber utama penguapan.`, facts: () => [['evaporation', `${WF.oceanEvap} ribu km³/tahun`]] },
  landW: { text: "Hujan di daratan meresap ke dalam tanah (infiltrasi) atau mengalir di atasnya (limpasan). Pengerasan permukaan dan tanah yang padat berarti lebih sedikit infiltrasi dan lebih banyak limpasan.", facts: () => [["presipitasi di daratan", `${WF.landPrecip} ribu km³/tahun`]] },
  ice: { text: `Tudung es, gletser, dan salju abadi: ${M.WSTORE[1][1]}% dari seluruh air, tetapi ${M.ICE_OF_FRESH}% dari air tawar.`, facts: () => [] },
  aquifer: { text: "Air tanah mengisi pori-pori batuan dan sedimen dalam akuifer. Infiltrasi mengisinya kembali; air itu merembes perlahan ke sungai dan laut.", facts: () => [["bagian dari seluruh air", `${M.WSTORE[2][1]}%`]] },
  treesW: { text: "Tumbuhan menarik air ke atas dari tanah dan melepaskannya sebagai uap lewat daunnya: transpirasi.", facts: () => [] },
  clouds: { text: "Uap air mendingin saat naik dan mengembun menjadi awan, lalu jatuh sebagai hujan atau salju.", facts: () => [] },
  sunW: { text: "Sinar matahari memanaskan permukaan laut dan menguapkan air: energi yang menggerakkan seluruh siklus.", facts: () => [] },
  evap: { text: "Penguapan dari laut, digerakkan oleh matahari.", facts: () => [["per tahun", `${WF.oceanEvap} ribu km³`]] },
  precip: { text: "Presipitasi: sebagian besar air laut yang menguap jatuh langsung kembali ke laut.", facts: () => [["di laut", `${WF.oceanPrecip} ribu km³/tahun`], ["di darat", `${WF.landPrecip} ribu km³/tahun`]] },
  transport: { text: "Uap yang hilang dari laut melebihi yang kembali turun sebagai hujan ke laut terbawa angin ke daratan.", facts: () => [["per tahun", `${M.W_TRANSPORT} ribu km³`]] },
  et: { text: "Evapotranspirasi: penguapan dari tanah dan danau ditambah transpirasi dari tumbuhan.", facts: () => [["per tahun", `${WF.et} ribu km³`]] },
  runoffW: { text: "Limpasan di permukaan dan aliran air tanah mengembalikan ke laut apa yang diterima daratan melebihi yang dikirimnya kembali ke atas.", facts: () => [["per tahun", `${M.W_RUNOFF} ribu km³`]] },
  // 1.8
  bars: { text: "Rata-rata produktivitas primer bersih tiap ekosistem: materi tumbuhan yang ditambahkan per meter persegi setiap tahun, setelah respirasi produsen sendiri.", facts: () => [] },
  nppNow: { text: "Ekosistem yang disorot sekarang.", facts: s => { const [n, v] = M.NPP[M.nppAt(s.c)]; return [['ecosystem', n], ['NPP', `${k(v)} g/m²/yr`]]; } },
  gppSplit: { text: "Setahun di sebuah hutan hipotetis: dari semua yang difiksasi fotosintesis (GPP), yang tersisa setelah respirasi adalah NPP.", facts: () => [['GPP', `${k(M.FOREST.gpp)} g/m²/yr`], ['NPP', `${k(M.FOREST_NPP)} g/m²/yr`]] },
  respiration: { text: "Respirasi seluler produsen sendiri: energi yang dipakai untuk tetap hidup, tidak pernah tersedia bagi konsumen.", facts: () => [['R', `${k(M.FOREST.r)} g/m²/yr`]] },
  // 1.9
  grassB: { text: "Rumput, seorang produsen: ia menangkap energi dari sinar matahari.", facts: () => [] },
  hopperB: { text: "Belalang, konsumen primer. Anggaran energinya seimbang: yang dimakan sama dengan yang hilang sebagai limbah dan kalor ditambah yang disimpan.", facts: () => [['eaten', `${H.eaten} J`], ['absorbed', `${M.ASSIMILATED} J`]] },
  eaten: { text: "Energi dalam rumput yang dimakan belalang.", facts: () => [["per hari", `${H.eaten} J`]] },
  heatB: { text: "Energi yang dipakai dalam respirasi seluler untuk bergerak, mencerna, dan menjalankan tubuh, berakhir sebagai kalor. Menurut hukum kedua, energi ini tidak dapat dipakai lagi.", facts: () => [["per hari", `${H.resp} J`], ["bagian dari makanan", pct(H.resp / H.eaten)]] },
  waste: { text: "Energi yang dimakan tetapi tidak diserap, dikeluarkan sebagai kotoran. Energi ini memberi makan pengurai dan detritivor, bukan tingkat berikutnya.", facts: () => [["per hari", `${H.waste} J`]] },
  growth: { text: "Energi yang disimpan sebagai jaringan tubuh baru: satu-satunya bagian yang bisa diperoleh pemangsa yang memakan belalang.", facts: () => [["per hari", `${M.HOPPER_GROWTH} J`], ["bagian dari makanan", pct(M.HOPPER_GROWTH / H.eaten)]] },
  // 1.10
  ...Object.fromEntries(M.PLEVELS.map((L, i) => [L.key, { text: `${L.name} (${L.eg}). ${i ? `Mereka menerima sekitar ${pct(M.RULE)} energi dari tingkat di bawahnya.` : `Mereka memfiksasi sekitar ${M.SUN_CAPTURED}% sinar matahari yang sampai kepada mereka.`}`, facts: () => [['energy', `${k(M.pEnergy(i))} kcal/m²/yr`]] }])),
  heatP: { text: "Sekitar 90% energi setiap tingkat tidak sampai ke tingkat berikutnya: energi itu dipakai dalam respirasi dan hilang sebagai kalor, atau tidak pernah dimakan, atau dikeluarkan sebagai limbah untuk pengurai.", facts: () => [["hilang per tahap", pct(1 - M.RULE)]] },
  passedP: { text: "Sekitar 10% energi setiap tingkat menjadi biomassa pada tingkat di atasnya.", facts: () => [["diteruskan per tahap", pct(M.RULE)]] },
  sunP: { text: "Sinar matahari yang sampai ke area itu. Produsen hanya menangkap sebagian kecilnya.", facts: () => [['sunlight', `${k(M.SUN)} kcal/m²/yr`], ['fixed', `${k(M.pEnergy(0))} kcal/m²/yr`]] },
  // 1.11
  ...Object.fromEntries(M.FOOD.map(n => [n.key, { text: {
    grass: "Rumput: produsen, dimakan belalang, tikus, dan rusa.", oak: "Ek: produsen; biji ek dan daunnya menjadi makanan tikus dan rusa.",
    hopper: "Belalang: konsumen primer (herbivor).", mouse: "Tikus: omnivor. Saat memakan biji ia konsumen primer; saat memakan belalang, konsumen sekunder.",
    deer: "Rusa: konsumen primer. Tidak ada yang memakannya dalam jaring ini, sehingga rantai yang melaluinya berakhir di sana.", snake: "Ular: memakan tikus dan belalang; konsumen sekunder atau tersier.",
    fox: "Rubah: omnivor yang memakan tikus dan serangga.", hawk: "Elang: karnivor puncak, di ujung rantai terpanjang.",
    decomp: "Jamur, bakteri (pengurai), cacing tanah, dan luwing (detritivor): mereka menguraikan organisme mati dan limbah dari setiap tingkat.",
    soil: "Nutrien dalam tanah, seperti nitrogen dan fosfor, dikembalikan oleh pengurai dan diserap lagi oleh produsen.",
  }[n.key], facts: () => n.kind === 'consumer' ? [['eats', M.EATS.filter(([, b]) => b === n.key).map(([a]) => nm(a)).join(', ')]] : [] }])),
  links: { text: "Setiap panah menunjuk dari yang dimakan ke yang memakan: arah aliran energi dan materi.", facts: () => [["hubungan makan", `${M.EATS.length}`]] },
  chain: { text: "Satu rantai makanan: satu jalur tunggal melalui jaring dari produsen ke konsumen puncak.", facts: s => [['chain', chain(s).map(nm).join(' → ')], ["tingkat trofik", `${chain(s).length}`]] },
  nutrients: { text: "Pengurai dan detritivor mengembalikan nutrien dari materi mati dan limbah ke tanah, dan produsen menyerapnya lagi: materi bersiklus.", facts: () => [] },
};
