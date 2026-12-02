// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Kajian perkataan", sub: "awalan, akhiran, akar dan perkataan panjang",
    body: `
      <p class="lede">Banyak perkataan panjang dibina daripada bahagian yang lebih kecil. Jika anda tahu bahagian-bahagiannya, anda selalunya dapat memahami perkataan itu.</p>
      <p>Dalam rajah, awalan <b>${B.pre}</b> dan akhiran <b>${B.suf}</b> meluncur ke atas kata dasar <b>${B.root}</b>. Bersama-sama, ia membentuk <b>${B.word}</b>: ${B.means}.</p>
      <p>Bab ini menunjukkan bahagian-bahagian perkataan, cara memecahkan perkataan panjang kepada suku kata, dan cara perkataan di sekeliling perkataan baharu membantu anda memahaminya.</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "Satu perkataan yang dibina daripada tiga bahagian",
  },
  {
    kicker: "1.1 · Gred 3", title: "Awalan", sub: "bahagian yang ditambah di hadapan sesuatu perkataan",
    body: `
      <p class="lede"><b>Awalan</b> ialah bahagian perkataan yang ditambah pada permulaan kata dasar. Ia mengubah makna perkataan itu.</p>
      <p>Kata dasar ialah perkataan yang berdiri sendiri, seperti <b>heat</b>. Tambah <b>pre</b>, yang bermaksud “before” (sebelum), dan anda mendapat <b>preheat</b>: memanaskan sebelum.</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>Untuk membaca perkataan baharu yang mempunyai awalan, tutup awalannya, baca kata dasarnya, kemudian letakkan makna awalan itu di hadapannya.</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "Awalan bercantum dengan kata dasar",
  },
  {
    kicker: "1.2 · Gred 3", title: "Akhiran", sub: "bahagian yang ditambah di hujung sesuatu perkataan",
    body: `
      <p class="lede"><b>Akhiran</b> ialah bahagian perkataan yang ditambah pada hujung kata dasar. Ia mengubah makna, dan selalunya jenis perkataan itu.</p>
      ${rows(['suffix', 'meaning', 'example', "jenis perkataan"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> dan <b>careless</b> berkongsi kata dasar yang sama tetapi bermaksud perkara yang bertentangan. Akhiranlah yang membezakannya.</p>
      <p>Awalan dan akhiran boleh dilekatkan pada perkataan yang sama: <b>agree</b>, <b>agreeable</b>, <b>disagreeable</b>.</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "Akhiran bercantum dengan kata dasar",
  },
  {
    kicker: "1.3 · Gred 4–5", title: "Akar Yunani dan Latin", sub: "satu akar, banyak perkataan",
    body: `
      <p class="lede"><b>Akar</b> ialah bahagian utama sesuatu perkataan, tetapi biasanya ia tidak boleh berdiri sendiri. Banyak akar bahasa Inggeris datang daripada bahasa Yunani dan Latin.</p>
      <p>Akar ${R.from} <b>${R.root}</b> bermaksud “${R.means}.” Ia ada dalam setiap perkataan di sekeliling pusat:</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>Lebih banyak akar untuk diketahui:</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>Apabila anda berjumpa perkataan baharu, cari akar yang anda kenal. <b>Company</b> dan <b>companion</b> berkongsi satu akar, jadi mengetahui satu membantu dengan yang lain.</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "Akar graph dan perkataannya",
  },
  {
    kicker: "1.4 · Gred 3–4", title: "Suku kata dalam perkataan panjang", sub: "pecahkannya kepada bahagian yang boleh anda sebut",
    body: `
      <p class="lede"><b>Suku kata</b> ialah bahagian perkataan yang mempunyai satu bunyi vokal. Pecahkan perkataan panjang kepada suku kata dan baca satu bahagian pada satu masa.</p>
      <p>Dalam rajah, setiap perkataan terpecah, dan satu titik merah naik di atas setiap suku kata untuk bunyi vokalnya: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}.</p>
      <ul class="rules">
        <li>Tepuk perkataan itu, atau letakkan tangan di bawah dagu anda: setiap rentak ialah satu suku kata.</li>
        <li>Dua konsonan di antara vokal biasanya terpisah: <b>rab·bit</b>, <b>fan·tas·tic</b>.</li>
        <li>Suku kata <b>tertutup</b> berakhir dengan konsonan dan mempunyai vokal pendek: <b>${M.TYPES4.closed[0]}</b>. Suku kata <b>terbuka</b> berakhir dengan vokalnya dan mempunyai vokal panjang: <b>${M.TYPES4.open[0]}</b>, seperti dalam <b>ro·bot</b>.</li>
        <li>Awalan dan akhiran selalunya menjadi suku kata tersendiri: <b>re·fill</b>, <b>care·ful</b>.</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "Perkataan terpecah kepada suku kata",
  },
  {
    kicker: "1.5 · Gred 4–5", title: "Petunjuk konteks", sub: "perkataan di sekeliling perkataan yang anda tidak tahu",
    body: `
      <p class="lede"><b>Konteks</b> ialah perkataan dan ayat di sekeliling sesuatu perkataan. Ia selalunya memberi petunjuk tentang maksud perkataan baharu.</p>
      <p>“${M.CTX.words.join(' ')}” Apakah maksud <b>treacherous</b>? Kata petunjuk menunjuk kepadanya: loose rocks dan slippery ice. Jadi <b>treacherous</b> bermaksud <b>${M.CTX.means}</b>.</p>
      <p>Petunjuk datang dalam pelbagai jenis:</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>Semak tekaan anda: letakkan makna anda menggantikan perkataan itu dan baca semula ayat itu. Jika ia masuk akal, anda mungkin betul.</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "Kata petunjuk yang menunjuk kepada perkataan baharu",
  },
  {
    kicker: "1.6 · Gred 3–5", title: "Nuansa makna", sub: "perkataan yang hampir sama tetapi tidak serupa",
    body: `
      <p class="lede">Sesetengah perkataan bermaksud hampir perkara yang sama. Memilih antaranya mengubah apa yang dikatakan oleh sesuatu ayat.</p>
      <p>Empat perkataan ini menunjukkan betapa yakinnya seseorang. Ia naik daripada yang paling kurang yakin kepada yang paling yakin: <b>${M.SURE.join('</b>, <b>')}</b>.</p>
      <p>“Sam <b>wondered</b> if the dog took the sock” bermaksud dia tidak pasti sama sekali. “Sam <b>knew</b> the dog took the sock” bermaksud dia pasti.</p>
      <ul class="rules">
        <li><b>Sinonim</b> ialah perkataan yang bermaksud hampir sama: <i>${M.SIZE6[0]}</i> dan <i>${M.SIZE6[1]}</i>. Ia jarang betul-betul sama: tiny lebih kecil daripada small.</li>
        <li><b>Antonim</b> ialah perkataan yang bermaksud sebaliknya: <i>careful</i> dan <i>careless</i>.</li>
        <li><b>Homograf</b> dieja sama tetapi bermaksud perkara yang berbeza: <i>bat</i> yang terbang dan <i>bat</i> untuk besbol.</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "Dari wondered ke knew",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["kata dasar", B.root], ['suffix', B.suf]] },
  pfRows: { text: "Setiap awalan meluncur ke atas kata dasarnya dan mengubah maknanya.", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "Setiap akhiran meluncur ke hujung kata dasarnya.", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: ${R.from} bermaksud “${R.means}.”`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "Setiap perkataan pada satu jejari mempunyai akar yang sama.", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "Setiap suku kata mempunyai satu bunyi vokal: satu titik merah.", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "Perkataan merah ialah yang baharu; perkataan biru ialah petunjuk.", facts: () => [["perkataan baharu", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "Loose rocks and slippery ice: laluan itu berbahaya.", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "Setiap anak tangga menunjukkan penutur lebih yakin.", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "Perkataan yang dipilih memberitahu pembaca betapa yakinnya Sam.", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};
