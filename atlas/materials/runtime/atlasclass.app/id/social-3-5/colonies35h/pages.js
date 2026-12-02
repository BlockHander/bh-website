// Exploration and the thirteen colonies, page by page: text on the left; for the figure the camera, the one lit thing
// and which scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const S = n => M.SETTLE.find(s => s[0] === n);
const COLCAM = { target: at('cols', -77, 38.2), az: 0, el: 60, dist: 76 };

export const PAGES = [
  {
    kicker: "Bab 4", title: "Penjelajahan dan tiga belas koloni", sub: "berlayar ke barat, dan menetap di pesisir",
    body: `
      <p class="lede">Pada ${M.FIRST}, para penjajah Inggris membangun benteng di Jamestown, Virginia. Pada ${M.LAST}, Inggris memiliki ${M.COLONIES.length} koloni di sepanjang pantai Atlantik.</p>
      <p><b>Koloni</b> adalah permukiman yang diperintah oleh negara yang jauh. Koloni-koloni ini diperintah oleh Inggris (kemudian disebut Britania Raya).</p>
      <p>Gambar ini mendirikan koloni satu per satu, secara berurutan. Koloni digambar dengan batas negara bagian masa kini, yang baru ada kemudian.</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "Tiga belas koloni, didirikan satu per satu",
  },
  {
    kicker: "4.1 · Kelas 5", title: "Mengapa bangsa Eropa menjelajah", sub: "jalan yang lebih cepat ke Asia",
    body: `
      <p class="lede">Pada tahun 1400-an, bangsa Eropa menginginkan rempah-rempah, sutra, dan emas dari Asia. Perjalanan lewat darat panjang, lambat, dan mahal.</p>
      <p>Para pelaut berharap bisa mencapai Asia lewat laut. Kapal dan alat baru, seperti kompas, membantu mereka berlayar lebih jauh dari daratan.</p>
      <p><b>Christopher Columbus</b> percaya ia bisa mencapai Asia dengan berlayar ke barat. Spanyol membiayai perjalanannya. Tiga kapalnya, ${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')}, berangkat dari Spanyol pada ${M.SAIL.left}. Mereka singgah di Kepulauan Canary, lalu menyeberangi Atlantik.</p>
      <p>Pada ${M.SAIL.landfall}, mereka tiba di sebuah pulau di Bahama. Columbus mengira ia sudah dekat dengan Asia. Ia sebenarnya telah mencapai benua Amerika, tanah yang tidak diketahui bangsa Eropa, tetapi sudah dihuni jutaan orang.</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "Pelayaran pertama Columbus, 1492",
  },
  {
    kicker: "4.2 · Kelas 5", title: "Spanyol, Prancis, dan Inggris", sub: "tiga kekaisaran di Amerika Utara",
    body: `
      <p class="lede">Setelah Columbus, negara-negara Eropa berlomba mengklaim tanah di benua Amerika.</p>
      ${rows(['country', "kota pertama yang bertahan", "apa yang diinginkannya"], [
        ['Spain', `${S("St. Augustine")[0]}, ${S("St. Augustine")[2]}`, "emas dan perak, dan menyebarkan agamanya"],
        ['England', `${S("Jamestown")[0]}, ${S("Jamestown")[2]}`, "tanah untuk bertani, dan kekayaan untuk dijual"],
        ['France', `${S("Quebec")[0]}, ${S("Quebec")[2]}`, "bulu binatang, yang ditukar dengan bangsa-bangsa asli"],
      ])}
      <p>St. Augustine, di Florida, adalah kota tertua yang didirikan bangsa Eropa di wilayah yang kini menjadi Amerika Serikat. Bangsa Belanda juga membangun sebuah koloni, New Netherland, yang diambil Inggris pada 1664 dan diganti namanya menjadi New York.</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "Spanyol, Inggris, dan Prancis menetap",
  },
  {
    kicker: "4.3 · Kelas 5", title: "Jamestown dan Plymouth", sub: "koloni Inggris yang pertama",
    body: `
      <p class="lede">Pada Mei ${M.JAMESTOWN.year}, sekitar ${M.JAMESTOWN.colonists} penjajah Inggris membangun benteng di tepi Sungai James di Virginia. Mereka menamainya <b>Jamestown</b>.</p>
      <p>Tahun-tahun pertama sangat berat. Banyak penjajah meninggal karena kelaparan dan penyakit. Suku Powhatan, yang tinggal di sana, bertukar makanan dengan mereka, dan kadang-kadang melawan mereka.</p>
      <p>Kemudian para penjajah mulai menanam <b>tembakau</b> untuk dijual di Inggris, dan koloni itu berkembang. Pada ${M.JAMESTOWN.assembly}, para penjajah Virginia memilih majelis mereka sendiri untuk membuat undang-undang. Pada tahun yang sama, orang-orang Afrika pertama yang diperbudak dibawa ke Virginia.</p>
      <p>Pada ${M.PLYMOUTH.year}, para <b>Pilgrim</b> berlayar dengan kapal <b>Mayflower</b>, membawa ${M.PLYMOUTH.passengers} penumpang, dan mendirikan Plymouth di Massachusetts. Sebelum mendarat, para pria menandatangani <b>Mayflower Compact</b>, yang berisi kesepakatan untuk membuat hukum yang adil bersama. Suku Wampanoag membantu mereka belajar bertani di tanah itu.</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "Jamestown: benteng, kapal, dan tembakau",
  },
  {
    kicker: "4.4 · Kelas 5", title: "Tiga wilayah koloni", sub: "bagaimana tanah membentuk masing-masing",
    body: `
      <p class="lede">Koloni-koloni itu berkembang menjadi tiga wilayah. Tanah dan iklim setiap wilayah membentuk cara hidup orang-orangnya.</p>
      ${rows(['region', "tanah dan iklim", "cara orang mencari nafkah"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>Di New England, kota-kota mengadakan <b>pertemuan kota</b> tempat para pria memberikan suara tentang urusan setempat. Philadelphia, di Koloni Tengah, menjadi kota terbesar.</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "New England, Koloni Tengah, dan Koloni Selatan",
  },
  {
    kicker: "4.5 · Kelas 5", title: "Perbudakan di koloni", sub: "orang-orang yang diperbudak",
    body: `
      <p class="lede"><b>Perbudakan</b> berarti orang dimiliki oleh orang lain dan dipaksa bekerja tanpa upah.</p>
      <p>Orang-orang Afrika ditangkap, dirantai di dalam kapal, dan dibawa menyeberangi Atlantik. Banyak yang meninggal di perjalanan. Yang selamat dijual kepada para penjajah. Anak-anak mereka juga diperbudak.</p>
      <p>Perbudakan sah di seluruh tiga belas koloni. Sebagian besar orang yang diperbudak bekerja di perkebunan Selatan.</p>
      ${rows(['year', "orang di koloni", "Orang kulit hitam"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>Pada ${M.POP[2][0]}, sekitar 1 dari ${Math.round(1 / M.SHARE_1750)} orang di koloni berkulit hitam, dan sebagian besar dari mereka diperbudak. Orang-orang yang diperbudak melawan dengan berbagai cara: mereka bekerja pelan-pelan, melarikan diri, menjaga musik dan kepercayaan mereka sendiri, dan kadang-kadang memberontak.</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "Penduduk koloni, 1650–1750",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "Pantai Atlantik Amerika Utara, digambar dengan batas negara bagian masa kini.", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "Tiga belas koloni Inggris, masing-masing menyala saat didirikan.", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "Tiga wilayah koloni.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "Samudra Atlantik, di antara Eropa dan Afrika serta benua Amerika.", facts: () => [["diseberangi oleh Columbus", '1492']] },
  voyage: { text: "Rute Columbus pada 1492: Spanyol, Kepulauan Canary, lalu ke barat menyeberangi Atlantik.", facts: s => [["berangkat dari Spanyol", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "Amerika Utara, saat tiga kekaisaran Eropa mulai mengklaimnya.", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "New Spain: Meksiko, dan Florida di utaranya.", facts: () => [["kota pertama", "St. Augustine, 1565"]] },
  france: { text: "New France: di sepanjang Sungai St. Lawrence.", facts: () => [["kota pertama", "Quebec, 1608"]] },
  england: { text: "Virginia milik Inggris, dan kemudian koloni-koloni lain di sepanjang pantai.", facts: () => [["kota pertama", "Jamestown, 1607"]] },
  fort: { text: "James Fort: segitiga dari tiang kayu tinggi di samping Sungai James.", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "Para penjajah datang dengan tiga kapal kecil.", facts: () => [['arrived', "Mei 1607"]] },
  tobacco: { text: "Tembakau, yang dijual di Inggris, membuat Virginia kaya dan mendorong kebutuhan akan pekerja.", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "Suku Powhatan telah tinggal di sini jauh sebelum bangsa Inggris datang.", facts: () => [['homes', "rumah berkulit kayu"]] },
  chart: { text: "Berapa banyak orang yang tinggal di koloni.", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "Semua orang yang tinggal di tiga belas koloni (bangsa-bangsa asli tidak dihitung).", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "Orang kulit hitam di koloni. Sebagian besar diperbudak.", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
