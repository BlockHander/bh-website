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
  ["harga pokok penjualan (COGS)", usd(F0.cogs), usd(F1.cogs)],
  ["<b>laba kotor</b>", usd(F0.gp), usd(F1.gp)],
  ["margin laba kotor", pc(F0.gpm), pc(F1.gpm)],
  ["beban operasional", usd(F0.opex), usd(F1.opex)],
  ["<b>laba operasi</b>", usd(F0.op), usd(F1.op)],
  ["margin laba operasional", pc(F0.opm), pc(F1.opm)],
  ["arus kas (perubahan kas)", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "tahun ini", "tahun lalu", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "cara upah ditetapkan", `bayar pada ${M.CROSS} unit`], [
  ["upah per jam", `$${M.PAY.wage} per jam × ${M.PAY.hours} jam`, usd(M.payHourly())],
  ["gaji tahunan", `${usd(M.PAY.salary)} setahun ÷ ${M.PAY.weeks} minggu`, usd(M.paySalary())],
  ["upah per satuan", `$${M.PAY.piece} per unit yang dibuat`, usd(M.payPiece(M.CROSS))],
  ['commission', `$${M.PAY.base} gaji pokok + $${M.PAY.comm} per unit terjual`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "setahun"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>total kompensasi</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "biaya investasi", "tambahan laba per tahun", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A: kafe", "B: aplikasi"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>total berbobot</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "kuat ketika", "lemah ketika"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>internal</b>", `<b>Kekuatan</b>: ${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>Kelemahan</b>: ${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>eksternal</b>", `<b>Peluang</b>: ${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>Ancaman</b>: ${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Manajemen dan strategi", sub: "memimpin, mengukur, memutuskan",
    body: `
      <p class="lede">Meluncurkan bisnis baru hanyalah awal. Setelah berjalan, para pemimpinnya harus mengelolanya: menata orang-orang yang mengerjakan pekerjaan, mengukur kinerjanya, dan memutuskan ke mana bisnis itu dibawa selanjutnya.</p>
      <p>Bab ini mengikuti satu bisnis melewati semuanya: ${M.BIZ}, sebuah penyangrai regional hipotetis dengan ${M.CAFES} kafe dan lini kopi yang diantar ke kantor-kantor. Gambar menunjukkan siklus yang dijalankan setiap manajer, dari perencanaan ke evaluasi dan kembali ke perencanaan.</p>
      <p>Bab ini terdiri dari empat bagian, sesuai urutan kursus AP: bagaimana manajer memimpin, merekrut, menggaji, dan mempertahankan karyawan (4.1); bagaimana indikator kinerja utama (KPI) dan tolok ukur menunjukkan apakah bisnis berada di jalur yang benar (4.2); bagaimana strategi dipilih dan keputusan diambil dengan model PACED (4.3); dan dua kerangka untuk menilai pasar dan posisi bisnis di dalamnya, Lima Kekuatan Porter dan analisis SWOT (4.4).</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "Siklus manajemen",
  },
  {
    kicker: '4.1', title: "Fungsi manajemen", sub: "perencanaan, pengorganisasian, kepemimpinan, evaluasi",
    body: `
      <p class="lede"><b>Manajemen</b> adalah proses merencanakan, mengorganisasi, memimpin, dan mengevaluasi bagaimana bisnis menggunakan <b>sumber daya manusia, keuangan, dan fisik</b>-nya untuk mencapai tujuan dan sasarannya.</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>: ${f.what}. Di ${M.BIZ}: ${f.eg}.</li>`).join('')}</ul>
      <p>Manajemen bukan pekerjaan satu orang. Manajemen mencakup keputusan, tindakan, dan kepemimpinan para manajer di <b>setiap tingkat</b>: pemimpin eksekutif yang menetapkan arah seluruh bisnis, manajer yang menjalankan departemennya, dan supervisor yang mengarahkan pekerjaan sehari-hari.</p>
      <p>Manajer yang memimpin <b>departemen khusus</b> (operasional, pemasaran, keuangan, sumber daya manusia) mengoordinasikan pekerjaan karyawan mereka agar tetap selaras dengan <b>visi dan misi</b> bisnis. Pada gambar, sebuah arahan mengalir turun melalui satu departemen berwarna merah dan sebuah laporan kembali naik berwarna biru, di bawah misi yang dilayani setiap departemen.</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "Sebuah bagan organisasi",
  },
  {
    kicker: '4.1', title: "Kepemimpinan dan komunikasi", sub: "tim, konflik, motivasi, umpan balik",
    body: `
      <p class="lede">Pemimpin dan manajer menghabiskan banyak waktu berbicara dengan orang lain: ${M.STAKE.slice(0, -1).join(', ')} dan ${M.STAKE.at(-1)}. Itulah sebabnya dunia bisnis menghargai keterampilan kepemimpinan dan komunikasi.</p>
      <p><b>Keterampilan kepemimpinan</b> utama meliputi:</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Motivasi itu penting karena <b>karyawan yang termotivasi</b> lebih produktif, lebih mungkin bertahan, dan lebih mungkin membangun hubungan yang kuat dengan pelanggan, rekan kerja, dan tim. Semua itu terlihat dalam kinerja bisnis.</p>
      <p><b>Keterampilan komunikasi</b> utama, bagi pemimpin, manajer, maupun karyawan, meliputi ${M.TALK_SKILLS.slice(0, -1).join(', ')}, dan ${M.TALK_SKILLS.at(-1)}. Pada gambar, manajer mengirim pesan kepada setiap pemangku kepentingan secara bergantian (merah) dan menerima umpan balik mereka (biru): komunikasi berjalan dua arah.</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "Seorang manajer dan para pemangku kepentingan",
  },
  {
    kicker: '4.1', title: "Merekrut berdasarkan kompetensi inti", sub: "siapa yang bekerja, dan bagaimana mereka mempelajarinya",
    body: `
      <p class="lede">Pemimpin dan manajer merekrut karyawan untuk melakukan <b>pekerjaan sehari-hari</b> bisnis: memproduksi dan menyediakan produknya, memasarkan kepada pelanggan, melakukan penjualan, dan mengelola keuangannya.</p>
      <p>Karena tugasnya berbeda-beda, bisnis membutuhkan karyawan dengan <b>beragam kompetensi inti</b>, pengalaman, dan latar belakang. ${M.BIZ} membutuhkan penyangrai yang bisa mengendalikan mutu, barista yang bisa melayani, dan tenaga penjualan yang bisa bernegosiasi dengan kantor-kantor. Sebagian tugas dapat <b>dialihdayakan</b> kepada perusahaan lain, terutama yang berada di luar kompetensi inti atau kegiatan operasional bisnis: pada gambar, penggajian dan pengantaran berada di luar tembok.</p>
      <p>Merekrut atau mengembangkan karyawan terampil sangat penting bagi <b>keberlangsungan</b> usaha. Karyawan yang kurang terampil atau terlatih bisa membuat produk cacat atau memberi layanan buruk, dan bisnis dapat kehilangan pelanggan, reputasi merek, dan pendapatan. Sebagian keterampilan langka atau butuh pelatihan lama, sehingga sulit direkrut.</p>
      <p>Pelatihan dapat berasal dari ${M.TRAINING.slice(0, -1).join(', ')} atau ${M.TRAINING.at(-1)}.</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "Pekerjaan, di dalam dan di luar",
  },
  {
    kicker: '4.1', title: "Menggaji karyawan", sub: "pengaturan kerja dan skema kompensasi",
    body: `
      <p class="lede">Bisnis mempekerjakan sebagian karyawan secara <b>penuh waktu</b> dan sebagian lain <b>paruh waktu</b>, sebagai karyawan <b>sementara</b>, atau berdasarkan <b>kontrak</b>, dan membayar mereka dengan cara yang berbeda-beda.</p>
      ${payTable}
      <p>Gambar memplot satu minggu hipotetis. Upah per jam dan gaji tidak berubah mengikuti hasil kerja; upah <b>per satuan</b> (jumlah tetap untuk setiap unit yang dibuat) dan <b>komisi</b> (bagian dari yang dijual karyawan) naik bersamanya, sehingga menghargai usaha, tetapi membayar sedikit pada minggu yang sepi. Dengan angka-angka ini, upah per jam, upah per satuan, dan komisi sama-sama membayar ${usd(M.payHourly())} pada ${M.CROSS} unit. <b>Bagi laba</b> memberi karyawan sebagian laba bisnis: ${pc(M.SHARE.pct)} dari laba operasional ${usd(F1.op)} milik ${M.BIZ}, dibagi untuk ${M.SHARE.staff} staf, akan menjadi ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)} per orang.</p>
      <p>Skema mana yang dipakai bisnis bergantung pada industri, peran, aturan hukum (upah minimum federal sudah $${M.MIN_WAGE.toFixed(2)} per jam sejak 2009; banyak negara bagian menetapkan yang lebih tinggi) dan seberapa jauh bisnis harus <b>mengungguli tawaran pesaing</b> untuk mendapatkan karyawan yang baik. Pemberi kerja umumnya menetapkan gaji dengan menimbang <b>pendidikan, keterampilan, dan produktivitas</b>.</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "Gaji mingguan terhadap hasil kerja",
  },
  {
    kicker: '4.1', title: "Tunjangan dan retensi", sub: "total kompensasi, dan mengapa mempertahankan orang itu menguntungkan",
    body: `
      <p class="lede">Gaji lebih dari sekadar upah atau gaji bulanan. Kompensasi dapat mencakup <b>tunjangan</b>: kontribusi untuk asuransi kesehatan, program tabungan pensiun dan tabungan kesehatan, asuransi disabilitas, penggantian biaya pendidikan, dan cuti berbayar.</p>
      ${compTable}
      <p>Untuk manajer toko hipotetis ini, tunjangan menambah ${usd(M.BENEFITS)} pada gaji ${usd(M.COMP[0].v)}, ditambah ${M.PTO_DAYS} hari cuti berbayar.</p>
      <p>Bisnis menggunakan <b>insentif</b> seperti kenaikan gaji, promosi, dan bonus untuk memotivasi dan mempertahankan karyawan, karena mempertahankan karyawan yang baik biasanya lebih murah daripada merekrut dan melatih yang baru. Pada gambar, mengganti seorang manajer menghabiskan ${usd(M.REPLACE_TOTAL)} (${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}), sedangkan kenaikan gaji ${M.KEEP[0].k.match(/\d+%/)[0]} dan sebuah bonus menghabiskan ${usd(M.KEEP_TOTAL)}.</p>
      <p>Tidak semua imbalan berupa uang. Bisnis juga memotivasi dan mempertahankan karyawan dengan ${M.INTANGIBLE.slice(0, -1).join(', ')}, dan ${M.INTANGIBLE.at(-1)}.</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "Total kompensasi; mengganti dibandingkan mempertahankan",
  },
  {
    kicker: '4.2', title: "Indikator kinerja utama", sub: "data yang mengukur kemajuan menuju tujuan",
    body: `
      <p class="lede"><b>Indikator kinerja utama</b> (KPI) adalah titik data yang dipakai untuk mengukur kinerja bisnis: kemajuannya menuju tujuan jangka pendek dan jangka panjang, serta seberapa baik strateginya berjalan.</p>
      <p>Manajer memilih KPI yang terhubung dengan <b>misi dan tujuan</b> mereka, dengan <b>profitabilitas</b>, dan dengan tetap <b>kompetitif dan layak</b> dalam jangka panjang. Maka KPI berbeda dari satu bisnis ke bisnis lain dan dari satu industri ke industri lain: penyangrai kopi melacak cangkir dan pengantaran, perusahaan perangkat lunak melacak pelanggan berlangganan dan waktu henti.</p>
      <p>Gambar ini adalah dasbor ${M.BIZ}: satu KPI untuk setiap jenis tujuan, dibandingkan dengan targetnya. Pengukur biru memenuhi target; yang merah belum.</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>KPI hanya berguna jika diukur dengan cara yang sama setiap kali dan ada yang menindaklanjutinya: target yang tidak tercapai adalah pertanyaan bagi manajemen, bukan sekadar angka.</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "Sebuah dasbor KPI",
  },
  {
    kicker: '4.2', title: "KPI keuangan", sub: "pendapatan, margin, arus kas",
    body: `
      <p class="lede">Bisnis memantau <b>kesehatan keuangan</b> mereka dengan KPI seperti pendapatan, harga pokok penjualan (COGS), laba kotor dan margin laba kotor, beban operasional, laba operasional dan margin laba operasional, serta arus kas.</p>
      ${finTable}
      <p><b>Laba kotor</b> = pendapatan − COGS; <b>margin laba kotor</b> membaginya dengan pendapatan: ${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}. <b>Laba operasional</b> juga mengurangi beban operasional (upah, sewa, pemasaran): ${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}, sebuah <b>margin laba operasional</b> sebesar ${pc(F1.opm)}.</p>
      <p>Kedua margin naik tahun ini, sehingga setiap dolar penjualan menyisakan lebih banyak laba. Tetapi <b>arus kas</b> menjadi negatif, karena ${M.BIZ} membayar ${usd(M.ROASTER)} tunai untuk mesin sangrai kedua. Bisnis yang menguntungkan tetap bisa kekurangan uang tunai, itulah sebabnya manajer melacak keduanya.</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "Pendapatan dua tahun, dibagi",
  },
  {
    kicker: '4.2', title: "KPI pelanggan dan operasional", sub: "biaya akuisisi, nilai seumur hidup, pengantaran tepat waktu",
    body: `
      <p class="lede">Bisnis mengukur kemajuan menuju tujuan <b>pemasaran dan penjualan</b> dengan KPI seperti biaya akuisisi pelanggan, nilai seumur hidup pelanggan, peringkat kepuasan, retensi, total penjualan, dan pangsa pasar.</p>
      <ul>
        <li><b>Biaya akuisisi pelanggan</b> (CAC): pengeluaran pemasaran ÷ pelanggan baru = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}.</li>
        <li><b>Nilai seumur hidup pelanggan</b> (CLV): yang diperkirakan dibelanjakan pelanggan selama hubungan, $${M.CUST.order} per pesanan × ${M.CUST.visits} pesanan setahun × ${M.CUST.years} tahun = ${usd(M.CLV)}. CLV yang jauh di atas CAC berarti setiap pelanggan baru layak dimenangkan.</li>
        <li><b>Retensi</b>: ${M.CUST.kept} dari ${M.CUST.start.toLocaleString('en-US')} anggota loyalitas masih membeli setahun kemudian, ${pc(M.RETAIN)}; <b>kepuasan</b> ${M.CUST.sat.toFixed(1)} dari 5.</li>
        <li><b>Pangsa pasar</b>: ${usd(F1.rev)} dari pasar lokal ${usd(M.MKT.size)}, ${pc(M.SHARE_MKT)}.</li>
      </ul>
      <p>Tujuan <b>operasional</b> punya KPI tersendiri: <b>biaya per unit</b> (COGS ÷ cangkir = ${M.usd2(M.UNIT_COST)} per cangkir), <b>biaya pengantaran</b> (${M.usd2(M.DELIV_EACH)} per pengantaran), <b>akurasi pesanan</b> (${M.OPS.right.toLocaleString('en-US')} dari ${M.OPS.orders.toLocaleString('en-US')} benar, ${pc(M.ACCURACY)}) dan <b>persentase pengantaran tepat waktu</b> (${pc(M.ON_TIME)}: pada gambar, ${M.LATE} dari setiap ${M.GRID} terlambat).</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "Biaya dan nilai seorang pelanggan; lima puluh pengantaran",
  },
  {
    kicker: '4.2', title: "Tolok ukur", sub: "terhadap masa lalu, terhadap industri",
    body: `
      <p class="lede"><b>Tolok ukur</b> (benchmark) adalah titik acuan yang dipakai untuk membandingkan data dengan sebuah standar. Tolok ukur dapat bersifat <b>internal</b>, dari sejarah bisnis sendiri, atau <b>eksternal</b>, dari standar industri.</p>
      ${benchTable}
      <p>Bisnis membandingkan KPI dengan tolok ukur untuk menilai kinerja terhadap standar yang diketahui, dan kedua jenis itu bisa tidak sejalan. Margin kotor ${M.BIZ} mengalahkan tahun lalu (${pc(F0.gpm)}) tetapi tertinggal dari industri sebesar ${pc(M.BENCH[0].ind)}; tingkat ketepatan waktunya turun dari tahun lalu tetapi masih mengalahkan industri. Pada gambar, garis hitam adalah tahun lalu, garis biru adalah industri, dan batang merah berada di bawah tolok ukur industri.</p>
      <p>Arah itu penting: untuk kebanyakan KPI lebih tinggi lebih baik, tetapi untuk biaya seperti biaya akuisisi pelanggan, lebih rendah lebih baik, jadi ${usd(M.CAC)} terhadap industri ${usd(M.BENCH[3].ind)} adalah hasil yang baik meskipun naik dari ${usd(M.BENCH[3].last)}.</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "Empat KPI terhadap dua tolok ukur",
  },
  {
    kicker: '4.3', title: "Strategi dan taktik", sub: "rencana untuk mencapai tujuan",
    body: `
      <p class="lede"><b>Strategi</b> adalah rencana atau pendekatan untuk mencapai sebuah tujuan. Strategi bisnis menjelaskan bagaimana bisnis akan mencapai tujuan seperti <b>keunggulan kompetitif</b>, memenuhi misinya, menaikkan pendapatan, menurunkan biaya, atau menaikkan laba.</p>
      <p>Bisnis menempuh strategi yang berbeda karena mereka berbeda dalam kapabilitas, lanskap persaingan, dan industrinya. Tujuan ${M.BIZ} adalah menaikkan margin laba operasionalnya dari ${pc(M.GOAL.from)} menjadi ${pc(M.GOAL.to)} dalam ${M.GOAL.years} tahun; strateginya adalah ${M.STRAT}.</p>
      <p>Strategi yang jelas memungkinkan bisnis <b>menggerakkan dan menyelaraskan sumber dayanya</b> pada satu tujuan atau tantangan, yang membuat keberhasilan lebih mungkin. Strategi lalu memandu keputusan dan pilihan <b>taktik</b>, yaitu tindakan yang memajukannya:</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>Untuk menentukan strategi, menilai apakah strategi itu berhasil, dan mengubahnya, bisnis mengidentifikasi, mengumpulkan, dan melacak <b>data</b> tentang ${M.DATA.slice(0, -1).join(', ')} dan ${M.DATA.at(-1)}. Pada gambar, hasil mengalir kembali dari setiap taktik melalui data menuju strategi.</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "Tujuan, strategi, taktik, data",
  },
  {
    kicker: '4.3', title: "Model PACED", sub: "cara memutuskan yang penuh pertimbangan",
    body: `
      <p class="lede">Manajer, dan individu, sering memakai <b>proses deliberatif</b> untuk keputusan besar: menentukan masalah, mengembangkan alternatif, menetapkan kriteria, dan mengevaluasi alternatif untuk memutuskan yang terbaik. <b>Model PACED</b> menamai kelima langkahnya.</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>Urutannya penting. Menetapkan <b>kriteria sebelum</b> evaluasi mencegah manajer memilih lebih dulu lalu mencari alasan belakangan, dan mendaftar paling sedikit dua <b>alternatif</b> yang nyata mencegah keputusan menjadi sekadar ya atau tidak atas ide pertama.</p>
      <p>Soal Keputusan Bisnis pada ujian AP mengikuti langkah yang sama: soal itu memberikan sebuah bisnis, sebuah masalah atau peluang, dan dua alternatif, lalu meminta kriteria, perbandingan dengan bukti, dan rekomendasi.</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "Masalah, alternatif, kriteria, evaluasi, keputusan",
  },
  {
    kicker: '4.3', title: "Kriteria keputusan dan ROI", sub: "biaya dan manfaat yang dapat dikuantifikasi dan yang tidak berwujud",
    body: `
      <p class="lede"><b>Kriteria pengambilan keputusan</b> adalah biaya dan manfaat utama yang ditimbang dalam sebuah keputusan. Sebagian dapat <b>dikuantifikasi</b>, seperti pengaruhnya pada biaya produksi, total penjualan, dan laba; sebagian <b>tidak berwujud</b>, seperti pengaruhnya pada reputasi, misi, dan nilai inti.</p>
      <p>Kriteria biasanya mencakup satu kriteria keuangan: opsi mana yang memberi <b>laba atas investasi</b> (ROI) terbesar, yaitu laba tambahan yang dihasilkan sebuah investasi dibagi biayanya.</p>
      ${roiTable}
      <p>ROI A adalah ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}; ROI B adalah ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}. A menambah lebih banyak laba dalam dolar, tetapi B menghasilkan lebih banyak untuk setiap dolar yang diinvestasikan.</p>
      <p>Kriteria lainnya adalah:</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "Biaya, tambahan laba, dan ROI",
  },
  {
    kicker: '4.3', title: "Menimbang alternatif", sub: "kerangka kerja, trade-off, dan data yang tidak sempurna",
    body: `
      <p class="lede">Manajer memakai <b>kerangka strategis</b> untuk mengevaluasi alternatif: kerangka itu memungkinkan bisnis menimbang secara sistematis variabel internal dan eksternal dari setiap opsi terhadap tujuan dan strategi jangka panjangnya. Matriks keputusan berbobot adalah salah satu yang paling sederhana.</p>
      ${matTable}
      <p>Setiap skor dikalikan dengan bobot kriterianya lalu hasil kalinya dijumlahkan: A mendapat ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}, dan B mendapat ${M.TOT0.B.toFixed(1)}. B menang tipis.</p>
      <p>Namun kriteria-kriteria itu <b>bertentangan</b>, dan seseorang harus memutuskan seberapa besar bobot masing-masing. Pada gambar, bobot merek dan misi naik menjadi ${M.W1[1].toFixed(1)} dan bobot ROI turun menjadi ${M.W1[0].toFixed(1)}: total A naik menjadi ${M.TOT1.A.toFixed(1)} dan total B turun menjadi ${M.TOT1.B.toFixed(1)}. Jawabannya berbalik sekitar sepertiga jalan.</p>
      <p>Manajer sering harus memprioritaskan kriteria yang saling bertentangan dengan <b>data yang terbatas atau tidak sempurna</b>, di sini proyeksi laba dan skor hasil tebakan, sehingga keputusan yang cermat pun bisa ternyata keliru. Proses yang baik membuat penalarannya terlihat, sehingga dapat diperiksa dan direvisi seiring masuknya data.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "Sebuah matriks keputusan berbobot",
  },
  {
    kicker: '4.4', title: "Lima Kekuatan Porter", sub: "seberapa sulit mencari laba di sebuah pasar",
    body: `
      <p class="lede"><b>Lima Kekuatan Porter</b>, yang dipaparkan oleh Michael Porter dari Harvard Business School dalam <i>Harvard Business Review</i> pada 1979, adalah kerangka untuk menilai intensitas persaingan, daya tarik, dan potensi profitabilitas sebuah pasar. Bisnis dapat memakainya untuk memutuskan pasar baru mana yang dimasuki, atau strategi harga mana yang dipilih.</p>
      <p>Setiap kekuatan menggambarkan bagaimana kekuasaan satu kelompok dapat mengancam kemampuan bisnis untuk bersaing:</p>
      <ul>
        <li><b>Persaingan antarpesaing</b>: seberapa ketat bisnis-bisnis yang ada bersaing, ditentukan oleh jumlah pesaing, seberapa berbeda produk mereka, dan seberapa besar kekuatan penetapan harga mereka. Ini biasanya kekuatan yang paling kuat.</li>
        <li><b>Ancaman pendatang baru</b>: seberapa mudah bisnis baru masuk, ditentukan oleh <b>hambatan masuk</b>.</li>
        <li><b>Ancaman produk pengganti</b>: produk yang memenuhi kebutuhan pelanggan yang sama tetapi bukan pesaing langsung, seperti menyeduh kopi di rumah bagi sebuah kafe.</li>
        <li><b>Kekuatan pelanggan</b>: kekuatan pembeli untuk menekan harga, dibentuk oleh jumlah pelanggan, biaya akuisisi, dan <b>biaya peralihan</b>, yaitu biaya uang dan psikologis untuk berganti produk atau merek.</li>
        <li><b>Kekuatan pemasok</b>: kemampuan penyedia sumber daya untuk menaikkan biaya input, yaitu harga bahan baku dan suku cadang. Seberapa kompetitif pasar sumber daya itu menentukan seberapa besar kekuatan pemasok.</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "Lima kekuatan di sekeliling sebuah pasar",
  },
  {
    kicker: '4.4', title: "Membaca lima kekuatan", sub: "kekuatan yang kuat, pasar yang kurang menarik",
    body: `
      <p class="lede">Sebuah pasar <b>kurang menarik</b> ketika kekuatan persaingannya kuat, karena kekuatan itu memangkas potensi laba, dan <b>lebih menarik</b> ketika kekuatan itu lemah.</p>
      ${forceTable}
      <p>Untuk menilai setiap kekuatan, bisnis bertanya: berapa banyak pesaing langsung, dan seberapa mirip produk mereka? Seberapa tinggi hambatan masuknya? Seberapa mudah pelanggan memenuhi kebutuhan dengan cara lain? Berapa banyak pelanggan, berapa besar pangsa masing-masing, dan berapa biaya bagi mereka untuk beralih? Berapa banyak pemasok yang bisa dipakai, dan berapa biaya untuk beralih?</p>
      <p>Pasar kopi lokal ${M.BIZ} mendapat skor ${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}, masing-masing dari 5: ${M.FORCE_SUM} dari 25. Persaingan, masuknya pendatang baru, dan produk pengganti kuat; pelanggannya banyak dan kecil, sehingga lemah; pemasok berada di tengah. Pada gambar, setiap kekuatan bergerak dari lemah ke kuat secara bergantian, dan balok di tengah, yaitu sisa yang bisa dihasilkan, menyusut seiring kekuatan-kekuatan itu bertambah.</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "Tiap kekuatan, dari lemah ke kuat",
  },
  {
    kicker: '4.4', title: "Analisis SWOT", sub: "kekuatan, kelemahan, peluang, ancaman",
    body: `
      <p class="lede"><b>Analisis SWOT</b> adalah kerangka untuk mengevaluasi faktor internal dan eksternal yang memengaruhi kemampuan bisnis mencapai tujuannya dan tetap kompetitif.</p>
      <ul>
        <li><b>Kekuatan (strengths)</b> adalah keunggulan internal: kompetensi inti, pengenalan merek, kekayaan intelektual, kualitas produk, dana yang cukup, karyawan terampil, rantai pasok yang efisien.</li>
        <li><b>Kelemahan (weaknesses)</b> adalah kekurangan internal: tidak punya kompetensi inti, pengenalan merek rendah, cacat produk, dana terbatas, sulit merekrut staf terampil, layanan pelanggan buruk, teknologi usang, risiko rantai pasok.</li>
        <li><b>Peluang (opportunities)</b> adalah faktor eksternal di luar kendali bisnis yang mungkin membantunya: pertumbuhan pasar, persaingan yang berkurang, teknologi baru, perubahan regulasi pemerintah yang menguntungkan.</li>
        <li><b>Ancaman (threats)</b> adalah faktor eksternal di luar kendalinya yang mungkin merugikannya: kenaikan biaya input, bencana alam, regulasi yang tidak menguntungkan, dan <b>inovasi disruptif</b> yang mengubah cara pelanggan memenuhi kebutuhan mereka.</li>
      </ul>
      <p>Uji untuk memilah sebuah faktor adalah dua pertanyaan: apakah faktor itu ada di dalam bisnis atau di luarnya, dan apakah ia membantu atau merugikan? Gambar memilah faktor-faktor ${M.BIZ} ke dalam kisi satu per satu.</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "Sebuah kisi SWOT",
  },
  {
    kicker: '4.4', title: "Menerapkan SWOT", sub: "dari kisi ke strategi",
    body: `
      <p class="lede">Analisis SWOT melihat <b>kapabilitas internal</b> bisnis (sumber daya keuangan, fisik, dan manusia, serta aset tak berwujud seperti pengenalan merek, reputasi, dan kekayaan intelektual) dan menentukan apakah masing-masing merupakan kekuatan atau kelemahan dengan membandingkannya dengan pesaing, tolok ukur industri, kinerja masa lalu, dan dunia luar.</p>
      <p>Analisis ini menilai <b>faktor eksternal</b> (potensi ukuran pasar, preferensi pelanggan, faktor <b>PESTEL</b>, yaitu ${M.PESTEL.slice(0, -1).join(', ')} dan ${M.PESTEL.at(-1)}, serta Lima Kekuatan Porter) untuk menentukan apakah iklimnya menguntungkan.</p>
      ${swotTable}
      <p>Hasilnya mendorong keputusan strategis: <b>membangun di atas</b> kekuatan, <b>mengatasi</b> kelemahan, <b>memanfaatkan</b> peluang, dan <b>menanggapi</b> ancaman. Untuk ${M.BIZ}:</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "Dari SWOT ke tindakan",
  },
];

export const PLATES = {
  functions: { text: "Empat fungsi manajemen, sebagai stasiun pada satu lingkaran: evaluasi kembali ke perencanaan.", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "Yang diarahkan manajemen: sumber daya manusia (karyawan), sumber daya keuangan (uang), dan sumber daya fisik (peralatan, bangunan).", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "uang, kredit" : "mesin sangrai, kafe, van"]) },
  work: { text: "Manajemen bekerja, mengelilingi siklus.", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "Direktur utama memimpin seluruh bisnis dan bertanggung jawab kepada para pemiliknya.", facts: () => [['level', 'executive']] },
  mission: { text: "Visi dan misi yang menjadi acuan pekerjaan setiap departemen.", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "Manajer departemen memimpin departemen khusus dan mengoordinasikan pekerjaan karyawan mereka.", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "Supervisor mengarahkan pekerjaan sehari-hari karyawan yang melapor kepada mereka.", facts: () => [['level', "garis depan"]] },
  links: { text: "Jalur pelaporan: setiap orang melapor kepada satu manajer di atasnya.", facts: () => [] },
  flow: { text: "Sebuah arahan mengalir turun melalui satu departemen (merah); sebuah laporan kembali naik (biru).", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "Seorang pemimpin berkomunikasi dengan setiap pemangku kepentingan: berbicara jelas dan persuasif, mendengarkan, dan menindaklanjuti umpan balik.", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "Orang-orang yang dihadapi para pemimpin bisnis.", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "Sebuah pesan keluar (merah) dan umpan balik kembali (biru).", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}: pekerjaan yang dikerjakannya sendiri adalah tempat kompetensi intinya berada.`, facts: () => [["tugas di dalam", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "Pekerjaan sehari-hari, setiap tugas membutuhkan sebuah kompetensi.", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["dikerjakan oleh", t.who], ['competency', t.comp]]; } },
  staff: { text: "Karyawan yang direkrut untuk, atau dilatih dalam, kompetensi yang dibutuhkan setiap tugas.", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "Pekerjaan di luar kompetensi inti, dibeli dari perusahaan lain.", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "Upah per jam (hitam), gaji (abu-abu), dan komisi (biru) untuk satu minggu hipotetis.", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `Upah per satuan: $${M.PAY.piece} untuk setiap unit yang dibuat. Upah ini paling besar pada minggu sibuk dan paling kecil pada minggu sepi.`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "Hasil kerja minggu itu, dari sepi sampai sibuk.", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "Total kompensasi: gaji ditambah tunjangan. Hipotetis.", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "Biaya mengganti manajer yang keluar. Hipotetis.", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "Biaya mempertahankannya: kenaikan gaji dan bonus. Hipotetis.", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `KPI ${M.BIZ}, satu untuk setiap jenis tujuan.`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)} (target ${d.fmt(d.target)})`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `Tujuan ${d.k}, diukur dengan ${d.kpi}. ${M.met(d) ? "Target tercapai." : "Target tidak tercapai."}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "Pendapatan setiap tahun dibagi menjadi COGS, beban operasional, dan laba operasional.", facts: () => M.FIN.map(y => [y.yr, `pendapatan ${usd(y.rev)}, COGS ${usd(y.cogs)}, beban operasional ${usd(y.opex)}`]) },
  opprofit: { text: "Laba operasional: pendapatan − COGS − beban operasional.", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}, margin ${pc(y.opm)}`]) },
  cash: { text: "Arus kas: perubahan kas selama setahun. Laba dan kas bukan hal yang sama.", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "Biaya akuisisi pelanggan: pengeluaran pemasaran ÷ pelanggan baru.", facts: () => [['spending', usd(M.CUST.spend)], ["pelanggan baru", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "Nilai seumur hidup pelanggan: rata-rata pesanan × pesanan per tahun × tahun, disusun di sini tahun demi tahun.", facts: () => [['order', `$${M.CUST.order}`], ["setahun", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `Pengantaran tepat waktu, ${M.GRID} sekaligus: merah untuk yang terlambat.`, facts: () => [["tepat waktu", pc(M.ON_TIME)], ["akurasi pesanan", pc(M.ACCURACY)], ["biaya per pengantaran", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "KPI tahun ini, masing-masing pada skalanya sendiri.", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["tahun ini", b.fmt(b.v)], ["dibanding tahun lalu", M.beats(b, b.last) ? 'better' : 'worse'], ["dibanding industri", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "Tolok ukur internal: masa lalu bisnis itu sendiri.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "Tolok ukur eksternal: standar industri.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "Tujuan yang dilayani strategi.", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "Strategi: bagaimana bisnis akan mencapai tujuan.", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "Taktik: tindakan yang menjalankan strategi.", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "Data yang menentukan, mengevaluasi, dan mengubah strategi.", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "Model PACED: lima langkah keputusan yang penuh pertimbangan.", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "Dua alternatif yang dipertimbangkan.", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "Keputusan, bergerak melalui langkah-langkahnya.", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "Biaya awal setiap alternatif.", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "Laba tambahan yang diproyeksikan dihasilkan setiap alternatif per tahun.", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "Laba atas investasi: laba tambahan ÷ biaya investasi.", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "Setiap alternatif diberi skor 1–5 pada setiap kriteria; 5 adalah yang terbaik (untuk risiko, 5 adalah yang paling tidak berisiko).", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}, B ${M.SCORE.B[i]}`]) },
  weights: { text: "Seberapa besar bobot setiap kriteria. Memindahkan bobot dari ROI ke merek membalik keputusan.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "Total berbobot: yang lebih tinggi (merah) menang.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `Pasar kopi lokal ${M.BIZ}: Juniper (biru) dan para pesaingnya.`, facts: () => [] },
  potential: { text: "Laba yang disisakan kekuatan-kekuatan itu: menyusut seiring kekuatan itu menguat.", facts: () => [['forces', `${M.FORCE_SUM} dari 25`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `${f.v} dari 5`], ["kuat ketika", f.strong], ["lemah ketika", f.weak]] }])),
  swotboard: { text: "SWOT: baris di dalam dan di luar bisnis, kolom yang membantu dan yang merugikan.", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `Faktor-faktor ${M.BIZ}, masing-masing dipilah ke kuadrannya.`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "Apa yang dilakukan untuk setiap kuadran.", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};
