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
    kicker: "Chương 4", title: "Gradient và tối ưu hóa", sub: "hướng nào là lên dốc, và đỉnh ở đâu",
    body: `
      <p class="lede">Đứng trên sườn đồi, bạn có thể bước theo bất kỳ hướng nào, và mỗi hướng có độ dốc riêng. Một vectơ, <b>gradient</b>, chứa tất cả những độ dốc đó cùng một lúc.</p>
      <p>Hình đứng tại (1, 1) trên ngọn đồi ở Chương 3. Khi hướng xanh xoay trên sàn, tiếp tuyến đỏ cho thấy đồi dâng lên hay hạ xuống dốc đến mức nào theo hướng đó. Dốc lên nhiều nhất khi mũi tên xanh thẳng hàng với gradient.</p>
      <p>Nửa sau của chương dùng gradient để tìm điểm cao nhất và thấp nhất của một mặt. Bên trong một miền, hãy tìm nơi gradient bằng không. Trên biên hoặc dưới một ràng buộc, dùng <b>nhân tử Lagrange</b>.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 140, 26, 18), lit: 'dSlope', look: {}, scene: 'dir',
    fig: "Độ dốc theo mọi hướng",
  },
  {
    kicker: '4.1', title: "Đạo hàm theo hướng", sub: "độ dốc theo một hướng bất kỳ",
    body: `
      <p class="lede">Các đạo hàm riêng cho độ dốc khi đi về phía đông và về phía bắc. Với một vectơ đơn vị <b>u</b> = ⟨<i>a</i>, <i>b</i>⟩ hướng theo bất kỳ phía nào khác, độ dốc là <b>đạo hàm theo hướng</b>:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = f_x a + f_y b = \nabla f \cdot \mathbf u`)}</div>
      <p>Tại (1, 1), ∇<i>f</i> = ⟨−1/4, −3/4⟩. Quay mặt về phía đông bắc, <b>u</b> = ⟨1, 1⟩/√2:</p>
      <div class="eq">${tex(String.raw`D_{\mathbf u}f = \frac{-\tfrac14 - \tfrac34}{\sqrt2} = -\frac1{\sqrt2} \approx ${f(M.U45, 3)}`)}</div>
      <p>Quay mặt theo ⟨3, 4⟩/5 cho −3/20 − 3/5 = ${f(M.U34)}. Hướng phải là một vectơ <i>đơn vị</i>. Nếu không, đáp số bị nhân với độ dài của nó.</p>
      <p>Vì ∇<i>f</i> · <b>u</b> = |∇<i>f</i>| cos θ, độ dốc lớn nhất, |∇<i>f</i>| = √10/4 ≈ ${f(M.GN, 3)}, khi <b>u</b> hướng theo ∇<i>f</i>. Nó âm nhất khi quay về hướng ngược lại, và bằng không khi vuông góc với ∇<i>f</i>, dọc theo đường mức. Số đọc theo dõi độ dốc khi hướng quay đúng một vòng.</p>`,
    cam: cam('dir', [0.6, 0.6, 1.4], 155, 20, 16), lit: 'dU', look: {}, scene: 'dir',
    fig: "D_u f = ∇f · u",
  },
  {
    kicker: '4.2', title: "Gradient", sub: "dốc nhất lên cao, cắt ngang các đường mức",
    body: `
      <p class="lede"><b>Gradient</b> gom các đạo hàm riêng thành một vectơ duy nhất trên sàn:</p>
      <div class="eq">${tex(String.raw`\nabla f = \langle f_x,\ f_y\rangle = \left\langle -\frac x2 + \frac y4,\ -y + \frac x4 \right\rangle`)}</div>
      <p>Hai điều suy ra từ 4.1. ∇<i>f</i> chỉ hướng mà <i>f</i> tăng nhanh nhất, và độ dài của nó là tốc độ nhanh nhất đó. Và ∇<i>f</i> <b>vuông góc với đường mức</b> đi qua điểm, vì dọc theo một đường mức tốc độ biến thiên bằng không.</p>
      <p>Trên bản đồ, các mũi tên gradient đỏ cắt mọi đường đồng mức xanh theo góc vuông. Chúng dài nhất ở nơi các đường đồng mức dồn sát lại. Quả bóng màu mực đi theo chúng lên dốc từ (1.8, −1.6) và uốn cong về phía đỉnh. Đó là đường mà nước sẽ chảy theo chiều ngược lại.</p>
      <p>Với ba biến, ∇<i>F</i> vuông góc với <b>mặt mức</b> <i>F</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>k</i>, nên là một vectơ pháp tuyến của mặt phẳng tiếp xúc. Với mặt cầu <i>x</i>² + <i>y</i>² + <i>z</i>² = 9 tại (2, 2, 1), ∇<i>F</i> = ⟨4, 4, 2⟩, và mặt phẳng tiếp xúc là 2<i>x</i> + 2<i>y</i> + <i>z</i> = 9.</p>`,
    cam: cam('grad', [0, 0, 0], 150, 58, 16), lit: 'gField', look: {}, scene: 'grad',
    fig: "Trường gradient trên bản đồ đường mức",
  },
  {
    kicker: '4.3', title: "Cực trị địa phương và điểm yên ngựa", sub: "phép thử đạo hàm bậc hai",
    body: `
      <p class="lede">Tại một điểm cực đại hay cực tiểu địa phương trơn, mặt là bằng phẳng, nên cả hai đạo hàm riêng đều bằng 0. Những điểm đó, nơi ∇<i>f</i> = <b>0</b>, là các <b>điểm tới hạn</b>. Với</p>
      <div class="eq">${tex(String.raw`g(x, y) = \frac{x^3 - 3x - y^3 + 3y}{4}`)}</div>
      <p><i>g<sub>x</sub></i> = (3<i>x</i>² − 3)/4 và <i>g<sub>y</sub></i> = (3 − 3<i>y</i>²)/4 triệt tiêu tại <i>x</i> = ±1, <i>y</i> = ±1: bốn điểm tới hạn. <b>Phép thử đạo hàm bậc hai</b> phân loại chúng bằng <i>D</i> = <i>f<sub>xx</sub></i><i>f<sub>yy</sub></i> − <i>f<sub>xy</sub></i>²:</p>
      ${rows(['point', "<i>D</i>", "<i>f<sub>xx</sub></i>", 'type'], M.CRIT.map(c => [pt(c.x, c.y), f(c.D), f(c.fxx, 1), c.kind]))}
      <p>Nếu <i>D</i> &gt; 0 thì điểm đó là cực đại (<i>f<sub>xx</sub></i> &lt; 0) hoặc cực tiểu (<i>f<sub>xx</sub></i> &gt; 0). Nếu <i>D</i> &lt; 0 thì đó là <b>điểm yên ngựa</b>, lên theo hướng này và xuống theo hướng khác. Nếu <i>D</i> = 0 thì phép thử không cho kết luận gì.</p>
      <p>Các vòng nhỏ cho thấy điều đó. Vòng quanh điểm cực đại nằm dưới tâm của nó, còn vòng quanh điểm cực tiểu nằm trên. Các vòng quanh điểm yên ngựa lên rồi xuống hai lần mỗi vòng.</p>`,
    cam: cam('crit', [0, 0, 0], 135, 30, 17), lit: 'cSad1', look: {}, scene: 'crit',
    fig: "Một đỉnh, một hố và hai điểm yên ngựa",
  },
  {
    kicker: '4.4', title: "Cực trị tuyệt đối", sub: "trên một miền đóng và bị chặn",
    body: `
      <p class="lede">Trên một miền <b>đóng</b> (gồm cả biên) và <b>bị chặn</b>, một hàm liên tục luôn đạt giá trị lớn nhất tuyệt đối và nhỏ nhất tuyệt đối. Đó là <b>định lý giá trị cực trị</b>. Các ứng viên là các điểm tới hạn bên trong và các điểm tốt nhất trên biên.</p>
      <p>Lấy <i>h</i> = <i>x</i>² + 2<i>y</i>² − 2<i>x</i> trên đĩa <i>x</i>² + <i>y</i>² ≤ 4.</p>
      <p><b>Bên trong</b>: <i>h<sub>x</sub></i> = 2<i>x</i> − 2 = 0 và <i>h<sub>y</sub></i> = 4<i>y</i> = 0 cho (1, 0), tại đó <i>h</i> = −1.</p>
      <p><b>Trên biên</b>: <i>y</i>² = 4 − <i>x</i>², nên <i>h</i> = 8 − <i>x</i>² − 2<i>x</i> với −2 ≤ <i>x</i> ≤ 2. Đạo hàm của nó −2<i>x</i> − 2 bằng 0 tại <i>x</i> = −1, nơi <i>h</i> = 9. Hai đầu mút của đoạn cho <i>h</i>(2, 0) = 0 và <i>h</i>(−2, 0) = 8.</p>
      ${rows(['candidate', '(1, 0)', '(−1, ±√3)', '(2, 0)', '(−2, 0)'], [["<i>h</i>", '−1', '9', '0', '8']])}
      <p>Giá trị lớn nhất là 9 tại (−1, ±√3), trên biên. Giá trị nhỏ nhất là −1 tại (1, 0), bên trong. Điểm chạy quanh vành của hình tăng rồi giảm qua mọi giá trị trên biên.</p>`,
    cam: cam('abs', [0, 0, 1.2], 125, 22, 19), lit: 'aEdge', look: {}, scene: 'abs',
    fig: "Thấp nhất ở bên trong, cao nhất trên vành",
  },
  {
    kicker: '4.5', title: "Nhân tử Lagrange", sub: "điểm tốt nhất trên một ràng buộc",
    body: `
      <p class="lede">Để làm <i>f</i>(<i>x</i>, <i>y</i>) lớn nhất có thể mà vẫn ở trên đường cong <i>g</i>(<i>x</i>, <i>y</i>) = <i>k</i>, hãy đi dọc theo đường cong và quan sát các đường mức của <i>f</i> mà bạn cắt qua. Tại điểm tốt nhất, bạn thôi cắt chúng: đường mức vừa <b>tiếp xúc</b> với ràng buộc. Các đường cong tiếp xúc có pháp tuyến song song, nên</p>
      <div class="eq">${tex(String.raw`\nabla f = \lambda\,\nabla g, \qquad g(x, y) = k`)}</div>
      <p>Cực đại hóa <i>f</i> = <i>xy</i> trên đường tròn <i>x</i>² + <i>y</i>² = 2. Khi đó ⟨<i>y</i>, <i>x</i>⟩ = λ⟨2<i>x</i>, 2<i>y</i>⟩, nên <i>y</i> = 2λ<i>x</i> và <i>x</i> = 2λ<i>y</i>. Cùng nhau chúng buộc <i>x</i>² = <i>y</i>². Với ràng buộc, <i>x</i>² = <i>y</i>² = 1:</p>
      ${rows(['point', '(1, 1), (−1, −1)', '(1, −1), (−1, 1)'], [["<i>xy</i>", "cực đại 1", "cực tiểu −1"], ['λ', '1/2', '−1/2']])}
      <p>Trong hình, ∇<i>f</i> đỏ và ∇<i>g</i> xanh chạy quanh đường tròn. Chúng thẳng hàng đúng ở nơi đường tròn tiếp xúc với các hyperbol đỏ <i>xy</i> = ±1, là những đường mức của <i>f</i> mà nó chạm tới ở các cực trị.</p>
      <p>λ có một ý nghĩa: đó là tốc độ mà giá trị tốt nhất thay đổi khi giá trị ràng buộc <i>k</i> thay đổi.</p>`,
    cam: cam('lagr', [0, 0, 0], 150, 48, 16), lit: 'lGrads', look: {}, scene: 'lagr',
    fig: "∇f song song với ∇g",
  },
];

export const PLATES = {
  dSurf: { text: "Ngọn đồi của Chương 3, và điểm (1, 1, 2.5) nơi chúng ta đứng.", facts: () => [['f(1, 1)', '2.5'], ["∇f(1, 1)", '⟨−0.25, −0.75⟩']] },
  dU: { text: "Một vectơ đơn vị u trên sàn, quay một vòng. Mỗi hướng có độ dốc riêng.", facts: s => [['u', `⟨${f(Math.cos(s.dir))}, ${f(Math.sin(s.dir))}⟩`]] },
  dSlope: { text: "Tiếp tuyến của ngọn đồi theo hướng u. Độ dốc của nó là D_u f = ∇f · u, nằm giữa −|∇f| và |∇f|.", facts: s => [["D_u f", f(M.DU(s.dir), 3)], ["lớn nhất có thể", f(M.GN, 3)]] },
  dGrad: { text: "∇f(1, 1) = ⟨−1/4, −3/4⟩, vẽ bằng hai lần độ dài thật. Quay mặt theo hướng này thì độ dốc lớn nhất, √10/4.", facts: () => [['|∇f|', f(M.GN, 4)], ['direction', `${f(M.UPHILL * 180 / Math.PI, 1)}° tính từ +x`]] },
  gMap: { text: "Các đường mức của ngọn đồi ở các độ cao từ 0.5 đến 2.5, nhìn từ trên xuống.", facts: () => [['top', '(0, 0)']] },
  gField: { text: "Gradient tại mỗi điểm lưới, vẽ bằng 0.6 độ dài thật. Nó hướng thẳng lên dốc, cắt mỗi đường mức theo góc vuông, và chỉ bằng không ở đỉnh.", facts: () => [["∇f(1, 1)", '⟨−0.25, −0.75⟩'], ["∇f(0, 0)", '⟨0, 0⟩']] },
  gClimb: { text: "Một đường đi luôn hướng theo ∇f. Nó cắt mọi đường mức theo góc vuông và kết thúc ở đỉnh, nơi ∇f = 0.", facts: s => [['progress', `${f(100 * s.grad, 0)}%`]] },
  cSurf: { text: "g(x, y) = (x³ − 3x − y³ + 3y)/4, cắt bớt về −1.6 ≤ z ≤ 1.6. Gradient của nó bằng không tại bốn điểm.", facts: () => [['g_x', "(3x² − 3)/4"], ['g_y', "(3 − 3y²)/4"]] },
  cMax: { text: "Một cực đại địa phương: D > 0 và g_xx < 0. Mọi điểm lân cận đều thấp hơn; vòng quanh nó nằm dưới.", facts: () => [['g(−1, 1)', '1'], ['D', '2.25']] },
  cMin: { text: "Một cực tiểu địa phương: D > 0 và g_xx > 0. Vòng quanh nó nằm trên.", facts: () => [['g(1, −1)', '−1'], ['D', '2.25']] },
  cSad1: { text: "Một điểm yên ngựa: D < 0. Theo x mặt cong lên (g_xx > 0), theo y mặt cong xuống (g_yy < 0). Vòng lên rồi xuống hai lần mỗi vòng.", facts: () => [['g(1, 1)', '0'], ['D', '−2.25']] },
  cSad2: { text: "Điểm yên ngựa còn lại, tại (−1, −1): ở đây mặt cong xuống theo x và cong lên theo y.", facts: () => [['g(−1, −1)', '0'], ['D', '−2.25']] },
  aSurf: { text: "h(x, y) = x² + 2y² − 2x trên đĩa bán kính 2, vẽ bằng một phần ba chiều cao thật.", facts: () => [['h_x', "2x − 2"], ['h_y', '4y']] },
  aEdge: { text: "Biên của đĩa, được nâng lên mặt. Trên đó h = 8 − x² − 2x, một hàm của một biến.", facts: s => { const x = M.HR * Math.cos(s.abs), y = M.HR * Math.sin(s.abs); return [['point', `(${f(x)}, ${f(y)})`], ['h', f(M.Hf(x, y))]]; } },
  aMin: { text: "Điểm tới hạn duy nhất bên trong đĩa, và là điểm thấp nhất trong tất cả.", facts: () => [['(1, 0)', "h = −1"]] },
  aMax: { text: "Các điểm cao nhất, trên biên, nơi 8 − x² − 2x đạt đỉnh tại x = −1. Không điểm tới hạn nào bên trong có thể tìm ra chúng.", facts: () => [['(−1, ±√3)', "h = 9"]] },
  lSurf: { text: "z = xy, một yên ngựa. Không có ràng buộc thì nó chẳng có cực đại nào cả.", facts: () => [['∇(xy)', "⟨y, x⟩"]] },
  lCon: { text: "Ràng buộc x² + y² = 2 trên sàn, và được nâng lên mặt. Đường cong được nâng lên tăng hai lần và giảm hai lần.", facts: s => [["xy tại đây", f(Math.cos(s.lagr) * Math.sin(s.lagr) * 2)]] },
  lLevel: { text: "Các hyperbol xy = 1 và xy = −1. Mỗi cái tiếp xúc với đường tròn tại hai điểm, các cực trị có ràng buộc.", facts: () => [['max', "1 tại (1, 1), (−1, −1)"], ['min', "−1 tại (1, −1), (−1, 1)"]] },
  lGrads: { text: "∇f (đỏ, tỉ lệ 0.75) và ∇g (xanh, tỉ lệ 0.3) tại một điểm chạy trên đường tròn. Nơi chúng song song, ∇f = λ∇g.", facts: s => { const t = s.lagr, x = M.LR * Math.cos(t), y = M.LR * Math.sin(t); return [['∇f', `⟨${f(y)}, ${f(x)}⟩`], ['∇g', `⟨${f(2 * x)}, ${f(2 * y)}⟩`]]; } },
};
