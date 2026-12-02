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
    kicker: "Bab 1", title: "Berpikir secara geografis", sub: "peta, data, skala, dan wilayah",
    body: `
      <p class="lede">Geografi mengajukan dua pertanyaan untuk segala hal: <b>di mana</b> letaknya, dan <b>mengapa di sana</b>? Geografi manusia mengajukannya tentang manusia: di mana mereka tinggal, bagaimana mereka memakai tanah, bagaimana gagasan dan barang bergerak antartempat, dan bagaimana tempat-tempat berbeda dan terhubung.</p> <p>Para ahli geografi menjawab dengan sekumpulan kecil alat yang dipakai berulang kali di seluruh pelajaran: <b>peta</b> (dan pilihan yang dibuat setiap peta), <b>data</b> tentang tempat (dari mana asalnya dan siapa yang memakainya), <b>konsep keruangan</b> (lokasi, tempat, jarak, pola), <b>interaksi</b> manusia dengan lingkungannya, <b>skala</b> (pertanyaan yang sama tampak berbeda pada ukuran wilayah yang berbeda) dan <b>wilayah</b> (cara kita membagi dunia menjadi kawasan yang saling berkaitan).</p> <p>Gambarnya adalah peta tematik: setiap negara dinaikkan setinggi <b>kepadatan penduduknya</b>, jumlah orang per kilometer persegi daratan, satu kelas pada satu waktu (Bank Dunia, 2022). Dunia secara keseluruhan rata-rata ${M.WORLD_DENSITY}. Bangladesh ${dens(M.DENSITY['Bangladesh'])}; Mongolia ${dens(M.DENSITY['Mongolia'])}. Peta seperti ini menunjukkan pola yang tidak dapat ditunjukkan tabel mana pun: orang berkerumun di Asia Selatan dan Asia Timur, Eropa, dan lembah Nil, dan meninggalkan gurun, wilayah utara yang jauh, dan pedalaman Australia nyaris kosong.</p> <table class="data"> <tr><th>topik</th><th></th></tr> <tr><td>1.1</td><td>Pengantar peta</td></tr> <tr><td>1.2</td><td>Data geografis</td></tr> <tr><td>1.3</td><td>Kekuatan data geografis</td></tr> <tr><td>1.4</td><td>Konsep keruangan</td></tr> <tr><td>1.5</td><td>Interaksi manusia dan lingkungan</td></tr> <tr><td>1.6</td><td>Skala analisis</td></tr> <tr><td>1.7</td><td>Analisis wilayah</td></tr> </table> <p>Unit 1 mencakup sekitar 8–10% ujian AP, tetapi gagasannya mengalir di setiap unit lain: kamu akan memakai skala, wilayah, peluruhan jarak, dan pembacaan peta di semuanya.</p>`,
    cam: { target: [ST.cover + 1, 0, 0.6], az: 0, el: 66, dist: 104 }, lit: 'density', look: {}, scene: 'cover',
    fig: "Orang per kilometer persegi",
  },
  {
    kicker: '1.1', title: "Pengantar peta", sub: "setiap peta adalah sebuah pilihan",
    body: `
      <p class="lede">Peta adalah model bumi: ia menunjukkan sebagian hal dan menghilangkan yang lain, dan karena bumi bulat sedangkan kertas datar, setiap peta datar pasti mendistorsi sesuatu. Membaca peta dengan baik berarti bertanya untuk apa peta itu dibuat, dan apa yang dikorbankannya.</p>
      <p><b>Peta rujukan</b> menunjukkan letak benda-benda: peta politik (batas negara, ibu kota), peta fisik (pegunungan, sungai), peta jalan, <b>peta topografi</b> (ketinggian digambar sebagai garis kontur), peta kadaster batas kepemilikan tanah. <b>Peta tematik</b> menunjukkan pola keruangan satu topik:</p>
      <table class="data">
        <tr><th>peta tematik</th><th>cara menampilkan data</th><th>contoh</th></tr>
        <tr><td><b>koroplet</b></td><td>wilayah diarsir menurut angka atau kelas</td><td>kepadatan penduduk per negara (sampul)</td></tr>
        <tr><td><b>kerapatan titik</b></td><td>satu titik untuk sejumlah tertentu benda</td><td>satu titik per 10,000 orang</td></tr>
        <tr><td><b>simbol bertingkat</b></td><td>simbol yang ukurannya mengikuti jumlah</td><td>lingkaran berukuran sesuai penduduk kota; kursi DPR AS (1.3)</td></tr>
        <tr><td><b>isoline</b></td><td>garis yang menghubungkan titik bernilai sama</td><td>garis kontur ketinggian, isoterm suhu</td></tr>
        <tr><td><b>kartogram</b></td><td>ukuran tiap wilayah diubah menurut nilainya</td><td>negara digambar menurut jumlah penduduk: India sangat besar, Rusia kecil</td></tr>
      </table>
      <p>Peta koroplet hanya cocok untuk angka rasio atau persentase (orang per km², persen), bukan jumlah mentah: wilayah luas akan tampak penting hanya karena luasnya. Peta kerapatan titik menunjukkan pengelompokan di dalam suatu wilayah yang disembunyikan oleh peta koroplet.</p>
      <p><b>Proyeksi.</b> Memindahkan bumi yang bulat ke permukaan datar mendistorsi <b>bentuk, luas, jarak atau arah</b>; sebuah proyeksi memilih mana yang dipertahankan. Gambar ini menggambar daratan yang sama dengan empat cara, dengan Greenland berwarna ${red('red')} dan Afrika berwarna ${blue('blue')}. Afrika ${f1(M.AREA.Africa / M.AREA.Greenland)} kali lebih luas daripada Greenland.</p>
      <table class="data">
        <tr><th>proyeksi</th><th>mempertahankan</th><th>mendistorsi</th></tr>
        ${M.PROJ.map(p => `<tr><td>${p.name} (${p.y})</td><td>${p.keeps}</td><td>${p.loses}</td></tr>`).join('')}
      </table>
      <p>Proyeksi <b>Mercator</b> mempertahankan sudut, sehingga garis lurus adalah arah kompas yang tetap, dan itu menjadikannya peta pelaut. Harganya adalah luas: ia memperbesar setiap tempat sebesar kuadrat sekan lintangnya, ${f1(merc60)} kali pada 60°, ${f1(mercG)} kali pada bagian tengah Greenland, sehingga Greenland tampak sebesar Afrika. Proyeksi <b>Gall–Peters</b> mempertahankan luas tetapi meregangkan daerah tropis ke atas; Arno Peters mempromosikannya pada 1973 sebagai peta yang lebih adil bagi Dunia Selatan. Proyeksi <b>Robinson</b> adalah kompromi yang sedikit mendistorsi segalanya. Proyeksi <b>Goode homolosin</b> mempertahankan luas dan memotong samudra agar bentuk benua tetap terjaga.</p>
      <p>Lingkaran ${red('red')} berukuran sama di mana pun, selebar 5°. Perhatikan saat ia bergeser ke utara: pada Mercator ia membengkak; pada peta luas-sama luasnya tetap, sementara bentuknya terhimpit.</p>
      <p><b>Skala peta</b> adalah perbandingan jarak pada peta dengan jarak di lapangan, ditulis sebagai skala pecahan, skala batang, atau kata-kata. Peta <b>berskala besar</b> (1:${n(M.RF.large)}, 1 cm mewakili ${M.RF.large / 100000} km) menampilkan wilayah kecil dengan sangat rinci; peta <b>berskala kecil</b> (1:${n(M.RF.small)}, 1 cm mewakili ${n(M.rfKm(M.RF.small))} km) menampilkan wilayah luas dengan sedikit rincian. Skala besar, rincian besar.</p>`,
    cam: { target: [ST.maps, 0, 0.3], az: 0, el: 64, dist: 46 }, lit: 'tissot', look: {}, scene: 'maps',
    fig: "Satu dunia, empat proyeksi",
  },
  {
    kicker: '1.2', title: "Data geografis", sub: "dari lapangan hingga satelit",
    body: `
      <p class="lede">Ahli geografi mengumpulkan data tentang tempat di lapangan dan dari ketinggian, dari perorangan maupun organisasi. Tiap jenis menjawab pertanyaan yang berbeda, dan tiap jenis punya keterbatasan.</p>
      <p><b>Pengamatan lapangan</b> adalah datang ke suatu tempat dan mencatatnya: sketsa, foto, hitungan lalu lintas atau pembeli, catatan penggunaan lahan dan bangunan, wawancara. Cara ini memberi detail kaya tentang satu tempat, tetapi memakan waktu dan hanya mencakup area kecil. <b>Survei</b> dan <b>wawancara</b> menanyakan kehidupan, pilihan, dan persepsi orang; keduanya dapat mengukur apa yang tidak terlihat satelit (mengapa orang pindah, apa arti suatu lingkungan bagi mereka), tetapi bergantung pada siapa yang menjawab dan bagaimana pertanyaan diajukan. Catatan perjalanan, foto, dokumen kebijakan, media, dan kisah pribadi adalah sumber <b>kualitatif</b>: mereka menggambarkan dan menjelaskan.</p>
      <p>Data <b>sensus</b> adalah penghitungan pemerintah atas setiap orang dan rumah tangga; Amerika Serikat melakukannya setiap sepuluh tahun sejak ${M.CENSUS.first}. Sensus bersifat <b>kuantitatif</b>: angka per wilayah, dapat dibandingkan antartempat dan antarwaktu.</p>
      <p><b>Penginderaan jauh</b> mengumpulkan data dari jarak jauh, lewat satelit, pesawat, dan drone: tutupan lahan, tanaman pangan, perluasan kota, cahaya kota di malam hari, kerusakan setelah banjir. Landsat memotret seluruh bumi sejak ${M.GPS.landsat}. <b>Sistem Pemosisi Global (GPS)</b> menentukan lokasi absolut: ${M.GPS.sats} satelit (sistem ini dirancang untuk jumlah itu, dalam enam orbit setinggi sekitar ${n(M.GPS.km)} km) memancarkan waktu dan posisinya, dan penerima yang melihat ${M.GPS.need} satelit dapat menghitung lintang, bujur, ketinggian, dan jam penerima itu.</p>
      <p><b>Sistem informasi geografis (SIG)</b> adalah perangkat lunak yang menyimpan data tentang tempat dalam lapisan-lapisan, tiap lapisan satu tema di atas wilayah yang sama, sehingga dapat ditumpuk dan dibandingkan. Tumpang susun menunjukkan hubungan yang tidak terlihat dari satu lapisan saja.</p>
      <p>Gambar ini adalah SIG kecil untuk Mesir: lapisan daratan, lapisan Sungai Nil (${blue('blue')}, berupa garis), lapisan tempat penduduk tinggal (${red('red')}, berupa area), dan lapisan kota (berupa titik). Secara terpisah, masing-masing hanyalah fakta; ketika ditumpuk, mereka menunjukkan mengapa angka ${n(M.EGYPT.pop)} juta penduduk Mesir dengan rata-rata ${Math.round(M.EGYPT.density)} per km² menyesatkan: sekitar ${Math.round(M.EGYPT.share * 100)}% dari mereka tinggal di lembah dan delta Nil, pada sekitar ${Math.round(M.EGYPT.land * 100)}% daratan, tempat kepadatannya mendekati ${n(M.egyptValley())} per km². Satelit ${red('red')} di atas memotret permukaan dalam jalur-jalur saat melintas; ${blue('blue')} satelit GPS menentukan posisi penerima di Kairo.</p>`,
    cam: { target: [ST.data, 4.4, 0.6], az: 0, el: 24, dist: 50 }, lit: 'people', look: {}, scene: 'data',
    fig: "SIG dalam lapisan",
  },
  {
    kicker: '1.3', title: "Kekuatan data geografis", sub: "siapa yang memakainya, dan untuk apa",
    body: `
      <p class="lede">Data geografis dipakai pemerintah, bisnis, dan organisasi untuk mengambil keputusan di setiap skala, dari menentukan letak halte bus sampai membagi kekuasaan suatu negara.</p>
      <p><b>Pembuat kebijakan.</b> Konstitusi AS mengaitkan perwakilan dengan sensus. Setelah tiap penghitungan, 435 kursi Dewan Perwakilan (House of Representatives) dibagi ulang di antara negara bagian menurut jumlah penduduk; negara bagian kemudian menggambar ulang batas distriknya, dan pemerintah federal memakai hasil penghitungan itu untuk membagikan ratusan miliar dolar setiap tahun bagi sekolah, jalan, dan layanan kesehatan. Gambar ini menunjukkan hasil sensus ${M.CENSUS.year}: ${M.moved()} kursi berpindah dari negara bagian yang tumbuh lambat ke negara bagian yang tumbuh cepat, ${red('red')} yang bertambah (${gain.map(([s, v]) => `${stName(s)} +${v}`).join(', ')}) dan ${blue('blue')} yang berkurang (${loss.map(([s]) => stName(s)).join(', ')}, masing-masing −1). Cakram tiap negara bagian berukuran sesuai jumlah kursinya: peta simbol bertingkat. Dengan ${n(M.CENSUS.apportion)} orang yang dihitung untuk pembagian kursi, satu kursi mewakili sekitar ${n(M.perSeat())} orang.</p>
      <table class="data">
        <tr><th>pengguna</th><th>skala</th><th>contoh</th></tr>
        <tr><td>pemerintah nasional</td><td>nasional</td><td>pembagian kursi dan dana federal berdasarkan sensus</td></tr>
        <tr><td>pemerintah negara bagian dan kota</td><td>regional, lokal</td><td>menggambar distrik; di mana membangun sekolah, klinik, atau jalur transportasi</td></tr>
        <tr><td>bisnis</td><td>lokal hingga global</td><td>di mana membuka toko (pelanggan, pendapatan, pesaing, lalu lintas); di mana menempatkan pabrik atau gudang</td></tr>
        <tr><td>organisasi nonpemerintah</td><td>lokal hingga global</td><td>memetakan tempat penyakit, kelaparan, atau kerusakan bencana paling parah, untuk mengirim bantuan ke sana</td></tr>
        <tr><td>kesehatan masyarakat</td><td>lokal</td><td>peta kematian akibat kolera karya John Snow, London, 1854</td></tr>
      </table>
      <p>Pada 1854 dokter <b>John Snow</b> memetakan kematian akibat kolera di Soho, London, dan menemukan bahwa kematian itu mengelompok di sekitar pompa air Broad Street; ia membujuk paroki untuk melepas tuas pompa itu, dan petanya menjadi contoh klasik data keruangan yang memecahkan masalah. Setelah gempa bumi Januari 2010 di Haiti, para sukarelawan memetakan jalan dan kerusakan di Port-au-Prince dari citra satelit dalam hitungan hari, sehingga membantu tim penyelamat.</p>
      <p>Data juga merupakan kekuasaan dalam arti lain: siapa yang mengumpulkannya, tempat dan orang mana yang dihitung, dan bagaimana data itu dipetakan memengaruhi keputusan. Penghitungan yang kurang di suatu lingkungan berarti lebih sedikit dana dan lebih sedikit perwakilan baginya.</p>`,
    cam: MAP(ST.power, 0, 0.8), lit: 'gain', look: {}, scene: 'power',
    fig: "DPR setelah sensus 2020",
  },
  {
    kicker: '1.4', title: "Konsep keruangan", sub: "lokasi, tempat, jarak, dan pola",
    body: `
      <p class="lede">Beberapa gagasan memungkinkan ahli geografi menjelaskan di mana sesuatu berada dan bagaimana tempat-tempat saling berhubungan: lokasi, tempat, ruang, jarak, dan pola.</p>
      <p><b>Lokasi absolut</b> adalah posisi pada kisi bumi: lintang dan bujur (${M.PLACE.name}, sekitar ${M.PLACE.lat}° LU, ${Math.abs(M.PLACE.lon)}° BB) atau alamat jalan. <b>Lokasi relatif</b> adalah posisi dalam hubungannya dengan tempat lain: “di Sungai Potomac, di antara Maryland dan Virginia, di antara Baltimore dan Richmond.” Lokasi relatif berubah seiring perubahan hubungan; lokasi absolut tidak.</p>
      <p><b>Tempat</b> adalah lokasi yang bermakna: ciri fisik dan manusianya, serta <b>rasa memiliki tempat</b> (sense of place) yang dilekatkan orang padanya (rumah, situs keramat, tim sepak bola kota asal). <b>Ruang</b> adalah area di antara tempat-tempat, dan bagaimana benda-benda tersusun di dalamnya.</p>
      <p><b>Jarak</b> dapat bersifat absolut (kilometer, mil) atau relatif (waktu tempuh, biaya). <b>Pemampatan ruang-waktu</b>, istilah David Harvey, adalah menyusutnya jarak relatif ketika transportasi dan komunikasi semakin cepat: pesan yang dulu berminggu-minggu lewat kapal kini sedetik lewat internet. <b>Gesekan jarak</b> adalah upaya yang dibutuhkan oleh jarak; <b>peluruhan jarak</b> adalah akibatnya: interaksi antartempat menurun seiring bertambahnya jarak. Waldo Tobler menyebutnya “hukum pertama” geografi (${M.TOBLER}): segala sesuatu berhubungan dengan segala sesuatu yang lain, tetapi benda yang dekat lebih berhubungan daripada benda yang jauh.</p>
      <p>Gambar ini menunjukkan peluruhan jarak di sekitar sebuah kota pasar (angkanya hipotetis). Penduduk tinggal merata di seluruh lahan, tetapi bagian yang berbelanja di kota berkurang separuh setiap kilometer:</p>
      <table class="data">
        <tr><th>jarak</th>${[1, 2, 3, 4, 5].map(k => `<th>${k} km</th>`).join('')}</tr>
        <tr><td>pembeli per 100 orang</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.shoppers(k)}</td>`).join('')}</tr>
        <tr><td>perjalanan dari cincin (100 orang per km²)</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.ringTrips(k)}</td>`).join('')}</tr>
      </table>
      <p>Setiap cincin berisi lebih banyak orang daripada cincin di dalamnya, sehingga total dari satu cincin dapat naik sebelum turun: ${red('red')} pejalan kaki itu adalah para pembeli. Jumlah mereka per cincin memuncak pada 2 km meskipun persentasenya turun sejak kilometer pertama.</p>
      <p><b>Pola</b> adalah susunan benda-benda dalam ruang. Benda <b>mengelompok</b> (atau beraglomerasi) bila berdekatan, <b>tersebar</b> bila menyebar merata, dan acak bila tidak keduanya. Pola lain adalah <b>linear</b> (kota-kota di sepanjang sungai atau jalan raya) atau melingkar. <b>Ketinggian</b>, jarak di atas permukaan laut, membentuk banyak pola: iklim, pertanian, dan permukiman berubah seiring ketinggian. Ketiga papan menunjukkan masing-masing ${M.PATTERN_N} titik: mengelompok, acak, tersebar.</p>`,
    cam: { target: [ST.concepts + 2.2, 0.6, -1.4], az: 0, el: 46, dist: 48 }, lit: 'decay', look: {}, scene: 'concepts',
    fig: "Peluruhan jarak",
  },
  {
    kicker: '1.5', title: "Interaksi manusia–lingkungan", sub: "lahan membentuk manusia; manusia membentuk ulang lahan",
    body: `
      <p class="lede">Manusia bergantung pada lingkungannya untuk air, pangan, energi, dan bahan, dan mereka mengubahnya: mengeringkan, membuat terasering, mengairi, membuka, dan mengaspalnya. Seberapa jauh lingkungan membatasi manusia merupakan salah satu perdebatan tertua dalam geografi.</p>
      <p><b>Determinisme lingkungan</b> berpendapat bahwa lingkungan fisik, terutama iklim, menentukan perilaku manusia dan tingkat perkembangan suatu masyarakat. Ellen Churchill Semple dan Ellsworth Huntington berpendapat pada awal abad kedua puluh bahwa iklim sedang melahirkan bangsa yang energik dan maju, sedangkan iklim tropis tidak. Gagasan ini dipakai untuk membenarkan kolonialisme dan rasisme, dan gagal menghadapi bukti: lingkungan yang mirip menampung masyarakat yang sangat berbeda, dan masyarakat berubah jauh lebih cepat daripada iklim.</p>
      <p><b>Posibilisme</b>, dari ahli geografi Prancis Paul Vidal de la Blache, berpendapat bahwa lingkungan menetapkan batas dan menawarkan kemungkinan, dan bahwa manusia memilih di antaranya dengan budaya dan teknologi mereka. Sebagian besar ahli geografi kini bekerja dengan semangat itu, sambil menyadari bahwa sebagian lingkungan membuat sebagian pilihan jauh lebih sulit.</p>
      <p>Gambar ini menunjukkan dua jawaban terhadap lahan yang sulit. Di <b>Belanda</b>, sekitar ${M.NL.below}% wilayah negara itu berada di bawah permukaan laut; titik terendahnya −${-M.NL.lowest} m. Orang Belanda membangun <b>tanggul</b> untuk menahan laut dan mengeringkan lahan di baliknya menjadi <b>polder</b> (${red('red')}), mula-mula mengangkat air dengan kincir angin, lalu dengan pompa uap dan listrik. Afsluitdijk (${M.NL.afsluit}) menutup Zuiderzee dengan bendungan sepanjang ${M.NL.afsluitKm} km. Pada potongan melintang, parit terisi air hujan dan rembesan, dan kincir mengangkat air melewati tanggul ke laut (${blue('blue')}). Di pegunungan Ifugao di Filipina, petani memotong lereng bukit menjadi <b>terasering</b> yang digenangi untuk padi, yaitu terasering padi Banaue (Warisan Dunia UNESCO, ${M.TERRACE.unesco}), sehingga air mengalir dari undakan ke undakan.</p>
      <p>Interaksi juga dapat merugikan. <b>Keberlanjutan</b> berarti memakai sumber daya dengan cara yang memenuhi kebutuhan masa kini tanpa merusaknya bagi masa depan. Ketika perencana Soviet mengalihkan sungai-sungai yang mengaliri Laut Aral untuk mengairi kapas sejak 1960-an, laut itu menyusut menjadi sepersekian ukurannya dan kota-kota nelayannya terdampar. Di Great Plains, pembajakan padang rumput lalu kekeringan menimbulkan Dust Bowl pada 1930-an. Penggunaan lahan (pertanian, kota, pertambangan), menipisnya sumber daya seperti akuifer dan hutan, serta polusi semuanya adalah interaksi manusia–lingkungan; begitu pula konservasi, energi terbarukan, dan pemulihan lahan basah.</p>`,
    cam: { target: [ST.hei + 3.6, -0.5, 0], az: 0, el: 14, dist: 58 }, lit: 'polder', look: {}, scene: 'hei',
    fig: "Lahan buatan manusia",
  },
  {
    kicker: '1.6', title: "Skala analisis", sub: "data yang sama, pola yang berbeda",
    body: `
      <p class="lede">Ahli geografi memandang suatu pertanyaan pada <b>skala analisis</b> yang berbeda: global, regional, nasional, dan lokal. Data yang sama, bila dikelompokkan pada wilayah yang lebih besar atau lebih kecil, dapat menunjukkan pola yang sangat berbeda, dan pola pada satu skala dapat menyembunyikan pola yang berlawanan pada skala lain.</p>
      <p>Jangan campur aduk dua makna skala. <b>Skala peta</b> adalah perbandingan jarak pada peta dengan jarak di lapangan (1.1); skala batang pada gambar menunjukkan ${M.KM_BAR} km. <b>Skala analisis</b> adalah ukuran wilayah yang dipelajari, atau ukuran satuan tempat data dikelompokkan: dunia, suatu kawasan negara, satu negara, negara bagiannya, kabupatennya (county), kota, lingkungan permukiman.</p>
      <p>Gambar ini mengelompokkan satu set data, pemilihan presiden 2020, pada dua skala. Pada skala <b>nasional</b> hasilnya satu: Joe Biden memenangi suara populer, ${f1(M.share('biden'))}% berbanding ${f1(M.share('trump'))}% untuk Donald Trump, dari ${n(M.VOTE.total)} suara. Pada skala <b>negara bagian</b>, peta terbelah: Biden memenangi ${M.BIDEN.length} negara bagian dan Distrik Columbia, Trump ${M.TRUMP.length}, dan suara elektoral terbagi ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}. Pada skala <b>county</b>, peta akan tampak berbeda lagi: Trump memenangi sekitar ${n(M.COUNTIES.trump)} dari kira-kira ${n(M.COUNTIES.all)} county, kebanyakan daerah pedesaan dengan sedikit pemilih, sedangkan Biden memenangi county metropolitan yang padat penduduk. Peta mana yang “benar”? Masing-masing benar pada skalanya; masing-masing menjawab pertanyaan yang berbeda.</p>
      <table class="data">
        <tr><th>skala analisis</th><th>pertanyaan yang dijawab</th></tr>
        <tr><td>global</td><td>di mana di dunia penduduk tumbuh paling cepat?</td></tr>
        <tr><td>regional</td><td>bagaimana Asia Tenggara dibandingkan dengan Asia Selatan?</td></tr>
        <tr><td>nasional</td><td>apakah penduduk Amerika Serikat bertambah?</td></tr>
        <tr><td>lokal</td><td>lingkungan mana di suatu kota yang bertambah penduduknya, dan mana yang berkurang?</td></tr>
      </table>
      <p>Data yang dikelompokkan pada skala analisis besar (satu negara utuh) menghasilkan satu rata-rata; pada skala yang lebih kecil (negara bagian, county) data menunjukkan variasi di dalamnya. Rata-rata nasional menyembunyikan perbedaan regional dan lokal: pendapatan per orang suatu negara tidak mengatakan apa pun tentang kesenjangan antara provinsi terkaya dan termiskinnya. Memilih skala adalah bagian dari argumen, sehingga soal-soal AP sering menanyakan bagaimana suatu pola berubah ketika skalanya berubah.</p>`,
    cam: MAP(ST.scale, 0, 1.2), lit: 'states', look: {}, scene: 'scale',
    fig: "Satu pemilu pada dua skala",
  },
  {
    kicker: '1.7', title: "Analisis wilayah", sub: "wilayah formal, fungsional, dan perseptual",
    body: `
      <p class="lede"><b>Wilayah</b> (region) adalah area yang memiliki satu atau lebih ciri yang sama, atau terikat oleh hubungan-hubungan. Membagi dunia menjadi wilayah (regionalisasi) memudahkan pembelajaran, tetapi wilayah dibuat oleh manusia, dan batasnya sering kabur, tumpang tindih, dan diperebutkan.</p>
      <p><b>Wilayah formal</b> (seragam atau homogen) ditentukan oleh ciri yang dimiliki bersama di seluruh area: bahasa, agama, iklim, tanaman, pemerintahan. Tepinya dapat diukur, meskipun untuk ciri budaya sering berupa zona peralihan yang bertahap. Negara dan negara bagian adalah wilayah formal; begitu pula Corn Belt, atau daerah tempat bahasa Prancis menjadi bahasa utama. Gambar ini pertama-tama menunjukkan <b>Selatan</b> menurut definisi Biro Sensus (${blue('blue')}): ${M.SOUTH.length} negara bagian dan Distrik Columbia, dipilih untuk keperluan statistik, dengan tepi yang tegas.</p>
      <p><b>Wilayah fungsional</b> (nodal) tersusun di sekitar sebuah <b>simpul</b> (node), tempat sentral, dan ditentukan oleh hubungan dengannya: pulang-pergi ke kota, pembaca sebuah surat kabar, sinyal stasiun TV, area pengantaran toko pizza, hub sebuah maskapai. Wilayah ini paling kuat di simpulnya dan memudar ke luar, mengikuti peluruhan jarak (1.4). Gambar ini kemudian menunjukkan wilayah fungsional ${M.NODE.name} (${red('red')}), tertinggi di simpul, dengan arus keluar ke ${M.LINKS.slice(0, 4).map(l => l.name).join(', ')} dan kota-kota lain di sekitarnya.</p>
      <p><b>Wilayah perseptual</b> (vernakular) ada di benak orang: rasa bersama tentang identitas suatu tempat, bukan garis yang terukur. “Selatan,” “Midwest,” “Timur Tengah” bersifat perseptual: orang sepakat tentang intinya dan berselisih tentang tepinya. Apakah Texas termasuk Selatan, atau Barat Daya? Bagaimana dengan Missouri? Lapisan terakhir (gelap) adalah ilustrasi wilayah semacam itu, paling kuat di inti dan memudar ke luar; survei nyata menunjukkan bentuk yang sama.</p>
      <table class="data">
        <tr><th>wilayah</th><th>ditentukan oleh</th><th>batas</th><th>contoh</th></tr>
        <tr><td>formal</td><td>ciri bersama</td><td>terukur, sering berupa zona peralihan</td><td>sebuah negara; daerah berbahasa Prancis; Corn Belt</td></tr>
        <tr><td>fungsional</td><td>hubungan dengan sebuah simpul</td><td>tempat ikatan memudar</td><td>wilayah metropolitan; pasar TV; zona pengantaran</td></tr>
        <tr><td>perseptual</td><td>apa yang diyakini orang</td><td>samar, berbeda menurut siapa yang ditanya</td><td>Selatan; Midwest; Timur Tengah</td></tr>
      </table>
      <p>Wilayah saling tumpang tindih dan bersarang pada skala yang berbeda (Georgia berada di Selatan versi Sensus, di wilayah fungsional Atlanta, dan di Selatan perseptual hampir semua orang), dan batasnya diperebutkan: tepi Timur Tengah, Eropa, Kashmir, dan Tepi Barat diperdebatkan di peta, ruang kelas, dan perang.</p>`,
    cam: MAP(ST.regions, 0, 0.8), lit: 'functional', look: {}, scene: 'regions',
    fig: "Tiga jenis wilayah",
  },
];

const latNow = s => M.tissotLat(s.c);
const proj = p => ({ text: `Proyeksi ${p.name} (${p.y}, ${p.by}). Mempertahankan ${p.keeps}; kehilangan ${p.loses}. Dipakai untuk ${p.use}.`,
  facts: s => { const l = latNow(s), a = M.scales(p.f, 20 * D, l * D).area; return [["lingkaran di", `${f1(Math.abs(l))}° ${l < 0 ? 'S' : 'N'}`], ["digambar di", `${f1(a)}× luas sebenarnya`]]; } });
const seatFacts = () => [...gain, ...loss].map(([st, v]) => [stName(st), `${M.seats2010(st)} → ${M.SEATS[st]} (${v > 0 ? '+' : '−'}${Math.abs(v)})`]);

export const PLATES = {
  density: { text: "Kepadatan penduduk, orang per km² daratan, menurut negara (Bank Dunia, 2022): peta koroplet dalam empat kelas, masing-masing diangkat bergantian. Di bawah 25 tetap datar.", facts: s => { const k = M.coverClass(s.c); return [['world', `${M.WORLD_DENSITY} per km²`], ['Bangladesh', dens(M.DENSITY['Bangladesh'])], ['Mongolia', dens(M.DENSITY['Mongolia'])], ["diangkat sekarang", k >= 0 ? M.CLASS_NAMES[k] : '—']]; } },
  ...Object.fromEntries(M.PROJ.map(p => [p.key, proj(p)])),
  tissot: { text: "Lingkaran berukuran sebenarnya sama (selebar 5°), sebagaimana digambar oleh tiap proyeksi: indikatriks Tissot. Lingkaran merah bergeser dari 60° LS ke 70° LU dan kembali; yang abu-abu berdiri setiap 30° dan 60°.", facts: s => { const l = latNow(s); return [['latitude', `${f1(l)}°`], ["Luas Mercator", `${f1(M.mercArea(l))}×`], ["Luas Gall–Peters", `${f1(M.scales(M.peters, 20 * D, l * D).area)}×`]]; } },
  greenland: { text: `Greenland: ${n(M.AREA.Greenland)} km². Mercator menggambarnya sekitar ${f1(mercG)} kali terlalu besar, sebesar Afrika.`, facts: () => [["luas sebenarnya", `${n(M.AREA.Greenland)} km²`], ["Mercator, di 72° LU", `${f1(mercG)}× terlalu besar`]] },
  africa: { text: `Afrika: sekitar ${n(M.AREA.Africa / 1e6)} juta km², ${f1(M.AREA.Africa / M.AREA.Greenland)} kali Greenland. Pada peta luas-sama, perbedaannya jelas.`, facts: () => [["luas sebenarnya", `${n(M.AREA.Africa / 1e6)} juta km²`], ["Afrika ÷ Greenland", f1(M.AREA.Africa / M.AREA.Greenland)]] },
  cities: { text: "Lapisan titik: kota-kota terbesar Mesir dan kota-kota kecil di lembah.", facts: () => M.CITIES.map(c => [c.name, `${c.lat}° LU, ${c.lon}° BT`]) },
  people: { text: `Lapisan area: tempat orang Mesir tinggal, lembah dan delta Nil (digambar kira-kira). Sekitar ${Math.round(M.EGYPT.share * 100)}% penduduk pada sekitar ${Math.round(M.EGYPT.land * 100)}% daratan.`, facts: () => [['people', `sekitar ${M.EGYPT.pop} juta`], ["kepadatan, seluruh negara", `${Math.round(M.EGYPT.density)} per km²`], ["kepadatan di tempat mereka tinggal", `sekitar ${n(M.egyptValley())} per km²`]] },
  nile: { text: "Lapisan garis: Sungai Nil dari Danau Nasser sampai dua cabang deltanya di Rosetta dan Damietta.", facts: () => [['flows', "selatan ke utara"], ['branches', "Rosetta, Damietta"]] },
  satellite: { text: `Penginderaan jauh: satelit memotret permukaan dalam jalur-jalur saat melintas, di sini dari selatan ke utara. Landsat melakukannya sejak ${M.GPS.landsat}.`, facts: s => [['pass', `selebar ${Math.round(M.satU(s.c) * 100)}%`]] },
  gps: { text: `Sistem Pemosisi Global: ${M.GPS.sats} satelit setinggi sekitar ${n(M.GPS.km)} km memancarkan waktu dan posisinya; penerima yang melihat ${M.GPS.need} satelit menentukan lokasi absolutnya.`, facts: () => [['satellites', `${M.GPS.sats}`], ["dibutuhkan terlihat", `${M.GPS.need}`]] },
  gain: { text: "Negara bagian yang menambah kursi DPR setelah sensus 2020, diangkat sesuai tambahannya.", facts: () => seatFacts().slice(0, gain.length) },
  loss: { text: "Negara bagian yang kehilangan satu kursi setelah sensus 2020.", facts: () => seatFacts().slice(gain.length) },
  seats: { text: `Kursi DPR menurut negara bagian, luas cakram sesuai kursinya (simbol bertingkat): ${M.CENSUS.house} seluruhnya. Negara bagian yang terlalu kecil untuk petak pada peta ini, serta Alaska dan Hawaii, tidak disertakan.`, facts: s => [['census', M.houseU(s.c) > 0.5 ? '2020' : '2010'], ["California", `${M.houseU(s.c) > 0.5 ? M.SEATS.CA : M.seats2010('CA')}`], ["Texas", `${M.houseU(s.c) > 0.5 ? M.SEATS.TX : M.seats2010('TX')}`], ["orang per kursi", n(M.perSeat())]] },
  town: { text: "Sebuah kota pasar, simpulnya, dan negeri di sekitarnya dalam cincin 1 km. Orang abu-abu berbelanja di tempat lain (hipotetis).", facts: () => [['people', "3 per satuan luas, tersebar merata"]] },
  decay: { text: "Peluruhan jarak: pejalan kaki merah adalah orang dari tiap cincin yang berbelanja di kota. Bagiannya berkurang separuh setiap kilometer (hipotetis).", facts: () => [1, 2, 3, 4, 5].map(k => [`${k} km`, `${M.shoppers(k)} per 100`]) },
  curve: { text: "Pembeli per 100 orang menurut jarak: batang untuk tiap cincin dan kurva peluruhan yang melewatinya (hipotetis).", facts: () => [["1 km", `${M.shoppers(1)}`], ["tiap km lebih jauh", `× ${M.DECAY.ratio}`]] },
  patterns: { text: `Pola: masing-masing ${M.PATTERN_N} titik, mengelompok (merah), acak (abu-abu), tersebar (biru).`, facts: () => [['clustered', "berdekatan, dalam kelompok"], ['dispersed', "tersebar merata berjauhan"]] },
  sea: { text: "Laut Utara, yang permukaannya menjadi acuan pengukuran potongan melintang: 0 m.", facts: () => [["permukaan laut", "0 m"]] },
  dike: { text: "Tanggul: tanggul tanah liat dan pasir yang menahan laut dari lahan yang lebih rendah darinya.", facts: () => [["puncak (gambar)", `+${M.SECTION.crest} m`], ["Afsluitdijk", `${M.NL.afsluit}, ${M.NL.afsluitKm} km`]] },
  polder: { text: `Polder: lahan yang dikeringkan dari laut atau danau, berada di bawah permukaan laut, dijaga tetap kering dengan pemompaan. Sekitar ${M.NL.below}% wilayah Belanda berada di bawah permukaan laut.`, facts: s => [["dasar (gambar)", `−${-M.SECTION.floor} m`], ["titik terendah", `−${-M.NL.lowest} m`], ["parit sekarang", `−${f1(-M.ditch(s.c))} m`]] },
  mill: { text: "Kincir pengering: angin memutar roda timba atau sekrup untuk mengangkat air dari parit polder melewati tanggul. Pompa uap datang pada 1800-an, pompa listrik kemudian.", facts: s => [["angkat sekarang", `${f1(-M.ditch(s.c))} m`]] },
  terraces: { text: `Terasering padi Banaue di Ifugao, Filipina: lereng gunung yang dipotong menjadi undakan tergenang, air dialirkan dari satu undakan ke berikutnya (Warisan Dunia UNESCO, ${M.TERRACE.unesco}).`, facts: () => [["undakan (gambar)", `${M.TERRACE.steps}`]] },
  nation: { text: `Bangsa sebagai satu satuan: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}% suara populer (FEC).`, facts: () => [['votes', n(M.VOTE.total)], ["Biden", `${f1(M.share('biden'))}%`], ["Trump", `${f1(M.share('trump'))}%`]] },
  states: { text: "Pemilu yang sama pada skala negara bagian, masing-masing menurut pemenang di tingkat negara bagian. Maine dan Nebraska juga memberikan satu suara elektoral per distrik.", facts: () => [["Biden", `${M.BIDEN.length} negara bagian dan DC`], ["Trump", `${M.TRUMP.length} states`], ["suara elektoral", `${M.VOTE.ev.biden}–${M.VOTE.ev.trump}`]] },
  vote: { text: "Suara populer sebagai satu batang, skala nasional: Biden biru, Trump merah, yang lain abu-abu.", facts: () => [['others', `${f1(100 - M.share('biden') - M.share('trump'))}%`]] },
  scalebar: { text: `Skala batang, salah satu cara menyatakan skala peta: ${M.KM_BAR} km di lapangan.`, facts: () => [['length', `${M.KM_BAR} km`]] },
  formal: { text: `Wilayah formal: Selatan menurut Biro Sensus, ${M.SOUTH.length} negara bagian dan DC, ditentukan oleh satu aturan dan bertepi tegas.`, facts: () => [['states', `${M.SOUTH.length} dan DC`], ['kind', "formal (seragam)"]] },
  functional: { text: `Wilayah fungsional: ${M.NODE.name} dan area yang terikat padanya oleh arus harian, paling kuat di simpul dan memudar ke luar (tepinya digambar sebagai ilustrasi).`, facts: () => [['node', M.NODE.name], ["terhubung ke", M.LINKS.map(l => l.name).slice(0, 4).join(', ')]] },
  perceptual: { text: "Wilayah perseptual: Selatan sebagaimana dibayangkan orang, dengan inti dan tepi yang memudar. Kekuatannya hanya ilustrasi, bukan data survei.", facts: () => [['core', "Alabama, Mississippi, Georgia, Louisiana, Carolina Selatan"], ["tepi yang diperdebatkan", "Texas, Florida, Virginia, Kentucky, Missouri"]] },
};
