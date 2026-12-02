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
    kicker: "Bab 3", title: "Bangsa asli Amerika Utara", sub: "bagaimana tanah membentuk setiap cara hidup",
    body: `
      <p class="lede">Manusia telah tinggal di Amerika Utara selama beribu-ribu tahun sebelum orang Eropah tiba. Mereka membentuk beratus-ratus <b>bangsa</b>, masing-masing dengan bahasa, kepercayaan dan kerajaan sendiri.</p>
      <p>Bangsa yang tinggal di jenis tempat yang sama selalunya hidup dengan cara yang serupa. Ahli sejarah mengumpulkan mereka dalam <b>kawasan budaya</b>. Tanah, air dan iklim setiap kawasan membentuk rumah, makanan dan pakaian mereka.</p>
      ${rows(["kawasan budaya", "sebahagian daripada bangsanya"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>Rajah itu menyorot satu kawasan pada satu masa. Sempadannya hanya dilukis secara kasar.</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "Kawasan budaya Amerika Utara",
  },
  {
    kicker: "3.1 · Gred 5", title: "Eastern Woodlands", sub: "rumah panjang dan Three Sisters",
    body: `
      <p class="lede">Eastern Woodlands mempunyai hutan tebal, banyak sungai dan musim sejuk yang dingin.</p>
      <p>Orang <b>Haudenosaunee</b> (Iroquois) tinggal di <b>rumah panjang</b> yang diperbuat daripada tiang kayu bersalut kulit kayu elm. Banyak keluarga daripada satu klan berkongsi sebuah rumah panjang. Ibu klan memilih ketua.</p>
      <p>Mereka menanam <b>Three Sisters</b> bersama-sama: jagung tumbuh tinggi, kacang memanjat batang jagung, dan daun labu yang lebar menaungi tanah. Rajah itu menanam satu kebun dan menumbuhkannya.</p>
      <p>Lima bangsa, iaitu ${M.NATIONS5.slice(0, -1).join(', ')} dan ${M.NATIONS5.at(-1)}, bergabung di bawah Great Law of Peace untuk membentuk <b>Haudenosaunee Confederacy</b>. Orang Tuscarora menyertainya pada kira-kira ${M.TUSCARORA}, menjadikannya enam.</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "Rumah panjang dan kebun Three Sisters",
  },
  {
    kicker: "3.2 · Gred 5", title: "Great Plains", sub: "bison dan kuda",
    body: `
      <p class="lede">Great Plains ialah lautan rumput. Kawanan besar <b>bison</b> (kerbau liar) pernah berkeliaran di sana.</p>
      <p>Bangsa seperti Lakota, Cheyenne dan Comanche mengikuti kawanan itu. Rumah mereka ialah <b>tipi</b>: tiang yang disalut kulit bison, cepat dibuka dan mudah dibawa.</p>
      <p>Mereka menggunakan setiap bahagian bison:</p>
      ${rows(['part', "digunakan untuk"], M.BISON_USES)}
      <p>Penjajah Sepanyol membawa kuda ke benua Amerika. Menjelang tahun 1700-an, ramai bangsa Plains menunggang kuda untuk memburu dan mengembara.</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "Perkhemahan tipi dan kawanan bison",
  },
  {
    kicker: "3.3 · Gred 5", title: "Barat Daya", sub: "pueblo di tanah yang kering",
    body: `
      <p class="lede">Barat Daya panas dan kering, dengan sedikit hujan.</p>
      <p>Bangsa <b>Pueblo</b>, seperti Hopi dan Zuni, membina rumah daripada <b>adobe</b>: bata lumpur dan jerami yang dikeringkan di bawah matahari. Dinding adobe yang tebal kekal sejuk pada siang hari dan hangat pada waktu malam.</p>
      <p>Rumah disusun bertingkat-tingkat, setiap satu berundur sedikit daripada yang di bawahnya. Orang memanjat <b>tangga</b> ke bumbung. Mereka bertani jagung, kacang dan labu, dan menggunakan setiap titik air dengan berhati-hati.</p>
      <p>Orang <b>Diné</b> (Navajo) membina rumah bulat yang dipanggil <b>hogan</b>, dengan pintu menghadap ke timur ke arah matahari terbit.</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "Pueblo dan hogan",
  },
  {
    kicker: "3.4 · Gred 5", title: "Northwest Coast", sub: "kayu aras dan salmon",
    body: `
      <p class="lede">Northwest Coast sering hujan, dengan hutan kayu aras yang tinggi dan sungai yang penuh dengan ikan.</p>
      <p>Setiap tahun <b>salmon</b> berenang ke hulu sungai. Bangsa seperti Tlingit, Haida dan Chinook menangkap dan mengeringkan ikan yang cukup untuk setahun.</p>
      <p>Dengan makanan yang begitu banyak berdekatan, mereka dapat menetap di satu tempat. Mereka membina <b>rumah papan</b> yang besar daripada kayu aras, mengukir kanu daripada sebatang pokok aras, dan mendirikan <b>tiang totem</b> yang diukir dengan haiwan yang menceritakan sejarah sesebuah keluarga.</p>
      <p>Pada sebuah <b>potlatch</b>, sesebuah keluarga menganjurkan kenduri dan memberi hadiah untuk menandakan peristiwa penting.</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "Rumah papan, tiang totem dan migrasi salmon",
  },
  {
    kicker: "3.5 · Gred 5", title: "Bangsa Orang Asli hari ini", sub: "mempunyai kerajaan sendiri",
    body: `
      <p class="lede">Bangsa Orang Asli bukan sekadar sebahagian daripada masa lalu. Berjuta-juta Orang Asli tinggal di Amerika Syarikat hari ini.</p>
      <p>Amerika Syarikat mengiktiraf ${M.TRIBES} suku. Setiap satu ialah bangsa <b>berdaulat</b>: ia mempunyai kerajaan sendiri, membuat undang-undang sendiri dan menjalankan sekolah, mahkamah dan polisnya sendiri.</p>
      <p>Navajo Nation mempunyai tanah terbesar, kira-kira ${M.NAVAJO_MI2.toLocaleString('en-US')} batu persegi di Arizona, New Mexico dan Utah. Rajah itu menandakan ibu negara tiga bangsa:</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "Ibu negara tiga bangsa Orang Asli hari ini",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "Amerika Utara, tanah air bangsa Orang Asli selama beribu-ribu tahun.", facts: () => [["kawasan budaya yang ditunjukkan", String(M.AREAS.length)]] },
  area: { text: "Kawasan budaya: bangsa yang tanahnya memberi mereka cara hidup yang serupa.", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `Hari ini Amerika Syarikat mengiktiraf ${M.TRIBES} suku, masing-masing dengan kerajaan sendiri.`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "Rumah panjang: tiang yang dilengkungkan dan disalut kulit kayu elm. Keluarga dalam satu klan tinggal sepanjang rumah itu, masing-masing dengan unggun apinya sendiri.", facts: () => [['people', "Haudenosaunee"], ['material', "kayu dan kulit kayu elm"]] },
  sisters: { text: "Three Sisters: jagung menyokong kacang, dan labu menaungi rumpai.", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "Tipi: tiang dan kulit bison, cepat dikemas dan dialihkan mengikut kawanan.", facts: () => [['people', "Lakota"], ['material', "tiang dan kulit bison"]] },
  bison: { text: "Bison memberi makanan, pakaian, tempat tinggal dan alat.", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "Kuda datang dari tanah jajahan Sepanyol dan tersebar ke utara merentasi Plains.", facts: () => [['by', "tahun 1700-an"]] },
  pueblo: { text: "Pueblo: rumah adobe disusun bertingkat-tingkat, dihubungkan dengan tangga.", facts: () => [['stories', String(M.STORIES)], ['material', "adobe (lumpur dan jerami yang dikeringkan di bawah matahari)"]] },
  climber: { text: "Tangga menghubungkan satu bumbung ke bumbung yang lain.", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "Hogan Diné: bulat, daripada kayu balak dan tanah, pintunya menghadap ke timur.", facts: () => [["pintu menghadap", 'east']] },
  plankhouse: { text: "Rumah papan: papan kayu aras di atas kerangka kayu aras.", facts: () => [['material', 'cedar']] },
  totem: { text: "Tiang totem, diukir daripada kayu aras dengan haiwan yang menceritakan kisah sesebuah keluarga.", facts: () => [['material', 'cedar']] },
  salmon: { text: "Salmon berenang ke hulu sungai setiap tahun. Apabila dikeringkan, ia memberi makan orang sepanjang musim sejuk.", facts: () => [["ikan yang ditunjukkan", String(M.SALMON)]] },
  canoe: { text: "Kanu yang diukir daripada sebatang pokok aras.", facts: () => [['material', "satu batang kayu aras"]] },
};
