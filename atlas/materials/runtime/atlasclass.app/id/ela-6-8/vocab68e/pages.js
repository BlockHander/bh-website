// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "Bab 9", title: "Kosakata", sub: "mencari tahu arti kata",
    body: `
      <p class="lede">Pembaca yang kuat tidak mengetahui setiap kata. Mereka tahu cara mencari tahu kata-kata yang belum mereka kenal.</p>
      <p>Tiga alat melakukan sebagian besar pekerjaan: <b>konteks</b> di sekitar sebuah kata, <b>bagian-bagian</b> pembentuknya, dan <b>hubungannya</b> dengan kata-kata yang sudah kamu kenal. Gambar ini dimulai dengan konteks:</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Petunjuk terbang ke kata yang belum diketahui",
  },
  {
    kicker: "9.1 · Kelas 6", title: "Petunjuk konteks", sub: "kata-kata di sekitar sebuah kata",
    body: `
      <p class="lede"><b>Petunjuk konteks</b> adalah isyarat pada kata atau kalimat di dekatnya yang membantumu menebak arti sebuah kata.</p>
      <p>Pada gambar, “no rain had fallen for a year” memberitahumu bahwa <i>arid</i> berarti ${C.meaning}. Petunjuk ada beberapa macam:</p>
      <table class="data"><tr><th>petunjuk</th><th>contoh</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>Kata penanda membantu: <i>or, that is, such as, for example, unlike, but</i> (atau, yaitu, seperti, misalnya, tidak seperti, tetapi). Setelah menebak, ujilah: gantikan kata itu dengan artimu dan lihat apakah kalimatnya masih masuk akal.</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "Tiga petunjuk, satu arti",
  },
  {
    kicker: "9.2 · Kelas 6", title: "Akar dan imbuhan", sub: "bagian-bagian pembentuk kata",
    body: `
      <p class="lede">Banyak kata bahasa Inggris tersusun dari bagian-bagian Yunani dan Latin. <b>Akar</b> membawa makna inti; <b>awalan</b> di depannya dan <b>akhiran</b> di belakangnya mengubah makna itu.</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>Setelah mengenal satu bagian, kamu bisa membuka setiap kata yang memakainya: <i>vis</i> ada di <i>vision</i>, <i>visible</i>, dan <i>visitor</i>; <i>tele</i> ada di <i>television</i> dan <i>telescope</i>.</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "Sebuah kata menyatu",
  },
  {
    kicker: "9.3 · Kelas 7", title: "Keluarga kata", sub: "satu akar, banyak kata",
    body: `
      <p class="lede">Kata-kata yang memiliki akar yang sama membentuk <b>keluarga kata</b>. Mengetahui akarnya memberimu awal yang baik untuk semuanya.</p>
      <p>Akar Latin <i>${M.ROOT.root}</i> berarti “${M.ROOT.means}.” ${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}.</p>
      <p>Kamus menguatkan sebuah tebakan: kamus memberi arti yang tepat, jenis katanya, dan sering asal kata itu (<b>etimologi</b>-nya). Pakai akar untuk menebak, lalu kamus untuk memeriksa.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "Keluarga port",
  },
  {
    kicker: "9.4 · Kelas 7", title: "Nuansa makna", sub: "kata mirip, kekuatan berbeda",
    body: `
      <p class="lede">Kata-kata dengan <b>denotasi</b> (arti dalam kamus) yang mirip dapat berbeda dalam kekuatan dan rasa.</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}: semuanya menyebut perasaan yang baik, dari ringan sampai meluap-luap. Mengatakan kamu “ecstatic” tentang sebuah roti lapis terdengar konyol; mengatakan kamu “content” setelah memenangi kejuaraan terdengar terlalu tenang.</p>
      <p>Pilih kata yang kekuatannya cocok dengan maksudmu. Hal yang sama berlaku untuk perasaan: <i>thrifty</i> memuji seseorang karena berhemat; <i>stingy</i> mengkritiknya karena hal itu.</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "Dari lemah ke kuat",
  },
  {
    kicker: "9.5 · Kelas 8", title: "Analogi", sub: "hubungan antarkata",
    body: `
      <p class="lede"><b>Analogi</b> membandingkan dua pasang kata yang berhubungan dengan cara yang sama. Baca “A : B :: C : D” sebagai “A is to B as C is to D” (A terhadap B seperti C terhadap D).</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>Untuk menyelesaikannya, nyatakan hubungan pasangan pertama sebagai kalimat (“a nest is where a bird lives”), lalu cari pasangan yang cocok dengan kalimat yang sama (“a hive is where a bee lives”). Hubungan yang umum: bagian dan keseluruhan, lawan kata, persamaan kata, sebab dan akibat, alat dan kegunaannya.</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "Satu hubungan, dua pasangan",
  },
];

export const PLATES = {
  sentence: { text: "Kalimat di sekitar kata yang belum diketahui.", facts: () => [] },
  clues: { text: "Petunjuk konteks: “no rain had fallen.”", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "Kata yang belum diketahui.", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "Bagian lain kata itu: awalan, akhiran, akar kedua.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "Akar: inti makna kata.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `Akar “${M.ROOT.root}”: ${M.ROOT.means}.`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "Kata-kata yang dibangun dari akar itu.", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "Kata yang sedang dibaca.", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "Empat kata untuk perasaan yang baik, dari yang terlemah sampai yang terkuat.", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "Kata yang dipilih untuk kalimat itu.", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "Pasangan pertama: menentukan hubungannya.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "Pasangan kedua: harus memiliki hubungan yang sama.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "Hubungan yang dimiliki kedua pasangan.", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};
