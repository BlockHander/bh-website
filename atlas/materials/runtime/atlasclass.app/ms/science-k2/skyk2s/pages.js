// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "Bab 6", title: "Corak di langit", sub: "Matahari, Bulan dan bintang",
    body: `
      <p class="lede">Setiap pagi Matahari terbit. Setiap petang ia terbenam.</p>
      <p>Ia terbit di <b>timur</b>. Ia tinggi di langit pada tengah hari. Ia terbenam di <b>barat</b>.</p>
      <p>Langit mempunyai corak. Perkara berlaku berulang kali, jadi kita boleh tahu apa yang akan datang.</p>
      <p class="note">Jangan sekali-kali memandang terus ke arah Matahari. Ia boleh mencederakan mata anda.</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "Laluan Matahari dalam satu hari",
  },
  {
    kicker: "6.1 · Tahun 1", title: "Bayang-bayang sepanjang hari", sub: "panjang, pendek, panjang",
    body: `
      <p class="lede">Sebatang tiang berdiri di bawah cahaya matahari. Bayang-bayangnya menghala menjauhi Matahari.</p>
      <p>Pada waktu pagi Matahari rendah. Bayang-bayang panjang.</p>
      <p>Pada tengah hari Matahari tinggi. Bayang-bayang pendek.</p>
      <p>Pada waktu petang Matahari rendah semula. Bayang-bayang panjang semula, tetapi sekarang ia menghala ke arah yang bertentangan.</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "Bayang-bayang sebatang tiang sepanjang hari",
  },
  {
    kicker: '6.2 · Grade 1', title: "Siang dan malam", sub: "Bumi berputar",
    body: `
      <p class="lede">Matahari menerangi separuh daripada Bumi. Separuh itu mengalami siang. Separuh lagi mengalami malam.</p>
      <p>Bumi berputar satu pusingan penuh setiap ${M.HOURS} jam. Semasa ia berputar, rumah anda bergerak masuk ke dalam cahaya, kemudian keluar daripadanya.</p>
      <p>Jadi Matahari kelihatan terbit dan terbenam. Sebenarnya Bumilah yang berputar.</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "Bumi berputar dari siang ke malam",
  },
  {
    kicker: "6.3 · Tahun 1", title: "Bentuk Bulan", sub: "satu corak setiap bulan",
    body: `
      <p class="lede">Bulan kelihatan berubah bentuk. Sebenarnya ia tidak berubah.</p>
      <p>Matahari sentiasa menerangi separuh daripada Bulan. Semasa Bulan mengelilingi Bumi, kita melihat bahagian yang bercahaya itu lebih banyak atau lebih sedikit.</p>
      <p>Ia bermula daripada <b>sabit</b> yang nipis, kepada <b>separuh</b>, kepada <b>Bulan purnama</b> yang bulat, dan kembali semula. Ia mengambil masa kira-kira ${M.MONTH} hari. Kemudian ia bermula lagi.</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "Bentuk Bulan dalam sebulan",
  },
  {
    kicker: "6.4 · Tahun 1", title: "Bintang", sub: "sentiasa ada",
    body: `
      <p class="lede">Pada waktu malam anda dapat melihat banyak bintang. Pada waktu siang tidak.</p>
      <p>Bintang masih ada pada waktu siang. Cahaya Matahari begitu terang sehingga menyembunyikannya.</p>
      <p>Matahari juga sebuah bintang. Ia ialah bintang yang paling dekat dengan kita.</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "Bintang muncul pada waktu malam",
  },
  {
    kicker: "6.5 · Tahun 1", title: "Hari panjang, hari pendek", sub: "cahaya siang sepanjang tahun",
    body: `
      <p class="lede">Ada hari yang mempunyai lebih banyak cahaya siang daripada hari lain.</p>
      <p>Palang itu menunjukkan jam cahaya siang di Chicago pada satu hari setiap bulan.</p>
      <p>Pada bulan Disember hanya ada kira-kira ${winter} jam cahaya siang. Pada bulan Jun ada kira-kira ${summer} jam.</p>
      <p>Hari musim sejuk pendek. Hari musim panas panjang. Corak ini kembali setiap tahun.</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "Jam cahaya siang di Chicago",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "Kita menghadap selatan. Timur di sebelah kiri. Barat di sebelah kanan.", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "Naik di timur, turun di barat.", facts: s => [['time', M.clockText(s.c)], ["sebahagian daripada hari", M.part(s.c)]] },
  post1: { text: "Ia menghalang cahaya matahari dan membuat bayang-bayang.", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "Rendah pada waktu pagi dan petang, tinggi pada tengah hari.", facts: s => [["ketinggian di langit", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "Panjang apabila Matahari rendah. Pendek apabila ia tinggi.", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "Ia menerangi separuh Bumi yang menghadapnya.", facts: () => [['lights', "separuh Bumi"]] },
  earth2: { text: "Ia berputar sekali sehari.", facts: () => [["satu pusingan", `${M.HOURS} hours`]] },
  you2: { text: "Rumah anda berputar masuk ke waktu siang, kemudian ke waktu malam.", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "Bentuk-bentuk itu berturutan, kemudian bermula semula.", facts: () => [["semua bentuk", `kira-kira ${M.MONTH} hari`]] },
  moon3: { text: "Kita melihat bahagian bercahayanya lebih banyak atau lebih sedikit.", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["hari sejak Bulan baharu", `${M.day3(s.c)}`]] },
  sky4: { text: "Terang pada waktu siang. Gelap pada waktu malam.", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "Sentiasa ada. Disembunyikan oleh cahaya matahari pada waktu siang.", facts: () => [["bintang dilukis", `${M.STARS}`]] },
  sun4: { text: "Bintang yang paling dekat. Cahayanya menyembunyikan bintang lain.", facts: () => [] },
  chart5: { text: "Lebih banyak cahaya siang pada musim panas, kurang pada musim sejuk.", facts: s => [[M.MONTHS[M.month5(s.c)], `kira-kira ${M.HOURS5[M.month5(s.c)]} jam`], ["Disember", `kira-kira ${winter} jam`], ["Jun", `kira-kira ${summer} jam`]] },
};
