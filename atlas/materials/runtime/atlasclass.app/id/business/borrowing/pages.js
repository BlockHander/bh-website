// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APY pada APR 6%", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["aturan 72", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["minimum untuk membuka", ...M.VEH.map(v => money(v.min))],
  ["biaya bulanan", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "tarik kapan saja", "tarik kapan saja, beberapa cek", `terkunci ${M.VEH[2].lock} bulan; penalti penarikan lebih awal`],
  [`setahun atas ${money(M.VEH_BIG)}`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`setahun atas ${money(M.VEH_SMALL)}`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `bunga pada tahun pertama atas ${money(M.KIND_PRINC)}`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["skor FICO", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["APR yang ditawarkan", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "pembayaran bulanan", "total bunga"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "pembayaran pertama", "bulan sampai lunas", "total bunga"], [
  [`minimum (${pc(C.minPct, 0)}, paling sedikit ${money(C.floor)})`, m2(M.CARD_M1), `${M.CARD_MIN.months} (${Math.floor(M.CARD_MIN.months / 12)} tahun ${M.CARD_MIN.months % 12} bulan)`, m2(M.CARD_MIN.interest)],
  [`${money(C.fixed)} per bulan`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "uang muka", 'borrowed', 'APR', "pembayaran bulanan", "total bunga"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "Bab 3", title: "Menabung dan meminjam secara pribadi", sub: "bunga yang diterima, bunga yang dibayar",
    body: `
      <p class="lede">Bunga adalah harga uang dari waktu ke waktu. Penabung dibayar bunga; peminjam membayarnya. Hitungan yang sama berlaku dua arah.</p>
      <p>Gambar memasukkan ${money(M.OPEN.d)} sebulan ke rekening yang membayar ${pc(M.OPEN.apr, 0)} setahun, dimajemukkan setiap bulan, selama ${M.OPEN.years} tahun. Setorannya berjumlah ${money(M.OPEN_IN)} (biru). Saldo mencapai ${money(M.OPEN_END)}: sisa ${money(M.OPEN_INT)} adalah bunga (merah), sebagian besar berupa bunga atas bunga sebelumnya.</p>
      <p>Balikkan, dan saldo kartu kredit dengan bunga ${pc(C.apr, 0)} bertumbuh dengan cara yang sama melawan peminjam: hanya membayar minimum atas ${money(C.B)} butuh ${Math.floor(M.CARD_MIN.months / 12)} tahun dan menghabiskan bunga ${money(M.CARD_MIN.interest)}.</p>
      <p>Bab ini mengikuti seorang konsumen melalui sistem keuangan: pertama sebagai <b>penabung</b>, memilih berapa banyak yang ditabung dan di mana menyimpannya; lalu sebagai <b>peminjam</b>, memilih pinjaman, membangun kredit, dan mengelola utang.</p>
      <p>Ini adalah Unit 3, Bagian 1 dari AP Business with Personal Finance. Unit 3 Bagian 1 dan 2 bersama-sama bernilai 25–35% dari bagian pilihan ganda, dan soal esai Personal Finance meminta Anda membaca angka-angka sebuah rumah tangga dan merekomendasikan cara mencapai tujuannya.</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "Setoran, dan bunganya",
  },
  {
    kicker: '3.1', title: "Mengapa orang menabung", sub: "penghasilan, pengeluaran, dan tujuan",
    body: `
      <p class="lede">Sebagian besar konsumen <b>memperoleh penghasilan</b> dengan bekerja untuk sebuah organisasi: bisnis, organisasi nirlaba, atau pemerintah. Yang lain memperolehnya dari bekerja mandiri, properti sewaan, program pemerintah, investasi, atau rekening pensiun.</p>
      <p>Penghasilan dibelanjakan untuk produk yang menjawab masalah, kebutuhan, dan keinginan, dan apa yang tidak dibelanjakan dapat <b>ditabung</b>. Gambar membagi gaji bersih sebulan yang hipotetis sebesar ${money(P.net)}: ${money(P.spend)} dibelanjakan dan ${money(M.SAVE)} ditabung, ${pc(M.SAVE_RATE, 0)} darinya.</p>
      <p>Orang menabung untuk:</p>
      <ul>
        <li><b>pembelian besar di masa depan</b>: mobil, rumah, uang kuliah;</li>
        <li><b>keadaan darurat</b>: kehilangan pekerjaan, sakit, perbaikan mobil;</li>
        <li><b>pensiun</b>: sumber penghasilan setelah berhenti bekerja.</li>
      </ul>
      <p>Tabungan ${money(M.SAVE)} itu dibagi untuk ketiganya setiap bulan: ${P.goals.map(([n, a]) => `${money(a)} ke ${n}`).join(', ')}. Setelah ${P.months} bulan menjadi ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}.</p>
      <p>Menabung dengan tujuan di benak lebih mudah daripada menabung sisa uang: tujuan menetapkan jumlah, tanggal, dan alasan untuk terus melanjutkan.</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "Gaji sebulan, dan tiga tujuan",
  },
  {
    kicker: '3.1', title: "Bunga sederhana dan bunga majemuk", sub: "menabung membangun aset yang menghasilkan",
    body: `
      <p class="lede">Uang yang ditabung adalah <b>aset</b> pribadi, dan dapat menghasilkan <b>bunga</b>: pembayaran dari bank atau koperasi kredit (credit union) atas penggunaan uang itu, dan sumber penghasilan saat ini atau masa depan.</p>
      <p>Bunga yang diperoleh penabung bergantung pada <b>suku bunga</b>, <b>jumlah yang ditabung</b>, <b>jenis wahana tabungan</b> (nanti di bab ini), dan <b>kondisi perekonomian</b>, yang menaikkan dan menurunkan suku bunga.</p>
      <p><b>Bunga sederhana</b> dibayar atas pokok saja: ${money(S.P)} dengan bunga ${pc(S.r, 0)} menghasilkan ${money(S.P * S.r)} setiap tahun, ${money(M.SI_SIMPLE)} setelah ${S.years} tahun.</p>
      <p><b>Bunga majemuk</b> dibayar atas seluruh saldo, termasuk bunga yang sudah diperoleh. Pada tahun pertama ${money(S.P)} menghasilkan ${money(S.P * S.r)}, menjadi ${m2(M.SI_Y1)}; pada tahun kedua menghasilkan ${m2(M.SI_Y1 * S.r)}, menjadi ${m2(M.SI_Y2)}. Setelah ${S.years} tahun:</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>Secara umum, <i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>, dengan <i>P</i> adalah pokok, <i>r</i> suku bunga tahunan, <i>n</i> berapa kali bunga dimajemukkan dalam setahun, dan <i>t</i> jumlah tahun. Pita merah adalah bunga atas bunga: ${m2(M.SI_COMP - M.SI_SIMPLE)} pada tahun ke-${S.years}. Waktu melakukan sebagian besar pekerjaan, itulah sebabnya memulai lebih awal itu penting.</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "Sederhana dibandingkan majemuk",
  },
  {
    kicker: '3.1', title: "APR, APY, dan waktu", sub: "seberapa sering bunga dimajemukkan, dan berapa lama uang berlipat ganda",
    body: `
      <p class="lede">Suku bunga sebuah rekening dapat dinyatakan dengan dua cara. <b>APR</b> (annual percentage rate, suku bunga tahunan) adalah suku bunga setahun sebelum dimajemukkan. <b>APY</b> (annual percentage yield, hasil persentase tahunan) adalah apa yang benar-benar diperoleh saldo dalam setahun, termasuk pemajemukan.</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>Semakin sering bunga dimajemukkan, semakin tinggi APY untuk APR yang sama. Rekening tabungan dan deposito (CD) mengiklankan APY-nya, sehingga penawaran dapat dibandingkan langsung; pinjaman dan kartu kredit dinyatakan dengan APR.</p>
      <p><b>Aturan 72</b> memperkirakan berapa lama uang berlipat ganda: 72 dibagi suku bunga tahunan dalam persen. Gambar menumbuhkan ${money(S.P)} pada tiga suku bunga:</p>
      ${dblTable}
      <p>Menggandakan suku bunga kira-kira membelah dua waktu untuk berlipat ganda. Sepanjang masa kerja perbedaannya besar: pada ${pc(M.DBL[1], 0)} uang berlipat ganda sekitar empat kali dalam ${4 * M.DBL72[1]} tahun, enam belas kali lipat dari awal; pada ${pc(M.DBL[0], 0)}, hanya dua kali.</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "Berlipat ganda pada 3, 6, dan 9 persen",
  },
  {
    kicker: '3.1', title: "Insentif untuk menabung", sub: "rencana otomatis, rencana pensiun, rekening tabungan kesehatan",
    body: `
      <p class="lede">Program dapat membuat menabung lebih mudah, atau lebih murah.</p>
      <ul>
        <li><b>Rencana tabungan otomatis</b> memindahkan sejumlah tetap penghasilan ke tabungan setiap periode gaji, sebelum sempat dibelanjakan.</li>
        <li><b>Rencana tabungan pensiun</b>, seperti 401(k) dari pemberi kerja atau IRA, memungkinkan individu menghemat pajak ketika menabung untuk pensiun. Banyak pemberi kerja menambahkan <b>kontribusi pendamping (matching contribution)</b>.</li>
        <li><b>Rekening tabungan kesehatan</b> (HSA) memungkinkan individu menghemat pajak atas uang yang disisihkan untuk pengeluaran terkait kesehatan.</li>
      </ul>
      <p>Dalam kasus hipotetis, seorang pekerja menyetor ${money(I.contrib)} dari setiap gaji ke rencana pensiun pra-pajak. Pajak penghasilan ${pc(I.tax, 0)} tidak dikenakan atas ${money(I.contrib)} itu, sehingga gaji yang dibawa pulang hanya turun ${money(M.INC_TAKE)}: ${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}.</p>
      <p>Pemberi kerja mendampingi ${pc(I.match, 0)} kontribusi, yaitu ${money(M.INC_MATCH)}. Jadi ${money(M.INC_TOTAL)} masuk ke tabungan dengan ${money(M.INC_TAKE)} gaji yang dibawa pulang: hampir ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)} dolar ditabung untuk setiap dolar yang dikorbankan.</p>
      <p>Dana pendamping yang tidak diambil adalah uang yang dibiarkan di meja, itulah sebabnya rumah tangga yang punya ruang di anggarannya biasanya berkontribusi setidaknya cukup untuk memperoleh dana pendamping penuh.</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "Kontribusi $200",
  },
  {
    kicker: '3.1', title: "Hambatan untuk menabung", sub: "penghasilan, pengeluaran, dan pikiran",
    body: `
      <p class="lede">Sebagian hambatan menabung berkaitan dengan uang: <b>penghasilan yang tidak tetap</b> (kerja musiman, kerja lepas, komisi) atau <b>pengeluaran berulang yang melebihi penghasilan</b>, yang tidak menyisakan apa pun untuk ditabung.</p>
      <p>Yang lain bersifat psikologis:</p>
      <ul>
        <li><b>Kepuasan instan</b>: hadiah sekarang terasa lebih besar daripada hadiah yang lebih besar nanti.</li>
        <li><b>Pembelian impulsif</b>: pembelian yang tidak direncanakan dan mendesak rencana.</li>
        <li><b>Inflasi gaya hidup</b>: pengeluaran naik seiring naiknya penghasilan, sehingga kenaikan gaji tak pernah menjadi tabungan.</li>
      </ul>
      <p>Gambar mengikuti seorang pekerja hipotetis berpenghasilan ${money(L.inc0)} setahun, dengan kenaikan gaji ${pc(L.g, 0)} setahun. Pengeluaran dimulai dari ${money(L.spend0)}. Jika pengeluaran mengikuti laju penghasilan (merah), pekerja menabung ${money(L.inc0 - L.spend0)} pada tahun pertama dan ${money(M.LIFE_SAVED_A)} dalam ${L.years} tahun. Jika pengeluaran ditahan pada pertumbuhan ${pc(L.held, 0)} (biru), kira-kira laju kenaikan harga, sebagian besar setiap kenaikan gaji ditabung: ${money(M.LIFE_SAVED_B)} dalam ${L.years} tahun yang sama.</p>
      <p>Mengotomatiskan tabungan, menetapkan tujuan, dan menunda sebelum pembelian yang tidak direncanakan, semuanya melawan kekuatan-kekuatan ini.</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "Inflasi gaya hidup",
  },
  {
    kicker: '3.1', title: "Faktor PESTEL dan menabung", sub: "perekonomian, inflasi, pajak, dan hukum",
    body: `
      <p class="lede">Faktor di luar rumah tangga mengubah baik nilai menabung maupun betapa sulitnya menabung.</p>
      <p><b>Ekonomi.</b> Stabilitas dan kinerja perekonomian memengaruhi penghasilan dan biaya hidup. Dalam perekonomian yang lemah orang dapat kehilangan penghasilan; dalam perekonomian yang kuat biaya hidup dapat naik. Keduanya dapat menyisakan lebih sedikit setelah pengeluaran yang diperlukan untuk ditabung.</p>
      <p><b>Inflasi</b>, kenaikan harga barang dan jasa, mengikis <b>daya beli</b> tabungan: dolar yang sama membeli lebih sedikit nanti. Gambar menyimpan ${money(F.P)} di rekening yang membayar ${pc(F.rate, 0)} sementara harga naik ${pc(F.infl, 0)} setahun. Setelah ${F.years} tahun saldonya ${money(M.INF_NOM)} (biru), tetapi hanya dapat membeli apa yang dibeli ${money(M.INF_REAL)} hari ini (merah). Kerugian yang diperkirakan dapat mengurungkan niat menabung, atau mendorong penabung ke wahana yang membayar lebih banyak.</p>
      <p><b>Politik.</b> Kebijakan pajak pemerintah dapat mendorong menabung: individu boleh mengecualikan dari penghasilan kena pajak apa yang mereka setor ke rekening khusus untuk pensiun, perawatan kesehatan, pengasuhan anak, atau tujuan lain.</p>
      <p><b>Hukum.</b> Lembaga pemerintah mengatur lembaga keuangan seperti bank komersial dan koperasi kredit, untuk melindungi konsumen dan menjaga stabilitas lembaga-lembaga itu. FDIC menjamin simpanan di bank, NCUA di koperasi kredit, dan Consumer Financial Protection Bureau menegakkan hukum keuangan konsumen.</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "Dolar, dan apa yang bisa dibelinya",
  },
  {
    kicker: '3.1', title: "Rencana tabungan", sub: "berapa banyak, untuk apa, kapan",
    body: `
      <p class="lede">Berapa banyak yang ditabung konsumen bergantung pada <b>tujuan</b> pribadi dan keuangan serta <b>penghasilan dan pengeluaran</b> saat ini. Orang dengan tujuan yang jelas, dan lebih sedikit hambatan, cenderung menabung lebih banyak.</p>
      <p>Rencana mengubah tujuan menjadi jumlah bulanan. Seorang penabung hipotetis menginginkan ${money(G.amt)} untuk uang muka mobil dalam ${G.months} bulan, di rekening yang membayar APR ${pc(G.apr, 0)} dimajemukkan bulanan. Dengan bunga ${pc(G.apr, 0)} ÷ 12 sebulan, setoran setiap bulan adalah</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>Setoran berjumlah ${m2(M.GOAL_IN)} (biru); bunga menambah ${m2(M.GOAL_INT)} (merah). Tanpa bunga dibutuhkan ${m2(G.amt / G.months)} sebulan. Jangka waktu yang singkat menyisakan sedikit ruang bagi bunga untuk bekerja: sebagian besar tujuan jangka pendek adalah setoran penabung sendiri.</p>
      <p><b>Dana darurat</b> biasanya didahulukan. Patokan umum adalah ${M.EMERG.lo} sampai ${M.EMERG.hi} bulan pengeluaran pokok: dengan pengeluaran pokok ${money(M.EMERG.essentials)} sebulan, berarti ${money(M.EMERG.lo * M.EMERG.essentials)} sampai ${money(M.EMERG.hi * M.EMERG.essentials)}, disimpan di tempat yang dapat dijangkau dengan cepat dan aman.</p>
      <p>Rencana lalu memeriksa anggaran: dapatkah ${m2(M.GOAL_DEP)} sebulan diambil dari penghasilan setelah pengeluaran? Jika tidak, jumlah tujuan, tanggalnya, atau pengeluarannya harus diubah.</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "Setoran menuju sebuah tujuan",
  },
  {
    kicker: '3.1', title: "Wahana tabungan", sub: "rekening tabungan, rekening pasar uang, dan deposito",
    body: `
      <p class="lede">Konsumen memilih bagaimana dan di mana menyimpan tabungan menurut berapa banyak yang mereka tabung, tujuan mereka, jangka waktu, faktor PESTEL, serta manfaat dan biaya <b>wahana tabungan</b> yang ditawarkan bank dan koperasi kredit.</p>
      <ul>
        <li><b>Rekening tabungan</b> adalah rekening simpanan yang biasanya membayar bunga. Rekening ini dapat mengenakan biaya bulanan.</li>
        <li><b>Rekening pasar uang</b> serupa, tetapi dapat mensyaratkan setoran minimum yang lebih besar, mengenakan biaya bulanan yang lebih tinggi, membayar suku bunga yang lebih tinggi, dan memberi akses ke uang tunai yang lebih mudah.</li>
        <li><b>Sertifikat deposito</b> (CD) biasanya membayar suku bunga tertinggi dari ketiganya dan tidak mengenakan biaya bulanan, tetapi uangnya terkunci selama waktu tertentu, biasanya satu bulan sampai lima tahun, dan setoran minimum yang lebih besar lazim diminta.</li>
      </ul>
      <p>Ketentuan hipotetis di satu bank:</p>
      ${vehTable}
      <p>Pertukarannya: bunga yang lebih tinggi disertai minimum yang lebih tinggi atau akses yang lebih sedikit. Dengan ${money(M.VEH_BIG)}, CD menghasilkan paling banyak. Dengan ${money(M.VEH_SMALL)}, di bawah minimum rekening pasar uang, biayanya melebihi bunganya, dan rekening tabungan menang kecuali uangnya dapat dikunci.</p>
      <p>Konsumen juga menimbang risiko, lokasi, kenyamanan, dan reputasi. Ketiganya <b>dijamin secara federal</b>: jika bank gagal, penyimpan tidak kehilangan simpanannya, hingga ${money(M.FDIC.limit)} per penyimpan, per bank, per kategori kepemilikan. Seseorang dengan ${money(M.FDIC.bal)} atas satu nama di satu bank memiliki ${money(M.FDIC_OVER)} yang tidak dijamin.</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "Bunga setahun, dikurangi biaya",
  },
  {
    kicker: '3.1', title: "Rekening giro, aplikasi pembayaran, dan kripto", sub: "di mana sisa uang berada",
    body: `
      <p class="lede">Uang yang tidak ditabung dapat disimpan sebagai <b>uang tunai</b> atau di <b>rekening giro (checking account)</b>, rekening simpanan yang juga dijamin secara federal.</p>
      <p>Rekening giro dibuat untuk transaksi yang sering: setoran, penarikan, pembelian dengan kartu debit, dan pembayaran. Biasanya membayar sedikit atau tanpa bunga dan dapat mengenakan biaya, seperti biaya pemeliharaan bulanan dan <b>biaya overdraft</b> karena membelanjakan lebih dari saldo. Konsumen memilihnya menurut biayanya, aksesnya (ATM, perbankan daring), dan kenyamanannya untuk pengeluaran sehari-hari.</p>
      <p>Sebagian orang menyimpan tabungan di:</p>
      <ul>
        <li><b>rekening pembayaran seluler</b>, yang membuat uang mudah dibelanjakan;</li>
        <li><b>rekening mata uang kripto</b>, yang pengguna harapkan akan naik nilainya sebagai aset, meskipun harganya juga dapat turun tajam.</li>
      </ul>
      <p>Kecuali ditawarkan oleh lembaga keuangan yang dijamin, ini <b>tidak dijamin secara federal</b> dan biasanya tidak membayar bunga.</p>
      <p>Gambar memetakan di mana uang dapat berada menurut seberapa mudah dijangkau dan seberapa banyak bunga yang dibayarnya: biru dijamin, merah tidak. Tidak ada wahana yang terbaik di keduanya: semakin banyak akses, semakin sedikit bunga. Rumah tangga biasanya menyebar uangnya: rekening giro untuk belanja, rekening tabungan untuk dana darurat, CD atau rekening pasar uang untuk uang yang tidak segera dibutuhkan.</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "Akses dibandingkan bunga",
  },
  {
    kicker: '3.2', title: "Mengapa orang meminjam, dan siapa yang meminjamkan", sub: "bank, koperasi kredit, dan pemberi pinjaman lain",
    body: `
      <p class="lede">Konsumen biasanya meminjam untuk membeli barang atau jasa yang harganya lebih tinggi daripada penghasilan dan tabungan mereka saat ini: mobil, rumah, uang kuliah. Mereka juga dapat meminjam untuk menghadapi keadaan darurat, untuk menjaga tabungan tetap utuh saat membeli, atau demi kenyamanan.</p>
      <p><b>Bank komersial</b> dan <b>koperasi kredit (credit union)</b> meminjamkan kepada konsumen, bisnis, organisasi nirlaba, dan pemerintah dari simpanan yang mereka terima dari penabung. Pada gambar, simpanan mengalir masuk dari penabung (biru) dan keluar sebagai pinjaman kepada peminjam (merah). Peminjam membayar kembali beserta bunga; bank membayar penabung dengan suku bunga lebih rendah dan menyimpan selisihnya.</p>
      <p>Dari ${money(M.BANK.amt)} simpanan yang dipinjamkan, sebuah bank hipotetis yang membayar ${pc(M.BANK.dep, 0)} dan mengenakan ${pc(M.BANK.loan, 0)} membayar penabung ${money(M.BANK_PAYS)} setahun dan menerima ${money(M.BANK_EARNS)}: selisih ${money(M.BANK_SPREAD)} untuk menutup biayanya, kerugiannya atas pinjaman yang tidak dibayar, dan labanya.</p>
      <p>Pemberi pinjaman lain:</p>
      <ul>
        <li><b>perusahaan kartu kredit</b>;</li>
        <li><b>toko ritel</b>, dengan kartu toko dan pembiayaan di kasir;</li>
        <li><b>pemberi hipotek</b>, untuk rumah;</li>
        <li><b>layanan keuangan alternatif</b>: pinjaman gaji (payday loan), layanan pencairan cek, dan pengembalian pajak instan, yang memajukan uang dengan biaya tinggi.</li>
      </ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "Simpanan menjadi pinjaman",
  },
  {
    kicker: '3.2', title: "Utang berjaminan dan tanpa jaminan", sub: "liabilitas, bunga, dan agunan",
    body: `
      <p class="lede">Meminjam menciptakan <b>liabilitas</b> pribadi, atau utang. Pinjaman harus dilunasi beserta bunganya.</p>
      <p>Suku bunga dan ketentuan pembayaran bervariasi menurut:</p>
      <ul>
        <li><b>pemberi pinjaman</b>;</li>
        <li><b>jenis pinjaman</b>;</li>
        <li><b>jumlah yang dipinjam</b>;</li>
        <li><b>riwayat kredit</b> peminjam.</li>
      </ul>
      <p>Pinjaman untuk barang yang dapat berfungsi sebagai <b>agunan</b>, seperti mobil dan rumah, adalah <b>pinjaman berjaminan</b>: jika peminjam tidak membayar, pemberi pinjaman dapat mengambil mobil atau rumah itu. Pemberi pinjaman menanggung risiko lebih kecil, sehingga pinjaman berjaminan biasanya mengenakan suku bunga lebih rendah daripada pinjaman konsumen umum, yang <b>tanpa jaminan</b>.</p>
      <p>APR hipotetis untuk satu peminjam dengan kredit baik:</p>
      ${kindTable}
      <p>${money(M.KIND_PRINC)} yang sama berbiaya ${money(M.kindInt(M.KINDS[0][1]))} setahun sebagai hipotek dan ${money(M.kindInt(M.KINDS[3][1]))} sebagai saldo kartu kredit. Selisih itulah sebabnya membayar pembelian besar dengan kartu dan membawa saldonya adalah salah satu cara meminjam yang paling mahal.</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "APR menurut jenis pinjaman",
  },
  {
    kicker: '3.2', title: "Perlindungan konsumen", sub: "ketentuan yang jelas, penagihan yang adil, akses yang setara",
    body: `
      <p class="lede">Undang-undang perlindungan konsumen mewajibkan pemberi pinjaman menyatakan ketentuan kredit dengan jelas dan eksplisit, mengatur cara utang ditagih, dan melarang pemberian pinjaman yang diskriminatif.</p>
      <ul>
        <li><b>Truth in Lending Act</b> (1968) mewajibkan pemberi pinjaman mengungkapkan biaya kredit sebelum peminjam menandatangani, dalam sebuah kotak standar. Untuk pinjaman mobil hipotetis ${money(LN.P)} dengan bunga ${pc(LN.apr, 0)} selama ${LN.n} bulan, gambar menunjukkannya: <b>APR</b> ${pc(LN.apr, 2)}, <b>biaya pembiayaan (finance charge)</b> ${m2(M.LOAN_INT)}, <b>jumlah yang dibiayai</b> ${m2(LN.P)}, dan <b>total pembayaran</b> ${m2(M.LOAN_TOTAL)}.</li>
        <li><b>Fair Debt Collection Practices Act</b> (1977) membatasi apa yang boleh dilakukan penagih utang: tidak boleh melecehkan, mengancam, atau membuat pernyataan palsu, dan tidak boleh menelepon pada jam yang tidak wajar.</li>
        <li><b>Equal Credit Opportunity Act</b> (1974, diperluas pada 1976) melarang pemberi pinjaman mendiskriminasi atas dasar ras, warna kulit, agama, asal kebangsaan, jenis kelamin, status perkawinan, atau usia, atau karena penghasilan berasal dari bantuan publik.</li>
      </ul>
      <p>Pengungkapan itu membuat penawaran dapat dibandingkan: dua pinjaman dengan jumlah yang sama dapat disandingkan menurut APR dan biaya pembiayaannya, apa pun biaya dan ketentuannya.</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "Kotak Truth in Lending",
  },
  {
    kicker: '3.2', title: "Kelayakan kredit", sub: "bagaimana pemberi pinjaman menilai risiko gagal bayar",
    body: `
      <p class="lede">Pemberi pinjaman menanggung risiko bahwa peminjam akan <b>gagal bayar (default)</b>: tidak melunasi pinjaman. Karena itu pemberi pinjaman lebih suka meminjamkan kepada orang yang berisiko lebih kecil: utang yang ada rendah, penghasilan dan tabungan tinggi, dan riwayat membayar pinjaman tepat waktu.</p>
      <p>Untuk menilai <b>kelayakan kredit (creditworthiness)</b> peminjam, pemberi pinjaman mengumpulkan informasi tentang penghasilan, tabungan, dan utang yang ada, serta membaca <b>laporan kredit</b> peminjam, catatan penggunaan kredit di masa lalu.</p>
      <p>Salah satu ukurannya adalah <b>rasio utang terhadap penghasilan</b>: pembayaran utang bulanan dibagi penghasilan kotor bulanan. Peminjam yang membayar ${money(M.DTI.debt)} sebulan untuk utang dengan penghasilan ${money(M.DTI.gross)} sebulan memiliki rasio ${pc(M.DTI_R, 0)}. Semakin rendah rasionya, semakin besar ruang peminjam untuk menanggung pembayaran baru.</p>
      <p>Pemberi pinjaman yang bersedia meminjamkan kepada peminjam berisiko lebih tinggi mengenakan suku bunga lebih tinggi. Gambar menunjukkan suku bunga pinjaman mobil hipotetis menurut rentang skor FICO:</p>
      ${tierTable}
      <p>Layanan keuangan alternatif meminjamkan kepada peminjam yang paling berisiko, dengan biaya tertinggi. Pinjaman gaji dengan biaya ${money(M.PAYDAY.fee)} untuk setiap ${money(M.PAYDAY.per)} yang dipinjam selama ${M.PAYDAY.days} hari berbiaya APR ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}.</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "Skor yang lebih baik, suku bunga yang lebih rendah",
  },
  {
    kicker: '3.2', title: "Laporan dan skor kredit", sub: "apa yang dicatat biro kredit, dan siapa yang melihatnya",
    body: `
      <p class="lede"><b>Biro kredit</b> (lembaga pelaporan kredit) membuat laporan kredit. Tiga biro nasional adalah Equifax, Experian, dan TransUnion.</p>
      <p>Mereka mengumpulkan informasi setiap kali konsumen berurusan dengan lembaga keuangan: membuka rekening, mengambil pinjaman bank, mengajukan kartu kredit, melakukan pembayaran (atau melewatkannya). Laporan mencantumkan rekening konsumen, saldo, batas kredit, riwayat pembayaran, dan pengajuan kredit terbaru.</p>
      <p>Laporan memuat, atau menjadi dasar bagi, <b>skor kredit</b> yang merangkum penggunaan kredit konsumen di masa lalu. Yang paling banyak dipakai, skor FICO, berkisar dari 300 sampai 850. Bobot umum FICO untuk lima faktornya:</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>“Jumlah yang terutang” mencakup <b>pemanfaatan kredit (credit utilization)</b>: saldo dibagi batas kredit. Saldo ${money(M.UTIL.bal)} pada batas ${money(M.UTIL.limit)} berarti pemanfaatan ${pc(M.UTIL_R, 0)}; melunasinya menurunkan rasio dan cenderung menaikkan skor.</p>
      <p>Laporan dapat dibagikan kepada calon <b>pemberi pinjaman</b>, <b>pemberi kerja</b>, <b>pemilik sewa</b>, <b>perusahaan asuransi</b>, dan <b>lembaga pemerintah</b>. Konsumen dapat memperoleh laporannya sendiri secara gratis dari setiap biro, sesering setiap minggu, di AnnualCreditReport.com dan menyanggah kesalahan di dalamnya.</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "Apa yang membentuk skor FICO",
  },
  {
    kicker: '3.2', title: "Cicilan pinjaman", sub: "amortisasi, dan beratnya utang",
    body: `
      <p class="lede">Pinjaman yang <b>diamortisasi</b> dilunasi dengan pembayaran bulanan yang sama besar. Setiap pembayaran pertama-tama menutup bunga bulan itu atas saldo yang masih terutang; sisanya mengurangi pokok.</p>
      <div class="eq">pembayaran = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p>dengan <i>P</i> jumlah yang dipinjam, <i>i</i> adalah APR ÷ 12, dan <i>n</i> jumlah bulan. Untuk ${money(LN.P)} dengan bunga ${pc(LN.apr, 0)} selama ${LN.n} bulan, pembayarannya ${m2(M.LOAN_PAY)}. Bunga bulan pertama adalah ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)}, sehingga hanya ${m2(M.LOAN_FIRST.prin)} yang mengurangi saldo; pada pembayaran terakhir, bunganya ${m2(M.LOAN_LAST.int)}. Secara keseluruhan peminjam membayar ${m2(M.LOAN_TOTAL)}, ${m2(M.LOAN_INT)} di antaranya bunga.</p>
      <p><b>Utang yang lebih besar dan suku bunga yang lebih tinggi menuntut pembayaran bulanan yang lebih tinggi</b>: pinjaman dua kali lipat, ${m2(M.LOAN_X2)} sebulan; pinjaman yang sama dengan bunga ${pc(M.LOAN_HI.apr, 0)}, ${m2(M.LOAN_HI.pay)}. Jangka yang lebih panjang menurunkan pembayaran tetapi menaikkan total bunga:</p>
      ${termTable}
      <p>Tingkat utang yang tinggi merugikan keuangan rumah tangga: pembayaran mengambil penghasilan yang bisa ditabung atau dibelanjakan untuk pengeluaran lain. Peminjam dapat kesulitan membayar ketika kehilangan penghasilan, atau ketika pembayaran melebihi kemampuan mereka.</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "Setiap pembayaran, dan saldonya",
  },
  {
    kicker: '3.2', title: "Kartu kredit", sub: "pembayaran minimum, dan melunasi utang berbunga tinggi lebih dulu",
    body: `
      <p class="lede">Kartu kredit adalah pinjaman bergulir (revolving): pemegangnya dapat meminjam sampai batas tertentu, melunasi, dan meminjam lagi. Saldo yang dibawa melewati tanggal jatuh tempo dikenai bunga, biasanya dengan suku bunga tinggi tanpa jaminan.</p>
      <p>Kartu hanya meminta <b>pembayaran minimum</b>. Untuk saldo hipotetis ${money(C.B)} dengan APR ${pc(C.apr, 0)} (${pc(M.CARD_I, 0)} sebulan), dengan minimum ${pc(C.minPct, 0)} dari saldo atau ${money(C.floor)}, mana yang lebih besar, dan tanpa pembelian baru:</p>
      ${cardTable}
      <p>Bunga bulan pertama adalah ${money(M.CARD_INT1)}, sehingga sebagian besar dari minimum ${m2(M.CARD_M1)} masuk ke bunga, dan seiring turunnya saldo, minimum pun turun. Membayar ${money(C.fixed)} sebulan melunasinya dalam ${M.CARD_FIX.months} bulan dan menghemat bunga ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)}.</p>
      <p>Peminjam mengelola dampak utang dengan menjaga skor kredit tinggi, mencari ketentuan yang lebih baik, dan <b>melunasi utang berbunga tinggi</b>, seperti saldo kartu kredit, <b>secepat mungkin</b>. Dengan beberapa utang, menaruh uang tambahan pada suku bunga tertinggi lebih dulu (metode <b>avalanche</b>) memakan bunga paling sedikit.</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "Minimum dibandingkan $150 sebulan",
  },
  {
    kicker: '3.2', title: "Ketentuan yang lebih baik, dan jalan keluar", sub: "skor kredit, uang muka, keringanan utang",
    body: `
      <p class="lede">Konsumen dapat memperbaiki skor kredit dengan <b>membayar tagihan tepat waktu</b>, <b>melunasi utang yang ada</b>, dan <b>menggunakan kartu kredit secukupnya</b>.</p>
      <p>Ketentuan yang lebih baik (suku bunga dan biaya lebih rendah) datang dari skor yang lebih baik, dari <b>membandingkan penawaran</b> beberapa pemberi pinjaman, dan dari <b>uang muka</b> untuk pembelian besar seperti mobil atau rumah: penghasilan atau tabungan yang dibayarkan untuk harga, sehingga lebih sedikit yang dipinjam dan pemberi pinjaman menanggung risiko lebih kecil. Mobil hipotetis ${money(M.CAR.price)} selama ${M.CAR.n} bulan:</p>
      ${carTable}
      <p>Skor yang lebih baik menghemat bunga ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)}; uang muka ${pc(M.CAR.down, 0)} tambahan menghemat ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)} lagi, dan menurunkan pembayaran sebesar ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)} sebulan.</p>
      <p>Utang yang tak terkendali ada akibatnya: denda keterlambatan, penagihan, skor yang turun, dan properti yang disita, seperti mobil yang ditarik kembali. Peminjam dapat mencari <b>bantuan pengelolaan utang</b>, misalnya dari konselor kredit nirlaba yang mengatur satu pembayaran bulanan, kadang dengan suku bunga lebih rendah.</p>
      <p>Sebagai upaya terakhir, <b>kebangkrutan</b> adalah proses hukum yang menghapus sebagian utang dan menyusun rencana pembayaran untuk utang lain: Chapter 7 menjual sebagian aset dan membebaskan sebagian besar utang yang tersisa; Chapter 13 menetapkan rencana pembayaran tiga sampai lima tahun. Beberapa utang, seperti sebagian besar pinjaman mahasiswa dan tunjangan anak, biasanya tetap ada, dan kebangkrutan dapat tercatat di laporan kredit hingga sepuluh tahun.</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "Biaya sebuah mobil",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `${money(M.OPEN.d)} disetor setiap bulan: ${money(M.OPEN.d * 12)} setahun. Setiap batang adalah saldo pada akhir rentang ${M.OPEN.step} tahun, biru adalah setoran di dalamnya.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["disetor sejauh ini", money(M.openIn(y))]]; } },
  interest: { text: "Bunga: dibayar atas setoran dan atas bunga yang sudah diperoleh. Setelah sekitar 25 tahun, bunga melampaui setoran.", facts: s => { const y = yrOf(s, M.OPEN.years); return [["bunga sejauh ini", money(M.openBal(y) - M.openIn(y))], [`setelah ${M.OPEN.years} tahun`, money(M.OPEN_INT)]]; } },
  balance: { text: `Saldo: setoran ditambah bunga, pada APR ${pc(M.OPEN.apr, 0)} dimajemukkan bulanan.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`setelah ${M.OPEN.years} tahun`, money(M.OPEN_END)]]; } },
  pay: { text: "Gaji bersih: apa yang tersisa dari penghasilan setelah pajak dan potongan lain.", facts: () => [["sebulan", money(P.net)]] },
  spend: { text: "Pengeluaran untuk kebutuhan dan keinginan. Semua yang tidak dibelanjakan dapat ditabung.", facts: () => [["sebulan", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "Bagian gaji setiap bulan yang disisihkan, dibagi di antara tiga tujuan.", facts: () => [["sebulan", money(M.SAVE)], ["bagian dari gaji bersih", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `Tabungan menuju ${n}, bertambah bulan demi bulan. Gelas itu adalah satu tahun menabung.`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["sebulan", money(a)], ["ditabung sejauh ini", money(a * m)], [`setelah ${P.months} bulan`, money(a * P.months)]]; } }])),
  simple: { text: `Bunga sederhana: ${pc(S.r, 0)} dari ${money(S.P)} awal setiap tahun, tidak pernah dari bunganya.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `Bunga majemuk: ${pc(S.r, 0)} dari seluruh saldo setiap tahun, termasuk bunga.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "Bunga yang diperoleh atas bunga sebelumnya: selisih antara majemuk dan sederhana.", facts: s => { const y = yrOf(s, S.years); return [["selisih saat ini", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`pada tahun ${S.years}`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)} bertumbuh pada ${pc(r, 0)} setahun, dimajemukkan tahunan.`, facts: () => [["aturan 72", `${M.DBL72[i]} years`], ["waktu berlipat ganda yang tepat", `${M.dblExact(r).toFixed(2)} years`], ["setelah 24 tahun", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "Uang pekerja sendiri: kontribusi dikurangi pajak penghasilan yang dihemat. Inilah yang menjadi penurunan gaji yang dibawa pulang.", facts: () => [['contribution', money(I.contrib)], ["gaji yang dibawa pulang turun", money(M.INC_TAKE)]] },
  taxsave: { text: `Pajak penghasilan yang tidak dibayar: kontribusi dikecualikan dari penghasilan kena pajak, pada tarif ${pc(I.tax, 0)}.`, facts: () => [["pajak dihemat", money(M.INC_TAXSAVE)]] },
  match: { text: `Kontribusi pendamping pemberi kerja: ${pc(I.match, 0)} dari yang disetor pekerja.`, facts: () => [['match', money(M.INC_MATCH)], ["total ditabung", money(M.INC_TOTAL)], ["ditabung per $1 yang dikorbankan", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `Penghasilan: ${money(L.inc0)} setahun, naik ${pc(L.g, 0)} setahun.`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "Pengeluaran yang naik bersama setiap kenaikan gaji: inflasi gaya hidup. Pita merah adalah yang ditabung.", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["menabung tahun ini", money(M.lifeInc(y) - M.lifeA(y))], [`ditabung selama ${L.years} tahun`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `Pengeluaran ditahan pada pertumbuhan ${pc(L.held, 0)}. Pita biru adalah tambahan tabungan dari kenaikan gaji.`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["menabung tahun ini", money(M.lifeInc(y) - M.lifeB(y))], [`ditabung selama ${L.years} tahun`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `Saldo dalam dolar: ${money(F.P)} dengan bunga ${pc(F.rate, 0)} setahun.`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `Apa yang dapat dibeli saldo, dalam dolar hari ini, dengan harga naik ${pc(F.infl, 0)} setahun.`, facts: s => { const y = yrOf(s, F.years); return [["daya beli", money(M.infReal(y))], [`setelah ${F.years} tahun`, money(M.INF_REAL)]]; } },
  lost: { text: "Daya beli yang hilang: harga naik lebih cepat daripada bunga yang diperoleh.", facts: s => { const y = yrOf(s, F.years); return [["hilang sejauh ini", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "Setoran penabung sendiri, satu per bulan.", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["disetor sejauh ini", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `Bunga pada APR ${pc(G.apr, 0)}, dimajemukkan bulanan, atas saldo.`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["bunga sejauh ini", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`setelah ${G.months} bulan`, m2(M.GOAL_INT)]]; } },
  goal: { text: "Tujuannya: uang muka sebuah mobil.", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["setoran yang dibutuhkan", `${m2(M.GOAL_DEP)} per bulan`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `${v.name}: bunga setahun dikurangi biaya, atas ${money(M.VEH_BIG)} dan atas ${money(M.VEH_SMALL)}.`, facts: () => [['APY', pc(v.apy, 2)], ["minimum untuk membuka", money(v.min)], ["biaya bulanan", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `Simpanan yang dijamin secara federal: rekening giro, rekening tabungan, rekening pasar uang, atau CD di bank atau koperasi kredit yang dijamin, hingga ${money(M.FDIC.limit)} per penyimpan, per lembaga, per kategori kepemilikan.`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "Tidak dijamin secara federal, dan biasanya tidak membayar bunga: uang tunai, saldo di rekening pembayaran seluler dan mata uang kripto, kecuali disimpan di lembaga yang dijamin.", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "tidak dijamin"]) },
  savers: { text: "Penabung menyetor uang dan dibayar bunga atasnya.", facts: () => [["suku bunga yang dibayar", pc(M.BANK.dep, 0)], [`setahun atas ${money(M.BANK.amt)}`, money(M.BANK_PAYS)]] },
  borrowers: { text: "Peminjam menerima pinjaman dan melunasinya beserta bunga.", facts: () => [["suku bunga yang dikenakan", pc(M.BANK.loan, 0)], [`setahun atas ${money(M.BANK.amt)}`, money(M.BANK_EARNS)]] },
  bank: { text: "Bank atau koperasi kredit meminjamkan simpanan yang diterimanya. Selisih antara kedua suku bunga menutup biaya, kerugian, dan labanya.", facts: () => [['spread', money(M.BANK_SPREAD)], ["atas simpanan sebesar", money(M.BANK.amt)]] },
  others: { text: "Pemberi pinjaman lain: perusahaan kartu kredit, toko ritel, pemberi hipotek, dan layanan keuangan alternatif (pinjaman gaji, pencairan cek, pengembalian pajak instan), ditampilkan abu-abu.", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "Pinjaman berjaminan, didukung agunan: pemberi pinjaman dapat mengambil rumah atau mobil jika pinjaman tidak dilunasi.", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "Pinjaman tanpa jaminan, hanya didukung janji peminjam, sehingga mengenakan biaya lebih besar.", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "Annual percentage rate (APR): biaya kredit sebagai suku bunga tahunan, termasuk biaya. Angka untuk membandingkan penawaran.", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "Biaya pembiayaan (finance charge): jumlah dolar yang akan dihabiskan kredit itu, semua bunga dan biaya.", facts: () => [["biaya pembiayaan", m2(M.LOAN_INT)]] },
  financed: { text: "Jumlah yang dibiayai: kredit yang benar-benar diberikan.", facts: () => [["jumlah yang dibiayai", m2(LN.P)]] },
  totalpay: { text: "Total pembayaran: apa yang akan telah dibayar peminjam setelah setiap pembayaran terjadwal.", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "Undang-undang kredit konsumen federal: Truth in Lending Act (1968), Equal Credit Opportunity Act (1974), dan Fair Debt Collection Practices Act (1977).", facts: () => [["mengungkapkan ketentuan", "Truth in Lending Act"], ["menagih dengan adil", "Fair Debt Collection Practices Act"], ["tanpa diskriminasi", "Equal Credit Opportunity Act"]] },
  tiers: { text: "APR pinjaman mobil hipotetis pada lima rentang skor FICO: semakin berisiko peminjam, semakin tinggi suku bunganya.", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "Seorang peminjam naik melewati rentang skor.", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["APR yang ditawarkan", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["apakah tagihan masa lalu dibayar tepat waktu; keterlambatan, penagihan, dan kebangkrutan merugikan skor", "berapa banyak yang terutang, dan seberapa banyak kredit yang tersedia dipakai", "sudah berapa lama rekening dibuka", "berapa banyak rekening yang baru dibuka atau diajukan", "ragam kredit: kartu, pinjaman cicilan, hipotek"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "Bagian setiap pembayaran yang mengurangi saldo. Kecil pada awalnya, bertambah seiring mengecilnya bunga.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `Bunga: APR ÷ 12 atas saldo yang masih terutang, ${pc(M.LOAN_I, 3)} sebulan.`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["seluruhnya", m2(M.LOAN_INT)]]; } },
  lbal: { text: "Saldo yang terutang, turun perlahan pada awalnya dan lebih cepat ketika lebih banyak dari setiap pembayaran masuk ke pokok.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["setelah bulan", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `Hanya membayar minimum: ${pc(C.minPct, 0)} dari saldo, paling sedikit ${money(C.floor)}. Seiring turunnya saldo, pembayaran pun turun.`, facts: () => [['months', `${M.CARD_MIN.months}`], ["total bunga", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `Membayar ${money(C.fixed)} setiap bulan.`, facts: () => [['months', `${M.CARD_FIX.months}`], ["total bunga", m2(M.CARD_FIX.interest)]] },
  down: { text: "Uang muka dari tabungan: lebih sedikit yang dipinjam, dan lebih sedikit bunga.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "Jumlah yang dipinjam: harga dikurangi uang muka.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `Bunga yang dibayar selama ${M.CAR.n} bulan.`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};
