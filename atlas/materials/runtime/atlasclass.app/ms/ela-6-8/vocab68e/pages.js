// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "Bab 9", title: "Perbendaharaan kata", sub: "mencari makna perkataan",
    body: `
      <p class="lede">Pembaca yang baik tidak tahu setiap perkataan. Mereka tahu cara mencari makna perkataan yang tidak mereka tahu.</p>
      <p>Tiga alat melakukan kebanyakan kerja: <b>konteks</b> di sekeliling sesuatu perkataan, <b>bahagian</b> yang membinanya, dan <b>hubungannya</b> dengan perkataan yang anda sudah tahu. Rajah ini bermula dengan konteks:</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Petunjuk terbang ke satu perkataan yang tidak diketahui",
  },
  {
    kicker: "9.1 · Gred 6", title: "Petunjuk konteks", sub: "perkataan di sekeliling sesuatu perkataan",
    body: `
      <p class="lede"><b>Petunjuk konteks</b> ialah bayangan dalam perkataan atau ayat yang berdekatan yang membantu anda memahami makna sesuatu perkataan.</p>
      <p>Dalam rajah, “no rain had fallen for a year” memberitahu anda <i>arid</i> bermaksud ${C.meaning}. Petunjuk terdiri daripada beberapa jenis:</p>
      <table class="data"><tr><th>petunjuk</th><th>contoh</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>Kata isyarat membantu: <i>or, that is, such as, for example, unlike, but</i>. Selepas anda meneka, ujilah: letakkan makna anda menggantikan perkataan itu dan lihat sama ada ayat itu masih masuk akal.</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "Tiga petunjuk, satu makna",
  },
  {
    kicker: "9.2 · Gred 6", title: "Akar dan imbuhan", sub: "bahagian yang membina perkataan",
    body: `
      <p class="lede">Banyak perkataan bahasa Inggeris dibina daripada bahagian Yunani dan Latin. <b>Akar</b> membawa makna teras; <b>awalan</b> sebelumnya dan <b>akhiran</b> selepasnya mengubah makna itu.</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>Apabila anda tahu satu bahagian, anda boleh membuka kunci setiap perkataan yang menggunakannya: <i>vis</i> terdapat dalam <i>vision</i>, <i>visible</i> dan <i>visitor</i>; <i>tele</i> terdapat dalam <i>television</i> dan <i>telescope</i>.</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "Satu perkataan bercantum",
  },
  {
    kicker: "9.3 · Gred 7", title: "Keluarga perkataan", sub: "satu akar, banyak perkataan",
    body: `
      <p class="lede">Perkataan yang berkongsi akar membentuk <b>keluarga perkataan</b>. Mengetahui akar memberi anda permulaan yang baik bagi kesemuanya.</p>
      <p>Akar Latin <i>${M.ROOT.root}</i> bermaksud “${M.ROOT.means}.” ${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}.</p>
      <p>Kamus mengesahkan satu tekaan: ia memberi makna yang tepat, kelas kata, dan sering asal usul perkataan itu (<b>etimologi</b>nya). Gunakan akar untuk meneka, kemudian kamus untuk menyemak.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "Keluarga port",
  },
  {
    kicker: "9.4 · Gred 7", title: "Nuansa makna", sub: "perkataan yang hampir sama, kekuatan yang berbeza",
    body: `
      <p class="lede">Perkataan dengan <b>denotasi</b> (makna kamus) yang hampir sama boleh berbeza dari segi kekuatan dan perasaan.</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}: kesemuanya menamakan perasaan yang baik, daripada ringan hingga meluap-luap. Mengatakan anda “ecstatic” tentang sandwic bunyinya bodoh; mengatakan anda “content” selepas memenangi kejohanan bunyinya terlalu tenang.</p>
      <p>Pilih perkataan yang kekuatannya sepadan dengan maksud anda. Perkara yang sama berlaku bagi perasaan: <i>thrifty</i> memuji seseorang kerana menjimatkan wang; <i>stingy</i> mengkritiknya kerana itu.</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "Lemah ke kuat",
  },
  {
    kicker: "9.5 · Gred 8", title: "Analogi", sub: "hubungan antara perkataan",
    body: `
      <p class="lede"><b>Analogi</b> membandingkan dua pasang perkataan yang berkaitan dengan cara yang sama. Baca “A : B :: C : D” sebagai “A is to B as C is to D.”</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>Untuk menyelesaikannya, nyatakan hubungan pasangan pertama sebagai satu ayat (“a nest is where a bird lives”), kemudian cari pasangan yang sesuai dengan ayat yang sama (“a hive is where a bee lives”). Hubungan biasa: bahagian dan keseluruhan, lawan kata, sinonim, sebab dan akibat, alat dan kegunaannya.</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "Satu hubungan, dua pasangan",
  },
];

export const PLATES = {
  sentence: { text: "Ayat di sekeliling perkataan yang tidak diketahui.", facts: () => [] },
  clues: { text: "Petunjuk konteks: “no rain had fallen.”", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "Perkataan yang tidak diketahui.", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "Bahagian lain perkataan itu: awalan, akhiran, akar kedua.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "Akar: teras makna perkataan itu.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `Akar “${M.ROOT.root}”: ${M.ROOT.means}.`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "Perkataan yang dibina pada akar itu.", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "Perkataan yang sedang dibaca.", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "Empat perkataan bagi perasaan yang baik, daripada paling lemah hingga paling kuat.", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "Perkataan yang dipilih untuk ayat itu.", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "Pasangan pertama: ia menetapkan hubungan.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "Pasangan kedua: ia mesti berkongsi hubungan itu.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "Hubungan yang dikongsi oleh kedua-dua pasangan.", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};
