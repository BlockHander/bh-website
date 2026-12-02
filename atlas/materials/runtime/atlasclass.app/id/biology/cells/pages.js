// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const num = x => +x.toFixed(4);
const pct = x => `${Math.round(x * 100)}%`;
const { R, TK } = M;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Struktur dan fungsi sel", sub: "kompartemen dan membran",
    body: `
      <p class="lede">Setiap makhluk hidup tersusun dari sel, dan setiap sel adalah kantong berisi air dan zat kimia yang dipisahkan dari dunia luar oleh membran.</p>
      <p>Gambar ini adalah sel hewan yang dibelah. Di dalam <b>membran plasma</b>-nya terdapat <b>sitoplasma</b>, dan pada sel eukariotik seperti ini terdapat <b>organel</b>: kompartemen dengan membran sendiri, masing-masing punya tugas.</p>
      <p>Vesikel biru membawa protein yang baru dibuat dari retikulum endoplasma ke Golgi lalu ke membran, tempat protein itu meninggalkan sel.</p>
      <p>Bab ini menamai organel beserta tugasnya, menjelaskan mengapa sel tetap kecil, lalu menelusuri membran: terbuat dari apa, apa yang melintasinya dan bagaimana, bagaimana air bergerak, dan dari mana organel itu sendiri berasal.</p>`,
    cam: { target: [ST.cell + 0.2, 0, 0], az: 20, el: 14, dist: 36 }, lit: 'vesicles', look: {}, scene: 'cell',
    fig: "Sel hewan, dipotong terbuka",
  },
  {
    kicker: '2.1', title: "Bagian-bagian sel", sub: "ribosom dan sistem endomembran",
    body: `
      <p class="lede">Organel membagi kerja sel eukariotik. Prokariot, yaitu bakteri dan arkea, tidak punya nukleus dan organel berselubung membran, tetapi setiap sel punya membran plasma, sitoplasma, DNA, dan ribosom.</p>
      <p><b>Ribosom</b> membuat protein. Tiap ribosom terdiri dari rRNA dan protein, tanpa membran. Ribosom ada pada semua bentuk kehidupan, tanda leluhur bersama. <b>Ribosom bebas</b> membuat protein untuk sitosol; ribosom yang terikat pada RE membuat protein untuk membran, organel, dan untuk dikeluarkan.</p>
      <p><b>Sistem endomembran</b> adalah kumpulan membran yang dihubungkan oleh vesikel: selubung inti, RE, Golgi, lisosom, vakuola, dan membran plasma.</p>
      <table class="data">
        <tr><th>organel</th><th>tugas</th></tr>
        <tr><td>nukleus</td><td>menyimpan DNA; membran ganda, yaitu selubung inti</td></tr>
        <tr><td>RE kasar</td><td>membran dengan ribosom terikat: sintesis protein, pelipatan, pengangkutan</td></tr>
        <tr><td>RE halus</td><td>tanpa ribosom: sintesis lipid, detoksifikasi</td></tr>
        <tr><td>kompleks Golgi</td><td>memodifikasi protein secara kimia (misalnya menambahkan karbohidrat), memilah, dan mengemasnya</td></tr>
      </table>
      <p>Jadi protein yang akan dikeluarkan bergerak ${M.ROUTE.join(' → ')}, dibawa di antara organel itu dalam vesikel.</p>
      <table class="data">
        <tr><th></th><th>ukuran tipikal</th><th></th></tr>
        ${M.SIZES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.cell + 0.5, 0.2, 0], az: 24, el: 12, dist: 27 }, lit: 'golgi', look: {}, scene: 'cell',
    fig: "Jalur endomembran",
  },
  {
    kicker: '2.1', title: "Mitokondria, kloroplas, lisosom, dan vakuola", sub: "energi, penyimpanan, dan daur ulang",
    body: `
      <p class="lede">Sel tumbuhan punya semua organel sel hewan kecuali lisosom (umumnya), dan menambahkan kloroplas, vakuola sentral yang besar, dan dinding sel.</p>
      <p><b>Mitokondria</b> punya membran ganda: membran luar yang halus dan membran dalam yang berlipat, yang lipatannya disebut <b>krista</b>. Mitokondria menghasilkan sebagian besar ATP sel melalui respirasi seluler (bab 3).</p>
      <p><b>Kloroplas</b>, pada tumbuhan dan alga, juga punya membran ganda. Di dalamnya terdapat tumpukan kantong membran, yaitu <b>tilakoid</b>, dalam cairan yang disebut <b>stroma</b>. Kloroplas menangkap energi cahaya dalam fotosintesis.</p>
      <p><b>Lisosom</b> adalah kantong membran berisi enzim hidrolitik. Lisosom mencerna apa yang diambil sel, mendaur ulang bagian yang usang, dan ikut serta dalam <b>apoptosis</b>, kematian sel terprogram.</p>
      <p><b>Vakuola</b> menyimpan dan melepaskan air, ion, makromolekul, dan limbah.</p>
      <table class="data">
        <tr><th></th><th>sel tumbuhan</th><th>sel hewan</th></tr>
        <tr><td>jumlah</td><td>biasanya satu, di tengah</td><td>beberapa, kecil</td></tr>
        <tr><td>ukuran</td><td>besar: sering memenuhi sebagian besar sel</td><td>kecil</td></tr>
        <tr><td>tugas utama</td><td>menyimpan air: tekanannya menjaga sel tetap kaku (turgor)</td><td>penyimpanan, pengangkutan, pencernaan</td></tr>
      </table>
      <p>Pada gambar, vakuola mengisi ${pct(M.VAC_SHARE)} sel, dan kloroplas serta mitokondria terbawa sitoplasma yang bergerak mengelilinginya: <b>aliran sitoplasma</b>.</p>`,
    cam: { target: [ST.plant, 0, 0], az: 14, el: 12, dist: 31 }, lit: 'vacuole', look: {}, scene: 'plant',
    fig: "Sel tumbuhan",
  },
  {
    kicker: '2.2', title: "Mengapa sel berukuran kecil", sub: "luas permukaan terhadap volume",
    body: `
      <p class="lede">Sel bertukar makanan, oksigen, limbah, dan kalor melalui permukaannya, tetapi kebutuhannya bertambah seiring volumenya. Saat sel tumbuh, volume melaju lebih cepat daripada luas permukaan.</p>
      <p>Untuk kubus dengan sisi <i>s</i>:</p>
      <div class="eq">${tex(String.raw`\frac{SA}{V} = \frac{6s^2}{s^3} = \frac{6}{s}`)}</div>
      <table class="data">
        <tr><th>sisi (µm)</th>${M.SIZE.sides.map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>luas permukaan (µm²)</th>${M.SIZE.sides.map(s => `<td>${M.sa(s)}</td>`).join('')}</tr>
        <tr><th>volume (µm³)</th>${M.SIZE.sides.map(s => `<td>${M.vol(s)}</td>`).join('')}</tr>
        <tr><th>LP:V (µm⁻¹)</th>${M.SIZE.sides.map(s => `<td>${num(M.ratio(s))}</td>`).join('')}</tr>
      </table>
      <p>Menggandakan sisi mengalikan luas permukaan dengan 4 tetapi volume dengan 8, sehingga rasionya menjadi setengah.</p>
      <p><b>Sebuah bola.</b> ${tex.inline(String.raw`SA/V = 4\pi r^2 / \tfrac43\pi r^3 = 3/r`)}. Sel berjari-jari ${M.SPH.r1} µm punya LP:V = ${num(M.sphRatio(M.SPH.r1))} µm⁻¹; pada ${M.SPH.r2} µm, ${num(M.sphRatio(M.SPH.r2))} µm⁻¹, setengah luas permukaan untuk tiap satuan volume.</p>
      <p>Potong kubus bersisi ${M.SPLIT.big} menjadi ${M.SPLIT_N} kubus bersisi ${M.SPLIT.small}: volume sama, luas permukaan ${M.SPLIT_GAIN} kali lipat. Sel membelah, memipih, atau melipat membrannya (mikrovili, rambut akar) agar rasionya tetap tinggi; organisme besar membangun permukaan pertukaran seperti alveolus dan vilus.</p>
      <p>Rasio ini juga menentukan kehilangan kalor. Hewan kecil punya permukaan lebih besar per gram, kehilangan kalor lebih cepat, sehingga laju metabolismenya per gram lebih tinggi daripada hewan besar.</p>`,
    cam: { target: [ST.size - 0.8, 0.4, 0], az: -6, el: 8, dist: 31 }, lit: 'ratio', look: {}, scene: 'size',
    fig: "Permukaan terhadap volume",
  },
  {
    kicker: '2.3', title: "Mosaik cair", sub: "lapisan lipid dengan protein yang mengapung",
    body: `      <p class="lede">Membran plasma adalah <b>lapisan ganda fosfolipid</b> yang disisipi protein dan memiliki karbohidrat yang melekat pada permukaan luarnya.</p>
      <p>Fosfolipid bersifat <b>amfipatik</b>: kepala fosfat yang hidrofilik dan dua ekor asam lemak yang hidrofobik. Di dalam air, fosfolipid membentuk dua lapisan, dengan kepala menghadap air di kedua sisi dan ekor tersembunyi di tengah.</p>
      <p>Protein membran mengikuti aturan yang sama. <b>Protein integral</b> menembus lapisan ganda: asam amino nonpolar (hidrofobik)-nya menghadap ekor lipid, sedangkan asam amino polar dan bermuatan (hidrofilik)-nya menghadap air. <b>Protein periferal</b> melekat longgar pada suatu permukaan.</p>
      <p>Membran bersifat <b>fluida</b>: lipid dan sebagian besar protein bergeser ke samping, seperti yang ditunjukkan gambar. Lipid yang berpindah dari satu lapisan ke lapisan lain jarang terjadi. Protein yang tersebar di antara lipid membentuk <b>mosaik</b>.</p>
      <p><b>Kolesterol</b>, salah satu lipid pada sel hewan vertebrata, mengatur fluiditas: ia menstabilkan membran saat hangat dan mencegahnya memadat saat dingin.</p>
      <p><b>Glikoprotein</b> dan <b>glikolipid</b> membawa rantai karbohidrat pendek pada permukaan luar, yang digunakan dalam pengenalan sel.</p>`,
    cam: { target: [ST.fluid, 0, 0], az: 18, el: 30, dist: 30 }, lit: 'proteins', look: {}, scene: 'fluid',
    fig: "Mosaik cair",
  },
  {
    kicker: '2.4', title: "Permeabilitas selektif", sub: "inti hidrofobik yang menentukan",
    body: `      <p class="lede">Membran meloloskan beberapa zat dan menahan zat lain. Penghalangnya adalah bagian tengah lapisan ganda yang hidrofobik.</p>
      <table class="data">
        <tr><th>molekul</th><th>jenis</th><th>melintasi lapisan ganda</th></tr>
        ${M.PERM.map(p => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.crosses}</td></tr>`).join('')}
      </table>
      <p>Molekul nonpolar kecil (O<sub>2</sub>, CO<sub>2</sub>, N<sub>2</sub>) larut di dalam ekor dan langsung melewatinya. Air cukup kecil untuk merembes, tetapi sebagian besar melewati kanal protein. Molekul polar besar dan ion, yang diselubungi lapisan air, tidak dapat masuk ke inti nonpolar: keduanya membutuhkan <b>protein transpor</b>.</p>
      <p>Jadi sel mengendalikan apa yang melintas melalui protein yang dipasang pada membrannya, dan dapat menjaga bagian dalamnya berbeda dari bagian luar.</p>
      <p><b>Dinding sel.</b> Tumbuhan, jamur, dan sebagian besar prokariota memiliki dinding di luar membran plasma: selulosa pada tumbuhan, kitin pada jamur, peptidoglikan pada bakteri. Dinding memberi bentuk dan penyangga, menjadi penghalang tambahan bagi beberapa zat, dan menahan tekanan air yang masuk sehingga sel tidak pecah (lisis osmotik).</p>`,
    cam: { target: [ST.perm, 0.3, 0], az: 0, el: 6, dist: 31 }, lit: 'nonpolar', look: {}, scene: 'perm',
    fig: "Zat yang melintasi lapisan ganda telanjang",
  },
  {
    kicker: '2.5', title: "Bergerak melintasi membran", sub: "pasif, aktif, dan secara massal",
    body: `      <p class="lede">Suatu zat melintasi membran menuruni gradien konsentrasinya tanpa biaya, atau menaikinya dengan biaya energi.</p>
      <p><b>Transpor pasif</b> adalah perpindahan bersih molekul dari konsentrasi tinggi ke rendah, tanpa masukan energi metabolik. Molekul melintas ke kedua arah (merah, kiri), tetapi lebih banyak yang melintas dari sisi yang padat, sehingga aliran bersihnya menuruni gradien sampai konsentrasinya merata. Difusi melalui lapisan ganda dan difusi terfasilitasi melalui protein (2.6) bersifat pasif.</p>
      <p><b>Transpor aktif</b> memindahkan molekul dari konsentrasi rendah ke tinggi. Transpor ini memerlukan energi yang diberikan langsung, biasanya dari ATP, dan protein transpor: pompa (biru, tengah). Pompa natrium–kalium (2.8) adalah contoh yang wajib diketahui.</p>
      <p>Permeabilitas selektif ditambah transpor aktif adalah cara sel membangun dan mempertahankan <b>gradien konsentrasi</b> di seberang membrannya.</p>
      <p>Molekul dan partikel besar bergerak secara massal, di dalam vesikel, dan itu juga memerlukan energi. Pada <b>eksositosis</b>, vesikel menyatu dengan membran plasma dan melepaskan isinya ke luar: cara sel mengeluarkan protein seperti hormon. Pada <b>endositosis</b>, membran melipat ke dalam mengelilingi bahan dan terlepas sebagai vesikel: <b>fagositosis</b> (partikel, sel utuh), <b>pinositosis</b> (cairan), <b>endositosis diperantarai reseptor</b> (molekul tertentu yang terikat pada reseptor).</p>`,
    cam: { target: [ST.trans + 0.3, 0, 0], az: 0, el: 6, dist: 41 }, lit: 'diffuse', look: {}, scene: 'trans',
    fig: "Menuruni, menaiki, dan secara massal",
  },
  {
    kicker: '2.6', title: "Difusi terfasilitasi", sub: "menuruni gradien, melalui protein",
    body: `      <p class="lede">Ion dan molekul polar besar memerlukan protein membran untuk melintas. Ketika mereka bergerak menuruni gradiennya melalui protein itu, prosesnya disebut <b>difusi terfasilitasi</b>: pasif, tanpa ATP.</p>
      <p><b>Protein kanal</b> membentuk pori. Ion bermuatan, termasuk Na<sup>+</sup> dan K<sup>+</sup>, memerlukan kanal untuk melintas. Banyak kanal hanya melewatkan satu jenis ion: pada gambar, kanal K<sup>+</sup> membiarkan K<sup>+</sup> (biru) keluar, menuruni gradiennya, tetapi tidak Na<sup>+</sup> (merah). Banyak kanal bersifat <b>berpintu</b>, hanya terbuka sebagai respons terhadap sinyal.</p>
      <p><b>Akuaporin</b> adalah kanal untuk air. Air dalam jumlah besar melintasi membran melalui kanal ini, satu per satu, secara osmosis.</p>
      <p><b>Protein pembawa</b> mengikat molekul seperti glukosa pada satu sisi, berubah bentuk, dan melepaskannya di sisi lain. Perpindahan menuruni gradien dengan cara ini tetap pasif.</p>
      <p>Karena ion membawa muatan, pergerakannya melalui kanal dapat membuat satu sisi membran lebih positif daripada sisi lainnya: membran menjadi <b>terpolarisasi</b>.</p>`,
    cam: { target: [ST.facil, 0.1, 0], az: 0, el: 7, dist: 30 }, lit: 'channel', look: {}, scene: 'facil',
    fig: "Saluran K⁺ dan akuaporin",
  },
  {
    kicker: '2.7', title: "Tonisitas dan potensial air", sub: "arah gerak air",
    body: `      <p class="lede"><b>Osmosis</b> adalah difusi air melintasi membran yang permeabel selektif. Air bergerak ke sisi yang memiliki lebih banyak zat terlarut.</p>
      <p>Dibandingkan dengan sel, suatu larutan bersifat <b>hipotonik</b> (zat terlarut lebih sedikit: air bergerak masuk), <b>isotonik</b> (sama: tidak ada perpindahan bersih) atau <b>hipertonik</b> (zat terlarut lebih banyak: air bergerak keluar). Pada gambar, larutan rendaman berubah dari ${M.TON.lo} M ke ${M.TON.hi} M di sekitar ${M.TON.C0} M milik sel.</p>
      <p><b>Potensial air</b>, Ψ, menyatakan hal ini dalam angka. Air bergerak dari Ψ yang lebih tinggi ke Ψ yang lebih rendah.</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p, \qquad \Psi_s = -iCRT`)}</div>
      <p><i>i</i> adalah konstanta ionisasi (1 untuk sukrosa, 2 untuk NaCl), <i>C</i> konsentrasi molar, <i>R</i> = ${R} L·bar/(mol·K), <i>T</i> dalam kelvin. Air murni dalam gelas kimia terbuka memiliki Ψ = 0; zat terlarut membuat Ψ<sub>s</sub> negatif; tekanan Ψ<sub>p</sub> menaikkan Ψ.</p>
      <p><b>Contoh.</b> Larutan sukrosa ${M.BATH.C} M, terbuka ke udara, pada ${TK - 273} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Psi_s &= -(${M.BATH.i})(${M.BATH.C})(${R})(${TK}) \\ &= ${t(M.BATH_PSI)}\ \text{bar} = \Psi\end{aligned}`)}</div>
      <p>Sel tumbuhan dengan Ψ<sub>s</sub> = ${f(M.PCELL.psiS, 1)} bar dan Ψ<sub>p</sub> = +${f(M.PCELL.psiP, 1)} bar memiliki Ψ = ${f(M.PCELL_PSI, 1)} bar. Jika dimasukkan ke larutan ini, sel kehilangan air: ${f(M.PCELL_PSI, 1)} lebih tinggi daripada ${f(M.BATH_PSI)}.</p>
      <p>Sel hewan tidak berdinding: dalam larutan hipotonik ia membengkak dan dapat pecah; dalam larutan hipertonik ia menyusut. Sel tumbuhan dalam larutan hipotonik menekan membrannya ke dinding dan menjadi <b>turgid</b>, keadaan sehatnya; dalam larutan hipertonik, sitoplasma menarik diri dari dinding: <b>plasmolisis</b>.</p>
      <p><b>Osmoregulasi</b> menjaga keseimbangan air dan zat terlarut: protista air tawar memompa air keluar dengan vakuola kontraktil; hewan mengatur zat terlarut dalam darahnya.</p>`,
    cam: { target: [ST.tonic, 0.2, 0], az: 8, el: 12, dist: 33 }, lit: 'acell', look: {}, scene: 'tonic',
    fig: "Sel dalam larutan yang berubah",
  },
  {
    kicker: '2.8', title: "Pompa natrium–kalium", sub: "transpor aktif, satu ATP setiap kali",
    body: `      <p class="lede">ATPase Na<sup>+</sup>/K<sup>+</sup> memindahkan ${M.PUMP.na} Na<sup>+</sup> keluar sel dan ${M.PUMP.k} K<sup>+</sup> masuk untuk setiap ATP yang digunakannya, keduanya melawan gradiennya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.PUMP_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Energinya masuk ke bentuk pompa: ATP memindahkan fosfat terakhirnya ke pompa, yang berubah bentuk dan terbuka ke luar; ketika fosfat terlepas, pompa kembali ke bentuk semula.</p>
      <table class="data">
        <tr><th>tipikal</th><th>luar</th><th>dalam</th></tr>
        <tr><td>Na<sup>+</sup> (mM)</td><td>${M.PUMP.naOut}</td><td>${M.PUMP.naIn}</td></tr>
        <tr><td>K<sup>+</sup> (mM)</td><td>${M.PUMP.kOut}</td><td>${M.PUMP.kIn}</td></tr>
      </table>
      <p>Setiap siklus memindahkan muatan positif ke luar sebanyak ${M.NET_CHARGE} lebih banyak daripada yang masuk. Dengan K<sup>+</sup> yang bocor keluar melalui kanal, hal ini menjaga bagian dalam sel tetap negatif: <b>potensial membran</b>, sekitar ${M.PUMP.rest} mV pada neuron yang istirahat.</p>
      <p>Tanpa ATP, pompa berhenti dan gradien menurun karena difusi.</p>`,
    cam: { target: [ST.pump, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "Pompa Na⁺/K⁺",
  },
  {
    kicker: '2.9', title: "Kompartemen", sub: "membran memisahkan reaksi-reaksi",
    body: `      <p class="lede">Membran dalam membagi sel eukariotik menjadi kompartemen, masing-masing dengan kondisi dan enzimnya sendiri.</p>
      <p><b>Lebih sedikit reaksi yang bersaing.</b> Lisosom menyimpan enzim hidrolitiknya, yang dapat mencerna sel, di balik membran, pada pH ${M.LYSO.pH} dibandingkan pH sitosol ${M.LYSO.cyto}. Itu berarti konsentrasi H<sup>+</sup> ${tex.inline(String.raw`10^{${M.LYSO.cyto} - ${M.LYSO.pH}} \approx ${Math.round(M.H_RATIO)}`)} kali lipat. Enzim bekerja paling baik pada pH asam, sehingga enzim yang bocor ke sitosol hanya sedikit merusak.</p>
      <p><b>Permukaan lebih luas.</b> Banyak reaksi berlangsung pada membran, sehingga luas membran membatasinya. Membran dalam mitokondria terlipat menjadi krista; pada gambar, lipatan itu membuat luasnya ${f(M.FOLD_GAIN, 1)} kali luas membran luar yang halus. Kloroplas menumpuk tilakoid dengan cara yang sama.</p>
      <p>Dua membran juga membentuk dua ruang: mitokondria memiliki <b>ruang antarmembran</b> dan <b>matriks</b> di dalam, dan bab 3 memakai perbedaan di antara keduanya.</p>`,
    cam: { target: [ST.comp, 0.1, 0], az: 10, el: 10, dist: 26 }, lit: 'cristae', look: {}, scene: 'comp',
    fig: "Lipatan dan kompartemen",
  },
  {
    kicker: '2.10', title: "Asal-usul organel", sub: "endosimbiosis",
    body: `      <p class="lede">Mitokondria dan kloroplas dahulu merupakan prokariota yang hidup bebas, yang ditelan oleh sel inang leluhur dan dipertahankan: <b>endosimbiosis</b>.</p>
      <p>Pada gambar, sel inang menelan bakteri aerob. Bakteri itu tidak dicerna; ia hidup terus di dalam membran milik inang, dan membelah. Keturunannya adalah mitokondria. Kemudian, pada garis keturunan yang menuju tumbuhan dan alga, sel yang sudah memiliki mitokondria menelan bakteri fotosintetik (sianobakteri): leluhur kloroplas.</p>
      <table class="data">
        <tr><th>bukti</th><th>mitokondria dan kloroplas</th></tr>
        <tr><td>membran</td><td>dua: bagian dalam dari bakteri, bagian luar dari inang</td></tr>
        <tr><td>DNA</td><td>milik sendiri, sirkular, seperti DNA bakteri</td></tr>
        <tr><td>ribosom</td><td>milik sendiri, mirip ribosom bakteri</td></tr>
        <tr><td>reproduksi</td><td>membelah secara pembelahan biner, seperti bakteri, terpisah dari pembelahan sel</td></tr>
        <tr><td>ukuran</td><td>sekitar seukuran bakteri</td></tr>
      </table>
      <p>Prokariota tidak memiliki organel berselubung membran di dalamnya, tetapi memiliki daerah di dalam sel dengan struktur dan tugas khusus, seperti nukleoid tempat DNA-nya berada. Sel eukariota menyimpan DNA di dalam nukleus dan menjalankan reaksinya di dalam organel berselubung membran.</p>`,
    cam: { target: [ST.endo + 0.6, 0.1, 0], az: 30, el: 16, dist: 30 }, lit: 'bact', look: {}, scene: 'endo',
    fig: "Endosimbiosis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stageName = u => M.ROUTE[M.vesStage(u)];
export const PLATES = {
  membrane: { text: "Membran plasma: lapisan ganda fosfolipid dengan protein, yang membungkus sitoplasma. Membran ini menentukan apa yang masuk dan keluar.", facts: () => [["tersusun dari", "fosfolipid, protein, kolesterol, karbohidrat"], ['in', "setiap sel"]] },
  nucleus: { text: "Nukleus menyimpan DNA sel. Selubungnya berupa membran ganda dengan pori; nukleolus yang gelap adalah tempat ribosom dirakit.", facts: () => [['membranes', '2'], ["pada prokariota", "tidak ada: DNA berada di nukleoid"]] },
  rer: { text: "RE kasar: lembaran membran yang bersambung dengan selubung inti, dipenuhi ribosom. Protein yang dibuat di sini masuk ke RE, untuk dilipat dan dikirim lebih lanjut dalam vesikel.", facts: () => [['ribosomes', 'bound'], ['makes', "protein sekresi dan protein membran"]] },
  ser: { text: "RE halus: tabung tanpa ribosom. Membuat lipid dan menetralkan obat serta racun.", facts: () => [['ribosomes', 'none']] },
  golgi: { text: "Kompleks Golgi: tumpukan kantung pipih. Vesikel dari RE tiba di sisi cis; protein dimodifikasi saat melewatinya dan keluar dari sisi trans dalam vesikel baru.", facts: s => [["vesikel 1", stageName(M.vesU(s.c, 0))], ["vesikel 2", stageName(M.vesU(s.c, 1))], ["vesikel 3", stageName(M.vesU(s.c, 2))]] },
  vesicles: { text: "Vesikel transpor bertunas dari satu membran dan menyatu dengan membran berikutnya, membawa protein sepanjang sistem endomembran. Di membran plasma, vesikel mengosongkan isinya ke luar: eksositosis.", facts: s => [0, 1, 2].map(k => [`vesicle ${k + 1}`, stageName(M.vesU(s.c, k))]) },
  mito: { text: "Mitokondria: membran luar yang halus dan membran dalam yang berlipat. Menghasilkan sebagian besar ATP sel.", facts: () => [['membranes', '2'], ["DNA sendiri", "ya, sirkular"]] },
  lyso: { text: "Lisosom: kantung membran berisi enzim hidrolitik yang mencerna makanan, mendaur ulang organel tua, dan membantu apoptosis.", facts: () => [['inside', `pH ${M.LYSO.pH}`]] },
  ribo: { text: "Ribosom bebas, di sitosol: rRNA dan protein, tanpa membran. Membuat protein yang tetap berada di sitosol.", facts: () => [['size', "25 nm"], ['in', "semua sel"]] },
  wall: { text: "Dinding sel, di luar membran plasma: selulosa pada tumbuhan. Memberi bentuk pada sel dan menahan tekanan air di dalamnya.", facts: () => [['plants', 'cellulose'], ['fungi', 'chitin'], ['bacteria', 'peptidoglycan']] },
  vacuole: { text: "Vakuola sentral, dibatasi membran yang disebut tonoplas. Menyimpan air, ion, dan limbah; air yang menekan keluar memberi sel turgor.", facts: () => [["bagian dari sel (gambar)", pct(M.VAC_SHARE)], ["pada sel hewan", "kecil, beberapa"]] },
  pnucleus: { text: "Nukleus sel tumbuhan, terdorong ke tepi oleh vakuola.", facts: () => [] },
  chloro: { text: "Kloroplas: membran ganda, dengan tilakoid bertumpuk di dalamnya. Fotosintesis berlangsung di sini. Kloroplas terbawa aliran sitoplasma mengelilingi vakuola.", facts: s => [["satu putaran", `${M.PLANT.stream} s`], ['membranes', "2 (ditambah tilakoid)"]] },
  pmito: { text: "Sel tumbuhan memiliki mitokondria selain kloroplas: sel tumbuhan juga berespirasi.", facts: () => [] },
  cube: { text: "Sel berbentuk kubus dengan sisi s. Luas permukaannya bertambah sebagai s², volumenya sebagai s³.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ["luas permukaan 6s²", `${f(M.sa(x), 1)} µm²`], ["volume s³", `${f(M.vol(x), 1)} µm³`]]; } },
  ratio: { text: "SA:V = 6/s untuk kubus: setiap kali sisi menjadi dua kali lipat, rasionya menjadi setengah.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['SA:V', `${f(M.ratio(x))} µm⁻¹`]]; } },
  lipids: { text: "Fosfolipid: kepala hidrofilik menghadap air di kedua sisi; ekor hidrofobik bertemu di tengah. Fosfolipid bergeser ke samping di lapisannya sendiri.", facts: () => [['heads', "hidrofilik (fosfat)"], ['tails', "hidrofobik (asam lemak)"]] },
  proteins: { text: "Protein integral menembus lapisan ganda: asam amino hidrofobik di tempat bertemu ekor, asam amino hidrofilik di tempat bertemu air. Protein ini bergerak di dalam lipid.", facts: () => [['jobs', "transpor, reseptor, enzim, pelekatan"]] },
  glyco: { text: "Glikoprotein: protein dengan rantai karbohidrat, selalu di sisi luar. Sel saling mengenali melalui glikoprotein.", facts: () => [] },
  peripheral: { text: "Protein periferal berada di permukaan membran, terikat pada kepala lipid atau protein integral, bukan di inti hidrofobik.", facts: () => [] },
  pbilayer: { text: "Inti nonpolar lapisan ganda adalah penghalangnya: meloloskan molekul nonpolar kecil dan menolak ion serta molekul polar besar.", facts: () => M.PERM.map(p => [p.name.replace(/<[^>]+>/g, ''), p.crosses]) },
  nonpolar: { text: "O₂ dan CO₂: kecil dan nonpolar, larut dalam ekor lipid dan berdifusi langsung melintas.", facts: () => [['crosses', 'freely']] },
  water: { text: "Air kecil tetapi polar. Sedikit melintasi lapisan ganda itu sendiri (salah satu dari ketiganya di sini); sebagian besar lewat akuaporin.", facts: () => [['crosses', 'slowly']] },
  polar: { text: "Glukosa besar dan polar: inti hidrofobik menolaknya. Glukosa melintas melalui protein pembawa.", facts: () => [['crosses', "hanya dengan protein"]] },
  ions: { text: "Ion membawa muatan dan selubung air; ion tidak dapat masuk ke inti nonpolar. Ion melintas melalui kanal dan pompa.", facts: () => [['crosses', "hanya dengan protein"]] },
  diffuse: { text: "Difusi: molekul bergerak acak dan melintas ke kedua arah, tetapi lebih banyak yang melintas dari sisi yang padat, sehingga gerakan netonya menuruni gradien.", facts: () => [["luar (ditampilkan)", `${M.TRANS.top}`], ["dalam (ditampilkan)", `${M.TRANS.bottom}`], ['energy', 'none']] },
  active: { text: "Pompa membawa molekul dari konsentrasi rendah ke tinggi, melawan gradien. Pompa memerlukan ATP.", facts: () => [['outside', `${M.TRANS.pumpedTop}`], ['inside', `${M.TRANS.pumpedBottom}`], ['energy', 'ATP']] },
  exocyt: { text: "Eksositosis: vesikel menyatu dengan membran plasma dan melepaskan isinya ke luar. Sel mensekresikan protein dengan cara ini.", facts: () => [["membutuhkan energi", 'yes']] },
  endocyt: { text: "Endositosis: membran melipat mengelilingi bahan dan terlepas sebagai vesikel. Fagositosis, pinositosis, dan endositosis diperantarai reseptor adalah jenis-jenisnya.", facts: () => [["membutuhkan energi", 'yes']] },
  channel: { text: "Kanal K⁺: pori yang dilapisi protein. K⁺, yang banyak di dalam, mengalir keluar melaluinya satu per satu. Kanal ini selektif: Na⁺ tidak lewat.", facts: s => [["K⁺ yang melintas (sejak awal)", `${M.kThrough(s.c)}`], ['energy', "tidak ada: pasif"]] },
  aqua: { text: "Akuaporin: kanal untuk air. Di sini sel berada dalam larutan hipotonik, sehingga air bergerak masuk.", facts: () => [["per putaran (ditampilkan)", `${M.FACIL.wPer} H₂O`]] },
  kions: { text: "Ion K⁺: banyak di dalam, sedikit di luar. Melalui kanal terbuka, ion bergerak keluar, menuruni gradiennya.", facts: () => [] },
  naions: { text: "Ion Na⁺: banyak di luar, sedikit di dalam. Kanal ini tidak meloloskannya.", facts: () => [] },
  wfile: { text: "Molekul air melewati akuaporin satu per satu, dari potensial air lebih tinggi (luar) ke lebih rendah (dalam).", facts: () => [] },
  bath: { text: "Larutan perendam: konsentrasi zat terlarutnya naik turun di atas dan di bawah konsentrasi sel.", facts: s => { const C = M.cOut(s.c); return [['concentration', `${f(C)} M`], ["Ψ = −CRT", `${f(M.psiOut(s.c))} bar`], ["ke sel hewan sekarang", M.tonicity(C, M.cIn(s.c))]]; } },
  acell: { text: "Sel hewan tidak memiliki dinding. Air bergerak masuk saat larutan hipotonik (sel membengkak), keluar saat hipertonik (sel mengerut). Zat terlarutnya tetap, sehingga konsentrasinya mengikuti volumenya.", facts: s => [["konsentrasi sel", `${f(M.cIn(s.c))} M`], ["Ψ sel", `${f(M.psiCell(s.c))} bar`], ["Ψ larutan", `${f(M.psiOut(s.c))} bar`], ['volume', `${f(M.volFactor(s.c))} × normal`]] },
  pcell: { text: "Sel tumbuhan. Dalam larutan hipotonik, sel memenuhi dindingnya dan tekanan meningkat (turgid); dalam larutan hipertonik, protoplas mengerut menjauhi dinding (plasmolisis).", facts: s => [["Ψp (tekanan)", `${f(M.plantPsiP(s.c))} bar`], ["volume protoplas", `${f(M.plantVol(s.c))} × penuh`]] },
  pump: { text: "Pompa Na⁺/K⁺: protein yang bergantian membuka ke sitoplasma dan ke luar, ditenagai fosforilasi dari ATP.", facts: s => [['now', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`]] },
  na: { text: "Na⁺: 3 dipompa keluar per siklus, melawan gradien (lebih banyak di luar).", facts: s => [["dipompa keluar", `${M.PUMP.na * M.pumpCycles(s.c)}`], ["luar / dalam", `${M.PUMP.naOut} / ${M.PUMP.naIn} mM`]] },
  k: { text: "K⁺: 2 dipompa masuk per siklus, melawan gradien (lebih banyak di dalam).", facts: s => [["dipompa masuk", `${M.PUMP.k * M.pumpCycles(s.c)}`], ["dalam / luar", `${M.PUMP.kIn} / ${M.PUMP.kOut} mM`]] },
  atp: { text: "ATP memberikan fosfat terakhirnya kepada pompa; ADP pergi. Satu ATP per siklus.", facts: s => [["ATP terpakai", `${M.pumpCycles(s.c)}`]] },
  mitoc: { text: "Mitokondria, dipotong terbuka: membran luar, membran dalam yang berlipat, dan DNA sirkularnya sendiri di matriks.", facts: () => [["luas bagian luar (gambar)", `${f(M.OUTER_AREA, 1)}`], ["luas bagian dalam (gambar)", `${f(M.INNER_AREA, 1)}`]] },
  cristae: { text: "Krista: lipatan membran dalam. Enzim penghasil ATP berada di sana, sehingga makin banyak lipatan berarti makin banyak enzim.", facts: () => [["lipatan (gambar)", `${M.MITO.n}`], ["luas dalam ÷ luas luar", `${f(M.FOLD_GAIN, 2)}`]] },
  lysoc: { text: "Lisosom: enzim hidrolitik (merah) dalam kompartemen asam, terpisah dari bagian sel lainnya.", facts: () => [["pH di dalam", `${M.LYSO.pH}`], ["pH sitosol", `${M.LYSO.cyto}`], ["rasio H⁺", `≈ ${Math.round(M.H_RATIO)}×`]] },
  cargo: { text: "Vakuola makanan menyatu dengan lisosom; polimernya dihidrolisis menjadi monomer yang dapat dipakai sel.", facts: () => [] },
  host: { text: "Inang: sel leluhur, lebih besar dari bakteri, yang memasukkannya dengan cara menelannya.", facts: () => [] },
  bact: { text: "Bakteri aerob: dipertahankan, tidak dicerna. Ia berakhir di dalam dua membran, miliknya sendiri dan satu dari inang, serta mempertahankan DNA dan cara membelahnya sendiri.", facts: s => [['now', M.endoStep(s.c)]] },
  mitos: { text: "Mitokondria: keturunan bakteri yang tertelan. Dua membran, DNA sirkular dan ribosom sendiri; membelah secara pembelahan biner.", facts: () => [] },
};
