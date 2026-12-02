// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 1", title: "Vektor dan ruang", sub: "tiga bilangan untuk setiap titik",
    body: `
      <p class="lede">Kalkulus satu peubah berlangsung pada garis dan bidang. Kalkulus peubah banyak pindah ke ruang, tempat sebuah titik memerlukan tiga bilangan dan sebuah arah memerlukan vektor.</p>
      <p>Bab ini membangun bahasa yang dipakai dalam seluruh buku: koordinat dalam tiga dimensi, vektor dan dua cara mengalikannya, serta benda paling sederhana di ruang, yaitu garis dan bidang, dan permukaan kuadrik yang melengkung.</p>
      <p>Gambar berjalan dari titik asal ke titik (3, 2, 4), satu sumbu demi satu sumbu, lalu menempuh jalan lurus ke sana. Panjangnya, √29, berasal dari penggunaan teorema Pythagoras dua kali.</p>
      <p>Semua yang datang kemudian bertumpu pada alat-alat ini. Bidang singgung memerlukan vektor normal (Bab 3), gradien adalah vektor (Bab 4), dan fluks memerlukan hasil kali silang (Bab 7).</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "Tiga langkah, atau satu",
  },
  {
    kicker: '1.1', title: "Koordinat tiga dimensi", sub: "x, y, z dan jarak antara dua titik",
    body: `
      <p class="lede">Tiga sumbu yang saling tegak lurus bertemu di titik asal <i>O</i>. Arahkan jari-jari tangan kananmu sepanjang sumbu-<i>x</i> positif dan lengkungkan ke arah sumbu-<i>y</i> positif: ibu jarimu menunjuk sepanjang sumbu-<i>z</i> positif. Itulah sistem <b>tangan kanan</b>, yang dipakai di setiap buku teks.</p>
      <p>Titik <i>P</i>(3, 2, 4) adalah sudut sebuah kotak berukuran 3 kali 2 kali 4 yang sudut berseberangannya adalah <i>O</i>. Jaraknya dari <i>O</i> adalah diagonal ruang kotak. Diagonal lantainya √(3² + 2²), dan itu menjadi satu sisi segitiga siku-siku dengan sisi lainnya adalah tinggi 4:</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>Antara dua titik mana pun, gagasan yang sama memberikan <b>rumus jarak</b>:</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>Dari (1, −1, 1) ke (3, 2, 4) selisihnya 2, 3, dan 3, sehingga <i>d</i> = √22 ≈ ${f(M.D12, 3)}.</p>
      <p>Titik-titik pada jarak tetap <i>r</i> dari sebuah pusat (<i>a</i>, <i>b</i>, <i>c</i>) membentuk <b>bola</b>: (<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>². Di ruang, persamaan <i>z</i> = 4 bukan sebuah garis melainkan seluruh bidang, sejajar dengan lantai.</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "Titik (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "Vektor", sub: "panjang dan arah",
    body: `
      <p class="lede"><b>Vektor</b> memiliki panjang dan arah tetapi tidak punya tempat yang tetap. Komponennya adalah seberapa jauh ia menjangkau sepanjang setiap sumbu: <b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>, dengan <b>i</b>, <b>j</b>, <b>k</b> vektor satuan sepanjang sumbu-sumbu.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p><b>Penjumlahan</b> dilakukan komponen demi komponen, dan digambar ujung ke pangkal: geser <b>v</b> sehingga mulai di tempat <b>u</b> berakhir, dan jumlahnya berjalan dari awal <b>u</b> ke akhir <b>v</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>Jumlahnya adalah diagonal jajar genjang yang direntang kedua vektor, dan <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>.</p>
      <p><b>Perkalian skalar</b> mengalikan setiap komponen: 2<b>u</b> = ⟨4, 2, 4⟩ dua kali lebih panjang, dan −<b>u</b> menunjuk ke arah sebaliknya. Membagi vektor dengan panjangnya menghasilkan <b>vektor satuan</b> pada arahnya:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "u + v, ujung ke pangkal",
  },
  {
    kicker: '1.3', title: "Hasil kali titik", sub: "seberapa searah dua vektor",
    body: `
      <p class="lede"><b>Hasil kali titik</b> mengalikan komponen-komponen yang bersesuaian lalu menjumlahkannya. Jawabannya berupa bilangan, bukan vektor:</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>Hasil ini juga mengukur sudut θ di antara kedua vektor, melalui aturan kosinus:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>Tandanya menceritakan semuanya. Positif berarti sudutnya lancip, nol berarti kedua vektor <b>saling tegak lurus</b> (ortogonal), dan negatif berarti sudutnya tumpul. Pada gambar, <b>v</b> berayun sambil mempertahankan panjangnya, dan angka pada tampilan memperlihatkan <b>u</b> · <b>v</b> mengikuti |<b>u</b>||<b>v</b>| cos θ.</p>
      <p><b>Proyeksi</b> <b>v</b> pada <b>u</b> adalah bayangan <b>v</b> pada garis <b>u</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>Kerja yang dilakukan oleh gaya <b>F</b> pada perpindahan <b>D</b> adalah <b>F</b> · <b>D</b>: hanya bagian gaya yang searah gerak yang dihitung.</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "Bayangan v pada u",
  },
  {
    kicker: '1.4', title: "Hasil kali silang", sub: "vektor yang tegak lurus terhadap keduanya",
    body: `
      <p class="lede"><b>Hasil kali silang</b> dua vektor di ruang adalah vektor ketiga yang tegak lurus terhadap keduanya. Cara termudah menghitungnya adalah sebagai determinan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>Periksa bahwa ia tegak lurus terhadap keduanya: ⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0, dan ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0.</p>
      <p><b>Panjangnya adalah luas</b> jajar genjang yang direntang <b>u</b> dan <b>v</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>Arahnya mengikuti <b>aturan tangan kanan</b>: lengkungkan jarimu dari <b>u</b> ke <b>v</b> dan ibu jarimu menunjuk sepanjang <b>u</b> × <b>v</b>. Menukar urutan membalikkannya, sehingga <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>). Vektor yang sejajar tidak merentang luas, sehingga hasil kali silangnya <b>0</b>. Saat <b>v</b> berayun pada gambar, panah paling panjang ketika sudutnya 90°.</p>
      <p>Dengan vektor ketiga <b>w</b>, <b>hasil kali tripel</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| adalah volume kotak miring yang direntang ketiganya.</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "u × v, berdiri di atas jajar genjangnya",
  },
  {
    kicker: '1.5', title: "Garis di ruang", sub: "sebuah titik dan sebuah arah",
    body: `
      <p class="lede">Garis di ruang ditentukan oleh satu titik di atasnya, <b>r</b><sub>0</sub>, dan vektor arah <b>d</b>. Setiap titik pada garis adalah <b>r</b><sub>0</sub> ditambah suatu kelipatan <b>d</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>Ditulis satu koordinat demi satu koordinat, inilah <b>persamaan parametrik</b> <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = <i>t</i>, <i>z</i> = 3 − <i>t</i>. Menyelesaikan masing-masing untuk <i>t</i> memberikan <b>persamaan simetris</b>:</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>Pada bidang, dua garis bisa berpotongan atau sejajar. Di ruang ada pilihan ketiga. Garis biru ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ tidak sejajar dengan garis pertama, karena arahnya bukan kelipatan ⟨2, 1, −1⟩, namun keduanya tidak pernah bertemu. Keduanya <b>bersilangan</b>.</p>
      <p>Jarak terpendek di antara keduanya berjalan sepanjang <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩, yang tegak lurus terhadap kedua garis. Proyeksikan vektor di antara titik-titik pangkal keduanya ke vektor itu: |⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}.</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "Bidang", sub: "sebuah titik dan sebuah normal",
    body: `
      <p class="lede">Bidang ditentukan oleh satu titik <b>r</b><sub>0</sub> di atasnya dan <b>vektor normal</b> <b>n</b> yang tegak lurus terhadapnya. Titik <b>r</b> terletak pada bidang tepat ketika panah dari <b>r</b><sub>0</sub> ke <b>r</b> tegak lurus terhadap <b>n</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p>Dengan <b>n</b> = ⟨1, 2, 2⟩ dan <b>r</b><sub>0</sub> = (1, 1, 1): 1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0, atau</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p>Koefisien <i>x</i>, <i>y</i>, <i>z</i> adalah normalnya, sehingga normal bisa dibaca langsung dari persamaan bidang mana pun. Jarak dari titik (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) ke bidang <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> ada di bawah; dari titik asal jaraknya |0 − 5|/√9 = 5/3.</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>Untuk mencari tempat garis memotong bidang, substitusikan garis itu. Untuk garis pada 1.5: (1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 memberikan 7 + 2<i>t</i> = 5, sehingga <i>t</i> = ${M.TMEET} dan titiknya (${M.MEET.join(', ').replace(/-/g, '−')}).</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5 dan normalnya",
  },
  {
    kicker: '1.7', title: "Permukaan kuadrik", sub: "persamaan derajat dua, dilihat melalui jejak-jejaknya",
    body: `
      <p class="lede">Persamaan derajat satu dalam <i>x</i>, <i>y</i>, <i>z</i> adalah bidang. Persamaan derajat dua adalah <b>permukaan kuadrik</b>. Enam bentuk mencakup hampir semua kasus, dan masing-masing dikenali dari <b>jejaknya</b>, yaitu kurva tempat permukaan itu bertemu bidang <i>x</i> = <i>k</i>, <i>y</i> = <i>k</i>, atau <i>z</i> = <i>k</i>.</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "semuanya elips"],
        ["paraboloid eliptik", "<i>z</i> = <i>x</i>² + <i>y</i>²", "lingkaran melintang, parabola ke bawah"],
        ["paraboloid hiperbolik", "<i>z</i> = <i>x</i>² − <i>y</i>²", "hiperbola melintang, parabola ke bawah"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "lingkaran melintang; dua garis berpotongan melalui sumbu"],
        ["hiperboloid, berdaun satu", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "lingkaran melintang, hiperbola ke bawah"],
        ["hiperboloid, berdaun dua", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "lingkaran untuk |<i>z</i>| &gt; 1, tidak ada di antaranya"]])}
      <p><b>Pelana</b> <i>z</i> = <i>x</i>² − <i>y</i>² naik sepanjang sumbu-<i>x</i> dan turun sepanjang sumbu-<i>y</i>, sehingga titik asal adalah minimum ke satu arah dan maksimum ke arah lainnya. Bab 4 akan menyebut titik seperti itu titik pelana.</p>
      <p>Gambar mengubah satu permukaan menjadi permukaan berikutnya. Hitung tanda minusnya. Tanpa tanda minus, permukaannya tertutup (elipsoida). Dengan satu, ia hiperboloid berdaun satu. Dengan dua, ia hiperboloid berdaun dua. Ketika satu peubah hanya muncul berpangkat satu, permukaannya adalah paraboloid.</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "Lima permukaan kuadrik, satu demi satu",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "Kotak dengan satu sudut di titik asal dan sudut berseberangan di P. Rusuknya berjalan sepanjang sumbu-sumbu, panjangnya 3, 2, dan 4.", facts: () => [['edges', '3, 2, 4'], ["diagonal lantai", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "Tiga langkah yang dijelaskan koordinat: 3 sepanjang x, 2 sepanjang y, 4 naik sepanjang z. Urutannya tidak penting; setiap rute berakhir di sudut yang sama.", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "Rute lurus dari O ke P, diagonal ruang kotak. Teorema Pythagoras yang dipakai dua kali memberikan panjangnya.", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "Titik P(3, 2, 4). Dari titik mana pun, turun ke lantai lalu berjalan ke setiap sumbu menunjukkan koordinatnya.", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["jarak dari O", f(M.DIST0, 3)]] },
  u: { text: "Vektor u = ⟨2, 1, 2⟩, digambar dari titik asal. Panah yang sama digambar di tempat lain adalah vektor yang sama.", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "Vektor v = ⟨1, 3, 0⟩. Vektor ini mendatar, karena komponen z-nya 0. Salinannya bergeser ke ujung u untuk menjumlahkan keduanya.", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v, dari awal u ke akhir v yang dipindahkan: diagonal jajar genjang yang direntang kedua vektor.", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "Vektor satuan û = u/|u|: arah u, panjang 1.", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "Vektor tetap u = ⟨2, 1, 2⟩ dan seluruh garis yang melaluinya, tempat bayangan v jatuh.", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v mempertahankan panjangnya √10 sementara sudutnya terhadap u berubah. Hasil kali titiknya dengan u adalah |u||v| cos θ.", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "Proyeksi v pada u: kaki garis tegak lurus yang dijatuhkan dari ujung v ke garis u. Ia searah u ketika θ < 90° dan berlawanan arah u ketika θ > 90°.", facts: s => [["komponen skalar", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩, satu sisi jajar genjang.", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v, sisi lainnya, berayun mendekati u lalu menjauh. Panjangnya tetap √10.", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "Jajar genjang yang direntang oleh u dan v. Luasnya alas kali tinggi: |u| · |v| sin θ.", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "u × v, tegak lurus terhadap jajar genjang, digambar dengan 0.4 panjangnya. Aturan tangan kanan menentukan ke mana ia menunjuk.", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "Garis r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩, digambar untuk −2.6 ≤ t ≤ 1.6. Garis ini terus berlanjut ke kedua arah tanpa akhir.", facts: () => [['parametric', "x = 1 + 2t, y = t, z = 3 − t"]] },
  lR0: { text: "Titik pangkal r₀ = ⟨1, 0, 3⟩, tempat t = 0. Titik lain mana pun pada garis juga bisa menjadi titik pangkal.", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "t kali vektor arah, ditambahkan ke r₀. Saat t berjalan, ujungnya menelusuri seluruh garis.", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "Garis kedua, ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩. Tidak sejajar dengan yang pertama dan tidak pernah bertemu dengannya: garis bersilangan hanya ada dalam tiga dimensi atau lebih.", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["jarak terdekat", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "Bidang x + 2y + 2z = 5. Titik potongnya dengan sumbu adalah x = 5, y = 5/2, dan z = 5/2.", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "Vektor normal n = ⟨1, 2, 2⟩ di r₀ = (1, 1, 1), digambar dengan 0.6 panjangnya. Komponennya adalah koefisien dalam persamaan.", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "Titik r mengelilingi r₀ di dalam bidang, dan vektor r − r₀ dari r₀ ke titik itu. Vektor ini tetap tegak lurus terhadap n sepanjang waktu.", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["sudut mengelilingi r₀", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "Ruas terpendek dari titik asal ke bidang berjalan sepanjang n dan bertemu bidang di (5/9)⟨1, 2, 2⟩.", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "Garis pada 1.5 memotong bidang di tempat koordinatnya memenuhi x + 2y + 2z = 5, pada t = −1.", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "Satu lembar yang berubah dari setiap kuadrik ke kuadrik berikutnya. Pada masing-masing, setiap irisan yang sejajar bidang koordinat adalah irisan kerucut: elips, parabola, atau hiperbola.", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
