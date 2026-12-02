// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rail = k => M.RAIL[k].km.map(v => `<td>${v == null ? '—' : n(v)}</td>`).join('');
const lvl = k => [1860, 1880, 1900, 1913].map(y => `<td>${M.levelAt(k, y)}</td>`).join('');
const coalRow = r => r.mt.map(v => `<td>${v == null ? '—' : v}</td>`).join('');
const spd = y => M.SPD.find(r => r[0] === y)[1];
const I = M.INVENT;

export const PAGES = [
  {
    kicker: "Unit 6", title: "Industrialisasi dan dampaknya", sub: `sekitar ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Antara ${M.UNIT.from} dan ${M.UNIT.to}, mesin, uap dan batu bara membentuk ulang Eropa. Industri menyebar dari Inggris ke Belgia, Prancis dan negara-negara Jerman, lalu ke timur dan selatan; rel kereta mengikat benua; puluhan juta orang pindah dari desa ke kota; dan orang Eropa berdebat, memilih, berbaris dan berperang tentang seperti apa dunia baru itu seharusnya.</p>
      <p>Unit ini memiliki tiga gagasan besar. Pertama, <b>Revolusi Industri menyebar dari Britania Raya ke benua</b>, tempat negara berperan lebih besar dalam memajukannya, dan <b>revolusi industri kedua</b> setelah sekitar 1870 membawa baja, listrik, bahan kimia dan konsumsi massal. Kedua, industrialisasi <b>mengubah kehidupan sehari-hari</b>: ia menciptakan <b>kelas menengah</b> dan <b>kelas pekerja</b> yang sadar diri, kota-kota padat, dan gagasan baru tentang keluarga, gender dan waktu luang. Ketiga, masyarakat baru bertemu tatanan politik lama. Para pemenang atas Napoleon membangun <b>Konser Eropa</b> untuk membendung revolusi; <b>kaum liberal, radikal, nasionalis, sosialis dan anarkis</b> menantangnya, terutama pada <b>1848</b>; dan pada 1914 pemerintah mengatur pabrik, membangun ulang kota, menyekolahkan anak dan mengasuransikan pekerja.</p>
      <p>Gambar ini adalah penyebaran itu, ${M.IND.from}–${M.IND.to}: ${red('red')} kawasan industri Inggris, ${blue('blue')} kawasan industri benua, masing-masing menyala pada kira-kira dasawarsa ia menjadi pusat industri bermesin, dan dengan tinta beberapa rel kereta pertama dan jalur-jalur utama yang besar. Kawasan digambar menurut letak perkiraan: sebuah skema, bukan survei.</p>
      <table class="data">
        <tr><th>jalur kereta dibuka (km)</th>${M.RAIL_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['gb', 'de', 'fr', 'ah', 'ru', 'it'].map(k => `<tr><td>${M.RAIL[k].name}</td>${rail(k)}</tr>`).join('')}
      </table>
      <p>(Fontana Economic History of Europe, sebagaimana ditabulasikan dalam Internet Modern History Sourcebook.)</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>6.1</td><td>Konteks Industrialisasi serta Asal-Usul dan Dampaknya</td></tr>
        <tr><td>6.2</td><td>Penyebaran Industri di Seluruh Eropa</td></tr>
        <tr><td>6.3</td><td>Industrialisasi Gelombang Kedua dan Dampaknya</td></tr>
        <tr><td>6.4</td><td>Dampak Sosial Industrialisasi</td></tr>
        <tr><td>6.5</td><td>Konser Eropa dan Konservatisme Eropa</td></tr>
        <tr><td>6.6</td><td>Reaksi dan Revolusi</td></tr>
        <tr><td>6.7</td><td>Ideologi Perubahan dan Gerakan Reformasi</td></tr>
        <tr><td>6.8</td><td>Reformasi Sosial Abad ke-19</td></tr>
        <tr><td>6.9</td><td>Tanggapan dan Reformasi Kelembagaan</td></tr>
        <tr><td>6.10</td><td>Sebab-Akibat pada Zaman Industrialisasi</td></tr>
      </table>
      <p>Unit 6 kira-kira ${M.UNIT.share} dari ujian AP.</p>`,
    cam: { target: [ST.ind + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'britain', look: { coal: 0, rev: 0 }, scene: 'ind',
    fig: "Industri dan rel kereta menyebar dari Inggris, 1780–1900",
  },
  {
    kicker: '6.1', title: "Konteks Industrialisasi serta Asal-Usul dan Dampaknya", sub: "mengapa Inggris, mengapa saat itu, dan apa yang menyusul",
    body: `
      <p class="lede">Revolusi Industri adalah peralihan dari alat tangan dan otot, air dan angin ke mesin yang digerakkan uap dan diberi bahan bakar batu bara, dan dari kerja di rumah ke kerja di pabrik. Revolusi itu bermula di Inggris pada akhir 1700-an dan menyebar ke seluruh Eropa pada abad setelah ${M.UNIT.from}.</p>
      <p><b>Apa yang mendahuluinya.</b> Revolusi itu tumbuh dari perubahan-perubahan sebelumnya (Unit 1–4): <b>revolusi perdagangan</b> dan perdagangan seberang laut yang membangun modal dan pasar; <b>revolusi pertanian</b> (enclosure, rotasi tanaman, tanaman baru seperti kentang) yang memberi makan lebih banyak orang dengan lebih sedikit petani; sistem <b>putting-out</b> atau sistem rumahan, tempat para saudagar membayar keluarga desa untuk memintal dan menenun di rumah; dan kebiasaan eksperimen dari Revolusi Ilmiah.</p>
      <p><b>Tekstil lebih dulu.</b> Serangkaian penemuan memekanisasi katun: kelebung terbang Kay (${I.kay}), spinning jenny Hargreaves (sekitar ${I.jenny}), water frame Arkwright (${I.waterframe}) dan pabriknya di Cromford (${I.cromford}), mule Crompton (${I.mule}) dan alat tenun mesin Cartwright (${I.powerloom}). Pemintalan berpindah dari pondok ke pabrik, mula-mula di tepi sungai, lalu di dekat batu bara.</p>
      <p><b>Uap.</b> Mesin Newcomen (${I.newcomen}) memompa air dari tambang tetapi memboroskan bahan bakar, karena satu silindernya didinginkan pada setiap langkah. <b>Kondensor terpisah</b> milik <b>James Watt</b> (dipatenkan ${I.watt}) menjaga silinder tetap panas dan mengurangi batu bara yang dibakar; bersama Matthew Boulton (mitra sejak ${I.boulton}) ia membuat mesin itu bekerja ganda (${I.doubleAct}) dan mampu memutar roda (${I.rotary}), sehingga dapat menggerakkan mesin apa pun, di mana pun batu bara dapat dijangkau. Peleburan dengan kokas oleh Abraham Darby (${I.darby}) dan puddling serta penggilingan oleh Henry Cort (${I.cort}) membuat besi murah.</p>
      <p><b>Dampak.</b> Produksi naik dan harga turun; kota tumbuh di sekitar pabrik dan tambang; kelas pekerja pabrik dan kelas menengah industri muncul; dan ekonomi baru itu memunculkan pertanyaan tentang kerja, upah, perumahan, kesehatan dan kekuasaan politik, yang diikuti oleh sisa unit ini. Industrialisasi tidak merata: pada ${M.LEVEL_YEARS[4]} industri Inggris per kepala lebih dari tiga kali lipat Prancis.</p>
      <table class="data">
        <tr><th>industri per kepala (Inggris 1900 = 100)</th><th>1860</th><th>1880</th><th>1900</th><th>1913</th></tr>
        ${['gb', 'be', 'de', 'fr', 'it', 'ru'].map(k => `<tr><td>${M.LEVEL[k].name}</td>${lvl(k)}</tr>`).join('')}
      </table>
      <p>(Perkiraan Paul Bairoch, 1982.)</p>
      <p>Gambar ini adalah mesin Boulton dan Watt tahun 1780-an, disederhanakan: ${red('red')} uap segar dari boiler mendorong piston, mula-mula dari bawah lalu dari atas; ${blue('blue')} uap bekas ditarik ke <b>kondensor terpisah</b> yang dingin; balok berayun, engkol memutar roda gila, dan sabuk menggerakkan rangka pemintal.</p>`,
    cam: { target: [ST.engine + 0.4, 2.2, 0], az: 0, el: 16, dist: 36 }, lit: 'condenser', look: {}, scene: 'engine',
    fig: "Mesin uap Watt",
  },
  {
    kicker: '6.2', title: "Penyebaran Industri di Seluruh Eropa", sub: "Inggris lebih dulu; benua menyusul, sering dengan bantuan negara",
    body: `
      <p class="lede">Inggris menjadi industri lebih dulu karena sumber daya, uang, tenaga manusia dan politiknya ada bersama-sama. Benua menyusul setelah ${M.UNIT.from}, lebih lambat, dan dengan pemerintah melakukan banyak hal yang dilakukan usaha swasta di Inggris.</p>
      <p><b>Mengapa Inggris.</b> Inggris memiliki <b>batu bara dan bijih besi</b> yang berdekatan satu sama lain dan dekat laut; sungai yang dapat dilayari dan, sejak 1760-an, kanal; pasar dalam negeri yang besar dan terlindungi tanpa pungutan antardaerah; kekaisaran dan angkatan laut yang menjaga pasar seberang laut dan memasok kapas mentah. Inggris memiliki <b>bank</b> dan pasar modal (Bank of England, bank daerah, perseroan saham gabungan), tradisi <b>insinyur dan penemu</b> praktis yang diberi ganjaran paten dan hadiah, serta tenaga kerja yang dibebaskan dari tanah oleh enclosure. <b>Parlemen</b>-nya mewakili kekayaan tanah dan perdagangan, melindungi hak milik dan meloloskan undang-undang yang membangun kanal dan rel kereta; ketika para pengusaha pabrik memperoleh lebih banyak kursi setelah 1832, parlemen mencabut <b>Corn Laws</b> (${M.BRITAIN.cornLaws}), tarif atas gandum impor, sehingga Inggris terbuka bagi perdagangan bebas. <b>Great Exhibition</b> ${M.BRITAIN.exhibition}, di <b>Crystal Palace</b> dari besi dan kaca di Hyde Park, memamerkan keunggulannya, dengan sekitar ${n(M.BRITAIN.exhibitors)} peserta pameran.</p>
      <p><b>Benua.</b> Perang dan blokade menahannya hingga 1815; setelah itu benua meminjam mesin, mekanik dan uang Inggris. <b>Belgia</b>, dengan batu bara dan besi serta negara yang membangun jaringan kereta nasional sejak 1834, menjadi industri lebih dulu. <b>Prancis</b> bergerak lebih bertahap, dengan dukungan pemerintah (undang-undang kereta 1842 membuat negara membangun dasar jalurnya dan perusahaan swasta menjalankan jalur itu) dan gangguan yang lebih kecil terhadap produksi pengrajin dan pedesaan. Negara-negara Jerman membentuk uni bea cukai, <b>Zollverein</b> (${M.GERMANY.zollverein}), yang dipimpin Prusia; ekonom <b>Friedrich List</b> dalam <i>Sistem Nasional</i>-nya (${M.GERMANY.list}) menganjurkan tarif untuk melindungi “industri bayi” dan jaringan kereta nasional. Batu bara dari Ruhr dan Silesia mendorong pertumbuhan pesat setelah 1850.</p>
      <p><b>Ketertinggalan di timur dan selatan.</b> Spanyol, Italia selatan, Balkan, wilayah timur Austria-Hungaria dan Rusia berindustri terlambat: sumber daya mereka lebih sedikit atau sulit dijangkau, transportasi minim, kaum elite pemilik tanah berkuasa, pemerintah lemah atau enggan, dan di Rusia hingga 1861 ada <b>perbudakan tani</b>. Pertanian tetap terbelakang; kelaparan, utang dan lapar tanah berlanjut. Pada “Dasawarsa Lapar” hawar menghancurkan tanaman kentang di seluruh Eropa, dan di <b>Irlandia</b> kelaparan ${M.BRITAIN.ireland[0]}–${M.BRITAIN.ireland[1]} menewaskan sekitar satu juta orang dan mendorong lebih dari satu juta orang ke luar negeri.</p>
      <table class="data">
        <tr><th>batu bara, juta ton per tahun</th>${M.COAL_PERIODS.map(p => `<th>${p}</th>`).join('')}</tr>
        ${M.COAL.map(r => `<tr><td>${r.name}</td>${coalRow(r)}</tr>`).join('')}
      </table>
      <p>(Batu bara dan lignit, rata-rata tahunan; Fontana Economic History of Europe.)</p>
      <p>Gambar ini: produksi batu bara, ${M.COAL_PERIODS[0]} sampai ${M.COAL_PERIODS[4]}, sebagai kolom di peta, ${red('red')} Britania Raya, ${blue('blue')} benua, dengan kawasan industri di bawahnya.</p>`,
    cam: { target: [ST.ind + 0.4, 1.4, 0.6], az: 0, el: 44, dist: 68 }, lit: 'coal', look: { coal: 1, rev: 0 }, scene: 'coal',
    fig: "Produksi batu bara, 1820–1904",
  },
  {
    kicker: '6.3', title: "Industrialisasi Gelombang Kedua dan Dampaknya", sub: "baja, listrik, bahan kimia dan konsumen",
    body: `
      <p class="lede">Dari sekitar 1870 sampai 1914, <b>revolusi industri kedua</b> menyebarkan industri ke lebih banyak wilayah Eropa dan membuatnya lebih besar, lebih ilmiah dan lebih rumit: baja menggantikan besi, listrik dan minyak di samping uap, perusahaan raksasa dan pasar massal.</p>
      <p><b>Teknologi baru.</b> Konverter Henry <b>Bessemer</b> (${M.STEEL.bessemer}) meniupkan udara melalui besi kasar cair untuk membakar karbon, membuat baja dengan cepat dan murah; tungku open-hearth Siemens–Martin (${M.STEEL.openHearth}) dan proses Gilchrist–Thomas (${M.STEEL.thomas}), yang dapat memakai bijih berfosfor seperti bijih Lorraine, menyusul. Baja dipakai untuk rel, kapal, jembatan, balok penyangga dan senjata; pabrik <b>Krupp</b> di Essen (didirikan ${M.GERMANY.krupp}) menjadi salah satu perusahaan terbesar di dunia. <b>Listrik</b> (dinamo, bola lampu, trem dan motor listrik), <b>industri kimia</b> (pewarna, pupuk, obat, bahan peledak), dan <b>mesin pembakaran dalam</b> melahirkan industri-industri baru.</p>
      <table class="data">
        <tr><th>tahun</th><th>penemuan atau titik balik</th></tr>
        ${M.SECOND.map(e => `<tr><td>${e.y}</td><td>${e.what}</td></tr>`).join('')}
      </table>
      <p><b>Ekonomi yang terintegrasi.</b> Rel kereta, kapal uap, telegraf dan telepon mengikat pasar nasional dan membentuk ekonomi yang benar-benar <b>global</b>; gerbong dan kapal berpendingin mengangkut daging, dan kotak es menyimpannya. Mekanisasi dan <b>sistem pabrik</b> menjadi cara utama memproduksi barang pada 1914, dan urbanisasi meningkat.</p>
      <p><b>Mengelola pasar.</b> Kemerosotan panjang harga setelah krisis 1873 membuat siklus bisnis terasa berbahaya. Perusahaan bergabung menjadi <b>kartel</b> dan trust untuk menetapkan harga dan produksi (terutama di Jerman); bank investasi besar membiayai industri; dan pemerintah kembali ke <b>tarif</b>: Jerman pada ${M.GERMANY.tariff}, Prancis pada 1892.</p>
      <p><b>Jerman.</b> Industri Prusia (batu bara, besi, rel kereta, Zollverein) memberinya kekuatan untuk menyatukan Jerman pada ${M.GERMANY.empire} (Unit 7); kekaisaran baru itu lalu berindustri dengan kecepatan tinggi di bawah dukungan pemerintah, dengan kereta api negara, sekolah teknik dan laboratorium penelitian. Pada sekitar 1900 Jerman menghasilkan lebih banyak baja daripada Inggris.</p>
      <table class="data">
        <tr><th>besi kasar, ribu ton per tahun</th>${M.IRON_PERIODS.map(p => `<th>${p}</th>`).join('')}</tr>
        <tr><td>Britania Raya</td>${M.IRON.uk.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>Jerman</td>${M.IRON.de.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>Prancis</td>${M.IRON.fr.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>Rusia</td>${M.IRON.ru.map(v => `<td>${n(v)}</td>`).join('')}</tr>
      </table>
      <p>(Rata-rata tahunan; Fontana Economic History of Europe.)</p>
      <p><b>Konsumen.</b> Produksi massal dan pemasaran massal (iklan, <b>toserba</b> seperti Bon Marché di Paris, katalog pesanan lewat pos) meningkatkan pasokan sekaligus permintaan akan beragam barang konsumsi baru: pakaian jadi, makanan olahan dan kalengan, mesin jahit, sepeda. Panen dan makanan yang lebih baik membantu penduduk bertambah, harapan hidup memanjang dan kematian bayi menurun; pekerja mendapat lebih banyak waktu luang, dan bersamanya perjalanan ke pantai, olahraga profesional dan wisata.</p>
      <p>Gambar ini adalah pabrik baja: konverter meniupkan (${blue('blue')} udara melalui lelehan ${red('red')}, nyala karbon yang terbakar di mulutnya), miring dan menuang; ingot meluncur ke pabrik penggilingan dan keluar sebagai rel.</p>`,
    cam: { target: [ST.steel + 1.0, 2.0, 0], az: 0, el: 20, dist: 46 }, lit: 'converter', look: {}, scene: 'steel',
    fig: "Konverter Bessemer dan pabrik baja",
  },
  {
    kicker: '6.4', title: "Dampak Sosial Industrialisasi", sub: "kelas, kota, keluarga dan waktu luang",
    body: `
      <p class="lede">Industrialisasi menata ulang masyarakat. Ia membagi orang menurut kedudukannya dalam ekonomi, pemilik dan manajer di satu sisi dan pekerja upahan di sisi lain, menjejalkan mereka ke kota, dan mengubah cara keluarga hidup, menikah, bekerja dan bermain.</p>
      <p><b>Kelas-kelas baru.</b> Di Eropa utara dan barat yang terindustrialisasi, pembagian kerja baru melahirkan kelas-kelas yang sadar diri: <b>borjuasi</b> (pemilik pabrik, saudagar, bankir, kaum profesional, dan kelas menengah bawah yang tumbuh dari juru tulis dan pemilik toko) dan <b>proletariat</b>, pekerja upahan yang tidak memiliki alat produksi. Masing-masing membangun identitasnya dalam perkumpulan: kelas menengah dalam klub filantropi, politik dan sosial; pekerja dalam perkumpulan <b>tolong-menolong</b> (friendly societies) dan <b>serikat buruh</b>. Di tempat industri lemah, di selatan dan timur, aristokrat pemilik tanah masih mendominasi hingga abad kedua puluh.</p>
      <p><b>Kota.</b> Penduduk tumbuh pesat: penduduk Britania Raya dari sekitar ${M.POP.gb1801} juta pada 1801 menjadi sekitar ${M.POP.gb1851} juta pada 1851, penduduk Eropa dari sekitar ${M.POP.europe1800} juta menjadi sekitar ${M.POP.europe1850} juta. Pada sensus 1851 sekitar ${M.URBAN1851}% penduduk Inggris dan Wales tinggal di kota, negara pertama yang demikian. Kota tumbuh lebih cepat daripada perumahan, air dan saluran pembuangan: keluarga berjejalan di ruang bawah tanah dan rumah petak, sering satu keluarga satu kamar, berbagi pompa dan jamban; kolera dan tifus menyebar. Friedrich <b>Engels</b> melukiskan permukiman kumuh Manchester dalam <i>The Condition of the Working Class in England</i> (${M.ENGELS.y}). Daerah pedesaan yang ditinggalkan kehilangan tenaga kerja dan komunitasnya melemah.</p>
      <p><b>Kerja.</b> Pabrik memaksakan jam: giliran kerja panjang, denda dan laju mesin. Anak-anak dan perempuan bekerja di pabrik dan tambang, dan Parlemen mulai membatasinya:</p>
      <table class="data">
        <tr><th>undang-undang</th><th>isinya</th></tr>
        <tr><td>Factory Act, ${M.FACTORY_ACT.y}</td><td>tak ada anak di bawah ${M.FACTORY_ACT.minAge} tahun di pabrik tekstil; ${M.FACTORY_ACT.under13} jam sehari untuk usia 9–13, ${M.FACTORY_ACT.under18} untuk 13–18; inspektur digaji</td></tr>
        <tr><td>Mines Act, ${M.MINES_ACT.y}</td><td>tak ada perempuan atau anak perempuan, dan tak ada anak laki-laki di bawah ${M.MINES_ACT.boysUnder} tahun, di bawah tanah</td></tr>
        <tr><td>Ten Hours Act, ${M.TEN_HOURS.y}</td><td>perempuan dan kaum muda di pabrik tekstil dibatasi ${M.TEN_HOURS.hours} jam sehari</td></tr>
      </table>
      <p><b>Keluarga dan gender.</b> Keluarga borjuis berpusat pada <b>keluarga inti</b> dan <b>kultus kerumahtanggaan</b>: “ranah yang terpisah” tempat suami mencari nafkah di dunia publik dan istri mengurus rumah sebagai tempat perlindungan moral serta membesarkan anak (<i>Book of Household Management</i> karya Isabella Beeton, ${M.BEETON}). Perempuan kelas pekerja biasanya harus mencari nafkah juga. Motif ekonomi untuk menikah tetap ada, tetapi cita-cita kelas menengah tentang <b>perkawinan atas dasar kasih sayang</b> menyebar ke kalangan pekerja. Pada akhir abad itu, upah riil yang lebih tinggi, makanan yang lebih baik, undang-undang tentang kerja perempuan dan anak, program kesejahteraan, dan akses yang lebih luas pada <b>pengendalian kelahiran</b> memperbaiki kehidupan kelas pekerja, dan keluarga makin kecil.</p>
      <p><b>Waktu luang</b> makin berpusat pada keluarga dan kelompok kecil, dengan ruang baru untuk menghabiskannya: taman umum, museum, music hall, teater dan gedung opera, klub dan stadion olahraga, pantai yang dicapai dengan kereta wisata, dan toserba.</p>
      <p>Gambar ini adalah satu hari kerja di sebuah kota industri: ${red('red')} buruh pabrik meninggalkan rumah petak menuju pabrik saat bel berbunyi dan pulang setelah dua belas jam; ${blue('blue')} ayah kelas menengah berjalan ke kantornya sementara ibu dan anak-anak tinggal di vila.</p>`,
    cam: { target: [ST.town - 0.4, 1.9, 0], az: 0, el: 24, dist: 46 }, lit: 'tenement', look: {}, scene: 'town',
    fig: "Sehari di kota industri",
  },
  {
    kicker: '6.5', title: "Konser Eropa dan Konservatisme Eropa", sub: "Tatanan Metternich, 1815–1848",
    body: `
      <p class="lede">Setelah Napoleon, para pemenang, Austria, Prusia, Rusia dan Inggris, berusaha memulihkan dan melindungi tatanan lama: raja-raja yang sah, gereja-gereja mapan, dan keseimbangan kekuatan yang dijaga lewat pertemuan bersama. Sistem ini, <b>Konser Eropa</b> (atau Sistem Kongres), bertahan selama satu generasi.</p>
      <p><b>Konservatisme</b> menjadi ideologi yang koheren sebagai reaksi terhadap Revolusi Prancis. <i>Reflections on the Revolution in France</i> (${M.BURKE}) karya <b>Edmund Burke</b> berpendapat bahwa masyarakat adalah kemitraan antara yang telah mati, yang hidup dan yang belum lahir, dan bahwa lembaga warisan menyimpan kebijaksanaan yang tak dapat digantikan rencana abstrak mana pun; reformasi harus perlahan. <b>Joseph de Maistre</b> melangkah lebih jauh, membela takhta dan altar, monarki absolut dan otoritas paus. Kaum konservatif percaya sifat manusia cacat dan tidak dapat disempurnakan, sehingga ketertiban membutuhkan otoritas, tradisi dan agama.</p>
      <p><b>Penyelesaian.</b> Pada <b>Kongres Wina</b> (${M.VIENNA.from}–${M.VIENNA.to}), menteri luar negeri Austria, Pangeran <b>Klemens von Metternich</b>, menteri luar negeri Inggris Castlereagh, Tsar Alexander I dan diplomat Prancis Talleyrand memulihkan Bourbon di Prancis dan Spanyol, mengepung Prancis dengan tetangga yang lebih kuat, dan mengupayakan <b>keseimbangan kekuatan</b>. Rusia, Austria dan Prusia membentuk <b>Aliansi Suci</b> (${M.VIENNA.holy}), berjanji memerintah sebagai raja-raja Kristen; keempat pemenang memperbarui <b>Aliansi Empat</b> (${M.VIENNA.quadruple}) dan sepakat bertemu dalam kongres-kongres. Prancis diterima pada ${M.VIENNA.aix}.</p>
      <p><b>Menekan perubahan.</b> Metternich memakai Konser Eropa melawan gerakan liberal dan nasionalis. <b>Dekret Carlsbad</b> (${M.VIENNA.carlsbad}) menyensor pers dan mengawasi universitas-universitas Konfederasi Jerman. Di <b>Troppau</b> (${M.VIENNA.troppau}) kekuatan-kekuatan timur mengklaim hak untuk campur tangan melawan revolusi di negara lain; tentara Austria menghancurkan revolusi di <b>Napoli</b> dan <b>Piedmont</b> (${M.VIENNA.laibach}), dan pada 1823 tentara Prancis memulihkan kekuasaan absolut Ferdinand VII di <b>Spanyol</b>. Inggris, yang pemerintahan parlementernya tak ingin menjadi polisi Eropa, memisahkan diri dari kongres-kongres setelah Verona (${M.VIENNA.verona}). Raja-raja yang dipulihkan memperkuat gereja-gereja mapan, dan di banyak negara kaum konservatif memegang kekuasaan hingga 1848.</p>
      <p>Gambar ini adalah Eropa, ${M.CONCERT.from}–${M.CONCERT.to}: ${red('red')} kekuatan-kekuatan timur, ${blue('blue')} Inggris, abu-abu Prancis, yang bergabung pada 1818; pin tinta pada kongres-kongres saat bersidang; pawai tentara Austria dan Prancis.</p>`,
    cam: { target: [ST.order + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'austria', look: { coal: 0, rev: 0 }, scene: 'concert',
    fig: "Konser Eropa, 1814–1825",
  },
  {
    kicker: '6.6', title: "Reaksi dan Revolusi", sub: "1820, 1830, 1848, dan reformasi dari atas di Rusia",
    body: `
      <p class="lede">Kaum liberal, nasionalis dan radikal tidak menerima penyelesaian Wina. Tiga gelombang revolusi, pada 1820-an, pada 1830 dan pada 1848, menguji Konser Eropa, dan yang terakhir mematahkannya.</p>
      <p><b>1820-an.</b> Perwira tentara memaksakan konstitusi pada raja Spanyol (1820), Napoli (1820) dan Piedmont (1821), tetapi Austria dan Prancis menumpasnya. <b>Perang Kemerdekaan Yunani</b> (sejak 1821) berhasil, karena Inggris, Prancis dan Rusia, tergerak oleh simpati pada orang Yunani Kristen dan kepentingan mereka sendiri, menghancurkan armada Utsmaniyah–Mesir di Navarino (1827); Yunani merdeka pada 1830. Di Rusia, <b>pemberontakan Dekabris</b> (Desember ${M.RUSSIA.decembrists}), para perwira liberal yang menginginkan konstitusi, dihancurkan pada hari itu juga oleh Nicholas I.</p>
      <p><b>1830.</b> Di Paris <b>Revolusi Juli</b> menggulingkan Charles X, yang mencoba memerintah dengan dekret, dan menjadikan Louis-Philippe “raja warga” yang konstitusional. Orang Belgia memberontak melawan kekuasaan Belanda dan memenangkan kemerdekaan. <b>Pemberontakan Polandia</b> melawan Rusia (1830–1831) dihancurkan, dan Polandia kehilangan konstitusinya.</p>
      <p><b>1848, musim semi bangsa-bangsa.</b> Panen buruk (Dasawarsa Lapar), harga pangan tinggi dan pengangguran bercampur dengan kekecewaan pada tatanan politik. Revolusi pecah di Palermo pada Januari dan di Paris pada Februari (<b>Republik Kedua</b>, dengan hak pilih universal laki-laki), lalu pada Maret di Wina (Metternich melarikan diri), Budapest, Berlin, Milano dan Venesia. <b>Parlemen Frankfurt</b> bersidang untuk menyatukan Jerman di bawah konstitusi. Tetapi kaum revolusioner terpecah, kaum liberal melawan kaum radikal dan pekerja (Hari-Hari Juni di Paris), bangsa melawan bangsa; tentara tetap setia pada raja-raja mereka. Pada akhir 1849 pasukan Austria, Prusia, Rusia dan Prancis telah memulihkan ketertiban hampir di mana-mana. Namun perbudakan tani dihapus di Kekaisaran Austria, Prusia mempertahankan konstitusi, dan <b>Konser Eropa</b> telah runtuh; pada 1850-an kekuatan-kekuatannya saling berperang (Unit 7).</p>
      <p><b>Rusia: reformasi dari atas.</b> Setelah kalah dalam Perang Krimea, <b>Alexander II</b> membebaskan para petani hamba (${M.RUSSIA.emancipation}), membentuk dewan daerah terpilih (zemstvo, ${M.RUSSIA.zemstvos}) dan mereformasi pengadilan serta tentara. Petani yang dibebaskan masih berutang pembayaran penebusan dan tetap terikat pada komune desanya; reformasi itu membangkitkan harapan yang tidak dipenuhinya, dan kaum revolusioner membunuh tsar pada ${M.RUSSIA.assassinated}. Sebagai menteri keuangan (${M.RUSSIA.witteFrom}–${M.RUSSIA.witteTo}), <b>Sergei Witte</b> mendorong industrialisasi yang dipimpin negara, dengan pinjaman asing, tarif dan Kereta Api Trans-Siberia (dimulai ${M.RUSSIA.transSib}). Kekalahan dari Jepang dan pembantaian “Minggu Berdarah” memicu <b>Revolusi ${M.RUSSIA.bloodySunday}</b>; Nicholas II memberi Duma terpilih dalam Manifesto Oktober, dan <b>Peter Stolypin</b> (perdana menteri ${M.RUSSIA.stolypinFrom}–${M.RUSSIA.stolypinTo}) memadukan penindasan dengan reformasi tanah.</p>
      <p>Gambar ini: revolusi 1820–1849 naik dalam ${red('red')} pada bulan-bulannya, gelombang 1848 diperlambat agar minggu-minggunya dapat diikuti, dan berubah ${blue('blue')} saat dihancurkan.</p>`,
    cam: { target: [ST.order + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'revolts', look: { coal: 0, rev: 1 }, scene: 'rev',
    fig: "Revolusi, 1820–1849",
  },
  {
    kicker: '6.7', title: "Ideologi Perubahan dan Gerakan Reformasi", sub: "kaum liberal, radikal, sosialis dan anarkis",
    body: `
      <p class="lede">Kejutan ganda Revolusi Prancis dan Revolusi Industri melahirkan “isme-isme” yang membingkai politik selama satu abad. Masing-masing menjawab dua pertanyaan secara berbeda: siapa yang harus memerintah, dan siapa yang harus memiliki.</p>
      <p><b>Liberalisme</b> menekankan kedaulatan rakyat, hak individu (berbicara, pers, agama, harta), konstitusi dan supremasi hukum, dan dalam ekonomi pasar bebas serta kepentingan diri yang tercerahkan. <b>Utilitarianisme</b> <b>Jeremy Bentham</b> menilai hukum dari apakah menghasilkan “kebahagiaan terbesar bagi jumlah terbesar.” <b>Anti-Corn Law League</b> Manchester (${M.TEXTS.acll}), dipimpin Richard Cobden dan John Bright, berkampanye untuk perdagangan bebas. <b>John Stuart Mill</b> membela kebebasan individu terhadap negara dan mayoritas (<i>On Liberty</i>, ${M.TEXTS.onLiberty}) dan, bersama Harriet Taylor, kesetaraan perempuan (<i>The Subjection of Women</i>, ${M.TEXTS.subjection}). Kaum liberal memperdebatkan sejauh mana partisipasi harus diberikan; sebagian besar ingin hak pilih dibatasi pada laki-laki pemilik harta dan berpendidikan.</p>
      <p><b>Kaum radikal</b> di Inggris dan <b>kaum republik</b> di benua menuntut hak pilih universal laki-laki dan kewarganegaraan penuh tanpa memandang kekayaan. People’s Charter kaum <b>Chartis</b> (${M.TEXTS.charter}) memiliki ${M.TEXTS.charterPoints} butir, di antaranya hak pilih bagi setiap laki-laki, pemungutan suara rahasia dan gaji bagi anggota parlemen; Parlemen menolak petisi massal mereka. Sebagian berpendapat bahwa hak harus diperluas kepada perempuan: <i>The Workers’ Union</i> karya <b>Flora Tristan</b> (${M.TEXTS.tristan}) menyatukan emansipasi pekerja dan perempuan.</p>
      <p><b>Kaum sosialis</b> menyerukan pembagian ulang kekayaan dan sumber daya masyarakat. <b>Sosialis utopis</b> membayangkan komunitas kooperatif: <b>Henri de Saint-Simon</b> masyarakat yang dijalankan ilmuwan dan industrialis untuk kaum termiskin, <b>Charles Fourier</b> “falanks” yang mandiri, <b>Robert Owen</b> kota pabrik teladannya di <b>New Lanark</b>. <b>Karl Marx</b> dan <b>Friedrich Engels</b> menepis mereka sebagai pemimpi dan menawarkan sosialisme “ilmiah”: dalam <i>The Communist Manifesto</i> (${M.TEXTS.manifesto}) dan <i>Capital</i> (${M.TEXTS.capital}) sejarah adalah perjuangan kelas yang digerakkan ekonomi, kapitalisme mengeksploitasi proletariat, dan kaum pekerja akan menggulingkannya, menghapus hak milik pribadi atas alat produksi dan, pada akhirnya, masyarakat tanpa kelas. Kaum Marxis kemudian termasuk <b>Clara Zetkin</b>, pemimpin perempuan sosialis, dan <b>Rosa Luxemburg</b>, kritikus revolusioner terhadap reformisme.</p>
      <p><b>Kaum anarkis</b> berpendapat bahwa semua pemerintahan tidak perlu dan menindas serta harus digulingkan dan diganti dengan kerja sama sukarela. <b>Mikhail Bakunin</b> bertarung melawan Marx untuk menguasai Internasional Pertama; <i>Reflections on Violence</i> (${M.TEXTS.reflections}) karya <b>Georges Sorel</b> memuji pemogokan umum. Sebagian anarkis beralih ke pembunuhan: seorang presiden Prancis, seorang permaisuri Austria dan seorang raja Italia dibunuh pada 1890-an dan 1900.</p>
      <table class="data">
        <tr><th>ideologi</th><th>menginginkan</th><th>tokoh</th></tr>
        ${M.IDEAS.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.who}</td></tr>`).join('')}
      </table>
      <p>Gambar ini menaruhnya di atas alas, ${blue('blue')} jawaban liberal dan radikal tentang hak pilih, ${red('red')} jawaban sosialis tentang harta, abu-abu penolakan anarkisme terhadap negara.</p>`,
    cam: { target: [ST.ideas, 0.6, 0.6], az: 0, el: 30, dist: 46 }, lit: 'marxist', look: {}, scene: 'ideas',
    fig: "Ideologi perubahan",
  },
  {
    kicker: '6.8', title: "Reformasi Sosial Abad ke-19", sub: "partai massa, serikat, feminis dan reformis",
    body: `
      <p class="lede">Pada akhir abad kesembilan belas, masalah masyarakat industri didesakkan, bukan hanya dalam buku, tetapi oleh jutaan orang yang terorganisasi: partai politik massa, serikat buruh, gerakan perempuan dan kampanye keagamaan serta kemanusiaan.</p>
      <p><b>Partai berbasis massa.</b> Seiring hak pilih meluas (undang-undang reformasi Inggris 1832, 1867 dan 1884; hak pilih universal laki-laki di Republik Ketiga Prancis dan untuk Reichstag Jerman), partai menjadi kendaraan reformasi yang canggih, dengan anggota, surat kabar dan cabang lokal: <b>Konservatif</b> dan <b>Liberal</b> di Inggris; Konservatif, republiken dan <b>Sosialis</b> di Prancis.</p>
      <p><b>Serikat dan partai pekerja.</b> Serikat buruh, legal di Inggris sejak 1824–1825, tumbuh dari kerajinan terampil menjadi “serikat baru” massal para buruh dermaga dan pekerja gas (pemogokan dermaga London, 1889), dan beralih ke politik. Pekerja sosialis Jerman bersatu di Gotha pada ${M.PARTIES.gotha}; Bismarck melarang mereka dengan <b>Undang-Undang Anti-Sosialis</b> (${M.ANTISOC.from}–${M.ANTISOC.to}), tetapi para deputi mereka terus terpilih, dan <b>Partai Sosial Demokrat (SPD)</b> menjadi partai terbesar Jerman pada ${M.SPD[M.SPD.length - 1][0]}. Serikat Inggris mendirikan Labour Representation Committee (${M.PARTIES.lrc}), <b>Partai Buruh</b> sejak ${M.PARTIES.labour}. <b>Partai Buruh Sosial Demokrat Rusia</b> (${M.PARTIES.rsdlp}) terpecah menjadi Bolshevik dan Menshevik pada ${M.PARTIES.split}.</p>
      <table class="data">
        <tr><th>Pemilu Reichstag</th>${M.SPD.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>% suara SPD</td>${M.SPD.map(([, p]) => `<td>${p}</td>`).join('')}</tr>
      </table>
      <p><b>Kaum feminis</b> mendesak hak hukum, ekonomi dan politik bagi perempuan serta kondisi kerja yang lebih baik. <b>Barbara Leigh Smith Bodichon</b> berkampanye untuk hak milik perempuan menikah dan ikut mendirikan Girton College; <b>Josephine Butler</b> memimpin perjuangan melawan Contagious Diseases Acts, yang membuat perempuan yang dicurigai melacur menjalani pemeriksaan paksa (dicabut ${M.PARTIES.cdRepeal}). Emmeline <b>Pankhurst</b> dan putri-putrinya mendirikan <b>Women’s Social and Political Union</b> (${M.PARTIES.wspu}), yang “suffragette” militannya memecahkan jendela, mogok makan dan dicekoki paksa di penjara.</p>
      <p><b>Reformasi nonpemerintah</b>, sebagian besar bersifat keagamaan, membantu kaum miskin dan berupaya mengakhiri perbudakan serta perbudakan tani: <b>gerakan Sekolah Minggu</b> mengajar anak-anak pekerja membaca; gerakan <b>temperance</b> memerangi minuman keras; kaum <b>abolisionis</b> Inggris berhasil mengakhiri perdagangan budak (${M.PARTIES.slaveTrade}) dan perbudakan di seluruh kekaisaran (${M.PARTIES.slavery}).</p>
      <p>Gambar ini adalah persentase suara SPD, ${M.SPD[0][0]}–${M.SPD[M.SPD.length - 1][0]}, di ${red('red')}: nyaris berlipat dari ${spd(1887)}% menjadi ${spd(1890)}% saat larangan berakhir, dan mencapai ${spd(1912)}% pada 1912. Pita ${blue('blue')} adalah Undang-Undang Anti-Sosialis.</p>`,
    cam: { target: [ST.spd, 4.6, 0], az: 0, el: 6, dist: 44 }, lit: 'spd', look: {}, scene: 'spd',
    fig: "Persentase suara SPD, 1877–1912",
  },
  {
    kicker: '6.9', title: "Tanggapan dan Reformasi Kelembagaan", sub: "dari laissez-faire ke negara yang campur tangan",
    body: `
      <p class="lede">Kaum liberal awal menginginkan pemerintah membiarkan ekonomi berjalan sendiri. Pada 1914 pemerintah liberal dan konservatif sama-sama membersihkan kota, menjaga jalan, menyekolahkan setiap anak dan mengasuransikan pekerja: <b>liberalisme bergeser dari laissez-faire ke intervensi</b>.</p>
      <p><b>Kesehatan masyarakat.</b> Kolera melanda Inggris pada 1832 dan lagi pada 1848–1849. <i>Report on the Sanitary Condition of the Labouring Population</i> (${M.CITY.chadwick}) karya <b>Edwin Chadwick</b> mengaitkan penyakit dengan kotoran, saluran pembuangan yang buruk dan air yang buruk, dan berpendapat bahwa pencegahan lebih murah daripada bantuan bagi kaum miskin; <b>Public Health Act</b> (${M.CITY.health}) memungkinkan kota membentuk dewan kesehatan. Setelah “Great Stink” ${M.CITY.stink}, London membangun selokan besar Joseph Bazalgette. Kota-kota memasang pipa air dan selokan, mengaspal dan menerangi jalan dengan gas, membuka taman, membangun perumahan umum dan menjalankan trem.</p>
      <p><b>Penataan ulang kota.</b> Di Paris, di bawah Napoleon III, prefek <b>Georges Haussmann</b> (${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}) membuat bulevar lebar dan lurus menembus kawasan abad pertengahan yang padat, memagarinya dengan blok apartemen seragam, dan memasang selokan serta pipa air di bawahnya: lebih sehat, lebih megah dan lebih mudah dikuasai pasukan daripada gang sempit tempat kaum revolusioner membangun barikade pada 1830 dan 1848. Ringstrasse Wina menggantikan tembok lamanya.</p>
      <p><b>Ketertiban.</b> <b>Metropolitan Police</b> Robert Peel (${M.CITY.police}) memberi London pasukan berseragam, dan kota lain mengikuti; para reformis seperti Elizabeth Fry mendesak penjara yang lebih bersih yang memperbaiki, bukan sekadar menghukum.</p>
      <p><b>Sekolah.</b> Para reformis memajukan pendidikan umum wajib demi ketertiban umum, persatuan nasional dan tenaga kerja terampil: Education Act Inggris (${M.CITY.forster}), wajib sejak ${M.CITY.compulsory}; undang-undang Ferry Prancis (${M.CITY.ferry[0]}–${M.CITY.ferry[1]}), sekolah dasar gratis, wajib dan sekuler; Prusia mewajibkan sekolah sejak 1700-an.</p>
      <p><b>Asuransi sosial.</b> Untuk merebut pekerja dari sosialisme, Jerman di bawah <b>Bismarck</b> membentuk asuransi sakit (${M.CITY.sickness}), kecelakaan (${M.CITY.accident}) serta usia lanjut dan cacat (${M.CITY.oldAge}), sistem nasional pertama. Kaum Liberal Inggris menyusul dengan pensiun usia lanjut (${M.CITY.pensions}) dan National Insurance Act (${M.CITY.insurance}). Pemerintah bertindak di bawah tekanan opini publik, tokoh-tokoh terkemuka dan lembaga amal, serta karena takut akan kekacauan.</p>
      <p>Gambar ini adalah sebuah jalan dalam penampang: kawasan tua dirubuhkan, selokan digali di bawahnya, airnya pada ${blue('blue')}; blok-blok bulevar dan lampu gas naik pada ${red('red')}.</p>`,
    cam: { target: [ST.city, 0.4, 0], az: 0, el: 30, dist: 42 }, lit: 'sewer', look: {}, scene: 'city',
    fig: "Kota yang dibangun ulang",
  },
  {
    kicker: '6.10', title: "Sebab-Akibat pada Zaman Industrialisasi", sub: "teknologi, masyarakat dan politik",
    body: `
      <p class="lede">Sebab-akibat berarti menjelaskan mengapa sesuatu terjadi, membedakan sebab utama dari sebab sekunder, dan mengikuti sebuah akibat sampai ke akibat-akibatnya sendiri. Unit 6 adalah serangkaian rantai yang dimulai dengan teknologi baru dan berakhir dengan politik baru.</p>
      <table class="data">
        <tr><th>sebab</th><th>akibat</th></tr>
        <tr><td>tenaga uap, tekstil bermesin, batu bara dan besi</td><td>pabrik, kelas pekerja dan kelas menengah industri</td></tr>
        <tr><td>rel kereta, telegraf, kapal uap</td><td>ekonomi nasional yang terintegrasi, urbanisasi, pasar global</td></tr>
        <tr><td>dukungan negara: Zollverein, tarif, kereta api negara</td><td>industrialisasi benua; Jerman yang kuat dan bersatu</td></tr>
        <tr><td>perbudakan tani, elite pemilik tanah, transportasi buruk</td><td>ketertinggalan Eropa timur dan selatan; kelaparan dan emigrasi</td></tr>
        <tr><td>kota padat dan tidak sehat serta kerja pabrik yang keras</td><td>ideologi baru; serikat dan partai pekerja; undang-undang reformasi</td></tr>
        <tr><td>penindasan konservatif dan krisis ekonomi</td><td>revolusi 1830 dan 1848; berakhirnya Konser Eropa</td></tr>
        <tr><td>tumbuhnya sosialisme dan ketakutan akan revolusi</td><td>asuransi sosial, sekolah dan negara yang campur tangan</td></tr>
      </table>
      <p><b>Pengaruh inovasi.</b> Teknologi baru mengubah lebih dari sekadar produksi. Rel kereta membentuk pasar nasional dan membantu negara memindahkan tentara; cetakan murah dan telegraf memungkinkan politik massa dan surat kabar massa; kedokteran dan sanitasi mengurangi kematian dan membantu penduduk bertambah; dan kekayaan serta senjata industri memberi negara-negara Eropa sarana untuk berekspansi ke seberang laut (Unit 7).</p>
      <p><b>Kesinambungan dan perubahan.</b> Raja, aristokrat dan gereja masih memegang banyak kekuasaan pada 1914, terutama di Eropa tengah dan timur; tetapi mereka memerintah masyarakat yang lebih urban, melek huruf, terorganisasi dan menuntut secara politik daripada pada 1815. Para sejarawan masih memperdebatkan biayanya: kaum optimis menekankan naiknya upah riil setelah sekitar 1850; kaum pesimis, kepadatan, penyakit dan ketidakamanan generasi-generasi pertama.</p>
      <p>Gambar ini adalah zaman itu dalam satu garis: setiap peristiwa naik pada tahunnya di barisnya, ${red('red')} industri dan ekonomi, ${blue('blue')} masyarakat dan reformasi, abu-abu politik dan revolusi, dan busur menghubungkan sebab dengan akibatnya.</p>`,
    cam: { target: [ST.cause + 0.6, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Zaman industri dalam satu garis",
  },
];

const P0 = (k, list) => list.find(x => x.key === k);
const coalFacts = (s, key) => { const row = M.COAL.find(r => r.key === key), y = M.indYear(s.c, 1); return [['period', M.COAL_PERIODS[Math.max(0, M.coalPeriod(y))]], ["juta ton", M.coalNow(row, y).toFixed(1)]]; };

export const PLATES = {
  britain: { text: "Kawasan industri Inggris: pabrik katun Lancashire di sekitar Manchester, besi Black Country dan kerajinan logam Birmingham, wol Yorkshire, batu bara dan besi Wales Selatan dan Tyneside, teknik dan kapal Clydeside.", facts: s => { const y = M.indYear(s.c); return [['year', `${Math.round(y)}`], ["Rel kereta Inggris, 1840", `${n(M.railAt('gb', 1840))} km`]]; } },
  continent: { text: "Industri di benua: Wallonia di Belgia lebih dulu; lalu Prancis utara, Alsace, Sachsen, Ruhr, Silesia dan Bohemia; Katalonia; terakhir Italia utara, Polandia Rusia, St Petersburg, Moskow dan Donbas.", facts: s => { const d = M.districtNow(M.indYear(s.c)); return [['latest', d ? `${d.name} (${d.y}s)` : '—']]; } },
  railways: { text: "Beberapa rel kereta pertama (Stockton dan Darlington, 1825; Liverpool dan Manchester, 1830; Brussel–Mechelen dan Nuremberg–Fürth, 1835) serta jalur-jalur utama dan terowongan menembus Pegunungan Alpen.", facts: () => [["Jerman, 1840 → 1900", `${n(M.railAt('de', 1840))} → ${n(M.railAt('de', 1900))} km`], ["Rusia, 1840 → 1900", `${n(M.railAt('ru', 1840))} → ${n(M.railAt('ru', 1900))} km`]] },
  coal: { text: "Batu bara dan lignit yang ditambang setahun, dalam juta ton metrik: bahan bakar mesin uap, pabrik besi dan pabrik gas. Inggris memimpin sepanjang abad; produksi Jerman naik paling cepat setelah 1860.", facts: s => coalFacts(s, 'uk').slice(0, 1).concat(M.COAL.map(r => [r.name, M.coalNow(r, M.indYear(s.c, 1)).toFixed(1)])) },
  enginehouse: { text: "Mesin rotatif Boulton dan Watt tahun 1780-an, disederhanakan: boiler, silinder kerja ganda, kondensor terpisah, balok, serta engkol dan roda gila yang memutar mesin-mesin pabrik.", facts: () => [["Newcomen", `${I.newcomen}`], ["Kondensor Watt", `${I.watt}`], ["Boulton dan Watt", `from ${I.boulton}`]] },
  boiler: { text: "Boiler: api batu bara mengubah air menjadi uap bertekanan sedikit di atas tekanan udara. Mesin uap mengikat industri pada batu bara.", facts: () => [['fuel', 'coal']] },
  cylinder: { text: "Silinder. Mesin kerja ganda Watt (1782) memasukkan uap di atas dan di bawah piston secara bergantian, sehingga mendorong pada kedua langkah.", facts: s => [['now', M.strokeUp(s.c) ? "uap di bawah: piston naik" : "uap di atas: piston turun"]] },
  condenser: { text: "Kondensor terpisah Watt (1769): uap bekas ditarik ke bejana yang dijaga dingin dalam air, sehingga silinder itu sendiri tak perlu didinginkan. Itu menghemat sebagian besar bahan bakar yang dibuang mesin Newcomen.", facts: () => [['patent', `${I.watt}`], ['effect', "jauh lebih sedikit batu bara per langkah"]] },
  beam: { text: "Balok berayun pada porosnya, meneruskan dorongan piston ke engkol.", facts: s => [['piston', M.pistonAt(s.c) > 0 ? "separuh atas langkah" : "separuh bawah langkah"]] },
  flywheel: { text: "Gerak rotasi (1781): engkol (Watt memakai roda gigi matahari-planet) dan roda gila mengubah dorongan mesin menjadi putaran stabil, sehingga dapat menggerakkan rangka pemintal, alat tenun dan pabrik penggilingan, bukan hanya pompa.", facts: () => [["paten rotasi", `${I.rotary}`], ["satu lingkaran", `${M.ENGINE.turns}`]] },
  spinning: { text: "Rangka pemintal, digerakkan sabuk dari mesin: satu mesin dapat menggerakkan seluruh pabrik, sehingga pabrik berpindah dari sungai ke ladang batu bara dan kota.", facts: () => [["rangka air", `${I.waterframe}`], ['mule', `${I.mule}`]] },
  works: { text: "Pabrik baja 1870-an–1900-an, disederhanakan: konverter, gerbong ingot dan pabrik penggilingan. Perusahaan seperti Krupp di Essen memekerjakan puluhan ribu orang.", facts: s => [['now', M.steelPhase(s.c)]] },
  converter: { text: "Konverter Bessemer (1856): tiupan udara melalui besi kasar cair membakar karbon dan pengotor dalam sekitar dua puluh menit, membuat baja dalam jumlah besar dan murah.", facts: () => [["Bessemer", `${M.STEEL.bessemer}`], ["open hearth", `${M.STEEL.openHearth}`], ['Gilchrist–Thomas', `${M.STEEL.thomas}`]] },
  air: { text: "Tiupan udara, ditiupkan lewat lubang (tuyere) di dasar. Oksigen membakar karbon; tak perlu bahan bakar, pembakaran menjaga logam tetap cair.", facts: () => [['fuel', "tidak ada: pembakaran memanaskan lelehan"]] },
  ingots: { text: "Ingot: baja yang dicor dalam cetakan, dibawa masih panas ke pabrik penggilingan. Kemudian: rel, pelat, balok penyangga, baju zirah.", facts: s => [['now', M.steelPhase(s.c)]] },
  mill: { text: "Pabrik penggilingan: rol menekan ingot panas menjadi rel, pelat atau balok penyangga.", facts: () => [['products', "rel, pelat, balok penyangga"]] },
  rails: { text: "Rel baja jadi: lebih tahan aus daripada besi. Rel kereta adalah pasar besar pertama bagi baja.", facts: () => [["Besi kasar Jerman", `${n(M.IRON.de[0])} → ${n(M.IRON.de[3])} ribu ton per tahun`]] },
  townground: { text: "Sebuah kota industri pada satu hari, dari pukul 5 pagi sampai 11 malam.", facts: s => [['hour', `${Math.floor(M.hourOf(s.c))}:00`]] },
  tenement: { text: "Rumah petak kelas pekerja: keluarga sering tinggal satu keluarga satu kamar, berbagi pompa dan jamban di pekarangan. Lembap, berjejalan dan air yang buruk menyebarkan kolera dan tifus.", facts: () => [["Manchester menurut Engels", `${M.ENGELS.y}`], ["Penduduk kota Inggris dan Wales, 1851", `sekitar ${M.URBAN1851}%`]] },
  townmill: { text: "Pabrik: giliran kerja dua belas jam, bel dan jam, denda bagi yang terlambat. Anak-anak bekerja di sana sampai Factory Acts membatasinya.", facts: () => [["Undang-Undang Pabrik", `${M.FACTORY_ACT.y}: tak ada anak di bawah ${M.FACTORY_ACT.minAge} tahun`], ["Ten Hours Act", `${M.TEN_HOURS.y}`]] },
  villa: { text: "Vila kelas menengah: keluarga inti dan kultus kerumahtanggaan, suami bekerja di dunia publik, istri mengurus rumah, pelayan, taman.", facts: () => [["Buku Mrs Beeton", `${M.BEETON}`]] },
  austria: { text: "Kekaisaran Austria Metternich, pusat Konser Eropa: wilayah Jerman, Hungaria, Ceko, Polandia, Italia dan Slavia Selatan, disatukan oleh dinasti, tentara dan Gereja. Nasionalisme mengancamnya lebih daripada negara lain mana pun.", facts: s => { const e = M.concertEvent(M.concertYear(s.c)); return [['latest', e ? e.text : '—']]; } },
  prussia: { text: "Prusia, diperluas pada 1815 dengan Rhineland dan Westfalen, mitra Austria dan Rusia dalam Aliansi Suci.", facts: () => [["Aliansi Suci", `${M.VIENNA.holy}`]] },
  russia: { text: "Kekaisaran Rusia Alexander I, yang mengusulkan Aliansi Suci; ia menguasai Polandia Kongres di bawah tsar.", facts: () => [["Aliansi Suci", `${M.VIENNA.holy}`]] },
  uk: { text: "Inggris: dalam Aliansi Empat melawan Prancis yang bangkit kembali, tetapi menentang campur tangan dalam urusan negara lain; ia memisahkan diri dari kongres-kongres pada 1822.", facts: () => [["Aliansi Empat", `${M.VIENNA.quadruple}`], ["memisahkan diri", `${M.VIENNA.verona}`]] },
  france: { text: "Prancis di bawah Bourbon yang dipulihkan (Louis XVIII), diterima ke dalam Konser Eropa di Aix-la-Chapelle pada 1818; pada 1823 tentaranya memulihkan Ferdinand VII di Spanyol.", facts: () => [['admitted', `${M.VIENNA.aix}`]] },
  congresses: { text: "Kongres-kongres: Wina (1814–1815), Aix-la-Chapelle (1818), Troppau (1820), Laibach (1821) dan Verona (1822); pertemuan Carlsbad (1819) menetapkan dekret Konfederasi Jerman.", facts: () => M.CONGRESSES.map(k => [`${Math.floor(k.y)}`, k.text]) },
  marches: { text: "Tentara yang dikirim memulihkan raja: Austria ke Napoli dan Piedmont pada 1821, Prancis ke Spanyol pada 1823.", facts: () => M.MARCHES.map(m => [m.name, '']) },
  revolts: { text: "Revolusi, 1820–1849: merah selagi bertahan, biru setelah dihancurkan. Yunani, Prancis (1830) dan Belgia menang; pada 1848–1849 hampir setiap pemberontakan ditumpas.", facts: s => { const r = M.revNow(M.revYear(s.c)); return r ? [[r.name, `${Math.floor(r.y)}`], ['outcome', r.by]] : [['from', `${M.REV.from}`]]; } },
  liberal: { text: "Liberalisme: hak, konstitusi, supremasi hukum dan perdagangan bebas; hak pilih bagi laki-laki pemilik harta. Bentham, Mill, Anti-Corn Law League.", facts: () => [["On Liberty", `${M.TEXTS.onLiberty}`], ["Anti-Corn Law League", `${M.TEXTS.acll}`]] },
  radical: { text: "Radikalisme: hak pilih bagi setiap laki-laki tanpa memandang harta; sebagian kaum radikal, seperti Flora Tristan, juga bagi perempuan. Enam butir kaum Chartis.", facts: () => [["People’s Charter", `${M.TEXTS.charter}`], ["Tristan", `${M.TEXTS.tristan}`]] },
  utopian: { text: "Sosialisme utopis: komunitas teladan yang dibangun atas kerja sama alih-alih persaingan. New Lanark Owen, falanks Fourier, masyarakat industri Saint-Simon.", facts: () => [["New Lanark", `from ${M.TEXTS.newLanark}`]] },
  marxist: { text: "Marxisme: sejarah sebagai perjuangan kelas; kapitalisme mengeksploitasi proletariat, yang akan menggulingkannya. Ilmiah, deterministik dan revolusioner.", facts: () => [["Manifesto Komunis", `${M.TEXTS.manifesto}`], ["Kepala tiang", `${M.TEXTS.capital}`]] },
  anarchist: { text: "Anarkisme: setiap bentuk pemerintahan tidak perlu dan harus dihapus, diganti dengan perserikatan sukarela. Bakunin; Sorel dan pemogokan umum.", facts: () => [["Reflections on Violence", `${M.TEXTS.reflections}`]] },
  spd: { text: "Persentase suara SPD dalam Reichstag pada tiap pemilu, 1877–1912. Reichstag Jerman dipilih dengan hak pilih universal laki-laki.", facts: s => { const k = M.spdNow(s.c); return k < 0 ? [['from', `${M.SPD[0][0]}`]] : [[`${M.SPD[k][0]}`, `${M.SPD[k][1]}%`]]; } },
  antisocialist: { text: "Undang-Undang Anti-Sosialis (1878–1890) melarang pertemuan, surat kabar dan organisasi sosialis, tetapi bukan calon sosialis; suara SPD terus bertambah.", facts: () => [["berlaku", `${M.ANTISOC.from}–${M.ANTISOC.to}`], ['1890', `${spd(1890)}% suara`]] },
  street: { text: "Sebuah jalan dalam penampang, sebelum dan sesudah pembangunan ulang.", facts: s => [['now', M.cityPhase(s.c)]] },
  oldquarter: { text: "Kawasan tua: gang berkelok, rumah berjejalan, tanpa saluran pembuangan, dan sumur dekat cubluk, tempat kolera menyebar.", facts: () => [["kolera di Inggris", '1832, 1848–1849']] },
  boulevard: { text: "Bulevar: lebar dan lurus, dipagari blok seragam dan pepohonan. Haussmann membangun ulang pusat Paris dengan cara ini, 1853–1870.", facts: () => [["Haussmann", `${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}`]] },
  lamps: { text: "Lampu gas: jalan yang terang demi keamanan, pemolisian dan kota malam hari dengan kafe, teater dan toko.", facts: () => [["polisi London", `${M.CITY.police}`]] },
  sewer: { text: "Selokan: limbah dibawa pergi di bawah tanah, terpisah dari pipa air bersih. Selokan dan air bersih berbuat lebih banyak daripada dokter untuk mengurangi kematian akibat kolera dan tifoid.", facts: () => [["Laporan Chadwick", `${M.CITY.chadwick}`], ["Public Health Act", `${M.CITY.health}`], ["the Great Stink", `${M.CITY.stink}`]] },
  line: { text: `Zaman industri dalam satu garis, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Industri dan ekonomi: uap, rel kereta, Zollverein, baja, rel kereta Witte.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Masyarakat dan reformasi: undang-undang pabrik, laporan, gagasan, partai dan asuransi.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Politik dan revolusi: tatanan Wina, para penantangnya, dan reformasi dari atas.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Setiap busur menghubungkan sebab dengan akibatnya: mesin uap ke rel kereta dan undang-undang pabrik, hawar kentang (1845) ke pencabutan Corn Laws dan ke 1848, Marx ke SPD dan SPD ke asuransi Bismarck, emansipasi ke industrialisasi Witte dan itu ke 1905.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
