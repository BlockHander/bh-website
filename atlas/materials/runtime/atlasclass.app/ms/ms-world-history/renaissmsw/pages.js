// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Bab 12", title: "Renaisans, Reformasi dan penerokaan", sub: "c. 1350–1650",
    body: `
      <p class="lede">Selepas Wabak Hitam, Eropah berubah dengan pantas. Di bandar kaya di Itali, artis dan sarjana menoleh kembali kepada Yunani dan Rom purba untuk mendapatkan idea baharu. Kelahiran semula ilmu dan seni ini dipanggil <b>Renaisans</b>, perkataan Perancis untuk “kelahiran semula.”</p>
      <p>Idea baharu tersebar dengan cepat setelah seorang tukang emas Jerman belajar mencetak buku. Bible dan risalah cetak membantu seorang sami bernama Martin Luther memecahkan Gereja di Eropah barat, dalam <b>Reformasi</b>. Dan kelasi Eropah, yang mencari laluan laut ke rempah Asia, merentasi lautan dan menyambung dua belahan dunia untuk selama-lamanya.</p>
      <p>Rajah menunjukkan ${red("negara kota Itali")} tempat Renaisans bermula.</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "Itali, tempat Renaisans bermula",
  },
  {
    kicker: '12.1', title: "Negara kota Itali", sub: "perdagangan, perbankan dan penaung",
    body: `
      <p class="lede">Itali bukan satu negara tetapi banyak <b>negara kota</b> yang merdeka. Perdagangan mereka dengan Mediterranean timur, dibantu oleh Perang Salib, menjadikan mereka antara tempat terkaya di Eropah.</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>Di Florence, keluarga <b>Medici</b> menjadi kaya daripada perbankan. Mulai ${M.MEDICI.cosimo}, Cosimo de’ Medici menguasai kerajaan bandar itu, dan cucunya Lorenzo, yang meninggal pada ${M.MEDICI.lorenzoDied}, terkenal sebagai seorang <b>penaung</b>: orang yang membayar artis dan sarjana untuk bekerja. Keluarga kaya, pedagang dan pope bersaing memenuhi bandar mereka dengan bangunan dan seni yang indah.</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "Negara kota Itali",
  },
  {
    kicker: '12.2', title: "Humanisme dan seni Renaisans", sub: "menoleh kembali kepada Yunani dan Rom",
    body: `
      <p class="lede">Sarjana Renaisans mempelajari tulisan Yunani dan Rom purba. Gerakan ini, <b>humanisme</b>, menghargai keupayaan manusia, kajian sejarah, puisi dan falsafah, serta kehidupan di dunia ini, bukan hanya di akhirat.</p>
      <ul class="rules">
        <li>Artis menggunakan <b>perspektif</b>, menjadikan benda yang jauh lebih kecil supaya lukisan yang rata kelihatan mendalam, dan mengkaji tubuh manusia untuk melukisnya seperti keadaan sebenar.</li>
        <li><b>Leonardo da Vinci</b> (${M.ART.leonardo[0]}–${M.ART.leonardo[1]}) melukis <i>Mona Lisa</i> dan <i>The Last Supper</i>, dan memenuhi buku notanya dengan kajian anatomi dan reka bentuk mesin.</li>
        <li><b>Michelangelo</b> mengukir patung <i>David</i> (${M.ART.david[0]}–${M.ART.david[1]}) dan melukis siling Sistine Chapel di Rom (${M.ART.sistine[0]}–${M.ART.sistine[1]}).</li>
      </ul>
      <p>Arkitek <b>Filippo Brunelleschi</b> menyelesaikan masalah yang tiada orang lain dapat selesaikan: bagaimana mahu membumbung persimpangan terbuka yang besar di katedral Florence. Dari ${M.DOME.from} hingga ${M.DOME.to} para pekerjanya membina sebuah kubah, cincin demi cincin, tanpa rangka kayu untuk menyokongnya, seperti dalam rajah. Ia masih kubah bata terbesar di dunia.</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "Kubah Brunelleschi, 1420–1436",
  },
  {
    kicker: '12.3', title: "Mesin cetak", sub: "buku untuk ramai orang",
    body: `
      <p class="lede">Sebelum percetakan, setiap buku di Eropah disalin dengan tangan, maka buku jarang ditemui dan mahal.</p>
      <p>Di Mainz, Jerman, kira-kira ${M.PRESS.year}, <b>Johannes Gutenberg</b> membina mesin cetak yang mencetak dengan <b>huruf boleh alih</b>: blok logam kecil, satu untuk setiap huruf, yang boleh disusun menjadi baris, didakwat, dicetak dan kemudian digunakan semula. Mesin cetak seperti yang dalam rajah boleh mencetak ratusan helai sehari.</p>
      <p>Bible Gutenberg, siap kira-kira ${M.PRESS.bible}, dicetak dalam kira-kira ${M.PRESS.copies} naskhah. Menjelang 1500, pencetak bekerja di lebih ${M.PRESS.towns} bandar di seluruh Eropah.</p>
      <ul class="rules">
        <li>Buku menjadi lebih murah, dan lebih ramai orang belajar membaca.</li>
        <li>Idea baharu, peta dan penemuan tersebar lebih pantas daripada sebelumnya, dan sarjana dapat menyemak kerja satu sama lain.</li>
        <li>Lebih banyak buku dicetak dalam bahasa harian, bukan hanya Latin.</li>
      </ul>
      <p>(Percetakan dengan blok kayu berukir, dan juga dengan huruf boleh alih, telah dicipta lebih awal di China dan Korea.)</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "Dakwat, tekan, tarik",
  },
  {
    kicker: '12.4', title: "Reformasi", sub: "Luther, Calvin dan tindak balas Katolik",
    body: `
      <p class="lede">Ramai orang Kristian tidak berpuas hati dengan kekayaan pemimpin Gereja dan dengan penjualan <b>indulgensi</b>, bayaran yang kata Gereja boleh memendekkan hukuman dosa selepas mati.</p>
      <p>Pada ${M.THESES}, seorang sami Jerman, <b>Martin Luther</b>, menulis <b>Sembilan Puluh Lima Tesis</b>nya menentang amalan sedemikian di Wittenberg. Salinan cetak tersebar di seluruh Jerman dalam beberapa minggu. Luther mengajar bahawa manusia diselamatkan oleh iman kepada Tuhan, bukan oleh perbuatan baik atau bayaran, dan bahawa Bible, bukan pope, ialah kuasa muktamad. Dia enggan menarik balik kata-katanya pada ${M.WORMS}, dan menterjemahkan Bible ke dalam bahasa Jerman.</p>
      <ul class="rules">
        <li>Pengikut Luther dan orang lain yang memisahkan diri dipanggil <b>Protestan</b>. Gereja ${red("Lutheran")} merebak di seluruh utara Jerman dan Scandinavia.</li>
        <li>Di Geneva, <b>John Calvin</b> memimpin gereja ${blue("Reformed")} yang ketat dan merebak ke Switzerland, Belanda dan Scotland.</li>
        <li>Di England, Henry VIII memutuskan hubungan dengan pope dan menjadikan dirinya ketua Gereja England pada ${M.SUPREMACY} (kelabu).</li>
      </ul>
      <p>Gereja Katolik menjawab dengan pembaharuannya sendiri, <b>Reformasi Katolik</b>. Order Jesuit yang baharu (${M.JESUITS}) membuka sekolah dan menghantar mubaligh ke seluruh dunia, dan <b>Majlis Trent</b> (${M.TRENT[0]}–${M.TRENT[1]}) menamatkan penyalahgunaan sambil mengekalkan ajaran Katolik. Eropah selatan kekal Katolik, dan perang agama menyusul selama seabad.</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "Gereja Eropah, menjelang kira-kira 1600",
  },
  {
    kicker: '12.5', title: "Pelayaran penjelajahan", sub: "laluan laut mengelilingi dunia",
    body: `
      <p class="lede">Rempah, sutera dan barangan lain dari Asia sampai ke Eropah melalui banyak orang tengah, dan setiap seorang menaikkan harga. Portugal dan Sepanyol mahu belayar terus ke Asia.</p>
      <p>Alat baharu memungkinkan pelayaran jauh: <b>karavel</b>, kapal kecil yang laju dan boleh belayar menentang angin; <b>kompas</b> magnet; dan <b>astrolab</b>, untuk mencari garis lintang daripada Matahari dan bintang. Penjelajah belayar untuk emas, untuk kemuliaan, dan untuk menyebarkan agama Kristian.</p>
      <table class="data">
        <tr><th>siapa</th><th>bila</th><th>untuk</th><th>apa</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>Daripada kira-kira ${M.MAGELLAN.crew[0]} lelaki yang bertolak bersama Magellan, hanya ${M.MAGELLAN.crew[1]} yang pulang dengan kapal terakhir; Magellan sendiri terbunuh di Filipina pada ${M.MAGELLAN.killed}. Lama sebelum itu, dari ${M.ZHENG[0]} hingga ${M.ZHENG[1]}, laksamana China <b>Zheng He</b> telah memimpin armada besar sehingga ke Afrika Timur, tetapi China kemudian menghentikan pelayaran itu.</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "Empat pelayaran, 1487–1522",
  },
  {
    kicker: '12.6', title: "Pertukaran Columbus", sub: "dua dunia bersatu",
    body: `
      <p class="lede">Selepas 1492, tumbuhan, haiwan, manusia dan penyakit merentasi Atlantik dalam kedua-dua arah. Ahli sejarah memanggilnya <b>Pertukaran Columbus</b>.</p>
      <table class="data">
        <tr><th>${red("ke benua Amerika")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("ke Eropah, Afrika dan Asia")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>Kentang dan jagung memberi makan penduduk yang bertambah di Eropah, Afrika dan Asia.</li>
        <li>Kuda dan lembu mengubah kehidupan di dataran Amerika.</li>
        <li>Penyakit seperti cacar, yang penduduk asli Amerika tidak kebal terhadapnya, membunuh sebahagian besar penduduk Amerika, di banyak tempat kebanyakan mereka.</li>
        <li>Orang Eropah menubuhkan ladang gula dan memaksa orang Afrika yang diperhambakan bekerja di situ, memulakan perdagangan hamba Atlantik secara besar-besaran.</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "Merentasi Atlantik, dalam kedua-dua arah",
  },
  {
    kicker: '12.7', title: "Pandangan baharu tentang alam semesta", sub: "Revolusi Sains bermula",
    body: `
      <p class="lede">Selama berabad-abad, kebanyakan orang Eropah menerima pandangan purba bahawa Bumi diam di tengah alam semesta, dengan Matahari dan planet mengelilinginya.</p>
      <p>Pada ${M.COPERNICUS}, ahli astronomi Poland <b>Nicolaus Copernicus</b> menerbitkan sebuah buku yang berhujah bahawa ${red("Matahari")} berada di tengah dan ${blue('Earth')} ialah salah satu planet yang mengelilinginya.</p>
      <p>Pada ${M.GALILEO.telescope}, saintis Itali <b>Galileo Galilei</b> membina teleskop dan mengarahkannya ke langit. Pada ${M.GALILEO.moons} dia melihat empat bulan mengelilingi Musytari: bukti bahawa tidak semuanya mengelilingi Bumi. Oleh kerana dia menyokong pandangan Copernicus, Gereja membicarakannya pada ${M.GALILEO.trial} dan memaksanya menarik balik.</p>
      <p>Saintis seperti Copernicus dan Galileo lebih mempercayai pemerhatian dan eksperimen berbanding pihak berkuasa lama. Pendekatan itu, <b>kaedah saintifik</b>, memulakan Revolusi Sains, dan bersama Renaisans, Reformasi dan pelayaran, ia menandakan permulaan dunia moden.</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "Matahari di tengah",
  },
];

export const PLATES = {
  euland: { text: "Eropah semasa Renaisans dan Reformasi.", facts: () => [] },
  italy: { text: "Negara kota Itali, kaya daripada perdagangan dan perbankan.", facts: () => [] },
  cities: { text: "Bandar besar Renaisans Itali.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "Gereja Lutheran, merebak dari Wittenberg.", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "sebelum Luther"]]; } },
  reformed: { text: "Gereja Reformed (Calvinis), merebak dari Geneva.", facts: () => [["Calvin memimpin Geneva", `${M.CALVIN}`]] },
  anglican: { text: "Gereja England, terpisah daripada Rom sejak Henry VIII.", facts: () => [["Akta Ketuanan", `${M.SUPREMACY}`]] },
  reformers: { text: "Wittenberg, Geneva dan Trent.", facts: () => [["Sembilan Puluh Lima Tesis", `${M.THESES}`], ["Majlis Trent", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "Mainz, tempat Gutenberg mencetak Biblenya.", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "Katedral Florence, yang persimpangan besarnya terbuka selama beberapa dekad.", facts: () => [] },
  dome: { text: "Kubah Brunelleschi, dibina cincin demi cincin tanpa rangka kayu di bawahnya.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["cincin diletakkan (model)", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "Cincin yang sedang diletakkan. Setelah tertutup, setiap cincin menyokong dirinya sendiri.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "Lantern di atas, ditambah selepas kubah itu sendiri siap.", facts: () => [] },
  frame: { text: "Mesin cetak skru kayu: memutar palang menekan plat ke bawah pada kertas.", facts: () => [] },
  type: { text: "Huruf boleh alih: huruf logam disusun dalam baris, didakwat, dicetak, kemudian digunakan semula.", facts: () => [] },
  sheets: { text: "Helaian bercetak, disusun untuk dilipat dan dijilid.", facts: s => [["larian ini", `${M.sheetsDone(s.c)} sheets`], ["Bible Gutenberg", `about ${M.PRESS.copies}`]] },
  worldland: { text: "Dunia, seperti yang dihubungkan oleh pelayaran.", facts: () => [] },
  voyages: { text: "Pelayaran sedang berlangsung.", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "Pelayaran yang telah dibuat.", facts: () => [] },
  exchange: { text: "Pertukaran Columbus merentasi Atlantik.", facts: () => [] },
  westward: { text: "Dibawa ke Amerika.", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "Dibawa dari Amerika.", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "Matahari di tengah, seperti yang dicadangkan Copernicus.", facts: () => [["Buku Copernicus", `${M.COPERNICUS}`]] },
  orbits: { text: "Laluan planet mengelilingi Matahari (bukan mengikut skala).", facts: () => [] },
  planets: { text: "Planet yang diketahui sebelum teleskop.", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "Bumi: satu planet di antara yang lain.", facts: () => [] },
  jupiter: { text: "Empat bulan terbesar Musytari, yang dilihat oleh Galileo.", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
