// A growing nation, page by page: text on the left; for the figure the camera, the one lit thing and which scene's
// readout shows. Every date, number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const cam = (which, lon = -96, lat = 37) => ({ target: at(which, lon, lat), az: 0, el: 56, dist: 70 });

export const PAGES = [
  {
    kicker: "Bab 8", title: "Bangsa yang tumbuh", sub: "ke barat sampai Pasifik, dan orang-orang dari jauh",
    body: `
      <p class="lede">Pada 1783 wilayah Amerika Serikat di barat hanya sampai Sungai Mississippi. Pada 1853 wilayahnya membentang sampai Samudra Pasifik.</p>
      <p>Gambar itu menambahkan setiap bidang tanah satu per satu:</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>Banyak dari tanah ini sebelumnya sudah menjadi rumah bangsa-bangsa asli. Saat negara tumbuh, mereka kehilangan sebagian besar tanahnya.</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "Amerika Serikat bertumbuh, 1783–1853",
  },
  {
    kicker: "8.1 · Kelas 5", title: "Pembelian Louisiana", sub: "negara menjadi dua kali lebih luas",
    body: `
      <p class="lede">Pada ${M.LOUISIANA.year}, Presiden ${M.LOUISIANA.president} membeli Wilayah Louisiana dari ${M.LOUISIANA.from} seharga $${M.LOUISIANA.price} juta.</p>
      <p>Wilayah itu membentang dari Sungai Mississippi sampai Pegunungan Rocky. Luasnya sekitar ${fmt(M.LOUISIANA.mi2)} mil persegi, hampir sebesar seluruh negara sebelumnya (${fmt(M.LOUISIANA.before)}), sehingga luas Amerika Serikat menjadi sekitar dua kali lipat.</p>
      <p>Pembelian itu memberi negara ini pelabuhan New Orleans, sehingga petani bisa mengirim hasil panen lewat Sungai Mississippi ke laut.</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "Pembelian Louisiana, 1803",
  },
  {
    kicker: "8.2 · Kelas 5", title: "Lewis dan Clark", sub: "menjelajahi Barat, 1804–1806",
    body: `
      <p class="lede">Jefferson mengirim Meriwether Lewis dan William Clark untuk menjelajahi tanah baru itu dan mencari jalan ke Pasifik.</p>
      <p>Kelompok mereka, <b>Corps of Discovery</b>, berangkat dari dekat St. Louis pada ${M.LC.left}. Mereka mendayung menyusuri Sungai Missouri dan melintasi Pegunungan Rocky.</p>
      <p><b>Sacagawea</b>, seorang perempuan Lemhi Shoshone, ikut bersama mereka. Ia membantu mereka berbicara dengan bangsa Shoshone dan mendapatkan kuda untuk menyeberangi pegunungan.</p>
      <p>Mereka mencapai Samudra Pasifik pada ${M.LC.pacific} dan kembali ke St. Louis pada ${M.LC.back}. Mereka membawa pulang peta dan catatan tentang tanah, tumbuhan, hewan, dan bangsa-bangsa yang mereka temui.</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "Rute Lewis dan Clark",
  },
  {
    kicker: "8.3 · Kelas 5", title: "Jalur ke barat dan Demam Emas", sub: "kereta kuda berkerudung dan para forty-niner",
    body: `
      <p class="lede">Pada tahun 1840-an, ribuan keluarga menaiki <b>kereta kuda berkerudung</b> dan berangkat ke barat lewat <b>Oregon Trail</b>.</p>
      <p>Jalur itu panjangnya sekitar ${fmt(M.TRAIL.miles)} mil, dari Independence, Missouri, sampai Oregon. Perjalanannya memakan waktu ${M.TRAIL.months} bulan. Orang datang demi lahan pertanian yang subur.</p>
      <p>Pada ${M.TRAIL.gold}, emas ditemukan di Sutter’s Mill di California. Pada ${M.TRAIL.rush}, begitu banyak orang berbondong-bondong ke sana sehingga mereka dijuluki <b>forty-niner</b>. California tumbuh cepat dan menjadi negara bagian pada 1850.</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "Oregon Trail, dan emas di California",
  },
  {
    kicker: "8.4 · Kelas 5", title: "Bangsa-bangsa asli dipaksa pergi ke barat", sub: "Trail of Tears",
    body: `
      <p class="lede">Karena para pendatang menginginkan lebih banyak tanah, pemerintah mengusir bangsa-bangsa asli dari tanah mereka.</p>
      <p><b>Indian Removal Act</b> tahun ${M.REMOVAL.act}, yang ditandatangani Presiden Andrew Jackson, menyebabkan pemindahan paksa bangsa ${M.REMOVAL.nations.slice(0, -1).join(', ')} dan ${M.REMOVAL.nations.at(-1)} dari wilayah Tenggara ke Indian Territory, yang sekarang bernama Oklahoma.</p>
      <p>Pada ${M.REMOVAL.march}, tentara memaksa bangsa Cherokee berjalan ke barat di tengah musim dingin. Sekitar ${fmt(M.REMOVAL.died)} orang Cherokee meninggal. Perjalanan ini disebut <b>Trail of Tears</b>.</p>
      <p>Bangsa Cherokee membangun kembali pemerintahannya di Oklahoma, tempat ibu kotanya sekarang berada.</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "Trail of Tears, 1838–39",
  },
  {
    kicker: "8.5 · Kelas 5", title: "Kereta api dan imigran", sub: "menyatukan negara",
    body: `
      <p class="lede">Pada ${M.RAIL.act}, Kongres membayar dua perusahaan untuk membangun jalur kereta api melintasi negara. Central Pacific membangun ke timur dari Sacramento; Union Pacific membangun ke barat dari Omaha.</p>
      <p>Ribuan pekerja Tionghoa membangun sebagian besar Central Pacific, melewati Sierra Nevada yang terjal. Banyak pekerja Irlandia membangun Union Pacific. Kedua jalur itu bertemu di ${M.RAIL.place}, pada ${M.RAIL.met}. Perjalanan melintasi negara yang dulu memakan waktu berbulan-bulan kini hanya sekitar seminggu.</p>
      <p>Jutaan <b>imigran</b> datang ke Amerika Serikat untuk mencari pekerjaan dan kebebasan. Dari ${M.ELLIS.open} sampai ${M.ELLIS.close}, lebih dari ${M.ELLIS.millions} juta di antara mereka pertama kali menginjakkan kaki di <b>Ellis Island</b> di Pelabuhan New York.</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "Jalur kereta api lintas benua, dan Ellis Island",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "Amerika Utara, saat Amerika Serikat tumbuh ke barat.", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "Tanah yang dimiliki Amerika Serikat; bagian terbaru berdiri tegak berwarna merah.", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "sebelum 1783"]]; } },
  purchase: { text: "Pembelian Louisiana: dari Sungai Mississippi sampai Pegunungan Rocky.", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price} juta`], ['size', `sekitar ${fmt(M.LOUISIANA.mi2)} mil persegi`]] },
  routemap: { text: "Amerika Serikat sekarang, dengan sebuah rute dari tahun 1800-an di atasnya.", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "Corps of Discovery: menyusuri Sungai Missouri, melewati Pegunungan Rocky, menuruni Sungai Columbia sampai Pasifik.", facts: () => [['left', M.LC.left], ["mencapai Pasifik", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "Oregon Trail, ditempuh dengan berjalan di samping kereta kuda berkerudung.", facts: () => [['length', `sekitar ${fmt(M.TRAIL.miles)} mil`], ['time', `${M.TRAIL.months} months`], ["emas ditemukan", M.TRAIL.gold]] },
  tears: { text: "Trail of Tears: bangsa Cherokee dipaksa meninggalkan tanah air mereka menuju Indian Territory.", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "Dua jalur kereta api dibangun saling mendekat sampai bertemu.", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["Ellis Island", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
