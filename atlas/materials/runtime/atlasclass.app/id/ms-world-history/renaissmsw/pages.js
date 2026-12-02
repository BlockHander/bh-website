// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Bab 12", title: "Renaisans, Reformasi, dan penjelajahan", sub: "c. 1350–1650",
    body: `
      <p class="lede">Setelah Maut Hitam, Eropa berubah dengan cepat. Di kota-kota kaya Italia, para seniman dan cendekiawan menengok ke Yunani dan Romawi kuno untuk mencari gagasan baru. Kelahiran kembali ilmu dan seni ini disebut <b>Renaisans</b>, bahasa Prancis untuk “kelahiran kembali”.</p>
      <p>Gagasan baru menyebar cepat setelah seorang pandai emas Jerman belajar mencetak buku. Alkitab dan selebaran cetak membantu seorang biarawan bernama Martin Luther memecah Gereja di Eropa barat, dalam <b>Reformasi</b>. Dan para pelaut Eropa, yang mencari jalur laut ke rempah-rempah Asia, menyeberangi samudra dan menyatukan dua belahan dunia untuk selamanya.</p>
      <p>Gambar ini menunjukkan ${red("negara-negara kota Italia")} tempat Renaisans bermula.</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "Italia, tempat Renaisans bermula",
  },
  {
    kicker: '12.1', title: "Negara-negara kota Italia", sub: "perdagangan, perbankan, dan pelindung seni",
    body: `
      <p class="lede">Italia bukan satu negara, melainkan banyak <b>negara-kota</b> yang merdeka. Perdagangan mereka dengan Laut Tengah bagian timur, yang dibantu oleh Perang Salib, menjadikan mereka salah satu tempat terkaya di Eropa.</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>Di Florence, keluarga <b>Medici</b> menjadi kaya dari perbankan. Sejak ${M.MEDICI.cosimo}, Cosimo de’ Medici mengendalikan pemerintahan kota, dan cucunya, Lorenzo, yang wafat pada ${M.MEDICI.lorenzoDied}, terkenal sebagai seorang <b>patron</b>: orang yang membayar seniman dan cendekiawan untuk berkarya. Keluarga kaya, pedagang, dan paus bersaing memenuhi kota mereka dengan bangunan dan seni yang indah.</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "Negara-negara kota Italia",
  },
  {
    kicker: '12.2', title: "Humanisme dan seni Renaisans", sub: "menengok kembali ke Yunani dan Romawi",
    body: `
      <p class="lede">Para cendekiawan Renaisans mempelajari tulisan-tulisan Yunani dan Romawi kuno. Gerakan ini, <b>humanisme</b>, menghargai kemampuan manusia, studi sejarah, puisi, dan filsafat, serta kehidupan di dunia ini, bukan hanya di akhirat.</p>
      <ul class="rules">
        <li>Para seniman memakai <b>perspektif</b>, yaitu menggambar benda yang jauh lebih kecil agar lukisan datar tampak berkedalaman, dan mempelajari tubuh manusia agar bisa menggambarnya sebagaimana adanya.</li>
        <li><b>Leonardo da Vinci</b> (${M.ART.leonardo[0]}–${M.ART.leonardo[1]}) melukis <i>Mona Lisa</i> dan <i>The Last Supper</i>, serta memenuhi buku catatannya dengan studi anatomi dan rancangan mesin.</li>
        <li><b>Michelangelo</b> memahat patung <i>David</i> (${M.ART.david[0]}–${M.ART.david[1]}) dan melukis langit-langit Kapel Sistina di Roma (${M.ART.sistine[0]}–${M.ART.sistine[1]}).</li>
      </ul>
      <p>Arsitek <b>Filippo Brunelleschi</b> memecahkan masalah yang tidak bisa dipecahkan orang lain: cara menutup persilangan besar yang terbuka di katedral Florence. Dari ${M.DOME.from} hingga ${M.DOME.to}, para pekerjanya membangun kubah cincin demi cincin, tanpa rangka kayu untuk menopangnya, seperti pada gambar. Kubah itu masih menjadi kubah bata terbesar di dunia.</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "Kubah Brunelleschi, 1420–1436",
  },
  {
    kicker: '12.3', title: "Mesin cetak", sub: "buku untuk banyak orang",
    body: `
      <p class="lede">Sebelum ada percetakan, setiap buku di Eropa disalin dengan tangan, sehingga buku langka dan mahal.</p>
      <p>Di Mainz, Jerman, sekitar ${M.PRESS.year}, <b>Johannes Gutenberg</b> membuat mesin cetak yang mencetak dengan <b>huruf lepas</b>: balok logam kecil, satu untuk setiap huruf, yang bisa disusun menjadi baris, diberi tinta, dicetak, lalu dipakai lagi. Mesin cetak seperti pada gambar bisa mencetak ratusan lembar sehari.</p>
      <p>Alkitab Gutenberg, selesai sekitar ${M.PRESS.bible}, dicetak sebanyak sekitar ${M.PRESS.copies} eksemplar. Pada 1500, para pencetak bekerja di lebih dari ${M.PRESS.towns} kota di seluruh Eropa.</p>
      <ul class="rules">
        <li>Buku menjadi lebih murah, dan lebih banyak orang belajar membaca.</li>
        <li>Gagasan baru, peta, dan penemuan menyebar lebih cepat dari sebelumnya, dan para cendekiawan bisa memeriksa karya satu sama lain.</li>
        <li>Lebih banyak buku dicetak dalam bahasa sehari-hari, bukan hanya bahasa Latin.</li>
      </ul>
      <p>(Percetakan dengan balok kayu berukir, dan bahkan dengan huruf lepas, sudah ditemukan jauh lebih awal di Tiongkok dan Korea.)</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "Tinta, mesin cetak, tarik",
  },
  {
    kicker: '12.4', title: "Reformasi", sub: "Luther, Calvin, dan tanggapan Katolik",
    body: `
      <p class="lede">Banyak orang Kristen tidak puas dengan kekayaan para pemimpin Gereja dan penjualan <b>indulgensi</b>, pembayaran yang menurut Gereja dapat mempersingkat hukuman dosa setelah kematian.</p>
      <p>Pada ${M.THESES}, seorang biarawan Jerman, <b>Martin Luther</b>, menulis <b>Sembilan Puluh Lima Tesis</b> menentang praktik semacam itu di Wittenberg. Salinan cetaknya menyebar ke seluruh Jerman dalam beberapa minggu. Luther mengajarkan bahwa manusia diselamatkan oleh iman kepada Tuhan, bukan oleh perbuatan baik atau pembayaran, dan bahwa Alkitab, bukan paus, adalah otoritas tertinggi. Ia menolak menarik kembali ucapannya pada ${M.WORMS}, dan menerjemahkan Alkitab ke dalam bahasa Jerman.</p>
      <ul class="rules">
        <li>Para pengikut Luther dan orang lain yang memisahkan diri disebut <b>Protestan</b>. Gereja-gereja ${red("Lutheran")} menyebar di Jerman utara dan Skandinavia.</li>
        <li>Di Jenewa, <b>John Calvin</b> memimpin gereja ${blue("Reformasi")} yang ketat dan menyebar ke Swiss, Belanda, dan Skotlandia.</li>
        <li>Di Inggris, Henry VIII memutuskan hubungan dengan paus dan menjadikan dirinya kepala Gereja Inggris pada ${M.SUPREMACY} (abu-abu).</li>
      </ul>
      <p>Gereja Katolik menanggapinya dengan reformasinya sendiri, yaitu <b>Reformasi Katolik</b>. Ordo Jesuit yang baru (${M.JESUITS}) membuka sekolah dan mengirim misionaris ke seluruh dunia, dan <b>Konsili Trente</b> (${M.TRENT[0]}–${M.TRENT[1]}) mengakhiri penyimpangan sambil mempertahankan ajaran Katolik. Eropa selatan tetap Katolik, dan perang agama berlangsung selama satu abad.</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "Gereja-gereja Eropa, sekitar 1600",
  },
  {
    kicker: '12.5', title: "Pelayaran penjelajahan", sub: "jalur laut mengelilingi dunia",
    body: `
      <p class="lede">Rempah-rempah, sutra, dan barang lain dari Asia sampai ke Eropa melalui banyak perantara, dan setiap perantara menaikkan harganya. Portugal dan Spanyol ingin berlayar langsung ke Asia.</p>
      <p>Alat-alat baru memungkinkan pelayaran jauh: <b>karavel</b>, kapal kecil yang cepat dan bisa berlayar melawan angin; <b>kompas</b> magnetik; dan <b>astrolab</b>, untuk menentukan garis lintang dari Matahari dan bintang. Para penjelajah berlayar demi emas, kejayaan, dan untuk menyebarkan agama Kristen.</p>
      <table class="data">
        <tr><th>siapa</th><th>kapan</th><th>untuk</th><th>apa</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>Dari sekitar ${M.MAGELLAN.crew[0]} orang yang berangkat bersama Magellan, hanya ${M.MAGELLAN.crew[1]} yang pulang dengan kapal terakhir; Magellan sendiri tewas di Filipina pada ${M.MAGELLAN.killed}. Jauh sebelumnya, dari ${M.ZHENG[0]} hingga ${M.ZHENG[1]}, laksamana Tiongkok <b>Zheng He</b> memimpin armada-armada besar hingga ke Afrika Timur, tetapi Tiongkok kemudian menghentikan pelayaran itu.</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "Empat pelayaran, 1487–1522",
  },
  {
    kicker: '12.6', title: "Pertukaran Kolumbus", sub: "dua dunia yang bersatu",
    body: `
      <p class="lede">Setelah 1492, tumbuhan, hewan, manusia, dan penyakit menyeberangi Atlantik ke dua arah. Para sejarawan menyebutnya <b>Pertukaran Columbus</b>.</p>
      <table class="data">
        <tr><th>${red("ke benua Amerika")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("ke Eropa, Afrika, dan Asia")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>Kentang dan jagung menghidupi penduduk yang bertambah di Eropa, Afrika, dan Asia.</li>
        <li>Kuda dan sapi mengubah kehidupan di dataran Amerika.</li>
        <li>Penyakit seperti cacar, yang tidak bisa dilawan oleh penduduk asli Amerika karena mereka belum kebal, membunuh sebagian besar penduduk Amerika, di banyak tempat sebagian besar dari mereka.</li>
        <li>Orang Eropa membuka perkebunan tebu dan memaksa orang Afrika yang diperbudak bekerja di sana, sehingga perdagangan budak lintas Atlantik dimulai dalam skala yang sangat besar.</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "Menyeberangi Atlantik, ke dua arah",
  },
  {
    kicker: '12.7', title: "Pandangan baru tentang alam semesta", sub: "Revolusi Ilmiah dimulai",
    body: `
      <p class="lede">Selama berabad-abad, sebagian besar orang Eropa menerima pandangan kuno bahwa Bumi diam di pusat alam semesta, dengan Matahari dan planet-planet mengelilinginya.</p>
      <p>Pada ${M.COPERNICUS}, astronom Polandia <b>Nicolaus Copernicus</b> menerbitkan sebuah buku yang berpendapat bahwa ${red("Matahari")} berada di pusat dan ${blue('Earth')} adalah salah satu planet yang mengelilinginya.</p>
      <p>Pada ${M.GALILEO.telescope}, ilmuwan Italia <b>Galileo Galilei</b> membuat teleskop dan mengarahkannya ke langit. Pada ${M.GALILEO.moons} ia melihat empat bulan mengelilingi Jupiter: bukti bahwa tidak semuanya mengelilingi Bumi. Karena ia membela pandangan Copernicus, Gereja mengadilinya pada ${M.GALILEO.trial} dan memaksanya menarik kembali pendapatnya.</p>
      <p>Ilmuwan seperti Copernicus dan Galileo lebih memercayai pengamatan dan percobaan daripada otoritas lama. Cara itu, <b>metode ilmiah</b>, memulai Revolusi Ilmiah, dan bersama Renaisans, Reformasi, dan pelayaran-pelayaran itu, menandai awal dunia modern.</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "Matahari di pusat",
  },
];

export const PLATES = {
  euland: { text: "Eropa pada masa Renaisans dan Reformasi.", facts: () => [] },
  italy: { text: "Negara-negara kota Italia, kaya dari perdagangan dan perbankan.", facts: () => [] },
  cities: { text: "Kota-kota besar Renaisans Italia.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "Gereja Lutheran, menyebar dari Wittenberg.", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "sebelum Luther"]]; } },
  reformed: { text: "Gereja Reformasi (Calvinis), menyebar dari Jenewa.", facts: () => [["Calvin memimpin Jenewa", `${M.CALVIN}`]] },
  anglican: { text: "Gereja Inggris, terpisah dari Roma sejak Henry VIII.", facts: () => [["Undang-Undang Supremasi", `${M.SUPREMACY}`]] },
  reformers: { text: "Wittenberg, Jenewa, dan Trente.", facts: () => [["Sembilan Puluh Lima Tesis", `${M.THESES}`], ["Konsili Trente", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "Mainz, tempat Gutenberg mencetak Alkitabnya.", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "Katedral Florence, yang persilangan besarnya terbuka selama puluhan tahun.", facts: () => [] },
  dome: { text: "Kubah Brunelleschi, dibangun cincin demi cincin tanpa rangka kayu di bawahnya.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["cincin terpasang (model)", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "Cincin yang sedang dipasang. Setelah tertutup, setiap cincin menopang dirinya sendiri.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "Lentera di puncak, ditambahkan setelah kubahnya selesai.", facts: () => [] },
  frame: { text: "Mesin cetak ulir kayu: memutar tuas menekan pelat ke bawah ke atas kertas.", facts: () => [] },
  type: { text: "Huruf lepas: huruf logam disusun menjadi baris, diberi tinta, dicetak, lalu dipakai lagi.", facts: () => [] },
  sheets: { text: "Lembaran hasil cetak, ditumpuk untuk dilipat dan dijilid.", facts: s => [["putaran ini", `${M.sheetsDone(s.c)} sheets`], ["Alkitab Gutenberg", `about ${M.PRESS.copies}`]] },
  worldland: { text: "Dunia, seperti yang dihubungkan oleh pelayaran-pelayaran itu.", facts: () => [] },
  voyages: { text: "Pelayaran yang sedang berlangsung.", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "Pelayaran yang sudah dilakukan.", facts: () => [] },
  exchange: { text: "Pertukaran Columbus melintasi Atlantik.", facts: () => [] },
  westward: { text: "Dibawa ke Amerika.", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "Dibawa dari Amerika.", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "Matahari di pusat, seperti yang diusulkan Copernicus.", facts: () => [["Buku Copernicus", `${M.COPERNICUS}`]] },
  orbits: { text: "Lintasan planet mengelilingi Matahari (tidak sesuai skala).", facts: () => [] },
  planets: { text: "Planet-planet yang dikenal sebelum teleskop.", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "Bumi: satu planet di antara planet-planet lainnya.", facts: () => [] },
  jupiter: { text: "Empat bulan terbesar Jupiter, yang dilihat Galileo.", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
