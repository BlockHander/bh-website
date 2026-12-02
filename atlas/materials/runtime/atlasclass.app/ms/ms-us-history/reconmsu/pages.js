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
    kicker: "Bab 10", title: "Pembinaan Semula", sub: '1865–1877',
    body: `
      <p class="lede">Selepas perang, negara perlu menjawab soalan yang sukar. Bagaimana negeri-negeri Selatan akan kembali ke Kesatuan? Dan apakah makna kebebasan bagi empat juta orang yang pernah dijadikan hamba?</p>
      <p>Tahun 1865 hingga 1877 dipanggil <b>Pembinaan Semula</b> (Reconstruction). Hasil terbesarnya ialah tiga pindaan kepada Perlembagaan, papak-papak dalam rajah itu:</p>
      <table class="data"><tr><th>pindaan</th><th>diratifikasi</th><th>apa yang dilakukannya</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>Kegagalan terbesarnya ialah menjelang 1877, kebanyakan janji ini tidak lagi dikuatkuasakan di Selatan.</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "Pindaan Pembinaan Semula",
  },
  {
    kicker: '10.1', title: "Pindaan Ketiga Belas", sub: "berakhirnya perhambaan, 1865",
    body: `
      <p class="lede">Proklamasi Pembebasan ialah langkah masa perang, dan ia tidak meliputi negeri-negeri sempadan. Untuk menamatkan perhambaan selama-lamanya, ia perlu ditulis dalam Perlembagaan.</p>
      <p>Kongres meluluskan Pindaan Ketiga Belas pada ${A13[1]}, dan ia diratifikasi pada ${A13[2]}:</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>Kira-kira empat juta orang kini bebas. Ramai yang keluar mencari ahli keluarga yang telah dijual, berkahwin secara sah, menubuhkan gereja, dan mencari tanah serta persekolahan.</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "Pindaan ke-13",
  },
  {
    kicker: '10.2', title: "Dua rancangan untuk Pembinaan Semula", sub: "presiden menentang Kongres",
    body: `
      <p class="lede">Lincoln mahu membawa Selatan kembali dengan cepat dan lembut. Selepas pembunuhannya, Presiden <b>Andrew Johnson</b>, seorang orang Selatan, mengikut rancangan yang lunak.</p>
      <p>Negeri-negeri Selatan memilih ramai bekas pemimpin Konfederasi dan meluluskan <b>Black Codes</b>, undang-undang yang mengehadkan tempat orang yang dibebaskan boleh tinggal dan bekerja serta memaksa ramai kembali ke ladang.</p>
      <p><b>Radical Republican</b> dalam Kongres, seperti Thaddeus Stevens, mahu menghukum pemimpin pemberontakan dan melindungi hak orang yang dibebaskan. Kongres sudah menubuhkan <b>Freedmen’s Bureau</b> (${M.BUREAU}), yang memberi makanan dan penjagaan perubatan serta menubuhkan sekolah. Pada ${M.ACTS}, Kongres meluluskan Reconstruction Acts: Selatan dibahagikan kepada ${M.DISTRICTS} daerah tentera, dan setiap negeri mesti memberi lelaki kulit hitam hak mengundi dan meratifikasi Pindaan Keempat Belas sebelum ia boleh kembali ke Kongres.</p>
      <p>Apabila Johnson menentang Kongres, House <b>mendakwanya</b> (impeach) pada ${M.IMPEACH.year}. Undi Senate ialah ${M.IMPEACH.guilty} berbanding ${M.IMPEACH.notGuilty}, kurang satu undi daripada ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)} yang diperlukan untuk memecatnya.</p>
      <p>Peta menunjukkan setiap negeri timbul apabila ia diterima semula ke Kongres, dari Tennessee pada 1866 hingga Georgia pada 1870.</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "Negeri-negeri Selatan diterima semula, 1866–1870",
  },
  {
    kicker: '10.3', title: "Pindaan Keempat Belas dan Kelima Belas", sub: "kewarganegaraan dan hak mengundi",
    body: `
      <p class="lede">Dua lagi pindaan cuba menjamin kebebasan.</p>
      <p><b>Pindaan Keempat Belas</b> (diratifikasi ${A14[2]}) membatalkan keputusan Dred Scott:</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>Ia juga menyatakan bahawa tiada negeri boleh menafikan sesiapa pun “due process of law” atau “${M.EQUAL}.” Kata-kata ini telah digunakan sejak itu untuk melindungi hak rakyat Amerika, dari penghapusan pengasingan sekolah hingga hari ini.</p>
      <p><b>Pindaan Kelima Belas</b> (diratifikasi ${A15[2]}) melindungi hak mengundi:</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>Ia tidak menyebut jantina. Pemimpin hak wanita seperti Elizabeth Cady Stanton dan Susan B. Anthony amat kecewa; wanita menunggu sehingga Pindaan ke-19 (1920).</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "Pindaan ke-14 dan ke-15",
  },
  {
    kicker: '10.4', title: "Kehidupan baharu, dan sistem bagi hasil", sub: "kebebasan dan batasannya",
    body: `
      <p class="lede">Buat pertama kali, orang kulit hitam di Selatan mengundi dan memegang jawatan. Ratusan berkhidmat dalam badan perundangan negeri, dan pada ${M.REVELS.date}, <b>Hiram Revels</b> dari ${M.REVELS.state} menjadi senator Amerika Syarikat kulit hitam yang pertama.</p>
      <p>Orang yang dibebaskan membina sekolah dan gereja; kolej seperti Howard dan Fisk ditubuhkan. Tetapi kebanyakannya tidak mempunyai tanah. Kongres tidak pernah memberi mereka ladang yang diharapkan ramai, jadi ramai menjadi <b>penanam bagi hasil</b> (sharecropper): mereka mengusahakan tanah tuan tanah dan membayar dengan sebahagian hasil tanaman.</p>
      <p>Rajah itu mengikut satu contoh rekaan. Sebuah keluarga menanam ${M.SHARE.bales} bal kapas. Tuan tanah mengambil separuh, iaitu ${M.ownerBales()} bal. Keluarga itu berhutang kepada kedai bernilai ${M.SHARE.store} bal untuk makanan dan bekalan yang dibeli secara hutang. Mereka menyimpan ${M.kept()}, tidak cukup untuk maju, jadi tahun depan mereka berhutang lagi. Ramai keluarga terperangkap dalam hutang tahun demi tahun.</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "Setahun seorang penanam bagi hasil (contoh rekaan)",
  },
  {
    kicker: '10.5', title: "Berakhirnya Pembinaan Semula", sub: `1877, dan selepasnya`,
    body: `
      <p class="lede">Orang kulit putih di Selatan yang menentang Pembinaan Semula melawannya, selalunya dengan keganasan.</p>
      <p>Kumpulan seperti <b>Ku Klux Klan</b> menakut-nakutkan pengundi kulit hitam dan sekutu kulit putih mereka. Kongres meluluskan undang-undang menentang Klan, tetapi lama-kelamaan orang Utara hilang minat, kemelesetan ekonomi bermula pada 1873, dan Demokrat yang menentang Pembinaan Semula memenangi semula negeri demi negeri. Lihat negeri-negeri bertukar gelap.</p>
      <p>Pilihan raya presiden ${M.END.election} dipertikaikan. Dalam <b>Kompromi ${M.END.compromise}</b>, Demokrat membenarkan Rutherford B. Hayes dari Republican menjadi presiden, dan tentera persekutuan ditarik keluar dari Selatan. Pembinaan Semula telah berakhir.</p>
      <p>Negeri-negeri Selatan kemudian meluluskan undang-undang <b>Jim Crow</b> yang mengasingkan orang kulit hitam dan kulit putih, dan menggunakan cukai undi, ujian literasi dan keganasan untuk menghalang lelaki kulit hitam daripada mengundi. Pada 1896, dalam Plessy v. Ferguson, Mahkamah Agung membenarkan kemudahan “separate but equal”. Janji Pindaan Keempat Belas dan Kelima Belas tidak akan dikuatkuasakan di Selatan sehingga gerakan hak sivil pada tahun 1950-an dan 1960-an.</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "Pembinaan Semula berakhir, negeri demi negeri",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `Pindaan ke-${n}: ${w}.`, facts: () => [["diluluskan oleh Kongres", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "Bekas negeri-negeri Konfederasi.", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "Negeri yang diterima semula ke Kongres.", facts: s => [["setakat ini", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "Negeri tempat Demokrat yang menentang Pembinaan Semula telah memenangi semula kawalan.", facts: s => [["setakat ini", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "Bahagian tuan tanah: separuh hasil tanaman.", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "Bahagian kedai: makanan dan bekalan yang dibeli secara hutang sepanjang tahun.", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "Apa yang disimpan oleh keluarga itu.", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "Hasil kapas tahun itu, dalam contoh rekaan.", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
