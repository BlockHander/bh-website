// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "Chương 5", title: "Biến đổi Laplace", sub: "biến giải tích thành đại số",
    body: `
      <p class="lede">Biến đổi Laplace biến một hàm của thời gian <i>t</i> thành một hàm của một biến mới <i>s</i>. Đạo hàm trở thành phép nhân với <i>s</i>, nên một phương trình vi phân trở thành một bài toán đại số.</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>Tấm phía trên cho thấy ${t(String.raw`e^{-st}f(t)`)} với ${t(String.raw`f(t) = e^{t/2}`)}; vùng diện tích màu đỏ của nó là một con số. Đổi <i>s</i> thì diện tích đổi: tấm phía dưới ghi lại mỗi diện tích thành một độ cao. Đường cong đó chính là biến đổi.</p>
      <p>Biến đổi tỏa sáng ở nơi chương trước gặp khó: lực cưỡng bức đóng ngắt (5.3), những cú va chạm đột ngột (5.4), và đáp ứng với bất kì đầu vào nào (5.5).</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "Một diện tích cho mỗi s",
  },
  {
    kicker: '5.1', title: "Định nghĩa và bảng", sub: "biến đổi của các hàm thường gặp",
    body: `
      <p class="lede">Với ${t(String.raw`f(t) = e^{at}`)} tích phân là ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)}, hữu hạn chỉ khi <i>s</i> &gt; <i>a</i>:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p>Với <i>a</i> = ½ và <i>s</i> = ${M.S_EX}, diện tích màu đỏ là ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}. Khi <i>s</i> giảm về ½, hàm dưới dấu tích phân tắt chậm hơn, diện tích tăng, và tại ½ nó trở thành vô hạn: đường nét đứt.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>Biến đổi là tuyến tính, và nhân với ${t('e^{at}')} làm nó dịch chuyển: ${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}. Tích phân từng phần cho quy tắc làm nó trở nên hữu ích:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>Tích phân tồn tại miễn là <i>f</i> liên tục từng khúc và tăng không nhanh hơn một ${t(String.raw`Ce^{at}`)} nào đó.</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "Giải bài toán giá trị ban đầu", sub: "biến đổi, giải, biến đổi ngược",
    body: `
      <p class="lede">Biến đổi phương trình, kể cả các điều kiện ban đầu, giải tìm <i>Y</i>(<i>s</i>), rồi đọc <i>y</i>(<i>t</i>) từ bảng.</p>
      <p>Với ${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>Mỗi phần đều có trong bảng, nên</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>Các điều kiện ban đầu đã được đưa vào ngay từ đầu, nên không còn hằng số nào để xác định. Các nghiệm của ${t(String.raw`s^2 - s - 2`)}, tức <b>cực điểm</b> của <i>Y</i>, là nghiệm của phương trình đặc trưng: mỗi cực điểm <i>p</i> cho một số hạng ${t('e^{pt}')}. Cực điểm tại 2 làm nghiệm tăng; đến <i>t</i> = 2 nó là ${f(M.yivp(2))}, gần như toàn bộ đến từ số hạng màu xanh.</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "Hàm bậc thang", sub: "lực cưỡng bức đóng ngắt",
    body: `
      <p class="lede">Hàm bậc thang đơn vị ${t('u_c(t)')} bằng 0 trước <i>t</i> = <i>c</i> và bằng 1 sau đó. Một xung bật từ 1 đến 4 là ${t(String.raw`u_1(t) - u_4(t)`)}.</p>
      <p>Làm trễ một hàm đi <i>c</i> nhân biến đổi của nó với ${t('e^{-cs}')}:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>Với ${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>và ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} là biến đổi của ${t(String.raw`1 - e^{-t}`)}. Dịch nó đi 1 và đi 4:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>Đáp ứng tăng dần về 1 trong lúc lực cưỡng bức bật, đạt ${f(M.ystep(M.OFF), 3)} tại <i>t</i> = 4, rồi tắt dần. Một công thức bao quát cả ba khoảng thời gian.</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "Xung lực", sub: "hàm delta",
    body: `
      <p class="lede">Một cú đập búa truyền một xung lượng hữu hạn trong gần như không thời gian. Cú đập lí tưởng hóa tại <i>t</i> = <i>c</i> là <b>hàm delta</b> δ(<i>t</i> − <i>c</i>): bằng không ở mọi nơi trừ tại <i>c</i>, với tổng diện tích 1.</p>
      <p>Nó là giới hạn của các xung ngày càng cao và hẹp có diện tích 1, và biến đổi của nó là giới hạn của các biến đổi của chúng:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>Một vật nặng với ${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)}, đang nghỉ, bị đập tại <i>t</i> = π:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>Không có gì xảy ra cho đến cú đập. Sau đó vật rời trạng thái nghỉ với vận tốc 1, bằng độ lớn của xung lượng, rồi dao động và ổn định lại. Nó lên cao nhất tại <i>t</i> = π + π/4, đạt ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}.</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "Một cú đập tại t = π",
  },
  {
    kicker: '5.5', title: "Tích chập", sub: "đáp ứng với mọi đầu vào",
    body: `
      <p class="lede">Biến đổi của một tích không phải là tích của các biến đổi, nhưng biến đổi của một <b>tích chập</b> thì đúng như vậy:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>Với ${t(String.raw`y'' + 2y' + 2y = g(t)`)} từ trạng thái nghỉ, ${t(String.raw`Y = H(s)G(s)`)} với <b>hàm truyền</b> ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}. Biến đổi ngược của nó ${t(String.raw`h(t) = e^{-t}\sin t`)} là đáp ứng xung của 5.4, và</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>Hãy đọc nó như một tổng các cú đập: đầu vào tại mỗi thời điểm τ trước đó là một xung nhỏ ${t(String.raw`g(\tau)\,d\tau`)}, và tác dụng của nó tại thời điểm <i>t</i> là ${t(String.raw`h(t - \tau)`)} lần nó.</p>
      <p>Tấm phía trên trượt đáp ứng đã lật ${t(String.raw`h(t - \tau)`)} dọc theo xung ${t(String.raw`g = u_1 - u_4`)}; diện tích màu đỏ của tích của chúng là <i>y</i>(<i>t</i>), được vẽ ở dưới. Một <i>h</i> cho đáp ứng với mọi đầu vào.</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) nhân f(t) = e^(t/2): cùng nhau thành e^(−(s − ½)t), tắt dần khi s > ½.", facts: s => [['s', ff(sAt(s))], ["tốc độ tắt dần", ff(sAt(s) - M.A1)]] },
  area: { text: "Diện tích dưới nó từ 0 đến ∞. Giá trị của nó là F(s).", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½): mỗi điểm là một diện tích từ tấm phía trên.", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "Tại s = ½ hàm dưới dấu tích phân không còn tắt dần và diện tích là vô hạn. Biến đổi chỉ tồn tại với s > ½.", facts: () => [['s', '½']] },
  sNow: { text: "Giá trị s hiện tại, và diện tích dưới dạng một độ cao.", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "Số hạng từ cực điểm s = 2: hệ số 1/3, đang tăng.", facts: () => [["tại t = 2", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "Số hạng từ cực điểm s = −1: hệ số 2/3, đang tắt dần.", facts: () => [["tại t = 2", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "Tổng của chúng, tức nghiệm: y(0) = 1/3 + 2/3 = 1, y′(0) = 2/3 − 2/3 = 0.", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "Số hạng tắt dần (màu xám) và số hạng tăng (màu xanh) xếp chồng tại t di chuyển.",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "Lực cưỡng bức: 1 từ t = 1 đến t = 4, và 0 ở nơi khác.", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "Toàn bộ nghiệm, trong một công thức.", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "Đáp ứng theo thời gian: nó chỉ bắt đầu khi lực cưỡng bức bắt đầu.", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "Một vật nặng với y″ + 2y′ + 2y = δ(t − π), đang nghỉ.", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "Xung lực tại t = π, vẽ thành mũi tên vì nó không có chiều cao, chỉ có diện tích: 1.", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "Đáp ứng: bằng không, rồi e^(−(t−π)) sin(t − π).", facts: () => [["đỉnh tại", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "Xung đầu vào g.", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ): đáp ứng xung được quay ngược lại, điểm bắt đầu của nó tại τ = t.", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ). Diện tích của nó, ∫₀ᵗ h(t − τ)g(τ) dτ, là đáp ứng tại thời điểm t.", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "y = h ∗ g với mọi t: đáp ứng với xung.", facts: () => [["cao nhất tại", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "Giá trị t hiện tại và diện tích của nó, dưới dạng một độ cao.", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
