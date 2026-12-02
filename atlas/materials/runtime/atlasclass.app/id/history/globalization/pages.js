// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = M.ev, n = x => x.toLocaleString('en-US');
const at = M.at, val = M.val, red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const nUN = M.sufLands;
const cupList = cs => cs.map(c => c === 'USA' ? "Amerika Serikat" : c === 'United Kingdom' ? "Inggris" : c).join(' and ');

export const PAGES = [
  {
    kicker: "Unit 9", title: "Globalisasi", sub: "sekitar 1900–sekarang",
    body: `
      <p class="lede">Pada ${M.PERIOD.from}, sekitar ${val(M.POP, 1900).toFixed(1)} miliar orang hidup di bumi, sebagian besar petani, dan hanya sedikit yang pernah bepergian lebih jauh dari beberapa hari berjalan kaki dari tempat kelahirannya. Pada ${M.NOW}, jumlahnya lebih dari delapan miliar, sebagian besar tinggal di kota, dan sebuah pesan, sebuah lagu, atau sebuah virus dapat melintasi dunia dalam sehari atau kurang.</p>
      <p>Unit ini memiliki tiga gagasan besar. Pertama, <b>teknologi</b>: cara-cara baru untuk berkomunikasi, bepergian, menanam pangan, menghasilkan energi, dan melawan penyakit memperpendek jarak dan memperpanjang usia, tetapi juga membawa wabah baru dan mengubah lingkungan dalam skala planet. Kedua, <b>ekonomi global</b>: setelah Depresi dan dua perang dunia, perdagangan, investasi, dan lembaga-lembaga baru merajut perekonomian menjadi satu, dan pada akhir abad kedua puluh banyak pemerintah beralih ke pasar bebas. Ketiga, <b>masyarakat dan budaya</b>: gerakan hak menantang anggapan lama tentang ras, gender, kelas, dan agama; budaya populer menjadi global; dan sebagian orang menolak biaya yang ditimbulkan globalisasi.</p>
      <p>Unit ini tumpang tindih dengan unit-unit lain abad kedua puluh (Unit 7 dan 8: perang dunia, Perang Dingin, dekolonisasi). Di sini benang merahnya adalah apa yang mengikat dunia menjadi satu, dan siapa yang untung dan rugi karenanya.</p>
      <p>Gambar ini adalah dunia seiring berjalannya periode, tahun demi tahun: ${red('red')} tautan-tautan yang memperkecil dunia, masing-masing digambar sejak tahun dibukanya (radio melintasi Atlantik pada ${ev("Marconi")}, penerbangan nonstop pertama, kabel telepon, pesawat jet, kapal kontainer, Web), dan ${blue('blue')} penduduk dunia, satu cakram untuk setiap miliar.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>9.1</td><td>Kemajuan teknologi dan pertukaran setelah 1900</td></tr>
        <tr><td>9.2</td><td>Kemajuan dan keterbatasan teknologi setelah 1900: penyakit</td></tr>
        <tr><td>9.3</td><td>Kemajuan teknologi: perdebatan tentang lingkungan setelah 1900</td></tr>
        <tr><td>9.4</td><td>Ekonomi di era global</td></tr>
        <tr><td>9.5</td><td>Seruan reformasi dan tanggapan setelah 1900</td></tr>
        <tr><td>9.6</td><td>Budaya global setelah 1900</td></tr>
        <tr><td>9.7</td><td>Perlawanan terhadap globalisasi setelah 1900</td></tr>
        <tr><td>9.8</td><td>Lembaga-lembaga yang berkembang di dunia yang mengglobal</td></tr>
        <tr><td>9.9</td><td>Kesinambungan dan perubahan di dunia yang mengglobal</td></tr>
      </table>
      <p>Unit 9 membentuk sekitar 8–10% ujian AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'links', look: {}, scene: 'cover',
    fig: "Dunia yang tersambung, 1900–2024",
  },
  {
    kicker: '9.1', title: "Kemajuan teknologi dan pertukaran setelah 1900", sub: "jarak menyusut",
    body: `
      <p class="lede">Cara-cara baru untuk berkomunikasi dan bepergian hampir menghapus masalah jarak geografis. Pertanian baru memberi makan penduduk yang tumbuh pesat, dan sumber energi baru meningkatkan produktivitas dan jumlah barang yang dihasilkan.</p>
      <p><b>Komunikasi.</b> Guglielmo Marconi mengirim sinyal <b>radio</b> melintasi Atlantik pada ${ev("Marconi")}; pada 1920-an, stasiun radio menyiarkan berita, musik, dan pidato politik ke rumah-rumah. Televisi menyusul setelah Perang Dunia II, satelit sejak 1960-an (Telstar menyiarkan televisi langsung melintasi Atlantik pada 1962), lalu <b>internet</b>: ARPANET menghubungkan komputer pertamanya pada 1969, dan <b>World Wide Web</b>, yang ditulis di CERN di Jenewa, dibuka untuk umum pada ${ev("Web")}. Telepon <b>seluler</b>, dan setelah 2007 ponsel pintar, memasukkan jaringan itu ke dalam saku. Bagian penduduk dunia yang memakai internet naik dari ${val(M.INTERNET, 2005)}% pada 2005 menjadi ${val(M.INTERNET, 2024)}% pada 2024 (ITU).</p>
      <p><b>Transportasi.</b> Kakak-beradik Wright terbang pada 1903; Alcock dan Brown menerbangi Atlantik tanpa henti pada ${ev("Alcock dan Brown")}; pesawat jet penumpang mulai beroperasi secara reguler melintasinya pada ${ev('jets')}, dan <b>perjalanan udara</b> menjadi hal biasa bagi jutaan orang. Di laut, <b>kontainer pengangkut</b>, kotak baja standar yang dipindahkan dari kapal ke kereta ke truk tanpa dibongkar, membuat pengiriman barang jauh lebih murah: <i>Ideal X</i> milik Malcom McLean membawa yang pertama pada ${ev("kapal kontainer")}.</p>
      <table class="data">
        <tr><th>melintasi Atlantik</th><th>tahun</th><th>sekitar</th></tr>
        ${M.CROSS.map(r => `<tr><td>${r.name}: ${r.who}</td><td>${r.y}</td><td>${r.h} jam</td></tr>`).join('')}
        <tr><td>sinyal radio</td><td>${ev("Marconi")}</td><td>sekitar seperseratus detik</td></tr>
      </table>
      <p><b>Revolusi Hijau.</b> Sejak 1940-an, para ilmuwan mengembangkan tanaman berhasil tinggi: gandum berbatang pendek Norman Borlaug di Meksiko, lalu India dan Pakistan (ia meraih Hadiah Nobel Perdamaian pada ${M.GREEN.borlaug}), dan padi IR8 dari Lembaga Penelitian Padi Internasional di Filipina (${M.GREEN.ir8}). Dengan pupuk kimia, pestisida, dan irigasi, tanaman-tanaman itu membuat setiap ladang menghasilkan jauh lebih banyak: hasil serealia dunia naik dari ${val(M.YIELD, 1961)} ton per hektare pada 1961 menjadi ${val(M.YIELD, 2023)} pada 2023 (FAO), lebih dari tiga kali lipat. <b>Pertanian komersial</b>, dan sejak 1990-an tanaman <b>hasil rekayasa genetika</b>, menopang penduduk yang tumbuh dari ${val(M.POP, 1950).toFixed(1)} miliar pada 1950 menjadi ${val(M.POP, 2023).toFixed(1)} miliar pada 2023. Para pengkritik mencatat bahwa keuntungannya sebagian besar jatuh ke petani yang mampu membeli benih, pupuk, dan air, dan bahwa bahan kimia serta sumur membebani tanah dan akuifer.</p>
      <p><b>Energi.</b> <b>Minyak bumi</b> menggerakkan mobil, truk, kapal, pesawat, dan traktor serta menjadi bahan baku plastik dan pupuk; penguasaan minyak menjadikan Timur Tengah strategis. <b>Tenaga nuklir</b> mengalirkan listrik ke jaringan sejak pertengahan 1950-an (Calder Hall di Inggris dibuka pada 1956). Energi murah <b>meningkatkan produktivitas</b> dan melipatgandakan produksi barang-barang material.</p>
      <p>Gambar ini: empat kendaraan melintasi Atlantik, masing-masing pada kecepatan sebenarnya dibandingkan yang lain (kapal laut menyeberang sekali ketika Concorde menyeberang ${M.CROSS[3].n} kali); denyut tinta di belakang adalah sinyal radio. Pada kertas grafik, hasil serealia dunia menggambar dirinya sendiri, 1961–2023.</p>`,
    cam: { target: [ST.tech, 2.0, -0.8], az: 0, el: 20, dist: 40 }, lit: 'jet', look: {}, scene: 'tech',
    fig: "Atlantik yang menyusut",
  },
  {
    kicker: '9.2', title: "Kemajuan dan keterbatasan teknologi setelah 1900: penyakit", sub: "usia lebih panjang, wabah baru",
    body: `
      <p class="lede">Kedokteran membuat orang bertahan hidup dan hidup lebih lama daripada sebelumnya. Namun penyakit akibat kemiskinan bertahan, wabah baru muncul, dan hidup yang lebih panjang dan menetap membawa lebih banyak penyakit akibat usia dan gaya hidup.</p>
      <p><b>Inovasi medis.</b> Alexander Fleming menemukan <b>penisilin</b> pada ${ev('penicillin')}; diproduksi massal sejak Perang Dunia II, <b>antibiotik</b> membuat infeksi yang pernah membunuh jutaan orang dapat disembuhkan. <b>Vaksin</b> menyusul: <b>vaksin polio</b> Jonas Salk memperoleh izin pada ${ev("vaksin polio")}, dan kasus polio telah turun lebih dari 99% sejak 1988 (WHO). Kampanye vaksinasi di seluruh dunia menjadikan <b>cacar</b>, yang menewaskan sekitar ${M.SMALLPOX.deaths20c} juta orang hanya pada abad kedua puluh, penyakit manusia pertama yang pernah <b>diberantas</b>: kasus alami terakhir terjadi di Somalia pada ${M.SMALLPOX.last}, dan Majelis Kesehatan Dunia menyatakannya lenyap pada ${M.SMALLPOX.declared}. Air bersih, sanitasi, dan gizi yang lebih baik sama pentingnya dengan obat mana pun.</p>
      <table class="data">
        <tr><th>dunia</th>${[1900, 1950, 1980, 2000, 2023].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>harapan hidup saat lahir (tahun)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.LIFE, y).toFixed(0)}</td>`).join('')}</tr>
        <tr><td>anak meninggal sebelum usia lima tahun (%)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.CHILD, y).toFixed(0)}</td>`).join('')}</tr>
      </table>
      <p>(Our World in Data, dari Riley, Gapminder, PBB. Perkiraan sebelum 1950 bersifat kasar.)</p>
      <p><b>Penyakit akibat kemiskinan bertahan.</b> <b>Malaria</b>, <b>tuberkulosis</b>, dan <b>kolera</b> dapat dicegah atau disembuhkan, tetapi masih paling banyak membunuh di tempat orang miskin: pada ${M.POOR.year}, malaria menewaskan sekitar ${n(M.POOR.malaria)} orang, sebagian besar anak Afrika, dan tuberkulosis sekitar ${M.POOR.tb} juta (WHO).</p>
      <p><b>Wabah baru.</b> <b>Pandemi influenza 1918–1920</b>, yang disebarkan oleh pasukan dan kapal pada akhir Perang Dunia I, menewaskan sekitar ${M.FLU.dead} juta orang (perkiraan berkisar dari ${M.FLU.lo} hingga ${M.FLU.hi} juta). <b>HIV/AIDS</b>, pertama kali dilaporkan pada ${ev('AIDS')}, telah menewaskan sekitar ${M.HIV.dead} juta orang pada ${M.HIV.year}, dan ${M.HIV.living} juta orang hidup dengan HIV, dua pertiganya di Afrika sub-Sahara (UNAIDS); obat antiretroviral, sejak akhir 1990-an, mengubahnya dari vonis mati menjadi penyakit kronis bagi mereka yang bisa mendapatkannya. <b>Ebola</b> melanda Afrika Barat pada 2014–2016. <b>COVID-19</b>, dinyatakan pandemi pada ${ev('COVID-19')}, menyebar menyusuri rute-rute dunia yang saling terhubung; WHO mencatat lebih dari 7 juta kematian terlapor hingga 2024, dan perkiraan kematian berlebih jauh lebih tinggi.</p>
      <p><b>Penyakit akibat usia panjang.</b> Ketika orang hidup lebih lama dan makan, merokok, serta duduk lebih banyak, <b>penyakit jantung</b>, <b>diabetes</b>, kanker, dan <b>penyakit Alzheimer</b> menjadi penyebab kematian utama, mula-mula di negara kaya, lalu di mana-mana.</p>
      <p><b>Pengendalian kelahiran.</b> Kontrasepsi yang lebih efektif, terutama pil (disetujui di Amerika Serikat pada 1960), memberi perempuan kendali yang lebih besar atas kesuburan, mengubah praktik seksual, dan membantu menurunkan angka kelahiran di banyak wilayah. Beberapa negara bertindak langsung: kebijakan satu anak di Tiongkok berlaku dari sekitar 1980 sampai 2015.</p>
      <p>Gambar ini: harapan hidup dunia (${red('red')}) dan bagian anak yang meninggal sebelum usia lima tahun (${blue('blue')}) menggambar dirinya sendiri sejak 1900; wabah menggantung di bawah kurva, obat-obatnya berdiri di atasnya.</p>`,
    cam: { target: [ST.health, 5.1, 0], az: 0, el: 6, dist: 40 }, lit: 'life', look: {}, scene: 'health',
    fig: "Usia yang lebih panjang",
  },
  {
    kicker: '9.3', title: "Kemajuan teknologi: perdebatan tentang lingkungan setelah 1900", sub: "planet yang diubah oleh manusia",
    body: `
      <p class="lede">Seiring jumlah penduduk dunia tumbuh lebih cepat daripada sebelumnya, manusia mengubah hubungannya dengan lingkungan secara mendasar: memakai lebih banyak lahan, air, dan energi, berebut sumber daya yang terbatas, dan mengubah udara itu sendiri.</p>
      <table class="data">
        <tr><th>penduduk dunia mencapai</th>${M.BILLIONS.slice(1).map(([b]) => `<th>${b} miliar</th>`).join('')}</tr>
        <tr><td>pada</td>${M.BILLIONS.slice(1).map(([, y]) => `<td>${y}</td>`).join('')}</tr>
      </table>
      <p>(PBB. Miliar pertama memerlukan seluruh sejarah manusia, hingga sekitar ${M.BILLIONS[0][1]}; setiap miliar sejak 1960 memerlukan 11 sampai 14 tahun.)</p>
      <p><b>Sumber daya.</b> Manusia mengeksploitasi dan memperebutkan sumber daya bumi lebih sengit daripada sebelumnya. Terutama minyak: anggota Arab OPEC memangkas pasokan pada 1973, melipatempatkan harga. Air juga: perencana Soviet mengalihkan sungai-sungai yang mengaliri <b>Laut Aral</b> untuk mengairi kapas sejak 1960-an, dan pada 2000-an laut itu kehilangan sebagian besar luasnya. Hutan dibuka untuk lahan pertanian, peternakan, dan kayu (Amazon, Asia Tenggara); penggembalaan berlebihan dan kekeringan menyebarkan <b>penggurunan</b> di sepanjang Sahel; dan laju <b>kepunahan</b> meningkat.</p>
      <p><b>Polusi</b> mengancam air dan udara. <i>Silent Spring</i> karya Rachel Carson (${ev("Silent Spring")}) memperingatkan apa yang dilakukan pestisida seperti DDT terhadap burung dan manusia. Bencana industri paling menghantam kaum miskin: kebocoran gas di pabrik Union Carbide di Bhopal, India, menewaskan ribuan orang pada 1984; reaktor Chernobyl meledak pada ${ev("Chernobyl")}.</p>
      <p><b>Pemanasan global</b> adalah akibat besar pelepasan gas rumah kaca. Pembakaran batu bara, minyak, dan gas melepaskan ${val(M.CO2, 1900)} miliar ton karbon dioksida ke udara pada 1900 dan ${val(M.CO2, 2024)} miliar pada 2024 (Global Carbon Budget). CO₂ di atmosfer naik dari sekitar ${M.PREIND} bagian per juta sebelum industri menjadi ${val(M.PPM, 2024)} pada 2024, dan ${M.WARM.y} sekitar ${M.WARM.c} °C lebih hangat daripada akhir abad kesembilan belas (WMO), tahun terpanas yang pernah tercatat.</p>
      <table class="data">
        <tr><th></th>${[1900, 1950, 1980, 2000, 2024].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>CO₂ yang dilepaskan (miliar ton)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${at(M.CO2, y).toFixed(1)}</td>`).join('')}</tr>
        <tr><td>CO₂ di udara (ppm)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${Math.round(at(M.PPM, y))}</td>`).join('')}</tr>
      </table>
      <p><b>Perdebatan.</b> <b>Hari Bumi</b> pertama (${ev("Hari Bumi")}) dan undang-undang lingkungan yang baru menyusul Carson. Negara-negara bekerja sama ketika masalahnya jelas dan obatnya murah: <b>Protokol Montreal</b> (${ev("Protokol Montreal")}) menghapus bertahap bahan kimia yang merusak lapisan ozon, dan itu berhasil. Dalam soal iklim, perdebatannya lebih sulit: siapa yang harus memangkas lebih dulu, negara-negara kaya yang telah memancarkan sebagian besar karbon yang sudah ada di udara, atau negara-negara yang tumbuh cepat (Tiongkok menjadi penghasil emisi terbesar pada 2000-an)? KTT Bumi di Rio (${ev("Rio")}), <b>Protokol Kyoto</b> (${ev("Kyoto")}), yang hanya mengikat negara-negara kaya, dan <b>Perjanjian Paris</b> (${ev("Perjanjian Paris")}), yang membuat setiap negara menetapkan targetnya sendiri untuk menahan pemanasan “jauh di bawah” 2 °C, adalah langkah-langkahnya.</p>
      <p>Gambar ini: karbon dioksida yang dilepaskan setiap tahun (${red('red')}) dan yang ada di udara (${blue('blue')}), 1900–2024; asap pabrik menebal seiring emisi bertambah.</p>`,
    cam: { target: [ST.env, 5.2, 0], az: 0, el: 8, dist: 42 }, lit: 'emissions', look: {}, scene: 'env',
    fig: "Karbon dioksida",
  },
  {
    kicker: '9.4', title: "Ekonomi di era global", sub: "pasar bebas dan produksi global",
    body: `
      <p class="lede">Negara-negara menjawab tantangan ekonomi abad kedua puluh dengan cara yang berbeda-beda. Dalam tren yang dipercepat oleh berakhirnya Perang Dingin, banyak pemerintah pada akhir abad kedua puluh mendorong kebijakan <b>pasar bebas</b> dan <b>liberalisasi ekonomi</b>.</p>
      <p><b>Sebelumnya.</b> Era globalisasi pertama memuncak sebelum Perang Dunia I: perdagangan sekitar ${val(M.TRADE, 1913)}% dari produksi dunia pada 1913. Perang, Depresi, dan tarif proteksionis menurunkannya menjadi sekitar ${val(M.TRADE, 1938)}% pada 1938. Setelah 1945, pemerintah lebih banyak mengelola perekonomian mereka: New Deal dan belanja ala Keynes di Barat, negara kesejahteraan di Eropa, ekonomi terencana di dunia komunis, dan industri yang dipimpin negara di banyak negara yang baru merdeka.</p>
      <p><b>Beralih ke pasar.</b> Pada 1970-an, guncangan minyak dan “stagflasi” (inflasi disertai pengangguran) merusak kepercayaan pada konsensus pascaperang. Pemerintah memangkas pajak, melakukan deregulasi, menjual perusahaan negara (<b>privatisasi</b>), dan menurunkan hambatan perdagangan:</p>
      <table class="data">
        <tr><th>di mana</th><th>sejak</th><th>siapa</th></tr>
        ${M.LIBERAL.map(r => `<tr><td>${r.country === 'USA' ? "Amerika Serikat" : r.country === 'United Kingdom' ? "Britania" : r.country}</td><td>${r.y}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>Rezim militer <b>Augusto Pinochet</b> di Cile, setelah kudeta 1973, menerapkan gagasan para ekonom lulusan Universitas Chicago. <b>Margaret Thatcher</b> memprivatisasi British Telecom, British Gas, dan banyak lagi, serta mematahkan kekuatan serikat pekerja; <b>Ronald Reagan</b> memangkas pajak dan regulasi. <b>Deng Xiaoping</b> mempertahankan kekuasaan Partai Komunis tetapi membuka Tiongkok bagi pasar dan investasi asing, dengan Zona Ekonomi Khusus seperti Shenzhen sejak 1980. Setelah Uni Soviet runtuh pada 1991, Rusia dan Eropa timur dengan cepat menganut pasar, dengan hasil yang menyakitkan.</p>
      <p><b>Pembagian kerja baru.</b> Revolusi teknologi informasi dan komunikasi membangun <b>ekonomi berbasis pengetahuan</b> di beberapa wilayah (keuangan, perangkat lunak, dan riset di Amerika Serikat, Eropa barat, dan Jepang; jasa perangkat lunak di Bangalore). Sementara itu <b>manufaktur</b> pindah ke <b>Asia dan Amerika Latin</b>, tempat tenaga kerja lebih murah: mula-mula “Macan Asia” (Korea Selatan, Taiwan, Hong Kong, dan Singapura), lalu Tiongkok, yang bergabung dengan WTO pada ${ev("Tiongkok di WTO")} dan menjadi bengkel dunia; <b>maquiladora</b> di perbatasan Meksiko (sejak 1965) merakit barang untuk pasar AS. <b>Perusahaan multinasional</b> mengatur produksi lintas batas. Perdagangan naik menjadi sekitar ${val(M.TRADE, 2008)}% dari produksi dunia pada 2008 sebelum <b>krisis keuangan global</b> menurunkannya; per ${M.NOW} sekitar ${val(M.TRADE, 2024)}% (Bank Dunia).</p>
      <p>Integrasi juga menyebarkan krisis: krisis keuangan Asia 1997 dan keruntuhan ${ev("krisis 2008")} merambat dari pasar ke pasar dalam hitungan minggu.</p>
      <p>Gambar ini: ${red('red')} pemerintah yang beralih ke pasar, masing-masing pada tahunnya, dan grafik perdagangan sebagai bagian dari produksi dunia, 1870–2024; ${blue('blue')} pabrik-pabrik ekspor Asia saat lepas landas.</p>`,
    cam: { target: [ST.econ + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'trade', look: {}, scene: 'econ',
    fig: "Ekonomi global",
  },
  {
    kicker: '9.5', title: "Seruan reformasi dan tanggapan setelah 1900", sub: "hak untuk semua",
    body: `
      <p class="lede">Argumen berbasis hak menantang anggapan lama tentang <b>ras, kelas, gender, dan agama</b>. Di sebagian besar dunia, pendidikan serta peran politik dan profesional menjadi lebih terbuka bagi orang dari setiap ras, kelas, gender, dan keyakinan, meskipun sering kali hanya setelah perjuangan panjang, dan sebagian negara menjawabnya dengan penindasan.</p>
      <p><b>Hak asasi manusia.</b> Pada ${M.RIGHTS.udhr}, Perserikatan Bangsa-Bangsa mengadopsi <b>Deklarasi Universal Hak Asasi Manusia</b>, yang disusun oleh komisi yang diketuai Eleanor Roosevelt: hak dimiliki oleh “semua anggota keluarga umat manusia,” tanpa membedakan ras, jenis kelamin, agama, atau asal. Deklarasi itu tidak mengikat siapa pun secara hukum, tetapi gerakan-gerakan di mana-mana merujuk kepadanya.</p>
      <p><b>Ras.</b> Para penulis Négritude pada 1930-an (Aimé Césaire, Léopold Senghor) menegaskan nilai budaya Afrika melawan rasisme kolonial. Di Amerika Serikat, <b>gerakan hak sipil</b> memenangkan Undang-Undang Hak Sipil (1964) dan Undang-Undang Hak Pilih (${M.RIGHTS.vra}). Di Afrika Selatan, <b>apartheid</b>, segregasi hukum sejak 1948, runtuh oleh perlawanan di dalam negeri dan sanksi dari luar negeri; Nelson Mandela, yang dibebaskan pada 1990, menjadi presiden setelah pemilu multiras pertama pada ${M.RIGHTS.apartheid}.</p>
      <p><b>Gender.</b> Perempuan memenangkan hak pilih negara demi negara (gambar menunjukkan kapan setiap orang dewasa, laki-laki dan perempuan, dapat memilih), dan memasuki sekolah, universitas, dan pekerjaan berbayar dalam jumlah yang terus bertambah. <i>The Second Sex</i> karya Simone de Beauvoir (${M.RIGHTS.beauvoir}) dan <i>The Feminine Mystique</i> karya Betty Friedan (${M.RIGHTS.friedan}) membentuk gerakan feminis yang mendunia: konvensi PBB menentang diskriminasi terhadap perempuan (CEDAW, ${M.RIGHTS.cedaw}) dan konferensi Beijing (${M.RIGHTS.beijing}), tempat “hak perempuan adalah hak asasi manusia” menjadi slogan. Bagian orang dewasa yang dapat membaca naik dari sekitar ${val(M.LITERACY, 1900)}% pada 1900 menjadi ${val(M.LITERACY, 2023)}% pada 2023 (UNESCO), dengan kesenjangan antara laki-laki dan perempuan yang menyempit.</p>
      <p><b>Kelas dan agama.</b> Gerakan buruh dan petani menuntut tanah dan upah yang adil. Di Amerika Latin, <b>teologi pembebasan</b> (Gustavo Gutiérrez, <i>A Theology of Liberation</i>, ${M.RIGHTS.gutierrez}) menyerukan Gereja Katolik berpihak pada kaum miskin; Uskup Agung Óscar Romero dari El Salvador dibunuh karenanya pada 1980. Konsili Vatikan II (1962–1965) membuka Gereja bagi dunia modern.</p>
      <p><b>Tanggapan.</b> Sebagian negara memperluas hak; yang lain menumpas tuntutan atasnya, seperti yang dilakukan tentara Tiongkok di Lapangan Tiananmen pada Juni 1989.</p>
      <table class="data">
        <tr><th>hak pilih universal bagi laki-laki dan perempuan sejak</th><th></th></tr>
        ${[['New Zealand', 'New Zealand'], ["Finlandia", "Finlandia"], ['Russia', 'Russia'], ['United Kingdom', "Britania"], ["Prancis", "Prancis"], ["India", "India"], ['Japan', 'Japan'], ['USA', "Amerika Serikat"], ["Swiss", "Swiss"], ["Brasil", "Brasil"], ['South Africa', 'South Africa']].map(([k, nm]) => `<tr><td>${nm}</td><td>${M.SUFFRAGE[k]}</td></tr>`).join('')}
      </table>
      <p>(Lexical Index of Electoral Democracy: tahun ketika setiap laki-laki dan perempuan dewasa dapat memilih. Kriterianya ketat: Amerika Serikat dihitung sejak Undang-Undang Hak Pilih, Brasil sejak berakhirnya tes baca-tulis. Per 2024, Arab Saudi, Qatar, dan Uni Emirat Arab belum memiliki hak pilih universal.)</p>
      <p>Gambar ini: setiap negara berubah menjadi ${red('red')} pada tahun ketika ia memiliki hak pilih universal; hitungannya berjalan dari 1 dari ${nUN} negara dan wilayah di peta pada 1893 menjadi ${M.sufCount(M.NOW)} pada ${M.NOW}. Penanda ${blue('blue')} adalah Paris, tempat Deklarasi Universal diadopsi.</p>`,
    cam: MAP(ST.rights), lit: 'suffrage', look: {}, scene: 'rights',
    fig: "Hak pilih untuk semua",
  },
  {
    kicker: '9.6', title: "Budaya global setelah 1900", sub: "satu dunia lagu, layar, dan olahraga",
    body: `
      <p class="lede">Perubahan politik, ekonomi, sosial, dan teknologi melahirkan bentuk-bentuk baru <b>budaya populer dan budaya konsumen</b> yang jangkauannya kian global. Pengaruhnya mengalir ke banyak arah, tidak hanya keluar dari Barat.</p>
      <p><b>Layar.</b> <b>Hollywood</b> memenuhi bioskop dunia sejak 1920-an. Industri film India yang berpusat di Mumbai (<b>Bollywood</b>) membuat lebih banyak film panjang daripada negara mana pun dan punya penonton di seluruh Asia, Afrika, dan Timur Tengah; <b>Nollywood</b> di Nigeria tumbuh sejak 1990-an; <b>telenovela</b> Brasil dan Meksiko serta <b>anime</b> Jepang ditayangkan di seluruh dunia.</p>
      <p><b>Musik.</b> Jazz dan rock menyebar dari Amerika Serikat; <b>reggae</b> dari Jamaika mendunia bersama Bob Marley pada 1970-an; musik pop Korea (<b>K-pop</b>), yang didukung negara Korea Selatan, menjadikan “Gangnam Style” video YouTube pertama yang ditonton semiliar kali (${M.GANGNAM}). Internet dan media sosial, yang digunakan ${val(M.INTERNET, 2024)}% penduduk dunia per 2024, membuat budaya siapa pun dapat menjangkau semua orang.</p>
      <p><b>Olahraga.</b> Olimpiade modern dimulai di Athena pada 1896; <b>Piala Dunia</b> FIFA dimulai di Uruguay pada 1930 dan menjadi acara yang paling banyak ditonton di bumi. Tuan rumahnya menunjukkan bagaimana sepak bola mendunia: Asia pertama kali pada ${M.CUPS.find(r => r[1].includes('Japan'))[0]}, Afrika pada ${M.CUPS.find(r => r[1].includes('South Africa'))[0]}, dunia Arab pada ${M.CUPS.find(r => r[1].includes('Qatar'))[0]}. Liga Premier India (IPL) dalam kriket (2008) menarik pemain dan uang dari seluruh dunia.</p>
      <table class="data">
        <tr><th>Piala Dunia</th><th>tuan rumah</th></tr>
        ${M.CUPS.filter(([y]) => [1930, 1950, 1970, 1994, 2002, 2010, 2022].includes(y)).map(([y, cs]) => `<tr><td>${y}</td><td>${cupList(cs)}</td></tr>`).join('')}
      </table>
      <p><b>Budaya konsumen.</b> Merek global (Coca-Cola, McDonald’s, Sony) menjual barang yang sama di mana-mana, dan bahasa Inggris menjadi bahasa bersama dalam bisnis, ilmu pengetahuan, dan internet. Para pengkritik berbicara tentang “Amerikanisasi”; tetapi budaya setempat menyesuaikan apa yang masuk dan mengirim budayanya sendiri ke luar, dan agama pun menyebar: Kristen Pentakosta berkembang pesat di Afrika, Amerika Latin, dan Asia.</p>
      <p>Pada gambar: setiap tuan rumah Piala Dunia berputar ${red('red')} pada tahunnya, yang terbaru berdiri paling tinggi; cincin ${blue('blue')} menyebar dari tempat-tempat asal budaya populer.</p>`,
    cam: MAP(ST.culture), lit: 'cups', look: {}, scene: 'culture',
    fig: "Budaya menjadi global",
  },
  {
    kicker: '9.7', title: "Perlawanan terhadap globalisasi setelah 1900", sub: "siapa yang menanggung biayanya?",
    body: `
      <p class="lede">Gerakan-gerakan di seluruh dunia memprotes bahwa <b>akibat lingkungan dan ekonomi</b> dari integrasi global jatuh secara tidak adil: pada kaum miskin, pekerja, hutan, dan bangsa-bangsa yang nyaris tak punya suara dalam keputusan.</p>
      <p><b>Gerakan lingkungan.</b> <b>Hari Bumi</b> yang pertama (${ev("Hari Bumi")}) menarik jutaan orang di Amerika Serikat. <b>Greenpeace</b> berdiri pada ${ev("Greenpeace")} ketika para aktivis berlayar dari Vancouver untuk memprotes uji coba nuklir AS di Alaska, lalu tumbuh menjadi organisasi global. Di kaki Pegunungan Himalaya, India, warga desa gerakan <b>Chipko</b> (${ev("Chipko")}), banyak di antaranya perempuan, memeluk pohon untuk menghentikan penebangan hutan komersial. Di Kenya, <b>Gerakan Sabuk Hijau</b> (${ev("Sabuk Hijau")}) pimpinan <b>Wangari Maathai</b> menggerakkan para perempuan menanam puluhan juta pohon melawan penggundulan hutan dan kemiskinan; pada 2004 ia menjadi perempuan Afrika pertama yang menerima Hadiah Nobel Perdamaian.</p>
      <p><b>Protes ekonomi.</b> Pada 1 Januari ${ev("NAFTA, Zapatista")}, hari Perjanjian Perdagangan Bebas Amerika Utara (NAFTA) mulai berlaku, <b>Zapatista</b>, gerakan masyarakat adat di Chiapas, Meksiko, bangkit melawannya dan melawan berakhirnya tanah komunal. Di <b>Seattle</b> pada ${ev("Seattle")}, puluhan ribu anggota serikat buruh, pegiat lingkungan, dan mahasiswa menghalangi pertemuan Organisasi Perdagangan Dunia (WTO) dibuka tepat waktu. Forum Sosial Dunia (Porto Alegre, 2001) menjawab forum para pemimpin bisnis di Davos dengan “dunia lain mungkin.” Setelah krisis 2008, <b>Occupy Wall Street</b> (${ev("Occupy")}) memprotes ketimpangan dengan slogan “Kami adalah 99%,” dan penghematan anggaran di Yunani dan Spanyol memicu protes massal.</p>
      <p><b>Reaksi balik politik.</b> Sebagian perlawanan berbentuk nasionalis: menentang imigrasi dan lembaga-lembaga supranasional, seperti ketika Inggris memilih keluar dari Uni Eropa pada ${ev("Pemungutan suara Brexit")}.</p>
      <table class="data">
        <tr><th>gerakan</th><th>tahun</th><th>menentang</th></tr>
        ${M.PROTESTS.map(p => `<tr><td>${p.name}</td><td>${p.y}</td><td>${p.what}</td></tr>`).join('')}
      </table>
      <p>Pada gambar: pin ${red('red')} muncul di tempat gerakan-gerakan itu bermula; ${blue('blue')} negara-negara NAFTA sejak 1994 dan WTO di Jenewa sejak 1995; di samping peta, para demonstran mengepung pusat konvensi Seattle.</p>`,
    cam: { target: [ST.resist - 2.2, 0, 0.6], az: 0, el: 62, dist: 104 }, lit: 'protests', look: {}, scene: 'resist',
    fig: "Hambatan",
  },
  {
    kicker: '9.8', title: "Lembaga yang berkembang di dunia yang mengglobal", sub: "PBB, blok perdagangan, dan LSM",
    body: `
      <p class="lede">Organisasi internasional baru dibentuk dengan tujuan yang dinyatakan untuk menjaga perdamaian dan memudahkan kerja sama. Lembaga ekonomi, perusahaan multinasional, dan perjanjian perdagangan regional menyebarkan prinsip ekonomi pasar bebas. Organisasi kemanusiaan menanggapi krisis di seluruh dunia.</p>
      <p><b>Perserikatan Bangsa-Bangsa (PBB)</b> didirikan pada ${ev("Perserikatan Bangsa-Bangsa")}, setelah kegagalan Liga Bangsa-Bangsa, oleh ${val(M.UNGROW, 1945)} negara. Semua anggota duduk di <b>Majelis Umum</b>; <b>Dewan Keamanan</b> dapat mengesahkan penggunaan kekuatan militer, dan kelima anggota tetapnya (Amerika Serikat, Uni Soviet yang kini Rusia, Inggris, Prancis, dan Tiongkok) masing-masing memegang hak veto, yang sering melumpuhkannya selama Perang Dingin. Pasukan penjaga perdamaian PBB dikerahkan sejak 1956 (Suez). Badan-badan khusus bekerja di bidang kesehatan (WHO, ${ev("hak asasi manusia")}), anak-anak (UNICEF, 1946), serta pendidikan dan kebudayaan (UNESCO). Seiring koloni-koloni merdeka, keanggotaan bertambah menjadi ${val(M.UNGROW, 1960)} pada 1960 dan ${val(M.UNGROW, 2011)} pada 2011.</p>
      <table class="data">
        <tr><th>tahun</th>${[1945, 1960, 1975, 1992, 2011].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>anggota PBB</td>${[1945, 1960, 1975, 1992, 2011].map(y => `<td>${val(M.UNGROW, y)}</td>`).join('')}</tr>
      </table>
      <p><b>Lembaga ekonomi.</b> Konferensi Bretton Woods (${ev("Bretton Woods")}) membentuk <b>Dana Moneter Internasional (IMF)</b> dan <b>Bank Dunia</b>; <b>GATT</b> (${ev('GATT')}) memangkas tarif putaran demi putaran dan menjadi <b>Organisasi Perdagangan Dunia (WTO)</b> pada ${ev('WTO')}. Pinjaman mereka sering disertai syarat memangkas pengeluaran, memprivatisasi, dan membuka pasar, yang dipersalahkan para pengkritik atas kesulitan rakyat.</p>
      <p><b>Blok regional.</b> Masyarakat Ekonomi Eropa (${ev("Perjanjian Roma")}) menjadi <b>Uni Eropa</b> (${ev("Uni Eropa")}), dengan euro sejak 1999; <b>ASEAN</b> (${ev('ASEAN')}) menyatukan Asia Tenggara; Organisasi Persatuan Afrika (1963) menjadi Uni Afrika (2002); Mercosur (1991) menyatukan ekonomi Amerika Selatan; dan <b>NAFTA</b> (${ev("NAFTA, Zapatista")}) menghubungkan Amerika Serikat, Kanada, dan Meksiko (digantikan USMCA pada 2020).</p>
      <p><b>Perusahaan multinasional</b> seperti ${M.MNC.map(m => `${m.name} (${m.home})`).join(', ')} menyaingi negara dalam kekayaan, memproduksi dan menjual di puluhan negara.</p>
      <p><b>Organisasi kemanusiaan</b>, baik pemerintah maupun non-pemerintah (LSM): Palang Merah (1863), UNICEF, Amnesty International (1961), Médecins Sans Frontières (Dokter Lintas Batas, 1971), dan WHO, yang memimpin kampanye yang mengakhiri cacar.</p>
      <p>Pada gambar: setiap negara berputar ${red('red')} pada tahun ia bergabung dengan PBB (negara-negara masa kini, menurut tanggal PBB), dan jumlahnya bertambah pada kertas grafik di belakangnya.</p>`,
    cam: { target: [ST.inst + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'unmap', look: {}, scene: 'inst',
    fig: "PBB bertambah besar",
  },
  {
    kicker: '9.9', title: "Kesinambungan dan perubahan di dunia yang mengglobal", sub: "seberapa besar perubahan sains dan teknologi?",
    body: `
      <p class="lede">Menjelaskan kesinambungan dan perubahan berarti menyebutkan apa yang berubah, apa yang tetap sama, dan mengapa. Untuk 1900 hingga sekarang, pertanyaannya adalah seberapa jauh sains, teknologi, dan ekonomi global mengubah kehidupan manusia, dan seberapa merata.</p>
      <table class="data">
        <tr><th></th><th>perubahan</th><th>kesinambungan</th></tr>
        <tr><td>jarak</td><td>radio, penerbangan, peti kemas, internet: barang dan gagasan melintasi dunia dalam hitungan jam</td><td>akses tidak merata: ${(100 - val(M.INTERNET, 2024)).toFixed(0)}% penduduk belum daring per 2024</td></tr>
        <tr><td>kesehatan</td><td>harapan hidup ${val(M.LIFE, 1900).toFixed(0)} → ${val(M.LIFE, 2023).toFixed(0)} tahun; cacar diberantas</td><td>malaria, tuberkulosis, kolera masih membunuh kaum miskin; epidemi baru menyebar lewat jalur baru</td></tr>
        <tr><td>lingkungan</td><td>CO₂ di udara ${Math.round(val(M.PPM, 1900))} → ${Math.round(val(M.PPM, 2024))} ppm; pemanasan global</td><td>ekonomi masih sebagian besar bertumpu pada bahan bakar fosil</td></tr>
        <tr><td>ekonomi</td><td>perdagangan ${val(M.TRADE, 1945)}% → ${val(M.TRADE, 2024)}% dari produksi sejak 1945; manufaktur pindah ke Asia; ekonomi berbasis pengetahuan</td><td>ketimpangan antarnegara dan di dalam negara; ledakan dan keruntuhan ekonomi</td></tr>
        <tr><td>masyarakat</td><td>hak pilih universal, hak sipil, perempuan dalam pendidikan dan pekerjaan</td><td>diskriminasi berdasarkan ras, gender, kelas, dan agama masih bertahan</td></tr>
        <tr><td>tata kelola</td><td>PBB, WTO, Uni Eropa, LSM</td><td>negara berdaulat tetap yang memutuskan; veto dan nasionalisme membatasi kerja sama</td></tr>
      </table>
      <p><b>Perubahan.</b> Tak ada abad sebelumnya yang mengubah kehidupan sehari-hari sebegitu besar bagi begitu banyak orang. Penduduk bertambah lima kali lipat, sebagian besar orang pindah ke kota, dan barang, uang, manusia, gambar, serta penyakit bergerak lebih cepat daripada sebelumnya. Teknologi adalah mesinnya: listrik, minyak, antibiotik, vaksin, tanaman berhasil tinggi, peti kemas, komputer.</p>
      <p><b>Kesinambungan.</b> Hasilnya tidak merata: kaum termiskin masih kekurangan air bersih dan obat dasar, dan biayanya, yaitu polusi, penggundulan hutan, dan perubahan iklim, paling berat menimpa mereka yang paling sedikit menikmati hasilnya. Globalisasi sendiri bukan hal baru (Jalur Sutra, Samudra Hindia, Pertukaran Kolumbus), dan pernah sekali berbalik arah: perdagangan sebagai bagian dari produksi turun antara 1913 dan 1945. Setiap hubungan baru bertemu perlawanan, seperti sebelumnya.</p>
      <p><b>Sebab.</b> Mengapa begitu banyak perubahan sekarang? Energi murah, sains yang terorganisasi dalam universitas dan perusahaan, negara yang berinvestasi dalam penelitian selama perang dunia dan Perang Dingin, serta pasar yang menghargai inovasi.</p>
      <p>Gambar ini adalah periode itu pada satu jalur: setiap peristiwa muncul saat tahun tiba padanya. Di atas jalur, ${red('red')}, teknologi dan ekonomi, dan dengan warna hitam gerakan yang menentangnya; di bawah, ${blue('blue')} lembaga dan hak, dan warna abu-abu penyakit dan lingkungan. Batang-batangnya adalah perang dunia, Depresi, Perang Dingin, dan puncak dekolonisasi.</p>`,
    cam: { target: [ST.time - 0.5, 0.6, 0], az: 0, el: 12, dist: 80 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Periode dalam satu strip",
  },
];

const linkNow = s => { const y = M.coverYear(s.c); let k = null; for (const l of M.LINKS) if (l.y <= y) k = l; return [y, k]; };
const crossFacts = r => () => [['year', `${r.y}`], ['crossing', `sekitar ${r.h} jam`], ["perjalanan selagi kapal laut membuat satu", `${r.n}`]];

export const PLATES = {
  links: { text: "Hubungan yang mengecilkan dunia, masing-masing digambar sejak tahun pembukaannya: radio, penerbangan nonstop pertama, kabel telepon, pesawat jet, kapal peti kemas, rute peti kemas Asia–Eropa, dan Web.", facts: s => { const [y, k] = linkNow(s); return [['year', `${Math.floor(y)}`], ['latest', k ? `${k.name}, ${k.y}` : '—'], ['route', k ? k.who : '—']]; } },
  people: { text: "Penduduk dunia, satu cakram untuk tiap miliar (PBB; Our World in Data). Miliar kedua tercapai pada 1927, miliar kedelapan pada 2022.", facts: s => { const y = M.coverYear(s.c); return [['year', `${Math.floor(y)}`], ['people', `${M.at(M.POP, y).toFixed(2)} billion`]]; } },
  shores: { text: "Atlantik Utara, pelayaran samudra tersibuk abad itu: New York ke Eropa, sekitar 5,600 km.", facts: () => [] },
  ...Object.fromEntries(M.CROSS.map(r => [r.key, { text: `${r.who} (${r.y}), ${r.name}: cara reguler tercepat menyeberang pada masanya, sekitar ${r.h} jam.`, facts: crossFacts(r) }])),
  signal: { text: "Sinyal radio: sinyal Marconi, dari Cornwall ke Newfoundland pada 1901. Radio, kabel telepon, satelit, dan internet membawa pesan melintasi samudra nyaris seketika.", facts: () => [['first', `${ev("Marconi")}`], ["kabel telepon", `${M.LINKS.find(l => l.key === 'cable').y}`], ["Web", `${ev("Web")}`]] },
  yield: { text: "Hasil serealia dunia, ton per hektare (FAO): benih berhasil tinggi, pupuk, pestisida, dan irigasi, yaitu Revolusi Hijau, melipatgandakannya lebih dari tiga kali.", facts: s => { const y = M.yieldYear(s.c); return [['year', `${Math.floor(y)}`], ['yield', `${M.at(M.YIELD, y).toFixed(2)} t/ha`], ['1961', `${M.val(M.YIELD, 1961)} t/ha`]]; } },
  life: { text: "Harapan hidup dunia saat lahir (Our World in Data: Riley sebelum 1950, PBB sesudahnya). Penurunan pada 1960 adalah kelaparan akibat Lompatan Jauh ke Depan di Tiongkok; pada 2021, COVID-19.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["harapan hidup", `${M.at(M.LIFE, y).toFixed(1)} years`]]; } },
  child: { text: "Persentase anak yang meninggal sebelum ulang tahun kelima, dunia (Gapminder; UN IGME). Lonjakan pada 1918 adalah pandemi influenza.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["meninggal sebelum usia lima", `${M.at(M.CHILD, y).toFixed(1)}%`]]; } },
  threats: { text: "Epidemi: influenza pada 1918, HIV/AIDS sejak 1981, Ebola di Afrika Barat sejak 2014, COVID-19 sejak 2020.", facts: () => M.HEALTH.filter(h => h.pal === 'red').map(h => [`${h.name}`, h.what]) },
  cures: { text: "Penawar: penisilin, vaksin polio, dan kampanye yang memberantas cacar.", facts: () => M.HEALTH.filter(h => h.pal === 'blue').map(h => [`${h.name}, ${h.y}`, h.what]) },
  emissions: { text: "Karbon dioksida dari bahan bakar fosil dan industri, miliar ton per tahun (Global Carbon Budget, lewat Our World in Data). Penurunan pada 2020 adalah akibat pandemi.", facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ['emitted', `${M.at(M.CO2, y).toFixed(1)} miliar ton`]]; } },
  ppm: { text: `Karbon dioksida di atmosfer, bagian per juta: inti es, lalu pengukuran langsung. Sekitar ${M.PREIND} sebelum industri (garis gelap).`, facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ["di udara", `${Math.round(M.at(M.PPM, y))} ppm`], ["pemanasan pada 2024", `sekitar ${M.WARM.c} °C`]]; } },
  factory: { text: "Industri yang membakar batu bara, minyak, dan gas: asapnya menebal sebanding dengan emisi tahun itu.", facts: s => [["bagian dari laju 2024", `${Math.round(100 * M.at(M.CO2, M.envYear(s.c)) / M.val(M.CO2, 2024))}%`]] },
  trade: { text: "Perdagangan dunia, ekspor ditambah impor sebagai bagian dari produksi dunia (Klasing dan Milionis hingga 1945; Penn World Table; Bank Dunia sejak 1970). Puncak pertama pada 1913, runtuh hingga 1945, lalu naik panjang hingga 2008.", facts: s => { const y = M.econYear(s.c); return [['year', `${Math.floor(y)}`], ['trade', `${M.at(M.TRADE, y).toFixed(0)}% dari produksi`], ['1913 · 1945 · 2008', `${M.val(M.TRADE, 1913)} · ${M.val(M.TRADE, 1945)} · ${M.val(M.TRADE, 2008)}%`]]; } },
  liberal: { text: "Pemerintah yang beralih ke pasar: pemotongan pajak, deregulasi, privatisasi, perdagangan dan investasi terbuka.", facts: () => M.LIBERAL.map(r => [`${r.country === 'USA' ? "Amerika Serikat" : r.country} ${r.y}`, r.who]) },
  makers: { text: "Pabrik ekspor Asia: Korea Selatan dan Taiwan sejak 1960-an, lalu Asia Tenggara, pembuat garmen Bangladesh, dan, setelah 1978, Tiongkok (tahun-tahunnya berupa dasawarsa perkiraan).", facts: () => [['first', "Korea Selatan, Taiwan, Hong Kong, Singapura"], ['then', "Malaysia, Thailand, Indonesia, Bangladesh, Vietnam, Tiongkok"]] },
  suffrage: { text: "Negara dengan hak pilih universal bagi laki-laki dan perempuan, masing-masing sejak tahun pertamanya (Lexical Index of Electoral Democracy, lewat Our World in Data). Negara yang kemudian kehilangannya tetap memakai tanggal pertamanya.", facts: s => { const y = M.sufYear(s.c); return [['year', `${Math.floor(y)}`], ['countries', `${M.sufCount(y)} of ${nUN}`], ['first', `Selandia Baru ${M.SUFFRAGE['New Zealand']}`]]; } },
  never: { text: "Negara tanpa hak pilih universal per 2024: Arab Saudi, Qatar, dan Uni Emirat Arab (sebagian menggelar pemilihan lokal atau penasihat yang terbatas).", facts: () => M.NEVER.map(c => [c, "tanpa hak pilih universal"]) },
  udhr: { text: "Deklarasi Universal Hak Asasi Manusia, diadopsi Majelis Umum PBB di Palais de Chaillot, Paris, pada 10 Desember 1948.", facts: () => [['adopted', "10 Desember 1948"], ['votes', "48 setuju, tidak ada yang menolak, 8 abstain"]] },
  cups: { text: "Tuan rumah Piala Dunia FIFA, 1930–2022: yang terbaru diangkat tinggi. Eropa dan Amerika menjadi tuan rumah setiap edisi hingga Asia pada 2002.", facts: s => { const k = M.cupNow(M.cupYear(s.c)); return [['latest', k ? `${k[0]}: ${M.CUP_HOST[k[0]] || cupList(k[1])}` : '—'], ['first', "Uruguay 1930"]]; } },
  sources: { text: "Asal penyebaran budaya populer: Hollywood, Bollywood di Mumbai, reggae di Kingston, anime Jepang, telenovela Brasil, K-pop Seoul. Setiap cincin adalah jangkauannya yang menyebar.", facts: () => M.SOURCES.map(p => [`${p.name}, ${p.y}`, p.what]) },
  protests: { text: "Gerakan menentang biaya integrasi global, lingkungan dan ekonomi, setiap pin naik pada tahunnya.", facts: s => { const y = M.resYear(s.c); return M.PROTESTS.filter(p => p.y <= y).map(p => [`${p.name} ${p.y}`, p.what]); } },
  nafta: { text: "Apa yang diprotes: Perjanjian Perdagangan Bebas Amerika Utara (1994) dan Organisasi Perdagangan Dunia (1995), di Jenewa.", facts: () => [['NAFTA', `${ev("NAFTA, Zapatista")}–2020`], ['WTO', `${ev('WTO')}`]] },
  seattle: { text: `Seattle, 30 November ${M.SEATTLE.y}: para demonstran (perkiraan sekitar ${n(M.SEATTLE.crowd)}) menghalangi para delegasi mencapai pertemuan WTO; polisi menggunakan gas air mata.`, facts: () => [['crowd', `about ${n(M.SEATTLE.crowd)}`], ['against', "WTO"]] },
  unmap: { text: "Negara-negara masa kini, masing-masing sejak tahun keanggotaan menurut PBB. Sebagian besar Afrika bergabung sekitar 1960, republik-republik bekas Soviet pada 1991–1992.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  members: { text: "Keanggotaan PBB per tahun (hitungan PBB sendiri): 51 pendiri pada 1945, 99 pada 1960, 193 sejak Sudan Selatan bergabung pada 2011.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  timeline: { text: "Periode itu pada satu jalur, 1895–2030. Atas: merah teknologi dan ekonomi, hitam perlawanan. Bawah: biru lembaga dan hak, abu-abu penyakit dan lingkungan.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.floor(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
