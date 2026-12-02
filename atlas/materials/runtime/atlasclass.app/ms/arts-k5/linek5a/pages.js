// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Garisan dan bentuk", sub: "tanda pertama yang dibuat oleh seorang artis",
    body: `
      <p class="lede"><b>Garis</b> ialah lintasan yang ditinggalkan oleh titik yang bergerak.</p>
      <p>Letakkan pensel anda di atas kertas dan gerakkannya. Hujung pensel itu pergi berjalan. Tempat yang telah dilaluinya ialah garis.</p>
      <p>Artis menggunakan garis untuk melukis tepi, membuat rupa, dan menunjukkan perasaan. Setiap lukisan bermula di sini.</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "Satu titik pergi berjalan",
  },
  {
    kicker: "1.1 · Gred K–2", title: "Jenis garis", sub: "lurus, melengkung, zigzag, beralun, lingkaran, putus-putus",
    body: `
      <p class="lede">Garis boleh terdiri daripada banyak jenis. Ini ada ${M.KINDS.length}.</p>
      <ul class="rules">
        <li>Garis <b>lurus</b> tidak pernah membengkok.</li>
        <li>Garis <b>melengkung</b> membengkok dengan licin.</li>
        <li>Garis <b>zigzag</b> mempunyai sudut yang tajam.</li>
        <li>Garis <b>beralun</b> melengkung ke atas dan ke bawah, berulang kali.</li>
        <li>Garis <b>lingkaran</b> berpusing mengelilingi pusat.</li>
        <li>Garis <b>putus</b> berhenti dan bermula.</li>
      </ul>
      <p>Garis juga boleh tebal atau nipis, panjang atau pendek. Cuba lukis setiap jenis.</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "Enam jenis garis",
  },
  {
    kicker: "1.2 · Gred 1–3", title: "Garis yang berperasaan", sub: "arah sesuatu garis mengubah perasaannya",
    body: `
      <p class="lede">Arah sesuatu garis boleh memberi perasaan kepada sesebuah gambar.</p>
      <p>Garis <b>mendatar</b> terbaring, seperti tanah atau tasik yang tenang. Ia terasa tenang dan berehat.</p>
      <p>Garis <b>menegak</b> berdiri, seperti pokok dan bangunan tinggi. Ia terasa tinggi dan kuat.</p>
      <p>Garis <b>condong</b> senget. Ia kelihatan seperti boleh tumbang atau berlari, jadi ia terasa bergerak dan sibuk.</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "Mendatar, menegak, condong",
  },
  {
    kicker: "1.3 · Gred K–2", title: "Garis membuat rupa", sub: "garis yang bertemu semula membuat rupa",
    body: `
      <p class="lede">Apabila garis kembali ke tempat ia bermula, ia membuat <b>rupa</b>.</p>
      <p>Rupa itu rata. Ia mempunyai tinggi dan lebar. Ia mempunyai bahagian dalam dan bahagian luar.</p>
      <p>Di sini garis bertemu semula ${M.SHAPES.length} kali: sebuah ${list(M.SHAPES.map(s => s[0]))}.</p>
      <p>Bulatan tidak mempunyai sisi lurus. Segi tiga mempunyai ${M.SHAPES[2][1]}. Segi empat sama dan segi empat tepat masing-masing mempunyai ${M.SHAPES[1][1]}.</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "Empat garis yang bertemu semula",
  },
  {
    kicker: "1.4 · Gred 2–4", title: "Rupa geometri dan rupa organik", sub: "rupa yang diukur dan rupa yang bebas",
    body: `
      <p class="lede">Rupa terdiri daripada dua keluarga besar.</p>
      <p>Rupa <b>geometri</b> tepat dan sekata, seperti ${list(M.GEOMETRIC)}. Anda boleh membuatnya dengan pembaris atau jangka lukis.</p>
      <p>Rupa <b>organik</b> bebas dan tidak sekata, seperti ${list(M.ORGANIC)}. Itulah rupa yang kita temui dalam alam semula jadi.</p>
      <p>Banyak karya seni menggunakan kedua-duanya. Lukisan bandar mungkin penuh dengan rupa geometri; lukisan taman, dengan rupa organik.</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "Dua keluarga rupa",
  },
  {
    kicker: "1.5 · Gred 3–5", title: "Garis kontur", sub: "melukis tepi sesuatu benda",
    body: `
      <p class="lede"><b>Garis kontur</b> mengikut tepi sesuatu benda.</p>
      <p>Untuk melukis kontur, lihat tepi objek itu. Gerakkan mata anda perlahan-lahan sepanjangnya. Biarkan pensel anda bergerak dengan cara yang sama, pada kelajuan yang sama.</p>
      <p>Lihat objek itu lebih daripada kertas. Garisnya mungkin bergoyang. Tidak mengapa: lukisan kontur menunjukkan betapa teliti anda melihat.</p>
      <p>Garis dalaman, seperti lipatan lengan baju, juga boleh menjadi kontur.</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "Mengikut tepi sebuah pasu",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `Garis ${k}.`, facts: () => [['kind', k], ["salah satu daripada", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "Kertas: ruang tempat lukisan dibuat.", facts: () => [['shape', 'rectangle']] },
  walk: { text: "Lintasan yang telah dilalui titik itu setakat ini.", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "Satu titik yang bergerak. Tempat yang telah dilaluinya ialah garis.", facts: () => [['makes', "satu garis"]] },
  page1: { text: "Enam garis, satu di bawah yang lain.", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "Terbaring, seperti tanah.", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "Berdiri, seperti pokok.", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "Condong, seolah-olah hendak tumbang atau berlari.", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "Empat garis yang bertemu semula.", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `Sebuah ${k}: garis yang bertemu semula.`, facts: () => [["sisi lurus", `${n}`]] }])),
  geometric: { text: "Rupa yang tepat, dibuat dengan mengukur.", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "Rupa yang bebas, seperti yang ada dalam alam semula jadi.", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "Tepi rupa organik melengkung dan membengkok.", facts: () => [["sisi lurus", '0']] },
  vase: { text: "Benda yang sedang dilukis.", facts: () => [['form', "sebuah pepejal"]] },
  eye: { text: "Lihat tepinya, perlahan-lahan.", facts: () => [["lihat", "objek"]] },
  drawing: { text: "Satu garis yang mengikut tepi.", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};
