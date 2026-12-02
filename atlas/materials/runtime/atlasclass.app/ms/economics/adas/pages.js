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
const demandTable = `<table class="data"><tr><th>aras harga</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>KDNK benar diminta</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pendapatan negara dan penentuan harga", sub: "permintaan agregat dan penawaran agregat",
    body: `
      <p class="lede">Apakah yang menentukan jumlah output dan aras harga ekonomi, dan apakah yang menarik kedua-duanya menjauhi kedudukan yang sepatutnya?</p>
      <p><b>Model AD–AS</b> menjawabnya dengan tiga lengkung pada satu graf: <b>aras harga</b> di sisi menegak, <b>KDNK benar</b> di sepanjang bawah. <b>Permintaan agregat</b> (AD) ialah apa yang semua orang bersama-sama mahu beli pada setiap aras harga; <b>penawaran agregat jangka pendek</b> (SRAS) ialah apa yang dikeluarkan firma pada setiap aras harga semasa upah tetap; <b>penawaran agregat jangka panjang</b> (LRAS) berdiri pada <b>output guna tenaga penuh</b>.</p>
      <p>Rajah ini ialah ekonomi andaian dengan output guna tenaga penuh sebanyak $${YF} bilion. Perbelanjaan jatuh dan AD beralih ke kiri: keseimbangan menggelongsor turun di sepanjang SRAS ke $${LO.y} bilion, dan julat merah ialah <b>jurang kemelesetan</b> sebanyak $${n0(-LO.gap)} bilion. Perbelanjaan pulih, kemudian melampaui: output naik melepasi guna tenaga penuh ke $${HI.y} bilion, iaitu <b>jurang inflasi</b>.</p>
      <p>Bab ini membina setiap lengkung (3.1–3.4), menggabungkannya (3.5–3.6), menunjukkan bagaimana ekonomi menutup jurang dengan sendirinya dalam jangka panjang (3.7), dan bagaimana perbelanjaan dan cukai kerajaan boleh menutupnya lebih cepat (3.8–3.9). Dalam peperiksaan, anda akan melukis graf ini lebih daripada graf lain.</p>
    `,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: "Permintaan dan penawaran agregat",
  },
  {
    kicker: '3.1', title: "Permintaan agregat", sub: "mengapa lengkung itu menurun",
    body: `
      <p class="lede"><b>Permintaan agregat</b> ialah jumlah kuantiti KDNK benar yang isi rumah, firma, kerajaan dan pihak asing mahu beli pada setiap aras harga: <i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>.</p>
      <p>AD condong ke bawah, tetapi bukan atas sebab yang sama seperti permintaan bagi satu produk: tiada pengganti yang lebih murah untuk <i>segala-galanya</i>. Tiga kesan menyebabkan perbelanjaan jatuh apabila seluruh aras harga naik:</p>
      <ul>
        <li><b>Kesan kekayaan benar.</b> Aras harga yang lebih tinggi mengecilkan apa yang boleh dibeli oleh wang dan simpanan orang, maka mereka berbelanja kurang (<i>C</i> jatuh).</li>
        <li><b>Kesan kadar faedah.</b> Pada harga yang lebih tinggi orang memerlukan lebih wang untuk pembelian yang sama; mereka meminjam lebih dan memberi pinjam kurang, maka kadar faedah naik dan perbelanjaan yang sensitif kepada faedah jatuh (terutamanya <i>I</i>).</li>
        <li><b>Kesan kadar pertukaran</b> (kesan pembelian asing). Barangan dalam negeri menjadi lebih mahal berbanding barangan asing, maka eksport jatuh dan import naik (<i>NX</i> jatuh).</li>
      </ul>
      <p>Dalam ekonomi andaian (dalam $ bilion):</p>
      ${demandTable}
      <p>Titik merah menggelongsor di sepanjang AD: perubahan aras harga ialah <b>pergerakan di sepanjang</b> AD, bukan anjakan AD.</p>
    `,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: "Perbelanjaan bertindak balas terhadap tahap harga",
  },
  {
    kicker: '3.1', title: "Perkara yang menganjakkan permintaan agregat", sub: "perubahan perbelanjaan pada setiap aras harga",
    body: `
      <p class="lede">AD <b>beralih</b> apabila <i>C</i>, <i>I</i>, <i>G</i> atau <i>NX</i> berubah atas sebab selain aras harga.</p>
      <ul>
        <li><b>Penggunaan</b>: kekayaan isi rumah (harga saham dan rumah), keyakinan dan jangkaan pengguna, hutang isi rumah, cukai pendapatan peribadi dan bayaran pindahan.</li>
        <li><b>Pelaburan</b>: kadar faedah (ditetapkan oleh pasaran wang, Bab 4), keyakinan perniagaan dan keuntungan dijangka, cukai perniagaan, teknologi baharu, jumlah kapasiti lebihan firma.</li>
        <li><b>Pembelian kerajaan</b>: perbelanjaan ke atas barangan dan perkhidmatan oleh setiap peringkat kerajaan.</li>
        <li><b>Eksport bersih</b>: pendapatan di luar negara (rakan dagang yang lebih kaya membeli lebih banyak eksport kita), kadar pertukaran (dolar yang lebih kukuh menurunkan <i>NX</i>), citarasa.</li>
      </ul>
      <p>Perbelanjaan yang lebih banyak pada setiap aras harga menggerakkan AD ke <b>kanan</b>; yang kurang menggerakkannya ke <b>kiri</b>. Dalam rajah, AD bergerak $${M.SHIFT} bilion ke setiap arah: ke kiri, seperti apabila keyakinan yang jatuh mengurangkan penggunaan dan pelaburan, dan ke kanan, seperti dalam ledakan perbelanjaan.</p>
      <p>Perhatikan perkataan arah: dolar yang lebih kukuh ialah <i>penurunan</i> AD; kadar faedah yang lebih rendah ialah <i>peningkatan</i>.</p>
    `,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: "AD beranjak ke kiri, dan ke kanan",
  },
  {
    kicker: '3.2', title: "Pengganda perbelanjaan", sub: "satu dolar perbelanjaan baharu menjadi beberapa dolar pendapatan",
    body: `
      <p class="lede">Perbelanjaan baharu ialah pendapatan seseorang. Mereka membelanjakan sebahagiannya, yang menjadi pendapatan orang lain, dan seterusnya: jumlah perbelanjaan naik sebanyak gandaan perubahan pertama.</p>
      <p><b>Kecenderungan sut menggunakan</b>, MPC = Δ<i>C</i>/Δ<i>DI</i>, ialah bahagian setiap dolar tambahan pendapatan boleh guna yang dibelanjakan; <b>kecenderungan sut menyimpan</b>, MPS, ialah bahagian yang disimpan. Setiap dolar tambahan ialah salah satu daripadanya, maka MPC + MPS = 1.</p>
      <p>Dengan MPC = ${MPC}, kerajaan membeli $${M.DG} bilion lebih banyak. Pusingan perbelanjaan, dalam rajah sebagai bar:</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>Setiap satu ialah ${MPC} daripada yang sebelumnya. Apabila ditindan, ia menghampiri</p>
      <div class="eq">Δ KDNK benar = Δ<i>G</i> × 1/(1 − MPC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p><b>Pengganda perbelanjaan</b> ialah 1/(1 − MPC) = 1/MPS = ${KS}. Ia terpakai pada sebarang perubahan pertama dalam perbelanjaan: pelaburan, penggunaan atau eksport bersih serta <i>G</i>. MPC yang lebih besar bermakna pusingan kemudian yang lebih besar dan pengganda yang lebih besar.</p>
      <p>Pengganda memberikan anjakan AD: perubahan KDNK benar jika aras harga tidak berubah. Ia ialah perubahan <i>terbesar</i> yang boleh dialami KDNK benar (3.8).</p>
    `,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: "Setiap pusingan ialah MPC kali pusingan sebelumnya",
  },
  {
    kicker: '3.2', title: "Pengganda cukai dan pengganda belanjawan seimbang", sub: "perubahan cukai bermula satu pusingan lebih kecil",
    body: `
      <p class="lede">Pemotongan cukai menaikkan pendapatan boleh guna, bukan perbelanjaan. Isi rumah menyimpan sebahagiannya sebelum pusingan pertama bermula, maka penggandanya lebih kecil.</p>
      <p>Potong cukai sebanyak $${M.DT} bilion dengan MPC = ${MPC}: isi rumah membelanjakan ${MPC} × ${M.DT} = $${(M.MPC * M.DT).toFixed(0)} bilion dan menyimpan $${(M.MPS * M.DT).toFixed(0)} bilion (kelabu). Dari situ pusingan adalah seperti sebelumnya, maka jumlahnya ialah ${(M.MPC * M.DT).toFixed(0)} × ${KS} = $${M.DY_T.toFixed(0)} bilion.</p>
      <div class="eq">pengganda cukai = −MPC/(1 − MPC) = −MPC/MPS = −${MPC}/${MPS} = ${KT}</div>
      <p>Ia negatif: <i>kenaikan</i> cukai menurunkan KDNK benar. Saiznya sentiasa kurang satu daripada pengganda perbelanjaan (${KS} berbanding ${n0(-M.KT)}). Perubahan dalam <b>bayaran pindahan</b> (faedah pengangguran, Keselamatan Sosial) berfungsi seperti perubahan cukai dengan tanda berbalik: pindahan naik $${M.DT} bilion menaikkan KDNK benar sebanyak $${M.DY_T.toFixed(0)} bilion.</p>
      <p><b>Belanjawan seimbang.</b> Naikkan <i>G</i> dan cukai sebanyak $${M.DG} bilion yang sama: +${M.DY_G.toFixed(0)} daripada perbelanjaan, −${M.DY_T.toFixed(0)} daripada cukai, maka KDNK benar naik $${M.DY_BB.toFixed(0)} bilion, tepat perubahan <i>G</i>. <b>Pengganda belanjawan seimbang</b> ialah 1.</p>
    `,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: "Pemotongan cukai, sebahagiannya disimpan",
  },
  {
    kicker: '3.3', title: "Penawaran agregat jangka pendek", sub: "upah yang melekat menjadikannya menaik",
    body: `
      <p class="lede"><b>Penawaran agregat jangka pendek</b> ialah kuantiti KDNK benar yang dikeluarkan oleh firma pada setiap paras harga, dalam tempoh apabila sesetengah harga input, terutamanya upah nominal, adalah tetap.</p>
      <p>Upah ditetapkan melalui kontrak dan berubah perlahan: ia bersifat <b>melekit</b>. Apabila paras harga naik daripada ${P0} kepada ${M.SR.hi}, firma menjual pada harga lebih tinggi manakala upah nominal kekal pada ${M.W0}. Setiap unit lebih menguntungkan dan buruh menjadi lebih murah berbanding hasilnya (<b>upah benar</b> jatuh kepada ${M.realW(M.SR.hi).toFixed(1)}), maka firma mengambil lebih ramai pekerja dan mengeluarkan lebih banyak: $${M.srY(M.SR.hi).toFixed(0)} bilion berbanding $${YF} bilion. Apabila harga jatuh, berlaku sebaliknya.</p>
      <p>SRAS <b>beranjak</b> apabila kos mengeluarkan setiap paras output berubah:</p>
      <ul>
        <li><b>Harga input</b>: upah nominal, tenaga, bahan mentah. Kos yang lebih tinggi menganjak SRAS ke kiri.</li>
        <li><b>Produktiviti</b>: lebih banyak output bagi setiap pekerja menurunkan kos seunit; SRAS ke kanan.</li>
        <li><b>Jangkaan inflasi</b>: jika pekerja menjangka harga lebih tinggi, mereka menuntut upah lebih tinggi; SRAS ke kiri.</li>
        <li><b>Tindakan kerajaan terhadap pengeluar</b>: cukai perniagaan dan peraturan (ke kiri), subsidi (ke kanan).</li>
      </ul>
      <p>Anjakan mendadak ialah <b>kejutan penawaran</b> (3.6). Anjakan ke kiri ialah <i>penurunan</i> SRAS, walaupun lengkung kelihatan lebih tinggi.</p>`,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: "Harga bergerak; upah tersekat",
  },
  {
    kicker: '3.4', title: "Penawaran agregat jangka panjang", sub: "menegak pada output guna tenaga penuh",
    body: `
      <p class="lede">Dalam jangka panjang, setiap harga, termasuk upah, mempunyai masa untuk menyesuaikan diri. Maka paras harga tidak lagi mengubah jumlah yang dikeluarkan: <b>LRAS</b> adalah menegak.</p>
      <p>Kedudukannya ialah <b>output guna tenaga penuh</b> (output potensi, <i>Y</i><sub>F</sub>): apa yang dikeluarkan oleh ekonomi dengan sumber dan teknologinya apabila pengangguran berada pada <b>kadar semula jadi</b>. Di sini $${YF} bilion. Jika setiap harga dan setiap upah digandakan, firma tiada sebab untuk mengeluarkan lebih banyak.</p>
      <p>LRAS dan <b>lengkung kemungkinan pengeluaran</b> (Bab 1) menyatakan perkara yang sama. Satu titik pada PPC menggunakan semua sumber sepenuhnya: output pada LRAS. Satu titik di dalam PPC meninggalkan sumber terbiar: output di sebelah kiri LRAS, jurang kemelesetan.</p>
      <p>Apa yang menganjak PPC ke luar menganjak LRAS ke kanan: <b>buruh</b> yang lebih banyak atau lebih baik (penduduk, pendidikan dan latihan: modal insan), lebih banyak <b>modal fizikal</b>, <b>teknologi</b> yang lebih baik, lebih banyak <b>sumber asli</b>. Dalam rajah, output potensi tumbuh ${(100 * M.GROW).toFixed(0)}%, daripada $${YF} kepada $${M.YF2.toFixed(0)} bilion. Ini ialah <b>pertumbuhan ekonomi</b>; Bab 5 kembali membincangkan puncanya.</p>
      <p>Perubahan pada AD atau SRAS menggerakkan output jangka pendek; hanya perubahan pada kapasiti ekonomi menggerakkan LRAS.</p>`,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: "Pertumbuhan: PPC keluar, LRAS ke kanan",
  },
  {
    kicker: '3.5', title: "Keseimbangan dalam model AD–AS", sub: "jangka pendek dan jangka panjang, serta jurang output",
    body: `
      <p class="lede"><b>Keseimbangan jangka pendek</b> ialah tempat AD bersilang dengan SRAS: ia menentukan paras harga dan KDNK benar. Apabila titik itu juga berada pada LRAS, ekonomi berada dalam <b>keseimbangan jangka panjang</b>.</p>
      <p>Ekonomi bermula di situ: paras harga ${P0}, KDNK benar $${YF} bilion, pengangguran pada kadar semula jadi. Kemudian:</p>
      <ul>
        <li>Output keseimbangan <b>di bawah</b> <i>Y</i><sub>F</sub>: <b>jurang output</b> <b>kemelesetan</b> (negatif). Pada $${LO.y} bilion, jurangnya ialah ${LO.y} − ${YF} = −$${n0(-LO.gap)} bilion, ${n0(-100 * LO.gap / YF)}% daripada potensi. Pengangguran melebihi kadar semula jadi.</li>
        <li>Output keseimbangan <b>di atas</b> <i>Y</i><sub>F</sub>: jurang <b>inflasi</b> (positif). Pada $${HI.y} bilion, +$${n0(HI.gap)} bilion. Pengangguran di bawah kadar semula jadi dan harga mengalami tekanan ke atas.</li>
      </ul>
      <p><b>Melukisnya untuk peperiksaan.</b> Labelkan paksi (paras harga; KDNK benar atau output benar), lengkung AD, SRAS dan LRAS, serta paras harga dan output keseimbangan pada paksi (PL<sub>1</sub>, <i>Y</i><sub>1</sub>), dengan <i>Y</i><sub>F</sub> di bawah LRAS. Jurang kemelesetan menunjukkan <i>Y</i><sub>1</sub> di sebelah kiri <i>Y</i><sub>F</sub>; jurang inflasi, di sebelah kanan.</p>`,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: "Jurang kepada guna tenaga penuh",
  },
  {
    kicker: '3.6', title: "Kejutan permintaan", sub: "AD beranjak; harga dan output bergerak bersama",
    body: `
      <p class="lede">Apabila AD beranjak, keseimbangan bergerak di sepanjang SRAS: paras harga dan KDNK benar bergerak ke arah yang <b>sama</b>.</p>
      <table class="data"><tr><th></th><th>paras harga</th><th>KDNK benar</th><th>pengangguran</th></tr>
        <tr><td>AD ke kiri (perbelanjaan menurun)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>meningkat</td></tr>
        <tr><td>AD ke kanan (perbelanjaan meningkat)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>menurun</td></tr></table>
      <p>Peningkatan AD yang menaikkan harga ialah <b>inflasi tarikan permintaan</b>. Perhatikan bahawa AD bergerak $${M.SHIFT} bilion tetapi KDNK benar hanya $${n0(HI.gap)} bilion: kerana SRAS bercerun ke atas, sebahagian perbelanjaan tambahan menjadi harga yang lebih tinggi.</p>
      <p>Jawab soalan AD–AS sebagai satu rantaian: peristiwa → lengkung mana, ke arah mana → paras harga baharu, KDNK benar dan pengangguran. Kejatuhan pasaran saham: kekayaan jatuh → penggunaan jatuh → AD ke kiri → paras harga turun, KDNK benar turun, pengangguran naik.</p>
      <p>Dalam jangka pendek, inflasi dan pengangguran bergerak dalam arah bertentangan selepas kejutan permintaan; Bab 5 melukisnya sebagai lengkung Phillips jangka pendek.</p>`,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: "Harga dan output, bersama-sama",
  },
  {
    kicker: '3.6', title: "Kejutan penawaran", sub: "SRAS beranjak; harga dan output bergerak berlawanan",
    body: `
      <p class="lede">Apabila SRAS beranjak, keseimbangan bergerak di sepanjang AD: paras harga dan KDNK benar bergerak dalam arah yang <b>bertentangan</b>.</p>
      <p><b>Kejutan penawaran negatif</b>, seperti lonjakan harga minyak, menaikkan kos pada setiap paras output: SRAS beranjak ke kiri. Dalam rajah, paras harga naik daripada ${P0} kepada ${ST2.p} manakala KDNK benar jatuh kepada $${ST2.y} bilion. Harga yang meningkat bersama output yang menurun ialah <b>stagflasi</b>; inflasinya ialah <b>tolakan kos</b>.</p>
      <p>Kes yang paling terkenal: embargo minyak Arab terhadap Amerika Syarikat bermula pada Oktober 1973, dan menjelang Januari 1974 minyak berharga hampir empat kali ganda. Kemelesetan berlaku dari November 1973 hingga Mac 1975, dengan inflasi dua digit pada 1974; pengangguran mencecah 9.0% pada Mei 1975.</p>
      <p><b>Kejutan penawaran positif</b> (tenaga lebih murah, lonjakan produktiviti) menganjak SRAS ke kanan: harga lebih rendah <i>dan</i> output lebih banyak, di sini ${BOON.p} dan $${BOON.y} bilion.</p>
      <p><b>Kedua-dua lengkung serentak.</b> Jika AD beranjak ke kanan manakala SRAS beranjak ke kiri, paras harga pasti naik, tetapi KDNK benar mungkin naik atau turun: bergantung pada anjakan yang mana lebih besar. Apabila dua kesan pada satu pemboleh ubah bercanggah, perubahannya <b>tidak tentu</b> tanpa maklumat tambahan.</p>`,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: "Stagflasi",
  },
  {
    kicker: '3.7', title: "Pelarasan sendiri jangka panjang", sub: "upah menyesuaikan diri, dan ekonomi kembali ke LRAS",
    body: `
      <p class="lede">Jika dibiarkan, ekonomi yang berada dalam jurang akan kembali kepada output guna tenaga penuh, kerana dalam jangka panjang upah nominal dan harga input lain menyesuaikan diri.</p>
      <p><b>Jurang kemelesetan.</b> AD jatuh; output ialah $${LO.y} bilion dan pengangguran tinggi. Dengan ramai pekerja mencari kerja, upah nominal akhirnya jatuh. Kos yang lebih rendah menganjak SRAS ke kanan, sehingga keseimbangan kembali pada LRAS: KDNK benar $${LR2.y} bilion sekali lagi, pada paras harga yang lebih rendah, ${LR2.p}.</p>
      <p><b>Jurang inflasi.</b> Kemudian AD pulih: daripada SRAS yang baharu, output melampaui kepada $${B2.y} bilion. Buruh menjadi kurang, maka upah nominal naik; SRAS beranjak ke kiri sehingga output kembali kepada $${YF} bilion, dengan paras harga pada ${P0}.</p>
      <p>Dalam kedua-dua kes, jangka panjang berakhir pada LRAS. Kejutan permintaan mengubah paras harga secara kekal, tetapi tidak output benar.</p>
      <p>Masalahnya ialah masa. Upah lambat jatuh: pekerja menentang pemotongan gaji dan kontrak berjalan bertahun-tahun, maka kemelesetan boleh berlarutan lama sebelum pulih dengan sendirinya. Kelewatan itulah alasan untuk dasar (3.8).</p>`,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: "SRAS bergerak kembali ke LRAS",
  },
  {
    kicker: '3.8', title: "Dasar fiskal", sub: "perbelanjaan dan cukai kerajaan, disasarkan pada jurang",
    body: `
      <p class="lede"><b>Dasar fiskal</b> ialah penggunaan perbelanjaan kerajaan, cukai dan pembayaran pindahan untuk menganjak AD. Dasar fiskal <b>budi bicara</b> ialah perubahan yang disengajakan, dibuat melalui undang-undang baharu: di Amerika Syarikat, oleh Kongres dan Presiden.</p>
      <ul>
        <li><b>Mengembang</b>, untuk jurang kemelesetan: naikkan <i>G</i>, kurangkan cukai, naikkan pindahan. AD beranjak ke kanan: KDNK benar naik, pengangguran turun, paras harga naik.</li>
        <li><b>Mengecut</b>, untuk jurang inflasi: kurangkan <i>G</i>, naikkan cukai, kurangkan pindahan. AD beranjak ke kiri: paras harga turun (atau inflasi lebih rendah), KDNK benar turun.</li>
      </ul>
      <p>Dalam rajah, ekonomi bermula dalam jurang kemelesetan pada $${LO.y} bilion. Perbelanjaan kerajaan naik $${M.POLICY_G.toFixed(0)} bilion; dengan pengganda ${KS}, AD beranjak ke kanan sebanyak ${KS} × ${M.POLICY_G.toFixed(0)} = $${M.SHIFT} bilion, kembali kepada guna tenaga penuh. Kemudian ledakan membuka jurang inflasi, dan pemotongan <i>G</i> yang sama besar menutupnya.</p>
      <p>Dasar mengembang biasanya menambah <b>defisit belanjawan</b> kerajaan (perbelanjaan tolak hasil cukai) atau mengecilkan lebihan; dasar mengecut melakukan sebaliknya.</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: "Dasar menganjakkan AD ke LRAS",
  },
  {
    kicker: '3.8', title: "Seberapa besar perubahannya?", sub: "jurang dibahagi dengan pengganda",
    body: `      <p class="lede">Untuk menutup jurang, perubahan dalam perbelanjaan atau cukai ialah jurang dibahagi dengan pengganda yang betul.</p>
      <p>Jurang kemelesetan sebanyak $${n0(-LO.gap)} bilion, MPC = ${MPC}:</p>
      <ul>
        <li><b>Dengan <i>G</i></b>: ${n0(-LO.gap)} ÷ ${KS} = peningkatan sebanyak $${M.GAP_MIN.toFixed(0)} bilion.</li>
        <li><b>Dengan cukai</b>: ${n0(-LO.gap)} ÷ ${n0(-M.KT)} = pemotongan sebanyak $${(-LO.gap / -M.KT).toFixed(0)} bilion. Perubahan yang lebih besar diperlukan, kerana sebahagian daripada pemotongan cukai disimpan.</li>
      </ul>
      <p>Inilah jawapan yang dijangka oleh peperiksaan AP, dan ia sering meminta perubahan <b>minimum</b>. Perkataan itu penting: pengganda menganggap paras harga kekal. Pada SRAS yang menaik, sebahagian daripada anjakan AD menaikkan harga dan bukan output, jadi AD dalam rajah perlu beranjak $${M.SHIFT} bilion (Δ<i>G</i> = $${M.POLICY_G.toFixed(0)} bilion) untuk menaikkan KDNK benar sebanyak $${n0(-LO.gap)} bilion. Atas sebab yang sama, pengganda memberikan perubahan <b>maksimum</b> dalam KDNK benar daripada perubahan perbelanjaan.</p>
      <p><b>Lengah masa</b> melemahkan dasar budi bicara: ia memerlukan masa untuk melihat jurang, meluluskan undang-undang dan membelanjakan wang. Pada waktu itu jurang mungkin telah berubah.</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: "ΔG dan anjakan yang dihasilkannya",
  },
  {
    kicker: '3.9', title: "Penstabil automatik", sub: "dasar fiskal yang tidak memerlukan undang-undang baharu",
    body: `      <p class="lede"><b>Penstabil automatik</b> ialah cukai dan pindahan yang bergerak melawan kitaran perniagaan dengan sendirinya, di bawah undang-undang yang sedia ada.</p>
      <ul>
        <li><b>Cukai pendapatan progresif.</b> Apabila pendapatan meningkat, lebih banyak daripada setiap dolar tambahan dicukai, jadi hasil cukai naik lebih cepat daripada pendapatan semasa ledakan dan jatuh lebih cepat semasa kemelesetan.</li>
        <li><b>Bayaran pindahan</b> seperti insurans pengangguran dan bantuan makanan (SNAP): lebih ramai layak semasa kemelesetan, lebih sedikit semasa ledakan.</li>
      </ul>
      <p>Semasa kemelesetan, cukai jatuh dan pindahan meningkat, jadi pendapatan boleh guna, dan perbelanjaan yang bergantung padanya, jatuh kurang daripada output. Semasa ledakan, keadaan sebaliknya menahan perbelanjaan. Setiap pusingan pengganda bocor ke dalam cukai atau kembali sebagai pindahan, jadi pengganda lebih kecil dan setiap ayunan lebih lembut.</p>
      <p>Dalam rajah, satu kitaran hipotetikal: kelabu ialah sejauh mana KDNK benar akan berayun tanpa penstabil, hitam sejauh mana ia berayun dengan penstabil. Apabila ekonomi jatuh di bawah <i>Y</i><sub>F</sub>, cukai yang dikutip (merah) menurun dan pindahan (biru) meningkat.</p>
      <p>Ia bertindak tanpa lengah keputusan, tetapi hanya <b>melembutkan</b> jurang; ia tidak menutupnya. Ia juga menyebabkan defisit belanjawan membesar semasa kemelesetan dan mengecil semasa ledakan tanpa sebarang undian.</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: "Menentang kitaran",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [["KDNK benar", `$${q.y.toFixed(0)} bilion`], ["tahap harga", q.p.toFixed(1)], ["jurang output", `${n0(q.gap)} ($ bilion)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `Penawaran agregat jangka panjang: menegak pada output guna tenaga penuh. Dalam jangka panjang, upah dan harga menyesuaikan diri sepenuhnya, jadi output ditentukan oleh sumber dan teknologi, bukan paras harga.`, facts: () => [['Y_F', `$${YF} bilion`], ['unemployment', "pada kadar semula jadi"]] };
const adPlate = sA => [["anjakan AD", `${n0(sA / E.b)} ($ bilion)`]];
const srPlate = sS => [["anjakan SRAS", `${n0(-sS / E.d)} ($ bilion)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: "Permintaan agregat. Ia beranjak ke kiri apabila perbelanjaan jatuh pada setiap paras harga (kekayaan atau keyakinan lebih rendah, dolar lebih kukuh), dan ke kanan apabila perbelanjaan meningkat.", facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: "Penawaran agregat jangka pendek, tidak berubah pada halaman ini: kejutan di sini ialah kejutan permintaan.", facts: () => [['slope', `${E.d} setiap $ bilion`]] },
  gap: { text: "Keseimbangan jangka pendek (biru) di mana AD bersilang dengan SRAS; merah, jaraknya daripada output guna tenaga penuh: jurang output. Julat biru pada paksi harga ialah perubahan paras harga daripada 100.", facts: s => eqFacts(open(s)) },
  adcurve: { text: "Permintaan agregat: KDNK benar yang diminta pada setiap paras harga. Ia menyerong ke bawah kerana kesan kekayaan, kadar faedah dan kadar pertukaran.", facts: () => [["pada PL 100", `$${M.yOf(100).toFixed(0)} bilion`], ["setiap mata PL", `−$${(1 / E.b).toFixed(0)} bilion`]] },
  slide: { text: "Pergerakan di sepanjang AD: hanya paras harga yang berubah. Anjakan AD memerlukan perubahan perbelanjaan pada setiap paras harga.", facts: s => { const p = M.whyP(M.clk(s, 'why')); return [["tahap harga", p.toFixed(1)], ["KDNK benar yang diminta", `$${M.yOf(p).toFixed(0)} bilion`]]; } },
  spend: { text: "KDNK benar yang diminta, komponen demi komponen. G tetap; C jatuh bersama paras harga melalui kesan kekayaan, I melalui kesan kadar faedah, NX melalui kesan kadar pertukaran.", facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `Kerajaan membeli $${M.DG} bilion lebih banyak (merah). Itu pendapatan bagi seseorang, yang membelanjakan ${MPC} daripadanya; dan seterusnya, setiap pusingan ${MPC} daripada yang sebelumnya. Timbunan menghampiri ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["jumlah setakat ini", `$${M.sumG(Math.max(n, 0)).toFixed(1)} bilion`], ['multiplier', KS]]; } },
  taxcut: { text: `Pemotongan cukai sebanyak $${M.DT} bilion. Isi rumah menyimpan ${MPS} daripadanya (kelabu) dan membelanjakan ${(M.MPC * M.DT).toFixed(0)}; pusingan seterusnya mengikut seperti perbelanjaan. Timbunan menghampiri ${M.DY_T.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["jumlah setakat ini", `$${M.sumT(Math.max(n, 0)).toFixed(1)} bilion`], ["pengganda cukai", KT]]; } },
  balanced: { text: `G dan cukai kedua-duanya naik $${M.DG} bilion: perbelanjaan menambah ${M.DY_G.toFixed(0)}, cukai mengurangkan ${M.DY_T.toFixed(0)}. KDNK benar meningkat sebanyak perubahan G: pengganda belanjawan seimbang ialah 1.`, facts: () => [["daripada G", `+${M.DY_G.toFixed(0)}`], ["daripada cukai", `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: "Penawaran agregat jangka pendek: menaik, kerana upah nominal dan sesetengah harga input lain tetap untuk sementara waktu.", facts: () => [['slope', `${E.d} setiap $ bilion`], ["pada PL 100", `$${YF} bilion`]] },
  srlras: lrasPlate,
  srpoint: { text: "Pergerakan di sepanjang SRAS: paras harga berubah manakala upah nominal tidak, jadi output berubah.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["tahap harga", p.toFixed(1)], ["KDNK benar yang ditawarkan", `$${M.srY(p).toFixed(0)} bilion`]]; } },
  wages: { text: "Harga jualan firma (biru) dan gaji yang dibayar kepada pekerja (kelabu). Dalam jangka pendek upah tersekat, jadi upah benar, W/P, bergerak melawan paras harga.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["tahap harga", p.toFixed(1)], ["upah nominal", `${M.W0}`], ["upah benar", M.realW(p).toFixed(1)]]; } },
  ppc: { text: "Lengkung kemungkinan pengeluaran. Satu titik padanya menggunakan semua sumber sepenuhnya, versi PPC bagi output pada LRAS.", facts: () => [["pada lengkung", "guna tenaga penuh"], ["di dalamnya", "jurang kemelesetan"]] },
  growth: { text: "Pertumbuhan: lebih banyak buruh, modal, modal insan, sumber asli atau teknologi yang lebih baik menolak PPC dan LRAS ke kanan bersama-sama.", facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [["output berpotensi", `$${(YF + (M.YF2 - YF) * u).toFixed(0)} bilion`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: "Permintaan agregat, tidak berubah: kejutan penawaran menggerakkan keseimbangan di sepanjangnya.", facts: () => [["pada PL 100", `$${YF} bilion`]] },
  shsras: { text: "SRAS, beranjak oleh kejutan penawaran: ke kiri apabila kos naik (lonjakan harga minyak), ke kanan apabila kos jatuh.", facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: "Kejutan penawaran negatif: paras harga lebih tinggi dan output lebih rendah, stagflasi. Kejutan positif: paras harga lebih rendah dan output lebih tinggi.", facts: s => eqFacts(shock(s)) },
  adjad: { text: "Permintaan agregat: ia jatuh, mewujudkan jurang kemelesetan; kemudian ia pulih, mewujudkan jurang inflasi.", facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: "SRAS bergerak apabila upah nominal menyesuaikan diri: ke kanan apabila pengangguran tinggi dan upah jatuh, ke kiri apabila buruh kurang dan upah naik. Ia berhenti apabila output kembali pada guna tenaga penuh.", facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: "Keseimbangan. Setiap penyesuaian berakhir pada LRAS; hanya paras harga yang kekal berubah.", facts: s => eqFacts(adj(s)) },
  fisad: { text: `Permintaan agregat, digerakkan oleh dasar: setiap $1 G menggerakkannya $${KS}. Dasar bertujuan meletakkan keseimbangan pada LRAS.`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: "Penawaran agregat jangka pendek, tidak diubah oleh dasar fiskal di sini.", facts: () => [['slope', `${E.d} setiap $ bilion`]] },
  fiseq: { text: "Keseimbangan dan jurangnya: dasar fiskal menganjakkan AD sehingga jurang ditutup.", facts: s => eqFacts(fis(s)) },
  gcol: { text: `Perubahan dalam perbelanjaan kerajaan. +${M.POLICY_G.toFixed(0)} ialah ekspansionari, −${M.POLICY_G.toFixed(0)} kontraksionari.`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))} ($ bilion)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: "KDNK benar sepanjang kitaran perniagaan hipotetikal. Kelabu: ayunan tanpa penstabil automatik. Hitam: dengan penstabil, lebih lembut.", facts: () => [["ayunan tanpa", `±$${M.STAB.amp} bilion`], ["ayunan dengan", `±$${(M.STAB.amp * M.STAB.damp).toFixed(0)} bilion`]] },
  now: { text: "Kedudukan ekonomi sekarang dalam kitaran: jurang outputnya menentukan cukai dan pindahan.", facts: s => [["jurang output", `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))} ($ bilion)`]] },
  stabilizers: { text: "Cukai yang dikutip (merah) dan pindahan yang dibayar (biru), sebagai perubahan daripada guna tenaga penuh. Semasa kemelesetan cukai jatuh dan pindahan meningkat; semasa ledakan sebaliknya. Tiada undang-undang baharu diperlukan.", facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))} ($ bilion)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))} ($ bilion)`]]; } },
};
