// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Menulis opini", sub: "opini, alasan, dan fakta",
    body: `
      <p class="lede">Dalam tulisan <b>opini</b> kamu menyampaikan apa yang kamu pikirkan dan berusaha membuat pembaca setuju. Tulisan opini yang baik dibangun seperti sebuah bangunan.</p>
      ${essay(M.OPINION)}
      <p>Pada gambar, fakta diletakkan lebih dulu, alasan berdiri di atas fakta, dan opini bertumpu di puncak. Kalau faktanya diambil, seluruh bangunan jadi goyah.</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "Opini yang dibangun di atas alasan",
  },
  {
    kicker: "5.1 · Kelas 3–4", title: "Fakta atau opini", sub: "apa yang bisa dicek, dan apa yang dipikirkan seseorang",
    body: `
      <p class="lede"><b>Fakta</b> bisa dibuktikan benar atau salah. <b>Opini</b> adalah apa yang dipikirkan atau dirasakan seseorang. Orang bisa berbeda pendapat tentangnya.</p>
      ${rows(['statement', "fakta atau opini"], M.SORT)}
      <p>Kata seperti <i>${M.OPINION_WORDS.join('</i>, <i>')}</i> sering menandakan sebuah opini.</p>
      <p>Tulisan opini dibuka dengan <b>pernyataan opini</b>: satu kalimat jelas yang menyatakan apa yang kamu pikirkan. “${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "Fakta dan opini, dipilah",
  },
  {
    kicker: "5.2 · Kelas 3–5", title: "Alasan dan fakta", sub: "mengapa kamu berpikir begitu, dan dari mana kamu tahu",
    body: `
      <p class="lede"><b>Alasan</b> menjelaskan <i>mengapa</i> kamu punya opini itu. Setiap alasan butuh <b>fakta dan detail</b> untuk mendukungnya.</p>
      ${rows(['reason', "fakta dan detail"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>Dua atau tiga alasan yang kuat lebih baik daripada banyak alasan yang lemah. Susun alasan dalam urutan yang masuk akal, misalnya menyimpan yang terkuat untuk yang terakhir.</p>
      <p>Fakta bisa berasal dari buku, artikel, wawancara, atau hasil pengukuranmu sendiri. (Angka-angka di sini untuk sebuah sekolah rekaan.)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "Fakta di bawah alasan",
  },
  {
    kicker: "5.3 · Kelas 3–4", title: "Pendahuluan, isi, dan penutup", sub: "bentuk sebuah esai opini",
    body: `
      <p class="lede">Esai opini punya awal, tengah, dan akhir.</p>
      ${rows(['part', "fungsinya"], M.PARTS)}
      <p><b>Pendahuluan</b> menarik perhatian pembaca dengan pikatan, lalu menyatakan opini:</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>Setiap paragraf <b>isi</b> memberikan satu alasan beserta faktanya. <b>Penutup</b> menyatakan kembali opini dengan kata-kata baru:</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "Bagian-bagiannya, berurutan",
  },
  {
    kicker: "5.4 · Kelas 3–5", title: "Kata penghubung", sub: "menyambung opini dengan alasannya",
    body: `
      <p class="lede"><b>Kata penghubung</b> menyambung opini, alasan, dan contohmu, sehingga pembaca bisa mengikuti jalan pikiranmu.</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["kata penghubung", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>Penulis kelas 3 memakai <i>because</i>, <i>therefore</i>, <i>since</i>, dan <i>for example</i>. Kelas 4 menambahkan <i>for instance</i>, <i>in order to</i>, dan <i>in addition</i>; kelas 5, <i>consequently</i> dan <i>specifically</i>.</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "Kata penghubung yang menyambung gagasan",
  },
  {
    kicker: "5.5 · Kelas 3–5", title: "Merevisi dan menyunting", sub: "membuat draf menjadi lebih baik",
    body: `
      <p class="lede">Draf pertama baru permulaan. <b>Merevisi</b> membuat gagasan lebih jelas dan lebih kuat. <b>Menyunting</b> memperbaiki kesalahan.</p>
      <p>Merevisilah dengan bertanya: Apakah opiniku jelas? Apakah setiap alasan punya fakta? Apakah aku memakai kata-kata kabur seperti <i>good</i>, <i>stuff</i>, dan <i>fun</i>?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>Lalu sunting dengan <b>CUPS</b>:</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>Bacalah tulisanmu dengan suara keras, atau bertukarlah dengan teman. Kesalahan lebih mudah didengar daripada dilihat.</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "Kalimat lemah diganti kalimat kuat",
  },
];

export const PLATES = {
  plFacts: { text: "Fakta dan detail: fondasinya.", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "Alasan-alasan, masing-masing di atas faktanya.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "Opini, bertumpu pada alasan-alasan.", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "Fakta bisa dicek; opini adalah apa yang dipikirkan seseorang.", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "Setiap pernyataan jatuh ke kotaknya.", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "Esai opini, bagian demi bagian.", facts: () => M.PARTS },
  lkIdeas: { text: "Gagasan-gagasan yang disambung oleh kata penghubung.", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "Kata penghubung.", facts: () => [['because', "memberi alasan"], ["contohnya", "memberi contoh"]] },
  rvPage: { text: "Draf pertama.", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "Kalimat yang sudah direvisi: lebih spesifik, dengan fakta.", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};
