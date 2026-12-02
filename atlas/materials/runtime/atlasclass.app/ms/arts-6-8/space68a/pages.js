// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "Sehelai kaca di antara anda dan dunia. Jejak apa yang anda lihat padanya, dan anda mendapat lukisan dalam perspektif.", facts: () => [["mata ke kaca", `${M.D} ft`], ["ketinggian mata", `${M.EYE} ft`]] };
const eye = { text: "Satu mata, dipegang diam. Lukisan perspektif menganggap anda memandang dari satu titik tetap.", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "Bab 3", title: "Melukis ruang", sub: "menjadikan halaman rata kelihatan dalam",
    body: `
      <p class="lede">Lukisan itu rata, tetapi dunia itu dalam. Artis menggunakan beberapa helah untuk membuat mata percaya pada ruang.</p>
      <p>Cara paling lama untuk melihat bagaimana ia berfungsi: berdiri diam dan lihat sebuah kotak melalui tingkap. Jejak kotak itu pada kaca. Setiap bucu mendarat di tempat garisan dari bucu itu ke mata anda melintasi kaca. Kaca itu dipanggil <b>satah gambar</b>.</p>
      <p>Dalam rajah, kotak menggelongsor dari ${M.NEAR} ke ${M.FAR} kaki di belakang kaca. Lukisan jejaknya mengecil dari ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} ke ${f(M.BOX * M.scaleAt(-M.FAR), 2)} kaki lebar, walaupun kotak itu tidak pernah berubah saiz.</p>
      <p>Artis Itali pada 1400-an menemui peraturan ini, yang dipanggil <b>perspektif linear</b>. Bab ini merangkumi petunjuk yang lebih mudah dahulu, kemudian perspektif satu dan dua titik, kemudian kesan udara.</p>`,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "Menjejak kotak pada satah gambar",
  },
  {
    kicker: '3.1', title: "Tindihan, saiz dan penempatan", sub: "tiga petunjuk yang tidak memerlukan pembaris",
    body: `
      <p class="lede">Tiga tiang, setiap satu setinggi ${M.POST} kaki, berdiri ${M.POSTS.join(', ')} kaki di belakang kaca. Pada kaca, ia kelihatan sangat berbeza:</p>
      ${tbl(['distance', "tinggi lukisan"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>Saiz:</b> benda yang lebih jauh dilukis lebih kecil.</li><li><b>Kedudukan:</b> benda yang lebih jauh (di bawah paras mata) dilukis lebih tinggi pada halaman, lebih dekat dengan ufuk.</li><li><b>Pertindihan:</b> benda yang lebih dekat menutup sebahagian benda yang lebih jauh. Ini petunjuk yang paling kuat.</li></ul>
      <p>Gunakan ketiga-tiganya bersama, dan lakaran pantas sekumpulan orang atau hutan pun kelihatan dalam. <b>Skala</b> menyusul daripada ini: orang yang dilukis di sebelah rumah kecil kelihatan seperti gergasi, melainkan rumah itu diletakkan jauh ke belakang.</p>`,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "Tiga tiang dijejak pada kaca",
  },
  {
    kicker: '3.2', title: "Perspektif satu titik", sub: "satu titik lenyap pada ufuk",
    body: `
      <p class="lede"><b>Garis ufuk</b> ialah paras mata anda, dilukis merentasi gambar. <b>Titik lenyap</b> padanya ialah tempat garisan selari yang menjauhi anda lurus kelihatan bertemu, seperti landasan kereta api.</p>
      <p>Dalam <b>perspektif satu titik</b>, muka depan kotak menghadap anda dengan tepat, jadi ia dilukis sebagai segi empat sama sebenar. Tepi kedalamannya, yang dipanggil <b>ortogonal</b>, semuanya menuju satu titik lenyap.</p>
      <ul class="rules"><li>Di bawah ufuk anda nampak bahagian atas kotak.</li><li>Di atas ufuk anda nampak bahagian bawahnya.</li><li>Melintasi ufuk anda tidak nampak kedua-duanya.</li></ul>
      <p>Gunakannya untuk pemandangan yang dilihat dari depan: koridor, jalan, bilik.</p>`,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "Sebuah kotak dalam perspektif satu titik",
  },
  {
    kicker: '3.3', title: "Perspektif dua titik", sub: "satu bucu menghala ke arah anda, dua titik lenyap",
    body: `
      <p class="lede">Putar kotak itu supaya satu bucu menghala ke arah anda, dan kedua-dua set tepi sisinya menjauh. Sekarang ada <b>dua titik lenyap</b>, kedua-duanya pada garis ufuk.</p>
      <p>Mulakan dengan tepi menegak yang paling dekat. Dari bahagian atas dan bawahnya, lukis garis panduan ke setiap titik lenyap. Pilih di mana kedua-dua sisi berakhir, lukis tepi menegaknya, kemudian sambungkan bucu belakang ke titik lenyap yang bertentangan.</p>
      <p>Tepi menegak kekal menegak. Apabila kotak naik dalam rajah, anda nampak bahagian atasnya semasa ia di bawah paras mata, kemudian bahagian bawahnya apabila ia sudah di atas.</p>
      <p>Gunakannya untuk bangunan di sudut jalan. Kekalkan titik lenyap berjauhan, atau kotak kelihatan terenggang.</p>`,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "Sebuah kotak dalam perspektif dua titik",
  },
  {
    kicker: '3.4', title: "Perspektif atmosfera", sub: "udara menjadikan benda jauh pucat dan kebiruan",
    body: `
      <p class="lede">Udara tidak sepenuhnya jernih. Semakin banyak udara di antara anda dan sesuatu, semakin ia mengubah rupa benda itu.</p>
      <ul class="rules"><li>Benda jauh <b>lebih cerah</b> nilainya dan mempunyai <b>kontras lebih rendah</b>.</li><li>Benda jauh kelihatan <b>lebih biru</b>.</li><li>Benda jauh menunjukkan <b>kurang perincian</b> dan tepi yang lebih lembut.</li></ul>
      <p>Rajah ini melukis ${M.RIDGES} banjaran, dari yang terdekat hingga terjauh pada kekuatan ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')}. Pokok yang sama menjadi pucat apabila ia berjalan ke belakang.</p>
      <p>Pelukis memanggilnya juga <b>perspektif udara</b>. Lihat mana-mana gambar gunung: banjaran yang jauh pudar menuju warna langit.</p>`,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "Banjaran semakin pucat dengan jarak",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `Sebuah kotak ${M.BOX} kaki pada setiap sisi. Ia tidak pernah berubah saiz.`, facts: s => [["di belakang kaca", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "Garisan dari setiap bucu kotak ke mata.", facts: () => [['rays', "8, satu bagi setiap bucu"]] },
  drawing: { text: "Kotak yang dijejak: di mana setiap sinar melintasi kaca.", facts: s => [["lebar yang dilukis", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `Dua tiang, setiap satu setinggi ${M.POST} kaki.`, facts: () => M.POSTS.slice(0, 2).map(d => [`${d} ft ke belakang`, `dilukis ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "Tiang yang sama, berjalan menjauhi kaca dan kembali.", facts: s => [['distance', `${f(M.walker(s))} ft`], ["tinggi lukisan", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "Sinar dari puncak dan kaki tiang yang bergerak ke mata. Apabila ia berjalan menjauh, sinar itu merapat.", facts: () => [['to', "mata"]] },
  drawn: { text: "Tiang seperti yang dilukis pada kaca: yang lebih jauh lebih kecil, lebih tinggi, dan ditindih oleh yang lebih dekat.", facts: () => M.POSTS.map(d => [`${d} ft ke belakang`, `${f(M.drawnHeight(d), 2)} ft tinggi`]) },
  horizon1: { text: "Garis ufuk: paras mata.", facts: () => [['always', "pada ketinggian mata pemerhati"]] },
  vp1: { text: "Satu titik lenyap.", facts: () => [['on', "garis ufuk"]] },
  box1: { text: "Sebuah kotak dengan mukanya menghadap pemerhati.", facts: s => { const y = M.box1(s).y; return [["anda nampak", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "bahagian depan sahaja"]]; } },
  orth1: { text: "Ortogonal: garis panduan dari bucu depan ke titik lenyap.", facts: () => [["bertemu pada", "titik lenyap"]] },
  horizon2: { text: "Garis ufuk, dengan kedua-dua titik lenyap padanya.", facts: () => [["titik lenyap", '2']] },
  vp2: { text: "Dua titik lenyap, satu di setiap hujung ufuk.", facts: () => [["tepi kiri menuju ke", "titik kiri"], ["tepi kanan menuju ke", "titik kanan"]] },
  box2: { text: "Sebuah kotak dengan bucu terdekatnya menghala ke arah pemerhati.", facts: s => [["anda nampak", M.seen(M.box2y(s))]] },
  guides2: { text: "Garis panduan dari tepi terdekat ke titik lenyap.", facts: () => [['lines', '4']] },
  ridges: { text: "Empat banjaran, setiap satu lebih jauh daripada yang sebelumnya.", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "Satu pokok, semakin pucat apabila ia bergerak ke belakang.", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};
