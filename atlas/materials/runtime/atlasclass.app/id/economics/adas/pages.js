// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.E, YF = E.YF, P0 = E.P0;
const n0 = v => Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(0);
const n1 = v => (v < 0 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const LO = M.LOW, HI = M.HIGH, ST2 = M.STAG, BOON = M.BOON, LR2 = M.LR2, B2 = M.BOOM2;
const KS = M.KS.toFixed(0), KT = n0(M.KT), MPC = M.MPC.toFixed(1), MPS = M.MPS.toFixed(1);
const D = p => M.demand(p);
// real GDP demanded at three price levels, part by part
const demandTable = `<table class="data"><tr><th>tingkat harga</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>PDB riil yang diminta</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pendapatan nasional dan penentuan harga", sub: "permintaan agregat dan penawaran agregat",
    body: `
      <p class="lede">Apa yang menentukan total output perekonomian dan tingkat harganya, dan apa yang menariknya menjauh dari posisi yang seharusnya?</p>
      <p><b>Model AD–AS</b> menjawabnya dengan tiga kurva pada satu grafik: <b>tingkat harga</b> di sumbu tegak, <b>PDB riil</b> di sumbu mendatar. <b>Permintaan agregat</b> (AD) adalah jumlah yang ingin dibeli semua pihak pada setiap tingkat harga; <b>penawaran agregat jangka pendek</b> (SRAS) adalah jumlah yang diproduksi perusahaan pada setiap tingkat harga ketika upah tetap; <b>penawaran agregat jangka panjang</b> (LRAS) berdiri pada <b>output kesempatan kerja penuh</b>.</p>
      <p>Gambar ini menunjukkan perekonomian hipotetis dengan output kesempatan kerja penuh sebesar $${YF} miliar. Pengeluaran turun dan AD bergeser ke kiri: keseimbangan meluncur turun di sepanjang SRAS ke $${LO.y} miliar, dan rentang merah adalah <b>kesenjangan resesi</b> sebesar $${n0(-LO.gap)} miliar. Pengeluaran pulih, lalu melampaui batas: output naik melewati kesempatan kerja penuh hingga $${HI.y} miliar, sebuah <b>kesenjangan inflasi</b>.</p>
      <p>Bab ini membangun tiap kurva (3.1–3.4), menyatukannya (3.5–3.6), menunjukkan bagaimana perekonomian menutup kesenjangan dengan sendirinya dalam jangka panjang (3.7), dan bagaimana belanja pemerintah serta pajak dapat menutupnya lebih cepat (3.8–3.9). Dalam ujian, kamu akan menggambar grafik ini lebih sering daripada grafik lainnya.</p>`,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: "Permintaan dan penawaran agregat",
  },
  {
    kicker: '3.1', title: "Permintaan agregat", sub: "mengapa kurva miring ke bawah",
    body: `
      <p class="lede"><b>Permintaan agregat</b> adalah jumlah total PDB riil yang ingin dibeli rumah tangga, perusahaan, pemerintah, dan pihak asing pada setiap tingkat harga: <i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>.</p>
      <p>AD miring ke bawah, tetapi bukan karena alasan yang sama dengan permintaan satu produk: tidak ada pengganti yang lebih murah untuk <i>segalanya</i>. Tiga efek membuat pengeluaran turun saat seluruh tingkat harga naik:</p>
      <ul>
        <li><b>Efek kekayaan riil.</b> Tingkat harga yang lebih tinggi mengurangi apa yang bisa dibeli dengan uang dan tabungan, sehingga orang mengonsumsi lebih sedikit (<i>C</i> turun).</li>
        <li><b>Efek suku bunga.</b> Pada harga yang lebih tinggi orang membutuhkan lebih banyak uang untuk pembelian yang sama; mereka meminjam lebih banyak dan meminjamkan lebih sedikit, sehingga suku bunga naik dan pengeluaran yang peka terhadap suku bunga turun (terutama <i>I</i>).</li>
        <li><b>Efek nilai tukar</b> (efek pembelian luar negeri). Barang dalam negeri menjadi lebih mahal dibanding barang luar negeri, sehingga ekspor turun dan impor naik (<i>NX</i> turun).</li>
      </ul>
      <p>Dalam perekonomian hipotetis (dalam $ miliar):</p>
      ${demandTable}
      <p>Titik merah meluncur di sepanjang AD: perubahan tingkat harga adalah <b>pergerakan di sepanjang</b> AD, bukan pergeseran AD.</p>`,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: "Pengeluaran merespons tingkat harga",
  },
  {
    kicker: '3.1', title: "Apa yang menggeser permintaan agregat", sub: "perubahan pengeluaran pada setiap tingkat harga",
    body: `
      <p class="lede">AD <b>bergeser</b> ketika <i>C</i>, <i>I</i>, <i>G</i>, atau <i>NX</i> berubah karena sebab apa pun selain tingkat harga.</p>
      <ul>
        <li><b>Konsumsi</b>: kekayaan rumah tangga (harga saham dan rumah), kepercayaan konsumen dan ekspektasi, utang rumah tangga, pajak penghasilan pribadi, dan pembayaran transfer.</li>
        <li><b>Investasi</b>: suku bunga (ditentukan oleh pasar uang, Bab 4), kepercayaan pelaku usaha dan laba yang diharapkan, pajak usaha, teknologi baru, seberapa besar kapasitas menganggur yang dimiliki perusahaan.</li>
        <li><b>Pembelian pemerintah</b>: pengeluaran untuk barang dan jasa oleh semua tingkat pemerintahan.</li>
        <li><b>Ekspor neto</b>: pendapatan di luar negeri (mitra dagang yang lebih kaya membeli lebih banyak ekspor kita), nilai tukar (dolar yang lebih kuat menurunkan <i>NX</i>), selera.</li>
      </ul>
      <p>Pengeluaran yang lebih banyak pada setiap tingkat harga menggeser AD ke <b>kanan</b>; yang lebih sedikit menggesernya ke <b>kiri</b>. Pada gambar, AD bergeser $${M.SHIFT} miliar ke tiap arah: ke kiri, seperti saat kepercayaan yang menurun memotong konsumsi dan investasi, dan ke kanan, seperti pada ledakan pengeluaran.</p>
      <p>Perhatikan kata arahnya: dolar yang lebih kuat adalah <i>penurunan</i> AD; suku bunga yang lebih rendah adalah <i>kenaikan</i> AD.</p>`,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: "AD bergeser ke kiri dan ke kanan",
  },
  {
    kicker: '3.2', title: "Pengganda pengeluaran", sub: "satu dolar pengeluaran baru menjadi beberapa dolar pendapatan",
    body: `
      <p class="lede">Pengeluaran baru adalah pendapatan seseorang. Orang itu membelanjakan sebagian darinya, yang menjadi pendapatan orang lain, dan seterusnya: total pengeluaran naik sebesar kelipatan dari perubahan awal.</p>
      <p><b>Kecenderungan mengonsumsi marginal</b>, MPC = Δ<i>C</i>/Δ<i>DI</i>, adalah bagian dari setiap tambahan satu dolar pendapatan disposabel yang dibelanjakan; <b>kecenderungan menabung marginal</b>, MPS, adalah bagian yang ditabung. Setiap tambahan satu dolar pasti salah satunya, jadi MPC + MPS = 1.</p>
      <p>Dengan MPC = ${MPC}, pemerintah membeli $${M.DG} miliar lebih banyak. Putaran pengeluarannya, pada gambar berupa batang:</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>Masing-masing adalah ${MPC} dari putaran sebelumnya. Jika ditumpuk, jumlahnya mendekati</p>
      <div class="eq">Δ PDB riil = Δ<i>G</i> × 1/(1 − MPC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p><b>Pengganda pengeluaran</b> adalah 1/(1 − MPC) = 1/MPS = ${KS}. Pengganda ini berlaku untuk setiap perubahan awal pada pengeluaran: investasi, konsumsi, atau ekspor neto, juga <i>G</i>. MPC yang lebih besar berarti putaran lanjutan yang lebih besar dan pengganda yang lebih besar.</p>
      <p>Pengganda memberikan besar pergeseran AD: perubahan PDB riil jika tingkat harga tetap. Ini adalah perubahan PDB riil yang <i>terbesar</i> (3.8).</p>`,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: "Setiap putaran adalah MPC kali putaran sebelumnya",
  },
  {
    kicker: '3.2', title: "Pengganda pajak dan anggaran berimbang", sub: "perubahan pajak dimulai satu putaran lebih kecil",
    body: `
      <p class="lede">Pemotongan pajak menaikkan pendapatan disposabel, bukan pengeluaran. Rumah tangga menabung sebagian darinya sebelum putaran pertama dimulai, sehingga pengalinya lebih kecil.</p>
      <p>Pajak dipotong sebesar $${M.DT} miliar dengan MPC = ${MPC}: rumah tangga membelanjakan ${MPC} × ${M.DT} = $${(M.MPC * M.DT).toFixed(0)} miliar dan menabung $${(M.MPS * M.DT).toFixed(0)} miliar (abu-abu). Dari sana putaran berikutnya sama seperti sebelumnya, sehingga totalnya ${(M.MPC * M.DT).toFixed(0)} × ${KS} = $${M.DY_T.toFixed(0)} miliar.</p>
      <div class="eq">pengali pajak = −MPC/(1 − MPC) = −MPC/MPS = −${MPC}/${MPS} = ${KT}</div>
      <p>Nilainya negatif: <i>kenaikan</i> pajak menurunkan PDB riil. Besarnya selalu satu lebih kecil daripada pengali pengeluaran (${KS} dibandingkan ${n0(-M.KT)}). Perubahan <b>pembayaran transfer</b> (tunjangan pengangguran, Social Security) bekerja seperti perubahan pajak dengan tanda terbalik: transfer naik $${M.DT} miliar menaikkan PDB riil sebesar $${M.DY_T.toFixed(0)} miliar.</p>
      <p><b>Anggaran berimbang.</b> Naikkan <i>G</i> dan pajak sebesar sama, yaitu $${M.DG} miliar: +${M.DY_G.toFixed(0)} dari pengeluaran, −${M.DY_T.toFixed(0)} dari pajak, sehingga PDB riil naik $${M.DY_BB.toFixed(0)} miliar, tepat sebesar perubahan <i>G</i>. <b>Pengali anggaran berimbang</b> adalah 1.</p>
    `,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: "Pemotongan pajak, sebagian ditabung",
  },
  {
    kicker: '3.3', title: "Penawaran agregat jangka pendek", sub: "upah yang kaku membuatnya miring ke atas",
    body: `
      <p class="lede"><b>Penawaran agregat jangka pendek</b> adalah jumlah PDB riil yang dihasilkan perusahaan pada setiap tingkat harga, dalam periode ketika sebagian harga input, terutama upah nominal, tetap.</p>
      <p>Upah ditetapkan melalui kontrak dan berubah lambat: upah bersifat <b>kaku</b>. Ketika tingkat harga naik dari ${P0} menjadi ${M.SR.hi}, perusahaan menjual dengan harga lebih tinggi sementara upah nominal tetap ${M.W0}. Setiap unit lebih menguntungkan dan tenaga kerja menjadi lebih murah dibandingkan hasilnya (<b>upah riil</b> turun menjadi ${M.realW(M.SR.hi).toFixed(1)}), sehingga perusahaan mempekerjakan dan memproduksi lebih banyak: $${M.srY(M.SR.hi).toFixed(0)} miliar, bukan $${YF} miliar. Ketika harga turun, terjadi sebaliknya.</p>
      <p>SRAS <b>bergeser</b> ketika biaya produksi pada setiap tingkat output berubah:</p>
      <ul>
        <li><b>Harga input</b>: upah nominal, energi, bahan baku. Biaya yang lebih tinggi menggeser SRAS ke kiri.</li>
        <li><b>Produktivitas</b>: output per pekerja yang lebih banyak menurunkan biaya per unit; SRAS ke kanan.</li>
        <li><b>Ekspektasi inflasi</b>: jika pekerja mengharapkan harga lebih tinggi, mereka menuntut upah lebih tinggi; SRAS ke kiri.</li>
        <li><b>Tindakan pemerintah terhadap produsen</b>: pajak bisnis dan regulasi (kiri), subsidi (kanan).</li>
      </ul>
      <p>Pergeseran mendadak disebut <b>guncangan penawaran</b> (3.6). Pergeseran ke kiri berarti <i>penurunan</i> SRAS, meskipun kurvanya tampak lebih tinggi.</p>
    `,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: "Harga bergerak; upah tertahan",
  },
  {
    kicker: '3.4', title: "Penawaran agregat jangka panjang", sub: "vertikal pada output kesempatan kerja penuh",
    body: `
      <p class="lede">Dalam jangka panjang, setiap harga, termasuk upah, punya waktu untuk menyesuaikan diri. Maka tingkat harga tidak lagi mengubah jumlah yang diproduksi: <b>LRAS</b> vertikal.</p>
      <p>Posisinya adalah <b>output kesempatan kerja penuh</b> (output potensial, <i>Y</i><sub>F</sub>): apa yang dihasilkan perekonomian dengan sumber daya dan teknologinya ketika pengangguran berada pada <b>tingkat alamiahnya</b>. Di sini $${YF} miliar. Gandakan setiap harga dan setiap upah, dan perusahaan tidak punya alasan untuk berproduksi lebih banyak.</p>
      <p>LRAS dan <b>kurva kemungkinan produksi</b> (Bab 1) menyatakan hal yang sama. Titik pada PPC memakai semua sumber daya secara penuh: output pada LRAS. Titik di dalam PPC menyisakan sumber daya menganggur: output di kiri LRAS, yaitu celah resesi.</p>
      <p>Apa yang menggeser PPC ke luar menggeser LRAS ke kanan: <b>tenaga kerja</b> yang lebih banyak atau lebih baik (penduduk, pendidikan dan pelatihan: modal manusia), lebih banyak <b>modal fisik</b>, <b>teknologi</b> yang lebih baik, lebih banyak <b>sumber daya alam</b>. Pada gambar, output potensial tumbuh ${(100 * M.GROW).toFixed(0)}%, dari $${YF} menjadi $${M.YF2.toFixed(0)} miliar. Inilah <b>pertumbuhan ekonomi</b>; Bab 5 kembali membahas penyebabnya.</p>
      <p>Perubahan AD atau SRAS menggeser output jangka pendek; hanya perubahan kapasitas perekonomian yang menggeser LRAS.</p>
    `,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: "Pertumbuhan: PPC bergeser keluar, LRAS ke kanan",
  },
  {
    kicker: '3.5', title: "Kesetimbangan dalam model AD–AS", sub: "jangka pendek dan jangka panjang, serta celah output",
    body: `
      <p class="lede"><b>Keseimbangan jangka pendek</b> berada di titik AD memotong SRAS: titik ini menentukan tingkat harga dan PDB riil. Ketika titik itu juga berada pada LRAS, perekonomian berada dalam <b>keseimbangan jangka panjang</b>.</p>
      <p>Perekonomian mulai dari sana: tingkat harga ${P0}, PDB riil $${YF} miliar, pengangguran pada tingkat alamiahnya. Kemudian:</p>
      <ul>
        <li>Output keseimbangan <b>di bawah</b> <i>Y</i><sub>F</sub>: <b>celah output</b> <b>resesi</b> (negatif). Pada $${LO.y} miliar, celahnya ${LO.y} − ${YF} = −$${n0(-LO.gap)} miliar, atau ${n0(-100 * LO.gap / YF)}% dari output potensial. Pengangguran di atas tingkat alamiah.</li>
        <li>Output keseimbangan <b>di atas</b> <i>Y</i><sub>F</sub>: celah <b>inflasi</b> (positif). Pada $${HI.y} miliar, +$${n0(HI.gap)} miliar. Pengangguran di bawah tingkat alamiah dan harga mendapat tekanan naik.</li>
      </ul>
      <p><b>Menggambarnya untuk ujian.</b> Beri label pada sumbu (tingkat harga; PDB riil atau output riil), kurva AD, SRAS, dan LRAS, serta tingkat harga dan output keseimbangan pada sumbu (PL<sub>1</sub>, <i>Y</i><sub>1</sub>), dengan <i>Y</i><sub>F</sub> di bawah LRAS. Celah resesi menunjukkan <i>Y</i><sub>1</sub> di kiri <i>Y</i><sub>F</sub>; celah inflasi, di kanan.</p>
    `,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: "Kesenjangan terhadap kesempatan kerja penuh",
  },
  {
    kicker: '3.6', title: "Guncangan permintaan", sub: "AD bergeser; harga dan output bergerak searah",
    body: `
      <p class="lede">Ketika AD bergeser, keseimbangan bergerak sepanjang SRAS: tingkat harga dan PDB riil bergerak ke arah yang <b>sama</b>.</p>
      <table class="data"><tr><th></th><th>tingkat harga</th><th>PDB riil</th><th>pengangguran</th></tr>
        <tr><td>AD ke kiri (pengeluaran turun)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>naik</td></tr>
        <tr><td>AD ke kanan (pengeluaran naik)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>turun</td></tr></table>
      <p>Kenaikan AD yang mendorong harga naik disebut <b>inflasi tarikan permintaan</b>. Perhatikan bahwa AD bergeser $${M.SHIFT} miliar tetapi PDB riil hanya $${n0(HI.gap)} miliar: karena SRAS miring ke atas, sebagian pengeluaran tambahan masuk ke harga yang lebih tinggi.</p>
      <p>Jawablah soal AD–AS sebagai rantai: peristiwa → kurva mana, ke arah mana → tingkat harga, PDB riil, dan pengangguran yang baru. Pasar saham jatuh: kekayaan turun → konsumsi turun → AD ke kiri → tingkat harga turun, PDB riil turun, pengangguran naik.</p>
      <p>Dalam jangka pendek, inflasi dan pengangguran bergerak berlawanan arah setelah guncangan permintaan; Bab 5 menggambarnya sebagai kurva Phillips jangka pendek.</p>
    `,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: "Harga dan output, bersamaan",
  },
  {
    kicker: '3.6', title: "Guncangan penawaran", sub: "SRAS bergeser; harga dan output bergerak berlawanan",
    body: `
      <p class="lede">Ketika SRAS bergeser, keseimbangan bergerak sepanjang AD: tingkat harga dan PDB riil bergerak ke arah yang <b>berlawanan</b>.</p>
      <p><b>Guncangan penawaran negatif</b>, seperti lonjakan harga minyak, menaikkan biaya pada setiap tingkat output: SRAS bergeser ke kiri. Pada gambar, tingkat harga naik dari ${P0} menjadi ${ST2.p} sementara PDB riil turun menjadi $${ST2.y} miliar. Harga naik dan output turun bersamaan disebut <b>stagflasi</b>; inflasinya adalah <b>dorongan biaya</b>.</p>
      <p>Kasus yang paling terkenal: embargo minyak Arab terhadap Amerika Serikat dimulai pada Oktober 1973, dan pada Januari 1974 harga minyak hampir empat kali lipat. Resesi berlangsung dari November 1973 hingga Maret 1975, dengan inflasi dua digit pada 1974; pengangguran mencapai 9.0% pada Mei 1975.</p>
      <p><b>Guncangan penawaran positif</b> (energi lebih murah, lonjakan produktivitas) menggeser SRAS ke kanan: harga lebih rendah <i>dan</i> output lebih banyak, di sini ${BOON.p} dan $${BOON.y} miliar.</p>
      <p><b>Kedua kurva sekaligus.</b> Jika AD bergeser ke kanan sementara SRAS bergeser ke kiri, tingkat harga pasti naik, tetapi PDB riil bisa naik atau turun: bergantung pada pergeseran mana yang lebih besar. Ketika dua pengaruh pada suatu variabel saling bertentangan, perubahannya <b>tidak dapat ditentukan</b> tanpa informasi tambahan.</p>
    `,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: "Stagflasi",
  },
  {
    kicker: '3.7', title: "Penyesuaian mandiri jangka panjang", sub: "upah menyesuaikan, dan perekonomian kembali ke LRAS",
    body: `
      <p class="lede">Jika dibiarkan, perekonomian yang berada dalam celah akan kembali ke output kesempatan kerja penuh, karena dalam jangka panjang upah nominal dan harga input lain menyesuaikan diri.</p>
      <p><b>Celah resesi.</b> AD turun; output $${LO.y} miliar dan pengangguran tinggi. Dengan banyaknya pekerja yang mencari kerja, upah nominal akhirnya turun. Biaya yang lebih rendah menggeser SRAS ke kanan, sampai keseimbangan kembali berada pada LRAS: PDB riil $${LR2.y} miliar lagi, pada tingkat harga yang lebih rendah, yaitu ${LR2.p}.</p>
      <p><b>Celah inflasi.</b> Kemudian AD pulih: dari SRAS yang baru, output melampaui hingga $${B2.y} miliar. Tenaga kerja langka, sehingga upah nominal naik; SRAS bergeser ke kiri sampai output kembali ke $${YF} miliar, dengan tingkat harga ${P0}.</p>
      <p>Dalam kedua kasus, jangka panjang berakhir pada LRAS. Guncangan permintaan mengubah tingkat harga secara permanen, tetapi tidak mengubah output riil.</p>
      <p>Masalahnya adalah waktu. Upah lambat turun: pekerja menolak pemotongan gaji dan kontrak berlaku bertahun-tahun, sehingga resesi bisa berlangsung lama sebelum pulih dengan sendirinya. Penundaan itulah alasan perlunya kebijakan (3.8).</p>
    `,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: "SRAS bergeser kembali ke LRAS",
  },
  {
    kicker: '3.8', title: "Kebijakan fiskal", sub: "belanja pemerintah dan pajak, yang diarahkan pada celah",
    body: `      <p class="lede"><b>Kebijakan fiskal</b> adalah penggunaan belanja pemerintah, pajak, dan pembayaran transfer untuk menggeser AD. Kebijakan fiskal <b>diskresioner</b> adalah perubahan yang disengaja, dibuat melalui undang-undang baru: di Amerika Serikat, oleh Kongres dan Presiden.</p>
      <ul>
        <li><b>Ekspansif</b>, untuk kesenjangan resesi: naikkan <i>G</i>, turunkan pajak, naikkan transfer. AD bergeser ke kanan: PDB riil naik, pengangguran turun, tingkat harga naik.</li>
        <li><b>Kontraktif</b>, untuk kesenjangan inflasi: turunkan <i>G</i>, naikkan pajak, turunkan transfer. AD bergeser ke kiri: tingkat harga turun (atau inflasi lebih rendah), PDB riil turun.</li>
      </ul>
      <p>Pada gambar, perekonomian mulai dari kesenjangan resesi di $${LO.y} miliar. Belanja pemerintah naik $${M.POLICY_G.toFixed(0)} miliar; dengan pengganda ${KS}, AD bergeser ke kanan sebesar ${KS} × ${M.POLICY_G.toFixed(0)} = $${M.SHIFT} miliar, kembali ke kesempatan kerja penuh. Kemudian ledakan ekonomi membuka kesenjangan inflasi, dan pemotongan <i>G</i> dengan besar yang sama menutupnya.</p>
      <p>Kebijakan ekspansif biasanya menambah <b>defisit anggaran</b> pemerintah (belanja dikurangi penerimaan pajak) atau mengurangi surplus; kebijakan kontraktif melakukan sebaliknya.</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: "Kebijakan menggeser AD ke LRAS",
  },
  {
    kicker: '3.8', title: "Seberapa besar perubahannya?", sub: "kesenjangan dibagi pengganda",
    body: `      <p class="lede">Untuk menutup kesenjangan, perubahan belanja atau pajak adalah kesenjangan dibagi pengganda yang tepat.</p>
      <p>Kesenjangan resesi sebesar $${n0(-LO.gap)} miliar, MPC = ${MPC}:</p>
      <ul>
        <li><b>Dengan <i>G</i></b>: ${n0(-LO.gap)} ÷ ${KS} = kenaikan sebesar $${M.GAP_MIN.toFixed(0)} miliar.</li>
        <li><b>Dengan pajak</b>: ${n0(-LO.gap)} ÷ ${n0(-M.KT)} = pemotongan sebesar $${(-LO.gap / -M.KT).toFixed(0)} miliar. Perubahan yang lebih besar diperlukan, karena sebagian dari pemotongan pajak ditabung.</li>
      </ul>
      <p>Inilah jawaban yang diharapkan ujian AP, dan ujian itu sering menanyakan perubahan <b>minimum</b>. Kata itu penting: pengganda mengasumsikan tingkat harga tetap. Pada SRAS yang miring ke atas, sebagian pergeseran AD menaikkan harga, bukan output, sehingga AD pada gambar harus bergeser $${M.SHIFT} miliar (Δ<i>G</i> = $${M.POLICY_G.toFixed(0)} miliar) untuk menaikkan PDB riil sebesar $${n0(-LO.gap)} miliar. Karena alasan yang sama, pengganda memberikan perubahan <b>maksimum</b> PDB riil akibat perubahan belanja.</p>
      <p><b>Jeda waktu</b> melemahkan kebijakan diskresioner: butuh waktu untuk melihat kesenjangan, mengesahkan undang-undang, dan merealisasikan belanja. Pada saat itu kesenjangan mungkin sudah berubah.</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: "ΔG dan pergeseran yang dihasilkannya",
  },
  {
    kicker: '3.9', title: "Penstabil otomatis", sub: "kebijakan fiskal yang tidak memerlukan undang-undang baru",
    body: `      <p class="lede"><b>Penstabil otomatis</b> adalah pajak dan transfer yang bergerak berlawanan dengan siklus bisnis dengan sendirinya, berdasarkan undang-undang yang sudah berlaku.</p>
      <ul>
        <li><b>Pajak penghasilan progresif.</b> Saat pendapatan naik, semakin besar bagian dari setiap dolar tambahan yang dikenai pajak, sehingga penerimaan pajak naik lebih cepat daripada pendapatan saat ledakan ekonomi dan turun lebih cepat saat resesi.</li>
        <li><b>Pembayaran transfer</b> seperti asuransi pengangguran dan bantuan pangan (SNAP): lebih banyak orang memenuhi syarat saat resesi, lebih sedikit saat ledakan ekonomi.</li>
      </ul>
      <p>Saat resesi pajak turun dan transfer naik, sehingga pendapatan disposabel, dan belanja yang bergantung padanya, turun lebih sedikit daripada output. Saat ledakan ekonomi, yang terjadi adalah sebaliknya: belanja tertahan. Setiap putaran pengganda bocor ke pajak atau kembali sebagai transfer, sehingga pengganda lebih kecil dan setiap gejolak lebih ringan.</p>
      <p>Pada gambar, siklus hipotetis: abu-abu menunjukkan seberapa jauh PDB riil akan berayun tanpa penstabil, hitam seberapa jauh berayun dengan penstabil. Saat perekonomian turun di bawah <i>Y</i><sub>F</sub>, pajak yang terkumpul (merah) turun dan transfer (biru) naik.</p>
      <p>Penstabil bekerja tanpa jeda keputusan, tetapi hanya <b>meredam</b> kesenjangan; mereka tidak menutupnya. Mereka juga membuat defisit anggaran membesar saat resesi dan mengecil saat ledakan ekonomi tanpa pemungutan suara.</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: "Melawan arah siklus",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [["PDB riil", `$${q.y.toFixed(0)} miliar`], ["tingkat harga", q.p.toFixed(1)], ["kesenjangan output", `${n0(q.gap)} ($ miliar)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `Penawaran agregat jangka panjang: vertikal pada output kesempatan kerja penuh. Dalam jangka panjang upah dan harga menyesuaikan sepenuhnya, sehingga output ditentukan oleh sumber daya dan teknologi, bukan tingkat harga.`, facts: () => [['Y_F', `$${YF} miliar`], ['unemployment', "pada tingkat alamiah"]] };
const adPlate = sA => [["pergeseran AD", `${n0(sA / E.b)} ($ miliar)`]];
const srPlate = sS => [["pergeseran SRAS", `${n0(-sS / E.d)} ($ miliar)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: "Permintaan agregat. Bergeser ke kiri saat belanja turun pada setiap tingkat harga (kekayaan atau kepercayaan lebih rendah, dolar lebih kuat), ke kanan saat belanja naik.", facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: "Penawaran agregat jangka pendek, tidak berubah pada halaman ini: guncangan di sini terjadi pada permintaan.", facts: () => [['slope', `${E.d} per $ miliar`]] },
  gap: { text: "Ekuilibrium jangka pendek (biru) tempat AD memotong SRAS; merah, jaraknya dari output kesempatan kerja penuh: kesenjangan output. Rentang biru pada sumbu harga adalah perubahan tingkat harga dari 100.", facts: s => eqFacts(open(s)) },
  adcurve: { text: "Permintaan agregat: PDB riil yang diminta pada setiap tingkat harga. Kurvanya menurun karena efek kekayaan, suku bunga, dan nilai tukar.", facts: () => [["pada PL 100", `$${M.yOf(100).toFixed(0)} miliar`], ["setiap poin PL", `−$${(1 / E.b).toFixed(0)} miliar`]] },
  slide: { text: "Pergerakan di sepanjang AD: hanya tingkat harga yang berubah. Pergeseran AD memerlukan perubahan belanja pada setiap tingkat harga.", facts: s => { const p = M.whyP(M.clk(s, 'why')); return [["tingkat harga", p.toFixed(1)], ["PDB riil yang diminta", `$${M.yOf(p).toFixed(0)} miliar`]]; } },
  spend: { text: "PDB riil yang diminta, bagian demi bagian. G tetap; C turun seiring tingkat harga melalui efek kekayaan, I melalui efek suku bunga, NX melalui efek nilai tukar.", facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `Pemerintah membeli $${M.DG} miliar lebih banyak (merah). Itu menjadi pendapatan bagi seseorang, yang membelanjakan ${MPC} darinya; dan seterusnya, setiap putaran ${MPC} dari putaran sebelumnya. Tumpukan mendekati ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["total sejauh ini", `$${M.sumG(Math.max(n, 0)).toFixed(1)} miliar`], ['multiplier', KS]]; } },
  taxcut: { text: `Pemotongan pajak sebesar $${M.DT} miliar. Rumah tangga menabung ${MPS} darinya (abu-abu) dan membelanjakan ${(M.MPC * M.DT).toFixed(0)}; putaran berikutnya sama seperti pada belanja. Tumpukan mendekati ${M.DY_T.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["total sejauh ini", `$${M.sumT(Math.max(n, 0)).toFixed(1)} miliar`], ["pengganda pajak", KT]]; } },
  balanced: { text: `G dan pajak sama-sama naik $${M.DG} miliar: belanja menambah ${M.DY_G.toFixed(0)}, pajak mengurangi ${M.DY_T.toFixed(0)}. PDB riil naik sebesar perubahan G: pengganda anggaran berimbang sebesar 1.`, facts: () => [["dari G", `+${M.DY_G.toFixed(0)}`], ["dari pajak", `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: "Penawaran agregat jangka pendek: miring ke atas, karena upah nominal dan sebagian harga input lain tetap untuk sementara waktu.", facts: () => [['slope', `${E.d} per $ miliar`], ["pada PL 100", `$${YF} miliar`]] },
  srlras: lrasPlate,
  srpoint: { text: "Pergerakan di sepanjang SRAS: tingkat harga berubah sementara upah nominal tidak, sehingga output berubah.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["tingkat harga", p.toFixed(1)], ["PDB riil yang ditawarkan", `$${M.srY(p).toFixed(0)} miliar`]]; } },
  wages: { text: "Harga jual perusahaan (biru) dan upah yang mereka bayar kepada pekerja (abu-abu). Dalam jangka pendek upah tertahan, sehingga upah riil, W/P, bergerak berlawanan dengan tingkat harga.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["tingkat harga", p.toFixed(1)], ["upah nominal", `${M.W0}`], ["upah riil", M.realW(p).toFixed(1)]]; } },
  ppc: { text: "Kurva kemungkinan produksi. Titik di atasnya memakai semua sumber daya sepenuhnya, versi PPC dari output pada LRAS.", facts: () => [["pada kurva", "kesempatan kerja penuh"], ["di dalamnya", "kesenjangan resesi"]] },
  growth: { text: "Pertumbuhan: lebih banyak tenaga kerja, modal, modal manusia, sumber daya alam, atau teknologi yang lebih baik mendorong PPC keluar dan LRAS ke kanan sekaligus.", facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [["output potensial", `$${(YF + (M.YF2 - YF) * u).toFixed(0)} miliar`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: "Permintaan agregat, tidak berubah: guncangan penawaran menggerakkan ekuilibrium di sepanjang kurva ini.", facts: () => [["pada PL 100", `$${YF} miliar`]] },
  shsras: { text: "SRAS, digeser oleh guncangan penawaran: ke kiri saat biaya naik (lonjakan harga minyak), ke kanan saat biaya turun.", facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: "Guncangan penawaran negatif: tingkat harga lebih tinggi dan output lebih rendah, stagflasi. Guncangan positif: tingkat harga lebih rendah dan output lebih tinggi.", facts: s => eqFacts(shock(s)) },
  adjad: { text: "Permintaan agregat: turun, membuka kesenjangan resesi; kemudian pulih, membuka kesenjangan inflasi.", facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: "SRAS bergerak seiring penyesuaian upah nominal: ke kanan saat pengangguran tinggi dan upah turun, ke kiri saat tenaga kerja langka dan upah naik. Berhenti saat output kembali ke kesempatan kerja penuh.", facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: "Ekuilibrium. Setiap penyesuaian berakhir pada LRAS; hanya tingkat harga yang tersisa berubah.", facts: s => eqFacts(adj(s)) },
  fisad: { text: `Permintaan agregat, digerakkan oleh kebijakan: setiap $1 G menggesernya $${KS}. Kebijakan bertujuan menempatkan ekuilibrium pada LRAS.`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: "Penawaran agregat jangka pendek, tidak diubah oleh kebijakan fiskal di sini.", facts: () => [['slope', `${E.d} per $ miliar`]] },
  fiseq: { text: "Ekuilibrium dan kesenjangannya: kebijakan fiskal menggeser AD sampai kesenjangan tertutup.", facts: s => eqFacts(fis(s)) },
  gcol: { text: `Perubahan belanja pemerintah. +${M.POLICY_G.toFixed(0)} bersifat ekspansif, −${M.POLICY_G.toFixed(0)} kontraktif.`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))} ($ miliar)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: "PDB riil selama siklus bisnis hipotetis. Abu-abu: gejolak tanpa penstabil otomatis. Hitam: dengan penstabil, lebih ringan.", facts: () => [["fluktuasi tanpa", `±$${M.STAB.amp} miliar`], ["fluktuasi dengan", `±$${(M.STAB.amp * M.STAB.damp).toFixed(0)} miliar`]] },
  now: { text: "Posisi perekonomian saat ini dalam siklus: kesenjangan outputnya menentukan pajak dan transfer.", facts: s => [["kesenjangan output", `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))} ($ miliar)`]] },
  stabilizers: { text: "Pajak yang terkumpul (merah) dan transfer yang dibayarkan (biru), sebagai perubahan dari kesempatan kerja penuh. Saat resesi pajak turun dan transfer naik; saat ledakan ekonomi sebaliknya. Tidak perlu undang-undang baru.", facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))} ($ miliar)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))} ($ miliar)`]]; } },
};
