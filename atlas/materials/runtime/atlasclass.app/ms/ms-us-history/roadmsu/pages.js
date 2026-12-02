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
      <p class="lede">Pada tahun 1763, kebanyakan penjajah bangga menjadi rakyat British. Dua belas tahun kemudian, militia tanah jajahan menembak askar British.</p>
      <p>Apakah yang berubah? Britain memenangi perang yang panjang, dan untuk membayar kosnya, Parlimen mula mengenakan cukai terus ke atas tanah jajahan. Penjajah menjawab bahawa hanya dewan perhimpunan yang mereka pilih sendiri boleh mengenakan cukai ke atas mereka.</p>
      <p>Garis masa menunjukkan coraknya. Setiap blok merah di hadapan ialah satu akta British, kebanyakannya undang-undang Parlimen; setiap blok biru di belakang ialah jawapan penjajah. Akta, jawapan, akta yang lebih keras, jawapan yang lebih keras: dari ${M.TL.y0} hingga ${yr(M.ACTS.at(-1)[0])} langkah-langkah itu membawa kepada perang.</p>`,
    cam: { target: [ST.acts, 1.4, 0.4], az: 0, el: 22, dist: 66 }, lit: 'timeline', look: {}, scene: 'acts',
    fig: "Akta dan jawapan, 1763–1775",
  },
  {
    kicker: '2.1', title: "Perang Perancis dan India", sub: `${M.WAR.y0}–${M.WAR.y1}`,
    body: `
      <p class="lede">Britain dan Perancis kedua-duanya menuntut lembah Sungai Ohio. Pertikaian mereka tentangnya menjadi perang sedunia.</p>
      <p>Pada ${M.WAR.y0}, seorang pegawai muda Virginia, <b>George Washington</b>, bertempur dengan tentera Perancis berhampiran Ohio dan terpaksa menyerah di Fort Necessity. Penjajah menamakan perang yang menyusul itu <b>Perang Perancis dan India</b>, kerana Perancis berperang bersama-sama banyak bangsa Orang Asli Amerika.</p>
      <p>Pada tahun yang sama, Benjamin Franklin mencadangkan <b>Rancangan Kesatuan Albany</b>, sebuah majlis untuk menyatukan tanah jajahan bagi tujuan pertahanan. Dewan perhimpunan tanah jajahan menolaknya: masing-masing mahu mengekalkan kuasanya sendiri.</p>
      <p>Selepas kekalahan awal, Britain menghantar lebih ramai tentera dan wang. Britain menawan Fort Duquesne (1758), Quebec (1759) dan Montreal (1760). Dalam <b>Perjanjian Paris</b> (${M.WAR.paris}), Perancis menyerahkan Kanada dan tanahnya di sebelah timur Sungai Mississippi kepada Britain; Perancis sudah menyerahkan Louisiana di sebelah barat sungai itu kepada Sepanyol. Perhatikan peta: New France yang berwarna biru bertukar menjadi merah.</p>
      <p><b>Kesannya.</b> Britain telah memenangi sebuah empayar, tetapi hutang negaranya hampir berganda, daripada kira-kira £${M.DEBT.before} juta kepada kira-kira £${M.DEBT.after} juta. Parlimen memutuskan bahawa penjajah patut membantu membayar pertahanan mereka sendiri.</p>`,
    cam: { target: NP(-84, 40), az: 0, el: 58, dist: 80 }, lit: 'britain', look: {}, scene: 'na',
    fig: "Amerika Utara, 1754 dan 1763",
  },
  {
    kicker: '2.2', title: "Proklamasi 1763", sub: "garis di sepanjang banjaran",
    body: `
      <p class="lede">Dengan Perancis sudah tiada, bangsa Orang Asli Amerika tidak lagi mempunyai sekutu Eropah untuk dimainkan menentang British.</p>
      <p>Pada tahun 1763, seorang pemimpin Ottawa, <b>Pontiac</b>, memimpin bangsa-bangsa di kawasan Great Lakes menyerang kubu British. Untuk mengekalkan keamanan dan mengelak perang mahal yang lain, Raja George III mengeluarkan <b>Proklamasi 1763</b>: penjajah tidak dibenarkan menetap di sebelah barat Banjaran Appalachia (garis hitam).</p>
      <p>Garis yang sama kelihatan berbeza dari setiap pihak:</p>
      <ul class="rules">
        <li>Bagi bangsa Orang Asli, garis itu melindungi sebahagian tanah air mereka, buat sementara waktu.</li>
        <li>Bagi kerajaan British, garis itu cara murah untuk menjaga keamanan di sempadan.</li>
        <li>Bagi penjajah, terutamanya spekulator tanah dan petani yang telah berjuang untuk lembah Ohio, garis itu merampas ganjaran yang telah mereka menangi. Ramai yang mengabaikannya dan tetap berpindah ke barat.</li>
      </ul>`,
    cam: { target: NP(-82, 38), az: 0, el: 60, dist: 60 }, lit: 'proc', look: { proc: 1 }, scene: 'na',
    fig: "Garis Proklamasi 1763",
  },
  {
    kicker: '2.3', title: "No taxation without representation", sub: "Akta Setem dan Akta Townshend",
    body: `
      <p class="lede">Penjajah berkata Parlimen tidak berhak mengenakan cukai ke atas mereka, kerana mereka tidak memilih seorang pun ahli Parlimen.</p>
      <p><b>Akta Setem</b> (1765) mengenakan cukai ke atas kertas bercetak: akhbar, lesen, dokumen undang-undang, malah daun terup. Penjajah membantah. Perwakilan dari ${M.STAMP.congress} tanah jajahan bertemu dalam <b>Kongres Akta Setem</b>, kali pertama tanah jajahan bertindak bersama-sama menentang undang-undang British. Para pedagang bersetuju dengan <b>boikot</b>, iaitu enggan membeli barangan British. Sons of Liberty menakutkan penjual setem sehingga mereka berhenti.</p>
      <p>Parlimen memansuhkan Akta Setem pada tahun 1766, tetapi dalam <b>Akta Pengisytiharan</b> ia menyatakan bahawa ia boleh membuat undang-undang untuk tanah jajahan “in all cases whatsoever.” Pada tahun 1767, <b>Akta Townshend</b> mengenakan cukai ke atas kaca, plumbum, cat, kertas dan teh. Boikot kembali, dan <b>Daughters of Liberty</b> menenun kain mereka sendiri, yang dipanggil kain homespun, dan tidak membeli kain British.</p>
      <table class="data"><tr><th>tahun</th><th>akta British</th></tr>${acts('act').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts - 4.5, 1.2, 0.4], az: 0, el: 22, dist: 40 }, lit: 'acts', look: {}, scene: 'acts',
    fig: "Akta Britain",
  },
  {
    kicker: '2.4', title: "Pembunuhan Boston dan Pesta Teh", sub: "1770 dan 1773",
    body: `
      <p class="lede">Tentera British dihantar ke Boston pada tahun 1768 untuk menjaga ketenteraman. Ketegangan meningkat.</p>
      <p>Pada ${M.MASSACRE.date}, sekumpulan orang melempar bola salji dan menghina askar di King Street. Askar-askar itu melepaskan tembakan, dan ${M.MASSACRE.killed} penjajah terbunuh, antaranya Crispus Attucks, seorang kelasi berketurunan Afrika dan Orang Asli. Ukiran Paul Revere tentang “Boston Massacre” menyebarkan kemarahan ke seluruh tanah jajahan. Namun John Adams, seorang peguam Patriot, membela askar-askar itu di mahkamah, kerana beliau percaya setiap orang berhak mendapat perbicaraan yang adil.</p>
      <p>Pada tahun 1773, <b>Akta Teh</b> membenarkan Syarikat Hindia Timur menjual tehnya dengan murah di tanah jajahan, dengan cukai masih termasuk. Penjajah melihatnya sebagai helah untuk membuat mereka menerima hak Parlimen mengenakan cukai. Pada malam ${M.TEA.date}, lelaki yang menyamar sebagai Orang Asli Mohawk menaiki tiga buah kapal di Boston dan membuang ${M.TEA.chests} peti teh ke dalam pelabuhan: <b>Boston Tea Party</b>.</p>`,
    cam: { target: [ST.tea, 1.2, 0.4], az: 16, el: 26, dist: 58 }, lit: 'chests', look: {}, scene: 'tea',
    fig: "Pelabuhan Boston, 16 Disember 1773",
  },
  {
    kicker: '2.5', title: "Akta Tidak Tertanggung", sub: "Britain menghukum Boston, dan tanah jajahan bersatu",
    body: `
      <p class="lede">Parlimen menjawab Pesta Teh dengan undang-undang yang begitu keras sehingga penjajah menamakannya <b>Akta Tidak Tertanggung</b> (1774).</p>
      <ul class="rules">
        <li>Pelabuhan Boston ditutup sehingga teh itu dibayar.</li>
        <li>Massachusetts kehilangan banyak pemerintahan sendirinya; mesyuarat pekan dihadkan.</li>
        <li>Askar British boleh ditempatkan di bangunan kosong milik penjajah.</li>
      </ul>
      <p>Akta-akta itu bertujuan mengasingkan Boston. Sebaliknya, tanah jajahan lain menghantar makanan dan sokongan kepadanya. <b>Jawatankuasa surat-menyurat</b>, iaitu kumpulan yang saling berutus surat di seluruh tanah jajahan, menyebarkan berita itu.</p>
      <p>Pada September ${M.FCC.year}, perwakilan dari ${M.FCC.colonies} daripada 13 tanah jajahan (kecuali Georgia) bertemu di Philadelphia sebagai <b>Kongres Benua Pertama</b>. Mereka mengemukakan petisyen kepada raja, bersetuju memboikot barangan British, dan menggesa penjajah melatih militia mereka.</p>
      <table class="data"><tr><th>tahun</th><th>jawapan penjajah</th></tr>${acts('answer').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts + 4.5, 1.6, -0.2], az: 0, el: 22, dist: 40 }, lit: 'answers', look: {}, scene: 'acts',
    fig: "Jawapan penjajah",
  },
  {
    kicker: '2.6', title: "Lexington dan Concord", sub: M.ROAD.date,
    body: `
      <p class="lede">Perang bermula apabila askar British berarak keluar dari Boston untuk merampas senjata militia di Concord.</p>
      <p>Pada malam 18 April 1775, Paul Revere dan William Dawes menunggang kuda untuk memberi amaran kepada pekan-pekan bahawa askar tetap British sedang datang. Pada waktu fajar ${M.ROAD.date}, askar tetap bertemu militia di padang Lexington. Tembakan dilepaskan, dan lapan orang militia terbunuh. Di Jambatan Utara Concord, militia membalas tembakan dan British berpatah balik ke Boston. Sepanjang perjalanan pulang, militia dari pekan-pekan sekitar menembak mereka dari belakang pokok dan dinding.</p>
      <p>Beberapa dekad kemudian, penyair Ralph Waldo Emerson menamakan tembakan pertama di Concord sebagai “the shot heard round the world.”</p>
      <p>Pada ${M.ROAD.second}, <b>Kongres Benua Kedua</b> bersidang. Kongres itu melantik George Washington sebagai komander Tentera Benua yang baharu. Pada ${M.ROAD.bunker}, dalam Pertempuran Bunker Hill, penjajah menunjukkan bahawa mereka mampu menentang askar tetap British. Tanah jajahan berada dalam keadaan perang, walaupun kebanyakannya masih berharap dapat berdamai dengan raja.</p>`,
    cam: { target: [ST.road, 0.4, 0.6], az: 0, el: 34, dist: 54 }, lit: 'regulars', look: {}, scene: 'road',
    fig: "Jalan ke Concord, 19 April 1775",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  na: { text: "Amerika Utara sebagai relief kertas: siapa yang menuntut tanah itu, sebelum dan selepas perang.", facts: s => [['year', `${yr(M.warYear(s.c))}`]] },
  britain: { text: "Amerika Utara British: tiga belas tanah jajahan, Nova Scotia dan Teluk Hudson; selepas perang, Kanada dan tanah hingga Sungai Mississippi.", facts: () => [["hutang sebelum perang", `kira-kira £${M.DEBT.before} juta`], ["hutang selepas perang", `kira-kira £${M.DEBT.after} juta`]] },
  france: { text: "New France dan Louisiana: sedikit peneroka, banyak kubu dan pos perdagangan, banyak sekutu Orang Asli.", facts: () => [['lost', `semua tanah tanah besarnya, ${M.WAR.paris}`]] },
  spain: { text: "Amerika Sepanyol. Sepanyol kehilangan Florida kepada Britain pada 1763 tetapi memperoleh Louisiana di sebelah barat Sungai Mississippi.", facts: () => [] },
  proc: { text: "Garis Proklamasi 1763, di sepanjang banjaran Appalachia: tiada penempatan penjajah di seberangnya.", facts: () => [["dikeluarkan oleh", "Raja George III"], ['year', `${M.WAR.proclamation}`]] },
  battles: { text: "Pertempuran dalam Perang Perancis dan India, dari penyerahan Washington hingga kejatuhan Montreal.", facts: () => [] },
  timeline: { text: "Garis masa dari 1763 hingga 1776, satu tanda setahun.", facts: s => [['year', `${yr(M.tlYear(s.c))}`], ['latest', M.lastAct(s.c)?.[1] ?? '']] },
  acts: { text: "Akta Britain: undang-undang dan langkah yang dibuat di London untuk tanah jajahan, dan askarnya di Boston.", facts: s => [["setakat ini", `${M.count(s.c, 'act')} of ${acts('act').length}`]] },
  answers: { text: "Jawapan penjajah: petisyen, boikot, kongres dan orang ramai.", facts: s => [["setakat ini", `${M.count(s.c, 'answer')} of ${acts('answer').length}`]] },
  harbor: { text: "Griffin’s Wharf, Boston, tempat tiga kapal teh ditambat.", facts: () => [['date', M.TEA.date]] },
  ships: { text: `Kapal-kapal teh: ${M.TEA.ships.join(', the ')}.`, facts: () => [['ships', `${M.TEA.ships.length}`]] },
  chests: { text: "Peti teh Syarikat Hindia Timur, dipecahkan dan dibuang ke dalam pelabuhan.", facts: s => [["setakat ini dibuang", `${M.dumped(s.c)}`], ["keseluruhan", `${M.TEA.chests}`]] },
  road: { text: "Jalan dari Boston ke barat menuju Lexington dan Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  towns: { text: "Boston, Lexington dan Concord, Massachusetts.", facts: () => [] },
  regulars: { text: "Askar tetap British, dihantar untuk merampas senjata dan serbuk letupan militia di Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  militia: { text: "Militia dan minutemen, askar rakyat dari pekan-pekan, bersedia dengan amaran seminit.", facts: () => [['date', M.ROAD.date]] },
};
