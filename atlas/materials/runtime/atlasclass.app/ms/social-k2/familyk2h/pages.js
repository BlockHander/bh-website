// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Keluarga dahulu dan sekarang", sub: "masa lalu, masa kini dan garis masa",
    body: `
      <p class="lede">Setiap keluarga mempunyai kisahnya. Sebahagiannya berlaku pada zaman dahulu.</p>
      <p>Kenali satu keluarga. ${G[0]} berumur ${G[1]}. ${P[0]} berumur ${P[1]}. ${C[0]}? Saya berumur ${C[1]}.</p>
      <p>${G[0]} ialah kanak-kanak lama sebelum Ibu dilahirkan. Dia ingat bagaimana kehidupan pada masa itu.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Tiga orang, satu keluarga",
  },
  {
    kicker: '2.1', title: "Generasi", sub: "datuk nenek, ibu bapa, anak-anak",
    body: `
      <p class="lede"><b>Generasi</b> ialah semua orang dalam sesebuah keluarga yang dilahirkan pada masa yang hampir sama.</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>Generasi yang paling tua datang dahulu. Datuk nenek saya ialah ibu bapa kepada ibu bapa saya. Setakat ini, sayalah yang terakhir.</p>
      <p>Setiap keluarga berbeza. Ada yang besar. Ada yang kecil. Ada yang tinggal bersama datuk nenek, dan ada yang tidak.</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "Salasilah keluarga",
  },
  {
    kicker: '2.2', title: "Masa lalu, masa kini, masa depan", sub: "semalam, hari ini, esok",
    body: `
      <p class="lede">Masa bergerak ke satu arah: dari masa lalu, ke masa kini, ke masa depan.</p>
      <ul class="rules">
        <li><b>Masa lalu</b> sudah berlaku. Semalam ialah masa lalu.</li>
        <li><b>Masa kini</b> ialah sekarang. Hari ini ialah masa kini.</li>
        <li><b>Masa depan</b> belum berlaku. Esok ialah masa depan.</li>
      </ul>
      <p>Seminggu ada ${M.DAYS2.length} hari. Lihat hari ini bergerak. Hari di belakangnya menjadi masa lalu.</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "Seminggu, satu hari pada satu masa",
  },
  {
    kicker: '2.3', title: "Garis masa saya", sub: "perkara mengikut urutan ia berlaku",
    body: `
      <p class="lede"><b>Garis masa</b> menyusun perkara mengikut urutan, dari yang pertama hingga yang terakhir.</p>
      <p>Ini garis masa seorang kanak-kanak, dari lahir hingga umur ${M.AGE3} tahun:</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "Semasa lahir" : `Umur ${a}`}:</b> ${t}.</li>`).join('')}</ul>
      <p>Perkara di sebelah kiri berlaku dahulu.</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `Lahir hingga umur ${M.AGE3}`,
  },
  {
    kicker: '2.4', title: "Dahulu dan kini", sub: "bagaimana kehidupan harian telah berubah",
    body: `
      <p class="lede">Pada zaman dahulu, orang memerlukan benda yang sama seperti kita. Mereka melakukannya dengan cara lain.</p>
      <table class="data"><tr><th>untuk mempunyai</th><th>zaman dahulu</th><th>hari ini</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Ada perkara yang berubah. Ada perkara yang kekal sama: keluarga masih makan bersama dan bercerita.</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "Zaman dahulu dan hari ini",
  },
  {
    kicker: '2.5', title: "Petunjuk dari masa lalu", sub: "bagaimana kita tahu tentang zaman dahulu",
    body: `
      <p class="lede">Kita belajar tentang masa lalu daripada <b>petunjuk</b>.</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>Lihat dengan teliti. Tanya: Siapa yang membuatnya? Bila? Apa yang diberitahu kepada saya?</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "Empat petunjuk",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "Orang yang paling tua dalam keluarga ini.", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "Anak perempuan Nenek, dan ibu saya.", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "Yang paling muda: saya.", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "Generasi yang paling tua.", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "Generasi ibu bapa saya.", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "Generasi yang paling muda: saya dan abang saya.", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "Setiap garisan menyambung seorang ibu atau bapa kepada seorang anak.", facts: s => [["generasi yang ditunjukkan", `${M.gen1(s.c)}`]] },
  week2: { text: "Seminggu ada 7 hari.", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "Hari ini ialah masa kini.", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "Kehidupan seorang kanak-kanak, mengikut urutan.", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "Setiap titik ialah sesuatu yang berlaku.", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "Penanda menunjukkan umur setakat ini.", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "Zaman dahulu.", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "Hari ini.", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "Keperluan yang sama, dahulu dan kini.", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "Petunjuk membantu kita belajar tentang zaman dahulu.", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "Setiap petunjuk menceritakan bahagian kisah yang berbeza.", facts: () => M.CLUES5.map(([k]) => [k, "satu petunjuk"]) },
  glass5: { text: "Lihat setiap petunjuk dengan teliti.", facts: s => [["melihat", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs
