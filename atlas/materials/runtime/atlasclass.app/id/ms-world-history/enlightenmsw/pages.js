// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "Bab 13", title: "Revolusi Ilmiah dan Pencerahan", sub: "cara baru untuk mengetahui, gagasan baru tentang pemerintahan",
    body: `
      <p class="lede">Selama berabad-abad, orang Eropa menjawab pertanyaan besar dengan merujuk pada penulis kuno dan Gereja. Antara sekitar ${M.COPERNICUS} dan ${M.DOCS.at(-1).y}, makin banyak orang mulai menjawabnya dengan cara baru: mengamati, menguji, dan bernalar sendiri.</p>
      <p>Pertama datang <b>Revolusi Ilmiah</b>, yang mengubah cara orang memandang alam semesta. Lalu datang <b>Pencerahan</b>, ketika para pemikir memakai nalar untuk bertanya bagaimana manusia seharusnya diperintah. Gagasan mereka ikut membentuk Deklarasi Kemerdekaan dan Konstitusi AS.</p>
      <p>Gambar ini menunjukkan, dalam ${red('red')}, kota-kota tempat beberapa buku besar zaman ini ditulis, seiring berjalannya tahun.</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Tempat gagasan baru bermula",
  },
  {
    kicker: '13.1', title: "Matahari di pusat", sub: "Copernicus, Kepler, dan Galileo",
    body: `
      <p class="lede">Sejak zaman Yunani kuno, kebanyakan orang Eropa percaya bahwa Bumi diam di pusat alam semesta, dengan Matahari, Bulan, planet, dan bintang mengelilinginya. Gereja juga mengajarkan pandangan ini.</p>
      <ul class="rules">
        <li>Pada ${M.COPERNICUS}, astronom Polandia <b>Nicolaus Copernicus</b> menerbitkan buku yang menyatakan bahwa ${red("Matahari")} berada di pusat, dan ${blue('Earth')} adalah planet yang mengelilinginya.</li>
        <li>Pada ${M.KEPLER}, <b>Johannes Kepler</b> menunjukkan dengan pengukuran yang cermat bahwa planet bergerak dalam elips (lingkaran yang memanjang), bukan lingkaran sempurna.</li>
        <li>Sejak ${M.GALILEO.scope}, <b>Galileo Galilei</b> mengarahkan teleskop ke langit. Ia melihat gunung di Bulan dan, pada ${M.GALILEO.moons}, bulan-bulan yang mengelilingi Jupiter: bukti bahwa tidak semuanya mengelilingi Bumi.</li>
      </ul>
      <p>Dukungan Galileo pada Copernicus membuatnya bermasalah. Pada ${M.GALILEO.trial} pengadilan Gereja memaksanya menarik kembali pandangannya, dan ia menghabiskan sisa hidupnya dalam tahanan rumah.</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "Dari Bumi di pusat ke Matahari",
  },
  {
    kicker: '13.2', title: "Isaac Newton", sub: "satu set hukum untuk langit dan Bumi",
    body: `
      <p class="lede">Pada ${M.NEWTON.principia}, ilmuwan Inggris <b>Isaac Newton</b> menerbitkan <i>Principia</i>, salah satu buku sains terpenting yang pernah ditulis.</p>
      ${rows(["Gagasan Newton", "isinya"], M.LAWS)}
      <p>Satu hukum gravitasi menjelaskan apel yang jatuh dan planet-planet sekaligus. Newton membayangkan sebuah meriam di atas gunung yang sangat tinggi, seperti pada gambar. Tembakan yang lambat jatuh kembali ke tanah. Tembakan yang lebih cepat mendarat lebih jauh. Tembak cukup cepat, dan peluru jatuh mengelilingi Bumi tanpa pernah mendarat: sebuah <b>orbit</b>.</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "Meriam Newton",
  },
  {
    kicker: '13.3', title: "Metode ilmiah", sub: "Bacon dan Descartes",
    body: `
      <p class="lede">Para ilmuwan baru membutuhkan cara yang dapat diandalkan untuk mengetahui apa yang benar. Dua pemikir ikut membentuknya.</p>
      <ul class="rules">
        <li><b>Francis Bacon</b>, penulis Inggris, berpendapat pada ${M.BACON} bahwa orang harus mempelajari alam dengan mengamati dan melakukan percobaan, bukan hanya mempercayai buku-buku lama.</li>
        <li><b>René Descartes</b>, pemikir Prancis, menulis pada ${M.DESCARTES} bahwa kita harus meragukan segalanya sampai nalar membuktikannya. Satu-satunya hal yang tidak bisa ia ragukan adalah bahwa ia sedang berpikir: “Aku berpikir, maka aku ada.”</li>
      </ul>
      <p>Bersama-sama, gagasan mereka berkembang menjadi <b>metode ilmiah</b>, siklus pada gambar: ajukan pertanyaan, buat hipotesis, ujilah, amati dan ukur, lalu tarik kesimpulan yang bisa diperiksa orang lain. Alat-alat baru membantu, seperti mikroskop, teleskop, dan barometer (${M.TORRICELLI}).</p>
      <p>Banyak ilmuwan ini beragama. Mereka percaya sedang menemukan hukum-hukum yang dipakai Tuhan untuk menjalankan dunia.</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "Metode ilmiah",
  },
  {
    kicker: '13.4', title: "Pencerahan", sub: "nalar yang diterapkan pada pemerintahan dan masyarakat",
    body: `
      <p class="lede">Jika nalar dapat menjelaskan alam, tanya para pemikir, dapatkah nalar juga menunjukkan bagaimana manusia seharusnya hidup dan diperintah? Gerakan ini disebut <b>Pencerahan</b>.</p>
      ${rows(['thinker', "gagasan besar"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>Gagasan kuncinya adalah <b>hak alamiah</b>, yang dimiliki setiap orang sejak lahir dan tidak boleh diambil oleh pemerintah mana pun: dalam kata-kata Locke, “nyawa, kebebasan, dan harta milik”. Rousseau membuka bukunya: “Manusia dilahirkan bebas, tetapi di mana-mana ia terbelenggu.”</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Tempat para pemikir menulis",
  },
  {
    kicker: '13.5', title: "Pemisahan kekuasaan", sub: "Tiga cabang menurut Montesquieu",
    body: `
      <p class="lede">Pada ${L[1].y}, penulis Prancis <b>Montesquieu</b> berpendapat bahwa kebebasan hanya aman bila kekuasaan pemerintah dipisahkan, sehingga tidak ada satu orang atau kelompok yang memegang semuanya.</p>
      ${rows(['branch', "tugasnya", "di Amerika Serikat"], M.BRANCHES)}
      <p>Setiap cabang dapat membatasi, atau <b>mengawasi</b>, cabang lainnya, sehingga ketiganya tetap <b>seimbang</b>. Gambar ini menunjukkan pengawasan itu satu per satu.</p>
      <p>Para penyusun Konstitusi AS mempelajari Montesquieu dengan saksama. James Madison menulis pada ${M.FED47}: “Orakel yang selalu dirujuk dan dikutip tentang hal ini adalah Montesquieu yang termasyhur.”</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "Checks and balances",
  },
  {
    kicker: '13.6', title: "Gagasan yang membangun pemerintahan", sub: "dari Pencerahan sampai Konstitusi",
    body: `
      <p class="lede">Gagasan Pencerahan tidak hanya tinggal di buku. Gagasan itu ditulis ke dalam hukum pemerintahan baru.</p>
      <ul class="rules">
        <li><b>Deklarasi Kemerdekaan</b> (${M.DOCS[1].y}) menggemakan Locke: “semua manusia diciptakan setara, dianugerahi oleh Penciptanya hak-hak tertentu yang tidak dapat dicabut, di antaranya Hidup, Kebebasan, dan pengejaran Kebahagiaan.” Pemerintah, katanya, memperoleh kekuasaan dari “persetujuan rakyat yang diperintah”.</li>
        <li><b>Konstitusi AS</b> (${M.DOCS[2].y}) mengikuti Montesquieu, membagi kekuasaan kepada tiga cabang. <b>Bill of Rights</b> (${M.DOCS[4].y}) melindungi kebebasan yang dibela Voltaire, seperti kebebasan berbicara dan beragama.</li>
        <li>Pada ${M.DOCS[3].y}, <b>Deklarasi Hak-Hak Manusia dan Warga Negara</b> dari Revolusi Prancis menyatakan bahwa semua manusia lahir bebas dan setara dalam hak.</li>
      </ul>
      <p>Janji-janji ini pada awalnya tidak ditepati untuk semua orang: orang yang diperbudak dan kaum perempuan tidak disertakan. Namun gagasan tentang hak alamiah dan kesetaraan memberi mereka kata-kata untuk menuntut hak itu kelak.</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "Dari buku ke dokumen pendirian negara",
  },
];

export const PLATES = {
  land: { text: "Eropa, tempat Revolusi Ilmiah dan Pencerahan bermula.", facts: () => [] },
  places: { text: "Kota-kota tempat beberapa buku besar zaman itu ditulis.", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "Orbit mengelilingi pusat. Ukuran, jarak, dan kecepatan tidak sesuai skala.", facts: () => [["Kepler", `${M.KEPLER}: elips, bukan lingkaran`]] },
  center: { text: "Apa yang ada di pusat: Bumi menurut pandangan lama, Matahari menurut Copernicus.", facts: s => [['now', M.helio(s.c) > 0.5 ? "Matahari di pusat" : "Bumi di pusat"], ["Copernicus", `${M.COPERNICUS}`]] },
  earth: { text: "Bumi: planet yang berputar setiap hari dan mengelilingi Matahari setiap tahun.", facts: () => [] },
  planets: { text: "Planet-planet terdekat dengan Matahari.", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "Bumi, menarik segalanya ke pusatnya.", facts: () => [] },
  mountain: { text: "Gunung khayalan Newton, begitu tinggi sehingga puncaknya berada di atas udara.", facts: () => [] },
  paths: { text: "Lintasan tembakan sebelumnya: makin cepat, makin jauh jatuhnya mengelilingi Bumi.", facts: () => [] },
  ball: { text: "Tembakan yang sedang melaju: ia terus jatuh ke arah Bumi, tetapi bergerak ke samping begitu cepat sehingga tanah melengkung menjauh di bawahnya.", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}% dari kecepatan orbit`]] },
  cycle: { text: "Metode ilmiah: siklus pertanyaan dan pengujian.", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "Langkah yang sedang dicapai siklus.", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "Nalar dan bukti: Bacon menekankan percobaan, Descartes menekankan penalaran.", facts: () => [["Bacon", `${M.BACON}`], ["Descartes", `${M.DESCARTES}`]] },
  branches: { text: "Tiga cabang pemerintahan, masing-masing dengan tugasnya sendiri.", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "Pengawasan: satu cabang membatasi cabang lain.", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "Tahun-tahun dari Copernicus sampai Bill of Rights.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "Buku-buku besar sains dan gagasan.", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "Dokumen pendirian negara yang menuangkan gagasan Pencerahan ke dalam hukum.", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "Tahun yang dicapai garis waktu.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
