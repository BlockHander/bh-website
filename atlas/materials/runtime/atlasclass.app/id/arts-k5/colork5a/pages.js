// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Warna", sub: "primer, sekunder, hangat, dan dingin",
    body: `
      <p class="lede"><b>Roda warna</b> menyusun warna-warna dalam lingkaran, dengan urutan seperti pelangi.</p>
      <p>Roda ini punya ${M.WHEEL.length} warna: ${list(M.WHEEL)}. Lalu kembali lagi ke merah.</p>
      <p>Roda warna membantu seniman mencampur cat dan memilih warna yang serasi. Setiap irisan di sini maju satu per satu.</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "Roda warna",
  },
  {
    kicker: "2.1 · Kelas K–2", title: "Warna primer", sub: "merah, kuning, dan biru",
    body: `
      <p class="lede"><b>Warna primer</b> pada cat adalah ${list(M.PRIMARY)}.</p>
      <p>Kamu tidak bisa membuatnya dengan mencampur cat lain. Kamu mulai dari warna-warna ini.</p>
      <p>Dari ${M.PRIMARY.length} ini, kamu bisa mencampur banyak warna lain. Itulah sebabnya pelukis menyebutnya primer: mereka yang pertama.</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "Tiga stoples cat",
  },
  {
    kicker: "2.2 · Kelas K–2", title: "Mencampur warna sekunder", sub: "dua warna primer membuat warna baru",
    body: `
      <p class="lede">Campurkan dua warna primer dan kamu mendapat <b>warna sekunder</b>.</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>Pada roda warna, setiap warna sekunder berada di antara dua warna primer yang membuatnya.</p>
      <p>Cobalah dengan cat: sedikit lebih banyak satu warna akan mengubah campurannya. Kuning yang lebih banyak membuat kuning-jingga.</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "Dua warna primer membentuk satu warna sekunder",
  },
  {
    kicker: "2.3 · Kelas 1–3", title: "Warna hangat dan dingin", sub: "dua belahan roda warna",
    body: `
      <p class="lede">Roda warna terbagi menjadi dua belahan.</p>
      <p><b>Warna hangat</b> adalah ${list(M.WARM)}. Warna-warna ini mengingatkan kita pada api dan matahari.</p>
      <p><b>Warna dingin</b> adalah ${list(M.COOL)}. Warna-warna ini mengingatkan kita pada air, langit, dan dedaunan.</p>
      <p>Warna hangat bisa membuat gambar terasa panas atau bersemangat. Warna dingin bisa membuatnya terasa tenang atau sejuk. Warna hangat juga tampak maju ke depan, dan warna dingin tampak mundur ke belakang.</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "Hangat dan dingin",
  },
  {
    kicker: "2.4 · Kelas 3–5", title: "Tint dan shade", sub: "lebih terang dan lebih gelap",
    body: `
      <p class="lede">Kamu bisa membuat sebuah warna lebih terang atau lebih gelap.</p>
      <p>Tambahkan <b>putih</b> pada sebuah warna dan kamu mendapat <b>tint</b>. Merah muda adalah tint dari merah.</p>
      <p>Tambahkan <b>hitam</b> pada sebuah warna dan kamu mendapat <b>shade</b>. Merah tua adalah shade dari merah.</p>
      <p>Seberapa terang atau gelap sebuah warna disebut <b>nilai</b>-nya. Berikut ${M.STEPS} tint dan ${M.STEPS} shade dari warna merah. Setiap langkah menambahkan sedikit lebih banyak putih atau hitam.</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "Tint dan shade dari warna merah",
  },
  {
    kicker: "2.5 · Kelas 3–5", title: "Warna komplementer", sub: "berseberangan pada roda warna",
    body: `
      <p class="lede"><b>Warna komplementer</b> berada tepat berseberangan di roda warna.</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a} dan ${b}</li>`).join('\n        ')}
      </ul>
      <p>Jika diletakkan berdampingan, warna komplementer membuat satu sama lain tampak lebih cerah. Seniman memakainya agar sesuatu tampak menonjol, seperti burung merah di antara dedaunan hijau.</p>
      <p>Setiap pasangan terdiri dari satu warna primer dan warna sekunder yang dibuat dari dua warna primer lainnya.</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "Tepat berseberangan di roda warna",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}: warna primer.`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}: warna sekunder.`, facts: () => [["dicampur dari", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "Tiga warna primer pada cat.", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "Warna primer tidak bisa dicampur dari cat lain.", facts: () => [["berapa banyak", `${M.PRIMARY.length}`]] },
  mixpage: { text: "Setiap baris mencampur dua warna primer.", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "Belahan hangat dari roda warna.", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "Belahan dingin dari roda warna.", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "Merah yang ditambah putih.", facts: () => [['tints', `${M.STEPS}`], ["menghasilkan", 'lighter']] },
  shades: { text: "Merah yang ditambah hitam.", facts: () => [['shades', `${M.STEPS}`], ["menghasilkan", 'darker']] },
  pure: { text: "Merah, tanpa tambahan apa pun.", facts: () => [['hue', 'red']] },
  ring: { text: "Satu langkah demi satu langkah.", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "Warna komplementer berada tepat berseberangan di roda warna.", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};
