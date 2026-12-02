// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Tolakan dan tarikan", sub: "apa yang membuat benda bergerak",
    body: `
      <p class="lede">Sebuah kereta sorong terletak diam. Ia tidak akan bergerak sendiri.</p>
      <p>Beri ia satu <b>tolakan</b>. Ia bergerak menjauhi anda.</p>
      <p>Beri ia satu <b>tarikan</b>. Ia bergerak ke arah anda.</p>
      <p>Tolakan dan tarikan membuat benda bergerak. Ia juga boleh menghentikan benda dan memusingkannya.</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "Satu tolakan dan satu tarikan",
  },
  {
    kicker: "1.1 · Tadika", title: "Start dan stop", sub: "satu tolakan boleh melakukan kedua-duanya",
    body: `
      <p class="lede">Bola itu diam. Tiada apa-apa yang menggerakkannya.</p>
      <p>Satu tolakan membuatnya mula bergolek. Ia bergolek mengikut arah tolakan.</p>
      <p>Kemudian satu tolakan dari arah yang bertentangan menghentikannya.</p>
      <p>Benda yang diam kekal diam sehingga tolakan atau tarikan menggerakkannya.</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "Memulakan dan menghentikan sebiji bola",
  },
  {
    kicker: "1.2 · Tadika", title: "Lembut dan kuat", sub: "betapa kuatnya tolakan itu?",
    body: `
      <p class="lede">Dua biji bola mendapat dua tolakan.</p>
      <p>Bola di atas mendapat tolakan lembut. Ia bergolek ${M.SOFT2} langkah.</p>
      <p>Bola di bawah mendapat tolakan kuat. Ia bergolek ${M.HARD2} langkah.</p>
      <p>Tolakan yang lebih kuat membuat benda bergerak lebih <b>laju</b> dan lebih <b>jauh</b>.</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "Satu tolakan lembut dan satu tolakan kuat",
  },
  {
    kicker: "1.3 · Tadika", title: "Berpusing balik", sub: "satu tolakan boleh mengubah arah geraknya",
    body: `
      <p class="lede">Bola bergolek ke arah dinding.</p>
      <p>Ia mengenai dinding. Dinding menolak balik. Sekarang bola bergolek ke arah yang bertentangan.</p>
      <p>Satu tolakan boleh mengubah <b>arah</b> gerakan sesuatu benda.</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "Sebiji bola dipusingkan balik oleh dinding",
  },
  {
    kicker: "1.4 · Tadika", title: "Bum!", sub: "apabila dua benda bersentuhan",
    body: `
      <p class="lede">Sebiji bola yang bergolek melanggar sebuah bongkah yang diam.</p>
      <p>Bola menolak bongkah. Bongkah bergerak ${M.SLIDE4} langkah.</p>
      <p>Bongkah juga menolak bola. Bola berhenti.</p>
      <p>Apabila benda berlanggar, ia menolak satu sama lain.</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "Sebiji bola melanggar sebuah bongkah",
  },
  {
    kicker: "1.5 · Tadika hingga Tahun 2", title: "Uji idea anda", sub: "landai manakah yang sampai ke sasaran?",
    body: `
      <p class="lede">Bola mesti bergolek melepasi sasaran. Sasaran itu ${M.GOAL5} langkah jauhnya.</p>
      <p>Sebuah kelas menguji landai sebanyak ${H.length} kali: setinggi ${H.join(', ')} bongkah. Mereka mengira langkah setiap kali.</p>
      <table class="data"><tr><th>ketinggian (bongkah)</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>langkah bergolek</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>Landai yang lebih tinggi membuat bola bergerak lebih laju dan lebih jauh. Hanya landai ${H.find(M.reaches5)} bongkah yang melepasi sasaran.</p>
      <p>Cubalah. Kira. Kemudian pilih idea yang <b>berjaya</b>.</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "Sebuah landai diuji pada tiga ketinggian",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "Anda yang menolak dan menarik.", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "Kereta sorong hanya bergerak apabila ditolak atau ditarik.", facts: s => [["langkah dari permulaan", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "Satu tolakan menggerakkannya menjauh. Satu tarikan menggerakkannya ke arah anda.", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "Diam sehingga ditolak. Bergolek sehingga ditolak lagi.", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "Tolakan ini membuat bola mula bergolek.", facts: () => [['push', "arah ia bergolek"]] },
  stop1: { text: "Tolakan ini berlawanan dengan golekan. Ia menghentikan bola.", facts: () => [['push', "arah sebaliknya"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "Tolakan lembut: perlahan dan tidak jauh.", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "Tolakan kuat: laju dan jauh.", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "Bola yang sama, pergi dan kembali.", facts: s => [['going', M.goingOut3(s.c) ? "ke arah dinding" : 'back']] },
  wall3: { text: "Dinding menolak balik dan memusingkan bola.", facts: () => [["langkah ke dinding", `${M.WALL3}`]] },
  ball4: { text: "Bola yang bergolek menolak bongkah, dan berhenti.", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "Pelanggaran itu menolak bongkah yang diam. Ia bergerak.", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "Landai lebih tinggi, bola lebih laju.", facts: s => [["ketinggian (bongkah)", `${H[M.trial5(s.c)]}`], ["langkah bergolek", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "Lepaskan dari atas setiap kali. Tanpa tolakan.", facts: s => [["langkah bergolek", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `Bola mesti bergolek melepasi ${M.GOAL5} langkah.`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "melepasinya" : 'short']) },
};
