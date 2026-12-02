// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 4", title: "Cahaya dan bunyi", sub: "getarkan untuk mendengarnya, sinari untuk melihatnya",
    body: `
      <p class="lede">Pukul sebuah drum. Kulitnya bergetar. Kamu mendengar bunyi.</p>
      <p>Taruh sedikit beras di atasnya. Beras melompat setiap kali kamu memukulnya.</p>
      <p>Getaran membuat bunyi. Dan bunyi juga bisa membuat benda bergetar.</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "Drum dan beras yang melompat",
  },
  {
    kicker: "4.1 · Kelas 1", title: "Bergetar membuat bunyi", sub: "seutas senar yang dipetik",
    body: `
      <p class="lede">Petik senar yang kencang. Senar itu bergetar bolak-balik dengan sangat cepat.</p>
      <p>Selama senar bergetar, kamu mendengarnya. Saat senar berhenti bergetar, bunyinya juga berhenti.</p>
      <p>Gerak bolak-balik yang cepat disebut <b>bergetar</b>. Bunyi berasal dari benda yang bergetar.</p>
      <p>Sentuh lehermu lalu bersenandunglah. Bisakah kamu merasakan getarannya?</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "Dawai yang dipetik",
  },
  {
    kicker: '4.2 · Grade 1', title: "Kita melihat dengan cahaya", sub: "sebuah bola dalam kotak gelap",
    body: `
      <p class="lede">Sebuah bola ada di dalam kotak tertutup. Di dalamnya gelap. Kamu tidak bisa melihat bola itu.</p>
      <p>Nyalakan senter. Cahaya menyinari bola. Cahaya memantul dari bola dan masuk ke matamu.</p>
      <p>Sekarang kamu melihatnya. Kita hanya bisa melihat benda saat ada <b>cahaya</b>.</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "Gelap, lalu terang",
  },
  {
    kicker: "4.3 · Kelas 1", title: "Tembus atau terhalang", sub: "bening, keruh, dan buram",
    body: `
      <p class="lede">Sinari sebuah dinding dengan cahaya. Taruh selembar bahan di tengah jalannya.</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b> itu ${s.kind}: ${s.pass === 1 ? "hampir semua cahaya tembus" : s.pass > 0 ? "sebagian cahaya tembus" : "tidak ada cahaya yang tembus"}.</li>`).join('')}</ul>
      <p>Saat cahaya terhalang, ada bagian gelap di belakangnya. Bagian gelap itu disebut <b>bayangan</b>.</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "Tiga lembar dalam berkas cahaya",
  },
  {
    kicker: "4.4 · Kelas 1", title: "Cermin", sub: "cahaya memantul",
    body: `
      <p class="lede">Cahaya mengenai cermin dan memantul.</p>
      <p>Jika cermin menghadap cahaya, cahaya dikirim lurus kembali. Putar cermin sedikit. Cahaya pergi ke arah yang baru.</p>
      <p>Putar dengan tepat, dan cahaya mengenai sasaran.</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "Cermin mengarahkan cahaya",
  },
  {
    kicker: "4.5 · Kelas 1", title: "Berbicara dari jauh", sub: "mengirim pesan dengan bunyi atau cahaya",
    body: `
      <p class="lede">Bicaralah ke dalam sebuah cangkir. Suaramu menggetarkan benang. Getaran itu merambat sepanjang benang ke cangkir yang lain.</p>
      <p>Temanmu mendengarmu, dari jauh.</p>
      <p>Kamu juga bisa mengirim pesan dengan cahaya. Kedipkan senter ${M.BLINKS5} kali. Itu bisa berarti “Aku di sini.”</p>
      <p>Orang membuat banyak alat untuk berbicara dari jauh, seperti telepon dan lampu di kapal.</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "Telepon cangkir dan isyarat senter",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "Pukul drumnya, dan kulitnya bergetar.", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "Stik memukul drum.", facts: () => [["memukul satu putaran", `${M.HITS0}`]] },
  grains0: { text: "Beras di kulit drum melompat saat kulitnya bergetar.", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "Tiang menahan senar tetap kencang.", facts: () => [] },
  string1: { text: "Saat dipetik, senar bergetar dan menghasilkan bunyi.", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "Saat tertutup, bagian dalamnya gelap.", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "Kamu melihatnya saat cahaya memantul darinya ke matamu.", facts: s => [["bisakah kamu melihatnya?", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "Senter menghasilkan cahaya.", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "Cahaya menyinari dinding.", facts: () => [] },
  wall3: { text: "Terang di tempat cahaya jatuh; gelap di dalam bayangan.", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "Ada lembaran yang meneruskan cahaya. Ada yang menghalanginya.", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["ia adalah", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "Cahaya menyinari cermin.", facts: () => [] },
  mirror4: { text: "Cahaya memantul. Putar cermin untuk mengarahkannya.", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "Cahaya sampai ke sasaran saat cermin diputar dengan tepat.", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "Suaramu menggetarkan benang. Temanmu mendengarnya.", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "Kedipan cahaya membawa pesan.", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
