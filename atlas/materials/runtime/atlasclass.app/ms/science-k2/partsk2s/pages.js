// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 5", title: "Bahagian tumbuhan dan haiwan", sub: "bahagian yang membantu mereka hidup",
    body: `
      <p class="lede">Sebatang tumbuhan mempunyai bahagian. Seekor haiwan juga mempunyai bahagian.</p>
      <p>Setiap bahagian mempunyai tugas. Bahagian itu membantunya mendapat apa yang diperlukan dan kekal selamat.</p>
      <p>Lihat tumbuhan itu membesar. Cari ${M.PARTS.length} bahagiannya: ${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Sebatang tumbuhan dan bahagiannya",
  },
  {
    kicker: '5.1 · Grade 1', title: "Bahagian tumbuhan", sub: "apa yang dilakukan oleh setiap bahagian",
    body: `
      <p class="lede">Setiap bahagian tumbuhan mempunyai tugas.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>Perhatikan air itu. Ia masuk melalui akar, naik melalui batang, dan keluar ke daun.</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "Air bergerak naik dalam tumbuhan",
  },
  {
    kicker: '5.2 · Grade 1', title: "Bahagian haiwan", sub: "untuk bergerak, untuk mengesan, untuk kekal selamat",
    body: `
      <p class="lede">Haiwan mempunyai bahagian yang membantu mereka hidup.</p>
      <p>Seekor arnab mempunyai <b>kaki</b> yang kuat untuk melompat dan berlari. Ia mempunyai <b>mata</b> untuk melihat dan <b>telinga</b> yang panjang untuk mendengar.</p>
      <p>Seekor kura-kura mempunyai <b>tempurung</b> yang keras. Apabila bahaya datang, ia menarik kepalanya ke dalam.</p>
      <p>Sayap, sirip, cakar dan bulu membantu haiwan lain.</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "Seekor arnab dan seekor kura-kura",
  },
  {
    kicker: "5.3 · Tahun 1", title: "Tiru alam semula jadi", sub: "idea daripada tumbuhan dan haiwan",
    body: `
      <p class="lede">Buah berduri ialah sarung biji benih yang diliputi cangkuk kecil.</p>
      <p>Cangkuk itu tersangkut pada bulu haiwan. Begitulah biji benih dibawa jauh.</p>
      <p>Pada ${M.IDEA_YEAR3}, seorang lelaki bernama George de Mestral pulang dari berjalan-jalan dengan anjingnya. Buah berduri melekat pada seluruh bulu anjing itu.</p>
      <p>Dia membuat pita dengan cangkuk kecil di sebelah dan gelung di sebelah lagi. Kita memanggilnya <b>pita cangkuk dan gelung</b>. Mungkin ia ada pada kasut anda!</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "Buah berduri dan pita cangkuk dan gelung",
  },
  {
    kicker: "5.4 · Tahun 1", title: "Ibu bapa membantu anak mereka", sub: "memanggil dan menyuap",
    body: `
      <p class="lede">Anak burung belum boleh mencari makanan.</p>
      <p>${M.CHICKS4} anak burung membuka paruh dan memanggil. Induknya mendengar mereka. Ia terbang ke sarang membawa makanan.</p>
      <p>Ramai induk menyuap anak mereka, memanaskan mereka dan menjaga mereka supaya selamat. Anak haiwan menangis atau memanggil apabila memerlukan bantuan.</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "Seekor induk burung menyuap anaknya",
  },
  {
    kicker: "5.5 · Tahun 1", title: "Seperti ibu bapa mereka", sub: "serupa, tetapi tidak sama sepenuhnya",
    body: `
      <p class="lede">Anak haiwan kelihatan sangat serupa dengan ibu bapanya.</p>
      <p>${M.PUPS5} anak ini mempunyai bentuk yang sama seperti induknya. Mereka mempunyai empat kaki, ekor dan dua telinga.</p>
      <p>Tetapi mereka tidak sama sepenuhnya. Seekor berbulu gelap. Seekor lagi bertelinga lembik. Mereka juga lebih kecil.</p>
      <p>Anak tumbuhan serupa dengan tumbuhan induknya dengan cara yang sama.</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "Seekor induk dan anak-anaknya",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "Akar tumbuh ke bawah ke dalam tanah.", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "Setiap bahagian mempunyai tugas.", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "Akar menyerap air daripada tanah.", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "Batang, daun dan bunga.", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "Air naik dari akar ke daun.", facts: () => [['path', "akar, batang, daun"]] },
  animal2: { text: "Kaki untuk bergerak. Mata untuk melihat. Telinga untuk mendengar.", facts: () => [['legs', '4'], ['ears', "2, panjang"]] },
  turtle2: { text: "Tempurung yang keras menjaganya selamat.", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "Bulu halus. Cangkuk tersangkut padanya.", facts: () => [] },
  burr3: { text: "Sarung biji benih dengan cangkuk kecil.", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "Cangkuk di satu sisi, gelung di sisi lagi.", facts: () => [['idea', `${M.IDEA_YEAR3}, daripada buah berduri`]] },
  nest4: { text: "Anak burung kekal dalam sarang.", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "Mereka memanggil dengan paruh terbuka.", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "Induk membawa makanan.", facts: () => [['food', "seekor cacing"]] },
  parent5: { text: "Haiwan dewasa.", facts: () => [['size', 'big']] },
  young5: { text: "Seperti induknya, tetapi tidak sama sepenuhnya.", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `bulu ${p.coat === 'dark' ? 'dark' : 'light'}, telinga ${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};
