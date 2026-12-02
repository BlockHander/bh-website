// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, bce = y => `${-y < 10000 ? -y : k(-y)} BCE`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Bab 1", title: "Manusia purba dan revolusi pertanian", sub: "dari manusia pertama sampai kota-kota pertama",
    body: `
      <p class="lede">Hampir sepanjang kisah manusia, tidak ada ladang, kota, maupun tulisan. Manusia hidup dengan berburu hewan dan mengumpulkan tumbuhan liar, berpindah mengikuti musim.</p>
      <p>Spesies kita, <i>Homo sapiens</i>, muncul di Afrika sekitar ${k(M.SAPIENS)} tahun lalu. Antara sekitar ${k(M.LEAVE[0])} dan ${k(M.LEAVE[1])} tahun lalu, kelompok-kelompok kecil mulai menyebar keluar dari Afrika. Lama-kelamaan mereka mencapai setiap benua kecuali Antartika.</p>
      <p>Lalu, sekitar ${k(-M.FARMS[0].y + 2000)} tahun lalu, orang-orang di beberapa tempat mulai bertani. Pertanian mengubah segala yang terjadi sesudahnya: pertanian membuat manusia bisa menetap di satu tempat, menyimpan makanan, membangun kota, dan akhirnya membangun kota besar dan peradaban.</p>
      <p>Gambar ini menunjukkan penyebarannya: <span style="color:var(--blue)">biru</span> adalah Afrika, tanah asal spesies kita, dan <span style="color:var(--red)">merah</span> menandai wilayah yang dicapai manusia seiring berjalannya tahun.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'people', look: { city: 0 }, scene: 'spread',
    fig: "Spesies kita menyebar keluar dari Afrika",
  },
  {
    kicker: '1.1', title: "Bagaimana kita tahu tentang masa lalu", sub: "artefak, lapisan, dan sumber",
    body: `
      <p class="lede">Masa sebelum manusia membuat catatan tertulis disebut <b>prasejarah</b>. Untuk mempelajarinya, kita meneliti apa yang ditinggalkan manusia.</p>
      <ul class="rules">
        <li><b>Arkeolog</b> menggali dan meneliti <b>artefak</b>, benda buatan manusia, seperti alat, tembikar, dan perhiasan. <b>Fosil</b> adalah sisa makhluk hidup yang terawetkan, seperti tulang.</li>
        <li>Tanah menumpuk dalam <b>lapisan</b>. Selama tidak ada yang mengganggunya, makin dalam suatu lapisan, makin tua lapisan itu. Gambar ini menggali turun melewati ${M.LAYERS.length} lapisan, dari masa kini sampai sekitar ${k(M.LAYERS.at(-1).ya)} tahun lalu.</li>
        <li><b>Karbon-14</b> dalam benda yang dulu hidup, seperti kayu, tulang, atau biji, perlahan-lahan meluruh. Separuhnya hilang setelah sekitar ${k(M.C14)} tahun, sehingga jumlah yang tersisa menunjukkan umur benda itu.</li>
      </ul>
      <p>Setelah manusia menulis, sejarawan juga dapat membaca <b>sumber primer</b>: catatan yang dibuat pada masanya oleh orang yang menyaksikan, seperti surat, hukum, dan ukiran. <b>Sumber sekunder</b>, seperti buku ini, ditulis kemudian oleh seseorang yang mempelajari masa lalu.</p>
      <p>Penanggalan dihitung dari awal <b>Masehi</b>. Tahun-tahun sebelumnya adalah <b>SM</b> (“sebelum Masehi”) dan dihitung mundur menuju awal Masehi: ${bce(-3000)} terjadi sebelum ${bce(-2000)}. Tahun-tahun sesudahnya adalah <b>M</b>.</p>`,
    cam: { target: [ST.dig, -2.2, 0], az: 18, el: 16, dist: 30 }, lit: 'newfind', look: { city: 0 }, scene: 'dig',
    fig: "Makin dalam, makin tua",
  },
  {
    kicker: '1.2', title: "Zaman Batu Tua", sub: "pemburu-pengumpul",
    body: `
      <p class="lede"><b>Zaman Paleolitikum</b>, atau Zaman Batu Tua, berlangsung sampai sekitar ${k(M.ICE_END)} tahun lalu, ketika zaman es terakhir berakhir. Pada zaman itu, manusia adalah <b>pemburu-pengumpul</b>.</p>
      <ul class="rules">
        <li>Mereka hidup dalam kelompok kecil beranggotakan beberapa lusin orang dan berpindah mengikuti kawanan hewan dan mencari tumbuhan yang sudah matang.</li>
        <li>Mereka membuat alat dari batu, tulang, dan kayu: mata tombak, pengerik, dan jarum untuk menjahit pakaian dari kulit hewan.</li>
        <li>Mereka memakai <b>api</b> untuk memasak, menghangatkan diri, dan menjauhkan hewan.</li>
        <li>Mereka punya <b>bahasa</b>, yang memungkinkan mereka merencanakan perburuan dan menurunkan pengetahuan.</li>
        <li>Mereka membuat seni. Lukisan kuda, rusa, dan banteng di gua Lascaux di Prancis berumur sekitar ${k(M.LASCAUX)} tahun.</li>
      </ul>
      <p>Laki-laki dan perempuan sering mengerjakan hal yang berbeda, tetapi setiap anggota kelompok harus ikut mencari makanan. Tidak ada cara menyimpan banyak makanan, sehingga hanya sedikit orang kaya atau miskin.</p>`,
    cam: { target: camAt('spread', 30, 5), az: 0, el: 64, dist: 44 }, lit: 'home', look: { city: 0 }, scene: 'spread',
    fig: "Afrika, tanah asal spesies kita",
  },
  {
    kicker: '1.3', title: "Manusia mengisi dunia", sub: "keluar dari Afrika",
    body: `
      <p class="lede">Kelompok pemburu-pengumpul menyebar dari Afrika ke seluruh dunia selama puluhan ribu tahun. Tak seorang pun berniat melintasi sebuah benua: setiap generasi bergerak sedikit lebih jauh, mengikuti hewan dan garis pantai.</p>
      <table class="data">
        <tr><th>wilayah</th><th>manusia sudah ada di sana sekitar</th></tr>
        ${M.ARRIVE.slice(1).map(([r, y]) => `<tr><td>${r}</td><td>${k(y)} tahun lalu</td></tr>`).join('')}
      </table>
      <p>Pada zaman es, begitu banyak air terkunci dalam es sehingga laut lebih rendah daripada sekarang. Jembatan darat yang lebar, <b>Beringia</b>, menghubungkan Siberia dengan Alaska, dan manusia melintasinya ke Benua Amerika. Banyak ilmuwan memperkirakan salah satu situs tertua di sana, Monte Verde di Chili, berumur sekitar ${k(M.ARRIVE.at(-1)[1] - 500)} tahun, meskipun sebagian kini berpendapat umurnya jauh lebih muda.</p>
      <p>Tahun-tahun pada gambar ini dibulatkan, dan para ilmuwan masih berdebat tentang sebagian di antaranya seiring ditemukannya situs-situs baru.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'paths', look: { city: 0 }, scene: 'spread',
    fig: "Setiap benua kecuali Antartika",
  },
  {
    kicker: '1.4', title: "Revolusi pertanian", sub: "Zaman Neolitikum",
    body: `
      <p class="lede">Ketika zaman es berakhir, orang-orang di beberapa tempat mulai menanam biji dan memelihara hewan, tidak hanya mengumpulkan dan berburu. Perubahan ini disebut <b>Revolusi Neolitikum</b> (Neolitikum berarti “Zaman Batu Baru”).</p>
      <p>Selama banyak generasi, para petani memilih biji dari tanaman terbaik dan mengembangbiakkan hewan yang paling jinak. Tumbuhan dan hewan berubah menjadi bergantung pada manusia: mereka <b>didomestikasi</b>. Anjing sudah dijinakkan lebih awal, ketika manusia masih berburu.</p>
      <table class="data">
        <tr><th>di mana</th><th>dimulai sekitar</th><th>apa yang ditanam dan dipelihara</th></tr>
        ${M.FARMS.map(f => `<tr><td>${f.where}</td><td>${bce(f.y)}</td><td>${f.crops}</td></tr>`).join('')}
      </table>
      <p>Pertanian mula-mula dimulai di <b>Bulan Sabit Subur</b> di Asia Barat Daya dan ditemukan kembali, secara terpisah, di tempat-tempat lain. Dari setiap tempat, pertanian menyebar ke tetangganya.</p>`,
    cam: { target: camAt('farm', 0, 8), az: 0, el: 62, dist: 72 }, lit: 'centers', look: { city: 0 }, scene: 'farm',
    fig: "Pertanian dimulai, berulang kali",
  },
  {
    kicker: '1.5', title: "Desa dan surplus", sub: "menetap di satu tempat",
    body: `
      <p class="lede">Para petani harus tinggal dekat ladang mereka, jadi mereka membangun rumah yang tahan lama dan menetap di <b>desa</b>.</p>
      <p>Pertanian dapat menghasilkan makanan lebih banyak daripada yang dibutuhkan satu keluarga. Makanan berlebih disebut <b>surplus</b>. Pada gambar, desa memanen ${M.VILLAGE.harvest} keranjang biji-bijian setahun dan memakan ${M.VILLAGE.eat}, sehingga ${M.SURPLUS} disimpan setiap tahun (angka rekaan).</p>
      <ul class="rules">
        <li>Surplus memberi makan orang yang tidak bertani, sehingga sebagian bisa menjadi <b>spesialis</b>: pembuat tembikar, pembuat alat, penenun, pendeta.</li>
        <li>Desa-desa menukar surplus mereka dengan barang yang tidak mereka punya. Çatalhöyük, di wilayah yang sekarang Turki, memperdagangkan kaca vulkanik tajam yang disebut obsidian.</li>
        <li>Dengan makanan lebih banyak, penduduk bertambah. Dengan harta yang harus dijaga, orang membangun tembok: Yerikho punya tembok dan menara batu sekitar ${bce(M.JERICHO)}.</li>
      </ul>
      <p>Çatalhöyük, yang dihuni sekitar ${bce(M.CATAL)}, menjadi rumah bagi beberapa ribu orang. Rumah-rumah bata lumpurnya begitu rapat sehingga orang berjalan di atas atap dan masuk lewat tangga, seperti pada gambar.</p>`,
    cam: { target: [ST.village - 0.5, 0, 0], az: 0, el: 42, dist: 36 }, lit: 'surplus', look: { city: 0 }, scene: 'village',
    fig: "Desa petani dan surplusnya",
  },
  {
    kicker: '1.6', title: "Apa yang membentuk sebuah peradaban", sub: "dari desa menjadi kota",
    body: `
      <p class="lede">Selama ribuan tahun, beberapa desa petani tumbuh menjadi kota. <b>Peradaban</b> adalah masyarakat kompleks yang dibangun di sekitar kota.</p>
      <p>Sebagian besar sejarawan mencari ciri-ciri ini: ${list(M.FEATURES)}.</p>
      <p>Masing-masing tumbuh dari surplus. Pemimpin dibutuhkan untuk mengatur proyek besar, seperti tembok dan kanal, dan untuk menyelesaikan perselisihan. Para pendeta memimpin ibadah di kuil. Orang dengan pekerjaan dan kekayaan yang berbeda membentuk <b>kelas sosial</b>. Mencatat biji-bijian, pajak, dan perdagangan melahirkan <b>tulisan</b>, mungkin pertama kali di Sumer sekitar ${bce(M.WRITING)}.</p>
      <p>Tulisan menandai berakhirnya masa prasejarah. Peradaban pertama tumbuh di lembah sungai yang subur: Tigris dan Efrat, Nil, Indus, dan Sungai Kuning. Keempatnya adalah empat bab berikutnya.</p>`,
    cam: { target: [ST.village + 2, 0, 0], az: -14, el: 36, dist: 34 }, lit: 'town', look: { city: 1 }, scene: 'village',
    fig: "Sebuah desa menjadi kota kecil",
  },
];

export const PLATES = {
  land: { text: "Dunia dengan garis pantai masa kini. Pada zaman es, laut lebih rendah dan beberapa jembatan darat kering.", facts: () => [] },
  home: { text: "Afrika: tempat spesies kita pertama kali muncul. Fosil Homo sapiens tertua, dari Jebel Irhoud di Maroko, berumur sekitar 300,000 tahun.", facts: () => [["fosil tertua", `sekitar ${k(M.SAPIENS)} tahun lalu`]] },
  people: { text: "Wilayah yang telah dicapai manusia pada saat ini.", facts: s => [["tahun lalu (dibulatkan)", M.ya500(M.yaOf(s.c))], ["wilayah terbaru yang dicapai", M.regionNow(s.c)]] },
  paths: { text: "Jalur penyebaran, digambar sederhana: menyusuri pantai, sungai, dan jembatan darat.", facts: s => [["tahun lalu (dibulatkan)", M.ya500(M.yaOf(s.c))]] },
  layers: { text: "Lapisan tanah menumpuk seiring waktu. Jika tidak terganggu, lapisan yang lebih dalam lebih tua.", facts: () => M.LAYERS.map(L => [L.name, L.ya ? `sekitar ${k(L.ya)} tahun lalu` : 'today']) },
  finds: { text: "Artefak: benda yang dibuat manusia dan ditinggalkan. Masing-masing diperkirakan umurnya dari lapisan tempatnya berada, dan dengan karbon-14 jika dulunya hidup.", facts: () => M.LAYERS.map(L => [L.name, L.find]) },
  newfind: { text: "Temuan yang sedang digali sekarang.", facts: s => { const L = M.LAYERS[M.digLayer(s.c)]; return [['layer', L.name], ['find', L.find], ['age', L.ya ? `sekitar ${k(L.ya)} tahun` : 'today']]; } },
  archaeologist: { text: "Arkeolog mencatat dengan tepat letak setiap artefak sebelum mengangkatnya: letaknya adalah bukti.", facts: () => [] },
  farmland: { text: "Dunia, menunjukkan tempat pertanian bermula dengan sendirinya.", facts: () => [] },
  centers: { text: "Tempat-tempat pertanian ditemukan sendiri, dan wilayah tempat pertanian menyebar.", facts: s => [['year', M.bce(M.farmYear(s.c))], ["tempat bertani sejauh ini", `${M.farmsBy(s.c).length}`]] },
  fields: { text: "Ladang gandum, ditanam, tumbuh, dan dipanen setiap tahun.", facts: s => [['now', M.season(s.c)]] },
  houses: { text: "Rumah bata lumpur yang berdempetan dinding ke dinding, dimasuki lewat tangga melalui atap, seperti di Çatalhöyük.", facts: () => [] },
  surplus: { text: "Surplus: makanan di luar yang dimakan desa, disimpan atau diperdagangkan.", facts: s => [["panen setahun", `${M.VILLAGE.harvest} baskets`], ["dimakan setahun", `${M.VILLAGE.eat} baskets`], ["tersimpan sekarang", `${Math.floor(M.stored(s.c) + 1e-6)} baskets`]] },
  farmers: { text: "Petani: sebagian besar orang di desa petani bekerja di ladang.", facts: () => [] },
  specialists: { text: "Spesialis: orang yang bisa diberi makan oleh surplus, bebas membuat periuk, alat, dan kain, atau memimpin ibadah.", facts: () => [["pekerjaan di sini", M.JOBS.join(', ')]] },
  town: { text: "Ketika sebuah desa tumbuh menjadi kota, ia membutuhkan tembok, kuil, dan pemimpin untuk mengatur pekerjaan.", facts: () => [] },
};
