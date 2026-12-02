// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "Bab 7", title: "Tata bahasa dan kata", sub: "bagaimana kata-kata bekerja bersama",
    body: `
      <p class="lede">Kata itu seperti balok. Kita menyusunnya bersama untuk membuat kalimat.</p>
      <p>Dalam <b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b>, kata frog menyebut siapa. Kata jumps menyebut apa yang dilakukan katak itu.</p>
      <p>Bab ini tentang jenis-jenis kata dan cara menyusun kalimat yang baik.</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "Sebuah kalimat dari balok",
  },
  {
    kicker: "7.1 · Taman Kanak-kanak dan kelas 1", title: "Kata benda dan kata kerja", sub: "kata untuk menamai dan kata untuk aksi",
    body: `
      <p class="lede"><b>Kata benda</b> menyebut orang, tempat, atau benda: ${of('noun')}.</p>
      <p><b>Kata kerja</b> adalah aksi, sesuatu yang kamu lakukan: ${of('verb')}.</p>
      <p>Perhatikan setiap kata masuk ke nampannya.</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "Memilah kata benda dan kata kerja",
  },
  {
    kicker: "7.2 · Taman Kanak-kanak dan kelas 1", title: "Lebih dari satu", sub: "menambah -s atau -es",
    body: `
      <p class="lede">Untuk berarti lebih dari satu, biasanya kita menambah <b>-s</b>: ${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}.</p>
      <p>Kalau kata berakhir dengan s, x, ch, atau sh, tambahkan <b>-es</b>: ${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}.</p>
      <p>Ucapkan boxes. Kamu bisa mendengar bagian tambahan di akhirnya.</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "Satu dan lebih dari satu",
  },
  {
    kicker: "7.3 · Taman Kanak-kanak dan kelas 1", title: "Huruf kapital dan tanda akhir", sub: "memperbaiki kalimat",
    body: `
      <p class="lede">Pakai <b>huruf kapital</b> untuk:</p>
      <ul class="rules">
        <li>kata pertama dalam kalimat</li>
        <li>nama orang, seperti Sam</li>
        <li>nama hari, seperti Monday</li>
        <li>kata I</li>
      </ul>
      <p>Akhiri kalimat yang menyampaikan sesuatu dengan <b>titik</b>: <b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "Memperbaiki huruf kapital dan tanda akhir",
  },
  {
    kicker: "7.4 · Kelas 1 dan 2", title: "Kalimat lengkap", sub: "bagian penyebut dan bagian penjelas",
    body: `
      <p class="lede">Kalimat lengkap punya dua bagian.</p>
      <p><b>Bagian penyebut</b> memberi tahu siapa atau apa. <b>Bagian penjelas</b> memberi tahu apa yang mereka lakukan.</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}” saja bukan kalimat. Apa yang dilakukan burung itu?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "Menyusun kalimat",
  },
  {
    kicker: "7.5 · Kelas 1 dan 2", title: "Bagian kata", sub: "kata baru dari kata lama",
    body: `
      <p class="lede"><b>Awalan</b> berada di awal kata. Awalan mengubah arti kata.</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>Dua kata kecil juga bisa membuat satu kata baru, yaitu <b>kata majemuk</b>:</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "Awalan dan kata majemuk",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The” muncul sebelum kata benda.", facts: () => [['kind', "kata kecil"]] },
  noun0: { text: "“frog” adalah kata benda: siapa yang dibicarakan kalimat itu.", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps” adalah kata kerja: apa yang dilakukan katak itu.", facts: () => [['kind', 'verb']] },
  end0: { text: "Titik mengakhiri kalimat.", facts: () => [['mark', '.']] },
  nouns1: { text: "Kata benda menyebut orang, tempat, atau benda.", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "Kata kerja adalah aksi.", facts: () => [['verbs', of('verb')]] },
  words1: { text: "Kata untuk dipilah.", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `Satu ${w}.`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `Tambahkan -${e} untuk lebih dari satu.`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "Kalimat yang sudah diperbaiki.", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "Titik mengakhiri kalimat yang menyampaikan sesuatu.", facts: () => [["tanda akhir", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}: bagian penyebut.`, facts: () => [['tells', "siapa atau apa"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}: bagian penjelas.`, facts: () => [['tells', "apa yang mereka lakukan"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `Kata ${w}.`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["kata baru", `${p}${w}`]] }]]),
};
