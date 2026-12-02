// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: "Bab 8", title: "Sektionalisme dan perhambaan", sub: '1820–1861',
    body: `
      <p class="lede">Menjelang tahun 1820-an, Utara dan Selatan semakin menjauh. <b>Sektionalisme</b> bermaksud kesetiaan kepada wilayah sendiri melebihi kesetiaan kepada negara secara keseluruhan.</p>
      <p>Perbezaan yang paling mendalam ialah perhambaan. Setiap negeri baharu menimbulkan soalan yang sama: adakah ia bebas atau hamba? Rajah itu ialah neraca: satu blok biru ditambah pada penyukat kiri bagi setiap negeri bebas, satu blok merah pada penyukat kanan bagi setiap negeri hamba. Dalam Senat, tempat setiap negeri mempunyai dua undi, mengekalkan keseimbangan bermakna tiada pihak boleh mengalahkan pihak yang lain dengan undi.</p>
      <p>Bab ini mengikuti kompromi yang mengekalkan keseimbangan selama empat puluh tahun, dan sebab kompromi itu akhirnya gagal.</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: "Negeri bebas dan negeri hamba, 1789–1861",
  },
  {
    kicker: '8.1', title: "Dua ekonomi", sub: "kilang di Utara, kapas di Selatan",
    body: `
      <p class="lede">Utara dan Selatan mencari rezeki dengan cara yang berbeza, dan itu membentuk apa yang masing-masing mahu daripada kerajaan.</p>
      <table class="data"><tr><th></th><th>Utara</th><th>Selatan</th></tr>
        ${row('work', "ladang, kilang, kedai, perdagangan", "ladang dan ladang besar")}
        ${row('labor', "pekerja bebas, ramai daripadanya pendatang", "hampir 4 juta orang diperhamba menjelang 1860")}
        ${row("bandar dan kereta api", 'many', 'few')}
        ${row("apa yang diminta daripada Kongres", "tarif untuk melindungi kilangnya", "tarif rendah; perlindungan untuk perhambaan")}</table>
      <p>Pada ${M.GIN}, <b>mesin pemisah biji kapas</b> ciptaan Eli Whitney menjadikan pembuangan biji daripada kapas lebih cepat. Menanam kapas menjadi sangat menguntungkan, dan para pemilik ladang berpindah ke barat ke Alabama, Mississippi, Louisiana dan Texas. Perhambaan tidak pupus, malah berkembang. Palang itu menunjukkan penduduk yang diperhamba dalam setiap bancian: daripada kira-kira ${M.ENSLAVED[0][1]} juta pada ${M.ENSLAVED[0][0]} kepada kira-kira ${M.ENSLAVED.at(-1)[1]} juta pada ${M.ENSLAVED.at(-1)[0]}, lebih ${Math.floor(M.growth())} kali ganda. Beratus-ratus ribu orang dijual dan dipisahkan daripada keluarga mereka ke tanah kapas yang baharu.</p>
      <p>Orang yang diperhamba melawan: mereka melarikan diri, memperlahankan kerja, memelihara keluarga dan iman mereka, dan kadangkala memberontak, seperti yang dilakukan Nat Turner di Virginia pada tahun 1831.</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: "Orang yang diperhamba, mengikut bancian",
  },
  {
    kicker: '8.2', title: "Kompromi Missouri", sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">Pada tahun 1819 terdapat ${M.MISSOURI.before} negeri bebas dan ${M.MISSOURI.before} negeri hamba. Missouri meminta untuk menyertai sebagai negeri hamba, yang akan mengganggu keseimbangan.</p>
      <p>Henry Clay dari Kentucky membantu mengatur <b>Kompromi Missouri</b> (${M.MISSOURI.year}):</p>
      <ul class="rules">
        <li>Missouri menyertai sebagai negeri hamba.</li>
        <li>Maine, yang dipisahkan daripada Massachusetts, menyertai sebagai negeri bebas, mengekalkan keseimbangan: ${M.MISSOURI.before + 1} dan ${M.MISSOURI.before + 1}.</li>
        <li>Di bahagian lain Louisiana Purchase, perhambaan diharamkan di utara latitud 36°30′.</li>
      </ul>
      <p>Thomas Jefferson yang sudah tua menamakan krisis itu “a fire bell in the night”: beliau bimbang ia memberi amaran tentang perpecahan yang lebih dalam akan datang.</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: "Keseimbangan pada 1820",
  },
  {
    kicker: '8.3', title: "Kompromi 1850", sub: "California, dan Akta Hamba Pelarian",
    body: `
      <p class="lede">Tanah yang dimenangi daripada Mexico membuka semula persoalan itu. Pada tahun 1850, California meminta untuk menyertai sebagai negeri bebas, yang akan menjadikan ${M.countBy(1850, 'F')} negeri bebas berbanding ${M.countBy(1850, 'S')} negeri hamba.</p>
      <p>Clay, yang kini sudah tua, mencadangkan satu lagi tawar-menawar, <b>Kompromi 1850</b>:</p>
      <table class="data"><tr><th>untuk Utara</th><th>untuk Selatan</th></tr>
        ${row("California menyertai sebagai negeri bebas", "<b>Akta Hamba Pelarian</b> yang tegas")}
        ${row("perdagangan hamba dihentikan di Washington, D.C.", "wilayah New Mexico dan Utah menentukan sendiri tentang perhambaan (<b>kedaulatan rakyat</b>)")}</table>
      <p>Akta Hamba Pelarian mewajibkan orang Utara membantu menangkap orang yang telah melarikan diri daripada perhambaan, dan menafikan perbicaraan juri kepada orang yang dituduh. Akta itu memarahkan ramai orang Utara yang tidak pernah begitu mengambil berat tentang perhambaan. Pada ${M.C1850.tom}, novel Harriet Beecher Stowe, <i>Uncle Tom’s Cabin</i>, menunjukkan kekejaman perhambaan kepada beratus-ratus ribu pembaca.</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: "Imbangan itu condong",
  },
  {
    kicker: '8.4', title: "Kansas Berdarah dan Dred Scott", sub: '1854–1859',
    body: `
      <p class="lede">Pada tahun 1850-an, kompromi runtuh.</p>
      <p><b>Akta Kansas-Nebraska</b> (${M.KN}) membenarkan peneroka di Kansas dan Nebraska mengundi tentang perhambaan, memansuhkan garis Kompromi Missouri. Peneroka yang menyokong dan menentang perhambaan bergegas ke Kansas dan bertempur: “Bleeding Kansas.” Orang Utara yang menentang penyebaran perhambaan menubuhkan <b>Parti Republikan</b>.</p>
      <p><b>Dred Scott</b>, seorang lelaki yang diperhamba, menyaman untuk kebebasannya kerana beliau pernah tinggal di wilayah bebas. Pada ${M.DRED.date}, Mahkamah Agung memutuskan ${M.DRED.vote} menentangnya: orang Amerika berkulit hitam tidak boleh menjadi warganegara, dan Kongres tidak boleh mengharamkan perhambaan di wilayah.</p>
      <p>Pada ${M.DEBATES}, Abraham Lincoln, yang bertanding untuk Senat di Illinois, memberi amaran: “${M.HOUSE_DIVIDED}” Beliau kalah kepada Stephen Douglas, tetapi perbahasan itu menjadikannya terkenal. Pada ${M.BROWN}, penentang perhambaan <b>John Brown</b> menyerang gudang senjata persekutuan di Harpers Ferry, Virginia, dengan harapan memulakan pemberontakan orang yang diperhamba. Beliau dihukum gantung; ramai orang Utara menggelarnya syahid, dan orang Selatan berasa gerun.</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: "Negeri bebas dan negeri hamba, dan Kansas",
  },
  {
    kicker: '8.5', title: "Pemilihan Lincoln dan pemisahan diri", sub: '1860–1861',
    body: `
      <p class="lede">Pada ${M.ELECTION}, Abraham Lincoln, seorang Republikan, dipilih sebagai presiden. Beliau menang tanpa satu pun undi elektoral dari Selatan.</p>
      <p>Lincoln berjanji tidak akan menamatkan perhambaan di tempat ia wujud, tetapi menghalangnya daripada merebak. Ramai orang Selatan yang berkulit putih percaya bahawa perhambaan, dan cara hidup mereka, tidak dapat bertahan. Pada ${M.SECEDE[0][1]}, South Carolina <b>memisahkan diri</b>, mengisytiharkan bahawa ia telah meninggalkan Kesatuan. Menjelang ${M.SECEDE[6][1]}, ${M.seceded(M.SECEDE[6][2])} negeri telah memisahkan diri. Mereka menubuhkan <b>Negara-negara Konfederasi Amerika</b>, dengan Jefferson Davis sebagai presiden.</p>
      <p>Lincoln berkata pemisahan diri itu menyalahi undang-undang: Kesatuan tidak boleh dipecahkan. Empat negeri lagi keluar pada musim bunga 1861, selepas perang bermula. Empat negeri hamba di sempadan, ${M.BORDER.join(', ')}, kekal dalam Kesatuan. Perhatikan negeri yang memisahkan diri naik, mengikut susunan mereka keluar.</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: "Pemisahan diri, Disember 1860 – Jun 1861",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: "Keseimbangan negeri bebas dan negeri hamba. Dalam Senat, setiap negeri mempunyai dua undi.", facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: "Negeri bebas, tempat perhambaan diharamkan atau sedang ditamatkan.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ["pada 1861", `${M.countBy(1862, 'F')}`]] },
  slave: { text: "Negeri hamba, tempat perhambaan dibenarkan oleh undang-undang.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ["pada 1861", `${M.countBy(1862, 'S')}`]] },
  census: { text: "Orang yang diperhamba di Amerika Syarikat, bancian demi bancian (juta, dibundarkan).", facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: "Mesin pemisah biji kapas Eli Whitney (1793) menjadikan kapas, dan perhambaan, jauh lebih menguntungkan.", facts: () => [] },
  land: { text: "Amerika Utara sebagai relief kertas.", facts: () => [] },
  freestates: { text: "Negeri bebas pada 1861.", facts: () => [] },
  slavestates: { text: "Negeri hamba yang kekal dalam Kesatuan: negeri sempadan.", facts: () => [["negeri sempadan", M.BORDER.join(', ')]] },
  kansas: { text: "Kansas, tempat peneroka negeri bebas dan peneroka penyokong perhambaan bertempur. Ia menyertai sebagai negeri bebas pada Januari 1861.", facts: () => [["dibuka oleh", `Akta Kansas-Nebraska, ${M.KN}`]] },
  confederacy: { text: "Sebelas negeri yang memisahkan diri dan menubuhkan Konfederasi.", facts: s => [["setakat ini memisahkan diri", `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `South Carolina, ${M.SECEDE[0][1]}`]] },
  line: { text: "Garis Kompromi Missouri, 36°30′ utara, dalam Louisiana Purchase.", facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
