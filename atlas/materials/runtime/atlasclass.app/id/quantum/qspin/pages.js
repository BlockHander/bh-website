// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "Bab 7", title: "Spin dan keterbelitan", sub: "momentum sudut tanpa rotasi, dan korelasi tanpa sinyal",
    body: `
      <p class="lede">Pada 1922 Otto Stern dan Walther Gerlach mengirim atom perak melalui magnet yang medannya membesar dari bawah ke atas. Jarum kompas kecil dengan setiap kemiringan seharusnya tersebar menjadi sebuah garis. Atom-atom itu mendarat di dua titik, dan tidak di tempat lain di antaranya.</p>
      <p>Kedua titik itu adalah <b>spin</b> elektron: momentum sudut yang bukan merupakan sesuatu yang berputar, yang sepanjang sumbu mana pun hanya bernilai +ħ/2 atau −ħ/2. Spin dilukiskan hanya oleh dua bilangan, yang menjadikannya sistem kuantum paling sederhana yang ada, dan sebuah <b>qubit</b>.</p>
      <p>Bab ini mengikuti spin dari percobaan Stern–Gerlach ke matematikanya (spinor, matriks Pauli, bola Bloch), ke apa yang dilakukannya dalam medan magnet, ke apa yang terjadi bila partikelnya identik (asas larangan Pauli), dan akhirnya ke dua spin yang berbagi satu keadaan: <b>keterbelitan</b> (entanglement), serta bukti Bell bahwa tidak ada teori lokal yang dapat menirunya.</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "Dua titik, bukan noda yang menyebar",
  },
  {
    kicker: '7.1', title: "Percobaan Stern–Gerlach", sub: "momen magnetik yang hanya naik atau turun",
    body: `
      <p class="lede">Momen magnetik μ dalam medan yang berubah menurut ketinggian mengalami gaya sepanjang gradien:</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>Atom perak memiliki 47 elektron; 46 berpasangan, dan yang terakhir berada pada keadaan s (ℓ = 0), sehingga momen atom itu adalah momen spin elektron tersebut, μ<sub><i>z</i></sub> = ±μ<sub>B</sub>, dengan μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T adalah <b>magneton Bohr</b>.</p>
      <p><b>Contoh.</b> Ambil gradien 10 T/cm (${M.AG.G} T/m), atom pada ${M.AG.v} m/s, dan magnet sepanjang ${M.AG.L * 100} cm. Gayanya adalah μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N. Atom perak (108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg) dipercepat dengan ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> selama <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs:</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>ke setiap arah: dua titik berjarak sekitar seperempat milimeter, itulah sebabnya percobaan ini sangat sulit dilakukan. (Gambar melebih-lebihkan pembelahannya.)</p>
      <p>Stern dan Gerlach menganggap hasilnya sebagai bukti “kuantisasi ruang” orbit menurut Bohr. Pembacaan yang tepat datang pada 1925, ketika Samuel Goudsmit dan George Uhlenbeck mengusulkan bahwa elektron itu sendiri membawa momentum sudut ħ/2: <b>spin</b>, dengan bilangan kuantum <i>s</i> = ½, sehingga <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ dengan <i>m<sub>s</sub></i> = ±½ dan |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ.</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "Atas atau bawah, tidak pernah di antaranya",
  },
  {
    kicker: '7.2', title: "Spinor dan matriks Pauli", sub: "dua bilangan untuk sebuah spin",
    body: `
      <p class="lede">Keadaan spin-½ adalah sebuah <b>spinor</b>: dua amplitudo kompleks, untuk atas dan bawah sepanjang <i>z</i>.</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>Komponen spin adalah <b>S</b> = (ħ/2)<b>σ</b>, dengan matriks Wolfgang Pauli (1927):</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>Masing-masing memiliki nilai eigen ±1, sehingga setiap komponen mengukur ±ħ/2. Komponen-komponen itu tidak komut ([<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>), sehingga tidak ada spin yang memiliki <i>S<sub>x</sub></i> dan <i>S<sub>z</sub></i> pasti sekaligus. Keadaan eigen <i>S<sub>x</sub></i> adalah</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>Gambar merangkai tiga magnet. Yang pertama hanya mempertahankan spin atas sepanjang <i>z</i> (separuh atom). Yang kedua, sepanjang <i>x</i>, membelahnya 50/50 dan mempertahankan +<i>x</i> (seperempat). Bila atom-atom itu masih “mengingat” berada di atas sepanjang <i>z</i>, magnet ketiga akan mengirim semuanya ke atas. Ternyata ia membelahnya sama rata lagi, seperdelapan masing-masing: pengukuran <i>S<sub>x</sub></i> menghapus nilai <i>S<sub>z</sub></i>, persis seperti dikatakan komutator.</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "Mengukur x menghapus z",
  },
  {
    kicker: '7.3', title: "Spin dalam medan magnet", sub: "bola Bloch dan presesi Larmor",
    body: `
      <p class="lede">Sampai faktor fase keseluruhan, setiap spinor dapat ditulis dengan dua sudut:</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>sehingga setiap keadaan adalah sebuah titik pada bola, yaitu <b>bola Bloch</b>, dan merupakan spin atas sepanjang arah (θ, φ). Atas dan bawah sepanjang <i>z</i> adalah kutub-kutub yang berlawanan; ±<i>x</i> berada di ekuator. Spin pada gambar dimiringkan θ = ${M.BLOCH.th}°, sehingga pengukuran sepanjang <i>z</i> memberikan atas dengan probabilitas cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)}.</p>
      <p>Dalam medan <b>B</b> sepanjang <i>z</i>, energinya <i>H</i> = −γ<b>B</b>·<b>S</b>, dan spin <b>berpresesi</b>: φ berputar tetap sementara θ tidak berubah, pada frekuensi Larmor</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>untuk elektron dan untuk proton (dalam besarnya; elektron berputar ke arah sebaliknya). Peluang atas dan bawah tidak pernah berubah; hanya fase di antara keduanya yang berubah. Inilah resonansi magnetik: pemindai MRI rumah sakit pada 1.5 T menggerakkan proton dalam air pada ${(M.MRI[0] / 1e6).toFixed(1)} MHz, dan pada 3 T pada ${(M.MRI[1] / 1e6).toFixed(1)} MHz.</p>
      <p>Satu putaran penuh 360° mengubah χ menjadi −χ: spinor memerlukan 720° untuk kembali ke dirinya sendiri. Tanda itu tak terlihat pada satu spin, tetapi muncul dalam interferensi, dan telah diukur dengan neutron pada 1975.</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "Spin berpresesi mengelilingi B",
  },
  {
    kicker: '7.4', title: "Dua spin dan partikel identik", sub: "singlet, triplet, dan asas larangan",
    body: `
      <p class="lede">Dua partikel spin-½ memiliki empat keadaan. Digabungkan, keduanya membentuk <b>triplet</b> spin total <i>S</i> = 1, simetris terhadap pertukaran keduanya, dan <b>singlet</b> <i>S</i> = 0, antisimetris:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>Partikel identik tidak dapat dibedakan bahkan secara prinsip, sehingga pertukarannya hanya dapat mengubah keadaan dengan tanda. Partikel dengan spin bilangan bulat (foton, atom helium-4) adalah <b>boson</b>: simetris. Spin setengah bilangan bulat (elektron, proton, neutron) adalah <b>fermion</b>: antisimetris. Untuk dua partikel dalam kotak, satu pada keadaan 1 dan satu pada keadaan 2:</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>Yang antisimetris lenyap di mana pun <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> (diagonal pada gambar): fermion tidak pernah ditemukan di tempat yang sama dalam keadaan spin yang sama, dan bila keduanya berada pada keadaan yang sama, ψ akan lenyap seluruhnya. Itulah <b>asas larangan Pauli</b> (1925), yang membangun tabel periodik dan menjaga materi agar tidak runtuh. Boson melakukan sebaliknya, dan menumpuk.</p>
      <p><b>Contoh.</b> Peluang keduanya berada di separuh kiri kotak adalah ¼ untuk partikel yang dapat dibedakan. Dengan tumpang tindih ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)}, peluangnya ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)} untuk boson dan ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)} untuk fermion dengan spin yang sama: tarikan dan tolakan efektif, tanpa gaya sama sekali.</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "Fermion menghindari diagonal",
  },
  {
    kicker: '7.5', title: "Keterbelitan dan teorema Bell", sub: "korelasi yang tidak dapat ditandingi teori lokal mana pun",
    body: `
      <p class="lede">Kirim kedua spin sebuah singlet ke arah berlawanan. Tidak ada yang memiliki arah spin sendiri; hanya pasangannya yang memiliki keadaan. Bila diukur sepanjang sumbu yang sama, keduanya selalu berbeda. Bila diukur pada sudut θ satu sama lain:</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>Masing-masing orang sendirian melihat deret acak 50/50 apa pun yang dilakukan yang lain, sehingga tidak ada pesan yang dapat dikirim. Tetapi catatan keduanya, bila dibandingkan kemudian, berkorelasi. Einstein, Podolsky, dan Rosen (1935) berpendapat bahwa hasilnya karena itu pasti telah ditentukan sebelumnya oleh “variabel tersembunyi” yang tidak dimasukkan teori.</p>
      <p>John Bell (1964) menunjukkan bahwa hal ini dapat diuji. Setiap teori variabel tersembunyi lokal memenuhi <b>ketaksamaan CHSH</b> (1969), untuk dua pengaturan di setiap sisi:</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>Mekanika kuantum, dengan <i>a</i> = 0°, <i>a</i>′ = 90°, <i>b</i> = 45°, <i>b</i>′ = 135°, memberikan empat korelasi sebesar 1/√2 dan</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>Pada gambar, kurva merah melengkung menjauhi yang terbaik yang dapat dicapai model lokal sederhana (biru, garis lurus) di mana-mana kecuali 0°, 90°, dan 180°. Percobaan berpihak pada mekanika kuantum: Freedman dan Clauser (1972), kelompok Alain Aspect (1982), yang mengganti pengaturan saat foton sedang melaju, dan pada 2015 tiga uji tanpa celah (Delft, Wina, NIST). Aspect, John Clauser, dan Anton Zeilinger berbagi Hadiah Nobel 2022. (Pada foton, sudutnya dibagi dua: polarisator berjarak 22.5° berperan sebagai 45°.)</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "Kuantum mengalahkan model lokal mana pun",
  },
];

export const PLATES = {
  oven: { text: "Tungku perak yang panas, dan celah yang membentuk atom menjadi berkas tipis.", facts: () => [['atom', "perak, 108 u"]] },
  magnet: { text: "Kutub runcing di atas kutub beralur: medan jauh lebih kuat di dekat tepi runcing, sehingga berubah menurut ketinggian.", facts: () => [["gradien (contoh)", "10 T/cm"]] },
  screen: { text: "Pelat kaca tempat atom mendarat.", facts: () => [] },
  classical: { text: "Yang diramalkan fisika klasik: momen dengan setiap kemiringan, dibelokkan sebesar apa pun dari atas sampai bawah.", facts: () => [] },
  atoms: { text: "Atom perak yang melaju. Masing-masing didorong ke atas atau ke bawah dengan besar yang sama, secara acak.", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "Tempat mereka mendarat: dua titik, spin atas dan spin bawah, masing-masing separuh atom.", facts: () => [["Sz", '±ħ/2'], ["pembelahan (contoh)", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "Tiga magnet Stern–Gerlach: sepanjang z, sepanjang x, dan sepanjang z lagi.", facts: () => [] },
  blocks: { text: "Penghenti berkas: berkas bawah magnet pertama dan berkas −x magnet kedua dibuang.", facts: () => [] },
  detectors: { text: "Pencacah setelah magnet terakhir: atas dan bawah sepanjang z, sama banyak.", facts: () => [['each', "⅛ dari atom"]] },
  beams: { text: "Berkas-berkas, makin tipis karena atom dibuang: 1, ½, ¼, lalu ⅛ dan ⅛.", facts: () => [["setelah z", '½'], ["setelah x", '¼'], ["setelah z", '⅛ + ⅛']] },
  seqatoms: { text: "Atom-atom. Yang tadinya atas sepanjang z lalu +x keluar dari magnet terakhir atas atau bawah sepanjang z secara acak.", facts: () => [["P(atas) di akhir", '0.5']] },
  sphere: { text: "Bola Bloch: setiap titik adalah keadaan “spin atas sepanjang arah itu”. Titik yang berlawanan adalah spin yang berlawanan.", facts: () => [] },
  bfield: { text: "Medan magnet sepanjang z.", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "Lintasan spin: lingkaran pada kemiringan tetap. Peluang atas dan bawah tetap saat ia berputar.", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "Arah spin pada bola, berpresesi mengelilingi B pada frekuensi Larmor.", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "Peluang menemukan keduanya di x₁ dan x₂, untuk keadaan simetris: tertinggi sepanjang diagonal, tempat keduanya bersama.", facts: () => [["keduanya di separuh kiri", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "Hal yang sama untuk keadaan antisimetris: nol di sepanjang diagonal. Fermion identik dengan spin yang sama tidak pernah berada di tempat yang sama.", facts: () => [["keduanya di separuh kiri", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "Garis x₁ = x₂, dan satu titik yang meluncur sepanjang garis itu pada masing-masing permukaan.", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "Sumber pasangan spin dalam keadaan singlet: spin total nol, sehingga sepanjang sumbu bersama mana pun keduanya berlawanan.", facts: () => [] },
  alice: { text: "Penganalisis Alice, tetap sepanjang z. Hasilnya saja merupakan deret acak 50/50.", facts: () => [['a', '0°']] },
  bob: { text: "Penganalisis Bob, diayunkan dari 0° ke 180° dan kembali. Hasilnya saja juga 50/50.", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "Satu pasangan pada satu waktu. Setiap hasil (+ merah, − biru) acak; bila dibandingkan, keduanya sama dengan probabilitas sin²(θ/2).", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "Korelasi kuantum E(θ) = −cos θ, dengan sudut saat ini ditandai.", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "Model lokal sederhana, tempat setiap partikel membawa instruksi: garis lurus. Teorema Bell menyatakan tidak ada model lokal yang dapat mencapai 2√2.", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["batas CHSH", '2']] } },
};
