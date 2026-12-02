// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = M.ev, n = x => x.toLocaleString('en-US');
const at = M.at, val = M.val, red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const nUN = M.sufLands;
const cupList = cs => cs.map(c => c === 'USA' ? "Amerika Syarikat" : c === 'United Kingdom' ? "England" : c).join(' and ');

export const PAGES = [
  {
    kicker: "Unit 9", title: "Globalisasi", sub: "c. 1900–kini",
    body: `
      <p class="lede">Pada ${M.PERIOD.from}, kira-kira ${val(M.POP, 1900).toFixed(1)} bilion orang hidup di bumi, kebanyakannya petani, dan sedikit sahaja yang tinggal lebih jauh daripada beberapa hari berjalan kaki dari tempat mereka dilahirkan. Menjelang ${M.NOW}, terdapat lebih lapan bilion, kebanyakannya tinggal di bandar, dan sebuah mesej, lagu atau virus boleh merentasi dunia dalam sehari atau kurang.</p>
      <p>Unit ini mempunyai tiga idea besar. Pertama, <b>teknologi</b>: cara baharu berkomunikasi, bergerak, menanam makanan, menjana tenaga dan melawan penyakit memendekkan jarak dan memanjangkan umur, tetapi juga membawa wabak baharu dan mengubah alam sekitar pada skala planet. Kedua, <b>ekonomi global</b>: selepas Kemelesetan dan dua perang dunia, perdagangan, pelaburan dan institusi baharu mengikat ekonomi, dan pada akhir abad kedua puluh banyak kerajaan beralih kepada pasaran bebas. Ketiga, <b>masyarakat dan budaya</b>: gerakan hak mencabar andaian lama tentang kaum, jantina, kelas dan agama; budaya popular menjadi global; dan sesetengah orang menentang kos globalisasi.</p>
      <p>Unit ini bertindih dengan unit lain abad kedua puluh (Unit 7 dan 8: perang dunia, Perang Dingin, penyahjajahan). Di sini benangnya ialah apa yang mengikat dunia, dan siapa yang beruntung dan rugi kerananya.</p>
      <p>Rajah ini ialah dunia sepanjang tempoh itu, tahun demi tahun: ${red('red')} hubungan yang memendekkannya, masing-masing dilukis dari tahun ia dibuka (radio merentas Atlantik pada ${ev("Marconi")}, penerbangan tanpa henti yang pertama, kabel telefon, jet, kapal kontena, Web), dan ${blue('blue')} penduduk dunia, satu cakera bagi setiap bilion.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>9.1</td><td>Kemajuan teknologi dan pertukaran selepas 1900</td></tr>
        <tr><td>9.2</td><td>Kemajuan dan batasan teknologi selepas 1900: penyakit</td></tr>
        <tr><td>9.3</td><td>Kemajuan teknologi: perdebatan tentang alam sekitar selepas 1900</td></tr>
        <tr><td>9.4</td><td>Ekonomi dalam era global</td></tr>
        <tr><td>9.5</td><td>Seruan pembaharuan dan tindak balas selepas 1900</td></tr>
        <tr><td>9.6</td><td>Budaya global selepas 1900</td></tr>
        <tr><td>9.7</td><td>Penentangan terhadap globalisasi selepas 1900</td></tr>
        <tr><td>9.8</td><td>Institusi yang berkembang dalam dunia yang global</td></tr>
        <tr><td>9.9</td><td>Kesinambungan dan perubahan dalam dunia yang global</td></tr>
      </table>
      <p>Unit 9 membentuk kira-kira 8–10% peperiksaan AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'links', look: {}, scene: 'cover',
    fig: "Dunia bersambung, 1900–2024",
  },
  {
    kicker: '9.1', title: "Kemajuan teknologi dan pertukaran selepas 1900", sub: "jarak semakin pendek",
    body: `
      <p class="lede">Cara baharu berkomunikasi dan bergerak hampir menghapuskan masalah jarak geografi. Pertanian baharu memberi makan penduduk yang berkembang pesat, dan sumber tenaga baharu meningkatkan produktiviti dan pengeluaran barangan.</p>
      <p><b>Komunikasi.</b> Guglielmo Marconi menghantar isyarat <b>radio</b> merentas Atlantik pada ${ev("Marconi")}; menjelang 1920-an stesen radio menyiarkan berita, muzik dan ucapan politik ke rumah-rumah. Televisyen menyusul selepas Perang Dunia II, satelit dari 1960-an (Telstar menyampaikan televisyen langsung merentas Atlantik pada 1962), dan kemudian <b>internet</b>: ARPANET menghubungkan komputer pertamanya pada 1969, dan <b>World Wide Web</b>, yang ditulis di CERN di Geneva, dibuka kepada orang ramai pada ${ev("Web")}. Telefon <b>selular</b>, dan selepas 2007 telefon pintar, meletakkan rangkaian itu dalam poket. Bahagian penduduk dunia yang menggunakan internet meningkat daripada ${val(M.INTERNET, 2005)}% pada 2005 kepada ${val(M.INTERNET, 2024)}% pada 2024 (ITU).</p>
      <p><b>Pengangkutan.</b> Adik-beradik Wright terbang pada 1903; Alcock dan Brown menerbangkan pesawat tanpa henti merentas Atlantik pada ${ev("Alcock dan Brown")}; pesawat jet penumpang memulakan perkhidmatan tetap merentasinya pada ${ev('jets')}, dan <b>perjalanan udara</b> menjadi perkara biasa bagi berjuta-juta orang. Di laut, <b>kontena pengangkutan</b>, sebuah kotak keluli piawai yang dipindahkan dari kapal ke kereta api ke lori tanpa dibongkar, menjadikan penghantaran barangan jauh lebih murah: <i>Ideal X</i> milik Malcom McLean membawa yang pertama pada ${ev("kapal kontena")}.</p>
      <table class="data">
        <tr><th>merentas Atlantik</th><th>tahun</th><th>kira-kira</th></tr>
        ${M.CROSS.map(r => `<tr><td>${r.name}: ${r.who}</td><td>${r.y}</td><td>${r.h} jam</td></tr>`).join('')}
        <tr><td>isyarat radio</td><td>${ev("Marconi")}</td><td>kira-kira satu perseratus saat</td></tr>
      </table>
      <p><b>Revolusi Hijau.</b> Dari 1940-an saintis membiak tanaman berhasil tinggi: gandum batang pendek Norman Borlaug di Mexico, kemudian India dan Pakistan (dia memenangi Hadiah Nobel Keamanan pada ${M.GREEN.borlaug}), dan padi IR8 daripada Institut Penyelidikan Padi Antarabangsa di Filipina (${M.GREEN.ir8}). Dengan baja kimia, racun perosak dan pengairan, mereka menjadikan setiap ladang menghasilkan jauh lebih banyak: hasil bijirin dunia meningkat daripada ${val(M.YIELD, 1961)} tan sehektar pada 1961 kepada ${val(M.YIELD, 2023)} pada 2023 (FAO), lebih daripada tiga kali ganda. <b>Pertanian komersial</b>, dan dari 1990-an tanaman <b>ubah suai genetik</b>, menyara penduduk yang berkembang daripada ${val(M.POP, 1950).toFixed(1)} bilion pada 1950 kepada ${val(M.POP, 2023).toFixed(1)} bilion pada 2023. Pengkritik menyatakan bahawa keuntungan itu kebanyakannya jatuh kepada petani yang mampu membeli benih, baja dan air, dan bahawa bahan kimia dan telaga menekan tanah dan akuifer.</p>
      <p><b>Tenaga.</b> <b>Petroleum</b> menjadi bahan api kereta, lori, kapal, pesawat dan traktor dan menjadi bahan mentah plastik dan baja; kawalan ke atas minyak menjadikan Timur Tengah strategik. <b>Tenaga nuklear</b> menyalurkan elektrik ke grid dari pertengahan 1950-an (Calder Hall di Britain dibuka pada 1956). Tenaga murah <b>meningkatkan produktiviti</b> dan melipatgandakan pengeluaran barangan material.</p>
      <p>Rajah ini: empat kenderaan merentas Atlantik, masing-masing pada kelajuan sebenarnya berbanding yang lain (kapal laut merentas sekali manakala Concorde merentas ${M.CROSS[3].n} kali); denyutan dakwat di belakang ialah isyarat radio. Pada kertas graf, hasil bijirin dunia melukis dirinya, 1961–2023.</p>`,
    cam: { target: [ST.tech, 2.0, -0.8], az: 0, el: 20, dist: 40 }, lit: 'jet', look: {}, scene: 'tech',
    fig: "Atlantik yang mengecil",
  },
  {
    kicker: '9.2', title: "Kemajuan dan batasan teknologi selepas 1900: penyakit", sub: "umur lebih panjang, wabak baharu",
    body: `
      <p class="lede">Perubatan membolehkan manusia hidup dan hidup lebih lama berbanding sebelum ini. Tetapi penyakit kemiskinan berterusan, wabak baharu muncul, dan hayat yang lebih panjang dan lebih tetap membawa lebih banyak penyakit akibat usia dan gaya hidup.</p>
      <p><b>Inovasi perubatan.</b> Alexander Fleming menemui <b>penisilin</b> pada ${ev('penicillin')}; dikeluarkan secara besar-besaran sejak Perang Dunia II, <b>antibiotik</b> menjadikan jangkitan yang telah membunuh berjuta-juta orang boleh diubati. <b>Vaksin</b> menyusul: <b>vaksin polio</b> Jonas Salk dilesenkan pada ${ev("vaksin polio")}, dan kes polio telah menurun lebih 99% sejak 1988 (WHO). Kempen vaksinasi sedunia menjadikan <b>cacar</b>, yang membunuh dianggarkan ${M.SMALLPOX.deaths20c} juta orang dalam abad kedua puluh sahaja, penyakit manusia pertama yang <b>dihapuskan</b>: kes semula jadi terakhir berlaku di Somalia pada ${M.SMALLPOX.last}, dan Perhimpunan Kesihatan Sedunia mengisytiharkannya lenyap pada ${M.SMALLPOX.declared}. Air bersih, sanitasi dan pemakanan yang lebih baik sama penting seperti mana-mana ubat.</p>
      <table class="data">
        <tr><th>dunia</th>${[1900, 1950, 1980, 2000, 2023].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>jangka hayat semasa lahir (tahun)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.LIFE, y).toFixed(0)}</td>`).join('')}</tr>
        <tr><td>kanak-kanak meninggal sebelum lima tahun (%)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.CHILD, y).toFixed(0)}</td>`).join('')}</tr>
      </table>
      <p>(Our World in Data, daripada Riley, Gapminder, PBB. Anggaran sebelum 1950 adalah kasar.)</p>
      <p><b>Penyakit kemiskinan berterusan.</b> <b>Malaria</b>, <b>batuk kering (tuberkulosis)</b> dan <b>taun (kolera)</b> boleh dicegah atau diubati, namun masih membunuh paling ramai di tempat orang miskin: pada ${M.POOR.year}, malaria membunuh kira-kira ${n(M.POOR.malaria)} orang, kebanyakannya kanak-kanak Afrika, dan tuberkulosis kira-kira ${M.POOR.tb} juta (WHO).</p>
      <p><b>Wabak baharu.</b> <b>Pandemik influenza 1918–1920</b>, disebarkan oleh tentera dan kapal pada akhir Perang Dunia I, membunuh kira-kira ${M.FLU.dead} juta orang (anggaran antara ${M.FLU.lo} hingga ${M.FLU.hi} juta). <b>HIV/AIDS</b>, mula dilaporkan pada ${ev('AIDS')}, telah membunuh kira-kira ${M.HIV.dead} juta orang menjelang ${M.HIV.year}, dan ${M.HIV.living} juta hidup dengan HIV, dua pertiganya di Afrika sub-Sahara (UNAIDS); ubat antiretroviral, dari akhir 1990-an, mengubahnya daripada hukuman mati menjadi penyakit kronik bagi mereka yang dapat memperolehnya. <b>Ebola</b> melanda Afrika Barat pada 2014–2016. <b>COVID-19</b>, diisytiharkan pandemik pada ${ev('COVID-19')}, merebak di sepanjang laluan dunia yang saling berhubung; WHO mengira lebih 7 juta kematian dilaporkan menjelang 2024, dan anggaran kematian berlebihan jauh lebih tinggi.</p>
      <p><b>Penyakit hayat yang lebih panjang.</b> Apabila manusia hidup lebih lama dan makan, merokok serta duduk lebih banyak, <b>penyakit jantung</b>, <b>diabetes</b>, kanser dan <b>penyakit Alzheimer</b> menjadi punca utama kematian, mula-mula di negara kaya, kemudian di mana-mana.</p>
      <p><b>Kawalan kelahiran.</b> Kontraseptif yang lebih berkesan, terutamanya pil (diluluskan di Amerika Syarikat pada 1960), memberi wanita kawalan yang lebih besar ke atas kesuburan, mengubah amalan seksual dan membantu merendahkan kadar kelahiran di banyak wilayah. Sesetengah negara bertindak secara langsung: dasar satu anak China berjalan dari kira-kira 1980 hingga 2015.</p>
      <p>Rajah ini: jangka hayat dunia (${red('red')}) dan bahagian kanak-kanak yang meninggal sebelum lima tahun (${blue('blue')}) melukis diri dari 1900; wabak tergantung di bawah lengkung, penawar berdiri di atasnya.</p>`,
    cam: { target: [ST.health, 5.1, 0], az: 0, el: 6, dist: 40 }, lit: 'life', look: {}, scene: 'health',
    fig: "Umur lebih panjang",
  },
  {
    kicker: '9.3', title: "Kemajuan teknologi: perdebatan tentang alam sekitar selepas 1900", sub: "sebuah planet yang diubah oleh manusia",
    body: `
      <p class="lede">Apabila penduduk dunia bertambah lebih pantas daripada sebelum ini, manusia mengubah secara asas hubungan mereka dengan alam sekitar: mereka menggunakan lebih banyak tanah, air dan tenaga, bersaing merebut sumber yang terhad, dan mengubah udara itu sendiri.</p>
      <table class="data">
        <tr><th>penduduk dunia mencapai</th>${M.BILLIONS.slice(1).map(([b]) => `<th>${b} bilion</th>`).join('')}</tr>
        <tr><td>pada</td>${M.BILLIONS.slice(1).map(([, y]) => `<td>${y}</td>`).join('')}</tr>
      </table>
      <p>(PBB. Bilion pertama mengambil seluruh sejarah manusia, hingga kira-kira ${M.BILLIONS[0][1]}; setiap bilion sejak 1960 mengambil 11 hingga 14 tahun.)</p>
      <p><b>Sumber.</b> Manusia mengeksploitasi dan bersaing merebut sumber bumi dengan lebih sengit daripada sebelum ini. Minyak terutamanya: ahli Arab OPEC mengurangkan bekalan pada 1973, menggandakan harga empat kali. Air juga: perancang Soviet mengalihkan sungai yang memberi air kepada <b>Laut Aral</b> untuk mengairi kapas dari 1960-an, dan menjelang 2000-an ia telah kehilangan sebahagian besar kawasannya. Hutan dibersihkan untuk ladang, ladang ternakan dan kayu balak (Amazon, Asia Tenggara); ragut berlebihan dan kemarau menyebarkan <b>penggurunan</b> di sepanjang Sahel; dan kadar <b>kepupusan</b> meningkat.</p>
      <p><b>Pencemaran</b> mengancam air dan udara. <i>Silent Spring</i> (${ev("Silent Spring")}) oleh Rachel Carson memberi amaran tentang kesan racun perosak seperti DDT terhadap burung dan manusia. Bencana industri paling teruk menimpa golongan miskin: kebocoran gas di kilang Union Carbide di Bhopal, India, membunuh ribuan orang pada 1984; reaktor Chernobyl meletup pada ${ev("Chernobyl")}.</p>
      <p><b>Pemanasan global</b> ialah akibat utama pelepasan gas rumah hijau. Pembakaran arang batu, minyak dan gas melepaskan ${val(M.CO2, 1900)} bilion tan karbon dioksida ke udara pada 1900 dan ${val(M.CO2, 2024)} bilion pada 2024 (Global Carbon Budget). CO₂ di atmosfera meningkat daripada kira-kira ${M.PREIND} bahagian per juta sebelum perindustrian kepada ${val(M.PPM, 2024)} pada 2024, dan ${M.WARM.y} kira-kira ${M.WARM.c} °C lebih panas daripada akhir abad kesembilan belas (WMO), tahun terpanas yang direkodkan.</p>
      <table class="data">
        <tr><th></th>${[1900, 1950, 1980, 2000, 2024].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>CO₂ dikeluarkan (bilion tan)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${at(M.CO2, y).toFixed(1)}</td>`).join('')}</tr>
        <tr><td>CO₂ di udara (ppm)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${Math.round(at(M.PPM, y))}</td>`).join('')}</tr>
      </table>
      <p><b>Perdebatan.</b> <b>Hari Bumi</b> yang pertama (${ev("Hari Bumi")}) dan undang-undang alam sekitar yang baharu menyusuli Carson. Negara-negara bekerjasama apabila masalahnya jelas dan penawarnya murah: <b>Protokol Montreal</b> (${ev("Protokol Montreal")}) menghapuskan secara berperingkat bahan kimia yang memusnahkan lapisan ozon, dan ia berjaya. Dalam isu iklim, perdebatannya lebih sukar: siapa yang harus mengurangkan dahulu, negara kaya yang telah melepaskan kebanyakan karbon yang sudah berada di udara, atau negara yang berkembang pesat (China menjadi pelepas terbesar pada 2000-an)? Sidang Kemuncak Bumi di Rio (${ev("Rio")}), <b>Protokol Kyoto</b> (${ev("Kyoto")}), yang hanya mengikat negara kaya, dan <b>Perjanjian Paris</b> (${ev("Perjanjian Paris")}), yang mana setiap negara menetapkan sasarannya sendiri untuk mengekalkan pemanasan “jauh di bawah” 2 °C, ialah langkah-langkahnya.</p>
      <p>Rajah ini: karbon dioksida yang dikeluarkan setiap tahun (${red('red')}) dan di udara (${blue('blue')}), 1900–2024; asap kilang menebal apabila pelepasan bertambah.</p>`,
    cam: { target: [ST.env, 5.2, 0], az: 0, el: 8, dist: 42 }, lit: 'emissions', look: {}, scene: 'env',
    fig: "Karbon dioksida",
  },
  {
    kicker: '9.4', title: "Ekonomi dalam era global", sub: "pasaran bebas dan pengeluaran global",
    body: `
      <p class="lede">Negara menjawab cabaran ekonomi abad kedua puluh dengan cara yang berbeza. Dalam arah aliran yang dipercepat oleh berakhirnya Perang Dingin, banyak kerajaan pada akhir abad kedua puluh menggalakkan dasar <b>pasaran bebas</b> dan <b>liberalisasi ekonomi</b>.</p>
      <p><b>Sebelumnya.</b> Zaman globalisasi pertama memuncak sebelum Perang Dunia I: perdagangan kira-kira ${val(M.TRADE, 1913)}% daripada output dunia pada 1913. Perang, Kemelesetan dan tarif perlindungan mengurangkannya kepada kira-kira ${val(M.TRADE, 1938)}% menjelang 1938. Selepas 1945, kerajaan mengurus ekonomi mereka dengan lebih banyak: Dasar Baharu (New Deal) dan perbelanjaan ala Keynes di Barat, negara kebajikan di Eropah, ekonomi terancang di dunia komunis dan industri yang diterajui negara di banyak negara yang baru merdeka.</p>
      <p><b>Peralihan kepada pasaran.</b> Pada 1970-an, kejutan minyak dan “stagflasi” (inflasi bersama pengangguran) menjejaskan kepercayaan terhadap konsensus selepas perang. Kerajaan mengurangkan cukai, menyahkawal selia, menjual syarikat negara (<b>penswastaan</b>) dan merendahkan halangan perdagangan:</p>
      <table class="data">
        <tr><th>di mana</th><th>dari</th><th>siapa</th></tr>
        ${M.LIBERAL.map(r => `<tr><td>${r.country === 'USA' ? "Amerika Syarikat" : r.country === 'United Kingdom' ? "Britain" : r.country}</td><td>${r.y}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>Rejim tentera <b>Augusto Pinochet</b> di Chile, selepas rampasan kuasa 1973, menerapkan idea ahli ekonomi yang dilatih di Universiti Chicago. <b>Margaret Thatcher</b> menswastakan British Telecom, British Gas dan banyak lagi serta mematahkan kuasa kesatuan sekerja; <b>Ronald Reagan</b> mengurangkan cukai dan peraturan. <b>Deng Xiaoping</b> mengekalkan pemerintahan Parti Komunis tetapi membuka China kepada pasaran dan pelaburan asing, dengan Zon Ekonomi Khas seperti Shenzhen dari 1980. Selepas Kesatuan Soviet runtuh pada 1991, Rusia dan Eropah timur menerima pasaran dengan pantas, dengan akibat yang menyakitkan.</p>
      <p><b>Pembahagian buruh yang baharu.</b> Revolusi dalam teknologi maklumat dan komunikasi membina <b>ekonomi berasaskan pengetahuan</b> di sesetengah wilayah (kewangan, perisian dan penyelidikan di Amerika Syarikat, Eropah barat dan Jepun; perkhidmatan perisian di Bangalore). Sementara itu, <b>pembuatan</b> berpindah ke <b>Asia dan Amerika Latin</b>, tempat buruh lebih murah: mula-mula “Harimau Asia” (Korea Selatan, Taiwan, Hong Kong dan Singapura), kemudian China, yang menyertai WTO pada ${ev("China dalam WTO")} dan menjadi bengkel dunia; <b>maquiladora</b> di sempadan Mexico (dari 1965) memasang barangan untuk pasaran AS. <b>Syarikat multinasional</b> menyusun pengeluaran merentas sempadan. Perdagangan meningkat kepada kira-kira ${val(M.TRADE, 2008)}% daripada output dunia pada 2008 sebelum <b>krisis kewangan global</b> mengurangkannya; setakat ${M.NOW}, ia kira-kira ${val(M.TRADE, 2024)}% (Bank Dunia).</p>
      <p>Integrasi juga menyebarkan krisis: krisis kewangan Asia 1997 dan kejatuhan ${ev("kejatuhan 2008")} merebak dari pasaran ke pasaran dalam beberapa minggu.</p>
      <p>Rajah ini: ${red('red')} kerajaan yang beralih kepada pasaran, masing-masing pada tahunnya, dan graf perdagangan sebagai bahagian output dunia, 1870–2024; ${blue('blue')} kilang eksport Asia ketika ia berkembang pesat.</p>`,
    cam: { target: [ST.econ + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'trade', look: {}, scene: 'econ',
    fig: "Ekonomi global",
  },
  {
    kicker: '9.5', title: "Seruan pembaharuan dan tindak balas selepas 1900", sub: "hak untuk semua",
    body: `
      <p class="lede">Hujah berasaskan hak mencabar andaian lama tentang <b>kaum, kelas, jantina dan agama</b>. Di sebahagian besar dunia, pendidikan serta peranan politik dan profesional menjadi lebih terbuka kepada orang daripada setiap kaum, kelas, jantina dan agama, walaupun sering selepas perjuangan yang panjang, dan sesetengah negara menjawab dengan penindasan.</p>
      <p><b>Hak asasi manusia.</b> Pada ${M.RIGHTS.udhr}, Pertubuhan Bangsa-Bangsa Bersatu menerima <b>Perisytiharan Hak Asasi Manusia Sejagat</b>, yang digubal oleh suruhanjaya yang dipengerusikan oleh Eleanor Roosevelt: hak dimiliki oleh “semua anggota keluarga manusia”, tanpa perbezaan kaum, jantina, agama atau asal usul. Ia tidak mengikat sesiapa dari segi undang-undang, tetapi gerakan di mana-mana merujuknya.</p>
      <p><b>Kaum.</b> Penulis Négritude pada 1930-an (Aimé Césaire, Léopold Senghor) menegaskan nilai budaya Afrika terhadap perkauman penjajah. Di Amerika Syarikat, <b>gerakan hak sivil</b> memenangi Akta Hak Sivil (1964) dan Akta Hak Mengundi (${M.RIGHTS.vra}). Di Afrika Selatan, <b>apartheid</b>, pengasingan kaum yang sah dari 1948, tumbang akibat penentangan di dalam negara dan sekatan di luar negara; Nelson Mandela, dibebaskan pada 1990, menjadi presiden selepas pilihan raya pelbagai kaum yang pertama pada ${M.RIGHTS.apartheid}.</p>
      <p><b>Jantina.</b> Wanita memenangi hak mengundi negara demi negara (rajah menunjukkan bila setiap orang dewasa, lelaki dan wanita, boleh mengundi), dan memasuki sekolah, universiti dan pekerjaan bergaji dalam jumlah yang semakin besar. <i>The Second Sex</i> (${M.RIGHTS.beauvoir}) oleh Simone de Beauvoir dan <i>The Feminine Mystique</i> (${M.RIGHTS.friedan}) oleh Betty Friedan membentuk gerakan feminis yang menjadi global: konvensyen PBB menentang diskriminasi terhadap wanita (CEDAW, ${M.RIGHTS.cedaw}) dan persidangan Beijing (${M.RIGHTS.beijing}), tempat “hak wanita ialah hak asasi manusia” menjadi slogan. Bahagian orang dewasa yang boleh membaca meningkat daripada kira-kira ${val(M.LITERACY, 1900)}% pada 1900 kepada ${val(M.LITERACY, 2023)}% pada 2023 (UNESCO), dengan jurang antara lelaki dan wanita semakin mengecil.</p>
      <p><b>Kelas dan agama.</b> Gerakan buruh dan petani menuntut tanah dan gaji yang adil. Di Amerika Latin, <b>teologi pembebasan</b> (Gustavo Gutiérrez, <i>A Theology of Liberation</i>, ${M.RIGHTS.gutierrez}) menyeru Gereja Katolik berpihak kepada golongan miskin; Uskup Agung Óscar Romero dari El Salvador dibunuh kerananya pada 1980. Majlis Vatikan Kedua (1962–1965) membuka Gereja kepada dunia moden.</p>
      <p><b>Tindak balas.</b> Sesetengah negara meluaskan hak; yang lain menghancurkan tuntutan terhadapnya, seperti yang dilakukan tentera China di Dataran Tiananmen pada Jun 1989.</p>
      <table class="data">
        <tr><th>hak mengundi sejagat bagi lelaki dan wanita dari</th><th></th></tr>
        ${[['New Zealand', 'New Zealand'], ["Finland", "Finland"], ['Russia', 'Russia'], ['United Kingdom', "Britain"], ["Perancis", "Perancis"], ["India", "India"], ['Japan', 'Japan'], ['USA', "Amerika Syarikat"], ["Switzerland", "Switzerland"], ["Brazil", "Brazil"], ['South Africa', 'South Africa']].map(([k, nm]) => `<tr><td>${nm}</td><td>${M.SUFFRAGE[k]}</td></tr>`).join('')}
      </table>
      <p>(Lexical Index of Electoral Democracy: tahun setiap lelaki dan wanita dewasa boleh mengundi. Ia ketat: Amerika Syarikat dikira dari Akta Hak Mengundi, Brazil dari berakhirnya ujian literasinya. Setakat 2024, Arab Saudi, Qatar dan Emiriah Arab Bersatu tidak mempunyai hak mengundi sejagat.)</p>
      <p>Rajah ini: setiap negara bertukar ${red('red')} pada tahun ia mempunyai hak mengundi sejagat; bilangannya meningkat daripada 1 daripada ${nUN} negara dan wilayah pada peta pada 1893 kepada ${M.sufCount(M.NOW)} pada ${M.NOW}. Pin ${blue('blue')} ialah Paris, tempat Perisytiharan Sejagat diterima.</p>`,
    cam: MAP(ST.rights), lit: 'suffrage', look: {}, scene: 'rights',
    fig: "Hak mengundi untuk semua",
  },
  {
    kicker: '9.6', title: "Budaya global selepas 1900", sub: "satu dunia lagu, skrin dan sukan",
    body: `
      <p class="lede">Perubahan politik, ekonomi, sosial dan teknologi melahirkan bentuk baharu <b>budaya popular dan budaya pengguna</b> yang jangkauannya semakin global. Pengaruh mengalir ke pelbagai arah, bukan sahaja keluar dari Barat.</p>
      <p><b>Skrin.</b> <b>Hollywood</b> memenuhi panggung wayang seluruh dunia sejak 1920-an. Industri filem India yang berpusat di Mumbai (<b>Bollywood</b>) menghasilkan lebih banyak filem cereka daripada mana-mana negara lain dan mempunyai penonton di seluruh Asia, Afrika dan Timur Tengah; <b>Nollywood</b> Nigeria berkembang sejak 1990-an; <b>telenovela</b> Brazil dan Mexico serta <b>anime</b> Jepun ditayangkan ke seluruh dunia.</p>
      <p><b>Muzik.</b> Jaz dan rock tersebar dari Amerika Syarikat; <b>reggae</b> dari Jamaica merentasi dunia bersama Bob Marley pada 1970-an; pop Korea (<b>K-pop</b>), yang disokong oleh kerajaan Korea Selatan, menjadikan “Gangnam Style” video YouTube pertama yang ditonton satu bilion kali (${M.GANGNAM}). Internet dan media sosial, yang digunakan oleh ${val(M.INTERNET, 2024)}% penduduk dunia setakat 2024, membolehkan budaya sesiapa sahaja sampai kepada semua orang.</p>
      <p><b>Sukan.</b> Sukan Olimpik moden bermula di Athens pada 1896; <b>Piala Dunia</b> FIFA bermula di Uruguay pada 1930 dan menjadi acara paling ramai ditonton di muka bumi. Tuan rumahnya menunjukkan bagaimana permainan itu mendunia: Asia buat pertama kali pada ${M.CUPS.find(r => r[1].includes('Japan'))[0]}, Afrika pada ${M.CUPS.find(r => r[1].includes('South Africa'))[0]}, dunia Arab pada ${M.CUPS.find(r => r[1].includes('Qatar'))[0]}. Liga Perdana India (2008) dalam sukan kriket menarik pemain dan wang dari seluruh dunia.</p>
      <table class="data">
        <tr><th>Piala Dunia</th><th>tuan rumah</th></tr>
        ${M.CUPS.filter(([y]) => [1930, 1950, 1970, 1994, 2002, 2010, 2022].includes(y)).map(([y, cs]) => `<tr><td>${y}</td><td>${cupList(cs)}</td></tr>`).join('')}
      </table>
      <p><b>Budaya pengguna.</b> Jenama global (Coca-Cola, McDonald’s, Sony) menjual barangan yang sama di mana-mana, dan bahasa Inggeris menjadi bahasa bersama dalam perniagaan, sains dan internet. Pengkritik bercakap tentang “Amerikanisasi”; namun budaya tempatan menyesuaikan apa yang masuk dan menghantar budayanya sendiri keluar, dan agama turut tersebar: agama Kristian Pentakosta berkembang pesat di Afrika, Amerika Latin dan Asia.</p>
      <p>Rajah: setiap tuan rumah Piala Dunia berputar ${red('red')} pada tahunnya, yang terkini berdiri tinggi; ${blue('blue')} cincin merebak dari tempat budaya popular berasal.</p>`,
    cam: MAP(ST.culture), lit: 'cups', look: {}, scene: 'culture',
    fig: "Budaya menjadi global",
  },
  {
    kicker: '9.7', title: "Penentangan terhadap globalisasi selepas 1900", sub: "siapa menanggung kosnya?",
    body: `
      <p class="lede">Gerakan di seluruh dunia membantah bahawa <b>akibat alam sekitar dan ekonomi</b> daripada integrasi global ditanggung secara tidak adil: oleh orang miskin, pekerja, hutan dan kaum yang kurang suaranya dalam keputusan.</p>
      <p><b>Gerakan alam sekitar.</b> <b>Hari Bumi</b> yang pertama (${ev("Hari Bumi")}) menarik jutaan orang di Amerika Syarikat. <b>Greenpeace</b> bermula pada ${ev("Greenpeace")} apabila aktivis belayar dari Vancouver untuk membantah ujian nuklear AS di Alaska, lalu berkembang menjadi pertubuhan global. Di kaki Banjaran Himalaya di India, penduduk kampung gerakan <b>Chipko</b> (${ev("Chipko")}), ramai antaranya wanita, memeluk pokok untuk menghentikan pembalakan komersial. Di Kenya, <b>Gerakan Tali Pinggang Hijau</b> (${ev("Tali Pinggang Hijau")}) pimpinan <b>Wangari Maathai</b> menggerakkan wanita menanam berpuluh juta pokok menentang penebangan hutan dan kemiskinan; pada 2004 beliau menjadi wanita Afrika pertama memenangi Hadiah Nobel Keamanan.</p>
      <p><b>Bantahan ekonomi.</b> Pada 1 Januari ${ev("NAFTA, Zapatista")}, hari Perjanjian Perdagangan Bebas Amerika Utara (NAFTA) berkuat kuasa, <b>Zapatista</b>, satu gerakan peribumi di Chiapas, Mexico, bangkit menentangnya dan menentang pemansuhan tanah bersama. Di <b>Seattle</b> pada ${ev("Seattle")}, puluhan ribu ahli kesatuan sekerja, aktivis alam sekitar dan pelajar menghalang mesyuarat Pertubuhan Perdagangan Dunia (WTO) daripada dibuka mengikut masa. Forum Sosial Sedunia (Porto Alegre, 2001) menjawab forum pemimpin perniagaan di Davos dengan “dunia lain adalah mungkin.” Selepas kejatuhan ekonomi 2008, <b>Occupy Wall Street</b> (${ev("Occupy")}) membantah ketidaksamaan di bawah slogan “Kami ialah 99%,” dan langkah penjimatan di Greece dan Sepanyol mencetuskan bantahan besar-besaran.</p>
      <p><b>Tindak balas politik.</b> Sebahagian penentangan berbentuk nasionalis: menentang imigresen dan institusi supranasional, seperti apabila Britain mengundi untuk keluar daripada Kesatuan Eropah pada ${ev("Undi Brexit")}.</p>
      <table class="data">
        <tr><th>gerakan</th><th>tahun</th><th>menentang</th></tr>
        ${M.PROTESTS.map(p => `<tr><td>${p.name}</td><td>${p.y}</td><td>${p.what}</td></tr>`).join('')}
      </table>
      <p>Rajah: ${red('red')} pin timbul di tempat gerakan bermula; ${blue('blue')} negara NAFTA dari 1994 dan WTO di Geneva dari 1995; di sebelah peta, penunjuk perasaan mengelilingi pusat konvensyen Seattle.</p>`,
    cam: { target: [ST.resist - 2.2, 0, 0.6], az: 0, el: 62, dist: 104 }, lit: 'protests', look: {}, scene: 'resist',
    fig: "Rintangan",
  },
  {
    kicker: '9.8', title: "Institusi yang berkembang dalam dunia yang mengglobal", sub: "PBB, blok perdagangan dan NGO",
    body: `
      <p class="lede">Pertubuhan antarabangsa baharu dibentuk dengan matlamat yang dinyatakan untuk menjaga keamanan dan memudahkan kerjasama. Institusi ekonomi, syarikat multinasional dan perjanjian perdagangan serantau menyebarkan prinsip ekonomi pasaran bebas. Pertubuhan kemanusiaan menangani krisis di seluruh dunia.</p>
      <p><b>Pertubuhan Bangsa-Bangsa Bersatu</b> (PBB) ditubuhkan pada ${ev("Pertubuhan Bangsa-Bangsa Bersatu")}, selepas kegagalan Liga Bangsa-Bangsa, oleh ${val(M.UNGROW, 1945)} negara. Semua ahli duduk dalam <b>Perhimpunan Agung</b>; <b>Majlis Keselamatan</b> boleh membenarkan penggunaan kekerasan, dan lima ahli tetapnya (Amerika Syarikat, Kesatuan Soviet yang kini Rusia, Britain, Perancis dan China) masing-masing memegang kuasa veto, yang kerap melumpuhkannya semasa Perang Dingin. Pasukan pengaman PBB dikerahkan sejak 1956 (Suez). Agensi khusus bekerja dalam bidang kesihatan (WHO, ${ev("hak asasi manusia")}), kanak-kanak (UNICEF, 1946), pendidikan dan budaya (UNESCO). Apabila tanah jajahan merdeka, keahlian bertambah kepada ${val(M.UNGROW, 1960)} pada 1960 dan ${val(M.UNGROW, 2011)} pada 2011.</p>
      <table class="data">
        <tr><th>tahun</th>${[1945, 1960, 1975, 1992, 2011].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>ahli PBB</td>${[1945, 1960, 1975, 1992, 2011].map(y => `<td>${val(M.UNGROW, y)}</td>`).join('')}</tr>
      </table>
      <p><b>Institusi ekonomi.</b> Persidangan Bretton Woods (${ev("Bretton Woods")}) menubuhkan <b>Tabung Kewangan Antarabangsa</b> (IMF) dan <b>Bank Dunia</b>; <b>GATT</b> (${ev('GATT')}) mengurangkan tarif pusingan demi pusingan dan menjadi <b>Pertubuhan Perdagangan Dunia</b> pada ${ev('WTO')}. Pinjaman mereka sering disertakan syarat untuk mengurangkan perbelanjaan, memprivatkan dan membuka pasaran, yang dipersalahkan oleh pengkritik sebagai punca kesusahan.</p>
      <p><b>Blok serantau.</b> Masyarakat Ekonomi Eropah (${ev("Perjanjian Rom")}) menjadi <b>Kesatuan Eropah</b> (${ev("Kesatuan Eropah")}), dengan euro dari 1999; <b>ASEAN</b> (${ev('ASEAN')}) menghimpunkan Asia Tenggara; Pertubuhan Perpaduan Afrika (1963) menjadi Kesatuan Afrika (2002); Mercosur (1991) menghimpunkan ekonomi Amerika Selatan; dan <b>NAFTA</b> (${ev("NAFTA, Zapatista")}) menghubungkan Amerika Syarikat, Kanada dan Mexico (digantikan oleh USMCA pada 2020).</p>
      <p><b>Syarikat multinasional</b> seperti ${M.MNC.map(m => `${m.name} (${m.home})`).join(', ')} menjadi pesaing negara dari segi kekayaan, mengeluar dan menjual di berpuluh-puluh negara.</p>
      <p><b>Pertubuhan kemanusiaan</b>, kerajaan dan bukan kerajaan (NGO): Palang Merah (1863), UNICEF, Amnesty International (1961), Médecins Sans Frontières (Doktor Tanpa Sempadan, 1971) dan WHO, yang mengetuai kempen yang menamatkan penyakit cacar.</p>
      <p>Rajah: setiap negara berputar ${red('red')} pada tahun ia menyertai PBB (negara hari ini, mengikut tarikh PBB), dan kiraan terbina pada kertas graf di belakang.</p>`,
    cam: { target: [ST.inst + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'unmap', look: {}, scene: 'inst',
    fig: "Pertubuhan Bangsa-Bangsa Bersatu berkembang",
  },
  {
    kicker: '9.9', title: "Kesinambungan dan perubahan dalam dunia yang mengglobal", sub: "setakat mana sains dan teknologi mengubah segalanya?",
    body: `
      <p class="lede">Menerangkan kesinambungan dan perubahan bermaksud menyatakan apa yang berubah, apa yang kekal sama, dan mengapa. Bagi tempoh 1900 hingga kini, persoalannya ialah setakat mana sains, teknologi dan ekonomi global mengubah kehidupan manusia, dan sejauh mana ia dirasai secara sama rata.</p>
      <table class="data">
        <tr><th></th><th>perubahan</th><th>kesinambungan</th></tr>
        <tr><td>jarak</td><td>radio, penerbangan, kontena, internet: barangan dan idea merentasi dunia dalam beberapa jam</td><td>akses tidak sama rata: ${(100 - val(M.INTERNET, 2024)).toFixed(0)}% penduduk tiada akses internet setakat 2024</td></tr>
        <tr><td>kesihatan</td><td>jangka hayat ${val(M.LIFE, 1900).toFixed(0)} → ${val(M.LIFE, 2023).toFixed(0)} tahun; cacar dihapuskan</td><td>malaria, tuberkulosis dan taun masih membunuh golongan miskin; wabak baharu tersebar melalui laluan baharu</td></tr>
        <tr><td>alam sekitar</td><td>CO₂ di udara ${Math.round(val(M.PPM, 1900))} → ${Math.round(val(M.PPM, 2024))} ppm; pemanasan global</td><td>ekonomi masih kebanyakannya bergantung pada bahan api fosil</td></tr>
        <tr><td>ekonomi</td><td>perdagangan ${val(M.TRADE, 1945)}% → ${val(M.TRADE, 2024)}% daripada output sejak 1945; pembuatan berpindah ke Asia; ekonomi berasaskan pengetahuan</td><td>ketidaksamaan antara dan dalam negara; zaman kemakmuran dan kejatuhan</td></tr>
        <tr><td>masyarakat</td><td>hak mengundi sejagat, hak sivil, wanita dalam pendidikan dan pekerjaan</td><td>diskriminasi mengikut kaum, jantina, kelas dan agama berterusan</td></tr>
        <tr><td>pentadbiran</td><td>PBB, WTO, EU, NGO</td><td>negara berdaulat masih membuat keputusan; veto dan nasionalisme menghadkan kerjasama</td></tr>
      </table>
      <p><b>Perubahan.</b> Tiada abad terdahulu yang mengubah kehidupan harian sebegitu banyak untuk begitu ramai orang. Penduduk bertambah lima kali ganda, kebanyakan orang berpindah ke bandar, dan barangan, wang, manusia, imej dan penyakit bergerak lebih pantas daripada sebelumnya. Teknologi ialah enjinnya: elektrik, minyak, antibiotik, vaksin, tanaman hasil tinggi, kontena, komputer.</p>
      <p><b>Kesinambungan.</b> Keuntungannya tidak sekata: golongan termiskin masih kekurangan air bersih dan ubat asas, dan kos berupa pencemaran, penebangan hutan dan perubahan iklim paling teruk menimpa mereka yang paling kurang beroleh manfaat. Globalisasi sendiri bukan perkara baharu (Jalan Sutera, Lautan Hindi, Pertukaran Columbus), dan ia pernah berundur sekali: perdagangan sebagai bahagian output merosot antara 1913 dengan 1945. Setiap hubungan baharu menghadapi tentangan, seperti sebelum ini.</p>
      <p><b>Sebab.</b> Mengapa begitu banyak perubahan sekarang? Tenaga murah, sains yang teratur dalam universiti dan syarikat, negara yang melabur dalam penyelidikan semasa perang dunia dan Perang Dingin, serta pasaran yang memberi ganjaran kepada inovasi.</p>
      <p>Rajah ialah tempoh ini pada satu jalur: setiap peristiwa muncul apabila tahun itu tiba. Di atas jalur, ${red('red')}, teknologi dan ekonomi, dan warna hitam bagi gerakan yang menentang; di bawah, ${blue('blue')} institusi dan hak serta kelabu penyakit dan alam sekitar. Palang-palang itu ialah perang dunia, Kemelesetan Besar, Perang Dingin dan kemuncak dekolonisasi.</p>`,
    cam: { target: [ST.time - 0.5, 0.6, 0], az: 0, el: 12, dist: 80 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Tempoh itu pada satu jalur",
  },
];

const linkNow = s => { const y = M.coverYear(s.c); let k = null; for (const l of M.LINKS) if (l.y <= y) k = l; return [y, k]; };
const crossFacts = r => () => [['year', `${r.y}`], ['crossing', `kira-kira ${r.h} jam`], ["perjalanan sementara kapal laut membuat satu", `${r.n}`]];

export const PLATES = {
  links: { text: "Hubungan yang mengecilkan dunia, setiap satu dilukis dari tahun ia dibuka: radio, penerbangan tanpa henti yang pertama, kabel telefon, jet, kapal kontena, laluan kontena Asia–Eropah dan Web.", facts: s => { const [y, k] = linkNow(s); return [['year', `${Math.floor(y)}`], ['latest', k ? `${k.name}, ${k.y}` : '—'], ['route', k ? k.who : '—']]; } },
  people: { text: "Penduduk dunia, satu cakera bagi setiap bilion (PBB; Our World in Data). Bilion kedua dicapai pada 1927, bilion kelapan pada 2022.", facts: s => { const y = M.coverYear(s.c); return [['year', `${Math.floor(y)}`], ['people', `${M.at(M.POP, y).toFixed(2)} billion`]]; } },
  shores: { text: "Atlantik Utara, pelayaran merentasi lautan paling sibuk pada abad itu: New York ke Eropah, kira-kira 5,600 km.", facts: () => [] },
  ...Object.fromEntries(M.CROSS.map(r => [r.key, { text: `${r.who} (${r.y}), ${r.name}: cara tetap tercepat untuk menyeberang pada zamannya, kira-kira ${r.h} jam.`, facts: crossFacts(r) }])),
  signal: { text: "Isyarat radio: isyarat Marconi, dari Cornwall ke Newfoundland pada 1901. Radio, kabel telefon, satelit dan internet menghantar mesej merentasi lautan hampir serta-merta.", facts: () => [['first', `${ev("Marconi")}`], ["kabel telefon", `${M.LINKS.find(l => l.key === 'cable').y}`], ["Web", `${ev("Web")}`]] },
  yield: { text: "Hasil bijirin dunia, tan sehektar (FAO): benih hasil tinggi, baja, racun perosak dan pengairan, iaitu Revolusi Hijau, menjadikannya lebih daripada tiga kali ganda.", facts: s => { const y = M.yieldYear(s.c); return [['year', `${Math.floor(y)}`], ['yield', `${M.at(M.YIELD, y).toFixed(2)} t/ha`], ['1961', `${M.val(M.YIELD, 1961)} t/ha`]]; } },
  life: { text: "Jangka hayat dunia semasa lahir (Our World in Data: Riley sebelum 1950, PBB selepas itu). Penurunan pada 1960 ialah kebuluran akibat Lompatan Jauh ke Hadapan di China; pada 2021, COVID-19.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["jangka hayat", `${M.at(M.LIFE, y).toFixed(1)} years`]]; } },
  child: { text: "Peratusan kanak-kanak yang meninggal sebelum ulang tahun kelima, dunia (Gapminder; UN IGME). Lonjakan pada 1918 ialah pandemik influenza.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["meninggal sebelum umur lima tahun", `${M.at(M.CHILD, y).toFixed(1)}%`]]; } },
  threats: { text: "Wabak: influenza pada 1918, HIV/AIDS dari 1981, Ebola di Afrika Barat dari 2014, COVID-19 dari 2020.", facts: () => M.HEALTH.filter(h => h.pal === 'red').map(h => [`${h.name}`, h.what]) },
  cures: { text: "Penawar: penisilin, vaksin polio, dan kempen yang menghapuskan cacar.", facts: () => M.HEALTH.filter(h => h.pal === 'blue').map(h => [`${h.name}, ${h.y}`, h.what]) },
  emissions: { text: "Karbon dioksida daripada bahan api fosil dan industri, bilion tan setahun (Global Carbon Budget, melalui Our World in Data). Penurunan pada 2020 ialah akibat pandemik.", facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ['emitted', `${M.at(M.CO2, y).toFixed(1)} bilion t`]]; } },
  ppm: { text: `Karbon dioksida di atmosfera, bahagian per juta: teras ais, kemudian ukuran langsung. Kira-kira ${M.PREIND} sebelum perindustrian (garisan gelap).`, facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ["di udara", `${Math.round(M.at(M.PPM, y))} ppm`], ["pemanasan pada 2024", `kira-kira ${M.WARM.c} °C`]]; } },
  factory: { text: "Industri membakar arang batu, minyak dan gas: asapnya menebal selaras dengan pelepasan tahun itu.", facts: s => [["bahagian daripada kadar 2024", `${Math.round(100 * M.at(M.CO2, M.envYear(s.c)) / M.val(M.CO2, 2024))}%`]] },
  trade: { text: "Perdagangan dunia, eksport campur import sebagai bahagian output dunia (Klasing dan Milionis hingga 1945; Penn World Table; Bank Dunia dari 1970). Puncak pertama pada 1913, kejatuhan hingga 1945, kemudian kenaikan panjang hingga 2008.", facts: s => { const y = M.econYear(s.c); return [['year', `${Math.floor(y)}`], ['trade', `${M.at(M.TRADE, y).toFixed(0)}% daripada output`], ['1913 · 1945 · 2008', `${M.val(M.TRADE, 1913)} · ${M.val(M.TRADE, 1945)} · ${M.val(M.TRADE, 2008)}%`]]; } },
  liberal: { text: "Kerajaan yang beralih kepada pasaran: pemotongan cukai, penyahkawalseliaan, pemprivatan, perdagangan dan pelaburan terbuka.", facts: () => M.LIBERAL.map(r => [`${r.country === 'USA' ? "Amerika Syarikat" : r.country} ${r.y}`, r.who]) },
  makers: { text: "Kilang eksport Asia: Korea Selatan dan Taiwan dari 1960-an, kemudian Asia Tenggara, pengeluar pakaian Bangladesh dan, selepas 1978, China (tarikh ialah dekad kasar).", facts: () => [['first', "Korea Selatan, Taiwan, Hong Kong, Singapura"], ['then', "Malaysia, Thailand, Indonesia, Bangladesh, Vietnam, China"]] },
  suffrage: { text: "Negara yang mempunyai hak mengundi sejagat bagi lelaki dan wanita, masing-masing dari tahun pertamanya (Lexical Index of Electoral Democracy, melalui Our World in Data). Negara yang kemudian kehilangannya kekal dengan tarikh pertamanya.", facts: s => { const y = M.sufYear(s.c); return [['year', `${Math.floor(y)}`], ['countries', `${M.sufCount(y)} of ${nUN}`], ['first', `New Zealand ${M.SUFFRAGE['New Zealand']}`]]; } },
  never: { text: "Negara tanpa hak mengundi sejagat, setakat 2024: Arab Saudi, Qatar dan Emiriah Arab Bersatu (sebahagiannya mengadakan pilihan raya tempatan atau penasihat yang terhad).", facts: () => M.NEVER.map(c => [c, "tiada hak mengundi sejagat"]) },
  udhr: { text: "Perisytiharan Sejagat Hak Asasi Manusia, diluluskan oleh Perhimpunan Agung PBB di Palais de Chaillot, Paris, pada 10 Disember 1948.", facts: () => [['adopted', "10 Disember 1948"], ['votes', "48 menyokong, tiada yang menentang, 8 berkecuali"]] },
  cups: { text: "Tuan rumah Piala Dunia FIFA, 1930–2022: yang terkini diangkat tinggi. Eropah dan Amerika menjadi tuan rumah setiap kali sehingga Asia pada 2002.", facts: s => { const k = M.cupNow(M.cupYear(s.c)); return [['latest', k ? `${k[0]}: ${M.CUP_HOST[k[0]] || cupList(k[1])}` : '—'], ['first', "Uruguay 1930"]]; } },
  sources: { text: "Tempat budaya popular tersebar: Hollywood, Bollywood di Mumbai, reggae di Kingston, anime Jepun, telenovela Brazil, K-pop di Seoul. Setiap cincin ialah jangkauannya yang merebak.", facts: () => M.SOURCES.map(p => [`${p.name}, ${p.y}`, p.what]) },
  protests: { text: "Gerakan menentang kos integrasi global, alam sekitar dan ekonomi, setiap pin timbul pada tahunnya.", facts: s => { const y = M.resYear(s.c); return M.PROTESTS.filter(p => p.y <= y).map(p => [`${p.name} ${p.y}`, p.what]); } },
  nafta: { text: "Apa yang dibantah: Perjanjian Perdagangan Bebas Amerika Utara (1994) dan Pertubuhan Perdagangan Dunia (1995), di Geneva.", facts: () => [['NAFTA', `${ev("NAFTA, Zapatista")}–2020`], ['WTO', `${ev('WTO')}`]] },
  seattle: { text: `Seattle, 30 November ${M.SEATTLE.y}: penunjuk perasaan (anggaran hampir ${n(M.SEATTLE.crowd)}) menghalang perwakilan daripada sampai ke mesyuarat WTO; polis menggunakan gas pemedih mata.`, facts: () => [['crowd', `about ${n(M.SEATTLE.crowd)}`], ['against', "WTO"]] },
  unmap: { text: "Negara hari ini, masing-masing dari tahun yang diberikan PBB bagi keahliannya. Kebanyakan Afrika menyertai sekitar 1960, bekas republik Soviet pada 1991–1992.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  members: { text: "Keahlian PBB mengikut tahun (kiraan PBB sendiri): 51 pengasas pada 1945, 99 pada 1960, 193 sejak Sudan Selatan menyertai pada 2011.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  timeline: { text: "Tempoh ini pada satu jalur, 1895–2030. Di atas: merah teknologi dan ekonomi, hitam penentangan. Di bawah: biru institusi dan hak, kelabu penyakit dan alam sekitar.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.floor(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
