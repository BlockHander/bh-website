// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const AMC = { target: [ST.amend, 2.4, 0], az: 0, el: 12, dist: 40 };
const MAP = { target: NP(-89, 33), az: 0, el: 58, dist: 64 };
const [A13, A14, A15] = M.AMENDS;

export const PAGES = [
  {
    kicker: "Bab 10", title: "Rekonstruksi", sub: '1865–1877',
    body: `
      <p class="lede">Setelah perang, bangsa itu harus menjawab pertanyaan-pertanyaan sulit. Bagaimana negara-negara bagian Selatan kembali ke Uni? Dan apa arti kebebasan bagi empat juta orang yang tadinya diperbudak?</p>
      <p>Tahun-tahun dari 1865 sampai 1877 disebut <b>Rekonstruksi</b>. Hasil terbesarnya adalah tiga amandemen Konstitusi, lempeng-lempeng dalam gambar:</p>
      <table class="data"><tr><th>amandemen</th><th>diratifikasi</th><th>apa yang dilakukannya</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>Kegagalan terbesarnya adalah bahwa, pada 1877, sebagian besar janji ini tidak lagi ditegakkan di Selatan.</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "Amandemen-amandemen Rekonstruksi",
  },
  {
    kicker: '10.1', title: "Amandemen Ketigabelas", sub: "berakhirnya perbudakan, 1865",
    body: `
      <p class="lede">Proklamasi Emansipasi adalah tindakan masa perang, dan tidak mencakup negara-negara bagian perbatasan. Agar perbudakan berakhir untuk selamanya, hal itu harus dituliskan dalam Konstitusi.</p>
      <p>Kongres mengesahkan Amandemen Ketigabelas pada ${A13[1]}, dan diratifikasi pada ${A13[2]}:</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>Sekitar empat juta orang kini merdeka. Banyak yang pergi mencari anggota keluarga yang telah dijual ke tempat lain, menikah secara sah, mendirikan gereja, dan mencari tanah serta pendidikan.</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "Amandemen ke-13",
  },
  {
    kicker: '10.2', title: "Dua rencana untuk Rekonstruksi", sub: "presiden melawan Kongres",
    body: `
      <p class="lede">Lincoln ingin membawa Selatan kembali dengan cepat dan lembut. Setelah ia dibunuh, Presiden <b>Andrew Johnson</b>, seorang orang Selatan, menjalankan rencana yang lunak.</p>
      <p>Negara-negara bagian Selatan memilih banyak mantan pemimpin Konfederasi dan mengesahkan <b>Black Codes</b>, undang-undang yang membatasi di mana orang-orang yang telah dimerdekakan boleh tinggal dan bekerja dan memaksa banyak dari mereka kembali ke perkebunan.</p>
      <p><b>Kaum Republikan Radikal</b> di Kongres, seperti Thaddeus Stevens, ingin menghukum para pemimpin pemberontakan dan melindungi hak orang-orang yang telah dimerdekakan. Kongres sudah membentuk <b>Freedmen’s Bureau</b> (${M.BUREAU}), yang memberi makanan dan perawatan kesehatan serta mendirikan sekolah. Pada ${M.ACTS}, Kongres mengesahkan Undang-Undang Rekonstruksi: Selatan dibagi menjadi ${M.DISTRICTS} distrik militer, dan setiap negara bagian harus memberi pria kulit hitam hak pilih dan meratifikasi Amandemen Keempat Belas sebelum boleh kembali ke Kongres.</p>
      <p>Ketika Johnson bertikai dengan Kongres, House <b>memakzulkan</b>nya pada ${M.IMPEACH.year}. Hasil pemungutan suara di Senat adalah ${M.IMPEACH.guilty} berbanding ${M.IMPEACH.notGuilty}, kurang satu suara dari ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)} yang dibutuhkan untuk memberhentikannya.</p>
      <p>Peta menunjukkan setiap negara bagian naik ketika diterima kembali di Kongres, dari Tennessee pada 1866 sampai Georgia pada 1870.</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "Negara-negara bagian Selatan diterima kembali, 1866–1870",
  },
  {
    kicker: '10.3', title: "Amandemen Keempat Belas dan Kelima Belas", sub: "kewarganegaraan dan hak pilih",
    body: `
      <p class="lede">Dua amandemen lagi berusaha menjamin kebebasan.</p>
      <p><b>Amandemen Keempat Belas</b> (diratifikasi ${A14[2]}) membatalkan putusan Dred Scott:</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>Amandemen itu juga menyatakan bahwa tidak ada negara bagian yang boleh menyangkal hak siapa pun atas “due process of law” (proses hukum yang semestinya) atau “${M.EQUAL}.” Kata-kata ini sejak itu dipakai untuk melindungi hak-hak orang Amerika, dari penghapusan segregasi sekolah sampai sekarang.</p>
      <p><b>Amandemen Kelima Belas</b> (diratifikasi ${A15[2]}) melindungi hak pilih:</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>Amandemen itu tidak menyebut jenis kelamin. Para pemimpin hak perempuan seperti Elizabeth Cady Stanton dan Susan B. Anthony sangat kecewa; perempuan harus menunggu sampai Amandemen ke-19 (1920).</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "Amandemen ke-14 dan ke-15",
  },
  {
    kicker: '10.4', title: "Kehidupan baru, dan sistem bagi hasil", sub: "kebebasan dan batasnya",
    body: `
      <p class="lede">Untuk pertama kalinya, orang Selatan berkulit hitam memberikan suara dan memegang jabatan. Ratusan orang duduk di badan legislatif negara bagian, dan pada ${M.REVELS.date}, <b>Hiram Revels</b> dari ${M.REVELS.state} menjadi senator kulit hitam pertama Amerika Serikat.</p>
      <p>Orang-orang yang telah dimerdekakan membangun sekolah dan gereja; perguruan tinggi seperti Howard dan Fisk didirikan. Tetapi kebanyakan tidak punya tanah. Kongres tidak pernah memberi mereka lahan pertanian yang diharapkan banyak orang, sehingga banyak yang menjadi <b>petani bagi hasil</b> (sharecropper): mereka menggarap tanah milik pemilik tanah dan membayar dengan sebagian hasil panen.</p>
      <p>Gambar ini mengikuti sebuah contoh rekaan. Sebuah keluarga menanam ${M.SHARE.bales} bal kapas. Pemilik tanah mengambil setengahnya, ${M.ownerBales()} bal. Keluarga itu berutang kepada toko senilai ${M.SHARE.store} bal untuk makanan dan perbekalan yang dibeli secara kredit. Mereka menyimpan ${M.kept()}, tidak cukup untuk maju, jadi tahun depan mereka meminjam lagi. Banyak keluarga terjebak dalam utang tahun demi tahun.</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "Setahun petani bagi hasil (contoh rekaan)",
  },
  {
    kicker: '10.5', title: "Berakhirnya Rekonstruksi", sub: `1877, dan sesudahnya`,
    body: `
      <p class="lede">Orang Selatan berkulit putih yang menentang Rekonstruksi melawannya, sering dengan kekerasan.</p>
      <p>Kelompok seperti <b>Ku Klux Klan</b> meneror para pemilih kulit hitam dan sekutu kulit putih mereka. Kongres mengesahkan undang-undang melawan Klan, tetapi lama-kelamaan orang Utara kehilangan minat, depresi ekonomi dimulai pada 1873, dan kaum Demokrat yang menentang Rekonstruksi merebut kembali satu negara bagian demi satu. Perhatikan negara-negara bagian menjadi gelap.</p>
      <p>Pemilihan presiden ${M.END.election} dipersengketakan. Dalam <b>Kompromi ${M.END.compromise}</b>, kaum Demokrat membiarkan Rutherford B. Hayes dari Partai Republik menjadi presiden, dan pasukan federal ditarik dari Selatan. Rekonstruksi berakhir.</p>
      <p>Negara-negara bagian Selatan lalu mengesahkan undang-undang <b>Jim Crow</b> yang memisahkan orang kulit hitam dan kulit putih, dan memakai pajak pemilih, tes baca-tulis, dan kekerasan untuk mencegah pria kulit hitam memilih. Pada 1896, dalam perkara Plessy v. Ferguson, Mahkamah Agung membolehkan fasilitas “separate but equal” (terpisah tetapi setara). Janji-janji Amandemen Keempat Belas dan Kelima Belas baru ditegakkan di Selatan sampai gerakan hak sipil pada 1950-an dan 1960-an.</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "Rekonstruksi berakhir, satu negara bagian demi satu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `Amandemen ke-${n}: ${w}.`, facts: () => [["disahkan oleh Kongres", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "Negara-negara bagian bekas Konfederasi.", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "Negara-negara bagian yang diterima kembali di Kongres.", facts: s => [["sejauh ini", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "Negara-negara bagian tempat kaum Demokrat yang menentang Rekonstruksi telah merebut kembali kekuasaan.", facts: s => [["sejauh ini", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "Bagian pemilik tanah: setengah hasil panen.", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "Bagian toko: makanan dan perbekalan yang dibeli secara kredit selama setahun.", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "Apa yang disimpan keluarga.", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "Hasil panen kapas setahun, dalam contoh rekaan.", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
