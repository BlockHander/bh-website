// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Phương trình tuyến tính bậc hai", sub: "lò xo và phương trình đặc trưng",
    body: `
      <p class="lede">Một vật nặng trên lò xo tuân theo một phương trình có đạo hàm bậc hai: gia tốc phụ thuộc vào vị trí và vận tốc. Các phương trình tuyến tính bậc hai với hệ số hằng mô tả lò xo, mạch điện, con lắc dao động nhỏ và các tòa nhà trong động đất.</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Tất cả đều có thể giải theo cùng một cách: đoán ${t("y = e^{rt}")}, và phương trình trở thành một phương trình bậc hai theo <i>r</i>. Các nghiệm của nó, thực, phức hay kép, quyết định vật nặng bò về vị trí nghỉ hay dao động vượt qua nó.</p>
      <p>Khối màu đỏ treo trên một lò xo với <i>m</i> = ${M.MS} kg, <i>k</i> = ${M.KS} N/m và một chút lực cản, <i>c</i> = ${M.CS} N·s/m. Kéo lên 1 m rồi thả, nó tự vẽ vị trí của mình theo thời gian trên tờ giấy bên cạnh.</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "Một lò xo tắt dần vẽ y(t)",
  },
  {
    kicker: '3.1', title: "Phương trình lò xo–vật nặng", sub: "Định luật Newton với hai lực",
    body: `
      <p class="lede">Đo <i>y</i> từ vị trí nghỉ. Ngoài các lực đã cân bằng, còn có hai lực tác dụng.</p>
      <ul>
        <li><b>Lò xo</b> kéo ngược lại tỉ lệ với độ giãn: −<i>ky</i> (định luật Hooke). Mũi tên màu xanh.</li>
        <li><b>Bộ giảm chấn</b> (không khí, ma sát, một ống giảm chấn) cản chuyển động: −<i>cy</i>′. Mũi tên màu xám.</li>
      </ul>
      <p>Định luật II Newton, <i>my</i>″ = −<i>ky</i> − <i>cy</i>′, được sắp xếp lại thành</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>Nó là <b>tuyến tính</b> (<i>y</i> và các đạo hàm của nó xuất hiện với lũy thừa bậc nhất) và <b>thuần nhất</b> (vế phải bằng 0). Nó cần hai điều kiện ban đầu, vị trí ban đầu và vận tốc ban đầu: ở đây <i>y</i>(0) = 1, <i>y</i>′(0) = 0.</p>
      <p>Không có lực cản thì vật nặng sẽ dao động ở ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s, với chu kì ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s. Lực cản ở đây làm dao động chậm đi một chút, còn ${f(M.SPRING.w, 3)} rad/s, và làm nó thu nhỏ đi ${t('e^{-t/4}')}.</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "Phương trình đặc trưng", sub: "hai nghiệm thực",
    body: `
      <p class="lede">Thử ${t("y = e^{rt}")} vào ${t(String.raw`ay'' + by' + cy = 0`)}. Mỗi lần lấy đạo hàm sinh ra một <i>r</i>, và ${t('e^{rt}')} không bao giờ bằng không, nên</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>Với ${t(String.raw`y'' + 5y' + 6y = 0`)} đó là ${t(String.raw`(r + 2)(r + 3) = 0`)}: <i>r</i> = −2 và −3. Cả hai hàm mũ đều là nghiệm, và mọi tổ hợp của chúng cũng vậy:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>Xác định theo điều kiện ban đầu: ${t(String.raw`c_1 + c_2 = 1`)} và ${t(String.raw`-2c_1 - 3c_2 = 0`)} cho ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}.</p>
      <p>Hình xếp chồng hai số hạng tại mỗi thời điểm: ${t('3e^{-2t}')} màu xanh cộng ${t('-2e^{-3t}')} màu xám là nghiệm màu đỏ. Số hạng nhanh hơn tắt trước, nên với <i>t</i> lớn, ${t(String.raw`y \approx 3e^{-2t}`)}: nghiệm gần không nhất quyết định nghiệm ổn định chậm đến mức nào.</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "Nghiệm phức", sub: "tắt dần nhân dao động",
    body: `
      <p class="lede">Với ${t(String.raw`y'' + 2y' + 5y = 0`)}, phương trình đặc trưng ${t(String.raw`r^2 + 2r + 5 = 0`)} có nghiệm ${t(String.raw`r = -1 \pm 2i`)}.</p>
      <p>Công thức Euler ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} biến ${t(String.raw`e^{(-1 + 2i)t}`)} thành ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)}, và phần thực cùng phần ảo của nó đều là nghiệm thực. Với các nghiệm ${t(String.raw`\lambda \pm i\mu`)}:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p>Từ <i>y</i>(0) = 1 và <i>y</i>′(0) = 0: ${t("c_1 = 1")} và ${t(String.raw`-c_1 + 2c_2 = 0`)}, nên ${t(String.raw`c_2 = \tfrac12`)}.</p>
      <p>Phần thực λ = −1 quy định <b>đường bao</b> (màu xanh), ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)}, mà các dao động thu nhỏ bên trong. Phần ảo μ = 2 quy định <b>tựa tần số</b>: nghiệm chạm đường bao sau mỗi ${t(String.raw`2\pi/\mu = \pi`)}.</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "Nghiệm kép", sub: "nghiệm thứ hai có thêm thừa số t",
    body: `
      <p class="lede">Với ${t(String.raw`y'' + 4y' + 4y = 0`)}, ${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}: một nghiệm, <i>r</i> = −2, hai lần. Nó chỉ cho một hàm mũ, ${t('e^{-2t}')}, mà một phương trình bậc hai cần hai nghiệm độc lập.</p>
      <p>Nghiệm thứ hai là ${t('te^{-2t}')}. Hãy kiểm tra: với ${t("y = te^{-2t}")},</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(Phương pháp tìm ra nó, <b>hạ cấp</b>, thử ${t(String.raw`y = v(t)e^{-2t}`)} và tìm được ${t(String.raw`v'' = 0`)}.) Vậy</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p>Với <i>y</i>(0) = 1, <i>y</i>′(0) = 0, ${t(String.raw`y = (1 + 2t)e^{-2t}`)}. Các đường cong màu đỏ đều bắt đầu ở 1 với độ dốc khác nhau; thừa số <i>t</i> cho phép một nghiệm tăng lên hoặc cắt qua không một lần, nhưng không bao giờ dao động.</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2, hai lần",
  },
  {
    kicker: '3.5', title: "Nguyên lí chồng chất và Wronskian", sub: "hai nghiệm tạo ra tất cả",
    body: `
      <p class="lede">Nếu ${t('y_1')} và ${t('y_2')} là nghiệm của một phương trình tuyến tính thuần nhất, thì ${t(String.raw`c_1y_1 + c_2y_2`)} cũng vậy: <b>nguyên lí chồng chất</b>.</p>
      <p>Chúng cho mọi nghiệm, một <b>hệ nghiệm cơ bản</b>, đúng khi <b>Wronskian</b> của chúng khác không:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>Đó là điều kiện để giải ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}, ${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} với mọi giá trị ban đầu. Theo định lí Abel, <i>W</i> hoặc không bao giờ bằng không hoặc luôn bằng không trên một khoảng.</p>
      <p>Với ${t(String.raw`y'' + 4y = 0`)}, ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}. Mọi nghiệm là ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)}, và nó là một sóng duy nhất:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>Ví dụ ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)}, với ${t(String.raw`\tan\delta = \tfrac43`)}, δ ≈ ${f(M.EX5_D, 3)}. Trong hình, (${t('c_1')}, ${t('c_2')}) chạy vòng quanh một hình elip; sóng màu đỏ giữ nguyên tần số, và chỉ chiều cao <i>R</i> và độ dịch pha δ thay đổi.</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "Tắt dần", sub: "dưới ngưỡng, tới hạn và quá ngưỡng",
    body: `
      <p class="lede">Với ${t(String.raw`my'' + cy' + ky = 0`)} các nghiệm là ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)}, và dấu của ${t(String.raw`c^2 - 4mk`)} phân loại chuyển động.</p>
      <p>Ba vật nặng, mỗi vật có <i>m</i> = 1 và <i>k</i> = 4, được kéo lên 1 rồi thả. Tắt dần tới hạn là ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}.</p>
      <table class="data">
        <tr><th><i>c</i></th><th>nghiệm</th><th>chuyển động</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>tắt dần dưới ngưỡng: vọt qua, dao động</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}, hai lần</td><td>tắt dần tới hạn</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}, ${f(O.roots[1][0], 3)}</td><td>tắt dần quá ngưỡng: không vọt qua, chậm</td></tr>
      </table>
      <p>Tắt dần tới hạn trở về nhanh nhất mà không vọt qua. Tắt dần nhiều hơn thì chậm hơn, không nhanh hơn: vật nặng tắt dần quá ngưỡng bị nghiệm gần không nhất của nó giữ lại, ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)}, so với −2 của trường hợp tới hạn. Đó là lí do bộ giảm xóc ô tô được chỉnh gần mức tới hạn.</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "Dưới ngưỡng, tới hạn và quá ngưỡng",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `Một vật nặng ${M.MS} kg trên lò xo có độ cứng ${M.KS} N/m, với lực cản nhẹ. Hướng lên là dương; 0 là nơi nó treo đứng yên.`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "Vị trí của nó theo thời gian: một dao động thu nhỏ dần.", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "Định luật Hooke: lò xo đẩy ngược về vị trí nghỉ với lực −ky, càng lớn khi vật càng xa vị trí nghỉ.", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "Lực cản chống lại vận tốc với −cy′: bằng không ở đỉnh và đáy mỗi dao động, lớn nhất khi đi qua vị trí nghỉ.", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "Số hạng từ r = −2. Nó tắt đi một thừa số e sau mỗi nửa đơn vị thời gian.", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "Số hạng từ r = −3: âm, và biến mất nhanh hơn.", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "Tổng của chúng, nghiệm với y(0) = 1 và y′(0) = 0. Nó bắt đầu phẳng, vì 3(−2) + (−2)(−3) = 0.", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "Tại thời điểm đang di chuyển: thanh màu xanh là 3e^(−2t), thanh màu xám −2e^(−3t) nằm trên nó, và chấm đỏ là tổng của chúng.",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t), do phần thực của các nghiệm quy định. Nghiệm nằm giữa chúng.", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "Toàn bộ nghiệm e^(−t)(cos 2t + ½ sin 2t).", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "Nghiệm, được vẽ khi thời gian trôi.", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "Nơi nghiệm chạm đường bao, cách nhau π: tựa chu kì 2π/μ.", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "Hai nghiệm cơ sở cho nghiệm kép −2.", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "Nghiệm với y(0) = 1, y′(0) = 0.", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "Các nghiệm bắt đầu ở 1 với độ dốc b − 2. Một b đủ lớn làm vật nặng tăng lên trước khi ổn định; một b âm làm nó cắt qua 0 một lần.",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t là nghiệm của y″ + 4y = 0: đạo hàm bậc hai của nó là −4 cos 2t.", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t cũng là nghiệm, và không phải là bội của cos 2t.", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "c₁ cos 2t + c₂ sin 2t với c₁ và c₂ di chuyển: luôn là một sóng có chu kì π.",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "Các đường ±R, R = √(c₁² + c₂²): chiều cao của sóng.", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}: c² = 1 < 16. Nó vọt qua và dao động ở ${ff(U.w, 3)} rad/s bên trong e^(−t/2).`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}: c² = 16 = 4mk. Nó trở về nhanh nhất có thể mà không vọt qua: y = (1 + 2t)e^(−2t).`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}: c² = 36 > 16. Hai nghiệm thực; nghiệm chậm hơn, ${ff(O.roots[0][0], 3)}, làm nó bò về chậm.`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
