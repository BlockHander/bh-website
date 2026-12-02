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
      <p class="lede">Perlembagaan ialah rancangan di atas kertas. Presiden-presiden pertama perlu menjadikannya berfungsi, dan mereka menggandakan saiz negara dalam prosesnya.</p>
      <p>Dalam rajah itu, tanah berwarna merah ialah <b>Pembelian Louisiana</b> pada 1803; garis hitam ialah laluan Lewis dan Clark ke Pasifik.</p>
      <table class="data"><tr><th>presiden</th><th>tahun</th><th>parti</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: "Pembelian Louisiana dan Lewis dan Clark",
  },
  {
    kicker: '6.1', title: "Washington menetapkan duluan", sub: '1789–1797',
    body: `
      <p class="lede">George Washington mengangkat sumpah jawatan pada ${M.INAUG.date}, di ${M.INAUG.city}. Segala yang dilakukannya menetapkan <b>duluan</b> (precedent), contoh untuk presiden kemudian.</p>
      <ul class="rules">
        <li><b>Kabinet.</b> Perlembagaan tidak menyebutnya. Washington memilih ketua jabatan untuk menasihatinya: ${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}.</li>
        <li><b>Menguatkuasakan undang-undang.</b> Pada ${M.WHISKEY}, petani di barat Pennsylvania memberontak menentang cukai ke atas wiski. Washington memimpin militia untuk menamatkan <b>Whiskey Rebellion</b>, menunjukkan bahawa kerajaan baharu itu boleh menguatkuasakan undang-undangnya, sesuatu yang tidak mampu dilakukan oleh kerajaan lama di bawah Articles.</li>
        <li><b>Dua penggal.</b> Dia berundur selepas dua penggal. Setiap presiden mengikut contohnya sehingga Franklin Roosevelt; Pindaan ke-22 (1951) menjadikannya undang-undang.</li>
      </ul>
      <p>Dalam <b>Ucapan Perpisahan</b> (Farewell Address) (${M.FAREWELL}), Washington memberi amaran kepada rakyat Amerika terhadap parti politik yang sengit dan terhadap pakatan kekal dengan negara asing.</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: "Washington dan kabinetnya",
  },
  {
    kicker: '6.2', title: "Hamilton, Jefferson dan parti-parti pertama", sub: "dua visi tentang negara",
    body: `
      <p class="lede">Amaran Washington datang terlalu lewat: kabinetnya sendiri telah berpecah menjadi parti politik yang pertama.</p>
      <table class="data"><tr><th></th><th>Federalist</th><th>Democratic-Republican</th></tr>
        ${row('leader', "Alexander Hamilton", "Thomas Jefferson")}
        ${row("kerajaan nasional", 'strong', "terhad; lebih banyak kuasa kepada negeri-negeri")}
        ${row("cara membaca Perlembagaan", "<b>longgar</b>: Kongres boleh melakukan apa yang “necessary and proper”", "<b>ketat</b>: hanya apa yang dibenarkan dengan jelas")}
        ${row("ekonomi", "perdagangan, bank dan pembuatan", "petani dan tanah")}
        ${row("sokongan paling kuat di", "New England dan bandar-bandar", "Selatan dan Barat")}</table>
      <p>Rancangan Hamilton ialah kerajaan negara membayar hutang perang negeri-negeri dan menubuhkan <b>bank negara</b> (${M.BANK}). Jefferson berhujah bahawa Perlembagaan tidak memberi Kongres kuasa untuk menubuhkan bank.</p>
      <p>Dalam pilihan raya 1800, Jefferson mengalahkan Presiden John Adams, seorang Federalist, dan kuasa berpindah secara aman dari satu parti ke parti lain. Jefferson menyebutnya “Revolusi 1800”. Papak-papak itu menunjukkan parti setiap presiden: biru Federalist, merah Democratic-Republican.</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: "Lima presiden pertama, mengikut parti",
  },
  {
    kicker: '6.3', title: "Marbury v. Madison", sub: `semakan kehakiman, ${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">Pada 1803, Mahkamah Agung menuntut kuasa untuk membatalkan undang-undang yang bercanggah dengan Perlembagaan.</p>
      <p>William Marbury telah dilantik sebagai hakim keamanan oleh Presiden Adams pada hari-hari terakhirnya memegang jawatan, tetapi surat pelantikannya tidak pernah dihantar. Dia meminta Mahkamah Agung memerintahkan setiausaha negara Jefferson, James Madison, supaya menyerahkannya.</p>
      <p>Ketua Hakim Negara <b>John Marshall</b> memutuskan bahawa Marbury layak mendapat surat pelantikannya, tetapi bahagian ${M.MARBURY.act} yang membenarkannya membawa kesnya terus ke Mahkamah Agung melampaui apa yang dibenarkan oleh Perlembagaan. Jadi bahagian undang-undang itu terbatal. Marshall menulis:</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>Kuasa ini, <b>semakan kehakiman</b> (judicial review), menjadikan mahkamah cabang yang setara, mampu menyemak Kongres dan presiden. Rajah itu menunjukkannya sebagai neraca: Perlembagaan mengatasi berat mana-mana undang-undang yang bercanggah dengannya.</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: "Semakan kehakiman",
  },
  {
    kicker: '6.4', title: "Pembelian Louisiana", sub: "dan Lewis dan Clark, 1803–1806",
    body: `
      <p class="lede">Pada 1803, Amerika Syarikat membeli Louisiana daripada Perancis dan saiznya hampir berganda.</p>
      <p>Jefferson hanya mahu membeli New Orleans, pelabuhan tempat petani Barat menghantar hasil tanaman mereka menyusuri Sungai Mississippi. Tetapi Napoleon, pemerintah Perancis, memerlukan wang untuk perang di Eropah dan menawarkan seluruh Louisiana. Perjanjian itu ditandatangani pada ${M.LP.date}: kira-kira ${k(M.LP.sqmi)} batu persegi dengan harga $${k(M.LP.cost)}, kira-kira $${Math.round(M.perSqMi())} sebatu persegi, atau kira-kira ${Math.round(100 * M.perAcre())} sen seekar.</p>
      <p>Jefferson percaya kepada pembacaan Perlembagaan yang ketat, yang tidak menyebut apa-apa tentang membeli tanah. Dia tetap membelinya, memutuskan bahawa peluang itu terlalu baik untuk dilepaskan.</p>
      <p>Dia menghantar <b>Meriwether Lewis</b> dan <b>William Clark</b> untuk menerokanya. Corps of Discovery mereka bertolak pada ${M.LC.left}, menyusuri Sungai Missouri, merentasi Banjaran Rocky dengan bantuan <b>Sacagawea</b>, seorang wanita Shoshone yang menjadi jurubahasa, dan sampai ke Pasifik pada ${M.LC.pacific}. Mereka pulang pada ${M.LC.back} dengan peta, catatan tentang tumbuhan dan haiwan, dan pengetahuan tentang bangsa-bangsa yang tinggal di sana.</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: "Laluan Lewis dan Clark",
  },
  {
    kicker: '6.5', title: "Perang 1812", sub: '1812–1815',
    body: `
      <p class="lede">Amerika Syarikat berperang dengan Britain sekali lagi pada ${M.WAR.declared}.</p>
      <p><b>Punca.</b> Semasa berperang dengan Perancis, Britain menghentikan kapal Amerika dan merampas beribu-ribu kelasi Amerika untuk berkhidmat dalam tentera lautnya (<b>impressment</b>). Di Barat, para peneroka menyalahkan Britain kerana mempersenjatai bangsa Orang Asli; pemimpin Shawnee <b>Tecumseh</b> sedang menyatukan bangsa-bangsa untuk menentang pengembangan Amerika. “War Hawks” dalam Kongres juga berharap dapat merampas Kanada.</p>
      <p><b>Perang itu.</b> Serangan Amerika ke atas Kanada gagal. Rakyat Amerika menang di Tasik Erie dan di Sungai Thames, tempat Tecumseh terbunuh. Pada ${M.WAR.burned}, tentera British membakar Washington, D.C., termasuk White House. Tetapi Fort McHenry bertahan di Baltimore, mengilhamkan Francis Scott Key menulis “The Star-Spangled Banner.”</p>
      <p><b>Hasilnya.</b> Perjanjian Ghent (${M.WAR.ghent}) tidak mengubah sempadan. Sebelum berita itu tiba, Andrew Jackson memenangi Pertempuran New Orleans (${M.WAR.orleans}). Rakyat Amerika berasa bangga yang baharu terhadap negara mereka, dan bangsa Orang Asli di timur Mississippi kehilangan sekutu British mereka.</p>
      <p>Pin merah ialah kemenangan Amerika, biru ialah kemenangan British.</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: "Perang 1812",
  },
  {
    kicker: '6.6', title: "Doktrin Monroe", sub: M.MONROE.date,
    body: `
      <p class="lede">Selepas perang, rakyat Amerika berasa begitu bersatu sehingga tahun-tahun Presiden James Monroe dipanggil “Era of Good Feelings”. Parti Federalist pudar.</p>
      <p>Sementara itu, kebanyakan koloni Sepanyol di Amerika Latin telah memperoleh kemerdekaan. Monroe bimbang kuasa-kuasa Eropah akan cuba merampasnya semula. Dalam mesejnya kepada Kongres pada ${M.MONROE.date}, dia mengisytiharkan bahawa</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>Sebagai balasan, Amerika Syarikat akan menjauhi peperangan Eropah. <b>Doktrin Monroe</b> ini membimbing dasar luar Amerika selama abad berikutnya. Pada mulanya, AS tidak mempunyai tentera laut yang cukup kuat untuk menguatkuasakannya; tentera laut Britain, yang juga mahu Amerika Latin terbuka untuk perdagangan, yang melakukannya.</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: "Benua Amerika dan Eropah, 1823",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: "George Washington, presiden 1789–1797. Dia tidak menganggotai mana-mana parti.", facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: "Federalist: kerajaan negara yang kuat, pembacaan Perlembagaan yang longgar, perdagangan dan pembuatan.", facts: () => [['leader', "Alexander Hamilton"], ['president', "John Adams, 1797–1801"]] },
  republicans: { text: "Democratic-Republican: kerajaan negara yang terhad, pembacaan Perlembagaan yang ketat, petani.", facts: () => [['leader', "Thomas Jefferson"]] },
  cabinet: { text: "Kabinet pertama Washington: ketua jabatan yang menasihati presiden.", facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: "Neraca keadilan: apabila undang-undang bercanggah dengan Perlembagaan, Perlembagaan yang menang.", facts: () => [['case', "Marbury v. Madison"], ['decided', M.MARBURY.date]] },
  constitution: { text: "Perlembagaan, undang-undang tertinggi.", facts: () => [["Ketua Hakim Negara", M.MARBURY.chief]] },
  law: { text: `Section 13 bagi ${M.MARBURY.act}, yang Mahkamah putuskan melampaui Perlembagaan.`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: "Amerika Utara, sebagai relief kertas.", facts: () => [] },
  us1803: { text: "Amerika Syarikat pada 1803, dari Atlantik hingga Mississippi.", facts: () => [] },
  purchase: { text: "Pembelian Louisiana: dibeli daripada Perancis pada 1803.", facts: () => [['area', `kira-kira ${k(M.LP.sqmi)} bt pers`], ['price', `$${k(M.LP.cost)}`], ["seekar", `kira-kira ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: "Laluan Lewis dan Clark, dari berhampiran St. Louis ke Pasifik.", facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: "Pertempuran Perang 1812.", facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: "Dunia Atlantik pada 1823.", facts: () => [] },
  newnations: { text: "Negara-negara baharu di Amerika Latin, merdeka daripada Sepanyol dan Portugal, dan Haiti daripada Perancis.", facts: () => [] },
  usa1823: { text: "Amerika Syarikat, yang memberi amaran kepada Eropah terhadap koloni baharu di benua Amerika.", facts: () => [["mesej kepada Kongres", M.MONROE.date]] },
  europe: { text: "Kuasa-kuasa Eropah. Doktrin itu memberi amaran supaya mereka menjauhi koloni baharu di benua Amerika.", facts: () => [] },
};
