// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, bce = y => `${-y < 10000 ? -y : k(-y)} BCE`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Bab 1", title: "Manusia awal dan revolusi pertanian", sub: "dari manusia pertama hingga bandar pertama",
    body: `
      <p class="lede">Hampir sepanjang kisah manusia, tiada ladang, tiada bandar dan tiada tulisan. Manusia hidup dengan memburu haiwan dan mengumpul tumbuhan liar, berpindah mengikut musim.</p>
      <p>Spesies kita, <i>Homo sapiens</i>, muncul di Afrika kira-kira ${k(M.SAPIENS)} tahun lalu. Antara kira-kira ${k(M.LEAVE[0])} dan ${k(M.LEAVE[1])} tahun lalu, kumpulan kecil mula merebak keluar dari Afrika. Lama-kelamaan mereka sampai ke setiap benua kecuali Antartika.</p>
      <p>Kemudian, kira-kira ${k(-M.FARMS[0].y + 2000)} tahun lalu, manusia di beberapa tempat mula bertani. Pertanian mengubah segala-galanya selepas itu: ia membolehkan manusia menetap di satu tempat, menyimpan makanan, membina bandar, dan akhirnya membina kota dan tamadun.</p>
      <p>Rajah menunjukkan penyebaran itu: <span style="color:var(--blue)">biru</span> ialah Afrika, tempat asal spesies kita, dan <span style="color:var(--red)">merah</span> menandakan tanah yang dicapai manusia apabila tahun berlalu.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'people', look: { city: 0 }, scene: 'spread',
    fig: "Spesies kita merebak keluar dari Afrika",
  },
  {
    kicker: '1.1', title: "Bagaimana kita tahu tentang masa lalu", sub: "artifak, lapisan dan sumber",
    body: `
      <p class="lede">Masa sebelum manusia menyimpan rekod bertulis dipanggil <b>prasejarah</b>. Untuk mempelajarinya, kita mengkaji apa yang ditinggalkan manusia.</p>
      <ul class="rules">
        <li><b>Ahli arkeologi</b> menggali dan mengkaji <b>artifak</b>, benda yang dibuat manusia, seperti alat, tembikar dan perhiasan. <b>Fosil</b> ialah sisa makhluk hidup yang terpelihara, seperti tulang.</li>
        <li>Tanah terkumpul dalam <b>lapisan</b>. Kecuali ada yang mengganggunya, semakin dalam sesuatu lapisan, semakin tua ia. Rajah menggali ke bawah melalui ${M.LAYERS.length} lapisan, dari hari ini hingga kira-kira ${k(M.LAYERS.at(-1).ya)} tahun lalu.</li>
        <li><b>Karbon-14</b> dalam benda yang pernah hidup, seperti kayu, tulang atau biji, reput perlahan-lahan. Separuh daripadanya hilang selepas kira-kira ${k(M.C14)} tahun, jadi jumlah yang tinggal menunjukkan usia benda itu.</li>
      </ul>
      <p>Setelah manusia menulis, ahli sejarah juga boleh membaca <b>sumber primer</b>: rekod yang dibuat pada masa itu oleh orang yang berada di sana, seperti surat, undang-undang dan ukiran. <b>Sumber sekunder</b>, seperti buku ini, ditulis kemudian oleh seseorang yang mengkaji masa lalu.</p>
      <p>Tarikh dikira dari permulaan <b>Zaman Common (Common Era)</b>. Tahun sebelumnya ialah <b>BCE</b> (“before the Common Era”) dan dikira menurun ke arahnya: ${bce(-3000)} berlaku sebelum ${bce(-2000)}. Tahun selepasnya ialah <b>CE</b>.</p>`,
    cam: { target: [ST.dig, -2.2, 0], az: 18, el: 16, dist: 30 }, lit: 'newfind', look: { city: 0 }, scene: 'dig',
    fig: "Semakin dalam, semakin tua",
  },
  {
    kicker: '1.2', title: "Zaman Batu Lama", sub: "pemburu-pengumpul",
    body: `
      <p class="lede"><b>Zaman Paleolitik</b>, atau Zaman Batu Lama, berlangsung sehingga kira-kira ${k(M.ICE_END)} tahun lalu, apabila zaman ais yang terakhir berakhir. Pada zaman itu, manusia ialah <b>pemburu-pengumpul</b>.</p>
      <ul class="rules">
        <li>Mereka hidup dalam kumpulan kecil beberapa dozen orang dan berpindah mengikut kawanan haiwan dan mencari tumbuhan yang masak.</li>
        <li>Mereka membuat alat daripada batu, tulang dan kayu: mata lembing, pengikis dan jarum untuk menjahit pakaian daripada kulit haiwan.</li>
        <li>Mereka menggunakan <b>api</b> untuk memasak, untuk menghangatkan badan dan untuk menghalau haiwan.</li>
        <li>Mereka mempunyai <b>bahasa</b>, yang membolehkan mereka merancang pemburuan dan menyampaikan apa yang mereka tahu.</li>
        <li>Mereka membuat seni. Lukisan kuda, rusa dan lembu jantan di gua Lascaux di Perancis berumur kira-kira ${k(M.LASCAUX)} tahun.</li>
      </ul>
      <p>Lelaki dan wanita sering melakukan kerja yang berbeza, tetapi setiap ahli kumpulan perlu membantu mencari makanan. Tiada cara untuk menyimpan banyak makanan, jadi hanya ada sedikit orang kaya atau miskin.</p>`,
    cam: { target: camAt('spread', 30, 5), az: 0, el: 64, dist: 44 }, lit: 'home', look: { city: 0 }, scene: 'spread',
    fig: "Afrika, tempat asal spesies kita",
  },
  {
    kicker: '1.3', title: "Manusia memenuhi dunia", sub: "keluar dari Afrika",
    body: `
      <p class="lede">Kumpulan pemburu-pengumpul merebak dari Afrika ke seluruh dunia selama puluhan ribu tahun. Tiada sesiapa yang berniat merentasi sebuah benua: setiap generasi bergerak sedikit lebih jauh, mengikut haiwan dan pantai.</p>
      <table class="data">
        <tr><th>wilayah</th><th>manusia di sana menjelang kira-kira</th></tr>
        ${M.ARRIVE.slice(1).map(([r, y]) => `<tr><td>${r}</td><td>${k(y)} tahun lalu</td></tr>`).join('')}
      </table>
      <p>Pada zaman ais, begitu banyak air terkunci dalam ais sehingga laut lebih rendah daripada hari ini. Jambatan darat yang luas, <b>Beringia</b>, menghubungkan Siberia dengan Alaska, dan manusia merentasinya masuk ke Amerika. Ramai saintis menarikhkan salah satu tapak tertua di sana, Monte Verde di Chile, kepada kira-kira ${k(M.ARRIVE.at(-1)[1] - 500)} tahun lalu, walaupun sebahagian kini berhujah ia jauh lebih muda.</p>
      <p>Tarikh dalam rajah dibundarkan, dan saintis masih berbahas tentang sebahagiannya apabila tapak baharu ditemui.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'paths', look: { city: 0 }, scene: 'spread',
    fig: "Setiap benua kecuali Antartika",
  },
  {
    kicker: '1.4', title: "Revolusi pertanian", sub: "Zaman Neolitik",
    body: `
      <p class="lede">Apabila zaman ais berakhir, manusia di beberapa tempat mula menanam biji benih dan membela haiwan, bukan sekadar mengumpul dan memburu. Perubahan ini dipanggil <b>Revolusi Neolitik</b> (Neolitik bermaksud “Zaman Batu Baharu”).</p>
      <p>Selama beberapa generasi, petani memilih biji daripada tumbuhan terbaik dan membiak haiwan yang paling jinak. Tumbuhan dan haiwan berubah menjadi bergantung kepada manusia: mereka telah <b>dijinakkan</b>. Anjing telah dijinakkan lebih awal lagi, ketika manusia masih memburu.</p>
      <table class="data">
        <tr><th>di mana</th><th>bermula menjelang kira-kira</th><th>apa yang ditanam dan dibela</th></tr>
        ${M.FARMS.map(f => `<tr><td>${f.where}</td><td>${bce(f.y)}</td><td>${f.crops}</td></tr>`).join('')}
      </table>
      <p>Pertanian bermula dahulu di <b>Bulan Sabit Subur</b> di Asia Barat Daya dan dicipta semula, secara berasingan, di tempat lain. Dari setiap tempat, ia merebak ke kawasan jiran.</p>`,
    cam: { target: camAt('farm', 0, 8), az: 0, el: 62, dist: 72 }, lit: 'centers', look: { city: 0 }, scene: 'farm',
    fig: "Pertanian bermula, berulang kali",
  },
  {
    kicker: '1.5', title: "Kampung dan lebihan", sub: "menetap di satu tempat",
    body: `
      <p class="lede">Petani perlu tinggal berhampiran ladang mereka, jadi mereka membina rumah yang tahan lama dan menetap di <b>kampung</b>.</p>
      <p>Pertanian boleh menghasilkan lebih banyak makanan daripada yang diperlukan sebuah keluarga. Makanan lebihan ialah <b>lebihan hasil</b>. Dalam rajah, kampung itu menuai ${M.VILLAGE.harvest} bakul bijirin setahun dan memakan ${M.VILLAGE.eat}, jadi ${M.SURPLUS} disimpan setiap tahun (nombor rekaan).</p>
      <ul class="rules">
        <li>Lebihan hasil menyara orang yang tidak bertani, jadi sebahagian boleh menjadi <b>pakar</b>: tukang tembikar, pembuat alat, penenun, paderi.</li>
        <li>Kampung menukar lebihan mereka dengan barang yang tidak mereka ada. Çatalhöyük, di kawasan yang kini Turki, memperdagangkan kaca gunung berapi yang tajam yang dipanggil obsidian.</li>
        <li>Dengan lebih banyak makanan, penduduk bertambah. Dengan harta untuk dilindungi, manusia membina tembok: Jericho mempunyai tembok dan menara batu menjelang kira-kira ${bce(M.JERICHO)}.</li>
      </ul>
      <p>Çatalhöyük, didiami sekitar ${bce(M.CATAL)}, menempatkan beberapa ribu orang. Rumah bata lumpurnya begitu rapat sehingga orang berjalan di atas bumbung dan masuk melalui tangga, seperti dalam rajah.</p>`,
    cam: { target: [ST.village - 0.5, 0, 0], az: 0, el: 42, dist: 36 }, lit: 'surplus', look: { city: 0 }, scene: 'village',
    fig: "Sebuah kampung tani dan lebihan hasilnya",
  },
  {
    kicker: '1.6', title: "Apa yang membentuk sebuah tamadun", sub: "dari kampung ke bandar",
    body: `
      <p class="lede">Selama beribu-ribu tahun, sebahagian kampung tani berkembang menjadi bandar. <b>Tamadun</b> ialah masyarakat kompleks yang dibina di sekitar bandar.</p>
      <p>Kebanyakan ahli sejarah mencari ciri-ciri ini: ${list(M.FEATURES)}.</p>
      <p>Setiap satu tumbuh daripada lebihan hasil. Pemimpin diperlukan untuk menyusun projek besar, seperti tembok dan terusan, dan untuk menyelesaikan pertengkaran. Paderi mengetuai ibadat di kuil. Orang yang berlainan pekerjaan dan kekayaan membentuk <b>kelas sosial</b>. Mencatat bijirin, cukai dan perdagangan membawa kepada <b>tulisan</b>, mungkin pertama kali di Sumer kira-kira ${bce(M.WRITING)}.</p>
      <p>Tulisan menandakan berakhirnya prasejarah. Tamadun pertama tumbuh di lembah sungai yang subur: Tigris dan Euphrates, Nil, Indus dan Sungai Kuning. Itulah empat bab seterusnya.</p>`,
    cam: { target: [ST.village + 2, 0, 0], az: -14, el: 36, dist: 34 }, lit: 'town', look: { city: 1 }, scene: 'village',
    fig: "Sebuah kampung menjadi pekan",
  },
];

export const PLATES = {
  land: { text: "Dunia dengan garis pantai hari ini. Pada zaman ais, laut lebih rendah dan sebahagian jambatan darat kering.", facts: () => [] },
  home: { text: "Afrika: tempat spesies kita mula-mula muncul. Fosil Homo sapiens yang tertua, dari Jebel Irhoud di Maghribi, berumur kira-kira 300,000 tahun.", facts: () => [["fosil tertua", `kira-kira ${k(M.SAPIENS)} tahun lalu`]] },
  people: { text: "Tanah yang dicapai manusia pada masa ini.", facts: s => [["tahun lalu (dibundarkan)", M.ya500(M.yaOf(s.c))], ["wilayah terkini yang dicapai", M.regionNow(s.c)]] },
  paths: { text: "Laluan penyebaran, dilukis dengan ringkas: di sepanjang pantai, sungai dan jambatan darat.", facts: s => [["tahun lalu (dibundarkan)", M.ya500(M.yaOf(s.c))]] },
  layers: { text: "Lapisan tanah terbina dari masa ke masa. Jika tidak terganggu, lapisan yang lebih dalam lebih tua.", facts: () => M.LAYERS.map(L => [L.name, L.ya ? `kira-kira ${k(L.ya)} tahun lalu` : 'today']) },
  finds: { text: "Artifak: benda yang dibuat manusia dan ditinggalkan. Setiap satu ditarikhkan mengikut lapisan tempat ia berada, dan dengan karbon-14 jika ia pernah hidup.", facts: () => M.LAYERS.map(L => [L.name, L.find]) },
  newfind: { text: "Penemuan yang sedang digali sekarang.", facts: s => { const L = M.LAYERS[M.digLayer(s.c)]; return [['layer', L.name], ['find', L.find], ['age', L.ya ? `kira-kira ${k(L.ya)} tahun` : 'today']]; } },
  archaeologist: { text: "Ahli arkeologi merekodkan dengan tepat tempat setiap artifak berada sebelum mengangkatnya: kedudukannya ialah buktinya.", facts: () => [] },
  farmland: { text: "Dunia, menunjukkan tempat pertanian bermula dengan sendirinya.", facts: () => [] },
  centers: { text: "Tempat pertanian dicipta dengan sendirinya, dan tanah yang dicapainya.", facts: s => [['year', M.bce(M.farmYear(s.c))], ["tempat bertani setakat ini", `${M.farmsBy(s.c).length}`]] },
  fields: { text: "Ladang bijirin, ditanam, membesar dan dituai setiap tahun.", facts: s => [['now', M.season(s.c)]] },
  houses: { text: "Rumah bata lumpur yang rapat dinding ke dinding, dimasuki melalui tangga di bumbung, seperti di Çatalhöyük.", facts: () => [] },
  surplus: { text: "Lebihan hasil: makanan melebihi apa yang dimakan kampung, disimpan atau didagangkan.", facts: s => [["tuaian setahun", `${M.VILLAGE.harvest} baskets`], ["dimakan setahun", `${M.VILLAGE.eat} baskets`], ["disimpan sekarang", `${Math.floor(M.stored(s.c) + 1e-6)} baskets`]] },
  farmers: { text: "Petani: kebanyakan orang di kampung tani bekerja di ladang.", facts: () => [] },
  specialists: { text: "Pakar: orang yang boleh disara oleh lebihan hasil, bebas membuat periuk, alat dan kain, atau mengetuai ibadat.", facts: () => [["pekerjaan di sini", M.JOBS.join(', ')]] },
  town: { text: "Apabila kampung berkembang menjadi bandar, ia memerlukan tembok, kuil dan pemimpin untuk menyusun kerja.", facts: () => [] },
};
