// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.43
const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const N = M.NEG, P = M.POS, NM = M.NEG_M, NO = M.NEG_O, PM = M.POS_M, PO = M.POS_O;
const [q1, q2] = M.EFF_AT;
const PE = M.PIG_END, SE = M.SUB_END, PT = M.PT, P0 = M.PT_0, PTE = M.PT_END, PTS = M.PT_START;
const MO = M.MONO, M0 = M.MONO_0, MU = M.MONO_UNIT, ML = M.MONO_LUMP;
const R = M.REG, RM = M.REG_M, RF = M.REG_FAIR, RE = M.REG_EFF;
const goodsTable = tbl(['', 'rival', 'non-rival'], [["<b>dapat dikecualikan</b>", "barang privat", "barang klub"], ["<b>tidak dapat dikecualikan</b>", "sumber daya bersama", "barang publik"]]);
const effTable = tbl(['quantity', "MSB unit terakhir", "MSC unit terakhir", "kerugian bobot mati"], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', "tanpa pajak", `tax ${usd(PT.t, 2)}`], [["kuantitas (ribu)", P0.Q, PTE.Q], ["pembeli membayar", usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ["penjual menerima", usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ["surplus konsumen", `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ["surplus produsen", `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ["penerimaan pajak", '–', `${usd(PTE.rev, 1)}k`], ["kerugian bobot mati", '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', "tanpa pajak", `pajak per unit ${usd(MO.t)}`, `pajak lump-sum ${usd(MO.T)}k`], [['MC', 'unchanged', "naik sebesar pajak", 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ["ATC pada kuantitas itu", usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', "rumah (ribu)", 'profit', "kerugian bobot mati"], [
  [usd(RM.P), "tanpa regulasi: MR = MC", RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), "imbal hasil wajar: P = ATC", RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), "optimum sosial: P = MC", RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(["bagian pendapatan yang diterima", "seperlima termiskin", '2nd', '3rd', '4th', "seperlima terkaya"], [["pendapatan pasar", ...Q0.map(v => `${v.toFixed(1)}%`)], ["setelah pajak dan transfer", ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k (${pc(k.rates[i])})`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Kegagalan pasar dan peran pemerintah", sub: "eksternalitas, barang publik, dan ketimpangan",
    body: `
      <p class="lede">Pasar kompetitif menghasilkan kuantitas di mana manfaat unit terakhir bagi pembeli sama dengan biaya unit itu bagi penjual. Itu adalah kuantitas terbaik bagi masyarakat hanya jika pembeli dan penjual menanggung setiap manfaat dan setiap biaya.</p>
      <p>Gambar ini menunjukkan sebuah bahan kimia hipotetis. Para pembuatnya membayar pekerja dan bahan baku mereka, sehingga penawaran adalah <b>biaya privat marjinal</b> mereka. Asap dari pabrik mereka merugikan kota di arah angin sebesar ${usd(N.mec)} untuk setiap barel, biaya yang tidak dibayar oleh pembeli maupun penjual. Tambahkan biaya itu dan kurva merah, <b>biaya sosial marjinal</b>, berada di atas penawaran. Pasar membuat ${NM.Q} ribu barel seminggu; masyarakat paling baik dengan ${NO.Q}. Segitiga merah adalah apa yang terbuang oleh barel tambahan itu.</p>
      <p>Itulah <b>kegagalan pasar</b>: hasil pasar sendiri bukan hasil yang efisien. Bab ini mencari di mana pasar gagal (eksternalitas, barang publik, sumber daya bersama, kekuatan pasar), apa yang dapat dilakukan pemerintah untuk masing-masing (pajak, subsidi, regulasi, pengendalian harga, antitrust), dan bagaimana pasar mendistribusikan pendapatan, serta seberapa timpang.</p>
      <p>Ini adalah Unit 6 AP Microeconomics, 8–13% dari bagian pilihan ganda. Unit ini memakai semua yang sebelumnya: surplus dan pajak dari Unit 2, biaya dari Unit 3, monopoli dari Unit 4, dan pembayaran faktor produksi dari Unit 5.</p>`,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: "Biaya yang diabaikan pasar",
  },
  {
    kicker: '6.1', title: "Hasil yang efisien secara sosial", sub: "di titik manfaat sosial marjinal sama dengan biaya sosial marjinal",
    body: `
      <p class="lede">Kuantitas yang <b>optimal secara sosial</b> (efisien secara alokatif) adalah di titik <b>manfaat sosial marjinal</b> unit terakhir sama dengan <b>biaya sosial marjinal</b>-nya: MSB = MSC. Di sana, surplus ekonomi total sebesar mungkin.</p>
      <p>Misalkan bahan kimia itu tidak menimbulkan kerugian. Maka kurva permintaan adalah manfaat marjinal setiap barel bagi masyarakat dan kurva penawaran adalah biaya marjinalnya bagi masyarakat. Keduanya berpotongan pada ${NM.Q} ribu barel dan ${usd(NM.P)}, dan surplus total (surplus konsumen ditambah surplus produsen, biru) adalah ${usd(M.TS)}k.</p>
      <p>Gambar ini menggeser kuantitas ke kedua sisinya:</p>
      ${effTable}
      <ul>
        <li>Pada ${q1}, barel berikutnya bernilai ${usd(N.D(q1))} bagi seseorang dan hanya berbiaya ${usd(N.S(q1))} untuk dibuat. Setiap barel hingga ${NM.Q} menambah surplus, dan tidak membuatnya menghilangkan surplus.</li>
        <li>Pada ${q2}, barel-barel terakhir berbiaya lebih besar daripada nilainya bagi siapa pun: ${usd(N.S(q2))} dibanding ${usd(N.D(q2))}. Masing-masing menghancurkan surplus.</li>
      </ul>
      <p>Surplus yang hilang pada kuantitas selain yang efisien adalah <b>kerugian bobot mati</b> (merah). Dalam pasar persaingan sempurna tanpa eksternalitas, pembeli membayar harga di titik manfaat marjinal mereka sama dengan biaya marjinal penjual, sehingga pasar mendarat sendiri di MSB = MSC: ekuilibrium pasar adalah kuantitas optimal secara sosial. Itulah sebabnya para ekonom menyebut pasar seperti itu <b>efisien secara sosial</b>.</p>`,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: "Surplus terbesar di MSB = MSC",
  },
  {
    kicker: '6.1', title: "Mengapa pasar gagal", sub: "insentif privat dan kerugian bobot mati",
    body: `
      <p class="lede">Pembeli dan penjual yang rasional menyamakan manfaat marjinal <i>privat</i> dengan biaya marjinal <i>privat</i>. Ketika keduanya berbeda dari yang sosial, atau ketika seseorang memiliki kekuatan pasar, pilihan pasar bukan pilihan yang efisien.</p>
      <p>Ekuilibrium pasar sama dengan kuantitas optimal secara sosial hanya jika semua manfaat dan biaya sosial ditanggung (<b>diinternalisasi</b>) oleh orang-orang di pasar. Ekuilibrium menyimpang darinya ketika ada:</p>
      <ul>
        <li><b>kekuatan pasar</b>: monopoli, oligopoli, atau perusahaan persaingan monopolistik membatasi output untuk menaikkan harganya, sehingga P &gt; MC pada kuantitas yang dibuatnya (Unit 4);</li>
        <li><b>eksternalitas</b>, negatif atau positif, dalam produksi atau konsumsi (6.2);</li>
        <li><b>informasi asimetris</b>: satu pihak tahu lebih banyak daripada pihak lain (penjual mobil bekas, pembeli asuransi), sehingga sebagian transaksi yang layak tidak pernah terjadi;</li>
        <li><b>barang publik</b>, yang dibuat pasar terlalu sedikit, atau tidak sama sekali (6.3).</li>
      </ul>
      <p>Membuat kuantitas selain yang efisien menimbulkan kerugian bobot mati. Pada grafik, bentuknya segitiga di antara MSB dan MSC, dari kuantitas yang dibuat sampai kuantitas yang efisien, sehingga luasnya ½ × alas × tinggi. Pada ${q2} ribu barel di atas: ½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = ${usd(M.effDWL(q2))}k seminggu.</p>
      <p>Pembuat kebijakan menimbang perbaikan dengan <b>analisis biaya-manfaat</b>: suatu kebijakan layak jika yang diperolehnya melebihi biayanya. Kebijakan yang dirancang dengan baik menghilangkan inefisiensi dengan membuat pilihan pasar mendarat di MSB = MSC.</p>`,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: "Kuantitas lain mana pun membuang surplus",
  },
  {
    kicker: '6.2', title: "Eksternalitas negatif", sub: "biaya sosial marjinal di atas biaya privat marjinal",
    body: `
      <p class="lede"><b>Eksternalitas</b> adalah biaya atau manfaat dari transaksi pasar yang jatuh pada pihak di luar transaksi itu. <b>Eksternalitas negatif</b> adalah biaya eksternal: polusi, kebisingan, kemacetan.</p>
      <p>Para pembuat bahan kimia menanggapi biaya mereka sendiri, bukan biaya kota. Penawaran adalah <b>biaya privat marjinal</b> (MPC). <b>Biaya eksternal marjinal</b> (MEC, panah biru) adalah ${usd(N.mec)} per barel, sehingga</p>
      <p style="text-align:center">MSC = MPC + MEC</p>
      <p>dan kurva MSC merah berada ${usd(N.mec)} di atas penawaran. Tidak ada kerugian bagi pembeli di luar pembelian mereka sendiri, sehingga permintaan adalah sekaligus <b>manfaat privat marjinal</b> dan manfaat sosial marjinal.</p>
      <ul>
        <li>Pasar: MPB = MPC pada ${NM.Q} ribu barel dan ${usd(NM.P)}.</li>
        <li>Optimum sosial: MSB = MSC pada ${NO.Q} ribu barel dan ${usd(NO.P)}.</li>
      </ul>
      <p>Eksternalitas negatif menyebabkan <b>produksi berlebihan</b>, pada harga yang terlalu rendah. Setiap barel dari ${NO.Q} sampai ${NM.Q} berbiaya lebih besar bagi masyarakat daripada nilainya. Kerugian bobot mati adalah segitiga di antara MSC dan permintaan sepanjang barel-barel itu, menunjuk kembali ke optimum: ½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k seminggu.</p>
      <p>Gambarlah seperti yang dilakukan ujian: beri label MPC (= S), MSC di atasnya, D = MPB = MSB, kuantitas pasar <i>Q</i><sub>m</sub> di titik D bertemu MPC dan <i>Q</i>* optimal secara sosial di titik D bertemu MSC, lalu arsir segitiga di antara keduanya.</p>`,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: "Terlalu banyak yang dibuat",
  },
  {
    kicker: '6.2', title: "Eksternalitas positif", sub: "manfaat sosial marjinal di atas manfaat privat marjinal",
    body: `
      <p class="lede"><b>Eksternalitas positif</b> adalah manfaat eksternal: vaksin flu juga melindungi orang yang akan kamu tulari; pendidikan, penelitian, dan taman yang terawat juga membantu orang lain.</p>
      <p>Di sebuah kota hipotetis, pembeli vaksin flu hanya menimbang perlindungan mereka sendiri, sehingga permintaan adalah <b>manfaat privat marjinal</b> (MPB). Setiap suntikan juga memberi orang lain <b>manfaat eksternal marjinal</b> (MEB) sebesar ${usd(P.meb)}:</p>
      <p style="text-align:center">MSB = MPB + MEB</p>
      <ul>
        <li>Pasar: MPB = MPC pada ${PM.Q} ribu suntikan dan ${usd(PM.P)}.</li>
        <li>Optimum sosial: MSB = MSC pada ${PO.Q} ribu suntikan, di mana MSC adalah ${usd(PO.P)}.</li>
      </ul>
      <p>Eksternalitas positif menyebabkan <b>produksi kurang</b>: suntikan dari ${PM.Q} sampai ${PO.Q} ribu bernilai lebih besar bagi masyarakat daripada biayanya, tetapi tidak ada yang membelinya. Kerugian bobot mati adalah segitiga di antara MSB dan penawaran sepanjang suntikan-suntikan itu, menunjuk ke luar menuju optimum: ½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k.</p>
      <p>Eksternalitas muncul karena <b>hak milik</b> tidak terdefinisi dengan baik (tidak ada yang memiliki udara tempat asap dibuang), atau karena <b>biaya transaksi</b> terlalu tinggi bagi orang yang terdampak untuk bernegosiasi dengan penyebabnya (satu kota tidak dapat membayar setiap orang agar mau disuntik). Pelaku rasional menanggapi biaya dan manfaat privat, bukan yang eksternal.</p>
      <p>Gagasan yang sama berlaku pada barang publik: ketika suatu barang tidak dapat dikecualikan, orang memiliki insentif untuk menjadi <b>penumpang gratis</b> (free rider), menikmatinya tanpa membayar (6.3).</p>`,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: "Terlalu sedikit yang dibeli",
  },
  {
    kicker: '6.2', title: "Memperbaiki eksternalitas negatif", sub: "pajak Pigou, regulasi, hak milik",
    body: `
      <p class="lede">Pajak per unit yang sama dengan biaya eksternal marjinal, yaitu <b>pajak Pigou</b>, membuat produsen membayar biaya sosial penuh dari setiap unit, dan pasar kemudian memilih kuantitas yang optimal secara sosial.</p>
      <p>Kenakan pajak ${usd(N.mec)} pada setiap barel. Penawaran naik sebesar pajak, ke MSC. Ekuilibrium baru:</p>
      <ul>
        <li>kuantitas turun dari ${NM.Q} menjadi ${PE.Q} ribu barel, kuantitas yang optimal secara sosial;</li>
        <li>pembeli membayar ${usd(PE.Pb)}; penjual menerima ${usd(PE.Ps)} setelah pajak;</li>
        <li>pemerintah memungut ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k seminggu (biru);</li>
        <li>kerugian bobot mati sebesar ${usd(M.NEG_DWL)}k hilang. Eksternalitas telah <b>diinternalisasi</b>.</li>
      </ul>
      <p>Pajak di sini <i>menghilangkan</i> kerugian bobot mati, sedangkan di pasar tanpa eksternalitas pajak menciptakannya (6.4). Perbedaannya adalah apa yang diperbaiki oleh pajak itu.</p>
      <p>Kebijakan lain untuk eksternalitas negatif:</p>
      <ul>
        <li><b>Regulasi lingkungan</b>: batas emisi, atau teknologi yang diwajibkan.</li>
        <li><b>Menetapkan hak milik</b>: jika kota memiliki udara bersih, pabrik harus membayar kota untuk mencemari.</li>
        <li><b>Menetapkan ulang hak melalui transaksi privat</b>: izin polusi yang dapat diperdagangkan, dibeli dan dijual, membiarkan perusahaan yang dapat mengurangi polusi dengan biaya paling murah yang melakukannya. Ketika biaya transaksi rendah, para pihak dapat bernegosiasi sendiri hingga mencapai hasil yang efisien (teorema Coase).</li>
      </ul>`,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: "Pajak sebesar biaya eksternal",
  },
  {
    kicker: '6.2', title: "Memperbaiki eksternalitas positif", sub: "subsidi Pigou, penyediaan publik",
    body: `
      <p class="lede">Subsidi per unit yang sama dengan manfaat eksternal marjinal, yaitu <b>subsidi Pigou</b>, membuat pembeli memperhitungkan manfaat bagi orang lain, dan pasar memilih kuantitas yang optimal secara sosial.</p>
      <p>Bayarkan ${usd(P.meb)} kepada setiap pembeli vaksin flu. Jumlah yang bersedia dibayar pembeli naik sebesar subsidi: permintaan bergerak naik ke MSB. Ekuilibrium baru:</p>
      <ul>
        <li>kuantitas naik dari ${PM.Q} menjadi ${SE.Q} ribu suntikan, kuantitas yang optimal secara sosial;</li>
        <li>penjual menerima ${usd(SE.Ps)} per suntikan; pembeli membayar ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)} setelah subsidi;</li>
        <li>subsidi itu membebani pemerintah ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k (biru);</li>
        <li>kerugian bobot mati sebesar ${usd(M.POS_DWL)}k hilang.</li>
      </ul>
      <p>Subsidi dapat diberikan kepada penjual sebagai gantinya: penawaran akan turun sebesar ${usd(P.meb)} dan pasar mencapai ${SE.Q} ribu suntikan yang sama pada harga yang sama. Siapa yang menerima pajak atau subsidi per unit tidak mengubah siapa yang akhirnya menanggung atau menikmatinya.</p>
      <p>Kebijakan lain untuk eksternalitas positif: <b>penyediaan publik</b> (suntikan gratis di klinik pemerintah, sekolah negeri), dan aturan yang mewajibkan barang itu (kewajiban vaksinasi sekolah).</p>`,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: "Subsidi sebesar manfaat eksternal",
  },
  {
    kicker: '6.3', title: "Barang privat dan barang publik", sub: "rival atau tidak, dapat dikecualikan atau tidak",
    body: `
      <p class="lede">Dua pertanyaan memilah setiap barang. Apakah ia <b>rival</b>: apakah penggunaan satu orang menyisakan lebih sedikit bagi orang lain? Apakah ia <b>dapat dikecualikan</b>: dapatkah orang yang tidak membayar dicegah menggunakannya?</p>
      ${goodsTable}
      <ul>
        <li><b>Barang privat</b> bersifat rival dan dapat dikecualikan: ${M.GOODS[0].eg}. Pasar menyediakannya dengan baik.</li>
        <li><b>Barang publik</b> bersifat non-rival dan tidak dapat dikecualikan: ${M.GOODS[3].eg}. Satu orang lagi yang dilindungi tidak menambah biaya, dan tidak ada yang bisa ditinggalkan.</li>
        <li><b>Sumber daya bersama</b> (sumber daya akses terbuka) bersifat rival tetapi tidak dapat dikecualikan: ${M.GOODS[2].eg}.</li>
        <li><b>Barang klub</b> bersifat non-rival (sampai terjadi kepadatan) tetapi dapat dikecualikan: ${M.GOODS[1].eg}.</li>
      </ul>
      <p>Jenis barang mengubah perilaku orang. Perusahaan dapat menjual barang privat karena ia dapat menolak siapa pun yang tidak mau membayar. Ia tidak dapat melakukannya dengan barang publik, sehingga jarang dapat menjualnya sama sekali.</p>
      <p>Pemerintah juga kadang-kadang memproduksi barang <i>privat</i> dan memberikan akses gratis, seperti pendidikan publik: satu kursi di kelas bersifat rival dan dapat dikecualikan, tetapi pemerintah memilih menyediakannya untuk semua orang.</p>`,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: "Rival dan dapat dikecualikan, atau tidak",
  },
  {
    kicker: '6.3', title: "Masalah penumpang gratis", sub: "mengapa pasar menyediakan barang publik terlalu sedikit",
    body: `
      <p class="lede"><b>Penumpang gratis</b> (free rider) menikmati suatu barang tanpa membayarnya. Ketika suatu barang tidak dapat dikecualikan, semua orang memiliki insentif itu, sehingga individu swasta biasanya tidak punya insentif untuk memproduksi barang publik.</p>
      <p>Sebuah jalan hipotetis berisi tiga rumah dapat memasang lampu jalan seharga ${usd(F.cost)}. Lampu itu bernilai ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}.</p>
      <ul>
        <li>Lampu itu non-rival: ketiganya menikmati seluruhnya. Jadi nilainya bagi jalan itu adalah <i>jumlah</i>: ${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}, lebih besar daripada biayanya. Seharusnya dibangun.</li>
        <li>Tidak ada yang akan membangunnya sendirian: keuntungan terbesar siapa pun adalah ${usd(Math.max(...F.vals))}, kurang dari ${usd(F.cost)}.</li>
        <li>Mereka juga tidak akan mudah berbagi biaya: lampu itu tidak dapat dikecualikan, sehingga masing-masing berharap yang lain membayar dan mereka menikmatinya gratis. Masing-masing meremehkan nilainya bagi diri sendiri.</li>
      </ul>
      <p>Jadi pasar menyediakan barang publik terlalu sedikit, atau tidak sama sekali: kegagalan pasar. Itu menjadikan <b>pemerintah</b> produsen yang lazim, dibiayai dengan pajak yang harus dibayar semua orang, yang mengakhiri perilaku penumpang gratis. Pertahanan nasional, tanggul penahan banjir, dan penelitian dasar disediakan dengan cara ini.</p>`,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: "Layak bersama, tidak layak sendirian",
  },
  {
    kicker: '6.3', title: "Sumber daya bersama", sub: "tragedi barang bersama (tragedy of the commons)",
    body: `
      <p class="lede"><b>Sumber daya bersama</b> bersifat rival tetapi tidak dapat dikecualikan. Setiap pengguna mengambil apa yang diinginkannya dan mengabaikan apa yang tersisa bagi orang lain, sehingga individu swasta menggunakannya secara berlebihan: <b>tragedi barang bersama</b> (tragedy of the commons).</p>
      <p>Di sebuah danau hipotetis, setiap perahu mendaratkan ${C.a} − <i>n</i> ton seminggu ketika <i>n</i> perahu menangkap ikan di sana: makin banyak perahu, makin sedikit ikan per perahu. Menjalankan satu perahu selama seminggu berbiaya sebesar nilai ${C.cost} ton.</p>
      <ul>
        <li>Perahu baru membandingkan tangkapannya <i>sendiri</i> dengan biayanya. Ia bergabung selama tangkapan per perahu di atas ${C.cost} ton, sehingga perahu terus berdatangan sampai berjumlah ${M.N_OPEN}, masing-masing menangkap ${M.avgCatch(M.N_OPEN)} ton, tepat sebesar biayanya. Danau tidak menghasilkan apa pun di atas biaya perahu.</li>
        <li>Tetapi setiap perahu baru juga menurunkan tangkapan setiap perahu lain: biaya eksternal. Yang ditambahkan satu perahu lagi pada total danau (biru) adalah tangkapannya sendiri dikurangi apa yang diambilnya dari yang lain. Itu sama dengan biaya pada ${M.N_EFF} perahu, jumlah terbaik: ${M.N_EFF} perahu mendaratkan ${M.total(M.N_EFF)} ton dengan biaya ${C.cost * M.N_EFF}, keuntungan ${M.rent(M.N_EFF)} ton seminggu.</li>
      </ul>
      <p>Akses terbuka membawa dua kali lebih banyak perahu, keuntungan bersih yang lebih kecil (tidak ada), dan stok ikan yang terkuras. Logika yang sama membuat padang rumput bersama digembalai berlebihan, air tanah dipompa berlebihan, dan udara dipenuhi karbon.</p>
      <p>Perbaikannya membuat sumber daya berperilaku seakan-akan ada yang memilikinya: izin penangkapan ikan atau kuota tangkapan, biaya per perahu, atau hak milik (bagian tangkapan yang dapat diperdagangkan).</p>`,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: "Perahu berdatangan sampai tidak ada yang tersisa",
  },
  {
    kicker: '6.4', title: "Pajak dan subsidi per unit", sub: "siapa yang membayar, siapa yang rugi, apa yang hilang",
    body: `
      <p class="lede">Pajak per unit menimbulkan selisih antara yang dibayar pembeli dan yang diterima penjual. Dalam pasar kompetitif tanpa eksternalitas, pajak itu mengecilkan kuantitas dan menimbulkan kerugian bobot mati.</p>
      <p>Sebuah pasar kompetitif hipotetis, sebelum dan sesudah pajak ${usd(PT.t, 2)} per unit pada penjual (penawaran naik sebesar pajak):</p>
      ${ptTable}
      <p>Surplus konsumen turun ${usd(PTS.cs - PTE.cs, 1)}k dan surplus produsen ${usd(PTS.ps - PTE.ps, 1)}k: totalnya ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k. Pemerintah mendapat ${usd(PTE.rev, 1)}k darinya. Sisanya, ${usd(PTE.dwl, 1)}k, tidak jatuh ke siapa pun: kerugian bobot mati, yaitu transaksi di antara ${PTE.Q} dan ${P0.Q} ribu unit yang dihentikan oleh pajak.</p>
      <p>Siapa yang menanggung pajak bergantung pada <b>elastisitas harga</b>, bukan pada siapa yang menyetor uangnya. Di sini pembeli membayar ${usd(PTE.Pb - P0.P, 2)} lebih banyak dan penjual menerima ${usd(P0.P - PTE.Ps, 2)} lebih sedikit: pembeli menanggung ${pc(M.PT_BUY)}, karena permintaan adalah sisi yang lebih inelastis (lebih curam). Tukar kemiringannya dan pembeli akan menanggung ${pc(PT.ss / (PT.ss - PT.ds))}. Sisi yang lebih inelastis menanggung lebih banyak pajak; dan makin elastis permintaan atau penawaran, makin besar penurunan kuantitas dan makin besar kerugian bobot mati.</p>
      <p><b>Subsidi</b> per unit bekerja sebaliknya: penawaran bergeser turun sebesar subsidi, kuantitas naik melampaui yang efisien, pembeli membayar lebih sedikit dan penjual menerima lebih banyak, dan biaya pemerintah melebihi keuntungan pembeli dan penjual sebesar kerugian bobot mati.</p>`,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: "Selisih akibat pajak",
  },
  {
    kicker: '6.4', title: "Memajaki monopoli", sub: "lump-sum atau per unit",
    body: `
      <p class="lede"><b>Pajak lump-sum</b> (jumlah tetap, berapa pun yang terjual) hanya mengubah biaya tetap. Pajak ini tidak menyentuh biaya marjinal, sehingga harga dan kuantitas perusahaan tidak berubah. <b>Pajak per unit</b> menaikkan biaya marjinal, sehingga perusahaan membuat lebih sedikit dan menetapkan harga lebih tinggi.</p>
      <p>Sebuah pembuat obat hipotetis dengan paten adalah monopoli. Ia membuat kuantitas di titik MR = MC dan menetapkan harga pada kurva permintaan di atasnya:</p>
      ${monoTable}
      <ul>
        <li><b>Pajak per unit</b> sebesar ${usd(MO.t)} per dosis: MC dan ATC sama-sama naik ${usd(MO.t)}. MR = MC pada kuantitas yang lebih kecil, ${MU.Q} ribu, dan harga naik menjadi ${usd(MU.P)}. Konsumen membayar ${usd(MU.P - M0.P)} dari pajak ${usd(MO.t)}; kerugian bobot mati monopoli bertambah.</li>
        <li><b>Pajak lump-sum</b> sebesar ${usd(MO.T)}k: hanya ATC yang naik. MC tidak berubah, sehingga MR = MC pada ${ML.Q} ribu dosis yang sama dan ${usd(ML.P)}. Laba turun tepat sebesar pajak, dari ${usd(M0.profit)}k menjadi ${usd(ML.profit)}k; tidak ada yang lain berubah. Hal yang sama berlaku untuk subsidi lump-sum, atau biaya lisensi.</li>
      </ul>
      <p>Jadi pajak lump-sum mengambil sebagian laba monopoli tanpa memperburuk inefisiensinya; pajak per unit memperburuknya. Aturannya sama untuk setiap struktur pasar: hanya perubahan pada biaya marjinal atau manfaat marjinal yang mengubah kuantitas.</p>`,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: "MC bergeser, atau hanya ATC",
  },
  {
    kicker: '6.4', title: "Mengatur monopoli", sub: "batas atas harga, subsidi monopoli alamiah, dan antitrust",
    body: `
      <p class="lede">Batas atas harga pada monopoli dapat <i>menaikkan</i> outputnya. Di bawah harga monopoli, batas atas itu menjadi penerimaan marjinal perusahaan, sehingga ia menjual setiap unit yang diinginkan pembeli pada harga itu.</p>
      <p>Sebuah perusahaan air hipotetis adalah <b>monopoli alamiah</b>: pipanya berbiaya ${usd(R.F)}k sebulan berapa pun jumlah rumah yang dilayani, dan setiap rumah tambahan berbiaya ${usd(R.mc)}, sehingga ATC menurun di seluruh pasar. Gambar ini menurunkan batas atas dari harga monopoli:</p>
      ${regTable}
      <ul>
        <li><b>Tanpa regulasi</b>, ia menetapkan ${usd(RM.P)}, melayani ${RM.Q} ribu rumah, dan memperoleh ${usd(M.regProfit(RM.P))}k.</li>
        <li><b>Harga imbal hasil wajar</b>, P = ATC = ${usd(RF.P)}: ia melayani ${RF.Q} ribu rumah dan memperoleh laba normal. Lebih efisien, tetapi sebagian kerugian bobot mati tetap ada.</li>
        <li><b>Harga optimal secara sosial</b>, P = MC = ${usd(RE.P)}: ia melayani ${RE.Q} ribu rumah, kuantitas yang efisien secara alokatif, tanpa kerugian bobot mati. Tetapi ATC di sana adalah ${usd(M.rATC(RE.Q))}, sehingga ia rugi ${usd(-M.regProfit(RE.P))}k sebulan, seluruh biaya tetapnya. Agar tetap beroperasi pada kuantitas yang efisien, monopoli alamiah memerlukan <b>subsidi lump-sum</b> sebesar itu.</li>
      </ul>
      <p>Pengendalian harga bekerja berbeda menurut struktur pasar. Dalam persaingan sempurna, batas atas yang mengikat memotong kuantitas dan menyebabkan kekurangan; pada monopoli, batas atas di antara MC dan harga monopoli menaikkan kuantitas. Batas atas di bawah titik MC bertemu permintaan menyebabkan kekurangan pada keduanya. Demikian pula upah minimum yang ditetapkan di pasar tenaga kerja monopsoni dapat menaikkan lapangan kerja (Unit 5), sedangkan di pasar kompetitif menurunkannya.</p>
      <p><b>Kebijakan antitrust</b> berusaha membuat pasar lebih kompetitif: memblokir merger yang akan menciptakan kekuatan pasar, memecah monopoli, dan melarang penetapan harga oleh perusahaan yang berkolusi (di AS, Sherman Act 1890 dan Clayton Act 1914).</p>`,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: "Batas atas turun ke P = MC",
  },
  {
    kicker: '6.5', title: "Mengukur ketimpangan", sub: "kurva Lorenz dan koefisien Gini",
    body: `
      <p class="lede"><b>Kurva Lorenz</b> menunjukkan berapa bagian dari seluruh pendapatan yang diterima 20%, 40%, 60% … rumah tangga termiskin. Makin jauh ia melengkung di bawah garis kesetaraan, makin timpang distribusinya.</p>
      <p>Jika setiap rumah tangga memiliki pendapatan yang sama, 40% termiskin akan mendapat 40% darinya: <b>garis kesetaraan</b> 45°. Kurva Lorenz nyata melengkung di bawahnya. Milik sebuah negara hipotetis, per seperlima rumah tangga:</p>
      ${lorTable}
      <p><b>Koefisien Gini</b> meringkas kurva dalam satu angka: luas antara garis kesetaraan dan kurva Lorenz (<i>A</i>) sebagai bagian dari seluruh segitiga di bawah garis (<i>A</i> + <i>B</i>). Nilainya berkisar dari 0 (kesetaraan sempurna) sampai 1 (satu rumah tangga mendapat segalanya). Di sini nilainya turun dari ${g(M.gini(M.LOR.k0))} untuk pendapatan pasar menjadi ${g(M.gini(M.LOR.k1))} setelah pajak dan transfer. Gini yang lebih tinggi berarti ketimpangan yang lebih besar.</p>
      <p>Kurva Lorenz dan koefisien Gini membandingkan distribusi antarnegara, antarkebijakan (sebelum dan sesudah pajak, seperti di sini), dan dari waktu ke waktu. Tingkat pendapatan dan tingkat kemiskinan juga sangat bervariasi di dalam satu negara, antarkelompok menurut usia, gender, dan ras. Ujian AP meminta kamu membaca dan membandingkan ukuran-ukuran ini, bukan menggambar kurva Lorenz atau menghitung Gini.</p>
      <p>Pendapatan adalah aliran (penghasilan dalam setahun); <b>kekayaan</b> adalah stok (apa yang dimiliki rumah tangga, dikurangi utangnya). Kekayaan biasanya terdistribusi jauh lebih timpang daripada pendapatan.</p>`,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: "Melengkung di bawah garis kesetaraan",
  },
  {
    kicker: '6.5', title: "Sumber ketimpangan", sub: "produk marjinal, dan apa yang membentuknya",
    body: `
      <p class="lede">Di pasar faktor produksi, setiap faktor produksi dibayar sebesar nilai produk marjinalnya. Orang yang berbeda membawa jumlah dan jenis faktor yang berbeda, sehingga pasar menghasilkan pendapatan yang berbeda.</p>
      <p>Tiga pekerja hipotetis di perusahaan yang sama, yang outputnya dijual seharga ${usd(W.P)} per unit. Satu jam lagi dari masing-masing menghasilkan ${W.mp.join(', ')} unit, sehingga perusahaan akan membayar masing-masing nilai jam itu: ${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}. Pendapatan mereka berbeda ${M.WAGES.at(-1) / M.WAGES[0]} kali lipat karena produk marjinal mereka berbeda.</p>
      <p>Sumber ketimpangan pendapatan dan kekayaan mencakup:</p>
      <ul>
        <li><b>Modal manusia</b>: pendidikan, pelatihan, dan keterampilan menaikkan produk marjinal.</li>
        <li><b>Modal sosial</b>: jaringan dan koneksi yang membuka pekerjaan dan peluang.</li>
        <li><b>Warisan</b>: kekayaan yang diwariskan menghasilkan pendapatan (sewa, bunga, laba) tanpa bekerja.</li>
        <li><b>Diskriminasi</b>, yang membayar sebagian kelompok lebih rendah daripada produk marjinal mereka atau menghalangi mereka dari beberapa pekerjaan.</li>
        <li><b>Akses ke pasar keuangan</b>: mereka yang dapat meminjam dapat berinvestasi dalam pendidikan atau usaha.</li>
        <li><b>Mobilitas</b>: apakah orang dapat pindah ke tempat pekerjaan mereka paling bernilai.</li>
        <li><b>Daya tawar</b> di dalam perusahaan, serikat pekerja, dan keluarga.</li>
        <li><b>Struktur pajak</b>: pajak progresif dan regresif (halaman berikutnya).</li>
      </ul>`,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: "Dibayar sebesar nilai produk marjinal",
  },
  {
    kicker: '6.5', title: "Pajak dan transfer", sub: "progresif, proporsional, dan regresif",
    body: `
      <p class="lede">Pajak dinilai dari <b>tarif pajak rata-rata</b>, yaitu pajak yang dibayar sebagai bagian dari pendapatan, pada berbagai tingkat pendapatan. <b>Progresif</b>: tarifnya naik seiring pendapatan. <b>Proporsional</b> (pajak tunggal): tarifnya tetap sama. <b>Regresif</b>: tarifnya turun.</p>
      <p>Tiga pajak hipotetis pada empat tingkat pendapatan (ribu dolar per tahun), pajak yang dibayar dan tarif rata-rata:</p>
      ${taxTable}
      <p>Pada pajak regresif, rumah tangga ${usd(T.inc[3])}k tetap membayar lebih banyak dolar (${usd(T.kinds[2].paid[3], 1)}k dibanding ${usd(T.kinds[2].paid[0], 1)}k) tetapi <i>bagian</i> pendapatannya lebih kecil: ${pc(T.kinds[2].rates[3])} dibanding ${pc(T.kinds[2].rates[0])}. Nilailah dari tarifnya, bukan jumlahnya.</p>
      <ul>
        <li>Pajak penghasilan federal AS bersifat progresif: pendapatan pada tingkatan lebih tinggi dikenai tarif marjinal yang lebih tinggi.</li>
        <li>Pajak penjualan biasanya regresif: rumah tangga yang lebih miskin membelanjakan bagian pendapatan yang lebih besar, sehingga membayar bagian yang lebih besar dari pendapatannya sebagai pajak penjualan.</li>
        <li>Pajak penggajian dengan batas penghasilan, seperti pajak Social Security AS, bersifat regresif di atas batas itu.</li>
      </ul>
      <p><b>Pembayaran transfer</b> adalah pembayaran dari pemerintah yang tidak ditukar dengan barang atau jasa apa pun: tunjangan pengangguran, bantuan pangan, Social Security. Pajak progresif dan transfer menggeser kurva Lorenz ke arah garis kesetaraan dan menurunkan koefisien Gini, seperti pada halaman sebelumnya. Pajak regresif memperlebar ketimpangan.</p>`,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: "Tarif naik, tetap, atau turun",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ne = s => { const e = M.negE(M.clk(s, 'neg')); return { e, o: N.eq(0, e) }; };
const po = s => { const e = M.posE(M.clk(s, 'pos')); return { e, o: P.eq(e, 0) }; };
const eq = s => M.effQ(M.clk(s, 'eff'));
const pg = s => M.pigAt(M.pigT(M.clk(s, 'pigou')));
const sb = s => M.subAt(M.subS(M.clk(s, 'subsidy')));
const pt = s => M.ptAt(M.ptT(M.clk(s, 'pertax')));
const mo = s => { const x = M.monoTax(M.clk(s, 'mono')); return { x, e: M.monoAt(x.t, x.T) }; };
const rp = s => M.regP(M.clk(s, 'reg'));
const goodPlate = G => ({ text: `${G.name}: ${G.rival ? 'rival' : 'non-rival'} dan ${G.excl ? 'excludable' : 'non-excludable'}. ${G.key === 'public' ? "Pasar menyediakannya terlalu sedikit karena adanya penumpang gratis; pemerintah biasanya yang menyediakannya." : G.key === 'common' ? "Terbuka untuk semua tetapi habis karena dipakai, sehingga digunakan berlebihan." : G.key === 'club' ? "Dijual kepada anggota; satu pengguna lagi tidak menambah biaya sampai terjadi kepadatan." : "Pasar menyediakannya secara efisien."}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: "Pasar bahan kimia: permintaan adalah manfaat marjinal pembeli, privat dan sosial; penawaran adalah biaya privat marjinal perusahaan.", facts: () => [['demand', `P = ${N.d0} − Q`], ["penawaran (MPC)", `P = ${N.s0} + Q`]] },
  meq: { text: "Di titik permintaan bertemu penawaran: yang dibuat pasar ketika pembeli dan penjual hanya menimbang biaya dan manfaat mereka sendiri.", facts: () => [["Qm", `${NM.Q} ribu barel`], ['price', usd(NM.P)]] },
  msc: { text: "Biaya sosial marjinal: biaya perusahaan untuk satu barel ditambah biaya eksternal asapnya bagi kota. Panah biru adalah biaya eksternal per barel.", facts: s => [['MEC', usd(ne(s).e)], ['MSC', "MPC + MEC"]] },
  opt: { text: "Optimum sosial, di titik manfaat sosial marjinal sama dengan biaya sosial marjinal.", facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)} ribu barel`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: "Kerugian bobot mati: barel dari Q* sampai Qm, masing-masing berbiaya lebih besar bagi masyarakat daripada nilainya. Produksi berlebihan.", facts: s => { const { e, o } = ne(s); return [["unit terlalu banyak", (NM.Q - o.Q).toFixed(1)], ['area', `${usd((NM.Q - o.Q) * e / 2)}k seminggu`], ["pada MEC penuh", `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: "Pasar tanpa eksternalitas: permintaan adalah manfaat sosial marjinal dan penawaran adalah biaya sosial marjinal, sehingga ekuilibrium adalah kuantitas yang efisien.", facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ["surplus total terbesar", `${usd(M.TS)}k`]] },
  surplus: { text: "Surplus total pada unit yang dibuat: nilainya bagi pembeli dikurangi biayanya bagi penjual.", facts: s => [['quantity', eq(s).toFixed(1)], ["surplus total", `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: "Kerugian bobot mati: surplus yang hilang pada kuantitas selain yang efisien, karena membuat terlalu sedikit atau terlalu banyak.", facts: s => [['quantity', eq(s).toFixed(1)], ["kerugian bobot mati", `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: "Kuantitas yang dibuat, dan manfaat marjinal serta biaya marjinal unit terakhir: MSB pada permintaan, MSC pada penawaran.", facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? "MSB > MSC: buat lebih banyak" : N.S(q) > N.D(q) + 0.5 ? "MSC > MSB: buat lebih sedikit" : "MSB = MSC"]]; } },
  posmkt: { text: "Pasar vaksin flu: permintaan adalah manfaat privat marjinal pembeli; penawaran adalah biaya marjinal, privat dan sosial.", facts: () => [["permintaan (MPB)", `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${PM.Q} ribu pada ${usd(PM.P)}`]] },
  msb: { text: "Manfaat sosial marjinal: manfaat pembeli sendiri ditambah perlindungan yang diberikan suntikan itu kepada orang lain. Panah biru adalah manfaat eksternal per suntikan.", facts: s => [['MEB', usd(po(s).e)], ['MSB', "MPB + MEB"]] },
  posopt: { text: "Optimum sosial, di titik manfaat sosial marjinal sama dengan biaya sosial marjinal.", facts: s => [['Q*', `${po(s).o.Q.toFixed(1)} ribu suntikan`]] },
  posdwl: { text: "Kerugian bobot mati: suntikan dari Qm sampai Q* yang bernilai lebih besar bagi masyarakat daripada biayanya, tidak dibeli. Produksi kurang.", facts: s => { const { e, o } = po(s); return [["unit terlalu sedikit", (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: "Pasar bahan kimia: permintaan, penawaran sebelum pajak (MPC), dan biaya sosial marjinal.", facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: "Penawaran dengan pajak per unit pada penjual: biaya marjinal mereka ditambah pajak. Pada pajak sebesar biaya eksternal, ia berada di MSC.", facts: s => [['tax', usd(pg(s).t)], ["pajak Pigou penuh", usd(N.mec)]] },
  pigeq: { text: "Ekuilibrium dengan pajak. Pembeli membayar Pb; penjual menerima Ps = Pb − pajak.", facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 1)], ["Ps", usd(a.Ps, 1)]]; } },
  pigrev: { text: "Penerimaan pajak: pajak per barel dikali barel yang terjual.", facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: "Kerugian bobot mati yang tersisa: barel yang masih dibuat melampaui Q*. Hilang ketika pajak sama dengan biaya eksternal.", facts: s => [["kerugian bobot mati", `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: "Pasar vaksin flu: permintaan sebelum subsidi (MPB), manfaat sosial marjinal, dan penawaran.", facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: "Permintaan dengan subsidi per unit kepada pembeli: manfaat mereka sendiri ditambah subsidi. Pada subsidi sebesar manfaat eksternal, ia berada di MSB.", facts: s => [['subsidy', usd(sb(s).s)], ["subsidi Pigou penuh", usd(P.meb)]] },
  subeq: { text: "Ekuilibrium dengan subsidi. Penjual menerima Ps; pembeli membayar Pb = Ps − subsidi.", facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ["Ps", usd(a.Ps, 1)], ["Pb", usd(a.Pb, 1)]]; } },
  subcost: { text: "Biaya subsidi bagi pemerintah: subsidi per suntikan dikali suntikan yang dibeli.", facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: "Kerugian bobot mati yang tersisa: suntikan di antara kuantitas yang dibeli dan Q*.", facts: s => [["kerugian bobot mati", `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: "Nilai lampu jalan bagi masing-masing tetangga sendirian. Masing-masing lebih kecil daripada biayanya.", facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: "Lampu itu non-rival, sehingga nilainya bagi jalan adalah jumlah dari ketiga manfaat.", facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: "Biaya lampu jalan. Di atas satu manfaat mana pun, di bawah jumlahnya: layak dibangun, tetapi tidak ada yang membelinya sendirian.", facts: () => [['cost', usd(F.cost)]] },
  catch: { text: "Tangkapan per perahu: tangkapan mingguan setiap perahu sendiri, menurun seiring makin banyak perahu berbagi danau.", facts: () => [["dengan n perahu", `${C.a} − n ton`]] },
  marg: { text: "Yang ditambahkan satu perahu lagi pada total tangkapan danau: tangkapannya sendiri dikurangi yang diambilnya dari semua perahu lain.", facts: () => [["dengan n perahu", `${C.a} − 2n ton`], ["sama dengan biaya pada", `${M.N_EFF} boats`]] },
  boatcost: { text: "Biaya menjalankan satu perahu selama seminggu, dalam ton ikan.", facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: "Perahu yang menangkap ikan di danau. Masing-masing bergabung selama tangkapannya melebihi biayanya, sehingga mereka datang sampai tangkapan per perahu sama dengan biaya.", facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ["tangkapan per perahu", `${M.avgCatch(n).toFixed(1)} t`], ["keuntungan bersih", `${M.rent(n).toFixed(1)} t`], ["akses terbuka / terbaik", `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: "Pasar kompetitif tanpa eksternalitas, sebelum pajak.", facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: "Penawaran dengan pajak per unit pada penjual: naik sebesar pajak pada setiap kuantitas.", facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: "Pasar dengan pajak: pembeli membayar Pb, penjual menerima Ps, dan kuantitas turun.", facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 2)], ["Ps", usd(a.Ps, 2)]]; } },
  ptrev: { text: "Penerimaan pajak: pajak dikali kuantitas yang terjual, diambil dari surplus konsumen dan surplus produsen.", facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: "Kerugian bobot mati: transaksi yang bernilai lebih besar bagi pembeli daripada biayanya bagi penjual, yang dihentikan oleh pajak.", facts: s => [["kerugian bobot mati", `${usd(pt(s).dwl, 1)}k`], ["ditanggung pembeli", pc(M.PT_BUY)]] },
  monomkt: { text: "Permintaan dan penerimaan marjinal monopoli. MR turun dua kali lebih cepat daripada permintaan.", facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: "Biaya marjinal dan biaya total rata-rata sebelum pajak apa pun.", facts: () => [['MC', `${MO.c} + Q`], ["biaya tetap", `${usd(MO.F)}k`]] },
  monotax: { text: "Biaya dengan pajak. Pajak per unit mengangkat MC dan ATC; pajak lump-sum hanya mengangkat ATC, sehingga MR = MC di tempat semula.", facts: s => { const { x } = mo(s); return [['now', x.half ? `lump-sum ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: "Laba monopoli: (P − ATC) × Q.", facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: "Kuantitas di titik MR = MC, dan harga dibaca naik ke kurva permintaan.", facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: "Perusahaan air: monopoli alamiah. Biaya tetap begitu besar sehingga ATC menurun di seluruh pasar.", facts: () => [["biaya tetap", `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: "Tiga harga: tanpa regulasi (MR = MC), imbal hasil wajar (P = ATC), dan optimal secara sosial (P = MC).", facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ["imbal hasil wajar", `${usd(RF.P)}, ${RF.Q}`], ["P = MC", `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: "Batas atas harga. Di bawah harga monopoli, ia menjadi penerimaan marjinal perusahaan sampai kurva permintaan, sehingga perusahaan melayani setiap rumah yang mau membayarnya.", facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: "Laba (di atas ATC) atau rugi (di bawahnya): (P − ATC) × Q. Pada P = MC kerugiannya adalah seluruh biaya tetap.", facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: "Kerugian bobot mati: rumah yang menghargai air di atas biaya marjinalnya, tidak dilayani.", facts: s => [["kerugian bobot mati", `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: "Garis kesetaraan: setiap bagian rumah tangga mendapat bagian pendapatan yang sama.", facts: () => [["Gini", '0']] },
  lorenz0: { text: "Kurva Lorenz pendapatan pasar, sebelum pajak dan transfer.", facts: () => [["Gini", g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: "Kurva Lorenz sekarang: bagian pendapatan yang diterima oleh bagian rumah tangga termiskin. Pajak dan transfer menggesernya ke arah garis kesetaraan.", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: "Luas A, antara garis kesetaraan dan kurva Lorenz. Koefisien Gini adalah A ÷ (A + B).", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: "Luas B, di bawah kurva Lorenz. A + B adalah seluruh segitiga di bawah garis kesetaraan.", facts: () => [["A + B", "setengah persegi"]] },
  output: { text: "Yang dihasilkan satu jam lagi dari setiap pekerja: produk marjinalnya.", facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: "Setiap upah: nilai produk marjinal, harga output dikali produk marjinal.", facts: () => W.mp.map((m, i) => [W.who[i], `${usd(M.WAGES[i])} sejam`]) },
  rates: { text: "Tarif pajak rata-rata pada setiap pendapatan: pajak yang dibayar ÷ pendapatan. Naik: progresif; datar: proporsional; turun: regresif.", facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};
