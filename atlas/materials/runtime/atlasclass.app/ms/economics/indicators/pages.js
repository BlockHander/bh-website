// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economies, baskets and people are hypothetical (the text says
// so). Real-world facts were checked against BEA, BLS and NBER (sources in the chapter's report).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const d1 = v => v.toFixed(1);
const sgn = (v, n = 0) => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(n);
const E = M.EX, P = M.PEOPLE, B4 = M.BEFORE, A4 = M.AFTER, L = M.LOAN;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const basketTable = tbl(['item', "tahun 1", "tahun 2", "tahun 3"], [...M.BASKET.map(b => [b[0], ...b[1].map(v => `$${$n(v)}`)]), ["<b>kos</b>", ...M.COST.map(v => `<b>$${$n(v)}</b>`)], ['CPI', ...M.CPI.map(v => v.toFixed(0))]]);
const gdpTable = tbl(['year', "KDNK nominal", 'deflator', "KDNK benar"], M.YEARS.map((y, i) => [y, d1(M.NOM[i]), M.DEFL[i], M.REAL[i]]));
const G4 = M.growth(M.NOM, 3), R4 = M.growth(M.REAL, 3);
const PCAP = M.REAL.map((r, i) => 1000 * r / M.POPN[i]);    // real GDP per person, dollars ($ billions ÷ millions × 1000)
const gapAtTrough = M.gapPct(M.TROUGH.t), uAtTrough = M.ucyc(M.TROUGH.t), gapAtPeak = M.gapPct(M.PEAK.t), uAtPeak = M.ucyc(M.PEAK.t);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Penunjuk ekonomi dan kitaran perniagaan", sub: "mengukur ekonomi",
    body: `
      <p class="lede">Untuk mengemudi sesebuah ekonomi, anda perlu mengukurnya dahulu: berapa banyak yang dikeluarkan, berapa ramai orang mahu bekerja tetapi tidak menemuinya, dan seberapa pantas harga meningkat.</p>
      <p>Rajah ini ialah <b>aliran bulatan</b>. Isi rumah memiliki faktor pengeluaran dan menjual perkhidmatannya kepada firma; firma menggunakannya untuk menghasilkan barangan dan perkhidmatan, lalu menjualnya kembali kepada isi rumah. Wang (merah) mengalir ke satu arah; barangan, perkhidmatan dan faktor (biru) mengalir ke arah yang lain.</p>
      <p>Setiap dolar yang dibelanjakan untuk barang akhir ialah dolar hasil sesebuah firma, dan setiap dolar hasil dibayar sebagai pendapatan seseorang: gaji, sewa, faedah atau keuntungan. Jadi jumlah perbelanjaan, jumlah pendapatan dan nilai jumlah output ialah tiga pandangan bagi satu nombor, iaitu <b>keluaran dalam negara kasar</b>.</p>
      <p>Bab ini mengukur output (<b>KDNK</b>, nominal dan benar), pasaran buruh (<b>kadar pengangguran</b>) dan harga (<b>indeks harga pengguna</b> dan inflasi), kemudian menjejaki ketiga-tiganya melalui <b>kitaran perniagaan</b>. Dalam peperiksaan AP, unit ini merangkumi 12–17% soalan aneka pilihan.</p>
    `,
    cam: { target: [ST.flow, 0, -1.2], az: -10, el: 48, dist: 46 }, lit: 'money', look: {}, scene: 'flow',
    fig: "Aliran bulat",
  },
  {
    kicker: '2.1', title: "Aliran bulat", sub: "isi rumah, firma, kerajaan dan seluruh dunia",
    body: `
      <p class="lede">Model aliran bulatan menunjukkan siapa membayar siapa dalam sesebuah ekonomi, dan sebagai pertukaran untuk apa.</p>
      <p>Terdapat dua pasaran. Dalam <b>pasaran produk</b>, isi rumah membeli barangan dan perkhidmatan daripada firma. Dalam <b>pasaran faktor</b> (pasaran sumber), firma membeli perkhidmatan buruh, tanah, modal dan keusahawanan daripada isi rumah, dengan membayar gaji, sewa, faedah dan keuntungan. Wang mengalir berlawanan arah dengan barangan dan faktor yang dibayarnya.</p>
      <p><b>Kerajaan</b> turut menyertai aliran ini: ia memungut <b>cukai</b>, membeli barangan dan perkhidmatan (<i>G</i>) dalam pasaran produk, dan membayar <b>bayaran pindahan</b> seperti Keselamatan Sosial dan faedah pengangguran kepada isi rumah. Bayaran pindahan ialah pendapatan bagi isi rumah tetapi tidak membeli output, jadi ia bukan sebahagian daripada <i>G</i> atau KDNK.</p>
      <p><b>Seluruh dunia</b> membeli <b>eksport</b> (<i>X</i>) kita dan menjual <b>import</b> (<i>M</i>) kepada kita. Perbelanjaan oleh orang asing ke atas barangan buatan di sini ialah suntikan ke dalam aliran; perbelanjaan kita ke atas barangan buatan luar negara ialah kebocoran daripadanya. Tabungan (melalui sektor kewangan) juga kebocoran; perbelanjaan pelaburan ialah suntikan.</p>
      <p>Dalam sebuah ekonomi hipotesis, isi rumah berbelanja $${E.C} bilion, firma melabur $${E.I} bilion, kerajaan membeli $${E.G} bilion, orang asing membeli eksport bernilai $${E.X} bilion dan ekonomi mengimport $${E.M} bilion. KDNKnya ialah ${E.C} + ${E.I} + ${E.G} + (${E.X} − ${E.M}) = $${M.GDP} bilion.</p>
    `,
    cam: { target: [ST.flow, 0, -2.4], az: -8, el: 54, dist: 52 }, lit: 'gov', look: { sectors: 1 }, scene: 'flow',
    fig: "Kerajaan dan seluruh dunia menyertai",
  },
  {
    kicker: '2.1', title: "KDNK, dikira dengan tiga cara", sub: "perbelanjaan, pendapatan dan nilai ditambah",
    body: `
      <p class="lede"><b>Keluaran dalam negara kasar</b> ialah nilai pasaran bagi semua barangan dan perkhidmatan <b>akhir</b> yang dihasilkan dalam sesebuah negara dalam tempoh tertentu.</p>
      <p><b>Akhir</b> bermaksud dibeli oleh pengguna terakhir. Seorang petani menjual gandum dengan harga $${M.CHAIN[0][2]}, seorang pengisar menjadikannya tepung dan menjualnya dengan harga $${M.CHAIN[1][2]}, dan seorang tukang roti menjadikannya roti yang dijual dengan harga $${M.CHAIN[2][2]}. Menambah ketiga-tiga jualan ($${M.ALL_SALES}) akan mengira gandum sebanyak tiga kali. Gandum dan tepung ialah <b>barang perantaraan</b>, yang habis digunakan untuk membuat roti.</p>
      <p>Kira hanya <b>nilai tambah</b> setiap firma, iaitu jualannya tolak apa yang dibelinya daripada firma lain: ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}, tepat sama dengan harga barang akhir. Itulah pendekatan <b>nilai tambah</b> (pengeluaran).</p>
      <p><b>Pendekatan perbelanjaan</b> menambah perbelanjaan ke atas barangan dan perkhidmatan akhir: <b>KDNK = <i>C</i> + <i>I</i> + <i>G</i> + <i>X<sub>n</sub></i></b>, iaitu penggunaan ditambah pelaburan swasta kasar (modal baharu, rumah baharu dan tambahan inventori) ditambah perolehan kerajaan ditambah eksport bersih (eksport − import).</p>
      <p><b>Pendekatan pendapatan</b> menambah apa yang dibayar oleh perbelanjaan itu: gaji, sewa, faedah dan keuntungan, ditambah susut nilai dan cukai ke atas pengeluaran. Bagi ekonomi hipotesis itu, kedua-duanya memberikan $${M.GDP} bilion. Di Amerika Syarikat, Bureau of Economic Analysis (BEA) menganggarkan KDNK setiap suku tahun.</p>
    `,
    cam: { target: [ST.three - 0.6, 0.4, 0], az: -4, el: 6, dist: 55 }, lit: 'vastack', look: {}, scene: 'three',
    fig: "Nilai ditambah, perbelanjaan dan pendapatan",
  },
  {
    kicker: '2.2', title: "Apa yang tidak dimasukkan dalam KDNK", sub: "dan apa yang tidak dapat diberitahunya",
    body: `
      <p class="lede">KDNK hanya mengira barangan dan perkhidmatan akhir yang baharu dan dijual di pasaran. Banyak transaksi gagal dalam salah satu ujian itu.</p>
      <ul>
        <li><b>Barang perantaraan</b>: sudah termasuk dalam harga barang akhir.</li>
        <li><b>Barang terpakai</b>: dikira pada tahun ia dibuat. (Perkhidmatan peniaga menjual semula barang itu adalah baharu, dan dikira.)</li>
        <li><b>Transaksi kewangan</b>: membeli saham atau bon hanya menukar satu aset dengan aset lain; tiada apa yang dihasilkan. (Yuran broker dikira.)</li>
        <li><b>Bayaran pindahan</b>: Keselamatan Sosial, faedah pengangguran, kebajikan. Pendapatan berpindah; tiada apa yang dibeli.</li>
        <li><b>Pengeluaran bukan pasaran</b>: memasak, membersih dan menjaga anak di rumah tanpa bayaran.</li>
        <li><b>Ekonomi bawah tanah</b>: kerja yang tidak dilaporkan dan haram ialah output sebenar yang terlepas daripada KDNK.</li>
        <li><b>Import</b>: ia termasuk dalam <i>C</i>, <i>I</i> atau <i>G</i> apabila dibeli, dan ditolak semula dalam <i>M</i>, jadi output asing tidak pernah dikira dalam KDNK kita.</li>
      </ul>
      <p>KDNK mengukur output, bukan kesejahteraan. Ia mengabaikan masa lapang, kualiti alam sekitar, dan cara output dikongsi. Penduduk yang lebih ramai juga menaikkan KDNK, jadi untuk membandingkan taraf hidup ahli ekonomi menggunakan <b>KDNK benar per kapita</b>: KDNK benar dibahagi dengan penduduk.</p>
    `,
    cam: { target: [ST.limits - 2.4, -1.0, 0], az: -8, el: 10, dist: 44 }, lit: 'bin', look: {}, scene: 'limits',
    fig: "Dikira, atau ditinggalkan",
  },
  {
    kicker: '2.3', title: "Siapa yang dikira menganggur", sub: "tenaga buruh dan kadar pengangguran",
    body: `
      <p class="lede">Anda <b>menganggur</b> hanya jika anda tiada pekerjaan, sedia bekerja, dan telah aktif mencari kerja dalam empat minggu lepas (atau diberhentikan sementara, menunggu dipanggil semula).</p>
      <p>Biro Statistik Buruh (BLS) mengetahuinya setiap bulan daripada Tinjauan Penduduk Semasa terhadap kira-kira 60,000 isi rumah. Ia bermula daripada penduduk awam bukan institusi berumur 16 tahun ke atas (tiada anggota angkatan tentera, penghuni penjara atau rumah jagaan) dan mengasingkan setiap orang dewasa kepada satu daripada tiga kumpulan:</p>
      <ul><li><b>bekerja</b>: melakukan sebarang kerja berbayar pada minggu tinjauan (walau satu jam, jadi pekerja sambilan dikira), atau mempunyai pekerjaan tetapi tidak hadir sementara;</li>
      <li><b>menganggur</b>: seperti di atas;</li><li><b>bukan dalam tenaga buruh</b>: semua yang lain, seperti pelajar sepenuh masa, pesara dan orang yang menjaga keluarga di rumah.</li></ul>
      <p><b>Tenaga buruh</b> ialah mereka yang bekerja ditambah yang menganggur. Dalam sebuah negara hipotesis dengan ${P.pop * P.per} juta orang dewasa (setiap angka ialah ${P.per} juta), ${P.emp * P.per} juta bekerja dan ${P.unemp * P.per} juta menganggur:</p>
      <p>kadar pengangguran = penganggur ÷ tenaga buruh = ${P.unemp} ÷ ${B4.lf} = <b>${pc(B4.rate)}</b>; kadar penyertaan tenaga buruh = tenaga buruh ÷ penduduk dewasa = ${pc(B4.lfpr, 0)}.</p>
      <p>Kemudian ${P.gaveUp * P.per} juta daripada penganggur berhenti mencari, kerana percaya tiada pekerjaan. Mereka ini ialah <b>pekerja yang berputus asa</b> dan keluar daripada tenaga buruh, jadi kadar itu <i>jatuh</i>, kepada ${P.unemp - P.gaveUp} ÷ ${A4.lf} = ${pc(A4.rate)}, walaupun tiada sesiapa mendapat pekerjaan. Kadar rasmi (U-3 BLS) juga mengira pekerja sambilan <b>kurang guna</b> yang mahukan kerja sepenuh masa sebagai bekerja; U-6 yang lebih luas menambahkan mereka semula, bersama pekerja berputus asa dan pekerja lain yang kurang terikat.</p>
    `,
    cam: { target: [ST.labor, 0, -0.6], az: -4, el: 42, dist: 46 }, lit: 'unemployed', look: {}, scene: 'labor',
    fig: "Mengasingkan orang dewasa",
  },
  {
    kicker: '2.3', title: "Jenis-jenis pengangguran", sub: "geseran, struktur, kitaran dan kadar semula jadi",
    body: `
      <p class="lede">Sedikit pengangguran sentiasa wujud, walaupun dalam ekonomi yang sihat; selebihnya datang dan pergi mengikut kitaran perniagaan.</p>
      <p><b>Pengangguran geseran</b>: orang yang berada di antara pekerjaan atau baru memasuki tenaga buruh, sedang mencari padanan yang baik. Seorang graduan yang mencari pekerjaan pertama, seorang pekerja yang berhenti untuk mencari pekerjaan yang lebih baik.</p>
      <p><b>Pengangguran struktur</b>: ketidakpadanan antara kemahiran atau lokasi pekerja dengan pekerjaan yang ada, selalunya selepas teknologi atau perdagangan mengubah sesuatu industri. Ia bertahan lebih lama, dan latihan semula atau berpindah ialah penawarnya.</p>
      <p><b>Pengangguran kitaran</b>: disebabkan oleh kejatuhan jumlah perbelanjaan semasa kemelesetan. Apabila output jatuh, firma memerlukan lebih sedikit pekerja.</p>
      <p><b>Kadar pengangguran semula jadi</b> ialah pengangguran geseran ditambah struktur: kadar apabila pengangguran kitaran ialah sifar. Ekonomi ketika itu berada pada <b>guna tenaga penuh</b>, menghasilkan output potensinya, walaupun kadar pengangguran bukan sifar. Dalam ekonomi hipotesis pada rajah, kadar semula jadi ialah ${M.KIND.fric}% + ${M.KIND.struct}% = ${M.NATURAL.toFixed(1)}%.</p>
      <p>Dalam kemelesetan, kadar sebenar naik melebihi kadar semula jadi (pengangguran kitaran positif). Dalam zaman kemakmuran, kadar itu jatuh di bawahnya: pengangguran kitaran negatif, kerana orang mendapat pekerjaan lebih cepat daripada biasa. Kadar semula jadi itu sendiri boleh berubah mengikut masa, dengan demografi, dasar seperti insurans pengangguran, dan seberapa baik pekerja dan pekerjaan dipadankan.</p>
    `,
    cam: { target: [ST.types - 1.0, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'cyclical', look: {}, scene: 'types',
    fig: "Pengangguran sepanjang kitaran",
  },
  {
    kicker: '2.4', title: "Indeks harga pengguna", sub: "menetapkan harga bakul pasaran yang tetap",
    body: `
      <p class="lede"><b>Indeks harga</b> mengukur kos satu <b>bakul pasaran</b> tetap barangan dan perkhidmatan dalam sesuatu tahun berbanding kosnya dalam <b>tahun asas</b>.</p>
      <div class="eq">indeks harga = kos bakul tahun ini ÷ kos dalam tahun asas × 100</div>
      <p>Indeks tahun asas ialah 100 mengikut takrif. Bakul bulanan sebuah isi rumah hipotesis, dengan harga dalam tiga tahun:</p>
      ${basketTable}
      <p>Indeks tahun 2 ialah ${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}: bakul itu berharga ${pc(M.INFL[1], 0)} lebih tinggi daripada dalam tahun asas. Indeks tahun 3 ialah ${M.CPI[2].toFixed(0)}.</p>
      <p><b>Indeks harga pengguna</b> (CPI), yang diterbitkan setiap bulan oleh BLS, meletakkan harga bagi barangan dan perkhidmatan yang dibeli oleh pengguna bandar, satu kumpulan yang merangkumi lebih 90% penduduk AS. Asas rujukannya ialah 1982–84 = 100, dan pemberat bakulnya datang daripada tinjauan perbelanjaan isi rumah (dikemas kini setiap tahun sejak 2023).</p>
      <p><b>Pendeflasi KDNK</b> (2.6) ialah indeks yang berbeza: ia meliputi segala-galanya dalam KDNK, termasuk pelaburan dan pembelian kerajaan, dan bukan import.</p>
    `,
    cam: { target: [ST.cpi - 1.4, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'year3', look: {}, scene: 'cpi',
    fig: "Satu bakul, tiga tahun",
  },
  {
    kicker: '2.4', title: "Inflasi, diukur", sub: "kadar inflasi, upah benar dan kecenderungan CPI",
    body: `
      <p class="lede"><b>Kadar inflasi</b> ialah peratusan perubahan dalam indeks harga dari satu tempoh ke tempoh seterusnya.</p>
      <div class="eq">kadar inflasi = (indeks tahun ini − indeks tahun lepas) ÷ indeks tahun lepas × 100</div>
      <p>Dari tahun 2 ke tahun 3: (${M.CPI[2].toFixed(0)} − ${M.CPI[1].toFixed(0)}) ÷ ${M.CPI[1].toFixed(0)} × 100 = ${pc(M.INFL[2], 2)}. Bukan 4%: perubahan itu dibahagi dengan indeks tahun sebelumnya, bukan indeks tahun asas. <b>Deflasi</b> ialah paras harga yang menurun (inflasi negatif); <b>disinflasi</b> ialah inflasi yang perlahan tetapi masih positif.</p>
      <p>Indeks harga menukar dolar <b>nominal</b> kepada dolar <b>benar</b> (dolar berkuasa beli tahun asas): nilai benar = nilai nominal ÷ indeks harga × 100. Seorang pekerja yang memperoleh $${$n(M.WAGE.y1)} dalam tahun 1 dan $${$n(M.WAGE.y3)} dalam tahun 3 mendapat kenaikan ${pc(M.WAGE.y3 / M.WAGE.y1 - 1)}, tetapi dalam dolar tahun 1 gaji tahun 3 ialah ${$n(M.WAGE.y3)} ÷ ${M.CPI[2].toFixed(0)} × 100 = $${$n(M.REAL_WAGE)}: pemotongan <b>upah benar</b>.</p>
      <p>CPI cenderung <b>melebihkan</b> kenaikan kos sara hidup:</p>
      <ul><li><b>kecenderungan penggantian</b>: bakul tetap mengabaikan hakikat bahawa orang membeli kurang barang yang menjadi lebih mahal;</li>
      <li><b>perubahan kualiti</b>: sebahagian daripada harga yang lebih tinggi mungkin membeli produk yang lebih baik;</li>
      <li><b>barangan baharu</b>: produk baharu memasuki bakul hanya selepas kelewatan.</li></ul>
      <p>BLS berusaha menangani setiap satu, contohnya dengan menggunakan, sejak 1999, formula yang membenarkan penggantian dalam kategori item (antara jenis epal, misalnya).</p>
    `,
    cam: { target: [ST.cpi + 0.4, 0.2, 0], az: 8, el: 8, dist: 32 }, lit: 'baseline', look: {}, scene: 'cpi',
    fig: "Tahun 2 hingga tahun 3",
  },
  {
    kicker: '2.5', title: "Kos inflasi", sub: "siapa yang untung dan siapa yang rugi",
    body: `
      <p class="lede">Inflasi yang dijangka orang boleh dimasukkan ke dalam kontrak; inflasi <b>yang tidak dijangka</b> memindahkan kuasa beli daripada sesetengah orang kepada orang lain.</p>
      <p><b>Kadar faedah benar</b> ialah apa yang diperoleh pinjaman dari segi kuasa beli: <b>kadar benar = kadar nominal − inflasi</b>. Sebuah bank meminjamkan $${$n(L.amt)} pada kadar nominal ${L.i}%, kedua-dua pihak menjangka inflasi ${L.pe}%, maka kadar benarnya ${M.EXP_REAL}%.</p>
      <p>Jika inflasi sebenarnya ${L.hi}%, kadar benar ialah ${sgn(M.realRate(L.hi))}%: $${$n(L.amt * (1 + L.i / 100))} yang dibayar balik hanya membeli barangan bernilai $${$n(M.repaidReal(L.hi))} hari ini. <b>Peminjam beruntung</b> dan <b>pemberi pinjaman rugi</b>. Jika inflasi ${L.lo}%, pemberi pinjaman beruntung. Rajah ini menunjukkan inflasi sebenar dari ${L.lo}% hingga ${L.hi}%.</p>
      <p>Jadi inflasi yang tidak dijangka <b>merugikan</b> pemberi pinjaman, penyimpan, dan orang yang berpendapatan atau bergaji tetap, dan <b>menguntungkan</b> peminjam serta mereka yang pendapatannya naik bersama harga. <b>Deflasi</b> yang tidak dijangka melakukan sebaliknya, menaikkan beban benar hutang. Faedah Keselamatan Sosial dan sesetengah bon diindeks kepada indeks harga untuk melindungi daripada ini.</p>
      <p>Malah inflasi yang dijangka mempunyai kos: <b>kos menu</b> (menukar harga), <b>kos kasut kulit</b> (usaha untuk menyimpan kurang tunai), dan <b>kos unit akaun</b> (wang menjadi ukuran yang kurang boleh dipercayai, yang menyelewengkan kontrak dan cukai).</p>
    `,
    cam: { target: [ST.costs - 1.4, 0.4, 0], az: -6, el: 6, dist: 46 }, lit: 'seesaw', look: {}, scene: 'costs',
    fig: "Pinjaman, dan inflasi",
  },
  {
    kicker: '2.6', title: "KDNK benar dan nominal", sub: "mengeluarkan kesan kenaikan harga",
    body: `
      <p class="lede"><b>KDNK nominal</b> menilai output pada harga tahun ia dihasilkan; <b>KDNK benar</b> menilainya pada harga tahun asas, jadi ia berubah hanya apabila output berubah.</p>
      <p><b>Pendeflasi KDNK</b> ialah indeks harga yang menghubungkan kedua-duanya:</p>
      <div class="eq">pendeflasi KDNK = KDNK nominal ÷ KDNK benar × 100 &emsp; jadi &emsp; KDNK benar = KDNK nominal ÷ pendeflasi × 100</div>
      <p>Sebuah ekonomi hipotesis, tahun asas ${M.BASE + 1} (bilion $):</p>
      ${gdpTable}
      <p>Dalam tahun asas pendeflasi ialah 100 dan nilai benar sama dengan nominal. Sebelum itu, harga lebih rendah, jadi KDNK benar <i>melebihi</i> nominal; selepas itu, di bawahnya.</p>
      <p>Dari tahun 3 ke tahun 4 KDNK nominal naik ${pc(G4)}, tetapi KDNK benar <i>jatuh</i> ${pc(-R4)}: seluruh kenaikan itu disebabkan harga yang lebih tinggi. Pertumbuhan diukur dalam nilai benar: kadar pertumbuhan KDNK benar = (tahun ini − tahun lepas) ÷ tahun lepas. Kadar inflasi mengikut pendeflasi dalam tahun 4 ialah ${pc(M.DEFL[3] / M.DEFL[2] - 1)}.</p>
      <p>Dibahagi dengan penduduk, KDNK benar per kapita meningkat daripada $${$n(PCAP[0])} kepada $${$n(PCAP[4])} seorang sepanjang lima tahun itu.</p>
    `,
    cam: { target: [ST.real - 0.2, 0.2, 0], az: -5, el: 5, dist: 40 }, lit: 'realgdp', look: {}, scene: 'real',
    fig: "KDNK nominal dan benar",
  },
  {
    kicker: '2.7', title: "Kitaran perniagaan", sub: "pengembangan, puncak, kemelesetan, lembah",
    body: `
      <p class="lede">KDNK benar tidak tumbuh dengan lancar. Ia naik dan turun sekitar trend jangka panjang, iaitu <b>output potensi</b>: apa yang dihasilkan ekonomi pada guna tenaga penuh.</p>
      <p><b>Kitaran perniagaan</b> mempunyai empat fasa:</p>
      <ul><li><b>pengembangan</b>: KDNK benar meningkat, pengangguran menurun;</li>
      <li><b>puncak</b>: kedudukan teratas, tempat pengembangan berakhir;</li>
      <li><b>kemelesetan</b> (pengecutan): KDNK benar menurun, pengangguran meningkat;</li>
      <li><b>lembah</b>: kedudukan terbawah, tempat pemulihan bermula.</li></ul>
      <p>Petua biasa menganggap dua suku berturut-turut KDNK benar yang menurun sebagai kemelesetan. Tarikh rasmi AS datang daripada National Bureau of Economic Research, yang mentakrifkan kemelesetan sebagai “kemerosotan ketara dalam aktiviti ekonomi yang tersebar merentasi ekonomi” dan berlangsung lebih beberapa bulan, serta mengambil kira pekerjaan, pendapatan dan perbelanjaan di samping KDNK. Ia menetapkan kemelesetan 2007–09 dari Disember 2007 hingga Jun 2009 (18 bulan) dan kemelesetan COVID-19 dari Februari hingga April 2020 (dua bulan).</p>
      <p>Dalam ekonomi hipotesis rajah ini, output potensi tumbuh ${M.CY.trend} setahun; output sebenar berayun sekitarnya. Kemelesetan (berlorek) lebih pendek daripada pengembangan, seperti yang berlaku di AS sejak Perang Dunia Kedua.</p>
    `,
    cam: { target: [ST.cycle - 0.3, -0.4, 0], az: -5, el: 5, dist: 46 }, lit: 'actual', look: {}, scene: 'cycle',
    fig: "KDNK benar di sekitar trennya",
  },
  {
    kicker: '2.7', title: "Jurang output dan pengangguran", sub: "di bawah potensi, di atas potensi",
    body: `
      <p class="lede"><b>Jurang output</b> ialah KDNK benar sebenar tolak output potensi. Tandanya memberitahu anda kedudukan ekonomi dalam kitaran.</p>
      <p><b>Jurang negatif (kemelesetan)</b>: output di bawah potensi, merah dalam rajah. Sumber tidak digunakan: pengangguran kitaran adalah positif dan kadar pengangguran melebihi kadar semula jadi. Pada lembah di sini jurangnya −${pc(-gapAtTrough / 100)} daripada potensi dan pengangguran ${d1(uAtTrough)}%.</p>
      <p><b>Jurang positif (inflasi)</b>: output di atas potensi, biru. Pekerja dan kilang digunakan lebih intensif daripada yang boleh bertahan; pengangguran di bawah kadar semula jadi (${d1(uAtPeak)}% pada puncak di sini, dengan jurang +${pc(gapAtPeak / 100)}), dan harga cenderung naik lebih pantas.</p>
      <p>Pada guna tenaga penuh jurang ialah sifar dan pengangguran sama dengan kadar semula jadi. Dalam rajah ini setiap satu mata peratusan jurang menggerakkan pengangguran ${1 / M.OKUN} mata ke arah bertentangan, petua kasar yang dikenali sebagai hukum Okun.</p>
      <p>Pada lengkung kebolehan pengeluaran, ekonomi dengan jurang kemelesetan berada <b>di dalam</b> lengkung: ia boleh menghasilkan lebih banyak kedua-dua barangan dengan apa yang sudah ada. Pertumbuhan output potensi, daripada lebih banyak sumber atau teknologi yang lebih baik, menganjak lengkung ke luar (Bab 1).</p>
    `,
    cam: { target: [ST.cycle - 0.3, -1.6, 0], az: 5, el: 5, dist: 42 }, lit: 'unemp', look: {}, scene: 'cycle',
    fig: "Jurang dan pengangguran",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const flowU = s => M.U(s, 'flow');
const lab = s => { const u = M.U(s, 'labor'); return u > M.LAB.quit[1] && u < M.LAB.back[0] ? A4 : B4; };
const tyNow = s => M.tyT(M.U(s, 'types'));
const piNow = s => M.piAt(M.U(s, 'costs'));
const cyNow = s => M.cyT(M.U(s, 'cycle'));
const item = s => { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1); return M.ITEMS[k]; };
export const PLATES = {
  households: { text: "Isi rumah memiliki faktor pengeluaran (buruh, tanah, modal, keusahawanan). Mereka menjual perkhidmatan mereka dalam pasaran faktor dan membelanjakan pendapatan itu dalam pasaran produk.", facts: () => [["berbelanja (C)", `$${E.C} bilion`], ["pendapatan diterima", `$${M.INC_SUM} bilion`]] },
  firms: { text: "Firma mengambil faktor dalam pasaran faktor dan menjual apa yang dihasilkan dalam pasaran produk. Hasil jualan mereka dibayar sebagai upah, sewa, faedah dan keuntungan.", facts: () => [["hasil daripada jualan akhir", `$${M.GDP} bilion`]] },
  product: { text: "Pasaran produk: barangan dan perkhidmatan yang dijual kepada isi rumah, firma (pelaburan), kerajaan dan orang asing.", facts: () => [["C + I + G + Xn", `$${M.GDP} bilion`]] },
  factor: { text: "Pasaran faktor (sumber): buruh memperoleh upah, tanah sewa, modal faedah, keusahawanan keuntungan.", facts: () => M.INCOME.slice(0, 4).map(r => [r[1], `$${r[2]} bilion`]) },
  money: { text: "Aliran wang, mengikut arah jam: perbelanjaan → hasil firma → bayaran faktor → pendapatan isi rumah → perbelanjaan semula.", facts: s => [["perbelanjaan setakat ini tahun ini", `$${$n(flowU(s) * M.GDP)} bilion`], ["bagi tahun itu", `$${M.GDP} bilion`]] },
  real: { text: "Aliran benar, arah bertentangan: barangan dan perkhidmatan bergerak dari firma ke isi rumah; buruh, tanah dan modal dari isi rumah ke firma.", facts: () => [["KDNK, nilai output akhir", `$${M.GDP} bilion`]] },
  gov: { text: "Kerajaan mengutip cukai, membeli barangan dan perkhidmatan (G, sebahagian daripada KDNK) dan membayar pindahan (bukan sebahagian daripada KDNK: tiada apa yang dibeli).", facts: () => [['G', `$${E.G} bilion`], ['taxes', `$${M.TAX} bilion`], ['transfers', `$${M.TRANSFER} bilion`]] },
  world: { text: "Seluruh dunia yang lain: eksport ialah perbelanjaan orang asing ke atas output kita; import ialah perbelanjaan kita ke atas output mereka.", facts: () => [["eksport X", `$${E.X} bilion`], ["import M", `$${E.M} bilion`], ["eksport bersih", `$${M.XN} bilion`]] },
  chain: { text: "Harga jualan setiap firma: kelabu, apa yang dibelinya daripada peringkat sebelumnya (barangan perantara); merah, nilai ditambahnya.", facts: () => M.CHAIN.map((c, i) => [`${c[0]} (${c[1]})`, `menjual $${c[2]}, menambah $${M.VA[i]}`]) },
  vastack: { text: "Papak merah, disusun bertindan: nilai tambah pada setiap peringkat berjumlah harga barangan akhir. Menjumlahkan semua jualan akan mengira gandum tiga kali.", facts: () => [["nilai ditambah", `${M.VA.join(' + ')} = $${M.CHAIN[2][2]}`], ["semua jualan (pengiraan berganda)", `$${M.ALL_SALES}`]] },
  spend: { text: "Pendekatan perbelanjaan: KDNK = C + I + G + (X − M).", facts: () => [...M.SPEND.map(r => [`${r[0]} ${r[1]}`, `$${r[2]} bilion`]), ['GDP', `$${M.GDP} bilion`]] },
  income: { text: "Pendekatan pendapatan: apa yang dibayar oleh perbelanjaan itu, ditambah susut nilai dan cukai ke atas pengeluaran.", facts: () => [...M.INCOME.map(r => [r[1], `$${r[2]} bilion`]), ['total', `$${M.INC_SUM} bilion`]] },
  belt: { text: "Transaksi tahun ini, satu demi satu. KDNK mengira sesuatu transaksi hanya jika ia membeli barangan atau perkhidmatan akhir yang baharu, dihasilkan di dalam negara pada tahun ini.", facts: s => [['now', item(s)[0]], ['verdict', item(s)[1] ? 'counted' : "tidak dikira"]] },
  bin: { text: "Dikira dalam KDNK: barangan dan perkhidmatan akhir baharu pada harga pasaran, oleh sesiapa yang membelinya: isi rumah (C), firma (I), kerajaan (G), orang asing (X).", facts: () => M.ITEMS.filter(i => i[1]).map(i => [i[0], i[2]]) },
  left: { text: "Tidak dimasukkan dalam KDNK, masing-masing dengan sebab.", facts: () => M.ITEMS.filter(i => !i[1]).map(i => [i[0], i[2]]) },
  adults: { text: "Penduduk awam bukan institusi berumur 16 tahun ke atas: orang yang disusun oleh tinjauan. Setiap rajah mewakili 2 juta orang (andaian).", facts: () => [['adults', `${P.pop * P.per} million`]] },
  nilf: { text: "Bukan dalam tenaga buruh: tiada pekerjaan dan tidak mencari kerja. Pelajar, pesara, suri rumah dan pekerja yang berputus asa.", facts: s => [['people', `${(P.pop - lab(s).lf) * P.per} million`]] },
  employed: { text: "Bekerja: bekerja sekurang-kurangnya satu jam untuk bayaran dalam minggu tinjauan, atau mempunyai pekerjaan tetapi tidak hadir buat sementara. Pekerja separuh masa dikira sebagai bekerja.", facts: () => [['people', `${P.emp * P.per} million`]] },
  unemployed: { text: "Menganggur: tiada pekerjaan, tersedia untuk bekerja, dan aktif mencari kerja dalam empat minggu lepas (atau diberhentikan sementara). Menerima faedah pengangguran tidak diperlukan.", facts: s => { const l = lab(s); return [['unemployed', `${l.lf - P.emp} of ${l.lf}`], ["kadar pengangguran", pc(l.rate)], ["kadar penyertaan", pc(l.lfpr, 0)]]; } },
  kinds: { text: "Geseran (gelap): di antara pekerjaan, sedang mencari. Struktur (cerah): kemahiran atau tempat yang tidak sepadan dengan pekerjaan. Bersama-sama, kadar semula jadi.", facts: () => [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`]] },
  natural: { text: "Kadar semula jadi: pengangguran geseran + struktur, iaitu kadar pada guna tenaga penuh dan output potensi.", facts: () => [["kadar semula jadi", `${M.NATURAL.toFixed(1)}%`]] },
  cyclical: { text: "Pengangguran kitaran: kadar sebenar tolak kadar semula jadi. Positif dalam kemelesetan (merah), negatif dalam ledakan ekonomi (biru).", facts: s => { const t = tyNow(s); return [['year', t.toFixed(1)], ["kadar pengangguran", `${M.urate(t).toFixed(1)}%`], ['cyclical', `${sgn(M.cyc(t), 1)} points`]]; } },
  stack: { text: "Kadar sekarang, sebagai longgokan: geseran + struktur + kitaran. Apabila kitaran negatif, ia dipotong dari atas (biru).", facts: s => { const t = tyNow(s); return [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`], ['cyclical', `${sgn(M.cyc(t), 1)}%`], ['total', `${M.urate(t).toFixed(1)}%`]]; } },
  base: { text: "Bakul pada harga tahun asas (biru). Kosnya ialah pengukur: indeks ialah 100.", facts: () => [...M.BASKET.map(b => [b[0], `$${$n(b[1][0])}`]), ['cost', `$${$n(M.COST[0])}`]] },
  year2: { text: "Bakul yang sama pada harga tahun 2.", facts: () => [['cost', `$${$n(M.COST[1])}`], ['CPI', `${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}`], ["inflasi daripada tahun 1", pc(M.INFL[1])]] },
  year3: { text: "Bakul yang sama pada harga tahun 3. Petrol menjadi lebih murah; bakul secara keseluruhan tidak.", facts: () => [['cost', `$${$n(M.COST[2])}`], ['CPI', M.CPI[2].toFixed(0)], ["inflasi daripada tahun 2", pc(M.INFL[2], 2)]] },
  baseline: { text: "Kos tahun asas, dilukis melintang: indeks setiap tahun ialah kos tahun itu dibahagi kos ini, × 100.", facts: () => [["kos tahun asas", `$${$n(M.COST[0])}`], ['index', '100']] },
  rline: { text: "Kadar faedah benar ke atas pinjaman: kadar nominal tolak inflasi sebenar. Setiap satu mata inflasi mengurangkan satu mata.", facts: s => { const p = piNow(s); return [["inflasi sebenar", `${p.toFixed(1)}%`], ["kadar benar", `${sgn(M.realRate(p), 1)}%`], ["bayaran balik, dalam dolar hari ini", `$${$n(M.repaidReal(p))}`]]; } },
  zones: { text: "Kadar benar dijangka ialah garis melintang. Inflasi melebihi 2% yang dijangka meletakkan kadar benar di bawahnya (peminjam untung, merah); di bawah 2%, di atasnya (pemberi pinjaman untung, biru).", facts: () => [["kadar benar jangkaan", `${M.EXP_REAL}%`]] },
  seesaw: { text: "Pemberi pinjaman (biru) dan peminjam (merah): sesiapa yang untung daripada kejutan inflasi akan meningkat.", facts: s => { const p = piNow(s); return [["inflasi sebenar − inflasi dijangka", `${sgn(p - L.pe, 1)} points`], ['gains', Math.abs(p - L.pe) < 0.05 ? 'neither' : p > L.pe ? 'borrower' : 'lender']]; } },
  nominal: { text: "KDNK nominal: output setiap tahun pada harga tahun itu. Ia meningkat apabila output dan harga meningkat.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${d1(M.NOM[i])} bilion`]) },
  realgdp: { text: "KDNK benar: KDNK nominal ÷ deflator × 100, output setiap tahun pada harga tahun asas.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${M.REAL[i]} bilion (deflator ${M.DEFL[i]})`]) },
  baseyear: { text: "Tahun asas: deflator ialah 100, jadi KDNK nominal dan benar adalah sama.", facts: () => [["tahun asas", `${M.BASE + 1}`], ['GDP', `$${M.REAL[M.BASE]} bilion`]] },
  potential: { text: "Output potensi: KDNK benar apabila pengangguran berada pada kadar semula jadinya. Ia berkembang dengan sumber dan teknologi.", facts: s => [['now', d1(M.potential(cyNow(s)))]] },
  actual: { text: "KDNK benar sebenar, bergerak sekitar trennya: pengembangan hingga puncak, kemelesetan hingga lembah, dan pengembangan semula.", facts: s => { const t = cyNow(s); return [['year', t.toFixed(1)], ["KDNK benar", d1(M.actual(t))], ['phase', M.phaseAt(t)]]; } },
  gaps: { text: "Jurang output = sebenar − potensi. Merah, negatif: jurang kemelesetan. Biru, positif: jurang inflasi.", facts: s => { const t = cyNow(s); return [['gap', `${M.gapPct(t) < 0 ? '−' : '+'}${Math.abs(M.gapPct(t)).toFixed(1)}% daripada potensi`]]; } },
  recessions: { text: "Setiap kemelesetan bermula dari puncak hingga lembah seterusnya.", facts: () => [['peak', `year ${M.PEAK.t.toFixed(1)}`], ['trough', `year ${M.TROUGH.t.toFixed(1)}`]] },
  unemp: { text: "Pengangguran bergerak bertentangan dengan output: di atas kadar semula jadi (garis kelabu) apabila output di bawah potensi, di bawahnya apabila output di atas potensi.", facts: s => { const t = cyNow(s); return [['unemployment', `${M.ucyc(t).toFixed(1)}%`], ["kadar semula jadi", `${M.NATURAL.toFixed(1)}%`]]; } },
};
