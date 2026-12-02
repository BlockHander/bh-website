// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "Selembar kaca di antara kamu dan dunia. Jiplak apa yang kamu lihat di atasnya, dan kamu mendapat gambar dalam perspektif.", facts: () => [["mata ke kaca", `${M.D} ft`], ["tinggi mata", `${M.EYE} ft`]] };
const eye = { text: "Satu mata, tidak bergerak. Gambar perspektif mengandaikan kamu melihat dari satu titik yang tetap.", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "Bab 3", title: "Menggambar ruang", sub: "membuat halaman datar tampak dalam",
    body: `
      <p class="lede">Gambar itu datar, tetapi dunia itu dalam. Seniman memakai beberapa trik agar mata percaya pada adanya ruang.</p>
      <p>Cara tertua untuk melihat cara kerjanya: berdirilah diam dan lihat sebuah kotak lewat jendela. Jiplak kotak itu pada kaca. Setiap sudut jatuh di tempat garis dari sudut itu ke matamu memotong kaca. Kaca itu disebut <b>bidang gambar</b>.</p>
      <p>Pada gambar ini, kotak bergeser dari ${M.NEAR} sampai ${M.FAR} kaki di belakang kaca. Gambar jiplakannya mengecil dari selebar ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} sampai ${f(M.BOX * M.scaleAt(-M.FAR), 2)} kaki, padahal ukuran kotaknya tidak pernah berubah.</p>
      <p>Seniman Italia pada 1400-an menemukan aturan-aturan ini, yang disebut <b>perspektif linear</b>. Bab ini membahas petunjuk yang lebih sederhana lebih dulu, lalu perspektif satu titik dan dua titik, lalu pengaruh udara.</p>`,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "Menjiplak sebuah kotak pada bidang gambar",
  },
  {
    kicker: '3.1', title: "Tumpang tindih, ukuran, dan penempatan", sub: "tiga petunjuk yang tidak memerlukan penggaris",
    body: `
      <p class="lede">Tiga tiang, masing-masing setinggi ${M.POST} kaki, berdiri ${M.POSTS.join(', ')} kaki di belakang kaca. Pada kaca, hasilnya sangat berbeda:</p>
      ${tbl(['distance', "tinggi yang digambar"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>Ukuran:</b> benda yang lebih jauh digambar lebih kecil.</li><li><b>Penempatan:</b> benda yang lebih jauh (di bawah tinggi mata) digambar lebih tinggi pada halaman, lebih dekat ke horizon.</li><li><b>Tumpang tindih:</b> benda yang lebih dekat menutupi sebagian benda yang lebih jauh. Ini petunjuk yang paling kuat dari semuanya.</li></ul>
      <p>Pakai ketiganya bersama-sama, dan bahkan sketsa cepat sekumpulan orang atau hutan tampak dalam. <b>Skala</b> mengikuti dari sini: orang yang digambar di samping rumah mungil tampak seperti raksasa, kecuali rumah itu ditempatkan jauh di belakang.</p>`,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "Tiga tiang dijiplak pada kaca",
  },
  {
    kicker: '3.2', title: "Perspektif satu titik", sub: "satu titik hilang pada horizon",
    body: `
      <p class="lede"><b>Garis horizon</b> adalah tinggi matamu, digambar melintasi gambar. <b>Titik hilang</b> di atasnya adalah tempat garis-garis sejajar yang menjauh lurus darimu tampak bertemu, seperti rel kereta api.</p>
      <p>Dalam <b>perspektif satu titik</b>, sisi depan kotak menghadapmu tepat lurus, sehingga digambar sebagai persegi sebenarnya. Rusuk-rusuk kedalamannya, yang disebut <b>ortogonal</b>, semuanya menuju satu titik hilang.</p>
      <ul class="rules"><li>Di bawah horizon kamu melihat bagian atas kotak.</li><li>Di atas horizon kamu melihat bagian bawahnya.</li><li>Bila melintasi horizon kamu tidak melihat keduanya.</li></ul>
      <p>Pakai untuk pemandangan yang dilihat dari depan: lorong, jalan, ruangan.</p>`,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "Sebuah kotak dalam perspektif satu titik",
  },
  {
    kicker: '3.3', title: "Perspektif dua titik", sub: "satu sudut menghadapmu, dua titik hilang",
    body: `
      <p class="lede">Putar kotak itu sehingga satu sudutnya menunjuk ke arahmu, dan kedua kelompok rusuk sampingnya sama-sama menjauh. Sekarang ada <b>dua titik hilang</b>, keduanya pada garis horizon.</p>
      <p>Mulailah dengan rusuk tegak yang terdekat. Dari ujung atas dan bawahnya, tarik garis bantu ke masing-masing titik hilang. Tentukan di mana kedua sisi berakhir, gambar rusuk tegaknya, lalu hubungkan sudut-sudut belakang ke titik hilang yang berseberangan.</p>
      <p>Rusuk tegak tetap tegak. Saat kotak naik pada gambar, kamu melihat bagian atasnya selama masih di bawah tinggi mata, lalu bagian bawahnya setelah berada di atasnya.</p>
      <p>Pakai untuk bangunan di sudut jalan. Jaga agar titik hilang berjauhan, atau kotak akan tampak memanjang.</p>`,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "Sebuah kotak dalam perspektif dua titik",
  },
  {
    kicker: '3.4', title: "Perspektif atmosferik", sub: "udara membuat benda jauh tampak pucat dan kebiruan",
    body: `
      <p class="lede">Udara tidak sepenuhnya jernih. Makin banyak udara di antara kamu dan sebuah benda, makin berubah tampilan benda itu.</p>
      <ul class="rules"><li>Benda jauh nilainya <b>lebih terang</b> dan <b>kontrasnya lebih rendah</b>.</li><li>Benda jauh tampak <b>lebih biru</b>.</li><li>Benda jauh menampakkan <b>lebih sedikit detail</b> dan tepi yang lebih lembut.</li></ul>
      <p>Gambar ini menggambar ${M.RIDGES} punggung bukit, dari yang terdekat sampai terjauh dengan kekuatan ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')}. Pohon yang sama memucat saat berjalan mundur.</p>
      <p>Pelukis juga menyebutnya <b>perspektif udara</b>. Lihat foto pegunungan mana pun: barisan yang jauh memudar menuju warna langit.</p>`,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "Punggung bukit makin pucat menurut jarak",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `Sebuah kotak dengan sisi ${M.BOX} kaki. Ukurannya tidak pernah berubah.`, facts: s => [["di balik kaca", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "Garis dari setiap sudut kotak ke mata.", facts: () => [['rays', "8, satu untuk setiap sudut"]] },
  drawing: { text: "Kotak jiplakan: tempat setiap sinar memotong kaca.", facts: s => [["lebar gambar", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `Dua tiang, masing-masing setinggi ${M.POST} kaki.`, facts: () => M.POSTS.slice(0, 2).map(d => [`${d} ft di belakang`, `digambar ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "Tiang yang sama, berjalan menjauhi kaca lalu kembali.", facts: s => [['distance', `${f(M.walker(s))} ft`], ["tinggi yang digambar", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "Sinar dari ujung atas dan kaki tiang yang bergerak ke mata. Saat tiang menjauh, sinar-sinar itu merapat.", facts: () => [['to', "mata"]] },
  drawn: { text: "Tiang-tiang seperti tergambar pada kaca: yang lebih jauh lebih kecil, lebih tinggi, dan tertutup oleh yang lebih dekat.", facts: () => M.POSTS.map(d => [`${d} ft di belakang`, `tinggi ${f(M.drawnHeight(d), 2)} ft`]) },
  horizon1: { text: "Garis horizon: tinggi mata.", facts: () => [['always', "setinggi mata pengamat"]] },
  vp1: { text: "Satu titik hilang.", facts: () => [['on', "garis horizon"]] },
  box1: { text: "Sebuah kotak dengan sisi depan menghadap pengamat.", facts: s => { const y = M.box1(s).y; return [["yang terlihat", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "hanya sisi depan"]]; } },
  orth1: { text: "Ortogonal: garis bantu dari sudut-sudut depan ke titik hilang.", facts: () => [["bertemu di", "titik hilang"]] },
  horizon2: { text: "Garis horizon, dengan kedua titik hilang di atasnya.", facts: () => [["titik hilang", '2']] },
  vp2: { text: "Dua titik hilang, satu di setiap ujung horizon.", facts: () => [["rusuk kiri menuju", "titik kiri"], ["rusuk kanan menuju", "titik kanan"]] },
  box2: { text: "Sebuah kotak dengan sudut terdekatnya menghadap pengamat.", facts: s => [["yang terlihat", M.seen(M.box2y(s))]] },
  guides2: { text: "Garis bantu dari rusuk terdekat ke titik-titik hilang.", facts: () => [['lines', '4']] },
  ridges: { text: "Empat punggung bukit, masing-masing lebih jauh daripada sebelumnya.", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "Satu pohon, makin pucat saat bergerak mundur.", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};
