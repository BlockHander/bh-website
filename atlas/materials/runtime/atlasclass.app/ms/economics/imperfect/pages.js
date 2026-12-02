// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => `${+x.toFixed(2)}`;                   // a number as short as it can be: 0.5, 2, 7.17
const usd = v => `$${v.toFixed(2)}`;
const k = v => `$${g(v)} ribu`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const T = M.TABLE.slice(3, 10);
const mrTable = tbl(["<i>Q</i> (ribu)", ...T.map(r => r.Q)], [["<i>P</i> ($)", ...T.map(r => r.P)], ["TR ($ ribu)", ...T.map(r => r.TR)], ['MR', ...T.map(r => r.MR)]]);
const S5 = M.step(5);
const structTable = tbl(['', 'firms', 'product', 'entry', "keuntungan jangka panjang"], [
  ["persaingan sempurna", 'many', 'identical', 'free', 'zero'], ["persaingan monopolistik", 'many', 'differentiated', 'easy', 'zero'],
  ['oligopoly', "beberapa", "serupa atau dibezakan", "halangan tinggi", "boleh kekal"], ['monopoly', 'one', "tiada pengganti rapat", 'blocked', "boleh kekal"]]);
const welTable = tbl(["$ ribu", 'competitive', 'monopoly'], [
  ["<i>Q</i>, <i>P</i>", `${M.QC}, ${usd(M.PC)}`, `${M.QM}, ${usd(M.PM)}`], ["lebihan pengguna", g(M.CS_C), g(M.CS_M)], ["lebihan pengeluar", g(M.PS_C), g(M.PS_M)],
  ["kerugian mati", 0, g(M.DWL)], ["jumlah lebihan", g(M.TS), g(M.CS_M + M.PS_M)]]);
const [NU, NF, NO] = M.NSTOPS;
const natTable = tbl(['', "<i>Q</i>", "<i>P</i>", 'ATC', "keuntungan ($ ribu)"], M.NSTOPS.map(s => [s.name, g(s.Q), usd(s.P), usd(s.ATC), g(s.profit).replace('-', '−')]));
const pdTable = tbl(["$ ribu", "satu harga", "diskriminasi sempurna"], [
  ["<i>Q</i>", M.QM, M.QC], ["lebihan pengguna", g(M.CS_M), 0], ["kerugian mati", g(M.DWL), 0], ['profit', g(M.PROFIT), g(M.PROFIT_PD)]]);
const SR = M.SR, LR = M.LR, L = M.SRL;
const P = M.PAY, OS = M.OSTOPS;
const pay = (a, b) => `${P[a][b][0]}, ${P[a][b][1]}`;
const gameTable = tbl(['', "B bersekongkol", "B menipu"], [["<b>A bersekongkol</b>", pay(0, 0), pay(0, 1)], ["<b>A menipu</b>", pay(1, 0), pay(1, 1)]]);
const [N0, N1] = M.NEED;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Persaingan tidak sempurna", sub: "monopoli, oligopoli dan permainan",
    body: `
      <p class="lede">Kebanyakan firma bukan penerima harga. Firma yang boleh menetapkan harganya menjual kurang, mengenakan lebih, dan meninggalkan jurang antara apa yang sanggup dibayar pembeli dengan kos unit terakhir.</p>
      <p>Rajah ini ialah ubat hipotesis di bawah paten. Pasaran bersaing akan menjual di mana harga sama dengan kos sut: ${M.QC} ribu dos pada ${usd(M.PC)}. Satu-satunya firma yang dibenarkan menjualnya memilih ${M.QM} ribu dos pada ${usd(M.PM)}. Pembeli kehilangan lebihan, firma memperoleh sebahagiannya, dan segi tiga merah, bernilai ${k(M.DWL)} sebulan, tidak pergi kepada sesiapa: dos yang dinilai pembeli melebihi kosnya, tidak pernah dikeluarkan.</p>
      <p>Segi tiga itu ialah tema bab ini. Setiap struktur pasaran di sini, <b>monopoli</b>, <b>persaingan monopolistik</b> dan <b>oligopoli</b>, memaksimumkan keuntungan di mana hasil sut sama dengan kos sut, seperti firma bersaing. Tetapi kerana masing-masing menghadapi lengkung permintaan yang menurun, harganya berakhir di atas kos sut, dan pasaran <b>tidak cekap</b>.</p>
      <p>Ini ialah Unit 4 AP Microeconomics, 15–22% daripada bahagian aneka pilihan, dan ruji bahagian respons bebas: jangkakan melukis monopoli atau pesaing monopolistik, melorek keuntungan dan kerugian mati, dan membaca matriks bayaran.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -14, el: 8, dist: 31 }, lit: 'dwl', look: {}, scene: 'welfare',
    fig: "Lebihan yang dimusnahkan monopoli",
  },
  {
    kicker: '4.1', title: "Pasaran persaingan tidak sempurna", sub: "penjual yang sedikit, dan halangan kemasukan",
    body: `
      <p class="lede">Pasaran ialah <b>persaingan tidak sempurna</b> apabila firma mempunyai sedikit kuasa ke atas harga. Dalam pasaran produk terdapat tiga struktur sedemikian: <b>monopoli</b>, <b>oligopoli</b> dan <b>persaingan monopolistik</b>. Dalam pasaran faktor terdapat <b>monopsoni</b>, seorang pembeli buruh (Bab 5).</p>
      ${structTable}
      <p>Apa yang mengekalkan kuasa pasaran ialah <b>halangan kemasukan</b>, yang menghalang firma baharu walaupun keuntungan tinggi:</p>
      <ul>
        <li><b>Kos tetap atau kos permulaan yang tinggi</b>: kilang keluli, grid kuasa atau pesawat jet baharu menelan berbilion sebelum jualan pertama.</li>
        <li><b>Halangan undang-undang</b>: paten, hak cipta, lesen dan francais kerajaan. Paten AS bertahan 20 tahun dari pemfailan.</li>
        <li><b>Pemilikan eksklusif sumber utama</b>: firma yang memiliki satu-satunya lombong sesuatu mineral.</li>
      </ul>
      <p>Dalam rajah, firma baharu (merah) mencuba setiap pasaran secara bergilir. Ia masuk ke dua yang pertama; halangan menolaknya daripada dua yang terakhir. Di mana ia berjaya masuk, kemasukan menghapuskan keuntungan dalam jangka panjang; di mana ia dihalang, keuntungan boleh kekal.</p>
      <p>Dua akibat berlaku sepanjang selebihnya bab ini. Setiap firma ini mesti <b>menurunkan harganya untuk menjual lebih banyak</b> (4.1, seterusnya). Dan ia akhirnya mengenakan <b>harga di atas kos sut</b>: pembeli yang menilai satu unit melebihi kos untuk membuatnya terpaksa tanpa, jadi pasaran tidak cekap dari segi peruntukan.</p>`,
    cam: { target: [ST.spectrum, -0.3, 0], az: -4, el: 6, dist: 43 }, lit: 'barriers', look: {}, scene: 'spectrum',
    fig: "Empat struktur pasaran",
  },
  {
    kicker: '4.1', title: "Hasil sut", sub: "mengapa ia terletak di bawah permintaan",
    body: `
      <p class="lede">Firma yang menghadapi lengkung permintaan yang menurun mesti menurunkan harganya untuk menjual satu unit lagi, dan (mengenakan satu harga kepada semua orang) ia menurunkannya pada setiap unit. Jadi hasil tambahan daripada satu unit lagi, <b>hasil sut</b>, kurang daripada harganya.</p>
      <p>Permintaan ubat itu ialah <i>P</i> = ${M.D.a} − <i>Q</i> (ribu dos, dolar sedos):</p>
      ${mrTable}
      <p>Daripada 5 kepada 6 ribu dos, harga jatuh daripada ${usd(M.pd(5))} kepada ${usd(M.pd(6))}. Firma memperoleh ${k(S5.gain)} daripada seribu dos baharu itu, tetapi kehilangan $1 pada setiap daripada 5 ribu dos yang sudah dijualnya, ${k(S5.loss)}: MR = ${S5.gain} − ${S5.loss} = ${S5.mr} ribu dolar untuk seribu dos itu, ${usd(S5.mr)} sedos, berbanding harga ${usd(M.pd(6))}. Rajah menambah unit satu demi satu: biru hasil unit baharu, merah pemotongan harga pada semua yang lain.</p>
      <p>Bagi lengkung permintaan garis lurus <i>P</i> = <i>a</i> − <i>bQ</i>, lengkung MR bermula pada harga yang sama dan jatuh <b>dua kali lebih curam</b>: MR = <i>a</i> − 2<i>bQ</i>, di sini ${M.D.a} − 2<i>Q</i>. Ia bertemu paksi kuantiti separuh jalan ke pintasan permintaan. (Dalam jadual, setiap MR terletak antara dua kuantiti: MR unit ke-6 iaitu ${S5.mr} ialah nilai garis itu pada 5.5.)</p>
      <p>Firma persaingan sempurna ialah pengecualian: ia boleh menjual sebanyak yang dikehendakinya pada harga pasaran, jadi lengkung permintaannya mendatar dan MR = <i>P</i>.</p>`,
    cam: { target: [ST.mr + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'loss', look: {}, scene: 'mr',
    fig: "Pemotongan harga pada setiap unit",
  },
  {
    kicker: '4.2', title: "Monopoli", sub: "output di mana MR = MC, harga daripada permintaan",
    body: `
      <p class="lede"><b>Monopoli</b> ialah satu-satunya penjual sesuatu barang yang tiada pengganti rapat, dilindungi oleh halangan kemasukan. Ia ialah pasaran, jadi ia menghadapi seluruh lengkung permintaan pasaran.</p>
      <p>Seperti setiap firma, ia memaksimumkan keuntungan pada kuantiti di mana <b>MR = MC</b>. Di bawah kuantiti itu, satu unit lagi menambah lebih pada hasil daripada pada kos (MR &gt; MC): keluarkannya. Di atasnya, unit terakhir berkos lebih daripada yang dibawanya masuk (MR &lt; MC): jangan. Rajah mencuba kuantiti di kedua-dua belah dan berhenti di mana jurang merah itu tertutup.</p>
      <p>Bagi ubat itu, MC = ${M.COST.c} + <i>Q</i>. Menetapkan ${M.D.a} − 2<i>Q</i> = ${M.COST.c} + <i>Q</i> memberi <i>Q</i> = ${M.QM} ribu dos. Kemudian, langkah yang terlepas pandang oleh pelajar: <b>harga datang daripada lengkung permintaan</b>, terus ke atas dari kuantiti itu, bukan daripada titik MR = MC. Pembeli akan membayar <i>P</i> = ${M.D.a} − ${M.QM} = ${usd(M.PM)} untuk ${M.QM} ribu dos.</p>
      <p>Jadi bagi monopoli <b><i>P</i> &gt; MR = MC</b>: di sini ${usd(M.PM)} berbanding ${usd(M.MCM)}. Monopoli tidak mempunyai lengkung penawaran: ia tidak menerima harga dan memilih kuantiti, ia memilih titik pada permintaan yang paling disukainya.</p>
      <p>Pada graf peperiksaan: labelkan D, MR, MC dan ATC; tandakan <i>Q</i><sub>m</sub> di mana MR menyilang MC; naik ke D dan merentas ke paksi harga untuk <i>P</i><sub>m</sub>.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'tryq', look: {}, scene: 'mono',
    fig: "MR = MC, kemudian ke atas hingga permintaan",
  },
  {
    kicker: '4.2', title: "Keuntungan monopoli", sub: "segi empat tepat (P − ATC) × Q",
    body: `
      <p class="lede">Keuntungan ialah harga tolak kos purata keseluruhan, didarab kuantiti: pada graf, sebuah <b>segi empat tepat</b> dari ATC naik ke <i>P</i>, selebar <i>Q</i>.</p>
      <p>Pada ${M.QM} ribu dos, ATC = ${M.COST.F}/${M.QM} + ${M.COST.c} + ${M.QM}/2 = ${usd(M.ATCM)} sedos. Keuntungan ialah (${usd(M.PM)} − ${usd(M.ATCM)}) × ${M.QM} ribu = ${k(M.PROFIT)} sebulan. Atau, dengan cara panjang: jumlah hasil ${usd(M.PM)} × ${M.QM} = ${k(M.TRM)}, jumlah kos ${usd(M.ATCM)} × ${M.QM} = ${k(M.TCM)}.</p>
      <p>Oleh sebab halangan menghalang pesaing, <b>keuntungan ekonomi ini boleh kekal dalam jangka panjang</b>, tidak seperti dalam persaingan sempurna atau monopolistik.</p>
      <p>Monopoli tidak dijamin untung. Jika permintaan cukup lemah sehingga ATC terletak di atas permintaan pada setiap kuantiti, yang terbaik yang boleh dilakukannya masih rugi; kerugian itu ialah segi empat tepat yang sama, dengan ATC di atas <i>P</i>. Dalam jangka pendek ia terus mengeluarkan selagi harga menampung kos berubah purata, tepat seperti firma bersaing, dan menutup operasi jika tidak.</p>
      <p>Berhati-hati dengan dua perangkap. Keuntungan seunit ialah <i>P</i> − ATC, dibaca pada kuantiti yang dipilih, bukan pada dasar lengkung ATC. Dan monopoli tidak mengenakan harga tertinggi yang boleh dikenakannya: ia boleh menjual 1 ribu dos pada ${usd(M.pd(1))}, tetapi keuntungannya tertinggi pada ${usd(M.PM)}.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'profit', look: { prof: 1 }, scene: 'mono',
    fig: "Keuntungan: (P − ATC) × Q",
  },
  {
    kicker: '4.2', title: "Monopoli dan kecekapan", sub: "lebihan pengguna, lebihan pengeluar dan kerugian mati",
    body: `
      <p class="lede">Berbanding pasaran bersaing dengan kos yang sama, monopoli mengeluarkan kurang, mengenakan lebih, dan mencipta <b>kerugian mati</b>.</p>
      <p>Jika ubat itu dibuat oleh banyak firma bersaing, lengkung MC akan menjadi penawaran pasaran dan pasaran akan mantap di mana <i>P</i> = MC: ${M.QC} ribu dos pada ${usd(M.PC)}. Rajah bergerak dari situ ke ${M.QM} monopoli pada ${usd(M.PM)}:</p>
      ${welTable}
      <ul>
        <li><b>Lebihan pengguna</b> (biru), segi tiga di bawah permintaan dan di atas harga, mengecil daripada ${g(M.CS_C)} kepada ½ × ${M.QM} × (${M.D.a} − ${M.PM}) = ${g(M.CS_M)}.</li>
        <li><b>Lebihan pengeluar</b> (kelabu), di atas MC dan di bawah harga, bertambah daripada ${g(M.PS_C)} kepada ${g(M.PS_M)}: sebahagiannya diambil daripada pembeli oleh harga yang lebih tinggi.</li>
        <li><b>Kerugian mati</b> (merah) ialah segi tiga antara permintaan dan MC daripada ${M.QM} hingga ${M.QC}: ½ × (${M.QC} − ${M.QM}) × (${M.PM} − ${M.MCM}) = ${g(M.DWL)}. Dos itu bernilai lebih kepada pembeli daripada kos untuk membuatnya, tetapi monopoli tidak mengeluarkannya.</li>
      </ul>
      <p>Monopoli <b>tidak cekap dari segi peruntukan</b> (<i>P</i> &gt; MC) dan umumnya <b>tidak cekap dari segi pengeluaran</b> juga: ia tidak semestinya mengeluarkan pada minimum ATC. Inilah sebabnya kerajaan menghadkan monopoli dengan undang-undang antitrust (di AS, bermula dengan Sherman Act 1890), dan mengapa paten, yang mewujudkan monopoli dengan sengaja untuk memberi ganjaran kepada ciptaan, tamat tempoh.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cs', look: {}, scene: 'welfare',
    fig: "Lebihan, sebelum dan selepas",
  },
  {
    kicker: '4.2', title: "Julat kenyal", sub: "di mana pada permintaan monopoli menjual",
    body: `
      <p class="lede">Monopoli yang memaksimumkan keuntungan sentiasa mengeluarkan di mana permintaan <b>kenyal</b>, kerana hanya di situ hasil sut positif.</p>
      <p>Turuni lengkung permintaan ubat itu dan perhatikan jumlah hasil di bawahnya. Di bahagian atas, pemotongan harga menaikkan kuantiti dengan peratusan yang lebih besar: permintaan kenyal, jumlah hasil meningkat, MR &gt; 0. Pada titik tengah, <i>Q</i> = ${M.QU}, <i>P</i> = ${usd(M.PU)}, permintaan kenyal unit, MR = 0, dan jumlah hasil mencapai puncaknya, ${k(M.TRMAX)}. Di bawah titik tengah permintaan tidak kenyal: pemotongan harga menurunkan jumlah hasil dan MR &lt; 0.</p>
      <p>Ini ialah ujian jumlah hasil sekali lagi: di sepanjang lengkung permintaan garis lurus, kenyalan jatuh apabila anda bergerak menurun, walaupun kecerunan kekal sama.</p>
      <p>Kos sut tidak pernah negatif, jadi MR = MC hanya boleh berlaku di mana MR &gt; 0: dalam julat kenyal. Monopoli ubat itu menjual ${M.QM} ribu dos, jauh kurang daripada ${M.QU}, di mana |<i>E</i><sub>d</sub>| = ${g(M.elast(M.QM))}. Menjual dalam julat tidak kenyal akan menjadi kesilapan: menaikkan harga di situ akan membawa masuk lebih banyak hasil dan menjimatkan kos, kerana lebih sedikit unit dikeluarkan.</p>
      <p>Firma yang mahukan <i>hasil</i> paling banyak, bukan keuntungan, akan menjual di mana MR = 0. Hanya firma dengan kos sut sifar akan memilih titik yang sama.</p>`,
    cam: { target: [ST.elastic + 0.2, 0.1, 0], az: -3, el: 3, dist: 33 }, lit: 'edemand', look: {}, scene: 'elastic',
    fig: "Hasil di sepanjang permintaan",
  },
  {
    kicker: '4.2', title: "Monopoli semula jadi", sub: "satu firma paling murah, dan cara mengawal selianya",
    body: `
      <p class="lede">Dalam <b>monopoli semula jadi</b>, skala ekonomi jangka panjang bagi satu firma berterusan merentasi seluruh julat permintaan pasaran: kos purata keseluruhan masih jatuh di mana permintaan bertemu paksi kuantiti, jadi satu firma boleh membekalkan pasaran dengan lebih murah daripada dua atau lebih.</p>
      <p>Air, pengagihan elektrik dan saluran paip gas ialah kes klasik: rangkaian ialah kos tetap yang sangat besar, dan setiap pelanggan tambahan berkos sedikit. Bagi syarikat air hipotesis, MC = ${usd(M.NAT.c)} dan ATC = ${M.NAT.F}/<i>Q</i> + ${M.NAT.c}. Satu firma yang mengeluarkan ${g(NF.Q)} mempunyai ATC ${usd(NF.ATC)}; dua firma yang masing-masing mengeluarkan ${g(NF.Q / 2)} akan mempunyai ATC ${usd(M.NTWO)}.</p>
      ${natTable}
      <p>Rajah melawat tiga harga:</p>
      <ul>
        <li><b>Tidak dikawal selia</b>: MR = MC pada ${g(NU.Q)}, dengan harga pada permintaan, ${usd(NU.P)}: keuntungan ${k(NU.profit)} sehari, dan kerugian mati.</li>
        <li><b>Harga pulangan saksama</b>, <i>P</i> = ATC: ${usd(NF.P)} untuk ${g(NF.Q)}. Keuntungan ekonomi sifar (pulangan normal), lebih banyak output, harga lebih rendah, tetapi masih <i>P</i> &gt; MC.</li>
        <li><b>Harga optimum sosial</b>, <i>P</i> = MC: ${usd(NO.P)} untuk ${g(NO.Q)}. Cekap dari segi peruntukan, tetapi ATC di situ ialah ${usd(NO.ATC)}, di atas harga: kerugian ${k(-NO.profit)}. Firma akan keluar melainkan kerajaan membayar <b>subsidi</b> untuk menampungnya.</li>
      </ul>
      <p>Oleh sebab MC terletak di bawah ATC di mana-mana ATC jatuh, menetapkan harga pada MC sentiasa bermakna kerugian bagi monopoli semula jadi. Pengawal selia biasanya memilih pulangan saksama.</p>`,
    cam: { target: [ST.natural + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'nreg', look: {}, scene: 'natural',
    fig: "Tiga harga terkawal selia",
  },
  {
    kicker: '4.3', title: "Diskriminasi harga", sub: "harga berbeza untuk barang yang sama",
    body: `
      <p class="lede"><b>Diskriminasi harga</b> ialah mengenakan harga berbeza kepada pembeli berbeza untuk barang yang sama, atas sebab yang tidak berkaitan dengan kos. Firma yang mempunyai kuasa pasaran menggunakannya untuk menaikkan keuntungan dengan merampas lebihan pengguna.</p>
      <p>Ia hanya berjaya di bawah tiga syarat:</p>
      <ul>
        <li>Firma mempunyai <b>kuasa pasaran</b>: lengkung permintaan yang menurun. Penerima harga tidak boleh mengenakan sesiapa lebih daripada harga pasaran.</li>
        <li>Ia boleh <b>mengenal pasti dan mengasingkan pembeli</b> yang berbeza kesanggupan membayar (kenyalan berbeza): mengikut umur, mengikut bila mereka menempah, mengikut berapa banyak mereka membeli.</li>
        <li>Ia boleh <b>mencegah jual semula</b>. Jika pembeli murah boleh menjual semula kepada yang mahal, semua orang akan membeli pada harga rendah.</li>
      </ul>
      <p>Contoh: tiket pelajar dan warga emas, tambang penerbangan yang naik apabila penerbangan menghampiri, kupon, dan diskaun kuantiti. Perkhidmatan, yang tidak boleh dijual semula, paling mudah dihargakan dengan cara ini. Kumpulan pembeli dengan permintaan yang lebih kenyal mendapat harga yang lebih rendah.</p>
      <p>Dalam rajah, monopoli satu harga mengenakan ${usd(M.PM)} kepada semua orang. Langkah merah menggantikannya dengan harga bagi setiap blok pembeli, masing-masing jumlah paling banyak yang akan dibayar blok itu. Setiap langkah menambah hasil yang ditinggalkan satu harga kepada pembeli sebagai lebihan pengguna, dan langkah melepasi ${M.QM} ribu dos menjual kepada pembeli yang ditutup oleh satu harga itu.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'stairs', look: {}, scene: 'pd',
    fig: "Satu harga untuk setiap pembeli",
  },
  {
    kicker: '4.3', title: "Diskriminasi harga sempurna", sub: "setiap unit pada harga tertinggi pembelinya",
    body: `
      <p class="lede">Monopoli yang <b>mendiskriminasi harga dengan sempurna</b> mengenakan setiap pembeli tepat jumlah paling banyak yang akan mereka bayar. Ia mengeluarkan di mana harga sama dengan kos sut, seperti pasaran bersaing, tetapi mengambil semua lebihan.</p>
      <p>Menjual satu unit lagi tidak lagi bermakna memotong harga pada yang lain, jadi harga setiap unit baharu ialah hasil sutnya: <b>lengkung MR ialah lengkung permintaan</b>. Firma menetapkan MR = MC di mana permintaan bertemu MC: ${M.QC} ribu dos, kuantiti bersaing, dengan dos terakhir dijual pada ${usd(M.PC)}.</p>
      ${pdTable}
      <ul>
        <li><b>Lebihan pengguna ialah sifar</b>: setiap pembeli membayar seluruh kesanggupan membayarnya.</li>
        <li><b>Kerugian mati ialah sifar</b>: setiap dos yang bernilai lebih daripada kosnya dikeluarkan. Hasilnya cekap dari segi peruntukan.</li>
        <li>Semua lebihan, ${k(M.TS)} di atas kos sut, pergi kepada firma: keuntungannya naik daripada ${k(M.PROFIT)} kepada ${k(M.PROFIT_PD)}.</li>
      </ul>
      <p>Cekap tidak sama dengan adil: pasaran mengeluarkan kuantiti yang cekap, tetapi pembeli tidak menyimpan apa-apa daripada pertambahan itu. Firma sebenar hanya menghampiri diskriminasi sempurna, dengan mengasingkan pembeli kepada beberapa kumpulan.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'pdend', look: {}, scene: 'pd',
    fig: "MR ialah lengkung permintaan",
  },
  {
    kicker: '4.4', title: "Persaingan monopolistik", sub: "banyak firma, produk yang dibezakan",
    body: `
      <p class="lede">Dalam <b>persaingan monopolistik</b>, banyak firma menjual <b>produk yang dibezakan</b>, dan kemasukan serta keluar adalah mudah. Restoran, salun rambut, jenama pakaian dan kedai kopi ialah contohnya.</p>
      <p>Produk setiap firma sedikit berbeza, dalam kualiti, lokasi, gaya atau imej jenama, jadi setiap satu mempunyai monopoli kecil ke atas versinya sendiri dan lengkung permintaan yang menurun. Pengganti rapat menjadikan permintaan itu agak kenyal. Firma bersaing lebih daripada harga: <b>pengiklanan</b> dan penjenamaan cuba menjadikan produk kelihatan lebih berbeza, menaikkan permintaan dan menjadikannya kurang kenyal.</p>
      <p>Dalam jangka pendek firma boleh memperoleh keuntungan, kerugian, atau sifar. Ia menetapkan MR = MC dan mengenakan harga pada lengkung permintaannya, tepat seperti monopoli. Kedai kopi hipotesis itu, dengan permintaan <i>P</i> = ${SR.A} − <i>Q</i>, menjual ${g(SR.Q)} ratus cawan sehari pada ${usd(SR.P)}; ATC di situ ialah ${usd(SR.ATC)}, jadi keuntungannya ialah (${usd(SR.P)} − ${usd(SR.ATC)}) × ${g(SR.Q)} = $${g(SR.profit)} ratus sehari.</p>
      <p>Kemudian kemasukan. Keuntungan itu menarik kedai baharu ke bandar; setiap satu mengambil sebahagian pelanggan kedai ini, dan permintaannya beralih ke kiri sehingga keuntungan hilang. Jika sebaliknya permintaan jatuh kepada <i>P</i> = ${L.A} − <i>Q</i>, ia akan rugi $${g(-L.profit)} ratus sehari; sesetengah kedai akan tutup, dan permintaan yang masih bertahan akan beralih ke kanan. Rajah menjalankan kedua-duanya.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cdemand', look: {}, scene: 'mcomp',
    fig: "Kemasukan dan keluar menggerakkan permintaan",
  },
  {
    kicker: '4.4', title: "Jangka panjang", sub: "keuntungan sifar dan lebihan kapasiti",
    body: `
      <p class="lede">Kemasukan dan keluar yang bebas menolak keuntungan ekonomi firma persaingan monopolistik kepada <b>sifar dalam jangka panjang</b>, di mana lengkung permintaannya <b>bersinggungan</b> dengan lengkung ATC-nya.</p>
      <p>Kedai kopi itu berakhir dengan permintaan <i>P</i> = ${LR.A} − <i>Q</i>. MR = MC pada ${LR.Q} ratus cawan (kedua-duanya ${usd(LR.MC)}), harganya ${usd(LR.P)}, dan ATC di situ juga ${usd(LR.ATC)}: lengkung permintaan hanya menyentuh ATC, dan pada setiap kuantiti lain ATC terletak di atas permintaan. <i>P</i> = ATC: keuntungan ekonomi sifar, pulangan normal.</p>
      <p>Tetapi persinggungan itu berada pada bahagian ATC yang <b>menurun</b>, jadi dua ketidakcekapan kekal:</p>
      <ul>
        <li><b>Lebihan kapasiti</b>: kedai mengeluarkan ${LR.Q} ratus cawan, sedangkan ATC paling rendah, ${usd(M.ATCMIN)}, pada ${g(M.QMIN)} ratus. Ia boleh mengurangkan kos puratanya dengan mengeluarkan lebih banyak, jadi ia <b>tidak cekap dari segi pengeluaran</b>. Jurang itu, ${g(M.QMIN - LR.Q)} ratus cawan, ialah lebihan kapasiti (merah).</li>
        <li><b>Harga di atas kos sut</b>: ${usd(LR.P)} berbanding ${usd(LR.MC)}, jadi ia <b>tidak cekap dari segi peruntukan</b>.</li>
      </ul>
      <p>Bandingkan jangka panjang dalam persaingan sempurna: <i>P</i> = MC = minimum ATC, kedua-duanya cekap. Lebihan kapasiti ialah kos kepelbagaian: banyak kedai kopi yang sedikit berbeza, masing-masing terlalu kecil sedikit.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'excess', look: { lr: 1 }, scene: 'mcomp',
    fig: "Persinggungan dan lebihan kapasiti",
  },
  {
    kicker: '4.5', title: "Oligopoli", sub: "beberapa firma saling bergantung, dan kartel",
    body: `
      <p class="lede"><b>Oligopoli</b> ialah pasaran beberapa firma di sebalik halangan kemasukan yang tinggi, yang pilihannya <b>saling bergantung</b>: harga atau output terbaik setiap firma bergantung pada apa yang dilakukan pesaingnya. Pasaran dengan dua firma ialah <b>duopoli</b>.</p>
      <p>Pembuat jet komersial, pembawa tanpa wayar dan minuman ringan ialah oligopoli. Produk mereka mungkin serupa (keluli, minyak) atau dibezakan (kereta).</p>
      <p>Firma mempunyai insentif untuk <b>bersekongkol</b>: bersetuju menyekat output dan menaikkan harga, bertindak bersama sebagai satu monopoli. Perjanjian rasmi ialah <b>kartel</b>; OPEC, yang menetapkan kuota output minyak untuk ahlinya, paling terkenal. Di AS, persekongkolan dalam harga atau output adalah haram di bawah undang-undang antitrust.</p>
      <p>Dalam duopoli hipotesis, dua firma menjual minyak dengan MC = ATC = ${usd(M.OL.c)}. Sebagai kartel mereka bertindak sebagai monopoli: MR = MC pada ${M.CARTEL.Q} ribu barel, ${M.OL.collude} setiap satu, pada ${usd(M.CARTEL.P)}. Tetapi setiap firma beroleh faedah dengan mengeluarkan lebih banyak secara senyap-senyap. Jika A mengeluarkan ${M.OL.cheat}, harga jatuh kepada ${usd(OS[1].P)}; jika kedua-duanya berbuat demikian, kepada ${usd(OS[2].P)}.</p>
      <p>Jadi kartel cenderung runtuh, dan hasil oligopoli jatuh antara monopoli dengan persaingan (biru): <b>harga lebih tinggi dan output lebih rendah daripada persaingan sempurna</b> (${usd(M.COMP.P)} dan ${M.COMP.Q} di sini), tetapi sering harga lebih rendah daripada yang dikenakan monopoli. Halaman seterusnya menerangkan keruntuhan itu dengan teori permainan.</p>`,
    cam: { target: [ST.olig + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'opoint', look: {}, scene: 'olig',
    fig: "Antara monopoli dengan persaingan",
  },
  {
    kicker: '4.5', title: "Permainan", sub: "matriks bayaran, strategi dominan dan keseimbangan Nash",
    body: `
      <p class="lede"><b>Permainan</b> ialah keadaan di mana bayaran setiap pemain bergantung pada pilihan sendiri dan pilihan orang lain. Oligopolis ialah pemain dalam permainan.</p>
      <p><b>Strategi</b> ialah pelan tindakan yang lengkap. <b>Bentuk normal</b> sesuatu permainan ialah <b>matriks bayaran</b>: satu baris bagi setiap strategi seorang pemain, satu lajur bagi setiap strategi pemain yang lain, dan dalam setiap sel bayaran kepada kedua-duanya, pemain baris dahulu. Matriks duopoli itu, dalam ribu dolar keuntungan sehari, daripada harga pada halaman lepas:</p>
      ${gameTable}
      <p>Untuk menyelesaikannya, ambil seorang pemain pada satu masa dan tetapkan pilihan yang lain. Jika B bersekongkol, A memperoleh ${P[0][0][0]} jika bersekongkol atau ${P[1][0][0]} jika menipu: menipu. Jika B menipu, A memperoleh ${P[0][1][0]} atau ${P[1][1][0]}: menipu lagi. Menipu lebih baik bagi A <i>apa pun yang dilakukan B</i>: <b>strategi dominan</b>. Permainan ini simetri, jadi menipu juga strategi dominan B. Rajah menandakan setiap tindak balas terbaik dengan token: merah untuk A, biru untuk B.</p>
      <p><b>Keseimbangan Nash</b> ialah satu set pilihan di mana tiada pemain boleh menaikkan bayarannya dengan mengubah pilihannya sendiri sahaja, dengan pilihan yang lain diberi. Cari dengan menandakan setiap tindak balas terbaik: sel di mana bayaran kedua-dua pemain ditandakan ialah keseimbangan Nash. Di sini ia ialah (menipu, menipu), ${pay(1, 1)}. Apabila kedua-dua pemain mempunyai strategi dominan, memainkannya ialah keseimbangan Nash; tetapi permainan boleh mempunyai keseimbangan Nash walaupun seorang pemain tiada strategi dominan.</p>
      <p>Peperiksaan AP hanya menggunakan permainan dua pemain dengan dua strategi setiap seorang, dipilih pada masa yang sama.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: -3, el: 4, dist: 30 }, lit: 'gbest', look: {}, scene: 'game',
    fig: "Matriks bayaran",
  },
  {
    kicker: '4.5', title: "Dilema banduan", sub: "mengapa kartel runtuh",
    body: `
      <p class="lede">Dalam <b>dilema banduan</b>, strategi dominan setiap pemain membawa kepada hasil yang lebih buruk bagi kedua-duanya berbanding jika mereka bekerjasama.</p>
      <p>Namanya datang daripada dua suspek yang disoal siasat berasingan. Setiap seorang ditawarkan hukuman lebih ringan kerana mengaku; apa pun yang dilakukan yang lain, mengaku lebih baik; jadi kedua-duanya mengaku, dan kedua-duanya menjalani hukuman lebih lama berbanding jika kedua-duanya diam.</p>
      <p>Duopoli itu ialah permainan yang sama. Jika kedua-duanya bersekongkol, masing-masing memperoleh ${P[0][0][0]}. Tetapi menipu adalah dominan, jadi kedua-duanya menipu dan masing-masing memperoleh ${P[1][1][0]}. Setiap pemain melakukan yang terbaik yang boleh diberi yang lain, dan kedua-duanya berakhir lebih teruk: keseimbangan Nash (dinaikkan dalam rajah) bukan hasil bekerjasama.</p>
      <p>Mengapa mereka tidak boleh bersetuju sahaja? Kerana pada (bersekongkol, bersekongkol) setiap seorang mempunyai insentif untuk mungkir perjanjian: menipu seorang diri memperoleh ${P[1][0][0]}, lebih daripada ${P[0][0][0]}. Janji untuk bersekongkol tidak boleh dipercayai apabila memungkirinya memberi pulangan, dan perjanjian kartel tidak boleh dikuatkuasakan di mahkamah. Inilah sebabnya oligopolis sukar mencapai hasil monopoli, dan mengapa harga dalam oligopoli biasanya di bawah harga monopoli, walaupun di atas harga bersaing.</p>
      <p>Logik yang sama muncul di luar pasaran: perang pengiklanan di mana kedua-dua firma beriklan dan tiada yang mendapat pelanggan, perlumbaan senjata, atau menangkap ikan berlebihan di tasik bersama.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: 6, el: 6, dist: 29 }, lit: 'gnash', look: { nash: 1 }, scene: 'game',
    fig: "Kedua-duanya menipu, kedua-duanya rugi",
  },
  {
    kicker: '4.5', title: "Mengubah insentif", sub: "sebesar mana bayaran yang diperlukan untuk mengubah strategi dominan",
    body: `
      <p class="lede">Strategi dominan berubah apabila bayaran berubah cukup banyak. Insentif yang diperlukan ialah saiz jurang yang mesti ditutupnya, dalam <i>setiap</i> lajur.</p>
      <p>Andaikan firma duopoli itu boleh mendenda mana-mana ahli yang ditangkap menipu (atau penipu menjangka akan dihukum kemudian). Denda <i>x</i> menurunkan bayaran setiap firma daripada menipu sebanyak <i>x</i> dan membiarkan bersekongkol tidak disentuh. Bagi A:</p>
      <ul>
        <li>Jika B bersekongkol, menipu mengalahkan bersekongkol sebanyak ${P[1][0][0]} − ${P[0][0][0]} = ${N0}. Bersekongkol menjadi tindak balas yang lebih baik bagi A apabila <i>x</i> &gt; ${N0}.</li>
        <li>Jika B menipu, menipu mengalahkan bersekongkol sebanyak ${P[1][1][0]} − ${P[0][1][0]} = ${N1}. Bersekongkol lebih baik apabila <i>x</i> &gt; ${N1}.</li>
      </ul>
      <p>Supaya bersekongkol menjadi strategi <b>dominan</b> A, ia mesti menang dalam kedua-dua lajur: denda mesti melebihi jurang yang lebih besar, $${g(M.FINE.need)} ribu. Rajah menaikkan denda kepada $${M.FINE.max} ribu dan kembali. Antara ${N1} dan ${N0}, tiada firma mempunyai strategi dominan (masing-masing berbuat paling baik dengan melakukan yang bertentangan dengan yang lain), dan terdapat dua keseimbangan Nash. Di atas ${N0}, bersekongkol dominan bagi kedua-duanya, dan (bersekongkol, bersekongkol) menjadi satu-satunya keseimbangan Nash.</p>
      <p>Dalam peperiksaan, ‘apakah denda (atau bonus) minimum yang akan mengubah strategi dominan’ ialah pengiraan ini: cari jurang yang mesti ditutup insentif bagi setiap pilihan pemain yang lain, dan ambil yang lebih besar. Bonus untuk bersekongkol berfungsi dengan cara yang sama, ditambah pada bayaran bersekongkol sebaliknya.</p>`,
    cam: { target: [ST.change + 0.4, 0, 0], az: -3, el: 4, dist: 32 }, lit: 'fine', look: {}, scene: 'change',
    fig: "Denda ke atas penipuan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wel = s => M.welAt(M.clk(s, 'welfare'));
const mono = s => M.monoAt(M.clk(s, 'mono')).q;
const nat = s => M.natAt(M.clk(s, 'natural'));
const comp = s => M.mcAt(M.clk(s, 'mcomp'));
const fine = s => M.fineAt(M.clk(s, 'change'));
const gfacts = () => [[`A bersekongkol, B bersekongkol`, pay(0, 0)], ["A bersekongkol, B menipu", pay(0, 1)], ["A menipu, B bersekongkol", pay(1, 0)], ["A menipu, B menipu", pay(1, 1)]];
export const PLATES = {
  wcurves: { text: `Pasaran ubat. Permintaan P = ${M.D.a} − Q; hasil sut jatuh dua kali lebih pantas; kos sut MC = ${M.COST.c} + Q.`, facts: () => [['competitive', `${M.QC} at ${usd(M.PC)}`], ['monopoly', `${M.QM} at ${usd(M.PM)}`]] },
  cs: { text: "Lebihan pengguna: apa yang sanggup dibayar pembeli bagi setiap dos, tolak harga yang mereka bayar. Ia mengecil apabila harga naik.", facts: s => { const w = wel(s); return [['price', usd(w.P)], ["lebihan pengguna", k(w.Q * (M.D.a - w.P) / 2)]]; } },
  ps: { text: "Lebihan pengeluar: harga, tolak kos sut setiap dos. Monopoli mengambil sebahagian lebihan pengguna di sini.", facts: s => { const w = wel(s); return [["lebihan pengeluar", k((w.P - M.COST.c) * w.Q - M.COST.k * w.Q * w.Q / 2)]]; } },
  dwl: { text: "Kerugian mati: dos yang dinilai pembeli melebihi kos sutnya yang tidak dikeluarkan monopoli. Lebihan yang tidak diperoleh sesiapa.", facts: () => [["pada output monopoli", k(M.DWL)], ["unit tidak dikeluarkan", `${M.QC - M.QM} thousand`]] },
  wpoint: { text: "Hasil pasaran: bersaing di mana P = MC (kelabu), hasil monopoli di mana MR = MC dengan harga pada permintaan (merah).", facts: s => { const w = wel(s); return [['Q', g(w.Q)], ['P', usd(w.P)], ['MC', usd(M.mc(w.Q))]]; } },
  markets: { text: "Empat struktur pasaran, daripada banyak firma penerima harga hingga satu.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  firms: { text: "Firma dalam setiap pasaran: banyak yang kecil dan serupa, banyak dengan variasi sendiri, beberapa yang besar, satu.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  barriers: { text: "Halangan kemasukan: kos tetap atau kos permulaan yang tinggi, halangan undang-undang (paten, lesen), kawalan eksklusif ke atas sumber utama. Ia membolehkan keuntungan kekal.", facts: () => M.KINDS.map(K => [K.name, K.barrier]) },
  entrant: { text: "Bakal pemasuk, ditarik oleh keuntungan. Di mana ia berjaya masuk, kemasukan menurunkan keuntungan kepada sifar dalam jangka panjang.", facts: s => { const K = M.KINDS[M.specAt(M.clk(s, 'spectrum')).k]; return [['trying', K.name], ["berjaya masuk", K.enters ? 'yes' : 'no']]; } },
  mrcurves: { text: `Permintaan P = ${M.D.a} − Q dan hasil sut MR = ${M.D.a} − 2Q: pintasan sama, kecerunan dua kali ganda.`, facts: () => [["MR = 0 pada", `Q = ${M.QU}`], ["permintaan bertemu paksi Q pada", `${M.D.a / M.D.b}`]] },
  revenue: { text: "Jumlah hasil pada unit yang sudah dijual: harga × kuantiti.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['Q', q], ['TR', k(M.tr(q))]]; } },
  gain: { text: "Diperoleh daripada menjual satu unit lagi: harganya.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["unit baharu dijual pada", usd(M.step(q).gain)]]; } },
  loss: { text: "Hilang daripada menjual satu unit lagi: pemotongan harga, pada setiap unit yang sudah dijual.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["unit yang sudah dijual", q], ['lost', usd(M.step(q).loss)]]; } },
  mrdot: { text: "Hasil sut: perolehan tolak kehilangan. Diplot di tengah unit, ia terletak pada garis MR.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6), st = M.step(q); return [['MR', `${st.gain} − ${st.loss} = ${st.mr}`]]; } },
  dmr: { text: "Permintaan monopoli, iaitu permintaan seluruh pasaran, dan hasil sutnya, di bawahnya.", facts: () => [['demand', `P = ${M.D.a} − Q`], ['MR', `${M.D.a} − 2Q`]] },
  costs: { text: `Kos sut MC = ${M.COST.c} + Q menyilang kos purata keseluruhan pada minimumnya. Kos tetap $${M.COST.F} ribu sebulan.`, facts: () => [[`ATC pada Q = ${M.QM}`, usd(M.ATCM)], [`MC pada Q = ${M.QM}`, usd(M.MCM)]] },
  tryq: { text: "Mencuba satu output. MR di atas MC: satu unit lagi menambah keuntungan. Di bawah: satu unit kurang berbuat demikian. Jurang merah tertutup pada MR = MC.", facts: s => { const q = mono(s); return [['Q', g(q)], ['MR', usd(M.mr(q))], ['MC', usd(M.mc(q))]]; } },
  mpoint: { text: "Pilihan monopoli: kuantiti di mana MR = MC, dan harga pada lengkung permintaan tepat di atasnya.", facts: () => [['Q', `${M.QM} thousand`], ['P', usd(M.PM)], ['MC', usd(M.MCM)]] },
  profit: { text: "Keuntungan: (P − ATC) × Q. Halangan kemasukan membolehkannya kekal dalam jangka panjang.", facts: () => [["P − ATC", usd(M.PM - M.ATCM)], ["× Q", M.QM], ['profit', k(M.PROFIT)]] },
  edemand: { text: "Permintaan kenyal di atas titik tengahnya (merah), kenyal unit padanya, tidak kenyal di bawah. MR positif hanya dalam julat kenyal.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['Q', g(Q)], ['|Ed|', M.elast(Q).toFixed(2)], ['MR', usd(M.mr(Q))]]; } },
  trcurve: { text: "Jumlah hasil P × Q. Ia meningkat selagi permintaan kenyal dan jatuh apabila ia tidak kenyal.", facts: () => [['highest', `${k(M.TRMAX)} pada Q = ${M.QU}`]] },
  ewalk: { text: "Satu titik menuruni permintaan, dan jumlah hasil pada harga itu.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['P', usd(M.pd(Q))], ['TR', k(M.tr(Q))]]; } },
  emono: { text: "Di mana monopoli menjual: dalam julat kenyal, kerana MR = MC > 0 di situ.", facts: () => [['Q', M.QM], ['|Ed|', g(M.elast(M.QM))]] },
  ncurves: { text: `Pasaran air: permintaan P = ${M.NAT.a} − Q dan hasil sutnya.`, facts: () => [["MR = MC pada", `Q = ${g(NU.Q)}`]] },
  ncosts: { text: `ATC = ${M.NAT.F}/Q + ${M.NAT.c} jatuh sepanjang permintaan: skala ekonomi bagi satu firma merentasi seluruh pasaran. MC mendatar pada ${usd(M.NAT.c)}.`, facts: () => [["satu firma, Q = " + g(NF.Q), usd(NF.ATC)], ["dua firma, " + g(NF.Q / 2) + ' each', usd(M.NTWO)]] },
  nreg: { text: "Harga yang dikenakan: tidak dikawal selia (MR = MC), pulangan saksama (P = ATC), harga optimum sosial (P = MC).", facts: s => { const n = nat(s); return [['now', M.NSTOPS[n.k].name], ['Q', g(n.Q)], ['P', usd(n.P)]]; } },
  npl: { text: "Keuntungan atau kerugian, (P − ATC) × Q. Pada P = MC syarikat itu rugi dan memerlukan subsidi untuk kekal.", facts: () => M.NSTOPS.map(s => [s.name, k(s.profit).replace('$-', '−$')]) },
  pcurves: { text: "Pasaran ubat: permintaan, kos sut, dan (kelabu) MR yang dihadapi monopoli satu harga.", facts: () => [["satu harga", `${M.QM} at ${usd(M.PM)}`]] },
  oneprice: { text: `Satu harga untuk semua orang: pembeli menyimpan lebihan pengguna (biru); dos melebihi ${M.QM} ribu ialah kerugian mati (kelabu).`, facts: () => [["lebihan pengguna", k(M.CS_M)], ["kerugian mati", k(M.DWL)]] },
  stairs: { text: "Satu harga untuk setiap blok pembeli, jumlah paling banyak yang akan mereka bayar. Setiap langkah ialah hasil yang diambil firma.", facts: s => { const n = M.pdAt(M.clk(s, 'pd')).n; return [["unit dihargai", `${g(n)} thousand`]]; } },
  pdend: { text: "Diskriminasi harga sempurna berakhir di mana permintaan bertemu MC: kuantiti bersaing, tiada lebihan pengguna, tiada kerugian mati.", facts: () => [['Q', `${M.QC} thousand`], ["harga terakhir", usd(M.PC)], ['profit', k(M.PROFIT_PD)]] },
  ccosts: { text: `Kos kedai kopi: MC = ${M.MC4.c} + ${g(2 * M.MC4.k)}Q, dan ATC, terendah pada Q = ${g(M.QMIN)}.`, facts: () => [["ATC minimum", usd(M.ATCMIN)], ["pada Q", g(M.QMIN)]] },
  cdemand: { text: "Permintaan kedai itu sendiri. Kemasukan menganjakkannya ke kiri; keluar menganjakkannya ke kanan; ia mantap menyentuh ATC.", facts: s => [['demand', `P = ${g(comp(s).A)} − Q`]] },
  cpoint: { text: "Output kedai (MR = MC) dan harga (pada permintaannya).", facts: s => { const f = comp(s); return [['Q', g(f.Q)], ['P', usd(f.P)], ['ATC', usd(f.ATC)]]; } },
  cprofit: { text: "Keuntungan (biru) atau kerugian (merah): (P − ATC) × Q. Salah satunya memulakan kemasukan atau keluar.", facts: s => { const f = comp(s); return [['profit', `$${g(f.profit)} ratus sehari`]]; } },
  excess: { text: "Lebihan kapasiti: output jangka panjang, kurang daripada output di mana ATC paling rendah.", facts: () => [["Q jangka panjang", g(M.LR.Q)], ["Q ATC minimum", g(M.QMIN)], ["lebihan kapasiti", g(M.QMIN - M.LR.Q)]] },
  ocurves: { text: `Permintaan pasaran bagi minyak duopoli, P = ${M.OL.a} − Q, dengan MC = ATC = ${usd(M.OL.c)}. MR kelabu: milik kartel, bertindak sebagai satu monopoli.`, facts: () => [['cartel', `${M.CARTEL.Q} at ${usd(M.CARTEL.P)}`], ['competitive', `${M.COMP.Q} at ${usd(M.COMP.P)}`]] },
  orange: { text: "Di mana hasil oligopoli jatuh: harga di atas paras bersaing, sering di bawah paras monopoli.", facts: () => [["harga monopoli (kartel)", usd(M.CARTEL.P)], ["harga bersaing", usd(M.COMP.P)]] },
  opoint: { text: "Harga, ditetapkan oleh output gabungan kedua-dua firma.", facts: s => OS.map(o => [o.name, `${o.Q} at ${usd(o.P)}`]) },
  oshares: { text: `Output setiap firma: ${M.OL.collude} jika ia mematuhi perjanjian, ${M.OL.cheat} jika ia menipu (merah).`, facts: s => { const o = OS[M.olAt(M.clk(s, 'olig')).k]; return [['A', o.a ? 'cheats' : 'colludes'], ['B', o.b ? 'cheats' : 'colludes']]; } },
  gcells: { text: "Matriks bayaran: keuntungan dalam $ ribu sehari bagi setiap pasangan pilihan, Firma A dahulu.", facts: gfacts },
  gnash: { text: "Keseimbangan Nash: kedua-duanya menipu. Tiada yang boleh beroleh faedah dengan berubah seorang diri, namun kedua-duanya akan lebih baik jika bersekongkol.", facts: () => [["masing-masing memperoleh", k(P[1][1][0])], ["bersekongkol akan memberi", k(P[0][0][0])]] },
  gbest: { text: "Tindak balas terbaik: merah, pilihan terbaik A bagi setiap pilihan B; biru, pilihan B bagi setiap pilihan A. Menipu menang setiap kali: strategi dominan.", facts: () => [["strategi dominan A", M.ACTS[M.bestA(0)]], ["strategi dominan B", M.ACTS[M.bestB(0)]]] },
  gfocus: { text: "Pilihan firma yang lain, ditetapkan sementara satu firma membandingkan dua bayarannya.", facts: () => [] },
  ccells: { text: "Matriks yang sama, tolak denda ke atas bayaran setiap firma daripada menipu.", facts: s => { const x = fine(s); return [0, 1].flatMap(a => [0, 1].map(b => [`A ${M.ACTS[a]}, B ${M.ACTS[b]}`, M.payoff(a, b, x).map(v => g(v)).join(', ')])); } },
  cnash: { text: "Sel yang dinaikkan ialah keseimbangan Nash bagi denda yang ditunjukkan.", facts: s => [['equilibria', M.nash(fine(s)).map(([a, b]) => `(${M.ACTS[a]}, ${M.ACTS[b]})`).join(', ')]] },
  cbest: { text: "Tindak balas terbaik setiap firma kepada setiap pilihan yang lain, dengan denda.", facts: s => { const x = fine(s); return [["A jika B bersekongkol", M.ACTS[M.bestA(0, x)]], ["A jika B menipu", M.ACTS[M.bestA(1, x)]]]; } },
  fine: { text: `Denda ke atas penipu. Di atas $${N1} ribu, bersekongkol ialah tindak balas yang lebih baik apabila yang lain menipu; di atas $${N0} ribu, ia lebih baik dalam kedua-dua keadaan: dominan.`, facts: s => [['fine', k(fine(s))], ['needed', `lebih daripada ${k(M.FINE.need)}`]] },
};
