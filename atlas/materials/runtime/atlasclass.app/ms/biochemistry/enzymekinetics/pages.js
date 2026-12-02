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
    kicker: "Bab 3", title: "Enzim", sub: "sepantas mana, dan cara memperlahankannya",
    body: `
      <p class="lede">Hampir setiap tindak balas dalam sel dimangkinkan oleh enzim. Tanpanya, kebanyakannya akan mengambil masa bertahun-tahun; dengannya, milisaat.</p>
      <p>Rajah mengikuti tenaga bebas satu tindak balas daripada substrat (S) kepada hasil (P). Kelabu ialah laluan tanpa enzim; merah ialah laluan dengan enzim. Kedua-duanya bermula dan berakhir pada aras yang sama: enzim mengubah kepantasan tindak balas, bukan sejauh mana ia berlaku.</p>
      <p>Bab ini bertanya bagaimana enzim merendahkan sawar, kemudian mengukur hasilnya. <b>Persamaan Michaelis–Menten</b> menghuraikan bagaimana kadar bergantung pada kepekatan substrat, dengan dua pemalar, <i>K</i><sub>m</sub> dan <i>V</i><sub>max</sub>, yang mencirikan setiap enzim. Apabila diplot dengan cara lain, pemalar itu mendedahkan bagaimana <b>perencat</b>, termasuk banyak ubat, bertindak. Bab ini berakhir dengan enzim yang tidak mengikut persamaan ringkas itu: enzim <b>alosterik</b> yang mengawal laluan metabolik.</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "Dua laluan melepasi sawar",
  },
  {
    kicker: '3.1', title: "Merendahkan halangan", sub: "mengikat keadaan peralihan",
    body: `
      <p class="lede">Kadar tindak balas bergantung pada ketinggian sawarnya, tenaga pengaktifan Δ<i>G</i><sup>‡</sup>. Enzim merendahkannya dengan mengikat keadaan peralihan lebih ketat daripada substrat.</p>
      <p>Pemalar kadar menurun secara eksponen dengan sawar, jadi setiap ${f1(M.perTenfold)} kJ/mol sawar yang disingkirkan pada ${M.T} K menjadikan tindak balas sepuluh kali lebih pantas:</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>Contoh penyelesaian.</b> Dalam rajah, enzim merendahkan sawar daripada ${B.uncat} kepada ${B.cat} kJ/mol, sebanyak ${ddG} kJ/mol. Kadar meningkat sebanyak <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)}. Enzim sebenar mempercepatkan tindak balas dengan faktor 10<sup>6</sup> hingga 10<sup>17</sup>.</p>
      <p>Δ<i>G</i> keseluruhan (${B.dG} kJ/mol di sini) tidak berubah, jadi keseimbangan tidak berubah: enzim mempercepatkan tindak balas ke hadapan dan songsang dengan faktor yang sama.</p>
      <p>Bagaimana tapak aktif melakukannya:</p>
      <ul>
        <li><b>Tenaga pengikatan.</b> Banyak interaksi lemah dengan substrat terbentuk sepenuhnya hanya dalam keadaan peralihan, membayar untuk ubah bentuk dan menahan kumpulan yang bertindak balas di tempat yang betul.</li>
        <li><b>Pemangkinan asid–bes.</b> Rantai sisi seperti histidina mendermakan atau menerima proton.</li>
        <li><b>Pemangkinan kovalen.</b> Rantai sisi membentuk ikatan kovalen sementara dengan substrat. Dalam kimotripsin, Ser195 menyerang ikatan peptida, yang dijadikan reaktif oleh His57 dan Asp102: <b>triad pemangkin</b>.</li>
        <li><b>Ion logam</b> mengorientasikan substrat dan menstabilkan cas.</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "Tenaga pengaktifan yang lebih rendah",
  },
  {
    kicker: '3.2', title: "Kinetik Michaelis–Menten", sub: "kadar melawan substrat",
    body: `
      <p class="lede">Enzim mengikat substrat, kemudian menukarkannya: E + S ⇌ ES → E + P. Apabila [S] meningkat, lebih banyak enzim sibuk, sehingga semuanya sibuk, dan kadar mendatar.</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub> ialah <b>kadar awal</b>, diukur sebelum banyak hasil terkumpul. <b><i>V</i><sub>max</sub></b> ialah kadar apabila setiap molekul enzim diduduki. <b><i>K</i><sub>m</sub></b>, pemalar Michaelis, ialah kepekatan substrat yang memberi separuh daripada <i>V</i><sub>max</sub>: tetapkan [S] = <i>K</i><sub>m</sub> dan <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2.</p>
      <p>Persamaan ini bersandarkan <b>andaian keadaan mantap</b>: [ES] kekal malar kerana ia terbentuk secepat ia terurai. Maka <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>. Apabila <i>k</i><sub>2</sub> jauh lebih kecil daripada <i>k</i><sub>−1</sub>, <i>K</i><sub>m</sub> menghampiri pemalar penceraian ES, dan <i>K</i><sub>m</sub> yang rendah bermakna pengikatan yang ketat; secara amnya ia bukan afiniti tulen.</p>
      <ul>
        <li>Pada [S] yang jauh kurang daripada <i>K</i><sub>m</sub>, kadar hampir berkadar terus dengan [S] (tertib pertama).</li>
        <li>Pada [S] yang jauh lebih besar daripada <i>K</i><sub>m</sub>, kadar hampir <i>V</i><sub>max</sub> walau berapa pun [S] (tertib sifar).</li>
      </ul>
      <p><b>Contoh penyelesaian.</b> Enzim dalam rajah (hipotesis) mempunyai <i>K</i><sub>m</sub> = ${K.Km} µM dan <i>V</i><sub>max</sub> = ${K.Vmax} µM/s. Pada [S] = ${S4} µM, empat kali <i>K</i><sub>m</sub>, <i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s, ${Math.round(v4 / K.Vmax * 100)}% daripada <i>V</i><sub>max</sub>.</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "Lengkung Michaelis–Menten",
  },
  {
    kicker: '3.3', title: "Pusing ganti dan kecekapan", sub: "kcat dan kcat/Km",
    body: `
      <p class="lede"><i>V</i><sub>max</sub> bergantung pada banyak mana enzim yang ada. Bahagikannya dan anda mendapat sifat enzim itu sendiri: berapa banyak substrat yang ditukar oleh satu tapak aktif setiap saat.</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub> ialah <b>nombor pusing ganti</b>. <b>Contoh penyelesaian.</b> <i>V</i><sub>max</sub> rajah sebanyak ${K.Vmax} µM/s dengan ${M.E_TOTAL} µM enzim memberi <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>: setiap molekul enzim menghasilkan ${M.kcat.toLocaleString('en-US')} hasil sesaat, satu setiap ${1000 / M.kcat} ms.</p>
      <table class="data">
        <tr><th>enzim</th><th>substrat</th><th><i>k</i><sub>cat</sub> (s<sup>−1</sup>)</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>Dalam sel, substrat biasanya jauh di bawah <i>K</i><sub>m</sub>. Di sana kadar ialah <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S], jadi <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>, <b>pemalar kespesifikan</b>, mengukur sebaik mana enzim berfungsi pada substrat yang rendah dan membandingkan keutamaannya antara dua substrat.</p>
      <p>Ia tidak boleh melebihi kadar enzim dan substrat bertemu secara resapan, kira-kira 10<sup>8</sup> hingga 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>. Sesetengah enzim, antaranya asetilkolinesterase, karbonik anhidrase, fumarase dan trios fosfat isomerase, menghampirinya: ia menukar hampir setiap substrat yang disentuhnya. Ia <b>sempurna secara pemangkinan</b>.</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "Satu tapak aktif, berpusing ganti",
  },
  {
    kicker: '3.4', title: "Plot salingan berganda", sub: "Lineweaver–Burk",
    body: `
      <p class="lede">Mengambil salingan kedua-dua belah persamaan Michaelis–Menten mengubah lengkungnya menjadi garis lurus, yang menjadikan <i>K</i><sub>m</sub> dan <i>V</i><sub>max</sub> mudah dibaca.</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>Plotkan 1/<i>v</i><sub>0</sub> melawan 1/[S]:</p>
      <ul>
        <li><b>pintasan-y</b> ialah 1/<i>V</i><sub>max</sub> (substrat tak terhingga);</li>
        <li><b>pintasan-x</b> ialah −1/<i>K</i><sub>m</sub>;</li>
        <li><b>kecerunan</b> ialah <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub>.</li>
      </ul>
      <p>Bagi enzim dalam rajah: pintasan-y 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM, pintasan-x −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>, kecerunan ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s.</p>
      <p>Plot ini mempunyai kelemahan: titik pada [S] terendah paling kurang tepat dan terletak paling jauh, tempat ia menarik garis paling kuat. Hari ini <i>K</i><sub>m</sub> dan <i>V</i><sub>max</sub> dipadankan terus pada lengkung oleh komputer. Plot salingan berganda masih digunakan kerana ia menunjukkan sekali pandang bagaimana perencat bertindak, iaitu halaman seterusnya.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "Salingan menjadikan garis",
  },
  {
    kicker: '3.5', title: "Perencat", sub: "kompetitif, tak kompetitif, bercampur dan tak berbalik",
    body: `
      <p class="lede">Perencat berbalik mengikat enzim dan melepaskannya. Tempat ia mengikat menentukan pemalar mana yang diubahnya, dan setiap jenis meninggalkan tandanya sendiri pada plot salingan berganda.</p>
      <p>Takrifkan <i>α</i> = 1 + [I]/<i>K</i><sub>I</sub> (untuk pengikatan kepada E) dan <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′ (untuk pengikatan kepada ES).</p>
      <table class="data">
        <tr><th>perencat</th><th>mengikat</th><th><i>K</i><sub>m</sub> ketara</th><th><i>V</i><sub>max</sub> ketara</th><th>garis</th></tr>
        <tr><td>kompetitif</td><td>E (tapak aktif)</td><td><i>αK</i><sub>m</sub></td><td>tidak berubah</td><td>bertemu pada paksi-y</td></tr>
        <tr><td>tak kompetitif</td><td>ES sahaja</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>selari</td></tr>
        <tr><td>bercampur</td><td>E dan ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>bertemu di kiri paksi-y</td></tr>
      </table>
      <p>Perencat <b>kompetitif</b> boleh ditewaskan dalam persaingan: pada [S] yang cukup tinggi enzim masih mencapai <i>V</i><sub>max</sub>. Keracunan metanol dirawat dengan cara ini, dengan etanol bersaing untuk alkohol dehidrogenase. Perencatan bercampur dengan <i>α</i> = <i>α</i>′ dipanggil <b>tak kompetitif tulen</b> (noncompetitive): <i>V</i><sub>max</sub> menurun tetapi <i>K</i><sub>m</sub> tidak berubah.</p>
      <p><b>Contoh penyelesaian.</b> Perencat kompetitif dengan <i>K</i><sub>I</sub> = ${M.KI} µM hadir pada 10 µM, jadi <i>α</i> = 1 + 10/${M.KI} = ${alphaI}. <i>K</i><sub>m</sub> ketara menjadi dua kali ganda kepada ${kmApp} µM; <i>V</i><sub>max</sub> kekal ${K.Vmax} µM/s.</p>
      <p>Perencat <b>tak berbalik</b> berikatan secara kovalen atau mengikat begitu ketat sehingga tidak pernah pergi. Aspirin mengasetilkan satu serina siklooksigenase; penisilin mengasilkan transpeptidase yang membina dinding sel bakteria.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "Bagaimana perencat menggerakkan garis",
  },
  {
    kicker: '3.6', title: "Enzim pengawalatur", sub: "kawalan alosterik dan suis kovalen",
    body: `
      <p class="lede">Enzim yang mengawal sesuatu laluan tidak mengikut kinetik Michaelis–Menten. Lengkungnya sigmoid, dan molekul lain menggesernya.</p>
      <p>Enzim <b>alosterik</b> biasanya mempunyai beberapa subunit dan tapak aktif yang bekerjasama, seperti hem hemoglobin. Kadarnya meningkat dengan curam dalam julat [S] yang sempit, jadi perubahan kecil dalam substrat membawa perubahan besar dalam kadar. Oleh sebab lengkungnya bukan hiperbola, kepekatan separuh maksimumnya dipanggil <i>K</i><sub>0.5</sub>, bukan <i>K</i><sub>m</sub>.</p>
      <p><b>Efektor</b> (pemodulat) mengikat pada <b>tapak pengawalaturan</b> yang jauh daripada tapak aktif. Pengaktif menstabilkan bentuk aktif dan menggeser lengkung ke kiri; perencat menggesernya ke kanan. Dalam rajah (nombor hipotesis) <i>K</i><sub>0.5</sub> bergerak antara ${M.ALLO.act} dan ${M.ALLO.inh} mM. Pada ${M.ALLO.K} mM substrat, kadar berayun daripada ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% kepada ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% daripada <i>V</i><sub>max</sub> tanpa sebarang perubahan dalam substrat.</p>
      <p>Selalunya perencat ialah hasil akhir laluan itu sendiri: <b>perencatan suap balik</b>. Dalam <i>E. coli</i>, CTP, penghujung laluan pirimidina, merencat aspartat transkarbamoilase, langkah pertama yang tertentunya; ATP mengaktifkannya, mengimbangkan bekalan purina dan pirimidina.</p>
      <p>Enzim juga dihidupkan atau dimatikan melalui <b>pengubahsuaian kovalen</b>, terutamanya fosforilasi serina, treonina atau tirosina oleh kinase (disingkirkan oleh fosfatase); dengan memotong <b>zimogen</b> tak aktif menjadi enzim aktif (tripsinogen kepada tripsin); dan dengan mengubah banyak mana enzim yang dihasilkan sel.</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "Efektor menggeser lengkung",
  },
];

export const PLATES = {
  uncat: { text: "Tindak balas tanpa enzim: sawar tinggi, jadi sedikit molekul melintasinya setiap saat.", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "Tindak balas yang sama dalam tapak aktif: sawar lebih rendah kerana enzim mengikat keadaan peralihan dengan ketat.", facts: () => [["Ea", `${B.cat} kJ/mol`], ["lebih pantas sebanyak", sci(up)]] },
  ea: { text: "Tenaga pengaktifan, diukur dari bahan tindak balas hingga puncak setiap bonggol.", facts: () => [["direndahkan sebanyak", `${ddG} kJ/mol`], ["bagi setiap faktor 10", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "Perubahan tenaga bebas keseluruhan: tidak diubah oleh enzim, jadi keseimbangan tidak berubah.", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "Kadar awal pada setiap kepekatan substrat. Hiperbola: tertib pertama pada [S] rendah, tertib sifar pada [S] tinggi.", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmax: semua enzim sibuk. Lengkung menghampirinya tetapi tidak pernah mencapainya.", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km: kepekatan substrat yang memberi separuh Vmax.", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "Satu molekul enzim. Kebanyakannya ialah perancah yang memegang bentuk tapak aktif.", facts: () => [["pusing ganti setakat ini", `${LIVE.made}`]] },
  site: { text: "Tapak aktif: poket yang dilapisi rantai sisi yang mengikat substrat dan memangkinkan.", facts: () => [["dalam rajah", `satu pusing ganti setiap ${M.ES.step} s`]] },
  substrates: { text: "Substrat (biru) meresap masuk dan mengikat; hasil (merah) dibebaskan dan tapak bebas semula.", facts: () => [] },
  none: { text: "Enzim tanpa perencat pada plot salingan berganda.", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "Perencat kompetitif: mengikat tapak aktif enzim bebas. Km ketara meningkat sebanyak α; Vmax tidak berubah, jadi garis bertemu pada paksi-y.", facts: s => [['α', f2(M.alphaNow(s.c))], ["Km ketara", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "Perencat tak kompetitif: mengikat hanya kompleks ES. Km dan Vmax kedua-duanya menurun sebanyak α′, jadi kecerunan tidak berubah dan garis selari.", facts: s => [['α′', f2(M.alphaNow(s.c))], ["Vmax ketara", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "Enzim alosterik tanpa efektor terikat: lengkung sigmoid.", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "Enzim yang sama dengan efektor terikat. Pengaktif merendahkan K0.5; perencat menaikkannya.", facts: s => [["K0.5 sekarang", `${f1(M.kNow(s.c))} mM`]] },
};
