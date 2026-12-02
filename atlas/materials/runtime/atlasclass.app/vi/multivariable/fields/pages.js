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
    kicker: "Chương 6", title: "Trường vectơ và tích phân đường", sub: "một mũi tên tại mỗi điểm, và công khi di chuyển qua chúng",
    body: `
      <p class="lede">Gió, dòng chảy của sông, trọng lực, điện trường: mỗi thứ đặt một <b>mũi tên tại mỗi điểm</b> của không gian. Một hàm làm được điều đó gọi là <b>trường vectơ</b>.</p>
      <p>Hình cho thấy một trong những trường đơn giản nhất, <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Mỗi hạt đỏ chuyển động theo mũi tên tại vị trí của nó, nên trường cuốn chúng đi thành các vòng tròn.</p>
      <p>Chương này cộng một trường dọc theo một đường đi. <b>Tích phân đường</b> đo công mà một lực sinh ra trên một vật chuyển động dọc theo một đường cong. Một số trường, gọi là trường <b>bảo toàn</b>, chỉ quan tâm đường đi bắt đầu và kết thúc ở đâu. <b>Định lý Green</b> đổi một tích phân đường quanh một vòng kín thành một tích phân kép trên miền bên trong nó.</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "Các hạt bị cuốn đi bởi F = ⟨−y, x⟩",
  },
  {
    kicker: '6.1', title: "Trường vectơ", sub: "một mũi tên tại mỗi điểm",
    body: `
      <p class="lede">Một <b>trường vectơ</b> trong mặt phẳng gán một vectơ cho mỗi điểm:</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>Để vẽ một trường, chọn một lưới điểm và vẽ <b>F</b> tại mỗi điểm, thu nhỏ lại để các mũi tên không va vào nhau. Ở đây <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Tại (1, 0) nó là ⟨0, 1⟩, hướng thẳng lên. Tại (0, 2) nó là ⟨−2, 0⟩, hướng sang trái.</p>
      <p>Có hai điều thấy rõ. ⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0, nên mọi mũi tên đều <b>vuông góc với đường thẳng nối từ gốc tọa độ</b>. Và |<b>F</b>| = √(<i>x</i>² + <i>y</i>²), nên các mũi tên dài ra theo khoảng cách.</p>
      <p><b>Đường dòng</b> là một đường đi có vận tốc luôn bằng trường: <b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>)). Với trường này, các đường dòng là những đường tròn, mỗi vòng mất 2π giây.</p>
      <p><b>Trường gradient</b> là ∇<i>f</i> của một hàm <i>f</i> nào đó, như các mũi tên gradient ở Chương 4. Trọng lực của Newton, <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³, là một trường như vậy, hướng về khối lượng và giảm theo 1/<i>r</i>².</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "F = ⟨−y, x⟩ trên một lưới",
  },
  {
    kicker: '6.2', title: "Tích phân đường của hàm số", sub: "cộng f dọc theo một đường cong",
    body: `
      <p class="lede">Để cộng một hàm <i>f</i> dọc theo một đường cong <i>C</i>, hãy cắt đường cong thành những đoạn ngắn có độ dài Δ<i>s</i>, nhân mỗi đoạn với <i>f</i> tại đó rồi lấy tổng. Trong giới hạn, với <i>C</i> được vẽ bởi <b>r</b>(<i>t</i>) cho <i>a</i> ≤ <i>t</i> ≤ <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p>Nếu <i>f</i> là một độ cao, đây là <b>diện tích của một bức rào</b> dựng trên <i>C</i>. Lấy <i>C</i> là cung phần tư đường tròn <b>r</b> = ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩, 0 ≤ <i>t</i> ≤ π/2, và <i>f</i> = 1 + <i>xy</i>/2. Khi đó |<b>r</b>′| = 2 và <i>f</i> = 1 + sin 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p>Với <i>f</i> = 1, đáp số là độ dài của đường cong, π. Đáp số không phụ thuộc vào cách vẽ <i>C</i>, hay theo chiều nào, vì <i>ds</i> luôn dương.</p>
      <p>Lấy tích phân theo <i>dx</i> thay vì <i>ds</i> thì khác: ở đây <i>dx</i> = −2 sin <i>t dt</i>, nên ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3. Giá trị này đổi dấu khi đổi chiều.</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds là diện tích của bức rào",
  },
  {
    kicker: '6.3', title: "Công và tích phân đường của trường", sub: "phần của F dọc theo đường đi",
    body: `
      <p class="lede">Một lực <b>F</b> làm một vật chuyển động dọc theo <i>C</i> thì sinh công. Chỉ phần của <b>F</b> dọc theo đường đi mới tính, <b>F</b> · <b>T</b>, trong đó <b>T</b> là vectơ tiếp tuyến đơn vị:</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>Nó cũng được viết là ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>. Lấy <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ từ (2, 0) đến (0, 2) theo hai cách.</p>
      <p><b>Cung tròn</b> ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩: <b>F</b> · <b>r</b>′ = 4 sin² <i>t</i> + 4 cos² <i>t</i> = 4, nên <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}.</p>
      <p><b>Đoạn thẳng</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩, 0 ≤ <i>t</i> ≤ 1: <b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4, nên <i>W</i> = ${f(M.WORK_SEG, 0)}.</p>
      <p>Cùng điểm đầu và điểm cuối, nhưng công khác nhau. Trên cung tròn, <b>F</b> chỉ thẳng dọc theo đường đi. Trên đoạn thẳng, chỉ một phần của nó như vậy. Đảo ngược một đường đi thì công đổi dấu.</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "2π trên cung tròn, 4 trên đoạn thẳng",
  },
  {
    kicker: '6.4', title: "Trường bảo toàn", sub: "chỉ hai đầu mút mới quan trọng",
    body: `
      <p class="lede">Nếu <b>F</b> = ∇φ với một hàm φ nào đó, gọi là <b>thế</b>, thì <b>F</b> là trường <b>bảo toàn</b>. <b>Định lý cơ bản của tích phân đường</b> nói rằng</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>nên công là như nhau trên <i>mọi</i> đường đi giữa cùng hai đầu mút, và bằng không quanh bất kỳ vòng kín nào.</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ là ∇(<i>xy</i>). Từ (0, 0) đến (2, 1), mọi đường đi đều cho φ(2, 1) − φ(0, 0) = 2:</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>Phép kiểm tra.</b> Nếu ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ thì <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>. Trên một miền mở không có lỗ, ∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> cũng là đủ. Với ⟨<i>y</i>, <i>x</i>⟩ cả hai bằng 1. Với trường xoáy ⟨−<i>y</i>, <i>x</i>⟩ chúng là −1 và 1, đó là lý do mục 6.3 tìm ra hai đáp số.</p>
      <p>Để tìm φ, lấy tích phân <i>P</i> theo <i>x</i>: ∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>). Khi đó φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) phải bằng <i>Q</i> = <i>x</i>, nên <i>g</i> là một hằng số.</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "Ba đường đi, một lần leo",
  },
  {
    kicker: '6.5', title: "Định lý Green", sub: "biên, từ chuyển động xoáy bên trong",
    body: `
      <p class="lede">Gọi <i>C</i> là một đường cong kín đơn được vẽ <b>ngược chiều kim đồng hồ</b>, bao quanh miền <i>D</i>. Khi đó</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>Hàm dưới dấu tích phân là <b>độ xoáy (curl)</b>: một chong chóng nhỏ xíu tại mỗi điểm sẽ quay nhanh đến mức nào. Chuyển động xoáy của các ô kề nhau triệt tiêu dọc theo cạnh chung, và chỉ còn lại biên ngoài.</p>
      <p>Với trường xoáy ⟨−<i>y</i>, <i>x</i>⟩, <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2 ở mọi nơi, và mọi chong chóng quay với tốc độ 1 radian mỗi giây. Trên đĩa bán kính 2:</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>Tính trực tiếp: trên đường tròn <b>F</b> · <b>r</b>′ = 4, nhân với 2π, cũng ra 8π.</p>
      <p><b>Diện tích từ biên.</b> Một trường có curl bằng 1, chẳng hạn ½⟨−<i>y</i>, <i>x</i>⟩, cho diện tích = ½∮ <i>x dy</i> − <i>y dx</i>. Với elip ⟨<i>a</i> cos <i>t</i>, <i>b</i> sin <i>t</i>⟩, hàm dưới dấu tích phân là <i>ab dt</i>, nên diện tích là π<i>ab</i>.</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "Xoáy bên trong, lưu số xung quanh",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩ tại các điểm cách nhau 0.6, vẽ bằng một phần tư độ dài thật. Mỗi mũi tên vuông góc với đường thẳng nối từ gốc tọa độ.", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "Các hạt chuyển động với vận tốc F. Chúng đi vòng tròn với tốc độ 1 radian mỗi giây, nên mỗi vòng mất 2π giây, dù ở gần hay xa.", facts: s => [['time', `${f(s.field, 1)} s trên ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: "C: cung phần tư đường tròn ⟨2 cos t, 2 sin t⟩ từ (2, 0) đến (0, 2). Tốc độ của nó là |r′| = 2.", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "Một bức rào cao f = 1 + xy/2 dựng trên C, được dựng dần khi số đọc chạy. Diện tích của nó là ∫ f ds.", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["f tại đây", f(M.FENCE(x, y))], ["diện tích đầy đủ", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "Trường xoáy F = ⟨−y, x⟩, để tham chiếu.", facts: () => [['curl', '2']] },
  wArc: { text: "Dọc theo cung tròn, F (xanh) chỉ đúng dọc theo đường đi, với |F| = 2 suốt đường. Mũi tên đỏ, F · T, chính là toàn bộ F.", facts: s => [["công đến nay", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "Dọc theo đoạn thẳng, F (xanh) nghiêng so với đường đi. Chỉ phần màu mực, F · T = √2, mới sinh công.", facts: s => [["công đến nay", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "Thế φ = xy vẽ thành một mặt. Gradient của nó là ⟨y, x⟩ = F.", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "Ba đường đi đến (2, 1), mỗi đường được nâng lên mặt φ. Công dọc theo một đường đi là độ cao mà bản sao được nâng của nó leo lên.", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "Điểm đầu và điểm cuối. Công = φ(cuối) − φ(đầu), bất kể đi đường nào.", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "Đĩa D bán kính 2.", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "Các chong chóng trong trường xoáy. Mỗi cái quay với tốc độ bằng một nửa curl, 1 radian mỗi giây, như nhau ở mọi nơi.", facts: () => [["Q_x − P_y", '2'], ["∬ curl dA", '8π']] },
  gEdge: { text: "Biên, ngược chiều kim đồng hồ. F · r′ = 4 suốt vòng, nên lưu số là 4 · 2π.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};
