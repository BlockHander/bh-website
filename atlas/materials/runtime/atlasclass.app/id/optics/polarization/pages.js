// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Polarisasi", sub: "arah getar cahaya",
    body: `
      <p class="lede">Cahaya adalah gelombang transversal: medan listriknya berayun tegak lurus terhadap arah rambatnya. Ke arah mana ia berayun adalah polarisasinya, tak terlihat oleh mata dan ada di mana-mana dalam teknologi, dari kacamata hitam sampai setiap layar LCD.</p>
      <p>Pada gambar, cahaya tak terpolarisasi, yang berayun ke segala arah, bertemu dua polarisator. Yang pertama meneruskan setengahnya, kini berayun hanya ke satu arah. Yang kedua, diputar sebesar θ, meneruskan bagian cos² θ dari itu; pada 90° tidak ada yang lolos.</p>
      <p>Bab ini menamai keadaan-keadaan polarisasi, lalu mengikuti bagaimana cahaya menjadi terpolarisasi: melalui polarisator, melalui pemantulan pada sudut Brewster, dalam kristal yang memperlambat satu arah, dan melalui hamburan di langit.</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "Cahaya melalui dua polarisator",
  },
  {
    kicker: '7.1', title: "Keadaan polarisasi", sub: "linear, melingkar, elips",
    body: `
      <p class="lede">Setiap medan yang melintang pada berkas adalah bagian <i>y</i> ditambah bagian <i>z</i>. Masing-masing berayun pada frekuensi cahaya; yang penting adalah seberapa jauh yang satu tertinggal dari yang lain, yaitu fase φ.</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 atau π:</b> kedua bagian naik dan turun bersama, dan medan berayun bolak-balik sepanjang satu garis: polarisasi <b>linear</b>, di sini pada ±45°.</li>
        <li><b>φ = ±π/2</b> dengan bagian-bagian yang sama besar: yang satu berada di puncaknya saat yang lain nol, dan medan berputar dengan panjang tetap: polarisasi <b>melingkar</b>, ujungnya menggambar heliks sepanjang berkas.</li>
        <li>Selain itu: <b>elips</b>, kasus umumnya.</li>
      </ul>
      <p>Pada gambar, φ berputar satu kali penuh dan tampak dari ujung di sebelah kanan melewati ketiganya. Cahaya dari matahari atau bohlam <b>tak terpolarisasi</b>: arahnya berubah secara acak jauh terlalu cepat untuk diikuti, sehingga rata-rata ia tidak punya arah yang diutamakan.</p>
    `,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "Medan sepanjang berkas",
  },
  {
    kicker: '7.2', title: "Polarisator dan hukum Malus", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">Polarisator meneruskan bagian medan yang searah sumbu transmisinya dan menyerap sisanya. Polarisator lembar plastik Edwin Land (sejak 1929) melakukannya dengan molekul panjang yang tersusun sejajar ke satu arah.</p>
      <p>Cahaya terpolarisasi linear pada sudut θ terhadap sumbu mempertahankan bagian <i>E</i> cos θ, dan intensitas sebanding dengan kuadrat medan, sehingga</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>Inilah hukum Malus (Étienne-Louis Malus, 1809). Cahaya tak terpolarisasi, dirata-ratakan terhadap semua arah, kehilangan tepat setengahnya pada polarisator pertama, karena rata-rata cos² θ adalah ½.</p>
      <p>Dua polarisator pada 90° tidak meneruskan apa-apa. Sisipkan yang ketiga di antaranya pada 45° dan cahaya muncul lagi: ½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)}, seperdelapan dari semula. Setiap polarisator tidak hanya menghalangi; ia menetapkan arah baru. Layar LCD bekerja dengan cara ini: kristal cair di antara polarisator yang bersilangan memutar arah cahaya, atau tidak, piksel demi piksel.</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "Hukum Malus",
  },
  {
    kicker: '7.3', title: "Polarisasi oleh pemantulan", sub: "Sudut Brewster",
    body: `
      <p class="lede">Cahaya yang dipantulkan dari kaca atau air dipantulkan secara berbeda untuk kedua bagiannya: <b>s</b>, medan yang melintang pada bidang datang, dan <b>p</b>, medan yang berada di dalamnya.</p>
      <p>Pada satu sudut, bagian p sama sekali tidak dipantulkan, dan cahaya pantul murni terpolarisasi s. David Brewster menemukannya pada 1815:</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>Untuk kaca (<i>n</i> = ${M.BR.n2.toFixed(2)}) θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°, untuk air ${M.TH_B_WATER.toFixed(1)}°. Pada sudut itu, sinar pantul dan sinar bias tepat terpisah 90°: medan p di dalam kaca harus memancar lurus sepanjang arah pantul, yang tidak dapat dilakukan muatan yang berosilasi.</p>
      <p>Pada gambar, sudut bergerak dari ${M.BR.lo}° ke ${M.BR.hi}°. Dari depan tegak lurus, kedua bagian dipantulkan ${(M.R0 * 100).toFixed(0)}%; pada θ<sub>B</sub>, p turun menjadi 0 sementara s ${(f.Rs * 100).toFixed(1)}%. Silau dari jalan atau danau sebagian besar terpolarisasi horizontal karena alasan ini, sehingga kacamata hitam terpolarisasi memiliki sumbu transmisi vertikal.</p>
    `,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "Sudut Brewster",
  },
  {
    kicker: '7.4', title: "Birefringensi dan pelat gelombang", sub: "satu arah lebih lambat daripada yang lain",
    body: `
      <p class="lede">Pada beberapa kristal, cahaya yang terpolarisasi sepanjang satu sumbu merambat lebih lambat daripada sepanjang sumbu lain: kristal itu memiliki dua indeks bias. Indeks kalsit adalah ${M.CC.no.toFixed(3)} dan ${M.CC.ne.toFixed(3)}, begitu berbeda sehingga balok kalsit menampilkan dua bayangan dari apa pun yang dilihat melaluinya.</p>
      <p>Pelat tipis yang dipotong dengan kedua sumbu melintang pada berkas membuat bagian yang lambat tertinggal sebesar fase</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>Kirim cahaya yang terpolarisasi pada 45° terhadap sumbu-sumbunya, sehingga kedua bagian sama besar. <b>Pelat seperempat gelombang</b> (Γ = π/2) mengubahnya menjadi melingkar; <b>pelat setengah gelombang</b> (Γ = π) mengubahnya menjadi linear lagi, terbalik ke diagonal yang lain. Gambar menyapu Γ dari 0 ke π dan kembali.</p>
      <p>Kuarsa hanya berbeda Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)}, sehingga pelat seperempat gelombang untuk cahaya natrium (${M.QZ.lam} nm) setebal ${M.QUARTER.toFixed(1)} µm; pada kalsit tebalnya ${M.QUARTER_CALCITE.toFixed(2)} µm, terlalu tipis untuk dibuat. Polarisasi melingkar adalah cara banyak kacamata bioskop 3D mengirim gambar yang berbeda ke tiap mata.</p>
    `,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "Pelat gelombang",
  },
  {
    kicker: '7.5', title: "Polarisasi oleh hamburan", sub: "langit biru, senja merah",
    body: `
      <p class="lede">Cahaya matahari menggerakkan elektron pada setiap molekul udara bergetar sepanjang medannya. Muatan yang bergetar memancarkan ke segala arah kecuali sepanjang garis geraknya sendiri.</p>
      <p>Molekul jauh lebih kecil daripada panjang gelombang, sehingga mereka menghamburkan sebanding dengan 1/λ⁴ (Lord Rayleigh, 1871). Cahaya biru pada 450 nm dihamburkan ${M.BLUE_RED.toFixed(2)} kali lebih kuat daripada merah pada 700 nm, dan langit tampak biru. (Cahaya matahari memiliki lebih sedikit ungu, dan mata kita kurang peka terhadapnya, sehingga langit tidak tampak ungu.) Saat matahari terbenam, cahaya melintasi begitu banyak udara sehingga sebagian besar birunya dihamburkan keluar di perjalanan, menyisakan merah.</p>
      <p>Lihatlah langit pada 90° dari matahari: cahaya yang mencapaimu hanya dapat berasal dari getaran yang melintang pada garis pandangmu, sehingga ia sangat terpolarisasi. Pada gambar, cahaya yang dihamburkan lurus ke atas hanya berayun sepanjang <i>z</i>. Putar kacamata hitam terpolarisasi sambil memandang ke sana dan langit menggelap; lebah madu membaca pola ini untuk bernavigasi.</p>
    `,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: "Hamburan Rayleigh",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: "Bagian y medan listrik, gelombang kosinus sepanjang berkas.", facts: () => [] },
  eZ: { text: "Bagian z, gelombang yang sama yang digeser mundur sebesar fase φ.", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "Medan total di setiap titik sepanjang berkas: bagian y dan z dijumlahkan sebagai anak panah.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "Berkas dilihat dari ujung: lintasan yang digambar ujung medan dalam satu siklus. Sebuah garis, lingkaran, atau elips.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "Cahaya tak terpolarisasi, medannya berayun ke arah-arah yang berubah secara acak.", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "Polarisator pertama, sumbu transmisinya vertikal. Ia meneruskan setengah cahaya tak terpolarisasi.", facts: () => [['passes', "½ I₀"]] },
  between: { text: "Cahaya di antara kedua polarisator: terpolarisasi linear sepanjang sumbu pertama.", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "Polarisator kedua (analisator), diputar θ dari yang pertama.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "Cahaya yang melewati keduanya: terpolarisasi sepanjang sumbu kedua, dengan intensitas ½ I₀ cos² θ.", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "Hukum Malus: intensitas yang melewati kedua polarisator terhadap sudut di antara keduanya.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `Kaca, n = ${M.BR.n2.toFixed(2)}.`, facts: () => [["Sudut Brewster", deg(M.TH_B)]] },
  incident: { text: "Cahaya tak terpolarisasi yang datang: bagian s (keluar dari halaman) dan p (di dalam halaman) yang sama besar.", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "Cahaya pantul. Bagian p-nya lenyap pada sudut Brewster, sehingga ia murni terpolarisasi s.", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s dipantulkan", pct(r.Rs)], ["p dipantulkan", pct(r.Rp)]]; }) },
  refracted: { text: "Cahaya yang memasuki kaca, dibelokkan mendekati garis normal oleh hukum Snell.", facts: s => fx(s, 'brewster', c => [["sudut bias", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "Bagian cahaya s dan p yang dipantulkan dari udara ke kaca pada setiap sudut (persamaan Fresnel). Kurva p menyentuh nol pada sudut Brewster.", facts: () => [['head-on', pct(M.R0)], ["p nol pada", deg(M.TH_B)]] },
  plate: { text: "Pelat gelombang: sepotong kristal birefringen dengan kedua sumbunya melintang pada berkas.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["tebal kuarsa", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "Sumbu cepat (merah) dan sumbu lambat (biru). Cahaya yang terpolarisasi sepanjang sumbu lambat tertinggal.", facts: () => [["kuarsa, cepat", `n = ${M.QZ.no}`], ["kuarsa, lambat", `n = ${M.QZ.ne}`]] },
  inLight: { text: "Cahaya yang datang, terpolarisasi linear pada 45° terhadap sumbu-sumbunya.", facts: () => [] },
  outLight: { text: "Cahaya yang keluar: bagian lambatnya tertunda sebesar Γ.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "Cahaya yang keluar, dilihat dari ujung: garis pada Γ = 0, lingkaran pada seperempat gelombang, diagonal yang lain pada setengah gelombang.", facts: () => [["kuarsa seperempat gelombang", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "Cahaya matahari, tak terpolarisasi: medannya sepanjang y dan sepanjang z dalam bagian yang sama.", facts: () => [] },
  molecule: { text: "Molekul udara, sekitar seribu kali lebih kecil daripada panjang gelombang. Elektronnya bergetar mengikuti medan dan memancarkan cahaya.", facts: () => [] },
  scatterUp: { text: "Cahaya yang dihamburkan lurus ke atas. Getaran y tidak dapat memancar sepanjang garisnya sendiri, sehingga hanya bagian z yang datang ke arah ini: terpolarisasi.", facts: () => [] },
  forward: { text: "Berkas yang terus berjalan, dengan sedikit birunya terhambur keluar.", facts: () => [] },
  scatterPlot: { text: "Hamburan Rayleigh terhadap panjang gelombang, dibandingkan dengan cahaya merah pada 700 nm.", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
