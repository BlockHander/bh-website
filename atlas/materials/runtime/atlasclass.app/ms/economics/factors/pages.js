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
const hireTable = tbl(['workers', "jumlah produk", 'MP', "jumlah hasil", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "MR bagi peti-peti itu", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "upah (penawaran)", "jumlah kos", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "Bab 5", title: "Pasaran faktor", sub: "upah dan permintaan terhadap buruh",
    body: `
      <p class="lede">Firma menjual barang, tetapi mereka juga membeli: pekerja, mesin, tanah. Pembelian itu berlaku dalam <b>pasaran faktor</b>, dan harganya ialah upah, bunga dan sewa.</p>
      <p>Rajah ini ialah pasaran hipotesis bagi pemetik strawberi dan salah satu daripada ${M.FIRMS} ladang yang mengambil pekerja di dalamnya. Di sebelah kiri, permintaan dan penawaran buruh menentukan upah, ${usd(E0.W)} sehari. Di sebelah kanan ladang menerima upah itu sebagai diberi: baginya, buruh ditawarkan pada ${usd(E0.W)}, sebanyak mana pekerja yang disukainya. Ia mengambil pekerja sehingga pekerja seterusnya akan membawa masuk kurang daripada upah: ${H} pekerja. Apabila lebih ramai orang mahukan kerja ladang, penawaran pasaran beralih ke kanan, upah jatuh, dan ladang mengambil lebih ramai.</p>
      <p>Sepasang graf itulah bab ini. Seorang pekerja bernilai <b>hasil produk sut</b>nya: output tambahan yang dibuatnya, didarab dengan harga jualannya. Firma mengambil pekerja sehingga itu sama dengan kos pekerja itu, iaitu <b>kos sumber sut</b>. Dalam pasaran buruh yang bersaing, kos itu ialah upah; apabila satu firma menjadi satu-satunya majikan, iaitu <b>monopsoni</b>, kos itu lebih daripada upah, dan firma mengambil lebih sedikit pekerja serta membayar mereka kurang.</p>
      <p>Ini ialah Unit 5 AP Microeconomics, 10–13% daripada bahagian aneka pilihan. Ia berjalan atas lengkung kos dan pemikiran sut Unit 3, dengan satu perubahan: firma kini menjadi pembeli.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "Pasaran menetapkan upah; ladang menerimanya",
  },
  {
    kicker: '5.1', title: "Pasaran faktor", sub: "permintaan terbitan, dan siapa membayar siapa",
    body: `
      <p class="lede">Dalam pasaran faktor, peranan pasaran produk terbalik: <b>isi rumah menjual</b> faktor pengeluaran dan <b>firma membelinya</b>.</p>
      <p>Setiap faktor memperoleh harganya sendiri: <b>buruh</b> dibayar <b>upah</b>, <b>modal</b> <b>bunga</b>, dan <b>tanah</b> <b>sewa</b>. Harga itu ialah isyarat. Upah tinggi bagi jururawat memberitahu pelajar supaya berlatih sebagai jururawat; sewa tinggi memberitahu pemilik tanah supaya menggunakan tanah untuk kegunaan itu.</p>
      <p>Firma mahukan pekerja bukan kerana dirinya tetapi kerana apa yang dibuatnya. Permintaannya terhadap buruh ialah <b>permintaan terbitan</b>: diterbitkan daripada permintaan terhadap produknya. Tiada siapa mahukan pemetik strawberi melainkan orang mahukan strawberi. Keputusan firma untuk mengambil pekerja bergantung pada tiga perkara: betapa produktifnya pekerja itu, harga apa yang dibuatnya, dan kosnya.</p>
      <p>Seperti dalam mana-mana pasaran, dengan faktor lain tetap:</p>
      <ul>
        <li>kuantiti buruh yang <b>diminta</b> jatuh apabila upah naik: setiap pekerja kini mesti memperoleh lebih banyak untuk firma supaya berbaloi diambil;</li>
        <li>kuantiti buruh yang <b>ditawarkan</b> meningkat dengan upah: upah yang lebih tinggi menarik orang daripada pekerjaan lain dan daripada masa lapang.</li>
      </ul>
      <p>Rajah ini menahan upah daripada keseimbangannya, ${usd(E0.W)}. Di atasnya, lebih ramai orang mahukan kerja berbanding yang hendak diambil ladang: lebihan buruh, iaitu pengangguran. Di bawahnya, ladang kekurangan pekerja. Dalam kedua-dua keadaan, jurang itu menolak upah kembali.</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "Buruh yang diminta dan ditawarkan",
  },
  {
    kicker: '5.1', title: "Jumlah produk dan produk sut", sub: "apa yang ditambah setiap pekerja",
    body: `
      <p class="lede"><b>Produk sut buruh</b> (MP) ialah perubahan dalam jumlah produk akibat mengambil seorang lagi pekerja, dengan setiap input lain tetap.</p>
      <p>Ladang itu mempunyai padang dan peralatan yang tetap. Jadual pengambilannya:</p>
      ${hireTable}
      <p>Pekerja pertama memetik ${M.MP[0]} peti sehari. Yang kedua menambah ${M.MP[1]}: jumlah produk naik daripada ${M.TP[1]} kepada ${M.TP[2]}. Setiap pekerja selepas itu menambah kurang, ${M.MP.join(', ')}. Itulah <b>pulangan sut yang menurun</b> (Unit 3): dengan padang yang tetap, setiap pemetik baharu mempunyai kurang ruang dan kurang tanaman untuk dikerjakan.</p>
      <p>Rajah ini menyusuri jumlah produk seorang pekerja pada satu masa. Biru: seorang pekerja lagi. Merah: peti yang ditambah pekerja itu, setiap langkah lebih pendek daripada yang sebelumnya. Di sebelah kanan langkah-langkah itu berdiri sebagai palang: produk sut jatuh, dan kejatuhan itulah yang akan menjadikan permintaan terhadap buruh menurun.</p>
      <p>Dua lajur terakhir meletakkan harga padanya, subjek halaman seterusnya.</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "Setiap pekerja menambah kurang",
  },
  {
    kicker: '5.1', title: "Hasil produk sut", sub: "MRP = MP × P",
    body: `
      <p class="lede"><b>Hasil produk sut</b> (MRP) seorang pekerja ialah perubahan dalam jumlah hasil akibat mengambilnya: MRP = ΔTR ÷ ΔL. Ia sama dengan produk sutnya didarab hasil sut, MRP = MP × MR.</p>
      <p>Ladang itu menjual dalam pasaran persaingan sempurna, pada ${usd(P)} sepeti walau berapa banyak yang dijualnya, jadi hasil sutnya ialah harga, dan MRP = MP × P. (Ini juga dipanggil <b>nilai produk sut</b>, VMP<sub>L</sub> = MP<sub>L</sub> × P.)</p>
      <p>Pekerja kedua menambah ${M.MP[1]} peti: ${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}. Daripada jadual, jumlah hasil naik daripada ${usd(M.TR[1])} kepada ${usd(M.TR[2])}: ${usd(M.MRP[1])} yang sama. MRP setiap pekerja: ${M.MRP.map(v => usd(v)).join(', ')}.</p>
      <p>Rajah ini menukar palang biru produk sut (peti) kepada palang merah MRP (dolar) dengan mendarab dengan harga. Bentuk sama, unit baharu: MRP jatuh kerana MP jatuh.</p>
      <p>Lengkung MRP ialah <b>lengkung permintaan firma terhadap buruh</b>: ia menyatakan berapa nilai setiap pekerja kepada firma, jadi berapa ramai yang akan diambilnya pada setiap upah. Harga strawberi yang lebih tinggi, atau pekerja yang lebih produktif, menaikkan setiap palang.</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MP didarab harga",
  },
  {
    kicker: '5.1', title: "Kos sumber sut", sub: "kos seorang pekerja lagi",
    body: `
      <p class="lede"><b>Kos sumber sut</b> (MRC, juga dipanggil kos faktor sut, MFC) ialah perubahan dalam jumlah kos akibat mengambil satu unit faktor lagi: MRC = ΔTC ÷ ΔL.</p>
      <p>Ladang itu ialah salah satu daripada ${M.FIRMS} yang mengambil pemetik. Ia terlalu kecil untuk menggerakkan upah: ia boleh mengambil seorang pekerja atau tujuh orang pada ${usd(W)} sehari. Jadi setiap pekerja menambah tepat ${usd(W)} pada kosnya: MRC = <i>W</i>.</p>
      <p>Bandingkan, seorang pekerja pada satu masa. Rajah ini menunjuk kepada setiap pekerja secara bergilir:</p>
      <ul>
        <li>pekerja 1: MRP ${usd(M.MRP[0])}, MRC ${usd(W)}. Dia menambah ${usd(M.MRP[0] - W)} kepada keuntungan: ambil;</li>
        <li>pekerja ${H}: MRP ${usd(M.MRP[H - 1])} = MRC. Mengambilnya tidak mengubah keuntungan; mengikut konvensyen firma mengambilnya, pekerja terakhir di mana MRP ≥ MRC;</li>
        <li>pekerja ${H + 1}: MRP ${usd(M.MRP[H])} &lt; ${usd(W)}. Dia akan merugikan ladang ${usd(W - M.MRP[H])}: berhenti.</li>
      </ul>
      <p>Setiap palang yang diambil terbahagi dua. Biru, sehingga upah: apa yang dibayar kepada pekerja. Merah, di atasnya: apa yang ditambahnya kepada keuntungan melebihi upahnya, ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = ${usd(M.GAIN)} sehari kesemuanya.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "MRP berbanding MRC, pekerja demi pekerja",
  },
  {
    kicker: '5.2', title: "Anjakan permintaan buruh", sub: "harga output dan produktiviti",
    body: `
      <p class="lede">Perubahan dalam upah menggerakkan firma <b>di sepanjang</b> lengkung permintaan buruhnya. Perubahan dalam apa-apa yang mengubah MRP pada setiap upah <b>menganjakkannya</b>.</p>
      <p>MRP = MP × P, jadi permintaan terhadap buruh beranjak apabila salah satu bahagian berubah:</p>
      <ul>
        <li><b>Harga output.</b> Permintaan terhadap buruh diterbitkan daripada permintaan terhadap produk. Jika strawberi dijual lebih mahal, MRP setiap pemetik naik: permintaan terhadap pemetik beralih ke kanan. Jika dijual lebih murah, ia beralih ke kiri.</li>
        <li><b>Produktiviti.</b> Alat yang lebih baik, lebih banyak modal untuk bekerja, lebih banyak latihan: setiap pekerja mengeluarkan lebih banyak, jadi MP dan MRP naik dan permintaan beralih ke kanan.</li>
        <li><b>Harga input lain.</b> Jika mesin yang menggantikan pemetik menjadi lebih murah, ladang menggunakan lebih banyak mesin dan kurang pemetik (pengganti). Jika mesin yang digunakan pemetik untuk bekerja menjadi lebih murah, ladang menggunakan lebih banyak kedua-duanya (pelengkap).</li>
        <li><b>Bilangan firma</b> yang mengambil pekerja dalam pasaran.</li>
      </ul>
      <p>Dalam rajah, permintaan menggerakkan ${M.SH * 100} pekerja pada setiap upah. Ke kanan: upah naik kepada ${usd(SE.dUp.W)} dan guna tenaga kepada ${SE.dUp.L * 100}. Ke kiri: upah jatuh kepada ${usd(SE.dDown.W)} dan guna tenaga kepada ${SE.dDown.L * 100}. Apabila permintaan beralih, upah dan guna tenaga bergerak ke arah yang <b>sama</b>.</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "Permintaan terhadap buruh beranjak",
  },
  {
    kicker: '5.2', title: "Anjakan penawaran buruh", sub: "siapa yang mahukan kerja ini",
    body: `
      <p class="lede">Penawaran buruh <b>beranjak</b> apabila bilangan orang yang bersedia melakukan sesuatu pekerjaan pada setiap upah berubah. Penentunya:</p>
      <ul>
        <li><b>Imigresen</b> dan saiz penduduk usia bekerja; <b>taburan umurnya</b> (gelombang persaraan menganjakkan penawaran ke kiri).</li>
        <li><b>Pendidikan dan latihan</b>: lebih ramai jururawat dilatih menganjakkan penawaran jururawat ke kanan.</li>
        <li><b>Keadaan kerja</b>: pekerjaan yang lebih selamat atau lebih menyenangkan menarik lebih ramai orang pada upah yang sama.</li>
        <li><b>Pilihan alternatif</b>: jika upah dalam pekerjaan lain yang boleh dilakukan pekerja naik, penawaran kepada yang ini beralih ke kiri.</li>
        <li><b>Keutamaan terhadap masa lapang</b>, dan <b>jangkaan budaya</b> tentang siapa yang bekerja dan apa kerjanya.</li>
      </ul>
      <p>Dalam rajah, penawaran menggerakkan ${M.SH * 100} pekerja pada setiap upah. Ke kanan, seperti apabila lebih ramai orang mahukan kerja ladang: upah jatuh kepada ${usd(SE.sUp.W)} dan guna tenaga naik kepada ${SE.sUp.L * 100}. Ke kiri: upah naik kepada ${usd(SE.sDown.W)} dan guna tenaga jatuh kepada ${SE.sDown.L * 100}. Apabila penawaran beralih, upah dan guna tenaga bergerak ke arah yang <b>bertentangan</b>.</p>
      <p>Perubahan dalam upah itu sendiri tidak melakukan kedua-duanya: ia pergerakan di sepanjang penawaran, perubahan dalam kuantiti buruh yang ditawarkan.</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "Penawaran buruh beranjak",
  },
  {
    kicker: '5.3', title: "Pasaran buruh persaingan sempurna", sub: "pasaran menetapkan upah; firma menerimanya",
    body: `
      <p class="lede">Dalam <b>pasaran buruh persaingan sempurna</b>, banyak firma mengambil jenis pekerja yang sama dan ramai pekerja menawarkannya. Tiada satu firma pun yang dapat menggerakkan upah: setiap satu ialah <b>penerima upah</b>.</p>
      <p>Peperiksaan AP melukisnya sebagai dua graf bersebelahan. Di sebelah kiri, pasaran: permintaan menurun <i>D</i><sub>L</sub>, penawaran menaik <i>S</i><sub>L</sub>, bersilang pada upah <i>W</i>* = ${usd(E0.W)} dan ${E0.L * 100} pekerja. Di sebelah kanan, satu firma: pada upah itu ia boleh mengambil sebanyak yang dikehendakinya, jadi penawaran buruh kepada firma ialah <b>mendatar</b> pada <i>W</i>*, dan ia juga MRC firma. Labelnya ialah <i>S</i> = MRC = <i>W</i>.</p>
      <p>Firma mengambil pekerja di mana permintaannya, MRP, bertemu garis itu: <b>MRP = MRC = <i>W</i></b>. Itu ${H} pekerja; ${M.FIRMS} ladang bersama mengambil ${M.FIRMS * H}, kuantiti pasaran.</p>
      <p>Dalam rajah, penawaran pasaran beralih ke kanan: upah jatuh kepada ${usd(SE.sUp.W)}, garis merah ladang turun bersamanya, dan ladang mengambil ${M.lOf(SE.sUp.W)}. Beralih ke kiri, upah naik kepada ${usd(SE.sDown.W)} dan ia mengambil ${M.lOf(SE.sDown.W)}. Pasaran mengubah upah; firma mengubah berapa ramai yang diambilnya.</p>
      <p>Firma boleh menerima upah dalam pasaran buruhnya walaupun ia menetapkan harganya dalam pasaran outputnya: monopoli tempatan masih boleh mengambil juruwang pada upah semasa.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "Pasaran dan firma bersebelahan",
  },
  {
    kicker: '5.3', title: "Berapa ramai hendak diambil", sub: "MRP ialah permintaan firma terhadap buruh",
    body: `
      <p class="lede">Firma dalam pasaran buruh persaingan sempurna mengambil pekerja selagi hasil produk sut buruh sekurang-kurangnya sama dengan upah pasaran, dan berhenti di mana MRP = <i>W</i>.</p>
      <p>Rajah ini mengubah upah dan membiarkan ladang memilih:</p>
      ${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["pekerja diambil", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
      <p>Pada setiap upah, ladang mengambil menuruni palang MRP-nya sehingga yang terakhir pada atau di atas upah. Jadi bilangan yang diambil pada setiap upah dibaca daripada lengkung MRP: <b>MRP ialah lengkung permintaan firma terhadap buruh</b>, dan ia menurun kerana produk sut jatuh.</p>
      <p>Mengambil seorang pekerja lebih sedikit daripada ini melepaskan seorang pekerja yang MRP-nya melebihi upah: keuntungan hilang. Mengambil seorang lagi menambah pekerja yang MRP-nya di bawahnya: keuntungan hilang sekali lagi. Peraturan memaksimumkan keuntungan dalam pasaran faktor ialah peraturan sut yang sama seperti MR = MC dalam pasaran produk (Unit 3), dilihat dari sisi input.</p>
      <p>Dalam peperiksaan: cari pekerja terakhir yang MRP-nya sekurang-kurangnya sama dengan upah. Bagi upah ${usd(W)}, itu pekerja ${H}, yang MRP-nya ${usd(M.MRP[H - 1])}; MRP pekerja ${H + 1} ialah ${usd(M.MRP[H])}.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "Upah jatuh; ladang mengambil lebih ramai",
  },
  {
    kicker: '5.3', title: "Apabila firma menetapkan harganya", sub: "MRP = MP × MR",
    body: `
      <p class="lede">Jika firma mesti menurunkan harganya untuk menjual lebih banyak, hasil sutnya di bawah harganya, dan MRP-nya ialah MP × MR: lebih rendah, dan jatuh lebih pantas, daripada MP × P.</p>
      <p>Andaikan (secara hipotesis) ladang itu satu-satunya penjual jenis beri itu, dan terpaksa menurunkan harga untuk menjual lebih banyak peti. Pekerjanya akan memetik sebanyak yang sama, tetapi setiap peti tambahan membawa masuk kurang:</p>
      ${mrTable}
      <p>Palang merah ialah MP × MR; bayang kelabu, MP × P daripada sebelumnya. Pada upah pasaran ${usd(W)} ladang kini hanya mengambil ${M.HIRE_MR} pekerja (MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}) dan bukan ${H}. Harga yang diperolehnya pada semua yang dijualnya jatuh apabila ia mengambil lebih ramai, daripada ${usd(M.TR_MR[1] / M.TP[1])} kepada ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])} sepeti pada ${M.HIRE_MR} pekerja.</p>
      <p>Peraturannya tidak berubah: ambil di mana MRP = MRC. Cuma MRP dikira dengan MR. Firma ini masih penerima upah: ia bersaing tidak sempurna dalam pasaran <b>outputnya</b> dan bersaing sempurna dalam pasaran <b>buruhnya</b>, dan kedua-duanya soalan yang berasingan.</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MP didarab MR",
  },
  {
    kicker: '5.3', title: "Gabungan kos terendah", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">Untuk mengeluarkan pada kos terendah, firma menggunakan input supaya dolar terakhir yang dibelanjakan pada setiap satu membawa produk sut yang sama: MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>.</p>
      <p>Kini ladang juga boleh menyewa mesin memetik, pada <i>r</i> = ${usd(M.RENT)} sehari. Produk sut setiap input, dan produk sutnya bagi setiap dolar (seperti disenaraikan jadual AP, masing-masing berasingan):</p>
      ${costTable}
      <p>Mengapa sama? Andaikan MP<sub>L</sub>/<i>W</i> ialah ${g(M.perL[0])} dan MP<sub>K</sub>/<i>r</i> ${g(M.perK[2])}. Satu dolar yang dialihkan daripada mesin kepada pekerja akan memperoleh lebih banyak peti daripada yang hilang: output sama, kos lebih rendah. Hanya apabila dolar terakhir pada setiap satu membeli output yang sama barulah tiada apa-apa lagi untuk diperoleh dengan bertukar.</p>
      <p>Rajah ini menurunkan satu aras merentas kedua-dua input, dan menggunakan setiap satu sehingga aras itu. Pada ${g(M.COST_STOPS[0])} peti sedolar: ${M.useAt(M.perL, M.COST_STOPS[0])} pekerja dan ${M.useAt(M.perK, M.COST_STOPS[0])} mesin. Pada ${g(M.COST_STOPS[1])}: ${M.useAt(M.perL, M.COST_STOPS[1])} dan ${M.useAt(M.perK, M.COST_STOPS[1])}. Pada ${g(M.COST_STOPS[2])}: ${M.useAt(M.perL, M.COST_STOPS[2])} dan ${M.useAt(M.perK, M.COST_STOPS[2])}. Masing-masing ialah cara berkos terendah untuk mengeluarkan outputnya. Yang mana satu terbaik bergantung pada harga peti: halaman seterusnya.</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "Dolar terakhir pada setiap input",
  },
  {
    kicker: '5.3', title: "Gabungan yang memaksimumkan keuntungan", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">Untuk memaksimumkan keuntungan, firma menggunakan setiap input sehingga MRP-nya sama dengan harganya: MRP<sub>L</sub> = <i>W</i> dan MRP<sub>K</sub> = <i>r</i>. Setelah dibahagi, MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1.</p>
      <p>Darabkan setiap produk sut dengan harga satu peti, ${usd(P)}:</p>
      ${profitTable}
      <p>Nisbah di atas 1 bermakna dolar terakhir yang dibelanjakan pada input itu membawa kembali lebih daripada satu dolar: gunakan lebih banyak. Di bawah 1, kurang. Ladang berhenti pada 1 untuk kedua-duanya: <b>${B.L} pekerja</b> (MRP ${usd(M.MRP[B.L - 1])} = upah) dan <b>${B.K} mesin</b> (MRP ${usd(M.MRPK[B.K - 1])} = sewa).</p>
      <p>Setiap gabungan yang memaksimumkan keuntungan berkos terendah: pada ${B.L} pekerja dan ${B.K} mesin, MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])} dan MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}. Tetapi bukan setiap gabungan berkos terendah memaksimumkan keuntungan. Pada ${M.useAt(M.perL, M.COST_STOPS[0])} pekerja dan ${M.useAt(M.perK, M.COST_STOPS[0])} mesin nisbahnya sama, pada ${g(M.PROFIT_STOPS[0])}: setiap input masih memulangkan lebih daripada kosnya, jadi ladang patut berkembang.</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "Setiap input kepada nisbah 1",
  },
  {
    kicker: '5.4', title: "Monopsoni", sub: "satu pembeli buruh",
    body: `
      <p class="lede"><b>Monopsoni</b> ialah pasaran dengan seorang pembeli sahaja: di sini, satu-satunya majikan di sebuah bandar. Ia menghadapi seluruh penawaran buruh yang menaik, jadi untuk mengambil seorang pekerja lagi ia mesti menaikkan upah, untuk semua orang.</p>
      <p>Penawaran buruh bandar itu, hipotesis: untuk menarik <i>L</i> pekerja majikan mesti membayar ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i> sehari, kepada kesemuanya.</p>
      ${monoTable}
      <p>Pekerja keempat memerlukan ${usd(M.sW(4))}, dan tiga orang yang sedia ada mesti dinaikkan daripada ${usd(M.sW(3))} kepada ${usd(M.sW(4))} juga. Jumlah kos naik daripada ${usd(M.TC[3])} kepada ${usd(M.TC[4])}: MRC pekerja keempat ialah ${usd(M.MRC[3])}, upahnya ditambah 3 × ${usd(M.SUP.b)} kenaikan.</p>
      <p>Rajah ini membina setiap palang dengan cara itu: biru, upah pekerja baharu daripada lengkung penawaran; merah di atasnya, kenaikan untuk orang lain. Hujung atasnya menjejak <b>lengkung MRC</b>, yang terletak <b>di atas</b> lengkung penawaran dan meningkat dua kali lebih pantas. Bagi monopsoni, kos sumber sut seorang pekerja lebih besar daripada upahnya.</p>
      <p>(Bagi pekerja pertama keduanya sama: tiada orang lain untuk dinaikkan.)</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "Upah, ditambah kenaikan semua orang",
  },
  {
    kicker: '5.4', title: "Lebih sedikit pekerja, upah lebih rendah", sub: "hasil monopsoni",
    body: `
      <p class="lede">Monopsonis mengambil pekerja di mana <b>MRP = MRC</b>, kemudian membayar upah terendah yang menarik bilangan pekerja itu, dibaca ke bawah pada <b>lengkung penawaran</b>.</p>
      <p>Daripada jadual pada halaman lepas (MRP ialah milik ladang daripada sebelumnya):</p>
      <ul>
        <li>ambil selagi MRP ≥ MRC: pekerja ${MO.L} mempunyai MRP ${usd(M.MRP[MO.L - 1])} dan MRC ${usd(MO.mrc)}; pekerja ${MO.L + 1}, MRP ${usd(M.MRP[MO.L])} tetapi MRC ${usd(M.MRC[MO.L])}. Jadi <i>Q</i><sub>m</sub> = ${MO.L};</li>
        <li>upahnya: ${MO.L} pekerja datang untuk ${usd(MO.W)}, jadi <i>W</i><sub>m</sub> = ${usd(MO.W)}, bukan ${usd(MO.mrc)}.</li>
      </ul>
      <p>Pasaran buruh yang bersaing dengan penawaran yang sama akan mantap di mana MRP bertemu penawaran: ${CO.L} pekerja pada ${usd(CO.W)}. Monopsoni mengambil <b>lebih sedikit pekerja</b> (${MO.L} berbanding ${CO.L}) pada <b>upah lebih rendah</b> (${usd(MO.W)} berbanding ${usd(CO.W)}). Pekerja ke-${MO.L} membawa masuk ${usd(M.MRP[MO.L - 1])} dan dibayar ${usd(MO.W)}.</p>
      <p>Melukisnya: MRP menurun; penawaran menaik; MRC bermula dengan penawaran dan naik di atasnya. Tandakan <i>Q</i><sub>m</sub> di bawah MRP = MRC, kemudian turun terus ke penawaran untuk <i>W</i><sub>m</sub>. Kesilapan yang paling biasa ialah membaca upah daripada MRC atau MRP.</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC, upah daripada penawaran",
  },
  {
    kicker: '5.4', title: "Gaji minimum", sub: "dalam monopsoni, dan dalam pasaran bersaing",
    body: `
      <p class="lede">Gaji minimum di atas upah monopsoni mengubah MRC monopsonis: sehingga bilangan yang bersedia bekerja pada gaji minimum, setiap pekerja hanya berkos gaji minimum. Jika ditetapkan dengan baik, ia menaikkan upah <b>dan</b> guna tenaga.</p>
      <p>Dengan gaji minimum ${usd(M.FLOORS[1])}, majikan boleh mengambil sehingga ${F1.willing} pekerja tanpa menaikkan gaji sesiapa: MRC mendatar pada ${usd(M.FLOORS[1])} setakat itu. Ia mengambil di mana MRP bertemu dengannya: <b>${F1.L} pekerja pada ${usd(F1.W)}</b>, lebih daripada ${MO.L} pada ${usd(MO.W)} tanpanya. Itulah hasil persaingan.</p>
      <p>Jika ditetapkan terlalu tinggi, paras bawah itu mengurangkan pekerjaan. Pada ${usd(M.FLOORS[2])}, ${F2.willing} orang mahu bekerja tetapi MRP jatuh di bawah ${usd(M.FLOORS[2])} selepas pekerja ${F2.L}: ${F2.L} diambil dan ${F2.willing - F2.L} ditinggalkan tanpa pekerjaan. Tiada lebih ramai diambil berbanding tanpa paras bawah langsung, walaupun mereka dibayar lebih; gaji minimum yang lebih tinggi lagi bermakna lebih sedikit pekerjaan berbanding yang diberikan monopsoni. Guna tenaga paling besar dengan gaji minimum pada upah di mana MRP bertemu penawaran, ${usd(CO.W)}.</p>
      <p>Dalam pasaran buruh <b>persaingan sempurna</b> tiada julat sedemikian. Gaji minimum yang mengikat, di atas keseimbangan (5.1), menaikkan kuantiti buruh yang ditawarkan dan menurunkan kuantiti yang diminta: lebih sedikit pekerjaan, dan lebihan buruh, iaitu pengangguran.</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "Paras bawah bagi upah",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["dianjak sebanyak", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "Pasaran bagi pemetik strawberi: permintaan ialah jumlah lengkung MRP semua ladang; penawaran ialah orang yang bersedia memetik pada setiap upah. Di mana keduanya bersilang menentukan upah yang dibayar setiap ladang.", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["penawaran dianjakkan sebanyak", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "Upah yang diterima ladang: mendatar, kerana ladang boleh mengambil sebanyak yang dikehendakinya pada upah pasaran. Ia ialah penawaran buruh kepada ladang dan kos sumber sutnya.", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "Permintaan ladang terhadap buruh: hasil produk sut setiap pekerja, MP × P. Ia menurun kerana produk sut jatuh.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "Ladang mengambil di mana MRP = MRC = W.", facts: s => [['wage', usd(side(s).W)], ["pekerja diambil", g(side(s).l)]] },
  lmkt: { text: "Permintaan terhadap buruh menurun: upah yang lebih tinggi mesti diperoleh balik oleh MRP setiap pekerja. Penawaran menaik: upah yang lebih tinggi menarik lebih ramai orang kepada kerja itu.", facts: () => [["upah keseimbangan", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "Pada upah yang ditahan di atas keseimbangan, lebih ramai mahu bekerja berbanding yang diambil: lebihan buruh (pengangguran). Di bawahnya, firma kekurangan pekerja. Anak panah ialah tekanan pada upah.", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["buruh yang diminta", `${g(M.qD(w) * 100)}`], ["buruh yang ditawarkan", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "Upah, ditahan daripada keseimbangan, dan di mana ia bertemu setiap lengkung.", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "Jumlah produk: peti sehari yang dipetik oleh setiap bilangan pekerja pada padang yang tetap. Ia meningkat, semakin perlahan.", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "Antara setiap pasangan titik: seorang pekerja lagi (biru) dan peti yang ditambah pekerja itu (merah), produk sutnya. Langkah merah memendek: pulangan sut yang menurun.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} peti`]) },
  tpwalker: { text: "Tenaga kerja ladang dan outputnya, seorang pekerja pada satu masa.", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["peti sehari", g(M.tpOf(x))]]; } },
  mpbars: { text: "Produk sut setiap pekerja, dalam peti sehari: menurun.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "Produk sut: peti yang ditambah setiap pekerja.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `Hasil produk sut: produk sut setiap pekerja didarab harga satu peti, $${P}. Perubahan dalam jumlah hasil akibat mengambilnya.`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P, seperti apabila ladang menjual pada harga yang tidak pernah jatuh.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "MRP apabila ladang mesti menurunkan harganya untuk menjual lebih banyak: MP × MR, di bawah MP × P.", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "Upah pasaran: ambil selagi MRP sekurang-kurangnya sebesar ini.", facts: () => [['wage', usd(W)], ["diambil, MP × P", `${H}`], ["diambil, MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "Lengkung MRP: jumlah paling banyak yang sanggup dibayar ladang kepada setiap pekerja, jadi lengkung permintaannya terhadap buruh.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "Bagi setiap pekerja yang diambil, bahagian MRP-nya di atas upah: apa yang ditambahnya kepada keuntungan ladang.", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["ditambah melebihi upah", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "Bagi setiap pekerja yang diambil, bahagian MRP-nya yang dibayar kepadanya sebagai upah.", facts: () => [["MRC = W", "upah pasaran, bagi setiap pekerja"]] },
  hghost: { text: "Pekerja yang tidak diambil: MRP mereka di bawah upah.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "Upah: dalam pasaran buruh yang bersaing, kos sumber sut setiap pekerja.", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "Pekerja yang sedang ditimbang: ambil dia jika MRP-nya sekurang-kurangnya sama dengan MRC-nya.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "Permintaan, penawaran dan keseimbangan sebelum anjakan.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "Permintaan terhadap buruh: beranjak dengan harga output, produktiviti, harga input lain dan bilangan firma.", facts: shiftFacts('ld', true) },
  ldeq: { text: "Keseimbangan baharu: selepas anjakan permintaan, upah dan guna tenaga bergerak ke arah yang sama.", facts: shiftFacts('ld', true) },
  ls0: { text: "Permintaan, penawaran dan keseimbangan sebelum anjakan.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "Penawaran buruh: beranjak dengan imigresen, pendidikan, keadaan kerja, taburan umur, pilihan lain, keutamaan terhadap masa lapang dan jangkaan budaya.", facts: shiftFacts('ls', false) },
  lseq: { text: "Keseimbangan baharu: selepas anjakan penawaran, upah dan guna tenaga bergerak ke arah yang bertentangan.", facts: shiftFacts('ls', false) },
  costL: { text: `Produk sut setiap pekerja bagi setiap dolar upah ($${W}). Merah: pekerja yang digunakan pada aras ini.`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `Produk sut setiap mesin bagi setiap dolar sewa ($${M.RENT}). Biru: mesin yang digunakan pada aras ini.`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "Produk sut dolar terakhir, sama bagi kedua-dua input: peraturan kos terendah.", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `MRP setiap pekerja bagi setiap dolar upah ($${W}). Di atas 1, dia memperoleh balik lebih daripada kosnya.`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `MRP setiap mesin bagi setiap dolar sewa ($${M.RENT}).`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "Hasil daripada dolar terakhir yang dibelanjakan pada setiap input. Keuntungan paling besar di mana ia 1 bagi kedua-duanya.", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `Penawaran buruh kepada satu-satunya majikan bandar: untuk menarik L pekerja ia mesti membayar $${M.SUP.a} + $${M.SUP.b}L sehari, kepada kesemuanya.`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "Kos sumber sut: perubahan dalam bil upah akibat seorang pekerja lagi. Di atas penawaran, kerana setiap pengambilan menaikkan upah semua orang.", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "Upah pekerja baharu, dibaca daripada lengkung penawaran.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["upahnya", usd(M.sW(n))]]; } },
  mraise: { text: "Kenaikan yang dibayar kepada semua yang sudah bekerja apabila seorang lagi diambil. Upah ditambah ini ialah MRC.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "MRP ladang (permintaannya terhadap buruh) dan penawaran buruh bandar.", facts: () => [["MRP bertemu penawaran", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC: di atas penawaran. Monopsonis mengambil di mana ia bertemu MRP.", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "Monopsoni mengambil di mana MRP = MRC dan membayar upah daripada penawaran.", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["MRP yang terakhir", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "Hasil persaingan dengan penawaran yang sama: di mana MRP bertemu penawaran.", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "Daripada hasil persaingan kepada monopsoni: lebih sedikit pekerja pada upah yang lebih rendah.", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "MRP monopsoni, penawaran buruh dan, tanpa paras bawah, MRC.", facts: () => [["tiada paras bawah", `${MO.L} pekerja pada ${usd(MO.W)}`]] },
  ffloor: { text: "Gaji minimum. Sehingga di mana ia bertemu penawaran, setiap pekerja hanya berkos gaji minimum: MRC baharu.", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "Orang yang bersedia bekerja pada gaji minimum yang tidak akan diambil majikan: MRP bagi mereka di bawah gaji minimum.", facts: () => [[`at ${usd(M.FLOORS[2])}`, `${g(F2.willing - F2.L)} tanpa pekerjaan`]] },
  fpt: { text: "Guna tenaga dan upah yang dibayar, di mana MRP bertemu MRC baharu.", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
