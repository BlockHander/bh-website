// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 4) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 3", title: "Turunan parsial", sub: "kemiringan ke lebih dari satu arah",
    body: `
      <p class="lede">Suhu di dalam ruangan bergantung pada tempatmu berdiri. Tinggi sebuah bukit bergantung pada seberapa jauh ke timur dan seberapa jauh ke utara kamu berada. Kebanyakan besaran bergantung pada lebih dari satu hal.</p>
      <p>Fungsi dua peubah, <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>), memiliki grafik berupa <b>permukaan</b>. Pada gambar, sebuah titik berkeliling di lantai dan tingginya di atas lantai adalah <i>f</i>(<i>x</i>, <i>y</i>).</p>
      <p>Gagasan kalkulus satu peubah terbawa satu per satu. Limit datang lebih dulu, lalu kemiringan di setiap arah (<b>turunan parsial</b>), <b>bidang singgung</b> yang menggantikan garis singgung, dan <b>aturan rantai</b> untuk lintasan melintasi permukaan.</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "Sebuah bukit: tinggi sebagai fungsi tempat",
  },
  {
    kicker: '3.1', title: "Fungsi dua peubah", sub: "sebuah tinggi untuk setiap titik di lantai",
    body: `
      <p class="lede">Fungsi dua peubah memberikan satu bilangan untuk setiap titik (<i>x</i>, <i>y</i>) pada <b>daerah asalnya</b>. Bukit pada gambar adalah</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>Di titik (1, 1) nilainya 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}. Puncak bukit ada di titik asal, tempat <i>f</i> = 3, dan menjauhi titik asal, suku-suku kuadrat negatif menang, sehingga bukit turun ke segala arah.</p>
      <p>Beberapa fungsi membatasi daerah asalnya sendiri. <i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) memerlukan <i>x</i>² + <i>y</i>² ≤ 9, sebuah cakram berjari-jari 3, dan grafiknya adalah belahan bola bagian atas.</p>
      <p>Fungsi tiga peubah, seperti suhu <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) di setiap titik dalam ruangan, memerlukan empat dimensi untuk digambar grafiknya. Fungsi itu digambarkan melalui <b>permukaan ketinggiannya</b>, yaitu permukaan tempat <i>T</i> bernilai satu nilai tetap.</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "Kurva ketinggian", sub: "peta bukit",
    body: `
      <p class="lede">Bidang mendatar <i>z</i> = <i>c</i> memotong permukaan sepanjang sebuah kurva. Dijatuhkan ke lantai, kurva itu adalah <b>kurva ketinggian</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>. Digambar bersama untuk nilai <i>c</i> yang berjarak sama, kurva-kurva ketinggian membentuk <b>peta kontur</b>, seperti garis pada peta pendakian.</p>
      <p>Untuk bukit ini, setiap kurva ketinggian berupa elips yang miring oleh suku <i>xy</i>:</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>Gambar menyapukan bidang <i>z</i> = <i>c</i> naik ke atas bukit. Elips-elips mengecil seiring <i>c</i> naik dan menutup di puncak pada <i>c</i> = 3. Di atas ketinggian itu tidak ada kurva ketinggian sama sekali.</p>
      <p>Peta juga menunjukkan kecuraman. Di tempat kurva ketinggian dengan selang yang sama berdesakan, permukaannya curam. Di tempat kurva-kurva itu merenggang, permukaannya hampir datar. Di sini kurva-kurva berdesakan sepanjang arah-<i>y</i>, karena suku <i>y</i>²/2 tumbuh lebih cepat daripada suku <i>x</i>²/4.</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "Kurva ketinggian, pada bukit dan di lantai",
  },
  {
    kicker: '3.3', title: "Limit dan kekontinuan", sub: "mendekat dari segala arah",
    body: `
      <p class="lede">Pada satu peubah, <i>x</i> hanya bisa mendekati <i>a</i> dari dua sisi. Pada bidang, (<i>x</i>, <i>y</i>) bisa mendekati (<i>a</i>, <i>b</i>) sepanjang tak hingga banyak lintasan, dan limit harus memberikan nilai yang sama di sepanjang semuanya.</p>
      <p>Ambil <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²) di dekat titik asal. Pada sumbu-<i>x</i> (<i>y</i> = 0) nilainya 0. Pada garis <i>y</i> = <i>x</i> nilainya 2<i>x</i>²/2<i>x</i>² = 1. Dua lintasan memberikan dua jawaban, sehingga</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>Dalam bentuk kutub <i>g</i> = sin 2θ. Nilainya hanya bergantung pada sudut, sehingga sepanjang setiap sinar tingginya tetap sama sampai ke ujung. Titik-titik merah berlari masuk sepanjang enam sinar dan tidak pernah bertemu.</p>
      <p>Untuk menunjukkan bahwa suatu limit <i>memang ada</i>, apit limit itu. Untuk <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²), pecahan <i>x</i>²/(<i>x</i>² + <i>y</i>²) berada di antara 0 dan 1, sehingga |<i>h</i>| ≤ |<i>y</i>| → 0, dan limitnya 0.</p>
      <p><i>f</i> <b>kontinu</b> di (<i>a</i>, <i>b</i>) jika limitnya di sana sama dengan <i>f</i>(<i>a</i>, <i>b</i>). Polinomial kontinu di mana-mana, dan fungsi rasional kontinu di mana pun penyebutnya tidak 0.</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sin 2θ: tinggi berbeda pada setiap sinar",
  },
  {
    kicker: '3.4', title: "Turunan parsial", sub: "tahan satu peubah tetap",
    body: `
      <p class="lede">Bekukan <i>y</i> dan <i>f</i> menjadi fungsi <i>x</i> saja. Kemiringannya adalah <b>turunan parsial</b> ∂<i>f</i>/∂<i>x</i>, kemiringan permukaan ke arah-<i>x</i>. Membekukan <i>x</i> memberikan ∂<i>f</i>/∂<i>y</i> dengan cara yang sama.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>Pada gambar, bidang <i>y</i> = 1 mengiris bukit sepanjang kurva merah <i>z</i> = <i>f</i>(<i>x</i>, 1). Di (1, 1) kemiringannya <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}. Kurva tinta adalah irisan <i>x</i> = 1, dengan kemiringan <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}. Bukit turun tiga kali lebih cepat ke arah utara (+<i>y</i>) daripada ke arah timur (+<i>x</i>).</p>
      <p>Menurunkan lagi memberikan <b>turunan parsial kedua</b>: <i>f<sub>xx</sub></i> = −1/2, <i>f<sub>yy</sub></i> = −1, dan yang campuran <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4. Menurut <b>teorema Clairaut</b>, urutan penurunan tidak pernah berpengaruh ketika turunan parsial campurannya kontinu.</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "Irisan y = 1 dan kemiringannya",
  },
  {
    kicker: '3.5', title: "Bidang singgung dan hampiran linear", sub: "permukaan, dilihat dari dekat",
    body: `
      <p class="lede">Perbesar sebuah permukaan mulus dan ia tampak datar. Benda datar yang menyerupainya adalah <b>bidang singgung</b>, yang memuat kedua garis singgung irisan dari 3.4:</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>Di (1, 1, 2.5): <i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1). Sebagai fungsi, ini adalah <b>linearisasi</b> <i>L</i>(<i>x</i>, <i>y</i>), taksiran linear terbaik untuk <i>f</i> di dekat titik itu:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>Ruas biru pada gambar adalah selisih antara bidang dan bukit. Selisih itu mengecil seperti <i>kuadrat</i> jarak dari titik, sehingga lenyap jauh lebih cepat daripada jaraknya. Itulah arti <b>terdiferensialkan</b>.</p>
      <p>Gagasan yang sama dengan diferensial: <i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)} menaksir perubahan sebenarnya Δ<i>z</i> = ${g(M.FA - M.Z0)}.</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "Bidang singgung di (1, 1)",
  },
  {
    kicker: '3.6', title: "Aturan rantai", sub: "laju sepanjang lintasan",
    body: `
      <p class="lede">Berjalanlah sepanjang lintasan (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) di lantai, dan tinggimu pada bukit adalah <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)). Setiap arah menyumbang kemiringannya dikali seberapa cepat kamu bergerak ke arah itu:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>Pejalan itu mengelilingi <i>x</i> = 1.5 cos <i>t</i>, <i>y</i> = 1.5 sin <i>t</i>. Pada <i>t</i> = π/2 pejalan berada di (0, 1.5), tempat <i>f<sub>x</sub></i> = 0.375 dan <i>f<sub>y</sub></i> = −1.5, bergerak dengan <i>dx</i>/<i>dt</i> = −1.5 dan <i>dy</i>/<i>dt</i> = 0:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>Di situ pejalan sedang menurun. Dengan lebih banyak peubah ada lebih banyak suku, satu untuk setiap jalur dari <i>z</i> turun ke <i>t</i>.</p>
      <p>Aturan rantai juga memberikan <b>pendiferensialan implisit</b>. Jika <i>F</i>(<i>x</i>, <i>y</i>) = 0 mendefinisikan <i>y</i> sebagai fungsi <i>x</i>, maka <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0, sehingga <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>.</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "Berjalan mengelilingi bukit",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "Grafik f: setiap titik (x, y, f(x, y)) untuk −2 ≤ x, y ≤ 2. Garis-garis kisi di atasnya adalah irisan x = konstan dan y = konstan.", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "Masukan (x, y) di lantai dan keluaran f(x, y) sebagai tinggi. Saat masukan berkelana, titik merah menunggangi permukaan.", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "Bukit, digambar samar agar kurva ketinggian tampak menembus.", facts: () => [['top', "z = 3 di (0, 0)"]] },
  lCurves: { text: "Kurva-kurva tempat bukit berada pada ketinggian 0.5, 1, 1.5, 2, dan 2.5. Masing-masing berupa elips miring.", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "Kurva-kurva yang sama di lantai: peta kontur. Selang tinggi sama, sehingga di tempat kurva berdesakan, bukit curam.", facts: () => [["selang tinggi", '0.5']] },
  lPlane: { text: "Bidang z = c menyapu naik dan turun. Ia memotong bukit sepanjang kurva ketinggian f(x, y) = c, dan sama sekali tidak mengenai bukit begitu c > 3.", facts: s => [['c', f(s.level)], ["memotong bukit", s.level < 3 ? "sepanjang sebuah elips" : "hanya di puncak"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sin 2θ. Sepanjang setiap sinar dari titik asal nilainya konstan, sehingga permukaannya berupa tanjakan terpilin, dan setiap tinggi dari −1 sampai 1 berdesakan di titik asal.", facts: () => [["pada y = x", '1'], ["pada y = −x", '−1'], ["pada sumbu-sumbu", '0']] },
  mRays: { text: "Enam titik berlari masuk menuju titik asal sepanjang sinar pada θ = 0, π/8, π/4, 3π/8, π/2, dan 3π/4. Masing-masing mempertahankan tingginya sendiri, sin 2θ, sampai ke ujung.", facts: s => [["jarak dari titik asal", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "Setiap tinggi di antara −1 dan 1 adalah limit sepanjang suatu lintasan, sehingga tidak ada satu nilai pun di titik asal yang membuat g kontinu di sana.", facts: () => [['limit', "tidak ada"]] },
  pSurf: { text: "Bukit. Kemiringannya bergantung pada arah yang kamu hadapi, sehingga ia tidak punya satu “turunan” saja: ia punya satu turunan parsial untuk setiap peubah.", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "Bidang y = 1 memotong bukit sepanjang z = f(x, 1) = 2.5 − x²/4 + x/4. Garis singgung kurva ini memiliki kemiringan ∂f/∂x di setiap titik.", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "Bidang x = 1 memotong bukit sepanjang z = f(1, y). Di y = 1 garis singgungnya berkemiringan ∂f/∂y = −3/4.", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "Bukit, melengkung menjauhi bidang singgung di setiap sisi: cekung ke bawah.", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "Bidang singgung di (1, 1, 2.5). Bidang ini memuat garis singgung kedua irisan, sehingga kemiringannya adalah f_x dan f_y.", facts: () => [["kemiringan pada x", '−1/4'], ["kemiringan pada y", '−3/4']] },
  tGap: { text: "Selisih vertikal antara bidang dan bukit di atas titik yang mengelilingi (1, 1). Jika jaraknya dibelah dua, selisihnya mengecil menjadi sekitar seperempat.", facts: s => { const [x, y] = s.tplane; return [["jarak dari (1, 1)", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "Bukit, digambar samar, dengan lintasan pejalan di atasnya.", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "Lintasan di lantai: lingkaran berjari-jari 1.5, satu putaran penuh saat t berjalan dari 0 sampai 2π.", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "Lintasan yang sama diangkat ke bukit. Ia naik dan turun karena bukit tidak bulat: ia paling rendah di tempat lintasan melintasi arah-y yang curam.", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "Kecepatan pejalan, digambar dengan 0.7 panjangnya. Kenaikannya dz/dt berasal dari aturan rantai: f_x dx/dt + f_y dy/dt.", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};
