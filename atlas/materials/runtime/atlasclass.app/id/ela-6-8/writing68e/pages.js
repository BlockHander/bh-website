// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Menulis informasi dan narasi", sub: "menjelaskan dengan jelas, dan menceritakan kisah dengan baik",
    body: `
      <p class="lede">Tulisan informatif menjelaskan sebuah topik agar pembaca memahaminya. Tulisan naratif menceritakan sebuah kisah agar pembaca menghidupinya.</p>
      <p>Keduanya bergantung pada urutan. Esai informatif memilah faktanya ke dalam bagian-bagian; cerita menaruh peristiwanya dalam urutan dan menentukan momen mana yang pantas mendapat paling banyak kata. Gambar ini dimulai dengan memilah fakta tentang ${M.TOPIC.toLowerCase()} ke dalam bagian-bagian sebuah esai.</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "Fakta ke dalam bagian",
  },
  {
    kicker: "7.1 · Kelas 6", title: "Menyusun esai informatif", sub: "pendahuluan, bagian-bagian, kesimpulan",
    body: `
      <p class="lede">Esai informatif memperkenalkan topiknya, mengelompokkan informasi yang berkaitan ke dalam bagian-bagian, dan diakhiri dengan kesimpulan.</p>
      <p>Topik, ${M.TOPIC.toLowerCase()}, terbagi menjadi tiga bagian: ${M.SECTIONS.join(', ')}. ${M.SECTIONS.map((sct, i) => `Di bawah ${sct}: ${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}.`).join(' ')}</p>
      <p>Setiap bagian menjadi satu paragraf, dengan kalimat topik yang memberi tahu pembaca apa isinya. Judul bagian dapat membantu dalam laporan yang lebih panjang. Kesimpulan menyatukan bagian-bagian itu: mengapa fakta-fakta ini penting?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "Tiga bagian",
  },
  {
    kicker: "7.2 · Kelas 7", title: "Mengembangkan topik", sub: "fakta, definisi, detail, contoh, kutipan",
    body: `
      <p class="lede">Topik dikembangkan dengan dukungan yang <b>relevan</b> dalam berbagai jenis.</p>
      <table class="data"><tr><th>jenis</th><th>tentang sea turtles</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p>Gunakan <b>bahasa yang tepat</b>: <i>hatchling</i>, bukan “baby turtle thing.” Definisikan kata yang mungkin belum diketahui pembacamu. Dan jaga gaya formal: esai informatif menjelaskan; ia tidak mengobrol.</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "Lima jenis dukungan",
  },
  {
    kicker: "7.3 · Kelas 6", title: "Menceritakan kisah secara berurutan", sub: "narator, tokoh, urutan",
    body: `
      <p class="lede">Narasi dimulai dengan menyiapkan situasi dan narator, lalu bergerak melalui peristiwa dalam urutan yang jelas.</p>
      <p>Ceritanya: ${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}.</p>
      <p>Naratornya adalah ${M.NARRATOR}. Setiap peristiwa mengarah ke peristiwa berikutnya: label itu mengirim Maya ke Alder Lane; nomor yang hilang mengirimnya ke seorang tetangga; tetangga itu mengirimnya ke Birch Street. Cerita dengan sebab yang jelas terasa menuju ke suatu tempat.</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "Lima peristiwa, berurutan",
  },
  {
    kicker: "7.4 · Kelas 7", title: "Laju, dialog, dan deskripsi", sub: "memperlambat di bagian yang penting",
    body: `
      <p class="lede"><b>Laju</b> adalah seberapa cepat sebuah cerita bergerak. Penulis yang baik meringkas hal biasa dan memperlambat untuk momen yang penting.</p>
      <p>Pencariannya bisa diceritakan dalam beberapa kalimat. Momen di pintu pantas mendapat satu halaman: ${M.SLOW.join(', ')}. <b>Deskripsi</b> yang konkret (penglihatan, bunyi, perasaan) dan <b>dialog</b> memperlambat waktu, sehingga pembaca merasakan momen itu seperti Maya.</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>Tanyakan pada setiap adegan: apakah ini momen untuk dilewati cepat, atau untuk dihayati?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "Momen penting, diregangkan",
  },
  {
    kicker: "7.5 · Kelas 8", title: "Pergeseran waktu, dan akhir cerita", sub: "transisi yang memindahkan pembaca",
    body: `
      <p class="lede">Saat cerita melompat dalam waktu atau tempat, sebuah <b>transisi</b> memberi tahu pembaca. Lompatan ke belakang disebut <b>kilas balik</b>.</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” menjatuhkan pembaca ke masa lalu; “Now” membawanya kembali. Kilas balik itu menjelaskan mengapa anjing yang hilang begitu berarti bagi Maya: ia sendiri pernah kehilangan hewan peliharaan.</p>
      <p><b>Kesimpulan</b> sebuah narasi merenungkan apa yang terjadi. Bukan sekadar “and then I went home,” tetapi apa yang dipahami Maya: “I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "Ke masa lalu dan kembali",
  },
];

export const PLATES = {
  topic: { text: "Topik esai.", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "Bagian-bagian: satu untuk setiap bagian topik.", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "Fakta, masing-masing ditempatkan di bagiannya.", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "Topik, di pusat dukungannya.", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "Lima jenis dukungan.", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "Dukungan yang sedang ditambahkan.", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "Peristiwa cerita, berurutan.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Setiap peristiwa, mengarah ke peristiwa berikutnya.", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "Maya, sang narator.", facts: () => [["sudut pandang", M.NARRATOR]] },
  summarized: { text: "Peristiwa yang diceritakan cepat, dalam ringkasan.", facts: () => [] },
  moment: { text: "Momen penting, diperlambat.", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "Masa kini cerita.", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "Masa lalu: sebuah kilas balik.", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "Transisi yang membawa pembaca antarwaktu.", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "Posisi cerita, dari momen ke momen.", facts: s => [["kini di", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};
