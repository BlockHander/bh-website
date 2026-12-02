// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Warna", sub: "primer, sekunder, panas dan sejuk",
    body: `
      <p class="lede"><b>Roda warna</b> menyusun warna dalam bulatan, mengikut urutan pelangi.</p>
      <p>Roda ini mempunyai ${M.WHEEL.length} warna: ${list(M.WHEEL)}. Kemudian ia kembali kepada merah.</p>
      <p>Roda ini membantu artis mencampur cat dan memilih warna yang sepadan. Setiap baji di sini melangkah ke hadapan secara bergilir.</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "Roda warna",
  },
  {
    kicker: "2.1 · Gred K–2", title: "Warna primer", sub: "merah, kuning dan biru",
    body: `
      <p class="lede"><b>Warna primer</b> bagi cat ialah ${list(M.PRIMARY)}.</p>
      <p>Anda tidak boleh membuatnya dengan mencampurkan cat lain. Anda bermula dengannya.</p>
      <p>Daripada ${M.PRIMARY.length} ini, anda boleh mencampur banyak warna lain. Itulah sebabnya pelukis memanggilnya primer: ia datang dahulu.</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "Tiga balang cat",
  },
  {
    kicker: "2.2 · Gred K–2", title: "Mencampur warna sekunder", sub: "dua warna primer membuat warna baharu",
    body: `
      <p class="lede">Campurkan dua warna primer dan anda mendapat <b>warna sekunder</b>.</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>Pada roda, setiap warna sekunder terletak di antara dua warna primer yang membuatnya.</p>
      <p>Cubalah dengan cat: sedikit lebih banyak satu warna mengubah campuran. Lebih banyak kuning menghasilkan jingga kekuningan.</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "Dua warna primer menghasilkan warna sekunder",
  },
  {
    kicker: "2.3 · Gred 1–3", title: "Warna panas dan warna sejuk", sub: "dua separuh roda",
    body: `
      <p class="lede">Roda itu terbahagi kepada dua separuh.</p>
      <p><b>Warna panas</b> ialah ${list(M.WARM)}. Ia mengingatkan kita kepada api dan matahari.</p>
      <p><b>Warna sejuk</b> ialah ${list(M.COOL)}. Ia mengingatkan kita kepada air, langit dan daun.</p>
      <p>Warna panas boleh membuat sesebuah gambar terasa panas atau teruja. Warna sejuk boleh membuatnya terasa tenang atau dingin. Warna panas juga kelihatan menghampiri, dan warna sejuk kelihatan menjauh.</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "Panas dan sejuk",
  },
  {
    kicker: "2.4 · Gred 3–5", title: "Warna cerah dan warna gelap", sub: "lebih cerah dan lebih gelap",
    body: `
      <p class="lede">Anda boleh menjadikan sesuatu warna lebih cerah atau lebih gelap.</p>
      <p>Tambah <b>putih</b> pada sesuatu warna dan anda mendapat <b>tint</b> (warna cerah). Merah jambu ialah tint bagi merah.</p>
      <p>Tambah <b>hitam</b> pada sesuatu warna dan anda mendapat <b>shade</b> (warna gelap). Merah tua ialah shade bagi merah.</p>
      <p>Betapa cerah atau gelapnya sesuatu warna ialah <b>nilai</b>nya. Ini ${M.STEPS} tint dan ${M.STEPS} shade bagi merah. Setiap langkah menambah sedikit lagi putih atau hitam.</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "Tint dan shade bagi merah",
  },
  {
    kicker: "2.5 · Gred 3–5", title: "Warna pelengkap", sub: "berlawanan pada roda",
    body: `
      <p class="lede"><b>Warna pelengkap</b> terletak lurus merentasi roda antara satu sama lain.</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a} dan ${b}</li>`).join('\n        ')}
      </ul>
      <p>Bersebelahan, warna pelengkap membuat satu sama lain kelihatan lebih terang. Artis menggunakannya untuk menjadikan sesuatu menonjol, seperti burung merah di celah daun hijau.</p>
      <p>Setiap pasangan ialah satu warna primer dan warna sekunder yang dibuat daripada dua warna primer yang lain.</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "Lurus merentasi roda",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}: warna primer.`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}: warna sekunder.`, facts: () => [["dicampur daripada", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "Tiga warna primer bagi cat.", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "Warna primer tidak boleh dicampur daripada cat lain.", facts: () => [["berapa ramai", `${M.PRIMARY.length}`]] },
  mixpage: { text: "Setiap baris mencampurkan dua warna primer.", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "Separuh panas roda itu.", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "Separuh sejuk roda itu.", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "Merah dengan putih ditambah.", facts: () => [['tints', `${M.STEPS}`], ["menjadikannya", 'lighter']] },
  shades: { text: "Merah dengan hitam ditambah.", facts: () => [['shades', `${M.STEPS}`], ["menjadikannya", 'darker']] },
  pure: { text: "Merah, tanpa tambahan apa-apa.", facts: () => [['hue', 'red']] },
  ring: { text: "Satu langkah pada satu masa.", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "Warna pelengkap terletak lurus merentasi roda.", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};
