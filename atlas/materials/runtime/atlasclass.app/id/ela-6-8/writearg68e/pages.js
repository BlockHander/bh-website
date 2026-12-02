// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Menulis argumen", sub: "sebuah klaim, dukungannya, dan pihak lain",
    body: `
      <p class="lede">Di bab 5 kamu menguji argumen orang lain. Sekarang kamu membangunnya sendiri.</p>
      <p>Esai argumen menyatakan <b>klaim</b>, mendukungnya dengan <b>alasan</b> dan <b>bukti</b>, menjawab pihak lain, dan ditutup dengan mengingatkan pembaca mengapa klaim itu penting. Bab ini menulis satu esai, tentang pertanyaan yang pendapatnya dimiliki setiap siswa: kapan sekolah sebaiknya dimulai?</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Sebuah topik, dipersempit menjadi klaim",
  },
  {
    kicker: "6.1 · Kelas 6", title: "Klaim yang bisa diperdebatkan", sub: "dari topik ke tesis",
    body: `
      <p class="lede">Klaim yang kuat itu <b>dapat diperdebatkan</b> (ada yang bisa tidak setuju), <b>spesifik</b>, dan disertai <b>alasan</b>.</p>
      <p>Mulailah dengan sebuah topik dan persempit: ${M.FUNNEL.slice(0, 3).join(' → ')} → sebuah klaim:</p>
      ${q(M.CLAIM)}
      <p>Ada kalimat yang tampak seperti klaim tetapi bukan. ${M.TESTS.map(t => `“${t.not}” adalah ${t.why}.`).join(' ')}</p>
      <p>Klaimmu biasanya diletakkan di akhir pendahuluan, setelah satu atau dua kalimat yang menunjukkan kepada pembaca mengapa pertanyaan itu penting.</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Mempersempit menjadi klaim",
  },
  {
    kicker: "6.2 · Kelas 6", title: "Paragraf isi", sub: "butir, bukti, dan penjelasan",
    body: `
      <p class="lede">Setiap paragraf isi membuktikan satu alasan. Pola yang andal: buat <b>butir</b>, berikan <b>bukti</b>, lalu <b>jelaskan</b> bagaimana bukti itu membuktikan butirnya.</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>Penjelasan adalah bagian yang paling sering dilewatkan penulis, padahal paling penting: bukti tidak berbicara sendiri. Katakan apa yang ditunjukkannya dan bagaimana hubungannya dengan klaimmu. Sebutkan sumbermu (“The American Academy of Pediatrics recommended…”) agar pembaca bisa memercayainya.</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "Butir, bukti, penjelasan",
  },
  {
    kicker: "6.3 · Kelas 7", title: "Klaim tandingan dan sanggahan", sub: "menjawab pihak lain",
    body: `
      <p class="lede"><b>Klaim tandingan</b> adalah butir terkuat dari pihak lain. <b>Sanggahan</b> menjawabnya.</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>Menyebut pihak lain tidak melemahkan argumenmu; justru menguatkannya. Itu menunjukkan kamu sudah memikirkan pertanyaan itu dengan matang, dan menjawab keraguan pembaca sebelum menjadi keras. Nyatakan klaim tandingan dengan adil, lalu tunjukkan mengapa klaimmu tetap berlaku.</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "Satu dorongan, dan dorongan balik",
  },
  {
    kicker: "6.4 · Kelas 6", title: "Transisi", sub: "kata yang menghubungkan bagian-bagian",
    body: `
      <p class="lede"><b>Transisi</b> menunjukkan bagaimana setiap bagian esai terhubung ke bagian berikutnya.</p>
      <table class="data"><tr><th>transisi</th><th>menandakan</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>Tanpa transisi, esai terbaca seperti daftar pikiran yang terpisah. Dengan transisi, pembaca selalu tahu ke mana argumen bergerak. Pilih transisi yang menyebut hubungan sebenarnya: <i>however</i> (namun) untuk pertentangan, <i>as a result</i> (akibatnya) untuk akibat, <i>for example</i> (misalnya) untuk contoh.</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "Enam bagian, lima sambungan",
  },
  {
    kicker: "6.5 · Kelas 7", title: "Gaya formal dan kesimpulan", sub: "terdengar seperti orang yang patut dianggap serius",
    body: `
      <p class="lede">Argumen memakai <b>gaya formal</b>: tanpa bahasa gaul, kata yang tepat, nada yang tenang, dan tanpa “you know what I mean.”</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p><b>Kesimpulan</b> mengikuti dari argumen. Nyatakan ulang klaim dengan kata-kata baru, rangkum alasan-alasannya, dan tinggalkan pembaca dengan alasan mengapa hal itu penting: “A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "Dari santai ke formal",
  },
];

export const PLATES = {
  topics: { text: "Topik, dipersempit langkah demi langkah.", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "Klaim: dapat diperdebatkan, spesifik, disertai alasan.", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "Gagasan penulis, menyempit saat jatuh.", facts: s => [['step', `${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} dari 4`]] },
  paragraph: { text: "Paragraf isi dalam tiga bagian.", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "Bagian yang sedang ditulis sekarang.", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "Penjelasan mengaitkan bukti kembali ke butirnya.", facts: () => [] },
  own: { text: "Klaimmu, mempertahankan posisinya.", facts: () => [] },
  counterclaim: { text: "Klaim tandingan: butir terkuat dari pihak lain.", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "Sanggahan: jawabanmu atas klaim tandingan.", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "Bagian-bagian esai argumen, berurutan.", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "Transisi yang menyambung tiap bagian ke bagian berikutnya.", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "Gagasan yang sama, dari santai ke formal.", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "Kalimatmu, naik menuju gaya formal.", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};
