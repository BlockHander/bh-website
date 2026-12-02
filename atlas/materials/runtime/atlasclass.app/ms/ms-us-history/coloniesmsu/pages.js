// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const list = r => M.inRegion(r).map(c => `${c[0]} (${c[2]})`).join(', ');
const ALL = { ne: 1, mid: 1, ches: 1, south: 1 };

export const PAGES = [
  {
    kicker: "Bab 1", title: "Tiga belas tanah jajahan", sub: `${M.COLONIES[0][2]}–${M.COLONIES[12][2]}`,
    body: `
      <p class="lede">Antara ${M.COLONIES[0][2]} dengan ${M.COLONIES[12][2]}, England menubuhkan tiga belas koloni di sepanjang pantai Atlantik Amerika Utara.</p>
      <p>Dalam rajah itu, tahun berlalu dari ${M.FOUND.y0} hingga ${M.FOUND.y1}. Setiap koloni timbul apabila ia diasaskan, dan sebatang pin menandakan bandar pertamanya. Koloni-koloni itu dilukis dengan sempadan negeri hari ini, jadi Maine ialah sebahagian daripada Massachusetts dan West Virginia sebahagian daripada Virginia, seperti pada masa itu.</p>
      <p>Tanah itu tidak kosong. Berjuta-juta orang Indian Amerika tinggal di Amerika Utara, dalam beratus-ratus bangsa, dan koloni-koloni itu berkembang di tanah air mereka, melalui perdagangan, perjanjian dan peperangan.</p>
      <p>Ahli sejarah mengumpulkan koloni-koloni itu mengikut wilayah. Setiap satu mempunyai tanah, iklim, penduduk dan cara mencari rezekinya sendiri:</p>
      <ul class="rules">
        <li><b>New England:</b> ${list('ne')}.</li>
        <li><b>Koloni-Koloni Tengah:</b> ${list('mid')}.</li>
        <li><b>Koloni-Koloni Selatan:</b> Chesapeake, ${list('ches')}; dan lebih jauh ke selatan, ${list('south')}.</li>
      </ul>`,
    cam: { target: EP(-77.5, 38.5), az: 0, el: 60, dist: 70 }, lit: 'ches', look: ALL, scene: 'map',
    fig: "Tiga belas koloni, diasaskan",
  },
  {
    kicker: '1.1', title: "Jamestown dan Chesapeake", sub: "tembakau, perhimpunan pertama, dan perhambaan",
    body: `
      <p class="lede">Koloni Inggeris pertama yang kekal ialah Jamestown, Virginia, diasaskan pada Mei ${M.JAMES.year}.</p>
      <p>${M.JAMES.settlers} lelaki dan budak lelaki mendarat. Mereka datang untuk mencari emas dan menjadi kaya, bukan untuk bertani. Ramai yang mati kerana penyakit dan kelaparan, dan koloni itu hanya bertahan pada tahun-tahun awalnya dengan makanan yang didagangkan, atau diambil, daripada orang Powhatan.</p>
      <p><b>Tembakau</b> menyelamatkannya. John Rolfe menghantar tanaman pertamanya pada ${M.JAMES.tobacco}, dan tembakau laku di England. Para penanam mahu lebih banyak tanah dan lebih ramai pekerja. Pada mulanya kebanyakan pekerja ialah <b>hamba kontrak</b> (indentured servants), yang bekerja beberapa tahun untuk membayar tambang perjalanan mereka.</p>
      <p>${M.JAMES.burgesses} ialah titik perubahan dalam dua cara:</p>
      <ul class="rules">
        <li><b>House of Burgesses</b> bersidang, perhimpunan pertama yang dipilih dalam koloni-koloni Inggeris. Pemerintahan sendiri bermula di sini.</li>
        <li>Orang Afrika pertama yang tercatat tiba di Virginia Inggeris. Dalam beberapa dekad berikutnya, perhambaan menjadi undang-undang, dan orang Afrika yang dijadikan hamba menggantikan hamba kontrak sebagai pekerja utama di ladang-ladang Chesapeake.</li>
      </ul>
      <p>Maryland, diasaskan pada ${M.COLONIES[3][2]}, ialah tempat perlindungan bagi penganut Katolik Inggeris. Toleration Act 1649 melindungi ibadat semua penganut Kristian.</p>`,
    cam: { target: EP(-77.5, 38), az: 0, el: 58, dist: 44 }, lit: 'ches', look: { ches: 1 }, scene: 'map',
    fig: "Chesapeake: Virginia dan Maryland",
  },
  {
    kicker: '1.2', title: "New England", sub: "Pilgrim, Puritan dan mesyuarat bandar",
    body: `
      <p class="lede">New England diterokai oleh keluarga yang datang atas sebab agama.</p>
      <p>Golongan <b>Pilgrim</b> mahu berpisah daripada Gereja England. Pada ${M.NE.compact}, ${M.NE.passengers} penumpang belayar dengan <i>Mayflower</i>. Sebelum mendarat di Plymouth, ${M.NE.signers} lelaki menandatangani <b>Mayflower Compact</b>, satu perjanjian untuk membuat undang-undang yang adil dan mematuhinya. Ia contoh awal orang yang bersetuju untuk memerintah diri sendiri.</p>
      <p>Golongan <b>Puritan</b> mahu menyucikan gereja dari dalam. Bermula pada ${M.NE.bay}, beribu-ribu orang menetap di Koloni Massachusetts Bay. Setiap bandar menguruskan hal ehwalnya sendiri dalam <b>mesyuarat bandar</b>, dan bandar-bandar itu membina sekolah supaya kanak-kanak boleh membaca Bible. Harvard College dibuka pada ${M.NE.harvard}.</p>
      <p>Bukan semua orang bersetuju dengan pemimpin Puritan. <b>Roger Williams</b> dibuang negeri dan mengasaskan Providence, Rhode Island, pada ${M.COLONIES[5][2]}, tempat gereja dan kerajaan dipisahkan. Anne Hutchinson juga dibuang negeri.</p>
      <p>Tanahnya berbatu dan musim sejuknya panjang, jadi penduduk New England hidup daripada ladang kecil, perikanan, kayu balak, pembinaan kapal dan perdagangan.</p>`,
    cam: { target: EP(-71.5, 43), az: 0, el: 58, dist: 40 }, lit: 'ne', look: { ne: 1 }, scene: 'map',
    fig: "New England",
  },
  {
    kicker: '1.3', title: "Koloni-Koloni Tengah", sub: "banyak bangsa, banyak agama, banyak gandum",
    body: `
      <p class="lede">Koloni-Koloni Tengah ialah yang paling bercampur antara tiga wilayah itu.</p>
      <p>Orang Belanda mengasaskan New Netherland di Sungai Hudson. Apabila orang Inggeris merampasnya pada ${M.MID.taken}, ia menjadi New York dan New Jersey. Orang Sweden telah menetap di Delaware. Orang Jerman, Scots-Irish, Belanda, Inggeris dan Afrika, yang bebas dan yang dijadikan hamba, hidup berdekatan.</p>
      <p><b>William Penn</b>, seorang Quaker, menerima Pennsylvania pada ${M.MID.penn}. Dia menamakannya “holy experiment”: peneroka daripada apa-apa agama dialu-alukan, dan Penn membeli tanah daripada orang Lenape melalui perjanjian. Philadelphia menjadi bandar terbesar dalam koloni-koloni itu.</p>
      <p>Tanah yang subur dan iklim yang lebih sederhana menjadikan wilayah itu <b>bakul roti</b> koloni-koloni itu. Petani menanam gandum dan jagung serta menghantar tepung dari New York dan Philadelphia.</p>
      <table class="data">
        <tr><th>wilayah</th><th>tanah dan iklim</th><th>cara orang mencari rezeki</th></tr>
        <tr><td>New England</td><td>tanah berbatu, musim sejuk yang dingin</td><td>ladang kecil, perikanan, kapal, perdagangan</td></tr>
        <tr><td>Tengah</td><td>tanah subur, lebih sederhana</td><td>gandum dan bijirin lain, perdagangan</td></tr>
        <tr><td>Selatan</td><td>tanah subur, musim panas hangat yang panjang</td><td>ladang tembakau, beras dan indigo</td></tr>
      </table>`,
    cam: { target: EP(-75.5, 41), az: 0, el: 58, dist: 40 }, lit: 'mid', look: { mid: 1 }, scene: 'map',
    fig: "Koloni-Koloni Tengah",
  },
  {
    kicker: '1.4', title: "Koloni-Koloni Selatan", sub: "ladang dan tenaga kerja hamba",
    body: `
      <p class="lede">Di Selatan, iklim yang hangat dan musim tanaman yang panjang menjadikan <b>ladang besar</b> (plantation) menguntungkan.</p>
      <p>Carolina diberi piagam pada ${M.COLONIES[7][2]}. Di South Carolina, para penanam menanam <b>beras</b> dan <b>indigo</b> (pewarna biru) dengan tenaga kerja orang Afrika yang dijadikan hamba, ramai daripada mereka sudah tahu menanam beras di Afrika Barat. Menjelang awal 1700-an, orang yang dijadikan hamba melebihi bilangan penjajah bebas di sana. Pada 1739, dalam Pemberontakan Stono, orang yang dijadikan hamba bangkit dan berarak ke selatan menuju kebebasan di Florida Sepanyol sebelum mereka dihentikan.</p>
      <p><b>Georgia</b>, koloni terakhir, diberi piagam pada ${M.COLONIES[12][2]}. James Oglethorpe merancangnya sebagai permulaan baharu bagi orang Inggeris yang miskin dan sebagai penampan antara South Carolina dengan Florida Sepanyol. Ia mengharamkan perhambaan pada mulanya, kemudian membenarkannya pada 1751.</p>
      <p>Perhambaan sah di semua tiga belas koloni. Tetapi ia menjadi asas ekonomi Selatan, dan orang terkaya di wilayah itu ialah penanam yang memiliki ramai pekerja yang dijadikan hamba.</p>`,
    cam: { target: EP(-80.5, 34), az: 0, el: 58, dist: 46 }, lit: 'south', look: { south: 1 }, scene: 'map',
    fig: "Carolina dan Georgia",
  },
  {
    kicker: '1.5', title: "Laluan Tengah", sub: "perdagangan hamba Atlantik",
    body: `
      <p class="lede">Orang Afrika yang dijadikan hamba dibawa merentasi Atlantik dalam <b>Laluan Tengah</b> (Middle Passage), peringkat tengah bagi perdagangan segi tiga.</p>
      <p>Dari ${M.SLAVE.from} hingga ${M.SLAVE.to}, kira-kira ${M.SLAVE.embarked} juta orang Afrika dipaksa naik ke kapal hamba. Kira-kira ${M.SLAVE.landed} juta selamat dalam pelayaran itu; kira-kira ${M.pctLost()}% mati di laut, kerana penyakit, kelaparan dan kekejaman dalam ruang kapal yang sesak.</p>
      <p>Kebanyakannya dibawa ke Caribbean dan Brazil. Kira-kira ${k(M.SLAVE.mainland)} dibawa terus ke tanah besar Amerika Utara. Di sana, bilangan orang yang dijadikan hamba bertambah kebanyakannya melalui kelahiran, dan perhambaan diwarisi daripada ibu bapa kepada anak.</p>
      <p>Orang Afrika yang dijadikan hamba mengekalkan sebahagian budaya mereka: muzik, makanan, cerita dan kepercayaan. Mereka menentang dengan bekerja perlahan, melarikan diri dan, kadang-kadang, memberontak.</p>
      <p>Laluan merah ialah Laluan Tengah, dari Afrika Barat ke Hindia Barat.</p>`,
    cam: { target: AP(-38, 26), az: 0, el: 58, dist: 82 }, lit: 'passage', look: {}, scene: 'trade',
    fig: "Laluan Tengah",
  },
  {
    kicker: '1.6', title: "Perdagangan dan pemerintahan sendiri", sub: "merkantilisme, dan koloni-koloni mengurus hal ehwal mereka sendiri",
    body: `
      <p class="lede">England percaya bahawa koloni wujud untuk menjadikan negara induk kaya.</p>
      <p>Idea ini dipanggil <b>merkantilisme</b>. Koloni menghantar bahan mentah (tembakau, beras, bulu binatang, kayu balak) ke England, dan membeli barangan buatan England (kain, alat). <b>Navigation Acts</b>, dari 1651 dan seterusnya, menetapkan bahawa banyak barangan koloni hanya boleh dihantar ke England, dengan kapal Inggeris atau kapal koloni.</p>
      <p>Pedagang New England juga belayar dalam <b>perdagangan segi tiga</b>: rum ke Afrika Barat, orang Afrika yang dijadikan hamba ke Hindia Barat, dan gula serta molasses kembali ke New England untuk membuat lebih banyak rum.</p>
      <p>England jauh, dan ia sering tidak menguatkuasakan undang-undang perdagangannya dengan ketat. Ahli sejarah menyebutnya <b>salutary neglect</b> (pengabaian yang bermanfaat). Sementara itu, setiap koloni memilih satu <b>dewan perhimpunan</b> yang meluluskan undang-undang dan mengundi cukai, seperti yang dilakukan oleh House of Burgesses dan mesyuarat bandar New England. Hanya sesetengah penjajah boleh mengundi, biasanya lelaki kulit putih yang memiliki harta. Namun, para penjajah terbiasa memerintah diri sendiri, dan tabiat itu penting apabila Britain cuba mengetatkan kawalannya.</p>`,
    cam: { target: AP(-40, 32), az: 0, el: 58, dist: 86 }, lit: 'england', look: {}, scene: 'trade',
    fig: "Laluan perdagangan koloni",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const reg = r => ({ text: `${M.REGIONS[r][0].toUpperCase()}${M.REGIONS[r].slice(1)}: ${M.inRegion(r).map(c => c[0]).join(', ')}.`, facts: s => M.inRegion(r).map(c => [c[0], M.foundYear(s.c) >= c[2] ? `founded ${c[2]}` : `belum lagi (${c[2]})`]) });
export const PLATES = {
  land: { text: "Pantai Atlantik Amerika Utara, sebagai relief kertas. Koloni-koloni dilukis dengan sempadan negeri hari ini.", facts: s => [['year', `${Math.floor(M.foundYear(s.c))}`], ["koloni ditubuhkan", `${M.foundedBy(M.foundYear(s.c))} daripada 13`]] },
  ne: reg('ne'), mid: reg('mid'), ches: reg('ches'), south: reg('south'),
  atlantic: { text: "Dunia Atlantik: koloni-koloni berdagang dengan England, Hindia Barat dan Afrika Barat.", facts: () => [] },
  passage: { text: "Laluan Tengah (Middle Passage): orang Afrika yang dijadikan hamba dibawa dari Afrika Barat ke benua Amerika.", facts: () => [["dipaksa menaiki kapal, 1501–1866", `kira-kira ${M.SLAVE.embarked} juta`], ["selamat dalam pelayaran", `kira-kira ${M.SLAVE.landed} juta`], ["ke tanah besar Amerika Utara", `about ${k(M.SLAVE.mainland)}`]] },
  triangle: { text: "Perdagangan segi tiga: rum ke Afrika, orang yang dijadikan hamba ke Hindia Barat, molasses ke New England.", facts: s => [["peringkat yang sedang belayar", `${M.legOn(s.c)} daripada 3`]] },
  england: { text: "Merkantilisme: barangan mentah ke England, barangan buatan kembali ke koloni.", facts: () => [["ke England", "tembakau, beras, bulu binatang, kayu balak"], ["ke koloni", "kain, alat, barangan lain"]] },
};
