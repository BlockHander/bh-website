// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 4", title: "Cahaya dan bunyi", sub: "goncangkannya untuk mendengar, sinarinya untuk melihat",
    body: `
      <p class="lede">Pukul sebuah gendang. Kulitnya bergoncang. Anda mendengar bunyi.</p>
      <p>Letakkan sedikit beras di atasnya. Beras itu melompat setiap kali anda memukulnya.</p>
      <p>Goncangan itu menghasilkan bunyi. Dan bunyi boleh membuat benda bergoncang.</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "Gendang dan beras yang melompat",
  },
  {
    kicker: "4.1 · Tahun 1", title: "Goncang untuk menghasilkan bunyi", sub: "tali yang dipetik",
    body: `
      <p class="lede">Petik seutas tali yang tegang. Ia bergoncang ke depan dan ke belakang dengan sangat laju.</p>
      <p>Semasa ia bergoncang, anda mendengarnya. Apabila ia berhenti bergoncang, bunyi pun berhenti.</p>
      <p>Goncangan laju ke depan dan ke belakang dipanggil <b>bergetar</b>. Bunyi datang daripada benda yang bergetar.</p>
      <p>Sentuh tekak anda dan berdengung. Bolehkah anda rasa ia bergetar?</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "Tali yang dipetik",
  },
  {
    kicker: '4.2 · Grade 1', title: "Kita melihat dengan cahaya", sub: "sebiji bola dalam kotak gelap",
    body: `
      <p class="lede">Sebiji bola berada dalam kotak yang tertutup. Di dalamnya gelap. Anda tidak dapat melihat bola itu.</p>
      <p>Hidupkan lampu suluh. Cahaya menyinari bola. Cahaya itu terpantul daripada bola dan masuk ke mata anda.</p>
      <p>Sekarang anda melihatnya. Kita hanya boleh melihat benda apabila ada <b>cahaya</b>.</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "Gelap, kemudian cerah",
  },
  {
    kicker: "4.3 · Tahun 1", title: "Menembusi atau terhalang", sub: "lutsinar, keruh dan legap",
    body: `
      <p class="lede">Suluh cahaya ke dinding. Letakkan sekeping kepingan di tengah jalan.</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b> ialah ${s.kind}: ${s.pass === 1 ? "hampir semua cahaya menembusinya" : s.pass > 0 ? "sebahagian cahaya menembusinya" : "tiada cahaya menembusinya"}.</li>`).join('')}</ul>
      <p>Apabila cahaya terhalang, tempat gelap tertinggal di belakangnya. Tempat gelap itu ialah <b>bayang-bayang</b>.</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "Tiga kepingan dalam alur cahaya",
  },
  {
    kicker: "4.4 · Tahun 1", title: "Cermin", sub: "cahaya terpantul",
    body: `
      <p class="lede">Cahaya mengenai cermin dan terpantul.</p>
      <p>Apabila cermin menghadap cahaya, ia menghantar cahaya itu terus kembali. Putar cermin sedikit. Cahaya pergi ke arah baharu.</p>
      <p>Putar dengan tepat, dan cahaya mengenai sasaran.</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "Cermin mengarahkan cahaya",
  },
  {
    kicker: "4.5 · Tahun 1", title: "Bercakap dari jauh", sub: "menghantar mesej dengan bunyi atau cahaya",
    body: `
      <p class="lede">Bercakap ke dalam cawan. Suara anda menggoncang tali. Goncangan itu merambat sepanjang tali ke cawan yang satu lagi.</p>
      <p>Kawan anda mendengar anda dari jauh.</p>
      <p>Anda juga boleh menghantar mesej dengan cahaya. Kelipkan lampu suluh ${M.BLINKS5} kali. Itu boleh bermaksud “Saya ada di sini.”</p>
      <p>Manusia mencipta banyak alat untuk bercakap dari jauh, seperti telefon dan lampu di atas kapal.</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "Telefon cawan dan isyarat lampu suluh",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "Pukul, dan kulitnya bergoncang.", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "Kayu memukul gendang.", facts: () => [["memukul satu pusingan", `${M.HITS0}`]] },
  grains0: { text: "Beras di atas kulit melompat apabila ia bergoncang.", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "Tiang menahan tali supaya tegang.", facts: () => [] },
  string1: { text: "Apabila dipetik, ia bergetar dan menghasilkan bunyi.", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "Apabila tertutup, di dalamnya gelap.", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "Anda melihatnya apabila cahaya terpantul daripadanya ke mata anda.", facts: s => [["bolehkah anda melihatnya?", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "Lampu suluh menghasilkan cahaya.", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "Cahaya menyinari dinding.", facts: () => [] },
  wall3: { text: "Terang di tempat cahaya jatuh; gelap dalam bayang-bayang.", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "Ada kepingan yang membenarkan cahaya menembusinya. Ada yang menghalangnya.", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["ia ialah", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "Cahaya menyinari cermin.", facts: () => [] },
  mirror4: { text: "Cahaya terpantul. Putar untuk mengarahkannya.", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "Cahaya sampai ke sasaran apabila cermin diputar dengan tepat.", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "Suara anda menggoncang tali. Kawan anda mendengarnya.", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "Kelipan cahaya membawa mesej.", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
