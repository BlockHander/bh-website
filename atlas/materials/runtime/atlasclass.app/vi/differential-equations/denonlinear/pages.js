// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Hệ phi tuyến", sub: "điểm cân bằng, tuyến tính hóa và chu trình",
    body: `
      <p class="lede">Một con lắc tuân theo ${t(String.raw`\theta'' = -\sin\theta`)} (với chiều dài bằng <i>g</i>, trong đơn vị bất kì). Dưới dạng một hệ, với ω = θ′:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>Hàm sin làm nó <b>phi tuyến</b>: không có công thức cho θ(<i>t</i>) bằng các hàm sơ cấp. Nhưng mặt phẳng pha vẫn cho thấy mọi thứ. Nhân ${t(String.raw`\omega' = -\sin\theta`)} với ω rồi lấy tích phân: năng lượng</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>là hằng số dọc theo mọi quỹ đạo, nên các quỹ đạo là các đường mức của nó. Các dao động nhỏ (<i>E</i> &lt; 1) là những vòng kín quanh vị trí nghỉ thấp nhất. Các dao động lớn (<i>E</i> &gt; 1) vượt qua đỉnh và chạy sang bên: con lắc quay tròn. Giữa chúng, màu xanh, là <b>đường phân cách</b> <i>E</i> = 1, dao động vừa đủ chạm tới đỉnh.</p>
      <p>Thả từ 2 rad, con lắc mất ${f(M.PEND_PER)} để dao động trở lại, chứ không phải ${f(M.SMALL_PER)} của một dao động nhỏ: dao động lớn thì chậm hơn. Chương này đọc những hình như vậy mà không cần giải: điểm cân bằng (7.1), kẻ săn mồi (7.2), các đối thủ cạnh tranh (7.3) và chu trình giới hạn (7.4).</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "Con lắc trong mặt phẳng pha của nó",
  },
  {
    kicker: '7.1', title: "Điểm cân bằng và tuyến tính hóa", sub: "phóng to vào một điểm bất động",
    body: `
      <p class="lede">Thêm ma sát: ${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}. Hệ ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} có các <b>điểm cân bằng</b>, những điểm mà cả hai tốc độ thay đổi đều triệt tiêu, tại ω = 0 và ${t(String.raw`\sin\theta = 0`)}: treo thẳng xuống (θ = 0, 2π) và giữ thăng bằng ở trên đỉnh (θ = π).</p>
      <p>Gần một điểm cân bằng, một hệ phi tuyến hoạt động như một hệ tuyến tính. Hãy thay mỗi tốc độ thay đổi bằng mặt phẳng tiếp tuyến của nó, tức các số hạng Taylor bậc nhất. Ma trận các đạo hàm riêng là <b>ma trận Jacobi</b>:</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>Tại (0, 0): ${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)}, ${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}. Một <b>điểm chìm xoắn ốc</b>: dao động tắt dần.</li>
        <li>Tại (π, 0): ${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)}, ${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}. Một <b>điểm yên ngựa</b>: giữ thăng bằng ở trên đỉnh thì nó sẽ rơi.</li>
      </ul>
      <p>Kiểu tuyến tính được giữ nguyên khi các trị riêng có phần thực khác không (Hartman–Grobman); tâm thì không, vì một số hạng phi tuyến nhỏ có thể biến nó thành một đường xoắn ốc chậm. Con lắc màu đỏ được quay một lần qua đỉnh và ổn định tại 2π, sau một vòng.</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "Con lắc tắt dần",
  },
  {
    kicker: '7.2', title: "Kẻ săn mồi và con mồi", sub: "các phương trình Lotka–Volterra",
    body: `
      <p class="lede">Con mồi <i>x</i> sinh sôi khi đứng một mình; kẻ săn mồi <i>y</i> chết dần khi đứng một mình; các cuộc gặp gỡ, với tốc độ tỉ lệ với <i>xy</i>, nuôi kẻ săn mồi và làm hao con mồi:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>Các điểm cân bằng là (0, 0), một điểm yên ngựa, và (${M.LV_EQ.join(', ')}), nơi mỗi quần thể giữ quần thể kia ổn định. Ở đó ma trận Jacobi là ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)}, ${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}: một tâm, mà riêng tuyến tính hóa thì không thể tin cậy.</p>
      <p>Chia các phương trình cho nhau và tách biến sẽ giải quyết được. Đại lượng</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>là hằng số trên mọi nghiệm, nên các quỹ đạo là các đường mức khép kín của nó. Các quần thể tuần hoàn mãi mãi: con mồi bùng nổ, kẻ săn mồi theo sau, con mồi sụp đổ, kẻ săn mồi chết đói. Ở bên phải, con mồi (màu xanh) đạt đỉnh trước và kẻ săn mồi (màu đỏ) đạt đỉnh sau chúng.</p>
      <p>Quỹ đạo màu đỏ từ (3, 4.5) mất ${f(M.LV_PER)} để đi hết một vòng; các quỹ đạo nhỏ mất ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}. Lấy trung bình trên bất kì chu kì nào, các quần thể bằng điểm cân bằng (3, 2).</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "Kẻ săn mồi và con mồi",
  },
  {
    kicker: '7.3', title: "Các loài cạnh tranh", sub: "cùng tồn tại hoặc loại trừ",
    body: `
      <p class="lede">Hai loài ăn cùng một thức ăn, mỗi loài tăng trưởng theo hàm logistic và chen lấn nhau:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>Cho cả hai tốc độ bằng không ta được bốn điểm cân bằng. Các ma trận Jacobi của chúng:</p>
      <ul>
        <li>(0, 0): λ = 1, 0.75, một điểm nguồn. Các quần thể nhỏ sinh sôi.</li>
        <li>(1, 0) và (0, 0.75): các điểm yên ngựa (λ = −1, 0.25 và 0.25, −0.75). Loài còn lại có thể xâm nhập khi chỉ có một loài.</li>
        <li>(0.5, 0.5): λ = ${f(nodeEv[0], 3)}, ${f(nodeEv[1], 3)}, một <b>nút ổn định</b>.</li>
      </ul>
      <p>Mọi quỹ đạo có mặt cả hai loài đều kết thúc tại (0.5, 0.5): chúng <b>cùng tồn tại</b>. Quỹ đạo màu đỏ bắt đầu với <i>x</i> gần sức chứa của môi trường và một ít <i>y</i>; <i>y</i> xâm nhập và cả hai ổn định cùng nhau.</p>
      <p>Kết quả phụ thuộc vào mức độ mỗi loài chèn ép loài kia. Ở đây, mỗi loài, khi ở sức chứa của riêng nó, vẫn để chỗ cho loài kia xâm nhập (cả hai điểm một loài đều là điểm yên ngựa), nên chúng cùng tồn tại. Với sự cạnh tranh mạnh hơn, các điểm đó trở nên ổn định, điểm ở giữa trở thành điểm yên ngựa, và một loài thắng, loài nào thì tùy vào điểm xuất phát: <b>loại trừ cạnh tranh</b>.</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "Hai loài ổn định cùng nhau",
  },
  {
    kicker: '7.4', title: "Chu trình giới hạn", sub: "một quỹ đạo khép kín cô lập",
    body: `
      <p class="lede">Bộ dao động van der Pol, ban đầu là mô hình của một mạch đèn chân không, có độ tắt dần đổi dấu:</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>Với |<i>x</i>| &lt; 1 độ tắt dần âm và bơm năng lượng vào; với |<i>x</i>| &gt; 1 nó dương và làm cạn năng lượng. Điểm cân bằng duy nhất, gốc tọa độ, có ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} và ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}: một điểm nguồn xoắn ốc.</p>
      <p>Các dao động nhỏ lớn dần còn các dao động lớn nhỏ dần, nên cả hai tiến về một quỹ đạo khép kín nằm giữa chúng, <b>chu trình giới hạn</b> màu xanh. Không như các quỹ đạo của một tâm, nó là cô lập: các quỹ đạo lân cận xoắn ốc về phía nó, từ bên trong và từ bên ngoài. Nó đưa <i>x</i> dao động giữa ±${f(M.VDP_AMP)} với chu kì ${f(M.VDP_PER)}, dù điểm xuất phát là gì.</p>
      <p><b>Định lí Poincaré–Bendixson</b> nói rằng đây là điều mới duy nhất trong mặt phẳng: một quỹ đạo bị chặn và tránh xa các điểm cân bằng phải tiến về một quỹ đạo khép kín. Trong ba chiều có chỗ cho nhiều thứ hơn, kể cả hỗn loạn.</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "Chu trình giới hạn van der Pol",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "Tại mỗi trạng thái (θ, ω), hướng nó chuyển động: (ω, −sin θ).", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "Các quỹ đạo là các đường mức của năng lượng ω²/2 − cos θ: các vòng kín dưới mức năng lượng 1, các đường chạy dài ở trên.", facts: () => [["các mức năng lượng đã vẽ", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "Năng lượng đúng bằng 1: ω = ±2cos(θ/2). Phải mất vô hạn thời gian để chạm tới đỉnh.", facts: () => [["đỉnh tại", "θ = ±π"]] },
  pendEq: { text: "Treo thẳng xuống, θ = 0 và ±2π: các tâm. Giữ thăng bằng ở trên đỉnh, θ = ±π: các điểm yên ngựa.", facts: () => [['stable', 'hanging'], ['unstable', "ở trên"]] },
  pendRun: { text: "Thả từ 2 rad khi đứng yên: năng lượng −cos 2, một vòng kín.", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "Chính con lắc, dao động cùng điểm màu đỏ.", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "Trường tắt dần: ma sát làm nghiêng mọi mũi tên về phía ω = 0.", facts: () => [['damping', '0.5']] },
  dFamily: { text: "Mọi quỹ đạo xoắn ốc vào một vị trí nghỉ thấp nhất, một số sau khi quay qua đỉnh.", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "Các điểm chìm xoắn ốc tại (0, 0) và (2π, 0); một điểm yên ngựa tại (π, 0).", facts: () => [["λ tại 0", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["λ tại π", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "Từ (0.8, 2.8): qua đỉnh một lần, rồi ổn định tại 2π.", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "Con mồi tăng khi kẻ săn mồi dưới 2; kẻ săn mồi tăng khi con mồi trên 3.", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "Các quỹ đạo khép kín quanh (3, 2), các đường mức của V = 0.25x − 0.75 ln x + 0.5y − ln y.", facts: () => [["chu kì của quỹ đạo nhỏ", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2): một tâm, cả hai quần thể ổn định. (0, 0): một điểm yên ngựa.", facts: () => [["λ tại (3, 2)", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "Một chu trình từ (3, 4.5); V giữ nguyên suốt cả vòng.", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "Cùng chu trình đó theo thời gian: con mồi (màu xanh) tăng giảm trước, kẻ săn mồi (màu đỏ) theo sau.", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "Trường của hai loài cạnh tranh.", facts: () => [['equilibria', '4']] },
  cFamily: { text: "Khi có mặt cả hai loài, mọi quỹ đạo đều kết thúc tại (0.5, 0.5).", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0) một điểm nguồn; (1, 0) và (0, 0.75) các điểm yên ngựa (rỗng); (0.5, 0.5) một nút ổn định (đặc).", facts: () => [["λ tại (0.5, 0.5)", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "Từ (1.3, 0.05): y xâm nhập và cả hai ổn định tại (0.5, 0.5).", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "Trường van der Pol: x′ = y, y′ = (1 − x²)y − x.", facts: () => [["λ tại 0", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "Chu trình giới hạn: quỹ đạo khép kín duy nhất, được tiếp cận từ cả hai phía.", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "Từ (0.1, 0), gần gốc tọa độ không ổn định: nó xoắn ốc ra ngoài về chu trình.", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "Từ (−0.5, 3.4), bên ngoài: nó cuộn vào chu trình.", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
