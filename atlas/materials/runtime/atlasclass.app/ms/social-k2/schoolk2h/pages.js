// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 1", title: "Saya dan sekolah saya", sub: "kumpulan, peraturan dan bergilir-gilir",
    body: `
      <p class="lede">Anda seorang diri. Anda juga sebahagian daripada sebuah kelas.</p>
      <p>Kelas ini mempunyai ${M.KIDS0} kanak-kanak dan seorang guru. Kanak-kanak merah ialah <b>saya</b>.</p>
      <p>Apabila saya mahu bercakap, saya angkat tangan.</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Bilik darjah saya",
  },
  {
    kicker: '1.1', title: "Saya milik banyak kumpulan", sub: "daripada saya kepada komuniti saya",
    body: `
      <p class="lede">Sebuah <b>kumpulan</b> ialah beberapa orang yang bersama-sama.</p>
      <p>Saya berada dalam banyak kumpulan. Setiap satu lebih besar daripada yang sebelumnya.</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>Semua orang dalam kumpulan membantunya, bukan hanya ketuanya.</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "Saya, dan kumpulan di sekeliling saya",
  },
  {
    kicker: '1.2', title: "Mengapa kita ada peraturan", sub: "peraturan memastikan kita selamat dan adil",
    body: `
      <p class="lede">Sebuah <b>peraturan</b> memberitahu kita apa yang perlu dibuat.</p>
      <p>Peraturan memastikan kita <b>selamat</b>. Peraturan membantu keadaan menjadi <b>adil</b>.</p>
      <p>Di sini peraturannya ialah: berjalan berbaris, seorang demi seorang. Maka tiada siapa yang ditolak di pintu.</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "Seorang demi seorang",
  },
  {
    kicker: '1.3', title: "Peraturan di banyak tempat", sub: "di sekolah, di rumah, di jalan",
    body: `
      <p class="lede">Ada peraturan di banyak tempat, bukan hanya di sekolah.</p>
      <ul class="rules">
        <li><b>Di rumah:</b> simpan mainan anda.</li>
        <li><b>Di taman:</b> bergilir-gilir menaiki gelongsor.</li>
        <li><b>Di jalan:</b> kereta berhenti di tanda berhenti. Orang melintas di lintasan pejalan kaki.</li>
      </ul>
      <p>Peraturan untuk seluruh bandar atau negara dipanggil <b>undang-undang</b>.</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "Berhenti, kemudian melintas",
  },
  {
    kicker: '1.4', title: "Orang yang bertanggungjawab", sub: "pemimpin membantu kita mematuhi peraturan",
    body: `
      <p class="lede">Ada orang yang <b>bertanggungjawab</b>. Mereka mempunyai tugas.</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li><b>${who}</b> bertanggungjawab ke atas ${where}. ${who} ${job}.</li>`).join('')}</ul>
      <p>Kita mendengar cakap mereka. Mereka membantu menjaga keselamatan kita.</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "Siapa yang bertanggungjawab, dan di mana",
  },
  {
    kicker: '1.5', title: "Bergilir-gilir bercakap", sub: "dengar, kemudian kongsi",
    body: `
      <p class="lede">Dalam kumpulan, kita <b>bergilir-gilir</b> bercakap.</p>
      <p>Seorang kanak-kanak memegang tongkat bercakap dan bercakap. Semua yang lain mendengar. Kemudian tongkat itu diberikan kepada kanak-kanak seterusnya.</p>
      <p>Kawan-kawan mungkin berfikir perkara yang berbeza. Tidak mengapa. Kita mendengar dan berbudi bahasa.</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "Mengelilingi bulatan",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "Bilik darjah ialah tempat untuk belajar bersama-sama.", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "Semua orang dalam kelas.", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "Seorang kanak-kanak: saya. Saya angkat tangan untuk bercakap.", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "Guru membantu kelas belajar.", facts: () => [["bertanggungjawab ke atas", "kelas"]] },
  me1: { text: "Kumpulan yang paling kecil ialah saya sahaja.", facts: () => [['people', '1']] },
  family1: { text: "Keluarga saya: orang yang tinggal bersama saya.", facts: () => [['group', 'family']] },
  class1: { text: "Kelas saya: rakan sekelas dan guru saya.", facts: () => [['group', 'class']] },
  school1: { text: "Sekolah saya: semua kelas bersama-sama.", facts: () => [['group', 'school']] },
  town1: { text: "Komuniti saya: orang yang tinggal dan bekerja berhampiran saya.", facts: () => [['group', 'community']] },
  door2: { text: "Hanya seorang kanak-kanak muat melaluinya pada satu masa.", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "Peraturannya: berjalan berbaris, seorang demi seorang.", facts: s => [["sebaris", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "Lintasan pejalan kaki menunjukkan tempat untuk melintas.", facts: () => [["melintas di", "lintasan pejalan kaki"]] },
  stop3: { text: "Tanda berhenti ialah peraturan untuk pemandu.", facts: () => [['drivers', 'stop']] },
  car3: { text: "Kereta berhenti dan menunggu.", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "Tengok kiri dan kanan. Melintas apabila kereta berhenti.", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["bertanggungjawab ke atas", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["bertanggungjawab ke atas", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "atas: berhenti" : 'down']] },
  circle5: { text: "Seorang bercakap. Yang lain mendengar.", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "Tongkat bercakap bergerak mengelilingi bulatan.", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs
