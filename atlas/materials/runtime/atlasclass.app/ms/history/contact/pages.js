// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const S = M.SOC, L = M.LABOR, H = M.HEMI, n = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const mex = y => M.MEXPOP.find(r => r[0] === y)[1];

export const PAGES = [
  {
    kicker: "Tempoh 1", title: "Pertemuan dan penaklukan", sub: `${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">Pada ${M.PERIOD.from} Amerika menjadi tempat tinggal berpuluh juta orang, dalam masyarakat yang sepelbagai mana-mana di bumi. Menjelang ${M.PERIOD.to}, ketika orang Inggeris mengasaskan Jamestown, Sepanyol memerintah sebuah empayar dari Mexico hingga Chile, Portugal menguasai pantai Brazil, dan penduduk Asli telah merosot teruk.</p>
      <p>Tempoh ini mempunyai dua idea besar. Pertama, bangsa Asli telah merebak merentas Amerika Utara selama ribuan tahun dan membina <b>masyarakat yang tersendiri dan semakin kompleks</b> dengan menyesuaikan diri dengan, dan mengubah, persekitaran mereka. Kedua, <b>pengembangan Eropah di seberang laut</b> selepas 1492 mempertemukan orang Eropah, Asli Amerika dan Afrika, mencetuskan <b>Pertukaran Columbus</b> tumbuhan, haiwan dan penyakit, dan menghasilkan sistem sosial dan ekonomi baharu yang dibina atas tenaga kerja paksaan.</p>
      <p><b>Eropah pada 1491</b> sedang berpaling ke luar. Renaissance telah menghidupkan semula ilmu dan perdagangan; mesin cetak menyebarkan peta dan catatan perjalanan. Monarki baharu sedang mengumpul kuasa: Ferdinand dari Aragon dan Isabella dari Castile telah menyatukan kerajaan mereka melalui perkahwinan pada 1469 dan menamatkan <b>Reconquista</b>, penawanan semula Iberia oleh orang Kristian, apabila Granada jatuh pada ${ev("Columbus")}. Orang Turki Uthmaniyah, yang telah menawan Constantinople pada 1453, dan pedagang Venice menguasai laluan yang membawa rempah dan sutera Asia ke barat, maka kerajaan Atlantik mencari jalan mengelilingi mereka melalui laut.</p>
      <p><b>Afrika Barat dan Tengah</b> mempunyai kerajaan dan empayar sendiri: Songhai di Niger, dengan Timbuktu sebagai pusat ilmu Islam; Benin; dan Kongo, yang rajanya dibaptiskan sebagai Kristian pada 1491. Emas, garam dan tawanan bergerak ke utara merentas Sahara. Portugal telah berdagang di pantai Afrika selama setengah abad.</p>
      <p>Rajah itu ialah dunia Atlantik ketika tempoh ini berjalan, tahun demi tahun: <span style="color:var(--red)">merah</span> di tempat Sepanyol memerintah, <span style="color:var(--blue)">biru</span> Portugal, kelabu pesaing yang masih di tanah air, dan armada yang menyertai mereka. Garis gelap ialah garis perjanjian ${M.TORDESILLAS.y}; pin timbul di bandar, kubu dan ibu negeri ketika ia diasaskan atau ditawan.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>1.2</td><td>Masyarakat Asli Amerika sebelum pertemuan</td></tr>
        <tr><td>1.3</td><td>Penjelajahan Eropah di Amerika</td></tr>
        <tr><td>1.4</td><td>Pertukaran Columbus, penjelajahan dan penaklukan Sepanyol</td></tr>
        <tr><td>1.5</td><td>Tenaga kerja, perhambaan dan kasta dalam sistem jajahan Sepanyol</td></tr>
        <tr><td>1.6</td><td>Interaksi budaya antara orang Eropah, Asli Amerika dan Afrika</td></tr>
        <tr><td>1.7</td><td>Perbandingan dalam Tempoh 1</td></tr>
      </table>
      <p>Tempoh 1 ialah kira-kira 4–6% daripada peperiksaan AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 78 }, lit: 'spain', look: { voy: 0 }, scene: 'atl',
    fig: "Dunia Atlantik, 1491–1607",
  },
  {
    kicker: '1.2', title: "Masyarakat Asli Amerika sebelum pertemuan", sub: "menyesuaikan diri dengan pelbagai persekitaran",
    body: `
      <p class="lede">Orang Amerika pertama datang dari Asia, merentasi jambatan darat Beringia atau menyusuri pantai Pasifik, sekurang-kurangnya 15,000 tahun lalu dan mungkin lebih 20,000. Sepanjang ribuan tahun berikutnya keturunan mereka merebak merentas dua benua dan menyesuaikan diri dengan setiap persekitaran di dalamnya.</p>
      <p><b>Jagung</b> ialah perubahan besar. Petani di barat daya Mexico menjinakkannya daripada rumput liar, teosinte, kira-kira 9,000 tahun lalu. Ia merebak ke utara, sampai ke Barat Daya kira-kira ${-M.MAIZE[2].d0} SM dan Hutan Timur kira-kira ${-M.MAIZE[3].d0} SM, walaupun ia menjadi makanan ruji di sana hanya selepas kira-kira ${M.MAIZE_STAPLE} TM. Di mana jagung tumbuh ia menyokong <b>pembangunan ekonomi, penempatan, pengairan maju dan kepelbagaian sosial</b>: bandar, paderi dan ketua, perdagangan, dan lebihan untuk menyara mereka.</p>
      <p>Di Mesoamerica dan Andes ia menyara empayar. <b>Mexica (Aztec)</b> memerintah Mexico tengah dari <b>Tenochtitlan</b>, sebuah bandar tasik yang mungkin berpenduduk ${S.aztec.pop} orang (anggaran berbeza-beza), dan memungut <b>ufti</b> daripada bangsa yang ditakluki. <b>Inca</b> memerintah Andes dari Cuzco melalui rangkaian jalan, gudang dan khidmat tenaga kerja.</p>
      <table class="data">
        <tr><th>wilayah</th><th>cara hidup</th><th>contoh</th></tr>
        <tr><td>Barat Daya</td><td>jagung dengan pengairan; bandar daripada adobe dan batu</td><td>Terusan Hohokam; Puebloan Purba di Chaco Canyon (${S.pueblo.from}–${S.pueblo.to}); bangsa Pueblo</td></tr>
        <tr><td>Great Basin, Dataran Besar</td><td>tanah kering dan padang rumput: kebanyakannya memburu dan mengumpul secara berpindah-randah</td><td>Shoshone; bangsa Dataran memburu bison dengan berjalan kaki</td></tr>
        <tr><td>Timur Laut, lembah Mississippi, pantai Atlantik</td><td>pertanian dan pemburuan campuran; perkampungan tetap</td><td>Cahokia Mississippian; Haudenosaunee (Iroquois); bangsa Algonquian pantai</td></tr>
        <tr><td>Barat Laut, California</td><td>memburu, menangkap ikan dan mengumpul; bandar menetap di tempat laut dan sungai kaya</td><td>Chinook; Chumash</td></tr>
      </table>
      <p><b>Cahokia</b>, berhampiran St. Louis kini, ialah bandar terbesar di utara Mexico: ${S.cahokia.pop} orang pada kemuncaknya (anggaran UNESCO), ${S.cahokia.peak} TM, mengelilingi busut platform tanah; Monks Mound menjulang kira-kira ${S.cahokia.mound} meter. Di Timur Laut <b>Haudenosaunee</b>, Lima Bangsa (${S.iroquois.nations.join(', ')}), tinggal di <b>rumah panjang</b> kulit kayu dan menanam “tiga beradik,” jagung, kacang dan labu. Wanita bertani dan memiliki ladang; keturunan melalui ibu (<b>matrilineal</b>); ibu klan memilih lelaki yang duduk sebagai <b>sachem</b> dalam majlis. Tradisi lisan menyatakan <b>Peacemaker</b> dan <b>Hiawatha</b> sebagai pengasas Undang-undang Keamanan Besar konfederasi itu; tarikh penubuhannya dipertikaikan, ${S.iroquois.founded}.</p>
      <p>Di pantai Barat Laut, salmon dan cedar menyokong perkampungan besar rumah papan, masyarakat berperingkat dan <b>potlatch</b>, kenduri tempat pemimpin memperoleh status dengan memberikan barangan. Di seluruh benua, kebanyakan bangsa ialah <b>animis</b>, melihat kuasa rohani dalam alam semula jadi, dan perdagangan jarak jauh membawa kuprum, kerang, obsidian dan idea antara wilayah.</p>
      <p>Rajah itu bergerak dari ${M.yearText(M.NA.y0)} hingga ${M.NA.y1}: pertanian jagung (<span style="color:var(--red)">merah</span>) merebak ke utara, bangsa pemburu dan pengumpul (<span style="color:var(--blue)">biru</span>) menguasai selebihnya.</p>`,
    cam: { target: [ST.na + 0.3, 0, 0.6], az: 0, el: 56, dist: 64 }, lit: 'maize', look: {}, scene: 'na',
    fig: "Amerika Utara sebelum pertemuan",
  },
  {
    kicker: '1.3', title: "Penjelajahan Eropah di Amerika", sub: "Tuhan, emas dan kemuliaan",
    body: `
      <p class="lede">Negara-negara Eropah menjelajah dan menakluki Amerika kerana tiga sebab: pencarian <b>sumber kekayaan baharu</b>, <b>persaingan ekonomi dan ketenteraan</b> sesama mereka, dan hasrat untuk <b>menyebarkan agama Kristian</b>.</p>
      <p><b>Portugal</b> mendahului. Putera Henry “si Pelayar” (1394–1460) membiayai pelayaran menyusuri pantai Afrika untuk mencari emas, hamba dan laluan laut ke Asia. Kapten Portugal menetap di pulau-pulau Atlantik, membina kubu <b>Elmina</b> di Gold Coast (${L.elmina}), dan bergerak perlahan ke selatan sehingga <b>Bartolomeu Dias</b> mengelilingi Tanjung Harapan (${M.VOY[0].y}). <b>Vasco da Gama</b> belayar mengelilingi Afrika ke India (${ev("da Gama di India")}), membuka laluan laut kepada perdagangan rempah. <b>Pedro Álvares Cabral</b>, dalam pelayaran ke India, mendarat di <b>Brazil</b> (${ev("Cabral, Brazil")}).</p>
      <p><b>Sepanyol</b> mengikuti. Selepas Granada ditawan, Ferdinand dan Isabella menyokong <b>Christopher Columbus</b>, seorang pelayar Genoa, yang mencadangkan untuk sampai ke Asia dengan belayar ke barat. Dia tiba di Bahamas pada 12 Oktober ${ev("Columbus")}, kemudian Cuba dan Hispaniola, dan sehingga akhir empat pelayarannya dia percaya telah menemui pulau-pulau di luar pantai Asia; sebab itu ada “Indies” dan “Indian.” Pada ${ev("Tordesillas")} <b>Perjanjian Tordesillas</b> membahagikan dunia bukan Kristian di sepanjang garisan ${M.TORDESILLAS.leagues} league ke barat Kepulauan Cape Verde: tanah di barat untuk Sepanyol, di timur untuk Portugal. Itulah sebabnya Brazil bertutur bahasa Portugis.</p>
      <p><b>Amerigo Vespucci</b> dari Florence berhujah bahawa tanah-tanah ini ialah “Dunia Baharu,” dan pembuat peta Jerman <b>Martin Waldseemüller</b> menamakannya “America” sempena namanya pada peta ${ev('“America”')}. Balboa menyeberangi Panama ke Pasifik pada 1513; armada Magellan belayar mengelilingi dunia, 1519–1522. England menghantar <b>John Cabot</b> (${ev("Cabot")}) dan Perancis menghantar <b>Jacques Cartier</b> (${ev("Cartier")}) untuk mencari laluan barat laut ke Asia; tiada seorang pun menemuinya, dan tiada negara itu menubuhkan tanah jajahan kekal sebelum 1600-an.</p>
      <p><b>Apa yang memungkinkannya</b>: <b>karavel</b>, kapal kecil yang laju dengan layar lateen (segi tiga) yang boleh berlayar menentang angin; kompas magnet, astrolab dan kuadran untuk mencari latitud; peta yang lebih baik; pengetahuan tentang angin dan arus Atlantik yang diperoleh daripada pelayaran ke pulau; senjata serbuk mesiu; dan mesin cetak, yang menyebarkan berita setiap pelayaran.</p>
      <table class="data">
        <tr><th>pelayaran</th><th>untuk</th><th>hasil</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 76 }, lit: 'columbus', look: { voy: 1 }, scene: 'voy',
    fig: "Pelayaran",
  },
  {
    kicker: '1.4', title: "Pertukaran Columbus, penjelajahan dan penaklukan Sepanyol", sub: "tumbuhan, haiwan, kuman dan empayar",
    body: `
      <p class="lede">Selepas 1492 tumbuhan, haiwan, manusia dan penyakit menyeberangi Atlantik dalam kedua-dua arah: <b>Pertukaran Columbus</b>. Ia mengubah diet, landskap dan penduduk di kedua-dua belah lautan.</p>
      <table class="data">
        <tr><th>ke Amerika</th><th>ke Eropah, Afrika dan Asia</th></tr>
        <tr><td>kuda, lembu, babi, biri-biri, ayam</td><td>jagung, ubi kentang, keledek, ubi kayu</td></tr>
        <tr><td>gandum, padi, tebu, pisang</td><td>tomato, kacang, labu, lada, koko</td></tr>
        <tr><td>cacar, campak, influenza; malaria dan demam kuning dari Afrika</td><td>tembakau; perak dan emas</td></tr>
      </table>
      <p><b>Di Eropah</b>, tanaman Amerika, terutamanya jagung dan ubi kentang, memberi makan lebih ramai orang dan membantu penduduk bertambah; ubi kayu dan jagung melakukan perkara yang sama di Afrika. Emas dan perak Amerika membanjiri Sepanyol dan seterusnya merentas Eropah hingga ke Asia, menaikkan harga dan membantu Eropah beralih daripada <b>feudalisme ke arah kapitalisme</b>. Penambahbaikan kapal dan perdagangan yang lebih tersusun, termasuk <b>syarikat saham bersama</b> yang mengumpulkan wang pelabur, mengubah ekonomi di kedua-dua belah Atlantik.</p>
      <p><b>Di Amerika</b>, ternakan dan tanaman Sepanyol mengubah tanah dan kehidupan penduduknya: lembu dan babi menceroboh ladang orang Asli, dan kuda, yang merebak ke utara selama dua abad berikutnya, akan mengubah kehidupan di Dataran Besar. Yang paling teruk ialah <b>wabak</b>. Orang Asli Amerika tidak mempunyai kekebalan terhadap penyakit Dunia Lama. Cacar sampai ke Hispaniola pada ${M.SMALLPOX.hispaniola} dan ke Tenochtitlan pada ${M.SMALLPOX.mexico}, membunuh jauh mendahului orang Sepanyol sendiri.</p>
      <p><b>Berapa ramai yang mati</b> dipertikaikan, kerana tiada siapa yang mengira. Anggaran untuk seluruh hemisfera pada 1492 berkisar antara ${H.low} juta hingga lebih ${Math.floor(H.high)} juta; sintesis 2019 terhadap 119 anggaran serantau memberikan kira-kira ${H.pop1492} juta (separuh tengah julat ${H.iqr[0]}–${H.iqr[1]} juta) dan sekitar ${H.dead} juta kematian, kira-kira ${pct(H.share)}, menjelang 1600. Bagi Mexico tengah, angka Borah dan Cook jatuh daripada ${mex(1518)} juta pada 1518 kepada ${mex(1605)} juta pada 1605 (graf); sejarawan lain bermula serendah ${M.MEX_RANGE[1519][0]} juta, tetapi setiap anggaran menunjukkan malapetaka.</p>
      <p><b>Penaklukan.</b> <b>Hernán Cortés</b> mendarat di Mexico pada ${ev("Cortés mendarat")} dengan beberapa ratus orang Sepanyol, memenangi puluhan ribu sekutu Asli, terutamanya <b>Tlaxcalan</b>, musuh Mexica, dan menggunakan jurubahasa <b>Malintzin</b> (La Malinche). Moctezuma II menyambutnya; orang Sepanyol dihalau keluar pada 1520, kembali, mengepung kota dan memutuskan bekalan makanan dan airnya, dan <b>Tenochtitlan</b> jatuh pada ${ev("Tenochtitlan jatuh")}, dilemahkan oleh cacar. <b>Francisco Pizarro</b>, dengan kurang 200 orang, menawan pemerintah Inca, Atahualpa, di Cajamarca pada ${ev("Cajamarca")}, dalam sebuah empayar yang sudah berpecah akibat perang saudara dan penyakit. Keluli, senapang dan kuda penting, tetapi <b>sekutu, wabak dan perpecahan orang Asli</b> lebih penting.</p>
      <p>Ekspedisi Sepanyol kemudian bergerak ke utara untuk mencari emas: Ponce de León ke Florida (1513), Hernando de Soto merentasi Tenggara (${ev("de Soto")}–1542), Francisco Vázquez de Coronado menerusi Barat Daya dan ke Dataran (${ev("Coronado")}–1542) mencari “Tujuh Bandar Cíbola,” dan Juan de Oñate ke New Mexico (${ev("Oñate")}).</p>`,
    cam: { target: [ST.ex, 2.3, 0], az: 0, el: 12, dist: 27 }, lit: 'toamericas', look: {}, scene: 'ex',
    fig: "Pertukaran Columbus",
  },
  {
    kicker: '1.5', title: "Tenaga kerja, perhambaan dan kasta dalam sistem jajahan Sepanyol", sub: "encomienda, perdagangan hamba dan casta",
    body: `
      <p class="lede">Empayar Amerika Sepanyol bergantung pada kerja paksa: mulanya orang Asli Amerika, kemudian, semakin banyak, orang Afrika diperhamba. Susunan mengikut kelahiran dan keturunan, sistem casta, mengelaskan semua orang di dalamnya.</p>
      <p><b>Encomienda.</b> Mahkota memberi penakluk dan peneroka (<b>encomendero</b>) hak untuk menuntut <b>ufti dan tenaga kerja</b> daripada orang Asli sesuatu daerah, sebagai balasan melindungi dan mengajar mereka agama Kristian (diformalkan pada ${L.encomienda}). Dalam praktiknya ia bermakna kerja berlebihan di lombong dan ladang, serta penderaan. <b>Undang-undang Burgos</b> (${L.burgos}) cuba mengawal selianya; <b>Undang-undang Baharu</b> (${L.newLaws}) melarang memperhambakan orang Asli dan mengehadkan encomienda, walaupun ditentang hebat oleh peneroka. Draf tenaga kerja menyusul: <b>repartimiento</b> dan, di Peru, <b>mita</b>, yang diadaptasi daripada cukai tenaga kerja Inca, yang dari ${L.mita} menghantar lelaki Asli secara bergilir ke lombong perak <b>Potosí</b> (ditemui ${L.potosi}).</p>
      <p><b>Orang Afrika diperhamba.</b> Apabila penduduk Asli merosot, penjajah Sepanyol dan Portugal berpaling ke Afrika. Pedagang Portugal telah berniaga di pantai Afrika Barat sejak 1440-an, dan ladang gula mereka di Madeira dan São Tomé menjadi model. Mereka bekerjasama dengan pemerintah dan pedagang Afrika yang menahan dan menjual tawanan, selalunya tawanan perang; perhambaan wujud di Afrika Barat, tetapi biasanya bukan status kekal yang diwarisi seperti yang berlaku di Amerika. Orang Afrika diperhamba tiba di Hispaniola dari kira-kira ${L.firstAfricans}; dari ${L.asiento} Mahkota melesenkan penghantaran terus dari Afrika (<b>asiento</b>). Ladang gula Brazil, yang dikerjakan orang Afrika diperhamba, menjadikannya pengeluar gula terkemuka dunia menjelang akhir abad itu. Ini ialah <b>perhambaan chattel</b>: manusia dimiliki sebagai harta, anak-anak mereka dilahirkan diperhamba.</p>
      <table class="data">
        <tr><th>tahun</th><th>orang Afrika diperhamba yang dikapalkan</th></tr>
        ${M.EMBARKED.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1600</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Anggaran SlaveVoyages. Ini baru permulaan: kira-kira 12.5 juta orang dikapalkan keseluruhannya, 1501–1866.)</p>
      <p><b>Sistem casta.</b> Orang Sepanyol menentukan dengan teliti status setiap orang dalam penduduk Eropah, Afrika dan Asli Amerika yang bercampur sejak awal, lebih-lebih lagi kerana kebanyakan penghijrah Sepanyol awal ialah lelaki. Di puncak ialah <b>peninsulares</b>, lahir di Sepanyol; kemudian <b>criollos</b>, keturunan Sepanyol yang lahir di Amerika; kemudian orang berketurunan campuran, <b>mestizos</b> (Sepanyol dan Asli), <b>mulattos</b> (Sepanyol dan Afrika) dan <b>zambos</b> (Afrika dan Asli); kemudian <b>indios</b>, yang membayar ufti; dan di dasar orang Afrika diperhamba. Kedudukan menentukan cukai, pekerjaan, pakaian dan hak undang-undang. Susunannya berbeza mengikut tempat dan masa, dan orang memang berpindah antara kategori, tetapi prinsipnya, status mengikut keturunan, akan kekal.</p>`,
    cam: { target: [ST.labor + 0.9, 2.6, 0], az: 0, el: 12, dist: 37 }, lit: 'casta', look: {}, scene: 'labor',
    fig: "Tenaga kerja dan kasta",
  },
  {
    kicker: '1.6', title: "Interaksi budaya", sub: "Orang Eropah, Asli Amerika dan Afrika",
    body: `
      <p class="lede">Orang Eropah dan Asli Amerika melihat dunia secara berbeza: tentang agama, peranan jantina, keluarga, penggunaan tanah dan kuasa. Setiap pihak cuba memahami pihak lain, selalunya dengan salah, dan masing-masing mengambil daripada pihak lain apa yang dirasakan berguna.</p>
      <table class="data">
        <tr><th></th><th>Orang Eropah</th><th>Asli Amerika (banyak bangsa timur)</th></tr>
        ${M.ROWS.map(r => `<tr><td>${r.name}</td><td>${r.eu}</td><td>${r.na}</td></tr>`).join('')}
      </table>
      <p><b>Salah faham</b> mencorakkan tahun-tahun pertama. Bagi banyak bangsa Asli, pertukaran barangan mengukuhkan hubungan dan tanggungjawabnya; orang Eropah melihatnya sebagai pembelian. Pemberian hak menggunakan tanah ditafsirkan oleh orang Eropah sebagai penjualannya selama-lamanya. Orang Eropah yang melihat wanita bekerja di ladang menganggap lelaki Asli malas; pemerhati Asli pula menganggap hierarki dan penimbunan Eropah pelik.</p>
      <p><b>Pengambilan</b> berlaku dua hala. Bangsa Asli menggunakan alat logam dan cerek, kain, senapang dan, lama-kelamaan, kuda; sebahagian menerima agama Kristian, selalunya mencampurkannya dengan kepercayaan sendiri. Orang Eropah mengambil jagung, tembakau, kano, kasut salji dan lorong Asli, dan bergantung pada pemandu, jurubahasa dan makanan orang Asli.</p>
      <p><b>Penentangan dan diplomasi orang Asli.</b> Apabila orang Eropah mengambil lebih banyak tanah dan tenaga kerja, bangsa Asli mempertahankan <b>kedaulatan</b>, kemakmuran, agama dan cara hidup mereka melalui <b>rundingan dan pakatan</b> (orang Tlaxcalan memilih bersekutu dengan Cortés menentang Mexica) dan melalui <b>perang</b>: pemimpin Taíno, Enriquillo, bertahan di pergunungan Hispaniola dari 1519 hingga perjanjian pada 1533; Acoma Pueblo melawan peneroka Oñate pada 1599 dan dimusnahkan kerananya.</p>
      <p><b>Perdebatan Eropah.</b> Pertemuan itu menimbulkan soalan bagaimana orang bukan Eropah harus dilayan. Orang Sepanyol membacakan kepada bangsa yang ditakluki <b>Requerimiento</b> (1513), tuntutan dalam bahasa Sepanyol agar mereka tunduk kepada Mahkota dan Gereja atau berdepan perang. Rahib Dominican <b>Bartolomé de Las Casas</b>, dahulunya seorang encomendero sendiri, berhujah bahawa Asli Amerika ialah manusia yang rasional dan bebas yang patut dikristiankan dengan cara aman, dan mendokumenkan kekejaman dalam <i>A Short Account of the Destruction of the Indies</i> (ditulis ${M.DEBATE.written}, dicetak ${M.DEBATE.shortAccount}). <b>Juan Ginés de Sepúlveda</b> menjawab, dengan memetik Aristotle, bahawa mereka ialah “hamba semula jadi” yang sah ditakluki Sepanyol. Mereka berdebat di <b>Valladolid</b>, ${M.DEBATE.y0}–${M.DEBATE.y1}; tiada keputusan diberikan. Justifikasi agama, budaya dan, semakin lama semakin, <b>perkauman</b> dikemukakan untuk menundukkan Asli Amerika dan terutamanya orang Afrika.</p>
      <p><b>Orang Afrika</b> menentang perhambaan secara terbuka, melalui pemberontakan dan pelarian (komuniti hamba yang melarikan diri, <b>maroon</b>, terbentuk di Hispaniola dan Panama), dan secara senyap, dengan memperlahankan kerja dan mengekalkan keluarga, bahasa, muzik dan agama mereka.</p>`,
    cam: { target: [ST.views - 0.8, 0, 0.4], az: 0, el: 54, dist: 38 }, lit: 'native', look: {}, scene: 'views',
    fig: "Dua cara melihat",
  },
  {
    kicker: '1.7', title: "Perbandingan dalam Tempoh 1", sub: "bagaimana pertemuan itu kelihatan dari setiap pihak",
    body: `
      <p class="lede">Membandingkan bermaksud menyebut persamaan dan perbezaan serta menerangkan sebabnya. Dalam Tempoh 1 perbandingan yang perlu diketahui ialah antara kuasa Eropah, dan antara pandangan Eropah dengan Asli Amerika terhadap satu sama lain, ketika ia berubah.</p>
      <table class="data">
        <tr><th></th><th>Sepanyol</th><th>Portugal</th><th>Perancis</th><th>England</th></tr>
        <tr><td>matlamat</td><td>emas dan perak, penukaran agama, empayar</td><td>perdagangan Asia, emas dan hamba Afrika, gula</td><td>laluan ke Asia, kemudian ikan dan kulit bulu</td><td>laluan ke Asia, kemudian tanah dan perdagangan</td></tr>
        <tr><td>menjelang ${M.PERIOD.to}</td><td>empayar dari Mexico hingga Chile; St. Augustine (${ev("St. Augustine")}); New Mexico (${ev("Oñate")})</td><td>pantai Brazil; kubu di Afrika dan Asia</td><td>pelayaran Cartier (${ev("Cartier")}–1542); tiada tanah jajahan kekal sehingga Quebec, 1608</td><td>Roanoke gagal (${ev('Roanoke')}, 1587); Jamestown (${ev("Jamestown")})</td></tr>
        <tr><td>tenaga kerja</td><td>encomienda, kemudian draf dan orang Afrika diperhamba</td><td>orang Afrika diperhamba di ladang gula</td><td>rakan dagang orang Asli</td><td>peneroka (kemudian hamba bayaran dan orang Afrika diperhamba)</td></tr>
        <tr><td>dengan bangsa Asli</td><td>penaklukan, penukaran agama, percampuran (casta)</td><td>perhambaan, kemudian tenaga kerja Afrika</td><td>perdagangan dan pakatan</td><td>perdagangan, kemudian perang atas tanah</td></tr>
      </table>
      <p><b>Persamaan.</b> Semuanya digerakkan oleh kekayaan, persaingan dan agama; semuanya bergantung pada pengetahuan dan sekutu orang Asli; semuanya membawa penyakit. <b>Perbezaan</b> datang daripada apa yang ditemui dan diingini oleh setiap pihak. Sepanyol bertemu empayar padat yang membayar ufti dan perak, lalu menakluki dan memerintah bangsa Asli sebagai buruh. Perancis, yang mencari kulit bulu, lebih memerlukan pemburu dan sekutu Asli berbanding tanah. England, yang tiba lewat selepas kekalahan Sepanyol di laut pada ${ev("Armada")} dan dengan rakyat untuk dihantar, mahukan tanah.</p>
      <p><b>Perubahan dari semasa ke semasa.</b> Pandangan Eropah beralih daripada kagum dan harapan kekayaan mudah, melalui penaklukan, kepada perdebatan Valladolid dan susunan casta. Pandangan orang Asli turut berubah: daripada ingin tahu dan harapan perdagangan atau pakatan menentang musuh lama kepada pengiktirafan ancaman, yang dihadapi dengan diplomasi, penyesuaian dan penentangan. Menjelang ${M.PERIOD.to} Atlantik telah menjadi satu dunia, disatukan oleh perdagangan, penaklukan dan perdagangan hamba.</p>
      <p>Rajah itu ialah tempoh ini pada satu jalur: setiap peristiwa muncul apabila tahun mencapainya, peristiwa Sepanyol naik di atas jalur dan peristiwa pihak lain tergantung di bawah, diwarnakan mengikut pelakunya (<span style="color:var(--red)">merah</span> Sepanyol, <span style="color:var(--blue)">biru</span> Portugal, kelabu England dan Perancis, hitam Eropah secara umum); palang pada jalur ialah penaklukan Mexica dan Inca, tahun-tahun encomienda, dan Reformasi.</p>`,
    cam: { target: [ST.time - 1.0, 0.6, 0], az: 0, el: 12, dist: 63 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Tempoh itu pada satu jalur",
  },
];

const ruleFacts = (pow, s) => { const y = M.coverYear(s.c), r = M.RULE.filter(x => x.pow === pow && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];

export const PLATES = {
  spain: { text: "Pemerintahan Sepanyol di Amerika, merebak dari Caribbean ke Mexico (1519–1521), Peru (1532–1533) dan seterusnya. Wilayah dan tarikhnya adalah anggaran: gambaran skematik kawalan, bukan tinjauan.", facts: s => ruleFacts('es', s) },
  portugal: { text: "Portugal: kubu Atlantik dan Afrika dari Ceuta (1415) dan Elmina (1482), serta pantai Brazil di timur garisan Tordesillas.", facts: s => ruleFacts('pt', s) },
  rivals: { text: "England, Perancis dan Belanda: pesaing yang menjelajah tetapi tidak menubuhkan tanah jajahan Amerika yang kekal dalam tempoh ini, sehingga Jamestown pada 1607.", facts: () => [["England", `Cabot ${ev("Cabot")}, Roanoke ${ev('Roanoke')}, Jamestown ${ev("Jamestown")}`], ["Perancis", `Cartier ${ev("Cartier")}`]] },
  tordesillas: { text: `Perjanjian Tordesillas (${M.TORDESILLAS.y}): Sepanyol dan Portugal membahagikan dunia bukan Kristian di sepanjang meridian ${M.TORDESILLAS.leagues} league ke barat Kepulauan Cape Verde, kira-kira 46½° B.`, facts: () => [['west', 'Spain'], ['east', "Portugal (maka Brazil)"]] },
  fleet: { text: "Armada Sepanyol belayar dari Seville ke Veracruz dan pulang melalui Havana dan Arus Teluk, membawa perak; kapal Portugal berulang-alik dari Lisbon ke Afrika dan Brazil.", facts: () => [['Spain', "Seville – Veracruz – Havana"], ['Portugal', "Lisbon – Elmina – Brazil"]] },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, belayar untuk ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  maize: { text: "Tempat jagung ditanam: dijinakkan di barat daya Mexico kira-kira 9,000 tahun lalu, ia merebak ke utara selama ribuan tahun. Wilayah dan tarikh adalah anggaran.", facts: s => [['year', M.yearText(M.naYear(s.c))], ["ditanam di", M.maizeNow(M.naYear(s.c)).join(', ') || '—']] },
  foragers: { text: "Bangsa yang hidup dengan memburu, menangkap ikan dan mengumpul: berpindah-randah di Great Basin dan Dataran, menetap di tempat laut dan sungai kaya, seperti di pantai Barat Laut.", facts: () => [["Great Basin", "pengumpul berpindah-randah"], ["Dataran", "pemburu bison"], ["Barat Laut", "nelayan menetap"]] },
  aztec: { text: "Tenochtitlan, ibu kota Mexica di sebuah pulau di Tasik Texcoco, dengan Templo Mayor di tengahnya. Mexica memerintah sebuah empayar negara kota yang membayar ufti.", facts: () => [['founded', `${S.aztec.founded}`], ['people', S.aztec.pop], ['fell', `${ev("Tenochtitlan jatuh")}`]] },
  pueblo: { text: "Chaco Canyon: rumah besar Puebloan Purba daripada batu, berbilang tingkat, dengan kiva bulat untuk upacara, dihubungkan oleh jalan. Kemarau membantu menamatkannya.", facts: () => [['flourished', `${S.pueblo.from}–${S.pueblo.to} TM`], ['largest', S.pueblo.rooms]] },
  cahokia: { text: "Cahokia, bandar Mississippian terbesar: busut platform tanah mengelilingi plaza, Monks Mound yang terbesar, dengan sebuah bangunan di puncaknya.", facts: () => [['height', `${S.cahokia.peak} CE`], ['people', S.cahokia.pop], ["Monks Mound", `kira-kira ${S.cahokia.mound} m tinggi`]] },
  iroquois: { text: "Perkampungan Haudenosaunee: rumah panjang kulit kayu, setiap satu rumah keluarga berkaitan daripada satu klan, di dalam pagar kayu, di tengah ladang jagung, kacang dan labu.", facts: () => [['nations', S.iroquois.nations.join(', ')], ['descent', "melalui ibu"], ['founded', S.iroquois.founded]] },
  plains: { text: "Dataran Besar: sebelum kuda, orang memburu bison dengan berjalan kaki dan berpindah bersama anjing; sebahagian tinggal di perkampungan pertanian di tepi sungai. Kuda datang bersama orang Sepanyol.", facts: () => [['life', "kebanyakannya berpindah-randah"], ['horses', "selepas pertemuan"]] },
  chinook: { text: "Chinook, di Sungai Columbia hilir: rumah papan daripada cedar, kano korek, salmon, dan perdagangan luas. Masyarakat berperingkat, dengan potlatch.", facts: () => [['food', "salmon, buruan, tumbuhan"], ['homes', "perkampungan tetap"]] },
  places: { text: "Bandar, kubu dan ibu negeri, masing-masing timbul pada tahun ia diasaskan atau ditawan: merah Sepanyol, biru Portugal, kelabu England. Roanoke tenggelam semula: peneroka di sana telah hilang ketika John White kembali pada 1590.", facts: s => { const p = M.placeNow(M.coverYear(s.c)); return [['year', `${Math.round(M.coverYear(s.c))}`], ['latest', p ? `${p.name}, ${p.y}` : '—']]; } },
  natrade: { text: "Perdagangan jarak jauh menyusuri sungai ke Cahokia di kemuncaknya: kuprum dari Tasik Superior, kerang laut dari pantai Teluk, dijadikan perhiasan untuk golongan elit.", facts: () => M.NA_TRADE.map(r => [r.name, `dari kira-kira ${r.y} TM`]) },
  people: { text: "Orang Asli Mexico tengah, satu rajah bagi sejuta menurut anggaran Borah dan Cook: masing-masing tenggelam apabila penduduk jatuh melepasinya.", facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ["rajah tinggal", `${Math.ceil(M.mexPop(y))}`]]; } },
  americas: { text: "Amerika: apa yang tiba (merah) mengubah tanah dan membunuh kebanyakan penduduk.", facts: () => [] },
  oldworld: { text: "Eropah, Afrika dan Asia: apa yang tiba (biru) menyara penduduk yang meningkat.", facts: () => [] },
  toamericas: { text: "Ternakan, tanaman dan kuman Dunia Lama dibawa ke Amerika. Cacar, campak dan influenza bertemu orang yang tiada kekebalan.", facts: s => { const f = M.exInFlight(s.c); return [["sedang menyeberang", f ? f.name : '—'], ["cacar di Mexico", `${M.SMALLPOX.mexico}`]]; } },
  toworld: { text: "Tanaman Amerika dibawa ke Eropah, Afrika dan Asia: jagung dan ubi kentang terutamanya menyara pertumbuhan penduduk.", facts: () => [['staples', "jagung, ubi kentang, ubi kayu"], ['luxuries', "koko, tembakau"]] },
  collapse: { text: "Penduduk Asli Mexico tengah, anggaran Borah dan Cook (yang tertinggi). Anggaran lebih rendah bermula lebih kecil, tetapi semuanya menunjukkan kejatuhan.", facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ['population', `${M.mexPop(y).toFixed(1)} million`], ["hilang menjelang 1605", pct(M.MEX_FALL)]]; } },
  range: { text: "Sebaran anggaran sejarawan (jadual McCaa): untuk 1519 daripada 4.5 juta (Rosenblat) hingga 30 juta (had atas Cook dan Borah); untuk 1595, 1.1 hingga 3.5 juta.", facts: () => [['1519', `${M.MEX_RANGE[1519][0]}–${M.MEX_RANGE[1519][1]} juta`], ['1595', `${M.MEX_RANGE[1595][0]}–${M.MEX_RANGE[1595][1]} juta`]] },
  trade: { text: "Orang Afrika diperhamba yang dikapalkan ke Amerika, mengikut suku abad (anggaran SlaveVoyages). Perdagangan itu berkembang bersama gula Brazil.", facts: s => [["dikapalkan (ditunjukkan)", n(M.embarkedSoFar(s.c))], ['1501–1600', n(M.EMBARKED_SUM)]] },
  casta: { text: "Sistem casta, seperti yang biasa disusun: peninsulares, criollos, mestizos, mulattos dan zambos, indios, orang Afrika diperhamba. Kedudukan menentukan cukai, kerja dan hak; ia berbeza mengikut tempat dan masa.", facts: () => M.CASTA.slice().reverse().map((c, i) => [`${i + 1}`, c.name]) },
  mine: { text: "Cerro Rico di Potosí, di Andes: selama beberapa dekad lombong perak terkaya di dunia, dikerjakan oleh lelaki Asli yang dikerah di bawah mita.", facts: () => [["perak ditemui", `${L.potosi}`], ["mita dianjurkan", `${L.mita}`]] },
  silver: { text: "Perak dihantar ke Seville dalam armada harta karun, dan seterusnya merentas Eropah ke Asia.", facts: () => [] },
  europe: { text: "Cara Eropah: tanah sebagai harta persendirian, satu Tuhan dan misi untuk mengkristiankan, isi rumah patriarki, monarki.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.eu]]; } },
  native: { text: "Cara Asli Amerika, seperti pada banyak bangsa timur (ia sangat berbeza): tanah dipegang untuk kegunaan kaum kerabat, roh dalam alam, wanita sebagai petani, majlis.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.na]]; } },
  exchange: { text: "Setiap pihak mengambil apa yang dirasakan berguna: cerek, kain dan senapang ke satu arah; jagung, tembakau dan kano ke arah yang lain.", facts: () => M.TRADE.map(t => [t.name, t.to === 'na' ? "kepada Asli Amerika" : "kepada orang Eropah"]) },
  timeline: { text: "Tempoh itu pada satu jalur, 1490–1610. Pin: Sepanyol merah, Portugal biru, England dan Perancis kelabu, Eropah secara umum hitam.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
