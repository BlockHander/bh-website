// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 1", title: "Aku dan sekolahku", sub: "kelompok, aturan, dan bergiliran",
    body: `
      <p class="lede">Kamu adalah satu orang. Kamu juga bagian dari sebuah kelas.</p>
      <p>Kelas ini punya ${M.KIDS0} anak dan satu guru. Anak berwarna merah adalah <b>aku</b>.</p>
      <p>Kalau aku ingin bicara, aku mengangkat tangan.</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Ruang kelasku",
  },
  {
    kicker: '1.1', title: "Aku bagian dari kelompok", sub: "dari aku sampai lingkunganku",
    body: `
      <p class="lede">Sebuah <b>kelompok</b> adalah beberapa orang yang bersama-sama.</p>
      <p>Aku ada di banyak kelompok. Setiap kelompok lebih besar dari yang sebelumnya.</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>Semua orang dalam kelompok membantu kelompoknya, bukan hanya pemimpinnya.</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "Aku, dan kelompok-kelompok di sekitarku",
  },
  {
    kicker: '1.2', title: "Mengapa ada aturan", sub: "aturan menjaga kita tetap aman dan adil",
    body: `
      <p class="lede">Sebuah <b>aturan</b> memberi tahu kita apa yang harus dilakukan.</p>
      <p>Aturan menjaga kita tetap <b>aman</b>. Aturan membantu segala hal menjadi <b>adil</b>.</p>
      <p>Di sini aturannya: berjalan dalam barisan, satu per satu. Dengan begitu tidak ada yang terdorong di pintu.</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "Satu per satu",
  },
  {
    kicker: '1.3', title: "Aturan di banyak tempat", sub: "di sekolah, di rumah, di jalan",
    body: `
      <p class="lede">Ada aturan di banyak tempat, bukan hanya di sekolah.</p>
      <ul class="rules">
        <li><b>Di rumah:</b> simpan mainanmu.</li>
        <li><b>Di taman:</b> bergiliran main perosotan.</li>
        <li><b>Di jalan:</b> mobil berhenti di rambu berhenti. Orang menyeberang di zebra cross.</li>
      </ul>
      <p>Aturan untuk seluruh kota atau negara disebut <b>hukum</b>.</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "Berhenti, lalu menyeberang",
  },
  {
    kicker: '1.4', title: "Orang yang bertanggung jawab", sub: "pemimpin membantu kita menaati aturan",
    body: `
      <p class="lede">Ada orang yang <b>bertanggung jawab</b>. Mereka punya tugas.</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li><b>${who}</b> bertanggung jawab atas ${where}. ${who} ${job}.</li>`).join('')}</ul>
      <p>Kita mendengarkan mereka. Mereka membantu menjaga kita tetap aman.</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "Siapa yang bertanggung jawab, dan di mana",
  },
  {
    kicker: '1.5', title: "Bergiliran bicara", sub: "dengarkan, lalu berbagi",
    body: `
      <p class="lede">Dalam kelompok, kita <b>bergiliran</b> bicara.</p>
      <p>Satu anak memegang tongkat bicara dan bicara. Semua yang lain mendengarkan. Lalu tongkat diberikan kepada anak berikutnya.</p>
      <p>Teman bisa berpikir berbeda-beda. Tidak apa-apa. Kita mendengarkan dan bersikap baik.</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "Mengelilingi lingkaran",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "Ruang kelas adalah tempat belajar bersama.", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "Semua orang di kelas.", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "Satu anak: aku. Aku mengangkat tangan untuk bicara.", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "Guru membantu kelas belajar.", facts: () => [["bertanggung jawab atas", "kelas"]] },
  me1: { text: "Kelompok terkecil hanyalah aku.", facts: () => [['people', '1']] },
  family1: { text: "Keluargaku: orang-orang yang tinggal bersamaku.", facts: () => [['group', 'family']] },
  class1: { text: "Kelasku: teman sekelas dan guruku.", facts: () => [['group', 'class']] },
  school1: { text: "Sekolahku: semua kelas bersama-sama.", facts: () => [['group', 'school']] },
  town1: { text: "Lingkunganku: orang-orang yang tinggal dan bekerja di dekatku.", facts: () => [['group', 'community']] },
  door2: { text: "Hanya satu anak yang muat lewat dalam satu waktu.", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "Aturannya: berjalan dalam barisan, satu per satu.", facts: s => [["berbaris", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "Zebra cross menunjukkan tempat untuk menyeberang.", facts: () => [["menyeberang di", "zebra cross"]] },
  stop3: { text: "Rambu berhenti adalah aturan untuk pengemudi.", facts: () => [['drivers', 'stop']] },
  car3: { text: "Mobil berhenti dan menunggu.", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "Lihat kiri dan kanan. Menyeberanglah saat mobil berhenti.", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["bertanggung jawab atas", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["bertanggung jawab atas", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "naik: berhenti" : 'down']] },
  circle5: { text: "Satu bicara. Yang lain mendengarkan.", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "Tongkat bicara berpindah mengelilingi lingkaran.", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs
