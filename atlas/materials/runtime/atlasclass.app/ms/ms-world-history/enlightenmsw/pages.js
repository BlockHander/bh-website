// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "Bab 13", title: "Revolusi Sains dan Zaman Pencerahan", sub: "cara baharu untuk mengetahui, idea baharu tentang pemerintahan",
    body: `
      <p class="lede">Selama berabad-abad, orang Eropah menjawab soalan besar dengan merujuk penulis purba dan Gereja. Antara kira-kira ${M.COPERNICUS} dan ${M.DOCS.at(-1).y}, semakin ramai orang mula menjawabnya dengan cara baharu: dengan mencerap, menguji dan berfikir sendiri.</p>
      <p>Mula-mula datang <b>Revolusi Saintifik</b>, yang mengubah cara orang melihat alam semesta. Kemudian datang <b>Zaman Pencerahan</b>, apabila para pemikir menggunakan akal untuk bertanya bagaimana manusia patut diperintah. Idea mereka membantu membentuk Deklarasi Kemerdekaan dan Perlembagaan AS.</p>
      <p>Rajah menunjukkan, dalam ${red('red')}, bandar tempat sebahagian buku hebat pada zaman ini ditulis, apabila tahun berlalu.</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Tempat idea baharu bermula",
  },
  {
    kicker: '13.1', title: "Matahari di tengah", sub: "Copernicus, Kepler dan Galileo",
    body: `
      <p class="lede">Sejak zaman Yunani purba, kebanyakan orang Eropah percaya Bumi diam di tengah alam semesta, dengan Matahari, Bulan, planet dan bintang mengelilinginya. Gereja juga mengajarkan pandangan ini.</p>
      <ul class="rules">
        <li>Pada ${M.COPERNICUS}, ahli astronomi Poland <b>Nicolaus Copernicus</b> menerbitkan buku yang mengatakan bahawa ${red("Matahari")} berada di tengah, dan ${blue('Earth')} ialah planet yang mengelilinginya.</li>
        <li>Pada ${M.KEPLER}, <b>Johannes Kepler</b> menunjukkan melalui ukuran yang teliti bahawa planet bergerak dalam elips (bulatan yang diregangkan), bukan bulatan sempurna.</li>
        <li>Dari ${M.GALILEO.scope}, <b>Galileo Galilei</b> mengarahkan teleskop ke langit. Dia melihat gunung di Bulan dan, pada ${M.GALILEO.moons}, bulan yang mengelilingi Musytari: bukti bahawa bukan semuanya mengelilingi Bumi.</li>
      </ul>
      <p>Sokongan Galileo terhadap Copernicus menyebabkan dia berada dalam masalah. Pada ${M.GALILEO.trial}, mahkamah Gereja memaksanya menarik balik pandangannya, dan dia menghabiskan sisa hidupnya dalam tahanan rumah.</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "Dari Bumi di tengah kepada Matahari",
  },
  {
    kicker: '13.2', title: "Isaac Newton", sub: "satu set hukum untuk langit dan Bumi",
    body: `
      <p class="lede">Pada ${M.NEWTON.principia}, saintis England <b>Isaac Newton</b> menerbitkan <i>Principia</i>, salah satu buku sains terpenting yang pernah ditulis.</p>
      ${rows(["Idea Newton", "apa yang dikatakannya"], M.LAWS)}
      <p>Satu hukum graviti menerangkan epal yang jatuh dan planet sekali gus. Newton membayangkan sebuah meriam di atas gunung yang sangat tinggi, seperti ditunjukkan dalam rajah. Tembakan perlahan jatuh semula ke tanah. Tembakan yang lebih laju mendarat lebih jauh. Tembak cukup laju, dan ia jatuh mengelilingi Bumi tanpa pernah mendarat: sebuah <b>orbit</b>.</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "Meriam Newton",
  },
  {
    kicker: '13.3', title: "Kaedah saintifik", sub: "Bacon dan Descartes",
    body: `
      <p class="lede">Para saintis baharu memerlukan cara yang boleh dipercayai untuk mengetahui perkara yang benar. Dua pemikir membantu membentuknya.</p>
      <ul class="rules">
        <li><b>Francis Bacon</b>, seorang penulis England, berhujah pada ${M.BACON} bahawa manusia patut mempelajari alam dengan mencerap dan menjalankan eksperimen, bukan hanya mempercayai buku lama.</li>
        <li><b>René Descartes</b>, seorang pemikir Perancis, menulis pada ${M.DESCARTES} bahawa kita patut meragui segala-galanya sehingga akal membuktikannya. Satu-satunya perkara yang tidak dapat diragukannya ialah bahawa dia sedang berfikir: “I think, therefore I am.”</li>
      </ul>
      <p>Bersama-sama, idea mereka berkembang menjadi <b>kaedah saintifik</b>, kitaran dalam rajah: ajukan soalan, bentuk hipotesis, uji, cerap dan ukur, dan buat kesimpulan yang boleh disemak orang lain. Alat baharu membantu, seperti mikroskop, teleskop dan barometer (${M.TORRICELLI}).</p>
      <p>Ramai saintis ini beragama. Mereka percaya mereka sedang menemui hukum yang digunakan Tuhan untuk menjalankan dunia.</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "Kaedah saintifik",
  },
  {
    kicker: '13.4', title: "Pencerahan", sub: "akal yang digunakan pada pemerintahan dan masyarakat",
    body: `
      <p class="lede">Jika akal boleh menerangkan alam, tanya para pemikir, bolehkah ia juga menunjukkan bagaimana manusia patut hidup dan diperintah? Gerakan ini dipanggil <b>Zaman Pencerahan</b>.</p>
      ${rows(['thinker', "idea besar"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>Idea utamanya ialah <b>hak asasi semula jadi</b>, yang dimiliki setiap orang sejak lahir dan tidak boleh diambil oleh mana-mana kerajaan: dalam kata-kata Locke, “lives, liberties and estates.” Rousseau memulakan bukunya: “Man is born free, and everywhere he is in chains.”</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Tempat para pemikir menulis",
  },
  {
    kicker: '13.5', title: "Pengasingan kuasa", sub: "Tiga cabang Montesquieu",
    body: `
      <p class="lede">Pada ${L[1].y}, penulis Perancis <b>Montesquieu</b> berhujah bahawa kebebasan hanya selamat apabila kuasa kerajaan dipisahkan, supaya tiada seorang atau satu kumpulan pun memegang semuanya.</p>
      ${rows(['branch', "tugasnya", "di Amerika Syarikat"], M.BRANCHES)}
      <p>Setiap cabang boleh menghadkan, atau <b>menyemak</b>, cabang lain, jadi ketiga-tiganya kekal <b>seimbang</b>. Rajah menunjukkan semakan itu satu demi satu.</p>
      <p>Penulis Perlembagaan AS mengkaji Montesquieu dengan teliti. James Madison menulis pada ${M.FED47}: “The oracle who is always consulted and cited on this subject is the celebrated Montesquieu.”</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "Semak dan imbang",
  },
  {
    kicker: '13.6', title: "Idea yang membina kerajaan", sub: "dari Zaman Pencerahan hingga Perlembagaan",
    body: `
      <p class="lede">Idea Zaman Pencerahan tidak kekal dalam buku. Ia ditulis ke dalam undang-undang kerajaan baharu.</p>
      <ul class="rules">
        <li><b>Deklarasi Kemerdekaan</b> (${M.DOCS[1].y}) menggemakan Locke: “all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.” Kerajaan, katanya, mendapat kuasa daripada “the consent of the governed.”</li>
        <li><b>Perlembagaan AS</b> (${M.DOCS[2].y}) mengikut Montesquieu, dengan membahagikan kuasa kepada tiga cabang. <b>Bill of Rights</b> (${M.DOCS[4].y}) melindungi kebebasan yang dibela Voltaire, seperti bersuara dan beragama.</li>
        <li>Pada ${M.DOCS[3].y}, <b>Declaration of the Rights of Man</b> semasa Revolusi Perancis mengisytiharkan bahawa semua lelaki dilahirkan bebas dan sama dari segi hak.</li>
      </ul>
      <p>Janji-janji ini pada mulanya tidak ditunaikan untuk semua orang: orang yang diperhambakan dan wanita ditinggalkan. Tetapi idea hak asasi semula jadi dan kesamaan memberi mereka kata-kata untuk menuntut hak itu kemudian.</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "Daripada buku kepada dokumen asas",
  },
];

export const PLATES = {
  land: { text: "Eropah, tempat Revolusi Saintifik dan Zaman Pencerahan bermula.", facts: () => [] },
  places: { text: "Bandar tempat sebahagian buku hebat pada zaman itu ditulis.", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "Orbit mengelilingi pusat. Saiz, jarak dan kelajuan tidak mengikut skala.", facts: () => [["Kepler", `${M.KEPLER}: elips, bukan bulatan`]] },
  center: { text: "Apa yang berada di tengah: Bumi dalam pandangan lama, Matahari dalam pandangan Copernicus.", facts: s => [['now', M.helio(s.c) > 0.5 ? "Matahari di tengah" : "Bumi di tengah"], ["Copernicus", `${M.COPERNICUS}`]] },
  earth: { text: "Bumi: sebuah planet yang berputar setiap hari dan mengelilingi Matahari setiap tahun.", facts: () => [] },
  planets: { text: "Planet yang paling dekat dengan Matahari.", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "Bumi, menarik segala-galanya ke arah pusatnya.", facts: () => [] },
  mountain: { text: "Gunung bayangan Newton, begitu tinggi sehingga puncaknya di atas udara.", facts: () => [] },
  paths: { text: "Laluan tembakan terdahulu: setiap tembakan yang lebih laju jatuh lebih jauh mengelilingi Bumi.", facts: () => [] },
  ball: { text: "Tembakan sedang terbang: ia jatuh ke arah Bumi sepanjang masa, tetapi bergerak ke sisi begitu laju sehingga tanah melengkung menjauh di bawahnya.", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}% daripada kelajuan orbit`]] },
  cycle: { text: "Kaedah saintifik: kitaran soalan dan ujian.", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "Langkah yang sedang dicapai oleh kitaran.", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "Akal dan bukti: Bacon menekankan eksperimen, Descartes menekankan akal.", facts: () => [["Bacon", `${M.BACON}`], ["Descartes", `${M.DESCARTES}`]] },
  branches: { text: "Tiga cabang kerajaan, masing-masing dengan tugasnya sendiri.", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "Satu semakan: satu cabang menghadkan cabang lain.", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "Tahun dari Copernicus hingga Bill of Rights.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "Buku sains dan idea yang hebat.", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "Dokumen asas yang menjadikan idea Zaman Pencerahan sebagai undang-undang.", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "Tahun yang telah dicapai garis masa.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
