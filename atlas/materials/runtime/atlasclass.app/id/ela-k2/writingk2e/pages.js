// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Menulis", sub: "pendapat, fakta, dan cerita",
    body: `
      <p class="lede">Penulis menuangkan gagasannya ke dalam kalimat.</p>
      <p>Setiap kalimat dimulai dengan <b>huruf kapital</b>. Kalimat diakhiri dengan <b>titik</b>, tanda tanya, atau tanda seru.</p>
      <p>Kita menulis untuk mengatakan apa yang kita pikirkan, untuk mengajarkan fakta, dan untuk menceritakan cerita.</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "Satu halaman tulisan",
  },
  {
    kicker: "6.1 · Taman Kanak-kanak dan kelas 1", title: "Apa yang aku pikirkan", sub: "menulis pendapat",
    body: `
      <p class="lede"><b>Pendapat</b> adalah apa yang kamu pikirkan atau sukai.</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>Katakan pendapatmu. Berikan alasan. Lalu akhiri.</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "Sebuah pendapat dan alasan-alasannya",
  },
  {
    kicker: "6.2 · Kelas 2", title: "Kata penghubung", sub: "because, and, also",
    body: `
      <p class="lede"><b>Kata penghubung</b> menyambung gagasanmu.</p>
      <p><b>Because</b> menyambung sebuah pendapat dengan alasannya: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> menambahkan satu alasan lagi: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "Menyambung gagasan",
  },
  {
    kicker: "6.3 · Taman Kanak-kanak sampai kelas 2", title: "Menulis untuk mengajarkan", sub: "sebuah topik dan fakta-faktanya",
    body: `
      <p class="lede">Ada tulisan yang mengajarkan. Tulisan itu menyampaikan <b>fakta</b> tentang sebuah <b>topik</b>.</p>
      <p>Sebutkan topiknya dulu. Lalu berikan fakta tentangnya. Akhiri dengan kalimat penutup.</p>
      <p>Di sini topiknya adalah ${M.TOPIC3.toLowerCase()}. Ada ${M.INFO3.filter(([r]) => r === 'fact').length} fakta.</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "Sebuah topik dan fakta-faktanya",
  },
  {
    kicker: "6.4 · Taman Kanak-kanak sampai kelas 2", title: "Menceritakan sebuah kisah", sub: "first, next, then, last (pertama, lalu, kemudian, terakhir)",
    body: `
      <p class="lede">Sebuah cerita menuturkan apa yang terjadi, <b>secara berurutan</b>.</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>Kata waktu seperti first, next, then, dan last menunjukkan urutannya.</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "Sebuah cerita dalam empat langkah",
  },
  {
    kicker: "6.5 · Kelas 1 dan 2", title: "Buat jadi lebih baik", sub: "tambahkan rincian",
    body: `
      <p class="lede">Penulis yang baik membaca ulang tulisannya dan memperbaikinya.</p>
      <p>Percobaan pertama: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>Anjing seperti apa? Di mana? Tambahkan rincian: <b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} kata menjadi ${M.AFTER5.length}. Sekarang pembaca bisa membayangkannya.</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "Menambahkan rincian",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "Satu halaman kalimat.", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "Kalimat pertama di halaman itu.", facts: () => [["dimulai dengan", "huruf kapital"], ["diakhiri dengan", "titik"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["kata penghubung", w]] }], [`link2${r}`, { text: `“${w}” menyambung kedua bagian itu.`, facts: () => [['word', w]] }]]),
  topic3: { text: `Topiknya adalah ${M.TOPIC3.toLowerCase()}.`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "Sebuah kalimat topik, lalu fakta-fakta.", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "Bagian penutup mengakhiri tulisan.", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "Langkah-langkahnya berurutan.", facts: () => [["kata waktu", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "Langkah yang sedang kita ceritakan.", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "Kata-kata dari percobaan pertama.", facts: () => [["percobaan pertama", M.BEFORE5.join(' ')]] },
  added5: { text: "Rincian menjelaskan jenisnya dan tempatnya.", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};
