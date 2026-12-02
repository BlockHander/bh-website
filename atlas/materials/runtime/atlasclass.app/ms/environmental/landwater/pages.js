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
    kicker: "Bab 5", title: "Penggunaan tanah dan air", sub: "pertanian, perikanan, perlombongan, bandar dan kelestarian",
    body: `
      <p class="lede">Manusia menukar tanah dan air kepada makanan, kayu balak, logam dan tempat tinggal. Unit ini bertanya apakah kos setiap penggunaan itu, dan bagaimana mengambil apa yang kita perlukan tanpa menghabiskannya.</p>
      <p>Rajah mengukur keseluruhan penggunaan sekali gus. <b>Jejak ekologi</b> manusia ialah kira-kira ${FT.per} hektar global tanah dan air produktif seorang, manakala Bumi memperbaharui kira-kira ${FT.bio}: kita menggunakan apa yang akan diperbaharui oleh ${F(M.EARTHS, 1)} Bumi. Bahagian terbesar, kira-kira ${pct(FT.carbon)}, ialah hutan yang diperlukan untuk menyerap karbon dioksida kita (merah).</p>
      <p>Halaman-halaman ini mengikut penggunaan: sumber yang dikongsi tanpa peraturan (5.1), hutan ditebang (5.2), pertanian (5.3 hingga 5.7: Revolusi Hijau, pembajakan dan baja, pengairan, kawalan perosak, daging), perikanan (5.8), perlombongan (5.9) dan bandar (5.10).</p>
      <p>Kemudian datang ukuran, jejak dan hasil lestari (5.11, 5.12), dan penawarnya: kurang air larian bandar, pengurusan perosak bersepadu, pertanian lestari, akuakultur dan perhutanan lestari (5.13 hingga 5.17).</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: 18, el: 12, dist: 38 }, lit: 'carbon', look: {}, scene: 'foot',
    fig: "Jejak ekologi",
  },
  {
    kicker: '5.1', title: "Tragedi sumber awam", sub: "sumber yang dikongsi, digunakan oleh setiap orang untuk keuntungan sendiri",
    body: `
      <p class="lede"><b>Tragedi sumber awam</b> mencadangkan bahawa individu akan menggunakan sumber yang dikongsi demi kepentingan diri sendiri dan bukan untuk kebaikan bersama, lalu menyusutkannya.</p>
      <p><b>Sumber awam</b> ialah sumber yang tiada siapa memilikinya dan sesiapa sahaja boleh menggunakannya: padang ragut bersama, ikan di lautan terbuka, air bawah tanah di bawah banyak ladang, udara. Setiap pengguna mendapat seluruh manfaat daripada mengambil lebih banyak, tetapi hanya menanggung sebahagian kerosakan, yang jatuh ke atas semua orang.</p>
      <p><b>Rajah</b> (sebuah padang ragut hipotesis). ${H.herders} penternak berkongsinya. Dengan <i>n</i> lembu meragut, setiap satu memberi ${H.v0}(1 − <i>n</i>/${H.max}) liter susu sehari, kerana mereka berkongsi rumput. Padang ragut secara keseluruhan memberi susu paling banyak, ${k(M.total(M.BEST))} L sehari, dengan ${M.BEST} lembu: puncak lengkung.</p>
      <p><b>Mengapa ia melepasi ${M.BEST}.</b> Dengan ${M.EX_N} lembu setiap penternak memiliki ${M.EX_N / H.herders}. Jika seorang menambah seekor lembu, dia mendapat semua susunya, tetapi setiap satu daripada ${M.EX_N / H.herders} lembunya kini memberi ${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)} L kurang:</p>
      <div class="eq">${tex(String.raw`\text{gain} = ${F(M.perCow(M.EX_N + 1), 1)} - ${M.EX_N / H.herders}(${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)}) = ${F(M.gainToHerder(M.EX_N), 1)}\ \text{L}`)}</div>
      <p>${M.EX_N - M.EX_N / H.herders} lembu yang lain kehilangan ${F((M.EX_N - M.EX_N / H.herders) * (M.perCow(M.EX_N) - M.perCow(M.EX_N + 1)), 0)} L bersama-sama, jadi padang ragut secara keseluruhan kehilangan ${F(-M.changeToAll(M.EX_N), 1)} L sehari. Setiap penternak berfikir dengan cara yang sama, dan menambah lembu terus memberi keuntungan sehingga terdapat ${M.STOP}, jauh melepasi ${M.BEST}, dengan rumput diragut habis (lembu merah ialah yang melepasi bilangan terbaik).</p>
      <p><b>Sumber awam sebenar.</b> Ragutan berlebihan tanah awam, tangkapan ikan berlebihan, dan pencemaran udara dan air: pencemar menyimpan penjimatan sementara semua orang berkongsi mudaratnya. Penawarnya termasuk peraturan (kuota, permit), pemilikan swasta atau komuniti, dan pengguna yang bersetuju tentang peraturan dan saling mengawasi, seperti yang didapati Elinor Ostrom dilakukan oleh banyak komuniti.</p>`,
    cam: { target: [ST.commons + 0.8, -0.4, 0], az: 8, el: 18, dist: 38 }, lit: 'extra', look: {}, scene: 'commons',
    fig: "Sebuah padang ragut bersama",
  },
  {
    kicker: '5.2', title: "Penebangan habis", sub: "setiap pokok dalam satu blok, ditebang sekali gus",
    body: `
      <p class="lede"><b>Penebangan habis</b> membuang semua pokok dari sesuatu kawasan sekali gus. Ia cara yang paling murah dan paling pantas untuk menuai kayu balak, jadi ia boleh menguntungkan dari segi ekonomi, tetapi ia memudaratkan tanah dan air di sekelilingnya.</p>
      <p><b>Hakisan tanah.</b> Akar tidak lagi menahan tanah, dan tiada kanopi atau sarap daun yang memecahkan hujan. Tanah hanyut ke sungai, tempat mendapan mengeruhkan air dan melemaskan telur ikan.</p>
      <p><b>Tanah dan sungai yang lebih hangat.</b> Tanpa teduhan, cahaya matahari sampai terus ke tanah dan air. Air yang lebih hangat menampung kurang oksigen terlarut.</p>
      <p><b>Banjir.</b> Pokok menyerap air dan mentranspirasikannya, dan tanah hutan meresapkannya. Tanpanya lebih banyak hujan mengalir pergi, dengan lebih pantas, jadi sungai naik lebih tinggi selepas ribut. Nutrien juga larut resap keluar: apabila eksperimen Hubbard Brook di New Hampshire menebang satu kawasan tadahan kecil pada 1960-an, sungainya membawa jauh lebih banyak air dan nitrat daripada kawasan tadahan yang tidak ditebang di sebelahnya.</p>
      <p><b>Karbon dan udara bersih.</b> Hutan menyerap bahan pencemar dan menyimpan karbon. Menebang dan membakar pokok membebaskan karbonnya sebagai CO<sub>2</sub>, yang menambah perubahan iklim.</p>
      <p><b>Rajah.</b> Cerun bukit dengan ${M.N_TREES} pokok; satu blok ${M.N_CUT} ditebang. Dalam hujan tanah blok yang gondol (merah) hanyut ke sungai, sementara hutan di sebelahnya bertahan. Kemudian blok itu tumbuh semula, yang dalam hutan sebenar mengambil masa berdekad-dekad.</p>`,
    cam: { target: [ST.clear, 0, 0.6], az: 4, el: 30, dist: 31 }, lit: 'erosion', look: {}, scene: 'clear',
    fig: "Cerun bukit yang ditebang habis dalam hujan",
  },
  {
    kicker: '5.3', title: "Revolusi Hijau", sub: "lebih banyak bijirin daripada setiap hektar",
    body: `
      <p class="lede"><b>Revolusi Hijau</b> ialah peralihan kepada kaedah pertanian baharu, dari pertengahan abad ke-20, untuk meningkatkan pengeluaran makanan. Ia berjaya, dengan hasil positif dan negatif.</p>
      <p><b>Kaedahnya.</b> Varieti hasil tinggi, seperti gandum batang pendek Norman Borlaug, mula-mula ditanam di Mexico dan kemudian di India dan Pakistan, yang meletakkan lebih banyak bahagian setiap pokok ke dalam bijirin; kemudian, tanaman diubah suai secara genetik (GMO). Baja sintetik, pengairan dan racun perosak untuk memberi makan, air dan melindunginya. Dan <b>mekanisasi</b>: traktor dan penuai gabung menggantikan manusia dan haiwan.</p>
      <table class="data">
        <tr><th>tahun</th>${M.YIELD.map(([yr]) => `<td>${yr}</td>`).join('')}</tr>
        <tr><th>hasil bijirin dunia (t/ha)</th>${M.YIELD.map(([, v]) => `<td>${F(v, 2)}</td>`).join('')}</tr>
      </table>
      <p>Hasil bijirin dunia meningkat daripada kira-kira ${F(y0[1], 2)} tan sehektar pada ${y0[0]} kepada kira-kira ${F(yN[1], 2)} pada ${yN[0]}, ${F(M.YIELD_X, 0)} kali ganda, sementara keluasan yang ditanam bertambah jauh lebih sedikit (angka anggaran, daripada FAO).</p>
      <p><b>Positif.</b> Lebih banyak makanan daripada tanah yang sama, jadi kurang hutan dan padang rumput perlu dibersihkan, dan mekanisasi meningkatkan keuntungan dan kecekapan ladang.</p>
      <p><b>Negatif.</b> Jentera menggunakan bahan api fosil, dan baja nitrogen sintetik dibuat dengan gas asli, jadi pertanian menjadi bergantung kepadanya. Air larian baja menyebabkan eutrofikasi; pengairan menyusutkan akuifer dan boleh memasinkan tanah; perosak berevolusi menjadi rintang terhadap racun perosak. Ladang yang ditanam dengan satu varieti hasil tinggi (<b>monokultur</b>) kehilangan kepelbagaian genetik, jadi satu penyakit sahaja boleh melanda semuanya.</p>`,
    cam: { target: [ST.green - 0.3, 0.2, 0], az: -4, el: 8, dist: 34 }, lit: 'cereal', look: {}, scene: 'green',
    fig: "Hasil bijirin dunia",
  },
  {
    kicker: '5.4', title: "Kesan amalan pertanian", sub: "pembajakan, tebang-dan-bakar dan baja",
    body: `
      <p class="lede">Beberapa amalan pertanian yang lazim merosakkan tanah yang menjadi tempat bergantungnya: pembajakan, pertanian tebang-dan-bakar, dan penggunaan baja berlebihan.</p>
      <p><b>Pembajakan</b> mencampur dan membalikkan tanah untuk menimbus rumpai dan menyediakan batas semaian. Ia membiarkan tanah gembur dan gondol, jadi ia meningkatkan hakisan tanah atas dan kehilangan bahan organiknya, dan menambah habuk (zarah terampai) ke udara. Dalam rajah, hujan yang sama membawa jauh lebih banyak tanah (merah) dari ladang yang dibajak berbanding ladang tanpa bajak, tempat sisa tanaman tahun lalu menutupi tanah.</p>
      <p><b>Pertanian tebang-dan-bakar</b> menebang dan membakar hutan untuk membersihkan tanah bagi tanaman. Abu menyuburkan tanah, tetapi hanya untuk beberapa tahun; kemudian petani berpindah dan membersihkan lebih banyak. Pembakaran membebaskan CO<sub>2</sub> dan gas rumah hijau lain serta memusnahkan habitat.</p>
      <p><b>Baja.</b> Baja <b>sintetik</b> membekalkan nitrogen, fosforus dan kalium dalam bentuk yang boleh diserap tumbuhan serta-merta, tetapi tiada bahan organik. Baja <b>organik</b> seperti najis haiwan dan kompos menambah bahan organik dan membebaskan nutriennya dengan perlahan. Apa sahaja yang tidak diserap tanaman boleh meninggalkan ladang.</p>
      <p><b>Rajah.</b> ${M.FERT.applied} kg nitrogen sehektar ditabur (sebuah ladang hipotesis); tanaman menyerap kira-kira separuh, ${M.N_UPTAKE} kg (hitam). Nitrat sangat larut dan tidak ditahan oleh zarah tanah, jadi sebahagian besar daripada ${M.N_LOST} kg yang lain larut resap ke air bawah tanah atau hanyut (merah), tempat ia boleh mencemari air minuman dan menyebabkan eutrofikasi. Fosfat melekat pada zarah tanah, jadi ia keluar bersama tanah yang terhakis.</p>`,
    cam: { target: [ST.till, -0.6, 0], az: 8, el: 24, dist: 29 }, lit: 'soilloss', look: {}, scene: 'till',
    fig: "Ladang yang dibajak dan tidak dibajak",
  },
  {
    kicker: '5.5', title: "Kaedah pengairan", sub: "kira-kira 70% air tawar yang digunakan manusia untuk pertanian",
    body: `
      <p class="lede">Pada skala global, kira-kira ${pct(M.AG_SHARE)} penggunaan air tawar manusia digunakan untuk pertanian, kebanyakannya untuk mengairi tanaman. Cara air sampai ke ladang menentukan berapa banyak yang terbuang.</p>
      <table class="data">
        <tr><th>kaedah</th><th>cara</th><th>hilang melalui penyejatan dan air larian</th></tr>
        ${M.IRRIG.map(m => `<tr><td>${m.name}</td><td>${m.how}</td><td>kira-kira ${pct(m.lost)}</td></tr>`).join('')}
      </table>
      <p>Pengairan <b>alur</b> murah tetapi kehilangan kira-kira satu pertiga airnya. Pengairan <b>banjir</b> boleh menyebabkan tanah bergenang air. Sistem <b>sembur</b> kehilangan kurang, tetapi lebih mahal dan memerlukan tenaga untuk mengepam. Pengairan <b>titis</b> ialah yang paling cekap, tetapi kosnya bermakna ia kurang digunakan secara meluas.</p>
      <p><b>Contoh.</b> Akar ladang memerlukan ${k(NEED)} m³ air. Petani mesti membekalkan ${k(NEED)}/(1 − bahagian hilang): ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${k(Math.round(NEED / (1 - m.lost)))} m³`).join(', ')}.</p>
      <p><b>Genangan air</b>: terlalu banyak air meresap ke ladang, aras air bawah tanah naik, dan akar, yang kekurangan udara, tidak dapat menyerap air. <b>Pemasinan</b>: air pengairan membawa garam terlarut, dan apabila ia tersejat garam itu tertinggal; selama bertahun-tahun tanah menjadi toksik kepada tumbuhan. Pengairan titis, dan membilas tanah dengan air tawar, boleh mencegahnya.</p>
      <p><b>Akuifer</b> boleh susut dengan teruk apabila dipam untuk pengairan lebih pantas daripada ia terisi semula, seperti yang berlaku kepada Akuifer Ogallala di bawah Great Plains A.S.</p>`,
    cam: { target: [ST.irrig, 0.1, 0], az: 0, el: 24, dist: 35 }, lit: 'drip', look: {}, scene: 'irrig',
    fig: "Empat cara pengairan",
  },
  {
    kicker: '5.6', title: "Kaedah kawalan perosak", sub: "racun perosak, daya tahan dan tanaman kejuruteraan",
    body: `
      <p class="lede">Kawalan perosak mengurangkan kerosakan tanaman oleh perosak dan meningkatkan hasil tanaman. Alatnya yang lazim ialah bahan kimia: racun rumpai, racun kulat, racun tikus dan racun serangga, yang bersama-sama dipanggil racun perosak.</p>
      <p><b>Daya tahan.</b> Racun perosak ialah agen pemilih yang kuat. Beberapa individu dalam populasi perosak membawa ciri boleh warisi yang membolehkannya terus hidup. Ia hidup, membiak, dan menurunkan ciri itu, jadi selepas beberapa generasi racun perosak hampir tidak berkesan. (Oleh sebab manusia yang mengenakan pemilihan itu, ia ialah satu bentuk pemilihan buatan.) Petani kemudian menyembur lebih banyak, atau bertukar kepada bahan kimia baharu.</p>
      <p><b>Rajah</b> (hipotesis). ${pct(R.p0)} serangga pada mulanya berdaya tahan. Setiap penyemburan membunuh ${pct(1 - R.sS)} serangga yang rentan tetapi hanya ${pct(1 - R.sR)} yang berdaya tahan, dan yang terselamat membiak semula kepada bilangan yang sama. Bahagian berdaya tahan selepas satu penyemburan ialah</p>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}\,p}{${R.sR}\,p + ${R.sS}(1-p)}`)}</div>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}(${R.p0})}{${R.sR}(${R.p0}) + ${R.sS}(${1 - R.p0})} = ${F(M.pGen(1), 3)}`)}</div>
      <p>jadi ia meningkat daripada ${pct(R.p0)} kepada ${F(100 * M.pGen(1), 0)}%, ${F(100 * M.pGen(2), 0)}% dan ${F(100 * M.pGen(3), 0)}% dalam tiga generasi.</p>
      <p><b>Kemudaratan di luar perosak.</b> Racun perosak boleh membunuh spesies bukan sasaran, seperti pendebunga dan pemangsa yang memakan perosak, dan boleh mengalir bersama air larian ke dalam air.</p>
      <p><b>Tanaman kejuruteraan genetik</b> boleh dibuat lebih berdaya tahan terhadap perosak dan penyakit: jagung dan kapas Bt menghasilkan protein yang toksik kepada serangga tertentu, dan tanaman toleran racun rumpai terselamat daripada semburan yang membunuh rumpai. Tetapi menanam varieti kejuruteraan yang sama di mana-mana mengurangkan kepelbagaian genetik tanaman, dan penggunaan banyak satu racun rumpai telah memilih rumpai yang berdaya tahan.</p>`,
    cam: { target: [ST.pests + 1, -0.4, 0], az: 4, el: 16, dist: 34 }, lit: 'resistant', look: {}, scene: 'pests',
    fig: "Pemilihan untuk daya tahan",
  },
  {
    kicker: '5.7', title: "Kaedah pengeluaran daging", sub: "ladang penggemukan dan CAFO, ragutan giliran dan ragutan bebas",
    body: `
      <p class="lede">Daging dihasilkan di ladang penggemukan dan <b>operasi pemberian makan haiwan tertumpu (CAFO)</b>, dan dalam sistem berasaskan padang ragut seperti <b>ragutan giliran</b> dan <b>ragutan bebas</b>.</p>
      <p><b>CAFO</b> menempatkan haiwan di ruang terkurung dan memberinya makanan berasaskan bijirin dan soya. Ia boleh lebih cekap dari segi ekonomi, yang merendahkan kos kepada pengguna. Tetapi ia memekatkan najis: najis CAFO boleh mencemarkan laluan air berhampiran jika tidak diurus dengan betul. Dan penggunaan antibiotik secara rutin dalam CAFO boleh menyumbang kepada risiko global daya tahan antibiotik.</p>
      <p>Sistem <b>ragut bebas atau berasaskan padang ragut</b> membenarkan haiwan makan rumput atau makanan ternakan sepanjang kebanyakan hayatnya. Najisnya membekalkan nutrien kepada tanah padang ragut, tetapi air larian dan hakisan kekal sebagai risiko jika haiwan disimpan pada ketumpatan tinggi. Ragutan giliran boleh menjadikan sistem ini lebih lestari. Ia memerlukan lebih banyak tanah, yang menaikkan kos kepada pengguna, dan tidak semua sistem ragut bebas bebas antibiotik.</p>
      <p><b>Daging dan sumber.</b> Pengeluaran daging memerlukan lebih banyak tanah, air dan tenaga bagi setiap gram protein berbanding makanan tumbuhan, dan ia menambah pencemaran nutrien dan gas rumah hijau seperti metana (daripada pencernaan ruminan dan daripada najis). Kesannya berbeza mengikut jenis ternakan dan amalan yang digunakan:</p>
      <table class="data">
        <tr><th>setiap 100 g protein</th><th>tanah (m²)</th><th>gas rumah hijau (kg CO<sub>2</sub>-eq)</th></tr>
        ${M.PROTEIN.map(p => `<tr><td>${p.food}</td><td>${p.land}</td><td>${p.ghg}</td></tr>`).join('')}
      </table>
      <p>(Median global, Poore dan Nemecek, 2018.) Daging lembu daripada kumpulan lembu daging memerlukan kira-kira ${Math.round(beef.land / poultry.land)} kali ganda tanah ayam dan ${Math.round(beef.land / tofu.land)} kali ganda tanah tauhu untuk protein yang sama.</p>`,
    cam: { target: [ST.cafo, -0.2, 0.6], az: 6, el: 32, dist: 34 }, lit: 'manure', look: {}, scene: 'cafo',
    fig: "Sebuah CAFO dan sebuah padang ragut",
  },
  {
    kicker: '5.7', title: "Ragutan berlebihan dan penggurunan", sub: "lebih banyak haiwan daripada yang dapat ditumbuhkan semula oleh rumput",
    body: `
      <p class="lede"><b>Ragutan berlebihan</b> berlaku apabila populasi ternakan melebihi keupayaan tanah untuk menjana semula tumbuhan.</p>
      <p>Ia mengurangkan litupan tumbuhan, dan tanah kosong terhakis dan dipijak menjadi tanah termampat; ketiga-tiganya mengurangkan kesuburan tanah. Ragutan berlebihan juga mengurangkan biodiversiti dan merendahkan karbon yang tersimpan dalam tumbuhan dan tanah.</p>
      <p><b>Penggurunan.</b> Di kawasan gersang dan separa gersang, ragutan berlebihan boleh membawa kepada <b>penggurunan</b>: tanah yang produktif merosot menjadi tanah seperti gurun yang tidak lagi dapat menyokong banyak kehidupan tumbuhan. Usaha pemulihan, pemuliharaan tanah, dan amalan ragutan yang lebih baik boleh memperlahankan atau membalikkannya.</p>
      <p><b>Rajah.</b> Di sebelah kiri, ${M.GRAZE.n} haiwan meragut satu padang ragut tanpa rehat. Rumput dimakan lebih cepat daripada ia tumbuh semula, tanah menjadi kosong dan ditiup serta dibasuh pergi (merah); hanya apabila kumpulan haiwan itu dikeluarkan barulah rumput kembali. Di sebelah kanan, ${M.GRAZE.n} haiwan yang sama dipindahkan melalui ${M.GRAZE.paddocks} petak ragut secara bergilir, suku masa pada setiap satu: setiap petak diragut hingga separuh, kemudian berehat tiga kali lebih lama semasa ia tumbuh semula. Itulah <b>ragutan giliran</b>, yang boleh mencegah atau mengurangkan kerosakan.</p>
      <p><b>Makan kurang daging</b>, terutamanya daripada ruminan seperti lembu dan biri-biri, boleh merendahkan pelepasan CO<sub>2</sub> dan N<sub>2</sub>O, memelihara air tawar, dan mengurangkan pergantungan pada antibiotik dan hormon pertumbuhan. Makanan yang lebih baik dan pertanian ketepatan juga boleh mengurangkan kesannya. Seberapa besar manfaat ini bergantung pada kaedah pengeluaran, dan pada cara tanah yang tidak lagi digunakan untuk ternakan itu diurus selepas itu.</p>`,
    cam: { target: [ST.graze, -1, 0.2], az: 0, el: 40, dist: 30 }, lit: 'dust', look: {}, scene: 'graze',
    fig: "Ragutan berterusan dan ragutan giliran",
  },
  {
    kicker: '5.8', title: "Kesan penangkapan ikan berlebihan", sub: "menangkap ikan lebih cepat daripada pembiakannya",
    body: `
      <p class="lede">Penangkapan ikan berlebihan telah menjadikan sesetengah spesies ikan amat jarang. Itu mengurangkan biodiversiti dalam sistem akuatik dan menjejaskan orang yang bergantung pada perikanan untuk makanan dan pendapatan.</p>
      <p><b>Berapa banyak yang boleh ditangkap?</b> Populasi ikan tumbuh semula paling pantas pada kira-kira separuh muatan tampungnya. Tangkapan terbesar yang dapat dikekalkan tahun demi tahun ialah <b>hasil lestari maksimum</b> (MSY). Bagi pertumbuhan logistik dengan kadar <i>r</i> dan muatan tampung <i>K</i>:</p>
      <div class="eq">${tex(String.raw`\text{MSY} = \frac{rK}{4} = \frac{${FI.r} \times ${k(FI.K)}}{4} = ${M.MSY}\ \text{thousand t per year}`)}</div>
      <p><b>Rajah</b> (perikanan hipotesis). Armada menangkap ${FI.H} ribu tan setahun, lebih daripada ${M.MSY} yang dapat diganti oleh stok. Stok mengecil, yang memperlahankan pertumbuhan semulanya lagi, dan ia runtuh: menjelang tahun ${Math.round(M.BAN)} ia tinggal ${FI.low} ribu tan, sepersepuluh daripada kapasitinya, dan penangkapan ikan dihentikan. Di bawah moratorium, stok ini pulih dalam kira-kira ${Math.round(FI.years - M.BAN)} tahun.</p>
      <p>Keruntuhan sebenar selalunya lebih lambat pulih. Kanada menutup perikanan kod utara di luar Newfoundland pada 1992, menyebabkan puluhan ribu orang hilang pekerjaan; beberapa dekad kemudian kod masih jauh di bawah bilangan asalnya.</p>
      <p><b>Kerosakan lanjut.</b> <b>Tangkapan sampingan</b>, iaitu ikan, penyu, lumba-lumba dan burung laut yang tidak dikehendaki yang tertangkap dalam jaring, dibunuh dan dibuang semula. Pukat tunda dasar mengikis habitat dasar laut. Apabila ikan pemangsa besar habis ditangkap, armada beralih kepada spesies yang lebih kecil di aras bawah web makanan.</p>
      <p><b>Penyelesaian</b> termasuk had tangkapan yang ditetapkan di bawah MSY, kawasan perlindungan marin yang melarang penangkapan ikan, dan peralatan yang membolehkan tangkapan sampingan terlepas.</p>`,
    cam: { target: [ST.fish - 0.8, -0.3, 0], az: -6, el: 8, dist: 35 }, lit: 'catch', look: {}, scene: 'fish',
    fig: "Perikanan yang runtuh",
  },
  {
    kicker: '5.9', title: "Kesan perlombongan", sub: "lapisan penutup, bijih bergred lebih rendah dan saliran berasid",
    body: `
      <p class="lede">Apabila bijih yang paling mudah dicapai habis dilombong, perlombongan beralih kepada bijih bergred lebih rendah. Mencapainya memerlukan lebih banyak tenaga, air dan penggalian, jadi ia menghasilkan lebih banyak sisa dan pencemaran.</p>
      <p><b>Gred bijih.</b> Pada gred ${pct(M.ORE.gradeOld)} logam, ${M.rockPer(M.ORE.gradeOld)} tan bijih memberikan satu tan logam; pada ${F(100 * M.ORE.grade, 1)}%, ia memerlukan ${M.rockPer(M.ORE.grade)} tan, empat kali batuan untuk digali, dihancurkan dan dilupuskan, sebelum mengira lapisan penutup di atasnya.</p>
      <p><b>Perlombongan permukaan</b> menyingkirkan sejumlah besar tanah dan batuan, iaitu <b>lapisan penutup</b>, untuk sampai ke bijih di bawah. Dalam <b>perlombongan jalur</b>, kaedah dalam rajah, satu jalur panjang digali pada satu masa dan lapisan penutupnya dicampakkan ke dalam lubang yang ditinggalkan oleh jalur sebelumnya. Ia menghapuskan tumbuhan, jadi tanah mudah terhakis. <b>Penyingkiran puncak gunung</b> meletupkan puncak gunung untuk sampai ke lapisan arang batu dan membuang batuan ke lembah di bawah. Lombong <b>lubang terbuka</b> menggali lubang yang semakin melebar.</p>
      <p><b>Perlombongan bawah permukaan</b> sampai ke bijih dalam melalui aci dan terowong. Ia mengganggu kurang tanah, tetapi lebih mahal dan lebih berbahaya kepada pelombong: runtuhan, letupan metana, dan penyakit paru-paru akibat habuk.</p>
      <p><b>Sisa.</b> <b>Tailing</b> ialah batuan hancur yang tinggal selepas bijih diekstrak; <b>sanga</b> ialah apa yang tinggal selepas peleburan. Hujan melalui batuan terdedah dan bahan buangan yang mengandungi mineral sulfida membentuk asid sulfurik, yang melarutkan logam: <b>saliran lombong berasid</b> (merah) yang boleh menjadikan sungai terlalu berasid dan toksik untuk kehidupan.</p>
      <p><b>Pemulihan tanah</b> memulihkan tanah yang dilombong: lubang ditambak semula, tanah diratakan semula, tanah atas dikembalikan dan kawasan itu ditanam semula.</p>`,
    cam: { target: [ST.mine - 1.4, -0.4, 0], az: 18, el: 22, dist: 31 }, lit: 'ore', look: {}, scene: 'mine',
    fig: "Sebuah lombong jalur",
  },
  {
    kicker: '5.10', title: "Kesan pembandaran", sub: "air, karbon dan perebakan bandar",
    body: `
      <p class="lede">Pembandaran mengubah tanah dan kitaran yang melaluinya: ia boleh menyusutkan sumber, mengganggu kitar air, dan menambah karbon ke atmosfera.</p>
      <p><b>Pencerobohan air masin.</b> Berhampiran pantai, air bumi tawar terapung di atas air laut yang lebih tumpat. Oleh sebab air laut ialah ${G.rhoS} g/cm³ dan air tawar ${G.rhoF}, air tawar sampai ${Math.round(M.GH_RATIO)} kali ganda lebih dalam di bawah paras laut berbanding ketinggian jadual air di atasnya (<i>h</i>, ketinggian jadual air; <i>d</i>, kedalaman air masin):</p>
      <div class="eq">${tex(String.raw`d = \frac{${G.rhoF}}{${G.rhoS} - ${G.rhoF}}\,h = ${Math.round(M.GH_RATIO)}h`)}</div>
      <p><b>Rajah.</b> Telaga sebuah bandar menyedut air dari ${G.wellDepth} m di bawah paras laut. Semasa jadual air di telaga berada ${F(wellTable(G.hHi), 1)} m di atas paras laut, air tawar sampai ${Math.round(M.iface(G.well, G.hHi))} m ke bawah. Apabila pengepaman merendahkannya kepada ${F(wellTable(G.hLo), 1)} m, air masin naik ke ${Math.round(M.iface(G.well, G.hLo))} m dan telaga menyedutnya masuk (merah). Setiap meter jadual air turun membolehkan air masin naik ${Math.round(M.GH_RATIO)} m.</p>
      <p><b>Permukaan tidak telap</b>, permukaan buatan manusia seperti jalan, bangunan, kaki lima dan tempat letak kereta, tidak membenarkan air sampai ke tanah. Kurang hujan mengisi semula air bumi, dan lebih banyak mengalir sebagai air larian, lebih cepat, jadi banjir meningkat lebih tinggi (5.13).</p>
      <p><b>Karbon.</b> Melalui pembakaran bahan api fosil dan melalui tapak pelupusan, yang membebaskan metana, pembandaran meningkatkan CO<sub>2</sub> dan gas rumah hijau lain di atmosfera.</p>
      <p><b>Perebakan bandar</b> ialah peralihan penduduk daripada bandar yang padat ke pinggir bandar berketumpatan rendah yang merebak ke tanah luar bandar. Ia menggantikan tanah pertanian dan habitat, dan perjalanan jauh dengan kereta membakar lebih banyak bahan api.</p>`,
    cam: { target: [ST.urban + 0.6, 0.6, 0], az: -2, el: 4, dist: 31 }, lit: 'salt', look: {}, scene: 'urban',
    fig: "Pencerobohan air masin di bawah sebuah bandar",
  },
  {
    kicker: '5.11', title: "Jejak ekologi", sub: "tanah dan air yang diperlukan untuk menyokong sesuatu cara hidup",
    body: `
      <p class="lede"><b>Jejak ekologi</b> membandingkan sumber yang dituntut oleh seseorang individu atau masyarakat, dan sisa yang dihasilkannya, dengan apa yang dapat dibekalkan oleh alam sekitar.</p>
      <p>Ia diukur sebagai luas tanah dan air yang produktif secara biologi yang diperlukan, dalam <b>hektar global</b> (hektar berproduktiviti purata dunia): tanah pertanian untuk makanan dan serat, tanah ragut, hutan untuk kayu balak, kawasan menangkap ikan, tanah di bawah bangunan dan jalan, dan hutan yang diperlukan untuk menyerap CO<sub>2</sub> daripada pembakaran bahan api fosil. <b>Biokapasiti</b> ialah kawasan yang sebenarnya tersedia.</p>
      <p><b>Rajah.</b> Purata jejak dunia ialah kira-kira ${FT.per} hektar global seorang; biokapasiti kira-kira ${FT.bio}. Jadi manusia menggunakan</p>
      <div class="eq">${tex(String.raw`\frac{${FT.per}}{${FT.bio}} = ${F(M.EARTHS, 2)}\ \text{Earths}`)}</div>
      <p>Perbezaan itu ditampung dengan menyusutkan stok: penangkapan ikan berlebihan, menebang hutan lebih cepat daripada tumbuh semula, dan membiarkan CO<sub>2</sub> terkumpul di udara. Pada cincin itu, pembaharuan tahun itu habis pada hari ${tex(String.raw`365 \times \frac{${FT.bio}}{${FT.per}} \approx ${M.OVERSHOOT_DAY}`)}, lewat Julai (Hari Lebihan Bumi; Global Footprint Network meletakkannya pada 1 Ogos pada 2024).</p>
      <p>Bahagian terbesar, kira-kira ${pct(FT.carbon)}, ialah karbon. <b>Jejak karbon</b> hanya mengira pelepasan gas rumah hijau, dalam tan setara CO<sub>2</sub>. Jejak berbeza dengan ketara: seseorang di negara berpendapatan tinggi biasanya mempunyai jejak beberapa kali ganda jejak seseorang di negara berpendapatan rendah.</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: -4, el: 8, dist: 35 }, lit: 'year', look: {}, scene: 'foot',
    fig: "Jejak dan biokapasiti",
  },
  {
    kicker: '5.12', title: "Pengenalan kepada kelestarian", sub: "menggunakan sumber tanpa menyusutkannya",
    body: `
      <p class="lede"><b>Kelestarian</b> bermakna manusia hidup di Bumi dan menggunakan sumbernya tanpa menyusutkannya untuk generasi akan datang.</p>
      <p><b>Hasil lestari</b> ialah jumlah sumber boleh diperbaharui yang boleh diambil tanpa mengurangkan bekalan sedia ada: tidak lebih daripada yang tumbuh semula. Ikan di dalam tasik, kayu balak di dalam hutan, air di dalam akuifer masing-masing ialah satu stok, diisi oleh pertumbuhan semula atau pengisian semula dan dikurangkan oleh apa yang kita ambil.</p>
      <p><b>Rajah</b> (hipotesis). Stok tumbuh semula sebanyak ${Y.R} unit setahun (biru). Tuaian (merah) berayun antara ${Y.R * (1 - Y.swing)} dan ${Y.R * (1 + Y.swing)} setahun. Selagi tuaian melebihi ${Y.R}, stok menurun, daripada ${Y.L0} kepada ${Math.round(M.stock(Y.run / 2))}; selagi ia di bawahnya, stok terisi semula. Secara purata sepanjang kitaran, tuaian sama dengan pertumbuhan semula, jadi stok bertahan. Ambil lebih daripada ${Y.R} setiap tahun dan ia menurun tanpa henti.</p>
      <p>(Bagi stok hidup, pertumbuhan semula itu sendiri bergantung pada saiz stok: hasil lestari maksimum 5.8 ialah tuaian terbesar yang dapat diganti oleh populasi ikan.)</p>
      <p><b>Penunjuk alam sekitar</b> menunjukkan sama ada kita berada pada laluan yang lestari:</p>
      <table class="data">
        <tr><th>penunjuk</th><th>apa yang ditunjukkan</th></tr>
        <tr><td>kepelbagaian biologi</td><td>kepelbagaian genetik, spesies dan ekosistem, serta kadar kepupusan</td></tr>
        <tr><td>pengeluaran makanan</td><td>sama ada tanah, air dan tanah mampu terus memberi makan populasi yang bertambah</td></tr>
        <tr><td>suhu dan CO<sub>2</sub></td><td>purata suhu permukaan global dan kepekatan CO<sub>2</sub> atmosfera</td></tr>
        <tr><td>populasi manusia</td><td>berapa ramai orang yang mesti disokong oleh sumber</td></tr>
        <tr><td>penyusutan sumber</td><td>seberapa cepat stok seperti bahan api fosil, mineral, hutan dan akuifer habis digunakan</td></tr>
      </table>`,
    cam: { target: [ST.yield + 0.3, -0.6, 0], az: -4, el: 10, dist: 29 }, lit: 'harvest', look: {}, scene: 'yield',
    fig: "Sebuah stok dan alirannya",
  },
  {
    kicker: '5.13', title: "Kaedah mengurangkan air larian bandar", sub: "membiarkan hujan meresap di tempat ia jatuh",
    body: `
      <p class="lede">Menurap sesebuah landskap menukar hujan yang akan meresap menjadi air larian. Lebih banyak air sampai ke sungai, lebih cepat, membawa minyak, logam, baja dan sampah, dan kurang mengisi semula air bumi.</p>
      <table class="data">
        <tr><th>tanah</th><th>evapo&shy;transpirasi</th><th>air larian</th><th>penyusupan cetek</th><th>penyusupan dalam</th></tr>
        ${M.COVER.map(c => `<tr><td>${c.name}</td><td>${c.et}%</td><td>${c.run}%</td><td>${c.shallow}%</td><td>${c.deep}%</td></tr>`).join('')}
      </table>
      <p>(Bahagian lazim hujan, daripada Kumpulan Kerja Pemulihan Sungai Antara Agensi Persekutuan A.S., 1998.) Daripada litupan semula jadi kepada bandar yang kebanyakannya berturap, air larian meningkat daripada ${M.COVER[0].run}% kepada ${M.COVER[3].run}%, ${F(M.COVER[3].run / M.COVER[0].run, 1)} kali ganda, dan penyusupan menurun daripada ${M.COVER[0].shallow + M.COVER[0].deep}% kepada ${M.COVER[3].shallow + M.COVER[3].deep}%. Dalam rajah, setiap titisan ialah 5% daripada hujan.</p>
      <p><b>Meningkatkan penyusupan.</b></p>
      <ul>
        <li><b>Turapan telap</b>, asfalt poros, konkrit atau paver yang membenarkan air lalu ke tanah di bawahnya.</li>
        <li><b>Menanam pokok</b> dan tumbuhan lain, yang akarnya membuka tanah dan daunnya memintas hujan serta mentranspirasikannya; taman hujan dan bumbung hijau melakukan hal yang sama dalam skala kecil.</li>
        <li><b>Lebih banyak pengangkutan awam</b>, supaya kurang jalan dan tempat letak kereta diperlukan.</li>
        <li><b>Membina ke atas, bukan ke luar</b>: bangunan yang lebih tinggi menempatkan lebih ramai orang pada tanah berturap yang lebih sedikit.</li>
      </ul>`,
    cam: { target: [ST.runoff, -0.8, 0], az: 14, el: 16, dist: 35 }, lit: 'runoff', look: {}, scene: 'runoff',
    fig: "Ke mana hujan pergi",
  },
  {
    kicker: '5.14', title: "Pengurusan perosak bersepadu", sub: "banyak kaedah, dan bahan kimia sebagai pilihan terakhir",
    body: `
      <p class="lede"><b>Pengurusan perosak bersepadu (IPM)</b> menggabungkan kaedah untuk mengawal spesies perosak dengan berkesan sambil mengurangkan gangguan kepada alam sekitar.</p>
      <p><b>Kaedahnya.</b> <b>Biokawalan</b>, melepaskan pemangsa, parasit atau penyakit semula jadi perosak. <b>Tanaman selingan</b>, menanam dua atau lebih tanaman bersama supaya perosak menemui kurang perumahnya dan tanaman tambahan melindungi pemangsa. <b>Penggiliran tanaman</b>, menukar tanaman setiap musim supaya perosak yang bergantung pada satu tanaman pupus. Dan pemantauan: petani memeriksa ladang mereka dan bertindak hanya apabila perosak mencapai <b>ambang tindakan</b>, aras apabila kerosakan akan menelan kos lebih besar daripada kawalan. Racun perosak disimpan sebagai pilihan terakhir, digunakan dalam jumlah kecil dan tersasar.</p>
      <p><b>Rajah</b> (hipotesis). Afid membiak pada tanaman. Jika dibiarkan, ia akan mencapai ${I.K} setiap pokok (lengkung kelabu). Pemeriksaan mendapatinya pada ambang ${I.thr} pada hari ${Math.round(M.T_THR)}; kumbang kura-kura (biru) dilepaskan, dan afid menurun kepada ${Math.round(M.aphids(I.days))} setiap pokok menjelang hari ${I.days}, tanpa racun serangga disembur.</p>
      <p><b>Manfaat.</b> IPM mengurangkan risiko yang ditimbulkan oleh racun perosak kepada hidupan liar, bekalan air dan kesihatan manusia, dan ia memperlahankan evolusi daya tahan (5.6), kerana lebih sedikit perosak terdedah kepada mana-mana satu bahan kimia.</p>
      <p><b>Kelemahan.</b> Ia boleh rumit dan mahal: ia memerlukan pengetahuan tentang setiap perosak, masa untuk memeriksa, dan kesabaran semasa pemangsa bekerja.</p>`,
    cam: { target: [ST.ipm, -0.4, 0], az: -4, el: 6, dist: 32 }, lit: 'ladybugs', look: {}, scene: 'ipm',
    fig: "Afid dan pemangsanya",
  },
  {
    kicker: '5.15', title: "Pertanian lestari", sub: "mengekalkan tanah dan kesuburannya",
    body: `
      <p class="lede">Pertanian lestari menghasilkan makanan tanpa merosakkan tanah, air dan biodiversiti yang menjadi tumpuan tuaian akan datang. Tugas pertamanya ialah <b>pemuliharaan tanah</b>: tanah atas terbentuk dalam tempoh berabad-abad dan boleh hilang dalam beberapa ribut.</p>
      <table class="data">
        <tr><th>kaedah</th><th>bagaimana ia menahan tanah</th></tr>
        <tr><td>pembajakan kontur</td><td>baris dibajak merentasi cerun, mengikut kontur, supaya setiap alur menangkap air dan bukannya menyalurkannya menuruni bukit</td></tr>
        <tr><td>penerasan</td><td>anak tangga rata dipotong pada cerun curam: air berhenti pada setiap anak tangga dan meresap</td></tr>
        <tr><td>pemecah angin</td><td>baris pokok yang memperlahankan angin merentasi ladang, supaya kurang tanah ditiup pergi</td></tr>
        <tr><td>tanaman saka</td><td>tumbuhan yang hidup bertahun-tahun, supaya akarnya menahan tanah dan ia tidak dibajak setiap musim</td></tr>
        <tr><td>pertanian tanpa bajak</td><td>biji benih ditanam menerusi sisa tahun lalu, yang menutup dan melindungi tanah</td></tr>
        <tr><td>tanaman berjalur</td><td>tanaman berbaris diselang-seli dengan tanaman penutup yang tumbuh rapat yang menangkap apa yang dibasuh dari jalur kosong</td></tr>
      </table>
      <p><b>Rajah.</b> Ribut yang sama pada dua cerun. Baris yang menuruni cerun terus menjadikan setiap alur sebagai saluran, dan tanah (merah) dibasuh ke bawah; teres menahan air pada setiap anak tangga.</p>
      <p><b>Kesuburan tanah.</b> <b>Penggiliran tanaman</b> menyelang-selikan tanaman supaya tiada satu nutrien pun dikuras tahun demi tahun; legum dalam penggiliran menambah nitrogen melalui bakteria nodul akarnya. <b>Baja hijau</b> ialah tanaman penutup yang dibajak kembali ke dalam tanah untuk menambah bahan organik dan nutrien. <b>Batu kapur</b> (kalsium karbonat) meneutralkan tanah berasid supaya nutrien menjadi tersedia kepada tanaman.</p>
      <p><b>Ragutan giliran</b> memindahkan ternakan secara berkala antara padang ragut supaya tiada satu kawasan pun diragut berlebihan (5.7).</p>`,
    cam: { target: [ST.terrace, -0.8, 0], az: 30, el: 22, dist: 26 }, lit: 'washoff', look: {}, scene: 'terrace',
    fig: "Teres dan baris menuruni cerun",
  },
  {
    kicker: '5.16', title: "Akuakultur", sub: "membela ikan dan kerang-kerangan dalam kurungan",
    body: `
      <p class="lede"><b>Akuakultur</b> ialah penternakan ikan, kerang-kerangan dan tumbuhan akuatik dalam kolam, tangki atau kurungan jaring. Pada ${M.AQUA.year} ia menghasilkan ${pct(M.AQUA.share)} haiwan akuatik dunia, lebih daripada tangkapan liar buat pertama kali (FAO, 2024).</p>
      <p><b>Mengapa ia berkembang.</b> Ia sangat cekap menghasilkan makanan, ia hanya memerlukan kawasan air yang kecil, dan ia menggunakan sedikit bahan api berbanding armada penangkap ikan. Ia juga boleh mengurangkan tekanan ke atas stok liar yang ditangkap berlebihan.</p>
      <p><b>Masalahnya.</b></p>
      <ul>
        <li><b>Sisa.</b> Makanan yang tidak dimakan, najis dan ubat mengalir keluar daripada kurungan terbuka (merah), menambah nutrien yang boleh menyebabkan eutrofikasi; air sisa akuakultur boleh mencemarkan air di sekelilingnya.</li>
        <li><b>Terlepas.</b> Ikan ternakan yang terlepas mungkin bersaing atau membiak dengan ikan liar, melemahkan penyesuaian populasi liar.</li>
        <li><b>Penyakit.</b> Ikan yang disimpan pada ketumpatan tinggi lebih kerap dijangkiti penyakit dan parasit, dan ini boleh merebak kepada ikan liar yang berenang melepasi (biru).</li>
      </ul>
      <p>Spesies karnivor seperti salmon juga diberi makan tepung ikan yang dibuat daripada ikan tangkapan liar. Tangki tertutup yang merawat dan mengitar semula airnya mengelakkan kebanyakan masalah ini, dengan kos yang lebih tinggi.</p>`,
    cam: { target: [ST.aqua, -0.9, 0], az: 6, el: 22, dist: 29 }, lit: 'escapee', look: {}, scene: 'aqua',
    fig: "Sebuah kurungan jaring di teluk",
  },
  {
    kicker: '5.17', title: "Perhutanan lestari", sub: "menebang hutan tanpa kehilangannya",
    body: `
      <p class="lede">Hutan boleh dituai secara lestari: dengan mengambil tidak lebih banyak kayu daripada yang tumbuh semula, dan dengan melindungi tanah, air dan hidupan liar yang bergantung padanya.</p>
      <p><b>Perhutanan lestari dari segi ekologi</b> mengekalkan hutan berdiri. Dalam <b>pembalakan terpilih</b>, hanya sebahagian pokok, biasanya yang matang, dibuang, sedikit demi sedikit, jadi kanopi, akar dan habitat kekal. Penimbal pokok yang tidak ditebang ditinggalkan di sepanjang sungai.</p>
      <p><b>Rajah</b> (hipotesis). Sebuah dusun ${M.STAND.n} pokok pelbagai umur. Setiap pokok ditebang apabila matang (merah) dan anak benih ditanam di tempatnya; oleh sebab umur tersebar sekata, beberapa pokok ditebang pada satu masa dan hutan tidak pernah lenyap.</p>
      <p><b>Penghutanan semula</b> menanam semula pokok di tempat hutan telah ditebang atau dibakar. Menggunakan dan membeli <b>produk kayu kitar semula</b> mengurangkan permintaan untuk kayu balak baharu.</p>
      <p><b>Patogen dan serangga</b> dikawal dengan pengurusan perosak bersepadu (5.14) dan dengan membuang pokok yang terjejas sebelum wabak merebak.</p>
      <p><b>Pembakaran terancang</b> menyalakan kebakaran kecil dalam keadaan terkawal untuk membersihkan daun mati, dahan dan semak yang terkumpul di lantai hutan. Dengan kurang bahan api, kebakaran semula jadi kurang kerap dan kurang teruk; banyak hutan, dan sesetengah spesies, bergantung pada kebakaran untuk memperbaharui diri.</p>`,
    cam: { target: [ST.forest, -0.4, 0], az: 10, el: 22, dist: 26 }, lit: 'select', look: {}, scene: 'forest',
    fig: "Pembalakan terpilih",
  },
];

const n = s => M.cows(s.c);
const fishYr = s => Math.max(M.fishT(s.c), 0.05);
const ipmDay = s => Math.max(M.ipmT(s.c), 0.2);
const gh = s => M.ghHead(s.c);
const strip = s => M.stripAt(s.c);
export const PLATES = {
  // 5.1
  pasture: { text: `Padang ragut bersama: tiada siapa memilikinya dan mana-mana daripada ${H.herders} penternak boleh meragut di situ.`, facts: s => [["lembu kini", `${n(s)}`]] },
  grass: { text: "Rumput. Lebih banyak lembu berkongsinya, jadi setiap satu mendapat kurang dan memberi kurang susu; rajah melukisnya lebih pendek apabila kumpulan bertambah.", facts: s => [["susu setiap lembu", `${F(M.perCow(n(s)), 1)} L/day`]] },
  herd: { text: `Sehingga ${M.BEST} lembu, menambah satu lagi masih menaikkan jumlah susu padang ragut.`, facts: s => [['cows', `${Math.min(n(s), M.BEST)}`]] },
  extra: { text: `Lembu selepas ${M.BEST}: setiap satu membayar penternak yang menambahnya, tetapi merugikan yang lain dengan lebih banyak susu daripada yang diberikannya. Penambahan berhenti membawa pulangan hanya pada ${M.STOP}.`, facts: s => [["lembu tambahan", `${Math.max(0, n(s) - M.BEST)}`], ["kepada penternak yang menambah satu", `${F(M.gainToHerder(n(s)), 1)} L/day`], ["kepada padang ragut secara keseluruhan", `${F(M.changeToAll(n(s)), 1)} L/day`]] },
  herders: { text: "Lima penternak, masing-masing membuat keputusan sendiri. Tiada siapa boleh menghalang yang lain daripada menambah seekor lembu.", facts: () => [['herders', `${H.herders}`]] },
  milk: { text: `Jumlah susu melawan bilangan lembu: n × ${H.v0}(1 − n/${H.max}). Ia memuncak pada ${M.BEST} lembu.`, facts: s => [['cows', `${n(s)}`], ["jumlah susu", `${k(Math.round(M.total(n(s))))} L/day`]] },
  // 5.2
  hill: { text: "Lereng bukit berhutan yang melandai ke sebatang sungai.", facts: () => [] },
  stream: { text: "Sungai di bawah. Kelodak daripada tebangan habis mengeruhkannya, dan tanpa naungan airnya menjadi panas.", facts: () => [] },
  forest: { text: "Hutan yang tidak ditebang. Akar menahan tanah, daun dan sampah memecahkan hujan, dan kanopi menaungi tanah.", facts: () => [['trees', `${M.N_TREES - M.N_CUT}`]] },
  cut: { text: "Blok tebangan habis: setiap pokok ditebang sekaligus. Hanya tunggul yang tinggal untuk menahan tanah sehingga pokok baharu membesar.", facts: s => [["pokok berdiri", `${M.cutSize(M.clearAt(s.c)) > 0.5 ? M.N_CUT : 0} of ${M.N_CUT}`]] },
  rain: { text: "Hujan. Di atas hutan ia dipintas dan meresap; di atas tanah kosong ia mengalir sebagai air larian.", facts: () => [] },
  erosion: { text: "Tanah dibasuh daripada blok yang dibersihkan, ke dalam sungai.", facts: () => [] },
  // 5.3
  cereal: { text: "Hasil bijirin dunia, tan bijirin setiap hektar (anggaran, FAO).", facts: s => { const yr = M.grYear(s.c); return [['year', `${Math.round(yr)}`], ['yield', `${F(M.yieldAt(yr), 2)} t/ha`]]; } },
  field: { text: "Ladang gandum: batangnya kekal sama dan kepala bijirin dilukis berkadaran dengan hasil.", facts: () => [] },
  heads: { text: "Bijirin. Varieti hasil tinggi meletakkan lebih banyak bahagian setiap tumbuhan ke dalam bijirin, dengan adanya air dan baja.", facts: s => [['yield', `${F(M.yieldAt(M.grYear(s.c)), 2)} t/ha`]] },
  inputs: { text: "Apa yang diperlukan oleh hasil tinggi: pengairan, baja sintetik, racun perosak, dan jentera yang berjalan dengan bahan api fosil.", facts: () => [] },
  // 5.4
  groundwater: { text: "Air bumi di bawah ladang. Nitrat yang larut lesap mencemarkannya, dan telaga menyedutnya untuk diminum.", facts: () => [] },
  ditch: { text: "Parit saliran: air larian membawa tanah dan nutrien dari ladang ke sungai.", facts: () => [] },
  tilled: { text: "Ladang yang dibajak: dibajak, gembur dan kosong di antara tanaman, jadi hujan melepaskan tanahnya dan membawanya pergi.", facts: () => [] },
  notill: { text: "Ladang tanpa bajak: biji benih ditanam menerusi sisa tahun lalu, yang melindungi tanah daripada hujan dan menahan air.", facts: () => [] },
  rain2: { text: "Hujan yang sama pada kedua-dua ladang.", facts: () => [] },
  soilloss: { text: "Tanah atas yang dibasuh: paling banyak dari ladang yang dibajak, sedikit dari ladang yang bertutup.", facts: () => [] },
  nitrate: { text: "Nitrogen baja. Tanaman menyerap kira-kira separuh; nitrat, larut dan tidak ditahan oleh tanah, melarut lesap ke arah air bumi.", facts: () => [['applied', `${M.FERT.applied} kg/ha`], ["diserap", `${M.N_UPTAKE} kg/ha`], ["larut lesap atau dibasuh pergi", `${M.N_LOST} kg/ha`]] },
  // 5.5
  ...Object.fromEntries(M.IRRIG.map(m => [m.key, { text: `Pengairan ${m.name}: ${m.how}. Setiap titisan sama ada sampai ke akar (biru) atau hilang kepada penyejatan dan air larian (merah); bar di belakang memberikan bahagiannya.`, facts: () => [['lost', `about ${pct(m.lost)}`], [`untuk menghantar ${k(NEED)} m³ ke akar`, `${k(Math.round(NEED / (1 - m.lost)))} m³`]] }])),
  // 5.6
  crop: { text: "Ladang tanaman yang disembur dengan racun serangga yang sama pada setiap generasi.", facts: s => [['generation', `${M.resAt(s.c).g}`]] },
  susceptible: { text: "Serangga tanpa ciri daya tahan. Semburan membunuh hampir kesemuanya.", facts: () => [["terselamat daripada penyemburan", pct(R.sS)]] },
  resistant: { text: "Serangga dengan ciri daya tahan boleh warisi. Kebanyakannya terselamat daripada semburan, membiak, dan menurunkan ciri itu.", facts: s => { const g = M.resAt(s.c).g; return [['generation', `${g}`], ["bahagian berdaya tahan", `${F(100 * M.pGen(g), 1)}%`], ["terselamat daripada penyemburan", pct(R.sR)]]; } },
  boom: { text: "Boom semburan lalu sekali setiap generasi.", facts: () => [] },
  share: { text: "Bahagian populasi yang berdaya tahan, generasi demi generasi.", facts: s => { const g = M.resAt(s.c).g; return [['now', `${F(100 * M.pGen(g), 1)}%`], ['next', `${F(100 * M.pGen(g + 1), 1)}%`]]; } },
  // 5.7
  shed: { text: "Operasi pemberian makan haiwan tertumpu: haiwan dikurung pada ketumpatan tinggi dan diberi makan bijirin dan soya.", facts: () => [['animals', `${M.CAFO.n}`]] },
  feed: { text: "Makanan bijirin dan soya, ditanam di tanah pertanian di tempat lain dan dibawa masuk.", facts: () => [] },
  cafoherd: { text: "Kumpulan haiwan yang dikurung. Murah dibela bagi setiap haiwan, tetapi najisnya bertimbun di satu tempat, dan antibiotik sering diberi secara rutin.", facts: () => [['animals', `${M.CAFO.n}`]] },
  lagoon: { text: "Lagun najis. Jika ia bocor atau melimpah, nitrogen, fosforus dan bakteria sampai ke air.", facts: () => [] },
  stream2: { text: "Sebatang sungai di bawah kedua-dua sistem.", facts: () => [] },
  manure: { text: "Air larian najis daripada CAFO: nutrien yang menyebabkan eutrofikasi, dan bakteria.", facts: () => [] },
  pasture2: { text: "Padang ragut: jauh lebih banyak tanah untuk haiwan yang sama. Najisnya tersebar apabila jatuh dan memberi makan kepada tanah.", facts: () => [] },
  freerange: { text: "Kumpulan haiwan yang sama dibela di padang ragut, makan rumput atau makanan ternakan sepanjang kebanyakan hayatnya.", facts: () => [['animals', `${M.CAFO.n}`]] },
  overgrazed: { text: "Padang ragut yang diragut tanpa rehat oleh lebih banyak haiwan daripada yang dapat ditumbuhkan semula oleh rumputnya.", facts: s => [["rumput tinggal", pct(M.overGrass(frac(s.c / M.GRAZE.run)))]] },
  overherd: { text: "Kumpulan haiwan disimpan di satu padang ragut, kemudian dikeluarkan supaya ia dapat pulih.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  dust: { text: "Tanah kosong yang dipijak ditiup dan dibasuh pergi. Di kawasan kering, beginilah ragutan berlebihan membawa kepada penggurunan.", facts: () => [] },
  paddocks: { text: "Empat petak ragut diragut bergilir: setiap satu diragut selama suku kitaran dan berehat selama tiga suku.", facts: s => { const u = frac(s.c / M.GRAZE.run); return [["kumpulan haiwan dalam petak", `${M.padHerd(u) + 1}`], ["rumput, petak terendah", pct(Math.min(...[0, 1, 2, 3].map(j => M.padGrass(j, u))))]]; } },
  rotherd: { text: "Bilangan haiwan yang sama, dipindahkan sebelum ia meragut mana-mana petak sehingga kosong.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  // 5.8
  stock: { text: `Stok ikan, dalam ribu tan. Pertumbuhan semulanya ialah ${FI.r}N(1 − N/${k(FI.K)}): paling pantas pada separuh muatan tampung.`, facts: s => { const t = fishYr(s); return [['year', F(t, 1)], ['stock', `${Math.round(M.fishN(t))} ribu t`], ['regrowth', `${Math.round(M.regrow(M.fishN(t)))} ribu t/tahun`]]; } },
  catch: { text: `Tangkapan: ${FI.H} ribu tan setahun, melebihi hasil lestari maksimum, sehingga stok runtuh dan penangkapan ikan dihentikan.`, facts: s => [['catch', `${M.fishCatch(fishYr(s))} ribu t/tahun`]] },
  msy: { text: "Hasil lestari maksimum: tangkapan terbesar yang dapat diganti oleh stok setiap tahun.", facts: () => [['MSY', `${M.MSY} ribu t/tahun`], ["pada stok", `${FI.K / 2} ribu t`]] },
  sea: { text: "Kawasan menangkap ikan. Setiap ikan yang dilukis mewakili 25 ribu tan stok.", facts: s => [['stock', `${Math.round(M.fishN(fishYr(s)))} ribu t`]] },
  fleet: { text: "Armada. Pukat tundanya juga menangkap spesies yang tidak dikehendaki (tangkapan sampingan) dan menyeret merentasi dasar laut.", facts: s => [['fishing', fishYr(s) < M.BAN ? 'yes' : "tidak: moratorium"]] },
  // 5.9
  bedrock: { text: "Batuan di bawah lapisan, dibiarkan di tempatnya.", facts: () => [] },
  overburden: { text: "Lapisan penutup: tanah dan batuan di atas lapisan bijih. Lapisan penutup setiap jalur dicampakkan ke dalam lubang jalur sebelumnya, kemudian semuanya ditambak semula apabila tanah dipulihkan.", facts: s => [['strip', `${Math.min(strip(s).k + 1, M.STRIP.n)} of ${M.STRIP.n}`]] },
  ore: { text: `Lapisan bijih: ${F(100 * M.ORE.grade, 1)}% logam, jadi ${M.rockPer(M.ORE.grade)} tan bijih mesti dilombong bagi setiap tan logam.`, facts: () => [['grade', `${F(100 * M.ORE.grade, 1)}%`], ["bijih bagi setiap tan logam", `${M.rockPer(M.ORE.grade)} t`]] },
  acid: { text: "Saliran lombong berasid: hujan melalui batuan pecah dan longgokan buangan yang mengandungi sulfida membentuk asid sulfurik, yang membawa logam ke dalam sungai.", facts: () => [] },
  // 5.10
  sea2: { text: "Laut: air masin, lebih tumpat daripada air tawar.", facts: () => [['density', `${G.rhoS} g/cm³`]] },
  salt: { text: `Air masin dalam akuifer, di bawah air tawar. Bahagian atasnya terletak ${Math.round(M.GH_RATIO)} kali ganda lebih dalam di bawah paras laut berbanding paras air bumi di atasnya.`, facts: s => [["kedalaman di telaga", `${Math.round(M.iface(G.well, gh(s)))} m`]] },
  fresh: { text: "Air bumi tawar, kanta yang terapung di atas air masin, diisi semula oleh hujan yang meresap.", facts: s => [["paras air bumi di telaga", `${F(wellTable(gh(s)), 2)} m di atas paras laut`]] },
  city: { text: "Bandar: bumbung dan turapan menghantar hujan ke laut sebagai air larian dan bukannya ke dalam akuifer.", facts: () => [] },
  well: { text: `Telaga bandar yang ditapis ${G.wellDepth} m di bawah paras laut. Pengepaman merendahkan paras air bumi, dan air masin naik ke arahnya.`, facts: s => [["air disedut", M.wellSalty(gh(s)) ? 'salty' : 'fresh'], ["menjadi masin apabila paras air bumi turun di bawah", `${F(wellTable(M.H_SALT), 2)} m`]] },
  // 5.11
  footprint: { text: "Jejak ekologi purata dunia: tanah dan air produktif yang diperlukan untuk membekalkan seorang manusia dan menyerap sisanya.", facts: () => [['footprint', `${FT.per} gha seorang`]] },
  carbon: { text: "Bahagian karbon jejak ekologi: hutan yang diperlukan untuk menyerap CO₂ daripada bahan api fosil.", facts: () => [['share', pct(FT.carbon)], ['area', `${F(FT.per * FT.carbon, 1)} gha seorang`]] },
  biocap: { text: "Biokapasiti: tanah dan air produktif yang sebenarnya tersedia bagi setiap orang.", facts: () => [['biocapacity', `${FT.bio} gha seorang`]] },
  earths: { text: "Jejak ekologi ÷ biokapasiti: berapa banyak Bumi yang diperlukan untuk memperbaharui apa yang digunakan manusia.", facts: () => [["Bumi", F(M.EARTHS, 2)]] },
  year: { text: "Satu tahun. Bumi memperbaharui sumber setahun menjelang hari ke-211; baki tahun itu menyusutkan stok.", facts: s => [['day', `${Math.floor(M.footDay(s.c)) + 1}`], ["lebihan bermula dari hari", `${M.OVERSHOOT_DAY}`]] },
  // 5.12
  stock2: { text: "Stok boleh baharu: ikan dalam tasik, kayu balak dalam hutan, air dalam akuifer.", facts: s => [['stock', `${Math.round(M.stock(s.c))}`]] },
  regrowth: { text: "Apa yang tumbuh semula atau diisi semula setiap tahun: hasil lestari.", facts: () => [['regrowth', `${Y.R} setahun`]] },
  harvest: { text: "Tuaian. Di atas pertumbuhan semula, stok menurun; di bawahnya, stok terisi semula.", facts: s => [['harvest', `${Math.round(M.harvest(s.c))} setahun`], ['regrowth', `${Y.R} setahun`]] },
  // 5.13
  ...Object.fromEntries(M.COVER.flatMap((c, i) => {
    const plate = (key, nm, v, text) => [key, { text, facts: () => [[nm, `${v}%`]] }];
    return [
      [`cover${i}`, { text: `Tanah dengan ${c.name}. Daripada hujan yang jatuh di atasnya, ${c.run}% mengalir sebagai air larian.`, facts: () => [['evapotranspiration', `${c.et}%`], ['runoff', `${c.run}%`], ['infiltration', `${c.shallow + c.deep}%`]] }],
      plate(`et${i}`, 'evapotranspiration', c.et, "Air yang dikembalikan ke udara melalui penyejatan dan transpirasi daripada tumbuhan."),
      plate(i === 3 ? 'runoff' : `run${i}`, 'runoff', c.run, "Air larian: air yang mengalir di permukaan ke longkang dan sungai, membawa bahan pencemar bersamanya."),
      plate(`shallow${i}`, "resapan cetek", c.shallow, "Air meresap ke dalam tanah atas, tempat akar menyerapnya atau ia meresap perlahan ke sungai."),
      plate(`deep${i}`, "resapan dalam", c.deep, "Air meresap ke bawah untuk mengisi semula air bumi."),
    ];
  })),
  // 5.14
  nocontrol: { text: `Afid tanpa kawalan sama sekali: ia membiak sehingga tumbuhan tidak dapat menanggung lagi, ${I.K} bagi setiap tumbuhan.`, facts: () => [["muatan tampung", `${I.K} bagi setiap tumbuhan`]] },
  threshold: { text: "Ambang tindakan: bilangan yang kerosakannya akan menelan kos lebih daripada mengawalnya. Di bawahnya, IPM membiarkan perosak.", facts: () => [['threshold', `${I.thr} bagi setiap tumbuhan`]] },
  ipmcurve: { text: "Afid di bawah IPM: dipantau sehingga mencapai ambang, kemudian dikawal oleh pemangsa.", facts: s => { const d = ipmDay(s); return [['day', `${Math.round(d)}`], ['aphids', `${Math.round(M.aphids(d))} bagi setiap tumbuhan`]]; } },
  plant: { text: "Tumbuhan tanaman, diperiksa untuk perosak. Setiap titik merah ialah 10 afid.", facts: s => [['aphids', `${Math.round(M.aphids(ipmDay(s)))} bagi setiap tumbuhan`]] },
  aphids: { text: "Afid menyedut getah tumbuhan dan menyebarkan virus tumbuhan.", facts: s => [["bagi setiap tumbuhan", `${Math.round(M.aphids(ipmDay(s)))}`]] },
  ladybugs: { text: "Kumbang kura-kura, pemangsa semula jadi afid, dilepaskan sebagai kawalan biologi apabila ambang dicapai.", facts: s => [['released', ipmDay(s) >= M.T_THR ? `day ${Math.round(M.T_THR)}` : "belum"]] },
  // 5.15
  terraces: { text: "Teres: anak tangga mendatar merentasi cerun. Hujan berhenti pada setiap satu dan meresap.", facts: () => [['steps', `${M.TERR.steps}`]] },
  downhill: { text: "Barisan dibajak lurus menuruni cerun. Setiap alur menjadi saluran, dan air di dalamnya bertambah laju dan membawa tanah.", facts: () => [] },
  washoff: { text: "Tanah hanyut menuruni alur, bertimbun di kaki cerun dan sampai ke sungai.", facts: () => [] },
  rain3: { text: "Ribut yang sama pada kedua-dua cerun.", facts: () => [] },
  // 5.16
  bay: { text: "Teluk pantai: air mengalir bebas masuk dan keluar kandang.", facts: () => [] },
  pen: { text: "Kandang jaring terbuka. Air, sisa dan penyakit melalui jaring.", facts: () => [] },
  farmed: { text: "Ikan ternakan pada kepadatan tinggi: cekap diberi makan, tetapi penyakit dan parasit merebak dengan mudah di kalangan mereka.", facts: () => [['drawn', `${M.AQUA.n}`]] },
  waste: { text: "Sisa dari kandang: makanan yang tidak dimakan, najis dan ubat yang hanyut bersama arus.", facts: () => [] },
  escapee: { text: "Ikan ternakan yang terlepas. Ia boleh bersaing untuk makanan dan tapak pemijahan, membiak silang dengan ikan liar, dan membawa penyakit kepada mereka.", facts: () => [] },
  wild: { text: "Ikan liar di teluk, di luar kandang.", facts: () => [] },
  // 5.17
  floor: { text: "Lantai hutan. Dengan kebanyakan pokok masih berdiri, tanah kekal tertutup dan ditahan.", facts: () => [] },
  stand2: { text: "Rumpun pokok pelbagai umur. Setiap pokok ditebang apabila matang dan digantikan dengan anak benih.", facts: () => [['trees', `${M.STAND.n}`]] },
  select: { text: "Pokok yang dipilih untuk ditebang: hanya yang matang, beberapa batang pada satu masa, jadi hutan tidak pernah dibersihkan.", facts: s => [["ditanda sekarang", `${Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, s.c)).filter(a => a >= M.STAND.cutAt).length}`]] },
  fuel: { text: "Daun mati, dahan dan semak di lantai: bahan api untuk kebakaran.", facts: s => [['fuel', pct(M.fuel(s.c))]] },
  burn: { text: "Pembakaran terkawal: api kecil yang dinyalakan dalam keadaan terkawal untuk membersihkan bahan api sebelum kebakaran hutan menemuinya.", facts: () => [] },
};
