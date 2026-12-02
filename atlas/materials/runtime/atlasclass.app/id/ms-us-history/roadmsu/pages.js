// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const yr = y => Math.floor(y);
const acts = kind => M.ACTS.filter(r => r[2] === kind);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Jalan menuju revolusi", sub: '1754–1775',
    body: `
      <p class="lede">Pada 1763 sebagian besar kolonis bangga menjadi orang Inggris. Dua belas tahun kemudian, milisi kolonial menembaki tentara Inggris.</p>
      <p>Apa yang berubah? Inggris memenangkan perang yang panjang, dan untuk membayarnya, Parlemen mulai memajaki koloni secara langsung. Para kolonis menjawab bahwa hanya majelis yang mereka pilih sendiri yang boleh memajaki mereka.</p>
      <p>Garis waktu menunjukkan polanya. Setiap balok merah di depan adalah tindakan Inggris, kebanyakan berupa undang-undang Parlemen; setiap balok biru di belakang adalah jawaban para kolonis. Tindakan, jawaban, tindakan yang lebih keras, jawaban yang lebih keras: dari ${M.TL.y0} sampai ${yr(M.ACTS.at(-1)[0])}, langkah-langkah itu berujung pada perang.</p>`,
    cam: { target: [ST.acts, 1.4, 0.4], az: 0, el: 22, dist: 66 }, lit: 'timeline', look: {}, scene: 'acts',
    fig: "Undang-undang dan jawabannya, 1763–1775",
  },
  {
    kicker: '2.1', title: "Perang Prancis dan Indian", sub: `${M.WAR.y0}–${M.WAR.y1}`,
    body: `
      <p class="lede">Inggris dan Prancis sama-sama mengklaim lembah Sungai Ohio. Perebutan itu menjadi perang dunia.</p>
      <p>Pada ${M.WAR.y0}, seorang perwira muda Virginia, <b>George Washington</b>, bentrok dengan pasukan Prancis di dekat Sungai Ohio dan terpaksa menyerah di Fort Necessity. Para kolonis menyebut perang yang menyusul itu <b>Perang Prancis dan Indian</b>, karena Prancis berperang bersama banyak bangsa Indian Amerika.</p>
      <p>Pada tahun yang sama, Benjamin Franklin mengusulkan <b>Albany Plan of Union</b>, sebuah dewan untuk menyatukan koloni demi pertahanan. Majelis-majelis kolonial menolaknya: masing-masing ingin mempertahankan kekuasaannya sendiri.</p>
      <p>Setelah kekalahan awal, Inggris mengirim lebih banyak pasukan dan uang. Inggris merebut Fort Duquesne (1758), Quebec (1759), dan Montreal (1760). Dalam <b>Perjanjian Paris</b> (${M.WAR.paris}), Prancis menyerahkan Kanada dan wilayahnya di sebelah timur Sungai Mississippi kepada Inggris; Louisiana di sebelah barat sungai sudah lebih dulu diserahkan kepada Spanyol. Perhatikan peta: New France yang biru berubah menjadi merah.</p>
      <p><b>Akibatnya.</b> Inggris telah memenangkan sebuah kekaisaran, tetapi utang nasionalnya hampir dua kali lipat, dari sekitar £${M.DEBT.before} juta menjadi sekitar £${M.DEBT.after} juta. Parlemen memutuskan bahwa para kolonis harus ikut membayar pertahanan mereka sendiri.</p>`,
    cam: { target: NP(-84, 40), az: 0, el: 58, dist: 80 }, lit: 'britain', look: {}, scene: 'na',
    fig: "Amerika Utara, 1754 dan 1763",
  },
  {
    kicker: '2.2', title: "Proklamasi 1763", sub: "garis di sepanjang pegunungan",
    body: `
      <p class="lede">Setelah Prancis pergi, bangsa-bangsa Indian Amerika tidak lagi punya sekutu Eropa untuk diadu dengan Inggris.</p>
      <p>Pada 1763 seorang pemimpin Ottawa, <b>Pontiac</b>, memimpin bangsa-bangsa di wilayah Danau-Danau Besar menyerang benteng-benteng Inggris. Untuk menjaga perdamaian dan menghindari perang mahal lainnya, Raja George III mengeluarkan <b>Proklamasi 1763</b>: para kolonis dilarang menetap di sebelah barat Pegunungan Appalachia (garis hitam).</p>
      <p>Garis yang sama terlihat berbeda dari tiap sisi:</p>
      <ul class="rules">
        <li>Bagi bangsa-bangsa pribumi, garis itu melindungi sebagian tanah air mereka, untuk sementara.</li>
        <li>Bagi pemerintah Inggris, itu cara murah untuk menjaga perdamaian di perbatasan.</li>
        <li>Bagi para kolonis, terutama spekulan tanah dan petani yang telah berperang demi lembah Ohio, garis itu merampas hadiah yang sudah mereka menangkan. Banyak yang mengabaikannya dan tetap pindah ke barat.</li>
      </ul>`,
    cam: { target: NP(-82, 38), az: 0, el: 60, dist: 60 }, lit: 'proc', look: { proc: 1 }, scene: 'na',
    fig: "Garis Proklamasi 1763",
  },
  {
    kicker: '2.3', title: "No taxation without representation", sub: "Stamp Act dan Townshend Acts",
    body: `
      <p class="lede">Para kolonis berkata Parlemen tidak berhak memajaki mereka, karena mereka tidak memilih satu pun anggota Parlemen.</p>
      <p><b>Stamp Act</b> (1765) memajaki kertas cetak: surat kabar, izin, dokumen hukum, bahkan kartu remi. Para kolonis memprotes. Delegasi dari ${M.STAMP.congress} koloni bertemu dalam <b>Stamp Act Congress</b>, pertama kalinya koloni bertindak bersama menentang undang-undang Inggris. Para pedagang sepakat melakukan <b>boikot</b>, yaitu menolak membeli barang Inggris. Sons of Liberty menakut-nakuti para penjual perangko pajak sampai mereka berhenti.</p>
      <p>Parlemen mencabut Stamp Act pada 1766, tetapi dalam <b>Declaratory Act</b> Parlemen menyatakan berhak membuat undang-undang untuk koloni “in all cases whatsoever.” Pada 1767, <b>Townshend Acts</b> memajaki kaca, timbal, cat, kertas, dan teh. Boikot kembali, dan <b>Daughters of Liberty</b> memintal kain mereka sendiri, yang disebut kain rumahan, alih-alih membeli kain Inggris.</p>
      <table class="data"><tr><th>tahun</th><th>tindakan Inggris</th></tr>${acts('act').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts - 4.5, 1.2, 0.4], az: 0, el: 22, dist: 40 }, lit: 'acts', look: {}, scene: 'acts',
    fig: "Tindakan Inggris",
  },
  {
    kicker: '2.4', title: "Pembantaian Boston dan Pesta Teh", sub: "1770 dan 1773",
    body: `
      <p class="lede">Pasukan Inggris dikirim ke Boston pada 1768 untuk menjaga ketertiban. Ketegangan meningkat.</p>
      <p>Pada ${M.MASSACRE.date}, kerumunan melempari tentara dengan bola salju dan hinaan di King Street. Para tentara menembak, dan ${M.MASSACRE.killed} kolonis tewas, di antaranya Crispus Attucks, seorang pelaut keturunan Afrika dan pribumi. Ukiran Paul Revere tentang “Boston Massacre” menyebarkan kemarahan ke seluruh koloni. Namun John Adams, pengacara kaum Patriot, membela para tentara itu di pengadilan, karena ia percaya setiap orang berhak atas pengadilan yang adil.</p>
      <p>Pada 1773, <b>Tea Act</b> mengizinkan East India Company menjual tehnya dengan murah di koloni, dengan pajak yang tetap termasuk di dalamnya. Para kolonis melihatnya sebagai tipu daya agar mereka menerima hak Parlemen untuk memajaki. Pada malam ${M.TEA.date}, orang-orang yang menyamar sebagai Indian Mohawk menaiki tiga kapal di Boston dan membuang ${M.TEA.chests} peti teh ke pelabuhan: <b>Boston Tea Party</b>.</p>`,
    cam: { target: [ST.tea, 1.2, 0.4], az: 16, el: 26, dist: 58 }, lit: 'chests', look: {}, scene: 'tea',
    fig: "Pelabuhan Boston, 16 Desember 1773",
  },
  {
    kicker: '2.5', title: "Intolerable Acts", sub: "Inggris menghukum Boston, dan koloni-koloni bersatu",
    body: `
      <p class="lede">Parlemen menjawab Tea Party dengan undang-undang yang begitu keras sehingga para kolonis menyebutnya <b>Intolerable Acts</b> (1774).</p>
      <ul class="rules">
        <li>Pelabuhan Boston ditutup sampai teh itu dibayar.</li>
        <li>Massachusetts kehilangan sebagian besar pemerintahan sendirinya; rapat kota dibatasi.</li>
        <li>Tentara Inggris boleh ditempatkan di bangunan kosong milik para kolonis.</li>
      </ul>
      <p>Undang-undang itu dimaksudkan untuk mengucilkan Boston. Sebaliknya, koloni-koloni lain mengirim makanan dan dukungan. <b>Komite korespondensi</b>, yaitu kelompok yang saling berkirim surat di antara koloni-koloni, menyebarkan kabar itu.</p>
      <p>Pada September ${M.FCC.year}, delegasi dari ${M.FCC.colonies} dari 13 koloni (semuanya kecuali Georgia) bertemu di Philadelphia sebagai <b>First Continental Congress</b>. Mereka mengajukan petisi kepada raja, sepakat memboikot barang Inggris, dan mendesak para kolonis melatih milisi mereka.</p>
      <table class="data"><tr><th>tahun</th><th>jawaban para kolonis</th></tr>${acts('answer').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts + 4.5, 1.6, -0.2], az: 0, el: 22, dist: 40 }, lit: 'answers', look: {}, scene: 'acts',
    fig: "Jawaban para kolonis",
  },
  {
    kicker: '2.6', title: "Lexington dan Concord", sub: M.ROAD.date,
    body: `
      <p class="lede">Perang dimulai ketika tentara Inggris berbaris keluar dari Boston untuk merebut senjata milisi di Concord.</p>
      <p>Pada malam 18 April 1775, Paul Revere dan William Dawes berkuda untuk memperingatkan kota-kota bahwa pasukan reguler Inggris datang. Saat fajar pada ${M.ROAD.date}, pasukan reguler bertemu milisi di lapangan Lexington. Tembakan dilepaskan, dan delapan anggota milisi tewas. Di North Bridge, Concord, milisi balas menembak dan pasukan Inggris berbalik menuju Boston. Sepanjang jalan pulang, milisi dari kota-kota sekitar menembaki mereka dari belakang pohon dan tembok.</p>
      <p>Puluhan tahun kemudian penyair Ralph Waldo Emerson menyebut tembakan pertama di Concord sebagai “the shot heard round the world.”</p>
      <p>Pada ${M.ROAD.second}, <b>Second Continental Congress</b> bersidang. Kongres itu mengangkat George Washington sebagai panglima Pasukan Kontinental yang baru. Pada ${M.ROAD.bunker}, dalam Pertempuran Bunker Hill, para kolonis menunjukkan bahwa mereka sanggup menghadapi pasukan reguler Inggris. Koloni-koloni sudah berperang, meski sebagian besar masih berharap berdamai dengan raja.</p>`,
    cam: { target: [ST.road, 0.4, 0.6], az: 0, el: 34, dist: 54 }, lit: 'regulars', look: {}, scene: 'road',
    fig: "Jalan menuju Concord, 19 April 1775",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  na: { text: "Amerika Utara sebagai relief kertas: siapa yang mengklaim tanah itu, sebelum dan sesudah perang.", facts: s => [['year', `${yr(M.warYear(s.c))}`]] },
  britain: { text: "Amerika Utara Inggris: tiga belas koloni, Nova Scotia, dan Hudson’s Bay; setelah perang, Kanada dan tanah sampai Sungai Mississippi.", facts: () => [["utang sebelum perang", `sekitar £${M.DEBT.before} juta`], ["utang sesudahnya", `sekitar £${M.DEBT.after} juta`]] },
  france: { text: "New France dan Louisiana: sedikit pemukim, banyak benteng dan pos dagang, banyak sekutu pribumi.", facts: () => [['lost', `seluruh wilayah daratannya, ${M.WAR.paris}`]] },
  spain: { text: "Amerika Spanyol. Spanyol kehilangan Florida kepada Inggris pada 1763 tetapi memperoleh Louisiana di sebelah barat Sungai Mississippi.", facts: () => [] },
  proc: { text: "Garis Proklamasi 1763, sepanjang pemisah air Pegunungan Appalachia: tidak ada permukiman kolonial di seberangnya.", facts: () => [["dikeluarkan oleh", "Raja George III"], ['year', `${M.WAR.proclamation}`]] },
  battles: { text: "Pertempuran dalam Perang Prancis dan Indian, dari penyerahan Washington sampai jatuhnya Montreal.", facts: () => [] },
  timeline: { text: "Garis waktu dari 1763 sampai 1776, satu garis per tahun.", facts: s => [['year', `${yr(M.tlYear(s.c))}`], ['latest', M.lastAct(s.c)?.[1] ?? '']] },
  acts: { text: "Tindakan Inggris: undang-undang dan kebijakan yang dibuat di London untuk koloni, dan tentaranya di Boston.", facts: s => [["sejauh ini", `${M.count(s.c, 'act')} of ${acts('act').length}`]] },
  answers: { text: "Jawaban para kolonis: petisi, boikot, kongres, dan kerumunan massa.", facts: s => [["sejauh ini", `${M.count(s.c, 'answer')} of ${acts('answer').length}`]] },
  harbor: { text: "Griffin’s Wharf, Boston, tempat ketiga kapal teh itu ditambatkan.", facts: () => [['date', M.TEA.date]] },
  ships: { text: `Kapal-kapal teh: ${M.TEA.ships.join(', the ')}.`, facts: () => [['ships', `${M.TEA.ships.length}`]] },
  chests: { text: "Peti-peti teh East India Company, dipecahkan dan dibuang ke pelabuhan.", facts: s => [["sudah dibuang", `${M.dumped(s.c)}`], ["seluruhnya", `${M.TEA.chests}`]] },
  road: { text: "Jalan dari Boston ke arah barat menuju Lexington dan Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  towns: { text: "Boston, Lexington, dan Concord, Massachusetts.", facts: () => [] },
  regulars: { text: "Pasukan reguler Inggris, dikirim untuk merebut senjata dan mesiu milisi di Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  militia: { text: "Milisi dan minutemen, prajurit warga dari kota-kota, siap dalam hitungan semenit.", facts: () => [['date', M.ROAD.date]] },
};
