// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "Bab 7", title: "Spin dan kekusutan", sub: "momentum sudut tanpa putaran, dan korelasi tanpa isyarat",
    body: `
      <p class="lede">Pada 1922 Otto Stern dan Walther Gerlach menghantar atom perak melalui magnet yang medannya bertambah dari bawah ke atas. Jarum kompas kecil pada setiap kecondongan sepatutnya tersebar menjadi satu garisan. Atom mendarat di dua tempat, dan tidak di mana-mana di antaranya.</p>
      <p>Dua tempat itu ialah <b>spin</b> elektron: momentum sudut yang bukan sesuatu yang berputar, yang di sepanjang sebarang paksi hanya +ħ/2 atau −ħ/2. Ia diperihalkan oleh dua nombor sahaja, menjadikannya sistem kuantum paling ringkas, dan sebuah <b>qubit</b>.</p>
      <p>Bab ini mengikuti spin daripada eksperimen Stern–Gerlach hingga matematiknya (spinor, matriks Pauli, sfera Bloch), apa yang dilakukannya dalam medan magnet, apa yang berlaku apabila zarah adalah serupa (prinsip pengecualian), dan akhirnya dua spin yang berkongsi satu keadaan: <b>kekusutan</b>, dan bukti Bell bahawa tiada teori setempat yang dapat menirunya.</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "Dua tempat, bukan calitan",
  },
  {
    kicker: '7.1', title: "Eksperimen Stern–Gerlach", sub: "momen magnet yang hanya atas atau bawah",
    body: `
      <p class="lede">Momen magnet μ dalam medan yang berubah dengan ketinggian merasai daya di sepanjang kecerunan:</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>Atom perak mempunyai 47 elektron; 46 berpasangan, dan yang terakhir berada dalam keadaan s (ℓ = 0), jadi momen atom ialah momen spin elektron itu, μ<sub><i>z</i></sub> = ±μ<sub>B</sub>, dengan μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T ialah <b>magneton Bohr</b>.</p>
      <p><b>Contoh.</b> Ambil kecerunan 10 T/cm (${M.AG.G} T/m), atom pada ${M.AG.v} m/s dan ${M.AG.L * 100} cm magnet. Dayanya ialah μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N. Atom perak (108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg) memecut pada ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> selama <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs:</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>setiap arah: dua tempat berjarak kira-kira suku milimeter, sebab itu eksperimen ini begitu sukar dilakukan. (Rajah melebih-lebihkan pembelahan itu.)</p>
      <p>Stern dan Gerlach menganggap keputusan itu sebagai bukti “pengkuantuman ruang” orbit oleh Bohr. Bacaan yang betul datang pada 1925, apabila Samuel Goudsmit dan George Uhlenbeck mencadangkan bahawa elektron sendiri membawa momentum sudut ħ/2: <b>spin</b>, dengan nombor kuantum <i>s</i> = ½, jadi <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ dengan <i>m<sub>s</sub></i> = ±½ dan |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ.</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "Atas atau bawah, tidak pernah di antaranya",
  },
  {
    kicker: '7.2', title: "Spinor dan matriks Pauli", sub: "dua nombor untuk satu spin",
    body: `
      <p class="lede">Keadaan spin-½ ialah <b>spinor</b>: dua amplitud kompleks, untuk atas dan bawah di sepanjang <i>z</i>.</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>Komponen spin ialah <b>S</b> = (ħ/2)<b>σ</b>, dengan matriks Wolfgang Pauli (1927):</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>Setiap satu mempunyai nilai eigen ±1, jadi setiap komponen mengukur ±ħ/2. Ia tidak berkomut ([<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>), jadi tiada spin yang mempunyai <i>S<sub>x</sub></i> dan <i>S<sub>z</sub></i> tertentu serentak. Keadaan eigen <i>S<sub>x</sub></i> ialah</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>Rajah merantaikan tiga magnet. Yang pertama hanya mengekalkan spin atas di sepanjang <i>z</i> (separuh atom). Yang kedua, di sepanjang <i>x</i>, membahagikannya 50/50 dan mengekalkan +<i>x</i> (suku). Jika atom masih “mengingati” berada atas di sepanjang <i>z</i>, magnet ketiga akan menghantar semuanya ke atas. Ia membahagikannya sama rata sekali lagi, satu perlapan setiap satu: mengukur <i>S<sub>x</sub></i> memadamkan nilai <i>S<sub>z</sub></i>, tepat seperti yang dikatakan oleh komutator.</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "Mengukur x memadamkan z",
  },
  {
    kicker: '7.3', title: "Spin dalam medan magnet", sub: "sfera Bloch dan presesi Larmor",
    body: `
      <p class="lede">Sehingga fasa keseluruhan, setiap spinor boleh ditulis dengan dua sudut:</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>jadi setiap keadaan ialah titik pada sfera, iaitu <b>sfera Bloch</b>, dan ialah spin atas di sepanjang arah (θ, φ). Atas dan bawah di sepanjang <i>z</i> ialah kutub bertentangan; ±<i>x</i> berada di khatulistiwa. Spin dalam rajah condong θ = ${M.BLOCH.th}°, jadi ukuran di sepanjang <i>z</i> memberi atas dengan kebarangkalian cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)}.</p>
      <p>Dalam medan <b>B</b> di sepanjang <i>z</i> tenaganya ialah <i>H</i> = −γ<b>B</b>·<b>S</b>, dan spin <b>berpresesi</b>: φ berputar secara mantap manakala θ kekal tetap, pada frekuensi Larmor</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>bagi elektron dan bagi proton (dalam magnitud; elektron berputar ke arah lain). Kebarangkalian atas dan bawah tidak pernah berubah; hanya fasa antara keduanya berubah. Inilah resonans magnet: pengimbas MRI hospital pada 1.5 T memacu proton dalam air pada ${(M.MRI[0] / 1e6).toFixed(1)} MHz, dan pada 3 T pada ${(M.MRI[1] / 1e6).toFixed(1)} MHz.</p>
      <p>Satu putaran penuh 360° membawa χ kepada −χ: spinor memerlukan 720° untuk kembali kepada dirinya. Tandanya tidak kelihatan pada satu spin, tetapi ia muncul dalam interferens, dan diukur dengan neutron pada 1975.</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "Spin berpresesi mengelilingi B",
  },
  {
    kicker: '7.4', title: "Dua spin dan zarah serupa", sub: "singlet, triplet dan prinsip pengecualian",
    body: `
      <p class="lede">Dua zarah spin-½ mempunyai empat keadaan. Digabungkan, ia membentuk <b>triplet</b> spin jumlah <i>S</i> = 1, simetri apabila kedua-duanya ditukar, dan <b>singlet</b> <i>S</i> = 0, antisimetri:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>Zarah serupa tidak dapat dibezakan walaupun pada prinsipnya, jadi menukarnya hanya boleh mengubah keadaan dengan satu tanda. Zarah dengan spin nombor bulat (foton, atom helium-4) ialah <b>boson</b>: simetri. Spin separuh integer (elektron, proton, neutron) ialah <b>fermion</b>: antisimetri. Bagi dua zarah dalam kotak, satu dalam keadaan 1 dan satu dalam keadaan 2:</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>Yang antisimetri lenyap di mana-mana <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> (pepenjuru dalam rajah): fermion tidak pernah ditemui di tempat yang sama dalam keadaan spin yang sama, dan jika kedua-duanya berada dalam keadaan ψ yang sama, ψ akan lenyap sepenuhnya. Itulah <b>prinsip pengecualian Pauli</b> (1925), yang membina jadual berkala dan menghalang jirim daripada runtuh. Boson melakukan sebaliknya, dan bertimbun.</p>
      <p><b>Contoh.</b> Peluang kedua-duanya berada di separuh kiri kotak ialah ¼ bagi zarah yang boleh dibezakan. Dengan pertindihan ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)}, ia ialah ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)} bagi boson dan ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)} bagi fermion dengan spin yang sama: tarikan dan tolakan berkesan, tanpa sebarang daya.</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "Fermion mengelakkan pepenjuru",
  },
  {
    kicker: '7.5', title: "Kekusutan dan teorem Bell", sub: "korelasi yang tidak dapat ditandingi oleh teori setempat",
    body: `
      <p class="lede">Hantarkan dua spin singlet ke arah bertentangan. Tiada satu pun mempunyai arah spin sendiri; hanya pasangan itu mempunyai keadaan. Diukur di sepanjang paksi yang sama, kedua-duanya sentiasa tidak sepakat. Diukur pada sudut θ antara satu sama lain:</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>Setiap orang sendirian melihat jujukan 50/50 rawak apa pun yang dilakukan oleh yang lain, jadi tiada mesej yang boleh dihantar. Tetapi rekod, apabila dibandingkan kemudian, berkorelasi. Einstein, Podolsky dan Rosen (1935) berhujah bahawa keputusan itu mestilah tetap ditentukan terlebih dahulu oleh “pemboleh ubah tersembunyi” yang ditinggalkan oleh teori.</p>
      <p>John Bell (1964) menunjukkan bahawa ini boleh diuji. Sebarang teori pemboleh ubah tersembunyi setempat mematuhi <b>ketaksamaan CHSH</b> (1969), bagi dua tetapan setiap sebelah:</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>Mekanik kuantum, dengan <i>a</i> = 0°, <i>a</i>′ = 90°, <i>b</i> = 45°, <i>b</i>′ = 135°, memberi empat korelasi bersaiz 1/√2 dan</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>Dalam rajah lengkung merah melengkung menjauhi yang terbaik yang dapat dilakukan oleh model setempat ringkas (biru, garis lurus) di mana-mana kecuali 0°, 90° dan 180°. Eksperimen berpihak kepada mekanik kuantum: Freedman dan Clauser (1972), kumpulan Alain Aspect (1982), yang menukar tetapan semasa foton sedang terbang, dan pada 2015 tiga ujian tanpa lubang (Delft, Vienna, NIST). Aspect, John Clauser dan Anton Zeilinger berkongsi Hadiah Nobel 2022. (Dengan foton sudut dibahagi dua: pengutub berjarak 22.5° memainkan peranan 45°.)</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "Kuantum mengalahkan sebarang model setempat",
  },
];

export const PLATES = {
  oven: { text: "Relau perak yang panas, dan celah yang membentuk atom menjadi alur nipis.", facts: () => [['atom', "perak, 108 u"]] },
  magnet: { text: "Kutub tajam di atas kutub beralur: medan jauh lebih kuat berhampiran tepi tajam, jadi ia berubah dengan ketinggian.", facts: () => [["kecerunan (contoh)", "10 T/cm"]] },
  screen: { text: "Plat kaca tempat atom mendarat.", facts: () => [] },
  classical: { text: "Apa yang diramalkan oleh fizik klasik: momen pada setiap kecondongan, dilencongkan sebanyak setiap nilai dari atas ke bawah.", facts: () => [] },
  atoms: { text: "Atom perak sedang terbang. Setiap satu ditolak ke atas atau ke bawah sebanyak yang sama, secara rawak.", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "Tempat ia mendarat: dua tempat, spin atas dan spin bawah, masing-masing separuh atom.", facts: () => [["Sz", '±ħ/2'], ["pembelahan (contoh)", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "Tiga magnet Stern–Gerlach: di sepanjang z, di sepanjang x, dan di sepanjang z sekali lagi.", facts: () => [] },
  blocks: { text: "Penghenti alur: alur bawah magnet pertama dan alur −x magnet kedua dibuang.", facts: () => [] },
  detectors: { text: "Pembilang selepas magnet terakhir: atas dan bawah di sepanjang z, sama banyak.", facts: () => [['each', "⅛ atom"]] },
  beams: { text: "Alur, semakin nipis apabila atom dibuang: 1, ½, ¼, kemudian ⅛ dan ⅛.", facts: () => [["selepas z", '½'], ["selepas x", '¼'], ["selepas z", '⅛ + ⅛']] },
  seqatoms: { text: "Atom. Yang atas di sepanjang z dan kemudian +x keluar dari magnet terakhir atas atau bawah di sepanjang z secara rawak.", facts: () => [["P(atas) pada penghujung", '0.5']] },
  sphere: { text: "Sfera Bloch: setiap titik ialah keadaan “spin atas di sepanjang arah itu”. Titik bertentangan ialah spin bertentangan.", facts: () => [] },
  bfield: { text: "Medan magnet di sepanjang z.", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "Laluan spin: bulatan pada kecondongan tetap. Peluang atas dan bawah kekal tetap semasa ia berputar.", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "Arah spin pada sfera, berpresesi mengelilingi B pada frekuensi Larmor.", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "Peluang menemui kedua-duanya pada x₁ dan x₂, bagi keadaan simetri: tertinggi di sepanjang pepenjuru, tempat kedua-duanya bersama.", facts: () => [["kedua-duanya di separuh kiri", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "Sama untuk keadaan antisimetri: sifar di sepanjang pepenjuru. Fermion serupa dengan spin yang sama tidak pernah berada di tempat yang sama.", facts: () => [["kedua-duanya di separuh kiri", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "Garis x₁ = x₂, dan satu titik yang meluncur di sepanjangnya pada setiap permukaan.", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "Sumber pasangan spin dalam keadaan singlet: spin jumlah sifar, jadi di sepanjang sebarang paksi sepunya ia bertentangan.", facts: () => [] },
  alice: { text: "Penganalisis Alice, tetap di sepanjang z. Keputusannya sahaja ialah jujukan 50/50 rawak.", facts: () => [['a', '0°']] },
  bob: { text: "Penganalisis Bob, berayun dari 0° ke 180° dan kembali. Keputusannya sahaja juga 50/50.", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "Satu pasangan pada satu masa. Setiap keputusan (+ merah, − biru) adalah rawak; apabila dibandingkan, ia sepakat dengan kebarangkalian sin²(θ/2).", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "Korelasi kuantum E(θ) = −cos θ, dengan sudut semasa ditandakan.", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "Model setempat ringkas, tempat setiap zarah membawa arahan: garis lurus. Teorem Bell mengatakan tiada model setempat yang dapat mencapai 2√2.", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["had CHSH", '2']] } },
};
