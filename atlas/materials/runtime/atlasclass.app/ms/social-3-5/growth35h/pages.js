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
    kicker: "Bab 8", title: "Sebuah negara yang berkembang", sub: "ke barat sehingga Pasifik, dan orang dari jauh",
    body: `
      <p class="lede">Pada 1783, Amerika Syarikat hanya sampai ke barat setakat Sungai Mississippi. Menjelang 1853, negara itu sampai ke Lautan Pasifik.</p>
      <p>Rajah itu menambah setiap bahagian tanah satu demi satu:</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>Sebahagian besar tanah ini sudah menjadi kediaman bangsa Orang Asli Amerika. Apabila negara itu berkembang, mereka kehilangan kebanyakannya.</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "Amerika Syarikat berkembang, 1783–1853",
  },
  {
    kicker: "8.1 · Gred 5", title: "Pembelian Louisiana", sub: "negara menjadi dua kali ganda lebih besar",
    body: `
      <p class="lede">Pada ${M.LOUISIANA.year}, Presiden ${M.LOUISIANA.president} membeli Wilayah Louisiana daripada ${M.LOUISIANA.from} dengan harga $${M.LOUISIANA.price} juta.</p>
      <p>Wilayah itu terbentang dari Sungai Mississippi hingga Banjaran Rocky. Luasnya kira-kira ${fmt(M.LOUISIANA.mi2)} batu persegi, hampir sebesar seluruh negara sebelum itu (${fmt(M.LOUISIANA.before)}), jadi Amerika Syarikat menjadi kira-kira dua kali ganda lebih besar.</p>
      <p>Pembelian itu memberi negara pelabuhan New Orleans, supaya petani dapat menghantar hasil tanaman menyusuri Sungai Mississippi ke laut.</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "Pembelian Louisiana, 1803",
  },
  {
    kicker: "8.2 · Gred 5", title: "Lewis dan Clark", sub: "meneroka Barat, 1804–1806",
    body: `
      <p class="lede">Jefferson menghantar Meriwether Lewis dan William Clark untuk meneroka tanah baharu itu dan mencari jalan ke Pasifik.</p>
      <p>Kumpulan mereka, <b>Corps of Discovery</b>, bertolak dari dekat St. Louis pada ${M.LC.left}. Mereka mendayung menyusuri Sungai Missouri dan merentasi Banjaran Rocky.</p>
      <p><b>Sacagawea</b>, seorang wanita Lemhi Shoshone, mengembara bersama mereka. Dia membantu mereka bercakap dengan orang Shoshone dan mendapatkan kuda untuk merentasi banjaran itu.</p>
      <p>Mereka sampai ke Lautan Pasifik pada ${M.LC.pacific} dan pulang ke St. Louis pada ${M.LC.back}. Mereka membawa balik peta dan catatan tentang tanah, tumbuhan, haiwan dan bangsa yang mereka temui.</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "Laluan Lewis dan Clark",
  },
  {
    kicker: "8.3 · Gred 5", title: "Laluan ke barat dan Demam Emas", sub: "wagon berbumbung dan forty-niner",
    body: `
      <p class="lede">Pada tahun 1840-an, beribu-ribu keluarga memuatkan <b>wagon berbumbung</b> dan bertolak ke barat melalui <b>Oregon Trail</b>.</p>
      <p>Laluan itu sepanjang kira-kira ${fmt(M.TRAIL.miles)} batu, dari Independence, Missouri, ke Oregon. Perjalanan itu mengambil masa ${M.TRAIL.months} bulan. Orang datang untuk mendapatkan tanah ladang yang subur.</p>
      <p>Pada ${M.TRAIL.gold}, emas ditemui di Sutter’s Mill di California. Pada ${M.TRAIL.rush}, begitu ramai orang berpusu-pusu ke sana sehingga mereka digelar <b>forty-niner</b>. California berkembang pesat dan menjadi sebuah negeri pada 1850.</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "Oregon Trail, dan emas di California",
  },
  {
    kicker: "8.4 · Gred 5", title: "Bangsa Orang Asli Amerika dipaksa ke barat", sub: "Trail of Tears",
    body: `
      <p class="lede">Apabila peneroka mahu lebih banyak tanah, kerajaan menolak bangsa Orang Asli Amerika keluar dari tanah mereka.</p>
      <p><b>Indian Removal Act</b> pada ${M.REMOVAL.act}, yang ditandatangani oleh Presiden Andrew Jackson, membawa kepada pemindahan paksa bangsa ${M.REMOVAL.nations.slice(0, -1).join(', ')} dan ${M.REMOVAL.nations.at(-1)} dari Tenggara ke Indian Territory, yang kini Oklahoma.</p>
      <p>Pada ${M.REMOVAL.march}, askar memaksa orang Cherokee berjalan kaki ke barat sepanjang musim sejuk. Kira-kira ${fmt(M.REMOVAL.died)} orang Cherokee meninggal dunia. Perjalanan ini dipanggil <b>Trail of Tears</b>.</p>
      <p>Bangsa Cherokee membina semula kerajaannya di Oklahoma, tempat ibu negerinya berada hari ini.</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "Trail of Tears, 1838–39",
  },
  {
    kicker: "8.5 · Gred 5", title: "Kereta api dan pendatang", sub: "menyatukan negara",
    body: `
      <p class="lede">Pada ${M.RAIL.act}, Kongres membayar dua syarikat untuk membina landasan kereta api merentasi negara. Central Pacific membina ke timur dari Sacramento; Union Pacific membina ke barat dari Omaha.</p>
      <p>Beribu-ribu pekerja Cina membina sebahagian besar Central Pacific, melalui Sierra Nevada yang curam. Ramai pekerja Ireland membina Union Pacific. Kedua-dua landasan bertemu di ${M.RAIL.place}, pada ${M.RAIL.met}. Perjalanan merentasi negara yang dahulu mengambil masa berbulan-bulan kini mengambil masa kira-kira seminggu.</p>
      <p>Berjuta-juta <b>pendatang</b> datang ke Amerika Syarikat untuk mencari kerja dan kebebasan. Dari ${M.ELLIS.open} hingga ${M.ELLIS.close}, lebih ${M.ELLIS.millions} juta daripada mereka mula-mula menjejakkan kaki di <b>Ellis Island</b> di Pelabuhan New York.</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "Kereta api rentas benua, dan Ellis Island",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "Amerika Utara, ketika Amerika Syarikat berkembang ke barat.", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "Tanah yang dimiliki Amerika Syarikat; bahagian terbaharu menegak berwarna merah.", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "sebelum 1783"]]; } },
  purchase: { text: "Pembelian Louisiana: dari Mississippi hingga Banjaran Rocky.", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price} juta`], ['size', `kira-kira ${fmt(M.LOUISIANA.mi2)} batu persegi`]] },
  routemap: { text: "Amerika Syarikat hari ini, dengan satu laluan pada tahun 1800-an.", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "Corps of Discovery: menyusuri Missouri, merentasi Banjaran Rocky, menuruni Columbia ke Pasifik.", facts: () => [['left', M.LC.left], ["sampai ke Pasifik", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "Oregon Trail, ditempuhi berjalan kaki di sisi wagon berbumbung.", facts: () => [['length', `kira-kira ${fmt(M.TRAIL.miles)} batu`], ['time', `${M.TRAIL.months} months`], ["emas ditemui", M.TRAIL.gold]] },
  tears: { text: "Trail of Tears: orang Cherokee dipaksa meninggalkan tanah air mereka ke Indian Territory.", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "Dua landasan kereta api dibina menuju satu sama lain sehingga bertemu.", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["Ellis Island", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
