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
    kicker: "Bab 4", title: "Israel Purba dan agama Yahudi", sub: "orang Ibrani dan kepercayaan kepada satu Tuhan",
    body: `
      <p class="lede">Di antara lembah sungai besar Mesir dan Mesopotamia terdapat sebidang tanah sempit di tepi Laut Mediterranean. Pada zaman purba ia dipanggil ${red("Kanaan")}.</p>
      <p>Di sana tinggal sebuah bangsa kecil, orang <b>Ibrani</b>, yang kemudian dipanggil <b>Israel</b> dan kemudian <b>Yahudi</b>. Kerajaan mereka tidak pernah besar, dan empayar yang berkuasa menaklukinya berulang kali. Tetapi agama mereka, <b>agama Yahudi</b>, penyembahan satu Tuhan, telah bertahan kira-kira 3,000 tahun. Ia membentuk dua lagi agama dunia, Kristian dan Islam.</p>
      <p>Banyak yang kita tahu datang daripada <b>Bible Ibrani</b>, kitab suci agama Yahudi. Bab ini menceritakan kisahnya seperti yang diceritakan Bible, dan sejarahnya seperti yang ditarikhkan oleh ahli sejarah dan ahli arkeologi.</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: "Kanaan, di antara dua lembah sungai",
  },
  {
    kicker: '4.1', title: "Abraham dan orang Ibrani", sub: "sebuah perjalanan dan sebuah janji",
    body: `
      <p class="lede">Menurut Bible Ibrani, kisah orang Ibrani bermula dengan <b>Abraham</b>, seorang penternak dari bandar Ur di Mesopotamia.</p>
      <ul class="rules">
        <li>Kitab Genesis menyatakan bahawa Tuhan menyuruh Abraham meninggalkan rumahnya dan pergi ke tanah baharu, ${red("Kanaan")}. Abraham mengembara bersama keluarga dan kawanan ternakannya, mula-mula ke utara ke Harran, kemudian ke selatan.</li>
        <li>Tuhan membuat <b>perjanjian</b>, janji yang mengikat, dengan Abraham: jika dia dan keturunannya setia kepada Tuhan, Tuhan akan memberi mereka tanah itu dan menjadikan mereka bangsa yang besar.</li>
        <li>Cucu Abraham, Yakub, juga dipanggil <b>Israel</b>. Dua belas anak lelakinya, kata Bible, menjadi pengasas dua belas suku Israel.</li>
      </ul>
      <p>Tiada rekod tentang Abraham ditemui di luar Bible, jadi ahli sejarah tidak dapat menarikhkannya; tradisi meletakkannya kira-kira 4,000 tahun lalu. Sebutan tertua tentang bangsa bernama “Israel” terdapat pada batu Mesir, Merneptah Stele, dari kira-kira ${yr(M.STELE)}.</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: "Perjalanan Abraham, seperti yang diceritakan Genesis",
  },
  {
    kicker: '4.2', title: "Musa dan Sepuluh Perintah", sub: "Eksodus dari Mesir",
    body: `
      <p class="lede">Bible Ibrani menyatakan bahawa, pada masa kebuluran, keluarga Yakub berpindah ke Mesir. Kemudian orang Israel diperhambakan di sana.</p>
      <ul class="rules">
        <li>Kitab Exodus menceritakan bagaimana Tuhan memilih <b>Musa</b> untuk memimpin mereka keluar dari Mesir. Perjalanan menuju kebebasan ini dipanggil <b>Eksodus</b>. Orang Yahudi mengingatinya setiap musim bunga pada perayaan <b>Paskah</b> (Passover).</li>
        <li>Dalam perjalanan, di Gunung Sinai, kata Bible, Tuhan memberikan <b>Sepuluh Perintah</b> kepada Musa, diukir pada dua loh batu. Orang Israel mengembara di padang pasir selama 40 tahun sebelum sampai ke Kanaan.</li>
      </ul>
      <p>Rajah menunjukkannya, dipendekkan. Perintah pertama tentang kewajipan kepada Tuhan; selebihnya tentang cara melayan orang lain. (Tradisi Yahudi dan Kristian menomborkannya sedikit berbeza.) Ahli arkeologi tidak menemui bukti langsung tentang Eksodus, dan ahli sejarah berbahas tentang berapa banyak kisah itu benar-benar berlaku, tetapi ia berada di tengah-tengah iman Yahudi.</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: "Dua loh",
  },
  {
    kicker: '4.3', title: "Satu Tuhan dan Torah", sub: "kepercayaan agama Yahudi",
    body: `
      <p class="lede">Kebanyakan bangsa purba menyembah banyak tuhan. Orang Israel akhirnya menyembah hanya satu. Kepercayaan kepada satu Tuhan dipanggil <b>monoteisme</b>.</p>
      <ul class="rules">
        <li>Orang Yahudi percaya Tuhan Maha Berkuasa, ada di mana-mana, dan mengambil berat tentang tindakan manusia. Tuhan tidak boleh dilihat, jadi agama Yahudi melarang pembuatan berhala.</li>
        <li><b>Torah</b>, lima kitab Musa, mengandungi hukum agama Yahudi dan sejarah awalnya. Kitab-kitabnya ialah ${M.BOOKS.join(', ')}. Ia ditulis dengan tangan pada gulungan dan dibaca dengan kuat di <b>sinagog</b>, rumah solat dan pengajian.</li>
        <li>Torah ialah yang pertama daripada tiga bahagian Bible Ibrani, <b>Tanakh</b>.</li>
      </ul>
      ${rows(['part', "apa yang dipegangnya"], M.TANAKH)}
      <p>Agama Yahudi mengajarkan <b>keadilan</b> dan <b>kebenaran</b>: melayan orang lain dengan adil, membantu orang miskin dan orang asing, dan berehat pada hari <b>Sabat</b>, hari ketujuh. Nabi seperti Yesaya dan Yeremia memberi amaran kepada pemerintah yang melanggar hukum ini.</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: "Gulungan Torah",
  },
  {
    kicker: '4.4', title: "Kerajaan Israel dan Yehuda", sub: "Daud, Sulaiman dan kerajaan yang berpecah dua",
    body: `
      <p class="lede">Bible menyatakan bahawa dua belas suku meminta seorang raja untuk menyatukan mereka menentang musuh. Yang pertama ialah Saul. Yang seterusnya, <b>Daud</b>, kira-kira ${yr(M.DAVID)}, menjadikan <b>Jerusalem</b> ibu negaranya.</p>
      <ul class="rules">
        <li>Anak Daud, <b>Sulaiman</b>, yang terkenal dengan kebijaksanaannya, membina <b>Kuil</b> besar pertama di Jerusalem, pusat ibadat orang Israel, kira-kira ${yr(M.SOLOMON)}.</li>
        <li>Selepas Sulaiman meninggal, kira-kira ${yr(M.SPLIT)}, kerajaan itu berpecah dua: ${blue("Israel")} di utara, dengan ibu negaranya di Samaria, dan ${red("Yehuda")} di selatan, dengan Jerusalem. Nama “Yahudi” berasal daripada Yehuda.</li>
        <li>Kira-kira ${yr(M.ASSYRIA)}, Empayar Assyria menakluki Israel dan membawa pergi ramai penduduknya. Mereka diingati sebagai “sepuluh suku yang hilang.”</li>
      </ul>
      <p>Ahli sejarah dan ahli arkeologi masih berbahas tentang betapa besar dan kayanya kerajaan Daud dan Sulaiman sebenarnya. Tarikh mereka kebanyakannya datang daripada Bible, disemak dengan rekod Mesir, Assyria dan Babylon.</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: "Satu kerajaan menjadi dua",
  },
  {
    kicker: '4.5', title: "Buangan dan kepulangan", sub: "Babylon dan Kuil Kedua",
    body: `
      <p class="lede">Yehuda bertahan lebih seabad lebih lama daripada Israel. Kemudian orang Babylon datang.</p>
      <ul class="rules">
        <li>Pada ${yr(M.EXILE.fall)}, raja Babylon Nebuchadnezzar II memusnahkan Jerusalem dan Kuil serta membawa beribu-ribu orang Yehuda ke Babylon. Inilah <b>Buangan Babylon</b>.</li>
        <li>Jauh dari rumah dan tanpa Kuil, orang buangan mengekalkan iman mereka dengan berkumpul untuk berdoa, mengkaji hukum mereka dan menjaga hari Sabat. Agama Yahudi menjadi agama yang boleh diamalkan di mana-mana.</li>
        <li>Pada ${yr(M.EXILE.cyrus)}, raja Parsi <b>Cyrus Agung</b> menakluki Babylon dan membenarkan orang buangan pulang. Ramai yang kembali dan membina <b>Kuil Kedua</b>, siap kira-kira ${yr(M.EXILE.temple2)}.</li>
      </ul>
      <p>Tidak semua orang kembali. Ramai orang Yahudi kekal di Babylon, tempat komuniti besar tinggal selama 2,500 tahun berikutnya.</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: "Ke Babylon dan kembali",
  },
  {
    kicker: '4.6', title: "Diaspora", sub: "Komuniti Yahudi yang jauh dari rumah",
    body: `
      <p class="lede">Menjelang zaman Rom, orang Yahudi tinggal di bandar di sekitar Mediterranean dan di timur. Orang Yahudi yang tinggal di luar tanah air mereka dipanggil <b>diaspora</b>, perkataan Yunani yang bermaksud “penyebaran.”</p>
      <ul class="rules">
        <li>Judea jatuh di bawah pemerintahan Rom. Pada 66 CE orang Yahudi memberontak. Pada ${M.TEMPLE_FALL} CE orang Rom menawan Jerusalem dan memusnahkan Kuil Kedua. Kuil itu tidak pernah dibina semula.</li>
        <li>Selepas satu lagi pemberontakan gagal (${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]} CE), orang Rom melarang orang Yahudi memasuki Jerusalem, dan lebih ramai orang Yahudi meninggalkan tanah itu.</li>
        <li>Tanpa Kuil, kehidupan Yahudi berpusat pada sinagog, keluarga dan ajaran <b>rabbi</b>, sarjana hukum Yahudi. Perbincangan mereka ditulis dalam <b>Talmud</b>.</li>
      </ul>
      <p>Di mana-mana mereka tinggal, komuniti Yahudi mengekalkan iman, hukum dan bahasa Ibrani untuk berdoa selama hampir 2,000 tahun.</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: "Diaspora",
  },
  {
    kicker: '4.7', title: "Pengaruh agama Yahudi", sub: "terhadap agama Kristian, Islam dan dunia",
    body: `
      <p class="lede">Agama Yahudi ialah yang tertua daripada tiga agama yang menyembah satu Tuhan Abraham. Dua yang lain berkembang daripadanya.</p>
      ${rows(['faith', 'began', "kaitan dengan agama Yahudi"], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? "lebih daripada 3,000 tahun lalu" : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li><b>Agama Kristian</b> bermula dalam kalangan orang Yahudi. Yesus ialah seorang guru Yahudi, dan pengikut pertamanya orang Yahudi. Orang Kristian mengekalkan Bible Ibrani sebagai <b>Perjanjian Lama</b> dalam Bible mereka.</li>
        <li><b>Islam</b> mengajarkan bahawa Abraham (Nabi Ibrahim), Musa dan nabi Ibrani yang lain ialah utusan satu Tuhan, dan Al-Quran menceritakan banyak kisah mereka.</li>
        <li>Idea daripada Bible Ibrani, seperti bahawa setiap orang ada nilainya, bahawa undang-undang terpakai kepada raja sekalipun, dan hari berehat mingguan, membentuk undang-undang dan kepercayaan di kebanyakan dunia.</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: "Tiga agama daripada satu akar",
  },
];

export const PLATES = {
  land: { text: "Asia Barat Daya dan Mesir: Sungai Nil di barat, Tigris dan Euphrates di timur, Gurun Arab di antaranya.", facts: () => [] },
  rivers: { text: "Sungai Nil, serta Euphrates dan Tigris: lembah sungai tamadun pertama, di kedua-dua sisi Kanaan.", facts: () => [] },
  canaan: { text: "Kanaan: tanah di antara Sungai Jordan dan Mediterranean, di persimpangan Mesir dan Mesopotamia.", facts: () => [] },
  kingdom: { text: "Kerajaan bersatu Saul, Daud dan Sulaiman, seperti yang diterangkan Bible (rangka dipermudah).", facts: () => [["David", `about ${yr(M.DAVID)}`], ["Kuil Pertama", `about ${yr(M.SOLOMON)}`]] },
  israel: { text: "Kerajaan Israel, di utara, selepas perpecahan.", facts: s => [['capital', "Samaria"], ['now', M.kingStage(M.kingYear(s.c))], ["jatuh kepada Assyria", `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: "Kerajaan Yehuda, di selatan, dengan Jerusalem dan Kuil.", facts: s => [['capital', "Baitulmaqdis"], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ["jatuh kepada Babylon", yr(M.EXILE.fall)]] },
  abraham: { text: "Perjalanan Abraham dari Ur ke Kanaan, seperti yang diceritakan kitab Genesis. Ahli sejarah tidak mempunyai rekod tentangnya di luar Bible.", facts: () => [['from', "Ur, di Mesopotamia"], ["melalui", "Harran"], ['to', "Kanaan"]] },
  exile: { text: "Jalan ke buangan: dari Jerusalem, mengelilingi padang pasir di sepanjang Bulan Sabit Subur, ke Babylon.", facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: "Tempat dalam kisah dan sejarah.", facts: () => [["Ur", "bandar asal Abraham, kata Genesis"], ["Baitulmaqdis", "ibu negara Daud dan Yehuda"], ["Samaria", "ibu negara Israel"], ["Babylon", "tempat orang buangan dibawa"], ["Nineveh", "ibu negara Assyria"]] },
  sinai: { text: "Gunung Sinai, tempat Bible menyatakan Musa menerima perintah. Lokasinya tidak diketahui dengan pasti.", facts: () => [] },
  tablets: { text: "Sepuluh Perintah pada dua loh batu.", facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: "Perintah yang sedang dibaca.", facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: "Gulungan Torah: lima kitab Musa, ditulis dengan tangan dalam bahasa Ibrani pada kulit perkamen.", facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: "Kitab yang dibuka pada gulungan itu.", facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: "Bible Ibrani, Tanakh: namanya dibuat daripada huruf pertama tiga bahagiannya.", facts: () => M.TANAKH },
  diasland: { text: "Dunia Mediterranean di bawah Rom.", facts: () => [] },
  jerusalem: { text: "Jerusalem, tempat Kuil Kedua berdiri sehingga orang Rom memusnahkannya.", facts: () => [["Kuil dimusnahkan", `${M.TEMPLE_FALL} CE`], ["pemberontakan dihancurkan", `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: "Diaspora: orang Yahudi yang tinggal di luar tanah air mereka, perkataan Yunani yang bermaksud “penyebaran.”", facts: () => [] },
  communities: { text: "Beberapa komuniti Yahudi pada zaman Rom dan selepasnya.", facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: "Tiga agama satu Tuhan Abraham, pada satu garis masa.", facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: "Agama Yahudi: yang tertua daripada ketiga-tiganya.", facts: () => [['begins', "lebih daripada 3,000 tahun lalu"]] },
  daughters: { text: "Agama Kristian dan Islam kedua-duanya berkembang daripada kepercayaan agama Yahudi kepada satu Tuhan.", facts: () => M.FAITHS.slice(1).map(f => [f.name, `dari kira-kira ${yr(f.from)}`]) },
};
