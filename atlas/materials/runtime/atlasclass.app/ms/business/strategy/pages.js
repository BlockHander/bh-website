// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; Juniper Coffee and all its figures are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pc } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const F0 = M.FIN[0], F1 = M.FIN[1];
const finTable = tbl(['', F0.yr, F1.yr], [
  ['revenue', usd(F0.rev), usd(F1.rev)],
  ["kos barangan dijual (COGS)", usd(F0.cogs), usd(F1.cogs)],
  ["<b>keuntungan kasar</b>", usd(F0.gp), usd(F1.gp)],
  ["margin untung kasar", pc(F0.gpm), pc(F1.gpm)],
  ["perbelanjaan operasi", usd(F0.opex), usd(F1.opex)],
  ["<b>keuntungan operasi</b>", usd(F0.op), usd(F1.op)],
  ["margin untung operasi", pc(F0.opm), pc(F1.opm)],
  ["aliran tunai (perubahan dalam tunai)", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "tahun ini", "tahun lepas", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "bagaimana gaji ditetapkan", `bayaran pada ${M.CROSS} unit`], [
  ["upah sejam", `$${M.PAY.wage} sejam × ${M.PAY.hours} jam`, usd(M.payHourly())],
  ["gaji tahunan", `${usd(M.PAY.salary)} setahun ÷ ${M.PAY.weeks} minggu`, usd(M.paySalary())],
  ["kadar sekeping", `$${M.PAY.piece} seunit yang dibuat`, usd(M.payPiece(M.CROSS))],
  ['commission', `$${M.PAY.base} asas + $${M.PAY.comm} seunit yang dijual`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "setahun"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>jumlah pampasan</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "kos pelaburan", "keuntungan tambahan setahun", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A: kafe", "B: aplikasi"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>jumlah berpemberat</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "kuat apabila", "lemah apabila"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>dalaman</b>", `<b>Kekuatan</b>: ${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>Kelemahan</b>: ${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>luaran</b>", `<b>Peluang</b>: ${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>Ancaman</b>: ${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Pengurusan dan strategi", sub: "memimpin, mengukur, memutuskan",
    body: `
      <p class="lede">Melancarkan perniagaan hanyalah permulaan. Setelah ia berjalan, para pemimpinnya perlu mengurusnya: menyusun orang yang melakukan kerja, mengukur prestasinya, dan memutuskan hala tuju seterusnya.</p>
      <p>Bab ini mengikuti satu perniagaan melalui semua itu: ${M.BIZ}, sebuah pemanggang kopi serantau hipotetikal dengan ${M.CAFES} kafe dan satu barisan kopi yang dihantar ke pejabat. Rajah menunjukkan kitaran yang dijalankan setiap pengurus, daripada merancang kepada menilai dan kembali kepada merancang.</p>
      <p>Bab ini mempunyai empat bahagian, mengikut susunan kursus AP: bagaimana pengurus memimpin, mengambil, membayar dan mengekalkan pekerja (4.1); bagaimana petunjuk prestasi utama dan penanda aras menunjukkan sama ada perniagaan berada di landasan yang betul (4.2); bagaimana strategi dipilih dan keputusan dibuat dengan model PACED (4.3); dan dua rangka kerja untuk menilai pasaran dan kedudukan sesebuah perniagaan di dalamnya, Lima Daya Porter dan analisis SWOT (4.4).</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "Kitaran pengurusan",
  },
  {
    kicker: '4.1', title: "Fungsi pengurusan", sub: "merancang, mengatur, memimpin, menilai",
    body: `
      <p class="lede"><b>Pengurusan</b> ialah proses merancang, mengatur, memimpin dan menilai bagaimana sesebuah perniagaan menggunakan <b>sumber manusia, kewangan dan fizikalnya</b> untuk memenuhi matlamat dan objektifnya.</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>: ${f.what}. Di ${M.BIZ}: ${f.eg}.</li>`).join('')}</ul>
      <p>Pengurusan bukan kerja seorang sahaja. Ia merangkumi keputusan, tindakan dan kepimpinan pengurus di <b>setiap peringkat</b>: pemimpin eksekutif yang menetapkan hala tuju seluruh perniagaan, pengurus yang mengendalikan jabatannya, dan penyelia yang mengarahkan kerja harian.</p>
      <p>Pengurus yang mengetuai <b>jabatan khusus</b> (operasi, pemasaran, kewangan, sumber manusia) menyelaraskan kerja pekerja mereka supaya kekal sejajar dengan <b>visi dan misi</b> perniagaan. Dalam rajah, satu arahan mengalir ke bawah satu jabatan dengan warna merah dan satu laporan kembali ke atas dengan warna biru, di bawah misi yang dikhidmati oleh setiap jabatan.</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "Carta organisasi",
  },
  {
    kicker: '4.1', title: "Kepimpinan dan komunikasi", sub: "pasukan, konflik, motivasi, maklum balas",
    body: `
      <p class="lede">Pemimpin dan pengurus menghabiskan banyak masa berbincang dengan orang lain: ${M.STAKE.slice(0, -1).join(', ')} dan ${M.STAKE.at(-1)}. Itulah sebabnya perniagaan menghargai kemahiran kepimpinan dan komunikasi.</p>
      <p><b>Kemahiran kepimpinan</b> utama termasuk:</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Motivasi penting kerana <b>pekerja yang bermotivasi</b> lebih produktif, lebih cenderung untuk kekal, dan lebih cenderung membina hubungan yang kukuh dengan pelanggan, rakan sekerja dan pasukan. Semua itu terserlah dalam prestasi perniagaan.</p>
      <p><b>Kemahiran komunikasi</b> utama, bagi pemimpin, pengurus dan pekerja sama-sama, termasuk ${M.TALK_SKILLS.slice(0, -1).join(', ')}, dan ${M.TALK_SKILLS.at(-1)}. Dalam rajah, pengurus menghantar mesej kepada setiap pihak berkepentingan secara bergilir (merah) dan menerima maklum balas mereka (biru): komunikasi berjalan dua hala.</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "Seorang pengurus dan pihak berkepentingan",
  },
  {
    kicker: '4.1', title: "Mengambil pekerja untuk kecekapan teras", sub: "siapa yang melakukan kerja, dan bagaimana mereka mempelajarinya",
    body: `
      <p class="lede">Pemimpin dan pengurus mengambil pekerja untuk melakukan <b>kerja harian</b> sesebuah perniagaan: mengeluarkan dan menyediakan produknya, memasarkan kepada pelanggan, membuat jualan dan menguruskan kewangannya.</p>
      <p>Oleh sebab tugasnya berbeza, perniagaan memerlukan pekerja dengan <b>pelbagai kecekapan teras</b>, pengalaman dan latar belakang. ${M.BIZ} memerlukan pemanggang yang dapat mengawal kualiti, barista yang dapat berkhidmat, seorang wakil jualan yang dapat berunding dengan pejabat. Sesetengah tugas boleh <b>dialih daya</b> kepada firma lain, terutamanya yang berada di luar kecekapan teras atau aktiviti operasi perniagaan: dalam rajah, gaji dan pemanduan penghantaran berada di luar dinding.</p>
      <p>Mengambil atau membangunkan pekerja mahir adalah penting untuk <b>daya maju</b>. Pekerja yang kurang kemahiran atau latihan mungkin menghasilkan produk yang cacat atau memberikan perkhidmatan yang lemah, dan perniagaan boleh kehilangan pelanggan, reputasi jenama dan hasil. Sesetengah kemahiran jarang ada atau memerlukan latihan yang lama, jadi sukar untuk diambil.</p>
      <p>Latihan boleh datang daripada ${M.TRAINING.slice(0, -1).join(', ')} atau ${M.TRAINING.at(-1)}.</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "Kerja, di dalam dan di luar",
  },
  {
    kicker: '4.1', title: "Membayar pekerja", sub: "susunan kerja dan skim saguhati",
    body: `
      <p class="lede">Perniagaan mengambil sesetengah pekerja <b>sepenuh masa</b> dan yang lain <b>separuh masa</b>, sebagai pekerja <b>sementara</b>, atau secara <b>kontrak</b>, dan membayar mereka dengan cara yang berbeza.</p>
      ${payTable}
      <p>Rajah memplotkan satu minggu hipotetikal. Bayaran setiap jam dan gaji tidak berubah mengikut keluaran; bayaran <b>kadar sekeping</b> (jumlah tetap bagi setiap unit yang dibuat) dan <b>komisen</b> (sebahagian daripada apa yang dijual pekerja) meningkat bersamanya, jadi ia memberi ganjaran kepada usaha, tetapi membayar sedikit pada minggu yang perlahan. Dengan nombor ini, bayaran setiap jam, kadar sekeping dan komisen semuanya membayar ${usd(M.payHourly())} pada ${M.CROSS} unit. <b>Perkongsian keuntungan</b> membayar pekerja sebahagian daripada keuntungan perniagaan: ${pc(M.SHARE.pct)} daripada keuntungan operasi ${M.BIZ} sebanyak ${usd(F1.op)}, dibahagikan kepada ${M.SHARE.staff} kakitangan, akan menjadi ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)} seorang.</p>
      <p>Skim yang digunakan sesebuah perniagaan bergantung pada industri, peranan, peraturan undang-undang (gaji minimum persekutuan ialah $${M.MIN_WAGE.toFixed(2)} sejam sejak 2009; banyak negeri menetapkan yang lebih tinggi) dan sejauh mana ia perlu <b>menawar lebih tinggi daripada pesaing</b> untuk mendapatkan pekerja yang baik. Majikan umumnya menetapkan gaji dengan menimbang <b>pendidikan, kemahiran dan produktiviti</b>.</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "Bayaran mingguan berbanding keluaran",
  },
  {
    kicker: '4.1', title: "Faedah dan pengekalan", sub: "jumlah saguhati, dan mengapa mengekalkan orang berbaloi",
    body: `
      <p class="lede">Bayaran lebih daripada upah atau gaji. Saguhati boleh termasuk <b>faedah</b>: caruman kepada insurans kesihatan, skim simpanan persaraan dan skim simpanan kesihatan, insurans hilang upaya, bayaran balik pendidikan dan cuti bergaji.</p>
      ${compTable}
      <p>Bagi pengurus kedai hipotetikal ini, faedah menambah ${usd(M.BENEFITS)} kepada gaji ${usd(M.COMP[0].v)}, serta ${M.PTO_DAYS} hari cuti bergaji.</p>
      <p>Perniagaan menggunakan <b>insentif</b> seperti kenaikan gaji, kenaikan pangkat dan bonus untuk memotivasikan dan mengekalkan pekerja, kerana mengekalkan pekerja yang baik biasanya lebih murah daripada mengambil dan melatih yang baharu. Dalam rajah, menggantikan seorang pengurus menelan kos ${usd(M.REPLACE_TOTAL)} (${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}), manakala kenaikan gaji ${M.KEEP[0].k.match(/\d+%/)[0]} dan bonus menelan kos ${usd(M.KEEP_TOTAL)}.</p>
      <p>Bukan semua ganjaran berbentuk wang. Perniagaan juga memotivasikan dan mengekalkan pekerja dengan ${M.INTANGIBLE.slice(0, -1).join(', ')}, dan ${M.INTANGIBLE.at(-1)}.</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "Jumlah saguhati; menggantikan berbanding mengekalkan",
  },
  {
    kicker: '4.2', title: "Petunjuk prestasi utama", sub: "data yang mengukur kemajuan ke arah matlamat",
    body: `
      <p class="lede"><b>Petunjuk prestasi utama</b> (KPI) ialah titik data yang digunakan untuk mengukur prestasi sesebuah perniagaan: kemajuannya ke arah matlamat jangka pendek dan panjang, dan sejauh mana strateginya berkesan.</p>
      <p>Pengurus memilih KPI yang berkaitan dengan <b>misi dan matlamat</b> mereka, dengan <b>keuntungan</b>, dan dengan kekal <b>berdaya saing dan berdaya maju</b> dalam jangka panjang. Jadi KPI berbeza antara perniagaan dan antara industri: pemanggang kopi menjejaki cawan dan penghantaran, firma perisian menjejaki pelanggan dan masa henti.</p>
      <p>Rajah ialah papan pemuka ${M.BIZ}: satu KPI bagi setiap jenis matlamat, berbanding sasarannya. Tolok biru mencapai sasaran; yang merah tidak mencapainya.</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>KPI hanya berguna jika diukur dengan cara yang sama setiap kali dan seseorang bertindak berdasarkannya: sasaran yang tidak tercapai ialah soalan untuk pengurusan, bukan sekadar nombor.</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "Papan pemuka KPI",
  },
  {
    kicker: '4.2', title: "KPI kewangan", sub: "hasil, margin, aliran tunai",
    body: `
      <p class="lede">Perniagaan memantau <b>kesihatan kewangan</b> mereka dengan KPI seperti hasil, kos barangan dijual (COGS), keuntungan kasar dan margin keuntungan kasar, perbelanjaan operasi, keuntungan operasi dan margin keuntungan operasi, serta aliran tunai.</p>
      ${finTable}
      <p><b>Keuntungan kasar</b> = hasil − COGS; <b>margin keuntungan kasar</b> membahagikannya dengan hasil: ${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}. <b>Keuntungan operasi</b> juga menolak perbelanjaan operasi (gaji, sewa, pemasaran): ${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}, <b>margin keuntungan operasi</b> sebanyak ${pc(F1.opm)}.</p>
      <p>Kedua-dua margin meningkat tahun ini, jadi setiap dolar jualan mengekalkan lebih banyak keuntungan. Tetapi <b>aliran tunai</b> menjadi negatif, kerana ${M.BIZ} membayar ${usd(M.ROASTER)} secara tunai untuk pemanggang kedua. Perniagaan yang untung masih boleh kekurangan tunai, sebab itulah pengurus menjejaki kedua-duanya.</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "Hasil dua tahun, dibahagikan",
  },
  {
    kicker: '4.2', title: "KPI pelanggan dan operasi", sub: "kos pemerolehan, nilai seumur hidup, penghantaran tepat pada masanya",
    body: `
      <p class="lede">Perniagaan mengukur kemajuan ke arah matlamat <b>pemasaran dan jualan</b> dengan KPI seperti kos pemerolehan pelanggan, nilai seumur hidup pelanggan, penilaian kepuasan, pengekalan, jumlah jualan dan bahagian pasaran.</p>
      <ul>
        <li><b>Kos pemerolehan pelanggan</b> (CAC): perbelanjaan pemasaran ÷ pelanggan baharu = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}.</li>
        <li><b>Nilai seumur hidup pelanggan</b> (CLV): apa yang dijangka dibelanjakan seorang pelanggan sepanjang hubungan itu, $${M.CUST.order} sepesanan × ${M.CUST.visits} pesanan setahun × ${M.CUST.years} tahun = ${usd(M.CLV)}. CLV yang jauh melebihi CAC bermakna setiap pelanggan baharu berbaloi untuk diraih.</li>
        <li><b>Pengekalan</b>: ${M.CUST.kept} daripada ${M.CUST.start.toLocaleString('en-US')} ahli kesetiaan masih membeli setahun kemudian, ${pc(M.RETAIN)}; <b>kepuasan</b> ${M.CUST.sat.toFixed(1)} daripada 5.</li>
        <li><b>Bahagian pasaran</b>: ${usd(F1.rev)} daripada pasaran tempatan ${usd(M.MKT.size)}, ${pc(M.SHARE_MKT)}.</li>
      </ul>
      <p>Matlamat <b>operasi</b> mempunyai KPI tersendiri: <b>kos seunit</b> (COGS ÷ cawan = ${M.usd2(M.UNIT_COST)} secawan), <b>kos penghantaran</b> (${M.usd2(M.DELIV_EACH)} sepenghantaran), <b>ketepatan pesanan</b> (${M.OPS.right.toLocaleString('en-US')} daripada ${M.OPS.orders.toLocaleString('en-US')} betul, ${pc(M.ACCURACY)}) dan <b>peratusan penghantaran tepat pada masanya</b> (${pc(M.ON_TIME)}: dalam rajah, ${M.LATE} daripada setiap ${M.GRID} lewat).</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "Kos dan nilai seorang pelanggan; lima puluh penghantaran",
  },
  {
    kicker: '4.2', title: "Penanda aras", sub: "berbanding masa lalu, berbanding industri",
    body: `
      <p class="lede"><b>Penanda aras</b> ialah titik rujukan yang digunakan untuk membandingkan data dengan satu piawai. Ia boleh bersifat <b>dalaman</b>, daripada sejarah perniagaan sendiri, atau <b>luaran</b>, daripada piawaian industri.</p>
      ${benchTable}
      <p>Perniagaan membandingkan KPI dengan penanda aras untuk menilai prestasi berbanding piawai yang diketahui, dan kedua-dua jenis itu boleh tidak sepakat. Margin kasar ${M.BIZ} mengatasi margin tahun lepas (${pc(F0.gpm)}) tetapi ketinggalan berbanding ${pc(M.BENCH[0].ind)} industri; kadar tepat pada masanya merosot daripada tahun lepas tetapi masih mengatasi industri. Dalam rajah, tanda dakwat ialah tahun lepas, tanda biru ialah industri, dan palang merah berada di bawah penanda aras industri.</p>
      <p>Arah itu penting: bagi kebanyakan KPI lebih tinggi lebih baik, tetapi bagi kos seperti kos pemerolehan pelanggan, lebih rendah lebih baik, jadi ${usd(M.CAC)} berbanding ${usd(M.BENCH[3].ind)} industri ialah keputusan yang baik walaupun ia naik daripada ${usd(M.BENCH[3].last)}.</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "Empat KPI berbanding dua penanda aras",
  },
  {
    kicker: '4.3', title: "Strategi dan taktik", sub: "rancangan untuk mencapai matlamat",
    body: `
      <p class="lede"><b>Strategi</b> ialah rancangan atau pendekatan untuk mencapai matlamat. Strategi perniagaan menerangkan bagaimana perniagaan akan mencapai matlamat seperti <b>kelebihan daya saing</b>, memenuhi misinya, meningkatkan hasil, mengurangkan kos atau meningkatkan keuntungan.</p>
      <p>Perniagaan mengejar strategi yang berbeza kerana mereka berbeza dari segi keupayaan, landskap persaingan dan industri. Matlamat ${M.BIZ} ialah menaikkan margin keuntungan operasinya daripada ${pc(M.GOAL.from)} kepada ${pc(M.GOAL.to)} dalam ${M.GOAL.years} tahun; strateginya ialah untuk ${M.STRAT}.</p>
      <p>Strategi yang jelas membolehkan perniagaan <b>menggerakkan dan menyelaraskan sumbernya</b> pada satu matlamat atau cabaran, yang menjadikan kejayaan lebih berkemungkinan. Strategi itu kemudian membimbing keputusan dan pemilihan <b>taktik</b>, tindakan yang memajukannya:</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>Untuk menentukan strategi, menilai sama ada ia berjaya dan mengubahnya, perniagaan mengenal pasti, mengumpul dan menjejaki <b>data</b> tentang ${M.DATA.slice(0, -1).join(', ')} dan ${M.DATA.at(-1)}. Dalam rajah, hasil mengalir kembali daripada setiap taktik melalui data kepada strategi.</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "Matlamat, strategi, taktik, data",
  },
  {
    kicker: '4.3', title: "Model PACED", sub: "cara membuat keputusan secara berfikir",
    body: `
      <p class="lede">Pengurus, dan individu, sering menggunakan <b>proses berfikir</b> untuk keputusan besar: menentukan masalah, membangunkan alternatif, menetapkan kriteria, dan menilai alternatif untuk memutuskan yang terbaik. <b>Model PACED</b> menamakan lima langkahnya.</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>Susunan itu penting. Menetapkan <b>kriteria sebelum</b> menilai menghalang pengurus daripada memilih dahulu lalu mencari sebab kemudian, dan menyenaraikan sekurang-kurangnya dua <b>alternatif</b> sebenar menghalang keputusan itu menjadi sekadar ya atau tidak kepada idea pertama.</p>
      <p>Soalan Keputusan Perniagaan dalam peperiksaan AP mengikut langkah yang sama: ia memberikan sebuah perniagaan, satu masalah atau peluang dan dua alternatif, lalu meminta kriteria, perbandingan dengan bukti, dan satu cadangan.</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "Masalah, alternatif, kriteria, penilaian, keputusan",
  },
  {
    kicker: '4.3', title: "Kriteria keputusan dan ROI", sub: "kos dan faedah yang boleh dikira dan yang tidak ketara",
    body: `
      <p class="lede"><b>Kriteria membuat keputusan</b> ialah kos dan faedah utama yang ditimbang dalam sesuatu keputusan. Ada yang <b>boleh dikira</b>, seperti kesan terhadap kos pengeluaran, jumlah jualan dan keuntungan; ada yang <b>tidak ketara</b>, seperti kesan terhadap reputasi, misi dan nilai teras.</p>
      <p>Kriteria biasanya termasuk satu yang bersifat kewangan: pilihan mana yang memberikan <b>pulangan atas pelaburan</b> (ROI) terbesar, iaitu keuntungan tambahan yang dijana oleh sesuatu pelaburan dibahagikan dengan kosnya.</p>
      ${roiTable}
      <p>ROI A ialah ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}; ROI B ialah ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}. A menambah lebih banyak keuntungan dalam dolar, tetapi B memperoleh lebih banyak bagi setiap dolar yang dilaburkan.</p>
      <p>Kriteria lain ialah:</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "Kos, keuntungan tambahan dan ROI",
  },
  {
    kicker: '4.3', title: "Menimbang alternatif", sub: "rangka kerja, pertukaran dan data yang tidak sempurna",
    body: `
      <p class="lede">Pengurus menggunakan <b>rangka kerja strategik</b> untuk menilai alternatif: rangka kerja itu membolehkan sesebuah perniagaan menimbang secara sistematik pemboleh ubah dalaman dan luaran bagi setiap pilihan berbanding matlamat dan strategi jangka panjangnya. Matriks keputusan berpemberat ialah salah satu yang paling mudah.</p>
      ${matTable}
      <p>Setiap skor didarab dengan pemberat kriterianya dan hasil darabnya dicampurkan: A mendapat ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}, dan B mendapat ${M.TOT0.B.toFixed(1)}. B menang, dengan kelebihan tipis.</p>
      <p>Tetapi kriteria itu saling <b>bercanggah</b>, dan seseorang perlu memutuskan sejauh mana setiap satu diambil kira. Dalam rajah, pemberat bagi jenama dan misi naik kepada ${M.W1[1].toFixed(1)} dan pemberat bagi ROI turun kepada ${M.W1[0].toFixed(1)}: jumlah A naik kepada ${M.TOT1.A.toFixed(1)} dan jumlah B turun kepada ${M.TOT1.B.toFixed(1)}. Jawapannya berbalik kira-kira satu pertiga jalan merentas.</p>
      <p>Pengurus sering perlu mengutamakan kriteria yang bercanggah dengan <b>data yang terhad atau tidak sempurna</b>, di sini keuntungan yang diunjurkan dan skor yang diagak, jadi keputusan yang teliti pun boleh ternyata salah. Proses yang baik menjadikan penaakulan itu kelihatan, supaya ia boleh disemak dan disemak semula apabila data masuk.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "Matriks keputusan berpemberat",
  },
  {
    kicker: '4.4', title: "Lima Daya Porter", sub: "betapa sukarnya mengaut keuntungan dalam sesuatu pasaran",
    body: `
      <p class="lede"><b>Lima Daya Porter</b>, yang dikemukakan oleh Michael Porter dari Harvard Business School dalam <i>Harvard Business Review</i> pada 1979, ialah rangka kerja untuk menilai keamatan persaingan, daya tarikan dan potensi keuntungan sesuatu pasaran. Sesebuah perniagaan boleh menggunakannya untuk memutuskan pasaran baharu mana yang hendak dimasuki, atau strategi harga mana yang hendak diguna pakai.</p>
      <p>Setiap daya menerangkan bagaimana kuasa sesuatu kumpulan boleh mengancam keupayaan sesebuah perniagaan untuk bersaing:</p>
      <ul>
        <li><b>Persaingan antara pesaing</b>: betapa sengitnya perniagaan sedia ada bersaing, ditentukan oleh bilangan pesaing, sejauh mana produk mereka berbeza, dan berapa banyak kuasa penetapan harga yang mereka miliki. Biasanya ia daya yang paling kuat.</li>
        <li><b>Ancaman pemain baharu</b>: betapa mudahnya perniagaan baharu memasuki pasaran, ditentukan oleh <b>halangan kemasukan</b>.</li>
        <li><b>Ancaman produk pengganti</b>: produk yang memenuhi keperluan pelanggan yang sama tetapi bukan pesaing langsung, seperti membancuh kopi di rumah bagi sebuah kafe.</li>
        <li><b>Kuasa pelanggan</b>: kuasa pembeli untuk menekan harga ke bawah, dibentuk oleh bilangan pelanggan, kos pemerolehan, dan <b>kos penukaran</b>, iaitu kos wang dan psikologi untuk menukar produk atau jenama.</li>
        <li><b>Kuasa pembekal</b>: keupayaan penyedia sumber untuk menaikkan kos input, iaitu harga bahan mentah dan komponen. Tahap persaingan dalam pasaran sumber menentukan sebanyak mana kuasa yang dimiliki pembekal.</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "Lima daya mengelilingi pasaran",
  },
  {
    kicker: '4.4', title: "Membaca lima daya", sub: "daya yang kuat, pasaran yang kurang menarik",
    body: `
      <p class="lede">Sesuatu pasaran <b>kurang menarik</b> apabila daya persaingan kuat, kerana ia mengurangkan potensi keuntungan, dan <b>lebih menarik</b> apabila daya itu lemah.</p>
      ${forceTable}
      <p>Untuk menilai setiap daya, sesebuah perniagaan bertanya: berapa ramai pesaing langsung, dan sejauh mana serupa produk mereka? Setinggi mana halangan kemasukan? Semudah mana pelanggan dapat memenuhi keperluan itu dengan cara lain? Berapa ramai pelanggan, berapa besar bahagian setiap seorang, dan berapa kos mereka untuk bertukar? Berapa ramai pembekal yang boleh digunakan, dan berapa kos untuk bertukar?</p>
      <p>Pasaran kopi tempatan ${M.BIZ} mendapat skor ${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}, daripada 5 setiap satu: ${M.FORCE_SUM} daripada 25. Persaingan, kemasukan dan pengganti kuat; pelanggan ramai dan kecil, jadi lemah; pembekal berada di tengah-tengah. Dalam rajah setiap daya menyapu daripada lemah kepada kuat bergilir-gilir, dan blok di tengah, iaitu apa yang tinggal untuk dibuat, mengecil apabila daya-daya itu bertambah.</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "Setiap daya, lemah kepada kuat",
  },
  {
    kicker: '4.4', title: "Analisis SWOT", sub: "kekuatan, kelemahan, peluang, ancaman",
    body: `
      <p class="lede"><b>Analisis SWOT</b> ialah rangka kerja untuk menilai faktor dalaman dan luaran yang menjejaskan keupayaan sesebuah perniagaan mencapai matlamatnya dan kekal berdaya saing.</p>
      <ul>
        <li><b>Kekuatan</b> ialah kelebihan dalaman: kecekapan teras, pengiktirafan jenama, harta intelek, mutu produk, dana yang mencukupi, pekerja mahir, rantaian bekalan yang cekap.</li>
        <li><b>Kelemahan</b> ialah kekurangan dalaman: ketiadaan kecekapan teras, pengiktirafan jenama yang rendah, kecacatan produk, dana terhad, sukar mengambil kakitangan mahir, perkhidmatan pelanggan yang lemah, teknologi lapuk, risiko rantaian bekalan.</li>
        <li><b>Peluang</b> ialah faktor luaran di luar kawalan perniagaan yang mungkin membantunya: pertumbuhan pasaran, persaingan yang berkurang, teknologi baharu, perubahan kawal selia kerajaan yang menguntungkan.</li>
        <li><b>Ancaman</b> ialah faktor luaran di luar kawalannya yang mungkin merugikannya: kos input yang meningkat, bencana alam, peraturan yang tidak menguntungkan, dan <b>inovasi yang mengganggu</b> yang mengubah cara pelanggan memenuhi keperluan mereka.</li>
      </ul>
      <p>Ujian untuk menyusun sesuatu faktor ialah dua soalan: adakah ia di dalam perniagaan atau di luar, dan adakah ia membantu atau memudaratkan? Rajah itu menyusun faktor ${M.BIZ} ke dalam grid satu demi satu.</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "Grid SWOT",
  },
  {
    kicker: '4.4', title: "Menggunakan SWOT", sub: "daripada grid kepada strategi",
    body: `
      <p class="lede">Analisis SWOT meneliti <b>keupayaan dalaman</b> sesebuah perniagaan (sumber kewangan, fizikal dan manusia, serta aset tidak ketara seperti pengiktirafan jenama, reputasi dan harta intelek) dan memutuskan sama ada setiap satu ialah kekuatan atau kelemahan dengan membandingkannya dengan pesaing, penanda aras industri, prestasi lalu dan dunia luar.</p>
      <p>Ia menilai <b>faktor luaran</b> (saiz potensi pasaran, citarasa pelanggan, faktor <b>PESTEL</b>, iaitu ${M.PESTEL.slice(0, -1).join(', ')} dan ${M.PESTEL.at(-1)}, serta Lima Daya Porter) untuk memutuskan sama ada iklimnya menggalakkan.</p>
      ${swotTable}
      <p>Hasilnya mendorong keputusan strategik: <b>membina atas</b> kekuatan, <b>menangani</b> kelemahan, <b>memanfaatkan</b> peluang dan <b>bertindak balas terhadap</b> ancaman. Bagi ${M.BIZ}:</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "Daripada SWOT kepada tindakan",
  },
];

export const PLATES = {
  functions: { text: "Empat fungsi pengurusan, sebagai stesen pada satu gelung: menilai kembali kepada merancang.", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "Apa yang diarahkan pengurusan: sumber manusia (pekerja), sumber kewangan (wang) dan sumber fizikal (peralatan, bangunan).", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "wang, kredit" : "pemanggang, kafe, van"]) },
  work: { text: "Pengurusan sedang bekerja, mengikut kitaran.", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "Ketua eksekutif memimpin seluruh perniagaan dan bertanggungjawab kepada pemiliknya.", facts: () => [['level', 'executive']] },
  mission: { text: "Visi dan misi yang menjadi sandaran kerja setiap jabatan.", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "Pengurus jabatan mengetuai jabatan khusus dan menyelaraskan kerja pekerja mereka.", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "Penyelia mengarahkan kerja harian pekerja yang melapor kepada mereka.", facts: () => [['level', "barisan hadapan"]] },
  links: { text: "Barisan pelaporan: setiap orang melapor kepada seorang pengurus di atas.", facts: () => [] },
  flow: { text: "Satu arahan mengalir ke bawah satu jabatan (merah); satu laporan kembali ke atas (biru).", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "Seorang pemimpin berkomunikasi dengan setiap pihak berkepentingan: bercakap dengan jelas dan meyakinkan, mendengar, dan bertindak berdasarkan maklum balas.", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "Orang yang berurusan dengan pemimpin sesebuah perniagaan.", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "Satu mesej keluar (merah) dan maklum balas kembali (biru).", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}: kerja yang dilakukannya sendiri ialah tempat kecekapan terasnya terletak.`, facts: () => [["tugas di dalam", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "Kerja harian, setiap tugas memerlukan satu kecekapan.", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["dilakukan oleh", t.who], ['competency', t.comp]]; } },
  staff: { text: "Pekerja diambil untuk, atau dilatih dalam, kecekapan yang diperlukan setiap tugas.", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "Kerja di luar kecekapan teras, dibeli daripada firma lain.", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "Bayaran setiap jam (dakwat), gaji (kelabu) dan komisen (biru) untuk satu minggu hipotetikal.", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `Bayaran kadar sekeping: $${M.PAY.piece} bagi setiap unit yang dibuat. Ia membayar paling banyak pada minggu sibuk dan paling sedikit pada minggu perlahan.`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "Keluaran minggu itu, daripada perlahan kepada sibuk.", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "Jumlah saguhati: gaji tambah faedah. Hipotetikal.", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "Kos untuk menggantikan seorang pengurus yang berhenti. Hipotetikal.", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "Kos untuk mengekalkan seorang: kenaikan gaji dan bonus. Hipotetikal.", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `KPI ${M.BIZ}, satu bagi setiap jenis matlamat.`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)} (sasaran ${d.fmt(d.target)})`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `Matlamat ${d.k}, diukur melalui ${d.kpi}. ${M.met(d) ? "Sasaran tercapai." : "Sasaran tidak tercapai."}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "Hasil setiap tahun dipecahkan kepada COGS, perbelanjaan operasi dan keuntungan operasi.", facts: () => M.FIN.map(y => [y.yr, `hasil ${usd(y.rev)}, COGS ${usd(y.cogs)}, perbelanjaan operasi ${usd(y.opex)}`]) },
  opprofit: { text: "Keuntungan operasi: hasil − COGS − perbelanjaan operasi.", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}, margin ${pc(y.opm)}`]) },
  cash: { text: "Aliran tunai: perubahan dalam tunai sepanjang tahun. Keuntungan dan tunai bukan perkara yang sama.", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "Kos pemerolehan pelanggan: perbelanjaan pemasaran ÷ pelanggan baharu.", facts: () => [['spending', usd(M.CUST.spend)], ["pelanggan baharu", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "Nilai seumur hidup pelanggan: pesanan purata × pesanan setahun × tahun, dibina di sini tahun demi tahun.", facts: () => [['order', `$${M.CUST.order}`], ["setahun", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `Penghantaran tepat pada masanya, ${M.GRID} sekali: yang lewat berwarna merah.`, facts: () => [["tepat pada masanya", pc(M.ON_TIME)], ["ketepatan pesanan", pc(M.ACCURACY)], ["kos sepenghantaran", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "KPI tahun ini, masing-masing pada skalanya sendiri.", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["tahun ini", b.fmt(b.v)], ["berbanding tahun lepas", M.beats(b, b.last) ? 'better' : 'worse'], ["berbanding industri", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "Penanda aras dalaman: masa lalu perniagaan itu sendiri.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "Penanda aras luaran: piawai industri.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "Matlamat yang dikhidmati oleh strategi.", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "Strategi: bagaimana perniagaan akan mencapai matlamat.", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "Taktik: tindakan yang melaksanakan strategi.", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "Data yang menentukan, menilai dan mengubah suai strategi.", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "Model PACED: lima langkah keputusan secara berfikir.", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "Dua alternatif yang dipertimbangkan.", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "Keputusan, bergerak melalui langkah-langkah.", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "Kos setiap alternatif pada permulaan.", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "Keuntungan tambahan yang diunjurkan akan ditambah oleh setiap satu setiap tahun.", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "Pulangan atas pelaburan: keuntungan tambahan ÷ kos pelaburan.", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "Setiap alternatif dinilai 1–5 bagi setiap kriteria; 5 ialah yang terbaik (bagi risiko, 5 ialah yang paling kurang berisiko).", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}, B ${M.SCORE.B[i]}`]) },
  weights: { text: "Berapa banyak setiap kriteria diambil kira. Memindahkan pemberat daripada ROI kepada jenama membalikkan keputusan.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "Jumlah berpemberat: yang lebih tinggi (merah) menang.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `Pasaran kopi tempatan ${M.BIZ}: Juniper (biru) dan pesaingnya.`, facts: () => [] },
  potential: { text: "Keuntungan yang ditinggalkan oleh daya-daya itu untuk diraih: ia mengecil apabila daya-daya itu menguat.", facts: () => [['forces', `${M.FORCE_SUM} daripada 25`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `${f.v} daripada 5`], ["kuat apabila", f.strong], ["lemah apabila", f.weak]] }])),
  swotboard: { text: "SWOT: baris di dalam dan di luar perniagaan, lajur yang membantu dan yang memudaratkan.", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `Faktor ${M.BIZ}, masing-masing disusun ke dalam sukuannya.`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "Apa yang perlu dilakukan dengan setiap sukuan.", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};
