// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Hàm hợp, hàm ẩn và hàm ngược", sub: "quy tắc đạo hàm hàm hợp và các quy tắc liên quan",
    body: `
      <p class="lede">Hầu hết các hàm số được tạo nên bằng cách đưa một hàm vào một hàm khác. Đạo hàm của chúng đến từ một quy tắc: tốc độ biến thiên nhân với nhau dọc theo chuỗi.</p>
      <p>Quay bánh răng lớn một vòng thì bánh răng nhỏ trên trục giữa quay ${M.DU_DX} vòng; trục đó quay bánh răng cuối ${M.DY_DU} vòng cho mỗi vòng của nó. Vậy bánh răng cuối quay nhanh gấp ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} lần bánh răng đầu.</p>
      <p>Đó là <b>quy tắc dây chuyền</b>. Phần còn lại của chương dùng nó để lấy đạo hàm các đường cong vốn không phải là hàm số (<b>đạo hàm ẩn</b>), để tìm hệ số góc của một hàm <b>ngược</b> mà không cần công thức của nó, và để lấy đạo hàm của đạo hàm.</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "Một hệ bánh răng: các tốc độ biến thiên nhân với nhau",
  },
  {
    kicker: '3.1', title: "Quy tắc đạo hàm hàm hợp", sub: "các tốc độ biến thiên nhân với nhau",
    body: `
      <p class="lede">Nếu <i>y</i> phụ thuộc vào <i>u</i> và <i>u</i> phụ thuộc vào <i>x</i>, thì <i>y</i> biến thiên theo <i>x</i> với tốc độ bằng tích của hai tốc độ đó.</p>
      <p>Hãy đếm răng. ${G.Nx} răng của bánh răng <i>x</i> đẩy ${G.Nx} răng của bánh răng nhỏ ${G.Nu} răng, nên <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}. Bánh răng ${G.Nu2} răng của trục <i>u</i> dẫn động bánh răng <i>y</i> ${G.Ny} răng: <i>dy</i>/<i>du</i> = ${M.DY_DU}.</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>Theo kí hiệu hàm, với <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)):</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>Đạo hàm của hàm ngoài, <b>tính tại hàm trong</b>, nhân với đạo hàm của hàm trong. Ví dụ ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}.</p>
      <p>Bánh răng quay với tốc độ không đổi; hầu hết các chuỗi thì không. Quy tắc vẫn đúng tại từng thời điểm, với mỗi tốc độ lấy tại vị trí của chuỗi vào lúc đó.</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3, dy/du = 2, dy/dx = 6",
  },
  {
    kicker: '3.2', title: "Quy tắc đạo hàm hàm hợp trên đồ thị", sub: "một hệ số góc từ hai hệ số góc",
    body: `
      <p class="lede">Với <i>h</i>(<i>x</i>) = sin(<i>x</i>²), hàm trong là <i>u</i> = <i>x</i>², hàm ngoài là sin <i>u</i>. Điểm đỏ chuyển động trên cả ba đồ thị cùng lúc.</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p>Tại <i>x</i> = ${M.X0}:</p>
      <table class="data">
        <tr><td>hàm trong, <i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>hàm ngoài, tại <i>u</i> = ${U0}</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>hàm hợp</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>Hai lỗi cần tránh: <i>f</i>′ phải lấy tại <i>g</i>(<i>x</i>), không phải tại <i>x</i>; và nếu quên thừa số 2<i>x</i> thì được cos(<i>x</i>²), là hệ số góc của đồ thị giữa, không phải đồ thị đúng.</p>
      <p>Tại nơi <i>x</i>² = π/2, đồ thị giữa nằm ngang, nên đồ thị bên phải cũng vậy: <i>h</i> đạt cực đại tại <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)}.</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x², y = sin u, y = sin(x²)",
  },
  {
    kicker: '3.3', title: "Đạo hàm ẩn", sub: "tìm hệ số góc mà không cần giải ra y",
    body: `
      <p class="lede">Đường tròn <i>x</i>² + <i>y</i>² = ${M.R * M.R} không phải là đồ thị của một hàm số, nhưng nó có tiếp tuyến tại mọi điểm. Hãy lấy đạo hàm hai vế theo <i>x</i>, coi <i>y</i> là hàm của <i>x</i>.</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p>Số hạng <i>y</i>² có đạo hàm là 2<i>y</i> · <i>dy</i>/<i>dx</i>: đó là quy tắc dây chuyền, với <i>y</i> là hàm bên trong. Sau đó giải tìm <i>dy</i>/<i>dx</i>.</p>
      <p>Tại (${M.P0[0]}, ${M.P0[1]}) hệ số góc là −${M.P0[0]}/${M.P0[1]} = ${f(CS0)}, và phương trình tiếp tuyến là</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>Bán kính nối đến điểm đó có hệ số góc ${M.P0[1]}/${M.P0[0]}: tiếp tuyến vuông góc với nó, đúng như hình học cho biết. Tại <i>y</i> = 0, ở (±${M.R}, 0), công thức chia cho 0: các tiếp tuyến ở đó thẳng đứng.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "Một đường cong không có công thức để giải", sub: "lá Descartes",
    body: `
      <p class="lede">Đường cong <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> tạo thành một vòng khép lại trên chính nó. Giải để tìm <i>y</i> là vô vọng; lấy đạo hàm ẩn thì lại dễ.</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>Quy tắc đạo hàm của tích áp dụng cho 6<i>xy</i> cho ra hai số hạng. Gom các số hạng chứa <i>y</i>′ về một vế rồi đặt nhân tử chung:</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>Tại (${M.FOL_P[0]}, ${M.FOL_P[1]}), thuộc đường cong vì 27 + 27 = 54: <i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)}, nên tiếp tuyến là <i>y</i> = −<i>x</i> + 6.</p>
      <p>Tiếp tuyến <b>nằm ngang</b> khi tử số bằng 0 còn mẫu số khác 0: 2<i>y</i> = <i>x</i>², tại (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])}). Tiếp tuyến <b>thẳng đứng</b> khi mẫu số bằng 0: (${f(M.FOL_V[0])}, ${f(M.FOL_V[1])}). Tại gốc tọa độ cả hai đều bằng 0 và đường cong tự cắt chính nó.</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "Đạo hàm của hàm ngược", sub: "độ dốc lên và độ dịch ngang đổi chỗ cho nhau",
    body: `
      <p class="lede">Đồ thị của <i>f</i>⁻¹ là đồ thị của <i>f</i> đối xứng qua đường thẳng <i>y</i> = <i>x</i>. Phép đối xứng hoán đổi độ tăng và độ dời ngang, nên hệ số góc trở thành nghịch đảo của nó.</p>
      <p>Nếu <i>f</i>(<i>a</i>) = <i>b</i> thì</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p>Với <i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i>, hãy tìm (<i>f</i>⁻¹)′(${M.IB}) mà không cần công thức của <i>f</i>⁻¹:</p>
      <table class="data">
        <tr><td>1. <i>a</i> nào có <i>f</i>(<i>a</i>) = ${M.IB}?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. hệ số góc của <i>f</i> tại đó</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. lấy nghịch đảo</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>Cái bẫy là 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}: <i>f</i>′ phải lấy tại ${M.IA}, điểm phản chiếu thành (${M.IB}, ${M.IA}). Tại nơi <i>f</i>′(<i>a</i>) = 0, <i>f</i>⁻¹ có tiếp tuyến thẳng đứng.</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x, lật qua đường y = x",
  },
  {
    kicker: '3.6', title: "Các hàm lượng giác ngược", sub: "hệ số góc từ một tam giác",
    body: `
      <p class="lede">Đặt <i>y</i> = arcsin <i>x</i>, nên sin <i>y</i> = <i>x</i> với −π/2 ≤ <i>y</i> ≤ π/2. Lấy đạo hàm ẩn, cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1:</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>Tam giác đưa cos <i>y</i> trở lại thành <i>x</i>: cạnh huyền 1, cạnh đối <i>x</i>, cạnh kề √(1 − <i>x</i>²), dương vì |<i>y</i>| ≤ π/2. Các bước tương tự cho ra những đạo hàm còn lại:</p>
      <table class="data">
        <tr><th>hàm số</th><th>đạo hàm</th><th>tại <i>x</i> = ${M.TX}</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>Khi có hàm bên trong, hãy thêm quy tắc dây chuyền: ${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}.</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x và arctan x",
  },
  {
    kicker: '3.7', title: "Chọn quy tắc phù hợp", sub: "xác định phép toán ngoài cùng",
    body: `
      <p class="lede">Trước khi lấy đạo hàm, hãy hỏi phép tính <b>cuối cùng</b> khi tính giá trị hàm số là gì. Điều đó cho biết quy tắc cần dùng trước.</p>
      <table class="data">
        <tr><th>hàm số là</th><th>dùng</th></tr>
        <tr><td>một tích <i>uv</i></td><td>quy tắc đạo hàm của tích</td></tr>
        <tr><td>một thương <i>u</i>/<i>v</i></td><td>quy tắc đạo hàm của thương</td></tr>
        <tr><td>hàm của một hàm</td><td>quy tắc dây chuyền</td></tr>
      </table>
      <p>Thường có hai cách làm. Với <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1): dùng quy tắc đạo hàm của thương, hoặc quy tắc đạo hàm của tích cho <i>x</i>(<i>x</i>² + 1)<sup>−1</sup>:</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>Cả hai đều rút gọn về (1 − <i>x</i>²)/(<i>x</i>² + 1)², nên <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}. <i>q</i>′ màu xanh là hệ số góc của tiếp tuyến màu đỏ: bằng 0 tại ±1, nơi <i>q</i> đổi chiều.</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "Đạo hàm cấp cao", sub: "đạo hàm của đạo hàm",
    body: `
      <p class="lede">Đạo hàm <i>f</i>′ lại có đạo hàm riêng của nó: <i>f</i>″, tức <b>đạo hàm cấp hai</b>, hay <i>d</i>²<i>y</i>/<i>dx</i>². Nó đo tốc độ thay đổi của hệ số góc.</p>
      <p>Với <i>f</i>(<i>x</i>) = sin 2<i>x</i>, mỗi bước là quy tắc dây chuyền và đưa thêm một thừa số ${M.W}:</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>Vậy <i>f</i>″ = −4<i>f</i>, và quy luật lặp lại sau mỗi bốn bước. Tại <i>x</i> = π/12, khi 2<i>x</i> = π/6:</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>Trên mỗi tấm, hệ số góc của tiếp tuyến chính là độ cao ở tấm kế tiếp.</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x và hai lần lấy đạo hàm",
  },
  {
    kicker: '3.9', title: "Đạo hàm cấp hai của hàm ẩn", sub: "lấy đạo hàm hệ số góc thêm một lần nữa",
    body: `
      <p class="lede">Với đường tròn, <i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i>. Hãy lấy đạo hàm biểu thức đó bằng quy tắc đạo hàm của thương, nhớ rằng <i>y</i> phụ thuộc vào <i>x</i>:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p>Thay <i>y</i>′ = −<i>x</i>/<i>y</i>, nhân cả tử và mẫu với <i>y</i>, và dùng <i>x</i>² + <i>y</i>² = ${M.R * M.R}:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>Tại (${M.P0[0]}, ${M.P0[1]}): <i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}. Âm: đồ thị lõm xuống.</p>
      <p>Dấu chỉ phụ thuộc vào <i>y</i>: nửa trên (màu đỏ) lõm xuống, nửa dưới (màu xanh) lõm lên. Parabol màu đen có cùng giá trị, hệ số góc và đạo hàm cấp hai với điểm đó, nên nó ôm sát đường tròn tại đấy; gần hai bên, nơi <i>y</i> → 0, <i>y</i>″ tăng không giới hạn và parabol hẹp lại.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "Tính lồi lõm của x² + y² = 25",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `Đầu vào. Nó có ${G.Nx} răng; mỗi vòng quay nó đẩy ${G.Nx} răng qua điểm tiếp xúc với bánh răng kế tiếp.`,
    facts: s => [["số vòng quay đến nay, x", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `Hai bánh răng trên cùng một trục nên quay cùng nhau. Bánh răng nhỏ ${G.Nu} răng được dẫn động nhanh gấp ${G.Nx}/${G.Nu} = ${M.DU_DX} lần bánh răng x; bánh răng ${G.Nu2} răng truyền tiếp chuyển động đó.`,
    facts: s => [["số vòng quay đến nay, u", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `Đầu ra. Mỗi vòng quay của trục u đẩy ${G.Nu2} trong ${G.Ny} răng của nó: ${M.DY_DU} vòng. So với bánh răng x: ${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}.`,
    facts: s => [["số vòng quay đến nay, y", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "Hàm bên trong u = x². Hệ số góc của tiếp tuyến, g′(x) = 2x, cho biết u thay đổi nhanh thế nào khi x di chuyển.",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "Hàm bên ngoài y = sin u. Hệ số góc của nó được lấy tại u = g(x), chứ không phải tại x: ở đây điểm nằm tại giá trị hiện tại của u.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "Hàm hợp h(x) = sin(x²). Hệ số góc của nó là tích của hai hệ số góc kia: của hàm ngoài tại u, nhân với của hàm trong tại x.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}: mọi điểm cách gốc tọa độ ${M.R}. Nó không thỏa phép thử đường thẳng đứng, nên là hai hàm số, y = ±√(25 − x²), nhưng đạo hàm ẩn xử lý được cả hai cùng lúc.`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "Dấu của d²y/dx² = −25/y³ ngược với dấu của y: âm ở nửa trên (lõm xuống), dương ở nửa dưới (lõm lên).",
    facts: s => { const [, y] = circ(s); return [["y hiện tại", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "Điểm chạy quanh đường tròn. Tiếp tuyến của nó có hệ số góc −x/y, là số đối của nghịch đảo hệ số góc y/x của bán kính: tiếp tuyến vuông góc với bán kính.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["hệ số góc của bán kính y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "Một parabol có cùng giá trị, hệ số góc và đạo hàm cấp hai với đường tròn tại điểm đó. Nơi y″ lớn thì parabol hẹp; nó không thể bám theo đường tròn ra hai bên.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy. Một vòng trong góc phần tư thứ nhất và hai nhánh tiến gần đường thẳng x + y = −2. Không có phép thử đường thẳng đứng, cũng không có y = … gọn gàng; hệ số góc ẩn dùng được ở mọi nơi trừ gốc tọa độ.`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "Tiếp tuyến nằm ngang: tử số của hệ số góc 2y − x² bằng 0. Tiếp tuyến thẳng đứng: mẫu số y² − 2x bằng 0. Mỗi điểm còn phải nằm trên đường cong.",
    facts: () => [["tiếp tuyến nằm ngang tại", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["tiếp tuyến thẳng đứng tại", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "Điểm chạy quanh vòng. Hệ số góc tiếp tuyến của nó lấy từ công thức ẩn tại x và y của nó; không cần phương trình y = … nào.",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x, luôn đồng biến (f′ = 3x² + 1 > 0), nên có hàm ngược. Tại (${M.IA}, ${M.IB}) tiếp tuyến của nó có hệ số góc ${M.invp(M.IA)}.`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `Hàm ngược. Nó đi qua (${M.IB}, ${M.IA}), và tiếp tuyến tại đó có hệ số góc 1/${M.invp(M.IA)}.`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "Phép đối xứng qua y = x đưa mọi điểm (x, y) thành (y, x). Một nửa vòng quay quanh đường thẳng này, ra khỏi trang rồi quay lại, làm đúng việc đó.",
    facts: () => [["(a, b) biến thành", "(b, a)"], ["hệ số góc m biến thành", '1/m']] },
  flip: { text: `Một bản sao của f cùng tam giác hệ số góc của nó (độ dời ngang ${f(run)}, độ tăng ${f(rise)}) quay quanh y = x và trùng với f⁻¹. Độ dời ngang trở thành độ tăng: hệ số góc ${M.invp(M.IA)} trở thành 1/${M.invp(M.IA)}.`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["trước: độ dốc lên/độ dịch ngang", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["sau: độ dốc lên/độ dịch ngang", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsin x, xác định trên [−1, 1], với giá trị trong [−π/2, π/2]. Hệ số góc của nó không bao giờ nhỏ hơn 1 và tăng không giới hạn ở hai đầu, nơi tiếp tuyến thẳng đứng.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctan x, xác định với mọi x, có giá trị nằm giữa −π/2 và π/2. Hệ số góc 1/(1 + x²) của nó lớn nhất, bằng 1, tại x = 0.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "Góc y có sin y = x: cạnh đối x trên cạnh huyền 1. Định lí Pythagoras cho cạnh thứ ba, nên cos y = √(1 − x²), và dy/dx = 1/cos y.",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["cạnh đối = x", f(x, 3)], ["cạnh kề = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1): một thương. Quy tắc đạo hàm của thương và quy tắc đạo hàm của tích với (x² + 1)⁻¹ cho cùng một đạo hàm.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["hệ số góc của tiếp tuyến", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)². Độ cao của nó tại mỗi x bằng hệ số góc của q tại đó: dương trong khoảng từ −1 đến 1, nơi q đồng biến.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q là", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sin 2x. Hệ số góc của tiếp tuyến chính là độ cao của tấm ở giữa.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x: quy tắc dây chuyền đưa thừa số 2 ra ngoài. Hệ số góc của nó là độ cao của tấm phía sau.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["hệ số góc = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sin 2x = −4 f(x): nơi f dương thì hệ số góc đang giảm (lõm xuống), và ngược lại.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};
