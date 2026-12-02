// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(["pekerja <i>L</i>", ...W.map(r => r.L)], [["produk total", ...W.map(r => r.tp)], ["produk marjinal", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["produk rata-rata", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i> (peti)", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["penerimaan total", PR.tr, BE.tr, LO.tr], ["biaya eksplisit", PR.explicit, BE.explicit, LO.explicit], ["biaya implisit", M.IMP, M.IMP, M.IMP],
  ["laba akuntansi", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["laba ekonomi", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "Bab 3", title: "Produksi, biaya, dan model persaingan sempurna", sub: "biaya dan perusahaan kompetitif",
    body: `
      <p class="lede">Perusahaan mengubah input menjadi output, membayarnya, dan memilih berapa banyak yang dibuat. Dalam pasar persaingan sempurna ia tidak memilih harganya: pasarlah yang menetapkannya.</p>
      <p>Gambar ini menunjukkan pasar stroberi hipotetis di kiri dan satu dari ${farms(n0)} petani identiknya di kanan. Penawaran dan permintaan pasar menentukan harga, ${usd(BE.P)} per peti; garis biru putus-putus meneruskannya ke petani, yang dapat menjual peti sebanyak yang ia mau pada harga itu dan tidak satu pun pada harga yang lebih tinggi. Petani membuat ${BE.q} peti sehari, di titik harga bertemu biaya marjinalnya (merah).</p>
      <p>Lalu permintaan naik. Harga melonjak menjadi ${usd(PR.P)}, petani membuat lebih banyak, dan memperoleh laba ekonomi (persegi panjang merah). Laba itu menarik petani baru masuk, penawaran bergeser ke kanan, dan harga kembali turun ke ${usd(BE.P)}, titik terendah biaya total rata-rata petani. Ketika permintaan turun, kerugian mendorong petani keluar sampai harga kembali lagi.</p>
      <p>Bab ini membangun gambaran itu dari dasar: apa yang ditambahkan satu pekerja lagi pada output (3.1), berapa biaya output dalam jangka pendek (3.2) dan jangka panjang (3.3), apa yang dimaksud ekonom dengan laba (3.4), bagaimana perusahaan memilih outputnya (3.5), kapan ia tutup atau pergi (3.6), dan mengapa pasar persaingan sempurna berakhir efisien (3.7). Setiap biaya di halaman-halaman ini berasal dari jadwal biaya satu petani, sehingga angkanya cocok dari halaman ke halaman. Ini adalah Unit 3 AP Microeconomics, 22–25% dari bagian pilihan ganda, unit terbesar dalam ujian.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "Pasar menetapkan harga; petani menerimanya",
  },
  {
    kicker: '3.1', title: "Fungsi produksi", sub: "input masuk, output keluar",
    body: `
      <p class="lede"><b>Fungsi produksi</b> menyatakan berapa banyak output yang diperoleh perusahaan dari setiap kombinasi input.</p>
      <p>Ekonom membagi waktu menurut apa yang dapat diubah perusahaan:</p>
      <ul>
        <li>Dalam <b>jangka pendek</b> setidaknya satu input <b>tetap</b>, biasanya modal: bangunan, mesin. Perusahaan mengubah output dengan mengubah input <b>variabel</b>-nya, seperti tenaga kerja.</li>
        <li>Dalam <b>jangka panjang</b> setiap input bersifat variabel: perusahaan dapat membangun pabrik yang lebih besar, atau menutup satu. Tidak ada input tetap.</li>
      </ul>
      <p>Jangka pendek bukanlah sejumlah bulan tertentu. Sebuah food truck dapat melipatgandakan dapurnya dalam seminggu; pabrik baja membutuhkan bertahun-tahun.</p>
      <p>Sebuah toko roti hipotetis memiliki satu dapur dan oven (tetap) dan mempekerjakan tukang roti (variabel). <b>Produk total</b> (TP) adalah outputnya untuk setiap jumlah pekerja:</p>
      ${workTable}
      <p>Gambar ini menelusuri TP, mempekerjakan satu pekerja pada satu waktu (anak tangga merah adalah tambahan dari pekerja itu). Output naik curam pada awalnya, lalu lebih lambat, mencapai puncak ${M.TPMAX.tp} roti dengan ${M.TPMAX.L} pekerja, dan turun ketika pekerja ke-${M.TPMAX.L + 1} memadati dapur.</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "Produk total saat pekerja dipekerjakan",
  },
  {
    kicker: '3.1', title: "Produk marjinal dan produk rata-rata", sub: "hasil marjinal yang menurun",
    body: `
      <p class="lede"><b>Produk marjinal</b> (MP) adalah tambahan output dari satu unit input lagi: MP = ΔTP ÷ ΔL. <b>Produk rata-rata</b> (AP) adalah output per unit input: AP = TP ÷ L.</p>
      <p>Pekerja ke-1 toko roti menambah ${W[1].mp} roti, ke-2 ${W[2].mp}, ke-3 ${W[3].mp}: MP naik selama pekerja <b>berspesialisasi</b>, satu mengaduk, satu membentuk, satu di oven. Pekerja ke-${M.DMR} hanya menambah ${W[M.DMR].mp}, lalu ${W[M.DMR + 1].mp}, ${W[M.DMR + 2].mp}, dan ${f(W[M.DMR + 3].mp, 0)}.</p>
      <p>Penurunan itu adalah <b>hasil marjinal yang menurun</b> (diminishing marginal returns): ketika perusahaan menambah satu input sementara input lain tetap, setiap unit tambahan pada akhirnya menambah output lebih sedikit daripada sebelumnya. Para pekerja berbagi dapur dan oven yang sama. Ini adalah gagasan jangka pendek; dalam jangka panjang toko roti dapat membangun dapur kedua.</p>
      <p>Pada grafik bawah MP (merah) digambar di tengah antara jumlah pekerja, karena MP setiap pekerja adalah perubahan di antara keduanya. Tiga hal yang dapat dibaca darinya:</p>
      <ul>
        <li>Selama MP positif, TP naik; TP tertinggi di titik MP mencapai nol; MP negatif (pekerja ke-${M.PF.n}, ${f(W[M.PF.n].mp, 0)}) membuat TP turun.</li>
        <li>Ketika MP di atas AP ia menarik rata-rata naik; di bawahnya, turun. Jadi <b>MP memotong AP di titik maksimum AP</b>: ${g(M.APMAX.ap)} roti per pekerja dengan ${M.APMAX.L} pekerja.</li>
        <li>Hasil marjinal yang menurun dimulai di titik MP memuncak, bukan di titik MP menjadi negatif.</li>
      </ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "MP naik, lalu menurun, dan memotong AP di puncaknya",
  },
  {
    kicker: '3.2', title: "Biaya tetap, variabel, dan total", sub: "berapa biaya output dalam jangka pendek",
    body: `
      <p class="lede">Dalam jangka pendek <b>biaya total</b> perusahaan adalah <b>biaya tetap</b> ditambah <b>biaya variabel</b>: TC = TFC + TVC.</p>
      <ul>
        <li><b>Biaya tetap</b> tidak berubah menurut output: sewa tanah, asuransi, pinjaman untuk gudang pengemasan. Biaya ini sama pada setiap output, <i>termasuk nol</i>: petani yang tidak memetik apa pun tetap membayarnya.</li>
        <li><b>Biaya variabel</b> naik menurut output: upah pemetik, peti, bahan bakar. Output nol, biaya variabel nol.</li>
      </ul>
      <p>Mulai sekarang, sebuah kebun stroberi hipotetis. Biaya hariannya:</p>
      ${totTable}
      <p>TFC adalah garis datar di ${usd(M.C.fc)}. TVC mulai dari nol dan naik, pelan-pelan pada awalnya, lalu makin cepat. TC adalah TVC yang terangkat sebesar ${usd(M.C.fc)}: kedua kurva memiliki bentuk dan kemiringan yang sama pada setiap output, dan selisih di antaranya selalu TFC. Batang pada gambar menumpuk kedua bagian pada output yang sedang dibuat petani.</p>
      <p>Dalam jangka panjang tidak ada biaya tetap: setiap biaya bersifat variabel (3.3).</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "TC adalah TVC yang diangkat oleh TFC",
  },
  {
    kicker: '3.2', title: "Biaya rata-rata dan marjinal", sub: "MC memotong AVC dan ATC di titik terendahnya",
    body: `
      <p class="lede"><b>Biaya marjinal</b> adalah tambahan biaya dari satu unit lagi: MC = ΔTC ÷ ΔQ. <b>Biaya rata-rata</b> adalah biaya per unit: AFC = TFC ÷ Q, AVC = TVC ÷ Q, ATC = TC ÷ Q = AFC + AVC.</p>
      ${avgTable}
      <p>Karena TFC tidak pernah berubah, MC juga ΔTVC ÷ ΔQ: dari ${C[7].q} ke ${C[8].q} peti, TC naik ${C[7].tc} → ${C[8].tc} dan TVC ${C[7].vc} → ${C[8].vc}, keduanya sebesar ${C[8].mc}.</p>
      <ul>
        <li><b>AFC</b> turun pada setiap output: ${usd(M.C.fc)} yang sama tersebar pada lebih banyak peti.</li>
        <li><b>MC</b> turun, lalu naik: titik terendahnya pada ${M.MCMIN.q} peti (${usd(M.MCMIN.c)} pada kurva). Titik merah adalah MC tabel, digambar di tengah antara output.</li>
        <li><b>AVC</b> dan <b>ATC</b> berbentuk U. Selisih di antaranya adalah AFC, sehingga menyempit seiring output bertambah.</li>
      </ul>
      <p>Yang marjinal menarik yang rata-rata. Selama MC di bawah suatu rata-rata, ia menyeret rata-rata turun; begitu MC di atasnya, ia menariknya naik. Jadi <b>MC memotong AVC dan ATC di titik minimumnya</b>: AVC pada ${M.SHUT.q} peti, ${usd(M.SHUT.c)}; ATC pada ${M.BE.q} peti, ${usd(M.BE.c)}. Gambarlah demikian dalam ujian: MC naik melewati dasar setiap U, dasar AVC di kiri dan di bawah dasar ATC.</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "MC melewati dasar AVC dan ATC",
  },
  {
    kicker: '3.2', title: "Mengapa biaya marjinal naik", sub: "dan apa yang menggeser kurva biaya",
    body: `
      <p class="lede">Biaya marjinal adalah cermin dari produk marjinal. Hasil marjinal yang menurun membuat kurva MC miring ke atas.</p>
      <p>Kembali ke toko roti, setiap pekerja berbiaya ${usd(M.PF.wage)} sehari. Tambahan biaya satu roti adalah upah dibagi roti yang ditambahkan pekerja itu, MC = <i>w</i> ÷ MP:</p>
      <ul>
        <li>mempekerjakan pekerja ke-3 (MP ${W[3].mp}): ${M.PF.wage} ÷ ${W[3].mp} = ${usd(mcw(3))} per roti;</li>
        <li>ke-5 (MP ${W[5].mp}): ${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))};</li>
        <li>ke-6 (MP ${W[6].mp}): ${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}.</li>
      </ul>
      <p>Ketika MP naik, MC turun: itulah bagian MC yang menurun, dari <b>spesialisasi dan pembagian kerja</b>, para pekerja yang masing-masing mengerjakan satu tugas dengan baik. Ketika MP menurun, MC naik.</p>
      <p>Kurva biaya bergeser ketika biaya input atau produktivitasnya berubah. Gambar ini menjalankan tiga kasus terhadap kurva petani (abu-abu):</p>
      <ul>
        <li><b>Input variabel lebih mahal</b> (upah naik ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}%): MC, AVC, dan ATC bergeser naik. AFC tidak bergerak.</li>
        <li><b>Biaya tetap naik</b> (sewa naik ${usd(M.SHIFTS.cases[1].df)} sehari): hanya AFC dan ATC yang bergeser naik. MC dan AVC tidak bergerak, karena hanya menghitung biaya variabel.</li>
        <li><b>Produktivitas naik</b> (teknologi lebih baik, pekerja lebih terampil): setiap peti memerlukan lebih sedikit input, sehingga MC, AVC, dan ATC bergeser turun.</li>
      </ul>
      <p>Kasus kedua adalah favorit AP: pajak lump-sum atau biaya lisensi adalah biaya tetap, sehingga tidak mengubah MC, dan dengan demikian output yang memaksimalkan laba (3.5) tetap.</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "Upah, sewa, teknologi",
  },
  {
    kicker: '3.3', title: "Biaya jangka panjang", sub: "skala ekonomi dan skala efisien minimum",
    body: `
      <p class="lede">Dalam jangka panjang perusahaan dapat mengubah setiap input, sehingga semua biaya bersifat variabel. Ia memilih ukuran pabriknya.</p>
      <p>Setiap ukuran pabrik memiliki kurva ATC jangka pendeknya sendiri (abu-abu). Kurva <b>biaya total rata-rata jangka panjang</b> (LRATC, merah) adalah biaya per unit terendah pada setiap output ketika perusahaan dapat memilih ukuran apa pun: ia berjalan di bawah semuanya, menyentuh masing-masing.</p>
      <p>Bentuknya berasal dari <b>skala hasil</b> (returns to scale), apa yang terjadi pada output ketika setiap input tumbuh dengan proporsi yang sama:</p>
      <ul>
        <li><b>Skala hasil meningkat</b>: gandakan setiap input, output lebih dari dua kali lipat. Biaya per unit turun: <b>skala ekonomi</b>. Perusahaan yang lebih besar dapat mengkhususkan pekerja dan manajer, memakai mesin yang lebih besar dan efisien, dan membeli input dalam jumlah besar.</li>
        <li><b>Skala hasil konstan</b>: output dua kali lipat; LRATC datar.</li>
        <li><b>Skala hasil menurun</b>: output kurang dari dua kali lipat. Biaya per unit naik: <b>disekonomi skala</b>. Perusahaan yang sangat besar sulit dikoordinasikan; manajer kehilangan jejak apa yang terjadi di bawah mereka.</li>
      </ul>
      <p>Output terkecil tempat LRATC mencapai titik terendahnya adalah <b>skala efisien minimum</b> (MES): di sini ${M.LR.mes} peti sehari, pada ${usd(M.LR.min)} per peti. Pabrik milik petani sendiri (biru, dari jadwal biayanya) menyentuh LRATC tepat di sana.</p>
      <p>MES membantu menentukan berapa banyak perusahaan yang dimuat sebuah pasar. Pembeli menginginkan ${M.E0.Q.toFixed(0)} ribu peti sehari pada ${usd(M.LR.min)}, cukup untuk ${farms(n0)} petani pada skala efisien minimum: banyak perusahaan kecil, seperti yang dibutuhkan persaingan sempurna. Di tempat MES besar dibandingkan permintaan seluruh pasar, seperti dalam pembuatan pesawat, hanya beberapa perusahaan yang dapat berproduksi dengan biaya rendah, dan pasar terkonsentrasi (Bab 4).</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "LRATC di bawah setiap ukuran pabrik",
  },
  {
    kicker: '3.4', title: "Jenis-jenis laba", sub: "akuntansi, ekonomi, dan normal",
    body: `
      <p class="lede">Laba adalah penerimaan dikurangi biaya, tetapi biaya yang mana? Akuntan mengurangkan <b>biaya eksplisit</b>, uang yang dikeluarkan. Ekonom juga mengurangkan <b>biaya implisit</b>: biaya peluang dari sumber daya yang sudah dimiliki pemilik.</p>
      <ul>
        <li><b>Laba akuntansi</b> = penerimaan total − biaya eksplisit.</li>
        <li><b>Laba ekonomi</b> = penerimaan total − biaya eksplisit − biaya implisit = laba akuntansi − biaya implisit.</li>
      </ul>
      <p>Pemilik kebun mengerjakan kebun itu sendiri, melepas pekerjaan di tempat lain yang bergaji ${usd(M.IMPLICIT.wage)} sehari, dan menanamkan tabungan yang akan menghasilkan bunga ${usd(M.IMPLICIT.interest)} sehari. Biaya implisitnya, ${usd(M.IMP)} sehari, adalah bagian dari biaya tetap kebun. Pada tiga harga:</p>
      ${profTable}
      <p>Pada ${usd(BE.P)} laba akuntansi kebun, ${usd(BE.acct)}, tepat membayar biaya implisitnya: laba ekonomi nol. Itulah <b>laba normal</b>, imbal hasil yang tepat mempertahankan pemilik dalam bisnis ini daripada bisnis terbaik berikutnya. Perusahaan yang memperoleh laba ekonomi nol sama baiknya dengan di tempat lain mana pun.</p>
      <p>Perusahaan menanggapi laba <b>ekonomi</b>, bukan laba akuntansi. Pada ${usd(LO.P)} kebun menunjukkan kerugian akuntansi sebesar ${usd(-LO.acct)}, tetapi kerugian ekonominya, ${usd(-LO.profit)}, yang memberi tahu pemilik bahwa ia akan lebih baik di tempat lain. Bisnis dapat menunjukkan laba akuntansi namun tetap merugi dalam pengertian ekonomi; pemiliknya akan meninggalkannya dalam jangka panjang (3.6).</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "Penerimaan, biaya, dan dua jenis laba",
  },
  {
    kicker: '3.5', title: "Memaksimalkan laba", sub: "berproduksi di titik MR = MC",
    body: `
      <p class="lede">Perusahaan memperoleh laba terbesar pada output di mana <b>penerimaan marjinal sama dengan biaya marjinal</b>: MR = MC.</p>
      <p><b>Penerimaan marjinal</b> adalah tambahan penerimaan dari satu unit lagi, ΔTR ÷ ΔQ. Petani di pasar kompetitif menjual setiap peti pada harga pasar, sehingga MR-nya adalah harga, di sini ${usd(M.MAXP)}.</p>
      <p>Pikirkan satu peti pada satu waktu. Jika peti berikutnya menambah penerimaan lebih besar daripada biaya (MR &gt; MC), membuatnya menaikkan laba: buatlah. Jika menambah biaya lebih besar (MR &lt; MC), ia menurunkan laba: jangan. Jadi perluas sampai MR = MC.</p>
      ${maxTable}
      <p>Peti ke-${C[9].q} berbiaya ${usd(C[9].mc)} dan membawa ${usd(M.MAXP)}: buatlah. Peti ke-${C[10].q} berbiaya ${usd(C[10].mc)}: laba turun dari ${usd(maxRows[4][3])} menjadi ${usd(maxRows[5][3])}. Dengan tabel, produksi unit terakhir yang MR ≥ MC.</p>
      <p>Grafik kiri menunjukkan jawaban yang sama dalam total: laba adalah selisih antara TR dan TC (merah), terbesar pada ${PR.q} peti, di mana kedua kurva sejajar: kemiringan TR adalah MR, kemiringan TC adalah MC.</p>
      <p>MR = MC menemukan output yang <i>terbaik</i>; ia tidak menjanjikan laba. Yang terbaik bisa berupa kerugian, jika harga rendah (3.6). Dan MR = MC berlaku di tempat MC menaik: di tempat MC menurun melewati MR, satu unit lagi masih menambah laba.</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "Selisih terlebar ada di MR = MC",
  },
  {
    kicker: '3.6', title: "Berproduksi atau tutup", sub: "keputusan jangka pendek",
    body: `
      <p class="lede">Dalam jangka pendek perusahaan terus berproduksi selama harga menutup biaya variabel rata-ratanya. Jika harga jatuh di bawah AVC minimum, ia tutup.</p>
      <p>Perusahaan yang <b>tutup</b> tidak menghasilkan apa-apa tetapi tetap membayar biaya tetapnya: kerugiannya adalah TFC. Jadi pertanyaannya adalah apakah berproduksi merugi lebih sedikit daripada itu. Memang demikian setiap kali penerimaan menutup biaya variabel (TR ≥ TVC, atau P ≥ AVC): setiap dolar di atas AVC menyumbang pada biaya tetap.</p>
      <ul>
        <li><b>P &gt; ATC</b> (${usd(PR.P)}): laba ekonomi. Produksi ${PR.q} peti.</li>
        <li><b>P = ATC min</b> (${usd(BE.P)}): <b>titik impas</b>, ${BE.q} peti. Laba normal, laba ekonomi nol.</li>
        <li><b>AVC min ≤ P &lt; ATC</b> (${usd(LO.P)}): rugi, tetapi tetap berproduksi. Pada ${LO.q} peti penerimaan adalah ${usd(LO.tr)} dibanding biaya variabel ${usd(C[LO.q].vc)}, menyisakan ${usd(LO.tr - C[LO.q].vc)} untuk biaya tetap ${usd(M.C.fc)}. Kerugian, ${usd(-LO.profit)}, lebih baik daripada ${usd(M.C.fc)} jika tutup.</li>
        <li><b>P &lt; AVC min</b> (${usd(SH.P)}): <b>tutup</b>. Tidak ada output yang menutup biaya variabel; setiap peti memperdalam kerugian. Rugilah sebesar ${usd(M.C.fc)} dan tidak lebih.</li>
      </ul>
      <p><b>Titik penutupan</b> (shutdown point) adalah minimum AVC, (${M.SHUT.q} peti, ${usd(M.SHUT.c)}). Jadi <b>kurva penawaran jangka pendek</b> perusahaan adalah kurva MC-nya di atas AVC minimum: pada setiap harga ia menawarkan di titik P = MC, dan tidak sama sekali di bawah ${usd(M.SHUT.c)}. Menjumlahkan MC semua petani menghasilkan kurva penawaran pasar.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "Laba, impas, rugi, tutup",
  },
  {
    kicker: '3.6', title: "Masuk atau keluar", sub: "keputusan jangka panjang",
    body: `
      <p class="lede">Dalam jangka panjang, tanpa hambatan masuk atau keluar, perusahaan masuk ke pasar yang memiliki laba ekonomi dan meninggalkan pasar yang diperkirakan merugi secara ekonomi.</p>
      <p>Perhatikan lingkaran pada gambar, dengan setiap petani sama seperti petani kita:</p>
      <ol>
        <li>Pasar mulai dari ekuilibrium jangka panjang: ${farms(n0)} petani, harga ${usd(M.E0.P)}, ${M.E0.Q.toFixed(0)} ribu peti sehari. Setiap petani impas.</li>
        <li>Permintaan naik ${M.MK.s} ribu peti pada setiap harga. Dalam jangka pendek jumlah petani tetap, sehingga harga naik menjadi ${usd(M.ESR.P)} dan setiap petani membuat ${PR.q} peti untuk laba ekonomi sebesar ${usd(PR.profit)} sehari.</li>
        <li>Laba itu adalah sinyal: sumber daya memperoleh lebih banyak di sini daripada di tempat lain. Petani baru <b>masuk</b>, penawaran pasar bergeser ke kanan, dan harga turun, sampai kembali ke ${usd(M.ELR.P)}, minimum ATC, dan laba hilang. Kini ${farms(n1)} petani membuat ${M.ELR.Q.toFixed(0)} ribu peti.</li>
        <li>Permintaan turun kembali. Dengan industri yang lebih besar, harga turun menjadi ${usd(M.ELO.P)}: setiap petani rugi ${usd(-LO.profit)} sehari, tetapi menutup AVC, sehingga untuk sementara terus berproduksi.</li>
        <li>Dalam jangka panjang, kerugian mendorong petani untuk <b>keluar</b>. Penawaran bergeser ke kiri sampai harga kembali ${usd(M.E0.P)}.</li>
      </ol>
      <p>Masuk dan keluar menggeser <b>kurva penawaran pasar</b>; setiap perusahaan hanya bergeser sepanjang MC-nya sendiri. Keduanya berhenti hanya ketika laba ekonomi nol, sehingga perusahaan kompetitif hanya memperoleh laba normal dalam jangka panjang.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "Laba menarik masuk; kerugian mendorong keluar",
  },
  {
    kicker: '3.7', title: "Persaingan sempurna", sub: "penerima harga: P = MR = AR = D",
    body: `
      <p class="lede">Pasar <b>persaingan sempurna</b> memiliki banyak perusahaan kecil yang menjual produk identik, tanpa hambatan masuk atau keluar. Tidak ada satu perusahaan pun yang memiliki kekuatan pasar.</p>
      <ul>
        <li><b>Banyak penjual</b>, masing-masing terlalu kecil untuk mengubah harga pasar; dan banyak pembeli.</li>
        <li><b>Produk identik (terstandar)</b>: stroberi satu petani sama baiknya dengan petani lain.</li>
        <li><b>Masuk dan keluar bebas</b>, dan pembeli serta penjual yang mengetahui harga.</li>
      </ul>
      <p>Jadi setiap perusahaan adalah <b>penerima harga</b> (price taker). Ia dapat menjual sebanyak yang ia mau pada harga pasar, dan tidak sama sekali di atasnya: pembeli akan pergi ke petani sebelah. Kurva permintaannya <b>elastis sempurna</b>, garis mendatar pada harga pasar.</p>
      <p>Setiap peti dijual dengan harga yang sama, sehingga masing-masing menambah harga itu pada penerimaan (MR = P) dan penerimaan per peti juga harga itu (AR = TR ÷ Q = P). Bagi perusahaan kompetitif, <b>P = MR = AR = D</b>: satu garis.</p>
      <p>Ujian AP memintanya sebagai <b>grafik berdampingan</b>, seperti pada gambar. Pasar (kiri) memiliki permintaan menurun dan penawaran menaik; perpotongannya menentukan harga. Teruskan harga itu ke perusahaan (kanan) sebagai garis MR = D mendatar, lalu tandai output di titik ia bertemu MC. Beri label kuantitas pasar <i>Q</i><sub>M</sub> dan kuantitas perusahaan <i>Q</i><sub>F</sub>: ${BE.q} peti milik petani adalah bagian kecil dari ${M.E0.Q.toFixed(0)} ribu milik pasar.</p>
      <p>Harga menyampaikan informasi: harga pasar memberi tahu setiap petani berapa nilai satu peti lagi bagi pembeli, dan petani berproduksi sampai biaya marjinalnya mencapai harga itu. Tidak ada petani yang perlu tahu hal lain.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "Berdampingan: pasar dan perusahaan",
  },
  {
    kicker: '3.7', title: "Laba dan rugi pada grafik", sub: "sebuah persegi panjang: (P − ATC) × Q",
    body: `
      <p class="lede">Pada grafik perusahaan, laba atau rugi ekonomi berupa persegi panjang: tingginya adalah selisih antara harga dan ATC pada output yang dipilih, lebarnya adalah output.</p>
      <p>Laba = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>. Untuk mengarsirnya: cari Q di titik MR = MC; naik ke ATC pada Q itu; persegi panjang membentang di antara garis harga dan ATC itu, dari nol sampai Q.</p>
      <ul>
        <li>Pada ${usd(PR.P)}: ${PR.q} peti, ATC ${usd(PR.atc)}. Laba (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}, sama dengan TR − TC = ${PR.tr} − ${PR.tc}. Persegi panjang berada di atas ATC, di bawah harga.</li>
        <li>Pada ${usd(BE.P)}: ${BE.q} peti, ATC ${usd(BE.atc)}. Tidak ada persegi panjang: laba ekonomi nol.</li>
        <li>Pada ${usd(LO.P)}: ${LO.q} peti, ATC ${usd(LO.atc)}. Rugi (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}. Persegi panjang berada di bawah ATC, di atas harga.</li>
      </ul>
      <p>Kesalahan yang umum: memakai output di titik P = ATC atau di titik ATC terendah (perusahaan berproduksi di titik MR = MC); mengukur tinggi sampai AVC, bukan ATC; atau membaca ATC pada output yang salah.</p>
      <p>Dengan kerugian, petani tetap berproduksi ketika P ≥ AVC. Pada ${usd(LO.P)}, AVC pada ${LO.q} peti adalah ${usd(LO.avc)}, di bawah harga, sehingga berproduksi rugi ${usd(-LO.profit)} sedangkan tutup akan rugi ${usd(M.C.fc)}.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "Persegi panjang laba atau rugi",
  },
  {
    kicker: '3.7', title: "Ekuilibrium jangka panjang dan efisiensi", sub: "P = MC = ATC min",
    body: `
      <p class="lede">Dalam ekuilibrium jangka panjang, pasar persaingan sempurna <b>efisien secara alokatif</b> sekaligus <b>efisien secara produktif</b>, dan setiap perusahaan memperoleh laba ekonomi nol.</p>
      <ul>
        <li><b>Efisiensi alokatif</b>: pasar membuat kuantitas yang paling dihargai masyarakat, di titik manfaat marjinal unit terakhir sama dengan biaya marjinalnya. Permintaan mengukur manfaat marjinal pembeli; penawaran, biaya marjinal perusahaan. Pada ekuilibrium harga sama dengan keduanya: <b>P = MB = MC</b>, di sini ${usd(M.E0.P)} pada ${M.E0.Q.toFixed(0)} ribu peti. Menjauh darinya, batang merah adalah selisihnya: melewati ekuilibrium sebuah peti berbiaya lebih besar daripada nilainya bagi pembeli; sebelum mencapainya, peti yang bernilai lebih besar daripada biayanya tidak dibuat.</li>
        <li><b>Efisiensi produktif</b>: barang dibuat dengan biaya serendah mungkin, pada minimum ATC. Dalam jangka panjang masuk dan keluar memaksa harga ke ATC minimum, dan setiap perusahaan berproduksi di sana: <b>P = ATC min</b>, ${BE.q} peti pada ${usd(BE.atc)}. Pada output lain mana pun (batang merah pada petani) setiap peti akan berbiaya lebih besar.</li>
        <li><b>Laba ekonomi nol</b>: P = ATC. Hanya laba normal.</li>
      </ul>
      <p>Ketiganya berlaku bersama di satu titik: <b>P = MR = MC = ATC min</b>. Efisiensi alokatif berlaku juga pada ekuilibrium jangka pendek, karena setiap perusahaan sudah berproduksi di titik P = MC; efisiensi produktif menunggu jangka panjang, ketika masuk dan keluar membawa harga ke ATC minimum.</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = ATC min",
  },
  {
    kicker: '3.7', title: "Biaya tetap, meningkat, dan menurun", sub: "kurva penawaran jangka panjang",
    body: `
      <p class="lede">Tempat harga menetap setelah masuknya perusahaan bergantung pada apakah pertumbuhan industri mengubah biaya perusahaan-perusahaannya. <b>Kurva penawaran jangka panjang</b> (LRS) menghubungkan ekuilibrium jangka panjang.</p>
      <p>Pada gambar permintaan naik dari D<sub>0</sub> ke D<sub>1</sub>. Harga pertama-tama melonjak sepanjang penawaran jangka pendek ke ${usd(M.ESR.P)}; lalu perusahaan masuk. Tempat ia berakhir bergantung pada industrinya:</p>
      <ul>
        <li><b>Industri biaya tetap</b>: masuknya perusahaan tidak mengubah harga input, sehingga ATC setiap perusahaan tetap dan harga kembali ke ${usd(M.LRS.P[0])}. LRS <b>mendatar</b>; output naik menjadi ${M.LRS_Q[0].toFixed(0)} ribu peti.</li>
        <li><b>Industri biaya meningkat</b>: perusahaan baru menawar naik input yang langka (lahan pertanian, pemetik), menggeser kurva biaya setiap perusahaan ke atas. Harga jangka panjang yang baru lebih tinggi, ${usd(M.LRS.P[1])}. LRS <b>miring ke atas</b>; output ${M.LRS_Q[1].toFixed(0)} ribu.</li>
        <li><b>Industri biaya menurun</b>: industri yang lebih besar menurunkan biaya perusahaan-perusahaannya, misalnya ketika pemasok input khusus tumbuh dan menjadi lebih murah. Harga yang baru lebih rendah, ${usd(M.LRS.P[2])}. LRS <b>miring ke bawah</b>; output ${M.LRS_Q[2].toFixed(0)} ribu.</li>
      </ul>
      <p>Dalam setiap kasus perusahaan berakhir pada minimum ATC (baru) mereka dengan laba ekonomi nol: harga jangka panjang ditentukan oleh di bagian mana pada biaya jangka panjangnya industri beroperasi. Sebagian besar bab ini mengasumsikan biaya tetap; banyak industri yang memakai input langka adalah industri biaya meningkat.</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "Mendatar, naik, turun",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `Kurva biaya petani, dari jadwal biayanya. MC (merah) memotong AVC di titik minimumnya (${M.SHUT.q} peti, ${usd(M.SHUT.c)}) dan ATC di titik minimumnya (${M.BE.q} peti, ${usd(M.BE.c)}).`, facts: () => [["AVC min", usd(M.SHUT.c)], ["ATC min", usd(M.BE.c)], ["biaya tetap", usd(M.C.fc)]] },
  [`${K}price`]: { text: "Harga yang diterima petani dari pasar: permintaan, penerimaan marjinal, dan penerimaan rata-ratanya, satu garis mendatar. Ia berproduksi di titik garis itu bertemu MC.", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "Laba atau rugi ekonomi: (P − ATC) × Q pada output di mana P = MC. Di atas ATC laba; di bawahnya, rugi.", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= laba", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `Permintaan pasar stroberi: Qd = ${M.MK.A} − P, dalam ribu peti sehari, bergeser ketika selera, pendapatan, atau penentu lain berubah.`, facts: s => [["bergeser sebesar", `${f(side(s).s, 0)} ribu peti`]] },
  msup: { text: "Penawaran pasar jangka pendek: MC setiap petani di atas AVC minimum, dikali jumlah petani. Masuknya petani menggesernya ke kanan; keluarnya, ke kiri.", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["masing-masing membuat", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "Ekuilibrium pasar: harga yang diterima setiap petani.", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} ribu peti`], ['now', a.phase]]; } },
  edem: { text: "Permintaan pasar: yang bersedia dibayar pembeli untuk satu peti lagi, manfaat marjinal mereka.", facts: () => [["saat setimbang", usd(M.E0.P)]] },
  esup: { text: `Penawaran pasar: biaya marjinal ${farms(n0)} petani dijumlahkan.`, facts: () => [["saat setimbang", usd(M.E0.P)]] },
  eeq: { text: "Ekuilibrium jangka panjang: P = MB = MC, kuantitas yang efisien secara alokatif.", facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} ribu peti`]] },
  elost: { text: "Sebuah penyelidik di luar ekuilibrium. Di pasar, selisih antara manfaat marjinal dan biaya marjinal; di petani, seberapa jauh ATC di atas minimumnya.", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["Q pasar", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["Q petani", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "Produk total: output toko roti untuk setiap jumlah pekerja, dengan dapurnya tetap.", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "Produk marjinal: tambahan roti dari satu pekerja lagi. Naik, lalu menurun, dan menjadi negatif.", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "Produk rata-rata: roti per pekerja. MP memotongnya di puncaknya.", facts: () => [["AP tertinggi", `${g(M.APMAX.ap)} pada ${M.APMAX.L} pekerja`]] },
  workers: { text: "Input variabel: tukang roti, dipekerjakan satu per satu di dapur berukuran tetap.", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `${usd(M.PF.wage)} sehari`]] },
  totals: { text: `Biaya tetap, variabel, dan total. TC dan TVC berbentuk sama, terpaut ${usd(M.C.fc)}.`, facts: () => [['TFC', usd(M.C.fc)], ["TVC pada 8", usd(C[8].vc)], ["TC pada 8", usd(C[8].tc)]] },
  stack: { text: "Biaya total pada output saat ini: biaya variabel (biru) di bawah biaya tetap (abu-abu).", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "Biaya marjinal: kemiringan TC (dan TVC). Titik merah: MC tabel, di tengah antara output.", facts: () => [["MC terendah", `${usd(M.MCMIN.c)} pada ${M.MCMIN.q} peti`], ["memotong AVC", `${M.SHUT.q} crates`], ["memotong ATC", `${M.BE.q} crates`]] },
  avgs: { text: "ATC (tinta), AVC (biru), dan AFC (abu-abu). Selisih antara ATC dan AVC adalah AFC.", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "MC memotong AVC dan ATC di titik terendahnya.", facts: () => [["AVC min", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["ATC min", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "Setiap biaya per unit pada output saat ini.", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "Kurva biaya petani sebelum perubahan apa pun.", facts: () => [["AVC min", usd(M.SHUT.c)], ["ATC min", usd(M.BE.c)]] },
  shifted: { text: "Kurva biaya setelah perubahan. Harga input variabel menggeser MC, AVC, dan ATC; biaya tetap hanya menggeser AFC dan ATC.", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["MC pada 8 peti", usd(M.mc(8, a.k))], ["ATC pada 8 peti", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "Biaya total rata-rata jangka panjang: biaya per peti terendah pada setiap output ketika semua input dapat berubah.", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} peti (MES)`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "Kurva ATC jangka pendek untuk ukuran pabrik lain. LRATC menyentuh masing-masing dari bawah.", facts: () => [["pabrik yang digambar", M.LR.plants.join(', ')]] },
  farmplant: { text: "ATC jangka pendek petani ini, dari jadwal biayanya: dasarnya menyentuh LRATC pada skala efisien minimum.", facts: () => [["ATC min", `${usd(M.BE.c)} pada ${M.BE.q} peti`]] },
  mes: { text: "Skala efisien minimum: output terkecil dengan biaya rata-rata jangka panjang terendah.", facts: () => [['MES', `${M.LR.mes} peti sehari`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "Ukuran perusahaan bergerak sepanjang LRATC: skala ekonomi, lalu skala hasil konstan, lalu disekonomi skala.", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "Penerimaan total: harga × kuantitas.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "Biaya ekonomi: biaya eksplisit yang dikeluarkan, ditambah biaya implisit (upah dan bunga yang dikorbankan pemilik).", facts: () => [['implicit', usd(M.IMP)], ["eksplisit pada $87", usd(PR.explicit)]] },
  acct: { text: "Laba akuntansi: penerimaan dikurangi biaya eksplisit saja.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "Laba ekonomi: penerimaan dikurangi biaya eksplisit dan implisit. Nol adalah laba normal.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `Penerimaan total (garis lurus, kemiringan ${usd(M.MAXP)}) dan biaya total.`, facts: () => [["TR pada 9", usd(PR.tr)], ["TC pada 9", usd(PR.tc)]] },
  gap: { text: "Laba: selisih vertikal antara TR dan TC, terlebar di titik kemiringan keduanya, MR dan MC, sama.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "Penerimaan marjinal (harga) dan biaya marjinal. Berproduksilah di titik keduanya bertemu, pada MC yang menaik.", facts: () => [['MR', usd(M.MAXP)], ["MC = MR di", `${PR.q} crates`]] },
  mprobe: { text: "Satu peti lagi: layak dibuat selama MR ≥ MC.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "Titik impas (ATC min) dan titik penutupan (AVC min).", facts: () => [['break-even', `${usd(M.BE.c)}, ${M.BE.q} peti`], ['shutdown', `${usd(M.SHUT.c)}, ${M.SHUT.q} peti`]] },
  ldem: { text: "Permintaan pasar sebelum dan sesudah naik.", facts: () => [['shift', `${M.MK.s} ribu peti`]] },
  lsup: { text: "Penawaran jangka pendek dengan petani semula. Permintaan yang naik sepanjang kurva ini lebih dulu menaikkan harga.", facts: () => [["harga jangka pendek", usd(M.ESR.P)]] },
  lrs: { text: "Penawaran jangka panjang: melalui ekuilibrium jangka panjang sebelum dan sesudah masuknya perusahaan baru.", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["harga jangka panjang", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};
