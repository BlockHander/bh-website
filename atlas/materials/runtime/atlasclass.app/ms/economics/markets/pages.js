// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["kuantiti ditawarkan", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `kuantiti diminta apabila pendapatan meningkat ${M.INC.dI}%`, "kenyalan pendapatan", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "biasa, mewah" : "biasa, keperluan"]));
const crossTable = tbl(['good', `kuantiti diminta apabila ${M.CROSS.of} meningkat ${M.CROSS.dP}%`, "kenyalan silang harga", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "lebihan pengguna", "lebihan pengeluar", 'government', "kerugian mati"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Penawaran dan permintaan", sub: "harga, kenyalan dan lebihan",
    body: `
      <p class="lede">Harga pasaran tidak ditetapkan oleh sesiapa, namun ia menjawab siapa yang mendapat barang dan siapa yang membuatnya.</p>
      <p>Rajah ini ialah pasaran hipotesis bagi kepingan piza di sebuah bandar kolej: harga dalam dolar sekeping, kuantiti dalam ribu kepingan seminggu. Permintaan pembeli menurun, penawaran penjual menaik, dan keduanya bersilang pada ${usd(E0.P)} dan ${E0.Q} ribu kepingan.</p>
      <p>Susuri kepingan dari yang pertama hingga yang ke-${E0.Q} ribu. Setiap satu bernilai lebih kepada sesetengah pembeli daripada ${usd(E0.P)} yang dibayar (merah: <b>lebihan pengguna</b>), dan berkos kurang kepada sesetengah penjual untuk dibuat daripada ${usd(E0.P)} yang diterima (biru: <b>lebihan pengeluar</b>). Kedua-dua kawasan itu ialah nilai pasaran kepada orang di dalamnya.</p>
      <p>Bab ini membina gambaran itu dan kemudian menggunakannya: sejauh mana pembeli dan penjual bertindak balas kepada harga (<b>kenyalan</b>), apa yang menggerakkan keseimbangan, dan apa yang dilakukan cukai, kawalan harga, subsidi, kuota dan tarif kepada kedua-dua kawasan. Kebanyakan jawapan bergantung pada satu bentuk: segi tiga <b>kerugian mati</b>.</p>
      <p>Ini ialah Unit 2 AP Microeconomics, 20–25% daripada bahagian aneka pilihan, dan graf tempat kebanyakan soalan respons bebas dilukis.</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "Nilai pasaran",
  },
  {
    kicker: '2.1', title: "Tuntutan", sub: "hukum permintaan, dan permintaan pasaran",
    body: `
      <p class="lede"><b>Permintaan</b> ialah kuantiti yang pembeli sanggup dan mampu beli pada setiap harga, dengan faktor lain tetap. <b>Hukum permintaan</b>: perubahan dalam harga sendiri sesuatu barang mengubah kuantiti diminta ke arah yang bertentangan.</p>
      <p>Pembeli bertindak balas kepada <b>insentif</b>, seperti harga, dalam <b>kekangan</b>: pendapatan, masa, serta undang-undang dan peraturan mereka. Dan pasaran memerlukan <b>hak harta</b>: tiada siapa membayar untuk sekeping yang penjual tiada hak menjualnya, atau pembeli tiada hak menyimpannya.</p>
      <p>Mengapa lengkung permintaan menurun:</p>
      <ul>
        <li><b>Kesan penggantian</b>: sekeping yang lebih mahal menjadikan burger dan sandwic secara relatif lebih murah, jadi pembeli bertukar.</li>
        <li><b>Kesan pendapatan</b>: sekeping yang lebih mahal menjadikan pendapatan yang sama membeli kurang.</li>
        <li><b>Utiliti sut yang menurun</b>: setiap sekeping tambahan menambah kurang kepuasan daripada yang sebelumnya, jadi pembeli membayar kurang untuk lebih banyak. Itulah sebabnya lengkung permintaan juga lengkung <b>faedah sut</b>.</li>
      </ul>
      <p>Perubahan dalam harga menggerakkan pembeli <b>di sepanjang</b> lengkung: perubahan dalam kuantiti diminta, tidak pernah anjakan.</p>
      <p><b>Permintaan pasaran</b> ialah jumlah permintaan setiap pembeli: pada setiap harga, jumlahkan kuantiti merentas. Rajah menambah dua kumpulan (merah dan biru) pada setiap harga:</p>
      ${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "Permintaan pasaran, dijumlahkan merentas",
  },
  {
    kicker: '2.1', title: "Anjakan permintaan", sub: "penentu permintaan",
    body: `
      <p class="lede">Perubahan dalam apa-apa selain harga sendiri barang itu menganjakkan seluruh lengkung permintaan: <b>peningkatan permintaan</b> (ke kanan) atau <b>penurunan</b> (ke kiri).</p>
      <p><b>Penentu permintaan</b>:</p>
      <ul>
        <li><b>Citarasa</b> dan keutamaan.</li>
        <li><b>Pendapatan</b>: lebih banyak pendapatan menaikkan permintaan terhadap <b>barang biasa</b> dan menurunkannya terhadap <b>barang inferior</b> (jenama kedai, perjalanan bas).</li>
        <li><b>Harga barang berkaitan</b>: <b>barang ganti</b> yang lebih mahal menaikkan permintaan; <b>barang pelengkap</b> yang lebih mahal menurunkannya.</li>
        <li><b>Jangkaan</b> harga atau pendapatan akan datang.</li>
        <li><b>Bilangan pembeli</b>.</li>
      </ul>
      <p>Dalam rajah harga kekal pada ${usd(E0.P)} sementara lengkung bergerak ${M.DSH.by} ribu kepingan ke satu arah atau yang lain: kuantiti diminta pada ${usd(E0.P)} berubah daripada ${E0.Q} kepada ${M.qd(E0.P, M.DSH.by)} atau kepada ${M.qd(E0.P, -M.DSH.by)}. Rajah menamakan puncanya setiap kali.</p>
      <p>‘Permintaan’ ialah keseluruhan lengkung; ‘kuantiti diminta’ ialah satu titik padanya. Asingkan kedua-duanya dalam setiap jawapan: penentu mengubah permintaan; harga mengubah kuantiti diminta.</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "Lengkung itu sendiri bergerak",
  },
  {
    kicker: '2.2', title: "Penawaran", sub: "hukum penawaran, dan apa yang menganjakkannya",
    body: `
      <p class="lede"><b>Penawaran</b> ialah kuantiti yang penjual sanggup dan mampu jual pada setiap harga. <b>Hukum penawaran</b>: perubahan dalam harga sendiri mengubah kuantiti ditawarkan ke arah yang sama, pergerakan di sepanjang lengkung penawaran.</p>
      ${supTable}
      <p>Harga yang lebih tinggi menjadikan lebih banyak output berbaloi dikeluarkan, walaupun setiap sekeping tambahan berkos lebih untuk dibuat. <b>Penawaran pasaran</b> ialah jumlah penawaran setiap penjual pada setiap harga, dijumlahkan merentas seperti permintaan, dan ia menaik.</p>
      <p>Penjual bertindak balas kepada insentif dan teknologi. <b>Penentu penawaran</b> menganjakkan lengkung:</p>
      <ul>
        <li><b>Harga input</b>: keju yang lebih mahal atau upah yang lebih tinggi menganjakkan penawaran ke kiri.</li>
        <li><b>Teknologi</b> dan produktiviti: ketuhar yang lebih pantas menganjakkannya ke kanan.</li>
        <li><b>Bilangan penjual</b>.</li>
        <li><b>Cukai dan subsidi</b> bagi setiap unit, dan peraturan (2.8).</li>
        <li><b>Harga barang lain</b> yang boleh dibuat penjual dengan sumber yang sama.</li>
        <li><b>Jangkaan</b> harga akan datang.</li>
      </ul>
      <p>Dalam rajah harga bergerak dahulu (di sepanjang S), kemudian lengkung beranjak ${M.SUP.shift} ribu kepingan ke setiap arah pada ${usd(E0.P)}. Peningkatan penawaran ialah anjakan ke kanan, yang pada graf juga kelihatan seperti anjakan ke bawah: setiap kuantiti ditawarkan pada harga yang lebih rendah.</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "Di sepanjang, kemudian beranjak",
  },
  {
    kicker: '2.3', title: "Kenyalan harga permintaan", sub: "formula titik tengah",
    body: `
      <p class="lede"><b>Kenyalan harga permintaan</b> mengukur betapa kuat kuantiti diminta bertindak balas kepada harga: perubahan peratusan dalam kuantiti diminta dibahagi perubahan peratusan dalam harga.</p>
      <p>Untuk mendapat jawapan yang sama ke arah mana pun harga bergerak, AP menggunakan <b>formula titik tengah</b>: setiap perubahan diambil sebagai peratusan daripada purata dua nilai.</p>
      <div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
      <p>Daripada $${b1} kepada $${b2}, kuantiti diminta jatuh daripada ${M.qd(b1)} kepada ${M.qd(b2)}: −${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}, berbanding kenaikan harga 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}. |<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}. Kenaikan $1 yang sama daripada $${a1} kepada $${a2} memberi ${g(M.PED_E[0])}.</p>
      <p>Kenyalan negatif bagi permintaan; ia dibaca mengikut saiznya. Lebih besar daripada 1: <b>kenyal</b>; kurang daripada 1: <b>tidak kenyal</b>; tepat 1: <b>kenyal unit</b>, harga dan kuantiti berubah secara berkadar. 0 ialah <b>tidak kenyal sempurna</b> (lengkung menegak); tak terhingga, <b>kenyal sempurna</b> (mendatar).</p>
      <p><b>Kecerunan bukan kenyalan.</b> Garis itu jatuh $1 bagi setiap ${MK.b} ribu kepingan di sepanjangnya, namun separuh atas kenyal dan separuh bawah tidak kenyal: tinggi pada garis, perubahan $1 ialah peratusan kecil daripada harga dan perubahan ${MK.b} ribu ialah peratusan besar daripada kuantiti yang kecil. Pada titik tengahnya, ${usd(M.PUNIT)}, ia kenyal unit.</p>
      <p>Permintaan lebih kenyal apabila terdapat lebih banyak <b>pengganti rapat</b>, apabila barang itu mengambil bahagian belanjawan yang lebih besar, apabila ia kemewahan dan bukan keperluan, dan dengan masa yang lebih panjang untuk menyesuaikan diri.</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "Kenyal di atas, tidak kenyal di bawah",
  },
  {
    kicker: '2.3', title: "Ujian jumlah hasil", sub: "apa yang dilakukan perubahan harga kepada perbelanjaan",
    body: `
      <p class="lede"><b>Jumlah hasil</b> ialah harga × kuantiti: apa yang diterima penjual, dan apa yang dibelanjakan pembeli (<b>jumlah perbelanjaan</b>). Arah pergerakannya apabila harga berubah bergantung pada kenyalan permintaan.</p>
      ${trTable}
      <ul>
        <li>Permintaan <b>tidak kenyal</b>: harga dan jumlah hasil bergerak ke arah yang <b>sama</b>. Daripada $${a1} kepada $${a2}, kuantiti jatuh secara berkadar kurang daripada harga naik, dan TR berubah daripada $${M.TRT[0][0]} kepada $${M.TRT[0][1]} ribu.</li>
        <li>Permintaan <b>kenyal</b>: keduanya bergerak ke arah yang <b>bertentangan</b>. Daripada $${b1} kepada $${b2}, TR berubah daripada $${M.TRT[2][0]} kepada $${M.TRT[2][1]} ribu.</li>
        <li><b>Kenyal unit</b>: perubahan harga yang kecil tidak mengubah TR, pada maksimumnya: $${M.TRMAX} ribu pada ${usd(M.PUNIT)}.</li>
      </ul>
      <p>Segi empat tepat merah dalam rajah ialah TR: tingginya harga, lebarnya kuantiti. Menaikkan harga menambah ketinggian dan mengurangkan lebar; yang mana menang ialah kenyalan. Di sebelah kanan, TR meningkat selagi kepingan yang dijual mendaki melalui bahagian kenyal, memuncak di mana permintaan kenyal unit, dan jatuh melalui bahagian tidak kenyal.</p>
      <p>Jadi penjual yang menghadapi permintaan tidak kenyal memperoleh lebih dengan menaikkan harga; yang menghadapi permintaan kenyal, dengan menurunkannya. Itu juga sebab hasil tuaian yang melimpah boleh merugikan petani: permintaan terhadap makanan tidak kenyal.</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "Harga × kuantiti",
  },
  {
    kicker: '2.4', title: "Kenyalan harga penawaran", sub: "sejauh mana penjual bertindak balas",
    body: `
      <p class="lede"><b>Kenyalan harga penawaran</b> ialah perubahan peratusan dalam kuantiti ditawarkan dibahagi perubahan peratusan dalam harga. Ia positif, kerana penawaran menaik.</p>
      <p>Penanda aras 1 yang sama: di atasnya penawaran <b>kenyal</b>, di bawahnya <b>tidak kenyal</b>, padanya <b>kenyal unit</b>. Dalam pasaran piza, kenaikan daripada ${usd(M.PES_STEP[0])} kepada ${usd(M.PES_STEP[1])} menaikkan kuantiti ditawarkan daripada ${M.qs(M.PES_STEP[0])} kepada ${M.qs(M.PES_STEP[1])}: dengan formula titik tengah ${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}, kenyal.</p>
      <p>Rajah memutar garis penawaran melalui (${E0.Q}, ${usd(E0.P)}). Menegak, kuantiti tidak boleh berubah langsung: <b>tidak kenyal sempurna</b> (tempat duduk di stadium malam ini). Mendatar, penjual menawarkan sebarang jumlah pada harga itu dan tiada di bawahnya: <b>kenyal sempurna</b>. Di antaranya, garis penawaran lurus kenyal unit jika ia melalui asalan, kenyal jika ia bertemu paksi harga, tidak kenyal jika ia bertemu paksi kuantiti.</p>
      <p>Penawaran lebih kenyal apabila penjual boleh menukar input dan output dengan mudah:</p>
      <ul>
        <li>apabila <b>input</b> yang diperlukan ada, dan boleh diambil daripada kegunaan lain tanpa menaikkan harganya;</li>
        <li>dalam <b>masa yang lebih panjang</b>: dalam seminggu kedai piza boleh menambah syif; dalam setahun, ketuhar dan kedai piza yang baharu sepenuhnya;</li>
        <li>apabila terdapat kapasiti lebihan, atau barang itu boleh disimpan.</li>
      </ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "Daripada menegak kepada mendatar",
  },
  {
    kicker: '2.5', title: "Kenyalan lain", sub: "pendapatan dan silang harga",
    body: `
      <p class="lede">Kenyalan boleh diukur bagi mana-mana penentu permintaan atau penawaran, bukan hanya harga sendiri barang itu. Dua yang paling penting.</p>
      <p><b>Kenyalan pendapatan permintaan</b> = % perubahan dalam kuantiti diminta ÷ % perubahan dalam pendapatan. Tandanya membezakan barang biasa daripada inferior: positif, <b>barang biasa</b>; negatif, <b>barang inferior</b>. Di atas 1, permintaan meningkat lebih pantas daripada pendapatan: barang mewah. Tinjauan hipotesis, selepas pendapatan meningkat ${M.INC.dI}%:</p>
      ${incTable}
      <p><b>Kenyalan silang harga permintaan</b> = % perubahan dalam kuantiti diminta satu barang ÷ % perubahan dalam harga barang lain. Positif: <b>barang ganti</b> (barang yang lebih mahal menghantar pembeli kepada yang ini). Negatif: <b>barang pelengkap</b> (digunakan bersama, jadi yang lebih mahal mengurangkan permintaan terhadap kedua-duanya). Sifar: <b>tidak berkaitan</b>. Apabila ${M.CROSS.of} meningkat ${M.CROSS.dP}%:</p>
      ${crossTable}
      <p>Dengan ini, seperti kenyalan harga, bahagikan peratusan perubahan dalam <i>kuantiti</i> dengan peratusan perubahan dalam <i>punca</i>. Hanya tandanya dikekalkan di sini: itulah jawapannya.</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "Tanda mengasingkan barang",
  },
  {
    kicker: '2.6', title: "Lebihan pengguna dan pengeluar", sub: "keseimbangan, dan nilai perdagangan",
    body: `
      <p class="lede">Pada harga <b>keseimbangan</b>, kuantiti diminta sama dengan kuantiti ditawarkan: pembeli mahu membeli tepat apa yang penjual mahu jual, dan pasaran mengosongkan diri.</p>
      <p>Di sini <i>P</i>* = ${usd(E0.P)} dan <i>Q</i>* = ${E0.Q} ribu: ${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P}). Harga membawa maklumat: harga yang meningkat memberitahu penjual supaya mengeluarkan lebih banyak dan pembeli supaya berjimat, mengarahkan sumber ke tempat ia paling dihargai.</p>
      <p><b>Lebihan pengguna</b> ialah apa yang sanggup dibayar pembeli tolak apa yang mereka bayar: kawasan di bawah permintaan dan di atas harga. Rajah menyusuri kepingan: setiap garis merah ialah lebihan seorang pembeli, ketinggian permintaan (jumlah paling banyak yang akan mereka bayar) di atas ${usd(E0.P)}.</p>
      <div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} ribu</div>
      <p><b>Lebihan pengeluar</b> ialah apa yang diterima penjual tolak jumlah paling sedikit yang akan mereka terima: kawasan di atas penawaran dan di bawah harga.</p>
      <div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} ribu</div>
      <p>Kuantiti dalam ribu kepingan seminggu, jadi kawasan dalam ribu dolar seminggu. Baca ketinggian setiap segi tiga daripada paksi harga: daripada harga ke tempat lengkung bertemu paksi itu.</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "Lebihan, kepingan demi kepingan",
  },
  {
    kicker: '2.6', title: "Keseimbangan adalah cekap", sub: "jumlah lebihan, dan kerugian mati",
    body: `
      <p class="lede"><b>Jumlah lebihan</b>, pengguna ditambah pengeluar, paling besar pada keseimbangan bersaing. Tanpa kegagalan pasaran, pasaran persaingan sempurna adalah <b>cekap</b>.</p>
      <p>Baca permintaan sebagai <b>faedah sut</b> setiap kepingan dan penawaran sebagai <b>kos sut</b>nya. Setiap kepingan sehingga <i>Q</i>* bernilai lebih kepada pembeli daripada kos untuk membuatnya, dan setiap satu menambah jurang antara lengkung kepada jumlah lebihan. Melepasi <i>Q</i>*, setiap kepingan berkos lebih daripada nilainya.</p>
      <ul>
        <li>Pada <i>Q</i>* = ${E0.Q}: jumlah lebihan $${M.TS0} ribu, yang paling banyak yang mungkin.</li>
        <li>Pada ${M.EFF_LO}, terlalu sedikit: $${g(M.tsAt(M.EFF_LO))} ribu. Kepingan daripada ${M.EFF_LO} hingga ${E0.Q} yang berbaloi dibuat tidak dibuat.</li>
        <li>Pada ${M.EFF_HI}, terlalu banyak: juga $${g(M.tsAt(M.EFF_HI))} ribu. Kepingan tambahan memusnahkan nilai.</li>
      </ul>
      <p>Lebihan yang hilang pada kedua-dua arah, $${g(M.TS0 - M.tsAt(M.EFF_LO))} ribu di sini, ialah <b>kerugian mati</b>: segi tiga merah antara lengkung. Ia tidak pergi kepada sesiapa. Satu segi tiga itulah cara selebihnya bab ini mengukur kos sesuatu dasar.</p>
      <p>Kecekapan di sini bermaksud <b>kecekapan peruntukan</b>: kuantiti di mana faedah sut sama dengan kos sut. Ia tidak mengatakan apa-apa tentang sama ada pembahagian antara pembeli dan penjual adalah adil.</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "Terlalu sedikit atau terlalu banyak",
  },
  {
    kicker: '2.7', title: "Ketidakseimbangan dan perubahan dalam keseimbangan", sub: "kekurangan, lebihan, dan kenyalan",
    body: `
      <p class="lede">Jauh daripada keseimbangan, pasaran berada dalam <b>ketidakseimbangan</b>, dan daya pasaran menolak harga kembali. Perubahan dalam penentu menggerakkan keseimbangan itu sendiri.</p>
      <ul>
        <li><b>Kekurangan</b>: pada harga di bawah keseimbangan, kuantiti diminta melebihi kuantiti ditawarkan. Pembeli menaikkan harga.</li>
        <li><b>Lebihan</b>: pada harga di atasnya, kuantiti ditawarkan melebihi kuantiti diminta. Penjual menurunkan harga.</li>
      </ul>
      <p>Dalam rajah permintaan naik sebanyak ${M.CHG.by} ribu kepingan pada setiap harga dalam dua pasaran. Pada ${usd(E0.P)} yang lama, setiap satu kini mempunyai kekurangan ${M.CHG.by}, dan harga mendaki sehingga ia hilang. Sejauh mana ia mendaki bergantung pada penawaran:</p>
      <ul>
        <li>Penawaran <b>kenyal</b> (kiri): penjual mengembangkan output dengan mudah. Harga hanya naik kepada ${usd(M.CHG_EQ[0].P)}; kuantiti meningkat kepada ${g(M.CHG_EQ[0].Q)}.</li>
        <li>Penawaran <b>tidak kenyal</b> (kanan): harga naik kepada ${usd(M.CHG_EQ[1].P)}; kuantiti hanya kepada ${g(M.CHG_EQ[1].Q)}.</li>
      </ul>
      <p>Anjakan juga mengubah lebihan pengguna dan pengeluar. Jika permintaan terhadap piza sendiri naik sebanyak ${M.CHG.by}, keseimbangan bergerak ke ${usd(UP.P)} dan ${UP.Q} ribu: lebihan pengguna berubah daripada $${M.CS0} kepada $${g(M.CS_UP)} ribu (diukur di bawah lengkung permintaan baharu) dan lebihan pengeluar daripada $${M.PS0} kepada $${g(M.PS_UP)} ribu.</p>
      <p>Pada setiap graf: anjakkan lengkung, labelkan harga dan kuantiti lama serta baharu, dan baca perubahan daripada paksi. Saiz perubahan bergantung pada kenyalan permintaan dan penawaran.</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "Anjakan yang sama, dua penawaran",
  },
  {
    kicker: '2.8', title: "Siling harga dan paras bawah harga", sub: "harga yang sah, dan kosnya",
    body: `
      <p class="lede"><b>Siling harga</b> ialah harga maksimum yang sah; <b>paras bawah harga</b>, harga minimum yang sah. Setiap satu hanya penting jika ia <b>mengikat</b>: siling di bawah harga keseimbangan, paras bawah di atasnya.</p>
      <p>Siling ${usd(M.CTL.ceil)} (kawalan sewa ialah salah satu): kuantiti diminta ${CE.Qd}, kuantiti ditawarkan ${CE.Qs}, <b>kekurangan</b> ${CE.Qd - CE.Qs}. Hanya ${CE.Q} ribu kepingan dijual, kerana penjual tidak boleh dipaksa menjual lebih.</p>
      <p>Paras bawah ${usd(M.CTL.floor)} (gaji minimum ialah salah satu, dalam pasaran buruh): kuantiti ditawarkan ${FL.Qs}, kuantiti diminta ${FL.Qd}, <b>lebihan</b> ${FL.Qs - FL.Qd}. Hanya ${FL.Q} ribu dibeli.</p>
      ${surpTable([["tiada kawalan", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
      <p>Siling membantu pembeli yang masih mendapat sekeping (lebihan pengguna naik daripada $${M.CS0} kepada $${g(CE.cs)} ribu) dengan mengorbankan penjual, dan kepingan antara ${CE.Q} dan ${E0.Q} ribu hilang: kerugian mati $${g(CE.dwl)} ribu. Paras bawah menggerakkan lebihan ke arah sebaliknya, dan kehilangan $${g(FL.dwl)} ribu. (Jadual mengandaikan kepingan pergi kepada pembeli yang paling menilainya; barisan dan nasib menjadikan siling berkos lebih.)</p>
      <p>Ditetapkan pada pasaran yang sudah mengeluarkan kuantiti yang cekap, kawalan harga, kawalan kuantiti, cukai atau subsidi hanya boleh <b>mengurangkan</b> kecekapan peruntukan. Kerugian mati ialah kehilangan itu, ditanggung oleh pembeli dan penjual bersama.</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "Siling, kemudian paras bawah",
  },
  {
    kicker: '2.8', title: "Cukai", sub: "cukai seunit dan kerugian matinya",
    body: `
      <p class="lede"><b>Cukai</b> <b>seunit</b> (eksais) mewujudkan baji antara harga yang dibayar pembeli dengan harga yang disimpan penjual. Cukai mengubah insentif: di sini ia menganjakkan penawaran.</p>
      <p>Kenakan cukai ${usd(M.TAX.t)} sekeping ke atas penjual. Untuk membekalkan sebarang kuantiti mereka kini memerlukan ${usd(M.TAX.t)} lebih, jadi penawaran beranjak <b>ke atas</b> sebanyak cukai. Keseimbangan baharu ialah di mana lengkung yang beranjak bertemu permintaan:</p>
      <ul>
        <li>kuantiti jatuh daripada ${E0.Q} kepada ${g(TX.Q)} ribu;</li>
        <li>pembeli membayar <i>P</i><sub>b</sub> = ${usd(TX.Pb)}, dibaca daripada permintaan;</li>
        <li>penjual menyimpan <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}, dibaca daripada penawaran asal.</li>
      </ul>
      <p><b>Hasil cukai</b> = cukai × kuantiti = ${usd(M.TAX.t)} × ${g(TX.Q)} ribu = $${g(TX.gov)} ribu, segi empat tepat antara dua harga. Segi tiga merah ialah kerugian mati: ½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} ribu.</p>
      ${surpTable([["tiada cukai", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
      <p>Semaklah: ${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}, jumlah lebihan lama. Pembeli dan penjual kehilangan lebih daripada yang dikutip kerajaan.</p>
      <p>Cukai ke atas pembeli sebaliknya menganjakkan permintaan ke bawah sebanyak ${usd(M.TAX.t)} dan memberi kuantiti yang sama, dua harga yang sama dan kawasan yang sama. Siapa yang menulis cek tidak menentukan siapa yang membayar.</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "Baji",
  },
  {
    kicker: '2.8', title: "Insiden cukai", sub: "sisi yang kurang kenyal membayar lebih",
    body: `
      <p class="lede"><b>Insiden</b> cukai, siapa yang menanggungnya, bergantung pada kenyalan permintaan dan penawaran. Sisi yang kurang bertindak balas kepada harga, yang kurang kenyal, menanggung lebih banyak cukai.</p>
      <p>Dalam pasaran piza, daripada cukai ${usd(M.TAX.t)}, pembeli membayar ${usd(TX.Pb - E0.P)} lebih (${usd(E0.P)} → ${usd(TX.Pb)}) dan penjual menyimpan ${usd(E0.P - TX.Ps)} kurang (${usd(E0.P)} → ${usd(TX.Ps)}). Di sini penawaran ialah lengkung yang lebih landai, lebih kenyal, jadi pembeli menanggung bahagian yang lebih besar.</p>
      <p>Rajah mengenakan cukai ${usd(M.INCID.t)} yang sama ke atas dua pasaran yang bermula pada titik yang sama:</p>
      <ul>
        <li><b>Permintaan tidak kenyal</b> (kiri): pembeli mempunyai sedikit pengganti dan terus membeli. Mereka membayar ${usd(M.INC_EQ[0].Pb - E0.P)} daripadanya; penjual ${usd(E0.P - M.INC_EQ[0].Ps)}.</li>
        <li><b>Permintaan kenyal</b> (kanan): pembeli beralih dengan mudah, dan penjual, yang tidak boleh, menyerap ${usd(E0.P - M.INC_EQ[1].Ps)}; pembeli membayar ${usd(M.INC_EQ[1].Pb - E0.P)}.</li>
      </ul>
      <p>Pada kedua-dua ekstrem, permintaan tidak kenyal sempurna meletakkan seluruh cukai pada pembeli, dan penawaran tidak kenyal sempurna seluruh cukai pada penjual; dalam kedua-duanya, kuantiti tidak jatuh dan <b>tiada kerugian mati</b>. Itulah sebabnya kerajaan mencukai barang seperti petrol dan rokok: permintaan tidak kenyal menaikkan hasil dengan sedikit perdagangan yang hilang.</p>
      <p>Subsidi dibahagikan dengan cara yang sama: sisi yang kurang kenyal mendapat lebih banyak faedah.</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "Cukai yang sama, dibahagikan dua cara",
  },
  {
    kicker: '2.8', title: "Subsidi dan kuota", sub: "terlalu banyak, dan terlalu sedikit",
    body: `
      <p class="lede"><b>Subsidi seunit</b> membayar penjual bagi setiap unit, menganjakkan penawaran ke bawah (kanan) sebanyak subsidi. <b>Kuota</b> mengehadkan kuantiti yang boleh dijual.</p>
      <p>Subsidi ${usd(M.SUBQ.s)} sekeping: kuantiti naik kepada ${g(SB.Q)} ribu, pembeli membayar ${usd(SB.Pb)} dan penjual menerima ${usd(SB.Ps)}. Ia menelan kos kerajaan ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} ribu, kos dasar sebagaimana hasil cukai ialah perolehan.</p>
      <p>Lebihan pengguna naik kepada $${g(SB.cs)} dan lebihan pengeluar kepada $${g(SB.ps)} ribu: bersama $${g(SB.cs + SB.ps - M.TS0)} ribu lebih, kurang daripada $${g(-SB.gov)} ribu yang dibelanjakan. Jurangnya, $${g(SB.dwl)} ribu, ialah kerugian mati: kepingan melepasi ${E0.Q} berkos lebih untuk dibuat daripada nilainya kepada pembeli.</p>
      <p>Kuota ${M.SUBQ.quota} ribu kepingan: pembeli menaikkan harga kepada ${usd(QT.Pb)}, harga di mana mereka hanya mahu ${QT.Q}; penjual akan membekalkan sebanyak itu dengan ${usd(QT.Ps)}. Jurang didarab kuantiti, $${g(QT.rent)} ribu, pergi kepada sesiapa yang memegang hak menjual, sebagai <b>sewa kuota</b>. Kerugian mati ialah $${g(QT.dwl)} ribu, sama seperti cukai ${usd(M.TAX.t)}, kerana ia memotong kepingan yang sama.</p>
      ${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
      <p>AP bertanya apa yang dilakukan kuota kepada kuantiti, harga dan lebihan; ia tidak meminta anda melukis grafnya.</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "Subsidi, kemudian kuota",
  },
  {
    kicker: '2.9', title: "Perdagangan antarabangsa", sub: "harga dunia, import dan eksport",
    body: `
      <p class="lede">Apabila dibuka kepada perdagangan, negara kecil menerima <b>harga dunia</b> sebagai diberi: ia boleh membeli atau menjual sebarang jumlah pada harga itu. Jurang antara kuantiti diminta dan ditawarkan domestik diisi oleh perdagangan.</p>
      <p>Tertutup kepada perdagangan, pasaran piza mantap pada ${usd(E0.P)}. Sekarang harga dunia ${usd(M.TRD.pw)}, di bawahnya: harga domestik jatuh kepada ${usd(M.TRD.pw)}. Pembeli mahu ${FR.Qd} ribu, penjual domestik hanya mengeluarkan ${FR.Qs}, dan <b>import</b> ialah ${FR.imp} ribu.</p>
      <p>Dengan harga dunia ${usd(M.TRD.hi)}, di atas ${usd(E0.P)}, harga naik kepadanya: penjual domestik mengeluarkan ${EX.Qs}, pembeli mengambil ${EX.Qd}, dan negara itu <b>mengeksport</b> ${-EX.imp}.</p>
      ${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`import pada ${usd(M.TRD.pw)}`, FR.cs, FR.ps, '–', '–'], [`eksport pada ${usd(M.TRD.hi)}`, EX.cs, EX.ps, '–', '–']])}
      <p>Mengimport, pembeli memperoleh lebih daripada yang dikehilangan penjual domestik: jumlah lebihan naik daripada $${M.TS0} kepada $${g(FR.ts)} ribu. Mengeksport, penjual memperoleh lebih daripada yang dikehilangan pembeli: $${g(EX.ts)} ribu. Dalam kedua-dua keadaan negara secara keseluruhan beroleh faedah, walaupun satu pihak pasaran rugi. Itulah sebabnya dasar perdagangan diperebutkan.</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "Import, tarif, eksport",
  },
  {
    kicker: '2.9', title: "Tarif dan kuota", sub: "melindungi penjual domestik, dengan kos",
    body: `
      <p class="lede"><b>Tarif</b> ialah cukai ke atas import; <b>kuota</b> import ialah had kuantitinya. Kedua-duanya menaikkan harga domestik, membantu penjual domestik, dan merugikan pembeli lebih daripada yang dibantu.</p>
      <p>Tarif ${usd(M.TRD.tariff)} ke atas harga dunia ${usd(M.TRD.pw)} menaikkan harga domestik kepada ${usd(tariffP)}. Pengeluaran domestik naik daripada ${FR.Qs} kepada ${TF.Qs}; penggunaan jatuh daripada ${FR.Qd} kepada ${TF.Qd}; import jatuh daripada ${FR.imp} kepada ${TF.imp}.</p>
      ${surpTable([["perdagangan bebas", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
      <ul>
        <li>Lebihan pengguna jatuh sebanyak $${g(FR.cs - TF.cs)} ribu.</li>
        <li>Lebihan pengeluar naik sebanyak $${g(TF.ps - FR.ps)} ribu.</li>
        <li>Kerajaan mengutip ${usd(M.TRD.tariff)} × ${TF.imp} import = $${g(TF.gov)} ribu.</li>
        <li>Dua segi tiga merah hilang: $${g(dwlMake)} ribu daripada membuat di dalam negara kepingan yang berkos lebih daripada harga dunia, dan $${g(dwlBuy)} ribu daripada kepingan yang tidak lagi dibeli pembeli. Kerugian mati $${g(M.TARIFF_DWL)} ribu.</li>
      </ul>
      <p>Kuota import ${TF.imp} ribu akan menaikkan harga kepada ${usd(tariffP)} yang sama, dengan perubahan yang sama dalam kuantiti dan dalam lebihan pengguna serta jumlah lebihan. Perbezaannya: segi empat tepat $${g(TF.gov)} ribu pergi bukan kepada kerajaan tetapi kepada sesiapa yang memegang lesen import.</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "Kos sesuatu tarif",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["kenyalan penawaran pada P*", g(M.CHG_PES[i])], ["harga sekarang", usd(e.P)], ["berakhir pada", `${usd(M.CHG_EQ[i].P)}, ${g(M.CHG_EQ[i].Q)} ribu`]]; };
export const PLATES = {
  groups: { text: `Dua kumpulan pembeli, masing-masing dengan permintaan sendiri: ${G[0].name} (Qd = ${G[0].a} − ${G[0].b}P) dan ${G[1].name} (Qd = ${G[1].a} − ${G[1].b}P).`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `Permintaan pasaran: pada setiap harga, jumlah kuantiti kumpulan. Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(demP(s))], ["kuantiti diminta", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "Penjumlahan mendatar: tetapkan harga, jumlahkan kuantiti merentas. Merah ialah kuantiti pelajar, biru kuantiti pekerja pejabat.", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "Permintaan asal bagi kepingan piza.", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "Permintaan selepas penentu berubah: citarasa, pendapatan, harga barang berkaitan, jangkaan atau bilangan pembeli.", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["dianjak sebanyak", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `Kuantiti diminta pada ${usd(E0.P)}: harga tidak berubah; permintaan yang berubah.`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `Penawaran asal: Qs = ${MK.d}P − ${-MK.c}.`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "Penawaran selepas penentu berubah: harga input, teknologi, bilangan penjual, cukai dan subsidi, harga barang lain atau jangkaan.", facts: s => [["dianjak sebanyak", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "Harga dan kuantiti ditawarkan: satu titik pada lengkung penawaran.", facts: s => [['price', usd(sup(s).P)], ["kuantiti ditawarkan", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `Separuh atas garis permintaan lurus: di atas ${usd(M.PUNIT)} permintaan kenyal.`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `Separuh bawah: di bawah ${usd(M.PUNIT)} permintaan tidak kenyal, walaupun kecerunan sama.`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "Titik tengah garis permintaan lurus, di mana permintaan kenyal unit dan jumlah hasil pada maksimumnya.", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["jumlah hasil", `$${M.TRMAX} ribu`]] },
  step: { text: "Kenaikan harga $1, diukur dengan formula titik tengah: perubahan dalam kuantiti ke atas purata kuantiti, dibahagi perubahan dalam harga ke atas purata harga.", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `Permintaan bagi kepingan piza: Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "Jumlah hasil, segi empat tepat di bawah harga hingga kuantiti yang dijual: harga × kuantiti.", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} ribu`]] },
  trcurve: { text: "Jumlah hasil pada setiap kuantiti: ia meningkat melalui bahagian kenyal, memuncak di mana permintaan kenyal unit, dan jatuh melalui bahagian tidak kenyal.", facts: s => [["TR sekarang", `$${M.TR(trp(s)).toFixed(0)} ribu`], ['maximum', `$${M.TRMAX} ribu pada ${usd(M.PUNIT)}`]] },
  unitray: { text: "Garis lurus melalui asalan: di sepanjangnya, kuantiti ditawarkan berubah berkadar dengan harga. Kenyal unit di mana-mana.", facts: () => [['elasticity', '1']] },
  pivot: { text: "Garis penawaran melalui satu titik, berputar. Lebih curam kurang kenyal pada titik itu; menegak tidak kenyal sempurna, mendatar kenyal sempurna.", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["Es pada titik itu", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "Titik di mana kenyalan setiap garis penawaran diukur.", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["penawaran sendiri pasaran piza di sini", g(M.PES_MKT)]] },
  income: { text: `Kenyalan pendapatan daripada tinjauan hipotesis selepas kenaikan pendapatan ${M.INC.dI}%. Positif: biasa. Negatif: inferior. Di atas 1: mewah.`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `Kenyalan silang harga dengan ${M.CROSS.of}, selepas harganya naik ${M.CROSS.dP}%. Positif: barang ganti. Negatif: barang pelengkap. Sifar: tidak berkaitan.`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `Permintaan (Qd = ${MK.a} − ${MK.b}P) dan penawaran (Qs = ${MK.d}P − ${-MK.c}) bagi kepingan piza.`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "Lebihan pengguna: bagi setiap kepingan, jumlah paling banyak yang akan dibayar pembeli (ketinggian permintaan) tolak harga. Garis merah ialah milik satu kepingan.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["nilai kepada pembelinya", usd(M.pd(sq(s)))], ["CS setakat ini", `$${M.csAt(sq(s), E0.P).toFixed(0)} ribu`], ["keseluruhan", `$${M.CS0} ribu`]] },
  ps: { text: "Lebihan pengeluar: bagi setiap kepingan, harga tolak jumlah paling sedikit yang akan diterima penjual (ketinggian penawaran). Garis biru ialah milik satu kepingan.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["kos kepada penjualnya", usd(M.ps(sq(s)))], ["PS setakat ini", `$${M.psAt(sq(s), E0.P).toFixed(0)} ribu`], ["keseluruhan", `$${M.PS0} ribu`]] },
  eqpt: { text: "Keseimbangan: kuantiti diminta sama dengan kuantiti ditawarkan, dan pasaran mengosongkan diri.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "Permintaan dibaca sebagai faedah sut, penawaran sebagai kos sut.", facts: () => [["MB = MC pada", `${E0.Q} thousand`]] },
  ts: { text: "Jumlah lebihan: lebihan pengguna ditambah pengeluar, jurang antara lengkung pada setiap kepingan yang didagangkan.", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["jumlah lebihan", `$${M.tsAt(eq(s)).toFixed(0)} ribu`], ["paling banyak yang mungkin", `$${M.TS0} ribu`]] },
  dwl: { text: "Kerugian mati: lebihan yang tidak diperoleh sesiapa, daripada mendagangkan kurang kepingan daripada Q* (di kirinya) atau lebih (di kanannya).", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["kerugian mati", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} ribu`]] },
  qline: { text: "Kuantiti yang didagangkan, digerakkan menjauhi keseimbangan dan kembali.", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `Selepas permintaan naik ${M.CHG.by} ribu, kekurangan pada harga sebelumnya tertutup: pembeli menaikkan harga.`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "penawaran tidak kenyal" : "penawaran kenyal", `kekurangan ${Math.max(0, e.Qd - e.Qs).toFixed(0)} pada ${usd(e.P)}`]; }) },
  chg0: { text: "Pasaran dengan penawaran kenyal: penjual mengembangkan output dengan mudah, jadi kenaikan permintaan menaikkan kuantiti banyak dan harga sedikit.", facts: chgFacts(0) },
  chg1: { text: "Pasaran dengan penawaran tidak kenyal: output sukar dikembangkan, jadi kenaikan permintaan menaikkan harga banyak dan kuantiti sedikit.", facts: chgFacts(1) },
  ctlmkt: { text: "Permintaan dan penawaran bagi kepingan piza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "Lebihan pengguna (biru) dan pengeluar (kelabu) pada kepingan yang masih didagangkan pada harga yang sah.", facts: s => [['CS', `$${g(ctl(s).cs)} ribu`], ['PS', `$${g(ctl(s).ps)} ribu`]] },
  ctldwl: { text: "Kerugian mati: kepingan yang dinilai pembeli melebihi kosnya yang dihentikan daripada didagangkan oleh harga yang sah.", facts: s => [['DWL', `$${g(ctl(s).dwl)} ribu`]] },
  ctl: { text: "Harga yang sah: siling di bawah P* (mengikat), kemudian paras bawah di atasnya (mengikat).", facts: s => [['price', usd(ctl(s).P)], ["kuantiti diminta", g(ctl(s).Qd)], ["kuantiti ditawarkan", g(ctl(s).Qs)]] },
  ctlgap: { text: "Jurang yang dibiarkan terbuka oleh harga yang sah: kekurangan di bawah siling, lebihan di atas paras bawah. Harga tidak boleh bergerak untuk menutupnya.", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "Permintaan dan penawaran sebelum cukai.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `Penawaran ditambah cukai: harga yang diperlukan penjual untuk membekalkan setiap kuantiti, ditambah ${usd(M.TAX.t)}.`, facts: s => { const w = tw(s); return [["cukai sekarang", usd(w.t)], ["pembeli membayar", usd(w.Pb)], ["penjual menyimpan", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "Apa yang disimpan pembeli (biru) dan penjual (kelabu) selepas cukai.", facts: s => [['CS', `$${g(tw(s).cs)} ribu`], ['PS', `$${g(tw(s).ps)} ribu`]] },
  taxrev: { text: "Hasil cukai: cukai didarab kuantiti yang masih dijual, antara harga yang dibayar pembeli dengan harga yang disimpan penjual.", facts: s => [['revenue', `$${g(tw(s).gov)} ribu`]] },
  taxdwl: { text: "Kerugian mati: urus niaga yang dihentikan oleh cukai, bernilai lebih kepada pembeli daripada kos kepada penjual.", facts: s => [['DWL', `$${g(tw(s).dwl)} ribu`]] },
  shares: { text: "Cukai terbahagi kepada kenaikan dalam apa yang dibayar pembeli (merah) dan kejatuhan dalam apa yang disimpan penjual (biru). Sisi yang kurang kenyal menanggung lebih.", facts: () => M.INCID.cases.map((c, i) => [c.name, `pembeli ${usd(M.INC_EQ[i].Pb - E0.P)}, penjual ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "Permintaan curam: pembeli hampir tidak mengurangkan apabila harga naik.", facts: () => [["pembeli membayar", usd(M.INC_EQ[0].Pb)], ["penjual menyimpan", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "Permintaan landai: pembeli mengurangkan dengan mendadak, jadi harga yang mereka bayar hampir tidak naik.", facts: () => [["pembeli membayar", usd(M.INC_EQ[1].Pb)], ["penjual menyimpan", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "Permintaan dan penawaran bagi kepingan piza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `Subsidi ${usd(M.SUBQ.s)} sekeping: penawaran bergerak ke bawah sebanyak itu. Segi empat tepat gelap ialah apa yang dibayar kerajaan.`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["pembeli membayar", usd(SB.Pb)], ["penjual mendapat", usd(SB.Ps)], ['cost', `$${g(-SB.gov)} ribu`]] },
  quota: { text: `Kuota ${M.SUBQ.quota} ribu kepingan. Segi empat tepat gelap ialah sewa kuota, kepada sesiapa yang boleh menjual.`, facts: () => [["pembeli membayar", usd(QT.Pb)], ["penjual akan menerima", usd(QT.Ps)], ["sewa kuota", `$${g(QT.rent)} ribu`]] },
  sqdwl: { text: "Kerugian mati: dengan subsidi, kepingan yang berkos lebih daripada nilainya kepada pembeli; dengan kuota, kepingan yang berbaloi dibuat yang tidak dibuat.", facts: () => [['subsidy', `$${g(SB.dwl)} ribu`], ['quota', `$${g(QT.dwl)} ribu`]] },
  trdmkt: { text: "Permintaan dan penawaran domestik, sebelum perdagangan.", facts: () => [["P* tertutup", usd(E0.P)], ["Q* tertutup", `${E0.Q} thousand`]] },
  world: { text: "Harga dunia: negara kecil menerimanya sebagai diberi. Dengan tarif, harga domestik ialah harga dunia ditambah tarif.", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["harga dunia", usd(t.pw)], ["harga domestik", usd(t.P)]]; } },
  tsurp: { text: "Lebihan pengguna (biru) dan pengeluar (kelabu) domestik pada harga sekarang.", facts: s => [['CS', `$${g(trd(s).cs)} ribu`], ['PS', `$${g(trd(s).ps)} ribu`]] },
  imports: { text: "Pada harga dunia, jurang antara kuantiti diminta dengan ditawarkan domestik: import di bawah harga pasaran tertutup, eksport di atasnya.", facts: s => { const o = trd(s); return [["kuantiti diminta", g(o.Qd)], ["kuantiti ditawarkan", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "Segi empat tepat hasil tarif, dan dua segi tiga kerugian matinya.", facts: () => [['revenue', `$${g(TF.gov)} ribu`], ["DWL, pengeluaran", `$${g(dwlMake)} ribu`], ["DWL, penggunaan", `$${g(dwlBuy)} ribu`]] },
};
