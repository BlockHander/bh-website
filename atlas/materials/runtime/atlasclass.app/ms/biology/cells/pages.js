// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const num = x => +x.toFixed(4);
const pct = x => `${Math.round(x * 100)}%`;
const { R, TK } = M;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Struktur dan fungsi sel", sub: "petak dan membran",
    body: `
      <p class="lede">Setiap benda hidup terdiri daripada sel, dan setiap sel ialah kantung air dan bahan kimia yang diasingkan daripada dunia luar oleh membran.</p>
      <p>Rajah ini ialah sel haiwan yang dibelah. Di dalam <b>membran plasma</b>nya terdapat <b>sitoplasma</b>, dan dalam sel eukariot seperti ini, <b>organel</b>: petak dengan membran tersendiri, masing-masing dengan tugasnya.</p>
      <p>Vesikel biru membawa protein yang baru dibuat dari retikulum endoplasma ke Golgi dan seterusnya ke membran, tempat ia keluar daripada sel.</p>
      <p>Bab ini menamakan organel dan tugasnya, menerangkan sebab sel kekal kecil, kemudian mengikuti membran: terdiri daripada apa, apa yang merentasinya dan bagaimana, bagaimana air bergerak, dan dari mana organel itu sendiri berasal.</p>`,
    cam: { target: [ST.cell + 0.2, 0, 0], az: 20, el: 14, dist: 36 }, lit: 'vesicles', look: {}, scene: 'cell',
    fig: "Sel haiwan, dipotong",
  },
  {
    kicker: '2.1', title: "Bahagian-bahagian sel", sub: "ribosom dan sistem endomembran",
    body: `
      <p class="lede">Organel membahagikan kerja sel eukariot. Prokariot, iaitu bakteria dan arkea, tidak mempunyai nukleus dan organel terikat membran, tetapi setiap sel mempunyai membran plasma, sitoplasma, DNA dan ribosom.</p>
      <p><b>Ribosom</b> membuat protein. Setiap satu terdiri daripada rRNA dan protein, tanpa membran. Ribosom terdapat dalam semua bentuk hidupan, tanda nenek moyang sepunya. <b>Ribosom bebas</b> membuat protein untuk sitosol; ribosom yang terikat pada ER membuat protein untuk membran, untuk organel dan untuk dieksport.</p>
      <p><b>Sistem endomembran</b> ialah satu set membran yang dihubungkan oleh vesikel: sampul nukleus, ER, Golgi, lisosom, vakuol dan membran plasma.</p>
      <table class="data">
        <tr><th>organel</th><th>tugas</th></tr>
        <tr><td>nukleus</td><td>menyimpan DNA; membran berganda, iaitu sampul nukleus</td></tr>
        <tr><td>ER kasar</td><td>membran dengan ribosom terikat: sintesis, pelipatan dan pengangkutan protein</td></tr>
        <tr><td>ER licin</td><td>tiada ribosom: sintesis lipid, penyahtoksikan</td></tr>
        <tr><td>kompleks Golgi</td><td>mengubah suai protein secara kimia (contohnya menambah karbohidrat), menyusun dan membungkusnya</td></tr>
      </table>
      <p>Jadi protein untuk eksport bergerak ${M.ROUTE.join(' → ')}, dibawa di antaranya dalam vesikel.</p>
      <table class="data">
        <tr><th></th><th>saiz lazim</th><th></th></tr>
        ${M.SIZES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.cell + 0.5, 0.2, 0], az: 24, el: 12, dist: 27 }, lit: 'golgi', look: {}, scene: 'cell',
    fig: "Laluan endomembran",
  },
  {
    kicker: '2.1', title: "Mitokondrion, kloroplas, lisosom dan vakuol", sub: "tenaga, penyimpanan dan kitar semula",
    body: `
      <p class="lede">Sel tumbuhan mempunyai semua organel sel haiwan kecuali lisosom (kebanyakannya), dan menambah kloroplas, vakuol pusat yang besar dan dinding sel.</p>
      <p><b>Mitokondrion</b> mempunyai membran berganda: membran luar yang licin dan membran dalam yang berlipat, yang lipatannya ialah <b>krista</b>. Ia menghasilkan kebanyakan ATP sel melalui respirasi sel (bab 3).</p>
      <p><b>Kloroplas</b>, dalam tumbuhan dan alga, juga mempunyai membran berganda. Di dalamnya terdapat timbunan kantung membran, iaitu <b>tilakoid</b>, dalam bendalir yang dipanggil <b>stroma</b>. Ia menangkap tenaga cahaya dalam fotosintesis.</p>
      <p><b>Lisosom</b> ialah kantung membran yang mengandungi enzim hidrolitik. Ia mencerna apa yang diambil sel, mengitar semula bahagian yang usang, dan terlibat dalam <b>apoptosis</b>, kematian sel terancang.</p>
      <p><b>Vakuol</b> menyimpan dan membebaskan air, ion, makromolekul dan bahan buangan.</p>
      <table class="data">
        <tr><th></th><th>sel tumbuhan</th><th>sel haiwan</th></tr>
        <tr><td>bilangan</td><td>biasanya satu, di tengah</td><td>beberapa, kecil</td></tr>
        <tr><td>saiz</td><td>besar: selalunya kebanyakan sel</td><td>kecil</td></tr>
        <tr><td>tugas utama</td><td>menyimpan air: tekanannya menjadikan sel tegang (turgor)</td><td>penyimpanan, pengangkutan, pencernaan</td></tr>
      </table>
      <p>Dalam rajah, vakuol memenuhi ${pct(M.VAC_SHARE)} sel, dan kloroplas serta mitokondrion bergerak mengelilinginya bersama sitoplasma yang bergerak: <b>aliran sitoplasma</b>.</p>`,
    cam: { target: [ST.plant, 0, 0], az: 14, el: 12, dist: 31 }, lit: 'vacuole', look: {}, scene: 'plant',
    fig: "Sel tumbuhan",
  },
  {
    kicker: '2.2', title: "Mengapa sel kecil", sub: "nisbah luas permukaan kepada isi padu",
    body: `
      <p class="lede">Sel bertukar makanan, oksigen, bahan buangan dan haba melalui permukaannya, tetapi keperluannya meningkat dengan isi padunya. Apabila sel membesar, isi padu mengatasi luas permukaan.</p>
      <p>Bagi kubus bersisi <i>s</i>:</p>
      <div class="eq">${tex(String.raw`\frac{SA}{V} = \frac{6s^2}{s^3} = \frac{6}{s}`)}</div>
      <table class="data">
        <tr><th>sisi (µm)</th>${M.SIZE.sides.map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>permukaan (µm²)</th>${M.SIZE.sides.map(s => `<td>${M.sa(s)}</td>`).join('')}</tr>
        <tr><th>isi padu (µm³)</th>${M.SIZE.sides.map(s => `<td>${M.vol(s)}</td>`).join('')}</tr>
        <tr><th>LP:I (µm⁻¹)</th>${M.SIZE.sides.map(s => `<td>${num(M.ratio(s))}</td>`).join('')}</tr>
      </table>
      <p>Menggandakan sisi mendarabkan luas permukaan dengan 4 tetapi isi padu dengan 8, jadi nisbahnya menjadi separuh.</p>
      <p><b>Sfera.</b> ${tex.inline(String.raw`SA/V = 4\pi r^2 / \tfrac43\pi r^3 = 3/r`)}. Sel berjejari ${M.SPH.r1} µm mempunyai LP:I = ${num(M.sphRatio(M.SPH.r1))} µm⁻¹; pada ${M.SPH.r2} µm, ${num(M.sphRatio(M.SPH.r2))} µm⁻¹, separuh luas permukaan bagi setiap unit isi padu.</p>
      <p>Potong kubus bersisi ${M.SPLIT.big} kepada ${M.SPLIT_N} kubus bersisi ${M.SPLIT.small}: isi padu yang sama, ${M.SPLIT_GAIN} kali ganda luas permukaan. Sel membahagi, memipih, atau melipat membrannya (mikrovilus, bulu akar) untuk mengekalkan nisbah yang tinggi; organisma besar membina permukaan pertukaran seperti alveolus dan vilus.</p>
      <p>Nisbah ini juga menentukan kehilangan haba. Haiwan kecil mempunyai lebih banyak permukaan bagi setiap gram, kehilangan haba lebih cepat, dan oleh itu mempunyai kadar metabolisme setiap gram yang lebih tinggi daripada haiwan besar.</p>`,
    cam: { target: [ST.size - 0.8, 0.4, 0], az: -6, el: 8, dist: 31 }, lit: 'ratio', look: {}, scene: 'size',
    fig: "Luas permukaan berbanding isi padu",
  },
  {
    kicker: '2.3', title: "Mozek bendalir", sub: "lapisan lipid dengan protein terapung di dalamnya",
    body: `
      <p class="lede">Membran plasma ialah <b>dwilapisan fosfolipid</b> dengan protein tertanam di dalamnya dan karbohidrat melekat pada permukaan luarnya.</p>
      <p>Fosfolipid bersifat <b>amfipatik</b>: kepala fosfat yang hidrofilik dan dua ekor asid lemak yang hidrofobik. Dalam air, fosfolipid membentuk dua lapisan, dengan kepala menghadap air di setiap sisi dan ekor tersembunyi di tengah.</p>
      <p>Protein membran juga mengikut peraturan yang sama. <b>Protein integral</b> merentangi dwilapisan: asid amino tak berkutub (hidrofobik) menghadap ekor lipid, manakala asid amino berkutub dan bercas (hidrofilik) menghadap air. <b>Protein periferi</b> melekat secara longgar pada permukaan.</p>
      <p>Membran bersifat <b>bendalir</b>: lipid dan kebanyakan protein bergerak ke sisi, seperti yang ditunjukkan oleh rajah. Lipid jarang beralih dari satu lapisan ke lapisan lain. Protein yang bertaburan dalam lipid membentuk <b>mozek</b>.</p>
      <p><b>Kolesterol</b>, antara lipid dalam sel haiwan vertebrata, mengawal kebendalirian: ia menstabilkan membran apabila panas dan menghalangnya daripada memadat apabila sejuk.</p>
      <p><b>Glikoprotein</b> dan <b>glikolipid</b> membawa rantai karbohidrat pendek pada permukaan luar, yang digunakan dalam pengecaman sel.</p>`,
    cam: { target: [ST.fluid, 0, 0], az: 18, el: 30, dist: 30 }, lit: 'proteins', look: {}, scene: 'fluid',
    fig: "Mozek bendalir",
  },
  {
    kicker: '2.4', title: "Kebolehtelapan memilih", sub: "teras hidrofobik yang menentukan",
    body: `
      <p class="lede">Membran membenarkan sesetengah bahan melaluinya dan menghalang yang lain. Penghalangnya ialah bahagian tengah dwilapisan yang hidrofobik.</p>
      <table class="data">
        <tr><th>molekul</th><th>jenis</th><th>merentasi dwilapisan</th></tr>
        ${M.PERM.map(p => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.crosses}</td></tr>`).join('')}
      </table>
      <p>Molekul kecil tak berkutub (O<sub>2</sub>, CO<sub>2</sub>, N<sub>2</sub>) larut dalam ekor dan melaluinya terus. Air cukup kecil untuk menyelinap melaluinya, tetapi kebanyakannya melalui saluran protein. Molekul berkutub yang besar dan ion, yang dikelilingi lapisan air, tidak dapat memasuki teras tak berkutub: mereka memerlukan <b>protein pengangkutan</b>.</p>
      <p>Oleh itu, sel mengawal apa yang melintas melalui protein yang diletakkan dalam membrannya, dan dapat mengekalkan bahagian dalamnya berbeza daripada bahagian luar.</p>
      <p><b>Dinding sel.</b> Tumbuhan, kulat dan kebanyakan prokariot mempunyai dinding di luar membran plasma: selulosa pada tumbuhan, kitin pada kulat, peptidoglikan pada bakteria. Dinding memberi bentuk dan sokongan, menjadi penghalang tambahan kepada sesetengah bahan, dan menahan tekanan air yang masuk supaya sel tidak pecah (lisis osmosis).</p>`,
    cam: { target: [ST.perm, 0.3, 0], az: 0, el: 6, dist: 31 }, lit: 'nonpolar', look: {}, scene: 'perm',
    fig: "Apa yang boleh merentasi dwilapisan kosong",
  },
  {
    kicker: '2.5', title: "Bergerak merentasi membran", sub: "pasif, aktif dan secara pukal",
    body: `
      <p class="lede">Sesuatu bahan merentasi membran sama ada menuruni kecerunan kepekatannya, secara percuma, atau menaikinya, dengan kos tenaga.</p>
      <p><b>Pengangkutan pasif</b> ialah pergerakan bersih molekul dari kepekatan tinggi ke rendah, tanpa input tenaga metabolik. Molekul melintas ke kedua-dua arah (merah, kiri), tetapi lebih banyak melintas dari sisi yang sesak, jadi aliran bersih menuruni kecerunan sehingga kepekatan menjadi sama. Resapan melalui dwilapisan, dan resapan berbantu melalui protein (2.6), adalah pasif.</p>
      <p><b>Pengangkutan aktif</b> menggerakkan molekul dari kepekatan rendah ke tinggi. Ia memerlukan tenaga yang dibekalkan secara langsung, biasanya daripada ATP, dan protein pengangkutan: pam (biru, tengah). Pam natrium–kalium (2.8) ialah contoh yang perlu diketahui.</p>
      <p>Kebolehtelapan memilih ditambah pengangkutan aktif ialah cara sel membina dan mengekalkan <b>kecerunan kepekatan</b> merentasi membrannya.</p>
      <p>Molekul dan zarah besar bergerak secara pukal, dalam vesikel, dan itu juga memerlukan tenaga. Dalam <b>eksositosis</b>, vesikel bercantum dengan membran plasma dan melepaskan kandungannya ke luar: cara sel merembeskan protein seperti hormon. Dalam <b>endositosis</b>, membran melipat ke dalam mengelilingi bahan dan tercubit menjadi vesikel: <b>fagositosis</b> (zarah, keseluruhan sel), <b>pinositosis</b> (cecair), <b>endositosis berperantarakan reseptor</b> (molekul tertentu yang terikat pada reseptor).</p>`,
    cam: { target: [ST.trans + 0.3, 0, 0], az: 0, el: 6, dist: 41 }, lit: 'diffuse', look: {}, scene: 'trans',
    fig: "Menuruni, menaiki dan secara pukal",
  },
  {
    kicker: '2.6', title: "Resapan berbantu", sub: "menuruni kecerunan, melalui protein",
    body: `
      <p class="lede">Ion dan molekul berkutub yang besar memerlukan protein membran untuk melintas. Apabila mereka bergerak menuruni kecerunan melalui protein itu, ia ialah <b>resapan berbantu</b>: pasif, tanpa ATP.</p>
      <p><b>Protein saluran</b> membentuk liang. Ion bercas, termasuk Na<sup>+</sup> dan K<sup>+</sup>, memerlukan saluran untuk melintas. Banyak saluran hanya melalukan satu jenis ion: dalam rajah, saluran K<sup>+</sup> membenarkan K<sup>+</sup> (biru) keluar, menuruni kecerunannya, tetapi tidak Na<sup>+</sup> (merah). Banyak saluran bersifat <b>berpintu</b>, hanya terbuka sebagai tindak balas kepada isyarat.</p>
      <p><b>Akuaporin</b> ialah saluran untuk air. Air dalam jumlah besar melintasi membran melaluinya, satu demi satu, secara osmosis.</p>
      <p><b>Protein pembawa</b> mengikat molekul seperti glukosa di satu sisi, berubah bentuk, dan melepaskannya di sisi lain. Pergerakan menuruni kecerunan dengan cara ini masih pasif.</p>
      <p>Oleh sebab ion membawa cas, pergerakannya melalui saluran boleh menyebabkan satu sisi membran lebih positif daripada sisi lain: membran menjadi <b>terkutub</b>.</p>`,
    cam: { target: [ST.facil, 0.1, 0], az: 0, el: 7, dist: 30 }, lit: 'channel', look: {}, scene: 'facil',
    fig: "Saluran K⁺ dan akuaporin",
  },
  {
    kicker: '2.7', title: "Tonisiti dan keupayaan air", sub: "arah pergerakan air",
    body: `
      <p class="lede"><b>Osmosis</b> ialah resapan air merentasi membran separa telap. Air bergerak ke arah sisi yang mempunyai lebih banyak zat terlarut.</p>
      <p>Berbanding dengan sel, suatu larutan ialah <b>hipotonik</b> (kurang zat terlarut: air bergerak masuk), <b>isotonik</b> (sama: tiada pergerakan bersih) atau <b>hipertonik</b> (lebih zat terlarut: air bergerak keluar). Dalam rajah, rendaman berubah dari ${M.TON.lo} M kepada ${M.TON.hi} M di sekitar ${M.TON.C0} M milik sel.</p>
      <p><b>Keupayaan air</b>, Ψ, menyatakan hal ini dalam nombor. Air bergerak dari Ψ yang lebih tinggi ke Ψ yang lebih rendah.</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p, \qquad \Psi_s = -iCRT`)}</div>
      <p><i>i</i> ialah pemalar pengionan (1 untuk sukrosa, 2 untuk NaCl), <i>C</i> kepekatan molar, <i>R</i> = ${R} L·bar/(mol·K), <i>T</i> dalam kelvin. Air tulen dalam bikar terbuka mempunyai Ψ = 0; zat terlarut menjadikan Ψ<sub>s</sub> negatif; tekanan Ψ<sub>p</sub> menaikkan Ψ.</p>
      <p><b>Contoh.</b> Larutan sukrosa ${M.BATH.C} M, terdedah kepada udara, pada ${TK - 273} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Psi_s &= -(${M.BATH.i})(${M.BATH.C})(${R})(${TK}) \\ &= ${t(M.BATH_PSI)}\ \text{bar} = \Psi\end{aligned}`)}</div>
      <p>Sel tumbuhan dengan Ψ<sub>s</sub> = ${f(M.PCELL.psiS, 1)} bar dan Ψ<sub>p</sub> = +${f(M.PCELL.psiP, 1)} bar mempunyai Ψ = ${f(M.PCELL_PSI, 1)} bar. Apabila diletakkan dalam larutan ini, ia kehilangan air: ${f(M.PCELL_PSI, 1)} lebih tinggi daripada ${f(M.BATH_PSI)}.</p>
      <p>Sel haiwan tidak mempunyai dinding: dalam larutan hipotonik ia membengkak dan boleh pecah; dalam larutan hipertonik ia mengecut. Sel tumbuhan dalam larutan hipotonik menekan membrannya pada dinding dan menjadi <b>turgid</b>, keadaan sihatnya; dalam larutan hipertonik, sitoplasma tertarik menjauhi dinding: <b>plasmolisis</b>.</p>
      <p><b>Osmopengawalaturan</b> mengekalkan keseimbangan air dan zat terlarut: protista air tawar mengepam air keluar dengan vakuol berkontraksi; haiwan mengawal zat terlarut dalam darahnya.</p>`,
    cam: { target: [ST.tonic, 0.2, 0], az: 8, el: 12, dist: 33 }, lit: 'acell', look: {}, scene: 'tonic',
    fig: "Sel dalam larutan yang berubah",
  },
  {
    kicker: '2.8', title: "Pam natrium–kalium", sub: "pengangkutan aktif, satu ATP pada satu masa",
    body: `
      <p class="lede">ATPase Na<sup>+</sup>/K<sup>+</sup> menggerakkan ${M.PUMP.na} Na<sup>+</sup> keluar dari sel dan ${M.PUMP.k} K<sup>+</sup> masuk bagi setiap ATP yang digunakannya, kedua-duanya melawan kecerunan masing-masing.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.PUMP_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Tenaga disalurkan ke dalam bentuk pam: ATP memindahkan fosfat terakhirnya kepada pam, yang berubah bentuk dan terbuka ke luar; apabila fosfat meninggalkannya, pam kembali kepada bentuk asal.</p>
      <table class="data">
        <tr><th>lazim</th><th>luar</th><th>dalam</th></tr>
        <tr><td>Na<sup>+</sup> (mM)</td><td>${M.PUMP.naOut}</td><td>${M.PUMP.naIn}</td></tr>
        <tr><td>K<sup>+</sup> (mM)</td><td>${M.PUMP.kOut}</td><td>${M.PUMP.kIn}</td></tr>
      </table>
      <p>Setiap kitaran memindahkan ${M.NET_CHARGE} cas positif lebih banyak keluar berbanding masuk. Dengan K<sup>+</sup> bocor keluar melalui saluran, ini mengekalkan bahagian dalam sel negatif: <b>keupayaan membran</b>, kira-kira ${M.PUMP.rest} mV dalam neuron yang berehat.</p>
      <p>Tanpa ATP, pam berhenti dan kecerunan menyusut melalui resapan.</p>`,
    cam: { target: [ST.pump, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "Pam Na⁺/K⁺",
  },
  {
    kicker: '2.9', title: "Petak", sub: "membran mengasingkan tindak balas",
    body: `
      <p class="lede">Membran dalaman membahagikan sel eukariot kepada petak, masing-masing dengan keadaan dan enzimnya sendiri.</p>
      <p><b>Kurang tindak balas bersaing.</b> Lisosom menyimpan enzim hidrolitiknya, yang boleh mencernakan sel, di sebalik membran, pada pH ${M.LYSO.pH} berbanding ${M.LYSO.cyto} bagi sitosol. Itu ialah ${tex.inline(String.raw`10^{${M.LYSO.cyto} - ${M.LYSO.pH}} \approx ${Math.round(M.H_RATIO)}`)} kali kepekatan H<sup>+</sup>. Enzim berfungsi paling baik pada pH berasid, jadi enzim yang bocor ke dalam sitosol hanya sedikit mendatangkan mudarat.</p>
      <p><b>Lebih banyak permukaan.</b> Banyak tindak balas berlaku pada membran, jadi luas membran mengehadkannya. Membran dalam mitokondrion berlipat menjadi krista; dalam rajah, lipatan itu menjadikan luasnya ${f(M.FOLD_GAIN, 1)} kali ganda luas membran luar yang licin. Kloroplas menyusun tilakoid dengan cara yang sama.</p>
      <p>Dua membran juga menghasilkan dua ruang: mitokondrion mempunyai <b>ruang antara membran</b> dan <b>matriks</b> di dalam, dan bab 3 menggunakan perbezaan antara kedua-duanya.</p>`,
    cam: { target: [ST.comp, 0.1, 0], az: 10, el: 10, dist: 26 }, lit: 'cristae', look: {}, scene: 'comp',
    fig: "Lipatan dan petak",
  },
  {
    kicker: '2.10', title: "Asal usul organel", sub: "endosimbiosis",
    body: `      <p class="lede">Mitokondria dan kloroplas dahulunya prokariot yang hidup bebas, diambil masuk oleh sel perumah purba dan dikekalkan: <b>endosimbiosis</b>.</p>
      <p>Dalam rajah, sel perumah menelan bakteria aerob. Bakteria itu tidak dicerna; ia terus hidup di dalam membran daripada perumah, dan membahagi. Keturunannya ialah mitokondria. Kemudian, dalam salasilah yang membawa kepada tumbuhan dan alga, sel yang sudah mempunyai mitokondria menelan bakteria fotosintesis (sianobakteria): nenek moyang kloroplas.</p>
      <table class="data">
        <tr><th>bukti</th><th>mitokondria dan kloroplas</th></tr>
        <tr><td>membran</td><td>dua: yang dalam daripada bakteria, yang luar daripada perumah</td></tr>
        <tr><td>DNA</td><td>milik sendiri, membulat, seperti DNA bakteria</td></tr>
        <tr><td>ribosom</td><td>milik sendiri, serupa dengan ribosom bakteria</td></tr>
        <tr><td>pembiakan</td><td>membahagi secara pembelahan, seperti bakteria, berasingan daripada pembahagian sel</td></tr>
        <tr><td>saiz</td><td>lebih kurang sebesar bakteria</td></tr>
      </table>
      <p>Prokariot tidak mempunyai organel terlindung membran di dalamnya, tetapi ada kawasan di dalam dengan struktur dan tugas khas, seperti nukleoid tempat DNA mereka berada. Sel eukariot menyimpan DNA dalam nukleus dan tindak balasnya dalam organel terlindung membran.</p>`,
    cam: { target: [ST.endo + 0.6, 0.1, 0], az: 30, el: 16, dist: 30 }, lit: 'bact', look: {}, scene: 'endo',
    fig: "Endosimbiosis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stageName = u => M.ROUTE[M.vesStage(u)];
export const PLATES = {
  membrane: { text: "Membran plasma: dwilapisan fosfolipid dengan protein, yang mengelilingi sitoplasma. Ia menentukan apa yang masuk dan keluar.", facts: () => [["terdiri daripada", "fosfolipid, protein, kolesterol, karbohidrat"], ['in', "setiap sel"]] },
  nucleus: { text: "Nukleus menyimpan DNA sel. Sampulnya ialah membran berganda dengan liang; nukleolus yang gelap ialah tempat ribosom dipasang.", facts: () => [['membranes', '2'], ["dalam prokariot", "tiada: DNA dalam nukleoid"]] },
  rer: { text: "ER kasar: lembaran membran yang bersambung dengan sampul nukleus, bertatah ribosom. Protein yang dihasilkan di sini masuk ke dalam ER, untuk dilipat dan dihantar dalam vesikel.", facts: () => [['ribosomes', 'bound'], ['makes', "protein rembesan dan protein membran"]] },
  ser: { text: "ER licin: tiub tanpa ribosom. Ia menghasilkan lipid dan menyahtoksik dadah serta racun.", facts: () => [['ribosomes', 'none']] },
  golgi: { text: "Kompleks Golgi: timbunan kantung yang pipih. Vesikel dari ER tiba di muka cis; protein diubah suai semasa melaluinya dan keluar dari muka trans dalam vesikel baharu.", facts: s => [["vesikel 1", stageName(M.vesU(s.c, 0))], ["vesikel 2", stageName(M.vesU(s.c, 1))], ["vesikel 3", stageName(M.vesU(s.c, 2))]] },
  vesicles: { text: "Vesikel pengangkutan tunas daripada satu membran dan bergabung dengan membran seterusnya, membawa protein sepanjang sistem endomembran. Pada membran plasma, ia mengosongkan isinya ke luar: eksositosis.", facts: s => [0, 1, 2].map(k => [`vesicle ${k + 1}`, stageName(M.vesU(s.c, k))]) },
  mito: { text: "Mitokondria: membran luar yang licin dan membran dalam yang berlipat. Ia menghasilkan kebanyakan ATP sel.", facts: () => [['membranes', '2'], ["DNA sendiri", "ya, membulat"]] },
  lyso: { text: "Lisosom: kantung membran berisi enzim hidrolitik yang mencerna makanan, mengitar semula organel lama dan membantu dalam apoptosis.", facts: () => [['inside', `pH ${M.LYSO.pH}`]] },
  ribo: { text: "Ribosom bebas, dalam sitosol: rRNA dan protein, tanpa membran. Ia menghasilkan protein yang kekal dalam sitosol.", facts: () => [['size', "25 nm"], ['in', "semua sel"]] },
  wall: { text: "Dinding sel, di luar membran plasma: selulosa pada tumbuhan. Ia memberi bentuk kepada sel dan menahan tekanan air di dalamnya.", facts: () => [['plants', 'cellulose'], ['fungi', 'chitin'], ['bacteria', 'peptidoglycan']] },
  vacuole: { text: "Vakuol pusat, dibatasi membran yang dipanggil tonoplas. Ia menyimpan air, ion dan bahan buangan; tekanan air yang menolak keluar memberi sel turgor.", facts: () => [["bahagian sel (rajah)", pct(M.VAC_SHARE)], ["dalam sel haiwan", "kecil, beberapa"]] },
  pnucleus: { text: "Nukleus sel tumbuhan, ditolak ke tepi oleh vakuol.", facts: () => [] },
  chloro: { text: "Kloroplas: membran berganda, dengan tilakoid bertindan di dalamnya. Fotosintesis berlaku di sini. Ia terbawa oleh aliran sitoplasma mengelilingi vakuol.", facts: s => [["satu pusingan", `${M.PLANT.stream} s`], ['membranes', "2 (serta tilakoid)"]] },
  pmito: { text: "Sel tumbuhan mempunyai mitokondria dan juga kloroplas: ia juga bernafas.", facts: () => [] },
  cube: { text: "Sel kubus bersisi s. Luas permukaannya bertambah mengikut s², isi padunya mengikut s³.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ["luas permukaan 6s²", `${f(M.sa(x), 1)} µm²`], ["isi padu s³", `${f(M.vol(x), 1)} µm³`]]; } },
  ratio: { text: "SA:V = 6/s bagi kubus: setiap kali sisi menjadi dua kali ganda, nisbah itu menjadi separuh.", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['SA:V', `${f(M.ratio(x))} µm⁻¹`]]; } },
  lipids: { text: "Fosfolipid: kepala hidrofilik menghadap air pada kedua-dua belah; ekor hidrofobik bertemu di tengah. Ia bergerak ke sisi dalam lapisannya sendiri.", facts: () => [['heads', "hidrofilik (fosfat)"], ['tails', "hidrofobik (asid lemak)"]] },
  proteins: { text: "Protein integral merentangi dwilapisan: asid amino hidrofobik di tempat bertemu ekor, yang hidrofilik di tempat bertemu air. Ia bergerak dalam lipid.", facts: () => [['jobs', "pengangkutan, reseptor, enzim, pelekatan"]] },
  glyco: { text: "Glikoprotein: protein dengan rantai karbohidrat, sentiasa pada muka luar. Sel mengenali satu sama lain melaluinya.", facts: () => [] },
  peripheral: { text: "Protein periferi terletak pada permukaan membran, terikat pada kepala lipid atau protein integral, bukan dalam teras hidrofobik.", facts: () => [] },
  pbilayer: { text: "Teras tak berkutub dwilapisan ialah penghalang: ia membenarkan molekul kecil tak berkutub melaluinya dan menolak ion serta molekul berkutub yang besar.", facts: () => M.PERM.map(p => [p.name.replace(/<[^>]+>/g, ''), p.crosses]) },
  nonpolar: { text: "O₂ dan CO₂: kecil dan tak berkutub, ia larut dalam ekor lipid dan meresap terus melaluinya.", facts: () => [['crosses', 'freely']] },
  water: { text: "Air kecil tetapi berkutub. Sedikit merentasi dwilapisan sendiri (satu daripada tiga di sini); kebanyakannya melalui akuaporin.", facts: () => [['crosses', 'slowly']] },
  polar: { text: "Glukosa besar dan berkutub: teras hidrofobik menolaknya. Ia merentas melalui protein pembawa.", facts: () => [['crosses', "hanya dengan protein"]] },
  ions: { text: "Ion membawa cas dan petala air; ia tidak boleh memasuki teras tak berkutub. Ia merentas melalui saluran dan pam.", facts: () => [['crosses', "hanya dengan protein"]] },
  diffuse: { text: "Resapan: molekul bergerak rawak dan merentas kedua-dua arah, tetapi lebih banyak merentas dari sebelah yang sesak, jadi pergerakan bersih menuruni kecerunan.", facts: () => [["luar (ditunjukkan)", `${M.TRANS.top}`], ["dalam (ditunjukkan)", `${M.TRANS.bottom}`], ['energy', 'none']] },
  active: { text: "Pam membawa molekul dari kepekatan rendah ke tinggi, melawan kecerunan. Ia memerlukan ATP.", facts: () => [['outside', `${M.TRANS.pumpedTop}`], ['inside', `${M.TRANS.pumpedBottom}`], ['energy', 'ATP']] },
  exocyt: { text: "Eksositosis: vesikel bergabung dengan membran plasma dan membebaskan isinya ke luar. Sel merembeskan protein dengan cara ini.", facts: () => [["memerlukan tenaga", 'yes']] },
  endocyt: { text: "Endositosis: membran melipat mengelilingi bahan dan terpisah sebagai vesikel. Fagositosis, pinositosis dan endositosis berperantara reseptor ialah jenis-jenisnya.", facts: () => [["memerlukan tenaga", 'yes']] },
  channel: { text: "Saluran K⁺: liang yang dialasi protein. K⁺, tinggi di dalam, mengalir keluar melaluinya satu demi satu. Ia memilih: Na⁺ tidak melaluinya.", facts: s => [["K⁺ yang melalui (sejak mula)", `${M.kThrough(s.c)}`], ['energy', "tiada: pasif"]] },
  aqua: { text: "Akuaporin: saluran untuk air. Di sini sel berada dalam larutan hipotonik, jadi air bergerak masuk.", facts: () => [["setiap gelung (ditunjukkan)", `${M.FACIL.wPer} H₂O`]] },
  kions: { text: "Ion K⁺: banyak di dalam, sedikit di luar. Melalui saluran terbuka, ia bergerak keluar, menuruni kecerunannya.", facts: () => [] },
  naions: { text: "Ion Na⁺: banyak di luar, sedikit di dalam. Saluran ini tidak membenarkannya melalui.", facts: () => [] },
  wfile: { text: "Molekul air melalui akuaporin satu demi satu, dari keupayaan air yang lebih tinggi (luar) ke yang lebih rendah (dalam).", facts: () => [] },
  bath: { text: "Larutan rendaman: kepekatan zat terlarutnya berayun di atas dan di bawah kepekatan sel itu sendiri.", facts: s => { const C = M.cOut(s.c); return [['concentration', `${f(C)} M`], ["Ψ = −CRT", `${f(M.psiOut(s.c))} bar`], ["ke sel haiwan sekarang", M.tonicity(C, M.cIn(s.c))]]; } },
  acell: { text: "Sel haiwan tiada dinding. Air bergerak masuk apabila larutan hipotonik (sel membengkak), keluar apabila hipertonik (sel mengecut). Zat terlarutnya tetap, jadi kepekatannya mengikut isi padunya.", facts: s => [["kepekatan sel", `${f(M.cIn(s.c))} M`], ["Ψ sel", `${f(M.psiCell(s.c))} bar`], ["Ψ larutan", `${f(M.psiOut(s.c))} bar`], ['volume', `${f(M.volFactor(s.c))} × normal`]] },
  pcell: { text: "Sel tumbuhan. Dalam larutan hipotonik, ia memenuhi dindingnya dan tekanan meningkat (turgid); dalam larutan hipertonik, protoplas mengecut daripada dinding (plasmolisis).", facts: s => [["Ψp (tekanan)", `${f(M.plantPsiP(s.c))} bar`], ["isi padu protoplas", `${f(M.plantVol(s.c))} × penuh`]] },
  pump: { text: "Pam Na⁺/K⁺: protein yang bergilir terbuka ke sitoplasma dan ke luar, dikuasakan oleh pemfosforilan daripada ATP.", facts: s => [['now', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`]] },
  na: { text: "Na⁺: 3 dipam keluar setiap kitaran, melawan kecerunan (lebih banyak di luar).", facts: s => [["dipam keluar", `${M.PUMP.na * M.pumpCycles(s.c)}`], ["luar / dalam", `${M.PUMP.naOut} / ${M.PUMP.naIn} mM`]] },
  k: { text: "K⁺: 2 dipam masuk setiap kitaran, melawan kecerunan (lebih banyak di dalam).", facts: s => [["dipam masuk", `${M.PUMP.k * M.pumpCycles(s.c)}`], ["dalam / luar", `${M.PUMP.kIn} / ${M.PUMP.kOut} mM`]] },
  atp: { text: "ATP memberikan fosfat terakhirnya kepada pam; ADP meninggalkannya. Satu ATP setiap kitaran.", facts: s => [["ATP digunakan", `${M.pumpCycles(s.c)}`]] },
  mitoc: { text: "Mitokondrion, dipotong terbuka: membran luar, membran dalam yang berlipat, dan DNA membulatnya sendiri dalam matriks.", facts: () => [["luas luar (rajah)", `${f(M.OUTER_AREA, 1)}`], ["luas dalam (rajah)", `${f(M.INNER_AREA, 1)}`]] },
  cristae: { text: "Krista: lipatan membran dalam. Enzim yang menghasilkan ATP terletak padanya, jadi lebih banyak lipatan bermakna lebih banyak enzim.", facts: () => [["lipatan (rajah)", `${M.MITO.n}`], ["luas dalam ÷ luas luar", `${f(M.FOLD_GAIN, 2)}`]] },
  lysoc: { text: "Lisosom: enzim hidrolitik (merah) dalam petak berasid, terpisah daripada seluruh sel yang lain.", facts: () => [["pH di dalam", `${M.LYSO.pH}`], ["pH sitosol", `${M.LYSO.cyto}`], ["nisbah H⁺", `≈ ${Math.round(M.H_RATIO)}×`]] },
  cargo: { text: "Vakuol makanan bergabung dengan lisosom; polimernya dihidrolisiskan menjadi monomer yang boleh digunakan sel.", facts: () => [] },
  host: { text: "Perumah: sel purba, lebih besar daripada bakteria, yang mengambilnya masuk dengan menelannya.", facts: () => [] },
  bact: { text: "Bakteria aerob: dikekalkan, tidak dicerna. Ia berakhir di dalam dua membran, miliknya sendiri dan satu daripada perumah, dan mengekalkan DNA serta cara pembahagiannya sendiri.", facts: s => [['now', M.endoStep(s.c)]] },
  mitos: { text: "Mitokondria: keturunan bakteria yang ditelan. Dua membran, DNA membulat dan ribosom sendiri; ia membahagi secara pembelahan.", facts: () => [] },
};
