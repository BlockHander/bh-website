// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Penulisan pendapat", sub: "pendapat, sebab dan fakta",
    body: `
      <p class="lede">Dalam penulisan <b>pendapat</b>, anda menyatakan apa yang anda fikir dan cuba meyakinkan pembaca supaya bersetuju. Penulisan pendapat yang baik dibina seperti sebuah bangunan.</p>
      ${essay(M.OPINION)}
      <p>Dalam rajah, fakta diletakkan dahulu, sebab berdiri di atas fakta, dan pendapat berada di atas sekali. Jika fakta diambil pergi, seluruh binaan itu menjadi goyah.</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "Pendapat yang dibina di atas sebab",
  },
  {
    kicker: "5.1 · Gred 3–4", title: "Fakta atau pendapat", sub: "apa yang boleh disemak, dan apa yang difikirkan seseorang",
    body: `
      <p class="lede">Sesuatu <b>fakta</b> boleh dibuktikan benar atau salah. Sesuatu <b>pendapat</b> ialah apa yang difikirkan atau dirasakan seseorang. Orang boleh tidak bersetuju tentangnya.</p>
      ${rows(['statement', "fakta atau pendapat"], M.SORT)}
      <p>Perkataan seperti <i>${M.OPINION_WORDS.join('</i>, <i>')}</i> selalunya menandakan pendapat.</p>
      <p>Karangan pendapat bermula dengan <b>pernyataan pendapat</b>: satu ayat yang jelas yang menyatakan apa yang anda fikir. “${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "Fakta dan pendapat, telah diasingkan",
  },
  {
    kicker: "5.2 · Gred 3–5", title: "Sebab dan fakta", sub: "mengapa anda berfikir begitu, dan bagaimana anda tahu",
    body: `
      <p class="lede">Sesuatu <b>sebab</b> menerangkan <i>mengapa</i> anda berpendapat begitu. Setiap sebab memerlukan <b>fakta dan butiran</b> untuk menyokongnya.</p>
      ${rows(['reason', "fakta dan butiran"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>Dua atau tiga sebab yang kukuh lebih baik daripada banyak sebab yang lemah. Susunkannya dengan tertib, misalnya simpan yang paling kukuh untuk yang terakhir.</p>
      <p>Fakta boleh datang daripada buku, artikel, temu bual atau apa yang anda ukur sendiri. (Nombor di sini adalah untuk sebuah sekolah rekaan.)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "Fakta di bawah sebab",
  },
  {
    kicker: "5.3 · Gred 3–4", title: "Pengenalan, isi dan penutup", sub: "bentuk sebuah karangan pendapat",
    body: `
      <p class="lede">Karangan pendapat mempunyai permulaan, pertengahan dan pengakhiran.</p>
      ${rows(['part', "apa yang dilakukannya"], M.PARTS)}
      <p><b>Pengenalan</b> menarik perhatian pembaca dengan satu pembuka kata, kemudian menyatakan pendapat:</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>Setiap perenggan <b>isi</b> memberi satu sebab beserta faktanya. <b>Penutup</b> menyatakan semula pendapat itu dengan perkataan baharu:</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "Bahagian-bahagiannya, mengikut turutan",
  },
  {
    kicker: "5.4 · Gred 3–5", title: "Kata penghubung", sub: "menghubungkan pendapat dengan sebab-sebabnya",
    body: `
      <p class="lede"><b>Kata penghubung</b> menyambung pendapat, sebab dan contoh anda, supaya pembaca dapat mengikuti pemikiran anda.</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["kata penghubung", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>Penulis Gred 3 menggunakan <i>because</i>, <i>therefore</i>, <i>since</i> dan <i>for example</i>. Gred 4 menambah <i>for instance</i>, <i>in order to</i> dan <i>in addition</i>; Gred 5, <i>consequently</i> dan <i>specifically</i>.</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "Kata penghubung yang menyambung idea",
  },
  {
    kicker: "5.5 · Gred 3–5", title: "Menyemak semula dan menyunting", sub: "menjadikan draf lebih baik",
    body: `
      <p class="lede">Draf pertama hanyalah permulaan. <b>Menyemak semula</b> menjadikan idea lebih jelas dan lebih kukuh. <b>Menyunting</b> membetulkan kesilapan.</p>
      <p>Semak semula dengan bertanya: Adakah pendapat saya jelas? Adakah setiap sebab mempunyai fakta? Adakah saya menggunakan perkataan kabur seperti <i>good</i>, <i>stuff</i> dan <i>fun</i>?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>Kemudian sunting dengan <b>CUPS</b>:</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>Baca hasil kerja anda dengan kuat, atau bertukar dengan seorang rakan. Kesilapan lebih mudah didengar daripada dilihat.</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "Ayat lemah digantikan dengan ayat kukuh",
  },
];

export const PLATES = {
  plFacts: { text: "Fakta dan butiran: tapaknya.", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "Sebab-sebab itu, masing-masing di atas faktanya.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "Pendapat itu, bertumpu pada sebab-sebab itu.", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "Fakta boleh disemak; pendapat ialah apa yang difikirkan seseorang.", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "Setiap pernyataan jatuh ke dalam bekasnya.", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "Karangan pendapat, bahagian demi bahagian.", facts: () => M.PARTS },
  lkIdeas: { text: "Idea yang disambung oleh kata penghubung.", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "Kata penghubung.", facts: () => [['because', "memberi sebab"], ["contohnya", "memberi contoh"]] },
  rvPage: { text: "Draf pertama.", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "Ayat yang telah disemak semula: khusus, dengan fakta.", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};
