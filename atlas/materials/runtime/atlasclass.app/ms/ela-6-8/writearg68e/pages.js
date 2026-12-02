// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Menulis hujah", sub: "satu dakwaan, sokongannya, dan pihak lain",
    body: `
      <p class="lede">Dalam bab 5 anda menguji hujah orang lain. Kini anda membina satu.</p>
      <p>Esei hujah menyatakan <b>dakwaan</b>, menyokongnya dengan <b>sebab</b> dan <b>bukti</b>, menjawab pihak lain, dan berakhir dengan mengingatkan pembaca mengapa dakwaan itu penting. Bab ini menulis satu, tentang soalan yang setiap pelajar ada pendapat: bilakah sekolah patut bermula?</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Satu topik, disempitkan kepada satu dakwaan",
  },
  {
    kicker: "6.1 · Gred 6", title: "Dakwaan yang boleh anda hujahkan", sub: "daripada topik kepada tesis",
    body: `
      <p class="lede">Dakwaan yang kukuh <b>boleh dihujahkan</b> (seseorang boleh tidak bersetuju), <b>khusus</b>, dan disertai <b>sebab</b>.</p>
      <p>Mulakan dengan satu topik dan sempitkannya: ${M.FUNNEL.slice(0, 3).join(' → ')} → satu dakwaan:</p>
      ${q(M.CLAIM)}
      <p>Sesetengah ayat kelihatan seperti dakwaan tetapi bukan. ${M.TESTS.map(t => `“${t.not}” ialah ${t.why}.`).join(' ')}</p>
      <p>Dakwaan anda biasanya diletakkan pada penghujung pengenalan anda, selepas satu atau dua ayat yang menunjukkan kepada pembaca mengapa soalan itu penting.</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Menyempit kepada satu dakwaan",
  },
  {
    kicker: "6.2 · Gred 6", title: "Perenggan isi", sub: "isi, bukti, dan penerangan",
    body: `
      <p class="lede">Setiap perenggan isi membuktikan satu sebab. Satu corak yang boleh dipercayai: buat satu <b>isi</b>, beri <b>bukti</b>, kemudian <b>terangkan</b> bagaimana bukti itu membuktikan isi tersebut.</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>Penerangan ialah bahagian yang paling kerap ditinggalkan oleh penulis, dan ia paling penting: bukti tidak bercakap sendiri. Nyatakan apa yang ditunjukkannya dan bagaimana ia berkaitan dengan dakwaan anda. Kreditkan sumber anda (“The American Academy of Pediatrics recommended…”) supaya pembaca boleh mempercayainya.</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "Isi, bukti, penerangan",
  },
  {
    kicker: "6.3 · Gred 7", title: "Dakwaan balas dan sanggahan", sub: "menjawab pihak lain",
    body: `
      <p class="lede"><b>Dakwaan balas</b> ialah isi terkuat di pihak lain. <b>Sanggahan</b> menjawabnya.</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>Menamakan pihak lain tidak melemahkan hujah anda; ia menguatkannya. Ia menunjukkan anda telah memikirkan soalan itu dengan teliti, dan ia menjawab keraguan pembaca sebelum ia menjadi keras. Nyatakan dakwaan balas dengan adil, kemudian tunjukkan mengapa dakwaan anda masih benar.</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "Satu tolakan, dan satu tolakan balas",
  },
  {
    kicker: "6.4 · Gred 6", title: "Peralihan", sub: "perkataan yang menyambung bahagian",
    body: `
      <p class="lede"><b>Kata peralihan</b> menunjukkan bagaimana setiap bahagian esei berhubung dengan bahagian seterusnya.</p>
      <table class="data"><tr><th>kata peralihan</th><th>ia menandakan</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>Tanpanya, esei dibaca seperti senarai fikiran yang berasingan. Dengannya, pembaca sentiasa tahu ke mana hujah itu menuju. Pilih kata peralihan yang menamakan hubungan sebenar: <i>however</i> untuk pertentangan, <i>as a result</i> untuk kesan, <i>for example</i> untuk contoh.</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "Enam bahagian, lima sambungan",
  },
  {
    kicker: "6.5 · Gred 7", title: "Gaya formal dan kesimpulan", sub: "kedengaran seperti seseorang yang patut diambil serius",
    body: `
      <p class="lede">Hujah menggunakan <b>gaya formal</b>: tiada slanga, perkataan yang tepat, nada yang tenang, dan tiada “you know what I mean.”</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p><b>Kesimpulan</b> mengikut daripada hujah. Nyatakan semula dakwaan dengan perkataan baharu, ringkaskan sebab-sebabnya, dan tinggalkan pembaca dengan sebab ia penting: “A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "Daripada tidak formal kepada formal",
  },
];

export const PLATES = {
  topics: { text: "Topik, disempitkan langkah demi langkah.", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "Dakwaan: boleh dihujahkan, khusus, dengan satu sebab.", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "Idea penulis, menyempit semasa ia jatuh.", facts: s => [['step', `${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} daripada 4`]] },
  paragraph: { text: "Satu perenggan isi dalam tiga bahagian.", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "Bahagian yang sedang ditulis sekarang.", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "Penerangan mengaitkan semula bukti dengan isi.", facts: () => [] },
  own: { text: "Dakwaan anda, mempertahankan pendiriannya.", facts: () => [] },
  counterclaim: { text: "Dakwaan balas: isi terkuat pihak lain.", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "Sanggahan: jawapan anda kepada dakwaan balas.", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "Bahagian esei hujah, mengikut turutan.", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "Kata peralihan yang menyambung setiap bahagian dengan yang seterusnya.", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "Idea yang sama, daripada tidak formal kepada formal.", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "Ayat anda, mendaki kepada gaya formal.", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};
