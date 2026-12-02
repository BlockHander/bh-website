// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 11", title: "Pertahanan terhadap penyakit", sub: "penghalang, sel darah putih, dan antibodi",
    body: `
      <p class="lede">Kamu dikelilingi mikroba, dan sebagian kecil dapat hidup di dalam dirimu dengan merugikanmu. Tubuh menjaga mereka tetap di luar, membunuh yang berhasil masuk, dan mengingatnya.</p>
      <p>Pada gambar, <b>antibodi</b> (biru) menemukan bakteri (merah) melalui molekul di permukaannya, mengikatnya, dan merekatkannya satu sama lain, sehingga sebuah <b>fagosit</b> dapat menelan semuanya sekaligus.</p>
      <p>Bab ini bergerak dari luar ke dalam: <b>patogen</b>; penghalang berupa kulit dan lendir; pembekuan darah; lalu dua lapis sistem imun, <b>bawaan</b> (cepat, sama setiap kali) dan <b>adaptif</b> (spesifik, dan memiliki memori). Kemudian apa yang salah dan apa yang kita lakukan tentangnya: HIV, antibiotik dan resistensi, vaksin dan kekebalan kelompok, dan cara membaca data suatu epidemi.</p>`,
    cam: { target: [ST.open + 0.4, 0.3, 0], az: 10, el: 10, dist: 30 }, lit: 'antibodies', look: {}, scene: 'open',
    fig: "Antibodi pada bakteri",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Patogen", sub: "penyebab penyakit menular",
    body: `
      <p class="lede"><b>Penyakit menular</b> disebabkan oleh <b>patogen</b>, organisme atau virus yang menyerbu inang dan merugikannya, dan dapat berpindah dari satu inang ke inang lain.</p>
      <table class="data">
        <tr><th>patogen</th><th>ukuran tipikal</th><th>contoh</th></tr>
        ${M.PATHOGENS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <ul>${M.PATHOGENS.map(([, , , d], k) => `<li><b>${["Virus", "Bakteri", "Jamur", "Protista"][k]}</b>: ${d}.</li>`).join('')}</ul>
      <p>Sebagian besar bakteri, jamur, dan protista sama sekali bukan patogen. Virus bukan sel dan biasanya tidak dianggap hidup; meski begitu virus tetap menjadi penyebab banyak penyakit.</p>
      <p><b>Seberapa cepat?</b> Sebagian bakteri membelah secara pembelahan biner setiap ${M.FISSION.minutes} menit pada kondisi ideal. Dalam ${M.FISSION.hours} jam itu berarti ${M.FISSION_N} pembelahan:</p>
      <div class="eq">${tex(String.raw`2^{${M.FISSION_N}} = ${big(M.FISSION_CELLS).replace(/,/g, '{,}')}\ \text{cells from one}`)}</div>
      <p>itulah sebabnya infeksi dapat menguasai sebelum sistem imun adaptif sempat menanggapi.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 8, dist: 31 }, lit: 'bacterium', look: {}, scene: 'path',
    fig: "Empat jenis patogen",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Kulit dan membran mukosa", sub: "garis pertama: menjaga agar tidak masuk",
    body: `
      <p class="lede">Pertahanan pertama adalah penghalang: sebagian besar patogen tidak pernah melewati kulit dan membran mukosa.</p>
      <p><b>Kulit.</b> Lapisan luarnya setebal beberapa sel, terbuat dari sel mati yang penuh protein keras <b>keratin</b>. Mikroba tidak dapat menembusnya kecuali kulit terluka, dan sel terluarnya terus-menerus terkelupas, membawa mikroba bersamanya. Kelenjar sebasea mengeluarkan <b>sebum</b>, yang menjaga kulit tetap lembap dan agak asam, memperlambat pertumbuhan bakteri.</p>
      <p><b>Membran mukosa</b> melapisi saluran napas, usus, serta saluran kemih dan reproduksi: permukaan yang lebih tipis dan lunak yang dijaga tetap lembap. Sel goblet mengeluarkan <b>lendir</b> lengket yang memerangkap mikroba dan debu. Di saluran napas, <b>silia</b> bergerak bergelombang dan menyapu lendir naik ke tenggorokan, tempat lendir ditelan. Lendir, air mata, dan air liur mengandung <b>lisozim</b>, enzim yang memecah dinding sel bakteri.</p>
      <p>Patogen yang tertelan bertemu asam lambung pada pH sekitar ${M.STOMACH_PH}, yang membunuh sebagian besar dari mereka.</p>
      <p>Pertahanan ini bagian dari sistem bawaan: sama terhadap setiap patogen.</p>`,
    cam: { target: [ST.barrier, 0.9, 0], az: 6, el: 12, dist: 32 }, lit: 'cilia', look: {}, scene: 'barrier',
    fig: "Kulit dan lapisan saluran napas bersilia",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Pembekuan darah", sub: "menutup luka",
    body: `
      <p class="lede">Luka merusak penghalang. Pembekuan darah menutupnya dengan cepat, menghentikan kehilangan darah dan masuknya patogen.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.CLOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Trombosit</b> adalah pecahan sel dalam darah, ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} dalam setiap mikroliter. Pada luka, trombosit menempel pada kolagen yang terbuka dan satu sama lain, menyumbat celah, dan melepaskan <b>faktor pembekuan</b>.</p>
      <p>Faktor pembekuan memicu <b>kaskade</b> reaksi, masing-masing mengaktifkan yang berikutnya, sehingga sinyal kecil diperkuat. Langkah terakhirnya: protein tidak aktif <b>protrombin</b> diubah menjadi enzim <b>trombin</b>, dan trombin mengubah protein plasma larut <b>fibrinogen</b> menjadi <b>fibrin</b> yang tidak larut.</p>
      <p>Fibrin membentuk jaring benang di atas luka (biru pada gambar) yang memerangkap trombosit dan sel darah merah: itulah bekuan. Jika terkena udara, bekuan mengering menjadi keropeng.</p>
      <p>Karena berupa kaskade, pembekuan hanya terjadi di tempat pemicunya. Bekuan di dalam pembuluh yang utuh (trombosis) dapat menyumbat aliran darah, misalnya di arteri koroner.</p>`,
    cam: { target: [ST.clot, 0.7, 0], az: 8, el: 10, dist: 32 }, lit: 'fibrin', look: {}, scene: 'clot',
    fig: "Trombosit dan fibrin menyumbat luka",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Imunitas bawaan dan adaptif", sub: "sama setiap kali, atau spesifik dengan memori",
    body: `
      <p class="lede">Patogen yang berhasil melewati penghalang bertemu sel darah putih. Dua sistem bekerja bersama.</p>
      <table class="data">
        <tr><th></th><th>bawaan</th><th>adaptif</th></tr>
        <tr><td>keberadaan</td><td>sejak lahir, pada semua hewan</td><td>berkembang setelah paparan; vertebrata</td></tr>
        <tr><td>kespesifikan</td><td>luas: mengenali ciri umum patogen</td><td>spesifik untuk satu antigen</td></tr>
        <tr><td>kecepatan</td><td>dalam hitungan jam</td><td>berhari-hari pada kali pertama</td></tr>
        <tr><td>memori</td><td>tidak ada: respons yang sama setiap kali</td><td>ada: lebih cepat dan lebih kuat berikutnya</td></tr>
        <tr><td>sel</td><td>fagosit (neutrofil, makrofag)</td><td>limfosit (sel B dan T)</td></tr>
      </table>
      <table class="data">
        <tr><th>sel darah putih</th><th>jenis</th><th>sistem</th><th></th></tr>
        ${M.WBC_TYPES.map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>Kedua sistem saling terkait: makrofag yang telah menelan patogen menampilkan antigennya dan dengan demikian memulai respons adaptif, dan antibodi dari respons adaptif menandai patogen bagi fagosit.</p>`,
    cam: { target: [ST.wbc, 0.2, 0], az: 0, el: 8, dist: 30 }, lit: 'macro', look: {}, scene: 'wbc',
    fig: "Fagosit dan limfosit",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Fagosit", sub: "menelan dan mencerna",
    body: `
      <p class="lede"><b>Fagosit</b> adalah sel darah putih yang menelan patogen melalui <b>fagositosis</b>, sejenis endositosis, dan mencernanya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.PHAGO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Fagosit mengenali patogen sebagai <b>bukan diri</b> melalui molekul di permukaannya yang tidak dimiliki sel tubuh sendiri. Mereka bergerak dengan gerak amoeboid dan dapat menyelinap keluar di antara sel dinding kapiler untuk mencapai tempat infeksi, tertarik oleh zat kimia yang dilepaskan di sana.</p>
      <p>Fagosit menjulurkan <b>pseudopodia</b> mengelilingi patogen; membran menyatu dan patogen berada di dalam vesikel. <b>Lisosom</b> menyatu dengan vesikel dan enzim hidroliknya mencernanya.</p>
      <p>Fagositosis bersifat bawaan dan tidak spesifik: satu fagosit dapat menelan banyak jenis patogen. Proses ini jauh lebih efisien ketika antibodi sudah mengikat patogen.</p>
      <p>Banyak fagosit mati, bersama jaringan mati dan bakteri, membentuk <b>nanah</b> di tempat infeksi.</p>`,
    cam: { target: [ST.phago + 0.6, 0, 0], az: 8, el: 10, dist: 30 }, lit: 'pseudo', look: {}, scene: 'phago',
    fig: "Fagositosis",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Antigen dan antibodi", sub: "pengenalan melalui bentuk",
    body: `
      <p class="lede">Sistem adaptif mengenali patogen melalui <b>antigen</b> mereka dan menghancurkannya dengan <b>antibodi</b>, yang dibuat oleh <b>limfosit B</b>.</p>
      <p><b>Antigen</b> adalah molekul yang memicu pembuatan antibodi. Antigen biasanya berupa protein atau glikoprotein (kadang polisakarida) di permukaan patogen, atau toksin yang dilepaskannya. Sel kita sendiri juga membawa antigen, yang oleh sistem imun biasanya dianggap sebagai <b>diri</b>; antigen A dan B pada sel darah merah adalah alasan darah untuk transfusi harus dicocokkan.</p>
      <p><b>Antibodi</b> adalah protein dari ${M.AB.chains} rantai polipeptida, ${M.AB.heavy} berat dan ${M.AB.light} ringan, yang disatukan oleh jembatan disulfida membentuk huruf Y. Ujung lengan adalah <b>daerah variabel</b>, berbeda pada setiap jenis antibodi: masing-masing membentuk situs pengikatan yang bentuk dan muatannya pas dengan satu antigen. Batangnya adalah <b>daerah konstan</b>, yang dikenali bagian lain sistem imun.</p>
      <p>Dengan ${M.AB.sites} situs pengikatan, sebuah antibodi dapat menghubungkan dua patogen. Antibodi membantu dengan cara:</p>
      <ul>
        <li><b>aglutinasi</b>: merekatkan patogen satu sama lain, sehingga fagosit menelan banyak sekaligus;</li>
        <li><b>netralisasi</b>: menutup situs yang dipakai virus untuk masuk ke sel, atau menghambat toksin;</li>
        <li><b>penandaan</b>: membuat patogen lebih mudah dikenali fagosit;</li>
        <li><b>mengaktifkan komplemen</b>: protein yang melubangi membran bakteri.</li>
      </ul>
      <p>Setiap limfosit B hanya membuat satu jenis antibodi, yang juga dibawanya di permukaan sebagai reseptor. Tubuh memiliki jutaan sel B yang berbeda, sehingga sebagian akan cocok dengan hampir semua antigen.</p>`,
    cam: { target: [ST.ab - 0.4, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'antibody', look: {}, scene: 'ab',
    fig: "Sebuah antibodi dan antigennya",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Seleksi klonal", sub: "yang cocok diperbanyak",
    body: `
      <p class="lede">Dari jutaan sel B, hanya segelintir yang antibodinya cocok dengan antigen baru yang diperlukan. Tubuh memilihnya dan membuat banyak salinan.</p>
      <ol>
        <li>Makrofag menelan patogen dan <b>mempresentasikan</b> antigennya di permukaannya sendiri.</li>
        <li><b>Sel T penolong</b> dengan reseptor yang cocok dengan antigen mengikatnya dan menjadi aktif.</li>
        <li>Sel B yang reseptor antibodinya cocok dengan antigen mengikatnya. Sel T penolong yang aktif mengikat sel B itu dan mengaktifkannya, secara langsung dan dengan melepaskan zat pemberi sinyal (sitokin).</li>
        <li>Sel B yang aktif membelah berulang kali melalui mitosis: <b>ekspansi klonal</b>. Semua sel dalam klon membuat antibodi yang sama.</li>
        <li>Sebagian besar menjadi <b>sel plasma</b>, dengan banyak RE kasar, yang mengeluarkan antibodi dalam jumlah besar selama beberapa hari atau minggu. Sebagian menjadi <b>sel memori</b> yang berumur panjang.</li>
      </ol>
      <p>Inilah <b>seleksi klonal</b>: antigen memilih klonnya. Aktivasi memerlukan antigen dan sel T penolong, yang menjaga dari serangan terhadap diri sendiri.</p>
      <p><b>Contoh.</b> Jika sebuah sel B yang aktif membelah setiap ${M.CLONE.hours} jam (laju hipotetis) selama ${M.CLONE_DAYS} hari, itu berarti ${M.CLONE_N} pembelahan: ${tex.inline(String.raw`2^{${M.CLONE_N}} = ${M.CLONE_CELLS}`)} sel dari satu sel. Gambar memperlihatkan ${M.CLONE.gens} pembelahan, ${M.cellsAfter(M.CLONE.gens)} sel.</p>
      <p>Ini memerlukan waktu berhari-hari, itulah sebabnya respons pertama terhadap patogen baru lambat.</p>`,
    cam: { target: [ST.clone - 0.4, 0.2, 0], az: 0, el: 6, dist: 34 }, lit: 'clone', look: {}, scene: 'clone',
    fig: "Seleksi dan ekspansi klonal",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Memori imunologi", sub: "lebih cepat dan lebih kuat pada kali kedua",
    body: `
      <p class="lede"><b>Imunitas</b> adalah resistensi terhadap penyakit menular, yang disebabkan oleh adanya antibodi atau sel memori terhadap patogennya.</p>
      <p>Setelah infeksi teratasi, sel plasma mati dan kadar antibodi turun. <b>Sel memori</b> tetap ada, selama bertahun-tahun atau seumur hidup.</p>
      <p>Pada paparan kedua terhadap antigen yang sama, sel memori langsung membelah menjadi sel plasma. <b>Respons sekunder</b> lebih cepat, jauh lebih besar, dan bertahan lebih lama, sehingga patogen biasanya dihancurkan sebelum menimbulkan gejala.</p>
      <table class="data">
        <tr><th>pada gambar</th><th>primer</th><th>sekunder</th></tr>
        <tr><td>paparan</td><td>hari ${M.MEM.p1[0]}</td><td>hari ${M.MEM.p2[0]}</td></tr>
        <tr><td>hari hingga puncak</td><td>${M.LAG1}</td><td>${M.LAG2}</td></tr>
        <tr><td>kenaikan puncak antibodi</td><td>1×</td><td>sekitar ${Math.round(M.PEAK_RATIO)}×</td></tr>
      </table>
      <p>(Nilai ilustrasi; perhatikan bahwa skalanya logaritmik.) Ini adalah imunitas aktif yang diperoleh. Bayi mendapat imunitas pasif dari antibodi yang disalurkan melalui plasenta dan dalam ASI: bekerja segera, tetapi tidak ada sel memori yang dibuat, sehingga memudar.</p>`,
    cam: { target: [ST.mem + 0.2, 0.3, 0], az: 0, el: 4, dist: 32 }, lit: 'response', look: {}, scene: 'mem',
    fig: "Respons primer dan sekunder",
  },
  {
    kicker: "C3.2 · IB Biology", title: "HIV dan AIDS", sub: "virus yang menyerang sistem imun",
    body: `
      <p class="lede">HIV menginfeksi dan menghancurkan sel yang mengoordinasi respons adaptif, yaitu <b>sel T penolong</b>.</p>
      <p><b>Penularan.</b> HIV berpindah melalui cairan tubuh: darah, air mani, cairan vagina, dan ASI. Virus ini menyebar melalui hubungan seks tanpa pengaman, jarum suntik bersama di antara pengguna narkoba, dari ibu ke bayi saat kelahiran atau menyusui, dan dahulu melalui transfusi darah yang tidak diperiksa.</p>
      <p><b>Infeksi.</b> HIV mengikat reseptor <b>CD4</b> pada sel T penolong dan masuk. Ia adalah retrovirus: enzimnya, transkriptase balik, menyalin RNA-nya menjadi DNA, yang disisipkan ke dalam kromosom sel itu sendiri. Sel membuat virus baru, yang bertunas darinya (gambar), dan sel yang terinfeksi akhirnya dihancurkan.</p>
      <p>Tanpa pengobatan, jumlah sel T penolong turun perlahan selama bertahun-tahun. Jumlah yang sehat adalah ${M.HIV.normal[0]}–${M.HIV.normal[1]} per mm<sup>3</sup> darah; di bawah ${M.HIV.aids}, orang itu mengalami <b>AIDS</b> (sindrom defisiensi imun didapat). Pada kurva ilustrasi gambar, jumlahnya turun ${M.CD4_RATE} per mm<sup>3</sup> setiap tahun dan melewati ${M.HIV.aids} setelah sekitar ${Math.round(M.AIDS_YEAR)} tahun.</p>
      <p>Tanpa sel T penolong, sel B tidak diaktifkan dan antibodi tidak dibuat, sehingga <b>infeksi oportunistik</b> yang akan dikendalikan oleh sistem imun yang sehat, seperti pneumonia, tuberkulosis, dan beberapa kanker, menjadi mengancam nyawa.</p>
      <p>Obat antiretroviral menahan virus tetap terkendali, sehingga orang dengan HIV yang diobati dapat hidup lama dan tidak menularkannya.</p>`,
    cam: { target: [ST.hiv + 0.4, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'virions', look: {}, scene: 'hiv',
    fig: "HIV bertunas; jumlah sel T",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Antibiotik dan resistensi", sub: "seleksi alam dalam cawan petri",
    body: `
      <p class="lede"><b>Antibiotik</b> adalah zat kimia yang membunuh bakteri atau menghentikan pertumbuhannya, dengan menghambat proses yang diperlukan bakteri dan tidak dimiliki sel manusia.</p>
      <table class="data">
        <tr><th>antibiotik menghambat</th><th>contoh</th><th>mengapa sel kita tidak terganggu</th></tr>
        <tr><td>sintesis dinding sel</td><td>penisilin</td><td>sel hewan tidak memiliki dinding sel</td></tr>
        <tr><td>sintesis protein pada ribosom 70S</td><td>streptomisin, tetrasiklin</td><td>sitoplasma kita memiliki ribosom 80S</td></tr>
      </table>
      <p>Antibiotik tidak bekerja terhadap <b>virus</b>: virus tidak memiliki metabolisme sendiri, dan memakai ribosom serta enzim sel inang. Infeksi virus memerlukan obat antivirus, atau vaksin untuk mencegahnya.</p>
      <p><b>Resistensi.</b> Dalam populasi bakteri yang besar, sebagian kecil mungkin, melalui mutasi atau memperoleh gen dari bakteri lain (pada plasmid), kebal terhadap suatu antibiotik. Ketika antibiotik dipakai, yang peka mati dan yang resisten bertahan serta berkembang biak: <b>seleksi alam</b>. Gambar dimulai dengan ${M.RES.resistant} sel resisten dalam ${M.RES.n}.</p>
      <p><b>Contoh.</b> Jika ${M.SURV.start} penyintas yang resisten membelah setiap ${M.SURV.minutes} menit, dalam ${M.SURV.hours} jam (${M.SURV_N} pembelahan) terdapat ${M.SURV.start} × 2<sup>${M.SURV_N}</sup> = ${big(M.SURV_CELLS)}.</p>
      <p>Pemakaian berlebihan menyebarkan resistensi: antibiotik yang diberikan untuk infeksi virus, pengobatan yang tidak dihabiskan, dan pemakaian rutin pada hewan ternak. MRSA (<i>Staphylococcus aureus</i> yang resisten metisilin) dan tuberkulosis multiresisten kebal terhadap banyak antibiotik.</p>`,
    cam: { target: [ST.resist, -0.4, 0], az: 0, el: 42, dist: 25 }, lit: 'resistantb', look: {}, scene: 'resist',
    fig: "Seleksi untuk resistansi",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Vaksin dan kekebalan kelompok", sub: "memori tanpa penyakit",
    body: `
      <p class="lede"><b>Vaksin</b> memaparkan sistem imun pada antigen patogen tanpa menyebabkan penyakit, sehingga sel memori dibuat lebih dahulu.</p>
      <p>Vaksin dapat berisi patogen yang dilemahkan (atenuasi) atau yang dimatikan, toksin yang dinonaktifkan, protein antigen murni, atau mRNA atau DNA yang membuat sel tubuh sendiri menghasilkan antigen untuk waktu singkat. Respons primer menyusul, dengan seleksi klonal dan sel memori; dosis penguat memberikan respons sekunder dan perlindungan yang lebih lama.</p>
      <p><b>Kekebalan kelompok.</b> Ketika cukup banyak orang kebal, orang yang terinfeksi jarang bertemu orang yang rentan, rantai penularan terputus, dan bahkan yang tidak divaksinasi (bayi, orang yang tidak dapat divaksinasi) terlindungi.</p>
      <p>Jika setiap kasus akan menginfeksi <i>R</i><sub>0</sub> orang lain dalam populasi yang sepenuhnya rentan, bagian <i>p</i> yang harus kebal adalah</p>
      <div class="eq">${tex(String.raw`p = 1 - \frac{1}{R_0}`)}</div>
      <table class="data">
        <tr><th>penyakit</th><th><i>R</i><sub>0</sub> (kira-kira)</th><th>ambang kekebalan kelompok</th></tr>
        ${M.R0S.map(([d, r]) => `<tr><td>${d}</td><td>${r}</td><td>${pct(M.herd(r))}</td></tr>`).join('')}
      </table>
      <p>Pada gambar, setiap kota dimulai dengan satu kasus. Dengan ${pct(M.TOWNS[0].vaccinated / M.TOWNS[0].n)} divaksinasi, penyakit menyebar ke ${M.TOWNS[0].infected} orang; dengan ${pct(M.TOWNS[1].vaccinated / M.TOWNS[1].n)}, penyakit tidak menulari siapa pun lagi.</p>`,
    cam: { target: [ST.herd, 0.1, 0], az: 0, el: 6, dist: 34 }, lit: 'vaccinated', look: {}, scene: 'herd',
    fig: "Dua kota, masing-masing satu kasus",
  },
  {
    kicker: "C3.2 · IB Biology", title: "Zoonosis dan epidemi", sub: "membaca data suatu wabah",
    body: `
      <p class="lede"><b>Zoonosis</b> adalah penyakit menular yang berpindah dari hewan lain ke manusia. Sebagian besar penyakit menular baru adalah zoonosis.</p>
      <table class="data">
        <tr><th>zoonosis</th><th>dari</th></tr>
        ${M.ZOONOSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Risikonya meningkat dengan kontak dekat antara manusia dan hewan: peternakan, perdagangan satwa liar, dan pembukaan hutan.</p>
      <p><b>Kurva epidemi.</b> Gambar adalah model sederhana (hipotetis): ${big(M.SIR.N)} orang, ${M.SIR.I0} kasus pertama, <i>R</i><sub>0</sub> = ${M.SIR.R0}, setiap kasus menular selama ${M.SIR.days} hari, dan tanpa tindakan pengendalian. Kasus mula-mula tumbuh secara eksponensial, berlipat dua sekitar setiap ${f(M.DOUBLING, 1)} hari; kurva memuncak pada hari ke-${M.PEAK_DAY} dengan sekitar ${big(Math.round(M.PEAK_CASES / 100) * 100)} kasus baru per hari, ketika begitu banyak yang kebal sehingga setiap kasus menulari kurang dari satu orang lain; pada akhirnya ${pct(M.ATTACK)} telah terinfeksi. Karantina wilayah, pembatasan jarak, dan vaksin menurunkan <i>R</i> efektif dan melandaikan kurva.</p>
      <p><b>Mengevaluasi data</b> dari epidemi nyata seperti COVID-19:</p>
      <ul>
        <li><b>Tingkat fatalitas kasus</b> adalah kematian ÷ kasus terkonfirmasi: ${big(M.CFR.deaths)} ÷ ${big(M.CFR.cases)} = ${f(M.CFR_PCT, 1)}% (angka hipotetis). Jika banyak kasus ringan tidak pernah diuji, angka ini melebihkan risiko per infeksi.</li>
        <li>Kematian tertinggal dari infeksi beberapa minggu, sehingga jumlah kematian yang naik dapat menyusul jumlah kasus yang turun.</li>
        <li>Jumlah kasus bergantung pada seberapa banyak pengujian yang dilakukan; kematian berlebih (kematian di atas yang biasa untuk musim itu) menghindari bias itu.</li>
        <li>Bandingkan per kapita, dan pada skala logaritmik ketika pertumbuhannya eksponensial.</li>
      </ul>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'epicurve', look: {}, scene: 'epi',
    fig: "Kurva epidemi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const town = k => s => { const T = M.TOWNS[k]; return [['vaccinated', `${T.vaccinated} of ${T.n}`], ["terinfeksi sejauh ini", `${M.infectedBy(T, M.townStep(s.c))}`]]; };
export const PLATES = {
  bacteria: { text: "Bakteri: sebuah patogen. Tonjolan merah adalah antigen, molekul di permukaannya yang dikenali sistem imun sebagai bukan diri.", facts: () => [['size', "1–5 µm"]] },
  antibodies: { text: "Antibodi: protein berbentuk Y yang dibuat oleh sel plasma. Masing-masing mengikat satu antigen; dengan dua situs pengikatan, mereka menggumpalkan patogen.", facts: () => [["situs pengikatan", `${M.AB.sites}`]] },
  phagocyte: { text: "Sebuah fagosit: menelan patogen, lebih mudah ketika antibodi telah menandainya.", facts: () => [] },
  virus: { text: "Sebuah virus: materi genetik dalam selubung protein, dengan protein permukaan yang bertindak sebagai antigen. Bereplikasi hanya di dalam sel inang.", facts: () => [['size', M.PATHOGENS[0][1]], ['examples', "influenza, campak, HIV"]] },
  bacterium: { text: "Sebuah bakteri membelah melalui pembelahan biner. Yang patogen merusak sel atau melepaskan toksin.", facts: () => [['size', M.PATHOGENS[1][1]], ["pembelahan tercepat", `sekitar setiap ${M.FISSION.minutes} menit`]] },
  fungus: { text: "Khamir, jamur bersel tunggal, bertunas; jamur lain tumbuh sebagai benang (hifa). Candida menyebabkan sariawan jamur.", facts: () => [['walls', 'chitin']] },
  protist: { text: "Plasmodium, protista penyebab malaria, di dalam sel darah merah. Dibawa oleh nyamuk.", facts: () => [["sel inang", "sel darah merah"]] },
  skin: { text: "Lapisan luar kulit: sel mati berisi keratin, penghalang yang keras dan kedap air yang terus-menerus terkelupas.", facts: () => [['secretion', 'sebum']] },
  skinbact: { text: "Bakteri mendarat di kulit tetapi tidak dapat menembus kulit yang utuh; mereka terkelupas bersama sel mati.", facts: () => [] },
  mucosa: { text: "Membran mukosa: epitel hidup yang dijaga lembap oleh lendir dari sel goblet.", facts: () => [['lines', "saluran napas, usus, saluran kemih dan reproduksi"]] },
  cilia: { text: "Silia pada sel epitel bergerak dalam gelombang terkoordinasi, membawa lendir naik dan keluar dari saluran napas.", facts: () => [["denyut per putaran (gambar)", `${M.BAR.beat}`]] },
  mucus: { text: "Lendir: lengket, memerangkap mikroba dan debu; juga mengandung lisozim, yang menyerang dinding bakteri.", facts: () => [] },
  wall: { text: "Dinding pembuluh darah, terpotong. Kolagen yang terbuka di bawahnya adalah tempat trombosit menempel.", facts: () => [] },
  platelets: { text: "Trombosit: pecahan sel. Pada luka mereka menempel, membentuk sumbat, dan melepaskan faktor pembekuan.", facts: s => [['now', M.clotStep(s.c)], ["dalam darah", `${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} per µL`]] },
  fibrin: { text: "Fibrin: benang protein tidak larut yang dibuat dari fibrinogen larut oleh trombin. Membentuk jaring bekuan.", facts: s => [['now', M.clotStep(s.c)]] },
  rbcs: { text: "Sel darah merah mengalir lewat; sebagian terperangkap dalam jaring fibrin dan menjadi bagian dari bekuan.", facts: () => [] },
  bleed: { text: "Darah keluar melalui luka sampai bekuan menutupnya.", facts: () => [] },
  neut: { text: "Neutrofil: sel darah putih yang paling umum, fagosit dengan inti berlobus banyak. Bagian dari sistem bawaan.", facts: () => [["bagian dari sel darah putih", "sekitar 50–70%"]] },
  macro: { text: "Makrofag: fagosit besar berumur panjang. Setelah menelan patogen, ia mempresentasikan antigennya kepada sel T penolong.", facts: () => [['system', "bawaan (dan memulai yang adaptif)"]] },
  bcell: { text: "Limfosit B: membawa salinan satu jenis antibodinya di permukaan sebagai reseptor.", facts: () => [['system', 'adaptive']] },
  tcell: { text: "Limfosit T penolong: reseptornya mengenali antigen yang dipresentasikan makrofag; kemudian ia mengaktifkan sel B yang cocok.", facts: () => [['system', 'adaptive']] },
  phagocyte2: { text: "Sebuah fagosit: menelan bakteri melalui endositosis dan mencernanya.", facts: s => [['now', M.phagoStep(s.c)]] },
  pbact: { text: "Bakteri: dikenali sebagai bukan diri oleh molekul di permukaannya.", facts: s => [['now', M.phagoStep(s.c)]] },
  phagosome: { text: "Fagosom: vesikel tempat bakteri berakhir, dibuat dari membran fagosit sendiri.", facts: () => [] },
  plyso: { text: "Lisosom: menyatu dengan fagosom dan melepaskan enzim hidrolitik yang mencerna bakteri.", facts: () => [] },
  pseudo: { text: "Pseudopodia: penjuluran fagosit yang menutup mengelilingi bakteri.", facts: () => [] },
  antibody: { text: "Sebuah antibodi: 2 rantai berat dan 2 rantai ringan yang dihubungkan oleh jembatan disulfida. Daerah variabel di ujung membentuk situs pengikatan.", facts: () => [['chains', `${M.AB.chains}`], ["situs pengikatan", `${M.AB.sites}`]] },
  antigen: { text: "Antigen yang cocok: bentuk dan muatannya pas dengan situs pengikatan, sehingga terikat.", facts: () => [] },
  wrong: { text: "Antigen yang berbeda: tidak pas dengan situs pengikatan antibodi ini, sehingga tidak terikat. Antibodi lain akan cocok.", facts: () => [] },
  bcells: { text: "Sel B, masing-masing dengan reseptor antibodi yang berbeda (ditunjukkan oleh bentuk ujungnya). Hanya satu yang cocok dengan antigen.", facts: () => [] },
  cantigen: { text: "Antigen hanya mengikat reseptor yang cocok dengannya.", facts: () => [] },
  helper: { text: "Sel T penolong, yang sudah diaktifkan oleh antigen yang dipresentasikan pada makrofag, kini mengaktifkan sel B terpilih.", facts: () => [] },
  clone: { text: "Ekspansi klonal: sel B yang aktif membelah melalui mitosis, berulang kali; semua keturunannya membuat antibodi yang sama.", facts: s => [["pembelahan sejauh ini", `${M.cloneGen(s.c)}`], ['cells', `${M.cellsAfter(M.cloneGen(s.c))}`]] },
  plasma: { text: "Sel plasma: penuh RE kasar, mengeluarkan antibodi dalam jumlah besar, lalu mati setelah berhari-hari atau berminggu-minggu.", facts: () => [] },
  memoryc: { text: "Sel memori: berumur panjang; pada paparan kedua mereka langsung membelah, memberikan respons cepat dan kuat.", facts: () => [] },
  response: { text: "Kadar antibodi terhadap waktu (skala logaritmik, ilustrasi). Respons sekunder lebih cepat dan jauh lebih besar.", facts: s => { const d = M.memDay(s.c); return [['day', f(d, 0)], ['antibody', f(M.level(d), 0)]]; } },
  exposures: { text: "Dua paparan terhadap antigen yang sama: infeksi, atau satu dosis vaksin dan satu dosis penguat.", facts: () => [['first', `day ${M.MEM.p1[0]}`], ['second', `day ${M.MEM.p2[0]}`]] },
  tcell2: { text: "Sel T penolong yang terinfeksi HIV, yang masuk melalui reseptor CD4-nya. DNA-nya kini membawa gen virus.", facts: () => [] },
  virions: { text: "Partikel HIV baru bertunas dari sel yang terinfeksi, masing-masing terbungkus sepotong membrannya.", facts: () => [] },
  cd4curve: { text: "Sel T penolong per mm³ darah pada infeksi HIV tanpa pengobatan (ilustrasi): penurunan cepat, pemulihan sebagian, lalu penurunan lambat.", facts: s => { const y = M.hivYear(s.c); return [['year', f(y, 1)], ['count', `${Math.round(M.cd4(y))} per mm³`]]; } },
  aidsline: { text: `Di bawah ${M.HIV.aids} sel T penolong per mm³, orang itu mengalami AIDS: infeksi oportunistik mulai menguasai.`, facts: () => [["dicapai setelah (gambar)", `sekitar ${Math.round(M.AIDS_YEAR)} tahun`]] },
  dish: { text: "Sebuah cawan berisi satu spesies bakteri, sebagian besar peka terhadap antibiotik.", facts: s => [['now', M.resStep(s.c)]] },
  sensitive: { text: "Bakteri peka: antibiotik membunuhnya.", facts: () => [["di awal", `${M.RES.n - M.RES.resistant}`]] },
  resistantb: { text: "Bakteri resisten: bertahan dan, tanpa pesaing, berkembang biak. Populasi berikutnya resisten.", facts: () => [["di awal", `${M.RES.resistant}`]] },
  antibiotic: { text: "Antibiotik berdifusi keluar dari cakram ke dalam agar.", facts: () => [] },
  vaccinated: { text: "Orang yang divaksinasi: kebal, sehingga tidak tertular dan tidak menularkan penyakit.", facts: s => [["kota A", town(0)(s)[1][1] + ' infected'], ["kota B", town(1)(s)[1][1] + ' infected']] },
  susceptible: { text: "Orang yang rentan: tidak kebal. Apakah mereka tertular bergantung pada siapa yang berdiri di antara mereka dan sebuah kasus.", facts: () => [] },
  infected: { text: "Orang yang terinfeksi menularkan penyakit kepada tetangga yang rentan.", facts: town(0) },
  recovered: { text: "Orang yang sembuh: kebal sesudahnya (dalam model ini).", facts: () => [] },
  epicurve: { text: "Kasus baru per hari dalam model epidemi sederhana (hipotetis, tanpa tindakan pengendalian). Daerah berarsir adalah kasus sejauh ini.", facts: s => { const d = M.epiDay(s.c); return [['day', f(d, 0)], ["kasus baru", big(M.epiAt(d))]]; } },
  peak: { text: "Puncak: mulai dari sini setiap kasus menulari kurang dari satu orang lain, karena begitu banyak yang sudah kebal.", facts: () => [['day', `${M.PEAK_DAY}`], ["kasus baru", big(M.PEAK_CASES)]] },
};
