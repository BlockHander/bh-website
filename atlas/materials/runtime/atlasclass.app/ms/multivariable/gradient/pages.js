// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pt = (x, y) => `(${[x, y].map(v => (v < 0 ? '−' : '') + Math.abs(v)).join(', ')})`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 4", title: "Kecerunan dan pengoptimuman", sub: "arah mana ke atas, dan di mana puncaknya",
    body: `
      <p class="lede">Apabila berdiri di lereng bukit, anda boleh melangkah ke mana-mana arah, dan setiap arah mempunyai cerunnya sendiri. Satu vektor, <b>kecerunan</b>, menyimpan semua cerun itu sekali gus.</p>
      <p>Rajah ini berdiri di (1, 1) pada bukit daripada Bab 3. Apabila arah biru berputar di lantai, tangen merah menunjukkan betapa curamnya bukit itu naik atau turun ke arah itu. Ia paling curam mendaki apabila anak panah biru sejajar dengan kecerunan.</p>
      <p>Separuh kedua bab ini menggunakan kecerunan untuk mencari titik tertinggi dan terendah suatu permukaan. Di dalam sesuatu rantau, cari di mana kecerunan ialah sifar. Pada sempadan atau di bawah kekangan, gunakan <b>pengganda Lagrange</b>.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 140, 26, 18), lit: 'dSlope', look: {}, scene: 'dir',
    fig: "Cerun dalam setiap arah",
  },
  {
    kicker: '4.1', title: "Terbitan berarah", sub: "cerun dalam mana-mana arah",
    body: `
      <p class="lede">Terbitan separa memberikan cerun ketika menghadap ke timur dan ke utara. Bagi vektor unit <b>u</b> = ⟨<i>a</i>, <i>b</i>⟩ yang menghala ke mana-mana arah lain, cerunnya ialah <b>terbitan berarah</b>:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = f_x a + f_y b = \nabla f \cdot \mathbf u`)}</div>
      <p>Di (1, 1), ∇<i>f</i> = ⟨−1/4, −3/4⟩. Menghadap timur laut, <b>u</b> = ⟨1, 1⟩/√2:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = \frac{-\tfrac14 - \tfrac34}{\sqrt2} = -\frac1{\sqrt2} \approx ${f(M.U45, 3)}`)}</div>
      <p>Menghadap ⟨3, 4⟩/5 memberikan −3/20 − 3/5 = ${f(M.U34)}. Arah itu mestilah vektor <i>unit</i>. Jika tidak, jawapannya diskalakan oleh panjangnya.</p>
      <p>Memandangkan ∇<i>f</i> · <b>u</b> = |∇<i>f</i>| cos θ, cerun paling besar, |∇<i>f</i>| = √10/4 ≈ ${f(M.GN, 3)}, apabila <b>u</b> menghala sepanjang ∇<i>f</i>. Ia paling negatif apabila menghadap arah bertentangan, dan sifar pada sudut tegak dengan ∇<i>f</i>, di sepanjang lengkung aras. Bacaan mengikut cerun apabila arah berputar satu pusingan penuh.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 155, 20, 16), lit: 'dU', look: {}, scene: 'dir',
    fig: "D_u f = ∇f · u",
  },
  {
    kicker: '4.2', title: "Kecerunan", sub: "pendakian paling curam, menyilang lengkung aras",
    body: `
      <p class="lede"><b>Kecerunan</b> menghimpunkan terbitan separa menjadi satu vektor di lantai:</p>
      <div class="eq">${tex(String.raw`\nabla f = \langle f_x,\ f_y\rangle = \left\langle -\frac x2 + \frac y4,\ -y + \frac x4 \right\rangle`)}</div>
      <p>Dua fakta menyusul daripada 4.1. ∇<i>f</i> menghala ke arah <i>f</i> meningkat paling cepat, dan panjangnya ialah kadar paling cepat itu. Dan ∇<i>f</i> <b>berserenjang dengan lengkung aras</b> yang melalui titik itu, kerana di sepanjang lengkung aras kadar perubahan ialah sifar.</p>
      <p>Pada peta, anak panah kecerunan merah menyilang setiap kontur biru pada sudut tegak. Ia paling panjang di mana kontur rapat bersama. Bola dakwat mengikutinya mendaki dari (1.8, −1.6) dan melengkung ke arah puncak. Itulah lintasan yang akan diambil air secara songsang.</p>
      <p>Dalam tiga pemboleh ubah, ∇<i>F</i> berserenjang dengan <b>permukaan aras</b> <i>F</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>k</i>, menjadikannya vektor normal bagi satah tangen. Bagi sfera <i>x</i>² + <i>y</i>² + <i>z</i>² = 9 di (2, 2, 1), ∇<i>F</i> = ⟨4, 4, 2⟩, dan satah tangennya ialah 2<i>x</i> + 2<i>y</i> + <i>z</i> = 9.</p>`,
    cam: cam('grad', [0, 0, 0], 150, 58, 16), lit: 'gField', look: {}, scene: 'grad',
    fig: "Medan kecerunan di atas peta kontur",
  },
  {
    kicker: '4.3', title: "Ekstrem setempat dan titik pelana", sub: "ujian terbitan kedua",
    body: `
      <p class="lede">Pada maksimum atau minimum setempat yang licin, permukaan itu mendatar, jadi kedua-dua terbitan separa ialah 0. Titik-titik itu, di mana ∇<i>f</i> = <b>0</b>, ialah <b>titik genting</b>. Bagi</p>
      <div class="eq">${tex(String.raw`g(x, y) = \frac{x^3 - 3x - y^3 + 3y}{4}`)}</div>
      <p><i>g<sub>x</sub></i> = (3<i>x</i>² − 3)/4 dan <i>g<sub>y</sub></i> = (3 − 3<i>y</i>²)/4 lenyap pada <i>x</i> = ±1, <i>y</i> = ±1: empat titik genting. <b>Ujian terbitan kedua</b> mengasingkannya menggunakan <i>D</i> = <i>f<sub>xx</sub></i><i>f<sub>yy</sub></i> − <i>f<sub>xy</sub></i>²:</p>
      ${rows(['point', "<i>D</i>", "<i>f<sub>xx</sub></i>", 'type'], M.CRIT.map(c => [pt(c.x, c.y), f(c.D), f(c.fxx, 1), c.kind]))}
      <p>Jika <i>D</i> &gt; 0 titik itu ialah maksimum (<i>f<sub>xx</sub></i> &lt; 0) atau minimum (<i>f<sub>xx</sub></i> &gt; 0). Jika <i>D</i> &lt; 0 ia ialah <b>titik pelana</b>, naik ke satu arah dan turun ke arah lain. Jika <i>D</i> = 0 ujian itu tidak memberitahu apa-apa.</p>
      <p>Gelang kecil menunjukkannya. Gelang di sekeliling maksimum kekal di bawah pusatnya dan gelang di sekeliling minimum kekal di atasnya. Gelang di sekeliling pelana naik dan turun dua kali setiap kali mengelilinginya.</p>`,
    cam: cam('crit', [0, 0, 0], 135, 30, 17), lit: 'cSad1', look: {}, scene: 'crit',
    fig: "Satu puncak, satu lekuk dan dua pelana",
  },
  {
    kicker: '4.4', title: "Ekstrem mutlak", sub: "pada rantau tertutup dan terbatas",
    body: `
      <p class="lede">Pada rantau yang <b>tertutup</b> (termasuk tepinya) dan <b>terbatas</b>, fungsi selanjar sentiasa mencapai maksimum mutlak dan minimum mutlak. Itulah <b>teorem nilai ekstrem</b>. Calonnya ialah titik genting di dalam dan titik terbaik pada tepi.</p>
      <p>Ambil <i>h</i> = <i>x</i>² + 2<i>y</i>² − 2<i>x</i> pada cakera <i>x</i>² + <i>y</i>² ≤ 4.</p>
      <p><b>Di dalam</b>: <i>h<sub>x</sub></i> = 2<i>x</i> − 2 = 0 dan <i>h<sub>y</sub></i> = 4<i>y</i> = 0 memberikan (1, 0), dengan <i>h</i> = −1.</p>
      <p><b>Pada tepi</b>: <i>y</i>² = 4 − <i>x</i>², jadi <i>h</i> = 8 − <i>x</i>² − 2<i>x</i> bagi −2 ≤ <i>x</i> ≤ 2. Terbitannya −2<i>x</i> − 2 ialah 0 pada <i>x</i> = −1, dengan <i>h</i> = 9. Hujung selang memberikan <i>h</i>(2, 0) = 0 dan <i>h</i>(−2, 0) = 8.</p>
      ${rows(['candidate', '(1, 0)', '(−1, ±√3)', '(2, 0)', '(−2, 0)'], [["<i>h</i>", '−1', '9', '0', '8']])}
      <p>Nilai terbesar ialah 9 pada (−1, ±√3), di tepi. Nilai terkecil ialah −1 pada (1, 0), di dalam. Titik yang berlari mengelilingi bibir rajah naik dan turun melalui semua nilai tepi.</p>`,
    cam: cam('abs', [0, 0, 1.2], 125, 22, 19), lit: 'aEdge', look: {}, scene: 'abs',
    fig: "Terendah di dalam, tertinggi di bibir",
  },
  {
    kicker: '4.5', title: "Pengganda Lagrange", sub: "titik terbaik pada suatu kekangan",
    body: `
      <p class="lede">Untuk menjadikan <i>f</i>(<i>x</i>, <i>y</i>) sebesar mungkin sambil kekal pada lengkung <i>g</i>(<i>x</i>, <i>y</i>) = <i>k</i>, berjalanlah di sepanjang lengkung itu dan perhatikan lengkung aras <i>f</i> yang anda silangi. Pada titik terbaik anda berhenti menyilanginya: lengkung aras hanya <b>menyentuh</b> kekangan. Lengkung yang bersentuhan mempunyai normal selari, jadi</p>
      <div class="eq">${tex(String.raw`\nabla f = \lambda\,\nabla g, \qquad g(x, y) = k`)}</div>
      <p>Maksimumkan <i>f</i> = <i>xy</i> pada bulatan <i>x</i>² + <i>y</i>² = 2. Maka ⟨<i>y</i>, <i>x</i>⟩ = λ⟨2<i>x</i>, 2<i>y</i>⟩, jadi <i>y</i> = 2λ<i>x</i> dan <i>x</i> = 2λ<i>y</i>. Bersama-sama, ini memaksa <i>x</i>² = <i>y</i>². Dengan kekangan, <i>x</i>² = <i>y</i>² = 1:</p>
      ${rows(['point', '(1, 1), (−1, −1)', '(1, −1), (−1, 1)'], [["<i>xy</i>", "maksimum 1", "minimum −1"], ['λ', '1/2', '−1/2']])}
      <p>Dalam rajah, ∇<i>f</i> merah dan ∇<i>g</i> biru bergerak mengelilingi bulatan. Keduanya sejajar tepat di mana bulatan menyentuh hiperbola merah <i>xy</i> = ±1, iaitu lengkung aras <i>f</i> yang dicapainya pada ekstremnya.</p>
      <p>λ mempunyai makna: ia ialah kadar nilai terbaik berubah apabila nilai kekangan <i>k</i> berubah.</p>`,
    cam: cam('lagr', [0, 0, 0], 150, 48, 16), lit: 'lGrads', look: {}, scene: 'lagr',
    fig: "∇f selari dengan ∇g",
  },
];

export const PLATES = {
  dSurf: { text: "Bukit dalam Bab 3, dan titik (1, 1, 2.5) tempat kita berdiri.", facts: () => [['f(1, 1)', '2.5'], ["∇f(1, 1)", '⟨−0.25, −0.75⟩']] },
  dU: { text: "Vektor unit u di lantai, berputar satu pusingan. Setiap arah mempunyai cerunnya sendiri.", facts: s => [['u', `⟨${f(Math.cos(s.dir))}, ${f(Math.sin(s.dir))}⟩`]] },
  dSlope: { text: "Tangen kepada bukit dalam arah u. Cerunnya ialah D_u f = ∇f · u, antara −|∇f| dan |∇f|.", facts: s => [["D_u f", f(M.DU(s.dir), 3)], ["paling besar yang mungkin", f(M.GN, 3)]] },
  dGrad: { text: "∇f(1, 1) = ⟨−1/4, −3/4⟩, dilukis pada dua kali panjangnya. Menghadap arah ini cerunnya paling curam, √10/4.", facts: () => [['|∇f|', f(M.GN, 4)], ['direction', `${f(M.UPHILL * 180 / Math.PI, 1)}° daripada +x`]] },
  gMap: { text: "Lengkung aras bukit pada ketinggian 0.5 hingga 2.5, dilihat dari atas.", facts: () => [['top', '(0, 0)']] },
  gField: { text: "Kecerunan pada setiap titik grid, dilukis pada 0.6 daripada panjangnya. Ia menghala lurus ke atas bukit, menyilang setiap lengkung aras pada sudut tegak, dan sifar hanya di puncak.", facts: () => [["∇f(1, 1)", '⟨−0.25, −0.75⟩'], ["∇f(0, 0)", '⟨0, 0⟩']] },
  gClimb: { text: "Lintasan yang sentiasa menuju sepanjang ∇f. Ia menemui setiap lengkung aras pada sudut tegak dan berakhir di puncak, tempat ∇f = 0.", facts: s => [['progress', `${f(100 * s.grad, 0)}%`]] },
  cSurf: { text: "g(x, y) = (x³ − 3x − y³ + 3y)/4, dipangkas kepada −1.6 ≤ z ≤ 1.6. Kecerunannya ialah sifar pada empat titik.", facts: () => [['g_x', "(3x² − 3)/4"], ['g_y', "(3 − 3y²)/4"]] },
  cMax: { text: "Maksimum setempat: D > 0 dan g_xx < 0. Setiap titik berdekatan lebih rendah; gelang di sekelilingnya kekal di bawah.", facts: () => [['g(−1, 1)', '1'], ['D', '2.25']] },
  cMin: { text: "Minimum setempat: D > 0 dan g_xx > 0. Gelang di sekelilingnya kekal di atas.", facts: () => [['g(1, −1)', '−1'], ['D', '2.25']] },
  cSad1: { text: "Pelana: D < 0. Di sepanjang x permukaan melengkung ke atas (g_xx > 0), di sepanjang y ia melengkung ke bawah (g_yy < 0). Gelang naik dan turun dua kali setiap pusingan.", facts: () => [['g(1, 1)', '0'], ['D', '−2.25']] },
  cSad2: { text: "Pelana yang satu lagi, di (−1, −1): di sini permukaan melengkung ke bawah di sepanjang x dan ke atas di sepanjang y.", facts: () => [['g(−1, −1)', '0'], ['D', '−2.25']] },
  aSurf: { text: "h(x, y) = x² + 2y² − 2x di atas cakera berjejari 2, dilukis pada sepertiga ketinggiannya.", facts: () => [['h_x', "2x − 2"], ['h_y', '4y']] },
  aEdge: { text: "Tepi cakera, diangkat ke atas permukaan. Di atasnya h = 8 − x² − 2x, fungsi satu pemboleh ubah.", facts: s => { const x = M.HR * Math.cos(s.abs), y = M.HR * Math.sin(s.abs); return [['point', `(${f(x)}, ${f(y)})`], ['h', f(M.Hf(x, y))]]; } },
  aMin: { text: "Satu-satunya titik genting di dalam cakera, dan titik terendah sekali.", facts: () => [['(1, 0)', "h = −1"]] },
  aMax: { text: "Titik tertinggi, pada tepi tempat 8 − x² − 2x memuncak pada x = −1. Tiada titik genting di dalam yang dapat menemuinya.", facts: () => [['(−1, ±√3)', "h = 9"]] },
  lSurf: { text: "z = xy, sebuah pelana. Tanpa kekangan, ia langsung tiada maksimum.", facts: () => [['∇(xy)', "⟨y, x⟩"]] },
  lCon: { text: "Kekangan x² + y² = 2 di lantai, dan diangkat ke atas permukaan. Lengkung yang diangkat naik dua kali dan turun dua kali.", facts: s => [["xy di sini", f(Math.cos(s.lagr) * Math.sin(s.lagr) * 2)]] },
  lLevel: { text: "Hiperbola xy = 1 dan xy = −1. Setiap satu menyentuh bulatan pada dua titik, ekstrem berkekangan.", facts: () => [['max', "1 pada (1, 1), (−1, −1)"], ['min', "−1 pada (1, −1), (−1, 1)"]] },
  lGrads: { text: "∇f (merah, skala 0.75) dan ∇g (biru, skala 0.3) pada satu titik yang bergerak mengelilingi bulatan. Apabila keduanya selari, ∇f = λ∇g.", facts: s => { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t); return [['∇f', `⟨${f(y)}, ${f(x)}⟩`], ['∇g', `⟨${f(2 * x)}, ${f(2 * y)}⟩`]]; } },
};
