// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Perkataan penglihatan dan kelancaran", sub: "perkataan yang anda hafal, dan membaca dengan lancar",
    body: `
      <p class="lede">Sesetengah perkataan datang berulang kali.</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} dan ${q(M.CARDS0[4])} ada dalam hampir setiap buku.</p>
      <p>Hafalkannya. Kemudian anda boleh membacanya sekilas pandang, tanpa mengeja bunyinya.</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "Kad perkataan",
  },
  {
    kicker: "3.1 · Tadika", title: "Perkataan pandang", sub: "cari dengan cepat",
    body: `
      <p class="lede">${q(M.TARGET1)} ialah perkataan yang paling banyak kita lihat.</p>
      <p>Lihat ayat ini: <b>${M.WORDS1.join(' ')}</b></p>
      <p>${q(M.TARGET1)} ada di dalamnya sebanyak ${M.COUNT1} kali. Yang pertama bermula dengan huruf besar T. Ia masih perkataan yang sama.</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `Mencari ${q(M.TARGET1)}`,
  },
  {
    kicker: "3.2 · Tahun 1 dan 2", title: "Perkataan yang rumit", sub: "hafal satu bahagian",
    body: `
      <p class="lede">Kebanyakan perkataan menyebut apa yang disebut oleh hurufnya. Beberapa perkataan ada bahagian yang rumit.</p>
      <ul class="rules">${M.HEART2.map(h => `<li>Dalam <b>${h.w}</b>, ${h.pieces[h.odd]} menyebut /${h.says}/.</li>`).join('')}</ul>
      <p>Eja bunyi bahagian perkataan yang lain. Hafal bahagian yang berwarna merah.</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "Bahagian yang rumit",
  },
  {
    kicker: "3.3 · Tahun 1 dan 2", title: "Membaca dengan lancar", sub: "perkataan dalam kumpulan",
    body: `
      <p class="lede">Bacaan yang baik kedengaran seperti bercakap.</p>
      <p>Jangan berhenti selepas setiap perkataan. Baca perkataan yang berpasangan sebagai satu kumpulan.</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>Itu ${M.PHR3.length} kumpulan, bukan ${M.PHR3.flat().length} perhentian.</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "Perkataan dalam kumpulan",
  },
  {
    kicker: "3.4 · Tahun 1 dan 2", title: "Membaca dengan perasaan", sub: "tanda akhir memberitahu suara anda",
    body: `
      <p class="lede">Lihat tanda di hujung. Ia memberitahu suara anda apa yang perlu dilakukan.</p>
      <ul class="rules">
        <li><b>Noktah</b> (.): suara anda turun dan berhenti.</li>
        <li><b>Tanda tanya</b> (?): suara anda naik.</li>
        <li><b>Tanda seru</b> (!): sebut dengan kuat.</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "Tiga tanda akhir",
  },
  {
    kicker: "3.5 · Tahun 1 dan 2", title: "Semak dan betulkan", sub: "adakah ia masuk akal?",
    body: `
      <p class="lede">Pembaca yang baik menyemak. Adakah ia masuk akal?</p>
      <p>Di sini seorang pembaca menyebut “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}.” Itu tidak masuk akal.</p>
      <p>Jadi pembaca itu berhenti, melihat perkataan itu sekali lagi, dan membaca semula: <b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "Membaca semula untuk membetulkan satu perkataan",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "Perkataan untuk dihafal.", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "Perkataan yang sedang dibaca sekarang.", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "Satu ayat yang ada perkataan pandang di dalamnya.", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "Perkataan yang sedang kita baca sekarang.", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `Setiap ${q(M.TARGET1)} yang kita temui.`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}: ${h.pieces[h.odd]} ialah bahagian yang rumit.`, facts: () => [['sounds', `${h.pieces.length}`], ["bahagian yang rumit", `${h.pieces[h.odd]} menyebut /${h.says}/`]] }]]),
  words3: { text: "Perkataan dalam ayat itu.", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "Satu kumpulan perkataan yang dibaca bersama.", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["tanda akhir", t.end]] }],
    [`voice4${r}`, { text: `Suara ${t.voice}.`, facts: () => [["tanda akhir", t.end]] }]]),
  sent5: { text: "Ayat untuk dibaca.", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} tidak masuk akal. ${q(M.RIGHT5)} masuk akal.`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "Tempat pembaca berada.", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};
