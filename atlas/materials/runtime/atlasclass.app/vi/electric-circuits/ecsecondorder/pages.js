// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "Chương 7", title: "Mạch bậc hai", sub: "mạch RLC, giảm chấn và dao động",
    body: `
      <p class="lede">Đặt một tụ điện và một cuộn cảm vào cùng một mạch thì có điều mới xảy ra. Năng lượng có thể truyền qua lại giữa chúng, từ điện trường của tụ điện sang từ trường của cuộn cảm và ngược lại, nên mạch có thể <b>dao động</b>.</p>
      <p>Trong hình, một tụ điện ${Cu} µF được nạp đến ${M.V0} V được chuyển sang nối với một điện trở ${M.R_UNDER} Ω và một cuộn cảm ${Lm} mH mắc nối tiếp. Điện áp không chỉ suy giảm như trong mạch RC: nó vọt qua không, đảo chiều trở lại, và tắt dần trong dao động, khoảng ${g(M.F_D, 2)} chu kì mỗi mili giây.</p>
      <p>Hai phần tử tích trữ năng lượng cho một phương trình vi phân bậc hai: một <b>mạch bậc hai</b>. Chương này bao gồm:</p>
      <ul class="rules">
        <li><b>phương trình đặc trưng</b> của mạch RLC nối tiếp và hai nghiệm của nó;</li>
        <li>ba loại đáp ứng: <b>quá giảm chấn</b>, <b>giảm chấn tới hạn</b> và <b>dưới giảm chấn</b>;</li>
        <li><b>đáp ứng bước</b> và độ vọt lố;</li>
        <li>năng lượng truyền giữa tụ điện và cuộn cảm.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Mạch RLC nối tiếp dao động tắt dần",
  },
  {
    kicker: '7.1', title: "Phương trình đặc trưng", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">Trong mạch RLC nối tiếp, một dòng điện <i>i</i> chạy qua mọi phần tử. Áp dụng KVL (định luật Kirchhoff về điện áp) quanh vòng mạch, với <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> cho điện áp <i>v</i> của tụ điện:</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>Thử nghiệm <i>v</i> = <i>Ae<sup>st</sup></i>, như với mọi phương trình tuyến tính hệ số hằng. Mỗi lần lấy đạo hàm cho ra một thừa số <i>s</i>, và sau khi chia cho nghiệm thử ta được <b>phương trình đặc trưng</b>:</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b> là <b>hệ số tắt dần</b> và <b>ω₀</b> là <b>tần số cộng hưởng</b>, cả hai tính bằng s⁻¹ (rad/s). Với ${Lm} mH và ${Cu} µF, ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s, bất kể <i>R</i> bằng bao nhiêu.</p>
      <p>Hình vẽ biểu diễn hai nghiệm trên <b>mặt phẳng s</b> khi <i>R</i> tăng dần từ 0 đến ${M.R_MAX} Ω. Khi α &lt; ω₀, căn bậc hai là số ảo và hai nghiệm là một cặp phức nằm trên đường tròn bán kính ω₀. Tại α = ω₀, hai nghiệm gặp nhau trên trục thực; vượt qua điểm đó, chúng tách ra dọc theo trục thực. Vị trí của hai nghiệm quyết định tất cả:</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "hai nghiệm thực", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["giảm chấn tới hạn", "α = ω₀", "một nghiệm thực kép", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "cặp nghiệm phức", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>Điện trở phân cách là <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω.</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "Các nghiệm trên mặt phẳng s khi R thay đổi",
  },
  {
    kicker: '7.2', title: "Quá tắt dần", sub: "hai nghiệm thực",
    body: `
      <p class="lede">Với <i>R</i> = ${M.R_OVER} Ω, α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹, lớn hơn ω₀. Các nghiệm là số thực:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>nên <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹ và <i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹. Đáp ứng là tổng của hai hàm mũ giảm dần:</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>Hai ẩn số cần hai điều kiện ban đầu. Điện áp trên tụ điện không thể thay đổi đột ngột, nên <i>v</i>(0) = ${M.V0} V. Dòng điện qua cuộn cảm cũng không thể nhảy vọt, và nó bằng không, nên <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0:</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>cho ta <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V và <i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V. Số hạng nhanh tắt đi trong chưa đến một phần nghìn giây; số hạng chậm, với hằng số thời gian 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms, quyết định thời gian cần thiết. Điện áp giảm dần về không mà không đổi dấu. Điện trở càng lớn thì <i>s</i><sub>1</sub> càng gần không và đáp ứng càng chậm.</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "Đáp ứng quá tắt dần",
  },
  {
    kicker: '7.3', title: "Tắt dần tới hạn", sub: "một nghiệm kép",
    body: `
      <p class="lede">Với <i>R</i> = ${g(M.R_CRIT)} Ω chính xác, α = ω₀ = ${g(M.W0 * 1000)} s⁻¹ và căn bậc hai triệt tiêu: cả hai nghiệm đều là −α. Hai bản sao của cùng một hàm mũ không phải là hai nghiệm độc lập, nên nghiệm thứ hai trở thành <i>te</i><sup>−α<i>t</i></sup>:</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p>Từ <i>v</i>(0) = ${M.V0} V, ta có <i>B</i><sub>1</sub> = ${M.V0} V. Từ d<i>v</i>/d<i>t</i>(0) = 0, <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0, nên <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s.</p>
      <p>Đây là cách nhanh nhất để điện áp trở về không mà không vọt quá: điện trở nhỏ hơn thì điện áp sẽ cắt qua không, lớn hơn thì mạch quá tắt dần và chậm hơn. Dòng điện đạt cực đại ${g(ipk(M.R_CRIT), 1)} mA tại <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms.</p>
      <p>Các nhà thiết kế thường nhắm tới gần tắt dần tới hạn ở nơi mà độ vọt lố gây hại nhưng tốc độ lại quan trọng: kim của đồng hồ đo cần dừng lại mà không rung, hệ thống treo của ô tô (một hệ bậc hai cơ học), đầu đọc ổ cứng di chuyển giữa các rãnh.</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "Đáp ứng tắt dần tới hạn",
  },
  {
    kicker: '7.4', title: "Dưới tắt dần", sub: "dao động tắt dần",
    body: `
      <p class="lede">Với <i>R</i> = ${M.R_UNDER} Ω, α = ${g(UN.a * 1000)} s⁻¹ nhỏ hơn ω₀, và các nghiệm là số phức:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>Theo công thức Euler, <i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> kết hợp thành cosin và sin. Đáp ứng là một sóng hình sin ở <b>tần số tắt dần</b> ω<sub><i>d</i></sub>, nằm trong một đường bao giảm dần:</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>Từ các điều kiện ban đầu, <i>B</i><sub>1</sub> = ${M.V0} V và <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V. Điện áp dao động với chu kì 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms (${g(M.F_D * 1000, 0)} Hz) trong khi đường bao (màu xanh) thu nhỏ theo <i>e</i><sup>−α<i>t</i></sup>, cứ ${g(1 / UN.a, 3)} ms giảm đi <i>e</i> lần.</p>
      <p>Khi <i>R</i> → 0, α → 0: dao động không bao giờ tắt và ω<sub><i>d</i></sub> → ω₀. Một mạch LC lí tưởng dao động mãi mãi ở tần số ω₀, nguyên lí của mọi bộ chỉnh sóng radio.</p>
      ${rows(["<i>R</i>", 'type', "các nghiệm (s⁻¹)", "cực đại |<i>i</i>|"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "Đáp ứng dưới tắt dần",
  },
  {
    kicker: '7.5', title: "Đáp ứng bước", sub: "giá trị cuối cộng đáp ứng tự nhiên",
    body: `
      <p class="lede">Tại <i>t</i> = 0, một nguồn ${M.VS} V được đóng vào mạch RLC nối tiếp (<i>R</i> = ${M.R_UNDER} Ω) khi tụ điện chưa tích điện và không có dòng điện chạy qua.</p>
      <p>Đáp án là <b>giá trị cuối</b> cộng với một đáp ứng tự nhiên thuộc ba loại như trên:</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>Ở trạng thái dừng một chiều, tụ điện là mạch hở còn cuộn cảm là đoạn mạch nối tắt, nên không có dòng điện chạy qua và <i>v</i>(∞) = ${M.VS} V. Các điều kiện ban đầu là <i>v</i>(0) = 0 và d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0, cho ta <i>B</i><sub>1</sub> = −${M.VS} V và <i>B</i><sub>2</sub> = −${g(UN.B2)} V.</p>
      <p>Điện áp <b>vọt lố</b>. Đỉnh đầu tiên xuất hiện sau nửa chu kì dao động kể từ lúc đóng khóa, tại π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms, với giá trị</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>tức vọt lố ${g(M.OVERSHOOT * 100, 1)}%. Tụ điện trong chốc lát chứa điện áp lớn hơn điện áp của nguồn: cuộn cảm, đang có dòng điện chạy qua, tiếp tục đẩy điện tích lên tụ điện sau khi nó đã đạt ${M.VS} V.</p>
      <p>Vọt lố và dao động khi có xung bậc là điều bạn thấy trên máy hiện sóng khi một sườn xung số nhanh truyền vào một đường dẫn dài: điện cảm và điện dung của đường dẫn tạo thành một mạch RLC dưới tắt dần.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "Đáp ứng xung bậc có vọt lố",
  },
  {
    kicker: '7.6', title: "Năng lượng chuyển qua lại", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">Dao động là năng lượng đang chuyển dịch. Quay lại mạch dưới tắt dần ở mục 7.4: tụ điện bắt đầu với ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ còn cuộn cảm chưa có gì.</p>
      <p>Khi tụ điện phóng điện, dòng điện tăng dần trong cuộn cảm và năng lượng chuyển vào từ trường của nó (màu đỏ). Khi điện áp trên tụ điện đi qua không, toàn bộ năng lượng còn lại nằm trong cuộn cảm; dòng điện của nó sau đó tiếp tục chạy và nạp điện cho tụ điện theo chiều ngược lại (màu xanh). Cứ mỗi chu kì dao động, năng lượng thực hiện hai lượt đi về.</p>
      <p>Trong mỗi lượt, điện trở lấy một phần, ${tex.inline(String.raw`\int i^2R\,dt`)}, nên tổng năng lượng (màu đen) chỉ giảm. Nó giảm nhanh nhất khi dòng điện lớn nhất và tạm dừng ở những lúc dòng điện bằng không.</p>
      <p>Chất lượng của một bộ cộng hưởng thường được nêu bằng số lần nó dao động trước khi năng lượng cạn hết. Tỉ số đó, <b>hệ số phẩm chất <i>Q</i></b>, sẽ trở lại ở Chương 9, nơi nó quyết định một mạch cộng hưởng chọn ra một tần số trong nhiều tần số sắc nét đến mức nào.</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', "khối lượng <i>m</i>", "độ tự cảm <i>L</i>"], ['spring', "độ cứng <i>k</i>", "1/<i>C</i>"], ['friction', "hệ số cản <i>b</i>", "điện trở <i>R</i>"], ["tần số riêng", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
      <p>Bảng này là cùng một phương trình viết hai lần: một vật nặng trên lò xo có ma sát là một mạch RLC nối tiếp.</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "Năng lượng trong tụ điện và cuộn cảm",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `Một tụ điện ${Cu} µF đã tích điện, ${R} Ω và ${Lm} mH mắc nối tiếp.`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "Hai giá trị điện trở còn lại, để so sánh.", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "Điện áp của tụ điện, dao động tắt dần.")),
  rtCircuit: { text: "Mạch RLC nối tiếp, với điện trở thay đổi.", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "Quỹ đạo của các nghiệm: quanh một đường tròn bán kính ω₀ khi còn dưới tắt dần, rồi dọc theo trục thực.", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["R tới hạn", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "Hai nghiệm ứng với R hiện tại.", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "Quá tắt dần: trở về không chậm, không đổi dấu.")),
  ...pre('cr', nat(M.R_CRIT, "Tắt dần tới hạn: trở về không nhanh nhất mà không vọt lố.")),
  ...pre('un', nat(M.R_UNDER, "Dưới tắt dần: một sóng hình sin tắt dần.")),
  unEnvelope: { text: "Đường bao e^(−αt) mà dao động nằm gọn bên trong.", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "Một nguồn được đóng vào mạch RLC nối tiếp.", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "Giá trị mà điện áp tiến tới: điện áp của nguồn.", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "Đáp ứng xung bậc: vọt lố, rồi dao động tắt dần về giá trị cuối.", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "Năng lượng trong điện trường của tụ điện.", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "Năng lượng trong từ trường của cuộn cảm.", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "Tổng năng lượng: chỉ giảm, vì điện trở biến năng lượng thành nhiệt.", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["nhiệt tỏa ra đến lúc này", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
