// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: "Bab 5", title: "Atom", sub: "dari inti ke orbit terkuantisasi hingga gelombang materi",
    body: `
      <p class="lede">Pada tahun 1900 belum ada yang tahu seperti apa bagian dalam atom. Dalam tiga puluh tahun, lima eksperimen membangun gambarannya: inti yang kecil dan berat; cahaya yang dipancarkan hanya pada panjang gelombang tertentu; tingkat energi; elektron yang kehilangan energi hanya dalam paket tetap; dan elektron yang berdifraksi seperti gelombang.</p>
      <p>Gambar ini menunjukkan model Bohr tahun 1913, jembatan di antara kelimanya. Elektron mengitari proton hanya pada orbit tertentu, dengan energi <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup>. Saat melompat turun dari <i>n</i> = 3 ke <i>n</i> = 2, elektron memancarkan satu foton sebesar ${f(M.EX3_E, 2)} eV: garis merah hidrogen pada ${f(M.EX3_L, 0)} nm.</p>
      <p>Model Bohr bukan jawaban akhir, dan mekanika kuantum menggantikan orbitnya dengan fungsi gelombang. Namun model ini memberikan energi hidrogen dengan tepat, dan lewat model inilah gagasan-gagasan tersebut terhubung.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: "Elektron turun dari n = 3 ke n = 2",
  },
  {
    kicker: '5.1', title: "Inti atom", sub: "Hamburan Rutherford",
    body: `
      <p class="lede">J. J. Thomson membayangkan atom sebagai bola bermuatan positif dengan elektron tersebar di dalamnya. Lalu pada 1909 Geiger dan Marsden menembakkan partikel alfa ke lembaran emas setebal beberapa ratus atom. Hampir semuanya menembus lurus, tetapi sekitar 1 dari 8000 terpantul balik lebih dari 90°.</p>
      <p>Muatan yang tersebar tidak mungkin menghasilkan itu. Pada 1911 Rutherford menunjukkan bahwa hasil tersebut hanya cocok jika seluruh muatan positif, dan hampir seluruh massa, berada dalam sebuah <b>inti</b> yang sangat kecil. Sebuah alfa yang lewat dengan parameter tumbukan <i>b</i> ditolak sepanjang hiperbola dan dibelokkan sebesar θ, dengan</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>dengan <i>d</i> adalah jarak terdekat pada tumbukan frontal, saat seluruh energi kinetik telah menjadi energi potensial listrik.</p>
      <p><b>Contoh.</b> Sebuah alfa ${M.RU.K} MeV (muatan 2<i>e</i>) bergerak lurus menuju emas (<i>Z</i> = ${M.RU.Z}). Dengan <i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm:</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>Jadi inti lebih kecil dari 30 fm lebarnya (jari-jari inti emas sekitar ${f(M.RU.R, 0)} fm), dibandingkan atom yang lebarnya sekitar 0.14 nm: sekitar 20,000 kali lebih kecil. Sebuah alfa yang diarahkan dalam jarak <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm dari pusat dibelokkan lebih dari 90°.</p>`,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: "Sebagian besar alfa menembus; beberapa terpantul balik",
  },
  {
    kicker: '5.2', title: "Spektrum garis", sub: "rumus Rydberg",
    body: `
      <p class="lede">Gas panas dari satu unsur tidak berpijar dengan kurva mulus Planck. Gas itu memancarkan cahaya pada beberapa panjang gelombang tajam, sidik jarinya, dan menyerap persis panjang gelombang yang sama dari cahaya yang melewatinya. Garis tampak hidrogen berada pada ${BAL.map(l => f(l, 1)).join(', ')} nm.</p>
      <p>Pada 1885 Balmer menemukan polanya; Rydberg menggeneralisasikannya. Setiap garis hidrogen memenuhi</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>dengan bilangan bulat <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i>. Setiap <i>n<sub>f</sub></i> memberi satu deret: <i>n<sub>f</sub></i> = 1 deret Lyman di ultraviolet, 2 deret Balmer di cahaya tampak, 3 deret Paschen di inframerah. Saat <i>n<sub>i</sub></i> membesar, garis-garisnya merapat menuju suatu batas.</p>
      <p><b>Contoh.</b> Garis Balmer pertama, <i>n<sub>i</sub></i> = 3:</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>Deret Balmer berakhir pada <i>n<sub>i</sub></i> → ∞: λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm. Bilangan bulat dalam rumus cahaya adalah petunjuk bahwa ada sesuatu di dalam atom yang dapat dihitung.</p>`,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: "Tiga deret, masing-masing merapat menuju suatu batas",
  },
  {
    kicker: '5.3', title: "Model Bohr", sub: "Eₙ = −13.6 eV / n²",
    body: `
      <p class="lede">Elektron yang mengorbit mengalami percepatan, dan secara klasik seharusnya memancarkan radiasi, bergerak spiral ke dalam, lalu jatuh ke proton dalam waktu sekitar 10<sup>−11</sup> s. Bohr begitu saja melarangnya. Postulatnya: elektron bergerak hanya pada orbit yang momentum sudutnya merupakan kelipatan bilangan bulat dari ħ = <i>h</i>/2π; di orbit itu elektron tidak memancarkan radiasi; dan elektron memancarkan atau menyerap foton hanya saat melompat di antara orbit-orbit itu, dengan <i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i>.</p>
      <p>Menggabungkan <i>mvr</i> = <i>n</i>ħ dengan gaya Coulomb <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>Keadaan dasar memiliki <i>n</i> = 1, yaitu 13.6 eV di bawah elektron bebas yang diam: itulah energi ionisasi hidrogen. Pada keadaan ini elektron bergerak dengan laju 2.19 × 10<sup>6</sup> m/s, sekitar <i>c</i>/137.</p>
      <p><b>Contoh.</b> Lompatan dari <i>n</i> = 3 ke <i>n</i> = 2:</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>Rumus Bohr sama dengan rumus Rydberg, dengan <i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup> yang diturunkan, bukan dicocokkan. Rumus ini gagal untuk atom dengan lebih dari satu elektron, dan ternyata orbitnya sendiri keliru; namun energinya bertahan dalam mekanika kuantum.</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: "Orbit pada n²a₀, tingkat energi pada −13.6/n²",
  },
  {
    kicker: '5.4', title: "Eksperimen Franck–Hertz", sub: "tingkat energi, lewat tumbukan",
    body: `
      <p class="lede">Spektrum memperlihatkan tingkat energi lewat cahaya. Pada 1914 James Franck dan Gustav Hertz menemukannya dengan menumbukkan elektron ke atom.</p>
      <p>Elektron dari katode panas dipercepat melewati uap raksa menuju sebuah kisi bertegangan <i>V</i>. Setelah kisi, tegangan balik kecil menolak setiap elektron yang energinya tersisa terlalu sedikit, sehingga arus pelat menghitung elektron yang tiba dengan energi berlebih.</p>
      <p>Saat <i>V</i> naik, arus naik, sampai <i>V</i> mencapai ${M.FH.ex} V. Lalu arus turun tajam: elektron dengan ${M.FH.ex} eV kini dapat memberikan energi sebesar itu kepada sebuah atom raksa, mengangkatnya ke keadaan tereksitasi pertama, dan elektron itu tidak punya energi tersisa. Pada ${(2 * M.FH.ex).toFixed(1)} V elektron dapat melakukannya dua kali, pada ${(3 * M.FH.ex).toFixed(1)} V tiga kali. Tumbukan dengan energi lebih kecil bersifat lenting: atom raksa menerima ${M.FH.ex} eV atau tidak sama sekali.</p>
      <p>Atom-atom yang tereksitasi lalu kembali turun dan memancarkan cahaya ultraviolet pada</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>yaitu garis kuat raksa pada 253.7 nm. Celah yang sama, terlihat lewat tumbukan dan lewat cahaya.</p>`,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: "Turun setiap 4.9 volt",
  },
  {
    kicker: '5.5', title: "Gelombang materi", sub: "λ = h/p",
    body: `
      <p class="lede">Jika cahaya, yang adalah gelombang, ternyata terdiri dari partikel, mungkin partikel juga merupakan gelombang. Pada 1924 Louis de Broglie mengusulkan bahwa setiap partikel memiliki panjang gelombang</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Ini menjelaskan aturan Bohr: sebuah orbit diperbolehkan bila bilangan bulat panjang gelombang pas mengelilinginya, 2π<i>r</i> = <i>n</i>λ, yang dengan λ = <i>h</i>/<i>mv</i> tepat menjadi <i>mvr</i> = <i>n</i>ħ. Pada orbit lain, gelombang akan berinterferensi dengan dirinya sendiri dan saling meniadakan.</p>
      <p>Untuk elektron yang dipercepat melalui beda potensial <i>V</i> volt, <i>p</i> = √(2<i>meV</i>) dan λ = 1.226 nm/√<i>V</i>.</p>
      <p><b>Contoh.</b> Pada 1927 Davisson dan Germer menembakkan elektron ${M.DG.V} eV ke kristal nikel dan menemukan pantulan kuat pada ${M.DG.th}°. Panjang gelombang yang diprediksi adalah</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>Dengan memperlakukan deretan atom di permukaan (<i>d</i> = ${M.DG.d} nm) sebagai kisi, puncak itu memerlukan <i>d</i> sin θ = λ: (${M.DG.d})(sin ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm. Elektron berdifraksi.</p>
      <p>Bola bisbol yang dilempar (0.145 kg pada 40 m/s) memiliki λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m: jauh terlalu kecil untuk memperlihatkan efek gelombang apa pun. Gelombang materi baru berarti pada skala atom, tempat ia menjadi pokok bahasan mekanika kuantum.</p>`,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: "Elektron sebagai gelombang",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: "Inti emas, digambar dengan pembesaran yang sangat besar: jari-jarinya sekitar 7 fm, dan berisi 79 proton dan 118 neutron.", facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: "Lingkaran jarak terdekat pada tumbukan frontal: tempat sebuah alfa 7.7 MeV berhenti dan berbalik.", facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ["K → U", `${M.RU.K} MeV`]] },
  alphas: { text: "Partikel alfa yang ditembakkan dengan parameter tumbukan berbeda. Makin dekat bidikannya, makin tajam pembelokannya.", facts: () => [["b untuk 90°", `${f(M.EX1_B90, 1)} fm`], ["b untuk 162°", `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: "Atom Thomson menyebarkan muatan, sehingga tidak ada alfa yang dibelokkan lebih dari sebagian kecil derajat.", facts: () => [] },
  lyman: { text: "Deret Lyman: lompatan turun ke n = 1, semuanya di daerah ultraviolet.", facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: "Deret Balmer: lompatan turun ke n = 2. Empat garis pertamanya tampak.", facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: "Deret Paschen: lompatan turun ke n = 3, di daerah inframerah.", facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: "Orbit Bohr n = 1, 2, 3, dengan jari-jari a₀, 4a₀, 9a₀.", facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: "Proton, inti atom hidrogen.", facts: () => [] },
  electron: { text: "Elektron, dalam keadaan stasioner: momentum sudut nħ, tanpa radiasi.", facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: "Foton dari lompatan 3 → 2: garis Hα.", facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: "Tingkat energi hidrogen, Eₙ = −13.6 eV / n². Nol adalah elektron bebas yang diam.", facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: "Katode, uap raksa, kisi pada +V, dan pelat yang dipertahankan sedikit di bawah potensial kisi.", facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: "Sebuah elektron melintasi tabung. Energinya naik seiring jarak sampai ia dapat mengeksitasi sebuah atom.", facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: "Atom raksa, yang ditumbuk di tempat elektron baru memiliki 4.9 eV.", facts: () => [["keadaan eksitasi pertama", `${M.FH.ex} eV`]] },
  uv: { text: "Foton ultraviolet yang dipancarkan atom-atom tereksitasi.", facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: "Arus pelat terhadap tegangan kisi: puncak-puncak berjarak 4.9 V, masing-masing diikuti penurunan tajam.", facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: "Gelombang de Broglie mengelilingi sebuah orbit, dengan n panjang gelombang utuh. Hanya inilah yang pas tanpa saling meniadakan.", facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: "Permukaan kristal nikel.", facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: "Elektron yang dipercepat melalui 54 V.", facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: "Intensitas hamburan terhadap sudut (digambar sebagai plot polar): puncak pada 50°, seperti yang diprediksi oleh difraksi gelombang 0.167 nm.", facts: () => [['θ', `${M.DG.th}°`], ["d sin θ", `${M.DG_LX.toFixed(3)} nm`]] },
};
