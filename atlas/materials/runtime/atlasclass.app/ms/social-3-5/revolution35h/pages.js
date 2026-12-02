// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Revolusi Amerika", sub: "dari cukai teh kepada sebuah negara baharu",
    body: `
      <p class="lede">Pada ${M.FROM}, tiga belas tanah jajahan berasa bangga menjadi rakyat Britain. Menjelang ${M.TO}, mereka menjadi sebuah negara merdeka yang baharu: Amerika Syarikat.</p>
      <p><b>Revolusi</b> ialah perubahan besar, selalunya perjuangan untuk menggantikan sesebuah kerajaan. Garis masa menunjukkan langkah-langkahnya, satu demi satu.</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "Jalan menuju kemerdekaan, 1754–1783",
  },
  {
    kicker: "5.1 · Gred 5", title: "Perang Perancis dan India", sub: "Britain menang, dan memerlukan wang",
    body: `
      <p class="lede">Dari ${M.WAR.from} hingga ${M.WAR.to}, Britain dan Perancis berperang untuk merebut Amerika Utara. Ramai bangsa Orang Asli juga berperang, kebanyakannya di sebelah Perancis.</p>
      <p>Britain menang. Perancis menyerahkan Kanada dan tanahnya di timur Sungai Mississippi kepada Britain, dan tanahnya di barat sungai itu kepada Sepanyol.</p>
      <p>Perang itu menelan belanja yang sangat besar bagi Britain. Untuk menjaga keamanan dengan bangsa Orang Asli, raja juga melukis <b>Proclamation Line 1763</b> di sepanjang Banjaran Appalachian dan menyuruh penjajah supaya tidak menetap di sebelah baratnya. Ramai penjajah berasa marah.</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "Amerika Utara sebelum dan selepas perang",
  },
  {
    kicker: "5.2 · Gred 5", title: "Cukai dan bantahan", sub: "“tiada cukai tanpa perwakilan”",
    body: `
      <p class="lede">Untuk membayar kos perang, Parlimen, iaitu penggubal undang-undang Britain, mengenakan cukai ke atas tanah jajahan.</p>
      ${rows(['year', 'law', "apa yang dicukai"], M.TAXES)}
      <p>Penjajah tidak mempunyai wakil di Parlimen. Mereka berkata hanya dewan yang dipilih oleh mereka sendiri yang boleh mengenakan cukai ke atas mereka: “tiada cukai tanpa perwakilan.” Ramai yang <b>memboikot</b>, atau enggan membeli, barangan Britain.</p>
      <p>Pada ${M.MASSACRE.date}, askar Britain melepaskan tembakan ke arah orang ramai di Boston dan membunuh ${M.MASSACRE.killed} orang: <b>Pembunuhan Boston</b>. Pada ${M.PARTY.date}, penjajah menaiki tiga buah kapal dan mencampak ${M.PARTY.chests} peti teh ke Pelabuhan Boston: <b>Boston Tea Party</b>. Sebagai balasan, Britain menutup pelabuhan itu.</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "Boston Tea Party, 1773",
  },
  {
    kicker: "5.3 · Gred 5", title: "Perang bermula", sub: "Lexington dan Concord",
    body: `
      <p class="lede">Pada ${M.BATTLE.date}, askar Britain berarak dari Boston ke Concord untuk merampas senjata dan serbuk bedil penjajah.</p>
      <p>Penunggang kuda, termasuk Paul Revere, memberi amaran kepada kawasan luar bandar pada malam sebelumnya. <b>Militia</b> penjajah, yang dipanggil minutemen, menentang askar itu di Lexington dan kemudian di Concord. Tembakan dilepaskan, dan askar Britain berarak pulang ke Boston sambil ditembak sepanjang jalan.</p>
      <p>Revolusi Amerika telah bermula. Second Continental Congress, iaitu pemimpin dari tanah jajahan, memilih <b>George Washington</b> untuk mengetuai Continental Army yang baharu.</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "Perarakan ke Concord dan kembali",
  },
  {
    kicker: "5.4 · Gred 5", title: "Perisytiharan Kemerdekaan", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">Pada ${M.DECL.date}, Continental Congress di ${M.DECL.place} menerima pakai <b>Deklarasi Kemerdekaan</b>. Deklarasi itu menyatakan bahawa tanah jajahan kini bebas dan merdeka.</p>
      <p>${M.DECL.author} menulis sebahagian besarnya. Kata-katanya yang paling terkenal ialah:</p>
      <blockquote>“${M.QUOTE}”</blockquote>
      <p>Deklarasi itu menyenaraikan kesalahan raja terhadap tanah jajahan. ${M.DECL.signers} orang menandatanganinya.</p>
      <p>Pada masa itu, “semua lelaki” tidak benar-benar merangkumi semua orang. Orang yang diperhambakan, wanita dan Orang Asli Amerika tidak mendapat hak ini. Sejak itu, manusia terus berusaha supaya janji itu benar bagi semua orang.</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "Deklarasi, dan tandatangannya",
  },
  {
    kicker: "5.5 · Gred 5", title: "Memenangi kemerdekaan", sub: "Saratoga, Valley Forge dan Yorktown",
    body: `
      <p class="lede">Perang itu berlangsung selama lapan tahun. Continental Army lebih kecil dan lebih miskin daripada tentera Britain, tetapi tidak berputus asa.</p>
      <ul class="rules">
        <li><b>Saratoga, ${M.WIN.saratoga}</b>: kemenangan Amerika. Kemenangan itu meyakinkan Perancis untuk menyertai perang di pihak Amerika pada ${M.WIN.france}.</li>
        <li><b>Valley Forge</b>: tentera Washington menghabiskan musim sejuk 1777–78 yang dingin di sana, dalam keadaan lapar, dan berlatih supaya bertempur dengan lebih baik.</li>
        <li><b>Yorktown</b>: tentera Amerika dan Perancis memerangkap sebuah tentera Britain, dan armada Perancis menghalang kapal Britain daripada mendekat. Tentera itu menyerah pada ${M.WIN.yorktown}.</li>
      </ul>
      <p>Dalam <b>Perjanjian Paris</b>, yang ditandatangani pada ${M.WIN.treaty}, Britain mengiktiraf Amerika Syarikat. Tanahnya terbentang ke barat sehingga Sungai Mississippi.</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "Amerika Syarikat pada 1783",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "Garis masa menyusun peristiwa mengikut urutan ia berlaku.", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "Setiap tiang ialah satu peristiwa di jalan menuju kemerdekaan.", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "sebelum 1754"]]; } },
  namap: { text: "Amerika Utara, ketika perang mengubah siapa yang menuntutnya.", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "Tanah Britain: tanah jajahan, kemudian Kanada dan tanah di timur Mississippi.", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "Tanah Perancis, semuanya diserahkan pada 1763.", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "Sepanyol menerima Louisiana, di barat Mississippi.", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "Proclamation Line 1763: tiada penjajah di barat Banjaran Appalachian.", facts: () => [['drawn', '1763']] },
  harbor: { text: "Pelabuhan Boston, tempat kapal teh ditambat.", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "Salah satu daripada tiga kapal teh yang dinaiki pada malam itu.", facts: () => [['ships', '3']] },
  tea: { text: `Peti teh yang dicukai, dicampak ke laut: ${M.PARTY.chests} kesemuanya.`, facts: s => [["ditunjukkan di tepi kapal", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["keseluruhan", String(M.PARTY.chests)]] },
  patriots: { text: "Sons of Liberty, penjajah yang membantah cukai Britain.", facts: () => [['protest', "Tea Act"]] },
  road: { text: "Jalan dari Boston ke barat menuju Lexington dan Concord.", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "Askar Britain, digelar redcoat kerana pakaian seragam mereka.", facts: s => [['marching', M.U(c(s)) < 0.5 ? "keluar ke Concord" : "kembali ke Boston"]] },
  militia: { text: "Militia penjajah: petani dan penduduk bandar yang dilatih untuk bertempur.", facts: () => [['towns', "Lexington, Concord"]] },
  declaration: { text: "Deklarasi Kemerdekaan: tanah jajahan ialah negeri yang bebas dan merdeka.", facts: () => [['adopted', M.DECL.date], ["sebahagian besarnya ditulis oleh", M.DECL.author]] },
  signers: { text: `Tandatangan mula memenuhi dokumen, ${M.DECL.signers} kesemuanya.`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "Dokumen ditulis dengan pen bulu dan dakwat.", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "Amerika Utara selepas perang.", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "Amerika Syarikat pada 1783: dari Atlantik hingga Mississippi.", facts: () => [["sempadan barat", "Sungai Mississippi"], ['states', '13']] },
  yorktown: { text: "Yorktown, tempat pertempuran besar yang terakhir tamat.", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "Kapal perang Perancis menghalang tentera laut Britain daripada menyelamatkan tenteranya.", facts: () => [['ally', `Perancis, dari ${M.WIN.france}`]] },
};
