// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Phương trình bậc nhất", sub: "tốc độ thay đổi phụ thuộc vào vị trí của bạn",
    body: `
      <p class="lede">Một phương trình vi phân cho biết một đại lượng thay đổi như thế nào theo chính đại lượng đó. Giải nó nghĩa là tìm mọi hàm số thay đổi theo cách ấy.</p>
      <p>Hình vẽ là một quả bóng rơi trong không khí. Trọng lực làm nó nhanh dần; lực cản không khí, tăng theo vận tốc, làm nó chậm lại:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>Mỗi đoạn ngắn có độ dốc mà phương trình cho tại điểm đó. Quả bóng thả từ trạng thái nghỉ, hoặc ném xuống với ${M.COVER_V0[1]} m/s, sẽ nhanh dần; quả bóng ném với ${M.COVER_V0[2]} hoặc ${M.COVER_V0[3]} m/s sẽ chậm dần. Tất cả đều tiến dần về ${M.VT} m/s, và bạn có thể thấy điều đó trước khi giải bất cứ thứ gì.</p>
      <p>Chương này giải các phương trình bậc nhất có thể giải bằng tay (tách biến, tuyến tính và toàn phần), hỏi khi nào nghiệm tồn tại và là nghiệm duy nhất, và tính gần đúng những phương trình không giải được.</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Vận tốc từ bốn điểm xuất phát",
  },
  {
    kicker: '1.1', title: "Phương trình vi phân và nghiệm của chúng", sub: "cấp, tính tuyến tính và giá trị ban đầu",
    body: `
      <p class="lede">Định luật II Newton biến một câu nói về các lực thành một phương trình về tốc độ thay đổi. Quả bóng có khối lượng ${M.MASS} kg, trọng lượng của nó là <i>mg</i> = ${f(M.MASS * M.G, 0)} N hướng xuống, và không khí đẩy ngược lại với lực γ<i>v</i>, trong đó γ = ${M.GAMMA} kg/s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>Các phương trình được phân loại bằng vài câu hỏi.</p>
      <ul>
        <li><b>Thường hay đạo hàm riêng?</b> Một biến độc lập (ở đây là <i>t</i>) cho ta phương trình vi phân thường (ODE). Nhiều biến, như phương trình truyền nhiệt ${t(String.raw`u_t = u_{xx}`)}, cho ta phương trình đạo hàm riêng (PDE).</li>
        <li><b>Cấp:</b> đạo hàm cao nhất xuất hiện. Phương trình này là bậc nhất; ${t(String.raw`my'' + ky = 0`)} là bậc hai.</li>
        <li><b>Tuyến tính?</b> Tuyến tính khi ẩn số và các đạo hàm của nó chỉ xuất hiện với lũy thừa bậc nhất, nhân với các hàm chỉ của <i>t</i>. ${t(String.raw`y' = y^2`)} và ${t(String.raw`y'' + \sin y = 0`)} là phi tuyến.</li>
      </ul>
      <p>Một <b>nghiệm</b> là hàm số làm cho phương trình đúng trên một khoảng. Hãy kiểm tra ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}: đạo hàm của nó là ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)}, và ${t(String.raw`${M.G} - ${M.KF}v`)} cũng vậy. Một <b>điều kiện ban đầu</b>, ở đây là <i>v</i>(0) = 0, chọn ra một nghiệm từ họ nghiệm. Sau ${M.T_CHECK} s quả bóng có vận tốc ${f(M.V_CHECK)} m/s.</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "Phương trình tách biến", sub: "mọi y về một vế, mọi x về vế kia",
    body: `
      <p class="lede">Khi vế phải là một hàm của <i>x</i> nhân với một hàm của <i>y</i>, hãy chuyển mọi <i>y</i> về một vế rồi lấy tích phân cả hai vế.</p>
      <p>Xét ${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)}:</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>Đáp án ở dạng <b>ẩn</b>: một phương trình giữa <i>x</i> và <i>y</i>, không phải công thức của <i>y</i>. Các đường cong của nó là các đường tròn, và trường độ dốc cho thấy lý do: mỗi đoạn đều vuông góc với đường thẳng nối từ gốc tọa độ.</p>
      <p>Nghiệm phải là một hàm số, nên một đường tròn chứa hai nghiệm. Đi qua (0, ${M.R_SEP}), nghiệm là nửa trên, ${t(String.raw`y = \sqrt{4 - x^2}`)}, và nó chỉ tồn tại trên −2 &lt; <i>x</i> &lt; 2. Tại (±2, 0) độ dốc −<i>x</i>/<i>y</i> tiến tới vô cùng và nghiệm dừng lại.</p>
      <p>Chia cho một thừa số của <i>y</i> có thể làm mất nghiệm: trong ${t(String.raw`y' = 2xy`)}, hằng số <i>y</i> = 0 là một nghiệm mà ${t(String.raw`\int dy/y`)} bỏ sót. Hãy kiểm tra riêng các không điểm của thừa số <i>y</i>.</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "Phương trình tuyến tính", sub: "thừa số tích phân",
    body: `
      <p class="lede">Một phương trình tuyến tính bậc nhất có thể viết dưới dạng ${t(String.raw`y' + p(t)\,y = g(t)`)}. Nhân nó với ${t(String.raw`\mu(t) = e^{\int p\,dt}`)} và vế trái trở thành đạo hàm của một tích.</p>
      <p>Xét ${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)}. Ở đây <i>p</i> = ½, nên ${t(String.raw`\mu = e^{t/2}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>Dòng thứ hai là quy tắc đạo hàm của tích chạy ngược lại; đó là toàn bộ mẹo. Khi đó một lần lấy tích phân cho mọi nghiệm, với một hằng số <i>C</i> duy nhất.</p>
      <p>Điều kiện ban đầu <i>y</i>(0) = ${M.LIN_Y0} cho ${t(String.raw`\tfrac35 + C = 1`)}, nên <i>C</i> = ${f(M.LIN_C0, 1)}. Dù <i>C</i> là bao nhiêu, ${t(String.raw`Ce^{-t/2}`)} cũng tắt dần, và mọi nghiệm tiến dần về đường cong màu xanh ${t(String.raw`\tfrac35 e^{t/3}`)}.</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "Phương trình toàn phần", sub: "nghiệm là các đường mức",
    body: `
      <p class="lede">Viết phương trình dưới dạng ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}. Nếu có một hàm ψ với ${t(String.raw`\psi_x = M`)} và ${t(String.raw`\psi_y = N`)}, thì phương trình nói rằng ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)}, nên các nghiệm là các đường mức ψ = <i>C</i>.</p>
      <p>Hàm ψ như vậy tồn tại khi và chỉ khi ${t(String.raw`M_y = N_x`)} (trên một hình chữ nhật mà cả hai đều liên tục). Với</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)} và ${t(String.raw`N_x = 2x`)}: là phương trình toàn phần. Lấy tích phân <i>M</i> theo <i>x</i>: ${t(String.raw`\psi = x^2y + 3x + h(y)`)}. Khi đó ${t(String.raw`\psi_y = x^2 + h'(y)`)} phải bằng ${t(String.raw`x^2 - 1`)}, nên <i>h</i> = −<i>y</i>:</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>Qua (2, 1): ψ = 4 + 6 − 1 = ${M.EX_C0}. Nghiệm đó chỉ chạy trên <i>x</i> &gt; 1, vì công thức bị hỏng tại <i>x</i> = ±1, nơi <i>N</i> = 0.</p>
      <p>Khi ${t(String.raw`M_y \ne N_x`)}, một thừa số tích phân chỉ theo <i>x</i> hoặc chỉ theo <i>y</i> đôi khi có thể làm cho phương trình trở thành toàn phần.</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "Sự tồn tại và tính duy nhất", sub: "khi nào có đúng một nghiệm",
    body: `
      <p class="lede">Một bài toán giá trị ban đầu ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} có đúng một nghiệm gần ${t('t_0')} nếu <i>f</i> và ${t(String.raw`\partial f/\partial y`)} liên tục trên một hình chữ nhật quanh ${t(String.raw`(t_0, y_0)`)}.</p>
      <p>Định lí chỉ đảm bảo nghiệm trên một khoảng nào đó: ${t(String.raw`y' = y^2,\ y(0) = 1`)} có nghiệm ${t(String.raw`1/(1 - t)`)}, nghiệm này tiến tới vô cùng tại <i>t</i> = 1, dù ${t('y^2')} trơn hết mức có thể. Với phương trình tuyến tính thì tin tốt hơn: nếu <i>p</i> và <i>g</i> liên tục trên một khoảng, nghiệm tồn tại trên toàn bộ khoảng đó.</p>
      <p>Khi các điều kiện không thỏa, tính duy nhất có thể không còn. Với</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} không xác định tại <i>y</i> = 0. Cả <i>y</i> = 0 và <i>y</i> = <i>t</i>³ đều là nghiệm: ${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}. Mọi đường cong đứng yên ở 0 cho đến một <i>t</i> = <i>a</i> nào đó rồi đi theo ${t(String.raw`(t - a)^3`)} cũng vậy: có vô số nghiệm đi qua một điểm.</p>
      <p>Tính duy nhất có một hình ảnh: ở nơi nó đúng, hai đường nghiệm không bao giờ cắt nhau hay chạm nhau.</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "Vô số nghiệm đi qua (0, 0)",
  },
  {
    kicker: '1.6', title: "Phương pháp số", sub: "Euler, Euler cải tiến và Runge–Kutta",
    body: `
      <p class="lede">Hầu hết các phương trình không có công thức cho nghiệm. Thay vào đó, một phương pháp số đi dọc theo nghiệm từng bước, với bước có kích thước <i>h</i>.</p>
      <p><b>Euler</b> đi theo độ dốc tại đầu mỗi bước: ${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}. <b>Euler cải tiến</b> (Heun) còn lấy độ dốc tại nơi Euler sẽ đến rồi lấy trung bình của hai độ dốc. <b>RK4</b> lấy trung bình bốn độ dốc, với trọng số 1, 2, 2, 1.</p>
      <p>Với ${t(String.raw`y' = y,\ y(0) = 1`)}, mỗi bước nhân <i>y</i> với một thừa số cố định, khớp với các số hạng đầu của ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)}. Bốn bước với <i>h</i> = ${M.NUM_H} đến <i>t</i> = 1:</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("Euler", M.EULER)}${row("Cải tiến", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>Giá trị đúng là <i>e</i> ≈ ${f(M.EXACT_1, 5)}. Các sai số là ${f(M.ERR.euler, 4)}, ${f(M.ERR.heun, 4)} và ${f(M.ERR.rk4, 6)}. Giảm một nửa <i>h</i> thì sai số của Euler giảm khoảng một nửa (cấp 1), của Heun giảm còn một phần tư (cấp 2) và của RK4 giảm khoảng 16 lần (cấp 4).</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "Ba phương pháp, h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `Tại mỗi điểm (t, v) có một đoạn thẳng có độ dốc ${M.G} − ${M.KF}v. Dưới ${M.VT} m/s chúng đi lên, trên giá trị đó chúng đi xuống, và trên chính đường thẳng đó chúng nằm ngang.`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["nằm ngang tại", `v = ${M.VT}`]] },
  coverSols: { text: "Bốn vận tốc ban đầu, mỗi nghiệm đi theo các đoạn thẳng. Chúng không bao giờ cắt nhau, và đều tiến về cùng một vận tốc.",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`từ ${v0} m/s`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `Nghiệm hằng v = ${M.VT}: ở đó dv/dt = 0, nên quả bóng rơi đúng với vận tốc này sẽ giữ nguyên vận tốc đó.`,
    facts: () => [["vận tốc giới hạn", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `Một quả bóng ${M.MASS} kg. Không khí đẩy ngược lại tỉ lệ với vận tốc, γv với γ = ${M.GAMMA} kg/s.`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "Trọng lực kéo với lực mg, như nhau ở mọi vận tốc.", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "Lực cản không khí, γv, hướng lên và tăng khi quả bóng nhanh dần.", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "Phần còn lại, mg − γv, làm quả bóng tăng tốc. Nó nhỏ dần về không khi lực cản bắt kịp trọng lượng.",
    facts: s => { const { v } = fallAt(s); return [["hợp lực", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `Nghiệm xuất phát từ trạng thái nghỉ: v = ${M.VT}(1 − e^(−${M.KF}t)).`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "Độ dốc của đường cong vận tốc là gia tốc, và phương trình cho nó chỉ từ vận tốc.",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `Trọng lượng và lực cản cân bằng khi γv = mg, tại v = ${M.VT} m/s.`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "Mỗi đoạn có độ dốc −x/y vuông góc với đường thẳng từ gốc tọa độ đến điểm của nó: trường độ dốc đã vẽ ra các đường tròn.",
    facts: () => [['equation', "dy/dx = −x/y"], ["không xác định trên", "y = 0"]] },
  circles: { text: "Các nghiệm ẩn x² + y² = r², với r = 1, 2, 3. Mỗi đường tròn chứa hai nghiệm, nửa trên và nửa dưới của nó.",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "Nghiệm đi qua (0, 2): nửa trên của đường tròn bán kính 2, xác định với −2 < x < 2.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "Độ dốc của phương trình, −x/y, tại điểm đang chuyển động. Nó khớp với tiếp tuyến của đường tròn.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "Tại (±2, 0) tiếp tuyến thẳng đứng và −x/y không xác định. Nghiệm không thể tiếp tục qua các điểm đó như một hàm số.",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "Trường độ dốc của y′ = ½e^(t/3) − y/2.", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "Nghiệm tổng quát với C = ±1, ±2, ±3. Số hạng Ce^(−t/2) giảm một nửa sau mỗi 2 ln 2 ≈ 1.39 đơn vị của t.",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0: nghiệm riêng (3/5)e^(t/3), xu hướng dài hạn của mọi nghiệm.", facts: () => [["tại t = 6", ff(M.linPart(6), 3)]] },
  linLive: { text: "Một thành viên của họ nghiệm. Nơi nó bắt đầu, y(0) = 3/5 + C.",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "Trường độ dốc của −(2xy + 3)/(x² − 1), thẳng đứng dọc theo x = ±1 nơi N = 0.", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "Các đường mức của ψ = x²y + 3x − y với C = −6, −3, 0, 3, 6. Với C = ±3, một trong các chỗ đứt triệt tiêu: tại C = 3, y = −3/(x + 1).",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "Tại nơi x² − 1 = 0, không thể giải phương trình theo y′. Các nghiệm nằm giữa những đường thẳng này.", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `Nghiệm đi qua (2, 1) là đường mức ψ = ${M.EX_C0}, trên x > 1.`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "Một đường mức, với C chạy qua các giá trị của nó.", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "Trường độ dốc của y′ = 3y^(2/3). Nằm ngang dọc theo y = 0, càng lên trên càng dốc.", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["tại y = 0", 'undefined']] },
  uniZero: { text: "Nghiệm hằng y = 0. Nó thỏa mãn phương trình và điều kiện ban đầu.", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "Các nghiệm đứng yên ở 0 cho đến t = a, rồi đi theo (t − a)³, với a = 0, 0.75, 1.5. Chúng nối với y = 0 một cách trơn: độ dốc 0 tại t = a.",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "Một nghiệm khác, với a di chuyển. Mọi nghiệm đều đi qua (0, 0), nên bài toán giá trị ban đầu có vô số nghiệm.",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "Nghiệm đúng của y′ = y, y(0) = 1.", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "Euler: một độ dốc mỗi bước, lấy từ đầu bước. Với y′ = y, mỗi bước nhân y với 1 + h = 1.25. Nó tụt lại phía sau vì e^t cong lên.",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "Euler cải tiến: trung bình của các độ dốc tại đầu bước và tại điểm đến của Euler. Mỗi bước nhân với 1 + h + h²/2.",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4: bốn độ dốc mỗi bước, với trọng số 1, 2, 2, 1. Mỗi bước nhân với 1 + h + h²/2 + h³/6 + h⁴/24, gần bằng e^h.",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
