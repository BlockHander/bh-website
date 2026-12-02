// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "Bab 9", title: "Darat dan air", sub: "Bumi sentiasa berubah",
    body: `
      <p class="lede">Hujan turun di atas sebuah bukit. Air mengalir ke bawah.</p>
      <p>Ia membawa bersamanya butir-butir kecil pasir dan tanah. Semuanya berakhir di dalam tasik di bawah.</p>
      <p>Angin dan air memindahkan tanah, sedikit demi sedikit. Sesetengah perubahan pada tanah berlaku cepat. Sesetengahnya sangat perlahan.</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "Hujan membawa pasir ke dalam tasik",
  },
  {
    kicker: "9.1 · Gred 2", title: "Laju dan perlahan", sub: "minit, atau berjuta-juta tahun",
    body: `
      <p class="lede">Sesetengah perubahan berlaku cepat. Tanah runtuh boleh berlaku dalam beberapa minit. Gunung berapi boleh meletus dalam beberapa jam.</p>
      <p>Sesetengah perubahan sangat, sangat perlahan. Sungai menghakis batu, sedikit demi sedikit.</p>
      <p>Sungai Colorado membentuk Grand Canyon dengan cara ini. Ia mengambil masa kira-kira ${lo} hingga ${hi} juta tahun.</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "Tanah runtuh dan sebuah ngarai",
  },
  {
    kicker: "9.2 · Gred 2", title: "Air menggerakkan tanah", sub: "bukit pasir dalam dulang",
    body: `
      <p class="lede">Bina bukit pasir dalam dulang. Tuang ${M.POUR2} cawan air di atasnya.</p>
      <p>Air mengalir ke bawah. Ia membawa pasir bersamanya dan menyebarkannya di bawah.</p>
      <p>Air yang bergerak, angin dan ais membawa tanah pergi. Ini dipanggil <b>hakisan</b>.</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "Air menghanyutkan bukit pasir",
  },
  {
    kicker: "9.3 · Gred 2", title: "Perlahankannya", sub: "tumbuhan, dinding dan pagar",
    body: `
      <p class="lede">Sebuah kelas membuat dua bukit. Satu gondol. Satu lagi ada tumbuhan. Kedua-duanya mendapat hujan yang sama.</p>
      <p>Bukit yang gondol kehilangan ${M.BARE3} cawan pasir. Bukit yang ditanam hanya kehilangan ${M.PLANTED3}.</p>
      <p>Akar memegang tanah pada tempatnya. Manusia juga membina dinding, pagar dan empangan untuk memperlahankan angin dan air.</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "Bukit gondol dan bukit yang ditanam",
  },
  {
    kicker: "9.4 · Gred 2", title: "Peta darat dan air", sub: "melihat ke bawah dari atas",
    body: `
      <p class="lede"><b>Peta</b> ialah gambar sesuatu tempat yang dilihat dari atas.</p>
      <p>Ia menunjukkan bentuk darat dan air: ${M.FEATURES4.join(', ')}.</p>
      <p>Darat itu tinggi atau rata. Sungai panjang dan sempit. Tasik dikelilingi darat. Lautan sangat luas.</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "Darat dan air dari atas",
  },
  {
    kicker: "9.5 · Gred 2", title: "Di mana air berada", sub: "masin, tawar, pepejal, cecair",
    body: `
      <p class="lede">Bayangkan semua air di Bumi sebagai ${M.DROPS5} titis.</p>
      <p>Kira-kira ${M.OCEAN_PCT} titis berada di <b>lautan</b>. Air lautan masin.</p>
      <p>Selebihnya kebanyakannya ais, dan air di bawah tanah. Hanya sedikit sahaja berada di sungai dan tasik. Itu ialah air tawar.</p>
      <p>Air boleh menjadi pepejal, seperti ais dan salji. Ia boleh menjadi cecair, seperti hujan. Ais yang hangat mencair menjadi air.</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "Di mana air Bumi berada",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "Hujan mengalir menuruninya.", facts: () => [] },
  lake0: { text: "Pasir mendap di bawah.", facts: () => [] },
  sand0: { text: "Air yang bergerak membawanya ke bawah.", facts: () => [["butir yang dilukis", `${M.GRAINS0}`]] },
  slide1: { text: "Cepat: siap dalam beberapa minit.", facts: () => [["seberapa cepat", 'minutes']] },
  canyon1: { text: "Perlahan: sungai menghakis batu.", facts: s => [["Grand Canyon", `kira-kira ${lo} hingga ${hi} juta tahun`], ['shown', `${M.years1(s.c).toFixed(1)} juta tahun`]] },
  tray2: { text: "Bukit pasir di satu hujung.", facts: () => [] },
  water2: { text: "Dituang di atas bukit itu.", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "Dibawa ke bawah dan disebarkan: hakisan.", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "Tiada akar untuk menahan tanah.", facts: () => [["pasir hanyut ke bawah", `${M.BARE3} cups`]] },
  planted3: { text: "Akar menahan tanah pada tempatnya.", facts: () => [["pasir hanyut ke bawah", `${M.PLANTED3} cups`]] },
  washed3: { text: "Satu butir untuk setiap cawan.", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "Tanah tinggi dan tanah rata.", facts: () => [['shapes', "gunung, bukit, tanah rata"]] },
  water4: { text: "Sebuah sungai, sebuah tasik dan lautan.", facts: s => [["sudah dinamakan", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "Kebanyakan air Bumi berada di lautan yang masin.", facts: () => [['ocean', `kira-kira ${M.OCEAN_PCT} daripada ${M.DROPS5}`], ["yang lain-lain", `kira-kira ${M.DROPS5 - M.OCEAN_PCT} daripada ${M.DROPS5}`]] },
  ice5: { text: "Air pepejal. Ia cair apabila panas.", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};
