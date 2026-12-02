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
    kicker: "Bab 6", title: "Medan vektor dan integral garis", sub: "sebuah panah di setiap titik, dan kerja untuk bergerak melaluinya",
    body: `
      <p class="lede">Angin, arus sungai, gravitasi, medan listrik: masing-masing menaruh <b>sebuah panah di setiap titik</b> ruang. Fungsi yang melakukan itu disebut <b>medan vektor</b>.</p>
      <p>Gambar memperlihatkan salah satu yang paling sederhana, <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Setiap partikel merah bergerak mengikuti panah di tempatnya berada, sehingga medan membawa mereka berputar membentuk lingkaran.</p>
      <p>Bab ini menjumlahkan sebuah medan sepanjang suatu lintasan. <b>Integral garis</b> mengukur kerja yang dilakukan sebuah gaya pada benda yang bergerak sepanjang kurva. Beberapa medan, yaitu medan <b>konservatif</b>, hanya peduli pada titik awal dan titik akhir lintasan. <b>Teorema Green</b> menukar integral garis mengelilingi sebuah kurva tertutup dengan integral lipat dua atas daerah di dalamnya.</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "Partikel yang dibawa oleh F = ⟨−y, x⟩",
  },
  {
    kicker: '6.1', title: "Medan vektor", sub: "sebuah panah di setiap titik",
    body: `
      <p class="lede"><b>Medan vektor</b> pada bidang memberikan sebuah vektor untuk setiap titik:</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>Untuk menggambarnya, pilih sebuah kisi titik dan gambar <b>F</b> di masing-masing titik, diperkecil agar panah-panah tidak bertabrakan. Di sini <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Di (1, 0) nilainya ⟨0, 1⟩, lurus ke atas. Di (0, 2) nilainya ⟨−2, 0⟩, ke kiri.</p>
      <p>Dua fakta terlihat jelas. ⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0, sehingga setiap panah <b>tegak lurus terhadap garis dari titik asal</b>. Dan |<b>F</b>| = √(<i>x</i>² + <i>y</i>²), sehingga panah makin panjang seiring jarak.</p>
      <p><b>Garis alir</b> adalah lintasan yang kecepatannya selalu sama dengan medan: <b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>)). Untuk medan ini garis alirnya berupa lingkaran, masing-masing memerlukan 2π detik per putaran.</p>
      <p><b>Medan gradien</b> adalah ∇<i>f</i> untuk suatu fungsi <i>f</i>, seperti panah gradien pada Bab 4. Gravitasi Newton, <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³, adalah salah satunya, mengarah ke massa dan melemah sebagai 1/<i>r</i>².</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "F = ⟨−y, x⟩ pada sebuah kisi",
  },
  {
    kicker: '6.2', title: "Integral garis dari fungsi", sub: "menjumlahkan f sepanjang kurva",
    body: `
      <p class="lede">Untuk menjumlahkan fungsi <i>f</i> sepanjang kurva <i>C</i>, potong kurva menjadi potongan pendek sepanjang Δ<i>s</i>, kalikan masing-masing dengan <i>f</i> di situ, lalu jumlahkan. Dalam limit, dengan <i>C</i> dilukis oleh <b>r</b>(<i>t</i>) untuk <i>a</i> ≤ <i>t</i> ≤ <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p>Jika <i>f</i> adalah tinggi, ini adalah <b>luas pagar</b> yang berdiri di atas <i>C</i>. Ambil <i>C</i> seperempat lingkaran <b>r</b> = ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩, 0 ≤ <i>t</i> ≤ π/2, dan <i>f</i> = 1 + <i>xy</i>/2. Maka |<b>r</b>′| = 2 dan <i>f</i> = 1 + sin 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p>Dengan <i>f</i> = 1 jawabannya adalah panjang kurva, π. Jawabannya tidak bergantung pada cara <i>C</i> dilukis, atau arahnya, karena <i>ds</i> selalu positif.</p>
      <p>Mengintegralkan terhadap <i>dx</i> alih-alih <i>ds</i> berbeda: di sini <i>dx</i> = −2 sin <i>t dt</i>, sehingga ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3. Yang ini berubah tanda saat arahnya dibalik.</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds adalah luas pagar",
  },
  {
    kicker: '6.3', title: "Kerja dan integral garis dari medan", sub: "bagian F sepanjang lintasan",
    body: `
      <p class="lede">Gaya <b>F</b> yang menggerakkan benda sepanjang <i>C</i> melakukan kerja. Hanya bagian <b>F</b> sepanjang lintasan yang dihitung, yaitu <b>F</b> · <b>T</b>, dengan <b>T</b> vektor singgung satuan:</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>Ini juga ditulis ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>. Ambil <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ dari (2, 0) ke (0, 2) dengan dua cara.</p>
      <p><b>Busur</b> ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩: <b>F</b> · <b>r</b>′ = 4 sin² <i>t</i> + 4 cos² <i>t</i> = 4, sehingga <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}.</p>
      <p><b>Garis lurus</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩, 0 ≤ <i>t</i> ≤ 1: <b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4, sehingga <i>W</i> = ${f(M.WORK_SEG, 0)}.</p>
      <p>Ujung yang sama, kerja yang berbeda. Pada busur, <b>F</b> mengarah tepat sepanjang lintasan. Pada garis lurus hanya sebagian yang searah. Membalik lintasan membalik tanda kerja.</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "2π pada busur, 4 pada garis lurus",
  },
  {
    kicker: '6.4', title: "Medan konservatif", sub: "hanya ujung-ujungnya yang penting",
    body: `
      <p class="lede">Jika <b>F</b> = ∇φ untuk suatu fungsi φ, yaitu <b>potensial</b>, maka <b>F</b> bersifat <b>konservatif</b>. <b>Teorema dasar untuk integral garis</b> menyatakan</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>sehingga kerjanya sama pada <i>setiap</i> lintasan di antara ujung yang sama, dan nol mengelilingi setiap kurva tertutup.</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ adalah ∇(<i>xy</i>). Dari (0, 0) ke (2, 1), setiap lintasan memberikan φ(2, 1) − φ(0, 0) = 2:</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>Ujinya.</b> Jika ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ, maka <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>. Pada daerah terbuka tanpa lubang, ∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> juga sudah cukup. Untuk ⟨<i>y</i>, <i>x</i>⟩ keduanya bernilai 1. Untuk pusaran ⟨−<i>y</i>, <i>x</i>⟩ nilainya −1 dan 1, itulah sebabnya 6.3 menemukan dua jawaban.</p>
      <p>Untuk mencari φ, integralkan <i>P</i> terhadap <i>x</i>: ∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>). Lalu φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) harus sama dengan <i>Q</i> = <i>x</i>, sehingga <i>g</i> konstan.</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "Tiga lintasan, satu pendakian",
  },
  {
    kicker: '6.5', title: "Teorema Green", sub: "tepi, dari putaran di dalam",
    body: `
      <p class="lede">Misalkan <i>C</i> kurva tertutup sederhana yang dilukis <b>berlawanan arah jarum jam</b>, mengelilingi daerah <i>D</i>. Maka</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>Integrannya adalah <b>curl</b>: seberapa cepat kincir kecil di setiap titik akan berputar. Putaran sel-sel yang bertetangga saling meniadakan di sepanjang sisi bersama, dan hanya tepi luar yang tersisa.</p>
      <p>Untuk pusaran ⟨−<i>y</i>, <i>x</i>⟩, <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2 di mana-mana, dan setiap kincir berputar 1 radian per detik. Pada cakram berjari-jari 2:</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>Secara langsung: pada lingkaran <b>F</b> · <b>r</b>′ = 4, dikali 2π, juga menghasilkan 8π.</p>
      <p><b>Luas dari tepi.</b> Medan dengan curl 1, seperti ½⟨−<i>y</i>, <i>x</i>⟩, memberikan luas = ½∮ <i>x dy</i> − <i>y dx</i>. Untuk elips ⟨<i>a</i> cos <i>t</i>, <i>b</i> sin <i>t</i>⟩ integrannya <i>ab dt</i>, sehingga luasnya π<i>ab</i>.</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "Putaran di dalam, sirkulasi di sekeliling",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩ pada titik-titik berjarak 0.6, digambar dengan seperempat panjangnya. Setiap panah tegak lurus terhadap garis dari titik asal.", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "Partikel bergerak dengan kecepatan F. Mereka mengitari lingkaran dengan laju 1 radian per detik, sehingga setiap putaran memerlukan 2π detik, dekat maupun jauh.", facts: s => [['time', `${f(s.field, 1)} s dari ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: "C: seperempat lingkaran ⟨2 cos t, 2 sin t⟩ dari (2, 0) ke (0, 2). Lajunya |r′| = 2.", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "Pagar setinggi f = 1 + xy/2 berdiri di atas C, dibangun seiring angka pada tampilan berjalan. Luasnya adalah ∫ f ds.", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["f di sini", f(M.FENCE(x, y))], ["luas penuh", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "Pusaran F = ⟨−y, x⟩, sebagai acuan.", facts: () => [['curl', '2']] },
  wArc: { text: "Sepanjang busur, F (biru) mengarah tepat sepanjang lintasan, dengan |F| = 2 sepanjang jalan. Panah merah, F · T, adalah seluruh F.", facts: s => [["kerja sejauh ini", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "Sepanjang garis lurus, F (biru) miring terhadap lintasan. Hanya bagian tinta, F · T = √2, yang melakukan kerja.", facts: s => [["kerja sejauh ini", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "Potensial φ = xy digambar sebagai permukaan. Gradiennya adalah ⟨y, x⟩ = F.", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "Tiga lintasan menuju (2, 1), masing-masing diangkat ke φ. Kerja sepanjang sebuah lintasan adalah seberapa tinggi salinannya yang terangkat itu mendaki.", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "Awal dan akhir. Kerja = φ(akhir) − φ(awal), apa pun rutenya.", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "Cakram D berjari-jari 2.", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "Kincir air dalam pusaran. Masing-masing berputar dengan setengah curl, 1 radian per detik, sama di mana-mana.", facts: () => [["Q_x − P_y", '2'], ["∬ curl dA", '8π']] },
  gEdge: { text: "Tepi, berlawanan arah jarum jam. F · r′ = 4 sepanjang satu putaran penuh, sehingga sirkulasinya 4 · 2π.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};
