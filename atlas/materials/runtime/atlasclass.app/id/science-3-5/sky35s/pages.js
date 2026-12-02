// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 11", title: "Matahari, bintang, gravitasi, dan bayangan", sub: "apa yang ditunjukkan putaran dan orbit Bumi kepada kita",
    body: `
      <p class="lede">Setiap hari Matahari tampak melintasi langit, dan bayangan berayun serta berubah panjangnya. Pada malam hari, bintang-bintang bermunculan.</p>
      <p>Sebenarnya Matahari tidak bergerak melintasi langit. Bumilah yang berputar. Bab ini menunjukkan bagaimana putaran Bumi, perjalanannya mengelilingi Matahari, dan gravitasinya menjelaskan apa yang kita lihat.</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "Bayangan sebuah tiang sepanjang hari",
  },
  {
    kicker: "11.1 · Kelas 5", title: "Gravitasi menarik ke bawah", sub: "dan bawah berarti menuju pusat Bumi",
    body: `
      <p class="lede"><b>Gravitasi</b> adalah tarikan antara benda-benda. Gravitasi Bumi menarik segala sesuatu ke arah <b>pusat</b> Bumi.</p>
      <p>Bumi berbentuk bola, jadi “bawah” berbeda di tempat yang berbeda. Pada gambar, orang-orang berdiri di empat sisi Bumi. Masing-masing menjatuhkan sebuah bola, dan setiap bola jatuh ke arah pusat, ke tanah di kaki orang itu.</p>
      <p>Itulah sebabnya orang-orang di sisi lain dunia tidak terjatuh. Bagi mereka, bawah juga menuju pusat Bumi.</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "Bawah adalah arah menuju pusat Bumi",
  },
  {
    kicker: "11.2 · Kelas 5", title: "Matahari adalah sebuah bintang", sub: "tampak lebih terang karena lebih dekat",
    body: `
      <p class="lede">Matahari adalah sebuah <b>bintang</b>, seperti yang kita lihat pada malam hari. Matahari tampak jauh lebih besar dan lebih terang karena jauh lebih dekat dengan kita.</p>
      <p>Matahari berjarak sekitar ${M.SUN_MKM} juta km. Cahayanya membutuhkan sekitar ${M.SUN_LIGHT[0]} menit ${M.SUN_LIGHT[1]} detik untuk sampai kepada kita. Bintang terdekat berikutnya, Proxima Centauri, berjarak sekitar ${M.PROXIMA_SHOW} tahun cahaya: cahayanya membutuhkan lebih dari ${Math.floor(M.PROXIMA_SHOW)} tahun untuk sampai ke sini. Jaraknya sekitar ${k(M.TIMES_FARTHER)} kali jarak Matahari.</p>
      <p>Kamu bisa melihat gagasan yang sama dengan dua lampu yang persis sama (contoh rekaan). Yang satu berjarak ${M.LAMPS.near} m darimu dan yang lain berjarak ${M.LAMPS.far} m. Lampu yang dekat tampak jauh lebih terang.</p>
      <p class="small">Jarak: satuan astronomi (IAU) dan pengukuran Gaia terhadap Proxima Centauri.</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "Dua bintang, dekat dan jauh",
  },
  {
    kicker: "11.3 · Kelas 5", title: "Bayangan sepanjang hari", sub: "panjang dan arahnya berubah",
    body: `
      <p class="lede"><b>Bayangan</b> terbentuk di tempat sebuah benda menghalangi sinar Matahari. Bayangan selalu menunjuk menjauhi Matahari.</p>
      <p>Pada pagi hari Matahari rendah di timur, jadi bayangan sebuah tiang panjang dan menunjuk ke barat. Pada tengah hari Matahari paling tinggi, jadi bayangannya paling pendek. Pada sore hari Matahari rendah di barat, dan bayangan panjang lagi, menunjuk ke timur.</p>
      <p>Berikut sebuah tiang setinggi ${M.POST} m pada suatu hari rekaan:</p>
      ${rows(['time', "Tinggi Matahari", 'shadow', "arah bayangan"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "Bayangan berayun dan memendek",
  },
  {
    kicker: "11.4 · Kelas 5", title: "Siang dan malam", sub: "Bumi berputar sekali sehari",
    body: `
      <p class="lede">Bumi berputar mengelilingi <b>sumbunya</b> sekali setiap ${M.DAY_H} jam. Itulah satu hari.</p>
      <p>Matahari hanya menerangi separuh Bumi yang menghadapnya. Separuh itu mengalami <b>siang</b>. Separuh lainnya mengalami <b>malam</b>. Saat Bumi berputar, setiap tempat terbawa dari siang ke malam dan kembali lagi.</p>
      <p>Bumi berputar ${M.DEG_PER_H}° setiap jam. Karena berputar ke arah timur, Matahari tampak terbit di timur dan terbenam di barat.</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "Bumi berputar di bawah sinar Matahari",
  },
  {
    kicker: "11.5 · Kelas 5", title: "Bintang sepanjang tahun", sub: "orbit Bumi mengubah langit malam",
    body: `
      <p class="lede">Bumi juga bergerak mengelilingi Matahari. Satu perjalanan, atau <b>orbit</b>, memakan waktu satu tahun: sekitar ${M.YEAR_D} hari.</p>
      <p>Pada malam hari kita memandang keluar dari sisi gelap Bumi, yang menjauhi Matahari. Saat Bumi bergerak di sepanjang orbitnya, sisi malam menghadap bintang-bintang yang berbeda. Jadi beberapa pola bintang, yang disebut <b>rasi bintang</b>, hanya dapat dilihat pada waktu-waktu tertentu dalam setahun.</p>
      <p>Di Belahan Bumi Utara, ${M.SKY[0][0]} bersinar di langit malam awal malam pada ${M.SKY[0][1]}. ${M.SKY[1][0]} bersinar di langit malam awal malam pada ${M.SKY[1][1]}.</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "Orbit Bumi dan dua rasi bintang",
  },
];

export const PLATES = {
  ground3: { text: "Tanah datar, dengan utara, selatan, timur, dan barat ditandai.", facts: () => [] },
  post3: { text: `Sebuah tiang setinggi ${M.POST} m. Tiang itu menghalangi sinar Matahari di belakangnya.`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "Bayangan tiang. Bayangan menunjuk menjauhi Matahari dan paling pendek ketika Matahari paling tinggi.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "Matahari pada suatu hari rekaan: naik di timur, paling tinggi pada tengah hari di selatan, turun di barat.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "Lintasan Matahari melintasi langit. Putaran Bumilah yang membuatnya.", facts: () => [['highest', `${M.NOON_ALT}° pada tengah hari`]] },
  earth1: { text: "Bumi, sebuah bola. Gravitasinya menarik ke arah pusatnya.", facts: () => [] },
  people1: { text: "Orang-orang berdiri di empat sisi Bumi. Bagi masing-masing, bawah adalah arah menuju pusat.", facts: () => [] },
  balls1: { text: "Bola yang dijatuhkan setiap orang jatuh ke arah pusat Bumi.", facts: () => [] },
  pull1: { text: "Tarikan gravitasi: setiap panah menunjuk ke pusat Bumi.", facts: () => [["bola yang jatuh bertambah cepat", `${M.G} m/s setiap detik`]] },
  earth2: { text: "Bumi, tempat kita melihat bintang-bintang.", facts: () => [] },
  sun2: { text: "Matahari: sebuah bintang, dan yang terdekat dengan kita.", facts: () => [['distance', `sekitar ${M.SUN_MKM} juta km`], ["cahaya membutuhkan", `${M.SUN_LIGHT[0]} menit ${M.SUN_LIGHT[1]} detik`]] },
  view2: { text: "Seberapa besar setiap bintang tampak dari Bumi: ukurannya dibagi jaraknya.", facts: () => [] },
  star2: { text: "Sebuah bintang sebesar Matahari, tetapi jauh lebih jauh, sehingga tampak seperti titik redup.", facts: () => [["Proxima Centauri", `${M.PROXIMA_SHOW} light-years`], ["kali jarak Matahari", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "Cahaya merambat ke Bumi. Cahaya dari bintang yang jauh membutuhkan bertahun-tahun untuk tiba.", facts: () => [] },
  earth4: { text: "Bumi, diterangi Matahari pada satu sisi.", facts: () => [] },
  axis4: { text: "Sumbu Bumi, garis tempat Bumi berputar.", facts: () => [["satu putaran", `${M.DAY_H} hours`]] },
  equator4: { text: "Khatulistiwa, ikut berputar bersama Bumi.", facts: () => [['turns', `${M.DEG_PER_H}° per jam`]] },
  person4: { text: "Seseorang yang terbawa oleh putaran Bumi, dari siang ke malam.", facts: s => [["waktu setempat", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "Matahari, di tengah orbit Bumi.", facts: () => [] },
  orbit5: { text: "Lintasan Bumi mengelilingi Matahari. Satu perjalanan adalah satu tahun.", facts: () => [["satu perjalanan", `${M.YEAR_D} days`]] },
  earth5: { text: "Bumi. Panah menunjukkan arah yang dihadapi sisi malamnya.", facts: s => [["langit malam menampakkan", M.facing(s.c) < 0 ? "bintang-bintang lain" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]}, sebuah rasi bintang di langit malam musim dingin di Belahan Bumi Utara.`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]}, sebuah rasi bintang di langit malam musim panas di Belahan Bumi Utara.`, facts: () => [] },
};
