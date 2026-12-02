// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Chương 5", title: "Tích phân bội", sub: "thể tích, từng cột một",
    body: `
      <p class="lede">Một tích phân đơn cộng các dải mỏng để được diện tích. Một <b>tích phân kép</b> cộng các cột mỏng để được thể tích, và một <b>tích phân bội ba</b> cộng các hộp nhỏ xíu lấp đầy một vật rắn.</p>
      <p>Hình dựng các cột trên một lưới vuông dưới một mái cong, mỗi cột cao bằng mái tại tâm của nó. Khi lưới mịn dần, tổng thể tích của chúng tiến sát đến thể tích dưới mặt.</p>
      <p>Chương này chỉ cách tính chính xác các tổng đó. Lặp một tích phân đơn bên trong một tích phân đơn khác. Đổi sang tọa độ cực, tọa độ trụ hay tọa độ cầu khi miền có dạng tròn. Đổi biến tổng quát bằng Jacobian. Trên đường đi, cũng các tích phân ấy cho khối lượng và khối tâm.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "Các cột dưới một mặt",
  },
  {
    kicker: '5.1', title: "Tích phân kép trên hình chữ nhật", sub: "Tổng Riemann và định lý Fubini",
    body: `
      <p class="lede">Cắt hình chữ nhật <i>R</i> thành các hình vuông nhỏ có diện tích Δ<i>A</i>, dựng trên mỗi hình một cột cao <i>f</i>(<i>x</i>, <i>y</i>), rồi cộng lại. Giới hạn là <b>tích phân kép</b>, thể tích dưới mặt:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>Với <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4 trên [0, 2] × [0, 2], mỗi cột được đo tại tâm của nó:</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p><b>Định lý Fubini</b> cho giá trị chính xác. Lấy tích phân theo <i>y</i> với <i>x</i> cố định, rồi lấy tích phân kết quả theo <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>Trên một hình chữ nhật, thứ tự nào cũng cho cùng một đáp số.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n cột, tiến sát đến 12",
  },
  {
    kicker: '5.2', title: "Tích phân kép trên miền tổng quát", sub: "các cận đi theo biên",
    body: `
      <p class="lede">Khi miền <i>D</i> không phải là hình chữ nhật, các cận trong trở thành các hàm số. Ở đây <i>D</i> nằm giữa parabol <i>y</i> = <i>x</i>²/2 và đường thẳng <i>y</i> = <i>x</i>, chúng gặp nhau tại <i>x</i> = 0 và <i>x</i> = 2.</p>
      <p>Cố định <i>x</i>. Lát cắt ngang qua <i>D</i> chạy từ <i>y</i> = <i>x</i>²/2 lên đến <i>y</i> = <i>x</i>, và diện tích của nó dưới mái <i>z</i> = 1 + <i>y</i> là</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>Quét lát cắt đỏ qua <i>D</i> sẽ cộng được thể tích:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>Cũng miền ấy đọc theo cách khác là 0 ≤ <i>y</i> ≤ 2 với <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>). Đảo thứ tự tích phân nghĩa là vẽ lại các cận từ hình. Chép lại sẽ không được. Với <i>f</i> = 1, tích phân chỉ là diện tích của <i>D</i>, ở đây là 2/3.</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "Một lát cắt quét qua D",
  },
  {
    kicker: '5.3', title: "Tích phân kép trong tọa độ cực", sub: "dA = r dr dθ",
    body: `
      <p class="lede">Một miền tròn dễ cắt hơn theo các đường tròn và các tia. Một hộp cực từ <i>r</i> đến <i>r</i> + Δ<i>r</i> và θ đến θ + Δθ có diện tích gần bằng <i>r</i> Δ<i>r</i> Δθ. Càng ra xa nó càng rộng, đó là nguồn gốc của thừa số <i>r</i> thêm vào:</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>Thể tích dưới <i>z</i> = 2 − <i>r</i>²/2 trên đĩa <i>r</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["các hộp cực", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>Giá trị chính xác là 4π ≈ ${f(M.V3, 3)}. Tọa độ cực cũng giải quyết một tích phân nổi tiếng. ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> trên cả mặt phẳng bằng π, nên ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> trên cả đường thẳng bằng √π.</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "Các hộp cực dưới một paraboloid",
  },
  {
    kicker: '5.4', title: "Khối lượng và khối tâm", sub: "tích phân có mật độ",
    body: `
      <p class="lede">Một tấm mỏng có mật độ ρ(<i>x</i>, <i>y</i>) (khối lượng trên mỗi đơn vị diện tích) có khối lượng ∬ ρ <i>dA</i>. <b>Khối tâm</b> của nó, điểm mà nó cân bằng trên đó, là trung bình của <i>x</i> và <i>y</i> có trọng số là mật độ:</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>Tam giác 0 ≤ <i>y</i> ≤ 2 − <i>x</i>, với ρ = 1 + <i>x</i>, đặc dần về bên phải. Trong hình, điều đó hiện ra là độ dày:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>Vậy (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR}). Với mật độ đều, nó sẽ cân bằng tại trọng tâm hình học (2/3, 2/3). Phần khối lượng dư ở bên phải kéo điểm cân bằng sang phải và, vì phía bên phải hẹp, hơi xuống dưới một chút.</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "Một tấm trên chiếc đinh",
  },
  {
    kicker: '5.5', title: "Tích phân bội ba", sub: "cộng một vật rắn",
    body: `
      <p class="lede">Một <b>tích phân bội ba</b> cộng <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> trên các hộp nhỏ xíu lấp đầy một vật rắn <i>E</i>. Với <i>f</i> = 1 nó là thể tích của <i>E</i>, và với một mật độ nó là khối lượng. Nó được tính như ba tích phân đơn lồng nhau, với các cận đọc ra từ vật rắn.</p>
      <p>Tứ diện bị cắt ra từ góc phần tám thứ nhất bởi <i>x</i> + <i>y</i> + <i>z</i> = 2:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>Hình lấy thứ tự <i>dz</i> sau cùng thay vào đó. Tại độ cao <i>z</i>, mặt cắt ngang là tam giác <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>, có diện tích (2 − <i>z</i>)²/2. Xếp chồng các lát cắt cho</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>Một tích phân bội ba có sáu thứ tự, và tất cả đều cho cùng một đáp số. Hãy chọn thứ tự có các cận đơn giản nhất.</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "Một lát cắt qua tứ diện",
  },
  {
    kicker: '5.6', title: "Tọa độ trụ và tọa độ cầu", sub: "vật rắn tròn, hộp tròn",
    body: `
      <p class="lede">Tọa độ <b>trụ</b> là tọa độ cực cộng thêm một độ cao: (<i>r</i>, θ, <i>z</i>), với <i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ. Tọa độ <b>cầu</b> dùng khoảng cách ρ từ gốc tọa độ, góc φ đo xuống từ trục <i>z</i> dương, và cùng góc θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>Hộp cầu màu đỏ cho thấy ρ² sin φ đến từ đâu. Các cạnh của nó dài khoảng Δρ, ρ Δφ và ρ sin φ Δθ.</p>
      <p>Que kem ốc quế nằm trong mặt cầu ρ = 2 và phía trên mặt nón φ = π/4 là một hộp trong tọa độ cầu:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>Đó là khoảng ${f(M.V6, 3)}. Khi φ chạy đến π thay vào đó, cùng tích phân ấy cho cả quả cầu đặc, 32π/3 ≈ ${f(M.BALL, 2)}.</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "Một que kem ốc quế, và một hộp cầu",
  },
  {
    kicker: '5.7', title: "Đổi biến", sub: "Jacobian",
    body: `
      <p class="lede">Một phép thế <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>), <i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) kéo giãn các diện tích nhỏ theo giá trị tuyệt đối của <b>Jacobian</b>:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p>Với <i>x</i> = 2<i>u</i> + <i>v</i>, <i>y</i> = <i>u</i> − <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p>Hình vuông đơn vị trong mặt phẳng <i>u</i>, <i>v</i> được ánh xạ lên hình bình hành có các đỉnh (0, 0), (2, 1), (3, 0) và (1, −1). Diện tích của nó là 3, và mỗi ô xanh có diện tích 1/16 rơi vào một ô đỏ có diện tích 3/16. Vậy</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>Tọa độ cực cũng là một phép đổi biến. Với <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ, Jacobian là <i>r</i>, chính là <i>r</i> trong <i>r</i> <i>dr</i> <i>d</i>θ.</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "Hình vuông đơn vị, được kéo giãn ba lần",
  },
];

export const PLATES = {
  bSurf: { text: "Mái z = 4 − x²/2 − y²/4 trên hình vuông [0, 2] × [0, 2]. Thể tích dưới nó là 12.", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "Một cột trên mỗi ô vuông, cao bằng mái tại tâm của ô. Tổng của chúng là một tổng Riemann.", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D: nằm giữa parabol y = x²/2 ở dưới và đường thẳng y = x ở trên, với 0 ≤ x ≤ 2.", facts: () => [['area', '2/3']] },
  iSurf: { text: "Mái z = 1 + y, chỉ đứng trên D.", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "Lát cắt tại một x cố định: y chạy từ x²/2 đến x. Diện tích A(x) của nó là tích phân trong, và thể tích là ∫ A(x) dx.", facts: s => [['x', f(s.iter)], ["y từ", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2, một chỏm paraboloid chạm sàn tại r = 2.", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "Các hộp cực: những vòng được cắt thành các hình quạt. Mỗi hộp có diện tích r Δr Δθ tại bán kính giữa của nó, nên các hộp ngoài lớn hơn.", facts: s => { const w = M.WEDGES[s.polar]; return [["hình quạt × vòng", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "Tấm hình tam giác, vẽ dày 0.25 trên mỗi đơn vị mật độ: mật độ 1 ở mép trái, 3 ở mũi bên phải.", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "Khối tâm, nơi một chiếc đinh giữ tấm nằm ngang. Nó chòng chành một chút rồi vẫn đứng yên.", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "Trọng tâm hình học, điểm cân bằng khi mật độ đều: trung bình các đỉnh, (2/3, 2/3).", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "Tứ diện có các đỉnh (0, 0, 0), (2, 0, 0), (0, 2, 0) và (0, 0, 2).", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "Lát cắt tại độ cao z: tam giác x + y ≤ 2 − z trong góc phần tư thứ nhất.", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "Que kem ốc quế: mặt nón φ = π/4 ở dưới, được đậy bởi mặt cầu ρ = 2.", facts: () => [['volume', f(M.V6, 4)], ["phần của quả cầu đặc", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "Một hộp giới hạn bởi hai mặt cầu, hai mặt nón và hai nửa mặt phẳng. Thể tích của nó khoảng ρ² sin φ Δρ Δφ Δθ.", facts: () => [["ρ từ", "1.3 đến 1.7"], ["φ từ", "0.42 đến 0.67"]] },
  sRho: { text: "Đoạn thẳng từ gốc tọa độ đến đỉnh xa của hộp: độ dài của nó là ρ, góc của nó đo xuống từ +z là φ, và góc của bóng nó trên sàn là θ.", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "Hình vuông đơn vị của mặt phẳng u, v, vẽ phía trên mặt phẳng x, y để phân biệt hai mặt phẳng.", facts: () => [['area', '1']] },
  jImage: { text: "Ảnh của hình vuông qua x = 2u + v, y = u − v: một hình bình hành có diện tích 3 = |J| nhân diện tích hình vuông.", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "Một ô nhỏ và ảnh của nó. Một ánh xạ tuyến tính kéo giãn mọi ô theo cùng một hệ số, |J| = 3.", facts: s => [['cell', `${s.jac + 1} trên 16`], ['area', '1/16 → 3/16']] },
};
