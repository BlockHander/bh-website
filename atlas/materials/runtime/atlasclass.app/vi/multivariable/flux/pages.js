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
    kicker: "Chương 7", title: "Thông lượng, định lí Stokes và độ phân kì", sub: "cái gì chảy qua một mặt",
    body: `
      <p class="lede">Chương 6 cộng một trường <i>dọc theo</i> một đường cong. Chương này cộng nó <i>xuyên qua</i> một mặt: mỗi giây có bao nhiêu nước đi qua một tấm lưới, bao nhiêu điện trường đi ra khỏi một chiếc hộp kín. Tổng đó là <b>thông lượng</b>.</p>
      <p>Hình cho thấy <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ đi ra khỏi một mặt cầu bán kính 2. Tại mỗi điểm nó xuyên qua mặt theo phương vuông góc.</p>
      <p>Hai đạo hàm mới của một trường, <b>độ phân kỳ (divergence)</b> và <b>độ xoáy (curl)</b>, dẫn đến hai định lý lớn cuối cùng. <b>Định lý Stokes</b> liên hệ curl qua một mặt với lưu số quanh biên của nó. <b>Định lý phân kỳ</b> liên hệ thông lượng ra khỏi một mặt kín với độ phân kỳ bên trong.</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "F = ⟨x, y, z⟩ đi ra khỏi một mặt cầu",
  },
  {
    kicker: '7.1', title: "Curl và độ phân kỳ", sub: "trường xoáy và lan ra như thế nào",
    body: `
      <p class="lede">Với <b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩, hãy coi ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ như một vectơ. Tích vô hướng của nó với <b>F</b> là <b>độ phân kỳ</b>, và tích có hướng của nó là <b>curl</b>:</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>Độ phân kỳ là một số: dòng chảy lan ra từ một điểm nhanh đến mức nào. Curl là một vectơ: phương của nó là trục mà một chong chóng nhỏ xíu quay quanh, và độ dài của nó bằng hai lần tốc độ quay của chong chóng.</p>
      <p>Trường xoắn <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ có div <b>S</b> = 1 + 1 = 2 và curl <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩. Các hạt của nó xoắn ra ngoài, và chong chóng quay với tốc độ 1 radian mỗi giây.</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>Hai đẳng thức đúng với mọi <i>f</i> và <b>F</b> trơn: curl(∇<i>f</i>) = <b>0</b>, nên các trường gradient không bao giờ xoáy, và div(curl <b>F</b>) = 0.</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "Vừa lan ra vừa quay",
  },
  {
    kicker: '7.2', title: "Mặt tham số và diện tích", sub: "một mặt từ một hình chữ nhật",
    body: `
      <p class="lede">Một đường cong cần một tham số; một mặt cần hai. <b>r</b>(<i>u</i>, <i>v</i>) ánh xạ một miền của mặt phẳng <i>uv</i> lên một mặt trong không gian. Paraboloid <i>z</i> = <i>x</i>² + <i>y</i>² với <i>x</i>² + <i>y</i>² ≤ 1 là</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>với 0 ≤ <i>u</i> ≤ 1 và 0 ≤ θ ≤ 2π. Một hình chữ nhật nhỏ Δ<i>u</i> × Δθ được ánh xạ thành một mảnh gần như là hình bình hành với các cạnh <b>r</b><sub><i>u</i></sub>Δ<i>u</i> và <b>r</b><sub>θ</sub>Δθ. Diện tích của nó là |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ, nên</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>Ở đây <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sin θ, <i>u</i>⟩, có độ dài <i>u</i>√(1 + 4<i>u</i>²):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>Vectơ <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> cũng là <b>pháp tuyến</b> của mặt, điều mà mục 7.3 cần đến. Với đồ thị <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>), công thức trở thành ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>.</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "Một mảnh: |r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "Thông lượng qua một mặt", sub: "tích phân mặt của F · n",
    body: `
      <p class="lede">Nếu <b>F</b> là vận tốc của một chất lưu, lượng đi qua một mảnh nhỏ mỗi giây là phần của <b>F</b> dọc theo pháp tuyến đơn vị <b>n</b>, nhân với diện tích mảnh. Cộng chúng lại cho ta <b>thông lượng</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>Dạng thứ hai không cần vectơ đơn vị: <b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> mang cả phương lẫn diện tích. Một mặt phải được <b>định hướng</b>, với một phía được chọn; với mặt kín thì đó là phía ngoài. Đổi <b>n</b> thì đổi dấu.</p>
      <p><b>Ra khỏi một mặt cầu.</b> Trên mặt cầu bán kính 2, <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ hướng thẳng ra ngoài với độ dài 2, nên <b>F</b> · <b>n</b> = 2. Thông lượng là 2 nhân diện tích 16π:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>Đi lên qua paraboloid.</b> Với <b>F</b> = ⟨0, 0, 1⟩, <b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>, và ∬ <i>u du d</i>θ = π. Một dòng thẳng đứng đều đi qua cái bát đúng bằng lượng đi qua đĩa phẳng bên dưới nó.</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "Thông lượng = 2 × 16π",
  },
  {
    kicker: '7.4', title: "Định lý Stokes", sub: "curl qua một mặt, tính từ biên của nó",
    body: `
      <p class="lede">Gọi <i>S</i> là một mặt có hướng với biên là đường cong kín <i>C</i>, được vẽ sao cho <i>S</i> ở bên trái bạn khi bạn đi dọc <i>C</i> với đầu hướng theo <b>n</b>. Khi đó</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>Đây là định lý Green với miền phẳng được nâng lên không gian. Chuyển động xoáy của mỗi mảnh nhỏ triệt tiêu chuyển động xoáy của các mảnh kề nó dọc theo cạnh chung, chỉ còn lại biên ngoài.</p>
      <p>Lấy trường xoáy <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩ và <i>C</i> là đường tròn bán kính 2 trong mặt phẳng <i>xy</i>, ngược chiều kim đồng hồ khi nhìn từ trên xuống. Trên <i>C</i>, <b>F</b> · <b>r</b>′ = 4, nên lưu số là 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}.</p>
      <p>Ở bên phải, curl <b>F</b> = ⟨0, 0, 2⟩ đi qua một mặt phồng dần từ một đĩa phẳng thành một bán cầu đầy đủ. Mỗi mảnh cho qua 2 lần bóng của nó trên sàn. Các bóng luôn cộng lại thành 4π, nên thông lượng của curl luôn là 8π.</p>
      <p>Vì vậy hai mặt bất kỳ có cùng biên thì có cùng thông lượng của một curl. Một trường không có curl trên miền không có lỗ thì có lưu số bằng không quanh mọi vòng kín, đó lại là phép kiểm tra trường bảo toàn ở 6.4.</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "Chỏm nào cũng vậy, cùng 8π",
  },
  {
    kicker: '7.5', title: "Định lý phân kỳ", sub: "thông lượng đi ra bằng lượng sinh ra bên trong",
    body: `
      <p class="lede">Gọi <i>E</i> là một vật rắn có biên <i>S</i> là một mặt kín, với <b>n</b> hướng ra ngoài. Khi đó</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>Độ phân kỳ là tốc độ chất lưu được sinh ra tại một điểm. Mọi thứ sinh ra bên trong đều phải đi ra qua mặt.</p>
      <p><b>Quả cầu đặc.</b> Với <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩, div <b>F</b> = 3. Trên quả cầu đặc bán kính 2, 3 nhân thể tích 32π/3 là 32π, chính là thông lượng tìm được ở 7.3 mà không cần chạm đến mặt cầu.</p>
      <p><b>Hình lập phương.</b> Với <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩ trên [0, 1]³, ∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}. Từng mặt một: các mặt tại <i>x</i>, <i>y</i>, <i>z</i> = 1 mỗi mặt cho ra 1, còn các mặt tại 0 không cho ra gì.</p>
      <p>Mọi định lý trong cuốn sách này có chung một dạng: tích phân của một đạo hàm trên một miền bằng hàm số trên biên của nó.</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["tích phân đường", "∫ ∇φ · <i>d</i><b>r</b>", "φ(cuối) − φ(đầu)"], ["Green, Stokes", "∬ curl <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "Sinh ra bên trong, chảy ra ngoài",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩, vẽ bằng 0.15 độ dài thật. Mỗi mũi tên hướng một phần ra xa gốc tọa độ và một phần vòng quanh nó.", facts: () => [["div S", '2'], ["curl S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "Các hạt chuyển động với vận tốc S. Mỗi hạt xoắn ra ngoài theo r = r₀eᵗ trong khi quay với tốc độ 1 radian mỗi giây. Một mảnh các hạt tăng diện tích với tốc độ div S = 2 trên mỗi đơn vị diện tích.", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "Một chong chóng trong dòng chảy quay với tốc độ bằng một nửa curl, 1 radian mỗi giây, quanh vectơ curl.", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["curl S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "Paraboloid z = x² + y² với x² + y² ≤ 1, dưới dạng r(u, θ). Các đường lưới là u = hằng số và θ = hằng số.", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "Ảnh của một hình chữ nhật nhỏ trong mặt phẳng uθ, 1/5 nhân π/6. Nó gần như là một hình bình hành.", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["diện tích ≈", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u và r_θ (màu mực) căng ra mảnh này. Tích có hướng của chúng (đỏ) là pháp tuyến của mặt, và độ dài của nó là diện tích trên mỗi đơn vị u θ.", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "Mặt cầu bán kính 2, định hướng ra ngoài.", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "F = ⟨x, y, z⟩ tại các điểm của mặt cầu. Ở đó nó bằng 2n, nên F · n = 2 tại mọi điểm.", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "Một mảnh của mặt cầu và pháp tuyến của nó. Thông lượng qua nó là F · n = 2 lần diện tích của nó.", facts: s => [["diện tích mảnh", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "Một mặt có biên là đường tròn bán kính 2. Độ cao của nó thay đổi từ 0 (đĩa) đến 2 (bán cầu).", facts: s => [['top', f(M.RC * s.stokes)], ["∬ curl F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "curl F = ⟨0, 0, 2⟩ tại các điểm của mặt. Qua mỗi mảnh nó mang 2 lần bóng của mảnh trên sàn.", facts: () => [["diện tích bóng", '4π']] },
  kEdge: { text: "Biên, ngược chiều kim đồng hồ khi nhìn từ trên xuống. F · r′ = 4 suốt vòng.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "Quả cầu đặc bán kính 2 và mặt cầu biên của nó.", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "Các hạt bị F = ⟨x, y, z⟩ cuốn đi tỏa ra từ tâm. div F = 3 ở mọi nơi, nên quả cầu sinh ra 3 × 32π/3 = 32π mỗi giây, tất cả đều đi qua mặt cầu.", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};
