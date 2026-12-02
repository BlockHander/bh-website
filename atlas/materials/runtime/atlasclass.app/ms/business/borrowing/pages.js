// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APY pada APR 6%", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["petua 72", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["minimum untuk membuka", ...M.VEH.map(v => money(v.min))],
  ["yuran bulanan", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "keluarkan pada bila-bila masa", "keluarkan pada bila-bila masa, beberapa cek", `dikunci ${M.VEH[2].lock} bulan; penalti pengeluaran awal`],
  [`setahun atas ${money(M.VEH_BIG)}`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`setahun atas ${money(M.VEH_SMALL)}`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `faedah pada tahun pertama atas ${money(M.KIND_PRINC)}`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["skor FICO", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["APR yang ditawarkan", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "bayaran bulanan", "jumlah faedah"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "bayaran pertama", "bulan untuk melunaskan", "jumlah faedah"], [
  [`minimum (${pc(C.minPct, 0)}, sekurang-kurangnya ${money(C.floor)})`, m2(M.CARD_M1), `${M.CARD_MIN.months} (${Math.floor(M.CARD_MIN.months / 12)} tahun ${M.CARD_MIN.months % 12} bulan)`, m2(M.CARD_MIN.interest)],
  [`${money(C.fixed)} sebulan`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "bayaran pendahuluan", 'borrowed', 'APR', "bayaran bulanan", "jumlah faedah"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "Bab 3", title: "Menyimpan dan meminjam secara peribadi", sub: "faedah diperoleh, faedah dibayar",
    body: `
      <p class="lede">Faedah ialah harga wang dari masa ke masa. Penyimpan dibayar faedah; peminjam membayarnya. Aritmetik yang sama berjalan dua hala.</p>
      <p>Rajah memasukkan ${money(M.OPEN.d)} sebulan ke dalam akaun yang membayar ${pc(M.OPEN.apr, 0)} setahun, dikompaun setiap bulan, selama ${M.OPEN.years} tahun. Deposit berjumlah ${money(M.OPEN_IN)} (biru). Baki mencapai ${money(M.OPEN_END)}: ${money(M.OPEN_INT)} yang selebihnya ialah faedah (merah), kebanyakannya faedah yang diperoleh atas faedah terdahulu.</p>
      <p>Terbalikkan keadaan dan baki kad kredit pada ${pc(C.apr, 0)} bertumbuh dengan cara yang sama menentang peminjam: membayar hanya minimum atas ${money(C.B)} mengambil masa ${Math.floor(M.CARD_MIN.months / 12)} tahun dan berkos ${money(M.CARD_MIN.interest)} faedah.</p>
      <p>Bab ini mengikuti seorang pengguna melalui sistem kewangan: mula-mula sebagai <b>penyimpan</b>, memilih berapa banyak untuk disimpan dan di mana menyimpannya; kemudian sebagai <b>peminjam</b>, memilih pinjaman, membina kredit dan mengurus hutang.</p>
      <p>Ini ialah Unit 3, Bahagian 1 AP Business with Personal Finance. Unit 3 Bahagian 1 dan 2 bersama-sama ialah 25–35% daripada bahagian aneka pilihan, dan soalan jawapan bebas Personal Finance meminta anda membaca angka sebuah isi rumah dan mengesyorkan cara ia mencapai matlamatnya.</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "Deposit, dan faedah atasnya",
  },
  {
    kicker: '3.1', title: "Mengapa orang menyimpan", sub: "pendapatan, perbelanjaan dan matlamat",
    body: `
      <p class="lede">Kebanyakan pengguna <b>memperoleh pendapatan</b> dengan bekerja untuk sebuah organisasi: perniagaan, pertubuhan bukan untung atau kerajaan. Yang lain memperolehnya daripada bekerja sendiri, harta sewaan, program kerajaan, pelaburan atau akaun persaraan.</p>
      <p>Pendapatan dibelanjakan untuk produk yang menangani masalah, keperluan dan kehendak, dan apa yang tidak dibelanjakan boleh <b>disimpan</b>. Rajah membahagikan gaji bersih sebulan hipotesis sebanyak ${money(P.net)}: ${money(P.spend)} dibelanjakan dan ${money(M.SAVE)} disimpan, ${pc(M.SAVE_RATE, 0)} daripadanya.</p>
      <p>Orang menyimpan untuk:</p>
      <ul>
        <li><b>pembelian besar pada masa depan</b>: kereta, rumah, yuran kolej;</li>
        <li><b>kecemasan</b>: kehilangan kerja, penyakit, pembaikan kereta;</li>
        <li><b>persaraan</b>: sumber pendapatan setelah mereka berhenti bekerja.</li>
      </ul>
      <p>${money(M.SAVE)} itu dibahagikan antara ketiga-tiganya setiap bulan: ${P.goals.map(([n, a]) => `${money(a)} ke ${n}`).join(', ')}. Selepas ${P.months} bulan jumlahnya ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}.</p>
      <p>Menyimpan dengan matlamat dalam fikiran lebih mudah daripada menyimpan apa yang tinggal: matlamat menetapkan jumlah, tarikh dan sebab untuk terus berusaha.</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "Gaji sebulan, dan tiga matlamat",
  },
  {
    kicker: '3.1', title: "Faedah mudah dan faedah kompaun", sub: "menyimpan membina aset yang memberi pulangan",
    body: `
      <p class="lede">Wang yang disimpan ialah <b>aset</b> peribadi, dan ia boleh memperoleh <b>faedah</b>: bayaran daripada bank atau koperasi kredit untuk penggunaan wang itu, dan sumber pendapatan semasa atau masa depan.</p>
      <p>Faedah yang diperoleh penyimpan bergantung pada <b>kadar faedah</b>, <b>jumlah yang disimpan</b>, <b>jenis instrumen simpanan</b> (kemudian dalam bab ini), dan <b>keadaan ekonomi</b>, yang menaikkan dan menurunkan kadar.</p>
      <p><b>Faedah mudah</b> dibayar atas prinsipal sahaja: ${money(S.P)} pada ${pc(S.r, 0)} memperoleh ${money(S.P * S.r)} setiap tahun, ${money(M.SI_SIMPLE)} selepas ${S.years} tahun.</p>
      <p><b>Faedah kompaun</b> dibayar atas keseluruhan baki, termasuk faedah yang sudah diperoleh. Pada tahun pertama ${money(S.P)} memperoleh ${money(S.P * S.r)}, menjadi ${m2(M.SI_Y1)}; pada tahun kedua ia memperoleh ${m2(M.SI_Y1 * S.r)}, menjadi ${m2(M.SI_Y2)}. Selepas ${S.years} tahun:</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>Secara amnya, <i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>, dengan <i>P</i> ialah prinsipal, <i>r</i> kadar tahunan, <i>n</i> bilangan kali setahun faedah dikompaun dan <i>t</i> bilangan tahun. Jalur merah ialah faedah atas faedah: ${m2(M.SI_COMP - M.SI_SIMPLE)} menjelang tahun ${S.years}. Masa melakukan kebanyakan kerja, itulah sebabnya bermula awal penting.</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "Mudah berbanding kompaun",
  },
  {
    kicker: '3.1', title: "APR, APY dan masa", sub: "kekerapan faedah dikompaun, dan berapa lama wang berganda",
    body: `
      <p class="lede">Kadar sesebuah akaun boleh dinyatakan dalam dua cara. <b>APR</b> (kadar peratusan tahunan) ialah kadar tahunan sebelum pengkompaunan. <b>APY</b> (hasil peratusan tahunan) ialah apa yang sebenarnya diperoleh baki dalam setahun, termasuk pengkompaunan.</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>Semakin kerap faedah dikompaun, semakin tinggi APY bagi APR yang sama. Akaun simpanan dan CD mengiklankan APY mereka, supaya tawaran boleh dibandingkan secara langsung; pinjaman dan kad kredit dinyatakan mengikut APR.</p>
      <p><b>Petua 72</b> menganggar berapa lama wang berganda: 72 dibahagi dengan kadar tahunan dalam peratus. Rajah menumbuhkan ${money(S.P)} pada tiga kadar:</p>
      ${dblTable}
      <p>Menggandakan kadar kira-kira membahagi dua masa untuk berganda. Sepanjang hayat bekerja perbezaannya besar: pada ${pc(M.DBL[1], 0)} wang berganda kira-kira empat kali dalam ${4 * M.DBL72[1]} tahun, enam belas kali ganda daripada permulaan; pada ${pc(M.DBL[0], 0)}, hanya dua kali.</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "Berganda pada 3, 6 dan 9 peratus",
  },
  {
    kicker: '3.1', title: "Insentif untuk menyimpan", sub: "pelan automatik, pelan persaraan, akaun simpanan kesihatan",
    body: `
      <p class="lede">Program boleh menjadikan menyimpan lebih mudah, atau lebih murah.</p>
      <ul>
        <li><b>Pelan simpanan automatik</b> memindahkan jumlah pendapatan yang ditetapkan ke simpanan setiap tempoh gaji, sebelum ia sempat dibelanjakan.</li>
        <li><b>Pelan simpanan persaraan</b>, seperti 401(k) majikan atau IRA, membolehkan individu menjimatkan cukai apabila menyimpan untuk persaraan. Ramai majikan menambah <b>caruman padanan</b>.</li>
        <li><b>Akaun simpanan kesihatan</b> (HSA) membolehkan individu menjimatkan cukai atas wang yang diketepikan untuk perbelanjaan berkaitan kesihatan.</li>
      </ul>
      <p>Dalam satu kes hipotesis, seorang pekerja memasukkan ${money(I.contrib)} daripada setiap gaji ke dalam pelan persaraan prapotongan cukai. Cukai pendapatan ${pc(I.tax, 0)} tidak dikenakan atas ${money(I.contrib)} itu, jadi gaji bawa pulang hanya jatuh ${money(M.INC_TAKE)}: ${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}.</p>
      <p>Majikan memadankan ${pc(I.match, 0)} caruman itu, ${money(M.INC_MATCH)}. Jadi ${money(M.INC_TOTAL)} masuk ke dalam simpanan bagi ${money(M.INC_TAKE)} gaji bawa pulang: hampir ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)} dolar disimpan bagi setiap dolar yang dilepaskan.</p>
      <p>Padanan yang tidak diambil ialah wang yang ditinggalkan di atas meja, itulah sebabnya isi rumah yang mempunyai sedikit ruang dalam belanjawannya biasanya mencarum sekurang-kurangnya cukup untuk memperoleh padanan penuh.</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "Caruman $200",
  },
  {
    kicker: '3.1', title: "Halangan untuk menyimpan", sub: "pendapatan, perbelanjaan dan minda",
    body: `
      <p class="lede">Sesetengah halangan untuk menyimpan berkaitan wang: <b>pendapatan tidak tetap</b> (kerja bermusim, kerja gig, komisen) atau <b>perbelanjaan berulang yang melebihi pendapatan</b>, yang tidak meninggalkan apa-apa untuk disimpan.</p>
      <p>Yang lain bersifat psikologi:</p>
      <ul>
        <li><b>Kepuasan segera</b>: ganjaran sekarang terasa lebih besar daripada yang lebih besar kemudian.</li>
        <li><b>Pembelian impulsif</b>: pembelian tanpa rancangan yang menyisihkan pelan.</li>
        <li><b>Inflasi gaya hidup</b>: perbelanjaan naik apabila pendapatan naik, jadi kenaikan gaji tidak pernah menjadi simpanan.</li>
      </ul>
      <p>Rajah mengikuti seorang pekerja hipotesis yang berpendapatan ${money(L.inc0)} setahun, dengan kenaikan gaji ${pc(L.g, 0)} setahun. Perbelanjaan bermula pada ${money(L.spend0)}. Jika perbelanjaan seiring dengan pendapatan (merah), pekerja menyimpan ${money(L.inc0 - L.spend0)} pada tahun pertama dan ${money(M.LIFE_SAVED_A)} dalam ${L.years} tahun. Jika perbelanjaan ditahan pada pertumbuhan ${pc(L.held, 0)} (biru), kira-kira kadar kenaikan harga, kebanyakan setiap kenaikan gaji disimpan: ${money(M.LIFE_SAVED_B)} dalam ${L.years} tahun yang sama.</p>
      <p>Mengautomasikan simpanan, menetapkan matlamat dan menunggu sebelum pembelian tanpa rancangan semuanya menentang daya-daya ini.</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "Inflasi gaya hidup",
  },
  {
    kicker: '3.1', title: "Faktor PESTEL dan menyimpan", sub: "ekonomi, inflasi, cukai dan undang-undang",
    body: `
      <p class="lede">Faktor di luar isi rumah mengubah kedua-dua nilai menyimpan dan betapa sukarnya ia.</p>
      <p><b>Ekonomi.</b> Kestabilan dan prestasi ekonomi menjejaskan pendapatan dan kos sara hidup. Dalam ekonomi yang lemah orang mungkin kehilangan pendapatan; dalam ekonomi yang kukuh kos sara hidup mungkin naik. Kedua-duanya boleh meninggalkan lebih sedikit selepas perbelanjaan perlu untuk disimpan.</p>
      <p><b>Inflasi</b>, kenaikan harga barang dan perkhidmatan, menghakis <b>kuasa beli</b> simpanan: dolar yang sama membeli lebih sedikit kemudian. Rajah menyimpan ${money(F.P)} dalam akaun yang membayar ${pc(F.rate, 0)} sementara harga naik ${pc(F.infl, 0)} setahun. Selepas ${F.years} tahun bakinya ${money(M.INF_NOM)} (biru), tetapi ia membeli apa yang dibeli ${money(M.INF_REAL)} hari ini (merah). Kerugian yang dijangka itu boleh melemahkan semangat menyimpan, atau mendorong penyimpan ke arah instrumen yang membayar lebih.</p>
      <p><b>Politik.</b> Dasar cukai kerajaan boleh menggalakkan menyimpan: individu boleh mengecualikan daripada pendapatan bercukai apa yang mereka masukkan ke dalam akaun yang ditetapkan untuk persaraan, penjagaan kesihatan, penjagaan kanak-kanak atau tujuan lain.</p>
      <p><b>Undang-undang.</b> Agensi kerajaan mengawal selia institusi kewangan seperti bank perdagangan dan koperasi kredit, untuk melindungi pengguna dan memastikan institusi itu stabil. FDIC menginsuranskan deposit di bank, NCUA di koperasi kredit, dan Consumer Financial Protection Bureau menguatkuasakan undang-undang kewangan pengguna.</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "Dolar, dan apa yang dibelinya",
  },
  {
    kicker: '3.1', title: "Pelan simpanan", sub: "berapa banyak, untuk apa, menjelang bila",
    body: `
      <p class="lede">Berapa banyak yang disimpan pengguna bergantung pada <b>matlamat</b> peribadi dan kewangan serta <b>pendapatan dan perbelanjaan</b> semasa. Orang yang mempunyai matlamat yang jelas, dan lebih sedikit halangan, berkemungkinan menyimpan lebih banyak.</p>
      <p>Pelan menukarkan matlamat kepada jumlah bulanan. Seorang penyimpan hipotesis mahukan ${money(G.amt)} untuk bayaran pendahuluan kereta dalam ${G.months} bulan, dalam akaun yang membayar APR ${pc(G.apr, 0)} dikompaun setiap bulan. Dengan faedah ${pc(G.apr, 0)} ÷ 12 sebulan, deposit setiap bulan ialah</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>Deposit berjumlah ${m2(M.GOAL_IN)} (biru); faedah menambah ${m2(M.GOAL_INT)} (merah). Tanpa faedah ia memerlukan ${m2(G.amt / G.months)} sebulan. Jangka masa yang pendek meninggalkan sedikit ruang untuk faedah berfungsi: kebanyakan matlamat jangka pendek ialah deposit penyimpan sendiri.</p>
      <p><b>Dana kecemasan</b> biasanya didahulukan. Panduan umum ialah ${M.EMERG.lo} hingga ${M.EMERG.hi} bulan perbelanjaan asas: dengan ${money(M.EMERG.essentials)} sebulan untuk keperluan asas, ${money(M.EMERG.lo * M.EMERG.essentials)} hingga ${money(M.EMERG.hi * M.EMERG.essentials)}, disimpan di tempat yang boleh dicapai dengan cepat dan selamat.</p>
      <p>Pelan kemudian menyemak belanjawan: bolehkah ${m2(M.GOAL_DEP)} sebulan diambil daripada pendapatan selepas perbelanjaan? Jika tidak, jumlah matlamat, tarikhnya atau perbelanjaan mesti berubah.</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "Deposit ke arah satu matlamat",
  },
  {
    kicker: '3.1', title: "Instrumen simpanan", sub: "akaun simpanan, akaun pasaran wang dan CD",
    body: `
      <p class="lede">Pengguna memilih cara dan tempat menyimpan berdasarkan jumlah yang disimpan, matlamat, tempoh masa, faktor PESTEL, serta faedah dan kos <b>instrumen simpanan</b> yang ditawarkan bank dan koperasi kredit.</p>
      <ul>
        <li><b>Akaun simpanan</b> ialah akaun deposit yang lazimnya membayar faedah. Ia mungkin mengenakan yuran bulanan.</li>
        <li><b>Akaun pasaran wang</b> adalah serupa, tetapi mungkin memerlukan deposit minimum yang lebih besar, mengenakan yuran bulanan yang lebih tinggi, membayar kadar yang lebih tinggi dan memberi akses yang lebih mudah kepada tunai.</li>
        <li><b>Sijil deposit</b> (CD) lazimnya membayar kadar tertinggi daripada ketiga-tiganya dan tidak mengenakan yuran bulanan, tetapi wang itu dikunci untuk tempoh tertentu, biasanya sebulan hingga lima tahun, dan deposit minimum yang lebih besar adalah lazim.</li>
      </ul>
      <p>Terma hipotesis di sebuah bank:</p>
      ${vehTable}
      <p>Pertukaran: faedah lebih tinggi disertai minimum lebih tinggi atau akses lebih terhad. Dengan ${money(M.VEH_BIG)}, CD memperoleh paling banyak. Dengan ${money(M.VEH_SMALL)}, di bawah minimum akaun pasaran wang, yurannya melebihi faedahnya, dan akaun simpanan menang melainkan wang itu boleh dikunci.</p>
      <p>Pengguna juga menimbang risiko, lokasi, kemudahan dan reputasi. Ketiga-tiganya <b>diinsuranskan secara persekutuan</b>: jika bank gagal, pendeposit tidak kehilangan depositnya, sehingga ${money(M.FDIC.limit)} bagi setiap pendeposit, setiap bank, setiap kategori pemilikan. Seseorang yang mempunyai ${money(M.FDIC.bal)} atas satu nama di satu bank mempunyai ${money(M.FDIC_OVER)} yang tidak diinsuranskan.</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "Faedah setahun, tolak yuran",
  },
  {
    kicker: '3.1', title: "Akaun semasa, aplikasi pembayaran dan kripto", sub: "di mana wang selebihnya berada",
    body: `
      <p class="lede">Wang yang tidak disimpan boleh dipegang sebagai <b>tunai</b> atau dalam <b>akaun semasa</b>, akaun deposit yang juga diinsuranskan secara persekutuan.</p>
      <p>Akaun semasa dibina untuk transaksi kerap: deposit, pengeluaran, pembelian dan pembayaran dengan kad debit. Ia lazimnya membayar sedikit faedah atau tiada langsung dan mungkin mengenakan yuran, seperti yuran penyelenggaraan bulanan dan <b>yuran overdraf</b> kerana membelanjakan lebih daripada baki. Pengguna memilih satu berdasarkan yurannya, aksesnya (ATM, perbankan dalam talian) dan kemudahannya untuk perbelanjaan harian.</p>
      <p>Sesetengah orang menyimpan wang dalam:</p>
      <ul>
        <li><b>akaun pembayaran mudah alih</b>, yang menjadikan wang mudah dibelanjakan;</li>
        <li><b>akaun mata wang kripto</b>, yang diharapkan pengguna akan meningkat nilainya sebagai aset, walaupun harganya juga boleh jatuh mendadak.</li>
      </ul>
      <p>Kecuali ditawarkan oleh institusi kewangan yang diinsuranskan, ini <b>tidak diinsuranskan secara persekutuan</b> dan lazimnya tidak membayar faedah.</p>
      <p>Rajah memetakan tempat wang boleh berada mengikut betapa mudah ia dicapai dan berapa banyak faedah yang dibayar: biru diinsuranskan, merah tidak. Tiada instrumen yang terbaik pada kedua-duanya: semakin banyak akses, semakin kurang faedah. Isi rumah lazimnya mengagihkan wangnya: akaun semasa untuk perbelanjaan, akaun simpanan untuk dana kecemasan, CD atau akaun pasaran wang untuk wang yang tidak diperlukannya dalam masa terdekat.</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "Akses berbanding faedah",
  },
  {
    kicker: '3.2', title: "Mengapa orang meminjam, dan siapa yang memberi pinjaman", sub: "bank, koperasi kredit dan pemberi pinjaman lain",
    body: `
      <p class="lede">Pengguna biasanya meminjam untuk membeli barang atau perkhidmatan yang berharga lebih daripada pendapatan dan simpanan semasa mereka: kereta, rumah, yuran kolej. Mereka juga boleh meminjam untuk menangani kecemasan, untuk memastikan simpanan mereka kekal semasa membeli, atau untuk kemudahan.</p>
      <p><b>Bank perdagangan</b> dan <b>koperasi kredit</b> memberi pinjaman kepada pengguna, perniagaan, pertubuhan bukan untung dan kerajaan daripada deposit yang diterima daripada penyimpan. Dalam rajah, deposit mengalir masuk daripada penyimpan (biru) dan keluar sebagai pinjaman kepada peminjam (merah). Peminjam membayar balik dengan faedah; bank membayar penyimpan kadar yang lebih rendah dan menyimpan perbezaannya.</p>
      <p>Atas ${money(M.BANK.amt)} deposit yang dipinjamkan, sebuah bank hipotesis yang membayar ${pc(M.BANK.dep, 0)} dan mengenakan ${pc(M.BANK.loan, 0)} membayar penyimpan ${money(M.BANK_PAYS)} setahun dan mengutip ${money(M.BANK_EARNS)}: sebaran sebanyak ${money(M.BANK_SPREAD)} untuk menampung kosnya, kerugiannya atas pinjaman yang tidak dibayar balik, dan untungnya.</p>
      <p>Pemberi pinjaman lain:</p>
      <ul>
        <li><b>syarikat kad kredit</b>;</li>
        <li><b>kedai runcit</b>, dengan kad kedai dan pembiayaan di kaunter;</li>
        <li><b>pemberi pinjaman gadai janji</b>, untuk rumah;</li>
        <li><b>perkhidmatan kewangan alternatif</b>: pinjaman hari gaji, perkhidmatan menunaikan cek dan bayaran balik cukai segera, yang memajukan wang dengan kos yang tinggi.</li>
      </ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "Deposit menjadi pinjaman",
  },
  {
    kicker: '3.2', title: "Hutang bercagar dan tidak bercagar", sub: "liabiliti, faedah dan cagaran",
    body: `
      <p class="lede">Meminjam mewujudkan <b>liabiliti</b> peribadi, atau hutang. Pinjaman mesti dibayar balik dengan faedah.</p>
      <p>Kadar faedah dan terma pembayaran balik berbeza mengikut:</p>
      <ul>
        <li><b>pemberi pinjaman</b>;</li>
        <li><b>jenis pinjaman</b>;</li>
        <li><b>jumlah yang dipinjam</b>;</li>
        <li><b>sejarah kredit</b> peminjam.</li>
      </ul>
      <p>Pinjaman untuk barang yang boleh menjadi <b>cagaran</b>, seperti kereta dan rumah, ialah <b>pinjaman bercagar</b>: jika peminjam tidak membayar balik, pemberi pinjaman boleh mengambil kereta atau rumah itu. Pemberi pinjaman menanggung risiko lebih kecil, jadi pinjaman bercagar lazimnya mengenakan kadar lebih rendah daripada pinjaman pengguna am, yang <b>tidak bercagar</b>.</p>
      <p>APR hipotesis bagi seorang peminjam yang berkredit baik:</p>
      ${kindTable}
      <p>${money(M.KIND_PRINC)} yang sama berkos ${money(M.kindInt(M.KINDS[0][1]))} setahun sebagai gadai janji dan ${money(M.kindInt(M.KINDS[3][1]))} sebagai baki kad kredit. Jurang itulah sebabnya membayar pembelian besar dengan kad dan membawa baki ialah salah satu cara meminjam yang paling mahal.</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "APR mengikut jenis pinjaman",
  },
  {
    kicker: '3.2', title: "Perlindungan pengguna", sub: "terma yang jelas, pungutan yang adil, akses yang sama rata",
    body: `
      <p class="lede">Undang-undang perlindungan pengguna menghendaki pemberi pinjaman menyatakan terma kredit dengan jelas dan nyata, mengawal cara hutang dipungut, dan melarang pinjaman yang diskriminasi.</p>
      <ul>
        <li><b>Truth in Lending Act</b> (1968) menghendaki pemberi pinjaman mendedahkan kos kredit sebelum peminjam menandatangani, dalam kotak piawai. Bagi pinjaman kereta hipotesis ${money(LN.P)} pada ${pc(LN.apr, 0)} selama ${LN.n} bulan, rajah menunjukkannya: <b>APR</b> ${pc(LN.apr, 2)}, <b>caj kewangan</b> ${m2(M.LOAN_INT)}, <b>jumlah dibiayai</b> ${m2(LN.P)} dan <b>jumlah bayaran</b> ${m2(M.LOAN_TOTAL)}.</li>
        <li><b>Fair Debt Collection Practices Act</b> (1977) mengehadkan apa yang boleh dilakukan pemungut hutang: tiada gangguan, ugutan atau pernyataan palsu, dan tiada panggilan pada waktu yang tidak munasabah.</li>
        <li><b>Equal Credit Opportunity Act</b> (1974, diperluas pada 1976) melarang pemberi pinjaman mendiskriminasi atas dasar bangsa, warna kulit, agama, asal kebangsaan, jantina, status perkahwinan atau umur, atau kerana pendapatan datang daripada bantuan awam.</li>
      </ul>
      <p>Pendedahan itu menjadikan tawaran boleh dibandingkan: dua pinjaman untuk jumlah yang sama boleh diletakkan bersebelahan mengikut APR dan caj kewangan masing-masing, apa pun yuran dan termanya.</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "Kotak Truth in Lending",
  },
  {
    kicker: '3.2', title: "Kelayakan kredit", sub: "bagaimana pemberi pinjaman menilai risiko mungkir",
    body: `
      <p class="lede">Pemberi pinjaman menanggung risiko bahawa peminjam akan <b>mungkir</b>: tidak membayar balik pinjaman. Jadi pemberi pinjaman lebih suka meminjamkan kepada orang yang berisiko lebih rendah: hutang sedia ada yang rendah, pendapatan dan simpanan yang tinggi, dan sejarah membayar balik pinjaman tepat pada masanya.</p>
      <p>Untuk menilai <b>kelayakan kredit</b> peminjam, pemberi pinjaman mengumpul maklumat tentang pendapatan, simpanan dan hutang sedia ada, serta membaca <b>laporan kredit</b> peminjam, rekod penggunaan kredit yang lalu.</p>
      <p>Satu ukuran ialah <b>nisbah hutang kepada pendapatan</b>: bayaran hutang bulanan berbanding pendapatan kasar bulanan. Peminjam yang membayar ${money(M.DTI.debt)} sebulan atas hutang dengan pendapatan ${money(M.DTI.gross)} sebulan mempunyai nisbah ${pc(M.DTI_R, 0)}. Semakin rendah nisbah itu, semakin banyak ruang peminjam untuk menanggung bayaran baharu.</p>
      <p>Pemberi pinjaman yang sanggup meminjamkan kepada peminjam berisiko lebih tinggi mengenakan kadar lebih tinggi. Rajah menunjukkan kadar pinjaman kereta hipotesis merentasi julat skor FICO:</p>
      ${tierTable}
      <p>Perkhidmatan kewangan alternatif meminjamkan kepada peminjam yang paling berisiko, dengan kos tertinggi. Pinjaman hari gaji dengan yuran ${money(M.PAYDAY.fee)} bagi setiap ${money(M.PAYDAY.per)} yang dipinjam selama ${M.PAYDAY.days} hari berkos APR ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}.</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "Skor yang lebih baik, kadar yang lebih rendah",
  },
  {
    kicker: '3.2', title: "Laporan dan skor kredit", sub: "apa yang direkodkan biro, dan siapa yang melihatnya",
    body: `
      <p class="lede"><b>Biro kredit</b> (agensi pelaporan kredit) mencipta laporan kredit. Tiga biro kebangsaan ialah Equifax, Experian dan TransUnion.</p>
      <p>Mereka mengumpul maklumat setiap kali pengguna berurusan dengan institusi kewangan: membuka akaun, mengambil pinjaman bank, memohon kad kredit, membuat bayaran (atau terlepas bayaran). Laporan menyenaraikan akaun, baki, had kredit, sejarah pembayaran dan permohonan kredit terkini pengguna.</p>
      <p>Laporan termasuk, atau menjadi asas bagi, <b>skor kredit</b> yang merumuskan penggunaan kredit lalu pengguna. Yang paling banyak digunakan, skor FICO, bermula dari 300 hingga 850. Pemberat umum FICO bagi lima faktornya:</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>“Jumlah terhutang” termasuk <b>penggunaan kredit</b>: baki berbanding had kredit. Baki ${money(M.UTIL.bal)} pada had ${money(M.UTIL.limit)} ialah penggunaan ${pc(M.UTIL_R, 0)}; membayarnya menurunkan nisbah itu dan cenderung menaikkan skor.</p>
      <p>Laporan boleh dikongsi dengan <b>pemberi pinjaman</b>, <b>majikan</b>, <b>tuan tanah</b>, <b>syarikat insurans</b> dan <b>agensi kerajaan</b> yang berpotensi. Pengguna boleh mendapatkan laporan mereka sendiri secara percuma daripada setiap biro, sekerap setiap minggu, di AnnualCreditReport.com dan mempertikaikan kesilapan di dalamnya.</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "Apa yang membentuk skor FICO",
  },
  {
    kicker: '3.2', title: "Bayaran pinjaman", sub: "pelunasan, dan beban hutang",
    body: `
      <p class="lede">Pinjaman <b>berpelunasan</b> dibayar balik dalam bayaran bulanan yang sama. Setiap bayaran mula-mula menampung faedah bulan itu atas baki yang masih terhutang; selebihnya mengurangkan prinsipal.</p>
      <div class="eq">bayaran = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p>dengan <i>P</i> jumlah yang dipinjam, <i>i</i> APR ÷ 12 dan <i>n</i> bilangan bulan. Bagi ${money(LN.P)} pada ${pc(LN.apr, 0)} selama ${LN.n} bulan bayarannya ialah ${m2(M.LOAN_PAY)}. Faedah bulan pertama ialah ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)}, jadi hanya ${m2(M.LOAN_FIRST.prin)} mengurangkan baki; menjelang bayaran terakhir, faedahnya ${m2(M.LOAN_LAST.int)}. Secara keseluruhan peminjam membayar ${m2(M.LOAN_TOTAL)}, ${m2(M.LOAN_INT)} daripadanya faedah.</p>
      <p><b>Hutang yang lebih besar dan kadar yang lebih tinggi memerlukan bayaran bulanan yang lebih tinggi</b>: pinjaman dua kali ganda, ${m2(M.LOAN_X2)} sebulan; pinjaman yang sama pada ${pc(M.LOAN_HI.apr, 0)}, ${m2(M.LOAN_HI.pay)}. Tempoh yang lebih panjang menurunkan bayaran tetapi menaikkan jumlah faedah:</p>
      ${termTable}
      <p>Tahap hutang yang tinggi merosakkan kewangan isi rumah: bayaran mengambil pendapatan yang boleh disimpan atau dibelanjakan untuk perbelanjaan lain. Peminjam mungkin sukar membayar balik apabila kehilangan pendapatan, atau apabila bayaran melebihi kemampuan mereka.</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "Setiap bayaran, dan baki",
  },
  {
    kicker: '3.2', title: "Kad kredit", sub: "bayaran minimum, dan membayar hutang berkadar tinggi dahulu",
    body: `
      <p class="lede">Kad kredit ialah pinjaman bergolek: pemegang boleh meminjam sehingga had, membayar balik, dan meminjam semula. Baki yang dibawa melepasi tarikh akhir dikenakan faedah, lazimnya pada kadar tinggi yang tidak bercagar.</p>
      <p>Kad hanya meminta <b>bayaran minimum</b>. Bagi baki hipotesis ${money(C.B)} pada APR ${pc(C.apr, 0)} (${pc(M.CARD_I, 0)} sebulan), dengan minimum ${pc(C.minPct, 0)} daripada baki atau ${money(C.floor)}, mana-mana yang lebih besar, dan tiada pembelian baharu:</p>
      ${cardTable}
      <p>Faedah bulan pertama ialah ${money(M.CARD_INT1)}, jadi kebanyakan minimum ${m2(M.CARD_M1)} pergi kepada faedah, dan apabila baki jatuh begitu juga minimum. Membayar ${money(C.fixed)} sebulan melunaskannya dalam ${M.CARD_FIX.months} bulan dan menjimatkan ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)} faedah.</p>
      <p>Peminjam mengurus kesan hutang dengan mengekalkan skor kredit yang tinggi, mencari terma yang lebih baik, dan <b>membayar balik hutang berfaedah tinggi</b>, seperti baki kad kredit, <b>secepat mungkin</b>. Dengan beberapa hutang, meletakkan wang tambahan pada kadar tertinggi dahulu (kaedah <b>avalanche</b>) berkos faedah paling sedikit.</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "Minimum berbanding $150 sebulan",
  },
  {
    kicker: '3.2', title: "Terma yang lebih baik, dan jalan keluar", sub: "skor kredit, bayaran pendahuluan, keringanan hutang",
    body: `
      <p class="lede">Pengguna boleh memperbaik skor kredit dengan <b>membayar bil tepat pada masanya</b>, <b>melunaskan hutang sedia ada</b> dan <b>menggunakan kad kredit secara berhemat</b>.</p>
      <p>Terma yang lebih baik (kadar dan yuran lebih rendah) datang daripada skor yang lebih baik, daripada <b>membandingkan tawaran</b> beberapa pemberi pinjaman, dan daripada <b>bayaran pendahuluan</b> bagi pembelian besar seperti kereta atau rumah: pendapatan atau simpanan yang dibayar ke arah harga, supaya kurang dipinjam dan pemberi pinjaman menanggung risiko lebih kecil. Sebuah kereta hipotesis ${money(M.CAR.price)} selama ${M.CAR.n} bulan:</p>
      ${carTable}
      <p>Skor yang lebih baik menjimatkan ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)} faedah; bayaran pendahuluan ${pc(M.CAR.down, 0)} di atasnya menjimatkan ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)} lagi, dan menurunkan bayaran sebanyak ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)} sebulan.</p>
      <p>Hutang yang tidak terurus mempunyai akibat: yuran lewat, pemungutan, skor yang jatuh, dan harta yang dirampas, seperti kereta yang ditarik balik. Peminjam boleh mendapatkan <b>bantuan pengurusan hutang</b>, contohnya daripada kaunselor kredit bukan untung yang mengatur satu bayaran bulanan, kadangkala pada kadar lebih rendah.</p>
      <p>Sebagai jalan terakhir, <b>kebankrapan</b> ialah proses undang-undang yang menghapuskan sesetengah hutang dan menetapkan pelan bayaran balik bagi yang lain: Chapter 7 menjual sesetengah aset dan melepaskan kebanyakan hutang yang tinggal; Chapter 13 menetapkan pelan bayaran balik tiga hingga lima tahun. Sesetengah hutang, seperti kebanyakan pinjaman pelajar dan nafkah anak, biasanya kekal, dan kebankrapan boleh kekal pada laporan kredit sehingga sepuluh tahun.</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "Kos sebuah kereta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `${money(M.OPEN.d)} didepositkan setiap bulan: ${money(M.OPEN.d * 12)} setahun. Setiap palang ialah baki pada akhir tempoh ${M.OPEN.step} tahun, biru ialah deposit di dalamnya.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["didepositkan setakat ini", money(M.openIn(y))]]; } },
  interest: { text: "Faedah: dibayar atas deposit dan atas faedah yang sudah diperoleh. Selepas kira-kira 25 tahun ia mengatasi deposit.", facts: s => { const y = yrOf(s, M.OPEN.years); return [["faedah setakat ini", money(M.openBal(y) - M.openIn(y))], [`selepas ${M.OPEN.years} tahun`, money(M.OPEN_INT)]]; } },
  balance: { text: `Baki: deposit campur faedah, pada APR ${pc(M.OPEN.apr, 0)} dikompaun setiap bulan.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`selepas ${M.OPEN.years} tahun`, money(M.OPEN_END)]]; } },
  pay: { text: "Gaji bersih: apa yang tinggal daripada pendapatan selepas cukai dan potongan lain.", facts: () => [["sebulan", money(P.net)]] },
  spend: { text: "Perbelanjaan untuk keperluan dan kehendak. Segala yang tidak dibelanjakan boleh disimpan.", facts: () => [["sebulan", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "Bahagian gaji setiap bulan yang diketepikan, dibahagikan antara tiga matlamat.", facts: () => [["sebulan", money(M.SAVE)], ["bahagian gaji bersih", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `Simpanan ke arah ${n}, bertambah bulan demi bulan. Gelas ialah simpanan setahun.`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["sebulan", money(a)], ["disimpan setakat ini", money(a * m)], [`selepas ${P.months} bulan`, money(a * P.months)]]; } }])),
  simple: { text: `Faedah mudah: ${pc(S.r, 0)} daripada ${money(S.P)} asal setiap tahun, tidak pernah daripada faedah.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `Faedah kompaun: ${pc(S.r, 0)} daripada keseluruhan baki setiap tahun, termasuk faedah.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "Faedah yang diperoleh atas faedah terdahulu: jurang antara kompaun dan mudah.", facts: s => { const y = yrOf(s, S.years); return [["jurang sekarang", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`menjelang tahun ${S.years}`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)} bertumbuh pada ${pc(r, 0)} setahun, dikompaun setiap tahun.`, facts: () => [["petua 72", `${M.DBL72[i]} years`], ["masa berganda yang tepat", `${M.dblExact(r).toFixed(2)} years`], ["selepas 24 tahun", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "Wang pekerja sendiri: caruman tolak cukai pendapatan yang dijimatkannya. Inilah yang menyebabkan gaji bawa pulang jatuh.", facts: () => [['contribution', money(I.contrib)], ["gaji bawa pulang jatuh", money(M.INC_TAKE)]] },
  taxsave: { text: `Cukai pendapatan yang tidak dibayar: caruman dikecualikan daripada pendapatan bercukai, pada kadar ${pc(I.tax, 0)}.`, facts: () => [["cukai dijimatkan", money(M.INC_TAXSAVE)]] },
  match: { text: `Caruman padanan majikan: ${pc(I.match, 0)} daripada apa yang dimasukkan pekerja.`, facts: () => [['match', money(M.INC_MATCH)], ["jumlah disimpan", money(M.INC_TOTAL)], ["disimpan bagi setiap $1 yang dilepaskan", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `Pendapatan: ${money(L.inc0)} setahun, naik ${pc(L.g, 0)} setahun.`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "Perbelanjaan yang naik dengan setiap kenaikan gaji: inflasi gaya hidup. Jalur merah ialah apa yang disimpan.", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["simpanan tahun ini", money(M.lifeInc(y) - M.lifeA(y))], [`disimpan dalam ${L.years} tahun`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `Perbelanjaan ditahan pada pertumbuhan ${pc(L.held, 0)}. Jalur biru ialah apa yang kenaikan gaji tambah kepada simpanan.`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["simpanan tahun ini", money(M.lifeInc(y) - M.lifeB(y))], [`disimpan dalam ${L.years} tahun`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `Baki dalam dolar: ${money(F.P)} memperoleh ${pc(F.rate, 0)} setahun.`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `Apa yang dibeli baki, dalam dolar hari ini, dengan harga naik ${pc(F.infl, 0)} setahun.`, facts: s => { const y = yrOf(s, F.years); return [["kuasa beli", money(M.infReal(y))], [`selepas ${F.years} tahun`, money(M.INF_REAL)]]; } },
  lost: { text: "Kuasa beli yang hilang: harga naik lebih pantas daripada faedah yang diperoleh.", facts: s => { const y = yrOf(s, F.years); return [["hilang setakat ini", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "Deposit penyimpan sendiri, satu sebulan.", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["didepositkan setakat ini", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `Faedah pada APR ${pc(G.apr, 0)}, dikompaun setiap bulan, atas baki.`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["faedah setakat ini", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`selepas ${G.months} bulan`, m2(M.GOAL_INT)]]; } },
  goal: { text: "Matlamat: bayaran pendahuluan sebuah kereta.", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["deposit diperlukan", `${m2(M.GOAL_DEP)} sebulan`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `${v.name}: faedah setahun tolak yuran, atas ${money(M.VEH_BIG)} dan atas ${money(M.VEH_SMALL)}.`, facts: () => [['APY', pc(v.apy, 2)], ["minimum untuk membuka", money(v.min)], ["yuran bulanan", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `Deposit yang diinsuranskan secara persekutuan: akaun semasa, akaun simpanan, akaun pasaran wang atau CD di bank atau koperasi kredit yang diinsuranskan, sehingga ${money(M.FDIC.limit)} bagi setiap pendeposit, setiap institusi, setiap kategori pemilikan.`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "Tidak diinsuranskan secara persekutuan, dan biasanya tidak membayar faedah: tunai, baki dalam akaun pembayaran mudah alih dan mata wang kripto, kecuali dipegang di institusi yang diinsuranskan.", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "tidak diinsuranskan"]) },
  savers: { text: "Penyimpan mendepositkan wang dan dibayar faedah atasnya.", facts: () => [["kadar dibayar", pc(M.BANK.dep, 0)], [`setahun atas ${money(M.BANK.amt)}`, money(M.BANK_PAYS)]] },
  borrowers: { text: "Peminjam menerima pinjaman dan membayarnya balik dengan faedah.", facts: () => [["kadar dikenakan", pc(M.BANK.loan, 0)], [`setahun atas ${money(M.BANK.amt)}`, money(M.BANK_EARNS)]] },
  bank: { text: "Bank atau koperasi kredit meminjamkan deposit yang diterimanya. Sebaran antara kadar menampung kos, kerugian dan untungnya.", facts: () => [['spread', money(M.BANK_SPREAD)], ["atas deposit sebanyak", money(M.BANK.amt)]] },
  others: { text: "Pemberi pinjaman lain: syarikat kad kredit, kedai runcit, pemberi pinjaman gadai janji, dan perkhidmatan kewangan alternatif (pinjaman hari gaji, menunaikan cek, bayaran balik cukai segera), ditunjukkan dalam warna kelabu.", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "Pinjaman bercagar, disokong cagaran: pemberi pinjaman boleh mengambil rumah atau kereta jika pinjaman tidak dibayar balik.", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "Pinjaman tidak bercagar, disokong hanya oleh janji peminjam, jadi ia mengenakan lebih banyak.", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "Kadar peratusan tahunan: kos kredit sebagai kadar tahunan, termasuk yuran. Angka untuk membandingkan tawaran.", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "Caj kewangan: jumlah dolar yang akan dikenakan oleh kredit, semua faedah dan yuran.", facts: () => [["caj kewangan", m2(M.LOAN_INT)]] },
  financed: { text: "Jumlah dibiayai: kredit yang sebenarnya diberikan.", facts: () => [["jumlah dibiayai", m2(LN.P)]] },
  totalpay: { text: "Jumlah bayaran: apa yang telah dibayar peminjam selepas setiap bayaran berjadual.", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "Undang-undang kredit pengguna persekutuan: Truth in Lending Act (1968), Equal Credit Opportunity Act (1974) dan Fair Debt Collection Practices Act (1977).", facts: () => [["dedahkan terma", "Truth in Lending Act"], ["pungut dengan adil", "Fair Debt Collection Practices Act"], ["tiada diskriminasi", "Equal Credit Opportunity Act"]] },
  tiers: { text: "APR pinjaman kereta hipotesis merentasi lima julat skor FICO: semakin berisiko peminjam, semakin tinggi kadar.", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "Peminjam yang naik melalui julat skor.", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["APR yang ditawarkan", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["sama ada bil lalu dibayar tepat pada masanya; bayaran lewat, pemungutan dan kebankrapan menjejaskannya", "berapa banyak yang terhutang, dan berapa banyak kredit yang tersedia digunakan", "berapa lama akaun telah dibuka", "berapa banyak akaun dibuka atau dipohon baru-baru ini", "kepelbagaian kredit: kad, pinjaman ansuran, gadai janji"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "Bahagian setiap bayaran yang mengurangkan baki. Kecil pada mulanya, ia membesar apabila faedah mengecil.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `Faedah: APR ÷ 12 atas baki yang masih terhutang, ${pc(M.LOAN_I, 3)} sebulan.`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["keseluruhan", m2(M.LOAN_INT)]]; } },
  lbal: { text: "Baki terhutang, jatuh perlahan pada mulanya dan lebih pantas apabila lebih banyak setiap bayaran pergi kepada prinsipal.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["selepas bulan", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `Membayar hanya minimum: ${pc(C.minPct, 0)} daripada baki, sekurang-kurangnya ${money(C.floor)}. Apabila baki jatuh, begitu juga bayaran.`, facts: () => [['months', `${M.CARD_MIN.months}`], ["jumlah faedah", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `Membayar ${money(C.fixed)} setiap bulan.`, facts: () => [['months', `${M.CARD_FIX.months}`], ["jumlah faedah", m2(M.CARD_FIX.interest)]] },
  down: { text: "Bayaran pendahuluan daripada simpanan: kurang untuk dipinjam, dan kurang faedah.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "Jumlah yang dipinjam: harga tolak bayaran pendahuluan.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `Faedah yang dibayar dalam ${M.CAR.n} bulan.`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};
