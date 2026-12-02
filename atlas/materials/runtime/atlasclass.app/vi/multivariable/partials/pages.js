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
    kicker: "Chương 3", title: "Đạo hàm riêng", sub: "độ dốc theo nhiều hơn một hướng",
    body: `
      <p class="lede">Nhiệt độ trong một căn phòng phụ thuộc vào chỗ bạn đứng. Độ cao của một ngọn đồi phụ thuộc vào cả việc bạn ở xa về phía đông và về phía bắc đến đâu. Hầu hết các đại lượng đều phụ thuộc vào nhiều hơn một thứ.</p>
      <p>Một hàm hai biến, <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>), có đồ thị là một <b>mặt</b>. Trong hình, một điểm đi lang thang trên sàn và độ cao của nó so với sàn là <i>f</i>(<i>x</i>, <i>y</i>).</p>
      <p>Các ý tưởng của giải tích một biến được chuyển sang lần lượt từng cái. Giới hạn đến trước, rồi độ dốc theo mỗi hướng (các <b>đạo hàm riêng</b>), <b>mặt phẳng tiếp xúc</b> thay cho tiếp tuyến, và <b>quy tắc dây chuyền</b> cho một đường đi trên mặt.</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "Một ngọn đồi: độ cao như hàm của vị trí",
  },
  {
    kicker: '3.1', title: "Hàm hai biến", sub: "một độ cao cho mọi điểm của sàn",
    body: `
      <p class="lede">Một hàm hai biến cho một số duy nhất ứng với mỗi điểm (<i>x</i>, <i>y</i>) của <b>miền xác định</b> của nó. Ngọn đồi trong hình là</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>Tại điểm (1, 1) nó bằng 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}. Đỉnh đồi ở gốc tọa độ, nơi <i>f</i> = 3, và xa gốc tọa độ thì các số hạng bình phương âm thắng thế, nên đồi thấp xuống theo mọi hướng.</p>
      <p>Một số hàm tự giới hạn miền xác định. <i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) cần <i>x</i>² + <i>y</i>² ≤ 9, một đĩa bán kính 3, và đồ thị của nó là nửa trên của một mặt cầu.</p>
      <p>Một hàm ba biến, chẳng hạn nhiệt độ <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) tại mỗi điểm của một căn phòng, cần bốn chiều để vẽ đồ thị. Thay vào đó nó được hình dung qua các <b>mặt mức</b>, những mặt mà <i>T</i> nhận một giá trị cố định.</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "Đường mức", sub: "bản đồ của ngọn đồi",
    body: `
      <p class="lede">Một mặt phẳng nằm ngang <i>z</i> = <i>c</i> cắt mặt dọc theo một đường cong. Thả xuống sàn, đường cong đó là <b>đường mức</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>. Vẽ chung với các giá trị <i>c</i> cách đều nhau, các đường mức tạo thành một <b>bản đồ đường đồng mức</b>, giống các đường trên bản đồ đi bộ đường dài.</p>
      <p>Với ngọn đồi, mỗi đường mức là một elip, bị nghiêng bởi số hạng <i>xy</i>:</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>Hình quét mặt phẳng <i>z</i> = <i>c</i> lên đồi. Các elip thu nhỏ khi <i>c</i> tăng và khép lại tại đỉnh ở <i>c</i> = 3. Trên độ cao đó thì không còn đường mức nào cả.</p>
      <p>Bản đồ cũng cho thấy độ dốc. Nơi các đường mức cách nhau những bước bằng nhau dồn sát lại, mặt dốc. Nơi chúng thưa ra, mặt gần như phẳng. Ở đây chúng dồn lại theo phương <i>y</i>, vì số hạng <i>y</i>²/2 tăng nhanh hơn số hạng <i>x</i>²/4.</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "Các đường mức, trên đồi và trên sàn",
  },
  {
    kicker: '3.3', title: "Giới hạn và tính liên tục", sub: "tiến lại từ mọi hướng",
    body: `
      <p class="lede">Với một biến, <i>x</i> chỉ có thể tiến đến <i>a</i> từ hai phía. Trong mặt phẳng, (<i>x</i>, <i>y</i>) có thể tiến đến (<i>a</i>, <i>b</i>) theo vô số đường đi, và một giới hạn phải cho cùng một giá trị theo tất cả chúng.</p>
      <p>Lấy <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²) gần gốc tọa độ. Trên trục <i>x</i> (<i>y</i> = 0) nó bằng 0. Trên đường thẳng <i>y</i> = <i>x</i> nó bằng 2<i>x</i>²/2<i>x</i>² = 1. Hai đường đi cho hai đáp số, nên</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>Ở dạng cực, <i>g</i> = sin 2θ. Nó chỉ phụ thuộc vào góc, nên dọc theo mọi tia nó giữ nguyên độ cao cho đến tận cùng. Các điểm đỏ chạy vào theo sáu tia và không bao giờ gặp nhau.</p>
      <p>Để chứng tỏ một giới hạn <i>có</i> tồn tại, hãy kẹp nó. Với <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²), phân số <i>x</i>²/(<i>x</i>² + <i>y</i>²) nằm giữa 0 và 1, nên |<i>h</i>| ≤ |<i>y</i>| → 0, và giới hạn là 0.</p>
      <p><i>f</i> <b>liên tục</b> tại (<i>a</i>, <i>b</i>) khi giới hạn của nó ở đó bằng <i>f</i>(<i>a</i>, <i>b</i>). Đa thức liên tục ở mọi nơi, và hàm hữu tỉ liên tục ở bất cứ đâu mẫu số khác 0.</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sin 2θ: một độ cao khác nhau trên mỗi tia",
  },
  {
    kicker: '3.4', title: "Đạo hàm riêng", sub: "giữ một biến cố định",
    body: `
      <p class="lede">Giữ <i>y</i> cố định thì <i>f</i> trở thành hàm của riêng <i>x</i>. Độ dốc của nó là <b>đạo hàm riêng</b> ∂<i>f</i>/∂<i>x</i>, độ dốc của mặt theo phương <i>x</i>. Giữ <i>x</i> cố định cho ∂<i>f</i>/∂<i>y</i> theo cách tương tự.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>Trong hình, mặt phẳng <i>y</i> = 1 cắt ngọn đồi dọc theo đường cong đỏ <i>z</i> = <i>f</i>(<i>x</i>, 1). Tại (1, 1) độ dốc của nó là <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}. Đường cong màu mực là lát cắt <i>x</i> = 1, với độ dốc <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}. Đồi thấp xuống nhanh gấp ba lần khi đi về phía bắc (+<i>y</i>) so với khi đi về phía đông (+<i>x</i>).</p>
      <p>Lấy đạo hàm lần nữa cho các <b>đạo hàm riêng cấp hai</b>: <i>f<sub>xx</sub></i> = −1/2, <i>f<sub>yy</sub></i> = −1, và các đạo hàm hỗn hợp <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4. Theo <b>định lý Clairaut</b>, thứ tự lấy đạo hàm không bao giờ quan trọng khi các đạo hàm riêng hỗn hợp liên tục.</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "Lát cắt y = 1 và độ dốc của nó",
  },
  {
    kicker: '3.5', title: "Mặt phẳng tiếp xúc và xấp xỉ tuyến tính", sub: "mặt, nhìn từ gần",
    body: `
      <p class="lede">Phóng to một mặt trơn thì nó trông phẳng. Thứ phẳng mà nó trông giống là <b>mặt phẳng tiếp xúc</b>, chứa cả hai tiếp tuyến của các lát cắt ở 3.4:</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>Tại (1, 1, 2.5): <i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1). Xem như một hàm, nó là <b>phép tuyến tính hóa</b> <i>L</i>(<i>x</i>, <i>y</i>), ước lượng tuyến tính tốt nhất của <i>f</i> gần điểm đó:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>Đoạn màu xanh trong hình là khoảng chênh giữa mặt phẳng và ngọn đồi. Nó thu nhỏ như <i>bình phương</i> khoảng cách từ điểm, nên nó biến mất nhanh hơn nhiều so với chính khoảng cách. Đó là ý nghĩa của <b>khả vi</b>.</p>
      <p>Cùng ý tưởng ấy bằng vi phân: <i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)} ước lượng độ thay đổi thật Δ<i>z</i> = ${g(M.FA - M.Z0)}.</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "Mặt phẳng tiếp xúc tại (1, 1)",
  },
  {
    kicker: '3.6', title: "Quy tắc đạo hàm hàm hợp", sub: "tốc độ dọc theo một đường đi",
    body: `
      <p class="lede">Đi dọc theo một đường đi (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) trên sàn thì độ cao của bạn trên đồi là <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)). Mỗi hướng đóng góp độ dốc của nó nhân với tốc độ bạn di chuyển theo hướng đó:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>Người đi bộ đi vòng theo <i>x</i> = 1.5 cos <i>t</i>, <i>y</i> = 1.5 sin <i>t</i>. Tại <i>t</i> = π/2 người đi bộ ở (0, 1.5), nơi <i>f<sub>x</sub></i> = 0.375 và <i>f<sub>y</sub></i> = −1.5, chuyển động với <i>dx</i>/<i>dt</i> = −1.5 và <i>dy</i>/<i>dt</i> = 0:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>Ở đó người đi bộ đang đi xuống. Với nhiều biến hơn thì có nhiều số hạng hơn, mỗi số hạng ứng với một đường đi từ <i>z</i> xuống <i>t</i>.</p>
      <p>Quy tắc dây chuyền cũng cho <b>đạo hàm ẩn</b>. Nếu <i>F</i>(<i>x</i>, <i>y</i>) = 0 xác định <i>y</i> là hàm của <i>x</i>, thì <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0, nên <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>.</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "Một vòng đi quanh ngọn đồi",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "Đồ thị của f: mọi điểm (x, y, f(x, y)) với −2 ≤ x, y ≤ 2. Các đường lưới trên đó là các lát cắt x = hằng số và y = hằng số.", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "Một đầu vào (x, y) trên sàn và đầu ra f(x, y) như một độ cao. Khi đầu vào lang thang, điểm đỏ chạy trên mặt.", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "Ngọn đồi, vẽ mờ để thấy được các đường mức xuyên qua.", facts: () => [['top', "z = 3 tại (0, 0)"]] },
  lCurves: { text: "Các đường cong mà dọc theo đó đồi ở các độ cao 0.5, 1, 1.5, 2 và 2.5. Mỗi đường là một elip nghiêng.", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "Cũng những đường cong ấy trên sàn: bản đồ đường đồng mức. Các bước độ cao bằng nhau, nên nơi các đường dồn sát lại thì đồi dốc.", facts: () => [["khoảng cách theo độ cao", '0.5']] },
  lPlane: { text: "Mặt phẳng z = c quét lên xuống. Nó gặp đồi dọc theo đường mức f(x, y) = c, và không gặp đồi chút nào khi c > 3.", facts: s => [['c', f(s.level)], ["gặp đồi", s.level < 3 ? "dọc theo một elip" : "chỉ tại đỉnh"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sin 2θ. Dọc theo mỗi tia từ gốc tọa độ nó không đổi, nên mặt là một dốc xoắn, và mọi độ cao từ −1 đến 1 dồn lại tại gốc tọa độ.", facts: () => [["trên y = x", '1'], ["trên y = −x", '−1'], ["trên các trục", '0']] },
  mRays: { text: "Sáu điểm chạy vào gốc tọa độ dọc theo các tia ở θ = 0, π/8, π/4, 3π/8, π/2 và 3π/4. Mỗi điểm giữ độ cao riêng của nó, sin 2θ, cho đến tận cùng.", facts: s => [["khoảng cách từ gốc tọa độ", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "Mọi độ cao giữa −1 và 1 đều là giới hạn dọc theo một đường đi nào đó, nên không giá trị đơn lẻ nào tại gốc tọa độ có thể làm g liên tục ở đó.", facts: () => [['limit', "không tồn tại"]] },
  pSurf: { text: "Ngọn đồi. Độ dốc của nó phụ thuộc vào hướng bạn quay mặt, nên nó không có một “đạo hàm” duy nhất: nó có một đạo hàm riêng cho mỗi biến.", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "Mặt phẳng y = 1 cắt đồi dọc theo z = f(x, 1) = 2.5 − x²/4 + x/4. Tiếp tuyến của đường cong này có độ dốc ∂f/∂x tại mỗi điểm.", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "Mặt phẳng x = 1 cắt đồi dọc theo z = f(1, y). Tại y = 1 tiếp tuyến của nó có độ dốc ∂f/∂y = −3/4.", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "Ngọn đồi, cong ra xa mặt phẳng tiếp xúc về mọi phía: nó lõm xuống.", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "Mặt phẳng tiếp xúc tại (1, 1, 2.5). Nó chứa các tiếp tuyến của cả hai lát cắt, nên các độ dốc của nó là f_x và f_y.", facts: () => [["độ dốc theo x", '−1/4'], ["độ dốc theo y", '−3/4']] },
  tGap: { text: "Khoảng chênh thẳng đứng giữa mặt phẳng và ngọn đồi phía trên một điểm quay quanh (1, 1). Giảm khoảng cách một nửa thì khoảng chênh thu lại còn khoảng một phần tư.", facts: s => { const [x, y] = s.tplane; return [["khoảng cách từ (1, 1)", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "Ngọn đồi, mờ, với đường đi của người đi bộ trên đó.", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "Đường đi trên sàn: một đường tròn bán kính 1.5, đi một vòng khi t chạy từ 0 đến 2π.", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "Cũng đường đi ấy được nâng lên đồi. Nó lên xuống vì đồi không tròn: nó thấp nhất ở nơi đường đi cắt qua phương y dốc.", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "Vận tốc của người đi bộ, vẽ bằng 0.7 độ dài thật. Độ tăng dz/dt của nó đến từ quy tắc dây chuyền: f_x dx/dt + f_y dy/dt.", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};
