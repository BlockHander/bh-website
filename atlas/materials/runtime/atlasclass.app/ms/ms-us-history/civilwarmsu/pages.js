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
      <p class="lede">Dari 1861 hingga 1865, rakyat Amerika berperang sesama sendiri dalam perang paling maut dalam sejarah negara itu.</p>
      <p>Peta menunjukkan kedua-dua pihak: <b>Kesatuan</b> (biru), <b>Konfederasi</b> (merah), sebelas negeri yang memisahkan diri. Pin menandakan pertempuran dan tempat dalam bab ini, biru bagi kemenangan Kesatuan dan merah bagi kemenangan Konfederasi.</p>
      <p>Perang itu bermula sebagai perjuangan untuk menyelamatkan Kesatuan. Ia menjadi perang untuk menamatkan perhambaan juga, dan ia berakhir dengan Kesatuan dipulihkan dan empat juta orang bebas.</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "Kesatuan dan Konfederasi",
  },
  {
    kicker: '9.1', title: "Fort Sumter dan kedua-dua pihak", sub: "April 1861",
    body: `
      <p class="lede">Pada ${M.SUMTER}, senapang Konfederasi menembak Fort Sumter, sebuah kubu Kesatuan di pelabuhan Charleston, South Carolina. Perang telah bermula.</p>
      <p>Lincoln menyeru sukarelawan untuk menumpaskan pemberontakan itu, dan empat lagi negeri, Virginia, Arkansas, North Carolina dan Tennessee, menyertai Konfederasi.</p>
      <p>Utara mempunyai lebih banyak daripada hampir semua yang diperlukan oleh sebuah tentera: kira-kira ${M.SIDES.unionPop} juta orang berbanding kira-kira ${M.SIDES.csaPop} juta di Selatan, yang kira-kira ${M.SIDES.enslaved} juta daripadanya dijadikan hamba dan tidak dibenarkan berperang. Utara menghasilkan kira-kira ${M.SIDES.unionMfg}% barangan kilang negara itu dan mempunyai kebanyakan landasan keretapinya.</p>
      <p>Selatan mempunyai kelebihan lain. Ia hanya perlu mempertahankan tanahnya sendiri, bukan menakluk, dan askarnya berperang untuk rumah mereka. Ia mempunyai jeneral yang mahir seperti <b>Robert E. Lee</b>. Dan ia berharap Britain, yang membeli kapasnya, akan membantunya.</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "Kedua-dua pihak, 1861",
  },
  {
    kicker: '9.2', title: "Strategi dan pertempuran awal", sub: '1861–1862',
    body: `
      <p class="lede">Rancangan Kesatuan ialah menghimpit Selatan seperti seekor ular raksasa: <b>Pelan Anaconda</b>.</p>
      <ul class="rules">
        <li><b>Sekatan</b> tentera laut ke atas pelabuhan Selatan, untuk menghalang kapas keluar dan senjata masuk (kapal biru).</li>
        <li>Menguasai <b>Sungai Mississippi</b>, untuk membahagikan Konfederasi kepada dua (garis biru).</li>
        <li>Merampas Richmond, Virginia, ibu negara Konfederasi.</li>
      </ul>
      <p>Perang itu tidak singkat. Pada Pertempuran Bull Run yang pertama (Julai 1861), askar Kesatuan melarikan diri kembali ke Washington. Di <b>Antietam</b>, Maryland, pada ${M.PLACES[2][1]}, kira-kira ${k(M.ANTIETAM.casualties)} orang terbunuh, cedera atau hilang: hari tunggal paling berdarah dalam sejarah Amerika. Tentera Lee berundur ke Virginia, dan itu memberi Lincoln peluang yang telah lama dinantikannya.</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "Pelan Anaconda",
  },
  {
    kicker: '9.3', title: "Proklamasi Pembebasan", sub: M.EP.date,
    body: `
      <p class="lede">Selepas Antietam, Lincoln mengumumkan bahawa pada ${M.EP.date} dia akan membebaskan orang yang dijadikan hamba di negeri-negeri yang masih memberontak.</p>
      <p>Proklamasi itu mengisytiharkan bahawa</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>Ia hanya terpakai kepada negeri-negeri Konfederasi (merah). Ia tidak membebaskan orang yang dijadikan hamba di negeri-negeri sempadan yang kekal setia (gelap), kerana Lincoln tidak boleh mengambil risiko kehilangan mereka. Pada mulanya ia membebaskan sedikit orang, kerana Kesatuan tidak menguasai Selatan. Tetapi setiap kemaraan tentera Kesatuan kini membawa kebebasan, dan perang itu menjadi perjuangan menentang perhambaan.</p>
      <p>Ia juga membenarkan lelaki kulit hitam menyertai tentera darat dan tentera laut Kesatuan. Kira-kira ${k(M.EP.soldiers)} askar kulit hitam berkhidmat dalam tentera darat, kira-kira ${M.EP.share}% daripadanya, seperti Massachusetts ke-54.</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "Tempat Proklamasi itu terpakai",
  },
  {
    kicker: '9.4', title: "Gettysburg dan Vicksburg", sub: "titik perubahan, Julai 1863",
    body: `
      <p class="lede">Pada Julai 1863, Kesatuan memenangi dua kemenangan besar, selang sehari.</p>
      <p>Di <b>Gettysburg</b>, Pennsylvania (${M.PLACES[3][1]}), pencerobohan Lee ke Utara dihentikan; dia tidak pernah menyerang lagi. Di <b>Vicksburg</b>, Mississippi, kepungan panjang Ulysses S. Grant berakhir pada ${M.PLACES[4][1]}, dan Kesatuan menguasai seluruh Sungai Mississippi. Konfederasi terbelah dua.</p>
      <p>Pada ${M.GA.date}, Lincoln berucap di tanah perkuburan baharu di Gettysburg. Ucapannya mengambil masa kira-kira dua minit. Ia bermula:</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years” ialah 87 tahun: ${1863} − 87 = ${M.scoreYear()}, Perisytiharan Kemerdekaan (Declaration of Independence). Lincoln menamatkan ucapannya dengan meminta rakyat Amerika bertekad</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "Gettysburg dan Vicksburg, Julai 1863",
  },
  {
    kicker: '9.5', title: "Berakhirnya perang", sub: '1864–1865',
    body: `
      <p class="lede">Lincoln melantik Grant sebagai komander semua tentera Kesatuan. Grant memerangi Lee di Virginia tanpa henti, manakala Jeneral William Tecumseh Sherman berarak melalui Georgia.</p>
      <p>Sherman merampas Atlanta pada September 1864, membantu Lincoln memenangi pemilihan semula pada ${M.END.reelected}. Kemudian tenteranya berarak ke laut di Savannah, memusnahkan landasan kereta api, ladang dan bekalan: <b>perang total</b>, yang menyasarkan keupayaan Selatan untuk berperang, bukan hanya tenteranya (garis biru).</p>
      <p>Pada ${M.END.appomattox}, Lee menyerah diri kepada Grant di <b>Appomattox Court House</b>, Virginia. Lima hari kemudian, pada ${M.END.shot}, Lincoln ditembak oleh John Wilkes Booth di Ford’s Theatre; dia meninggal dunia pada pagi esoknya.</p>
      <p>Perang itu menyelamatkan Kesatuan dan menamatkan perhambaan. Kosnya amat dahsyat: kira-kira ${k(M.END.deaths)} askar mati mengikut kiraan yang lama digunakan, dan satu kajian pada 2011 menganggarkan kira-kira ${k(M.END.newer)}. Sebahagian besar Selatan musnah.</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "Perarakan Sherman dan Appomattox",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Amerika Utara sebagai relief kertas.", facts: () => [] },
  confederacy: { text: "Negara-Negara Konfederasi Amerika (Confederate States of America): sebelas negeri yang memisahkan diri.", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "Richmond, Virginia"], ['president', "Jefferson Davis"]] },
  union: { text: "Kesatuan: negeri-negeri yang kekal setia, dan wilayah-wilayah barat.", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "Abraham Lincoln"]] },
  border: { text: "Negeri-negeri sempadan: negeri-negeri hamba yang kekal dalam Kesatuan. Proklamasi Pembebasan tidak terpakai di sana.", facts: () => [] },
  blockade: { text: "Pelan Anaconda: sekat pantai dan rampas Sungai Mississippi.", facts: () => [["Mississippi di tangan Kesatuan", M.PLACES[4][1]]] },
  battles: { text: "Pertempuran dan tempat dalam perang itu.", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "Perarakan Sherman dari Atlanta ke laut, dan ke utara melalui Carolina.", facts: () => [['began', "November 1864"]] },
  resources: { text: "Penduduk dan barangan kilang di setiap pihak pada 1861.", facts: () => [] },
  unionres: { text: "Kesatuan.", facts: () => [['people', `kira-kira ${M.SIDES.unionPop} juta`], ["barangan kilang", `kira-kira ${M.SIDES.unionMfg}%`]] },
  csares: { text: "Konfederasi. Bahagian gelap pada palangnya ialah orang yang dijadikan hamba.", facts: () => [['people', `kira-kira ${M.SIDES.csaPop} juta`], ['enslaved', `kira-kira ${M.SIDES.enslaved} juta`], ["barangan kilang", `kira-kira ${100 - M.SIDES.unionMfg}%`]] },
};
