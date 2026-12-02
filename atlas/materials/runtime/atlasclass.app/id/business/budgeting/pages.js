// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const camP = (key, el = 16, y = 0, dist = 28) => ({ target: [ST[key], y, 0], az: -6, el, dist });

const [A, Bp] = M.PLANS, [ana, ben] = M.SAVERS;
const stubTable = tbl(['line', "gaji kali ini", 'kind'], [["gaji kotor", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "sukarela, sebelum pajak" : 'mandatory']), ["<b>gaji bersih</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["penghasilan kena pajak", "tarif atas dolar di dalamnya"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "$ per bulan", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>gaji bersih</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "premi per tahun", 'deductible', "tanpa tagihan", `${usd0(M.DED_CROSS)} tagihan`, `${usd0(3000)} tagihan`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "biaya $400 selama 14 hari", "sebagai tarif tahunan"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["dibiayai oleh", "$ per tahun"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>biaya satu tahun</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "pembayaran bulanan", 'payments', "total bunga"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "imbal hasil yang diharapkan"], M.ASSETS.map(a => [a.name, a.insured ? "tidak ada: diasuransikan" : `±${a.risk} poin`, `${a.ret}%`]));
const pathTable = tbl(["setelah tahun ke", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["campuran 60/40", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "Bab 6", title: "Tujuan pribadi, penganggaran, dan investasi", sub: "dari gaji ke sebuah rencana",
    body: `
      <p class="lede">Tujuan jangka panjang sebuah rumah tangga, seperti gelar pendidikan, rumah, masa pensiun, atau hadiah, dibiayai dari gaji: setelah pajak, setelah pengeluaran, dan setelah waktu bekerja pada uang yang ditabung.</p>
      <p>Bab ini mengikuti seorang pekerja hipotetis, Maya, dari slip gajinya hingga rencananya. Pertama, apa yang dipotong dari gajinya sebelum ia melihatnya: pajak penghasilan dan pajak gaji, serta tunjangan yang ia pilih. Lalu apa yang ia lakukan dengan sisanya: anggaran, asuransi terhadap kerugian yang tidak sanggup ia tanggung, dan tabungan yang diinvestasikan untuk tujuan beberapa dekade ke depan.</p>
      <p>Gambar ini menunjukkan mengapa urutan itu penting. ${ana.name} menabung ${usd0(M.CMP.per)} setahun dari usia ${ana.from} hingga ${ana.to - 1} lalu berhenti; ${ben.name} menabung jumlah yang sama dari usia ${ben.from} hingga ${ben.to - 1}. Pada tingkat hipotetis ${pc(M.CMP.rate, 0)} setahun, ${ana.name} menyetor ${usd0(M.PUT_IN[0])} dan memiliki ${usd0(M.AT65[0])} pada usia ${M.CMP.end}; ${ben.name} menyetor ${usd0(M.PUT_IN[1])} dan memiliki ${usd0(M.AT65[1])}. Sepuluh tahun awal mengalahkan tiga puluh tahun belakangan.</p>
      <p>Ini adalah Unit 5 dari AP Business with Personal Finance. Unit ini tidak termasuk dalam Ujian AP dan boleh diajarkan setelahnya. Isinya adalah <b>Financial Advisor Project</b>: sebagai penasihat bagi sebuah rumah tangga fiktif, siswa menganalisis pendapatan, pajak, pengeluaran, asuransi, dan investasinya, lalu merekomendasikan rencana untuk tujuan pendidikan, perumahan, pensiun, dan memberinya.</p>
      <p>Setiap orang, rencana, suku bunga, dan imbal hasil dalam bab ini bersifat hipotetis kecuali disebutkan sumbernya. Tidak ada di sini yang merupakan saran tentang apa yang harus dibeli.</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "Sepuluh tahun awal, tiga puluh tahun belakangan",
  },
  {
    kicker: '5.1', title: "Pajak yang dibayar individu", sub: "penghasilan, keuntungan modal, gaji, properti, penjualan",
    body: `
      <p class="lede">Individu membayar pajak kepada pemerintah federal, negara bagian, dan daerah setempat. Jenis dan besarnya bervariasi dari satu negara bagian ke negara bagian lain.</p>
      <ul>
        <li><b>Pajak penghasilan</b>: persentase dari penghasilan yang dibayarkan kepada pemerintah. Bagi karyawan, sebagian dari setiap gaji <b>dipotong</b> dan disetorkan oleh pemberi kerja. Setahun sekali rumah tangga mengisi <b>surat pemberitahuan pajak penghasilan</b>: membayar kekurangannya atau, jika terlalu banyak dipotong, menerima <b>pengembalian pajak</b> (refund). Pekerja mandiri tidak punya pemberi kerja yang memotong, sehingga mereka menyetor pajaknya sendiri, biasanya dalam pembayaran taksiran per kuartal.</li>
        <li><b>Pajak keuntungan modal</b>: atas <b>keuntungan modal</b>, yaitu laba ketika suatu aset seperti saham atau rumah dijual lebih mahal daripada harga belinya. Pajak ini dilaporkan dalam surat pemberitahuan tahunan yang sama, biasanya dengan tarif lebih rendah daripada penghasilan: tarif federal untuk aset yang dipegang lebih dari setahun adalah ${M.LTCG.join('%, ')}% tergantung penghasilan.</li>
        <li><b>Pajak gaji</b>: dipotong dari upah untuk mendanai program asuransi pemerintah tertentu (halaman berikutnya).</li>
        <li><b>Pajak properti</b>: atas nilai rumah, tanah, atau di beberapa tempat mobil, ditagih oleh county atau kota. Rumah senilai ${usd0(M.PROP.value)} dengan pajak ${pc(M.PROP.rate)} terutang ${usd0(M.PROP_TAX)} per tahun, dibayar setahun sekali, dua kali setahun, atau bulanan (sering kali melalui cicilan KPR).</li>
        <li><b>Pajak penjualan</b>: atas harga barang yang dibeli, dipungut oleh toko dan diteruskan ke negara bagian. Pada tarif ${pc(M.SALES.rate, 0)}, jaket seharga ${usd0(M.SALES.price)} menjadi ${usd(M.SALES.price + M.SALES_TAX)}.</li>
      </ul>
      <p>Negara bagian berbeda-beda: beberapa, seperti Texas dan Florida, tidak mengenakan pajak atas upah; beberapa, seperti Oregon dan New Hampshire, tidak memiliki pajak penjualan negara bagian. Tempat tinggal rumah tangga mengubah jumlah yang dibayarnya.</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "Lima pajak, lima pemungut",
  },
  {
    kicker: '5.1', title: "Pajak gaji", sub: "Social Security dan Medicare",
    body: `
      <p class="lede">Beberapa <b>pajak gaji</b> mendanai program asuransi pemerintah tertentu. Pajak ini dipotong dari setiap gaji, dan pemberi kerja membayar separuh yang sama besar.</p>
      <p>Di AS, yang terbesar adalah pajak FICA (IRS, 2026):</p>
      <ul>
        <li><b>Social Security</b>, yang membayar tunjangan pensiun, disabilitas, dan ahli waris: ${pc(M.FICA.ss)} dari upah oleh karyawan dan ${pc(M.FICA.ss)} oleh pemberi kerja, atas upah hingga batas tahunan (${usd0(M.FICA.base2026)} pada 2026).</li>
        <li><b>Medicare</b>, asuransi kesehatan terutama untuk orang berusia 65 tahun ke atas: ${pc(M.FICA.med, 2)} dari masing-masing pihak, atas seluruh upah (ditambah ${pc(M.FICA.addMed)} lagi dari karyawan atas upah di atas ${usd0(M.FICA.addAt)}).</li>
      </ul>
      <p>Jadi karyawan melihat ${pc(M.FICA_EMP, 2)} dari upahnya dipotong, dan pemberi kerja membayar ${pc(M.FICA_EMP, 2)} lagi di atasnya. <b>Asuransi pengangguran</b>, yang membayar pekerja yang kehilangan pekerjaan, didanai oleh pajak gaji yang dibayar pemberi kerja kepada pemerintah federal dan negara bagian.</p>
      <p><b>Pekerja mandiri</b> dan kontraktor independen adalah karyawan sekaligus pemberi kerja, sehingga mereka membayar kedua bagian sendiri: ${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}, atas sebagian besar penghasilan bersihnya. Kontraktor yang ditawari bayaran sama dengan karyawan akan membawa pulang lebih sedikit.</p>
      <p>Dari gaji Maya sebesar ${usd0(M.GROSS)}, Social Security dan Medicare mengambil ${usd(M.SS)} dan ${usd(M.MED)} (${pc(M.FICA_EMP, 2)} dari ${usd0(M.FICA_W)}, bukan dari ${usd0(M.GROSS)}: premi kesehatannya dikecualikan, seperti yang ditunjukkan slip gaji).</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "Separuh dari dirinya, separuh dari pemberi kerjanya",
  },
  {
    kicker: '5.1', title: "Pajak penghasilan progresif", sub: "tarif marjinal dan rata-rata",
    body: `
      <p class="lede">Pajak penghasilan federal AS, dan sebagian pajak penghasilan negara bagian, bersifat <b>progresif</b>: rumah tangga berpenghasilan lebih tinggi membayar tarif pajak yang lebih tinggi.</p>
      <p>Penghasilan dikenai pajak dalam <b>lapisan (bracket)</b>. Setiap tarif hanya berlaku untuk dolar di dalam lapisannya. Gambar ini memakai tabel yang disederhanakan dan hipotetis (tabel federal yang sebenarnya memiliki tujuh lapisan, dari 10% sampai 37%, dan disesuaikan setiap tahun):</p>
      ${bracketTable}
      <p>Penghasilan kena pajak ${usd0(x1)} terutang ${egTax(x1)} = ${usd0(M.taxOn(x1))}. Penghasilan ${usd0(x2)} terutang ${egTax(x2)} = ${usd0(M.taxOn(x2))}.</p>
      <ul>
        <li><b>Tarif marjinal</b> adalah tarif atas dolar berikutnya: ${pc(M.marginal(x1), 0)} pada ${usd0(x1)}, ${pc(M.marginal(x2), 0)} pada ${usd0(x2)}. Itulah anak tangga merah.</li>
        <li><b>Tarif rata-rata</b> adalah total pajak dibagi penghasilan kena pajak: ${pc(M.avgRate(x1))} dan ${pc(M.avgRate(x2))}. Itulah kurva biru, yang selalu berada di bawah anak tangga.</li>
      </ul>
      <p>Pajak terutang adalah luas daerah merah di bawah anak tangga sampai batas penghasilan. Kenaikan gaji yang masuk ke lapisan lebih tinggi hanya menaikkan pajak atas dolar di atas garis: berpenghasilan lebih banyak tidak pernah membuat rumah tangga memiliki lebih sedikit setelah pajak penghasilan.</p>
      <p>Berapa yang dibayar rumah tangga bergantung pada penghasilannya serta <b>pengurang (deduksi)</b> dan <b>kredit pajak</b> (halaman berikutnya).</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "Setiap tarif atas dolarnya sendiri",
  },
  {
    kicker: '5.1', title: "Deduksi dan kredit pajak", sub: "mengapa dua penghasilan bisa terutang pajak berbeda",
    body: `
      <p class="lede"><b>Deduksi pajak</b> mengurangi penghasilan kena pajak, sehingga mengurangi pajak terutang. <b>Kredit pajak</b> mengurangi pajak terutang secara langsung, dolar demi dolar.</p>
      <p>Deduksi yang mungkin dapat diklaim rumah tangga antara lain bunga KPR, iuran ke rekening pensiun, sumbangan amal, pajak negara bagian dan daerah yang dibayar, dan sebagian biaya medis. Kebanyakan rumah tangga mengambil <b>deduksi standar</b> tetap daripada merincinya (itemisasi), kecuali jumlah total rincian itu lebih besar.</p>
      <p>Kredit pajak mencakup kredit pajak anak, kredit perawatan anak dan tanggungan, kredit pendidikan untuk biaya kuliah, dan kredit untuk pembelian tertentu yang ingin didorong pemerintah.</p>
      <p>Ambil penghasilan kena pajak ${usd0(M.CR.x)} pada tabel yang disederhanakan: pajaknya ${usd0(M.taxOn(M.CR.x))}.</p>
      <ul>
        <li><b>Deduksi</b> ${usd0(M.CR.amt)} (biru) memindahkannya ke penghasilan kena pajak ${usd0(M.CR.x - M.CR.amt)}. Dolar tersebut seharusnya dikenai tarif marjinalnya, ${pc(M.marginal(M.CR.x), 0)}, sehingga pajak turun ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}.</li>
        <li><b>Kredit</b> ${usd0(M.CR.amt)} (merah) tidak mengubah penghasilan kena pajak dan langsung memotong ${usd0(M.CR_CRED)} dari pajak: ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}.</li>
      </ul>
      <p>Kredit dengan besar tertentu bernilai lebih daripada deduksi dengan besar yang sama, dan deduksi lebih bernilai bagi rumah tangga di lapisan lebih tinggi. Jadi dua rumah tangga dengan penghasilan sama bisa terutang pajak yang sangat berbeda.</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "Menyusuri kurva, atau lurus ke bawah",
  },
  {
    kicker: '5.1', title: "Slip gaji", sub: "gaji kotor, potongan, gaji bersih",
    body: `
      <p class="lede"><b>Slip gaji</b> mencantumkan <b>gaji kotor</b>, <b>potongan</b> yang diambil darinya, dan <b>gaji bersih</b>: jumlah yang tertera pada cek gaji.</p>
      <p><b>Gaji kotor</b> adalah semua yang diperoleh dalam satu periode gaji. Bisa berasal dari gaji tahunan yang dibagi menjadi periode gaji, jam kerja dikalikan tarif per jam, jumlah yang dikontrakkan, atau skema lain seperti komisi. Maya memperoleh ${usd0(M.PAY.salary)} setahun, dibayar setiap dua minggu: ${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}.</p>
      ${stubTable}
      <ul>
        <li><b>Potongan wajib</b> (merah) diwajibkan oleh hukum dan dipotong oleh pemberi kerja: pajak penghasilan federal, negara bagian, dan daerah, serta pajak gaji. Miliknya: ${usd(M.MANDATORY)}.</li>
        <li><b>Potongan sukarela</b> (biru) membayar tunjangan yang ia pilih: asuransi kesehatan, rencana tabungan untuk kesehatan atau perawatan tanggungan, asuransi jiwa, tabungan pensiun, iuran serikat pekerja. Miliknya: ${usd(M.VOLUNTARY)}.</li>
      </ul>
      <p>Beberapa potongan bersifat <b>sebelum pajak</b>: penghasilan itu tidak dihitung sebagai penghasilan kena pajak. Iuran 401(k) sebesar ${usd0(M.K401)} miliknya tidak dikenai pajak penghasilan saat ini, yang menghemat sekitar ${pc(M.marginal(M.YEAR_TAXABLE), 0)} federal ditambah ${pc(M.PAY.state, 0)} negara bagian, yaitu ${usd(M.K401_SAVE)}: menyisihkan ${usd0(M.K401)} hanya menurunkan gaji bersihnya ${usd(M.K401 - M.K401_SAVE)}. Itulah insentif untuk menabung. (Premi kesehatannya juga dikecualikan dari Social Security dan Medicare; 401(k) tidak.)</p>
      <p><b>Gaji bersih</b>, ${usd(M.NET)}, adalah ${pc(M.NET / M.GROSS, 0)} dari gaji kotornya. Di akhir tahun, surat pemberitahuannya diperhitungkan: ${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)} dipotong dibandingkan ${usd(M.YEAR_TAX)} yang terutang atas penghasilan kena pajak ${usd0(M.YEAR_TAXABLE)} (setelah deduksi standar ${usd0(M.STD)}), pengembalian pajak ${usd(M.REFUND)}.</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "Gaji kotor, turun menjadi gaji bersih",
  },
  {
    kicker: '5.1', title: "Anggaran", sub: "merencanakan gaji bersih sebulan",
    body: `
      <p class="lede"><b>Anggaran</b> merencanakan pengeluaran dan tabungan dari penghasilan <b>bersih</b>, uang yang benar-benar diterima rumah tangga, bukan gaji kotornya.</p>
      <p>${M.PAY.periods} cek gaji Maya sebesar ${usd(M.NET)} setara ${usd(M.MONTH_NET)} sebulan (${usd(M.NET)} × ${M.PAY.periods} ÷ 12). Rencananya:</p>
      ${budgetTable}
      <ul>
        <li><b>Kebutuhan</b> (sewa, makanan, transportasi, asuransi, cicilan utang) didahulukan; <b>keinginan</b> boleh dipangkas. Kebutuhannya ${usd0(M.NEEDS)}, ${pc(M.NEEDS / M.MONTH_NET, 0)} dari gaji bersih; keinginannya ${usd0(M.WANTS)}.</li>
        <li>Pengeluaran <b>tetap</b> (sewa, asuransi, cicilan pinjaman: ${usd0(M.FIXED)}) sama setiap bulan; pengeluaran <b>variabel</b> berubah-ubah, dan biasanya di sinilah anggaran dipangkas.</li>
        <li>Sisanya, ${usd(M.SAVE)}, adalah <b>tabungan</b>, di luar ${usd0(M.K401)} per gaji yang sudah masuk ke 401(k)-nya. Menabung lebih dulu, dengan transfer otomatis pada hari gajian, mencegahnya terpakai.</li>
      </ul>
      <p>Aturan praktis yang umum, <b>50/30/20</b>, mengalokasikan 50% gaji bersih untuk kebutuhan, 30% untuk keinginan, dan 20% untuk tabungan. Sewa Maya saja sudah ${pc(M.RENT_SHARE, 0)} dari gaji bersihnya, sehingga kebutuhannya jauh melewati 50%: di kota berbiaya tinggi, aturan ini adalah tolok ukur pembanding, bukan hukum.</p>
      <p>Tabungan datang berlapis: pertama <b>dana darurat</b>, sering kali 3 sampai 6 bulan kebutuhan (${usd0(M.EMERGENCY[0])} sampai ${usd0(M.EMERGENCY[1])} untuknya), lalu tujuan jangka panjang dari 5.3.</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "Gaji bersih, dibagi",
  },
  {
    kicker: '5.2', title: "Risiko yang dapat diasuransikan", sub: "risiko pribadi, properti, dan tanggung jawab",
    body: `
      <p class="lede">Individu menghadapi risiko finansial dan fisik: kecelakaan mobil yang menyebabkan kerusakan mahal, penyakit yang membuat mereka tidak bisa bekerja. Asuransi memindahkan sebagian risiko itu ke perusahaan asuransi, dengan imbalan harga tertentu.</p>
      <p><b>Risiko yang dapat diasuransikan</b> adalah potensi kerugian akibat kebetulan, seperti kecelakaan atau badai, yang juga <b>dapat dikuantifikasi</b> dan <b>dapat diprediksi secara statistik</b>: perusahaan asuransi dapat memperkirakan seberapa besar kemungkinan kerugian dan berapa biayanya. (Kehilangan uang karena taruhan atau investasi tidak dapat diasuransikan: itu dipilih, bukan kebetulan.)</p>
      <p>Gambar ini adalah kumpulan hipotetis ${M.POOL.n} pengemudi. Masing-masing memiliki peluang ${pc(M.POOL.p, 0)} mengalami kerugian ${usd0(M.POOL.loss)} dalam setahun, sehingga kerugian yang diharapkan per pengemudi adalah ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}. Tidak ada yang tahu pengemudi mana yang akan kecelakaan, tetapi di antara ${M.POOL.n} orang itu sekitar ${M.POOL.n * M.POOL.p} akan mengalaminya. Masing-masing membayar premi ${usd0(M.POOL.premium)}: ${usd0(M.POOL_IN)} masuk, ${usd0(M.POOL_OUT)} dibayarkan sebagai klaim, ${usd0(M.POOL_LEFT)} tersisa untuk biaya dan laba perusahaan asuransi. Setiap pengemudi menukar ${usd0(M.POOL.loss)} yang tidak pasti dengan ${usd0(M.POOL.premium)} yang pasti.</p>
      <p>Risiko yang dapat diasuransikan ada tiga jenis:</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>Risiko ${k[0].toUpperCase() + k.slice(1)}</b>: ${d}.</li>`).join('')}
      </ul>
      <p>Risiko tanggung jawab bisa menjadi yang terbesar: mengemudi ugal-ugalan yang merusak mobil yang diparkir atau melukai pejalan kaki membuat pengemudi bertanggung jawab atas kerugian orang lain.</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "Yang banyak membayar untuk yang sedikit",
  },
  {
    kicker: '5.2', title: "Jenis-jenis asuransi", sub: "premi, klaim, dan pertanggungan",
    body: `
      <p class="lede">Asuransi melindungi dari kerugian finansial akibat risiko yang dapat diasuransikan. Pembeli membayar <b>premi</b> (tahunan, dua kali setahun, atau bulanan) untuk sebuah <b>polis</b> dengan jumlah <b>pertanggungan</b> yang dipilih, dan mengajukan <b>klaim</b> untuk diganti setelah terjadi kerugian.</p>
      <ul>
        <li><b>Asuransi kesehatan</b> mengganti biaya perawatan yang perlu secara medis, dan dalam beberapa kasus perawatan pencegahan. Asuransi ini sering menjadi tunjangan karyawan, dengan pemberi kerja membayar sebagian atau seluruh premi.</li>
        <li><b>Asuransi mobil</b> menanggung kerusakan pada mobil pemegang polis dan, sebagai pertanggungan tanggung jawab, kerusakan dan cedera yang ditimbulkan pengemudi pada orang lain.</li>
        <li><b>Asuransi pemilik rumah</b> dan <b>asuransi penyewa</b> menanggung rumah atau barang-barang di dalamnya, serta tanggung jawab atas cedera pada orang lain, seperti tamu yang terjatuh.</li>
        <li><b>Asuransi jiwa</b> membayarkan sejumlah uang kepada <b>penerima manfaat</b> yang ditunjuk ketika tertanggung meninggal, untuk menggantikan penghasilan yang hilang, membayar biaya akhir hayat, atau mendanai kebutuhan tanggungan di masa depan.</li>
        <li><b>Garansi tambahan</b> dan kontrak layanan atas pembelian mahal, seperti mobil dan peralatan, berfungsi sebagai semacam asuransi untuk satu barang itu.</li>
      </ul>
      <p>Dalam gambar, setiap polis menunjukkan risiko yang ditanggungnya, berwarna biru: pribadi, properti, tanggung jawab. Asuransi mobil adalah satu-satunya yang menanggung ketiganya.</p>
      <p>Sebagian asuransi bersifat <b>wajib</b>, dan aturannya bervariasi menurut negara bagian dan negara. Sebagian besar negara bagian AS mewajibkan asuransi tanggung jawab mobil, dan pemberi KPR mewajibkan pemilik rumah mengasuransikan propertinya.</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "Apa yang ditanggung setiap polis",
  },
  {
    kicker: '5.2', title: "Memilih pertanggungan", sub: "premi, deductible, dan toleransi risiko",
    body: `
      <p class="lede">Berapa banyak asuransi yang dibutuhkan rumah tangga bergantung pada persyaratan hukum, <b>toleransi risikonya</b>, dan jumlah <b>tanggungannya</b>. Pada dasarnya, ini menentukan seberapa besar risiko yang ditanggung sendiri.</p>
      <p><b>Deductible</b> adalah jumlah yang dibayar pemegang polis untuk suatu kerugian sebelum perusahaan asuransi membayar. Deductible yang lebih tinggi berarti premi yang lebih rendah. Dua paket kesehatan hipotetis (disederhanakan: setelah melewati deductible, paket menanggung semuanya):</p>
      ${planTable}
      <p>Tanpa tagihan, paket ber-deductible tinggi lebih murah ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))}. Dengan tagihan besar, paket ber-deductible rendah lebih murah ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))}. Keduanya sama biayanya pada tagihan ${usd0(M.DED_CROSS)}.</p>
      <ul>
        <li>Orang dengan <b>toleransi risiko rendah</b> dapat membeli pertanggungan yang lebih lengkap dengan premi lebih tinggi untuk menghindari biaya tak terduga di kemudian hari.</li>
        <li>Orang dengan <b>toleransi risiko lebih tinggi</b> (dan tabungan untuk menutupinya) dapat membeli pertanggungan yang lebih sedikit atau deductible yang lebih tinggi, dengan menyadari bahwa keadaan darurat bisa menelan biaya lebih besar dari kantong sendiri.</li>
        <li>Rumah tangga dengan tanggungan membutuhkan lebih banyak: pertanggungan kesehatan keluarga, lebih banyak mobil yang harus diasuransikan, lebih banyak asuransi jiwa untuk menafkahi mereka.</li>
      </ul>
      <p>Premi turun dengan perilaku yang kurang berisiko: catatan mengemudi yang bersih menurunkan premi mobil; tidak merokok menurunkan premi jiwa. Dan berbohong pada formulir pengajuan atau memalsukan klaim adalah <b>penipuan asuransi</b>, sebuah kejahatan; begitu juga penjual asuransi yang menyesatkan soal polis atau manfaatnya.</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "Bayar sekarang, atau bayar jika terjadi",
  },
  {
    kicker: '5.2', title: "Melindungi diri dari penipuan", sub: "pinjaman predator, phishing, pencurian identitas",
    body: `
      <p class="lede">Rumah tangga menghadapi risiko pribadi dan finansial dari <b>pinjaman predator</b> (penipuan dan taktik penjualan agresif) dan dari <b>penipuan</b>: phishing, pencurian identitas, dan penipuan online.</p>
      <p>Pinjaman predator menyembunyikan biayanya. Tiga cara hipotetis meminjam ${usd0(M.LOAN.amt)} selama ${M.LOAN.days} hari:</p>
      ${loanTable}
      <p>Biaya ${usd0(M.LOANS[2].fee)} pada pinjaman harian tampak kecil, tetapi itu ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} untuk dua minggu: ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = ${pc(M.PAYDAY_APR, 0)} setahun. Jika terus diperpanjang, biayanya menumpuk lebih cepat daripada pinjaman dilunasi.</p>
      <p>Untuk melindungi diri dari pinjaman predator: <b>bandingkan persyaratan pinjaman</b> dari beberapa sumber berdasarkan suku bunga tahunan (APR), <b>tolak tekanan</b> untuk menyetujui dengan cepat, dan minta nasihat dari <b>konselor kredit nirlaba</b> sebelum menandatangani.</p>
      <p>Untuk melindungi diri dari penipuan:</p>
      <ul>
        <li>Nilailah apakah suatu tawaran dapat dipercaya: imbal hasil yang dijamin, hadiah yang memerlukan biaya, dan tenggat yang mendesak adalah tanda bahaya.</li>
        <li>Jangan membagikan informasi pribadi atau keuangan sebagai tanggapan atas telepon, pesan teks, atau email yang tidak Anda duga (<b>phishing</b>); hubungi perusahaan melalui nomor yang Anda ketahui.</li>
        <li><b>Bekukan</b> kredit Anda di tiga biro kredit (gratis menurut undang-undang), agar tidak ada yang bisa membuka rekening atas nama Anda: <b>pencurian identitas</b>.</li>
        <li>Jika Anda tertipu, laporkan dan cari bantuan hukum.</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "$400 yang sama, tiga harga",
  },
  {
    kicker: '5.3', title: "Tujuan: pendidikan dan rumah", sub: "membiayai kuliah, menyewa atau membeli",
    body: `
      <p class="lede">Tujuan jangka panjang sering kali mencakup membiayai <b>pendidikan pascamenengah</b> (milik sendiri atau tanggungan), <b>membeli rumah</b>, dan menabung untuk <b>masa pensiun</b>. Perencanaan lebih awal membuat semuanya terjangkau.</p>
      <p>Di mana dan apa yang dipelajari bergantung pada tujuan karier dan dana yang tersedia. Kuliah biasanya dibiayai dengan campuran tabungan, pinjaman mahasiswa, beasiswa, hibah, dan kerja-studi. Satu tahun hipotetis:</p>
      ${collegeTable}
      <p>Hibah dan beasiswa tidak perlu dikembalikan; pinjaman harus dilunasi beserta bunganya. <b>Pinjaman mahasiswa federal</b> dapat memiliki suku bunga lebih rendah dan pelunasan lebih fleksibel daripada pinjaman <b>swasta</b>, dan sebagian <b>bersubsidi</b>: pemerintah membayar bunganya selama mahasiswa masih kuliah.</p>
      <p>Di mana tinggal, dan apakah menyewa atau membeli, bergantung pada preferensi dan dana. Rumah dibeli dengan tabungan (<b>uang muka</b>) dan pinjaman <b>KPR</b> yang harus memenuhi syarat bagi pembeli. Cicilan bulanan bergantung pada besar pinjaman, jangka waktu pelunasan, dan suku bunga, yang <b>tetap</b> selama masa pinjaman atau <b>mengambang</b>. Pada rumah ${usd0(M.HOME.price)} dengan uang muka ${pc(M.HOME.down, 0)}, meminjam ${usd0(M.LOAN_AMT)} dengan bunga ${pc(M.MORT.eg, 0)}:</p>
      ${mortTable}
      <p>Pinjaman 15 tahun menelan biaya ${usd0(M.PAY15 - M.PAY30)} lebih banyak per bulan dan ${usd0(M.INT30 - M.INT15)} lebih sedikit bunga secara keseluruhan. Setiap poin suku bunga mengubah cicilan sekitar ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)} per bulan pada pinjaman 30 tahun.</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "Cicilan dan suku bunga",
  },
  {
    kicker: '5.3', title: "Tujuan: pensiun dan berbagi", sub: "sumber penghasilan pensiun, menabung otomatis, amal",
    body: `
      <p class="lede">Kapan pensiun, dan di mana tinggal saat itu, bergantung pada preferensi, kesehatan, dan dana yang tersedia. Penghasilan pensiun biasanya berasal dari beberapa sumber sekaligus.</p>
      <ul>
        <li><b>Social Security</b> (di AS): tunjangan bulanan mulai usia 62, makin besar jika makin ditunda, hingga usia 70.</li>
        <li><b>Program yang disponsori pemberi kerja</b> seperti 401(k), didanai melalui potongan gaji, sering kali dengan iuran pendamping dari pemberi kerja.</li>
        <li><b>Investasi pribadi</b>, seperti rekening pensiun individu (IRA).</li>
        <li><b>Penghasilan berkelanjutan</b> dari kerja paruh waktu.</li>
      </ul>
      <p>Pasangan hipotetis dalam gambar menerima ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}: ${usd0(M.RET_TOTAL)} sebulan dibandingkan pengeluaran ${usd0(M.RET_NEED)}. Tanpa lapisan tabungan, Social Security saja hanya menutupi ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}.</p>
      <p>Menabung sulit dilakukan hanya dengan kemauan. <b>Teknologi keuangan</b> menghilangkan keputusan itu: <b>potongan gaji</b> ke program pensiun, atau <b>transfer otomatis</b> sebesar, misalnya, ${usd0(M.AUTO.per)} setiap hari gajian ke tabungan (${usd0(M.AUTO.per * M.AUTO.periods)} setahun, tanpa terasa).</p>
      <p>Pasangan yang menggabungkan keuangan mereka menghindari konflik dengan membicarakan dan menyepakati tujuan jangka panjang sebelum uang dialokasikan untuknya.</p>
      <p><b>Memberi amal</b> juga merupakan sebuah tujuan. Organisasi mana yang didukung, dan bagaimana (hadiah sekali, donasi berulang, atau hadiah <b>warisan</b> yang ditinggalkan dalam surat wasiat), bergantung pada bagaimana misi dan dampak organisasi nirlaba sesuai dengan nilai-nilai pemberi. Sumbangan kepada lembaga amal yang memenuhi syarat juga dapat dikurangkan dari pajak.</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "Penghasilan dari empat sumber",
  },
  {
    kicker: '5.3', title: "Aset keuangan", sub: "risiko dan imbal hasil yang diharapkan",
    body: `
      <p class="lede">Uang yang ditabung untuk tujuan jangka panjang dapat disimpan dalam berbagai <b>aset keuangan</b>, dan aset-aset itu berbeda dalam risiko kerugian dan imbal hasil yang diharapkan. Imbal hasil yang diharapkan lebih tinggi hanya datang bersama risiko yang lebih tinggi.</p>
      <ul>
        <li><b>Rekening tabungan</b> dan <b>sertifikat deposito</b> (CD): risiko rendah. Simpanan diasuransikan oleh pemerintah federal (FDIC di bank, NCUA di koperasi kredit) hingga ${usd0(M.FDIC)} per penyimpan per lembaga, dan CD membayar suku bunga tetap untuk jangka waktu tetap. Imbal hasil rendah.</li>
        <li><b>Obligasi</b>: pinjaman kepada pemerintah atau perusahaan yang membayar bunga. Obligasi pemerintah termasuk yang paling aman.</li>
        <li><b>Saham</b>: bagian kepemilikan dalam sebuah perusahaan. Nilai saham bergantung pada keberhasilan bisnis, sehingga risikonya lebih tinggi, dengan imbal hasil yang diharapkan lebih tinggi.</li>
        <li><b>Reksa dana</b>: dana gabungan dari banyak investor, diinvestasikan pada banyak saham dan/atau obligasi.</li>
      </ul>
      ${assetTable}
      <p>Angka-angkanya hanya ilustrasi, bukan data: yang nyata adalah urutannya. Tabungan yang diasuransikan (biru) berada pada risiko nol dan imbal hasil terendah; saham satu perusahaan berayun paling jauh. Reksa dana berisi banyak saham mengharapkan imbal hasil hampir sama dengan satu saham dengan ayunan kurang dari separuhnya, tanda pertama diversifikasi (5.3, halaman terakhir).</p>
      <p>Membeli saham atau obligasi memerlukan <b>pialang</b>. <b>Pialang diskon</b> membebankan biaya lebih rendah dan memberi lebih sedikit saran daripada firma <b>layanan lengkap</b>.</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "Risiko terhadap imbal hasil",
  },
  {
    kicker: '5.3', title: "Bunga majemuk", sub: "mengapa memulai lebih awal menang",
    body: `
      <p class="lede">Penabung yang mulai sejak muda dan memegang asetnya lama memperoleh lebih banyak, karena <b>bunga majemuk</b>: imbal hasil setiap tahun diperoleh atas imbal hasil seluruh tahun sebelumnya.</p>
      <p>Pada tingkat hipotetis ${pc(M.CMP.rate, 0)} setahun, saldo tumbuh dengan faktor 1.07 setiap tahun: ${usd0(1000)} menjadi ${usd0(1000 * 1.07 ** 10)} dalam 10 tahun dan ${usd0(1000 * 1.07 ** 30)} dalam 30 tahun. Pertumbuhan lambat di awal dan cepat di akhir.</p>
      ${tbl(['', 'saves', "menyetor", `memiliki pada usia ${M.CMP.end}`], M.SAVERS.map((s, i) => [s.name, `${usd0(M.CMP.per)} setahun, usia ${s.from} sampai ${s.to - 1}`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name} berhenti pada usia ${ana.to}, dengan ${usd0(M.balance(ana, ana.to))}, dan tidak menambah lagi. Dana itu berbunga majemuk selama ${M.CMP.end - ana.to} tahun: ${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}. ${ben.name} menyetor tiga kali lebih banyak dan berakhir ${usd0(M.AT65[0] - M.AT65[1])} di belakang: uangnya punya lebih sedikit waktu untuk bertumbuh.</p>
      <p>Pemeriksaan cepat: pada tingkat <i>r</i>% setahun, uang berlipat dua dalam sekitar 72 ÷ <i>r</i> tahun (<b>aturan 72</b>): pada 7%, sekitar setiap ${+(72 / 7).toFixed(1)} tahun.</p>
      <p>Bunga majemuk bekerja melawan peminjam dengan cara yang sama: bunga utang yang belum dibayar juga berbunga.</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "Waktu yang bekerja",
  },
  {
    kicker: '5.3', title: "Yang mengurangi imbal hasil", sub: "biaya, pajak, inflasi, dan bias",
    body: `
      <p class="lede">Imbal hasil <b>nominal</b> bukanlah yang dipegang investor. Biaya, pajak, dan inflasi masing-masing mengambil bagian, dan bias investor sendiri bisa mengambil lebih banyak.</p>
      <ul>
        <li><b>Biaya</b>: biaya transaksi untuk membeli dan menjual, biaya pengelolaan pada reksa dana, biaya nasihat profesional. Biaya ini keluar setiap tahun, jadi ikut berbunga majemuk. Pada ${usd0(M.DRAG.P)} dengan ${pc(M.DRAG.ret, 0)} selama ${M.DRAG.years} tahun, biaya tahunan ${pc(M.DRAG.fee, 0)} memangkas ${usd0(M.D30[0])} menjadi ${usd0(M.D30[1])}.</li>
        <li><b>Pajak</b> atas bunga, dividen, dan keuntungan modal. Investor membandingkan apakah imbal hasil suatu aset dikenai pajak, dan berapa tarifnya: bunga dikenai pajak sebagai penghasilan; keuntungan modal jangka panjang ${M.LTCG.join(', ')}%; beberapa rekening (seperti 401(k) atau IRA) menunda atau menghindari pajak.</li>
        <li><b>Inflasi</b> mengurangi daya beli uang. Imbal hasil <b>riil</b> (disesuaikan inflasi) kira-kira imbal hasil nominal dikurangi inflasi: (1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}. Setelah biaya dan inflasi ${pc(M.DRAG.infl, 0)}, ${usd0(M.D30[1])} hanya membeli apa yang dibeli ${usd0(M.D30[2])} hari ini (merah).</li>
      </ul>
      <p>Investor melihat imbal hasil nominal maupun riil saat memilih aset.</p>
      <p><b>Bias perilaku</b> yang umum juga merugikan imbal hasil. <b>Terlalu percaya diri</b> membuat investor mengambil risiko yang tidak perlu, seperti bertaruh besar pada satu saham. <b>Keengganan rugi</b> (loss aversion), merasakan kerugian lebih kuat daripada keuntungan yang sama besar, membuat mereka menjual saat pasar turun, sehingga mengunci kerugian.</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "Nominal, setelah biaya, riil",
  },
  {
    kicker: '5.3', title: "Rencana menabung dan berinvestasi", sub: "horizon waktu, toleransi risiko, diversifikasi",
    body: `
      <p class="lede">Untuk mencapai tujuan jangka panjang, rumah tangga memutuskan cara membagi uangnya di antara aset keuangan. Ia menimbang berapa biaya setiap tujuan, berapa yang dapat ditabung setiap periode gaji, <b>horizon waktu</b>, <b>toleransi risiko</b>, dan imbal hasil yang diharapkan dari setiap aset.</p>
      <p>Gambar ini mengikuti ${usd0(10000)} selama 10 tahun menurut imbal hasil hipotetis, dengan krisis pada tahun ke-3:</p>
      ${pathTable}
      <ul>
        <li><b>Horizon waktu yang panjang</b> dapat menampung aset yang lebih berisiko dan berimbal hasil lebih tinggi, karena ada waktu untuk menunggu pemulihannya setelah penurunan: setelah 10 tahun, reksa dana saham unggul.</li>
        <li><b>Horizon waktu yang pendek</b> mendukung aset yang lebih aman. Uang yang dibutuhkan pada tahun ke-${M.MIX.need} harus dijual tepat setelah saham turun ${pc(PCT_STOCK_FALL, 0)}.</li>
        <li>Toleransi risiko rendah mengarah ke tabungan terasuransi dan CD dengan imbal hasil lebih rendah; toleransi lebih tinggi ke saham dan reksa dana.</li>
      </ul>
      <p><b>Diversifikasi</b> menyebarkan uang ke aset dengan risiko dan imbal hasil yang diharapkan berbeda. Campuran ${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} hanya turun ${pc(PCT_MIX_FALL, 0)} saat krisis dan tetap tumbuh menjadi ${usd0(M.PATHS[2][10])}: imbal hasil jangka panjang lebih tinggi tanpa risiko berlebihan.</p>
      <p>Investor membandingkan hasil mereka dengan <b>tolok ukur (benchmark)</b>, seperti indeks saham (S&amp;P 500, berisi 500 perusahaan besar AS) atau indeks obligasi. Mereka yang ingin dibantu memilih <b>penasihat keuangan</b> berdasarkan izin praktik, sertifikasi (seperti Certified Financial Planner), pendidikan, pengalaman, dan biaya.</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "Melewati krisis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tx = s => M.TAXES[M.taxesAt(M.clk(s, 'taxes')).k];
const brx = s => M.brX(M.clk(s, 'brackets'));
const dl = s => M.dedL(M.clk(s, 'deduct'));
const mr = s => M.mortRate(M.clk(s, 'house'));
const age = s => M.cmpAge(M.clk(s, 'compound'));
const dt = s => M.dragT(M.clk(s, 'drag'));
const mt = s => M.mixT(M.clk(s, 'mix'));
const asset = s => M.ASSETS[M.assetAt(M.clk(s, 'assets')).k];
const pol = s => M.POLICIES[M.polAt(M.clk(s, 'policies')).k];
const taxFacts = { income: () => [["Dipotong dari Maya setahun", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["tarif federal jangka panjang", `${M.LTCG.join(', ')}%`], ["keuntungan jangka pendek", "dikenai pajak sebagai penghasilan"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["nilai taksiran", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["setahun", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}: atas ${t.on}; ${t.who}.`, facts: taxFacts[t.k] }])),
  taxnow: { text: "Pajak yang mendapat giliran, diangkat dari alasnya.", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `Social Security: ${pc(M.FICA.ss)} dari upah oleh karyawan dan sama besar oleh pemberi kerja, hingga batas upah; ${pc(2 * M.FICA.ss)} oleh pekerja mandiri.`, facts: () => [["pada gaji Maya", usd(M.SS)], ["batas upah, 2026", usd0(M.FICA.base2026)]] },
  med: { text: `Medicare: ${pc(M.FICA.med, 2)} dari masing-masing pihak atas seluruh upah; ${pc(2 * M.FICA.med)} oleh pekerja mandiri.`, facts: () => [["pada gaji Maya", usd(M.MED)], ["tambahan di atas " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "Tarif marjinal: tarif atas setiap dolar berikutnya dari penghasilan kena pajak. Setiap tarif hanya berlaku di dalam lapisannya.", facts: s => [['income', usd0(brx(s))], ["tarif marginal", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "Tarif rata-rata: total pajak dibagi penghasilan kena pajak. Naik seiring penghasilan, tetapi tetap di bawah tarif marjinal tertinggi yang dibayar.", facts: s => [['income', usd0(brx(s))], ["laju rata-rata", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "Pajak terutang: luas daerah di bawah anak tangga tarif marjinal, lapisan demi lapisan.", facts: s => [["penghasilan kena pajak", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "Penghasilan kena pajak: penghasilan setelah potongan sebelum pajak dan deduksi standar atau terperinci.", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "Pajak terutang menurut tabel yang disederhanakan. Kemiringannya adalah tarif marjinal.", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `Deduksi ${usd0(M.CR.amt)}: penghasilan kena pajak turun ${usd0(M.CR.amt)}, sehingga pajak turun sebesar tarif marjinal dikalikan jumlah itu.`, facts: () => [["tarif marginal", pc(M.marginal(M.CR.x), 0)], ["pajak dihemat", usd0(M.CR_DED)]] },
  cred: { text: `Kredit ${usd0(M.CR.amt)}: pajaknya sendiri turun ${usd0(M.CR.amt)}.`, facts: () => [["pajak sebelum", usd0(M.taxOn(M.CR.x))], ["pajak sesudah", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "Penghasilan kena pajak dan pajaknya, sebelum dan sesudah.", facts: () => [["penghasilan kena pajak", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "Gaji kotor: semua yang diperoleh dalam periode gaji, sebelum potongan apa pun.", facts: () => [['salary', usd0(M.PAY.salary)], ["periode gaji", M.PAY.periods], ["gaji kotor", usd(M.GROSS)]] },
  pre: { text: "Potongan sukarela yang ia pilih, keduanya sebelum pajak: tidak dihitung dalam penghasilan yang dikenai pajak.", facts: () => [['401(k)', usd(M.K401)], ["asuransi kesehatan", usd(M.HEALTH)], ["pajak penghasilan yang dihemat", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "Potongan wajib, dipotong menurut undang-undang: pajak penghasilan dan pajak gaji.", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "Gaji bersih: apa yang tersisa setelah semua potongan, jumlah pada cek gaji.", facts: () => [["gaji bersih", usd(M.NET)], ["bagian dari gaji kotor", pc(M.NET / M.GROSS, 0)], ["sebulan", usd(M.MONTH_NET)]] },
  plan: { text: "Rencana Maya untuk gaji bersih sebulan, baris demi baris: kebutuhan berwarna abu-abu, keinginan berwarna biru.", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "Tabungan: apa yang tersisa setelah pengeluaran, dan apa yang akan disisihkan menurut aturan praktis.", facts: () => [["rencananya", usd(M.SAVE)], ["20% dari gaji bersih", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "Aturan praktis 50/30/20 diterapkan pada gaji bersihnya.", facts: () => [["kebutuhan, 50%", usd0(M.RULE[0] * M.MONTH_NET)], ["keinginan, 30%", usd0(M.RULE[1] * M.MONTH_NET)], ["tabungan, 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n} pengemudi, masing-masing menghadapi peluang kecil yang sama untuk kerugian besar.`, facts: () => [["peluang terjadinya kerugian", pc(M.POOL.p, 0)], ["besar kerugian", usd0(M.POOL.loss)], ["kerugian yang diharapkan per orang", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "Pengemudi yang mengalami kerugian tahun ini. Kumpulan dana membayar klaim mereka.", facts: () => [['claims', M.HIT.length], ["dibayarkan", usd0(M.POOL_OUT)]] },
  pool: { text: "Kumpulan dana perusahaan asuransi: premi dari semua, klaim untuk segelintir. Sisanya menutup biaya dan laba.", facts: () => [["premi masuk", usd0(M.POOL_IN)], ["klaim keluar", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `Asuransi ${p.name}: ${p.what}. ${p.note[0].toUpperCase() + p.note.slice(1)}.`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "Polis yang mendapat giliran.", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `Deductible rendah: ${usd0(A.prem)} sebulan untuk premi; ia membayar ${usd0(A.ded)} pertama dari tagihan.`, facts: s => [['bills', usd0(dl(s))], ["tahunnya", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `Deductible tinggi: ${usd0(Bp.prem)} sebulan; ia membayar ${usd0(Bp.ded)} pertama dari tagihan.`, facts: s => [['bills', usd0(dl(s))], ["tahunnya", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "Titik di mana kedua paket sama biayanya. Di bawahnya deductible tinggi lebih murah; di atasnya deductible rendah.", facts: () => [['bills', usd0(M.DED_CROSS)], ["paket mana pun", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "Tagihan medis tahun ini, digeser dari nol hingga besar.", facts: s => [['bills', usd0(dl(s))], ["paket lebih murah", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `biaya tetap ${usd0(M.LOANS[i].fee)} untuk dua minggu` : `${pc(M.LOANS[i].apr, 0)} per tahun`}.`, facts: () => [["biaya $400, 14 hari", usd(M.loanCost(M.LOANS[i]))], ["sebagai tarif tahunan", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `KPR bunga tetap ${M.MORT.terms[0]} tahun untuk ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["total bunga", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `KPR bunga tetap ${M.MORT.terms[1]} tahun untuk ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["total bunga", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "Suku bunga pinjaman: makin tinggi, makin besar setiap cicilan.", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}: satu sumber penghasilan pensiun pasangan itu.`, facts: () => [["sebulan", usd0(M.RETIRE[i][1])], ["persentase penghasilan", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "Apa yang diperkirakan pasangan itu keluarkan setiap bulan di masa pensiun.", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["sisa", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `: diasuransikan hingga ${usd0(M.FDIC)}` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk} poin`], ["imbal hasil yang diharapkan", `${a.ret}%`]] }])),
  asnow: { text: "Aset yang mendapat giliran.", facts: s => [['asset', asset(s).name], ["imbal hasil yang diharapkan", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name} menabung ${usd0(M.CMP.per)} setahun dari ${ana.from} sampai ${ana.to - 1}, lalu membiarkannya tumbuh.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["disetor", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name} menabung ${usd0(M.CMP.per)} setahun dari ${ben.from} sampai ${ben.to - 1}.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["disetor", usd0(M.PUT_IN[1])]] },
  years: { text: "Tahun-tahun ketika masing-masing menyetor.", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `Imbal hasil nominal: ${pc(M.DRAG.ret, 0)} setahun.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `Setelah biaya tahunan ${pc(M.DRAG.fee, 0)}: ${pc(M.DRAG.ret - M.DRAG.fee, 0)} setahun.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `Setelah biaya dan inflasi ${pc(M.DRAG.infl, 0)}, dalam dolar hari ini: ${pc(M.REAL_RATE, 2)} setahun.`, facts: s => [['year', dt(s).toFixed(0)], ["membeli apa yang dibeli ini hari ini", usd0(M.growReal(dt(s)))]] },
  stock: { text: "Reksa dana saham dengan imbal hasil hipotetis, dengan penurunan 30% pada tahun ke-3.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "Reksa dana obligasi dengan imbal hasil hipotetis: lebih rendah, lebih stabil.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)} saham dan ${pc(1 - M.MIX_W, 0)} obligasi, diseimbangkan ulang setiap tahun: campuran yang terdiversifikasi.`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `Horizon waktu yang pendek: uang dibutuhkan setelah tahun ke-${M.MIX.need}, tepat setelah penurunan.`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }
