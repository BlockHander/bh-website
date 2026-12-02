// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Fungsi trigonometri dan polar", sub: "berputar, lalu berputar lagi",
    body: `
      <p class="lede">Sebuah titik bergerak mengelilingi lingkaran. Tingginya naik, turun, dan naik lagi, berulang selamanya. Fungsi yang menggambarkan tinggi dan lebar itu adalah <b>sinus</b> dan <b>kosinus</b>, dan segala hal dalam bab ini tumbuh dari keduanya.</p>
      <p>Gambar memutar sebuah titik mengelilingi <b>lingkaran satuan</b> (jari-jari 1). Tingginya, yang dibawa ke kanan, menggambar grafik ${tex.inline(String.raw`y = \sin\theta`)} terhadap sudut θ: naik sampai 1 pada seperempat putaran, kembali ke 0 pada setengah putaran, turun sampai −1, dan kembali ke awal setelah satu putaran penuh, θ = 2π.</p>
      <p>Bab ini membangun fungsi trigonometri dari lingkaran (3.1–3.4), membentuknya menjadi <b>sinusoida</b> yang memodelkan pasang surut, roda, dan musim (3.5–3.7), menambahkan tangen, invers, dan kebalikan (3.8–3.11), serta identitas yang menghubungkannya (3.12). Bab ini ditutup dengan <b>koordinat kutub</b>, tempat sebuah titik dinamai dengan jarak dan sudutnya, dan kurva yang digambarnya (3.13–3.15).</p>
      <p>Ini adalah Unit 3 AP Precalculus, sekitar 30–35% ujian.</p>`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "Lingkaran satuan dan kurva sinus",
  },
  {
    kicker: '3.1', title: "Fenomena periodik", sub: "pola yang sama, berulang-ulang",
    body: `
      <p class="lede">Fungsi bersifat <b>periodik</b> jika keluarannya berulang pada selang yang teratur: ada bilangan positif <i>k</i> dengan <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>) untuk setiap <i>x</i>. <i>k</i> terkecil yang demikian adalah <b>periode</b>-nya.</p>
      <p>Pasang surut, lama siang hari, detak jantung, dan roda yang berputar semuanya periodik. Satu periode grafik, sebuah <b>siklus</b>, menentukan seluruh fungsi: setiap siklus lain adalah salinan yang digeser kelipatan periode.</p>
      <p>Gambar menggambar grafik ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)}, dengan periode ${M.PER.P}. Bagian merah adalah satu siklus; kedua titik merah, berjarak ${M.PER.P}, selalu berada pada tinggi yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>Apa pun yang terjadi dalam satu siklus terjadi di setiap siklus. <i>g</i> mencapai maksimum ${g(M.G1MAX)} pada <i>x</i> = 2/3, sehingga juga pada 2/3 + 4<i>k</i> untuk setiap bilangan bulat <i>k</i>. Interval tempat fungsi naik atau turun, dan tempat cekung ke atas atau ke bawah, berulang dengan cara yang sama. Begitu pula laju perubahan rata-rata: pada interval mana pun sepanjang satu periode penuh nilainya 0, karena fungsi berakhir di tempat ia memulai.</p>`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "Satu siklus, berulang",
  },
  {
    kicker: '3.2', title: "Sinus, kosinus, dan tangen", sub: "sudut, diukur dalam jari-jari",
    body: `
      <p class="lede">Sudut dalam <b>posisi baku</b> dimulai dari sumbu-<i>x</i> positif dan berputar berlawanan arah jarum jam (searah jarum jam untuk sudut negatif) menuju <b>sinar terminal</b>-nya. Ukurannya dalam <b>radian</b> adalah busur yang dipotongnya, diukur dalam jari-jari.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>Pada lingkaran satuan, panjang busur biru adalah θ itu sendiri; pada lingkaran berjari-jari ${R2} busur merah ${R2} kali lebih panjang. Untuk <b>θ = ${X2}</b> radian busur merahnya ${g(M.arc(R2, X2))}, dan ${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}°.</p>
      <p>Di tempat sinar terminal bertemu lingkaran berjari-jari <i>r</i>, di titik (<i>x</i>, <i>y</i>), ketiga perbandingan itu tidak bergantung pada <i>r</i>, karena segitiga-segitiganya sebangun:</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>Pada θ = ${X2} dengan jari-jari ${R2}, titiknya adalah (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}), sehingga sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)} dan cos ${X2} = ${f(Math.cos(X2), 3)}. Pada lingkaran satuan, <i>r</i> = 1 dan titiknya tak lain (cos θ, sin θ). Tangen adalah gradien sinar terminal.</p>
      <p>Sudut yang berbeda sejumlah bulat putaran, θ dan θ + 2π<i>k</i>, memiliki sinar terminal yang sama, sehingga sinus, kosinus, dan tangennya sama.</p>`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "Sudut sebagai busur, dalam jari-jari",
  },
  {
    kicker: '3.3', title: "Nilai fungsi sinus dan kosinus", sub: "sudut-sudut istimewa, dan tandanya",
    body: `
      <p class="lede">Untuk beberapa sudut, nilai eksaknya berasal dari dua segitiga: segitiga 45°–45°–90° (sisi 1, 1, √2) dan segitiga 30°–60°–90° (sisi 1, √3, 2), digambar dengan sisi miring 1 di dalam lingkaran satuan.</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sin θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tan θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>Setiap sudut istimewa lainnya memakai ulang bilangan-bilangan ini. <b>Sudut acuan</b>-nya adalah sudut lancip antara sinar terminalnya dan sumbu-<i>x</i>; nilainya mengikuti ukuran sudut itu, dan tanda koordinat titik mengikuti kuadrannya.</p>
      <p><b>Contoh.</b> θ = ${p(M.VAL_EX)} berakhir di kuadran II, dengan sudut acuan ${p(M.refAngle(M.VAL_EX))}. Di sana <i>x</i> &lt; 0 dan <i>y</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>Tanda menurut kuadran: di I ketiganya positif; di II hanya sinus; di III hanya tangen; di IV hanya kosinus. Dan karena titiknya berada pada lingkaran satuan, setiap sudut memiliki ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)}, sehingga kedua nilainya terletak di [−1, 1].</p>`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "Titik-titik istimewa lingkaran satuan",
  },
  {
    kicker: '3.4', title: "Grafik fungsi sinus dan kosinus", sub: "lingkaran, dibentangkan",
    body: `
      <p class="lede">Saat θ bertambah, titik pada lingkaran satuan berputar terus-menerus. Koordinat-<i>y</i>-nya, digambar terhadap θ, adalah kurva sinus; koordinat-<i>x</i>-nya adalah kurva kosinus.</p>
      <p>Kedua fungsi menerima setiap masukan real dan menghasilkan keluaran di [−1, 1]. Keduanya berperiode 2π. Bedanya ada pada tempat siklus dimulai:</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sin <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>Baca irisan gambar di <i>x</i> mana pun: titik merah adalah sin <i>x</i>, titik biru cos <i>x</i>. Di tempat salah satunya maksimum atau minimum, yang lain bernilai 0.</p>
      <ul class="rules">
        <li><b>Sinus fungsi ganjil</b>: sin(−<i>x</i>) = −sin <i>x</i>, grafik simetris terhadap titik asal.</li>
        <li><b>Kosinus fungsi genap</b>: cos(−<i>x</i>) = cos <i>x</i>, grafik simetris terhadap sumbu-<i>y</i>.</li>
        <li>Sinus naik pada (−π/2, π/2), saat titik mendaki sisi kanan lingkaran, dan turun pada (π/2, 3π/2); kosinus turun pada (0, π) dan naik pada (π, 2π).</li>
      </ul>
      <p>Masing-masing periodik: pembuat nol sinus berada di <i>k</i>π, maksimumnya di π/2 + 2<i>k</i>π; pembuat nol kosinus di π/2 + <i>k</i>π, maksimumnya di 2<i>k</i>π.</p>`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "sin x dan cos x, berdampingan",
  },
  {
    kicker: '3.5', title: "Fungsi sinusoida", sub: "amplitudo, garis tengah, periode",
    body: `
      <p class="lede"><b>Fungsi sinusoida</b> adalah transformasi apa pun dari sinus. Kosinus salah satunya: ia adalah sinus yang digeser π/2 ke kiri, ${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}.</p>
      <p>Setiap sinusoida berosilasi di antara maksimum dan minimum. Cirinya:</p>
      <ul class="rules">
        <li><b>Garis tengah</b>: garis mendatar tepat di tengah keduanya, ${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}.</li>
        <li><b>Amplitudo</b>: jarak dari garis tengah ke maksimum, ${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}.</li>
        <li><b>Periode</b>: panjang satu siklus; <b>frekuensi</b> adalah 1/periode, yaitu banyaknya siklus per satuan masukan.</li>
      </ul>
      <p><b>Contoh.</b> Sinusoida pada gambar memiliki maksimum ${M.SIN5.max} dan minimum ${M.SIN5.min}, dan berulang setiap ${M.SIN5.P}. Jadi garis tengahnya <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D}, amplitudonya (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A}, frekuensinya 1/${M.SIN5.P}, dan</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>Ikuti garis singgung merah. Di atas garis tengah grafik cekung ke bawah; di bawahnya, cekung ke atas. Kecekungan berubah, di sebuah <b>titik belok</b>, setiap kali grafik memotong garis tengah, yang juga tempat grafik paling curam.</p>`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "Garis tengah, amplitudo, dan periode sebuah sinusoida",
  },
  {
    kicker: '3.6', title: "Transformasi fungsi sinusoida", sub: "empat bilangan membentuk setiap gelombang",
    body: `
      <p class="lede">Setiap sinusoida dapat ditulis ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)} (atau yang sama dengan kosinus). Setiap bilangan punya satu tugas:</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> adalah amplitudo, regangan vertikal; <i>a</i> &lt; 0 juga mencerminkan grafik terhadap garis tengahnya.</li>
        <li><b><i>b</i></b> adalah penekanan horizontal: periodenya menjadi ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)}.</li>
        <li><b><i>h</i></b> adalah pergeseran fase: siklus yang dulu mulai di 0 kini mulai di <i>x</i> = <i>h</i>.</li>
        <li><b><i>d</i></b> adalah pergeseran vertikal: garis tengahnya <i>y</i> = <i>d</i>.</li>
      </ul>
      <p>CED menuliskan hal yang sama sebagai ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)}, dengan <i>c</i> = −<i>h</i>. Gambar mengubah ${tex.inline(String.raw`\sin x`)} abu-abu menjadi kurva merah satu bilangan demi satu:</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>Amplitudo ${M.EX6.a}, periode 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)}, pergeseran fase ${p(M.EX6.c)} ke kanan, garis tengah <i>y</i> = ${M.EX6.d}. Jadi daerah hasilnya [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}], satu siklus dimulai di (${p(M.EX6.c)}, ${M.EX6.d}), dan maksimum pertama terjadi seperempat periode kemudian, di <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)}: <i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}.</p>
      <p>Perhatikan urutan di dalamnya: ${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} menggeser sejauh π/4, bukan π/2. Faktorkan <i>b</i> terlebih dahulu.</p>`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "sin x, diregangkan, ditekan, digeser, dan diangkat",
  },
  {
    kicker: '3.7', title: "Konteks sinusoida dan pemodelan data", sub: "sebuah roda, ditulis sebagai fungsi",
    body: `
      <p class="lede">Apa pun yang berulang dengan mulus dapat dimodelkan dengan sinusoida. Baca maksimum, minimum, periode, dan tempat siklus dimulai, maka keempat bilangan itu menyusul.</p>
      <p><b>Contoh.</b> Bianglala berjari-jari ${W.R} m memiliki pusat ${W.C} m di atas tanah dan berputar sekali setiap ${W.P} menit. Seorang penumpang naik di titik terbawah pada <i>t</i> = 0.</p>
      <ul class="rules">
        <li>Terendah ${W.C - W.R} m, tertinggi ${W.C + W.R} m: garis tengah ${W.C}, amplitudo ${W.R}.</li>
        <li>Periode ${W.P} menit, sehingga <i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}.</li>
        <li>Perjalanan dimulai dari minimum, bentuk −cos, sehingga tidak perlu pergeseran fase.</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>Setelah ${W.EX} menit, <i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m. Penumpang berada di atas ${W.LEVEL} m selama ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)}, dari <i>t</i> = ${g(M.ABOVE7[0])} sampai ${g(M.ABOVE7[1])} menit: ${g(M.ABOVE7[1] - M.ABOVE7[0])} menit dalam setiap putaran.</p>
      <p>Dari <b>data</b>, baca bilangan yang sama dari tabel: separuh selisih nilai tertinggi dan terendah adalah amplitudo, rata-ratanya garis tengah, waktu di antara dua puncak adalah periode. Regresi sinusoida pada kalkulator mencocokkannya dengan kuadrat terkecil.</p>`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "Tinggi seorang penumpang, terhadap waktu",
  },
  {
    kicker: '3.8', title: "Fungsi tangen", sub: "gradien yang berlari menuju tak hingga",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} adalah gradien sinar terminal. Perpanjang sinar itu sampai bertemu garis vertikal <i>x</i> = 1: ia bertemu pada tinggi tan θ.</p>
      <p>Saat θ mendekati π/2, sinar berdiri tegak, titik pertemuan naik tanpa batas, dan grafik memiliki <b>asimtot tegak</b>. Di mana pun cos θ = 0, yaitu di θ = π/2 + <i>k</i>π, tangen tidak terdefinisi.</p>
      <ul class="rules">
        <li>Periode π, bukan 2π: θ dan θ + π terletak pada satu garis melalui titik asal, sehingga gradiennya sama.</li>
        <li>Pembuat nol di <i>k</i>π, tempat sin θ = 0; daerah hasil semua bilangan real.</li>
        <li>Naik pada setiap interval di antara asimtot; fungsi ganjil, seperti sinus.</li>
      </ul>
      <p><b>Contoh.</b> ${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}.</p>
      <p>Tangen bertransformasi seperti sinus: ${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} berperiode ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)}. Jadi ${tex.inline(String.raw`y = 2\tan(3x)`)} berperiode π/3 dan berasimtot di <i>x</i> = π/6 + <i>k</i>π/3.</p>`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "Sinar bertemu x = 1 di tan θ",
  },
  {
    kicker: '3.9', title: "Fungsi trigonometri invers", sub: "dari sebuah nilai kembali ke sudut",
    body: `
      <p class="lede">Sinus mengambil setiap nilai di [−1, 1] tak terhingga kali, sehingga ia tidak punya invers apa adanya. Pertahankan satu bagian yang mengambil setiap nilai satu kali, dan bagian itu dapat dibalik.</p>
      ${rows(['', "daerah asal terbatas", 'inverse', "daerah asalnya", "daerah hasilnya"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "semua bilangan real", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)} (juga ${tex.inline(String.raw`\sin^{-1}x`)}) adalah sudut di [−π/2, π/2] yang sinusnya <i>x</i>. Grafiknya adalah bagian sinus yang dipertahankan lalu dicerminkan terhadap <i>y</i> = <i>x</i>: pada gambar, setiap titik hitam (θ, sin θ) memiliki kembaran merah (sin θ, θ).</p>
      <p><b>Contoh.</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>Invers hanya membatalkan daerah hasilnya sendiri: ${tex.inline(String.raw`\sin(\arcsin x) = x`)} untuk setiap <i>x</i> di [−1, 1], tetapi ${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)}, bukan 5π/6.</p>`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "arcsin sebagai bagian sinus yang dicerminkan",
  },
  {
    kicker: '3.10', title: "Persamaan dan pertidaksamaan trigonometri", sub: "setiap sudut yang memenuhi",
    body: `
      <p class="lede">Persamaan seperti sin <i>x</i> = <i>k</i> menanyakan di mana kurva memotong taraf <i>y</i> = <i>k</i>. Pada satu periode biasanya ada dua jawaban; pada seluruh bilangan real, tak terhingga banyaknya.</p>
      <p><b>Contoh.</b> Selesaikan ${tex.inline(String.raw`2\sin x - 1 = 0`)} pada [0, 2π). Maka sin <i>x</i> = ${M.EQ.EX}. Invers memberi satu jawaban, arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))}; simetri lingkaran memberi yang lain, π − π/6:</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>Pada seluruh bilangan real, tambahkan putaran penuh: ${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} atau ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)} untuk setiap bilangan bulat <i>k</i>.</p>
      <p><b>Pertidaksamaan</b> menanyakan di mana kurva berada di atas atau di bawah taraf. Di antara kedua titik potong, sinus berada di atas ${M.EQ.EX}, sehingga pada [0, 2π)</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>Pada gambar, taraf bergerak; titik merah adalah penyelesaian sin <i>x</i> = <i>k</i>, batang biru adalah penyelesaian sin <i>x</i> ≥ <i>k</i>.</p>
      <p>Persamaan kuadrat dalam sinus difaktorkan seperti kuadrat mana pun: ${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)}, sehingga sin <i>x</i> = 1 (<i>x</i> = π/2) atau sin <i>x</i> = −1/2 (<i>x</i> = 7π/6, 11π/6): tiga penyelesaian di [0, 2π).</p>`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sin x = k, dan sin x ≥ k",
  },
  {
    kicker: '3.11', title: "Fungsi sekan, kosekan, dan kotangen", sub: "satu per masing-masing",
    body: `
      <p class="lede">Kebalikan dari ketiga fungsi itu melengkapi himpunannya:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>Kebalikan tidak terdefinisi di tempat fungsi asalnya 0, dan besar di tempat fungsi asalnya kecil. Jadi sekan memiliki asimtot tegak di mana pun cos θ = 0, dan di tempat cos θ = ±1 kedua grafik bersentuhan. Karena |cos θ| ≤ 1, |sec θ| ≥ 1: sekan tidak pernah bernilai tepat di antara −1 dan 1.</p>
      ${rows(['', "tidak terdefinisi di", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "semua bilangan real", 'π']])}
      <p><b>Contoh.</b> ${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}, ${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}, ${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}. Dan ${tex.inline(String.raw`\sec\theta = 2`)} memiliki penyelesaian yang sama dengan cos θ = 1/2: θ = π/3 + 2π<i>k</i> atau 5π/3 + 2π<i>k</i>.</p>
      <p>Kosekan adalah sekan yang digeser π/2, seperti sinus adalah kosinus yang digeser. Kotangen turun pada setiap interval di antara asimtotnya, kebalikan dari tangen.</p>`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "Representasi setara fungsi trigonometri", sub: "identitas: fungsi yang sama, ditulis ulang",
    body: `
      <p class="lede"><b>Identitas</b> adalah persamaan yang benar untuk setiap masukan tempat kedua ruasnya terdefinisi. Yang pertama langsung berasal dari lingkaran satuan: titik (cos θ, sin θ) berjarak 1 dari titik asal.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>(Bagi yang pertama dengan cos² θ, atau sin² θ, untuk dua yang lain.) Pada gambar, sin² <i>x</i> merah dan cos² <i>x</i> biru bertukar tempat, tetapi batang bertumpuk selalu mencapai 1.</p>
      <p><b>Identitas jumlah sudut</b> dan identitas <b>sudut ganda</b> yang mengikutinya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>Contoh.</b> sin θ = 3/5 dengan θ di kuadran II. Maka cos² θ = 1 − 9/25 = 16/25, dan kosinus negatif di sana, sehingga cos θ = ${g(M.ID.c)} = −4/5. Maka sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)}, dan cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)}.</p>
      <p>Dan sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)}. Identitas juga menulis ulang persamaan menjadi bentuk yang bisa diselesaikan: ${tex.inline(String.raw`\cos 2x = \sin x`)} menjadi ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)}, kuadrat dalam sin <i>x</i>.</p>`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sin² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "Trigonometri dan koordinat kutub", sub: "sebuah jarak dan sebuah sudut",
    body: `
      <p class="lede">Sebuah titik dapat dinamai dengan jaraknya dari titik asal (<b>kutub</b>) dan sudut sinarnya: <b>koordinat kutub</b> (<i>r</i>, θ). Trigonometri pada 3.2 mengubah di antara kedua sistem.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>Kutub ke Kartesius.</b> (3, ${p(M.POL.EX)}) adalah (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)}).</p>
      <p><b>Kartesius ke kutub.</b> (${M.RECT13[0]}, ${M.RECT13[1]}): <i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)}; tan θ = −1, dan titik berada di kuadran II, sehingga θ = ${p(M.toPolar(...M.RECT13)[1])}, bukan −π/4. Selalu periksa kuadrannya.</p>
      <p>Sebuah titik punya banyak nama: (<i>r</i>, θ + 2π<i>k</i>) adalah titik yang sama, begitu pula (−<i>r</i>, θ + π). <b><i>r</i> negatif</b> berarti melangkah mundur, ke sinar yang berlawanan dengan θ: pada gambar, titik biru (${M.POL.NEG}, θ) selalu berseberangan dengan titik merah terhadap kutub.</p>
      <p><b>Bilangan kompleks.</b> <i>a</i> + <i>bi</i> adalah titik (<i>a</i>, <i>b</i>) pada bidang kompleks, sehingga juga punya bentuk kutub, ${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}. Misalnya ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}: <i>r</i> = √(1 + 3) = 2 dan θ = arctan √3 = π/3.</p>`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "Titik (3, θ) dan (−2, θ)",
  },
  {
    kicker: '3.14', title: "Grafik fungsi kutub", sub: "r sebagai fungsi θ",
    body: `
      <p class="lede">Fungsi kutub <i>r</i> = <i>f</i>(θ) memberi jarak untuk setiap sudut. Gambarlah dengan menyapu θ dan melangkah keluar sejauh <i>r</i> di sepanjang setiap sinar, atau bacalah dari grafik biasa <i>r</i> terhadap θ di sampingnya.</p>
      <p><b>Contoh.</b> ${tex.inline(String.raw`r = 3\sin 2\theta`)}:</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>Dari θ = 0 sampai π/2, <i>r</i> tumbuh dari 0 sampai 3 (pada θ = π/4) lalu mengecil kembali: satu kelopak, di kuadran I. Dari π/2 sampai π, <i>r</i> negatif, sehingga setiap titik mendarat pada sinar yang berlawanan: kelopak kedua berada di kuadran IV, bukan II. Seluruhnya empat kelopak, dari 0 sampai 2π.</p>
      <p>Keluarga kurva yang perlu diketahui:</p>
      <ul class="rules">
        <li><b>Lingkaran</b>: <i>r</i> = <i>a</i> (berpusat di kutub), <i>r</i> = <i>a</i> cos θ atau <i>a</i> sin θ (melalui kutub).</li>
        <li><b>Mawar</b>: <i>r</i> = <i>a</i> sin <i>n</i>θ atau <i>a</i> cos <i>n</i>θ, kelopak sepanjang |<i>a</i>|: <i>n</i> kelopak untuk <i>n</i> ganjil, 2<i>n</i> untuk <i>n</i> genap.</li>
        <li><b>Limason</b>: <i>r</i> = <i>a</i> + <i>b</i> cos θ: lekukan atau bentuk oval bila |<i>a</i>| &gt; |<i>b</i>|, kardioid bila |<i>a</i>| = |<i>b</i>|, simpul dalam bila |<i>a</i>| &lt; |<i>b</i>| (3.15).</li>
      </ul>`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "Mawar r = 3 sin 2θ",
  },
  {
    kicker: '3.15', title: "Laju perubahan pada fungsi kutub", sub: "menuju kutub, atau menjauh",
    body: `
      <p class="lede">Untuk <i>r</i> = <i>f</i>(θ), tanda <i>r</i> dan arah perubahannya menunjukkan apakah titik bergerak menuju kutub atau menjauhinya.</p>
      <ul class="rules">
        <li><i>r</i> positif dan bertambah, atau negatif dan berkurang: jarak |<i>r</i>| dari kutub <b>bertambah</b>.</li>
        <li><i>r</i> positif dan berkurang, atau negatif dan bertambah: jaraknya <b>berkurang</b>.</li>
      </ul>
      <p>Anak panah merah pada gambar menunjukkannya: mengarah keluar saat jarak bertambah, ke dalam saat jarak mengecil. Di tempat <i>r</i> memiliki maksimum relatif (positif) atau minimum relatif (negatif), titik berada pada jarak terjauh relatif.</p>
      <p><b>Laju perubahan rata-rata</b> <i>r</i> pada [<i>a</i>, <i>b</i>] adalah gradien sekan pada grafik <i>r</i>–θ, dalam satuan <i>r</i> per radian. Pada ${tex.inline(String.raw`r = 1 + 2\cos\theta`)}:</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>Itu sekitar ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)} per radian. Pada [0, π/2], <i>r</i> positif dan berkurang: titik bergerak menuju kutub. Pada [2π/3, π], <i>r</i> turun dari 0 ke −1, laju rata-rata −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)}: negatif dan berkurang, sehingga titik bergerak <i>menjauhi</i> kutub, menggambar simpul dalam.</p>
      <p>Laju rata-rata juga menaksir nilai: di dekat θ = 0, <i>r</i> berubah sekitar −4/π per radian pada interval itu, sehingga <i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2. (Nilai sebenarnya 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)}; lajunya tidak konstan.)</p>`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ: menuju kutub, atau menjauh",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "Lingkaran satuan: setiap titik padanya berjarak 1 dari titik asal, sehingga x² + y² = 1. Kelilingnya 2π, jadi sudut dalam radian adalah busur yang dipotongnya.", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "Titik pada sudut θ di lingkaran satuan adalah (cos θ, sin θ). Kaki merah adalah tingginya, sin θ.", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sin θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "Fungsi sinus: sudut masuk, tinggi keluar. Satu putaran penuh titik, 2π, adalah satu siklus grafik.", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "Garis abu-abu membawa tinggi titik ke seberang: titik merah pada grafik berada di (θ, sin θ).", facts: s => [['θ', ang(s.open)], ["sin θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sin(πx/2) + sin(πx): bukan gelombang sinus sederhana, tetapi periodik. Setiap 4 satuan ia berulang persis.", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "Satu siklus: grafik pada interval mana pun sepanjang 4. Kedua titik merah berjarak 4, sehingga selalu berada pada tinggi yang sama.", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "Periode adalah k terkecil dengan g(x + k) = g(x) untuk semua x. Di sini k = 4: geser grafik sejauh 4 dan ia jatuh tepat di atas dirinya.", facts: () => [['period', `${M.PER.P}`], ["laju rata-rata selama satu periode", '0']] },
  // 3.2
  radCircles: { text: "Lingkaran berjari-jari 1 dan 2.5 dengan pusat yang sama. Satu sudut memotong busur dengan panjang berbeda pada keduanya, sebanding dengan jari-jarinya.", facts: () => [['radii', `1 dan ${R2}`]] },
  radRay: { text: "Sinar terminal sudut. Di tempat ia bertemu lingkaran berjari-jari r, titik (x, y) memberi sin θ = y/r, cos θ = x/r, dan tan θ = y/x.", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "Busur yang dipotong sudut. Pada lingkaran satuan (biru) panjang busurnya θ; pada jari-jari 2.5 (merah) panjangnya 2.5θ. Radian mengukur sudut dalam jari-jari: θ = s/r.", facts: s => [['θ', ang(s.rad)], ["dalam derajat", `${f(M.deg(s.rad), 1)}°`], ["busur merah", f(M.arc(R2, s.rad))]] },
  radTri: { text: "Segitiga siku-siku di bawah titik: kaki |x| dan |y|, sisi miring r. Sebangun untuk setiap jari-jari, sehingga perbandingannya hanya bergantung pada θ.", facts: s => [["y/r = sin θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "Lingkaran satuan. Titik padanya pada sudut θ adalah (cos θ, sin θ), itulah sebabnya kedua nilainya terletak di [−1, 1].", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "Enam belas sudut istimewa: kelipatan π/6 dan π/4. Koordinatnya dibangun dari 1/2, √2/2, dan √3/2, dengan tanda yang ditentukan kuadran.", facts: () => [['count', `${M.SPECIAL.length}`], ["di kuadran I", "π/6, π/4, π/3"]] },
  valPt: { text: "Titik pada sudut θ. Sudut acuannya, sudut lancip antara sinarnya dan sumbu-x, menentukan besar koordinatnya.", facts: s => [['θ', ang(s.val)], ["sudut acuan", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ adalah x titik (biru), sin θ adalah y-nya (merah). Masing-masing negatif bila kakinya mengarah ke kiri atau ke bawah.", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sin θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sin x: pembuat nol di kπ, maksimum 1 di π/2 + 2kπ, minimum −1 di 3π/2 + 2kπ. Ganjil: simetris terhadap titik asal.", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x: kurva sinus yang digeser π/2 ke kiri. Maksimum 1 di 2kπ, pembuat nol di π/2 + kπ. Genap: simetris terhadap sumbu-y.", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "Irisan vertikal pada satu masukan: titik merah adalah sin x, titik biru cos x. Kuadratnya selalu berjumlah 1.", facts: s => [['x', f(s.graph)], ["sin x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sin(πx/3) + 4, sinusoida dengan maksimum 7, minimum 1, dan periode 6.", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "Garis tengah y = 4, tepat di antara 7 dan 1. Grafik memotongnya setiap setengah periode, di titik beloknya, tempat grafik paling curam.", facts: () => [['midline', `y = ${M.SIN5.D}`], ["titik belok", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "Amplitudo adalah jarak dari garis tengah ke maksimum, 3; periode adalah panjang satu siklus, 6.", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "Garis singgung menunggangi kurva. Di atas garis tengah ia berada di atas kurva (cekung ke bawah); di bawahnya, di bawah kurva (cekung ke atas).", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sin x, fungsi induk: amplitudo 1, periode 2π, garis tengah y = 0, siklus dimulai di 0.", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "Sinusoida yang bertransformasi. a menentukan amplitudo, b periode 2π/b, h tempat siklus dimulai, d garis tengah.", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "Garis tengah y = d, dan titik (h, d) tempat siklus dimulai: pada garis tengah, menuju ke atas (untuk a > 0).", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "Roda berjari-jari 20 m, pusat 22 m di atas tanah, satu putaran setiap 8 menit. Tinggi penumpang adalah sinusoida terhadap waktu.", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "Penumpang, naik di titik terbawah. Batang merah adalah tinggi h(t), dibawa ke seberang menuju grafik.", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8): garis tengah 22, amplitudo 20, periode 8. Kosinus negatif karena perjalanan dimulai dari minimum.", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "Titik-titik yang menentukan model: sebuah minimum dan sebuah maksimum memberi garis tengah dan amplitudo, dua minimum memberi periode.", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "Lingkaran satuan dan garis vertikal x = 1, yang menyinggungnya di (1, 0): garis yang memberi tangen namanya.", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "Sinar terminal, diperpanjang hingga bertemu x = 1. Gradiennya, dan tinggi tempat ia bertemu garis, adalah tan θ = sin θ / cos θ.", facts: s => [['θ', ang(s.tan)], ["tan θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tan x: periode π, pembuat nol di kπ, naik pada setiap cabang, mengambil setiap nilai real satu kali per cabang.", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "Asimtot tegak di tempat cos x = 0: x = ±π/2, ±3π/2, …. Di sana sinar tegak lurus dan tidak pernah bertemu x = 1.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "Sinus yang dibatasi pada [−π/2, π/2] (hitam) mengambil setiap nilai di [−1, 1] tepat satu kali, sehingga punya invers. Sisanya (abu-abu) dikeluarkan.", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsin x: sudut di [−π/2, π/2] yang sinusnya x. Bagian sinus yang dipertahankan, dicerminkan terhadap y = x.", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "Garis y = x. Menukar koordinat setiap titik mencerminkannya terhadap garis ini: begitulah efek pembalikan fungsi pada grafiknya.", facts: () => [['line', "y = x"]] },
  iPair: { text: "Sebuah titik (θ, sin θ) pada sinus dan kembarannya (sin θ, θ) pada arcsin, bayangan cermin terhadap y = x.", facts: s => [['θ', f(s.inv, 3)], ["sin θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "Satu periode sinus, [0, 2π]. Taraf di antara −1 dan 1 memotongnya dua kali pada periode itu.", facts: () => [['period', '2π']] },
  eLevel: { text: "Taraf y = k, dan penyelesaian sin x = k: arcsin k dan π − arcsin k, dibawa ke [0, 2π).", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "Penyelesaian sin x ≥ k: masukan tempat kurva berada pada atau di atas taraf, ditunjukkan sebagai interval biru pada sumbu-x.", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "y = cos x, di antara −1 dan 1. Pembuat nolnya menjadi asimtot sekan; puncak dan lembahnya menjadi tempat keduanya bersentuhan.", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x. Di tempat cos x kecil, sec x besar; nilainya tidak pernah tepat di antara −1 dan 1.", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "Asimtot tegak di x = π/2 + kπ, tempat cos x = 0 dan 1/cos x tidak terdefinisi.", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "Pada satu masukan, cos x (biru) dan kebalikannya sec x (merah). Hasil kalinya selalu 1.", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sin² x: selalu di antara 0 dan 1, dengan periode π. Puncaknya di π/2 + kπ.", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x: sin² x yang digeser π/2. Di tempat yang satu bernilai 1, yang lain bernilai 0.", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1: jumlah sin² x + cos² x, di setiap x. Itulah lingkaran satuan, x² + y² = 1, dalam penyamaran.", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x (biru) dengan sin² x (merah) ditumpuk di atasnya: batangnya selalu mencapai tepat 1.", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "Titik (3, θ): 3 satuan keluar di sepanjang sinar pada sudut θ. Dalam koordinat Kartesius, (3 cos θ, 3 sin θ).", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "Titik (−2, θ): r negatif melangkah mundur, ke sinar yang berlawanan dengan θ. Titik ini sama dengan (2, θ + π).", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "Sudut θ, diukur berlawanan arah jarum jam dari sumbu kutub (sumbu-x positif). Menambah 2π menamai sinar yang sama.", facts: s => [['θ', ang(s.coord)], ["dalam derajat", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sin 2θ: mawar berkelopak empat dengan panjang 3, digambar satu kali saat θ bergerak dari 0 ke 2π.", facts: () => [['petals', '4'], ["r terpanjang", `${M.ROSE.A} pada θ = π/4`]] },
  roseTrace: { text: "Titik pada sudut θ, dengan bagian yang baru saja digambarnya. Saat r negatif, titik berada pada sinar yang berlawanan dengan θ (abu-abu).", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "r terhadap θ pada sumbu biasa: gelombang sinus berperiode π. Setiap lengkung di atas sumbu adalah kelopak pada sinarnya sendiri; setiap lekukan di bawah adalah kelopak di sisi yang berlawanan.", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ, sebuah limason. r = 3 pada θ = 0; r = 0 pada θ = 2π/3 dan 4π/3; di antara keduanya r negatif dan menggambar simpul dalam.", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "Titik dan jaraknya |r| dari kutub. Anak panah merah mengarah keluar saat |r| bertambah, ke dalam saat mengecil.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "r = 1 + 2 cos θ terhadap θ. Di tempat grafik berada di atas sumbu dan naik, atau di bawah dan turun, titik bergerak menjauhi kutub.", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "Sekan dari θ = 0 ke π/2: r berubah dari 3 ke 1, sehingga laju perubahan rata-ratanya −2/(π/2) = −4/π per radian.", facts: () => [["laju rata-rata", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
