// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 5", title: "Bagian tumbuhan dan hewan", sub: "bagian yang membantu mereka hidup",
    body: `
      <p class="lede">Tumbuhan punya bagian-bagian. Hewan juga punya bagian-bagian.</p>
      <p>Setiap bagian punya tugas. Bagian-bagian itu membantu mendapatkan apa yang dibutuhkan dan tetap aman.</p>
      <p>Lihat tumbuhan itu tumbuh. Cari ${M.PARTS.length} bagiannya: ${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Sebuah tumbuhan dan bagian-bagiannya",
  },
  {
    kicker: '5.1 · Grade 1', title: "Bagian tumbuhan", sub: "apa yang dilakukan setiap bagian",
    body: `
      <p class="lede">Setiap bagian tumbuhan punya tugas.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>Lihat airnya. Air masuk lewat akar, naik lewat batang, dan keluar ke daun.</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "Air bergerak naik dalam tumbuhan",
  },
  {
    kicker: '5.2 · Grade 1', title: "Bagian hewan", sub: "untuk bergerak, merasakan, dan tetap aman",
    body: `
      <p class="lede">Hewan punya bagian yang membantu mereka hidup.</p>
      <p>Kelinci punya <b>kaki</b> kuat untuk melompat dan berlari. Ia punya <b>mata</b> untuk melihat dan <b>telinga</b> panjang untuk mendengar.</p>
      <p>Kura-kura punya <b>cangkang</b> yang keras. Saat bahaya datang, ia menarik kepalanya ke dalam.</p>
      <p>Sayap, sirip, cakar, dan bulu membantu hewan lain.</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "Seekor kelinci dan seekor kura-kura",
  },
  {
    kicker: "5.3 · Kelas 1", title: "Meniru alam", sub: "gagasan dari tumbuhan dan hewan",
    body: `
      <p class="lede">Buah berduri adalah wadah biji yang dipenuhi kait kecil.</p>
      <p>Kait itu menyangkut di bulu hewan. Begitulah biji terbawa jauh.</p>
      <p>Pada ${M.IDEA_YEAR3}, seorang pria bernama George de Mestral pulang dari berjalan-jalan bersama anjingnya. Buah-buah berduri menempel di seluruh bulu anjing itu.</p>
      <p>Ia membuat pita dengan kait kecil di satu sisi dan lingkaran di sisi lainnya. Kita menyebutnya <b>perekat kait dan lingkaran</b>. Mungkin ada di sepatumu!</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "Buah berduri dan perekat kait dan lingkaran",
  },
  {
    kicker: "5.4 · Kelas 1", title: "Induk membantu anaknya", sub: "memanggil dan menyuapi",
    body: `
      <p class="lede">Anak burung belum bisa mencari makanan.</p>
      <p>${M.CHICKS4} anak burung membuka paruh dan berkicau. Induknya mendengar. Ia terbang ke sarang membawa makanan.</p>
      <p>Banyak induk menyuapi anaknya, menghangatkan mereka, dan menjaga mereka tetap aman. Anak hewan menangis atau berseru saat butuh bantuan.</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "Seekor induk burung menyuapi anak-anaknya",
  },
  {
    kicker: "5.5 · Kelas 1", title: "Seperti induknya", sub: "mirip, tetapi tidak persis",
    body: `
      <p class="lede">Anak hewan terlihat sangat mirip dengan induknya.</p>
      <p>${M.PUPS5} anak ini punya bentuk yang sama dengan induknya. Mereka punya empat kaki, satu ekor, dan dua telinga.</p>
      <p>Tetapi mereka tidak persis sama. Satu punya bulu gelap. Satu punya telinga terkulai. Mereka juga lebih kecil.</p>
      <p>Tumbuhan muda mirip dengan tumbuhan induknya dengan cara yang sama.</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "Seekor induk dan anak-anaknya",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "Akar tumbuh ke bawah masuk ke dalam tanah.", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "Setiap bagian punya tugas.", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "Akar menyerap air dari tanah.", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "Batang, daun, dan bunga.", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "Air naik dari akar ke daun.", facts: () => [['path', "akar, batang, daun"]] },
  animal2: { text: "Kaki untuk bergerak. Mata untuk melihat. Telinga untuk mendengar.", facts: () => [['legs', '4'], ['ears', "2, panjang"]] },
  turtle2: { text: "Cangkang yang keras menjaganya tetap aman.", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "Rambut halus. Kait menyangkut di sana.", facts: () => [] },
  burr3: { text: "Wadah biji dengan kait kecil.", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "Kait di satu sisi, lingkaran di sisi lainnya.", facts: () => [['idea', `${M.IDEA_YEAR3}, dari buah berduri`]] },
  nest4: { text: "Anak-anak burung tetap di sarang.", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "Mereka berkicau dengan paruh terbuka.", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "Induknya membawa makanan.", facts: () => [['food', "seekor cacing"]] },
  parent5: { text: "Hewan dewasa.", facts: () => [['size', 'big']] },
  young5: { text: "Seperti induknya, tetapi tidak persis.", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `bulu ${p.coat === 'dark' ? 'dark' : 'light'}, telinga ${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};
