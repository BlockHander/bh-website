// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Kata yang sering muncul dan kelancaran membaca", sub: "kata yang kamu hafal, dan membaca dengan lancar",
    body: `
      <p class="lede">Ada kata yang muncul lagi dan lagi.</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} dan ${q(M.CARDS0[4])} ada di hampir setiap buku.</p>
      <p>Hafalkan kata-kata itu. Lalu kamu bisa membacanya sekilas, tanpa mengeja bunyinya.</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "Kartu kata",
  },
  {
    kicker: "3.1 · Taman Kanak-kanak", title: "Kata hafalan", sub: "temukan dengan cepat",
    body: `
      <p class="lede">${q(M.TARGET1)} adalah kata yang paling sering kita lihat.</p>
      <p>Lihat kalimat ini: <b>${M.WORDS1.join(' ')}</b></p>
      <p>${q(M.TARGET1)} ada di dalamnya ${M.COUNT1} kali. Yang pertama diawali huruf T besar. Kata itu tetap sama.</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `Mencari ${q(M.TARGET1)}`,
  },
  {
    kicker: "3.2 · Kelas 1 dan 2", title: "Kata yang sulit", sub: "hafalkan satu bagiannya",
    body: `
      <p class="lede">Kebanyakan kata berbunyi seperti hurufnya. Ada beberapa yang punya bagian sulit.</p>
      <ul class="rules">${M.HEART2.map(h => `<li>Pada <b>${h.w}</b>, ${h.pieces[h.odd]} berbunyi /${h.says}/.</li>`).join('')}</ul>
      <p>Eja bunyi bagian kata yang lain. Hafalkan bagian yang merah.</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "Bagian yang sulit",
  },
  {
    kicker: "3.3 · Kelas 1 dan 2", title: "Membaca dengan lancar", sub: "kata dalam kelompok",
    body: `
      <p class="lede">Membaca yang bagus terdengar seperti berbicara.</p>
      <p>Jangan berhenti setelah setiap kata. Bacalah kata-kata yang serasi sebagai satu kelompok.</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>Itu ${M.PHR3.length} kelompok, bukan ${M.PHR3.flat().length} kali berhenti.</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "Kata dalam kelompok",
  },
  {
    kicker: "3.4 · Kelas 1 dan 2", title: "Membaca dengan perasaan", sub: "tanda akhir memberi tahu suaramu",
    body: `
      <p class="lede">Lihat tanda di akhir kalimat. Tanda itu memberi tahu suaramu apa yang harus dilakukan.</p>
      <ul class="rules">
        <li><b>Titik</b> (.): suaramu turun dan berhenti.</li>
        <li><b>Tanda tanya</b> (?): suaramu naik.</li>
        <li><b>Tanda seru</b> (!): ucapkan dengan kuat.</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "Tiga tanda akhir",
  },
  {
    kicker: "3.5 · Kelas 1 dan 2", title: "Periksa dan perbaiki", sub: "apakah masuk akal?",
    body: `
      <p class="lede">Pembaca yang baik memeriksa. Apakah masuk akal?</p>
      <p>Di sini seorang pembaca mengatakan “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}.” Itu tidak masuk akal.</p>
      <p>Jadi pembaca berhenti, melihat kata itu lagi, dan membaca ulang: <b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "Membaca ulang untuk memperbaiki sebuah kata",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "Kata yang dihafal.", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "Kata yang sedang dibaca sekarang.", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "Sebuah kalimat dengan kata hafalan di dalamnya.", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "Kata yang sedang kita baca sekarang.", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `Setiap ${q(M.TARGET1)} yang kita temukan.`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}: ${h.pieces[h.odd]} adalah bagian yang sulit.`, facts: () => [['sounds', `${h.pieces.length}`], ["bagian yang sulit", `${h.pieces[h.odd]} berbunyi /${h.says}/`]] }]]),
  words3: { text: "Kata-kata dalam kalimat itu.", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "Sekelompok kata yang dibaca bersama.", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["tanda akhir", t.end]] }],
    [`voice4${r}`, { text: `Suara ${t.voice}.`, facts: () => [["tanda akhir", t.end]] }]]),
  sent5: { text: "Kalimat yang akan dibaca.", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} tidak masuk akal. ${q(M.RIGHT5)} masuk akal.`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "Di mana pembaca berada.", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};
