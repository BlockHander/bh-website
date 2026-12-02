// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js. Religious tradition is told as tradition ("according to
// the Hebrew Bible"); dates are historians' and marked "about" where they are approximate.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yr = M.yr;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { abe: 0, king: 0, exile: 0 };

export const PAGES = [
  {
    kicker: "Bab 4", title: "Israel Kuno dan Yudaisme", sub: "bangsa Ibrani dan iman kepada satu Tuhan",
    body: `
      <p class="lede">Di antara lembah-lembah sungai besar Mesir dan Mesopotamia terbentang sebidang tanah sempit di tepi Laut Tengah. Pada zaman kuno wilayah ini disebut ${red("Kanaan")}.</p>
      <p>Di sana tinggal sebuah bangsa kecil, <b>bangsa Ibrani</b>, kemudian disebut <b>bangsa Israel</b> dan lalu <b>bangsa Yahudi</b>. Kerajaan mereka tidak pernah besar, dan kekaisaran-kekaisaran yang kuat menaklukkan mereka berulang kali. Tetapi agama mereka, <b>agama Yahudi</b>, penyembahan satu Tuhan, bertahan sekitar 3,000 tahun. Agama ini membentuk dua agama dunia lain, Kristen dan Islam.</p>
      <p>Banyak yang kita ketahui berasal dari <b>Alkitab Ibrani</b>, kitab suci agama Yahudi. Bab ini menceritakan kisahnya seperti yang diceritakan Alkitab, dan sejarahnya seperti yang ditentukan tahunnya oleh sejarawan dan arkeolog.</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: "Kanaan, di antara dua lembah sungai",
  },
  {
    kicker: '4.1', title: "Abraham dan bangsa Ibrani", sub: "sebuah perjalanan dan sebuah janji",
    body: `
      <p class="lede">Menurut Alkitab Ibrani, kisah bangsa Ibrani dimulai dengan <b>Abraham</b>, seorang penggembala dari kota Ur di Mesopotamia.</p>
      <ul class="rules">
        <li>Kitab Kejadian mengatakan Tuhan menyuruh Abraham meninggalkan rumahnya dan pergi ke negeri baru, ${red("Kanaan")}. Abraham berjalan bersama keluarga dan kawanan ternaknya, mula-mula ke utara sampai Harran, lalu ke selatan.</li>
        <li>Tuhan membuat <b>perjanjian</b>, janji yang mengikat, dengan Abraham: jika ia dan keturunannya setia kepada Tuhan, Tuhan akan memberi mereka negeri itu dan menjadikan mereka bangsa yang besar.</li>
        <li>Cucu Abraham, Yakub, juga disebut <b>Israel</b>. Kedua belas putranya, kata Alkitab, menjadi pendiri dua belas suku Israel.</li>
      </ul>
      <p>Tidak ada catatan tentang Abraham yang ditemukan di luar Alkitab, sehingga sejarawan tidak dapat menentukan tahunnya; tradisi menempatkannya sekitar 4,000 tahun lalu. Penyebutan tertua tentang bangsa bernama “Israel” ada pada sebuah batu Mesir, Prasasti Merneptah, dari sekitar ${yr(M.STELE)}.</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: "Perjalanan Abraham, seperti diceritakan Kitab Kejadian",
  },
  {
    kicker: '4.2', title: "Musa dan Sepuluh Perintah", sub: "Eksodus dari Mesir",
    body: `
      <p class="lede">Alkitab Ibrani mengatakan bahwa, pada masa kelaparan, keluarga Yakub pindah ke Mesir. Kemudian bangsa Israel diperbudak di sana.</p>
      <ul class="rules">
        <li>Kitab Keluaran menceritakan bagaimana Tuhan memilih <b>Musa</b> untuk memimpin mereka keluar dari Mesir. Perjalanan menuju kebebasan ini disebut <b>Eksodus</b>. Orang Yahudi mengingatnya setiap musim semi pada perayaan <b>Paskah (Pesach)</b>.</li>
        <li>Dalam perjalanan, di Gunung Sinai, kata Alkitab Tuhan memberikan <b>Sepuluh Perintah</b> kepada Musa, terukir pada dua loh batu. Bangsa Israel mengembara di padang gurun selama 40 tahun sebelum sampai di Kanaan.</li>
      </ul>
      <p>Gambar ini menunjukkannya, dalam bentuk singkat. Perintah-perintah pertama berisi kewajiban kepada Tuhan; sisanya tentang cara memperlakukan sesama manusia. (Tradisi Yahudi dan Kristen menomorinya sedikit berbeda.) Para arkeolog tidak menemukan bukti langsung tentang Eksodus, dan sejarawan memperdebatkan seberapa banyak kisah itu benar terjadi, tetapi kisah itu menjadi inti iman Yahudi.</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: "Kedua loh",
  },
  {
    kicker: '4.3', title: "Satu Tuhan dan Taurat", sub: "keyakinan agama Yahudi",
    body: `
      <p class="lede">Kebanyakan bangsa kuno menyembah banyak dewa. Bangsa Israel sampai pada penyembahan hanya satu Tuhan. Kepercayaan kepada satu Tuhan disebut <b>monoteisme</b>.</p>
      <ul class="rules">
        <li>Orang Yahudi percaya Tuhan Mahakuasa, ada di mana-mana, dan peduli pada tingkah laku manusia. Tuhan tidak dapat dilihat, sehingga agama Yahudi melarang pembuatan berhala.</li>
        <li><b>Taurat</b>, lima kitab Musa, berisi hukum agama Yahudi dan sejarah awalnya. Kitab-kitabnya adalah ${M.BOOKS.join(', ')}. Taurat ditulis tangan pada sebuah gulungan dan dibacakan di <b>sinagoge</b>, rumah doa dan belajar.</li>
        <li>Taurat adalah bagian pertama dari tiga bagian Alkitab Ibrani, yaitu <b>Tanakh</b>.</li>
      </ul>
      ${rows(['part', "isinya"], M.TANAKH)}
      <p>Agama Yahudi mengajarkan <b>keadilan</b> dan <b>kebenaran</b>: memperlakukan orang lain dengan adil, menolong orang miskin dan orang asing, dan beristirahat pada <b>hari Sabat</b>, hari ketujuh. Para nabi seperti Yesaya dan Yeremia memperingatkan para penguasa yang melanggar hukum ini.</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: "Gulungan Taurat",
  },
  {
    kicker: '4.4', title: "Kerajaan Israel dan Yehuda", sub: "Daud, Salomo, dan kerajaan yang terbelah dua",
    body: `
      <p class="lede">Kata Alkitab, kedua belas suku meminta seorang raja untuk menyatukan mereka melawan musuh. Yang pertama adalah Saul. Yang berikutnya, <b>Daud</b>, sekitar ${yr(M.DAVID)}, menjadikan <b>Yerusalem</b> ibu kotanya.</p>
      <ul class="rules">
        <li>Putra Daud, <b>Salomo</b>, yang terkenal karena kebijaksanaannya, membangun <b>Bait Suci</b> besar yang pertama di Yerusalem, pusat ibadah bangsa Israel, sekitar ${yr(M.SOLOMON)}.</li>
        <li>Setelah Salomo wafat, sekitar ${yr(M.SPLIT)}, kerajaan terbelah dua: ${blue("Israel")} di utara, dengan ibu kota di Samaria, dan ${red("Yehuda")} di selatan, dengan Yerusalem. Nama “Yahudi” berasal dari Yehuda.</li>
        <li>Sekitar ${yr(M.ASSYRIA)}, Kekaisaran Asyur menaklukkan Israel dan membawa banyak penduduknya pergi. Mereka dikenang sebagai “sepuluh suku yang hilang”.</li>
      </ul>
      <p>Sejarawan dan arkeolog masih berdebat tentang seberapa besar dan kaya sebenarnya kerajaan Daud dan Salomo. Tahun-tahunnya sebagian besar berasal dari Alkitab, diperiksa dengan catatan Mesir, Asyur, dan Babilonia.</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: "Satu kerajaan menjadi dua",
  },
  {
    kicker: '4.5', title: "Pembuangan dan kepulangan", sub: "Babilonia dan Bait Suci Kedua",
    body: `
      <p class="lede">Yehuda bertahan lebih dari satu abad lebih lama daripada Israel. Lalu bangsa Babilonia datang.</p>
      <ul class="rules">
        <li>Pada ${yr(M.EXILE.fall)}, raja Babilonia Nebukadnezar II menghancurkan Yerusalem dan Bait Suci dan membawa ribuan orang Yehuda ke Babilonia. Inilah <b>Pembuangan Babilonia</b>.</li>
        <li>Jauh dari rumah dan tanpa Bait Suci, para buangan menjaga iman mereka dengan berkumpul untuk berdoa, mempelajari hukum mereka, dan menjaga hari Sabat. Agama Yahudi menjadi agama yang dapat dijalankan di mana saja.</li>
        <li>Pada ${yr(M.EXILE.cyrus)}, raja Persia <b>Koresh Agung</b> menaklukkan Babilonia dan mengizinkan para buangan pulang. Banyak yang kembali dan membangun <b>Bait Suci Kedua</b>, selesai sekitar ${yr(M.EXILE.temple2)}.</li>
      </ul>
      <p>Tidak semua orang kembali. Banyak orang Yahudi tinggal di Babilonia, tempat sebuah komunitas besar hidup selama 2,500 tahun berikutnya.</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: "Ke Babilonia dan kembali",
  },
  {
    kicker: '4.6', title: "Diaspora", sub: "Komunitas Yahudi yang jauh dari tanah air",
    body: `
      <p class="lede">Pada zaman Romawi, orang Yahudi tinggal di kota-kota di seluruh sekitar Laut Tengah dan di timur. Orang Yahudi yang tinggal di luar tanah air mereka disebut <b>diaspora</b>, kata Yunani yang berarti “penyebaran”.</p>
      <ul class="rules">
        <li>Yudea jatuh ke bawah kekuasaan Romawi. Pada 66 M orang Yahudi memberontak. Pada ${M.TEMPLE_FALL} M bangsa Romawi merebut Yerusalem dan menghancurkan Bait Suci Kedua. Bait Suci itu tidak pernah dibangun kembali.</li>
        <li>Setelah pemberontakan lain gagal (${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]} M), bangsa Romawi melarang orang Yahudi masuk Yerusalem, dan makin banyak orang Yahudi meninggalkan negeri itu.</li>
        <li>Tanpa Bait Suci, kehidupan Yahudi berpusat pada sinagoge, keluarga, dan ajaran para <b>rabi</b>, cendekiawan hukum Yahudi. Diskusi mereka dituliskan dalam <b>Talmud</b>.</li>
      </ul>
      <p>Di mana pun mereka tinggal, komunitas Yahudi mempertahankan iman, hukum, dan bahasa Ibrani untuk doa selama hampir 2,000 tahun.</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: "Diaspora",
  },
  {
    kicker: '4.7', title: "Pengaruh agama Yahudi", sub: "terhadap Kristen, Islam, dan dunia",
    body: `
      <p class="lede">Agama Yahudi adalah yang tertua dari tiga agama yang menyembah satu Tuhan Abraham. Dua agama lainnya tumbuh darinya.</p>
      ${rows(['faith', 'began', "kaitan dengan agama Yahudi"], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? "lebih dari 3,000 tahun lalu" : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li><b>Agama Kristen</b> bermula di kalangan orang Yahudi. Yesus adalah seorang guru Yahudi, dan para pengikut pertamanya adalah orang Yahudi. Umat Kristen mempertahankan Alkitab Ibrani sebagai <b>Perjanjian Lama</b> dalam Alkitab mereka.</li>
        <li><b>Islam</b> mengajarkan bahwa Abraham, Musa, dan nabi-nabi Ibrani lainnya adalah utusan dari satu Tuhan, dan Al-Qur’an menceritakan banyak kisah mereka.</li>
        <li>Gagasan dari Alkitab Ibrani, seperti bahwa setiap orang berharga, bahwa hukum berlaku bahkan bagi raja, dan adanya hari istirahat mingguan, membentuk hukum dan kepercayaan di sebagian besar dunia.</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: "Tiga agama dari satu akar",
  },
];

export const PLATES = {
  land: { text: "Asia Barat Daya dan Mesir: Sungai Nil di barat, Tigris dan Efrat di timur, Gurun Arab di antaranya.", facts: () => [] },
  rivers: { text: "Sungai Nil, serta Efrat dan Tigris: lembah sungai peradaban pertama, di kedua sisi Kanaan.", facts: () => [] },
  canaan: { text: "Kanaan: tanah di antara Sungai Yordan dan Laut Tengah, di persimpangan Mesir dan Mesopotamia.", facts: () => [] },
  kingdom: { text: "Kerajaan bersatu Saul, Daud, dan Salomo, seperti yang digambarkan Alkitab (garis luar disederhanakan).", facts: () => [["David", `about ${yr(M.DAVID)}`], ["Bait Suci Pertama", `about ${yr(M.SOLOMON)}`]] },
  israel: { text: "Kerajaan Israel, di utara, setelah terbelah.", facts: s => [['capital', "Samaria"], ['now', M.kingStage(M.kingYear(s.c))], ["jatuh ke tangan Asyur", `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: "Kerajaan Yehuda, di selatan, dengan Yerusalem dan Bait Suci.", facts: s => [['capital', "Yerusalem"], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ["jatuh ke tangan Babilonia", yr(M.EXILE.fall)]] },
  abraham: { text: "Perjalanan Abraham dari Ur ke Kanaan, seperti diceritakan Kitab Kejadian. Sejarawan tidak punya catatan tentangnya di luar Alkitab.", facts: () => [['from', "Ur, di Mesopotamia"], ["melalui", "Harran"], ['to', "Kanaan"]] },
  exile: { text: "Jalan menuju pembuangan: dari Yerusalem, memutari gurun menyusuri Bulan Sabit Subur, sampai Babilonia.", facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: "Tempat-tempat dalam kisah dan sejarah.", facts: () => [["Ur", "kota asal Abraham, kata Kitab Kejadian"], ["Yerusalem", "ibu kota Daud dan Yehuda"], ["Samaria", "ibu kota Israel"], ["Babilonia", "tempat para buangan dibawa"], ["Niniwe", "ibu kota Asyur"]] },
  sinai: { text: "Gunung Sinai, tempat Musa menerima perintah-perintah itu menurut Alkitab. Letak pastinya tidak diketahui.", facts: () => [] },
  tablets: { text: "Sepuluh Perintah pada dua loh batu.", facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: "Perintah yang sedang dibaca.", facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: "Gulungan Taurat: lima kitab Musa, ditulis tangan dalam bahasa Ibrani pada perkamen.", facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: "Kitab yang sedang terbuka pada gulungan.", facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: "Alkitab Ibrani, Tanakh: namanya dibentuk dari huruf-huruf pertama ketiga bagiannya.", facts: () => M.TANAKH },
  diasland: { text: "Dunia Laut Tengah di bawah Romawi.", facts: () => [] },
  jerusalem: { text: "Yerusalem, tempat Bait Suci Kedua berdiri sampai dihancurkan bangsa Romawi.", facts: () => [["Bait Suci dihancurkan", `${M.TEMPLE_FALL} CE`], ["pemberontakan dipadamkan", `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: "Diaspora: orang Yahudi yang tinggal di luar tanah air mereka, kata Yunani yang berarti “penyebaran”.", facts: () => [] },
  communities: { text: "Beberapa komunitas Yahudi pada zaman Romawi dan sesudahnya.", facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: "Tiga agama dari satu Tuhan Abraham, pada satu garis waktu.", facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: "Agama Yahudi: yang tertua dari ketiganya.", facts: () => [['begins', "lebih dari 3,000 tahun lalu"]] },
  daughters: { text: "Kristen dan Islam sama-sama tumbuh dari keyakinan agama Yahudi akan satu Tuhan.", facts: () => M.FAITHS.slice(1).map(f => [f.name, `sejak sekitar ${yr(f.from)}`]) },
};
