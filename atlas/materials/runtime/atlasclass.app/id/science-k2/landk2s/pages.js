// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "Bab 9", title: "Daratan dan perairan", sub: "Bumi selalu berubah",
    body: `
      <p class="lede">Hujan turun di sebuah bukit. Air mengalir ke bawah.</p>
      <p>Air membawa serpihan kecil pasir dan tanah. Serpihan itu berakhir di danau di bawah.</p>
      <p>Angin dan air memindahkan daratan, sedikit demi sedikit. Sebagian perubahan pada daratan cepat. Sebagian sangat lambat.</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "Hujan membawa pasir ke dalam danau",
  },
  {
    kicker: "9.1 · Kelas 2", title: "Cepat dan lambat", sub: "hitungan menit, atau jutaan tahun",
    body: `
      <p class="lede">Sebagian perubahan terjadi cepat. Tanah longsor bisa terjadi dalam hitungan menit. Gunung berapi bisa meletus dalam hitungan jam.</p>
      <p>Sebagian perubahan sangat, sangat lambat. Sungai mengikis batu, sedikit demi sedikit.</p>
      <p>Sungai Colorado membuat Grand Canyon dengan cara ini. Waktunya sekitar ${lo} sampai ${hi} juta tahun.</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "Tanah longsor dan sebuah ngarai",
  },
  {
    kicker: "9.2 · Kelas 2", title: "Air memindahkan daratan", sub: "bukit pasir di dalam nampan",
    body: `
      <p class="lede">Buatlah bukit pasir di dalam nampan. Tuangkan ${M.POUR2} cangkir air di atasnya.</p>
      <p>Air mengalir ke bawah. Air membawa pasir bersamanya dan menyebarkannya di bagian bawah.</p>
      <p>Air yang mengalir, angin, dan es membawa daratan pergi. Ini disebut <b>erosi</b>.</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "Air menghanyutkan bukit pasir",
  },
  {
    kicker: "9.3 · Kelas 2", title: "Perlambat", sub: "tumbuhan, dinding, dan pagar",
    body: `
      <p class="lede">Sebuah kelas membuat dua bukit. Yang satu gundul. Yang satu ditanami tumbuhan. Keduanya mendapat hujan yang sama.</p>
      <p>Bukit yang gundul kehilangan ${M.BARE3} cangkir pasir. Bukit yang ditanami hanya kehilangan ${M.PLANTED3}.</p>
      <p>Akar menahan tanah di tempatnya. Orang juga membangun dinding, pagar, dan bendungan untuk memperlambat angin dan air.</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "Bukit gundul dan bukit yang ditanami",
  },
  {
    kicker: "9.4 · Kelas 2", title: "Peta daratan dan air", sub: "memandang ke bawah dari atas",
    body: `
      <p class="lede"><b>Peta</b> adalah gambar sebuah tempat yang dilihat dari atas.</p>
      <p>Peta menunjukkan bentuk daratan dan air: ${M.FEATURES4.join(', ')}.</p>
      <p>Daratan ada yang tinggi atau datar. Sungai panjang dan sempit. Danau dikelilingi daratan. Lautan sangat luas.</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "Daratan dan air dari atas",
  },
  {
    kicker: "9.5 · Kelas 2", title: "Di mana air berada", sub: "asin, tawar, padat, cair",
    body: `
      <p class="lede">Bayangkan semua air di Bumi sebagai ${M.DROPS5} tetes.</p>
      <p>Sekitar ${M.OCEAN_PCT} tetes ada di <b>lautan</b>. Air laut asin.</p>
      <p>Sisanya sebagian besar es, dan air di bawah tanah. Hanya sedikit sekali di sungai dan danau. Itu adalah air tawar.</p>
      <p>Air bisa padat, seperti es dan salju. Air bisa cair, seperti hujan. Es yang hangat mencair menjadi air.</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "Di mana air Bumi berada",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "Hujan mengalir turun di atasnya.", facts: () => [] },
  lake0: { text: "Pasir mengendap di bagian bawah.", facts: () => [] },
  sand0: { text: "Air yang mengalir membawanya turun.", facts: () => [["butir yang digambar", `${M.GRAINS0}`]] },
  slide1: { text: "Cepat: selesai dalam hitungan menit.", facts: () => [["seberapa cepat", 'minutes']] },
  canyon1: { text: "Lambat: sungai mengikis batu.", facts: s => [["Grand Canyon", `sekitar ${lo} sampai ${hi} juta tahun`], ['shown', `${M.years1(s.c).toFixed(1)} juta tahun`]] },
  tray2: { text: "Sebuah bukit pasir di salah satu ujung.", facts: () => [] },
  water2: { text: "Dituang di atas bukit.", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "Terbawa turun dan menyebar: erosi.", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "Tidak ada akar yang menahan tanah.", facts: () => [["pasir terbawa hanyut", `${M.BARE3} cups`]] },
  planted3: { text: "Akar menahan tanah di tempatnya.", facts: () => [["pasir terbawa hanyut", `${M.PLANTED3} cups`]] },
  washed3: { text: "Satu butir untuk setiap cangkir.", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "Tanah tinggi dan tanah datar.", facts: () => [['shapes', "gunung, bukit, tanah datar"]] },
  water4: { text: "Sungai, danau, dan samudra.", facts: s => [["sudah diberi nama", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "Sebagian besar air di Bumi ada di samudra yang asin.", facts: () => [['ocean', `sekitar ${M.OCEAN_PCT} dari ${M.DROPS5}`], ["yang lainnya", `sekitar ${M.DROPS5 - M.OCEAN_PCT} dari ${M.DROPS5}`]] },
  ice5: { text: "Air padat. Air ini mencair saat hangat.", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};
