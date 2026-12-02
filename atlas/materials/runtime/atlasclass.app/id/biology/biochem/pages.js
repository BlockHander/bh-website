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
    kicker: "Bab 1", title: "Kimia kehidupan", sub: "molekul-molekul yang menjalankannya",
    body: `
      <p class="lede">Makhluk hidup tersusun dari beberapa jenis atom, yang tertata menjadi beberapa jenis molekul besar, semuanya berada dalam air.</p>
      <p>Gambar ini menunjukkan air cair. Setiap molekul terdiri dari satu oksigen (merah) dan dua hidrogen (putih). Garis biru adalah <b>ikatan hidrogen</b>: tarikan lemah antara hidrogen satu molekul dan oksigen molekul di sebelahnya. Ikatan ini terus terbentuk dan putus saat molekul-molekul bergerak.</p>
      <p>Ikatan itulah yang menjelaskan mengapa air melekat pada dirinya sendiri dan pada permukaan lain, dan mengapa air tahan terhadap perubahan suhu.</p>
      <p>Bab ini dimulai dengan air, lalu unsur-unsur kehidupan, kemudian reaksi yang menggabungkan molekul kecil menjadi molekul besar. Bab ini ditutup dengan empat golongan makromolekul biologis: <b>karbohidrat</b>, <b>lipid</b>, <b>asam nukleat</b>, dan <b>protein</b>. Pada masing-masing, urutan dan bentuk bagian-bagiannya menentukan fungsi molekul.</p>`,
    cam: { target: [ST.water, 0, 0], az: 14, el: 10, dist: 24 }, lit: null, look: {}, scene: 'water',
    fig: "Air cair",
  },
  {
    kicker: '1.1', title: "Air bersifat polar", sub: "dan ikatan hidrogen menyatukannya",
    body: `
      <p class="lede">Oksigen menarik elektron yang digunakan bersama lebih kuat daripada hidrogen. Pembagian yang tidak merata itu membuat air bersifat polar, dan kepolaran menghasilkan ikatan hidrogen.</p>
      <p>Setiap ikatan O–H dalam air adalah <b>ikatan kovalen</b>: atom-atom berbagi sepasang elektron. Oksigen lebih <b>elektronegatif</b> (${M.EN.O} pada skala Pauling, dibandingkan ${M.EN.H} untuk hidrogen), sehingga elektron yang dipakai bersama lebih lama berada di dekat oksigen. Ikatan ini disebut <b>ikatan kovalen polar</b>.</p>
      <p>Hasilnya adalah <b>muatan parsial negatif</b> (δ−) pada oksigen dan <b>muatan parsial positif</b> (δ+) pada setiap hidrogen. Molekulnya membengkok, dengan sudut ${M.WATER.HOH}°, sehingga muatan-muatan itu tidak saling meniadakan: air adalah <b>molekul polar</b>.</p>
      <p><b>Ikatan hidrogen</b> adalah tarikan antara hidrogen δ+ dan atom δ− (oksigen atau nitrogen) dari molekul lain, atau dari bagian lain pada molekul besar yang sama. Ikatan ini jauh lebih lemah daripada ikatan kovalen. Setiap molekul air dapat membentuk ikatan hidrogen dengan hingga empat tetangga; dalam cairan, ikatan hanya bertahan sepersekian nanodetik, lalu terbentuk lagi.</p>
      <table class="data">
        <tr><th></th>${M.HYDRIDES.map(h => `<td>${h.f}</td>`).join('')}</tr>
        <tr><th>massa molar (g/mol)</th>${M.HYDRIDES.map(h => `<td>${h.M}</td>`).join('')}</tr>
        <tr><th>titik didih (°C)</th>${M.HYDRIDES.map(h => `<td>${f1(h.bp)}</td>`).join('')}</tr>
      </table>
      <p>Molekul berukuran mirip, titik didih sangat berbeda. Air mendidih ${f1(M.HYDRIDES[0].bp - M.HYDRIDES[3].bp)} °C lebih tinggi daripada metana karena proses mendidih harus memutus ikatan hidrogennya. Ikatan hidrogen juga menyatukan dua untai DNA dan membantu pelipatan protein.</p>`,
    cam: { target: [ST.water, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'hbonds', look: {}, scene: 'water',
    fig: "Ikatan hidrogen, terbentuk dan putus",
  },
  {
    kicker: '1.1', title: "Kohesi dan adhesi", sub: "air menarik air, dan menarik permukaan",
    body: `
      <p class="lede">Ikatan hidrogen antarmolekul air yang bertetangga memberi air sifat kohesi, adhesi, dan tegangan permukaan.</p>
      <p><b>Kohesi</b> adalah air yang menempel pada air: ikatan hidrogen menyatukan molekul-molekulnya. <b>Adhesi</b> adalah air yang menempel pada permukaan polar atau bermuatan lain, seperti kaca atau dinding sel tumbuhan. <b>Tegangan permukaan</b> adalah kohesi pada permukaan: lapisan molekul paling atas ditarik ke dalam dan ke samping, sehingga permukaan bekerja seperti selaput yang teregang. Itulah yang menopang seekor pemukul air (water strider).</p>
      <p>Pada gambar, tiga tabung kaca berdiri di dalam air. Adhesi menarik air naik pada kaca dan melengkungkan permukaannya (<b>meniskus</b>); kohesi menarik sisa kolom air naik di belakangnya. Semakin sempit tabung, semakin banyak dinding untuk setiap gram air, dan semakin tinggi air naik:</p>
      <table class="data">
        <tr><th>jari-jari tabung (mm)</th>${capRows.map(([r]) => `<td>${r}</td>`).join('')}</tr>
        <tr><th>tinggi kenaikan (mm)</th>${capRows.map(([, h]) => `<td>${f1(h)}</td>`).join('')}</tr>
      </table>
      <p>Jika jari-jari dibagi dua, tingginya menjadi dua kali lipat. Kenaikan ini disebut <b>aksi kapiler</b>.</p>
      <p><b>Pada tumbuhan.</b> Air menguap dari daun, dan kolom air di xilem tertarik naik di belakangnya. Kolom itu tetap utuh karena kohesi dan melekat pada dinding xilem karena adhesi, sehingga pohon dapat mengangkat air puluhan meter tanpa pompa.</p>`,
    cam: { target: [ST.cap, 0.5, 0], az: 10, el: 8, dist: 27 }, lit: 'columns', look: {}, scene: 'cap',
    fig: "Kenaikan kapiler pada tiga tabung",
  },
  {
    kicker: '1.1', title: "Air menyimpan kalor", sub: "kalor jenis tinggi, kalor penguapan tinggi",
    body: `
      <p class="lede">Kalor harus memutus ikatan hidrogen sebelum dapat mempercepat gerak molekul air. Karena itu air menghangat dengan lambat dan menguap hanya dengan membawa pergi banyak kalor.</p>
      <p><b>Kalor jenis</b> adalah energi yang diperlukan untuk menaikkan suhu 1 g zat sebesar 1 °C. Kalor jenis air adalah ${M.HEAT.cWater} J/(g·°C), tinggi untuk suatu cairan. Pada gambar, pemanas ${M.HEAT.P} W yang sama dinyalakan selama ${tEnd} s di bawah ${M.HEAT.m} g air dan ${M.HEAT.m} g etanol, masing-masing dimulai dari ${M.HEAT.T0} °C:</p>
      <table class="data">
        <tr><th></th><th>kalor jenis (J/(g·°C))</th><th>setelah ${tEnd} s (°C)</th></tr>
        <tr><td>air</td><td>${M.HEAT.cWater}</td><td>${f1(TwEnd)}</td></tr>
        <tr><td>etanol</td><td>${M.HEAT.cEthanol}</td><td>${f1(TeEnd)}</td></tr>
      </table>
      <p><b>Contoh soal.</b> Setiap cairan menerima ${M.HEAT.P} W × ${tEnd} s = ${qHeat} J. Untuk air, Δ<i>T</i> = <i>q</i>/(<i>mc</i>) = ${qHeat}/(${M.HEAT.m} × ${M.HEAT.cWater}) = ${f1(TwEnd - M.HEAT.T0)} °C. Kalor yang sama menaikkan suhu etanol sebesar ${f1(TeEnd - M.HEAT.T0)} °C.</p>
      <p>Kalor jenis yang tinggi memungkinkan organisme, danau, atau garis pantai mempertahankan suhu yang stabil saat udara di sekitarnya berubah-ubah: bagian dari menjaga <b>homeostasis</b>.</p>
      <p><b>Kalor penguapan</b> adalah energi yang diperlukan untuk menguapkan 1 g cairan. Kalor penguapan air adalah ${M.VAP.water37} kJ/g pada suhu tubuh (etanol, ${M.VAP.ethanol} kJ/g). Molekul yang lepas membawa kalor itu bersamanya: <b>pendinginan evaporatif</b>. Jika seseorang bermassa ${M.BODY.mass} kg menguapkan ${M.BODY.sweat} g keringat, keringat itu membawa pergi ${M.BODY.sweat} × ${M.VAP.water37} = ${Math.round(M.sweatHeat)} kJ, cukup untuk mendinginkan tubuh sekitar ${f1(M.sweatCool)} °C.</p>
    `,
    cam: { target: [ST.heat - 0.2, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'heatWater', look: {}, scene: 'heat',
    fig: "Kalor sama, dua cairan",
  },
  {
    kicker: '1.2', title: "Unsur-unsur kehidupan", sub: "atom dari lingkungan, disusun menjadi molekul baru",
    body: `
      <p class="lede">Organisme menyusun molekulnya dari atom yang diambilnya. Karbon, hidrogen, dan oksigen menyusun sebagian besar setiap molekul biologis; nitrogen, fosfor, dan belerang terdapat pada beberapa golongan saja.</p>
      <table class="data">
        <tr><th></th>${M.CLASSES.map(C => `<th>${C.name.toLowerCase()}</th>`).join('')}</tr>
        ${M.ELEMS.map(el => `<tr><td>${el}</td>${elRow(el)}</tr>`).join('')}
      </table>
      <p>* Fosfor terdapat pada <b>fosfolipid</b>, lipid penyusun membran (yang kepalanya sering juga mengandung nitrogen); lemak dan steroid hanya terdiri atas C, H, dan O.</p>
      <ul>
        <li><b>Nitrogen</b> terdapat pada protein (setiap asam amino memiliki gugus amina) dan pada asam nukleat (setiap basa).</li>
        <li><b>Fosfor</b> terdapat pada asam nukleat (fosfat pada setiap nukleotida) dan fosfolipid. Protein dan karbohidrat tidak memilikinya.</li>
        <li><b>Belerang</b> terdapat pada protein (pada gugus R dua asam amino) tetapi tidak pada asam nukleat.</li>
      </ul>
      <p>Perbedaan itu berguna. Perunut belerang radioaktif menandai protein sel tetapi bukan DNA-nya; fosfor radioaktif menandai DNA dan RNA-nya tetapi bukan proteinnya.</p>
      <p>Atom-atom itu berasal dari lingkungan: tumbuhan mengambil karbon dari CO<sub>2</sub>, hidrogen dan oksigen dari air, serta nitrogen, fosfor, dan belerang dari ion di dalam tanah. Hewan memperolehnya dari makanan. Berdasarkan massa, tubuh manusia terdiri atas ${M.BODY_PCT.slice(0, 4).map(([e, p]) => `${p}% ${e}`).join(', ')}.</p>
    `,
    cam: { target: [ST.elem, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'build', look: {}, scene: 'elem',
    fig: "Unsur-unsur tiap golongan",
  },
  {
    kicker: '1.3', title: "Membangun dan memutus polimer", sub: "sintesis dehidrasi dan hidrolisis",
    body: `
      <p class="lede">Molekul biologis besar adalah <b>polimer</b>: rantai subunit kecil, yaitu <b>monomer</b>, yang dihubungkan oleh ikatan kovalen. Setiap ikatan dibentuk dengan melepaskan satu molekul air dan diputus dengan menambahkannya kembali.</p>
      <p><b>Sintesis dehidrasi.</b> Gugus hidroksil (–OH) dilepaskan dari satu monomer dan hidrogen dari monomer lainnya. Kedua monomer berikatan secara kovalen, dan OH serta H keluar bersama sebagai satu ${H2O}. Menggabungkan banyak monomer dengan cara ini disebut <b>polimerisasi</b>.</p>
      <p><b>Hidrolisis</b> (“pemecahan oleh air”) adalah kebalikannya. Air ditambahkan pada ikatan antara dua monomer: H menuju satu monomer, OH menuju monomer lainnya, dan ikatan kovalen terputus. Pencernaan adalah hidrolisis.</p>
      <p>Gambar memutar film yang sama maju (air keluar) dan mundur (air masuk). Rantai dengan <i>n</i> monomer memiliki <i>n</i> − 1 ikatan, sehingga rantai itu melepaskan <i>n</i> − 1 molekul air saat terbentuk, dan menyerap <i>n</i> − 1 molekul air saat terurai.</p>
      <p><b>Contoh soal.</b> Glukosa memiliki massa molar ${M.MASS.glucose} g/mol; air, ${M.MASS.water}. Dua glukosa yang bergabung: 2 × ${M.MASS.glucose} − ${M.MASS.water} = ${f2(maltose)} g/mol. Rantai ${M.POLY.n} pada gambar: ${M.POLY.n} × ${M.MASS.glucose} − ${M.POLY.n - 1} × ${M.MASS.water} = ${f2(hexa)} g/mol.</p>
      <p>Sel memakai enzim untuk mempercepat kedua reaksi. Membangun polimer memerlukan energi; hidrolisis melepaskannya.</p>
    `,
    cam: { target: [ST.poly, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'released', look: {}, scene: 'poly',
    fig: "Air keluar, air masuk",
  },
  {
    kicker: '1.4', title: "Karbohidrat", sub: "gula, dan rantai gula",
    body: `
      <p class="lede"><b>Monosakarida</b>, gula sederhana seperti glukosa dan fruktosa, adalah monomer karbohidrat. Ikatan kovalen menggabungkannya menjadi <b>polisakarida</b>, karbohidrat kompleks yang dapat berbentuk linear atau bercabang.</p>
      <p>Dua monosakarida membentuk <b>disakarida</b> (sukrosa, laktosa, maltosa); ratusan hingga ribuan membentuk polisakarida. Karbohidrat hanya tersusun dari C, H, dan O.</p>
      <p>Bentuk mengikuti fungsi:</p>
      <table class="data">
        <tr><th>polisakarida</th><th>bentuk</th><th>fungsi</th></tr>
        <tr><td>selulosa</td><td>linear</td><td>dinding sel tumbuhan: rantai tersusun berdampingan, terikat oleh ikatan hidrogen menjadi serat yang kuat</td></tr>
        <tr><td>pati</td><td>linear dan bercabang</td><td>cadangan energi pada tumbuhan</td></tr>
        <tr><td>glikogen</td><td>sangat bercabang</td><td>cadangan energi pada hewan (hati, otot)</td></tr>
        <tr><td>kitin</td><td>linear</td><td>dinding sel jamur, eksoskeleton serangga</td></tr>
      </table>
      <p>Pada gambar, kedua rantai menambah satu gula pada setiap ujung yang tumbuh dalam tiap langkah. Rantai linear hanya punya satu ujung. Rantai bercabang punya ujung pada setiap cabang, sehingga dalam waktu yang sama rantai itu menambah jauh lebih banyak gula, dan enzim dapat melepaskannya secepat itu pula. Itulah sebabnya glikogen, yang sangat bercabang, menjadi cadangan yang dipakai hewan saat perlu cepat.</p>
      <p>Perubahan kecil pada cara monomer dihubungkan pun mengubah molekulnya: manusia mencerna pati, tetapi tidak ada enzim manusia yang menghidrolisis selulosa.</p>
    `,
    cam: { target: [ST.carb - 0.1, -0.3, 0], az: 0, el: 5, dist: 29 }, lit: 'branched', look: {}, scene: 'carb',
    fig: "Satu ujung, atau banyak",
  },
  {
    kicker: '1.5', title: "Lemak jenuh dan tak jenuh", sub: "bagaimana tekukan pada ekor melelehkan lemak",
    body: `
      <p class="lede"><b>Lipid</b> sebagian besar adalah molekul nonpolar dan <b>hidrofobik</b>: tidak bercampur dengan air. Fungsi suatu lipid bergantung pada cara bagian-bagiannya tersusun.</p>
      <p>Banyak lipid tersusun dari <b>asam lemak</b>: rantai hidrokarbon panjang dengan gugus karboksil pada salah satu ujungnya. Lemak (<b>trigliserida</b>) adalah tiga asam lemak yang terikat pada gliserol melalui sintesis dehidrasi.</p>
      <p>Asam lemak <b>jenuh</b> hanya memiliki ikatan tunggal antaratom karbonnya: mengikat hidrogen sebanyak mungkin, dan rantainya lurus. Asam lemak <b>tak jenuh</b> memiliki setidaknya satu ikatan rangkap karbon–karbon, yang membuat rantai menekuk. Makin banyak ikatan rangkap, makin tak jenuh asam lemak itu.</p>
      <p>Rantai lurus tersusun rapat dan saling tarik-menarik di sepanjang rantainya, sehingga lemak jenuh padat pada suhu ruang (mentega, lemak babi). Rantai yang menekuk tidak dapat tersusun rapat, sehingga lemak tak jenuh berwujud cair (minyak zaitun). Empat asam lemak dengan 18 karbon:</p>
      <table class="data">
        <tr><th>asam lemak</th><th>ikatan C=C</th><th>titik leleh (°C)</th></tr>
        ${M.FATTY.map(F => `<tr><td>${F.name}</td><td>${F.db}</td><td>${f1(F.mp)}</td></tr>`).join('')}
      </table>
      <p>Makin tak jenuh suatu lipid, makin cair lipid itu pada suhu tertentu. Membran yang kaya ekor tak jenuh tetap cair saat dingin.</p>
    `,
    cam: { target: [ST.fat + 1.2, 0.5, 0], az: 0, el: 5, dist: 34 }, lit: 'double', look: {}, scene: 'fat',
    fig: "Ekor lurus tersusun rapat; ekor yang menekuk tidak",
  },
  {
    kicker: '1.5', title: "Fungsi lipid", sub: "menyimpan energi, memberi sinyal, dan membangun membran",
    body: `
      <p class="lede">Lemak, steroid, dan fosfolipid semuanya adalah lipid, dan masing-masing memiliki fungsi berbeda.</p>
      <p><b>Lemak</b> menyimpan energi dan menunjang fungsi sel; di bawah kulit mamalia, lemak juga menjadi penyekat. Satu gram lemak menghasilkan sekitar ${M.ENERGY.fat} kJ, lebih dari dua kali ${M.ENERGY.carb} kJ dari satu gram karbohidrat. Untuk menyimpan ${M.STORE} kJ diperlukan ${Math.round(fatG)} g lemak tetapi ${Math.round(carbG)} g karbohidrat.</p>
      <p><b>Steroid</b> adalah lipid yang tersusun dari empat cincin karbon yang menyatu. Banyak di antaranya adalah hormon (testosteron, estrogen, kortisol) yang mengatur pertumbuhan dan perkembangan, metabolisme energi, dan homeostasis.</p>
      <p><b>Kolesterol</b> adalah steroid yang terletak di antara ekor-ekor membran sel hewan (biru pada gambar) dan memberi kestabilan struktural pada membran itu.</p>
      <p><b>Fosfolipid</b> memiliki dua ekor asam lemak dan kepala yang membawa gugus fosfat. Kepalanya polar dan <b>hidrofilik</b>; ekornya nonpolar dan hidrofobik. Molekul yang memiliki kedua jenis ujung disebut <b>amfipatik</b>.</p>
      <p>Dalam air, fosfolipid berkumpul membentuk <b>lapisan ganda lipid</b>: dua lembar, dengan kepala menghadap air di kedua sisi dan ekor tersembunyi di tengah. Membran plasma setiap sel, dan membran organelnya, adalah lapisan ganda seperti ini. Molekul nonpolar kecil dapat menyelip melewati bagian dalamnya; ion dan molekul polar besar tidak dapat.</p>
    `,
    cam: { target: [ST.bilayer, 0, 0], az: 8, el: 6, dist: 31 }, lit: 'heads', look: {}, scene: 'bilayer',
    fig: "Lapisan ganda fosfolipid",
  },
  {
    kicker: '1.6', title: "Asam nukleat", sub: "untai nukleotida, dengan dua ujung yang berbeda",
    body: `
      <p class="lede">DNA dan RNA menyimpan informasi biologis sebagai urutan monomer yang disebut <b>nukleotida</b>.</p>
      <p>Setiap nukleotida memiliki tiga bagian:</p>
      <ul>
        <li><b>gula</b> berkarbon lima: <b>deoksiribosa</b> pada DNA, <b>ribosa</b> pada RNA;</li>
        <li>gugus <b>fosfat</b>;</li>
        <li><b>basa nitrogen</b>: adenin (A), guanin (G), sitosin (C), dan timin (T) pada DNA atau urasil (U) pada RNA.</li>
      </ul>
      <p>Ikatan kovalen menghubungkan fosfat satu nukleotida dengan gula nukleotida berikutnya, membentuk <b>tulang punggung gula–fosfat</b> dengan basa yang mencuat keluar. Urutan basa di sepanjang tulang punggung itulah informasinya.</p>
      <p>Untai memiliki arah. Karbon-karbon pada gulanya diberi nomor, dan kedua ujungnya berbeda: <b>ujung 5′</b> (“lima prima”) memiliki fosfat bebas pada karbon 5′ gula; <b>ujung 3′</b> memiliki gugus hidroksil bebas pada karbon 3′ gula.</p>
      <p>Saat asam nukleat dibuat, setiap nukleotida baru digabungkan pada <b>ujung 3′</b> untai yang memanjang, seperti pada gambar. Jadi untai selalu memanjang 5′ → 3′, dan urutan ditulis dengan arah itu: 5′-${M.STRAND.seq}-3′.</p>
    `,
    cam: { target: [ST.strand - 0.4, 0, 0], az: 10, el: 5, dist: 26 }, lit: 'incoming', look: {}, scene: 'strand',
    fig: "Untai memanjang pada ujung 3′",
  },
  {
    kicker: '1.6', title: "Heliks ganda", sub: "untai antiparalel, basa berpasangan",
    body: `
      <p class="lede">DNA adalah dua untai yang terpilin menjadi <b>heliks ganda</b>, berarah berlawanan dan disatukan oleh ikatan hidrogen antarbasanya.</p>
      <p>Kedua untai bersifat <b>antiparalel</b>: satu berarah 5′ → 3′ naik sepanjang heliks, yang lain 5′ → 3′ turun. Tulang punggung gula–fosfat berada di luar; basa berpasangan di tengah.</p>
      <p>Pemasangannya spesifik. <b>Adenin berpasangan dengan timin</b> (A–T) dengan dua ikatan hidrogen; <b>guanin berpasangan dengan sitosin</b> (G–C) dengan tiga. Jadi setiap untai menentukan urutan untai lainnya: keduanya <b>komplementer</b>. Pada RNA, adenin berpasangan dengan urasil (A–U).</p>
      <p>Karena A selalu berpasangan dengan T dan G dengan C, DNA untai ganda memiliki A sebanyak T dan G sebanyak C. Chargaff mengukur DNA manusia:</p>
      <table class="data">
        <tr><th>basa</th><td>A</td><td>T</td><td>G</td><td>C</td></tr>
        <tr><th>% mol</th><td>${CH.A}</td><td>${CH.T}</td><td>${CH.G}</td><td>${CH.C}</td></tr>
      </table>
      <p><b>Contoh soal.</b> Jika sampel DNA mengandung 30% A, maka T juga 30%; sisa 40% adalah G dan C dalam jumlah sama, masing-masing 20%.</p>
      <p>Pasangan ${HB.length} pada gambar, ${HB}, terdiri dari ${f1(M.gcPercent(HB))}% G–C, yang disatukan oleh ${M.hbTotal(HB)} ikatan hidrogen. Semakin banyak pasangan G–C berarti semakin banyak ikatan hidrogen, dan suhu yang diperlukan untuk memisahkan untai lebih tinggi.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>gula</td><td>deoksiribosa</td><td>ribosa</td></tr>
        <tr><td>basa</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>untai</td><td>biasanya dua</td><td>biasanya satu</td></tr>
      </table>
    `,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 23 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "Heliks ganda",
  },
  {
    kicker: '1.7', title: "Protein: rantai asam amino", sub: "ikatan peptida dan gugus R",
    body: `
      <p class="lede">Protein adalah satu atau lebih rantai linear <b>asam amino</b> yang dihubungkan oleh <b>ikatan peptida</b> kovalen. Satu rantai disebut <b>polipeptida</b>.</p>
      <p>Setiap asam amino memiliki karbon pusat yang berikatan dengan empat gugus: hidrogen, <b>gugus amina</b> (–NH<sub>2</sub>), <b>gugus karboksil</b> (–COOH), dan <b>gugus R</b> (rantai samping) yang bervariasi. Kedua puluh asam amino hanya berbeda pada gugus R-nya.</p>
      <p>Ikatan peptida terbentuk melalui sintesis dehidrasi antara karboksil satu asam amino dan amina asam amino berikutnya, melepaskan satu ${H2O}. Rantai memiliki <b>ujung-N</b> (amina bebas) dan <b>ujung-C</b> (karboksil bebas), dan memanjang pada ujung-C, seperti pada gambar.</p>
      <p>Gugus R terbagi menjadi tiga jenis menurut sifat kimianya:</p>
      <table class="data">
        <tr><th>gugus R</th><th>perilaku dalam air</th></tr>
        <tr><td>nonpolar (abu-abu)</td><td>hidrofobik: mengelompok menjauhi air</td></tr>
        <tr><td>polar (biru)</td><td>hidrofilik: berikatan hidrogen dengan air</td></tr>
        <tr><td>bermuatan, ionik (merah)</td><td>hidrofilik: menarik muatan berlawanan</td></tr>
      </table>
      <p>Cara gugus R berinteraksi menentukan bentuk, dan karenanya fungsi, setiap bagian protein.</p>
      <p><b>Contoh soal.</b> Polipeptida dengan 300 asam amino memiliki 299 ikatan peptida; dengan residu rata-rata sekitar ${M.RESIDUE.avg} dalton, massanya sekitar 300 × ${M.RESIDUE.avg} = ${300 * M.RESIDUE.avg / 1000} kDa.</p>
    `,
    cam: { target: [ST.peptide + 0.4, -0.2, 0], az: 0, el: 5, dist: 31 }, lit: 'rgroups', look: {}, scene: 'peptide',
    fig: "Polipeptida memanjang",
  },
  {
    kicker: '1.7', title: "Empat tingkat struktur protein", sub: "primer, sekunder, tersier, kuartener",
    body: `
      <p class="lede">Urutan asam amino menentukan cara rantai melipat, dan bentuk lipatannya menentukan fungsi protein.</p>
      <p><b>Struktur primer</b> adalah urutan asam amino, yang dipertahankan oleh ikatan peptida. Struktur ini menentukan semua tingkat di atasnya.</p>
      <p><b>Struktur sekunder</b> adalah pelipatan lokal, yang ditahan oleh ikatan hidrogen antaratom pada <b>tulang punggung</b> (bukan gugus R): gulungan yang disebut <b>heliks-α</b> dan <b>lembar-β berlipat</b>.</p>
      <p><b>Struktur tersier</b> adalah bentuk tiga dimensi seluruh rantai, yang ditahan oleh interaksi antargugus R: ikatan hidrogen, <b>interaksi hidrofobik</b> (gugus R nonpolar mengelompok di dalam, menjauhi air), ikatan ionik antargugus R bermuatan, dan <b>jembatan disulfida</b> kovalen antara dua sistein (merah pada gambar).</p>
      <p><b>Struktur kuartener</b> adalah susunan dua polipeptida atau lebih dalam satu protein. Hemoglobin memiliki empat: dua rantai α dengan ${M.HEMOGLOBIN.alpha} asam amino dan dua rantai β dengan ${M.HEMOGLOBIN.beta}.</p>
      <p>Keempat tingkat bersama-sama menentukan fungsi protein. Panas, pH ekstrem, atau bahan kimia tertentu memutus ikatan lemah pada tingkat yang lebih tinggi, lalu protein membuka lipatannya dan berhenti bekerja: protein <b>terdenaturasi</b>. Ikatan peptida pada struktur primer tetap utuh.</p>
      <p>Ubah satu asam amino dan lipatannya bisa berubah. Pada hemoglobin sel sabit, satu gugus R bermuatan digantikan gugus R nonpolar, dan protein menempel pada protein di sekitarnya.</p>
    `,
    cam: { target: [ST.fold, 0.2, 0], az: 12, el: 8, dist: 30 }, lit: 'chainA', look: {}, scene: 'fold',
    fig: "Protein melipat, lalu mengalami denaturasi",
  },
];

const W = M.WATER;
export const PLATES = {
  waters: { text: "Air cair: molekul-molekul saling bersenggolan dan berguling, masing-masing berikatan hidrogen dengan sebagian tetangganya pada setiap saat.", facts: () => [["jarak O–O", `sekitar ${W.OO} Å`], ["ikatan H per molekul", "hingga 4"]] },
  water: { text: "Satu molekul air. Dua ikatan kovalen polar O–H, membentuk sudut 104.5°. Oksigen menarik elektron yang digunakan bersama ke arahnya, sehingga bermuatan negatif parsial dan setiap hidrogen bermuatan positif parsial.", facts: () => [["ikatan O–H", `${W.OH} Å`], ["sudut H–O–H", `${W.HOH}°`], ["keelektronegatifan O, H", `${M.EN.O}, ${M.EN.H}`]] },
  hbonds: { text: "Ikatan hidrogen: masing-masing menghubungkan hidrogen δ+ satu molekul dengan oksigen δ− molekul lain. Lemah dan berumur pendek, tetapi jumlahnya sangat banyak sehingga bersama-sama menyatukan air cair.", facts: () => [["sedang tampil", `${LIVE.hb}`], ["digambar saat H···O di bawah", `${W.hbMax} Å`]] },
  dish: { text: "Wadah penampung. Air di setiap tabung menyambung dengannya.", facts: () => [] },
  tubes: { text: "Kaca bersifat polar, sehingga air melekat padanya. Semakin sempit tabung, semakin banyak kaca per gram air di dalamnya.", facts: () => M.CAP.radii.map(r => [`jari-jari ${r} mm`, `naik ${f1(M.capHeight(r))} mm`]) },
  columns: { text: "Adhesi menarik air naik di sepanjang kaca pada tepinya; kohesi menarik sisa kolom air menyusul, sampai berat kolom menyeimbangkan tarikan itu.", facts: s => M.CAP.radii.map(r => [`r = ${r} mm`, `${f1(M.capHeight(r) * M.capRise(s.c))} mm`]) },
  heatWater: { text: "Air: 4.18 joule menaikkan suhu satu gram sebesar 1 °C. Sebagian besar kalor dipakai untuk memutus ikatan hidrogen, bukan mempercepat molekul, sehingga suhu naik perlahan.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ["kalor masuk", `${Math.round(M.HEAT.P * t)} J`], ['temperature', `${f1(M.temp(M.HEAT.cWater, t))} °C`]]; } },
  heatEthanol: { text: "Etanol: ikatan hidrogen per molekul lebih sedikit, kalor jenis lebih rendah. Kalor yang sama menaikkan suhunya sekitar 1.7 kali lebih besar.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['temperature', `${f1(M.temp(M.HEAT.cEthanol, t))} °C`]]; } },
  tiles: { text: "Enam unsur yang menyusun sebagian besar massa makhluk hidup. Masing-masing berasal dari lingkungan: karbon dari CO₂, nitrogen, fosfor, dan belerang dari ion dalam tanah atau air, atau dari makanan.", facts: () => M.BODY_PCT.map(([e, p]) => [`${e}, % massa tubuh`, `${p}`]) },
  build: { text: "Setiap golongan makromolekul menggunakan kumpulan unsurnya sendiri. Perhatikan petak mana yang mengirim atom: P hanya untuk asam nukleat dan fosfolipid, S hanya untuk protein.", facts: s => { const C = M.CLASSES[M.elemClass(s.c)]; return [["sedang dibangun", C.name.toLowerCase()], ['elements', C.els.join(', ') + (C.note ? ` (${C.note})` : '')]]; } },
  monomers: { text: "Monomer: subunit penyusun polimer. Masing-masing di sini memiliki –OH di satu ujung dan –H pada oksigen di ujung lainnya.", facts: s => [["dalam rantai", `${M.polyJoined(s.c) + 1}`]] },
  released: { text: "Air. Sintesis dehidrasi mengambil OH dari satu monomer dan H dari monomer berikutnya: satu air untuk setiap ikatan yang terbentuk. Hidrolisis menggunakan satu air untuk setiap ikatan yang diputus.", facts: s => [['reaction', M.polyBuilding(s.c) ? "sintesis dehidrasi" : 'hydrolysis'], ['bonds', `${M.polyJoined(s.c)}`], ["air yang dilepaskan sejauh ini", `${M.polyJoined(s.c)}`]] },
  links: { text: "Ikatan kovalen antarmonomer, masing-masing melalui sebuah oksigen. Dibentuk dengan melepas air, diputus dengan menambahkannya.", facts: s => [['bonds', `${M.polyJoined(s.c)}`]] },
  linear: { text: "Polisakarida linear, seperti selulosa. Satu ujung yang memanjang: satu gula ditambahkan per langkah.", facts: () => [['sugars', `${LIVE.lin}`], ['ends', '1']] },
  branched: { text: "Polisakarida bercabang, seperti glikogen. Setiap cabang punya ujung, dan setiap ujung bisa langsung menambah atau kehilangan satu gula.", facts: () => [['sugars', `${LIVE.br}`], ['ends', `${LIVE.ends}`]] },
  saturated: { text: "Asam lemak jenuh: hanya ikatan tunggal, rantai lurus. Rantainya tersusun rapat, sehingga lemak yang terbuat darinya padat pada suhu ruang.", facts: () => [["ikatan C=C", '0'], ["asam stearat meleleh pada", `${M.FATTY[0].mp} °C`]] },
  unsaturated: { text: "Asam lemak tak jenuh: masing-masing memiliki ikatan rangkap yang menekuk rantai. Rantainya tidak bisa tersusun rapat, sehingga lemak tetap cair.", facts: () => [["ikatan C=C", "masing-masing 1"], ["asam oleat meleleh pada", `${M.FATTY[1].mp} °C`]] },
  double: { text: "Ikatan rangkap karbon–karbon cis. Ikatan ini tidak dapat berputar, sehingga rantai tetap menekuk di situ.", facts: () => [["tekukan (digambar)", `${M.KINK}°`]] },
  heads: { text: "Kepala membawa gugus fosfat dan bersifat polar, sehingga menghadap air di kedua sisi membran.", facts: () => [["per fosfolipid", "satu kepala, dua ekor"]] },
  tails: { text: "Dua ekor asam lemak per fosfolipid, nonpolar. Tersembunyi dari air di tengah lapisan ganda. Ekor tak jenuh yang menekuk menjaga membran tetap cair.", facts: () => [] },
  chol: { text: "Kolesterol, sebuah steroid. Gugus hidroksilnya yang kecil berada di antara kepala; cincin-cincinnya yang kaku berada di antara ekor, menstabilkan membran sel hewan.", facts: () => [] },
  bwater: { text: "Air di kedua sisi: sitoplasma di dalam dan cairan di luar sel.", facts: () => [] },
  phosphates: { text: "Fosfat menghubungkan gula dengan gula: karbon 3′ yang satu dengan karbon 5′ berikutnya. Bersama gula, fosfat membentuk tulang punggung.", facts: s => [["nukleotida yang ditambahkan", `${M.strandCycle(s.c)}`]] },
  sugars: { text: "Deoksiribosa, gula berkarbon lima. Karbon 5′-nya membawa fosfat; karbon 3′-nya membawa hidroksil tempat nukleotida berikutnya bergabung.", facts: () => [["dalam RNA", 'ribose']] },
  bases: { text: "Basa membawa informasi: urutan di sepanjang untai.", facts: () => [["urutan (berulang)", `5′-${M.STRAND.seq}-3′`]] },
  incoming: { text: "Nukleotida berikutnya. Nukleotida ini bergabung dengan hidroksil 3′ bebas di bagian atas untai, sehingga untai memanjang 5′ → 3′.", facts: s => [["basa berikutnya", M.STRAND.seq[(M.strandCycle(s.c) + 1) % 8]]] },
  strand1: { text: "Satu untai: tulang punggung gula–fosfat dengan basa yang menghadap ke dalam, berjalan 5′ → 3′ naik di sepanjang heliks.", facts: () => [['sequence', `5′-${HB}-3′`]] },
  strand2: { text: "Untai lainnya, komplementer dan antiparalel: 5′ → 3′ turun di sepanjang heliks.", facts: () => [['sequence', `5′-${[...HB].reverse().map(b => M.PAIR[b]).join('')}-3′`]] },
  pairs: { text: "Pasangan basa: A dengan T melalui dua ikatan hidrogen (manik putih), G dengan C melalui tiga.", facts: () => [["pasangan basa", `${HB.length}`], ['G–C', `${f1(M.gcPercent(HB))}%`], ["ikatan hidrogen", `${M.hbTotal(HB)}`], ["per putaran", `${M.HELIX.perTurn} bp`]] },
  backbone: { text: "Tulang punggung berulang: nitrogen amina, karbon pusat, karbon karboksil. Ikatan peptida (merah) menghubungkan karbon karboksil satu asam amino dengan nitrogen asam amino berikutnya.", facts: s => [["asam amino yang ditambahkan", `${M.peptideCycle(s.c)}`]] },
  rgroups: { text: "Gugus R, satu per asam amino: yang membuat kedua puluh asam amino berbeda. Abu-abu nonpolar, biru polar, merah bermuatan.", facts: () => Object.entries(M.RCLASS).map(([k, v]) => [{ N: 'grey', P: 'blue', C: 'red' }[k], v]) },
  pwater: { text: "Setiap ikatan peptida terbentuk melalui sintesis dehidrasi: satu molekul air per ikatan.", facts: () => [] },
  incomingAA: { text: "Asam amino berikutnya. Gugus aminanya bergabung dengan karboksil pada ujung C rantai.", facts: () => [] },
  chainA: { text: "Satu polipeptida. Urutannya adalah struktur primer; ia menggulung dan melipat zigzag (sekunder), melipat menjadi satu bentuk (tersier), dan di sini berpasangan dengan rantai kedua (kuartener).", facts: s => [['now', M.FOLD.names[M.foldStage(s.c)]], ["asam amino", `${M.FOLD.n}`]] },
  chainB: { text: "Polipeptida kedua. Dua rantai atau lebih dalam satu protein merupakan struktur kuarternernya.", facts: () => [] },
  hbonds2: { text: "Ikatan hidrogen antaratom tulang punggung: setiap asam amino keempat dalam heliks, dan di antara kedua untai lembaran. Ikatan ini membentuk struktur sekunder.", facts: () => [] },
  disulfide: { text: "Jembatan disulfida: ikatan kovalen antara atom belerang dari dua gugus R sistein, salah satu jenis ikatan yang menahan struktur tersier.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/biochem.mjs
