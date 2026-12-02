// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Dorongan dan tarikan", sub: "apa yang membuat benda bergerak",
    body: `
      <p class="lede">Sebuah kereta diam. Ia tidak akan bergerak sendiri.</p>
      <p>Beri ia <b>dorongan</b>. Ia bergerak menjauh darimu.</p>
      <p>Beri ia <b>tarikan</b>. Ia bergerak mendekatimu.</p>
      <p>Dorongan dan tarikan membuat benda bergerak. Keduanya juga bisa menghentikan dan membelokkan benda.</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "Sebuah dorongan dan sebuah tarikan",
  },
  {
    kicker: "1.1 · Taman Kanak-kanak", title: "Start dan stop", sub: "satu dorongan bisa melakukan keduanya",
    body: `
      <p class="lede">Bola itu diam. Tidak ada yang menggerakkannya.</p>
      <p>Sebuah dorongan membuatnya mulai menggelinding. Ia menggelinding ke arah dorongan itu.</p>
      <p>Lalu dorongan dari arah yang berlawanan menghentikannya.</p>
      <p>Benda yang diam tetap diam sampai ada dorongan atau tarikan yang menggerakkannya.</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "Memulai dan menghentikan bola",
  },
  {
    kicker: "1.2 · Taman Kanak-kanak", title: "Lemah dan kuat", sub: "seberapa kuat dorongannya?",
    body: `
      <p class="lede">Dua bola mendapat dua dorongan.</p>
      <p>Bola di atas mendapat dorongan lemah. Ia menggelinding ${M.SOFT2} langkah.</p>
      <p>Bola di bawah mendapat dorongan kuat. Ia menggelinding ${M.HARD2} langkah.</p>
      <p>Dorongan yang lebih kuat membuat benda bergerak lebih <b>cepat</b> dan lebih <b>jauh</b>.</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "Dorongan lemah dan dorongan kuat",
  },
  {
    kicker: "1.3 · Taman Kanak-kanak", title: "Berbalik arah", sub: "satu dorongan bisa mengubah arah geraknya",
    body: `
      <p class="lede">Bola menggelinding menuju dinding.</p>
      <p>Bola menabrak dinding. Dinding mendorong balik. Sekarang bola menggelinding ke arah sebaliknya.</p>
      <p>Dorongan bisa mengubah <b>arah</b> gerak benda.</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "Bola yang dibelokkan oleh dinding",
  },
  {
    kicker: "1.4 · Taman Kanak-kanak", title: "Bump!", sub: "saat dua benda bersentuhan",
    body: `
      <p class="lede">Sebuah bola yang menggelinding menabrak balok yang diam.</p>
      <p>Bola mendorong balok. Balok bergeser ${M.SLIDE4} langkah.</p>
      <p>Balok juga mendorong bola. Bola berhenti.</p>
      <p>Saat benda bertabrakan, keduanya saling mendorong.</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "Sebuah bola menabrak balok",
  },
  {
    kicker: "1.5 · Taman Kanak-kanak sampai kelas 2", title: "Ujilah gagasanmu", sub: "papan miring mana yang mencapai tujuan?",
    body: `
      <p class="lede">Bola harus menggelinding melewati garis tujuan. Tujuannya berjarak ${M.GOAL5} langkah.</p>
      <p>Sebuah kelas menguji papan miring sebanyak ${H.length} kali: setinggi ${H.join(', ')} balok. Mereka menghitung langkahnya setiap kali.</p>
      <table class="data"><tr><th>tinggi (balok)</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>langkah menggelinding</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>Papan miring yang lebih tinggi membuat bola bergerak lebih cepat dan lebih jauh. Hanya papan miring ${H.find(M.reaches5)} balok yang melewati garis tujuan.</p>
      <p>Cobalah. Hitunglah. Lalu pilih gagasan yang <b>berhasil</b>.</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "Papan miring diuji pada tiga ketinggian",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "Kamu yang mendorong dan menarik.", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "Kereta bergerak hanya saat didorong atau ditarik.", facts: s => [["langkah dari awal", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "Dorongan membuatnya menjauh. Tarikan membuatnya mendekatimu.", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "Diam sampai didorong. Menggelinding sampai didorong lagi.", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "Dorongan ini membuat bola mulai menggelinding.", facts: () => [['push', "arah bola menggelinding"]] },
  stop1: { text: "Dorongan ini berlawanan dengan arah gelindingan. Bola pun berhenti.", facts: () => [['push', "arah sebaliknya"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "Dorongan lemah: pelan dan tidak jauh.", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "Dorongan kuat: cepat dan jauh.", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "Bola yang sama, pergi lalu kembali.", facts: s => [['going', M.goingOut3(s.c) ? "menuju dinding" : 'back']] },
  wall3: { text: "Dinding mendorong balik dan membelokkan bola.", facts: () => [["langkah menuju dinding", `${M.WALL3}`]] },
  ball4: { text: "Bola yang menggelinding mendorong balok, lalu berhenti.", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "Tabrakan itu mendorong balok yang diam. Balok pun bergerak.", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "Papan miring lebih tinggi, bola lebih cepat.", facts: s => [["tinggi (balok)", `${H[M.trial5(s.c)]}`], ["langkah menggelinding", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "Lepaskan dari atas setiap kali. Tanpa dorongan.", facts: s => [["langkah menggelinding", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `Bola harus menggelinding melewati ${M.GOAL5} langkah.`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "melewatinya" : 'short']) },
};
