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
    kicker: "Periode 1", title: "Kontak dan penaklukan", sub: `${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">Pada ${M.PERIOD.from}, Benua Amerika dihuni puluhan juta orang, dalam masyarakat yang seberagam masyarakat mana pun di bumi. Pada ${M.PERIOD.to}, ketika bangsa Inggris mendirikan Jamestown, Spanyol memerintah sebuah kekaisaran dari Meksiko sampai Chili, Portugal menguasai pesisir Brasil, dan penduduk Pribumi telah runtuh.</p>
      <p>Periode ini punya dua gagasan besar. Pertama, bangsa Pribumi telah menyebar ke seluruh Amerika Utara selama ribuan tahun dan membangun <b>masyarakat yang khas dan makin kompleks</b> dengan menyesuaikan diri dengan lingkungan mereka, sekaligus mengubahnya. Kedua, <b>ekspansi Eropa ke seberang lautan</b> setelah 1492 mempertemukan bangsa Eropa, Pribumi Amerika, dan Afrika, memicu <b>Pertukaran Kolumbus</b> berupa tumbuhan, hewan, dan penyakit, serta melahirkan sistem sosial dan ekonomi baru yang bertumpu pada kerja paksa.</p>
      <p><b>Eropa pada 1491</b> sedang memandang ke luar. Renaisans telah menghidupkan kembali ilmu pengetahuan dan perdagangan; mesin cetak menyebarkan peta dan catatan perjalanan. Monarki-monarki baru mengumpulkan kekuasaan: Ferdinand dari Aragon dan Isabella dari Kastila telah menyatukan kerajaan mereka lewat pernikahan pada 1469 dan menuntaskan <b>Reconquista</b>, penaklukan kembali Semenanjung Iberia oleh umat Kristen, ketika Granada jatuh pada ${ev("Kolumbus")}. Bangsa Turki Utsmani, yang merebut Konstantinopel pada 1453, dan para pedagang Venesia menguasai jalur yang membawa rempah-rempah dan sutra Asia ke barat, sehingga kerajaan-kerajaan Atlantik mencari jalan memutar lewat laut.</p>
      <p><b>Afrika Barat dan Tengah</b> punya kerajaan dan kekaisaran sendiri: Songhai di Sungai Niger, dengan Timbuktu sebagai pusat ilmu Islam; Benin; dan Kongo, yang rajanya dibaptis menjadi Kristen pada 1491. Emas, garam, dan para tawanan bergerak ke utara melintasi Sahara. Portugal telah berdagang di pantai Afrika selama setengah abad.</p>
      <p>Gambar ini memperlihatkan dunia Atlantik selagi periode berjalan, tahun demi tahun: <span style="color:var(--red)">merah</span> tempat Spanyol berkuasa, <span style="color:var(--blue)">biru</span> Portugal, abu-abu para pesaing yang masih di negerinya, dan armada yang menghubungkan mereka. Garis gelap adalah garis perjanjian tahun ${M.TORDESILLAS.y}; pin naik di kota, benteng, dan ibu kota ketika didirikan atau direbut.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>1.2</td><td>Masyarakat Pribumi Amerika sebelum kontak</td></tr>
        <tr><td>1.3</td><td>Penjelajahan Eropa di Benua Amerika</td></tr>
        <tr><td>1.4</td><td>Pertukaran Kolumbus, penjelajahan dan penaklukan Spanyol</td></tr>
        <tr><td>1.5</td><td>Kerja, perbudakan, dan kasta dalam sistem kolonial Spanyol</td></tr>
        <tr><td>1.6</td><td>Interaksi budaya antara bangsa Eropa, Pribumi Amerika, dan Afrika</td></tr>
        <tr><td>1.7</td><td>Perbandingan dalam Periode 1</td></tr>
      </table>
      <p>Periode 1 sekitar 4–6% dari ujian AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 78 }, lit: 'spain', look: { voy: 0 }, scene: 'atl',
    fig: "Dunia Atlantik, 1491–1607",
  },
  {
    kicker: '1.2', title: "Masyarakat Pribumi Amerika sebelum kontak", sub: "menyesuaikan diri dengan berbagai lingkungan",
    body: `
      <p class="lede">Orang Amerika pertama datang dari Asia, melintasi jembatan darat Beringia atau menyusuri pesisir Pasifik, setidaknya 15,000 tahun lalu dan mungkin lebih dari 20,000. Selama ribuan tahun berikutnya keturunan mereka menyebar ke dua benua dan beradaptasi dengan setiap lingkungan di sana.</p>
      <p><b>Jagung</b> adalah perubahan besar. Petani di Meksiko barat daya mendomestikasinya dari rumput liar, teosinte, sekitar 9,000 tahun lalu. Jagung menyebar ke utara, mencapai Barat Daya sekitar ${-M.MAIZE[2].d0} SM dan Hutan Timur sekitar ${-M.MAIZE[3].d0} SM, meskipun baru menjadi makanan pokok di sana setelah sekitar ${M.MAIZE_STAPLE} M. Di mana jagung tumbuh, ia menopang <b>perkembangan ekonomi, permukiman, irigasi maju, dan diversifikasi sosial</b>: kota, pendeta dan kepala suku, perdagangan, dan surplus untuk memberi mereka makan.</p>
      <p>Di Mesoamerika dan Andes, jagung menghidupi kekaisaran. <b>Bangsa Mexica (Aztek)</b> memerintah Meksiko tengah dari <b>Tenochtitlan</b>, kota di atas danau dengan mungkin ${S.aztec.pop} penduduk (perkiraan berbeda-beda), dan menarik <b>upeti</b> dari bangsa-bangsa taklukan. <b>Bangsa Inca</b> memerintah Andes dari Cuzco lewat jaringan jalan, lumbung, dan kerja wajib.</p>
      <table class="data">
        <tr><th>wilayah</th><th>cara hidup</th><th>contoh</th></tr>
        <tr><td>Barat Daya</td><td>jagung dengan irigasi; kota dari bata lumpur dan batu</td><td>Kanal Hohokam; Puebloan Leluhur di Chaco Canyon (${S.pueblo.from}–${S.pueblo.to}); bangsa Pueblo</td></tr>
        <tr><td>Great Basin, Dataran Luas</td><td>tanah kering dan padang rumput: sebagian besar berburu dan meramu berpindah-pindah</td><td>Shoshone; bangsa Dataran yang berburu bison dengan berjalan kaki</td></tr>
        <tr><td>Timur Laut, lembah Mississippi, pesisir Atlantik</td><td>pertanian dan perburuan campuran; desa permanen</td><td>Cahokia bangsa Mississippian; Haudenosaunee (Iroquois); bangsa Algonquian pesisir</td></tr>
        <tr><td>Barat Laut, California</td><td>berburu, menangkap ikan, dan meramu; kota menetap di tempat laut dan sungai kaya</td><td>Chinook; Chumash</td></tr>
      </table>
      <p><b>Cahokia</b>, dekat St. Louis masa kini, adalah kota terbesar di utara Meksiko: ${S.cahokia.pop} penduduk pada puncaknya (perkiraan UNESCO), ${S.cahokia.peak} M, dengan gundukan platform tanah yang membulat; Monks Mound menjulang sekitar ${S.cahokia.mound} meter. Di Timur Laut, <b>Haudenosaunee</b>, Lima Bangsa (${S.iroquois.nations.join(', ')}), tinggal di <b>rumah panjang</b> dari kulit kayu dan menanam “tiga bersaudari,” jagung, kacang, dan labu. Perempuan bertani dan memiliki ladang; garis keturunan lewat ibu (<b>matrilineal</b>); para ibu klan memilih laki-laki yang duduk sebagai <b>sachem</b> di dewan. Tradisi lisan menyebut <b>Peacemaker</b> dan <b>Hiawatha</b> sebagai pencetus Hukum Perdamaian Agung konfederasi itu; tanggal pendiriannya diperdebatkan, ${S.iroquois.founded}.</p>
      <p>Di pesisir Barat Laut, ikan salmon dan pohon cedar menopang desa-desa besar berumah papan, masyarakat berjenjang, dan <b>potlatch</b>, pesta tempat para pemimpin memperoleh kedudukan dengan membagikan harta. Di seluruh benua, sebagian besar bangsa adalah <b>animis</b>, yang melihat kekuatan rohani di alam, dan perdagangan jarak jauh membawa tembaga, kerang, obsidian, dan gagasan antarwilayah.</p>
      <p>Gambar ini berjalan dari ${M.yearText(M.NA.y0)} sampai ${M.NA.y1}: pertanian jagung (<span style="color:var(--red)">merah</span>) menyebar ke utara, bangsa pemburu dan peramu (<span style="color:var(--blue)">biru</span>) menguasai sisanya.</p>`,
    cam: { target: [ST.na + 0.3, 0, 0.6], az: 0, el: 56, dist: 64 }, lit: 'maize', look: {}, scene: 'na',
    fig: "Amerika Utara sebelum kontak",
  },
  {
    kicker: '1.3', title: "Penjelajahan Eropa di Benua Amerika", sub: "Tuhan, emas, dan kejayaan",
    body: `
      <p class="lede">Negara-negara Eropa menjelajah dan menaklukkan di Benua Amerika karena tiga alasan: mencari <b>sumber kekayaan baru</b>, <b>persaingan ekonomi dan militer</b> satu sama lain, dan keinginan <b>menyebarkan agama Kristen</b>.</p>
      <p><b>Portugal</b> memimpin. Pangeran Henry “sang Navigator” (1394–1460) membiayai pelayaran menyusuri pantai Afrika untuk mencari emas, budak, dan jalur laut ke Asia. Kapten-kapten Portugis menduduki pulau-pulau Atlantik, membangun benteng <b>Elmina</b> di Gold Coast (${L.elmina}), dan merayap ke selatan sampai <b>Bartolomeu Dias</b> mengitari Tanjung Harapan (${M.VOY[0].y}). <b>Vasco da Gama</b> berlayar mengitari Afrika sampai India (${ev("da Gama di India")}), membuka jalur laut ke perdagangan rempah-rempah. <b>Pedro Álvares Cabral</b>, yang menuju India, mendarat di <b>Brasil</b> (${ev("Cabral, Brasil")}).</p>
      <p><b>Spanyol</b> menyusul. Setelah Granada direbut, Ferdinand dan Isabella mendukung <b>Christopher Columbus</b>, navigator asal Genoa, yang mengusulkan mencapai Asia dengan berlayar ke barat. Ia tiba di Bahama pada 12 Oktober ${ev("Kolumbus")}, lalu Kuba dan Hispaniola, dan sampai akhir empat pelayarannya percaya bahwa ia telah menemukan pulau-pulau di lepas pantai Asia; dari situlah sebutan “Indies” dan “Indian.” Pada ${ev("Tordesillas")}, <b>Perjanjian Tordesillas</b> membagi dunia non-Kristen menurut sebuah garis ${M.TORDESILLAS.leagues} league di sebelah barat Kepulauan Tanjung Verde: tanah di barat untuk Spanyol, di timur untuk Portugal. Itulah sebabnya Brasil berbahasa Portugis.</p>
      <p><b>Amerigo Vespucci</b> dari Florence berpendapat bahwa tanah-tanah ini adalah “Dunia Baru,” dan kartografer Jerman <b>Martin Waldseemüller</b> menamainya “America” sesuai namanya pada petanya tahun ${ev('“America”')}. Balboa melintasi Panama ke Pasifik pada 1513; armada Magellan berlayar mengelilingi dunia, 1519–1522. Inggris mengirim <b>John Cabot</b> (${ev("Cabot")}) dan Prancis mengirim <b>Jacques Cartier</b> (${ev("Cartier")}) untuk mencari jalur barat laut ke Asia; tak seorang pun menemukannya, dan tak satu pun negara itu mendirikan koloni yang bertahan sebelum 1600-an.</p>
      <p><b>Apa yang memungkinkannya</b>: <b>karavel</b>, kapal kecil yang cepat dengan layar lateen (segitiga) yang bisa berlayar melawan angin; kompas magnetik, astrolab, dan kuadran untuk menentukan garis lintang; peta yang lebih baik; pengetahuan tentang angin dan arus Atlantik yang diperoleh dari pelayaran antarpulau; senjata mesiu; dan mesin cetak, yang menyebarkan kabar setiap pelayaran.</p>
      <table class="data">
        <tr><th>pelayaran</th><th>untuk</th><th>hasil</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 76 }, lit: 'columbus', look: { voy: 1 }, scene: 'voy',
    fig: "Pelayaran-pelayaran",
  },
  {
    kicker: '1.4', title: "Pertukaran Kolumbus, penjelajahan dan penaklukan Spanyol", sub: "tumbuhan, hewan, kuman, dan kekaisaran",
    body: `
      <p class="lede">Setelah 1492, tumbuhan, hewan, manusia, dan penyakit menyeberangi Atlantik ke dua arah: <b>Pertukaran Kolumbus</b>. Pertukaran ini mengubah pola makan, bentang alam, dan jumlah penduduk di kedua sisi samudra.</p>
      <table class="data">
        <tr><th>ke Benua Amerika</th><th>ke Eropa, Afrika, dan Asia</th></tr>
        <tr><td>kuda, sapi, babi, domba, ayam</td><td>jagung, kentang, ubi jalar, singkong</td></tr>
        <tr><td>gandum, padi, tebu, pisang</td><td>tomat, kacang, labu, cabai, kakao</td></tr>
        <tr><td>cacar, campak, influenza; malaria dan demam kuning dari Afrika</td><td>tembakau; perak dan emas</td></tr>
      </table>
      <p><b>Di Eropa</b>, tanaman Amerika, terutama jagung dan kentang, memberi makan lebih banyak orang dan membantu penduduk bertambah; singkong dan jagung melakukan hal yang sama di Afrika. Emas dan perak Amerika membanjiri Spanyol lalu mengalir ke seluruh Eropa dan Asia, mendorong naiknya harga dan membantu Eropa bergerak dari <b>feodalisme menuju kapitalisme</b>. Perbaikan kapal dan perdagangan yang lebih terorganisasi, termasuk <b>perusahaan saham gabungan</b> yang menghimpun uang para penanam modal, mengubah perekonomian di kedua sisi Atlantik.</p>
      <p><b>Di Benua Amerika</b>, ternak dan tanaman Spanyol mengubah tanah dan kehidupan orang-orang yang tinggal di atasnya: sapi dan babi menyerbu ladang-ladang Pribumi, dan kuda, yang menyebar ke utara selama dua abad berikutnya, akan mengubah kehidupan di Dataran Luas. Yang terburuk adalah <b>wabah</b>. Bangsa Pribumi Amerika tidak punya kekebalan terhadap penyakit Dunia Lama. Cacar tiba di Hispaniola pada ${M.SMALLPOX.hispaniola} dan di Tenochtitlan pada ${M.SMALLPOX.mexico}, membunuh jauh mendahului orang Spanyol sendiri.</p>
      <p><b>Berapa yang meninggal</b> masih diperdebatkan, karena tak seorang pun menghitung. Perkiraan untuk seluruh belahan bumi pada 1492 berkisar dari ${H.low} juta sampai lebih dari ${Math.floor(H.high)} juta; sintesis 2019 atas 119 perkiraan regional memberikan sekitar ${H.pop1492} juta (setengah tengah rentang ${H.iqr[0]}–${H.iqr[1]} juta) dan sekitar ${H.dead} juta kematian, sekitar ${pct(H.share)}, pada 1600. Untuk Meksiko tengah, angka Borah dan Cook turun dari ${mex(1518)} juta pada 1518 menjadi ${mex(1605)} juta pada 1605 (grafik); sejarawan lain memulai dari serendah ${M.MEX_RANGE[1519][0]} juta, tetapi setiap perkiraan menunjukkan bencana.</p>
      <p><b>Penaklukan.</b> <b>Hernán Cortés</b> mendarat di Meksiko pada ${ev("Cortés mendarat")} bersama beberapa ratus orang Spanyol, memperoleh puluhan ribu sekutu Pribumi, terutama <b>bangsa Tlaxcala</b>, musuh bangsa Mexica, dan memakai juru bahasa <b>Malintzin</b> (La Malinche). Moctezuma II menerimanya; orang Spanyol terusir pada 1520, kembali, mengepung kota dan memutus pasokan makanan dan airnya, dan <b>Tenochtitlan</b> jatuh pada ${ev("Tenochtitlan jatuh")}, dilemahkan oleh cacar. <b>Francisco Pizarro</b>, dengan kurang dari 200 orang, menangkap penguasa Inca, Atahualpa, di Cajamarca pada ${ev("Cajamarca")}, di sebuah kekaisaran yang sudah terpecah oleh perang saudara dan penyakit. Baja, senjata api, dan kuda berperan, tetapi <b>sekutu, wabah, dan perpecahan Pribumi</b> berperan lebih besar.</p>
      <p>Ekspedisi-ekspedisi Spanyol kemudian bergerak ke utara untuk mencari emas: Ponce de León ke Florida (1513), Hernando de Soto melintasi Tenggara (${ev("de Soto")}–1542), Francisco Vázquez de Coronado melintasi Barat Daya (${ev("Coronado")}–1542) dan menuju Dataran mencari “Tujuh Kota Cíbola,” dan Juan de Oñate ke New Mexico (${ev("Oñate")}).</p>`,
    cam: { target: [ST.ex, 2.3, 0], az: 0, el: 12, dist: 27 }, lit: 'toamericas', look: {}, scene: 'ex',
    fig: "Pertukaran Kolumbus",
  },
  {
    kicker: '1.5', title: "Kerja, perbudakan, dan kasta dalam sistem kolonial Spanyol", sub: "encomienda, perdagangan budak, dan castas",
    body: `
      <p class="lede">Kekaisaran Spanyol di Amerika berjalan dengan kerja paksa: mula-mula dari bangsa Pribumi Amerika, lalu makin banyak dari orang Afrika yang diperbudak. Pemeringkatan menurut kelahiran dan garis keturunan, sistem casta, menggolongkan semua orang di dalamnya.</p>
      <p><b>Encomienda.</b> Mahkota memberi para penakluk dan pemukim (<b>encomendero</b>) hak menuntut <b>upeti dan tenaga kerja</b> dari penduduk Pribumi suatu distrik, sebagai imbalan melindungi mereka dan mengajarkan agama Kristen (diresmikan pada ${L.encomienda}). Dalam praktiknya ini berarti kerja berlebihan di tambang dan ladang, serta penganiayaan. <b>Hukum Burgos</b> (${L.burgos}) mencoba mengaturnya; <b>Hukum Baru</b> (${L.newLaws}) melarang memperbudak orang Pribumi dan membatasi encomienda, di tengah perlawanan keras para pemukim. Pengerahan tenaga kerja pun menyusul: <b>repartimiento</b> dan, di Peru, <b>mita</b>, yang diadaptasi dari pajak kerja bangsa Inca, yang sejak ${L.mita} mengirim laki-laki Pribumi bergiliran ke tambang perak <b>Potosí</b> (ditemukan ${L.potosi}).</p>
      <p><b>Orang Afrika yang diperbudak.</b> Ketika penduduk Pribumi runtuh, kolonis Spanyol dan Portugis beralih ke Afrika. Pedagang Portugis sudah berdagang di pesisir Afrika Barat sejak 1440-an, dan perkebunan tebu mereka di Madeira dan São Tomé menjadi contohnya. Mereka bermitra dengan penguasa dan pedagang Afrika yang menahan dan menjual tawanan, sering kali tawanan perang; perbudakan di Afrika Barat memang ada, tetapi biasanya bukan status permanen yang diwariskan seperti yang terjadi di Benua Amerika. Orang Afrika yang diperbudak tiba di Hispaniola sejak sekitar ${L.firstAfricans}; sejak ${L.asiento} Mahkota memberi izin pengiriman langsung dari Afrika (<b>asiento</b>). Perkebunan tebu Brasil, yang dikerjakan orang Afrika yang diperbudak, menjadikannya penghasil gula terkemuka di dunia pada akhir abad itu. Ini adalah <b>perbudakan chattel</b>: manusia dimiliki sebagai harta benda, anak-anak mereka lahir sebagai budak.</p>
      <table class="data">
        <tr><th>tahun</th><th>orang Afrika yang diperbudak diberangkatkan</th></tr>
        ${M.EMBARKED.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1600</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Perkiraan SlaveVoyages. Ini baru permulaan: sekitar 12.5 juta orang diberangkatkan secara keseluruhan, 1501–1866.)</p>
      <p><b>Sistem casta.</b> Bangsa Spanyol menetapkan dengan cermat kedudukan setiap orang dalam penduduk yang terdiri dari bangsa Eropa, Afrika, dan Pribumi Amerika yang sejak awal berbaur, terutama karena sebagian besar pendatang Spanyol awal adalah laki-laki. Di puncak ada <b>peninsulares</b>, yang lahir di Spanyol; lalu <b>criollo</b>, keturunan Spanyol yang lahir di Benua Amerika; lalu orang berdarah campuran, <b>mestizo</b> (Spanyol dan Pribumi), <b>mulato</b> (Spanyol dan Afrika), dan <b>zambo</b> (Afrika dan Pribumi); lalu <b>indio</b>, yang membayar upeti; dan di dasar orang Afrika yang diperbudak. Peringkat menentukan pajak, pekerjaan, pakaian, dan hak hukum. Urutannya berbeda menurut tempat dan waktu, dan orang memang berpindah antar kategori, tetapi prinsipnya, kedudukan menurut keturunan, akan bertahan.</p>`,
    cam: { target: [ST.labor + 0.9, 2.6, 0], az: 0, el: 12, dist: 37 }, lit: 'casta', look: {}, scene: 'labor',
    fig: "Kerja dan kasta",
  },
  {
    kicker: '1.6', title: "Interaksi budaya", sub: "Bangsa Eropa, Pribumi Amerika, dan Afrika",
    body: `
      <p class="lede">Bangsa Eropa dan Pribumi Amerika memandang dunia secara berbeda: tentang agama, peran gender, keluarga, pemanfaatan tanah, dan kekuasaan. Masing-masing berusaha memahami pihak lain, sering keliru, dan masing-masing mengambil dari yang lain apa yang dirasa berguna.</p>
      <table class="data">
        <tr><th></th><th>Bangsa Eropa</th><th>Pribumi Amerika (banyak bangsa di timur)</th></tr>
        ${M.ROWS.map(r => `<tr><td>${r.name}</td><td>${r.eu}</td><td>${r.na}</td></tr>`).join('')}
      </table>
      <p><b>Salah paham</b> membentuk tahun-tahun pertama. Bagi banyak bangsa Pribumi, pertukaran barang meneguhkan sebuah hubungan beserta kewajibannya; bangsa Eropa melihatnya sebagai pembelian. Pemberian hak memakai tanah dibaca oleh bangsa Eropa sebagai penjualannya untuk selamanya. Bangsa Eropa yang melihat perempuan bekerja di ladang menilai laki-laki Pribumi malas; pengamat Pribumi menganggap hierarki dan penimbunan harta orang Eropa itu aneh.</p>
      <p><b>Pengambilalihan</b> berjalan dua arah. Bangsa Pribumi memakai perkakas logam dan ketel, kain, senjata api, dan lama-lama kuda; sebagian menerima agama Kristen, sering memadukannya dengan kepercayaan mereka sendiri. Bangsa Eropa mengadopsi jagung, tembakau, kano, sepatu salju, dan jalur-jalur Pribumi, serta bergantung pada pemandu, juru bahasa, dan makanan dari Pribumi.</p>
      <p><b>Perlawanan dan diplomasi Pribumi.</b> Ketika bangsa Eropa mengambil lebih banyak tanah dan tenaga kerja, bangsa Pribumi membela <b>kedaulatan</b>, kemakmuran, agama, dan cara hidup mereka lewat <b>perundingan dan persekutuan</b> (bangsa Tlaxcala memilih bersekutu dengan Cortés melawan bangsa Mexica) dan lewat <b>perang</b>: pemimpin Taíno, Enriquillo, bertahan di pegunungan Hispaniola dari 1519 sampai perjanjian pada 1533; Pueblo Acoma melawan kolonis Oñate pada 1599 dan dihancurkan karenanya.</p>
      <p><b>Perdebatan Eropa.</b> Kontak memunculkan pertanyaan bagaimana bangsa non-Eropa harus diperlakukan. Bangsa Spanyol membacakan kepada bangsa-bangsa taklukan <b>Requerimiento</b> (1513), tuntutan dalam bahasa Spanyol agar mereka tunduk pada Mahkota dan Gereja atau menghadapi perang. Biarawan Dominikan <b>Bartolomé de Las Casas</b>, yang dahulu juga seorang encomendero, berpendapat bahwa Pribumi Amerika adalah manusia rasional dan merdeka yang harus dikristenkan dengan cara damai, dan mendokumentasikan kekejaman dalam <i>A Short Account of the Destruction of the Indies</i> (ditulis ${M.DEBATE.written}, dicetak ${M.DEBATE.shortAccount}). <b>Juan Ginés de Sepúlveda</b> menjawab, dengan mengutip Aristoteles, bahwa mereka adalah “budak alami” yang sah ditaklukkan Spanyol. Mereka memperdebatkannya di <b>Valladolid</b>, ${M.DEBATE.y0}–${M.DEBATE.y1}; tidak ada putusan. Pembenaran religius, budaya, dan makin lama <b>rasial</b> dikemukakan untuk menundukkan Pribumi Amerika dan terutama orang Afrika.</p>
      <p><b>Orang Afrika</b> melawan perbudakan secara terbuka, lewat pemberontakan dan pelarian (komunitas buronan, <b>maroon</b>, terbentuk di Hispaniola dan Panama), dan secara diam-diam, dengan memperlambat kerja dan menjaga keluarga, bahasa, musik, dan agama mereka tetap hidup.</p>`,
    cam: { target: [ST.views - 0.8, 0, 0.4], az: 0, el: 54, dist: 38 }, lit: 'native', look: {}, scene: 'views',
    fig: "Dua cara memandang",
  },
  {
    kicker: '1.7', title: "Perbandingan dalam Periode 1", sub: "bagaimana kontak terlihat dari kedua sisi",
    body: `
      <p class="lede">Membandingkan berarti menyebutkan persamaan dan perbedaan lalu menjelaskan sebabnya. Pada Periode 1, perbandingan yang perlu diketahui adalah antara kekuatan-kekuatan Eropa, dan antara pandangan bangsa Eropa dan Pribumi Amerika tentang satu sama lain, seiring perubahannya.</p>
      <table class="data">
        <tr><th></th><th>Spanyol</th><th>Portugal</th><th>Prancis</th><th>Inggris</th></tr>
        <tr><td>tujuan</td><td>emas dan perak, pertobatan, kekaisaran</td><td>perdagangan Asia, emas dan budak Afrika, gula</td><td>jalur ke Asia, lalu ikan dan bulu</td><td>jalur ke Asia, lalu tanah dan perdagangan</td></tr>
        <tr><td>pada ${M.PERIOD.to}</td><td>kekaisaran dari Meksiko sampai Chili; St. Augustine (${ev("St. Augustine")}); New Mexico (${ev("Oñate")})</td><td>pesisir Brasil; benteng di Afrika dan Asia</td><td>pelayaran Cartier (${ev("Cartier")}–1542); tak ada koloni bertahan sampai Quebec, 1608</td><td>Roanoke gagal (${ev('Roanoke')}, 1587); Jamestown (${ev("Jamestown")})</td></tr>
        <tr><td>tenaga kerja</td><td>encomienda, lalu pengerahan kerja dan orang Afrika yang diperbudak</td><td>orang Afrika yang diperbudak di perkebunan tebu</td><td>mitra dagang Pribumi</td><td>pemukim (kemudian pelayan kontrak dan orang Afrika yang diperbudak)</td></tr>
        <tr><td>dengan bangsa Pribumi</td><td>penaklukan, pertobatan, percampuran (castas)</td><td>perbudakan, lalu tenaga kerja Afrika</td><td>perdagangan dan persekutuan</td><td>perdagangan, lalu perang memperebutkan tanah</td></tr>
      </table>
      <p><b>Persamaan.</b> Semuanya digerakkan oleh kekayaan, persaingan, dan agama; semuanya bergantung pada pengetahuan dan sekutu Pribumi; semuanya membawa penyakit. <b>Perbedaan</b> berasal dari apa yang ditemukan dan diinginkan masing-masing. Spanyol bertemu kekaisaran padat pembayar upeti dan perak, sehingga ia menaklukkan dan memerintah bangsa Pribumi sebagai pekerja. Prancis, yang mencari bulu, lebih membutuhkan pemburu dan sekutu Pribumi daripada tanah. Inggris, yang datang terlambat setelah kekalahan Spanyol di laut pada ${ev("Armada")} dan memiliki orang untuk dikirim, menginginkan tanah.</p>
      <p><b>Perubahan dari waktu ke waktu.</b> Pandangan Eropa bergerak dari takjub dan harapan akan kekayaan mudah, melalui penaklukan, hingga debat Valladolid dan tatanan casta. Pandangan Pribumi juga bergerak: dari rasa ingin tahu dan harapan akan perdagangan atau persekutuan melawan musuh lama, menjadi pengakuan akan ancaman, yang dihadapi dengan diplomasi, adaptasi, dan perlawanan. Pada ${M.PERIOD.to}, Atlantik telah menjadi satu dunia, disatukan oleh perdagangan, penaklukan, dan perdagangan budak.</p>
      <p>Gambar ini memperlihatkan periode ini dalam satu lajur: setiap peristiwa muncul saat tahun mencapainya, peristiwa Spanyol naik di atas lajur dan peristiwa pihak lain menggantung di bawah, diwarnai menurut pelakunya (<span style="color:var(--red)">merah</span> Spanyol, <span style="color:var(--blue)">biru</span> Portugal, abu-abu Inggris dan Prancis, hitam Eropa secara umum); batang pada lajur adalah penaklukan bangsa Mexica dan Inca, tahun-tahun encomienda, dan Reformasi.</p>`,
    cam: { target: [ST.time - 1.0, 0.6, 0], az: 0, el: 12, dist: 63 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Periode dalam satu strip",
  },
];

const ruleFacts = (pow, s) => { const y = M.coverYear(s.c), r = M.RULE.filter(x => x.pow === pow && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];

export const PLATES = {
  spain: { text: "Kekuasaan Spanyol di Benua Amerika, menyebar dari Karibia ke Meksiko (1519–1521), Peru (1532–1533), dan seterusnya. Wilayah dan tanggalnya perkiraan: skema penguasaan, bukan survei.", facts: s => ruleFacts('es', s) },
  portugal: { text: "Portugal: benteng-benteng di Atlantik dan Afrika dari Ceuta (1415) dan Elmina (1482), serta pesisir Brasil di sebelah timur garis Tordesillas.", facts: s => ruleFacts('pt', s) },
  rivals: { text: "Inggris, Prancis, dan Belanda: para pesaing yang menjelajah tetapi tidak mendirikan koloni Amerika yang bertahan pada periode ini, sampai Jamestown pada 1607.", facts: () => [["Inggris", `Cabot ${ev("Cabot")}, Roanoke ${ev('Roanoke')}, Jamestown ${ev("Jamestown")}`], ["Prancis", `Cartier ${ev("Cartier")}`]] },
  tordesillas: { text: `Perjanjian Tordesillas (${M.TORDESILLAS.y}): Spanyol dan Portugal membagi dunia non-Kristen menurut sebuah meridian ${M.TORDESILLAS.leagues} league di sebelah barat Kepulauan Tanjung Verde, sekitar 46½° BB.`, facts: () => [['west', 'Spain'], ['east', "Portugal (maka Brasil)"]] },
  fleet: { text: "Armada Spanyol berlayar dari Sevilla ke Veracruz dan pulang lewat Havana dan Arus Teluk, membawa perak; kapal Portugis berlayar dari Lisboa ke Afrika dan Brasil.", facts: () => [['Spain', "Sevilla – Veracruz – Havana"], ['Portugal', "Lisboa – Elmina – Brasil"]] },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, berlayar untuk ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  maize: { text: "Tempat jagung ditanam: didomestikasi di Meksiko barat daya sekitar 9,000 tahun lalu, jagung menyebar ke utara selama ribuan tahun. Wilayah dan tanggalnya perkiraan.", facts: s => [['year', M.yearText(M.naYear(s.c))], ["ditanam di", M.maizeNow(M.naYear(s.c)).join(', ') || '—']] },
  foragers: { text: "Bangsa yang hidup dari berburu, menangkap ikan, dan meramu: berpindah-pindah di Great Basin dan Dataran, menetap di tempat laut dan sungai kaya, seperti di pesisir Barat Laut.", facts: () => [["Great Basin", "peramu berpindah-pindah"], ["Dataran", "pemburu bison"], ["Barat Laut", "nelayan menetap"]] },
  aztec: { text: "Tenochtitlan, ibu kota Mexica di pulau di Danau Texcoco, dengan Templo Mayor di pusatnya. Bangsa Mexica memerintah kekaisaran negara-kota pembayar upeti.", facts: () => [['founded', `${S.aztec.founded}`], ['people', S.aztec.pop], ['fell', `${ev("Tenochtitlan jatuh")}`]] },
  pueblo: { text: "Chaco Canyon: rumah-rumah besar batu bangsa Puebloan Leluhur, bertingkat banyak, dengan kiva bundar untuk upacara, dihubungkan oleh jalan. Kekeringan ikut mengakhirinya.", facts: () => [['flourished', `${S.pueblo.from}–${S.pueblo.to} M`], ['largest', S.pueblo.rooms]] },
  cahokia: { text: "Cahokia, kota Mississippian terbesar: gundukan platform tanah mengelilingi plaza, Monks Mound yang terbesar, dengan bangunan di puncaknya.", facts: () => [['height', `${S.cahokia.peak} CE`], ['people', S.cahokia.pop], ["Monks Mound", `tinggi sekitar ${S.cahokia.mound} m`]] },
  iroquois: { text: "Desa Haudenosaunee: rumah panjang dari kulit kayu, masing-masing rumah keluarga-keluarga sekerabat dari satu klan, di dalam pagar kayu, di antara ladang jagung, kacang, dan labu.", facts: () => [['nations', S.iroquois.nations.join(', ')], ['descent', "lewat ibu"], ['founded', S.iroquois.founded]] },
  plains: { text: "Dataran Luas: sebelum ada kuda, orang berburu bison dengan berjalan kaki dan berpindah bersama anjing; sebagian tinggal di desa pertanian di sepanjang sungai. Kuda datang bersama bangsa Spanyol.", facts: () => [['life', "sebagian besar berpindah-pindah"], ['horses', "setelah kontak"]] },
  chinook: { text: "Bangsa Chinook, di Sungai Columbia bagian hilir: rumah papan dari cedar, kano lesung, salmon, dan perdagangan luas. Masyarakat berjenjang, dengan potlatch.", facts: () => [['food', "salmon, hewan buruan, tumbuhan"], ['homes', "desa permanen"]] },
  places: { text: "Kota, benteng, dan ibu kota, masing-masing naik pada tahun didirikan atau direbut: merah milik Spanyol, biru milik Portugal, abu-abu milik Inggris. Roanoke tenggelam lagi: para kolonisnya sudah lenyap ketika John White kembali pada 1590.", facts: s => { const p = M.placeNow(M.coverYear(s.c)); return [['year', `${Math.round(M.coverYear(s.c))}`], ['latest', p ? `${p.name}, ${p.y}` : '—']]; } },
  natrade: { text: "Perdagangan jarak jauh lewat sungai ke Cahokia di puncaknya: tembaga dari Danau Superior, kerang laut dari pesisir Teluk, dibuat menjadi perhiasan untuk kaum elite.", facts: () => M.NA_TRADE.map(r => [r.name, `dari sekitar ${r.y} M`]) },
  people: { text: "Penduduk Pribumi Meksiko tengah, satu sosok per juta menurut perkiraan Borah dan Cook: masing-masing tenggelam ketika jumlah penduduk turun melewatinya.", facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ["sosok tersisa", `${Math.ceil(M.mexPop(y))}`]]; } },
  americas: { text: "Benua Amerika: apa yang datang (merah) mengubah tanah dan membunuh sebagian besar penduduknya.", facts: () => [] },
  oldworld: { text: "Eropa, Afrika, dan Asia: apa yang datang (biru) memberi makan penduduk yang bertambah.", facts: () => [] },
  toamericas: { text: "Ternak, tanaman, dan kuman Dunia Lama dibawa ke Benua Amerika. Cacar, campak, dan influenza bertemu orang yang tak punya kekebalan.", facts: s => { const f = M.exInFlight(s.c); return [["menyeberang sekarang", f ? f.name : '—'], ["cacar di Meksiko", `${M.SMALLPOX.mexico}`]]; } },
  toworld: { text: "Tanaman Amerika dibawa ke Eropa, Afrika, dan Asia: jagung dan kentang terutama menopang pertumbuhan penduduk.", facts: () => [['staples', "jagung, kentang, singkong"], ['luxuries', "kakao, tembakau"]] },
  collapse: { text: "Penduduk Pribumi Meksiko tengah, perkiraan Borah dan Cook (yang tertinggi). Perkiraan yang lebih rendah mulai dari angka lebih kecil, tetapi semuanya menunjukkan keruntuhan.", facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ['population', `${M.mexPop(y).toFixed(1)} million`], ["hilang pada 1605", pct(M.MEX_FALL)]]; } },
  range: { text: "Sebaran perkiraan sejarawan (tabel McCaa): untuk 1519 dari 4.5 juta (Rosenblat) sampai 30 juta (batas atas Cook dan Borah); untuk 1595, 1.1 sampai 3.5 juta.", facts: () => [['1519', `${M.MEX_RANGE[1519][0]}–${M.MEX_RANGE[1519][1]} juta`], ['1595', `${M.MEX_RANGE[1595][0]}–${M.MEX_RANGE[1595][1]} juta`]] },
  trade: { text: "Orang Afrika yang diperbudak dan diberangkatkan ke Benua Amerika, per seperempat abad (perkiraan SlaveVoyages). Perdagangan ini tumbuh bersama gula Brasil.", facts: s => [["diberangkatkan (ditampilkan)", n(M.embarkedSoFar(s.c))], ['1501–1600', n(M.EMBARKED_SUM)]] },
  casta: { text: "Sistem casta, seperti biasa diperingkat: peninsulares, criollo, mestizo, mulato dan zambo, indio, orang Afrika yang diperbudak. Peringkat menentukan pajak, pekerjaan, dan hak; berbeda menurut tempat dan waktu.", facts: () => M.CASTA.slice().reverse().map((c, i) => [`${i + 1}`, c.name]) },
  mine: { text: "Cerro Rico di Potosí, Andes: selama puluhan tahun tambang perak terkaya di dunia, dikerjakan laki-laki Pribumi yang dikerahkan lewat mita.", facts: () => [["perak ditemukan", `${L.potosi}`], ["mita diatur", `${L.mita}`]] },
  silver: { text: "Perak dikirim ke Sevilla dengan armada harta karun, lalu melintasi Eropa sampai Asia.", facts: () => [] },
  europe: { text: "Cara Eropa: tanah sebagai milik pribadi, satu Tuhan dan misi mengkristenkan, rumah tangga patriarkal, monarki.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.eu]]; } },
  native: { text: "Cara Pribumi Amerika, seperti pada banyak bangsa di timur (sangat beragam): tanah dikuasai untuk dipakai kerabat, roh-roh di alam, perempuan sebagai petani, dewan.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.na]]; } },
  exchange: { text: "Masing-masing pihak mengambil apa yang dirasa berguna: ketel, kain, dan senjata api ke satu arah; jagung, tembakau, dan kano ke arah lain.", facts: () => M.TRADE.map(t => [t.name, t.to === 'na' ? "ke Pribumi Amerika" : "ke bangsa Eropa"]) },
  timeline: { text: "Periode ini dalam satu lajur, 1490–1610. Pin: Spanyol merah, Portugal biru, Inggris dan Prancis abu-abu, Eropa secara umum hitam.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
