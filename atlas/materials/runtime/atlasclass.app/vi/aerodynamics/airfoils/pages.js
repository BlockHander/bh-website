// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "Chương 2", title: "Biên dạng cánh và lực nâng", sub: "hình dạng của một mặt cắt cánh",
    body: `
      <p class="lede">Cắt một cánh từ trước ra sau, mặt cắt là một <b>biên dạng cánh</b>: một <b>mép trước</b> tròn, một <b>mép sau</b> nhọn, và ở giữa là một hình hơi dày và hơi cong.</p>
      <p><b>Dây cung</b> nối mép trước với mép sau; độ dài của nó là dây cung <i>c</i>. Nằm giữa mặt trên và mặt dưới là <b>đường cong trung bình</b>; mức nó võng lên trên dây cung là <b>độ cong</b>. <b>Góc tấn</b> α được đo từ gió tương đối đến dây cung.</p>
      <p>NACA (tiền thân của NASA) lập danh mục các biên dạng cánh bằng chữ số. Trong dãy bốn chữ số, NACA ${M.NACA.name} có nghĩa là:</p>
      <table class="data">
        <tr><td>2</td><td>độ cong lớn nhất ${f(M.NACA.m * 100, 0)}% dây cung</td></tr>
        <tr><td>4</td><td>tại ${f(M.NACA.p * 100, 0)}% dây cung tính từ mép trước</td></tr>
        <tr><td>12</td><td>bề dày lớn nhất ${f(M.NACA.t * 100, 0)}% dây cung (ở đây tại ${f(M.TMAX.x * 100, 0)}%)</td></tr>
      </table>
      <p>Một mặt cắt đối xứng (NACA 0012) không có độ cong và không tạo lực nâng ở α = 0. Độ cong cho phép mặt cắt nâng ở góc không: lí thuyết biên dạng mỏng đặt <b>góc không nâng</b> của 2412 ở α<sub>L0</sub> = ${f(d(M.AL0), 2)}°.</p>
      <p class="hintline">Mặt cắt ở ${6}°. Nhấp vào nó để xem các số.</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "NACA 2412",
  },
  {
    kicker: '2.1', title: "Áp suất trên bề mặt", sub: "lực nâng đến từ đâu",
    body: `
      <p class="lede">Không khí chỉ có thể đẩy một cánh theo hai cách: bằng áp suất, vuông góc với bề mặt, và bằng ma sát, dọc theo nó. Với lực nâng, áp suất gần như là tất cả.</p>
      <p>Áp suất được viết thành <b>hệ số áp suất</b>, độ thay đổi so với áp suất dòng tự do tính theo áp suất động của nó:</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(dạng thứ hai là của Bernoulli, cho dòng tốc độ thấp). <i>C<sub>p</sub></i> = 1 nơi không khí dừng lại; nó âm ở bất cứ chỗ nào không khí chạy nhanh hơn dòng tự do. Trên mặt cắt này ở ${d(M.JOUK.alpha).toFixed(0)}°, không khí lao quanh mũi và mặt trên: <i>C<sub>p</sub></i> giảm xuống ${f(M.CP_MIN, 2)}. Ở dưới, không khí bị chậm lại và đẩy lên một chút.</p>
      <p>Phần lớn lực nâng là <b>lực hút</b> ở mặt trên. Cộng <i>C<sub>p</sub></i> quanh bề mặt thì kết quả là hệ số lực nâng ${f(M.liftFromPressure().cl, 3)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp (lực hút hướng lên)", label: "Hệ số áp suất dọc theo dây cung: một đỉnh hút lớn gần mũi ở mặt trên, một áp suất dương nhỏ ở mặt dưới", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">Mũi tên đỏ kéo ra ngoài (lực hút); mũi tên màu mực đẩy vào. Độ dài mũi tên là |<i>C<sub>p</sub></i>|.</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "Lực hút ở trên, áp suất ở dưới",
  },
  {
    kicker: '2.2', title: "Bẻ cong không khí", sub: "dòng đẩy xuống, và phần trên chạy trước",
    body: `
      <p class="lede">Hãy nhìn các đường thời gian màu đỏ: các hàng phần tử được thả cùng lúc từ rất xa phía trước cánh. Tại cánh, hàng bị tách đôi. Các phần tử ở mặt trên không chỉ theo kịp các phần tử ở dưới; chúng đến mép sau <b>trước</b>, và không bao giờ gặp lại những phần tử bên cạnh cũ.</p>
      <p>Vì vậy câu chuyện phổ biến, rằng không khí ở trên phải gặp lại không khí ở dưới tại mép sau nên phải đi nhanh hơn, là sai: không có gì buộc chúng gặp nhau. Không khí đi nhanh hơn ở mặt trên vì mặt cắt làm cong dòng, và trường áp suất làm cong nó cũng chính là trường tạo lực nâng.</p>
      <p>Phía sau cánh, các đường dòng nghiêng xuống: cánh đã truyền cho không khí một động lượng hướng xuống, gọi là <b>dòng đẩy xuống</b>. Theo định luật III Newton, không khí đẩy cánh lên. Bức tranh áp suất và bức tranh động lượng là cùng một lực nâng, tính theo hai cách.</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "Các đường thời gian bị tách đôi tại cánh",
  },
  {
    kicker: '2.3', title: "Lưu số", sub: "định lí Kutta–Joukowski",
    body: `
      <p class="lede">Quay một hình trụ trong dòng và nó kéo không khí quanh theo: dòng ở một bên được tăng tốc, ở bên kia bị chậm lại. Hiệu áp suất đẩy nó sang bên, đó là <b>hiệu ứng Magnus</b> làm một quả bóng xoáy bị cong quỹ đạo.</p>
      <p>Mức độ xoáy là <b>lưu số</b> Γ, tích phân đường của vận tốc quanh bất kì vòng kín nào bao quanh vật. <b>Định lí Kutta–Joukowski</b> nói rằng lực nâng trên một đơn vị sải của <i>bất kì</i> vật hai chiều nào trong dòng lí tưởng chỉ phụ thuộc vào Γ:</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>Một mặt cắt cánh tạo lực nâng vì dòng quanh nó mang lưu số. Một ví dụ thật: dây cung ${M.KJ.c} m ở ${M.KJ.V} m/s tại mực nước biển với <i>c<sub>l</sub></i> = ${M.KJ.cl} cho <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = ${f(M.KJ.L, 0)} N trên mỗi mét sải cánh, nên Γ = ${f(M.KJ.gamma, 0)} m²/s.</p>
      <p>Cũng lí thuyết lí tưởng ấy dự đoán <b>không có lực cản</b> nào cả (nghịch lí d’Alembert): lực cản cần có độ nhớt, Chương 3.</p>
      <p class="hintline">Hai chấm đỏ là nơi không khí dừng lại trên hình trụ; chuyển động quay kéo cả hai xuống.</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "Một hình trụ quay trong dòng",
  },
  {
    kicker: '2.4', title: "Điều kiện Kutta", sub: "cánh chọn lưu số của nó như thế nào",
    body: `
      <p class="lede">Dòng lí tưởng cho phép một mặt cắt có lưu số bất kì. Khi không có lưu số (bên trái), không khí đi dọc mặt dưới quặt quanh mép sau nhọn đến một điểm dừng ở mặt trên. Cú quặt đó cần tốc độ vô hạn, và không khí thật, vốn hơi nhớt, không làm được.</p>
      <p>Thay vào đó, dòng ổn định sao cho nó rời mép sau nhọn một cách êm từ cả hai mặt. Đó là <b>điều kiện Kutta</b>, và nó xác định Γ:</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>Với mặt cắt này ở ${d(M.JOUK.alpha).toFixed(0)}° nó cho <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}. Khi một cánh bắt đầu chuyển động, dòng trong chốc lát có quặt quanh mép, thải ra một <b>xoáy khởi động</b> bị cuốn đi về hạ lưu, và để lại lưu số bằng và ngược dấu gắn với cánh.</p>
      <p class="hintline">Trái: Γ = 0, không có lực nâng. Phải: lưu số Kutta. Chấm đỏ: các điểm dừng.</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "Không có và có điều kiện Kutta",
  },
  {
    kicker: '2.5', title: "Đường cong lực nâng", sub: "hệ số lực nâng theo góc tấn",
    body: `
      <p class="lede">Lực nâng trên một đơn vị sải được viết thành một hệ số nhân với áp suất động và dây cung:</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p><b>Lí thuyết biên dạng mỏng</b> cho đường thẳng đó: độ dốc 2π trên mỗi radian, ${f(2 * Math.PI * M.DEG, 3)} trên mỗi độ, cho mọi mặt cắt mỏng, và một độ dịch do độ cong của nó quyết định. Với 2412, <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)} tại α = 0 và ${f(M.clThin(5 * M.DEG), 3)} tại 5°.</p>
      <p>Các mặt cắt thật bám theo đường đó cho đến khi, ở góc lớn, không khí không còn theo kịp mặt trên và tách khỏi nó: <b>thất tốc</b>. Lực nâng ngừng tăng rồi giảm, và lực cản tăng vọt. Các biên dạng thông dụng thất tốc ở khoảng 12° đến 18°, tại <i>c<sub>l</sub></i> gần 1.2 đến 1.8, tùy hình dạng và số Reynolds.</p>
      <p class="hintline">Đường đậm chỉ để minh họa: đường lí thuyết đến ${d(M.LIFT.a1).toFixed(0)}°, uốn tròn tới <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)} tại ${d(M.LIFT.aS).toFixed(0)}°, rồi thất tốc.</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "Lực nâng theo góc tấn",
  },
  {
    kicker: '2.6', title: "Mômen và tâm áp suất", sub: "lực nâng tác dụng ở đâu",
    body: `
      <p class="lede">Áp suất cũng làm mặt cắt xoắn. Nên vẽ mũi tên lực nâng ở đâu? Ở đâu cũng được, nếu có kèm một mômen; cách chọn làm mọi việc đơn giản là điểm mà mômen quanh nó không đổi theo α, gọi là <b>tâm khí động</b>. Lí thuyết biên dạng mỏng đặt nó ở <b>một phần tư dây cung</b>:</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>Với 2412, lí thuyết cho ${f(M.CM4, 3)}: một mômen chúi mũi xuống nhỏ, ở mọi góc. (Một mặt cắt đối xứng thì không có.)</p>
      <p>Điểm mà chỉ riêng lực nâng cũng cho đúng mômen, là <b>tâm áp suất</b>, thì có dịch chuyển:</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>Ở 2° nó nằm ở ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>; ở 8°, ${f(M.xcp(8 * M.DEG), 3)}<i>c</i>. Nó chạy về phía trước khi lực nâng tăng và rất xa về phía sau khi lực nâng giảm về không. Đó là lí do các nhà thiết kế dùng tâm khí động.</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "Lực nâng tại c/4, và tâm áp suất di chuyển",
  },
];

export const PLATES = {
  naca: { text: `Đường viền của NACA 2412 được dựng từ đường cong trung bình và một hình bề dày chuẩn đặt lên nó vuông góc. Lí thuyết biên dạng mỏng chỉ cần đường cong trung bình để cho góc không nâng và mômen.`,
    facts: () => [["độ cong lớn nhất", `${f(M.NACA.m * 100, 0)}% c tại ${f(M.NACA.p * 100, 0)}% c`], ["bề dày lớn nhất", `${f(M.TMAX.t * 100, 1)}% c tại ${f(M.TMAX.x * 100, 0)}% c`], ["góc không nâng α_L0", `${f(d(M.AL0), 2)}°`], ["c_m quanh c/4", f(M.CM4, 3)]] },
  pressure: { text: `Mỗi mũi tên là hệ số áp suất tại một điểm, vuông góc với bề mặt. Cộng chúng, phân tích theo phương vuông góc với gió, cho lực nâng; theo phương dọc gió chúng triệt tiêu hoàn toàn trong dòng lí tưởng, nên không có lực cản.`,
    facts: () => { const r = M.liftFromPressure(); return [["góc tấn", `${d(M.JOUK.alpha).toFixed(0)}°`], ["đỉnh hút C_p", f(M.CP_MIN, 2)], ["c_l từ áp suất", f(r.cl, 4)], ["c_l từ 2Γ/(V∞c)", f(M.J.cl, 4)], ["c_d từ áp suất", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `Các phần tử đỏ được thả theo hàng dọc. Ở mặt trên chúng chạy trước, ở mặt dưới chúng chậm lại, và phía sau mặt cắt các đường dòng nghiêng xuống: dòng đẩy xuống mang động lượng mà cánh đã truyền cho không khí.`,
    facts: () => [["góc tấn", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["các phần tử trên và dưới có gặp lại nhau không?", 'no']] },
  cylinder: { text: `Chuyển động quay mang không khí đi vòng: nhanh hơn ở trên, chậm hơn ở dưới, nên áp suất ở trên thấp hơn. Các điểm dừng trượt xuống dọc hình trụ. Lực nâng là ρVΓ và hướng vuông góc 90° với gió, về phía bên mà chiều quay cùng chiều dòng.`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["các điểm dừng", `${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}° dưới trục`], ["hệ số lực nâng trên đường kính", f(M.CYL_CL, 2)]] },
  kutta: { text: `Bên trái, với Γ = 0, một điểm dừng nằm trên mặt trên gần mép sau, và dòng từ dưới quặt quanh mép nhọn để tới đó. Bên phải, lưu số đã dời điểm đó đến đúng mép sau.`,
    facts: () => [["trái: Γ", "0, nên c_l = 0"], ["phải: Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["phải: c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `Đường lí thuyết nét đứt tăng 2π trên mỗi radian mãi mãi; đường cong của mặt cắt thật uốn tròn và rơi xuống khi thất tốc, lúc dòng tách khỏi mặt trên.`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["c_l biên dạng mỏng", f(M.clThin(a), 3)], ["c_l minh họa", f(M.clModel(a), 3)], ['c_l,max', `${f(M.CL_MAX, 2)} tại ${d(M.LIFT.aS).toFixed(0)}°`]]; } },
  moment: { text: `Mũi tên màu mực là lực nâng đặt ở một phần tư dây cung, cùng mômen chúi mũi cố định của nó; mũi tên đỏ là cùng lực nâng đó đặt riêng tại tâm áp suất, tự nó cho cùng mômen.`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};
