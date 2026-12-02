// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: "Bab 8", title: "Sektionalisme dan perbudakan", sub: '1820–1861',
    body: `
      <p class="lede">Pada tahun 1820-an, Utara dan Selatan makin menjauh. <b>Sektionalisme</b> berarti kesetiaan pada wilayah sendiri melebihi kesetiaan pada bangsa secara keseluruhan.</p>
      <p>Perbedaan terdalam adalah perbudakan. Setiap negara bagian baru memunculkan pertanyaan yang sama: bebas atau budak? Gambar ini adalah sebuah timbangan: satu balok biru bergabung di piringan kiri untuk setiap negara bagian bebas, satu balok merah di piringan kanan untuk setiap negara bagian budak. Di Senat, tempat setiap negara bagian punya dua suara, menjaga keseimbangan berarti tidak ada pihak yang bisa mengalahkan pihak lain dengan suara terbanyak.</p>
      <p>Bab ini mengikuti kompromi-kompromi yang menjaga keseimbangan itu selama empat puluh tahun, dan mengapa akhirnya gagal.</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: "Negara bagian bebas dan negara bagian budak, 1789–1861",
  },
  {
    kicker: '8.1', title: "Dua ekonomi", sub: "pabrik di Utara, kapas di Selatan",
    body: `
      <p class="lede">Utara dan Selatan mencari nafkah dengan cara berbeda, dan itu membentuk apa yang diinginkan masing-masing dari pemerintah.</p>
      <table class="data"><tr><th></th><th>Utara</th><th>Selatan</th></tr>
        ${row('work', "pertanian, pabrik, toko, perdagangan", "pertanian dan perkebunan besar")}
        ${row('labor', "pekerja bebas, banyak di antaranya imigran", "hampir 4 juta orang diperbudak pada 1860")}
        ${row("kota dan jalur kereta api", 'many', 'few')}
        ${row("yang diinginkan dari Kongres", "tarif untuk melindungi pabrik-pabriknya", "tarif rendah; perlindungan bagi perbudakan")}</table>
      <p>Pada ${M.GIN}, <b>cotton gin</b> (mesin pemisah biji kapas) buatan Eli Whitney membuat pembersihan biji dari kapas menjadi cepat. Menanam kapas menjadi sangat menguntungkan, dan para pemilik perkebunan pindah ke barat, ke Alabama, Mississippi, Louisiana, dan Texas. Perbudakan tidak surut, malah bertambah. Batang-batang menunjukkan jumlah penduduk yang diperbudak pada tiap sensus: dari sekitar ${M.ENSLAVED[0][1]} juta pada ${M.ENSLAVED[0][0]} menjadi sekitar ${M.ENSLAVED.at(-1)[1]} juta pada ${M.ENSLAVED.at(-1)[0]}, lebih dari ${Math.floor(M.growth())} kali lipat. Ratusan ribu orang dijual dan dipisahkan dari keluarganya ke lahan kapas yang baru.</p>
      <p>Orang-orang yang diperbudak melawan: mereka melarikan diri, memperlambat pekerjaan, menjaga keluarga dan iman mereka tetap hidup, dan kadang memberontak, seperti Nat Turner di Virginia pada 1831.</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: "Orang yang diperbudak, menurut sensus",
  },
  {
    kicker: '8.2', title: "Kompromi Missouri", sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">Pada 1819 ada ${M.MISSOURI.before} negara bagian bebas dan ${M.MISSOURI.before} negara bagian budak. Missouri meminta bergabung sebagai negara bagian budak, yang akan mengganggu keseimbangan.</p>
      <p>Henry Clay dari Kentucky membantu menyusun <b>Kompromi Missouri</b> (${M.MISSOURI.year}):</p>
      <ul class="rules">
        <li>Missouri bergabung sebagai negara bagian budak.</li>
        <li>Maine, yang dipisahkan dari Massachusetts, bergabung sebagai negara bagian bebas, menjaga keseimbangan: ${M.MISSOURI.before + 1} dan ${M.MISSOURI.before + 1}.</li>
        <li>Di sisa Louisiana Purchase, perbudakan dilarang di sebelah utara garis lintang 36°30′.</li>
      </ul>
      <p>Thomas Jefferson yang sudah tua menyebut krisis itu “a fire bell in the night”: ia khawatir itu pertanda perpecahan yang lebih dalam di masa depan.</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: "Keseimbangan pada 1820",
  },
  {
    kicker: '8.3', title: "Kompromi 1850", sub: "California, dan Fugitive Slave Act",
    body: `
      <p class="lede">Tanah yang dimenangkan dari Meksiko membuka kembali pertanyaan itu. Pada 1850 California meminta bergabung sebagai negara bagian bebas, yang akan membuat ${M.countBy(1850, 'F')} negara bagian bebas berbanding ${M.countBy(1850, 'S')} negara bagian budak.</p>
      <p>Clay, yang kini sudah tua, mengusulkan satu kesepakatan lagi, yaitu <b>Kompromi 1850</b>:</p>
      <table class="data"><tr><th>untuk Utara</th><th>untuk Selatan</th></tr>
        ${row("California bergabung sebagai negara bagian bebas", "<b>Fugitive Slave Act</b> yang ketat")}
        ${row("perdagangan budak dihentikan di Washington, D.C.", "wilayah New Mexico dan Utah memutuskan sendiri soal perbudakan (<b>popular sovereignty</b>, kedaulatan rakyat)")}</table>
      <p>Fugitive Slave Act mewajibkan orang Utara membantu menangkap orang yang telah lolos dari perbudakan, dan menolak hak orang yang dituduh atas pengadilan dengan juri. Undang-undang itu membuat marah banyak orang Utara yang sebelumnya tidak terlalu peduli pada perbudakan. Pada ${M.C1850.tom}, novel Harriet Beecher Stowe, <i>Uncle Tom’s Cabin</i>, memperlihatkan kekejaman perbudakan kepada ratusan ribu pembaca.</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: "Keseimbangan bergeser",
  },
  {
    kicker: '8.4', title: "Bleeding Kansas dan Dred Scott", sub: '1854–1859',
    body: `
      <p class="lede">Pada 1850-an, kompromi gagal.</p>
      <p><b>Kansas-Nebraska Act</b> (${M.KN}) membiarkan para pemukim di Kansas dan Nebraska memberikan suara soal perbudakan, dan mencabut garis Kompromi Missouri. Pemukim pro-perbudakan dan anti-perbudakan berbondong-bondong ke Kansas dan bertempur: “Bleeding Kansas.” Orang Utara yang menentang perluasan perbudakan membentuk <b>Partai Republik</b>.</p>
      <p><b>Dred Scott</b>, seorang lelaki yang diperbudak, menggugat demi kebebasannya karena ia pernah tinggal di wilayah bebas. Pada ${M.DRED.date}, Mahkamah Agung memutus ${M.DRED.vote} melawannya: orang kulit hitam Amerika tidak bisa menjadi warga negara, dan Kongres tidak boleh melarang perbudakan di wilayah-wilayah.</p>
      <p>Pada ${M.DEBATES}, Abraham Lincoln, yang mencalonkan diri ke Senat di Illinois, memperingatkan: “${M.HOUSE_DIVIDED}” Ia kalah dari Stephen Douglas, tetapi debat-debat itu membuatnya terkenal. Pada ${M.BROWN}, kaum abolisionis <b>John Brown</b> menyerbu gudang senjata federal di Harpers Ferry, Virginia, dengan harapan memulai pemberontakan orang-orang yang diperbudak. Ia digantung; banyak orang Utara menyebutnya martir, dan orang Selatan ngeri.</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: "Negara bagian bebas dan negara bagian budak, dan Kansas",
  },
  {
    kicker: '8.5', title: "Terpilihnya Lincoln dan pemisahan diri", sub: '1860–1861',
    body: `
      <p class="lede">Pada ${M.ELECTION}, Abraham Lincoln, seorang Republik, terpilih menjadi presiden. Ia menang tanpa satu pun suara elektoral dari Selatan.</p>
      <p>Lincoln berjanji tidak akan menghapus perbudakan di tempat yang sudah ada, tetapi akan menghentikan penyebarannya. Banyak orang kulit putih di Selatan percaya bahwa perbudakan, dan cara hidup mereka, tidak akan bertahan. Pada ${M.SECEDE[0][1]}, South Carolina <b>memisahkan diri</b> (secession), menyatakan telah keluar dari Uni. Pada ${M.SECEDE[6][1]}, ${M.seceded(M.SECEDE[6][2])} negara bagian telah memisahkan diri. Mereka membentuk <b>Confederate States of America</b>, dengan Jefferson Davis sebagai presiden.</p>
      <p>Lincoln berkata pemisahan diri itu ilegal: Uni tidak boleh dipecah. Empat negara bagian lagi keluar pada musim semi 1861, setelah perang dimulai. Empat negara bagian budak di perbatasan, ${M.BORDER.join(', ')}, tetap berada di Uni. Perhatikan negara-negara bagian yang memisahkan diri naik, sesuai urutan mereka pergi.</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: "Pemisahan diri, Desember 1860 – Juni 1861",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: "Keseimbangan antara negara bagian bebas dan negara bagian budak. Di Senat, setiap negara bagian punya dua suara.", facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: "Negara bagian bebas, tempat perbudakan dilarang atau sedang dihapus.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ["pada 1861", `${M.countBy(1862, 'F')}`]] },
  slave: { text: "Negara bagian budak, tempat perbudakan legal.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ["pada 1861", `${M.countBy(1862, 'S')}`]] },
  census: { text: "Orang yang diperbudak di Amerika Serikat, sensus demi sensus (juta, dibulatkan).", facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: "Cotton gin buatan Eli Whitney (1793) membuat kapas, dan perbudakan, jauh lebih menguntungkan.", facts: () => [] },
  land: { text: "Amerika Utara sebagai relief kertas.", facts: () => [] },
  freestates: { text: "Negara bagian bebas pada 1861.", facts: () => [] },
  slavestates: { text: "Negara bagian budak yang tetap di Uni: negara bagian perbatasan.", facts: () => [["negara bagian perbatasan", M.BORDER.join(', ')]] },
  kansas: { text: "Kansas, tempat pemukim negara bagian bebas dan pro-perbudakan bertempur. Kansas bergabung sebagai negara bagian bebas pada Januari 1861.", facts: () => [["dibuka oleh", `Kansas-Nebraska Act, ${M.KN}`]] },
  confederacy: { text: "Sebelas negara bagian yang memisahkan diri dan membentuk Konfederasi.", facts: s => [["sudah memisahkan diri", `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `South Carolina, ${M.SECEDE[0][1]}`]] },
  line: { text: "Garis Kompromi Missouri, 36°30′ lintang utara, di Louisiana Purchase.", facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
