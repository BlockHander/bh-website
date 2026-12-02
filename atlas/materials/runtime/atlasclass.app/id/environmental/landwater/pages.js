// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const frac = M.frac;
const pct = x => `${Math.round(x * 100)}%`;
const H = M.HERD, FT = M.FOOT, FI = M.FISH, Y = M.YLD, I = M.IPM, R = M.RESIST, G = M.GH;
const NEED = 1000;   // m³ of water a field's roots must get, for the irrigation example
const y0 = M.YIELD[0], yN = M.YIELD[M.YIELD.length - 1];
const [beef, , poultry, tofu] = M.PROTEIN;   // by position: the food names are translated
const wellTable = h => M.table(G.well, h);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Penggunaan lahan dan air", sub: "pertanian, perikanan, pertambangan, kota, dan keberlanjutan",
    body: `
      <p class="lede">Manusia mengubah lahan dan air menjadi pangan, kayu, logam, dan tempat tinggal. Unit ini bertanya apa harga dari setiap pemakaian itu, dan bagaimana mengambil yang kita butuhkan tanpa menghabiskannya.</p>
      <p>Gambar ini mengukur seluruh pemakaian sekaligus. <b>Jejak ekologis</b> umat manusia sekitar ${FT.per} hektare global lahan dan air produktif per orang, sedangkan Bumi memperbarui sekitar ${FT.bio}: kita memakai apa yang akan diperbarui oleh ${F(M.EARTHS, 1)} Bumi. Bagian terbesar, sekitar ${pct(FT.carbon)}, adalah hutan yang dibutuhkan untuk menyerap karbon dioksida kita (merah).</p>
      <p>Halaman-halamannya berjalan pemakaian demi pemakaian: sumber daya yang dipakai bersama tanpa aturan (5.1), hutan yang ditebang (5.2), pertanian (5.3 sampai 5.7: Revolusi Hijau, pengolahan tanah dan pupuk, irigasi, pengendalian hama, daging), perikanan (5.8), pertambangan (5.9), dan kota (5.10).</p>
      <p>Lalu datang ukuran-ukurannya, jejak dan hasil lestari (5.11, 5.12), dan pemulihannya: limpasan perkotaan yang lebih sedikit, pengendalian hama terpadu, pertanian berkelanjutan, akuakultur, dan kehutanan berkelanjutan (5.13 sampai 5.17).</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: 18, el: 12, dist: 38 }, lit: 'carbon', look: {}, scene: 'foot',
    fig: "Jejak ekologis",
  },
  {
    kicker: '5.1', title: "Tragedi milik bersama", sub: "sumber daya bersama, dipakai tiap orang demi keuntungan pribadi",
    body: `
      <p class="lede"><b>Tragedi milik bersama</b> menyatakan bahwa individu akan memakai sumber daya bersama demi kepentingan dirinya sendiri, bukan demi kebaikan bersama, sehingga menghabiskannya.</p>
      <p><b>Milik bersama</b> (commons) adalah sumber daya yang tidak dimiliki siapa pun dan dapat dipakai siapa saja: padang rumput bersama, ikan di laut lepas, air tanah di bawah banyak ladang, udara. Setiap pemakai mendapat seluruh manfaat dari mengambil lebih banyak, tetapi hanya menanggung sebagian kerusakannya, yang jatuh pada semua orang.</p>
      <p><b>Gambar</b> (padang rumput hipotetis). ${H.herders} penggembala berbagi padang itu. Dengan <i>n</i> sapi merumput, masing-masing menghasilkan ${H.v0}(1 − <i>n</i>/${H.max}) liter susu per hari, karena mereka berbagi rumput. Padang rumput secara keseluruhan menghasilkan susu terbanyak, ${k(M.total(M.BEST))} L per hari, dengan ${M.BEST} sapi: puncak kurvanya.</p>
      <p><b>Mengapa jumlahnya melampaui ${M.BEST}.</b> Dengan ${M.EX_N} sapi, setiap penggembala memiliki ${M.EX_N / H.herders}. Jika salah seorang menambah seekor sapi, ia mendapat seluruh susunya, tetapi masing-masing dari ${M.EX_N / H.herders} sapinya kini menghasilkan ${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)} L lebih sedikit:</p>
      <div class="eq">${tex(String.raw`\text{gain} = ${F(M.perCow(M.EX_N + 1), 1)} - ${M.EX_N / H.herders}(${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)}) = ${F(M.gainToHerder(M.EX_N), 1)}\ \text{L}`)}</div>
      <p>Sapi-sapi lain yang berjumlah ${M.EX_N - M.EX_N / H.herders} kehilangan ${F((M.EX_N - M.EX_N / H.herders) * (M.perCow(M.EX_N) - M.perCow(M.EX_N + 1)), 0)} L bersama-sama, sehingga padang rumput secara keseluruhan kehilangan ${F(-M.changeToAll(M.EX_N), 1)} L per hari. Setiap penggembala berpikir sama, dan menambah sapi tetap menguntungkan sampai ada ${M.STOP}, jauh melampaui ${M.BEST}, dengan rumput yang habis dimakan (sapi merah adalah yang melampaui jumlah terbaik).</p>
      <p><b>Milik bersama di dunia nyata.</b> Penggembalaan berlebih di lahan bersama, penangkapan ikan berlebih, dan pencemaran udara dan air: pencemar menikmati penghematan sementara semua orang menanggung kerugian. Pemulihannya mencakup regulasi (kuota, izin), kepemilikan pribadi atau komunitas, dan para pemakai yang menyepakati aturan dan saling mengawasi, seperti yang ditemukan Elinor Ostrom dilakukan banyak komunitas.</p>`,
    cam: { target: [ST.commons + 0.8, -0.4, 0], az: 8, el: 18, dist: 38 }, lit: 'extra', look: {}, scene: 'commons',
    fig: "Padang rumput bersama",
  },
  {
    kicker: '5.2', title: "Penebangan habis", sub: "setiap pohon dalam satu petak, ditebang sekaligus",
    body: `
      <p class="lede"><b>Penebangan habis</b> menghilangkan semua pohon dari suatu area sekaligus. Ini cara termurah dan tercepat memanen kayu, sehingga bisa menguntungkan secara ekonomi, tetapi merugikan lahan dan air di sekitarnya.</p>
      <p><b>Erosi tanah.</b> Akar tidak lagi menahan tanah, dan tidak ada tajuk atau serasah yang meredam hujan. Tanah terbawa ke sungai, tempat sedimen mengeruhkan air dan menyesaki telur ikan.</p>
      <p><b>Tanah dan sungai yang lebih hangat.</b> Tanpa naungan, sinar matahari langsung mencapai tanah dan air. Air yang lebih hangat menampung lebih sedikit oksigen terlarut.</p>
      <p><b>Banjir.</b> Pohon menyerap air dan mentranspirasikannya, dan tanah hutan meresapkannya. Tanpa pohon, lebih banyak hujan mengalir di permukaan, lebih cepat, sehingga sungai naik lebih tinggi setelah badai. Hara pun tercuci: ketika eksperimen Hubbard Brook di New Hampshire membuka satu daerah aliran sungai kecil pada 1960-an, sungainya membawa air dan nitrat jauh lebih banyak daripada daerah aliran sungai yang tidak ditebang di sebelahnya.</p>
      <p><b>Karbon dan udara bersih.</b> Hutan menyerap polutan dan menyimpan karbon. Menebang dan membakar pohon melepaskan karbonnya sebagai CO<sub>2</sub>, yang menambah perubahan iklim.</p>
      <p><b>Gambar.</b> Lereng bukit dengan ${M.N_TREES} pohon; satu petak berisi ${M.N_CUT} ditebang. Saat hujan, tanah petak gundul itu (merah) terbawa ke sungai, sementara hutan di sampingnya bertahan. Lalu petak itu tumbuh kembali, yang di hutan sungguhan memakan waktu puluhan tahun.</p>`,
    cam: { target: [ST.clear, 0, 0.6], az: 4, el: 30, dist: 31 }, lit: 'erosion', look: {}, scene: 'clear',
    fig: "Lereng bukit yang ditebang habis saat hujan",
  },
  {
    kicker: '5.3', title: "Revolusi Hijau", sub: "lebih banyak biji-bijian dari setiap hektare",
    body: `
      <p class="lede"><b>Revolusi Hijau</b> adalah peralihan ke metode pertanian baru, sejak pertengahan abad ke-20, untuk meningkatkan produksi pangan. Cara ini berhasil, dengan hasil positif maupun negatif.</p>
      <p><b>Metodenya.</b> Varietas berhasil tinggi, seperti gandum bertangkai pendek Norman Borlaug, yang pertama ditanam di Meksiko lalu di India dan Pakistan, yang menyalurkan lebih banyak bagian tiap tanaman ke biji; kemudian tanaman rekayasa genetika (GMO). Pupuk sintetis, irigasi, dan pestisida untuk memberi makan, mengairi, dan melindunginya. Serta <b>mekanisasi</b>: traktor dan mesin pemanen sebagai pengganti manusia dan hewan.</p>
      <table class="data">
        <tr><th>tahun</th>${M.YIELD.map(([yr]) => `<td>${yr}</td>`).join('')}</tr>
        <tr><th>hasil serealia dunia (t/ha)</th>${M.YIELD.map(([, v]) => `<td>${F(v, 2)}</td>`).join('')}</tr>
      </table>
      <p>Hasil serealia dunia naik dari sekitar ${F(y0[1], 2)} ton per hektare pada ${y0[0]} menjadi sekitar ${F(yN[1], 2)} pada ${yN[0]}, ${F(M.YIELD_X, 0)} kali lipat, sementara area yang ditanami bertambah jauh lebih sedikit (angka perkiraan, dari FAO).</p>
      <p><b>Positif.</b> Lebih banyak pangan dari lahan yang sama, sehingga lebih sedikit hutan dan padang rumput yang harus dibuka, dan mekanisasi meningkatkan keuntungan dan efisiensi pertanian.</p>
      <p><b>Negatif.</b> Mesin berjalan dengan bahan bakar fosil, dan pupuk nitrogen sintetis dibuat dengan gas alam, sehingga pertanian jadi bergantung pada keduanya. Limpasan pupuk menyebabkan eutrofikasi; irigasi menguras akuifer dan dapat membuat tanah asin; hama berevolusi menjadi kebal pestisida. Ladang yang ditanami satu varietas berhasil tinggi (<b>monokultur</b>) kehilangan keanekaragaman genetik, sehingga satu penyakit dapat menyapu seluruhnya.</p>`,
    cam: { target: [ST.green - 0.3, 0.2, 0], az: -4, el: 8, dist: 34 }, lit: 'cereal', look: {}, scene: 'green',
    fig: "Hasil serealia dunia",
  },
  {
    kicker: '5.4', title: "Dampak praktik pertanian", sub: "pengolahan tanah, tebang-bakar, dan pupuk",
    body: `
      <p class="lede">Beberapa praktik pertanian yang umum merusak lahan yang menjadi tumpuannya: pengolahan tanah, pertanian tebang-bakar, dan pemakaian pupuk berlebihan.</p>
      <p><b>Pengolahan tanah</b> mencampur dan membalik tanah untuk mengubur gulma dan menyiapkan bedengan benih. Pengolahan ini membuat tanah gembur dan gundul, sehingga meningkatkan erosi tanah lapisan atas dan hilangnya bahan organiknya, serta menambah debu (partikulat) ke udara. Pada gambar, hujan yang sama membawa jauh lebih banyak tanah (merah) dari ladang yang diolah daripada dari ladang tanpa olah tanah, tempat sisa tanaman tahun lalu menutupi tanah.</p>
      <p><b>Pertanian tebang-bakar</b> menebang dan membakar hutan untuk membuka lahan bagi tanaman. Abunya menyuburkan tanah, tetapi hanya beberapa tahun; lalu petani berpindah dan membuka lahan lagi. Pembakaran melepaskan CO<sub>2</sub> dan gas rumah kaca lain serta menghancurkan habitat.</p>
      <p><b>Pupuk.</b> Pupuk <b>sintetis</b> menyediakan nitrogen, fosfor, dan kalium dalam bentuk yang dapat langsung diserap tumbuhan, tetapi tanpa bahan organik. Pupuk <b>organik</b> seperti pupuk kandang dan kompos menambah bahan organik dan melepaskan haranya perlahan. Apa pun yang tidak diserap tanaman dapat meninggalkan ladang.</p>
      <p><b>Gambar.</b> ${M.FERT.applied} kg nitrogen per hektare ditebarkan (ladang hipotetis); tanaman menyerap sekitar separuhnya, ${M.N_UPTAKE} kg (hitam). Nitrat sangat mudah larut dan tidak ditahan partikel tanah, sehingga sebagian besar dari ${M.N_LOST} kg sisanya tercuci ke air tanah atau terbawa limpasan (merah), tempat nitrat dapat mencemari air minum dan menyebabkan eutrofikasi. Fosfat menempel pada partikel tanah, sehingga ikut pergi bersama tanah yang terkikis.</p>`,
    cam: { target: [ST.till, -0.6, 0], az: 8, el: 24, dist: 29 }, lit: 'soilloss', look: {}, scene: 'till',
    fig: "Ladang yang diolah dan tidak diolah",
  },
  {
    kicker: '5.5', title: "Metode irigasi", sub: "sekitar 70% air tawar yang dipakai manusia digunakan untuk pertanian",
    body: `
      <p class="lede">Pada skala global, sekitar ${pct(M.AG_SHARE)} konsumsi air tawar manusia dipakai untuk pertanian, terutama untuk mengairi tanaman. Cara air sampai ke ladang menentukan seberapa banyak yang terbuang.</p>
      <table class="data">
        <tr><th>metode</th><th>cara</th><th>hilang karena penguapan dan limpasan</th></tr>
        ${M.IRRIG.map(m => `<tr><td>${m.name}</td><td>${m.how}</td><td>sekitar ${pct(m.lost)}</td></tr>`).join('')}
      </table>
      <p>Irigasi <b>alur</b> murah tetapi kehilangan sekitar sepertiga airnya. Irigasi <b>genangan</b> dapat membuat tanah tergenang. Sistem <b>semprot</b> kehilangan lebih sedikit, tetapi biayanya lebih tinggi dan butuh energi untuk memompa. Irigasi <b>tetes</b> paling efisien, tetapi biayanya membuatnya kurang banyak dipakai.</p>
      <p><b>Contoh.</b> Akar ladang membutuhkan ${k(NEED)} m³ air. Petani harus memberikan ${k(NEED)}/(1 − bagian yang hilang): ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${k(Math.round(NEED / (1 - m.lost)))} m³`).join(', ')}.</p>
      <p><b>Penggenangan</b>: terlalu banyak air merendam ladang, muka air tanah naik, dan akar, yang kekurangan udara, tidak dapat menyerap air. <b>Salinisasi</b>: air irigasi membawa garam terlarut, dan ketika menguap, garamnya tertinggal; selama bertahun-tahun tanah menjadi beracun bagi tumbuhan. Irigasi tetes, dan membilas tanah dengan air tawar, dapat mencegahnya.</p>
      <p><b>Akuifer</b> dapat terkuras parah ketika dipompa untuk irigasi lebih cepat daripada terisi kembali, seperti yang terjadi pada Akuifer Ogallala di bawah Great Plains AS.</p>`,
    cam: { target: [ST.irrig, 0.1, 0], az: 0, el: 24, dist: 35 }, lit: 'drip', look: {}, scene: 'irrig',
    fig: "Empat cara mengairi",
  },
  {
    kicker: '5.6', title: "Metode pengendalian hama", sub: "pestisida, resistansi, dan tanaman rekayasa",
    body: `
      <p class="lede">Pengendalian hama mengurangi kerusakan tanaman oleh hama dan meningkatkan hasil panen. Alat umumnya adalah bahan kimia: herbisida, fungisida, rodentisida, dan insektisida, yang bersama-sama disebut pestisida.</p>
      <p><b>Resistansi.</b> Pestisida adalah agen seleksi yang kuat. Segelintir individu dalam populasi hama membawa sifat menurun yang membuatnya bertahan. Mereka hidup, berbiak, dan mewariskan sifat itu, sehingga setelah beberapa generasi pestisida hampir tidak berfungsi. (Karena manusia yang memberlakukan seleksi, ini bentuk seleksi buatan.) Petani lalu menyemprot lebih banyak, atau beralih ke bahan kimia baru.</p>
      <p><b>Gambar</b> (hipotetis). ${pct(R.p0)} serangga awalnya kebal. Setiap penyemprotan membunuh ${pct(1 - R.sS)} serangga yang rentan tetapi hanya ${pct(1 - R.sR)} yang kebal, dan yang selamat berbiak kembali hingga jumlah semula. Bagian yang kebal setelah penyemprotan adalah</p>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}\,p}{${R.sR}\,p + ${R.sS}(1-p)}`)}</div>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}(${R.p0})}{${R.sR}(${R.p0}) + ${R.sS}(${1 - R.p0})} = ${F(M.pGen(1), 3)}`)}</div>
      <p>sehingga naik dari ${pct(R.p0)} menjadi ${F(100 * M.pGen(1), 0)}%, ${F(100 * M.pGen(2), 0)}%, dan ${F(100 * M.pGen(3), 0)}% dalam tiga generasi.</p>
      <p><b>Kerugian di luar hama.</b> Pestisida dapat membunuh spesies nontarget, seperti penyerbuk dan pemangsa yang memakan hama, dan dapat terbawa limpasan ke dalam air.</p>
      <p><b>Tanaman rekayasa genetika</b> dapat dibuat lebih tahan hama dan penyakit: jagung dan kapas Bt membuat protein yang beracun bagi serangga tertentu, dan tanaman toleran herbisida bertahan dari penyemprotan yang membunuh gulma. Namun menanam varietas rekayasa yang sama di mana-mana mengurangi keanekaragaman genetik tanaman, dan pemakaian satu herbisida secara berlebihan telah menyeleksi gulma yang kebal.</p>`,
    cam: { target: [ST.pests + 1, -0.4, 0], az: 4, el: 16, dist: 34 }, lit: 'resistant', look: {}, scene: 'pests',
    fig: "Seleksi untuk resistansi",
  },
  {
    kicker: '5.7', title: "Metode produksi daging", sub: "kandang penggemukan dan CAFO, penggembalaan bergilir dan penggembalaan bebas",
    body: `
      <p class="lede">Daging diproduksi di kandang penggemukan dan <b>operasi pemberian pakan hewan terkonsentrasi (CAFO)</b>, serta dalam sistem berbasis padang rumput seperti <b>penggembalaan bergilir</b> dan <b>penggembalaan bebas</b>.</p>
      <p><b>CAFO</b> mengurung hewan di ruang sempit dan memberinya pakan berbasis biji-bijian dan kedelai. Sistem ini bisa lebih efisien secara ekonomi, yang menurunkan biaya bagi konsumen. Tetapi sistem ini memusatkan kotoran: kotoran CAFO dapat mencemari perairan di dekatnya jika tidak dikelola dengan baik. Dan pemakaian antibiotik secara rutin di CAFO dapat menambah risiko global resistansi antibiotik.</p>
      <p>Sistem <b>umbaran bebas atau berbasis padang rumput</b> membiarkan hewan makan rumput atau pakan hijauan sepanjang sebagian besar hidupnya. Kotorannya mengantarkan hara ke tanah padang rumput, tetapi limpasan dan erosi tetap menjadi risiko jika hewan dipelihara dengan kepadatan tinggi. Penggembalaan bergilir dapat membuat sistem ini lebih berkelanjutan. Sistem ini membutuhkan lebih banyak lahan, yang menaikkan biaya bagi konsumen, dan tidak semua sistem umbaran bebas bebas antibiotik.</p>
      <p><b>Daging dan sumber daya.</b> Produksi daging membutuhkan lebih banyak lahan, air, dan energi per gram protein daripada pangan nabati, dan menambah pencemaran hara serta gas rumah kaca seperti metana (dari pencernaan ruminansia dan dari kotoran). Dampaknya beragam menurut jenis ternak dan praktik yang dipakai:</p>
      <table class="data">
        <tr><th>per 100 g protein</th><th>lahan (m²)</th><th>gas rumah kaca (kg CO<sub>2</sub>-eq)</th></tr>
        ${M.PROTEIN.map(p => `<tr><td>${p.food}</td><td>${p.land}</td><td>${p.ghg}</td></tr>`).join('')}
      </table>
      <p>(Median global, Poore dan Nemecek, 2018.) Daging sapi dari kawanan sapi potong membutuhkan lahan sekitar ${Math.round(beef.land / poultry.land)} kali lipat unggas dan ${Math.round(beef.land / tofu.land)} kali lipat tahu untuk protein yang sama.</p>`,
    cam: { target: [ST.cafo, -0.2, 0.6], az: 6, el: 32, dist: 34 }, lit: 'manure', look: {}, scene: 'cafo',
    fig: "CAFO dan padang rumput",
  },
  {
    kicker: '5.7', title: "Penggembalaan berlebih dan desertifikasi", sub: "lebih banyak hewan daripada yang dapat ditumbuhi rumput kembali",
    body: `
      <p class="lede"><b>Penggembalaan berlebih</b> terjadi ketika populasi ternak melebihi kemampuan lahan meregenerasi vegetasi.</p>
      <p>Penggembalaan berlebih mengurangi tutupan tumbuhan, dan tanah gundul terkikis serta terinjak menjadi tanah padat; ketiganya menurunkan kesuburan tanah. Penggembalaan berlebih juga mengurangi keanekaragaman hayati dan menurunkan karbon yang tersimpan dalam tumbuhan dan tanah.</p>
      <p><b>Desertifikasi.</b> Di wilayah arid dan semiarid, penggembalaan berlebih dapat menyebabkan <b>desertifikasi</b>: lahan produktif merosot menjadi lahan mirip gurun yang tidak lagi dapat menopang banyak kehidupan tumbuhan. Upaya restorasi, konservasi tanah, dan praktik penggembalaan yang lebih baik dapat memperlambat atau membalikkannya.</p>
      <p><b>Gambar.</b> Di kiri, ${M.GRAZE.n} hewan menggembala satu padang tanpa istirahat. Rumput dimakan lebih cepat daripada tumbuhnya kembali, tanah menjadi gundul dan tertiup serta terbawa air (merah); rumput baru kembali hanya setelah kawanan dikeluarkan. Di kanan, ${M.GRAZE.n} hewan yang sama dipindahkan melalui ${M.GRAZE.paddocks} petak secara bergiliran, seperempat waktu di tiap petak: setiap petak digembalai sampai separuh, lalu beristirahat tiga kali selama itu saat rumputnya tumbuh kembali. Itulah <b>penggembalaan bergilir</b>, yang dapat mencegah atau meminimalkan kerusakan.</p>
      <p><b>Mengurangi makan daging</b>, terutama dari ruminansia seperti sapi dan domba, dapat menurunkan emisi CO<sub>2</sub> dan N<sub>2</sub>O, menghemat air tawar, dan mengurangi ketergantungan pada antibiotik dan hormon pertumbuhan. Pakan yang lebih baik dan pertanian presisi juga dapat mengurangi dampaknya. Seberapa besar manfaat ini bergantung pada metode produksi, dan pada cara lahan yang tidak lagi dipakai untuk ternak itu dikelola.</p>`,
    cam: { target: [ST.graze, -1, 0.2], az: 0, el: 40, dist: 30 }, lit: 'dust', look: {}, scene: 'graze',
    fig: "Penggembalaan terus-menerus dan bergilir",
  },
  {
    kicker: '5.8', title: "Dampak penangkapan ikan berlebih\n", sub: "menangkap ikan lebih cepat daripada kemampuan mereka bereproduksi",
    body: `
      <p class="lede">Penangkapan ikan berlebihan telah membuat sebagian spesies ikan sangat langka. Hal itu mengurangi keanekaragaman hayati di sistem perairan dan merugikan orang yang bergantung pada perikanan untuk makanan dan penghasilan.</p>
      <p><b>Berapa banyak yang boleh ditangkap?</b> Populasi ikan tumbuh kembali paling cepat pada sekitar setengah daya dukungnya. Tangkapan terbesar yang dapat dipertahankan tahun demi tahun adalah <b>hasil lestari maksimum</b> (MSY). Untuk pertumbuhan logistik dengan laju <i>r</i> dan daya dukung <i>K</i>:</p>
      <div class="eq">${tex(String.raw`\text{MSY} = \frac{rK}{4} = \frac{${FI.r} \times ${k(FI.K)}}{4} = ${M.MSY}\ \text{thousand t per year}`)}</div>
      <p><b>Gambar</b> (perikanan hipotetis). Armada menangkap ${FI.H} ribu ton per tahun, lebih banyak daripada ${M.MSY} yang dapat digantikan stok. Stok menyusut, yang memperlambat pertumbuhannya kembali lebih jauh, dan runtuh: pada tahun ke-${Math.round(M.BAN)} tinggal ${FI.low} ribu ton, sepersepuluh dari kapasitasnya, dan penangkapan dihentikan. Di bawah moratorium, stok ini pulih dalam sekitar ${Math.round(FI.years - M.BAN)} tahun.</p>
      <p>Keruntuhan nyata sering lebih lambat pulih. Kanada menutup perikanan kod utara di lepas pantai Newfoundland pada 1992, membuat puluhan ribu orang kehilangan pekerjaan; berpuluh tahun kemudian kod masih jauh di bawah jumlah semula.</p>
      <p><b>Kerusakan lain.</b> <b>Tangkapan sampingan</b>, yaitu ikan, penyu, lumba-lumba, dan burung laut yang tidak diinginkan yang terjaring, mati dan dibuang kembali. Pukat dasar mengeruk habitat dasar laut. Saat ikan pemangsa besar habis ditangkap, armada beralih ke spesies lebih kecil yang lebih rendah dalam jaring-jaring makanan.</p>
      <p><b>Penanggulangannya</b> meliputi batas tangkapan di bawah MSY, kawasan konservasi laut tempat penangkapan ikan dilarang, dan alat tangkap yang memungkinkan tangkapan sampingan meloloskan diri.</p>`,
    cam: { target: [ST.fish - 0.8, -0.3, 0], az: -6, el: 8, dist: 35 }, lit: 'catch', look: {}, scene: 'fish',
    fig: "Perikanan yang runtuh",
  },
  {
    kicker: '5.9', title: "Dampak pertambangan", sub: "tanah penutup, bijih berkadar lebih rendah, dan drainase asam",
    body: `
      <p class="lede">Saat bijih yang paling mudah dijangkau habis ditambang, pertambangan beralih ke bijih berkadar lebih rendah. Mencapainya memerlukan lebih banyak energi, air, dan penggalian, sehingga menghasilkan lebih banyak limbah dan polusi.</p>
      <p><b>Kadar bijih.</b> Pada kadar ${pct(M.ORE.gradeOld)} logam, ${M.rockPer(M.ORE.gradeOld)} ton bijih menghasilkan satu ton logam; pada ${F(100 * M.ORE.grade, 1)}%, diperlukan ${M.rockPer(M.ORE.grade)} ton, empat kali lipat batuan yang harus digali, dihancurkan, dan dibuang, belum menghitung tanah penutup di atasnya.</p>
      <p><b>Penambangan permukaan</b> menyingkirkan tanah dan batuan dalam jumlah besar, yaitu <b>tanah penutup</b>, untuk mencapai bijih di bawahnya. Pada <b>penambangan jalur</b>, metode yang tergambar, satu jalur panjang digali sekali waktu dan tanah penutupnya dibuang ke lubang bekas jalur sebelumnya. Penambangan ini menggunduli vegetasi, sehingga tanah mudah tererosi. <b>Pemindahan puncak gunung</b> meledakkan puncak gunung untuk mencapai lapisan batu bara dan membuang batuannya ke lembah di bawah. Tambang <b>terbuka</b> menggali lubang yang makin melebar.</p>
      <p><b>Penambangan bawah tanah</b> mencapai bijih yang dalam melalui sumur dan terowongan. Penambangan ini mengganggu lebih sedikit lahan, tetapi lebih mahal dan lebih berbahaya bagi penambang: runtuhan, ledakan metana, dan penyakit paru-paru akibat debu.</p>
      <p><b>Limbah.</b> <b>Tailing</b> adalah batuan hancur yang tersisa setelah bijih diekstraksi; <b>terak</b> adalah yang tersisa setelah peleburan. Hujan yang melewati batuan dan timbunan terbuka yang mengandung mineral sulfida membentuk asam sulfat, yang melarutkan logam: <b>drainase asam tambang</b> (merah) yang dapat membuat sungai terlalu asam dan beracun bagi kehidupan.</p>
      <p><b>Reklamasi</b> memulihkan lahan tambang: lubang diurug, lahan diratakan kembali, tanah lapisan atas dikembalikan, dan area ditanami ulang.</p>`,
    cam: { target: [ST.mine - 1.4, -0.4, 0], az: 18, el: 22, dist: 31 }, lit: 'ore', look: {}, scene: 'mine',
    fig: "Tambang jalur",
  },
  {
    kicker: '5.10', title: "Dampak urbanisasi", sub: "air, karbon, dan perluasan kota",
    body: `
      <p class="lede">Urbanisasi mengubah lahan dan siklus yang melintasinya: ia dapat menguras sumber daya, mengganggu siklus air, dan menambah karbon ke atmosfer.</p>
      <p><b>Intrusi air asin.</b> Di dekat pantai, air tanah tawar mengapung di atas air laut yang lebih rapat. Karena air laut ${G.rhoS} g/cm³ dan air tawar ${G.rhoF}, air tawar mencapai kedalaman ${Math.round(M.GH_RATIO)} kali lipat di bawah permukaan laut dibandingkan tinggi muka air tanah di atasnya (<i>h</i>, tinggi muka air tanah; <i>d</i>, kedalaman air asin):</p>
      <div class="eq">${tex(String.raw`d = \frac{${G.rhoF}}{${G.rhoS} - ${G.rhoF}}\,h = ${Math.round(M.GH_RATIO)}h`)}</div>
      <p><b>Gambar.</b> Sumur sebuah kota mengambil air dari ${G.wellDepth} m di bawah permukaan laut. Selama muka air tanah di sumur berada ${F(wellTable(G.hHi), 1)} m di atas permukaan laut, air tawar mencapai ${Math.round(M.iface(G.well, G.hHi))} m ke bawah. Saat pemompaan menurunkannya menjadi ${F(wellTable(G.hLo), 1)} m, air asin naik ke ${Math.round(M.iface(G.well, G.hLo))} m dan sumur menyedotnya (merah). Setiap meter penurunan muka air tanah membuat air asin naik ${Math.round(M.GH_RATIO)} m.</p>
      <p><b>Permukaan kedap air</b>, permukaan buatan manusia seperti jalan, bangunan, trotoar, dan tempat parkir, tidak membiarkan air mencapai tanah. Lebih sedikit hujan yang mengisi ulang air tanah, dan lebih banyak yang mengalir sebagai limpasan, lebih cepat, sehingga banjir naik lebih tinggi (5.13).</p>
      <p><b>Karbon.</b> Melalui pembakaran bahan bakar fosil dan melalui tempat pembuangan akhir sampah, yang melepaskan metana, urbanisasi meningkatkan CO<sub>2</sub> dan gas rumah kaca lain di atmosfer.</p>
      <p><b>Perluasan kota</b> (urban sprawl) adalah perpindahan penduduk dari kota padat ke pinggiran kota berkepadatan rendah yang menyebar ke lahan perdesaan. Ia menggantikan lahan pertanian dan habitat, dan perjalanan jauh dengan mobil membakar lebih banyak bahan bakar.</p>`,
    cam: { target: [ST.urban + 0.6, 0.6, 0], az: -2, el: 4, dist: 31 }, lit: 'salt', look: {}, scene: 'urban',
    fig: "Intrusi air asin di bawah sebuah kota",
  },
  {
    kicker: '5.11', title: "Jejak ekologis", sub: "lahan dan air yang diperlukan untuk menopang suatu gaya hidup",
    body: `
      <p class="lede"><b>Jejak ekologis</b> membandingkan sumber daya yang dituntut seseorang atau suatu masyarakat, dan limbah yang dihasilkannya, dengan yang dapat disediakan lingkungan.</p>
      <p>Jejak ini diukur sebagai luas lahan dan air yang produktif secara biologis yang diperlukan, dalam <b>hektare global</b> (hektare dengan produktivitas rata-rata dunia): lahan pertanian untuk pangan dan serat, lahan penggembalaan, hutan untuk kayu, area penangkapan ikan, lahan di bawah bangunan dan jalan, serta hutan yang diperlukan untuk menyerap CO<sub>2</sub> dari pembakaran bahan bakar fosil. <b>Biokapasitas</b> adalah luas yang benar-benar tersedia.</p>
      <p><b>Gambar.</b> Jejak rata-rata dunia sekitar ${FT.per} hektare global per orang; biokapasitas sekitar ${FT.bio}. Jadi umat manusia memakai</p>
      <div class="eq">${tex(String.raw`\frac{${FT.per}}{${FT.bio}} = ${F(M.EARTHS, 2)}\ \text{Earths}`)}</div>
      <p>Selisihnya ditutup dengan menguras persediaan: penangkapan ikan berlebihan, menebang hutan lebih cepat daripada pertumbuhannya kembali, dan membiarkan CO<sub>2</sub> menumpuk di udara. Pada cincin, pembaruan tahun itu habis pada hari ke-${tex(String.raw`365 \times \frac{${FT.bio}}{${FT.per}} \approx ${M.OVERSHOOT_DAY}`)}, akhir Juli (Earth Overshoot Day; Global Footprint Network menetapkannya pada 1 Agustus pada 2024).</p>
      <p>Bagian terbesar, sekitar ${pct(FT.carbon)}, adalah karbon. <b>Jejak karbon</b> hanya menghitung emisi gas rumah kaca, dalam ton setara CO<sub>2</sub>. Jejak sangat beragam: orang di negara berpenghasilan tinggi biasanya memiliki jejak beberapa kali lipat orang di negara berpenghasilan rendah.</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: -4, el: 8, dist: 35 }, lit: 'year', look: {}, scene: 'foot',
    fig: "Jejak dan biokapasitas",
  },
  {
    kicker: '5.12', title: "Pengantar keberlanjutan", sub: "memakai sumber daya tanpa menghabiskannya",
    body: `
      <p class="lede"><b>Keberlanjutan</b> berarti manusia hidup di Bumi dan memakai sumber dayanya tanpa menghabiskannya bagi generasi mendatang.</p>
      <p><b>Hasil lestari</b> adalah jumlah sumber daya terbarukan yang dapat diambil tanpa mengurangi pasokan yang tersedia: tidak lebih dari yang tumbuh kembali. Ikan di danau, kayu di hutan, air di akuifer masing-masing adalah persediaan, yang diisi oleh pertumbuhan kembali atau pengisian ulang dan dikuras oleh yang kita ambil.</p>
      <p><b>Gambar</b> (hipotetis). Persediaan tumbuh kembali sebanyak ${Y.R} satuan per tahun (biru). Panen (merah) berayun antara ${Y.R * (1 - Y.swing)} dan ${Y.R * (1 + Y.swing)} per tahun. Selama panen di atas ${Y.R}, persediaan turun, dari ${Y.L0} ke ${Math.round(M.stock(Y.run / 2))}; selama di bawahnya, persediaan terisi lagi. Dirata-ratakan selama satu siklus, panen sama dengan pertumbuhan kembali, sehingga persediaan bertahan. Ambil lebih dari ${Y.R} setiap tahun dan persediaan turun tanpa henti.</p>
      <p>(Untuk persediaan hidup, pertumbuhan kembali itu sendiri bergantung pada ukuran persediaan: hasil lestari maksimum pada 5.8 adalah panen terbesar yang dapat digantikan populasi ikan.)</p>
      <p><b>Indikator lingkungan</b> menunjukkan apakah kita berada di jalur yang berkelanjutan:</p>
      <table class="data">
        <tr><th>indikator</th><th>yang ditunjukkan</th></tr>
        <tr><td>keanekaragaman hayati</td><td>keanekaragaman genetik, spesies, dan ekosistem, serta laju kepunahan</td></tr>
        <tr><td>produksi pangan</td><td>apakah lahan, air, dan tanah dapat terus memberi makan penduduk yang bertambah</td></tr>
        <tr><td>suhu dan CO<sub>2</sub></td><td>suhu permukaan rata-rata global dan konsentrasi CO<sub>2</sub> atmosfer</td></tr>
        <tr><td>jumlah penduduk</td><td>berapa banyak orang yang harus ditopang sumber daya</td></tr>
        <tr><td>penipisan sumber daya</td><td>seberapa cepat persediaan seperti bahan bakar fosil, mineral, hutan, dan akuifer terpakai habis</td></tr>
      </table>`,
    cam: { target: [ST.yield + 0.3, -0.6, 0], az: -4, el: 10, dist: 29 }, lit: 'harvest', look: {}, scene: 'yield',
    fig: "Sebuah persediaan dan alirannya",
  },
  {
    kicker: '5.13', title: "Cara mengurangi limpasan perkotaan", sub: "membiarkan hujan meresap di tempat ia jatuh",
    body: `
      <p class="lede">Memperkeras lanskap mengubah hujan yang tadinya meresap menjadi limpasan. Lebih banyak air mencapai sungai, lebih cepat, membawa minyak, logam, pupuk, dan sampah, dan lebih sedikit yang mengisi ulang air tanah.</p>
      <table class="data">
        <tr><th>permukaan tanah</th><th>evapo&shy;transpirasi</th><th>limpasan</th><th>infiltrasi dangkal</th><th>infiltrasi dalam</th></tr>
        ${M.COVER.map(c => `<tr><td>${c.name}</td><td>${c.et}%</td><td>${c.run}%</td><td>${c.shallow}%</td><td>${c.deep}%</td></tr>`).join('')}
      </table>
      <p>(Pembagian curah hujan yang khas, dari Kelompok Kerja Restorasi Sungai Antarlembaga Federal AS, 1998.) Dari penutup alami ke kota yang sebagian besar diperkeras, limpasan naik dari ${M.COVER[0].run}% menjadi ${M.COVER[3].run}%, ${F(M.COVER[3].run / M.COVER[0].run, 1)} kali lipat, dan infiltrasi turun dari ${M.COVER[0].shallow + M.COVER[0].deep}% menjadi ${M.COVER[3].shallow + M.COVER[3].deep}%. Pada gambar setiap tetes adalah 5% dari hujan.</p>
      <p><b>Meningkatkan infiltrasi.</b></p>
      <ul>
        <li><b>Perkerasan permeabel</b>, aspal, beton, atau paving berpori yang membiarkan air lewat ke tanah di bawahnya.</li>
        <li><b>Menanam pohon</b> dan vegetasi lain, yang akarnya membuka tanah dan daunnya menahan hujan serta mentranspirasikannya; taman hujan dan atap hijau melakukan hal yang sama dalam skala kecil.</li>
        <li><b>Lebih banyak angkutan umum</b>, sehingga lebih sedikit jalan dan tempat parkir yang diperlukan.</li>
        <li><b>Membangun ke atas, bukan ke samping</b>: gedung yang lebih tinggi menampung lebih banyak orang di lahan beraspal yang lebih sedikit.</li>
      </ul>`,
    cam: { target: [ST.runoff, -0.8, 0], az: 14, el: 16, dist: 35 }, lit: 'runoff', look: {}, scene: 'runoff',
    fig: "Ke mana hujan pergi",
  },
  {
    kicker: '5.14', title: "Pengelolaan hama terpadu", sub: "banyak metode, dan bahan kimia sebagai pilihan terakhir",
    body: `
      <p class="lede"><b>Pengelolaan hama terpadu (PHT)</b> menggabungkan berbagai metode untuk mengendalikan spesies hama secara efektif sambil meminimalkan gangguan pada lingkungan.</p>
      <p><b>Metodenya.</b> <b>Biokontrol</b>, melepaskan pemangsa, parasit, atau penyakit alami hama. <b>Tumpang sari</b>, menanam dua tanaman atau lebih bersama sehingga hama menemukan lebih sedikit inangnya dan tanaman tambahan menaungi pemangsa. <b>Rotasi tanaman</b>, mengganti tanaman setiap musim sehingga hama yang bergantung pada satu tanaman mati. Dan pemantauan: petani memeriksa ladangnya dan bertindak hanya ketika hama mencapai <b>ambang tindakan</b>, tingkat di mana kerusakannya akan lebih mahal daripada pengendaliannya. Pestisida disimpan sebagai pilihan terakhir, dipakai dalam jumlah kecil dan tepat sasaran.</p>
      <p><b>Gambar</b> (hipotetis). Kutu daun berkembang biak pada suatu tanaman. Jika dibiarkan, mereka akan mencapai ${I.K} per tanaman (kurva abu-abu). Pemantauan menemukan mereka pada ambang ${I.thr} pada hari ke-${Math.round(M.T_THR)}; kumbang koksi (biru) dilepas, dan kutu daun menurun menjadi ${Math.round(M.aphids(I.days))} per tanaman pada hari ke-${I.days}, tanpa insektisida disemprotkan.</p>
      <p><b>Manfaat.</b> PHT mengurangi risiko pestisida bagi satwa liar, pasokan air, dan kesehatan manusia, dan memperlambat evolusi resistensi (5.6), karena lebih sedikit hama yang terpapar satu bahan kimia mana pun.</p>
      <p><b>Kekurangan.</b> PHT bisa rumit dan mahal: memerlukan pengetahuan tentang setiap hama, waktu untuk memantau, dan kesabaran selagi pemangsa bekerja.</p>`,
    cam: { target: [ST.ipm, -0.4, 0], az: -4, el: 6, dist: 32 }, lit: 'ladybugs', look: {}, scene: 'ipm',
    fig: "Kutu daun dan pemangsanya",
  },
  {
    kicker: '5.15', title: "Pertanian berkelanjutan", sub: "menjaga tanah dan kesuburannya",
    body: `
      <p class="lede">Pertanian berkelanjutan menghasilkan pangan tanpa merusak tanah, air, dan keanekaragaman hayati yang menjadi andalan panen mendatang. Tugas pertamanya adalah <b>konservasi tanah</b>: tanah lapisan atas terbentuk selama berabad-abad dan bisa hilang dalam beberapa badai.</p>
      <table class="data">
        <tr><th>metode</th><th>cara menahan tanah</th></tr>
        <tr><td>pembajakan kontur</td><td>baris dibajak melintang lereng, mengikuti konturnya, sehingga setiap alur menangkap air, bukan mengalirkannya menuruni lereng</td></tr>
        <tr><td>terasering</td><td>undakan datar yang dipotong pada lereng curam: air berhenti di setiap undakan dan meresap</td></tr>
        <tr><td>penahan angin</td><td>barisan pohon yang memperlambat angin melintasi ladang, sehingga lebih sedikit tanah yang terbawa</td></tr>
        <tr><td>tanaman tahunan</td><td>tumbuhan yang hidup bertahun-tahun, sehingga akarnya menahan tanah dan tanah tidak dibajak setiap musim</td></tr>
        <tr><td>pertanian tanpa olah tanah</td><td>benih ditanam menembus sisa tanaman tahun lalu, yang menutupi dan melindungi tanah</td></tr>
        <tr><td>tanam berjalur</td><td>tanaman baris diselingi tanaman penutup yang tumbuh rapat yang menangkap apa yang hanyut dari jalur gundul</td></tr>
      </table>
      <p><b>Gambar.</b> Badai yang sama pada dua lereng. Baris yang membujur lurus menuruni bukit mengubah setiap alur menjadi saluran, dan tanah (merah) hanyut ke dasar; teras menahan air di setiap undakan.</p>
      <p><b>Kesuburan tanah.</b> <b>Rotasi tanaman</b> menggilirkan tanaman agar tidak ada satu nutrien pun yang terkuras tahun demi tahun; legum dalam rotasi menambah nitrogen melalui bakteri bintil akarnya. <b>Pupuk hijau</b> adalah tanaman penutup yang dibajak kembali ke tanah untuk menambah bahan organik dan nutrien. <b>Batu gamping</b> (kalsium karbonat) menetralkan tanah asam sehingga nutrien tersedia bagi tanaman.</p>
      <p><b>Penggembalaan bergilir</b> memindahkan ternak secara teratur antarpadang rumput sehingga tidak ada satu area pun yang digembalai berlebihan (5.7).</p>`,
    cam: { target: [ST.terrace, -0.8, 0], az: 30, el: 22, dist: 26 }, lit: 'washoff', look: {}, scene: 'terrace',
    fig: "Teras dan baris menuruni lereng",
  },
  {
    kicker: '5.16', title: "Akuakultur", sub: "membudidayakan ikan dan kerang-kerangan dalam kurungan",
    body: `
      <p class="lede"><b>Akuakultur</b> adalah budi daya ikan, kerang-kerangan, dan tumbuhan akuatik di kolam, tangki, atau keramba jaring. Pada ${M.AQUA.year} akuakultur menghasilkan ${pct(M.AQUA.share)} hewan akuatik dunia, lebih banyak daripada tangkapan liar untuk pertama kalinya (FAO, 2024).</p>
      <p><b>Mengapa berkembang.</b> Akuakultur sangat efisien menghasilkan pangan, hanya membutuhkan area perairan kecil, dan memakai sedikit bahan bakar dibandingkan armada penangkap ikan. Ia juga dapat mengurangi tekanan pada stok liar yang ditangkap berlebihan.</p>
      <p><b>Masalahnya.</b></p>
      <ul>
        <li><b>Limbah.</b> Pakan yang tidak termakan, kotoran, dan obat-obatan mengalir keluar dari kurungan terbuka (merah), menambah nutrien yang dapat menyebabkan eutrofikasi; air limbah akuakultur dapat mencemari air di sekitarnya.</li>
        <li><b>Lolosnya ikan.</b> Ikan budi daya yang lolos dapat bersaing atau kawin dengan ikan liar, melemahkan adaptasi populasi liar.</li>
        <li><b>Penyakit.</b> Ikan yang dipelihara dengan kepadatan tinggi lebih sering tertular penyakit dan parasit, dan ini dapat menyebar ke ikan liar yang berenang melewatinya (biru).</li>
      </ul>
      <p>Spesies karnivora seperti salmon juga diberi tepung ikan yang dibuat dari ikan tangkapan liar. Tangki tertutup yang mengolah dan mensirkulasikan ulang airnya menghindari sebagian besar masalah ini, dengan biaya lebih tinggi.</p>`,
    cam: { target: [ST.aqua, -0.9, 0], az: 6, el: 22, dist: 29 }, lit: 'escapee', look: {}, scene: 'aqua',
    fig: "Keramba jaring di sebuah teluk",
  },
  {
    kicker: '5.17', title: "Kehutanan berkelanjutan", sub: "menebang hutan tanpa kehilangannya",
    body: `
      <p class="lede">Hutan dapat dipanen secara berkelanjutan: dengan tidak mengambil kayu lebih banyak daripada yang tumbuh kembali, dan dengan melindungi tanah, air, dan satwa liar yang bergantung padanya.</p>
      <p><b>Kehutanan yang berkelanjutan secara ekologis</b> menjaga hutan tetap berdiri. Pada <b>penebangan selektif</b> hanya sebagian pohon, biasanya yang sudah dewasa, yang diambil, beberapa sekali waktu, sehingga tajuk, akar, dan habitat tetap ada. Zona penyangga pohon yang tidak ditebang dibiarkan di sepanjang sungai.</p>
      <p><b>Gambar</b> (hipotetis). Tegakan ${M.STAND.n} pohon dengan umur campuran. Setiap pohon ditebang ketika dewasa (merah) dan bibit ditanam di tempatnya; karena umurnya tersebar merata, hanya beberapa pohon ditebang sekali waktu dan hutan tidak pernah lenyap.</p>
      <p><b>Reboisasi</b> menanam kembali pohon di tempat hutan telah ditebang atau terbakar. Memakai dan membeli <b>produk kayu daur ulang</b> mengurangi permintaan kayu baru.</p>
      <p><b>Patogen dan serangga</b> dikendalikan dengan pengelolaan hama terpadu (5.14) dan dengan menyingkirkan pohon yang terserang sebelum wabah menyebar.</p>
      <p><b>Pembakaran terkendali</b> menyalakan api kecil dalam kondisi terkontrol untuk membersihkan daun mati, ranting, dan semak yang menumpuk di lantai hutan. Dengan bahan bakar yang lebih sedikit, kebakaran alami lebih jarang dan kurang parah; banyak hutan, dan beberapa spesies, bergantung pada api untuk memperbarui diri.</p>`,
    cam: { target: [ST.forest, -0.4, 0], az: 10, el: 22, dist: 26 }, lit: 'select', look: {}, scene: 'forest',
    fig: "Penebangan selektif",
  },
];

const n = s => M.cows(s.c);
const fishYr = s => Math.max(M.fishT(s.c), 0.05);
const ipmDay = s => Math.max(M.ipmT(s.c), 0.2);
const gh = s => M.ghHead(s.c);
const strip = s => M.stripAt(s.c);
export const PLATES = {
  // 5.1
  pasture: { text: `Padang rumput bersama: tidak ada yang memilikinya dan salah satu dari ${H.herders} penggembala boleh menggembalakan ternak di sana.`, facts: s => [["sapi saat ini", `${n(s)}`]] },
  grass: { text: "Rumputnya. Makin banyak sapi berbagi, tiap sapi mendapat lebih sedikit dan menghasilkan lebih sedikit susu; gambar menggambarnya lebih pendek seiring bertambahnya kawanan.", facts: s => [["susu per sapi", `${F(M.perCow(n(s)), 1)} L/day`]] },
  herd: { text: `Hingga ${M.BEST} sapi, menambah satu masih menaikkan total susu padang rumput.`, facts: s => [['cows', `${Math.min(n(s), M.BEST)}`]] },
  extra: { text: `Sapi di atas ${M.BEST}: masing-masing membayar penggembala yang menambahkannya, tetapi merugikan yang lain lebih banyak susu daripada yang dihasilkannya. Penambahan baru berhenti menguntungkan pada ${M.STOP}.`, facts: s => [["sapi tambahan", `${Math.max(0, n(s) - M.BEST)}`], ["bagi penggembala yang menambahkannya", `${F(M.gainToHerder(n(s)), 1)} L/day`], ["bagi padang rumput secara keseluruhan", `${F(M.changeToAll(n(s)), 1)} L/day`]] },
  herders: { text: "Lima penggembala, masing-masing memutuskan sendiri. Tidak ada yang dapat mencegah yang lain menambah sapi.", facts: () => [['herders', `${H.herders}`]] },
  milk: { text: `Total susu terhadap jumlah sapi: n × ${H.v0}(1 − n/${H.max}). Puncaknya pada ${M.BEST} sapi.`, facts: s => [['cows', `${n(s)}`], ["total susu", `${k(Math.round(M.total(n(s))))} L/day`]] },
  // 5.2
  hill: { text: "Lereng bukit berhutan yang menurun ke sebuah sungai.", facts: () => [] },
  stream: { text: "Sungai di bawah. Sedimen dari tebang habis mengeruhkannya, dan tanpa naungan airnya menghangat.", facts: () => [] },
  forest: { text: "Hutan yang tidak ditebang. Akar menahan tanah, daun dan serasah memecah hujan, dan tajuk menaungi tanah.", facts: () => [['trees', `${M.N_TREES - M.N_CUT}`]] },
  cut: { text: "Blok tebang habis: setiap pohon ditebang sekaligus. Hanya tunggul yang tersisa untuk menahan tanah sampai pohon baru tumbuh.", facts: s => [["pohon berdiri", `${M.cutSize(M.clearAt(s.c)) > 0.5 ? M.N_CUT : 0} of ${M.N_CUT}`]] },
  rain: { text: "Hujan. Di hutan ia tertahan dan meresap; di tanah gundul ia mengalir sebagai limpasan.", facts: () => [] },
  erosion: { text: "Tanah yang hanyut dari blok yang dibuka, ke sungai.", facts: () => [] },
  // 5.3
  cereal: { text: "Hasil sereal dunia, ton biji-bijian per hektare (perkiraan, FAO).", facts: s => { const yr = M.grYear(s.c); return [['year', `${Math.round(yr)}`], ['yield', `${F(M.yieldAt(yr), 2)} t/ha`]]; } },
  field: { text: "Ladang gandum: batangnya tetap sama dan malai bijinya digambar sebanding dengan hasil panen.", facts: () => [] },
  heads: { text: "Biji-bijian. Varietas berhasil tinggi menyalurkan lebih banyak bagian tiap tanaman ke biji, asalkan ada air dan pupuk.", facts: s => [['yield', `${F(M.yieldAt(M.grYear(s.c)), 2)} t/ha`]] },
  inputs: { text: "Yang dibutuhkan hasil tinggi: irigasi, pupuk sintetis, pestisida, dan mesin yang berbahan bakar fosil.", facts: () => [] },
  // 5.4
  groundwater: { text: "Air tanah di bawah ladang. Nitrat yang tercuci mencemarinya, dan sumur menariknya untuk diminum.", facts: () => [] },
  ditch: { text: "Parit drainase: limpasan membawa tanah dan nutrien dari ladang ke sungai.", facts: () => [] },
  tilled: { text: "Ladang yang diolah: dibajak, gembur, dan gundul di antara tanaman, sehingga hujan melepaskan tanahnya dan membawanya pergi.", facts: () => [] },
  notill: { text: "Ladang tanpa olah tanah: benih ditanam menembus sisa tanaman tahun lalu, yang melindungi tanah dari hujan dan menahan air.", facts: () => [] },
  rain2: { text: "Hujan yang sama pada kedua ladang.", facts: () => [] },
  soilloss: { text: "Tanah lapisan atas yang hanyut: paling banyak dari ladang yang diolah, sedikit dari yang tertutup.", facts: () => [] },
  nitrate: { text: "Nitrogen pupuk. Tanaman menyerap sekitar setengahnya; nitrat, yang larut dan tidak ditahan tanah, tercuci menuju air tanah.", facts: () => [['applied', `${M.FERT.applied} kg/ha`], ["terserap", `${M.N_UPTAKE} kg/ha`], ["tercuci atau hanyut", `${M.N_LOST} kg/ha`]] },
  // 5.5
  ...Object.fromEntries(M.IRRIG.map(m => [m.key, { text: `Irigasi ${m.name}: ${m.how}. Setiap tetes sampai ke akar (biru) atau hilang karena penguapan dan limpasan (merah); batang di belakangnya menunjukkan pembagiannya.`, facts: () => [['lost', `about ${pct(m.lost)}`], [`untuk mengantarkan ${k(NEED)} m³ ke akar`, `${k(Math.round(NEED / (1 - m.lost)))} m³`]] }])),
  // 5.6
  crop: { text: "Ladang tanaman yang disemprot insektisida yang sama setiap generasi.", facts: s => [['generation', `${M.resAt(s.c).g}`]] },
  susceptible: { text: "Serangga tanpa sifat resisten. Semprotan membunuh hampir semuanya.", facts: () => [["bertahan dari penyemprotan", pct(R.sS)]] },
  resistant: { text: "Serangga dengan sifat resisten yang dapat diwariskan. Sebagian besar bertahan dari semprotan, berkembang biak, dan mewariskan sifat itu.", facts: s => { const g = M.resAt(s.c).g; return [['generation', `${g}`], ["bagian yang resisten", `${F(100 * M.pGen(g), 1)}%`], ["bertahan dari penyemprotan", pct(R.sR)]]; } },
  boom: { text: "Lengan penyemprot lewat sekali setiap generasi.", facts: () => [] },
  share: { text: "Bagian populasi yang resisten, generasi demi generasi.", facts: s => { const g = M.resAt(s.c).g; return [['now', `${F(100 * M.pGen(g), 1)}%`], ['next', `${F(100 * M.pGen(g + 1), 1)}%`]]; } },
  // 5.7
  shed: { text: "Peternakan intensif terkonsentrasi (CAFO): hewan dikurung dengan kepadatan tinggi dan diberi pakan biji-bijian dan kedelai.", facts: () => [['animals', `${M.CAFO.n}`]] },
  feed: { text: "Pakan biji-bijian dan kedelai, ditanam di lahan pertanian di tempat lain dan didatangkan.", facts: () => [] },
  cafoherd: { text: "Kawanan yang dikurung. Murah dipelihara per hewan, tetapi kotorannya menumpuk di satu tempat, dan antibiotik sering diberikan secara rutin.", facts: () => [['animals', `${M.CAFO.n}`]] },
  lagoon: { text: "Kolam kotoran. Jika bocor atau meluap, nitrogen, fosfor, dan bakteri sampai ke air.", facts: () => [] },
  stream2: { text: "Sungai di hilir kedua sistem.", facts: () => [] },
  manure: { text: "Limpasan kotoran dari CAFO: nutrien yang menyebabkan eutrofikasi, dan bakteri.", facts: () => [] },
  pasture2: { text: "Padang penggembalaan: lahan jauh lebih luas untuk hewan yang sama. Kotorannya tersebar saat jatuh dan menyuburkan tanah.", facts: () => [] },
  freerange: { text: "Kawanan yang sama dipelihara di padang penggembalaan, memakan rumput atau hijauan sebagian besar hidupnya.", facts: () => [['animals', `${M.CAFO.n}`]] },
  overgrazed: { text: "Padang penggembalaan yang digembalai tanpa istirahat oleh lebih banyak hewan daripada yang dapat dipenuhi pertumbuhan rumputnya.", facts: s => [["rumput tersisa", pct(M.overGrass(frac(s.c / M.GRAZE.run)))]] },
  overherd: { text: "Kawanan dibiarkan di satu padang, lalu dipindahkan agar padang dapat pulih.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  dust: { text: "Tanah gundul yang terinjak terbawa angin dan air. Di wilayah kering, beginilah penggembalaan berlebihan menyebabkan desertifikasi.", facts: () => [] },
  paddocks: { text: "Empat petak digembalai bergiliran: masing-masing digembalai selama seperempat siklus dan beristirahat selama tiga perempat.", facts: s => { const u = frac(s.c / M.GRAZE.run); return [["kawanan di petak", `${M.padHerd(u) + 1}`], ["rumput, petak terendah", pct(Math.min(...[0, 1, 2, 3].map(j => M.padGrass(j, u))))]]; } },
  rotherd: { text: "Jumlah hewan yang sama, dipindahkan sebelum mereka menggunduli petak mana pun.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  // 5.8
  stock: { text: `Stok ikan, dalam ribu ton. Pertumbuhan kembalinya ${FI.r}N(1 − N/${k(FI.K)}): paling cepat pada setengah daya dukung.`, facts: s => { const t = fishYr(s); return [['year', F(t, 1)], ['stock', `${Math.round(M.fishN(t))} ribu ton`], ['regrowth', `${Math.round(M.regrow(M.fishN(t)))} ribu t/tahun`]]; } },
  catch: { text: `Tangkapan: ${FI.H} ribu ton per tahun, di atas hasil lestari maksimum, sampai stok runtuh dan penangkapan dihentikan.`, facts: s => [['catch', `${M.fishCatch(fishYr(s))} ribu t/tahun`]] },
  msy: { text: "Hasil lestari maksimum: tangkapan terbesar yang dapat digantikan stok setiap tahun.", facts: () => [['MSY', `${M.MSY} ribu t/tahun`], ["pada stok sebesar", `${FI.K / 2} ribu ton`]] },
  sea: { text: "Area penangkapan ikan. Setiap ikan yang digambar mewakili 25 ribu ton stok.", facts: s => [['stock', `${Math.round(M.fishN(fishYr(s)))} ribu ton`]] },
  fleet: { text: "Armada. Pukatnya juga menangkap spesies yang tidak diinginkan (tangkapan sampingan) dan menyeret di dasar laut.", facts: s => [['fishing', fishYr(s) < M.BAN ? 'yes' : "tidak: moratorium"]] },
  // 5.9
  bedrock: { text: "Batuan di bawah lapisan, dibiarkan di tempat.", facts: () => [] },
  overburden: { text: "Tanah penutup: tanah dan batuan di atas lapisan. Tanah penutup tiap jalur dibuang ke lubang jalur sebelumnya, lalu seluruhnya diurug saat lahan direklamasi.", facts: s => [['strip', `${Math.min(strip(s).k + 1, M.STRIP.n)} of ${M.STRIP.n}`]] },
  ore: { text: `Lapisan bijih: ${F(100 * M.ORE.grade, 1)}% logam, sehingga ${M.rockPer(M.ORE.grade)} ton bijih harus ditambang untuk setiap ton logam.`, facts: () => [['grade', `${F(100 * M.ORE.grade, 1)}%`], ["bijih per ton logam", `${M.rockPer(M.ORE.grade)} t`]] },
  acid: { text: "Drainase asam tambang: hujan yang melewati batuan pecah dan timbunan yang mengandung sulfida membentuk asam sulfat, yang membawa logam ke sungai.", facts: () => [] },
  // 5.10
  sea2: { text: "Laut: air asin, lebih rapat daripada air tawar.", facts: () => [['density', `${G.rhoS} g/cm³`]] },
  salt: { text: `Air asin di akuifer, di bawah air tawar. Bagian atasnya terletak ${Math.round(M.GH_RATIO)} kali lebih dalam di bawah permukaan laut daripada tinggi muka air tanah di atasnya.`, facts: s => [["kedalaman di sumur", `${Math.round(M.iface(G.well, gh(s)))} m`]] },
  fresh: { text: "Air tanah tawar, lensa yang mengapung di atas air asin, diisi ulang oleh hujan yang meresap.", facts: s => [["muka air tanah di sumur", `${F(wellTable(gh(s)), 2)} m di atas permukaan laut`]] },
  city: { text: "Kota: atap dan perkerasan mengirim hujan ke laut sebagai limpasan, bukan ke akuifer.", facts: () => [] },
  well: { text: `Sumur kota yang disaring pada ${G.wellDepth} m di bawah permukaan laut. Pemompaan menurunkan muka air tanah, dan air asin naik menujunya.`, facts: s => [["air yang diambil", M.wellSalty(gh(s)) ? 'salty' : 'fresh'], ["menjadi asin saat muka air tanah turun di bawah", `${F(wellTable(M.H_SALT), 2)} m`]] },
  // 5.11
  footprint: { text: "Jejak ekologis rata-rata dunia: lahan dan air produktif yang diperlukan untuk memasok satu orang dan menyerap limbahnya.", facts: () => [['footprint', `${FT.per} gha per orang`]] },
  carbon: { text: "Bagian karbon dari jejak ekologis: hutan yang dibutuhkan untuk menyerap CO₂ dari bahan bakar fosil.", facts: () => [['share', pct(FT.carbon)], ['area', `${F(FT.per * FT.carbon, 1)} gha per orang`]] },
  biocap: { text: "Biokapasitas: lahan dan perairan produktif yang benar-benar tersedia per orang.", facts: () => [['biocapacity', `${FT.bio} gha per orang`]] },
  earths: { text: "Jejak ekologis ÷ biokapasitas: berapa Bumi yang dibutuhkan untuk memulihkan apa yang dipakai manusia.", facts: () => [["Bumi", F(M.EARTHS, 2)]] },
  year: { text: "Satu tahun. Bumi memulihkan sumber daya setahun penuh pada sekitar hari ke-211; sisa tahun menguras persediaan.", facts: s => [['day', `${Math.floor(M.footDay(s.c)) + 1}`], ["melampaui batas sejak hari", `${M.OVERSHOOT_DAY}`]] },
  // 5.12
  stock2: { text: "Persediaan terbarukan: ikan di danau, kayu di hutan, air di akuifer.", facts: s => [['stock', `${Math.round(M.stock(s.c))}`]] },
  regrowth: { text: "Yang tumbuh kembali atau terisi ulang setiap tahun: hasil lestari.", facts: () => [['regrowth', `${Y.R} per tahun`]] },
  harvest: { text: "Panen. Di atas pertumbuhan kembali, persediaan turun; di bawahnya, persediaan terisi kembali.", facts: s => [['harvest', `${Math.round(M.harvest(s.c))} per tahun`], ['regrowth', `${Y.R} per tahun`]] },
  // 5.13
  ...Object.fromEntries(M.COVER.flatMap((c, i) => {
    const plate = (key, nm, v, text) => [key, { text, facts: () => [[nm, `${v}%`]] }];
    return [
      [`cover${i}`, { text: `Tanah dengan ${c.name}. Dari hujan yang jatuh di atasnya, ${c.run}% menjadi limpasan.`, facts: () => [['evapotranspiration', `${c.et}%`], ['runoff', `${c.run}%`], ['infiltration', `${c.shallow + c.deep}%`]] }],
      plate(`et${i}`, 'evapotranspiration', c.et, "Air yang dikembalikan ke udara melalui penguapan dan transpirasi tumbuhan."),
      plate(i === 3 ? 'runoff' : `run${i}`, 'runoff', c.run, "Limpasan: air yang mengalir di permukaan menuju selokan dan sungai, membawa polutan."),
      plate(`shallow${i}`, "infiltrasi dangkal", c.shallow, "Air meresap ke tanah bagian atas, tempat akar menyerapnya atau ia merembes perlahan ke sungai."),
      plate(`deep${i}`, "infiltrasi dalam", c.deep, "Air meresap turun mengisi ulang air tanah."),
    ];
  })),
  // 5.14
  nocontrol: { text: `Kutu daun tanpa pengendalian sama sekali: mereka bertambah sampai tanaman tidak sanggup menopang lagi, ${I.K} per tanaman.`, facts: () => [["daya dukung", `${I.K} per tanaman`]] },
  threshold: { text: "Ambang tindakan: jumlah ketika kerusakan akan lebih mahal daripada pengendaliannya. Di bawahnya, PHT membiarkan hama.", facts: () => [['threshold', `${I.thr} per tanaman`]] },
  ipmcurve: { text: "Kutu daun di bawah PHT: dipantau sampai mencapai ambang, lalu dikendalikan oleh pemangsa.", facts: s => { const d = ipmDay(s); return [['day', `${Math.round(d)}`], ['aphids', `${Math.round(M.aphids(d))} per tanaman`]]; } },
  plant: { text: "Sebuah tanaman, dipantau hamanya. Setiap titik merah adalah 10 kutu daun.", facts: s => [['aphids', `${Math.round(M.aphids(ipmDay(s)))} per tanaman`]] },
  aphids: { text: "Kutu daun mengisap getah tanaman dan menyebarkan virus tumbuhan.", facts: s => [["per tanaman", `${Math.round(M.aphids(ipmDay(s)))}`]] },
  ladybugs: { text: "Kumbang koksi, pemangsa alami kutu daun, dilepas sebagai pengendali hayati begitu ambang tercapai.", facts: s => [['released', ipmDay(s) >= M.T_THR ? `day ${Math.round(M.T_THR)}` : "belum"]] },
  // 5.15
  terraces: { text: "Terasering: undakan datar melintang lereng. Hujan berhenti di tiap undakan dan meresap.", facts: () => [['steps', `${M.TERR.steps}`]] },
  downhill: { text: "Barisan yang dibajak lurus ke bawah lereng. Setiap alur menjadi saluran, dan air di dalamnya bertambah cepat dan membawa tanah.", facts: () => [] },
  washoff: { text: "Tanah tercuci menuruni alur, menumpuk di kaki lereng dan mencapai sungai.", facts: () => [] },
  rain3: { text: "Badai yang sama pada kedua lereng.", facts: () => [] },
  // 5.16
  bay: { text: "Teluk pesisir: air mengalir bebas masuk dan keluar kurungan.", facts: () => [] },
  pen: { text: "Kurungan jaring terbuka. Air, limbah, dan penyakit melewati jaring.", facts: () => [] },
  farmed: { text: "Ikan budidaya berkepadatan tinggi: efisien diberi makan, tetapi penyakit dan parasit mudah menyebar di antara mereka.", facts: () => [['drawn', `${M.AQUA.n}`]] },
  waste: { text: "Limbah dari kurungan: pakan tak termakan, kotoran, dan obat-obatan yang hanyut terbawa arus.", facts: () => [] },
  escapee: { text: "Seekor ikan budidaya yang lolos. Ia dapat bersaing mendapatkan makanan dan tempat bertelur, kawin silang dengan ikan liar, dan membawa penyakit kepada mereka.", facts: () => [] },
  wild: { text: "Ikan liar di teluk, di luar kurungan.", facts: () => [] },
  // 5.17
  floor: { text: "Lantai hutan. Dengan sebagian besar pohon berdiri, tanah tetap tertutup dan tertahan.", facts: () => [] },
  stand2: { text: "Tegakan berumur campuran. Setiap pohon ditebang saat dewasa dan diganti dengan bibit.", facts: () => [['trees', `${M.STAND.n}`]] },
  select: { text: "Pohon yang dipilih untuk ditebang: hanya yang dewasa, sedikit demi sedikit, sehingga hutan tidak pernah dibabat habis.", facts: s => [["ditandai sekarang", `${Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, s.c)).filter(a => a >= M.STAND.cutAt).length}`]] },
  fuel: { text: "Daun mati, ranting, dan semak di lantai: bahan bakar kebakaran.", facts: s => [['fuel', pct(M.fuel(s.c))]] },
  burn: { text: "Pembakaran terkendali: api kecil yang dinyalakan dalam kondisi terkontrol untuk membersihkan bahan bakar sebelum kebakaran hutan menemukannya.", facts: () => [] },
};
