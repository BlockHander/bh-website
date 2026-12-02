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
    kicker: "Bab 11", title: "Pertahanan terhadap penyakit", sub: "sawar, sel darah putih dan antibodi",
    body: `
      <p class="lede">Anda dikelilingi mikrob, dan segelintir daripadanya boleh hidup dalam diri anda dengan merugikan anda. Badan menghalang mereka masuk, membunuh yang berjaya masuk, dan mengingati mereka.</p>
      <p>Dalam rajah, <b>antibodi</b> (biru) mengesan bakteria (merah) melalui molekul pada permukaannya, mengikat dan melekatkannya bersama, supaya <b>fagosit</b> dapat menelan semuanya sekali.</p>
      <p>Bab ini bergerak dari luar ke dalam: <b>patogen</b>; sawar kulit dan mukus; pembekuan darah; kemudian dua lapisan sistem imun, <b>semula jadi</b> (cepat, sama setiap kali) dan <b>adaptif</b> (khusus, dan berdaya ingatan). Kemudian apa yang tidak kena dan apa yang kita lakukan: HIV, antibiotik dan rintangan, vaksin dan imuniti kelompok, serta cara membaca data sesuatu wabak.</p>`,
    cam: { target: [ST.open + 0.4, 0.3, 0], az: 10, el: 10, dist: 30 }, lit: 'antibodies', look: {}, scene: 'open',
    fig: "Antibodi pada bakteria",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Patogen", sub: "punca penyakit berjangkit",
    body: `
      <p class="lede"><b>Penyakit berjangkit</b> disebabkan oleh <b>patogen</b>, iaitu organisma atau virus yang menyerang perumah dan memudaratkannya, dan boleh berpindah daripada satu perumah ke perumah lain.</p>
      <table class="data">
        <tr><th>patogen</th><th>saiz lazim</th><th>contoh</th></tr>
        ${M.PATHOGENS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <ul>${M.PATHOGENS.map(([, , , d], k) => `<li><b>${["Virus", "Bakteria", "Kulat", "Protista"][k]}</b>: ${d}.</li>`).join('')}</ul>
      <p>Kebanyakan bakteria, kulat dan protista bukan patogen langsung. Virus bukan sel dan lazimnya tidak dikira sebagai hidup; namun ia tetap punca banyak penyakit.</p>
      <p><b>Secepat mana?</b> Sesetengah bakteria membahagi secara pembelahan dedua setiap ${M.FISSION.minutes} minit dalam keadaan ideal. Dalam ${M.FISSION.hours} jam itu ialah ${M.FISSION_N} pembahagian:</p>
      <div class="eq">${tex(String.raw`2^{${M.FISSION_N}} = ${big(M.FISSION_CELLS).replace(/,/g, '{,}')}\ \text{cells from one}`)}</div>
      <p>sebab itulah jangkitan boleh bertapak sebelum sistem imun adaptif sempat bertindak balas.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 8, dist: 31 }, lit: 'bacterium', look: {}, scene: 'path',
    fig: "Empat jenis patogen",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Kulit dan membran mukus", sub: "barisan pertama: menghalang mereka masuk",
    body: `
      <p class="lede">Pertahanan pertama ialah sawar: kebanyakan patogen tidak pernah melepasi kulit dan membran mukus.</p>
      <p><b>Kulit.</b> Lapisan luarnya setebal beberapa sel, terdiri daripada sel mati yang dipenuhi protein keras <b>keratin</b>. Mikrob tidak dapat menembusinya kecuali jika ia terluka, dan sel paling luar sentiasa gugur, membawa mikrob bersamanya. Kelenjar sebum merembeskan <b>sebum</b>, yang memastikan kulit lembap dan sedikit berasid, lalu melambatkan pertumbuhan bakteria.</p>
      <p><b>Membran mukus</b> melapik saluran udara, usus, serta saluran kencing dan pembiakan: permukaan yang lebih nipis dan lembut yang sentiasa lembap. Sel goblet merembeskan <b>mukus</b> melekit yang memerangkap mikrob dan debu. Dalam saluran udara, <b>silia</b> berdenyut seperti ombak dan menyapu mukus ke atas ke tekak, tempat ia ditelan. Mukus, air mata dan air liur mengandungi <b>lisozim</b>, enzim yang memecahkan dinding sel bakteria.</p>
      <p>Patogen yang ditelan bertemu asid perut pada kira-kira pH ${M.STOMACH_PH}, yang membunuh kebanyakannya.</p>
      <p>Pertahanan ini sebahagian daripada sistem semula jadi: ia sama terhadap setiap patogen.</p>`,
    cam: { target: [ST.barrier, 0.9, 0], az: 6, el: 12, dist: 32 }, lit: 'cilia', look: {}, scene: 'barrier',
    fig: "Kulit dan lapisan saluran udara bersilia",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Pembekuan darah", sub: "menutup luka",
    body: `
      <p class="lede">Luka merosakkan sawar. Pembekuan menutupnya dengan cepat, menghentikan kehilangan darah dan kemasukan patogen.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.CLOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Platlet</b> ialah serpihan sel dalam darah, ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} dalam setiap mikroliter. Pada luka, ia melekat pada kolagen yang terdedah dan pada satu sama lain, menyumbat celah, dan melepaskan <b>faktor pembekuan</b>.</p>
      <p>Faktor pembekuan mencetuskan <b>lata</b> tindak balas, setiap satu mengaktifkan yang seterusnya, jadi isyarat kecil diperkuat. Langkah terakhirnya: protein tidak aktif <b>protrombin</b> ditukar kepada enzim <b>trombin</b>, dan trombin menukar protein plasma larut <b>fibrinogen</b> kepada <b>fibrin</b> tak larut.</p>
      <p>Fibrin membentuk jaringan benang merentas luka (biru dalam rajah) yang memerangkap platlet dan sel darah merah: itulah bekuan. Apabila terdedah kepada udara, ia mengering menjadi kudis.</p>
      <p>Oleh sebab ia suatu lata, pembekuan hanya berlaku di tempat ia dicetuskan. Bekuan di dalam salur yang tidak koyak (trombosis) boleh menyekat aliran darah, misalnya dalam arteri koronari.</p>`,
    cam: { target: [ST.clot, 0.7, 0], az: 8, el: 10, dist: 32 }, lit: 'fibrin', look: {}, scene: 'clot',
    fig: "Platelet dan fibrin menyumbat luka",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Imuniti semula jadi dan imuniti adaptif", sub: "sama setiap kali, atau khusus dengan ingatan",
    body: `
      <p class="lede">Patogen yang melepasi sawar bertemu sel darah putih. Dua sistem bekerjasama.</p>
      <table class="data">
        <tr><th></th><th>semula jadi</th><th>adaptif</th></tr>
        <tr><td>kehadiran</td><td>sejak lahir, pada semua haiwan</td><td>berkembang selepas pendedahan; vertebrata</td></tr>
        <tr><td>kekhususan</td><td>luas: mengenali ciri umum patogen</td><td>khusus kepada satu antigen</td></tr>
        <tr><td>kelajuan</td><td>dalam beberapa jam</td><td>beberapa hari buat kali pertama</td></tr>
        <tr><td>ingatan</td><td>tiada: gerak balas sama setiap kali</td><td>ada: lebih cepat dan lebih kuat pada kali berikutnya</td></tr>
        <tr><td>sel</td><td>fagosit (neutrofil, makrofaj)</td><td>limfosit (sel B dan T)</td></tr>
      </table>
      <table class="data">
        <tr><th>sel darah putih</th><th>jenis</th><th>sistem</th><th></th></tr>
        ${M.WBC_TYPES.map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>Sistem ini berkait: makrofaj yang telah menelan patogen memaparkan antigennya lalu memulakan gerak balas adaptif, dan antibodi daripada gerak balas adaptif menandakan patogen untuk fagosit.</p>`,
    cam: { target: [ST.wbc, 0.2, 0], az: 0, el: 8, dist: 30 }, lit: 'macro', look: {}, scene: 'wbc',
    fig: "Fagosit dan limfosit",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Fagosit", sub: "menelan dan mencerna",
    body: `
      <p class="lede"><b>Fagosit</b> ialah sel darah putih yang menelan patogen melalui <b>fagositosis</b>, sejenis endositosis, dan mencernanya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.PHAGO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Fagosit mengenali patogen sebagai <b>bukan diri</b> melalui molekul pada permukaannya yang tiada pada sel badan sendiri. Ia bergerak dengan gerakan amoeba dan boleh menyelit keluar antara sel dinding kapilari untuk sampai ke tapak jangkitan, ditarik oleh bahan kimia yang dilepaskan di situ.</p>
      <p>Fagosit menjulurkan <b>pseudopod</b> mengelilingi patogen; membran bercantum dan patogen berada di dalam vesikel. <b>Lisosom</b> bercantum dengan vesikel itu dan enzim hidrolitiknya mencerna patogen.</p>
      <p>Fagositosis bersifat semula jadi dan tidak khusus: satu fagosit boleh menelan banyak jenis patogen. Ia jauh lebih cekap apabila antibodi telah mengikat patogen itu.</p>
      <p>Banyak fagosit mati, bersama tisu mati dan bakteria, membentuk <b>nanah</b> di tapak jangkitan.</p>`,
    cam: { target: [ST.phago + 0.6, 0, 0], az: 8, el: 10, dist: 30 }, lit: 'pseudo', look: {}, scene: 'phago',
    fig: "Fagositosis",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Antigen dan antibodi", sub: "dikenali melalui bentuk",
    body: `
      <p class="lede">Sistem adaptif mengenali patogen melalui <b>antigen</b>nya dan memusnahkannya dengan <b>antibodi</b>, yang dihasilkan oleh <b>limfosit B</b>.</p>
      <p><b>Antigen</b> ialah molekul yang mencetuskan penghasilan antibodi. Antigen biasanya protein atau glikoprotein (kadangkala polisakarida) pada permukaan patogen, atau toksin yang dilepaskannya. Sel kita sendiri juga membawa antigen, yang lazimnya dianggap sebagai <b>diri</b> oleh sistem imun; antigen A dan B pada sel darah merah menjadi sebab darah untuk pemindahan mesti dipadankan.</p>
      <p><b>Antibodi</b> ialah protein yang terdiri daripada ${M.AB.chains} rantai polipeptida, ${M.AB.heavy} berat dan ${M.AB.light} ringan, dipegang oleh titian disulfida dalam bentuk Y. Hujung lengan ialah <b>kawasan boleh ubah</b>, berbeza pada setiap jenis antibodi: setiap satu membentuk tapak pengikat yang bentuk dan casnya padan dengan satu antigen. Batangnya ialah <b>kawasan malar</b>, yang dikenali oleh bahagian lain sistem imun.</p>
      <p>Dengan ${M.AB.sites} tapak pengikat, antibodi boleh memaut dua patogen. Antibodi membantu melalui:</p>
      <ul>
        <li><b>aglutinasi</b>: melekatkan patogen bersama, supaya fagosit menelan banyak sekali gus;</li>
        <li><b>peneutralan</b>: menutup tapak yang digunakan virus untuk memasuki sel, atau menyekat toksin;</li>
        <li><b>penandaan</b>: memudahkan fagosit mengenali patogen;</li>
        <li><b>pengaktifan komplemen</b>: protein yang menebuk lubang pada membran bakteria.</li>
      </ul>
      <p>Setiap limfosit B menghasilkan hanya satu jenis antibodi, yang juga dibawanya pada permukaan sebagai reseptor. Badan mempunyai berjuta-juta sel B yang berbeza, jadi ada yang akan padan dengan hampir sebarang antigen.</p>`,
    cam: { target: [ST.ab - 0.4, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'antibody', look: {}, scene: 'ab',
    fig: "Satu antibodi dan antigennya",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Pemilihan klon", sub: "yang sesuai dibiakkan",
    body: `
      <p class="lede">Daripada berjuta-juta sel B, hanya beberapa yang antibodinya padan dengan antigen baharu diperlukan. Badan memilihnya dan membuat banyak salinan.</p>
      <ol>
        <li>Makrofaj menelan patogen dan <b>mempersembahkan</b> antigennya pada permukaannya sendiri.</li>
        <li><b>Sel T pembantu</b> yang reseptornya padan dengan antigen itu mengikatnya lalu diaktifkan.</li>
        <li>Sel B yang reseptor antibodinya padan dengan antigen itu mengikatnya. Sel T pembantu yang diaktifkan mengikat sel B itu dan mengaktifkannya, secara langsung dan dengan melepaskan bahan kimia pengisyaratan (sitokin).</li>
        <li>Sel B yang diaktifkan membahagi berulang kali secara mitosis: <b>pengembangan klon</b>. Semua sel dalam klon menghasilkan antibodi yang sama.</li>
        <li>Kebanyakannya menjadi <b>sel plasma</b>, dengan banyak RE kasar, yang merembeskan antibodi dalam jumlah besar selama beberapa hari atau minggu. Ada yang menjadi <b>sel memori</b> yang berumur panjang.</li>
      </ol>
      <p>Inilah <b>pemilihan klon</b>: antigen memilih klon. Pengaktifan memerlukan antigen dan sel T pembantu, yang menjaga daripada serangan terhadap diri.</p>
      <p><b>Contoh.</b> Jika sel B yang diaktifkan membahagi setiap ${M.CLONE.hours} jam (kadar hipotesis) selama ${M.CLONE_DAYS} hari, itu ialah ${M.CLONE_N} pembahagian: ${tex.inline(String.raw`2^{${M.CLONE_N}} = ${M.CLONE_CELLS}`)} sel daripada satu. Rajah menunjukkan ${M.CLONE.gens} pembahagian, ${M.cellsAfter(M.CLONE.gens)} sel.</p>
      <p>Ini mengambil masa beberapa hari, sebab itulah gerak balas pertama terhadap patogen baharu adalah perlahan.</p>`,
    cam: { target: [ST.clone - 0.4, 0.2, 0], az: 0, el: 6, dist: 34 }, lit: 'clone', look: {}, scene: 'clone',
    fig: "Pemilihan dan pengembangan klon",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Ingatan imunologi", sub: "lebih pantas dan lebih kuat pada kali kedua",
    body: `
      <p class="lede"><b>Imuniti</b> ialah rintangan terhadap penyakit berjangkit, kerana ada antibodi atau sel memori terhadap patogennya.</p>
      <p>Selepas jangkitan pulih, sel plasma mati dan paras antibodi menurun. <b>Sel memori</b> kekal, selama bertahun-tahun atau seumur hidup.</p>
      <p>Pada pendedahan kedua kepada antigen yang sama, sel memori terus membahagi menjadi sel plasma. <b>Gerak balas sekunder</b> lebih cepat, jauh lebih besar dan bertahan lebih lama, jadi patogen biasanya dimusnahkan sebelum menyebabkan gejala.</p>
      <table class="data">
        <tr><th>dalam rajah</th><th>primer</th><th>sekunder</th></tr>
        <tr><td>pendedahan</td><td>hari ${M.MEM.p1[0]}</td><td>hari ${M.MEM.p2[0]}</td></tr>
        <tr><td>hari ke puncak</td><td>${M.LAG1}</td><td>${M.LAG2}</td></tr>
        <tr><td>kenaikan puncak antibodi</td><td>1×</td><td>kira-kira ${Math.round(M.PEAK_RATIO)}×</td></tr>
      </table>
      <p>(Nilai ilustrasi; perhatikan skalanya logaritma.) Ini imuniti aktif perolehan. Bayi mendapat imuniti pasif daripada antibodi yang melintasi plasenta dan dalam susu: ia berfungsi serta-merta, tetapi tiada sel memori dihasilkan, jadi ia semakin pudar.</p>`,
    cam: { target: [ST.mem + 0.2, 0.3, 0], az: 0, el: 4, dist: 32 }, lit: 'response', look: {}, scene: 'mem',
    fig: "Gerak balas primer dan sekunder",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "HIV dan AIDS", sub: "virus yang menyerang sistem imun",
    body: `
      <p class="lede">HIV menjangkiti dan memusnahkan sel yang menyelaras gerak balas adaptif, iaitu <b>sel T pembantu</b>.</p>
      <p><b>Penularan.</b> HIV berpindah dalam cecair badan: darah, air mani, cecair faraj dan susu ibu. Ia merebak melalui seks tanpa perlindungan, melalui jarum yang dikongsi dalam kalangan penagih dadah, daripada ibu kepada bayi semasa kelahiran atau penyusuan, dan pernah melalui pemindahan darah yang tidak disaring.</p>
      <p><b>Jangkitan.</b> HIV mengikat reseptor <b>CD4</b> pada sel T pembantu dan masuk. Ia retrovirus: enzimnya transkriptase balik menyalin RNAnya menjadi DNA, yang disepadukan dalam kromosom sel itu sendiri. Sel menghasilkan virus baharu, yang bertunas daripadanya (rajah), dan sel yang dijangkiti akhirnya dimusnahkan.</p>
      <p>Tanpa rawatan, bilangan sel T pembantu menurun perlahan-lahan selama bertahun-tahun. Bilangan sihat ialah ${M.HIV.normal[0]}–${M.HIV.normal[1]} per mm<sup>3</sup> darah; di bawah ${M.HIV.aids}, orang itu menghidap <b>AIDS</b> (sindrom kurang daya tahan imun). Dalam lengkung ilustrasi rajah, bilangan menurun ${M.CD4_RATE} per mm<sup>3</sup> setahun dan melepasi ${M.HIV.aids} selepas kira-kira ${Math.round(M.AIDS_YEAR)} tahun.</p>
      <p>Tanpa sel T pembantu, sel B tidak diaktifkan dan antibodi tidak dihasilkan, jadi <b>jangkitan oportunis</b> yang akan dikawal oleh sistem imun yang sihat, seperti pneumonia, tuberkulosis dan sesetengah kanser, menjadi mengancam nyawa.</p>
      <p>Ubat antiretroviral mengawal virus itu, jadi pesakit HIV yang dirawat boleh hidup lama dan tidak menularkannya.</p>`,
    cam: { target: [ST.hiv + 0.4, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'virions', look: {}, scene: 'hiv',
    fig: "HIV bertunas; kiraan sel T",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Antibiotik dan kerintangan", sub: "pemilihan semula jadi dalam piring petri",
    body: `
      <p class="lede"><b>Antibiotik</b> ialah bahan kimia yang membunuh bakteria atau menghentikan pertumbuhannya, dengan menyekat proses yang diperlukan bakteria tetapi tiada pada sel manusia.</p>
      <table class="data">
        <tr><th>antibiotik menyekat</th><th>contoh</th><th>mengapa sel kita tidak terjejas</th></tr>
        <tr><td>sintesis dinding sel</td><td>penisilin</td><td>sel haiwan tiada dinding sel</td></tr>
        <tr><td>sintesis protein pada ribosom 70S</td><td>streptomisin, tetrasiklin</td><td>sitoplasma kita mempunyai ribosom 80S</td></tr>
      </table>
      <p>Antibiotik tidak berkesan terhadap <b>virus</b>: virus tiada metabolisme sendiri, dan menggunakan ribosom serta enzim sel perumah. Jangkitan virus memerlukan ubat antivirus, atau vaksin untuk mencegahnya.</p>
      <p><b>Rintangan.</b> Dalam populasi bakteria yang besar, segelintir mungkin, melalui mutasi atau memperoleh gen daripada bakteria lain (pada plasmid), menentang sesuatu antibiotik. Apabila ia digunakan, yang peka mati dan yang rintang terus hidup dan membiak: <b>pemilihan semula jadi</b>. Rajah bermula dengan ${M.RES.resistant} sel rintang dalam ${M.RES.n}.</p>
      <p><b>Contoh.</b> Jika ${M.SURV.start} yang rintang dan terselamat membahagi setiap ${M.SURV.minutes} minit, dalam ${M.SURV.hours} jam (${M.SURV_N} pembahagian) terdapat ${M.SURV.start} × 2<sup>${M.SURV_N}</sup> = ${big(M.SURV_CELLS)}.</p>
      <p>Penggunaan berlebihan menyebarkan rintangan: antibiotik diberi untuk jangkitan virus, kursus tidak dihabiskan, dan penggunaan rutin pada haiwan ternakan. MRSA (<i>Staphylococcus aureus</i> rintang metisilin) dan tuberkulosis rintang pelbagai ubat rintang terhadap banyak antibiotik.</p>`,
    cam: { target: [ST.resist, -0.4, 0], az: 0, el: 42, dist: 25 }, lit: 'resistantb', look: {}, scene: 'resist',
    fig: "Pemilihan untuk daya tahan",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Vaksin dan imuniti kelompok", sub: "ingatan tanpa penyakit",
    body: `
      <p class="lede"><b>Vaksin</b> mendedahkan sistem imun kepada antigen patogen tanpa menyebabkan penyakit, supaya sel memori dihasilkan lebih awal.</p>
      <p>Vaksin mungkin mengandungi patogen yang dilemahkan (atenuasi) atau dimatikan, toksin yang dinyahaktifkan, protein antigen tertulen, atau mRNA atau DNA yang menyebabkan sel badan sendiri menghasilkan antigen itu untuk seketika. Gerak balas primer menyusul, dengan pemilihan klon dan sel memori; dos penggalak memberi gerak balas sekunder dan perlindungan lebih lama.</p>
      <p><b>Imuniti kelompok.</b> Apabila cukup ramai orang imun, orang yang dijangkiti jarang bertemu sesiapa yang rentan, rantaian penularan terputus, dan malah yang tidak divaksin (bayi, orang yang tidak boleh divaksin) turut terlindung.</p>
      <p>Jika setiap kes akan menjangkiti <i>R</i><sub>0</sub> orang lain dalam populasi yang sepenuhnya rentan, bahagian <i>p</i> yang mesti imun ialah</p>
      <div class="eq">${tex(String.raw`p = 1 - \frac{1}{R_0}`)}</div>
      <table class="data">
        <tr><th>penyakit</th><th><i>R</i><sub>0</sub> (kira-kira)</th><th>ambang imuniti kelompok</th></tr>
        ${M.R0S.map(([d, r]) => `<tr><td>${d}</td><td>${r}</td><td>${pct(M.herd(r))}</td></tr>`).join('')}
      </table>
      <p>Dalam rajah, setiap pekan bermula dengan satu kes. Dengan ${pct(M.TOWNS[0].vaccinated / M.TOWNS[0].n)} divaksin, ia merebak kepada ${M.TOWNS[0].infected} orang; dengan ${pct(M.TOWNS[1].vaccinated / M.TOWNS[1].n)}, ia tidak menjangkiti sesiapa lagi.</p>`,
    cam: { target: [ST.herd, 0.1, 0], az: 0, el: 6, dist: 34 }, lit: 'vaccinated', look: {}, scene: 'herd',
    fig: "Dua pekan, satu kes setiap satu",
  },
  {
    kicker: "C3.2 · IB Biologi", title: "Zoonosis dan wabak", sub: "membaca data suatu wabak",
    body: `
      <p class="lede"><b>Zoonosis</b> ialah penyakit berjangkit yang berpindah daripada haiwan lain kepada manusia. Kebanyakan penyakit berjangkit baharu ialah zoonosis.</p>
      <table class="data">
        <tr><th>zoonosis</th><th>daripada</th></tr>
        ${M.ZOONOSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Risikonya meningkat dengan sentuhan rapat antara manusia dan haiwan: penternakan, perdagangan hidupan liar, dan pembersihan hutan.</p>
      <p><b>Lengkung wabak.</b> Rajah ialah model ringkas (hipotesis): ${big(M.SIR.N)} orang, ${M.SIR.I0} kes pertama, <i>R</i><sub>0</sub> = ${M.SIR.R0}, setiap kes berjangkit selama ${M.SIR.days} hari, dan tiada langkah kawalan. Kes mula-mula meningkat secara eksponen, berganda kira-kira setiap ${f(M.DOUBLING, 1)} hari; lengkung memuncak pada hari ${M.PEAK_DAY} dengan kira-kira ${big(Math.round(M.PEAK_CASES / 100) * 100)} kes baharu sehari, apabila begitu ramai sudah imun sehingga setiap kes menjangkiti kurang daripada seorang lain; menjelang akhir, ${pct(M.ATTACK)} telah dijangkiti. Perintah kawalan pergerakan, penjarakan dan vaksin merendahkan <i>R</i> berkesan dan melandaikan lengkung.</p>
      <p><b>Menilai data</b> daripada wabak sebenar seperti COVID-19:</p>
      <ul>
        <li><b>Kadar kematian kes</b> ialah kematian ÷ kes disahkan: ${big(M.CFR.deaths)} ÷ ${big(M.CFR.cases)} = ${f(M.CFR_PCT, 1)}% (angka hipotesis). Jika banyak kes ringan tidak pernah diuji, ia terlebih anggar risiko bagi setiap jangkitan.</li>
        <li>Kematian mengikut jangkitan selepas beberapa minggu, jadi bilangan kematian yang meningkat boleh menyusul selepas bilangan kes menurun.</li>
        <li>Bilangan kes bergantung pada banyak mana ujian dilakukan; kematian berlebihan (kematian melebihi biasa bagi musim itu) mengelakkan kecenderungan itu.</li>
        <li>Bandingkan per kapita, dan pada skala logaritma apabila pertumbuhan bersifat eksponen.</li>
      </ul>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'epicurve', look: {}, scene: 'epi',
    fig: "Lengkung wabak",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const town = k => s => { const T = M.TOWNS[k]; return [['vaccinated', `${T.vaccinated} of ${T.n}`], ["dijangkiti setakat ini", `${M.infectedBy(T, M.townStep(s.c))}`]]; };
export const PLATES = {
  bacteria: { text: "Bakteria: patogen. Bonjolan merah ialah antigen, molekul pada permukaannya yang dikenali sistem imun sebagai bukan diri.", facts: () => [['size', "1–5 µm"]] },
  antibodies: { text: "Antibodi: protein berbentuk Y yang dihasilkan oleh sel plasma. Setiap satu mengikat satu antigen; dengan dua tapak pengikat, ia menggumpalkan patogen.", facts: () => [["tapak pengikatan", `${M.AB.sites}`]] },
  phagocyte: { text: "Fagosit: ia menelan patogen, lebih mudah apabila antibodi telah menandainya.", facts: () => [] },
  virus: { text: "Virus: bahan genetik dalam salutan protein, dengan protein permukaan yang bertindak sebagai antigen. Ia bereplikasi hanya di dalam sel perumah.", facts: () => [['size', M.PATHOGENS[0][1]], ['examples', "influenza, campak, HIV"]] },
  bacterium: { text: "Bakteria membahagi secara pembelahan dedua. Yang patogenik memudaratkan sel atau melepaskan toksin.", facts: () => [['size', M.PATHOGENS[1][1]], ["pembahagian terpantas", `kira-kira setiap ${M.FISSION.minutes} min`]] },
  fungus: { text: "Yis, kulat bersel tunggal, bertunas; kulat lain tumbuh sebagai benang (hifa). Candida menyebabkan sariawan.", facts: () => [['walls', 'chitin']] },
  protist: { text: "Plasmodium, protista penyebab malaria, di dalam sel darah merah. Ia dibawa oleh nyamuk.", facts: () => [["sel perumah", "sel darah merah"]] },
  skin: { text: "Lapisan luar kulit: sel mati yang dipenuhi keratin, sawar keras dan kalis air yang sentiasa gugur.", facts: () => [['secretion', 'sebum']] },
  skinbact: { text: "Bakteria mendarat pada kulit tetapi tidak dapat menembusi kulit yang utuh; ia gugur bersama sel mati.", facts: () => [] },
  mucosa: { text: "Membran mukus: epitelium hidup yang dilembapkan oleh mukus daripada sel goblet.", facts: () => [['lines', "saluran udara, usus, saluran kencing dan pembiakan"]] },
  cilia: { text: "Silia pada sel epitelium berdenyut dalam ombak terselaras, membawa mukus ke atas dan keluar daripada saluran udara.", facts: () => [["degupan setiap gelung (rajah)", `${M.BAR.beat}`]] },
  mucus: { text: "Mukus: melekit, ia memerangkap mikrob dan debu; ia juga mengandungi lisozim, yang menyerang dinding bakteria.", facts: () => [] },
  wall: { text: "Dinding salur darah, yang terluka. Kolagen yang terdedah di bawahnya ialah tempat platlet melekat.", facts: () => [] },
  platelets: { text: "Platlet: serpihan sel. Pada luka, ia melekat, membentuk palam dan melepaskan faktor pembekuan.", facts: s => [['now', M.clotStep(s.c)], ["dalam darah", `${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} per µL`]] },
  fibrin: { text: "Fibrin: benang protein tak larut yang dibuat daripada fibrinogen larut oleh trombin. Ia membentuk jaringan bekuan.", facts: s => [['now', M.clotStep(s.c)]] },
  rbcs: { text: "Sel darah merah mengalir lalu; sebahagian tersangkut dalam jaringan fibrin dan menjadi sebahagian bekuan.", facts: () => [] },
  bleed: { text: "Darah keluar melalui luka sehingga bekuan menutupnya.", facts: () => [] },
  neut: { text: "Neutrofil: sel darah putih paling lazim, fagosit dengan nukleus berbilang lobus. Sebahagian sistem semula jadi.", facts: () => [["bahagian sel darah putih", "kira-kira 50–70%"]] },
  macro: { text: "Makrofaj: fagosit besar yang berumur panjang. Selepas menelan patogen, ia mempersembahkan antigennya kepada sel T pembantu.", facts: () => [['system', "semula jadi (dan ia memulakan yang adaptif)"]] },
  bcell: { text: "Limfosit B: ia membawa salinan satu jenis antibodinya pada permukaan sebagai reseptor.", facts: () => [['system', 'adaptive']] },
  tcell: { text: "Limfosit T pembantu: reseptornya mengenali antigen yang dipersembahkan makrofaj; kemudian ia mengaktifkan sel B yang sepadan.", facts: () => [['system', 'adaptive']] },
  phagocyte2: { text: "Fagosit: ia menelan bakteria melalui endositosis dan mencernanya.", facts: s => [['now', M.phagoStep(s.c)]] },
  pbact: { text: "Bakteria: dikenali sebagai bukan diri melalui molekul pada permukaannya.", facts: s => [['now', M.phagoStep(s.c)]] },
  phagosome: { text: "Fagosom: vesikel tempat bakteria berakhir, dibuat daripada membran fagosit itu sendiri.", facts: () => [] },
  plyso: { text: "Lisosom: ia bercantum dengan fagosom dan melepaskan enzim hidrolitik yang mencerna bakteria.", facts: () => [] },
  pseudo: { text: "Pseudopod: juluran fagosit yang menutup mengelilingi bakteria.", facts: () => [] },
  antibody: { text: "Antibodi: 2 rantai berat dan 2 rantai ringan yang dicantum oleh titian disulfida. Kawasan boleh ubah di hujung membentuk tapak pengikat.", facts: () => [['chains', `${M.AB.chains}`], ["tapak pengikatan", `${M.AB.sites}`]] },
  antigen: { text: "Antigen yang sepadan: bentuk dan casnya padan dengan tapak pengikat, jadi ia terikat.", facts: () => [] },
  wrong: { text: "Antigen yang berbeza: ia tidak padan dengan tapak pengikat antibodi ini, jadi ia tidak terikat. Antibodi lain boleh.", facts: () => [] },
  bcells: { text: "Sel B, masing-masing dengan reseptor antibodi yang berbeza (ditunjukkan oleh bentuk hujung). Hanya satu yang padan dengan antigen.", facts: () => [] },
  cantigen: { text: "Antigen hanya mengikat reseptor yang padan dengannya.", facts: () => [] },
  helper: { text: "Sel T pembantu, yang sudah diaktifkan oleh antigen yang dipersembahkan pada makrofaj, kini mengaktifkan sel B yang dipilih.", facts: () => [] },
  clone: { text: "Pengembangan klon: sel B yang diaktifkan membahagi secara mitosis, berulang kali; semua keturunannya menghasilkan antibodi yang sama.", facts: s => [["pembahagian setakat ini", `${M.cloneGen(s.c)}`], ['cells', `${M.cellsAfter(M.cloneGen(s.c))}`]] },
  plasma: { text: "Sel plasma: penuh dengan RE kasar, ia merembeskan antibodi dalam jumlah besar, kemudian mati selepas beberapa hari atau minggu.", facts: () => [] },
  memoryc: { text: "Sel memori: berumur panjang; pada pendedahan kedua ia terus membahagi, memberi gerak balas yang cepat dan kuat.", facts: () => [] },
  response: { text: "Paras antibodi melawan masa (skala log, ilustrasi). Gerak balas sekunder lebih cepat dan jauh lebih besar.", facts: s => { const d = M.memDay(s.c); return [['day', f(d, 0)], ['antibody', f(M.level(d), 0)]]; } },
  exposures: { text: "Dua pendedahan kepada antigen yang sama: satu jangkitan, atau satu dos vaksin dan satu penggalak.", facts: () => [['first', `day ${M.MEM.p1[0]}`], ['second', `day ${M.MEM.p2[0]}`]] },
  tcell2: { text: "Sel T pembantu yang dijangkiti HIV, yang masuk melalui reseptor CD4nya. DNAnya kini membawa gen virus itu.", facts: () => [] },
  virions: { text: "Zarah HIV baharu bertunas daripada sel yang dijangkiti, masing-masing dibalut sebahagian membrannya.", facts: () => [] },
  cd4curve: { text: "Sel T pembantu per mm³ darah dalam jangkitan HIV yang tidak dirawat (ilustrasi): penurunan pantas, pemulihan separa, kemudian penurunan perlahan.", facts: s => { const y = M.hivYear(s.c); return [['year', f(y, 1)], ['count', `${Math.round(M.cd4(y))} per mm³`]]; } },
  aidsline: { text: `Di bawah ${M.HIV.aids} sel T pembantu per mm³ orang itu menghidap AIDS: jangkitan oportunis menguasai.`, facts: () => [["dicapai selepas (rajah)", `kira-kira ${Math.round(M.AIDS_YEAR)} tahun`]] },
  dish: { text: "Piring yang berisi satu spesies bakteria, kebanyakannya peka terhadap antibiotik.", facts: s => [['now', M.resStep(s.c)]] },
  sensitive: { text: "Bakteria peka: antibiotik membunuhnya.", facts: () => [["pada permulaan", `${M.RES.n - M.RES.resistant}`]] },
  resistantb: { text: "Bakteria rintang: ia terselamat dan, tanpa pesaing, membiak. Populasi seterusnya rintang.", facts: () => [["pada permulaan", `${M.RES.resistant}`]] },
  antibiotic: { text: "Antibiotik meresap keluar daripada cakera ke dalam agar.", facts: () => [] },
  vaccinated: { text: "Orang yang divaksin: imun, jadi tidak dijangkiti dan tidak menularkan penyakit.", facts: s => [["pekan A", town(0)(s)[1][1] + ' infected'], ["pekan B", town(1)(s)[1][1] + ' infected']] },
  susceptible: { text: "Orang yang rentan: tidak imun. Sama ada mereka dihidapi bergantung pada siapa yang berdiri antara mereka dengan sesuatu kes.", facts: () => [] },
  infected: { text: "Orang yang dijangkiti menularkan penyakit kepada jiran yang rentan.", facts: town(0) },
  recovered: { text: "Orang yang pulih: imun selepas itu (dalam model ini).", facts: () => [] },
  epicurve: { text: "Kes baharu sehari dalam model wabak ringkas (hipotesis, tanpa langkah kawalan). Kawasan berlorek ialah kes setakat ini.", facts: s => { const d = M.epiDay(s.c); return [['day', f(d, 0)], ["kes baharu", big(M.epiAt(d))]]; } },
  peak: { text: "Puncak: mulai sini setiap kes menjangkiti kurang daripada seorang lain, kerana begitu ramai sudah imun.", facts: () => [['day', `${M.PEAK_DAY}`], ["kes baharu", big(M.PEAK_CASES)]] },
};
