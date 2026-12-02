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
    kicker: "Bab 2", title: "Cacat dan difusi", sub: "tidak ada kristal yang sempurna, dan atom bergerak",
    body: `
      <p class="lede">Kristal sempurna pada Bab 1 tidak ada. Setiap kristal nyata punya atom yang hilang, atom tambahan, atom asing, dan bidang yang salah tempat, dan cacat-cacat itu menentukan sebagian besar perilakunya.</p>
      <p>Gambar memperlihatkan dua di antaranya bekerja. Di kiri, sebuah posisi kisi kosong: sebuah <b>kekosongan</b>. Berulang kali atom tetangga (merah) melompat ke dalamnya, dan kekosongan itu berpindah ke arah sebaliknya. Di kanan, sebuah atom kecil (biru) berada di celah di antara atom-atom yang lebih besar dan melompat dari celah ke celah.</p>
      <p>Keduanya adalah <b>difusi</b>: atom yang bergerak melalui zat padat. Inilah cara baja dikeraskan permukaannya, cara dopan masuk ke silikon, dan alasan logam panas berubah perlahan.</p>
      <p>Bab ini mengkatalogkan ketidaksempurnaan, titik, garis, dan batas, lalu mengukur difusi: hukum Fick, dan cara tajam difusi menjadi lebih cepat seiring suhu.</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "Kekosongan dan atom interstisial yang bergerak",
  },
  {
    kicker: '2.1', title: "Kekosongan", sub: "berapa banyak posisi yang kosong",
    body: `
      <p class="lede"><b>Kekosongan</b> adalah posisi kisi tanpa atom. Kekosongan bukan kesalahan pembuatan: setiap kristal di atas nol mutlak pasti memilikinya, karena ketidakteraturan yang ditambahkannya menurunkan energi bebas kristal. Jumlah kesetimbangannya naik tajam seiring suhu:</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> adalah jumlah posisi atom, <i>Q<sub>v</sub></i> energi untuk membentuk satu kekosongan, <i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(atom·K) adalah tetapan Boltzmann, dan <i>T</i> dalam kelvin.</p>
      <p><b>Contoh: tembaga pada ${V.tC} °C.</b> <i>Q<sub>v</sub></i> = ${V.Qv} eV/atom; pada suhu ini ρ = ${V.rho} g/cm<sup>3</sup>, <i>A</i> = ${V.A} g/mol. Jumlah posisi per meter kubik:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>Sekitar ${sci(M.VAC_FR)} posisi kosong, kira-kira satu dari ${Math.round(1 / M.VAC_FR / 100) * 100}. Pada suhu ruang, fraksi kesetimbangannya mendekati ${sci(M.VAC_RT, 1)}. Sebuah atom juga dapat terdesak masuk ke celah di antara posisi kisi: <b>self-interstitial</b>, jauh lebih jarang pada logam karena sangat mendistorsi kisi.</p>`,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "Kekosongan terhadap suhu",
  },
  {
    kicker: '2.2', title: "Pengotor dalam zat padat", sub: "larutan padat, dan cara komposisi dihitung",
    body: `
      <p class="lede">Logam murni jarang dipakai; sebagian besar adalah <b>paduan</b>, dengan unsur lain yang sengaja dilarutkan. Ketika atom yang ditambahkan masuk ke dalam kristal inang tanpa membentuk struktur baru, hasilnya adalah <b>larutan padat</b>.</p>
      <p>Dalam larutan padat <b>substitusional</b>, atom terlarut (merah, kiri) menggantikan atom inang. <b>Aturan Hume-Rothery</b> menyatakan kapan hal itu berlangsung dalam rentang lebar: jari-jari atom dalam kisaran sekitar ±${M.HR.size}%, struktur kristal yang sama, keelektronegatifan yang mirip, dan valensi yang mirip.</p>
      <table class="data">
        <tr><th>inang, terlarut</th><th>selisih jari-jari</th><th>struktur</th><th>elektroneg.</th><th>hasil</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Dalam larutan padat <b>interstisial</b>, atom kecil (merah, kanan) berada di celah di antara atom inang. Karbon dalam besi adalah kasus kuncinya: ia meregangkan kisi, sehingga hanya sedikit yang larut, dan yang sedikit itulah yang membuat baja.</p>
      <p>Komposisi dinyatakan dalam <b>persen berat</b> atau <b>persen atom</b>. Untuk mengubah dari persen berat ke persen atom,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>Untuk ${M.ALCU.C} wt% tembaga dalam aluminium: ${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} at% Cu: atomnya lebih sedikit daripada yang disarankan berat, karena atom tembaga lebih berat.</p>`,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "Larutan padat substitusional dan interstisial",
  },
  {
    kicker: '2.3', title: "Dislokasi", sub: "cacat garis, dan bagaimana logam melengkung",
    body: `
      <p class="lede"><b>Dislokasi</b> adalah cacat garis: sebaris atom yang di sekitarnya kisi tidak segaris. Pada <b>dislokasi tepi</b>, setengah bidang atom tambahan (merah) terselip ke dalam kristal, berakhir pada garis dislokasi, yang ditandai ⊥.</p>
      <p>Dorong bagian atas kristal ke satu arah dan bagian bawah ke arah lain (biru). Dislokasi tidak memerlukan seluruh setengah bagian atas bergeser sekaligus. Sebaliknya ikatan di samping setengah bidang tambahan berganti pasangan satu baris demi satu baris, dan dislokasi meluncur di sepanjang <b>bidang slip</b>. Ketika meninggalkan kristal, bagian atas telah bergeser sejauh satu jarak atom.</p>
      <p>Jarak itu adalah <b>vektor Burgers</b> <b><i>b</i></b>: besar dan arah distorsi kisi. Pada dislokasi tepi <b><i>b</i></b> tegak lurus garis; pada <b>dislokasi sekrup</b> ia sejajar, dan bidang-bidangnya berputar mengelilingi garis seperti tanjakan. Sebagian besar dislokasi nyata bersifat <b>campuran</b>. Pada tembaga FCC, <b><i>b</i></b> adalah setengah diagonal muka: <i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm.</p>
      <p>Menggeser satu baris pada satu waktu hanya memerlukan sebagian kecil gaya yang diperlukan untuk menggeser seluruh bidang, itulah sebabnya logam nyata luluh pada tegangan ratusan sampai ribuan kali lebih rendah daripada yang diperlukan kristal sempurna. Deformasi plastis <i>adalah</i> gerak dislokasi (Bab 4).</p>`,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "Dislokasi tepi yang meluncur",
  },
  {
    kicker: '2.4', title: "Batas butir dan ukuran butir", sub: "cacat antarmuka, dan cara melihatnya",
    body: `
      <p class="lede">Cacat bidang ada beberapa jenis: <b>permukaan</b> bebas, tempat atom kekurangan tetangga di satu sisi; <b>batas butir</b>, tempat dua butir yang orientasinya berbeda bertemu; dan <b>batas kembar</b>, tempat kisi di satu sisi merupakan bayangan cermin sisi lainnya.</p>
      <p>Atom pada batas butir terikat kurang erat, sehingga batas punya energi dan lebih reaktif daripada butir di dalamnya. Poles logam dan etsa dengan asam, maka batas butir diserang lebih dulu: di bawah mikroskop tampak sebagai garis gelap (gambar), setiap bentuk tertutup adalah satu butir.</p>
      <p>Ukuran butir dilaporkan sebagai <b>bilangan ukuran butir ASTM</b> <i>G</i>: pada perbesaran 100× terdapat <i>n</i> butir per inci persegi citra, dengan</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p><i>G</i> yang lebih besar berarti butir lebih banyak dan lebih kecil. Untuk <i>G</i> = ${M.ASTM.G}, <i>n</i> = ${M.ASTM_N} butir/in<sup>2</sup> pada 100×. Pada perbesaran lain <i>M</i>, skalakan dengan (100/<i>M</i>)<sup>2</sup>: pada ${M.ASTM.mag}×, ${f(M.ASTM_NM, 1)} butir/in<sup>2</sup>.</p>`,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "Batas butir dalam mikrograf",
  },
  {
    kicker: '2.5', title: "Mekanisme difusi", sub: "bagaimana atom berpindah dari satu posisi ke posisi berikutnya",
    body: `
      <p class="lede">Sebuah atom bergetar di sekitar posisinya miliaran kali per detik. Sesekali ia mendapat energi cukup untuk memutus ikatannya dan melompat. Dua mekanisme membawa sebagian besar difusi pada logam.</p>
      <p><b>Difusi kekosongan</b> (kiri): sebuah atom bertukar tempat dengan kekosongan di dekatnya. Atom dan kekosongan mengalir berlawanan arah. Inilah cara atom inang bergerak (<b>swa-difusi</b>) dan cara terlarut substitusional bergerak, sehingga lajunya bergantung pada banyaknya kekosongan, yang naik seiring suhu (2.1).</p>
      <p><b>Difusi interstisial</b> (kanan): atom kecil (biru) seperti karbon, hidrogen, atau nitrogen melompat dari satu celah interstisial ke celah berikutnya. Selalu ada celah kosong untuk dilompati, dan atom kecil menyelip lebih mudah, sehingga difusi interstisial biasanya jauh lebih cepat daripada difusi kekosongan.</p>
      <p>Keduanya memerlukan <b>energi aktivasi</b>: energi untuk menyelip melewati atom tetangga. Satu fakta itulah yang membuat difusi sangat bergantung pada suhu (2.8).</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "Difusi kekosongan dan interstisial",
  },
  {
    kicker: '2.6', title: "Difusi keadaan tunak", sub: "hukum Fick pertama",
    body: `
      <p class="lede">Atom melompat ke segala arah, tetapi di tempat yang jumlahnya lebih banyak di satu sisi, lebih banyak atom melompat menjauhi sisi itu daripada menuju ke sana. Aliran netto berjalan menuruni gradien konsentrasi.</p>
      <p><b>Fluks difusi</b> <i>J</i> adalah massa (atau jumlah atom) yang melintasi satu satuan luas per satuan waktu. Ketika profil tidak berubah terhadap waktu, yaitu <b>keadaan tunak</b>, berlaku <b>hukum Fick pertama</b>:</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> adalah <b>koefisien difusi</b> (m<sup>2</sup>/s). Tanda minus: atom mengalir menuju konsentrasi yang lebih rendah.</p>
      <p><b>Contoh.</b> Karbon berdifusi melalui pelat baja pada 700 °C, dengan <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s. Pada ${F1.x[0] * 1e3} dan ${F1.x[1] * 1e3} mm di bawah permukaan yang kaya karbon, konsentrasinya ${F1.C[0]} dan ${F1.C[1]} kg/m<sup>3</sup>:</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>Pemurnian hidrogen bekerja dengan cara ini: hanya hidrogen yang berdifusi cepat melalui lembaran tipis paladium, sehingga gas di sisi seberang murni.</p>`,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "Difusi keadaan tunak melalui pelat",
  },
  {
    kicker: '2.7', title: "Difusi keadaan tak tunak", sub: "hukum Fick kedua, dan pengerasan permukaan",
    body: `
      <p class="lede">Sebagian besar difusi dalam praktik tidak tunak: profil berubah terhadap waktu. Maka <b>hukum Fick kedua</b> yang mengaturnya,</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>Untuk zat padat tebal yang mulai dari <i>C</i><sub>0</sub>, dengan permukaan dijaga pada <i>C<sub>s</sub></i>, penyelesaiannya memakai <b>fungsi galat</b>, erf:</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p><b>Karburisasi</b> mengeraskan permukaan baja dengan merendamnya dalam gas yang kaya karbon. <b>Contoh.</b> Baja ${CB.C0} wt% C pada ${CB.tC} °C, permukaan dijaga pada ${CB.Cs} wt% C. Berapa lama sampai ${CB.Cx} wt% C pada ${CB.x * 1e3} mm? Dengan karbon dalam besi FCC pada ${CB.tC} °C, <i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s (dari 2.8):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>Gambar menjalankan jam: profil merah meresap masuk, dan melewati ${CB.Cx} wt% pada ${CB.x * 1e3} mm (biru) pada ${f(M.CARB_T / 3600, 1)} jam. Kedalaman bertambah seperti √(<i>Dt</i>): kedalaman dua kali lipat memerlukan waktu empat kali lipat.</p>`,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "Karbon berdifusi ke dalam baja",
  },
  {
    kicker: '2.8', title: "Suhu dan koefisien difusi", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">Setiap lompatan memerlukan energi aktivasi, sehingga koefisien difusi naik secara eksponensial terhadap suhu:</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>Plot log <i>D</i> terhadap 1/<i>T</i> dan setiap pasangan memberikan garis lurus yang kemiringannya −<i>Q<sub>d</sub></i>/2.3<i>R</i>: garis yang lebih curam, energi aktivasi yang lebih besar.</p>
      <table class="data">
        <tr><th>spesies</th><th>inang</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th><i>D</i> pada 900 °C</th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>Karbon, yang interstisial, berdifusi dengan selisih beberapa orde besaran lebih cepat daripada besi dalam kisinya sendiri. Dan karbon bergerak lebih cepat melalui besi BCC daripada FCC: kisi BCC tersusun kurang rapat. (Pada 900 °C besi berstruktur FCC; baris BCC pada suhu itu merupakan ekstrapolasi dari garisnya.)</p>
      <p><b>Contoh.</b> Karbon dalam besi FCC pada ${CB.tC} °C:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>`,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "Plot Arrhenius difusi",
  },
];

export const PLATES = {
  vacancy: { text: "Kisi atom-atom identik dengan satu posisi kosong. Posisi kosong itu berpindah setiap kali atom tetangga melompat ke dalamnya.", facts: () => [["fraksi kekosongan, Cu pada 1000 °C", sci(M.VAC_FR)]] },
  jumper: { text: "Atom yang sedang melompat: ia memutus ikatannya, menyelip di antara dua tetangga, dan mendarat di kekosongan.", facts: () => [['mechanism', "difusi kekosongan"]] },
  interstitial: { text: "Atom kecil di celah kisi atom-atom yang lebih besar, melompat dari celah ke celah. Tidak diperlukan kekosongan.", facts: () => [['mechanism', "difusi interstisial"], ['examples', "C, H, N dalam logam"]] },
  vcurve: { text: "Fraksi kekosongan kesetimbangan, exp(−Q_v/kT), untuk tembaga (Q_v = 0.9 eV), pada skala logaritmik.", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "Contoh kerja: tembaga pada 1000 °C.", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "Nikel dalam tembaga: ukuran mirip, keduanya FCC, keelektronegatifan dan valensi mirip. Keduanya bercampur dalam perbandingan apa pun.", facts: () => [["selisih jari-jari", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "Karbon dalam besi BCC: atom karbon di celah. Celahnya lebih kecil daripada atom karbon, sehingga hanya sedikit yang larut.", facts: () => [["kelarutan maksimum", "0.022 wt% C"]] },
  crystal: { text: "Kristal dilihat dari ujung sepanjang garis dislokasi: setiap titik adalah satu kolom atom.", facts: () => [] },
  halfplane: { text: "Setengah bidang atom tambahan. Tempat ia berakhir adalah garis dislokasi; kisi di sekitarnya tertekan di atas dan teregang di bawah.", facts: () => [["Vektor Burgers", "⊥ terhadap garis (tepi)"], ["b, tembaga", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "Tegangan geser pada kristal. Tegangan ini menggerakkan dislokasi di sepanjang bidang slip, satu baris ikatan pada satu waktu.", facts: () => [] },
  micro: { text: "Permukaan logam yang dietsa di bawah mikroskop. Batas butir terkikis lebih cepat, sehingga tampak sebagai garis gelap.", facts: () => [["ASTM G", "n = 2^(G−1) per in² pada 100×"]] },
  onegrain: { text: "Satu butir: kristal tunggal, dibatasi di setiap sisi oleh butir dengan orientasi lain.", facts: () => [] },
  plate: { text: "Pelat baja dengan gas kaya karbon di satu sisi dan gas miskin karbon di sisi lainnya, dijaga sampai profil berhenti berubah.", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "Atom karbon dalam pelat, lebih banyak di kiri. Masing-masing bergerak acak; aliran netto ke kanan.", facts: () => [] },
  profile: { text: "Pada keadaan tunak, konsentrasi turun dalam garis lurus melintasi pelat. Kedua titik adalah titik terukur.", facts: () => [['dC/dx', `${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³ per mm`]] },
  flux: { text: "Fluks: sama pada setiap kedalaman dalam keadaan tunak.", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "Karbon masuk ke baja dari permukaan yang dijaga pada 1.20 wt% C. Profilnya adalah fungsi galat yang melebar seperti √(Dt).", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["C pada 0.5 mm", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "Tujuannya: 0.80 wt% C pada 0.5 mm. Kurva biru adalah profil saat tujuan itu tercapai.", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["D pada 950 °C", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[0]} berdifusi dalam ${d[1]}: ${d[4] ? 'interstitial' : "lewat kekosongan"}.`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["D pada 900 °C", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
