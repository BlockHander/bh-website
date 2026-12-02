// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const ED = M.edges(), EDLOW = M.edges(M.THUNEN.kLow), r0 = x => Math.round(x);
const U = k => M.USES.find(u => u.key === k);
const A = u => u.E * (u.p - u.c), S = u => u.E * u.f;
const mt = x => (x / 1e6).toFixed(1);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Pertanian dan penggunaan lahan perdesaan", sub: "sistem pertanian, revolusi, dan von Thünen",
    body: `
      <p class="lede">Pertanian adalah cara tertua manusia mengubah wajah bumi, dan masih yang terluas: ladang dan padang rumput menutupi lahan lebih banyak daripada apa pun yang dibuat manusia. Di mana orang bertani, apa yang mereka tanam, dan bagaimana mereka membagi lahan bergantung pada iklim, budaya, teknologi, dan semakin lama semakin pada pasar global.</p>
      <p>Di Burundi lebih dari delapan dari setiap sepuluh pekerja bertani (${M.AGEMP.Burundi}%); di Amerika Serikat kurang dari dua dari setiap seratus (${M.AG_US}%), dan mereka memberi makan seluruh negeri dengan sisa yang banyak untuk dijual ke luar negeri. Di seluruh dunia, ${M.AG_WORLD}% dari semua pekerja bekerja di bidang pertanian pada 2023, ${M.AG_LOW}% di negara berpendapatan rendah dan ${M.AG_HIGH}% di negara berpendapatan tinggi (perkiraan ILO, lewat Bank Dunia). Jurang itulah inti unit ini: revolusi pertanian yang membuat lebih sedikit petani mampu memberi makan lebih banyak orang, model-model yang menjelaskan di mana setiap tanaman ditanam, dan biaya pertanian dalam skala planet.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>5.1</td><td>Pengantar pertanian</td></tr>
        <tr><td>5.2</td><td>Pola permukiman dan metode survei</td></tr>
        <tr><td>5.3</td><td>Asal-usul dan difusi pertanian</td></tr>
        <tr><td>5.4</td><td>Revolusi Pertanian Kedua</td></tr>
        <tr><td>5.5</td><td>Revolusi Hijau</td></tr>
        <tr><td>5.6</td><td>Wilayah produksi pertanian</td></tr>
        <tr><td>5.7</td><td>Organisasi keruangan pertanian</td></tr>
        <tr><td>5.8</td><td>Model von Thünen</td></tr>
        <tr><td>5.9</td><td>Sistem pertanian global</td></tr>
        <tr><td>5.10</td><td>Dampak praktik pertanian</td></tr>
        <tr><td>5.11</td><td>Tantangan pertanian masa kini</td></tr>
        <tr><td>5.12</td><td>Perempuan dalam pertanian</td></tr>
      </table>
      <p>Unit 5 sekitar 12–17% dari ujian AP.</p>
      <p>Gambar: setiap negara naik menurut porsi pekerjanya di bidang pertanian, 2023. ${red("Merah")}: separuh atau lebih. ${blue("Biru")}: di bawah ${M.AG_FEW}%. Pin mengunjungi enam negara secara bergantian.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 62, dist: 96 }, lit: 'farmers', look: {}, scene: 'cover',
    fig: "Siapa yang menggarap lahan, 2023",
  },
  {
    kicker: '5.1', title: "Pengantar pertanian", sub: "pertanian intensif dan ekstensif",
    body: `
      <p class="lede"><b>Pertanian</b> adalah budi daya tanaman dan ternak yang disengaja untuk menghasilkan pangan, serat, dan bahan bakar. Apa yang bisa ditanam di suatu tempat bermula dari <b>geografi fisiknya</b>: iklim (suhu, curah hujan, dan panjang musim tanam), tanah, dan medan. Apa yang ditanam juga bergantung pada budaya, teknologi, dan pasar.</p>
      <p>Pertanian <b>intensif</b> memasukkan banyak tenaga kerja dan modal (mesin, pupuk, benih, irigasi) ke lahan yang kecil, dan menghasilkan produksi besar per hektare. Ini ditemukan di tempat lahan langka atau mahal: dekat kota, dan di lembah sungai yang padat penduduk. Pertanian <b>ekstensif</b> memakai sedikit tenaga kerja dan modal per hektare pada area yang luas, di tempat lahan murah atau miskin: padang rumput kering, tepi gurun, hutan tropis.</p>
      <table class="data">
        <tr><th>sistem</th><th>jenis</th><th>lokasi</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.kind}, ${s.econ}</td><td>${s.where}</td></tr>`).join('')}
      </table>
      <p><b>Contoh intensif.</b> <b>Pertanian sayur dan buah untuk pasar kota</b> (market gardening, truck farming) menanam buah, sayuran, dan bunga untuk pasar kota di dekatnya, sering kali beberapa kali setahun. <b>Pertanian perkebunan</b> menanam satu tanaman komersial untuk ekspor di perkebunan luas di daerah tropis, secara tradisional dimiliki orang asing dan digarap banyak buruh: warisan kolonialisme. Pertanian <b>campuran tanaman dan ternak</b>, seperti di Sabuk Jagung AS, menanam jagung dan kedelai lalu memberikan sebagian besarnya kepada ternak di pertanian yang sama, sehingga pertanian itu menjual daging, bukan biji-bijian. Pertanian subsisten intensif <b>padi sawah</b> di Asia Selatan dan Asia Timur menanamkan tenaga kerja yang sangat besar ke sawah-sawah kecil.</p>
      <p><b>Contoh ekstensif.</b> <b>Perladangan berpindah</b> (tebang dan bakar, swidden) membuka sepetak hutan tropis, membakarnya agar abunya menyuburkan tanah yang miskin, menggarapnya sekitar ${M.SHIFT.farmed} tahun, lalu membiarkannya tumbuh kembali selama ${M.SHIFT.fallow} tahun atau lebih sementara petani membuka petak lain. <b>Penggembalaan nomaden</b> (nomadisme pastoral) memindahkan kawanan kambing, domba, unta, atau yak antarpadang rumput musiman di daerah kering, gerakan musiman yang disebut <b>transhumans</b> bila naik turun gunung. <b>Peternakan lahan luas (ranching)</b> adalah bentuk komersialnya: sapi atau domba merumput di lahan luas yang berpagar.</p>
      <p>Pertanian juga bisa <b>subsisten</b> (ditanam untuk memberi makan keluarga petani) atau <b>komersial</b> (ditanam untuk dijual); lihat 5.7.</p>
      <p>Gambar: enam pertanian, sistem intensif di belakang dan sistem ekstensif di depan, setiap petak berukuran sesuai lahan yang dipakai (skematis). Pilar di belakang masing-masing adalah tenaga kerja dan modal yang ditanamkan ke tiap hektare (skematis): ${red('red')} untuk sistem intensif, ${blue('blue')} untuk sistem ekstensif.</p>`,
    cam: { target: [ST.systems - 0.6, 0.6, 0.6], az: 0, el: 40, dist: 50 }, lit: 'garden', look: {}, scene: 'systems',
    fig: "Enam sistem pertanian",
  },
  {
    kicker: '5.2', title: "Pola permukiman dan metode survei", sub: "bagaimana lahan perdesaan dibagi",
    body: `
      <p class="lede">Permukiman perdesaan punya tiga bentuk besar. Pada permukiman <b>mengelompok</b> (nukleasi), keluarga petani tinggal bersama di sebuah desa dan berjalan ke ladang mereka. Pada permukiman <b>tersebar</b>, setiap keluarga tinggal di pertaniannya sendiri, jauh dari tetangga. Permukiman <b>linear</b> menderetkan rumah di sepanjang jalan, sungai, atau kanal.</p>
      <p>Cara lahan disurvei dan dibagi menentukan pola yang terbentuk, dan garis-garisnya masih terlihat dari udara.</p>
      <p><b>Metes and bounds</b> menggambarkan sebidang tanah lewat ciri alamnya serta arah dan jarak di antaranya: dari sebatang pohon bertanda, sekian derajat ke timur dari utara sejauh sekian rod, menuju tumpukan batu, dan seterusnya mengelilingi bidang itu. Metode ini datang dari Inggris dan dipakai di tiga belas koloni serta negara bagian yang dibentuk dari wilayahnya (Kentucky, Tennessee); bidang tanahnya tak beraturan, dan di New England bidang-bidang itu tumbuh di sekitar <b>desa mengelompok</b> dengan balai pertemuan dan lapangan hijau bersama.</p>
      <table class="data">
        <tr><th>patok-patok bidang tanah (hipotetis)</th><th></th></tr>
        ${M.calls.map(k => `<tr><td>dari ${k.from}</td><td>${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod, ke ${k.to}</td></tr>`).join('')}
      </table>
      <p>(Satu rod adalah ${M.ROD} kaki.)</p>
      <p><b>Township and range</b>, yaitu Public Land Survey System yang dibentuk oleh Land Ordinance tahun ${M.PLSS.ordinance}, memasang kisi-kisi di sebagian besar tanah di sebelah barat negara bagian asal. Satu <b>township</b> berukuran ${M.PLSS.miles} mil persegi dan berisi ${M.PLSS.sections} <b>section</b> seluas satu mil persegi (${M.PLSS.acres} acre), bernomor bolak-balik dari 1 di sudut timur laut sampai ${M.PLSS.sections} di sudut tenggara. Homestead Act tahun ${M.PLSS.homestead} memberi para pemukim seperempat section, yaitu ${M.PLSS.quarter} acre, sehingga petani tinggal di tanah mereka sendiri: pola <b>tersebar</b> berupa rumah-rumah pertanian, dengan jalan di sepanjang garis section, yang sampai kini membuat Midwest tampak seperti papan catur.</p>
      <p><b>Long lots</b>, dipakai orang Prancis di Quebec dan Louisiana (serta di sebagian Texas dari masa pemerintahan Spanyol), membagi lahan menjadi jalur-jalur sempit yang memanjang ke belakang dari sungai, masing-masing dengan tepi sungainya sendiri. Rumah-rumah pertanian berdiri di depan setiap bidang, sehingga membentuk permukiman <b>linear</b> di sepanjang jalan sungai.</p>
      <p>Gambar: ${red('red')} bidang tanah yang ditelusuri juru ukur, patok demi patok; section-section township bernomor berurutan, masing-masing menyala saat dicapai; long lots di tepi sungai ${blue('blue')}.</p>`,
    cam: { target: [ST.survey, 0, 0.3], az: 0, el: 58, dist: 70 }, lit: 'township', look: {}, scene: 'survey',
    fig: "Tiga survei",
  },
  {
    kicker: '5.3', title: "Asal-usul dan difusi pertanian", sub: "tempat asal dan Pertukaran Kolumbus",
    body: `
      <p class="lede">Pertanian bermula secara terpisah di beberapa <b>tempat asal</b> (hearth), tempat orang menjinakkan tumbuhan dan hewan liar di sekitar mereka, lalu menyebar dari masing-masing tempat itu. Peralihan dari berburu-meramu ke bertani adalah <b>Revolusi Pertanian Pertama</b> (Revolusi Neolitikum), yang memungkinkan lahirnya desa permanen, lalu kota dan negara.</p>
      <table class="data">
        <tr><th>tempat asal</th><th>sekitar</th><th>didomestikasi</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${n(h.ago)} tahun lalu</td><td>${h.crops}</td></tr>`).join('')}
      </table>
      <p>(Domestikasi pertama secara perkiraan; tanggalnya masih diperdebatkan dan bergeser seiring temuan baru. Ethiopia, asal kopi dan teff, serta Amerika Utara bagian timur, dengan bunga matahari dan labu, adalah tempat asal yang lebih kecil.)</p>
      <p>Carl Sauer berpendapat bahwa pertanian pertama adalah <b>penanaman vegetatif</b>, menumbuhkan tanaman baru dari stek tanaman lama (talas, ubi), di Asia Tenggara, dan bahwa <b>pertanian biji</b> muncul kemudian di tempat asal lain. <b>Hewan</b> domestik hampir semuanya berasal dari tempat asal Dunia Lama (domba, kambing, sapi, babi, kuda); Amerika punya llama, alpaka, marmut, dan kalkun.</p>
      <p>Pertanian menyebar dari setiap tempat asal lewat <b>relokasi</b>, ketika petani pindah ke lahan baru, dan lewat <b>ekspansi</b>, ketika tetangga mengadopsinya. Ke Eropa, pertanian menyebar sekitar ${M.SPREAD_KM} km per tahun (Ammerman dan Cavalli-Sforza). Iklim membatasinya: gandum dan jelai menyebar ke timur dan barat di sepanjang garis lintang Bulan Sabit Subur jauh lebih mudah daripada jagung menyebar ke utara dan selatan melintasi benua Amerika.</p>
      <p><b>Pertukaran Kolumbus.</b> Setelah ${M.COLUMBUS}, tanaman dari tempat-tempat asal itu menyeberangi samudra. Dari Amerika: <b>jagung, kentang, tomat, singkong, kakao, kacang tanah, cabai, dan tembakau</b>, yang menopang pertumbuhan penduduk di Eropa, Afrika, dan Tiongkok. Ke Amerika: <b>gandum, padi, tebu, kopi, dan pisang</b>; <b>sapi, kuda, babi, dan domba</b>; serta <b>cacar dan campak</b>, yang membunuh sebagian besar penduduk asli. Perkebunan gula dan kopi, yang digarap orang Afrika yang diperbudak, mengubah Karibia dan Brasil.</p>
      <p>Gambar: ${red('red')} pertanian menyebar dari setiap tempat asal sekitar ${M.SPREAD_KM} km per tahun (skematis: jangkauan tiap tempat asal dibatasi, dan pertanian baru sampai ke Australia bersama orang Eropa); lalu Pertukaran Kolumbus, ${blue('blue')} dari Amerika dan abu-abu ke arah sana.</p>`,
    cam: MAP(ST.hearths), lit: 'hearths', look: {}, scene: 'hearths',
    fig: "Tempat asal dan difusi",
  },
  {
    kicker: '5.4', title: "Revolusi Pertanian Kedua", sub: "mesin, kimia, dan semakin sedikit petani",
    body: `
      <p class="lede"><b>Revolusi Pertanian Kedua</b> dimulai di Britania pada 1700-an, berdampingan dengan dan menopang Revolusi Industri, lalu menyebar ke Eropa barat dan Amerika Utara sepanjang 1800-an dan awal 1900-an. Alat baru, rotasi tanam baru, kemudian mesin dan bahan kimia membuat jauh lebih sedikit petani mampu menghasilkan jauh lebih banyak pangan.</p>
      <p><b>Metode baru.</b> <b>Seed drill</b> milik Jethro Tull (${M.INVENT[0].y}) menanam benih berbaris, bukan menebarnya. <b>Rotasi empat tahap Norfolk</b> (gandum, lobak, jelai, semanggi) mengakhiri tahun bera: lobak memberi makan ternak sepanjang musim dingin, dan semanggi mengembalikan nitrogen ke tanah. <b>Enklosur</b> memagari ladang terbuka dan lahan bersama menjadi pertanian pribadi, lebih produktif tetapi mengusir banyak penduduk desa dari tanahnya.</p>
      <p><b>Mesin.</b> <b>Mesin penuai mekanis</b> (${M.INVENT[1].y}) buatan ${M.INVENT[1].who}, <b>bajak baja</b> (${M.INVENT[2].y}) buatan ${M.INVENT[2].who} untuk tanah padang rumput yang berat, mesin perontok, lalu <b>traktor</b>: ${M.INVENT[4].who} mulai diproduksi massal pada ${M.INVENT[4].y}. <b>Kimia</b>: proses Haber–Bosch membuat pupuk nitrogen sintetis pada skala industri sejak ${M.INVENT[3].y}. <b>Transportasi</b>: kereta api dan, sejak 1870-an, gerbong serta kapal berpendingin mengangkut pangan jauh dari tempat tumbuhnya.</p>
      <table class="data">
        <tr><th>AS</th>${[1790, 1840, 1900, 1950, 1990].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>petani, % dari angkatan kerja</td>${[1790, 1840, 1900, 1950, 1990].map(y => `<td>${M.val(M.FARMERS, y)}</td>`).join('')}</tr>
      </table>
      <table class="data">
        <tr><th>jam kerja untuk menanam 100 bushel gandum</th>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td></td>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y, h]) => `<td>${M.WHEAT_RANGE[y] || h}</td>`).join('')}</tr>
      </table>
      <p>(USDA, <i>A History of American Agriculture</i>.)</p>
      <p><b>Dampak.</b> Pola makan yang lebih baik dan pangan yang lebih banyak menopang pertumbuhan penduduk (Tahap 2 transisi demografi). Tenaga kerja pertanian yang dibebaskan mesin pindah ke kota dan bekerja di pabrik: <b>migrasi desa-kota</b> dalam skala besar, dan tenaga kerja industri abad kesembilan belas.</p>
      <p>Gambar: ${red('red')} porsi petani dalam angkatan kerja AS, 1790–1990, dengan penemuan-penemuan ditandai; ${blue('blue')} jam kerja untuk menanam 100 bushel gandum. Setiap sosok mewakili sepersepuluh tenaga kerja, berjalan dari pertanian ke kota saat porsinya turun.</p>`,
    cam: { target: [ST.second + 2.0, 3.6, 0], az: 0, el: 10, dist: 58 }, lit: 'farmshare', look: {}, scene: 'second',
    fig: "Semakin sedikit petani",
  },
  {
    kicker: '5.5', title: "Revolusi Hijau", sub: "benih unggul dan biayanya",
    body: `
      <p class="lede"><b>Revolusi Hijau</b> adalah penyebaran cepat, dari 1940-an sampai 1970-an dan sesudahnya, satu paket <b>varietas unggul</b> (HYV) gandum, padi, dan jagung, bersama <b>pupuk kimia, irigasi, pestisida, dan mekanisasi</b>, dari stasiun penelitian ke pertanian di negara berkembang.</p>
      <p>Revolusi ini bermula di Meksiko pada ${M.GREEN.mexico}, ketika Norman Borlaug memuliakan gandum bertangkai pendek yang tahan penyakit; ia meraih Hadiah Nobel Perdamaian pada ${M.GREEN.nobel}. Gandum <b>semi-kerdil</b> menyalurkan pertumbuhannya ke bulir, bukan batang: dengan pupuk berlimpah, gandum tinggi tumbuh dengan malai berat dan roboh (<b>rebah</b>); varietas pendek yang kokoh tetap berdiri. International Rice Research Institute di Filipina merilis padi IR8 pada ${M.GREEN.ir8}. India dan Pakistan menanam gandum baru itu di Punjab sejak pertengahan 1960-an.</p>
      <table class="data">
        <tr><th>India, gandum</th>${M.WHEAT_IN.map(([y]) => `<th>${y}–${String(y + 1).slice(2)}</th>`).join('')}</tr>
        <tr><td>juta ton</td>${M.WHEAT_IN.map(([, v]) => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Pemerintah India, <i>Agricultural Statistics at a Glance</i>.) Panen gandum India tumbuh sekitar sepuluh kali lipat dalam enam puluh tahun sementara penduduknya naik dari ${M.INDIA_POP[1961]} juta (1961) menjadi ${n(M.INDIA_POP[2011])} juta (2011), dan kelaparan, yang membunuh jutaan orang di bawah pemerintahan Inggris sampai 1943, tidak kembali.</p>
      <p><b>Dampak positif.</b> Pangan jauh lebih banyak dari lahan yang sama; kelaparan lebih sedikit; harga pangan lebih rendah; lebih sedikit hutan dibuka untuk lahan pertanian daripada yang seharusnya diperlukan.</p>
      <p><b>Dampak negatif.</b> Paket ini berbiaya, sehingga petani besar yang mampu membeli benih, pupuk, dan pompa paling diuntungkan, dan banyak petani kecil terlilit utang atau menjual lahannya. <b>Monokultur</b> beberapa varietas mengurangi keragaman tanaman. Limpasan pupuk dan pestisida mencemari air; irigasi besar-besaran menguras akuifer (muka air tanah Punjab terus turun) dan membuat tanah asin (lihat 5.10). Keuntungan terbesar ada di Asia dan Amerika Latin; sebagian besar Afrika Sub-Sahara, dengan tanaman tadah hujan yang beragam (sorgum, jawawut, singkong) dan sedikit irigasi, merasakan jauh lebih sedikit.</p>
      <p>Gambar: ${red('red')} panen gandum India, dasawarsa demi dasawarsa, dan gandum semi-kerdil yang malainya berat tetap berdiri sementara gandum tinggi tradisional rebah; ${blue('blue')} masukan yang menyertainya.</p>`,
    cam: { target: [ST.green - 0.6, 2.4, 0], az: 0, el: 16, dist: 50 }, lit: 'dwarf', look: {}, scene: 'green',
    fig: "Revolusi Hijau",
  },
  {
    kicker: '5.6', title: "Wilayah produksi pertanian", sub: "iklim dan bid-rent",
    body: `
      <p class="lede">Wilayah pertanian pertama-tama mengikuti <b>iklim</b>: suhu dan curah hujan menentukan apa yang tumbuh tanpa bantuan. Kekuatan ekonomi, terutama biaya lahan dan biaya mencapai pasar, kemudian menentukan tanaman mana di antara yang mungkin dipilih petani.</p>
      <p><b>Iklim.</b> Di tempat curah hujan di bawah sekitar ${M.DRY} mm per tahun, tanaman perlu diirigasi, sehingga daerah kering dipakai untuk penggembalaan: <b>penggembalaan nomaden</b> di negara berkembang, <b>peternakan lahan luas</b> di negara maju. <b>Tropis basah</b> (hangat sepanjang tahun, lebih dari sekitar ${n(M.WET_P)} mm) memiliki perladangan berpindah di hutan hujan, perkebunan tanaman komersial, dan padi sawah intensif di tempat hujan datang sebagai monsun. <b>Pertanian Mediterania</b> menanam zaitun, anggur, ara, dan jeruk yang tahan kering di tempat musim panasnya panas dan kering (California, Chile tengah, Cape di Afrika Selatan, Australia selatan, dan Mediterania sendiri). Garis lintang tengah yang lembap memiliki <b>biji-bijian komersial</b> di tepinya yang lebih kering (gandum Great Plains, Ukraina, Pampas), <b>campuran tanaman dan ternak</b> di bagian tengah, dan <b>peternakan sapi perah</b> di tempat musimnya pendek dan sejuk.</p>
      <table class="data">
        <tr><th>tempat</th><th>°C</th><th>mm</th><th>pertanian</th></tr>
        ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${String(p.t).replace('-', '−')}</td><td>${n(p.p)}</td><td>${p.farm}</td></tr>`).join('')}
      </table>
      <p>(Suhu dan curah hujan rata-rata tahunan, normal iklim yang dibulatkan.)</p>
      <p><b>Teori bid-rent.</b> Lahan di dekat pasar banyak diminati, sehingga lebih mahal; petani di sana harus menanam sesuatu yang menghasilkan cukup banyak per hektare untuk membayar sewa itu. Maka penggunaan <b>intensif</b> (kebun sayur, peternakan sapi perah) menempati lahan terdekat dari kota dan penggunaan <b>ekstensif</b> (biji-bijian, penggembalaan) menempati lahan yang lebih murah dan lebih jauh. Model von Thünen (5.8) menghitungnya cincin demi cincin. Kini, truk berpendingin dan angkutan udara memungkinkan tanaman tumbuh jauh dari tempat dijual, sehingga iklim lebih penting dan jarak kurang penting daripada dulu.</p>
      <p>Gambar: sepuluh tempat pada kertas grafik, suhu terhadap curah hujan, masing-masing menyala bergantian dengan cara bertaninya; ${blue('blue')} daerah kering dan ${red('red')} tropis basah.</p>`,
    cam: { target: [ST.regions - 0.4, 3.9, 0], az: 0, el: 6, dist: 46 }, lit: 'places', look: {}, scene: 'regions',
    fig: "Iklim dan pertanian",
  },
  {
    kicker: '5.7', title: "Organisasi keruangan pertanian", sub: "pertanian komersial dan agribisnis",
    body: `
      <p class="lede">Petani <b>subsisten</b> menanam pangan terutama untuk keluarga sendiri, di petak kecil dengan tenaga kerja keluarga; inilah cara hidup sebagian besar petani di negara berkembang. Petani <b>komersial</b> menanam tanaman dan memelihara hewan untuk dijual, dan pertanian yang paling komersial diatur seperti industri lainnya.</p>
      <p><b>Monokultur tanam</b> (satu tanaman di satu ladang tahun demi tahun) dan <b>monokultur</b> (seluruh wilayah dipakai untuk satu atau beberapa tanaman) membuat pertanian bisa berspesialisasi, membeli mesin yang tepat, dan menjual dalam jumlah besar, dengan akibat tanah yang terkuras, hama, dan ketergantungan pada satu harga.</p>
      <p><b>Skala ekonomi.</b> Pertanian besar membagi biaya mesin pemanen, kandang, atau kontrak ke lebih banyak produksi, sehingga biaya per bushel atau per ekor lebih rendah. Pertanian AS makin sedikit dan makin besar selama sembilan puluh tahun:</p>
      <table class="data">
        <tr><th>Amerika Serikat</th><th>jumlah pertanian</th><th>rata-rata luas</th></tr>
        <tr><td>1935 (puncak)</td><td>sekitar ${M.FARMS[1935].n} juta</td><td>${M.FARMS[1935].acres} acre</td></tr>
        <tr><td>2022</td><td>${M.FARMS[2022].n} juta</td><td>${M.FARMS[2022].acres} acre</td></tr>
      </table>
      <p>(USDA; Sensus Pertanian 2022.)</p>
      <p><b>Agribisnis</b> adalah pertanian sebagai bagian dari sistem perusahaan: perusahaan benih, pupuk, dan mesin di hulu, pengolah, distributor, dan pengecer di hilir. <b>Integrasi vertikal</b> adalah satu perusahaan memiliki beberapa tahap rantai itu. Dalam industri ayam pedaging (broiler) AS, seorang <b>integrator</b> seperti Tyson atau Pilgrim’s Pride memiliki pabrik pakan, induk ayam dan penetasan, ayamnya, dan pabrik pengolahan; <b>peternak kontrak</b> memiliki kandang dan membesarkan ayam sekitar ${M.BROILER.weeks} minggu dengan imbalan upah. Lebih dari ${M.BROILER.contract}% ayam pedaging dibudidayakan dengan cara ini (USDA). <b>Integrasi horizontal</b> adalah perusahaan membeli perusahaan lain pada tahap yang sama, sehingga segelintir perusahaan menguasai pemotongan daging atau benih.</p>
      <p>Jaringan ini melintasi perbatasan: pertanian komersial di Brasil atau Kenya menanam untuk jaringan supermarket di Eropa, dan segelintir korporasi memperdagangkan sebagian besar biji-bijian dunia.</p>
      <p>Gambar: rantai ayam yang terintegrasi vertikal, bagian ${red('red')} milik integrator dari pabrik pakan sampai pabrik pengolahan, kandang ${blue('blue')} milik peternak kontrak, ayam tumbuh saat melewatinya. Di depan, rata-rata pertanian AS (luasnya sesuai skala) dibandingkan dengan jumlah pertanian, 1935 dan 2022.</p>`,
    cam: { target: [ST.spatial, 0.4, 2.2], az: 0, el: 50, dist: 46 }, lit: 'integrator', look: {}, scene: 'spatial',
    fig: "Integrasi vertikal",
  },
  {
    kicker: '5.8', title: "Model von Thünen", sub: "cincin penggunaan lahan di sekitar pasar",
    body: `
      <p class="lede">Dalam <i>The Isolated State</i> (1826), Johann Heinrich von Thünen, seorang petani di Jerman utara, bertanya mengapa lahan di sekitar kota pasar dipakai dalam bentuk cincin. Jawabannya: laba tiap tanaman turun seiring biaya mengangkutnya ke pasar, sehingga setiap bidang lahan jatuh ke penggunaan yang mampu membayar <b>sewa</b> tertinggi pada jarak itu.</p>
      <p><b>Asumsi.</b> Satu kota pasar dalam “negara terisolasi” tanpa perdagangan ke luar; lahan datar dan seragam dengan kesuburan sama; satu cara angkut (kuda dan pedati), dengan biaya naik tetap seiring jarak; petani yang semuanya mengejar laba terbesar.</p>
      <p><b>Sewa lahan.</b> Untuk tiap tanaman, sewa yang mampu dibayar petani per hektare adalah nilainya di pasar, dikurangi biaya menanamnya, dikurangi biaya mengangkutnya ke sana: <i>R</i> = <i>E</i>(<i>p</i> − <i>c</i>) − <i>E</i><i>f</i><i>d</i> (hasil <i>E</i>, harga <i>p</i>, biaya <i>c</i>, ongkos angkut <i>f</i> per ton per km, jarak <i>d</i>). Jika digambar terhadap jarak, sewa tiap tanaman adalah <b>garis bid-rent</b> yang menurun: curam untuk tanaman yang berat, besar, atau mudah busuk dibanding nilainya, landai untuk yang murah dipindahkan. Garis tertinggi pada tiap jarak memenangi lahan itu.</p>
      <table class="data">
        <tr><th>cincin (angka hipotetis)</th><th>sewa di kota</th><th>turun per km</th><th>menang sampai</th></tr>
        ${M.USES.map((u, i) => `<tr><td>${u.name}</td><td>$${n(A(u))}</td><td>$${n(S(u))}</td><td>${r0(ED[i])} km</td></tr>`).join('')}
      </table>
      <p><b>Cincin-cincinnya.</b> (1) <b>Pertanian sayur dan peternakan sapi perah</b>: susu dan sayuran yang mudah busuk harus tiba di kota dalam keadaan segar, dan menghasilkan paling banyak per hektare. (2) <b>Hutan</b>: kayu bakar dan kayu bangunan berat serta besar dan kota membakar sangat banyak, sehingga kayu ditanam dekat kota, yang mengejutkan bagi mata modern. (3) <b>Biji-bijian dan tanaman ladang</b>, yang awet dan lebih ringan dibanding nilainya. (4) <b>Peternakan lahan luas</b>: hewan berjalan sendiri ke pasar. Di luarnya, lahan adalah hutan belantara, tak bernilai untuk dipertanikan.</p>
      <p><b>Keterbatasan masa kini.</b> Pendingin, truk, kereta api, dan angkutan udara memangkas dan meratakan biaya angkut (pada gambar, memotong ongkos angkut seperempat mendorong tepi peternakan dari ${r0(ED[3])} ke ${r0(EDLOW[3])} km); lahan tidak seragam; pemerintah memberi subsidi; dan pasar bersifat global, sehingga bunga potong dari Kenya dan daging domba dari Selandia Baru sampai ke Eropa. Meski begitu, logika sewa dan jarak muncul di sekitar kota di mana-mana: peternakan sapi perah dan kebun sayur di dekatnya, biji-bijian dan penggembalaan jauh darinya, dan secara global dalam cara pertanian intensif mengelompok di dekat pasar yang kaya.</p>
      <p>Gambar: keempat garis bid-rent pada kertas grafik, bagian tempat masing-masing menawar tertinggi digambar tebal, dan di bawahnya cincin-cincin yang terbentuk di sekeliling kota. Pedati sebuah pertanian pergi dan kembali; di tengah tiap putaran ongkos angkut turun dan cincin-cincin melebar.</p>`,
    cam: { target: [ST.thunen - 3, 2.2, -3.5], az: 0, el: 30, dist: 64 }, lit: 'grain', look: {}, scene: 'thunen',
    fig: "Cincin von Thünen",
  },
  {
    kicker: '5.9', title: "Sistem pertanian global", sub: "rantai komoditas dan kopi",
    body: `
      <p class="lede">Sebagian besar pangan kini bergerak lewat <b>sistem global</b>: <b>rantai komoditas</b> menghubungkan petani yang menanam suatu tanaman dengan pengolah, pengirim, penyangrai, grosir, dan pengecer yang membawanya ke pembeli. Siapa yang memegang kuasa di sepanjang rantai menentukan siapa yang beruntung darinya.</p>
      <p><b>Kopi</b> adalah contoh klasik. Kopi hanya tumbuh di daerah tropis (“sabuk biji kopi”), kebanyakan di pertanian kecil; sebagian besar diminum di negara kaya yang jauh. Pada ${M.COFFEE_YEAR} dunia menghasilkan ${mt(M.COFFEE_WORLD)} juta ton kopi hijau (FAOSTAT):</p>
      <table class="data">
        <tr><th>produsen</th><th>juta t</th><th>pangsa</th></tr>
        ${M.COFFEE.slice(0, 6).map(([c, t]) => `<tr><td>${c}</td><td>${mt(t)}</td><td>${(100 * t / M.COFFEE_WORLD).toFixed(0)}%</td></tr>`).join('')}
      </table>
      <p>Biji kopi diekspor dalam bentuk hijau, dan <b>nilai tambah</b> terjadi di tempat biji itu disangrai, diberi merek, dan dijual: di Amerika Serikat, Jerman, Italia, dan Jepang. Petani mungkin hanya mendapat sebagian kecil dari yang dibayar peminum (pada dolar hipotetis di gambar, ${Math.round(100 * M.VALUE[0].v)} sen). Negara yang bergantung pada ekspor satu atau dua tanaman rentan terhadap harga-harganya, yang berayun mengikuti cuaca dan pasar; pola kolonial tanaman komersial ekspor masih bertahan.</p>
      <p><b>Pisang</b> menunjukkan sisi politiknya. Perusahaan AS seperti United Fruit Company memiliki perkebunan, rel kereta, dan pelabuhan yang luas di Amerika Tengah sejak akhir 1800-an, dan pengaruh mereka terhadap pemerintah melahirkan istilah “republik pisang” (banana republic). Ekuador kini menjadi eksportir pisang terbesar.</p>
      <p><b>Hubungan politik</b> membentuk sistem ini: tarif dan subsidi (farm bill AS, Kebijakan Pertanian Bersama UE) membuat tanaman negara kaya lebih murah di pasar dunia; perjanjian dagang dan WTO menetapkan aturan; bantuan pangan bisa membantu atau merugikan petani setempat; dan negara yang kekurangan lahan (negara-negara Teluk, Tiongkok) membeli atau menyewa lahan pertanian di luar negeri. <b>Jaringan distribusi pangan global</b> itu panjang: gangguan (perang di lumbung pangan seperti Ukraina, terusan yang tersumbat) menaikkan harga di tempat yang jauh.</p>
      <p>Gambar: ${red('red')} petani kopi, ditinggikan menurut panennya; ${blue('blue')} importir terbesar; biji kopi menempuh jalur laut, dan tumpukan di Pasifik menunjukkan ke mana sedolar kopi pergi (hipotetis).</p>`,
    cam: MAP(ST.global), lit: 'coffee', look: {}, scene: 'global',
    fig: "Rantai komoditas",
  },
  {
    kicker: '5.10', title: "Dampak praktik pertanian", sub: "lahan, air, dan tanah",
    body: `
      <p class="lede">Setiap praktik pertanian mengubah lahan yang digarapnya. Sebagian perubahan bertahan berabad-abad; sebagian merusak kemampuan lahan untuk ditanami.</p>
      <p><b>Modifikasi lanskap.</b> <b>Terasering</b> memotong undakan datar pada lereng agar air meresap, bukan mengalir, sehingga tanah tertahan: terasering sawah di Bali, Cordillera Filipina, dan Tiongkok selatan, terasering Inka di Andes. <b>Irigasi</b> membawa air ke lahan kering, dari kanal Mesopotamia kuno sampai lingkaran center-pivot di Great Plains. <b>Pengeringan lahan basah</b> menjadikan polder Belanda dan sebagian besar Midwest AS serta tepi Everglades sebagai lahan pertanian, dengan mengorbankan habitat dan pengendali banjir alami. <b>Tebang dan bakar</b> membuka hutan; berkelanjutan jika bera panjang, tetapi tidak lagi ketika penduduk bertambah dan bera memendek. <b>Nomadisme pastoral</b> memindahkan kawanan agar rumput bisa pulih, tetapi bila kawanan membesar atau perbatasan dan pagar menghentikan perpindahan, lahan digembalai berlebihan.</p>
      <p><b>Dampak lingkungan.</b></p>
      <table class="data">
        <tr><th>masalah</th><th>penyebab</th><th>contoh</th></tr>
        <tr><td>erosi tanah</td><td>membajak lereng, ladang terbuka, penggembalaan berlebihan</td><td>Dust Bowl AS pada 1930-an</td></tr>
        <tr><td>salinisasi tanah</td><td>irigasi tanpa drainase: muka air tanah naik dan air yang menguap meninggalkan garamnya</td><td>Mesopotamia; dataran Indus di Pakistan; diperkirakan ${M.SALINE}% atau lebih lahan irigasi dunia</td></tr>
        <tr><td>desertifikasi</td><td>penggembalaan berlebihan, penanaman berlebihan, dan kekeringan di lahan kering</td><td>Sahel</td></tr>
        <tr><td>deforestasi</td><td>pembukaan lahan untuk sapi, kedelai, dan kelapa sawit</td><td>Amazon; Indonesia dan Malaysia</td></tr>
        <tr><td>pencemaran air</td><td>limpasan pupuk dan kotoran ternak, pestisida</td><td>“zona mati” di Teluk Meksiko</td></tr>
        <tr><td>penipisan akuifer</td><td>memompa lebih cepat daripada hujan mengisi ulang</td><td>Akuifer Ogallala; Punjab</td></tr>
      </table>
      <p><b>Laut Aral</b>, danau terbesar keempat di bumi pada ${M.ARAL.from} (sekitar ${n(M.ARAL.area1960)} km²), menyusut menjadi sebagian kecil ukurannya setelah perencana Soviet mengalihkan ${M.ARAL.rivers} untuk mengairi kapas; dasar yang kering menghembuskan debu garam dan pestisida ke pertanian di sekitarnya.</p>
      <p><b>Konservasi</b> menjadi jawabannya: membajak mengikuti kontur, tanpa olah tanah, tanaman penutup, rotasi tanam, penahan angin, irigasi tetes, drainase, dan penggembalaan bergilir.</p>
      <p>Gambar: pada tiap badai, hujan membawa tanah lapisan atas ${red('red')} menuruni lereng gundul sementara terasering menahan air ${blue('blue')}; di sebelah kanan, irigasi tanpa drainase menaikkan muka air tanah selama ${M.SALT.years} tahun, garam menumpuk di permukaan dan tanaman kerdil, lalu drainase menurunkannya lagi.</p>`,
    cam: { target: [ST.impacts - 1.8, 0.6, 0], az: 0, el: 20, dist: 44 }, lit: 'salt', look: {}, scene: 'impacts',
    fig: "Lereng dan garam",
  },
  {
    kicker: '5.11', title: "Tantangan pertanian masa kini", sub: "teknologi, pola makan, dan akses ke pangan",
    body: `
      <p class="lede">Pertanian masa kini harus memberi makan lebih dari delapan miliar orang, banyak di antaranya makin kaya dan makan lebih banyak daging, tanpa menguras lahan, air, dan iklim. Tanggapannya diperdebatkan.</p>
      <p><b>Bioteknologi.</b> <b>Organisme hasil rekayasa genetika</b> (GMO) membawa gen yang ditambahkan di laboratorium: tanaman yang tahan serangga atau herbisida, atau “golden rice” dengan vitamin A. Lebih dari ${M.GMO}% lahan jagung dan kedelai AS direkayasa secara genetik (USDA). Pendukung menunjuk hasil panen lebih tinggi dan insektisida lebih sedikit; pengkritik menunjuk gulma yang kebal herbisida, kuasa perusahaan benih yang mematenkan benih, dan dampak jangka panjang yang tak pasti; UE membatasinya.</p>
      <p><b>Gerakan alternatif.</b> Pertanian <b>organik</b> menghindari pupuk sintetis dan pestisida. <b>Tanaman khusus bernilai tambah</b> (produk organik, heirloom, fair trade, atau bermerek lokal) menghasilkan lebih banyak per unit. Sertifikasi <b>fair trade</b> menjanjikan petani kopi, kakao, atau pisang harga minimum dan premi untuk komunitas mereka. <b>Gerakan pangan lokal</b> (pasar petani, pertanian yang didukung komunitas) memperpendek jarak tempuh pangan dan menjaga uang tetap dekat dengan rumah. <b>Pertanian kota</b> menanam pangan di atap dan lahan kosong; <b>kebun komunitas</b> berbagi petak.</p>
      <p><b>Pergeseran pola makan.</b> Seiring naiknya pendapatan, orang makan lebih banyak daging, produk susu, dan makanan olahan, dan memelihara hewan memerlukan jauh lebih banyak lahan, air, dan biji-bijian per kalori daripada menanam tanaman untuk manusia. Daging makin banyak berasal dari <b>CAFO</b> (concentrated animal feeding operations): ribuan hewan dikurung, efisien dan murah, tetapi dengan kotoran yang mencemari air, pemakaian antibiotik yang berat, dan masalah kesejahteraan hewan. <b>Akuakultur</b> (budi daya ikan) tumbuh cepat: pada ${M.FISH.year}, untuk pertama kalinya, hewan akuatik budi daya (${M.FISH.farmed} juta ton) melampaui yang ditangkap di alam liar (${M.FISH.caught} juta ton) (FAO).</p>
      <p><b>Akses ke pangan.</b> Kelaparan sebagian besar adalah masalah kemiskinan dan distribusi, bukan kurangnya pangan di dunia. <b>Gurun pangan</b> (food desert) adalah daerah yang sulit untuk membeli pangan sehat dengan harga terjangkau: USDA menghitung wilayah sensus berpendapatan rendah sebagai beraksesibilitas rendah bila sedikitnya ${M.DESERT.share}% penduduknya (atau ${M.DESERT.people}) tinggal lebih dari ${M.DESERT.urbanMi} mil dari supermarket di kota, atau ${M.DESERT.ruralMi} mil di pedesaan. Gurun pangan umum di lingkungan kota berpendapatan rendah dan daerah perdesaan terpencil; penduduknya mengandalkan minimarket dan makanan cepat saji. Kerawanan pangan juga meningkat akibat konflik, kekeringan, dan lonjakan harga.</p>
      <p>Gambar: sebuah kota hipotetis dengan blok seperempat mil berukuran ${M.CITY.n} kali ${M.CITY.n}. Ke-${blue('blue')} supermarket masing-masing menjangkau satu mil; ketika satu tutup, rumah-rumah yang berjarak lebih dari satu mil dari toko mana pun, ${red('red')}, menjadi gurun pangan. Di sebelah kanan, ikan budi daya dan tangkapan, ${M.FISH.year}.</p>`,
    cam: { target: [ST.challenges - 1.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'desert', look: {}, scene: 'challenges',
    fig: "Gurun pangan",
  },
  {
    kicker: '5.12', title: "Perempuan dalam pertanian", sub: "petani yang terabaikan",
    body: `
      <p class="lede">Perempuan mengerjakan porsi besar pekerjaan pertanian dunia, namun sejak lama mereka kurang tercatat dan mendapat lebih sedikit lahan, kredit, dan penyuluhan yang membuat pertanian menguntungkan. Peran mereka beragam menurut wilayah, budaya, dan jenis pertanian.</p>
      <p><b>Seberapa banyak.</b> Perempuan sekitar ${M.WOMEN.labor}% dari angkatan kerja pertanian di negara berkembang, dari sekitar seperlima di Amerika Latin sampai sekitar separuh di sebagian Afrika dan Asia Timur (FAO, 2011). Sistem agripangan mempekerjakan ${M.WOMEN.agrifoodW}% dari semua perempuan pekerja di dunia dan ${M.WOMEN.agrifoodM}% laki-laki pekerja (FAO, 2023). Di Amerika Serikat, ${M.WOMEN.usProducers}% produsen pertanian adalah perempuan pada 2022 (Sensus Pertanian).</p>
      <p><b>Apa yang mereka kerjakan.</b> Dalam pertanian subsisten, perempuan sering menanam tanaman pangan keluarga sementara laki-laki menanam tanaman komersial; mereka juga mengolah dan memasarkan pangan, mengambil air dan bahan bakar, serta merawat ternak kecil, sebagian besar berupa kerja keluarga tanpa upah yang tidak tertangkap statistik. Dalam pertanian komersial banyak perempuan bekerja sebagai buruh upahan di perkebunan dan tempat pengepakan (bunga di Kenya dan Kolombia, buah di Chile), sering kali dalam pekerjaan yang paling tidak aman.</p>
      <p><b>Kesenjangan.</b> Perempuan bertani dengan lebih sedikit: lebih sedikit yang memegang hak atas tanah (hukum waris dan adat menguntungkan laki-laki), mereka mendapat lebih sedikit kredit, penyuluhan, pupuk, dan benih unggul. Maka hasil di petak perempuan ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% lebih rendah daripada petak laki-laki, bukan karena kurang terampil. FAO memperkirakan akses yang setara akan menaikkan hasil di pertanian perempuan sebesar ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}%, total produksi pertanian di negara berkembang sebesar ${M.WOMEN.outLo}–${M.WOMEN.outHi}%, dan mengurangi jumlah orang lapar sebesar ${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} juta.</p>
      <p><b>Perubahan.</b> Reforma agraria yang memberi perempuan hak atas tanah, kredit mikro (Grameen Bank di Bangladesh), koperasi perempuan, dan program penyuluhan yang menyasar perempuan menutup kesenjangan di beberapa tempat. Saat laki-laki bermigrasi ke kota untuk bekerja, perempuan makin banyak mengelola pertanian yang mereka tinggalkan: <b>feminisasi pertanian</b> di Asia Selatan dan sebagian Afrika.</p>
      <p>Gambar: seratus pekerja pertanian di negara berkembang, ${M.WOMEN.labor} di antaranya ${red('women')}; di sebelah kanan, hasil di petak laki-laki dan petak ${red('women’s')}, kesenjangan menutup dengan akses yang setara (perkiraan tengah FAO, ${M.WGAP}%).</p>`,
    cam: { target: [ST.women - 0.5, 0.8, 0.4], az: 0, el: 36, dist: 38 }, lit: 'women', look: {}, scene: 'women',
    fig: "Perempuan dalam pertanian",
  },
];

const t = (title, rows = () => []) => ({ text: title, facts: rows });
export const PLATES = {
  farmers: t(`Negara dengan ${M.AG_FARM}% atau lebih dari seluruh pekerjanya di bidang pertanian, 2023 (perkiraan model ILO, lewat Bank Dunia). Hampir semuanya di Afrika Sub-Sahara, ditambah Afganistan, Laos, dan Korea Utara.`, () => [['world', `${M.AG_WORLD}%`], ['highest', `Burundi ${M.AGEMP.Burundi}%`], ["negara berpendapatan rendah", `${M.AG_LOW}%`]]),
  between: t(`Negara dengan ${M.AG_FEW}–${M.AG_FARM - 1}% pekerja di bidang pertanian: sebagian besar Asia dan Amerika Latin, tempat pertanian menyusut seiring orang pindah ke kota.`, () => [['India', `${M.AGEMP.India}%`], ['China', `${M.AGEMP.China}%`], ['Brazil', `${M.AGEMP.Brazil}%`]]),
  few: t(`Negara dengan kurang dari ${M.AG_FEW}% pekerja bertani: dunia kaya, dengan pertanian komersial yang termekanisasi.`, () => [["Amerika Serikat", `${M.AG_US}%`], ["negara berpendapatan tinggi", `${M.AG_HIGH}%`]]),
  agpin: t("Enam negara dari angkatan kerja paling agraris sampai salah satu yang paling sedikit.", () => M.AG_PINS.map(([c, , , w]) => [w, `${M.AGEMP[c]}%`])),
  ...Object.fromEntries(M.SYSTEMS.map(s => [s.key, t(`${s.name}: ${s.kind} dan ${s.econ}. ${s.what[0].toUpperCase() + s.what.slice(1)}. Di mana: ${s.where}.`, () => [['kind', s.kind], ['economy', s.econ]])])),
  metes: t("Metes and bounds: bidang tanah yang diuraikan dari tanda ke tanda lewat arah dan jarak, seperti dalam akta tiga belas koloni. Juru ukur menelusurinya patok demi patok.", st => { const k = M.calls[M.metesAt(st.c).k]; return [['from', k.from], ['call', `${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod`], ['to', k.to]]; }),
  village: t("Bidang tanah tetangga yang tak beraturan, dan desa mengelompok di sekitar lapangan hijau dan balai pertemuannya, seperti di New England masa kolonial."),
  creek: t("Sebuah sungai kecil: akta metes and bounds mengikuti ciri alam, sehingga bidang tanah berkelok mengikuti sungai dan punggung bukit."),
  township: t(`Sebuah township dari Public Land Survey System (${M.PLSS.ordinance}): ${M.PLSS.miles} mil persegi, ${M.PLSS.sections} section seluas ${M.PLSS.acres} acre, bernomor dari 1 di sudut timur laut bolak-balik sampai ${M.PLSS.sections}.`, st => [['section', `${M.surveyOrder(st.c)}`], ["satu section", `1 mil persegi, ${M.PLSS.acres} acre`]]),
  homesteads: t(`Rumah-rumah pertanian di seperempat section (${M.PLSS.quarter} acre, Homestead Act tahun ${M.PLSS.homestead}): setiap keluarga di tanahnya sendiri, permukiman tersebar.`, () => [["seperempat section", `${M.PLSS.quarter} acres`]]),
  longlots: t(`Long lots: jalur sempit sekitar ${M.LONGLOT.ratio} kali lebih dalam daripada lebar tepi sungainya, masing-masing dengan dermaga; rumah berderet di sepanjang jalan sungai.`, () => [["digunakan dalam", "Quebec, Louisiana, sebagian Texas"]]),
  river: t("Sungai: di Amerika Utara Prancis ia adalah jalan raya, sehingga setiap bidang tanah memerlukan sepotong tepinya."),
  spread: t(`Pertanian menyebar dari tempat-tempat asalnya sekitar ${M.SPREAD_KM} km per tahun, laju yang diperkirakan untuk Eropa (skematis).`, st => [["tahun lalu", n(Math.round(M.hearthAgo(st.c) / 100) * 100)]]),
  hearths: t("Tempat asal domestikasi, setiap pin naik pada tanggal perkiraannya.", () => M.HEARTHS.map(h => [`${h.name}, ${n(h.ago)}`, h.crops])),
  exchange: t(`Pertukaran Kolumbus, setelah ${M.COLUMBUS}: biru dari Amerika, abu-abu ke arah sana.`, () => M.EXCHANGE.map(r => [r.name, r.what])),
  farmshare: t("Petani sebagai porsi angkatan kerja AS (USDA). Sembilan puluh dari seratus pekerja bertani pada 1790; kurang dari tiga pada 1990.", st => { const y = M.secondYear(st.c); return [['year', `${Math.floor(y)}`], ['farmers', `${M.at(M.FARMERS, y).toFixed(1)}%`]]; }),
  wheat: t("Jam kerja untuk menanam 100 bushel gandum (USDA): bajak jalan kaki dan tabur tangan pada 1830, mesin tarikan kuda pada 1890, traktor dan mesin pemanen sesudahnya.", () => M.WHEAT_H.map(([y, h]) => [`${y}`, `${M.WHEAT_RANGE[y] || h} hours`])),
  inventions: t("Penemuan-penemuan Revolusi Pertanian Kedua.", () => M.INVENT.map(r => [`${r.name}, ${r.y}`, r.who])),
  people: t("Di mana para pekerja berada: setiap sosok mewakili sepersepuluh angkatan kerja AS, berjalan dari pertanian ke kota saat porsi pertanian turun.", st => [["di pertanian", `${(M.at(M.FARMERS, M.secondYear(st.c)) / 10).toFixed(1)} dari 10`]]),
  indiawheat: t("Panen gandum India, juta ton, menurut tahun panen (Pemerintah India).", () => M.WHEAT_IN.map(([y, v]) => [`${y}–${String(y + 1).slice(2)}`, `${v}`])),
  tall: t("Gandum tinggi tradisional: dengan pupuk, malainya yang berat menarik tangkai yang lemah hingga roboh (rebah), dan bulirnya hilang."),
  dwarf: t(`Gandum semi-kerdil, dimuliakan Norman Borlaug di Meksiko sejak ${M.GREEN.mexico}: tangkai pendek dan kokoh yang menopang malai bulir yang berat.`, () => [["Hadiah Nobel Perdamaian", `${M.GREEN.nobel}`], ["padi IR8", `${M.GREEN.ir8}`]]),
  inputs: t("Paket Revolusi Hijau: benihnya hanya berhasil bersama semua unsur lainnya.", () => M.INPUTS.map(q => [q.name, q.what])),
  dry: t(`Daerah kering, hujan di bawah sekitar ${M.DRY} mm per tahun: penggembalaan (penggembalaan nomaden, peternakan lahan luas), atau tanaman hanya dengan irigasi.`),
  tropics: t(`Tropis basah: hangat sepanjang tahun dan lebih dari sekitar ${n(M.WET_P)} mm: perladangan berpindah, perkebunan, dan padi sawah.`),
  places: t("Sepuluh tempat, suhu terhadap curah hujan, dan cara masing-masing bertani (normal iklim yang dibulatkan).", st => { const p = M.PLACES[M.placeAt(st.c).k]; return [['place', p.name], ['climate', `${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm: ${p.zone}`], ['farming', p.farm]]; }),
  integrator: t("Integrator: satu perusahaan memiliki pabrik pakan, induk ayam dan penetasan, ayam, dan pabrik pengolahan (integrasi vertikal).", () => M.CHAIN.map(q => [q.name, q.who])),
  grower: t(`Peternak kontrak memiliki kandang dan lahan serta membesarkan ayam milik integrator dengan upah; lebih dari ${M.BROILER.contract}% ayam pedaging AS dibudidayakan dengan cara ini.`),
  store: t("Supermarket: pengecer di ujung rantai."),
  birds: t(`Ayamnya: anak ayam dari penetasan, dibesarkan sekitar ${M.BROILER.weeks} minggu, diolah, dan dijual.`),
  scale: t("Pertanian yang makin sedikit dan makin besar: rata-rata pertanian AS (luas sesuai skala) dan jumlah pertanian (USDA).", () => [['1935', `${M.FARMS[1935].n} juta pertanian, ${M.FARMS[1935].acres} acre`], ['2022', `${M.FARMS[2022].n} juta pertanian, ${M.FARMS[2022].acres} acre`]]),
  ...Object.fromEntries(M.USES.map((u, i) => [u.key, t(`${u.name}: sewa $${n(A(u))} per hektare di kota, turun $${n(S(u))} untuk setiap km (hipotetis: R = E(p − c) − Efd).`, st => { const k = M.freightK(st.c), e = M.edges(k); return [["hasil E", `${u.E} t/ha`], ["harga − biaya", `$${u.p - u.c}/t`], ["ongkos angkut f", `$${u.f} per t per km`], ['ring', `${r0(i ? e[i - 1] : 0)}–${r0(e[i])} km`]]; })])),
  town: t("Kota pasar: satu-satunya pasar di negara terisolasi."),
  probe: t("Pertanian pada jarak ini menanam apa pun yang menawar sewa tertinggi di sana.", st => { const d = M.probeD(st.c), k = M.freightK(st.c), b = M.best(d, k); return [['distance', `${Math.round(d)} km`], ["penggunaan terbaik", b ? b.name : "tidak ada (hutan belantara)"], ['rent', b ? `$${Math.round(M.rent(b, d, k))} per ha` : '$0']]; }),
  coffee: t(`Petani kopi, ${M.COFFEE_YEAR}, ditinggikan menurut panen kopi hijaunya (FAOSTAT).`, () => M.COFFEE.slice(0, 5).map(([c, v]) => [c, `${mt(v)} juta t`])),
  importers: t("Importir kopi hijau terbesar, tempat kopi disangrai, diberi merek, dan diminum."),
  routes: t("Jalur laut dari pelabuhan petani ke penyangrai: Santos ke New York dan Rotterdam, Kota Ho Chi Minh ke Genoa, Buenaventura ke New Orleans, Djibouti ke Hamburg."),
  value: t("Ke mana sedolar kopi eceran pergi di sepanjang rantai (hipotetis): sebagian besar nilai ditambahkan setelah biji meninggalkan petani.", () => M.VALUE.map(q => [q.who, `${Math.round(q.v * 100)}¢`])),
  bare: t("Lereng gundul yang dibajak saat badai: air mengalir dan membawa tanah lapisan atas pergi (erosi)."),
  terraces: t("Terasering: undakan datar menahan hujan cukup lama untuk meresap, dan tanah tetap di tempat."),
  salt: t("Salinisasi: irigasi tanpa drainase menaikkan muka air tanah; air yang tertarik ke permukaan menguap dan meninggalkan garamnya, dan tanaman kerdil. Drainase menurunkannya lagi.", st => [["tahun irigasi", `${Math.round(M.SALT.years * M.saltU(st.c))}`], ['world', `sekitar ${M.SALINE}% atau lebih lahan irigasi rusak oleh garam`]]),
  desert: t(`Rumah yang berjarak lebih dari ${M.DESERT.urbanMi} mil dari supermarket mana pun (kota hipotetis): uji perkotaan USDA untuk akses rendah.`),
  homes: t("Rumah dalam jarak satu mil dari supermarket."),
  stores: t("Supermarket, masing-masing dengan lingkaran satu mil di sekelilingnya. Toko C tutup dan buka kembali sepanjang putaran.", st => [["toko C", M.storeOpen(st.c) > 0.98 ? 'open' : M.storeOpen(st.c) < 0.02 ? 'closed' : "tutup atau buka kembali"]]),
  fish: t(`Hewan akuatik, ${M.FISH.year}: hasil budi daya melampaui tangkapan alam untuk pertama kalinya (FAO, SOFIA 2024).`, () => [['aquaculture', `${M.FISH.farmed} juta t`], ['capture', `${M.FISH.caught} juta t`]]),
  women: t(`Perempuan: sekitar ${M.WOMEN.labor}% angkatan kerja pertanian di negara berkembang (FAO).`),
  men: t(`Laki-laki: sekitar ${100 - M.WOMEN.labor}%.`),
  yields: t(`Hasil di petak laki-laki dan perempuan: petak perempuan ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% lebih rendah karena kekurangan lahan, kredit, benih, pupuk, dan penyuluhan. Akses yang setara menutup kesenjangan (FAO).`, () => [["produksi di negara berkembang", `+${M.WOMEN.outLo}–${M.WOMEN.outHi}%`], ["orang lapar", `−${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} juta`]]),
};
