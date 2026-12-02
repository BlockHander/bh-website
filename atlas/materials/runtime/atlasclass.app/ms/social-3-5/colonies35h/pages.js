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
    kicker: "Bab 4", title: "Penerokaan dan tiga belas koloni", sub: "belayar ke barat, dan menetap di pantai",
    body: `
      <p class="lede">Pada ${M.FIRST}, penjajah Inggeris membina sebuah kubu di Jamestown, Virginia. Menjelang ${M.LAST}, England mempunyai ${M.COLONIES.length} koloni di sepanjang pantai Atlantik.</p>
      <p><b>Koloni</b> ialah petempatan yang diperintah oleh negara yang jauh. Koloni ini diperintah oleh England (kemudian dipanggil Great Britain).</p>
      <p>Rajah itu menubuhkannya satu demi satu, mengikut urutan. Koloni dilukis dengan garis sempadan negeri hari ini, yang datang kemudian.</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "Tiga belas koloni, ditubuhkan satu demi satu",
  },
  {
    kicker: "4.1 · Tahun 5", title: "Mengapa orang Eropah menjelajah", sub: "jalan yang lebih pantas ke Asia",
    body: `
      <p class="lede">Pada tahun 1400-an, orang Eropah mahukan rempah, sutera dan emas dari Asia. Perjalanan melalui darat panjang, perlahan dan mahal.</p>
      <p>Pelaut berharap sampai ke Asia melalui laut. Kapal dan alat baharu, seperti kompas, membantu mereka belayar lebih jauh dari daratan.</p>
      <p><b>Christopher Columbus</b> percaya dia boleh sampai ke Asia dengan belayar ke barat. Sepanyol membiayai pelayarannya. Tiga buah kapalnya, iaitu ${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')}, meninggalkan Sepanyol pada ${M.SAIL.left}. Mereka singgah di Kepulauan Canary, kemudian merentasi Atlantik.</p>
      <p>Pada ${M.SAIL.landfall}, mereka sampai ke sebuah pulau di Bahamas. Columbus menyangka dia hampir dengan Asia. Dia sebenarnya telah sampai ke benua Amerika, tanah yang orang Eropah tidak tahu wujud, tetapi di mana berjuta-juta orang sudah pun tinggal.</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "Pelayaran pertama Columbus, 1492",
  },
  {
    kicker: "4.2 · Tahun 5", title: "Sepanyol, Perancis dan England", sub: "tiga empayar di Amerika Utara",
    body: `
      <p class="lede">Selepas Columbus, negara-negara Eropah berlumba-lumba menuntut tanah di benua Amerika.</p>
      ${rows(['country', "bandar kekal yang pertama", "apa yang dikehendakinya"], [
        ['Spain', `${S("St. Augustine")[0]}, ${S("St. Augustine")[2]}`, "emas dan perak, dan menyebarkan agamanya"],
        ['England', `${S("Jamestown")[0]}, ${S("Jamestown")[2]}`, "tanah untuk bertani, dan kekayaan untuk dijual"],
        ['France', `${S("Quebec")[0]}, ${S("Quebec")[2]}`, "bulu binatang, didagangkan dengan bangsa Orang Asli Amerika"],
      ])}
      <p>St. Augustine, di Florida, ialah bandar tertua yang ditubuhkan oleh orang Eropah di kawasan yang kini menjadi Amerika Syarikat. Belanda juga membina sebuah koloni, New Netherland, yang diambil oleh England pada 1664 dan dinamakan semula New York.</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "Sepanyol, England dan Perancis menetap",
  },
  {
    kicker: "4.3 · Tahun 5", title: "Jamestown dan Plymouth", sub: "koloni Inggeris yang pertama",
    body: `
      <p class="lede">Pada bulan Mei ${M.JAMESTOWN.year}, kira-kira ${M.JAMESTOWN.colonists} penjajah Inggeris membina sebuah kubu di Sungai James di Virginia. Mereka menamakannya <b>Jamestown</b>.</p>
      <p>Tahun-tahun pertama sukar. Ramai penjajah mati kerana kelaparan dan penyakit. Orang Powhatan, yang tinggal di situ, berdagang makanan dengan mereka, dan kadang-kadang melawan mereka.</p>
      <p>Kemudian penjajah mula menanam <b>tembakau</b> untuk dijual di England, dan koloni itu berkembang. Pada ${M.JAMESTOWN.assembly}, penjajah Virginia memilih dewan mereka sendiri untuk membuat undang-undang. Pada tahun yang sama, orang Afrika pertama yang diperhambakan dibawa ke Virginia.</p>
      <p>Pada ${M.PLYMOUTH.year}, <b>Pilgrim</b> belayar dengan kapal <b>Mayflower</b>, bersama ${M.PLYMOUTH.passengers} penumpang, dan menubuhkan Plymouth di Massachusetts. Sebelum mendarat, kaum lelaki menandatangani <b>Mayflower Compact</b>, bersetuju untuk membuat undang-undang yang adil bersama-sama. Orang Wampanoag membantu mereka belajar bertani di tanah itu.</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "Jamestown: kubu, kapal dan tembakau",
  },
  {
    kicker: "4.4 · Tahun 5", title: "Tiga wilayah koloni", sub: "bagaimana tanah membentuk setiap satu",
    body: `
      <p class="lede">Koloni berkembang menjadi tiga wilayah. Tanah dan iklim setiap wilayah membentuk cara orang hidup.</p>
      ${rows(['region', "tanah dan iklim", "bagaimana orang mencari rezeki"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>Di New England, pekan mengadakan <b>mesyuarat pekan</b> di mana kaum lelaki mengundi tentang hal tempatan. Philadelphia, di Koloni Tengah, menjadi bandar terbesar.</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "New England, Koloni Tengah dan Koloni Selatan",
  },
  {
    kicker: "4.5 · Tahun 5", title: "Perhambaan di koloni", sub: "orang yang ditahan dalam perhambaan",
    body: `
      <p class="lede"><b>Perhambaan</b> bermaksud orang dimiliki oleh orang lain dan dipaksa bekerja tanpa dibayar.</p>
      <p>Orang Afrika ditangkap, dirantai di dalam kapal dan dibawa merentasi Atlantik. Ramai yang mati dalam perjalanan. Mereka yang hidup dijual kepada penjajah. Anak-anak mereka juga diperhambakan.</p>
      <p>Perhambaan sah di kesemua tiga belas koloni. Kebanyakan orang yang diperhambakan bekerja di ladang besar di Selatan.</p>
      ${rows(['year', "penduduk di koloni", "Orang berkulit hitam"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>Menjelang ${M.POP[2][0]}, kira-kira 1 daripada ${Math.round(1 / M.SHARE_1750)} orang di koloni berkulit hitam, dan kebanyakan mereka diperhambakan. Orang yang diperhambakan menentang dengan pelbagai cara: mereka bekerja perlahan, melarikan diri, mengekalkan muzik dan kepercayaan mereka sendiri, dan kadang-kadang bangkit memberontak.</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "Penduduk di koloni, 1650–1750",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "Pantai Atlantik Amerika Utara, dilukis dengan garis sempadan negeri hari ini.", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "Tiga belas koloni Inggeris, masing-masing diterangi apabila ditubuhkan.", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "Tiga wilayah koloni.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "Lautan Atlantik, di antara Eropah dan Afrika serta benua Amerika.", facts: () => [["dilalui oleh Columbus", '1492']] },
  voyage: { text: "Laluan Columbus pada 1492: Sepanyol, Kepulauan Canary, kemudian ke barat merentasi Atlantik.", facts: s => [["meninggalkan Sepanyol", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "Amerika Utara, ketika tiga empayar Eropah mula menuntutnya.", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "New Spain: Mexico, dan Florida di utara.", facts: () => [["bandar pertama", "St. Augustine, 1565"]] },
  france: { text: "New France: di sepanjang Sungai St. Lawrence.", facts: () => [["bandar pertama", "Quebec, 1608"]] },
  england: { text: "Virginia Inggeris, dan kemudian koloni lain di sepanjang pantai.", facts: () => [["bandar pertama", "Jamestown, 1607"]] },
  fort: { text: "James Fort: segi tiga tiang kayu tinggi di tepi Sungai James.", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "Penjajah datang dengan tiga buah kapal kecil.", facts: () => [['arrived', "Mei 1607"]] },
  tobacco: { text: "Tembakau, yang dijual di England, menjadikan Virginia kaya dan mendorong keperluannya terhadap pekerja.", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "Orang Powhatan telah tinggal di sini lama sebelum orang Inggeris datang.", facts: () => [['homes', "rumah berbumbung kulit kayu"]] },
  chart: { text: "Berapa ramai orang yang tinggal di koloni.", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "Semua orang yang tinggal di tiga belas koloni (bangsa Orang Asli Amerika tidak dikira).", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "Orang berkulit hitam di koloni. Kebanyakannya diperhambakan.", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
