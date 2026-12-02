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
    kicker: "Bab 3", title: "Energetika sel", sub: "enzim, cahaya, dan respirasi",
    body: `
      <p class="lede">Sel adalah sistem yang sangat teratur, dan keteraturan membutuhkan energi. Setiap makhluk hidup memerlukan pasokan energi yang stabil, dan memperolehnya lewat reaksi yang dijalankan enzim.</p>
      <p>Di sebelah kiri, <b>kloroplas</b> menangkap energi cahaya dan menyimpannya dalam glukosa, sambil melepaskan O<sub>2</sub>. Di sebelah kanan, <b>mitokondria</b> menguraikan glukosa dengan O<sub>2</sub> itu, kembali menjadi CO<sub>2</sub> dan H<sub>2</sub>O, dan menyimpan energi yang dilepaskan dalam <b>ATP</b>, molekul yang dibelanjakan sel.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>Fotosintesis menjalankan persamaan ini ke arah sebaliknya, digerakkan oleh cahaya. Materi berputar dalam lingkaran; energi tidak. Energi masuk sebagai cahaya dan keluar sebagai kalor.</p>
      <p>Bab ini membongkar enzim yang mempercepat setiap langkah, penggandengan yang memungkinkan ATP membayar kerja, dan dua lintasan: fotosintesis dan respirasi sel.</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "Materi bersiklus, energi mengalir",
  },
  {
    kicker: '3.1', title: "Enzim", sub: "kantong yang berbentuk untuk satu substrat",
    body: `
      <p class="lede"><b>Enzim</b> adalah katalis, hampir selalu protein, yang mempercepat satu reaksi tanpa habis terpakai.</p>
      <p>Molekul yang diubahnya disebut <b>substrat</b>. Substrat terikat pada <b>sisi aktif</b>, kantong pada protein terlipat yang dilapisi rantai samping asam amino. Agar reaksi terjadi, <b>bentuk dan muatan</b> substrat harus sesuai dengan sisi aktif: rantai samping bermuatan positif menarik bagian substrat yang bermuatan negatif, dan bagian nonpolar menahan bagian nonpolar.</p>
      <p>Itulah sebabnya enzim bersifat <b>spesifik</b>. Pada gambar, molekul biru berbentuk salah; ia melayang lewat dan tidak terjadi apa-apa.</p>
      <p>Ketika substrat terikat, enzim sedikit berubah bentuk dan menutup di sekelilingnya: <b>kecocokan induksi</b>. Kompleks enzim–substrat meregangkan ikatan yang akan diputus, produk dilepaskan, dan enzim bebas menerima substrat lain, tanpa berubah.</p>
      <p>Bentuk sisi aktif berasal dari lipatan 3-D protein, sehingga apa pun yang mengubah lipatan mengubah apa yang dapat dilakukan enzim (3.2).</p>`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "Mengikat, cocok, bereaksi, melepas",
  },
  {
    kicker: '3.1', title: "Menurunkan penghalang", sub: "energi aktivasi",
    body: `
      <p class="lede">Bahkan reaksi yang melepaskan energi harus lebih dulu didorong melewati bukit. Tinggi bukit itu adalah <b>energi aktivasi</b>, <i>E</i><sub>a</sub>.</p>
      <p>Gambar memplot energi bebas <i>G</i> sepanjang reaksi. Tanpa enzim (tinta), <i>E</i><sub>a</sub> = ${P.Ea} kJ/mol; sedikit molekul yang cukup berenergi untuk melewatinya, sehingga reaksi lambat. Enzim (merah) memberi jalur dengan <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol, dan jauh lebih banyak molekul yang berhasil melewatinya.</p>
      <table class="data">
        <tr><th></th><th>tanpa enzim</th><th>dengan enzim</th></tr>
        <tr><td>energi aktivasi (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>Δ<i>G</i> reaksi (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>Untuk penghalang ini, pada suhu tubuh reaksi yang dikatalisis berjalan sekitar ${sci(M.SPEEDUP)} kali lebih cepat.</p>
      <p>Yang <b>tidak</b> diubah enzim: energi reaktan dan produk, sehingga Δ<i>G</i> sama, dan arah berlangsungnya reaksi. Enzim mempercepat reaksi yang memang akan terjadi; ia tidak dapat membuat reaksi yang membutuhkan energi berjalan sendiri.</p>`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "Reaksi yang sama, bukit lebih rendah",
  },
  {
    kicker: '3.2', title: "Suhu dan pH", sub: "setiap enzim punya kondisi terbaik",
    body: `
      <p class="lede">Enzim bekerja paling cepat pada suhu dan pH <b>optimum</b>. Di luar itu, lajunya turun.</p>
      <p><b>Suhu.</b> Pemanasan mempercepat molekul, sehingga bertumbukan lebih sering dan dengan energi lebih besar: di bawah optimum laju naik, sering sekitar ${M.TEMP.q10}× untuk setiap 10 °C. Di atasnya, panas memutus ikatan hidrogen dan interaksi lemah lain yang menjaga bentuk protein, sisi aktif kehilangan bentuknya, dan laju turun tajam. Ini disebut <b>denaturasi</b>. Pada gambar, optimumnya sekitar ${Math.round(M.T_OPT)} °C, khas enzim manusia.</p>
      <p><b>Q<sub>10</sub>.</b> Faktor perubahan laju setiap 10 °C. Jika suatu reaksi berjalan pada ${Q.r1} μmol/menit pada ${Q.T1} °C dan ${Q.r2} μmol/menit pada ${Q.T2} °C:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH.</b> Konsentrasi H<sup>+</sup> mengubah muatan pada rantai samping, yang mengubah lipatan protein dan muatan di sisi aktif. Pepsin bekerja di lambung (pH optimum ${M.PH.pepsin}); tripsin di usus halus (pH optimum ${M.PH.trypsin}).</p>
      <p>Denaturasi kadang dapat pulih: jika bentuknya kembali saat kondisi kembali, aktivitasnya pun kembali.</p>`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "Laju terhadap suhu dan pH",
  },
  {
    kicker: '3.2', title: "Konsentrasi dan inhibitor", sub: "apa yang mengisi sisi aktif",
    body: `
      <p class="lede">Dengan lebih banyak substrat, lebih banyak sisi aktif terisi pada setiap saat, sehingga laju meningkat, sampai hampir semua sisi aktif terpakai dan laju mendatar pada <b>V<sub>maks</sub></b> (di sini ${M.MM.Vmax} μmol/min).</p>
      <p>Pada titik itu, hanya penambahan <b>enzim</b> yang membuat reaksi lebih cepat: dengan substrat berlebih, laju sebanding dengan konsentrasi enzim. Produk yang menumpuk juga memperlambat reaksi bersih.</p>
      <p>Sebuah <b>inhibitor</b> menurunkan laju.</p>
      <table class="data">
        <tr><th></th><th>berikatan pada</th><th>substrat lebih banyak</th></tr>
        <tr><td>kompetitif</td><td>sisi aktif</td><td>mengalahkannya: V<sub>maks</sub> sama</td></tr>
        <tr><td>nonkompetitif</td><td>sisi lain (alosterik)</td><td>tidak membantu: V<sub>maks</sub> lebih rendah</td></tr>
      </table>
      <p>Sebuah <b>inhibitor kompetitif</b> menyerupai substrat dan menempati sisi aktif; pada [S] tinggi substrat memenangi sebagian besar sisi, sehingga kurva biru tetap naik menuju ${M.MM.Vmax}. Sebuah <b>inhibitor nonkompetitif</b> berikatan pada <b>sisi alosterik</b> dan mengubah bentuk enzim sehingga sisi aktif tidak lagi berfungsi; kurva merah mentok pada ${M.MM.VmaxNon}, sebanyak apa pun substrat yang ditambahkan.</p>
      <p>Sel memanfaatkan hal ini: produk akhir suatu lintasan sering menghambat enzim pertamanya secara alosterik (<b>penghambatan umpan balik</b>). Banyak enzim juga memerlukan <b>kofaktor</b> (ion logam seperti Mg<sup>2+</sup>) atau <b>koenzim</b> (molekul organik, sering berasal dari vitamin) agar mencapai bentuk kerjanya.</p>`,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "Laju terhadap [S], dan dua inhibitor",
  },
  {
    kicker: '3.3', title: "Energi sel", sub: "ATP membayar apa yang tidak berjalan sendiri",
    body: `
      <p class="lede">Kehidupan itu teratur, dan keteraturan tidak terjaga dengan sendirinya. Sistem hidup memerlukan <b>masukan energi yang terus-menerus</b>; energi diteruskan dalam lintasan berurutan dan sebagian hilang sebagai kalor pada setiap langkah.</p>
      <p>Ini tidak melanggar hukum kedua termodinamika: sel menjadi lebih teratur sementara lingkungannya menjadi lebih tidak teratur, dengan kalor dan molekul yang lebih sederhana (CO<sub>2</sub>, H<sub>2</sub>O) dilepaskan. Ketika masukan energi berhenti, keteraturan hilang dan organisme mati.</p>
      <p>Reaksi dengan Δ<i>G</i> &lt; 0 melepaskan energi (<b>eksergonik</b>) dan dapat berlangsung sendiri. Reaksi dengan Δ<i>G</i> &gt; 0 membutuhkan energi (<b>endergonik</b>). Sel menjalankan reaksi endergonik dengan <b>mengkopelnya</b> pada reaksi eksergonik, biasanya hidrolisis <b>ATP</b>.</p>
      <p><b>Contoh.</b> Pembentukan glutamin dari glutamat dan amonia:</p>
      <table class="data">
        <tr><th>reaksi</th><th>Δ<i>G</i> (kJ/mol)</th></tr>
        <tr><td>glutamat + NH<sub>3</sub> → glutamin</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>terkopel</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>Kopling ini bersifat kimia: ATP menyerahkan fosfat terakhirnya kepada glutamat, glutamat terfosforilasi menjadi kurang stabil dan bereaksi dengan NH<sub>3</sub>, lalu fosfat terlepas. Pasangan reaksi ini memiliki Δ<i>G</i> &lt; 0, sehingga dapat berlangsung.</p>`,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "Kopling: ATP menggerakkan sintesis glutamin",
  },
  {
    kicker: '3.4', title: "Reaksi terang", sub: "cahaya, rantai elektron, dan gradien proton",
    body: `
      <p class="lede">Pada membran tilakoid kloroplas, energi cahaya diubah menjadi energi kimia ATP dan NADPH.</p>
      <p><b>Menangkap cahaya.</b> Klorofil pada <b>fotosistem II</b> dan <b>fotosistem I</b> menyerap cahaya, yang mengeksitasi elektron ke tingkat energi yang lebih tinggi. Pigmen lain (klorofil <i>b</i>, karotenoid) menyerap panjang gelombang lain dan meneruskan energinya; keragaman molekul ini memperluas rentang cahaya yang dapat dipakai tumbuhan.</p>
      <p><b>Rantai transpor elektron.</b> Elektron tereksitasi meninggalkan PS II dan melewati pembawa menuju PS I, yang mengeksitasinya lagi, lalu menuju NADP<sup>+</sup>, membentuk <b>NADPH</b>. PS II menggantikan elektronnya dengan memecah air: 2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>. Dari situlah O<sub>2</sub> berasal.</p>
      <p><b>Kemiosmosis.</b> Energi elektron memompa H<sup>+</sup> ke ruang tilakoid, dan pemecahan air menambah lebih banyak lagi di sana. Lumen mencapai sekitar pH ${M.PH_THY.lumen}, stroma sekitar pH ${M.PH_THY.stroma}: H<sup>+</sup> di dalam ${M.PH_FOLD.toLocaleString('en')} kali lebih banyak. H<sup>+</sup> hanya bisa mengalir keluar melalui <b>ATP sintase</b>; aliran itu memutar rotornya, dan putaran itu membentuk ATP dari ADP dan P<sub>i</sub> di sisi stroma.</p>
      <p>Fotosintesis pertama kali berevolusi pada prokariota (sianobakteri), yang O<sub>2</sub>-nya mengubah atmosfer Bumi; kloroplas berasal dari sel semacam itu.</p>`,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "Membran tilakoid",
  },
  {
    kicker: '3.4', title: "Siklus Calvin", sub: "karbon yang terikat menjadi gula",
    body: `
      <p class="lede">Di stroma, ATP dan NADPH dari reaksi terang menggerakkan <b>siklus Calvin</b>, yang membangun gula dari CO<sub>2</sub>.</p>
      <p><b>Fiksasi.</b> Enzim rubisco mengikat setiap CO<sub>2</sub> pada akseptor berkarbon 5 (RuBP); produknya terbelah menjadi dua molekul berkarbon 3.</p>
      <p><b>Reduksi.</b> ATP dan elektron dari NADPH mengubahnya menjadi gula berkarbon 3 <b>G3P</b>.</p>
      <p><b>Regenerasi.</b> Sebagian besar G3P, dengan tambahan ATP, disusun ulang menjadi akseptor, sehingga siklus dapat berlanjut. Sisanya keluar untuk membentuk glukosa dan molekul lain.</p>
      <p><b>Penghitungan.</b> Karbon bersifat kekal, jadi untuk mengekspor satu G3P berkarbon 3, siklus harus memfiksasi ${Cv.co2} CO<sub>2</sub>:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>per G3P</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>per glukosa (2 G3P)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>Reaksi terang dan siklus Calvin saling bergantung: siklus mengembalikan ADP dan NADP<sup>+</sup> agar diisi ulang oleh membran. Dalam gelap, ATP dan NADPH habis dan siklus berhenti. Nama-nama zat antara di sini hanya untuk mengikuti jalur karbon; ujian tidak menanyakannya.</p>`,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "Karbon dalam siklus Calvin",
  },
  {
    kicker: '3.5', title: "Glikolisis dan siklus Krebs", sub: "membongkar glukosa",
    body: `
      <p class="lede">Respirasi seluler melepaskan energi dalam glukosa selangkah demi selangkah. Tahap-tahap awal melepaskan karbonnya sebagai CO<sub>2</sub> dan memuat elektronnya ke pembawa.</p>
      <p><b>Glikolisis</b>, di sitosol, membelah glukosa menjadi dua <b>piruvat</b> berkarbon 3. Tahap ini menginvestasikan ${G.atpIn} ATP dan menghasilkan ${G.atpOut}, bersih ${G.atpOut - G.atpIn} ATP, dan memuat ${G.nadh} NAD<sup>+</sup> menjadi NADH. Tahap ini tidak memerlukan O<sub>2</sub>.</p>
      <p><b>Oksidasi piruvat.</b> Piruvat dibawa ke matriks mitokondria dan diubah menjadi <b>asetil-KoA</b>, melepaskan sebuah CO<sub>2</sub> dan membentuk sebuah NADH.</p>
      <p><b>Siklus Krebs</b>, di matriks, mengoksidasi gugus asetil menjadi 2 CO<sub>2</sub>, menghasilkan ATP, NADH, dan FADH<sub>2</sub>. Siklus ini berputar dua kali per glukosa.</p>
      <table class="data">
        <tr><th>per glukosa</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>glikolisis</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>oksidasi piruvat</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>siklus Krebs</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>total</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>Keenam karbon glukosa keluar sebagai 6 CO<sub>2</sub> dalam persamaan keseluruhan. Baru ${M.SUBSTRATE_ATP} ATP yang terbentuk sejauh ini; sebagian besar energi ada pada ${M.NADH_TOTAL + M.FADH2_TOTAL} pembawa yang termuat.</p>`,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "Glukosa menjadi CO₂, per glukosa",
  },
  {
    kicker: '3.5', title: "Fosforilasi oksidatif", sub: "rantai, gradien, dan ATP sintase",
    body: `
      <p class="lede">NADH dan FADH<sub>2</sub> menyerahkan elektronnya ke <b>rantai transpor elektron</b> pada membran dalam mitokondria. Pada prokariota, rantai ini terletak pada membran plasma.</p>
      <p>Elektron berpindah dari pembawa ke pembawa, masing-masing menahannya lebih kuat, dan energi yang dilepaskan memompa H<sup>+</sup> dari matriks ke ruang antarmembran. Pada akhirnya, <b>O<sub>2</sub> adalah penerima elektron terakhir</b>: ia menerima elektron dan H<sup>+</sup> lalu menjadi air. Beberapa prokariota memakai penerima akhir lain, seperti sulfat atau nitrat.</p>
      <p>Gradien itu mendorong H<sup>+</sup> kembali melalui ATP sintase, yang berputar dan membentuk ATP: <b>kemiosmosis</b>, seperti pada kloroplas. Lipatan membran dalam menjadi <b>krista</b> memberi ruang bagi banyak rantai.</p>
      <p><b>Hasilnya.</b> Sekitar ${M.RESP.perNADH} ATP per NADH dan ${M.RESP.perFADH2} per FADH<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>Itu sekitar ${Math.round(M.EFFICIENCY * 100)}% dari ${M.GLUCOSE_KJ} kJ/mol glukosa yang tersimpan sebagai ATP (${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol); sisanya menjadi kalor. Tanpa O<sub>2</sub>, rantai tersumbat dan berhenti.</p>
      <p><b>Pelepasan kopling.</b> Jika H<sup>+</sup> bocor kembali melintasi membran tanpa melewati ATP sintase, transpor elektron tetap berjalan tetapi energi gradien dilepaskan sebagai kalor. Lemak cokelat melakukan ini dengan sengaja, untuk menjaga hewan endoterm tetap hangat.</p>`,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "Membran dalam mitokondria",
  },
  {
    kicker: '3.5', title: "Fermentasi", sub: "ATP tanpa oksigen",
    body: `      <p class="lede">Tanpa O<sub>2</sub>, glikolisis tetap dapat menghasilkan ${M.FERM.atp} ATP per glukosa, asalkan tersedia NAD<sup>+</sup>.</p>
      <p>Glikolisis mengubah NAD<sup>+</sup> menjadi NADH. Tanpa O<sub>2</sub> untuk mengosongkan rantai transpor elektron, NADH tidak dapat melepaskan muatannya di sana, dan sel akan segera kehabisan NAD<sup>+</sup>. <b>Fermentasi</b> membentuknya kembali: piruvat (atau produk turunannya) mengambil elektron dari NADH.</p>
      <table class="data">
        <tr><th></th><th>piruvat menjadi</th><th>tempat</th></tr>
        <tr><td>fermentasi asam laktat</td><td>laktat</td><td>sel otot, beberapa bakteri</td></tr>
        <tr><td>fermentasi alkohol</td><td>etanol + CO<sub>2</sub></td><td>ragi, beberapa bakteri</td></tr>
      </table>
      <p>Fermentasi sendiri tidak menghasilkan ATP; ia menjaga glikolisis tetap berjalan. Dengan O<sub>2</sub>, glukosa yang sama menghasilkan sekitar ${M.ATP_TOTAL} ATP, yaitu ${M.AEROBIC_FOLD} kali lipat. Sel yang berfermentasi harus memecah glukosa jauh lebih cepat untuk mendapat ATP yang sama.</p>
      <p>Glikolisis terdapat pada hampir semua organisme dan tidak memerlukan O<sub>2</sub> maupun organel berselaput membran. Ini bukti bahwa glikolisis berevolusi sejak dini, sebelum ada O<sub>2</sub> di atmosfer.</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "Mendaur ulang NAD⁺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["putaran rotor", (s.c / M.SYN.turn).toFixed(1)], ["ATP yang dibentuk", `${M.atpMade(s.c)}`], ["ATP per putaran", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "Organel fotosintesis pada tumbuhan dan alga. Di dalam selubung dua membrannya, tumpukan tilakoid menjalankan reaksi terang; cairan di sekelilingnya, stroma, menjalankan siklus Calvin.", facts: () => [['makes', "glukosa, O₂"], ['uses', "cahaya, CO₂, H₂O"]] },
  mitochondrion: { text: "Organel respirasi aerob. Siklus Krebs berlangsung di matriks; rantai transpor elektron dan ATP sintase terdapat pada membran dalam yang berlipat.", facts: () => [['makes', "ATP, CO₂, H₂O"], ['uses', "glukosa, O₂"], ["ATP per glukosa", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "Cahaya adalah masukan energi. Cahaya tidak didaur ulang: energinya berakhir sebagai kalor, sehingga siklus ini terus membutuhkan cahaya.", facts: () => [] },
  fuel: { text: "Produk fotosintesis adalah reaktan respirasi.", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "Produk respirasi adalah reaktan fotosintesis. Atom karbon berputar dalam siklus ini.", facts: () => [] },
  atpOpen: { text: "Respirasi menyimpan sebagian energi glukosa sebagai ATP, yang digunakan sel untuk bekerja: membangun molekul, memompa ion, bergerak.", facts: () => [["disimpan sebagai ATP", `sekitar ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "Protein yang terlipat membentuk kantong. Enzim tidak habis terpakai: setelah tiap reaksi, ia mengikat substrat lain.", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["reaksi yang dikatalisis", `${M.turnovers(s.c)}`]] },
  site: { text: "Sisi aktif: kantong yang bentuk dan muatan rantai sampingnya cocok dengan substrat. Saat substrat terikat, kantong menutup sedikit di sekelilingnya (kecocokan induksi).", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "Substrat terikat, tertekan, lalu terpecah menjadi dua produk, yang meninggalkan sisi aktif.", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "Molekul dengan bentuk dan muatan yang salah tidak dapat terikat, sehingga enzim tidak berbuat apa-apa padanya. Itulah spesifisitas.", facts: () => [] },
  uncat: { text: "Tanpa enzim, molekul harus melewati rintangan tinggi; hanya sedikit yang punya energi cukup pada satu waktu, sehingga reaksi lambat.", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "Dengan enzim, rintangan lebih rendah, sehingga jauh lebih banyak molekul melewatinya per detik. Keadaan awal dan akhir sama.", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["lebih cepat sebesar", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "Perubahan energi bebas dari reaktan ke produk. Negatif: reaksi melepaskan energi. Enzim tidak mengubahnya.", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "Di bawah optimum, suhu lebih hangat berarti tumbukan lebih cepat; di atasnya, enzim mengalami denaturasi dan lajunya anjlok.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `${M.rateT(T).toFixed(2)} dari maksimum`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "Kalor memutus ikatan lemah yang menjaga lipatan protein. Sisi aktif kehilangan bentuknya dan tidak lagi dapat mengikat substrat.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "Enzim pencerna protein di lambung, tempat pH sekitar 2.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "Enzim pencerna protein di usus halus, tempat pH sekitar 8.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "Tanpa inhibitor, laju naik seiring [S] lalu mendatar saat sisi aktif terisi penuh.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "Inhibitor kompetitif: lebih lambat pada [S] rendah, tetapi pada [S] tinggi substrat memenangi sisi aktif dan laju mendekati Vmax yang sama.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "Inhibitor nonkompetitif: sebagian enzim dinonaktifkan berapa pun [S], sehingga puncaknya lebih rendah.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "Inhibitor menyerupai substrat dan menempati sisi aktif. Saat ia lepas, substrat dapat masuk: keduanya bersaing.", facts: () => [] },
  nonEnz: { text: "Inhibitor terikat pada sisi alosterik, jauh dari sisi aktif, dan enzim berubah bentuk. Substrat tidak lagi cocok.", facts: () => [] },
  atp: { text: "Adenosin trifosfat. Tiga gugus fosfatnya saling tolak; memindahkan gugus terakhir ke molekul lain melepaskan energi.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "Glutamat menerima fosfat dari ATP; amonia kemudian menggantikannya, menghasilkan glutamin.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "Sendirian, reaksi ini membutuhkan energi (ΔG > 0) dan tidak berjalan.", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "Hidrolisis ATP melepaskan energi (ΔG < 0).", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "Saat digabungkan, nilai ΔG dijumlahkan. Jumlahnya negatif, sehingga reaksi gabungan berjalan.", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "Membran tilakoid: lapisan ganda fosfolipid yang tidak dapat dilewati H⁺, kecuali melalui ATP sintase. Itulah yang memungkinkan gradien terbentuk.", facts: () => [["pH lumen", `≈ ${M.PH_THY.lumen}`], ["pH stroma", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "Fotosistem II: pigmen menyerap cahaya dan mengeksitasi elektron, yang meninggalkannya menuju rantai. Fotosistem ini mengambil kembali elektron dari air, melepaskan O₂ dan H⁺ ke lumen.", facts: () => [['gives', "elektron tereksitasi, O₂, H⁺"]] },
  cyt: { text: "Kompleks sitokrom meneruskan elektron dari PS II menuju PS I dan menggunakan energinya untuk memompa H⁺ ke lumen.", facts: () => [] },
  psi: { text: "Fotosistem I menyerap cahaya lagi dan mengeksitasi ulang elektron, cukup untuk mereduksi NADP⁺.", facts: () => [] },
  ndpr: { text: "NADP⁺ reduktase menambahkan dua elektron dan satu H⁺ pada NADP⁺, membentuk NADPH di sisi stroma.", facts: () => [] },
  synthT: { text: "ATP sintase: H⁺ yang mengalir menuruni gradiennya, dari lumen ke stroma, memutar rotor; tangkai yang berputar membuat ATP di kepala.", facts: syn },
  eT: { text: "Elektron dari air: dieksitasi cahaya di PS II, menyusuri rantai, dieksitasi lagi di PS I, menuju NADP⁺.", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "H⁺ menumpuk di lumen, dari pompa sitokrom dan dari pemecahan air. Mereka hanya dapat kembali melalui ATP sintase.", facts: () => [["lebih banyak H⁺ di lumen", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "Cahaya diserap oleh klorofil dan pigmen aksesori.", facts: () => [] },
  waterT: { text: "PS II memecah air untuk menggantikan elektronnya yang hilang. O₂ yang dilepaskan fotosintesis berasal dari air, bukan dari CO₂.", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "NADPH, pembawa elektron tereduksi, menuju siklus Calvin bersama ATP.", facts: () => [] },
  cycle: { text: "Siklus Calvin di stroma. Kerangka karbon berputar: akseptor 5-karbon mengikat CO₂, menjadi gula 3-karbon, lalu dibangun kembali.", facts: () => [["per G3P", `${Cv.co2} CO₂, ${M.CALVIN_ATP} ATP, ${Cv.nadph} NADPH`]] },
  rubisco: { text: "Rubisco memfiksasi CO₂: ia melekatkannya pada akseptor 5-karbon. Rubisco mungkin protein paling melimpah di Bumi.", facts: () => [] },
  co2in: { text: "CO₂ dari udara, melalui stomata, masuk ke stroma.", facts: () => [["per glukosa", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "ATP dan NADPH dari reaksi terang membiayai reduksi dan regenerasi.", facts: () => [["ATP per glukosa", `${M.PER_GLUCOSE.atp}`], ["NADPH per glukosa", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P: gula tiga karbon yang dikeluarkan siklus. Dua G3P membentuk satu glukosa; G3P juga membangun sukrosa, pati, asam amino, dan lipid.", facts: () => [] },
  membK: { text: "Membran luar dan dalam mitokondria. Piruvat diangkut melewati keduanya ke dalam matriks.", facts: () => [] },
  glycolysis: { text: "Glikolisis memecah glukosa (6 C) menjadi dua piruvat (masing-masing 3 C) di sitosol: 2 ATP masuk, 4 keluar, 2 NADH.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP bersih sejauh ini", `${v.atp}`], ["NADH sejauh ini", `${v.nadh}`]]; } },
  oxid: { text: "Tiap piruvat kehilangan satu karbon sebagai CO₂, dan gugus asetil 2-karbon yang tersisa masuk ke siklus Krebs sebagai asetil-KoA.", facts: () => [["per glukosa", "2 CO₂, 2 NADH"]] },
  krebs: { text: "Gugus asetil bergabung dengan akseptor 4-karbon; dalam satu putaran, dua karbon keluar sebagai CO₂ dan akseptor dibangun kembali. Sekali per asetil-KoA, dua kali per glukosa.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP sejauh ini", `${v.atp}`], ["NADH sejauh ini", `${v.nadh}`], ["FADH₂ sejauh ini", `${v.fadh2}`], ["CO₂ sejauh ini", `${v.co2}`]]; } },
  membM: { text: "Membran dalam mitokondria, tidak dapat ditembus H⁺ kecuali melalui ATP sintase.", facts: () => [] },
  cI: { text: "Kompleks I mengambil dua elektron dari NADH dan memompa H⁺ keluar dari matriks.", facts: () => [] },
  cII: { text: "Kompleks II mengambil elektron dari FADH₂ tetapi tidak memompa H⁺, itulah sebabnya FADH₂ menghasilkan lebih sedikit ATP daripada NADH.", facts: () => [["ATP per FADH₂", `≈ ${M.RESP.perFADH2}`], ["ATP per NADH", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "Kompleks III meneruskan elektron dan memompa H⁺.", facts: () => [] },
  cIV: { text: "Kompleks IV menyerahkan elektron kepada O₂, yang bersama H⁺ menjadi air, dan memompa H⁺. Sianida menghambatnya, dan seluruh rantai berhenti.", facts: () => [] },
  synthM: { text: "ATP sintase: H⁺ yang mengalir kembali ke matriks memutar rotor, dan kepalanya membuat ATP dari ADP dan Pᵢ.", facts: syn },
  eM: { text: "Elektron dari NADH (di kompleks I) dan FADH₂ (di kompleks II), menyusuri rantai menuju O₂.", facts: () => [] },
  hM: { text: "H⁺ dipompa ke ruang antarmembran. Kembalinya H⁺ melalui ATP sintase menghasilkan sebagian besar ATP sel.", facts: () => [] },
  oxygen: { text: "O₂ adalah penerima elektron terakhir. Tanpanya elektron tidak punya tujuan, rantai tersumbat, dan pemompaan berhenti.", facts: () => [] },
  nadhM: { text: "Pembawa yang terisi dari glikolisis, oksidasi piruvat, dan siklus Krebs.", facts: () => [["NADH per glukosa", `${M.NADH_TOTAL}`], ["FADH₂ per glukosa", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "Membran di atas adalah sepotong kecil dari satu krista.", facts: () => [] },
  fermGly: { text: "Glikolisis tetap berjalan tanpa O₂, menghasilkan 2 ATP per glukosa, selama NAD⁺ tersedia.", facts: () => [["ATP per glukosa", `${M.FERM.atp}`]] },
  fermStation: { text: "Fermentasi: piruvat mengambil elektron dari NADH, menjadi laktat (atau, pada ragi, etanol dan CO₂).", facts: () => [["ATP dibentuk di sini", '0']] },
  nadLoop: { text: "Molekul NAD⁺ yang sama berputar: terisi dalam glikolisis, dikosongkan dalam fermentasi. Tanpa putaran ini glikolisis akan berhenti.", facts: () => [] },
  yieldBars: { text: "ATP per glukosa, fermentasi dibandingkan dengan respirasi aerob.", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
