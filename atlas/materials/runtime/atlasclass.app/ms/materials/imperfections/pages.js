// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Ketakseragaman dan resapan", sub: "tiada hablur yang sempurna, dan atom bergerak",
    body: `
      <p class="lede">Hablur sempurna dalam Bab 1 tidak wujud. Setiap hablur sebenar mempunyai atom yang hilang, atom tambahan, atom asing dan satah yang tersalah letak, dan kecacatan itu menentukan banyak perkara tentang bagaimana ia berkelakuan.</p>
      <p>Rajah menunjukkan dua daripadanya sedang bekerja. Di sebelah kiri, satu tapak kekisi kosong: <b>kekosongan</b>. Berulang kali jiran (merah) melompat ke dalamnya, dan kekosongan itu mengembara ke arah yang bertentangan. Di sebelah kanan, atom kecil (biru) berada dalam ruang antara atom yang lebih besar dan melompat dari satu ruang ke ruang yang lain.</p>
      <p>Kedua-duanya ialah <b>resapan</b>: atom bergerak melalui pepejal. Beginilah keluli dikeraskan permukaannya, beginilah dopan masuk ke dalam silikon, dan sebab logam panas berubah perlahan-lahan.</p>
      <p>Bab ini mengkatalogkan ketakkesempurnaan, titik, garis dan sempadan, kemudian mengukur resapan: hukum Fick, dan cara resapan bertambah laju dengan curam apabila suhu meningkat.</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "Kekosongan dan atom interstisial yang bergerak",
  },
  {
    kicker: '2.1', title: "Kekosongan", sub: "berapa banyak tapak yang kosong",
    body: `
      <p class="lede"><b>Kekosongan</b> ialah tapak kekisi tanpa atom. Kekosongan bukan kesilapan pembuatan: setiap hablur di atas sifar mutlak mesti mempunyai sebahagian daripadanya, kerana ketidakteraturan yang ditambahnya merendahkan tenaga bebasnya. Bilangan keseimbangannya meningkat dengan curam mengikut suhu:</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> ialah bilangan tapak atom, <i>Q<sub>v</sub></i> tenaga untuk membentuk satu kekosongan, <i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(atom·K) ialah pemalar Boltzmann, dan <i>T</i> dalam kelvin.</p>
      <p><b>Contoh: kuprum pada ${V.tC} °C.</b> <i>Q<sub>v</sub></i> = ${V.Qv} eV/atom; pada suhu ini ρ = ${V.rho} g/cm<sup>3</sup>, <i>A</i> = ${V.A} g/mol. Bilangan tapak setiap meter padu:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>Kira-kira ${sci(M.VAC_FR)} tapak kosong, lebih kurang satu daripada ${Math.round(1 / M.VAC_FR / 100) * 100}. Pada suhu bilik, pecahan keseimbangan hampir ${sci(M.VAC_RT, 1)}. Atom juga boleh dihimpit ke dalam ruang antara tapak: <b>swainterstisial</b>, jauh lebih jarang dalam logam kerana ia mengherotkan kekisi dengan banyak.</p>`,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "Kekosongan melawan suhu",
  },
  {
    kicker: '2.2', title: "Bendasing dalam pepejal", sub: "larutan pepejal, dan bagaimana komposisi dikira",
    body: `
      <p class="lede">Logam tulen jarang digunakan; kebanyakannya ialah <b>aloi</b>, dengan unsur lain yang dilarutkan dengan sengaja. Apabila atom yang ditambah muat dalam hablur perumah tanpa membentuk struktur baharu, hasilnya ialah <b>larutan pepejal</b>.</p>
      <p>Dalam larutan pepejal <b>penggantian</b>, atom zat terlarut (merah, kiri) mengambil tempat atom perumah. <b>Peraturan Hume-Rothery</b> menyatakan bila ini berlaku pada julat yang luas: jejari atom dalam lingkungan kira-kira ±${M.HR.size}%, struktur hablur yang sama, keelektronegatifan yang serupa, dan valens yang serupa.</p>
      <table class="data">
        <tr><th>perumah, zat terlarut</th><th>beza jejari</th><th>struktur</th><th>keelektroneg.</th><th>hasil</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Dalam larutan pepejal <b>interstisial</b>, atom kecil (merah, kanan) berada dalam ruang antara atom perumah. Karbon dalam besi ialah kes utama: ia meregangkan kekisi, maka hanya sedikit yang larut, dan sedikit itulah yang menjadikan keluli.</p>
      <p>Komposisi diberikan dalam <b>peratus berat</b> atau <b>peratus atom</b>. Untuk menukar daripada peratus berat kepada peratus atom,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>Bagi ${M.ALCU.C} wt% kuprum dalam aluminium: ${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} at% Cu: lebih sedikit atom daripada yang dicadangkan oleh berat, kerana atom kuprum lebih berat.</p>`,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "Larutan pepejal penggantian dan interstisial",
  },
  {
    kicker: '2.3', title: "Dislokasi", sub: "kecacatan garis, dan bagaimana logam membengkok",
    body: `
      <p class="lede"><b>Dislokasi</b> ialah kecacatan garis: sebaris atom yang di sekelilingnya kekisi tidak sejajar. Dalam <b>dislokasi tepi</b>, satu separuh satah atom tambahan (merah) disumbat ke dalam hablur, berakhir pada garis dislokasi, ditandakan ⊥.</p>
      <p>Tolak bahagian atas hablur ke satu arah dan bahagian bawah ke arah yang lain (biru). Dislokasi tidak memerlukan seluruh separuh atas menggelongsor serentak. Sebaliknya ikatan di sebelah separuh satah tambahan bertukar pasangan satu baris pada satu masa, dan dislokasi menggelongsor di sepanjang <b>satah gelinciran</b>. Apabila ia meninggalkan hablur, bahagian atas telah bergerak sejauh satu jarak atom.</p>
      <p>Jarak itu ialah <b>vektor Burgers</b> <b><i>b</i></b>: saiz dan arah herotan kekisi. Dalam dislokasi tepi <b><i>b</i></b> berserenjang dengan garis; dalam <b>dislokasi skru</b> ia selari, dan satah berpusar mengelilingi garis seperti tanjakan. Kebanyakan dislokasi sebenar ialah <b>campuran</b>. Dalam kuprum FCC, <b><i>b</i></b> ialah separuh pepenjuru muka: <i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm.</p>
      <p>Menggerakkan satu baris pada satu masa memerlukan sebahagian kecil daya yang diperlukan untuk menggelongsorkan seluruh satah, itulah sebabnya logam sebenar beralah pada tegasan ratusan hingga ribuan kali lebih rendah daripada yang diperlukan oleh hablur sempurna. Ubah bentuk plastik <i>ialah</i> gerakan dislokasi (Bab 4).</p>`,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "Dislokasi tepi yang menggelongsor",
  },
  {
    kicker: '2.4', title: "Sempadan butir dan saiz butir", sub: "kecacatan antara muka, dan bagaimana ia dilihat",
    body: `
      <p class="lede">Satah ketakkesempurnaan terdiri daripada beberapa jenis: <b>permukaan</b> bebas, tempat atom tidak mempunyai jiran di satu sisi; <b>sempadan butir</b>, tempat dua butir yang berorientasi berbeza bertemu; dan <b>sempadan kembar</b>, tempat kekisi di satu sisi mencerminkan sisi yang lain.</p>
      <p>Atom di sempadan butir berikat kurang kuat, maka sempadan mempunyai tenaga dan lebih reaktif daripada butir di dalamnya. Gilap logam dan punar dengan asid dan sempadan diserang dahulu: di bawah mikroskop ia kelihatan sebagai garis gelap (rajah), setiap bentuk yang tertutup ialah butir.</p>
      <p>Saiz butir dilaporkan sebagai <b>nombor saiz butir ASTM</b> <i>G</i>: pada pembesaran 100× terdapat <i>n</i> butir setiap inci persegi imej, dengan</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p><i>G</i> yang lebih besar bermakna lebih banyak butir yang lebih kecil. Bagi <i>G</i> = ${M.ASTM.G}, <i>n</i> = ${M.ASTM_N} butir/in<sup>2</sup> pada 100×. Pada pembesaran lain <i>M</i>, skalakan dengan (100/<i>M</i>)<sup>2</sup>: pada ${M.ASTM.mag}×, ${f(M.ASTM_NM, 1)} butir/in<sup>2</sup>.</p>`,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "Sempadan butir dalam mikrograf",
  },
  {
    kicker: '2.5', title: "Mekanisme resapan", sub: "bagaimana atom bergerak dari satu tapak ke tapak seterusnya",
    body: `
      <p class="lede">Atom bergetar di sekitar tapaknya berbilion kali sesaat. Sekali-sekala ia memperoleh tenaga yang cukup untuk memutuskan ikatannya dan melompat. Dua mekanisme membawa sebahagian besar resapan dalam logam.</p>
      <p><b>Resapan kekosongan</b> (kiri): atom bertukar tempat dengan kekosongan yang berjiran. Atom dan kekosongan mengalir ke arah bertentangan. Beginilah atom perumah bergerak (<b>resapan sendiri</b>) dan zat terlarut penggantian bergerak, maka kadarnya bergantung pada bilangan kekosongan, yang meningkat dengan suhu (2.1).</p>
      <p><b>Resapan interstisial</b> (kanan): atom kecil (biru) seperti karbon, hidrogen atau nitrogen melompat dari satu ruang interstisial ke yang seterusnya. Sentiasa ada ruang kosong untuk dilompati, dan atom kecil menyelinap lebih mudah, maka resapan interstisial biasanya jauh lebih pantas daripada resapan kekosongan.</p>
      <p>Kedua-duanya memerlukan <b>tenaga pengaktifan</b>: tenaga untuk menyelinap melepasi jiran di sepanjang jalan. Hakikat itu sahaja menerangkan mengapa resapan bergantung dengan begitu curam pada suhu (2.8).</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "Resapan kekosongan dan interstisial",
  },
  {
    kicker: '2.6', title: "Resapan keadaan mantap", sub: "Hukum pertama Fick",
    body: `
      <p class="lede">Atom melompat ke setiap arah, tetapi di tempat yang lebih banyak atom di satu sisi, lebih banyak yang melompat menjauhi sisi itu berbanding menujunya. Aliran bersih mengalir menuruni kecerunan kepekatan.</p>
      <p><b>Fluks resapan</b> <i>J</i> ialah jisim (atau bilangan atom) yang merentasi satu unit luas setiap unit masa. Apabila profil tidak berubah dengan masa, <b>keadaan mantap</b>, <b>hukum pertama Fick</b> berlaku:</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> ialah <b>pekali resapan</b> (m<sup>2</sup>/s). Tanda tolak: atom mengalir ke arah kepekatan yang lebih rendah.</p>
      <p><b>Contoh.</b> Karbon meresap melalui plat keluli pada 700 °C, dengan <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s. Pada ${F1.x[0] * 1e3} dan ${F1.x[1] * 1e3} mm di bawah permukaan yang kaya karbon, kepekatannya ialah ${F1.C[0]} dan ${F1.C[1]} kg/m<sup>3</sup>:</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>Penulenan hidrogen berfungsi dengan cara ini: hanya hidrogen yang meresap dengan cepat melalui kepingan paladium nipis, maka gas di sebelah sana adalah tulen.</p>`,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "Resapan keadaan mantap melalui plat",
  },
  {
    kicker: '2.7', title: "Resapan keadaan tak mantap", sub: "hukum kedua Fick, dan pengerasan permukaan",
    body: `
      <p class="lede">Kebanyakan resapan dalam amalan tidak mantap: profil berubah dengan masa. Maka <b>hukum kedua Fick</b> mengawalnya,</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>Bagi pepejal tebal yang bermula pada <i>C</i><sub>0</sub>, dengan permukaannya dikekalkan pada <i>C<sub>s</sub></i>, penyelesaiannya menggunakan <b>fungsi ralat</b>, erf:</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p><b>Pengkarburan</b> mengeraskan permukaan keluli dengan merendamnya dalam gas yang kaya karbon. <b>Contoh.</b> Keluli ${CB.C0} wt% C pada ${CB.tC} °C, permukaan dikekalkan pada ${CB.Cs} wt% C. Berapa lama sehingga ${CB.Cx} wt% C pada ${CB.x * 1e3} mm? Dengan karbon dalam besi FCC pada ${CB.tC} °C, <i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s (daripada 2.8):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>Rajah menjalankan jam: profil merah meresap masuk, dan melepasi ${CB.Cx} wt% pada ${CB.x * 1e3} mm (biru) pada ${f(M.CARB_T / 3600, 1)} j. Kedalaman bertambah sebagai √(<i>Dt</i>): kedalaman dua kali ganda mengambil masa empat kali ganda.</p>`,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "Karbon meresap ke dalam keluli",
  },
  {
    kicker: '2.8', title: "Suhu dan pekali resapan", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">Setiap lompatan memerlukan tenaga pengaktifan, maka pekali resapan meningkat secara eksponen dengan suhu:</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>Plotkan log <i>D</i> melawan 1/<i>T</i> dan setiap pasangan memberikan garis lurus yang cerunnya −<i>Q<sub>d</sub></i>/2.3<i>R</i>: garis yang lebih curam, tenaga pengaktifan yang lebih besar.</p>
      <table class="data">
        <tr><th>spesies</th><th>perumah</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th><i>D</i> pada 900 °C</th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>Karbon, interstisial, meresap beberapa magnitud lebih pantas daripada besi dalam kekisinya sendiri. Dan karbon bergerak lebih pantas melalui besi BCC berbanding FCC: kekisi BCC kurang padat. (Pada 900 °C besi ialah FCC; baris BCC pada suhu itu ialah ekstrapolasi garisnya.)</p>
      <p><b>Contoh.</b> Karbon dalam besi FCC pada ${CB.tC} °C:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>`,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "Plot Arrhenius bagi resapan",
  },
];

export const PLATES = {
  vacancy: { text: "Kekisi atom yang serupa dengan satu tapak kosong. Tapak kosong bergerak setiap kali jiran melompat ke dalamnya.", facts: () => [["pecahan kekosongan, Cu pada 1000 °C", sci(M.VAC_FR)]] },
  jumper: { text: "Atom yang melompat sekarang: ia memutuskan ikatannya, menyelinap di antara dua jiran, dan mendarat dalam kekosongan.", facts: () => [['mechanism', "resapan kekosongan"]] },
  interstitial: { text: "Atom kecil dalam ruang kekisi atom yang lebih besar, melompat dari ruang ke ruang. Tiada kekosongan diperlukan.", facts: () => [['mechanism', "resapan interstisial"], ['examples', "C, H, N dalam logam"]] },
  vcurve: { text: "Pecahan kekosongan keseimbangan, exp(−Q_v/kT), bagi kuprum (Q_v = 0.9 eV), pada skala log.", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "Contoh yang diselesaikan: kuprum pada 1000 °C.", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "Nikel dalam kuprum: saiz serupa, kedua-duanya FCC, keelektronegatifan dan valens serupa. Ia bercampur dalam sebarang nisbah.", facts: () => [["beza jejari", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "Karbon dalam besi BCC: atom karbon dalam ruang. Ruang itu lebih kecil daripada atom karbon, maka sangat sedikit yang larut.", facts: () => [["keterlarutan maksimum", "0.022 wt% C"]] },
  crystal: { text: "Hablur dilihat dari hujung di sepanjang garis dislokasi: setiap titik ialah satu lajur atom.", facts: () => [] },
  halfplane: { text: "Separuh satah atom tambahan. Tempat ia berakhir ialah garis dislokasi; kekisi di sekelilingnya dimampatkan di atas dan diregangkan di bawah.", facts: () => [["Vektor Burgers", "⊥ kepada garis (tepi)"], ["b, kuprum", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "Tegasan ricih pada hablur. Ia menggerakkan dislokasi di sepanjang satah gelinciran, satu baris ikatan pada satu masa.", facts: () => [] },
  micro: { text: "Permukaan logam yang dipunar di bawah mikroskop. Sempadan terpunar lebih cepat, maka ia kelihatan sebagai garis gelap.", facts: () => [["ASTM G", "n = 2^(G−1) setiap in² pada 100×"]] },
  onegrain: { text: "Satu butir: hablur tunggal, dipotong di setiap sisi oleh butir berorientasi lain.", facts: () => [] },
  plate: { text: "Plat keluli dengan gas kaya karbon di satu sisi dan gas miskin karbon di sisi yang lain, dikekalkan di situ sehingga profil berhenti berubah.", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "Atom karbon dalam plat, lebih banyak di sebelah kiri. Setiap satu bergerak secara rawak; aliran bersih ke kanan.", facts: () => [] },
  profile: { text: "Pada keadaan mantap, kepekatan menurun dalam garis lurus merentasi plat. Dua titik ialah titik yang diukur.", facts: () => [['dC/dx', `${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³ setiap mm`]] },
  flux: { text: "Fluks: sama pada setiap kedalaman dalam keadaan mantap.", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "Karbon masuk ke dalam keluli daripada permukaan yang dikekalkan pada 1.20 wt% C. Profil ialah fungsi ralat yang memanjang sebagai √(Dt).", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["C pada 0.5 mm", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "Matlamat: 0.80 wt% C pada 0.5 mm. Lengkung biru ialah profil pada saat ia dicapai.", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["D pada 950 °C", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[0]} meresap dalam ${d[1]}: ${d[4] ? 'interstitial' : "melalui kekosongan"}.`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["D pada 900 °C", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
