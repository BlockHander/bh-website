// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), D = Math.PI / 180;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0, dz = 0) => ({ target: [X + dx, 0, dz], az: 0, el: 62, dist: 62 });
const dens = d => n(Math.round(d));
const gain = Object.entries(M.CHANGE).filter(([, v]) => v > 0), loss = Object.entries(M.CHANGE).filter(([, v]) => v < 0);
const stName = st => M.STATE_NAMES[st] || st;
const merc60 = M.mercArea(60), mercG = M.mercArea(M.GREENLAND_LAT);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Berfikir secara geografi", sub: "peta, data, skala dan wilayah",
    body: `
      <p class="lede">Geografi mengajukan dua soalan tentang segala-galanya: <b>di mana</b> ia, dan <b>mengapa di situ</b>? Geografi manusia mengajukannya tentang manusia: di mana mereka tinggal, bagaimana mereka menggunakan tanah, bagaimana idea dan barangan bergerak antara tempat, dan bagaimana tempat berbeza dan berhubung.</p>
      <p>Ahli geografi menjawab dengan sekumpulan kecil alat yang digunakan berulang kali oleh seluruh kursus: <b>peta</b> (dan pilihan yang dibuat oleh setiap peta), <b>data</b> tentang tempat (dari mana ia datang dan siapa yang menggunakannya), <b>konsep ruang</b> (lokasi, tempat, jarak, corak), <b>interaksi</b> manusia dengan persekitarannya, <b>skala</b> (soalan yang sama kelihatan berbeza pada saiz kawasan yang berbeza) dan <b>wilayah</b> (bagaimana kita membahagikan dunia kepada kawasan yang bertaut).</p>
      <p>Rajah ialah peta tematik: setiap negara dinaikkan mengikut <b>ketumpatan penduduknya</b>, bilangan orang setiap kilometer persegi tanah, satu kelas pada satu masa (Bank Dunia, 2022). Dunia secara keseluruhan purata ${M.WORLD_DENSITY}. Bangladesh mempunyai ${dens(M.DENSITY['Bangladesh'])}; Mongolia ${dens(M.DENSITY['Mongolia'])}. Peta sebegini menunjukkan corak yang tidak dapat ditunjukkan jadual: orang berhimpun di Asia Selatan dan Asia Timur, Eropah dan Nil, dan meninggalkan gurun, utara jauh dan pedalaman Australia hampir kosong.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>1.1</td><td>Pengenalan kepada peta</td></tr>
        <tr><td>1.2</td><td>Data geografi</td></tr>
        <tr><td>1.3</td><td>Kuasa data geografi</td></tr>
        <tr><td>1.4</td><td>Konsep ruang</td></tr>
        <tr><td>1.5</td><td>Interaksi manusia–alam sekitar</td></tr>
        <tr><td>1.6</td><td>Skala analisis</td></tr>
        <tr><td>1.7</td><td>Analisis wilayah</td></tr>
      </table>
      <p>Unit 1 membentuk kira-kira 8–10% daripada peperiksaan AP, tetapi idea-ideanya merentasi setiap unit lain: anda akan menggunakan skala, wilayah, pereputan jarak dan pembacaan peta dalam kesemuanya.</p>
`,
    cam: { target: [ST.cover + 1, 0, 0.6], az: 0, el: 66, dist: 104 }, lit: 'density', look: {}, scene: 'cover',
    fig: "Orang setiap kilometer persegi",
  },
  {
    kicker: '1.1', title: "Pengenalan kepada peta", sub: "setiap peta ialah satu pilihan",
    body: `
      <p class="lede">Peta ialah model bumi: ia menunjukkan sesetengah perkara dan meninggalkan yang lain, dan kerana bumi bulat manakala kertas rata, setiap peta rata mencacatkan sesuatu. Membaca peta dengan baik bermaksud bertanya apa yang peta itu dibuat untuk tunjukkan, dan apa yang dikorbankannya.</p>
      <p><b>Peta rujukan</b> menunjukkan lokasi sesuatu: peta politik (sempadan, ibu negara), peta fizikal (gunung, sungai), peta jalan, <b>peta topografi</b> (ketinggian dilukis sebagai garis kontur), peta plot bagi sempadan tanah. <b>Peta tematik</b> menunjukkan corak ruang bagi satu topik:</p>
      <table class="data">
        <tr><th>peta tematik</th><th>cara data ditunjukkan</th><th>contoh</th></tr>
        <tr><td><b>koropleth</b></td><td>kawasan berwarna mengikut kadar atau kelas</td><td>kepadatan penduduk mengikut negara (muka depan)</td></tr>
        <tr><td><b>ketumpatan titik</b></td><td>satu titik bagi bilangan tertentu sesuatu</td><td>satu titik bagi setiap 10,000 orang</td></tr>
        <tr><td><b>simbol berperingkat</b></td><td>simbol yang saiznya mengikut jumlah</td><td>bulatan yang saiznya mengikut penduduk sesebuah bandar; kerusi Dewan Perwakilan (1.3)</td></tr>
        <tr><td><b>isoline</b></td><td>garis yang menyambung titik bernilai sama</td><td>kontur ketinggian, isoterma suhu</td></tr>
        <tr><td><b>kartogram</b></td><td>setiap kawasan diubah saiznya mengikut nilainya</td><td>negara dilukis mengikut penduduk: India sangat besar, Rusia kecil</td></tr>
      </table>
      <p>Peta koropleth hanya sesuai dengan kadar atau peratusan (orang setiap km², peratus), bukan jumlah mentah: kawasan luas akan kelihatan penting hanya kerana luasnya. Peta ketumpatan titik menunjukkan pengelompokan dalam sesuatu kawasan yang disembunyikan oleh peta koropleth.</p>
      <p><b>Unjuran.</b> Memindahkan bumi yang bulat ke permukaan rata mencacatkan <b>bentuk, luas, jarak atau arah</b>; unjuran memilih yang mana dikekalkan. Rajah melukis daratan yang sama dalam empat cara, dengan Greenland dalam ${red('red')} dan Afrika dalam ${blue('blue')}. Afrika ${f1(M.AREA.Africa / M.AREA.Greenland)} kali ganda lebih besar daripada Greenland.</p>
      <table class="data">
        <tr><th>unjuran</th><th>mengekalkan</th><th>mencacatkan</th></tr>
        ${M.PROJ.map(p => `<tr><td>${p.name} (${p.y})</td><td>${p.keeps}</td><td>${p.loses}</td></tr>`).join('')}
      </table>
      <p><b>Mercator</b> mengekalkan sudut, maka garis lurus ialah bearing kompas yang tetap, dan inilah yang menjadikannya peta pelayar. Harganya ialah luas: ia membesarkan setiap tempat sebanyak kuasa dua sekan latitudnya, ${f1(merc60)} kali pada 60°, ${f1(mercG)} kali pada pertengahan Greenland, sehingga Greenland kelihatan sebesar Afrika. <b>Gall–Peters</b> mengekalkan luas tetapi meregangkan kawasan tropika menjadi tinggi; Arno Peters mempromosikannya pada 1973 sebagai lebih adil kepada Selatan Global. <b>Robinson</b> ialah kompromi yang mencacatkan sedikit setiap aspek. <b>Goode homolosine</b> mengekalkan luas dan membelah lautan untuk mengekalkan bentuk benua.</p>
      <p>Bulatan ${red('red')} itu bersaiz benar yang sama di mana-mana, 5° lebarnya. Perhatikannya bergerak ke utara: pada Mercator ia membengkak; pada peta luas sama, luasnya kekal sama manakala bentuknya terhimpit.</p>
      <p><b>Skala peta</b> ialah nisbah jarak pada peta kepada jarak di atas tanah, ditulis sebagai pecahan wakil, bar skala atau perkataan. Peta <b>berskala besar</b> (1:${n(M.RF.large)}, 1 cm kepada ${M.RF.large / 100000} km) menunjukkan kawasan kecil dengan sangat terperinci; peta <b>berskala kecil</b> (1:${n(M.RF.small)}, 1 cm kepada ${n(M.rfKm(M.RF.small))} km) menunjukkan kawasan luas dengan sedikit perincian. Skala besar, perincian banyak.</p>`,
    cam: { target: [ST.maps, 0, 0.3], az: 0, el: 64, dist: 46 }, lit: 'tissot', look: {}, scene: 'maps',
    fig: "Satu dunia, empat unjuran",
  },
  {
    kicker: '1.2', title: "Data geografi", sub: "dari lapangan hingga satelit",
    body: `
      <p class="lede">Ahli geografi mengumpul data tentang tempat di lapangan dan dari ketinggian, serta daripada individu mahupun organisasi. Setiap jenis menjawab soalan yang berbeza, dan setiap satu ada had.</p>
      <p><b>Pemerhatian lapangan</b> ialah pergi ke sesuatu tempat dan merekodkannya: lakaran, gambar, bilangan trafik atau pembeli, catatan tentang guna tanah dan bangunan, temu bual. Ia memberi perincian kaya tentang satu tempat, tetapi memakan masa dan meliputi kawasan kecil. <b>Tinjauan</b> dan <b>temu bual</b> bertanya kepada orang tentang kehidupan, pilihan dan persepsi mereka; ia boleh mengukur apa yang tidak dapat dilihat satelit (mengapa orang berpindah, apa maksud sesuatu kejiranan kepada mereka), tetapi bergantung pada siapa yang menjawab dan cara soalan ditanya. Catatan pengembaraan, gambar, dokumen dasar, media dan catatan peribadi ialah sumber <b>kualitatif</b>: ia menghuraikan dan menerangkan.</p>
      <p>Data <b>banci</b> ialah kiraan kerajaan terhadap setiap orang dan isi rumah; Amerika Syarikat telah menjalankannya setiap sepuluh tahun sejak ${M.CENSUS.first}. Banci bersifat <b>kuantitatif</b>: angka mengikut kawasan, boleh dibandingkan antara tempat dan dari semasa ke semasa.</p>
      <p><b>Penderiaan jauh</b> mengumpul data dari jauh, melalui satelit, pesawat dan dron: litupan tanah, tanaman, penyebaran bandar, cahaya bandar pada waktu malam, kerosakan selepas banjir. Landsat telah merakam seluruh bumi sejak ${M.GPS.landsat}. <b>Sistem Penentududukan Sejagat (GPS)</b> menetapkan lokasi mutlak: ${M.GPS.sats} satelit (sistem ini dibina untuk sebanyak itu, dalam enam orbit kira-kira ${n(M.GPS.km)} km di atas) menyiarkan masa dan kedudukannya, dan penerima dengan ${M.GPS.need} dalam pandangan dapat mengira latitud, longitud, ketinggian dan jamnya.</p>
      <p><b>Sistem maklumat geografi (GIS)</b> ialah perisian yang menyimpan data tentang tempat dalam lapisan, setiap lapisan satu tema di atas bumi yang sama, supaya boleh diletakkan di atas satu sama lain dan dibandingkan. Penindanan menunjukkan hubungan yang tidak ditunjukkan oleh satu lapisan sahaja.</p>
      <p>Rajah ialah GIS kecil bagi Mesir: lapisan daratan, lapisan Sungai Nil (${blue('blue')}, satu garis), lapisan tempat penduduk tinggal (${red('red')}, kawasan) dan lapisan bandar (titik). Secara berasingan, setiap satu ialah fakta; apabila digabungkan, ia menunjukkan mengapa ${n(M.EGYPT.pop)} juta penduduk Mesir dengan purata ${Math.round(M.EGYPT.density)} per km² mengelirukan: kira-kira ${Math.round(M.EGYPT.share * 100)}% daripada mereka tinggal di lembah dan delta Nil, di atas kira-kira ${Math.round(M.EGYPT.land * 100)}% daripada tanah, di mana kepadatannya hampir ${n(M.egyptValley())} per km². Satelit ${red('red')} di atas merakam permukaan bumi dalam jalur ketika melintas; ${blue('blue')} satelit GPS menetapkan kedudukan penerima di Kaherah.</p>`,
    cam: { target: [ST.data, 4.4, 0.6], az: 0, el: 24, dist: 50 }, lit: 'people', look: {}, scene: 'data',
    fig: "GIS dalam lapisan",
  },
  {
    kicker: '1.3', title: "Kuasa data geografi", sub: "siapa yang menggunakannya, dan untuk apa",
    body: `
      <p class="lede">Data geografi digunakan oleh kerajaan, perniagaan dan organisasi untuk membuat keputusan pada setiap skala, daripada tempat meletakkan perhentian bas hingga cara membahagikan kuasa sesebuah negara.</p>
      <p><b>Penggubal dasar.</b> Perlembagaan AS mengaitkan perwakilan dengan banci. Selepas setiap bancian, 435 kerusi Dewan Perwakilan diagihkan semula antara negeri mengikut penduduk; negeri kemudian melukis semula garis daerah, dan kerajaan persekutuan menggunakan bilangan itu untuk membahagikan ratusan bilion dolar setahun bagi sekolah, jalan raya dan penjagaan kesihatan. Rajah menunjukkan hasil banci ${M.CENSUS.year}: ${M.moved()} kerusi berpindah daripada negeri yang berkembang perlahan kepada negeri yang berkembang pesat, ${red('red')} negeri yang beroleh (${gain.map(([s, v]) => `${stName(s)} +${v}`).join(', ')}) dan ${blue('blue')} negeri yang kehilangan (${loss.map(([s]) => stName(s)).join(', ')}, masing-masing −1). Cakera setiap negeri bersaiz mengikut kerusinya: peta simbol berperingkat. Dengan ${n(M.CENSUS.apportion)} orang dikira untuk pengagihan, satu kerusi mewakili kira-kira ${n(M.perSeat())} orang.</p>
      <table class="data">
        <tr><th>pengguna</th><th>skala</th><th>contoh</th></tr>
        <tr><td>kerajaan negara</td><td>nasional</td><td>pengagihan dan pembiayaan persekutuan daripada banci</td></tr>
        <tr><td>kerajaan negeri dan bandar</td><td>serantau, tempatan</td><td>melukis daerah; tempat membina sekolah, klinik atau laluan transit</td></tr>
        <tr><td>perniagaan</td><td>tempatan hingga global</td><td>tempat membuka kedai (pelanggan, pendapatan, pesaing, trafik); tempat meletakkan kilang atau gudang</td></tr>
        <tr><td>pertubuhan bukan kerajaan</td><td>tempatan hingga global</td><td>memetakan tempat penyakit, kebuluran atau kerosakan bencana paling teruk, untuk menghantar bantuan ke sana</td></tr>
        <tr><td>kesihatan awam</td><td>tempatan</td><td>peta kematian kolera John Snow, London, 1854</td></tr>
      </table>
      <p>Pada 1854 doktor <b>John Snow</b> memetakan kematian akibat kolera di Soho, London, dan mendapati ia berkelompok di sekitar pam air Broad Street; beliau memujuk paroki mengalihkan pemegangnya, dan peta itu menjadi kes klasik data ruang menyelesaikan masalah. Selepas gempa bumi Januari 2010 di Haiti, sukarelawan memetakan jalan dan kerosakan di Port-au-Prince daripada imej satelit dalam beberapa hari, memandu pasukan penyelamat.</p>
      <p>Data juga ialah kuasa dalam erti yang lain: siapa yang mengumpulnya, tempat dan orang mana yang dikira, dan cara ia dipetakan menentukan keputusan. Kiraan yang kurang bagi sesebuah kejiranan bermakna kurang wang dan kurang perwakilan untuknya.</p>`,
    cam: MAP(ST.power, 0, 0.8), lit: 'gain', look: {}, scene: 'power',
    fig: "Dewan Perwakilan selepas banci 2020",
  },
  {
    kicker: '1.4', title: "Konsep ruang", sub: "lokasi, tempat, jarak dan corak",
    body: `
      <p class="lede">Beberapa idea membolehkan ahli geografi menerangkan lokasi sesuatu dan hubungan antara tempat: lokasi, tempat, ruang, jarak dan corak.</p>
      <p><b>Lokasi mutlak</b> ialah kedudukan pada grid bumi: latitud dan longitud (${M.PLACE.name}, kira-kira ${M.PLACE.lat}° U, ${Math.abs(M.PLACE.lon)}° B) atau alamat jalan. <b>Lokasi relatif</b> ialah kedudukan berhubung tempat lain: “di Sungai Potomac, antara Maryland dan Virginia, antara Baltimore dan Richmond.” Lokasi relatif berubah apabila hubungan berubah; lokasi mutlak tidak.</p>
      <p><b>Tempat</b> ialah lokasi yang bermakna: ciri fizikal dan manusianya, serta <b>rasa tempat</b> yang dikaitkan orang dengannya (rumah, tapak suci, pasukan kampung halaman). <b>Ruang</b> ialah kawasan antara tempat, dan cara sesuatu disusun di dalamnya.</p>
      <p><b>Jarak</b> boleh bersifat mutlak (kilometer, batu) atau relatif (masa perjalanan, kos). <b>Pemampatan masa-ruang</b>, istilah David Harvey, ialah pengecutan jarak relatif apabila pengangkutan dan komunikasi menjadi lebih pantas: mesej yang mengambil masa berminggu-minggu melalui kapal kini mengambil masa sesaat melalui internet. <b>Geseran jarak</b> ialah usaha yang dikenakan oleh jarak; <b>pereputan jarak</b> ialah akibatnya: interaksi antara tempat berkurang apabila jarak bertambah. Waldo Tobler menyatakannya sebagai “hukum pertama” geografi (${M.TOBLER}): segala-galanya berkaitan dengan segala-galanya, tetapi benda yang dekat lebih berkaitan daripada benda yang jauh.</p>
      <p>Rajah menunjukkan pereputan jarak di sekitar sebuah pekan pasar (angka ini hipotetikal). Orang tinggal sekata di atas tanah, tetapi bahagian yang berbelanja di pekan menjadi separuh setiap kilometer:</p>
      <table class="data">
        <tr><th>jarak</th>${[1, 2, 3, 4, 5].map(k => `<th>${k} km</th>`).join('')}</tr>
        <tr><td>pembeli bagi setiap 100 orang</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.shoppers(k)}</td>`).join('')}</tr>
        <tr><td>perjalanan dari cincin (100 orang per km²)</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.ringTrips(k)}</td>`).join('')}</tr>
      </table>
      <p>Setiap cincin mengandungi lebih ramai orang daripada cincin di dalamnya, maka jumlah dari sesuatu cincin boleh meningkat sebelum menurun: ${red('red')} pejalan kaki itu ialah pembeli. Bilangan mereka bagi setiap cincin memuncak pada 2 km walaupun bahagiannya menurun sejak kilometer pertama.</p>
      <p><b>Corak</b> ialah susunan sesuatu dalam ruang. Sesuatu itu <b>berkelompok</b> (atau beraglomerasi) apabila berdekatan, <b>bertaburan</b> apabila tersebar sekata, dan rawak apabila tidak kedua-duanya. Corak lain ialah <b>linear</b> (pekan di sepanjang sungai atau lebuh raya) atau bulat. <b>Ketinggian</b>, tinggi dari aras laut, membentuk banyak corak: iklim, pertanian dan petempatan berubah mengikutnya. Tiga papan menunjukkan ${M.PATTERN_N} titik setiap satu: berkelompok, rawak, bertaburan.</p>`,
    cam: { target: [ST.concepts + 2.2, 0.6, -1.4], az: 0, el: 46, dist: 48 }, lit: 'decay', look: {}, scene: 'concepts',
    fig: "Pereputan jarak",
  },
  {
    kicker: '1.5', title: "Interaksi manusia–alam sekitar", sub: "tanah membentuk manusia; manusia mengubah tanah",
    body: `
      <p class="lede">Manusia bergantung pada alam sekitar untuk air, makanan, tenaga dan bahan, dan mereka mengubahnya: mereka menyalirkannya, membuat teres, mengairinya, membersihkannya dan menurapnya. Setakat mana alam sekitar menghadkan manusia merupakan salah satu perdebatan tertua dalam geografi.</p>
      <p><b>Determinisme alam sekitar</b> berpendapat bahawa persekitaran fizikal, terutamanya iklim, menentukan tingkah laku manusia dan tahap pembangunan sesebuah masyarakat. Ellen Churchill Semple dan Ellsworth Huntington berhujah pada awal abad kedua puluh bahawa iklim sederhana melahirkan bangsa yang bertenaga dan maju manakala iklim tropika tidak. Idea ini digunakan untuk membenarkan penjajahan dan perkauman, dan ia gagal berdasarkan bukti: persekitaran yang serupa menempatkan masyarakat yang sangat berbeza, dan masyarakat berubah jauh lebih pantas daripada iklim.</p>
      <p><b>Posibilisme</b>, daripada ahli geografi Perancis Paul Vidal de la Blache, berpendapat bahawa alam sekitar menetapkan had dan menawarkan kemungkinan, dan manusia memilih antaranya menggunakan budaya dan teknologi mereka. Kebanyakan ahli geografi hari ini bekerja dalam semangat itu, sambil mengakui bahawa sesetengah persekitaran menjadikan sesetengah pilihan jauh lebih sukar.</p>
      <p>Rajah menunjukkan dua jawapan kepada tanah yang sukar. Di <b>Belanda</b>, kira-kira ${M.NL.below}% negara terletak di bawah aras laut; titik terendahnya ialah −${-M.NL.lowest} m. Orang Belanda membina <b>benteng</b> untuk menahan laut dan menyalirkan tanah di belakangnya menjadi <b>polder</b> (${red('red')}), mula-mula mengangkat air keluar dengan kincir angin, kemudian dengan pam stim dan elektrik. Afsluitdijk (${M.NL.afsluit}) menutup Zuiderzee dengan empangan sepanjang ${M.NL.afsluitKm} km. Dalam keratan rentas, parit terisi dengan hujan dan resapan dan kincir mengangkat air melepasi benteng ke laut (${blue('blue')}). Di pergunungan Ifugao di Filipina, petani memotong lereng bukit menjadi <b>teres</b> yang dibanjiri untuk padi, iaitu teres padi Banaue (Warisan Dunia UNESCO, ${M.TERRACE.unesco}), supaya air mengalir dari satu anak tangga ke satu anak tangga.</p>
      <p>Interaksi juga mendatangkan kemudaratan. <b>Kelestarian</b> bermaksud menggunakan sumber dengan cara yang memenuhi keperluan masa kini tanpa memusnahkannya untuk masa depan. Apabila perancang Soviet mengalihkan sungai yang mengalir ke Laut Aral untuk mengairi kapas bermula 1960-an, laut itu mengecil kepada sebahagian kecil saiznya dan pekan nelayannya terdampar. Di Great Plains, pembajakan padang rumput dan kemudian kemarau membawa kepada Dust Bowl pada 1930-an. Guna tanah (pertanian, bandar, perlombongan), penyusutan sumber seperti akuifer dan hutan, dan pencemaran semuanya ialah interaksi manusia–alam sekitar; begitu juga pemuliharaan, tenaga boleh baharu dan pemulihan tanah lembap.</p>`,
    cam: { target: [ST.hei + 3.6, -0.5, 0], az: 0, el: 14, dist: 58 }, lit: 'polder', look: {}, scene: 'hei',
    fig: "Tanah buatan manusia",
  },
  {
    kicker: '1.6', title: "Skala analisis", sub: "data yang sama, corak yang berbeza",
    body: `
      <p class="lede">Ahli geografi melihat sesuatu soalan pada <b>skala analisis</b> yang berbeza: global, serantau, nasional dan tempatan. Data yang sama, dikumpulkan pada kawasan lebih besar atau lebih kecil, boleh menunjukkan corak yang sangat berbeza, dan corak pada satu skala boleh menyembunyikan corak yang bertentangan pada skala lain.</p>
      <p>Jangan keliru antara dua makna skala. <b>Skala peta</b> ialah nisbah jarak pada peta kepada jarak di atas tanah (1.1); bar skala pada rajah menunjukkan ${M.KM_BAR} km. <b>Skala analisis</b> ialah saiz kawasan yang dikaji, atau saiz unit tempat data dikumpulkan: dunia, sebuah rantau negara, sebuah negara, negerinya, daerahnya, sebuah bandar, sebuah kejiranan.</p>
      <p>Rajah mengumpulkan satu set data, pilihan raya presiden 2020, pada dua skala. Pada skala <b>nasional</b> ia satu keputusan: Joe Biden memenangi undi popular, ${f1(M.share('biden'))}% berbanding ${f1(M.share('trump'))}% Donald Trump, daripada ${n(M.VOTE.total)} undi. Pada skala <b>negeri</b>, peta berpecah: Biden menawan ${M.BIDEN.length} negeri dan Daerah Columbia, Trump ${M.TRUMP.length}, dan undi elektoral menjadi ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}. Pada skala <b>daerah</b>, peta akan kelihatan berbeza sekali lagi: Trump menang kira-kira ${n(M.COUNTIES.trump)} daripada kira-kira ${n(M.COUNTIES.all)} daerah, kebanyakannya luar bandar dengan sedikit pengundi, manakala Biden menang daerah metropolitan yang padat penduduk. Peta mana yang “betul”? Setiap satu benar pada skalanya; setiap satu menjawab soalan yang berbeza.</p>
      <table class="data">
        <tr><th>skala analisis</th><th>soalan yang dijawabnya</th></tr>
        <tr><td>global</td><td>di mana di dunia penduduk bertambah paling pantas?</td></tr>
        <tr><td>serantau</td><td>bagaimana Asia Tenggara dibandingkan dengan Asia Selatan?</td></tr>
        <tr><td>nasional</td><td>adakah penduduk Amerika Syarikat bertambah?</td></tr>
        <tr><td>tempatan</td><td>kejiranan mana dalam sesebuah bandar yang bertambah penduduk, dan mana yang berkurang?</td></tr>
      </table>
      <p>Data yang dikumpulkan pada skala analisis besar (seluruh negara) memberi satu purata; pada skala lebih kecil (negeri, daerah) ia menunjukkan variasi di dalamnya. Purata nasional menyembunyikan perbezaan serantau dan tempatan: pendapatan per kapita sesebuah negara tidak menceritakan apa-apa tentang jurang antara wilayahnya yang terkaya dan termiskin. Memilih skala adalah sebahagian daripada hujah, jadi soalan AP sering bertanya bagaimana corak berubah apabila skala berubah.</p>`,
    cam: MAP(ST.scale, 0, 1.2), lit: 'states', look: {}, scene: 'scale',
    fig: "Satu pilihan raya pada dua skala",
  },
  {
    kicker: '1.7', title: "Analisis wilayah", sub: "wilayah formal, fungsian dan persepsi",
    body: `
      <p class="lede"><b>Wilayah</b> ialah kawasan yang berkongsi satu atau lebih ciri, atau diikat oleh hubungan. Membahagikan dunia kepada wilayah (pewilayahan) memudahkan kajian, tetapi wilayah dibuat oleh manusia, dan sempadannya sering kabur, bertindih dan dipertikaikan.</p>
      <p><b>Wilayah formal</b> (seragam atau homogen) ditakrifkan oleh ciri yang dikongsi di seluruhnya: bahasa, agama, iklim, tanaman, kerajaan. Tepinya boleh diukur, walaupun bagi ciri budaya ia sering menjadi zon peralihan yang beransur-ansur. Negara dan negeri ialah wilayah formal; begitu juga Corn Belt, atau kawasan di mana bahasa Perancis ialah bahasa utama. Rajah mula-mula menunjukkan <b>Selatan</b> seperti yang ditakrifkan oleh Biro Banci (${blue('blue')}): ${M.SOUTH.length} negeri dan Daerah Columbia, dipilih untuk statistik, dengan tepi yang tajam.</p>
      <p><b>Wilayah fungsian</b> (nodal) tersusun di sekitar <b>nod</b>, tempat pusat, dan ditakrifkan oleh hubungan dengannya: ulang-alik ke bandar, pembaca akhbar, isyarat stesen TV, kawasan penghantaran kedai piza, hab syarikat penerbangan. Ia paling kuat di nod dan pudar ke luar, mengikut pereputan jarak (1.4). Rajah kemudian menunjukkan wilayah fungsian ${M.NODE.name} (${red('red')}), tertinggi di nod, dengan aliran keluar ke ${M.LINKS.slice(0, 4).map(l => l.name).join(', ')} dan bandar lain di sekitarnya.</p>
      <p><b>Wilayah persepsi</b> (vernakular) wujud dalam fikiran orang: rasa identiti sesuatu tempat yang dikongsi, bukan garis yang diukur. “Selatan,” “Midwest,” “Timur Tengah” ialah wilayah persepsi: orang bersetuju tentang terasnya dan tidak bersetuju tentang tepinya. Adakah Texas di Selatan, atau Barat Daya? Adakah Missouri? Lapisan terakhir (gelap) ialah ilustrasi wilayah sedemikian, paling kuat di teras dan pudar ke luar; tinjauan sebenar menunjukkan bentuk yang sama.</p>
      <table class="data">
        <tr><th>wilayah</th><th>ditakrifkan oleh</th><th>sempadan</th><th>contoh</th></tr>
        <tr><td>formal</td><td>ciri yang dikongsi</td><td>boleh diukur, sering zon peralihan</td><td>sebuah negara; kawasan berbahasa Perancis; Corn Belt</td></tr>
        <tr><td>fungsian</td><td>hubungan dengan nod</td><td>di mana ikatan memudar</td><td>kawasan metropolitan; pasaran TV; zon penghantaran</td></tr>
        <tr><td>persepsi</td><td>apa yang orang percaya</td><td>kabur, berbeza mengikut siapa yang ditanya</td><td>Selatan; Midwest; Timur Tengah</td></tr>
      </table>
      <p>Wilayah bertindih dan bersarang pada skala yang berbeza (Georgia berada di Selatan Banci, dalam wilayah fungsian Atlanta dan dalam Selatan persepsi hampir semua orang), dan sempadannya dipertikaikan: tepi Timur Tengah, Eropah, Kashmir dan Tebing Barat diperdebatkan dalam peta, bilik darjah dan peperangan.</p>`,
    cam: MAP(ST.regions, 0, 0.8), lit: 'functional', look: {}, scene: 'regions',
    fig: "Tiga jenis wilayah",
  },
];

const latNow = s => M.tissotLat(s.c);
const proj = p => ({ text: `Unjuran ${p.name} (${p.y}, ${p.by}). Mengekalkan ${p.keeps}; kehilangan ${p.loses}. Digunakan untuk ${p.use}.`,
  facts: s => { const l = latNow(s), a = M.scales(p.f, 20 * D, l * D).area; return [["bulatan pada", `${f1(Math.abs(l))}° ${l < 0 ? 'S' : 'N'}`], ["dilukis pada", `${f1(a)}× luas sebenarnya`]]; } });
const seatFacts = () => [...gain, ...loss].map(([st, v]) => [stName(st), `${M.seats2010(st)} → ${M.SEATS[st]} (${v > 0 ? '+' : '−'}${Math.abs(v)})`]);

export const PLATES = {
  density: { text: "Kepadatan penduduk, orang per km² tanah, mengikut negara (Bank Dunia, 2022): peta koropleth dalam empat kelas, masing-masing dinaikkan secara bergilir. Di bawah 25 kekal rata.", facts: s => { const k = M.coverClass(s.c); return [['world', `${M.WORLD_DENSITY} setiap km²`], ['Bangladesh', dens(M.DENSITY['Bangladesh'])], ['Mongolia', dens(M.DENSITY['Mongolia'])], ["dinaikkan sekarang", k >= 0 ? M.CLASS_NAMES[k] : '—']]; } },
  ...Object.fromEntries(M.PROJ.map(p => [p.key, proj(p)])),
  tissot: { text: "Bulatan bersaiz benar yang sama (5° lebar), seperti yang dilukis setiap unjuran: indikatriks Tissot. Yang merah bergerak dari 60° S ke 70° U dan kembali; yang kelabu berdiri pada setiap 30° dan 60°.", facts: s => { const l = latNow(s); return [['latitude', `${f1(l)}°`], ["Luas Mercator", `${f1(M.mercArea(l))}×`], ["Luas Gall–Peters", `${f1(M.scales(M.peters, 20 * D, l * D).area)}×`]]; } },
  greenland: { text: `Greenland: ${n(M.AREA.Greenland)} km². Mercator melukisnya kira-kira ${f1(mercG)} kali terlalu besar, sebesar Afrika.`, facts: () => [["luas sebenar", `${n(M.AREA.Greenland)} km²`], ["Mercator, pada 72° U", `${f1(mercG)}× terlalu besar`]] },
  africa: { text: `Afrika: kira-kira ${n(M.AREA.Africa / 1e6)} juta km², ${f1(M.AREA.Africa / M.AREA.Greenland)} kali Greenland. Pada peta luas sama perbezaannya jelas.`, facts: () => [["luas sebenar", `${n(M.AREA.Africa / 1e6)} juta km²`], ["Afrika ÷ Greenland", f1(M.AREA.Africa / M.AREA.Greenland)]] },
  cities: { text: "Lapisan titik: bandar terbesar Mesir dan pekan di lembah.", facts: () => M.CITIES.map(c => [c.name, `${c.lat}° U, ${c.lon}° T`]) },
  people: { text: `Lapisan kawasan: tempat rakyat Mesir tinggal, lembah dan delta Nil (dilukis secara anggaran). Kira-kira ${Math.round(M.EGYPT.share * 100)}% penduduk di atas kira-kira ${Math.round(M.EGYPT.land * 100)}% tanah.`, facts: () => [['people', `kira-kira ${M.EGYPT.pop} juta`], ["kepadatan, seluruh negara", `${Math.round(M.EGYPT.density)} setiap km²`], ["kepadatan di tempat mereka tinggal", `kira-kira ${n(M.egyptValley())} per km²`]] },
  nile: { text: "Lapisan garis: Sungai Nil dari Tasik Nasser hingga dua cabang deltanya di Rosetta dan Damietta.", facts: () => [['flows', "dari selatan ke utara"], ['branches', "Rosetta, Damietta"]] },
  satellite: { text: `Penderiaan jauh: satelit merakam permukaan bumi dalam jalur ketika melintas, di sini dari selatan ke utara. Landsat telah berbuat demikian sejak ${M.GPS.landsat}.`, facts: s => [['pass', `${Math.round(M.satU(s.c) * 100)}% melintang`]] },
  gps: { text: `Sistem Penentududukan Sejagat: ${M.GPS.sats} satelit kira-kira ${n(M.GPS.km)} km di atas menyiarkan masa dan kedudukannya; penerima dengan ${M.GPS.need} dalam pandangan menetapkan lokasi mutlaknya.`, facts: () => [['satellites', `${M.GPS.sats}`], ["diperlukan dalam pandangan", `${M.GPS.need}`]] },
  gain: { text: "Negeri yang beroleh kerusi Dewan selepas banci 2020, dinaikkan mengikut pertambahannya.", facts: () => seatFacts().slice(0, gain.length) },
  loss: { text: "Negeri yang kehilangan satu kerusi selepas banci 2020.", facts: () => seatFacts().slice(gain.length) },
  seats: { text: `Kerusi Dewan mengikut negeri, luas cakera mengikut kerusinya (simbol berperingkat): ${M.CENSUS.house} kesemuanya. Negeri yang terlalu kecil untuk petak pada peta ini, serta Alaska dan Hawaii, ditinggalkan.`, facts: s => [['census', M.houseU(s.c) > 0.5 ? '2020' : '2010'], ["California", `${M.houseU(s.c) > 0.5 ? M.SEATS.CA : M.seats2010('CA')}`], ["Texas", `${M.houseU(s.c) > 0.5 ? M.SEATS.TX : M.seats2010('TX')}`], ["orang setiap kerusi", n(M.perSeat())]] },
  town: { text: "Sebuah pekan pasar, nod, dan negara di sekelilingnya dalam cincin 1 km. Orang kelabu berbelanja di tempat lain (hipotetikal).", facts: () => [['people', "3 bagi satu unit luas, tersebar sekata"]] },
  decay: { text: "Pereputan jarak: pejalan kaki merah ialah orang dari setiap cincin yang berbelanja di pekan. Bahagiannya menjadi separuh setiap kilometer (hipotetikal).", facts: () => [1, 2, 3, 4, 5].map(k => [`${k} km`, `${M.shoppers(k)} per 100`]) },
  curve: { text: "Pembeli bagi setiap 100 orang mengikut jarak: palang bagi setiap cincin dan lengkung pereputan melaluinya (hipotetikal).", facts: () => [["1 km", `${M.shoppers(1)}`], ["setiap km lebih jauh", `× ${M.DECAY.ratio}`]] },
  patterns: { text: `Corak: ${M.PATTERN_N} titik setiap satu, berkelompok (merah), rawak (kelabu), bertaburan (biru).`, facts: () => [['clustered', "berdekatan, dalam kumpulan"], ['dispersed', "tersebar sekata berjauhan"]] },
  sea: { text: "Laut Utara, yang permukaannya menjadi asas ukuran keratan rentas: 0 m.", facts: () => [["paras laut", "0 m"]] },
  dike: { text: "Benteng: tebing tanah liat dan pasir yang menahan laut daripada tanah yang lebih rendah daripadanya.", facts: () => [["puncak (rajah)", `+${M.SECTION.crest} m`], ["Afsluitdijk", `${M.NL.afsluit}, ${M.NL.afsluitKm} km`]] },
  polder: { text: `Polder: tanah yang disalirkan daripada laut atau tasik, di bawah aras laut, dikekalkan kering dengan mengepam. Kira-kira ${M.NL.below}% Belanda terletak di bawah aras laut.`, facts: s => [["dasar (rajah)", `−${-M.SECTION.floor} m`], ["titik terendah", `−${-M.NL.lowest} m`], ["parit kini", `−${f1(-M.ditch(s.c))} m`]] },
  mill: { text: "Kincir pengepam: angin memutar roda senduk atau skru untuk mengangkat air keluar dari parit polder melepasi benteng. Pam stim muncul pada 1800-an, pam elektrik kemudiannya.", facts: s => [["angkat kini", `${f1(-M.ditch(s.c))} m`]] },
  terraces: { text: `Teres padi Banaue di Ifugao, Filipina: lereng gunung yang dipotong menjadi anak tangga yang dibanjiri, air dialirkan dari satu ke satu yang seterusnya (Warisan Dunia UNESCO, ${M.TERRACE.unesco}).`, facts: () => [["anak tangga (rajah)", `${M.TERRACE.steps}`]] },
  nation: { text: `Negara sebagai satu unit: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}% daripada undi popular (FEC).`, facts: () => [['votes', n(M.VOTE.total)], ["Biden", `${f1(M.share('biden'))}%`], ["Trump", `${f1(M.share('trump'))}%`]] },
  states: { text: "Pilihan raya yang sama pada skala negeri, setiap satu mengikut pemenang seluruh negeri. Maine dan Nebraska juga memberikan satu undi elektoral mengikut daerah.", facts: () => [["Biden", `${M.BIDEN.length} negeri dan DC`], ["Trump", `${M.TRUMP.length} states`], ["undi elektoral", `${M.VOTE.ev.biden}–${M.VOTE.ev.trump}`]] },
  vote: { text: "Undi popular sebagai satu palang, skala nasional: biru Biden, merah Trump, kelabu semua yang lain.", facts: () => [['others', `${f1(100 - M.share('biden') - M.share('trump'))}%`]] },
  scalebar: { text: `Bar skala, satu cara menyatakan skala peta: ${M.KM_BAR} km di atas tanah.`, facts: () => [['length', `${M.KM_BAR} km`]] },
  formal: { text: `Wilayah formal: Selatan menurut Biro Banci, ${M.SOUTH.length} negeri dan DC, ditakrifkan oleh satu peraturan dan bertepi tajam.`, facts: () => [['states', `${M.SOUTH.length} dan DC`], ['kind', "formal (seragam)"]] },
  functional: { text: `Wilayah fungsian: ${M.NODE.name} dan kawasan yang dikaitkan dengannya oleh aliran harian, paling kuat di nod dan pudar ke luar (tepinya dilukis sebagai ilustrasi).`, facts: () => [['node', M.NODE.name], ["dikaitkan dengan", M.LINKS.map(l => l.name).slice(0, 4).join(', ')]] },
  perceptual: { text: "Wilayah persepsi: Selatan seperti yang dibayangkan orang, teras dan tepi yang memudar. Kekuatannya ilustrasi, bukan data tinjauan.", facts: () => [['core', "Alabama, Mississippi, Georgia, Louisiana, South Carolina"], ["tepi yang dipertikaikan", "Texas, Florida, Virginia, Kentucky, Missouri"]] },
};
