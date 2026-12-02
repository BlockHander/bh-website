// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Revolusi Amerika", sub: "dari pajak teh menjadi bangsa baru",
    body: `
      <p class="lede">Pada ${M.FROM}, tiga belas koloni bangga menjadi bagian dari Inggris. Pada ${M.TO}, mereka menjadi negara baru yang merdeka: Amerika Serikat.</p>
      <p><b>Revolusi</b> adalah perubahan besar, sering kali perjuangan untuk mengganti pemerintahan. Garis waktu menunjukkan langkah-langkahnya, satu demi satu.</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "Jalan menuju kemerdekaan, 1754–1783",
  },
  {
    kicker: "5.1 · Kelas 5", title: "Perang Prancis dan Indian", sub: "Inggris menang, dan butuh uang",
    body: `
      <p class="lede">Dari ${M.WAR.from} sampai ${M.WAR.to}, Inggris dan Prancis berperang memperebutkan Amerika Utara. Banyak bangsa asli ikut berperang, kebanyakan di pihak Prancis.</p>
      <p>Inggris menang. Prancis menyerahkan Kanada dan tanahnya di sebelah timur Sungai Mississippi kepada Inggris, dan tanahnya di sebelah barat sungai itu kepada Spanyol.</p>
      <p>Perang itu menghabiskan banyak uang Inggris. Untuk menjaga perdamaian dengan bangsa-bangsa asli, raja juga menarik <b>Garis Proklamasi 1763</b> di sepanjang Pegunungan Appalachian dan melarang para kolonis menetap di sebelah baratnya. Banyak kolonis marah.</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "Amerika Utara sebelum dan sesudah perang",
  },
  {
    kicker: "5.2 · Kelas 5", title: "Pajak dan protes", sub: "“tidak ada pajak tanpa perwakilan”",
    body: `
      <p class="lede">Untuk membayar perang, Parlemen, para pembuat hukum Inggris, memajaki koloni-koloni.</p>
      ${rows(['year', 'law', "apa yang dipajaki"], M.TAXES)}
      <p>Para kolonis tidak punya wakil di Parlemen. Mereka berkata hanya majelis terpilih mereka sendiri yang boleh memajaki mereka: “tidak ada pajak tanpa perwakilan.” Banyak yang <b>memboikot</b>, atau menolak membeli, barang-barang Inggris.</p>
      <p>Pada ${M.MASSACRE.date}, tentara Inggris menembaki kerumunan di Boston dan menewaskan ${M.MASSACRE.killed} orang: <b>Pembantaian Boston</b>. Pada ${M.PARTY.date}, para kolonis menaiki tiga kapal dan membuang ${M.PARTY.chests} peti teh ke Pelabuhan Boston: <b>Boston Tea Party</b>. Sebagai balasan, Inggris menutup pelabuhan itu.</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "Boston Tea Party, 1773",
  },
  {
    kicker: "5.3 · Kelas 5", title: "Perang dimulai", sub: "Lexington dan Concord",
    body: `
      <p class="lede">Pada ${M.BATTLE.date}, tentara Inggris berbaris dari Boston ke Concord untuk merampas senjata dan mesiu para kolonis.</p>
      <p>Para penunggang kuda, termasuk Paul Revere, memperingatkan pedesaan pada malam sebelumnya. <b>Milisi</b> koloni, yang disebut minutemen, menghadapi para tentara itu di Lexington lalu di Concord. Tembakan dilepaskan, dan pasukan Inggris berbaris kembali ke Boston sambil terus ditembaki sepanjang jalan.</p>
      <p>Revolusi Amerika telah dimulai. Kongres Kontinental Kedua, para pemimpin dari koloni-koloni, memilih <b>George Washington</b> untuk memimpin Tentara Kontinental yang baru.</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "Pawai ke Concord dan kembali",
  },
  {
    kicker: "5.4 · Kelas 5", title: "Deklarasi Kemerdekaan", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">Pada ${M.DECL.date}, Kongres Kontinental di ${M.DECL.place} mengesahkan <b>Deklarasi Kemerdekaan</b>. Deklarasi itu menyatakan bahwa koloni-koloni kini merdeka dan berdiri sendiri sebagai negara bagian.</p>
      <p>${M.DECL.author} menulis sebagian besar isinya. Kata-katanya yang paling terkenal adalah:</p>
      <blockquote>“${M.QUOTE}”</blockquote>
      <p>Deklarasi itu mendaftar kesalahan raja terhadap koloni-koloni. ${M.DECL.signers} orang menandatanganinya.</p>
      <p>Pada masa itu, “semua manusia” sebenarnya tidak mencakup semua orang. Orang-orang yang diperbudak, kaum perempuan, dan penduduk asli Amerika tidak mendapat hak-hak ini. Sejak itu orang terus berjuang agar janji itu menjadi kenyataan bagi semua.</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "Deklarasi, dan tanda tangannya",
  },
  {
    kicker: "5.5 · Kelas 5", title: "Memenangkan kemerdekaan", sub: "Saratoga, Valley Forge, dan Yorktown",
    body: `
      <p class="lede">Perang berlangsung delapan tahun. Tentara Kontinental lebih kecil dan lebih miskin daripada tentara Inggris, tetapi tidak menyerah.</p>
      <ul class="rules">
        <li><b>Saratoga, ${M.WIN.saratoga}</b>: kemenangan Amerika. Kemenangan ini meyakinkan Prancis untuk bergabung dalam perang di pihak Amerika pada ${M.WIN.france}.</li>
        <li><b>Valley Forge</b>: pasukan Washington melewati musim dingin yang dingin pada 1777–78 di sana, dalam keadaan lapar, dan berlatih agar bertempur lebih baik.</li>
        <li><b>Yorktown</b>: pasukan Amerika dan Prancis mengepung satu pasukan Inggris, dan armada Prancis menahan kapal-kapal Inggris agar tidak mendekat. Pasukan itu menyerah pada ${M.WIN.yorktown}.</li>
      </ul>
      <p>Dalam <b>Perjanjian Paris</b>, yang ditandatangani ${M.WIN.treaty}, Inggris mengakui Amerika Serikat. Wilayahnya membentang ke barat sampai Sungai Mississippi.</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "Amerika Serikat pada 1783",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "Garis waktu menempatkan peristiwa sesuai urutan terjadinya.", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "Setiap tiang adalah satu peristiwa di jalan menuju kemerdekaan.", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "sebelum 1754"]]; } },
  namap: { text: "Amerika Utara, saat perang mengubah siapa yang mengklaimnya.", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "Tanah Inggris: koloni-koloni, lalu Kanada dan tanah di sebelah timur Sungai Mississippi.", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "Tanah Prancis, semuanya diserahkan pada 1763.", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "Spanyol menerima Louisiana, di sebelah barat Sungai Mississippi.", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "Garis Proklamasi 1763: tidak ada kolonis di sebelah barat Appalachian.", facts: () => [['drawn', '1763']] },
  harbor: { text: "Pelabuhan Boston, tempat kapal-kapal teh bersandar.", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "Salah satu dari tiga kapal teh yang dinaiki malam itu.", facts: () => [['ships', '3']] },
  tea: { text: `Peti teh berpajak yang dibuang ke laut: ${M.PARTY.chests} semuanya.`, facts: s => [["ditampilkan di tepi kapal", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["seluruhnya", String(M.PARTY.chests)]] },
  patriots: { text: "Sons of Liberty, para kolonis yang memprotes pajak Inggris.", facts: () => [['protest', "Tea Act"]] },
  road: { text: "Jalan dari Boston ke arah barat menuju Lexington dan Concord.", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "Tentara Inggris, disebut redcoat karena seragam mereka.", facts: s => [['marching', M.U(c(s)) < 0.5 ? "menuju Concord" : "kembali ke Boston"]] },
  militia: { text: "Milisi koloni: petani dan warga kota yang dilatih untuk bertempur.", facts: () => [['towns', "Lexington, Concord"]] },
  declaration: { text: "Deklarasi Kemerdekaan: koloni-koloni adalah negara bagian yang merdeka dan berdiri sendiri.", facts: () => [['adopted', M.DECL.date], ["sebagian besar ditulis oleh", M.DECL.author]] },
  signers: { text: `Tanda tangan terisi satu per satu, ${M.DECL.signers} semuanya.`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "Dokumen ditulis dengan pena bulu dan tinta.", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "Amerika Utara setelah perang.", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "Amerika Serikat pada 1783: dari Atlantik sampai Sungai Mississippi.", facts: () => [["tepi barat", "Sungai Mississippi"], ['states', '13']] },
  yorktown: { text: "Yorktown, tempat pertempuran besar terakhir berakhir.", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "Kapal perang Prancis mencegah angkatan laut Inggris menyelamatkan pasukannya.", facts: () => [['ally', `Prancis, dari ${M.WIN.france}`]] },
};
