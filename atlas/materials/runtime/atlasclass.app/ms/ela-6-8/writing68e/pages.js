// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Penulisan maklumat dan naratif", sub: "menerangkan dengan jelas, dan menceritakan cerita dengan baik",
    body: `
      <p class="lede">Penulisan maklumat menerangkan sesuatu topik supaya pembaca memahaminya. Penulisan naratif menceritakan sebuah cerita supaya pembaca menghayatinya.</p>
      <p>Kedua-duanya bergantung pada susunan. Esei maklumat menyusun faktanya ke dalam bahagian; cerita meletakkan peristiwanya dalam urutan dan memutuskan saat mana yang layak mendapat paling banyak perkataan. Rajah ini bermula dengan menyusun fakta tentang ${M.TOPIC.toLowerCase()} ke dalam bahagian esei.</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "Fakta ke dalam bahagian",
  },
  {
    kicker: "7.1 · Gred 6", title: "Menyusun esei maklumat", sub: "pengenalan, bahagian, kesimpulan",
    body: `
      <p class="lede">Esei maklumat memperkenalkan topiknya, mengumpulkan maklumat berkaitan ke dalam bahagian, dan berakhir dengan kesimpulan.</p>
      <p>Topik itu, ${M.TOPIC.toLowerCase()}, terbahagi kepada tiga bahagian: ${M.SECTIONS.join(', ')}. ${M.SECTIONS.map((sct, i) => `Di bawah ${sct}: ${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}.`).join(' ')}</p>
      <p>Setiap bahagian menjadi satu perenggan, dengan ayat topik yang memberitahu pembaca apa yang diliputinya. Tajuk kecil boleh membantu dalam laporan yang lebih panjang. Kesimpulan menyatukan bahagian-bahagian itu: mengapa fakta ini penting?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "Tiga bahagian",
  },
  {
    kicker: "7.2 · Gred 7", title: "Mengembangkan topik", sub: "fakta, takrif, butiran, contoh, petikan",
    body: `
      <p class="lede">Satu topik dikembangkan dengan sokongan yang <b>relevan</b> daripada pelbagai jenis.</p>
      <table class="data"><tr><th>jenis</th><th>tentang penyu laut</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p>Gunakan <b>bahasa yang tepat</b>: <i>hatchling</i>, bukan “baby turtle thing.” Takrifkan perkataan yang mungkin tidak diketahui oleh pembaca anda. Dan kekalkan gaya formal: esei maklumat menerangkan; ia tidak berbual.</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "Lima jenis sokongan",
  },
  {
    kicker: "7.3 · Gred 6", title: "Menceritakan cerita mengikut turutan", sub: "pencerita, watak, urutan",
    body: `
      <p class="lede">Naratif bermula dengan menyediakan situasi dan pencerita, kemudian bergerak melalui peristiwa dalam urutan yang jelas.</p>
      <p>Ceritanya: ${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}.</p>
      <p>Pencerita ialah ${M.NARRATOR}. Setiap peristiwa membawa kepada yang seterusnya: tag menghantar Maya ke Alder Lane; nombor yang tiada menghantarnya kepada seorang jiran; jiran itu menghantarnya ke Birch Street. Cerita dengan sebab yang jelas terasa seperti menuju ke suatu tempat.</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "Lima peristiwa, mengikut turutan",
  },
  {
    kicker: "7.4 · Gred 7", title: "Kelajuan cerita, dialog dan perihalan", sub: "memperlahankan di tempat yang penting",
    body: `
      <p class="lede"><b>Kelajuan cerita</b> ialah betapa cepat sesebuah cerita bergerak. Penulis yang baik meringkaskan perkara biasa dan memperlahankan untuk saat yang penting.</p>
      <p>Pencarian itu boleh diceritakan dalam beberapa ayat. Saat di pintu layak mendapat satu halaman: ${M.SLOW.join(', ')}. <b>Perihalan</b> yang konkrit (pemandangan, bunyi, perasaan) dan <b>dialog</b> memperlahankan masa, supaya pembaca merasai saat itu seperti Maya.</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>Tanya tentang setiap babak: adakah ini saat untuk dilalui dengan pantas, atau untuk dihayati?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "Saat penting, dipanjangkan",
  },
  {
    kicker: "7.5 · Gred 8", title: "Peralihan masa, dan pengakhiran", sub: "peralihan yang menggerakkan pembaca",
    body: `
      <p class="lede">Apabila cerita melompat dalam masa atau tempat, satu <b>peralihan</b> memberitahu pembaca. Lompatan ke belakang ialah <b>imbas kembali</b>.</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” menjatuhkan pembaca ke masa lalu; “Now” membawa mereka kembali. Imbas kembali itu menerangkan mengapa anjing yang hilang itu begitu penting kepada Maya: dia sendiri pernah kehilangan haiwan peliharaan.</p>
      <p><b>Kesimpulan</b> sesebuah naratif merenungkan apa yang berlaku. Bukan sekadar “and then I went home,” tetapi apa yang difahami Maya: “I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "Ke masa lalu dan kembali",
  },
];

export const PLATES = {
  topic: { text: "Topik esei.", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "Bahagian: satu untuk setiap bahagian topik.", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "Fakta, masing-masing diletakkan dalam bahagiannya.", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "Topik, di tengah sokongannya.", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "Lima jenis sokongan.", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "Sokongan yang sedang ditambah sekarang.", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "Peristiwa cerita, mengikut turutan.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Setiap peristiwa, membawa kepada yang seterusnya.", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "Maya, pencerita.", facts: () => [["sudut pandangan", M.NARRATOR]] },
  summarized: { text: "Peristiwa yang diceritakan dengan cepat, secara ringkasan.", facts: () => [] },
  moment: { text: "Saat penting, diperlahankan.", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "Masa kini cerita.", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "Masa lalu: satu imbas kembali.", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "Peralihan yang membawa pembaca antara masa.", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "Di mana cerita berada, dari saat ke saat.", facts: s => [["kini dalam", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};
