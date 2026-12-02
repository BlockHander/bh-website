// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "Chương 4", title: "Dao động cưỡng bức", sub: "đẩy một lò xo và hiện tượng cộng hưởng",
    body: `
      <p class="lede">Đẩy xích đu đúng nhịp với dao động của nó thì nó lên cao hơn mỗi lần. Một phương trình có lực cưỡng bức thêm một số hạng điều khiển vào vế phải:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>Vật nặng màu đỏ có <i>m</i> = 1 và <i>k</i> = 1, nên nó dao động tự nhiên ở ω₀ = 1 rad/s, và bị đẩy bởi cos <i>t</i>, đúng ở tần số đó, hoàn toàn không có lực cản. Biên độ dao động của nó tăng thêm một lượng không đổi mỗi chu kì, không có giới hạn.</p>
      <p>Chương này tìm nghiệm riêng theo hai cách (4.1, 4.2), rồi nghiên cứu lực cưỡng bức làm gì với một lò xo: phách (4.3), cộng hưởng (4.4) và đáp ứng ổn định của một hệ tắt dần (4.5).</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "Hệ số bất định", sub: "đoán dạng của đáp án",
    body: `
      <p class="lede">Mọi nghiệm của một phương trình tuyến tính có lực cưỡng bức là một nghiệm riêng <i>Y</i> cộng với nghiệm tổng quát của phương trình không có lực cưỡng bức:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>Khi lực cưỡng bức là đa thức, hàm mũ, sin hoặc cos, hay tích của chúng, <i>Y</i> có cùng dạng với các hệ số chưa biết:</p>
      <table class="data">
        <tr><th>lực cưỡng bức</th><th>thử</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td>đa thức bậc <i>n</i></td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} hoặc ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>Nếu một số hạng của dạng đoán đã là nghiệm của phương trình không có lực cưỡng bức, hãy nhân dạng đoán với <i>t</i> (hoặc ${t('t^2')}).</p>
      <p>Với ${t(String.raw`y'' + 3y' + 2y = 2t + 3`)}, thử <i>Y</i> = <i>At</i> + <i>B</i>: ${t(String.raw`3A + 2At + 2B = 2t + 3`)}, nên <i>A</i> = ${M.UA}, <i>B</i> = ${M.UB}, và <i>Y</i> = <i>t</i>. Với các nghiệm −1 và −2,</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>Các hàm mũ tắt dần, nên mọi nghiệm cuối cùng đều nằm dọc theo đường thẳng màu xanh <i>Y</i> = <i>t</i>. Từ <i>y</i>(0) = 1, <i>y</i>′(0) = 0: ${t(String.raw`y = t + e^{-t}`)}.</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "Biến thiên hằng số", sub: "một nghiệm riêng cho mọi lực cưỡng bức",
    body: `
      <p class="lede">Khi lực cưỡng bức không có một trong các dạng đó, như sec <i>t</i>, hãy cho các hằng số biến thiên: tìm ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}.</p>
      <p>Đòi hỏi ${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} giữ cho <i>Y</i>′ đơn giản, và phương trình ${t(String.raw`y'' + p y' + q y = g`)} khi đó cho</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>Với ${t(String.raw`y'' + y = \sec t`)} lấy ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)}, với <i>W</i> = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>Hình xếp chồng hai phần tại một <i>t</i> di chuyển: màu xám ${t(String.raw`u_1\cos t`)}, rồi màu xanh ${t(String.raw`u_2\sin t`)}, kết thúc ở <i>Y</i> màu đỏ. Phương pháp này dùng được cho mọi <i>g</i> liên tục; cái giá phải trả là hai tích phân có thể khó.</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "Phách", sub: "lực cưỡng bức gần tần số riêng",
    body: `
      <p class="lede">Một lò xo không tắt dần, ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)}, bắt đầu từ trạng thái nghỉ. Tần số riêng của nó là 1; lực đẩy có tần số ${M.BW}.</p>
      <p>Hệ số bất định cho ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)}, và các điều kiện ban đầu thêm vào chuyển động tự nhiên:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>Dạng thứ hai đến từ ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}. Đó là một sóng nhanh, ở tần số trung bình 0.9, nằm trong một đường bao chậm ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)}.</p>
      <p>Biên độ dao động tăng lên khi lực đẩy và chuyển động cùng pha, rồi tắt hẳn khi chúng lệch pha dần, cứ mỗi ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} đơn vị thời gian. Hai dây đàn guitar hơi lệch tông tạo ra cùng một mẫu trong âm thanh: một âm to lên rồi nhỏ dần.</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "Phách: ω = 0.8, ω₀ = 1",
  },
  {
    kicker: '4.4', title: "Cộng hưởng", sub: "lực cưỡng bức đúng ở tần số riêng",
    body: `
      <p class="lede">Với ${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)}, dạng đoán ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} không dùng được: nó là nghiệm của phương trình không có lực cưỡng bức. Hãy nhân với <i>t</i>.</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>Từ trạng thái nghỉ, với <i>F</i> = ω₀ = 1, đó là toàn bộ nghiệm: ${t(String.raw`y = \tfrac{t}{2}\sin t`)}. Đường bao ±<i>t</i>/2 (màu xanh) tăng không giới hạn. Đó là giới hạn của phách khi ω → ω₀: chu kì phách ${t(String.raw`2\pi/|\omega_0 - \omega|`)} trở thành vô hạn, và biên độ dao động không bao giờ có cơ hội giảm.</p>
      <p>Mỗi chu kì lực đẩy cùng pha với vận tốc, nên nó luôn thực hiện công dương, và năng lượng cứ tăng mãi. Trong một cấu trúc thật, có thứ sẽ phải nhượng bộ: lực cản giới hạn biên độ (4.5), hoặc lò xo không còn tuân theo định luật Hooke, hoặc nó bị gãy.</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "Chuyển động cưỡng bức tắt dần", sub: "quá độ, trạng thái dừng và đường đáp ứng",
    body: `
      <p class="lede">Thêm lực cản: ${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}. Phần thuần nhất giờ tắt dần, gọi là <b>quá độ</b>, và phần còn lại là <b>trạng thái dừng</b>, một sóng ở tần số của lực cưỡng bức:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>với độ trễ ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}. Tấm phía trên vẽ <i>A</i> theo ω; tấm phía dưới cho thấy lực cưỡng bức (màu xanh) và đáp ứng (màu đỏ) với ω di chuyển.</p>
      <ul>
        <li>Lực cưỡng bức chậm: <i>A</i> → <i>F</i>/<i>k</i> = 1, cùng pha (φ → 0).</li>
        <li>Gần ω₀: <i>A</i> đạt cực đại tại ω ≈ ${f(M.W_PEAK, 3)} với <i>A</i> ≈ ${f(M.A_PEAK)}; đúng tại ω = 1, <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)} và φ = π/2.</li>
        <li>Lực cưỡng bức nhanh: <i>A</i> → 0, và vật nặng chuyển động ngược chiều lực đẩy (φ → π).</li>
      </ul>
      <p>Lực cản càng ít thì đỉnh càng cao và càng hẹp. Cùng phương trình này điều khiển một mạch RLC, ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)}, với độ tự cảm thay cho khối lượng, điện trở thay cho lực cản và 1/<i>C</i> thay cho độ cứng: một chiếc radio dò một đài bằng cách đặt đỉnh đáp ứng vào tần số của đài đó.</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) và trạng thái dừng",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "Một vật nặng không tắt dần trên lò xo, m = 1 và k = 1: tần số riêng 1 rad/s, chu kì 2π.", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "Lực cưỡng bức cos t, đúng ở tần số riêng.", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "Các đường ±t/2. Đáp ứng chạm vào chúng một lần mỗi dao động.", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t: mỗi dao động lớn hơn dao động trước một chút.", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t: thử At + B, và đồng nhất các số hạng chứa t với các hằng số cho A = 1, B = 0.", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "Các nghiệm với điều kiện ban đầu khác. Các hàm mũ tắt dần, nên tất cả đều gặp đường thẳng.", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "Nghiệm với y(0) = 1, y′(0) = 0: c₁ = 1, c₂ = 0.", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "Thêm một nghiệm khi c₁ và c₂ chạy quanh một đường tròn.", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "Các nghiệm của y″ + y = 0. Wronskian của chúng là cos²t + sin²t = 1.", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t không xác định tại ±π/2, nên nghiệm nằm giữa hai giá trị đó.", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "Nghiệm riêng từ phương pháp biến thiên hằng số.", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t) (màu xám) và u₂ sin t = t sin t (màu xanh), xếp chồng để tạo thành Y.",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t). Chấm xanh là nơi nó trở về không, tại t = 10π.`, facts: () => [['amplitude', ff(M.BAMP)], ["im lặng cứ mỗi", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "Nghiệm đầy đủ: một sóng ở 0.9 nằm trong đường bao.", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "Đáp ứng theo thời gian.", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "Biên độ trạng thái dừng theo tần số cưỡng bức, với c = 0.25.", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `Đáp ứng lớn nhất, tại ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}.`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "Tần số cưỡng bức hiện tại và biên độ của nó.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "Lực đẩy, cos ωt.", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "Phần còn lại sau quá độ: cùng tần số, được nhân với A(ω) và trễ đi φ.", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
