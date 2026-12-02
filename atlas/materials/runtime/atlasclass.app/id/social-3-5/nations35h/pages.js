// Native nations of North America, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MAPCAM = { target: at('areas', -97, 38.5), az: 0, el: 56, dist: 76 };
const DIO = k => ({ target: [ST[k], 0.6, 0.4], az: 0, el: 34, dist: 42 });

export const PAGES = [
  {
    kicker: "Bab 3", title: "Bangsa-bangsa asli Amerika Utara", sub: "bagaimana alam membentuk setiap cara hidup",
    body: `
      <p class="lede">Orang sudah hidup di Amerika Utara selama ribuan tahun sebelum bangsa Eropa tiba. Mereka membentuk ratusan <b>bangsa</b>, masing-masing dengan bahasa, kepercayaan, dan pemerintahannya sendiri.</p>
      <p>Bangsa-bangsa yang tinggal di jenis tempat yang sama sering hidup dengan cara yang mirip. Para sejarawan mengelompokkan mereka ke dalam <b>wilayah budaya</b>. Tanah, air, dan iklim setiap wilayah membentuk rumah, makanan, dan pakaian mereka.</p>
      ${rows(["wilayah budaya", "beberapa bangsanya"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>Gambar ini menyorot satu wilayah setiap kali. Batas-batasnya hanya digambar secara kasar.</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "Wilayah budaya Amerika Utara",
  },
  {
    kicker: "3.1 · Kelas 5", title: "Eastern Woodlands", sub: "rumah panjang dan Tiga Saudari",
    body: `
      <p class="lede">Eastern Woodlands punya hutan lebat, banyak sungai, dan musim dingin yang dingin.</p>
      <p>Bangsa <b>Haudenosaunee</b> (Iroquois) tinggal di <b>rumah panjang</b> yang terbuat dari tiang kayu berlapis kulit kayu elm. Banyak keluarga dari satu klan berbagi satu rumah panjang. Para ibu klan memilih para pemimpin.</p>
      <p>Mereka menanam <b>Tiga Saudari</b> bersama-sama: jagung tumbuh tinggi, kacang memanjat batang jagung, dan daun labu yang lebar menaungi tanah. Gambar ini menanam satu kebun lalu menumbuhkannya.</p>
      <p>Lima bangsa, yaitu ${M.NATIONS5.slice(0, -1).join(', ')} dan ${M.NATIONS5.at(-1)}, bersatu di bawah Great Law of Peace membentuk <b>Haudenosaunee Confederacy</b>. Bangsa Tuscarora bergabung sekitar ${M.TUSCARORA}, sehingga jumlahnya menjadi enam.</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "Rumah panjang dan kebun Tiga Saudari",
  },
  {
    kicker: "3.2 · Kelas 5", title: "Great Plains", sub: "bison dan kuda",
    body: `
      <p class="lede">Great Plains adalah lautan rumput. Kawanan besar <b>bison</b> (kerbau Amerika) dahulu berkeliaran di sana.</p>
      <p>Bangsa-bangsa seperti Lakota, Cheyenne, dan Comanche mengikuti kawanan itu. Rumah mereka adalah <b>tipi</b>: tiang yang ditutupi kulit bison, cepat dibongkar dan mudah dibawa.</p>
      <p>Mereka memanfaatkan setiap bagian bison:</p>
      ${rows(['part', "dipakai untuk"], M.BISON_USES)}
      <p>Para penjajah Spanyol membawa kuda ke benua Amerika. Pada tahun 1700-an, banyak bangsa di Dataran Besar menunggang kuda untuk berburu dan bepergian.</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "Perkemahan tipi dan kawanan bison",
  },
  {
    kicker: "3.3 · Kelas 5", title: "Southwest", sub: "pueblo di tanah yang kering",
    body: `
      <p class="lede">Southwest panas dan kering, dengan sedikit hujan.</p>
      <p>Bangsa-bangsa <b>Pueblo</b>, seperti Hopi dan Zuni, membangun rumah dari <b>adobe</b>: bata lumpur dan jerami yang dikeringkan di bawah matahari. Dinding adobe yang tebal tetap sejuk di siang hari dan hangat di malam hari.</p>
      <p>Rumah-rumah ditumpuk bertingkat, setiap tingkat lebih menjorok ke dalam daripada tingkat di bawahnya. Orang memanjat <b>tangga</b> untuk sampai ke atap. Mereka bertani jagung, kacang, dan labu, dan memakai setiap tetes air dengan hati-hati.</p>
      <p>Bangsa <b>Diné</b> (Navajo) membangun rumah bundar yang disebut <b>hogan</b>, dengan pintu menghadap ke timur, ke arah matahari terbit.</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "Sebuah pueblo dan sebuah hogan",
  },
  {
    kicker: "3.4 · Kelas 5", title: "Northwest Coast", sub: "cedar dan salmon",
    body: `
      <p class="lede">Northwest Coast berhujan, dengan hutan cedar yang tinggi dan sungai yang penuh ikan.</p>
      <p>Setiap tahun <b>ikan salmon</b> berenang ke hulu sungai. Bangsa-bangsa seperti Tlingit, Haida, dan Chinook menangkap dan mengeringkan salmon dalam jumlah cukup untuk setahun penuh.</p>
      <p>Karena makanan melimpah di dekat mereka, mereka bisa menetap di satu tempat. Mereka membangun <b>rumah papan</b> besar dari cedar, memahat kano dari satu batang pohon cedar, dan mendirikan <b>tiang totem</b> berukir hewan yang menceritakan sejarah sebuah keluarga.</p>
      <p>Dalam <b>potlatch</b>, sebuah keluarga menjamu pesta dan membagikan hadiah untuk menandai peristiwa penting.</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "Rumah papan, tiang totem, dan migrasi salmon",
  },
  {
    kicker: "3.5 · Kelas 5", title: "Bangsa-bangsa asli masa kini", sub: "pemerintahan mereka sendiri",
    body: `
      <p class="lede">Bangsa-bangsa asli bukan hanya bagian dari masa lalu. Jutaan orang asli tinggal di Amerika Serikat saat ini.</p>
      <p>Amerika Serikat mengakui ${M.TRIBES} suku. Setiap suku adalah bangsa yang <b>berdaulat</b>: punya pemerintahan sendiri, membuat hukumnya sendiri, dan menjalankan sekolah, pengadilan, dan polisinya sendiri.</p>
      <p>Navajo Nation memiliki wilayah terluas, sekitar ${M.NAVAJO_MI2.toLocaleString('en-US')} mil persegi di Arizona, New Mexico, dan Utah. Gambar ini menandai ibu kota tiga bangsa:</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "Ibu kota tiga bangsa asli masa kini",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "Amerika Utara, rumah bangsa-bangsa asli selama ribuan tahun.", facts: () => [["wilayah budaya yang ditampilkan", String(M.AREAS.length)]] },
  area: { text: "Wilayah budaya: bangsa-bangsa yang tanahnya memberi mereka cara hidup yang mirip.", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `Saat ini Amerika Serikat mengakui ${M.TRIBES} suku, masing-masing dengan pemerintahannya sendiri.`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "Rumah panjang: tiang yang dilengkungkan dan ditutup kulit kayu elm. Keluarga-keluarga dari satu klan tinggal di sepanjang rumah itu, masing-masing dengan perapiannya sendiri.", facts: () => [['people', "Haudenosaunee"], ['material', "kayu dan kulit kayu elm"]] },
  sisters: { text: "Tiga Saudari: jagung menopang kacang, dan labu menaungi gulma agar tidak tumbuh.", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "Tipi: tiang dan kulit bison, cepat dikemas dan dipindahkan mengikuti kawanan.", facts: () => [['people', "Lakota"], ['material', "tiang dan kulit bison"]] },
  bison: { text: "Bison memberi makanan, pakaian, tempat berlindung, dan alat.", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "Kuda datang dari koloni Spanyol dan menyebar ke utara melintasi Dataran Besar.", facts: () => [['by', "tahun 1700-an"]] },
  pueblo: { text: "Sebuah pueblo: rumah adobe yang ditumpuk bertingkat, dicapai dengan tangga.", facts: () => [['stories', String(M.STORIES)], ['material', "adobe (lumpur dan jerami yang dikeringkan di bawah matahari)"]] },
  climber: { text: "Tangga menghubungkan atap yang satu ke atap yang lain.", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "Hogan bangsa Diné: bundar, dari kayu gelondongan dan tanah, pintunya menghadap ke timur.", facts: () => [["pintu menghadap", 'east']] },
  plankhouse: { text: "Rumah papan: papan cedar di atas rangka cedar.", facts: () => [['material', 'cedar']] },
  totem: { text: "Tiang totem, diukir dari cedar dengan hewan-hewan yang menceritakan kisah sebuah keluarga.", facts: () => [['material', 'cedar']] },
  salmon: { text: "Salmon berenang ke hulu setiap tahun. Setelah dikeringkan, ikan itu memberi makan orang sepanjang musim dingin.", facts: () => [["ikan yang ditampilkan", String(M.SALMON)]] },
  canoe: { text: "Kano yang dipahat dari satu batang pohon cedar.", facts: () => [['material', "satu batang cedar"]] },
};
