// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAPCAM = { target: NP(-98, 39), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Bab 6", title: "Republik awal", sub: '1789–1825',
    body: `
      <p class="lede">Konstitusi adalah rencana di atas kertas. Para presiden pertama harus membuatnya berjalan, dan sepanjang jalan mereka melipatgandakan luas negara.</p>
      <p>Dalam gambar, tanah berwarna merah adalah <b>Pembelian Louisiana</b> (Louisiana Purchase) pada 1803; garis hitam adalah rute Lewis dan Clark ke Pasifik.</p>
      <table class="data"><tr><th>presiden</th><th>tahun</th><th>partai</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: "Pembelian Louisiana dan Lewis dan Clark",
  },
  {
    kicker: '6.1', title: "Washington menetapkan preseden", sub: '1789–1797',
    body: `
      <p class="lede">George Washington mengucapkan sumpah jabatan pada ${M.INAUG.date}, di ${M.INAUG.city}. Segala yang ia lakukan menjadi <b>preseden</b>, contoh bagi para presiden sesudahnya.</p>
      <ul class="rules">
        <li><b>Kabinet.</b> Konstitusi tidak menyebutkannya. Washington memilih kepala departemen untuk menasihatinya: ${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}.</li>
        <li><b>Menegakkan hukum.</b> Pada ${M.WHISKEY}, para petani di Pennsylvania bagian barat memberontak melawan pajak atas wiski. Washington memimpin milisi untuk mengakhiri <b>Pemberontakan Wiski</b>, menunjukkan bahwa pemerintah baru itu bisa menegakkan undang-undangnya, hal yang tidak bisa dilakukan pemerintah lama di bawah Pasal-Pasal Konfederasi.</li>
        <li><b>Dua masa jabatan.</b> Ia mundur setelah dua masa jabatan. Setiap presiden mengikuti contohnya sampai Franklin Roosevelt; Amandemen ke-22 (1951) menjadikannya hukum.</li>
      </ul>
      <p>Dalam <b>Pidato Perpisahan</b> (${M.FAREWELL}), Washington memperingatkan bangsa Amerika agar menjauhi partai politik yang saling membenci dan aliansi permanen dengan negara asing.</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: "Washington dan kabinetnya",
  },
  {
    kicker: '6.2', title: "Hamilton, Jefferson, dan partai-partai pertama", sub: "dua pandangan tentang bangsa",
    body: `
      <p class="lede">Peringatan Washington datang terlambat: kabinetnya sendiri sudah terpecah menjadi partai-partai politik pertama.</p>
      <table class="data"><tr><th></th><th>Kaum Federalis</th><th>Kaum Demokrat-Republik</th></tr>
        ${row('leader', "Alexander Hamilton", "Thomas Jefferson")}
        ${row("pemerintah nasional", 'strong', "terbatas; lebih banyak kekuasaan untuk negara-negara bagian")}
        ${row("cara membaca Konstitusi", "<b>longgar</b>: Kongres boleh melakukan apa yang “necessary and proper” (perlu dan patut)", "<b>ketat</b>: hanya apa yang diizinkan dengan jelas")}
        ${row("ekonomi", "perdagangan, bank, dan manufaktur", "petani dan tanah")}
        ${row("dukungan terkuat di", "New England dan kota-kota", "Selatan dan Barat")}</table>
      <p>Rencana Hamilton membuat pemerintah nasional membayar utang perang negara-negara bagian dan mendirikan <b>bank nasional</b> (${M.BANK}). Jefferson berpendapat Konstitusi tidak memberi Kongres kekuasaan untuk mendirikan bank.</p>
      <p>Dalam pemilihan 1800, Jefferson mengalahkan Presiden John Adams, seorang Federalis, dan kekuasaan berpindah secara damai dari satu partai ke partai lain. Jefferson menyebutnya “Revolusi 1800.” Lempeng-lempeng itu menunjukkan partai tiap presiden: biru untuk Federalis, merah untuk Demokrat-Republik.</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: "Lima presiden pertama, menurut partai",
  },
  {
    kicker: '6.3', title: "Marbury v. Madison", sub: `peninjauan yudisial, ${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">Pada 1803 Mahkamah Agung mengklaim kekuasaan untuk membatalkan undang-undang yang bertentangan dengan Konstitusi.</p>
      <p>William Marbury ditunjuk sebagai hakim perdamaian oleh Presiden Adams pada hari-hari terakhir masa jabatannya, tetapi surat pengangkatannya tidak pernah disampaikan. Ia meminta Mahkamah Agung memerintahkan menteri luar negeri Jefferson, James Madison, untuk menyampaikannya.</p>
      <p>Ketua Mahkamah <b>John Marshall</b> memutuskan bahwa Marbury berhak atas surat pengangkatannya, tetapi bagian dari ${M.MARBURY.act} yang membolehkannya membawa perkaranya langsung ke Mahkamah Agung melampaui apa yang diizinkan Konstitusi. Jadi bagian undang-undang itu batal. Marshall menulis:</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>Kekuasaan ini, <b>peninjauan yudisial</b>, menjadikan pengadilan cabang yang setara, mampu mengawasi Kongres dan presiden. Gambar ini menunjukkannya sebagai timbangan: Konstitusi lebih berat daripada undang-undang apa pun yang bertentangan dengannya.</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: "Peninjauan yudisial",
  },
  {
    kicker: '6.4', title: "Pembelian Louisiana", sub: "dan Lewis dan Clark, 1803–1806",
    body: `
      <p class="lede">Pada 1803 Amerika Serikat membeli Louisiana dari Prancis dan luasnya hampir dua kali lipat.</p>
      <p>Jefferson hanya ingin membeli New Orleans, pelabuhan tempat petani Barat mengirim hasil panen mereka menyusuri Sungai Mississippi. Tetapi Napoleon, penguasa Prancis, membutuhkan uang untuk perang di Eropa dan menawarkan seluruh Louisiana. Perjanjian itu ditandatangani pada ${M.LP.date}: sekitar ${k(M.LP.sqmi)} mil persegi seharga $${k(M.LP.cost)}, kira-kira $${Math.round(M.perSqMi())} per mil persegi, atau sekitar ${Math.round(100 * M.perAcre())} sen per acre.</p>
      <p>Jefferson meyakini pembacaan Konstitusi yang ketat, padahal Konstitusi tidak menyebut apa pun tentang membeli tanah. Ia tetap membelinya, memutuskan bahwa kesempatan itu terlalu bagus untuk dilewatkan.</p>
      <p>Ia mengirim <b>Meriwether Lewis</b> dan <b>William Clark</b> untuk menjelajahinya. Corps of Discovery mereka berangkat pada ${M.LC.left}, menyusuri Sungai Missouri, melintasi Pegunungan Rocky dengan bantuan <b>Sacagawea</b>, seorang perempuan Shoshone yang menjadi juru bahasa, dan mencapai Pasifik pada ${M.LC.pacific}. Mereka kembali pada ${M.LC.back} dengan peta, catatan tentang tumbuhan dan hewan, serta pengetahuan tentang bangsa-bangsa yang tinggal di sana.</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: "Rute Lewis dan Clark",
  },
  {
    kicker: '6.5', title: "Perang 1812", sub: '1812–1815',
    body: `
      <p class="lede">Amerika Serikat kembali berperang dengan Inggris pada ${M.WAR.declared}.</p>
      <p><b>Penyebab.</b> Karena berperang dengan Prancis, Inggris menghentikan kapal-kapal Amerika dan menyita ribuan pelaut Amerika untuk bertugas di angkatan lautnya (<b>impressment</b>, pemaksaan masuk dinas). Di Barat, para pemukim menyalahkan Inggris karena mempersenjatai bangsa-bangsa pribumi; pemimpin Shawnee, <b>Tecumseh</b>, menyatukan bangsa-bangsa untuk menentang perluasan Amerika. “War Hawks” di Kongres juga berharap merebut Kanada.</p>
      <p><b>Perang.</b> Serangan Amerika ke Kanada gagal. Orang Amerika menang di Danau Erie dan di Sungai Thames, tempat Tecumseh terbunuh. Pada ${M.WAR.burned}, pasukan Inggris membakar Washington, D.C., termasuk Gedung Putih. Tetapi Fort McHenry bertahan di Baltimore, menginspirasi Francis Scott Key menulis “The Star-Spangled Banner.”</p>
      <p><b>Hasil.</b> Perjanjian Ghent (${M.WAR.ghent}) tidak mengubah perbatasan mana pun. Sebelum kabarnya tiba, Andrew Jackson memenangkan Pertempuran New Orleans (${M.WAR.orleans}). Orang Amerika merasakan kebanggaan baru pada bangsanya, dan bangsa-bangsa pribumi di timur Sungai Mississippi kehilangan sekutu Inggris mereka.</p>
      <p>Pin merah adalah kemenangan Amerika, biru kemenangan Inggris.</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: "Perang 1812",
  },
  {
    kicker: '6.6', title: "Doktrin Monroe", sub: M.MONROE.date,
    body: `
      <p class="lede">Setelah perang, bangsa Amerika merasa begitu bersatu sehingga tahun-tahun masa jabatan Presiden James Monroe disebut “Era of Good Feelings” (Era Perasaan Baik). Partai Federalis memudar.</p>
      <p>Sementara itu, sebagian besar koloni Spanyol di Amerika Latin telah memenangkan kemerdekaan. Monroe takut kekuatan-kekuatan Eropa akan berusaha merebutnya kembali. Dalam pesannya kepada Kongres pada ${M.MONROE.date}, ia menyatakan bahwa</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>Sebagai imbalannya, Amerika Serikat akan menjauhi perang-perang Eropa. <b>Doktrin Monroe</b> ini menuntun kebijakan luar negeri Amerika selama satu abad berikutnya. Pada awalnya, AS tidak punya angkatan laut yang cukup kuat untuk menegakkannya; angkatan laut Inggris, yang juga ingin Amerika Latin terbuka untuk perdagangan, yang melakukannya.</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: "Benua Amerika dan Eropa, 1823",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: "George Washington, presiden 1789–1797. Ia tidak termasuk partai mana pun.", facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: "Kaum Federalis: pemerintah nasional yang kuat, pembacaan Konstitusi yang longgar, perdagangan dan manufaktur.", facts: () => [['leader', "Alexander Hamilton"], ['president', "John Adams, 1797–1801"]] },
  republicans: { text: "Kaum Demokrat-Republik: pemerintah nasional yang terbatas, pembacaan Konstitusi yang ketat, petani.", facts: () => [['leader', "Thomas Jefferson"]] },
  cabinet: { text: "Kabinet pertama Washington: kepala departemen yang menasihati presiden.", facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: "Timbangan keadilan: ketika sebuah undang-undang dan Konstitusi bertentangan, Konstitusi yang menang.", facts: () => [['case', "Marbury v. Madison"], ['decided', M.MARBURY.date]] },
  constitution: { text: "Konstitusi, hukum tertinggi.", facts: () => [["Ketua Mahkamah", M.MARBURY.chief]] },
  law: { text: `Bagian 13 dari ${M.MARBURY.act}, yang menurut Mahkamah melampaui Konstitusi.`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: "Amerika Utara, sebagai relief kertas.", facts: () => [] },
  us1803: { text: "Amerika Serikat pada 1803, dari Atlantik sampai Mississippi.", facts: () => [] },
  purchase: { text: "Pembelian Louisiana: dibeli dari Prancis pada 1803.", facts: () => [['area', `sekitar ${k(M.LP.sqmi)} mil persegi`], ['price', `$${k(M.LP.cost)}`], ["per acre", `sekitar ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: "Rute Lewis dan Clark, dari dekat St. Louis sampai Pasifik.", facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: "Pertempuran Perang 1812.", facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: "Dunia Atlantik pada 1823.", facts: () => [] },
  newnations: { text: "Negara-negara baru di Amerika Latin, merdeka dari Spanyol dan Portugal, dan Haiti dari Prancis.", facts: () => [] },
  usa1823: { text: "Amerika Serikat, yang memperingatkan Eropa agar tidak mendirikan koloni baru di benua Amerika.", facts: () => [["pesan kepada Kongres", M.MONROE.date]] },
  europe: { text: "Kekuatan-kekuatan Eropa. Doktrin itu memperingatkan mereka agar menjauh dari koloni baru di benua Amerika.", facts: () => [] },
};
