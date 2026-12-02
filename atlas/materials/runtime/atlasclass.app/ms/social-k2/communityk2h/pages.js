// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Komuniti saya", sub: "tempat, pembantu dan cara bergerak",
    body: `
      <p class="lede"><b>Komuniti</b> ialah tempat orang tinggal, bekerja dan bermain bersama-sama.</p>
      <p>Ia terdiri daripada rumah, sekolah dan kedai. Yang paling penting, ia ialah <b>orang</b>nya.</p>
      <p>Jiran saling membantu.</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "Jalan kita",
  },
  {
    kicker: '4.1', title: "Tempat dalam komuniti", sub: "tempat orang tinggal, belajar, bekerja dan bermain",
    body: `
      <p class="lede">Setiap tempat dalam komuniti mempunyai tugas.</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b> ialah ${what}.</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "Tempat di bandar",
  },
  {
    kicker: '4.2', title: "Pembantu komuniti", sub: "orang yang kerjanya membantu kita semua",
    body: `
      <p class="lede">Ramai orang bekerja untuk membantu seluruh komuniti.</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b> ${what}.</li>`).join('')}</ul>
      <p>Anda juga boleh membantu: berbaik hati, dan patuhi peraturan.</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "Trak bomba keluar",
  },
  {
    kicker: '4.3', title: "Bandar raya, pinggir bandar dan luar bandar", sub: "tiga jenis komuniti",
    body: `
      <p class="lede">Komuniti tidak semuanya sama.</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>Ladang di kawasan luar bandar menanam banyak makanan yang dimakan oleh orang di bandar raya.</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "Dari bandar raya ke luar bandar",
  },
  {
    kicker: '4.4', title: "Bergerak ke sana sini", sub: "orang dan barang bergerak dari satu tempat ke tempat lain",
    body: `
      <p class="lede">Orang perlu pergi dari satu tempat ke tempat lain.</p>
      <p>Mereka berjalan kaki, menunggang basikal, memandu kereta, atau menaiki bas atau kereta api.</p>
      <p>Sebuah bas membawa ramai orang sekali gus. Bas berhenti di perhentian bas. Di sini ${M.WAITING4.join(', then ')} orang menaiki bas: ${M.RIDERS4} penumpang kesemuanya.</p>
      <p>Lori, kereta api, kapal dan kapal terbang juga membawa <b>barangan</b>, seperti makanan dan mainan.</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "Laluan bas",
  },
  {
    kicker: '4.5', title: "Menjadikannya lebih baik", sub: "bekerjasama untuk komuniti kita",
    body: `
      <p class="lede">Orang boleh menjadikan komuniti mereka tempat yang lebih baik.</p>
      <p>Di sini, jiran membersihkan taman. Mereka mengutip ${M.TRASH5} keping sampah. Kemudian mereka menanam ${M.TREES5} pokok baharu.</p>
      <p>Apabila kita bekerjasama, kerja yang besar dapat disiapkan.</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "Gotong-royong membersihkan taman",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "Rumah, sebuah sekolah dan sebuah kedai di satu jalan.", facts: () => [['places', '5']] },
  people0: { text: "Orang yang tinggal dan bekerja di sini.", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "Setiap tempat mempunyai tugas.", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "Tempat yang disebut sekarang.", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "Trak bomba menunggu di sini.", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "Seseorang di sini memerlukan bantuan.", facts: () => [['called', "balai bomba"]] },
  truck2: { text: "Anggota bomba memandu untuk membantu.", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "Anggota bomba memastikan orang selamat.", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "Lebih ramai pembantu dalam komuniti.", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `Bandar raya: ${M.KINDS3[0][1]}.`, facts: () => [['kind', 'city']] },
  suburb3: { text: `Pinggir bandar: ${M.KINDS3[1][1]}.`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `Luar bandar: ${M.KINDS3[2][1]}.`, facts: () => [['kind', 'rural']] },
  car3: { text: "Kereta memandu dari bandar raya ke luar bandar.", facts: s => [["kini dalam", M.kind3(s.c)]] },
  route4: { text: "Bas memandu mengikut laluan yang sama berulang kali.", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "Orang menunggu di perhentian.", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "Sebuah bas membawa ramai orang.", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "Taman adalah untuk semua orang.", facts: () => [["dikongsi oleh", "komuniti"]] },
  bin5: { text: "Sampah dimasukkan ke dalam tong.", facts: s => [["dikutip", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "Sampah di atas rumput.", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "Jiran bekerjasama.", facts: () => [['neighbors', '3']] },
  trees5: { text: "Pokok baharu untuk taman.", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs
