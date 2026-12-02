// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Bab 7", title: "Ekspansi ke barat dan reformasi", sub: '1820–1860',
    body: `
      <p class="lede">Antara 1783 dan 1853, Amerika Serikat tumbuh dari Samudra Atlantik sampai Samudra Pasifik.</p>
      <p>Perhatikan peta: setiap bagian baru naik berwarna merah saat ditambahkan, lalu bergabung dengan yang lain dalam warna biru.</p>
      <table class="data"><tr><th>tahun</th><th>wilayah</th><th>cara</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>Pertumbuhan itu ada harganya: bangsa-bangsa pribumi dipaksa meninggalkan tanah mereka, dan perang dilakukan melawan Meksiko. Pada saat yang sama, orang Amerika membangun terusan, pabrik, dan jalur kereta api, dan para pembaru berusaha mengubah masyarakat Amerika itu sendiri.</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "Amerika Serikat bertumbuh, 1783–1853",
  },
  {
    kicker: '7.1', title: "Jackson dan Pemindahan Bangsa Indian", sub: "Trail of Tears",
    body: `
      <p class="lede">Andrew Jackson, yang terpilih pada 1828, adalah presiden pertama dari wilayah Barat, pahlawan bagi petani dan pekerja kulit putih biasa. Bagi bangsa-bangsa Indian Amerika di Tenggara, ia adalah bencana.</p>
      <p>Bangsa Cherokee, Creek, Choctaw, Chickasaw, dan Seminole memiliki tanah yang diinginkan para pemukim dan pemilik perkebunan kapas. Bangsa Cherokee punya bahasa tulis, surat kabar, dan konstitusi, dan mereka menempuh jalur pengadilan. Dalam <b>Worcester v. Georgia</b> (${M.REMOVAL.worcester}), Mahkamah Agung memutuskan bahwa hukum Georgia tidak berlaku di Bangsa Cherokee. Jackson tidak melaksanakan putusan itu.</p>
      <p><b>Indian Removal Act</b> (${M.REMOVAL.act}) mengizinkan presiden menukar tanah di Barat dengan tanah air bangsa-bangsa itu. Pada ${M.REMOVAL.trail}, tentara memaksa sekitar ${k(M.REMOVAL.removed)} orang Cherokee keluar dari rumah mereka ke kamp-kamp lalu ke barat menuju <b>Indian Territory</b>, di wilayah Oklahoma sekarang. Para sejarawan memperkirakan sekitar ${k(M.REMOVAL.died)} orang meninggal karena penyakit, dingin, dan lapar. Bangsa Cherokee menyebutnya <b>Trail of Tears</b>.</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "Trail of Tears, 1838–1839",
  },
  {
    kicker: '7.2', title: "Manifest Destiny", sub: "Texas dan Oregon",
    body: `
      <p class="lede">Pada 1845 seorang editor surat kabar, John O’Sullivan, menulis bahwa sudah menjadi “manifest destiny” Amerika untuk menyebar ke seluruh benua. Banyak orang Amerika percaya itu.</p>
      <p><b>Texas.</b> Orang Amerika bermukim di Texas milik Meksiko, banyak yang membawa orang-orang yang diperbudak. Pada ${M.WAR.alamo} mereka memberontak; setelah kalah di Alamo, mereka meraih kemerdekaan di San Jacinto. Republik Texas bergabung dengan Amerika Serikat pada 1845.</p>
      <p><b>Oregon.</b> Ribuan keluarga berjalan melalui <b>Oregon Trail</b>, sekitar lima bulan dengan kereta kuda, untuk bertani di Barat Laut. Inggris dan AS sebelumnya berbagi Oregon Country; pada 1846 mereka membaginya di paralel ke-49.</p>
      <p>Bagi para pendukungnya, Manifest Destiny berarti menyebarkan demokrasi. Bagi orang Meksiko dan bangsa-bangsa pribumi, itu berarti kehilangan tanah mereka.</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "Texas (1845) dan Oregon (1846)",
  },
  {
    kicker: '7.3', title: "Perang dengan Meksiko, dan emas", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">Meksiko tidak pernah menerima kemerdekaan Texas, dan kedua negara berselisih soal perbatasannya.</p>
      <p>Pada ${M.WAR.from}, setelah pertempuran di sepanjang Rio Grande, AS menyatakan perang. Pasukan Amerika merebut California dan New Mexico dan menguasai Mexico City. Sebagian orang Amerika, seperti Abraham Lincoln yang masih muda, menentang perang itu sebagai dalih merebut tanah.</p>
      <p>Dalam <b>Perjanjian Guadalupe Hidalgo</b> (${M.WAR.treaty}), Meksiko menyerahkan <b>Mexican Cession</b>: California, Nevada, Utah, dan bagian dari empat negara bagian lain. AS membayar $${M.WAR.paid} juta. Dengan Texas, Meksiko kehilangan sekitar setengah wilayahnya. Pada 1853 AS membeli sebidang tanah di Arizona selatan dan New Mexico, yaitu <b>Gadsden Purchase</b>, seharga $${M.WAR.gadsden} juta.</p>
      <p>Beberapa hari sebelum perjanjian itu, pada ${M.WAR.gold}, emas ditemukan di Sutter’s Mill, California. Dalam <b>Gold Rush</b> 1849, puluhan ribu orang datang dari seluruh dunia. California menjadi negara bagian pada ${M.WAR.ca}, memunculkan pertanyaan yang akan mengoyak bangsa: apakah tanah-tanah baru itu mengizinkan perbudakan?</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "Mexican Cession dan Gadsden Purchase",
  },
  {
    kicker: '7.4', title: "Terusan, pabrik, dan jalur kereta api", sub: "ekonomi pasar",
    body: `
      <p class="lede">Cara baru memindahkan dan membuat barang mengubah cara hidup dan bekerja orang Amerika.</p>
      <p><b>Terusan Erie</b> dibuka pada ${M.ERIE.opened}. Panjangnya ${M.ERIE.miles} mil melintasi New York dari Sungai Hudson ke Danau Erie, naik sekitar ${M.ERIE.rise} kaki melalui ${M.ERIE.locks} pintu air, sekitar ${M.perLock().toFixed(1)} kaki tiap pintu. Biaya mengirim barang antara Danau-Danau Besar dan Kota New York turun drastis, dan New York menjadi pelabuhan terbesar di negeri itu. Gambar menunjukkan cara kerja sebuah pintu air: perahu masuk, pintu ditutup, air mengisi pintu air, dan perahu naik ke tingkat berikutnya.</p>
      <p><b>Pabrik.</b> Di Lowell, Massachusetts, pabrik tekstil mempekerjakan perempuan muda dari keluarga petani, yaitu “mill girls”, untuk menjalankan mesin pemintal dan penenun. Di Utara, makin banyak orang bekerja dengan upah.</p>
      <p><b>Jalur kereta api</b> menyebar cepat; pada 1860 AS punya sekitar ${k(M.RAIL.miles1860)} mil rel, kebanyakan di Utara.</p>
      <p><b>Imigran</b> mengisi pekerjaan-pekerjaan baru itu, banyak di antaranya orang Irlandia yang melarikan diri dari bencana kelaparan pada akhir 1840-an dan orang Jerman yang melarikan diri dari masa sulit dan revolusi yang gagal.</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "Pintu air di Terusan Erie",
  },
  {
    kicker: '7.5', title: "Zaman reformasi", sub: "penghapusan perbudakan, hak perempuan, dan lainnya",
    body: `
      <p class="lede">Kebangkitan rohani, yaitu <b>Second Great Awakening</b>, mengajarkan bahwa manusia bisa memperbaiki diri dan masyarakatnya. Banyak orang Amerika bertekad memperbaiki apa yang mereka anggap salah.</p>
      <table class="data"><tr><th>reformasi</th><th>pemimpin dan tujuan</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>Kaum abolisionis</b> menuntut berakhirnya perbudakan. Pada ${M.LIBERATOR} William Lloyd Garrison memulai suratkabarnya, <i>The Liberator</i>. Frederick Douglass, yang telah lolos dari perbudakan, menjadi juru bicaranya yang paling berpengaruh. Harriet Tubman menuntun orang-orang yang diperbudak menuju kebebasan lewat Underground Railroad.</p>
      <p>Para perempuan dalam gerakan abolisi menyadari bahwa mereka sendiri juga tidak punya hak. Pada ${M.SENECA.dates}, sekitar 300 orang bertemu di <b>Seneca Falls</b>, New York. Elizabeth Cady Stanton menulis <b>Declaration of Sentiments</b> yang meniru Declaration of Independence:</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>Dokumen itu menuntut hak bagi perempuan, termasuk hak pilih. ${M.SIGNERS} orang menandatanganinya: ${M.SENECA.women} perempuan dan ${M.SENECA.men} laki-laki, di antaranya Frederick Douglass.</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "Declaration of Sentiments, 1848",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "Amerika Utara sebagai relief kertas, digambar dengan batas negara bagian masa kini.", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "Indian Territory, Oklahoma masa kini: tempat bangsa-bangsa yang dipindahkan dikirim.", facts: () => [] },
  trail: { text: "Trail of Tears: bangsa Cherokee dipaksa ke barat pada 1838–1839.", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "Terusan Erie, dari Sungai Hudson ke Danau Erie.", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `sekitar ${M.ERIE.rise} kaki`]] },
  locks: { text: "Sebuah pintu air: bilik dengan gerbang di kedua ujungnya. Air mengisinya untuk mengangkat perahu, atau dikuras untuk menurunkannya.", facts: () => [["kenaikan tiap pintu air", `sekitar ${M.perLock().toFixed(1)} kaki`]] },
  boat: { text: "Sebuah perahu terusan, ditarik oleh keledai atau kuda yang berjalan di jalan tepi terusan.", facts: s => [['lock', `${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)} dari ${M.STEPS_DRAWN} tergambar`]] },
  sentiments: { text: "Declaration of Sentiments, yang terutama ditulis oleh Elizabeth Cady Stanton.", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "Para perempuan yang menandatangani Declaration of Sentiments.", facts: s => [["sudah menandatangani", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "Para laki-laki yang menandatangani, dicantumkan terpisah, di antaranya Frederick Douglass.", facts: s => [["sudah menandatangani", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
