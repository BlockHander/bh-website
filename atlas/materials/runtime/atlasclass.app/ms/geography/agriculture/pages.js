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
    kicker: "Bab 5", title: "Pertanian dan guna tanah luar bandar", sub: "sistem pertanian, revolusi dan von Thünen",
    body: `
      <p class="lede">Pertanian ialah cara tertua manusia mengubah wajah bumi, dan masih yang terbesar: ladang dan padang ragut meliputi lebih banyak tanah daripada apa-apa lagi yang dibuat manusia. Di mana orang bertani, apa yang mereka tanam dan bagaimana mereka membahagikan tanah bergantung pada iklim, budaya, teknologi dan, semakin lama, pasaran global.</p>
      <p>Di Burundi lebih daripada lapan antara setiap sepuluh pekerja bertani (${M.AGEMP.Burundi}%); di Amerika Syarikat kurang daripada dua dalam seratus yang bertani (${M.AG_US}%), dan mereka memberi makan negara itu dengan banyak lebihan untuk dijual ke luar negara. Di seluruh dunia, ${M.AG_WORLD}% daripada semua pekerja berada dalam pertanian pada 2023, ${M.AG_LOW}% di negara berpendapatan rendah dan ${M.AG_HIGH}% di negara berpendapatan tinggi (anggaran ILO, melalui Bank Dunia). Jurang itu ialah kisah unit ini: revolusi pertanian yang membolehkan lebih sedikit petani memberi makan lebih ramai orang, model yang menerangkan di mana setiap tanaman ditanam, dan kos bertani pada skala planet.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>5.1</td><td>Pengenalan kepada pertanian</td></tr>
        <tr><td>5.2</td><td>Corak petempatan dan kaedah ukur</td></tr>
        <tr><td>5.3</td><td>Asal usul dan penyebaran pertanian</td></tr>
        <tr><td>5.4</td><td>Revolusi Pertanian Kedua</td></tr>
        <tr><td>5.5</td><td>Revolusi Hijau</td></tr>
        <tr><td>5.6</td><td>Wilayah pengeluaran pertanian</td></tr>
        <tr><td>5.7</td><td>Organisasi ruang pertanian</td></tr>
        <tr><td>5.8</td><td>Model von Thünen</td></tr>
        <tr><td>5.9</td><td>Sistem pertanian global</td></tr>
        <tr><td>5.10</td><td>Akibat amalan pertanian</td></tr>
        <tr><td>5.11</td><td>Cabaran pertanian kontemporari</td></tr>
        <tr><td>5.12</td><td>Wanita dalam pertanian</td></tr>
      </table>
      <p>Unit 5 menyumbang kira-kira 12–17% daripada peperiksaan AP.</p>
      <p>Rajah: setiap negara ditinggikan mengikut bahagian pekerjanya dalam pertanian, 2023. ${red("Merah")}: separuh atau lebih. ${blue("Biru")}: di bawah ${M.AG_FEW}%. Pin melawat enam negara bergilir-gilir.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 62, dist: 96 }, lit: 'farmers', look: {}, scene: 'cover',
    fig: "Siapa yang mengusahakan tanah, 2023",
  },
  {
    kicker: '5.1', title: "Pengenalan kepada pertanian", sub: "pertanian intensif dan ekstensif",
    body: `
      <p class="lede"><b>Pertanian</b> ialah penjagaan tanaman dan ternakan dengan sengaja untuk menghasilkan makanan, gentian dan bahan api. Apa yang boleh ditanam di sesuatu tempat bermula dengan <b>geografi fizikalnya</b>: iklim (suhu, hujan dan panjang musim tumbuh), tanah dan rupa bumi. Apa yang ditanam juga bergantung pada budaya, teknologi dan pasaran.</p>
      <p>Pertanian <b>intensif</b> melaburkan banyak buruh dan modal (mesin, baja, benih, pengairan) pada kawasan tanah yang kecil, dan mendapat hasil yang besar bagi setiap hektar. Ia terdapat di tempat tanah jarang atau mahal: berhampiran bandar, dan di lembah sungai yang padat didiami. Pertanian <b>ekstensif</b> menggunakan sedikit buruh dan modal bagi setiap hektar pada kawasan yang luas, di tempat tanah murah atau kurang baik: padang rumput kering, pinggir gurun, hutan tropika.</p>
      <table class="data">
        <tr><th>sistem</th><th>jenis</th><th>lokasi</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.kind}, ${s.econ}</td><td>${s.where}</td></tr>`).join('')}
      </table>
      <p><b>Contoh intensif.</b> <b>Penanaman sayur-sayuran pasar</b> (pertanian trak) menanam buah-buahan, sayur-sayuran dan bunga untuk pasaran bandar berdekatan, selalunya beberapa tanaman setahun. <b>Pertanian ladang</b> menanam satu tanaman tunai untuk dieksport di estet yang luas di kawasan tropika, secara tradisinya dimiliki orang asing dan diusahakan ramai buruh: warisan penjajahan. Pertanian <b>campuran tanaman dan ternakan</b>, seperti di Corn Belt AS, menanam jagung dan kacang soya dan memberi kebanyakannya kepada haiwan di ladang yang sama, maka ladang itu menjual daging, bukan bijirin. Pertanian sara diri intensif <b>padi sawah</b> di Asia Selatan dan Asia Timur melaburkan buruh yang amat banyak ke dalam petak sawah yang kecil.</p>
      <p><b>Contoh ekstensif.</b> <b>Pertanian pindah</b> (tebang dan bakar, swidden) membersihkan sebidang hutan tropika, membakarnya supaya abu menyuburkan tanah yang miskin, mengusahakannya selama kira-kira ${M.SHIFT.farmed} tahun dan kemudian membiarkannya tumbuh semula selama ${M.SHIFT.fallow} tahun atau lebih sementara petani membersihkan bidang lain. <b>Pengembalaan nomad</b> (nomadisme pastoral) memindahkan kumpulan kambing, biri-biri, unta atau yak antara padang ragut bermusim di tanah kering, pergerakan bermusim yang dipanggil <b>transhumans</b> apabila ia naik turun gunung. <b>Penternakan</b> ialah bentuk komersialnya: lembu atau biri-biri meragut di tanah berpagar yang luas.</p>
      <p>Pertanian juga sama ada <b>sara diri</b> (ditanam untuk memberi makan keluarga petani) atau <b>komersial</b> (ditanam untuk dijual); lihat 5.7.</p>
      <p>Rajah: enam ladang, sistem intensif di belakang dan ekstensif di hadapan, setiap petak bersaiz mengikut tanah yang digunakannya (skema). Tiang di belakang setiap satu ialah buruh dan modal yang dilaburkan pada setiap hektar (skema): ${red('red')} bagi sistem intensif, ${blue('blue')} bagi yang ekstensif.</p>`,
    cam: { target: [ST.systems - 0.6, 0.6, 0.6], az: 0, el: 40, dist: 50 }, lit: 'garden', look: {}, scene: 'systems',
    fig: "Enam sistem pertanian",
  },
  {
    kicker: '5.2', title: "Corak petempatan dan kaedah ukur", sub: "bagaimana tanah luar bandar dibahagikan",
    body: `
      <p class="lede">Petempatan luar bandar mempunyai tiga bentuk umum. Dalam petempatan <b>berkelompok</b> (nukleus), keluarga petani tinggal bersama di sebuah kampung dan berjalan ke ladang mereka. Dalam petempatan <b>bertabur</b>, setiap keluarga tinggal di ladangnya sendiri, jauh daripada jiran. Petempatan <b>linear</b> menyusun rumah di sepanjang jalan, sungai atau terusan.</p>
      <p>Cara tanah diukur dan dibahagikan membentuk corak yang terhasil, dan garisannya masih kelihatan dari udara.</p>
      <p><b>Metes and bounds</b> memerihalkan sebidang tanah mengikut ciri semula jadinya serta arah dan jarak di antaranya: dari sebatang pokok bertanda, sekian darjah timur dari utara sejauh sekian rod, ke longgokan batu, dan seterusnya mengelilingi bidang itu. Ia datang dari England dan digunakan di tiga belas koloni serta negeri yang dibentuk daripadanya (Kentucky, Tennessee); bidangnya tidak sekata, dan di New England ia tumbuh di sekeliling <b>kampung berkelompok</b> dengan dewan perhimpunan dan padang rumput bersama.</p>
      <table class="data">
        <tr><th>panggilan bidang itu (hipotesis)</th><th></th></tr>
        ${M.calls.map(k => `<tr><td>dari ${k.from}</td><td>${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod, ke ${k.to}</td></tr>`).join('')}
      </table>
      <p>(Satu rod ialah ${M.ROD} kaki.)</p>
      <p><b>Township and range</b>, Sistem Ukur Tanah Awam yang ditubuhkan oleh Land Ordinance tahun ${M.PLSS.ordinance}, meletakkan grid di atas kebanyakan tanah di sebelah barat negeri asal. Satu <b>township</b> ialah ${M.PLSS.miles} batu persegi dan mengandungi ${M.PLSS.sections} <b>seksyen</b> seluas satu batu persegi (${M.PLSS.acres} ekar), dinomborkan berulang-alik dari 1 di sudut timur laut hingga ${M.PLSS.sections} di tenggara. Homestead Act tahun ${M.PLSS.homestead} memberi peneroka satu suku seksyen, ${M.PLSS.quarter} ekar, supaya petani tinggal di tanah mereka sendiri: corak <b>bertabur</b> rumah ladang, dengan jalan di garisan seksyen, yang masih menjadikan Midwest seperti papan catur.</p>
      <p><b>Lot panjang</b>, yang digunakan oleh Perancis di Quebec dan Louisiana (dan di sebahagian Texas sejak pemerintahan Sepanyol), membahagikan tanah kepada jalur sempit yang memanjang ke belakang dari sungai, masing-masing mempunyai muka sungainya sendiri. Rumah ladang berdiri di hadapan setiap lot, maka ia membentuk petempatan <b>linear</b> di sepanjang jalan tepi sungai.</p>
      <p>Rajah: ${red('red')} bidang yang dilalui juruukur, panggilan demi panggilan; seksyen township dinomborkan mengikut urutan, masing-masing menyala apabila dicapai; lot panjang di sebatang sungai ${blue('blue')}.</p>`,
    cam: { target: [ST.survey, 0, 0.3], az: 0, el: 58, dist: 70 }, lit: 'township', look: {}, scene: 'survey',
    fig: "Tiga kaedah ukur",
  },
  {
    kicker: '5.3', title: "Asal usul dan penyebaran pertanian", sub: "pusat asal dan Pertukaran Columbus",
    body: `
      <p class="lede">Pertanian bermula secara bebas di beberapa <b>pusat asal</b>, tempat orang menjinakkan tumbuhan dan haiwan liar di sekeliling mereka, dan tersebar dari setiap satunya. Peralihan daripada mencari makanan kepada bertani ialah <b>Revolusi Pertanian Pertama</b> (Revolusi Neolitik), dan ia menjadikan kampung tetap, kemudian bandar dan negara, mungkin wujud.</p>
      <table class="data">
        <tr><th>pusat asal</th><th>kira-kira</th><th>dijinakkan</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${n(h.ago)} tahun lalu</td><td>${h.crops}</td></tr>`).join('')}
      </table>
      <p>(Penjinakan pertama yang dianggarkan; tarikhnya dipertikaikan dan berubah apabila penemuan baharu dibuat. Ethiopia, sumber kopi dan teff, dan timur Amerika Utara, dengan bunga matahari dan labu, ialah pusat asal yang lebih kecil.)</p>
      <p>Carl Sauer berhujah bahawa pertanian pertama ialah <b>penanaman vegetatif</b>, menumbuhkan tumbuhan baharu daripada keratan tumbuhan lama (talas, ubi keladi), di Asia Tenggara, dan bahawa <b>pertanian benih</b> datang kemudian di pusat asal lain. <b>Haiwan</b> yang dijinakkan hampir semuanya datang dari pusat asal Dunia Lama (biri-biri, kambing, lembu, khinzir, kuda); Amerika mempunyai llama, alpaka, tikus belanda dan ayam belanda.</p>
      <p>Pertanian tersebar dari setiap pusat asal melalui <b>penempatan semula</b>, apabila petani berpindah ke tanah baharu, dan melalui <b>pengembangan</b> apabila jiran menerimanya. Ke Eropah ia tersebar pada kadar kira-kira ${M.SPREAD_KM} km setahun (Ammerman dan Cavalli-Sforza). Iklim mengehadkannya: gandum dan barli tersebar ke timur dan barat di sepanjang latitud Bulan Sabit Subur jauh lebih mudah daripada jagung tersebar ke utara dan selatan melalui Amerika.</p>
      <p><b>Pertukaran Columbus.</b> Selepas ${M.COLUMBUS} tanaman dari pusat asal itu merentas lautan. Dari Amerika: <b>jagung, kentang, tomato, ubi kayu, koko, kacang tanah, cili dan tembakau</b>, yang menyokong pertumbuhan penduduk di Eropah, Afrika dan China. Ke Amerika: <b>gandum, padi, tebu, kopi dan pisang</b>; <b>lembu, kuda, khinzir dan biri-biri</b>; serta <b>cacar dan campak</b>, yang membunuh kebanyakan penduduk asli. Ladang tebu dan kopi, yang diusahakan oleh orang Afrika yang diperhambakan, membentuk semula Caribbean dan Brazil.</p>
      <p>Rajah: ${red('red')} pertanian tersebar dari setiap pusat asal pada kira-kira ${M.SPREAD_KM} km setahun (skema: jangkauan setiap pusat asal dihadkan, dan pertanian sampai ke Australia hanya bersama orang Eropah); kemudian Pertukaran Columbus, ${blue('blue')} dari Amerika dan kelabu ke sana.</p>`,
    cam: MAP(ST.hearths), lit: 'hearths', look: {}, scene: 'hearths',
    fig: "Pusat asal dan penyebaran",
  },
  {
    kicker: '5.4', title: "Revolusi Pertanian Kedua", sub: "mesin, kimia dan petani yang lebih sedikit",
    body: `
      <p class="lede"><b>Revolusi Pertanian Kedua</b> bermula di Britain pada 1700-an, seiring dengan dan menyokong Revolusi Perindustrian, dan tersebar ke Eropah barat dan Amerika Utara sepanjang 1800-an dan awal 1900-an. Alat baharu, giliran tanaman baharu dan kemudian mesin dan bahan kimia membolehkan jauh lebih sedikit petani menghasilkan jauh lebih banyak makanan.</p>
      <p><b>Kaedah baharu.</b> <b>Penyemai benih</b> Jethro Tull (${M.INVENT[0].y}) menyemai benih berbaris dan bukannya menaburnya. <b>Giliran empat tanaman Norfolk</b> (gandum, turnip, barli, semanggi) menamatkan tahun terbiar: turnip memberi makan ternakan sepanjang musim sejuk, dan semanggi mengembalikan nitrogen ke dalam tanah. <b>Pemagaran</b> memagar padang terbuka dan tanah bersama menjadi ladang persendirian, lebih produktif tetapi menolak ramai penduduk kampung keluar dari tanah.</p>
      <p><b>Mesin.</b> <b>Penuai mekanikal</b> ${M.INVENT[1].who} (${M.INVENT[1].y}), <b>bajak keluli</b> ${M.INVENT[2].who} (${M.INVENT[2].y}) untuk rumput padang yang tebal, penghembus, dan kemudian <b>traktor</b>: ${M.INVENT[4].who} dikeluarkan secara besar-besaran pada ${M.INVENT[4].y}. <b>Kimia</b>: proses Haber–Bosch menghasilkan baja nitrogen sintetik pada skala perindustrian dari ${M.INVENT[3].y}. <b>Pengangkutan</b>: kereta api dan, dari 1870-an, gerabak dan kapal berpeti sejuk membawa makanan jauh dari tempat ia ditanam.</p>
      <table class="data">
        <tr><th>AS</th>${[1790, 1840, 1900, 1950, 1990].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>petani, % daripada tenaga buruh</td>${[1790, 1840, 1900, 1950, 1990].map(y => `<td>${M.val(M.FARMERS, y)}</td>`).join('')}</tr>
      </table>
      <table class="data">
        <tr><th>jam buruh untuk menanam 100 bushel gandum</th>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td></td>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y, h]) => `<td>${M.WHEAT_RANGE[y] || h}</td>`).join('')}</tr>
      </table>
      <p>(USDA, <i>A History of American Agriculture</i>.)</p>
      <p><b>Akibat.</b> Diet yang lebih baik dan lebih banyak makanan menyokong pertumbuhan penduduk (Peringkat 2 peralihan demografi). Buruh ladang yang dibebaskan oleh mesin berpindah ke bandar dan ke kerja kilang: <b>penghijrahan luar bandar ke bandar</b> secara besar-besaran, dan tenaga kerja perindustrian abad kesembilan belas.</p>
      <p>Rajah: ${red('red')} bahagian petani dalam tenaga buruh AS, 1790–1990, dengan ciptaan ditandakan; ${blue('blue')} jam buruh untuk menanam 100 bushel gandum. Setiap figura mewakili sepersepuluh tenaga kerja, berjalan dari ladang ke bandar apabila bahagian itu menurun.</p>`,
    cam: { target: [ST.second + 2.0, 3.6, 0], az: 0, el: 10, dist: 58 }, lit: 'farmshare', look: {}, scene: 'second',
    fig: "Petani yang lebih sedikit",
  },
  {
    kicker: '5.5', title: "Revolusi Hijau", sub: "benih hasil tinggi dan kosnya",
    body: `
      <p class="lede"><b>Revolusi Hijau</b> ialah penyebaran pantas, dari 1940-an hingga 1970-an dan selepasnya, satu pakej <b>varieti hasil tinggi</b> (HYV) gandum, padi dan jagung, bersama <b>baja kimia, pengairan, racun perosak dan pemekanisasian</b>, dari stesen penyelidikan ke ladang di dunia membangun.</p>
      <p>Ia bermula di Mexico pada ${M.GREEN.mexico}, tempat Norman Borlaug membiakkan gandum batang pendek yang tahan penyakit; beliau memenangi Hadiah Nobel Keamanan pada ${M.GREEN.nobel}. Gandum <b>separa kerdil</b> menumpukan pertumbuhannya pada bijian dan bukan batang: apabila diberi baja yang banyak, gandum tinggi menumbuhkan tangkai yang berat dan tumbang (<b>rebah</b>); varieti pendek yang tegap tetap berdiri. International Rice Research Institute di Filipina mengeluarkan padi IR8 pada ${M.GREEN.ir8}. India dan Pakistan menyemai gandum baharu itu di Punjab dari pertengahan 1960-an.</p>
      <table class="data">
        <tr><th>India, gandum</th>${M.WHEAT_IN.map(([y]) => `<th>${y}–${String(y + 1).slice(2)}</th>`).join('')}</tr>
        <tr><td>juta tan</td>${M.WHEAT_IN.map(([, v]) => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Kerajaan India, <i>Agricultural Statistics at a Glance</i>.) Hasil tuaian gandum India meningkat kira-kira sepuluh kali ganda dalam enam puluh tahun sementara penduduknya meningkat daripada ${M.INDIA_POP[1961]} juta (1961) kepada ${n(M.INDIA_POP[2011])} juta (2011), dan kebuluran, yang membunuh berjuta-juta orang di bawah pemerintahan British sehingga 1943, tidak kembali.</p>
      <p><b>Akibat positif.</b> Jauh lebih banyak makanan daripada tanah yang sama; kebuluran yang lebih sedikit; harga makanan yang lebih rendah; lebih sedikit hutan dibersihkan untuk tanah pertanian daripada yang diperlukan sebaliknya.</p>
      <p><b>Akibat negatif.</b> Pakej itu memerlukan wang, maka petani yang lebih besar yang mampu membeli benih, baja dan pam mendapat paling banyak manfaat, dan ramai pekebun kecil berhutang atau menjual tanah. <b>Penanaman satu tanaman</b> beberapa varieti mengurangkan kepelbagaian tanaman. Larian baja dan racun perosak mencemarkan air; pengairan yang berat mengurangkan akuifer (paras air bumi Punjab menurun) dan memasinkan tanah (lihat 5.10). Manfaat paling besar di Asia dan Amerika Latin; kebanyakan Afrika sub-Sahara, dengan tanaman tadahan hujan yang pelbagai (sorgum, sekoi, ubi kayu) dan sedikit pengairan, mendapat jauh lebih sedikit.</p>
      <p>Rajah: ${red('red')} hasil tuaian gandum India, dekad demi dekad, dan gandum separa kerdil yang tangkai beratnya berdiri sementara gandum tinggi tradisional rebah; ${blue('blue')} input yang datang bersamanya.</p>`,
    cam: { target: [ST.green - 0.6, 2.4, 0], az: 0, el: 16, dist: 50 }, lit: 'dwarf', look: {}, scene: 'green',
    fig: "Revolusi Hijau",
  },
  {
    kicker: '5.6', title: "Wilayah pengeluaran pertanian", sub: "iklim dan sewa-tawaran",
    body: `
      <p class="lede">Wilayah pertanian bermula daripada <b>iklim</b>: suhu dan hujan menentukan apa yang akan tumbuh tanpa bantuan. Kuasa ekonomi, terutamanya kos tanah dan kos sampai ke pasaran, kemudian menentukan tanaman mana yang dipilih petani antara yang mungkin.</p>
      <p><b>Iklim.</b> Apabila hujan kurang daripada kira-kira ${M.DRY} mm setahun, tanaman memerlukan pengairan, maka tanah kering digunakan untuk meragut: <b>pengembalaan nomad</b> di dunia membangun, <b>penternakan</b> di dunia maju. <b>Kawasan tropika basah</b> (panas sepanjang tahun, melebihi kira-kira ${n(M.WET_P)} mm) mempunyai pertanian pindah di hutan hujan, ladang tanaman tunai, dan padi sawah intensif tempat hujan datang secara monsun. <b>Pertanian Mediterranean</b> menanam zaitun, anggur, buah ara dan sitrus yang tahan kemarau di tempat musim panasnya panas dan kering (California, tengah Chile, Cape di Afrika Selatan, selatan Australia, Mediterranean sendiri). Kawasan lintang sederhana yang lembap mempunyai <b>bijirin komersial</b> di pinggirnya yang lebih kering (gandum Great Plains, Ukraine, Pampas), <b>campuran tanaman dan ternakan</b> di tengah, dan <b>tenusu</b> tempat musimnya pendek dan sejuk.</p>
      <table class="data">
        <tr><th>tempat</th><th>°C</th><th>mm</th><th>pertanian</th></tr>
        ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${String(p.t).replace('-', '−')}</td><td>${n(p.p)}</td><td>${p.farm}</td></tr>`).join('')}
      </table>
      <p>(Purata suhu dan hujan tahunan, normal iklim yang dibundarkan.)</p>
      <p><b>Teori sewa-tawaran.</b> Tanah berhampiran pasaran mendapat permintaan, maka ia lebih mahal; petani di sana mesti menanam sesuatu yang memperoleh cukup pendapatan bagi setiap hektar untuk membayar sewa itu. Maka kegunaan <b>intensif</b> (kebun sayur pasar, ladang tenusu) mengambil tanah terdekat dengan bandar dan yang <b>ekstensif</b> (bijirin, meragut) mengambil tanah yang lebih murah dan lebih jauh. Model von Thünen (5.8) menghuraikannya gelang demi gelang. Hari ini, trak berpeti sejuk dan pengangkutan udara membolehkan tanaman ditanam jauh dari tempat ia dijual, maka iklim lebih penting dan jarak kurang penting berbanding dahulu.</p>
      <p>Rajah: sepuluh tempat pada kertas graf, suhu melawan hujan, masing-masing menyala bergilir-gilir dengan cara ia bertani; ${blue('blue')} tanah kering dan ${red('red')} kawasan tropika basah.</p>`,
    cam: { target: [ST.regions - 0.4, 3.9, 0], az: 0, el: 6, dist: 46 }, lit: 'places', look: {}, scene: 'regions',
    fig: "Iklim dan pertanian",
  },
  {
    kicker: '5.7', title: "Organisasi ruang pertanian", sub: "pertanian komersial dan perniagaan tani",
    body: `
      <p class="lede">Petani <b>sara diri</b> menanam makanan terutamanya untuk keluarga sendiri, di petak kecil dengan buruh keluarga; ia kekal sebagai cara hidup kebanyakan petani di dunia membangun. Petani <b>komersial</b> menanam tanaman dan memelihara haiwan untuk dijual, dan kebanyakan pertanian komersial diorganisasikan seperti industri lain.</p>
      <p><b>Penanaman satu tanaman</b> (satu tanaman di ladang tahun demi tahun) dan <b>monokultur</b> (seluruh wilayah diberikan kepada satu tanaman atau beberapa) membolehkan ladang pakar, membeli mesin yang betul dan menjual secara pukal, dengan kos kehabisan tanah, perosak dan pergantungan pada satu harga.</p>
      <p><b>Ekonomi bidangan.</b> Ladang besar menyebarkan kos mesin penuai, bangsal atau kontrak ke atas lebih banyak hasil, maka kosnya bagi setiap bushel atau seekor ayam lebih rendah. Ladang AS menjadi semakin sedikit dan semakin besar selama sembilan puluh tahun:</p>
      <table class="data">
        <tr><th>Amerika Syarikat</th><th>ladang</th><th>saiz purata</th></tr>
        <tr><td>1935 (kemuncak)</td><td>kira-kira ${M.FARMS[1935].n} juta</td><td>${M.FARMS[1935].acres} ekar</td></tr>
        <tr><td>2022</td><td>${M.FARMS[2022].n} juta</td><td>${M.FARMS[2022].acres} ekar</td></tr>
      </table>
      <p>(USDA; Banci Pertanian 2022.)</p>
      <p><b>Perniagaan tani</b> ialah pertanian sebagai sebahagian daripada sistem firma: syarikat benih, baja dan jentera di hulu, pemproses, pengedar dan peruncit di hilir. <b>Integrasi menegak</b> ialah satu syarikat memiliki beberapa peringkat rantaian itu. Dalam industri ayam pedaging AS, sebuah <b>integrator</b> seperti Tyson atau Pilgrim’s Pride memiliki kilang makanan, kumpulan induk dan penetasan, ayam itu dan kilang pemprosesan; <b>pengusaha kontrak</b> memiliki bangsal dan membela ayam itu selama kira-kira ${M.BROILER.weeks} minggu dengan bayaran. Lebih daripada ${M.BROILER.contract}% ayam pedaging diternak dengan cara ini (USDA). <b>Integrasi mendatar</b> ialah syarikat membeli syarikat lain di peringkat yang sama, maka beberapa firma menguasai pemprosesan daging atau benih.</p>
      <p>Rangkaian ini merentas sempadan: ladang komersial di Brazil atau Kenya menanam untuk rangkaian pasar raya di Eropah, dan beberapa syarikat korporat mendagangkan kebanyakan bijirin dunia.</p>
      <p>Rajah: rantaian ayam bersepadu menegak, ${red('red')} milik integrator dari kilang makanan hingga kilang pemprosesan, bangsal ${blue('blue')} milik pengusaha kontrak, ayam membesar sambil melaluinya. Di hadapan, purata ladang AS (luasnya mengikut skala) berbanding bilangan ladang, 1935 dan 2022.</p>`,
    cam: { target: [ST.spatial, 0.4, 2.2], az: 0, el: 50, dist: 46 }, lit: 'integrator', look: {}, scene: 'spatial',
    fig: "Integrasi menegak",
  },
  {
    kicker: '5.8', title: "Model von Thünen", sub: "gelang guna tanah di sekeliling pasaran",
    body: `
      <p class="lede">Dalam <i>The Isolated State</i> (1826), Johann Heinrich von Thünen, seorang petani di utara Jerman, bertanya mengapa tanah di sekeliling sebuah pekan pasar digunakan dalam bentuk gelang. Jawapannya: keuntungan setiap tanaman jatuh dengan kos mengangkutnya ke pasaran, maka setiap bidang tanah diberikan kepada kegunaan yang mampu membayar <b>sewa</b> tertinggi pada jarak itu.</p>
      <p><b>Andaian.</b> Satu pekan pasar dalam “negara terpencil” tanpa perdagangan di luar; tanah rata dan seragam dengan kesuburan sama; satu cara pengangkutan (kuda dan kereta), dengan kos meningkat sekata mengikut jarak; petani yang semuanya mencari keuntungan tertinggi.</p>
      <p><b>Sewa tanah.</b> Bagi setiap tanaman, sewa yang mampu dibayar petani bagi sehektar ialah nilainya di pasaran, tolak kos menanamnya, tolak kos membawanya ke sana: <i>R</i> = <i>E</i>(<i>p</i> − <i>c</i>) − <i>E</i><i>f</i><i>d</i> (hasil <i>E</i>, harga <i>p</i>, kos <i>c</i>, tambang <i>f</i> bagi setiap tan setiap km, jarak <i>d</i>). Apabila diplot melawan jarak, sewa setiap tanaman ialah <b>garis sewa-tawaran</b> yang menurun: curam bagi tanaman yang berat, besar atau mudah rosak berbanding nilainya, landai bagi yang murah untuk dipindahkan. Garis tertinggi pada setiap jarak memenangi tanah itu.</p>
      <table class="data">
        <tr><th>gelang (nombor hipotesis)</th><th>sewa di pekan</th><th>jatuh setiap km</th><th>menang hingga</th></tr>
        ${M.USES.map((u, i) => `<tr><td>${u.name}</td><td>$${n(A(u))}</td><td>$${n(S(u))}</td><td>${r0(ED[i])} km</td></tr>`).join('')}
      </table>
      <p><b>Gelang-gelang itu.</b> (1) <b>Penanaman sayur-sayuran pasar dan tenusu</b>: susu dan sayur-sayuran yang mudah rosak mesti sampai ke pekan dalam keadaan segar, dan ia memperoleh paling banyak bagi setiap hektar. (2) <b>Hutan</b>: kayu api dan kayu balak berat dan besar dan pekan itu membakar sangat banyak, maka kayu ditanam dekat, mengejutkan mata moden. (3) <b>Bijirin dan tanaman ladang</b>, yang tahan lama dan lebih ringan berbanding nilainya. (4) <b>Penternakan</b>: haiwan berjalan sendiri ke pasaran. Di luarnya, tanah ialah hutan belantara, tidak bernilai untuk diusahakan.</p>
      <p><b>Batasan hari ini.</b> Penyejukan, trak, kereta api dan pengangkutan udara mengurangkan dan meratakan kos pengangkutan (dalam rajah, mengurangkan tambang satu perempat menolak pinggir penternakan dari ${r0(ED[3])} ke ${r0(EDLOW[3])} km); tanah tidak seragam; kerajaan memberi subsidi; dan pasaran bersifat global, maka bunga potong dari Kenya dan kambing dari New Zealand sampai ke Eropah. Namun, logik sewa dan jarak masih kelihatan di sekeliling bandar di mana-mana: ladang tenusu dan kebun sayur berhampiran bandar, bijirin dan padang ragut jauh, dan secara global dalam cara pertanian intensif berkelompok berhampiran pasaran yang kaya.</p>
      <p>Rajah: empat garis sewa-tawaran pada kertas graf, bahagian tempat setiap satu menawar tertinggi dilukis tebal, dan di bawahnya gelang yang dibentuknya di sekeliling pekan. Kereta ladang bergerak keluar dan pulang; di tengah setiap pusingan kos tambang jatuh dan gelang itu meluas.</p>`,
    cam: { target: [ST.thunen - 3, 2.2, -3.5], az: 0, el: 30, dist: 64 }, lit: 'grain', look: {}, scene: 'thunen',
    fig: "Gelang von Thünen",
  },
  {
    kicker: '5.9', title: "Sistem pertanian global", sub: "rantaian komoditi dan kopi",
    body: `
      <p class="lede">Kebanyakan makanan kini bergerak melalui <b>sistem global</b>: <b>rantaian komoditi</b> menghubungkan petani yang menanam sesuatu tanaman dengan pemproses, penghantar, pembakar, pemborong dan peruncit yang membawanya kepada pembeli. Siapa yang memegang kuasa di sepanjang rantaian menentukan siapa yang mendapat pendapatan daripadanya.</p>
      <p><b>Kopi</b> ialah contoh klasik. Ia hanya tumbuh di kawasan tropika (“jalur biji kopi”), kebanyakannya di ladang kecil; ia diminum kebanyakannya di negara kaya yang jauh. Pada ${M.COFFEE_YEAR} dunia menanam ${mt(M.COFFEE_WORLD)} juta tan kopi hijau (FAOSTAT):</p>
      <table class="data">
        <tr><th>pengeluar</th><th>juta t</th><th>bahagian</th></tr>
        ${M.COFFEE.slice(0, 6).map(([c, t]) => `<tr><td>${c}</td><td>${mt(t)}</td><td>${(100 * t / M.COFFEE_WORLD).toFixed(0)}%</td></tr>`).join('')}
      </table>
      <p>Biji dieksport dalam keadaan hijau, dan <b>nilai ditambah</b> di tempat ia dibakar, dijenamakan dan dijual: di Amerika Syarikat, Jerman, Itali dan Jepun. Pengeluar mungkin hanya mendapat sebahagian kecil daripada apa yang dibayar peminum (dalam dolar hipotesis rajah itu, ${Math.round(100 * M.VALUE[0].v)}¢). Negara yang bergantung pada pengeksportan satu atau dua tanaman terdedah kepada harganya, yang berubah mengikut cuaca dan pasaran; corak kolonial tanaman tunai eksport berterusan.</p>
      <p><b>Pisang</b> menunjukkan sisi politik. Syarikat AS seperti United Fruit Company memiliki ladang, landasan kereta api dan pelabuhan yang luas di Amerika Tengah dari akhir 1800-an, dan pengaruhnya ke atas kerajaan melahirkan frasa “banana republic”. Ecuador ialah pengeksport pisang terbesar hari ini.</p>
      <p><b>Hubungan politik</b> membentuk sistem itu: tarif dan subsidi (rang undang-undang pertanian AS, Dasar Pertanian Sepunya EU) menjadikan tanaman negara kaya lebih murah di pasaran dunia; perjanjian perdagangan dan WTO menetapkan peraturan; bantuan makanan boleh membantu atau menjejaskan petani tempatan; dan negara yang kekurangan tanah (negara Teluk, China) membeli atau menyewa tanah pertanian di luar negara. <b>Rangkaian pengedaran makanan global</b> panjang: gangguan (perang di tempat jelapang seperti Ukraine, terusan yang tersekat) menaikkan harga di tempat yang jauh.</p>
      <p>Rajah: ${red('red')} pengeluar kopi, ditinggikan mengikut hasil tuaian mereka; ${blue('blue')} pengimport terbesar; biji kopi mengembara melalui laluan laut, dan timbunan di Pasifik ialah tempat sedolar kopi pergi (hipotesis).</p>`,
    cam: MAP(ST.global), lit: 'coffee', look: {}, scene: 'global',
    fig: "Rantaian komoditi",
  },
  {
    kicker: '5.10', title: "Akibat amalan pertanian", sub: "tanah, air dan tanih",
    body: `
      <p class="lede">Setiap amalan pertanian mengubah tanah yang diusahakan. Sesetengah perubahan bertahan berabad-abad; sesetengahnya memusnahkan keupayaan tanah untuk bertani.</p>
      <p><b>Pengubahsuaian landskap.</b> <b>Teres</b> memotong anak tangga mendatar pada cerun supaya air meresap dan tidak mengalir pergi, menahan tanih: teres padi di Bali, Cordillera di Filipina dan selatan China, teres Inca di Andes. <b>Pengairan</b> membawa air ke tanah kering, daripada terusan Mesopotamia purba hingga bulatan pangsi tengah di Great Plains. <b>Mengeringkan tanah paya</b> menjadikan polder Belanda dan kebanyakan Midwest AS serta pinggir Everglades sebagai tanah pertanian, dengan kos habitat dan kawalan banjir semula jadi. <b>Tebang dan bakar</b> membersihkan hutan; boleh mampan dengan tempoh terbiar yang panjang, tetapi tidak apabila penduduk bertambah dan tempoh terbiar memendek. <b>Nomadisme pastoral</b> memindahkan kumpulan ternakan supaya rumput dapat pulih, tetapi apabila kumpulan ternakan bertambah atau sempadan dan pagar menghentikan pergerakan, tanah diragut berlebihan.</p>
      <p><b>Kesan alam sekitar.</b></p>
      <table class="data">
        <tr><th>masalah</th><th>puncanya</th><th>contoh</th></tr>
        <tr><td>hakisan tanah</td><td>membajak cerun, ladang kosong, ragut berlebihan</td><td>Dust Bowl AS pada 1930-an</td></tr>
        <tr><td>pemasinan tanah</td><td>pengairan tanpa saliran: paras air bumi naik dan air yang tersejat meninggalkan garamnya</td><td>Mesopotamia; dataran Indus di Pakistan; dianggarkan ${M.SALINE}% atau lebih tanah berpengairan dunia</td></tr>
        <tr><td>penggurunan</td><td>ragut berlebihan, tanaman berlebihan dan kemarau di tanah kering</td><td>Sahel</td></tr>
        <tr><td>penebangan hutan</td><td>pembersihan untuk lembu, kacang soya dan kelapa sawit</td><td>Amazon; Indonesia dan Malaysia</td></tr>
        <tr><td>pencemaran air</td><td>larian baja dan najis haiwan, racun perosak</td><td>“zon mati” di Teluk Mexico</td></tr>
        <tr><td>kehabisan akuifer</td><td>mengepam lebih cepat daripada hujan mengisi semula</td><td>Akuifer Ogallala; Punjab</td></tr>
      </table>
      <p><b>Laut Aral</b>, tasik keempat terbesar di bumi pada ${M.ARAL.from} (kira-kira ${n(M.ARAL.area1960)} km²), mengecut kepada sebahagian kecil saiznya selepas perancang Soviet mengalihkan ${M.ARAL.rivers} untuk mengairi kapas; dasar keringnya meniupkan debu garam dan racun perosak ke atas ladang di sekelilingnya.</p>
      <p><b>Pemuliharaan</b> menjawabnya: membajak mengikut kontur, pertanian tanpa bajak, tanaman penutup, giliran tanaman, pemecah angin, pengairan titis, saliran, dan ragut bergilir.</p>
      <p>Rajah: dalam setiap ribut, hujan membawa tanih atas ${red('red')} menuruni cerun kosong sementara teres menahan air ${blue('blue')}; di sebelah kanan, pengairan tanpa saliran menaikkan paras air bumi dalam ${M.SALT.years} tahun, garam terkumpul di permukaan dan tanaman terbantut, kemudian saliran menurunkannya semula.</p>`,
    cam: { target: [ST.impacts - 1.8, 0.6, 0], az: 0, el: 20, dist: 44 }, lit: 'salt', look: {}, scene: 'impacts',
    fig: "Cerun dan garam",
  },
  {
    kicker: '5.11', title: "Cabaran pertanian kontemporari", sub: "teknologi, diet dan akses kepada makanan",
    body: `
      <p class="lede">Pertanian hari ini mesti memberi makan lebih daripada lapan bilion orang, ramai antaranya lebih kaya dan makan lebih banyak daging, tanpa menghabiskan tanah, air dan iklim. Maklum balasnya dipertikaikan.</p>
      <p><b>Bioteknologi.</b> <b>Organisma diubah suai genetik</b> (GMO) membawa gen yang ditambah di makmal: tanaman yang menentang serangga atau racun rumpai, atau “beras emas” dengan vitamin A. Lebih daripada ${M.GMO}% ekar jagung dan kacang soya AS direkayasa secara genetik (USDA). Penyokong menunjuk kepada hasil lebih tinggi dan kurang racun serangga; pengkritik kepada rumpai tahan racun rumpai, kuasa syarikat benih yang mempatenkan benih, dan kesan jangka panjang yang tidak pasti; EU menyekatnya.</p>
      <p><b>Gerakan alternatif.</b> Pertanian <b>organik</b> mengelak baja dan racun perosak sintetik. <b>Tanaman khusus bernilai tambah</b> (produk organik, warisan, perdagangan adil atau berjenama tempatan) memperoleh lebih banyak bagi setiap unit. Pensijilan <b>perdagangan adil</b> menjanjikan pengeluar kopi, koko atau pisang harga minimum dan premium untuk komuniti mereka. <b>Gerakan makanan tempatan</b> (pasar petani, pertanian disokong komuniti) mengurangkan jarak makanan mengembara dan mengekalkan wang berdekatan. <b>Pertanian bandar</b> menanam makanan di atas bumbung dan tanah kosong; <b>kebun komuniti</b> berkongsi petak.</p>
      <p><b>Perubahan diet.</b> Apabila pendapatan meningkat, orang makan lebih banyak daging, tenusu dan makanan diproses, dan memelihara haiwan memerlukan jauh lebih banyak tanah, air dan bijirin bagi setiap kalori berbanding menanam tanaman untuk manusia. Daging semakin datang daripada <b>CAFO</b> (operasi penyuapan haiwan tertumpu): beribu-ribu haiwan dalam kurungan, cekap dan murah, tetapi dengan najis yang mencemarkan air, penggunaan antibiotik yang banyak, dan kebimbangan kebajikan haiwan. <b>Akuakultur</b> (penternakan ikan) berkembang pesat: pada ${M.FISH.year}, buat pertama kali, haiwan akuatik yang diternak (${M.FISH.farmed} juta tan) melebihi yang ditangkap liar (${M.FISH.caught} juta tan) (FAO).</p>
      <p><b>Akses kepada makanan.</b> Kelaparan kebanyakannya masalah kemiskinan dan pengedaran, bukan kekurangan makanan di dunia. <b>Padang pasir makanan</b> ialah kawasan yang sukar untuk membeli makanan sihat yang mampu dibeli: USDA menganggap trak banci berpendapatan rendah sebagai akses rendah apabila sekurang-kurangnya ${M.DESERT.share}% penduduknya (atau ${M.DESERT.people}) tinggal lebih daripada ${M.DESERT.urbanMi} batu dari pasar raya di bandar, atau ${M.DESERT.ruralMi} batu di luar bandar. Padang pasir makanan biasa di kejiranan bandar berpendapatan rendah dan kawasan luar bandar terpencil; penduduk bergantung pada kedai serbaneka dan makanan segera. Ketidakamanan makanan juga meningkat dengan konflik, kemarau dan lonjakan harga.</p>
      <p>Rajah: sebuah bandar hipotesis dengan ${M.CITY.n} kali ${M.CITY.n} blok suku batu. ${blue('blue')} pasar raya masing-masing menjangkau satu batu; apabila satu ditutup, rumah yang lebih daripada satu batu dari mana-mana kedai, ${red('red')}, menjadi padang pasir makanan. Di sebelah kanan, ikan diternak dan ditangkap, ${M.FISH.year}.</p>`,
    cam: { target: [ST.challenges - 1.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'desert', look: {}, scene: 'challenges',
    fig: "Padang pasir makanan",
  },
  {
    kicker: '5.12', title: "Wanita dalam pertanian", sub: "petani yang diabaikan",
    body: `
      <p class="lede">Wanita melakukan sebahagian besar kerja ladang di dunia, namun mereka telah lama kurang dikira dan diberi kurang tanah, kredit dan nasihat yang menjadikan pertanian menguntungkan. Peranan mereka berbeza mengikut wilayah, budaya dan jenis pertanian.</p>
      <p><b>Berapa ramai.</b> Wanita ialah kira-kira ${M.WOMEN.labor}% tenaga buruh pertanian di negara membangun, daripada kira-kira satu perlima di Amerika Latin hingga sekitar separuh di sebahagian Afrika dan Asia Timur (FAO, 2011). Sistem agromakanan menggaji ${M.WOMEN.agrifoodW}% daripada semua wanita bekerja di dunia dan ${M.WOMEN.agrifoodM}% daripada lelaki bekerja (FAO, 2023). Di Amerika Syarikat, ${M.WOMEN.usProducers}% pengeluar ladang ialah wanita pada 2022 (Banci Pertanian).</p>
      <p><b>Apa yang mereka lakukan.</b> Dalam pertanian sara diri, wanita selalunya menanam tanaman makanan keluarga sementara lelaki menanam tanaman tunai; mereka juga memproses dan memasarkan makanan, mengambil air dan bahan api, dan menjaga ternakan kecil, banyak daripadanya kerja keluarga tanpa gaji yang terlepas daripada statistik. Dalam pertanian komersial, ramai wanita bekerja sebagai buruh bergaji di ladang dan rumah pembungkusan (bunga di Kenya dan Colombia, buah di Chile), selalunya dalam pekerjaan yang paling tidak terjamin.</p>
      <p><b>Jurang.</b> Wanita bertani dengan kurang: lebih sedikit yang memegang hak milik tanah (undang-undang pewarisan dan adat memihak lelaki), mereka mendapat kurang kredit, nasihat pengembangan, baja dan benih yang diperbaik. Maka hasil di petak wanita ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% lebih rendah daripada petak lelaki, bukan kerana kurang kemahiran. FAO menganggarkan bahawa akses yang sama akan meningkatkan hasil di ladang wanita sebanyak ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}%, jumlah hasil ladang di negara membangun sebanyak ${M.WOMEN.outLo}–${M.WOMEN.outHi}%, dan mengurangkan bilangan orang yang lapar sebanyak ${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} juta.</p>
      <p><b>Perubahan.</b> Pembaharuan tanah yang memberi wanita hak milik, kredit mikro (Grameen Bank di Bangladesh), koperasi wanita dan program pengembangan yang menyasarkan wanita sedang merapatkan jurang itu di beberapa tempat. Apabila lelaki berhijrah ke bandar untuk bekerja, wanita semakin mengurus ladang yang ditinggalkan: <b>pemfeminisasian pertanian</b> di Asia Selatan dan sebahagian Afrika.</p>
      <p>Rajah: seratus pekerja ladang di dunia membangun, ${M.WOMEN.labor} daripadanya ${red('women')}; di sebelah kanan, hasil di petak lelaki dan petak ${red('women’s')}, jurang itu merapat dengan akses yang sama (anggaran pertengahan FAO, ${M.WGAP}%).</p>`,
    cam: { target: [ST.women - 0.5, 0.8, 0.4], az: 0, el: 36, dist: 38 }, lit: 'women', look: {}, scene: 'women',
    fig: "Wanita dalam pertanian",
  },
];

const t = (title, rows = () => []) => ({ text: title, facts: rows });
export const PLATES = {
  farmers: t(`Negara yang ${M.AG_FARM}% atau lebih daripada semua pekerjanya berada dalam pertanian, 2023 (anggaran model ILO, melalui Bank Dunia). Hampir semuanya di Afrika sub-Sahara, dengan Afghanistan, Laos dan Korea Utara.`, () => [['world', `${M.AG_WORLD}%`], ['highest', `Burundi ${M.AGEMP.Burundi}%`], ["negara berpendapatan rendah", `${M.AG_LOW}%`]]),
  between: t(`Negara yang ${M.AG_FEW}–${M.AG_FARM - 1}% pekerjanya berada dalam pertanian: kebanyakan Asia dan Amerika Latin, tempat pertanian semakin mengecil apabila orang berpindah ke bandar.`, () => [['India', `${M.AGEMP.India}%`], ['China', `${M.AGEMP.China}%`], ['Brazil', `${M.AGEMP.Brazil}%`]]),
  few: t(`Negara yang kurang daripada ${M.AG_FEW}% pekerjanya bertani: dunia kaya, dengan pertanian komersial yang dimekanisasikan.`, () => [["Amerika Syarikat", `${M.AG_US}%`], ["negara berpendapatan tinggi", `${M.AG_HIGH}%`]]),
  agpin: t("Enam negara dari tenaga kerja paling banyak dalam pertanian hingga salah satu yang paling sedikit.", () => M.AG_PINS.map(([c, , , w]) => [w, `${M.AGEMP[c]}%`])),
  ...Object.fromEntries(M.SYSTEMS.map(s => [s.key, t(`${s.name}: ${s.kind} dan ${s.econ}. ${s.what[0].toUpperCase() + s.what.slice(1)}. Lokasi: ${s.where}.`, () => [['kind', s.kind], ['economy', s.econ]])])),
  metes: t("Metes and bounds: sebidang tanah diperihalkan dari tanda ke tanda melalui arah dan jarak, seperti dalam surat ikatan tiga belas koloni. Juruukur melaluinya panggilan demi panggilan.", st => { const k = M.calls[M.metesAt(st.c).k]; return [['from', k.from], ['call', `${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod`], ['to', k.to]]; }),
  village: t("Bidang jiran yang tidak sekata, dan kampung berkelompok di sekeliling padang rumput dan dewan perhimpunannya, seperti di New England zaman kolonial."),
  creek: t("Anak sungai: surat ikatan metes-and-bounds mengikut ciri semula jadi, maka bidang melengkung mengikut sungai dan permatang."),
  township: t(`Sebuah township Sistem Ukur Tanah Awam (${M.PLSS.ordinance}): ${M.PLSS.miles} batu persegi, ${M.PLSS.sections} seksyen seluas ${M.PLSS.acres} ekar, dinomborkan dari 1 di sudut timur laut berulang-alik hingga ${M.PLSS.sections}.`, st => [['section', `${M.surveyOrder(st.c)}`], ["satu seksyen", `1 batu persegi, ${M.PLSS.acres} ekar`]]),
  homesteads: t(`Rumah ladang di suku seksyen (${M.PLSS.quarter} ekar, Homestead Act tahun ${M.PLSS.homestead}): setiap keluarga di tanahnya sendiri, petempatan bertabur.`, () => [["suku seksyen", `${M.PLSS.quarter} acres`]]),
  longlots: t(`Lot panjang: jalur sempit kira-kira ${M.LONGLOT.ratio} kali ganda lebih dalam daripada muka sungainya, masing-masing dengan jeti; rumah sebaris di sepanjang jalan tepi sungai.`, () => [["digunakan dalam", "Quebec, Louisiana, sebahagian Texas"]]),
  river: t("Sungai: di Amerika Utara Perancis ia ialah lebuh raya, maka setiap lot memerlukan sebahagian tebingnya."),
  spread: t(`Pertanian tersebar dari pusat asal pada kira-kira ${M.SPREAD_KM} km setahun, kadar yang dianggarkan bagi Eropah (skema).`, st => [["tahun lalu", n(Math.round(M.hearthAgo(st.c) / 100) * 100)]]),
  hearths: t("Pusat asal penjinakan, setiap pin naik pada tarikh anggarannya.", () => M.HEARTHS.map(h => [`${h.name}, ${n(h.ago)}`, h.crops])),
  exchange: t(`Pertukaran Columbus, selepas ${M.COLUMBUS}: biru dari Amerika, kelabu ke sana.`, () => M.EXCHANGE.map(r => [r.name, r.what])),
  farmshare: t("Petani sebagai bahagian tenaga buruh AS (USDA). Sembilan puluh daripada seratus pekerja bertani pada 1790; kurang daripada tiga pada 1990.", st => { const y = M.secondYear(st.c); return [['year', `${Math.floor(y)}`], ['farmers', `${M.at(M.FARMERS, y).toFixed(1)}%`]]; }),
  wheat: t("Jam buruh untuk menanam 100 bushel gandum (USDA): bajak berjalan dan semaian tangan pada 1830, mesin tarikan kuda menjelang 1890, traktor dan mesin penuai selepas itu.", () => M.WHEAT_H.map(([y, h]) => [`${y}`, `${M.WHEAT_RANGE[y] || h} hours`])),
  inventions: t("Ciptaan Revolusi Pertanian Kedua.", () => M.INVENT.map(r => [`${r.name}, ${r.y}`, r.who])),
  people: t("Di mana pekerja berada: setiap figura mewakili sepersepuluh tenaga buruh AS, berjalan dari ladang ke bandar apabila bahagian ladang menurun.", st => [["di ladang", `${(M.at(M.FARMERS, M.secondYear(st.c)) / 10).toFixed(1)} daripada 10`]]),
  indiawheat: t("Hasil tuaian gandum India, juta tan, mengikut tahun tanaman (Kerajaan India).", () => M.WHEAT_IN.map(([y, v]) => [`${y}–${String(y + 1).slice(2)}`, `${v}`])),
  tall: t("Gandum tinggi tradisional: apabila diberi baja, tangkainya yang berat menarik batang lemah tumbang (rebah), dan bijian hilang."),
  dwarf: t(`Gandum separa kerdil, dibiakkan oleh Norman Borlaug di Mexico dari ${M.GREEN.mexico}: batang pendek yang tegap membawa tangkai bijian yang berat.`, () => [["Hadiah Nobel Keamanan", `${M.GREEN.nobel}`], ["padi IR8", `${M.GREEN.ir8}`]]),
  inputs: t("Pakej Revolusi Hijau: benih hanya memberi hasil dengan yang lain.", () => M.INPUTS.map(q => [q.name, q.what])),
  dry: t(`Tanah kering, di bawah kira-kira ${M.DRY} mm hujan setahun: meragut (pengembalaan nomad, penternakan), atau tanaman hanya dengan pengairan.`),
  tropics: t(`Kawasan tropika basah: panas sepanjang tahun dan melebihi kira-kira ${n(M.WET_P)} mm: pertanian pindah, ladang dan padi sawah.`),
  places: t("Sepuluh tempat, suhu melawan hujan, dan cara setiap satu bertani (normal iklim yang dibundarkan).", st => { const p = M.PLACES[M.placeAt(st.c).k]; return [['place', p.name], ['climate', `${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm: ${p.zone}`], ['farming', p.farm]]; }),
  integrator: t("Integrator: satu syarikat memiliki kilang makanan, kumpulan induk dan penetasan, ayam dan kilang pemprosesan (integrasi menegak).", () => M.CHAIN.map(q => [q.name, q.who])),
  grower: t(`Pengusaha kontrak memiliki bangsal dan tanah serta membela ayam integrator dengan bayaran; lebih daripada ${M.BROILER.contract}% ayam pedaging AS diternak dengan cara ini.`),
  store: t("Pasar raya: peruncit di hujung rantaian."),
  birds: t(`Ayam: anak ayam dari penetasan, dibesarkan dalam kira-kira ${M.BROILER.weeks} minggu, diproses dan dijual.`),
  scale: t("Ladang yang lebih sedikit dan lebih besar: purata ladang AS (luas mengikut skala) dan bilangan ladang (USDA).", () => [['1935', `${M.FARMS[1935].n} juta ladang, ${M.FARMS[1935].acres} ekar`], ['2022', `${M.FARMS[2022].n} juta ladang, ${M.FARMS[2022].acres} ekar`]]),
  ...Object.fromEntries(M.USES.map((u, i) => [u.key, t(`${u.name}: sewa $${n(A(u))} sehektar di pekan, jatuh $${n(S(u))} bagi setiap km (hipotesis: R = E(p − c) − Efd).`, st => { const k = M.freightK(st.c), e = M.edges(k); return [["hasil E", `${u.E} t/ha`], ["harga − kos", `$${u.p - u.c}/t`], ["tambang f", `$${u.f} setiap t setiap km`], ['ring', `${r0(i ? e[i - 1] : 0)}–${r0(e[i])} km`]]; })])),
  town: t("Pekan pasar: satu-satunya pasaran negara terpencil."),
  probe: t("Ladang pada jarak ini menanam apa sahaja yang menawar sewa tertinggi di situ.", st => { const d = M.probeD(st.c), k = M.freightK(st.c), b = M.best(d, k); return [['distance', `${Math.round(d)} km`], ["kegunaan terbaik", b ? b.name : "tiada (hutan belantara)"], ['rent', b ? `$${Math.round(M.rent(b, d, k))} setiap ha` : '$0']]; }),
  coffee: t(`Pengeluar kopi, ${M.COFFEE_YEAR}, ditinggikan mengikut hasil tuaian kopi hijau mereka (FAOSTAT).`, () => M.COFFEE.slice(0, 5).map(([c, v]) => [c, `${mt(v)} juta t`])),
  importers: t("Pengimport kopi hijau terbesar, tempat ia dibakar, dijenamakan dan diminum."),
  routes: t("Laluan laut dari pelabuhan pengeluar ke pembakar: Santos ke New York dan Rotterdam, Bandar Raya Ho Chi Minh ke Genoa, Buenaventura ke New Orleans, Djibouti ke Hamburg."),
  value: t("Ke mana sedolar kopi runcit pergi di sepanjang rantaian (hipotesis): kebanyakan nilai ditambah selepas biji meninggalkan pengeluar.", () => M.VALUE.map(q => [q.who, `${Math.round(q.v * 100)}¢`])),
  bare: t("Cerun kosong yang dibajak dalam ribut: air mengalir dan membawa pergi tanih atas (hakisan)."),
  terraces: t("Teres: anak tangga mendatar menahan hujan cukup lama untuk meresap, dan tanah kekal."),
  salt: t("Pemasinan: pengairan tanpa saliran menaikkan paras air bumi; air yang ditarik ke permukaan tersejat dan meninggalkan garamnya, dan tanaman terbantut. Saliran menurunkannya semula.", st => [["tahun pengairan", `${Math.round(M.SALT.years * M.saltU(st.c))}`], ['world', `kira-kira ${M.SALINE}% atau lebih tanah berpengairan terjejas oleh garam`]]),
  desert: t(`Rumah lebih daripada ${M.DESERT.urbanMi} batu dari mana-mana pasar raya (bandar hipotesis): ujian bandar USDA untuk akses rendah.`),
  homes: t("Rumah dalam lingkungan satu batu dari pasar raya."),
  stores: t("Pasar raya, masing-masing dengan satu batu di sekelilingnya. Kedai C ditutup dan dibuka semula sepanjang gelung.", st => [["kedai C", M.storeOpen(st.c) > 0.98 ? 'open' : M.storeOpen(st.c) < 0.02 ? 'closed' : "ditutup atau dibuka semula"]]),
  fish: t(`Haiwan akuatik, ${M.FISH.year}: yang diternak melebihi yang ditangkap liar buat pertama kali (FAO, SOFIA 2024).`, () => [['aquaculture', `${M.FISH.farmed} juta t`], ['capture', `${M.FISH.caught} juta t`]]),
  women: t(`Wanita: kira-kira ${M.WOMEN.labor}% tenaga buruh pertanian di negara membangun (FAO).`),
  men: t(`Lelaki: kira-kira ${100 - M.WOMEN.labor}%.`),
  yields: t(`Hasil di petak lelaki dan wanita: petak wanita ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% lebih rendah kerana kekurangan tanah, kredit, benih, baja dan nasihat. Akses yang sama menutup jurang itu (FAO).`, () => [["hasil di negara membangun", `+${M.WOMEN.outLo}–${M.WOMEN.outHi}%`], ["orang lapar", `−${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} juta`]]),
};
