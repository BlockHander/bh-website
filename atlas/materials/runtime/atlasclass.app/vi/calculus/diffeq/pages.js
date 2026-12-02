// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const E5 = M.EULER, eu = h => M.euler(h).at(-1)[1];
const eRow = i => { const [x, y] = E5[i], s = M.F(x, y); return `<tr><td>${f(x, 1)}</td><td>${f(y, 3)}</td><td>${f(s, 3)}</td><td>${f(M.H * s, 3)}</td></tr>`; };

export const PAGES = [
  {
    kicker: "Chương 7", title: "Phương trình vi phân", sub: "tốc độ biến thiên quyết định một hàm số như thế nào",
    body: `
      <p class="lede">Phương trình vi phân cho biết một đại lượng thay đổi nhanh thế nào theo chính đại lượng đó. Giải nó nghĩa là tìm hàm số thay đổi theo cách ấy.</p>
      <p>Hình là phương trình cho quần thể cá trong một cái hồ:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>Tại mỗi điểm (<i>t</i>, <i>P</i>) nó cho một hệ số góc, được vẽ thành một đoạn ngắn. Mọi nghiệm đều đi theo các đoạn này. Các hồ thả ${M.COVER_P0.slice(0, 3).join(', ')} hoặc ${M.COVER_P0[3]} con cá đều kết thúc ở cùng một cỡ, ${M.L}, mà không cần giải gì cả.</p>
      <p>Chương này viết các phương trình như vậy từ lời văn (7.1), kiểm tra nghiệm đề xuất (7.2), hình dung chúng (7.3, 7.4), đi từng bước dọc theo chúng (7.5), giải chính xác (7.6, 7.7), và nghiên cứu hai mô hình quan trọng nhất, tăng trưởng mũ và tăng trưởng logistic (7.8, 7.9).</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Các nghiệm đi theo trường hệ số góc",
  },
  {
    kicker: '7.1', title: "Mô hình hóa bằng phương trình vi phân", sub: "một câu nói về tốc độ biến thiên, viết thành phương trình",
    body: `
      <p class="lede">“Cà phê nguội đi với tốc độ tỉ lệ với mức nó nóng hơn căn phòng.” Câu đó là một phương trình vi phân.</p>
      <p>Tốc độ là <i>dT</i>/<i>dt</i>; nóng hơn bao nhiêu là <i>T</i> − ${M.ROOM}; tỉ lệ nghĩa là bằng một hằng số nhân, hằng số âm vì cà phê nóng thì nguội đi:</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p>Với <i>k</i> = ${M.KC} mỗi phút, nó cho tốc độ tại mọi nhiệt độ, mà không cần biết <i>T</i>(<i>t</i>). Hệ số góc của tiếp tuyến đỏ luôn bằng −${M.KC} lần khoảng cách màu xanh.</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/phút)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>Tương tự, “tỉ lệ với √<i>y</i>” là <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>, và “tỉ lệ đồng thời với <i>y</i> và 100 − <i>y</i>” là <i>ky</i>(100 − <i>y</i>).</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "Kiểm tra nghiệm", sub: "thay vào, và hai vế phải bằng nhau",
    body: `
      <p class="lede">Một hàm số là nghiệm nếu thay nó vào phương trình làm hai vế bằng nhau với mọi <i>x</i> trong một khoảng. Một điểm là không đủ.</p>
      <p>Thử <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup> trong <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>Hai vế khớp, nên nó là nghiệm, và <i>y</i>(0) = ${M.Y0} chọn ra nghiệm này. Bây giờ xét <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup>: đạo hàm của nó vẫn là 1 − 2<i>e</i><sup>−<i>x</i></sup>, nhưng <i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup>. Chúng chênh nhau 1 ở mọi nơi: không phải nghiệm.</p>
      <p>Trong hình, mỗi đường cong mang theo tiếp tuyến của nó (màu đỏ, hệ số góc nó có) và một đoạn có hệ số góc <i>x</i> − <i>y</i> (màu xanh, hệ số góc mà phương trình đòi hỏi). Trên nghiệm, chúng nằm chồng lên nhau.</p>
      <p>Đạo hàm cấp hai cũng làm tương tự: <i>y</i> = sin 2<i>x</i> cho <i>y</i>″ = −4 sin 2<i>x</i> = −4<i>y</i>, nên nó là nghiệm của <i>y</i>″ = −4<i>y</i>.</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "Hệ số góc có khớp với x − y không?",
  },
  {
    kicker: '7.3', title: "Phác họa trường hệ số góc", sub: "phương trình, được vẽ từng điểm một",
    body: `
      <p class="lede">Một phương trình vi phân cho biết hệ số góc tại mỗi điểm. Vẽ một đoạn thẳng ngắn có hệ số góc đó tại mỗi điểm của một lưới: đó là trường hệ số góc.</p>
      <p>Với <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>, hãy tính tại từng điểm:</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>hệ số góc</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>Có những cách tắt giúp đỡ mất công. Hệ số góc không đổi dọc theo mọi đường thẳng <i>x</i> − <i>y</i> = <i>c</i>: trên <i>y</i> = <i>x</i>, mọi đoạn đều nằm ngang (đường nét đứt); lệch sang phải một bước, trên <i>y</i> = <i>x</i> − 1, mọi hệ số góc đều bằng 1. Đi sang phải thì hệ số góc tăng, đi lên trên thì hệ số góc giảm, nên phía trên bên trái dốc xuống mạnh còn phía dưới bên phải dốc lên mạnh.</p>
      <p>Nếu phương trình chỉ chứa <i>x</i>, mọi đoạn trong cùng một cột song song với nhau; nếu chỉ chứa <i>y</i>, mọi đoạn trong cùng một hàng song song với nhau.</p>`,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "Trường hệ số góc của dy/dx = x − y",
  },
  {
    kicker: '7.4', title: "Lập luận bằng trường hệ số góc", sub: "đi theo các đoạn thẳng",
    body: `
      <p class="lede">Một đường cong nghiệm tiếp xúc với trường ở mọi nơi nó đi qua. Hãy bắt đầu từ một điểm và đi theo các đoạn thẳng.</p>
      <p>Từ (0, ${M.Y0}) hệ số góc là −1, nên đường cong đi xuống. Nó trở nên nằm ngang khi gặp <i>y</i> = <i>x</i>, tại (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)}), điểm thấp nhất của nó, rồi đi lên.</p>
      <p>Tính lồi lõm cũng đọc được từ phương trình. Lấy đạo hàm hai vế theo <i>x</i>, nhớ rằng <i>y</i> phụ thuộc vào <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>Tại (0, ${M.Y0}) giá trị này là ${f(1 - 0 + M.Y0, 0)} &gt; 0: lõm lên. Nó dương tại mọi điểm phía trên đường thẳng <i>y</i> = <i>x</i> − 1, nên mọi nghiệm nằm trên đường đó đều lõm lên, còn mọi nghiệm nằm dưới nó đều lõm xuống.</p>
      <p>Bản thân đường thẳng (màu xanh) là một nghiệm, và khi <i>x</i> tăng, mọi nghiệm khác, <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup>, đều tiến sát đến nó.</p>`,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "Các nghiệm được vẽ theo trường hệ số góc",
  },
  {
    kicker: "7.5 · BC", title: "Phương pháp Euler", sub: "đi từng bước dọc theo các tiếp tuyến",
    body: `
      <p class="lede">Khi không tìm được nghiệm chính xác, hãy đi từng bước dọc theo nó. Từ một điểm đã biết, di chuyển một đoạn ngắn <i>h</i> dọc theo tiếp tuyến, rồi tính lại hệ số góc tại nơi bạn đến. Với <i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i>:</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p>Với <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> từ (0, ${M.Y0}) và <i>h</i> = ${M.H}:</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>hệ số góc <i>x</i> − <i>y</i></th><th><i>h</i> · hệ số góc</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>Vậy <i>y</i>(2) ≈ ${f(E5[4][1], 3)}. Giá trị thực là 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)}. Ước lượng này thấp hơn vì nghiệm lõm lên (7.4): mọi tiếp tuyến đều nằm dưới đường cong.</p>
      <p>Giảm một nửa bước xuống ${M.HS[1]} cho ${f(eu(M.HS[1]), 3)}; xuống ${M.HS[2]} cho ${f(eu(M.HS[2]), 3)}. Mỗi lần giảm một nửa thì sai số giảm khoảng một nửa (màu xanh).</p>`,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "Phương pháp Euler, h = 0.5, 0.25, 0.125",
  },
  {
    kicker: '7.6', title: "Phân li biến số", sub: "nghiệm tổng quát",
    body: `
      <p class="lede">Nếu <i>dy</i>/<i>dx</i> là tích của một hàm theo <i>x</i> và một hàm theo <i>y</i>, hãy gom mọi <i>y</i> cùng <i>dy</i> về một vế, mọi <i>x</i> cùng <i>dx</i> về vế kia, rồi lấy tích phân hai vế.</p>
      <p>Giải <i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>Chỉ cần một hằng số: các hằng số từ hai vế gộp lại thành một. Lấy mũ hai vế được |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sin <i>x</i></sup>, và dấu ± cùng <i>e</i><sup><i>C</i></sup> gộp thành một hằng số <i>A</i>.</p>
      <p>Việc chia cho <i>y</i> đã giả sử <i>y</i> ≠ 0, nên hãy kiểm tra riêng <i>y</i> = 0: nó cũng là một nghiệm (<i>A</i> = 0).</p>
      <p>Kiểm tra bằng cách lấy đạo hàm: <i>Ae</i><sup>sin <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>. Đây là <b>nghiệm tổng quát</b>: một họ đường cong, mỗi <i>A</i> cho một đường. Ở đây <i>A</i> = <i>y</i>(0), vì sin 0 = 0.</p>`,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sin x), với nhiều giá trị A",
  },
  {
    kicker: '7.7', title: "Nghiệm riêng", sub: "một đường cong, và miền xác định của nó",
    body: `
      <p class="lede">Một điều kiện ban đầu chọn ra một đường cong từ cả họ. Hãy tìm hằng số ngay sau khi lấy tích phân, trước khi giải ra <i>y</i>.</p>
      <p>Giải <i>dy</i>/<i>dx</i> = 2<i>xy</i>² với <i>y</i>(0) = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p>Tại <i>x</i> = 0, <i>y</i> = 1: −1 = 0 + <i>C</i>, nên <i>C</i> = ${M.DOM_C}. Khi đó −1/<i>y</i> = <i>x</i>² − 1, và</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>Miền xác định rất quan trọng. Một nghiệm phải khả vi trên một <b>khoảng</b> chứa điểm ban đầu. Công thức không xác định tại <i>x</i> = ±1, nên nghiệm riêng chỉ là phần ở giữa. Các phần màu xám cũng thỏa mãn phương trình, nhưng các đường tiệm cận tách chúng khỏi (0, 1).</p>`,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²), trên −1 < x < 1",
  },
  {
    kicker: '7.8', title: "Mô hình mũ", sub: "dy/dt = ky",
    body: `
      <p class="lede">Khi một đại lượng thay đổi với tốc độ tỉ lệ với chính nó, nghiệm luôn là hàm mũ:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>(Tách biến: ∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>, nên ln|<i>y</i>| = <i>kt</i> + <i>C</i>.) <i>k</i> &gt; 0 là tăng trưởng, <i>k</i> &lt; 0 là suy giảm. Một mẻ nuôi cấy có ${M.P0} vi khuẩn nhân đôi sau mỗi ${M.TD} giờ:</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>Sau 10 giờ, <i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}. Khi <i>P</i> = ${4 * M.P0}, nó tăng với tốc độ <i>kP</i> = ${f(M.KG * 4 * M.P0, 1)} vi khuẩn mỗi giờ: càng lớn thì càng tăng nhanh.</p>
      <p>Cốc cà phê ở 7.1 cũng phù hợp: phần chênh lệch <i>D</i> = <i>T</i> − ${M.ROOM} thỏa mãn <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i>, nên <i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup>, bằng ${f(M.coffee(10), 1)} °C sau 10 phút.</p>`,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt), tăng gấp đôi sau mỗi 4 h",
  },
  {
    kicker: "7.9 · BC", title: "Mô hình logistic", sub: "tăng trưởng có giới hạn trên",
    body: `
      <p class="lede">Quần thể thực tế không thể tăng theo hàm mũ mãi mãi. Phương trình logistic làm chậm tăng trưởng khi <i>P</i> tiến gần sức chứa <i>L</i>:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>Hãy đọc nó mà không cần giải. Với <i>P</i> nhỏ, nó gần bằng <i>kP</i>: tăng theo hàm mũ. Khi <i>P</i> → <i>L</i> thì tốc độ → 0. Trên <i>L</i>, tốc độ âm, nên <i>P</i> giảm trở lại. <i>P</i> = 0 và <i>P</i> = <i>L</i> là các nghiệm hằng, và với mọi <i>P</i>(0) &gt; 0 thì <i>P</i> → <i>L</i>.</p>
      <p>Xét như hàm của <i>P</i>, tốc độ là một parabol (bên dưới), cao nhất ở giữa hai không điểm của nó. Vì vậy tăng trưởng nhanh nhất tại <b><i>P</i> = <i>L</i>/2</b>, nơi <i>P</i>(<i>t</i>) có điểm uốn.</p>
      <p>Một cái hồ chứa tối đa <i>L</i> = ${M.L} con cá; <i>k</i> = ${M.KL} mỗi năm; ban đầu thả ${M.PL0} con. Tăng trưởng nhanh nhất ở mức ${M.L / 2} con cá, với tốc độ ${f(M.KL)} · ${M.L / 2}(1 − ½) = ${M.RMAX} con cá mỗi năm. Với nghiệm <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>), điều đó xảy ra tại <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)} năm.</p>`,
    cam: cam('logiP', 29, { az: -6, dy: -2.2 }), lit: 'rateNow', look: {}, scene: 'logi',
    fig: "dP/dt = 0.6P(1 − P/1200)",
  },
];

const ff = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = s => {
  const ep = M.eulerPhase(s.c), pts = M.euler(ep.h);
  return { ep, pts, x: M.verifyX(s.c), xt: M.traceX(s.c), tc: M.coffeeT(s.c), tg: M.growT(s.c), tl: M.logiT(s.c) };
};
export const PLATES = {
  coverField: { text: `Mỗi đoạn thẳng là hệ số góc dP/dt tại điểm của nó. Hệ số góc chỉ phụ thuộc vào P, nên mọi hàng đoạn thẳng đều song song: nằm ngang tại P = 0 và P = ${M.L}, dốc nhất tại P = ${M.L / 2}, và hướng xuống khi ở trên ${M.L}.`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["hệ số góc tại P = 600", `${M.RMAX} trên mỗi đơn vị t`], ["hệ số góc tại P = 1400", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "Bốn nghiệm, mỗi nghiệm ứng với một kích thước ban đầu. Không đường nào cắt đường khác: qua mỗi điểm chỉ có đúng một nghiệm. Tất cả đều tiến về sức chứa.",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`từ P(0) = ${p}`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `Trên đường thẳng P = ${M.L}, hệ số góc bằng không, nên một quần thể đúng bằng ${M.L} sẽ giữ nguyên ở đó: một nghiệm cân bằng. Các quần thể dưới mức đó tăng lên tới nó; các quần thể trên mức đó giảm xuống tới nó.`,
    facts: () => [["dP/dt tại P = L", '0']] },
  coffeeCurve: { text: `Nhiệt độ của cốc cà phê trong nửa giờ. Tìm được ở 7.8: T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t). Lúc đầu nguội nhanh, càng gần nhiệt độ phòng thì càng chậm.`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `Tại T = ${M.ROOM}, mô hình cho dT/dt = 0: cà phê ở nhiệt độ phòng sẽ giữ nguyên ở đó. Đường cong tiến gần đường thẳng này nhưng không bao giờ chạm tới.`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20, tức là nóng hơn phòng bao nhiêu. Mô hình nói tốc độ nguội bằng đại lượng này nhân 0.1, nên khi chênh lệch thu hẹp thì nguội chậm lại.",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "Tiếp tuyến tại thời điểm hiện tại. Hệ số góc của nó là dT/dt, và phương trình vi phân cho ta giá trị đó chỉ từ nhiệt độ.",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "Hệ số góc của đường cong này bằng x − y tại mọi điểm trên nó, nên nó là một nghiệm. Nó cũng đi qua (0, 1).",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "Cùng hình dạng, cao hơn một đơn vị. Hệ số góc của nó bằng hệ số góc của nghiệm, nhưng vì y lớn hơn 1 nên x − y nhỏ hơn 1. Hai vế không bao giờ bằng nhau.",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "luôn bằng 1"]]; } },
  tangents: { text: "Đỏ: tiếp tuyến của mỗi đường cong, hệ số góc thực sự của nó. Hai đường cong song song, nên hai tiếp tuyến có cùng hệ số góc, 1 − 2e^(−x).",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["hệ số góc của cả hai", ff(M.dsol(x))]]; } },
  deSlopes: { text: "Xanh: điều phương trình đòi hỏi tại cùng các điểm đó, hệ số góc x − y. Trên nghiệm, nó nằm ẩn trong tiếp tuyến đỏ; trên đường cong còn lại, nó chỉ sai hướng.",
    facts: s => { const x = at(s).x; return [["trên nghiệm", ff(M.F(x, M.sol(x)))], ["trên hàm đề xuất", ff(M.F(x, M.wrong(x)))], ["hệ số góc tiếp tuyến", ff(M.dsol(x))]]; } },
  field: { text: "Bốn mươi chín đoạn thẳng, mỗi đoạn tại một điểm nguyên từ −3 đến 3. Mỗi đoạn có hệ số góc x − y. Dọc theo bất kì đường chéo x − y = c nào, chúng đều song song.",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["hệ số góc x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "Mọi điểm có y = x đều có hệ số góc x − y = 0, nên các nghiệm chỉ cắt đường này khi chúng nằm ngang: tại các điểm thấp nhất của chúng.",
    facts: () => [["hệ số góc trên đó", '0']] },
  straight: { text: "Trên y = x − 1, hệ số góc của trường là x − (x − 1) = 1, và bản thân đường thẳng có hệ số góc 1. Vậy đường thẳng là một nghiệm, nghiệm ứng với C = 0, và mọi nghiệm khác tiến gần đến nó.",
    facts: () => [['C', '0'], ['slope', "bằng 1 ở mọi nơi"], ['d²y/dx²', '0']] },
  family: { text: "Các nghiệm từ những điểm xuất phát khác: y = x − 1 + Ce^(−x) với C = 4 và C = −1. Đường nằm trên đường thẳng xanh lõm lên, đường nằm dưới lõm xuống.",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "Nghiệm đi qua (0, 1), được vẽ lại: tiếp xúc với mọi đoạn thẳng nó gặp. Nó đi xuống, nằm ngang trên y = x, rồi đi lên về phía y = x − 1.",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "Tại nơi nghiệm gặp y = x, hệ số góc của nó bằng 0. Đạo hàm bậc hai ở đó là 1 − 0 = 1 > 0, nên đây là một cực tiểu.",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "Cùng trường như ở 7.3, hiện mờ. Phương pháp Euler đọc một đoạn thẳng ở mỗi bước, tại điểm mà nó đã đi tới.",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `Nghiệm thực y = x − 1 + 2e^(−x). Nó lõm lên trên toàn khoảng, nên mọi bước tiếp tuyến đều rơi xuống dưới nó.`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "Mỗi bước màu đỏ đi dọc theo tiếp tuyến tại điểm đầu của nó một đoạn h, rồi đọc hệ số góc mới. Bước càng nhỏ thì càng bám sát đường cong.",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["các bước đã vẽ", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["giá trị ước lượng của y(2)", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "Bốn bước của bảng, h = 0.5, giữ màu xám. Các đỉnh của nó là các hàng: (0, 1), (0.5, 0.5), (1, 0.5), (1.5, 0.75), (2, 1.125).",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "Khoảng chênh lệch tại x = 2 giữa giá trị thực và giá trị ước lượng. Nó giảm xấp xỉ một nửa mỗi lần h giảm một nửa.",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "Trường hướng của dy/dx = y cos x. Nằm ngang trên trục x (y = 0) và tại mọi nơi cos x = 0, tức x = ±π/2, 3π/2, …",
    facts: () => [["nằm ngang tại", "y = 0, x = π/2 + nπ"]] },
  sepFamily: { text: "Nghiệm tổng quát y = Ae^(sin x), vẽ với A = ±0.5, ±1, ±1.5. Mỗi đường là A lần cùng một dạng sóng; chúng không bao giờ cắt nhau.",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "Một thành viên của họ nghiệm, với A chạy qua các giá trị của nó. Tại chỗ cắt trục y, y = A, vì sin 0 = 0. A = 0 cho nghiệm y = 0.",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `${ff(A * Math.E)} tại x = π/2`], ['lowest', `${ff(A / Math.E)} tại x = −π/2`]]; } },
  domSol: { text: "Nghiệm riêng: phần của y = 1/(1 − x²) đi qua (0, 1). Nó tăng không giới hạn khi x tiến đến ±1, nên không thể kéo dài qua các điểm đó.",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "Với |x| > 1, cùng công thức đó thỏa mãn dy/dx = 2xy², nhưng các phần này không liên thông với điểm ban đầu, nên chúng không thuộc nghiệm này.",
    facts: () => [["y tại x = 2", ff(M.domSol(2), 3)], ["có thuộc nghiệm không?", 'no']] },
  asymptotes: { text: "Tại nơi 1 − x² = 0, nghiệm không xác định. Khoảng xác định của nghiệm riêng dừng ở điểm gián đoạn đầu tiên về mỗi phía của x = 0.",
    facts: () => [['at', "x = −1 và x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "Điều kiện ban đầu y(0) = 1 xác định hằng số: −1/1 = 0² + C, nên C = −1.",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt) với k = ln 2/${M.TD}. Hàm mũ: nó tăng cùng một hệ số sau những khoảng thời gian bằng nhau.`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `Cứ sau ${M.TD} giờ thì P tăng gấp đôi, dù P lớn hay nhỏ: ${M.P0}, ${2 * M.P0}, ${4 * M.P0}, ${8 * M.P0}. Thời gian nhân đôi là ln 2/k.`,
    facts: () => [["thời gian tăng gấp đôi", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "Hệ số góc của tiếp tuyến là dP/dt = kP: tỉ lệ với độ cao của điểm, nên đường cong dốc dần lên khi đi lên.",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `${ff(M.KG * P, 1)} mỗi giờ`]]; } },
  logiCurve: { text: `Đường cong logistic: lúc đầu chậm, nhanh nhất tại P = ${M.L / 2}, rồi tiệm cận ${M.L}. Nó có dạng chữ S, với điểm uốn ở giữa chiều cao.`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `Sức chứa môi trường. dP/dt = 0 khi P = ${M.L}, nên P tiến đến đường này khi t → ∞.`,
    facts: () => [['L', `${M.L}`], ["lim P(t)", `${M.L}`]] },
  half: { text: `Một nửa sức chứa môi trường, ${M.L / 2} con cá. Đường cong cắt mức này tại điểm dốc nhất (màu xanh), tại t = ln ${M.AL}/${M.KL}.`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "Tiếp tuyến tại thời điểm hiện tại. Hệ số góc của nó là kP(1 − P/L): nhỏ ở cả hai đầu, lớn nhất tại L/2.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `dP/dt theo P: parabol 0.6P(1 − P/1200), bằng 0 tại P = 0 và P = ${M.L}, cao nhất ở điểm giữa, P = ${M.L / 2}.`,
    facts: () => [['zeros', `P = 0, ${M.L}`], ['max', `${M.RMAX} tại P = ${M.L / 2}`]] },
  rateNow: { text: "Chấm đỏ là quần thể hiện tại, đọc trên parabol tốc độ. Nó di chuyển sang phải khi P tăng: đi lên parabol khi P < 600, đi xuống sau đó.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["tăng trưởng là", P < M.L / 2 ? "nhanh dần" : "chậm dần"]]; } },
};
