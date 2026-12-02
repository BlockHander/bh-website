// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper,” fabel karya Aesop, diceritakan ulang untuk Atlas");

export const PAGES = [
  {
    kicker: "Bab 2", title: "Membaca cerita", sub: "tokoh, alur, tema, dan sudut pandang",
    body: `
      <p class="lede">Sebuah cerita punya tokoh, masalah, dan peristiwa yang menanjak sampai titik balik. Di bawah semuanya ada pesan tentang kehidupan: tema.</p>
      ${FABLE}
      <p>Gambar ini adalah <b>alur</b> cerita tersebut, digambar sebagai gunung. Setiap balok adalah satu bagian, dan semakin tinggi balok, semakin tegang ceritanya di bagian itu.</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "Gunung cerita",
  },
  {
    kicker: "2.1 · Kelas 3–5", title: "Tokoh", sub: "apa yang mereka lakukan dan katakan menunjukkan siapa mereka",
    body: `
      <p class="lede"><b>Watak</b> seorang tokoh adalah bagaimana dia di dalam: pemberani, egois, ingin tahu. Penulis jarang memberi tahu kamu. Mereka menunjukkannya.</p>
      <p>Perhatikan tiga jenis bukti: apa yang <b>dilakukan</b> tokoh, apa yang <b>dikatakannya</b>, dan apa yang <b>dipikirkan atau dirasakannya</b>.</p>
      ${rows(['evidence', "dari cerita"], M.TRAIT.evidence)}
      <p>Ketiganya mengarah ke hal yang sama: Ant itu <b>${M.TRAIT.trait}</b>. Grasshopper ${M.OTHER.evidence[0]} dan bertanya, ${M.OTHER.evidence[1]} Dia itu <b>${M.OTHER.trait}</b>.</p>
      <p>Lalu tanyakan <b>mengapa</b> tokoh bertindak (motifnya) dan bagaimana tindakannya menggerakkan cerita. Pilihan Grasshopper untuk bernyanyi sepanjang musim panas membuatnya kelaparan di musim dingin.</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "Bukti membangun seorang tokoh",
  },
  {
    kicker: "2.2 · Kelas 3–5", title: "Alur", sub: "bagaimana peristiwa-peristiwa berkembang",
    body: `
      <p class="lede"><b>Alur</b> adalah rangkaian peristiwa dalam sebuah cerita. Setiap peristiwa mengarah ke peristiwa berikutnya.</p>
      ${rows(['part', "dalam fabel"], M.PLOT.map(([a, b]) => [a, b]))}
      <p><b>Klimaks</b> adalah titik balik, saat ketegangan paling tinggi. Di sini klimaksnya adalah musim dingin, ketika Grasshopper tidak punya apa-apa untuk dimakan. Setelah itu, cerita mereda menuju <b>penyelesaian</b>, ketika masalah diselesaikan.</p>
      <p>Cerita yang lebih panjang dibagi menjadi <b>bab</b>. Setiap bab dibangun di atas bab-bab sebelumnya, seperti setiap balok dibangun di atas balok sebelumnya.</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "Alur, bagian demi bagian",
  },
  {
    kicker: "2.3 · Kelas 3–5", title: "Tema dan ringkasan", sub: "pelajaran di balik peristiwa-peristiwa",
    body: `
      <p class="lede"><b>Tema</b> adalah pesan tentang kehidupan yang diajarkan sebuah cerita. <b>Topik</b> hanyalah tentang apa cerita itu.</p>
      <p>Topik di sini adalah ${M.TOPIC}. Tema adalah satu kalimat utuh: <b>${M.THEME}</b></p>
      <p>Untuk menemukan tema, lihat detail-detail pentingnya dan tanyakan pelajaran apa yang dihasilkan bersama. Pada gambar, tiga detail menopang tema seperti tiang:</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p><b>Ringkasan</b> menceritakan peristiwa terpenting dalam beberapa kalimat, berurutan, dengan kata-katamu sendiri, tanpa opinimu:</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "Tema yang ditopang oleh detail",
  },
  {
    kicker: "2.4 · Kelas 3–5", title: "Sudut pandang", sub: "siapa yang menceritakan kisah",
    body: `
      <p class="lede"><b>Narator</b> adalah suara yang menceritakan kisah. <b>Sudut pandang</b> narator membentuk apa yang kamu ketahui.</p>
      <ul class="rules">
        <li><b>Orang pertama</b>: narator adalah tokoh dalam cerita dan berkata <i>I</i> dan <i>me</i>. Kamu hanya tahu apa yang diketahui dan dirasakan tokoh itu.</li>
        <li><b>Orang ketiga</b>: narator berada di luar cerita dan berkata <i>he</i>, <i>she</i>, dan <i>they</i>. Narator bisa menunjukkan banyak tokoh.</li>
      </ul>
      ${story([M.THIRD], "orang ketiga")}
      ${story([M.FIRST], "saat yang sama dalam orang pertama, diceritakan oleh Grasshopper (ditulis untuk Atlas)")}
      <p>Karena Grasshopper yang bercerita, pilihannya terdengar masuk akal. Itulah sebabnya pembaca harus bertanya: ini sudut pandang siapa? Sudut pandangmu sendiri mungkin berbeda dari sudut pandang narator atau tokoh.</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "Narator di luar, lalu di dalam",
  },
  {
    kicker: "2.5 · Kelas 3–5", title: "Inferensi dan bukti", sub: "membaca yang tersirat",
    body: `
      <p class="lede"><b>Inferensi</b> adalah tebakan cerdas. Kamu membuatnya dari petunjuk dalam teks ditambah apa yang sudah kamu ketahui.</p>
      ${story([M.INFER.text], "ditulis untuk Atlas")}
      <p>Teks tidak pernah mengatakan anjing itu hilang. Tetapi petunjuknya (${M.INFER.clues.join(', ')}) ditambah apa yang kamu ketahui (${M.INFER.know}) menghasilkan: <b>${M.INFER.then}</b></p>
      <p>Ketika menjawab pertanyaan tentang sebuah cerita, dukunglah jawabanmu. <b>Kutip</b> kata-kata persisnya di dalam tanda kutip, atau tunjuk detailnya, dan jelaskan bagaimana itu mendukung jawabanmu.</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "Petunjuk ditambah apa yang kamu ketahui",
  },
  {
    kicker: "2.6 · Kelas 3–5", title: "Membandingkan cerita", sub: "persamaan dan perbedaan",
    body: `
      <p class="lede">Dua cerita yang sangat berbeda bisa punya tema yang sama. Membandingkannya menunjukkan apa yang dilakukan masing-masing dengan caranya sendiri.</p>
      ${story(M.SNOW, "“The Snow Day Plan,” ditulis untuk Atlas")}
      <p>Gambar ini memilah dua cerita dalam diagram Venn. Bagian yang beririsan memuat apa yang sama-sama dimiliki keduanya.</p>
      ${rows(['', "fabel", "The Snow Day Plan"], [['characters', "Ant dan Grasshopper", "Ava dan Max"], ['setting', "sebuah ladang, dari musim panas sampai musim dingin", "sebuah rumah, pada satu malam yang berbadai"], ["jenis cerita", "fabel (hewan yang bisa bicara)", "fiksi realistis"], ['theme', M.THEME, M.THEME]])}
      <p>Bandingkan cerita lewat tokoh, latar, alur, dan temanya. Fabel, mitos, dan cerita rakyat dari banyak budaya sering mengajarkan pelajaran yang sama.</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "Dua cerita, satu tema",
  },
];

export const PLATES = {
  mtEvents: { text: "Setiap balok adalah satu bagian alur; tingginya menunjukkan seberapa tegang cerita di bagian itu.", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "Titik balik: balok yang paling tinggi.", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "Pembaca bergerak melalui peristiwa-peristiwa secara berurutan.", facts: s => [["sekarang di", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "Baris-baris cerita yang menunjukkan watak Ant.", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["ditunjukkan oleh", "tindakan dan kata-kata"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["ditunjukkan oleh", M.OTHER.evidence[0]]] },
  chEvidence: { text: "Setiap bukti membawa sebagian watak itu ke tokohnya.", facts: () => [['kinds', "melakukan, mengatakan, memikirkan, atau merasakan"]] },
  thDetails: { text: "Detail-detail penting cerita.", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "Pelajaran yang dihasilkan oleh detail-detail itu.", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "Dunia cerita dan tokoh-tokohnya.", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "Suara yang menceritakan kisah.", facts: s => [["sudut pandang", M.pov4(s.c) > 0.5 ? "orang pertama (I)" : "orang ketiga (he, she)"]] },
  inClues: { text: "Apa yang dikatakan teks kepadamu.", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "Apa yang sudah kamu ketahui dari kehidupan.", facts: () => [["yang aku tahu", M.INFER.know]] },
  inInference: { text: "Petunjuk ditambah apa yang kamu ketahui.", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "Fabelnya.", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "Cerita realistisnya.", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "Apa yang sama-sama dimiliki kedua cerita.", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};
