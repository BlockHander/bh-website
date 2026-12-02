// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', "produk total", 'MP', "penerimaan total", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "MR pada peti-peti itu", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "upah (penawaran)", "biaya total", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "Bab 5", title: "Pasar faktor produksi", sub: "upah dan permintaan tenaga kerja",
    body: `
      <p class="lede">Perusahaan menjual barang, tetapi juga membeli: pekerja, mesin, tanah. Pembelian itu terjadi di <b>pasar faktor produksi</b>, dan harganya adalah upah, bunga, dan sewa.</p>
      <p>Gambar ini adalah pasar hipotetis pemetik stroberi dan satu dari ${M.FIRMS} petani yang mempekerjakan di dalamnya. Di kiri, permintaan dan penawaran tenaga kerja menentukan upah, ${usd(E0.W)} sehari. Di kanan petani menerima upah itu sebagaimana adanya: baginya, tenaga kerja ditawarkan pada ${usd(E0.W)}, sebanyak pekerja yang ia mau. Ia mempekerjakan sampai pekerja berikutnya akan menghasilkan kurang dari upah: ${H} pekerja. Ketika lebih banyak orang menginginkan pekerjaan di kebun, penawaran pasar bergeser ke kanan, upah turun, dan petani mempekerjakan lebih banyak.</p>
      <p>Sepasang grafik itulah bab ini. Seorang pekerja bernilai sebesar <b>produk penerimaan marjinal</b>-nya: output tambahan yang ia buat, dikali harga jualnya. Perusahaan mempekerjakan sampai nilai itu sama dengan biaya pekerja, yaitu <b>biaya sumber daya marjinal</b>. Dalam pasar tenaga kerja kompetitif biaya itu adalah upah; ketika satu perusahaan menjadi satu-satunya pemberi kerja, yaitu <b>monopsoni</b>, biayanya lebih besar daripada upah, dan perusahaan mempekerjakan lebih sedikit pekerja serta membayar mereka lebih rendah.</p>
      <p>Ini adalah Unit 5 AP Microeconomics, 10–13% dari bagian pilihan ganda. Unit ini bertumpu pada kurva biaya dan pemikiran marjinal dari Unit 3, dengan satu perubahan: kini perusahaan adalah pembeli.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "Pasar menetapkan upah; petani menerimanya",
  },
  {
    kicker: '5.1', title: "Pasar faktor produksi", sub: "permintaan turunan, dan siapa membayar siapa",
    body: `
      <p class="lede">Di pasar faktor produksi peran pasar produk terbalik: <b>rumah tangga menjual</b> faktor produksi dan <b>perusahaan membelinya</b>.</p>
      <p>Setiap faktor memperoleh harganya sendiri: <b>tenaga kerja</b> dibayar dengan <b>upah</b>, <b>modal</b> dengan <b>bunga</b>, dan <b>tanah</b> dengan <b>sewa</b>. Harga-harga itu adalah sinyal. Upah perawat yang tinggi memberi tahu siswa untuk belajar menjadi perawat; sewa yang tinggi memberi tahu pemilik tanah untuk memakai tanah itu untuk kegunaan tersebut.</p>
      <p>Perusahaan menginginkan seorang pekerja bukan demi pekerja itu, melainkan demi apa yang dibuatnya. Permintaan perusahaan akan tenaga kerja adalah <b>permintaan turunan</b> (derived demand): diturunkan dari permintaan akan produknya. Tidak ada yang menginginkan pemetik stroberi kecuali orang menginginkan stroberi. Keputusan perusahaan untuk mempekerjakan bergantung pada tiga hal: seberapa produktif pekerjanya, harga dari apa yang dibuatnya, dan biayanya.</p>
      <p>Seperti di pasar mana pun, dengan hal lain tetap:</p>
      <ul>
        <li>jumlah tenaga kerja yang <b>diminta</b> turun ketika upah naik: setiap pekerja kini harus menghasilkan lebih banyak bagi perusahaan agar layak dipekerjakan;</li>
        <li>jumlah tenaga kerja yang <b>ditawarkan</b> naik seiring upah: upah yang lebih tinggi menarik orang dari pekerjaan lain dan dari waktu luang.</li>
      </ul>
      <p>Gambar ini menahan upah di luar ekuilibriumnya, ${usd(E0.W)}. Di atasnya, lebih banyak orang menginginkan pekerjaan daripada yang ingin dipekerjakan petani: surplus tenaga kerja, yaitu pengangguran. Di bawahnya, petani kekurangan pekerja. Dalam kedua kasus, selisih itu mendorong upah kembali.</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "Tenaga kerja yang diminta dan ditawarkan",
  },
  {
    kicker: '5.1', title: "Produk total dan marjinal", sub: "apa yang ditambahkan setiap pekerja",
    body: `
      <p class="lede"><b>Produk marjinal tenaga kerja</b> (MP) adalah perubahan produk total dari mempekerjakan satu pekerja lagi, dengan setiap input lain tetap.</p>
      <p>Petani memiliki ladang dan peralatan yang tetap. Tabel perekrutannya:</p>
      ${hireTable}
      <p>Pekerja pertama memetik ${M.MP[0]} peti sehari. Pekerja kedua menambah ${M.MP[1]}: produk total naik dari ${M.TP[1]} menjadi ${M.TP[2]}. Setiap pekerja berikutnya menambah lebih sedikit, ${M.MP.join(', ')}. Itulah <b>hasil marjinal yang menurun</b> (Unit 3): dengan ladang yang tetap, setiap pemetik baru memiliki ruang yang lebih sempit dan lebih sedikit tanaman untuk dikerjakan.</p>
      <p>Gambar ini menelusuri produk total satu pekerja pada satu waktu. Biru: satu pekerja lagi. Merah: peti yang ditambahkan pekerja itu, setiap anak tangga lebih pendek daripada sebelumnya. Di kanan anak tangga itu berdiri sebagai batang: produk marjinal turun, dan penurunannya itulah yang akan membuat permintaan tenaga kerja miring ke bawah.</p>
      <p>Dua kolom terakhir memberi harga padanya, bahasan halaman berikutnya.</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "Setiap pekerja menambah lebih sedikit",
  },
  {
    kicker: '5.1', title: "Produk penerimaan marjinal", sub: "MRP = MP × P",
    body: `
      <p class="lede"><b>Produk penerimaan marjinal</b> (MRP) seorang pekerja adalah perubahan penerimaan total dari mempekerjakannya: MRP = ΔTR ÷ ΔL. Nilainya sama dengan produk marjinalnya dikali penerimaan marjinal, MRP = MP × MR.</p>
      <p>Petani menjual di pasar persaingan sempurna, pada ${usd(P)} per peti berapa pun yang dijualnya, sehingga penerimaan marjinalnya adalah harga, dan MRP = MP × P. (Ini juga disebut <b>nilai produk marjinal</b>, VMP<sub>L</sub> = MP<sub>L</sub> × P.)</p>
      <p>Pekerja kedua menambah ${M.MP[1]} peti: ${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}. Dari tabel, penerimaan total naik dari ${usd(M.TR[1])} menjadi ${usd(M.TR[2])}: sebesar ${usd(M.MRP[1])} yang sama. MRP setiap pekerja: ${M.MRP.map(v => usd(v)).join(', ')}.</p>
      <p>Gambar ini mengubah batang biru produk marjinal (peti) menjadi batang merah MRP (dolar) dengan mengalikannya dengan harga. Bentuk sama, satuan baru: MRP turun karena MP turun.</p>
      <p>Kurva MRP adalah <b>kurva permintaan tenaga kerja</b> perusahaan: ia menyatakan berapa nilai setiap pekerja bagi perusahaan, sehingga berapa banyak yang akan dipekerjakan pada setiap upah. Harga stroberi yang lebih tinggi, atau pekerja yang lebih produktif, menaikkan setiap batang.</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MP dikali harga",
  },
  {
    kicker: '5.1', title: "Biaya sumber daya marjinal", sub: "biaya satu pekerja lagi",
    body: `
      <p class="lede"><b>Biaya sumber daya marjinal</b> (MRC, juga disebut biaya faktor marjinal, MFC) adalah perubahan biaya total dari mempekerjakan satu unit faktor lagi: MRC = ΔTC ÷ ΔL.</p>
      <p>Petani adalah satu dari ${M.FIRMS} yang mempekerjakan pemetik. Ia terlalu kecil untuk menggerakkan upah: ia dapat mempekerjakan satu pekerja atau tujuh pada ${usd(W)} sehari. Jadi setiap pekerja menambah tepat ${usd(W)} pada biayanya: MRC = <i>W</i>.</p>
      <p>Bandingkan keduanya, satu pekerja pada satu waktu. Gambar ini menunjuk setiap pekerja secara bergantian:</p>
      <ul>
        <li>pekerja 1: MRP ${usd(M.MRP[0])}, MRC ${usd(W)}. Ia menambah ${usd(M.MRP[0] - W)} pada laba: pekerjakan;</li>
        <li>pekerja ${H}: MRP ${usd(M.MRP[H - 1])} = MRC. Mempekerjakannya tidak mengubah laba sedikit pun; menurut kesepakatan perusahaan mempekerjakannya, pekerja terakhir yang MRP ≥ MRC;</li>
        <li>pekerja ${H + 1}: MRP ${usd(M.MRP[H])} &lt; ${usd(W)}. Ia akan merugikan petani ${usd(W - M.MRP[H])}: berhenti.</li>
      </ul>
      <p>Setiap batang yang dipekerjakan terbagi dua. Biru, sampai upah: apa yang dibayarkan kepada pekerja. Merah, di atasnya: apa yang ia tambahkan pada laba melampaui upahnya, ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = ${usd(M.GAIN)} sehari seluruhnya.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "MRP terhadap MRC, pekerja demi pekerja",
  },
  {
    kicker: '5.2', title: "Pergeseran permintaan tenaga kerja", sub: "harga output dan produktivitas",
    body: `
      <p class="lede">Perubahan upah menggerakkan perusahaan <b>sepanjang</b> kurva permintaan tenaga kerjanya. Perubahan apa pun yang mengubah MRP pada setiap upah <b>menggeser</b> kurva itu.</p>
      <p>MRP = MP × P, sehingga permintaan tenaga kerja bergeser ketika salah satu bagiannya berubah:</p>
      <ul>
        <li><b>Harga output.</b> Permintaan tenaga kerja diturunkan dari permintaan produk. Jika stroberi dijual lebih mahal, MRP setiap pemetik naik: permintaan pemetik bergeser ke kanan. Jika dijual lebih murah, bergeser ke kiri.</li>
        <li><b>Produktivitas.</b> Perkakas yang lebih baik, lebih banyak modal untuk bekerja, lebih banyak pelatihan: setiap pekerja membuat lebih banyak, sehingga MP dan MRP naik dan permintaan bergeser ke kanan.</li>
        <li><b>Harga input lain.</b> Jika mesin yang menggantikan pemetik menjadi lebih murah, petani memakai lebih banyak mesin dan lebih sedikit pemetik (substitusi). Jika mesin yang dikerjakan bersama pemetik menjadi lebih murah, petani memakai lebih banyak keduanya (komplemen).</li>
        <li><b>Jumlah perusahaan</b> yang mempekerjakan di pasar.</li>
      </ul>
      <p>Pada gambar permintaan bergeser ${M.SH * 100} pekerja pada setiap upah. Ke kanan: upah naik menjadi ${usd(SE.dUp.W)} dan lapangan kerja menjadi ${SE.dUp.L * 100}. Ke kiri: upah turun menjadi ${usd(SE.dDown.W)} dan lapangan kerja menjadi ${SE.dDown.L * 100}. Ketika permintaan bergeser, upah dan lapangan kerja bergerak ke arah yang <b>sama</b>.</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "Permintaan tenaga kerja bergeser",
  },
  {
    kicker: '5.2', title: "Pergeseran penawaran tenaga kerja", sub: "siapa yang menginginkan pekerjaan ini",
    body: `
      <p class="lede">Penawaran tenaga kerja <b>bergeser</b> ketika jumlah orang yang bersedia melakukan suatu pekerjaan pada setiap upah berubah. Penentunya:</p>
      <ul>
        <li><b>Imigrasi</b> dan ukuran penduduk usia kerja; <b>distribusi usianya</b> (gelombang pensiun menggeser penawaran ke kiri).</li>
        <li><b>Pendidikan dan pelatihan</b>: lebih banyak perawat yang dilatih menggeser penawaran perawat ke kanan.</li>
        <li><b>Kondisi kerja</b>: pekerjaan yang lebih aman atau lebih menyenangkan menarik lebih banyak orang pada upah yang sama.</li>
        <li><b>Pilihan alternatif</b>: jika upah di pekerjaan lain yang dapat dikerjakan pekerja naik, penawaran untuk pekerjaan ini bergeser ke kiri.</li>
        <li><b>Preferensi terhadap waktu luang</b>, dan <b>ekspektasi budaya</b> tentang siapa yang bekerja dan di bidang apa.</li>
      </ul>
      <p>Pada gambar penawaran bergeser ${M.SH * 100} pekerja pada setiap upah. Ke kanan, seperti ketika lebih banyak orang menginginkan pekerjaan di kebun: upah turun menjadi ${usd(SE.sUp.W)} dan lapangan kerja naik menjadi ${SE.sUp.L * 100}. Ke kiri: upah naik menjadi ${usd(SE.sDown.W)} dan lapangan kerja turun menjadi ${SE.sDown.L * 100}. Ketika penawaran bergeser, upah dan lapangan kerja bergerak ke arah yang <b>berlawanan</b>.</p>
      <p>Perubahan upah itu sendiri tidak menyebabkan keduanya: itu adalah pergerakan sepanjang penawaran, perubahan jumlah tenaga kerja yang ditawarkan.</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "Penawaran tenaga kerja bergeser",
  },
  {
    kicker: '5.3', title: "Pasar tenaga kerja persaingan sempurna", sub: "pasar menetapkan upah; perusahaan menerimanya",
    body: `
      <p class="lede">Dalam <b>pasar tenaga kerja persaingan sempurna</b> banyak perusahaan mempekerjakan jenis pekerja yang sama dan banyak pekerja menawarkannya. Tidak ada satu perusahaan pun yang dapat menggerakkan upah: masing-masing adalah <b>penerima upah</b> (wage taker).</p>
      <p>Ujian AP menggambarkannya sebagai dua grafik berdampingan. Di kiri, pasar: permintaan menurun <i>D</i><sub>L</sub>, penawaran menaik <i>S</i><sub>L</sub>, berpotongan pada upah <i>W</i>* = ${usd(E0.W)} dan ${E0.L * 100} pekerja. Di kanan, satu perusahaan: pada upah itu ia dapat mempekerjakan sebanyak yang ia mau, sehingga penawaran tenaga kerja bagi perusahaan <b>mendatar</b> di <i>W</i>*, dan itu juga MRC perusahaan. Labelnya <i>S</i> = MRC = <i>W</i>.</p>
      <p>Perusahaan mempekerjakan di titik permintaannya, MRP, bertemu garis itu: <b>MRP = MRC = <i>W</i></b>. Itu ${H} pekerja; ${M.FIRMS} petani bersama-sama mempekerjakan ${M.FIRMS * H}, kuantitas pasar.</p>
      <p>Pada gambar penawaran pasar bergeser ke kanan: upah turun menjadi ${usd(SE.sUp.W)}, garis merah petani turun bersamanya, dan petani mempekerjakan ${M.lOf(SE.sUp.W)}. Digeser ke kiri, upah naik menjadi ${usd(SE.sDown.W)} dan ia mempekerjakan ${M.lOf(SE.sDown.W)}. Pasar mengubah upah; perusahaan mengubah berapa banyak yang dipekerjakannya.</p>
      <p>Perusahaan dapat menerima upah di pasar tenaga kerjanya meskipun ia menetapkan harganya di pasar outputnya: monopoli lokal tetap dapat mempekerjakan kasir pada upah yang berlaku.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "Berdampingan: pasar dan perusahaan",
  },
  {
    kicker: '5.3', title: "Berapa banyak yang dipekerjakan", sub: "MRP adalah permintaan perusahaan akan tenaga kerja",
    body: `
      <p class="lede">Perusahaan dalam pasar tenaga kerja persaingan sempurna mempekerjakan pekerja selama produk penerimaan marjinal tenaga kerja setidaknya sama dengan upah pasar, dan berhenti di titik MRP = <i>W</i>.</p>
      <p>Gambar ini mengubah upah dan membiarkan petani memilih:</p>
      ${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["pekerja yang dipekerjakan", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
      <p>Pada setiap upah petani mempekerjakan menuruni batang MRP-nya sampai batang terakhir yang sama dengan atau di atas upah. Jadi jumlah yang dipekerjakan pada setiap upah dibaca dari kurva MRP: <b>MRP adalah kurva permintaan tenaga kerja perusahaan</b>, dan ia miring ke bawah karena produk marjinal turun.</p>
      <p>Mempekerjakan satu pekerja lebih sedikit daripada ini melepaskan pekerja yang MRP-nya melebihi upah: laba hilang. Mempekerjakan satu lebih banyak menambah pekerja yang MRP-nya di bawah upah: laba hilang lagi. Aturan memaksimalkan laba di pasar faktor produksi adalah aturan marjinal yang sama dengan MR = MC di pasar produk (Unit 3), dilihat dari sisi input.</p>
      <p>Dalam ujian: cari pekerja terakhir yang MRP-nya setidaknya sama dengan upah. Untuk upah ${usd(W)} itu adalah pekerja ke-${H}, yang MRP-nya ${usd(M.MRP[H - 1])}; MRP pekerja ke-${H + 1} adalah ${usd(M.MRP[H])}.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "Upah turun; petani mempekerjakan lebih banyak",
  },
  {
    kicker: '5.3', title: "Ketika perusahaan menetapkan harganya", sub: "MRP = MP × MR",
    body: `
      <p class="lede">Jika perusahaan harus menurunkan harganya untuk menjual lebih banyak, penerimaan marjinalnya berada di bawah harganya, dan MRP-nya adalah MP × MR: lebih rendah, dan turun lebih cepat, daripada MP × P.</p>
      <p>Misalkan (secara hipotetis) petani adalah satu-satunya penjual jenis beri ini, dan harus menurunkan harganya untuk menjual lebih banyak peti. Pekerjanya akan memetik sama banyaknya, tetapi setiap peti yang ditambahkan membawa lebih sedikit penerimaan:</p>
      ${mrTable}
      <p>Batang merah adalah MP × MR; bayangan abu-abu, MP × P dari sebelumnya. Pada upah pasar ${usd(W)} petani kini hanya mempekerjakan ${M.HIRE_MR} pekerja (MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}) dan bukan ${H}. Harga yang diterimanya atas semua yang dijual turun seiring ia mempekerjakan lebih banyak, dari ${usd(M.TR_MR[1] / M.TP[1])} menjadi ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])} per peti pada ${M.HIRE_MR} pekerja.</p>
      <p>Aturannya tidak berubah: pekerjakan di titik MRP = MRC. Hanya MRP yang dihitung dengan MR. Perusahaan ini tetap penerima upah: ia bersaing tidak sempurna di pasar <b>output</b>-nya dan bersaing sempurna di pasar <b>tenaga kerja</b>-nya, dan keduanya adalah pertanyaan yang terpisah.</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MP dikali MR",
  },
  {
    kicker: '5.3', title: "Kombinasi biaya terendah", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">Untuk berproduksi dengan biaya terendah, perusahaan memakai input sedemikian rupa sehingga dolar terakhir yang dibelanjakan untuk masing-masing memberi produk marjinal yang sama: MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>.</p>
      <p>Sekarang petani juga dapat menyewa mesin pemetik, pada <i>r</i> = ${usd(M.RENT)} sehari. Produk marjinal setiap input, dan produk marjinalnya per dolar (seperti yang dicantumkan tabel AP, masing-masing sendiri):</p>
      ${costTable}
      <p>Mengapa harus sama? Misalkan MP<sub>L</sub>/<i>W</i> adalah ${g(M.perL[0])} dan MP<sub>K</sub>/<i>r</i> ${g(M.perK[2])}. Satu dolar yang dipindahkan dari mesin ke pekerja akan memperoleh lebih banyak peti daripada yang hilang: output sama, biaya lebih rendah. Hanya ketika dolar terakhir pada masing-masing membeli output yang sama tidak ada lagi yang dapat diperoleh dengan berpindah.</p>
      <p>Gambar ini menurunkan sebuah tingkat melintasi kedua input, dan memakai masing-masing sampai tingkat itu. Pada ${g(M.COST_STOPS[0])} peti per dolar: ${M.useAt(M.perL, M.COST_STOPS[0])} pekerja dan ${M.useAt(M.perK, M.COST_STOPS[0])} mesin. Pada ${g(M.COST_STOPS[1])}: ${M.useAt(M.perL, M.COST_STOPS[1])} dan ${M.useAt(M.perK, M.COST_STOPS[1])}. Pada ${g(M.COST_STOPS[2])}: ${M.useAt(M.perL, M.COST_STOPS[2])} dan ${M.useAt(M.perK, M.COST_STOPS[2])}. Masing-masing adalah cara biaya terendah untuk membuat outputnya. Mana yang terbaik bergantung pada harga peti: halaman berikutnya.</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "Dolar terakhir pada setiap input",
  },
  {
    kicker: '5.3', title: "Kombinasi yang memaksimalkan laba", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">Untuk memaksimalkan laba, perusahaan memakai setiap input sampai MRP-nya sama dengan harganya: MRP<sub>L</sub> = <i>W</i> dan MRP<sub>K</sub> = <i>r</i>. Dibagi, MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1.</p>
      <p>Kalikan setiap produk marjinal dengan harga satu peti, ${usd(P)}:</p>
      ${profitTable}
      <p>Rasio di atas 1 berarti dolar terakhir yang dibelanjakan untuk input itu mengembalikan lebih dari satu dolar: pakai lebih banyak. Di bawah 1, lebih sedikit. Petani berhenti di 1 pada keduanya: <b>${B.L} pekerja</b> (MRP ${usd(M.MRP[B.L - 1])} = upah) dan <b>${B.K} mesin</b> (MRP ${usd(M.MRPK[B.K - 1])} = sewa).</p>
      <p>Setiap kombinasi yang memaksimalkan laba adalah biaya terendah: pada ${B.L} pekerja dan ${B.K} mesin, MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])} dan MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}. Tetapi tidak setiap kombinasi biaya terendah memaksimalkan laba. Pada ${M.useAt(M.perL, M.COST_STOPS[0])} pekerja dan ${M.useAt(M.perK, M.COST_STOPS[0])} mesin rasionya sama, pada ${g(M.PROFIT_STOPS[0])}: setiap input masih mengembalikan lebih banyak daripada biayanya, sehingga petani harus berkembang.</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "Setiap input ke rasio 1",
  },
  {
    kicker: '5.4', title: "Monopsoni", sub: "satu pembeli tenaga kerja",
    body: `
      <p class="lede"><b>Monopsoni</b> adalah pasar dengan satu pembeli: di sini, satu-satunya pemberi kerja di sebuah kota. Ia menghadapi seluruh penawaran tenaga kerja yang miring ke atas, sehingga untuk mempekerjakan satu pekerja lagi ia harus menaikkan upah, untuk semua orang.</p>
      <p>Penawaran tenaga kerja kota itu, hipotetis: untuk menarik <i>L</i> pekerja pemberi kerja harus membayar ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i> sehari, kepada semuanya.</p>
      ${monoTable}
      <p>Pekerja keempat membutuhkan ${usd(M.sW(4))}, dan tiga yang sudah ada harus dinaikkan dari ${usd(M.sW(3))} menjadi ${usd(M.sW(4))} juga. Biaya total naik dari ${usd(M.TC[3])} menjadi ${usd(M.TC[4])}: MRC pekerja keempat adalah ${usd(M.MRC[3])}, upahnya ditambah 3 × ${usd(M.SUP.b)} kenaikan upah.</p>
      <p>Gambar ini membangun setiap batang dengan cara itu: biru, upah pekerja baru dari kurva penawaran; merah di atasnya, kenaikan upah bagi semua orang lain. Puncaknya menelusuri <b>kurva MRC</b>, yang berada <b>di atas</b> kurva penawaran dan naik dua kali lebih cepat. Bagi monopsoni, biaya sumber daya marjinal seorang pekerja lebih besar daripada upahnya.</p>
      <p>(Untuk pekerja pertama keduanya sama: tidak ada orang lain yang perlu dinaikkan.)</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "Upah, ditambah kenaikan upah semua orang",
  },
  {
    kicker: '5.4', title: "Pekerja lebih sedikit, upah lebih rendah", sub: "hasil monopsoni",
    body: `
      <p class="lede">Monopsonis mempekerjakan di titik <b>MRP = MRC</b>, lalu membayar upah terendah yang menarik sebanyak itu pekerja, dibaca turun ke <b>kurva penawaran</b>.</p>
      <p>Dari tabel di halaman sebelumnya (MRP adalah milik petani dari sebelumnya):</p>
      <ul>
        <li>pekerjakan selama MRP ≥ MRC: pekerja ke-${MO.L} memiliki MRP ${usd(M.MRP[MO.L - 1])} dan MRC ${usd(MO.mrc)}; pekerja ke-${MO.L + 1}, MRP ${usd(M.MRP[MO.L])} tetapi MRC ${usd(M.MRC[MO.L])}. Jadi <i>Q</i><sub>m</sub> = ${MO.L};</li>
        <li>upahnya: ${MO.L} pekerja datang dengan ${usd(MO.W)}, jadi <i>W</i><sub>m</sub> = ${usd(MO.W)}, bukan ${usd(MO.mrc)}.</li>
      </ul>
      <p>Pasar tenaga kerja kompetitif yang menghadapi penawaran yang sama akan menetap di titik MRP bertemu penawaran: ${CO.L} pekerja pada ${usd(CO.W)}. Monopsoni mempekerjakan <b>lebih sedikit pekerja</b> (${MO.L} dibanding ${CO.L}) pada <b>upah yang lebih rendah</b> (${usd(MO.W)} dibanding ${usd(CO.W)}). Pekerja ke-${MO.L} membawa ${usd(M.MRP[MO.L - 1])} dan dibayar ${usd(MO.W)}.</p>
      <p>Menggambarkannya: MRP miring ke bawah; penawaran miring ke atas; MRC dimulai dari penawaran dan naik di atasnya. Tandai <i>Q</i><sub>m</sub> di bawah MRP = MRC, lalu turun lurus ke penawaran untuk <i>W</i><sub>m</sub>. Kesalahan yang paling umum adalah membaca upah dari MRC atau MRP.</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC, upah dari penawaran",
  },
  {
    kicker: '5.4', title: "Upah minimum", sub: "dalam monopsoni, dan dalam pasar kompetitif",
    body: `
      <p class="lede">Upah minimum di atas upah monopsoni mengubah MRC monopsonis: sampai jumlah yang bersedia bekerja pada upah minimum, setiap pekerja berbiaya tepat sebesar upah minimum. Jika ditetapkan dengan baik, upah minimum menaikkan upah <b>dan</b> lapangan kerja.</p>
      <p>Dengan upah minimum ${usd(M.FLOORS[1])}, pemberi kerja dapat mempekerjakan hingga ${F1.willing} pekerja tanpa menaikkan gaji siapa pun: MRC datar di ${usd(M.FLOORS[1])} sejauh itu. Ia mempekerjakan di titik MRP bertemu dengannya: <b>${F1.L} pekerja pada ${usd(F1.W)}</b>, lebih banyak daripada ${MO.L} pada ${usd(MO.W)} tanpanya. Itulah hasil kompetitif.</p>
      <p>Jika ditetapkan terlalu tinggi, batas bawah itu memangkas pekerjaan. Pada ${usd(M.FLOORS[2])}, ${F2.willing} orang ingin bekerja tetapi MRP jatuh di bawah ${usd(M.FLOORS[2])} setelah pekerja ke-${F2.L}: ${F2.L} dipekerjakan dan ${F2.willing - F2.L} dibiarkan tanpa pekerjaan. Tidak lebih banyak yang dipekerjakan daripada tanpa batas bawah sama sekali, meskipun mereka dibayar lebih tinggi; upah minimum yang lebih tinggi lagi akan berarti lebih sedikit pekerjaan daripada yang diberikan monopsoni. Lapangan kerja terbesar ketika upah minimum berada pada upah di titik MRP bertemu penawaran, ${usd(CO.W)}.</p>
      <p>Dalam pasar tenaga kerja <b>persaingan sempurna</b> tidak ada rentang seperti itu. Upah minimum yang mengikat, di atas ekuilibrium (5.1), menaikkan jumlah tenaga kerja yang ditawarkan dan menurunkan jumlah yang diminta: lebih sedikit pekerjaan, dan surplus tenaga kerja, yaitu pengangguran.</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "Batas bawah di bawah upah",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["bergeser sebesar", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "Pasar pemetik stroberi: permintaan adalah jumlah kurva MRP para petani; penawaran adalah orang yang bersedia memetik pada setiap upah. Titik keduanya berpotongan menentukan upah yang dibayar setiap petani.", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["penawaran bergeser sebesar", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "Upah yang diterima petani: mendatar, karena petani dapat mempekerjakan sebanyak yang ia mau pada upah pasar. Ini adalah penawaran tenaga kerja bagi petani dan biaya sumber daya marjinalnya.", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "Permintaan petani akan tenaga kerja: produk penerimaan marjinal setiap pekerja, MP × P. Miring ke bawah karena produk marjinal turun.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "Petani mempekerjakan di titik MRP = MRC = W.", facts: s => [['wage', usd(side(s).W)], ["pekerja yang dipekerjakan", g(side(s).l)]] },
  lmkt: { text: "Permintaan tenaga kerja miring ke bawah: upah yang lebih tinggi harus ditutup kembali oleh MRP setiap pekerja. Penawaran miring ke atas: upah yang lebih tinggi menarik lebih banyak orang ke pekerjaan itu.", facts: () => [["upah ekuilibrium", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "Pada upah yang ditahan di atas ekuilibrium, lebih banyak orang ingin bekerja daripada yang dipekerjakan: surplus tenaga kerja (pengangguran). Di bawahnya, perusahaan kekurangan pekerja. Panah adalah tekanan pada upah.", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["tenaga kerja yang diminta", `${g(M.qD(w) * 100)}`], ["tenaga kerja yang ditawarkan", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "Upah, ditahan di luar ekuilibrium, dan titik pertemuannya dengan setiap kurva.", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "Produk total: peti yang dipetik sehari oleh setiap jumlah pekerja di ladang tetap. Naik, makin lama makin lambat.", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "Di antara setiap pasang titik: satu pekerja lagi (biru) dan peti yang ditambahkan pekerja itu (merah), produk marjinalnya. Anak tangga merah memendek: hasil marjinal yang menurun.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} peti`]) },
  tpwalker: { text: "Tenaga kerja dan output petani, satu pekerja pada satu waktu.", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["peti sehari", g(M.tpOf(x))]]; } },
  mpbars: { text: "Produk marjinal setiap pekerja, dalam peti sehari: menurun.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "Produk marjinal: peti yang ditambahkan setiap pekerja.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `Produk penerimaan marjinal: produk marjinal setiap pekerja dikali harga satu peti, $${P}. Perubahan penerimaan total dari mempekerjakannya.`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P, seperti ketika petani menjual pada harga yang tidak pernah turun.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "MRP ketika petani harus menurunkan harganya untuk menjual lebih banyak: MP × MR, di bawah MP × P.", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "Upah pasar: pekerjakan selama MRP setidaknya sama dengan ini.", facts: () => [['wage', usd(W)], ["dipekerjakan, MP × P", `${H}`], ["dipekerjakan, MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "Kurva MRP: jumlah maksimum yang bersedia dibayar petani untuk setiap pekerja, jadi kurva permintaannya akan tenaga kerja.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "Untuk setiap pekerja yang dipekerjakan, bagian MRP-nya di atas upah: apa yang ia tambahkan pada laba petani.", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["ditambahkan melampaui upah", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "Untuk setiap pekerja yang dipekerjakan, bagian MRP-nya yang dibayarkan kepadanya sebagai upah.", facts: () => [["MRC = W", "upah pasar, untuk setiap pekerja"]] },
  hghost: { text: "Pekerja yang tidak dipekerjakan: MRP mereka di bawah upah.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "Upah: dalam pasar tenaga kerja kompetitif, biaya sumber daya marjinal setiap pekerja.", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "Pekerja yang ditimbang: pekerjakan jika MRP-nya setidaknya sama dengan MRC-nya.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "Permintaan, penawaran, dan ekuilibrium sebelum pergeseran.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "Permintaan tenaga kerja: bergeser menurut harga output, produktivitas, harga input lain, dan jumlah perusahaan.", facts: shiftFacts('ld', true) },
  ldeq: { text: "Ekuilibrium baru: setelah pergeseran permintaan, upah dan lapangan kerja bergerak ke arah yang sama.", facts: shiftFacts('ld', true) },
  ls0: { text: "Permintaan, penawaran, dan ekuilibrium sebelum pergeseran.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "Penawaran tenaga kerja: bergeser menurut imigrasi, pendidikan, kondisi kerja, distribusi usia, pilihan lain, preferensi terhadap waktu luang, dan ekspektasi budaya.", facts: shiftFacts('ls', false) },
  lseq: { text: "Ekuilibrium baru: setelah pergeseran penawaran, upah dan lapangan kerja bergerak ke arah yang berlawanan.", facts: shiftFacts('ls', false) },
  costL: { text: `Produk marjinal setiap pekerja per dolar upah ($${W}). Merah: pekerja yang dipakai pada tingkat ini.`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `Produk marjinal setiap mesin per dolar sewa ($${M.RENT}). Biru: mesin yang digunakan pada tingkat ini.`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "Produk marjinal dolar terakhir, sama untuk kedua input: aturan biaya terendah.", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `MRP setiap pekerja per dolar upah ($${W}). Di atas 1, ia menghasilkan kembali lebih banyak daripada biayanya.`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `MRP setiap mesin per dolar sewa ($${M.RENT}).`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "Penerimaan dari dolar terakhir yang dibelanjakan untuk setiap input. Laba terbesar di titik nilainya 1 untuk keduanya.", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `Penawaran tenaga kerja kepada satu-satunya pemberi kerja di kota: untuk menarik L pekerja ia harus membayar $${M.SUP.a} + $${M.SUP.b}L sehari, kepada semuanya.`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "Biaya sumber daya marjinal: perubahan tagihan upah dari satu pekerja lagi. Di atas penawaran, karena setiap perekrutan menaikkan upah semua orang.", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "Upah pekerja baru, dibaca dari kurva penawaran.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["upahnya", usd(M.sW(n))]]; } },
  mraise: { text: "Kenaikan upah yang dibayarkan kepada semua orang yang sudah bekerja ketika satu orang lagi dipekerjakan. Upah ditambah kenaikan ini adalah MRC.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "MRP perusahaan (permintaannya akan tenaga kerja) dan penawaran tenaga kerja kota.", facts: () => [["MRP bertemu penawaran", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC: di atas penawaran. Monopsonis mempekerjakan di titik ia bertemu MRP.", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "Monopsoni mempekerjakan di titik MRP = MRC dan membayar upah sesuai kurva penawaran.", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["MRP pekerja terakhir", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "Hasil kompetitif dengan penawaran yang sama: di titik MRP bertemu penawaran.", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "Dari hasil kompetitif ke monopsoni: lebih sedikit pekerja dengan upah lebih rendah.", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "MRP monopsoni, penawaran tenaga kerja, dan, tanpa batas bawah, MRC.", facts: () => [["tanpa batas bawah", `${MO.L} pekerja pada ${usd(MO.W)}`]] },
  ffloor: { text: "Upah minimum. Sampai titik ia bertemu penawaran, setiap pekerja berbiaya tepat sebesar upah minimum: MRC yang baru.", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "Orang yang bersedia bekerja dengan upah minimum tetapi tidak dipekerjakan oleh pemberi kerja: MRP mereka di bawah upah minimum.", facts: () => [[`at ${usd(M.FLOORS[2])}`, `${g(F2.willing - F2.L)} tanpa pekerjaan`]] },
  fpt: { text: "Pekerjaan dan upah yang dibayar, di titik MRP bertemu MRC yang baru.", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
