// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 11", title: "Matahari, bintang, graviti dan bayang-bayang", sub: "apa yang ditunjukkan oleh putaran dan orbit Bumi kepada kita",
    body: `
      <p class="lede">Setiap hari Matahari kelihatan merentasi langit, dan bayang-bayang berayun serta berubah panjangnya. Pada waktu malam, bintang-bintang muncul.</p>
      <p>Sebenarnya Matahari tidak bergerak merentasi langit. Bumilah yang berputar. Bab ini menunjukkan bagaimana putaran Bumi, perjalanannya mengelilingi Matahari dan gravitinya menerangkan apa yang kita lihat.</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "Bayang-bayang sebatang tiang sepanjang hari",
  },
  {
    kicker: "11.1 · Gred 5", title: "Graviti menarik ke bawah", sub: "dan bawah bermaksud ke arah pusat Bumi",
    body: `
      <p class="lede"><b>Graviti</b> ialah tarikan antara objek. Graviti Bumi menarik segala-galanya ke arah <b>pusat</b> Bumi.</p>
      <p>Bumi ialah sebiji bola, jadi "bawah" berbeza di tempat yang berbeza. Dalam rajah, orang berdiri di empat sisi Bumi. Setiap orang menjatuhkan sebiji bola, dan setiap bola jatuh ke arah pusat, ke atas tanah di kaki orang itu.</p>
      <p>Itulah sebabnya orang di bahagian lain dunia tidak jatuh. Bagi mereka, bawah juga ke arah pusat Bumi.</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "Bawah ialah ke arah pusat Bumi",
  },
  {
    kicker: "11.2 · Gred 5", title: "Matahari ialah sebuah bintang", sub: "ia kelihatan lebih cerah kerana lebih dekat",
    body: `
      <p class="lede">Matahari ialah sebuah <b>bintang</b>, seperti yang kita lihat pada waktu malam. Ia kelihatan jauh lebih besar dan lebih cerah kerana ia jauh lebih dekat dengan kita.</p>
      <p>Matahari terletak kira-kira ${M.SUN_MKM} juta km jauhnya. Cahayanya mengambil masa kira-kira ${M.SUN_LIGHT[0]} minit ${M.SUN_LIGHT[1]} saat untuk sampai kepada kita. Bintang terdekat yang seterusnya, Proxima Centauri, terletak kira-kira ${M.PROXIMA_SHOW} tahun cahaya jauhnya: cahayanya mengambil masa lebih daripada ${Math.floor(M.PROXIMA_SHOW)} tahun untuk sampai ke sini. Ia kira-kira ${k(M.TIMES_FARTHER)} kali ganda lebih jauh daripada Matahari.</p>
      <p>Anda boleh melihat idea yang sama dengan dua lampu yang serupa (contoh rekaan). Satu berada ${M.LAMPS.near} m daripada anda dan satu lagi ${M.LAMPS.far} m jauhnya. Lampu yang dekat kelihatan jauh lebih cerah.</p>
      <p class="small">Jarak: unit astronomi (IAU) dan ukuran Gaia bagi Proxima Centauri.</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "Dua bintang, dekat dan jauh",
  },
  {
    kicker: "11.3 · Gred 5", title: "Bayang-bayang sepanjang hari", sub: "panjang dan arahnya berubah",
    body: `
      <p class="lede"><b>Bayang-bayang</b> terbentuk di tempat sesuatu objek menghalang cahaya matahari. Ia sentiasa menghala menjauhi Matahari.</p>
      <p>Pada waktu pagi, Matahari rendah di timur, jadi bayang-bayang sebatang tiang panjang dan menghala ke barat. Pada waktu tengah hari, Matahari paling tinggi, jadi bayang-bayang paling pendek. Pada waktu petang, Matahari rendah di barat, dan bayang-bayang panjang semula, menghala ke timur.</p>
      <p>Ini ialah tiang setinggi ${M.POST} m pada hari rekaan:</p>
      ${rows(['time', "Ketinggian Matahari", 'shadow', "bayang-bayang menghala ke"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "Bayang-bayang berayun dan mengecil",
  },
  {
    kicker: "11.4 · Gred 5", title: "Siang dan malam", sub: "Bumi berputar sekali sehari",
    body: `
      <p class="lede">Bumi berputar pada <b>paksi</b>nya sekali setiap ${M.DAY_H} jam. Itulah satu hari.</p>
      <p>Matahari hanya menyinari separuh Bumi yang menghadapnya. Separuh itu mengalami <b>siang</b>. Separuh lagi mengalami <b>malam</b>. Apabila Bumi berputar, setiap tempat dibawa dari siang ke malam dan kembali semula.</p>
      <p>Bumi berputar ${M.DEG_PER_H}° setiap jam. Oleh sebab ia berputar ke arah timur, Matahari kelihatan terbit di timur dan terbenam di barat.</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "Bumi berputar dalam cahaya matahari",
  },
  {
    kicker: "11.5 · Gred 5", title: "Bintang sepanjang tahun", sub: "orbit Bumi mengubah langit malam",
    body: `
      <p class="lede">Bumi juga bergerak mengelilingi Matahari. Satu perjalanan, atau <b>orbit</b>, mengambil masa setahun: kira-kira ${M.YEAR_D} hari.</p>
      <p>Pada waktu malam kita memandang keluar dari sisi gelap Bumi, menjauhi Matahari. Apabila Bumi bergerak mengikut orbitnya, sisi malam menghadap bintang yang berbeza. Jadi sesetengah corak bintang, yang dipanggil <b>buruj</b>, hanya dapat dilihat pada waktu tertentu dalam setahun.</p>
      <p>Di Hemisfera Utara, ${M.SKY[0][0]} bersinar di langit petang pada ${M.SKY[0][1]}. ${M.SKY[1][0]} bersinar di langit petang pada ${M.SKY[1][1]}.</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "Orbit Bumi dan dua buruj",
  },
];

export const PLATES = {
  ground3: { text: "Tanah rata, dengan utara, selatan, timur dan barat ditandakan.", facts: () => [] },
  post3: { text: `Sebatang tiang setinggi ${M.POST} m. Ia menghalang cahaya matahari di belakangnya.`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "Bayang-bayang tiang. Ia menghala menjauhi Matahari dan paling pendek apabila Matahari paling tinggi.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "Matahari pada hari rekaan: naik di timur, paling tinggi pada waktu tengah hari di selatan, turun di barat.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "Laluan Matahari merentasi langit. Putaran Bumi yang menghasilkannya.", facts: () => [['highest', `${M.NOON_ALT}° pada waktu tengah hari`]] },
  earth1: { text: "Bumi, sebiji bola. Gravitinya menarik ke arah pusatnya.", facts: () => [] },
  people1: { text: "Orang berdiri di empat sisi Bumi. Bagi setiap orang, bawah ialah ke arah pusat.", facts: () => [] },
  balls1: { text: "Bola yang dijatuhkan oleh setiap orang jatuh ke arah pusat Bumi.", facts: () => [] },
  pull1: { text: "Tarikan graviti: setiap anak panah menghala ke pusat Bumi.", facts: () => [["bola yang jatuh bertambah laju", `${M.G} m/s setiap saat`]] },
  earth2: { text: "Bumi, tempat kita melihat bintang.", facts: () => [] },
  sun2: { text: "Matahari: sebuah bintang, dan yang paling dekat dengan kita.", facts: () => [['distance', `kira-kira ${M.SUN_MKM} juta km`], ["cahaya mengambil masa", `${M.SUN_LIGHT[0]} min ${M.SUN_LIGHT[1]} s`]] },
  view2: { text: "Betapa besarnya setiap bintang kelihatan dari Bumi: saiznya dibahagi dengan jaraknya.", facts: () => [] },
  star2: { text: "Sebuah bintang sebesar Matahari, tetapi jauh lebih jauh, jadi ia kelihatan seperti titik yang malap.", facts: () => [["Proxima Centauri", `${M.PROXIMA_SHOW} light-years`], ["kali ganda lebih jauh daripada Matahari", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "Cahaya bergerak ke Bumi. Cahaya daripada bintang yang jauh mengambil masa bertahun-tahun untuk tiba.", facts: () => [] },
  earth4: { text: "Bumi, disinari Matahari pada satu sisi.", facts: () => [] },
  axis4: { text: "Paksi Bumi, garis tempat ia berputar.", facts: () => [["satu pusingan", `${M.DAY_H} hours`]] },
  equator4: { text: "Khatulistiwa, berputar bersama Bumi.", facts: () => [['turns', `${M.DEG_PER_H}° sejam`]] },
  person4: { text: "Seorang yang dibawa oleh putaran Bumi, dari siang ke malam.", facts: s => [["waktu tempatan", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "Matahari, di tengah orbit Bumi.", facts: () => [] },
  orbit5: { text: "Laluan Bumi mengelilingi Matahari. Satu perjalanan ialah setahun.", facts: () => [["satu pusingan", `${M.YEAR_D} days`]] },
  earth5: { text: "Bumi. Anak panah menunjukkan arah yang dipandang oleh sisi malamnya.", facts: s => [["langit malam menunjukkan", M.facing(s.c) < 0 ? "bintang lain" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]}, sebuah buruj di langit petang musim sejuk di Hemisfera Utara.`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]}, sebuah buruj di langit petang musim panas di Hemisfera Utara.`, facts: () => [] },
};
