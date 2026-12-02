// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Siklus hidup dan sifat", sub: "bagaimana makhluk hidup tumbuh, mewarisi sifat, dan bertahan hidup",
    body: `
      <p class="lede">Setiap makhluk hidup dilahirkan, tumbuh, menghasilkan anak, lalu mati. Putaran itu disebut <b>daur hidup</b>.</p>
      <p>Makhluk hidup juga mendapat <b>sifat</b> dari induknya, dan sebagian sifat membantu mereka bertahan hidup di tempat mereka tinggal. Bab ini dimulai dengan seekor kupu-kupu yang menjalani daur hidupnya.</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "Daur hidup kupu-kupu",
  },
  {
    kicker: "2.1 · Kelas 3", title: "Daur hidup", sub: "lahir, tumbuh, berkembang biak, mati",
    body: `
      <p class="lede">Hidup seekor kupu-kupu memiliki ${M.BUTTERFLY.length} tahap: ${arrowList(M.BUTTERFLY)}.</p>
      <ul class="rules">
        <li><b>Telur:</b> kupu-kupu dewasa meletakkannya di sehelai daun.</li>
        <li><b>Ulat</b> (larva): telur menetas, ulat makan daun dan tumbuh dengan cepat.</li>
        <li><b>Kepompong</b> (pupa): di dalamnya, tubuh berubah menjadi kupu-kupu.</li>
        <li><b>Dewasa:</b> kupu-kupu terbang, kawin, dan bertelur. Daur itu dimulai lagi.</li>
      </ul>
      <p>Makhluk hidup lain memiliki tahap yang berbeda, tetapi setiap daur hidup memiliki kelahiran, pertumbuhan, perkembangbiakan, dan kematian.</p>
      ${rows(['frog', "tanaman kacang"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "Empat tahap, berputar terus",
  },
  {
    kicker: "2.2 · Kelas 3", title: "Sifat dari induk", sub: "mirip, tetapi tidak sama",
    body: `
      <p class="lede">Sebuah <b>sifat</b> adalah sesuatu tentang makhluk hidup, seperti warna bulu, warna mata, atau bentuk daun.</p>
      <p>Banyak sifat bersifat <b>diwariskan</b>: sifat itu diturunkan dari induk kepada anaknya. Pada gambar, seekor kucing induk berwarna abu-abu dan seekor kucing jantan berwarna putih memiliki ${M.KITTENS} anak kucing. Beberapa anak kucing berwarna abu-abu seperti induknya, dan beberapa berwarna putih seperti ayahnya.</p>
      <p>Anak mirip dengan induknya, tetapi tidak persis sama. Kakak dan adik juga berbeda satu sama lain. Perbedaan ini disebut <b>variasi</b>.</p>
      <p>Ada hal yang dipelajari, bukan diwariskan. Seekor kucing belajar di mana mangkuk makanannya berada; seseorang belajar naik sepeda.</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "Keluarga kucing",
  },
  {
    kicker: "2.3 · Kelas 3", title: "Sifat dan lingkungan", sub: "tempat tinggalmu juga mengubahmu",
    body: `
      <p class="lede"><b>Lingkungan</b> dapat mengubah sifat makhluk hidup.</p>
      <p>Dua biji kacang berasal dari bungkus yang sama. Keduanya diletakkan di jendela yang sama-sama cerah, dalam tanah yang sama. Yang satu disiram setiap hari; yang lain hampir tidak pernah. Setelah ${M.WEEKS} minggu (hasil rekaan):</p>
      ${rows(['plant', 'height'], [["disiram setiap hari", `${M.WET_CM} cm`], ["hampir tidak disiram", `${M.DRY_CM} cm`]])}
      <p>Tanaman yang disiram lebih tinggi ${M.GAP_CM} cm. Hanya air yang berbeda, jadi airlah yang membuat perbedaan itu.</p>
      <p>Hewan juga berubah. Anjing yang makan terlalu banyak dan tidak berlari menjadi gemuk. Tumbuhan yang kekurangan cahaya tumbuh kurus dan pucat.</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "Dua tanaman kacang, satu disiram",
  },
  {
    kicker: "2.4 · Kelas 3", title: "Hidup berkelompok", sub: "lebih aman dan lebih kuat bersama",
    body: `
      <p class="lede">Beberapa hewan hidup dalam <b>kelompok</b>. Berada dalam kelompok membantu mereka bertahan hidup.</p>
      <ul class="rules">
        <li><b>Tetap aman:</b> sekawanan ikan berenang bersama. Pemburu sulit memilih satu ikan saja, dan banyak mata mengawasi bahaya.</li>
        <li><b>Mencari makanan:</b> serigala berburu dalam kawanan, sehingga dapat menangkap hewan yang lebih besar daripada yang bisa ditangkap satu serigala.</li>
        <li><b>Berbagi pekerjaan:</b> dalam koloni semut atau sarang lebah, setiap serangga punya tugas.</li>
        <li><b>Tetap hangat:</b> pinguin berkerumun rapat saat cuaca dingin.</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "Sekawanan ikan dan seorang pemburu",
  },
  {
    kicker: "2.5 · Kelas 3", title: "Perbedaan yang membantu bertahan hidup", sub: "variasi dapat menjadi keuntungan",
    body: `
      <p class="lede">Makhluk hidup dari satu jenis tidak semuanya sama. Kadang sebuah perbedaan membantu satu makhluk bertahan hidup.</p>
      <p>Ngengat beristirahat di pohon berkulit kayu gelap. Burung memakan ngengat yang bisa mereka lihat. Pada awal musim panas ada ${M.MOTHS.dark} ngengat gelap dan ${M.MOTHS.light} ngengat terang (angka rekaan). Pada akhirnya:</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>Ngengat gelap menyatu dengan kulit kayu. Ini disebut <b>kamuflase</b>, sehingga lebih banyak dari mereka bertahan hidup dan bertelur.</p>
      <p>Perbedaan lain yang membantu: tumbuhan dengan duri lebih panjang lebih jarang dimakan; kelinci yang berlari lebih cepat lebih sering lolos.</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "Ngengat pada kulit kayu gelap",
  },
  {
    kicker: "2.6 · Kelas 3", title: "Fosil dan habitat yang berubah", sub: "petunjuk tentang masa lalu, dan apa yang terjadi ketika suatu tempat berubah",
    body: `
      <p class="lede">Sebuah <b>fosil</b> adalah sisa makhluk hidup dari zaman dahulu yang tersimpan di dalam batu.</p>
      <p>Fosil memberi tahu kita seperti apa tempat-tempat dahulu. Kerang laut di dalam batu sebuah bukit kering menunjukkan bahwa dahulu laut pernah menutupinya. Fosil pohon yang ditemukan di Antartika menunjukkan bahwa tempat itu dahulu cukup hangat untuk hutan.</p>
      <p>Di habitat mana pun, ada makhluk hidup yang bertahan hidup dengan baik, ada yang kurang baik, dan ada yang sama sekali tidak dapat bertahan hidup. Di gurun yang panas dan kering:</p>
      ${rows(["makhluk hidup", "di gurun"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>Ketika sebuah habitat berubah, seperti kolam yang mengering, sebagian makhluk hidup pindah, sebagian mati, dan jenis baru datang.</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "Kerang laut di bukit kering",
  },
];

export const PLATES = {
  ring1: { text: "Daur hidup: empat tahap, lalu mulai lagi dari awal.", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "Sebutir telur, diletakkan di daun yang bisa dimakan ulat kecil.", facts: () => [['stage', "1 dari 4"]] },
  larva1: { text: "Ulat, atau larva: ia makan dan tumbuh.", facts: () => [['stage', "2 dari 4"]] },
  pupa1: { text: "Kepompong, atau pupa: di dalamnya, tubuh dibentuk ulang menjadi kupu-kupu.", facts: () => [['stage', "3 dari 4"]] },
  adult1: { text: "Kupu-kupu dewasa: ia kawin dan bertelur.", facts: () => [['stage', "4 dari 4"]] },
  now1: { text: "Penanda merah berputar mengelilingi daur, satu tahap demi satu tahap.", facts: s => [["tahap sekarang", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "Lantai tempat keluarga kucing duduk.", facts: () => [] },
  parents2: { text: "Induknya: seekor ibu berwarna abu-abu dan seekor ayah berwarna putih.", facts: () => [] },
  kittens2: { text: `${M.KITTENS} anak kucing. Masing-masing mirip salah satu induk dalam warna bulu, dan masing-masing sedikit berbeda ukurannya.`, facts: s => [["anak kucing sejauh ini", String(M.kitShown(s.c))]] },
  lines2: { text: "Garis merah menunjukkan dari induk mana setiap anak kucing mendapat warna bulunya.", facts: () => [["anak kucing abu-abu", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["anak kucing putih", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "Ambang jendela yang cerah: kedua tanaman mendapat cahaya yang sama.", facts: () => [] },
  wet3: { text: "Tanaman yang disiram setiap hari (hasil rekaan).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "Tanaman yang hampir tidak disiram (hasil rekaan).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "Air: satu-satunya hal yang berbeda.", facts: () => [] },
  sea4: { text: "Air terbuka, tanpa tempat bersembunyi.", facts: () => [] },
  school4: { text: "Sekawanan ikan berenang sebagai satu. Pemburu tidak bisa memilih satu ikan saja.", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "Seekor ikan besar berburu. Ia mendekat, lalu menyerah.", facts: () => [] },
  tree5: { text: "Sebatang pohon berkulit kayu gelap, tempat ngengat beristirahat.", facts: () => [] },
  dark5: { text: "Ngengat gelap: sulit dilihat burung di kulit kayu yang gelap.", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "Ngengat terang: mudah dilihat burung.", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "Berapa banyak ngengat yang tersisa seiring berjalannya musim panas (angka rekaan).", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "Lapisan-lapisan batu. Lapisan paling bawah adalah yang tertua.", facts: () => [] },
  shells6: { text: "Fosil kerang laut. Fosil itu menunjukkan bahwa tempat ini dahulu berada di bawah laut.", facts: () => [] },
  sea6: { text: "Laut yang dahulu menutupi tempat ini.", facts: () => [] },
  land6: { text: "Sekarang tempat ini adalah daratan kering, dengan rumput di atasnya.", facts: () => [] },
};
