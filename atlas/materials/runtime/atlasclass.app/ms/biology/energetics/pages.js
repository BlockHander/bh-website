// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "Bab 3", title: "Tenaga sel", sub: "enzim, cahaya dan respirasi",
    body: `
      <p class="lede">Sel ialah sistem yang sangat teratur, dan keteraturan memerlukan tenaga. Setiap benda hidup memerlukan bekalan tenaga yang berterusan, dan memperolehnya melalui tindak balas yang dijalankan oleh enzim.</p>
      <p>Di sebelah kiri, <b>kloroplas</b> menangkap tenaga cahaya dan menyimpannya dalam glukosa, sambil membebaskan O<sub>2</sub>. Di sebelah kanan, <b>mitokondrion</b> memecahkan glukosa dengan O<sub>2</sub> itu, kembali kepada CO<sub>2</sub> dan H<sub>2</sub>O, dan menyimpan tenaga yang dibebaskan dalam <b>ATP</b>, molekul yang dibelanjakan oleh sel.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>Fotosintesis menjalankan persamaan ini secara terbalik, didorong oleh cahaya. Jirim berkitar dalam gelung; tenaga tidak. Tenaga masuk sebagai cahaya dan keluar sebagai haba.</p>
      <p>Bab ini membongkar enzim yang mempercepat setiap langkah, gandingan yang membolehkan ATP membayar untuk kerja, dan dua laluan: fotosintesis dan respirasi sel.</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "Jirim berkitar, tenaga mengalir",
  },
  {
    kicker: '3.1', title: "Enzim", sub: "poket yang berbentuk untuk satu substrat",
    body: `
      <p class="lede"><b>Enzim</b> ialah mangkin, hampir selalu protein, yang mempercepat satu tindak balas tanpa habis digunakan.</p>
      <p>Molekul yang dipengaruhinya ialah <b>substrat</b>nya. Substrat terikat pada <b>tapak aktif</b>, satu poket dalam protein berlipat yang dilapisi rantai sisi asid amino. Agar tindak balas berlaku, <b>bentuk dan cas</b> substrat mesti serasi dengan tapak aktif: rantai sisi bercas positif menarik kawasan substrat yang bercas negatif, kawasan tak berkutub memegang kawasan tak berkutub.</p>
      <p>Itulah sebabnya enzim bersifat <b>spesifik</b>. Dalam rajah, molekul biru berbentuk salah; ia hanyut melepasi dan tiada apa-apa berlaku.</p>
      <p>Apabila substrat terikat, enzim berubah bentuk sedikit dan menutup di sekelilingnya: <b>padanan teraruh</b>. Kompleks enzim–substrat meregangkan ikatan yang akan diputuskan, hasil dibebaskan, dan enzim bebas mengambil substrat lain, tidak berubah.</p>
      <p>Bentuk tapak aktif datang daripada lipatan 3-D protein, jadi apa-apa yang mengubah lipatan mengubah apa yang boleh dilakukan oleh enzim (3.2).</p>
`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "Terikat, padan, bertindak balas, dibebaskan",
  },
  {
    kicker: '3.1', title: "Merendahkan halangan", sub: "tenaga pengaktifan",
    body: `
      <p class="lede">Walaupun tindak balas yang membebaskan tenaga perlu ditolak melepasi satu bukit dahulu. Ketinggian bukit itu ialah <b>tenaga pengaktifan</b>, <i>E</i><sub>a</sub>.</p>
      <p>Rajah memplotkan tenaga bebas <i>G</i> sepanjang tindak balas. Tanpa enzim (dakwat), <i>E</i><sub>a</sub> = ${P.Ea} kJ/mol; sedikit molekul mempunyai tenaga yang cukup untuk melepasinya, jadi tindak balas perlahan. Enzim (merah) memberikan lintasan dengan <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol, dan jauh lebih banyak molekul berjaya melepasinya.</p>
      <table class="data">
        <tr><th></th><th>tanpa enzim</th><th>dengan enzim</th></tr>
        <tr><td>tenaga pengaktifan (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>Δ<i>G</i> tindak balas (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>Bagi halangan ini, pada suhu badan tindak balas bermangkin berjalan kira-kira ${sci(M.SPEEDUP)} kali lebih pantas.</p>
      <p>Apa yang enzim <b>tidak</b> ubah: tenaga bahan tindak balas dan hasil, jadi Δ<i>G</i> sama, dan arah tindak balas. Enzim mempercepat tindak balas yang memang akan berlaku; ia tidak dapat menjadikan tindak balas yang memerlukan tenaga berlaku dengan sendirinya.</p>
`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "Tindak balas yang sama, bukit yang lebih rendah",
  },
  {
    kicker: '3.2', title: "Suhu dan pH", sub: "setiap enzim mempunyai keadaan terbaiknya",
    body: `
      <p class="lede">Enzim berfungsi paling pantas pada suhu dan pH <b>optimum</b>. Jauh daripadanya, kadar menurun.</p>
      <p><b>Suhu.</b> Pemanasan mempercepat molekul, jadi ia berlanggar lebih kerap dan dengan tenaga lebih tinggi: di bawah optimum kadar meningkat, selalunya kira-kira ${M.TEMP.q10}× bagi setiap 10 °C. Di atasnya, haba memutuskan ikatan hidrogen dan interaksi lemah lain yang mengekalkan bentuk protein, tapak aktif kehilangan bentuknya, dan kadar jatuh mendadak. Ini ialah <b>penyahasliaan</b>. Dalam rajah, optimumnya kira-kira ${Math.round(M.T_OPT)} °C, tipikal bagi enzim manusia.</p>
      <p><b>Q<sub>10</sub>.</b> Faktor perubahan kadar bagi setiap 10 °C. Jika tindak balas berjalan pada ${Q.r1} μmol/min pada ${Q.T1} °C dan ${Q.r2} μmol/min pada ${Q.T2} °C:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH.</b> Kepekatan H<sup>+</sup> mengubah cas pada rantai sisi, yang mengubah lipatan protein dan cas dalam tapak aktif. Pepsin berfungsi dalam perut (pH optimum ${M.PH.pepsin}); tripsin dalam usus kecil (pH optimum ${M.PH.trypsin}).</p>
      <p>Penyahasliaan kadangkala boleh balik: jika bentuk kembali apabila keadaan kembali, aktiviti juga kembali.</p>
`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "Kadar melawan suhu dan pH",
  },
  {
    kicker: '3.2', title: "Kepekatan dan perencat", sub: "apa yang memenuhi tapak aktif",
    body: `
      <p class="lede">Dengan lebih banyak substrat, lebih banyak tapak aktif diduduki pada sesuatu masa, maka kadar meningkat, sehingga hampir setiap tapak sibuk dan kadar menjadi mendatar pada <b>V<sub>max</sub></b> (di sini ${M.MM.Vmax} μmol/min).</p>
      <p>Pada ketika itu hanya lebih banyak <b>enzim</b> dapat menjadikannya lebih laju: apabila substrat berlebihan, kadar berkadar terus dengan kepekatan enzim. Hasil yang terkumpul juga memperlahankan tindak balas bersih.</p>
      <p><b>Perencat</b> merendahkan kadar.</p>
      <table class="data">
        <tr><th></th><th>mengikat</th><th>lebih banyak substrat</th></tr>
        <tr><td>kompetitif</td><td>tapak aktif</td><td>mengatasinya: V<sub>max</sub> sama</td></tr>
        <tr><td>bukan kompetitif</td><td>tapak lain (alosterik)</td><td>tidak membantu: V<sub>max</sub> lebih rendah</td></tr>
      </table>
      <p><b>Perencat kompetitif</b> menyerupai substrat dan menduduki tapak aktif; pada [S] tinggi substrat memenangi kebanyakan tapak, maka lengkung biru masih naik menuju ${M.MM.Vmax}. <b>Perencat bukan kompetitif</b> mengikat <b>tapak alosterik</b> dan mengubah bentuk enzim supaya tapak aktif tidak lagi berfungsi; lengkung merah berhenti pada ${M.MM.VmaxNon}, walau berapa banyak substrat ditambah.</p>
      <p>Sel menggunakan ini: hasil akhir sesuatu lintasan sering merencat enzim pertamanya secara alosterik (<b>perencatan suap balik</b>). Banyak enzim juga memerlukan <b>kofaktor</b> (ion logam seperti Mg<sup>2+</sup>) atau <b>koenzim</b> (molekul organik, selalunya daripada vitamin) untuk mengambil bentuk kerjanya.</p>`,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "Kadar melawan [S], dan dua perencat",
  },
  {
    kicker: '3.3', title: "Tenaga sel", sub: "ATP membayar untuk apa yang tidak berlaku sendiri",
    body: `
      <p class="lede">Hidupan itu teratur, dan keteraturan tidak terjaga dengan sendirinya. Sistem hidup memerlukan <b>input tenaga yang berterusan</b>; tenaga itu disalurkan sepanjang lintasan berturutan dan sebahagiannya hilang sebagai haba pada setiap langkah.</p>
      <p>Ini tidak melanggar hukum kedua termodinamik: sel menjadi lebih teratur manakala persekitarannya menjadi lebih tidak teratur, dengan haba dan molekul yang lebih ringkas (CO<sub>2</sub>, H<sub>2</sub>O) dibebaskan. Apabila input tenaga terhenti, keteraturan hilang dan organisma mati.</p>
      <p>Tindak balas dengan Δ<i>G</i> &lt; 0 membebaskan tenaga (<b>eksergonik</b>) dan boleh berlaku dengan sendirinya. Tindak balas dengan Δ<i>G</i> &gt; 0 memerlukan tenaga (<b>endergonik</b>). Sel menjalankan tindak balas endergonik dengan <b>menggandingkannya</b> kepada tindak balas eksergonik, biasanya hidrolisis <b>ATP</b>.</p>
      <p><b>Contoh.</b> Menghasilkan glutamina daripada glutamat dan ammonia:</p>
      <table class="data">
        <tr><th>tindak balas</th><th>Δ<i>G</i> (kJ/mol)</th></tr>
        <tr><td>glutamat + NH<sub>3</sub> → glutamina</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>bergandingan</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>Penggandingan ini bersifat kimia: ATP menyerahkan fosfat terakhirnya kepada glutamat, glutamat terfosforil kurang stabil dan bertindak balas dengan NH<sub>3</sub>, lalu fosfat meninggalkannya. Pasangan ini mempunyai Δ<i>G</i> &lt; 0, maka ia berlaku.</p>`,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "Penggandingan: ATP menggerakkan sintesis glutamina",
  },
  {
    kicker: '3.4', title: "Tindak balas cahaya", sub: "cahaya, rantai elektron dan kecerunan proton",
    body: `
      <p class="lede">Dalam membran tilakoid kloroplas, tenaga cahaya ditukarkan kepada tenaga kimia ATP dan NADPH.</p>
      <p><b>Menangkap cahaya.</b> Klorofil dalam <b>fotosistem II</b> dan <b>fotosistem I</b> menyerap cahaya, yang menguja elektron ke aras tenaga lebih tinggi. Pigmen lain (klorofil <i>b</i>, karotenoid) menyerap panjang gelombang lain dan menyalurkan tenaga itu; kepelbagaian molekul ini meluaskan julat cahaya yang boleh digunakan tumbuhan.</p>
      <p><b>Rantai pengangkutan elektron.</b> Elektron yang teruja meninggalkan PS II dan melalui pembawa ke PS I, yang menguja semula elektron itu, kemudian ke NADP<sup>+</sup>, menghasilkan <b>NADPH</b>. PS II menggantikan elektronnya dengan memecahkan air: 2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>. Dari situlah O<sub>2</sub> datang.</p>
      <p><b>Kemiosmosis.</b> Tenaga elektron mengepam H<sup>+</sup> ke dalam ruang tilakoid, dan pemecahan air menambah lagi di situ. Lumen mencapai kira-kira pH ${M.PH_THY.lumen}, stroma kira-kira pH ${M.PH_THY.stroma}: ${M.PH_FOLD.toLocaleString('en')} kali lebih banyak H<sup>+</sup> di dalam. H<sup>+</sup> hanya boleh mengalir keluar melalui <b>ATP sintase</b>; aliran itu memutarkan rotornya, dan putaran itu menghasilkan ATP daripada ADP dan P<sub>i</sub> di sebelah stroma.</p>
      <p>Fotosintesis mula-mula berevolusi dalam prokariot (sianobakteria), yang O<sub>2</sub>-nya mengubah atmosfera Bumi; kloroplas diturunkan daripada sel sedemikian.</p>`,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "Membran tilakoid",
  },
  {
    kicker: '3.4', title: "Kitaran Calvin", sub: "karbon ditetapkan menjadi gula",
    body: `
      <p class="lede">Dalam stroma, ATP dan NADPH daripada tindak balas cahaya menggerakkan <b>kitar Calvin</b>, yang membina gula daripada CO<sub>2</sub>.</p>
      <p><b>Penambatan.</b> Enzim rubisco melekatkan setiap CO<sub>2</sub> pada penerima 5-karbon (RuBP); hasilnya terbelah menjadi dua molekul 3-karbon.</p>
      <p><b>Penurunan.</b> ATP dan elektron NADPH menukarkannya kepada gula 3-karbon <b>G3P</b>.</p>
      <p><b>Penjanaan semula.</b> Kebanyakan G3P, dengan lebih banyak ATP, disusun semula menjadi penerima, supaya kitar dapat diteruskan. Selebihnya keluar untuk menghasilkan glukosa dan molekul lain.</p>
      <p><b>Pengiraan.</b> Karbon terabadi, maka untuk mengeksport satu G3P 3-karbon, kitar mesti menambat ${Cv.co2} CO<sub>2</sub>:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>setiap G3P</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>setiap glukosa (2 G3P)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>Tindak balas cahaya dan kitar Calvin saling bergantung: kitar memulangkan ADP dan NADP<sup>+</sup> untuk dicas semula oleh membran. Dalam gelap, ATP dan NADPH kehabisan dan kitar berhenti. Nama perantara hanya ada di sini untuk menjejaki karbon; peperiksaan tidak memintanya.</p>`,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "Karbon mengelilingi kitar Calvin",
  },
  {
    kicker: '3.5', title: "Glikolisis dan kitar Krebs", sub: "memecahkan glukosa",
    body: `
      <p class="lede">Respirasi sel membebaskan tenaga dalam glukosa langkah demi langkah. Peringkat awal menanggalkan karbonnya sebagai CO<sub>2</sub> dan memuatkan elektronnya pada pembawa.</p>
      <p><b>Glikolisis</b>, dalam sitosol, membelah glukosa menjadi dua <b>piruvat</b> 3-karbon. Ia melaburkan ${G.atpIn} ATP dan menghasilkan ${G.atpOut}, bersih ${G.atpOut - G.atpIn} ATP, dan memuatkan ${G.nadh} NAD<sup>+</sup> menjadi NADH. Ia tidak memerlukan O<sub>2</sub>.</p>
      <p><b>Pengoksidaan piruvat.</b> Piruvat dibawa ke dalam matriks mitokondria dan ditukarkan kepada <b>asetil-KoA</b>, membebaskan satu CO<sub>2</sub> dan menghasilkan satu NADH.</p>
      <p><b>Kitar Krebs</b>, dalam matriks, mengoksidakan kumpulan asetil menjadi 2 CO<sub>2</sub>, menghasilkan ATP, NADH dan FADH<sub>2</sub>. Ia berputar dua kali bagi setiap glukosa.</p>
      <table class="data">
        <tr><th>setiap glukosa</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>glikolisis</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>pengoksidaan piruvat</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>kitar Krebs</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>jumlah</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>Keenam-enam karbon glukosa keluar sebagai 6 CO<sub>2</sub> dalam persamaan keseluruhan. Hanya ${M.SUBSTRATE_ATP} ATP dihasilkan setakat ini; kebanyakan tenaga berada dalam ${M.NADH_TOTAL + M.FADH2_TOTAL} pembawa yang telah dimuatkan.</p>`,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "Glukosa kepada CO₂, bagi setiap glukosa",
  },
  {
    kicker: '3.5', title: "Fosforilasi oksidatif", sub: "rantai, kecerunan dan ATP sintase",
    body: `
      <p class="lede">NADH dan FADH<sub>2</sub> menyampaikan elektronnya kepada <b>rantai pengangkutan elektron</b> dalam membran dalam mitokondria. Dalam prokariot, rantai itu terletak dalam membran plasma.</p>
      <p>Elektron berpindah dari pembawa ke pembawa, masing-masing memegangnya lebih kuat, dan tenaga yang dibebaskan mengepam H<sup>+</sup> dari matriks ke ruang antara membran. Pada penghujungnya, <b>O<sub>2</sub> ialah penerima elektron akhir</b>: ia menerima elektron dan H<sup>+</sup> lalu menjadi air. Sesetengah prokariot menggunakan penerima akhir lain, seperti sulfat atau nitrat.</p>
      <p>Kecerunan itu menggerakkan H<sup>+</sup> kembali melalui ATP sintase, yang berputar dan menghasilkan ATP: <b>kemiosmosis</b>, seperti dalam kloroplas. Lipatan membran dalam menjadi <b>krista</b> memberi ruang untuk banyak rantai.</p>
      <p><b>Hasil.</b> Kira-kira ${M.RESP.perNADH} ATP bagi setiap NADH dan ${M.RESP.perFADH2} bagi setiap FADH<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>Itu kira-kira ${Math.round(M.EFFICIENCY * 100)}% daripada ${M.GLUCOSE_KJ} kJ/mol glukosa yang disimpan sebagai ATP (${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol); selebihnya ialah haba. Tanpa O<sub>2</sub>, rantai itu tersekat dan berhenti.</p>
      <p><b>Penyahgandingan.</b> Jika H<sup>+</sup> bocor kembali merentasi membran tanpa melalui ATP sintase, pengangkutan elektron berterusan tetapi tenaga kecerunan dibebaskan sebagai haba. Lemak perang melakukannya dengan sengaja, untuk memanaskan endoterm.</p>`,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "Membran dalam mitokondria",
  },
  {
    kicker: '3.5', title: "Penapaian", sub: "ATP tanpa oksigen",
    body: `      <p class="lede">Tanpa O<sub>2</sub>, glikolisis masih boleh menghasilkan ${M.FERM.atp} ATP bagi setiap glukosa, jika ia mempunyai NAD<sup>+</sup>.</p>
      <p>Glikolisis menukarkan NAD<sup>+</sup> kepada NADH. Tanpa O<sub>2</sub> untuk mengosongkan rantai itu, NADH tidak dapat melepaskan muatannya di sana, dan sel akan segera kehabisan NAD<sup>+</sup>. <b>Penapaian</b> menjananya semula: piruvat (atau hasilnya) mengambil elektron NADH.</p>
      <table class="data">
        <tr><th></th><th>piruvat menjadi</th><th>di mana</th></tr>
        <tr><td>penapaian asid laktik</td><td>laktat</td><td>sel otot, sesetengah bakteria</td></tr>
        <tr><td>penapaian alkohol</td><td>etanol + CO<sub>2</sub></td><td>yis, sesetengah bakteria</td></tr>
      </table>
      <p>Penapaian itu sendiri tidak menghasilkan ATP; ia memastikan glikolisis terus berjalan. Dengan O<sub>2</sub>, glukosa yang sama memberikan kira-kira ${M.ATP_TOTAL} ATP, iaitu ${M.AEROBIC_FOLD} kali ganda lebih banyak. Sel yang menapai mesti membakar glukosa jauh lebih pantas untuk ATP yang sama.</p>
      <p>Glikolisis terdapat dalam hampir setiap organisma dan tidak memerlukan O<sub>2</sub> atau organel berbalut membran, bukti bahawa ia berevolusi awal, sebelum O<sub>2</sub> wujud dalam atmosfera.</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "Mengitar semula NAD⁺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["putaran rotor", (s.c / M.SYN.turn).toFixed(1)], ["ATP dihasilkan", `${M.atpMade(s.c)}`], ["ATP bagi setiap putaran", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "Organel fotosintesis dalam tumbuhan dan alga. Di dalam sampulnya yang berdwimembran, timbunan tilakoid menempatkan tindak balas cahaya; bendalir di sekelilingnya, iaitu stroma, menempatkan kitar Calvin.", facts: () => [['makes', "glukosa, O₂"], ['uses', "cahaya, CO₂, H₂O"]] },
  mitochondrion: { text: "Organel respirasi aerob. Kitar Krebs berlaku dalam matriks; rantai pengangkutan elektron dan ATP sintase terletak pada membran dalam yang berlipat.", facts: () => [['makes', "ATP, CO₂, H₂O"], ['uses', "glukosa, O₂"], ["ATP bagi setiap glukosa", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "Cahaya ialah input tenaga. Ia tidak dikitar semula: tenaga itu akhirnya menjadi haba, jadi gelung ini memerlukan cahaya secara berterusan.", facts: () => [] },
  fuel: { text: "Hasil fotosintesis ialah bahan tindak balas respirasi.", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "Hasil respirasi ialah bahan tindak balas fotosintesis. Atom karbon bergerak mengelilingi gelung ini.", facts: () => [] },
  atpOpen: { text: "Respirasi menyimpan sebahagian tenaga glukosa sebagai ATP, yang digunakan sel untuk melakukan kerja: membina molekul, mengepam ion, bergerak.", facts: () => [["disimpan sebagai ATP", `kira-kira ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "Protein yang berlipat menjadi bentuk yang mempunyai poket. Ia tidak habis digunakan: selepas setiap tindak balas, ia mengambil substrat lain.", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["tindak balas dimangkinkan", `${M.turnovers(s.c)}`]] },
  site: { text: "Tapak aktif: poket yang bentuk dan cas rantai sampingnya sepadan dengan substrat. Apabila substrat terikat, poket itu menutup sedikit di sekelilingnya (padanan teraruh).", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "Substrat terikat, tertekan, dan terpecah kepada dua hasil, yang meninggalkan tapak itu.", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "Molekul yang bentuk dan casnya salah tidak dapat terikat, jadi enzim tidak melakukan apa-apa kepadanya. Itulah kespesifikan.", facts: () => [] },
  uncat: { text: "Tanpa enzim, molekul mesti mendaki halangan yang tinggi; hanya sedikit molekul pada satu masa mempunyai tenaga itu, jadi tindak balas perlahan.", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "Dengan enzim, halangan lebih rendah, jadi lebih banyak molekul melepasinya setiap saat. Permulaan dan pengakhiran adalah sama.", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["lebih pantas sebanyak", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "Perubahan tenaga bebas daripada bahan tindak balas kepada hasil. Negatif: tindak balas membebaskan tenaga. Enzim tidak mengubahnya.", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "Di bawah optimum, lebih panas bermakna perlanggaran lebih pantas; di atasnya, enzim ternyahasli dan kadar menjunam.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `${M.rateT(T).toFixed(2)} daripada maksimum`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "Haba memutuskan ikatan lemah yang mengekalkan lipatan protein. Tapak aktif kehilangan bentuknya dan tidak lagi dapat mengikat substrat.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "Enzim pencerna protein dalam perut, tempat pH kira-kira 2.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "Enzim pencerna protein dalam usus kecil, tempat pH kira-kira 8.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "Tanpa perencat, kadar meningkat dengan [S] dan mendatar apabila tapak aktif penuh.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "Perencat bersaing: lebih perlahan pada [S] rendah, tetapi pada [S] tinggi substrat memenangi tapak itu dan kadar menghampiri Vmax yang sama.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "Perencat tak bersaing: sebahagian enzim dilumpuhkan walau berapa pun [S], jadi kadar maksimum lebih rendah.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "Perencat menyerupai substrat dan menduduki tapak aktif. Apabila ia terlepas, substrat boleh masuk: keduanya bersaing.", facts: () => [] },
  nonEnz: { text: "Perencat terikat pada tapak alosterik, jauh dari tapak aktif, dan enzim berubah bentuk. Substrat tidak lagi sesuai.", facts: () => [] },
  atp: { text: "Adenosina trifosfat. Tiga fosfatnya saling menolak; memindahkan yang terakhir kepada molekul lain membebaskan tenaga.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "Glutamat mengambil fosfat ATP; ammonia kemudian menggantikannya, menghasilkan glutamina.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "Dengan sendirinya tindak balas ini memerlukan tenaga (ΔG > 0) dan tidak berlaku.", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "Menghidrolisis ATP membebaskan tenaga (ΔG < 0).", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "Apabila digandingkan, nilai ΔG ditambah. Jumlahnya negatif, jadi tindak balas gandingan itu berlaku.", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "Membran tilakoid: dwilapisan fosfolipid yang tidak dapat dilalui H⁺, kecuali melalui ATP sintase. Itulah yang membolehkan kecerunan terbina.", facts: () => [["pH lumen", `≈ ${M.PH_THY.lumen}`], ["pH stroma", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "Fotosistem II: pigmen menyerap cahaya dan mengujakan elektron, yang meninggalkannya menuju rantai. Ia mengambil semula elektron daripada air, membebaskan O₂ dan H⁺ ke dalam lumen.", facts: () => [['gives', "elektron teruja, O₂, H⁺"]] },
  cyt: { text: "Kompleks sitokrom menyalurkan elektron dari PS II ke arah PS I dan menggunakan tenaganya untuk mengepam H⁺ ke dalam lumen.", facts: () => [] },
  psi: { text: "Fotosistem I menyerap cahaya sekali lagi dan mengujakan semula elektron, cukup untuk menurunkan NADP⁺.", facts: () => [] },
  ndpr: { text: "NADP⁺ reduktase meletakkan dua elektron dan satu H⁺ pada NADP⁺, menghasilkan NADPH di sebelah stroma.", facts: () => [] },
  synthT: { text: "ATP sintase: H⁺ yang mengalir menuruni kecerunannya, dari lumen ke stroma, memutarkan rotor; batang yang berputar menghasilkan ATP di bahagian kepala.", facts: syn },
  eT: { text: "Elektron daripada air: diujakan oleh cahaya di PS II, sepanjang rantai, diujakan semula di PS I, menuju NADP⁺.", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "H⁺ terkumpul dalam lumen, daripada pam sitokrom dan daripada pemecahan air. Ia hanya boleh kembali melalui ATP sintase.", facts: () => [["lebih banyak H⁺ dalam lumen", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "Cahaya diserap oleh klorofil dan pigmen tambahan.", facts: () => [] },
  waterT: { text: "PS II memecahkan air untuk menggantikan elektronnya yang hilang. O₂ yang dibebaskan oleh fotosintesis datang daripada air, bukan daripada CO₂.", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "NADPH, pembawa elektron yang terturun, pergi ke kitar Calvin bersama ATP.", facts: () => [] },
  cycle: { text: "Kitar Calvin dalam stroma. Rangka karbon berputar: penerima 5-karbon mengambil CO₂, menjadi gula 3-karbon, dan dibina semula.", facts: () => [["bagi setiap G3P", `${Cv.co2} CO₂, ${M.CALVIN_ATP} ATP, ${Cv.nadph} NADPH`]] },
  rubisco: { text: "Rubisco menetapkan CO₂: ia melekatkannya pada penerima 5-karbon. Ia mungkin protein paling banyak di Bumi.", facts: () => [] },
  co2in: { text: "CO₂ dari udara, melalui stoma, masuk ke stroma.", facts: () => [["bagi setiap glukosa", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "ATP dan NADPH daripada tindak balas cahaya membayar untuk penurunan dan penjanaan semula.", facts: () => [["ATP bagi setiap glukosa", `${M.PER_GLUCOSE.atp}`], ["NADPH bagi setiap glukosa", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P: gula tiga karbon yang dieksport oleh kitar ini. Dua molekul membentuk satu glukosa; ia juga membina sukrosa, kanji, asid amino dan lipid.", facts: () => [] },
  membK: { text: "Membran mitokondria luar dan dalam. Piruvat diangkut merentasi kedua-duanya ke dalam matriks.", facts: () => [] },
  glycolysis: { text: "Glikolisis memecahkan glukosa (6 C) kepada dua piruvat (masing-masing 3 C) dalam sitosol: 2 ATP masuk, 4 keluar, 2 NADH.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP bersih setakat ini", `${v.atp}`], ["NADH setakat ini", `${v.nadh}`]]; } },
  oxid: { text: "Setiap piruvat kehilangan satu karbon sebagai CO₂, dan kumpulan asetil 2-karbon yang tinggal memasuki kitar Krebs sebagai asetil-KoA.", facts: () => [["bagi setiap glukosa", "2 CO₂, 2 NADH"]] },
  krebs: { text: "Kumpulan asetil bergabung dengan penerima 4-karbon; sepanjang kitar, dua karbon keluar sebagai CO₂ dan penerima dibina semula. Sekali bagi setiap asetil-KoA, dua kali bagi setiap glukosa.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP setakat ini", `${v.atp}`], ["NADH setakat ini", `${v.nadh}`], ["FADH₂ setakat ini", `${v.fadh2}`], ["CO₂ setakat ini", `${v.co2}`]]; } },
  membM: { text: "Membran mitokondria dalam, tidak telap kepada H⁺ kecuali melalui ATP sintase.", facts: () => [] },
  cI: { text: "Kompleks I mengambil dua elektron daripada NADH dan mengepam H⁺ keluar dari matriks.", facts: () => [] },
  cII: { text: "Kompleks II mengambil elektron daripada FADH₂ tetapi tidak mengepam H⁺, sebab itulah FADH₂ menghasilkan kurang ATP daripada NADH.", facts: () => [["ATP bagi setiap FADH₂", `≈ ${M.RESP.perFADH2}`], ["ATP bagi setiap NADH", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "Kompleks III menyalurkan elektron dan mengepam H⁺.", facts: () => [] },
  cIV: { text: "Kompleks IV menyalurkan elektron kepada O₂, yang bersama H⁺ menjadi air, dan mengepam H⁺. Sianida menyekatnya, dan seluruh rantai berhenti.", facts: () => [] },
  synthM: { text: "ATP sintase: H⁺ yang mengalir kembali ke dalam matriks memutarkan rotor, dan bahagian kepala menghasilkan ATP daripada ADP dan Pᵢ.", facts: syn },
  eM: { text: "Elektron daripada NADH (pada kompleks I) dan FADH₂ (pada kompleks II), menuruni rantai ke O₂.", facts: () => [] },
  hM: { text: "H⁺ dipam ke dalam ruang antara membran. Pengaliran balik melalui ATP sintase menghasilkan kebanyakan ATP sel.", facts: () => [] },
  oxygen: { text: "O₂ ialah penerima elektron akhir. Tanpanya elektron tiada tempat untuk pergi, rantai tersekat, dan pengepaman berhenti.", facts: () => [] },
  nadhM: { text: "Pembawa bermuatan daripada glikolisis, pengoksidaan piruvat dan kitar Krebs.", facts: () => [["NADH bagi setiap glukosa", `${M.NADH_TOTAL}`], ["FADH₂ bagi setiap glukosa", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "Membran di atas ialah sebahagian kecil satu krista.", facts: () => [] },
  fermGly: { text: "Glikolisis masih berjalan tanpa O₂, menghasilkan 2 ATP bagi setiap glukosa, selagi NAD⁺ tersedia.", facts: () => [["ATP bagi setiap glukosa", `${M.FERM.atp}`]] },
  fermStation: { text: "Penapaian: piruvat mengambil elektron NADH, menjadi laktat (atau, dalam yis, etanol dan CO₂).", facts: () => [["ATP dihasilkan di sini", '0']] },
  nadLoop: { text: "Molekul NAD⁺ yang sama berputar: dimuatkan dalam glikolisis, dikosongkan dalam penapaian. Tanpa gelung ini glikolisis akan berhenti.", facts: () => [] },
  yieldBars: { text: "ATP bagi setiap glukosa, penapaian berbanding respirasi aerob.", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
