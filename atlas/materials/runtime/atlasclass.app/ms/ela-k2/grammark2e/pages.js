// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "Bab 7", title: "Tatabahasa dan perkataan", sub: "bagaimana perkataan berfungsi bersama",
    body: `
      <p class="lede">Perkataan seperti blok. Kita menyusunnya untuk membuat ayat.</p>
      <p>Dalam <b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b>, perkataan frog menamakan siapa. Perkataan jumps memberitahu apa yang dilakukan oleh katak itu.</p>
      <p>Bab ini tentang jenis perkataan dan cara membina ayat yang baik.</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "Satu ayat daripada blok",
  },
  {
    kicker: "7.1 · Tadika dan Tahun 1", title: "Kata nama dan kata kerja", sub: "perkataan yang menamakan dan perkataan perbuatan",
    body: `
      <p class="lede"><b>Kata nama</b> menamakan seseorang, sesuatu tempat atau sesuatu benda: ${of('noun')}.</p>
      <p><b>Kata kerja</b> ialah perbuatan, sesuatu yang anda lakukan: ${of('verb')}.</p>
      <p>Perhatikan setiap perkataan masuk ke dalam dulangnya.</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "Menyusun kata nama dan kata kerja",
  },
  {
    kicker: "7.2 · Tadika dan Tahun 1", title: "Lebih daripada satu", sub: "tambah -s atau -es",
    body: `
      <p class="lede">Untuk bermaksud lebih daripada satu, biasanya kita tambah <b>-s</b>: ${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}.</p>
      <p>Apabila perkataan berakhir dengan s, x, ch atau sh, tambah <b>-es</b>: ${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}.</p>
      <p>Sebut boxes. Anda boleh mendengar bahagian tambahan di hujungnya.</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "Satu dan lebih daripada satu",
  },
  {
    kicker: "7.3 · Tadika dan Tahun 1", title: "Huruf besar dan tanda akhir", sub: "membetulkan satu ayat",
    body: `
      <p class="lede">Gunakan <b>huruf besar</b> untuk:</p>
      <ul class="rules">
        <li>perkataan pertama dalam ayat</li>
        <li>nama orang, seperti Sam</li>
        <li>hari dalam seminggu, seperti Monday</li>
        <li>perkataan I</li>
      </ul>
      <p>Akhiri ayat penyata dengan <b>noktah</b>: <b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "Membetulkan huruf besar dan tanda akhir",
  },
  {
    kicker: "7.4 · Tahun 1 dan 2", title: "Ayat lengkap", sub: "bahagian yang menamakan dan bahagian yang memberitahu",
    body: `
      <p class="lede">Ayat lengkap mempunyai dua bahagian.</p>
      <p><b>Bahagian yang menamakan</b> memberitahu siapa atau apa. <b>Bahagian yang memberitahu</b> memberitahu apa yang mereka lakukan.</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}” sahaja bukan ayat. Apakah yang dilakukan oleh burung itu?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "Membina ayat",
  },
  {
    kicker: "7.5 · Tahun 1 dan 2", title: "Bahagian perkataan", sub: "perkataan baharu daripada perkataan lama",
    body: `
      <p class="lede"><b>Awalan</b> diletakkan pada permulaan perkataan. Ia mengubah makna perkataan itu.</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>Dua perkataan kecil juga boleh membentuk satu perkataan baharu, <b>kata majmuk</b>:</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "Awalan dan kata majmuk",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The” datang sebelum kata nama.", facts: () => [['kind', "perkataan kecil"]] },
  noun0: { text: "“frog” ialah kata nama: siapa yang diceritakan oleh ayat itu.", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps” ialah kata kerja: apa yang dilakukan oleh katak itu.", facts: () => [['kind', 'verb']] },
  end0: { text: "Noktah menamatkan ayat.", facts: () => [['mark', '.']] },
  nouns1: { text: "Kata nama menamakan seseorang, sesuatu tempat atau sesuatu benda.", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "Kata kerja ialah perbuatan.", facts: () => [['verbs', of('verb')]] },
  words1: { text: "Perkataan untuk disusun.", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `Satu ${w}.`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `Tambah -${e} untuk lebih daripada satu.`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "Ayat itu, sudah dibetulkan.", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "Noktah menamatkan ayat penyata.", facts: () => [["tanda akhir", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}: bahagian yang menamakan.`, facts: () => [['tells', "siapa atau apa"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}: bahagian yang memberitahu.`, facts: () => [['tells', "apa yang mereka lakukan"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `Perkataan ${w}.`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["perkataan baharu", `${p}${w}`]] }]]),
};
