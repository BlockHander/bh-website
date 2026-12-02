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
const stubTable = tbl(['line', "gaji ini", 'kind'], [["gaji kasar", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "sukarela, praukai" : 'mandatory']), ["<b>gaji bersih</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["pendapatan boleh dikenakan cukai", "kadar atas dolar di dalamnya"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "$ sebulan", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>gaji bersih</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "premium setahun", 'deductible', "tiada bil", `${usd0(M.DED_CROSS)} bil`, `${usd0(3000)} bil`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "kos $400 untuk 14 hari", "sebagai kadar tahunan"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["dibayar oleh", "$ setahun"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>kos setahun</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "bayaran bulanan", 'payments', "jumlah faedah"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "pulangan jangkaan"], M.ASSETS.map(a => [a.name, a.insured ? "tiada: diinsuranskan" : `±${a.risk} mata`, `${a.ret}%`]));
const pathTable = tbl(["selepas tahun", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["campuran 60/40", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "Bab 6", title: "Matlamat peribadi, belanjawan dan pelaburan", sub: "dari gaji kepada pelan",
    body: `
      <p class="lede">Matlamat jangka panjang sesebuah isi rumah, ijazah, rumah, persaraan, hadiah, dibayar daripada gaji: selepas cukai, selepas perbelanjaan, dan selepas masa melakukan kerjanya ke atas wang yang disimpan.</p>
      <p>Bab ini mengikuti seorang pekerja hipotesis, Maya, dari slip gajinya hingga pelannya. Mula-mula apa yang dipotong daripada gajinya sebelum dia melihatnya: cukai pendapatan dan cukai gaji, serta faedah yang dipilihnya. Kemudian apa yang dilakukannya dengan bakinya: belanjawan, insurans terhadap kerugian yang tidak mampu ditanggungnya, dan simpanan yang dilaburkan untuk matlamat beberapa dekad kemudian.</p>
      <p>Rajah menunjukkan sebab susunan itu penting. ${ana.name} menyimpan ${usd0(M.CMP.per)} setahun dari umur ${ana.from} hingga ${ana.to - 1} kemudian berhenti; ${ben.name} menyimpan jumlah yang sama dari umur ${ben.from} hingga ${ben.to - 1}. Pada ${pc(M.CMP.rate, 0)} setahun yang hipotesis, ${ana.name} melabur ${usd0(M.PUT_IN[0])} dan mempunyai ${usd0(M.AT65[0])} pada umur ${M.CMP.end}; ${ben.name} melabur ${usd0(M.PUT_IN[1])} dan mempunyai ${usd0(M.AT65[1])}. Sepuluh tahun awal mengalahkan tiga puluh tahun lewat.</p>
      <p>Ini ialah Unit 5 AP Business with Personal Finance. Ia tiada dalam Peperiksaan AP dan boleh diajar selepasnya. Ia mengandungi <b>Financial Advisor Project</b>: bertindak sebagai penasihat kepada sebuah isi rumah rekaan, pelajar menganalisis pendapatan, cukai, perbelanjaan, insurans dan pelaburannya, serta mengesyorkan pelan untuk matlamat pendidikan, perumahan, persaraan dan pemberiannya.</p>
      <p>Setiap orang, pelan, kadar dan pulangan dalam bab ini adalah hipotesis kecuali sumber dinamakan. Tiada apa-apa di sini ialah nasihat tentang apa yang perlu dibeli.</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "Sepuluh tahun awal, tiga puluh tahun lewat",
  },
  {
    kicker: '5.1', title: "Cukai yang dibayar individu", sub: "pendapatan, keuntungan modal, gaji, harta, jualan",
    body: `
      <p class="lede">Individu membayar cukai kepada kerajaan persekutuan, negeri dan tempatan. Jenis dan jumlahnya berbeza dari satu negeri ke negeri yang lain.</p>
      <ul>
        <li><b>Cukai pendapatan</b>: peratusan pendapatan yang dibayar kepada kerajaan. Bagi pekerja, sebahagian daripada setiap gaji <b>ditahan</b> dan dihantar oleh majikan. Setahun sekali isi rumah memfailkan <b>borang cukai pendapatan</b>: ia membayar baki yang masih terhutang atau, jika terlalu banyak ditahan, menerima <b>bayaran balik</b>. Orang yang bekerja sendiri tiada majikan untuk menahan cukai, jadi mereka menghantar cukai sendiri, biasanya dalam bayaran anggaran suku tahunan.</li>
        <li><b>Cukai keuntungan modal</b>: atas <b>keuntungan modal</b>, iaitu untung apabila aset seperti saham atau rumah dijual lebih mahal daripada kosnya. Ia dilaporkan dalam borang tahunan yang sama, lazimnya pada kadar yang lebih rendah daripada pendapatan: kadar persekutuan bagi aset yang dipegang lebih setahun ialah ${M.LTCG.join('%, ')}% bergantung pada pendapatan.</li>
        <li><b>Cukai gaji</b>: ditahan daripada upah untuk membiayai program insurans kerajaan tertentu (halaman seterusnya).</li>
        <li><b>Cukai harta</b>: atas nilai rumah, tanah atau, di sesetengah tempat, kereta, yang dibilkan oleh daerah atau bandar. Rumah ${usd0(M.PROP.value)} yang dicukai ${pc(M.PROP.rate)} terhutang ${usd0(M.PROP_TAX)} setahun, dibayar setahun sekali, dua kali setahun atau sebulan (selalunya melalui bayaran gadai janji).</li>
        <li><b>Cukai jualan</b>: atas harga barang yang dibeli, dikutip oleh kedai dan dihantar kepada negeri. Pada ${pc(M.SALES.rate, 0)}, jaket ${usd0(M.SALES.price)} berharga ${usd(M.SALES.price + M.SALES_TAX)}.</li>
      </ul>
      <p>Negeri berbeza: sesetengahnya, seperti Texas dan Florida, tidak mengenakan cukai ke atas upah; beberapa negeri, seperti Oregon dan New Hampshire, tiada cukai jualan negeri. Tempat tinggal isi rumah mengubah apa yang dibayarnya.</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "Lima cukai, lima pemungut",
  },
  {
    kicker: '5.1', title: "Cukai gaji", sub: "Social Security dan Medicare",
    body: `
      <p class="lede">Sesetengah <b>cukai gaji</b> membiayai program insurans kerajaan tertentu. Ia ditahan daripada setiap gaji, dan majikan membayar separuh yang sepadan.</p>
      <p>Di A.S. yang terbesar ialah cukai FICA (IRS, 2026):</p>
      <ul>
        <li><b>Social Security</b>, yang membayar faedah persaraan, hilang upaya dan waris: ${pc(M.FICA.ss)} daripada upah daripada pekerja dan ${pc(M.FICA.ss)} daripada majikan, atas upah sehingga had tahunan (${usd0(M.FICA.base2026)} pada 2026).</li>
        <li><b>Medicare</b>, insurans kesihatan terutamanya untuk orang berumur 65 tahun ke atas: ${pc(M.FICA.med, 2)} daripada setiap pihak, atas semua upah (ditambah ${pc(M.FICA.addMed)} lagi daripada pekerja atas upah melebihi ${usd0(M.FICA.addAt)}).</li>
      </ul>
      <p>Jadi pekerja melihat ${pc(M.FICA_EMP, 2)} upah ditahan, dan majikan membayar ${pc(M.FICA_EMP, 2)} lagi di atasnya. <b>Insurans pengangguran</b>, yang membayar pekerja yang kehilangan pekerjaan, dibiayai oleh cukai gaji yang dibayar majikan kepada kerajaan persekutuan dan negeri.</p>
      <p><b>Orang yang bekerja sendiri</b> dan kontraktor bebas ialah pekerja dan majikan sekali gus, jadi mereka membayar kedua-dua bahagian sendiri: ${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}, atas kebanyakan pendapatan bersih mereka. Kontraktor yang ditawarkan bayaran yang sama dengan pekerja membawa pulang lebih sedikit.</p>
      <p>Atas gaji ${usd0(M.GROSS)} Maya, Social Security dan Medicare mengambil ${usd(M.SS)} dan ${usd(M.MED)} (${pc(M.FICA_EMP, 2)} daripada ${usd0(M.FICA_W)}, bukan daripada ${usd0(M.GROSS)}: premium kesihatannya dikecualikan, seperti yang ditunjukkan slip gaji).</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "Separuh daripadanya, separuh daripada majikannya",
  },
  {
    kicker: '5.1', title: "Cukai pendapatan progresif", sub: "kadar sut dan kadar purata",
    body: `
      <p class="lede">Cukai pendapatan persekutuan A.S., dan sesetengah cukai pendapatan negeri, bersifat <b>progresif</b>: isi rumah berpendapatan lebih tinggi membayar kadar cukai yang lebih tinggi.</p>
      <p>Pendapatan dicukai dalam <b>jalur</b>. Setiap kadar hanya terpakai pada dolar dalam jalurnya. Rajah menggunakan jadual hipotesis yang dipermudahkan (jadual persekutuan sebenar mempunyai tujuh jalur, daripada 10% hingga 37%, dan dilaraskan setiap tahun):</p>
      ${bracketTable}
      <p>Pendapatan bercukai ${usd0(x1)} terhutang ${egTax(x1)} = ${usd0(M.taxOn(x1))}. Pendapatan ${usd0(x2)} terhutang ${egTax(x2)} = ${usd0(M.taxOn(x2))}.</p>
      <ul>
        <li><b>Kadar sut</b> ialah kadar atas dolar seterusnya: ${pc(M.marginal(x1), 0)} pada ${usd0(x1)}, ${pc(M.marginal(x2), 0)} pada ${usd0(x2)}. Anak tangga merah.</li>
        <li><b>Kadar purata</b> ialah jumlah cukai dibahagi pendapatan bercukai: ${pc(M.avgRate(x1))} dan ${pc(M.avgRate(x2))}. Lengkung biru, sentiasa di bawah anak tangga.</li>
      </ul>
      <p>Cukai terhutang ialah kawasan merah di bawah anak tangga sehingga pendapatan itu. Kenaikan gaji yang melepasi ke jalur lebih tinggi menaikkan cukai hanya atas dolar di atas garisan: pendapatan lebih tinggi tidak pernah menjadikan isi rumah mempunyai kurang selepas cukai pendapatan.</p>
      <p>Jumlah yang dibayar isi rumah bergantung pada pendapatannya serta <b>potongan</b> dan <b>kredit</b>nya (halaman seterusnya).</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "Setiap kadar atas dolarnya sendiri",
  },
  {
    kicker: '5.1', title: "Potongan dan kredit", sub: "sebab dua pendapatan boleh terhutang cukai yang berbeza",
    body: `
      <p class="lede"><b>Potongan cukai</b> mengurangkan pendapatan bercukai, dan dengan itu cukai terhutang. <b>Kredit cukai</b> mengurangkan cukai terhutang secara terus, dolar demi dolar.</p>
      <p>Potongan yang mungkin layak diperoleh isi rumah termasuk faedah atas gadai janji rumah, caruman kepada akaun persaraan, derma kepada badan amal, cukai negeri dan tempatan yang dibayar, dan sesetengah perbelanjaan perubatan. Kebanyakan isi rumah mengambil <b>potongan standard</b> tetap dan bukannya menyenaraikan (memperinci) perkara ini, kecuali jumlahnya lebih besar.</p>
      <p>Kredit termasuk kredit cukai kanak-kanak, kredit penjagaan kanak-kanak dan tanggungan, kredit pendidikan untuk kos kolej, dan kredit untuk pembelian tertentu yang ingin digalakkan oleh kerajaan.</p>
      <p>Ambil pendapatan bercukai ${usd0(M.CR.x)} pada jadual yang dipermudahkan: cukai ${usd0(M.taxOn(M.CR.x))}.</p>
      <ul>
        <li><b>Potongan</b> ${usd0(M.CR.amt)} (biru) memindahkannya ke pendapatan bercukai ${usd0(M.CR.x - M.CR.amt)}. Dolar itu dahulunya dicukai pada kadar sutnya, ${pc(M.marginal(M.CR.x), 0)}, jadi cukai berkurang sebanyak ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}.</li>
        <li><b>Kredit</b> ${usd0(M.CR.amt)} (merah) tidak mengubah pendapatan bercukai dan terus menolak ${usd0(M.CR_CRED)} daripada cukai: ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}.</li>
      </ul>
      <p>Kredit bagi saiz tertentu lebih bernilai daripada potongan yang sama saiz, dan potongan lebih bernilai kepada isi rumah dalam jalur lebih tinggi. Jadi dua isi rumah dengan pendapatan yang sama boleh terhutang cukai yang sangat berbeza.</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "Menyusur lengkung, atau terus ke bawah",
  },
  {
    kicker: '5.1', title: "Slip gaji", sub: "gaji kasar, potongan, gaji bersih",
    body: `
      <p class="lede"><b>Slip gaji</b> menyenaraikan <b>gaji kasar</b>, <b>potongan</b> yang diambil daripadanya, dan <b>gaji bersih</b>: jumlah yang dibayar oleh cek gaji itu.</p>
      <p><b>Gaji kasar</b> ialah semua yang diperoleh dalam tempoh gaji. Ia boleh datang daripada gaji tahunan yang dibahagikan kepada tempoh gaji, jam bekerja didarab kadar sejam, jumlah kontrak, atau skim lain seperti komisen. Maya memperoleh ${usd0(M.PAY.salary)} setahun, dibayar setiap dua minggu: ${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}.</p>
      ${stubTable}
      <ul>
        <li><b>Potongan wajib</b> (merah) dikehendaki oleh undang-undang dan ditahan oleh majikan: cukai pendapatan persekutuan, negeri dan tempatan, serta cukai gaji. Bagi Maya: ${usd(M.MANDATORY)}.</li>
        <li><b>Potongan sukarela</b> (biru) membayar faedah yang dipilihnya: insurans kesihatan, pelan simpanan untuk kesihatan atau penjagaan tanggungan, insurans hayat, simpanan persaraan, yuran kesatuan. Bagi Maya: ${usd(M.VOLUNTARY)}.</li>
      </ul>
      <p>Sesetengah potongan ialah <b>praukai</b>: pendapatan itu tidak dimasukkan dalam pendapatan bercukai. Caruman ${usd0(M.K401)} kepada 401(k)nya tidak dicukai sebagai pendapatan sekarang, yang menjimatkan kira-kira ${pc(M.marginal(M.YEAR_TAXABLE), 0)} persekutuan campur ${pc(M.PAY.state, 0)} negeri atasnya, ${usd(M.K401_SAVE)}: mengketepikan ${usd0(M.K401)} hanya mengurangkan gaji bersihnya sebanyak ${usd(M.K401 - M.K401_SAVE)}. Itulah insentif untuk menyimpan. (Premium kesihatannya juga dikecualikan daripada Social Security dan Medicare; 401(k) tidak.)</p>
      <p><b>Gaji bersih</b>, ${usd(M.NET)}, ialah ${pc(M.NET / M.GROSS, 0)} daripada gaji kasarnya. Pada akhir tahun borang cukainya menyelesaikan akaun: ${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)} ditahan berbanding ${usd(M.YEAR_TAX)} terhutang atas ${usd0(M.YEAR_TAXABLE)} pendapatan bercukai (selepas potongan standard ${usd0(M.STD)}), bayaran balik ${usd(M.REFUND)}.</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "Gaji kasar, jatuh kepada gaji bersih",
  },
  {
    kicker: '5.1', title: "Belanjawan", sub: "merancang gaji bersih sebulan",
    body: `
      <p class="lede"><b>Belanjawan</b> merancang perbelanjaan dan simpanan daripada pendapatan <b>bersih</b>, wang yang sebenarnya diterima isi rumah, bukan gaji kasarnya.</p>
      <p>${M.PAY.periods} gaji Maya sebanyak ${usd(M.NET)} berjumlah ${usd(M.MONTH_NET)} sebulan (${usd(M.NET)} × ${M.PAY.periods} ÷ 12). Pelannya:</p>
      ${budgetTable}
      <ul>
        <li><b>Keperluan</b> (sewa, makanan, pengangkutan, insurans, bayaran hutang) didahulukan; <b>kehendak</b> boleh dipotong. Keperluannya ialah ${usd0(M.NEEDS)}, ${pc(M.NEEDS / M.MONTH_NET, 0)} daripada gaji bersih; kehendaknya ${usd0(M.WANTS)}.</li>
        <li>Perbelanjaan <b>tetap</b> (sewa, insurans, bayaran pinjaman: ${usd0(M.FIXED)}) sama setiap bulan; yang <b>berubah</b> bergerak, dan di situlah belanjawan biasanya dikurangkan.</li>
        <li>Baki, ${usd(M.SAVE)}, ialah <b>simpanan</b>, di atas ${usd0(M.K401)} setiap gaji yang sudah masuk ke 401(k)nya. Menyimpan dahulu, melalui pemindahan automatik pada hari gaji, menghalangnya daripada dibelanjakan.</li>
      </ul>
      <p>Panduan umum, <b>50/30/20</b>, meletakkan 50% gaji bersih untuk keperluan, 30% untuk kehendak dan 20% untuk simpanan. Sewa Maya sahaja ialah ${pc(M.RENT_SHARE, 0)} daripada gaji bersihnya, jadi keperluannya jauh melebihi 50%: di bandar berkos tinggi peraturan itu ialah penanda aras untuk dibandingkan, bukan undang-undang.</p>
      <p>Simpanan datang berlapis-lapis: mula-mula <b>dana kecemasan</b>, selalunya 3 hingga 6 bulan keperluan (${usd0(M.EMERGENCY[0])} hingga ${usd0(M.EMERGENCY[1])} baginya), kemudian matlamat jangka panjang dalam 5.3.</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "Gaji bersih, dibahagikan",
  },
  {
    kicker: '5.2', title: "Risiko yang boleh diinsuranskan", sub: "risiko peribadi, harta dan liabiliti",
    body: `
      <p class="lede">Individu menghadapi risiko kewangan dan fizikal: kemalangan kereta yang menyebabkan kerosakan mahal, penyakit yang menghalang mereka bekerja. Insurans memindahkan sebahagian risiko itu kepada penanggung insurans, dengan harga tertentu.</p>
      <p><b>Risiko yang boleh diinsuranskan</b> ialah kemungkinan kerugian akibat kebetulan, seperti kemalangan atau ribut, yang juga <b>boleh dikira</b> dan <b>boleh diramal secara statistik</b>: penanggung insurans boleh menganggar kebarangkalian kerugian dan kosnya. (Rugi wang dalam pertaruhan atau pelaburan tidak boleh diinsuranskan: ia dipilih, bukan kebetulan.)</p>
      <p>Rajah ialah kolam hipotesis ${M.POOL.n} pemandu. Setiap seorang mempunyai kebarangkalian ${pc(M.POOL.p, 0)} untuk kerugian ${usd0(M.POOL.loss)} dalam setahun, jadi kerugian jangkaan setiap pemandu ialah ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}. Tiada siapa tahu pemandu mana yang akan terlibat dalam kemalangan, tetapi antara ${M.POOL.n} orang itu kira-kira ${M.POOL.n * M.POOL.p} akan. Setiap orang membayar premium ${usd0(M.POOL.premium)}: ${usd0(M.POOL_IN)} masuk, ${usd0(M.POOL_OUT)} dibayar keluar sebagai tuntutan, ${usd0(M.POOL_LEFT)} tinggal untuk kos dan keuntungan penanggung insurans. Setiap pemandu menukar ${usd0(M.POOL.loss)} yang tidak pasti dengan ${usd0(M.POOL.premium)} yang pasti.</p>
      <p>Risiko yang boleh diinsuranskan terdiri daripada tiga jenis:</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>Risiko ${k[0].toUpperCase() + k.slice(1)}</b>: ${d}.</li>`).join('')}
      </ul>
      <p>Risiko liabiliti boleh jadi yang terbesar: pemanduan melulu yang merosakkan kereta yang diletakkan atau mencederakan pejalan kaki menjadikan pemandu bertanggungjawab atas kerugian orang lain.</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "Ramai membayar untuk yang sedikit",
  },
  {
    kicker: '5.2', title: "Jenis insurans", sub: "premium, tuntutan dan perlindungan",
    body: `
      <p class="lede">Insurans melindungi daripada kerugian kewangan akibat risiko yang boleh diinsuranskan. Pembeli membayar <b>premium</b> (setahun sekali, dua kali setahun atau sebulan) untuk <b>polisi</b> dengan jumlah <b>perlindungan</b> yang dipilih, dan memfailkan <b>tuntutan</b> untuk diganti rugi selepas kerugian.</p>
      <ul>
        <li><b>Insurans kesihatan</b> mengganti kos penjagaan yang perlu dari segi perubatan, dan dalam sesetengah kes penjagaan pencegahan. Ia selalunya faedah pekerja, majikan membayar sebahagian atau semua premium.</li>
        <li><b>Insurans kereta</b> melindungi kerosakan kereta pemegang polisi dan, sebagai perlindungan liabiliti, kerosakan dan kecederaan yang disebabkan pemandu kepada orang lain.</li>
        <li><b>Insurans pemilik rumah</b> dan <b>insurans penyewa</b> melindungi rumah atau barang di dalamnya, dan liabiliti atas kecederaan kepada orang lain, seperti jatuhnya seorang pelawat.</li>
        <li><b>Insurans hayat</b> membayar sejumlah wang kepada <b>benefisiari</b> yang dinamakan apabila orang yang diinsuranskan meninggal dunia, untuk menggantikan pendapatan yang hilang, membayar perbelanjaan akhir hayat atau membiayai keperluan masa depan tanggungan.</li>
        <li><b>Waranti lanjutan</b> dan kontrak perkhidmatan atas pembelian mahal, seperti kereta dan perkakas, bertindak sebagai sejenis insurans atas satu barang itu.</li>
      </ul>
      <p>Dalam rajah setiap polisi menunjukkan risiko yang dilindunginya, biru: peribadi, harta, liabiliti. Insurans kereta ialah satu-satunya yang melindungi ketiga-tiganya.</p>
      <p>Sesetengah insurans adalah <b>wajib</b>, dan peraturannya berbeza mengikut negeri dan negara. Kebanyakan negeri A.S. mewajibkan insurans liabiliti kereta, dan pemberi pinjaman yang memberikan gadai janji mewajibkan pemilik rumah menginsuranskan hartanya.</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "Apa yang dilindungi setiap polisi",
  },
  {
    kicker: '5.2', title: "Memilih perlindungan", sub: "premium, deduktibel dan toleransi risiko",
    body: `
      <p class="lede">Berapa banyak insurans yang diperlukan isi rumah bergantung pada keperluan undang-undang, <b>toleransi risiko</b>nya, dan bilangan <b>tanggungan</b>nya. Pada dasarnya, ia memutuskan berapa banyak risiko yang ditanggung sendiri.</p>
      <p><b>Deduktibel</b> ialah jumlah yang dibayar pemegang polisi untuk kerugian sebelum penanggung insurans membayar. Deduktibel yang lebih tinggi bermakna premium yang lebih rendah. Dua pelan kesihatan hipotesis (dipermudahkan: selepas deduktibel, pelan membayar semuanya):</p>
      ${planTable}
      <p>Tanpa bil, pelan deduktibel tinggi lebih murah ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))}. Dengan bil besar, pelan deduktibel rendah lebih murah ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))}. Kosnya sama pada bil ${usd0(M.DED_CROSS)}.</p>
      <ul>
        <li>Seseorang yang mempunyai <b>toleransi risiko rendah</b> mungkin membeli perlindungan yang lebih lengkap dengan premium lebih tinggi untuk mengelakkan kos mengejut kemudian.</li>
        <li>Seseorang yang mempunyai <b>toleransi risiko lebih tinggi</b> (dan simpanan untuk menampungnya) mungkin membeli perlindungan lebih sedikit atau deduktibel lebih tinggi, dengan mengetahui kecemasan boleh menelan lebih banyak kos daripada poket sendiri.</li>
        <li>Isi rumah yang mempunyai tanggungan memerlukan lebih: perlindungan kesihatan keluarga, lebih banyak kereta untuk diinsuranskan, lebih banyak insurans hayat untuk menyara mereka.</li>
      </ul>
      <p>Premium berkurang dengan tingkah laku yang kurang berisiko: rekod pemanduan bersih merendahkan premium kereta; tidak merokok merendahkan premium hayat. Dan berbohong dalam permohonan atau memalsukan tuntutan ialah <b>penipuan insurans</b>, satu jenayah; begitu juga penjual insurans yang memperdayakan tentang polisi atau faedahnya.</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "Bayar sekarang, atau bayar jika ia berlaku",
  },
  {
    kicker: '5.2', title: "Melindungi diri daripada penipuan", sub: "pinjaman pemangsa, pancingan data, kecurian identiti",
    body: `
      <p class="lede">Isi rumah menghadapi risiko peribadi dan kewangan daripada <b>pinjaman pemangsa</b> (penipuan dan taktik jualan agresif) dan daripada <b>penipuan</b>: pancingan data, kecurian identiti dan penipuan dalam talian.</p>
      <p>Pinjaman pemangsa menyembunyikan kosnya. Tiga cara hipotesis untuk meminjam ${usd0(M.LOAN.amt)} selama ${M.LOAN.days} hari:</p>
      ${loanTable}
      <p>Yuran ${usd0(M.LOANS[2].fee)} pinjaman gaji nampak kecil, tetapi ia ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} untuk dua minggu: ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = ${pc(M.PAYDAY_APR, 0)} setahun. Apabila disambung berulang kali, yuran bertimbun lebih cepat daripada pinjaman dilunaskan.</p>
      <p>Untuk melindungi diri daripada pinjaman pemangsa: <b>bandingkan terma pinjaman</b> daripada beberapa sumber mengikut kadar peratusan tahunan (APR), <b>tolak tekanan</b> untuk bersetuju dengan cepat, dan dapatkan nasihat daripada <b>kaunselor kredit bukan untung</b> sebelum menandatangani.</p>
      <p>Untuk melindungi diri daripada penipuan:</p>
      <ul>
        <li>Nilai sama ada sesuatu tawaran boleh dipercayai: pulangan terjamin, hadiah yang memerlukan bayaran, dan tarikh akhir yang mendesak ialah tanda amaran.</li>
        <li>Jangan kongsi maklumat peribadi atau kewangan sebagai jawapan kepada panggilan, teks atau e-mel yang tidak anda jangka (<b>pancingan data</b>); hubungi syarikat itu melalui nombor yang anda tahu.</li>
        <li><b>Bekukan</b> kredit anda di tiga biro kredit (percuma menurut undang-undang), supaya tiada sesiapa boleh membuka akaun atas nama anda: <b>kecurian identiti</b>.</li>
        <li>Jika anda ditipu, laporkannya dan dapatkan bantuan guaman.</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "$400 yang sama, tiga harga",
  },
  {
    kicker: '5.3', title: "Matlamat: pendidikan dan rumah", sub: "membayar untuk kolej, menyewa atau membeli",
    body: `
      <p class="lede">Matlamat jangka panjang selalunya termasuk membayar untuk <b>pendidikan pascamenengah</b> (sendiri atau tanggungan), <b>membeli rumah</b>, dan menyimpan untuk <b>persaraan</b>. Perancangan awal itulah yang menjadikannya mampu dibayar.</p>
      <p>Tempat belajar dan apa yang dipelajari bergantung pada matlamat kerjaya dan wang yang ada. Kolej biasanya dibayar dengan campuran simpanan, pinjaman pelajar, biasiswa, geran dan kerja-belajar. Satu tahun hipotesis:</p>
      ${collegeTable}
      <p>Geran dan biasiswa tidak perlu dibayar balik; pinjaman mesti dibayar balik, berserta faedah. <b>Pinjaman pelajar persekutuan</b> mungkin mempunyai kadar faedah lebih rendah dan pembayaran balik lebih fleksibel daripada pinjaman <b>swasta</b>, dan sesetengahnya <b>bersubsidi</b>: kerajaan membayar faedah semasa pelajar masih di sekolah.</p>
      <p>Tempat tinggal, dan sama ada menyewa atau membeli, bergantung pada pilihan dan wang. Rumah dibeli dengan simpanan (<b>bayaran pendahuluan</b>) dan pinjaman <b>gadai janji</b> yang pembeli mesti layak memperolehnya. Bayaran bulanan bergantung pada saiz pinjaman, tempoh pembayaran balik dan kadar faedah, yang <b>tetap</b> sepanjang hayat pinjaman atau <b>boleh laras</b>. Bagi rumah ${usd0(M.HOME.price)} dengan bayaran pendahuluan ${pc(M.HOME.down, 0)}, ${usd0(M.LOAN_AMT)} dipinjam pada ${pc(M.MORT.eg, 0)}:</p>
      ${mortTable}
      <p>Pinjaman 15 tahun berharga ${usd0(M.PAY15 - M.PAY30)} lebih sebulan dan ${usd0(M.INT30 - M.INT15)} kurang faedah keseluruhannya. Setiap mata pada kadar mengubah bayaran sebanyak kira-kira ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)} sebulan bagi pinjaman 30 tahun.</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "Bayaran dan kadar",
  },
  {
    kicker: '5.3', title: "Matlamat: persaraan dan pemberian", sub: "sumber pendapatan persaraan, simpanan automatik, kebajikan",
    body: `
      <p class="lede">Bila hendak bersara, dan di mana hendak tinggal ketika itu, bergantung pada pilihan, kesihatan dan wang yang ada. Pendapatan persaraan biasanya datang daripada beberapa sumber serentak.</p>
      <ul>
        <li><b>Social Security</b> (di A.S.): faedah bulanan dari umur 62, lebih besar jika ditangguhkan lebih lama, sehingga umur 70.</li>
        <li><b>Pelan yang ditaja majikan</b> seperti 401(k), dibiayai melalui potongan gaji, selalunya dengan caruman sepadan daripada majikan.</li>
        <li><b>Pelaburan peribadi</b>, seperti akaun persaraan individu (IRA).</li>
        <li><b>Pendapatan berterusan</b> daripada kerja separuh masa.</li>
      </ul>
      <p>Pasangan hipotesis dalam rajah mengeluarkan ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}: ${usd0(M.RET_TOTAL)} sebulan berbanding perbelanjaan ${usd0(M.RET_NEED)}. Tanpa lapisan simpanan, Social Security sahaja akan menampung ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}.</p>
      <p>Menyimpan sukar dilakukan dengan kekuatan kemahuan. <b>Teknologi kewangan</b> menghapuskan keputusan itu: <b>potongan gaji</b> ke dalam pelan persaraan, atau <b>pemindahan automatik</b> sebanyak, katakan, ${usd0(M.AUTO.per)} setiap hari gaji ke dalam simpanan (${usd0(M.AUTO.per * M.AUTO.periods)} setahun, tanpa disedari).</p>
      <p>Pasangan yang menggabungkan kewangan mereka mengelakkan konflik dengan berbincang dan bersetuju tentang matlamat jangka panjang sebelum wang diperuntukkan kepadanya.</p>
      <p><b>Pemberian kebajikan</b> juga ialah matlamat. Organisasi mana yang hendak disokong, dan bagaimana (pemberian sekali sahaja, derma berulang, atau pemberian <b>legasi</b> yang ditinggalkan dalam wasiat), bergantung pada bagaimana misi dan impak sesebuah badan bukan untung sesuai dengan nilai pemberi. Pemberian kepada badan amal yang layak juga mungkin boleh ditolak daripada cukai.</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "Pendapatan daripada empat sumber",
  },
  {
    kicker: '5.3', title: "Aset kewangan", sub: "risiko dan pulangan jangkaan",
    body: `
      <p class="lede">Wang yang disimpan untuk matlamat jangka panjang boleh dipegang dalam banyak <b>aset kewangan</b>, dan ia berbeza dari segi risiko kerugian dan pulangan jangkaan. Lebih banyak pulangan jangkaan hanya datang dengan lebih banyak risiko.</p>
      <ul>
        <li><b>Akaun simpanan</b> dan <b>sijil deposit</b> (CD): risiko rendah. Deposit diinsuranskan oleh kerajaan persekutuan (FDIC di bank, NCUA di koperasi kredit) sehingga ${usd0(M.FDIC)} bagi setiap pendeposit bagi setiap institusi, dan CD membayar kadar tetap untuk tempoh tetap. Pulangan rendah.</li>
        <li><b>Bon</b>: pinjaman kepada kerajaan atau syarikat yang membayar faedah. Bon kerajaan antara yang paling selamat.</li>
        <li><b>Saham</b>: bahagian pemilikan dalam sesebuah syarikat. Nilai saham bergantung pada kejayaan perniagaan, jadi ia berisiko lebih tinggi, dengan pulangan jangkaan lebih tinggi.</li>
        <li><b>Dana bersama</b>: wang terkumpul daripada ramai pelabur, dilaburkan dalam banyak saham dan/atau bon.</li>
      </ul>
      ${assetTable}
      <p>Angka-angka ini ilustrasi, bukan data: yang benar ialah susunannya. Simpanan diinsuranskan (biru) berada pada risiko sifar dan pulangan terendah; saham satu syarikat berayun paling banyak. Dana yang terdiri daripada banyak saham menjangka pulangan hampir sama dengan satu saham dengan ayunan kurang separuh, tanda pertama kepelbagaian (5.3, halaman terakhir).</p>
      <p>Membeli saham atau bon memerlukan <b>broker</b>. <b>Broker diskaun</b> mengenakan yuran lebih rendah dan memberi nasihat lebih sedikit daripada firma <b>perkhidmatan penuh</b>.</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "Risiko berbanding pulangan",
  },
  {
    kicker: '5.3', title: "Pengkompaunan", sub: "sebab bermula awal menang",
    body: `
      <p class="lede">Penyimpan yang bermula muda dan memegang asetnya lama memperoleh lebih banyak, kerana <b>pengkompaunan</b>: pulangan setiap tahun diperoleh atas pulangan setiap tahun sebelumnya.</p>
      <p>Pada ${pc(M.CMP.rate, 0)} setahun yang hipotesis, baki berkembang dengan faktor 1.07 setiap tahun: ${usd0(1000)} menjadi ${usd0(1000 * 1.07 ** 10)} dalam 10 tahun dan ${usd0(1000 * 1.07 ** 30)} dalam 30. Pertumbuhannya perlahan pada mulanya dan pantas pada akhirnya.</p>
      ${tbl(['', 'saves', "melabur", `mempunyai pada umur ${M.CMP.end}`], M.SAVERS.map((s, i) => [s.name, `${usd0(M.CMP.per)} setahun, umur ${s.from} hingga ${s.to - 1}`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name} berhenti pada umur ${ana.to}, dengan ${usd0(M.balance(ana, ana.to))}, dan tidak menambah apa-apa lagi. Ia berkompaun selama ${M.CMP.end - ana.to} tahun: ${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}. ${ben.name} melabur tiga kali ganda lebih banyak dan berakhir ${usd0(M.AT65[0] - M.AT65[1])} di belakang: wangnya mempunyai kurang masa untuk berkembang.</p>
      <p>Semakan pantas: pada kadar <i>r</i>% setahun, wang berganda dalam kira-kira 72 ÷ <i>r</i> tahun (<b>peraturan 72</b>): pada 7%, kira-kira setiap ${+(72 / 7).toFixed(1)} tahun.</p>
      <p>Pengkompaunan bertindak menentang peminjam dengan cara yang sama: faedah tidak berbayar atas hutang juga memperoleh faedah.</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "Masa melakukan kerjanya",
  },
  {
    kicker: '5.3', title: "Apa yang mengurangkan pulangan", sub: "yuran, cukai, inflasi dan kecenderungan",
    body: `
      <p class="lede">Pulangan <b>nominal</b> bukan apa yang disimpan pelabur. Yuran, cukai dan inflasi masing-masing mengambil bahagian, dan kecenderungan pelabur sendiri boleh mengambil lebih banyak.</p>
      <ul>
        <li><b>Yuran</b>: yuran transaksi untuk membeli dan menjual, yuran pengurusan atas dana, yuran untuk nasihat profesional. Ia dikeluarkan setiap tahun, jadi ia juga berkompaun. Atas ${usd0(M.DRAG.P)} pada ${pc(M.DRAG.ret, 0)} selama ${M.DRAG.years} tahun, yuran tahunan ${pc(M.DRAG.fee, 0)} mengurangkan ${usd0(M.D30[0])} kepada ${usd0(M.D30[1])}.</li>
        <li><b>Cukai</b> atas faedah, dividen dan keuntungan modal. Pelabur membandingkan sama ada pulangan sesuatu aset dicukai, dan pada kadar berapa: faedah dicukai sebagai pendapatan; keuntungan modal jangka panjang pada ${M.LTCG.join(', ')}%; sesetengah akaun (seperti 401(k) atau IRA) menangguhkan atau mengelakkan cukai.</li>
        <li><b>Inflasi</b> mengurangkan kuasa beli wang. Pulangan <b>benar</b> (dilaraskan mengikut inflasi) ialah kira-kira pulangan nominal tolak inflasi: (1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}. Selepas yuran dan inflasi ${pc(M.DRAG.infl, 0)}, ${usd0(M.D30[1])} membeli apa yang dibeli ${usd0(M.D30[2])} hari ini (merah).</li>
      </ul>
      <p>Pelabur melihat kedua-dua pulangan nominal dan benar apabila memilih aset.</p>
      <p><b>Kecenderungan tingkah laku</b> yang biasa juga merosakkan pulangan. <b>Keyakinan berlebihan</b> menyebabkan pelabur mengambil risiko yang tidak perlu, seperti bertaruh banyak pada satu saham. <b>Keengganan rugi</b>, merasai kerugian lebih daripada keuntungan yang sama banyak, menyebabkan mereka menjual semasa kemerosotan, mengunci kerugian itu.</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "Nominal, selepas yuran, benar",
  },
  {
    kicker: '5.3', title: "Pelan menyimpan dan melabur", sub: "ufuk masa, toleransi risiko, kepelbagaian",
    body: `
      <p class="lede">Untuk mengejar matlamat jangka panjang, isi rumah memutuskan bagaimana membahagikan wangnya antara aset kewangan. Ia menimbang berapa kos setiap matlamat, berapa banyak yang boleh disimpan setiap tempoh gaji, <b>ufuk masa</b>nya, <b>toleransi risiko</b>nya, dan pulangan jangkaan setiap aset.</p>
      <p>Rajah mengikuti ${usd0(10000)} selama 10 tahun mengikut pulangan hipotesis, dengan kejatuhan pada tahun 3:</p>
      ${pathTable}
      <ul>
        <li><b>Ufuk masa yang panjang</b> boleh memegang aset yang lebih berisiko dan berpulangan lebih tinggi, kerana ada masa untuk menunggu ia pulih selepas kemerosotan: selepas 10 tahun dana saham mendahului.</li>
        <li><b>Ufuk masa yang pendek</b> mengutamakan aset yang lebih selamat. Wang yang diperlukan pada tahun ${M.MIX.need} terpaksa dijual sejurus selepas kejatuhan saham sebanyak ${pc(PCT_STOCK_FALL, 0)}.</li>
        <li>Toleransi risiko rendah menunjukkan simpanan diinsuranskan dan CD dengan pulangan lebih rendah; toleransi lebih tinggi menunjukkan saham dan dana bersama.</li>
      </ul>
      <p><b>Kepelbagaian</b> menyebarkan wang merentasi aset dengan risiko dan pulangan jangkaan yang berbeza. Campuran ${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} jatuh hanya ${pc(PCT_MIX_FALL, 0)} dalam kejatuhan dan masih berkembang kepada ${usd0(M.PATHS[2][10])}: pulangan jangka panjang lebih tinggi tanpa risiko berlebihan.</p>
      <p>Pelabur membandingkan keputusan mereka dengan <b>penanda aras</b>, seperti indeks saham (S&amp;P 500, bagi 500 syarikat besar A.S.) atau indeks bon. Mereka yang mahu bantuan memilih <b>penasihat kewangan</b> mengikut pelesenan, pensijilan (seperti Certified Financial Planner), pendidikan, pengalaman dan kos.</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "Melalui satu kejatuhan",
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
const taxFacts = { income: () => [["Maya ditahan setahun", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["kadar persekutuan jangka panjang", `${M.LTCG.join(', ')}%`], ["keuntungan jangka pendek", "dicukai sebagai pendapatan"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["nilai taksiran", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["setahun", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}: pada ${t.on}; ${t.who}.`, facts: taxFacts[t.k] }])),
  taxnow: { text: "Cukai yang tiba gilirannya, diangkat dari alasnya.", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `Social Security: ${pc(M.FICA.ss)} daripada upah daripada pekerja dan jumlah yang sama daripada majikan, sehingga asas upah; ${pc(2 * M.FICA.ss)} daripada orang yang bekerja sendiri.`, facts: () => [["pada gaji Maya", usd(M.SS)], ["asas upah, 2026", usd0(M.FICA.base2026)]] },
  med: { text: `Medicare: ${pc(M.FICA.med, 2)} daripada setiap pihak atas semua upah; ${pc(2 * M.FICA.med)} daripada orang yang bekerja sendiri.`, facts: () => [["pada gaji Maya", usd(M.MED)], ["tambahan melebihi " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "Kadar sut: kadar atas setiap dolar seterusnya pendapatan bercukai. Setiap kadar hanya terpakai di dalam jalurnya.", facts: s => [['income', usd0(brx(s))], ["kadar marginal", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "Kadar purata: jumlah cukai dibahagi pendapatan bercukai. Ia meningkat dengan pendapatan, tetapi kekal di bawah kadar sut tertinggi yang dibayar.", facts: s => [['income', usd0(brx(s))], ["kadar purata", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "Cukai terhutang: kawasan di bawah anak tangga kadar sut, jalur demi jalur.", facts: s => [["pendapatan boleh dikenakan cukai", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "Pendapatan bercukai: pendapatan selepas potongan praukai dan potongan standard atau terperinci.", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "Cukai terhutang pada jadual yang dipermudahkan. Cerunnya ialah kadar sut.", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `Potongan ${usd0(M.CR.amt)}: pendapatan bercukai berkurang ${usd0(M.CR.amt)}, jadi cukai berkurang sebanyak kadar sut didarab jumlah itu.`, facts: () => [["kadar marginal", pc(M.marginal(M.CR.x), 0)], ["cukai dijimatkan", usd0(M.CR_DED)]] },
  cred: { text: `Kredit ${usd0(M.CR.amt)}: cukai itu sendiri berkurang ${usd0(M.CR.amt)}.`, facts: () => [["cukai sebelum", usd0(M.taxOn(M.CR.x))], ["cukai selepas", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "Pendapatan bercukai dan cukainya, sebelum dan selepas.", facts: () => [["pendapatan boleh dikenakan cukai", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "Gaji kasar: semua yang diperoleh dalam tempoh gaji, sebelum sebarang potongan.", facts: () => [['salary', usd0(M.PAY.salary)], ["tempoh gaji", M.PAY.periods], ["gaji kasar", usd(M.GROSS)]] },
  pre: { text: "Potongan sukarela yang dipilihnya, kedua-duanya praukai: tidak dimasukkan dalam pendapatan yang dicukai.", facts: () => [['401(k)', usd(M.K401)], ["insurans kesihatan", usd(M.HEALTH)], ["cukai pendapatan yang dijimatkan", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "Potongan wajib, ditahan oleh undang-undang: cukai pendapatan dan cukai gaji.", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "Gaji bersih: apa yang tinggal selepas setiap potongan, jumlah cek gaji.", facts: () => [["gaji bersih", usd(M.NET)], ["bahagian daripada gaji kasar", pc(M.NET / M.GROSS, 0)], ["sebulan", usd(M.MONTH_NET)]] },
  plan: { text: "Pelan Maya untuk gaji bersih sebulan, baris demi baris: keperluan berwarna kelabu, kehendak berwarna biru.", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "Simpanan: apa yang tinggal selepas perbelanjaan, dan apa yang akan diketepikan oleh panduan umum.", facts: () => [["pelannya", usd(M.SAVE)], ["20% daripada gaji bersih", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "Panduan umum 50/30/20 dikenakan pada gaji bersihnya.", facts: () => [["keperluan, 50%", usd0(M.RULE[0] * M.MONTH_NET)], ["kehendak, 30%", usd0(M.RULE[1] * M.MONTH_NET)], ["simpanan, 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n} pemandu, masing-masing menghadapi kebarangkalian kecil yang sama untuk kerugian besar.`, facts: () => [["kebarangkalian kerugian", pc(M.POOL.p, 0)], ["saiz kerugian", usd0(M.POOL.loss)], ["jangkaan kerugian setiap orang", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "Pemandu yang mengalami kerugian tahun ini. Kolam membayar tuntutan mereka.", facts: () => [['claims', M.HIT.length], ["dibayar keluar", usd0(M.POOL_OUT)]] },
  pool: { text: "Kolam penanggung insurans: premium daripada semua, tuntutan kepada yang sedikit. Baki menampung kos dan keuntungan.", facts: () => [["premium masuk", usd0(M.POOL_IN)], ["tuntutan keluar", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `Insurans ${p.name}: ${p.what}. ${p.note[0].toUpperCase() + p.note.slice(1)}.`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "Polisi yang tiba gilirannya.", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `Deduktibel rendah: ${usd0(A.prem)} sebulan dalam premium; dia membayar ${usd0(A.ded)} pertama bil.`, facts: s => [['bills', usd0(dl(s))], ["tahunnya", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `Deduktibel tinggi: ${usd0(Bp.prem)} sebulan; dia membayar ${usd0(Bp.ded)} pertama bil.`, facts: s => [['bills', usd0(dl(s))], ["tahunnya", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "Tempat kedua-dua pelan berkos sama. Di bawahnya deduktibel tinggi lebih murah; di atasnya deduktibel rendah.", facts: () => [['bills', usd0(M.DED_CROSS)], ["mana-mana pelan", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "Bil perubatan tahun ini, digerakkan daripada tiada kepada besar.", facts: s => [['bills', usd0(dl(s))], ["pelan yang lebih murah", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `yuran tetap ${usd0(M.LOANS[i].fee)} untuk dua minggu` : `${pc(M.LOANS[i].apr, 0)} setahun`}.`, facts: () => [["kos $400, 14 hari", usd(M.loanCost(M.LOANS[i]))], ["sebagai kadar tahunan", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `Gadai janji kadar tetap ${M.MORT.terms[0]} tahun atas ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["jumlah faedah", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `Gadai janji kadar tetap ${M.MORT.terms[1]} tahun atas ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["jumlah faedah", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "Kadar faedah atas pinjaman: semakin tinggi, semakin besar setiap bayaran.", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}: satu sumber pendapatan persaraan pasangan itu.`, facts: () => [["sebulan", usd0(M.RETIRE[i][1])], ["bahagian daripada pendapatan", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "Apa yang dijangka dibelanjakan pasangan itu setiap bulan semasa persaraan.", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["lebihan", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `: diinsuranskan sehingga ${usd0(M.FDIC)}` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk} mata`], ["pulangan jangkaan", `${a.ret}%`]] }])),
  asnow: { text: "Aset yang tiba gilirannya.", facts: s => [['asset', asset(s).name], ["pulangan jangkaan", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name} menyimpan ${usd0(M.CMP.per)} setahun dari umur ${ana.from} hingga ${ana.to - 1}, kemudian membiarkannya berkembang.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["dimasukkan", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name} menyimpan ${usd0(M.CMP.per)} setahun dari umur ${ben.from} hingga ${ben.to - 1}.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["dimasukkan", usd0(M.PUT_IN[1])]] },
  years: { text: "Tahun-tahun setiap orang membuat deposit.", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `Pulangan nominal: ${pc(M.DRAG.ret, 0)} setahun.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `Selepas yuran tahunan ${pc(M.DRAG.fee, 0)}: ${pc(M.DRAG.ret - M.DRAG.fee, 0)} setahun.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `Selepas yuran dan inflasi ${pc(M.DRAG.infl, 0)}, dalam dolar hari ini: ${pc(M.REAL_RATE, 2)} setahun.`, facts: s => [['year', dt(s).toFixed(0)], ["membeli apa yang dibeli ini hari ini", usd0(M.growReal(dt(s)))]] },
  stock: { text: "Dana saham atas pulangan hipotesis, dengan kejatuhan 30% pada tahun 3.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "Dana bon atas pulangan hipotesis: lebih rendah, lebih stabil.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)} saham dan ${pc(1 - M.MIX_W, 0)} bon, diseimbang semula setiap tahun: campuran pelbagai.`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `Ufuk masa yang pendek: wang itu diperlukan selepas tahun ${M.MIX.need}, sejurus selepas kejatuhan.`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }
