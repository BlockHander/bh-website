// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MV = M.MESA, HD = M.HEAD, CU = M.CUSCO, TP = M.TEMPLO, SP = M.SERPENT;

export const PAGES = [
  {
    kicker: "Unit 5", title: "Amerika Orang Asal", sub: "1000 BCE–1980 CE",
    body: `
      <p class="lede">Seni Amerika Orang Asal ialah antara tradisi tertua di dunia. Akarnya di utara Asia, tetapi ia berkembang sendiri selama ribuan tahun, sehingga pencerobohan Eropah yang bermula pada 1492. Empat belas karya wajib unit ini bermula dari sebuah kuil di tanah tinggi Peru, yang mula dibina kira-kira 900 BCE, hingga sebuah pasu yang dibuat di San Ildefonso Pueblo pada abad kedua puluh.</p>
      <p>CED mengelompokkannya dengan dua cara. <b>Amerika Purba</b> ialah seni yang dihasilkan sebelum 1550 di selatan sempadan Amerika Syarikat–Mexico hari ini: <b>Mesoamerika</b> (Maya, Mexica atau Aztec) dan <b>Andes</b> (Chavín, Inka). <b>Amerika Utara Asal</b> ialah seni bangsa-bangsa di utara sempadan itu, dari zaman purba hingga kini: Barat Daya, Dataran, Hutan Timur, Pesisir Barat Laut. Merentasi semuanya terdapat gagasan yang dikongsi: seni yang menyimpan daya hidup dan dimaksudkan untuk digunakan, dipakai dan ditarikan, bukan sekadar dipandang; kesatuan dengan alam semula jadi; perubahan bentuk shaman; dan nilai tinggi pada bahan haiwan seperti bulu dan kulit.</p>
      <p>Rajah ini menjalankan jam dari ${M.fmtYear(M.MAP.from)} hingga ${M.fmtYear(M.MAP.to)}: setiap karya muncul, ${red('red')}, di tapaknya apabila jam sampai ke tarikhnya. Karya tanpa tapak penemuan berdiri di bandar tempat ia dibuat.</p>
      <table class="data">
        <tr><th>topik</th><th></th><th>karya</th></tr>
        <tr><td>5.1</td><td>Interaksi dalam dan merentasi budaya</td><td>154, 155, 161, 163, 165</td></tr>
        <tr><td>5.2</td><td>Bahan, proses dan teknik</td><td>158, 159, 160, 162, 166</td></tr>
        <tr><td>5.3</td><td>Tujuan dan khalayak</td><td>157, 164</td></tr>
        <tr><td>5.4</td><td>Teori dan tafsiran</td><td>153, 156</td></tr>
      </table>
      <p>Unit 5 membentuk kira-kira ${M.UNIT.share} daripada bahagian aneka pilihan.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 68, dist: 86 }, lit: 'w157', look: {}, scene: 'map',
    fig: "Empat belas karya, dua benua",
  },
  {
    kicker: '5.1', title: "Kediaman tebing Mesa Verde", sub: "Cliff Palace: sebuah kampung yang dibina dalam ceruk tebing",
    body: `
      ${plate(154)}
      <p class="lede">Di mesa barat daya Colorado, orang Puebloan Leluhur bertani di puncaknya selama berabad-abad; sekitar 1200 CE ramai yang turun ke ceruk dinding ngarai dan membina kampung di situ. Cliff Palace, yang terbesar, mempunyai ${MV.rooms} bilik dan ${MV.kivas} kiva, untuk kira-kira ${MV.people} orang.</p>
      <p>Dindingnya ialah blok batu pasir yang dibentuk dengan batu sungai yang lebih keras, disusun dalam mortar tanah, air dan abu, dengan batu kecil pengisi di celah-celahnya, kemudian dilepa dengan warna tanah. Bilik setinggi satu hingga empat tingkat naik menyandar pada bahagian belakang ceruk. Di hadapannya terdapat <b>kiva</b>: bilik bulat yang tertanam dalam tanah dan beratap, dimasuki melalui tangga menerusi bumbung, digunakan untuk upacara dan perhimpunan. Lubang kecil pada lantai, <b>sipapu</b>, mengingatkan tempat nenek moyang muncul ke dunia ini. Penarikhan gelang pokok meletakkan kebanyakan pembinaan antara kira-kira 1190 dan 1260.</p>
      <p>Tapak ini menjawab persekitarannya. Ceruk menghadap selatan-barat daya: pada musim panas bonggol tebing menaungi bilik daripada matahari tinggi, pada musim sejuk matahari rendah sampai ke dalamnya. Dalam beberapa generasi, ketika kemarau panjang pada lewat 1200-an, penduduknya pergi dan berpindah ke selatan; Hopi, Zuni dan Pueblo Rio Grande menganggap mereka sebagai nenek moyang. Itulah sebabnya nama lama, <i>Anasazi</i>, perkataan Navajo, telah digantikan dengan <b>Puebloan Leluhur</b>. Penternak menemui Cliff Palace pada 1888; ia menjadi taman negara pada 1906.</p>
      <p>Dalam peperiksaan: seni bina yang dibentuk oleh persekitarannya, fungsi ritual kiva, dan kesinambungan dengan bangsa Pueblo yang masih hidup. Rajah ini menjalankan satu tahun pada waktu tengah hari: ${red('sun')} sampai ke bilik pada musim sejuk dan bertemu bonggol pada musim panas; ${blue('blue')}, kiva.</p>`,
    cam: { target: [ST.mesa, 1.6, 0], az: 16, el: 14, dist: 34 }, lit: 'sun', look: {}, scene: 'mesa',
    fig: "Matahari musim sejuk, naungan musim panas",
  },
  {
    kicker: '5.1', title: "Yaxchilán", sub: "sebuah bandar Maya di Usumacinta, dan penglihatan seorang permaisuri",
    body: `
      ${plate(155)}
      <p class="lede">Yaxchilán terletak di lengkungan Sungai Usumacinta, di sempadan Mexico dan Guatemala hari ini. Pemerintahnya membina kuil di atas teres yang mendaki dari sungai dan merekodkan perbuatan mereka pada batu ukiran.</p>
      <p><b>Struktur 23</b> dibina oleh raja Itzamnaaj Bahlam III (Shield Jaguar the Great; buku lama memanggilnya Shield Jaguar II) untuk isteri utamanya, <b>Lady K’ab’al Xook</b>, dan ditahbiskan pada ${M.YAX.dedicated}: ia sering dipanggil kuil Maya pertama yang dibuat untuk seorang wanita. Di atas tiga pintunya terletak Lintel ${M.YAX.lintels.join(', ')}, alang batu kapur yang diukir pada bahagian <b>bawah</b>, dilihat dengan mendongak ketika melaluinya. Pada Lintel 24 dia menarik tali berduri melalui lidahnya, upacara <b>pengeluaran darah</b>, sementara raja memegang obor. Pada Lintel 25 seekor <b>ular penglihatan</b> menegak dari sebuah mangkuk kertas berdarah, dan seorang pahlawan muncul dari rahangnya: pengasas dinasti, atau raja itu sendiri, para sarjana tidak sependapat. Teks utamanya diukir dalam imej cermin. Kedua-dua lintel berada di British Museum sejak Alfred Maudslay mengalihkannya pada 1882.</p>
      <p>Kemudian, Bird Jaguar IV (m. 752–768) membina Struktur 33, sebuah kuil dengan <b>jambul bumbung</b> yang tinggi dan tangga hieroglif, tinggi di atas sungai. Glif pada lintel itu, dibaca bersama kerja Tatiana Proskouriakoff pada awal 1960-an, menunjukkan bahawa inskripsi Maya merekodkan sejarah: pemerintah, tarikh, isteri dan peperangan.</p>
      <p>Dalam peperiksaan: seni yang memuliakan seorang pemerintah dan keturunannya, ritual dan penglihatan shaman, dan peranan wanita diraja. Rajah ini mengangkat Lintel 25 keluar dari Struktur 23 dan memutarnya untuk menunjukkan mukanya yang diukir; ${red('red')} lintel, ${blue('blue')} sungai.</p>`,
    cam: { target: [ST.yax, 1.6, 0.6], az: 18, el: 16, dist: 27 }, lit: 'lintels', look: {}, scene: 'yax',
    fig: "Lintel 25, diukir di bahagian bawah",
  },
  {
    kicker: '5.1', title: "Bandar Machu Picchu", sub: "sebuah estet diraja Inka di atas rabung, dibina ke dalam gunung",
    body: `
      ${plate(161)}
      <p class="lede">Machu Picchu terletak di atas rabung kira-kira ${M.MACHU.alt.toLocaleString('en-US')} m tinggi, antara puncak Machu Picchu dan Huayna Picchu, di atas satu lekukan Sungai Urubamba. Ia dibina sekitar 1450, mungkin sebagai estet diraja pemerintah Inka, Pachacuti.</p>
      <p>Para pembina menggunakan granit rabung itu sendiri. Kuil dan bilik diraja diperbuat daripada <b>ashlar</b> halus, blok potong yang dipadankan tanpa mortar; rumah dan stor ialah batu ladang yang lebih kasar dilekatkan dengan tanah liat. Bangunan mengikut batuan: <b>Torreón</b>, menara melengkung yang dibina di atas singkapan berukir, mempunyai tingkap yang dilalui matahari terbit pada solstis Jun, dan <b>Intihuatana</b> ialah batuan dasar yang diukir menjadi batu berundak. Seni Andes, kata CED, memahat alam semula jadi itu sendiri dan menyesuaikan seni bina dengan tanah.</p>
      <p>Cerun curam ditahan oleh <b>teres</b> untuk pertanian dan untuk kestabilan. Di belakang setiap dinding penahan terdapat timbusan berlapis, batu besar di dasar, kemudian kerikil, pasir dan tanah atas, supaya hujan lebat mengalir pergi di bawah tanah dan tidak menghanyutkan gunung. Jurutera yang mengkaji tapak ini, Kenneth Wright dan Alfredo Valencia Zegarra, menganggarkan bahawa sehingga ${M.MACHU.under}% usaha para pembina berada di bawah tanah.</p>
      <p>Orang Sepanyol tidak pernah menemuinya. Hiram Bingham dibawa ke sana oleh petani tempatan pada 1911, dan keluarga sedang tinggal dan bertani di atas teres. Rajah ini memotong satu teres terbuka: ${red('red')} lapisannya, ${blue('blue')} hujan yang mengalir melaluinya.</p>`,
    cam: { target: [ST.machu, 3.0, -1.6], az: 34, el: 20, dist: 38 }, lit: 'fill', look: {}, scene: 'machu',
    fig: "Satu teres, dipotong terbuka",
  },
  {
    kicker: '5.1', title: "Beg bandolier", sub: "Manik-manik Lenape: bentuk lama dalam bahan baharu",
    body: `
      ${plate(163)}
      <p class="lede">Sebuah beg dengan tali lebar, dipakai pada satu bahu dan menyilang badan supaya kantungnya tergantung di pinggul. Beg ini, kini di National Museum of the American Indian, ialah Lenape (Delaware), sekitar 1850: kulit ditutup manik kaca, dengan kain kapas, reben sutera, benang bulu dan kon logam.</p>
      <p>Bentuknya mungkin mengikut kantung peluru dan beg kartrij askar Eropah, dan <b>manik benih kaca</b>nya datang melalui perdagangan dari Eropah. Sebelum itu, artis Hutan Timur menghias kulit dengan bulu landak yang dicelup; manik, lebih terang dan lebih mudah dikerjakan, mengambil tempatnya, dan corak lama berpindah ke bahan baharu. Inilah maksud CED bahawa bahan import seperti manik kaca kini dianggap tradisional: “tiada seni Orang Asal Amerika yang tunggal, abadi dan tulen.”</p>
      <p>Wanita membuat beg bandolier; lelaki memakainya, pada upacara dan sebagai tanda status. Corak bunga dan kerja reben menunjukkan tekstil Eropah diserap ke dalam bentuk Orang Asal. Menjelang 1850 bangsa Lenape telah dipaksa keluar dari tanah air mereka di sepanjang Sungai Delaware, ke barat melalui Ohio, Indiana dan Kansas ke Oklahoma, dengan kumpulan lain di Wisconsin dan Ontario: beg ini dibuat daripada bahan baharu oleh sebuah bangsa di tempat baharu, yang berpegang pada amalan lama.</p>
      <p>Rajah ini: ${red('bag')} pada pemakai yang berputar, dan ${blue('beads')} dijahit padanya, satu demi satu.</p>`,
    cam: { target: [ST.bag, 1.5, 0], az: 12, el: 8, dist: 10 }, lit: 'bag', look: {}, scene: 'bag',
    fig: "Dipakai menyilang badan",
  },
  {
    kicker: '5.1', title: "Kulit rusa elk yang dicat", sub: "Tarian Matahari dan pemburuan kerbau, dilukis di tanah simpanan",
    body: `
      ${plate(165)}
      <p class="lede">Kulit rusa besar yang dilukis sekitar 1890–1900 di Wind River Reservation di Wyoming, dikaitkan dengan artis Shoshone Timur <b>Cotsiogo</b> (Cadzi Cody). Kini di Brooklyn Museum, ia berukuran kira-kira 2 m persegi. Di tengahnya ialah sebuah perkhemahan dan <b>Tarian Matahari</b>, seekor helang di atas tiang tengah dan kepala kerbau di bawah; di sekelilingnya, lelaki berkuda memburu kerbau dengan senapang.</p>
      <p>Melukis pada kulit ialah seni Dataran yang lama: mengikut adat lelaki melukis tokoh dan cerita (perbuatan, pertempuran, penglihatan), wanita melukis corak geometri. Cotsiogo melukis ketika kedua-dua adegan itu sudah menjadi sejarah. Kawanan besar telah dimusnahkan menjelang 1880-an, dan kerajaan Amerika Syarikat menindas Tarian Matahari bersama upacara lain. Di tanah simpanan, Cotsiogo menjual kulit lukisan kepada pelancong dan pembeli bukan Orang Asal yang lain: ingatan yang dilukis untuk pasaran luar.</p>
      <p>Itulah sebabnya kulit ini berada dalam 5.1. Ia menunjukkan interaksi: kuda, yang dibawa oleh orang Sepanyol, telah menjadi asas kehidupan dan seni Dataran, seperti yang dicatat CED; khalayak luar membentuk karya itu; dan lukisan itu memelihara upacara tersebut dalam bentuk imej ketika ia dilarang dalam amalan.</p>
      <p>Rajah ini: ${red('dancers')} mengelilingi tiang Tarian Matahari, dan di sekeliling tepi ${blue('riders')} mengejar bison.</p>`,
    cam: { target: [ST.hide, 2.2, 0], az: 0, el: 6, dist: 17 }, lit: 'sundance', look: {}, scene: 'hide',
    fig: "Tarian, dan pemburuan di sekelilingnya",
  },
  {
    kicker: '5.2', title: "Hiasan kepala bulu pemerintah", sub: "bulu quetzal dan emas, daripada Mexica",
    body: `
      ${plate(158)}
      <p class="lede">Sebuah kipas bulu hijau setinggi ${HD.h} cm dan selebar ${HD.w} cm, kini di Weltmuseum Wien: satu-satunya hiasan kepala kerja bulu seumpamanya yang masih wujud dari Mexico sebelum penaklukan.</p>
      <p>Ia dibuat oleh <b>amanteca</b>, tukang bulu profesional Mexica. Kipas luar terdiri daripada beratus-ratus bulu ekor panjang <b>quetzal</b> jantan, burung hutan awan jauh di selatan, yang diperoleh melalui perdagangan dan ufti. Di dalamnya terdapat jalur bulu <b>cotinga</b> biru dan bulu burung spoonbill merah jambu serta kukuk tupai, dan lebih seribu kepingan emas kecil. Bulu diikat pada rangka kayu dan gentian.</p>
      <p>Bagi Mexica, bulu ialah bahan yang paling berharga, melebihi emas, dan hijau melebihi segalanya: bulu quetzal dan jadeit, kata CED, dihargai di seluruh Mesoamerika. Hanya pangkat tertinggi boleh memakainya.</p>
      <p>Sejarahnya sebahagian daripada maknanya. Ia mula direkodkan pada 1596, dalam koleksi Archduke Ferdinand II di Istana Ambras di Austria; nama “hiasan kepala Motecuhzoma” ialah label kemudian tanpa dokumen di sebaliknya, dan muzium itu sendiri menganggap ia lebih mungkin milik seorang imam. Mexico telah meminta ia dikembalikan; kajian Mexico–Austria pada 2010–2012 mendapati ia terlalu rapuh untuk dibawa. Rajah ini membuka kipas: ${red('red')} bulu quetzal, ${blue('blue')} jalur cotinga.</p>`,
    cam: { target: [ST.head, 2.6, 0], az: 0, el: 6, dist: 21 }, lit: 'quetzal', look: {}, scene: 'head',
    fig: "Kipas terbuka",
  },
  {
    kicker: '5.2', title: "Bandar Cusco", sub: "ibu kota Inka, dan biara yang dibina di atas kuilnya",
    body: `
      ${plate(159)}
      <p class="lede">Cusco ialah ibu kota empayar Inka. Pemerintah Pachacuti, dari kira-kira ${CU.built}, membinanya semula dengan batu; para pencatat sejarah mengatakan pelannya berbentuk puma, dengan kubu-kuil <b>Saqsa Waman</b> sebagai kepalanya, tafsiran yang masih diperdebatkan.</p>
      <p>Kerja batunya ialah seni Inka yang diketengahkan CED. Blok andesit dibentuk dengan menumbuk menggunakan batu penukul yang lebih keras dan dipadankan antara satu sama lain secara cuba-cuba, tanpa mortar, begitu ketat sehingga tiada bilah boleh masuk ke celahnya. Pintu dan ceruk berbentuk <b>trapezoid</b>, lebih sempit di atas. Tiga tingkat dinding zigzag Saqsa Waman dibina daripada batu seberat lebih 100 tan.</p>
      <p><b>Qorikancha</b>, “kurungan emas,” ialah kuil Inti, matahari; dindingnya disaluti kepingan emas. Selepas penaklukan, orang Sepanyol melucutinya dan memberikannya kepada Dominican, yang membina biara <b>Santo Domingo</b> di atas dindingnya (${CU.convent.join('–')}), menggunakan semula dinding melengkung Inka di bawah apsis gereja. Gempa bumi ${CU.quakes[0]} merosakkan gereja dengan teruk; gempa bumi ${CU.quakes[1]} merosakkannya lagi dan mendedahkan dinding Inka, yang masih tegak.</p>
      <p>Dalam peperiksaan: ashlar Inka, dan bangunan kolonial yang didirikan di atasnya sebagai penaklukan yang dapat dilihat. Rajah ini: ${red("Dinding Inka")}, ${blue('convent')} naik di atasnya dan bergegar dalam setiap gempa bumi.</p>`,
    cam: { target: [ST.cusco - 1, 1.6, -0.6], az: 18, el: 22, dist: 31 }, lit: 'inka', look: {}, scene: 'cusco',
    fig: "Sebuah biara di atas dinding Inka",
  },
  {
    kicker: '5.2', title: "Tongkol jagung", sub: "jagung diperbuat daripada logam, untuk taman emas",
    body: `
      ${plate(160)}
      <p class="lede">Sebiji tongkol jagung yang menolak keluar daripada kelopaknya, diperbuat daripada kepingan logam nipis: bijinya ditimbulkan dengan <b>repoussé</b> (tukang logam mengetuk kepingan dari belakang supaya bentuk menggelembung di bahagian hadapan) di celah daun logam yang bergerigi.</p>
      <p>Jagung ialah makanan ruji Andes dan bijian untuk <i>chicha</i>, bir jagung yang diminum dalam setiap ritual Inka. Para pencatat sejarah Sepanyol menerangkan, di Qorikancha di Cusco, sebuah taman emas dan perak: pokok jagung, llama dan penggembalanya, semuanya bersaiz sebenar dalam logam. Emas ialah peluh matahari, perak ialah air mata bulan, dan karya sebegini ialah persembahan, bukan wang. Hampir semuanya dileburkan oleh orang Sepanyol, bermula dengan wang tebusan pemerintah Atahualpa pada 1532–1533.</p><p>Kelangkaan itu menimbulkan soalan lain pada halaman ini. Tongkol dalam CED, di Ethnologisches Museum Berlin, panjangnya kira-kira 26 cm, dan kajian 2017 mendapati ia dibeli daripada peniaga di New York pada 1960-an dan logamnya ialah perak dan tembaga, tanpa emas. Sesetengah sarjana kini meragui bahawa ia Inka sama sekali: peringatan bahawa sejarah pengumpulan sesebuah karya juga merupakan bukti.</p>
      <p>CED meletakkannya dalam hierarki bahan Andes: logam berada di tengah, di bawah tekstil, bulu dan batu hijau, di atas seramik dan kayu. Tongkol ini ialah karya tentang tumbuhan yang paling biasa, dibuat daripada bahan berharga, untuk tempat suci: penghormatan Andes terhadap dunia tumbuhan dalam satu objek.</p>
      <p>Rajah ini: tongkol berongga yang dipotong untuk menunjukkan kepingannya, ${red('kernels')}nya ditimbulkan satu demi satu oleh ${blue('punch')} yang bekerja dari dalam.</p>`,
    cam: { target: [ST.maize, 1.8, 0], az: 20, el: 14, dist: 11 }, lit: 'kernels', look: {}, scene: 'maize',
    fig: "Ditimbulkan dari belakang",
  },
  {
    kicker: '5.2', title: "Tunik semua-T’oqapu", sub: "sehelai tunik yang sepenuhnya diperbuat daripada petak-petak Inka",
    body: `
      ${plate(162)}
      <p class="lede">Sehelai tunik sepanjang ${M.TUNIC.h} cm dan selebar ${M.TUNIC.w} cm, kini di Dumbarton Oaks di Washington, DC, ditenun pada loseng kapas tidak bercelup dengan pakan gentian camelid bercelup, ${M.TUNIC.wefts.join('–')} daripadanya setiap sentimeter, dan hampir keseluruhannya ditutup dengan <b>t’oqapu</b>: petak kecil, masing-masing dengan corak geometrinya sendiri.</p>
      <p>Kain ialah bahan paling bernilai di Andes, puncak hierarki yang diterangkan CED, diberikan sebagai hadiah, dibakar sebagai persembahan, disimpan oleh negara. Yang terbaik, <b>qompi</b>, ialah tapestri yang ditenun dengan begitu banyak benang sehingga sama pada kedua-dua belah; ia dibuat oleh pakar, antaranya <b>aqllakuna</b>, wanita terpilih yang dikurung untuk menenun bagi negara dan tuhan-tuhan. Tunik Andes ditenun mengikut bentuk sebagai satu keping, tidak pernah dipotong (memotong akan mencederakan daya hidup kain), dilipat di bahu dengan belahan untuk kepala dan dijahit di sisi.</p>
      <p>Kebanyakan tunik Inka membawa satu corak, atau jalur t’oqapu di pinggang; tiada tunik lain yang diketahui mempunyai sebanyak ini, atau sepelbagai ini. Satu petak ialah tunik papan dam kecil dengan kolar merah, tunik yang dipakai askar Inka: pakaian lain muncul di dalam pakaian ini. Kehalusan dan kepelbagaiannya menunjukkan ia dibuat untuk pemerintah, <b>Sapa Inka</b>; satu tafsiran ialah coraknya mewakili bangsa dan tempat yang dia perintah. Inka tidak mempunyai tulisan, dan sama ada t’oqapu ialah sistem tanda masih diperdebatkan.</p>
      <p>Rajah ini menenun grid petak demi petak; ${red('red')} setiap petak semasa ia ditenun. Grid ini hanyalah skema, bukan kiraan petak sebenar.</p>`,
    cam: { target: [ST.tunic, 2.4, 0], az: 0, el: 4, dist: 16 }, lit: 'toqapu', look: {}, scene: 'tunic',
    fig: "Grid petak",
  },
  {
    kicker: '5.2', title: "Bekas seramik hitam atas hitam", sub: "Maria dan Julian Martínez, San Ildefonso Pueblo",
    body: `
      ${plate(166)}
      <p class="lede">Sebuah pasu hitam yang coraknya juga hitam: berkilat di tempat ia digilap, matte di tempat ia dilukis. Ia dibuat oleh <b>Maria Martínez</b> dan suaminya <b>Julian</b> di San Ildefonso Pueblo, New Mexico.</p>
      <p>Kerjanya dikongsi, seperti tembikar Pueblo: Maria membina dan menggilap, Julian melukis. Pasu ini <b>digelung</b> dengan tangan, bukan dipusing pada roda, dikikis licin, disalut sadur dan <b>digilap</b> dengan batu. Julian melukis corak di atas gilapan dengan sadur matte. Pembakarannya ditutup: pasu ditutup dengan baja kering, yang menyekat api daripada udara; asapnya menjadikan tanah liat merah itu hitam, latar yang digilap berkilat dan corak yang dilukis kusam.</p>
      <p>Gaya ini ialah satu <b>kebangkitan semula</b>. Ahli arkeologi Edgar Lee Hewett, yang menggali tapak leluhur di Dataran Tinggi Pajarito sekitar 1908 (Julian bekerja pada penggalian itu), meminta Maria membuat pasu seperti serpihan purba yang ditemuinya; menjelang kira-kira 1919 dia dan Julian telah menemui kaedah hitam-di-atas-hitam. CED menamakannya sebagai kes di mana kisah asal dan bukan asal bertemu: kebangkitan semula teknik purba yang digalakkan oleh ahli antropologi. Dari kira-kira 1923 Maria menandatangani pasunya (mula-mula sebagai “Marie”, kemudian dengan nama Julian juga), dan ia dijual kepada pengumpul atas namanya; pasu itu menjadikannya artis individu dalam pasaran moden sementara pembuat tembikar San Ildefonso, yang diajarnya, mengekalkan tradisi itu.</p>
      <p>Rajah ini: gelung, gilap, lukis, bakar; ${red('red')} badan yang digilap, ${blue('blue')} corak matte.</p>`,
    cam: { target: [ST.pot, 1.2, 0], az: 14, el: 14, dist: 14 }, lit: 'polished', look: {}, scene: 'pot',
    fig: "Digelung, digilap, dilukis, ditutup",
  },
  {
    kicker: '5.3', title: "Templo Mayor", sub: "kuil kembar di pusat Tenochtitlan",
    body: `
      ${plate(157)}
      <p class="lede">Mexica mengasaskan Tenochtitlan di sebuah pulau di Tasik Texcoco, menurut tradisi pada ${TP.founded}. Di tengahnya berdiri Templo Mayor: satu piramid berundak yang menanggung <b>kuil kembar</b> dan tangga kembar.</p>
      <p>Di sebelah selatan ialah kuil <b>Huitzilopochtli</b>, dewa pelindung matahari dan perang bagi Mexica; di sebelah utara, kuil <b>Tlaloc</b>, dewa hujan dan pertanian. Piramid itu melambangkan dua gunung suci: Coatepec, Gunung Ular, tempat Huitzilopochtli dilahirkan, dan Tonacatepetl, Gunung Rezeki. Perang dan air, ufti dan makanan: dua perkara yang menjadi sandaran hidup empayar itu.</p>
      <p>Ia diperbesar dalam ${TP.phases} fasa utama, setiap piramid baharu dibina di atas yang sebelumnya, seperti yang dikatakan CED tentang tapak suci Mesoamerika. Di kaki tangga Huitzilopochtli terletak <b>Batu Coyolxauhqui</b>, cakera batu gunung berapi yang ditemui oleh pekerja elektrik pada ${TP.found}: dewi bulan, dipenggal dan dikerat oleh abangnya Huitzilopochtli apabila dia menyerang ibu mereka di Coatepec. Tawanan yang dikorbankan dilemparkan menuruni tangga untuk mendarat di atasnya, mengulangi mitos itu di hadapan orang ramai di dataran. Persembahan yang ditanam dalam piramid mengandungi objek dari seluruh empayar, antaranya <b>topeng jadeit gaya Olmec</b> yang sudah berusia kira-kira dua ribu tahun: pusaka sebuah bangsa yang lebih tua. <b>Batu Kalendar</b> basalt ditemui berhampiran pada 1790.</p>
      <p>Dalam peperiksaan: tujuan dan khalayak (upacara awam yang besar, dan persembahan untuk dewa-dewa sahaja), dan pelan kembar. Rajah ini memotong piramid separuh untuk menunjukkan fasa yang bersarang di dalamnya; ${red('red')} mahligai Huitzilopochtli dan Batu Coyolxauhqui, ${blue('blue')} mahligai Tlaloc.</p>`,
    cam: { target: [ST.templo - 1.2, 2.0, 0.8], az: -42, el: 22, dist: 33 }, lit: 'huitz', look: {}, scene: 'templo',
    fig: "Tujuh kuil, satu di dalam yang lain",
  },
  {
    kicker: '5.3', title: "Topeng transformasi", sub: "Kwakwaka’wakw: topeng yang terbuka dalam tarian",
    body: `
      ${plate(164)}
      <p class="lede">Topeng kayu berukir dan berlukis, kini di Musée du quai Branly di Paris, yang berubah: dalam tarian, penari menarik tali dan muka luar, seekor burung (gagak atau helang), terbelah terbuka untuk mendedahkan muka kedua di dalam, nenek moyang manusia.</p>
      <p>Kwakwaka’wakw di Pantai Barat Laut Kanada mempersembahkan topeng sebegini pada upacara musim sejuk dan pada <b>potlatch</b>, jamuan tempat sesebuah keluarga mempamerkan hak warisan, nama, tarian dan lambang kebesarannya, dan memberi hadiah kepada tetamu yang menyaksikannya. Topeng ini menceritakan kisah asal usul sebuah keluarga, detik seorang nenek moyang menanggalkan rupa haiwan; hak untuk mempamerkannya adalah milik keluarga. Ia dimaksudkan untuk dilihat bergerak, pada cahaya api, pada kemuncak tarian, bukan di dalam kotak: seni, seperti kata CED, yang “melibatkan penyertaan dan aktif.”</p>
      <p>Topeng diukir oleh artis profesional yang ditugaskan oleh keluarga. Kanada mengharamkan potlatch dari ${M.POTLATCH.ban} hingga ${M.POTLATCH.lifted}; pada 1921, selepas potlatch yang diadakan dengan menentang undang-undang, kerajaan merampas topeng dan perhiasan, sebahagiannya sejak itu dikembalikan ke pusat budaya Kwakwaka’wakw. Banyak topeng akhir abad kesembilan belas masuk ke muzium dan pengumpul pada tahun-tahun ini.</p>
      <p>Rajah membuka dan menutup topeng pada ${blue('strings')}nya: ${red("muka dalam")} muncul.</p>`,
    cam: { target: [ST.mask, 1.8, 0.4], az: 22, el: 12, dist: 14 }, lit: 'face', look: {}, scene: 'mask',
    fig: "Muka luar terbuka",
  },
  {
    kicker: '5.4', title: "Chavín de Huántar", sub: "sebuah kuil galeri gelap di Andes",
    body: `
      ${plate(153)}
      <p class="lede">Kompleks kuil kira-kira ${M.CHAVIN.alt.toLocaleString('en-US')} m tinggi di tanah tinggi utara Peru, tempat dua sungai bertemu, di antara pantai dan Amazon. Para peziarah datang dari jauh.</p>
      <p><b>Kuil Lama</b> ialah huruf U pelantar batu yang terbuka ke timur mengelilingi plaza bulat tenggelam. Di dalamnya terdapat <b>galeri</b> sempit tanpa cahaya yang berliku-liku. Di tengah, tempat dua galeri bersilang, berdiri <b>Lanzón</b>, batang granit setinggi kira-kira ${M.CHAVIN.lanzon} m, diukir dengan makhluk bertaring berambut ular, satu tangan terangkat dan satu lagi diturunkan; puncaknya menembusi galeri di atas. Pada dinding luar, <b>kepala tenon</b> berukir menunjukkan wajah manusia berubah, langkah demi langkah, menjadi wajah haiwan bertaring: transformasi syaman, mungkin dibantu oleh meskalin kaktus San Pedro. Pintu Hitam dan Putih Kuil Baharu mempunyai separuh granit putih dan separuh batu kapur hitam. Tukang logam Chavín menempa <b>aloi emas</b> menjadi perhiasan.</p>
      <p>Tafsirannya telah berubah mengikut buktinya. Julio C. Tello, yang menggali dari 1919, menggelar Chavín “budaya ibu” Andes. Penggalian kemudian (Richard Burger, John Rick) menunjukkan sejarah yang panjang dan berperingkat. Pasukan Rick menemui trompet kulit kerang dalam sebuah galeri pada 2001 dan mengkaji saluran air serta bunyi galeri: kuil itu, mereka berhujah, dibina untuk memberi kesan kepada deria peziarah, kegelapan, bunyi bergema, cahaya mendadak, supaya paderi dapat mempamerkan tuhan dan membina kuasa mereka.</p>
      <p>Dalam peperiksaan: bagaimana tapak, ikonografi dan bukti baharu membentuk bacaan. Rajah: ${blue('pilgrim')} berjalan masuk dari plaza melalui kegelapan menuju ${red("Lanzón")}.</p>`,
    cam: { target: [ST.chavin, 1.2, -0.6], az: 24, el: 34, dist: 31 }, lit: 'lanzon', look: {}, scene: 'chavin',
    fig: "Melalui kegelapan menuju Lanzón",
  },
  {
    kicker: '5.4', title: "Busut Ular Besar", sub: "sebuah patung dalam tanah, dan perdebatan tentang tarikhnya",
    body: `
      ${plate(156)}
      <p class="lede">Binaan tanah berbentuk ular, kira-kira ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) panjang dan kira-kira 3 ft tinggi, berliku di sepanjang permatang di atas Ohio Brush Creek di selatan Ohio.</p>
      <p>Ia ialah <b>busut patung</b>, busut dalam bentuk haiwan: tiada sesiapa dikebumikan di dalamnya. Badannya melengkung tujuh kali di antara ekor yang bergelung dan kepala di hujung permatang, dengan bentuk bujur pada rahang, ditafsirkan sebagai mata, telur atau matahari. Kepala menghala ke arah <b>matahari terbenam solstis musim panas</b>, dan sebahagian orang mencadangkan penjajaran lain untuk lengkungannya; seperti semua bacaan sebegini, ia dipertikaikan. Permatang itu sendiri terletak dalam struktur impak purba, kawasan batuan dasar yang terganggu.</p>
      <p>Siapa yang membinanya, dan bila, ialah pelajaran tafsiran halaman ini. Frederic Ward Putnam dari Harvard menggali di tapak itu pada 1880-an; busut kubur berdekatan milik orang <b>Adena</b> yang lebih awal. Pada 1991 tarikh radiokarbon daripada arang dalam ular itu memberikan kira-kira 1070 CE, menunjuk kepada budaya <b>Fort Ancient</b> yang lebih kemudian: tarikh yang digunakan CED, dan kaitan dengan komet 1066 yang dicadangkan sesetengah orang. Pada 2014 kajian baharu menarikhkan tanah daripada busut itu kepada kira-kira 300 BCE dan berhujah bahawa orang Adena membinanya, dengan pembaikan kemudian; perdebatan berterusan. Busut yang sama, kaedah baharu, jawapan yang berbeza.</p>
      <p>Rajah melukis ${red('serpent')} dari ekor ke kepala, kemudian menetapkan ${blue('sun')} solstis musim panas di sepanjang kepalanya.</p>`,
    cam: { target: [ST.serpent - 1.0, 0.6, -0.4], az: -10, el: 52, dist: 46 }, lit: 'serpent', look: {}, scene: 'serpent',
    fig: "Kepala menghala ke arah matahari terbenam solstis",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['culture', work(n).culture || work(n).place]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  rooms: { text: `Bilik Cliff Palace: blok batu pasir dalam mortar tanah, air dan abu, satu hingga empat tingkat bersandar pada belakang ceruk. ${MV.rooms} bilik kesemuanya.`, facts: () => [['rooms', `${MV.rooms}`], ['people', `about ${MV.people}`]] },
  kivas: { text: "Kiva: bilik bulat yang dibenamkan ke dalam tanah, berbumbung, dimasuki melalui tangga menerusi bumbung; lubang kecil pada lantai, sipapu, mengingatkan kepada tempat kemunculan.", facts: () => [['kivas', `${MV.kivas}`]] },
  sun: { text: `Matahari tengah hari sepanjang tahun pada ${MV.lat}° U. Di bawah kira-kira ${Math.round(M.cutoff)}° (ceruk dalam rajah) ia sampai ke bilik; lebih tinggi, tebing menjorok menaunginya.`, facts: s => { const u = M.U(s, 'mesa'); return [['month', M.monthOf(u)], ["matahari tengah hari", `${Math.round(M.noonAlt(u))}° ke atas`], ['rooms', M.sunlit(u) ? "dalam cahaya matahari" : "dalam teduhan"]]; } },
  river: { text: "Usumacinta: Yaxchilán berdiri dalam lingkarannya, di sempadan Mexico dan Guatemala, kuilnya di atas teres.", facts: () => [['river', "Usumacinta"]] },
  structure: { text: `Struktur 23, dibina untuk Lady K’ab’al Xook dan diabdikan pada ${M.YAX.dedicated}: bangunan panjang dengan tiga pintu pada teres.`, facts: () => [['dedicated', `${M.YAX.dedicated} CE`], ['doorways', '3']] },
  lintels: { text: "Lintel 24, 25 dan 26: rasuk batu kapur di atas pintu, diukir pada bahagian bawah. Pada 25, Lady Xook memanggil ular penglihatan; seorang pahlawan keluar dari rahangnya.", facts: () => [['carved', "pada bahagian bawah"], ["24 dan 25", "British Museum"]] },
  fill: { text: "Teres dalam keratan rentas: batu besar di tapak, kerikil, pasir, dan tanah atas untuk menanam. Lapisan ini mengalirkan hujan ke bawah tanah.", facts: () => [['underground', `sehingga ${M.MACHU.under}% kerja`]] },
  rain: { text: "Hujan: lebat pada musim hujan. Ia meresap melalui timbusan teres dan mengalir keluar di tapak, supaya cerun tidak runtuh.", facts: () => [['altitude', `kira-kira ${M.MACHU.alt.toLocaleString('en-US')} m`]] },
  bag: { text: "Beg bandolier: kantung pada tali lebar, dipakai di satu bahu dan melintang badan, bermanik sepenuhnya. Dipakai oleh lelaki dalam upacara, sebagai tanda kedudukan.", facts: () => [['date', work(163).date], ['medium', work(163).medium]] },
  beads: { text: "Manik biji kaca, daripada perdagangan Eropah, menggantikan duri landak yang diwarnakan: bahan import yang kini dianggap tradisional.", facts: s => [['sewn', `${Math.round(M.beadU(M.U(s, 'bag')) * M.BAG.beads)} daripada ${M.BAG.beads} (dalam rajah)`]] },
  sundance: { text: "Sun Dance di tengah: penari mengelilingi tiang tengah, seekor helang di atasnya. Kerajaan AS menindas upacara itu semasa kulit itu dilukis.", facts: () => [['artist', "Cotsiogo (Cadzi Cody)"], ['date', work(165).date]] },
  hunt: { text: "Perburuan kerbau di sekeliling tepi: penunggang kuda, yang dibawa oleh orang Sepanyol, mengejar bison yang hampir pupus pada 1880-an.", facts: () => [['riders', `${M.HIDE.riders} (dalam rajah)`]] },
  quetzal: { text: `Kipas luar: ratusan bulu ekor panjang quetzal jantan, bahan paling berharga yang diketahui Mexica. Hiasan kepala itu setinggi ${HD.h} cm, selebar ${HD.w} cm.`, facts: () => [['height', `${HD.h} cm`], ['width', `${HD.w} cm`]] },
  cotinga: { text: "Di dalam kipas: jalur bulu cotinga biru, bulu spoonbill dan cuckoo, dan lebih seribu plak emas, pada rangka kayu dan gentian.", facts: () => [["dihasilkan oleh", "amanteca (tukang bulu)"]] },
  inka: { text: `Dinding Inka Qorikancha: blok andesit yang dipasang tanpa mortar, dinding melengkung kini di bawah apsis gereja. Ia tetap berdiri semasa gempa bumi ${CU.quakes.join(' and ')}.`, facts: s => [['year', M.fmtYear(M.cuscoYear(M.U(s, 'cusco')))]] },
  convent: { text: `Santo Domingo, biara Dominican yang dibina di atas kuil Inka, ${CU.convent.join('–')}. Rosak pada ${CU.quakes[0]} dan sekali lagi pada ${CU.quakes[1]}.`, facts: () => [['built', CU.convent.join('–')]] },
  saqsa: { text: "Saqsa Waman, di atas Cusco: tiga tingkat dinding berliku-liku daripada batu besar yang dipasang rapat, sebahagiannya lebih daripada 100 tan.", facts: () => [['tiers', '3']] },
  cob: { text: "Tongkol jagung daripada logam kepingan nipis di antara daun kelobot logam yang bergerigi. Para pencatat sejarah menerangkan tanaman jagung logam saiz sebenar dalam taman emas dan perak Qorikancha.", facts: () => [['date', work(160).date], ['medium', work(160).medium]] },
  kernels: { text: "Bijinya, ditimbulkan secara repoussé: ditempa dari belakang kepingan supaya membengkak di hadapan.", facts: s => [['raised', `${Math.round(M.raiseU(M.U(s, 'maize')) * M.MAIZE.rows * M.MAIZE.per)} daripada ${M.MAIZE.rows * M.MAIZE.per} (dalam rajah)`]] },
  punch: { text: "Penebuk, dipukul dengan tukul dari dalam kepingan: repoussé bekerja dari belakang.", facts: () => [['technique', 'repoussé']] },
  toqapu: { text: `T’oqapu: petak kecil, masing-masing corak geometri; tunik ini dipenuhi dengannya. ${M.TUNIC.h} × ${M.TUNIC.w} cm, lungsin kapas, pakan gentian camelid.`, facts: () => [['size', `${M.TUNIC.h} × ${M.TUNIC.w} cm`]] },
  neck: { text: "Belahan leher: tunik ialah sehelai kain, dilipat di bahu dan dijahit di sisi, dengan bukaan untuk lengan.", facts: () => [['woven', "sebagai satu keping"]] },
  coils: { text: "Gelung tanah liat, digulung dengan tangan dan dibina menjadi periuk: tanpa roda tembikar.", facts: () => [['coils', `${M.POT.coils} (dalam rajah)`]] },
  polished: { text: "Badan yang digilap: disadur slip dan digilap dengan batu. Selepas pembakaran tertutup ia hitam berkilat.", facts: s => [['stage', M.stageOf(M.U(s, 'pot')).name]] },
  matte: { text: "Corak, dilukis oleh Julian di atas kilauan dengan slip matt: hitam kusam berbanding kilauan selepas pembakaran.", facts: () => [["dilukis oleh", "Julian Martínez"]] },
  fire: { text: "Pembakaran tertutup: tahi haiwan kering ditimbun di atas periuk memutuskan udara; asap menghitamkan tanah liat.", facts: () => [['firing', "penurunan (tiada udara)"]] },
  ...Object.fromEntries(Array.from({ length: TP.phases }, (_, i) => [`phase${i + 1}`, { text: `Fasa pembinaan ${i + 1} daripada ${TP.phases}: ${i === TP.phases - 1 ? "yang terakhir, kuil yang dilihat oleh orang Sepanyol" : "tertimbus di dalam yang seterusnya, masing-masing piramid kembar yang lebih besar"}.`, facts: () => [['phase', `${i + 1} of ${TP.phases}`]] }])),
  huitz: { text: "Kuil Huitzilopochtli, di selatan: dewa pelindung Mexica bagi matahari dan perang, dilahirkan di Coatepec, Gunung Ular.", facts: () => [['side', 'south'], ['mountain', "Coatepec"]] },
  tlaloc: { text: "Kuil Tlaloc, di utara: dewa hujan dan pertanian; Gunung Rezeki.", facts: () => [['side', 'north'], ['mountain', "Tonacatepetl"]] },
  coyol: { text: `Batu Coyolxauhqui: dewi bulan, dipotong-potong oleh Huitzilopochtli, di kaki tangganya. Ditemui oleh pekerja elektrik pada ${TP.found}.`, facts: () => [['found', `${TP.found}`], ['medium', "batu gunung berapi"]] },
  face: { text: "Muka dalam: nenek moyang manusia, terdedah apabila makhluk luar terbuka, seperti dalam kisah asal usul keluarga.", facts: s => [['mask', M.openU(M.U(s, 'mask')) > 0.5 ? 'open' : 'closed']] },
  outer: { text: "Topeng luar: kayu berukir dan berlukis, kepala makhluk dalam dua belahan yang terayun terpisah.", facts: () => [['medium', work(164).medium]] },
  strings: { text: "Tali: ditarik oleh penari, pada cahaya api, untuk membuka topeng pada kemuncak tarian.", facts: () => [["potlatch diharamkan", `${M.POTLATCH.ban}–${M.POTLATCH.lifted}`]] },
  temple: { text: "Kuil Lama: huruf U pelantar batu yang terbuka ke timur mengelilingi plaza bulat tenggelam, bahagian dalamnya berongga seperti sarang lebah dengan galeri.", facts: () => [['altitude', `kira-kira ${M.CHAVIN.alt.toLocaleString('en-US')} m`]] },
  lanzon: { text: `Lanzón: batang granit setinggi kira-kira ${M.CHAVIN.lanzon} m tempat dua galeri bersilang, diukir dengan makhluk bertaring, satu tangan ke atas, satu ke bawah.`, facts: () => [['height', `kira-kira ${M.CHAVIN.lanzon} m`], ['stone', 'granite']] },
  path: { text: "Jalan masuk: dari plaza yang terang ke dalam galeri sempit, gelap dan berliku, untuk bersemuka dengan tuhan.", facts: s => [['walked', `${Math.round(100 * M.walkU(M.U(s, 'chavin')))}%`]] },
  serpent: { text: `Great Serpent Mound: patung tanah berbentuk ular kira-kira ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) panjang, kira-kira 3 ft tinggi, ekor bergelung dan bentuk bujur pada kepala.`, facts: () => [['length', `kira-kira ${SP.m} m`], ['dates', "1070 CE, atau kira-kira 300 BCE"]] },
  sunset: { text: `Matahari terbenam solstis musim panas, kira-kira ${Math.round(M.sunsetAz)}° dari utara pada latitud ini: arah yang dihalakan kepala.`, facts: () => [['bearing', `kira-kira ${Math.round(M.sunsetAz)}°`]] },
};
