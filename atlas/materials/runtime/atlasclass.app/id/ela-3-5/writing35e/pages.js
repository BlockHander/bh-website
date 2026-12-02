// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Menulis informasi dan narasi", sub: "fakta dalam kelompok, dan cerita secara berurutan",
    body: `
      <p class="lede">Tulisan informatif mengajar pembaca tentang sebuah topik. Tulisan naratif menceritakan sebuah kisah. Keduanya membutuhkan rencana.</p>
      <p>Sebelum menulis laporan tentang ${M.TOPIC.toLowerCase()}, pilahlah faktamu. Pada gambar, setiap fakta jatuh ke kotak subtopiknya: ${M.GROUPS.join(', ')}.</p>
      <p>Setiap kotak menjadi satu paragraf. Satu langkah itu mengubah tumpukan catatan menjadi laporan.</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "Fakta dipilah ke dalam subtopik",
  },
  {
    kicker: "6.1 · Kelas 3–5", title: "Memperkenalkan dan mengelompokkan", sub: "bentuk sebuah laporan",
    body: `
      <p class="lede">Tulisan informatif dimulai dengan <b>memperkenalkan topik</b>, lalu <b>mengelompokkan informasi yang berkaitan</b>.</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>Setiap kelompok mendapat paragrafnya sendiri, dan sering juga <b>judul</b>nya sendiri. Gambar, diagram, dan bagan juga bisa membantu menjelaskan.</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>Pendahuluan ini menyebutkan topik dan memberi gambaran awal tiga kelompoknya.</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "Tiga subtopik, tiga paragraf",
  },
  {
    kicker: "6.2 · Kelas 4–5", title: "Mengembangkan topik", sub: "fakta, definisi, contoh, dan kutipan",
    body: `
      <p class="lede">Sebuah paragraf menjadi kuat ketika kamu <b>mengembangkan</b> gagasannya dengan berbagai jenis informasi.</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>Campurkan jenis-jenisnya. Definisi membantu pembaca dengan kata baru; contoh membuat fakta mudah dibayangkan; kutipan dari seorang pakar menambah bobot.</p>
      <p>Akhiri dengan <b>pernyataan penutup</b> yang merangkum topik: “Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "Sebuah topik, dibangun bertahap",
  },
  {
    kicker: "6.3 · Kelas 4–5", title: "Kata yang tepat", sub: "kata yang persis, bukan yang hampir tepat",
    body: `
      <p class="lede">Kata yang <b>tepat</b> mengatakan persis apa yang kamu maksud. Kata itu membantu pembaca melihat, mendengar, dan memahami.</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>Tulisan informatif juga memakai <b>kosakata khas bidang</b>, yaitu kata-kata dari pokok bahasannya: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}. Jelaskan setiap kata saat pertama kali kamu memakainya.</p>
      <p>Dalam cerita, kata kerja yang kuat dan kata-kata indrawi melakukan tugas yang sama: bukan “the dog went,” tetapi “the dog bolted.”</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "Kata kabur, diganti",
  },
  {
    kicker: "6.4 · Kelas 3–5", title: "Menulis sebuah cerita", sub: "seorang narator, tokoh, dan peristiwa yang berurutan",
    body: `
      <p class="lede"><b>Narasi</b> menceritakan peristiwa nyata atau rekaan. Mulailah dengan menyiapkan <b>situasi</b>: siapa, di mana, dan apa yang sedang terjadi.</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>Perkenalkan narator dan tokoh-tokohnya sejak awal. Lalu biarkan peristiwa berlangsung dalam urutan yang masuk akal, sehingga setiap peristiwa mengarah ke peristiwa berikutnya.</p>
      <p>Cerita terbaik berpusat pada sebuah <b>masalah</b>. Di sini masalahnya adalah rasa takut Maya pada papan loncat tinggi.</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "Sebuah cerita, peristiwa demi peristiwa",
  },
  {
    kicker: "6.5 · Kelas 3–5", title: "Tunjukkan, jangan beri tahu", sub: "dialog dan deskripsi",
    body: `
      <p class="lede">Daripada memberi tahu pembaca bagaimana perasaan seorang tokoh, <b>tunjukkan</b> dengan tindakan, dialog, dan detail.</p>
      ${sample(M.TELL)}
      <p>Itu memberi tahu. Yang ini menunjukkan:</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>Pembaca menyimpulkan sendiri bahwa Maya gugup, dan ikut merasakannya. <b>Dialog</b> (apa yang dikatakan tokoh) dan <b>deskripsi</b> (apa yang mereka lakukan dan apa yang bisa kamu lihat, dengar, atau rasakan) yang melakukan penunjukannya.</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "Detail penunjuk di sekitar seorang tokoh",
  },
  {
    kicker: "6.6 · Kelas 3–5", title: "Transisi dan akhir cerita", sub: "bergerak melintasi waktu, dan menutup dengan baik",
    body: `
      <p class="lede"><b>Transisi</b> memberi tahu pembaca kapan sesuatu terjadi, dan membantu cerita berpindah antartempat dan antartokoh.</p>
      ${rows(["untuk menunjukkan", 'transitions'], M.TRANSITIONS)}
      <p>Pada gambar, cerita Maya berjalan di satu garis dan cerita ayahnya di garis lain. <i>Meanwhile</i> dan <i>at the same moment</i> melompat di antara keduanya.</p>
      <p>Akhiri dengan <b>kesimpulan</b> yang mengalir dari peristiwa-peristiwa itu dan memberi rasa tuntas:</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "Dua garis peristiwa, disambung oleh transisi",
  },
];

export const PLATES = {
  gbBoxes: { text: "Satu kotak untuk setiap subtopik: masing-masing menjadi satu paragraf.", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "Fakta-fakta, masing-masing dipilah ke dalam subtopiknya.", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "Topik yang dikembangkan paragraf.", facts: () => [['topic', "how octopuses hide"]] },
  dvPieces: { text: "Setiap jenis informasi menambah topik.", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "Kata kabur: hampir tepat.", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "Kata tepat: persis tepat.", facts: () => M.PRECISE.map(p => [p[1], "sebagai ganti " + p[0]]) },
  tlEvents: { text: "Peristiwa-peristiwa, secara berurutan.", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya bergerak melalui cerita.", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "Kalimat yang memberi tahu.", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "Maya, di puncak tangga.", facts: () => [['feeling', "gugup (ditunjukkan, bukan diberi tahu)"]] },
  swShow: { text: "Detail yang menunjukkan perasaannya.", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "Dua garis peristiwa yang terjadi bersamaan.", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "Maya", t.join(' → ')]) },
  trToken: { text: "Posisi cerita sekarang, dan transisi yang membawanya ke sana.", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
