// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const H2O = "H<sub>2</sub>O";
const capRows = M.CAP.radii.map(r => [r, M.capHeight(r)]);
const tEnd = M.HEAT.tEnd, TwEnd = M.temp(M.HEAT.cWater, tEnd), TeEnd = M.temp(M.HEAT.cEthanol, tEnd);
const qHeat = M.HEAT.P * tEnd;                                   // J delivered to each liquid
const maltose = M.polymerMass(2), hexa = M.polymerMass(M.POLY.n);
const fatG = M.STORE / M.ENERGY.fat, carbG = M.STORE / M.ENERGY.carb;
const CH = M.CHARGAFF;
const HB = M.HELIX.seq;
const elRow = el => M.CLASSES.map(C => `<td>${C.els.includes(el) ? (el === 'P' && C.key === 'lipid' ? '✓*' : '✓') : ''}</td>`).join('');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Kimia hidupan", sub: "molekul yang menggerakkannya",
    body: `
      <p class="lede">Benda hidup dibina daripada beberapa jenis atom, disusun menjadi beberapa jenis molekul besar, dan semuanya direndam dalam air.</p>
      <p>Rajah ini ialah air cecair. Setiap molekul terdiri daripada satu oksigen (merah) dan dua hidrogen (putih). Pautan biru ialah <b>ikatan hidrogen</b>: tarikan lemah antara hidrogen satu molekul dengan oksigen molekul yang seterusnya. Ikatan ini terbentuk dan terputus sentiasa apabila molekul berguling.</p>
      <p>Ikatan itu menjelaskan mengapa air melekat pada dirinya sendiri dan pada permukaan, dan mengapa air menentang perubahan suhu.</p>
      <p>Bab ini bermula dengan air, kemudian unsur kehidupan, kemudian tindak balas yang menggabungkan molekul kecil menjadi molekul besar. Bab ini berakhir dengan empat kelas makromolekul biologi: <b>karbohidrat</b>, <b>lipid</b>, <b>asid nukleik</b> dan <b>protein</b>. Dalam setiap satu, susunan dan bentuk bahagiannya menentukan fungsi molekul itu.</p>`,
    cam: { target: [ST.water, 0, 0], az: 14, el: 10, dist: 24 }, lit: null, look: {}, scene: 'water',
    fig: "Air cecair",
  },
  {
    kicker: '1.1', title: "Air bersifat berkutub", sub: "dan ikatan hidrogen mengikatnya bersama",
    body: `
      <p class="lede">Oksigen menarik elektron yang dikongsi dengan lebih kuat daripada hidrogen. Perkongsian yang tidak sama rata itu menjadikan air berkutub, dan kekutuban menghasilkan ikatan hidrogen.</p>
      <p>Setiap ikatan O–H dalam air ialah <b>ikatan kovalen</b>: atom berkongsi sepasang elektron. Oksigen lebih <b>keelektronegatifan</b> (${M.EN.O} pada skala Pauling, berbanding ${M.EN.H} bagi hidrogen), jadi elektron yang dikongsi lebih lama berada berhampiran oksigen. Ikatan ini ialah <b>ikatan kovalen berkutub</b>.</p>
      <p>Hasilnya ialah <b>cas negatif separa</b> (δ−) pada oksigen dan <b>cas positif separa</b> (δ+) pada setiap hidrogen. Molekul ini bengkok, pada ${M.WATER.HOH}°, jadi cas tidak saling membatalkan: air ialah <b>molekul berkutub</b>.</p>
      <p><b>Ikatan hidrogen</b> ialah tarikan antara hidrogen δ+ dengan atom δ− (oksigen atau nitrogen) bagi molekul lain, atau bahagian lain pada molekul besar yang sama. Ikatan ini jauh lebih lemah daripada ikatan kovalen. Setiap molekul air boleh membentuk ikatan hidrogen dengan sehingga empat jiran; dalam cecair, ikatan itu hanya bertahan sepecahan nanosaat, kemudian terbentuk semula.</p>
      <table class="data">
        <tr><th></th>${M.HYDRIDES.map(h => `<td>${h.f}</td>`).join('')}</tr>
        <tr><th>jisim molar (g/mol)</th>${M.HYDRIDES.map(h => `<td>${h.M}</td>`).join('')}</tr>
        <tr><th>takat didih (°C)</th>${M.HYDRIDES.map(h => `<td>${f1(h.bp)}</td>`).join('')}</tr>
      </table>
      <p>Molekul bersaiz serupa, takat didih sangat berbeza. Air mendidih ${f1(M.HYDRIDES[0].bp - M.HYDRIDES[3].bp)} °C lebih tinggi daripada metana kerana pendidihan mesti memutuskan ikatan hidrogennya. Ikatan hidrogen juga mengikat dua untai DNA bersama dan membantu protein berlipat.</p>`,
    cam: { target: [ST.water, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'hbonds', look: {}, scene: 'water',
    fig: "Ikatan hidrogen, terbentuk dan terputus",
  },
  {
    kicker: '1.1', title: "Kohesi dan adhesi", sub: "air menarik air, dan menarik permukaan",
    body: `
      <p class="lede">Ikatan hidrogen antara molekul air yang berjiran memberi air kohesi, adhesi dan tegangan permukaan.</p>
      <p><b>Kohesi</b> ialah air melekat pada air: ikatan hidrogen mengikat molekul bersama. <b>Adhesi</b> ialah air melekat pada permukaan berkutub atau bercas yang lain, seperti kaca atau dinding sel tumbuhan. <b>Tegangan permukaan</b> ialah kohesi pada permukaan: lapisan atas molekul ditarik ke dalam dan ke sisi, jadi permukaan bertindak seperti selaput yang diregangkan. Ia menampung pepanjang air.</p>
      <p>Dalam rajah, tiga tiub kaca berdiri dalam air. Adhesi menarik air naik pada kaca, melengkungkan permukaan (<b>meniskus</b>); kohesi menarik seluruh turus air naik di belakangnya. Semakin sempit tiub, semakin banyak dinding bagi setiap gram air, dan semakin tinggi air naik:</p>
      <table class="data">
        <tr><th>jejari tiub (mm)</th>${capRows.map(([r]) => `<td>${r}</td>`).join('')}</tr>
        <tr><th>ketinggian kenaikan (mm)</th>${capRows.map(([, h]) => `<td>${f1(h)}</td>`).join('')}</tr>
      </table>
      <p>Jika jejari dikurangkan separuh, ketinggian menjadi dua kali ganda. Kenaikan ini ialah <b>tindakan rerambut</b>.</p>
      <p><b>Dalam tumbuhan.</b> Air tersejat dari daun, dan turus air dalam xilem ditarik naik di belakangnya. Turus itu kekal bersatu melalui kohesi dan melekat pada dinding xilem melalui adhesi, jadi pokok boleh mengangkat air puluhan meter tanpa pam.</p>`,
    cam: { target: [ST.cap, 0.5, 0], az: 10, el: 8, dist: 27 }, lit: 'columns', look: {}, scene: 'cap',
    fig: "Kenaikan rerambut dalam tiga tiub",
  },
  {
    kicker: '1.1', title: "Air menyimpan haba", sub: "haba tentu tinggi, haba pengewapan tinggi",
    body: `
      <p class="lede">Haba mesti memutuskan ikatan hidrogen sebelum dapat mempercepatkan molekul air. Jadi air panas perlahan-lahan dan hanya tersejat dengan membawa pergi banyak haba.</p>
      <p><b>Muatan haba tentu</b> ialah tenaga yang diperlukan untuk menaikkan suhu 1 g suatu bahan sebanyak 1 °C. Muatan haba tentu air ialah ${M.HEAT.cWater} J/(g·°C), tinggi bagi cecair. Dalam rajah, pemanas ${M.HEAT.P} W yang sama dihidupkan selama ${tEnd} s di bawah ${M.HEAT.m} g air dan ${M.HEAT.m} g etanol, masing-masing bermula pada ${M.HEAT.T0} °C:</p>
      <table class="data">
        <tr><th></th><th>muatan haba tentu (J/(g·°C))</th><th>selepas ${tEnd} s (°C)</th></tr>
        <tr><td>air</td><td>${M.HEAT.cWater}</td><td>${f1(TwEnd)}</td></tr>
        <tr><td>etanol</td><td>${M.HEAT.cEthanol}</td><td>${f1(TeEnd)}</td></tr>
      </table>
      <p><b>Contoh penyelesaian.</b> Setiap cecair menerima ${M.HEAT.P} W × ${tEnd} s = ${qHeat} J. Bagi air, Δ<i>T</i> = <i>q</i>/(<i>mc</i>) = ${qHeat}/(${M.HEAT.m} × ${M.HEAT.cWater}) = ${f1(TwEnd - M.HEAT.T0)} °C. Haba yang sama menaikkan suhu etanol sebanyak ${f1(TeEnd - M.HEAT.T0)} °C.</p>
      <p>Muatan haba tentu yang tinggi membolehkan organisma, tasik atau pantai mengekalkan suhu yang stabil walaupun udara di sekelilingnya berubah-ubah: sebahagian daripada mengekalkan <b>homeostasis</b>.</p>
      <p><b>Haba pengewapan</b> ialah tenaga yang diperlukan untuk mengewapkan 1 g cecair. Haba pengewapan air ialah ${M.VAP.water37} kJ/g pada suhu badan (etanol, ${M.VAP.ethanol} kJ/g). Molekul yang terlepas membawa haba itu bersama: <b>penyejukan penyejatan</b>. Jika seseorang yang berjisim ${M.BODY.mass} kg menyejatkan ${M.BODY.sweat} g peluh, peluh itu membawa pergi ${M.BODY.sweat} × ${M.VAP.water37} = ${Math.round(M.sweatHeat)} kJ, cukup untuk menyejukkan badan kira-kira ${f1(M.sweatCool)} °C.</p>`,
    cam: { target: [ST.heat - 0.2, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'heatWater', look: {}, scene: 'heat',
    fig: "Haba yang sama, dua cecair",
  },
  {
    kicker: '1.2', title: "Unsur kehidupan", sub: "atom daripada persekitaran, dibina menjadi molekul baharu",
    body: `
      <p class="lede">Organisma membina molekulnya daripada atom yang diambil masuk. Karbon, hidrogen dan oksigen membentuk kebanyakan setiap molekul biologi; nitrogen, fosforus dan sulfur terdapat dalam sesetengah kelas dan tidak dalam yang lain.</p>
      <table class="data">
        <tr><th></th>${M.CLASSES.map(C => `<th>${C.name.toLowerCase()}</th>`).join('')}</tr>
        ${M.ELEMS.map(el => `<tr><td>${el}</td>${elRow(el)}</tr>`).join('')}
      </table>
      <p>* Fosforus terdapat dalam <b>fosfolipid</b>, lipid membran (yang kepalanya selalunya membawa nitrogen juga); lemak dan steroid hanya terdiri daripada C, H dan O.</p>
      <ul>
        <li><b>Nitrogen</b> terdapat dalam protein (setiap asid amino mempunyai kumpulan amina) dan dalam asid nukleik (setiap bes).</li>
        <li><b>Fosforus</b> terdapat dalam asid nukleik (fosfat pada setiap nukleotida) dan fosfolipid. Protein dan karbohidrat tidak mempunyainya.</li>
        <li><b>Sulfur</b> terdapat dalam protein (dalam kumpulan R bagi dua asid amino) tetapi tidak dalam asid nukleik.</li>
      </ul>
      <p>Perbezaan itu ialah satu alat. Perunut sulfur radioaktif melabelkan protein sel dan bukan DNAnya; fosforus radioaktif melabelkan DNA dan RNAnya dan bukan proteinnya.</p>
      <p>Atom datang daripada persekitaran: tumbuhan mengambil karbon daripada CO<sub>2</sub>, hidrogen dan oksigen daripada air, serta nitrogen, fosforus dan sulfur daripada ion dalam tanah. Haiwan mengambilnya sebagai makanan. Mengikut jisim, manusia terdiri daripada ${M.BODY_PCT.slice(0, 4).map(([e, p]) => `${p}% ${e}`).join(', ')}.</p>`,
    cam: { target: [ST.elem, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'build', look: {}, scene: 'elem',
    fig: "Unsur bagi setiap kelas",
  },
  {
    kicker: '1.3', title: "Membina dan memecahkan polimer", sub: "sintesis dehidrasi dan hidrolisis",
    body: `
      <p class="lede">Molekul biologi besar ialah <b>polimer</b>: rantai subunit kecil, iaitu <b>monomer</b>, yang disambungkan oleh ikatan kovalen. Setiap ikatan dibentuk dengan menyingkirkan satu molekul air dan diputuskan dengan menambahkan satu semula.</p>
      <p><b>Sintesis dehidrasi.</b> Satu kumpulan hidroksil (–OH) disingkirkan daripada satu monomer dan satu hidrogen daripada monomer yang lain. Kedua-dua monomer terikat secara kovalen, dan OH serta H pergi bersama sebagai satu ${H2O}. Menyambung banyak monomer dengan cara ini ialah <b>pempolimeran</b>.</p>
      <p><b>Hidrolisis</b> (“pemecahan air”) ialah tindak balas songsang. Air ditambah merentasi ikatan antara dua monomer: H pergi ke satu monomer, OH ke yang lain, dan ikatan kovalen terputus. Penghadaman ialah hidrolisis.</p>
      <p>Rajah menjalankan filem yang sama ke hadapan (air keluar) dan ke belakang (air masuk). Rantai <i>n</i> monomer mempunyai <i>n</i> − 1 ikatan, jadi ia membebaskan <i>n</i> − 1 molekul air semasa terbentuk, dan menyerap <i>n</i> − 1 untuk terurai.</p>
      <p><b>Contoh penyelesaian.</b> Glukosa mempunyai jisim molar ${M.MASS.glucose} g/mol; air, ${M.MASS.water}. Dua glukosa bercantum: 2 × ${M.MASS.glucose} − ${M.MASS.water} = ${f2(maltose)} g/mol. Rantai ${M.POLY.n} dalam rajah: ${M.POLY.n} × ${M.MASS.glucose} − ${M.POLY.n - 1} × ${M.MASS.water} = ${f2(hexa)} g/mol.</p>
      <p>Sel menggunakan enzim untuk mempercepatkan kedua-dua tindak balas. Membina polimer memerlukan tenaga; hidrolisis membebaskannya.</p>`,
    cam: { target: [ST.poly, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'released', look: {}, scene: 'poly',
    fig: "Air keluar, air masuk",
  },
  {
    kicker: '1.4', title: "Karbohidrat", sub: "gula, dan rantai gula",
    body: `
      <p class="lede"><b>Monosakarida</b>, gula ringkas seperti glukosa dan fruktosa, ialah monomer karbohidrat. Ikatan kovalen menyambungkannya menjadi <b>polisakarida</b>, karbohidrat kompleks yang boleh berbentuk linear atau bercabang.</p>
      <p>Dua monosakarida membentuk satu <b>disakarida</b> (sukrosa, laktosa, maltosa); ratusan hingga ribuan membentuk polisakarida. Karbohidrat hanya terdiri daripada C, H dan O.</p>
      <p>Bentuk mengikut fungsi:</p>
      <table class="data">
        <tr><th>polisakarida</th><th>bentuk</th><th>fungsi</th></tr>
        <tr><td>selulosa</td><td>linear</td><td>dinding sel tumbuhan: rantai terletak bersebelahan, diikat oleh ikatan hidrogen menjadi gentian yang kuat</td></tr>
        <tr><td>kanji</td><td>linear dan bercabang</td><td>simpanan tenaga dalam tumbuhan</td></tr>
        <tr><td>glikogen</td><td>sangat bercabang</td><td>simpanan tenaga dalam haiwan (hati, otot)</td></tr>
        <tr><td>kitin</td><td>linear</td><td>dinding sel kulat, rangka luar serangga</td></tr>
      </table>
      <p>Dalam rajah, kedua-dua rantai menambah satu gula pada setiap hujung yang memanjang bagi setiap langkah. Rantai linear mempunyai satu hujung. Rantai bercabang mempunyai hujung pada setiap cabang, jadi dalam masa yang sama ia memperoleh lebih banyak gula, dan enzim boleh menanggalkannya secepat itu. Itulah sebabnya glikogen, yang sangat bercabang, ialah simpanan yang digunakan haiwan dengan segera.</p>
      <p>Malah perubahan kecil dalam cara monomer disambungkan mengubah molekul itu: manusia mencerna kanji, tetapi tiada enzim manusia yang menghidrolisis selulosa.</p>`,
    cam: { target: [ST.carb - 0.1, -0.3, 0], az: 0, el: 5, dist: 29 }, lit: 'branched', look: {}, scene: 'carb',
    fig: "Satu hujung, atau banyak",
  },
  {
    kicker: '1.5', title: "Lemak tepu dan tak tepu", sub: "bagaimana kekusutan pada ekor mencairkan lemak",
    body: `
      <p class="lede"><b>Lipid</b> kebanyakannya molekul tak berkutub dan <b>hidrofobik</b>: ia tidak bercampur dengan air. Fungsi lipid bergantung pada cara bahagiannya disusun.</p>
      <p>Banyak lipid dibina daripada <b>asid lemak</b>: rantai hidrokarbon panjang dengan kumpulan karboksil pada satu hujung. Lemak (<b>trigliserida</b>) ialah tiga asid lemak yang bercantum dengan gliserol melalui sintesis dehidrasi.</p>
      <p>Asid lemak <b>tepu</b> hanya mempunyai ikatan tunggal antara karbonnya: ia memegang hidrogen sebanyak mungkin, dan rantainya lurus. Asid lemak <b>tak tepu</b> mempunyai sekurang-kurangnya satu ikatan ganda dua karbon–karbon, yang menyebabkan rantai berkekusut. Semakin banyak ikatan ganda dua, semakin tak tepu asid itu.</p>
      <p>Rantai lurus tersusun padat dan saling menarik di sepanjang rantai, jadi lemak tepu pepejal pada suhu bilik (mentega, lemak babi). Rantai berkekusut tidak dapat tersusun padat, jadi lemak tak tepu berbentuk cecair (minyak zaitun). Empat asid lemak 18 karbon:</p>
      <table class="data">
        <tr><th>asid lemak</th><th>ikatan C=C</th><th>takat lebur (°C)</th></tr>
        ${M.FATTY.map(F => `<tr><td>${F.name}</td><td>${F.db}</td><td>${f1(F.mp)}</td></tr>`).join('')}
      </table>
      <p>Semakin tak tepu sesuatu lipid, semakin cecair ia pada suhu tertentu. Membran yang kaya dengan ekor tak tepu kekal cecair dalam sejuk.</p>`,
    cam: { target: [ST.fat + 1.2, 0.5, 0], az: 0, el: 5, dist: 34 }, lit: 'double', look: {}, scene: 'fat',
    fig: "Ekor lurus tersusun padat; ekor berkekusut tidak",
  },
  {
    kicker: '1.5', title: "Fungsi lipid", sub: "menyimpan tenaga, memberi isyarat dan membina membran",
    body: `
      <p class="lede">Lemak, steroid dan fosfolipid semuanya lipid, dan setiap satu mempunyai fungsi yang berbeza.</p>
      <p><b>Lemak</b> menyimpan tenaga dan menyokong fungsi sel; di bawah kulit mamalia, lemak juga menebat haba. Satu gram lemak menghasilkan kira-kira ${M.ENERGY.fat} kJ, lebih daripada dua kali ganda ${M.ENERGY.carb} kJ bagi satu gram karbohidrat. Untuk menyimpan ${M.STORE} kJ, diperlukan ${Math.round(fatG)} g lemak tetapi ${Math.round(carbG)} g karbohidrat.</p>
      <p><b>Steroid</b> ialah lipid yang dibina daripada empat gelang karbon yang bercantum. Banyak antaranya hormon (testosteron, estrogen, kortisol) yang mengawal pertumbuhan dan perkembangan, metabolisme tenaga dan homeostasis.</p>
      <p><b>Kolesterol</b> ialah steroid yang terletak di celah ekor membran sel haiwan (biru dalam rajah) dan memberikannya kestabilan struktur.</p>
      <p><b>Fosfolipid</b> mempunyai dua ekor asid lemak dan satu kepala yang membawa kumpulan fosfat. Kepala itu berkutub, <b>hidrofilik</b>; ekornya tak berkutub, hidrofobik. Molekul yang mempunyai kedua-dua jenis hujung ialah <b>amfipatik</b>.</p>
      <p>Dalam air, fosfolipid berkumpul menjadi <b>dwilapisan lipid</b>: dua lembaran, kepala menghadap air pada kedua-dua belah, ekor tersembunyi di tengah. Membran plasma setiap sel, dan membran organelnya, ialah dwilapisan seperti ini. Molekul tak berkutub yang kecil boleh menyelinap melalui bahagian dalamnya; ion dan molekul berkutub yang besar tidak boleh.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 8, el: 6, dist: 31 }, lit: 'heads', look: {}, scene: 'bilayer',
    fig: "Dwilapisan fosfolipid",
  },
  {
    kicker: '1.6', title: "Asid nukleik", sub: "satu untai nukleotida, dengan dua hujung yang berbeza",
    body: `
      <p class="lede">DNA dan RNA menyimpan maklumat biologi sebagai jujukan monomer yang dipanggil <b>nukleotida</b>.</p>
      <p>Setiap nukleotida mempunyai tiga bahagian:</p>
      <ul>
        <li><b>gula</b> lima karbon: <b>deoksiribosa</b> dalam DNA, <b>ribosa</b> dalam RNA;</li>
        <li>kumpulan <b>fosfat</b>;</li>
        <li><b>bes bernitrogen</b>: adenina (A), guanina (G), sitosina (C) dan timina (T) dalam DNA atau urasil (U) dalam RNA.</li>
      </ul>
      <p>Ikatan kovalen menghubungkan fosfat satu nukleotida dengan gula nukleotida seterusnya, lalu membentuk <b>tulang belakang gula–fosfat</b> dengan bes yang menonjol keluar. Susunan bes sepanjang tulang belakang itulah maklumatnya.</p>
      <p>Untai mempunyai arah. Karbon pada gulanya dinomborkan, dan kedua-dua hujungnya berbeza: <b>hujung 5′</b> (“lima perdana”) mempunyai fosfat bebas pada karbon 5′ gula; <b>hujung 3′</b> mempunyai hidroksil bebas pada karbon 3′ gula.</p>
      <p>Apabila asid nukleik dibina, setiap nukleotida baharu disambungkan pada <b>hujung 3′</b> untai yang memanjang, seperti dalam rajah. Jadi untai sentiasa memanjang 5′ → 3′, dan jujukan ditulis dalam arah itu: 5′-${M.STRAND.seq}-3′.</p>`,
    cam: { target: [ST.strand - 0.4, 0, 0], az: 10, el: 5, dist: 26 }, lit: 'incoming', look: {}, scene: 'strand',
    fig: "Suatu untai memanjang pada hujung 3′nya",
  },
  {
    kicker: '1.6', title: "Heliks berganda", sub: "untai antiselari, bes berpasangan",
    body: `
      <p class="lede">DNA ialah dua untai yang berpilin menjadi <b>heliks berganda</b>, berjalan dalam arah bertentangan dan dipegang bersama oleh ikatan hidrogen antara bes-besnya.</p>
      <p>Untai-untai ini <b>antiselari</b>: satu berjalan 5′ → 3′ ke atas heliks, satu lagi 5′ → 3′ ke bawah. Tulang belakang gula–fosfat berada di luar; bes berpasangan di tengah.</p>
      <p>Pemasangan bersifat khusus. <b>Adenina berpasangan dengan timina</b> (A–T), melalui dua ikatan hidrogen; <b>guanina berpasangan dengan sitosina</b> (G–C), melalui tiga. Maka setiap untai menentukan jujukan untai yang lain: keduanya <b>saling melengkapi</b>. Dalam RNA, adenina berpasangan dengan urasil (A–U).</p>
      <p>Oleh sebab A sentiasa berpasangan dengan T dan G dengan C, DNA untai berganda mempunyai A sebanyak T dan G sebanyak C. Chargaff mengukur DNA manusia:</p>
      <table class="data">
        <tr><th>bes</th><td>A</td><td>T</td><td>G</td><td>C</td></tr>
        <tr><th>mol %</th><td>${CH.A}</td><td>${CH.T}</td><td>${CH.G}</td><td>${CH.C}</td></tr>
      </table>
      <p><b>Contoh penyelesaian.</b> Jika sampel DNA mengandungi 30% A, ia juga mengandungi 30% T; baki 40% ialah G dan C dalam bahagian yang sama, iaitu 20% setiap satu.</p>
      <p>${HB.length} pasangan dalam rajah, ${HB}, ialah ${f1(M.gcPercent(HB))}% G–C, dipegang oleh ${M.hbTotal(HB)} ikatan hidrogen. Lebih banyak pasangan G–C bermakna lebih banyak ikatan hidrogen, dan suhu yang lebih tinggi diperlukan untuk memisahkan untai.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>gula</td><td>deoksiribosa</td><td>ribosa</td></tr>
        <tr><td>bes</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>untai</td><td>biasanya dua</td><td>biasanya satu</td></tr>
      </table>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 23 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "Heliks berganda",
  },
  {
    kicker: '1.7', title: "Protein: rantai asid amino", sub: "ikatan peptida dan kumpulan R",
    body: `
      <p class="lede">Protein ialah satu atau lebih rantai linear <b>asid amino</b>, yang disambung oleh <b>ikatan peptida</b> kovalen. Satu rantai ialah <b>polipeptida</b>.</p>
      <p>Setiap asid amino mempunyai karbon pusat yang terikat kepada empat perkara: hidrogen, <b>kumpulan amina</b> (–NH<sub>2</sub>), <b>kumpulan karboksil</b> (–COOH) dan <b>kumpulan R</b> (rantai sisi) yang berubah-ubah. Dua puluh asid amino itu berbeza hanya pada kumpulan R.</p>
      <p>Ikatan peptida terbentuk melalui sintesis dehidrasi antara karboksil satu asid amino dengan amina asid amino seterusnya, sambil membebaskan satu ${H2O}. Rantai ini mempunyai <b>hujung-N</b> (amina bebas) dan <b>hujung-C</b> (karboksil bebas), dan memanjang pada hujung-C, seperti dalam rajah.</p>
      <p>Kumpulan R terbahagi kepada tiga jenis mengikut sifat kimia:</p>
      <table class="data">
        <tr><th>Kumpulan R</th><th>kelakuan dalam air</th></tr>
        <tr><td>tak berkutub (kelabu)</td><td>hidrofobik: berkelompok menjauhi air</td></tr>
        <tr><td>berkutub (biru)</td><td>hidrofilik: membentuk ikatan hidrogen dengan air</td></tr>
        <tr><td>bercas, ion (merah)</td><td>hidrofilik: menarik cas bertentangan</td></tr>
      </table>
      <p>Cara kumpulan R berinteraksi menentukan bentuk, dan seterusnya fungsi, setiap kawasan protein.</p>
      <p><b>Contoh penyelesaian.</b> Polipeptida yang mempunyai 300 asid amino mempunyai 299 ikatan peptida; dengan baki kira-kira ${M.RESIDUE.avg} dalton secara purata, jisimnya kira-kira 300 × ${M.RESIDUE.avg} = ${300 * M.RESIDUE.avg / 1000} kDa.</p>`,
    cam: { target: [ST.peptide + 0.4, -0.2, 0], az: 0, el: 5, dist: 31 }, lit: 'rgroups', look: {}, scene: 'peptide',
    fig: "Suatu polipeptida memanjang",
  },
  {
    kicker: '1.7', title: "Empat aras struktur protein", sub: "primer, sekunder, tertier, kuaternari",
    body: `
      <p class="lede">Jujukan asid amino menentukan bagaimana rantai berlipat, dan bentuk terlipat itu menentukan fungsi protein.</p>
      <p><b>Struktur primer</b> ialah jujukan asid amino, dipegang oleh ikatan peptida. Ia menentukan semua aras di atasnya.</p>
      <p><b>Struktur sekunder</b> ialah lipatan setempat, dipegang oleh ikatan hidrogen antara atom <b>tulang belakang</b> (bukan kumpulan R): gelungan yang dipanggil <b>heliks α</b> dan <b>helaian berlipat β</b>.</p>
      <p><b>Struktur tertier</b> ialah bentuk tiga dimensi seluruh rantai, dipegang oleh interaksi antara kumpulan R: ikatan hidrogen, <b>interaksi hidrofobik</b> (kumpulan R tak berkutub berkelompok di dalam, menjauhi air), ikatan ion antara kumpulan R bercas, dan <b>titian disulfida</b> kovalen antara dua sisteina (merah dalam rajah).</p>
      <p><b>Struktur kuaternari</b> ialah susunan dua atau lebih polipeptida dalam satu protein. Hemoglobin mempunyai empat: dua rantai α yang masing-masing ${M.HEMOGLOBIN.alpha} asid amino dan dua rantai β yang masing-masing ${M.HEMOGLOBIN.beta}.</p>
      <p>Keempat-empat aras bersama-sama memberi protein fungsinya. Haba, pH melampau atau sesetengah bahan kimia memutuskan ikatan lemah pada aras yang lebih tinggi, dan protein terbuka lipatan serta berhenti berfungsi: ia <b>ternyahasli</b>. Ikatan peptida struktur primer kekal.</p>
      <p>Ubah satu asid amino dan lipatan boleh berubah. Dalam hemoglobin sel sabit, satu kumpulan R bercas digantikan dengan yang tak berkutub, dan protein melekat pada jirannya.</p>`,
    cam: { target: [ST.fold, 0.2, 0], az: 12, el: 8, dist: 30 }, lit: 'chainA', look: {}, scene: 'fold',
    fig: "Suatu protein berlipat, kemudian ternyahasli",
  },
];

const W = M.WATER;
export const PLATES = {
  waters: { text: "Air cecair: molekul berlanggar dan berguling, masing-masing terikat hidrogen dengan sebahagian jirannya pada bila-bila masa.", facts: () => [["Jarak O–O", `kira-kira ${W.OO} Å`], ["Ikatan H bagi setiap molekul", "sehingga 4"]] },
  water: { text: "Satu molekul air. Dua ikatan kovalen berkutub O–H, membengkok pada 104.5°. Oksigen menarik elektron yang dikongsi ke arahnya, jadi ia membawa cas negatif separa dan setiap hidrogen membawa cas positif separa.", facts: () => [["Ikatan O–H", `${W.OH} Å`], ["Sudut H–O–H", `${W.HOH}°`], ["keelektronegatifan O, H", `${M.EN.O}, ${M.EN.H}`]] },
  hbonds: { text: "Ikatan hidrogen: setiap satu menghubungkan hidrogen δ+ satu molekul dengan oksigen δ− molekul lain. Lemah dan tidak kekal lama, tetapi jumlahnya begitu banyak sehingga bersama-sama ia mengikat air cecair.", facts: () => [["dalam paparan sekarang", `${LIVE.hb}`], ["dilukis apabila H···O kurang daripada", `${W.hbMax} Å`]] },
  dish: { text: "Takungan. Air dalam setiap tiub bersambung dengannya.", facts: () => [] },
  tubes: { text: "Kaca bersifat berkutub, jadi air melekat padanya. Semakin sempit tiub, semakin banyak kaca bagi setiap gram air di dalamnya.", facts: () => M.CAP.radii.map(r => [`jejari ${r} mm`, `naik ${f1(M.capHeight(r))} mm`]) },
  columns: { text: "Adhesi menarik air naik di sepanjang kaca pada tepi; kohesi menarik baki turus air naik mengikutinya, sehingga berat turus mengimbangi tarikan.", facts: s => M.CAP.radii.map(r => [`r = ${r} mm`, `${f1(M.capHeight(r) * M.capRise(s.c))} mm`]) },
  heatWater: { text: "Air: 4.18 joule menaikkan suhu satu gram sebanyak 1 °C. Banyak haba digunakan untuk memutuskan ikatan hidrogen dan bukan untuk melajukan molekul, jadi suhu naik perlahan.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ["haba masuk", `${Math.round(M.HEAT.P * t)} J`], ['temperature', `${f1(M.temp(M.HEAT.cWater, t))} °C`]]; } },
  heatEthanol: { text: "Etanol: kurang ikatan hidrogen bagi setiap molekul, haba tentu lebih rendah. Haba yang sama memanaskannya kira-kira 1.7 kali lebih banyak.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['temperature', `${f1(M.temp(M.HEAT.cEthanol, t))} °C`]]; } },
  tiles: { text: "Enam unsur yang membentuk kebanyakan jisim benda hidup. Setiap satu datang daripada persekitaran: karbon daripada CO₂, nitrogen, fosforus dan sulfur daripada ion dalam tanah atau air, atau daripada makanan.", facts: () => M.BODY_PCT.map(([e, p]) => [`${e}, % jisim badan`, `${p}`]) },
  build: { text: "Setiap kelas makromolekul menggunakan set unsurnya sendiri. Perhatikan jubin yang menghantar atom: P hanya untuk asid nukleik dan fosfolipid, S hanya untuk protein.", facts: s => { const C = M.CLASSES[M.elemClass(s.c)]; return [["sedang dibina", C.name.toLowerCase()], ['elements', C.els.join(', ') + (C.note ? ` (${C.note})` : '')]]; } },
  monomers: { text: "Monomer: subunit yang membina polimer. Setiap satu di sini mempunyai –OH pada satu hujung dan –H pada oksigen di hujung yang lain.", facts: s => [["dalam rantai", `${M.polyJoined(s.c) + 1}`]] },
  released: { text: "Air. Sintesis dehidrasi mengambil OH daripada satu monomer dan H daripada monomer seterusnya: satu air bagi setiap ikatan yang dibentuk. Hidrolisis menggunakan satu air bagi setiap ikatan yang diputuskan.", facts: s => [['reaction', M.polyBuilding(s.c) ? "sintesis dehidrasi" : 'hydrolysis'], ['bonds', `${M.polyJoined(s.c)}`], ["air yang dibebaskan setakat ini", `${M.polyJoined(s.c)}`]] },
  links: { text: "Ikatan kovalen antara monomer, setiap satu melalui oksigen. Dibentuk dengan membuang air, diputuskan dengan menambah air.", facts: s => [['bonds', `${M.polyJoined(s.c)}`]] },
  linear: { text: "Polisakarida linear, seperti selulosa. Satu hujung yang memanjang: satu gula ditambah setiap langkah.", facts: () => [['sugars', `${LIVE.lin}`], ['ends', '1']] },
  branched: { text: "Polisakarida bercabang, seperti glikogen. Setiap cabang mempunyai hujung, dan setiap hujung boleh mendapat atau kehilangan satu gula serta-merta.", facts: () => [['sugars', `${LIVE.br}`], ['ends', `${LIVE.ends}`]] },
  saturated: { text: "Asid lemak tepu: ikatan tunggal sahaja, rantai lurus. Ia tersusun padat, jadi lemak yang dibuat daripadanya pepejal pada suhu bilik.", facts: () => [["Ikatan C=C", '0'], ["asid stearik cair pada", `${M.FATTY[0].mp} °C`]] },
  unsaturated: { text: "Asid lemak tak tepu: setiap satu mempunyai ikatan ganda dua yang mengekusutkan rantai. Ia tidak dapat tersusun padat, jadi lemak kekal cecair.", facts: () => [["Ikatan C=C", "1 setiap satu"], ["asid oleik cair pada", `${M.FATTY[1].mp} °C`]] },
  double: { text: "Ikatan ganda dua karbon–karbon cis. Ia tidak boleh berputar, jadi rantai kekal bengkok di situ.", facts: () => [["lengkok (dilukis)", `${M.KINK}°`]] },
  heads: { text: "Kepala membawa kumpulan fosfat dan berkutub, jadi ia menghadap air pada kedua-dua belah membran.", facts: () => [["bagi setiap fosfolipid", "satu kepala, dua ekor"]] },
  tails: { text: "Dua ekor asid lemak bagi setiap fosfolipid, tak berkutub. Tersembunyi daripada air di tengah dwilapisan. Ekor tak tepu yang berkekusut memastikan membran kekal cair.", facts: () => [] },
  chol: { text: "Kolesterol, sejenis steroid. Hidroksilnya yang kecil terletak di antara kepala; cincinnya yang tegar di antara ekor, menstabilkan membran sel haiwan.", facts: () => [] },
  bwater: { text: "Air pada kedua-dua belah: sitoplasma di dalam dan cecair di luar sel.", facts: () => [] },
  phosphates: { text: "Fosfat menghubungkan gula dengan gula: karbon 3′ satu gula dengan karbon 5′ gula seterusnya. Bersama-sama gula, ia membentuk tulang belakang.", facts: s => [["nukleotida ditambah", `${M.strandCycle(s.c)}`]] },
  sugars: { text: "Deoksiribosa, gula lima karbon. Karbon 5′nya membawa fosfat; karbon 3′nya membawa hidroksil yang disambung oleh nukleotida seterusnya.", facts: () => [["dalam RNA", 'ribose']] },
  bases: { text: "Bes membawa maklumat: jujukan sepanjang untai.", facts: () => [["jujukan (berulang)", `5′-${M.STRAND.seq}-3′`]] },
  incoming: { text: "Nukleotida seterusnya. Ia disambung pada hidroksil 3′ bebas di bahagian atas untai, jadi untai memanjang 5′ → 3′.", facts: s => [["bes seterusnya", M.STRAND.seq[(M.strandCycle(s.c) + 1) % 8]]] },
  strand1: { text: "Satu untai: rangka gula–fosfat dengan bes menghala ke dalam, bergerak 5′ → 3′ ke atas heliks.", facts: () => [['sequence', `5′-${HB}-3′`]] },
  strand2: { text: "Untai satu lagi, pelengkap dan antiselari: 5′ → 3′ ke bawah heliks.", facts: () => [['sequence', `5′-${[...HB].reverse().map(b => M.PAIR[b]).join('')}-3′`]] },
  pairs: { text: "Pasangan bes: A dengan T melalui dua ikatan hidrogen (manik putih), G dengan C melalui tiga.", facts: () => [["pasangan bes", `${HB.length}`], ['G–C', `${f1(M.gcPercent(HB))}%`], ["ikatan hidrogen", `${M.hbTotal(HB)}`], ["setiap pusingan", `${M.HELIX.perTurn} bp`]] },
  backbone: { text: "Rangka ini berulang: nitrogen amina, karbon pusat, karbon karboksil. Ikatan peptida (merah) menyambungkan karbon karboksil satu asid amino kepada nitrogen asid amino seterusnya.", facts: s => [["asid amino ditambah", `${M.peptideCycle(s.c)}`]] },
  rgroups: { text: "Kumpulan R, satu bagi setiap asid amino: yang menjadikan kedua-dua puluh asid amino berbeza. Kelabu tak berkutub, biru berkutub, merah bercas.", facts: () => Object.entries(M.RCLASS).map(([k, v]) => [{ N: 'grey', P: 'blue', C: 'red' }[k], v]) },
  pwater: { text: "Setiap ikatan peptida terbentuk melalui sintesis dehidrasi: satu molekul air bagi setiap ikatan.", facts: () => [] },
  incomingAA: { text: "Asid amino seterusnya. Aminanya bercantum dengan karboksil pada hujung-C rantai.", facts: () => [] },
  chainA: { text: "Satu polipeptida. Jujukannya ialah struktur primer; ia berlingkar dan berlipat (sekunder), berlipat menjadi satu bentuk (tertier), dan di sini berpasangan dengan rantai kedua (kuaterner).", facts: s => [['now', M.FOLD.names[M.foldStage(s.c)]], ["asid amino", `${M.FOLD.n}`]] },
  chainB: { text: "Polipeptida kedua. Dua rantai atau lebih dalam satu protein ialah struktur kuaternernya.", facts: () => [] },
  hbonds2: { text: "Ikatan hidrogen antara atom rangka: setiap asid amino keempat dalam heliks, dan merentasi dua untai kepingan. Ikatan ini membentuk struktur sekunder.", facts: () => [] },
  disulfide: { text: "Jambatan disulfida: ikatan kovalen antara atom sulfur dua kumpulan R sisteina, satu jenis ikatan yang mengekalkan struktur tertier.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/biochem.mjs
