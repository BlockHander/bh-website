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
      <p class="lede">Sesetengah buku menceritakan kisah. Buku lain mengajar <b>fakta</b> tentang benda sebenar.</p>
      ${text}
      <p>Bab ini menunjukkan cara belajar daripada buku seperti ini.</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "Buku yang mengajar",
  },
  {
    kicker: "5.1 · Tadika hingga Tahun 2", title: "Tanya dan jawab", sub: "who, what, when, where",
    body: `
      <p class="lede">Tanya soalan semasa anda membaca. Kemudian cari jawapannya dalam perkataan.</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "Soalan dan jawapan",
  },
  {
    kicker: "5.2 · Tadika dan Tahun 1", title: "Topik utama", sub: "dan butiran penting",
    body: `
      <p class="lede"><b>Topik utama</b> ialah tentang apa sesuatu teks sebenarnya.</p>
      <p>Di sini topik utama ialah <b>${M.TOPIC2.toLowerCase()}</b>.</p>
      <p><b>Butiran penting</b> ialah fakta yang menceritakan lebih lanjut tentang topik itu:</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "Satu topik dan butirannya",
  },
  {
    kicker: "5.3 · Tahun 1 dan 2", title: "Bahagian halaman", sub: "ciri teks",
    body: `
      <p class="lede">Buku yang mengajar mempunyai bahagian yang membantu anda.</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b> ${d}.</li>`).join('')}</ul>
      <p>Lihat bahagian ini sebelum anda membaca.</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "Tajuk, gambar, kapsyen, perkataan tebal",
  },
  {
    kicker: "5.4 · Tahun 1 dan 2", title: "Gambar yang mengajar", sub: "gambar rajah",
    body: `
      <p class="lede"><b>Gambar rajah</b> ialah gambar yang berlabel. Ia boleh menunjukkan apa yang perkataan sahaja tidak dapat.</p>
      <p>Gambar rajah ini menunjukkan cara katak membesar: ${M.CYCLE4.map(s => s[0]).join(', ')}.</p>
      <p>Anak panah menunjukkan urutan. Ia berpusing dalam bulatan, kerana katak bertelur lagi.</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "Kitar hidup katak",
  },
  {
    kicker: "5.5 · Tahun 2", title: "Langkah mengikut urutan", sub: "first, next, then, last",
    body: `
      <p class="lede">Sesetengah teks memberitahu cara melakukan sesuatu. Langkah-langkahnya mengikut urutan.</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>Perkataan seperti first, next, then dan last menunjukkan urutan.</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "Menanam biji benih",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "Buku yang mengajar fakta.", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `Buku yang kita baca: ${M.HEADING}.`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "Satu ayat daripada buku itu.", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "Soalan untuk ditanya semasa anda membaca.", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "Perkataan yang menjawab soalan itu.", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "Tentang apa teks itu sebenarnya.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "Fakta tentang topik itu.", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "Setiap butiran menceritakan tentang topik itu.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "Satu halaman daripada buku yang mengajar.", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "Tajuk memberitahu tentang apa halaman itu.", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "Gambar itu menunjukkan seekor berudu.", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "Kapsyen memberitahu tentang gambar itu.", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "Perkataan pada halaman itu.", facts: () => [['lines', '4']] },
  bold3: { text: "Perkataan tebal itu penting.", facts: () => [['word', M.BOLD3]] },
  now3: { text: "Bahagian halaman yang sedang kita lihat.", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}: ${d}.`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "Anak panah menunjukkan urutan.", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "Peringkat yang sedang kita lihat.", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "Langkah yang sedang kita lakukan.", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};
