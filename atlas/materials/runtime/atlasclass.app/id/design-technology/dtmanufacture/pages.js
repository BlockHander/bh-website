// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 8", title: "Manufaktur dan produksi", sub: "bagaimana desain menjadi produk",
    body: `
      <p class="lede">Setiap produk dibuat dengan gabungan tiga hal: memotong bahan, menambahkannya, atau membentuknya, lalu menyambung bagian-bagiannya.</p>
      <p>Bab ini membahas <b>teknik manufaktur</b> tersebut: <b>pengurangan</b> (wasting: membubut, mengefrais, mengebor), <b>penambahan</b> (pencetakan 3D), <b>pembentukan</b> (pengecoran, cetak injeksi, pembentukan vakum, ekstrusi), dan <b>penyambungan</b>, serta bagaimana mesin <b>CNC</b> dan <b>CAD/CAM</b> menghubungkan model komputer dengan mesin.</p>
      <p>Kemudian bab ini beralih ke <b>sistem produksi</b>: produksi satuan, batch, massal, dan kontinu; bagaimana biaya per unit turun seiring volume, dengan <b>titik impas</b> yang dihitung; produksi <b>ramping</b> (lean), <b>just-in-time</b>, dan <b>otomasi</b>. Bab ini ditutup dengan <b>desain untuk manufaktur</b>: merancang produk agar mudah dan murah dibuat dan dirakit.</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "Batang yang dibubut pada mesin bubut",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Pengurangan", sub: "membuang material",
    body: `
      <p class="lede">Proses <b>pengurangan</b> (wasting, subtraktif) membuat bentuk dengan membuang bahan: menggergaji, mengebor, <b>membubut</b> pada mesin bubut, <b>mengefrais</b>, merouter, memotong dengan laser.</p>
      ${tbl(['process', "cara memotongnya", 'makes'], [["<b>membubut</b>", "benda kerja berputar; pahat bergerak di sepanjangnya", "bagian bulat: poros, pin, kenop"], ["<b>mengefrais</b>", "pemotong bergigi banyak yang berputar bergerak di atas benda kerja yang diam", "permukaan datar, alur, kantong"], ["<b>mengebor</b>", "mata bor berputar menusuk masuk", 'holes'], ["<b>pemotongan laser</b>", "berkas terfokus melelehkan atau membakar satu garis", "profil datar dari lembaran"]])}
      <p>Batang aluminium ${Tn.D0} mm yang dibubut menjadi ${Tn.D1} mm sepanjang ${Tn.L} mm kehilangan</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>${r0(Tn.frac * 100)}% dari panjang batang itu, sebagai <b>serpihan logam</b> (swarf). Pada ${Tn.n} rpm, permukaannya melewati pahat dengan kecepatan π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/menit, yaitu kecepatan potong.</p>
      <p>Pengurangan itu akurat, memberi hasil akhir yang halus, dan bekerja pada hampir semua bahan padat, dari bahan baku yang mudah dibeli. Tetapi ia lambat untuk bentuk rumit dan membuang bahan (serpihan logam setidaknya dapat didaur ulang).</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "Mengecilkan sebuah batang",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Penambahan", sub: "membangun lapis demi lapis",
    body: `
      <p class="lede"><b>Manufaktur aditif</b> (pencetakan 3D) membangun komponen selapis tipis demi selapis dari model CAD, menaruh bahan hanya di tempat yang dibutuhkan komponen.</p>
      ${tbl(['process', "cara kerjanya", 'materials'], [["<b>FDM</b>", "nozel yang dipanaskan mengekstrusi benang plastik", "PLA, ABS, PETG"], ["<b>SLA</b>", "laser atau cahaya mengeraskan resin cair", "resin fotopolimer"], ["<b>SLS</b>", "laser meleburkan hamparan serbuk", "nilon, serbuk logam"]])}
      <p>Waktu cetak terutama ditentukan oleh jumlah lapisan. Komponen setinggi ${P.h} mm dengan lapisan ${P.layer} mm membutuhkan ${P.h} ÷ ${P.layer} = ${P.layers} lapisan; pada sekitar ${P.perLayer} detik per lapisan</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>Mengurangi tinggi lapisan menjadi separuhnya melipatduakan waktu tetapi menghaluskan anak tangga pada permukaan lengkung.</p>
      <p>Penambahan tidak membutuhkan perkakas, sehingga setiap komponen dapat berbeda: ideal untuk prototipe, produk satuan, dan bentuk dalam rumit yang tidak dapat dipotong atau dicetak. Ia lambat per komponen, lapisannya membuat komponen lebih lemah ke arah melintanginya, dan hasil akhirnya lebih kasar daripada pemesinan atau pencetakan.</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "Sebuah bagian dicetak lapis demi lapis",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Pengecoran dan pencetakan", sub: "bahan cair dibentuk menjadi bentuknya",
    body: `
      <p class="lede">Proses <b>pembentukan</b> membentuk bahan tanpa membuang apa pun: bahan dilelehkan lalu dibiarkan mengeras dalam cetakan, atau dilunakkan lalu ditekan, ditiup, atau ditarik menjadi bentuk.</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>Gambar ini menjalankan satu siklus <b>cetak injeksi</b>: cetakan menjepit tertutup, ulir mendorong plastik cair masuk, komponen mendingin dan mengeras, cetakan terbuka, dan pin mengeluarkan komponen. Siklus ${I.cycle} detik dengan cetakan ${I.cavities} rongga menghasilkan</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>Cetakan baja itu presisi dan mahal (ribuan sampai ratusan ribu dolar), sehingga cetak injeksi hanya menguntungkan pada volume tinggi; setelah itu, komponen murah, akurat, langsung jadi dari cetakan, dan tidak membutuhkan perakitan fitur seperti klip dan boss.</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "Satu siklus pencetakan injeksi",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Pembentukan vakum dan ekstrusi", sub: "lembaran dan profil",
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p><b>Pembentukan vakum</b>: lembaran termoplastik (HIPS, PETG, akrilik) dijepit, dipanaskan sampai lunak, dan <b>cetakan pembentuk</b> (former) naik menekannya; udara dihisap dari bawah, menarik lembaran ketat di atasnya. Former membutuhkan <b>sudut kemiringan</b> (sisi meruncing) dan sudut yang dibulatkan agar komponen dapat diangkat, dan bentuk yang dalam menipiskan lembaran. Perkakasnya murah (bahkan kayu atau MDF), sehingga cocok untuk batch kecil nampan, kemasan, dan penutup.</p>
      <p><b>Ekstrusi</b> mendesak bahan melalui <b>die</b> berbentuk, seperti pasta gigi dari tabung, membuat komponen panjang dengan penampang yang sama di sepanjangnya. Pipa plastik, bingkai jendela, profil aluminium, dan segel karet diekstrusi, lalu dipotong sesuai panjang. Prosesnya kontinu: pada ${M.EXT.speed} m per menit sebuah lini menghasilkan ${M.EXT.perHour} m per jam.</p>
      <p><b>Pembengkokan</b> dan <b>penekanan</b> juga membentuk lembaran tanpa panas (logam) atau dengan panas (pembengkokan garis pada akrilik).</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "Pembentukan vakum dan ekstrusi",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "Penyambungan", sub: "permanen dan sementara",
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p>Sambungan <b>permanen</b> tidak dapat dilepas tanpa kerusakan; sambungan <b>sementara</b> dapat, untuk perawatan, peningkatan, atau daur ulang di akhir masa pakai produk, itulah sebabnya perancang makin sering memilih sekrup dan klip daripada lem.</p>
      <p>Sambungan perekat dirancang agar lem bekerja dalam <b>geser</b> pada area yang luas. Sambungan tumpang dengan tumpang-tindih ${G.w} × ${G.l} mm dan epoksi yang baik untuk sekitar ${G.tau} MPa dalam geser menahan</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>Melipatduakan tumpang-tindih melipatduakan kekuatannya. Lem lemah terhadap <b>kupas</b> (peel), sehingga sambungan dibentuk untuk menghindarinya.</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "Paku keling, baut, dan sambungan lem",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "CNC dan CAD/CAM", sub: "dari model ke mesin",
    body: `
      <p class="lede"><b>CAD</b> (computer-aided design, desain berbantuan komputer) memodelkan komponen. Perangkat lunak <b>CAM</b> (computer-aided manufacture, manufaktur berbantuan komputer) mengubah model menjadi <b>lintasan pahat</b> (toolpath) dan menuliskannya sebagai <b>G-code</b>, gerakan bernomor yang diikuti mesin <b>CNC</b> (computer numerical control): router, mesin frais, mesin bubut, pemotong laser, dan printer 3D.</p>
      <p>Baris seperti <code>G01 X200 Y0 Z−2 F${C.feed}</code> berarti: bergerak lurus ke X = 200, Y = 0 mm, pada kedalaman 2 mm, dengan laju pemakanan ${C.feed} mm per menit.</p>
      <p>Gambar ini merouter persegi panjang ${C.w} × ${C.h} mm sedalam ${C.depth} mm dalam lintasan ${C.step} mm. Setiap lintasan menempuh keliling ${C.per} mm:</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>CNC itu akurat dan <b>dapat diulang</b>: komponen keseratus sama dengan yang pertama. Program dapat diedit dan dipakai ulang, satu operator dapat menjalankan beberapa mesin, dan bentuk rumit tidak membutuhkan keterampilan tambahan. Mesinnya mahal, dan penyetelan serta pemrograman memakan waktu, sehingga produksi sangat sedikit komponen sederhana mungkin tetap dikerjakan dengan tangan.</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "Router CNC memotong dalam beberapa lintasan",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Skala produksi", sub: "satuan, batch, massal, kontinu",
    body: `
      ${tbl(['scale', "apa itu", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Seiring skala naik, biaya setiap barang turun, karena biaya tetap perkakas, mesin, dan penyetelan dibagi oleh lebih banyak barang; tetapi sistem menjadi kurang fleksibel.</p>
      <ul>
        <li><b>Satuan</b>: tenaga kerja terampil, perkakas serbaguna, biaya per barang tinggi, persis seperti yang diinginkan klien.</li>
        <li><b>Batch</b>: jig, templat, dan cetakan membuat setiap batch lebih cepat; lini diatur ulang di antara batch, yang memakan waktu henti.</li>
        <li><b>Massal</b>: mesin khusus, lini produksi, dan pekerjaan semiterampil atau otomatis; investasi besar, biaya per barang sangat rendah.</li>
        <li><b>Kontinu</b>: pabrik beroperasi tanpa henti, karena menghentikan dan menghidupkan kembali tungku atau mesin kertas sangat mahal.</li>
      </ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "Empat skala produksi",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Biaya dan volume", sub: "grafik titik impas",
    body: `
      <p class="lede">Setiap proses punya <b>biaya tetap</b> (perkakas, penyetelan) yang dibayar sekali, dan <b>biaya variabel</b> (bahan, waktu mesin, tenaga kerja) yang dibayar untuk setiap komponen. Biaya per komponen adalah</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>Ambil sebuah rumah plastik (angka hipotetis). <b>Pencetakan 3D</b>: sekitar $${Co.fdm[0]} untuk penyetelan, $${Co.fdm[1]} per komponen. <b>Cetak injeksi</b>: cetakan seharga $${k(Co.inj[0])}, lalu $${f(Co.inj[1], 2)} per komponen. Pada 100 komponen, biayanya $${f(M.perUnit(Co.fdm, 100), 2)} dan $${f(M.perUnit(Co.inj, 100), 2)} per buah; pada 5,000, $${f(M.perUnit(Co.fdm, 5000), 2)} dan $${f(M.perUnit(Co.inj, 5000), 2)}. Keduanya impas ketika totalnya sama:</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>pada sekitar $${f(Co.c, 2)} per komponen. Di bawah sekitar ${k(Co.n)} komponen, mencetak 3D lebih murah; di atasnya, cetak injeksi menang, dan terus semakin murah karena biaya cetakannya tersebar lebih jauh. Inilah sebabnya prototipe dan batch kecil dicetak 3D atau dimesin, dan komponen produksi massal dicetak injeksi.</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "Biaya per bagian terhadap volume",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "Lean, JIT, dan otomasi", sub: "membuat produksi efisien",
    body: `
      <p class="lede">Produksi <b>ramping</b> (lean production), dari Toyota Production System, menyingkirkan segala sesuatu yang menambah biaya tanpa menambah nilai. Ia menyebut tujuh pemborosan: ${M.WASTES.join(', ')}.</p>
      <p><b>Just-in-time</b> (JIT) mengirim komponen tepat saat dibutuhkan, bukan ke gudang: sedikit uang terikat pada persediaan dan kerusakan segera terlihat, tetapi pengiriman yang terlambat menghentikan lini. Kartu <b>kanban</b> memberi tanda ketika dibutuhkan lebih banyak komponen. <b>Waktu takt</b> mengatur kecepatan lini sesuai permintaan:</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p><b>Otomasi</b> memakai mesin dan <b>robot</b> untuk pekerjaan yang berulang, presisi, berat, atau berbahaya: mengelas bodi mobil, mengecat, menumpuk di palet. Robot bekerja sepanjang waktu dengan mutu konsisten, tetapi mahal dibeli dan diprogram serta menggantikan sebagian pekerjaan; <b>cobot</b> bekerja dengan aman di samping manusia. Pada gambar, robot mengambil setiap komponen dari ban berjalan yang membawakan satu tepat saat dibutuhkan, dan menaruhnya di palet.</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "Robot mengambil dan menempatkan",
  },
  {
    kicker: "C4.1 · IB Design Technology HL", title: "Desain untuk manufaktur", sub: "lebih sedikit bagian, perakitan lebih mudah",
    body: `
      <p class="lede"><b>Desain untuk manufaktur</b> (design for manufacture, DfM) membentuk produk agar mudah dan murah dibuat; <b>desain untuk perakitan</b> (design for assembly, DfA) agar cepat disatukan. Sebagian besar biaya produk ditentukan oleh keputusan pada tahap desain.</p>
      <ul>
        <li><b>Kurangi jumlah komponen</b>: gabungkan komponen; cetak klip alih-alih menambah sekrup.</li>
        <li><b>Desain untuk proses</b>: sudut kemiringan dan ketebalan dinding yang merata untuk pencetakan; ukuran lubang standar untuk pengeboran; bentuk yang dapat dibuat oleh proses yang dipilih.</li>
        <li><b>Desain untuk bahan</b>: ukuran bahan baku standar; lebih sedikit jenis bahan, yang juga memudahkan daur ulang.</li>
        <li><b>Desain untuk perakitan</b>: komponen simetris atau berpasak jelas yang hanya cocok satu arah, fitur penempatan sendiri, perakitan dari satu arah (dari atas ke bawah).</li>
      </ul>
      <p>Rumah pelindung pada gambar (waktu adalah perkiraan umum) punya ${D.nBefore} komponen yang membutuhkan ${D.tBefore} detik untuk dirakit. Setelah dirancang ulang dengan kait jepret yang dicetak, ia punya ${D.nAfter}, dengan waktu ${D.tAfter} detik. Pada ${k(D.units)} unit setahun, itu menghemat</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>Sambungan jepret membutuhkan cetakan yang lebih rumit, yang dibayar sekali. Desain untuk pembongkaran juga mengajukan pertanyaan sebaliknya: dapatkah ia dibongkar untuk perbaikan dan daur ulang?</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "Delapan bagian didesain ulang menjadi dua",
  },
];

export const PLATES = {
  lathe: { text: "Mesin bubut: cekam menjepit dan memutar benda kerja.", facts: () => [['speed', `${Tn.n} rpm`], ["kecepatan potong", `${r0(Tn.v)} m/min`]] },
  bar: { text: `Batang aluminium ${Tn.D0} mm.`, facts: s => [['turned', `${r0(100 * M.cutAt(M.U(s, 'wasting')))}% dari ${Tn.L} mm`]] },
  tool: { text: "Pahat potong, dimajukan sepanjang batang yang berputar.", facts: () => [["kedalaman potong", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "Serpihan logam (swarf): bahan yang terpotong, berupa serpih. Limbah dari proses pengurangan.", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "Printer 3D FDM.", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "Kepala cetak menelusuri setiap lapisan.", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "Bagian yang dibangun lapis demi lapis.", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["waktu cetak", `${f(P.time, 1)} h`]] },
  barrel: { text: "Laras dan ulir yang dipanaskan: melelehkan dan menyuntikkan.", facts: () => [] },
  mold: { text: "Cetakan baja: dua belahan.", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "Hasil cetakan: plastik cair yang mengeras dalam rongga.", facts: () => [['cycle', `${I.cycle} s`], ["bagian per jam", k(I.perHour)]] },
  ejector: { text: "Pin pelontar mendorong bagian keluar.", facts: () => [] },
  former: { text: "Cetakan pembentuk, dengan sisi yang miring.", facts: () => [] },
  sheet: { text: "Lembaran termoplastik: dipanaskan, lalu ditarik ke atas cetakan pembentuk oleh vakum.", facts: () => [] },
  heater: { text: "Pemanas.", facts: () => [] },
  extrusion: { text: "Kanal-U hasil ekstrusi: satu profil di sepanjangnya.", facts: () => [['speed', `${M.EXT.speed} m/min`], ["satu jam", `${M.EXT.perHour} m`]] },
  rivet: { text: "Paku keling: sambungan permanen.", facts: () => [] },
  bolt: { text: "Mur dan baut: sambungan sementara.", facts: () => [] },
  glue: { text: "Sambungan tumpang berlem, dalam geser.", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "Bahan baku, dijepit pada meja.", facts: () => [] },
  groove: { text: "Pemotongan, diperdalam lintasan demi lintasan.", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "Spindel dan pemotong, digerakkan oleh G-code.", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `Produksi ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "Pencetakan 3D: biaya tetap rendah, biaya per komponen tinggi.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "Cetak injeksi: biaya tetap tinggi, biaya per komponen rendah.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "Titik impas: keduanya berbiaya sama per komponen.", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "Volume yang ditinjau.", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "Lengan robot industri.", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "Ban berjalan yang mengirim komponen tepat waktu.", facts: () => [] },
  pallet: { text: "Palet yang dimuat robot.", facts: () => [] },
  before: { text: "Casing semula.", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "Dirancang ulang untuk perakitan: kait jepret dicetak pada alas.", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["penghematan setahun", `${k(D.hours)} h`]] },
};
