// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Rancangan tubuh", sub: "tingkat organisasi, bahasa anatomi, dan homeostasis",
    body: `
      <p class="lede">Anatomi adalah struktur tubuh: apa yang ada dan di mana letaknya. Fisiologi adalah fungsinya: bagaimana setiap bagian bekerja. Keduanya berjalan bersama, karena bentuk sebuah bagian menjelaskan apa yang bisa dilakukannya.</p>
      <p>Tubuh tersusun dalam tingkat-tingkat, masing-masing dibangun dari tingkat sebelumnya. Gambar menaikinya dengan satu contoh, yaitu jantung:</p>
      <ul>
        <li><b>Kimiawi</b>: atom dan molekul yang dibentuknya (air, protein).</li>
        <li><b>Sel</b>: sel, satuan terkecil yang hidup. Di sini, sel otot jantung.</li>
        <li><b>Jaringan</b>: sekelompok sel sejenis yang menjalankan satu tugas bersama: jaringan otot jantung.</li>
        <li><b>Organ</b>: dua jaringan atau lebih yang membentuk struktur dengan satu tugas: jantung.</li>
        <li><b>Sistem organ</b>: organ-organ yang bekerja sama: sistem kardiovaskular, yaitu jantung dan pembuluh darah.</li>
        <li><b>Organisme</b>: seluruh tubuh manusia, dengan semua ${M.SYSTEMS.length} sistem organ sekaligus.</li>
      </ul>
      <p>Bab ini meletakkan dasar bagi bagian buku selanjutnya: kata-kata yang dipakai ahli anatomi untuk menyatakan letak, cara tubuh dibagi menjadi daerah dan rongga, empat jenis jaringan, dan <b>homeostasis</b>, keadaan internal stabil yang dijaga oleh setiap sistem.</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "Tingkat organisasi",
  },
  {
    kicker: '1.1', title: "Posisi anatomis dan istilah arah", sub: "superior, anterior, medial, proksimal, superfisial, dan lawannya",
    body: `
      <p class="lede">“Di atas” dan “di depan” berubah saat seseorang berbaring atau berbalik. Anatomi menghindarinya dengan menggambarkan setiap tubuh seolah-olah berdiri dalam satu sikap yang tetap.</p>
      <p>Dalam <b>posisi anatomis</b>, tubuh berdiri tegak menghadap depan, kaki rapat, lengan di sisi badan dengan telapak tangan menghadap depan. “Kanan” dan “kiri” selalu milik orang itu sendiri, bukan milik pengamat: pada gambar, sisi kanan orang itu ada di sebelah kirimu.</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>Proksimal</b> dan <b>distal</b> dipakai untuk anggota gerak (dan beberapa saluran, seperti bagian-bagian tubulus ginjal): bahu proksimal terhadap siku, jari distal terhadap pergelangan tangan. Pada manusia, <b>anterior</b> berarti sama dengan <b>ventral</b> (sisi perut) dan <b>posterior</b> sama dengan <b>dorsal</b> (sisi punggung).</p>
      <p>Istilah ini membandingkan dua struktur, jadi kalimatnya perlu keduanya: “lutut distal terhadap pinggul” adalah pernyataan lengkap; “lutut distal” bukan.</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "Istilah arah",
  },
  {
    kicker: '1.2', title: "Bidang dan irisan", sub: "sagital, frontal, dan transversal",
    body: `
      <p class="lede">Untuk melihat bagian dalam tubuh, ahli anatomi dan pemindai memotongnya, secara nyata atau dalam gambar, menurut permukaan datar yang disebut bidang. Potongan menurut sebuah bidang disebut irisan.</p>
      ${tbl(['plane', "membagi tubuh menjadi"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li><b>Bidang sagital</b> membentang vertikal dari depan ke belakang. Bidang <b>midsagital</b> (median) lewat tepat di tengah; bidang sagital lainnya disebut parasagital.</li>
        <li><b>Bidang frontal</b>, disebut juga koronal, membentang vertikal dari sisi ke sisi.</li>
        <li><b>Bidang transversal</b> membentang horizontal. “Irisan” CT atau MRI pada abdomen biasanya berupa irisan transversal.</li>
      </ul>
      <p>Gambar menyapukan setiap bidang melewati tubuh satu per satu. Organ yang sama tampak berbeda pada tiap irisan, sehingga ahli radiologi selalu menyebutkan bidang yang dipakai pada sebuah gambar.</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "Tiga bidang irisan",
  },
  {
    kicker: '1.3', title: "Rongga dan daerah tubuh", sub: "rongga dorsal dan ventral; kuadran dan daerah",
    body: `
      <p class="lede">Organ-organ berada dalam ruang tertutup yang disebut rongga tubuh. Rongga ini melindungi organ dan membiarkannya bergerak dan berubah ukuran, seperti paru-paru dan lambung.</p>
      <ul>
        <li><b>Rongga dorsal</b> (biru) ada di bagian belakang: <b>rongga kranial</b>, di dalam tengkorak, berisi otak; <b>kanal vertebra</b>, di dalam tulang belakang, berisi sumsum tulang belakang. Keduanya dilapisi meninges.</li>
        <li><b>Rongga ventral</b> (merah) ada di bagian depan dan jauh lebih besar. <b>Diafragma</b> membaginya menjadi <b>rongga toraks</b> di atas (paru-paru dalam rongga pleuranya, dan jantung dalam rongga perikardiumnya, di daerah tengah yang disebut mediastinum) dan <b>rongga abdominopelvis</b> di bawah: <b>rongga abdomen</b> (lambung, usus, hati, limpa) di atas <b>rongga pelvis</b> (kandung kemih, rektum, organ reproduksi).</li>
      </ul>
      <p><b>Membran serosa</b> tipis berlapis ganda melapisi rongga ventral dan menutupi organnya: pleura di sekeliling paru-paru, perikardium di sekeliling jantung, peritoneum di abdomen. Cairan di antara kedua lapisan membuat organ bisa bergeser tanpa gesekan.</p>
      <p>Untuk menyebutkan letak nyeri atau suatu organ, dokter membagi abdomen menjadi ${M.QUADRANTS.length} <b>kuadran</b> (${M.QUADRANTS.join(', ')}) atau, lebih halus, ${M.REGIONS} <b>daerah</b> dalam kisi tiga kali tiga. Nyeri radang usus buntu biasanya terpusat di kuadran kanan bawah.</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "Rongga dorsal dan ventral",
  },
  {
    kicker: '1.4', title: "Empat jenis jaringan", sub: "epitel, ikat, otot, dan saraf",
    body: `
      <p class="lede">Setiap organ dalam tubuh dibangun hanya dari empat jenis jaringan, dalam jumlah dan susunan yang berbeda-beda.</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li><b>Jaringan epitel</b> adalah sel-sel yang rapat tepi ke tepi dalam lembaran, hampir tanpa ruang di antaranya, bertumpu pada <b>membran basal</b>. Jaringan ini tidak punya pembuluh darah sendiri. Epitel dinamai menurut lapisannya (sederhana: satu; berlapis: beberapa) dan bentuk selnya (skuamosa: pipih; kuboid; kolumnar: tinggi).</li>
        <li><b>Jaringan ikat</b> kebalikannya: sedikit sel tersebar dalam banyak <b>matriks ekstraseluler</b>, yang terdiri dari serabut protein (kolagen, elastin, retikuler) dalam substansi dasar. Matriks menentukan sifat jaringan: keras pada tulang, kenyal pada tulang rawan, cair pada darah.</li>
        <li><b>Jaringan otot</b> adalah sel-sel yang memendek. Otot rangka menggerakkan tulang di bawah kendali sadar; otot jantung memompa jantung; otot polos meremas organ berongga dan pembuluh.</li>
        <li><b>Jaringan saraf</b> adalah neuron, yang membawa sinyal listrik, dan sel glia yang menopangnya.</li>
      </ul>
      <p>Lambung memperlihatkan keempatnya: epitel melapisinya, jaringan ikat mengikatnya, otot polos mengaduknya, dan saraf mengendalikannya.</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "Empat jenis jaringan",
  },
  {
    kicker: '1.5', title: "Homeostasis dan umpan balik negatif", sub: "titik setel, reseptor, pusat kendali, efektor",
    body: `
      <p class="lede">Di luar, suhu berubah-ubah, makanan datang dan pergi, dan kamu berlari atau duduk diam. Di dalam, suhu tubuh, gula darah, tekanan darah, dan pH darah tetap dalam rentang yang sempit. Menjaganya tetap di sana disebut <b>homeostasis</b>.</p>
      <p>Sebagian besar dilakukan oleh <b>umpan balik negatif</b>: perubahan pada suatu variabel memicu respons yang mendorong variabel itu kembali ke arah sebaliknya. Setiap lingkar punya bagian yang sama:</p>
      <ul>
        <li>Sebuah <b>stimulus</b>: perubahan pada variabel yang dikendalikan.</li>
        <li>Sebuah <b>reseptor</b> (sensor) yang mendeteksinya.</li>
        <li>Sebuah <b>pusat kendali</b> yang membandingkannya dengan <b>titik setel</b> dan memutuskan respons. Untuk suhu, pusatnya adalah hipotalamus, dengan titik setel sekitar ${M.SET} °C.</li>
        <li>Sebuah <b>efektor</b>, otot atau kelenjar, yang menjalankan respons.</li>
      </ul>
      <p>Gambar menjalankan satu jam ilustrasi. Olahraga menghangatkan tubuh menuju ${M.TEMP.hot.toFixed(1)} °C: kelenjar keringat mengeluarkan keringat dan pembuluh darah kulit melebar, sehingga kalor terbuang dan suhu turun kembali. Kemudian, dingin mendorongnya menuju ${M.TEMP.cold.toFixed(1)} °C: otot rangka menggigil dan pembuluh kulit menyempit, menahan kalor. Dalam kedua kasus, respons <i>melawan</i> perubahan.</p>
      <p>Karena koreksi baru dimulai setelah ada perubahan, variabel yang dikendalikan tidak pernah tepat berada di titik setel. Ia bergoyang dalam rentang kecil di sekelilingnya, yaitu rentang normal yang dicantumkan dalam laporan laboratorium.</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "Suhu dijaga pada titik setelnya",
  },
  {
    kicker: '1.5', title: "Umpan balik positif", sub: "respons yang memperkuat perubahan, sampai suatu peristiwa mengakhirinya",
    body: `
      <p class="lede">Pada <b>umpan balik positif</b>, respons mendorong variabel makin jauh ke arah yang sama. Itu berbahaya jika terus berjalan, jadi tubuh memakainya hanya untuk peristiwa yang harus selesai dengan cepat, dan sesuatu di luar lingkar mengakhirinya.</p>
      <p>Persalinan adalah contoh klasiknya, dan gambar menjalankannya:</p>
      <ol>
        <li>Kepala bayi menekan serviks dan merenggangkannya.</li>
        <li>Reseptor regang mengirim sinyal ke hipotalamus.</li>
        <li>Hipofisis posterior melepaskan <b>oksitosin</b> (biru) ke dalam darah.</li>
        <li>Oksitosin membuat rahim berkontraksi lebih kuat, sehingga kepala menekan serviks makin keras.</li>
      </ol>
      <p>Setiap kontraksi dalam ilustrasi ini ${M.LABOR.grow} kali sekuat kontraksi sebelumnya. Lingkar berakhir dengan kelahiran: regangan berhenti, begitu juga sinyalnya.</p>
      <p>Pembekuan darah adalah contoh lain: trombosit yang menempel pada pembuluh yang robek melepaskan zat kimia yang menarik lebih banyak trombosit, sampai sumbat menutup robekan. Pada ujian, tanyakan apakah respons mengurangi perubahan (negatif) atau menambahnya (positif).</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "Kontraksi yang saling menguatkan",
  },
  {
    kicker: '1.6', title: "Sistem organ", sub: "sebelas sistem, satu organisme",
    body: `
      <p class="lede">Bagian buku selanjutnya membahas tubuh sistem demi sistem. Sistem-sistem itu dipisahkan untuk dipelajari, tetapi tidak ada yang bekerja sendiri.</p>
      ${tbl(['system', "organ utama", "tugas utama"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>Ambil satu tarikan napas: sistem pernapasan memasukkan oksigen, sistem kardiovaskular membawanya ke otot, otot memakainya untuk menggerakkan tulang pada sistem rangka, sistem saraf yang memerintahkan gerakan itu, dan sistem kemih serta pernapasan akan membuang zat sisanya. Setiap lingkar homeostasis melintasi sistem dengan cara yang sama.</p>
      <p>Dua sistem menjalankan kendali tubuh: <b>sistem saraf</b>, cepat dan terarah, lewat sinyal listrik; dan <b>sistem endokrin</b>, lebih lambat dan luas, lewat hormon dalam darah.</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "Sebelas sistem organ",
  },
];

const level = k => ({ text: `Tingkat ${M.LEVELS.find(l => l.key === k).name}: ${M.LEVELS.find(l => l.key === k).ex}.`, facts: s => [["menyala sekarang", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()}, bagian dari rongga ${cav(k).side}.`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `Jaringan ${tis(k).name}: ${tis(k).does}.`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "Tubuh dalam posisi anatomis: tegak, menghadap depan, lengan di sisi badan, telapak tangan menghadap depan. Kanan dan kiri adalah milik orang itu sendiri.", facts: () => [["dipakai untuk", "setiap istilah arah"]] },
  pair: { text: "Sepasang istilah arah, masing-masing lawan dari yang lain.", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "Tubuh, dipotong menurut satu bidang setiap kali.", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "Sebuah bidang irisan.", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["membagi menjadi", p.cuts]]; } },
  shell: { text: "Dinding tubuh, digambar tembus pandang. Rongga dorsal biru, ventral merah.", facts: () => [["memisahkan rongga ventral", "diafragma"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "Diafragma: kubah otot rangka di antara rongga toraks dan rongga abdominopelvis, dan otot utama pernapasan.", facts: () => [['above', "rongga toraks"], ['below', "rongga abdominopelvis"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "Suhu tubuh selama satu jam (jejak ilustrasi): didorong naik oleh olahraga, lalu turun oleh dingin, dan setiap kali dikembalikan.", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "Titik setel yang menjadi pembanding hipotalamus.", facts: () => [['temperature', `sekitar ${M.SET} °C`]] },
  loop: { text: "Lingkar umpan balik negatif: respons melawan stimulus.", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "Kekuatan setiap kontraksi saat persalinan (ilustrasi): masing-masing lebih kuat dari sebelumnya sampai bayi lahir.", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "Lingkar umpan balik positif: respons memperkuat stimulus.", facts: () => [["berakhir saat", "bayi lahir"]] },
  oxytocin: { text: "Oksitosin, dibuat di hipotalamus dan dilepaskan dari hipofisis posterior; ia membuat rahim berkontraksi.", facts: () => [['effect', "kontraksi lebih kuat"]] },
  personS: { text: "Seluruh organisme: setiap sistem bekerja bersama.", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "Satu sistem organ pada satu waktu.", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
