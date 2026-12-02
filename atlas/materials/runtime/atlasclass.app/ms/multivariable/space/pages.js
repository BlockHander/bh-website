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
    kicker: "Bab 1", title: "Vektor dan ruang", sub: "tiga nombor untuk setiap titik",
    body: `
      <p class="lede">Kalkulus satu pemboleh ubah berada pada satu garis dan pada satah. Kalkulus multivariabel berpindah ke dalam ruang, tempat satu titik memerlukan tiga nombor dan satu arah memerlukan satu vektor.</p>
      <p>Bab ini membina bahasa yang digunakan untuk menulis seluruh buku ini: koordinat dalam tiga dimensi, vektor dan dua cara mendarabkannya, serta objek paling mudah dalam ruang, iaitu garis dan satah, dan permukaan kuadrik yang melengkung.</p>
      <p>Rajah ini berjalan dari asalan ke titik (3, 2, 4), satu paksi demi satu paksi, kemudian mengambil jalan lurus ke sana. Panjangnya, √29, datang daripada penggunaan teorem Pythagoras dua kali.</p>
      <p>Semua yang kemudian dibina atas alat-alat ini. Satah tangen memerlukan vektor normal (Bab 3), kecerunan ialah vektor (Bab 4), dan fluks memerlukan hasil darab silang (Bab 7).</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "Tiga langkah, atau satu",
  },
  {
    kicker: '1.1', title: "Koordinat tiga dimensi", sub: "x, y, z dan jarak antara titik",
    body: `
      <p class="lede">Tiga paksi yang saling berserenjang bertemu pada asalan <i>O</i>. Halakan jari tangan kanan anda sepanjang paksi-<i>x</i> positif dan lengkungkannya ke arah paksi-<i>y</i> positif: ibu jari anda menunjuk sepanjang paksi-<i>z</i> positif. Itulah sistem <b>tangan kanan</b>, yang digunakan oleh setiap buku teks.</p>
      <p>Titik <i>P</i>(3, 2, 4) ialah bucu sebuah kotak 3 kali 2 kali 4 yang bucu bertentangannya ialah <i>O</i>. Jaraknya daripada <i>O</i> ialah pepenjuru panjang kotak itu. Pepenjuru lantai ialah √(3² + 2²), dan itu ialah satu sisi segi tiga tepat yang sisi lainnya ialah ketinggian 4:</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>Antara mana-mana dua titik, idea yang sama memberikan <b>rumus jarak</b>:</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>Dari (1, −1, 1) ke (3, 2, 4) bezanya ialah 2, 3 dan 3, jadi <i>d</i> = √22 ≈ ${f(M.D12, 3)}.</p>
      <p>Titik-titik pada jarak tetap <i>r</i> daripada pusat (<i>a</i>, <i>b</i>, <i>c</i>) membentuk <b>sfera</b>: (<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>². Dalam ruang, persamaan <i>z</i> = 4 bukan satu garis tetapi satu satah penuh, selari dengan lantai.</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "Titik (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "Vektor", sub: "panjang dan arah",
    body: `
      <p class="lede"><b>Vektor</b> mempunyai panjang dan arah tetapi tiada kedudukan tetap. Komponennya ialah sejauh mana ia pergi di sepanjang setiap paksi: <b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b>, dengan <b>i</b>, <b>j</b>, <b>k</b> ialah vektor unit di sepanjang paksi.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p><b>Penambahan</b> dilakukan komponen demi komponen, dan dilukis hujung ke pangkal: gelongsorkan <b>v</b> supaya ia bermula di tempat <b>u</b> berakhir, dan hasil tambahnya berjalan dari permulaan <b>u</b> ke hujung <b>v</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>Hasil tambah ialah pepenjuru segi empat selari yang dirangkumi oleh kedua-dua vektor, dan <b>u</b> + <b>v</b> = <b>v</b> + <b>u</b>.</p>
      <p><b>Penskalaan</b> mendarabkan setiap komponen: 2<b>u</b> = ⟨4, 2, 4⟩ dua kali lebih panjang, dan −<b>u</b> menghala ke arah bertentangan. Membahagi vektor dengan panjangnya memberikan <b>vektor unit</b> dalam arahnya:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "u + v, hujung ke pangkal",
  },
  {
    kicker: '1.3', title: "Hasil darab titik", sub: "seberapa banyak dua vektor sependapat",
    body: `
      <p class="lede"><b>Hasil darab titik</b> mendarabkan komponen yang sepadan dan menambah. Jawapannya ialah nombor, bukan vektor:</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>Ia juga mengukur sudut θ antara vektor, melalui petua kosinus:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>Tandanya menceritakan segalanya. Positif bermakna sudutnya tirus, sifar bermakna vektor itu <b>berserenjang</b> (ortogon), dan negatif bermakna sudutnya cakah. Dalam rajah, <b>v</b> berayun mengelilingi sambil mengekalkan panjangnya, dan bacaan menunjukkan <b>u</b> · <b>v</b> mengikut |<b>u</b>||<b>v</b>| cos θ.</p>
      <p><b>Unjuran</b> <b>v</b> ke atas <b>u</b> ialah bayang yang dilontarkan <b>v</b> pada garis <b>u</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>Kerja yang dilakukan oleh daya <b>F</b> sepanjang sesaran <b>D</b> ialah <b>F</b> · <b>D</b>: hanya bahagian daya yang sepanjang gerakan yang diambil kira.</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "Bayang v pada u",
  },
  {
    kicker: '1.4', title: "Hasil darab silang", sub: "vektor yang berserenjang dengan kedua-duanya",
    body: `
      <p class="lede"><b>Hasil darab silang</b> dua vektor dalam ruang ialah vektor ketiga, berserenjang dengan kedua-duanya. Cara paling mudah mengiranya ialah sebagai penentu:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>Semak bahawa ia berserenjang dengan kedua-duanya: ⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0, dan ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0.</p>
      <p><b>Panjangnya ialah luas</b> segi empat selari yang dirangkumi oleh <b>u</b> dan <b>v</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>Arahnya mengikut <b>petua tangan kanan</b>: lengkungkan jari anda dari <b>u</b> ke arah <b>v</b> dan ibu jari anda menunjuk sepanjang <b>u</b> × <b>v</b>. Menukar tertib membalikkannya, jadi <b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>). Vektor selari tidak merangkumi luas, jadi hasil darab silangnya ialah <b>0</b>. Apabila <b>v</b> berayun dalam rajah, anak panah itu paling panjang apabila sudutnya 90°.</p>
      <p>Dengan vektor ketiga <b>w</b>, <b>hasil darab tiga kali ganda</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| ialah isi padu kotak condong yang dirangkumi oleh ketiga-tiganya.</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "u × v, berdiri di atas segi empat selarinya",
  },
  {
    kicker: '1.5', title: "Garis dalam ruang", sub: "satu titik dan satu arah",
    body: `
      <p class="lede">Garis dalam ruang ditentukan oleh satu titik padanya, <b>r</b><sub>0</sub>, dan vektor arah <b>d</b>. Setiap titik pada garis itu ialah <b>r</b><sub>0</sub> tambah beberapa gandaan <b>d</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>Ditulis satu koordinat pada satu masa, inilah <b>persamaan berparameter</b> <i>x</i> = 1 + 2<i>t</i>, <i>y</i> = <i>t</i>, <i>z</i> = 3 − <i>t</i>. Menyelesaikan setiap satu untuk <i>t</i> memberikan <b>persamaan simetri</b>:</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>Pada satah, dua garis sama ada bersilang atau selari. Dalam ruang terdapat pilihan ketiga. Garis biru ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ tidak selari dengan yang pertama, kerana arahnya bukan gandaan ⟨2, 1, −1⟩, namun kedua-duanya tidak pernah bertemu. Keduanya <b>senget</b>.</p>
      <p>Jarak terpendek antara keduanya berjalan di sepanjang <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩, yang berserenjang dengan kedua-dua garis. Unjurkan vektor antara titik asas keduanya ke atasnya: |⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)}.</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "Satah", sub: "satu titik dan satu normal",
    body: `
      <p class="lede">Satah ditentukan oleh satu titik <b>r</b><sub>0</sub> padanya dan <b>vektor normal</b> <b>n</b> yang berserenjang dengannya. Titik <b>r</b> terletak pada satah tepat apabila anak panah dari <b>r</b><sub>0</sub> ke <b>r</b> berserenjang dengan <b>n</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p>Dengan <b>n</b> = ⟨1, 2, 2⟩ dan <b>r</b><sub>0</sub> = (1, 1, 1): 1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0, atau</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p>Pekali <i>x</i>, <i>y</i>, <i>z</i> ialah normal, jadi normal boleh dibaca terus daripada persamaan mana-mana satah. Jarak dari titik (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) ke satah <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> adalah seperti di bawah; dari asalan ia ialah |0 − 5|/√9 = 5/3.</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>Untuk mencari tempat garis menyilang satah, gantikan garis itu. Bagi garis dalam 1.5: (1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 memberikan 7 + 2<i>t</i> = 5, jadi <i>t</i> = ${M.TMEET} dan titiknya ialah (${M.MEET.join(', ').replace(/-/g, '−')}).</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5 dan normalnya",
  },
  {
    kicker: '1.7', title: "Permukaan kuadrik", sub: "persamaan darjah dua, dilihat melalui kesannya",
    body: `
      <p class="lede">Persamaan darjah pertama dalam <i>x</i>, <i>y</i>, <i>z</i> ialah satah. Persamaan darjah kedua ialah <b>permukaan kuadrik</b>. Enam bentuk meliputi hampir setiap kes, dan setiap satu dikenali melalui <b>kesannya</b>, iaitu lengkung tempat ia bertemu satah <i>x</i> = <i>k</i>, <i>y</i> = <i>k</i> atau <i>z</i> = <i>k</i>.</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "semuanya elips"],
        ["paraboloid eliptik", "<i>z</i> = <i>x</i>² + <i>y</i>²", "bulatan melintang, parabola ke bawah"],
        ["paraboloid hiperbolik", "<i>z</i> = <i>x</i>² − <i>y</i>²", "hiperbola melintang, parabola ke bawah"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "bulatan melintang; dua garis bersilang melalui paksi"],
        ["hiperboloid, satu helaian", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "bulatan melintang, hiperbola ke bawah"],
        ["hiperboloid, dua helaian", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "bulatan bagi |<i>z</i>| &gt; 1, tiada di antaranya"]])}
      <p><b>Pelana</b> <i>z</i> = <i>x</i>² − <i>y</i>² naik di sepanjang paksi-<i>x</i> dan turun di sepanjang paksi-<i>y</i>, jadi asalan ialah minimum dalam satu arah dan maksimum dalam arah yang lain. Bab 4 akan menamakan titik sedemikian titik pelana.</p>
      <p>Rajah ini menukar satu permukaan kepada yang seterusnya. Kira tanda tolak. Tanpa tanda tolak, permukaan itu tertutup (elipsoid). Dengan satu, ia ialah hiperboloid satu helaian. Dengan dua, ia ialah hiperboloid dua helaian. Apabila satu pemboleh ubah hanya muncul pada kuasa pertama, permukaan itu ialah paraboloid.</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "Lima permukaan kuadrik, satu demi satu",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "Kotak dengan satu bucu pada asalan dan bucu bertentangan pada P. Tepinya berjalan di sepanjang paksi, panjangnya 3, 2 dan 4.", facts: () => [['edges', '3, 2, 4'], ["pepenjuru lantai", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "Tiga langkah yang diterangkan oleh koordinat: 3 di sepanjang x, 2 di sepanjang y, 4 ke atas di sepanjang z. Tertibnya tidak penting; setiap laluan berakhir pada bucu yang sama.", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "Laluan lurus dari O ke P, pepenjuru panjang kotak. Teorem Pythagoras yang digunakan dua kali memberikan panjangnya.", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "Titik P(3, 2, 4). Daripada mana-mana titik, jatuhan ke lantai dan kemudian berjalan ke setiap paksi membaca koordinatnya.", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["jarak daripada O", f(M.DIST0, 3)]] },
  u: { text: "Vektor u = ⟨2, 1, 2⟩, dilukis dari asalan. Anak panah yang sama dilukis di tempat lain ialah vektor yang sama.", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "Vektor v = ⟨1, 3, 0⟩. Ia terletak rata, kerana komponen z-nya ialah 0. Satu salinan digelongsorkan ke hujung u untuk menjumlahkannya.", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v, dari permulaan u ke hujung v yang dialihkan: pepenjuru segi empat selari yang dirangkumi oleh kedua-dua vektor.", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "Vektor unit û = u/|u|: arah u, panjang 1.", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "Vektor tetap u = ⟨2, 1, 2⟩ dan seluruh garis melaluinya, tempat bayang v jatuh.", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v mengekalkan panjangnya √10 manakala sudutnya dengan u berubah. Hasil darab titiknya dengan u ialah |u||v| cos θ.", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "Unjuran v pada u: kaki serenjang yang dijatuhkan dari hujung v ke garis u. Ia menghala sepanjang u apabila θ < 90° dan berlawanan dengan u apabila θ > 90°.", facts: s => [["komponen skalar", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩, satu sisi segi empat selari.", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v, sisi yang lain, berayun ke arah u dan menjauhinya. Panjangnya kekal √10.", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "Segi empat selari yang dirangkumi oleh u dan v. Luasnya ialah tapak kali tinggi: |u| · |v| sin θ.", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "u × v, berserenjang dengan segi empat selari, dilukis pada 0.4 daripada panjangnya. Petua tangan kanan menentukan arah yang ditujunya.", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "Garis r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩, dilukis bagi −2.6 ≤ t ≤ 1.6. Ia berterusan selama-lamanya ke kedua-dua arah.", facts: () => [['parametric', "x = 1 + 2t, y = t, z = 3 − t"]] },
  lR0: { text: "Titik asas r₀ = ⟨1, 0, 3⟩, tempat t = 0. Mana-mana titik lain pada garis itu juga boleh menjadi titik asas.", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "t kali vektor arah, ditambah kepada r₀. Apabila t berjalan, hujungnya berjalan di sepanjang seluruh garis.", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "Garis kedua, ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩. Tidak selari dengan yang pertama dan tidak pernah bertemu dengannya: garis senget hanya wujud dalam tiga dimensi atau lebih.", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["jarak terdekat", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "Satah x + 2y + 2z = 5. Pintasannya ialah x = 5, y = 5/2 dan z = 5/2.", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "Vektor normal n = ⟨1, 2, 2⟩ pada r₀ = (1, 1, 1), dilukis pada 0.6 daripada panjangnya. Komponennya ialah pekali dalam persamaan.", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "Titik r mengelilingi r₀ dalam satah, dan vektor r − r₀ dari r₀ kepadanya. Ia kekal berserenjang dengan n sepanjang masa.", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["sudut mengelilingi r₀", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "Tembereng terpendek dari asalan ke satah berjalan di sepanjang n dan bertemu satah pada (5/9)⟨1, 2, 2⟩.", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "Garis dalam 1.5 menyilang satah di mana koordinatnya memenuhi x + 2y + 2z = 5, pada t = −1.", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "Satu helaian bertukar daripada setiap kuadrik kepada yang seterusnya. Dalam setiap satu, setiap hirisan yang selari dengan satah koordinat ialah keratan kon: elips, parabola atau hiperbola.", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
