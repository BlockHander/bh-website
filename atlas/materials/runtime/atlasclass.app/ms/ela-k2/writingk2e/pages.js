// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Menulis", sub: "pendapat, fakta dan cerita",
    body: `
      <p class="lede">Penulis meletakkan idea mereka ke dalam ayat.</p>
      <p>Setiap ayat bermula dengan <b>huruf besar</b>. Ia berakhir dengan <b>noktah</b>, tanda soal atau tanda seru.</p>
      <p>Kita menulis untuk memberitahu apa yang kita fikir, untuk mengajar fakta, dan untuk menceritakan cerita.</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "Sehelai halaman tulisan",
  },
  {
    kicker: "6.1 · Tadika dan Tahun 1", title: "Apa yang saya fikir", sub: "penulisan pendapat",
    body: `
      <p class="lede"><b>Pendapat</b> ialah apa yang anda fikir atau suka.</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>Nyatakan pendapat anda. Berikan sebab. Kemudian tamatkannya.</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "Sebuah pendapat dan sebab-sebabnya",
  },
  {
    kicker: "6.2 · Tahun 2", title: "Kata penghubung", sub: "because, and, also",
    body: `
      <p class="lede"><b>Perkataan penghubung</b> menyambung idea anda.</p>
      <p><b>Because</b> menyambung pendapat dengan sebabnya: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> menambah satu lagi sebab: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "Menyambung idea",
  },
  {
    kicker: "6.3 · Tadika hingga Tahun 2", title: "Menulis untuk mengajar", sub: "satu topik dan fakta",
    body: `
      <p class="lede">Sesetengah tulisan mengajar. Ia menyatakan <b>fakta</b> tentang sesuatu <b>topik</b>.</p>
      <p>Namakan topik dahulu. Kemudian berikan fakta tentangnya. Tamatkan dengan satu ayat penutup.</p>
      <p>Di sini topiknya ialah ${M.TOPIC3.toLowerCase()}. Ada ${M.INFO3.filter(([r]) => r === 'fact').length} fakta.</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "Satu topik dan fakta-faktanya",
  },
  {
    kicker: "6.4 · Tadika hingga Tahun 2", title: "Menceritakan sebuah kisah", sub: "first, next, then, last",
    body: `
      <p class="lede">Sebuah cerita menyatakan apa yang berlaku, <b>mengikut urutan</b>.</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>Perkataan masa seperti first, next, then dan last menunjukkan urutannya.</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "Sebuah cerita dalam empat langkah",
  },
  {
    kicker: "6.5 · Tahun 1 dan 2", title: "Buatlah lebih baik", sub: "tambah butiran",
    body: `
      <p class="lede">Penulis yang baik membaca semula hasil kerja mereka dan memperbaikinya.</p>
      <p>Percubaan pertama: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>Anjing jenis apa? Di mana? Tambah butiran: <b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} perkataan menjadi ${M.AFTER5.length}. Sekarang pembaca boleh membayangkannya.</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "Menambah butiran",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "Sehelai halaman ayat.", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "Ayat pertama pada halaman itu.", facts: () => [["bermula dengan", "huruf besar"], ["berakhir dengan", "noktah"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["perkataan penghubung", w]] }], [`link2${r}`, { text: `“${w}” menyambung dua bahagian itu.`, facts: () => [['word', w]] }]]),
  topic3: { text: `Topiknya ialah ${M.TOPIC3.toLowerCase()}.`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "Satu ayat topik, kemudian fakta.", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "Penutup menamatkan tulisan itu.", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "Langkah-langkahnya mengikut urutan.", facts: () => [["perkataan masa", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "Langkah yang sedang kita ceritakan.", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "Perkataan percubaan pertama.", facts: () => [["percubaan pertama", M.BEFORE5.join(' ')]] },
  added5: { text: "Butiran menyatakan jenis apa dan di mana.", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};
