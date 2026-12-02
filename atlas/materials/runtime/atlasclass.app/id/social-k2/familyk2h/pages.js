// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Keluarga dulu dan sekarang", sub: "masa lalu, masa kini, dan garis waktu",
    body: `
      <p class="lede">Setiap keluarga punya cerita. Sebagian terjadi sudah lama sekali.</p>
      <p>Berkenalanlah dengan satu keluarga. ${G[0]} berusia ${G[1]}. ${P[0]} berusia ${P[1]}. ${C[0]}? Aku berusia ${C[1]}.</p>
      <p>${G[0]} masih kecil jauh sebelum Ibu lahir. Ia ingat bagaimana kehidupan waktu itu.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Tiga orang, satu keluarga",
  },
  {
    kicker: '2.1', title: "Generasi", sub: "kakek-nenek, orang tua, anak-anak",
    body: `
      <p class="lede"><b>Generasi</b> adalah semua orang dalam satu keluarga yang lahir pada waktu yang hampir sama.</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>Generasi tertua datang lebih dulu. Kakek-nenekku adalah orang tua dari orang tuaku. Aku yang paling akhir, sejauh ini.</p>
      <p>Setiap keluarga berbeda-beda. Ada yang besar. Ada yang kecil. Ada yang tinggal bersama kakek-nenek, dan ada yang tidak.</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "Pohon keluarga",
  },
  {
    kicker: '2.2', title: "Masa lalu, masa kini, masa depan", sub: "kemarin, hari ini, besok",
    body: `
      <p class="lede">Waktu berjalan satu arah: dari masa lalu, ke masa kini, ke masa depan.</p>
      <ul class="rules">
        <li><b>Masa lalu</b> sudah terjadi. Kemarin ada di masa lalu.</li>
        <li><b>Masa kini</b> adalah sekarang. Hari ini adalah masa kini.</li>
        <li><b>Masa depan</b> belum terjadi. Besok ada di masa depan.</li>
      </ul>
      <p>Satu minggu punya ${M.DAYS2.length} hari. Perhatikan hari ini bergerak. Hari-hari di belakangnya berubah menjadi masa lalu.</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "Satu minggu, satu hari setiap kali",
  },
  {
    kicker: '2.3', title: "Garis waktuku", sub: "hal-hal menurut urutan terjadinya",
    body: `
      <p class="lede"><b>Garis waktu</b> mengurutkan hal-hal dari yang pertama sampai yang terakhir.</p>
      <p>Ini garis waktu seorang anak, dari lahir sampai usia ${M.AGE3} tahun:</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "Saat lahir" : `Usia ${a}`}:</b> ${t}.</li>`).join('')}</ul>
      <p>Hal-hal di sebelah kiri terjadi lebih dulu.</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `Lahir sampai usia ${M.AGE3}`,
  },
  {
    kicker: '2.4', title: "Dulu dan sekarang", sub: "bagaimana kehidupan sehari-hari berubah",
    body: `
      <p class="lede">Dahulu kala, orang membutuhkan hal yang sama dengan yang kita butuhkan. Mereka memenuhinya dengan cara lain.</p>
      <table class="data"><tr><th>untuk punya</th><th>dahulu kala</th><th>sekarang</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Ada yang berubah. Ada yang tetap sama: keluarga masih makan bersama dan bercerita.</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "Dahulu kala dan sekarang",
  },
  {
    kicker: '2.5', title: "Petunjuk dari masa lalu", sub: "bagaimana kita mengetahui masa lampau",
    body: `
      <p class="lede">Kita belajar tentang masa lalu dari <b>petunjuk</b>.</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>Lihatlah dengan teliti. Tanyakan: Siapa yang membuatnya? Kapan? Apa yang diceritakannya kepadaku?</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "Empat petunjuk",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "Orang tertua dalam keluarga ini.", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "Putri Nenek, dan ibuku.", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "Yang termuda: aku.", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "Generasi tertua.", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "Generasi orang tuaku.", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "Generasi termuda: aku dan adikku.", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "Setiap garis menghubungkan orang tua dengan anak.", facts: s => [["generasi yang ditampilkan", `${M.gen1(s.c)}`]] },
  week2: { text: "Satu minggu punya 7 hari.", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "Hari ini adalah masa kini.", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "Kehidupan seorang anak, berurutan.", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "Setiap titik adalah sesuatu yang terjadi.", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "Penanda menunjukkan usia sampai saat ini.", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "Dahulu kala.", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "Sekarang.", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "Kebutuhan yang sama, dulu dan sekarang.", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "Petunjuk membantu kita belajar tentang masa lampau.", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "Setiap petunjuk menceritakan bagian cerita yang berbeda.", facts: () => M.CLUES5.map(([k]) => [k, "sebuah petunjuk"]) },
  glass5: { text: "Perhatikan setiap petunjuk dengan teliti.", facts: s => [["sedang melihat", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs
