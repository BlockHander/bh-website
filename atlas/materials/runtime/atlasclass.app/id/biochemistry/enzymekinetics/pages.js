// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Enzim", sub: "seberapa cepat, dan cara memperlambatnya",
    body: `
      <p class="lede">Hampir setiap reaksi dalam sel dikatalisis oleh enzim. Tanpa enzim, kebanyakan reaksi memerlukan waktu bertahun-tahun; dengan enzim, hanya milidetik.</p>
      <p>Gambar ini mengikuti energi bebas satu reaksi dari substrat (S) ke produk (P). Abu-abu adalah lintasan tanpa enzim; merah adalah lintasan dengan enzim. Keduanya dimulai dan berakhir pada tingkat yang sama: enzim mengubah seberapa cepat reaksi berlangsung, bukan seberapa jauh.</p>
      <p>Bab ini menanyakan bagaimana enzim menurunkan penghalang, lalu mengukur hasilnya. <b>Persamaan Michaelis–Menten</b> menggambarkan bagaimana laju bergantung pada konsentrasi substrat, dengan dua tetapan, <i>K</i><sub>m</sub> dan <i>V</i><sub>maks</sub>, yang mencirikan setiap enzim. Bila diplot dengan cara lain, tetapan-tetapan itu menunjukkan bagaimana <b>inhibitor</b>, termasuk banyak obat, bekerja. Bab ini berakhir dengan enzim yang tidak mengikuti persamaan sederhana itu: enzim <b>alosterik</b> yang mengendalikan lintasan metabolik.</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "Dua jalur melewati penghalang",
  },
  {
    kicker: '3.1', title: "Menurunkan penghalang", sub: "mengikat keadaan transisi",
    body: `
      <p class="lede">Laju reaksi bergantung pada tinggi penghalangnya, energi aktivasi Δ<i>G</i><sup>‡</sup>. Enzim menurunkannya dengan mengikat keadaan transisi lebih erat daripada substrat.</p>
      <p>Tetapan laju menurun secara eksponensial terhadap penghalang, sehingga setiap ${f1(M.perTenfold)} kJ/mol penghalang yang dihilangkan pada ${M.T} K membuat reaksi sepuluh kali lebih cepat:</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>Contoh soal.</b> Pada gambar, enzim menurunkan penghalang dari ${B.uncat} menjadi ${B.cat} kJ/mol, sebesar ${ddG} kJ/mol. Laju naik sebesar <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)}. Enzim sebenarnya mempercepat reaksi dengan faktor 10<sup>6</sup> hingga 10<sup>17</sup>.</p>
      <p>Δ<i>G</i> keseluruhan (${B.dG} kJ/mol di sini) tidak berubah, sehingga kesetimbangan tidak berubah: enzim mempercepat reaksi maju dan reaksi balik dengan faktor yang sama.</p>
      <p>Cara sisi aktif melakukannya:</p>
      <ul>
        <li><b>Energi pengikatan.</b> Banyak interaksi lemah dengan substrat baru terbentuk sepenuhnya pada keadaan transisi, membayar distorsi dan menahan gugus yang bereaksi pada tempat yang tepat.</li>
        <li><b>Katalisis asam–basa.</b> Rantai samping seperti histidin menyumbangkan atau menerima proton.</li>
        <li><b>Katalisis kovalen.</b> Rantai samping membentuk ikatan kovalen berumur pendek dengan substrat. Pada kimotripsin, Ser195 menyerang ikatan peptida, yang dibuat reaktif oleh His57 dan Asp102: <b>triad katalitik</b>.</li>
        <li><b>Ion logam</b> mengarahkan substrat dan menstabilkan muatan.</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "Energi aktivasi yang lebih rendah",
  },
  {
    kicker: '3.2', title: "Kinetika Michaelis–Menten", sub: "laju terhadap substrat",
    body: `
      <p class="lede">Enzim mengikat substrat, lalu mengubahnya: E + S ⇌ ES → E + P. Ketika [S] naik, semakin banyak enzim yang sibuk, hingga semuanya sibuk, dan laju mendatar.</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub> adalah <b>laju awal</b>, yang diukur sebelum banyak produk menumpuk. <b><i>V</i><sub>maks</sub></b> adalah laju ketika setiap molekul enzim terisi. <b><i>K</i><sub>m</sub></b>, tetapan Michaelis, adalah konsentrasi substrat yang memberikan setengah dari <i>V</i><sub>maks</sub>: atur [S] = <i>K</i><sub>m</sub> dan <i>v</i><sub>0</sub> = <i>V</i><sub>maks</sub>/2.</p>
      <p>Persamaan ini bertumpu pada <b>asumsi keadaan tunak</b>: [ES] tetap konstan karena terbentuk secepat ia terurai. Maka <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>. Ketika <i>k</i><sub>2</sub> jauh lebih kecil daripada <i>k</i><sub>−1</sub>, <i>K</i><sub>m</sub> mendekati tetapan disosiasi ES, dan <i>K</i><sub>m</sub> yang rendah berarti pengikatan yang erat; secara umum ia bukan afinitas murni.</p>
      <ul>
        <li>Pada [S] jauh lebih kecil daripada <i>K</i><sub>m</sub>, laju hampir sebanding dengan [S] (orde pertama).</li>
        <li>Pada [S] jauh lebih besar daripada <i>K</i><sub>m</sub>, laju hampir sama dengan <i>V</i><sub>maks</sub> berapa pun [S] (orde nol).</li>
      </ul>
      <p><b>Contoh soal.</b> Enzim dalam gambar (hipotetis) memiliki <i>K</i><sub>m</sub> = ${K.Km} µM dan <i>V</i><sub>maks</sub> = ${K.Vmax} µM/s. Pada [S] = ${S4} µM, empat kali <i>K</i><sub>m</sub>, <i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s, ${Math.round(v4 / K.Vmax * 100)}% dari <i>V</i><sub>maks</sub>.</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "Kurva Michaelis–Menten",
  },
  {
    kicker: '3.3', title: "Perputaran dan efisiensi", sub: "kcat dan kcat/Km",
    body: `
      <p class="lede"><i>V</i><sub>maks</sub> bergantung pada banyaknya enzim yang ada. Bagi dengan jumlah itu dan Anda memperoleh sifat enzim itu sendiri: berapa banyak substrat yang diubah satu sisi aktif setiap detik.</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub> adalah <b>bilangan perputaran</b>. <b>Contoh soal.</b> <i>V</i><sub>maks</sub> pada gambar sebesar ${K.Vmax} µM/s dengan ${M.E_TOTAL} µM enzim memberikan <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>: setiap molekul enzim membuat ${M.kcat.toLocaleString('en-US')} produk per detik, satu setiap ${1000 / M.kcat} ms.</p>
      <table class="data">
        <tr><th>enzim</th><th>substrat</th><th><i>k</i><sub>cat</sub> (s<sup>−1</sup>)</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>Dalam sel, substrat biasanya jauh di bawah <i>K</i><sub>m</sub>. Di sana laju adalah <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S], sehingga <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>, yaitu <b>tetapan spesifisitas</b>, mengukur seberapa baik enzim bekerja pada substrat rendah dan membandingkan preferensinya di antara dua substrat.</p>
      <p>Nilainya tidak dapat melampaui laju pertemuan enzim dan substrat melalui difusi, sekitar 10<sup>8</sup> hingga 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>. Beberapa enzim, di antaranya asetilkolinesterase, karbonat anhidrase, fumarase, dan triosa fosfat isomerase, mendekatinya: mereka mengubah hampir setiap substrat yang mereka sentuh. Mereka <b>sempurna secara katalitik</b>.</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "Satu sisi aktif, berputar",
  },
  {
    kicker: '3.4', title: "Plot resiprokal ganda", sub: "Lineweaver–Burk",
    body: `
      <p class="lede">Mengambil kebalikan (resiprokal) dari kedua ruas persamaan Michaelis–Menten mengubah kurvanya menjadi garis lurus, sehingga <i>K</i><sub>m</sub> dan <i>V</i><sub>maks</sub> mudah dibaca.</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>Plot 1/<i>v</i><sub>0</sub> terhadap 1/[S]:</p>
      <ul>
        <li><b>perpotongan sumbu y</b> adalah 1/<i>V</i><sub>maks</sub> (substrat tak hingga);</li>
        <li><b>perpotongan sumbu x</b> adalah −1/<i>K</i><sub>m</sub>;</li>
        <li><b>kemiringan</b> adalah <i>K</i><sub>m</sub>/<i>V</i><sub>maks</sub>.</li>
      </ul>
      <p>Untuk enzim pada gambar: perpotongan sumbu y 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM, perpotongan sumbu x −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>, kemiringan ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s.</p>
      <p>Plot ini memiliki kelemahan: titik pada [S] terendah paling tidak presisi dan jatuh paling jauh, tempat titik-titik itu menarik garis paling kuat. Sekarang <i>K</i><sub>m</sub> dan <i>V</i><sub>maks</sub> dicocokkan langsung pada kurva dengan komputer. Plot resiprokal ganda bertahan karena sekilas menunjukkan cara kerja inhibitor, yang dibahas pada halaman berikutnya.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "Resiprokal membentuk garis",
  },
  {
    kicker: '3.5', title: "Inhibitor", sub: "kompetitif, unkompetitif, campuran, dan ireversibel",
    body: `
      <p class="lede">Inhibitor reversibel mengikat enzim lalu melepaskannya. Tempat ia mengikat menentukan tetapan mana yang berubah, dan setiap jenis meninggalkan tandanya sendiri pada plot resiprokal ganda.</p>
      <p>Definisikan <i>α</i> = 1 + [I]/<i>K</i><sub>I</sub> (untuk pengikatan ke E) dan <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′ (untuk pengikatan ke ES).</p>
      <table class="data">
        <tr><th>inhibitor</th><th>mengikat</th><th><i>K</i><sub>m</sub> semu</th><th><i>V</i><sub>maks</sub> semu</th><th>garis</th></tr>
        <tr><td>kompetitif</td><td>E (sisi aktif)</td><td><i>αK</i><sub>m</sub></td><td>tidak berubah</td><td>bertemu di sumbu y</td></tr>
        <tr><td>unkompetitif</td><td>hanya ES</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>maks</sub>/<i>α</i>′</td><td>sejajar</td></tr>
        <tr><td>campuran</td><td>E dan ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>maks</sub>/<i>α</i>′</td><td>bertemu di kiri sumbu y</td></tr>
      </table>
      <p>Inhibitor <b>kompetitif</b> dapat dikalahkan: pada [S] yang cukup tinggi, enzim tetap mencapai <i>V</i><sub>maks</sub>. Keracunan metanol diobati dengan cara ini, dengan etanol yang bersaing memperebutkan alkohol dehidrogenase. Inhibisi campuran dengan <i>α</i> = <i>α</i>′ disebut <b>nonkompetitif</b>: <i>V</i><sub>maks</sub> turun tetapi <i>K</i><sub>m</sub> tidak berubah.</p>
      <p><b>Contoh soal.</b> Inhibitor kompetitif dengan <i>K</i><sub>I</sub> = ${M.KI} µM hadir pada 10 µM, sehingga <i>α</i> = 1 + 10/${M.KI} = ${alphaI}. <i>K</i><sub>m</sub> semu menjadi dua kali lipat, ${kmApp} µM; <i>V</i><sub>maks</sub> tetap ${K.Vmax} µM/s.</p>
      <p>Inhibitor <b>ireversibel</b> berikatan secara kovalen atau mengikat begitu erat sehingga tidak pernah lepas. Aspirin mengasetilasi serin pada siklooksigenase; penisilin mengasilasi transpeptidase yang membangun dinding sel bakteri.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "Bagaimana inhibitor menggeser garis",
  },
  {
    kicker: '3.6', title: "Enzim regulator", sub: "pengendalian alosterik dan pengalih kovalen",
    body: `
      <p class="lede">Enzim yang mengendalikan suatu lintasan tidak mengikuti kinetika Michaelis–Menten. Kurvanya sigmoid, dan molekul lain menggesernya.</p>
      <p>Enzim <b>alosterik</b> biasanya memiliki beberapa subunit dan sisi aktif yang bekerja sama, seperti heme pada hemoglobin. Lajunya naik curam pada rentang [S] yang sempit, sehingga perubahan kecil pada substrat menghasilkan perubahan laju yang besar. Karena kurvanya bukan hiperbola, konsentrasi setengah maksimalnya disebut <i>K</i><sub>0.5</sub>, bukan <i>K</i><sub>m</sub>.</p>
      <p><b>Efektor</b> (modulator) mengikat pada <b>sisi regulator</b> yang jauh dari sisi aktif. Aktivator menstabilkan bentuk aktif dan menggeser kurva ke kiri; inhibitor menggesernya ke kanan. Pada gambar (angka hipotetis) <i>K</i><sub>0.5</sub> bergerak antara ${M.ALLO.act} dan ${M.ALLO.inh} mM. Pada substrat ${M.ALLO.K} mM, laju berayun dari ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% ke ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% dari <i>V</i><sub>maks</sub> tanpa perubahan apa pun pada substrat.</p>
      <p>Sering kali inhibitornya adalah produk akhir lintasan itu sendiri: <b>inhibisi umpan balik</b>. Pada <i>E. coli</i>, CTP, ujung lintasan pirimidin, menghambat aspartat transkarbamoilase, langkah pertamanya yang menentukan; ATP mengaktifkannya, menjaga pasokan purin dan pirimidin tetap seimbang.</p>
      <p>Enzim juga dialihkan oleh <b>modifikasi kovalen</b>, terutama fosforilasi serin, treonin, atau tirosin oleh kinase (dilepas oleh fosfatase); oleh pemotongan <b>zimogen</b> yang tidak aktif menjadi enzim aktif (tripsinogen menjadi tripsin); dan oleh perubahan jumlah enzim yang dibuat sel.</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "Efektor menggeser kurva",
  },
];

export const PLATES = {
  uncat: { text: "Reaksi tanpa enzim: penghalang tinggi, sehingga sedikit molekul yang melewatinya setiap detik.", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "Reaksi yang sama di dalam sisi aktif: penghalang lebih rendah karena enzim mengikat keadaan transisi dengan erat.", facts: () => [["Ea", `${B.cat} kJ/mol`], ["lebih cepat sebesar", sci(up)]] },
  ea: { text: "Energi aktivasi, diukur dari pereaksi hingga puncak setiap punuk.", facts: () => [["diturunkan sebesar", `${ddG} kJ/mol`], ["per faktor 10", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "Perubahan energi bebas keseluruhan: tidak diubah oleh enzim, sehingga kesetimbangan tidak berubah.", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "Laju awal pada setiap konsentrasi substrat. Hiperbolik: orde pertama pada [S] rendah, orde nol pada [S] tinggi.", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmaks: semua enzim sibuk. Kurva mendekatinya tetapi tidak pernah mencapainya.", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km: konsentrasi substrat yang memberikan setengah dari Vmaks.", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "Satu molekul enzim. Sebagian besar adalah perancah yang menjaga bentuk sisi aktif.", facts: () => [["perputaran sejauh ini", `${LIVE.made}`]] },
  site: { text: "Sisi aktif: kantong yang berlapis rantai samping yang mengikat substrat dan mengkatalisis.", facts: () => [["pada gambar", `satu perputaran setiap ${M.ES.step} s`]] },
  substrates: { text: "Substrat (biru) berdifusi masuk dan terikat; produk (merah) dilepaskan dan sisi itu bebas kembali.", facts: () => [] },
  none: { text: "Enzim tanpa inhibitor pada plot resiprokal ganda.", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "Inhibitor kompetitif: mengikat sisi aktif enzim bebas. Km semu naik sebesar α; Vmaks tidak berubah, sehingga garis bertemu di sumbu y.", facts: s => [['α', f2(M.alphaNow(s.c))], ["Km semu", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "Inhibitor unkompetitif: hanya mengikat kompleks ES. Km dan Vmaks sama-sama turun sebesar α′, sehingga kemiringan tidak berubah dan garis sejajar.", facts: s => [['α′', f2(M.alphaNow(s.c))], ["Vmaks semu", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "Enzim alosterik tanpa efektor terikat: kurva sigmoid.", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "Enzim yang sama dengan efektor terikat. Aktivator menurunkan K0.5; inhibitor menaikkannya.", facts: s => [["K0.5 saat ini", `${f1(M.kNow(s.c))} mM`]] },
};
