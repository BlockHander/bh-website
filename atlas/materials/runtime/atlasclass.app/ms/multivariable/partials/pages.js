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
    kicker: "Bab 3", title: "Terbitan separa", sub: "cerun dalam lebih daripada satu arah",
    body: `
      <p class="lede">Suhu dalam sebuah bilik bergantung pada tempat anda berdiri. Ketinggian sebuah bukit bergantung pada sejauh mana anda ke timur dan sejauh mana anda ke utara. Kebanyakan kuantiti bergantung pada lebih daripada satu perkara.</p>
      <p>Fungsi dua pemboleh ubah, <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>), mempunyai graf yang ialah <b>permukaan</b>. Dalam rajah, satu titik berkeliaran di lantai dan ketinggiannya di atas lantai ialah <i>f</i>(<i>x</i>, <i>y</i>).</p>
      <p>Idea kalkulus satu pemboleh ubah dibawa ke sini satu demi satu. Had datang dahulu, kemudian cerun dalam setiap arah (<b>terbitan separa</b>), <b>satah tangen</b> yang menggantikan garis tangen, dan <b>petua rantai</b> untuk lintasan merentasi permukaan.</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "Sebuah bukit: ketinggian sebagai fungsi tempat",
  },
  {
    kicker: '3.1', title: "Fungsi dua pemboleh ubah", sub: "satu ketinggian bagi setiap titik di lantai",
    body: `
      <p class="lede">Fungsi dua pemboleh ubah memberikan satu nombor bagi setiap titik (<i>x</i>, <i>y</i>) dalam <b>domain</b>nya. Bukit dalam rajah ialah</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>Pada titik (1, 1) ia ialah 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}. Puncak bukit berada di asalan, tempat <i>f</i> = 3, dan jauh daripada asalan sebutan kuasa dua negatif mengatasi, jadi bukit itu menurun dalam setiap arah.</p>
      <p>Sesetengah fungsi mengehadkan domain dengan sendirinya. <i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) memerlukan <i>x</i>² + <i>y</i>² ≤ 9, iaitu cakera berjejari 3, dan grafnya ialah separuh atas sebuah sfera.</p>
      <p>Fungsi tiga pemboleh ubah, seperti suhu <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) pada setiap titik dalam sebuah bilik, memerlukan empat dimensi untuk dilukis grafnya. Sebaliknya ia digambarkan melalui <b>permukaan aras</b>nya, iaitu permukaan tempat <i>T</i> mengambil satu nilai tetap.</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "Lengkung aras", sub: "peta sebuah bukit",
    body: `
      <p class="lede">Satah mengufuk <i>z</i> = <i>c</i> memotong permukaan di sepanjang satu lengkung. Apabila dijatuhkan ke lantai, lengkung itu ialah <b>lengkung aras</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>. Dilukis bersama bagi nilai <i>c</i> yang berjarak sama, lengkung aras membentuk <b>peta kontur</b>, seperti garis pada peta mendaki gunung.</p>
      <p>Bagi bukit itu, setiap lengkung aras ialah elips, condong oleh sebutan <i>xy</i>:</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>Rajah ini menyapu satah <i>z</i> = <i>c</i> ke atas bukit. Elips mengecil apabila <i>c</i> meningkat dan tertutup pada puncak apabila <i>c</i> = 3. Di atas ketinggian itu tiada lengkung aras langsung.</p>
      <p>Peta juga menunjukkan kecuraman. Di mana lengkung aras pada langkah yang sama rapat bersama, permukaan itu curam. Di mana ia terbentang berjauhan, permukaan itu hampir rata. Di sini ia rapat di sepanjang arah-<i>y</i>, kerana sebutan <i>y</i>²/2 bertambah lebih cepat daripada sebutan <i>x</i>²/4.</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "Lengkung aras, pada bukit dan pada lantai",
  },
  {
    kicker: '3.3', title: "Had dan keselanjaran", sub: "menghampiri dari setiap arah",
    body: `
      <p class="lede">Dalam satu pemboleh ubah, <i>x</i> hanya boleh menghampiri <i>a</i> dari dua sisi. Pada satah, (<i>x</i>, <i>y</i>) boleh menghampiri (<i>a</i>, <i>b</i>) melalui lintasan yang tak terhingga banyaknya, dan had mesti memberikan nilai yang sama di sepanjang kesemuanya.</p>
      <p>Ambil <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²) berhampiran asalan. Pada paksi-<i>x</i> (<i>y</i> = 0) ia ialah 0. Pada garis <i>y</i> = <i>x</i> ia ialah 2<i>x</i>²/2<i>x</i>² = 1. Dua lintasan memberikan dua jawapan, jadi</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>Dalam bentuk kutub <i>g</i> = sin 2θ. Ia hanya bergantung pada sudut, jadi di sepanjang setiap sinar ia mengekalkan ketinggian yang sama sehingga ke dalam. Titik merah berlari masuk di sepanjang enam sinar dan tidak pernah bertemu.</p>
      <p>Untuk menunjukkan had <i>wujud</i>, apitkannya. Bagi <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²), pecahan <i>x</i>²/(<i>x</i>² + <i>y</i>²) berada antara 0 dan 1, jadi |<i>h</i>| ≤ |<i>y</i>| → 0, dan hadnya ialah 0.</p>
      <p><i>f</i> adalah <b>selanjar</b> pada (<i>a</i>, <i>b</i>) apabila hadnya di situ sama dengan <i>f</i>(<i>a</i>, <i>b</i>). Polinomial selanjar di mana-mana, dan fungsi nisbah selanjar di mana penyebutnya bukan 0.</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sin 2θ: ketinggian berbeza pada setiap sinar",
  },
  {
    kicker: '3.4', title: "Terbitan separa", sub: "tahan satu pemboleh ubah",
    body: `
      <p class="lede">Bekukan <i>y</i> dan <i>f</i> menjadi fungsi <i>x</i> sahaja. Cerunnya ialah <b>terbitan separa</b> ∂<i>f</i>/∂<i>x</i>, cerun permukaan dalam arah-<i>x</i>. Membekukan <i>x</i> memberikan ∂<i>f</i>/∂<i>y</i> dengan cara yang sama.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>Dalam rajah, satah <i>y</i> = 1 menghiris bukit di sepanjang lengkung merah <i>z</i> = <i>f</i>(<i>x</i>, 1). Pada (1, 1) cerunnya ialah <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}. Lengkung dakwat ialah hirisan <i>x</i> = 1, dengan cerun <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}. Bukit itu menurun tiga kali lebih laju apabila menuju utara (+<i>y</i>) berbanding menuju timur (+<i>x</i>).</p>
      <p>Membeza sekali lagi memberikan <b>terbitan separa kedua</b>: <i>f<sub>xx</sub></i> = −1/2, <i>f<sub>yy</sub></i> = −1, dan yang bercampur <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4. Menurut <b>teorem Clairaut</b>, tertib pembezaan tidak pernah menjadi masalah apabila terbitan separa bercampur itu selanjar.</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "Hirisan y = 1 dan cerunnya",
  },
  {
    kicker: '3.5', title: "Satah tangen dan penghampiran linear", sub: "permukaan, dilihat dari dekat",
    body: `
      <p class="lede">Zum masuk pada permukaan yang licin dan ia kelihatan rata. Benda rata yang menyerupainya ialah <b>satah tangen</b>, yang mengandungi kedua-dua tangen hirisan daripada 3.4:</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>Pada (1, 1, 2.5): <i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1). Sebagai fungsi, ia ialah <b>pelinearan</b> <i>L</i>(<i>x</i>, <i>y</i>), anggaran linear terbaik bagi <i>f</i> berhampiran titik itu:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>Tembereng biru dalam rajah ialah sela antara satah dan bukit. Ia mengecil seperti <i>kuasa dua</i> jarak daripada titik itu, jadi ia lenyap jauh lebih cepat daripada jarak itu sendiri. Itulah maksud <b>terbezakan</b>.</p>
      <p>Idea yang sama dalam pembezaan: <i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)} menganggar perubahan sebenar Δ<i>z</i> = ${g(M.FA - M.Z0)}.</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "Satah tangen pada (1, 1)",
  },
  {
    kicker: '3.6', title: "Petua rantai", sub: "kadar di sepanjang satu lintasan",
    body: `
      <p class="lede">Berjalanlah di sepanjang lintasan (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) merentasi lantai dan ketinggian anda pada bukit ialah <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)). Setiap arah menyumbang cerunnya didarab dengan kelajuan anda bergerak ke arah itu:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>Pejalan itu mengelilingi bulatan <i>x</i> = 1.5 cos <i>t</i>, <i>y</i> = 1.5 sin <i>t</i>. Pada <i>t</i> = π/2 pejalan itu berada di (0, 1.5), tempat <i>f<sub>x</sub></i> = 0.375 dan <i>f<sub>y</sub></i> = −1.5, bergerak dengan <i>dx</i>/<i>dt</i> = −1.5 dan <i>dy</i>/<i>dt</i> = 0:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>Pejalan itu sedang menurun di situ. Dengan lebih banyak pemboleh ubah terdapat lebih banyak sebutan, satu bagi setiap lintasan dari <i>z</i> ke <i>t</i>.</p>
      <p>Petua rantai juga memberikan <b>pembezaan tersirat</b>. Jika <i>F</i>(<i>x</i>, <i>y</i>) = 0 mentakrifkan <i>y</i> sebagai fungsi <i>x</i>, maka <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0, jadi <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>.</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "Berjalan mengelilingi bukit",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "Graf f: setiap titik (x, y, f(x, y)) bagi −2 ≤ x, y ≤ 2. Garis grid padanya ialah hirisan x = pemalar dan y = pemalar.", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "Satu input (x, y) di lantai dan output f(x, y) sebagai ketinggian. Apabila input berkeliaran, titik merah menunggang di atas permukaan.", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "Bukit, dilukis samar supaya lengkung aras kelihatan menerusinya.", facts: () => [['top', "z = 3 pada (0, 0)"]] },
  lCurves: { text: "Lengkung yang sepanjangnya bukit berada pada ketinggian 0.5, 1, 1.5, 2 dan 2.5. Setiap satu ialah elips yang condong.", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "Lengkung yang sama di lantai: peta kontur. Langkah ketinggian yang sama, jadi di mana lengkung rapat bersama, bukit itu curam.", facts: () => [["jarak dalam ketinggian", '0.5']] },
  lPlane: { text: "Satah z = c menyapu ke atas dan ke bawah. Ia menemui bukit di sepanjang lengkung aras f(x, y) = c, dan terlepas bukit sepenuhnya apabila c > 3.", facts: s => [['c', f(s.level)], ["menemui bukit", s.level < 3 ? "di sepanjang elips" : "hanya di puncak"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sin 2θ. Di sepanjang setiap sinar dari asalan ia malar, jadi permukaan itu ialah tanjakan yang berpilin, dan setiap ketinggian dari −1 hingga 1 berhimpun di asalan.", facts: () => [["pada y = x", '1'], ["pada y = −x", '−1'], ["pada paksi", '0']] },
  mRays: { text: "Enam titik berlari masuk ke arah asalan di sepanjang sinar pada θ = 0, π/8, π/4, 3π/8, π/2 dan 3π/4. Setiap satu mengekalkan ketinggiannya sendiri, sin 2θ, sehingga ke dalam.", facts: s => [["jarak dari asalan", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "Setiap ketinggian antara −1 dan 1 ialah had di sepanjang suatu lintasan, jadi tiada satu nilai pun pada asalan yang boleh menjadikan g selanjar di situ.", facts: () => [['limit', "tidak wujud"]] },
  pSurf: { text: "Bukit. Cerunnya bergantung pada arah yang anda hadapi, jadi ia tiada satu “terbitan” tunggal: ia mempunyai satu terbitan separa bagi setiap pemboleh ubah.", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "Satah y = 1 menghiris bukit di sepanjang z = f(x, 1) = 2.5 − x²/4 + x/4. Tangen kepada lengkung ini mempunyai cerun ∂f/∂x pada setiap titik.", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "Satah x = 1 menghiris bukit di sepanjang z = f(1, y). Pada y = 1 tangennya mempunyai cerun ∂f/∂y = −3/4.", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "Bukit, melengkung menjauhi satah tangen pada setiap sisi: ia cekung ke bawah.", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "Satah tangen pada (1, 1, 2.5). Ia mengandungi garis tangen kedua-dua hirisan, jadi cerunnya ialah f_x dan f_y.", facts: () => [["cerun dalam x", '−1/4'], ["cerun dalam y", '−3/4']] },
  tGap: { text: "Sela menegak antara satah dan bukit di atas titik yang mengelilingi (1, 1). Separuhkan jaraknya dan sela itu mengecil kepada kira-kira suku.", facts: s => { const [x, y] = s.tplane; return [["jarak daripada (1, 1)", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "Bukit, samar, dengan lintasan pejalan di atasnya.", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "Lintasan di lantai: bulatan berjejari 1.5, satu pusingan apabila t pergi dari 0 ke 2π.", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "Lintasan yang sama diangkat ke atas bukit. Ia naik dan turun kerana bukit itu tidak bulat: ia paling rendah di mana lintasan melintasi arah-y yang curam.", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "Halaju pejalan, dilukis pada 0.7 daripada panjangnya. Kenaikannya dz/dt datang daripada petua rantai: f_x dx/dt + f_y dy/dt.", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};
