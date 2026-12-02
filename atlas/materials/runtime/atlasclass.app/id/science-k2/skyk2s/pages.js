// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "Bab 6", title: "Pola di langit", sub: "Matahari, Bulan, dan bintang",
    body: `
      <p class="lede">Setiap pagi Matahari terbit. Setiap sore ia terbenam.</p>
      <p>Ia terbit di <b>timur</b>. Ia tinggi di langit pada tengah hari. Ia terbenam di <b>barat</b>.</p>
      <p>Langit punya pola. Hal-hal terjadi berulang kali, jadi kita bisa tahu apa yang terjadi berikutnya.</p>
      <p class="note">Jangan pernah menatap Matahari secara langsung. Itu bisa melukai matamu.</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "Lintasan Matahari dalam satu hari",
  },
  {
    kicker: "6.1 · Kelas 1", title: "Bayangan sepanjang hari", sub: "panjang, pendek, panjang",
    body: `
      <p class="lede">Sebuah tiang berdiri di bawah sinar matahari. Bayangannya menjauhi Matahari.</p>
      <p>Di pagi hari Matahari rendah. Bayangannya panjang.</p>
      <p>Di tengah hari Matahari tinggi. Bayangannya pendek.</p>
      <p>Di sore hari Matahari rendah lagi. Bayangannya panjang lagi, tetapi sekarang menunjuk ke arah sebaliknya.</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "Bayangan sebuah tiang sepanjang hari",
  },
  {
    kicker: '6.2 · Grade 1', title: "Siang dan malam", sub: "Bumi berputar",
    body: `
      <p class="lede">Matahari menyinari satu belahan Bumi. Belahan itu mengalami siang. Belahan lainnya mengalami malam.</p>
      <p>Bumi berputar satu putaran penuh setiap ${M.HOURS} jam. Saat berputar, rumahmu bergerak masuk ke cahaya, lalu keluar dari cahaya.</p>
      <p>Jadi Matahari tampak terbit dan terbenam. Sebenarnya Bumilah yang berputar.</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "Bumi berputar dari siang ke malam",
  },
  {
    kicker: "6.3 · Kelas 1", title: "Bentuk-bentuk Bulan", sub: "pola setiap bulan",
    body: `
      <p class="lede">Bulan tampak berubah bentuk. Sebenarnya ia tidak berubah.</p>
      <p>Matahari selalu menyinari setengah dari Bulan. Saat Bulan mengelilingi Bumi, kita melihat bagian yang bercahaya itu lebih banyak atau lebih sedikit.</p>
      <p>Bentuknya berubah dari <b>sabit</b> yang tipis, menjadi <b>setengah</b>, menjadi <b>bulan purnama</b> yang bulat, lalu kembali lagi. Perubahan ini memakan waktu sekitar ${M.MONTH} hari. Lalu semuanya mulai lagi.</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "Bentuk-bentuk Bulan dalam sebulan",
  },
  {
    kicker: "6.4 · Kelas 1", title: "Stars", sub: "selalu ada",
    body: `
      <p class="lede">Pada malam hari kamu bisa melihat banyak bintang. Pada siang hari tidak.</p>
      <p>Bintang-bintang tetap ada di siang hari. Cahaya Matahari begitu terang sehingga menyembunyikannya.</p>
      <p>Matahari juga sebuah bintang. Ia bintang yang paling dekat dengan kita.</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "Bintang muncul di malam hari",
  },
  {
    kicker: "6.5 · Kelas 1", title: "Hari panjang, hari pendek", sub: "lamanya siang sepanjang tahun",
    body: `
      <p class="lede">Ada hari yang siangnya lebih lama daripada hari lain.</p>
      <p>Batang-batang itu menunjukkan lamanya siang di Chicago pada satu hari setiap bulan.</p>
      <p>Pada bulan Desember siangnya hanya sekitar ${winter} jam. Pada bulan Juni sekitar ${summer} jam.</p>
      <p>Hari di musim dingin pendek. Hari di musim panas panjang. Pola ini kembali setiap tahun.</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "Lamanya siang di Chicago",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "Kita menghadap ke selatan. Timur ada di kiri. Barat ada di kanan.", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "Naik di timur, turun di barat.", facts: s => [['time', M.clockText(s.c)], ["bagian dari hari", M.part(s.c)]] },
  post1: { text: "Ia menghalangi sinar matahari dan membuat bayangan.", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "Rendah di pagi dan sore hari, tinggi di tengah hari.", facts: s => [["ketinggian di langit", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "Panjang saat Matahari rendah. Pendek saat Matahari tinggi.", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "Ia menyinari separuh Bumi yang menghadapnya.", facts: () => [['lights', "separuh Bumi"]] },
  earth2: { text: "Ia berputar sekali sehari.", facts: () => [["satu putaran", `${M.HOURS} hours`]] },
  you2: { text: "Rumahmu berputar masuk ke siang, lalu masuk ke malam.", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "Bentuk-bentuk itu berurutan, lalu mulai lagi.", facts: () => [["semua bentuk", `sekitar ${M.MONTH} hari`]] },
  moon3: { text: "Kita melihat bagian yang bercahaya itu lebih banyak atau lebih sedikit.", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["hari sejak bulan baru", `${M.day3(s.c)}`]] },
  sky4: { text: "Terang di siang hari. Gelap di malam hari.", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "Selalu ada. Tersembunyi oleh sinar matahari di siang hari.", facts: () => [["bintang yang digambar", `${M.STARS}`]] },
  sun4: { text: "Bintang terdekat. Cahayanya menyembunyikan bintang lain.", facts: () => [] },
  chart5: { text: "Siang lebih lama di musim panas, lebih singkat di musim dingin.", facts: s => [[M.MONTHS[M.month5(s.c)], `sekitar ${M.HOURS5[M.month5(s.c)]} jam`], ["Desember", `sekitar ${winter} jam`], ["Juni", `sekitar ${summer} jam`]] },
};
