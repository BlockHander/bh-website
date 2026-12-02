// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Lingkunganku", sub: "tempat, penolong, dan cara bepergian",
    body: `
      <p class="lede"><b>Masyarakat</b> adalah tempat orang tinggal, bekerja, dan bermain bersama.</p>
      <p>Masyarakat adalah rumah-rumah, sekolah, dan toko-toko. Yang terpenting, masyarakat adalah <b>orang-orangnya</b>.</p>
      <p>Para tetangga saling membantu.</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "Jalan kita",
  },
  {
    kicker: '4.1', title: "Tempat-tempat dalam masyarakat", sub: "tempat orang tinggal, belajar, bekerja, dan bermain",
    body: `
      <p class="lede">Setiap tempat dalam masyarakat punya tugas.</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b> adalah ${what}.</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "Tempat-tempat di kota",
  },
  {
    kicker: '4.2', title: "Penolong masyarakat", sub: "orang-orang yang pekerjaannya membantu kita semua",
    body: `
      <p class="lede">Banyak orang bekerja untuk membantu seluruh masyarakat.</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b> ${what}.</li>`).join('')}</ul>
      <p>Kamu juga bisa membantu: bersikaplah baik, dan taati aturan.</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "Mobil pemadam kebakaran berangkat",
  },
  {
    kicker: '4.3', title: "Kota, pinggiran kota, dan desa", sub: "tiga jenis masyarakat",
    body: `
      <p class="lede">Masyarakat tidak semuanya sama.</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>Pertanian di daerah pedesaan menghasilkan sebagian besar makanan yang dimakan orang di kota.</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "Dari kota ke desa",
  },
  {
    kicker: '4.4', title: "Bepergian", sub: "orang dan barang berpindah dari satu tempat ke tempat lain",
    body: `
      <p class="lede">Orang perlu pergi dari satu tempat ke tempat lain.</p>
      <p>Mereka berjalan kaki, naik sepeda, mengendarai mobil, atau naik bus atau kereta.</p>
      <p>Satu bus membawa banyak orang sekaligus. Bus berhenti di halte. Di sini ${M.WAITING4.join(', then ')} orang naik: ${M.RIDERS4} penumpang semuanya.</p>
      <p>Truk, kereta, kapal, dan pesawat juga memindahkan <b>barang</b>, seperti makanan dan mainan.</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "Rute bus",
  },
  {
    kicker: '4.5', title: "Membuatnya lebih baik", sub: "bekerja sama untuk masyarakat kita",
    body: `
      <p class="lede">Orang bisa membuat masyarakatnya menjadi tempat yang lebih baik.</p>
      <p>Di sini, para tetangga membersihkan taman. Mereka memungut ${M.TRASH5} potong sampah. Lalu mereka menanam ${M.TREES5} pohon baru.</p>
      <p>Kalau kita bekerja sama, pekerjaan besar bisa selesai.</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "Membersihkan taman",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "Rumah-rumah, sebuah sekolah, dan sebuah toko di satu jalan.", facts: () => [['places', '5']] },
  people0: { text: "Orang-orang yang tinggal dan bekerja di sini.", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "Setiap tempat punya tugas.", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "Tempat yang disebut sekarang.", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "Mobil pemadam kebakaran menunggu di sini.", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "Seseorang di sini butuh bantuan.", facts: () => [['called', "pos pemadam kebakaran"]] },
  truck2: { text: "Petugas pemadam kebakaran berkendara untuk menolong.", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "Petugas pemadam kebakaran menjaga orang tetap aman.", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "Lebih banyak penolong dalam masyarakat.", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `Kota: ${M.KINDS3[0][1]}.`, facts: () => [['kind', 'city']] },
  suburb3: { text: `Pinggiran kota: ${M.KINDS3[1][1]}.`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `Pedesaan: ${M.KINDS3[2][1]}.`, facts: () => [['kind', 'rural']] },
  car3: { text: "Mobil melaju dari kota ke desa.", facts: s => [["kini di", M.kind3(s.c)]] },
  route4: { text: "Bus melaju di jalur yang sama berulang-ulang.", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "Orang menunggu di halte.", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "Satu bus membawa banyak orang.", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "Taman untuk semua orang.", facts: () => [["dimiliki bersama oleh", "masyarakat"]] },
  bin5: { text: "Sampah dibuang ke tempat sampah.", facts: s => [["terambil", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "Sampah di atas rumput.", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "Para tetangga bekerja sama.", facts: () => [['neighbors', '3']] },
  trees5: { text: "Pohon baru untuk taman.", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs
