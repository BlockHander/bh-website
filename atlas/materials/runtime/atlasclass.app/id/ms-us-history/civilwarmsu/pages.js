// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: "Bab 9", title: "Perang Saudara", sub: '1861–1865',
    body: `
      <p class="lede">Dari 1861 sampai 1865, bangsa Amerika saling berperang dalam perang paling mematikan dalam sejarah negara itu.</p>
      <p>Peta menunjukkan kedua pihak: <b>Uni</b> (biru) dan <b>Konfederasi</b> (merah), sebelas negara bagian yang memisahkan diri. Pin-pin menandai pertempuran dan tempat-tempat dalam bab ini, biru untuk kemenangan Uni dan merah untuk kemenangan Konfederasi.</p>
      <p>Perang itu dimulai sebagai perjuangan untuk menyelamatkan Uni. Perang itu juga menjadi perang untuk mengakhiri perbudakan, dan berakhir dengan Uni yang dipulihkan serta empat juta orang yang merdeka.</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "Uni dan Konfederasi",
  },
  {
    kicker: '9.1', title: "Fort Sumter dan kedua pihak", sub: "April 1861",
    body: `
      <p class="lede">Pada ${M.SUMTER}, meriam Konfederasi menembaki Fort Sumter, sebuah benteng Uni di pelabuhan Charleston, Carolina Selatan. Perang pun dimulai.</p>
      <p>Lincoln menyerukan sukarelawan untuk menumpas pemberontakan itu, dan empat negara bagian lagi, yaitu Virginia, Arkansas, Carolina Utara, dan Tennessee, bergabung dengan Konfederasi.</p>
      <p>Utara punya lebih banyak dari hampir semua yang dibutuhkan sebuah pasukan: sekitar ${M.SIDES.unionPop} juta penduduk melawan sekitar ${M.SIDES.csaPop} juta di Selatan, dan sekitar ${M.SIDES.enslaved} juta di antaranya diperbudak dan tidak boleh ikut berperang. Utara menghasilkan sekitar ${M.SIDES.unionMfg}% barang pabrik negara itu dan punya sebagian besar jalur kereta apinya.</p>
      <p>Selatan punya keuntungan lain. Selatan hanya perlu mempertahankan tanahnya sendiri, bukan menaklukkan, dan prajuritnya berperang demi rumah mereka. Selatan punya jenderal-jenderal terampil seperti <b>Robert E. Lee</b>. Dan Selatan berharap Inggris, yang membeli kapasnya, akan membantu.</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "Kedua pihak, 1861",
  },
  {
    kicker: '9.2', title: "Strategi dan pertempuran awal", sub: '1861–1862',
    body: `
      <p class="lede">Rencana Uni adalah menjepit Selatan seperti ular raksasa: <b>Rencana Anaconda</b>.</p>
      <ul class="rules">
        <li><b>Blokade</b> angkatan laut atas pelabuhan-pelabuhan Selatan, untuk menghentikan kapas keluar dan senjata masuk (kapal-kapal biru).</li>
        <li>Menguasai <b>Sungai Mississippi</b>, untuk membelah Konfederasi menjadi dua (garis biru).</li>
        <li>Merebut Richmond, Virginia, ibu kota Konfederasi.</li>
      </ul>
      <p>Perang itu tidak berlangsung cepat. Pada Pertempuran Bull Run pertama (Juli 1861), prajurit Uni lari kembali ke Washington. Di <b>Antietam</b>, Maryland, pada ${M.PLACES[2][1]}, sekitar ${k(M.ANTIETAM.casualties)} orang tewas, terluka, atau hilang: hari paling berdarah dalam sejarah Amerika. Pasukan Lee mundur ke Virginia, dan itu memberi Lincoln kesempatan yang sudah lama ia tunggu.</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "Rencana Anaconda",
  },
  {
    kicker: '9.3', title: "Proklamasi Emansipasi", sub: M.EP.date,
    body: `
      <p class="lede">Setelah Antietam, Lincoln mengumumkan bahwa pada ${M.EP.date} ia akan membebaskan orang-orang yang diperbudak di negara-negara bagian yang masih memberontak.</p>
      <p>Proklamasi itu menyatakan bahwa</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>Proklamasi itu hanya berlaku bagi negara-negara bagian Konfederasi (merah). Proklamasi itu tidak membebaskan orang-orang yang diperbudak di negara-negara bagian perbatasan yang tetap setia (gelap), karena Lincoln tidak berani kehilangan mereka. Pada awalnya hanya sedikit orang yang dibebaskan, sebab Uni tidak menguasai Selatan. Tetapi setiap kemajuan pasukan Uni kini membawa kebebasan, dan perang menjadi perjuangan melawan perbudakan.</p>
      <p>Proklamasi itu juga memperbolehkan pria kulit hitam masuk ke angkatan darat dan angkatan laut Uni. Sekitar ${k(M.EP.soldiers)} prajurit kulit hitam bertugas di angkatan darat, sekitar ${M.EP.share}% dari seluruhnya, seperti Resimen ke-54 Massachusetts.</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "Tempat Proklamasi berlaku",
  },
  {
    kicker: '9.4', title: "Gettysburg dan Vicksburg", sub: "titik balik, Juli 1863",
    body: `
      <p class="lede">Pada Juli 1863 Uni memenangkan dua kemenangan besar, hanya berselang satu hari.</p>
      <p>Di <b>Gettysburg</b>, Pennsylvania (${M.PLACES[3][1]}), invasi Lee ke Utara dihentikan; ia tidak pernah menyerbu lagi. Di <b>Vicksburg</b>, Mississippi, pengepungan panjang Ulysses S. Grant berakhir pada ${M.PLACES[4][1]}, dan Uni menguasai seluruh Sungai Mississippi. Konfederasi terbelah dua.</p>
      <p>Pada ${M.GA.date}, Lincoln berpidato di pemakaman baru di Gettysburg. Pidatonya berlangsung sekitar dua menit. Pidato itu dibuka dengan:</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years” berarti 87 tahun: ${1863} − 87 = ${M.scoreYear()}, tahun Deklarasi Kemerdekaan. Lincoln menutup dengan meminta bangsa Amerika untuk bertekad</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "Gettysburg dan Vicksburg, Juli 1863",
  },
  {
    kicker: '9.5', title: "Akhir perang", sub: '1864–1865',
    body: `
      <p class="lede">Lincoln menjadikan Grant panglima seluruh pasukan Uni. Grant bertempur melawan Lee di Virginia tanpa henti, sementara Jenderal William Tecumseh Sherman berpawai melintasi Georgia.</p>
      <p>Sherman merebut Atlanta pada September 1864, membantu Lincoln memenangkan pemilu ulang pada ${M.END.reelected}. Lalu pasukannya berpawai ke laut di Savannah, menghancurkan rel kereta, ladang, dan perbekalan: <b>perang total</b>, yang diarahkan pada kemampuan Selatan untuk berperang, bukan hanya pasukannya (garis biru).</p>
      <p>Pada ${M.END.appomattox}, Lee menyerah kepada Grant di <b>Appomattox Court House</b>, Virginia. Lima hari kemudian, pada ${M.END.shot}, Lincoln ditembak oleh John Wilkes Booth di Ford’s Theatre; ia meninggal keesokan paginya.</p>
      <p>Perang itu menyelamatkan Uni dan mengakhiri perbudakan. Harganya mengerikan: sekitar ${k(M.END.deaths)} prajurit tewas menurut hitungan yang lama dipakai, dan sebuah studi pada 2011 memperkirakan sekitar ${k(M.END.newer)}. Sebagian besar Selatan menjadi puing.</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "Pawai Sherman dan Appomattox",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Amerika Utara sebagai relief kertas.", facts: () => [] },
  confederacy: { text: "Negara-Negara Konfederasi Amerika: sebelas negara bagian yang memisahkan diri.", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "Richmond, Virginia"], ['president', "Jefferson Davis"]] },
  union: { text: "Uni: negara-negara bagian yang tetap setia, dan wilayah-wilayah barat.", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "Abraham Lincoln"]] },
  border: { text: "Negara-negara bagian perbatasan: negara bagian budak yang tetap berada di Uni. Proklamasi Emansipasi tidak berlaku di sana.", facts: () => [] },
  blockade: { text: "Rencana Anaconda: memblokade pantai dan merebut Sungai Mississippi.", facts: () => [["Mississippi di tangan Uni", M.PLACES[4][1]]] },
  battles: { text: "Pertempuran dan tempat-tempat dalam perang.", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "Pawai Sherman dari Atlanta ke laut, dan ke utara melewati Carolina.", facts: () => [['began', "November 1864"]] },
  resources: { text: "Penduduk dan barang pabrik di tiap pihak pada 1861.", facts: () => [] },
  unionres: { text: "Uni.", facts: () => [['people', `sekitar ${M.SIDES.unionPop} juta`], ["barang pabrik", `sekitar ${M.SIDES.unionMfg}%`]] },
  csares: { text: "Konfederasi. Bagian gelap batangnya adalah orang-orang yang diperbudak.", facts: () => [['people', `sekitar ${M.SIDES.csaPop} juta`], ['enslaved', `sekitar ${M.SIDES.enslaved} juta`], ["barang pabrik", `sekitar ${100 - M.SIDES.unionMfg}%`]] },
};
