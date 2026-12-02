// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 6", title: "Medan vektor dan kamiran garis", sub: "anak panah pada setiap titik, dan kerja untuk bergerak melaluinya",
    body: `
      <p class="lede">Angin, arus sungai, graviti, medan elektrik: setiap satunya meletakkan <b>anak panah pada setiap titik</b> dalam ruang. Fungsi yang berbuat demikian ialah <b>medan vektor</b>.</p>
      <p>Rajah ini menunjukkan salah satu yang paling mudah, <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Setiap zarah merah bergerak mengikut anak panah di tempatnya, jadi medan itu membawa mereka berpusing dalam bulatan.</p>
      <p>Bab ini menjumlahkan suatu medan di sepanjang satu lintasan. <b>Kamiran garis</b> mengukur kerja yang dilakukan oleh suatu daya ke atas benda yang bergerak di sepanjang lengkung. Sesetengah medan, iaitu medan <b>konservatif</b>, hanya mengambil kira di mana lintasan bermula dan berakhir. <b>Teorem Green</b> menukar kamiran garis mengelilingi satu gelung kepada kamiran berganda ke atas rantau di dalamnya.</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "Zarah dibawa oleh F = ⟨−y, x⟩",
  },
  {
    kicker: '6.1', title: "Medan vektor", sub: "anak panah pada setiap titik",
    body: `
      <p class="lede">Suatu <b>medan vektor</b> pada satah memberikan satu vektor kepada setiap titik:</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>Untuk melukisnya, pilih grid titik dan lukis <b>F</b> pada setiap titik, diskalakan supaya anak panah tidak bertindih. Di sini <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Di (1, 0) ia ialah ⟨0, 1⟩, lurus ke atas. Di (0, 2) ia ialah ⟨−2, 0⟩, ke kiri.</p>
      <p>Dua fakta kelihatan jelas. ⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0, jadi setiap anak panah <b>berserenjang dengan garis dari asalan</b>. Dan |<b>F</b>| = √(<i>x</i>² + <i>y</i>²), jadi anak panah bertambah panjang dengan jarak.</p>
      <p><b>Garis aliran</b> ialah lintasan yang halajunya sentiasa sama dengan medan: <b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>)). Bagi medan ini, garis aliran ialah bulatan, setiap satu mengambil 2π saat untuk satu pusingan.</p>
      <p><b>Medan kecerunan</b> ialah ∇<i>f</i> bagi suatu fungsi <i>f</i>, seperti anak panah kecerunan dalam Bab 4. Graviti Newton, <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³, ialah salah satunya, menghala ke jisim dan susut sebagai 1/<i>r</i>².</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "F = ⟨−y, x⟩ pada grid",
  },
  {
    kicker: '6.2', title: "Kamiran garis bagi fungsi", sub: "menjumlahkan f di sepanjang satu lengkung",
    body: `
      <p class="lede">Untuk menjumlahkan fungsi <i>f</i> di sepanjang lengkung <i>C</i>, potong lengkung itu kepada kepingan pendek berpanjang Δ<i>s</i>, darabkan setiap satu dengan <i>f</i> di situ, dan jumlahkan. Dalam had, dengan <i>C</i> dilakar oleh <b>r</b>(<i>t</i>) bagi <i>a</i> ≤ <i>t</i> ≤ <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p>Jika <i>f</i> ialah ketinggian, ini ialah <b>luas sebuah pagar</b> yang berdiri di atas <i>C</i>. Ambil <i>C</i> sebagai suku bulatan <b>r</b> = ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩, 0 ≤ <i>t</i> ≤ π/2, dan <i>f</i> = 1 + <i>xy</i>/2. Maka |<b>r</b>′| = 2 dan <i>f</i> = 1 + sin 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p>Dengan <i>f</i> = 1, jawapannya ialah panjang lengkung itu, π. Jawapan tidak bergantung pada cara <i>C</i> dilakar, atau arahnya, kerana <i>ds</i> sentiasa positif.</p>
      <p>Mengamirkan terhadap <i>dx</i> dan bukan <i>ds</i> adalah berbeza: <i>dx</i> = −2 sin <i>t dt</i> di sini, jadi ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3. Yang itu bertukar tanda apabila arah diterbalikkan.</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds ialah luas pagar",
  },
  {
    kicker: '6.3', title: "Kerja dan kamiran garis bagi medan", sub: "bahagian F di sepanjang lintasan",
    body: `
      <p class="lede">Daya <b>F</b> yang menggerakkan sesuatu objek di sepanjang <i>C</i> melakukan kerja. Hanya bahagian <b>F</b> di sepanjang lintasan yang diambil kira, <b>F</b> · <b>T</b>, dengan <b>T</b> ialah tangen unit:</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>Ia juga ditulis ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>. Ambil <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ dari (2, 0) ke (0, 2) melalui dua cara.</p>
      <p><b>Lengkok</b> ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩: <b>F</b> · <b>r</b>′ = 4 sin² <i>t</i> + 4 cos² <i>t</i> = 4, jadi <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}.</p>
      <p><b>Garis</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩, 0 ≤ <i>t</i> ≤ 1: <b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4, jadi <i>W</i> = ${f(M.WORK_SEG, 0)}.</p>
      <p>Hujung sama, kerja berbeza. Pada lengkok, <b>F</b> menghala tepat di sepanjang lintasan. Pada garis, hanya sebahagiannya yang berbuat demikian. Menyongsangkan lintasan menyongsangkan tanda kerja.</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "2π pada lengkok, 4 pada garis",
  },
  {
    kicker: '6.4', title: "Medan konservatif", sub: "hanya hujung yang penting",
    body: `
      <p class="lede">Jika <b>F</b> = ∇φ bagi suatu fungsi φ, iaitu <b>keupayaan</b>, maka <b>F</b> ialah <b>konservatif</b>. <b>Teorem asas bagi kamiran garis</b> menyatakan</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>jadi kerja adalah sama pada <i>setiap</i> lintasan antara hujung yang sama, dan sifar mengelilingi mana-mana gelung tertutup.</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ ialah ∇(<i>xy</i>). Dari (0, 0) ke (2, 1), setiap lintasan memberikan φ(2, 1) − φ(0, 0) = 2:</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>Ujiannya.</b> Jika ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ, maka <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>. Pada rantau terbuka tanpa lubang, ∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> juga mencukupi. Bagi ⟨<i>y</i>, <i>x</i>⟩ kedua-duanya ialah 1. Bagi pusaran ⟨−<i>y</i>, <i>x</i>⟩ ia ialah −1 dan 1, sebab itulah 6.3 mendapat dua jawapan.</p>
      <p>Untuk mencari φ, kamirkan <i>P</i> terhadap <i>x</i>: ∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>). Kemudian φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) mesti sama dengan <i>Q</i> = <i>x</i>, jadi <i>g</i> ialah pemalar.</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "Tiga lintasan, satu pendakian",
  },
  {
    kicker: '6.5', title: "Teorem Green", sub: "tepi, daripada putaran di dalam",
    body: `
      <p class="lede">Biar <i>C</i> ialah lengkung tertutup mudah yang dilakar <b>lawan arah jam</b>, mengelilingi rantau <i>D</i>. Maka</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>Kamirannya ialah <b>curl</b>: seberapa laju roda dayung kecil pada setiap titik akan berputar. Putaran sel-sel jiran saling membatalkan di sepanjang tepi yang dikongsi, dan hanya tepi luar yang tinggal.</p>
      <p>Bagi pusaran ⟨−<i>y</i>, <i>x</i>⟩, <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2 di mana-mana, dan setiap roda berputar pada 1 radian sesaat. Pada cakera berjejari 2:</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>Secara langsung: pada bulatan <b>F</b> · <b>r</b>′ = 4, didarab 2π, juga memberikan 8π.</p>
      <p><b>Luas daripada tepi.</b> Medan dengan curl 1, seperti ½⟨−<i>y</i>, <i>x</i>⟩, memberikan luas = ½∮ <i>x dy</i> − <i>y dx</i>. Bagi elips ⟨<i>a</i> cos <i>t</i>, <i>b</i> sin <i>t</i>⟩ kamirannya ialah <i>ab dt</i>, jadi luasnya ialah π<i>ab</i>.</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "Putaran di dalam, edaran di sekeliling",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩ pada titik berjarak 0.6, dilukis pada suku panjangnya. Setiap anak panah bersudut tegak dengan garis dari asalan.", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "Zarah yang bergerak dengan halaju F. Ia mengelilingi bulatan pada 1 radian sesaat, jadi setiap pusingan mengambil masa 2π saat, dekat atau jauh.", facts: s => [['time', `${f(s.field, 1)} s daripada ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: "C: suku bulatan ⟨2 cos t, 2 sin t⟩ dari (2, 0) ke (0, 2). Lajunya ialah |r′| = 2.", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "Pagar berketinggian f = 1 + xy/2 yang berdiri di atas C, dibina semasa bacaan berjalan. Luasnya ialah ∫ f ds.", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["f di sini", f(M.FENCE(x, y))], ["luas penuh", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "Pusaran F = ⟨−y, x⟩, sebagai rujukan.", facts: () => [['curl', '2']] },
  wArc: { text: "Di sepanjang lengkok, F (biru) menghala tepat di sepanjang lintasan, dengan |F| = 2 sepanjang jalan. Anak panah merah, F · T, ialah keseluruhan F.", facts: s => [["kerja setakat ini", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "Di sepanjang garis, F (biru) condong daripada lintasan. Hanya bahagian dakwat, F · T = √2, yang melakukan kerja.", facts: s => [["kerja setakat ini", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "Keupayaan φ = xy dilukis sebagai permukaan. Kecerunannya ialah ⟨y, x⟩ = F.", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "Tiga lintasan ke (2, 1), masing-masing diangkat ke atas φ. Kerja di sepanjang satu lintasan ialah setinggi mana salinan terangkatnya mendaki.", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "Permulaan dan penghujung. Kerja = φ(hujung) − φ(mula), apa pun laluannya.", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "Cakera D berjejari 2.", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "Roda dayung dalam pusaran. Setiap satu berputar pada separuh curl, 1 radian sesaat, sama di mana-mana.", facts: () => [["Q_x − P_y", '2'], ["∬ curl dA", '8π']] },
  gEdge: { text: "Tepi, lawan arah jam. F · r′ = 4 sepanjang jalan, jadi edarannya ialah 4 · 2π.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};
