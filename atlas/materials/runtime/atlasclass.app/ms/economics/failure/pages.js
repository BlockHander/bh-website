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
const goodsTable = tbl(['', 'rival', 'non-rival'], [["<b>boleh dikecualikan</b>", "barang persendirian", "barang kelab"], ["<b>tidak boleh dikecualikan</b>", "sumber milik bersama", "barang awam"]]);
const effTable = tbl(['quantity', "MSB unit terakhir", "MSC unit terakhir", "kerugian mati"], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', "tiada cukai", `tax ${usd(PT.t, 2)}`], [["kuantiti (ribu)", P0.Q, PTE.Q], ["pembeli membayar", usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ["penjual menyimpan", usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ["lebihan pengguna", `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ["lebihan pengeluar", `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ["hasil cukai", '–', `${usd(PTE.rev, 1)}k`], ["kerugian mati", '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', "tiada cukai", `cukai seunit ${usd(MO.t)}`, `cukai sekaligus ${usd(MO.T)}k`], [['MC', 'unchanged', "naik sebanyak cukai", 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ["ATC pada kuantiti itu", usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', "rumah (ribu)", 'profit', "kerugian mati"], [
  [usd(RM.P), "tidak dikawal selia: MR = MC", RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), "pulangan saksama: P = ATC", RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), "optimum sosial: P = MC", RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(["bahagian pendapatan yang diterima", "satu perlima termiskin", '2nd', '3rd', '4th', "satu perlima terkaya"], [["pendapatan pasaran", ...Q0.map(v => `${v.toFixed(1)}%`)], ["selepas cukai dan pindahan", ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k (${pc(k.rates[i])})`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Kegagalan pasaran dan peranan kerajaan", sub: "eksternaliti, barang awam dan ketidaksamaan",
    body: `
      <p class="lede">Pasaran bersaing menghasilkan kuantiti di mana faedah pembeli daripada unit terakhir sama dengan kos penjual untuknya. Itu kuantiti terbaik bagi masyarakat hanya apabila pembeli dan penjual menanggung setiap faedah dan setiap kos.</p>
      <p>Rajah menunjukkan bahan kimia hipotesis. Pembuatnya membayar untuk pekerja dan bahan mereka, jadi penawaran ialah <b>kos persendirian sut</b> mereka. Asap daripada kilang mereka menelan kos bandar di bawah angin ${usd(N.mec)} bagi setiap barel, kos yang tidak dibayar oleh pembeli atau penjual. Tambahkannya dan lengkung merah, <b>kos sosial sut</b>, berada di atas penawaran. Pasaran mengeluarkan ${NM.Q} ribu barel seminggu; masyarakat paling baik keadaannya dengan ${NO.Q}. Segi tiga merah ialah apa yang dibazirkan oleh barel tambahan itu.</p>
      <p>Itulah <b>kegagalan pasaran</b>: hasil pasaran sendiri bukan yang cekap. Bab ini mencari di mana pasaran gagal (eksternaliti, barang awam, sumber milik bersama, kuasa pasaran), apa yang boleh dilakukan kerajaan bagi setiap satu (cukai, subsidi, peraturan, kawalan harga, antitrust), dan bagaimana pasaran mengagihkan pendapatan, dan betapa tidak samanya.</p>
      <p>Ini ialah Unit 6 AP Microeconomics, 8–13% daripada bahagian aneka pilihan. Ia bergantung pada semua yang sebelumnya: lebihan dan cukai daripada Unit 2, kos daripada Unit 3, monopoli daripada Unit 4 dan bayaran faktor daripada Unit 5.</p>`,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: "Kos yang ditinggalkan pasaran",
  },
  {
    kicker: '6.1', title: "Hasil cekap dari segi sosial", sub: "di mana faedah sosial sut sama dengan kos sosial sut",
    body: `
      <p class="lede">Kuantiti <b>optimum sosial</b> (cekap dari segi peruntukan) ialah di mana <b>faedah sosial sut</b> unit terakhir sama dengan <b>kos sosial sut</b>nya: MSB = MSC. Di situ, jumlah lebihan ekonomi sebesar yang boleh.</p>
      <p>Andaikan bahan kimia itu tidak menyebabkan bahaya. Maka lengkung permintaan ialah faedah sut setiap barel kepada masyarakat dan lengkung penawaran ialah kos sutnya kepada masyarakat. Keduanya bersilang pada ${NM.Q} ribu barel dan ${usd(NM.P)}, dan jumlah lebihan (lebihan pengguna ditambah lebihan pengeluar, biru) ialah ${usd(M.TS)}k.</p>
      <p>Rajah menyapu kuantiti ke kedua-dua belah itu:</p>
      ${effTable}
      <ul>
        <li>Pada ${q1}, barel seterusnya bernilai ${usd(N.D(q1))} kepada seseorang dan hanya berkos ${usd(N.S(q1))} untuk dibuat. Setiap barel sehingga ${NM.Q} menambah lebihan, dan tidak membuatnya menghilangkannya.</li>
        <li>Pada ${q2}, barel terakhir berkos lebih untuk dibuat daripada nilai yang diberikan sesiapa: ${usd(N.S(q2))} berbanding ${usd(N.D(q2))}. Setiap satu memusnahkan lebihan.</li>
      </ul>
      <p>Lebihan yang hilang pada sebarang kuantiti selain yang cekap ialah <b>kerugian mati</b> (merah). Dalam pasaran persaingan sempurna tanpa eksternaliti, pembeli membayar harga di mana faedah sut mereka sama dengan kos sut penjual, jadi pasaran sampai sendiri pada MSB = MSC: keseimbangan pasaran ialah kuantiti optimum sosial. Itulah sebabnya ahli ekonomi memanggil pasaran sedemikian <b>cekap dari segi sosial</b>.</p>`,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: "Lebihan paling besar pada MSB = MSC",
  },
  {
    kicker: '6.1', title: "Mengapa pasaran gagal", sub: "insentif persendirian dan kerugian mati",
    body: `
      <p class="lede">Pembeli dan penjual yang rasional menyamakan faedah sut <i>persendirian</i> dengan kos sut <i>persendirian</i>. Apabila ini berbeza daripada yang sosial, atau apabila seseorang mempunyai kuasa pasaran, pilihan pasaran bukan yang cekap.</p>
      <p>Keseimbangan pasaran sama dengan kuantiti optimum sosial hanya apabila semua faedah dan kos sosial ditanggung (<b>diinternalkan</b>) oleh orang dalam pasaran. Ia menyimpang daripadanya apabila terdapat:</p>
      <ul>
        <li><b>kuasa pasaran</b>: monopoli, oligopoli atau firma persaingan monopolistik menyekat output untuk menaikkan harganya, jadi P &gt; MC pada kuantiti yang dikeluarkannya (Unit 4);</li>
        <li><b>eksternaliti</b>, negatif atau positif, dalam pengeluaran atau penggunaan (6.2);</li>
        <li><b>maklumat tidak simetri</b>: satu pihak tahu lebih banyak daripada pihak yang lain (penjual kereta terpakai, pembeli insurans), jadi sesetengah urus niaga yang berbaloi tidak pernah berlaku;</li>
        <li><b>barang awam</b>, yang dikeluarkan pasaran terlalu sedikit, atau tidak langsung (6.3).</li>
      </ul>
      <p>Mengeluarkan sebarang kuantiti selain yang cekap menyebabkan kerugian mati. Pada graf ia ialah segi tiga antara MSB dan MSC, daripada kuantiti yang dikeluarkan kepada kuantiti yang cekap, jadi luasnya ½ × tapak × tinggi. Pada ${q2} ribu barel di atas: ½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = ${usd(M.effDWL(q2))}k seminggu.</p>
      <p>Penggubal dasar menimbang pembetulan dengan <b>analisis kos-faedah</b>: sesuatu dasar berbaloi apabila apa yang diperoleh melebihi kosnya. Dasar yang direka bentuk dengan baik menghapuskan ketidakcekapan dengan menjadikan pilihan pasaran jatuh di mana MSB = MSC.</p>`,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: "Sebarang kuantiti lain membazirkan lebihan",
  },
  {
    kicker: '6.2', title: "Eksternaliti negatif", sub: "kos sosial sut di atas kos persendirian sut",
    body: `
      <p class="lede"><b>Eksternaliti</b> ialah kos atau faedah sesuatu urus niaga pasaran yang jatuh ke atas seseorang di luarnya. <b>Eksternaliti negatif</b> ialah kos luaran: pencemaran, bunyi bising, kesesakan.</p>
      <p>Pembuat bahan kimia bertindak balas kepada kos mereka sendiri, bukan kos bandar. Penawaran ialah <b>kos persendirian sut</b> (MPC). <b>Kos luaran sut</b> (MEC, anak panah biru) ialah ${usd(N.mec)} sebarel, jadi</p>
      <p style="text-align:center">MSC = MPC + MEC</p>
      <p>dan lengkung MSC merah terletak ${usd(N.mec)} di atas penawaran. Tiada apa-apa yang membahayakan pembeli melebihi pembelian mereka sendiri, jadi permintaan ialah <b>faedah persendirian sut</b> dan juga faedah sosial sut.</p>
      <ul>
        <li>Pasaran: MPB = MPC pada ${NM.Q} ribu barel dan ${usd(NM.P)}.</li>
        <li>Optimum sosial: MSB = MSC pada ${NO.Q} ribu barel dan ${usd(NO.P)}.</li>
      </ul>
      <p>Eksternaliti negatif membawa kepada <b>pengeluaran berlebihan</b>, pada harga yang terlalu rendah. Setiap barel daripada ${NO.Q} hingga ${NM.Q} menelan kos kepada masyarakat lebih daripada nilainya. Kerugian mati ialah segi tiga antara MSC dan permintaan merentasi barel itu, menunjuk kembali ke arah optimum: ½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k seminggu.</p>
      <p>Lukiskannya seperti peperiksaan: labelkan MPC (= S), MSC di atasnya, D = MPB = MSB, kuantiti pasaran <i>Q</i><sub>m</sub> di mana D bertemu MPC dan <i>Q</i>* optimum sosial di mana D bertemu MSC, dan lorekkan segi tiga di antara keduanya.</p>`,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: "Terlalu banyak dikeluarkan",
  },
  {
    kicker: '6.2', title: "Eksternaliti positif", sub: "faedah sosial sut di atas faedah persendirian sut",
    body: `
      <p class="lede"><b>Eksternaliti positif</b> ialah faedah luaran: suntikan selesema juga melindungi orang yang akan anda jangkitkan; pendidikan, penyelidikan dan taman yang terjaga baik turut membantu orang lain.</p>
      <p>Dalam sebuah bandar hipotesis, pembeli suntikan selesema hanya menimbang perlindungan mereka sendiri, jadi permintaan ialah <b>faedah persendirian sut</b> (MPB). Setiap suntikan juga memberi orang lain <b>faedah luaran sut</b> (MEB) sebanyak ${usd(P.meb)}:</p>
      <p style="text-align:center">MSB = MPB + MEB</p>
      <ul>
        <li>Pasaran: MPB = MPC pada ${PM.Q} ribu suntikan dan ${usd(PM.P)}.</li>
        <li>Optimum sosial: MSB = MSC pada ${PO.Q} ribu suntikan, di mana MSC ialah ${usd(PO.P)}.</li>
      </ul>
      <p>Eksternaliti positif membawa kepada <b>pengeluaran kurang</b>: suntikan daripada ${PM.Q} hingga ${PO.Q} ribu bernilai lebih kepada masyarakat daripada kosnya, tetapi tiada siapa membelinya. Kerugian mati ialah segi tiga antara MSB dan penawaran merentasi suntikan itu, menunjuk ke luar ke arah optimum: ½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k.</p>
      <p>Eksternaliti timbul kerana <b>hak harta</b> tidak ditakrifkan dengan baik (tiada siapa memiliki udara tempat asap pergi), atau kerana <b>kos urus niaga</b> terlalu tinggi untuk orang yang terjejas berunding dengan orang yang menyebabkannya (seluruh bandar tidak boleh membayar setiap orang untuk mendapatkan suntikan). Ejen yang rasional bertindak balas kepada kos dan faedah persendirian, bukan yang luaran.</p>
      <p>Idea yang sama berlaku pada barang awam: apabila sesuatu barang tidak boleh dikecualikan, orang mempunyai insentif untuk <b>menumpang percuma</b>, menikmatinya tanpa membayar (6.3).</p>`,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: "Terlalu sedikit dibeli",
  },
  {
    kicker: '6.2', title: "Membetulkan eksternaliti negatif", sub: "cukai Pigou, peraturan, hak harta",
    body: `
      <p class="lede">Cukai seunit yang sama dengan kos luaran sut, <b>cukai Pigou</b>, menjadikan pengeluar membayar kos sosial penuh bagi setiap unit, dan pasaran kemudian memilih kuantiti optimum sosial.</p>
      <p>Cukai setiap barel ${usd(N.mec)}. Penawaran naik sebanyak cukai, ke atas MSC. Keseimbangan baharu:</p>
      <ul>
        <li>kuantiti jatuh daripada ${NM.Q} kepada ${PE.Q} ribu barel, kuantiti optimum sosial;</li>
        <li>pembeli membayar ${usd(PE.Pb)}; penjual menyimpan ${usd(PE.Ps)} selepas cukai;</li>
        <li>kerajaan mengutip ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k seminggu (biru);</li>
        <li>kerugian mati sebanyak ${usd(M.NEG_DWL)}k hilang. Eksternaliti telah <b>diinternalkan</b>.</li>
      </ul>
      <p>Cukai di sini <i>menghapuskan</i> kerugian mati, sedangkan dalam pasaran tanpa eksternaliti ia menciptanya (6.4). Perbezaannya ialah apa yang dibetulkan oleh cukai itu.</p>
      <p>Dasar lain untuk eksternaliti negatif:</p>
      <ul>
        <li><b>Peraturan alam sekitar</b>: had pelepasan, atau teknologi yang diwajibkan.</li>
        <li><b>Memberikan hak harta</b>: jika bandar memiliki udara bersih, kilang mesti membayarnya untuk mencemar.</li>
        <li><b>Memberikan semula hak melalui urus niaga persendirian</b>: permit pencemaran boleh didagangkan, dibeli dan dijual, membolehkan firma yang boleh mengurangkan pencemaran dengan paling murah melakukannya. Apabila kos urus niaga rendah, pihak berkenaan boleh berunding sendiri ke arah hasil yang cekap (teorem Coase).</li>
      </ul>`,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: "Cukai yang sama dengan kos luaran",
  },
  {
    kicker: '6.2', title: "Membetulkan eksternaliti positif", sub: "subsidi Pigou, penyediaan awam",
    body: `
      <p class="lede">Subsidi seunit yang sama dengan faedah luaran sut, <b>subsidi Pigou</b>, menjadikan pembeli mengira faedah kepada orang lain, dan pasaran memilih kuantiti optimum sosial.</p>
      <p>Bayar setiap pembeli suntikan selesema ${usd(P.meb)}. Apa yang sanggup dibayar pembeli naik sebanyak subsidi: permintaan bergerak ke atas, ke MSB. Keseimbangan baharu:</p>
      <ul>
        <li>kuantiti naik daripada ${PM.Q} kepada ${SE.Q} ribu suntikan, kuantiti optimum sosial;</li>
        <li>penjual menerima ${usd(SE.Ps)} sesuntikan; pembeli membayar ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)} selepas subsidi;</li>
        <li>subsidi itu menelan kos kerajaan ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k (biru);</li>
        <li>kerugian mati sebanyak ${usd(M.POS_DWL)}k hilang.</li>
      </ul>
      <p>Subsidi boleh diberikan kepada penjual sebaliknya: penawaran akan turun sebanyak ${usd(P.meb)} dan pasaran akan sampai pada ${SE.Q} ribu suntikan yang sama pada harga yang sama. Siapa yang menerima cukai atau subsidi seunit tidak mengubah siapa yang akhirnya menanggung atau memperolehnya.</p>
      <p>Dasar lain untuk eksternaliti positif: <b>penyediaan awam</b> (suntikan percuma di klinik awam, sekolah awam), dan peraturan yang mewajibkan barang itu (keperluan vaksinasi sekolah).</p>`,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: "Subsidi yang sama dengan faedah luaran",
  },
  {
    kicker: '6.3', title: "Barang persendirian dan barang awam", sub: "bersaing atau tidak, boleh dikecualikan atau tidak",
    body: `
      <p class="lede">Dua soalan mengasingkan setiap barang. Adakah ia <b>bersaing</b>: adakah penggunaan seseorang meninggalkan kurang untuk orang lain? Adakah ia <b>boleh dikecualikan</b>: bolehkah orang yang tidak membayar dihalang daripada menggunakannya?</p>
      ${goodsTable}
      <ul>
        <li><b>Barang persendirian</b> bersaing dan boleh dikecualikan: ${M.GOODS[0].eg}. Pasaran menyediakannya dengan baik.</li>
        <li><b>Barang awam</b> tidak bersaing dan tidak boleh dikecualikan: ${M.GOODS[3].eg}. Seorang lagi yang dilindungi tidak menelan kos tambahan, dan tiada sesiapa boleh ditinggalkan.</li>
        <li><b>Sumber milik bersama</b> (sumber akses terbuka) bersaing tetapi tidak boleh dikecualikan: ${M.GOODS[2].eg}.</li>
        <li><b>Barang kelab</b> tidak bersaing (sehingga sesak) tetapi boleh dikecualikan: ${M.GOODS[1].eg}.</li>
      </ul>
      <p>Jenis barang mengubah cara orang berkelakuan. Firma boleh menjual barang persendirian kerana ia boleh menolaknya kepada sesiapa yang tidak mahu membayar. Ia tidak boleh berbuat demikian dengan barang awam, jadi ia jarang dapat menjualnya langsung.</p>
      <p>Kerajaan juga kadang-kadang mengeluarkan barang <i>persendirian</i> dan memberi akses percuma kepadanya, seperti pendidikan awam: tempat duduk di dalam bilik darjah bersaing dan boleh dikecualikan, tetapi kerajaan memilih untuk menyediakannya kepada semua orang.</p>`,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: "Bersaing dan boleh dikecualikan, atau tidak",
  },
  {
    kicker: '6.3', title: "Masalah penumpang percuma", sub: "mengapa pasaran menyediakan barang awam terlalu sedikit",
    body: `
      <p class="lede"><b>Penumpang percuma</b> menikmati sesuatu barang tanpa membayarnya. Apabila sesuatu barang tidak boleh dikecualikan, semua orang mempunyai insentif itu, jadi individu persendirian biasanya tidak mempunyai insentif untuk mengeluarkan barang awam.</p>
      <p>Sebuah jalan hipotesis dengan tiga buah rumah boleh memasang lampu jalan dengan harga ${usd(F.cost)}. Ia akan bernilai ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}.</p>
      <ul>
        <li>Lampu itu tidak bersaing: ketiga-tiganya menikmati semuanya. Jadi nilainya kepada jalan itu ialah <i>jumlah</i>: ${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}, lebih daripada kosnya. Ia patut dibina.</li>
        <li>Tiada sesiapa akan membinanya sendirian: paling banyak yang diperoleh sesiapa ialah ${usd(Math.max(...F.vals))}, kurang daripada ${usd(F.cost)}.</li>
        <li>Mereka juga tidak akan mudah berkongsi kos: lampu itu tidak boleh dikecualikan, jadi setiap orang berharap yang lain membayar dan mereka menikmatinya percuma. Setiap orang memperkecilkan nilainya kepada mereka.</li>
      </ul>
      <p>Jadi pasaran menyediakan barang awam terlalu sedikit, atau tidak langsung: kegagalan pasaran. Itu menjadikan <b>kerajaan</b> pengeluar yang lazim, membayar dengan cukai yang mesti dibayar semua orang, yang menamatkan penumpang percuma. Pertahanan negara, benteng banjir dan penyelidikan asas disediakan dengan cara ini.</p>`,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: "Berbaloi bersama, bukan kepada sesiapa bersendirian",
  },
  {
    kicker: '6.3', title: "Sumber milik bersama", sub: "tragedi milik bersama",
    body: `
      <p class="lede"><b>Sumber milik bersama</b> bersaing tetapi tidak boleh dikecualikan. Setiap pengguna mengambil apa yang dikehendakinya dan tidak mengendahkan apa yang ditinggalkannya untuk orang lain, jadi individu persendirian menggunakannya secara berlebihan: <b>tragedi milik bersama</b>.</p>
      <p>Di sebuah tasik hipotesis, setiap bot mendaratkan ${C.a} − <i>n</i> tan seminggu apabila <i>n</i> bot menangkap ikan di situ: semakin banyak bot, semakin sedikit ikan setiap bot. Menjalankan sebuah bot seminggu menelan kos bersamaan nilai ${C.cost} tan.</p>
      <ul>
        <li>Bot baharu membandingkan tangkapan <i>sendiri</i> dengan kosnya. Ia menyertai selagi tangkapan setiap bot melebihi ${C.cost} tan, jadi bot terus datang sehingga ada ${M.N_OPEN}, setiap satu menangkap ${M.avgCatch(M.N_OPEN)} tan, tepat sama dengan kosnya. Tasik itu tidak menghasilkan apa-apa melebihi kos bot.</li>
        <li>Tetapi setiap bot baharu juga merendahkan tangkapan setiap bot lain: kos luaran. Apa yang ditambah satu bot lagi kepada jumlah tasik (biru) ialah tangkapannya sendiri tolak apa yang diambilnya daripada yang lain. Itu sama dengan kos pada ${M.N_EFF} bot, bilangan terbaik: ${M.N_EFF} bot mendaratkan ${M.total(M.N_EFF)} tan dengan kos ${C.cost * M.N_EFF}, keuntungan ${M.rent(M.N_EFF)} tan seminggu.</li>
      </ul>
      <p>Akses terbuka membawa dua kali ganda bot, keuntungan bersih yang lebih kecil (tiada), dan stok ikan yang ditangkap sehingga susut. Logik yang sama menyebabkan padang ragut bersama diragut berlebihan, air bawah tanah dipam berlebihan dan udara dipenuhi karbon.</p>
      <p>Pembetulan menjadikan sumber itu bertindak seolah-olah ada yang memilikinya: lesen menangkap ikan atau kuota tangkapan, yuran bagi setiap bot, atau hak harta (bahagian tangkapan yang boleh didagangkan).</p>`,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: "Bot berpusu-pusu sehingga tiada apa yang tinggal",
  },
  {
    kicker: '6.4', title: "Cukai dan subsidi seunit", sub: "siapa membayar, siapa rugi, apa yang hilang",
    body: `
      <p class="lede">Cukai seunit mewujudkan baji antara apa yang dibayar pembeli dengan apa yang disimpan penjual. Dalam pasaran bersaing tanpa eksternaliti, ia mengecilkan kuantiti dan mencipta kerugian mati.</p>
      <p>Pasaran bersaing hipotesis, sebelum dan selepas cukai ${usd(PT.t, 2)} seunit ke atas penjual (penawaran naik sebanyak cukai):</p>
      ${ptTable}
      <p>Lebihan pengguna jatuh sebanyak ${usd(PTS.cs - PTE.cs, 1)}k dan lebihan pengeluar sebanyak ${usd(PTS.ps - PTE.ps, 1)}k: ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k kesemuanya. Kerajaan mendapat ${usd(PTE.rev, 1)}k daripadanya. Selebihnya, ${usd(PTE.dwl, 1)}k, tidak pergi kepada sesiapa: kerugian mati, urus niaga antara ${PTE.Q} dan ${P0.Q} ribu unit yang dihentikan oleh cukai.</p>
      <p>Siapa yang menanggung cukai bergantung pada <b>kenyalan harga</b>, bukan siapa yang menghantar wang. Di sini pembeli membayar ${usd(PTE.Pb - P0.P, 2)} lebih dan penjual menyimpan ${usd(P0.P - PTE.Ps, 2)} kurang: pembeli menanggung ${pc(M.PT_BUY)}, kerana permintaan ialah sisi yang lebih tidak kenyal (lebih curam). Tukarkan kecerunan dan pembeli akan menanggung ${pc(PT.ss / (PT.ss - PT.ds))}. Sisi yang lebih tidak kenyal menanggung lebih banyak cukai; dan semakin kenyal permintaan atau penawaran, semakin banyak kuantiti jatuh dan semakin besar kerugian mati.</p>
      <p><b>Subsidi</b> seunit berfungsi sebaliknya: penawaran bergerak ke bawah sebanyak subsidi, kuantiti meningkat melepasi yang cekap, pembeli membayar kurang dan penjual menerima lebih, dan kos kerajaan melebihi keuntungan pembeli dan penjual sebanyak kerugian mati.</p>`,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: "Baji cukai",
  },
  {
    kicker: '6.4', title: "Mencukai monopoli", sub: "sekaligus atau seunit",
    body: `
      <p class="lede"><b>Cukai sekaligus</b> (jumlah tetap, tidak kira berapa banyak dijual) hanya mengubah kos tetap. Ia membiarkan kos sut, jadi harga dan kuantiti firma tidak berubah. <b>Cukai seunit</b> menaikkan kos sut, jadi firma mengeluarkan kurang dan mengenakan harga lebih.</p>
      <p>Pembuat ubat hipotesis yang mempunyai paten ialah monopoli. Ia mengeluarkan kuantiti di mana MR = MC dan mengenakan harga pada lengkung permintaan di atasnya:</p>
      ${monoTable}
      <ul>
        <li><b>Cukai seunit</b> sebanyak ${usd(MO.t)} sedos: MC dan ATC kedua-duanya naik sebanyak ${usd(MO.t)}. MR = MC pada kuantiti yang lebih kecil, ${MU.Q} ribu, dan harga naik kepada ${usd(MU.P)}. Pengguna membayar ${usd(MU.P - M0.P)} daripada cukai ${usd(MO.t)}; kerugian mati monopoli bertambah.</li>
        <li><b>Cukai sekaligus</b> sebanyak ${usd(MO.T)}k: hanya ATC naik. MC tidak berubah, jadi MR = MC pada ${ML.Q} ribu dos yang sama dan ${usd(ML.P)}. Keuntungan jatuh tepat sebanyak cukai, daripada ${usd(M0.profit)}k kepada ${usd(ML.profit)}k; tiada apa-apa lagi yang berubah. Perkara yang sama berlaku bagi subsidi sekaligus, atau yuran lesen.</li>
      </ul>
      <p>Jadi cukai sekaligus mengambil sebahagian keuntungan monopoli tanpa memburukkan ketidakcekapannya; cukai seunit memburukkannya. Peraturannya sama bagi setiap struktur pasaran: hanya perubahan dalam kos sut atau faedah sut mengubah kuantiti.</p>`,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: "MC bergerak, atau hanya ATC",
  },
  {
    kicker: '6.4', title: "Mengawal selia monopoli", sub: "siling harga, subsidi monopoli semula jadi, dan antitrust",
    body: `
      <p class="lede">Siling harga ke atas monopoli boleh <i>menaikkan</i> outputnya. Di bawah harga monopoli, siling itu menjadi hasil sut firma, jadi ia menjual setiap unit yang dikehendaki pembeli pada harga itu.</p>
      <p>Syarikat air hipotesis ialah <b>monopoli semula jadi</b>: paipnya berkos ${usd(R.F)}k sebulan walau berapa banyak rumah yang dibekalnya, dan setiap rumah tambahan berkos ${usd(R.mc)}, jadi ATC jatuh merentasi seluruh pasaran. Rajah menurunkan siling daripada harga monopoli:</p>
      ${regTable}
      <ul>
        <li><b>Tidak dikawal selia</b>, ia mengenakan ${usd(RM.P)}, membekalkan ${RM.Q} ribu rumah dan memperoleh ${usd(M.regProfit(RM.P))}k.</li>
        <li><b>Harga pulangan saksama</b>, P = ATC = ${usd(RF.P)}: ia membekalkan ${RF.Q} ribu rumah dan memperoleh keuntungan normal. Lebih cekap, tetapi sebahagian kerugian mati kekal.</li>
        <li><b>Harga optimum sosial</b>, P = MC = ${usd(RE.P)}: ia membekalkan ${RE.Q} ribu rumah, kuantiti yang cekap dari segi peruntukan, tanpa kerugian mati. Tetapi ATC di situ ialah ${usd(M.rATC(RE.Q))}, jadi ia rugi ${usd(-M.regProfit(RE.P))}k sebulan, seluruh kos tetapnya. Untuk kekal beroperasi pada kuantiti yang cekap, monopoli semula jadi memerlukan <b>subsidi sekaligus</b> sebesar itu.</li>
      </ul>
      <p>Kawalan harga bertindak secara berbeza mengikut struktur pasaran. Dalam persaingan sempurna, siling yang mengikat mengurangkan kuantiti dan menyebabkan kekurangan; pada monopoli, siling antara MC dan harga monopoli menaikkan kuantiti. Siling di bawah tempat MC bertemu permintaan menyebabkan kekurangan dalam kedua-duanya. Begitu juga gaji minimum yang ditetapkan dalam pasaran buruh monopsoni boleh menaikkan guna tenaga (Unit 5), sedangkan dalam pasaran bersaing ia menurunkannya.</p>
      <p><b>Dasar antitrust</b> cuba menjadikan pasaran lebih bersaing: menyekat penggabungan yang akan mewujudkan kuasa pasaran, memecahkan monopoli, dan mengharamkan penetapan harga oleh firma yang bersekongkol (di AS, Sherman Act 1890 dan Clayton Act 1914).</p>`,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: "Siling turun ke P = MC",
  },
  {
    kicker: '6.5', title: "Mengukur ketidaksamaan", sub: "lengkung Lorenz dan pekali Gini",
    body: `
      <p class="lede"><b>Lengkung Lorenz</b> menunjukkan berapa bahagian semua pendapatan yang diterima oleh 20%, 40%, 60% … isi rumah termiskin. Semakin jauh ia melorot di bawah garis kesamaan, semakin tidak sama taburannya.</p>
      <p>Jika setiap isi rumah mempunyai pendapatan yang sama, 40% termiskin akan mendapat 40% daripadanya: <b>garis kesamaan</b> 45°. Lengkung Lorenz sebenar melengkung di bawahnya. Lengkung sebuah negara hipotesis, mengikut satu perlima isi rumah:</p>
      ${lorTable}
      <p><b>Pekali Gini</b> meringkaskan lengkung itu dalam satu nombor: luas antara garis kesamaan dengan lengkung Lorenz (<i>A</i>) sebagai bahagian daripada seluruh segi tiga di bawah garis (<i>A</i> + <i>B</i>). Ia berjulat daripada 0 (kesamaan sempurna) hingga 1 (satu isi rumah mendapat segala-galanya). Di sini ia jatuh daripada ${g(M.gini(M.LOR.k0))} bagi pendapatan pasaran kepada ${g(M.gini(M.LOR.k1))} selepas cukai dan pindahan. Gini yang lebih tinggi bermakna lebih banyak ketidaksamaan.</p>
      <p>Lengkung Lorenz dan pekali Gini membandingkan taburan merentas negara, merentas dasar (sebelum dan selepas cukai, seperti di sini) dan sepanjang masa. Tahap pendapatan dan kadar kemiskinan juga sangat berbeza dalam sesebuah negara, merentas kumpulan mengikut umur, jantina dan kaum. Peperiksaan AP meminta anda membaca dan membandingkan ukuran ini, bukan melukis lengkung Lorenz atau mengira Gini.</p>
      <p>Pendapatan ialah aliran (pendapatan dalam setahun); <b>kekayaan</b> ialah stok (apa yang dimiliki isi rumah, tolak apa yang dihutangnya). Kekayaan biasanya ditaburkan jauh lebih tidak sama daripada pendapatan.</p>`,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: "Melengkung di bawah garis kesamaan",
  },
  {
    kicker: '6.5', title: "Punca ketidaksamaan", sub: "produk sut, dan apa yang membentuknya",
    body: `
      <p class="lede">Dalam pasaran faktor, setiap faktor pengeluaran dibayar nilai produk sutnya. Orang yang berbeza membawa jumlah dan jenis faktor yang berbeza, jadi pasaran menghasilkan pendapatan yang berbeza.</p>
      <p>Tiga pekerja hipotesis di firma yang sama, yang outputnya dijual pada ${usd(W.P)} seunit. Satu jam lagi bagi setiap seorang menghasilkan ${W.mp.join(', ')} unit, jadi firma akan membayar setiap seorang nilai jam itu: ${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}. Pendapatan mereka berbeza ${M.WAGES.at(-1) / M.WAGES[0]} kali ganda kerana produk sut mereka berbeza.</p>
      <p>Punca ketidaksamaan pendapatan dan kekayaan termasuk:</p>
      <ul>
        <li><b>Modal insan</b>: pendidikan, latihan dan kemahiran menaikkan produk sut.</li>
        <li><b>Modal sosial</b>: rangkaian dan hubungan yang membuka pekerjaan dan peluang.</li>
        <li><b>Warisan</b>: kekayaan yang diwariskan memperoleh pendapatan (sewa, bunga, keuntungan) tanpa bekerja.</li>
        <li><b>Diskriminasi</b>, yang membayar sesetengah kumpulan kurang daripada produk sut mereka atau menghalang mereka daripada sesetengah pekerjaan.</li>
        <li><b>Akses kepada pasaran kewangan</b>: mereka yang boleh meminjam boleh melabur dalam pendidikan atau perniagaan.</li>
        <li><b>Mobiliti</b>: sama ada orang boleh berpindah ke tempat kerja mereka paling bernilai.</li>
        <li><b>Kuasa tawar-menawar</b> dalam firma, kesatuan sekerja dan keluarga.</li>
        <li><b>Struktur cukai</b>: cukai progresif dan regresif (halaman seterusnya).</li>
      </ul>`,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: "Dibayar nilai produk sut",
  },
  {
    kicker: '6.5', title: "Cukai dan pindahan", sub: "progresif, berkadar dan regresif",
    body: `
      <p class="lede">Cukai dinilai mengikut <b>kadar cukai purata</b>nya, cukai yang dibayar sebagai bahagian daripada pendapatan, merentas pendapatan. <b>Progresif</b>: kadar naik dengan pendapatan. <b>Berkadar</b> (cukai rata): kekal sama. <b>Regresif</b>: kadar jatuh.</p>
      <p>Tiga cukai hipotesis pada empat pendapatan (ribu dolar setahun), cukai yang dibayar dan kadar purata:</p>
      ${taxTable}
      <p>Di bawah cukai regresif, isi rumah ${usd(T.inc[3])}k masih membayar lebih banyak dolar (${usd(T.kinds[2].paid[3], 1)}k berbanding ${usd(T.kinds[2].paid[0], 1)}k) tetapi <i>bahagian</i> pendapatan yang lebih kecil: ${pc(T.kinds[2].rates[3])} berbanding ${pc(T.kinds[2].rates[0])}. Nilaikan mengikut kadar, bukan jumlah.</p>
      <ul>
        <li>Cukai pendapatan persekutuan AS adalah progresif: lapisan pendapatan yang lebih tinggi dicukai pada kadar sut yang lebih tinggi.</li>
        <li>Cukai jualan biasanya regresif: isi rumah yang lebih miskin membelanjakan bahagian pendapatan yang lebih besar, jadi membayar bahagian yang lebih besar daripadanya dalam cukai jualan.</li>
        <li>Cukai gaji dengan had pendapatan, seperti cukai Social Security AS, adalah regresif di atas had itu.</li>
      </ul>
      <p><b>Bayaran pindahan</b> ialah bayaran daripada kerajaan yang tidak diberi barang atau perkhidmatan sebagai balasan: faedah pengangguran, bantuan makanan, Social Security. Cukai progresif dan pindahan menggerakkan lengkung Lorenz ke arah garis kesamaan dan menurunkan pekali Gini, seperti pada halaman sebelumnya. Cukai regresif melebarkan ketidaksamaan.</p>`,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: "Kadar naik, kekal, atau jatuh",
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
const goodPlate = G => ({ text: `${G.name}: ${G.rival ? 'rival' : 'non-rival'} dan ${G.excl ? 'excludable' : 'non-excludable'}. ${G.key === 'public' ? "Pasaran menyediakannya terlalu sedikit kerana penumpang percuma; kerajaan biasanya menyediakannya." : G.key === 'common' ? "Terbuka kepada semua tetapi habis apabila digunakan, jadi digunakan berlebihan." : G.key === 'club' ? "Dijual kepada ahli; seorang pengguna lagi tidak berkos apa-apa sehingga ia sesak." : "Pasaran menyediakannya dengan cekap."}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: "Pasaran bagi bahan kimia itu: permintaan ialah faedah sut pembeli, persendirian dan sosial; penawaran ialah kos persendirian sut firma.", facts: () => [['demand', `P = ${N.d0} − Q`], ["penawaran (MPC)", `P = ${N.s0} + Q`]] },
  meq: { text: "Di mana permintaan bertemu penawaran: apa yang dikeluarkan pasaran apabila pembeli dan penjual hanya menimbang kos dan faedah mereka sendiri.", facts: () => [["Qm", `${NM.Q} ribu barel`], ['price', usd(NM.P)]] },
  msc: { text: "Kos sosial sut: kos firma bagi sebarel ditambah kos luaran asapnya kepada bandar. Anak panah biru ialah kos luaran sebarel.", facts: s => [['MEC', usd(ne(s).e)], ['MSC', "MPC + MEC"]] },
  opt: { text: "Optimum sosial, di mana faedah sosial sut sama dengan kos sosial sut.", facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)} ribu barel`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: "Kerugian mati: barel daripada Q* hingga Qm, masing-masing menelan kos kepada masyarakat lebih daripada nilainya. Pengeluaran berlebihan.", facts: s => { const { e, o } = ne(s); return [["unit terlalu banyak", (NM.Q - o.Q).toFixed(1)], ['area', `${usd((NM.Q - o.Q) * e / 2)}k seminggu`], ["pada MEC penuh", `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: "Pasaran tanpa eksternaliti: permintaan ialah faedah sosial sut dan penawaran kos sosial sut, jadi keseimbangan ialah kuantiti yang cekap.", facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ["jumlah lebihan paling banyak", `${usd(M.TS)}k`]] },
  surplus: { text: "Jumlah lebihan pada unit yang dikeluarkan: nilainya kepada pembeli tolak kosnya kepada penjual.", facts: s => [['quantity', eq(s).toFixed(1)], ["jumlah lebihan", `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: "Kerugian mati: lebihan yang hilang pada kuantiti selain yang cekap, kerana mengeluarkan terlalu sedikit atau terlalu banyak.", facts: s => [['quantity', eq(s).toFixed(1)], ["kerugian mati", `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: "Kuantiti yang dikeluarkan, dan faedah sut serta kos sut unit terakhir: MSB pada permintaan, MSC pada penawaran.", facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? "MSB > MSC: keluarkan lebih banyak" : N.S(q) > N.D(q) + 0.5 ? "MSC > MSB: keluarkan kurang" : "MSB = MSC"]]; } },
  posmkt: { text: "Pasaran bagi suntikan selesema: permintaan ialah faedah persendirian sut pembeli; penawaran ialah kos sut, persendirian dan sosial.", facts: () => [["permintaan (MPB)", `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${PM.Q} ribu pada ${usd(PM.P)}`]] },
  msb: { text: "Faedah sosial sut: faedah pembeli sendiri ditambah perlindungan yang diberikan suntikan kepada orang lain. Anak panah biru ialah faedah luaran sesuntikan.", facts: s => [['MEB', usd(po(s).e)], ['MSB', "MPB + MEB"]] },
  posopt: { text: "Optimum sosial, di mana faedah sosial sut sama dengan kos sosial sut.", facts: s => [['Q*', `${po(s).o.Q.toFixed(1)} ribu suntikan`]] },
  posdwl: { text: "Kerugian mati: suntikan daripada Qm hingga Q* bernilai lebih kepada masyarakat daripada kosnya, tidak dibeli. Pengeluaran kurang.", facts: s => { const { e, o } = po(s); return [["unit terlalu sedikit", (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: "Pasaran bahan kimia: permintaan, penawaran sebelum cukai (MPC) dan kos sosial sut.", facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: "Penawaran dengan cukai seunit ke atas penjual: kos sut mereka ditambah cukai. Pada cukai yang sama dengan kos luaran, ia terletak pada MSC.", facts: s => [['tax', usd(pg(s).t)], ["cukai Pigou penuh", usd(N.mec)]] },
  pigeq: { text: "Keseimbangan dengan cukai. Pembeli membayar Pb; penjual menyimpan Ps = Pb − cukai.", facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 1)], ["Ps", usd(a.Ps, 1)]]; } },
  pigrev: { text: "Hasil cukai: cukai sebarel didarab barel yang dijual.", facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: "Kerugian mati yang tinggal: barel yang masih dikeluarkan melebihi Q*. Ia hilang apabila cukai sama dengan kos luaran.", facts: s => [["kerugian mati", `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: "Pasaran suntikan selesema: permintaan sebelum subsidi (MPB), faedah sosial sut, dan penawaran.", facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: "Permintaan dengan subsidi seunit kepada pembeli: faedah mereka sendiri ditambah subsidi. Pada subsidi yang sama dengan faedah luaran, ia terletak pada MSB.", facts: s => [['subsidy', usd(sb(s).s)], ["subsidi Pigou penuh", usd(P.meb)]] },
  subeq: { text: "Keseimbangan dengan subsidi. Penjual menerima Ps; pembeli membayar Pb = Ps − subsidi.", facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ["Ps", usd(a.Ps, 1)], ["Pb", usd(a.Pb, 1)]]; } },
  subcost: { text: "Kos subsidi kepada kerajaan: subsidi sesuntikan didarab suntikan yang dibeli.", facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: "Kerugian mati yang tinggal: suntikan antara kuantiti yang dibeli dengan Q*.", facts: s => [["kerugian mati", `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: "Nilai lampu jalan kepada setiap jiran bersendirian. Setiap satu kurang daripada kosnya.", facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: "Lampu itu tidak bersaing, jadi nilainya kepada jalan itu ialah jumlah ketiga-tiga faedah.", facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: "Kos lampu jalan. Di atas mana-mana satu faedah, di bawah jumlahnya: berbaloi dibina, tetapi tiada sesiapa membelinya bersendirian.", facts: () => [['cost', usd(F.cost)]] },
  catch: { text: "Tangkapan setiap bot: tangkapan mingguan setiap bot sendiri, menurun apabila lebih banyak bot berkongsi tasik.", facts: () => [["dengan n bot", `${C.a} − n tan`]] },
  marg: { text: "Apa yang ditambah satu bot lagi kepada jumlah tangkapan tasik: tangkapannya sendiri tolak apa yang diambilnya daripada semua yang lain.", facts: () => [["dengan n bot", `${C.a} − 2n tan`], ["sama dengan kos pada", `${M.N_EFF} boats`]] },
  boatcost: { text: "Kos menjalankan sebuah bot seminggu, dalam tan ikan.", facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: "Bot yang menangkap ikan di tasik. Setiap satu menyertai selagi tangkapannya sendiri melebihi kosnya, jadi mereka terus datang sehingga tangkapan setiap bot sama dengan kos.", facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ["tangkapan setiap bot", `${M.avgCatch(n).toFixed(1)} t`], ["keuntungan bersih", `${M.rent(n).toFixed(1)} t`], ["akses terbuka / terbaik", `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: "Pasaran bersaing tanpa eksternaliti, sebelum cukai.", facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: "Penawaran dengan cukai seunit ke atas penjual: dinaikkan sebanyak cukai pada setiap kuantiti.", facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: "Pasaran dengan cukai: pembeli membayar Pb, penjual menyimpan Ps, dan kuantiti jatuh.", facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 2)], ["Ps", usd(a.Ps, 2)]]; } },
  ptrev: { text: "Hasil cukai: cukai didarab kuantiti yang dijual, diambil daripada lebihan pengguna dan lebihan pengeluar.", facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: "Kerugian mati: urus niaga yang bernilai lebih kepada pembeli daripada kos kepada penjual, yang dihentikan oleh cukai.", facts: s => [["kerugian mati", `${usd(pt(s).dwl, 1)}k`], ["ditanggung pembeli", pc(M.PT_BUY)]] },
  monomkt: { text: "Permintaan dan hasil sut monopoli. MR jatuh dua kali lebih pantas daripada permintaan.", facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: "Kos sut dan kos purata keseluruhan sebelum sebarang cukai.", facts: () => [['MC', `${MO.c} + Q`], ["kos tetap", `${usd(MO.F)}k`]] },
  monotax: { text: "Kos dengan cukai. Cukai seunit menaikkan MC dan ATC; cukai sekaligus hanya menaikkan ATC, jadi MR = MC di tempat asalnya.", facts: s => { const { x } = mo(s); return [['now', x.half ? `sekaligus ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: "Keuntungan monopoli: (P − ATC) × Q.", facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: "Kuantiti di mana MR = MC, dan harga yang dibaca ke atas pada lengkung permintaan.", facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: "Syarikat air: monopoli semula jadi. Kos tetap begitu besar sehingga ATC jatuh merentasi seluruh pasaran.", facts: () => [["kos tetap", `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: "Tiga harga: tidak dikawal selia (MR = MC), pulangan saksama (P = ATC) dan optimum sosial (P = MC).", facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ["pulangan saksama", `${usd(RF.P)}, ${RF.Q}`], ["P = MC", `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: "Siling harga. Di bawah harga monopoli, ia ialah hasil sut firma sehingga lengkung permintaan, jadi firma membekalkan setiap rumah yang sanggup membayarnya.", facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: "Keuntungan (di atas ATC) atau kerugian (di bawahnya): (P − ATC) × Q. Pada P = MC kerugian ialah seluruh kos tetap.", facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: "Kerugian mati: rumah yang menilai air melebihi kos sutnya, tidak dibekalkan.", facts: s => [["kerugian mati", `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: "Garis kesamaan: setiap bahagian isi rumah mendapat bahagian pendapatan yang sama.", facts: () => [["Gini", '0']] },
  lorenz0: { text: "Lengkung Lorenz pendapatan pasaran, sebelum cukai dan pindahan.", facts: () => [["Gini", g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: "Lengkung Lorenz kini: bahagian pendapatan yang diterima oleh bahagian isi rumah termiskin. Cukai dan pindahan menggerakkannya ke arah garis kesamaan.", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: "Kawasan A, antara garis kesamaan dengan lengkung Lorenz. Pekali Gini ialah A ÷ (A + B).", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: "Kawasan B, di bawah lengkung Lorenz. A + B ialah seluruh segi tiga di bawah garis kesamaan.", facts: () => [["A + B", "separuh segi empat sama"]] },
  output: { text: "Apa yang dihasilkan satu jam lagi bagi setiap pekerja: produk sutnya.", facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: "Setiap upah: nilai produk sut, harga output didarab produk sut.", facts: () => W.mp.map((m, i) => [W.who[i], `${usd(M.WAGES[i])} sejam`]) },
  rates: { text: "Kadar cukai purata pada setiap pendapatan: cukai dibayar ÷ pendapatan. Meningkat: progresif; mendatar: berkadar; menurun: regresif.", facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};
