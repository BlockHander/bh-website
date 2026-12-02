// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const pctYes = k => (100 * M.PLEBISCITE[k].yes / (M.PLEBISCITE[k].yes + M.PLEBISCITE[k].no)).toFixed(1);
const lang = k => M.ahPct(k).toFixed(1);
const idea = k => M.IDEAS.find(d => d.key === k);
const ans = k => M.ANSWERS.find(a => a.key === k);

export const PAGES = [
  {
    kicker: "Unit 7", title: "Perspektif Abad ke-19 dan Perkembangan Politik", sub: `sekitar ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Antara Kongres Wina pada ${M.UNIT.from} dan tembakan di Sarajevo pada ${M.UNIT.to}, Eropa dibentuk ulang oleh satu gagasan di atas yang lain, yaitu <b>bangsa</b>. Nasionalisme menyatukan Italia dan Jerman, memecah wilayah Habsburg dan Utsmaniyah, memicu perlombaan senjata dan perebutan koloni, serta membagi negara-negara besar ke dalam dua blok bersenjata.</p>
      <p>Unit ini memiliki tiga alur. Pertama, <b>politik</b>: tatanan konservatif yang dibangun di Wina dan dijaga oleh <b>Konser Eropa</b> runtuh setelah ${M.CRIMEA.to}, dan generasi baru pemimpin konservatif, Napoleon III, Cavour, dan Bismarck, memanfaatkan nasionalisme untuk membangun negara yang kuat; Jerman yang baru kemudian mengubah keseimbangan kekuatan, dan aliansi-aliansi Eropa mengeras menjadi blok-blok yang berperang pada 1914. Kedua, <b>kekaisaran</b>: Eropa yang sudah berindustri memakai senjata, kapal uap, dan obat-obatan baru untuk menaklukkan sebagian besar Afrika dan banyak wilayah Asia, dan persaingannya di luar negeri kembali ke tanah sendiri sebagai krisis diplomatik. Ketiga, <b>gagasan dan seni</b>: setelah 1848 Eropa beralih ke realisme dan sains, termasuk teori evolusi Darwin; pada 1900 para pemikir, ilmuwan, dan seniman mulai meragukan bahwa akal dan pengetahuan objektif dapat menjelaskan dunia.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>7.1</td><td>Menempatkan Perspektif Abad ke-19 dan Perkembangan Politik dalam Konteks</td></tr>
        <tr><td>7.2</td><td>Nasionalisme</td></tr>
        <tr><td>7.3</td><td>Unifikasi Nasional dan Ketegangan Diplomatik</td></tr>
        <tr><td>7.4</td><td>Darwinisme, Darwinisme Sosial</td></tr>
        <tr><td>7.5</td><td>Zaman Kemajuan dan Modernitas</td></tr>
        <tr><td>7.6</td><td>Imperialisme Baru: Motivasi dan Metode</td></tr>
        <tr><td>7.7</td><td>Dampak Global Imperialisme</td></tr>
        <tr><td>7.8</td><td>Budaya dan Seni Abad ke-19</td></tr>
        <tr><td>7.9</td><td>Kausalitas dalam Perspektif Abad ke-19 dan Perkembangan Politik</td></tr>
      </table>
      <p>Gambar ini menunjukkan dua unifikasi besar dalam unit ini, wilayah demi wilayah, ${M.UNI.from}–${M.ITALY.capital}: ${red('red')} Kerajaan Sardinia (Piedmont) menjadi Italia, ${blue('blue')} Prusia menjadi Jerman, abu-abu Kekaisaran Austria, yang kalah dari keduanya. Batas digambar menurut negara modern: sebuah skema, bukan hasil survei.</p>
      <p>Unit 7 kira-kira ${M.UNIT.share} dari ujian AP.</p>
`,
    cam: { target: [ST.uni - 0.5, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'italy', look: { ally: 0 }, scene: 'uni',
    fig: "Italia dan Jerman bersatu, 1856–1871",
  },
  {
    kicker: '7.1', title: "Menempatkan Perspektif Abad ke-19 dan Perkembangan Politik dalam Konteks", sub: "tatanan Wina dan keruntuhannya",
    body: `
      <p class="lede">Nasionalisme dan imperialisme tumbuh dari dunia yang coba dibekukan oleh Kongres Wina pada ${M.UNIT.from}: Eropa dengan dinasti-dinasti dan negara-negara besar yang seimbang, yang diguncang oleh pemberontakan liberal dan nasional lalu oleh Perang Krimea.</p>
      <p><b>Tatanan baru.</b> Setelah Napoleon kalah, lima negara besar, ${M.VIENNA.five.join(', ')}, menggambar ulang peta di Wina (${M.VIENNA.from}–${M.VIENNA.to}) atas tiga prinsip: <b>legitimasi</b> (memulihkan dinasti lama), <b>kompensasi</b>, dan <b>keseimbangan kekuatan</b>. Kanselir Austria <b>Klemens von Metternich</b> memimpin upaya menekan liberalisme dan nasionalisme, yang ia anggap ancaman bagi kekaisaran multinasional; negara-negara besar bertemu dalam kongres (<b>Konser Eropa</b>) dan mengirim pasukan untuk menumpas pemberontakan, seperti yang dilakukan Austria di Napoli pada 1821. Di negara-negara Jerman, <b>Dekret Karlsbad</b> (${M.VIENNA.carlsbad}) menyensor pers dan mengawasi universitas.</p>
      <p><b>Gelombang pemberontakan.</b> Kaum liberal menginginkan konstitusi, majelis terpilih, dan hak-hak sipil; kaum nasionalis menginginkan bangsanya bersatu atau merdeka. Mereka bangkit dalam tiga gelombang:</p>
      <table class="data">
        <tr><th>gelombang</th><th>tempat</th><th>hasil</th></tr>
        <tr><td>1820–1825</td><td>Spanyol, Napoli, Yunani, Sankt Peterburg</td><td>ditumpas, kecuali Yunani (merdeka 1830)</td></tr>
        <tr><td>1830</td><td>Paris, Brussel, Warsawa</td><td>raja liberal di Prancis; Belgia merdeka; Polandia ditumpas</td></tr>
        <tr><td>1848–1849</td><td>Paris, Wina, Berlin, Milan, Budapest, Praha, Frankfurt, Roma</td><td>Metternich jatuh; hampir semua revolusi dikalahkan pada 1849</td></tr>
      </table>
      <p><b>Revolusi 1848</b>, “musim semi bangsa-bangsa,” gagal karena kaum liberal dan radikal terpecah, bangsa-bangsa saling berbalik melawan (Hungaria melawan Kroasia, Jerman melawan Ceko), dan tentara tetap setia kepada raja. Namun revolusi itu mengakhiri perbudakan tanah (serfdom) di wilayah Habsburg, membawa hak pilih universal bagi laki-laki ke Prancis, dan memberi pelajaran: idealisme dan parlemen tidak berhasil menyatukan Jerman atau Italia. Setelah 1848 Eropa beralih ke <b>realisme</b> dalam politik (<i>Realpolitik</i>), filsafat, dan seni.</p>
      <p><b>Perang Krimea</b> (${M.CRIMEA.from}–${M.CRIMEA.to}) mengadu Rusia melawan Kekaisaran Utsmaniyah, Inggris, dan Prancis, dan sejak ${M.CRIMEA.piedmont} juga Piedmont. Perang itu menyingkap kelemahan Kekaisaran Utsmaniyah, “orang sakit dari Eropa,” dan memecah Konser Eropa: Austria, yang diselamatkan Rusia pada 1849, menolak membantunya, dan Rusia berhenti membela tatanan 1815. Tanpa jaminan itu, Italia dan Jerman dapat dipersatukan lewat perang dalam lima belas tahun berikutnya.</p>
      <p><b>Konteks yang lebih luas.</b> Revolusi industri kedua (baja, bahan kimia, listrik) memberi negara-negara besar sarana untuk membangun rel kereta, mempersenjatai tentara massal, dan menaklukkan kekaisaran; melek huruf yang meluas dan surat kabar murah menyebarkan rasa kebangsaan; dan sains tampak menjanjikan bahwa setiap masalah dapat dipecahkan.</p>
      <p>Gambar ini menunjukkan Eropa pada ${M.UNIT.from}: ${blue('blue')} Kekaisaran Austria, abu-abu keempat negara besar lainnya, pucat Kekaisaran Utsmaniyah; pin ${red('red')} muncul di setiap pemberontakan, 1820–1849, lalu Perang Krimea.</p>
`,
    cam: { target: [ST.ctx + 1, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'revolts', look: {}, scene: 'ctx',
    fig: "Tatanan Wina dan pemberontakannya, 1815–1856",
  },
  {
    kicker: '7.2', title: "Nasionalisme", sub: "romantik, liberal, konservatif, rasial",
    body: `
      <p class="lede">Nasionalisme, keyakinan bahwa suatu bangsa yang sama bahasa, sejarah, dan budayanya harus memiliki negara sendiri dan menaruh kesetiaan pertama kepadanya, mengambil banyak bentuk pada abad kesembilan belas, dari kecintaan para penyair pada lagu rakyat hingga kebencian rasial kaum anti-Semit.</p>
      <table class="data">
        <tr><th>bentuk</th><th>gagasan</th><th>contoh</th></tr>
        <tr><td>romantik</td><td>setiap bangsa punya jiwa (<i>Volksgeist</i>) dalam bahasa, lagu, dan dongengnya</td><td><i>Pidato kepada Bangsa Jerman</i> karya J. G. Fichte (${M.NATS.fichte[0]}–${M.NATS.fichte[1]}); dongeng Grimm bersaudara (${M.NATS.grimm})</td></tr>
        <tr><td>liberal</td><td>bangsa-bangsa merdeka, dengan konstitusi dan hak, hidup sebagai saudara</td><td>Italia Muda karya Giuseppe Mazzini (${M.NATS.mazzini}); Parlemen Frankfurt (1848)</td></tr>
        <tr><td>konservatif</td><td>nasionalisme yang dimanfaatkan untuk memperkuat negara dan mahkota</td><td>Napoleon III, Cavour, Bismarck</td></tr>
        <tr><td>rasial dan chauvinis</td><td>bangsa sebagai ras; kejayaan lewat ekspansi; musuh dalam negeri</td><td>anti-Semitisme, kasus Dreyfus, Pan-Slavisme, Liga Pan-Jerman</td></tr>
      </table>
      <p><b>Kaum konservatif baru.</b> Setelah 1848 generasi pemimpin baru belajar memakai nasionalisme rakyat alih-alih melawannya. <b>Napoleon III</b>, terpilih sebagai presiden pada 1848 dan menjadi kaisar sejak ${M.NATS.napoleonIII}, memadukan hak pilih universal laki-laki dan plebisit dengan pemerintahan otoriter dan kebijakan luar negeri yang gemilang. <b>Cavour</b> dan <b>Bismarck</b> memakai nasionalisme untuk memperbesar Piedmont dan Prusia (7.3).</p>
      <p><b>Pan-Slavisme</b> mengajarkan bahwa bangsa-bangsa Slavia (Rusia, Polandia, Ceko, Serbia, dan lainnya) adalah satu keluarga; sebuah Kongres Slavia bertemu di Praha pada ${M.NATS.slavic}, dan kemudian kaum Pan-Slavis Rusia menampilkan Rusia sebagai pelindung bangsa Slavia Balkan terhadap Utsmaniyah dan Austria-Hongaria.</p>
      <p><b>Monarki ganda.</b> Nasionalisme paling mengancam Kekaisaran Habsburg yang multinasional. Setelah dikalahkan Prusia pada 1866, Kaisar Franz Joseph menyepakati <b>Kompromi (<i>Ausgleich</i>) ${M.NATS.ausgleich}</b> dengan bangsa Magyar, minoritas terbesarnya: Austria dan Hongaria menjadi dua negara dengan satu monarki, satu tentara, dan satu kebijakan luar negeri. Kompromi ini menstabilkan kekaisaran dengan berbagi kekuasaan bersama bangsa Hongaria, tetapi bangsa Ceko, Polandia, Slavia Selatan, Rumania, dan lainnya tersisihkan. Pada 1910 penutur bahasa Jerman berjumlah ${lang("Jerman")}% penduduk dan penutur bahasa Hongaria ${lang("Hungaria")}%: bersama-sama jauh di bawah separuh.</p>
      <p><b>Anti-Semitisme dan Zionisme.</b> Orang Yahudi di Eropa Barat memperoleh hak sipil (Prancis 1791, Austria-Hongaria 1867, Jerman 1871) dan banyak yang berakulturasi dengan kehidupan nasional. Namun menjelang akhir abad, anti-Semitisme rasial yang baru memperlakukan orang Yahudi sebagai ras asing, bukan agama. Partai Sosial Kristen Adolf Stoecker di Berlin (${M.NATS.stoecker}) dan Karl Lueger, wali kota Wina (${M.NATS.lueger[0]}–${M.NATS.lueger[1]}), meraih suara dengan cara ini; di Rusia, pogrom menyusul pembunuhan Aleksander II (${M.NATS.pogroms}). Di Prancis kapten tentara Yahudi <b>Alfred Dreyfus</b> dihukum secara keliru karena memata-matai pada ${M.NATS.dreyfus}; surat terbuka Émile Zola “J’accuse…!” (${M.NATS.zola}) membelah bangsa itu, dan Dreyfus baru dibebaskan pada ${M.NATS.dreyfusCleared}. Jurnalis <b>Theodor Herzl</b>, yang meliput perkara itu, menyimpulkan bahwa orang Yahudi hanya akan aman dalam negara mereka sendiri: <i>Negara Yahudi</i> (${M.NATS.herzl}) dan Kongres Zionis Pertama di Basel (${M.NATS.basel}) mendirikan <b>Zionisme</b> politik, sebuah nasionalisme Yahudi.</p>
      <p>Gambar ini: lima bentuk di atas lima alas, ${red('red')} bentuk yang membangun bangsa, abu-abu nasionalisme rasial, ${blue('blue')} Zionisme; di belakangnya, bahasa-bahasa Austria-Hongaria dalam sensus 1910, ${red('red')} kedua bangsa dalam Kompromi.</p>
`,
    cam: { target: [ST.nat, 1.6, 0], az: 0, el: 18, dist: 50 }, lit: 'state', look: {}, scene: 'nat',
    fig: "Bentuk-bentuk nasionalisme",
  },
  {
    kicker: '7.3', title: "Unifikasi Nasional dan Ketegangan Diplomatik", sub: "Cavour, Garibaldi, Bismarck, dan aliansi",
    body: `
      <p class="lede">Italia dan Jerman dipersatukan bukan oleh kaum idealis 1848 melainkan oleh negarawan konservatif yang memakai diplomasi, perang, dan suara rakyat; Jerman yang baru kemudian mengubah keseimbangan kekuatan, dan Eropa terbelah menjadi dua kubu bersenjata.</p>
      <p><b>Italia.</b> <b>Conte Camillo di Cavour</b>, perdana menteri Piedmont-Sardinia, memodernisasi ekonomi dan tentaranya, mengirim pasukan ke Krimea untuk mendapat tempat dalam perundingan damai, dan pada ${M.ITALY.plombieres} diam-diam bersepakat dengan Napoleon III di Plombières untuk bersama-sama memerangi Austria. Perang pecah pada ${M.ITALY.war}: setelah Magenta dan Solferino, Piedmont memperoleh Lombardia, dan pada 1860 kadipaten-kadipaten tengah memilih bergabung dengannya; Prancis mengambil Savoy dan Nice sebagai imbalan. Kemudian <b>Giuseppe Garibaldi</b>, seorang republikan yang populer, mendarat di Sisilia dengan sekitar ${n(M.ITALY.men)} sukarelawan, “Kemeja Merah,” dan menaklukkan Kerajaan Dua Sisilia. Cavour mengirim tentara Piedmont ke selatan melewati Negara Kepausan untuk menemuinya; Garibaldi menyerahkan hasil penaklukannya kepada Raja Victor Emmanuel II. Plebisit mengukuhkan tiap langkah: pada 21 Oktober 1860, ${pctYes('naples')}% pemilih di daratan selatan dan ${pctYes('sicily')}% di Sisilia memilih ya, dengan pemungutan suara terbuka. <b>Kerajaan Italia</b> diproklamasikan pada ${M.ITALY.kingdom}; kerajaan ini merebut Venetia pada ${M.ITALY.venetia} (sebagai sekutu Prusia) dan Roma pada ${M.ITALY.rome}, ketika pasukan Prancis pergi untuk melawan Prusia.</p>
      <table class="data">
        <tr><th>plebisit, 21 Okt 1860</th><th>ya</th><th>tidak</th></tr>
        <tr><td>Napoli (daratan)</td><td>${n(M.PLEBISCITE.naples.yes)}</td><td>${n(M.PLEBISCITE.naples.no)}</td></tr>
        <tr><td>Sisilia</td><td>${n(M.PLEBISCITE.sicily.yes)}</td><td>${n(M.PLEBISCITE.sicily.no)}</td></tr>
      </table>
      <p><b>Jerman.</b> Prusia sudah memimpin <b>Zollverein</b>, sebuah uni pabean (${M.GERMANY.zollverein}), dan memiliki industri yang paling cepat tumbuh di Jerman. <b>Otto von Bismarck</b>, menteri-presiden sejak ${M.GERMANY.bismarck}, menentang parlemen liberal demi memperbesar tentara, dengan menyatakan bahwa persoalan besar zaman itu akan diputuskan bukan oleh pidato dan suara terbanyak, kesalahan 1848, melainkan oleh “besi dan darah.” <b>Realpolitik</b>-nya memerlukan tiga perang singkat: bersama Austria melawan Denmark (${M.GERMANY.denmark}), soal Schleswig dan Holstein; melawan Austria (${M.GERMANY.austria}), dimenangkan di Königgrätz dalam tujuh minggu, setelah itu Prusia mencaplok Hanover dan lawan-lawan utaranya yang lain dan membentuk Konfederasi Jerman Utara (${M.GERMANY.northConf}) dengan Reichstag yang dipilih; dan melawan Prancis (${M.GERMANY.war[0]}–${M.GERMANY.war[1]}), yang dipicu oleh telegram Ems yang ia sunting. Rel kereta, telegraf, senapan isi belakang, dan meriam baja Krupp memenangkan perang-perang itu. <b>Kekaisaran Jerman</b> diproklamasikan di Versailles pada 18 Januari ${M.GERMANY.empire}; Prancis kehilangan Alsace-Lorraine dan membayar ${M.GERMANY.indemnity} miliar franc.</p>
      <p><b>Aliansi Bismarck.</b> Jerman kini menjadi kekuatan terkuat Eropa. Untuk menjaga perdamaian yang menguntungkannya, Bismarck mengisolasi Prancis yang haus balas dendam: <b>Liga Tiga Kaisar</b> dengan Austria-Hongaria dan Rusia (${M.BISMARCK.league}), <b>Aliansi Ganda</b> dengan Austria-Hongaria (${M.BISMARCK.dual}), <b>Aliansi Tripel</b> dengan Italia (${M.BISMARCK.triple}), dan <b>Perjanjian Reasuransi</b> rahasia dengan Rusia (${M.BISMARCK.reinsurance}). Kaisar Wilhelm II memecatnya pada ${M.BISMARCK.dismissed} dan membiarkan perjanjian dengan Rusia berakhir. Prancis dan Rusia bersekutu (${M.ENTENTE.francoRussian}); angkatan laut Jerman dan diplomasinya yang kikuk mendorong Inggris keluar dari “isolasi gemilangnya” menuju <b>Entente Cordiale</b> dengan Prancis (${M.ENTENTE.cordiale}) dan kesepakatan dengan Rusia (${M.ENTENTE.angloRussian}): <b>Entente Tripel</b>.</p>
      <p><b>Balkan.</b> Seiring surutnya kekuatan Utsmaniyah, bangsa-bangsa Balkan bangkit. <b>Kongres Berlin</b> (${M.BALKAN.berlin}) menjadikan Serbia, Montenegro, dan Rumania merdeka, memperkecil Bulgaria yang dibentuk Rusia, dan mengizinkan Austria-Hongaria menduduki Bosnia-Herzegovina. Pencaplokan Bosnia oleh Austria-Hongaria (${M.BALKAN.bosnia}) membuat Serbia murka, dan Serbia berpaling ke Rusia; dalam <b>Perang Balkan</b> (${M.BALKAN.first}–${M.BALKAN.second}) negara-negara Balkan merebut hampir seluruh wilayah Eropa milik Utsmaniyah, lalu berperang memperebutkan rampasannya. Serbia yang lebih besar berdiri di samping Austria-Hongaria yang ketakutan, masing-masing didukung satu negara besar.</p>
      <p>Gambar ini adalah peta yang sama, ${M.ALLY.from}–${M.ALLY.to}: ${red('red')} Jerman dan negara besar yang bersekutu dengannya tiap tahun, ${blue('blue')} Entente, abu-abu negara besar yang terisolasi atau belum berkomitmen. Perhatikan Rusia berganti pihak pada 1890–1894, serta Prancis dan Inggris meninggalkan isolasi.</p>
`,
    cam: { target: [ST.uni + 2, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'triple', look: { ally: 1 }, scene: 'ally',
    fig: "Aliansi-aliansi, 1871–1914",
  },
  {
    kicker: '7.4', title: "Darwinisme, Darwinisme Sosial", sub: "seleksi alam, dan penyalahgunaannya",
    body: `
      <p class="lede">Charles Darwin memberikan penjelasan ilmiah dan material tentang bagaimana makhluk hidup berubah dan bagaimana manusia muncul; orang lain memelintirnya, bertentangan dengan banyak tulisannya, menjadi pembenaran bagi rasisme, perang, dan imperium.</p>
      <p><b>Teorinya.</b> Dalam pelayaran HMS <i>Beagle</i> (${M.TREE.beagle[0]}–${M.TREE.beagle[1]}) Darwin mengumpulkan fosil dan spesies, di antaranya burung finch dan kura-kura Galápagos; pada ${M.TREE.notebook} ia menggambar pohon keturunan bercabang di buku catatannya. Setelah membaca Malthus tentang populasi, ia menyadari bahwa lebih banyak makhluk lahir daripada yang bisa bertahan hidup: yang memiliki variasi yang cocok dengan lingkungannya bertahan hidup untuk berkembang biak dan mewariskannya. Selama masa yang panjang, <b>seleksi alam</b> ini membentuk spesies baru. Ketika Alfred Russel Wallace sampai pada gagasan yang sama, makalah mereka dibacakan bersama (${M.TREE.wallace}), dan Darwin menerbitkan <i>On the Origin of Species</i> (Asal-usul Spesies) pada ${M.TREE.origin}. <i>The Descent of Man</i> (${M.TREE.descent}) menempatkan manusia dalam pohon yang sama.</p>
      <blockquote>“Ada keagungan dalam pandangan tentang kehidupan ini, dengan segala kekuatannya, yang semula dihembuskan ke dalam beberapa bentuk atau satu bentuk saja; dan bahwa, sementara planet ini terus berputar menurut hukum gravitasi yang tetap, dari permulaan yang begitu sederhana, bentuk-bentuk yang tak berkesudahan, yang paling indah dan paling menakjubkan, telah berevolusi, dan terus berevolusi.”<br>— Charles Darwin, <i>On the Origin of Species</i>, ${M.TREE.origin}</blockquote>
      <p><b>Reaksinya.</b> Teori ini tidak memerlukan perancang dan membuat bumi jauh lebih tua daripada pembacaan harfiah Kitab Kejadian. Banyak pemuka gereja menyerangnya (Uskup Samuel Wilberforce berdebat dengan Thomas Huxley, “anjing penjaga Darwin,” di Oxford pada 1860); umat Kristen lain berdamai dengannya. Teori ini memperkuat keyakinan bahwa sains, bukan wahyu, yang menjelaskan alam (7.5).</p>
      <p><b>Darwinisme Sosial.</b> <b>Herbert Spencer</b>, yang menciptakan ungkapan “survival of the fittest” (yang terkuat bertahan) (${M.TREE.spencer}), dan yang lain menerapkan perjuangan dan seleksi pada masyarakat manusia. Kaum Darwinis Sosial berpendapat bahwa persaingan antarindividu, bangsa, dan ras itu alami dan baik: orang miskin “tidak layak,” sehingga bantuan sosial hanya melemahkan ras; bangsa kuat harus menguasai bangsa lemah; perang adalah ujian kelayakan suatu bangsa. Sepupu Darwin, Francis Galton, menciptakan istilah <b>eugenika</b> (${M.TREE.galton}), gagasan memperbaiki suatu populasi dengan mengendalikan siapa yang boleh punya anak. Gagasan-gagasan ini memicu rasialisme, anti-Semitisme (7.2), dan klaim keunggulan budaya serta ras yang membenarkan imperium (7.6).</p>
      <table class="data">
        <tr><th>Sains Darwin</th><th>Darwinisme Sosial</th></tr>
        <tr><td>menggambarkan bagaimana spesies berubah dari generasi ke generasi</td><td>menentukan bagaimana masyarakat seharusnya bersikap</td></tr>
        <tr><td>kebugaran (fitness): meninggalkan keturunan dalam lingkungan tertentu</td><td>kebugaran: kekayaan, kekuasaan, “ras”</td></tr>
        <tr><td>bukti: fosil, pemuliaan, geografi spesies</td><td>analogi, dengan sedikit bukti</td></tr>
      </table>
      <p><b>Membaca sebuah sumber.</b> Kartun atau pidato Darwinis Sosial menunjukkan apa yang ingin penulisnya agar dipercaya pembaca tentang persaingan, kelas, atau ras, dan menjadi bukti yang baik tentang sikap pada zamannya; tetapi menjadi bukti yang buruk tentang biologi.</p>
      <p>Gambar ini adalah pohon keturunan yang tumbuh tingkat demi tingkat: cabang tinta, ${red('red')} satu garis dari leluhur bersama hingga satu spesies hidup, abu-abu garis yang punah; di sampingnya, buku Darwin dan buku Spencer.</p>
`,
    cam: { target: [ST.tree + 2.5, 3.6, 0], az: 0, el: 12, dist: 48 }, lit: 'lineage', look: {}, scene: 'tree',
    fig: "Pohon kehidupan",
  },
  {
    kicker: '7.5', title: "Zaman Kemajuan dan Modernitas", sub: "positivisme, lalu yang irasional dan yang relatif",
    body: `
      <p class="lede">Sepanjang sebagian besar abad ini, orang Eropa terdidik percaya bahwa akal dan sains dapat menjelaskan alam dan memperbaiki masyarakat. Pada 1900 para filsuf, seorang psikolog, dan para fisikawan mulai berpendapat bahwa manusia digerakkan oleh yang irasional, dan bahwa bahkan fisika tidak memberi gambaran dunia yang tetap dan objektif: awal dari <b>modernisme</b>.</p>
      <p><b>Positivisme dan kemajuan.</b> <i>Course of Positive Philosophy</i> (Kuliah Filsafat Positif, 1830–1842) karya <b>Auguste Comte</b> mengajarkan bahwa pengetahuan melewati tahap religius dan filosofis menuju tahap akhir yang ilmiah (“positif”), dan bahwa ilmu tentang masyarakat, yang ia namai sosiologi, dapat menemukan hukum-hukumnya. Teori kuman (Louis Pasteur, 1860-an), bedah antiseptik (Joseph Lister, ${M.SCIENCE.lister}), tabel periodik, listrik, dan baja tampak membuktikannya. Karl Marx menyebut sosialismenya ilmiah; novelis realis mempelajari masyarakat seperti ilmuwan (7.8).</p>
      <p><b>Yang irasional.</b> Pemikir-pemikir berikutnya menekankan dorongan, kehendak, dan perjuangan di atas akal:</p>
      <table class="data">
        <tr><th>tahun</th><th>siapa</th><th>gagasan</th></tr>
        ${M.IDEAS.filter(d => d.side === 'new').map(d => `<tr><td>${Math.floor(d.y)}</td><td>${d.who}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p><b>Friedrich Nietzsche</b> menyatakan “Tuhan telah mati,” menyerang moralitas Kristen dan kelas menengah sebagai moralitas budak, serta memuji kehendak untuk berkuasa dan “manusia unggul” yang akan menciptakan nilainya sendiri. <b>Henri Bergson</b> lebih menghargai intuisi dan daya hidup daripada analisis. <b>Georges Sorel</b> berpendapat bahwa kaum buruh membutuhkan sebuah mitos, yaitu pemogokan umum, dan kekerasan untuk menggerakkan mereka, bukan program yang bernalar. Gagasan-gagasan seperti itu memperkuat keyakinan bahwa konflik dan perjuangan membawa kemajuan.</p>
      <p><b>Freud.</b> Dokter asal Wina <b>Sigmund Freud</b>, dalam <i>The Interpretation of Dreams</i> (Tafsir Mimpi, bertanggal 1900), menggambarkan pikiran yang sebagian besar tersembunyi dari dirinya sendiri: keinginan dan ingatan tak sadar, banyak yang bersifat seksual dan berasal dari masa kanak-kanak, bergulat dengan diri yang sadar dan dengan hati nurani, lalu muncul dalam mimpi, salah ucap, dan neurosis. Psikoanalisis menjadikan yang irasional sebagai bagian dari kodrat manusia.</p>
      <p><b>Fisika baru.</b> Hukum Newton menggambarkan alam semesta sebagai mesin jam, dengan ruang dan waktu absolut, serta materi yang dapat diukur dengan tepat. Sinar-X (${M.SCIENCE.xrays}) dan radioaktivitas (Becquerel ${M.SCIENCE.becquerel}; Marie dan Pierre Curie) menunjukkan bahwa atom tidak padat dan tidak berubah; <b>Max Planck</b> mengusulkan (1900) bahwa energi datang dalam paket, kuanta, awal dari <b>mekanika kuantum</b>; relativitas khusus <b>Albert Einstein</b> (${idea('einstein').y}) membuat waktu dan ruang relatif terhadap pengamat. Fisika Newton tetap berlaku untuk hal-hal sehari-hari, tetapi tidak lagi dianggap sebagai gambaran akhir yang objektif tentang alam.</p>
      <p>Gambar ini: ${red('red')} mesin jam Newton, sebuah orrery yang orbitnya mulai goyah saat abad berakhir, dan ${blue('blue')} permukaan pikiran Freud, yang sebagian besar berada di bawah; pada garis waktu, tiap gagasan muncul pada tahunnya, ${red('red')} yang penuh keyakinan, ${blue('blue')} yang mengguncang.</p>
`,
    cam: { target: [ST.mod + 0.5, 0.8, 1.2], az: 0, el: 22, dist: 50 }, lit: 'orrery', look: {}, scene: 'mod',
    fig: "Dari kepastian menuju keraguan",
  },
  {
    kicker: '7.6', title: "Imperialisme Baru: Motivasi dan Metode", sub: "mengapa Eropa menaklukkan, dan bagaimana ia mampu",
    body: `
      <p class="lede">Sejak sekitar 1870 negara-negara besar Eropa merebut sebagian besar Afrika dan banyak wilayah Asia dalam ledakan penaklukan yang disebut <b>Imperialisme Baru</b>. Mereka menginginkan pasar, bahan mentah, dan gengsi; mereka meyakinkan diri bahwa itu adalah tugas peradaban; dan senjata, kapal, serta obat-obatan baru membuatnya murah.</p>
      <p><b>Motif.</b></p>
      <table class="data">
        <tr><th>motif</th><th>contoh</th></tr>
        <tr><td>ekonomi: bahan mentah, pasar, investasi</td><td>karet, minyak sawit, kapas, tembaga, emas, dan berlian; saluran bagi barang pabrik dan modal</td></tr>
        <tr><td>strategis dan persaingan antarnegara</td><td>Inggris menjaga jalur ke India (Mesir, Suez, Tanjung Harapan); Prancis memulihkan gengsi setelah 1871; Jerman dan Italia menginginkan koloni sebagaimana layaknya negara besar; stasiun pengisian batu bara untuk angkatan laut bertenaga uap</td></tr>
        <tr><td>keunggulan budaya dan ras</td><td><i>mission civilisatrice</i> (misi peradaban) Prancis; “The White Man’s Burden” (“Beban Orang Kulit Putih”) karya Kipling (1899); Darwinisme Sosial; para misionaris</td></tr>
      </table>
      <p>Pada <b>Konferensi Berlin</b> (${M.BERLIN_CONF.from}–${M.BERLIN_CONF.to}), yang dipanggil oleh Bismarck, ${M.BERLIN_CONF.powers} negara, tanpa satu pun wakil Afrika, menetapkan aturan untuk mengklaim Afrika: sebuah klaim memerlukan “pendudukan efektif.” Sekitar ${M.AFR.share1870}% Afrika berada di bawah kekuasaan Eropa pada 1870 dan sekitar ${M.AFR.share1914}% pada 1914. Sementara itu koloni-koloni lama Eropa di benua Amerika telah merdeka secara politik, meski tidak secara ekonomi: Amerika Latin masih menjual bahan mentah kepada Inggris dan meminjam darinya.</p>
      <table class="data">
        <tr><th>tahun</th>${M.LANDSHARE.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>tanah yang dikuasai orang Eropa dan keturunannya</td>${M.LANDSHARE.map(([, p]) => `<td>${p}%</td>`).join('')}</tr>
      </table>
      <p>(Angka D. K. Fieldhouse, seperti dikutip oleh Daniel Headrick; angka ini mencakup benua Amerika.)</p>
      <p><b>Metode: senjata.</b> Peluru Minié (${M.TECH.minie}), peluru untuk senapan laras beralur; senapan isi belakang, yang cepat diisi sambil tiarap; dan <b>senapan Maxim</b> (${M.TECH.maxim}), senapan mesin otomatis penuh yang pertama. Di Omdurman, Sudan (${M.OMDURMAN.y}), sekitar ${n(M.OMDURMAN.sudaneseDead[0])}–${n(M.OMDURMAN.sudaneseDead[1])} orang Sudan tewas (perkiraan berbeda-beda) dibandingkan sekitar ${M.OMDURMAN.britishDead} korban tewas Inggris dan Mesir.</p>
      <p><b>Komunikasi dan transportasi.</b> Kapal uap dan kapal meriam sungai membawa pasukan ke pedalaman; Terusan Suez (${M.TECH.suez}) memangkas pelayaran ke India; rel kereta membuka wilayah pedalaman; telegraf memungkinkan London dan Paris memerintah koloni-koloni jauh dalam hitungan jam; fotografi membawa gambar imperium pulang.</p>
      <p><b>Kedokteran.</b> <b>Kina</b> (diisolasi ${M.TECH.quinine}) melindungi orang Eropa dari malaria, sehingga Afrika tropis tidak lagi menjadi “kuburan orang kulit putih”; teori kuman Pasteur, antiseptik dan anestesi, serta proyek kesehatan masyarakat menurunkan angka kematian di kota-kota dan pasukan kolonial.</p>
      <p>Gambar ini menunjukkan perebutan itu petak demi petak, ${M.AFR.from}–${M.AFR.to}: ${red('red')} kekuasaan Inggris, ${blue('blue')} Prancis, abu-abu negara besar lainnya (raja Belgia, Jerman, Portugal, Italia, Spanyol); dalam warna kertas, Etiopia dan Liberia, yang masih merdeka pada 1914.</p>
`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 74 }, lit: 'britain', look: {}, scene: 'afr',
    fig: "Perebutan Afrika, 1870–1914",
  },
  {
    kicker: '7.7', title: "Dampak Global Imperialisme", sub: "persaingan, perdebatan, dan perlawanan",
    body: `
      <p class="lede">Imperium mengubah Eropa sekaligus tanah-tanah yang dikuasainya: imperium menegangkan aliansi, memecah pendapat di dalam negeri, mengubah apa yang dilukis para seniman, dan memicu perlawanan yang pada 1914 berubah menjadi nasionalisme modern.</p>
      <p><b>Ketegangan diplomatik.</b> Persaingan kolonial berkali-kali membawa negara-negara besar ke ambang perang. Di <b>Fashoda</b> di hulu Sungai Nil (${ans('fashoda').y}), sebuah pasukan Inggris bertemu dengan pasukan kecil Prancis; Prancis mundur, lalu memilih bersahabat dengan Inggris (1904). Dalam <b>krisis Maroko</b> Jerman berusaha memutus persahabatan itu: Wilhelm II mendarat di Tangier (${ans('tangier').y}) untuk mendukung kemerdekaan Maroko, tetapi pada Konferensi Algeciras (1906) hanya Austria-Hongaria yang mendukung Jerman; ketika sebuah kapal meriam Jerman tiba di Agadir (${ans('agadir').y}), Inggris kembali berpihak pada Prancis. Setiap krisis mempererat Entente dan memperdalam ketakutan Jerman akan pengepungan.</p>
      <p><b>Perdebatan di dalam negeri.</b> Imperialisme digemari liga-liga nasionalis, seperti Liga Pan-Jerman (${M.DEBATE.panGerman}), dan pers murah; tetapi diserang pihak lain. Ekonom Inggris <b>J. A. Hobson</b> (<i>Imperialism: A Study</i>, ${M.DEBATE.hobson}) berpendapat bahwa imperium melayani para investor, bukan bangsa; <b>Lenin</b> (<i>Imperialism, the Highest Stage of Capitalism</i>, ${M.DEBATE.lenin}) menyebutnya tahap terakhir kapitalisme. <b>Asosiasi Reformasi Kongo</b> (${M.DEBATE.congoReform}) membongkar kerja paksa dan pemotongan anggota tubuh di Kongo milik Raja Leopold II, dan Belgia mengambil alih koloni itu darinya pada 1908. Perang Boer (${M.DEBATE.boer[0]}–${M.DEBATE.boer[1]}), dengan kamp-kamp konsentrasinya, mengguncang kepercayaan diri Inggris.</p>
      <p><b>Budaya.</b> Perjumpaan dengan bangsa-bangsa lain mengubah seni Eropa: cetakan Jepang mengilhami kaum Impresionis dan Van Gogh, Gauguin melukis Tahiti, dan topeng Afrika membentuk Kubisme Picasso (7.8). Pameran dan novel seperti <i>Heart of Darkness</i> karya Conrad (1899) membawa imperium pulang.</p>
      <p><b>Tanggapan terhadap imperium.</b></p>
      <table class="data">
        <tr><th>tahun</th><th>tempat</th><th>peristiwa</th></tr>
        ${M.ANSWERS.filter(a => a.kind === 'resist').map(a => `<tr><td>${a.y}</td><td>${a.name}</td><td>${a.text}</td></tr>`).join('')}
      </table>
      <p>Terutama ketika orang non-Eropa mempelajari gagasan Barat tentang kebebasan dan kebangsaan, mereka membalikkannya melawan para penguasa mereka: Kongres Nasional India (${ans('congress').y}) menuntut pemerintahan sendiri; Jepang memodernisasi ekonomi, tentara, dan pemerintahannya setelah <b>Restorasi Meiji</b> (${ans('meiji').y}), mengalahkan Tiongkok (1895) dan Rusia (1905), dan menunjukkan bahwa negara non-Eropa dapat menyamai negara-negara besar.</p>
      <p>Gambar ini adalah dunia pada 1914: ${red('red')} kekuasaan Inggris, ${blue('blue')} Prancis, abu-abu negara Eropa lainnya; pin tinta muncul pada jawaban terhadap imperium, pin warna kertas pada krisis antarnegara besar.</p>
`,
    cam: { target: [ST.emp, 0, 0.4], az: 0, el: 76, dist: 82 }, lit: 'answers', look: {}, scene: 'emp',
    fig: "Imperium-imperium Eropa pada 1914",
  },
  {
    kicker: '7.8', title: "Budaya dan Seni Abad ke-19", sub: "Romantisisme, Realisme, seni modern",
    body: `
      <p class="lede">Seni abad kesembilan belas berayun antara perasaan dan fakta: kaum Romantik meninggalkan aturan klasik untuk melukiskan emosi, alam, dan bangsa; kaum Realis menampilkan rakyat biasa dan masalah sosial; dan seniman modern meninggalkan representasi, sering kali membuat publik murka.</p>
      <p><b>Romantisisme</b> (sekitar 1800–1850) menolak akal dingin Pencerahan dan aturan Neoklasisisme demi emosi, intuisi, alam, individu, yang supernatural, dan masa lalu bangsa. Pelukisnya: <i>Third of May 1808</i> karya Francisco Goya (${M.ARTS.goya}); sosok-sosok kesepian karya Caspar David Friedrich di hadapan bentang alam luas (<i>Wanderer above the Sea of Fog</i>, sekitar ${M.ARTS.wanderer}); badai dan uap karya J. M. W. Turner; pedesaan karya John Constable (<i>The Hay Wain</i>, ${M.ARTS.hayWain}); <i>Liberty Leading the People</i> karya Eugène Delacroix (${M.ARTS.liberty}). Para komponis meregangkan bentuk klasik untuk mengungkapkan perasaan dan bangsa: Simfoni Kesembilan Beethoven (${M.ARTS.ninth}), mazurka Polandia karya Chopin, opera-opera Wagner tentang mitos Jerman, Tchaikovsky. Para penulis menanggapi revolusi Prancis dan revolusi industri: Wordsworth dan Coleridge (<i>Lyrical Ballads</i>, ${M.ARTS.lyrical}), Goethe, Byron (yang gugur demi kemerdekaan Yunani), Percy Shelley, Keats, <i>Frankenstein</i> karya Mary Shelley (${M.ARTS.frankenstein}), peringatan terhadap sains tanpa batas, dan Victor Hugo.</p>
      <p><b>Realisme</b> (sekitar 1840–1880) menyusul kegagalan 1848 dan bangkitnya sains dan industri: seniman dan penulis berusaha menggambarkan kehidupan apa adanya, terutama kehidupan para pekerja dan petani, dan membongkar masalah sosial. <i>Stone Breakers</i> karya Gustave Courbet (${M.ARTS.stoneBreakers}); <i>The Gleaners</i> karya Jean-François Millet (${M.ARTS.gleaners}); karikatur politisi dan pengacara karya Honoré Daumier; novel-novel Balzac, Charles Dickens (<i>Hard Times</i>, ${M.ARTS.hardTimes}), George Eliot (Mary Ann Evans), Dostoevsky (<i>Crime and Punishment</i>, ${M.ARTS.crime}), Tolstoy (<i>War and Peace</i>, ${M.ARTS.war}), Thomas Hardy, dan Émile Zola, yang <i>Germinal</i>-nya (${M.ARTS.germinal}) bercerita tentang mogok kerja para penambang batu bara.</p>
      <p><b>Seni modern</b> bergerak dari yang representasional menuju yang subjektif, abstrak, dan ekspresif:</p>
      <table class="data">
        <tr><th>aliran</th><th>seniman</th><th>apa yang baru</th></tr>
        <tr><td>Impresionisme (pameran pertama ${M.ARTS.firstShow})</td><td>Claude Monet, Edgar Degas</td><td>cahaya dan momen sekilas, dengan sapuan cepat yang terlihat, sering di ruang terbuka; namanya berasal dari ejekan terhadap <i>Impression, Sunrise</i> karya Monet (${M.ARTS.sunrise})</td></tr>
        <tr><td>Pasca-Impresionisme</td><td>Paul Cézanne, Vincent van Gogh</td><td>struktur dan emosi: bentuk padat Cézanne, warna berputar Van Gogh (<i>The Starry Night</i>, ${M.ARTS.starry})</td></tr>
        <tr><td>Fauvisme (${M.ARTS.fauves})</td><td>Henri Matisse</td><td>warna murni yang tidak alami untuk ekspresi</td></tr>
        <tr><td>Kubisme (sejak ${M.ARTS.demoiselles})</td><td>Pablo Picasso, Georges Braque</td><td>benda dipecah menjadi bidang-bidang, dilihat dari beberapa sisi sekaligus</td></tr>
      </table>
      <p>Banyak penonton percaya seni harus menampilkan nilai-nilai bersama yang diidealkan seperti keindahan dan patriotisme, dan merasa tersinggung: kritikus mencemooh kaum Impresionis, dan pementasan perdana <i>Rite of Spring</i> karya Stravinsky di Paris (${M.ARTS.rite}) berakhir ricuh.</p>
      <p>Gambar ini: empat easel yang dilukis bergiliran, kanvas Romantik, Realis, Impresionis, dan Kubis, ${red('red')} pada masing-masing hal yang menjadi pokok lukisannya.</p>
`,
    cam: { target: [ST.art, 1.9, 0], az: 0, el: 10, dist: 49 }, lit: 'monet', look: {}, scene: 'art',
    fig: "Empat easel",
  },
  {
    kicker: '7.9', title: "Kausalitas dalam Perspektif Abad ke-19 dan Perkembangan Politik", sub: "nasionalisme, imperium, dan jalan menuju 1914",
    body: `
      <p class="lede">Menjelaskan kausalitas berarti membedakan sebab utama dari sebab sekunder dan menelusuri akibat hingga akibat-akibatnya sendiri. Unit 7 bertanya bagaimana gerakan nasionalis dan imperialis memengaruhi stabilitas Eropa dan dunia: sebagian besar dengan merongrongnya.</p>
      <table class="data">
        <tr><th>sebab</th><th>akibat</th></tr>
        <tr><td>penindasan tatanan Wina terhadap kaum liberal dan nasionalis</td><td>revolusi pada 1820, 1830, dan 1848</td></tr>
        <tr><td>kegagalan 1848; bubarnya Konser Eropa akibat Perang Krimea</td><td>unifikasi lewat Realpolitik: Cavour, Garibaldi, Bismarck</td></tr>
        <tr><td>Jerman yang bersatu dan berindustri</td><td>keseimbangan kekuatan baru; aliansi Bismarck untuk mengisolasi Prancis</td></tr>
        <tr><td>pemecatan Bismarck (1890), angkatan laut Jerman dan <i>Weltpolitik</i></td><td>Aliansi Prancis-Rusia, Entente Cordiale, Entente Tripel</td></tr>
        <tr><td>industri, nasionalisme, Darwinisme Sosial, teknologi baru</td><td>Imperialisme Baru; krisis kolonial (Fashoda, Maroko)</td></tr>
        <tr><td>kemunduran Utsmaniyah dan nasionalisme Balkan</td><td>krisis 1878, 1908, 1912–1913, dan Sarajevo, 1914</td></tr>
        <tr><td>Darwin, fisika baru, Freud, Nietzsche</td><td>keraguan terhadap akal dan pengetahuan objektif: modernisme</td></tr>
      </table>
      <p><b>Menimbang sebab.</b> Nasionalisme membangun sekaligus meruntuhkan negara: ia menyatukan Italia dan Jerman tetapi mengancam Austria-Hongaria dan Kekaisaran Utsmaniyah dengan perpecahan. Imperialisme mengekspor persaingan Eropa tetapi, untuk sementara, juga memberinya saluran jauh dari Eropa; setelah 1900 krisis di luar negeri kembali memengaruhi aliansi di dalam negeri. Sistem aliansi dimaksudkan untuk mencegah perang; pada 1914 sistem itu berarti pertengkaran antara Austria-Hongaria dan Serbia dapat menyeret setiap negara besar.</p>
      <p><b>Kesinambungan dan perubahan.</b> Keseimbangan kekuatan, monarki dinastik, dan diplomasi negara besar bertahan dari 1815 hingga 1914; yang berubah adalah kekuatan politik massa, nasionalisme, dan kekuatan industri di belakangnya.</p>
      <p>Gambar ini adalah abad itu pada satu garis: tiap peristiwa muncul pada tahunnya di barisnya, ${red('red')} bangsa dan unifikasi, ${blue('blue')} aliansi dan imperium, abu-abu gagasan dan seni, dan busur menghubungkan sebab dengan akibat.</p>
`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Abad itu pada satu garis",
  },
];

const ev = (y, list, f) => { const e = f(y); return e ? `${Math.floor(e.y)}: ${e.text}` : '—'; };
const latest = (pow, s) => { const y = M.afrYear(s.c), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const step = (side, s) => { const y = M.uniYear(s.c), done = M.STEPS.filter(r => r.side === side && r.d0 <= y); return [['year', `${Math.floor(y)}`], ['latest', done.length ? done[done.length - 1].name : '—']]; };
const bloc = (k, s) => { const y = M.allyYear(s.c); return Object.entries(M.POWERS).filter(([p]) => M.blocOf(p, y) === k).map(([, p]) => p.name).join(', ') || 'none'; };

export const PLATES = {
  italy: { text: "Italia, bersatu di sekitar Kerajaan Sardinia (Piedmont): Lombardia (1859), kadipaten-kadipaten tengah (1860), selatan yang direbut Garibaldi serta Marche dan Umbria (1860), Venetia (1866), Roma (1870). Savoy dan Nice jatuh ke Prancis pada 1860.", facts: s => step('it', s) },
  germany: { text: "Jerman, bersatu di sekitar Prusia: Schleswig-Holstein (1864), Hanover dan negara-negara utara yang dicaplok (1866), Konfederasi Jerman Utara (1867), negara-negara selatan dan Alsace-Lorraine (1871).", facts: s => step('de', s) },
  austria: { text: "Kekaisaran Austria: dikalahkan Prancis dan Piedmont pada 1859 dan oleh Prusia pada 1866, ia kehilangan Lombardia dan Venetia serta disingkirkan dari Jerman; Trentino dan Trieste tetap milik Austria (“Italia yang belum ditebus”).", facts: () => [["Solferino", '1859'], ["Königgrätz", '1866'], ["Kompromi", `${M.NATS.ausgleich}`]] },
  uniplaces: { text: "Turin, ibu kota Piedmont; Marsala, tempat pasukan Seribu mendarat; Roma; Berlin; Königgrätz (1866); Sedan, tempat Napoleon III menyerah (1870).", facts: s => [['latest', ev(M.uniYear(s.c), M.UNI_EVENTS, M.uniEvent)]] },
  triple: { text: "Jerman dan mitra-mitranya: Liga Tiga Kaisar Bismarck (1873), Aliansi Ganda (1879), Aliansi Tripel (1882), dan Perjanjian Reasuransi (1887); setelah 1890 Aliansi Tripel Jerman, Austria-Hongaria, dan Italia.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["bersekutu dengan Jerman", bloc('red', s)]] },
  entente: { text: "Entente: Aliansi Prancis-Rusia (1894), Entente Cordiale (1904), Konvensi Anglo-Rusia (1907).", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["Entente", bloc('blue', s)]] },
  isolated: { text: "Negara besar tanpa mitra: Prancis, diisolasi Bismarck sampai 1894; Inggris, dalam “isolasi gemilang” sampai 1904; Rusia, dilepas pada 1890.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ['isolated', bloc('dark', s)]] },
  crises: { text: "Kongres Berlin (1878), krisis Maroko pertama di Tangier (1905), pencaplokan Bosnia (1908), Perang Balkan (1912–1913), dan pembunuhan di Sarajevo (1914).", facts: s => [['latest', ev(M.allyYear(s.c), M.ALLY_EVENTS, M.allyEvent)]] },
  austria15: { text: "Kekaisaran Austria tahun 1815: bangsa Jerman, Magyar, Ceko, Polandia, Italia, Slavia Selatan, dan lainnya di bawah satu dinasti, itulah sebabnya Metternich paling takut pada nasionalisme.", facts: () => [['chancellor', "Metternich, sampai 1848"], ["Dekret Carlsbad", `${M.VIENNA.carlsbad}`]] },
  greatpowers: { text: "Negara besar lain dalam Konser Eropa: Inggris, Prancis (diterima kembali pada 1818), Prusia, dan Rusia.", facts: () => [["Kongres Wina", `${M.VIENNA.from}–${M.VIENNA.to}`]] },
  ottoman: { text: "Kekaisaran Utsmaniyah yang merosot: Yunani meraih kemerdekaan pada 1830, Serbia dan kepangeranan-kepangeranan Rumania meraih otonomi; kelemahannya, “Masalah Timur,” menyeret negara-negara besar.", facts: () => [['Greece', "merdeka 1830"]] },
  revolts: { text: "Pemberontakan melawan tatanan Wina: 1820–1825 (Spanyol, Napoli, Yunani, kaum Dekabris), 1830 (Paris, Brussel, Warsawa), 1848–1849 (di seluruh Eropa tengah).", facts: s => { const r = M.ctxEvent(M.ctxYear(s.c)); return r ? [[`${Math.floor(r.y)}`, r.name], ['', r.text]] : [['from', `${M.CTX.from}`]]; } },
  crimea: { text: `Perang Krimea (${M.CRIMEA.from}–${M.CRIMEA.to}): Rusia melawan Utsmaniyah, Inggris, dan Prancis, serta Piedmont sejak ${M.CRIMEA.piedmont}; Sevastopol jatuh setelah pengepungan panjang. Perang ini mengakhiri Konser Eropa.`, facts: () => [['treaty', M.CRIMEA.treaty]] },
  romantic: { text: "Nasionalisme romantik: bangsa sebagai roh yang hidup, yang ditemukan dalam dongeng rakyat, lagu, dan bahasa. Pidato Fichte (1807–1808); dongeng Grimm (1812).", facts: () => [["Grimm", `${M.NATS.grimm}`]] },
  liberal: { text: "Nasionalisme liberal: bangsa-bangsa merdeka di bawah konstitusi, dengan parlemen terpilih dan hak-hak. Mazzini mendirikan Italia Muda pada 1831.", facts: () => [["Italia Muda", `${M.NATS.mazzini}`]] },
  state: { text: "Nasionalisme konservatif: Napoleon III, Cavour, dan Bismarck memakai plebisit, pemilu, dan perang untuk memperkuat negara, menggabungkan negara-negara kecil di bawah satu mahkota.", facts: () => [['Italy', `${M.ITALY.kingdom}`], ['Germany', `${M.GERMANY.empire}`]] },
  racial: { text: "Nasionalisme rasial dan chauvinisme: bangsa sebagai ras dengan musuh dalam negeri; anti-Semitisme baru Stoecker dan Lueger; kasus Dreyfus (1894–1906).", facts: () => [["Dreyfus dihukum", `${M.NATS.dreyfus}`], ['“J’accuse…!”', `${M.NATS.zola}`]] },
  zion: { text: "Zionisme: nasionalisme Yahudi, sebagai jawaban atas anti-Semitisme. Negara Yahudi karya Herzl (1896); Kongres Zionis Pertama di Basel (1897).", facts: () => [["Negara Yahudi", `${M.NATS.herzl}`], ["Basel", `${M.NATS.basel}`]] },
  langs: { text: "Bahasa-bahasa Austria-Hongaria dalam sensus 1910, persen dari seluruh penduduknya. Kompromi 1867 membagi kekuasaan antara penutur bahasa Jerman dan Hongaria, yang bersama-sama kurang dari separuh.", facts: () => M.AH1910.langs.slice(0, 5).map(([k]) => [k, `${lang(k)}%`]) },
  tree: { text: "Pohon Darwin: setiap spesies berasal, dengan modifikasi, dari leluhur bersama; seleksi alam mempertahankan variasi yang cocok dengan tiap lingkungan.", facts: () => [["sketsa buku catatan", `${M.TREE.notebook}`], ["Asal-usul", `${M.TREE.origin}`]] },
  lineage: { text: "Satu garis keturunan, dari leluhur bersama hingga satu spesies hidup. The Descent of Man (1871) menempatkan manusia dalam pohon yang sama.", facts: () => [["Descent of Man", `${M.TREE.descent}`]] },
  extinct: { text: "Garis yang punah: sebagian besar spesies yang pernah hidup sudah punah, dikenal dari fosil.", facts: () => [['evidence', "fosil, pemuliaan, geografi spesies"]] },
  origin: { text: "On the Origin of Species (1859): seleksi alam, dengan bukti fosil, pemuliaan, dan Galápagos.", facts: () => [["Beagle", `${M.TREE.beagle[0]}–${M.TREE.beagle[1]}`], ["bersama Wallace", `${M.TREE.wallace}`]] },
  spencer: { text: "Darwinisme Sosial: “survival of the fittest” Herbert Spencer, diterapkan pada kelas, bangsa, dan ras; eugenika Galton.", facts: () => [["Spencer", `${M.TREE.spencer}`], ['eugenics', `${M.TREE.galton}`]] },
  orrery: { text: "Alam semesta mesin jam: hukum Newton, ruang dan waktu absolut, seperti yang dipercayai kaum positivis. Kuanta (1900) dan relativitas (1905) mengguncangnya.", facts: s => { const d = M.ideaNow(M.modYear(s.c)); return [['year', `${Math.floor(M.modYear(s.c))}`], ['latest', d ? `${d.who}` : '—']]; } },
  mind: { text: "Pikiran Freud, dalam gambaran umumnya: yang sadar sedikit di atas permukaan, yang tak sadar, keinginan dan ingatan, sebagian besar di bawah.", facts: () => [["Tafsir Mimpi", "1900 (terbit akhir 1899)"]] },
  ideas: { text: "Dari kepastian menuju keraguan: Comte, Darwin, dan Marx; lalu Nietzsche, Freud, Planck, Einstein, Bergson, dan Sorel.", facts: () => M.IDEAS.map(d => [`${Math.floor(d.y)}`, d.who]) },
  britain: { text: "Imperium Afrika Inggris: Mesir (diduduki 1882) dan Sudan, Afrika Timur, Tanjung Harapan dan republik-republik Boer, kedua Rhodesia, serta Nigeria, Pantai Emas, Sierra Leone, dan Gambia.", facts: s => latest('br', s) },
  france: { text: "Milik Prancis: Aljazair (sejak 1830), Tunisia, dan Maroko; Afrika Barat dan Khatulistiwa Prancis; Madagaskar.", facts: s => latest('fr', s) },
  others: { text: "Negara besar lainnya: Negara Bebas Kongo milik Leopold II (milik Belgia sejak 1908); Togo, Kamerun, Afrika Barat Daya, dan Afrika Timur milik Jerman; Angola, Mozambik, dan Guinea milik Portugal; Eritrea, Somaliland, dan Libya milik Italia; Sahara dan Guinea milik Spanyol.", facts: s => latest('ot', s) },
  independent: { text: "Etiopia dan Liberia, dua negara Afrika yang masih merdeka pada 1914. Etiopia mengalahkan Italia di Adwa pada 1896.", facts: () => [["Adwa", '1896'], ["Liberia", "merdeka 1847"]] },
  afrplaces: { text: "Terusan Suez (1869); Adwa (1896); Omdurman (1898), tempat senapan mesin menumbangkan pasukan Mahdi; Fashoda (1898), tempat Inggris dan Prancis berhadapan.", facts: s => [['latest', ev(M.afrYear(s.c), M.AFR_EVENTS, M.afrEvent)]] },
  britemp: { text: "Imperium Inggris pada 1914: India, dominion (Kanada, Australia, Selandia Baru, Afrika Selatan), dan koloni di seluruh Afrika dan Asia.", facts: () => [["India", "Pemerintahan Mahkota sejak 1858"]] },
  fremp: { text: "Imperium Prancis pada 1914: Afrika Utara dan Barat, Afrika Khatulistiwa, Madagaskar, dan Indocina, yang terbesar kedua.", facts: () => [["Indocina", '1887']] },
  otemp: { text: "Imperium Eropa lainnya: Kongo Belgia; Afrika Jerman dan Nugini; Hindia Belanda; Angola dan Mozambik Portugis; Libya, Eritrea, dan Somalia Italia; Sahara Spanyol.", facts: () => [["Hindia Belanda", "yang terkaya di antaranya"]] },
  europe14: { text: "Negara imperial Eropa di tanah airnya.", facts: () => [["bagian dari tanah dunia", `${share(1914)}% (dengan benua Amerika)`]] },
  answers: { text: "Tanggapan terhadap imperium: pemberontakan (Sepoy, Zulu, Boxer), mengalahkan penyerbu (Adwa), modernisasi (Jepang Meiji), dan nasionalisme (Kongres Nasional India).", facts: s => { const a = M.answerNow(M.empYear(s.c)); return a ? [[`${a.y}`, a.name], ['', a.text]] : [['from', `${M.EMP.from}`]]; } },
  crises7: { text: "Krisis antarnegara besar karena imperium: Fashoda (1898), Tangier (1905), Agadir (1911).", facts: () => M.ANSWERS.filter(a => a.kind === 'crisis').map(a => [a.name, `${a.y}`]) },
  friedrich: { text: "Romantisisme: pengembara kesepian karya Friedrich di atas lautan kabut, alam yang luas dan individu yang kecil.", facts: () => [['when', M.EASELS[0].when]] },
  millet: { text: "Realisme: The Gleaners karya Millet (1857), tiga perempuan miskin memungut sisa panen.", facts: () => [['when', M.EASELS[1].when]] },
  monet: { text: "Impresionisme: Impression, Sunrise karya Monet (1872), pelabuhan Le Havre dalam sapuan warna yang cepat; lukisan ini memberi nama bagi aliran itu.", facts: () => [["pameran pertama", `${M.ARTS.firstShow}`]] },
  picasso: { text: "Kubisme: sosok yang dipecah menjadi bidang-bidang, dilihat dari beberapa sisi sekaligus.", facts: () => [["Les Demoiselles d’Avignon", `${M.ARTS.demoiselles}`]] },
  line: { text: `Abad itu pada satu garis, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Bangsa dan unifikasi: Wina, revolusi-revolusi, Perang Krimea, unifikasi, Balkan.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Aliansi dan imperium: blok-blok, Konferensi Berlin, krisis kolonial.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Gagasan dan seni: Darwin, Spencer, kaum Impresionis, Freud dan Planck.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Setiap busur menghubungkan sebab dengan akibatnya: Wina dengan revolusi-revolusi dan Perang Krimea, Perang Krimea dengan unifikasi, Jerman dengan aliansi-aliansi dan Konferensi Berlin, Fashoda dengan Entente, Bosnia dengan Perang Balkan dan Sarajevo.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
