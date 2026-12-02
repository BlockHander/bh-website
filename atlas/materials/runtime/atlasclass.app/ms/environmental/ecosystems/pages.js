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
    kicker: "Bab 1", title: "Dunia hidupan: ekosistem", sub: "bagaimana tenaga mengalir dan jirim berkitar",
    body: `
      <p class="lede">Ekosistem ialah setiap benda hidup dalam sesuatu kawasan bersama dunia tak hidup yang menjadi tempat bergantungnya. Bab ini mengikuti dua perkara melaluinya: tenaga, yang mengalir satu hala, dan jirim, yang berkitar.</p>
      <p>Rajah ialah piramid tenaga. Pengeluar menangkap kira-kira ${M.SUN_CAPTURED}% cahaya matahari yang sampai kepadanya, ${k(M.pEnergy(0))} kcal per meter persegi setiap tahun di sini. Setiap aras di atas hanya menyimpan kira-kira ${pct(M.RULE)} aras di bawahnya; selebihnya keluar sebagai haba (merah). Itulah sebab puncaknya begitu kecil.</p>
      <p>Bab ini bermula dengan bagaimana spesies berinteraksi dan di mana mereka tinggal: biom di darat dan dalam air, ditentukan oleh iklim, cahaya dan nutrien. Kemudian ia mengikuti atom karbon, nitrogen, fosforus dan air melalui kitarannya antara benda hidup, udara, air dan batuan. Akhir sekali, ia mengikuti tenaga: berapa banyak yang ditangkap pengeluar, bagaimana ia disalurkan ke atas aras trofik, dan bagaimana rantai makanan saling berkait menjadi web.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.8, 0], az: 24, el: 20, dist: 32 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Tenaga melalui ekosistem",
  },
  {
    kicker: '1.1', title: "Pengenalan kepada ekosistem", sub: "bagaimana spesies berinteraksi, dan bagaimana persaingan dikurangkan",
    body: `
      <p class="lede"><b>Ekosistem</b> ialah semua organisma dalam sesuatu kawasan bersama bahagian tak hidup (abiotik) yang menjadi tempat bergantungnya: air, tanah, udara, cahaya matahari dan suhu. Bahagian hidup (biotik) dikaitkan antara satu sama lain oleh siapa memakan siapa dan siapa bersaing dengan siapa.</p>
      <p>Dalam <b>pemangsaan</b> pemangsa memakan organisma lain, mangsanya. <b>Simbiosis</b> ialah interaksi rapat dan jangka panjang antara dua spesies; tiga jenisnya ialah mutualisme, komensalisme dan parasitisme.</p>
      <table class="data">
        <tr><th>interaksi</th><th>spesies 1</th><th>spesies 2</th><th>contoh</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ beruntung, − dirugikan, 0 tidak terjejas.) Parasit biasanya memakan perumahnya tanpa membunuhnya dengan cepat; pemangsa membunuh mangsanya.</p>
      <p><b>Persaingan</b> berlaku apabila sesuatu sumber terhad: makanan, air, cahaya, tapak bersarang. Ia boleh berlaku antara ahli satu spesies atau antara spesies berbeza, dan merugikan kedua-dua pihak, kerana setiap satu mendapat kurang daripada jika bersendirian.</p>
      <p><b>Pembahagian sumber</b> mengurangkan persaingan: spesies membahagikan sumber dengan menggunakannya dengan cara, tempat atau masa yang berbeza.</p>
      <ul>
        <li><b>Temporal:</b> pada masa berbeza, seperti helang memburu pada siang hari dan burung hantu pada waktu malam.</li>
        <li><b>Ruang:</b> di tempat berbeza, seperti burung warbler dalam rajah.</li>
        <li><b>Morfologi:</b> dengan ciri badan berbeza, seperti burung finch yang paruhnya sesuai dengan biji pelbagai saiz.</li>
      </ul>
      <p><b>Rajah.</b> Beberapa spesies burung warbler memakan serangga di hutan sepruce yang sama. Pada 1950-an Robert MacArthur memerhati di mana setiap satu mencari makan. Burung warbler Cape May (merah) mencari makan kebanyakannya berhampiran puncak dan hujung luar. Burung warbler dada perang (bay-breasted, biru) mencari makan di tengah, dekat batang. Burung warbler punggung kuning (yellow-rumped, hitam) mencari makan rendah di pokok. Mereka berkongsi pokok, tetapi setiap satu mempunyai bahagiannya sendiri.</p>`,
    cam: { target: [ST.part + 1.4, -0.1, 0], az: 18, el: 10, dist: 27 }, lit: 'capemay', look: {}, scene: 'part',
    fig: "Burung warbler membahagikan satu sepruce",
  },
  {
    kicker: '1.2', title: "Biom daratan", sub: "suhu dan kerpasan menentukan apa yang tumbuh",
    body: `
      <p class="lede"><b>Biom</b> ialah kawasan besar yang tumbuhan dan haiwannya menyesuaikan diri dengan iklimnya. Di darat, dua nombor yang paling penting ialah purata suhu dan kerpasan tahunan.</p>
      <p><b>Rajah</b> ialah gambar rajah iklim. Setiap cakera ialah tempat tipikal dalam satu biom, diletakkan mengikut purata suhu tahunannya (mendatar) dan kerpasannya (menegak). Titik merah melawat setiap satu bergilir-gilir. Julat sebenar luas dan bertindih: biom ialah corak, bukan pagar.</p>
      <table class="data">
        <tr><th>biom</th><th>°C</th><th>cm/thn</th><th>apa yang menandakannya</th></tr>
        ${M.BIOMES.map(b => `<tr><td>${b.name}</td><td>${F(b.temp, 0)}</td><td>${b.precip}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>Baca gambar rajah dalam dua arah. Naik ke atas pada suhu tetap, lebih banyak hujan bermakna tumbuhan lebih banyak dan lebih tinggi: pada kira-kira 10 °C, padang rumput digantikan hutan bermusim dan kemudian hutan hujan. Bergerak mendatar, kehangatan menentukan panjang musim tumbesaran: tundra dan gurun kedua-duanya mendapat sedikit hujan, tetapi satu beku dan satu lagi panas.</p>
      <p><b>Nutrien tanah</b> mengikuti penguraian. Dalam hutan hujan tropika, kehangatan dan hujan menguraikan bahan mati dengan pantas dan tumbuhan mengambil semula nutrien serta-merta, maka tanahnya sendiri nipis dan miskin. Dalam tundra dan taiga, kesejukan memperlahankan penguraian dan nutrien kekal terkunci dalam bahan mati.</p>
      <p>Tempat pokok untuk kayu, air tawar dan sumber tanah lain ditemui bergantung pada iklim, geografi, garis lintang, altitud, nutrien dan tanah. Biom tidak tetap: sempadannya telah beralih pada masa lalu dan beralih lagi apabila iklim menghangat. Mendaki gunung seperti mengembara ke arah kutub: biom berubah dengan altitud seperti dengan garis lintang.</p>`,
    cam: { target: [ST.biome + 0.2, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'place', look: {}, scene: 'biome',
    fig: "Biom pada gambar rajah iklim",
  },
  {
    kicker: '1.3', title: "Biom akuatik", sub: "kemasinan, kedalaman, cahaya dan nutrien",
    body: `
      <p class="lede">Dalam air, faktor penentu ialah <b>kemasinan</b>, <b>kedalaman</b>, <b>kekeruhan</b> (betapa keruhnya air), <b>nutrien</b> dan <b>suhu</b>. Bersama-sama ia menentukan di mana ikan dan sumber akuatik lain ditemui.</p>
      <p>Biom <b>air tawar</b> ialah sungai, kolam dan tasik; ia sumber penting air minuman. Biom <b>marin</b> ialah lautan, terumbu karang, paya garam dan muara.</p>
      <p><b>Tasik</b> mempunyai empat zon, ditunjukkan dalam rajah.</p>
      <ul>
        <li><b>Litoral:</b> tepi cetek, tempat cahaya sampai ke dasar dan tumbuhan berakar tumbuh.</li>
        <li><b>Limnetik:</b> air terbuka berhampiran permukaan, disinari cukup baik untuk fitoplankton berfotosintesis.</li>
        <li><b>Profundal:</b> air terbuka yang dalam di bawah cahaya, tempat sedikit atau tiada fotosintesis berlaku.</li>
        <li><b>Bentik:</b> sedimen dasar, rumah bagi cacing, larva serangga dan pengurai.</li>
      </ul>
      <p><b>Cahaya malap dengan kedalaman.</b> Setiap meter air menyerap pecahan cahaya yang sama yang sampai kepadanya. Dalam tasik ini (hipotesis, air jernih) cahaya menjadi separuh setiap ${F(M.HALF_DEPTH)} m:</p>
      <div class="eq">${tex(String.raw`I = I_0\,e^{-kz}, \quad k = ${M.KLIGHT.toFixed(2)}\ \text{m}^{-1}`)}</div>
      <p>Pada ${M.LAKE.photic} m hanya ${F(M.light(M.LAKE.photic), 0)}% cahaya permukaan tinggal. Kedalaman itu lazimnya diambil sebagai dasar <b>zon fotik</b>, lapisan tempat fotosintesis dapat melebihi respirasi. Air keruh mempunyai <i>k</i> yang lebih besar dan zon fotik yang lebih cetek.</p>
      <p><b>Tanah lembap</b> mempunyai tanah yang tepu dengan air untuk sebahagian besar tahun. Ia menapis bahan cemar, menyerap air banjir dan mengisi semula air bawah tanah. <b>Muara</b>, tempat sungai bertemu laut, mencampurkan air tawar dan air masin; paya garam dan hutan bakau tumbuh di situ, dan sungai membawa nutrien yang menjadikannya sangat produktif. <b>Terumbu karang</b> tumbuh dalam air hangat, cetek dan jernih, dibina oleh karang yang hidup bermutualisme dengan alga dalam tisunya. <b>Lautan terbuka</b> miskin nutrien per meter persegi, tetapi ia begitu besar sehingga alganya menjalankan kira-kira separuh fotosintesis Bumi, membekalkan banyak oksigen di udara dan menyerap karbon dioksida.</p>`,
    cam: { target: [ST.lake + 0.4, -0.6, 0], az: 10, el: 6, dist: 37 }, lit: 'light', look: {}, scene: 'lake',
    fig: "Zon sebuah tasik",
  },
  {
    kicker: '1.4', title: "Kitaran karbon", sub: "sumber, sinki, dan karbon yang kekal di udara",
    body: `
      <p class="lede">Kitaran karbon ialah pergerakan atom karbon antara <b>sumber</b>, yang membebaskan karbon, dan <b>sinki</b>, yang mengambil lebih banyak daripada yang dibebaskan.</p>
      <p><b>Pertukaran pantas.</b> Fotosintesis mengambil CO<sub>2</sub> daripada udara dan membinanya menjadi gula: sinki. Respirasi sel oleh tumbuhan, haiwan dan pengurai mengembalikannya: sumber. CO<sub>2</sub> juga larut ke dalam air permukaan lautan dan keluar semula. Pertukaran ini menggerakkan karbon dalam tempoh tahun hingga abad.</p>
      <p><b>Simpanan perlahan.</b> Sesetengah takungan menyimpan karbon selama berjuta tahun. Organisma marin membina cangkerang kalsium karbonat yang mendap dan menjadi batu kapur. Tumbuhan dan plankton mati yang tertimbus sebelum sempat terurai menjadi arang batu, minyak dan gas asli. Membakar <b>bahan api fosil</b> itu membebaskan, dalam beberapa dekad, karbon yang terkunci selama berjuta tahun.</p>
      <table class="data">
        <tr><th>takungan</th><th>karbon (GtC)</th></tr>
        ${M.RESERVOIRS.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>Belanjawan atmosfera</b>, purata 2010–2019 (Global Carbon Budget 2020), dalam gigatan karbon setahun:</p>
      <table class="data">
        <tr><th>sumber</th><th>GtC/thn</th><th>sinki</th><th>GtC/thn</th></tr>
        <tr><td>bahan api fosil dan simen</td><td>${C.fossil}</td><td>tumbuhan darat dan tanah</td><td>${C.land}</td></tr>
        <tr><td>perubahan guna tanah</td><td>${C.landUse}</td><td>lautan</td><td>${C.ocean}</td></tr>
        <tr><th>jumlah</th><th>${F(M.C_SOURCES)}</th><th>jumlah</th><th>${F(M.C_SINKS)}</th></tr>
      </table>
      <p>Apa yang tidak diambil sinki kekal di udara: ${F(M.C_SOURCES)} − ${F(M.C_SINKS)} = ${F(M.C_GROWTH)} GtC setahun, kira-kira ${pct(M.C_GROWTH / M.C_SOURCES)} daripada yang dilepaskan. Satu bahagian per juta CO<sub>2</sub> dalam atmosfera ialah ${M.GTC_PER_PPM} GtC, maka:</p>
      <div class="eq">${tex(String.raw`\frac{${F(M.C_GROWTH)}\ \text{GtC/yr}}{${M.GTC_PER_PPM}\ \text{GtC/ppm}} = ${F(M.PPM_PER_YR)}\ \text{ppm per year}`)}</div>
      <p><b>Rajah.</b> Setiap bola ialah ${M.C_TOKEN} GtC. Dalam setahun ${Math.round(M.C_SOURCES / M.C_TOKEN)} mencurah ke udara (merah) dan ${Math.round(M.C_SINKS / M.C_TOKEN)} meninggalkannya, untuk tumbuhan (hitam) dan lautan (biru). Lapisan merah ialah apa yang tinggal: kenaikan CO<sub>2</sub> atmosfera tahun itu.</p>`,
    cam: { target: [ST.carbon - 0.4, 0.8, 0], az: 8, el: 8, dist: 37 }, lit: 'added', look: {}, scene: 'carbon',
    fig: "Belanjawan karbon atmosfera",
  },
  {
    kicker: '1.5', title: "Kitaran nitrogen", sub: "pengikatan, asimilasi, pengamonian, nitrifikasi, denitrifikasi",
    body: `
      <p class="lede">Kitaran nitrogen ialah pergerakan atom dan molekul yang mengandungi nitrogen antara sumber dan sinki. Mikroorganisma dalam tanah menjalankan kebanyakan langkahnya.</p>
      <p>Nitrogen terdapat dalam setiap protein dan asid nukleik. <b>Atmosfera</b>, ${M.AIR_N2}% N<sub>2</sub>, ialah takungan terbesar sejauh ini, tetapi ikatan tiga N<sub>2</sub> begitu kuat sehingga tumbuhan dan haiwan tidak dapat menggunakannya. Takungan lain, dalam tanah, air dan benda hidup, menyimpan sebatian nitrogen untuk masa yang agak singkat.</p>
      <p><b>Rajah</b> mengikuti satu atom nitrogen (merah) melalui kelima-lima langkah.</p>
      <ol>
        <li><b>Pengikatan nitrogen.</b> Bakteria tanah tertentu menukar N<sub>2</sub> atmosfera menjadi ammonia (NH<sub>3</sub>). Sebahagiannya hidup bebas dalam tanah; yang lain hidup dalam bintil akar kekacang seperti kacang dan semanggi, dalam mutualisme. Dalam tanah, ammonia cepat menjadi ammonium (NH<sub>4</sub><sup>+</sup>), yang tersedia untuk benda hidup.</li>
        <li><b>Asimilasi.</b> Tumbuhan mengambil ammonium atau nitrat melalui akarnya dan membina nitrogen itu menjadi protein dan DNA. Haiwan mengasimilasikannya dengan memakan tumbuhan atau haiwan lain.</li>
        <li><b>Pengamonian.</b> Apabila organisma mati atau mengumuh bahan buangan, pengurai menguraikan sebatian nitrogen dan membebaskan ammonium ke dalam tanah.</li>
        <li><b>Nitrifikasi.</b> Bakteria tanah lain menukar ammonium menjadi nitrit (NO<sub>2</sub><sup>−</sup>) dan kemudian nitrat (NO<sub>3</sub><sup>−</sup>), yang juga mudah diambil tumbuhan.</li>
        <li><b>Denitrifikasi.</b> Dalam tanah tepu air yang rendah oksigen, bakteria menukar nitrat kembali menjadi N<sub>2</sub> (dan sedikit N<sub>2</sub>O), yang kembali ke atmosfera.</li>
      </ol>
      <p><b>Mengapa nitrogen menghadkan pertumbuhan.</b> Berapa banyak nitrogen boleh guna yang dikandung tanah dihadkan oleh betapa pantas ia diikat. Dalam banyak ekosistem itu menjadikan nitrogen faktor yang menghadkan pengeluaran primer: tambahkannya, dan tumbuhan tumbuh lebih banyak.</p>
      <p><b>Perubahan oleh manusia.</b> Industri kini mengikat N<sub>2</sub> pada skala besar untuk membuat baja (proses Haber–Bosch), dan pembakaran bahan api membebaskan nitrogen oksida. Baja yang mengalir dari ladang membawa nitrat ke sungai dan tasik, menyuburkan percambahan alga (eutrofikasi); dalam tanah yang dibaja berat, denitrifikasi membebaskan lebih banyak N<sub>2</sub>O, gas rumah hijau.</p>`,
    cam: { target: [ST.nitro, 0.9, 0], az: 6, el: 6, dist: 33 }, lit: 'atomN', look: {}, scene: 'nitro',
    fig: "Satu atom nitrogen melalui kitaran",
  },
  {
    kicker: '1.6', title: "Kitaran fosforus", sub: "kitaran perlahan melalui batuan, tanpa fasa gas",
    body: `
      <p class="lede">Kitaran fosforus ialah pergerakan atom dan molekul yang mengandungi fosforus antara sumber dan sinki. Tidak seperti karbon dan nitrogen, ia tidak mempunyai bahagian atmosfera yang bererti: fosforus bergerak hanya melalui batuan, tanah, air dan benda hidup.</p>
      <p>Benda hidup memerlukan fosforus untuk DNA dan RNA, untuk ATP, dan untuk fosfolipid setiap membran sel, dan vertebrata untuk tulang dan gigi.</p>
      <p><b>Rajah</b> mengikuti satu atom fosforus (merah):</p>
      <table class="data">
        <tr><th>di mana ia berada</th><th>tempoh tipikal</th><th>bagaimana ia keluar</th></tr>
        ${M.PSTOPS.map(s => `<tr><td>${s.name}</td><td>${s.time}</td><td>${s.step}</td></tr>`).join('')}
      </table>
      <p>Takungan utama ialah <b>batuan</b> dan <b>sedimen lautan</b> yang mengandungi mineral pembawa fosforus. Hujan dan akar meluluhawakan batuan, membebaskan fosfat (PO<sub>4</sub><sup>3−</sup>) yang diserap pengeluar. Pengguna mendapatnya dengan makan; bahan buangan dan penguraian mengembalikannya ke tanah. Air larian membawa fosfat ke tasik dan lautan, tempat ia mendap menjadi sedimen. Selama berjuta tahun sedimen menjadi batuan, dan pengangkatan tektonik menaikkannya semula.</p>
      <p><b>Mengapa fosforus menghadkan pertumbuhan.</b> Batuan luluhawa dengan perlahan, maka fosforus agak jarang dalam ekosistem. Ia sering menjadi nutrien penghad bagi pengeluar, terutamanya dalam air tawar dan dalam sesetengah ekosistem darat.</p>
      <p><b>Perubahan oleh manusia.</b> Batuan fosfat dilombong untuk membuat baja, dan fosfat lama ditambah ke dalam detergen. Air larian dari ladang dan kumbahan membawa fosforus ke tasik, tempat ia ialah nutrien penghad: alga berkembang pesat, kemudian mati, dan penguraiannya menghabiskan oksigen terlarut (eutrofikasi).</p>`,
    cam: { target: [ST.phos, 0.4, 0], az: 6, el: 6, dist: 35 }, lit: 'atomP', look: {}, scene: 'phos',
    fig: "Satu atom fosforus melalui kitaran",
  },
  {
    kicker: '1.7', title: "Kitaran hidrologi (air)", sub: "digerakkan oleh matahari",
    body: `
      <p class="lede">Kitaran hidrologi ialah pergerakan air, sebagai pepejal, cecair dan gas, antara sumber dan sinki. Tenaga matahari menggerakkannya.</p>
      <p>Matahari memanaskan lautan dan air <b>menyejat</b>. Tumbuhan menarik air daripada tanah dan membebaskannya melalui daunnya (<b>transpirasi</b>; bersama penyejatan dari darat, <b>evapotranspirasi</b>). Wap naik, menyejuk dan <b>memeluwap</b> menjadi awan, dan jatuh sebagai <b>kerpasan</b>. Di darat ia sama ada meresap ke dalam tanah (<b>penyusupan</b>), mengisi semula air bawah tanah dalam akuifer, atau mengalir di permukaan sebagai <b>air larian</b> ke sungai, tasik dan laut.</p>
      <p><b>Di mana air berada</b> (Shiklomanov, 1993):</p>
      <table class="data">
        <tr><th>takungan</th><th>% air Bumi</th></tr>
        ${M.WSTORE.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Lautan ialah takungan utama. Hanya ${M.FRESH}% semua air ialah air tawar, dan ${M.ICE_OF_FRESH}% daripadanya beku dalam tudung ais dan glasier, dengan kebanyakan selebihnya di bawah tanah. Tudung ais dan air bawah tanah ialah takungan terbesar seterusnya, jauh lebih kecil daripada lautan.</p>
      <p><b>Aliran tahunan</b> (Trenberth dan lain-lain, 2007), dalam ribu km³:</p>
      <table class="data">
        <tr><th></th><th>lautan</th><th>darat</th></tr>
        <tr><td>penyejatan, evapotranspirasi</td><td>${WF.oceanEvap}</td><td>${WF.et}</td></tr>
        <tr><td>kerpasan</td><td>${WF.oceanPrecip}</td><td>${WF.landPrecip}</td></tr>
      </table>
      <p>Lautan kehilangan ${WF.oceanEvap} − ${WF.oceanPrecip} = ${M.W_TRANSPORT} lebih banyak daripada yang turun semula sebagai hujan ke atasnya; wap itu ditiup ke darat. Darat mendapat ${WF.landPrecip} − ${WF.et} = ${M.W_RUNOFF} lebih banyak daripada yang dihantarnya kembali ke atas, dan mengembalikannya ke laut sebagai air larian dan air bawah tanah. Kitaran itu seimbang.</p>
      <p><b>Rajah.</b> Setiap titis ialah ${M.W_TOKEN} ribu km³. Kebanyakan air yang diangkat matahari dari lautan jatuh terus kembali ke atasnya; sebahagian kecil dibawa ke pedalaman untuk menurunkan hujan ke atas darat.</p>`,
    cam: { target: [ST.water + 1.0, 1.2, 0], az: 8, el: 6, dist: 37 }, lit: 'sunW', look: {}, scene: 'water',
    fig: "Kitaran air",
  },
  {
    kicker: '1.8', title: "Produktiviti primer", sub: "kasar, bersih, dan apa yang menghadkannya",
    body: `
      <p class="lede"><b>Produktiviti primer</b> ialah kadar pengeluar menukar tenaga suria menjadi sebatian organik melalui fotosintesis. Ia diukur sebagai tenaga (atau jisim) per unit luas per unit masa, seperti kcal/m²/thn.</p>
      <p><b>Produktiviti primer kasar</b> (GPP) ialah jumlah kadar fotosintesis dalam sesuatu kawasan. Pengeluar membakar sebahagian daripada yang dibuatnya dalam respirasi selnya sendiri (R). Apa yang tinggal, disimpan sebagai bahan tumbuhan baharu dan tersedia untuk pengguna, ialah <b>produktiviti primer bersih</b>:</p>
      <div class="eq">${tex(String.raw`\text{NPP} = \text{GPP} - R`)}</div>
      <p><b>Contoh</b> (hipotesis). Sebuah hutan mengikat ${k(M.FOREST.gpp)} g bahan tumbuhan per m² dalam setahun dan menafaskan ${k(M.FOREST.r)} g daripadanya. NPP = ${k(M.FOREST.gpp)} − ${k(M.FOREST.r)} = ${k(M.FOREST_NPP)} g/m²/thn, ${pct(M.FOREST_NPP / M.FOREST.gpp)} daripada GPP. Itulah bar bertindan di bawah carta.</p>
      <p><b>Rajah</b> menyusun purata NPP mengikut ekosistem (Whittaker, 1975):</p>
      <table class="data">
        <tr><th>ekosistem</th><th>NPP (g/m²/thn)</th></tr>
        ${M.NPP.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)}</td></tr>`).join('')}
      </table>
      <p>Produktiviti paling tinggi di tempat cahaya, air, kehangatan dan nutrien semuanya banyak: terumbu, hutan hujan tropika, paya dan muara, tempat sungai menghantar nutrien. Gurun dihadkan oleh air, tundra oleh kesejukan, dan lautan terbuka oleh nutrien yang jarang. Walau begitu, lautan terbuka meliputi begitu banyak planet sehingga jumlah pengeluarannya sangat besar.</p>
      <p><b>Cahaya dalam air.</b> Air menyerap warna cahaya matahari secara tidak sama. Cahaya merah diserap dalam beberapa meter teratas, manakala cahaya biru menembusi paling dalam, melepasi 100 m dalam air lautan jernih, maka kebanyakan pengeluar akuatik hidup berhampiran permukaan.</p>
      <p><b>Kecekapan.</b> Pengeluar hanya menangkap kira-kira ${M.SUN_CAPTURED}% cahaya matahari yang sampai kepadanya; selebihnya dipantulkan, menembusi, atau memanaskan daun.</p>`,
    cam: { target: [ST.npp + 0.4, 0.2, 0], az: 0, el: 2, dist: 30 }, lit: 'nppNow', look: {}, scene: 'npp',
    fig: "Produktiviti primer bersih mengikut ekosistem",
  },
  {
    kicker: '1.9', title: "Aras trofik", sub: "hukum termodinamik dalam rantai makanan",
    body: `
      <p class="lede">Semua ekosistem bergantung pada bekalan tenaga yang berterusan, hampir selalu daripada matahari. Tenaga masuk sebagai cahaya, disalurkan dari organisma ke organisma sebagai makanan, dan keluar sebagai haba.</p>
      <p>Setiap langkah pemakanan ialah satu <b>aras trofik</b>:</p>
      <table class="data">
        <tr><th>aras</th><th>apa yang dimakannya</th><th>contoh</th></tr>
        <tr><td>pengeluar (autotrof)</td><td>membuat makanan melalui fotosintesis</td><td>rumput, pokok, alga</td></tr>
        <tr><td>pengguna primer</td><td>pengeluar</td><td>herbivor: belalang, rusa</td></tr>
        <tr><td>pengguna sekunder</td><td>pengguna primer</td><td>karnivor dan omnivor: katak, tikus</td></tr>
        <tr><td>pengguna tertier</td><td>pengguna sekunder</td><td>karnivor: ular, helang</td></tr>
      </table>
      <p><b>Pengurai</b> (bakteria dan kulat) dan <b>detritivor</b> (cacing tanah, ulat gonggok, kumbang tahi) memakan bahan mati dan bahan buangan dari setiap aras.</p>
      <p><b>Hukum pertama termodinamik:</b> tenaga tidak dicipta atau dimusnahkan, hanya berubah bentuk. Belanjawan tenaga haiwan mesti seimbang. <b>Hukum kedua:</b> setiap perubahan tenaga menukarkan sebahagian tenaga menjadi haba, yang tidak dapat digunakan oleh organisma untuk melakukan kerja. Maka tenaga mengalir satu hala melalui ekosistem; ia tidak berkitar.</p>
      <p><b>Rajah</b> mengikuti sehari seekor belalang (hipotesis):</p>
      <table class="data">
        <tr><th>tenaga</th><th>J</th></tr>
        <tr><td>dimakan</td><td>${H.eaten}</td></tr>
        <tr><td>dilepaskan sebagai bahan buangan (kepada pengurai)</td><td>${H.waste}</td></tr>
        <tr><td>digunakan dalam respirasi, hilang sebagai haba</td><td>${H.resp}</td></tr>
        <tr><td>disimpan sebagai pertumbuhan</td><td>${M.HOPPER_GROWTH}</td></tr>
      </table>
      <p>Hukum pertama terbukti: ${H.waste} + ${H.resp} + ${M.HOPPER_GROWTH} = ${H.eaten} J. Hanya ${M.HOPPER_GROWTH} J pertumbuhan, ${pct(M.HOPPER_GROWTH / H.eaten)} daripada yang dimakan, tersedia untuk burung yang memakan belalang itu. Haba hilang selama-lamanya, dan bahan buangan menyuburkan pengurai sebaliknya.</p>`,
    cam: { target: [ST.budget - 0.5, 0.6, 0], az: 10, el: 10, dist: 26 }, lit: 'heatB', look: {}, scene: 'budget',
    fig: "Belanjawan tenaga seekor belalang",
  },
  {
    kicker: '1.10', title: "Aliran tenaga dan petua 10%", sub: "mengapa pemangsa teratas sedikit",
    body: `
      <p class="lede"><b>Petua 10%</b> menganggarkan bahawa hanya kira-kira 10% tenaga pada satu aras trofik disalurkan ke aras seterusnya. 90% yang lain digunakan dalam respirasi dan hilang sebagai haba, atau tidak pernah dimakan, atau disalurkan sebagai bahan buangan.</p>
      <p><b>Rajah.</b> Satu kawasan menerima ${k(M.SUN)} kcal cahaya matahari setiap m² setahun (andaian). Pengeluar menangkap kira-kira ${M.SUN_CAPTURED}%, dan setiap aras di atasnya menyimpan ${pct(M.RULE)} daripada aras di bawahnya. Setiap langkah membawa beberapa organismanya: banyak rumput, lebih sedikit belalang, lebih sedikit cencurut, seekor burung hantu. Daripada setiap sepuluh bungkusan tenaga yang sampai ke satu aras, sembilan keluar, kebanyakannya sebagai haba (merah), dan satu naik ke aras di atasnya (biru):</p>
      <table class="data">
        <tr><th>aras</th><th>tenaga (kcal/m²/thn)</th></tr>
        ${M.PLEVELS.map((L, i) => `<tr><td>${L.name} (${L.eg})</td><td>${k(M.pEnergy(i))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`E_{\text{tertiary}} = ${k(M.pEnergy(0)).replace(',', '{,}')} \times 0.1^3 = ${k(M.pEnergy(3))}\ \text{kcal/m}^2\text{/yr}`)}</div>
      <p>Aras teratas mendapat ${+(M.pEnergy(3) / M.pEnergy(0) * 100).toPrecision(2)}% daripada apa yang disimpan oleh pengeluar, dan ${+(M.pEnergy(3) / M.SUN * 100).toPrecision(2)}% daripada cahaya matahari. Itulah sebabnya rantai makanan jarang mempunyai lebih daripada empat atau lima aras, mengapa pemangsa teratas sedikit bilangannya dan menjelajah kawasan yang luas, dan mengapa merekalah yang pertama menderita apabila aras yang lebih rendah merosot.</p>
      <p><b>Piramid.</b> Piramid tenaga sentiasa menyempit ke atas. Piramid bilangan atau biojisim biasanya begitu juga, tetapi tidak selalu: di laut terbuka, biojisim fitoplankton pada satu-satu masa boleh lebih kecil daripada zooplankton yang memakannya, kerana fitoplankton membiak dengan sangat pantas.</p>
      <p><b>Makan lebih rendah dalam rantai makanan.</b> Bijirin yang diberi kepada lembu kehilangan kira-kira 90% tenaganya sebelum sampai kepada manusia sebagai daging lembu. Tanah pertanian yang sama dapat memberi makan kira-kira sepuluh kali lebih ramai orang apabila mereka memakan bijirin itu secara langsung.</p>
      <p>Angka 10% ialah petua kasar: pemindahan sebenar berjulat daripada beberapa peratus hingga kira-kira 20%.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.3, 0], az: 18, el: 18, dist: 33 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Piramid tenaga",
  },
  {
    kicker: '1.11', title: "Rantai makanan dan web makanan", sub: "laluan tenaga dan jirim yang saling berkait",
    body: `
      <p class="lede"><b>Rantai makanan</b> menunjukkan aliran tenaga dan jirim daripada pengeluar (autotrof) kepada pengguna primer (herbivor), dan seterusnya kepada pengguna sekunder dan tertier (omnivor dan karnivor).</p>
      <p><b>Web makanan</b> ialah model rantai makanan yang saling berkait: ia menunjukkan aliran tenaga dan jirim melalui dua atau lebih daripadanya. Setiap anak panah menuding dari yang dimakan kepada pemakan, mengikut arah tenaga mengalir.</p>
      <p><b>Rajah</b> ialah web hutan. Laluan merah ialah satu rantai makanan; rajah mengesan ${M.CHAINS.length} daripadanya secara bergilir, tetapi web kecil ini mengandungi ${M.allChains().length} kesemuanya, dari rumput atau oak hingga pengguna yang tidak dimakan oleh apa-apa di sini. Banyak organisma berada pada lebih daripada satu aras: tikus ialah pengguna primer apabila memakan biji dan buah oak, dan pengguna sekunder apabila memakan belalang.</p>
      <p><b>Pengurai dan detritivor</b> memainkan peranan penting. Kulat dan bakteria (pengurai) serta cacing tanah, ulat gonggok dan detritivor lain menguraikan organisma mati dan bahan buangan dari setiap aras dan mengembalikan nutrien seperti nitrogen dan fosforus ke tanah (biru), tempat pengeluar mengambilnya semula. Tenaga mengalir melalui web sekali; jirim berkitar.</p>
      <p><b>Web lebih kukuh daripada rantai.</b> Pengguna dengan beberapa sumber makanan boleh bertukar apabila satu merosot. Tetapi menyingkirkan satu spesies tetap merebak: jika ular dalam web ini lenyap, tikus mungkin membiak dan memakan lebih banyak rumput dan belalang, manakala helang akan lebih bergantung pada tikus. Kesan yang turun melalui aras dengan cara ini ialah <b>lata trofik</b>.</p>`,
    cam: { target: [ST.web + 0.4, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'chain', look: {}, scene: 'web',
    fig: "Web makanan hutan",
  },
];

const Bi = s => M.BIOMES[M.biomeTour(s.c).at];
const nowN = s => M.NSTOPS[M.nAt(s.c).i], nowP = s => M.PSTOPS[M.pAt(s.c).i];
const chain = s => M.CHAINS[M.chainAt(s.c)];
const nm = key => M.FOOD.find(n => n.key === key).name.toLowerCase();
export const PLATES = {
  // 1.1
  spruce: { text: "Sepruce putih: serangga hidup di seluruhnya, dari hujung dahan atas hingga ranting dalam yang teduh di bawah. Satu pokok menawarkan beberapa tempat mencari makan yang berbeza.", facts: () => [["ketinggian (model)", `${M.SPRUCE.h} m`]] },
  ...Object.fromEntries(M.WARBLERS.map(sp => [sp.key, { text: `${sp.name}. It searches for insects mostly ${{ capemay: "di puncak pokok, pada hujung luar", baybreast: "di tengah pokok, dekat batang", yellowrump: "rendah di pokok dan di tanah" }[sp.key]}. Feeding in its own zone, it competes less with the other warblers.`, facts: () => [["zon mencari makan", `${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}% ketinggian`]] }])),
  // 1.2
  ...Object.fromEntries(M.BIOMES.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [["purata suhu", `${F(b.temp, 0)} °C`], ['precipitation', `${b.precip} cm/yr`]] }])),
  place: { text: "Satu tempat pada gambar rajah iklim. Purata suhu tahunan dan kerpasannya meramalkan biom mana yang tumbuh di situ.", facts: s => { const p = M.biomeTour(s.c); return [['temperature', `${F(p.temp, 0)} °C`], ['precipitation', `${Math.round(p.precip)} cm/yr`], ['biome', Bi(s).name]]; } },
  // 1.3
  littoral: { text: "Zon litoral: air cetek berhampiran pantai, tempat cahaya sampai ke dasar. Tumbuhan berakar seperti rumput kemuncup tumbuh di sini, melindungi serangga, katak dan anak ikan.", facts: () => [] },
  limnetic: { text: "Zon limnetik: air terbuka yang disinari cukup baik untuk fotosintesis. Fitoplankton di sini ialah asas web makanan tasik.", facts: () => [['depth', `0–${M.LAKE.photic} m`]] },
  profundal: { text: "Zon profundal: air terbuka yang dalam dan terlalu gelap untuk fotosintesis. Oksigennya datang dari atas, dan penguraian boleh menghabiskannya.", facts: () => [['depth', `${M.LAKE.photic}–${M.LAKE.depth} m`]] },
  benthic: { text: "Zon bentik: dasar tasik. Bahan mati turun ke atasnya, menyuburkan cacing, larva serangga dan pengurai.", facts: () => [] },
  light: { text: `Cahaya matahari memasuki tasik. Setiap meter menyerap pecahan yang sama, maka cahaya jatuh secara eksponen: separuh hilang setiap ${F(M.HALF_DEPTH)} m, dan 1% kekal pada ${M.LAKE.photic} m.`, facts: s => { const d = M.probeZ(s.c); return [["kedalaman meter", `${F(d)} m`], ["cahaya tinggal", `${F(M.light(d), d > 6 ? 1 : 0)}%`]]; } },
  // 1.4
  air: { text: "Atmosfera menyimpan karbon sebagai CO₂. Ia salah satu takungan yang lebih kecil, maka karbon yang ditambah kepadanya setiap tahun menaikkan kepekatannya dengan ketara.", facts: () => [['about', `${M.RESERVOIRS.find(r => r[0] === 'atmosphere')[1]} GtC`]] },
  added: { text: "Karbon yang tidak diambil sinki: ia kekal di udara dan menaikkan kepekatan CO₂.", facts: s => { const u = M.cYear(s.c); return [["tahun ini setakat ini", `${F(M.C_GROWTH * u)} GtC`], ["setahun", `${F(M.C_GROWTH)} GtC = ${F(M.PPM_PER_YR)} ppm`]]; } },
  fossil: { text: "Arang batu, minyak dan gas asli: sisa organisma yang tertimbus berjuta tahun lalu. Membakarnya (dan membuat simen) ialah sumber karbon baharu terbesar ke udara.", facts: () => [['source', `${C.fossil} GtC/yr`]] },
  landuse: { text: "Membersihkan hutan untuk ladang dan pekan membebaskan karbon yang tersimpan dalam pokok dan tanah, melalui pembakaran atau reputan.", facts: () => [['source', `${C.landUse} GtC/yr`]] },
  plants: { text: "Tumbuhan darat mengambil lebih banyak CO₂ melalui fotosintesis daripada yang dikembalikan tumbuhan, haiwan dan pengurai melalui respirasi: secara keseluruhan sinki.", facts: () => [['sink', `${C.land} GtC/yr`]] },
  ocean: { text: "CO₂ larut dalam air laut, dan lebih banyak larut apabila CO₂ udara meningkat. Lautan ialah takungan karbon aktif terbesar; CO₂ tambahan juga menjadikannya lebih berasid.", facts: () => [['sink', `${C.ocean} GtC/yr`]] },
  sediment: { text: "Cangkerang kalsium karbonat mendap ke dasar laut dan selama berjuta tahun menjadi batu kapur, takungan karbon terbesar sekali dan yang paling perlahan bertukar.", facts: () => [] },
  // 1.5
  atmN: { text: `Atmosfera ialah ${M.AIR_N2}% N₂, takungan nitrogen terbesar. Ikatan tiganya menjadikannya tidak boleh digunakan oleh kebanyakan hidupan sehingga ia diikat.`, facts: () => [] },
  soilN: { text: "Tanah: mikroorganisma di sini menjalankan pengikatan, pengamonian, nitrifikasi dan denitrifikasi. Sebatian hanya kekal di dalamnya untuk masa yang singkat.", facts: () => [] },
  legume: { text: "Sejenis legum. Bakteria pengikat nitrogen hidup dalam bintil akarnya: tumbuhan memberi mereka gula, mereka membekalkannya ammonium. Satu mutualisme.", facts: () => [] },
  compounds: { text: "Bentuk yang diambil oleh nitrogen: gas N₂, ammonia NH₃, ammonium NH₄⁺, kumpulan amino protein, nitrit NO₂⁻ dan nitrat NO₃⁻. Tumbuhan hanya dapat menggunakan ammonium dan nitrat.", facts: s => [["atom itu berada dalam", nowN(s).name]] },
  fixation: { text: "Pengikatan nitrogen: bakteria tanah tertentu menukar N₂ kepada ammonia, NH₃, yang cepat menjadi ammonium, NH₄⁺, dalam tanah. Kadarnya mengehadkan jumlah nitrogen boleh guna yang dimiliki tanah.", facts: () => [] },
  assimilation: { text: "Asimilasi: tumbuhan menyerap ammonium atau nitrat dan membina nitrogen itu menjadi protein dan asid nukleik; haiwan mengasimilasinya dengan makan.", facts: () => [] },
  ammonification: { text: "Pengamonian: pengurai menguraikan organisma mati dan sisa serta membebaskan nitrogennya sebagai ammonium.", facts: () => [] },
  nitrification: { text: "Nitrifikasi: bakteria menukar ammonium kepada nitrit, NO₂⁻, dan kemudian kepada nitrat, NO₃⁻.", facts: () => [] },
  denitrification: { text: "Denitrifikasi: dalam tanah yang tergenang air dan kurang oksigen, bakteria menukar nitrat kembali kepada N₂ (dan sedikit N₂O), mengembalikan nitrogen ke udara.", facts: () => [] },
  atomN: { text: "Satu atom nitrogen, diikuti sepanjang seluruh kitaran dan kembali ke udara.", facts: s => [['now', nowN(s).name], ["langkah seterusnya", nowN(s).step]] },
  // 1.6
  atmP: { text: "Atmosfera tidak memainkan peranan penting dalam kitaran fosforus: fosforus tidak membentuk gas yang lazim.", facts: () => [] },
  rock: { text: "Batuan fosfat: mineral seperti apatit. Bersama mendapan lautan, ia ialah takungan utama. Ia luluhawa dengan perlahan, jadi fosfat dibebaskan dengan perlahan.", facts: () => [] },
  soilP: { text: "Tanah menyimpan fosfat yang dibebaskan oleh luluhawa dan pereputan, kebanyakannya terikat kuat pada zarah tanah.", facts: () => [] },
  plantP: { text: "Pengeluar menyerap fosfat melalui akarnya dan menggunakannya dalam DNA, ATP dan fosfolipid.", facts: () => [] },
  animalP: { text: "Pengguna mendapat fosforus dengan memakan pengeluar atau pengguna lain, dan mengembalikannya dalam sisa dan, apabila mati, melalui pengurai.", facts: () => [] },
  waterP: { text: "Air larian membawa fosfat ke tasik dan lautan. Dalam air tawar ia sering menjadi nutrien pengehad, jadi sedikit tambahan menyebabkan percambahan alga.", facts: () => [] },
  sedP: { text: "Fosfat termendap ke dasar sebagai mendapan, yang selama berjuta-juta tahun menjadi batuan sedimen.", facts: () => [] },
  phosphate: { text: "Ion fosfat, PO₄³⁻: satu atom fosforus terikat kepada empat oksigen, bentuk fosforus larut dan diserap.", facts: () => [] },
  ...Object.fromEntries(['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'].map((key, i) => [key, { text: { weathering: "Luluhawa: hujan, pembekuan dan akar perlahan-lahan memecahkan batuan fosfat, membebaskan fosfat ke dalam tanah.", uptake: "Penyerapan: pengeluar menyerap fosfat terlarut melalui akarnya.", feeding: "Pemakanan: pengguna mengambil fosforus dalam makanannya.", decay: "Sisa dan pereputan: pengurai membebaskan fosfat daripada sisa dan bahan mati kembali ke dalam tanah.", washoff: "Air larian: hujan menghanyutkan fosfat dari tanah ke sungai, tasik dan laut.", sedimentation: "Pemendapan: fosfat termendap keluar daripada air ke dasar.", burial: "Penimbusan: lapisan mendapan dimampatkan menjadi batuan sedimen sepanjang masa geologi.", uplift: "Pengangkatan: daya tektonik menaikkan batuan sedimen kembali ke permukaan, tempat ia boleh luluhawa semula." }[key], facts: () => [['from', M.PSTOPS[i].name], ["skala masa di sana", M.PSTOPS[i].time]] }])),
  atomP: { text: "Satu atom fosforus, diikuti dari batuan melalui tanah, hidupan dan air kembali ke dalam batuan. Ia tidak pernah memasuki udara.", facts: s => [['now', nowP(s).name], ["tempoh biasa berada di sana", nowP(s).time], ["langkah seterusnya", nowP(s).step]] },
  // 1.7
  oceanW: { text: `Lautan mengandungi ${M.WSTORE[0][1]}% air Bumi: takungan utama, dan sumber penyejatan yang utama.`, facts: () => [['evaporation', `${WF.oceanEvap} ribu km³/thn`]] },
  landW: { text: "Hujan di darat meresap ke dalam tanah (penyusupan) atau mengalir di atasnya (air larian). Turapan dan tanah yang dipadatkan bermakna kurang penyusupan dan lebih banyak air larian.", facts: () => [["kerpasan di darat", `${WF.landPrecip} ribu km³/thn`]] },
  ice: { text: `Tudung ais, glasier dan salji kekal: ${M.WSTORE[1][1]}% daripada semua air, tetapi ${M.ICE_OF_FRESH}% daripada air tawar.`, facts: () => [] },
  aquifer: { text: "Air bawah tanah memenuhi liang batuan dan mendapan dalam akuifer. Penyusupan mengisinya semula; ia meresap perlahan ke sungai dan laut.", facts: () => [["bahagian daripada semua air", `${M.WSTORE[2][1]}%`]] },
  treesW: { text: "Tumbuhan menarik air ke atas daripada tanah dan membebaskannya sebagai wap melalui daunnya: transpirasi.", facts: () => [] },
  clouds: { text: "Wap air menyejuk apabila naik dan terkondensasi menjadi awan, kemudian jatuh sebagai hujan atau salji.", facts: () => [] },
  sunW: { text: "Cahaya matahari memanaskan permukaan lautan dan menyejatkan air: tenaga yang menggerakkan seluruh kitaran.", facts: () => [] },
  evap: { text: "Penyejatan daripada lautan, digerakkan oleh matahari.", facts: () => [["setahun", `${WF.oceanEvap} ribu km³`]] },
  precip: { text: "Kerpasan: kebanyakan air yang disejat daripada lautan jatuh terus kembali ke atas lautan.", facts: () => [["di lautan", `${WF.oceanPrecip} ribu km³/thn`], ["di darat", `${WF.landPrecip} ribu km³/thn`]] },
  transport: { text: "Wap yang hilang daripada lautan melebihi apa yang turun kembali sebagai hujan ke atasnya ditiup ke atas daratan.", facts: () => [["setahun", `${M.W_TRANSPORT} ribu km³`]] },
  et: { text: "Sejat-peluhan: penyejatan daripada tanah dan tasik ditambah transpirasi daripada tumbuhan.", facts: () => [["setahun", `${WF.et} ribu km³`]] },
  runoffW: { text: "Air larian di permukaan dan aliran air bawah tanah mengembalikan ke laut apa yang diterima daratan melebihi apa yang dihantarnya kembali ke atas.", facts: () => [["setahun", `${M.W_RUNOFF} ribu km³`]] },
  // 1.8
  bars: { text: "Purata produktiviti primer bersih bagi setiap ekosistem: bahan tumbuhan yang ditambah bagi setiap meter persegi setiap tahun, selepas respirasi pengeluar sendiri.", facts: () => [] },
  nppNow: { text: "Ekosistem yang diserlahkan sekarang.", facts: s => { const [n, v] = M.NPP[M.nppAt(s.c)]; return [['ecosystem', n], ['NPP', `${k(v)} g/m²/yr`]]; } },
  gppSplit: { text: "Setahun sebuah hutan hipotesis: daripada semua yang diikat oleh fotosintesis (GPP), apa yang tinggal selepas respirasi ialah NPP.", facts: () => [['GPP', `${k(M.FOREST.gpp)} g/m²/yr`], ['NPP', `${k(M.FOREST_NPP)} g/m²/yr`]] },
  respiration: { text: "Respirasi sel pengeluar sendiri: tenaga yang digunakan untuk terus hidup, tidak pernah tersedia kepada pengguna.", facts: () => [['R', `${k(M.FOREST.r)} g/m²/yr`]] },
  // 1.9
  grassB: { text: "Rumput, seorang pengeluar: ia menangkap tenaga daripada cahaya matahari.", facts: () => [] },
  hopperB: { text: "Belalang, pengguna primer. Belanjawan tenaganya seimbang: apa yang dimakannya sama dengan apa yang hilang sebagai sisa dan haba ditambah apa yang disimpan.", facts: () => [['eaten', `${H.eaten} J`], ['absorbed', `${M.ASSIMILATED} J`]] },
  eaten: { text: "Tenaga dalam rumput yang dimakan belalang.", facts: () => [["sehari", `${H.eaten} J`]] },
  heatB: { text: "Tenaga yang digunakan dalam respirasi sel untuk bergerak, mencerna dan menjalankan badan, berakhir sebagai haba. Menurut hukum kedua, ia tidak boleh digunakan semula.", facts: () => [["sehari", `${H.resp} J`], ["bahagian makanan", pct(H.resp / H.eaten)]] },
  waste: { text: "Tenaga yang dimakan tetapi tidak diserap, dikeluarkan sebagai najis. Ia memberi makan pengurai dan detritivor, bukan aras seterusnya.", facts: () => [["sehari", `${H.waste} J`]] },
  growth: { text: "Tenaga yang disimpan sebagai tisu badan baharu: satu-satunya bahagian yang dapat diperoleh pemangsa yang memakan belalang.", facts: () => [["sehari", `${M.HOPPER_GROWTH} J`], ["bahagian makanan", pct(M.HOPPER_GROWTH / H.eaten)]] },
  // 1.10
  ...Object.fromEntries(M.PLEVELS.map((L, i) => [L.key, { text: `${L.name} (${L.eg}). ${i ? `Mereka menerima kira-kira ${pct(M.RULE)} tenaga aras di bawahnya.` : `Mereka mengikat kira-kira ${M.SUN_CAPTURED}% cahaya matahari yang sampai kepada mereka.`}`, facts: () => [['energy', `${k(M.pEnergy(i))} kcal/m²/yr`]] }])),
  heatP: { text: "Kira-kira 90% tenaga setiap aras tidak sampai ke aras seterusnya: ia direspirasikan dan hilang sebagai haba, atau tidak pernah dimakan, atau dikeluarkan sebagai sisa kepada pengurai.", facts: () => [["hilang setiap langkah", pct(1 - M.RULE)]] },
  passedP: { text: "Kira-kira 10% tenaga setiap aras menjadi biojisim pada aras di atasnya.", facts: () => [["disalurkan setiap langkah", pct(M.RULE)]] },
  sunP: { text: "Cahaya matahari yang sampai ke kawasan itu. Pengeluar hanya menangkap sebahagian kecil daripadanya.", facts: () => [['sunlight', `${k(M.SUN)} kcal/m²/yr`], ['fixed', `${k(M.pEnergy(0))} kcal/m²/yr`]] },
  // 1.11
  ...Object.fromEntries(M.FOOD.map(n => [n.key, { text: {
    grass: "Rumput: pengeluar, dimakan oleh belalang, tikus dan rusa.", oak: "Oak: pengeluar; buah acorn dan daunnya memberi makan tikus dan rusa.",
    hopper: "Belalang: pengguna primer (herbivor).", mouse: "Tikus: omnivor. Apabila memakan biji ia pengguna primer; apabila memakan belalang, pengguna sekunder.",
    deer: "Rusa: pengguna primer. Tiada apa-apa dalam web ini yang memakannya, jadi rantai yang melaluinya berakhir di situ.", snake: "Ular: memakan tikus dan belalang; pengguna sekunder atau tertier.",
    fox: "Musang: omnivor yang memakan tikus dan serangga.", hawk: "Helang: karnivor teratas, di hujung rantai yang paling panjang.",
    decomp: "Kulat, bakteria (pengurai), cacing tanah dan kaki seribu (detritivor): mereka menguraikan organisma mati dan sisa daripada setiap aras.",
    soil: "Nutrien dalam tanah, seperti nitrogen dan fosforus, dikembalikan oleh pengurai dan diserap semula oleh pengeluar.",
  }[n.key], facts: () => n.kind === 'consumer' ? [['eats', M.EATS.filter(([, b]) => b === n.key).map(([a]) => nm(a)).join(', ')]] : [] }])),
  links: { text: "Setiap anak panah menunjuk dari yang dimakan kepada yang memakan: arah aliran tenaga dan jirim.", facts: () => [["pautan pemakanan", `${M.EATS.length}`]] },
  chain: { text: "Satu rantai makanan: satu laluan melalui web daripada pengeluar kepada pengguna teratas.", facts: s => [['chain', chain(s).map(nm).join(' → ')], ["aras trofik", `${chain(s).length}`]] },
  nutrients: { text: "Pengurai dan detritivor mengembalikan nutrien bahan mati dan sisa ke dalam tanah, dan pengeluar menyerapnya semula: jirim berkitar.", facts: () => [] },
};
