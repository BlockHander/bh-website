// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Bab 7", title: "Pengembangan ke barat dan pembaharuan", sub: '1820–1860',
    body: `
      <p class="lede">Antara 1783 dan 1853, Amerika Syarikat berkembang dari Lautan Atlantik hingga Lautan Pasifik.</p>
      <p>Perhatikan peta: setiap bahagian baharu naik dengan warna merah apabila ditambah, kemudian bergabung dengan bahagian lain dengan warna biru.</p>
      <table class="data"><tr><th>tahun</th><th>tanah</th><th>cara</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>Pertumbuhan itu ada harganya: bangsa Orang Asli dipaksa keluar dari tanah mereka, dan satu perang dilancarkan dengan Mexico. Pada masa yang sama, orang Amerika membina terusan, kilang dan kereta api, dan para pembaharu berusaha mengubah masyarakat Amerika itu sendiri.</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "Amerika Syarikat berkembang, 1783–1853",
  },
  {
    kicker: '7.1', title: "Jackson dan Pemindahan Orang India", sub: "Trail of Tears",
    body: `
      <p class="lede">Andrew Jackson, yang dipilih pada tahun 1828, ialah presiden pertama dari Barat, wira bagi petani dan pekerja biasa yang berkulit putih. Bagi bangsa Orang Asli Amerika di Tenggara, beliau ialah malapetaka.</p>
      <p>Bangsa Cherokee, Creek, Choctaw, Chickasaw dan Seminole memiliki tanah yang diingini peneroka dan pemilik ladang kapas. Bangsa Cherokee mempunyai bahasa bertulis, akhbar dan perlembagaan, dan mereka beralih kepada mahkamah. Dalam <b>Worcester v. Georgia</b> (${M.REMOVAL.worcester}), Mahkamah Agung memutuskan bahawa undang-undang Georgia tidak berkuat kuasa dalam Negara Cherokee. Jackson tidak menguatkuasakan keputusan itu.</p>
      <p><b>Akta Pemindahan Orang India</b> (${M.REMOVAL.act}) membenarkan presiden menukar tanah di Barat dengan tanah air bangsa-bangsa itu. Pada ${M.REMOVAL.trail}, askar memaksa kira-kira ${k(M.REMOVAL.removed)} orang Cherokee keluar dari rumah mereka ke dalam kem dan kemudian ke barat ke <b>Indian Territory</b>, di Oklahoma hari ini. Ahli sejarah menganggarkan bahawa kira-kira ${k(M.REMOVAL.died)} meninggal dunia kerana penyakit, kesejukan dan kelaparan. Orang Cherokee menamakannya <b>Trail of Tears</b>.</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "Trail of Tears, 1838–1839",
  },
  {
    kicker: '7.2', title: "Manifest Destiny", sub: "Texas dan Oregon",
    body: `
      <p class="lede">Pada tahun 1845, seorang editor akhbar, John O’Sullivan, menulis bahawa sudah menjadi “manifest destiny” Amerika untuk merebak ke seluruh benua. Ramai orang Amerika mempercayainya.</p>
      <p><b>Texas.</b> Orang Amerika telah menetap di Texas milik Mexico, ramai yang membawa orang yang diperhamba. Pada ${M.WAR.alamo}, mereka memberontak; selepas kalah di Alamo, mereka memperoleh kemerdekaan di San Jacinto. Republik Texas menyertai Amerika Syarikat pada tahun 1845.</p>
      <p><b>Oregon.</b> Beribu-ribu keluarga berjalan di <b>Oregon Trail</b>, kira-kira lima bulan dengan kereta kuda, untuk bertani di Barat Laut. Britain dan AS berkongsi Oregon Country; pada tahun 1846 mereka membahagikannya pada selari ke-49.</p>
      <p>Bagi para penyokongnya, Manifest Destiny bermaksud menyebarkan demokrasi. Bagi orang Mexico dan bangsa Orang Asli, ia bermaksud kehilangan tanah mereka.</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "Texas (1845) dan Oregon (1846)",
  },
  {
    kicker: '7.3', title: "Perang dengan Mexico, dan emas", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">Mexico tidak pernah menerima kemerdekaan Texas, dan kedua-dua negara tidak bersetuju tentang sempadannya.</p>
      <p>Pada ${M.WAR.from}, selepas pertempuran di sepanjang Rio Grande, AS mengisytiharkan perang. Tentera Amerika menawan California dan New Mexico serta merampas Mexico City. Sebahagian orang Amerika, seperti Abraham Lincoln yang masih muda, menentang perang itu kerana menganggapnya alasan untuk merampas tanah.</p>
      <p>Dalam <b>Perjanjian Guadalupe Hidalgo</b> (${M.WAR.treaty}), Mexico menyerahkan <b>Penyerahan Mexico</b>: California, Nevada, Utah dan sebahagian empat negeri lain. AS membayar $${M.WAR.paid} juta. Dengan mengira Texas, Mexico kehilangan kira-kira separuh tanahnya. Pada tahun 1853, AS membeli sebidang tanah di selatan Arizona dan New Mexico, iaitu <b>Gadsden Purchase</b>, dengan harga $${M.WAR.gadsden} juta.</p>
      <p>Beberapa hari sebelum perjanjian itu, pada ${M.WAR.gold}, emas ditemui di Sutter’s Mill di California. Dalam <b>Gold Rush</b> 1849, berpuluh-puluh ribu orang datang dari seluruh dunia. California menjadi sebuah negeri pada ${M.WAR.ca}, menimbulkan soalan yang akan memecahbelahkan negara: adakah tanah baharu itu akan membenarkan perhambaan?</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "Penyerahan Mexico dan Gadsden Purchase",
  },
  {
    kicker: '7.4', title: "Terusan, kilang dan kereta api", sub: "ekonomi pasaran",
    body: `
      <p class="lede">Cara baharu mengangkut barangan dan membuatnya mengubah cara orang Amerika hidup dan bekerja.</p>
      <p><b>Terusan Erie</b> dibuka pada ${M.ERIE.opened}. Panjangnya ${M.ERIE.miles} batu merentasi New York dari Sungai Hudson ke Tasik Erie, mendaki kira-kira ${M.ERIE.rise} kaki melalui ${M.ERIE.locks} kunci air, kira-kira ${M.perLock().toFixed(1)} kaki setiap satu. Kos penghantaran barangan antara Great Lakes dan New York City jatuh dengan mendadak, dan New York menjadi pelabuhan terbesar negara. Rajah menunjukkan cara kunci air berfungsi: bot masuk, pintu ditutup, air memenuhi kunci air, dan bot naik ke aras seterusnya.</p>
      <p><b>Kilang.</b> Di Lowell, Massachusetts, kilang tekstil mengambil bekerja gadis muda daripada keluarga petani, “mill girls,” untuk menjalankan mesin pemintal dan penenun. Di Utara, lebih ramai orang bekerja dengan gaji.</p>
      <p><b>Kereta api</b> merebak dengan pantas; menjelang 1860, AS mempunyai kira-kira ${k(M.RAIL.miles1860)} batu landasan, kebanyakannya di Utara.</p>
      <p><b>Pendatang</b> mengisi pekerjaan baharu itu, ramai daripadanya orang Ireland yang melarikan diri daripada kebuluran pada akhir 1840-an dan orang Jerman yang melarikan diri daripada zaman sukar dan revolusi yang gagal.</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "Kunci air di Terusan Erie",
  },
  {
    kicker: '7.5', title: "Zaman pembaharuan", sub: "penghapusan perhambaan, hak wanita dan banyak lagi",
    body: `
      <p class="lede">Kebangkitan agama, <b>Kebangkitan Besar Kedua</b>, mengajar bahawa orang boleh memperbaik diri dan masyarakat mereka. Ramai orang Amerika bangkit membetulkan apa yang mereka anggap salah.</p>
      <table class="data"><tr><th>pembaharuan</th><th>pemimpin dan matlamat</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>Penentang perhambaan</b> menuntut perhambaan ditamatkan. Pada ${M.LIBERATOR}, William Lloyd Garrison memulakan akhbarnya, <i>The Liberator</i>. Frederick Douglass, yang telah melarikan diri daripada perhambaan, menjadi penyampai ucapannya yang paling berkuasa. Harriet Tubman memimpin orang yang diperhamba menuju kebebasan melalui Underground Railroad.</p>
      <p>Wanita dalam gerakan penghapusan perhambaan menyedari bahawa mereka juga tidak mempunyai hak. Pada ${M.SENECA.dates}, kira-kira 300 orang bertemu di <b>Seneca Falls</b>, New York. Elizabeth Cady Stanton menulis <b>Declaration of Sentiments</b> yang meniru Declaration of Independence:</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>Dokumen itu menuntut hak untuk wanita, termasuk hak mengundi. ${M.SIGNERS} orang menandatanganinya: ${M.SENECA.women} wanita dan ${M.SENECA.men} lelaki, antaranya Frederick Douglass.</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "Declaration of Sentiments, 1848",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "Amerika Utara sebagai relief kertas, dilukis dengan sempadan negeri hari ini.", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "Indian Territory, Oklahoma hari ini: tempat bangsa-bangsa yang dipindahkan dihantar.", facts: () => [] },
  trail: { text: "Trail of Tears: orang Cherokee dipaksa ke barat pada 1838–1839.", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "Terusan Erie, dari Sungai Hudson ke Tasik Erie.", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `kira-kira ${M.ERIE.rise} kaki`]] },
  locks: { text: "Kunci air: ruang dengan pintu di setiap hujung. Air mengisinya untuk mengangkat bot, atau disalirkan keluar untuk menurunkannya.", facts: () => [["naik setiap kunci air", `kira-kira ${M.perLock().toFixed(1)} kaki`]] },
  boat: { text: "Bot terusan, ditarik oleh baghal atau kuda yang berjalan di laluan tarik.", facts: s => [['lock', `${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)} daripada ${M.STEPS_DRAWN} dilukis`]] },
  sentiments: { text: "Declaration of Sentiments, ditulis terutamanya oleh Elizabeth Cady Stanton.", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "Wanita yang menandatangani Declaration of Sentiments.", facts: s => [["telah menandatangani setakat ini", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "Lelaki yang menandatangani, disenaraikan secara berasingan, antaranya Frederick Douglass.", facts: s => [["telah menandatangani setakat ini", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
