// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Membaca untuk belajar", sub: "buku yang memberi fakta",
    body: `
      <p class="lede">Ada buku yang bercerita. Buku lain mengajarkan <b>fakta</b> tentang hal-hal nyata.</p>
      ${text}
      <p>Bab ini menunjukkan cara belajar dari buku seperti ini.</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "Buku yang mengajar",
  },
  {
    kicker: "5.1 · Taman Kanak-kanak sampai kelas 2", title: "Bertanya dan menjawab", sub: "who, what, when, where (siapa, apa, kapan, di mana)",
    body: `
      <p class="lede">Ajukan pertanyaan saat kamu membaca. Lalu temukan jawabannya di dalam kata-kata.</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "Pertanyaan dan jawaban",
  },
  {
    kicker: "5.2 · Taman Kanak-kanak dan kelas 1", title: "Topik utama", sub: "dan detail pentingnya",
    body: `
      <p class="lede"><b>Topik utama</b> adalah tentang apa sebuah teks sebagian besar.</p>
      <p>Di sini topik utamanya adalah <b>${M.TOPIC2.toLowerCase()}</b>.</p>
      <p><b>Detail penting</b> adalah fakta yang menceritakan lebih banyak tentang topik itu:</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "Sebuah topik dan detailnya",
  },
  {
    kicker: "5.3 · Kelas 1 dan 2", title: "Bagian-bagian halaman", sub: "fitur teks",
    body: `
      <p class="lede">Buku yang mengajar punya bagian-bagian yang membantumu.</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b> ${d}.</li>`).join('')}</ul>
      <p>Lihat bagian-bagian ini sebelum kamu membaca.</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "Judul bagian, gambar, keterangan gambar, kata tebal",
  },
  {
    kicker: "5.4 · Kelas 1 dan 2", title: "Gambar yang mengajar", sub: "sebuah diagram",
    body: `
      <p class="lede"><b>Diagram</b> adalah gambar dengan label. Diagram bisa menunjukkan apa yang tidak bisa ditunjukkan kata-kata saja.</p>
      <p>Diagram ini menunjukkan bagaimana katak tumbuh: ${M.CYCLE4.map(s => s[0]).join(', ')}.</p>
      <p>Anak panah menunjukkan urutannya. Anak panah berputar membentuk lingkaran, karena katak bertelur lagi.</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "Daur hidup katak",
  },
  {
    kicker: "5.5 · Kelas 2", title: "Langkah-langkah berurutan", sub: "first, next, then, last (pertama, lalu, kemudian, terakhir)",
    body: `
      <p class="lede">Ada teks yang menceritakan cara melakukan sesuatu. Langkah-langkahnya berurutan.</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>Kata seperti first, next, then, dan last menunjukkan urutannya.</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "Menanam biji",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "Buku yang mengajarkan fakta.", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `Buku yang kita baca: ${M.HEADING}.`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "Satu kalimat dari buku itu.", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "Pertanyaan untuk diajukan saat kamu membaca.", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "Kata-kata yang menjawab pertanyaan itu.", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "Tentang apa teks itu sebagian besar.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "Fakta tentang topik itu.", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "Setiap detail menceritakan tentang topik itu.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "Sebuah halaman dari buku yang mengajar.", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "Judul bagian memberi tahu halaman ini tentang apa.", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "Gambar itu menunjukkan berudu (tadpole).", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "Keterangan gambar menceritakan tentang gambar itu.", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "Kata-kata di halaman itu.", facts: () => [['lines', '4']] },
  bold3: { text: "Kata tebal itu penting.", facts: () => [['word', M.BOLD3]] },
  now3: { text: "Bagian halaman yang sedang kita lihat.", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}: ${d}.`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "Anak panah menunjukkan urutannya.", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "Tahap yang sedang kita lihat.", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "Langkah yang sedang kita kerjakan.", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};
