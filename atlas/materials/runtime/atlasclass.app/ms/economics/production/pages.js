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
const workTable = tbl(["pekerja <i>L</i>", ...W.map(r => r.L)], [["jumlah produk", ...W.map(r => r.tp)], ["produk sut", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["produk purata", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i> (peti)", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["jumlah hasil", PR.tr, BE.tr, LO.tr], ["kos eksplisit", PR.explicit, BE.explicit, LO.explicit], ["kos implisit", M.IMP, M.IMP, M.IMP],
  ["keuntungan perakaunan", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["keuntungan ekonomi", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pengeluaran, kos dan model persaingan sempurna", sub: "kos dan firma yang bersaing",
    body: `
      <p class="lede">Firma menukar input kepada output, membayarnya, dan memilih berapa banyak hendak dikeluarkan. Dalam pasaran persaingan sempurna ia tidak memilih harganya: pasaran menetapkannya.</p>
      <p>Rajah menunjukkan pasaran hipotesis bagi strawberi di sebelah kiri dan salah satu daripada ${farms(n0)} ladang yang serupa di sebelah kanan. Permintaan dan penawaran pasaran menetapkan harga, ${usd(BE.P)} sepeti; garis biru putus-putus membawanya ke ladang, yang boleh menjual sebanyak peti yang dikehendakinya pada harga itu dan tidak satu pun pada harga yang lebih tinggi. Ladang mengeluarkan ${BE.q} peti sehari, di mana harga bertemu kos sutnya (merah).</p>
      <p>Kemudian permintaan naik. Harga melonjak kepada ${usd(PR.P)}, ladang mengeluarkan lebih banyak, dan memperoleh keuntungan ekonomi (segi empat tepat merah). Keuntungan itu menarik ladang baharu masuk, penawaran beralih ke kanan, dan harga jatuh kembali kepada ${usd(BE.P)}, titik terendah kos purata keseluruhan ladang. Apabila permintaan jatuh, kerugian menolak ladang keluar sehingga harga kembali sekali lagi.</p>
      <p>Bab ini membina gambaran itu dari bawah: apa yang ditambah seorang pekerja lagi kepada output (3.1), berapa kos output dalam jangka pendek (3.2) dan jangka panjang (3.3), apa yang dimaksudkan ahli ekonomi dengan keuntungan (3.4), bagaimana firma memilih outputnya (3.5), bila ia menutup atau meninggalkan pasaran (3.6), dan mengapa pasaran persaingan sempurna berakhir dengan cekap (3.7). Setiap kos pada halaman ini datang daripada jadual kos satu ladang, jadi nombornya sepadan dari halaman ke halaman. Ini ialah Unit 3 AP Microeconomics, 22–25% daripada bahagian aneka pilihan, unit terbesar dalam peperiksaan.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "Pasaran menetapkan harga; ladang menerimanya",
  },
  {
    kicker: '3.1', title: "Fungsi pengeluaran", sub: "input masuk, output keluar",
    body: `
      <p class="lede"><b>Fungsi pengeluaran</b> menyatakan berapa banyak output yang diperoleh firma daripada setiap gabungan input.</p>
      <p>Ahli ekonomi membahagikan masa mengikut apa yang boleh diubah firma:</p>
      <ul>
        <li>Dalam <b>jangka pendek</b> sekurang-kurangnya satu input <b>tetap</b>, biasanya modal: bangunan, mesin. Firma mengubah output dengan mengubah input <b>berubah</b>nya, seperti buruh.</li>
        <li>Dalam <b>jangka panjang</b> setiap input berubah: firma boleh membina loji yang lebih besar, atau menutup satu. Tiada input tetap.</li>
      </ul>
      <p>Jangka pendek bukan bilangan bulan. Treler makanan boleh menggandakan dapurnya dalam seminggu; kilang keluli memerlukan bertahun-tahun.</p>
      <p>Sebuah kedai roti hipotesis mempunyai satu dapur dan ketuharnya (tetap) dan mengambil tukang roti (berubah). <b>Jumlah produk</b> (TP) ialah outputnya bagi setiap bilangan pekerja:</p>
      ${workTable}
      <p>Rajah menyusuri TP, mengambil seorang pekerja pada satu masa (langkah merah ialah apa yang ditambah pekerja itu). Output meningkat dengan curam pada mulanya, kemudian lebih perlahan, memuncak pada ${M.TPMAX.tp} bungkus roti dengan ${M.TPMAX.L} pekerja, dan jatuh apabila pekerja ke-${M.TPMAX.L + 1} menyesakkan dapur.</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "Jumlah produk apabila pekerja diambil",
  },
  {
    kicker: '3.1', title: "Produk sut dan purata", sub: "pulangan sut yang menurun",
    body: `
      <p class="lede"><b>Produk sut</b> (MP) ialah output tambahan daripada satu unit input lagi: MP = ΔTP ÷ ΔL. <b>Produk purata</b> (AP) ialah output bagi setiap unit input: AP = TP ÷ L.</p>
      <p>Pekerja ke-1 kedai roti itu menambah ${W[1].mp} bungkus roti, ke-2 ${W[2].mp}, ke-3 ${W[3].mp}: MP meningkat semasa pekerja <b>mengkhusus</b>, seorang menguli, seorang membentuk, seorang di ketuhar. Pekerja ke-${M.DMR} hanya menambah ${W[M.DMR].mp}, kemudian ${W[M.DMR + 1].mp}, ${W[M.DMR + 2].mp} dan ${f(W[M.DMR + 3].mp, 0)}.</p>
      <p>Kejatuhan itu ialah <b>pulangan sut yang menurun</b>: apabila firma menambah lebih banyak satu input sambil menetapkan yang lain, setiap unit tambahan akhirnya menambah kurang output daripada yang sebelumnya. Pekerja berkongsi dapur dan ketuhar yang sama. Ia idea jangka pendek; dalam jangka panjang kedai roti itu boleh membina dapur kedua.</p>
      <p>Pada graf bawah MP (merah) diplot di tengah antara bilangan pekerja, kerana MP setiap pekerja ialah perubahan antara keduanya. Tiga perkara yang boleh dibaca daripadanya:</p>
      <ul>
        <li>Selagi MP positif, TP meningkat; TP tertinggi di mana MP mencapai sifar; MP negatif (pekerja ke-${M.PF.n}, ${f(W[M.PF.n].mp, 0)}) menjadikan TP jatuh.</li>
        <li>Apabila MP di atas AP ia menarik purata ke atas; di bawah, ke bawah. Jadi <b>MP menyilang AP pada maksimum AP</b>: ${g(M.APMAX.ap)} bungkus roti seorang pekerja dengan ${M.APMAX.L} pekerja.</li>
        <li>Pulangan sut yang menurun bermula di mana MP memuncak, bukan di mana ia menjadi negatif.</li>
      </ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "MP meningkat, kemudian menurun, dan menyilang AP pada puncaknya",
  },
  {
    kicker: '3.2', title: "Kos tetap, kos berubah dan jumlah kos", sub: "berapa kos output dalam jangka pendek",
    body: `
      <p class="lede">Dalam jangka pendek <b>jumlah kos</b> firma ialah <b>kos tetap</b> ditambah <b>kos berubah</b>nya: TC = TFC + TVC.</p>
      <ul>
        <li><b>Kos tetap</b> tidak berubah dengan output: sewa tanah, insurans, pinjaman pada bangsal pembungkusan. Ia sama pada setiap output, <i>termasuk sifar</i>: ladang yang tidak memetik apa-apa masih membayarnya.</li>
        <li><b>Kos berubah</b> meningkat dengan output: upah pemetik, peti, bahan api. Output sifar, kos berubah sifar.</li>
      </ul>
      <p>Mulai sekarang, sebuah ladang strawberi hipotesis. Kos hariannya:</p>
      ${totTable}
      <p>TFC ialah garis mendatar pada ${usd(M.C.fc)}. TVC bermula pada sifar dan meningkat, perlahan pada mulanya, kemudian lebih pantas. TC ialah TVC yang dinaikkan sebanyak ${usd(M.C.fc)}: kedua-dua lengkung mempunyai bentuk yang sama dan kecerunan yang sama pada setiap output, dan jurang antara keduanya sentiasa TFC. Palang dalam rajah menyusun kedua-dua bahagian pada output yang sedang dikeluarkan ladang.</p>
      <p>Dalam jangka panjang tiada kos tetap: setiap kos berubah (3.3).</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "TC ialah TVC yang dinaikkan oleh TFC",
  },
  {
    kicker: '3.2', title: "Kos purata dan kos sut", sub: "MC menyilang AVC dan ATC pada titik terendahnya",
    body: `
      <p class="lede"><b>Kos sut</b> ialah kos tambahan satu unit lagi: MC = ΔTC ÷ ΔQ. <b>Kos purata</b> ialah kos bagi setiap unit: AFC = TFC ÷ Q, AVC = TVC ÷ Q, ATC = TC ÷ Q = AFC + AVC.</p>
      ${avgTable}
      <p>Oleh sebab TFC tidak pernah berubah, MC juga ΔTVC ÷ ΔQ: daripada ${C[7].q} kepada ${C[8].q} peti, TC naik ${C[7].tc} → ${C[8].tc} dan TVC ${C[7].vc} → ${C[8].vc}, kedua-duanya sebanyak ${C[8].mc}.</p>
      <ul>
        <li><b>AFC</b> jatuh pada setiap output: ${usd(M.C.fc)} yang sama disebarkan ke atas lebih banyak peti.</li>
        <li><b>MC</b> jatuh, kemudian naik: titik terendahnya pada ${M.MCMIN.q} peti (${usd(M.MCMIN.c)} pada lengkung). Titik merah ialah MC jadual, diplot di tengah antara output.</li>
        <li><b>AVC</b> dan <b>ATC</b> berbentuk U. Jurang antara keduanya ialah AFC, jadi ia menyempit apabila output bertambah.</li>
      </ul>
      <p>Sut menarik purata. Selagi MC di bawah purata, ia menyeret purata ke bawah; apabila MC di atasnya, ia menarik ke atas. Jadi <b>MC menyilang AVC dan ATC pada minimumnya</b>: AVC pada ${M.SHUT.q} peti, ${usd(M.SHUT.c)}; ATC pada ${M.BE.q} peti, ${usd(M.BE.c)}. Lukiskan begitu dalam peperiksaan: MC menaik melalui dasar setiap U, dasar AVC di sebelah kiri dan di bawah dasar ATC.</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "MC melalui dasar AVC dan ATC",
  },
  {
    kicker: '3.2', title: "Mengapa kos sut meningkat", sub: "dan apa yang menganjakkan lengkung kos",
    body: `
      <p class="lede">Kos sut ialah imej cermin produk sut. Pulangan sut yang menurun menjadikan lengkung MC menaik.</p>
      <p>Kembali ke kedai roti, setiap pekerja berkos ${usd(M.PF.wage)} sehari. Kos tambahan sebungkus roti ialah upah dibahagi bungkus roti yang ditambah pekerja itu, MC = <i>w</i> ÷ MP:</p>
      <ul>
        <li>mengambil pekerja ke-3 (MP ${W[3].mp}): ${M.PF.wage} ÷ ${W[3].mp} = ${usd(mcw(3))} sebungkus;</li>
        <li>ke-5 (MP ${W[5].mp}): ${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))};</li>
        <li>ke-6 (MP ${W[6].mp}): ${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}.</li>
      </ul>
      <p>Apabila MP meningkat, MC jatuh: itulah bahagian MC yang jatuh, daripada <b>pengkhususan dan pembahagian kerja</b>, pekerja masing-masing melakukan satu tugas dengan baik. Apabila MP menurun, MC meningkat.</p>
      <p>Lengkung kos beranjak apabila kos input atau produktivitinya berubah. Rajah menjalankan tiga kes berbanding lengkung ladang (kelabu):</p>
      <ul>
        <li><b>Input berubah berkos lebih</b> (upah naik ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}%): MC, AVC dan ATC beranjak ke atas. AFC tidak bergerak.</li>
        <li><b>Kos tetap meningkat</b> (sewa naik ${usd(M.SHIFTS.cases[1].df)} sehari): hanya AFC dan ATC beranjak ke atas. MC dan AVC tidak bergerak, kerana ia hanya mengira kos berubah.</li>
        <li><b>Produktiviti meningkat</b> (teknologi lebih baik, pekerja lebih mahir): setiap peti memerlukan kurang input, jadi MC, AVC dan ATC beranjak ke bawah.</li>
      </ul>
      <p>Kes kedua ialah kegemaran AP: cukai sekaligus atau yuran lesen ialah kos tetap, jadi ia membiarkan MC, dan oleh itu output yang memaksimumkan keuntungan (3.5), tidak berubah.</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "Upah, sewa, teknologi",
  },
  {
    kicker: '3.3', title: "Kos jangka panjang", sub: "skala ekonomi dan skala cekap minimum",
    body: `
      <p class="lede">Dalam jangka panjang firma boleh mengubah setiap input, jadi semua kos berubah. Ia memilih saiz lojinya.</p>
      <p>Setiap saiz loji mempunyai lengkung ATC jangka pendeknya sendiri (kelabu). Lengkung <b>kos purata keseluruhan jangka panjang</b> (LRATC, merah) ialah kos terendah seunit pada setiap output apabila firma boleh memilih mana-mana saiz: ia berjalan di bawah kesemuanya, menyentuh setiap satu.</p>
      <p>Bentuknya datang daripada <b>pulangan terhadap skala</b>, apa yang berlaku kepada output apabila setiap input bertambah dengan kadar yang sama:</p>
      <ul>
        <li><b>Pulangan terhadap skala meningkat</b>: gandakan setiap input, output lebih daripada berganda. Kos seunit jatuh: <b>skala ekonomi</b>. Firma yang lebih besar boleh mengkhususkan pekerja dan pengurus, menggunakan mesin yang lebih besar dan lebih cekap, dan membeli input secara pukal.</li>
        <li><b>Pulangan terhadap skala malar</b>: output berganda; LRATC mendatar.</li>
        <li><b>Pulangan terhadap skala menurun</b>: output kurang daripada berganda. Kos seunit meningkat: <b>skala tidak ekonomi</b>. Firma yang sangat besar sukar diselaraskan; pengurus kehilangan jejak apa yang berlaku di bawah mereka.</li>
      </ul>
      <p>Output terkecil di mana LRATC mencapai titik terendahnya ialah <b>skala cekap minimum</b> (MES): di sini ${M.LR.mes} peti sehari, pada ${usd(M.LR.min)} sepeti. Loji ladang sendiri (biru, daripada jadual kosnya) menyentuh LRATC tepat di situ.</p>
      <p>MES membantu menentukan berapa banyak firma yang dimuatkan pasaran. Pembeli mahu ${M.E0.Q.toFixed(0)} ribu peti sehari pada ${usd(M.LR.min)}, cukup untuk ${farms(n0)} ladang pada skala cekap minimum: banyak firma kecil, seperti yang diperlukan persaingan sempurna. Di mana MES besar berbanding permintaan seluruh pasaran, seperti dalam pembuatan pesawat, hanya beberapa firma boleh mengeluarkan dengan kos rendah, dan pasaran tertumpu (Bab 4).</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "LRATC di bawah setiap saiz loji",
  },
  {
    kicker: '3.4', title: "Jenis keuntungan", sub: "perakaunan, ekonomi dan normal",
    body: `
      <p class="lede">Keuntungan ialah hasil tolak kos, tetapi kos yang mana? Akauntan menolak <b>kos eksplisit</b>, wang yang dibayar. Ahli ekonomi juga menolak <b>kos implisit</b>: kos lepas sumber yang sudah dimiliki pemilik.</p>
      <ul>
        <li><b>Keuntungan perakaunan</b> = jumlah hasil − kos eksplisit.</li>
        <li><b>Keuntungan ekonomi</b> = jumlah hasil − kos eksplisit − kos implisit = keuntungan perakaunan − kos implisit.</li>
      </ul>
      <p>Pemilik ladang mengusahakan ladang itu sendiri, melepaskan pekerjaan ${usd(M.IMPLICIT.wage)} sehari di tempat lain, dan menyimpan simpanan di dalamnya yang akan memperoleh ${usd(M.IMPLICIT.interest)} sehari dalam bunga. Kos implisitnya, ${usd(M.IMP)} sehari, sebahagian daripada kos tetap ladang. Pada tiga harga:</p>
      ${profTable}
      <p>Pada ${usd(BE.P)} keuntungan perakaunan ladang, ${usd(BE.acct)}, tepat membayar kos implisitnya: keuntungan ekonomi sifar. Itulah <b>keuntungan normal</b>, pulangan yang hanya mengekalkan pemilik dalam perniagaan ini dan bukan yang terbaik seterusnya. Firma yang memperoleh keuntungan ekonomi sifar melakukan sebaik yang boleh di tempat lain.</p>
      <p>Firma bertindak balas kepada keuntungan <b>ekonomi</b>, bukan keuntungan perakaunan. Pada ${usd(LO.P)} ladang menunjukkan kerugian perakaunan ${usd(-LO.acct)}, tetapi kerugian ekonominya, ${usd(-LO.profit)}, itulah yang memberitahu pemilik bahawa dia akan lebih baik di tempat lain. Perniagaan boleh menunjukkan keuntungan perakaunan namun rugi dalam erti ekonomi; pemiliknya akan meninggalkannya dalam jangka panjang (3.6).</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "Hasil, kos dan dua jenis keuntungan",
  },
  {
    kicker: '3.5', title: "Memaksimumkan keuntungan", sub: "keluarkan di mana MR = MC",
    body: `
      <p class="lede">Firma memperoleh keuntungan paling banyak pada output di mana <b>hasil sut sama dengan kos sut</b>: MR = MC.</p>
      <p><b>Hasil sut</b> ialah hasil tambahan daripada satu unit lagi, ΔTR ÷ ΔQ. Ladang dalam pasaran bersaing menjual setiap peti pada harga pasaran, jadi MR-nya ialah harga, di sini ${usd(M.MAXP)}.</p>
      <p>Fikirkan satu peti pada satu masa. Jika peti seterusnya menambah lebih pada hasil daripada pada kos (MR &gt; MC), mengeluarkannya menaikkan keuntungan: keluarkan. Jika ia menambah lebih pada kos (MR &lt; MC), ia menurunkan keuntungan: jangan. Jadi kembangkan sehingga MR = MC.</p>
      ${maxTable}
      <p>Peti ke-${C[9].q} berkos ${usd(C[9].mc)} dan membawa ${usd(M.MAXP)}: keluarkan. Peti ke-${C[10].q} berkos ${usd(C[10].mc)}: keuntungan jatuh daripada ${usd(maxRows[4][3])} kepada ${usd(maxRows[5][3])}. Dengan jadual, keluarkan unit terakhir yang MR ≥ MC.</p>
      <p>Graf kiri menunjukkan jawapan yang sama dalam jumlah: keuntungan ialah jurang antara TR dan TC (merah), terbesar pada ${PR.q} peti, di mana kedua-dua lengkung selari: kecerunan TR ialah MR, kecerunan TC ialah MC.</p>
      <p>MR = MC mencari output yang <i>terbaik</i>; ia tidak menjanjikan keuntungan. Yang terbaik boleh jadi kerugian, jika harga rendah (3.6). Dan MR = MC berlaku di mana MC menaik: di mana MC jatuh melalui MR, satu unit lagi masih menambah keuntungan.</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "Jurang terluas ialah di mana MR = MC",
  },
  {
    kicker: '3.6', title: "Keluarkan atau tutup", sub: "keputusan jangka pendek",
    body: `
      <p class="lede">Dalam jangka pendek firma terus mengeluarkan selagi harga menampung kos berubah purata. Jika harga jatuh di bawah AVC minimum, ia menutup.</p>
      <p>Firma yang <b>menutup</b> tidak mengeluarkan apa-apa tetapi masih membayar kos tetapnya: kerugiannya ialah TFC. Jadi soalannya ialah sama ada mengeluarkan kehilangan kurang daripada itu. Ia begitu apabila hasil menampung kos berubah (TR ≥ TVC, atau P ≥ AVC): setiap dolar di atas AVC disumbangkan kepada kos tetap.</p>
      <ul>
        <li><b>P &gt; ATC</b> (${usd(PR.P)}): keuntungan ekonomi. Keluarkan ${PR.q} peti.</li>
        <li><b>P = ATC min</b> (${usd(BE.P)}): <b>titik pulang modal</b>, ${BE.q} peti. Keuntungan normal, keuntungan ekonomi sifar.</li>
        <li><b>AVC min ≤ P &lt; ATC</b> (${usd(LO.P)}): kerugian, tetapi terus mengeluarkan. Pada ${LO.q} peti hasilnya ${usd(LO.tr)} berbanding kos berubah ${usd(C[LO.q].vc)}, meninggalkan ${usd(LO.tr - C[LO.q].vc)} untuk kos tetap ${usd(M.C.fc)}. Kerugian, ${usd(-LO.profit)}, mengalahkan ${usd(M.C.fc)} jika menutup.</li>
        <li><b>P &lt; AVC min</b> (${usd(SH.P)}): <b>tutup</b>. Tiada output yang menampung kos berubah; setiap peti memperdalam kerugian. Rugi ${usd(M.C.fc)} dan tidak lebih.</li>
      </ul>
      <p><b>Titik penutupan</b> ialah minimum AVC, (${M.SHUT.q} peti, ${usd(M.SHUT.c)}). Jadi <b>lengkung penawaran jangka pendek</b> firma ialah lengkung MC-nya di atas AVC minimum: pada setiap harga ia membekalkan di mana P = MC, dan tiada di bawah ${usd(M.SHUT.c)}. Menjumlahkan MC setiap ladang memberi lengkung penawaran pasaran.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "Keuntungan, pulang modal, kerugian, penutupan",
  },
  {
    kicker: '3.6', title: "Masuk atau keluar", sub: "keputusan jangka panjang",
    body: `
      <p class="lede">Dalam jangka panjang, tanpa halangan kemasukan atau keluar, firma masuk ke pasaran di mana ada keuntungan ekonomi dan meninggalkan yang dijangka mengalami kerugian ekonomi.</p>
      <p>Perhatikan gelung rajah, dengan setiap ladang sama seperti ladang kita:</p>
      <ol>
        <li>Pasaran bermula dalam keseimbangan jangka panjang: ${farms(n0)} ladang, harga ${usd(M.E0.P)}, ${M.E0.Q.toFixed(0)} ribu peti sehari. Setiap ladang pulang modal.</li>
        <li>Permintaan naik ${M.MK.s} ribu peti pada setiap harga. Dalam jangka pendek bilangan ladang tetap, jadi harga naik kepada ${usd(M.ESR.P)} dan setiap ladang mengeluarkan ${PR.q} peti untuk keuntungan ekonomi ${usd(PR.profit)} sehari.</li>
        <li>Keuntungan itu ialah isyarat: sumber memperoleh lebih di sini berbanding di tempat lain. Ladang baharu <b>masuk</b>, penawaran pasaran beralih ke kanan, dan harga jatuh, sehingga kembali pada ${usd(M.ELR.P)}, minimum ATC, dan keuntungan hilang. Kini ${farms(n1)} ladang mengeluarkan ${M.ELR.Q.toFixed(0)} ribu peti.</li>
        <li>Permintaan jatuh kembali. Dengan industri yang lebih besar, harga turun kepada ${usd(M.ELO.P)}: setiap ladang rugi ${usd(-LO.profit)} sehari, tetapi menampung AVC, jadi ia terus mengeluarkan buat masa ini.</li>
        <li>Dalam jangka panjang, kerugian menolak ladang untuk <b>keluar</b>. Penawaran beralih ke kiri sehingga harga ${usd(M.E0.P)} semula.</li>
      </ol>
      <p>Kemasukan dan keluar menggerakkan <b>lengkung penawaran pasaran</b>; setiap firma hanya menyelusur MC-nya sendiri. Ia berhenti hanya apabila keuntungan ekonomi sifar, jadi firma bersaing hanya memperoleh keuntungan normal dalam jangka panjang.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "Keuntungan menarik kemasukan; kerugian menolak keluar",
  },
  {
    kicker: '3.7', title: "Persaingan sempurna", sub: "penerima harga: P = MR = AR = D",
    body: `
      <p class="lede">Pasaran <b>persaingan sempurna</b> mempunyai banyak firma kecil yang menjual produk yang serupa, tanpa halangan kemasukan atau keluar. Tiada satu firma pun mempunyai kuasa pasaran.</p>
      <ul>
        <li><b>Banyak penjual</b>, masing-masing terlalu kecil untuk mengubah harga pasaran; dan banyak pembeli.</li>
        <li><b>Produk yang serupa (seragam)</b>: strawberi satu ladang sama baik dengan yang lain.</li>
        <li><b>Kemasukan dan keluar bebas</b>, dan pembeli serta penjual yang tahu harga.</li>
      </ul>
      <p>Jadi setiap firma ialah <b>penerima harga</b>. Ia boleh menjual sebanyak yang dikehendakinya pada harga pasaran, dan tiada pada harga yang lebih tinggi: pembeli akan pergi ke ladang sebelah. Lengkung permintaannya <b>kenyal sempurna</b>, garis mendatar pada harga pasaran.</p>
      <p>Setiap peti dijual pada harga yang sama, jadi setiap satu menambah harga itu pada hasil (MR = P) dan hasil bagi setiap peti juga harga itu (AR = TR ÷ Q = P). Bagi firma bersaing, <b>P = MR = AR = D</b>: satu garis.</p>
      <p>Peperiksaan AP memintanya sebagai <b>graf bersebelahan</b>, seperti dalam rajah. Pasaran (kiri) mempunyai permintaan menurun dan penawaran menaik; persilangannya menetapkan harga. Bawa harga itu ke firma (kanan) sebagai garis mendatar MR = D, kemudian tandakan output di mana ia bertemu MC. Labelkan kuantiti pasaran <i>Q</i><sub>M</sub> dan kuantiti firma <i>Q</i><sub>F</sub>: ${BE.q} peti ladang itu ialah bahagian yang sangat kecil daripada ${M.E0.Q.toFixed(0)} ribu pasaran.</p>
      <p>Harga menyampaikan maklumat: harga pasaran memberitahu setiap ladang berapa nilai pembeli bagi satu peti lagi, dan ladang mengeluarkan sehingga kos sutnya mencapainya. Tiada ladang perlu tahu apa-apa lagi.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "Bersebelahan: pasaran dan firma",
  },
  {
    kicker: '3.7', title: "Keuntungan dan kerugian pada graf", sub: "segi empat tepat: (P − ATC) × Q",
    body: `
      <p class="lede">Pada graf firma, keuntungan atau kerugian ekonomi ialah segi empat tepat: tingginya jurang antara harga dengan ATC pada output yang dipilih, lebarnya output.</p>
      <p>Keuntungan = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>. Untuk melorekkannya: cari Q di mana MR = MC; naik ke ATC pada Q itu; segi empat tepat itu terbentang antara garis harga dengan ATC itu, dari sifar hingga Q.</p>
      <ul>
        <li>Pada ${usd(PR.P)}: ${PR.q} peti, ATC ${usd(PR.atc)}. Keuntungan (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}, sama seperti TR − TC = ${PR.tr} − ${PR.tc}. Segi empat tepat itu terletak di atas ATC, di bawah harga.</li>
        <li>Pada ${usd(BE.P)}: ${BE.q} peti, ATC ${usd(BE.atc)}. Tiada segi empat tepat: keuntungan ekonomi sifar.</li>
        <li>Pada ${usd(LO.P)}: ${LO.q} peti, ATC ${usd(LO.atc)}. Kerugian (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}. Segi empat tepat itu terletak di bawah ATC, di atas harga.</li>
      </ul>
      <p>Kesilapan biasa: menggunakan output di mana P = ATC atau di mana ATC paling rendah (firma mengeluarkan di mana MR = MC); mengukur ketinggian ke AVC dan bukan ATC; atau membaca ATC pada output yang salah.</p>
      <p>Dengan kerugian, ladang masih mengeluarkan apabila P ≥ AVC. Pada ${usd(LO.P)}, AVC pada ${LO.q} peti ialah ${usd(LO.avc)}, di bawah harga, jadi mengeluarkan rugi ${usd(-LO.profit)} sedangkan menutup akan rugi ${usd(M.C.fc)}.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "Segi empat tepat keuntungan atau kerugian",
  },
  {
    kicker: '3.7', title: "Keseimbangan jangka panjang dan kecekapan", sub: "P = MC = ATC min",
    body: `
      <p class="lede">Dalam keseimbangan jangka panjang, pasaran persaingan sempurna <b>cekap dari segi peruntukan</b> dan <b>cekap dari segi pengeluaran</b>, dan setiap firma memperoleh keuntungan ekonomi sifar.</p>
      <ul>
        <li><b>Kecekapan peruntukan</b>: pasaran mengeluarkan kuantiti yang paling dinilai masyarakat, di mana faedah sut unit terakhir sama dengan kos sutnya. Permintaan mengukur faedah sut pembeli; penawaran, kos sut firma. Pada keseimbangan harga sama dengan kedua-duanya: <b>P = MB = MC</b>, di sini ${usd(M.E0.P)} pada ${M.E0.Q.toFixed(0)} ribu peti. Jauh daripadanya, palang merah ialah jurangnya: melepasi keseimbangan sebuah peti berkos lebih daripada nilainya kepada pembeli; sebelum itu, sebuah peti yang bernilai lebih daripada kosnya tidak dikeluarkan.</li>
        <li><b>Kecekapan pengeluaran</b>: barang dikeluarkan dengan kos terendah yang mungkin, pada minimum ATC. Dalam jangka panjang kemasukan dan keluar memaksa harga ke ATC minimum, dan setiap firma mengeluarkan di situ: <b>P = ATC min</b>, ${BE.q} peti pada ${usd(BE.atc)}. Pada mana-mana output lain (palang merah pada ladang) setiap peti akan berkos lebih.</li>
        <li><b>Keuntungan ekonomi sifar</b>: P = ATC. Keuntungan normal sahaja.</li>
      </ul>
      <p>Ketiga-tiganya berlaku bersama pada satu titik: <b>P = MR = MC = ATC min</b>. Kecekapan peruntukan juga berlaku dalam keseimbangan jangka pendek, kerana setiap firma sudah mengeluarkan di mana P = MC; kecekapan pengeluaran menunggu jangka panjang, apabila kemasukan dan keluar membawa harga ke ATC minimum.</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = ATC min",
  },
  {
    kicker: '3.7', title: "Kos malar, meningkat dan menurun", sub: "lengkung penawaran jangka panjang",
    body: `
      <p class="lede">Di mana harga mantap selepas kemasukan bergantung pada sama ada pertumbuhan industri mengubah kos firmanya. <b>Lengkung penawaran jangka panjang</b> (LRS) menyambungkan keseimbangan jangka panjang.</p>
      <p>Dalam rajah permintaan naik daripada D<sub>0</sub> kepada D<sub>1</sub>. Harga mula-mula melonjak di sepanjang penawaran jangka pendek kepada ${usd(M.ESR.P)}; kemudian firma masuk. Di mana ia berakhir bergantung pada industri:</p>
      <ul>
        <li><b>Industri kos malar</b>: kemasukan tidak mengubah harga input, jadi ATC setiap firma kekal dan harga kembali kepada ${usd(M.LRS.P[0])}. LRS <b>mendatar</b>; output naik kepada ${M.LRS_Q[0].toFixed(0)} ribu peti.</li>
        <li><b>Industri kos meningkat</b>: firma baharu menaikkan harga input yang terhad (tanah pertanian, pemetik), menganjakkan lengkung kos setiap firma ke atas. Harga jangka panjang baharu lebih tinggi, ${usd(M.LRS.P[1])}. LRS <b>menaik</b>; output ${M.LRS_Q[1].toFixed(0)} ribu.</li>
        <li><b>Industri kos menurun</b>: industri yang lebih besar menurunkan kos firmanya, contohnya apabila pembekal input khusus berkembang dan menjadi lebih murah. Harga baharu lebih rendah, ${usd(M.LRS.P[2])}. LRS <b>menurun</b>; output ${M.LRS_Q[2].toFixed(0)} ribu.</li>
      </ul>
      <p>Dalam setiap kes firma berakhir pada minimum ATC (baharu) mereka dengan keuntungan ekonomi sifar: harga jangka panjang ditetapkan oleh di mana pada kos jangka panjangnya industri itu beroperasi. Kebanyakan bab ini mengandaikan kos malar; banyak industri yang menggunakan input terhad ialah kos meningkat.</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "Mendatar, meningkat, menurun",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `Lengkung kos ladang, daripada jadual kosnya. MC (merah) menyilang AVC pada minimumnya (${M.SHUT.q} peti, ${usd(M.SHUT.c)}) dan ATC pada minimumnya (${M.BE.q} peti, ${usd(M.BE.c)}).`, facts: () => [["AVC min", usd(M.SHUT.c)], ["ATC min", usd(M.BE.c)], ["kos tetap", usd(M.C.fc)]] },
  [`${K}price`]: { text: "Harga yang diterima ladang daripada pasaran: permintaannya, hasil sut dan hasil purata, satu garis mendatar. Ia mengeluarkan di mana garis itu bertemu MC.", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "Keuntungan atau kerugian ekonomi: (P − ATC) × Q pada output di mana P = MC. Di atas ATC ialah keuntungan; di bawah, kerugian.", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= keuntungan", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `Permintaan pasaran bagi strawberi: Qd = ${M.MK.A} − P, dalam ribu peti sehari, beranjak apabila citarasa, pendapatan atau penentu lain berubah.`, facts: s => [["dianjak sebanyak", `${f(side(s).s, 0)} ribu peti`]] },
  msup: { text: "Penawaran pasaran jangka pendek: MC setiap ladang di atas AVC minimum, didarab bilangan ladang. Kemasukan menganjakkannya ke kanan; keluar, ke kiri.", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["masing-masing mengeluarkan", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "Keseimbangan pasaran: harga yang diterima setiap ladang.", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} ribu peti`], ['now', a.phase]]; } },
  edem: { text: "Permintaan pasaran: apa yang sanggup dibayar pembeli untuk satu peti lagi, faedah sut mereka.", facts: () => [["pada keseimbangan", usd(M.E0.P)]] },
  esup: { text: `Penawaran pasaran: kos sut ${farms(n0)} ladang dijumlahkan.`, facts: () => [["pada keseimbangan", usd(M.E0.P)]] },
  eeq: { text: "Keseimbangan jangka panjang: P = MB = MC, kuantiti yang cekap dari segi peruntukan.", facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} ribu peti`]] },
  elost: { text: "Satu siasatan menjauhi keseimbangan. Dalam pasaran, jurang antara faedah sut dengan kos sut; pada ladang, sejauh mana ATC di atas minimumnya.", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["Q pasaran", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["Q ladang", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "Jumlah produk: output kedai roti bagi setiap bilangan pekerja, dengan dapurnya tetap.", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "Produk sut: bungkus roti tambahan daripada seorang pekerja lagi. Ia meningkat, kemudian menurun, dan menjadi negatif.", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "Produk purata: bungkus roti bagi setiap pekerja. MP menyilangnya pada puncaknya.", facts: () => [["AP tertinggi", `${g(M.APMAX.ap)} pada ${M.APMAX.L} pekerja`]] },
  workers: { text: "Input berubah: tukang roti, diambil satu demi satu ke dalam dapur bersaiz tetap.", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `${usd(M.PF.wage)} sehari`]] },
  totals: { text: `Jumlah kos tetap, berubah dan keseluruhan. TC dan TVC berbentuk sama, berjarak ${usd(M.C.fc)}.`, facts: () => [['TFC', usd(M.C.fc)], ["TVC pada 8", usd(C[8].vc)], ["TC pada 8", usd(C[8].tc)]] },
  stack: { text: "Jumlah kos pada output semasa: kos berubah (biru) di bawah kos tetap (kelabu).", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "Kos sut: kecerunan TC (dan TVC). Titik merah: MC jadual, di tengah antara output.", facts: () => [["MC terendah", `${usd(M.MCMIN.c)} pada ${M.MCMIN.q} peti`], ["menyilang AVC", `${M.SHUT.q} crates`], ["menyilang ATC", `${M.BE.q} crates`]] },
  avgs: { text: "ATC (dakwat), AVC (biru) dan AFC (kelabu). Jurang antara ATC dan AVC ialah AFC.", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "MC menyilang AVC dan ATC pada titik terendahnya.", facts: () => [["AVC min", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["ATC min", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "Setiap kos seunit pada output sekarang.", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "Lengkung kos ladang sebelum sebarang perubahan.", facts: () => [["AVC min", usd(M.SHUT.c)], ["ATC min", usd(M.BE.c)]] },
  shifted: { text: "Lengkung kos selepas perubahan. Harga input berubah menggerakkan MC, AVC dan ATC; kos tetap hanya menggerakkan AFC dan ATC.", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["MC pada 8 peti", usd(M.mc(8, a.k))], ["ATC pada 8 peti", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "Kos purata keseluruhan jangka panjang: kos terendah sepeti pada setiap output apabila setiap input boleh berubah.", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} peti (MES)`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "Lengkung ATC jangka pendek bagi saiz loji lain. LRATC menyentuh setiap satu dari bawah.", facts: () => [["loji dilukis", M.LR.plants.join(', ')]] },
  farmplant: { text: "ATC jangka pendek ladang ini, daripada jadual kosnya: dasarnya menyentuh LRATC pada skala cekap minimum.", facts: () => [["ATC min", `${usd(M.BE.c)} pada ${M.BE.q} peti`]] },
  mes: { text: "Skala cekap minimum: output terkecil dengan kos purata jangka panjang terendah.", facts: () => [['MES', `${M.LR.mes} peti sehari`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "Saiz firma bergerak di sepanjang LRATC: skala ekonomi, kemudian pulangan malar, kemudian skala tidak ekonomi.", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "Jumlah hasil: harga × kuantiti.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "Kos ekonomi: kos eksplisit yang dibayar, ditambah kos implisit (upah dan bunga yang dilepaskan pemilik).", facts: () => [['implicit', usd(M.IMP)], ["eksplisit pada $87", usd(PR.explicit)]] },
  acct: { text: "Keuntungan perakaunan: hasil tolak kos eksplisit sahaja.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "Keuntungan ekonomi: hasil tolak kos eksplisit dan implisit. Sifar ialah keuntungan normal.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `Jumlah hasil (garis lurus, kecerunan ${usd(M.MAXP)}) dan jumlah kos.`, facts: () => [["TR pada 9", usd(PR.tr)], ["TC pada 9", usd(PR.tc)]] },
  gap: { text: "Keuntungan: jurang menegak antara TR dan TC, terluas di mana kecerunannya, MR dan MC, sama.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "Hasil sut (harga) dan kos sut. Keluarkan di mana keduanya bertemu, pada MC yang menaik.", facts: () => [['MR', usd(M.MAXP)], ["MC = MR pada", `${PR.q} crates`]] },
  mprobe: { text: "Satu peti lagi: berbaloi dikeluarkan selagi MR ≥ MC.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "Titik pulang modal (ATC min) dan titik penutupan (AVC min).", facts: () => [['break-even', `${usd(M.BE.c)}, ${M.BE.q} peti`], ['shutdown', `${usd(M.SHUT.c)}, ${M.SHUT.q} peti`]] },
  ldem: { text: "Permintaan pasaran sebelum dan selepas ia naik.", facts: () => [['shift', `${M.MK.s} ribu peti`]] },
  lsup: { text: "Penawaran jangka pendek dengan ladang asal. Permintaan yang naik di sepanjangnya menaikkan harga dahulu.", facts: () => [["harga jangka pendek", usd(M.ESR.P)]] },
  lrs: { text: "Penawaran jangka panjang: melalui keseimbangan jangka panjang sebelum dan selepas kemasukan.", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["harga jangka panjang", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};
